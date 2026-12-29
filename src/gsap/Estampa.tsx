import { memo } from "react";
import { CAPACETE } from "../shared/Capacete";
import { MARCA } from "../shared/Marca";
import { AZULEJOS, desenhoInicial, tomInicial } from "./azulejos";

// Direto na forma: dentro de <use>, seletores que dependem de um elemento de fora não valem.
const COR = { fill: "var(--f)" }, RISCO = { fill: "none", stroke: "var(--f)", strokeWidth: 1.6 };

const J = ({ e = 1.12, x = 50, y = 50, giro = 0, linha = false }) => (
  <path d={MARCA} transform={`translate(${x} ${y}) rotate(${giro}) scale(${e}) translate(-24.5 -24.5)`} style={linha ? RISCO : COR} />
);
const C = ({ e = 0.6, x = 50, y = 50, linha = false }) => (
  <path d={CAPACETE} transform={`translate(${x} ${y}) scale(${e}) translate(-50 -50)`} style={linha ? RISCO : COR} />
);
const QUATRO = [[27, 27], [73, 27], [27, 73], [73, 73]];

// A ordem combina com DESENHOS em azulejos.ts: primeiro o J, depois o capacete.
const versoes = [
  <J />,
  <J linha />,
  <J giro={180} />,
  <J e={2.7} x={62} y={64} />,
  <>{QUATRO.map(([x, y], i) => <J key={i} x={x} y={y} e={0.56} giro={i === 1 || i === 2 ? 180 : 0} />)}</>,
  <C />,
  <C linha />,
  <C e={1.9} y={82} />,
  <C e={1.7} x={102} />,
  <>{QUATRO.map(([x, y], i) => <C key={i} x={x} y={y} e={0.34} />)}</>,
  null,
];

/** Os azulejos. Usa os desenhos que a Estampa da abertura define. */
export const Malha = memo(() => (
  <div className="malha">
    {Array.from({ length: AZULEJOS }, (_, i) => (
      <div key={i} className="azulejo">
        {[0, 1].map((face) => <svg key={face} viewBox="0 0 100 100" data-tom={tomInicial(i + face)}><use href={`#az${desenhoInicial(i, face)}`} /></svg>)}
      </div>
    ))}
  </div>
));

/** Fundo da abertura: o J e o capacete em várias versões. */
const Estampa = memo(() => (
  <div className="estampa" aria-hidden="true">
    <svg width="0" height="0" style={{ position: "absolute" }}>
      {versoes.map((v, i) => <symbol key={i} id={`az${i}`} viewBox="0 0 100 100">{v}</symbol>)}
    </svg>
    <Malha />
  </div>
));
export default Estampa;
