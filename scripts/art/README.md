# Arte generativa da SUNA

As imagens em `src/assets/art/` são geradas pelo mesmo shader do hero (`src/lib/artShader.ts`).

```bash
pip install playwright pillow && playwright install chromium
python3 scripts/art/render.py "$(cat scripts/art/jobs.json)" /tmp/arte
```

Cada job define tamanho, `mode` (0 esfera, 1 campo), `seed` (forma), `scale` (tamanho dos fluxos) e `warm` (quanto Cereja entra).
Depois converta para WebP (qualidade ~78). Se mudar o shader, copie o FRAG novo para `template.html`.
