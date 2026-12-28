import editor from "../assets/blokoto/editor-colaborativo.webp";
import { LAIR } from "../blokoto/lair";
import { RascunhoPainel } from "./Pecas";

// Cada letra é um bloco: n e a são o fundo da seção, as outras vêm do logo do Blokoto. Ponto é espaço vazio.
const CHAO = [".n..on...m.n..b.", "nanbnnanonnanmna"];

/** Os blocos que constroem a borda de cima da seção. */
export const Chao = () => (
  <div className="chao" aria-hidden="true">
    {[...CHAO.join("")].map((c, i) => <span key={i} className={c === "." ? undefined : `bloco b-${c}`} />)}
  </div>
);

const CENAS = [
  { id: "jogo", nome: "O jogo", src: editor, texto: "Mapas, avatares e partidas feitos de blocos, com multiplayer e edição em equipe. Está em alpha e é grátis.", alt: "Ilha do Blokoto vista de cima, com árvores e uma montanha" },
  ...LAIR,
];

/** A pessoinha do botão, que passa de uma imagem para a outra: o clipPath é o corpo dela, o desenho é o contorno. */
const Pessoinha = ({ id }: { id: string }) => (
  <svg className="pessoinha" viewBox="0 0 1470 784" aria-hidden="true">
    <clipPath id={id} clipPathUnits="objectBoundingBox" transform={`scale(${1 / 1470} ${1 / 784})`}>
      <path className="p-move" d="M7 3.5h10v10H7zM4 60V19.5L6.5 17h11l2.5 2.5V60z" />
    </clipPath>
    <g className="p-move">
      <path d="M7 3.5h10v10H7zM4 60V19.5L6.5 17h11l2.5 2.5V60" />
      <path className="p-olhos" d="M10 7.5v2M14 7.5v2" />
    </g>
  </svg>
);

/** O jogo e as ferramentas. No computador é um quadro só, com abas que enchem conforme a rolagem. */
export const Vitrine = () => (
  <div className="vitrine">
    <div className="abas" role="group" aria-label="Partes do projeto">
      {CENAS.map(({ id, nome }) => <button key={id} type="button">{nome}<i aria-hidden="true"><b /></i></button>)}
    </div>
    <div className="cenas">
      {CENAS.map(({ id, nome, src, texto, alt }) => (
        <figure key={id} className={`cena c-${id}`}>
          <div className="quadro">
            <div className="janela">
              {id === "painel" && <div className="esboco"><RascunhoPainel /></div>}
              <img src={src} width="1470" height="784" alt={alt} />
              {id === "painel" && <span className="varre" aria-hidden="true" />}
            </div>
            <Pessoinha id={`cena-${id}`} />
          </div>
          <figcaption><strong>{nome}</strong><span>{texto}</span></figcaption>
        </figure>
      ))}
    </div>
  </div>
);
