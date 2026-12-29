import { lazy, Suspense, useEffect } from "react";
import Barra from "./shared/Barra";
import { tirarCarga } from "./shared/carga";
import { useRota } from "./shared/rota";

const Inicio = lazy(() => import("./gsap/Gsap"));
const Blokoto = lazy(() => import("./blokoto/Blokoto"));
const Branding = lazy(() => import("./marca/Branding"));

const PAGINAS = { inicio: Inicio, blokoto: Blokoto, marca: Branding };
const TITULOS = { inicio: "Jonatas Gollmann, desenvolvedor", blokoto: "Blokoto, por Jonatas Gollmann", marca: "Kit de marca, Jonatas Gollmann" };

/** Só monta junto com a página, quando o código dela já chegou. */
function Chegou() {
  useEffect(() => { document.fonts.load('560 100px "Mona Sans Variable"').catch(() => undefined).then(tirarCarga); }, []);
  return null;
}

export default function App() {
  const rota = useRota();
  const Pagina = PAGINAS[rota];
  useEffect(() => {
    document.title = TITULOS[rota];
    window.scrollTo(0, 0);
  }, [rota]);

  return (
    <>
      <button className="pular" onClick={() => document.getElementById("conteudo")?.focus()}>Pular para o conteúdo</button>
      {rota !== "inicio" && <Barra rota={rota} />}
      <main id="conteudo" tabIndex={-1} key={rota} className="entrada">
        <Suspense fallback={<div className="carregando">Carregando…</div>}>
          <Pagina />
          <Chegou />
        </Suspense>
      </main>
    </>
  );
}
