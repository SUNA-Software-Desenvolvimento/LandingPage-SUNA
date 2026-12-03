// Envio do formulário de projeto.
// Hoje: sem backend configurado, a mensagem é montada e aberta no WhatsApp oficial.
// Amanhã: defina VITE_CONTACT_ENDPOINT (ou site.contactEndpoint) e o formulário passa a fazer
// um POST JSON para essa URL — um backend próprio, um CMS ou um serviço de formulários.
import { site, whatsappLink } from '../config/site';

export type ProjectInquiry = {
  name: string;
  email: string;
  phone: string;
  company: string;
  type: string;
  message: string;
};

export type InquiryErrors = Partial<Record<keyof ProjectInquiry, string>>;

export function validateInquiry(data: ProjectInquiry): InquiryErrors {
  const errors: InquiryErrors = {};
  if (!data.name.trim()) errors.name = 'Diga como podemos te chamar.';
  if (!data.email.trim()) errors.email = 'Informe um e-mail para retorno.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) errors.email = 'Este e-mail parece incompleto.';
  if (data.message.trim().length < 10) errors.message = 'Conte um pouco mais sobre o projeto (mínimo de 10 caracteres).';
  return errors;
}

export function inquiryToMessage(data: ProjectInquiry) {
  const lines = [
    'Olá, SUNA! Quero apresentar um projeto.',
    '',
    `Nome: ${data.name.trim()}`,
    `E-mail: ${data.email.trim()}`,
  ];
  if (data.phone.trim()) lines.push(`Telefone: ${data.phone.trim()}`);
  if (data.company.trim()) lines.push(`Empresa/instituição: ${data.company.trim()}`);
  if (data.type) lines.push(`Tipo de projeto: ${data.type}`);
  lines.push('', data.message.trim());
  return lines.join('\n');
}

export type SubmitResult = { channel: 'endpoint' | 'whatsapp'; url?: string };

export async function submitInquiry(data: ProjectInquiry): Promise<SubmitResult> {
  if (site.contactEndpoint) {
    const response = await fetch(site.contactEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...data, source: 'site-suna' }),
    });
    if (!response.ok) throw new Error(`Falha no envio (${response.status})`);
    return { channel: 'endpoint' };
  }
  return { channel: 'whatsapp', url: whatsappLink(inquiryToMessage(data)) };
}
