import { useRef, useState } from "react";
import { gsap, MOVE } from "./plugins";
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

const FALAS: [0 | 1, string][] = [
  [1, "Oi!"],
  [0, "Olá! Escolha uma opção: 1 para horários, 2 para pedidos."],
  [1, "1"],
  [0, "Atendemos de segunda a sexta, das 8h às 18h."],
];
const Conversa = () => (
  <div className="a-conversa">
    {FALAS.map(([meu, t]) => <p key={t} className={meu ? "fala minha" : "fala"}>{t}</p>)}
    <p className="regra">Se a mensagem for <b>1</b>, responder <b>horários</b></p>
  </div>
);

const BICHO = ["00100000100", "00010001000", "00111111100", "01101110110", "11111111111", "10111111101", "10100000101", "00011011000"];
function Invasor() {
  const svg = useRef<SVGSVGElement>(null);
  const atirar = () => {
    const pix = svg.current!.querySelectorAll(".px");
    if (!window.matchMedia(MOVE).matches || gsap.isTweening(pix[0])) return;
    gsap.timeline()
      .fromTo(svg.current!.querySelector(".tiro"), { attr: { y: 150 }, opacity: 1 }, { attr: { y: 62 }, duration: 0.28, ease: "none" })
      .set(svg.current!.querySelector(".tiro"), { opacity: 0 })
      .to(pix, { duration: 1.1, opacity: 0, physics2D: { velocity: "random(60, 190)", angle: "random(200, 340)", gravity: 260 } })
      .set(pix, { x: 0, y: 0 })
      .fromTo(pix, { y: -30 }, { y: 0, opacity: 1, duration: 0.5, ease: "power3.out", stagger: { amount: 0.4, from: "random" } });
  };
  return (
    <div className="a-invasor">
      <svg ref={svg} viewBox="0 0 160 160" aria-hidden="true">
        <g>{BICHO.flatMap((l, y) => [...l].map((c, x) => c === "1" && <rect key={`${x}-${y}`} className="px" x={25 + x * 10} y={18 + y * 10} width="9.4" height="9.4" />))}</g>
        <rect className="tiro" x="79" y="150" width="2.4" height="9" opacity="0" />
        <path className="nave" d="M66 158h28v-7h-11v-5h-6v5H66z" />
      </svg>
      <button onClick={atirar}>Atirar</button>
    </div>
  );
}

const Site = () => (
  <div className="a-site"><RascunhoSite /><img className="real" src={domAlberto} width="1440" height="900" alt="Página do curso de Engenharia da Computação, com banner azul e botão de matrícula" loading="lazy" /></div>
);

const MORADORES: [string, string, number][] = [["Ana Souza", "Bloco A, 101", 21], ["Bruno Lima", "Bloco A, 204", 14], ["Carla Dias", "Bloco B, 302", 8], ["Diego Alves", "Bloco B, 401", 5]];
const Predio = () => (
  <div className="a-predio">
    <svg viewBox="0 0 200 290" aria-hidden="true">
      <path className="parede" d="M10 290V14h180v276z" /><path className="sombra" d="M150 14h40v276h-40z" />
      {Array.from({ length: 24 }, (_, i) => <rect key={i} className={MORADORES.some((m) => m[2] === i) ? "jan acesa" : "jan"} x={26 + (i % 4) * 40} y={32 + Math.floor(i / 4) * 36} width="26" height="22" />)}
      <path className="porta" d="M84 290v-36h32v36z" />
    </svg>
    <ul>{MORADORES.map(([n, u]) => <li key={n}><b>{n}</b><span>{u}</span></li>)}</ul>
  </div>
);

const TAREFAS = ["Modelar o banco", "Criar rotas em Svelte", "Ligar o Prisma", "Estilizar com Tailwind"];
function Lista() {
  const [feitas, setFeitas] = useState([true, true, false, false]);
  return (
    <div className="a-lista">
      {TAREFAS.map((t, i) => (
        <label key={t}>
          <input type="checkbox" checked={feitas[i]} onChange={() => setFeitas(feitas.map((f, k) => (k === i ? !f : f)))} />
          <svg viewBox="0 0 30 30" aria-hidden="true"><rect x="2" y="2" width="26" height="26" rx="6" /><path pathLength="1" d="M8 15.5l5 5L22.5 10" /></svg>
          <span>{t}</span>
        </label>
      ))}
    </div>
  );
}

const ARTES: Record<Projeto["objeto"], () => JSX.Element> = { conversa: Conversa, invasor: Invasor, site: Site, predio: Predio, lista: Lista };
export function Arte({ tipo }: { tipo: Projeto["objeto"] }) {
  const Peca = ARTES[tipo];
  return <div className={`arte arte-${tipo}`}><Peca /></div>;
}
