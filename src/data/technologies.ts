// Stack tecnológica da SUNA, organizada por finalidade.
// Para acrescentar uma ferramenta, inclua um item em `items` da categoria certa.
// Logos: só use o arquivo oficial do projeto (SVG em src/assets/tech/). Sem ele, o nome aparece em tipografia.
import type { TechCategory } from './types';

export const technologies: TechCategory[] = [
  {
    id: 'backend',
    title: 'Backend',
    purpose: 'Regras de negócio, APIs e serviços que sustentam cada sistema.',
    items: [
      { name: 'Python', role: 'serviços, dados e automação' },
      { name: 'Django', role: 'sistemas web completos e painéis administrativos' },
      { name: 'FastAPI', role: 'APIs rápidas e tipadas' },
      { name: 'PHP', role: 'sistemas e plataformas existentes' },
      { name: 'C#', role: 'aplicações e serviços .NET' },
      { name: 'JavaScript', role: 'serviços em Node.js' },
      { name: 'TypeScript', role: 'serviços com tipagem estática' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend e Mobile',
    purpose: 'Interfaces web e aplicativos que as pessoas usam no dia a dia.',
    items: [
      { name: 'React', role: 'interfaces web' },
      { name: 'Next.js', role: 'sites e aplicações com renderização no servidor' },
      { name: 'React Native', role: 'aplicativos Android e iOS' },
      { name: 'JavaScript', role: 'interatividade no navegador' },
      { name: 'TypeScript', role: 'interfaces com tipagem estática' },
    ],
  },
  {
    id: 'dados',
    title: 'Banco de Dados',
    purpose: 'Onde a informação do negócio fica guardada, consistente e consultável.',
    items: [{ name: 'PostgreSQL', role: 'banco relacional principal' }],
  },
  {
    id: 'infra',
    title: 'Infraestrutura e DevOps',
    purpose: 'Ambientes iguais do desenvolvimento à produção, publicados de forma automática.',
    items: [
      { name: 'Docker', role: 'empacotamento das aplicações' },
      { name: 'Containerização', role: 'ambientes isolados e reproduzíveis' },
      { name: 'Kubernetes', role: 'orquestração de containers' },
      { name: 'Linux', role: 'servidores e ambientes de execução' },
    ],
  },
  {
    id: 'identidade',
    title: 'Identidade e Autenticação',
    purpose: 'Login único, perfis e permissões controlados em um só lugar.',
    items: [{ name: 'Keycloak', role: 'identidade, SSO e controle de acesso' }],
  },
  {
    id: 'plataformas',
    title: 'Plataformas e Ecossistema',
    purpose: 'Plataformas abertas que implantamos, adaptamos e integramos.',
    items: [
      { name: 'Moodle', role: 'ambientes de ensino a distância' },
      { name: 'Apache', role: 'servidor web' },
      { name: 'Apache Superset', role: 'painéis e exploração de dados' },
    ],
  },
  {
    id: 'observabilidade',
    title: 'Observabilidade',
    purpose: 'Erros, desempenho e infraestrutura visíveis em tempo real.',
    items: [
      { name: 'Sentry', role: 'rastreamento de erros' },
      { name: 'Datadog', role: 'métricas, logs e infraestrutura' },
      { name: 'New Relic', role: 'desempenho de aplicações' },
      { name: 'OpenTelemetry', role: 'instrumentação padronizada' },
    ],
  },
  {
    id: 'qualidade',
    title: 'Qualidade e Análise de Código',
    purpose: 'Regras automáticas que mantêm o código limpo e a arquitetura coerente.',
    items: [
      { name: 'Arch-Contract', role: 'regras de camadas e dependências' },
      { name: 'Biome', role: 'formatação e lint' },
      { name: 'Commitlint', role: 'padrão de mensagens de commit' },
      { name: 'Knip', role: 'código e dependências sem uso' },
      // Grafia a confirmar: provavelmente "Stryker" (testes de mutação). Mantido como enviado.
      { name: 'Stryke', role: 'testes de mutação', review: true },
    ],
  },
  {
    id: 'testes',
    title: 'Testes',
    purpose: 'Verificações em cada nível, da função isolada ao fluxo completo no navegador.',
    items: [
      { name: 'Codecov', role: 'relatórios de cobertura' },
      { name: 'Playwright', role: 'testes ponta a ponta no navegador' },
      { name: 'Testes unitários', role: 'funções e componentes isolados' },
      { name: 'Testes de integração', role: 'partes do sistema trabalhando juntas' },
      { name: 'Testes end-to-end', role: 'fluxos completos, como o usuário faz' },
    ],
  },
];
