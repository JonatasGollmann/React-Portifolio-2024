import { useEffect, useState } from "react";
import { cobrir, tirarCarga } from "./carga";

export type Rota = "inicio" | "marca";

/** Rota por hash, que funciona em qualquer hospedagem estática. */
const ler = (): Rota => window.location.hash.startsWith("#/marca") ? "marca" : "inicio";

export function useRota(): Rota {
  const [rota, setRota] = useState(ler);
  useEffect(() => {
    let atual = ler(), vivo = true;
    const aoMudar = () => {
      if (ler() === atual) return;
      cobrir().then(() => {
        if (!vivo) return;
        // Quem voltou atrás no meio do caminho continua na mesma página.
        if (ler() === atual) { tirarCarga(); return; }
        atual = ler();
        setRota(atual);
      });
    };
    window.addEventListener("hashchange", aoMudar);
    return () => { vivo = false; window.removeEventListener("hashchange", aoMudar); };
  }, []);
  return rota;
}

/** Seção que a página inicial deve mostrar ao abrir, quando se vem de outra página pelo menu. */
export const destino = { id: "" };

export const semMovimento = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
