# LandingPage-SUNA

Landing page e portfólio da SUNA Software e Desenvolvimento. Feita com Vite, React e TypeScript.

## Rodar no computador

Requer Node 18 ou mais novo.

```bash
npm install
npm run dev      # abre em http://localhost:5173
npm run build    # gera a versão de produção em dist/
npm run preview  # testa a versão de produção
```

## Publicar na Vercel

1. Na Vercel, clique em **Add New → Project** e importe este repositório.
2. A Vercel detecta o Vite sozinha: build `npm run build`, pasta de saída `dist`.
3. A cada push na `main`, o site é publicado de novo.

## Onde editar o conteúdo

| O que | Onde |
| --- | --- |
| **Número do WhatsApp** (uma única variável) | `WHATSAPP_NUMBER` em `src/config/site.ts` ou `VITE_WHATSAPP_NUMBER` na Vercel |
| E-mail, redes sociais, domínio, endpoint do formulário | `src/config/site.ts` |
| Navegação, hero, sobre, serviços e processo | `src/data/content.ts` |
| Stack tecnológica | `src/data/technologies.ts` |
| Projetos do portfólio | `src/data/projects.ts` |
| Equipe | `src/data/team.ts` |
| Cores, fontes, espaçamentos, raios, sombras | `src/styles/tokens.css` |
| Logos | `src/assets/brand/` |

O formato de cada item está em `src/data/types.ts`. Os dados ficam separados da interface: para usar um CMS ou API no futuro, basta devolver objetos nesse formato.

### Portfólio

Os três projetos atuais são **modelos provisórios** (`placeholder: true`, aparecem marcados como "conteúdo provisório"). Para cada projeto real, siga as instruções no topo de `src/data/projects.ts`: troque os textos, coloque as imagens em `src/assets/projetos/<slug>/`, importe e mude `placeholder` para `false`. Em `results`, só resultados documentados. Cada projeto abre num modal e tem endereço próprio (`/#projeto/<slug>`). As categorias do filtro são criadas a partir dos projetos.

### Equipe

Os sete perfis são **provisórios**. Instruções no topo de `src/data/team.ts`: foto vertical 4:5 (mín. 800 × 1000 px), cargo, apresentação, especialidades, tecnologias e links. Para adicionar ou remover alguém, acrescente ou apague um item.

### Formulário de contato

Sem backend, o formulário valida os campos e abre a mensagem pronta no WhatsApp. Para receber por um servidor, CMS ou serviço de formulários, defina `VITE_CONTACT_ENDPOINT` (recebe um POST JSON). A lógica fica em `src/services/contact.ts`.

### Design System

Documentação viva em **`/#/design-system`** (link no rodapé) e regras em `DESIGN.md`. Primitivos reutilizáveis em `src/ui/` (Button, Badge, Field, Bezel, SectionHeader, Dialog, Reveal).

## Fontes

Instaladas pelo npm (sem Google Fonts no navegador):

- **Geist** (`@fontsource-variable/geist`): títulos e texto.
- **Instrument Serif** itálica (`@fontsource/instrument-serif`): só a palavra de destaque de cada título (`<em>`).
- **Geist Mono** (`@fontsource-variable/geist-mono`): rótulos, índices e metadados.

Para trocar, altere `--font-sans`, `--font-serif` e `--font-mono` em `src/styles/tokens.css` e os imports em `src/main.tsx`.

## Arte da marca

O planeta do topo é um shader WebGL (`src/lib/artShader.ts`) que roda ao vivo e pausa fora da tela. Sem WebGL, com movimento reduzido ou em economia de dados, aparece a imagem estática equivalente. As outras imagens (`src/assets/art/`) foram geradas pelo mesmo shader; para gerar novas, veja `scripts/art/README.md`.

## Estrutura

```
src/
  App.tsx              rota: site ou /#/design-system
  config/site.ts       WhatsApp, e-mail, redes, SEO, endpoint do formulário
  data/                conteúdo (content, technologies, projects, team) e tipos
  services/contact.ts  validação e envio do formulário
  lib/                 motion.ts (entradas e seção ativa) e artShader.ts (shader da marca)
  ui/                  primitivos do Design System
  components/          marca, ícones, núcleo do hero (Orb), arte, projeto/equipe/stack
  sections/            Header, Hero, About, Services, Technologies, Projects, Team, Process, Contact, Footer
  pages/               Home e DesignSystem
  styles/              tokens.css, base.css, ui.css, sections.css, design-system.css
```
