import { gsap, ScrollTrigger } from "./plugins";

// Para onde vai cada peça ao abrir: lados para fora, crista para cima, bigode para baixo.
const ABERTO = [{ x: -34, y: 6, rotation: -22 }, { x: 34, y: 6, rotation: 22 }, { x: 0, y: -46, rotation: 0 }, { x: 0, y: 48, rotation: 0 }];

/** As telas atrás digitam o código linha por linha, apagam e recomeçam. */
function digitar(caixa: HTMLElement) {
  return [...caixa.querySelectorAll(".r-codigo")].map((tela, n) => {
    const linhas = [...tela.querySelectorAll<SVGRectElement>(".r-cod")], cursor = tela.querySelector(".r-cursor");
    const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.5, paused: true, delay: n * 0.7 });
    gsap.set(linhas, { scaleX: 0, transformOrigin: "0% 50%" });
    tl.set(linhas, { scaleX: 0, opacity: 1 }).set(cursor, { opacity: 1 });
    linhas.forEach((l) => {
      const [x, y, w] = ["x", "y", "width"].map((a) => Number(l.getAttribute(a))), passo = { duration: w * 0.045, ease: `steps(${Math.round(w / 2)})` };
      tl.set(cursor, { attr: { x: x + 1, y: y - 1 } }, "+=0.18").to(l, { scaleX: 1, ...passo }).to(cursor, { attr: { x: x + w + 1 }, ...passo }, "<");
    });
    return tl.to(cursor, { opacity: 0, duration: 0.01, repeat: 5, repeatDelay: 0.4, yoyo: true }).to([...linhas, cursor], { opacity: 0, duration: 0.3 }, "+=0.4");
  });
}

/** O capacete se monta com a rolagem, abre para mostrar o rosto e volta com um clique no desenho. */
export function montarRetrato(raiz: HTMLElement, anima: boolean) {
  const caixa = raiz.querySelector<HTMLElement>(".retrato")!, desenho = caixa.querySelector("svg")!;
  const abre = [...caixa.querySelectorAll(".r-abre")], secao = raiz.querySelector<HTMLElement>(".sobre")!;
  const dentro = caixa.querySelector(".r-dentro");
  let vestido = false;

  const vestir = (sim: boolean) => {
    vestido = sim;
    gsap.to(dentro, { opacity: sim ? 1 : 0, duration: anima ? 0.3 : 0, delay: anima && sim ? 0.3 : 0, overwrite: true });
    abre.forEach((p, i) => gsap.to(p, {
      ...(sim ? { x: 0, y: 0, rotation: 0 } : ABERTO[i]), opacity: sim ? 1 : 0, transformOrigin: "50% 50%", overwrite: true,
      duration: anima ? 0.75 : 0, delay: anima ? [0, 0, 0.1, 0.16][i] : 0, ease: sim ? "power3.out" : "power3.in",
    }));
  };
  const alternar = () => vestir(!vestido);
  desenho.addEventListener("click", alternar);
  abre.forEach((p, i) => gsap.set(p, { ...ABERTO[i], opacity: 0, transformOrigin: "50% 50%" }));

  let olhar: ((e: PointerEvent) => void) | undefined, lacos: gsap.core.Timeline[] = [];
  if (anima) {
    gsap.set(abre, { x: 0, y: 0, rotation: 0, opacity: 1 });
    gsap.set(dentro, { opacity: 1 });
    vestido = true;
    const montagem = gsap.timeline({ defaults: { ease: "power2.out", duration: 1 }, scrollTrigger: { trigger: caixa, start: "top 85%", end: "center 74%", scrub: 0.6 } });
    montagem.from(caixa.querySelector(".r-interior"), { opacity: 0, duration: 0.5 }, 0.5);
    ([[-26, 22, -24], [26, 22, 24], [0, -64, 0], [0, 64, 0]] as const).forEach(([x, y, rotation], i) => montagem.from(caixa.querySelectorAll(".peca")[i], { x, y, rotation, opacity: 0, transformOrigin: "50% 50%" }, [0, 0, 0.35, 0.55][i]));
    ScrollTrigger.create({ trigger: caixa, start: "center 60%", onEnter: () => vestir(false), onLeaveBack: () => vestir(true) });

    const olhos = caixa.querySelector(".r-olhos");
    lacos = [gsap.timeline({ repeat: -1, repeatDelay: 3.4, paused: true }).to(olhos, { scaleY: 0.1, transformOrigin: "50% 50%", duration: 0.08, repeat: 1, yoyo: true }), ...digitar(caixa)];
    // Fora da tela, tudo descansa.
    ScrollTrigger.create({ trigger: secao, start: "top bottom", end: "bottom top", onToggle: ({ isActive }) => lacos.forEach((l) => l.paused(!isActive)) });

    if (window.matchMedia("(hover: hover)").matches) {
      // Os olhos seguem o ponteiro; cabeça, corpo e telas acompanham em distâncias diferentes.
      const seguir = ([[".r-olhos", 7, 5], [".r-cabeca", 5, 4], [".r-capacete > .peca > .r-abre > path", 3.6, 2.9], [".r-aceso", 3.6, 2.9], [".r-corpo", 2, 0], [".r-telas", -5, -2]] as const).map(([s, fx, fy]) => {
        const alvo = caixa.querySelectorAll(s), o = { duration: 0.8, ease: "power3" };
        return { fx, fy, x: gsap.quickTo(alvo, "x", o), y: gsap.quickTo(alvo, "y", o) };
      });
      const meio = gsap.utils.clamp(-0.5, 0.5);
      olhar = (e) => {
        const r = desenho.getBoundingClientRect(), dx = meio((e.clientX - r.left - r.width / 2) / window.innerWidth), dy = meio((e.clientY - r.top - r.height * 0.45) / window.innerHeight);
        seguir.forEach((s) => { s.x(dx * s.fx); s.y(dy * s.fy); });
      };
      secao.addEventListener("pointermove", olhar);
    }
  }

  return () => {
    desenho.removeEventListener("click", alternar);
    if (olhar) secao.removeEventListener("pointermove", olhar);
    lacos.forEach((l) => l.kill());
    gsap.set(caixa.querySelectorAll(".r-cod, .r-cursor"), { clearProps: "all" });
    gsap.killTweensOf([...abre, dentro]);
    gsap.set([...abre, dentro], { clearProps: "all" });
  };
}
