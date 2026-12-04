// Portfólio da SUNA.
// ---------------------------------------------------------------------------
// Para cadastrar um projeto (veja o prompt base no Project SUNA, claude/portfolio-prompt-base.md):
//   1. Coloque as imagens em src/assets/projetos/<slug>/ (capa 1600×1100, galeria-1 1000×1250, galeria-2 1000×1000).
//   2. Importe-as aqui e acrescente o objeto na lista. A ordem da lista é a ordem no site.
//   3. Em `results`, só resultados medidos e documentados.
//   4. Imagens com fundo transparente ficam soltas na colagem. Se vierem com fundo escuro,
//      rode: python3 scripts/mockups/recortar.py src/assets/projetos/<slug>
import type { Project } from './types';

import sigvcCapa from '../assets/projetos/sigvc/capa.webp';
import sigvcGaleria1 from '../assets/projetos/sigvc/galeria-1.webp';
import sigvcGaleria2 from '../assets/projetos/sigvc/galeria-2.webp';

export const projects: Project[] = [
  {
    slug: 'sigvc',
    name: 'SIGVC',
    category: 'Sistema de gestão',
    summary:
      'Sistema de gestão escolar do Centro Educa Mais Viriato Correa: notas, simulados, avaliação de comportamento, frequência e relatórios da gestão em um só lugar.',
    // [CONFIRMAR] com a escola
    problem: 'Notas, simulados, frequência e indicadores da rede eram consolidados à mão, bimestre a bimestre.',
    stack: ['Python', 'Django', 'PostgreSQL', 'Next.js', 'React', 'TypeScript', 'Docker', 'Playwright'],
    description:
      'O SIGVC reúne a rotina pedagógica da escola em um único sistema, com painéis próprios para gestão, professores, alunos e funcionários. O professor cria simulados a partir de um banco de questões, lança notas e avalia o comportamento; o sistema calcula médias, situação do aluno e recuperação. A gestão acompanha aprovação, frequência, abandono e transferência por turma e por série, comparados às metas da rede, e exporta tudo em PDF. Desenvolvido por Rafael Silva e Ana Vitória Maciel, da SUNA, com Carlos Gaspar no frontend.',
    context:
      'Escola de ensino fundamental (9º ano) e médio com cursos técnicos, que acompanha indicadores e metas da rede estadual a cada bimestre. O sistema está em uso desde 2025.',
    objective:
      'Centralizar notas, avaliações e frequência para que a escola saiba, a cada bimestre, quem está aprovado, com pendência ou reprovado, sem montar relatórios à mão.',
    // [CONFIRMAR] com a escola
    problemDetail:
      'Simulados, avaliação de comportamento e frequência eram feitos e somados fora de um sistema único. A gestão precisava cruzar dados de várias fontes para chegar às taxas de aprovação, frequência, abandono e transferência pedidas pela rede, e o professor gastava tempo repetindo lançamentos.',
    solution:
      'Um sistema web com as regras de nota da escola embutidas: simulados corrigidos automaticamente, nota de comportamento calculada a partir da avaliação do professor, recuperação e prova final, situação do aluno por bimestre e no ano. Relatórios por turma, por série e por disciplina, chamada diária, relação nominal de pendências e encerramento do ano letivo com backup.',
    architecture: [
      'Frontend Next.js — painéis por perfil e telas responsivas para celular',
      'API Django REST — regras de nota, situação do aluno, recuperação e permissões',
      'PostgreSQL — turmas, alunos, avaliações, notas e frequência',
      'Relatórios em PDF — boletins, relatórios da turma e das séries, provas impressas',
      'Infraestrutura — Docker, Nginx e VPS Linux, com backups automáticos e monitoramento de erros',
    ],
    // [CONFIRMAR] fonte e data de cada contagem antes de publicar na main
    results: [
      'Mais de 350 alunos atendidos no ano letivo de 2026',
      'Mais de 4.480 avaliações de comportamento registradas',
      'Mais de 4.100 notas lançadas no sistema',
    ],
    client: 'Centro Educa Mais Viriato Correa',
    year: '2025',
    links: [{ label: 'Site da escola', url: 'https://cemviriatocorrea.com.br' }],
    cover: {
      src: sigvcCapa,
      alt: 'Relatório das Séries do SIGVC com o quantitativo de alunos aprovados, com pendência e reprovados, e a evolução bimestre a bimestre',
    },
    gallery: [
      {
        src: sigvcGaleria1,
        alt: 'Painel do professor no celular, com os números das turmas e o desempenho de cada turma pela média do boletim',
      },
      {
        src: sigvcGaleria2,
        alt: 'Tabela de pendência por disciplina, por série, com total e percentual sobre os alunos avaliados',
      },
    ],
  },
];
