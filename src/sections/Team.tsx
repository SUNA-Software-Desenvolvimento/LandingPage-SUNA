import { MemberCard } from '../components/MemberCard';
import { team } from '../data/team';
import { Reveal, SectionHeader } from '../ui';

export function Team() {
  const hasDrafts = team.some((m) => m.placeholder);
  return (
    <section className="section team" id="equipe" aria-labelledby="team-title">
      <div className="container">
        <SectionHeader
          id="team-title"
          index="05"
          eyebrow="Equipe de desenvolvimento"
          title="as pessoas que constroem a suna."
          lead={
            hasDrafts
              ? 'Backend, frontend, dados e infraestrutura na mesma equipe. Os perfis abaixo são provisórios e recebem nomes, fotos e links reais em breve.'
              : 'Backend, frontend, dados e infraestrutura na mesma equipe. Seu projeto não depende de uma pessoa só.'
          }
        />
        <ul className="team__grid" aria-label="Integrantes">
          {team.map((member, i) => (
            <Reveal as="li" key={member.id} delay={(i % 4) * 70}>
              <MemberCard member={member} index={i} />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
