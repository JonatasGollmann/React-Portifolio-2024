/** Abas que enchem conforme a rolagem. Só aparecem com animação; no celular, apenas onde a tela também prende. */
export default function Abas({ nomes }: { nomes: string[] }) {
  return (
    <div className="abas" role="group" aria-label="Partes desta seção">
      {nomes.map((nome) => <button key={nome} type="button">{nome}<i aria-hidden="true"><b /></i></button>)}
    </div>
  );
}
