import Jogo from "./Jogo";
import type { Projeto } from "../conteudo";

/** Rascunho do painel do Lair, traçado sobre a tela verdadeira (1470 x 784). */
export function RascunhoPainel() {
  return (
    <svg className="rascunho" viewBox="0 0 1470 784" aria-hidden="true">
      <path d="M222 4V784" />
      <rect x="18" y="14" width="104" height="26" rx="6" /><rect x="10" y="106" width="200" height="34" rx="10" />
      <path d="M22 73h72M22 197h80M22 231h134M22 305h64M22 339h80M22 413h76M22 447h88M22 481h86" />
      <rect x="299" y="37" width="1117" height="224" rx="14" /><path d="M331 96h300M331 131h360M331 151h110" />
      <rect x="331" y="185" width="169" height="36" rx="10" /><rect x="508" y="185" width="124" height="36" rx="10" />
      <path d="M1133 260l22-70v-80l100-14 14 94 16 70" />
      <rect x="299" y="285" width="1117" height="88" rx="14" /><path d="M577 285v88M856 285v88M1135 285v88M315 341h16M594 341h16M873 341h16M1152 341h16" />
      <rect x="299" y="397" width="752" height="386" rx="14" /><path d="M299 445h752M315 740h706" />
      {[36, 105, 70, 140, 105, 36, 140, 105, 244, 105, 105, 105, 105, 209].map((h, i) => <rect key={i} x={327 + i * 48.8} y={740 - h} width="24" height={h} />)}
      <rect x="1075" y="397" width="340" height="386" rx="14" /><path d="M1075 445h340" />
      {[308, 256, 179, 179, 179, 102].map((w, i) => <path key={i} d={`M1091 ${471 + i * 54}h110M1091 ${491 + i * 54}h${w}`} />)}
    </svg>
  );
}

const FALAS: [0 | 1, string][] = [[1, "Oi! Qual o horário?"], [0, "Atendemos de segunda a sexta, das 8h às 18h."]];
const Conversa = () => (
  <div className="a-conversa">
    {FALAS.map(([meu, t]) => <p key={t} className={meu ? "fala minha" : "fala"}>{t}</p>)}
  </div>
);

const SENSORES: [string, string, number][] = [["Umidade", "50%", 50], ["Luz", "76%", 76], ["Gás", "normal", 24]];
const ARCO = "M47 126A78 78 0 0 1 203 126";
/** O painel da Brisa em miniatura, com leituras de exemplo. A ventilação liga com 30 graus, como no projeto. */
const Brisa = () => (
  <svg className="a-brisa" viewBox="0 0 400 220" role="img" aria-label="Painel de exemplo, com temperatura de 24 graus, umidade, luz e gás">
    <path className="b-trilho" d={ARCO} /><path className="b-arco" d={ARCO} pathLength="100" />
    <text className="b-grau" x="125" y="124" textAnchor="middle"><tspan className="b-numero">24</tspan>°C</text>
    <g className="b-vento"><g transform="translate(76 168)"><g className="b-helice">{[0, 90, 180, 270].map((g) => <path key={g} d="M0 0V-11H11Z" transform={`rotate(${g})`} />)}</g></g><text x="95" y="173.5">Ventilação</text></g>
    {SENSORES.map(([nome, valor, v], i) => (
      <g key={nome} className={`b-sensor b-sensor${i}`} transform={`translate(248 ${62 + i * 48})`}>
        <text>{nome}</text><text x="122" textAnchor="end" className="b-valor">{valor}</text>
        <path className="b-trilho" d="M3 14H119" /><path className="b-barra" d={`M3 14H${3 + v * 1.16}`} />
      </g>
    ))}
  </svg>
);

/** Aulas da semana: matéria, dia, horário e cor. A última é a que muda de lugar para desfazer o conflito. */
const AULAS: [string, number, number, number][] = [["Mat", 0, 0, 0], ["Port", 1, 0, 1], ["Hist", 3, 0, 2], ["Inf", 4, 0, 0], ["Bio", 0, 1, 1], ["Fís", 2, 1, 0], ["Mat", 3, 1, 0], ["Geo", 4, 1, 2], ["Ing", 1, 2, 2], ["Port", 2, 2, 1], ["Quím", 3, 2, 1]];
const Grade = () => (
  <svg className="a-horario" viewBox="0 0 400 220" role="img" aria-label="Grade de horários de exemplo, de segunda a sexta, sem conflitos">
    {["Seg", "Ter", "Qua", "Qui", "Sex"].map((d, x) => <text key={d} x={58 + x * 71} y="26" textAnchor="middle" className="h-dia">{d}</text>)}
    {Array.from({ length: 15 }, (_, i) => <rect key={i} className="h-vaga" x={25 + (i % 5) * 71} y={38 + Math.floor(i / 5) * 49} width="66" height="44" rx="6" />)}
    {AULAS.map(([nome, x, y, cor], i) => (
      <g key={i} transform={`translate(${25 + x * 71} ${38 + y * 49})`}><g className={`h-aula h-cor${cor}`}><rect width="66" height="44" rx="6" /><text x="33" y="27.5" textAnchor="middle">{nome}</text></g></g>
    ))}
    <text className="h-certo" x="25" y="207">Sem conflitos</text><text className="h-erro" x="25" y="207">Conflito na quarta</text>
  </svg>
);

const ARTES: Record<NonNullable<Projeto["objeto"]>, () => JSX.Element> = { conversa: Conversa, invasor: Jogo, brisa: Brisa, horario: Grade };
export function Arte({ tipo }: { tipo: NonNullable<Projeto["objeto"]> }) {
  const Peca = ARTES[tipo];
  return <div className={`arte arte-${tipo}`}><Peca /></div>;
}
