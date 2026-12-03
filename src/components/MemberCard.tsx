import type { TeamMember } from '../data/types';
import { Badge, ChipList, IconButton } from '../ui';
import { artwork } from './Art';
import { networkIcon, networkLabel } from './SocialIcon';

/** Integrante: retrato grande (4:5) com nome sobre a foto; apresentação, especialidades e links abaixo. */
export function MemberCard({ member, index }: { member: TeamMember; index: number }) {
  const titleId = `${member.id}-nome`;
  return (
    <article className="member" aria-labelledby={titleId}>
      <div className="member__photo">
        <img
          src={member.photo?.src ?? artwork.team(index)}
          alt={member.photo?.alt ?? ''}
          loading="lazy"
          decoding="async"
          className={member.photo ? '' : 'is-art'}
        />
        <div className="member__id">
          <h3 id={titleId} className="member__name">
            {member.name}
          </h3>
          <p className="member__role">{member.role}</p>
        </div>
        {member.placeholder && (
          <span className="member__flag">
            <Badge tone="draft">perfil provisório</Badge>
          </span>
        )}
      </div>
      <div className="member__body">
        <p className="member__bio">{member.bio}</p>
        <dl className="member__meta">
          <div>
            <dt>Especialidades</dt>
            <dd>
              <ChipList items={member.specialties} label="Especialidades" />
            </dd>
          </div>
          <div>
            <dt>Tecnologias</dt>
            <dd>
              <ChipList items={member.technologies} max={5} tone="outline" />
            </dd>
          </div>
        </dl>
        {(member.links.length > 0 || member.contact) && (
          <div className="member__links">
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
              <a className="member__contact" href={member.contact}>
                Falar com {member.name.split(' ')[0]}
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
