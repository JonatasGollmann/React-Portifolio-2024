import { montarAbertura } from "./abertura";
import { montarAzulejos } from "./azulejos";
import { bagunca, calendario, decimo, grade, processos, type Cartao } from "./arranjos";
import { montarRetrato } from "./vestir";
import { cargaSaindo } from "../shared/carga";
import { CORUJA } from "../shared/coruja";
import { Flip, gsap, MOVE, ScrollTrigger, SplitText } from "./plugins";

/*
 * O CSS sozinho já mostra a página pronta. Tudo aqui parte de um estado inicial
 * e chega nesse mesmo resultado, então sem animação nada fica escondido.
 */
export type Largura = "mesa" | "celular";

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

    // No celular o menu sai da frente ao descer e volta ao subir.
    if (!grande) {
      const topo = um(".topo");
      ScrollTrigger.create({ start: 0, end: "max", onUpdate: (s) => topo.classList.toggle("recolhe", s.direction > 0 && s.scroll() > 120) });
      limpar.push(() => topo.classList.remove("recolhe"));
    }

    // ---------- abertura: ao rolar, o nome e a estampa se separam ----------
    limpar.push(montarAbertura(raiz, true));
    const saida = { trigger: ".abre", start: "top top", end: "bottom top", scrub: 0.4 };
    gsap.to(".abre h1", { yPercent: -24, ease: "none", scrollTrigger: saida });
    gsap.to(".abre .malha", { y: () => window.innerHeight * 0.16, ease: "none", scrollTrigger: saida });

    // ---------- sobre: a estampa se desfaz, o capacete se monta e a frase se preenche no ritmo da leitura ----------
    gsap.to(".emenda svg", { scale: 0, ease: "power2.in", stagger: (i) => (i < (grande ? 12 : 6) ? 0.45 : 0) + Math.random() * 0.6, scrollTrigger: { trigger: ".sobre", start: "top 88%", end: "top 12%", scrub: 0.4 } });
    limpar.push(montarRetrato(raiz, true));
    // No celular o avatar sai de trás da estampa e sobe mais rápido que o texto.
    if (!grande) gsap.fromTo(".retrato svg", { y: 60 }, { y: -14, ease: "none", scrollTrigger: { trigger: ".sobre", start: "top 90%", end: "top 10%", scrub: 0.4 } });
    SplitText.create(".frase", { type: "words", aria: "none", autoSplit: true, onSplit: (s) => gsap.fromTo(s.words, { opacity: 0.22 }, { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: ".frase", start: "top 80%", end: "bottom 56%", scrub: 0.4 } }) });
    gsap.from(".corrido", { y: 40, opacity: 0, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: ".corrido", start: "top 88%" } });
    gsap.from(".agora div", { y: 24, opacity: 0, duration: 0.6, ease: "power3.out", stagger: 0.1, scrollTrigger: { trigger: ".agora", start: "top 92%" } });

    // ---------- experiências: o que as três têm em comum ----------
    q(".blk-frase").forEach((f) => SplitText.create(f, { type: "words", aria: "none", autoSplit: true, onSplit: (s) => gsap.fromTo(s.words, { opacity: 0.25 }, { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: f.closest("section"), start: "top 62%", end: "top 8%", scrub: 0.4 } }) }));
    /** A seção inteira prende. Quando ela é mais alta que a tela, como em celulares pequenos, prende ao mostrar o fim, onde estão as abas. */
    const prender = (secao: string) => ({ trigger: secao, start: () => (um(secao).offsetHeight > window.innerHeight + 1 ? "bottom bottom" : "top top") });
    /**
     * Abas de uma seção fixada. A rolagem só escolhe a aba e enche a barra; o conteúdo de cada uma roda no próprio tempo,
     * então o trecho preso pode ser curto e ninguém para no meio de uma troca. Na linha do tempo devolvida, a aba i vai de i a i + 1.
     */
    const guiar = (secao: string, gatilho: ScrollTrigger.Vars, aoRolar?: (t: number) => void) => {
      const abas = q(`${secao} .abas button`) as HTMLElement[], legendas = q(`${secao} .cena :is(figcaption, dt, dd)`), n = abas.length, por = legendas.length / n;
      const marcar = (k: number) => abas.forEach((a, i) => { if (i === k) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); });
      const tl = gsap.timeline({ paused: true });
      let aba: number | undefined;
      const seguir = (s: ScrollTrigger) => {
        aoRolar?.(s.progress * n);
        const k = s.progress > 0 ? Math.min(n - 1, Math.floor(s.progress * n)) : -1;
        if (k === aba) return;
        aba = k;
        marcar(Math.max(0, k));
        const time = k < 0 ? 0.001 : k + 0.95;
        gsap.to(tl, { time, duration: gsap.utils.clamp(0.5, 1.6, Math.abs(time - tl.time()) * 1.15), ease: "none", overwrite: true });
      };
      const barras = gsap.timeline({ defaults: { ease: "none", duration: 1 }, scrollTrigger: { ...gatilho, pin: true, scrub: 0.2, onUpdate: seguir, onRefresh: seguir } });
      abas.forEach((a, i) => {
        barras.fromTo(a.querySelector("b"), { scaleX: 0 }, { scaleX: 1 }, i);
        if (i) tl.to(legendas.slice((i - 1) * por, i * por), { opacity: 0, y: -14, duration: 0.1, ease: "power1.in" }, i).fromTo(legendas.slice(i * por, (i + 1) * por), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.16, ease: "power2.out" }, i + 0.1);
      });
      tl.set({}, {}, n);
      const ir = abas.map((_, i) => () => {
        const { start, end } = barras.scrollTrigger!;
        gsap.to(window, { scrollTo: { y: start + ((end - start) * (i + 0.6)) / n, autoKill: true }, duration: 0.6, ease: "power2.inOut" });
      });
      abas.forEach((a, i) => a.addEventListener("click", ir[i]));
      limpar.push(() => { gsap.killTweensOf(tl); abas.forEach((a, i) => { a.removeEventListener("click", ir[i]); a.removeAttribute("aria-current"); }); });
      return tl;
    };

    // ---------- Awise: a interface nasce do rascunho, aposenta a versão antiga e mostra a IA no trabalho ----------
    // A chegada: a coruja cruza a seção batendo a asa, sai pela direita e volta pela esquerda para pousar ao lado do nome.
    // São dois voos sempre para a direita, então ela nunca precisa virar à vista de todos. Os pontos partem do lugar do pouso.
    const voo = (pontos: number[][]) => () => {
      const p = pontos.map(([x, y]) => `${Math.round(x * window.innerWidth)},${Math.round(y * window.innerHeight * (y < 0 && !grande ? 0.4 : 1))}`);
      return `M${p[0]} C${p.slice(1).join(" ")}`;
    };
    const ida = voo([[-0.2, -0.03], [0.2, -0.07], [0.7, -0.1], [1.12, -0.11]]);
    const volta = voo([[-0.17, 0.07], [-0.11, 0.035], [-0.05, 0.008], [0, 0]]);
    const rastros = q(".rastro path") as unknown as SVGPathElement[], passaro = um<SVGSVGElement>(".passaro");
    /** Leva os rastros ao lugar do pouso. Confere a cada passo, porque no celular a seção muda de altura com a barra do navegador. */
    const alinhar = () => {
      const s = um(".awi").getBoundingClientRect(), n = um(".awi-nome").getBoundingClientRect(), larg = parseFloat(getComputedStyle(passaro).width);
      rastros.forEach((r) => r.setAttribute("transform", `translate(${n.left - s.left + larg / 2} ${n.top - s.top + n.height / 2})`));
    };
    const tracar = () => { rastros.forEach((r, i) => r.setAttribute("d", [ida, volta][i]())); alinhar(); };
    tracar();
    ScrollTrigger.addEventListener("refreshInit", tracar);
    limpar.push(() => { ScrollTrigger.removeEventListener("refreshInit", tracar); rastros.forEach((r) => r.removeAttribute("d")); });
    const porte = grande ? 2.3 : 1.7;
    const chegada = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: ".awi", start: "top 88%", end: "top 5%", scrub: 0.5, invalidateOnRefresh: true } })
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
    chegada.eventCallback("onUpdate", () => { const p = chegada.progress(); voando = p > 0.01 && p < 0.86; if (voando) bater.play(); alinhar(); });
    const acenar = () => { bater.play(); };
    um(".awi-nome").addEventListener("pointerenter", acenar);
    limpar.push(() => raiz.querySelector(".awi-nome")?.removeEventListener("pointerenter", acenar));
    chegada.from(".awi .vitrine", { y: () => window.innerHeight * (grande ? 0.24 : 0.12), rotationX: 32, scale: 0.92, transformPerspective: 1500, transformOrigin: "50% 100%", duration: 0.85, ease: "power2.out" }, 0.15);
    SplitText.create(".awi-letras", { type: "chars", mask: "chars", aria: "none", autoSplit: true, onSplit: (s) => gsap.fromTo(s.chars, { yPercent: 115 }, { yPercent: 0, ease: "power2.out", stagger: 0.12, scrollTrigger: { trigger: ".awi", start: "top 24%", end: "top 5%", scrub: 0.9 } }) });
    limpar.push(() => { delete raiz.querySelector<HTMLElement>(".palco")?.dataset.modo; });
    // Lugar de cada cliente quando a lista é ordenada por data.
    const porData = [5, 1, 2, 6, 0, 4, 3];
    const equipe = gsap.timeline({ paused: true })
      .fromTo(".cur-a", { opacity: 0, x: -160, y: 120 }, { opacity: 1, x: 0, y: 0, duration: 0.8, ease: "power3.out" }, 0.7)
      .fromTo(".cur-b", { opacity: 0, x: 180, y: 90 }, { opacity: 1, x: 0, y: 0, duration: 0.8, ease: "power3.out" }, 1)
      .to(".ordena", { scale: 1.15, duration: 0.18, repeat: 1, yoyo: true }, 1.5)
      .fromTo(".ordena", { color: "#6a6788" }, { color: "#4b3fd8", duration: 0.2 }, 1.6)
      .fromTo(".fila", { yPercent: 0 }, { yPercent: (i: number) => (porData[i] - i) * 100, duration: 0.8, ease: "power3.inOut" }, 1.75)
      .fromTo(".recado", { opacity: 0, scale: 0.7, transformOrigin: "0% 0%" }, { opacity: 1, scale: 1, duration: 0.35, ease: "back.out(2)" }, 2.5);
    // IA: cada pedido é digitado e o resultado dele aparece. No celular só cabe um por vez, então o seguinte toma o lugar.
    const ia = gsap.timeline({ paused: true }).fromTo(".ia", { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" }, 0.2);
    (q(".ia-passo") as HTMLElement[]).forEach((p, i, todos) => {
      const em = 0.45 + i * (grande ? 1 : 2.2);
      if (!grande && i) ia.to(todos[i - 1], { opacity: 0, x: -30, duration: 0.25, ease: "power2.in" }, em - 0.25);
      ia.fromTo(p, { opacity: 0, x: grande ? 0 : 30, y: grande ? 24 : 0 }, { opacity: 1, x: 0, y: 0, duration: 0.4, ease: "power3.out" }, em)
        .fromTo(p.querySelector(".ia-pede"), { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.55, ease: "steps(22)" }, em + 0.2)
        .fromTo(p.querySelectorAll(".ia-item"), { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.25, stagger: 0.09, ease: "power2.out" }, em + 0.8);
      const barras = p.querySelectorAll(".ia-barra");
      if (barras.length) ia.fromTo(barras, { scaleX: 0 }, { scaleX: 1, transformOrigin: "0% 50%", duration: (k) => (k ? 0.3 : 1.1), ease: "none" }, em + 1);
    });
    // [a partir de que ponto, largura, momento]: um trecho inteiro por aba
    type Momento = "rascunho" | "pronta" | "legado" | "nova" | "ia";
    const passos: [number, Largura, Momento][] = [[0, "mesa", "rascunho"], [0.25, "mesa", "pronta"], [0.68, "celular", "pronta"], [1.03, "mesa", "legado"], [1.5, "mesa", "nova"], [2.03, "mesa", "ia"]];
    // Planejar: cada bilhete é uma pergunta que a tela pronta responde.
    const plano = gsap.timeline({ scrollTrigger: { trigger: grande ? ".awi" : ".palco", start: grande ? "top 40%" : "top 80%", end: "max", toggleActions: "play none none none" } });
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
      if (t > 0.9 && t < 2) gsap.to(palco, { "--corte": gsap.utils.clamp(0, 100, ((t - 1.1) / 0.38) * 100), duration: 0.35, ease: "power2.out", overwrite: true });
      const i = passos.reduce((a, x, k) => (t >= x[0] ? k : a), 0);
      if (i === passo) return;
      passo = i;
      const [, larg, momento] = passos[i];
      trocarTela(raiz, larg, avisar);
      palco.dataset.modo = momento;
      if (momento === "nova") equipe.play(); else equipe.pause(0);
      if (momento === "ia") ia.play(); else ia.pause(0);
    };
    guiar(".awi", { ...prender(".awi"), end: "+=85%" }, aplicar);

    // ---------- Blokoto: os blocos fazem o chão, o rascunho vira painel e o jogo se monta ----------
    const blocos = q(".bloco");
    gsap.from(blocos, { yPercent: -170, scale: 0.7, opacity: 0, ease: "power2.in", stagger: (i) => (blocos[i].offsetTop ? 0 : 0.5) + Math.random() * 0.7, scrollTrigger: { trigger: ".chao", start: "top 98%", end: "bottom 62%", scrub: 0.4 } });
    const janelas = q(".blk .janela") as HTMLElement[];
    /** O painel chega como rascunho, e uma varredura o troca pela tela pronta. */
    const varrer = (tl: gsap.core.Timeline, em: number) => tl
      .from(q(".esboco :is(path, rect)"), { drawSVG: "0%", duration: 0.2, stagger: 0.003, ease: "none" }, em - 0.3)
      .fromTo(".c-painel img", { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.3, ease: "none" }, em)
      .fromTo(".varre", { left: "0%", opacity: 0 }, { left: "100%", opacity: 1, duration: 0.3, ease: "none" }, em)
      .to(".varre", { opacity: 0, duration: 0.02 }, em + 0.3);
    // O jogo é uma montagem: os três mundos vêm de cima e de baixo e se juntam no meio.
    gsap.timeline({ scrollTrigger: { trigger: ".blk .vitrine", start: grande ? "top 84%" : "top 92%", end: grande ? "top 20%" : "bottom bottom", scrub: 0.4 } })
      .from(".pedaco", { yPercent: (i) => (i % 2 ? 104 : -104), duration: 0.6, stagger: 0.16, ease: "power2.out" }, 0);
    const tl = guiar(".blk", { ...prender(".blk"), end: "+=65%" });
    // A próxima imagem empurra a atual para o lado, no sentido das abas. Voltando, o caminho é o contrário.
    janelas.forEach((j, i) => {
      if (!i) return;
      tl.fromTo(j, { xPercent: 101 }, { xPercent: 0, duration: 0.5, ease: "power3.inOut", immediateRender: true }, i)
        .to(janelas[i - 1], { xPercent: -32, duration: 0.5, ease: "power3.inOut" }, i);
    });
    varrer(tl, 1.55);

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
    const conta = um(".chamados .n"), cont = { v: 0 };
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
    gsap.from(quadros[0].querySelectorAll(".queda"), { y: grande ? -620 : -260, ease: "power2.in", stagger: { amount: 0.6, from: "random" }, scrollTrigger: { trigger: ".sau", start: "top 85%", end: grande ? "top 34%" : "bottom bottom", scrub: 0.4 } });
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
    const ordem = guiar(".sau", { ...prender(".sau"), end: "+=75%" });
    noventa(ordem, 0.06);
    ordem.to(conta, { opacity: 0, duration: 0.12, ease: "none" }, 1);
    levar(ordem, quadros[0], processos, 1.02, 0.34, 0.14);
    rotulos(ordem, quadros[0], 1, 1.46);
    ordem.to(quadros[0].querySelector(".rot-1"), { opacity: 0, duration: 0.1, ease: "none" }, 2);
    levar(ordem, quadros[0], calendario, 2.02, 0.32, 0.14);
    rotulos(ordem, quadros[0], 2, 2.44);

    // ---------- projetos: faixa curta. O gato do GitHub se desenha e cada prévia ganha vida uma vez ----------
    gsap.timeline({ scrollTrigger: { trigger: ".pro", start: "top 68%" } })
      .from(".gato path", { drawSVG: "0%", duration: 1, stagger: 0.15, ease: "power2.inOut" }, 0)
      .from(".perfil", { y: 40, opacity: 0, duration: 0.6, ease: "power3.out" }, 0.1)
      .from(".avatar path", { yPercent: -120, duration: 0.6, ease: "bounce.out" }, 0.45)
      .from(".linguas i", { scale: 0, duration: 0.35, stagger: 0.045, ease: "back.out(2)" }, 0.5)
      .from(".repo", { y: 50, opacity: 0, duration: 0.7, stagger: 0.12, ease: "power3.out" }, 0.3);
    const entra = (arte: string) => ({ trigger: arte, start: "top 78%" });
    gsap.from(".fala", { y: 20, scale: 0.9, opacity: 0, transformOrigin: (i) => (i ? "0% 100%" : "100% 100%"), duration: 0.45, delay: 0.5, stagger: 0.6, ease: "back.out(1.5)", scrollTrigger: entra(".arte-conversa") });
    // Na Brisa a sala esquenta, a ventilação liga aos 30 graus e tudo volta ao normal. Com o ponteiro no cartão, acontece de novo.
    const sala = { t: 0 }, numero = um(".b-numero"), mostrar = () => { numero.textContent = String(Math.round(sala.t)); gsap.set(".b-arco", { strokeDasharray: `${sala.t * 2} 200`, stroke: gsap.utils.interpolate("#f0855a", "#ff5a43", gsap.utils.clamp(0, 1, (sala.t - 24) / 7)) }); };
    const esquentar = gsap.timeline({ paused: true })
      .to(sala, { t: 32, duration: 1.3, ease: "power1.in", onUpdate: mostrar })
      .to(".b-vento", { fill: "#a9c8ff", duration: 0.2 }, 1.1)
      .to(".b-helice", { rotation: 1440, svgOrigin: "0 0", duration: 3.6, ease: "power1.inOut" }, 1.1)
      .to(sala, { t: 24, duration: 2, ease: "power1.inOut", onUpdate: mostrar }, 2)
      .to(".b-vento", { fill: "#bfa196", duration: 0.4 }, 4.3);
    const ligada = gsap.timeline({ delay: 0.5, scrollTrigger: entra(".arte-brisa"), onComplete: () => { esquentar.play(0); } })
      .to(sala, { t: 24, duration: 1.1, ease: "power3.out", onUpdate: mostrar })
      .from(".b-barra", { drawSVG: "0%", duration: 0.8, stagger: 0.12, ease: "power3.out" }, 0.1);
    mostrar();
    limpar.push(() => { numero.textContent = "24"; });

    // Na grade, a química cai em cima da física, as duas acusam o conflito e ela se muda para a vaga livre.
    const aulas = gsap.utils.toArray<SVGGElement>(".h-aula"), quimica = aulas[aulas.length - 1], batem = [aulas[5].firstElementChild, quimica.firstElementChild];
    const encaixar = gsap.timeline({ paused: true })
      .to(quimica, { x: -64, y: -42, duration: 0.5, ease: "power3.inOut" })
      .to(batem, { fill: "#c93a3f", duration: 0.12 }, 0.45)
      .to(".h-certo", { opacity: 0, duration: 0.12 }, 0.45).to(".h-erro", { opacity: 1, duration: 0.12 }, 0.45)
      .fromTo(quimica, { rotation: 0 }, { rotation: 4, transformOrigin: "50% 50%", duration: 0.07, repeat: 5, yoyo: true, ease: "none" }, 0.5)
      .to(quimica, { x: 0, y: 0, duration: 0.6, ease: "back.out(1.3)" }, 1.7)
      .to(batem, { fill: (i) => ["#5551cf", "#2c7a5d"][i], duration: 0.25 }, 1.8)
      .to(".h-erro", { opacity: 0, duration: 0.12 }, 1.9).to(".h-certo", { opacity: 1, duration: 0.2 }, 2);
    const montada = gsap.timeline({ delay: 0.5, scrollTrigger: entra(".arte-horario"), onComplete: () => { encaixar.play(0); } })
      .from(aulas, { scale: 0, transformOrigin: "50% 50%", duration: 0.4, stagger: 0.05, ease: "back.out(1.6)" })
      .from(".h-certo", { opacity: 0, duration: 0.3 });

    // Com o ponteiro no cartão, a cena acontece de novo, sem cortar a que estiver no meio.
    ([[".arte-brisa", ligada, esquentar], [".arte-horario", montada, encaixar]] as [string, gsap.core.Timeline, gsap.core.Timeline][]).forEach(([arte, chegada, cena]) => {
      const cartao = um(arte).closest<HTMLElement>(".repo")!, repetir = () => { if (chegada.progress() === 1 && !cena.isActive()) cena.play(0); };
      cartao.addEventListener("pointerenter", repetir);
      limpar.push(() => cartao.removeEventListener("pointerenter", repetir));
    });

    // ---------- no dia a dia ----------
    gsap.from(".hab li", { y: 24, opacity: 0, duration: 0.5, stagger: 0.05, ease: "power3.out", scrollTrigger: { trigger: ".hab ul", start: "top 86%" } });

    // ---------- contato: a estampa da abertura se remonta e o convite se abre por cima ----------
    const con = um(".con"), piso = montarAzulejos(con);
    gsap.from(".con .azulejo", { scale: 0, ease: "power2.out", stagger: { amount: 0.6, from: "random" }, duration: 0.4, scrollTrigger: { trigger: ".con", start: "top 96%", end: "bottom bottom", scrub: 0.4 } });
    gsap.timeline({ scrollTrigger: { trigger: ".con", start: "top 62%" } })
      .fromTo(".con .estica", { fontVariationSettings: eixo(75, 300) }, { fontVariationSettings: eixo(118), duration: 1.2, ease: "power3.inOut" })
      .from(".con-convite > *", { opacity: 0, duration: 0.5, stagger: 0.15, ease: "none" }, 0)
      .from(".fale", { y: 50, opacity: 0, duration: 0.8, ease: "power3.out" }, 0.35);
    const aponta = (e: PointerEvent) => { if (!(e.target as Element).closest(".fale")) piso.apontar(e.clientX, e.clientY); };
    const comemora = () => piso.onda();
    con.addEventListener("pointermove", aponta);
    con.addEventListener("pointerdown", aponta);
    con.addEventListener("copiou", comemora);
    limpar.push(() => { con.removeEventListener("pointermove", aponta); con.removeEventListener("pointerdown", aponta); con.removeEventListener("copiou", comemora); piso.desfazer(); });

    return () => {
      raiz.classList.remove("viva", "viva-grande");
      limpar.splice(0).forEach((f) => f());
    };
  });

  mm.add("(prefers-reduced-motion: reduce)", () => {
    const desfazer = [montarAbertura(raiz, false), montarRetrato(raiz, false)];
    return () => desfazer.forEach((f) => f());
  });

  let vivo = true;
  const medir = () => { if (vivo) { ScrollTrigger.sort(); ScrollTrigger.refresh(); } };
  document.fonts.ready.then(medir);
  // Atrás do pre-loader a largura pode ser outra; com ele fora, os trechos fixados são medidos de novo.
  cargaSaindo.then(medir);
  return () => { vivo = false; mm.revert(); };
}
