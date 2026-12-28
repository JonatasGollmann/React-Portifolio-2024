import { montarAbertura } from "./abertura";
import { bagunca, calendario, decimo, grade, processos, type Cartao } from "./arranjos";
import { montarRetrato } from "./vestir";
import { CORUJA } from "../shared/coruja";
import { Flip, gsap, MOVE, ScrollTrigger, SplitText } from "./plugins";

/*
 * O CSS sozinho já mostra a página pronta. Tudo aqui parte de um estado inicial
 * e chega nesse mesmo resultado, então sem animação nada fica escondido.
 */
export type Largura = "mesa" | "tablet" | "celular";

const eixo = (w: number, peso = 560) => `"wdth" ${w}, "wght" ${peso}`;

/** Reorganiza a interface da Awise para outra largura de tela. */
export function trocarTela(raiz: HTMLElement, para: Largura, avisar: (l: Largura) => void) {
  const tela = raiz.querySelector<HTMLElement>(".tela")!;
  avisar(para);
  if (tela.classList.contains(para)) return;
  const partes = [tela, ...tela.querySelectorAll<HTMLElement>(".t")];
  Flip.killFlipsOf(partes, true);
  const estado = Flip.getState(partes);
  tela.className = `tela ${para}`;
  if (window.matchMedia(MOVE).matches) Flip.from(estado, { duration: 0.8, ease: "power3.inOut", nested: true, stagger: 0.02 });
}

export function animar(raiz: HTMLElement, avisar: (l: Largura) => void) {
  const q = gsap.utils.selector(raiz);
  const um = <T extends Element = HTMLElement>(s: string) => raiz.querySelector<T>(s)!;
  const mm = gsap.matchMedia();
  const limpar: (() => void)[] = [];

  mm.add({ grande: `${MOVE} and (min-width: 901px)`, pequena: `${MOVE} and (max-width: 900px)` }, (ctx) => {
    const { grande } = ctx.conditions as { grande: boolean };
    raiz.classList.add("viva");
    raiz.classList.toggle("viva-grande", grande);

    gsap.fromTo(".andamento", { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });

    // ---------- abertura: ao rolar, o nome e a estampa se separam ----------
    limpar.push(montarAbertura(raiz, true));
    const saida = { trigger: ".abre", start: "top top", end: "bottom top", scrub: 0.4 };
    gsap.to(".abre h1", { yPercent: -24, ease: "none", scrollTrigger: saida });
    gsap.to(".malha", { y: () => window.innerHeight * 0.16, ease: "none", scrollTrigger: saida });

    // ---------- sobre: a estampa se desfaz, o capacete se monta e a frase se preenche no ritmo da leitura ----------
    gsap.to(".emenda svg", { scale: 0, ease: "power2.in", stagger: (i) => (i < (grande ? 12 : 6) ? 0.45 : 0) + Math.random() * 0.6, scrollTrigger: { trigger: ".sobre", start: "top 88%", end: "top 12%", scrub: 0.4 } });
    limpar.push(montarRetrato(raiz, true));
    SplitText.create(".frase", { type: "words", aria: "none", autoSplit: true, onSplit: (s) => gsap.fromTo(s.words, { opacity: 0.22 }, { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: ".frase", start: "top 80%", end: "bottom 56%", scrub: 0.4 } }) });
    gsap.from(".corrido", { y: 40, opacity: 0, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: ".corrido", start: "top 88%" } });
    gsap.from(".agora div", { y: 24, opacity: 0, duration: 0.6, ease: "power3.out", stagger: 0.1, scrollTrigger: { trigger: ".agora", start: "top 92%" } });

    // ---------- experiências: o que as três têm em comum ----------
    q(".blk-frase").forEach((f) => SplitText.create(f, { type: "words", aria: "none", autoSplit: true, onSplit: (s) => gsap.fromTo(s.words, { opacity: 0.25 }, { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: f.closest("section"), start: "top 62%", end: "top 8%", scrub: 0.4 } }) }));
    /** Abas de uma seção fixada: cada uma vale um trecho igual da rolagem, e a barra enche do começo ao fim, então sempre há algo andando. */
    const guiar = (secao: string, tl: gsap.core.Timeline) => {
      const abas = q(`${secao} .abas button`) as HTMLElement[], legendas = q(`${secao} .cena :is(figcaption, dt, dd)`), n = abas.length, por = legendas.length / n;
      const marcar = (k: number) => abas.forEach((a, i) => { if (i === k) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); });
      abas.forEach((a, i) => {
        tl.fromTo(a.querySelector("b"), { scaleX: 0 }, { scaleX: 1, duration: 1, ease: "none" }, i);
        if (i) tl.to(legendas.slice((i - 1) * por, i * por), { opacity: 0, y: -14, duration: 0.1, ease: "power1.in" }, i).fromTo(legendas.slice(i * por, (i + 1) * por), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.16, ease: "power2.out" }, i + 0.1);
      });
      tl.eventCallback("onUpdate", () => marcar(Math.min(n - 1, Math.floor(tl.time() + 0.001))));
      marcar(0);
      const ir = abas.map((_, i) => () => {
        const { start, end } = tl.scrollTrigger!;
        gsap.to(window, { scrollTo: { y: start + ((end - start) * (i + 0.8)) / n, autoKill: true }, duration: 0.9, ease: "power2.inOut" });
      });
      abas.forEach((a, i) => a.addEventListener("click", ir[i]));
      limpar.push(() => abas.forEach((a, i) => { a.removeEventListener("click", ir[i]); a.removeAttribute("aria-current"); }));
    };

    // ---------- Awise: a interface nasce do rascunho, aposenta a versão antiga, quebra e é consertada ----------
    const andar = gsap.to(".patas", { rotation: 7, transformOrigin: "50% 50%", duration: 0.12, repeat: -1, yoyo: true, ease: "none", paused: true });
    const inseto = gsap.timeline({ paused: true, onStart: () => { andar.play(); }, onComplete: () => { andar.pause(); }, onReverseComplete: () => { andar.pause(); } })
      .set(".inseto", { visibility: "visible" }, 0.4)
      .fromTo(".inseto", { x: () => um(".palco").offsetWidth * 0.4, rotation: -90 }, { x: 0, duration: 1.1, ease: "power1.out" }, 0.4)
      .to(".ruim", { backgroundColor: "#6b2a22", color: "#ffd9d0", duration: 0.2 }, 1.2)
      .to(".awi .c2 > *", { x: 18, y: 12, rotation: 7, duration: 0.35, ease: "power2.in" }, 1.2);
    const pronto = gsap.timeline({ paused: true })
      .to(".inseto", { y: 260, rotation: 90, opacity: 0, duration: 0.6, ease: "power2.in" }, 0)
      .to(".ruim", { opacity: 0.45, duration: 0.2 }, 0.15)
      .fromTo(".bom", { height: 0, opacity: 0 }, { height: "auto", opacity: 1, duration: 0.35, ease: "power2.out" }, 0.2)
      .fromTo(".aviso", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.35, ease: "back.out(2)" }, 0.45);
    // A chegada: a coruja cruza a seção batendo a asa, sai pela direita e volta pela esquerda para pousar ao lado do nome.
    // São dois voos sempre para a direita, então ela nunca precisa virar à vista de todos. Os pontos partem do lugar do pouso.
    const voo = (pontos: number[][]) => () => {
      const p = pontos.map(([x, y]) => `${Math.round(x * window.innerWidth)},${Math.round(y * window.innerHeight * (y < 0 && !grande ? 0.4 : 1))}`);
      return `M${p[0]} C${p.slice(1).join(" ")}`;
    };
    const ida = voo([[-0.2, -0.03], [0.2, -0.07], [0.7, -0.1], [1.12, -0.11]]);
    const volta = voo([[-0.17, 0.07], [-0.11, 0.035], [-0.05, 0.008], [0, 0]]);
    const rastros = q(".rastro path") as unknown as SVGPathElement[], passaro = um<SVGSVGElement>(".passaro");
    const tracar = () => {
      const s = um(".awi").getBoundingClientRect(), n = um(".awi-nome").getBoundingClientRect(), larg = parseFloat(getComputedStyle(passaro).width);
      rastros.forEach((r, i) => {
        r.setAttribute("d", [ida, volta][i]());
        r.setAttribute("transform", `translate(${n.left - s.left + larg / 2} ${n.top - s.top + n.height / 2})`);
      });
    };
    tracar();
    ScrollTrigger.addEventListener("refreshInit", tracar);
    limpar.push(() => { ScrollTrigger.removeEventListener("refreshInit", tracar); rastros.forEach((r) => r.removeAttribute("d")); });
    const porte = grande ? 2.3 : 1.7;
    const chegada = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: ".awi", start: "top 88%", end: "top 5%", scrub: 0.9, invalidateOnRefresh: true } })
      .fromTo(passaro, { x: 0, y: 0, scale: porte * 0.85, rotation: -5, transformOrigin: "50% 50%" }, { motionPath: { path: ida, start: 0, end: 1 }, duration: 0.52, immediateRender: true }, 0)
      .to(passaro, { scale: porte, duration: 0.52 }, 0)
      .fromTo(rastros[0], { drawSVG: "0% 0%" }, { drawSVG: "0% 26%", duration: 0.135 }, 0)
      .to(rastros[0], { drawSVG: "74% 100%", duration: 0.385 }, 0.135)
      .to(rastros[0], { drawSVG: "100% 100%", duration: 0.08 }, 0.52)
      // já fora da tela, ela reaparece menor do outro lado e plana até o pouso
      .fromTo(passaro, { scale: porte * 0.7, rotation: -8 }, { motionPath: { path: volta, start: 0, end: 1 }, scale: 1, rotation: 0, duration: 0.36, ease: "power1.out", immediateRender: false }, 0.54)
      .fromTo(rastros[1], { drawSVG: "0% 0%" }, { drawSVG: "0% 100%", duration: 0.36, ease: "power1.out" }, 0.54)
      .to(rastros[1], { drawSVG: "100% 100%", duration: 0.1 }, 0.9);
    (q(".awi .dizer > p:not(.blk-frase), .awi .dizer > a") as HTMLElement[]).forEach((e, i) => chegada.fromTo(e, { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: 0.16, ease: "power2.out", immediateRender: true }, 0.74 + i * 0.05));
    // A asa bate no tempo dela, não no da rolagem: se a pessoa parar no meio, a coruja fica pairando. Só para com a asa em repouso.
    let voando = false;
    const bater = gsap.timeline({ paused: true, repeat: -1, onRepeat: () => { if (!voando) bater.pause(0); } })
      .to(".asa", { attr: { d: CORUJA.alto }, duration: 0.2, ease: "sine.inOut" })
      .to(".asa", { attr: { d: CORUJA.asa }, duration: 0.16, ease: "sine.in" });
    chegada.eventCallback("onUpdate", () => { const p = chegada.progress(); voando = p > 0.01 && p < 0.86; if (voando) bater.play(); });
    const acenar = () => { bater.play(); };
    um(".awi-nome").addEventListener("pointerenter", acenar);
    limpar.push(() => raiz.querySelector(".awi-nome")?.removeEventListener("pointerenter", acenar));
    if (grande) chegada.from(".awi .vitrine", { y: () => window.innerHeight * 0.24, rotationX: 32, scale: 0.92, transformPerspective: 1500, transformOrigin: "50% 100%", duration: 0.85, ease: "power2.out" }, 0.15);
    SplitText.create(".awi-letras", { type: "chars", mask: "chars", aria: "none", autoSplit: true, onSplit: (s) => gsap.fromTo(s.chars, { yPercent: 115 }, { yPercent: 0, ease: "power2.out", stagger: 0.12, scrollTrigger: { trigger: ".awi", start: "top 24%", end: "top 5%", scrub: 0.9 } }) });
    limpar.push(() => { delete raiz.querySelector<HTMLElement>(".palco")?.dataset.modo; });
    // Lugar de cada cliente quando a lista é ordenada por vencimento.
    const porVencimento = [5, 1, 2, 6, 0, 4, 3];
    const equipe = gsap.timeline({ paused: true })
      .fromTo(".cur-a", { opacity: 0, x: -160, y: 120 }, { opacity: 1, x: 0, y: 0, duration: 0.8, ease: "power3.out" }, 0.7)
      .fromTo(".cur-b", { opacity: 0, x: 180, y: 90 }, { opacity: 1, x: 0, y: 0, duration: 0.8, ease: "power3.out" }, 1)
      .to(".vence", { scale: 1.15, duration: 0.18, repeat: 1, yoyo: true }, 1.5)
      .fromTo(".vence", { color: "#6a6788" }, { color: "#4b3fd8", duration: 0.2 }, 1.6)
      .fromTo(".fila", { yPercent: 0 }, { yPercent: (i: number) => (porVencimento[i] - i) * 100, duration: 0.8, ease: "power3.inOut" }, 1.75)
      .fromTo(".recado", { opacity: 0, scale: 0.7, transformOrigin: "0% 0%" }, { opacity: 1, scale: 1, duration: 0.35, ease: "back.out(2)" }, 2.5);
    const ia = gsap.timeline({ paused: true })
      .fromTo(".ia", { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" }, 0.5)
      .fromTo(".ia-pede", { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.9, ease: "steps(30)" }, 0.9)
      .fromTo(".ia li", { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.35, stagger: 0.35, ease: "power2.out" }, 1.95)
      .fromTo(".ia li path", { drawSVG: "0%" }, { drawSVG: "100%", duration: 0.25, stagger: 0.35 }, 2.1)
      .fromTo(".fila", { opacity: 0.18 }, { opacity: 1, duration: 0.3, stagger: 0.1 }, 3);
    // [a partir de que ponto, largura, momento]: um trecho inteiro por aba
    type Momento = "rascunho" | "pronta" | "legado" | "nova" | "defeito" | "conserto" | "ia";
    const passos: [number, Largura, Momento][] = [[0, "mesa", "rascunho"], [0.28, "mesa", "pronta"], [0.54, "tablet", "pronta"], [0.77, "celular", "pronta"], [1.03, "mesa", "legado"], [1.62, "mesa", "nova"], [2.03, "celular", "defeito"], [2.5, "celular", "conserto"], [3.03, "mesa", "ia"]];
    // Planejar: cada bilhete é uma pergunta que a tela pronta responde.
    const plano = gsap.timeline({ scrollTrigger: { trigger: grande ? ".awi" : ".palco", start: grande ? "top 40%" : "top 72%", end: "max", toggleActions: "play none none none" } });
    // O rascunho se monta caixa por caixa antes dos bilhetes. É um recorte, e não opacidade, porque o Flip da troca de largura também mexe nela.
    plano.fromTo(".tela .t", { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.4, stagger: 0.08, ease: "power2.out" }, 0);
    const depois = 0.7;
    (q(".bilhetes p") as HTMLElement[]).forEach((b, i) => plano
      .to(".lapis", { left: () => b.offsetLeft + b.offsetWidth - 8, top: () => b.offsetTop + b.offsetHeight - 40, duration: 0.45, ease: "power2.inOut" }, depois + i * 0.75)
      .from(b, { opacity: 0, scale: 0.6, rotation: 8, duration: 0.35, ease: "back.out(2)" }, depois + i * 0.75 + 0.35)
      .to(".lapis", { rotation: 12, duration: 0.09, repeat: 3, yoyo: true, ease: "none" }, depois + i * 0.75 + 0.4));
    let passo = -1;
    const palco = um(".palco");
    const aplicar = (t: number) => {
      // A divisória de antes e depois acompanha a rolagem.
      if (t > 0.9 && t < 2) gsap.to(palco, { "--corte": gsap.utils.clamp(0, 100, ((t - 1.2) / 0.4) * 100), duration: 0.35, ease: "power2.out", overwrite: true });
      const i = passos.reduce((a, x, k) => (t >= x[0] ? k : a), 0);
      if (i === passo) return;
      passo = i;
      const [, larg, momento] = passos[i];
      trocarTela(raiz, larg, avisar);
      palco.dataset.modo = momento;
      if (momento === "defeito") { pronto.pause(0); inseto.play(); }
      else if (momento === "conserto") { inseto.progress(1).pause(); pronto.play(); }
      else { pronto.pause(0); inseto.pause(0); andar.pause(); gsap.set(".inseto", { visibility: "hidden" }); }
      gsap.to(".awi .c2 > *", momento === "defeito" ? {} : { x: 0, y: 0, rotation: 0, duration: 0.5, ease: "back.out(2.2)" });
      const codigo = larg === "celular";
      if (grande) gsap.to(".codigo", { opacity: codigo ? 1 : 0, x: codigo ? 0 : 60, duration: 0.45, delay: codigo ? 0.45 : 0, ease: "power3.out", overwrite: true });
      if (momento === "nova") equipe.play(); else equipe.pause(0);
      if (momento === "ia") ia.play(); else { ia.pause(0); gsap.set(q(".fila"), { opacity: 1 }); }
    };
    if (grande) {
      const tl = gsap.timeline({ scrollTrigger: { trigger: ".awi", start: "top top", end: "+=210%", pin: true, scrub: 0.3, onUpdate: (s) => aplicar(s.progress * 4), onRefresh: (s) => aplicar(s.progress * 4) } });
      guiar(".awi", tl);
    } else {
      // No celular a tela fica presa no alto e os textos passam por baixo.
      (q(".legenda-a") as HTMLElement[]).forEach((l, i) => ScrollTrigger.create({ trigger: l, start: "top 70%", end: "bottom 70%", onUpdate: (s) => aplicar(i + s.progress * 0.99) }));
      aplicar(0);
    }

    // ---------- Blokoto: os blocos fazem o chão, o rascunho vira painel e o jogo se monta ----------
    const blocos = q(".bloco");
    gsap.from(blocos, { yPercent: -170, scale: 0.7, opacity: 0, ease: "power2.in", stagger: (i) => (blocos[i].offsetTop ? 0 : 0.5) + Math.random() * 0.7, scrollTrigger: { trigger: ".chao", start: "top 98%", end: "bottom 62%", scrub: 0.4 } });
    /** A pessoinha sobe, pisca e cresce até a cabeça dela virar o quadro: dentro dela já está a próxima imagem. */
    const lugar = (s: number, y: number) => `translate(${735 - 12 * s} ${y - 8.5 * s}) scale(${s})`;
    const abrir = (tl: gsap.core.Timeline, cena: Element, em: number) => {
      const janela = cena.querySelector(".janela"), corpo = cena.querySelectorAll(".p-move"), olhos = cena.querySelector(".p-olhos");
      gsap.set(cena.querySelector(".pessoinha"), { visibility: "visible" });
      tl.set(janela, { clipPath: `url(#${cena.querySelector("clipPath")!.id})` }, 0)
        .fromTo(corpo, { attr: { transform: lugar(20, 920) } }, { attr: { transform: lugar(20, 512) }, duration: 0.16, ease: "back.out(1.3)" }, em)
        .to(olhos, { scaleY: 0.1, transformOrigin: "50% 50%", duration: 0.03, repeat: 1, yoyo: true, ease: "none" }, em + 0.17)
        .to(corpo, { attr: { transform: lugar(200, 392) }, duration: 0.26, ease: "power2.in" }, em + 0.24)
        .to(olhos, { opacity: 0, duration: 0.08, ease: "none" }, em + 0.26)
        .set(janela, { clipPath: "none" }, em + 0.51);
      if (!cena.matches(".c-painel")) return;
      // O painel chega como rascunho, e uma varredura o troca pela tela pronta.
      tl.from(q(".esboco :is(path, rect)"), { drawSVG: "0%", duration: 0.2, stagger: 0.003, ease: "none" }, em + 0.2)
        .fromTo(".c-painel img", { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.24, ease: "none" }, em + 0.58)
        .fromTo(".varre", { left: "0%", opacity: 0 }, { left: "100%", opacity: 1, duration: 0.24, ease: "none" }, em + 0.58)
        .to(".varre", { opacity: 0, duration: 0.02 }, em + 0.82);
    };
    const cenas = q(".blk .cena");
    if (grande) {
      abrir(gsap.timeline({ scrollTrigger: { trigger: ".blk .vitrine", start: "top 80%", end: "top 24%", scrub: 0.4 } }), cenas[0], 0);
      const tl = gsap.timeline({ scrollTrigger: { trigger: ".blk", start: "top top", end: "+=210%", pin: true, scrub: 0.3, invalidateOnRefresh: true } });
      guiar(".blk", tl);
      cenas.forEach((c, i) => {
        tl.fromTo(c.querySelector("img"), { scale: 1.05 }, { scale: 1, duration: 1, ease: "none" }, i);
        if (i) abrir(tl, c, i);
      });
    } else {
      cenas.forEach((c) => abrir(gsap.timeline({ scrollTrigger: { trigger: c, start: "top 88%", end: "top 22%", scrub: 0.4 } }), c, 0));
    }

    // ---------- Saúde: cem chamados jogados viram ordem. Os mesmos cartões passam por todos os arranjos ----------
    const quadros = q(".chamados");
    const levar = (tl: gsap.core.Timeline, quadro: Element, para: (i: number) => Cartao, em: number, dur: number, espalha: number) =>
      quadro.querySelectorAll(".cartao").forEach((r, i) => {
        const c = para(i);
        tl.to(r, { x: c.x, y: c.y, rotation: c.giro, fill: c.cor, opacity: c.some ? 0 : 1, attr: { x: -c.l / 2, y: -c.a / 2, width: c.l, height: c.a }, duration: dur, ease: "power2.inOut" }, em + (((i * 37) % 100) / 100) * espalha);
      });
    const por = (quadro: Element, de: (i: number) => Cartao) => quadro.querySelectorAll(".cartao").forEach((r, i) => {
      const c = de(i);
      gsap.set(r, { x: c.x, y: c.y, rotation: c.giro, fill: c.cor, opacity: c.some ? 0 : 1, attr: { x: -c.l / 2, y: -c.a / 2, width: c.l, height: c.a } });
    });
    const conta = um(".n"), cont = { v: 0 };
    const noventa = (tl: gsap.core.Timeline, em: number) => {
      levar(tl, quadros[0], grade, em, 0.2, 0.1);
      const saem = [...quadros[0].querySelectorAll(".cartao")].slice(0, 90);
      saem.forEach((r, i) => { const c = decimo(i); tl.to(r, { y: c.y, opacity: 0, attr: { x: 0, y: 0, width: 0, height: 0 }, duration: 0.08, ease: "power1.in" }, em + 0.36 + (i / 90) * 0.26); });
      tl.fromTo(conta, { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none" }, em + 0.42)
        .fromTo(cont, { v: 0 }, { v: 90, duration: 0.3, ease: "none", onUpdate: () => { conta.textContent = `${Math.round(cont.v)}%`; } }, em + 0.36);
    };
    const rotulos = (tl: gsap.core.Timeline, quadro: Element, k: number, em: number) => {
      tl.fromTo(quadro.querySelector(`.rot-${k}`), { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none" }, em);
      if (k === 2) tl.fromTo(quadro.querySelectorAll(".visto"), { drawSVG: "0%" }, { drawSVG: "100%", duration: 0.07, stagger: 0.035, ease: "none" }, em + 0.04);
    };
    limpar.push(() => { conta.textContent = "90%"; });
    por(quadros[0], bagunca);
    gsap.set(conta, { opacity: 0 });
    // Chegam caindo, por cima do fim do Blokoto.
    gsap.from(quadros[0].querySelectorAll(".queda"), { y: grande ? -620 : -260, ease: "power2.in", stagger: { amount: 0.6, from: "random" }, scrollTrigger: { trigger: ".sau", start: "top 85%", end: grande ? "top 34%" : "top 0%", scrub: 0.4 } });
    // O brasão se monta peça por peça enquanto a seção chega, e a engrenagem acompanha a rolagem.
    const longe = [[-46, -40], [46, -40], [-46, 46], [46, 46]];
    gsap.timeline({ defaults: { ease: "power2.out" }, scrollTrigger: { trigger: ".brasao", start: "top 92%", end: grande ? "top 34%" : "top 30%", scrub: 0.5 } })
      .from(".b-escudo", { scale: 0, transformOrigin: "50% 50%", duration: 0.5 }, 0)
      .from(".b-quarto", { x: (i) => longe[i][0], y: (i) => longe[i][1], opacity: 0, duration: 0.6, stagger: 0.08 }, 0.3)
      .from(".b-coroa", { y: -70, opacity: 0, duration: 0.5 }, 0.7)
      .from(".b-talo", { drawSVG: "0%", duration: 0.5, ease: "none" }, 0.6)
      .from(".b-folha", { scale: 0, transformOrigin: (i) => ((i % 2 === 0) === i < 10 ? "100% 100%" : "0% 100%"), duration: 0.25, stagger: { each: 0.04, grid: [2, 10], axis: "x" } }, 0.7)
      .from(".b-flor", { scale: 0, rotation: -90, transformOrigin: "50% 50%", duration: 0.3 }, 1.2)
      .from(".b-faixa", { scaleX: 0, transformOrigin: "50% 50%", duration: 0.4 }, 1)
      .from(".b-ponta", { opacity: 0, duration: 0.15 }, 1.35);
    gsap.to(".b-roda", { rotation: 360, svgOrigin: "121 129", ease: "none", scrollTrigger: { trigger: ".sau", start: "top bottom", end: "bottom top", scrub: 0.5 } });
    // Tudo acontece no mesmo quadro: os cem cartões viram dez, depois fichas de processo e, por fim, o calendário.
    // No computador a seção inteira prende; no celular, só o quadro com as abas.
    const ordem = gsap.timeline({ scrollTrigger: { trigger: grande ? ".sau" : ".sau .vitrine", start: grande ? "top top" : "center 54%", end: "+=170%", pin: true, scrub: 0.4 } });
    guiar(".sau", ordem);
    noventa(ordem, 0.06);
    ordem.to(conta, { opacity: 0, duration: 0.12, ease: "none" }, 1);
    levar(ordem, quadros[0], processos, 1.02, 0.34, 0.14);
    rotulos(ordem, quadros[0], 1, 1.46);
    ordem.to(quadros[0].querySelector(".rot-1"), { opacity: 0, duration: 0.1, ease: "none" }, 2);
    levar(ordem, quadros[0], calendario, 2.02, 0.32, 0.14);
    rotulos(ordem, quadros[0], 2, 2.44);

    // ---------- projetos: trecho horizontal no desktop, pilha no celular ----------
    const trilho = um(".trilho"), sobra = () => trilho.scrollWidth - window.innerWidth;
    const anda = grande ? gsap.to(trilho, { x: () => -sobra(), ease: "none", scrollTrigger: { trigger: ".pro", start: "top top", end: () => `+=${sobra()}`, pin: true, scrub: 0.4, invalidateOnRefresh: true } }) : undefined;
    const entra = (arte: string) => ({ trigger: arte, containerAnimation: anda, start: grande ? "left 88%" : "top 72%", toggleActions: "play none none none" });
    gsap.timeline({ scrollTrigger: entra(".arte-conversa") })
      .from(".fala", { y: 26, scale: 0.9, opacity: 0, transformOrigin: (i) => (i % 2 ? "0% 100%" : "100% 100%"), duration: 0.45, stagger: 0.55, ease: "back.out(1.5)" })
      .from(".regra", { opacity: 0, y: 12, duration: 0.4 }, 1.2);
    gsap.from(".px", { x: "random(-90, 90)", y: "random(-90, 90)", opacity: 0, duration: 1.1, ease: "power3.out", stagger: { amount: 0.5, from: "random" }, scrollTrigger: entra(".arte-invasor") });
    gsap.timeline({ scrollTrigger: entra(".arte-site") })
      .from(".a-site .rascunho > *", { drawSVG: "0%", duration: 0.7, stagger: 0.12, ease: "power2.inOut" })
      .fromTo(".a-site .real", { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.1, ease: "power3.inOut" }, "-=0.2");
    gsap.timeline({ scrollTrigger: entra(".arte-predio") })
      .from(".a-predio li", { x: 40, opacity: 0, duration: 0.45, stagger: 0.35, ease: "power3.out" })
      .from(".acesa", { fill: "#274c3b", duration: 0.3, stagger: 0.35 }, 0.25);
    gsap.timeline({ scrollTrigger: entra(".arte-lista") })
      .from(".a-lista label", { y: 34, opacity: 0, duration: 0.5, stagger: 0.12, ease: "power3.out" });

    // Quem navega pelo teclado precisa que o trilho leve até o item em foco.
    const aoFocar = (e: FocusEvent) => {
      const alvo = (e.target as HTMLElement).closest<HTMLElement>(".projeto");
      if (!alvo || !anda || !(e.target as HTMLElement).matches(":focus-visible")) return;
      const st = anda.scrollTrigger!;
      um(".pro").scrollLeft = 0;
      const x = gsap.utils.clamp(0, sobra(), alvo.offsetLeft - (window.innerWidth - alvo.offsetWidth) / 2);
      st.scroll(st.start + (x / sobra()) * (st.end - st.start));
    };
    raiz.addEventListener("focusin", aoFocar);

    // ---------- habilidades: cada nome abre ao chegar ----------
    (q(".hab li") as HTMLElement[]).forEach((li) => {
      gsap.fromTo(li.querySelector(".tec"), { fontVariationSettings: eixo(75, 300) }, { fontVariationSettings: eixo(112, 520), ease: "none", scrollTrigger: { trigger: li, start: "top 96%", end: "top 58%", scrub: 0.4 } });
      gsap.from(li.querySelector(".onde"), { opacity: 0, x: 24, duration: 0.6, ease: "power3.out", scrollTrigger: { trigger: li, start: "top 82%" } });
    });

    // ---------- contato: o cursor abre a palavra e vira a marca ----------
    gsap.timeline({ scrollTrigger: { trigger: ".con", start: "top 55%" } })
      .fromTo(".con .estica", { fontVariationSettings: eixo(75, 300) }, { fontVariationSettings: eixo(118), duration: 1.2, ease: "power3.inOut" })
      .from(".selo path", { morphSVG: "M2 2L2 25L8.5 19L13 29L17.5 27L13 17.500L22 17Z", duration: 1.1, ease: "power3.inOut" }, 0.7);

    return () => {
      raiz.removeEventListener("focusin", aoFocar);
      raiz.classList.remove("viva", "viva-grande");
      limpar.splice(0).forEach((f) => f());
    };
  });

  mm.add("(prefers-reduced-motion: reduce)", () => {
    const desfazer = [montarAbertura(raiz, false), montarRetrato(raiz, false)];
    return () => desfazer.forEach((f) => f());
  });

  let vivo = true;
  document.fonts.ready.then(() => { if (vivo) { ScrollTrigger.sort(); ScrollTrigger.refresh(); } });
  return () => { vivo = false; mm.revert(); };
}
