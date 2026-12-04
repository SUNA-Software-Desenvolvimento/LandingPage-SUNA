"""Remove o fundo escuro dos mockups de projeto e mantém a sombra como transparência.

Uso:
    pip install "rembg[cpu]" opencv-python-headless pillow numpy
    python3 scripts/mockups/recortar.py src/assets/projetos/<slug>

Lê capa.webp, galeria-1.webp e galeria-2.webp da pasta e as substitui por versões
com fundo transparente (WebP com alfa). Feito para mockups sobre fundo escuro liso,
como os do prompt base do portfólio. Se o mockup já vier com fundo transparente, não precisa.
"""
import sys
from pathlib import Path

import cv2
import numpy as np
from PIL import Image
from rembg import new_session, remove

SHADOW = np.array([20, 13, 8], np.float32)  # ink-950 da SUNA


def recortar(path: Path, session) -> None:
    rgb = Image.open(path).convert('RGB')
    img = np.array(rgb).astype(np.float32)
    H, W = img.shape[:2]

    # 1) corpo do aparelho: máscara do rembg -> fecho convexo de cada parte grande
    rough = np.array(remove(rgb, session=session, post_process_mask=True))[..., 3]
    n, lab, stats, _ = cv2.connectedComponentsWithStats((rough > 128).astype(np.uint8))
    body = np.zeros((H, W), np.uint8)
    for i in range(1, n):
        if stats[i, cv2.CC_STAT_AREA] < 0.01 * H * W:
            continue
        ys, xs = np.where(lab == i)
        cv2.fillConvexPoly(body, cv2.convexHull(np.stack([xs, ys], 1).astype(np.int32)), 1)

    # 2) fundo estimado por inpainting fora do aparelho
    grow = cv2.dilate(body, np.ones((41, 41), np.uint8))
    s = 4
    small = cv2.resize(img, (W // s, H // s), interpolation=cv2.INTER_AREA).astype(np.uint8)
    bg = cv2.inpaint(small, cv2.resize(grow, (W // s, H // s), interpolation=cv2.INTER_NEAREST), 12, cv2.INPAINT_TELEA)
    bg = cv2.resize(cv2.GaussianBlur(bg, (0, 0), 6), (W, H), interpolation=cv2.INTER_CUBIC).astype(np.float32)
    lum, lb = img.mean(2), bg.mean(2) + 1e-3

    # 3) detalhes claros finos fora do corpo (bordas, filetes)
    extra = ((np.abs(img - bg).max(2) > 28) & (lum > lb + 10)).astype(np.uint8)
    extra = cv2.morphologyEx(extra, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))
    solid = cv2.GaussianBlur(np.clip(body + extra, 0, 1).astype(np.float32), (0, 0), 0.8)

    # 4) sombra: quanto mais escuro que o fundo, mais opaca; só perto do aparelho
    rel = cv2.GaussianBlur(((lb - lum) / lb).astype(np.float32), (0, 0), 6)
    t = np.clip((rel - 0.07) / (0.5 - 0.07), 0, 1)
    shade = t * t * (3 - 2 * t) * 0.72
    dist = cv2.distanceTransform((1 - body).astype(np.uint8), cv2.DIST_L2, 5)
    shade *= np.clip(1 - dist / (0.18 * min(H, W)), 0, 1) ** 1.5

    alpha = np.maximum(solid, shade)
    w = (solid / np.maximum(alpha, 1e-4))[..., None]
    out = np.dstack([np.clip(img * w + SHADOW * (1 - w), 0, 255), np.clip(alpha * 255, 0, 255)]).astype(np.uint8)
    Image.fromarray(out, 'RGBA').save(path, 'WEBP', quality=86, method=6, alpha_quality=90)
    print(f'{path.name}: fundo removido')


if __name__ == '__main__':
    folder = Path(sys.argv[1])
    session = new_session('isnet-general-use')
    for name in ['capa', 'galeria-1', 'galeria-2']:
        recortar(folder / f'{name}.webp', session)
