import Marca from "./Marca";
import { destino, type Rota } from "./rota";

const secoes = [
  { id: "trabalho", nome: "Trabalho" },
  { id: "projetos", nome: "Projetos" },
  { id: "contato", nome: "Contato" },
];

/** Menu das páginas internas: leva de volta às seções da página inicial. */
export default function Barra({ rota }: { rota: Rota }) {
  return (
    <header className="barra">
      <a className="barra-marca" href="#/" aria-label="Jonatas Gollmann, início"><Marca /></a>
      <nav aria-label="Principal">
        {secoes.map((s) => <a key={s.id} href="#/" onClick={() => { destino.id = s.id; }}>{s.nome}</a>)}
        <a href="#/blokoto" aria-current={rota === "blokoto" ? "page" : undefined}>Blokoto</a>
      </nav>
    </header>
  );
}
