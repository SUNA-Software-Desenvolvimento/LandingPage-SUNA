import { Orb } from '../components/Orb';
import { Icon } from '../components/Icon';
import { whatsappLink } from '../config/site';
import { hero, services } from '../data/content';
import { Button } from '../ui';

export function Hero() {
  return (
    <section className="hero" id="inicio" aria-labelledby="hero-title">
      <Orb labels={hero.orbit} />

      <div className="container hero__grid">
        <p className="hero__kicker">
          <span className="hero__pulse" aria-hidden="true" />
          {hero.kicker}
        </p>

        <h1 id="hero-title" className="hero__title">
          {hero.title.before}
          <em>{hero.title.em}</em>
          {hero.title.after}
        </h1>

        <div className="hero__support">
          <p className="hero__lead">{hero.lead}</p>
          <div className="hero__actions">
            <Button href={whatsappLink()} variant="primary" size="lg" icon="whatsapp" trailing="arrow-up-right" external>
              {hero.primaryCta}
            </Button>
            <Button href="#projetos" variant="light" size="lg" trailing="arrow">
              {hero.secondaryCta}
            </Button>
          </div>
        </div>

        <nav className="hero__index" aria-label="O que entregamos">
          <p className="hero__index-title">
            <span>O que entregamos</span>
            <span aria-hidden="true">0{services.length}</span>
          </p>
          <ol>
            {services.map((s, i) => (
              <li key={s.id}>
                <a
                  href="#servicos"
                  onClick={() => window.dispatchEvent(new CustomEvent('suna:service', { detail: s.id }))}
                >
                  <span className="hero__index-n">{String(i + 1).padStart(2, '0')}</span>
                  {s.title}
                  <Icon name="arrow" size={16} />
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </div>

      <div className="container hero__strip" aria-hidden="true">
        {hero.strip.map((item, i) => (
          <span key={item}>
            {i > 0 && <i>/</i>}
            {item}
          </span>
        ))}
      </div>
    </section>
  );
}
