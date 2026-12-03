import '../styles/design-system.css';
import type { CSSProperties, ReactNode } from 'react';
import { Brand } from '../components/Brand';
import { ArtImage, artwork } from '../components/Art';
import { MemberCard } from '../components/MemberCard';
import { ProjectRow } from '../components/ProjectRow';
import { TechRow } from '../components/TechRow';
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
  { token: '--ink-950', hex: '#140D08', role: 'Noite: hero e faixas escuras' },
  { token: '--ink-900', hex: '#1E140D', role: 'Superfície na noite' },
  { token: '--ink-800', hex: '#2B1C12', role: 'Cartão na noite' },
  { token: '--sand-400', hex: '#BFA486', role: 'Texto secundário na noite' },
  { token: '--espresso-600', hex: '#6B4A33', role: 'Texto secundário no dia' },
  { token: '--manteiga-200', hex: '#EFE2C7', role: 'Faixa clara alternativa' },
  { token: '--linho-50', hex: '#FCF7EC', role: 'Superfície elevada' },
  { token: '--cereja-400', hex: '#D9675C', role: 'Cereja legível na noite' },
  { token: '--cereja-700', hex: '#8A2F28', role: 'Hover do Cereja' },
];

const contrast = [
  ['Linho sobre ink-950', '16.6:1', 'AAA'],
  ['sand-400 sobre ink-950', '8.1:1', 'AAA'],
  ['cereja-400 sobre ink-950', '5.5:1', 'AA'],
  ['Espresso sobre Linho', '11.1:1', 'AAA'],
  ['espresso-600 sobre Linho', '6.9:1', 'AA'],
  ['Linho sobre Cereja', '5.8:1', 'AA'],
  ['Cereja sobre Linho', '5.8:1', 'AA'],
  ['Cereja sobre ink-950', '2.9:1', 'não usar em texto'],
];

const typeScale = [
  { token: '--fs-hero', cls: 'ds-type-hero', sample: <>Ideias em <em>soluções</em></>, spec: 'Geist 500 · clamp(2.75rem, 1rem + 6.4vw, 7.25rem) · -0.055em · 0.94' },
  { token: '--fs-display', cls: 'display', sample: <>Vamos <em>construir</em></>, spec: 'Geist 500 · clamp(2.25rem, 1rem + 4.2vw, 5rem) · -0.04em' },
  { token: '--fs-h2', cls: 'heading-2', sample: <>Título de <em>seção</em></>, spec: 'Geist 500 · clamp(2rem, 1rem + 3vw, 3.75rem)' },
  { token: '--fs-h3', cls: 'heading-3', sample: <>Título de bloco</>, spec: 'Geist 500 · clamp(1.4rem, 1rem + 1.1vw, 2rem)' },
  { token: '--fs-lead', cls: 'lead', sample: <>Texto de abertura de seção, mais largo e calmo.</>, spec: 'Geist 400 · clamp(1.08rem, 0.95rem + 0.4vw, 1.3rem) · 1.55' },
  { token: '--fs-body', cls: 'body', sample: <>Texto corrido, legível em telas pequenas, até 62 caracteres por linha.</>, spec: 'Geist 400 · 1.0625rem · 1.6' },
  { token: '--fs-label', cls: 'label', sample: <>Rótulo técnico</>, spec: 'Geist Mono 500 · 0.75rem · maiúsculas · 0.14em' },
];

const spaces = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const spacePx = [4, 8, 12, 16, 24, 32, 48, 64, 96, 128];
const radii = [
  ['--radius-xs', '8px', 'badges'],
  ['--radius-sm', '12px', 'campos'],
  ['--radius-md', '18px', 'fichas, recortes'],
  ['--radius-lg', '28px', 'imagens, retratos'],
  ['--radius-xl', '36px', 'cartões grandes'],
  ['--radius-pill', '999px', 'botões, navegação'],
];
const shadows = [
  ['--shadow-1', 'Nível 1 — ficha em repouso'],
  ['--shadow-2', 'Nível 2 — hover, imagens'],
  ['--shadow-night', 'Nível 3 — painéis e modal'],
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
        <span className="label">Design System · v2</span>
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
            <Eyebrow index="v2">SUNA Design System</Eyebrow>
            <h1 className="display">
              Noite quente, <em>fluxo</em> e precisão.
            </h1>
            <p className="lead">
              Faixas escuras em tons de Espresso alternam com faixas claras de Linho e Manteiga, empilhadas com o topo
              arredondado. A arte da marca é um fluxo líquido gerado pelo mesmo shader do hero, sempre na paleta oficial.
              Geist dá a precisão; a Instrument Serif itálica marca a palavra que importa. Tokens em{' '}
              <code>src/styles/tokens.css</code>, componentes em <code>src/ui/</code>.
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
              <li>Fundos claros: logo em Espresso. Fundos escuros: Linho ou Manteiga. Sobre Cereja: Linho.</li>
              <li>Área de respiro mínima: a altura do "u" do logotipo em todos os lados.</li>
            </ul>
          </Block>

          <Block id="cores" title="Cores" intro="Cinco cores oficiais, tons de apoio no mesmo matiz quente e tokens semânticos por função (surface, text, accent, action, line). O Cereja é a única cor de ação; na noite, palavras e índices usam o cereja-400.">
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
              <caption className="label">Contraste (WCAG 2.1)</caption>
              <thead><tr><th>Par</th><th>Razão</th><th>Nível</th></tr></thead>
              <tbody>{contrast.map(([a, b, c]) => <tr key={a}><td>{a}</td><td>{b}</td><td>{c}</td></tr>)}</tbody>
            </table>
          </Block>

          <Block id="tipografia" title="Tipografia" intro="Geist em tudo o que se lê, apertada nos títulos. Instrument Serif itálica só na palavra-chave de cada título (<em>). Geist Mono para rótulos, índices e metadados técnicos. Sentence case, nunca tudo em maiúsculas fora dos rótulos.">
            <ul className="ds-type">
              {typeScale.map((t) => (
                <li key={t.token}>
                  <span className={t.cls}>{t.sample}</span>
                  <code>{t.token} — {t.spec}</code>
                </li>
              ))}
            </ul>
          </Block>

          <Block id="espaco" title="Espaço e grid" intro="Escala de 4px. Seções respiram com --section-y (96 a 176px). Container de 1320px, margem fluida de 20 a 64px, grid de 12 colunas. Breakpoints: 560, 768, 1024 e 1280px; a navegação colapsa em 1100px.">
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

          <Block id="forma" title="Raios e elevação" intro="Pílulas para ações e navegação; raios maiores quanto maior o contêiner. Faixas empilhadas com --radius-sheet no topo. Sombras sempre tingidas de Espresso, luz vinda de cima à esquerda.">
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

          <Block id="movimento" title="Movimento" intro="Entradas suaves ao rolar, molas curtas na interação, o núcleo do hero em movimento lento (pausa fora da tela). Só transform e opacity. Com prefers-reduced-motion, tudo aparece parado e o núcleo vira imagem.">
            <table className="ds-table">
              <thead><tr><th>Token</th><th>Valor</th><th>Uso</th></tr></thead>
              <tbody>
                <tr><td><code>--ease-out</code></td><td>cubic-bezier(0.16, 1, 0.3, 1)</td><td>entradas, revelações</td></tr>
                <tr><td><code>--ease-spring</code></td><td>cubic-bezier(0.32, 0.72, 0, 1)</td><td>hover, menus, botões</td></tr>
                <tr><td><code>--dur-fast</code></td><td>180ms</td><td>cor, foco</td></tr>
                <tr><td><code>--dur-base</code></td><td>320ms</td><td>hover, ícones</td></tr>
                <tr><td><code>--dur-slow</code></td><td>700ms</td><td>painéis, acordeão, imagens</td></tr>
                <tr><td><code>--dur-reveal</code></td><td>1000ms</td><td>entrada na rolagem</td></tr>
              </tbody>
            </table>
          </Block>

          <Block id="botoes" title="Botões" intro="Pílulas. O ícone final fica num círculo próprio e se move no hover. Uma ação principal (Cereja) por área; as outras são claras ou contornadas.">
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

          <Block id="badges" title="Badges e chips" intro="Categorias, status e tecnologias, em cantos de 8px (não pílulas). O tracejado marca conteúdo provisório.">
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

          <Block id="cartoes" title="Cartões e arte" intro="Moldura dupla para cartões de destaque. Arte generativa (src/assets/art) para seções e para tudo o que ainda não tem foto real.">
            <div className="ds-cards">
              <Bezel tone="light" interactive><div className="ds-card-demo"><span className="label">light</span><p>Cartão sobre Linho.</p></div></Bezel>
              <Bezel tone="night" interactive><div className="ds-card-demo"><span className="label">night</span><p>Cartão na noite.</p></div></Bezel>
              <Bezel tone="accent"><div className="ds-card-demo"><span className="label">accent</span><p>Cartão sobre Cereja.</p></div></Bezel>
            </div>
            <div className="ds-cards ds-cards--art">
              <ArtImage src={artwork.service(0)} label="art-service-1" />
              <ArtImage src={artwork.service(3)} label="art-service-4" />
              <ArtImage src={artwork.project(2)} label="art-project-3" />
            </div>
          </Block>

          <Block id="apresentacao" title="Projetos, equipe e stack" intro="Componentes de apresentação ligados aos dados em src/data/. Mudou o dado, muda o site.">
            <div className="ds-showcase ds-showcase--night">
              <ProjectRow project={projects[0]} index={0} onOpen={() => undefined} />
            </div>
            <div className="ds-showcase ds-showcase--split">
              <MemberCard member={team[0]} index={0} />
              <TechRow category={technologies[6]} index={6} />
            </div>
          </Block>
        </main>
      </div>
    </div>
  );
}
