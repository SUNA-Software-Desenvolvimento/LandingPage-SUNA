// Conteúdo institucional: navegação, sobre, serviços e processo.
// Tecnologias, projetos e equipe ficam em arquivos próprios nesta pasta.
import type { NavItem, ProcessStep, Service } from './types';

/** `id` é o id da seção na página (âncora). */
export const navigation: NavItem[] = [
  { id: 'inicio', label: 'Início' },
  { id: 'sobre', label: 'Sobre nós' },
  { id: 'servicos', label: 'Serviços' },
  { id: 'tecnologias', label: 'Tecnologias' },
  { id: 'projetos', label: 'Projetos' },
  { id: 'equipe', label: 'Equipe' },
  { id: 'contato', label: 'Contato' },
];

export const hero = {
  title: 'transformamos ideias em soluções digitais completas.',
  lead: 'Projetamos, desenvolvemos e estruturamos soluções de software com arquiteturas robustas, tecnologia moderna e engenharia orientada a resultados.',
  primaryCta: 'Conversar sobre um projeto',
  secondaryCta: 'Conhecer nossos projetos',
  /** Nós do sistema desenhados na duna do topo. Puramente ilustrativos. */
  nodes: ['interface', 'api', 'dados', 'infra'],
  rail: ['arquitetura', 'aplicações', 'infraestrutura', 'qualidade', 'observabilidade'],
};

export const about = {
  eyebrow: 'Sobre a SUNA',
  statement: {
    before: 'uma equipe de engenharia que cuida da solução ',
    highlight: 'inteira',
    after: ': da primeira conversa ao sistema rodando, testado e monitorado.',
  },
  paragraphs: [
    'A SUNA é uma empresa de desenvolvimento de software. Trabalhamos com soluções completas: entendemos o problema, desenhamos a arquitetura, construímos as aplicações, testamos, publicamos a infraestrutura e acompanhamos o sistema depois da entrega.',
    'Cada etapa é feita pela mesma equipe. Quem desenha a arquitetura conversa com quem escreve o código, quem testa e quem mantém o ambiente no ar. É assim que o projeto não se perde entre fornecedores.',
  ],
  nameNote: 'suna é areia em japonês. a duna muda com o vento e continua no lugar: é como queremos que o software se comporte.',
  principles: [
    {
      title: 'Arquitetura antes do código',
      text: 'Decisões de estrutura, dados e integração são tomadas e registradas antes da primeira linha.',
    },
    {
      title: 'Qualidade verificada',
      text: 'Testes, análise estática e checagens de segurança rodam a cada mudança, não só no fim.',
    },
    {
      title: 'Quem constrói, acompanha',
      text: 'A equipe que desenvolve também publica, monitora e evolui o sistema.',
    },
  ],
  /** Camadas do ciclo completo, de baixo (concepção) para cima (manutenção). */
  layers: [
    { title: 'concepção', text: 'Problema, objetivos e requisitos.' },
    { title: 'arquitetura', text: 'Estrutura, dados, integrações e segurança.' },
    { title: 'implementação', text: 'Aplicações web, mobile e APIs.' },
    { title: 'testes', text: 'Unitários, integração, ponta a ponta e segurança.' },
    { title: 'infraestrutura', text: 'Containers, ambientes e implantação.' },
    { title: 'manutenção', text: 'Monitoramento, correções e evolução.' },
  ],
};

export const services: Service[] = [
  {
    id: 'engenharia',
    title: 'engenharia de software',
    summary: 'Sistemas sob medida, desenhados para crescer sem precisar ser refeitos.',
    icon: 'engineering',
    capabilities: [
      'Desenvolvimento de sistemas personalizados',
      'Arquitetura de software',
      'Desenvolvimento de APIs',
      'Integração entre sistemas',
      'Aplicações web e mobile',
    ],
    tools: ['Python', 'Django', 'FastAPI', 'TypeScript', 'React', 'Next.js', 'React Native', 'PostgreSQL'],
  },
  {
    id: 'infraestrutura',
    title: 'infraestrutura e devops',
    summary: 'Ambientes reproduzíveis e implantação automatizada, do servidor ao deploy.',
    icon: 'infra',
    capabilities: [
      'Docker e containerização',
      'Kubernetes',
      'Ambientes Linux',
      'Automação de processos',
      'Infraestrutura e deploy',
    ],
    tools: ['Docker', 'Kubernetes', 'Linux', 'Apache'],
  },
  {
    id: 'qualidade',
    title: 'qualidade e segurança',
    summary: 'Verificações automáticas em cada mudança, para o sistema não quebrar em silêncio.',
    icon: 'quality',
    capabilities: [
      'Testes unitários',
      'Testes de integração',
      'Testes end-to-end',
      'Análise estática de código',
      'Testes e verificações de segurança em CI',
      'Qualidade arquitetural',
    ],
    tools: ['Playwright', 'Codecov', 'Biome', 'Knip', 'Arch-Contract', 'Commitlint'],
  },
  {
    id: 'observabilidade',
    title: 'observabilidade',
    summary: 'Saber o que acontece no sistema antes que o usuário precise avisar.',
    icon: 'observability',
    capabilities: [
      'Monitoramento de aplicações',
      'Rastreamento de erros',
      'Métricas e logs',
      'Monitoramento de infraestrutura',
      'Instrumentação de aplicações',
    ],
    tools: ['Sentry', 'Datadog', 'New Relic', 'OpenTelemetry'],
  },
  {
    id: 'identidade',
    title: 'identidade e controle de acesso',
    summary: 'Quem entra, o que pode fazer e de onde vem: resolvido em um só lugar.',
    icon: 'identity',
    capabilities: [
      'Autenticação',
      'Autorização',
      'Gerenciamento de usuários',
      'Integração com provedores de identidade',
    ],
    tools: ['Keycloak'],
  },
];

export const process: ProcessStep[] = [
  {
    title: 'Descoberta e requisitos',
    text: 'Conversamos com quem usa e com quem decide para entender a rotina, o problema e o que precisa mudar.',
    deliverable: 'Escopo e requisitos registrados',
  },
  {
    title: 'Planejamento e arquitetura',
    text: 'Definimos a estrutura da solução, os dados, as integrações e as etapas de entrega.',
    deliverable: 'Desenho da arquitetura e plano de entregas',
  },
  {
    title: 'Design e desenvolvimento',
    text: 'Interfaces e código construídos em ciclos curtos, com você acompanhando cada parte.',
    deliverable: 'Versões funcionais a cada ciclo',
  },
  {
    title: 'Testes e validação',
    text: 'Testes automatizados, análise de código e validação com os usuários antes de publicar.',
    deliverable: 'Relatório de testes e cobertura',
  },
  {
    title: 'Infraestrutura e implantação',
    text: 'Ambientes em containers, publicação automatizada e configuração de acesso e segurança.',
    deliverable: 'Sistema publicado e documentado',
  },
  {
    title: 'Monitoramento e evolução',
    text: 'Erros, métricas e uso acompanhados de perto, com melhorias planejadas a partir deles.',
    deliverable: 'Painéis de monitoramento e evolução contínua',
  },
];
