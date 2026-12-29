/** Um cartão em um dos arranjos do quadro (900 x 560). x e y são o centro. */
export interface Cartao { x: number; y: number; l: number; a: number; giro: number; cor: string; some?: boolean }

export const TOTAL = 100;
const TONS = ["#2a6b50", "#347a5c", "#22593f"];
// Sorteio fixo, para a bagunça ser sempre a mesma.
const sorte = (i: number, k: number) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); };
const canto = (x: number, y: number, l: number, a: number, cor: string): Cartao => ({ x: x + l / 2, y: y + a / 2, l, a, giro: 0, cor });
const cor = (i: number) => TONS[Math.floor(sorte(i, 4) * 3)];

/** Antes: chamados jogados, sem ordem. */
export const bagunca = (i: number): Cartao => ({ x: 60 + sorte(i, 1) * 780, y: 130 + Math.sqrt(sorte(i, 2)) * 385, l: 84, a: 50, giro: sorte(i, 3) * 130 - 65, cor: cor(i) });

/** Todo o tempo de resposta de antes: 10 x 10. */
export const grade = (i: number): Cartao => canto((i % 10) * 90.4, Math.floor(i / 10) * 56.4, 86, 52, cor(i));

/** Sobra a última linha, um décimo. */
export const decimo = (i: number): Cartao => (i < 90 ? { ...grade(i), y: grade(i).y - 50, l: 0, a: 0, some: true } : grade(i));

const COLUNAS = [2, 3, 6], FICHAS = COLUNAS.flatMap((n, c) => Array.from({ length: n }, (_, k) => [c * 306 + 14, 56 + k * 82, c]));
/** Processos: três colunas com fichas dentro. */
export const processos = (i: number): Cartao => {
  if (i < 3) return canto(i * 306, 0, 288, 560, "#a9cbac");
  if (i < 6) return canto((i - 3) * 306 + 18, 20, 16, 16, ["#d9a53c", "#1c7f57", "#12352a"][i - 3]);
  if (i < 17) { const [x, y] = FICHAS[i - 6]; return canto(x, y, 260, 72, "#f3f8f0"); }
  if (i < 50) {
    const [x, y, c] = FICHAS[Math.floor((i - 17) / 3)], k = (i - 17) % 3;
    return k === 2 ? canto(x + 222, y + 25, 22, 22, ["#e4d08c", "#7fbf9a", "#2a6b50"][c]) : canto(x + 16, y + (k ? 42 : 20), k ? 96 + sorte(i, 5) * 40 : 130 + sorte(i, 5) * 50, 10, k ? "#c3dcc2" : "#5f9a7b");
  }
  const [x, y] = FICHAS[i % 11];
  return { x: x + 130, y: y + 36, l: 0, a: 0, giro: 0, cor: "#f3f8f0", some: true };
};

const dia = (i: number) => [(i % 7) * 130.4, 38 + Math.floor(i / 7) * 105.4];
/** Os dias de manutenção: toda terça e, semana sim, semana não, também na sexta. */
export const MARCADOS = [1, 8, 11, 15, 22, 25, 29].map((i) => ({ i, x: dia(i)[0] + 59, y: dia(i)[1] + 48 }));
/** Manutenção: um mês de calendário. */
export const calendario = (i: number): Cartao => {
  const [x, y] = dia(i % 35), c = canto(x, y, 118, 96, MARCADOS.some((m) => m.i === i) ? "#2a6b50" : "#e6f1e2");
  return i < 35 ? c : { ...c, l: 0, a: 0, some: true };
};

export const FINAIS = [decimo, processos, calendario];
export const COLUNAS_NOMES = ["Aberto", "Em atendimento", "Resolvido"];
export const colunaX = (c: number) => c * 306 + 44;
export const diaX = (c: number) => c * 130.4 + 59;
