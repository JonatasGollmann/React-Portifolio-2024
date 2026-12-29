import { semMovimento } from "./rota";

/*
 * O pre-loader está no index.html. Na chegada, ele sai depois de três segundos, quando o J virou capacete
 * pela segunda vez, ou mais tarde, se a página ainda não estiver pronta. Na troca de página ele volta,
 * mais curto: entra pelo canto, mostra o capacete e segue no mesmo sentido. Sem animações, a troca é direta.
 */
const MINIMO = 3000;
const ENTRADA = 700;
const TROCA = 2000;
const SAIDA = 750;
const LIMITE = 9000;

const carga = document.getElementById("carga");
const raiz = document.documentElement;
const espere = (ms: number) => new Promise<void>((r) => { setTimeout(r, ms); });

/** A fonte do nome. Se o navegador não responder, a página segue sem ela depois de quatro segundos. */
export const fonte = () => Promise.race([document.fonts.load('560 100px "Mona Sans Variable"').catch(() => undefined), espere(4000)]);

let soltar = () => {};
const nova = () => new Promise<void>((r) => { soltar = r; });
/** Cumprida quando a cortina começa a abrir; cada troca de página tem a sua. A abertura espera por ela para o nome não entrar escondido. */
export let cargaSaindo = nova();

/** Até quando a cortina fica fechada, no relógio da página. */
let ate = -1;
let saida: number | undefined, limite: number | undefined;
let cobrindo: Promise<void> | undefined;

/** Abre a cortina, respeitando o tempo mínimo. */
export function tirarCarga() {
  clearTimeout(Number(carga?.dataset.limite));
  clearTimeout(limite);
  clearTimeout(saida);
  if (ate < 0) ate = (performance.getEntriesByName("first-contentful-paint")[0]?.startTime ?? 0) + MINIMO;
  const direto = !carga || semMovimento();
  saida = window.setTimeout(() => {
    raiz.classList.remove("carregando");
    soltar();
    if (direto) { carga?.remove(); return; }
    carga.classList.add("sai");
    saida = window.setTimeout(() => carga.remove(), SAIDA);
  }, direto ? 0 : Math.max(0, ate - performance.now()));
}

/** Fecha a cortina antes de trocar de página. Cumprida quando nada mais aparece por trás dela. */
export function cobrir(): Promise<void> {
  if (cobrindo) return cobrindo;
  clearTimeout(saida);
  const coberta = raiz.classList.contains("carregando");
  if (!coberta) cargaSaindo = nova();
  if (!carga || semMovimento() || coberta) return Promise.resolve();
  carga.remove();
  carga.classList.remove("sai");
  carga.classList.add("entra");
  document.body.prepend(carga);
  ate = performance.now() + TROCA;
  cobrindo = espere(ENTRADA).then(() => {
    carga.classList.remove("entra");
    raiz.classList.add("carregando");
    cobrindo = undefined;
    // se a página nova não chegar, a cortina abre mesmo assim
    limite = window.setTimeout(tirarCarga, LIMITE);
  });
  return cobrindo;
}
