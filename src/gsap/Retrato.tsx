import { memo } from "react";
import { cantos, espelho } from "../shared/cantos";
import { CAPACETE } from "../shared/Capacete";
import { FRESTAS, LAMINAS } from "./laminas";

const ORELHA: [number, number][] = [[52, 92], [52, 122], [48, 122], [40, 114], [40, 92]];
const LENTE: [number, number][] = [[58, 80], [92, 80], [95, 83], [95, 100], [88, 107], [66, 107], [55, 96], [55, 83]];
const SOBRANCELHA: [number, number][] = [[60, 75], [65, 70], [88, 70], [88, 75]];
const MULLET: [number, number][] = [[61, 120], [61, 157], [67, 163], [72, 158], [78, 164], [78, 120]];
// Degradê das laterais: do cabelo até a pele.
const LADO = [66, 74, 82].map((y): [number, number][] => [[46, y], [53, y], [53, y + 8.5], [46, y + 8.5]]);
const BARBA: [number, number][] = [[72, 126], [82, 116], [118, 116], [128, 126], [128, 153], [120, 161], [80, 161], [72, 153]];
const BOCA: [number, number][] = [[79, 128], [86, 121], [114, 121], [121, 128], [121, 136], [114, 143], [86, 143], [79, 136]];
const MANDIBULA: [number, number][] = [[50, 116], [54, 116], [54, 127], [73, 146], [73, 152], [50, 129]];
const OLHO: [number, number][] = [[23, 41], [33, 41], [41, 49], [31, 49]];
const COLA: [number, number, number, string][] = [[8, 96, 22, "a"], [8, 105, 34, "b"], [14, 114, 18, "c"], [14, 123, 26, "a"], [8, 132, 14, "b"], [166, 106, 26, "b"], [166, 115, 14, "c"], [172, 124, 20, "a"], [172, 133, 12, "b"]];

/** Jonatas desenhado com as regras da marca: retas, 45 graus e cantos curtos. */
const Retrato = memo(() => (
  <div className="retrato">
    <svg viewBox="0 0 200 220" role="img" aria-label="Ilustração de Jonatas, de óculos, cavanhaque e mullet, em frente a duas telas">
      <defs><clipPath id="quadro"><rect width="200" height="220" rx="7" /></clipPath><clipPath id="elmo"><path d={CAPACETE} /></clipPath>{LAMINAS.map((l, i) => <clipPath key={i} id={`lamina${i}`}><path d={l.corte} /></clipPath>)}</defs>
      <g clipPath="url(#quadro)">
        <rect width="200" height="220" className="r-fundo" />
        <g className="r-telas">
          <path className="r-tela" d={cantos([[-20, 84], [66, 84], [66, 146], [-20, 146]], 4) + cantos([[156, 94], [220, 94], [220, 146], [156, 146]], 4)} />
          {[COLA.slice(0, 5), COLA.slice(5)].map((linhas, i) => (
            <g key={i} className="r-codigo">
              {linhas.map(([x, y, w, c]) => <rect key={y} className={`r-cod r-${c}`} x={x} y={y} width={w} height="4" rx="1" />)}
              <rect className="r-cursor" x="0" y="0" width="2" height="6" />
            </g>
          ))}
        </g>
        <g className="r-corpo">
          <path className="r-camisa" d={cantos([[12, 240], [12, 198], [36, 174], [164, 174], [188, 198], [188, 240]], 5)} />
          <path className="r-dobra" d="M38 200V222M162 200V222" />
          <path className="r-nuca" d={cantos(MULLET) + cantos(espelho(MULLET))} />
          <path className="r-gola" d={cantos([[68, 168], [132, 168], [132, 180], [116, 196], [84, 196], [68, 180]])} />
          <path className="r-pele" d={cantos([[76, 138], [124, 138], [124, 177], [112, 189], [88, 189], [76, 177]])} />
          <path className="r-sombra" d={cantos([[76, 146], [124, 146], [124, 160], [112, 172], [88, 172], [76, 160]])} />
        </g>
        <g className="r-cabeca">
          <path className="r-sombra" d={cantos(ORELHA) + cantos(espelho(ORELHA))} />
          <path className="r-pele" d={cantos([[50, 58], [64, 44], [136, 44], [150, 58], [150, 128], [120, 158], [80, 158], [50, 128]], 3)} />
          <path className="r-lado" d={cantos(MANDIBULA, 1) + cantos(espelho(MANDIBULA), 1)} />
          <path className="r-cabelo" fillRule="evenodd" d={cantos(BARBA) + cantos(BOCA)} />
          <path className="r-boca" d="M89 128L93 132H109L114 127" />
          <path className="r-sombra" d={cantos([[100, 92], [100, 110], [111, 110], [111, 103]], 1.5)} />
          <path className="r-lente" d={cantos(LENTE) + cantos(espelho(LENTE))} />
          <path className="r-palpebra" d="M67 89H83M117 89H133" />
          <g className="r-olhos"><rect x="71" y="90" width="9" height="10" rx="2.5" /><rect x="120" y="90" width="9" height="10" rx="2.5" /></g>
          <path className="r-brilho" d="M60 96L72 84M108 96L120 84" />
          <path className="r-cabelo" d={cantos(SOBRANCELHA, 1) + cantos(espelho(SOBRANCELHA), 1)} />
          {LADO.map((l, i) => <path key={i} className={`r-fade${i}`} d={cantos(l, 0.5) + cantos(espelho(l), 0.5)} />)}
          <path className="r-cabelo" d={cantos([[46, 66], [46, 50], [66, 30], [68, 32], [78, 22], [84, 28], [92, 20], [99, 27], [107, 19], [115, 27], [121, 21], [133, 33], [135, 31], [154, 50], [154, 66], [147, 66], [147, 57], [139, 65], [133, 59], [125, 67], [118, 60], [112, 66], [104, 58], [98, 64], [89, 55], [83, 61], [75, 53], [69, 59], [66, 56], [56, 66]], 1.2)} />
          <path className="r-mecha" d="M66 38L76 48M80 34L94 48M96 34L110 48M112 34L126 48M130 40L140 50" />
          <path className="r-armacao" d={cantos(LENTE) + cantos(espelho(LENTE)) + "M95 87H105M55 86H43M145 86H157"} />
        </g>
      </g>
      <g transform="translate(25 12) scale(1.5)" className="r-capacete">
        <g className="r-interior"><g className="r-dentro">
          <path className="r-escuro" d={cantos([[10, 20], [90, 20], [90, 86], [86, 90], [14, 90], [10, 86]]) + cantos([[31, 5], [69, 5], [69, 24], [31, 24]])} />
          <path className="r-aceso" d={cantos(OLHO, 1) + cantos(OLHO.map(([x, y]): [number, number] => [100 - x, y]).reverse(), 1)} />
        </g></g>
        <g className="r-elmo">
          {LAMINAS.map((l, i) => <g key={i} className="peca"><g className="r-abre"><path d={l.d} clipPath={`url(#lamina${i})`} /></g></g>)}
          <g className="r-frestas"><path d={FRESTAS} clipPath="url(#elmo)" /><path d={CAPACETE} /></g>
        </g>
        <g className="r-lascas">{Array.from({ length: 18 }, (_, i) => <path key={i} className={`r-lasca r-lasca${i % 3}`} d={i % 2 ? "M0 0H5L0 5Z" : "M3 0H7L4 3H0Z"} />)}</g>
      </g>
    </svg>
  </div>
));
export default Retrato;
