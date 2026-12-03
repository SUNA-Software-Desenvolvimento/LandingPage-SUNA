import { Brand } from '../components/Brand';
import { formatWhatsapp, site, socials, whatsappLink } from '../config/site';
import { navigation } from '../data/content';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__top">
        <div className="site-footer__brand">
          <Brand variant="full" label={site.legalName} className="site-footer__logo" />
          <p>{site.tagline}</p>
        </div>
        <nav aria-label="Rodapé" className="site-footer__col">
          <h2 className="mono-label">Navegação</h2>
          <ul>
            {navigation.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="site-footer__col">
          <h2 className="mono-label">Contato</h2>
          <ul>
            <li>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                WhatsApp {formatWhatsapp()}
              </a>
            </li>
            {site.email && (
              <li>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
            )}
            {socials
              .filter((s) => s.url)
              .map((s) => (
                <li key={s.network}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer">
                    {s.label}
                  </a>
                </li>
              ))}
          </ul>
        </div>
        <div className="site-footer__col">
          <h2 className="mono-label">Marca</h2>
          <ul>
            <li>
              <a href="#/design-system">Design System</a>
            </li>
          </ul>
        </div>
      </div>
      <p className="container site-footer__legal">
        © {new Date().getFullYear()} {site.legalName}
      </p>
    </footer>
  );
}
