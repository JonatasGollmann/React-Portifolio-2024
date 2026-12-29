import { gsap } from "./plugins";

export const AZULEJOS = 48;
const TONS = 4;
const VAZIO = 10;
const DESENHOS = { j: [0, 1, 2, 3, 4], capacete: [5, 6, 7, 8, 9] };

// Os dois símbolos se alternam como em um tabuleiro, e cada azulejo fica sempre com o seu.
const familia = (i: number) => ((i + Math.floor(i / 8)) % 2 ? DESENHOS.capacete : DESENHOS.j);
export const desenhoInicial = (i: number, face: number) => ((i * 5 + 3) % 13 === 0 ? VAZIO : familia(i)[(i * 7 + Math.floor(i / 8) * 3 + face * 2) % 5]);
export const tomInicial = (i: number) => (i * 3 + Math.floor(i / 8)) % TONS;

/** Faz os azulejos rolarem para outra versão, como as letras do nome. */
export function montarAzulejos(raiz: HTMLElement) {
  const malha = raiz.querySelector<HTMLElement>(".malha")!;
  const lista = [...malha.children] as HTMLElement[];
  const rolando = new Set<number>();

  const rolar = (i: number, atraso = 0) => {
    if (rolando.has(i)) return;
    rolando.add(i);
    const [sai, entra] = [...lista[i].children] as SVGSVGElement[];
    const opcoes = familia(i).filter((d) => `#az${d}` !== sai.firstElementChild!.getAttribute("href"));
    entra.firstElementChild!.setAttribute("href", `#az${gsap.utils.random(opcoes)}`);
    entra.dataset.tom = String((Number(sai.dataset.tom) + gsap.utils.random(1, TONS - 1, 1)) % TONS);
    gsap.to([sai, entra], {
      yPercent: "-=100", duration: 0.75, delay: atraso, ease: "power3.inOut",
      onComplete: () => {
        // A face que saiu volta para baixo e vira a próxima a entrar.
        lista[i].append(sai);
        gsap.set([sai, entra], { clearProps: "transform" });
        rolando.delete(i);
      },
    });
  };

  return {
    /** Uma onda que parte de um azulejo ao acaso e muda cerca de um terço da malha. */
    onda() {
      const colunas = Math.max(1, Math.round(malha.offsetWidth / lista[0].offsetWidth)), origem = gsap.utils.random(0, lista.length - 1, 1);
      lista.forEach((_, i) => {
        if (Math.random() > 0.34) return;
        rolar(i, Math.hypot((i % colunas) - (origem % colunas), Math.floor(i / colunas) - Math.floor(origem / colunas)) * 0.07);
      });
    },
    /** O azulejo embaixo do ponteiro também rola. */
    apontar: (() => {
      let ultimo = -1;
      return (x: number, y: number) => {
        const r = malha.getBoundingClientRect(), l = lista[0].offsetWidth, colunas = Math.round(r.width / l);
        const c = Math.floor((x - r.left) / l), i = Math.floor((y - r.top) / l) * colunas + c;
        if (c < 0 || c >= colunas || i === ultimo) return;
        ultimo = i;
        if (lista[i]) rolar(i);
      };
    })(),
    desfazer() {
      const faces = lista.flatMap((l) => [...l.children]);
      gsap.killTweensOf(faces);
      gsap.set(faces, { clearProps: "transform" });
    },
  };
}
