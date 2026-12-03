// Borda superior de uma faixa em forma de crista de duna. Fica no topo da seção, na cor dela,
// sobrepondo a faixa anterior. Puramente decorativa.
const SHAPES = {
  rise: 'M0 120 V78 C140 70 260 92 420 74 C600 54 700 14 860 10 C1000 6 1080 40 1200 52 V120 Z',
  fall: 'M0 120 V48 C120 30 230 4 380 10 C540 16 640 66 820 72 C980 78 1100 64 1200 70 V120 Z',
};

export function DuneEdge({ shape = 'rise', className = '' }: { shape?: keyof typeof SHAPES; className?: string }) {
  return (
    <svg className={`dune-edge ${className}`} viewBox="0 0 1200 120" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path d={SHAPES[shape]} />
    </svg>
  );
}
