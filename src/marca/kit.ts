import { CAPACETE } from "../shared/Capacete";
import { MARCA } from "../shared/Marca";

export type Simbolo = "j" | "capacete";

/** Cada símbolo com a caixa justa: x, y e lado de um quadrado. */
export const SIMBOLOS: Record<Simbolo, { nome: string; d: string; caixa: [number, number, number] }> = {
  j: { nome: "J", d: MARCA, caixa: [0, 0, 48.59] },
  capacete: { nome: "Capacete", d: CAPACETE, caixa: [0, 0, 100] },
};

/** A paleta, com o espaço que cada cor costuma ocupar no site. */
export const CORES = [
  { nome: "Papel", hex: "#dbe7d8", parte: 5, uso: "Fundo das páginas" },
  { nome: "Mata", hex: "#1f5f47", parte: 4, uso: "Abertura e estampa" },
  { nome: "Tinta", hex: "#12352a", parte: 3, uso: "Textos e fundos escuros" },
  { nome: "Folha", hex: "#2a6b50", parte: 2, uso: "Detalhes e hover" },
  { nome: "Claro", hex: "#f3f8f0", parte: 2, uso: "Menu e cartões" },
  { nome: "Broto", hex: "#e2f3cd", parte: 2, uso: "O nome na abertura" },
  { nome: "Manteiga", hex: "#e4d08c", parte: 1, uso: "Só para destacar" },
];

const luz = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
/** Contraste entre duas cores, de 1 a 21. Para texto, o mínimo é 4,5. */
export const contraste = (a: string, b: string) => {
  const [x, y] = [luz(a), luz(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};
export const legivel = (fundo: string) => (contraste(fundo, "#12352a") > contraste(fundo, "#f3f8f0") ? "#12352a" : "#f3f8f0");

/** O SVG pronto para salvar. Sem fundo, vem justo; com fundo, ganha o respiro da marca. */
export function svgDe(simbolo: Simbolo, cor: string, fundo: string | null, lado?: number) {
  const { d, caixa: [x, y, l] } = SIMBOLOS[simbolo], m = fundo ? l * 0.36 : 0, t = +(l + m * 2).toFixed(2);
  const area = [x - m, y - m, t, t].map((v) => +v.toFixed(2)).join(" "), medida = lado ? ` width="${lado}" height="${lado}"` : "";
  const base = fundo ? `<rect x="${+(x - m).toFixed(2)}" y="${+(y - m).toFixed(2)}" width="${t}" height="${t}" fill="${fundo}"/>` : "";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${area}"${medida}>${base}<path fill="${cor}" d="${d}"/></svg>`;
}

export function salvar(conteudo: Blob, nome: string) {
  const a = document.createElement("a"), url = URL.createObjectURL(conteudo);
  a.href = url;
  a.download = nome;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
export const salvarSvg = (svg: string, nome: string) => salvar(new Blob([svg], { type: "image/svg+xml" }), nome);

export async function salvarPng(svg: string, largura: number, altura: number, nome: string) {
  const url = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }));
  try {
    const imagem = new Image();
    imagem.src = url;
    await imagem.decode();
    const tela = Object.assign(document.createElement("canvas"), { width: largura, height: altura });
    tela.getContext("2d")!.drawImage(imagem, 0, 0, largura, altura);
    const png = await new Promise<Blob | null>((r) => tela.toBlob(r, "image/png"));
    if (png) salvar(png, nome);
  } finally {
    URL.revokeObjectURL(url);
  }
}

const TONS = [["#1f5f47", "#276d52"], ["#1a533e", "#23664b"], ["#246a4e", "#1b553f"], ["#2b6638", "#3a7a35"]];
/** A estampa como está na tela agora, em um SVG só. */
export function svgDaEstampa(malha: Element) {
  const pedacos = [...malha.children].map((azulejo, i) => {
    const face = azulejo.firstElementChild as SVGSVGElement, [b, f] = TONS[Number(face.dataset.tom)];
    const desenho = document.querySelector(face.firstElementChild!.getAttribute("href")!)!.innerHTML.split("var(--f)").join(f);
    return `<svg x="${(i % 8) * 100}" y="${Math.floor(i / 8) * 100}" width="100" height="100" viewBox="0 0 100 100"><rect width="100" height="100" fill="${b}"/>${desenho}</svg>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="3200" height="2400">${pedacos.join("")}</svg>`;
}

const PINTURA = ["fill", "stroke", "stroke-width", "stroke-linecap", "stroke-linejoin", "fill-rule"];
/** O avatar parado e completo, seja qual for o momento da animação: as cores do CSS vão para dentro do arquivo. */
export function svgDoAvatar(desenho: SVGSVGElement, { capacete, cenario }: { capacete: boolean; cenario: boolean }) {
  const copia = desenho.cloneNode(true) as SVGSVGElement, partes = [...copia.querySelectorAll<SVGElement>("*")];
  desenho.querySelectorAll("*").forEach((original, i) => {
    const parte = partes[i];
    parte.removeAttribute("style");
    parte.removeAttribute("data-svg-origin");
    if (!parte.classList.contains("r-capacete")) parte.removeAttribute("transform");
    if (!parte.matches("path, rect") || parte.closest("clipPath")) return;
    const estilo = getComputedStyle(original);
    PINTURA.forEach((p) => parte.setAttribute(p, estilo.getPropertyValue(p)));
  });
  const fora = [".r-cursor", ".r-frestas", ".r-lascas", ...(capacete ? [] : [".r-capacete"]), ...(cenario ? [] : [".r-fundo", ".r-telas"])];
  copia.querySelectorAll(fora.join()).forEach((e) => e.remove());
  copia.querySelectorAll("[class]").forEach((e) => e.removeAttribute("class"));
  copia.removeAttribute("style");
  copia.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  copia.setAttribute("width", "1600");
  copia.setAttribute("height", "1760");
  return new XMLSerializer().serializeToString(copia);
}
