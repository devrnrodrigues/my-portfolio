window.PROJECTS_ICONS = {
  layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>',
  database: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>',
  zap: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"></path></svg>',
  smartphone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect><line x1="12" y1="18" x2="12.01" y2="18"></line></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>',
  activity: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>'
};

window.PROJECTS_DATA = [
  {
    id: 'goal-management',
    indexLabel: 'PROJETO 01 / 03',
    title: 'Goal Management',
    g1: '#4a5259',
    g2: '#1e2226',
    lead: 'Plataforma web para planejamento estratégico de metas e execução diária de tarefas, unindo API RESTful em Java 21 e Spring Boot 4 a uma interface moderna em React 19 e TypeScript com quadros Kanban, métricas e colaboração por papéis.',
    repoUrl: 'https://github.com/devrnrodrigues/goal-management-backend',
    repoLabel: 'Backend · GitHub',
    secondaryRepoUrl: 'https://github.com/devrnrodrigues/goal-management-frontend',
    secondaryRepoLabel: 'Frontend · GitHub',
    role: 'Full Stack (Backend Java & Frontend React)',
    year: '2026',
    category: 'Plataforma Web + API REST · Produtividade',
    stackSummary: 'Java 21, Spring Boot 4, React 19',
    tags: [
      'Java 21',
      'Spring Boot 4',
      'Spring Security',
      'JWT & OAuth 2.0',
      'PostgreSQL',
      'Flyway',
      'Hibernate / JPA',
      'Actuator',
      'JUnit 5 & Mockito',
      'React 19',
      'TypeScript',
      'Vite',
      'Styled Components',
      'TanStack Query',
      'Framer Motion'
    ],
    cover: {
      src: 'imgs/goal-management.jpg',
      caption: 'Apresentação geral do Goal Management, plataforma web integrada à API Spring Boot.'
    },
    overview: [
      'O <strong>Goal Management</strong> foi criado para eliminar a fricção entre o planejamento estratégico de longo prazo e a execução diária de tarefas. Na aplicação web (<strong>React 19 + TypeScript + Vite + Styled Components</strong>), indivíduos e equipes acompanham indicadores consolidados no painel geral, organizam entregas em quadros Kanban com colunas dinâmicas, gerenciam prazos em calendário mensal, analisam relatórios e colaboram com permissões específicas por meta.',
      'No backend, a <strong>Goal Management API</strong> (<strong>Java 21 + Spring Boot 4.1.1 + PostgreSQL + Flyway</strong>) segue arquitetura modular <em>Package by Feature</em> com controle de acesso contextual por meta (<strong>OWNER, ADMIN e VIEWER</strong>), autenticação stateless JWT HMAC256 de 15 minutos, login social Google OAuth 2.0, rotação de refresh tokens, auditoria cronológica e <strong>83 testes automatizados</strong> executados em cerca de 10 segundos.'
    ],
    metrics: [
      { value: '31', label: 'Endpoints REST organizados por domínio com migrações versionadas via Flyway' },
      { value: '83', label: 'Testes automatizados (JUnit 5, Mockito e MockMvc) executados em ~10s' },
      { value: '3 papéis', label: 'Controle de acesso contextual por meta (OWNER, ADMIN e VIEWER)' }
    ],
    galleryNote: 'Telas reais da plataforma em React 19 e TypeScript integradas à API Spring Boot, cobrindo dashboard consolidado, metas colaborativas, quadro Kanban, relatórios, calendário, auditoria e autenticação.',
    gallery: [
      {
        type: 'wide',
        num: '01',
        src: 'imgs/goal-management/visao-geral.png',
        title: 'Visão Geral & Painel de Métricas',
        desc: 'Painel consolidado com meta prioritária, metas ativas, taxa de sucesso, sequência diária, gráfico de ritmo de entrega e calendário de prazos próximos, com carregamento via shimmer skeletons.'
      },
      {
        type: 'split',
        items: [
          {
            num: '02',
            src: 'imgs/goal-management/minhas-metas.png',
            title: 'Minhas Metas',
            desc: 'Listagem paginada com filtros por status, categoria e busca textual, barras de progresso calculadas automaticamente e gestão colaborativa de membros por papel.'
          },
          {
            num: '03',
            src: 'imgs/goal-management/quadro-kanban.png',
            title: 'Quadro de Tarefas (Kanban)',
            desc: 'Criação automática das colunas padrão ao cadastrar uma meta, reordenação dinâmica de colunas e movimentação de tarefas com recálculo imediato do progresso global.'
          }
        ]
      },
      {
        type: 'wide',
        num: '04',
        src: 'imgs/goal-management/relatorios.png',
        title: 'Relatórios & Saúde das Metas',
        desc: 'Indicadores consolidados de produtividade com taxa de conclusão, tempo médio de ciclo, aderência ao cronograma, distribuição por categoria e eficiência por prioridade.'
      },
      {
        type: 'split',
        items: [
          {
            num: '05',
            src: 'imgs/goal-management/calendario.png',
            title: 'Calendário de Entregas',
            desc: 'Grade temporal mensal destacando os prazos limites das metas e tarefas, protegida por regras de consistência temporal que impedem datas finais anteriores ao início.'
          },
          {
            num: '06',
            src: 'imgs/goal-management/atividades-recentes.png',
            title: 'Atividades Recentes',
            desc: 'Linha do tempo de auditoria cronológica registrando criações de metas, movimentações entre colunas Kanban, conclusões de tarefas e alterações de prioridade.'
          }
        ]
      },
      {
        type: 'spotlight',
        num: '07',
        eyebrow: '07 · Histórico de entregas',
        src: 'imgs/goal-management/metas-concluidas.png',
        title: 'Metas Concluídas & Impacto',
        desc: 'Registro histórico de objetivos finalizados com cálculo automático de dias de duração, total de tarefas entregues e acesso rápido ao detalhamento das entregas realizadas.',
        bullets: [
          'Auditoria nativa com createdAt e updatedAt gerenciados pela BaseAuditableEntity.',
          'Chaves UUID em todas as entidades expostas, evitando enumeração sequencial.',
          'Cálculo consolidado de tempo de ciclo e entregas concluídas por objetivo.'
        ]
      },
      {
        type: 'split',
        items: [
          {
            num: '08',
            src: 'imgs/goal-management/login.png',
            title: 'Autenticação e Login',
            desc: 'Acesso com e-mail e senha (BCrypt + JWT HMAC256 de 15 minutos) ou login social integrado via Google Identity Services (OAuth 2.0).'
          },
          {
            num: '09',
            src: 'imgs/goal-management/cadastro.png',
            title: 'Criação de Conta',
            desc: 'Cadastro com validação síncrona no frontend e Jakarta Bean Validation no backend, mapeando respostas 422 Unprocessable Entity diretamente nos campos do formulário.'
          }
        ]
      }
    ],
    archNote: 'Arquitetura Package by Feature no backend Java 21 e no frontend React 19, combinando controle de acesso contextual por meta, renovação de sessão sem race condition e observabilidade em porta dedicada.',
    architecture: [
      {
        icon: 'shield',
        tag: 'Segurança · RBAC/ACL',
        title: 'Permissões Contextuais por Meta',
        text: 'As permissões são validadas estritamente no contexto de cada meta (OWNER, ADMIN e VIEWER) antes de qualquer escrita. Soma-se BCrypt, JWT HMAC256 de 15 minutos, Google OAuth 2.0 e rotação de refresh tokens.'
      },
      {
        icon: 'database',
        tag: 'Persistência · PostgreSQL',
        title: 'Flyway, UUID & Chave Composta',
        text: 'Migrações SQL versionadas em db/migration, entidades com UUID nativo, tabela GoalMember com @EmbeddedId (goal_id e user_id), BaseAuditableEntity e joins explícitos para prevenir consultas N+1.'
      },
      {
        icon: 'layers',
        tag: 'Frontend · React 19 & TS',
        title: 'Renovação Anti-Race Condition & TanStack Query',
        text: 'O httpClient agrupa requisições 401 concorrentes em uma única promessa de renovação (refreshSessionOnce), integrado ao cache do TanStack Query v5, Design System em Styled Components e animações com Framer Motion.'
      },
      {
        icon: 'zap',
        tag: 'Contratos · API & Erros',
        title: 'GlobalExceptionHandler & Bean Validation',
        text: 'Respostas de erro padronizadas (400, 401, 403, 404, 422 e 500) com mensagens em português por campo, operações críticas sob @Transactional e coleção Postman oficial com scripts automatizados de autenticação.'
      },
      {
        icon: 'check',
        tag: 'Qualidade · 83 Testes',
        title: 'Unitários Puros & Web Slices em ~10s',
        text: 'Cobertura por domínio (21 em auth, 16 em user, 31 em goal e 15 em task) utilizando JUnit 5, Mockito, AssertJ e @WebMvcTest/MockMvc totalmente desacoplados do banco de dados.'
      },
      {
        icon: 'activity',
        tag: 'Observabilidade · Porta 8081',
        title: 'Actuator Isolado & Logs Rotativos',
        text: 'Spring Boot Actuator exposto em porta administrativa dedicada (8081) para health checks e métricas JVM/HikariCP, somado ao logback-spring.xml com rotação diária em application.log e filtro dedicado em error.log.'
      }
    ]
  },
  {
    id: 'travel-app',
    indexLabel: 'PROJETO 02 / 03',
    title: 'Travel App',
    g1: '#57544c',
    g2: '#242422',
    lead: 'Ecossistema completo de viagens com API REST em Java 25 e Spring Boot 4 integrada a um app mobile em React Native e Expo, reunindo destinos globais, clima ao vivo, cotação de voos em tempo real, avaliações com fotos e coleções pessoais.',
    repoUrl: 'https://github.com/devrnrodrigues/travel-app-backend',
    repoLabel: 'Backend · GitHub',
    secondaryRepoUrl: 'https://github.com/devrnrodrigues/travel-app-frontend',
    secondaryRepoLabel: 'Frontend · GitHub',
    role: 'Full Stack (Backend Java & Mobile)',
    year: '2026',
    category: 'App Mobile + API REST · Turismo',
    stackSummary: 'Java 25, Spring Boot 4, React Native',
    tags: [
      'Java 25',
      'Spring Boot 4',
      'Spring Security',
      'OAuth2 & JWT',
      'PostgreSQL',
      'Hibernate / JPA',
      'Cloudinary',
      'Open-Meteo API',
      'Booking.com API',
      'JUnit 5 & Mockito',
      'Actuator',
      'React Native',
      'Expo SDK 57',
      'TanStack Query'
    ],
    cover: {
      src: 'imgs/travel-app.jpg',
      caption: 'Apresentação geral do Travel App, experiência mobile integrada à API Spring Boot.'
    },
    overview: [
      'O <strong>Travel App</strong> foi projetado como um produto mobile de nível de produção integrado a um backend próprio de alta confiabilidade. No aplicativo (<strong>React Native 0.86 + Expo SDK 57</strong>), o viajante explora um catálogo global por categorias temáticas com paletas contextuais, consulta previsão do tempo ao vivo via <strong>Open-Meteo</strong>, visualiza resumos culturais e estimativas de custo geradas por IA, pesquisa passagens aéreas em tempo real via <strong>Booking.com (RapidAPI)</strong> e organiza favoritos, avaliações com fotos em formato polaroid e coleções pessoais.',
      'No servidor, a <strong>Travel App API</strong> (<strong>Java 25 + Spring Boot 4.1.1 + PostgreSQL</strong>) segue arquitetura modular <em>package by feature</em> com <strong>47 endpoints REST</strong>, segurança stateless JWT com rotação de refresh tokens em SHA-256 e detecção de reuso, login social com Google Sign-In, rate limiting nativo por <em>Token Bucket</em> em 4 níveis com proteção anti-memory leak e transações compensatórias para uploads WebP no <strong>Cloudinary</strong>, coberta por <strong>153 testes automatizados</strong>.'
    ],
    metrics: [
      { value: '47', label: 'Endpoints REST em 9 domínios com controle de acesso RBAC (USER e ADMIN)' },
      { value: '153', label: 'Testes automatizados desacoplados com JUnit 5, Mockito e MockMvc' },
      { value: '4 níveis', label: 'Rate limiting nativo por Token Bucket com limpeza automática anti-leak' }
    ],
    galleryNote: 'Fluxos reais do aplicativo em React Native e Expo, cobrindo onboarding, autenticação Google/JWT, exploração por categorias, clima ao vivo, cotação de voos e skeletons de carregamento.',
    gallery: [
      {
        type: 'mobile-trio',
        num: '01',
        title: 'Onboarding & Autenticação',
        desc: 'Apresentação inicial persistida localmente, cadastro e login com validação de senha (BCrypt + PasswordValidator de 8 a 72 caracteres) e autenticação nativa via Google Sign-In com validação criptográfica do ID Token e renovação silenciosa de sessão em respostas 401.',
        phones: [
          { src: 'imgs/travel-app/onboarding.png', label: 'Get Started' },
          { src: 'imgs/travel-app/login.png', label: 'Login · E-mail e Google' },
          { src: 'imgs/travel-app/cadastro.png', label: 'Criar Conta' }
        ]
      },
      {
        type: 'mobile-trio',
        num: '02',
        title: 'Descoberta, Exploração & Favoritos',
        desc: 'Feed com paginação infinita via TanStack Query (useInfiniteQuery), categorias temáticas com gradientes contextuais, busca com debounce e listagens livres de N+1 (@BatchSize(size = 50)) somadas a favoritos com chave primária composta no PostgreSQL.',
        phones: [
          { src: 'imgs/travel-app/descubra.png', label: 'Descubra' },
          { src: 'imgs/travel-app/explorar-destinos.png', label: 'Explorar Destinos' },
          { src: 'imgs/travel-app/favoritos.png', label: 'Favoritos' }
        ]
      },
      {
        type: 'mobile-trio',
        num: '03',
        title: 'Detalhes do Destino, Voos & Perfil',
        desc: 'Visualização completa do destino com galeria em alta definição, clima traduzido do Open-Meteo com cache TTL, estimativas em jsonb/text[], cotação de voos via Booking.com (RapidAPI) por códigos IATA e coleções de fotos convertidas para WebP no dispositivo antes do envio ao Cloudinary.',
        phones: [
          { src: 'imgs/travel-app/detalhes-destino.png', label: 'Detalhes & Clima ao Vivo' },
          { src: 'imgs/travel-app/busca-voos.png', label: 'Cotação de Voos' },
          { src: 'imgs/travel-app/perfil-colecoes.png', label: 'Perfil & Coleções' }
        ]
      },
      {
        type: 'mobile-trio',
        num: '04',
        title: 'Estados de Carregamento (Skeleton UI)',
        desc: 'Componentes de esqueleto translúcidos (Skeleton.js) que reproduzem as dimensões exatas de cartões, listas e cabeçalhos durante requisições assíncronas, eliminando saltos de layout e trabalhando em conjunto com o componente centralizado StateFeedbackView.',
        phones: [
          { src: 'imgs/travel-app/skeleton-descubra.png', label: 'Skeleton · Descubra' },
          { src: 'imgs/travel-app/skeleton-favoritos.png', label: 'Skeleton · Favoritos' },
          { src: 'imgs/travel-app/skeleton-perfil.png', label: 'Skeleton · Perfil' }
        ]
      }
    ],
    archNote: 'Arquitetura package by feature no backend Java 25 e no frontend React Native, priorizando segurança stateless, resiliência em integrações externas e alta cobertura de testes.',
    architecture: [
      {
        icon: 'shield',
        tag: 'Segurança · JWT & OWASP',
        title: 'Refresh Tokens em SHA-256 & Detecção de Reuso',
        text: 'Apenas o hash SHA-256 do refresh token é salvo no banco. A cada renovação o par anterior é invalidado; se um token revogado for reutilizado, todas as sessões do usuário são revogadas em cascata. Soma-se RBAC, BCrypt e cabeçalhos OWASP (HSTS, DENY, nosniff).'
      },
      {
        icon: 'zap',
        tag: 'Proteção · Rate Limiting',
        title: 'Token Bucket em 4 Níveis com Anti-Memory Leak',
        text: 'Filtro nativo segmentado por criticidade (AUTH 10/min, EXTERNAL 15/min, UPLOAD 20/min e GENERAL 120/min) com suporte a X-Forwarded-For e rotina @Scheduled a cada 10 minutos para expurgar baldes ociosos e impedir vazamento de memória.'
      },
      {
        icon: 'database',
        tag: 'Persistência · PostgreSQL',
        title: 'Tipos Nativos, Prevenção de N+1 & Cache TTL',
        text: 'Uso de @BatchSize(size = 50) no Hibernate para eliminar N+1, colunas nativas jsonb e text[] para metadados de IA, chave composta (@Embeddable FavoriteId) nos favoritos e cache relacional com TTL e fallback suave para o clima do Open-Meteo.'
      },
      {
        icon: 'layers',
        tag: 'Mídia & Resiliência',
        title: 'Transações Compensatórias & Pipeline WebP',
        text: 'O app converte automaticamente imagens para WebP (qualidade 0.85) antes do envio, e a API valida estritamente image/webp (<= 5MB). Uploads no Cloudinary ocorrem fora da transação JDBC via TransactionTemplate, com exclusão compensatória em caso de erro no banco.'
      },
      {
        icon: 'smartphone',
        tag: 'Frontend Mobile',
        title: 'React Native, TanStack Query & Interceptors',
        text: 'Estrutura modular com cache e paginação infinita, interceptor HTTP que renova o accessToken silenciosamente em erros 401, temas claro/escuro com paletas por categoria e tratamento centralizado de falhas de rede via StateFeedbackView.'
      },
      {
        icon: 'check',
        tag: 'Qualidade & Observabilidade',
        title: '153 Testes, Actuator & GlobalExceptionHandler',
        text: 'Suíte desacoplada cobrindo controllers (MockMvc), serviços, rate limit, validações e ErrorResponseDTO padronizado (400 a 502). Monitoramento com probes liveness/readiness e métricas no Spring Boot Actuator, além de logs estruturados SLF4J/Logback.'
      }
    ]
  },
  {
    id: 'music-analyser',
    indexLabel: 'PROJETO 03 / 03',
    title: 'Music Analyser',
    g1: '#524d47',
    g2: '#201e1b',
    lead: 'Aplicação desktop em Python voltada para Big Data e análise eficiente de grandes volumes de dados musicais, com importação em múltiplos formatos, limpeza automática, processamento em streaming via DuckDB e gráficos do Top 10 por gênero.',
    repoUrl: 'https://github.com/devrnrodrigues/music-analyser',
    repoLabel: 'Repositório · GitHub',
    secondaryRepoUrl: 'https://musicanalyser.vercel.app/',
    secondaryRepoLabel: 'Acessar site',
    role: 'Desenvolvedor Python & Análise de Dados',
    year: '2026',
    category: 'App Desktop · Big Data & Visualização',
    stackSummary: 'Python, DuckDB, Pandas, Tkinter',
    tags: [
      'Python',
      'DuckDB',
      'Pandas',
      'Matplotlib',
      'Tkinter',
      'TkinterDnD2',
      'Window Functions',
      'Big Data',
      'Multithreading',
      'OpenPyXL'
    ],
    cover: {
      src: 'imgs/music-analyser.jpg',
      caption: 'Apresentação geral do Music Analyser, aplicação desktop para análise de datasets musicais.'
    },
    overview: [
      'O <strong>Music Analyser</strong> é um projeto acadêmico da disciplina de Big Data desenvolvido em <strong>Python</strong> para transformar grandes datasets musicais em insights visuais claros, mesmo para usuários não técnicos. A aplicação importa arquivos em <strong>CSV, TSV, Excel (.xlsx/.xls), JSON e Parquet</strong> via seletor ou <em>Drag and Drop</em> (<strong>TkinterDnD2</strong>), valida formatos e colunas obrigatórias e exibe gráficos horizontais do Top 10 de músicas mais populares por gênero com <strong>Matplotlib</strong>.',
      'Pensado para alto desempenho com uso controlado de memória, o processamento utiliza <strong>DuckDB</strong> em streaming (com processamento em disco), <strong>Window Functions</strong> (<code>ROW_NUMBER</code> e <code>PARTITION BY</code>) e <strong>multithreading</strong> para manter a interface gráfica fluida com barra de progresso. Os resultados podem ser exportados em <strong>PNG, PDF, CSV ou Excel</strong>, tanto para o gênero selecionado quanto para todos os gêneros compactados automaticamente em <strong>ZIP</strong>.'
    ],
    metrics: [
      { value: '5 formatos', label: 'Importação nativa de CSV/TSV, Excel (.xlsx/.xls), JSON e Parquet' },
      { value: '4 saídas', label: 'Exportação em PNG, PDF, CSV e Excel, com pacote completo em ZIP' },
      { value: 'Streaming', label: 'Consultas em disco com DuckDB, Window Functions e multithreading' }
    ],
    galleryNote: 'Telas reais da aplicação desktop em Python com Tkinter e Matplotlib, cobrindo o fluxo completo desde a importação de grandes datasets até a visualização e exportação dos gráficos por gênero.',
    gallery: [
      {
        type: 'wide',
        num: '01',
        src: 'imgs/music-analyser/grafico-popularidade.png',
        title: 'Visualização Gráfica do Top 10 por Gênero',
        desc: 'Gráfico horizontal interativo em Matplotlib com suporte a múltiplos idiomas e caracteres especiais, seleção dinâmica de gênero, troca rápida de arquivo e exportação em PNG, PDF, CSV, Excel ou ZIP.'
      },
      {
        type: 'spotlight',
        num: '02',
        eyebrow: '02 · Fluxo de entrada',
        src: 'imgs/music-analyser/boas-vindas-upload.png',
        title: 'Boas-vindas & Importação de Arquivos',
        desc: 'Interface desktop simples e intuitiva em Tkinter com seleção de arquivo ou arrastar e soltar (TkinterDnD2), validação automática de colunas, barra de progresso em multithreading e modais integrados de ajuda.',
        bullets: [
          'Mapeamento inteligente de colunas que reconhece diferentes nomenclaturas entre datasets.',
          'Limpeza automática com remoção de nulos, duplicatas e conversão segura de tipos.',
          'Pasta fonts/ dedicada para renderização correta de títulos em múltiplos alfabetos.'
        ]
      }
    ],
    archNote: 'Arquitetura modular separando núcleo de dados (core/) e interface gráfica (interface/), com foco em Big Data, uso controlado de memória e responsividade no desktop.',
    architecture: [
      {
        icon: 'database',
        tag: 'Big Data · DuckDB',
        title: 'Streaming em Disco & Window Functions',
        text: 'Processamento otimizado de grandes volumes em streaming no DuckDB com uso controlado de memória, calculando rankings do Top 10 por gênero com ROW_NUMBER e PARTITION BY em data_processing.py.'
      },
      {
        icon: 'zap',
        tag: 'Pipeline · ETL & Limpeza',
        title: 'Ingestão Multi-formato & Mapeamento Inteligente',
        text: 'Módulos dedicados (data_loader.py e data_cleaner.py) que validam CSV/TSV, Excel, JSON e Parquet, reconhecem variações de nomes de colunas, removem nulos e duplicatas e convertem tipos com segurança.'
      },
      {
        icon: 'layers',
        tag: 'Arquitetura · Modular',
        title: 'Separação Core/Interface & Multithreading',
        text: 'Organização limpa entre core/ (carga, limpeza, processamento e exportação) e interface/ (janelas principais e modais de ajuda), utilizando multithreading para evitar travamentos da UI durante o processamento.'
      },
      {
        icon: 'activity',
        tag: 'Visualização · Exportação',
        title: 'Matplotlib Multilíngue & Lote em ZIP',
        text: 'Gráficos horizontais com fontes dedicadas para caracteres internacionais e módulo result_download.py capaz de exportar o gênero atual ou todos os gêneros compactados automaticamente em ZIP (PNG, PDF, CSV e Excel).'
      }
    ]
  }
];
