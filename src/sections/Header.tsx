import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Brand } from '../components/Brand';
import { Icon } from '../components/Icon';
import { formatWhatsapp, socials, whatsappLink } from '../config/site';
import { navigation } from '../data/content';
import { useActiveSection } from '../lib/motion';
import { Button } from '../ui';

const ids = navigation.map((n) => n.id);

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [onDay, setOnDay] = useState(false);
  const active = useActiveSection(ids);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    // O logo muda de cor quando o cabeçalho passa sobre uma faixa clara.
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const probe = 40;
      const band = Array.from(document.querySelectorAll('main > section, footer')).find((el) => {
        const r = el.getBoundingClientRect();
        return r.top <= probe && r.bottom > probe;
      });
      // Faixas claras dentro de seções escuras (projetos pares) também contam.
      const dayRow = Array.from(document.querySelectorAll<HTMLElement>('.project-row.is-day')).some((row) => {
        const r = row.getBoundingClientRect();
        const list = row.closest<HTMLElement>('.projects__list');
        const half = list ? parseFloat(getComputedStyle(list).rowGap) / 2 : 0;
        return r.top - half <= probe && r.bottom + half > probe;
      });
      setOnDay(dayRow || (!!band && /sheet--(day|alt)/.test(band.className)));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('is-locked', open);
    if (!open) return;
    firstLinkRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    const onResize = () => window.innerWidth > 1120 && setOpen(false);
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}${onDay ? ' on-day' : ''}${open ? ' is-open' : ''}`}>
      <div className="site-header__bar">
        <a className="site-header__logo" href="#inicio" aria-label="SUNA Software e Desenvolvimento, voltar ao início">
          <Brand variant="wordmark" decorative />
        </a>

        <nav className="site-nav" aria-label="Principal">
          <ul>
            {navigation.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} aria-current={active === item.id ? 'true' : undefined}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <Button
          className="site-header__cta"
          href={whatsappLink()}
          external
          variant="primary"
          size="sm"
          icon="whatsapp"
        >
          Conversar sobre um projeto
        </Button>

        <button
          ref={toggleRef}
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="menu-movel"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="menu-toggle__lines" aria-hidden="true">
            <span />
            <span />
          </span>
          <span className="visually-hidden">{open ? 'Fechar menu' : 'Abrir menu'}</span>
        </button>
      </div>

      <div className="mobile-menu" id="menu-movel" hidden={!open}>
        <nav aria-label="Menu" className="mobile-menu__inner">
          <ol>
            {navigation.map((item, i) => (
              <li key={item.id} style={{ '--i': i } as CSSProperties}>
                <a
                  ref={i === 0 ? firstLinkRef : undefined}
                  href={`#${item.id}`}
                  aria-current={active === item.id ? 'true' : undefined}
                  onClick={() => setOpen(false)}
                >
                  <span className="mobile-menu__index" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  {item.label}
                </a>
              </li>
            ))}
          </ol>
          <div className="mobile-menu__foot" style={{ '--i': navigation.length } as CSSProperties}>
            <Button href={whatsappLink()} variant="primary" icon="whatsapp" external block>
              WhatsApp {formatWhatsapp()}
            </Button>
            <ul className="mobile-menu__socials">
              {socials
                .filter((s) => s.url)
                .map((s) => (
                  <li key={s.network}>
                    <a href={s.url} target="_blank" rel="noopener noreferrer">
                      {s.label}
                      <Icon name="arrow-up-right" size={16} />
                    </a>
                  </li>
                ))}
            </ul>
          </div>
        </nav>
      </div>
    </header>
  );
}
