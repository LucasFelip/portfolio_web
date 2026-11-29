// Estudos de caso. Só entram fatos confirmados; ao enriquecer (decisões técnicas, números, aprendizados), confirme
// com o Lucas. Nos casos do trabalho atual: sem nomes de sistemas, sem detalhes técnicos internos e sem números não
// autorizados. Campos de texto são { pt, en }.
export const caseStudies = [
  {
    id: 'dev-hub',
    organizacao: 'Pulse · Grupo Mateus',
    titulo: { pt: 'Hub de ambiente de desenvolvimento local', en: 'Local development environment hub' },
    contexto: {
      pt: 'Cada pessoa precisava montar na própria máquina bancos, mensageria, identidade e emuladores. Levava dias e gerava ambientes diferentes.',
      en: 'Each developer had to set up databases, messaging, identity and emulators on their own machine. It took days and produced inconsistent environments.',
    },
    acoes: {
      pt: [
        'Propus a ferramenta quando o apoio manual deixou de escalar.',
        'Desenvolvi quase integralmente o aplicativo desktop multiplataforma, com apoio pontual de design e empacotamento.',
        'Organizei os serviços em um catálogo versionado, atualizado sem publicar uma nova versão do aplicativo.',
      ],
      en: [
        'Proposed the tool when manual support stopped scaling.',
        'Built the cross-platform desktop app almost entirely, with occasional design and packaging help.',
        'Organized the services in a versioned catalog, updated without releasing a new version of the app.',
      ],
    },
    resultado: {
      metrica: { pt: 'Em uso pelos devs', en: 'In use by developers' },
      descricao: {
        pt: 'ambiente padronizado entre projetos e iniciado com um clique, segundo o retorno de quem usa',
        en: 'consistent environment across projects, started with one click, according to user feedback',
      },
    },
    stack: ['Flutter', 'Dart', 'Docker'],
  },
  {
    id: 'notifications',
    organizacao: 'Pulse · Grupo Mateus',
    titulo: { pt: 'Notificações in-app do ERP web', en: 'In-app notifications for the web ERP' },
    contexto: {
      pt: 'Faltava um canal central para avisar os usuários do ERP sobre novidades e manutenções, com público segmentado.',
      en: 'There was no central channel to tell ERP users about news and maintenance, with targeted audiences.',
    },
    acoes: {
      pt: [
        'Desenhei a solução, com apoio de arquitetura, e a apresentei a um comitê técnico.',
        'Construí a maior parte da API, do agendamento e publicação dos avisos à leitura por cada usuário.',
        'Evoluí e mantive o portal de administração em Angular, criado por outra pessoa do time.',
      ],
      en: [
        'Designed the solution, with architecture support, and presented it to a technical committee.',
        'Built most of the API, from scheduling and publishing announcements to per-user reading.',
        'Extended and maintained the Angular admin portal, originally created by a teammate.',
      ],
    },
    resultado: {
      metrica: { pt: 'Em produção desde out/2025', en: 'In production since Oct 2025' },
      descricao: { pt: 'canal central de avisos para milhares de usuários do ERP web', en: 'central announcement channel for thousands of web ERP users' },
    },
    stack: ['Java 21', 'Spring Boot', 'Azure Cosmos DB', 'Angular'],
  },
  {
    id: 'logistics-desk',
    organizacao: 'Pulse · Grupo Mateus',
    titulo: { pt: 'Atendimento de ocorrências de entrega', en: 'Delivery incident service desk' },
    contexto: {
      pt: 'Uma área de negócio tratava ocorrências de entrega em um protótipo criado em plataforma low-code com IA, fora do padrão corporativo.',
      en: 'A business unit handled delivery incidents on a prototype built with an AI low-code platform, outside corporate standards.',
    },
    acoes: {
      pt: [
        'Escrevi os planos de migração, em nuvem e on-premise; a escolha pela nuvem saiu do debate com a arquitetura.',
        'Reconstruí as regras de negócio em uma API Java, com login corporativo e acesso por perfil.',
        'Integrei dados corporativos para preencher e validar notas fiscais.',
        'Entreguei o sistema ao time responsável com um roteiro de transição; o front-end foi desenvolvido em equipe.',
      ],
      en: [
        'Wrote cloud and on-premise migration plans; the cloud choice came from discussion with architecture.',
        'Rebuilt the business rules in a Java API, with corporate sign-in and role-based access.',
        'Integrated corporate data to prefill and validate invoices.',
        'Handed the system over to the owning team with a transition guide; the front-end was a team effort.',
      ],
    },
    resultado: {
      metrica: { pt: 'Em produção desde jun/2026', en: 'In production since Jun 2026' },
      descricao: { pt: 'reconstruído no padrão corporativo, estabilizado e transferido ao time responsável', en: 'rebuilt to corporate standards, stabilized and handed over to the owning team' },
    },
    stack: ['Java 21', 'Spring Boot', 'PostgreSQL', 'Angular'],
  },
  {
    id: 'sapre',
    organizacao: 'Tribunal de Justiça do Maranhão',
    titulo: { pt: 'Pagamento de precatórios (SAPRE)', en: 'Court-ordered payments (SAPRE)' },
    contexto: {
      pt: 'Sistema de gestão de precatórios em Java EE (Java 11), com JSP/XHTML e PostgreSQL, rodando em Wildfly.',
      en: 'Court-ordered payment management system built on Java EE (Java 11), with JSP/XHTML and PostgreSQL, running on Wildfly.',
    },
    acoes: {
      pt: [
        'Estruturei o workflow do projeto no Jira para padronizar os processos internos.',
        'Automatizei a geração de documentos com Jasper Reports, com relatórios dinâmicos e validados.',
        'Integrei DBeaver, Eclipse e Wildfly 17+ em um ambiente Java EE (Java 11) com JSP/XHTML e PostgreSQL.',
      ],
      en: [
        'Structured the project workflow in Jira to standardize internal processes.',
        'Automated document generation with Jasper Reports, producing dynamic, validated reports.',
        'Integrated DBeaver, Eclipse and Wildfly 17+ in a Java EE (Java 11) environment with JSP/XHTML and PostgreSQL.',
      ],
    },
    resultado: {
      metrica: { pt: '7–8 → 2–3 meses', en: '7–8 → 2–3 months' },
      descricao: { pt: 'redução do tempo médio de pagamento de precatórios durante a minha atuação no projeto', en: 'reduction in the average payment time for court-ordered payments during my work on the project' },
    },
    stack: ['Java EE', 'PostgreSQL', 'Jasper Reports', 'Jira'],
  },
];
