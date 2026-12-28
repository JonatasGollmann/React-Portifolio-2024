import Jogo from "./Jogo";
import domAlberto from "../assets/dom-alberto.webp";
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

/** Rascunho da página do curso (1440 x 900). */
export function RascunhoSite() {
  return (
    <svg className="rascunho" viewBox="0 0 1440 900" aria-hidden="true">
      <path d="M50 30h190M1044 30h332M462 530h516M462 562h78M780 562h198M326 814h344M326 830h344M326 846h250" />
      <rect x="8" y="60" width="1424" height="410" rx="12" />
      <path d="M8 60l1424 410M1432 60L8 470" />
      <circle cx="720" cy="264" r="56" />
      <rect x="964" y="802" width="150" height="50" rx="8" />
    </svg>
  );
}

const FALAS: [0 | 1, string][] = [[1, "Oi! Qual o horário?"], [0, "Atendemos de segunda a sexta, das 8h às 18h."]];
const Conversa = () => (
  <div className="a-conversa">
    {FALAS.map(([meu, t]) => <p key={t} className={meu ? "fala minha" : "fala"}>{t}</p>)}
  </div>
);

const Site = () => (
  <div className="a-site"><RascunhoSite /><img className="real" src={domAlberto} width="1440" height="900" alt="Página do curso de Engenharia da Computação, com banner azul e botão de matrícula" loading="lazy" /></div>
);

const ARTES: Record<NonNullable<Projeto["objeto"]>, () => JSX.Element> = { conversa: Conversa, invasor: Jogo, site: Site };
export function Arte({ tipo }: { tipo: NonNullable<Projeto["objeto"]> }) {
  const Peca = ARTES[tipo];
  return <div className={`arte arte-${tipo}`}><Peca /></div>;
}
