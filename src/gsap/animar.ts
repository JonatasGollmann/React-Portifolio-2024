import { montarAbertura } from "./abertura";
import { montarRetrato } from "./vestir";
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

    // ---------- Blokoto: os blocos fazem o chão, o rascunho vira painel e o jogo se monta ----------
    const blocos = q(".bloco");
    gsap.from(blocos, { yPercent: -170, scale: 0.7, opacity: 0, ease: "power2.in", stagger: (i) => (blocos[i].offsetTop ? 0 : 0.5) + Math.random() * 0.7, scrollTrigger: { trigger: ".chao", start: "top 98%", end: "bottom 62%", scrub: 0.4 } });
    SplitText.create(".blk-frase", { type: "words", aria: "none", autoSplit: true, onSplit: (s) => gsap.fromTo(s.words, { opacity: 0.25 }, { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: ".blk", start: "top 62%", end: "top 8%", scrub: 0.4 } }) });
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
    const cenas = q(".cena");
    if (grande) {
      // Cada aba vale um trecho igual da rolagem, e a barra dela enche do começo ao fim: sempre há algo andando.
      const abas = q(".abas button") as HTMLElement[], legendas = q(".cena figcaption");
      abrir(gsap.timeline({ scrollTrigger: { trigger: ".vitrine", start: "top 80%", end: "top 24%", scrub: 0.4 } }), cenas[0], 0);
      const marcar = (n: number) => abas.forEach((a, i) => { if (i === n) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); });
      const tl = gsap.timeline({
        scrollTrigger: { trigger: ".blk", start: "top top", end: "+=300%", pin: true, scrub: 0.3, invalidateOnRefresh: true },
        onUpdate: () => marcar(Math.min(cenas.length - 1, Math.floor(tl.time() + 0.001))),
      });
      cenas.forEach((c, i) => {
        tl.fromTo(abas[i].querySelector("b"), { scaleX: 0 }, { scaleX: 1, duration: 1, ease: "none" }, i);
        tl.fromTo(c.querySelector("img"), { scale: 1.05 }, { scale: 1, duration: 1, ease: "none" }, i);
        if (!i) return;
        abrir(tl, c, i);
        tl.to(legendas[i - 1], { opacity: 0, y: -14, duration: 0.1, ease: "power1.in" }, i).fromTo(legendas[i], { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.16, ease: "power2.out" }, i + 0.1);
      });
      marcar(0);
      const ir = abas.map((_, i) => () => {
        const { start, end } = tl.scrollTrigger!;
        gsap.to(window, { scrollTo: { y: start + ((end - start) * (i + 0.8)) / cenas.length, autoKill: true }, duration: 0.9, ease: "power2.inOut" });
      });
      abas.forEach((a, i) => a.addEventListener("click", ir[i]));
      limpar.push(() => abas.forEach((a, i) => { a.removeEventListener("click", ir[i]); a.removeAttribute("aria-current"); }));
    } else {
      cenas.forEach((c) => abrir(gsap.timeline({ scrollTrigger: { trigger: c, start: "top 88%", end: "top 22%", scrub: 0.4 } }), c, 0));
    }

    // ---------- Saúde: a faixa encolhe para um décimo e a conta é o espaço que ela liberou ----------
    const conta = um(".n"), cont = { v: 0 };
    const escrever = () => { conta.textContent = String(Math.round(cont.v)); };
    gsap.timeline({ scrollTrigger: { trigger: ".sau", start: "top top", end: "+=170%", pin: true, scrub: 0.5 } })
      .fromTo(".faixa", { clipPath: "inset(0% 0% 0% 0%)" }, { clipPath: "inset(0% 90% 0% 0%)", duration: 1.6, ease: "power1.inOut" }, 0.15)
      .fromTo(".faixa p", { opacity: 1 }, { opacity: 0, duration: 0.5, ease: "none" }, 0.95)
      .to(cont, { v: 90, duration: 1.6, ease: "power1.inOut", onUpdate: escrever }, 0.15)
      .from(".sau-texto > div", { y: 50, opacity: 0, duration: 0.4, stagger: 0.12, ease: "power2.out" }, 1.45)
      .to({}, { duration: 0.5 });
    escrever();
    limpar.push(() => { conta.textContent = "90"; });

    // ---------- Awise: a mesma interface em três larguras, um defeito e o conserto ----------
    const itensA = q(".awi .pontos li") as HTMLElement[];
    const passos: [number, Largura, boolean, number][] = [[0, "mesa", false, 0], [0.2, "tablet", false, 0], [0.42, "celular", true, 0], [0.62, "celular", false, 1], [0.8, "mesa", false, 2]];
    let passo = -1;
    const aplicar = (p: number) => {
      const i = passos.reduce((a, x, k) => (p >= x[0] ? k : a), 0);
      if (i === passo) return;
      passo = i;
      const [, larg, defeito, item] = passos[i];
      trocarTela(raiz, larg, avisar);
      gsap.to(".awi .c2 > *", defeito ? { x: 26, y: 15, rotation: 5, duration: 0.5, delay: 0.5, overwrite: true } : { x: 0, y: 0, rotation: 0, duration: 0.6, ease: "back.out(2.2)", overwrite: true });
      if (grande) gsap.to(itensA, { opacity: (k) => (k === item ? 1 : 0.55), duration: 0.3, overwrite: true });
    };
    ScrollTrigger.create(grande
      ? { trigger: ".awi", start: "top top", end: "+=220%", pin: true, onUpdate: (s) => aplicar(s.progress), onRefresh: (s) => aplicar(s.progress) }
      : { trigger: ".oficina", start: "top 60%", end: "bottom 30%", onUpdate: (s) => aplicar(s.progress) });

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
  document.fonts.ready.then(() => { if (vivo) ScrollTrigger.refresh(); });
  return () => { vivo = false; mm.revert(); };
}
