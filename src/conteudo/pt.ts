// Textos em português (v0). A versão em inglês entra depois com a mesma forma
// (specs/design.md, seção 4). Todo texto aqui segue as regras de conteúdo do
// CLAUDE.md: nenhum número inventado, nada que o Gustavo não confirmou,
// nenhuma outra pessoa citada e nenhum nome de empresa nos cases.

export type Bloco =
  | { tipo: "paragrafo"; texto: string }
  | { tipo: "lista"; itens: string[] };

export type SecaoCase = {
  titulo: string;
  // Forma especial de mostrar a seção na página do case (design 18).
  tipo?: "versoes" | "metricas" | "aprendizado";
  blocos: Bloco[];
};

export type Case = {
  slug: string;
  etapas: string[];
  fatos: { rotulo: string; valor: string }[];
  ilustracao: "onboarding" | "fluxo";
  titulo: string;
  resumo: string;
  secoes: SecaoCase[];
};

const setupGuiado: Case = {
  slug: "setup-guiado",
  etapas: ["Discovery", "Protótipo", "v0 em produção"],
  fatos: [
    { rotulo: "Meu papel", valor: "Product Manager" },
    { rotulo: "Contexto", valor: "Fintech B2B, onboarding" },
    { rotulo: "Métrica-alvo", valor: "Time to First Value (TFV)" },
    { rotulo: "Resultado", valor: "v0 em produção" },
  ],
  ilustracao: "onboarding",
  titulo: "Setup guiado: menos adivinhação no primeiro dia",
  resumo:
    "Uma ideia minha para reduzir o Time to First Value do onboarding, do discovery à v0 em produção.",
  secoes: [
    {
      titulo: "O problema",
      blocos: [
        {
          tipo: "paragrafo",
          texto:
            "Eu trabalhava numa fintech B2B com uma plataforma financeira: contas a pagar, contas a receber, conciliação bancária e relatórios. O cliente novo encontrava muitas telas de configuração e nenhuma indicação do que fazer primeiro. Ele tinha que adivinhar o que configurar para começar a usar o que contratou.",
        },
        {
          tipo: "paragrafo",
          texto:
            "Isso aparecia numa métrica de negócio. O Time to First Value (TFV), o tempo até o cliente ter o primeiro valor com a plataforma, estava alto no onboarding.",
        },
      ],
    },
    {
      titulo: "De onde veio a ideia",
      blocos: [
        {
          tipo: "paragrafo",
          texto:
            "Antes de ir para produto, eu trabalhava no onboarding e guiava os clientes na mão. Eu sabia onde eles travavam. A ideia foi minha: um setup inicial que leva o cliente pelo que é obrigatório e, depois, direto ao objetivo que ele escolher.",
        },
      ],
    },
    {
      titulo: "Discovery",
      blocos: [
        {
          tipo: "paragrafo",
          texto:
            "Conversei com clientes operadores e administradores para entender o caminho de cada perfil. Dentro da empresa, levei a ideia ao time de onboarding e aos C-levels com um protótipo de alta fidelidade.",
        },
      ],
    },
    {
      titulo: "Escopo em versões",
      tipo: "versoes",
      blocos: [
        { tipo: "paragrafo", texto: "Dividi a proposta em três versões." },
        {
          tipo: "lista",
          itens: [
            "v0: o setup completo numa sequência só. Os passos obrigatórios eram cadastro da empresa, usuários, classificações e contas bancárias, com a conta digital aberta ali mesmo, dentro do setup. Centros de custo, projetos e unidades de negócio eram opcionais.",
            "v1: caminhos por objetivo. Se o cliente quer começar por pagamentos, o setup pede só o necessário e guia até o primeiro pagamento.",
            "vFinal: IA embarcada para ler documentos e agilizar o processo.",
          ],
        },
        {
          tipo: "paragrafo",
          texto: "A v0 foi para produção. Eu prototipei, desenvolvi e entreguei a tela.",
        },
      ],
    },
    {
      titulo: "Como eu mediria",
      tipo: "metricas",
      blocos: [
        {
          tipo: "paragrafo",
          texto:
            "Não deu tempo de medir o resultado depois do lançamento. O plano era este:",
        },
        {
          tipo: "lista",
          itens: [
            "comparar o TFV dos clientes novos que entraram antes e depois do setup;",
            "acompanhar quantos clientes terminam o setup e o tempo total de configuração;",
            "fazer uma pergunta curta de satisfação no fim do setup;",
            "conferir se os chamados de suporte durante o onboarding não subiram.",
          ],
        },
      ],
    },
    {
      titulo: "O que eu faria diferente",
      tipo: "aprendizado",
      blocos: [
        {
          tipo: "paragrafo",
          texto:
            "Faria o protótipo mais cedo. Com ele pronto antes, a aprovação dos stakeholders viria mais rápido e o desenvolvimento começaria antes.",
        },
      ],
    },
  ],
};

const esteSite: Case = {
  slug: "este-site",
  etapas: ["Spec", "IA", "Medição"],
  fatos: [
    { rotulo: "Meu papel", valor: "Produto, design e código" },
    { rotulo: "Contexto", valor: "Portfólio pessoal" },
    { rotulo: "Métrica-alvo", valor: "Visitas do LinkedIn e downloads do currículo" },
    { rotulo: "Resultado", valor: "No ar, medindo com PostHog" },
  ],
  ilustracao: "fluxo",
  titulo: "Este site: construído com IA, a partir de uma spec",
  resumo:
    "Spec-driven development na prática: requisitos, design e tarefas antes do código, com medição real no PostHog.",
  secoes: [
    {
      titulo: "Por que construir assim",
      blocos: [
        {
          tipo: "paragrafo",
          texto:
            "Eu queria colocar em prática o uso de IA e ter a experiência de aplicar os conceitos que venho estudando. Um template pronto resolveria o site, mas não me ensinaria nada sobre construir com IA.",
        },
      ],
    },
    {
      titulo: "Como eu trabalhei",
      blocos: [
        {
          tipo: "paragrafo",
          texto:
            "Usei spec-driven development, com ferramentas de IA como Claude Code, Codex e Antigravity. Antes de qualquer linha de código, escrevi três documentos com a IA: requisitos (o que o site faz e para quem), design (como ele é construído) e tarefas (a ordem de construção). Cada documento só avançava depois da minha aprovação, e cada requisito tem critérios de aceite em Gherkin, os mesmos que eu usava nos cards do trabalho.",
        },
        {
          tipo: "paragrafo",
          texto:
            "Também escrevi os textos antes de criar o repositório. Nenhuma página começa a ser construída sem o conteúdo pronto.",
        },
      ],
    },
    {
      titulo: "Decisões",
      blocos: [
        {
          tipo: "lista",
          itens: [
            "Nenhum número inventado. Eu não tinha dados para provar resultados dos meus cases. Em vez de estimar, decidi medir o próprio site com o PostHog: visitas que vêm do LinkedIn, downloads do currículo, cases abertos. A medição só começa depois que o visitante aceita os cookies, e o IP fica anônimo.",
            "Identidade nova para o site e o currículo. Pesquisei combinações de cores e calculei o contraste de cada uma pelo padrão de acessibilidade WCAG antes de escolher. Na pesquisa, descobri que meu currículo atual tinha meu nome em texto branco sobre fundo escuro, que alguns sistemas de triagem (ATS) podem não ler. O currículo novo vai ser refeito com a mesma identidade do site.",
          ],
        },
      ],
    },
    {
      titulo: "O que eu aprendi",
      tipo: "aprendizado",
      blocos: [
        {
          tipo: "paragrafo",
          texto:
            "A documentação precisa estar muito bem feita para o desenvolvimento dar certo. E ela não fica pronta de primeira: a spec mudou várias vezes no caminho, quando eu revi a regra dos aprendizados, quando decidi não citar a empresa no case e quando acrescentei seções novas depois de estudar outros portfólios. A cada mudança, eu atualizei a spec antes de seguir.",
        },
      ],
    },
  ],
};

export const pt = {
  meta: {
    titulo: "Gustavo Idalgo | Product Manager",
    descricao:
      "Product Manager de SaaS financeiro B2B, em busca de vaga como PM Júnior ou Pleno.",
  },
  pularParaConteudo: "Pular para o conteúdo",
  acessibilidade: {
    abrir: "Opções de acessibilidade",
    titulo: "Acessibilidade",
    tamanhoFonte: "Tamanho da fonte",
    fonteNormal: "Normal",
    fonteGrande: "Grande",
    fonteMuitoGrande: "Muito grande",
    espacoLinhas: "Mais espaço entre as linhas",
  },
  tema: {
    mudarParaClaro: "Mudar para o tema claro",
    mudarParaEscuro: "Mudar para o tema escuro",
  },
  selo: "Disponível para novas oportunidades",
  apresentacao: {
    nome: "Gustavo Idalgo",
    saudacao: "Oi, eu sou o Gustavo Idalgo.",
    cargoLinha1: "Product",
    cargoLinha2: "Manager",
    area: "SaaS financeiro B2B",
    vaga: "Aberto a vagas de PM Júnior ou Pleno em SaaS B2B e fintech.",
    resumo:
      "Vim do onboarding de clientes para produto. Por isso desenho a partir de onde o cliente trava: ativação, primeira impressão e retenção.",
    iniciais: "GI",
    botoes: {
      linkedin: "LinkedIn",
      curriculo: "Baixar currículo",
      curriculoPdf: "Currículo (PDF)",
      verCases: "Ver cases",
      github: "GitHub",
      email: "E-mail",
      novaAba: "(abre em nova aba)",
    },
  },
  historia: {
    titulo: "Minha história",
    subtitulo:
      "De aprendiz de Customer Success a Product Manager: anos resolvendo onde o cliente trava.",
    etapas: [
      {
        ano: "2019",
        onde: "Omie",
        icone: "Backpack",
        papel: "Aprendiz de Customer Success",
        texto:
          "Entrei como aprendiz sem saber o que era uma empresa, o que era Customer Success, nem o que era trabalho. Fui pegando gosto pelo processo e pelo propósito: ajudar empresas brasileiras a se organizarem com um ERP. Desde cedo eu sabia aonde queria chegar: virar analista de implantação.",
      },
      {
        ano: "2022",
        onde: "Omie",
        icone: "Trophy",
        papel: "Analista de implantação",
        texto:
          "Cheguei lá. No primeiro mês, fiquei em 1º lugar entre os especialistas que mais implantaram clientes. Depois passei a atender clientes enterprise e recebi o prêmio Perpetual Learning, entre mais de 600 colaboradores.",
      },
      {
        ano: "2024",
        onde: "Kamino",
        icone: "Plane",
        papel: "Customer Success Manager",
        texto:
          "Assumi a carteira dos maiores clientes novos da empresa. Ganhei o troféu de menor Time to First Value (TFV) de implantação e cheguei a viajar para outro estado para visitar um dos maiores clientes.",
      },
      {
        ano: "2026",
        onde: "Kamino",
        icone: "ClipboardList",
        papel: "Product Manager",
        texto:
          "Eu conhecia cada ponto fraco do sistema e cada lugar onde o cliente travava. Isso me levou para produto, onde ajudei a corrigir jornadas, principalmente a entrada do cliente e a primeira impressão, e a melhorar a retenção. Também participei da reconstrução da plataforma, com IA no centro.",
      },
      {
        ano: "Hoje",
        onde: "",
        icone: "Compass",
        papel: "Próxima vaga",
        texto:
          "Estou procurando minha próxima vaga como PM. Um PM hands-on e proativo, que entende o cliente por dentro e põe a mão na massa: escrevo a spec, testo e construo com IA.",
      },
    ],
  },
  cases: {
    titulo: "Cases e projetos",
    destaque: "Case em destaque",
    comecePorAqui: "comece por aqui",
    rotuloProjeto: "Projeto",
    lerCase: "Ler o case",
    voltar: "Voltar para o início",
    etapasDoCase: "Etapas do case",
    emProducao: "Em produção",
    proximoPasso: "Próximo passo",
    visao: "Visão",
    planoNaoMedido: "Plano, não medido",
    proximoCase: "Próximo case",
    antes: "Antes",
    depois: "Depois",
    itens: [setupGuiado, esteSite],
  },
  projetos: {
    titulo: "Projetos",
    itens: [
      {
        nome: "Konova FIT",
        descricao:
          "App de academia para personal trainers e alunos. O personal monta a ficha de treino e acompanha a evolução de cada aluno. O aluno segue a ficha, registra o treino e vê o próprio progresso. Estou construindo de ponta a ponta: produto, design e código.",
        tecnologias: "Expo, TypeScript e Supabase.",
        imagens: [
          { arquivo: "/projetos/konova-1.webp", descricao: "Tela de entrada do Konova FIT, com a escolha entre aluno e personal" },
          { arquivo: "/projetos/konova-2.webp", descricao: "Ficha de treino do aluno, com o treino do dia e o progresso" },
          { arquivo: "/projetos/konova-3.webp", descricao: "Painel do personal, com o código de convite e os alunos vinculados" },
        ],
        selo: "No ar em janeiro",
      },
    ],
  },
  habilidades: {
    titulo: "Habilidades",
    subtitulo: "Frameworks, rituais e competências práticas, do discovery à entrega.",
    areas: [
      {
        nome: "Discovery e pesquisa",
        destaques: "JTBD · Protótipos · Entrevistas",
        icone: "Search",
        itens: [
          "Entrevistas com usuários e times internos",
          "Jobs to Be Done (JTBD)",
          "Mapa de jornada do usuário",
          "Double Diamond",
          "Protótipos de alta fidelidade e testes de usabilidade",
          "Análise de tickets e feedbacks",
        ],
      },
      {
        nome: "Estratégia e priorização",
        destaques: "RICE · OKRs · MVP",
        icone: "Route",
        itens: [
          "RICE",
          "MoSCoW",
          "Matriz de impacto e esforço",
          "OKRs e North Star Metric",
          "Roadmap por objetivos (Now, Next, Later)",
          "MVP e escopo em versões (v0, v1 e versão final)",
        ],
      },
      {
        nome: "Requisitos e entrega",
        destaques: "PRDs · Gherkin · Feature flags",
        icone: "ListChecks",
        itens: [
          "PRDs, épicos, histórias e Gherkin",
          "User Story Mapping",
          "Definition of Ready e Definition of Done",
          "Scrum e Kanban",
          "Lançamento gradual com feature flags, comparando clientes com e sem a novidade",
        ],
      },
      {
        nome: "Dados e métricas",
        destaques: "SQL · Coorte · TFV",
        icone: "ChartColumn",
        itens: [
          "SQL para levantar dados de uso, com consultas de leitura na base de produção",
          "Funil e conversão",
          "Coorte e retenção",
          "Métricas de ativação, como Time to First Value",
          "Árvore de métricas e planos de medição",
          "Dashboards",
        ],
      },
      {
        nome: "Stakeholders e negócio",
        destaques: "C-level · ROI · Fintech B2B",
        icone: "Users",
        itens: [
          "Apresentação de ideias para C-levels",
          "Business case e ROI",
          "Matriz RACI",
          "Implementação e Customer Success",
          "Operações financeiras B2B",
        ],
      },
      {
        nome: "IA aplicada a produto",
        destaques: "Spec-driven · Skills de IA",
        icone: "Terminal",
        itens: [
          "Desenvolvimento assistido por IA",
          "Spec-driven development",
          "Skills de IA escritas por mim",
        ],
      },
    ],
  },
  ferramentas: {
    titulo: "Ferramentas",
    grupos: [
      {
        nome: "Gestão e comunicação",
        itens: ["Linear", "Jira", "Confluence", "Notion", "Slack", "HubSpot", "Intercom", "Google Slides"],
      },
      { nome: "Design e protótipo", itens: ["Figma", "Miro", "Lovable"] },
      {
        nome: "Dados e analytics",
        itens: ["PostHog", "Amplitude", "RudderStack", "Looker Studio", "Excel", "Google Sheets"],
      },
      {
        nome: "Técnico e observabilidade",
        itens: ["Postman", "Git e GitHub", "ConfigCat", "Docker", "New Relic"],
      },
      { nome: "Inteligência artificial", itens: ["Claude Code", "Codex", "Antigravity", "Gemini"] },
      {
        nome: "Desenvolvimento e automação",
        itens: ["Next.js", "TypeScript", "Expo", "Supabase", "n8n"],
      },
    ],
  },
  fotos: {
    titulo: "No palco",
    // Fotos entram aqui quando o Gustavo escolher (specs/requisitos.md 5.4d e 5.4e).
    // Formato: { arquivo: "/fotos/nome.jpg", legenda: "...", descricao: "..." }
    itens: [] as { arquivo: string; legenda: string; descricao: string }[],
  },
  // Foto da apresentação: caminho em /public, ou null para mostrar as iniciais.
  fotoPerfil: "/fotos/perfil-original.webp" as string | null,
  aprendizados: {
    titulo: "Aprendizados",
    subtitulo: "Formação contínua em Product Discovery, Engenharia de Contexto e Evals de IA.",
    concluidos: "Concluídos",
    emAndamento: "Em andamento",
    listaConcluidos: [
      "Gestão de produtos: fundamentos para product builders",
      "Gestão de produtos: Product Discovery",
      "IA aplicada a Produto: estratégias e soluções digitais",
      "Prompt Engineering: projetando e automatizando interações com LLMs",
      "Context Engineering: otimização da janela de contexto de IAs",
    ],
    listaEmAndamento: [
      "Especialização AI Product Builder, Alura (133 horas)",
      "Evals de IA",
    ],
  },
  experiencia: {
    titulo: "Experiência",
    empresas: [
      {
        empresa: "Kamino",
        descricao: "Fintech B2B",
        cargos: [
          {
            cargo: "Product Manager",
            periodo: "mar. 2026 a nov. 2026",
            itens: [
              "Evolução de um SaaS financeiro B2B: configurações iniciais, pagamentos, recebimentos, solicitações de pagamento e reembolso, NFS-e e relatórios.",
              "Discovery a partir de feedbacks de clientes, tickets e contexto de uso, priorizando o que mais gerava atrito.",
              "Requisitos e protótipos com Design e Engenharia, com acompanhamento no refinamento, no QA e no lançamento.",
              "Setup guiado: prototipei, desenvolvi e entreguei em produção a tela que leva o cliente pelas configurações iniciais.",
              "Cobranças: conduzi o lançamento da jornada para a base de clientes, com ajustes a partir do feedback.",
              "Desenvolvimento assistido por IA para corrigir bugs, fazer melhorias e colocar jornadas novas em produção.",
            ],
          },
          {
            cargo: "Customer Success Manager",
            periodo: "nov. 2024 a fev. 2026",
            itens: [
              "Condução da jornada de clientes de um SaaS financeiro B2B, apoiando adoção e geração de valor.",
              "Dúvidas recorrentes dos clientes transformadas em informações acionáveis para produto e engenharia.",
              "Participação na estruturação da área desde as etapas iniciais.",
              "Destaque do último trimestre de 2025, por trabalho construído junto com o time.",
            ],
          },
        ],
      },
      {
        empresa: "Omie",
        descricao: "ERP",
        cargos: [
          {
            cargo: "Analista de Customer Success (Implementação)",
            periodo: "jan. 2022 a nov. 2024",
            itens: [
              "Planejamento e execução de implementações de ERP, treinamentos e acompanhamento da adoção pelos clientes.",
              "Regras de negócio e dificuldades operacionais traduzidas em orientações práticas e oportunidades de melhoria.",
              "Coleta e organização de feedbacks para produtos e processos internos.",
              "Dashboards no Looker Studio e acompanhamento de métricas de sucesso da implementação.",
            ],
          },
          {
            cargo: "Customer Success (Aprendiz e Estagiário)",
            periodo: "dez. 2019 a dez. 2021",
            itens: [
              "Apoio ao onboarding de novos clientes e aos primeiros passos no sistema.",
              "Criação de fluxos para padronizar as atividades do time e treinamento de novos colaboradores.",
            ],
          },
        ],
      },
    ],
  },
  contato: {
    titulo: "Contato",
    texto: "Quer conversar sobre uma vaga? Me chama no LinkedIn ou por e-mail.",
    faixa: "Ferramentas que uso no dia a dia",
    email: "gustavo.idalgo77@gmail.com",
    linkedin: "LinkedIn",
    copiar: "Copiar e-mail",
    copiado: "Copiado",
  },
  rodape: "Site construído com spec-driven development e IA.",
  cookies: {
    texto: "Este site usa cookies para melhorar a sua experiência.",
    aceitar: "Aceitar",
    recusar: "Recusar",
    preferencias: "Preferências de cookies",
  },
};

export type Textos = typeof pt;
