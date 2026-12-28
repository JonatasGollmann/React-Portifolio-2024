type Ponto = [number, number];

/** Polígono com os cantos curtos do J, como `d` de um <path>. */
export function cantos(pontos: Ponto[], raio = 2) {
  const n = (v: number) => +v.toFixed(2);
  return pontos.map((b, i) => {
    const a = pontos[(i + pontos.length - 1) % pontos.length], c = pontos[(i + 1) % pontos.length];
    const u = [a[0] - b[0], a[1] - b[1]], w = [c[0] - b[0], c[1] - b[1]], lu = Math.hypot(u[0], u[1]), lw = Math.hypot(w[0], w[1]);
    const meio = Math.tan(Math.acos((u[0] * w[0] + u[1] * w[1]) / lu / lw) / 2), t = Math.min(raio / meio, lu / 2, lw / 2), r = n(t * meio);
    return `${i ? "L" : "M"}${n(b[0] + (u[0] / lu) * t)} ${n(b[1] + (u[1] / lu) * t)}A${r} ${r} 0 0 ${u[0] * w[1] - u[1] * w[0] < 0 ? 1 : 0} ${n(b[0] + (w[0] / lw) * t)} ${n(b[1] + (w[1] / lw) * t)}`;
  }).join("") + "Z";
}
/** O mesmo polígono do outro lado do eixo x = 100. */
export const espelho = (pontos: Ponto[]) => pontos.map(([x, y]): Ponto => [200 - x, y]).reverse();
