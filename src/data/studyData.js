export const STORAGE_KEY = 'esus-study-dashboard-v3';

export const officialLinks = [
  {
    title: 'Portal oficial e-SUS APS',
    url: 'https://sisaps.saude.gov.br/sistemas/esusaps/',
    description: 'Centraliza sistemas, downloads, suporte, FAQ e materiais oficiais.',
  },
  {
    title: 'Educa e-SUS APS',
    url: 'https://educaesusaps.medicina.ufmg.br/',
    description: 'Trilhas, cursos, certificados e materiais de apoio.',
  },
  {
    title: 'Manual e-SUS APS',
    url: 'https://sisaps.saude.gov.br/sistemas/esusaps/docs/manual/',
    description: 'Indice completo dos manuais e modulos.',
  },
  {
    title: 'Apoio a Implantacao',
    url: 'https://sisaps.saude.gov.br/sistemas/esusaps/docs/manual/APOIO/',
    description: 'Arquitetura, HTTPS, GOV.BR, RNDS/CADSUS, LEDI e treinamento.',
  },
  {
    title: 'Ambiente de treinamento',
    url: 'https://sisaps.saude.gov.br/sistemas/esusaps/docs/manual/APOIO/Treinamento/',
    description: 'Instalacao em modo treinamento e base de laboratorio.',
  },
  {
    title: 'E-books do Educa e-SUS APS',
    url: 'https://educaesusaps.medicina.ufmg.br/ebooks/',
    description: 'Materiais complementares das trilhas.',
  },
  {
    title: 'Verificacao de certificados do Educa',
    url: 'https://educaesusaps.medicina.ufmg.br/moodle/admin/tool/certificate/index.php',
    description: 'Validacao dos certificados emitidos.',
  },
  {
    title: 'Historico educacional UNA-SUS',
    url: 'https://www.unasus.gov.br/cursos/historico_educacional',
    description: 'Historico e certificados de cursos complementares da APS.',
  },
  {
    title: 'Conasems - Ser Gestor SUS',
    url: 'https://mais.conasems.org.br/novidades/401_aprimore-sua-gestao-com-o-ser-gestor-sus-2025',
    description: 'Curso voltado a gestao municipal do SUS.',
  },
  {
    title: 'ENAP - catalogo de cursos',
    url: 'https://www.escolavirtual.gov.br/',
    description: 'Cursos gratuitos de politicas publicas, lideranca e gestao.',
  },
];

export const studyPlan = [
  {
    id: 'fase-0',
    title: 'Fase 0 - Fundamentos de SUS/APS e gestao publica',
    icon: 'GraduationCap',
    accent: 'emerald',
    objective:
      'Construir base conceitual de SUS, APS, financiamento, gestao municipal, regulacao e lideranca antes de entrar no e-SUS APS.',
    estimatedHours: 260,
    deliverables: [
      'Mapa conceitual do SUS, APS, PNAB e financiamento federal.',
      'Resumo executivo sobre papel do municipio e da gestao local.',
      'Glossario inicial de termos de saude publica e APS.',
    ],
    courses: [
      {
        id: 'enap-politicas-publicas-saude',
        title: 'ENAP - Politicas Publicas de Saude',
        hours: 10,
        type: 'Curso base',
        link: 'https://www.escolavirtual.gov.br/curso/503',
        why: 'Base de SUS, organizacao do sistema e papel da gestao publica em saude.',
      },
      {
        id: 'enap-introducao-politica-saude',
        title: 'ENAP - Introducao a Politica de Saude',
        hours: 30,
        type: 'Curso base',
        link: 'https://www.escolavirtual.gov.br/curso/1186',
        why: 'Complementa a logica de funcionamento da politica de saude no Brasil.',
      },
      {
        id: 'enap-ambito-local-saude',
        title: 'ENAP - Gestao de politicas publicas no ambito local: saude e assistencia social',
        hours: 10,
        type: 'Curso base',
        link: 'https://www.escolavirtual.gov.br/curso/498',
        why: 'Ajuda a entender execucao local, gestao municipal e territorio.',
      },
      {
        id: 'enap-regulacao-sus',
        title: 'ENAP - Regulacao de Sistemas de Saude do SUS',
        hours: 30,
        type: 'Curso estrategico',
        link: 'https://www.escolavirtual.gov.br/curso/894',
        why: 'Fortalece regionalizacao, redes e planejamento do SUS.',
      },
      {
        id: 'conasems-ser-gestor',
        title: 'Conasems - Ser Gestor SUS',
        hours: 180,
        type: 'Curso longitudinal',
        link: 'https://mais.conasems.org.br/novidades/401_aprimore-sua-gestao-com-o-ser-gestor-sus-2025',
        why: 'Desloca sua visao da implantacao de sistema para gestao e governanca municipal.',
      },
    ],
  },
  {
    id: 'fase-1',
    title: 'Fase 1 - Base para consultoria em e-SUS APS',
    icon: 'LayoutDashboard',
    accent: 'blue',
    objective:
      'Entrar na logica do e-SUS APS pela visao de gestao e pela camada tecnica de implantacao, integracao e sustentacao.',
    estimatedHours: 205,
    deliverables: [
      'Matriz inicial de comparacao IPM x e-SUS APS.',
      'Checklist de implantacao municipal.',
      'Mapa de perfis, lotacao, relatorios e governanca do dado.',
    ],
    courses: [
      {
        id: 'gestao-saude',
        title: 'Educa e-SUS APS - Pessoas na Gestao de Saude',
        hours: 80,
        type: 'Trilha principal',
        link: 'https://educaesusaps.medicina.ufmg.br/cursos/?id=4',
        why: 'Cobre e-Gestor APS, Siaps/SISAB, maturidade digital, interoperabilidade, perfis, agenda, relatorios e app Gestao.',
      },
      {
        id: 'tdic',
        title: 'Educa e-SUS APS - Profissionais TDIC',
        hours: 125,
        type: 'Trilha principal',
        link: 'https://educaesusaps.medicina.ufmg.br/cursos/?id=3',
        why: 'E a trilha mais alinhada ao perfil de ADS: infraestrutura, GOV.BR, XML CNES, RNDS/CADSUS, transmissao e LEDI.',
      },
    ],
  },
  {
    id: 'fase-2',
    title: 'Fase 2 - Visao operacional e assistencial',
    icon: 'Stethoscope',
    accent: 'violet',
    objective:
      'Entender como o sistema funciona na ponta para profissionais, agentes e tecnicos, com foco em fluxo do cidadao, territorio e registro.',
    estimatedHours: 160,
    deliverables: [
      'Fluxo assistencial resumido do PEC: cadastro -> acolhimento -> atendimento -> acompanhamento.',
      'Guia de treinamento por perfil: profissional, ACS e tecnico.',
      'Mapa dos apps moveis e suas finalidades.',
    ],
    courses: [
      {
        id: 'profissionais-saude',
        title: 'Educa e-SUS APS - Profissionais de Saude',
        hours: 80,
        type: 'Trilha operacional',
        link: 'https://educaesusaps.medicina.ufmg.br/cursos/?id=1',
        why: 'Ajuda a entender acolhimento, cadastro, fluxo assistencial e visao clinica do PEC.',
      },
      {
        id: 'agentes-aps',
        title: 'Educa e-SUS APS - Agentes da APS',
        hours: 40,
        type: 'Trilha territorial',
        link: 'https://educaesusaps.medicina.ufmg.br/cursos/?id=5',
        why: 'Fecha territorio, visita, microarea, filtros e uso do e-SUS Territorio.',
      },
      {
        id: 'tecnicos-aps',
        title: 'Educa e-SUS APS - Tecnicos da APS',
        hours: 40,
        type: 'Trilha operacional',
        link: 'https://educaesusaps.medicina.ufmg.br/cursos/?id=6',
        why: 'Consolida rotina tecnica, vacinacao, atividades coletivas e apoio assistencial.',
      },
    ],
  },
  {
    id: 'fase-3',
    title: 'Fase 3 - Cobertura completa e odontologia',
    icon: 'BadgeCheck',
    accent: 'amber',
    objective:
      'Fechar a cobertura do ecossistema para municipios que usam saude bucal e exigem visao mais completa da APS.',
    estimatedHours: 100,
    deliverables: [
      'Resumo de diferencas operacionais entre APS geral e saude bucal.',
      'Checklist de implantacao ou treinamento para odontologia.',
    ],
    courses: [
      {
        id: 'profissionais-saude-bucal',
        title: 'Educa e-SUS APS - Profissionais de Saude Bucal',
        hours: 80,
        type: 'Trilha complementar',
        link: 'https://educaesusaps.medicina.ufmg.br/cursos/?id=2',
        why: 'Permite falar com mais seguranca em municipio que usa odontologia no e-SUS APS.',
      },
      {
        id: 'tecnicos-saude-bucal',
        title: 'Educa e-SUS APS - Tecnicos da APS Saude Bucal',
        hours: 20,
        type: 'Trilha complementar',
        link: 'https://educaesusaps.medicina.ufmg.br/cursos/?id=7',
        why: 'Fecha a visao operacional de TSB/ASB.',
      },
    ],
  },
];

export const comparisonBlocks = [
  {
    title: 'Cadastro e territorio',
    icon: 'MapPinned',
    items: [
      'Cadastro individual, domiciliar e territorial',
      'Unificacao de cadastros',
      'Reterritorializacao',
      'Microarea, territorio e acompanhamento populacional',
    ],
  },
  {
    title: 'Fluxo assistencial',
    icon: 'ClipboardList',
    items: [
      'Acolhimento e lista de atendimentos',
      'SOAP e registro clinico',
      'Registro tardio',
      'Problemas/condicoes e continuidade do cuidado',
    ],
  },
  {
    title: 'Perfis e seguranca',
    icon: 'ShieldCheck',
    items: [
      'Perfis, lotacao e controle de acesso',
      'LGPD e governanca do dado',
      'Ciberseguranca e boas praticas',
    ],
  },
  {
    title: 'Agenda e acesso',
    icon: 'Route',
    items: [
      'Agenda da unidade',
      'Acesso e organizacao do fluxo',
      'Agenda online e canais digitais quando habilitados',
    ],
  },
  {
    title: 'Apps moveis',
    icon: 'Smartphone',
    items: ['e-SUS Territorio', 'e-SUS Vacinacao', 'Gestao e-SUS APS', 'Atividade Coletiva e AD'],
  },
  {
    title: 'Relatorios e monitoramento',
    icon: 'BarChart3',
    items: ['Relatorios gerenciais', 'Producao e consolidados', 'Acompanhamento do territorio e condicoes de saude'],
  },
  {
    title: 'Implantacao e sustentacao',
    icon: 'Layers3',
    items: ['Arquitetura centralizada e descentralizada', 'Banco, atualizacao, treinamento e suporte', 'Ambiente de laboratorio e homologacao'],
  },
  {
    title: 'Integracao',
    icon: 'Network',
    items: ['Apache Thrift', 'XML CNES e transmissao', 'RNDS/CADSUS e API LEDI'],
  },
];

export const managerialRoutes = {
  minas: [
    {
      title: 'UEMG - Especializacao em Gestao em Saude',
      type: 'Opcao acessivel / publica',
      url: 'https://www.uemg.br/courses3/course/gestao-saude',
      description: 'Boa ponte para gestao publica em saude com foco em sistemas e administracao do SUS.',
    },
    {
      title: 'UFMG - Mestrado Profissional em Gestao de Servicos de Saude',
      type: 'Meta de medio prazo',
      url: 'https://www.ufmg.br/prpg/wp-content/uploads/2021/08/Edital-Regular_MP_GSS_2026-1.pdf',
      description: 'Excelente para consolidar carreira gerencial com peso academico e aplicacao pratica.',
    },
    {
      title: 'PUC Minas - MBA em Gestao de Saude',
      type: 'Linha hospitalar / executiva',
      url: 'https://vemprapuc.pucminas.br/mba-em-gestao-de-saude-online',
      description: 'Mais aderente a gerencia de servicos, gestao de operacao e lideranca em saude.',
    },
    {
      title: 'Ciencias Medicas MG - Pos em Gestao Hospitalar',
      type: 'Linha hospitalar / executiva',
      url: 'https://pos.cmmg.edu.br/curso/gestao-hospitalar/',
      description: 'Boa opcao para aproximar seu perfil de gestao hospitalar e servicos especializados.',
    },
  ],
  brasil: [
    {
      title: 'ENSP/Fiocruz - Especializacao em Gestao em Saude (EAD)',
      type: 'Opcao nacional / SUS',
      url: 'https://ensino.ensp.fiocruz.br/pt-br/cursos/ead/especializacao/processos-seletivos/828',
      description: 'Muito forte para gestao do SUS, saude publica e trajetoria de lideranca.',
    },
    {
      title: 'Fiocruz - Politica, Planejamento e Gestao em Saude',
      type: 'Meta de edital publico',
      url: 'https://campusvirtual.fiocruz.br/portal/?q=noticia%2F96176',
      description: 'Excelente para aprofundar planejamento, governanca, intervencao e gestao publica.',
    },
    {
      title: 'USP/HCRP - Mestrado Profissional em Gestao de Organizacoes de Saude',
      type: 'Meta de medio/longo prazo',
      url: 'https://site.hcrp.usp.br/mestrado-profissional/',
      description: 'Bom caminho para posicionamento hospitalar e executivo com forte aplicacao pratica.',
    },
    {
      title: 'Einstein - MBA Executivo em Gestao de Saude',
      type: 'Linha hospitalar / privada',
      url: 'https://ensino.einstein.br/mba_executivo_em_gestao_de_saude_p1195/p',
      description: 'Mais aderente a direcao executiva, operacao e gestao de alta performance.',
    },
  ],
};

export const weekly12Plan = [
  {
    week: 'Semanas 1-2',
    title: 'Base do SUS/APS e politica publica',
    focus: ['Politicas Publicas de Saude', 'Introducao a Politica de Saude', 'Leitura inicial do portal e do manual'],
    output: 'Mapa do SUS/APS + glossario inicial + resumo executivo da APS.',
  },
  {
    week: 'Semanas 3-4',
    title: 'Gestao local e regulacao',
    focus: ['Gestao no ambito local', 'Regulacao de Sistemas de Saude do SUS', 'Inicio do Ser Gestor SUS'],
    output: 'Resumo de financiamento, governanca e gestao municipal.',
  },
  {
    week: 'Semanas 5-8',
    title: 'Trilha Pessoas na Gestao de Saude',
    focus: ['e-Gestor APS', 'Siaps/SISAB', 'Perfis, lotacao, agenda, relatorios'],
    output: 'Matriz inicial IPM x e-SUS APS + checklist de governanca.',
  },
  {
    week: 'Semanas 9-12',
    title: 'Inicio forte da trilha TDIC',
    focus: ['Arquitetura', 'Infraestrutura', 'XML CNES', 'GOV.BR', 'RNDS/CADSUS', 'LEDI'],
    output: 'Checklist de implantacao + desenho de laboratorio + plano tecnico inicial.',
  },
];

export const monthly24Plan = [
  {
    period: 'Meses 1-3',
    title: 'Fundacao SUS/APS + gestao publica',
    goals: ['Concluir base ENAP', 'Iniciar Ser Gestor SUS', 'Montar glossario e mapa da APS'],
  },
  {
    period: 'Meses 4-6',
    title: 'Gestao do e-SUS APS',
    goals: ['Concluir Pessoas na Gestao', 'Comecar comparacao IPM x e-SUS', 'Ler manuais centrais'],
  },
  {
    period: 'Meses 7-10',
    title: 'TDIC, implantacao e integracao',
    goals: ['Avancar forte em TDIC', 'Estruturar laboratorio', 'Mapear sustentacao e integracao'],
  },
  {
    period: 'Meses 11-14',
    title: 'Visao clinica e assistencial',
    goals: ['Concluir Profissionais de Saude', 'Refinar fluxo assistencial', 'Treinar por perfil'],
  },
  {
    period: 'Meses 15-17',
    title: 'Territorio e rotina operacional',
    goals: ['Concluir Agentes e Tecnicos APS', 'Mapear apps moveis', 'Fechar panorama da ponta'],
  },
  {
    period: 'Meses 18-20',
    title: 'Cobertura completa e odontologia',
    goals: ['Saude Bucal, se necessario', 'Fechar comparativo avancado', 'Consolidar playbook de implantacao'],
  },
  {
    period: 'Meses 21-24',
    title: 'Evolucao gerencial',
    goals: ['Escolher rota Minas ou fora de Minas', 'Preparar pos/mestrado', 'Montar portfolio gerencial'],
  },
];

export const quickLabs = [
  {
    title: 'Laboratorio 1 - Diagnostico municipal',
    description: 'Mapear estrutura, perfis, maturidade digital, fluxos e riscos de implantacao em um municipio ficticio.',
  },
  {
    title: 'Laboratorio 2 - Matriz IPM x e-SUS APS',
    description: 'Comparar cadastro, agenda, prontuario, relatorios, apps, integracao e sustentacao.',
  },
  {
    title: 'Laboratorio 3 - Ambiente de treinamento',
    description: 'Ler o apoio a implantacao, entender arquitetura e desenhar um laboratorio com foco em homologacao e aprendizado.',
  },
  {
    title: 'Laboratorio 4 - Roteiro de treinamento por perfil',
    description: 'Criar roteiro separado para gestao, profissional de saude, ACS e tecnico da APS.',
  },
];

export const tabs = [
  { id: 'sus', label: 'Especialista SUS', icon: 'Landmark' },
  { id: 'roadmap', label: 'Plano APS', icon: 'BookOpen' },
  { id: 'comparison', label: 'IPM x e-SUS', icon: 'ArrowRightLeft' },
  { id: 'management', label: 'Rotas gerenciais', icon: 'Building2' },
  { id: 'library', label: 'Biblioteca', icon: 'Library' },
];
