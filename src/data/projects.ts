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

import memorialDomBoscoCapa from '../assets/projetos/memorial-dom-bosco/capa.webp';
import memorialDomBoscoGaleria1 from '../assets/projetos/memorial-dom-bosco/galeria-1.webp';
import memorialDomBoscoGaleria2 from '../assets/projetos/memorial-dom-bosco/galeria-2.webp';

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
        alt: 'Relatório de pendência por disciplina no celular, com o número de alunos abaixo da média em cada disciplina por série',
      },
    ],
  },
  {
    slug: 'memorial-dom-bosco',
    name: 'Memorial Dom Bosco Maria Izabel Rodrigues',
    category: 'Plataforma',
    summary:
      'Totens de toque contam a história do Colégio Dom Bosco nas seis salas do memorial, e ex-alunos fazem check-in pelo celular e reencontram a turma.',
    problem: 'A história da escola, desde 1958, não tinha acervo digital nem um jeito de ser mostrada aos visitantes.',
    stack: ['React', 'TypeScript', 'Django', 'PostgreSQL', 'Docker', 'Nginx', 'Linux', 'Playwright'],
    description:
      'Sistema do memorial do Grupo Dom Bosco em São Luís, montado em seis salas temáticas com um totem de toque em cada uma. O visitante percorre a apresentação, a linha do tempo, as fotos e os vídeos de cada sala. Na entrada, um QR Code abre o check-in no celular, onde a pessoa se cadastra e envia fotos da sua época. Na última sala, qualquer um pode procurar ex-alunos pelo nome, pela turma, pelo ano ou pela década.',
    context:
      'O Grupo Dom Bosco mantém o memorial no Centro de São Luís, no prédio onde funcionou a primeira escola do grupo, aberta em 1958 como Jardim de Infância Pequeno Polegar. Não havia acervo digital: o sistema foi criado para reunir essa história em um só lugar.',
    objective:
      'Reunir a história da escola desde 1958, mostrá-la em totens nas seis salas do memorial e permitir que ex-alunos se encontrem e contribuam com fotos da sua época.',
    problemDetail:
      'O memorial é dividido em seis salas: Fundação, Diretores, Educadores, Artes, Esportes e Alunos. Cada uma tem textos, marcos e fotos próprios. Os totens ficam ligados o dia todo, sem ninguém por perto, e não podem ficar em branco se a internet cair. Os nomes dos ex-alunos estavam nas atas da escola, em planilhas separadas por ano, e precisavam virar uma lista pesquisável. As fotos enviadas pelos visitantes não podiam ir direto para os totens, e os dados pessoais precisavam ser tratados conforme a LGPD.',
    solution:
      'Cada totem abre a própria sala e guarda o conteúdo no aparelho. Assim, continua funcionando sem rede e só se atualiza quando ninguém está usando. A tela se ajusta ao totem deitado ou em pé. No check-in, o visitante confirma o e-mail com um código, aceita o termo de consentimento e envia até 3 fotos. Toda foto entra como pendente e só aparece nos totens depois de aprovada pela equipe. Um painel reúne os números, as aprovações e o registro de entradas e saídas. A importação das atas cadastra os ex-alunos em lote. O e-mail do visitante nunca aparece nos totens, que só abrem na rede da escola, enquanto o check-in e o painel ficam acessíveis de fora.',
    architecture: [
      'Totens (React + TypeScript, PWA) — mostram as seis salas e funcionam sem rede com o conteúdo guardado no aparelho',
      'Check-in (React, no celular) — cadastro do visitante, código por e-mail e envio de até 3 fotos',
      'API e painel (Django) — conteúdo das salas, curadoria das fotos, importação das atas e registro de entradas e saídas',
      'Banco de dados (PostgreSQL) — salas, marcos, fotos, ex-alunos e check-ins',
      'Nginx — entrega o app, as fotos e os vídeos, e limita os totens à rede da escola',
      'Servidor Linux com Docker Compose — implantação e HTTPS',
    ],
    results: [
      'Mais de 25 mil ex-alunos recuperados das atas da escola e disponíveis para busca na Sala 06',
      'Mais de 800 fotos históricas organizadas por sala e por período',
    ],
    client: 'Grupo Dom Bosco',
    year: '2026',
    links: [{ label: 'Memorial Dom Bosco', url: 'https://memorial.dbosco.com.br' }],
    cover: {
      src: memorialDomBoscoCapa,
      alt: 'Notebook com o totem da Sala 06 na aba Colegas, com a busca de ex-alunos por nome, turma, ano e década.',
    },
    gallery: [
      {
        src: memorialDomBoscoGaleria1,
        alt: 'Celular com o check-in do visitante, com os campos de nome, ano, turma, e-mail e redes sociais.',
      },
      { src: memorialDomBoscoGaleria2, alt: 'Aba Fotos da Sala 04 com as fotos de 1958 a 1962, cada uma com ano e legenda.' },
    ],
  },
];
