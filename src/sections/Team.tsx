import { useEffect, useRef, useState } from 'react';
import { MemberCard } from '../components/MemberCard';
import { team } from '../data/team';
import { IconButton, SectionHeader } from '../ui';

// Trilho horizontal de retratos grandes, com encaixe e setas. Funciona com qualquer número de pessoas.
export function Team() {
  const railRef = useRef<HTMLUListElement>(null);
  const [pos, setPos] = useState({ first: 1, atStart: true, atEnd: false });
  const hasDrafts = team.some((m) => m.placeholder);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    const update = () => {
      const card = rail.querySelector('li');
      const step = card ? card.getBoundingClientRect().width : 1;
      setPos({
        first: Math.min(team.length, Math.round(rail.scrollLeft / step) + 1),
        atStart: rail.scrollLeft < 8,
        atEnd: rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 8,
      });
    };
    update();
    rail.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      rail.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  const move = (dir: 1 | -1) => {
    const rail = railRef.current;
    const card = rail?.querySelector('li');
    if (!rail || !card) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    rail.scrollBy({ left: dir * (card.getBoundingClientRect().width + 20), behavior: reduce ? 'auto' : 'smooth' });
  };

  return (
    <section className="section sheet sheet--alt team" id="equipe" aria-labelledby="team-title">
      <div className="container">
        <SectionHeader
          id="team-title"
          index="05"
          eyebrow="Equipe de desenvolvimento"
          title={
            <>
              As pessoas que <em>constroem</em> a SUNA.
            </>
          }
          lead={
            hasDrafts
              ? 'Backend, frontend, dados e infraestrutura na mesma equipe. Os perfis marcados como provisórios recebem nomes, fotos e links reais em breve.'
              : 'Backend, frontend, dados e infraestrutura na mesma equipe. Seu projeto não depende de uma pessoa só.'
          }
          aside={
            <div className="rail-controls">
              <span className="rail-controls__count" aria-live="polite">
                {String(pos.first).padStart(2, '0')} / {String(team.length).padStart(2, '0')}
              </span>
              <IconButton icon="arrow-left" label="Integrantes anteriores" onClick={() => move(-1)} />
              <IconButton icon="arrow" label="Próximos integrantes" onClick={() => move(1)} />
            </div>
          }
        />
      </div>
      <ul className={`team__rail${pos.atEnd ? ' is-end' : ''}`} ref={railRef} aria-label="Integrantes" tabIndex={0}>
        {team.map((m, i) => (
          <li key={m.id}>
            <MemberCard member={m} index={i} />
          </li>
        ))}
      </ul>
    </section>
  );
}
