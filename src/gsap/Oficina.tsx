import { PASSARO } from "../shared/Marca";
import type { Largura } from "./animar";

const MEDIDAS: Record<Largura, string> = { mesa: "Computador, 1440 px", tablet: "Tablet, 768 px", celular: "Celular, 390 px" };
// Dados inventados. Cliente, valor, vencimento, vendedor, dias sem vendas e se vence logo.
const CLIENTES: [string, string, string, string, string, boolean][] = [
  ["Alice Prado", "12,40", "28/02", "Rita", "5", false],
  ["Bento Reis", "38,90", "12/02", "Paulo", "9", true],
  ["Caio Melo", "7,25", "14/02", "Rita", "3", true],
  ["Dora Lima", "21,60", "03/03", "—", "2", false],
  ["Iara Nunes", "45,00", "10/02", "Paulo", "14", true],
  ["Lia Rocha", "9,80", "26/02", "Rita", "6", false],
  ["Otto Dias", "16,35", "17/02", "—", "11", true],
];
const IA = [["Planejar", "destacar quem vence em 15 dias"], ["Desenvolver", "reaproveitar a tabela padrão"], ["Otimizar", "carregar a lista por página"]];
const Baixo = () => <svg className="baixo" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6" /></svg>;
const Cartao = ({ c, nome, valor, d }: { c: string; nome: string; valor: string; d: string }) => <div className={`t ${c}`}><p><span>{nome}</span><b>{valor}</b></p><svg viewBox="0 0 24 24"><path d={d} /></svg></div>;
const Seta = ({ nome, classe }: { nome: string; classe: string }) => <div className={`cursor ${classe}`}><svg viewBox="0 0 24 24"><path d="M4 3v16l4.5-4.5H16z" /></svg><span>{nome}</span></div>;

/** Desenho de um relatório de cashback, com dados inventados: vai do rascunho às três larguras, troca o visual antigo pelo novo, quebra e é consertada. */
export default function Oficina({ largura }: { largura: Largura }) {
  return (
    <div className="palco" aria-hidden="true">
      <div className="tela mesa">
        <div className="t topo-t"><strong>Relatório de cashback<span className="so-largo"> por cliente</span></strong><svg viewBox="0 0 1600 1010"><path d={PASSARO} /></svg></div>
        <Cartao c="c1" nome="Com cashback" valor="12 pessoas" d="M9 11a3.5 3.5 0 1 0 0-7a3.5 3.5 0 0 0 0 7zM2.5 20c0-4 2.5-6 6.5-6s6.5 2 6.5 6M16 4.5a3.5 3.5 0 0 1 0 6M18.5 14.5c2 .9 3 2.7 3 5.5" />
        <Cartao c="c2" nome="A ser resgatado" valor="R$ 186,40" d="M12 3v18M16.5 7c-1-1.3-2.6-2-4.5-2-2.6 0-4.5 1.3-4.5 3.4 0 4.8 9.3 2.2 9.3 7 0 2.2-2 3.6-4.8 3.6-2.2 0-4-.8-5-2.3" />
        <Cartao c="c3" nome="Vence em 15 dias" valor="5 pessoas" d="M4 6h16v14H4zM4 11h16M8 3v5M16 3v5" />
        <div className="t filtros"><em>Exportar</em><em>Cliente<Baixo /></em><em className="so-mesa">Vendedor<Baixo /></em><i>Limpar filtros</i></div>
        <div className="t rol">
          <div className="cabeca"><span>Cliente</span><span>Valor</span><span className="vence">Vence<Baixo /></span><span /><span className="so-mesa">Vendedor</span><span className="so-mesa">Dias sem vendas</span></div>
          {CLIENTES.map(([nome, valor, vence, vendedor, dias, logo]) => (
            <div className="fila" key={nome}><b>{nome}</b><span>R$ {valor}</span><span className={logo ? "logo" : undefined}>{vence}</span><svg viewBox="0 0 24 24"><path d="M4 20l1.2-4A8.5 8.5 0 1 1 8.3 19zM9 9c0 3.5 2.5 6 6 6" /></svg><span className="so-mesa">{vendedor}</span><span className="so-mesa">{dias}</span></div>
          ))}
        </div>
        <div className="t pe"><em className="apagado">Voltar</em><p><b>1</b><span>2</span></p><em>Próximo</em></div>
      </div>
      <div className="antiga">
        <p className="a-titulo">Relatórios - [Cashback por cliente]<span>_</span><span>□</span><span>×</span></p>
        <p className="a-menu"><span>Arquivo</span><span>Cadastros</span><span>Movimento</span><span>Relatórios</span><span>Ajuda</span></p>
        <div className="a-campos"><span>Código:<s /></span><span>Cliente:<s /></span><span>Data:<s /></span><span>Vendedor:<s /></span></div>
        <div className="a-meio">
          <div className="a-grade"><p><b>CÓD</b><b>CLIENTE</b><b>VALOR</b><b>VENCTO</b><b>DIAS</b></p>{CLIENTES.map(([nome, valor, vence, , dias], i) => <p key={nome}>{[`001${i + 2}`, nome.toUpperCase(), valor, vence, dias].map((c, k) => <span key={k}>{c}</span>)}</p>)}</div>
          <div className="a-botoes"><span>Incluir</span><span>Alterar</span><span>Excluir</span><span>Imprimir</span><span>Sair</span></div>
        </div>
        <p className="a-pe"><span>F2 Pesquisar</span><span>F5 Gravar</span><span>7 registro(s)</span></p>
      </div>
      <div className="divisa"><b>Depois</b><b>Antes</b><svg viewBox="0 0 24 24"><path d="M9 6l-6 6 6 6M15 6l6 6-6 6" /></svg></div>
      <div className="bilhetes">
        <p>Quem tem cashback?</p><p>Quanto falta resgatar?</p><p>Quem vence primeiro?</p>
        <svg className="lapis" viewBox="0 0 48 48"><path d="M4 44l4-14L32 6l10 10-24 24z" /><path className="l-ponta" d="M4 44l4-14 10 10z" /></svg>
      </div>
      <div className="codigo">
        <p>cartao.scss</p>
        <code>.cartao {"{"}</code><code>  display: flex;</code><code className="ruim">  width: 420px;</code><code className="bom">  width: 100%;</code><code>{"}"}</code>
      </div>
      <svg className="inseto" viewBox="0 0 60 60"><path className="patas" d="M18 24L8 18M17 33H5M18 42L8 49M42 24l10-6M43 33h12M42 42l10 7M25 13l-5-7M35 13l5-7" /><path d="M24 12h12l6 8v20l-7 9H25l-7-9V20z" /><path className="risco" d="M30 22v26M19 22h22" /></svg>
      <p className="aviso"><svg viewBox="0 0 24 24"><path d="M5 12.5l5 5 9-11" /></svg>Corrigido</p>
      <Seta nome="Jonatas" classe="cur-a" />
      <Seta nome="Equipe" classe="cur-b" />
      <div className="ia">
        <p className="ia-pede">Como melhorar este relatório?</p>
        <ul>{IA.map(([o, q]) => <li key={o}><svg viewBox="0 0 24 24"><path d="M5 12.5l5 5 9-11" /></svg><b>{o}</b><span>{q}</span></li>)}</ul>
      </div>
      <p className="recado">Ficou ótimo!</p>
      <p className={`regua ${largura}`}><span>{MEDIDAS[largura]}</span></p>
    </div>
  );
}
