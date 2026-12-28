import conteudo from "../assets/blokoto/lair-conteudo.webp";
import denuncia from "../assets/blokoto/lair-denuncia.webp";
import painel from "../assets/blokoto/lair-painel.webp";
import sprints from "../assets/blokoto/lair-sprints.webp";

/** Telas do Lair, o painel de moderação do Blokoto (1470 x 784). */
export const LAIR = [
  { id: "painel", nome: "O painel", src: painel, texto: "O Lair mostra à equipe de moderação o que precisa de atenção: a fila de denúncias, as contas punidas e os motivos mais comuns.", alt: "Visão geral do Lair, com 17 denúncias na fila, gráfico dos últimos 14 dias e motivos mais comuns" },
  { id: "denuncias", nome: "Denúncias", src: denuncia, texto: "Cada caso mostra quem denunciou, em que etapa está e quem cuida dele, com as notas da equipe e as ações de moderação na mesma tela.", alt: "Tela de uma denúncia de bug, com etapas, notas da equipe e ações de moderação" },
  { id: "conteudo", nome: "Conteúdo", src: conteudo, texto: "Os jogos que a comunidade publica, com partidas, curtidas e denúncias, e a opção de tirar um deles do ar quando preciso.", alt: "Tela de um jogo publicado, com números, descrição e opções de moderação" },
  { id: "planejamento", nome: "Planejamento", src: sprints, texto: "Um quadro de sprints organiza o que vem depois, da correção urgente à próxima funcionalidade.", alt: "Quadro de sprints do Lair, com tarefas a fazer, em andamento e em revisão" },
];
