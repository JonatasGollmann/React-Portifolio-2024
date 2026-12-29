import { ReactNode, useEffect, useRef, useState } from "react";
import { Briefcase, Github, GraduationCap, Linkedin, Mail, Music, Sparkles } from "lucide-react";
import logoBlokoto from "../assets/blokoto_logo.svg";
import { diaADia, exp, experiencias, ferramentas, habilidades, jogo, pessoa, projetos } from "../conteudo";
import { CORUJA } from "../shared/coruja";
import Marca, { PASSARO } from "../shared/Marca";
import { cargaSaindo } from "../shared/carga";
import { destino, semMovimento } from "../shared/rota";
import { animar, type Largura } from "./animar";
import { LETRAS, noInicio } from "./abertura";
import { desenhoInicial } from "./azulejos";
import Estampa from "./Estampa";
import Abas from "./Abas";
import Brasao from "./Brasao";
import Chamados from "./Chamados";
import Contato from "./Contato";
import Curriculo from "./Curriculo";
import { Chao, Vitrine } from "./Mundo";
import Oficina from "./Oficina";
import Projetos from "./Projetos";
import Retrato from "./Retrato";
import { manterLugar, voltarAoLugar } from "./lugar";
import { gsap, ScrollTrigger, useGSAP } from "./plugins";
import "./gsap.css";

/** Um ícone para cada item de pessoa.agora, na mesma ordem. */
const AGORA = [Briefcase, GraduationCap, Sparkles, Music];

const Externo = ({ href, children }: { href: string; children: ReactNode }) => <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>;

/** A primeira frase aparece sempre; o resto fica para telas com espaço. */
const Texto = ({ children: t }: { children: string }) => { const i = t.indexOf(". ") + 1; return <p>{i ? t.slice(0, i) : t}{i > 0 && <span className="mais">{t.slice(i)}</span>}</p>; };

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
      const parar = () => { if (vivo) window.scrollTo(0, alvo.getBoundingClientRect().top + window.scrollY); };
      parar();
      // Quando a cortina abre, os trechos fixados são medidos de novo e a seção pode ter andado.
      cargaSaindo.then(parar);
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
          <p className="abre-texto"><b>{pessoa.nome} {pessoa.sobrenome}</b><br />{pessoa.papel.replace(" na ", " na\u00a0")}</p>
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
          <dl className="agora" aria-label="Agora">{pessoa.agora.map(([o, q], i) => { const Icone = AGORA[i]; return <div key={o}><dt><Icone aria-hidden="true" />{o}</dt><dd>{q}</dd></div>; })}</dl>
        </div>
        <Retrato />
      </section>

      <div id="trabalho">
        <section className="awi" aria-label="Awise">
          <svg className="rastro" aria-hidden="true"><path /><path /></svg>
          <div className="dizer">
            <h2 className="awi-nome"><svg className="passaro" viewBox="60 60 1480 890" aria-hidden="true"><path d={CORUJA.corpo} /><path className="asa" d={CORUJA.asa} /></svg><span className="awi-letras">{awise.empresa}</span></h2>
            <p className="blk-frase">{awise.resumo.split(". ")[0]}.</p>
            <Texto>{awise.resumo.split(". ").slice(1).join(". ")}</Texto>
            <p className="meta"><span className="so-cel">Sistema de gestão para lojas</span>{awise.cargo}, {awise.periodo.toLowerCase()}</p>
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
              {awise.etapas!.map((e, i) => <div key={e} className="cena legenda-a"><dt>{e}</dt><dd>{awise.pontos[i]}</dd></div>)}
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
            <Texto>{jogo.texto}</Texto>
            <p className="mais">{jogo.papel}</p>
            <p className="meta">{blokoto.cargo}, {blokoto.periodo}</p>
            <a className="acao" href="https://www.blokoto.com/" target="_blank" rel="noopener noreferrer">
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
            <Texto>{saude.resumo.split(". ").slice(1).join(". ")}</Texto>
            <p className="meta">{saude.cargo}<br />{saude.periodo}</p>
          </div>
          <div className="vitrine">
            <Abas nomes={saude.etapas!} />
            <div className="cenas">
              {saude.pontos.map((p, i) => (
                <figure key={p} className="cena">
                  <Chamados etapa={i} />
                  <figcaption><strong>{saude.etapas![i]}</strong><span>{p}</span></figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      </div>

      <div id="projetos">
        <Projetos />
      </div>

      <section className="hab" aria-label="No dia a dia">
        <header><h2>No dia a dia</h2><p>{diaADia}</p></header>
        <ul>{habilidades.map((h) => <li key={h}><span className="tec">{h}</span><span className="onde">{onde(h).join(", ")}</span></li>)}</ul>
        <p>Também uso {ferramentas.slice(0, -1).join(", ")} e {ferramentas[ferramentas.length - 1]}.</p>
      </section>

      <Contato />

      <Curriculo />
    </div>
  );
}
