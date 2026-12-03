// Arte generativa da SUNA (src/assets/art), usada como imagem de seção e como
// espaço provisório onde ainda não há foto ou captura real.
const files = import.meta.glob('../assets/art/*.webp', { eager: true, import: 'default' }) as Record<string, string>;

const art = (name: string) => files[`../assets/art/${name}.webp`];

export const artwork = {
  about: art('art-about'),
  contact: art('art-contact'),
  orb: art('hero-orb'),
  service: (i: number) => art(`art-service-${(i % 5) + 1}`),
  project: (i: number) => art(`art-project-${(i % 3) + 1}`),
  team: (i: number) => art(`art-team-${(i % 7) + 1}`),
};

/** Imagem de arte com rótulo opcional ("imagem do projeto", "foto"). Decorativa: alt vazio. */
export function ArtImage({
  src,
  label,
  className = '',
  eager,
}: {
  src: string;
  label?: string;
  className?: string;
  eager?: boolean;
}) {
  return (
    <div className={`art ${className}`}>
      <img src={src} alt="" loading={eager ? 'eager' : 'lazy'} decoding="async" />
      {label && <span className="art__label">{label}</span>}
    </div>
  );
}
