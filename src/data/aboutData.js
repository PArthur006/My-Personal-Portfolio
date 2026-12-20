// src/data/aboutData.js
// Conteúdo do Hero, Resumo, Experiência, Formação e Idiomas centralizados como dados

const aboutData = {
  hero: {
    headline: 'Pedro Arthur Rodrigues',
    subtitle: 'Engenharia de Dados & Back-End',
    tags: [
      'Python',
      'SQL',
      'Pandas',
      'PySpark',
      '.NET',
      'Cloud & Linux'
    ]
  },
  summary:
    'Estudante de Análise e Desenvolvimento de Sistemas (UCB), atuo com engenharia e processamento de dados no setor de Sensores e Dados da CNT e co-lidero arquitetura back-end, cloud e dados na Cloud to Code (C2C). Com passagem por desenvolvimento web e migração corporativa SAP na First Decision (Natura Indústria), foco em pipelines confiáveis, modelagem relacional/dimensional e boas práticas de privacidade e segurança (LGPD).',
  experiences: [
    {
      role: 'Estagiário - Laboratório de Modelos de IA (Sensores e Dados)',
      company: 'CNT / SEST SENAT',
      period: 'Out/2026 - Atual',
      bullets: [
        'Refatorei o pipeline de processamento de dados de sensores em Python e SQL, migrando o fluxo de arquivos .txt para banco de dados relacional.',
        'Reduzi o tempo estimado de processamento de cerca de 7 dias para ~6 horas, cortei o tempo de inicialização de ~10 min para 0,05 segundos e elevei a vazão de processamento em cenários de múltiplos bancos (de ~45 para ~80 amostras/segundo em processamento individual), além de aplicar o processamento paralelo em múltiplos núcleos.',
        'Estruturei rotinas de validação e detecção de inconsistências, além de apoio em documentação técnica e melhorias no firmware do sistema embarcado, usando C e C++.'
      ]
    },
    {
      role: 'Co-fundador & Tech Lead (Back-end, Cloud e Dados)',
      company: 'Cloud to Code (C2C)',
      period: '2026 - Atual',
      bullets: [
        'Responsável pelo desenvolvimento de arquitetura back-end, modelagem de banco de dados, governança de repositórios (GitFlow) e deploy em nuvem para projetos web, aplicativos e sistemas sob medida.'
      ]
    },
    {
      role: 'Estagiário de Dados, IA e Nuvem',
      company: 'First Decision',
      period: 'Out/2025 - Set/2026',
      bullets: [
        'Alocado no projeto Natura Indústria em migração de dados de SAP ECC para SAP S/4HANA.',
        'Atuação em pipelines ETL com SAP Data Services (BODS) e auditorias de reconciliação de dados utilizando SQL Server, PostgreSQL e Python.'
      ]
    }
  ],
  education: [
    {
      course: 'Análise e Desenvolvimento de Sistemas (ADS)',
      institution: 'Universidade Católica de Brasília (UCB)',
      status: 'Início: Ago/2026 · Em andamento'
    },
    {
      course: 'Técnico em Desenvolvimento de Sistemas',
      institution: 'SENAI',
      status: 'Em andamento · Prev. Mar/2027'
    },
    {
      course: 'Qualificação Profissional em Desenvolvimento Full-Stack',
      institution: 'SENAI',
      status: 'Concluído'
    }
  ],
  languages: [
    { name: 'Português', level: 'Nativo' },
    { name: 'Espanhol', level: 'C1' },
    { name: 'Inglês', level: 'B2' }
  ]
};

export default aboutData;
