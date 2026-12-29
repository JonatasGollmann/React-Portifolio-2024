import { ScrollTrigger } from "./plugins";

/*
 * Os trechos fixados só existem depois que a página é medida. Por isso, ao recarregar,
 * o navegador não acha a altura antiga e a pessoa perderia o lugar onde estava.
 */
const CHAVE = "lugar";

/** Guarda a posição ao sair e a devolve quando a página é recarregada. */
export function manterLugar() {
  const guardar = () => sessionStorage.setItem(CHAVE, String(Math.round(window.scrollY)));
  window.addEventListener("pagehide", guardar);
  return () => window.removeEventListener("pagehide", guardar);
}

export function voltarAoLugar() {
  const y = Number(sessionStorage.getItem(CHAVE));
  sessionStorage.removeItem(CHAVE);
  const [entrada] = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[];
  if (!y || entrada?.type !== "reload") return;
  ScrollTrigger.refresh();
  window.scrollTo(0, y);
}
