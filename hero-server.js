// Hero : serveur en vue éclatée (prototype). Chaque étage = une couche du métier fullstack.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const host = document.querySelector('[data-hero-3d]');
const visual = host && host.closest('.hero-visual');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

const clamp = (v, a = 0, b = 1) => Math.min(Math.max(v, a), b);
const easeOut = t => 1 - Math.pow(1 - t, 3);
const easeInOut = t => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

function webglAvailable() {
  try {
    const c = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
  } catch { return false; }
}

function readPalette() {
  const cs = getComputedStyle(document.documentElement);
  const v = (name, fallback) => cs.getPropertyValue(name).trim() || fallback;
  const light = document.documentElement.dataset.theme === 'light';
  return light
    ? { light, body: '#efe6d8', inner: '#e3d8c6', board: '#dccfbb', edge: v('--text', '#1d1813'), edgeOpacity: .78,
        accent: v('--accent', '#b1501f'), ok: v('--ok', '#55603a'), screen: '#f8f2e8', ink: v('--text', '#1d1813'), shadow: .16 }
    : { light, body: '#242120', inner: '#191716', board: '#1e1b19', edge: v('--accent', '#d9783f'), edgeOpacity: .5,
        accent: v('--accent', '#d9783f'), ok: v('--ok', '#a3ab7f'), screen: '#16120f', ink: v('--text', '#ede4d6'), shadow: .5 };
}

if (host && webglAvailable()) {
  try { mount(); } catch (err) { console.warn('hero 3D désactivé', err); }
}

function mount() {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  host.prepend(renderer.domElement);
  visual.classList.add('has-3d');

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), .04).texture;

  const camera = new THREE.PerspectiveCamera(26, 1, .1, 100);
  camera.position.set(7.4, 6.2, 9.6);
  camera.lookAt(0, .9, 0);

  const ambient = new THREE.AmbientLight('#ffffff', .35);
  const key = new THREE.DirectionalLight('#fff0e2', 1.7);
  key.position.set(5, 9, 6);
  const rim = new THREE.DirectionalLight('#d9783f', 2.6);
  rim.position.set(-7, -1.5, -6);
  scene.add(ambient, key, rim);

  // ---------- matériaux (mis à jour au changement de thème) ----------
  const mats = {
    body: new THREE.MeshStandardMaterial({ roughness: .5, metalness: .55 }),
    inner: new THREE.MeshStandardMaterial({ roughness: .7, metalness: .3 }),
    board: new THREE.MeshStandardMaterial({ roughness: .8, metalness: .15 }),
    ledOk: new THREE.MeshBasicMaterial(),
    ledAccent: new THREE.MeshBasicMaterial(),
    ledOff: new THREE.MeshBasicMaterial({ color: '#3a332d' }),
    packet: new THREE.MeshBasicMaterial({ transparent: true }),
    cable: new THREE.MeshStandardMaterial({ roughness: .6, metalness: .1 }),
  };

  const root = new THREE.Group();
  scene.add(root);

  const W = 4.2, D = 2.8;
  const layers = [];

  function makeLayer(index) {
    const group = new THREE.Group();
    const edge = new THREE.LineBasicMaterial({ transparent: true });
    const layer = { index, group, edge, meshes: [], anchor: new THREE.Vector3(), leds: [] };
    root.add(group);
    layers.push(layer);
    return layer;
  }

  function part(layer, [w, h, d], mat, [x, y, z], { edges = true, radius = .025, rot } = {}) {
    const geo = radius ? new RoundedBoxGeometry(w, h, d, 2, Math.min(radius, w / 2, h / 2, d / 2)) : new THREE.BoxGeometry(w, h, d);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(x, y, z);
    if (rot) mesh.rotation.set(...rot);
    mesh.userData.layer = layer.index;
    if (edges) mesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(w, h, d)), layer.edge));
    layer.group.add(mesh);
    layer.meshes.push(mesh);
    return mesh;
  }

  function led(layer, pos, kind = 'ok', size = .05, delay = 0) {
    const m = part(layer, [size, size, size], mats.ledOff, pos, { edges: false, radius: 0 });
    layer.leds.push({ mesh: m, kind, delay, phase: Math.random() * 6 });
    return m;
  }

  // Étage 0 : données (châssis, baies de disques, façade)
  const L0 = makeLayer(0);
  part(L0, [W, .06, D], mats.body, [0, .03, 0]);
  part(L0, [.06, .56, D], mats.body, [-W / 2 + .03, .31, 0]);
  part(L0, [.06, .56, D], mats.body, [W / 2 - .03, .31, 0]);
  part(L0, [W, .56, .06], mats.body, [0, .31, -D / 2 + .03]);
  part(L0, [W + .14, .64, .08], mats.body, [0, .32, D / 2 + .02]);
  [-1.5, -.55, .4].forEach((x, i) => {
    part(L0, [.86, .44, .04], mats.inner, [x, .32, D / 2 + .08]);
    part(L0, [.84, .4, .95], mats.inner, [x, .3, D / 2 - .5], { edges: false });
    part(L0, [.5, .03, .02], mats.body, [x - .1, .22, D / 2 + .1], { edges: false, radius: 0 });
    led(L0, [x + .3, .44, D / 2 + .11], 'ok', .05, i * .7);
  });
  led(L0, [1.62, .44, D / 2 + .11], 'accent', .07, 0);
  part(L0, [.5, .06, .02], mats.inner, [1.62, .26, D / 2 + .1], { edges: false, radius: 0 });
  L0.anchor.set(W / 2 + .05, .32, D / 2 - .2);

  // Étage 1 : logique (carte mère, processeurs, mémoire, ventilateurs)
  const L1 = makeLayer(1);
  part(L1, [W - .3, .04, 1.55], mats.board, [0, .1, -.5]);
  const fans = [];
  [-.85, .55].forEach(cx => {
    part(L1, [.62, .06, .62], mats.inner, [cx, .15, -.5]);
    for (let i = 0; i < 8; i++) part(L1, [.62, .24, .018], mats.body, [cx, .3, -.78 + i * .08], { edges: i === 0 || i === 7, radius: 0 });
    [-1, 1].forEach(side => {
      for (let r = 0; r < 4; r++) part(L1, [.03, .22, 1.1], mats.inner, [cx + side * (.42 + r * .06), .23, -.5], { edges: r === 0, radius: 0 });
    });
  });
  for (let i = 0; i < 5; i++) {
    const x = -1.64 + i * .82;
    part(L1, [.66, .46, .14], mats.inner, [x, .33, .62]);
    const rotor = new THREE.Group();
    rotor.position.set(x, .33, .7);
    for (let b = 0; b < 5; b++) {
      const blade = new THREE.Mesh(new THREE.BoxGeometry(.05, .17, .012), mats.body);
      blade.position.y = .1;
      const arm = new THREE.Group();
      arm.rotation.z = b * Math.PI * 2 / 5;
      blade.rotation.y = .5;
      arm.add(blade);
      rotor.add(arm);
    }
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, .03, 16), mats.body);
    hub.rotation.x = Math.PI / 2;
    rotor.add(hub);
    L1.group.add(rotor);
    fans.push(rotor);
  }
  L1.anchor.set(W / 2 - .15, .2, -.4);

  // Étage 2 : communication (carte réseau, ports, câble et paquets)
  const L2 = makeLayer(2);
  part(L2, [2, .04, 1.05], mats.board, [.9, .5, -.78]);
  part(L2, [1.7, .2, .5], mats.inner, [.9, .62, -.95]);
  for (let i = 0; i < 4; i++) {
    const x = .25 + i * .36;
    part(L2, [.26, .18, .14], mats.body, [x, .58, -D / 2 - .02]);
    led(L2, [x - .07, .7, -D / 2 - .06], i % 2 ? 'accent' : 'ok', .04, i * .4);
  }
  part(L2, [.5, .12, .16], mats.body, [-.5, .58, -D / 2 - .02]);
  part(L2, [.5, .12, .16], mats.body, [-1.1, .58, -D / 2 - .02]);
  const cablePath = new THREE.CatmullRomCurve3([
    new THREE.Vector3(.25, .58, -D / 2 - .1),
    new THREE.Vector3(.1, .55, -D / 2 - .7),
    new THREE.Vector3(-.9, .7, -D / 2 - 1.1),
    new THREE.Vector3(-2.4, 1, -D / 2 - .8),
    new THREE.Vector3(-3.6, 1.2, -D / 2 + .2),
  ]);
  const cable = new THREE.Mesh(new THREE.TubeGeometry(cablePath, 60, .025, 8, false), mats.cable);
  cable.userData.layer = 2;
  L2.group.add(cable);
  L2.meshes.push(cable);
  const packets = Array.from({ length: 4 }, (_, i) => {
    const m = new THREE.Mesh(new THREE.SphereGeometry(.055, 12, 12), mats.packet);
    m.userData.offset = i / 4;
    m.userData.dir = i % 2 ? -1 : 1;
    L2.group.add(m);
    return m;
  });
  L2.anchor.set(W / 2 - .5, .55, -.9);

  // Étage 3 : interface (capot avec écran)
  const L3 = makeLayer(3);
  part(L3, [W, .05, D], mats.body, [0, .86, 0]);
  part(L3, [2.9, .02, 1.72], mats.inner, [0, .895, .05], { radius: .008 });
  const screenCanvas = document.createElement('canvas');
  screenCanvas.width = 1024; screenCanvas.height = 600;
  const screenTex = new THREE.CanvasTexture(screenCanvas);
  screenTex.colorSpace = THREE.SRGBColorSpace;
  screenTex.anisotropy = 8;
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(2.78, 1.62), new THREE.MeshBasicMaterial({ map: screenTex, toneMapped: false }));
  screen.rotation.x = -Math.PI / 2;
  screen.position.set(0, .908, .05);
  screen.userData.layer = 3;
  L3.group.add(screen);
  L3.meshes.push(screen);
  L3.anchor.set(W / 2, .88, .2);

  const graph = Array.from({ length: 28 }, (_, i) => .5 + Math.sin(i * .6) * .2);
  function drawScreen(p, t = 0) {
    const g = screenCanvas.getContext('2d');
    const { width: w, height: h } = screenCanvas;
    const faint = p.light ? 'rgba(29,24,19,.12)' : 'rgba(237,228,214,.08)';
    const mid = p.light ? 'rgba(29,24,19,.28)' : 'rgba(237,228,214,.2)';
    g.fillStyle = p.screen; g.fillRect(0, 0, w, h);
    g.fillStyle = faint; g.fillRect(0, 0, w, 64);
    ['#ff5f57', '#febc2e', '#28c840'].forEach((c, i) => { g.fillStyle = c; g.beginPath(); g.arc(36 + i * 26, 32, 8, 0, 7); g.fill(); });
    g.fillStyle = mid; g.fillRect(w - 260, 24, 200, 16);
    g.fillStyle = faint; g.fillRect(0, 64, 200, h - 64);
    for (let i = 0; i < 5; i++) { g.fillStyle = i === 1 ? p.accent : mid; g.fillRect(32, 104 + i * 52, i === 1 ? 120 : 100 + (i * 17) % 40, 14); }
    const cards = [[232, 96], [500, 96], [768, 96]];
    cards.forEach(([x, y], i) => {
      g.fillStyle = faint; g.fillRect(x, y, 240, 130);
      g.fillStyle = i === 0 ? p.accent : mid; g.fillRect(x + 24, y + 28, 90, 12);
      g.fillStyle = p.ink; g.globalAlpha = .85; g.fillRect(x + 24, y + 62, 60 + i * 22, 34); g.globalAlpha = 1;
    });
    g.fillStyle = faint; g.fillRect(232, 254, 776, 314);
    g.strokeStyle = p.accent; g.lineWidth = 5; g.lineJoin = 'round';
    g.beginPath();
    graph.forEach((v, i) => {
      const x = 262 + i * (716 / (graph.length - 1));
      const y = 540 - v * 240;
      i ? g.lineTo(x, y) : g.moveTo(x, y);
    });
    g.stroke();
    g.globalAlpha = .14; g.lineTo(978, 548); g.lineTo(262, 548); g.fillStyle = p.accent; g.fill(); g.globalAlpha = 1;
    g.fillStyle = p.ok; g.beginPath(); g.arc(978, 540 - graph[graph.length - 1] * 240, 9, 0, 7); g.fill();
    screenTex.needsUpdate = true;
  }

  // Ombre douce sous le serveur
  const shadowCanvas = document.createElement('canvas');
  shadowCanvas.width = shadowCanvas.height = 128;
  const sg = shadowCanvas.getContext('2d');
  const grad = sg.createRadialGradient(64, 64, 0, 64, 64, 64);
  grad.addColorStop(0, 'rgba(0,0,0,1)'); grad.addColorStop(1, 'rgba(0,0,0,0)');
  sg.fillStyle = grad; sg.fillRect(0, 0, 128, 128);
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(W * 1.7, D * 1.9), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(shadowCanvas), transparent: true, depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = -.02;
  root.add(shadow);

  // ---------- thème ----------
  let palette;
  function applyTheme() {
    palette = readPalette();
    const p = palette;
    mats.body.color.set(p.body); mats.body.metalness = p.light ? 0 : .25; mats.body.roughness = p.light ? .95 : .62;
    mats.inner.color.set(p.inner); mats.inner.metalness = p.light ? 0 : .15; mats.inner.roughness = p.light ? 1 : .7;
    mats.board.color.set(p.board); mats.board.metalness = p.light ? 0 : .15;
    mats.cable.color.set(p.light ? p.edge : '#3a322c');
    mats.ledOk.color.set(p.ok); mats.ledAccent.color.set(p.accent); mats.packet.color.set(p.accent);
    mats.ledOff.color.set(p.light ? '#cbbfac' : '#3a332d');
    layers.forEach(l => l.edge.color.set(p.edge));
    shadow.material.opacity = p.shadow;
    ambient.intensity = p.light ? 1.6 : .4;
    key.intensity = p.light ? 1.1 : 1.15;
    rim.intensity = p.light ? 0 : 1.6;
    scene.environmentIntensity = p.light ? .25 : .45;
    renderer.toneMappingExposure = p.light ? 1.15 : 1.05;
    drawScreen(p);
    requestRender();
  }
  new MutationObserver(applyTheme).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  // ---------- étiquettes HTML ----------
  const labels = [...host.querySelectorAll('[data-layer]')].sort((a, b) => a.dataset.layer - b.dataset.layer);
  labels.forEach((el, i) => {
    el.addEventListener('pointerenter', () => { labelHover = i; requestRender(); });
    el.addEventListener('pointerleave', () => { labelHover = -1; requestRender(); });
  });

  // ---------- interactions ----------
  const raycaster = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  let pointerInside = false, px = 0, py = 0, meshHover = -1, labelHover = -1;
  const allMeshes = layers.flatMap(l => l.meshes);

  host.addEventListener('pointermove', e => {
    const r = host.getBoundingClientRect();
    px = ((e.clientX - r.left) / r.width - .5) * 2;
    py = ((e.clientY - r.top) / r.height - .5) * 2;
    ndc.set(px, -py);
    raycaster.setFromCamera(ndc, camera);
    const hit = raycaster.intersectObjects(allMeshes, false)[0];
    meshHover = hit ? hit.object.userData.layer : -1;
    requestRender();
  });
  host.addEventListener('pointerenter', () => { pointerInside = true; requestRender(); });
  host.addEventListener('pointerleave', () => { pointerInside = false; px = py = 0; meshHover = -1; requestRender(); });

  let scrollClose = 0;
  const readScroll = () => {
    const r = host.getBoundingClientRect();
    scrollClose = clamp((80 - r.top) / (r.height * .6));
    requestRender();
  };
  window.addEventListener('scroll', readScroll, { passive: true });

  // ---------- boucle ----------
  const OFFSETS = [0, 1.3, 2.4, 3.45];
  const tmp = new THREE.Vector3();
  let explode = reducedMotion ? 1 : 0, introStart = null, raf = 0, visible = false, last = performance.now();
  let width = 1, height = 1, fitScale = 1;
  const intro = document.querySelector('.hero-intro');

  function resize() {
    width = host.clientWidth || 1; height = host.clientHeight || 1;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    const fitToIntro = parseFloat(getComputedStyle(visual).getPropertyValue('--hero-fit')) > 0;
    // Sur ordinateur, le canevas couvre toute la colonne : on cadre le serveur dans la zone libre sous l'accroche.
    const top = fitToIntro && intro ? clamp(intro.offsetTop + intro.offsetHeight - visual.offsetTop + 24, 0, height * .6) : 0;
    const avail = Math.max(height - top - 8, 1);
    fitScale = (avail / height) * Math.min(1, width / avail);
    if (top) camera.setViewOffset(width, height, 0, -top / 2, width, height);
    else camera.clearViewOffset();
    camera.updateProjectionMatrix();
    requestRender();
  }
  const ro = new ResizeObserver(resize);
  ro.observe(host);
  if (intro) ro.observe(intro);

  function frame(now) {
    raf = 0;
    const dt = Math.min(now - last, 50) / 1000; last = now;
    if (introStart === null) introStart = now;
    const intro = reducedMotion ? 1 : clamp((now - introStart) / 1600);

    const autoOpen = now - introStart > 2500 ? 1 : 0;
    const target = reducedMotion ? 1 : Math.max(autoOpen * (1 - scrollClose), finePointer && pointerInside ? 1 : 0);
    explode += (target - explode) * (1 - Math.pow(.002, dt));
    const e = easeInOut(clamp(explode));
    const narrow = width < 560;

    layers.forEach((l, i) => {
      const k = easeOut(clamp((intro - i * .12) / .7));
      const offset = narrow && i === 3 ? OFFSETS[i] + .45 : OFFSETS[i];
      l.group.position.y = offset * e + (1 - k) * (2.4 + i * .9);
      l.group.rotation.y = (1 - k) * (i % 2 ? .5 : -.5);
      l.group.visible = k > 0;
      const active = labelHover >= 0 ? labelHover : (e > .5 ? meshHover : -1);
      l.edge.opacity = active < 0 ? palette.edgeOpacity : active === i ? 1 : palette.edgeOpacity * .3;
    });

    root.position.y = (narrow ? -1.95 : -1.75) * e + (reducedMotion ? 0 : Math.sin(now / 1500) * .05);
    root.position.x = (narrow ? -1.35 : -.55) * e;
    camera.zoom = ((narrow ? 1.05 : 1.1) - (narrow ? .25 : .24) * e) * fitScale;
    camera.updateProjectionMatrix();
    const ry = -.15 + px * .16, rx = py * .06;
    root.rotation.y += (ry - root.rotation.y) * .06;
    root.rotation.x += (rx - root.rotation.x) * .06;

    const booted = now - introStart - 1500;
    layers.forEach(l => l.leds.forEach(d => {
      const on = reducedMotion || booted > d.delay * 220;
      const blink = reducedMotion || d.kind === 'accent' || Math.sin(now / 260 + d.phase) > -.4;
      d.mesh.material = on && blink ? (d.kind === 'accent' ? mats.ledAccent : mats.ledOk) : mats.ledOff;
    }));

    if (!reducedMotion) {
      fans.forEach((f, i) => { f.rotation.z -= dt * (9 + i); });
      packets.forEach(m => {
        const t = ((now / 2600) * m.userData.dir + m.userData.offset) % 1;
        m.position.copy(cablePath.getPointAt(t < 0 ? t + 1 : t));
      });
      if (Math.floor(now / 450) !== Math.floor((now - dt * 1000) / 450)) {
        graph.shift(); graph.push(clamp(graph[graph.length - 1] + (Math.random() - .45) * .22, .15, .9));
        drawScreen(palette);
      }
    } else {
      packets.forEach(m => m.position.copy(cablePath.getPointAt(m.userData.offset)));
    }

    renderer.render(scene, camera);

    // étiquettes : position projetée + apparition échelonnée
    const active = labelHover >= 0 ? labelHover : (e > .5 ? meshHover : -1);
    labels.forEach((el, i) => {
      const l = layers[i];
      tmp.copy(l.anchor);
      l.group.localToWorld(tmp);
      tmp.project(camera);
      const x = (tmp.x + 1) / 2 * width, y = (1 - tmp.y) / 2 * height;
      el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      el.classList.toggle('show', e > .45 + i * .1 && intro === 1);
      el.classList.toggle('on', active === i);
    });

    const settling = Math.abs(target - explode) > .001 || intro < 1;
    if (visible && !document.hidden && (!reducedMotion || settling)) raf = requestAnimationFrame(frame);
  }

  function requestRender() {
    if (!raf && visible && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(frame); }
  }
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; requestRender(); }).observe(host);
  document.addEventListener('visibilitychange', requestRender);

  applyTheme();
  readScroll();
  resize();
}
