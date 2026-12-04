// Equipe da SUNA.
// ---------------------------------------------------------------------------
// Os sete itens abaixo são PROVISÓRIOS (placeholder: true): nenhum nome, cargo ou foto é real.
// Para cada integrante:
//   1. Troque `name`, `role`, `bio`, `specialties`, `technologies` e `links`.
//   2. Foto: coloque em src/assets/equipe/<id>.webp (retrato vertical 4:5, mín. 800 × 1000 px),
//      importe aqui e use: photo: { src: foto, alt: 'Retrato de Nome Sobrenome' }
//   3. `contact` é opcional (ex.: 'mailto:nome@suna.dev'). Sem ele, o botão de contato não aparece.
//   4. Mude `placeholder` para false.
// Para adicionar alguém, acrescente um item; para remover, apague o item. A seção se reorganiza sozinha.
import type { TeamMember } from './types';
import rafaelFoto from '../assets/equipe/rafael-silva.webp';

const slot = (n: number): TeamMember => ({
  id: `integrante-${n}`,
  name: `Integrante ${String(n).padStart(2, '0')}`,
  role: '[Cargo ou função]',
  bio: '[Apresentação breve: experiência e o que a pessoa faz na SUNA, em duas frases.]',
  specialties: ['[Especialidade]', '[Especialidade]'],
  technologies: ['[Tecnologia]', '[Tecnologia]', '[Tecnologia]'],
  links: [],
  placeholder: true,
});

export const team: TeamMember[] = [
  {
    id: 'rafael-silva',
    name: 'Rafael Silva',
    // [CONFIRMAR] título do cargo
    role: 'Fundador · Backend e infraestrutura',
    bio: 'Fundador da SUNA e estudante de Engenharia de Software na UNDB. Trabalha do backend à infraestrutura: APIs em Django, bancos PostgreSQL, ambientes em Docker e Linux, e plataformas como Moodle e Apache Superset em produção.',
    photo: { src: rafaelFoto, alt: 'Retrato de Rafael Silva, de camisa branca, sorrindo' },
    specialties: ['Backend', 'Infraestrutura e DevOps', 'Análise de dados', 'Gestão de projetos'],
    technologies: ['Python', 'Django', 'PostgreSQL', 'Docker', 'Linux', 'Next.js', 'Moodle', 'Apache Superset'],
    // Acrescente aqui: { network: 'github', url: '...' }, { network: 'linkedin', url: '...' }
    links: [],
  },
  ...[2, 3, 4, 5, 6, 7].map(slot),
];
