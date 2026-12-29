import { useEffect, useRef, useState } from "react";
import { gsap, MOVE } from "./plugins";
import folha from "../assets/space-invaders.png";

// Versão curta do Space Invaders do repositório: mesmos sprites (32 x 32 na folha) e mesma pontuação.
const [INIMIGO, NAVE, VIDA, PILOTO] = [0, 1, 2, 3];
const T = 48; // tamanho do inimigo e da nave na tela
const PASSO = 43;
const TOPO = 34;
const ACERTO = 50, ERRO = -10, DANO = -25, VIDAS = 3, RECARGA = 0.5;
const CORES = ["#ff1212", "#12ff24", "#3a12ff", "#dcdcdc", "#6a6a6a"];

type Fase = "demo" | "jogo" | "pausa" | "vitoria" | "derrota";
type Tiro = { x: number; y: number };
type Caco = Tiro & { vx: number; vy: number; vida: number; cor: string };

function criar(tela: HTMLCanvasElement, avisar: (f: Fase, pontos: number) => void) {
  const c = tela.getContext("2d")!;
  const img = new Image();
  let w = 0, h = 0, fase: Fase = "demo", ligado = false;
  let inimigos: (Tiro & { ultimo: number })[] = [], tiros: Tiro[] = [], lasers: Tiro[] = [], cacos: Caco[] = [];
  let nave = 0, alvo: number | null = null, lado = 1, tempo = 0, ultimoTiro = -1, pontos = 0, vidas = VIDAS, dano = 0, teclas = 0;
  let estrelas: (Tiro & { t: number; cor: string })[] = [];

  const mudar = (f: Fase) => { fase = f; avisar(f, pontos); };
  const zerar = () => {
    const colunas = Math.min(6, Math.floor((w - 50) / PASSO));
    inimigos = Array.from({ length: colunas * 2 }, (_, i) => ({ x: 6 + (i % colunas) * PASSO, y: TOPO + Math.floor(i / colunas) * 36, ultimo: tempo - Math.random() * 4 }));
    tiros = []; lasers = []; cacos = [];
    nave = w / 2; alvo = null; lado = 1; pontos = 0; vidas = VIDAS; dano = 0; teclas = 0; ultimoTiro = tempo - 0.2;
  };
  const sprite = (n: number, x: number, y: number, t: number) => c.drawImage(img, n * 32, 0, 32, 32, Math.round(x), Math.round(y), t, t);

  const desenhar = () => {
    c.fillStyle = "#14172b"; c.fillRect(0, 0, w, h);
    for (const e of estrelas) { c.fillStyle = e.cor; c.fillRect(e.x, e.y, e.t, e.t); }
    c.fillStyle = "#ff2a2a"; for (const t of tiros) c.fillRect(t.x - 2, t.y, 4, 9);
    c.fillStyle = "#12ff24"; for (const t of lasers) c.fillRect(t.x - 2, t.y, 4, 9);
    if (!img.complete) return;
    for (const e of inimigos) sprite(INIMIGO, e.x, e.y, T);
    for (const k of cacos) { c.globalAlpha = Math.max(0, k.vida); c.fillStyle = k.cor; c.fillRect(k.x, k.y, 4, 4); }
    c.globalAlpha = dano > 0 && Math.floor(dano * 12) % 2 ? 0.25 : 1;
    if (vidas > 0) sprite(NAVE, nave - T / 2, h - T - 6, T);
    c.globalAlpha = 1;
    if (fase !== "demo") {
      sprite(PILOTO, 6, 2, 32);
      for (let i = 0; i < vidas; i++) sprite(VIDA, 32 + i * 15, 2, 32);
      c.fillStyle = "#fff"; c.font = '600 17px "Mona Sans Variable", "Mona Sans", sans-serif'; c.textAlign = "right"; c.fillText(String(pontos), w - 14, 25);
    }
  };

  const atirar = () => {
    if (tempo - ultimoTiro < RECARGA || tiros.length > 3) return;
    ultimoTiro = tempo;
    tiros.push({ x: nave, y: h - T - 10 });
  };
  const explodir = (x: number, y: number) => {
    for (let i = 0; i < 16; i++) { const a = Math.random() * 6.3, v = 40 + Math.random() * 110; cacos.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, vida: 0.8, cor: CORES[i % CORES.length] }); }
  };

  const passo = (_t: number, ms: number) => {
    const d = Math.min(ms, 50) / 1000, demo = fase === "demo";
    tempo += d; dano -= d;
    if (demo && inimigos.length) {
      // na demonstração a nave mira sozinha no inimigo mais perto
      const p = inimigos.reduce((a, b) => (Math.abs(a.x + T / 2 - nave) <= Math.abs(b.x + T / 2 - nave) ? a : b));
      alvo = p.x + T / 2 + lado * 14;
      if (Math.abs(alvo - nave) < 6) atirar();
    }
    const vel = 290 * d;
    if (teclas) nave += teclas * vel; else if (alvo !== null) nave += Math.max(-vel, Math.min(vel, alvo - nave));
    nave = Math.max(T / 2, Math.min(w - T / 2, nave));

    if (inimigos.length) {
      const xs = inimigos.map((e) => e.x), borda = lado > 0 ? Math.max(...xs) + T >= w : Math.min(...xs) <= 0;
      const desce = borda && Math.max(...inimigos.map((e) => e.y)) < h - T * 2 - 26 ? 8 : 0;
      if (borda) lado *= -1;
      for (const e of inimigos) {
        e.x += lado * 34 * d; e.y += desce;
        if (!demo && tempo - e.ultimo > 5 && Math.random() < d * 0.35) { e.ultimo = tempo; lasers.push({ x: e.x + T / 2, y: e.y + 38 }); }
      }
    }
    tiros = tiros.filter((t) => {
      t.y -= 330 * d;
      const k = inimigos.findIndex((e) => t.x > e.x + 5 && t.x < e.x + T - 5 && t.y > e.y + 6 && t.y < e.y + 40);
      if (k >= 0) { explodir(inimigos[k].x + T / 2, inimigos[k].y + 24); inimigos.splice(k, 1); pontos += ACERTO; return false; }
      if (t.y < -9) { pontos += ERRO; return false; }
      return true;
    });
    lasers = lasers.filter((t) => {
      t.y += 150 * d;
      if (Math.abs(t.x - nave) < 16 && t.y > h - T - 2 && t.y < h - 8) { vidas--; pontos += DANO; dano = 0.7; if (!vidas) explodir(nave, h - T / 2); return false; }
      return t.y < h;
    });
    cacos = cacos.filter((k) => { k.x += k.vx * d; k.y += k.vy * d; k.vy += 180 * d; k.vida -= d; return k.vida > 0; });

    // espera os cacos sumirem antes de encerrar
    if (!cacos.length) {
      if (demo && !inimigos.length) zerar();
      else if (!demo && (!vidas || !inimigos.length)) { mudar(vidas ? "vitoria" : "derrota"); ligar(false); }
    }
    desenhar();
  };
  const ligar = (sim: boolean) => {
    if (sim === ligado) return;
    ligado = sim;
    if (sim) gsap.ticker.add(passo); else gsap.ticker.remove(passo);
  };
  const medir = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (!tela.clientWidth || (tela.clientWidth === w && tela.clientHeight === h)) return;
    w = tela.clientWidth; h = tela.clientHeight;
    tela.width = w * dpr; tela.height = h * dpr;
    c.setTransform(dpr, 0, 0, dpr, 0, 0); c.imageSmoothingEnabled = false;
    estrelas = Array.from({ length: 46 }, (_, i) => ({ x: ((i * 0.7549) % 1) * w, y: ((i * 0.5698) % 1) * h, t: i % 9 ? 1.5 : 3, cor: ["#8f96b8", "#a85a74", "#6d9fae", "#a39a68"][i % 4] }));
    zerar();
    if (fase !== "demo") { mudar("demo"); ligar(false); }
    desenhar();
  };
  img.onload = desenhar;
  img.src = folha;
  const ro = new ResizeObserver(medir);
  ro.observe(tela);
  medir();

  return {
    ligar, atirar,
    fase: () => fase,
    comecar: () => { zerar(); mudar("jogo"); ligar(true); },
    pausar: () => { if (fase === "jogo") { teclas = 0; ligar(false); mudar("pausa"); } },
    voltar: () => { if (fase === "pausa") { mudar("jogo"); ligar(true); } },
    sair: () => { ligar(false); zerar(); mudar("demo"); desenhar(); },
    mirar: (x: number) => { alvo = x; teclas = 0; },
    andar: (n: number) => { teclas = n; if (n) alvo = null; },
    fim: () => { ligar(false); ro.disconnect(); },
  };
}

const TOQUE = window.matchMedia("(hover: none)").matches;
const TITULO: Partial<Record<Fase, string>> = { pausa: "Pausado", vitoria: "Você venceu!", derrota: "Fim de jogo" };

export default function Jogo() {
  const caixa = useRef<HTMLDivElement>(null);
  const tela = useRef<HTMLCanvasElement>(null);
  const botao = useRef<HTMLButtonElement>(null);
  const jogo = useRef<ReturnType<typeof criar>>();
  const teclado = useRef(false);
  const [{ fase, pontos }, setEstado] = useState<{ fase: Fase; pontos: number }>({ fase: "demo", pontos: 0 });

  useEffect(() => {
    const j = criar(tela.current!, (f, p) => setEstado({ fase: f, pontos: p }));
    jogo.current = j;
    // a demonstração roda 5 s ao aparecer e volta quando o mouse passa no cartão
    const cartao = caixa.current!.closest(".repo")!;
    const mexe = window.matchMedia(MOVE);
    let espera = 0, viu = false;
    const demo = (sim: boolean) => { window.clearTimeout(espera); if (j.fase() === "demo") j.ligar(sim && mexe.matches); };
    const entra = () => demo(true), sai = () => demo(false);
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) { sai(); j.pausar(); }
      else if (!viu) { viu = true; demo(true); espera = window.setTimeout(sai, 5000); }
    }, { threshold: 0.5 });
    io.observe(caixa.current!);
    cartao.addEventListener("mouseenter", entra);
    cartao.addEventListener("mouseleave", sai);
    return () => { window.clearTimeout(espera); io.disconnect(); cartao.removeEventListener("mouseenter", entra); cartao.removeEventListener("mouseleave", sai); j.fim(); };
  }, []);

  const comecar = () => { jogo.current!.comecar(); caixa.current!.focus({ preventScroll: true }); };
  const tecla = (e: React.KeyboardEvent, desce: boolean) => {
    const j = jogo.current!;
    if (e.target !== caixa.current || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === "Escape") { if (desce) { j.sair(); botao.current?.focus({ preventScroll: true }); } return; }
    const k = e.key.toLowerCase(), dir = k === "arrowleft" || k === "a" ? -1 : k === "arrowright" || k === "d" ? 1 : 0;
    if (!dir && k !== " ") return;
    e.preventDefault();
    teclado.current = true;
    if (desce) j.voltar();
    if (dir) { if (desce) j.andar(dir); else j.andar(0); } else if (desce) j.atirar();
  };
  const jogando = fase === "jogo" || fase === "pausa";

  return (
    <div
      ref={caixa} className={`jogo ${fase}`} role="group" tabIndex={-1} aria-label="Space Invaders. Setas movem, espaço atira, Esc sai."
      onKeyDown={(e) => tecla(e, true)} onKeyUp={(e) => tecla(e, false)}
      onBlur={() => { if (teclado.current) jogo.current!.pausar(); }}
      onPointerMove={(e) => { if (fase !== "jogo") return; teclado.current = false; jogo.current!.mirar(e.clientX - caixa.current!.getBoundingClientRect().left); }}
      onPointerEnter={() => jogo.current!.voltar()}
      onPointerLeave={(e) => { if (e.pointerType === "mouse" && !teclado.current) jogo.current!.pausar(); }}
      onPointerDown={(e) => { if (!jogando || e.button) return; const j = jogo.current!; j.voltar(); j.mirar(e.clientX - caixa.current!.getBoundingClientRect().left); j.atirar(); }}
    >
      <canvas ref={tela} aria-hidden="true" onClick={() => { if (fase === "demo") comecar(); }} />
      <div className="jogo-fim" role="status">{TITULO[fase] && <><b>{TITULO[fase]}</b><span>{fase === "pausa" ? (TOQUE ? "Toque para continuar" : "Volte o mouse ou aperte uma seta") : `${pontos} pontos`}</span></>}</div>
      {fase === "jogo" && <p className="jogo-dica" aria-hidden="true">{TOQUE ? "Toque onde quer ir. Cada toque atira." : "Mouse ou setas movem. Clique ou espaço atira."}</p>}
      {!jogando && <button ref={botao} onClick={comecar}>{fase === "demo" ? "Jogar" : "Jogar de novo"}</button>}
    </div>
  );
}
