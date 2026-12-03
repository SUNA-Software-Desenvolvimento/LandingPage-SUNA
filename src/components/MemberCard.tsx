import type { TeamMember } from '../data/types';
import { Badge, ChipList, IconButton } from '../ui';
import { RakeArt } from './RakeArt';
import { networkIcon, networkLabel } from './SocialIcon';

/** Card de integrante: retrato grande (4:5) com tratamento de cor da marca, depois os dados. */
export function MemberCard({ member, index }: { member: TeamMember; index: number }) {
  const titleId = `${member.id}-nome`;
  return (
    <article className="member-card" aria-labelledby={titleId}>
      <div className="member-card__photo">
        {member.photo ? (
          <img src={member.photo.src} alt={member.photo.alt} loading="lazy" decoding="async" />
        ) : (
          <RakeArt seed={index} width={320} height={400} tone={index % 2 ? 'toffee' : 'sand'} ember={index === 0} label="foto 4:5" />
        )}
        {member.placeholder && (
          <span className="member-card__flag">
            <Badge tone="draft">provisório</Badge>
          </span>
        )}
      </div>
      <div className="member-card__body">
        <p className="member-card__role">{member.role}</p>
        <h3 id={titleId} className="member-card__name">
          {member.name}
        </h3>
        <p className="member-card__bio">{member.bio}</p>
        <div className="member-card__meta">
          <p className="mono-label">Especialidades</p>
          <ChipList items={member.specialties} label="Especialidades" tone="neutral" />
          <p className="mono-label">Tecnologias</p>
          <ChipList items={member.technologies} max={5} tone="outline" />
        </div>
        {(member.links.length > 0 || member.contact) && (
          <div className="member-card__links">
            {member.links.map((l) => (
              <IconButton
                key={l.url}
                icon={networkIcon[l.network]}
                label={`${networkLabel[l.network]} de ${member.name}`}
                href={l.url}
                size="sm"
              />
            ))}
            {member.contact && (
              <a className="member-card__contact" href={member.contact}>
                Falar com {member.name.split(' ')[0]}
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
