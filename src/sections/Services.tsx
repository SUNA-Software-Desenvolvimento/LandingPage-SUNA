import { useState } from 'react';
import { DuneEdge } from '../components/DuneEdge';
import { Icon } from '../components/Icon';
import { services } from '../data/content';
import { ChipList, Reveal, SectionHeader } from '../ui';

// Índice de serviços em linhas: uma frente aberta por vez. Funciona como acordeão acessível
// (botões com aria-expanded), no mouse, no teclado e no toque.
export function Services() {
  const [open, setOpen] = useState(services[0].id);
  return (
    <section className="section band-night services" id="servicos" aria-labelledby="services-title">
      <DuneEdge shape="rise" />
      <div className="container">
        <SectionHeader
          id="services-title"
          index="02"
          eyebrow="Serviços e especialidades"
          title="cinco frentes, uma mesma engenharia."
          lead="Do desenho da arquitetura ao monitoramento em produção. Cada frente conversa com as outras porque a equipe é a mesma."
          inverse
        />
        <ol className="service-index">
          {services.map((service, i) => {
            const isOpen = open === service.id;
            const panelId = `servico-${service.id}`;
            return (
              <Reveal as="li" key={service.id} delay={i * 60} className={`service-row${isOpen ? ' is-open' : ''}`}>
                <h3 className="service-row__heading">
                  <button
                    type="button"
                    className="service-row__trigger"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? '' : service.id)}
                  >
                    <span className="service-row__index">{String(i + 1).padStart(2, '0')}</span>
                    <span className="service-row__title">{service.title}</span>
                    <span className="service-row__summary">{service.summary}</span>
                    <span className="service-row__toggle" aria-hidden="true">
                      <Icon name="plus" size={20} />
                    </span>
                  </button>
                </h3>
                <div className="service-row__panel" id={panelId} role="region" aria-label={service.title}>
                  <div className="service-row__panel-inner">
                    <div className="service-row__content">
                      <span className="service-row__icon" aria-hidden="true">
                        <Icon name={service.icon} size={28} />
                      </span>
                      <ul className="service-row__caps">
                        {service.capabilities.map((c) => (
                          <li key={c}>{c}</li>
                        ))}
                      </ul>
                      <div className="service-row__tools">
                        <p className="mono-label">Ferramentas</p>
                        <ChipList items={service.tools} tone="inverse" label={`Ferramentas de ${service.title}`} />
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
