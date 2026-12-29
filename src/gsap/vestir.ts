import { LAMINAS, ULTIMA } from "./laminas";
import { gsap, ScrollTrigger } from "./plugins";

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

const giro = (i: number) => (LAMINAS[i].x < 0 ? -1 : 1) * (18 + (i % 4) * 9);
const ABERTO = { x: (i: number) => LAMINAS[i].x, y: (i: number) => LAMINAS[i].y, rotation: giro, scale: 0.5, opacity: 0 };
const FECHADO = { x: 0, y: 0, rotation: 0, scale: 1, opacity: 1 };

/** O capacete se monta com a rolagem, acende, destrava para mostrar o rosto e volta com um clique no desenho. */
export function montarRetrato(raiz: HTMLElement, anima: boolean) {
  const caixa = raiz.querySelector<HTMLElement>(".retrato")!, desenho = caixa.querySelector("svg")!;
  const abre = [...caixa.querySelectorAll(".r-abre")], secao = caixa.closest<HTMLElement>("section")!;
  const dentro = caixa.querySelector(".r-dentro"), aceso = caixa.querySelector(".r-aceso"), frestas = caixa.querySelector(".r-frestas")!, lascas = caixa.querySelectorAll(".r-lasca");
  let vestido = false, quer = false, ocupado = false, ligando = false, cena: gsap.core.Timeline | undefined;
  gsap.set(abre, { transformOrigin: "50% 50%" });

  // Abrir e fechar nunca são cortados no meio: o pedido seguinte espera, e a cena atual acelera. Só o ligar pode ser, porque ali o capacete já está inteiro.
  const nova = () => { cena?.kill(); ocupado = true; ligando = false; return (cena = gsap.timeline({ onComplete: () => { ocupado = false; seguir(); } })); };
  /** A luz corre pelas emendas e se apaga. */
  const correr = (tl: gsap.core.Timeline, em: number, corre = 0.34, apaga = 0.3) => tl
    .set(frestas, { opacity: 1 }, em)
    .fromTo(frestas.children, { drawSVG: "0% 0%" }, { drawSVG: "0% 100%", duration: corre, ease: "power2.inOut", immediateRender: false }, em)
    .to(frestas, { opacity: 0, duration: apaga, ease: "power1.in" }, em + corre + 0.02);
  /** O tranco do encaixe, com lascas saindo em volta. */
  const bater = (tl: gsap.core.Timeline, em: number, forca: number) => {
    tl.to(desenho, { scale: 1 + 0.03 * forca, transformOrigin: "50% 60%", duration: 0.07, ease: "power2.out" }, em)
      .to(desenho, { scale: 1, duration: 0.55, ease: "elastic.out(1, .38)" }, em + 0.07);
    lascas.forEach((l, i) => {
      const a = ((i + Math.random() * 0.7) / lascas.length) * Math.PI * 2, perto = 34 + Math.random() * 10, longe = perto + (18 + Math.random() * 34) * forca;
      tl.fromTo(l, { x: 50 + Math.cos(a) * perto, y: 48 + Math.sin(a) * perto, scale: 1, rotation: 0, opacity: 1 }, { x: 50 + Math.cos(a) * longe, y: 48 + Math.sin(a) * longe, scale: 0.2, rotation: Math.random() * 360 - 180, duration: 0.45 + Math.random() * 0.3, ease: "power3.out", immediateRender: false }, em)
        .to(l, { opacity: 0, duration: 0.25 }, em + 0.3);
    });
  };
  /** Os olhos falham antes de firmar, como uma lâmpada ligando. */
  const acender = (tl: gsap.core.Timeline, em: number) => {
    [0.9, 0.15, 0.8, 0.3, 1].forEach((opacity, i) => tl.to(aceso, { opacity, duration: 0.06, ease: "none" }, em + i * 0.07));
    tl.fromTo(aceso, { fill: "#fffdf0" }, { fill: "#f0dc94", duration: 0.7, ease: "power1.in", immediateRender: false }, em + 0.28);
  };
  const ligar = () => { const tl = nova(); ligando = true; correr(tl, 0); bater(tl, 0.02, 0.8); acender(tl, 0.1); };

  /** Destrava, treme e as lâminas saem do meio para fora. */
  const abrir = () => {
    const tl = nova();
    gsap.set(lascas, { opacity: 0 });
    tl.to(aceso, { opacity: 1, fill: "#fffdf0", duration: 0.06 }, 0);
    correr(tl, 0, 0.16, 0.1);
    tl.to(abre, { ...FECHADO, x: (i) => LAMINAS[i].x * 0.05, y: (i) => LAMINAS[i].y * 0.05, duration: 0.1, ease: "back.out(3)" }, 0.06);
    bater(tl, 0.15, 1);
    tl.to(aceso, { opacity: 0, duration: 0.1 }, 0.18).set(aceso, { fill: "#f0dc94" }, 0.3).to(dentro, { opacity: 0, duration: 0.2 }, 0.2);
    abre.forEach((p, i) => {
      const em = 0.16 + (ULTIMA - LAMINAS[i].ordem) * 0.028;
      tl.to(p, { x: ABERTO.x(i), y: ABERTO.y(i), rotation: giro(i), scale: 0.5, duration: 0.6, ease: "power3.out" }, em).to(p, { opacity: 0, duration: 0.26, ease: "power1.in" }, em + 0.2);
    });
    // Por baixo, os olhos se abrem e a luz passa pelos óculos.
    tl.fromTo(caixa.querySelector(".r-olhos"), { scaleY: 0.1, transformOrigin: "50% 0%" }, { scaleY: 1, transformOrigin: "50% 0%", duration: 0.2, ease: "back.out(2)", immediateRender: false }, 0.42)
      .fromTo(caixa.querySelector(".r-brilho"), { drawSVG: "0% 0%" }, { drawSVG: "0% 100%", duration: 0.45, ease: "power2.inOut", immediateRender: false }, 0.38);
  };
  /** As lâminas voltam uma a uma, dos lados para o bigode, e a última liga o capacete. */
  const fechar = () => {
    const tl = nova(), fim = ULTIMA * 0.075 + 0.34;
    tl.set(aceso, { opacity: 0 }, 0);
    abre.forEach((p, i) => {
      const em = LAMINAS[i].ordem * 0.075;
      tl.to(p, { opacity: 1, duration: 0.12, ease: "none" }, em).to(p, { x: 0, y: 0, rotation: 0, scale: 1, duration: 0.34, ease: "power3.in" }, em);
    });
    tl.to(dentro, { opacity: 1, duration: 0.2 }, 0.3);
    bater(tl, fim, 1);
    correr(tl, fim);
    acender(tl, fim + 0.12);
  };

  function seguir() {
    if (quer === vestido) return;
    if (ocupado && !ligando) { cena?.timeScale(3); return; }
    vestido = quer;
    if (vestido) fechar(); else abrir();
  }
  const vestir = (sim: boolean) => {
    quer = sim;
    if (anima) { seguir(); return; }
    vestido = sim;
    gsap.set(abre, sim ? FECHADO : ABERTO);
    gsap.set(dentro, { opacity: sim ? 1 : 0 });
  };
  const alternar = () => vestir(!quer);
  desenho.addEventListener("click", alternar);
  gsap.set(abre, ABERTO);

  let olhar: ((e: PointerEvent) => void) | undefined, lacos: gsap.core.Timeline[] = [];
  if (anima) {
    gsap.set(abre, FECHADO);
    gsap.set(dentro, { opacity: 1 });
    gsap.set(aceso, { opacity: 0.15 });
    vestido = quer = true;
    const montagem = gsap.timeline({ defaults: { ease: "power2.out", duration: 0.7 }, scrollTrigger: { trigger: caixa, start: "top 88%", end: "center 74%", scrub: 0.25 } });
    montagem.from(caixa.querySelector(".r-interior"), { opacity: 0, duration: 0.5 }, 0.4);
    caixa.querySelectorAll(".peca").forEach((p, i) => montagem.from(p, { x: LAMINAS[i].x * 0.8, y: LAMINAS[i].y * 0.8, rotation: giro(i), scale: 0.7, opacity: 0, transformOrigin: "50% 50%" }, LAMINAS[i].ordem * 0.13));
    // Montado, ele liga; um pouco adiante, abre.
    ScrollTrigger.create({ trigger: caixa, start: "center 73%", onEnter: () => { if (vestido && !ocupado) ligar(); }, onLeaveBack: () => { if (!ocupado) gsap.to(aceso, { opacity: 0.15, duration: 0.2 }); } });
    ScrollTrigger.create({ trigger: caixa, start: window.innerWidth > 900 ? "center 59%" : "center 52%", onEnter: () => vestir(false), onLeaveBack: () => vestir(true) });

    const olhos = caixa.querySelector(".r-olhos");
    lacos = [gsap.timeline({ repeat: -1, repeatDelay: 3.4, paused: true }).to(olhos, { scaleY: 0.1, transformOrigin: "50% 0%", duration: 0.08, repeat: 1, yoyo: true }), ...digitar(caixa)];
    // Fora da tela, tudo descansa.
    ScrollTrigger.create({ trigger: secao, start: "top bottom", end: "bottom top", onToggle: ({ isActive }) => lacos.forEach((l) => l.paused(!isActive)) });

    // Os olhos seguem o ponteiro; cabeça, corpo e telas acompanham em distâncias diferentes.
    const partes = ([[".r-olhos", 7, 5], [".r-palpebra", 4, 5], [".r-cabeca", 5, 4], [".r-elmo", 3.6, 2.9], [".r-aceso", 3.6, 2.9], [".r-corpo", 2, 0], [".r-telas", -5, -2]] as const).map(([s, fx, fy]) => {
      const alvo = caixa.querySelectorAll(s), o = { duration: 0.8, ease: "power3" };
      return { fx, fy, x: gsap.quickTo(alvo, "x", o), y: gsap.quickTo(alvo, "y", o) };
    });
    const mirar = (dx: number, dy: number) => partes.forEach((s) => { s.x(dx * s.fx); s.y(dy * s.fy); });
    if (window.matchMedia("(hover: hover)").matches) {
      const meio = gsap.utils.clamp(-0.5, 0.5);
      olhar = (e) => {
        const r = desenho.getBoundingClientRect(), dx = meio((e.clientX - r.left - r.width / 2) / window.innerWidth), dy = meio((e.clientY - r.top - r.height * 0.45) / window.innerHeight);
        mirar(dx, dy);
      };
      secao.addEventListener("pointermove", olhar);
    } else {
      // Sem ponteiro, o olhar acompanha a rolagem: de um lado ao outro e em direção ao texto.
      ScrollTrigger.create({ trigger: caixa, start: "top bottom", end: "bottom top", onUpdate: ({ progress: p }) => mirar(Math.sin(p * Math.PI * 3) * 0.7, 0.5 - p * 0.9) });
    }
  }

  return () => {
    desenho.removeEventListener("click", alternar);
    if (olhar) secao.removeEventListener("pointermove", olhar);
    lacos.forEach((l) => l.kill());
    gsap.set(caixa.querySelectorAll(".r-cod, .r-cursor"), { clearProps: "all" });
    cena?.kill();
    gsap.set([...abre, dentro, aceso, frestas, ...lascas], { clearProps: "all" });
    gsap.set(desenho, { clearProps: "scale" });
  };
}
