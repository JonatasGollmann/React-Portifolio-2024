import { COLUNAS_NOMES, colunaX, diaX, FINAIS, MARCADOS, TOTAL } from "./arranjos";

const ALTS = [
  "Cem cartões, dos quais sobram dez, e o número 90%",
  "Cartões organizados em três colunas: aberto, em atendimento e resolvido",
  "Calendário com dias de manutenção marcados toda semana",
];

/** Os mesmos cem cartões em três arranjos. Com animação só o primeiro quadro aparece, e ele passa por todos. */
export default function Chamados({ etapa }: { etapa: number }) {
  return (
    <svg className={`chamados e-${etapa}`} viewBox="0 0 900 560" role="img" aria-label={ALTS[etapa]}>
      {Array.from({ length: TOTAL }, (_, i) => {
        const c = FINAIS[etapa](i);
        return <g key={i} className="queda"><rect className="cartao" x={-c.l / 2} y={-c.a / 2} width={c.l} height={c.a} rx="6" fill={c.cor} opacity={c.some ? 0 : 1} transform={`translate(${c.x} ${c.y})`} /></g>;
      })}
      <g className="rot rot-0"><text className="n" x="-14" y="400">90%</text></g>
      <g className="rot rot-1">{COLUNAS_NOMES.map((n, c) => <text key={n} x={colunaX(c)} y="35">{n}</text>)}</g>
      <g className="rot rot-2">
        {[..."STQQSSD"].map((d, c) => <text key={c} x={diaX(c)} y="22" textAnchor="middle">{d}</text>)}
        {MARCADOS.map((m) => <path key={m.i} className="visto" d={`M${m.x - 20} ${m.y + 1}l14 14 26-28`} />)}
      </g>
    </svg>
  );
}
