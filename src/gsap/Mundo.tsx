import mundos from "../assets/blokoto/tres-mundos.webp";
import painel from "../assets/blokoto/lair-painel.webp";
import sprints from "../assets/blokoto/lair-sprints.webp";
import Abas from "./Abas";
import { RascunhoPainel } from "./Pecas";

// Cada letra é um bloco: n e a são o fundo da seção, as outras vêm do logo do Blokoto. Ponto é espaço vazio.
const CHAO = [".n..on...m.n..b.", "nanbnnanonnanmna"];

/** Os blocos que constroem a borda de cima da seção. */
export const Chao = () => (
  <div className="chao" aria-hidden="true">
    {[...CHAO.join("")].map((c, i) => <span key={i} className={c === "." ? undefined : `bloco b-${c}`} />)}
  </div>
);

const CENAS: { id: string; nome: string; src?: string; texto: string; alt: string }[] = [
  { id: "jogo", nome: "O jogo", texto: "Mapas, avatares e partidas feitos de blocos, com multiplayer e edição em equipe. Está em alpha e é grátis.", alt: "Três mundos do Blokoto lado a lado: um castelo sob um sol vermelho, uma torre sobre a cidade à noite e uma ruína em luz roxa" },
  // telas do Lair, o painel de moderação (1470 x 784)
  { id: "painel", nome: "O painel", src: painel, texto: "O Lair mostra à equipe de moderação o que precisa de atenção: a fila de denúncias, as contas punidas e os motivos mais comuns.", alt: "Visão geral do Lair, com 17 denúncias na fila, gráfico dos últimos 14 dias e motivos mais comuns" },
  { id: "planejamento", nome: "Planejamento", src: sprints, texto: "Um quadro de sprints organiza o que vem depois, da correção urgente à próxima funcionalidade.", alt: "Quadro de sprints do Lair, com tarefas a fazer, em andamento e em revisão" },
];

// Montagem do jogo: a arte tem três mundos, e cada divisa segue o recorte entre eles, em pontos da imagem de 1536 x 819.
const DIVISAS = [
  [[0, 0], [0, 819]],
  [[540, 0], [528, 60], [512, 125], [503, 180], [497, 215], [480, 255], [476, 295], [467, 345], [452, 385], [444, 440], [430, 495], [410, 560], [395, 620], [378, 690], [362, 760], [340, 819]],
  [[1012, 0], [1009, 20], [1001, 60], [997, 120], [985, 165], [972, 215], [962, 240], [957, 265], [949, 305], [947, 330], [937, 370], [925, 405], [916, 435], [916, 510], [890, 560], [870, 620], [862, 660], [890, 688], [955, 691], [1011, 698], [1022, 716], [1056, 731], [1050, 776], [1037, 819]],
  [[1536, 0], [1536, 819]],
];
// cada pedaço passa um fio por baixo do seguinte, para não sobrar fresta
const recorte = (i: number) => `polygon(${[...DIVISAS[i], ...DIVISAS[i + 1].map(([x, y]) => [x + 3, y]).reverse()].map(([x, y]) => `${(x / 15.36).toFixed(2)}% ${(y / 8.19).toFixed(2)}%`).join(",")})`;
const Montagem = ({ alt }: { alt: string }) => (
  <div className="montagem" role="img" aria-label={alt}>
    {[0, 1, 2].map((i) => <img key={i} className="pedaco" src={mundos} width="1536" height="819" alt="" style={{ clipPath: recorte(i) }} />)}
  </div>
);

/** O jogo e as ferramentas. No computador é um quadro só, com abas que enchem conforme a rolagem. */
export const Vitrine = () => (
  <div className="vitrine">
    <Abas nomes={CENAS.map((c) => c.nome)} />
    <div className="cenas">
      {CENAS.map(({ id, nome, src, texto, alt }) => (
        <figure key={id} className={`cena c-${id}`}>
          <div className="quadro">
            <div className="janela">
              {id === "painel" && <div className="esboco"><RascunhoPainel /></div>}
              {src ? <img src={src} width="1470" height="784" alt={alt} /> : <Montagem alt={alt} />}
              {id === "painel" && <span className="varre" aria-hidden="true" />}
            </div>
          </div>
          <figcaption><strong>{nome}</strong><span>{texto}</span></figcaption>
        </figure>
      ))}
    </div>
  </div>
);
