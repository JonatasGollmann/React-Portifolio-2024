import { useEffect, useRef, useState } from "react";
import { Check, Copy, FileText, Github, Linkedin, Shapes } from "lucide-react";
import { convite, pessoa } from "../conteudo";
import { Malha } from "./Estampa";

/** Fecha a página como ela abre: a estampa do J e do capacete, o convite por cima e um painel para falar comigo. */
export default function Contato() {
  const secao = useRef<HTMLElement>(null);
  const espera = useRef(0);
  const [aviso, setAviso] = useState<"" | "copiado" | "falhou">("");
  useEffect(() => () => window.clearTimeout(espera.current), []);

  const copiar = async () => {
    let deu = true;
    try { await navigator.clipboard.writeText(pessoa.email); } catch { deu = false; }
    // sem permissão para copiar, deixa o endereço selecionado para a pessoa copiar
    if (!deu) window.getSelection()?.selectAllChildren(secao.current!.querySelector(".email")!);
    else secao.current!.dispatchEvent(new Event("copiou"));
    setAviso(deu ? "copiado" : "falhou");
    window.clearTimeout(espera.current);
    espera.current = window.setTimeout(() => setAviso(""), 2600);
  };

  return (
    <section ref={secao} id="contato" className="con" aria-label="Contato">
      <div className="estampa" aria-hidden="true"><Malha /></div>
      <div className="con-convite">
        <h2 aria-label="Vamos conversar"><span className="estica" aria-hidden="true">Vamos conversar</span></h2>
        <p>{convite}</p>
      </div>
      <div className="fale">
        <div className="fale-linha">
          <a className="email" href={pessoa.mailto}>{pessoa.email}</a>
          <button className="fale-copiar" onClick={copiar}>
            {aviso === "copiado" ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
            <span role="status">{aviso === "copiado" ? "Copiado!" : aviso ? "Selecionado" : "Copiar e-mail"}</span>
          </button>
        </div>
        <div className="fale-links">
          <a href={pessoa.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin aria-hidden="true" />LinkedIn</a>
          <a href={pessoa.github} target="_blank" rel="noopener noreferrer"><Github aria-hidden="true" />GitHub</a>
          <button onClick={() => window.print()}><FileText aria-hidden="true" />Currículo em PDF</button>
          <a href="#/marca"><Shapes aria-hidden="true" />Kit de marca</a>
        </div>
      </div>
    </section>
  );
}
