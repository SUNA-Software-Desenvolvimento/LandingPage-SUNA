import '../styles/design-system.css';
import type { CSSProperties, ReactNode } from 'react';
import { Brand } from '../components/Brand';
import { MemberCard } from '../components/MemberCard';
import { ProjectCard } from '../components/ProjectCard';
import { RakeArt } from '../components/RakeArt';
import { TechCard } from '../components/TechCard';
import { projects } from '../data/projects';
import { team } from '../data/team';
import { technologies } from '../data/technologies';
import { Badge, Bezel, Button, ChipList, Eyebrow, IconButton, SelectField, TextArea, TextField, TextLink } from '../ui';

// Documentação viva do Design System da SUNA: tudo aqui usa os mesmos tokens e componentes do site.
// Acesse em /#/design-system.

const palette = [
  { name: 'Toffee', token: '--suna-toffee', hex: '#B78B5A', role: 'Sulcos da areia, destaques secundários, trilhos.' },
  { name: 'Manteiga', token: '--suna-manteiga', hex: '#E5CFA5', role: 'Chão principal (areia). Texto secundário na noite.' },
  { name: 'Linho', token: '--suna-linho', hex: '#F9EED9', role: 'Faixas de leitura, cartões, texto sobre escuro.' },
  { name: 'Espresso', token: '--suna-espresso', hex: '#442D1D', role: 'Texto, pedras, faixas noturnas.' },
  { name: 'Cereja', token: '--suna-cereja', hex: '#A23931', role: 'Ação principal, foco, a faixa de contato.' },
];

const support = [
  { token: '--linho-50', hex: '#FCF7EC', role: 'Superfície elevada' },
  { token: '--manteiga-300', hex: '#D9BF91', role: 'Areia sombreada' },
  { token: '--toffee-300', hex: '#D4B48A', role: 'Toffee legível na noite' },
  { token: '--espresso-600', hex: '#6B4A33', role: 'Texto secundário' },
  { token: '--espresso-900', hex: '#2B1C12', role: 'Noite profunda' },
  { token: '--espresso-950', hex: '#1F140D', role: 'Cartão na noite' },
  { token: '--cereja-700', hex: '#8A2F28', role: 'Hover do Cereja' },
];

const contrast = [
  ['Espresso sobre Linho', '11.1:1', 'AAA'],
  ['Espresso sobre Manteiga', '8.4:1', 'AAA'],
  ['Espresso 600 sobre Manteiga', '5.2:1', 'AA'],
  ['Linho sobre Cereja', '5.8:1', 'AA'],
  ['Linho sobre Espresso 900', '14.3:1', 'AAA'],
  ['Toffee 300 sobre Espresso 900', '8.4:1', 'AAA'],
  ['Cereja sobre Manteiga', '4.4:1', 'só texto grande'],
];

const typeScale = [
  { token: '--fs-display-xl', cls: 'display-xl', sample: 'soluções completas', spec: 'Unbounded 500 · clamp(2rem, 1rem + 4.7vw, 5.25rem) · -0.04em' },
  { token: '--fs-display', cls: 'display', sample: 'vamos construir', spec: 'Unbounded 500 · clamp(1.75rem, 1rem + 3.6vw, 4.5rem)' },
  { token: '--fs-h2', cls: 'heading-2', sample: 'título de seção', spec: 'Unbounded 500 · clamp(1.7rem, 1rem + 2.6vw, 3.2rem)' },
  { token: '--fs-h3', cls: 'heading-3', sample: 'título de bloco', spec: 'Unbounded 500 · clamp(1.35rem, 2vw, 1.75rem)' },
  { token: '--fs-lead', cls: 'lead', sample: 'Texto de abertura de seção, mais largo e calmo.', spec: 'Onest 400 · clamp(1.06rem, 1.35vw, 1.22rem) · 1.6' },
  { token: '--fs-body', cls: 'body', sample: 'Texto corrido, legível em telas pequenas, até 65 caracteres por linha.', spec: 'Onest 400 · 1.0625rem · 1.6' },
  { token: '--fs-eyebrow', cls: 'mono-label', sample: 'rótulo técnico', spec: 'JetBrains Mono 500 · 0.75rem · maiúsculas · 0.16em' },
];

const spaces = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const spacePx = [4, 8, 12, 16, 24, 32, 48, 64, 96, 128];
const radii = [
  ['--radius-xs', '6px', 'chips'],
  ['--radius-sm', '10px', 'pequenos'],
  ['--radius-md', '16px', 'campos'],
  ['--radius-lg', '24px', 'painéis'],
  ['--radius-xl', '32px', 'casca dos cartões'],
  ['--radius-pill', '999px', 'botões'],
];
const shadows = [
  ['--shadow-0', 'Nível 0 — faixas e superfícies planas'],
  ['--shadow-1', 'Nível 1 — cartão em repouso'],
  ['--shadow-2', 'Nível 2 — cartão em hover, menus'],
  ['--shadow-3', 'Nível 3 — modal'],
];

function Block({ id, title, intro, children }: { id: string; title: string; intro?: string; children: ReactNode }) {
  return (
    <section className="ds-block" id={id} aria-labelledby={`${id}-t`}>
      <header className="ds-block__head">
        <h2 id={`${id}-t`} className="heading-3">
          {title}
        </h2>
        {intro && <p>{intro}</p>}
      </header>
      {children}
    </section>
  );
}

export function DesignSystem() {
  const nav = [
    ['marca', 'Marca'],
    ['cores', 'Cores'],
    ['tipografia', 'Tipografia'],
    ['espaco', 'Espaço e grid'],
    ['forma', 'Raios e elevação'],
    ['movimento', 'Movimento'],
    ['botoes', 'Botões'],
    ['campos', 'Campos'],
    ['badges', 'Badges'],
    ['cartoes', 'Cartões'],
    ['apresentacao', 'Projetos, equipe e stack'],
  ];
  return (
    <div className="ds">
      <header className="ds__bar">
        <a href="#/" className="ds__logo" aria-label="Voltar ao site da SUNA">
          <Brand variant="wordmark" decorative />
        </a>
        <span className="mono-label">Design System · v1</span>
        <TextLink href="#/">Voltar ao site</TextLink>
      </header>
      <div className="ds__layout">
        <nav className="ds__nav" aria-label="Seções do Design System">
          <ol>
            {nav.map(([id, label]) => (
              <li key={id}>
                <a href={`#/design-system/${id}`} onClick={(e) => { e.preventDefault(); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); }}>
                  {label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <main className="ds__main" id="conteudo">
          <div className="ds__intro">
            <Eyebrow index="DS">SUNA Design System</Eyebrow>
            <h1 className="display">o jardim de areia.</h1>
            <p className="lead">
              O símbolo da SUNA é uma pedra pousada na areia rastelada. O sistema inteiro parte dessa imagem: o chão é areia
              (Manteiga e Linho), o que se coloca na página é pedra (Espresso e Cereja), e os sulcos contornam o conteúdo em vez
              de passar por baixo dele. Tokens em <code>src/styles/tokens.css</code>, componentes em <code>src/ui/</code>.
            </p>
          </div>

          <Block id="marca" title="Marca" intro="Logos oficiais, usadas como máscara: a cor vem do CSS e as proporções nunca mudam. Use a versão que garante contraste com o fundo.">
            <div className="ds-logos">
              <div className="ds-logo ds-logo--sand"><Brand variant="full" label="SUNA Software e Desenvolvimento" /></div>
              <div className="ds-logo ds-logo--night"><Brand variant="full" label="SUNA Software e Desenvolvimento" /></div>
              <div className="ds-logo ds-logo--linho"><Brand variant="wordmark" label="SUNA" /></div>
              <div className="ds-logo ds-logo--accent"><Brand variant="symbol" label="Símbolo SUNA" /></div>
            </div>
            <ul className="ds-rules">
              <li>Não redesenhar, distorcer, rotacionar nem aplicar efeitos no símbolo.</li>
              <li>Fundos claros: logo em Espresso. Fundos escuros: Manteiga ou Linho. Sobre Cereja: Linho.</li>
              <li>Área de respiro mínima: a altura do "u" do logotipo em todos os lados.</li>
            </ul>
          </Block>

          <Block id="cores" title="Cores" intro="Cinco cores oficiais, alguns tons de apoio no mesmo matiz e tokens semânticos por função. Uma pedra vermelha por faixa: o Cereja marca uma ação, um destaque, nunca o texto corrido.">
            <ul className="ds-swatches">
              {palette.map((c) => (
                <li key={c.token}>
                  <span className="ds-swatch" style={{ background: c.hex }} />
                  <strong>{c.name}</strong>
                  <code>{c.hex}</code>
                  <code>{c.token}</code>
                  <span>{c.role}</span>
                </li>
              ))}
            </ul>
            <ul className="ds-swatches ds-swatches--small">
              {support.map((c) => (
                <li key={c.token}>
                  <span className="ds-swatch" style={{ background: c.hex }} />
                  <code>{c.token}</code>
                  <code>{c.hex}</code>
                  <span>{c.role}</span>
                </li>
              ))}
            </ul>
            <table className="ds-table">
              <caption className="mono-label">Contraste (WCAG 2.1)</caption>
              <thead><tr><th>Par</th><th>Razão</th><th>Nível</th></tr></thead>
              <tbody>{contrast.map(([a, b, c]) => <tr key={a}><td>{a}</td><td>{b}</td><td>{c}</td></tr>)}</tbody>
            </table>
          </Block>

          <Block id="tipografia" title="Tipografia" intro="Unbounded para títulos (sempre minúsculos, como o logotipo), Onest para leitura, JetBrains Mono para rótulos técnicos, índices e metadados.">
            <ul className="ds-type">
              {typeScale.map((t) => (
                <li key={t.token}>
                  <span className={t.cls}>{t.sample}</span>
                  <code>{t.token} — {t.spec}</code>
                </li>
              ))}
            </ul>
          </Block>

          <Block id="espaco" title="Espaço e grid" intro="Escala de 4px. Seções respiram com --section-y (88 a 168px). Container de 1280px, margem fluida de 18 a 56px, grid de 12 colunas. Breakpoints: 520, 768, 1024 e 1280px.">
            <ul className="ds-space">
              {spaces.map((s, i) => (
                <li key={s}>
                  <span style={{ width: spacePx[i] } as CSSProperties} />
                  <code>--space-{s}</code>
                  <code>{spacePx[i]}px</code>
                </li>
              ))}
            </ul>
            <div className="ds-grid-demo" aria-hidden="true">
              {Array.from({ length: 12 }, (_, i) => <span key={i} />)}
            </div>
          </Block>

          <Block id="forma" title="Raios e elevação" intro="Formas de seixo: botões em pílula, cartões com moldura dupla (casca de 32px, núcleo concêntrico). Sombras quentes, baixas e difusas: a pedra pousa na areia, não flutua.">
            <ul className="ds-radii">
              {radii.map(([t, v, use]) => (
                <li key={t}><span style={{ borderRadius: v }} /><code>{t}</code><span>{v} · {use}</span></li>
              ))}
            </ul>
            <ul className="ds-shadows">
              {shadows.map(([t, use]) => (
                <li key={t}><span style={{ boxShadow: `var(${t})` }} /><code>{t}</code><span>{use}</span></li>
              ))}
            </ul>
          </Block>

          <Block id="movimento" title="Movimento" intro="Entradas suaves ao rolar (opacidade e deslocamento), molas curtas nos estados de interação. Só transform e opacity. Com prefers-reduced-motion, tudo aparece já assentado.">
            <table className="ds-table">
              <thead><tr><th>Token</th><th>Valor</th><th>Uso</th></tr></thead>
              <tbody>
                <tr><td><code>--ease-out</code></td><td>cubic-bezier(0.16, 1, 0.3, 1)</td><td>entradas, revelações</td></tr>
                <tr><td><code>--ease-spring</code></td><td>cubic-bezier(0.32, 0.72, 0, 1)</td><td>hover, menus, botões</td></tr>
                <tr><td><code>--dur-fast</code></td><td>160ms</td><td>cor, foco</td></tr>
                <tr><td><code>--dur-base</code></td><td>280ms</td><td>hover, ícones</td></tr>
                <tr><td><code>--dur-slow</code></td><td>600ms</td><td>painéis, acordeão</td></tr>
                <tr><td><code>--dur-reveal</code></td><td>900ms</td><td>entrada na rolagem</td></tr>
              </tbody>
            </table>
          </Block>

          <Block id="botoes" title="Botões" intro="Pílulas sólidas como pedras. O ícone final fica num círculo próprio e se move no hover. Uma ação principal (Cereja) por área.">
            <div className="ds-row ds-row--sand">
              <Button variant="primary" icon="whatsapp" trailing="arrow-up-right">Primário</Button>
              <Button variant="secondary" trailing="arrow">Secundário</Button>
              <Button variant="ghost">Fantasma</Button>
              <Button variant="primary" disabled>Desabilitado</Button>
              <IconButton icon="arrow" label="Exemplo de botão de ícone" />
              <TextLink href="#/design-system">Link de texto</TextLink>
            </div>
            <div className="ds-row ds-row--night">
              <Button variant="light" trailing="arrow-up-right">Claro</Button>
              <Button variant="ghost-inverse">Fantasma inverso</Button>
              <IconButton icon="close" label="Exemplo inverso" inverse />
              <TextLink href="#/design-system" inverse>Link inverso</TextLink>
            </div>
            <div className="ds-row ds-row--sand">
              <Button size="sm" variant="secondary">Pequeno</Button>
              <Button size="md" variant="secondary">Médio</Button>
              <Button size="lg" variant="secondary">Grande</Button>
            </div>
          </Block>

          <Block id="campos" title="Campos" intro="Rótulo acima, ajuda ou erro abaixo, foco em anel visível. Sem rótulos flutuantes.">
            <div className="ds-fields">
              <TextField label="Nome" placeholder="Como podemos te chamar?" />
              <TextField label="E-mail" defaultValue="contato@" error="Este e-mail parece incompleto." />
              <SelectField label="Tipo de projeto" optional placeholder="Selecione" options={['Engenharia de software', 'Observabilidade']} />
              <TextField label="Desabilitado" disabled defaultValue="Somente leitura" />
              <TextArea label="Mensagem" hint="O que você precisa e para quem." rows={3} />
            </div>
            <div className="ds-fields ds-fields--night">
              <TextField inverse label="Nome (inverso)" placeholder="Sobre fundo escuro" />
              <TextField inverse label="E-mail (inverso)" error="Informe um e-mail para retorno." />
            </div>
          </Block>

          <Block id="badges" title="Badges e chips" intro="Categorias, status e tecnologias. O tom tracejado marca conteúdo provisório.">
            <div className="ds-row ds-row--sand">
              <Badge>neutro</Badge>
              <Badge tone="solid">sólido</Badge>
              <Badge tone="accent">destaque</Badge>
              <Badge tone="outline" mono>outline mono</Badge>
              <Badge tone="draft">conteúdo provisório</Badge>
              <ChipList items={['React', 'Django', 'PostgreSQL', 'Docker', 'Keycloak']} max={3} tone="outline" />
            </div>
            <div className="ds-row ds-row--night">
              <Badge tone="inverse" mono>inverso</Badge>
              <ChipList items={['Sentry', 'Datadog', 'OpenTelemetry']} tone="inverse" />
            </div>
          </Block>

          <Block id="cartoes" title="Cartões" intro="Moldura dupla: casca fina com linha e leve tom, núcleo interno com raio concêntrico. Em três tons.">
            <div className="ds-cards">
              <Bezel tone="light" interactive><div className="ds-card-demo"><span className="mono-label">light</span><p>Cartão sobre areia.</p></div></Bezel>
              <Bezel tone="night" interactive><div className="ds-card-demo"><span className="mono-label">night</span><p>Cartão na faixa noturna.</p></div></Bezel>
              <Bezel tone="accent"><div className="ds-card-demo"><span className="mono-label">accent</span><p>Cartão sobre Cereja.</p></div></Bezel>
            </div>
            <div className="ds-cards ds-cards--art">
              <RakeArt seed={0} tone="sand" ember label="RakeArt · sand" />
              <RakeArt seed={2} tone="toffee" label="RakeArt · toffee" />
              <RakeArt seed={4} tone="night" label="RakeArt · night" />
            </div>
          </Block>

          <Block id="apresentacao" title="Projetos, equipe e stack" intro="Componentes de apresentação ligados aos dados em src/data/. Mudou o dado, muda o site.">
            <div className="ds-showcase ds-showcase--night">
              <ProjectCard project={projects[1] ?? projects[0]} index={1} onOpen={() => undefined} />
            </div>
            <div className="ds-showcase ds-showcase--split">
              <MemberCard member={team[0]} index={0} />
              <TechCard category={technologies[6]} index={6} total={technologies.length} />
            </div>
          </Block>
        </main>
      </div>
    </div>
  );
}
