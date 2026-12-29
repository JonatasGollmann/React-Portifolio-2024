import { montarAzulejos } from "./azulejos";
import { cargaSaindo } from "../shared/carga";
import { gsap, ScrollTrigger } from "./plugins";

/*
 * O nome ocupa sempre a largura toda: a fonte é variável, então nomes curtos
 * ganham letras largas e nomes longos, letras estreitas.
 * Todos saem da mesma fila de letras; trocar é recolher umas e abrir outras.
 */
export const LETRAS = [..."JonatasjoJ"];
const NOMES = [
  { texto: "Jonatas", letras: [0, 1, 2, 3, 4, 5, 6] },
  { texto: "Jotas", letras: [0, 1, 4, 5, 6] },
  { texto: "JooJ", letras: [0, 1, 8, 9] },
  { texto: "Jojo", letras: [0, 1, 7, 8] },
];
export const noInicio = (letra: number) => NOMES[0].letras.includes(letra);

const PAUSA = 1.7;
const eixos = (wdth: number, wght: number) => `"wdth" ${wdth}, "wght" ${wght}`;

export function montarAbertura(raiz: HTMLElement, anima: boolean) {
  const abre = raiz.querySelector<HTMLElement>(".abre")!, titulo = abre.querySelector<HTMLElement>("h1")!, linha = titulo.querySelector<HTMLElement>(".nome")!, medida = titulo.querySelector<HTMLElement>(".medida")!;
  const letras = [...linha.children] as HTMLElement[], dentro = letras.map((l) => l.firstElementChild as HTMLElement);
  const estampa = montarAzulejos(raiz);
  const abertas = LETRAS.map((_, i) => ({ v: noInicio(i) ? 1 : 0 }));
  const forma = { wdth: 100, wght: 560, corpo: 100 };
  let atual = 0, vivo = true, troca: gsap.core.Timeline | undefined, espera: gsap.core.Tween | undefined;

  const largura = (texto: string, wdth: number, wght: number) => {
    medida.textContent = texto;
    medida.style.fontVariationSettings = eixos(wdth, wght);
    return medida.getBoundingClientRect().width / 100;
  };
  const buscar = (min: number, max: number, cabe: (v: number) => boolean) => {
    for (let i = 0; i < 9; i++) { const meio = (min + max) / 2; if (cabe(meio)) min = meio; else max = meio; }
    return min;
  };
  /** Largura, peso e corpo que fazem um nome preencher o título. */
  const encaixe = (n: number) => {
    const { texto } = NOMES[n], espaco = titulo.clientWidth;
    const corpo = Math.min(espaco / largura(NOMES[0].texto, 75, 560), window.innerHeight * 0.6);
    titulo.style.height = `${corpo * 0.76}px`;
    const wdth = buscar(75, 125, (v) => largura(texto, v, 560) * corpo <= espaco);
    const wght = wdth > 124 ? buscar(560, 800, (v) => largura(texto, wdth, v) * corpo <= espaco) : 560;
    return { wdth, wght, corpo: Math.min(corpo * 1.1, espaco / largura(texto, wdth, wght)) };
  };
  const pintar = () => {
    linha.style.fontSize = `${forma.corpo}px`;
    linha.style.fontVariationSettings = eixos(forma.wdth, forma.wght);
    const naturais = dentro.map((d) => d.offsetWidth), total = naturais.reduce((s, n, i) => s + n * abertas[i].v, 0);
    // No meio da troca há letras a mais; o corpo cede um pouco para o nome não sair da tela.
    const cede = Math.min(1, titulo.clientWidth / total);
    if (cede < 0.995) linha.style.fontSize = `${forma.corpo * cede}px`;
    letras.forEach((l, i) => {
      const { v } = abertas[i];
      l.style.width = v === 1 ? "auto" : `${naturais[i] * v * cede}px`;
      l.style.visibility = v ? "inherit" : "hidden";
    });
  };

  const trocar = () => {
    const antes = NOMES[atual].letras;
    atual = (atual + 1) % NOMES.length;
    const depois = NOMES[atual].letras, saem = antes.filter((i) => !depois.includes(i)), entram = depois.filter((i) => !antes.includes(i));
    estampa.onda();
    troca = gsap.timeline({ onUpdate: pintar, onComplete: agendar })
      .set(entram.map((i) => dentro[i]), { yPercent: 130 }, 0)
      .to(saem.map((i) => dentro[i]), { yPercent: -130, duration: 0.45, ease: "power3.in", stagger: 0.04 }, 0)
      .to([...saem.map((i) => abertas[i])], { v: 0, duration: 0.8, ease: "power3.inOut" }, 0.22)
      .to([...entram.map((i) => abertas[i])], { v: 1, duration: 0.8, ease: "power3.inOut" }, 0.22)
      .to(forma, { ...encaixe(atual), duration: 0.8, ease: "power3.inOut" }, entram.length > saem.length ? 0.05 : 0.22)
      .to(entram.map((i) => dentro[i]), { yPercent: 0, duration: 0.6, ease: "power3.out", stagger: 0.06 }, 0.62);
  };
  const agendar = () => { if (vivo) espera = gsap.delayedCall(PAUSA, trocar); };
  const encaixar = () => {
    if (troca?.isActive()) troca.progress(1);
    Object.assign(forma, encaixe(atual));
    pintar();
  };

  let vigia: ScrollTrigger | undefined, olhar: ((e: PointerEvent) => void) | undefined;
  document.fonts.load('560 100px "Mona Sans Variable"').catch(() => undefined).then(() => cargaSaindo).then(() => {
    if (!vivo) return;
    encaixar();
    titulo.style.visibility = "visible";
    window.addEventListener("resize", encaixar);
    if (!anima) return;
    gsap.from(NOMES[0].letras.map((i) => dentro[i]), { yPercent: 130, duration: 1, ease: "power4.out", stagger: 0.06 });
    gsap.from(raiz.querySelectorAll(".abre-base > *"), { opacity: 0, y: 20, duration: 0.7, ease: "power3.out", delay: 0.7 });
    espera = gsap.delayedCall(PAUSA + 1.2, trocar);
    // Fora da tela, a troca descansa.
    vigia = ScrollTrigger.create({
      trigger: abre, start: "top bottom", end: "bottom top",
      onToggle: ({ isActive }) => [troca, espera].forEach((a) => a?.paused(!isActive)),
    });
    // Com o mouse, basta passar por cima; no celular, tocar.
    olhar = (e) => estampa.apontar(e.clientX, e.clientY);
    abre.addEventListener("pointermove", olhar);
    abre.addEventListener("pointerdown", olhar);
  });

  return () => {
    vivo = false;
    troca?.kill(); espera?.kill(); vigia?.kill();
    window.removeEventListener("resize", encaixar);
    if (olhar) { abre.removeEventListener("pointermove", olhar); abre.removeEventListener("pointerdown", olhar); }
    estampa.desfazer();
    gsap.killTweensOf(dentro);
    gsap.set([...dentro, ...raiz.querySelectorAll(".abre-base > *")], { clearProps: "all" });
  };
}
