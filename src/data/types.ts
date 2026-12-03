// Tipos do conteúdo institucional. Mantêm os dados independentes da apresentação,
// prontos para virem de um CMS ou de uma API no futuro (basta devolver objetos com este formato).

export type IconName =
  | 'engineering'
  | 'infra'
  | 'quality'
  | 'observability'
  | 'identity'
  | 'arrow'
  | 'arrow-left'
  | 'arrow-up-right'
  | 'whatsapp'
  | 'instagram'
  | 'linkedin'
  | 'github'
  | 'globe'
  | 'mail'
  | 'menu'
  | 'close'
  | 'plus'
  | 'check'
  | 'send';

export type NavItem = { id: string; label: string };

export type Service = {
  id: string;
  title: string;
  summary: string;
  icon: IconName;
  capabilities: string[];
  /** Nomes que existem em `technologies` — viram chips ligados à stack. */
  tools: string[];
};

export type Technology = {
  name: string;
  /** O que a ferramenta faz no trabalho da SUNA, em poucas palavras. */
  role: string;
  /** Caminho de um logo oficial (SVG) quando existir. Sem ele, a ferramenta aparece só pelo nome. */
  logo?: string;
  /** true = grafia a confirmar com a equipe antes de publicar. */
  review?: boolean;
};

export type TechCategory = {
  id: string;
  title: string;
  purpose: string;
  items: Technology[];
};

export type ProjectImage = { src: string; alt: string };

export type ProjectLink = { label: string; url: string };

export type Project = {
  /** Identificador único, usado no endereço (#projeto/slug). */
  slug: string;
  name: string;
  category: string;
  /** Uma ou duas frases para o card. */
  summary: string;
  /** O problema que o projeto resolve, em uma frase (card). */
  problem: string;
  stack: string[];
  cover?: ProjectImage;
  gallery?: ProjectImage[];
  /** Página de detalhes */
  description: string;
  context: string;
  objective: string;
  problemDetail: string;
  solution: string;
  architecture: string[];
  /** Só resultados documentados. Deixe vazio se ainda não houver medição. */
  results?: string[];
  client?: string;
  year?: string;
  links?: ProjectLink[];
  /** Destaque ocupa a largura toda no topo do portfólio. */
  featured?: boolean;
  /** true = conteúdo provisório, aparece marcado como tal. */
  placeholder?: boolean;
};

export type MemberLink = { network: 'linkedin' | 'github' | 'globe'; url: string };

export type TeamMember = {
  id: string;
  name: string;
  role: string;
  bio: string;
  photo?: ProjectImage;
  specialties: string[];
  technologies: string[];
  links: MemberLink[];
  /** E-mail ou link de contato direto, quando a pessoa quiser receber contato. */
  contact?: string;
  placeholder?: boolean;
};

export type ProcessStep = { title: string; text: string; deliverable: string };
