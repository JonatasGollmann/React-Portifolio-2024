import * as THREE from "three";

const cubo = new THREE.BoxGeometry(1, 1, 1);

/** Avatar de um olho só, inspirado no mascote do Blokoto. */
export function criarAvatar() {
  const caixa = (hex: string, w: number, h: number, d: number, x: number, y: number, z: number, pai: THREE.Object3D) => {
    const m = new THREE.Mesh(cubo, new THREE.MeshLambertMaterial({ color: hex }));
    m.scale.set(w, h, d);
    m.position.set(x, y, z);
    m.castShadow = m.receiveShadow = true;
    pai.add(m);
    return m;
  };
  const avatar = new THREE.Group(), cabeca = new THREE.Group();
  caixa("#262a5c", 0.3, 0.55, 0.34, -0.19, 0.28, 0, avatar);
  caixa("#262a5c", 0.3, 0.55, 0.34, 0.19, 0.28, 0, avatar);
  caixa("#1d56a8", 0.78, 0.62, 0.46, 0, 0.86, 0, avatar);
  caixa("#ffa01f", 0.22, 0.6, 0.26, -0.52, 0.84, 0, avatar);
  caixa("#ffa01f", 0.22, 0.6, 0.26, 0.52, 0.84, 0, avatar);
  cabeca.position.y = 1.2;
  caixa("#ff7a14", 1.05, 0.92, 0.9, 0, 0.46, 0, cabeca);
  caixa("#ff6906", 1.18, 0.26, 1.02, 0, 0.92, 0, cabeca);
  caixa("#262a5c", 0.16, 0.5, 0.42, -0.6, 0.46, 0, cabeca);
  caixa("#262a5c", 0.16, 0.5, 0.42, 0.6, 0.46, 0, cabeca);
  caixa("#262a5c", 0.08, 0.7, 0.08, 0.6, 1.05, 0, cabeca);
  caixa("#ffffff", 0.56, 0.5, 0.04, 0, 0.46, 0.46, cabeca);
  const pupila = caixa("#14143a", 0.22, 0.36, 0.04, 0, 0.46, 0.49, cabeca);
  avatar.add(cabeca);
  return { avatar, cabeca, pupila };
}
