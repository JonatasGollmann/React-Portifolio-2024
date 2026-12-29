import { useEffect, useState } from "react";

export type Rota = "inicio" | "blokoto" | "marca";

/** Rota por hash, que funciona em qualquer hospedagem estática. */
const ler = (): Rota => (["blokoto", "marca"] as const).find((r) => window.location.hash.startsWith(`#/${r}`)) ?? "inicio";

export function useRota(): Rota {
  const [rota, setRota] = useState(ler);
  useEffect(() => {
    const aoMudar = () => setRota(ler());
    window.addEventListener("hashchange", aoMudar);
    return () => window.removeEventListener("hashchange", aoMudar);
  }, []);
  return rota;
}

/** Seção que a página inicial deve mostrar ao abrir, quando se vem de outra página pelo menu. */
export const destino = { id: "" };

export const semMovimento = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
