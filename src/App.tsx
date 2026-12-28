import { lazy, Suspense, useEffect } from "react";
import Barra from "./shared/Barra";
import { useRota } from "./shared/rota";

const Inicio = lazy(() => import("./gsap/Gsap"));
const Blokoto = lazy(() => import("./blokoto/Blokoto"));

export default function App() {
  const rota = useRota();
  useEffect(() => {
    document.title = rota === "blokoto" ? "Blokoto, por Jonatas Gollmann" : "Jonatas Gollmann, desenvolvedor";
    window.scrollTo(0, 0);
  }, [rota]);

  return (
    <>
      <button className="pular" onClick={() => document.getElementById("conteudo")?.focus()}>Pular para o conteúdo</button>
      {rota === "blokoto" && <Barra />}
      <main id="conteudo" tabIndex={-1} key={rota} className="entrada">
        <Suspense fallback={<div className="carregando">Carregando…</div>}>
          {rota === "blokoto" ? <Blokoto /> : <Inicio />}
        </Suspense>
      </main>
    </>
  );
}
