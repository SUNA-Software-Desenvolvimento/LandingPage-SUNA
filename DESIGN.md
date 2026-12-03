---
name: SUNA Software e Desenvolvimento
description: Design System v2 da SUNA — noite quente, fluxo e precisão.
version: 2.0
colors:
  official:
    toffee: "#b78b5a"
    manteiga: "#e5cfa5"
    linho: "#f9eed9"
    espresso: "#442d1d"
    cereja: "#a23931"
  support:
    ink-950: "#140d08"
    ink-900: "#1e140d"
    ink-800: "#2b1c12"
    sand-400: "#bfa486"
    espresso-600: "#6b4a33"
    manteiga-200: "#efe2c7"
    linho-50: "#fcf7ec"
    cereja-400: "#d9675c"
    cereja-700: "#8a2f28"
typography:
  sans: "'Geist Variable' — títulos (500, tracking -0.04 a -0.055em) e texto"
  serif: "'Instrument Serif' itálica — só a palavra-chave de cada título (<em>)"
  mono: "'Geist Mono Variable' — rótulos, índices, metadados, maiúsculas 0.14em"
  scale:
    hero: "clamp(2.75rem, 1rem + 6.4vw, 7.25rem) / 0.94"
    display: "clamp(2.25rem, 1rem + 4.2vw, 5rem)"
    h2: "clamp(2rem, 1rem + 3vw, 3.75rem)"
    h3: "clamp(1.4rem, 1rem + 1.1vw, 2rem)"
    lead: "clamp(1.08rem, 0.95rem + 0.4vw, 1.3rem)"
    body: "1.0625rem / 1.6"
    label: "0.75rem mono"
spacing: "base 4px (space-1..10: 4–128) · section-y clamp(96px, 11vw, 176px)"
grid: "container 1320px · gutter clamp(20px, 4.5vw, 64px) · 12 colunas"
breakpoints: "560 · 768 · 1024 · 1280 (navegação colapsa em 1100)"
radius: "xs 8 · sm 12 · md 18 · lg 28 · xl 36 · sheet clamp(28px, 4vw, 56px) · pill"
---

# Design System v2: SUNA

Documentação viva em `/#/design-system`. Tokens em `src/styles/tokens.css`, primitivos em `src/ui/`, componentes em `src/components/`, conteúdo em `src/data/` e `src/config/site.ts`.

## 1. Direção

**"Noite quente, fluxo e precisão."** Uma empresa de engenharia com marca madura: a base é escura, em tons tirados do Espresso (nunca preto puro), e alterna com faixas claras de Linho e Manteiga. As faixas são **folhas empilhadas**: cada seção sobe sobre a anterior com o topo arredondado (`--radius-sheet`).

A imagem da marca é um **fluxo líquido** — dunas e mármore — gerado por um shader próprio (`src/lib/artShader.ts`) e sempre restrito à paleta oficial. No hero ele roda ao vivo numa esfera, o "núcleo", cercada por órbitas com as camadas de um sistema (interface, api, dados, infra). As mesmas regras geram as imagens estáticas de `src/assets/art/` (veja `scripts/art/`), então toda a arte do site tem um tratamento só.

O que vem de cada referência:
- **Moodboard Amber:** cartões suaves com borda de luz, rótulos espaçados e o ponto de acento.
- **Bilexer:** título que mistura sans e serifa itálica, e topos arqueados das faixas.
- **Morrow Form:** arte de fluxo como material de imagem, filetes finos e processo numerado.
- **AgentAI:** noite, um único acento Cereja, navegação em pílula com a seção ativa preenchida e cartão de índice sobre o objeto do hero.
- **Tetsuo:** colagem de imagens sobrepostas, alternando o lado a cada projeto do portfólio.
- **Pixel Rise:** objeto central forte com tipografia grande ao lado.

## 2. Cor

- **Noite:** fundo `ink-950`; superfícies `ink-900` e `ink-800`.
- **Texto na noite:** Linho, com `sand-400` para o secundário (8:1).
- **Dia:** Linho e `manteiga-200`, texto Espresso e `espresso-600` (6.9:1).
- **Cereja:** é a única cor de ação (botões, foco, seção ativa). Na noite, palavras, índices e marcadores usam `cereja-400` (5.5:1), porque o Cereja puro sobre a noite dá só 2.9:1 e não serve para texto.
- **Serifa itálica:** em Manteiga na noite e em Cereja no dia.
- **Sombras:** sempre tingidas de Espresso, com luz vinda de cima à esquerda.
- **Grão:** uma camada fixa de grão (6%) cobre a página inteira.

## 3. Tipografia

Geist em tudo o que se lê. Títulos em peso 500, com espaçamento negativo e `text-wrap: balance`. Cada título tem no máximo uma expressão em **Instrument Serif itálica**, a palavra que importa. Geist Mono fica para rótulos, índices (`01`, `01 / 07`) e papéis das ferramentas. Sentence case sempre; maiúsculas só nos rótulos mono.

## 4. Componentes

- **Button:** pílula com ícone final num círculo próprio. Variantes `primary` (Cereja), `secondary`, `light`, `ghost` e `ghost-inverse`; tamanhos 44, 52 e 58px.
- **TextLink** e **IconButton** (o IconButton exige rótulo).
- **Badge:** cantos de 8px; o tom `draft`, tracejado, marca conteúdo provisório.
- **ChipList** e **Eyebrow** (pílula com ponto Cereja e índice).
- **Campos:** rótulo acima e erro abaixo, com `aria-describedby` e `role=alert`.
- **Bezel:** moldura dupla para cartões de destaque.
- **SectionHeader:** layout 7/5.
- **Dialog:** `<dialog>` nativo, com a variante `--sheet` (painel lateral).
- **Reveal:** controla as entradas ao rolar a página.
- **Orb:** shader ao vivo, com imagem estática, pausa fora da tela e respeito a `prefers-reduced-motion` e economia de dados.
- **Art / ArtImage:** imagens da marca e espaços provisórios.
- **ProjectRow:** colagem em camadas mais a ficha do projeto, alternando o lado a cada linha.
- **ProjectDetail:** painel lateral com galeria e ficha técnica.
- **MemberCard:** retrato 4:5 com o nome sobre a foto e tratamento sépia que revela a cor no hover.
- **TechRow:** cada ferramenta é uma ficha tipográfica com o papel dela; não há logos não oficiais.

## 5. Layout por seção

| Seção | Faixa | Composição |
| --- | --- | --- |
| Hero | noite | Título grande à esquerda, núcleo com órbitas à direita, cartão "o que entregamos" sobre ele, faixa mono no pé |
| Sobre | dia | Manifesto 8/12 com arte vertical 4/12; texto e princípios numerados em i, ii, iii |
| Serviços | noite | Palco fixo com a arte e as ferramentas da frente ativa; lista em acordeão à direita |
| Stack | dia | Linhas por finalidade: número em serifa, título com finalidade, fichas de ferramenta |
| Portfólio | noite | Filtro; colagens alternadas; detalhes em painel lateral (`#projeto/slug`) |
| Equipe | dia alternativo | Trilho horizontal de retratos com contador e setas |
| Processo | dia | Número gigante fixo à esquerda; etapas passando à direita, cada uma com a sua entrega |
| Contato | noite + arte | Título enorme, WhatsApp e canais à esquerda; formulário em cartão claro à direita |

Abaixo de ~900px tudo vira uma coluna: o núcleo vai para cima do título, o palco de serviços e o número fixo do processo somem, e a equipe continua em trilho. Não há rolagem horizontal e os alvos de toque têm 44px ou mais.

## 6. Movimento

- Entradas de 1000ms com `--ease-out` e atrasos escalonados.
- Molas de 320–700ms com `--ease-spring` na interação.
- O núcleo gira devagar e reage ao ponteiro; os rótulos de órbita flutuam.
- O número do processo troca conforme a rolagem.
- Só se animam `transform` e `opacity`. A exceção é a altura do acordeão, feita com `grid-template-rows`.
- Com movimento reduzido, nada anima e o núcleo vira imagem.

## 7. Marca

Os logos são PNG usados como máscara (`Brand`), então a proporção nunca muda. Em fundo escuro ficam em Linho ou Manteiga; em fundo claro, Espresso. O logo do cabeçalho troca de cor sozinho sobre as faixas claras. Os PNG têm cerca de 400px: para usos grandes ou impressão, é preciso o SVG oficial.

## 8. Não fazer

- Preto puro, cinza frio, roxo ou azul.
- Mais de um acento, ou glow.
- Glassmorphism fora da navegação fixa.
- Mais de uma palavra serifada por título.
- Três cartões iguais em linha.
- Números, clientes ou depoimentos inventados.
- Logos de tecnologia não oficiais, emojis, frases de agência.
