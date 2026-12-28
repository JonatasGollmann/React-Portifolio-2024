import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { criarAvatar } from "./avatar";

export const cores = [
  { nome: "Laranja", hex: "#ff6906" },
  { nome: "Magenta", hex: "#d428f6" },
  { nome: "Azul", hex: "#1f6bff" },
  { nome: "Amarelo", hex: "#ffc91f" },
  { nome: "Pedra", hex: "#8b93a8" },
  { nome: "Branco", hex: "#ffffff" },
];

const LADO = 12, TETO = 9, LIMITE = 400;
type Passo = { chave: string; antes?: string; depois?: string };

export interface Mundo {
  cor(hex: string): void;
  apagar(ativo: boolean): void;
  desfazer(): void;
  recomecar(): void;
  destruir(): void;
}

/** Textura listrada em dois tons, no espírito dos blocos do jogo. */
function listras(a: string, b: string, repete = 1) {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d")!;
  g.fillStyle = a; g.fillRect(0, 0, 64, 64);
  g.fillStyle = b; g.fillRect(0, 0, 32, 64);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repete, repete);
  t.colorSpace = THREE.SRGBColorSpace;
  t.magFilter = THREE.NearestFilter;
  return t;
}

export function criarMundo(tela: HTMLCanvasElement, avisar: (blocos: number, msg: string) => void): Mundo {
  const quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const r = new THREE.WebGLRenderer({ canvas: tela, antialias: true, alpha: true });
  r.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  r.shadowMap.enabled = true;
  r.shadowMap.type = THREE.PCFShadowMap;

  const cena = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 200);
  const orbita = new OrbitControls(camera, tela);
  orbita.enableZoom = false;
  orbita.enablePan = false;
  orbita.minPolarAngle = 0.5;
  orbita.maxPolarAngle = 1.42;
  orbita.enableDamping = !quieto;
  // Deslizar na vertical continua rolando a página no celular.
  tela.style.touchAction = "pan-y";

  cena.add(new THREE.HemisphereLight("#e4f3ff", "#3f7a4c", 2.1));
  const sol = new THREE.DirectionalLight("#fff4dc", 2.7);
  sol.position.set(9, 16, 7);
  sol.castShadow = true;
  sol.shadow.mapSize.set(2048, 2048);
  Object.assign(sol.shadow.camera, { left: -13, right: 13, top: 13, bottom: -13 });
  sol.shadow.normalBias = 0.04;
  cena.add(sol);

  const materiais = new Map<string, THREE.MeshLambertMaterial>();
  const material = (hex: string) => {
    let m = materiais.get(hex);
    if (!m) {
      const claro = new THREE.Color(hex).lerp(new THREE.Color("#ffffff"), hex === "#ffffff" ? 0 : 0.1);
      const base = hex === "#ffffff" ? "#e9edf8" : hex;
      m = new THREE.MeshLambertMaterial({ map: listras(`#${claro.getHexString()}`, base) });
      materiais.set(hex, m);
    }
    return m;
  };
  const cubo = new THREE.BoxGeometry(1, 1, 1);

  // Ilha: tampo de grama e rocha lapidada embaixo.
  const grama = new THREE.Mesh(new THREE.BoxGeometry(LADO, 0.7, LADO), new THREE.MeshLambertMaterial({ map: listras("#46c75a", "#3dba52", LADO / 2) }));
  grama.position.y = -0.35;
  grama.receiveShadow = true;
  cena.add(grama);
  const rochaGeo = new THREE.CylinderGeometry(LADO * 0.7, LADO * 0.2, 4.6, 4, 3).toNonIndexed();
  const pos = rochaGeo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i);
    if (y < 2.2) {
      const n = Math.sin(pos.getX(i) * 2.1 + y * 3.7) * Math.cos(pos.getZ(i) * 1.7 - y) * 0.7;
      pos.setXYZ(i, pos.getX(i) + n, y + n * 0.4, pos.getZ(i) - n);
    }
  }
  rochaGeo.computeVertexNormals();
  const rocha = new THREE.Mesh(rochaGeo, new THREE.MeshLambertMaterial({ color: "#8088a6", flatShading: true }));
  rocha.rotation.y = Math.PI / 4;
  rocha.position.y = -3;
  cena.add(rocha);

  const { avatar, cabeca, pupila } = criarAvatar();
  avatar.position.set(1.5, 0, 3.5);
  cena.add(avatar);
  const OCUPADO = new Set(["7,0,9", "7,1,9"]);

  // Blocos
  const blocos = new Map<string, THREE.Mesh>();
  const grupo = new THREE.Group();
  cena.add(grupo);
  const historico: Passo[] = [];
  const definir = (chave: string, hex?: string) => {
    const velho = blocos.get(chave);
    if (velho) { grupo.remove(velho); blocos.delete(chave); }
    if (!hex) return;
    const [x, y, z] = chave.split(",").map(Number);
    const m = new THREE.Mesh(cubo, material(hex));
    m.position.set(x - LADO / 2 + 0.5, y + 0.5, z - LADO / 2 + 0.5);
    m.castShadow = m.receiveShadow = true;
    m.userData = { chave, hex };
    grupo.add(m);
    blocos.set(chave, m);
  };
  const montar = () => {
    [...blocos.keys()].forEach((k) => definir(k));
    const p = (x: number, y: number, z: number, c: number) => definir(`${x},${y},${z}`, cores[c].hex);
    for (let y = 0; y < 5; y++) { p(3, y, 4, y % 2 ? 0 : 1); p(8, y, 4, y % 2 ? 1 : 0); }
    for (let x = 3; x <= 8; x++) p(x, 5, 4, x % 2 ? 1 : 0);
    [3, 5, 6, 8].forEach((x) => p(x, 6, 4, 3));
    for (let i = 0; i < 4; i++) for (let y = 0; y <= i; y++) p(10, y, 8 - i, 2);
    p(1, 0, 9, 4); p(2, 0, 9, 4); p(1, 1, 9, 4); p(1, 0, 8, 4);
    p(4, 0, 10, 5); p(9, 0, 1, 4); p(10, 0, 1, 4); p(10, 1, 1, 4);
    historico.length = 0;
  };
  montar();

  let hex = cores[0].hex, apagando = false;
  const cursor = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1.03, 1.03, 1.03)), new THREE.LineBasicMaterial({ color: "#14143a" }));
  cursor.visible = false;
  cena.add(cursor);

  const contar = (msg = "") => avisar(blocos.size, msg);
  const dentro = (x: number, y: number, z: number) => x >= 0 && z >= 0 && y >= 0 && x < LADO && z < LADO && y < TETO;
  const agir = (chave: string, remover: boolean) => {
    const antes = blocos.get(chave)?.userData.hex as string | undefined;
    if (remover) {
      if (!antes) return contar("Não há bloco aqui.");
      definir(chave);
      historico.push({ chave, antes });
      return contar("Bloco removido.");
    }
    if (antes) return contar("Já existe um bloco aqui.");
    if (OCUPADO.has(chave)) return contar("O avatar está nesse lugar.");
    if (blocos.size >= LIMITE) return contar(`Limite de ${LIMITE} blocos atingido.`);
    definir(chave, hex);
    historico.push({ chave, depois: hex });
    contar("Bloco colocado.");
  };

  // Ponteiro
  const raio = new THREE.Raycaster(), ponto = new THREE.Vector2();
  const mirar = (e: PointerEvent) => {
    const c = tela.getBoundingClientRect();
    ponto.set(((e.clientX - c.left) / c.width) * 2 - 1, -((e.clientY - c.top) / c.height) * 2 + 1);
    raio.setFromCamera(ponto, camera);
    const hit = raio.intersectObjects([grama, ...grupo.children], false)[0];
    if (!hit?.face) return null;
    const alvo = hit.object;
    if (apagando) return alvo === grama ? null : (alvo.userData.chave as string);
    let x, y, z;
    if (alvo === grama) {
      if (hit.face.normal.y < 0.5) return null;
      x = Math.floor(hit.point.x + LADO / 2); y = 0; z = Math.floor(hit.point.z + LADO / 2);
    } else {
      [x, y, z] = (alvo.userData.chave as string).split(",").map(Number);
      x += Math.round(hit.face.normal.x); y += Math.round(hit.face.normal.y); z += Math.round(hit.face.normal.z);
    }
    return dentro(x, y, z) ? `${x},${y},${z}` : null;
  };
  const mostrarCursor = (chave: string | null) => {
    cursor.visible = !!chave;
    if (!chave) return;
    const [x, y, z] = chave.split(",").map(Number);
    cursor.position.set(x - LADO / 2 + 0.5, y + 0.5, z - LADO / 2 + 0.5);
  };
  let inicio: { x: number; y: number } | null = null;
  const olhar = { x: 0, y: 0 };
  const aoMover = (e: PointerEvent) => { if (e.pointerType === "mouse" && !e.buttons) mostrarCursor(mirar(e)); };
  const aoOlhar = (e: PointerEvent) => {
    olhar.x = (e.clientX / window.innerWidth) * 2 - 1;
    olhar.y = (e.clientY / window.innerHeight) * 2 - 1;
  };
  const aoDescer = (e: PointerEvent) => { inicio = { x: e.clientX, y: e.clientY }; };
  const aoSubir = (e: PointerEvent) => {
    if (!inicio || e.button !== 0) return;
    const arrastou = Math.hypot(e.clientX - inicio.x, e.clientY - inicio.y) > 6;
    inicio = null;
    if (arrastou) return;
    const chave = mirar(e);
    if (chave) agir(chave, apagando);
  };
  const aoSair = () => { cursor.visible = false; };

  // Teclado
  const mira = { x: 6, y: 0, z: 7 };
  const aoTeclar = (e: KeyboardEvent) => {
    const passos: Record<string, [number, number, number]> = {
      ArrowLeft: [-1, 0, 0], ArrowRight: [1, 0, 0], ArrowUp: [0, 0, -1], ArrowDown: [0, 0, 1], PageUp: [0, 1, 0], PageDown: [0, -1, 0],
    };
    const p = passos[e.key], chave = () => `${mira.x},${mira.y},${mira.z}`;
    if (p) {
      e.preventDefault();
      const n = [mira.x + p[0], mira.y + p[1], mira.z + p[2]] as const;
      if (dentro(...n)) [mira.x, mira.y, mira.z] = n;
      mostrarCursor(chave());
      contar(`Coluna ${mira.x + 1}, altura ${mira.y + 1}, fileira ${mira.z + 1}.`);
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault(); mostrarCursor(chave()); agir(chave(), apagando);
    } else if (e.key === "Delete" || e.key === "Backspace") {
      e.preventDefault(); mostrarCursor(chave()); agir(chave(), true);
    }
  };

  const medir = () => {
    const w = tela.clientWidth, h = tela.clientHeight;
    if (!w || !h) return;
    r.setSize(w, h, false);
    camera.aspect = w / h;
    // Em telas largas a ilha fica à direita do texto; em telas estreitas, embaixo dele.
    const largo = w > 860, k = largo ? 1 : Math.max(1, 0.95 / camera.aspect);
    camera.setViewOffset(w, h, largo ? -w * 0.2 : 0, largo ? -h * 0.03 : -h * 0.17, w, h);
    const dir = camera.position.lengthSq() > 1 ? camera.position.clone().sub(orbita.target).normalize() : new THREE.Vector3(0.52, 0.42, 0.85).normalize();
    orbita.target.set(0, 1.3, 0);
    camera.position.copy(orbita.target).addScaledVector(dir, 32 * k);
    camera.updateProjectionMatrix();
    orbita.update();
  };

  let quadro = 0, visivel = true;
  const animar = (t: number) => {
    quadro = requestAnimationFrame(animar);
    pupila.position.x += (olhar.x * 0.14 - pupila.position.x) * 0.15;
    if (!quieto) {
      cabeca.rotation.y += (olhar.x * 0.5 - cabeca.rotation.y) * 0.08;
      cabeca.rotation.x += (olhar.y * 0.2 - cabeca.rotation.x) * 0.08;
      avatar.scale.y = 1 + Math.sin(t / 420) * 0.012;
    }
    orbita.update();
    r.render(cena, camera);
  };
  const ro = new ResizeObserver(medir);
  ro.observe(tela);
  const io = new IntersectionObserver(([e]) => {
    if (e.isIntersecting === visivel && quadro) return;
    visivel = e.isIntersecting;
    cancelAnimationFrame(quadro);
    quadro = visivel ? requestAnimationFrame(animar) : 0;
  });
  io.observe(tela);
  medir();
  tela.addEventListener("pointermove", aoMover);
  tela.addEventListener("pointerdown", aoDescer);
  tela.addEventListener("pointerup", aoSubir);
  tela.addEventListener("pointerleave", aoSair);
  tela.addEventListener("keydown", aoTeclar);
  window.addEventListener("pointermove", aoOlhar);
  contar();

  return {
    cor: (h) => { hex = h; apagando = false; },
    apagar: (a) => { apagando = a; },
    desfazer: () => {
      const p = historico.pop();
      if (!p) return contar("Nada para desfazer.");
      definir(p.chave, p.antes);
      contar("Desfeito.");
    },
    recomecar: () => { montar(); contar("Ilha reiniciada."); },
    destruir: () => {
      cancelAnimationFrame(quadro);
      ro.disconnect(); io.disconnect(); orbita.dispose();
      tela.removeEventListener("pointermove", aoMover);
      tela.removeEventListener("pointerdown", aoDescer);
      tela.removeEventListener("pointerup", aoSubir);
      tela.removeEventListener("pointerleave", aoSair);
      tela.removeEventListener("keydown", aoTeclar);
      window.removeEventListener("pointermove", aoOlhar);
      cena.traverse((o) => {
        if (!(o instanceof THREE.Mesh || o instanceof THREE.LineSegments)) return;
        o.geometry.dispose();
        const m = o.material as THREE.MeshLambertMaterial;
        m.map?.dispose(); m.dispose();
      });
      r.dispose();
    },
  };
}
