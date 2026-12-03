import { createRef, useMemo, useRef, useState, type CSSProperties, type RefObject } from 'react';
import Dither from '../components/Dither';
import { DuneFallback } from '../components/DuneFallback';
import { SandGarden } from '../components/SandGarden';
import { Brand } from '../components/Brand';
import { whatsappLink } from '../config/site';
import { hero } from '../data/content';
import { Button } from '../ui';

// Grãos do fundo: tons claros de areia, próximos o bastante para o texto em Espresso
// continuar legível sobre qualquer um deles (contraste acima de 7:1).
const SKY_GRAINS = ['#d6ba8b', '#e2c99d', '#ebd7b2', '#f4e6cb'];

// Posição dos nós do sistema dentro da duna (fração da largura e da altura da duna).
const NODE_SPOTS = [
  { x: 0.1, y: 0.8 },
  { x: 0.27, y: 0.86 },
  { x: 0.45, y: 0.79 },
  { x: 0.62, y: 0.66 },
];

// Topo: areia pontilhada viva (Dither). Embaixo, a duna rastelada: os sulcos contornam a pedra
// da marca e os nós de um sistema — interface, api, dados, infra — como pedras de um jardim.
export function Hero() {
  const stoneRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useMemo(() => hero.nodes.map(() => createRef<HTMLSpanElement>()), []);
  const stones = useMemo(
    () => [
      { ref: stoneRef as RefObject<HTMLElement>, kind: 'stone' as const, pad: 18 },
      ...nodeRefs.map((ref) => ({ ref: ref as RefObject<HTMLElement>, kind: 'stone' as const, pad: 6 })),
    ],
    [nodeRefs],
  );
  const [webgl, setWebgl] = useState(true);
  const path = NODE_SPOTS.map((p, i) => `${i ? 'L' : 'M'}${p.x * 100} ${p.y * 100}`).join(' ');

  return (
    <section className="hero" id="inicio" aria-labelledby="hero-title">
      <div className="hero__sky" aria-hidden="true">
        {webgl ? (
          <Dither
            waveColor="#f4e6cb"
            backgroundColor="#d6ba8b"
            ditherMode="bayer"
            colorNum={4}
            pixelSize={2}
            waveSpeed={0.05}
            waveFrequency={3}
            waveAmplitude={0.3}
            mouseEffect="erase"
            mouseRadius={0.3}
            palette={SKY_GRAINS}
            scale={1}
            contrast={1}
            brightness={0}
            mouseStrength={1}
            trail={0.5}
            enableMouseInteraction
            clickRipple
            intro
            disableAnimation={false}
            onUnsupported={() => setWebgl(false)}
          />
        ) : (
          <DuneFallback palette={SKY_GRAINS} cell={4} />
        )}
      </div>

      <div className="hero__dune" aria-hidden="true">
        <SandGarden stones={stones} glideY={0.72} />
        <svg className="hero__links" viewBox="0 0 100 100" preserveAspectRatio="none" focusable="false">
          <path d={path} />
        </svg>
        {hero.nodes.map((label, i) => (
          <span
            key={label}
            className="hero__node"
            style={{ left: `${NODE_SPOTS[i].x * 100}%`, top: `${NODE_SPOTS[i].y * 100}%`, '--i': i } as CSSProperties}
          >
            <span className="hero__node-dot" ref={nodeRefs[i]} />
            <span className="hero__node-label">{label}</span>
          </span>
        ))}
      </div>

      <div className="container hero__layout">
        <h1 id="hero-title" className="display-xl hero__title">
          {hero.title}
        </h1>
        <div className="hero__support">
          <p className="lead hero__lead">{hero.lead}</p>
          <div className="hero__actions">
            <Button href={whatsappLink()} variant="primary" size="lg" icon="whatsapp" trailing="arrow-up-right" external>
              {hero.primaryCta}
            </Button>
            <Button href="#projetos" variant="ghost" size="lg" trailing="arrow">
              {hero.secondaryCta}
            </Button>
          </div>
        </div>
      </div>

      <div className="hero__stone" ref={stoneRef}>
        <Brand variant="symbol" decorative />
      </div>

      <p className="hero__rail" aria-hidden="true">
        {hero.rail.map((item, i) => (
          <span key={item}>
            {i > 0 && <span className="hero__rail-sep">/</span>}
            {item}
          </span>
        ))}
      </p>
    </section>
  );
}
