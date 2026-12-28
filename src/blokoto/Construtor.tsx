import { useEffect, useRef, useState } from "react";
import { Eraser, RotateCcw, Undo2 } from "lucide-react";
import ilha from "../assets/blokoto/ilha.webp";
import { cores, criarMundo, Mundo } from "./mundo";

export default function Construtor() {
  const tela = useRef<HTMLCanvasElement>(null);
  const mundo = useRef<Mundo | null>(null);
  const [cor, setCor] = useState(cores[0].hex);
  const [apagando, setApagando] = useState(false);
  const [total, setTotal] = useState(0);
  const [msg, setMsg] = useState("");
  const [falhou, setFalhou] = useState(false);

  useEffect(() => {
    try {
      mundo.current = criarMundo(tela.current!, (n, m) => { setTotal(n); setMsg(m); });
    } catch {
      setFalhou(true);
    }
    return () => { mundo.current?.destruir(); mundo.current = null; };
  }, []);

  if (falhou) return <img className="b-reserva" src={ilha} alt="Ilha de grama e árvores no Blokoto, vista do alto" />;

  return (
    <>
      <canvas
        ref={tela}
        className="b-tela"
        tabIndex={0}
        role="application"
        aria-label="Mini construtor 3D. Use as setas para mover, Page Up e Page Down para mudar a altura, Enter para colocar e Delete para remover um bloco."
      />
      <div className="b-barra">
        <div className="b-cores" role="group" aria-label="Cor do bloco">
          {cores.map((c) => (
            <button
              key={c.hex}
              aria-label={c.nome}
              title={c.nome}
              aria-pressed={!apagando && cor === c.hex}
              style={{ backgroundColor: c.hex }}
              onClick={() => { setCor(c.hex); setApagando(false); mundo.current?.cor(c.hex); }}
            />
          ))}
        </div>
        <div className="b-acoes">
          <button aria-pressed={apagando} onClick={() => { mundo.current?.apagar(!apagando); setApagando(!apagando); }}>
            <Eraser size={20} aria-hidden="true" /> Apagar
          </button>
          <button onClick={() => mundo.current?.desfazer()} aria-label="Desfazer" title="Desfazer"><Undo2 size={20} aria-hidden="true" /></button>
          <button onClick={() => mundo.current?.recomecar()} aria-label="Reiniciar a ilha" title="Reiniciar a ilha"><RotateCcw size={20} aria-hidden="true" /></button>
        </div>
        <p className="b-total">{total} blocos</p>
        <p className="sr-only" role="status">{msg}</p>
      </div>
    </>
  );
}
