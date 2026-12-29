import { CSSProperties, ReactNode, useEffect, useRef, useState } from "react";
import { Check, Copy, Download, Shuffle } from "lucide-react";
import Estampa from "../gsap/Estampa";
import { montarAzulejos } from "../gsap/azulejos";
import { gsap, MOVE, useGSAP } from "../gsap/plugins";
import Retrato from "../gsap/Retrato";
import { montarRetrato } from "../gsap/vestir";
import { pessoa } from "../conteudo";
import { contraste, CORES, legivel, salvarPng, salvarSvg, Simbolo, SIMBOLOS, svgDaEstampa, svgDe, svgDoAvatar } from "./kit";
import "../gsap/gsap.css";
import "./marca.css";

const TINTAS = [["Broto", "#e2f3cd"], ["Tinta", "#12352a"], ["Folha", "#2a6b50"], ["Claro", "#f3f8f0"], ["Preto", "#000000"], ["Branco", "#ffffff"]];
const FUNDOS: [string, string | null][] = [["Mata", "#1f5f47"], ["Tinta", "#12352a"], ["Papel", "#dbe7d8"], ["Transparente", null]];
const TAMANHOS = [64, 512, 1024, 2048];
const nome = (lista: [string, string | null][] | string[][], valor: string | null) => lista.find((c) => c[1] === valor)![0].toLowerCase();

/** Copia e mostra por um instante o que foi copiado. */
function useCopiar() {
  const [feito, setFeito] = useState("");
  const espera = useRef(0);
  useEffect(() => () => window.clearTimeout(espera.current), []);
  const copiar = async (texto: string, id: string) => {
    let deu = true;
    try { await navigator.clipboard.writeText(texto); } catch { deu = false; }
    setFeito(deu ? id : `${id}!`);
    window.clearTimeout(espera.current);
    espera.current = window.setTimeout(() => setFeito(""), 1800);
  };
  return { feito, copiar };
}

const Escolha = ({ titulo, children }: { titulo: string; children: ReactNode }) => <fieldset className="mk-escolha"><legend>{titulo}</legend><div>{children}</div></fieldset>;
const Desenho = ({ s, ...resto }: { s: Simbolo; className?: string; style?: CSSProperties }) => <svg viewBox={[...SIMBOLOS[s].caixa, SIMBOLOS[s].caixa[2]].join(" ")} aria-hidden="true" {...resto}><path d={SIMBOLOS[s].d} /></svg>;

function Icones() {
  const [s, setS] = useState<Simbolo>("j"), [cor, setCor] = useState("#e2f3cd"), [fundo, setFundo] = useState<string | null>("#1f5f47"), [lado, setLado] = useState(1024);
  const { feito, copiar } = useCopiar();
  const arquivo = `jonatas-${s}-${nome(TINTAS, cor)}${fundo ? `-${nome(FUNDOS, fundo)}` : ""}`;
  const some = fundo && contraste(cor, fundo) < 2;
  return (
    <section className="mk-icones" id="mk-icones" aria-labelledby="t-icones">
      <div className={fundo ? "mk-previa" : "mk-previa vazia"} style={{ background: fundo ?? undefined, color: cor }}><Desenho key={s} s={s} /></div>
      <div className="mk-mesa">
        <h2 id="t-icones">Ícones</h2>
        <Escolha titulo="Símbolo">{(Object.keys(SIMBOLOS) as Simbolo[]).map((k) => <button key={k} className="mk-opcao" aria-pressed={s === k} onClick={() => setS(k)}><Desenho s={k} />{SIMBOLOS[k].nome}</button>)}</Escolha>
        <Escolha titulo="Cor">{TINTAS.map(([n, h]) => <button key={h} className="mk-cor" aria-pressed={cor === h} aria-label={n} title={n} style={{ background: h }} onClick={() => setCor(h)} />)}</Escolha>
        <Escolha titulo="Fundo">{FUNDOS.map(([n, h]) => <button key={n} className={h ? "mk-cor" : "mk-cor vazia"} aria-pressed={fundo === h} aria-label={n} title={n} style={{ background: h ?? undefined }} onClick={() => setFundo(h)} />)}</Escolha>
        <Escolha titulo="Tamanho do PNG">{TAMANHOS.map((t) => <button key={t} className="mk-opcao" aria-pressed={lado === t} onClick={() => setLado(t)}>{t} px</button>)}</Escolha>
        <div className="mk-acoes">
          <button className="mk-botao" onClick={() => salvarSvg(svgDe(s, cor, fundo), `${arquivo}.svg`)}><Download aria-hidden="true" />Baixar SVG</button>
          <button className="mk-botao" onClick={() => salvarPng(svgDe(s, cor, fundo, lado), lado, lado, `${arquivo}-${lado}.png`)}><Download aria-hidden="true" />Baixar PNG</button>
          <button className="mk-botao leve" onClick={() => copiar(svgDe(s, cor, fundo), "svg")}>{feito === "svg" ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}<span role="status">{feito === "svg" ? "Copiado!" : feito ? "Não deu para copiar" : "Copiar SVG"}</span></button>
        </div>
        <p className="mk-aviso" role="status">{some ? "Essas duas cores quase somem uma na outra." : ""}</p>
      </div>
    </section>
  );
}

function Avatar() {
  const secao = useRef<HTMLElement>(null);
  const [capacete, setCapacete] = useState(false), [cenario, setCenario] = useState(true);
  const svg = () => svgDoAvatar(secao.current!.querySelector<SVGSVGElement>(".retrato svg")!, { capacete, cenario });
  const arquivo = `jonatas-avatar${capacete ? "-capacete" : ""}${cenario ? "" : "-transparente"}`;
  return (
    <section ref={secao} className="mk-avatar" id="mk-avatar" aria-labelledby="t-avatar">
      <div className="mk-mesa">
        <h2 id="t-avatar">Avatar</h2>
        <p className="mk-frase">Óculos, cavanhaque e mullet, desenhados com a regra da marca. Clique nele para pôr e tirar o capacete.</p>
        <Escolha titulo="No arquivo">{([["Só o rosto", false], ["Com capacete", true]] as const).map(([n, v]) => <button key={n} className="mk-opcao" aria-pressed={capacete === v} onClick={() => setCapacete(v)}>{n}</button>)}</Escolha>
        <Escolha titulo="Fundo">{([["Com as telas", true], ["Transparente", false]] as const).map(([n, v]) => <button key={n} className="mk-opcao" aria-pressed={cenario === v} onClick={() => setCenario(v)}>{n}</button>)}</Escolha>
        <div className="mk-acoes">
          <button className="mk-botao" onClick={() => salvarSvg(svg(), `${arquivo}.svg`)}><Download aria-hidden="true" />Baixar SVG</button>
          <button className="mk-botao" onClick={() => salvarPng(svg(), 1600, 1760, `${arquivo}.png`)}><Download aria-hidden="true" />Baixar PNG</button>
        </div>
      </div>
      <Retrato />
    </section>
  );
}

function Paleta() {
  const { feito, copiar } = useCopiar();
  const css = `:root {\n${CORES.map((c) => `  --${c.nome.toLowerCase()}: ${c.hex};`).join("\n")}\n}`;
  return (
    <section className="mk-paleta" id="mk-paleta" aria-labelledby="t-paleta">
      <header>
        <h2 id="t-paleta">Paleta</h2>
        <p>Clique numa cor para copiar o código.</p>
        <button className="mk-botao leve" onClick={() => copiar(css, "css")}>{feito === "css" ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}{feito === "css" ? "Copiado!" : "Copiar tudo em CSS"}</button>
      </header>
      <div className="mk-faixas">
        {CORES.map((c) => (
          <button key={c.hex} style={{ background: c.hex, color: legivel(c.hex), "--parte": c.parte } as CSSProperties} onClick={() => copiar(c.hex, c.hex)} aria-label={`Copiar ${c.nome}, ${c.hex}`}>
            <b>{c.nome}</b><span className="mk-hex">{feito === c.hex ? "Copiado!" : feito === `${c.hex}!` ? "Não copiou" : c.hex}</span><span className="mk-uso">{c.uso}</span>
          </button>
        ))}
      </div>
      <p className="sr-only" role="status">{feito.startsWith("#") && !feito.endsWith("!") ? `${feito} copiado` : ""}</p>
    </section>
  );
}

function Fonte() {
  const [texto, setTexto] = useState("Jonatas"), [wdth, setWdth] = useState(118), [wght, setWght] = useState(560);
  return (
    <section className="mk-fonte" id="mk-fonte" aria-labelledby="t-fonte">
      <header>
        <h2 id="t-fonte">Fonte</h2>
        <p>Mona Sans, livre e variável: uma só fonte que estica e engrossa. É ela que faz cada apelido caber na largura da abertura.</p>
        <a className="mk-botao leve" href="https://github.com/github/mona-sans" target="_blank" rel="noopener noreferrer"><Download aria-hidden="true" />Baixar a Mona Sans</a>
      </header>
      <input className="mk-teste" value={texto} onChange={(e) => setTexto(e.target.value)} maxLength={14} aria-label="Escreva para testar a fonte" spellCheck={false} style={{ fontVariationSettings: `"wdth" ${wdth}, "wght" ${wght}` }} />
      <div className="mk-eixos">
        <label>Largura <output>{wdth}</output><input type="range" min="75" max="125" value={wdth} onChange={(e) => setWdth(+e.target.value)} /></label>
        <label>Peso <output>{wght}</output><input type="range" min="200" max="900" value={wght} onChange={(e) => setWght(+e.target.value)} /></label>
      </div>
    </section>
  );
}

const USOS: { certo: boolean; texto: string; fundo: string; estilo: CSSProperties }[] = [
  { certo: true, texto: "Clara sobre fundo escuro", fundo: "#1f5f47", estilo: { color: "#e2f3cd" } },
  { certo: true, texto: "Escura sobre fundo claro", fundo: "#f3f8f0", estilo: { color: "#12352a" } },
  { certo: false, texto: "Não incline: o corte tem 45 graus", fundo: "#c9d8c8", estilo: { color: "#12352a", transform: "rotate(-20deg)" } },
  { certo: false, texto: "Não estique", fundo: "#c9d8c8", estilo: { color: "#12352a", transform: "scaleX(1.5)" } },
  { certo: false, texto: "Não use sem contraste", fundo: "#2a6b50", estilo: { color: "#1f5f47" } },
];

/** O kit da marca: um lugar só para baixar os símbolos, copiar as cores e lembrar as regras. */
export default function Branding() {
  const raiz = useRef<HTMLDivElement>(null);
  const azulejos = useRef<ReturnType<typeof montarAzulejos>>();
  const [corte, setCorte] = useState(100);

  useGSAP(() => {
    const malha = montarAzulejos(raiz.current!);
    azulejos.current = malha;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: reduce)", () => montarRetrato(raiz.current!, false));
    mm.add(MOVE, () => {
      const despir = montarRetrato(raiz.current!, true);
      const c = { v: 200 };
      gsap.timeline({ delay: 0.3 })
        .from(".mk-guias path", { drawSVG: "50% 50%", duration: 1, stagger: 0.07, ease: "power3.inOut" })
        .to(c, { v: 0, duration: 1, ease: "power3.inOut", onUpdate: () => setCorte(Math.round(c.v)) }, 0.7)
        .to(c, { v: 100, duration: 0.9, ease: "power3.inOut", onUpdate: () => setCorte(Math.round(c.v)) }, 1.9);
      return despir;
    });
    return () => malha.desfazer();
  }, { scope: raiz });

  const ir = (id: string) => document.getElementById(id)!.scrollIntoView({ behavior: window.matchMedia(MOVE).matches ? "smooth" : "auto" });
  const baixarEstampa = () => salvarPng(svgDaEstampa(raiz.current!.querySelector(".malha")!), 3200, 2400, "jonatas-estampa.png");

  return (
    <div ref={raiz} className="g mk">
      <section className="mk-abre" aria-labelledby="t-marca">
        <div className="mk-texto">
          <h1 id="t-marca">Kit de marca</h1>
          <p>O J e o capacete seguem a mesma regra: retas, cortes de 45 graus e cantos curtos. Aqui ficam os arquivos, o avatar, as cores e a fonte.</p>
          <nav aria-label="Nesta página">{[["mk-icones", "Ícones"], ["mk-avatar", "Avatar"], ["mk-paleta", "Paleta"], ["mk-fonte", "Fonte"], ["mk-estampa", "Estampa"]].map(([id, n]) => <button key={id} onClick={() => ir(id)}>{n}</button>)}</nav>
        </div>
        <div className="mk-corte" style={{ "--k": `${corte}%` } as CSSProperties}>
          <svg className="mk-guias" viewBox="0 0 120 120" aria-hidden="true"><path d="M0 10H120M0 110H120M10 0V120M110 0V120" /><path d="M0 60H120M60 0V120" /><path d="M0 120L120 0" /><path d="M0 0L120 120" /></svg>
          <Desenho s="j" className="mk-a" /><Desenho s="capacete" className="mk-b" />
          <input type="range" min="0" max="200" value={200 - corte} onChange={(e) => setCorte(200 - +e.target.value)} aria-label="Corte entre o J e o capacete" />
        </div>
      </section>

      <Icones />
      <Avatar />
      <Paleta />
      <Fonte />

      <section className="mk-estampa" id="mk-estampa" aria-labelledby="t-estampa" onPointerMove={(e) => azulejos.current?.apontar(e.clientX, e.clientY)} onPointerDown={(e) => azulejos.current?.apontar(e.clientX, e.clientY)}>
        <Estampa />
        <div className="mk-cartao">
          <h2 id="t-estampa">Estampa</h2>
          <p>Os dois símbolos em dez versões. Embaralhe até gostar e baixe do jeito que está.</p>
          <div className="mk-acoes">
            <button className="mk-botao" onClick={baixarEstampa}><Download aria-hidden="true" />Baixar PNG</button>
            <button className="mk-botao leve" onClick={() => azulejos.current?.onda()}><Shuffle aria-hidden="true" />Embaralhar</button>
          </div>
        </div>
      </section>

      <section className="mk-regras" aria-labelledby="t-regras">
        <h2 id="t-regras">Como usar</h2>
        <ul>{USOS.map((u) => (
          <li key={u.texto} className={u.certo ? "certo" : "errado"}>
            <div style={{ background: u.fundo }}><Desenho s="j" style={u.estilo} /></div>
            <p><b>{u.certo ? "Sim" : "Não"}</b>{u.texto}</p>
          </li>
        ))}</ul>
      </section>

      <footer className="mk-fim">
        <p>Precisa de outro formato? <a href={pessoa.mailto}>{pessoa.email}</a></p>
        <a href="#/">Voltar ao portfólio</a>
      </footer>
    </div>
  );
}
