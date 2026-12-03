import { useState, type FormEvent } from 'react';
import { DuneEdge } from '../components/DuneEdge';
import { Icon } from '../components/Icon';
import { networkIcon } from '../components/SocialIcon';
import { formatWhatsapp, site, socials, whatsappLink } from '../config/site';
import { services } from '../data/content';
import { submitInquiry, validateInquiry, type InquiryErrors, type ProjectInquiry } from '../services/contact';
import { Bezel, Button, Eyebrow, Reveal, SelectField, TextArea, TextField } from '../ui';

const empty: ProjectInquiry = { name: '', email: '', phone: '', company: '', type: '', message: '' };
const projectTypes = [...services.map((s) => s.title.charAt(0).toUpperCase() + s.title.slice(1)), 'Ainda não sei'];

type Status = { kind: 'idle' | 'sending' | 'sent' | 'whatsapp' | 'error'; url?: string };

export function Contact() {
  const [data, setData] = useState<ProjectInquiry>(empty);
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [status, setStatus] = useState<Status>({ kind: 'idle' });

  const set = (key: keyof ProjectInquiry) => (value: string) => {
    setData((d) => ({ ...d, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const found = validateInquiry(data);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      event.currentTarget.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setStatus({ kind: 'sending' });
    try {
      const result = await submitInquiry(data);
      if (result.channel === 'whatsapp' && result.url) {
        window.open(result.url, '_blank', 'noopener,noreferrer');
        setStatus({ kind: 'whatsapp', url: result.url });
      } else {
        setStatus({ kind: 'sent' });
        setData(empty);
      }
    } catch {
      setStatus({ kind: 'error' });
    }
  };

  const channels = [
    { icon: 'whatsapp' as const, label: 'WhatsApp', value: formatWhatsapp(), href: whatsappLink(), external: true },
    ...(site.email ? [{ icon: 'mail' as const, label: 'E-mail', value: site.email, href: `mailto:${site.email}`, external: false }] : []),
    ...socials
      .filter((s) => s.url)
      .map((s) => ({ icon: networkIcon[s.network], label: s.label, value: s.handle, href: s.url, external: true })),
  ];

  return (
    <section className="section band-accent contact" id="contato" aria-labelledby="contact-title">
      <DuneEdge shape="fall" />
      <Reveal className="container contact__intro">
        <Eyebrow index="07" inverse>
          Contato
        </Eyebrow>
        <h2 id="contact-title" className="display contact__title">
          vamos construir algo que faça a diferença?
        </h2>
      </Reveal>
      <div className="container contact__layout">
        <Reveal className="contact__copy">
          <p className="lead">
            Tem uma ideia, um desafio tecnológico ou precisa estruturar uma solução completa? Vamos conversar.
          </p>
          <Button href={whatsappLink()} variant="light" size="lg" icon="whatsapp" trailing="arrow-up-right" external>
            Conversar no WhatsApp
          </Button>
          <ul className="contact__channels" aria-label="Canais de contato">
            {channels.map((c) => (
              <li key={c.label}>
                <a href={c.href} {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                  <span className="contact__channel-icon" aria-hidden="true">
                    <Icon name={c.icon} size={20} />
                  </span>
                  <span className="contact__channel-text">
                    <span className="mono-label">{c.label}</span>
                    <span>{c.value}</span>
                  </span>
                  <Icon name="arrow-up-right" size={18} className="contact__channel-arrow" />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={120}>
          <Bezel tone="night" className="inquiry">
            <form className="inquiry__form" onSubmit={onSubmit} noValidate aria-labelledby="inquiry-title">
              <div className="inquiry__head">
                <h3 id="inquiry-title" className="inquiry__title">
                  apresente seu projeto
                </h3>
                <p>
                  {site.contactEndpoint
                    ? 'Respondemos pelo e-mail ou telefone informado.'
                    : 'Ao enviar, a mensagem abre pronta no WhatsApp oficial da SUNA.'}
                </p>
              </div>
              <div className="inquiry__row">
                <TextField
                  inverse
                  label="Nome"
                  name="name"
                  autoComplete="name"
                  value={data.name}
                  onChange={(e) => set('name')(e.target.value)}
                  error={errors.name}
                  required
                />
                <TextField
                  inverse
                  label="E-mail"
                  name="email"
                  type="email"
                  autoComplete="email"
                  inputMode="email"
                  value={data.email}
                  onChange={(e) => set('email')(e.target.value)}
                  error={errors.email}
                  required
                />
              </div>
              <div className="inquiry__row">
                <TextField
                  inverse
                  optional
                  label="Telefone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  value={data.phone}
                  onChange={(e) => set('phone')(e.target.value)}
                />
                <TextField
                  inverse
                  optional
                  label="Empresa ou instituição"
                  name="company"
                  autoComplete="organization"
                  value={data.company}
                  onChange={(e) => set('company')(e.target.value)}
                />
              </div>
              <SelectField
                inverse
                optional
                label="Tipo de projeto"
                name="type"
                placeholder="Selecione"
                options={projectTypes}
                value={data.type}
                onChange={(e) => set('type')(e.target.value)}
              />
              <TextArea
                inverse
                label="Sobre o projeto"
                name="message"
                rows={5}
                hint="O que você precisa, para quem e se já existe algum sistema hoje."
                value={data.message}
                onChange={(e) => set('message')(e.target.value)}
                error={errors.message}
                required
              />
              <div className="inquiry__foot">
                <Button type="submit" variant="primary" icon="send" disabled={status.kind === 'sending'} block>
                  {status.kind === 'sending' ? 'Enviando…' : 'Enviar projeto'}
                </Button>
                <p className="inquiry__status" role="status" aria-live="polite">
                  {status.kind === 'sent' && 'Recebemos sua mensagem. Respondemos em breve.'}
                  {status.kind === 'whatsapp' && (
                    <>
                      A conversa foi aberta no WhatsApp.{' '}
                      <a href={status.url} target="_blank" rel="noopener noreferrer">
                        Abrir de novo
                      </a>
                    </>
                  )}
                  {status.kind === 'error' && 'Não foi possível enviar agora. Tente pelo WhatsApp.'}
                </p>
              </div>
            </form>
          </Bezel>
        </Reveal>
      </div>
    </section>
  );
}
