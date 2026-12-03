// Configuração institucional da SUNA. Contatos, redes e SEO ficam todos aqui.
// Campos vazios ('') não aparecem no site — preencha quando a informação existir.

/**
 * WhatsApp oficial, no formato internacional, só dígitos: 55 + DDD + número.
 * É a ÚNICA variável a mudar para trocar o número em todo o site.
 * Também pode vir do ambiente da Vercel: VITE_WHATSAPP_NUMBER.
 */
export const WHATSAPP_NUMBER: string = import.meta.env.VITE_WHATSAPP_NUMBER || '5598984194798';

export const site = {
  name: 'SUNA',
  legalName: 'SUNA Software e Desenvolvimento',
  tagline: 'Software que se molda — e permanece.',
  description:
    'A SUNA projeta, desenvolve e estrutura soluções de software completas: arquitetura, aplicações web e mobile, infraestrutura, qualidade e observabilidade.',
  /** Domínio final do site, sem barra no fim. Usado em SEO quando preenchido. */
  url: '',
  /** E-mail institucional. Vazio = não aparece no site. */
  email: '',
  /** Endpoint que recebe o formulário (POST JSON). Vazio = o formulário abre o WhatsApp. */
  contactEndpoint: import.meta.env.VITE_CONTACT_ENDPOINT || '',
  defaultMessage: 'Olá, SUNA! Vim pelo site e quero conversar sobre um projeto.',
};

export type SocialNetwork = 'instagram' | 'linkedin' | 'github';

/** Redes sociais. Remova ou acrescente itens; os que não tiverem `url` ficam ocultos. */
export const socials: { network: SocialNetwork; label: string; handle: string; url: string }[] = [
  { network: 'instagram', label: 'Instagram', handle: '@suna.develop', url: 'https://www.instagram.com/suna.develop/' },
  {
    network: 'github',
    label: 'GitHub',
    handle: 'SUNA-Software-Desenvolvimento',
    url: 'https://github.com/SUNA-Software-Desenvolvimento',
  },
  { network: 'linkedin', label: 'LinkedIn', handle: '', url: '' },
];

/** Exibe o número salvo em WHATSAPP_NUMBER como (98) 98419-4798. */
export function formatWhatsapp(number = WHATSAPP_NUMBER) {
  const local = number.replace(/^55/, '');
  const ddd = local.slice(0, 2);
  const rest = local.slice(2);
  const split = rest.length - 4;
  return `(${ddd}) ${rest.slice(0, split)}-${rest.slice(split)}`;
}

export function whatsappLink(message: string = site.defaultMessage) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
