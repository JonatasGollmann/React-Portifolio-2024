import { Github } from "lucide-react";
import { perfilGithub as perfil, pessoa, projetos } from "../conteudo";
import { CAPACETE } from "../shared/Capacete";
import { Arte } from "./Pecas";

/** As cores que o próprio GitHub usa para cada linguagem. */
const CORES: Record<string, string> = { TypeScript: "#3178c6", Python: "#3572a5", CSS: "#663399", PHP: "#4f5d95", JavaScript: "#f1e05a", Svelte: "#ff3e00", HTML: "#e34c26" };

/** Cartão do perfil. O avatar é o mesmo capacete da foto do GitHub, e cada quadradinho é um repositório. */
const Perfil = () => (
  <div className="perfil">
    <svg className="avatar" viewBox="-22 -22 144 144" aria-hidden="true"><path d={CAPACETE} /></svg>
    <div className="perfil-nome"><h3>{pessoa.nome} {pessoa.sobrenome}</h3><p>@{perfil.usuario}</p></div>
    <dl>
      <div><dt>Repositórios</dt><dd>{perfil.repositorios}</dd></div>
      <div><dt>No GitHub desde</dt><dd>{perfil.desde}</dd></div>
    </dl>
    <ul className="linguas" aria-label="Repositórios por linguagem">
      {perfil.linguagens.map(([l, n]) => <li key={l}><span aria-hidden="true">{Array.from({ length: n }, (_, i) => <i key={i} style={{ background: CORES[l] }} />)}</span>{l}<span className="sr-only">: {n}</span></li>)}
    </ul>
    <a href={pessoa.github} target="_blank" rel="noopener noreferrer"><Github aria-hidden="true" />Ver perfil<span className="sr-only"> no GitHub</span></a>
  </div>
);

/** Faixa curta com os projetos que têm desenho. Os demais ficam só no GitHub e no currículo. */
export default function Projetos() {
  return (
    <section className="pro" aria-label="Projetos no GitHub">
      <header className="pro-abre">
        <h2><Github className="gato" aria-hidden="true" /><span>Projetos no GitHub</span></h2>
      </header>
      <Perfil />
      <ul className="repos">
        {projetos.map((p) => p.objeto && (
          <li key={p.nome} className="repo">
            <Arte tipo={p.objeto} />
            <h3><a href={p.codigo} target="_blank" rel="noopener noreferrer">{p.nome}<span className="sr-only">, abrir no GitHub</span></a><span className="ir" aria-hidden="true"><b>Abrir</b><Github /></span></h3>
            <p>{p.descricao}</p>
            <p className="meta">{p.tecnologias.join(", ")}, {p.ano}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
