// Campos de texto são { pt, en }. Fonte do conteúdo e das datas: currículo (PDF em /public).
// statusLabel só existe pra experiências atuais (sem terminoAno) — usado no Hero pra montar o "$ status --current".
// Meses ficam em português (usados no cálculo de tempo). `destaques` são os bullets exibidos no card.
export const experiencesData = [
  {
    imagemLink: '/logos/pulse.jpg',
    instituicao: 'Pulse - Grupo Mateus',
    localizacao: 'São Luís, MA',
    inicioMes: 'Junho',
    inicioAno: '2025',
    terminoMes: '',
    terminoAno: '',
    cargo: {
      pt: 'Programador Pleno · Engenheiro de Software',
      en: 'Software Engineer (Mid-level)',
    },
    statusLabel: { pt: 'Engenheiro de software', en: 'Software engineer' },
    // Trabalho atual: descreve problema, papel e estado, sem nomes de sistemas nem detalhes técnicos internos.
    destaques: {
      pt: [
        'No time de Engenharia e Arquitetura, propus e desenvolvi, quase integralmente, um hub desktop (Flutter e Docker) que sobe o ambiente local a partir de um catálogo versionado de serviços, em uso pelos desenvolvedores.',
        'Desenhei, com apoio de arquitetura, e construí a maior parte das APIs de notificações e de pesquisas de satisfação do ERP web corporativo, ambas em produção para milhares de usuários.',
        'Liderei a reconstrução, no padrão corporativo, da API de um sistema de atendimento logístico nascido em plataforma low-code com IA, em produção e repassado ao time responsável.',
        'Assumi uma plataforma low-code de cadastros sobre bases legadas e implementei trilha de auditoria e otimizações de desempenho; em medição local, uma listagem caiu de 18,4 s para 1,3 s.',
        'Em rodízio de suporte, diagnostico falhas em serviços de outros times e capacito equipes em Kafka; também elaboro pareceres técnicos para a gestão.',
      ],
      en: [
        'In the Engineering and Architecture team, proposed and built, almost entirely, a desktop hub (Flutter and Docker) that starts the local environment from a versioned service catalog, in use by developers.',
        'Designed, with architecture support, and built most of the notification and satisfaction survey APIs of the corporate web ERP, both in production for thousands of users.',
        'Led the rebuild, to corporate standards, of the API of a logistics service desk first created on an AI low-code platform, now in production and handed over to the owning team.',
        'Took over a low-code record management platform on legacy databases and implemented an audit trail and performance improvements; in a local benchmark, one listing went from 18.4 s to 1.3 s.',
        'On a support rotation, I diagnose failures in other teams\' services and coach teams on Kafka; I also write technical assessments for management.',
      ],
    },
    tecnologias: ['Java', 'Spring Boot', 'Angular', 'Micro Frontends', 'Flutter', 'Docker', 'Azure Cosmos DB', 'PostgreSQL', 'SQL Server'],
    link: 'https://www.grupomateus.com.br/',
  },
  {
    imagemLink: '/logos/lsdi.png',
    instituicao: 'LSDI - UFMA',
    localizacao: 'São Luís, MA',
    inicioMes: 'Abril',
    inicioAno: '2025',
    terminoMes: '',
    terminoAno: '',
    cargo: {
      pt: 'Engenheiro de Infraestrutura de Software (Voluntário)',
      en: 'Software Infrastructure Engineer (Volunteer)',
    },
    statusLabel: { pt: 'Pesquisa voluntária', en: 'Volunteer research' },
    destaques: {
      pt: [
        'Administração do GitLab institucional do laboratório: repositórios, automações de pipeline e políticas de versionamento.',
        'Participação na definição da arquitetura de infraestrutura para armazenamento de dados brutos e eventos de Gêmeos Digitais Humanos (HDTs), contribuindo para escalabilidade e segurança.',
        'Suporte técnico a pesquisadores e desenvolvedores em boas práticas DevOps, provisionamento de ambientes e integração de ferramentas.',
      ],
      en: [
        "Administration of the lab's institutional GitLab: repositories, pipeline automation and versioning policies.",
        'Contributing to the definition of the infrastructure architecture for raw data and event storage for Human Digital Twins (HDTs), supporting scalability and security.',
        'Technical support for researchers and developers on DevOps best practices, environment provisioning and tool integration.',
      ],
    },
    tecnologias: ['GitLab CI/CD', 'DevOps', { pt: 'Armazenamento distribuído', en: 'Distributed storage' }],
    link: 'https://www.lsdi.ufma.br',
  },
  {
    imagemLink: '/logos/coreplan.png',
    instituicao: 'Coreplan Gestão Tecnologia e Serviços',
    localizacao: 'Fortaleza, CE',
    inicioMes: 'Outubro',
    inicioAno: '2023',
    terminoMes: 'Junho',
    terminoAno: '2025',
    cargo: { pt: 'Analista de Suporte de TI', en: 'IT Support Analyst' },
    destaques: {
      pt: [
        'Otimização da tramitação de demandas e integração de sistemas complexos em procuradorias (PGE-MA e PGM-SLZ), garantindo a continuidade do Sistema de Processos Automatizado (SPA).',
        'Automações em Python e Selenium que aumentaram em 40% os pagamentos pelo fluxo de RPV.',
        'Manuais, tutoriais e treinamentos personalizados que levaram cada colaborador a resolver, em média, 20 chamados por semana.',
        'Documentação de fluxos de processos em Bizagi, padronizando informações e a consistência dos dados.',
      ],
      en: [
        'Optimized demand handling and integrated complex systems at state and municipal attorney offices (PGE-MA and PGM-SLZ), ensuring continuity of the Automated Process System (SPA).',
        'Python and Selenium automations that increased payments through the RPV flow by 40%.',
        'Manuals, tutorials and tailored training that led each employee to resolve 20 tickets per week on average.',
        'Process flow documentation in Bizagi, standardizing information and data consistency.',
      ],
    },
    tecnologias: ['Python', 'Selenium', 'Bizagi'],
    link: 'https://www.coreplan.com.br/',
  },
  {
    imagemLink: '/logos/tjma.png',
    instituicao: 'Tribunal de Justiça do Maranhão',
    localizacao: 'São Luís, MA',
    inicioMes: 'Agosto',
    inicioAno: '2022',
    terminoMes: 'Outubro',
    terminoAno: '2023',
    cargo: { pt: 'Estagiário de Desenvolvimento de Software', en: 'Software Development Intern' },
    destaques: {
      pt: [
        'Redução do tempo médio de pagamento de precatórios de 7–8 meses para 2–3 meses, no sistema SAPRE.',
        'Workflow estruturado no Jira para padronizar os processos internos do projeto.',
        'Geração automatizada de documentos com Jasper Reports, com relatórios dinâmicos e validados.',
        'Integração de ferramentas (DBeaver, Eclipse, Wildfly 17+) em ambiente Java EE (Java 11) com JSP/XHTML e PostgreSQL.',
      ],
      en: [
        'Cut the average payment time for court-ordered payments from 7–8 months to 2–3 months in the SAPRE system.',
        "Structured a Jira workflow to standardize the project's internal processes.",
        'Automated document generation with Jasper Reports, producing dynamic, validated reports.',
        'Integrated tools (DBeaver, Eclipse, Wildfly 17+) in a Java EE (Java 11) environment with JSP/XHTML and PostgreSQL.',
      ],
    },
    tecnologias: ['Java EE', 'PostgreSQL', 'Jasper Reports', 'Jira'],
    link: 'https://www.tjma.jus.br/',
  },
  {
    imagemLink: '/logos/jucema.png',
    instituicao: 'Junta Comercial do Estado do Maranhão',
    localizacao: 'São Luís, MA',
    inicioMes: 'Setembro',
    inicioAno: '2021',
    terminoMes: 'Agosto',
    terminoAno: '2022',
    cargo: { pt: 'Estagiário de Desenvolvimento de Software', en: 'Software Development Intern' },
    destaques: {
      pt: [
        'Modernização do sistema de Consulta Empresarial: reestruturação da arquitetura e migração gradual da base legada (PL/SQL no Oracle).',
        'Testes comparativos com melhoria de 15–20% usando MongoDB e de 40% com Apache Pinot.',
        'Continuidade dos sistemas legados em Java 8, JSP e XHTML durante a migração.',
      ],
      en: [
        'Modernized the Business Lookup system: restructured the architecture and gradually migrated the legacy database (PL/SQL on Oracle).',
        'Comparative tests showing 15–20% improvement with MongoDB and 40% with Apache Pinot.',
        'Kept legacy Java 8, JSP and XHTML systems running throughout the migration.',
      ],
    },
    tecnologias: ['Apache Pinot', 'MongoDB', 'Oracle PL/SQL', 'Java EE'],
    link: 'https://portal.jucema.ma.gov.br/',
  },
];
