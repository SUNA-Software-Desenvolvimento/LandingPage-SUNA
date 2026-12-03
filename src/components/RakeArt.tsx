import { useMemo } from 'react';
import { rakedPaths } from './garden';

// Arte provisória no lugar de imagens que ainda não existem (projetos, retratos):
// areia rastelada com uma pedra. Cada `seed` muda a posição da pedra para os espaços não ficarem iguais.
const SPOTS = [
  { x: 0.64, y: 0.42, r: 0.12, rot: -8 },
  { x: 0.32, y: 0.55, r: 0.1, rot: 10 },
  { x: 0.72, y: 0.62, r: 0.09, rot: -14 },
  { x: 0.44, y: 0.36, r: 0.12, rot: 6 },
  { x: 0.58, y: 0.58, r: 0.105, rot: -4 },
  { x: 0.38, y: 0.44, r: 0.11, rot: 12 },
  { x: 0.6, y: 0.5, r: 0.1, rot: -10 },
];

export function RakeArt({
  seed = 0,
  width = 400,
  height = 250,
  label,
  tone = 'sand',
  ember,
}: {
  seed?: number;
  width?: number;
  height?: number;
  label?: string;
  tone?: 'sand' | 'toffee' | 'night';
  ember?: boolean;
}) {
  const spot = SPOTS[seed % SPOTS.length];
  const base = Math.min(width, height);
  const stone = { cx: spot.x * width, cy: spot.y * height, rx: base * spot.r * 1.35, ry: base * spot.r };
  const paths = useMemo(
    () => rakedPaths(width, height, [{ ...stone, rx: stone.rx + 6, ry: stone.ry + 6, reach: 2.3 }], 11, 5),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [width, height, seed],
  );
  return (
    <div className={`rake-art rake-art--${tone}`}>
      <svg viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
        {paths.map((d, i) => (
          <g key={i}>
            <path d={d} className="rake-groove" />
            <path d={d} className="rake-crest" transform="translate(0 1.6)" />
          </g>
        ))}
        <ellipse
          cx={stone.cx}
          cy={stone.cy}
          rx={stone.rx}
          ry={stone.ry}
          transform={`rotate(${spot.rot} ${stone.cx} ${stone.cy})`}
          className={ember ? 'stone stone-ember' : 'stone'}
        />
      </svg>
      {label && <span className="rake-art__label">{label}</span>}
    </div>
  );
}
