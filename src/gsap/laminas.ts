import { CAPACETE } from "../shared/Capacete";

type Ponto = [number, number];
/** Lado esquerdo, lado direito, crista e bigode, na ordem do desenho. */
const [ESQUERDA, DIREITA, CRISTA, BIGODE] = CAPACETE.match(/M[^Z]+Z/g)!;

const poligono = (p: Ponto[]) => `M${p.map((c) => c.join(" ")).join("L")}Z`;
const virar = (p: Ponto[]) => p.map(([x, y]): Ponto => [100 - x, y]);
/** Faixa entre dois cortes de 45 graus. Cada uma passa um fio por baixo da vizinha, para não sobrar fresta. */
const faixa = (a: number, b: number): Ponto[] => [[a + 50, -50], [b + 50.4, -50], [b - 149.6, 150], [a - 150, 150]];

const CORTES = [38, 62, 88];
const LADOS: { corte: Ponto[]; x: number; y: number; ordem: number }[] = [
  { corte: faixa(-60, CORTES[0]), x: -26, y: -58, ordem: 0 },
  { corte: faixa(CORTES[0], CORTES[1]), x: -58, y: -30, ordem: 1 },
  { corte: faixa(CORTES[1], CORTES[2]), x: -66, y: 8, ordem: 2 },
  { corte: faixa(CORTES[2], 220), x: -48, y: 44, ordem: 3 },
];
const CANTO: Ponto[] = [[50.2, 61.9], [50.2, 20], [-60, 20], [-60, 172.3]];

/** O capacete em lâminas: o desenho, o recorte, para onde cada uma voa ao abrir e a ordem em que se encaixa. */
export const LAMINAS = [
  ...LADOS.flatMap((l) => [{ ...l, d: ESQUERDA, corte: poligono(l.corte) }, { ...l, d: DIREITA, corte: poligono(virar(l.corte)), x: -l.x }]),
  { d: CRISTA, corte: poligono(faixa(-60, 73)), x: -18, y: -70, ordem: 4 },
  { d: CRISTA, corte: poligono(faixa(73, 260)), x: 18, y: -60, ordem: 4.6 },
  { d: BIGODE, corte: poligono(CANTO), x: -46, y: 50, ordem: 5.4 },
  { d: BIGODE, corte: poligono(virar(CANTO)), x: 46, y: 50, ordem: 5.4 },
  { d: BIGODE, corte: poligono([[50, 61.6], [160, 171.6], [-60, 171.6]]), x: 0, y: 64, ordem: 6.4 },
];
export const ULTIMA = 6.4;

const risco = (s: number) => `M${s} 0L${s - 100} 100M${100 - s} 0L${200 - s} 100`;
/** Por onde a luz corre: a emenda de cada lâmina. */
export const FRESTAS = CORTES.map(risco).join("");
