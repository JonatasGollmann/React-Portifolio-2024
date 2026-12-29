import type { Largura } from "./animar";

const MEDIDAS: Record<Largura, string> = { mesa: "Computador, 1440 px", celular: "Celular, 390 px" };
// Uma lista de pedidos qualquer, com dados inventados: cliente, situação, data, itens e total.
const PEDIDOS: [string, "Novo" | "Aberto" | "Pronto", string, string, string][] = [
  ["Alice Prado", "Novo", "28/02", "3", "124,00"],
  ["Bento Reis", "Pronto", "12/02", "1", "38,90"],
  ["Caio Melo", "Aberto", "14/02", "2", "72,50"],
  ["Dora Lima", "Novo", "03/03", "5", "216,00"],
  ["Iara Nunes", "Pronto", "10/02", "4", "145,00"],
  ["Lia Rocha", "Novo", "26/02", "2", "98,00"],
  ["Otto Dias", "Aberto", "17/02", "1", "63,50"],
];
// Três pedidos de exemplo para a IA, cada um com o que sai dele.
const IA = [
  { nome: "Planejar", pede: "O que esta tela precisa mostrar?", faz: <>
    {["Situação com cor", "Filtro por período", "Total por pedido"].map((t, i) => <g key={t} className="ia-item"><rect x="8" y={8 + i * 36} width="24" height="24" rx="5" fill="#4b3fd8" /><path d={`M14 ${20 + i * 36}l5 5 8-9`} stroke="#fff" strokeWidth="3" /><text x="44" y={26 + i * 36}>{t}</text></g>)}
    <g className="ia-item"><rect x="8" y="126" width="224" height="126" rx="8" fill="#eceafd" /><path d="M20 142h54M176 142h44" stroke="#4b3fd8" strokeWidth="10" /></g>
    {[0, 1, 2].map((i) => <g key={i} className="ia-item"><path d={`M20 ${172 + i * 30}h66M184 ${172 + i * 30}h36`} stroke="#b9b4ee" strokeWidth="8" /><rect x="110" y={163 + i * 30} width="48" height="18" rx="4" fill={["#4b3fd8", "#e0a23a", "#2f8f63"][i]} /></g>)}
  </> },
  { nome: "Desenvolver", pede: "Monte a lista com a tabela padrão.", faz: <>
    <rect x="0" y="0" width="240" height="138" rx="8" fill="#171336" />
    {["<Tabela", "  :itens=\"pedidos\"", "  :colunas=\"colunas\"", "  por-pagina=\"20\"", "/>"].map((l, i) => <text key={l} className="ia-item ia-cod" x="14" y={27 + i * 24} fill={i % 4 ? "#f0dc9c" : "#cfcafb"}>{l}</text>)}
    <g className="ia-item"><rect x="8" y="150" width="224" height="24" rx="4" fill="#4b3fd8" /><path d="M20 162h40M104 162h34M184 162h34" stroke="#fff" strokeWidth="6" /></g>
    {[0, 1, 2].map((i) => <path key={i} className="ia-item" d={`M20 ${190 + i * 25}h62M104 ${190 + i * 25}h46M184 ${190 + i * 25}h30`} stroke="#b9b4ee" strokeWidth="8" />)}
  </> },
  { nome: "Otimizar", pede: "Por que ela demora para abrir?", faz: <>
    <text className="ia-item" x="8" y="26">Carregar tudo de uma vez</text>
    <g className="ia-item"><rect x="8" y="40" width="224" height="34" rx="6" fill="#eceafd" /><rect className="ia-barra" x="8" y="40" width="224" height="34" rx="6" fill="#e0a23a" /></g>
    <text className="ia-item" x="8" y="118">Carregar por página</text>
    <g className="ia-item"><rect x="8" y="132" width="224" height="34" rx="6" fill="#eceafd" /><rect className="ia-barra" x="8" y="132" width="62" height="34" rx="6" fill="#2f8f63" /></g>
    <g className="ia-item"><rect x="8" y="196" width="152" height="40" rx="6" fill="#d5efdf" /><path d="M22 216l7 7 12-14" stroke="#17603d" strokeWidth="4" /><text x="52" y="222" fill="#17603d">Abre antes</text></g>
  </> },
];
const Baixo = () => <svg className="baixo" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6" /></svg>;
const Cartao = ({ c, nome, valor, d }: { c: string; nome: string; valor: string; d: string }) => <div className={`t ${c}`}><p><span>{nome}</span><b>{valor}</b></p><svg viewBox="0 0 24 24"><path d={d} /></svg></div>;
const Seta = ({ nome, classe }: { nome: string; classe: string }) => <div className={`cursor ${classe}`}><svg viewBox="0 0 24 24"><path d="M4 3v16l4.5-4.5H16z" /></svg><span>{nome}</span></div>;

/** Desenho de uma tela genérica de pedidos, que não copia nenhuma tela real: vai do rascunho ao computador e ao celular, troca o visual antigo pelo novo e mostra a IA no trabalho. */
export default function Oficina({ largura }: { largura: Largura }) {
  return (
    <div className="palco" aria-hidden="true">
      <div className="tela mesa">
        <div className="t topo-t"><strong>Pedidos</strong><svg viewBox="0 0 24 24"><path d="M12 12a4 4 0 1 0 0-8a4 4 0 0 0 0 8zM4 21c0-4.5 3-7 8-7s8 2.5 8 7" /></svg></div>
        <Cartao c="c1" nome="Este mês" valor="128" d="M5 3h14v18H5zM9 8h6M9 12h6M9 16h3" />
        <Cartao c="c2" nome="Em aberto" valor="32" d="M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18zM12 7v5l3.5 2" />
        <Cartao c="c3" nome="Prontos" valor="96" d="M5 12.5l5 5 9-11" />
        <div className="t filtros"><em className="novo">Novo pedido</em><em>Situação<Baixo /></em><em className="so-mesa">Período<Baixo /></em><i>Limpar</i></div>
        <div className="t rol">
          <div className="cabeca"><span>Cliente</span><span>Situação</span><span className="ordena">Data<Baixo /></span><span className="so-mesa">Itens</span><span className="so-mesa">Total</span></div>
          {PEDIDOS.map(([nome, situacao, data, itens, total]) => (
            <div className="fila" key={nome}><b>{nome}</b><span className={`sit sit-${situacao.toLowerCase()}`}>{situacao}</span><span>{data}</span><span className="so-mesa">{itens}</span><span className="so-mesa">R$ {total}</span></div>
          ))}
        </div>
        <div className="t pe"><em className="apagado">Voltar</em><p><b>1</b><span>2</span></p><em>Próximo</em></div>
      </div>
      <div className="antiga">
        <p className="a-titulo">Sistema - [Cadastro de pedidos]<span>_</span><span>□</span><span>×</span></p>
        <p className="a-menu"><span>Arquivo</span><span>Cadastros</span><span>Movimento</span><span>Relatórios</span><span>Ajuda</span></p>
        <div className="a-campos"><span>Número:<s /></span><span>Cliente:<s /></span><span>Data:<s /></span><span>Situação:<s /></span></div>
        <div className="a-meio">
          <div className="a-grade"><p><b>NÚM</b><b>CLIENTE</b><b>TOTAL</b><b>DATA</b><b>ITENS</b></p>{PEDIDOS.map(([nome, , data, itens, total], i) => <p key={nome}>{[`001${i + 2}`, nome.toUpperCase(), total, data, itens].map((c, k) => <span key={k}>{c}</span>)}</p>)}</div>
          <div className="a-botoes"><span>Incluir</span><span>Alterar</span><span>Excluir</span><span>Imprimir</span><span>Sair</span></div>
        </div>
        <p className="a-pe"><span>F2 Pesquisar</span><span>F5 Gravar</span><span>7 registro(s)</span></p>
      </div>
      <div className="divisa"><b>Depois</b><b>Antes</b><svg viewBox="0 0 24 24"><path d="M9 6l-6 6 6 6M15 6l6 6-6 6" /></svg></div>
      <div className="bilhetes">
        <p>O que vem primeiro?</p><p>Quais filtros ajudam?</p><p>E no celular?</p>
        <svg className="lapis" viewBox="0 0 48 48"><path d="M4 44l4-14L32 6l10 10-24 24z" /><path className="l-ponta" d="M4 44l4-14 10 10z" /></svg>
      </div>
      <Seta nome="Jonatas" classe="cur-a" />
      <Seta nome="Equipe" classe="cur-b" />
      <div className="ia">
        {IA.map(({ nome, pede, faz }) => (
          <div key={nome} className="ia-passo"><b>{nome}</b><p className="ia-pede">{pede}</p><svg viewBox="0 0 240 260">{faz}</svg></div>
        ))}
      </div>
      <p className="recado">Ficou ótimo!</p>
      <p className={`regua ${largura}`}><span>{MEDIDAS[largura]}</span></p>
    </div>
  );
}
