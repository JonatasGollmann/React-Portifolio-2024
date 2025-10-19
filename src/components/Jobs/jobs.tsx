import PMSCSLogo from "/src/assets/pmscs_logo.png";
import BKTLogo from "/src/assets/blokoto_logo.svg";
import AwiseLogo from "/src/assets/awise_logo.png";
import MainTittle from "../Titles/MainTittle";
import JobItem from "./jobItem";

const jobs = [
  {
    id: 0,
    imageUrl: AwiseLogo,
    title: "Estagiário Desenvolvedor Front-End",
    period: "Abril 2025 - Atualmente",
    company: "Awise",
    description: "Atuação no desenvolvimento de aplicações web, colaborando com a equipe para criar produtos e soluções eficientes e escaláveis.",
    atribuitions: [
      "Desenvolvimento de interfaces e features responsivas e interativas utilizando Vue, Ember, TypeScript e Tailwind e SCSS.",
      "Correção de bugs e melhorias em aplicações existentes.",
      "Colaboração com outros desenvolvedores para garantir a melhor experiência do usuário.",
    ]
  },
  {
    id: 1,
    imageUrl: PMSCSLogo,
    title: "Estagiário em TI",
    period: "Junho 2024 - Abril 2025",
    company: "Secretaria de Saúde de Santa Cruz do Sul",
    description: "Atuação no suporte técnico, manutenção de hardware e software, além de auxiliar na administração de redes e sistemas internos da secretaria.",
    atribuitions: [
      "Apesar de ser um estágio, não havia nenhum setor de TI estruturado na secretaria.",
      "Organização e documentação dos processos de TI, facilitando a gestão e o acompanhamento das atividades realizadas.",
      "Tempo de resposta aos chamados técnicos foi reduzido em 90%, garantindo maior eficiência no atendimento.",
      "Criado um padrão de manutenção preventiva, reduzindo falhas e aumentando a vida útil dos equipamentos.",
    ]
  },
  {
    id: 2,
    imageUrl: BKTLogo,
    title: "Desenvolvedor Voluntário",
    period: "2022 - Atualmente",
    company: "BLOKOTO",
    description: "Auxílio no desenvolvimento de features do site, na idealização e organização do projeto utilizando Svelte e outras tecnologias.",
    atribuitions: [
      "Desenvolvimento das ferramentas administrativas do jogo. Blokoto Administration Panel.",
      "Auxilio no design e implementação de novas funcionalidades no site.",
      "Colaboração com a equipe para melhorar a experiência do usuário.",
      "Organização e planejamento do projeto e da comunidade.",
    ]
  }
]

export interface Jobs {
  id: number;
  imageUrl: string;
  title: string;
  period: string;
  company: string;
  description: string;
  atribuitions: string[];
}

export default function Jobs() {
  return (
    <div className="flex flex-col container justify-center px-8 lg:px-32 gap-4 mb-28">
      <MainTittle text="Experiência Profissional" number="03." />
      <div className="flex justify-center items-center flex-wrap gap-8">
        <JobItem jobs={jobs} />
      </div>
    </div>
  );
}
