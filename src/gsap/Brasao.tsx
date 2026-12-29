import { cantos, espelho } from "../shared/cantos";

type P = [number, number][];
const TORRES: P = [[44, 4], [58, 4], [58, 16], [76, 16], [76, 4], [90, 4], [90, 16], [110, 16], [110, 4], [124, 4], [124, 16], [142, 16], [142, 4], [156, 4], [156, 24], [146, 34], [54, 34], [44, 24]];
const ALTO: P = [[55, 51], [94, 51], [94, 91], [55, 91]], BAIXO: P = [[55, 103], [94, 103], [94, 157], [89, 157], [55, 123]];
const FOLHA: P = [[0, 0], [-6, 0], [-14, -8], [-14, -15], [-7, -15], [0, -8]];
const folha = (y: number, lado: 1 | -1): P => (lado === 1 ? FOLHA.map(([a, b]) => [29 + a, y + b]) : FOLHA.map(([a, b]): [number, number] => [31 - a, y + b]).reverse());
const FOLHAS = [146, 129, 112, 95, 78].flatMap((y) => [folha(y, 1), folha(y, -1)]);
const FLOR: P = [[30, 46], [37, 53], [30, 60], [23, 53]];
const PONTA: P = [[4, 178], [30, 178], [30, 198], [4, 198], [13, 188]];
const oito = (x: number, y: number, r: number): P => { const k = r * 0.414; return [[x - k, y - r], [x + k, y - r], [x + r, y - k], [x + r, y + k], [x + k, y + r], [x - k, y + r], [x - r, y + k], [x - r, y - k]]; };

/** Brasão de Santa Cruz do Sul redesenhado com as regras da marca: retas, 45 graus e cantos curtos. */
export default function Brasao() {
  return (
    <svg className="brasao" viewBox="0 0 200 206" role="img" aria-label="Desenho inspirado no brasão de Santa Cruz do Sul">
      {[false, true].map((dir) => (
        <g key={String(dir)} className="b-ramo">
          <path className="b-talo" d={dir ? "M170 58V146L148 168" : "M30 58V146L52 168"} />
          {FOLHAS.map((f, i) => <path key={i} className="b-folha" d={cantos(dir ? espelho(f) : f, 1.5)} />)}
          <path className="b-flor" d={cantos(dir ? espelho(FLOR) : FLOR, 1.5)} />
        </g>
      ))}
      <path className="b-talo b-pe" d="M84 188L98 202M116 188L102 202" />
      <g className="b-coroa">
        <path d={cantos(TORRES)} />
        <path className="b-porta" d="M51 12V18M83 12V18M117 12V18M149 12V18M66 25H134" />
      </g>
      <g className="b-escudo">
        <path d={cantos([[48, 42], [152, 42], [152, 126], [114, 164], [86, 164], [48, 126]], 3)} />
        <path className="b-cruz" d={cantos([[55, 49], [145, 49], [145, 123], [111, 157], [89, 157], [55, 123]])} />
      </g>
      <g className="b-quarto">
        <path className="b-verde" d={cantos(ALTO)} />
        <path className="b-morro" d={cantos([[55, 91], [55, 87], [64, 78], [73, 87], [80, 80], [91, 91]], 1)} />
        <path className="b-tronco" d="M74.5 91V68M74.5 80L65 70.5M74.5 80L84 70.5" />
        <path className="b-copa" d={cantos([[58, 69], [58, 66], [62, 62], [67, 62], [71, 58], [78, 58], [82, 62], [87, 62], [91, 66], [91, 69]], 1.2)} />
      </g>
      <g className="b-quarto">
        <path className="b-ouro" d={cantos(espelho(ALTO))} />
        <path d={cantos([[113, 69], [113, 65], [119, 65], [119, 59], [122, 56], [129, 56], [132, 59], [132, 65], [138, 65], [138, 69]], 1) + cantos([[119, 71.5], [132, 71.5], [132, 76], [128, 80], [123, 80], [119, 76]], 1) + cantos([[109, 91], [109, 90], [117, 82], [134, 82], [142, 90], [142, 91]], 1)} />
      </g>
      <g className="b-quarto">
        <path className="b-ouro" d={cantos(BAIXO)} />
        <path className="b-verde" d={cantos([[72, 123], [91, 123], [91, 142]], 1)} />
        <path className="b-arado" d="M59 107H64L80 123H91M70 107L80 117V123" />
      </g>
      <g className="b-quarto">
        <path className="b-verde" d={cantos(espelho(BAIXO))} />
        <g className="b-roda">
          <path className="b-dentes" d="M121 117V141M109 129H133M112.5 120.5L129.5 137.5M129.5 120.5L112.5 137.5" />
          <path className="b-claro" d={cantos(oito(121, 129, 9), 1)} />
          <path className="b-verde" d={cantos(oito(121, 129, 3.6), 0.8)} />
        </g>
        <path className="b-asa" d={cantos([[109, 115], [119, 105], [143, 105], [139.6, 108.4], [134, 108.4], [130.6, 111.8], [125, 111.8], [121.8, 115]], 0.7)} />
      </g>
      <path className="b-ponta" d={cantos(PONTA, 1.5) + cantos(espelho(PONTA), 1.5)} />
      <g className="b-faixa">
        <path d={cantos([[18, 170], [182, 170], [182, 191], [18, 191]])} />
        <text x="100" y="185.2" textAnchor="middle" textLength="146" lengthAdjust="spacingAndGlyphs">SANTA CRUZ DO SUL</text>
      </g>
    </svg>
  );
}
