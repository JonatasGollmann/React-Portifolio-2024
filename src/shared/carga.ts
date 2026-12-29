import { semMovimento } from "./rota";

/*
 * O pre-loader está no index.html. Aqui ele sai: depois de três segundos, quando o J virou capacete
 * pela segunda vez, ou mais tarde, se a página ainda não estiver pronta. Sem animações, sai assim que ela estiver.
 */
const MINIMO = 3000;
const SAIDA = 750;

let soltar = () => {};
/** Cumprida quando a cortina começa a abrir. A abertura espera por ela para o nome não entrar escondido. */
export const cargaSaindo = new Promise<void>((r) => { soltar = r; });

let pedida = false;
export function tirarCarga() {
  if (pedida) return;
  pedida = true;
  const carga = document.getElementById("carga");
  const direto = !carga || semMovimento();
  const falta = direto ? 0 : Math.max(0, MINIMO - (performance.now() - (performance.getEntriesByName("first-contentful-paint")[0]?.startTime ?? 0)));
  setTimeout(() => {
    document.documentElement.classList.remove("carregando");
    soltar();
    if (!carga) return;
    if (direto) { carga.remove(); return; }
    carga.classList.add("sai");
    setTimeout(() => carga.remove(), SAIDA);
  }, falta);
}
