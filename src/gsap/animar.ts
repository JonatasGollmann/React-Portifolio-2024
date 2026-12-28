import { Draggable, Flip, gsap, MOVE, ScrollTrigger, SplitText } from "./plugins";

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

    // ---------- abertura: o cursor puxa a alça e o nome abre ----------
    const nome = q(".abre .estica");
    const abre = gsap.timeline({ defaults: { ease: "power3.inOut" } });
    abre
      .fromTo(nome, { fontVariationSettings: eixo(75, 300) }, { fontVariationSettings: eixo(125), duration: 1.5 }, 0.35)
      .from(".abre .selecao > i", { scale: 0, duration: 0.3, stagger: 0.05, ease: "back.out(2)" }, 0.1)
      .from(".abre .cursor", { x: 140, y: 120, opacity: 0, duration: 0.5, ease: "power3.out" }, 0)
      .to(".abre .cursor", { x: 46, y: 34, duration: 0.6 }, 1.95)
      .from(".janela", { yPercent: 30, opacity: 0, duration: 0.9, stagger: 0.1, ease: "power3.out" }, 0.7)
      .from(".janela .rascunho :is(path, rect, circle)", { drawSVG: "0%", duration: 0.8, stagger: { amount: 0.6 } }, 0.9)
      .fromTo(".janela .rascunho ~ .real", { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1, stagger: 0.18 }, 2);
    gsap.utils.toArray<HTMLElement>(q(".janela .real")).forEach((el, i) =>
      gsap.to(el.parentElement!, { y: () => -window.innerHeight * [0.1, 0.26, 0.18][i], ease: "none", scrollTrigger: { trigger: ".abre", start: "top top", end: "bottom top", scrub: 0.5 } }));

    const puxador = um(".puxador"), palavra = um(".abre .selecao .estica");
    let inicial = 0;
    const [arrasto] = Draggable.create(document.createElement("div"), {
      trigger: puxador, type: "x", cursor: "ew-resize", activeCursor: "ew-resize",
      onPress() { abre.progress(1); inicial = palavra.offsetWidth; },
      onDrag() {
        // Procura a largura de letra que deixa a alça embaixo do ponteiro.
        const alvo = inicial + this.x - this.startX;
        let menor = 75, maior = 125;
        for (let i = 0; i < 7; i++) {
          const meio = (menor + maior) / 2;
          palavra.style.fontVariationSettings = eixo(meio);
          if (palavra.offsetWidth > alvo) maior = meio; else menor = meio;
        }
      },
    });

    // ---------- sobre: a frase se preenche no ritmo da leitura ----------
    SplitText.create(".frase", { type: "words", aria: "none", autoSplit: true, onSplit: (s) => gsap.fromTo(s.words, { opacity: 0.22 }, { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: ".frase", start: "top 78%", end: "bottom 42%", scrub: 0.4 } }) });
    gsap.from(".corrido", { y: 40, opacity: 0, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: ".corrido", start: "top 88%" } });

    // ---------- Blokoto: rascunho, painel pronto e o jogo que ele cuida ----------
    const tracos = q(".blk .rascunho :is(path, rect)");
    const realce = (tl: gsap.core.Timeline, itens: HTMLElement[], i: number, quando: number) => {
      tl.to(itens[i], { opacity: 1, duration: 0.25 }, quando);
      if (i) tl.to(itens[i - 1], { opacity: 0.55, duration: 0.25 }, quando);
    };
    gsap.from(tracos, { drawSVG: "0%", stagger: 0.04, ease: "none", scrollTrigger: { trigger: ".blk .mosaico", start: "top 85%", end: grande ? "top 15%" : "top 35%", scrub: 0.4 } });
    const revela = (tl: gsap.core.Timeline, em: number) => tl
      .fromTo(".painel .real", { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1, ease: "none" }, em)
      .fromTo(".varre", { left: "0%", opacity: 1 }, { left: "100%", duration: 1, ease: "none" }, em)
      .to(".varre", { opacity: 0, duration: 0.05 }, em + 1);
    if (grande) {
      const itens = q(".blk .pontos li") as HTMLElement[];
      gsap.set(itens, { opacity: 0.55 });
      const tl = gsap.timeline({ scrollTrigger: { trigger: ".blk", start: "top top", end: "+=230%", pin: true, scrub: 0.5, invalidateOnRefresh: true } });
      realce(tl, itens, 0, 0);
      revela(tl, 0.1);
      tl.fromTo(".painel", { scale: () => um(".mosaico").offsetWidth / um(".painel").offsetWidth }, { scale: 1, duration: 1.1, ease: "power2.inOut" }, 1.5);
      tl.from(".jogo", { x: (i) => [260, -60, 260][i], y: (i) => [-60, 240, 240][i], opacity: 0, duration: 1, stagger: 0.12, ease: "power2.out" }, 1.7);
      realce(tl, itens, 1, 1.8);
      realce(tl, itens, 2, 2.6);
      tl.to({}, { duration: 0.6 });
    } else {
      revela(gsap.timeline({ scrollTrigger: { trigger: ".painel", start: "top 60%", end: "top 15%", scrub: 0.5 } }), 0);
      gsap.from(".jogo", { y: 60, opacity: 0, stagger: 0.12, duration: 0.7, ease: "power3.out", scrollTrigger: { trigger: ".jogo", start: "top 88%" } });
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
      .from(".acesa", { fill: "#5d3346", duration: 0.3, stagger: 0.35 }, 0.25);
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
      .from(".con .selecao > i", { scale: 0, duration: 0.3, stagger: 0.05 }, 0)
      .from(".selo path", { morphSVG: "M2 2L2 25L8.5 19L13 29L17.5 27L13 17.500L22 17Z", duration: 1.1, ease: "power3.inOut" }, 0.7);

    return () => {
      raiz.removeEventListener("focusin", aoFocar);
      arrasto.kill();
      raiz.classList.remove("viva", "viva-grande");
      limpar.splice(0).forEach((f) => f());
    };
  });

  let vivo = true;
  document.fonts.ready.then(() => { if (vivo) ScrollTrigger.refresh(); });
  return () => { vivo = false; mm.revert(); };
}
