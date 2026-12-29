// Todo o texto do portfólio mora aqui.

export const pessoa = {
  nome: "Jonatas",
  sobrenome: "Gollmann",
  papel: "Desenvolvedor Front-End na Awise",
  resumo: "Crio experiências digitais com design, código e IA.",
  sobre: [
    "Uno UX, código e IA para criar produtos que as pessoas gostam de usar.",
    "Minha curiosidade por tecnologia vem da infância, e a nova era da IA só aumentou a vontade de criar. Trabalho com desenvolvimento, com foco em front-end, UX e UI, e também programo em C#, Python e PHP.",
  ],
  agora: [
    ["Trabalho", "Desenvolvedor na Awise"],
    ["Estudo", "Engenharia da Computação"],
    ["Cursos", "Claude, da Anthropic"],
    ["Gosto de", "Rock clássico, fotografia e natureza"],
  ],
  email: "jonatasgollmann@gmail.com",
  mailto: "mailto:jonatasgollmann@gmail.com?subject=Contato%20pelo%20site",
  linkedin: "https://www.linkedin.com/in/jonatas-gollmann/",
  github: "https://github.com/jonatasgollmann",
};

export interface Experiencia {
  id: "awise" | "saude" | "blokoto";
  empresa: string;
  cargo: string;
  periodo: string;
  ano: string;
  resumo: string;
  pontos: string[];
  /** Nome curto dos primeiros pontos, os que viram abas. Os demais aparecem só no currículo. */
  etapas?: string[];
  tecnologias: string[];
}

export const experiencias: Experiencia[] = [
  {
    id: "awise",
    empresa: "Awise",
    cargo: "Front-end",
    periodo: "Desde dezembro de 2025",
    ano: "2025",
    resumo: "Entrei como estagiário e hoje sou desenvolvedor. A Awise é um sistema de gestão para lojas, com vendas, estoque, catálogo, WhatsApp e IA no mesmo lugar. Planejo as novas telas, padronizo a interface, cuido de testes automatizados e participo da revisão de código.",
    pontos: [
      "Planejamento e desenvolvimento de novas telas, responsivas, com Vue, Ember, TypeScript, Tailwind e SCSS.",
      "Refatoração de telas legadas e padronização do sistema, com melhorias de UI e UX.",
      "Uso de IA no planejamento, no desenvolvimento e na otimização.",
      "Correção de bugs e melhorias em aplicações existentes, lado a lado com outros devs.",
    ],
    etapas: ["Novas telas", "Telas legadas", "IA no dia a dia"],
    tecnologias: ["Vue", "Ember", "TypeScript", "Tailwind", "SCSS"],
  },
  {
    id: "saude",
    empresa: "Secretaria de Saúde de Santa Cruz do Sul",
    cargo: "Estagiário em TI",
    periodo: "Junho de 2024 a abril de 2025",
    ano: "2024",
    resumo: "A secretaria não tinha um setor de TI estruturado. Organizei as peças e os chamados, montei o fluxo de manutenção e o cadastro de tudo o que era feito. No dia a dia, também fazia a manutenção dos equipamentos.",
    pontos: [
      "Tempo de resposta aos chamados técnicos reduzido em 90%. O que levava semanas passou a ser atendido e resolvido no mesmo dia.",
      "Processos de TI organizados e documentados, mais fáceis de acompanhar.",
      "Padrão de manutenção preventiva, com menos falhas e equipamentos que duram mais.",
    ],
    etapas: ["Chamados", "Processos", "Manutenção"],
    tecnologias: [],
  },
  {
    id: "blokoto",
    empresa: "Blokoto",
    cargo: "Desenvolvedor voluntário",
    periodo: "2022 até hoje",
    ano: "2022",
    resumo: "Um jogo de construção de mundos. Desenvolvo as ferramentas que a equipe usa para cuidar dele.",
    pontos: [
      "Desenvolvimento das ferramentas administrativas do jogo, como o Lair, o painel de moderação.",
      "Design e implementação de novas funcionalidades no site.",
      "Organização e planejamento do projeto e da comunidade.",
    ],
    tecnologias: ["Svelte"],
  },
];

export const jogo = {
  frase: "Um jogo em que quem joga constrói os mundos.",
  texto: "O Blokoto é uma sandbox online da Moonaut, um estúdio brasileiro. Cada pessoa monta seus mapas e avatares com blocos e publica para a comunidade jogar.",
  papel: "Eu cuido dos bastidores: desenvolvo as ferramentas que a equipe usa e novidades para o site.",
};

export const exp = (id: Experiencia["id"]) => experiencias.find((e) => e.id === id)!;

export interface Projeto {
  nome: string;
  ano: string;
  descricao: string;
  tecnologias: string[];
  codigo: string;
  /** Desenho do projeto. Só aparece na página quem tem um. */
  objeto?: "conversa" | "invasor" | "brisa" | "horario";
}

const repo = (n: string) => `https://github.com/JonatasGollmann/${n}`;

export const projetos: Projeto[] = [
  {
    nome: "Brisa",
    ano: "2026",
    descricao: "Prédio inteligente: sensores em um ESP32 simulado e um painel que acompanha tudo ao vivo. Feito em dupla com Pedro Marquetto.",
    tecnologias: ["Python", "MQTT", "ESP32"],
    codigo: repo("smart-building-iot"),
    objeto: "brisa",
  },
  {
    nome: "Grade Certa",
    ano: "2026",
    descricao: "Monta a grade de horários de uma escola sem conflito de professor, turma ou sala. Feito em equipe.",
    tecnologias: ["Vue", "TypeScript", "Python"],
    codigo: repo("grade-certa"),
    objeto: "horario",
  },
  {
    nome: "PuriAutomation",
    ano: "2026",
    descricao: "Chatbot de WhatsApp baseado em regras, feito com Node.js e whatsapp-web.js.",
    tecnologias: ["JavaScript", "Node.js"],
    codigo: repo("PuriAutomation"),
    objeto: "conversa",
  },
  {
    nome: "Space Invaders",
    ano: "2024",
    descricao: "O clássico refeito com PyGame para a disciplina de Linguagem de Programação I.",
    tecnologias: ["Python"],
    codigo: repo("Python-SpaceInvaders"),
    objeto: "invasor",
  },
  {
    nome: "Dom Alberto",
    ano: "2024",
    descricao: "Releitura da página do curso de Engenharia da Computação da faculdade.",
    tecnologias: ["React", "TypeScript", "Tailwind"],
    codigo: repo("React-DomAlbertoEngComp"),
  },
  {
    nome: "Condomínio",
    ano: "2024",
    descricao: "Cadastro de moradores feito com o framework fullstack Remix.",
    tecnologias: ["Remix", "TypeScript"],
    codigo: repo("Remix-Condiminio-CRUD"),
  },
  {
    nome: "Svelte ToDo",
    ano: "2024",
    descricao: "Lista de tarefas com Svelte, Prisma e Tailwind.",
    tecnologias: ["Svelte", "Prisma", "Tailwind"],
    codigo: repo("Svelte-ToDo-App"),
  },
];

/** Dados públicos do perfil, conferidos em dezembro de 2026. As linguagens contam a principal de cada repositório próprio. */
export const perfilGithub = {
  usuario: "JonatasGollmann",
  desde: "2021",
  repositorios: 19,
  linguagens: [["TypeScript", 4], ["Python", 4], ["CSS", 2], ["PHP", 2], ["JavaScript", 1], ["Svelte", 1], ["HTML", 1]] as [string, number][],
};

export const diaADia = "Passo boa parte do dia dando vida a designs e criando aplicações que facilitam a rotina de quem usa.";

export const habilidades = ["JavaScript", "TypeScript", "React", "Vue", "Svelte", "Ember", "Tailwind", "Python"];
export const ferramentas = ["Figma", "Photoshop", "VS Code", "Git", "GitHub"];

export const convite =
  "Estou sempre aberto a novas oportunidades e desafios. Me escreva para falar de projetos, colaborações ou qualquer outra coisa.";

/** O currículo resumido em PDF. Este texto vai junto com o site, então telefone e endereço ficam de fora. */
export const curriculo = {
  cidade: "Santa Cruz do Sul, RS",
  site: "https://www.jotas.dev.br/",
  perfil: "Desenvolvedor front-end com foco em UX e UI. Trabalho com Vue, TypeScript e Tailwind, uso IA no planejamento e no código, e também programo em C#, Python e PHP.",
  experiencias: [
    {
      cargo: "Desenvolvedor Front-End, Awise",
      periodo: "Desde abril de 2025, com início como estagiário",
      pontos: [
        "Planejamento e desenvolvimento de novas telas para um sistema de gestão de lojas.",
        "Refatoração de telas legadas e padronização da interface.",
        "Testes automatizados, revisão de código e uso de IA.",
      ],
    },
    {
      cargo: "Estagiário em TI, Secretaria de Saúde de Santa Cruz do Sul",
      periodo: exp("saude").periodo,
      pontos: [exp("saude").pontos[0], "Processos de TI organizados e documentados, com manutenção preventiva."],
    },
    {
      cargo: "Desenvolvedor voluntário, Blokoto",
      periodo: exp("blokoto").periodo,
      pontos: ["Ferramentas administrativas do jogo e novas funcionalidades no site."],
    },
  ],
  formacao: ["Engenharia da Computação", "Cursando, desde 2021"],
  cursos: [["Cursos de Claude", "Anthropic, em andamento"], ["Full Stack JavaScript", "The Odin Project, em andamento"]],
  aviso: ["Currículo resumido", "Completo por e-mail"],
};
