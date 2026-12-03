// Portfólio da SUNA.
// ---------------------------------------------------------------------------
// Os itens abaixo são MODELOS PROVISÓRIOS (placeholder: true) para mostrar o layout.
// Para cadastrar um projeto real:
//   1. Copie um item, troque todos os textos entre colchetes e o `slug`.
//   2. Coloque as imagens em src/assets/projetos/<slug>/ e importe aqui:
//        import capa from '../assets/projetos/sistema-x/capa.webp';
//      depois use: cover: { src: capa, alt: 'Tela inicial do sistema X com ...' }
//   3. Mude `placeholder` para false (ou apague a linha).
//   4. Em `results`, só coloque resultados medidos e documentados.
// Quando não houver mais nenhum provisório, os avisos da seção somem sozinhos.
import type { Project } from './types';

const draft = {
  description: '[Descrição completa do projeto: o que é, para quem e como funciona.]',
  context: '[Contexto: quem é o cliente ou a instituição e como era a operação antes do projeto.]',
  objective: '[Objetivo: o que o projeto precisava alcançar.]',
  problemDetail: '[Problema identificado, com os detalhes que o levantamento revelou.]',
  solution: '[Solução desenvolvida: módulos, fluxos e decisões principais.]',
  architecture: [
    '[Camada ou serviço 1 e sua responsabilidade]',
    '[Camada ou serviço 2 e sua responsabilidade]',
    '[Como a solução é publicada e monitorada]',
  ],
  results: [],
  placeholder: true,
};

export const projects: Project[] = [
  {
    ...draft,
    slug: 'modelo-sistema-de-gestao',
    name: '[nome do projeto]',
    category: 'Sistema de gestão',
    summary: '[Resumo em uma ou duas frases: o que o sistema faz e para quem.]',
    problem: '[O problema que o projeto resolve, em uma frase.]',
    stack: ['[Tecnologia]', '[Tecnologia]', '[Tecnologia]'],
    featured: true,
  },
  {
    ...draft,
    slug: 'modelo-plataforma',
    name: '[nome do projeto]',
    category: 'Plataforma',
    summary: '[Resumo em uma ou duas frases: o que a plataforma faz e para quem.]',
    problem: '[O problema que o projeto resolve, em uma frase.]',
    stack: ['[Tecnologia]', '[Tecnologia]'],
  },
  {
    ...draft,
    slug: 'modelo-aplicativo',
    name: '[nome do projeto]',
    category: 'Aplicativo',
    summary: '[Resumo em uma ou duas frases: o que o aplicativo faz e para quem.]',
    problem: '[O problema que o projeto resolve, em uma frase.]',
    stack: ['[Tecnologia]', '[Tecnologia]'],
  },
];
