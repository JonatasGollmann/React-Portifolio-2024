import { useEffect } from "react";
import { curriculo, ferramentas, habilidades, pessoa } from "../conteudo";
import { CAPACETE } from "../shared/Capacete";
import { MARCA } from "../shared/Marca";
import "./curriculo.css";

// A estampa do site em nove azulejos: símbolo, fundo e desenho.
const AZULEJOS = [
  ["j", "#276d52", "#1a533e"], ["c", "#1a533e", "#2f7a5c"], ["j", "#2b6638", "#3f8439"],
  ["c", "#2b6638", "#3f8439"], ["j", "#1a533e", "#2f7a5c"], ["c", "#276d52", "#1a533e"],
  ["j", "#276d52", "#1a533e"], ["c", "#1a533e", "#2f7a5c"], ["j", "#2b6638", "#3f8439"],
];
const limpo = (url: string) => url.replace(/^https:\/\/(www\.)?|\/$/g, "");

/** Currículo de uma página, que só aparece ao imprimir. A ordem do código é a de leitura, para os sistemas que leem o PDF. */
export default function Curriculo() {
  // O navegador sugere o título da página como nome do arquivo.
  useEffect(() => {
    let titulo = "";
    const antes = () => { titulo = document.title; document.title = `Currículo ${pessoa.nome} ${pessoa.sobrenome}`; };
    const depois = () => { if (titulo) document.title = titulo; };
    window.addEventListener("beforeprint", antes);
    window.addEventListener("afterprint", depois);
    return () => { window.removeEventListener("beforeprint", antes); window.removeEventListener("afterprint", depois); };
  }, []);

  return (
    <div className="cv">
      <header className="cv-topo">
        {/* em SVG, o fundo sai no papel mesmo com "gráficos de segundo plano" desligado */}
        <svg className="cv-fundo" preserveAspectRatio="none" viewBox="0 0 10 10" aria-hidden="true"><rect width="10" height="10" fill="#1f5f47" /></svg>
        <div>
          <h1>{pessoa.nome} {pessoa.sobrenome}</h1>
          <p className="cv-papel">{pessoa.papel}</p>
          <p className="cv-contato"><a href={`mailto:${pessoa.email}`}>{pessoa.email}</a><a href={pessoa.linkedin}>{limpo(pessoa.linkedin)}</a><span>{curriculo.cidade}</span><a href={curriculo.site}>{limpo(curriculo.site)}</a><a href={pessoa.github}>{limpo(pessoa.github)}</a></p>
        </div>
        <svg className="cv-estampa" viewBox="0 0 300 300" aria-hidden="true">
          {AZULEJOS.map(([s, fundo, cor], i) => (
            <g key={i} transform={`translate(${(i % 3) * 100} ${Math.floor(i / 3) * 100})`}>
              <rect width="100.5" height="100.5" fill={fundo} />
              <path d={s === "j" ? MARCA : CAPACETE} fill={cor} transform={s === "j" ? "translate(24 24) scale(1.12)" : "translate(20 20) scale(.6)"} />
            </g>
          ))}
          {/* a primeira fileira vira a etiqueta do aviso */}
          <rect width="300" height="100.5" fill="#e2f3cd" />
        </svg>
        <p className="cv-aviso"><b>{curriculo.aviso[0]}</b><br />{curriculo.aviso[1]}</p>
      </header>

      <div className="cv-corpo">
        <div className="cv-principal">
          <section>
            <h2>Perfil</h2>
            <p>{curriculo.perfil}</p>
          </section>
          <section>
            <h2>Experiência</h2>
            {curriculo.experiencias.map((e) => (
              <article key={e.cargo}>
                <h3>{e.cargo}</h3>
                <p className="cv-data">{e.periodo}</p>
                <ul>{e.pontos.map((p) => <li key={p}>{p}</li>)}</ul>
              </article>
            ))}
          </section>
        </div>

        <div className="cv-lado">
          <section>
            <h2>Habilidades</h2>
            <ul className="cv-lista">{habilidades.map((h) => <li key={h}>{h}</li>)}</ul>
          </section>
          <section>
            <h2>Ferramentas</h2>
            <p>{ferramentas.join(", ")}</p>
          </section>
          <section>
            <h2>Formação</h2>
            <h3>{curriculo.formacao[0]}</h3>
            <p className="cv-data">{curriculo.formacao[1]}</p>
          </section>
          <section>
            <h2>Cursos</h2>
            {curriculo.cursos.map(([curso, onde]) => <article key={curso}><h3>{curso}</h3><p className="cv-data">{onde}</p></article>)}
          </section>
        </div>
      </div>
    </div>
  );
}
