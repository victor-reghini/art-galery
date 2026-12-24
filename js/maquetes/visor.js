// Visor das maquetes: órbita, corte com espessura (tampa por estêncil), planta,
// destaque de partes e refinamento progressivo de luz quando a câmera para.
import * as THREE from '../../vendor/three.module.min.js';
import { OrbitControls } from '../../vendor/OrbitControls.js';
import { mergeGeometries } from '../../vendor/BufferGeometryUtils.js';
import { Kit } from './kit.js';

const PADRAO = {
  pedra: '#e6ddcb', detalhe: '#f3ecdd', telhado: '#8f8a80', vidro: '#5c7f9c', ouro: '#d9a32e', metal: '#7f8b86',
  madeira: '#9a6b43', chao: '#cfc6b3', agua: '#8fb3bd', folha: '#8c9a6b', tronco: '#7a5b40', gente: '#3a3632', cor1: '#b4452f', cor2: '#3f6b8a',
};
const POCHE = '#7d1f16';

export class Visor {
  constructor(alvo, { fundo = '#d8d2c4', amostras, dpr } = {}) {
    this.alvo = alvo;
    const r = (this.r = new THREE.WebGLRenderer({ antialias: true, stencil: true, alpha: false, preserveDrawingBuffer: !!dpr, powerPreference: 'high-performance' }));
    const movel = matchMedia('(pointer:coarse)').matches;
    this.dpr = dpr || Math.min(devicePixelRatio || 1, movel ? 1.75 : 2);
    this.max = amostras || (movel ? 28 : 56);
    r.setPixelRatio(this.dpr); r.localClippingEnabled = true; r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; r.shadowMap.autoUpdate = true;
    r.outputColorSpace = THREE.SRGBColorSpace; r.autoClear = true;
    alvo.append(r.domElement); r.domElement.style.touchAction = 'pan-y';
    this.cena = new THREE.Scene(); this.fundo(fundo);
    this.cam = new THREE.PerspectiveCamera(26, 1, 1, 4000);
    this.ctl = new OrbitControls(this.cam, r.domElement);
    Object.assign(this.ctl, { enableDamping: true, dampingFactor: 0.08, enablePan: false, maxPolarAngle: Math.PI * 0.497, zoomSpeed: 0.7, rotateSpeed: 0.7, enableZoom: false });
    this.ctl.addEventListener('change', () => this.suja());
    this.sol = new THREE.DirectionalLight('#fff3df', 2.7); this.ceu = new THREE.DirectionalLight('#dfe8f5', 1.5);
    this.hemi = new THREE.HemisphereLight('#f4f3ee', '#b9a78f', 1.15);
    for (const l of [this.sol, this.ceu]) { l.castShadow = true; l.shadow.mapSize.set(movel ? 1024 : 2048, movel ? 1024 : 2048); l.shadow.bias = -0.0006; this.cena.add(l, l.target); }
    this.cena.add(this.hemi);
    this.plano = new THREE.Plane(new THREE.Vector3(0, 0, -1), 1e5); this.corte = null; this.n = 0; this.vivo = true; this.visivel = true;
    // acumulador
    this.quadCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
      uniforms: { t: { value: null }, a: { value: 1 } }, depthTest: false, depthWrite: false, transparent: true,
      vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
      fragmentShader: 'uniform sampler2D t;uniform float a;varying vec2 v;void main(){gl_FragColor=vec4(texture2D(t,v).rgb,a);}',
    }));
    this.saida = new THREE.Mesh(this.quad.geometry, new THREE.ShaderMaterial({
      uniforms: { t: { value: null } }, depthTest: false, depthWrite: false, vertexShader: this.quad.material.vertexShader,
      fragmentShader: 'uniform sampler2D t;varying vec2 v;void main(){vec3 c=max(texture2D(t,v).rgb,0.);c=mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));gl_FragColor=vec4(c,1.);}',
    }));
    this.quadCena = new THREE.Scene(); this.quadCena.add(this.quad); this.saidaCena = new THREE.Scene(); this.saidaCena.add(this.saida);
    this.obs = new ResizeObserver(() => this.tamanho()); this.obs.observe(alvo);
    this.io = new IntersectionObserver(e => { this.visivel = e.at(-1).isIntersecting; if (this.visivel) this.roda(); }); this.io.observe(alvo);
    let d; r.domElement.addEventListener('pointerdown', e => { d = [e.clientX, e.clientY]; this.anim = null; });
    r.domElement.addEventListener('pointerup', e => { if (d && Math.hypot(e.clientX - d[0], e.clientY - d[1]) < 5) this.clique(e); });
    this.tamanho();
  }
  fundo(c) { this.cena.background = new THREE.Color(c); this.suja?.(); }
  carrega(def) {
    this.def = def; this.limpa();
    const k = new Kit(); def.construir(k); const partes = k.montar();
    this.cores = { ...PADRAO, ...def.cores };
    this.grupo = new THREE.Group(); this.malhas = [];
    const pl = [this.plano];
    for (const { parte, mat, geo } of partes) {
      const vidro = mat === 'vidro' || mat === 'fantasma';
      const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: this.cores[mat] || '#fff', roughness: mat === 'ouro' ? 0.42 : vidro ? 0.3 : 0.92, metalness: mat === 'ouro' ? 0.35 : 0, clippingPlanes: pl, clipShadows: true, side: THREE.FrontSide, transparent: mat === 'fantasma', opacity: mat === 'fantasma' ? 0.32 : 1 }));
      m.castShadow = mat !== 'fantasma'; m.receiveShadow = true; m.userData = { parte, mat, cor: m.material.color.clone() };
      if (mat === 'fantasma') m.visible = false;
      this.malhas.push(m); this.grupo.add(m);
    }
    // estêncil: conta entradas e saídas no plano de corte e pinta a tampa
    const tudo = mergeGeometries(partes.filter(p => p.mat !== 'fantasma').map(p => p.geo));
    const st = (side, op) => { const m = new THREE.MeshBasicMaterial({ depthWrite: false, depthTest: false, colorWrite: false, stencilWrite: true, stencilFunc: THREE.AlwaysStencilFunc, side, clippingPlanes: pl }); m.stencilFail = m.stencilZFail = m.stencilZPass = op; const h = new THREE.Mesh(tudo, m); h.renderOrder = 1; return h; };
    this.st = [st(THREE.BackSide, THREE.IncrementWrapStencilOp), st(THREE.FrontSide, THREE.DecrementWrapStencilOp)];
    const cap = new THREE.MeshBasicMaterial({ color: def.poche || POCHE, stencilWrite: true, stencilRef: 0, stencilFunc: THREE.NotEqualStencilFunc, side: THREE.DoubleSide });
    cap.stencilFail = cap.stencilZFail = cap.stencilZPass = THREE.ReplaceStencilOp;
    this.tampa = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), cap); this.tampa.renderOrder = 2;
    this.st.forEach(s => (s.visible = false)); this.tampa.visible = false;
    this.grupo.add(...this.st, this.tampa); this.cena.add(this.grupo);
    const cx = (this.cx = new THREE.Box3()); this.malhas.filter(m => m.userData.parte !== 'chao' && m.userData.mat !== 'fantasma').forEach(m => cx.expandByObject(m));
    this.cxTudo = new THREE.Box3().setFromObject(this.grupo);
    this.centro = cx.getCenter(new THREE.Vector3()); this.raio = cx.getSize(new THREE.Vector3()).length() / 2;
    const R = this.cxTudo.getSize(new THREE.Vector3()).length() / 2;
    for (const l of [this.sol, this.ceu]) { const c = l.shadow.camera; c.left = c.bottom = -R; c.right = c.top = R; c.near = 1; c.far = R * 4; c.updateProjectionMatrix(); l.target.position.copy(this.centro); l.shadow.normalBias = R * 0.0012; }
    this.R = R; this.tampa.scale.setScalar(R * 3);
    this.modo('volume', true); this.suja();
  }
  limpa() { if (!this.grupo) return; this.grupo.traverse(o => { o.geometry?.dispose(); o.material?.dispose?.(); }); this.cena.remove(this.grupo); this.grupo = null; }
  // posição de câmera a partir de azimute/elevação em graus; sem alvo, enquadra a maquete inteira
  pose({ az = 32, el = 18, zoom = 1, alvo } = {}) {
    const a = (az * Math.PI) / 180, e = (el * Math.PI) / 180, V = (...n) => new THREE.Vector3(...n);
    const dir = V(Math.sin(a) * Math.cos(e), Math.sin(e), Math.cos(a) * Math.cos(e)), dirX = V(Math.cos(a), 0, -Math.sin(a)), dirY = dir.clone().cross(dirX);
    const tv = Math.tan((this.cam.fov * Math.PI) / 360), th = tv * this.cam.aspect;
    if (alvo) { const t = V(...alvo); return { t, p: dir.multiplyScalar((this.raio * 0.93) / Math.min(tv, th) / zoom).add(t) }; }
    const cabe = (cx, folga) => {
      const pts = [0, 1, 2, 3, 4, 5, 6, 7].map(i => V(i & 1 ? cx.max.x : cx.min.x, i & 2 ? cx.max.y : cx.min.y, i & 4 ? cx.max.z : cx.min.z));
      const t = cx.getCenter(V()); let d = this.raio * 4;
      for (let n = 0; n < 6; n++) {
        const q = pts.map(p => p.clone().sub(t)).map(p => [p.dot(dirX), p.dot(dirY), p.dot(dir)]);
        d = Math.max(...q.map(([x, y, z]) => z + Math.max(Math.abs(x) / th, Math.abs(y) / tv)));
        const m = (i, k) => { const u = q.map(c => c[i] / ((d - c[2]) * k)); return ((Math.max(...u) + Math.min(...u)) / 2) * k * d; };
        t.addScaledVector(dirX, m(0, th) * 0.8).addScaledVector(dirY, m(1, tv) * 0.8);
      }
      return { t, d: d * folga };
    };
    // no corte, enquadra só a metade que fica
    const util = cx => { const c = cx.clone(), i = this.corte ? 'xyz'.indexOf(this.corte.eixo) : -1; if (i === 0 || i === 2) c.max.setComponent(i, Math.max(this.plano.constant, c.min.getComponent(i) + 1)); return c; };
    const A = cabe(util(this.cx), 1.1), B = cabe(util(this.cxTudo), 0.96), k = B.d > A.d ? 1 : 0, t = A.t.clone().lerp(B.t, k), d = Math.max(A.d, B.d);
    return { t, p: dir.multiplyScalar(d).add(t) };
  }
  vai(v, ms = 1100) {
    const { t, p } = this.pose(v); this.ctl.maxPolarAngle = v.el > 88 ? 0.01 : Math.PI * 0.497; this.ultima = v;
    if (!ms || matchMedia('(prefers-reduced-motion:reduce)').matches) { this.anim = null; this.cam.position.copy(p); this.ctl.target.copy(t); this.ctl.update(); return this.suja(); }
    // interpola em coordenadas esféricas para não atravessar o prédio
    const s0 = new THREE.Spherical().setFromVector3(this.cam.position.clone().sub(this.ctl.target)), s1 = new THREE.Spherical().setFromVector3(p.clone().sub(t));
    let dt = s1.theta - s0.theta; dt = ((dt + Math.PI) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) - Math.PI;
    this.ctl.maxPolarAngle = Math.PI * 0.497; this.anim = { s0, s1, dt, t0: this.ctl.target.clone(), t1: t, i: performance.now(), ms, fim: v.el > 88 ? 0.01 : Math.PI * 0.497 }; this.suja();
  }
  // gira em torno da maquete (botões e teclado)
  girar(graus, ms = 500) {
    const e = new THREE.Spherical().setFromVector3(this.cam.position.clone().sub(this.ctl.target)), s1 = e.clone(); s1.theta += (graus * Math.PI) / 180;
    const t = this.ctl.target.clone(); this.anim = { s0: e, s1, dt: s1.theta - e.theta, t0: t, t1: t.clone(), i: performance.now(), ms: matchMedia('(prefers-reduced-motion:reduce)').matches ? 1 : ms, fim: this.ctl.maxPolarAngle }; this.suja();
  }
  modo(m, seco) {
    this.m = m; const d = this.def, c = this.cx, z0 = c.min.z, z1 = c.max.z;
    if (m === 'corte') { const e = d.corte?.eixo || 'x', i = 'xyz'.indexOf(e), a = c.min.getComponent(i); this.cortar(d.corte?.em != null ? (d.corte.em - a) / (c.max.getComponent(i) - a) : 0.5, e); }
    else if (m === 'planta') this.cortar((d.planta ?? 2.2) / (c.max.y - Math.max(c.min.y, 0)), 'y');
    else { this.corte = null; this.plano.constant = 1e5; this.aplica(false); }
    if (!seco) this.vai(m === 'planta' ? { az: d.plantaAz ?? 0, el: 89.9, zoom: d.plantaZoom || 1.05 } : m === 'corte' ? { ...(d.vistaCorte || { az: d.corte?.eixo === 'z' ? 12 : 78, el: 10, zoom: 1.12 }) } : d.vista || {});
  }
  // corta em fração 0–1 ao longo do eixo; remove o lado positivo
  cortar(f, eixo = this.corte?.eixo || 'x') {
    this.corte = { f, eixo }; const c = this.cx, i = 'xyz'.indexOf(eixo), n = [0, 0, 0]; n[i] = -1;
    const lo = eixo === 'y' ? Math.max(c.min.y, 0) : c.min.getComponent(i), v = lo + (c.max.getComponent(i) - lo) * f + this.raio * 0.0007; // desvio mínimo evita vértices exatamente no plano
    this.plano.normal.set(...n); this.plano.constant = v;
    this.tampa.position.set(0, 0, 0); this.tampa.position.copy(this.centro); this.tampa.position.setComponent(i, v - 0.004 * this.raio / 50);
    this.tampa.rotation.set(eixo === 'y' ? -Math.PI / 2 : 0, eixo === 'x' ? Math.PI / 2 : 0, 0);
    this.aplica(true);
  }
  aplica(v) { this.st.forEach(s => (s.visible = v)); this.tampa.visible = v; this.suja(); }
  destaca(id) {
    this.sel = id; const p = this.def.partes.find(q => q.id === id), ids = p ? [p.id, ...(p.inclui || [])] : null;
    for (const m of this.malhas) {
      const { parte, mat, cor } = m.userData, on = ids?.includes(parte);
      if (mat === 'fantasma') { m.visible = !!on; m.material.color.set(this.def.poche || POCHE); continue; }
      m.material.color.copy(cor); if (!ids) continue;
      if (on) m.material.color.set(this.def.poche || POCHE).lerp(cor, 0.22); else if (parte !== 'chao') m.material.color.lerp(new THREE.Color('#efeae0'), 0.62);
    }
    this.suja();
  }
  clique(e) {
    const b = this.r.domElement.getBoundingClientRect(), rc = new THREE.Raycaster();
    rc.setFromCamera(new THREE.Vector2(((e.clientX - b.left) / b.width) * 2 - 1, 1 - ((e.clientY - b.top) / b.height) * 2), this.cam);
    const h = rc.intersectObjects(this.malhas.filter(m => m.visible)).find(x => this.plano.distanceToPoint(x.point) >= 0);
    const id = h?.object.userData.parte, p = this.def.partes.find(q => q.id === id || q.inclui?.includes(id)); this.aoEscolher?.(p ? p.id : null);
  }
  tamanho() {
    const w = this.alvo.clientWidth, h = this.alvo.clientHeight; if (!w || !h) return;
    this.r.setSize(w, h); this.cam.aspect = w / h; this.cam.updateProjectionMatrix();
    const W = Math.round(w * this.dpr), H = Math.round(h * this.dpr);
    this.rt?.dispose(); this.ac?.dispose();
    this.rt = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, stencilBuffer: true, samples: 0 });
    this.ac = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, depthBuffer: false });
    this.W = W; this.H = H; if (this.def && this.ultima) this.vai(this.ultima, 0); this.suja();
  }
  suja() { this.n = 0; this.roda(); }
  roda() { if (!this.raf && this.vivo && this.visivel) this.raf = requestAnimationFrame(() => { this.raf = 0; this.quadro(); }); }
  luz(i) {
    // sequência de baixa discrepância: sol = disco pequeno; céu = hemisfério
    const h = (k, b) => { let f = 1, r = 0; while (k) { f /= b; r += f * (k % b); k = Math.floor(k / b); } return r; };
    const u = h(i + 1, 2), v = h(i + 1, 3), D = this.R * 2, L = this.corte ? { x: [0.95, 0.62, 0.45], z: [0.42, 0.62, 0.95], y: [0.35, 1, 0.3] }[this.corte.eixo] : this.def.sol || [-0.55, 0.72, 0.62];
    const j = i < 0 ? 0 : 0.055; this.sol.position.set(L[0] + (h(i + 1, 5) - 0.5) * j * 2, L[1], L[2] + (h(i + 1, 7) - 0.5) * j * 2).normalize().multiplyScalar(D).add(this.centro);
    const y = Math.sqrt(1 - u * 0.96), s = Math.sqrt(1 - y * y), a = v * Math.PI * 2; this.ceu.position.set(Math.cos(a) * s, y, Math.sin(a) * s).multiplyScalar(D).add(this.centro);
    return [h(i + 1, 2) - 0.5, h(i + 1, 3) - 0.5];
  }
  quadro() {
    if (!this.def || !this.vivo || !this.W) return;
    const r = this.r, a = this.anim;
    if (a) {
      let k = Math.min((performance.now() - a.i) / a.ms, 1); const e = k < 0.5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2, L = THREE.MathUtils.lerp;
      this.ctl.target.lerpVectors(a.t0, a.t1, e);
      this.cam.position.setFromSpherical(new THREE.Spherical(L(a.s0.radius, a.s1.radius, e), L(a.s0.phi, a.s1.phi, e), a.s0.theta + a.dt * e)).add(this.ctl.target); this.cam.lookAt(this.ctl.target);
      if (k === 1) { this.anim = null; this.ctl.maxPolarAngle = a.fim; } this.n = 0;
    }
    const mexeu = this.ctl.update(); if (mexeu || a) this.n = 0;
    const parado = !a && !mexeu;
    if (!parado) {
      this.luz(6); this.ceu.castShadow = false; this.ceu.intensity = 0.55; this.hemi.intensity = 1.75; this.cam.clearViewOffset();
      r.setRenderTarget(null); r.render(this.cena, this.cam); this.roda(); return;
    }
    if (this.n < this.max) {
      const [jx, jy] = this.luz(this.n); this.ceu.castShadow = true; this.ceu.intensity = 2.2; this.hemi.intensity = this.corte ? 1.05 : 0.68;
      this.cam.setViewOffset(this.W, this.H, jx, jy, this.W, this.H);
      r.setRenderTarget(this.rt); r.render(this.cena, this.cam); this.cam.clearViewOffset();
      this.quad.material.uniforms.t.value = this.rt.texture; this.quad.material.uniforms.a.value = 1 / (this.n + 1);
      r.setRenderTarget(this.ac); r.autoClear = this.n === 0; r.render(this.quadCena, this.quadCam); r.autoClear = true;
      this.n++;
      this.saida.material.uniforms.t.value = this.ac.texture; r.setRenderTarget(null); r.render(this.saidaCena, this.quadCam);
      if (this.n < this.max) this.roda(); else this.aoTerminar?.();
    }
  }
  destroi() { this.vivo = false; cancelAnimationFrame(this.raf); this.obs.disconnect(); this.io.disconnect(); this.limpa(); this.ctl.dispose(); this.rt?.dispose(); this.ac?.dispose(); this.r.dispose(); this.r.forceContextLoss(); this.r.domElement.remove(); }
}
