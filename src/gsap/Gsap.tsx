import { ReactNode, useEffect, useRef, useState } from "react";
import { Github, Linkedin, Mail } from "lucide-react";
import logoBlokoto from "../assets/blokoto_logo.svg";
import { convite, exp, experiencias, ferramentas, habilidades, jogo, pessoa, projetos } from "../conteudo";
import { CORUJA } from "../shared/coruja";
import Marca, { MARCA, PASSARO } from "../shared/Marca";
import { destino, semMovimento } from "../shared/rota";
import { animar, type Largura } from "./animar";
import { LETRAS, noInicio } from "./abertura";
import { desenhoInicial } from "./azulejos";
import Estampa from "./Estampa";
import { Arte } from "./Pecas";
import Abas from "./Abas";
import Brasao from "./Brasao";
import Chamados from "./Chamados";
import { Chao, Vitrine } from "./Mundo";
import Oficina from "./Oficina";
import Retrato from "./Retrato";
import { manterLugar, voltarAoLugar } from "./lugar";
import { gsap, ScrollTrigger, useGSAP } from "./plugins";
import "./gsap.css";

const Externo = ({ href, children }: { href: string; children: ReactNode }) => <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>;

/** Onde cada tecnologia aparece neste portfólio. */
const onde = (t: string) => [...experiencias.filter((e) => e.tecnologias.includes(t)).map((e) => e.empresa), ...projetos.filter((p) => p.tecnologias.includes(t)).map((p) => p.nome)];

export default function Gsap() {
  const raiz = useRef<HTMLDivElement>(null);
  const [largura, setLargura] = useState<Largura>("mesa");

  useGSAP(() => animar(raiz.current!, setLargura), { scope: raiz });

  // Vindo de outra página pelo menu: abre direto na seção pedida, depois que os trechos fixados foram medidos.
  useEffect(() => {
    let vivo = true;
    document.fonts.ready.then(() => {
      const alvo = vivo && destino.id && document.getElementById(destino.id);
      if (!alvo) { if (vivo) voltarAoLugar(); return; }
      destino.id = "";
      ScrollTrigger.refresh();
      window.scrollTo(0, alvo.getBoundingClientRect().top + window.scrollY);
    });
    return () => { vivo = false; };
  }, []);

  useEffect(manterLugar, []);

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
        <Estampa />
        <h1 aria-label={`${pessoa.nome} ${pessoa.sobrenome}`}>
          <span className="nome" aria-hidden="true">{LETRAS.map((l, i) => <span key={i} className={noInicio(i) ? "letra" : "letra fora"}><span>{l}</span></span>)}</span>
          <span className="medida" aria-hidden="true" />
        </h1>
        <div className="abre-base">
          <p className="abre-texto"><b>{pessoa.nome} {pessoa.sobrenome}</b><br />{pessoa.papel}</p>
          <nav className="abre-links" aria-label="Redes e e-mail">
            <Externo href={pessoa.linkedin}><Linkedin aria-hidden="true" />LinkedIn</Externo>
            <Externo href={pessoa.github}><Github aria-hidden="true" />GitHub</Externo>
            <a href={pessoa.mailto}><Mail aria-hidden="true" />E-mail</a>
          </nav>
          <p className="abre-texto">{pessoa.resumo}</p>
        </div>
      </section>

      <section className="sobre" aria-label="Sobre">
        <div className="emenda" aria-hidden="true">
          {Array.from({ length: 24 }, (_, i) => <svg key={i} viewBox="0 0 100 100"><use href={`#az${desenhoInicial(i, 1)}`} /></svg>)}
        </div>
        <div className="sobre-texto">
          <p className="frase">{pessoa.sobre[0]}</p>
          <p className="corrido">{pessoa.sobre[1]}</p>
          <dl className="agora" aria-label="Agora">{pessoa.agora.map(([o, q]) => <div key={o}><dt>{o}</dt><dd>{q}</dd></div>)}</dl>
        </div>
        <Retrato />
      </section>

      <div id="trabalho">
        <section className="awi" aria-label="Awise">
          <svg className="rastro" aria-hidden="true"><path /><path /></svg>
          <div className="dizer">
            <h2 className="awi-nome"><svg className="passaro" viewBox="60 60 1480 890" aria-hidden="true"><path d={CORUJA.corpo} /><path className="asa" d={CORUJA.asa} /></svg><span className="awi-letras">{awise.empresa}</span></h2>
            <p className="blk-frase">{awise.resumo.split(". ")[0]}.</p>
            <p>{awise.resumo.split(". ").slice(1).join(". ")}</p>
            <p className="meta">{awise.cargo}, {awise.periodo.toLowerCase()}</p>
            <a className="acao acao-a" href="https://www.useawise.com/" target="_blank" rel="noopener noreferrer">
              Conhecer a Awise
              <span className="acao-icone" aria-hidden="true"><svg viewBox="60 60 1480 890"><path d={PASSARO} /></svg></span>
            </a>
          </div>
          <div className="vitrine oficina">
            <Abas nomes={awise.etapas!} />
            <Oficina largura={largura} />
            <p className="sr-only">A tela é ilustrativa, com dados de exemplo.</p>
            <dl className="cenas">
              {awise.pontos.map((p, i) => <div key={p} className="cena legenda-a"><dt>{awise.etapas![i]}</dt><dd>{p}</dd></div>)}
            </dl>
          </div>
        </section>
      </div>

      <div className="solo"><Chao /></div>

      <div>
        <section className="blk" aria-label="Blokoto">
          <div className="dizer">
            <h2><img src={logoBlokoto} alt="Blokoto" /></h2>
            <p className="blk-frase">{jogo.frase}</p>
            <p>{jogo.texto}</p>
            <p>{jogo.papel}</p>
            <p className="meta">{blokoto.cargo}, {blokoto.periodo}</p>
            <a className="acao" href="#/blokoto">
              Conhecer o Blokoto
              <span className="acao-icone" aria-hidden="true">
                <svg viewBox="0 0 24 24"><path className="a-cabeca" d="M7 3.5h10v10H7z" /><path className="a-olhos" d="M10 7.5v2M14 7.5v2" /><path className="a-ombros" d="M4 21.5v-2l2.5-2.5h11l2.5 2.5v2" /></svg>
              </span>
            </a>
          </div>
          <Vitrine />
        </section>
      </div>

      <div>
        <section className="sau" aria-label="Secretaria de Saúde">
          <div className="dizer">
            <Brasao />
            <h2>{saude.empresa}</h2>
            <p className="blk-frase">{saude.resumo.split(". ")[0]}.</p>
            <p>{saude.resumo.split(". ").slice(1).join(". ")}</p>
            <p className="meta">{saude.cargo}<br />{saude.periodo}</p>
          </div>
          <div className="vitrine">
            <Abas nomes={saude.etapas!} />
            <div className="cenas">
              {saude.pontos.map((p, i) => (
                <figure key={p} className="cena">
                  <Chamados etapa={i} />
                  <figcaption><strong>{saude.etapas![i]}</strong><span>{p}{i === 0 && " De cada dez minutos de espera, sobrou um."}</span></figcaption>
                </figure>
              ))}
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
        <h2 aria-label="Vamos conversar"><span className="linha estica" aria-hidden="true">Vamos</span><span className="linha" aria-hidden="true"><span className="estica">conversar</span></span></h2>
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
        <p>{pessoa.agora.map(([o, q]) => `${o}: ${q}`).join(". ")}.</p>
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
