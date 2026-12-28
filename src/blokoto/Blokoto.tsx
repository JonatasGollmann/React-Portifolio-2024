import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Calendar, Handshake, LogOut, MessagesSquare, Shield, UserCog } from "lucide-react";
import logo from "../assets/blokoto_logo.svg";
import painel from "../assets/blokoto/painel.webp";
import mundos from "../assets/blokoto/mundos.webp";
import caverna from "../assets/blokoto/caverna.webp";
import spawnpoint from "../assets/blokoto/spawnpoint.webp";
import multiplayer from "../assets/blokoto/multiplayer.webp";
import loja from "../assets/blokoto/loja.webp";
import luzes from "../assets/blokoto/luzes.webp";
import portais from "../assets/blokoto/portais.webp";
import editor from "../assets/blokoto/editor-colaborativo.webp";
import bandeira from "../assets/blokoto/bandeira.webp";
import salto from "../assets/blokoto/salto.mp4";
import tiro from "../assets/blokoto/tiro.mp4";
import { exp } from "../conteudo";
import { semMovimento } from "../shared/rota";
import Construtor from "./Construtor";
import "./blokoto.css";

interface Quadro { quando: string; titulo: string; texto: string; img?: string; video?: string; alt: string }

// Fatos conferidos no blog oficial da Moonaut (moonaut.com).
const quadros: Quadro[] = [
  { quando: "2022", titulo: "O começo", texto: "Nasce a ideia de uma sandbox mais próxima de quem joga. É também o ano em que entrei como voluntário.", img: caverna, alt: "Caverna verde facetada sob céu azul" },
  { quando: "Início de 2025", titulo: "Pontos de partida", texto: "Os SpawnPoints definem onde cada jogador começa no mapa.", img: spawnpoint, alt: "Feixe de luz azul marcando o ponto de partida em um mapa" },
  { quando: "2025", titulo: "Multiplayer", texto: "O coração do jogo: várias pessoas no mesmo mundo, ao mesmo tempo.", img: multiplayer, alt: "Dois avatares laranja em uma ilha vermelha" },
  { quando: "2025", titulo: "Avatares", texto: "Cada jogador cria o seu, e a loja de avatares chegou junto.", img: loja, alt: "Loja com avatares de cores diferentes" },
  { quando: "2025", titulo: "Blocos com comportamento", texto: "Quicar, grudar, escalar, morrer. O parkour ficou bem mais difícil.", video: salto, alt: "Gravação do início do desenvolvimento dos blocos que quicam" },
  { quando: "2025", titulo: "Armas e PvP", texto: "A atualização mais ambiciosa do ano.", video: tiro, alt: "Gravação do sistema de armas em desenvolvimento" },
  { quando: "2025", titulo: "Portais", texto: "Atalhos que ligam dois pontos do mapa.", img: portais, alt: "Avatar saindo de um portal azul" },
  { quando: "Outubro de 2025", titulo: "Alpha 1.1: luz e névoa", texto: "Novas luzes e controle total do céu mudam o clima de cada mundo.", img: luzes, alt: "Corredor de tijolos iluminado de azul e vermelho" },
  { quando: "Março de 2026", titulo: "Alpha 1.2: construir junto", texto: "Edição colaborativa: amigos entram no mesmo mapa para editar.", img: editor, alt: "Ilha do Blokoto sendo editada por mais de um jogador" },
  { quando: "Março de 2026", titulo: "Bandeira de vitória", texto: "Marca o fim da rota e liga um cronômetro para quem gosta de recorde.", img: bandeira, alt: "Jogadores ao lado da bandeira vermelha no alto de uma rocha" },
];

// Os módulos são os que aparecem na tela do painel.
const modulos = [
  { nome: "Usuários", texto: "Consultar as informações de quem joga.", Icone: UserCog, x: 22.4, y: 51.8 },
  { nome: "Suporte e reports", texto: "Acompanhar tickets e denúncias.", Icone: Handshake, x: 49.8, y: 51.8 },
  { nome: "Ferramentas", texto: "Criar notícias, eventos e emblemas.", Icone: Calendar, x: 77.2, y: 51.8 },
  { nome: "Time", texto: "Ver a própria equipe.", Icone: Shield, x: 22.4, y: 78.8 },
  { nome: "Mensagens e lembretes", texto: "Recados internos da equipe.", Icone: MessagesSquare, x: 49.8, y: 78.8 },
  { nome: "Sair", texto: "Encerrar a sessão com um clique.", Icone: LogOut, x: 77.2, y: 78.8 },
];

function Video({ src, alt }: { src: string; alt: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current!;
    if (semMovimento()) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => undefined);
      else v.pause();
    }, { threshold: 0.4 });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return <video ref={ref} src={src} aria-label={alt} muted loop playsInline controls preload="metadata" />;
}

export default function Blokoto() {
  const filme = useRef<HTMLOListElement>(null);
  const [modulo, setModulo] = useState(0);
  const [borda, setBorda] = useState({ ini: true, fim: false });
  const eu = exp("blokoto");

  const passar = (dir: number) => {
    const f = filme.current!;
    const passo = (f.children[1] as HTMLElement).offsetLeft - (f.children[0] as HTMLElement).offsetLeft;
    f.scrollBy({ left: dir * passo, behavior: semMovimento() ? "auto" : "smooth" });
  };
  const aoRolar = () => {
    const f = filme.current!;
    const ini = f.scrollLeft < 8, fim = f.scrollLeft > f.scrollWidth - f.clientWidth - 8;
    setBorda((b) => (b.ini === ini && b.fim === fim ? b : { ini, fim }));
  };

  return (
    <div className="blokoto">
      <section className="b-topo">
        <Construtor />
        <div className="b-intro">
          <h1><img src={logo} alt="Blokoto" /></h1>
          <p className="b-frase">Crie, explore e compartilhe seus próprios mundos.</p>
          <p className="b-dica">Comece por esta ilha: clique ou toque para colocar um bloco e arraste para girar.</p>
        </div>
      </section>

      <section className="b-oque">
        <h2>Um jogo onde quem joga também constrói</h2>
        <div>
          <p>Blokoto é uma sandbox online gratuita da Moonaut, um estúdio brasileiro. Cada jogador monta mapas e avatares com blocos e publica tudo para o resto da comunidade jogar.</p>
          <p>O jogo está em alpha. O multiplayer roda inteiro no servidor, então ninguém trapaceia para voar ou correr mais do que o mapa permite.</p>
        </div>
      </section>

      <section className="b-papel">
        <div className="b-papel-texto">
          <h2>O que eu faço lá</h2>
          <p>{eu.cargo}, {eu.periodo.toLowerCase()}. {eu.resumo}</p>
          <ul>{eu.pontos.map((p) => <li key={p}>{p}</li>)}</ul>
        </div>
        <div className="b-painel">
          <div className="b-painel-tela">
            <img src={painel} alt="Tela inicial do Blokoto Administration Panel, com seis módulos" width={1275} height={680} loading="lazy" />
            <span className="b-foco" style={{ left: `${modulos[modulo].x}%`, top: `${modulos[modulo].y}%` }} aria-hidden="true"><i /><i /><i /><i /></span>
          </div>
          <div className="b-modulos" role="group" aria-label="Módulos do painel">
            {modulos.map(({ nome, texto, Icone }, i) => (
              <button key={nome} aria-pressed={i === modulo} onClick={() => setModulo(i)} onMouseEnter={() => setModulo(i)} onFocus={() => setModulo(i)}>
                <Icone size={22} aria-hidden="true" />
                <span><strong>{nome}</strong>{texto}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="b-historia" aria-labelledby="b-hist">
        <div className="b-historia-topo">
          <h2 id="b-hist">De ideia a alpha</h2>
          <div>
            <button onClick={() => passar(-1)} disabled={borda.ini} aria-label="Voltar na história"><ArrowLeft aria-hidden="true" /></button>
            <button onClick={() => passar(1)} disabled={borda.fim} aria-label="Avançar na história"><ArrowRight aria-hidden="true" /></button>
          </div>
        </div>
        <ol ref={filme} className="b-filme" onScroll={aoRolar} tabIndex={0} aria-label="Linha do tempo do Blokoto">
          {quadros.map((q) => (
            <li key={q.titulo}>
              {q.video ? <Video src={q.video} alt={q.alt} /> : <img src={q.img} alt={q.alt} loading="lazy" />}
              <p className="b-quando">{q.quando}</p>
              <h3>{q.titulo}</h3>
              <p>{q.texto}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="b-fim" style={{ backgroundImage: `url(${mundos})` }}>
        <h2>Agora é a sua vez de construir</h2>
        <a href="https://www.blokoto.com/" target="_blank" rel="noopener noreferrer">Jogar em blokoto.com</a>
        <p>Imagens e vídeos do jogo: Moonaut. A ilha interativa do topo foi feita para este portfólio e não faz parte do jogo.</p>
      </section>
    </div>
  );
}
