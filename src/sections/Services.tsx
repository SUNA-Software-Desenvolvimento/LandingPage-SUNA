import { useEffect, useState } from 'react';
import { ArtImage, artwork } from '../components/Art';
import { Icon } from '../components/Icon';
import { services } from '../data/content';
import { ChipList, Reveal, SectionHeader } from '../ui';

// Lista de frentes à direita; à esquerda, um "palco" fixo mostra a arte e as ferramentas da frente ativa.
// Cada linha é um botão com aria-expanded (funciona com mouse, teclado e toque).
export function Services() {
  const [active, setActive] = useState(services[0].id);
  const current = services.find((s) => s.id === active) ?? services[0];
  const currentIndex = services.indexOf(current);

  useEffect(() => {
    const onPick = (e: Event) => setActive((e as CustomEvent<string>).detail);
    window.addEventListener('suna:service', onPick);
    return () => window.removeEventListener('suna:service', onPick);
  }, []);

  return (
    <section className="section sheet sheet--night services" id="servicos" aria-labelledby="services-title">
      <div className="container">
        <SectionHeader
          id="services-title"
          index="02"
          eyebrow="Serviços e especialidades"
          title={
            <>
              Cinco frentes, <em>uma</em> mesma engenharia.
            </>
          }
          lead="Do desenho da arquitetura ao monitoramento em produção. As frentes conversam entre si porque a equipe é a mesma."
          inverse
        />

        <div className="services__layout">
          <div className="services__stage" aria-hidden="true">
            <div className="services__stage-inner">
              {services.map((s, i) => (
                <ArtImage key={s.id} src={artwork.service(i)} className={s.id === active ? 'is-active' : ''} />
              ))}
              <div className="services__stage-card">
                <span className="services__stage-icon">
                  <Icon name={current.icon} size={22} />
                </span>
                <div>
                  <p className="label">Ferramentas · {String(currentIndex + 1).padStart(2, '0')}</p>
                  <ChipList items={current.tools} tone="night" label={`Ferramentas de ${current.title}`} />
                </div>
              </div>
            </div>
          </div>

          <ol className="services__list">
            {services.map((s, i) => {
              const open = s.id === active;
              const panel = `servico-${s.id}`;
              return (
                <Reveal as="li" key={s.id} delay={i * 60} className={`service${open ? ' is-open' : ''}`}>
                  <h3 className="service__heading">
                    <button
                      type="button"
                      className="service__trigger"
                      aria-expanded={open}
                      aria-controls={panel}
                      onClick={() => setActive(s.id)}
                    >
                      <span className="service__n">{String(i + 1).padStart(2, '0')}</span>
                      <span className="service__title">{s.title}</span>
                      <span className="service__plus" aria-hidden="true">
                        <Icon name="plus" size={18} />
                      </span>
                    </button>
                  </h3>
                  <div className="service__panel" id={panel} role="region" aria-label={s.title}>
                    <div className="service__panel-inner">
                      <p className="service__summary">{s.summary}</p>
                      <ul className="service__caps">
                        {s.capabilities.map((c) => (
                          <li key={c}>{c}</li>
                        ))}
                      </ul>
                      <div className="service__tools-mobile">
                        <ChipList items={s.tools} tone="night" label={`Ferramentas de ${s.title}`} />
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
