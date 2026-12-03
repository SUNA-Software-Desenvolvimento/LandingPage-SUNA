---
name: SUNA Software e Desenvolvimento
description: Design System v1 da SUNA — o jardim de areia (karesansui) aplicado a uma empresa de engenharia de software.
version: 1.0
colors:
  toffee: "#b78b5a"
  manteiga: "#e5cfa5"
  linho: "#f9eed9"
  espresso: "#442d1d"
  cereja: "#a23931"
  linho-50: "#fcf7ec"
  manteiga-300: "#d9bf91"
  toffee-300: "#d4b48a"
  espresso-600: "#6b4a33"
  espresso-800: "#35231a"
  espresso-900: "#2b1c12"
  espresso-950: "#1f140d"
  cereja-700: "#8a2f28"
typography:
  display: "'Unbounded Variable' 500, lowercase, tracking -0.04em"
  text: "'Onest Variable' 400/500/600"
  mono: "'JetBrains Mono Variable' 500, rótulos em maiúsculas, tracking 0.16em"
  scale:
    display-xl: "clamp(2rem, 1rem + 4.7vw, 5.25rem)"
    display: "clamp(1.75rem, 1rem + 3.6vw, 4.5rem)"
    h2: "clamp(1.7rem, 1rem + 2.6vw, 3.2rem)"
    h3: "clamp(1.35rem, 2vw, 1.75rem)"
    h4: "1.2rem"
    lead: "clamp(1.06rem, 1.35vw, 1.22rem)"
    body: "1.0625rem"
    small: "0.9375rem"
    caption: "0.8125rem"
    eyebrow: "0.75rem"
spacing:
  base: "4px — space-1..10: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128"
  section-y: "clamp(88px, 11vw, 168px)"
  container: "1280px + gutter clamp(18px, 4.5vw, 56px)"
  grid: "12 colunas, gap clamp(16px, 2.4vw, 32px)"
breakpoints: "520 · 768 · 1024 · 1280 (navegação colapsa em 1120)"
rounded:
  xs: "6px"
  sm: "10px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  pill: "999px"
  bezel: "casca 32px, respiro 6px, núcleo 26px"
---

# Design System: SUNA Software e Desenvolvimento

Documentação viva: abra o site em `/#/design-system`. Tokens em `src/styles/tokens.css`, primitivos em `src/ui/`, componentes de apresentação em `src/components/`, conteúdo em `src/data/` e `src/config/site.ts`.

## 1. Atmosfera

**Norte criativo: "o jardim de areia".** O símbolo da SUNA é uma pedra pousada em areia rastelada. O site inteiro parte dessa imagem: o chão é areia (Manteiga e Linho), o que se coloca na página é pedra (Espresso e Cereja), e os sulcos contornam o conteúdo em vez de passar por baixo. Uma duna muda com o vento e continua no lugar — é a promessa de um software bem arquitetado.

Para uma empresa de engenharia, o jardim ganha uma segunda leitura: **pedras são componentes, sulcos são fluxos**. No topo, quatro nós (interface → api → dados → infra) estão pousados na duna e os sulcos se abrem em volta deles, como num diagrama de arquitetura desenhado na areia.

- Densidade 4/10 (respiro generoso, uma ideia por faixa) · Variação 7/10 (assimetria controlada) · Movimento 5/10 (CSS fluido, sem bibliotecas).
- Ritmo de faixas: areia (hero) → Linho (sobre) → Espresso (serviços) → Manteiga (stack) → noite profunda (portfólio) → Manteiga (equipe) → Linho (processo) → Cereja (contato) → noite profunda (rodapé). Faixas escuras e a de contato entram com uma **crista de duna** (`DuneEdge`).

## 2. Cores e papéis

Paleta oficial (inalterável): **Toffee** #B78B5A, **Manteiga** #E5CFA5, **Linho** #F9EED9, **Espresso** #442D1D, **Cereja** #A23931. Tons de apoio no mesmo matiz cobrem texto secundário (`espresso-600`), noites (`espresso-900/950`), Toffee legível no escuro (`toffee-300`) e hover (`cereja-700`).

Componentes usam apenas tokens semânticos: `--bg-canvas`, `--bg-surface`, `--bg-raised`, `--bg-night`, `--bg-night-deep`, `--bg-accent`, `--text-primary`, `--text-secondary`, `--text-inverse*`, `--action-primary/secondary`, `--line*`, `--focus-ring*`.

**Regra da pedra vermelha:** o Cereja aparece uma vez por faixa — uma ação, um destaque, um marcador. Só a faixa de contato é inteira Cereja. Cereja sobre Manteiga (4.4:1) só em texto grande.

Contraste verificado: Espresso/Linho 11.1:1 · Espresso/Manteiga 8.4:1 · Espresso-600/Manteiga 5.2:1 · Linho/Cereja 5.8:1 · Linho/Espresso-900 14.3:1 · Toffee-300/Espresso-900 8.4:1.

## 3. Tipografia

- **Unbounded** (títulos, nomes, números de etapa): sempre minúscula, como o logotipo; tracking negativo; `text-wrap: balance`.
- **Onest** (leitura): 400 no corpo, 600 em rótulos de campos e botões. Linhas até ~62ch.
- **JetBrains Mono** (camada técnica): rótulos de seção, índices `01 / 09`, nomes de ferramentas, metadados, chips de tecnologia. Maiúsculas espaçadas só neste papel.
- Sem serifas, sem itálico, sem texto em gradiente.

## 4. Componentes

- **Botão** (`ui/Button`): pílula sólida, 44/52/58px. Variantes `primary` (Cereja), `secondary` (Espresso), `light` (Linho sobre Cereja), `ghost`, `ghost-inverse`. Ícone final num círculo próprio ("botão dentro do botão") que se desloca no hover; `:active` reduz a 0.98.
- **TextLink**, **IconButton** (círculo 44–48px, rótulo obrigatório).
- **Badge / ChipList / Eyebrow** (`ui/Badge`): tons `neutral`, `solid`, `accent`, `outline`, `inverse` e `draft` (tracejado Cereja = conteúdo provisório). Eyebrow = índice + rótulo mono + traço de acento.
- **Campos** (`ui/Field`): rótulo acima, ajuda ou erro abaixo (`role="alert"`, `aria-describedby`), foco em anel. Versões claras e `inverse`.
- **Bezel** (`ui/Bezel`): moldura dupla — casca fina com linha e leve tom, núcleo com raio concêntrico. Tons `light`, `night`, `accent`.
- **SectionHeader**: eyebrow + h2 (esquerda) e lead (direita), colapsa em 860px.
- **Dialog**: sobre `<dialog>` nativo (foco preso, Esc, retorno de foco, clique fora fecha).
- **Reveal**: entrada por IntersectionObserver único; sem JS ou com movimento reduzido, tudo aparece.
- **Apresentação**: `ProjectCard` (+ variante destaque com recorte em camadas), `ProjectDetail` (modal com ficha técnica), `MemberCard` (retrato 4:5 com tratamento sépia que revela a cor no hover), `TechCard` (ficha por finalidade), `RakeArt` (arte provisória de areia rastelada no lugar de imagens que ainda não existem).

## 5. Layout

Container de 1280px, grid de 12 colunas. Composições por seção:
- Hero: título grande no topo à esquerda, apoio abaixo, pedra da marca no pico da duna à direita, trilho vertical mono na borda.
- Sobre: manifesto em largura total; abaixo, texto 5/12 e diagrama de camadas 7/12 (lâminas deslocadas, a mais alta em Espresso).
- Serviços: índice em linhas (acordeão acessível), nunca três cartões iguais.
- Stack: bento assimétrico 7/5 · 4/4/4 · 5/7 · 6/6; a primeira categoria é a pedra escura.
- Portfólio: filtro por categoria, destaque 7/5, grade de duas colunas em diagonal.
- Equipe: quatro colunas escalonadas; trilho com encaixe no celular.
- Processo: 3 × 2 com setas entre etapas; cada etapa termina numa "entrega".
- Contato: título em largura total; canais à esquerda, formulário em moldura noturna à direita.

Tudo colapsa para uma coluna abaixo de ~768px, sem rolagem horizontal; alvos de toque ≥ 44px.

## 6. Profundidade e movimento

Sombras sempre quentes, baixas e difusas (`--shadow-1..3`): a pedra pousa, não flutua. Blur só no cabeçalho fixo. Transições com `--ease-out` (entradas) e `--ease-spring` (interação), apenas `transform`/`opacity` (exceção: altura do acordeão via `grid-template-rows`). `prefers-reduced-motion` desliga entradas, deriva da areia e animações.

## 7. Marca

Logos são PNG transparentes usados como máscara (`Brand`), então a cor vem do CSS e a proporção nunca muda. Fundo claro → Espresso; escuro → Manteiga/Linho; Cereja → Linho. Os PNG atuais têm ~400px: para usos grandes (assinatura gigante, impressão, telas 2x acima de ~220px) é preciso a versão vetorial (SVG) oficial.

## 8. Não fazer

Gradientes decorativos, glassmorphism fora do cabeçalho, glow, roxo/azul "de IA", serifas, itálico, preto puro, três cartões iguais em linha, números ou depoimentos inventados, logos de tecnologia não oficiais, emojis, "Scroll to explore", linguagem de agência ("eleve", "revolucione").
