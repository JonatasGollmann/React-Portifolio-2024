import { ReactNode, useEffect, useRef, useState } from "react";
import painel from "../assets/blokoto/painel.webp";
import editor from "../assets/blokoto/editor-colaborativo.webp";
import mundos from "../assets/blokoto/mundos.webp";
import portais from "../assets/blokoto/portais.webp";
import domAlberto from "../assets/dom-alberto.webp";
import logoBlokoto from "../assets/blokoto_logo.svg";
import { convite, exp, experiencias, ferramentas, habilidades, pessoa, projetos } from "../conteudo";
import Marca, { MARCA, PASSARO } from "../shared/Marca";
import { destino, semMovimento } from "../shared/rota";
import { animar, trocarTela, type Largura } from "./animar";
import { Arte, RascunhoPainel, RascunhoSite } from "./Pecas";
import { gsap, ScrollTrigger, useGSAP } from "./plugins";
import "./gsap.css";

const Externo = ({ href, children }: { href: string; children: ReactNode }) => <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>;
const CURSOR = "M2 2L2 25L8.5 19L13 29L17.5 27L13 17.500L22 17Z";
const Cursor = () => <svg className="cursor" viewBox="0 0 26 32" aria-hidden="true"><path d={CURSOR} /></svg>;

/** Texto selecionado, como em uma ferramenta de design. */
const Selecao = ({ children, puxar }: { children: string; puxar?: boolean }) => (
  <span className="selecao"><span className="estica">{children}</span><i aria-hidden="true" /><i aria-hidden="true" /><i aria-hidden="true" /><i aria-hidden="true" className={puxar ? "puxador" : ""} /><Cursor /></span>
);

const Pontos = ({ itens }: { itens: string[] }) => <ul className="pontos">{itens.map((p) => <li key={p}>{p}</li>)}</ul>;

/** Onde cada tecnologia aparece neste portfólio. */
const onde = (t: string) => [...experiencias.filter((e) => e.tecnologias.includes(t)).map((e) => e.empresa), ...projetos.filter((p) => p.tecnologias.includes(t)).map((p) => p.nome)];

const LARGURAS: [Largura, string][] = [["mesa", "Computador"], ["tablet", "Tablet"], ["celular", "Celular"]];

export default function Gsap() {
  const raiz = useRef<HTMLDivElement>(null);
  const [largura, setLargura] = useState<Largura>("mesa");

  useGSAP(() => animar(raiz.current!, setLargura), { scope: raiz });

  // Vindo de outra página pelo menu: abre direto na seção pedida, depois que os trechos fixados foram medidos.
  useEffect(() => {
    let vivo = true;
    document.fonts.ready.then(() => {
      const alvo = vivo && destino.id && document.getElementById(destino.id);
      if (!alvo) return;
      destino.id = "";
      ScrollTrigger.refresh();
      window.scrollTo(0, alvo.getBoundingClientRect().top + window.scrollY);
    });
    return () => { vivo = false; };
  }, []);

  const ir = (id: string) => {
    const y = id ? document.getElementById(id)!.getBoundingClientRect().top + window.scrollY : 0;
    if (semMovimento()) window.scrollTo(0, y);
    else gsap.to(window, { scrollTo: { y, autoKill: true }, duration: 1.1, ease: "power3.inOut" });
  };
  const blokoto = exp("blokoto"), saude = exp("saude"), awise = exp("awise");

  return (
    <div ref={raiz} className="g">
      <header className="topo">
        <button className="marca" onClick={() => ir("")} aria-label="Jonatas Gollmann, início"><Marca /></button>
        <nav aria-label="Principal">
          <button onClick={() => ir("trabalho")}>Trabalho</button>
          <button onClick={() => ir("projetos")}>Projetos</button>
          <button onClick={() => ir("contato")}>Contato</button>
          <a href="#/blokoto">Blokoto</a>
          <span className="andamento" aria-hidden="true" />
        </nav>
      </header>

      <section className="abre">
        <h1 aria-label={`${pessoa.nome} ${pessoa.sobrenome}`}>
          <span className="linha estica" aria-hidden="true">{pessoa.nome}</span>
          <span className="linha" aria-hidden="true"><Selecao puxar>{pessoa.sobrenome}</Selecao></span>
        </h1>
        <div className="abre-papel"><p>{pessoa.papel}</p><p>{pessoa.resumo}</p></div>
        <div className="janelas" aria-hidden="true">
          <div className="janela j1"><RascunhoSite /><img className="real" src={domAlberto} width="1440" height="900" alt="" /></div>
          <div className="janela j3"><img className="real" src={editor} width="1600" height="905" alt="" /></div>
          <div className="janela j2"><RascunhoPainel /><img className="real" src={painel} width="1275" height="680" alt="" /></div>
        </div>
      </section>

      <section className="sobre" aria-label="Sobre">
        <p className="frase">{pessoa.sobre[0]}</p>
        <p className="corrido">{pessoa.sobre[1]}</p>
      </section>

      <div id="trabalho">
        <section className="blk" aria-label="Blokoto">
          <div className="dizer">
            <h2><img src={logoBlokoto} alt="Blokoto" /></h2>
            <p className="meta">{blokoto.cargo}, {blokoto.periodo}</p>
            <p>{blokoto.resumo}</p>
            <Pontos itens={blokoto.pontos} />
            <a className="acao" href="#/blokoto">Conhecer o Blokoto</a>
          </div>
          <div className="mosaico">
            <div className="peca painel"><RascunhoPainel /><img className="real" src={painel} width="1275" height="680" alt="Painel administrativo do Blokoto, com usuários, suporte, ferramentas, time e mensagens" /><span className="varre" aria-hidden="true" /></div>
            <img className="peca jogo" src={editor} width="1600" height="905" alt="Ilha do Blokoto vista de cima, com árvores e uma montanha" />
            <img className="peca jogo" src={mundos} width="1536" height="1024" alt="Três mundos do Blokoto em cores diferentes" />
            <img className="peca jogo" src={portais} width="1000" height="752" alt="Personagem do Blokoto entre dois portais azuis" />
          </div>
        </section>
      </div>

      <div>
        <section className="sau" aria-label="Secretaria de Saúde">
          <div className="faixa" aria-hidden="true"><p>Tempo de resposta aos chamados técnicos</p></div>
          <div className="livre">
            <p className="conta"><span className="sr-only">90%</span><span aria-hidden="true"><b className="n">90</b>%</span></p>
            <p className="menos">menos tempo de resposta aos chamados técnicos</p>
            <div className="sau-texto">
              <div><h2>{saude.empresa}</h2><p className="meta">{saude.cargo}<br />{saude.periodo}</p></div>
              <div><p>{saude.resumo}</p><Pontos itens={saude.pontos.slice(1)} /></div>
            </div>
          </div>
        </section>
      </div>

      <div id="awise">
        <section className="awi" aria-label="Awise">
          <div className="dizer">
            <h2>{awise.empresa}</h2>
            <p className="meta">{awise.cargo}, {awise.periodo.toLowerCase()}</p>
            <p>{awise.resumo}</p>
            <Pontos itens={awise.pontos} />
          </div>
          <div className="oficina">
            <div className="larguras" role="group" aria-label="Largura da tela de exemplo">
              {LARGURAS.map(([l, nome]) => <button key={l} aria-pressed={largura === l} onClick={() => trocarTela(raiz.current!, l, setLargura)}>{nome}</button>)}
            </div>
            <div className="palco" aria-hidden="true">
              <div className="tela mesa">
                <div className="t topo-t"><svg viewBox="0 0 1600 1010"><path d={PASSARO} /></svg><s /><s /><s /></div>
                <div className="t lado"><s /><s /><s /><s /></div>
                <div className="t capa"><s /><s /><em /></div>
                <div className="t c1"><svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="14" /><path d="M20 6a14 14 0 0 1 14 14" /></svg><s /><s /></div>
                <div className="t c2"><svg viewBox="0 0 40 40"><path d="M5 30l9-11 8 6 13-16" /></svg><s /><s /></div>
                <div className="t c3"><svg viewBox="0 0 40 40"><path d="M7 33V21M16 33V11M25 33V17M34 33V7" /></svg><s /><s /></div>
                <div className="t rol"><s /><s /><s /></div>
              </div>
            </div>
          </div>
        </section>
      </div>

      <div id="projetos">
        <section className="pro" aria-label="Projetos">
          <div className="trilho">
            <div className="pro-abre"><h2>Projetos</h2><p>Telas ilustrativas, com dados de exemplo.</p></div>
            {projetos.map((p) => (
              <article key={p.nome} className="projeto">
                <Arte tipo={p.objeto} />
                <div className="legenda">
                  <h3>{p.nome}</h3>
                  <div><p>{p.descricao}</p><p className="meta">{p.tecnologias.join(", ")}, {p.ano}</p></div>
                  <Externo href={p.codigo}>Ver código<span className="sr-only"> de {p.nome}</span></Externo>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>

      <section className="hab" aria-label="Habilidades">
        <h2>No dia a dia</h2>
        <ul>{habilidades.map((h) => <li key={h}><span className="tec">{h}</span><span className="onde">{onde(h).join(", ")}</span></li>)}</ul>
        <p>Também uso {ferramentas.slice(0, -1).join(", ")} e {ferramentas[ferramentas.length - 1]}.</p>
      </section>

      <section id="contato" className="con" aria-label="Contato">
        <h2 aria-label="Vamos conversar"><span className="linha estica" aria-hidden="true">Vamos</span><span className="linha" aria-hidden="true"><Selecao>conversar</Selecao></span></h2>
        <div className="con-corpo">
          <p>{convite}</p>
          <div>
            <a className="email" href={pessoa.mailto}>{pessoa.email}</a>
            <p className="elos"><Externo href={pessoa.linkedin}>LinkedIn</Externo><Externo href={pessoa.github}>GitHub</Externo><button onClick={() => window.print()}>Currículo em PDF</button></p>
          </div>
          <svg className="selo" viewBox="-1 -1 51 51" aria-hidden="true"><path d={MARCA} /></svg>
        </div>
      </section>

      <div className="cv">
        <h1>{pessoa.nome} {pessoa.sobrenome}</h1>
        <p>{pessoa.papel}. {pessoa.email}, {pessoa.linkedin.replace(/^https:\/\/www\.|\/$/g, "")}, {pessoa.github.replace("https://", "")}</p>
        <p>{pessoa.sobre[1]}</p>
        <h2>Experiência</h2>
        {experiencias.map((e) => <div key={e.id}><h3>{e.empresa}</h3><p>{e.cargo}, {e.periodo.toLowerCase()}. {e.resumo}</p><ul>{e.pontos.map((p) => <li key={p}>{p}</li>)}</ul></div>)}
        <h2>Projetos</h2>
        {projetos.map((p) => <p key={p.nome}><b>{p.nome}</b> ({p.tecnologias.join(", ")}, {p.ano}). {p.descricao}</p>)}
        <h2>Habilidades</h2>
        <p>{[...habilidades, ...ferramentas].join(", ")}.</p>
      </div>
    </div>
  );
}
