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

Instaladas pelo npm, sem depender do Google Fonts no navegador:

- **Títulos:** [Unbounded](https://fonts.google.com/specimen/Unbounded), larga e arredondada como o logotipo, sempre em minúsculas.
- **Texto:** [Onest](https://fonts.google.com/specimen/Onest), neutra e muito legível em telas pequenas.
- **Rótulos técnicos:** [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono), para índices, metadados e nomes de ferramentas.

### Trocar a fonte de texto

Alternativas gratuitas para uso comercial:

- [Satoshi](https://www.fontshare.com/fonts/satoshi) (Fontshare): geométrica, combina com o "a" de um andar do logotipo.
- [General Sans](https://www.fontshare.com/fonts/general-sans) (Fontshare): um pouco mais firme, boa para textos longos.
- [Figtree](https://fonts.google.com/specimen/Figtree) (Google): arredondada e amigável.

Para usar uma fonte baixada:

1. Coloque os arquivos `.woff2` em `src/assets/fonts/`.
2. Declare a fonte no início de `src/styles/tokens.css`:

   ```css
   @font-face {
     font-family: 'Satoshi';
     src: url('../assets/fonts/Satoshi-Variable.woff2') format('woff2');
     font-weight: 300 900;
     font-display: swap;
   }
   ```

3. Troque a variável: `--font-text: 'Satoshi', system-ui, sans-serif;`
4. Se não for mais usar a Onest, remova `import '@fontsource-variable/onest';` de `src/main.tsx` e rode `npm uninstall @fontsource-variable/onest`.

## Estrutura

```
src/
  App.tsx              rota: site ou /#/design-system
  config/site.ts       WhatsApp, e-mail, redes, SEO, endpoint do formulário
  data/                conteúdo (content, technologies, projects, team) e tipos
  services/contact.ts  validação e envio do formulário
  lib/motion.ts        entradas na rolagem e seção ativa da navegação
  ui/                  primitivos do Design System
  components/          marca, ícones, jardim de areia, cards de projeto/equipe/stack
  sections/            Header, Hero, About, Services, Technologies, Projects, Team, Process, Contact, Footer
  pages/               Home e DesignSystem
  styles/              tokens.css, base.css, ui.css, sections.css, design-system.css
```
