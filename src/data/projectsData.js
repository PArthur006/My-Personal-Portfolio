// src/data/projectsData.js
// Dados dos projetos principais e em destaque

export const projectsData = [
  {
    category: 'Data & Security',
    featured: true,
    title: 'Secure Lakehouse Pipeline',
    description:
      'Pipeline em PySpark e Delta Lake seguindo arquitetura Medallion (Bronze, Silver e Gold), orquestrado com Prefect. Implementa anonimização de dados sensíveis para LGPD (hash SHA-256 com salt e mascaramento via Regex), preparação de features e testes automatizados de segurança com pytest.',
    imageUrl: '',
    githubUrl: 'https://github.com/PArthur006/secure_lakehouse_pipeline',
    liveUrl: '#',
    technologies: ['PySpark', 'Delta Lake', 'Prefect', 'LGPD', 'SHA-256', 'Regex', 'pytest'],
    carouselImages: []
  },
  {
    category: 'Software Engineering',
    featured: true,
    title: 'Glossário Reflexivo',
    description:
      'Progressive Web App desenvolvido para a pesquisa de especialização em Letras (IFB). Construído com Angular, TypeScript, SCSS e Supabase, com publicação em produção na Vercel.',
    imageUrl: '',
    githubUrl: '#',
    liveUrl: '#',
    technologies: ['Angular', 'TypeScript', 'SCSS', 'Supabase', 'PWA', 'Vercel'],
    carouselImages: []
  },
  {
    category: 'Data & Infrastructure',
    featured: false,
    title: 'Pentaho PDI + PostgreSQL ETL',
    description:
      'Pipeline ETL com Pentaho Data Integration (PDI) e PostgreSQL utilizando Star-Schema, enriquecimento de dados via API (FakeStoreAPI) e rastreamento histórico com SCD Tipo 2.',
    imageUrl: '',
    githubUrl: '#',
    liveUrl: '#',
    technologies: ['Pentaho PDI', 'PostgreSQL', 'Star-Schema', 'SCD Tipo 2', 'FakeStoreAPI'],
    carouselImages: []
  },
  {
    category: 'Software Engineering',
    featured: false,
    title: 'Decola - Brasil',
    description:
      'Aplicação web para simulação e visualização de compra de passagens aéreas, construída com Python, Bottle, SQLite/SQLAlchemy e autenticação segura com bcrypt.',
    imageUrl: '/assets/images/carousel/Decola-Brasil/DECOLA-BRASIL.png',
    githubUrl: 'https://github.com/PArthur006/epf-decola',
    liveUrl: '#',
    technologies: ['Python', 'Bottle', 'SQLite', 'SQLAlchemy', 'bcrypt'],
    carouselImages: []
  }
];

export function getFeaturedProjects() {
  return projectsData.filter(project => project.featured);
}
