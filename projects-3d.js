// Projets : une petite maquette 3D par projet, dans la même matière que le serveur du hero.
// Chaque maquette ne s'anime que lorsqu'elle est visible ; au survol, elle s'« éclate » légèrement.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const clamp = (v, a = 0, b = 1) => Math.min(Math.max(v, a), b);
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
    ? { light, body: '#efe6d8', inner: '#e3d8c6', board: '#dccfbb', edge: v('--text', '#1d1813'), edgeOpacity: .7,
        accent: v('--accent', '#b1501f'), ok: v('--ok', '#55603a'), screen: '#f8f2e8', ink: v('--text', '#1d1813'), shadow: .16 }
    : { light, body: '#242120', inner: '#191716', board: '#1e1b19', edge: v('--accent', '#d9783f'), edgeOpacity: .45,
        accent: v('--accent', '#d9783f'), ok: v('--ok', '#a3ab7f'), screen: '#16120f', ink: v('--text', '#ede4d6'), shadow: .5 };
}

/* ---------- Outils de construction partagés ---------- */
function makeKit() {
  const mats = {
    body: new THREE.MeshStandardMaterial({ roughness: .6, metalness: .25 }),
    inner: new THREE.MeshStandardMaterial({ roughness: .7, metalness: .15 }),
    board: new THREE.MeshStandardMaterial({ roughness: .8, metalness: .1 }),
    accent: new THREE.MeshStandardMaterial({ roughness: .45, metalness: .2 }),
    ok: new THREE.MeshStandardMaterial({ roughness: .5, metalness: .1 }),
    ledOk: new THREE.MeshBasicMaterial(),
    ledAccent: new THREE.MeshBasicMaterial(),
    ledOff: new THREE.MeshBasicMaterial(),
    glow: new THREE.MeshBasicMaterial(),
  };
  const edge = new THREE.LineBasicMaterial({ transparent: true });

  function part(parent, [w, h, d], mat, [x, y, z], { edges = true, radius = .03, rot } = {}) {
    const r = Math.min(radius, w / 2, h / 2, d / 2);
    const geo = r > 0 ? new RoundedBoxGeometry(w, h, d, 2, r) : new THREE.BoxGeometry(w, h, d);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(x, y, z);
    if (rot) mesh.rotation.set(...rot);
    if (edges) mesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(w, h, d)), edge));
    parent.add(mesh);
    return mesh;
  }

  // Tube entre deux points (cadre du vélo, câbles, pieds)
  function tube(parent, a, b, r, mat) {
    const dir = new THREE.Vector3().subVectors(b, a);
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(r, r, dir.length(), 14), mat);
    mesh.position.copy(a).addScaledVector(dir, .5);
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
    parent.add(mesh);
    return mesh;
  }

  function texture(w, h, draw) {
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    return { tex, redraw: p => { draw(c.getContext('2d'), p, w, h); tex.needsUpdate = true; } };
  }

  return { mats, edge, part, tube, texture };
}

function roundRect(g, x, y, w, h, r) {
  g.beginPath();
  g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
}

/* ---------- Les quatre maquettes ---------- */
const MODELS = {
  // Stage EVS : un serveur en baie piloté depuis l'écran IPDirector, les paquets circulent sur le câble
  evs(kit, root) {
    const { mats, part, tube, texture } = kit;
    const rack = new THREE.Group();
    rack.position.set(1.15, 0, 0);
    root.add(rack);
    part(rack, [1.3, 1.95, 1.15], mats.body, [0, .975, 0]);
    const units = [], leds = [];
    for (let i = 0; i < 4; i++) {
      const u = new THREE.Group();
      u.position.set(0, .35 + i * .43, .58);
      rack.add(u);
      part(u, [1.14, .34, .5], mats.inner, [0, 0, -.2]);
      part(u, [1.18, .36, .05], mats.board, [0, 0, .06]);
      part(u, [.5, .04, .02], mats.body, [-.2, -.06, .09], { edges: false, radius: 0 });
      const led = part(u, [.06, .06, .03], mats.ledOff, [.42, .06, .1], { edges: false, radius: 0 });
      leds.push({ mesh: led, kind: i === 1 ? 'accent' : 'ok', phase: i * 1.7 });
      units.push(u);
    }

    const monitor = new THREE.Group();
    monitor.position.set(-1.2, 0, .1);
    monitor.rotation.y = .28;
    root.add(monitor);
    part(monitor, [.7, .05, .45], mats.body, [0, .025, 0]);
    part(monitor, [.1, .62, .08], mats.body, [0, .33, -.08], { radius: .02 });
    part(monitor, [1.75, 1.08, .08], mats.body, [0, 1.12, 0]);
    const screen = texture(512, 316, (g, p, w, h) => {
      g.fillStyle = p.screen; g.fillRect(0, 0, w, h);
      g.lineWidth = 3;
      g.strokeStyle = p.light ? 'rgba(29,24,19,.25)' : 'rgba(237,228,214,.16)';
      g.fillStyle = p.light ? 'rgba(29,24,19,.06)' : 'rgba(237,228,214,.05)';
      roundRect(g, 34, 34, 206, 130, 12); g.fill(); g.stroke();
      g.strokeStyle = p.accent; g.fillStyle = p.light ? 'rgba(177,80,31,.1)' : 'rgba(217,120,63,.14)';
      roundRect(g, 268, 34, 206, 130, 12); g.fill(); g.stroke();
      g.fillStyle = p.accent; g.beginPath(); g.arc(448, 58, 9, 0, 7); g.fill();
      g.fillStyle = p.light ? 'rgba(29,24,19,.22)' : 'rgba(237,228,214,.18)';
      roundRect(g, 34, 196, 440, 16, 8); g.fill();
      roundRect(g, 34, 230, 290, 16, 8); g.fill();
      g.fillStyle = p.ok; roundRect(g, 34, 264, 120, 16, 8); g.fill();
    });
    const scr = new THREE.Mesh(new THREE.PlaneGeometry(1.62, 1), new THREE.MeshBasicMaterial({ map: screen.tex, toneMapped: false }));
    scr.position.set(0, 1.12, .045);
    monitor.add(scr);

    // Câble de l'écran vers la baie, avec les paquets qui circulent
    const path = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-.55, .9, -.1), new THREE.Vector3(-.1, .55, .35),
      new THREE.Vector3(.3, .5, .55), new THREE.Vector3(.5, .78, .62),
    ]);
    const cable = new THREE.Mesh(new THREE.TubeGeometry(path, 40, .022, 8), mats.inner);
    root.add(cable);
    const packets = [0, .33, .66].map(o => {
      const m = new THREE.Mesh(new THREE.SphereGeometry(.05, 12, 12), mats.glow);
      m.userData.o = o;
      root.add(m);
      return m;
    });

    return {
      zoom: 1.08,
      redraw: p => screen.redraw(p),
      update(now, e, p) {
        units.forEach((u, i) => { u.position.z = .58 + e * (.18 + i * .07); });
        leds.forEach(l => {
          const on = reducedMotion || l.kind === 'accent' || Math.sin(now / 260 + l.phase) > -.4;
          l.mesh.material = on ? (l.kind === 'accent' ? mats.ledAccent : mats.ledOk) : mats.ledOff;
        });
        packets.forEach(m => m.position.copy(path.getPointAt(reducedMotion ? m.userData.o : (now / 2400 + m.userData.o) % 1)));
        root.rotation.y = -.12;
      },
    };
  },

  // EasyShop : un casier de retrait (click & collect), une porte ouverte sur la commande, le point de collecte au-dessus
  shop(kit, root) {
    const { mats, part } = kit;
    const W = 2.5, H = 1.85, D = .8;
    part(root, [W, H, D], mats.body, [0, H / 2, 0]);
    const cols = 3, rows = 3, gw = (W - .2) / cols, gh = (H - .2) / rows;
    let door = null, hole = null;
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const x = -W / 2 + .1 + gw * (c + .5), y = .1 + gh * (r + .5);
      if (r === 1 && c === 1) {
        hole = part(root, [gw - .06, gh - .06, .04], mats.inner, [x, y, D / 2 - .01], { edges: false, radius: 0 });
        door = new THREE.Group();
        door.position.set(x - (gw - .06) / 2, y, D / 2 + .03);
        root.add(door);
        part(door, [gw - .06, gh - .06, .04], mats.board, [(gw - .06) / 2, 0, 0]);
        part(door, [.04, .2, .04], mats.accent, [gw - .16, 0, .04], { edges: false, radius: .01 });
      } else {
        part(root, [gw - .06, gh - .06, .04], mats.board, [x, y, D / 2 + .02]);
        part(root, [.04, .16, .03], mats.inner, [x + gw / 2 - .14, y, D / 2 + .05], { edges: false, radius: .01 });
      }
    }
    // La commande qui sort du casier
    const parcel = new THREE.Group();
    parcel.position.set(-W / 2 + .1 + gw * 1.5, .1 + gh * 1.5 - .06, D / 2 + .02);
    root.add(parcel);
    part(parcel, [.46, .3, .4], mats.accent, [0, 0, 0]);
    part(parcel, [.47, .05, .41], mats.board, [0, .02, 0], { edges: false, radius: .01 });
    // Écran de retrait sur le côté
    part(root, [.5, .32, .04], mats.inner, [W / 2 - .45, H - .3, D / 2 + .05]);
    // Repère du point de collecte
    const pin = new THREE.Group();
    pin.position.set(0, H + .55, 0);
    root.add(pin);
    const head = new THREE.Mesh(new THREE.SphereGeometry(.22, 24, 18), mats.ok);
    head.position.y = .12;
    const tip = new THREE.Mesh(new THREE.ConeGeometry(.19, .42, 24), mats.ok);
    tip.rotation.x = Math.PI; tip.position.y = -.17;
    const dot = new THREE.Mesh(new THREE.SphereGeometry(.08, 16, 12), mats.inner);
    dot.position.set(0, .14, .17);
    pin.add(head, tip, dot);
    root.scale.setScalar(.88);
    root.position.set(.3, -.22, 0);

    return {
      zoom: 1.2,
      update(now, e) {
        door.rotation.y = -(.75 + e * .75);
        parcel.position.z = D / 2 + .02 + e * .5;
        pin.position.y = H + .55 + (reducedMotion ? 0 : Math.sin(now / 600) * .06) + e * .12;
        pin.rotation.y = reducedMotion ? 0 : now / 1800;
        root.rotation.y = -.2;
      },
    };
  },

  // Club cycliste : un vélo, roues qui tournent (plus vite au survol)
  bike(kit, root) {
    const { mats, part, tube } = kit;
    const R = .62, y0 = R;
    const V = (x, y, z = 0) => new THREE.Vector3(x, y, z);
    const rearHub = V(-.95, y0), frontHub = V(.95, y0), bb = V(-.12, .5), seat = V(-.38, 1.32), head = V(.62, 1.3), headLow = V(.7, 1.08);
    const wheels = [];
    [rearHub, frontHub].forEach(hub => {
      const w = new THREE.Group();
      w.position.copy(hub);
      root.add(w);
      w.add(new THREE.Mesh(new THREE.TorusGeometry(R, .055, 14, 56), mats.inner));
      w.add(new THREE.Mesh(new THREE.TorusGeometry(R - .07, .018, 8, 56), mats.body));
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        tube(w, V(0, 0, 0), V(Math.cos(a) * (R - .07), Math.sin(a) * (R - .07), 0), .007, mats.body);
      }
      w.add(new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, .14, 16).rotateX(Math.PI / 2), mats.body));
      wheels.push(w);
    });
    const frame = mats.accent;
    [[rearHub, bb], [rearHub, seat], [bb, seat], [bb, headLow], [seat, head], [head, headLow], [headLow, frontHub]].forEach(([a, b]) => tube(root, a, b, .04, frame));
    tube(root, seat, V(-.43, 1.5), .028, mats.body);
    part(root, [.38, .07, .14], mats.inner, [-.45, 1.54, 0], { radius: .03 });
    tube(root, head, V(.58, 1.55), .03, mats.body);
    tube(root, V(.58, 1.55, -.28), V(.58, 1.55, .28), .025, mats.body);
    const crank = new THREE.Group();
    crank.position.copy(bb);
    root.add(crank);
    crank.add(new THREE.Mesh(new THREE.CylinderGeometry(.14, .14, .04, 24).rotateX(Math.PI / 2), mats.body));
    tube(crank, V(0, 0, .06), V(0, -.24, .06), .022, mats.body);
    tube(crank, V(0, 0, -.06), V(0, .24, -.06), .022, mats.body);
    root.position.set(-.3, .3, 0);
    root.scale.setScalar(.86);
    let spin = 0, last = performance.now();

    return {
      zoom: 1.4,
      update(now, e) {
        const dt = Math.min(now - last, 50) / 1000; last = now;
        if (!reducedMotion) spin -= dt * (1.4 + e * 6);
        wheels.forEach(w => { w.rotation.z = spin; });
        crank.rotation.z = spin * .55;
        root.rotation.y = .32;
      },
    };
  },

  // Liste de cadeaux : la boîte s'ouvre, la liste à cocher à côté
  gift(kit, root) {
    const { mats, part, texture } = kit;
    const box = new THREE.Group();
    box.position.set(.55, 0, 0);
    root.add(box);
    const S = 1.15;
    part(box, [S, S * .85, S], mats.body, [0, S * .425, 0]);
    part(box, [.2, S * .85 + .01, S + .01], mats.accent, [0, S * .425, 0], { edges: false, radius: .01 });
    part(box, [S + .01, S * .85 + .01, .2], mats.accent, [0, S * .425, 0], { edges: false, radius: .01 });
    const lid = new THREE.Group();
    box.add(lid);
    part(lid, [S + .12, .22, S + .12], mats.body, [0, 0, 0]);
    part(lid, [.2, .23, S + .13], mats.accent, [0, 0, 0], { edges: false, radius: .01 });
    part(lid, [S + .13, .23, .2], mats.accent, [0, 0, 0], { edges: false, radius: .01 });
    [-1, 1].forEach(side => {
      const loop = new THREE.Mesh(new THREE.TorusGeometry(.17, .045, 12, 32), mats.accent);
      loop.position.set(side * .17, .2, 0);
      loop.rotation.set(0, side * .5, side * .35);
      lid.add(loop);
    });

    // La liste, sur un support incliné
    const board = new THREE.Group();
    board.position.set(-1.25, 0, .3);
    board.rotation.y = .55;
    root.add(board);
    part(board, [.95, 1.35, .05], mats.body, [0, .78, 0], { rot: [-.18, 0, 0] });
    const list = texture(256, 360, (g, p, w, h) => {
      g.fillStyle = p.screen; g.fillRect(0, 0, w, h);
      const line = p.light ? 'rgba(29,24,19,.25)' : 'rgba(237,228,214,.2)';
      [0, 1, 2, 3].forEach(i => {
        const y = 46 + i * 78, done = i < 2;
        g.lineWidth = 4; g.strokeStyle = done ? p.accent : line;
        roundRect(g, 26, y, 38, 38, 6);
        if (done) { g.fillStyle = p.accent; g.fill(); } else g.stroke();
        g.fillStyle = line; roundRect(g, 84, y + 12, i === 1 ? 110 : 140, 14, 7); g.fill();
      });
    });
    const sheet = new THREE.Mesh(new THREE.PlaneGeometry(.82, 1.15), new THREE.MeshBasicMaterial({ map: list.tex, toneMapped: false }));
    sheet.position.set(0, .76, .03);
    sheet.rotation.x = -.18;
    board.add(sheet);

    return {
      zoom: 1.35,
      redraw: p => list.redraw(p),
      update(now, e) {
        const float = reducedMotion ? 0 : Math.sin(now / 900) * .03;
        lid.position.y = S * .85 + .11 + .06 + e * .55 + float;
        lid.rotation.z = e * .18;
        lid.rotation.x = -e * .08;
        root.rotation.y = -.05;
      },
    };
  },
};

/* ---------- Montage d'une maquette dans sa carte ---------- */
function mount(visual) {
  const kind = visual.dataset.model;
  if (!MODELS[kind]) return;
  const project = visual.closest('.project');

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.domElement.className = 'project-3d';
  visual.prepend(renderer.domElement);
  visual.classList.add('has-3d');

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), .04).texture;
  const camera = new THREE.PerspectiveCamera(24, 1.6, .1, 100);
  camera.position.set(6.4, 4.6, 8.2);
  camera.lookAt(0, .95, 0);
  const ambient = new THREE.AmbientLight('#ffffff', .4);
  const key = new THREE.DirectionalLight('#fff0e2', 1.2);
  key.position.set(5, 9, 6);
  const rim = new THREE.DirectionalLight('#d9783f', 1.4);
  rim.position.set(-7, -1.5, -6);
  scene.add(ambient, key, rim);

  const kit = makeKit();
  const root = new THREE.Group();
  scene.add(root);
  const model = MODELS[kind](kit, root);

  // Ombre douce au sol
  const sc = document.createElement('canvas');
  sc.width = sc.height = 128;
  const sg = sc.getContext('2d');
  const grad = sg.createRadialGradient(64, 64, 0, 64, 64, 64);
  grad.addColorStop(0, 'rgba(0,0,0,1)'); grad.addColorStop(1, 'rgba(0,0,0,0)');
  sg.fillStyle = grad; sg.fillRect(0, 0, 128, 128);
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 2.6), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sc), transparent: true, depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = -.01;
  scene.add(shadow);

  let palette;
  function applyTheme() {
    palette = readPalette();
    const p = palette, m = kit.mats;
    m.body.color.set(p.body); m.body.metalness = p.light ? 0 : .25; m.body.roughness = p.light ? .95 : .62;
    m.inner.color.set(p.inner); m.inner.metalness = p.light ? 0 : .15; m.inner.roughness = p.light ? 1 : .7;
    m.board.color.set(p.board); m.board.metalness = p.light ? 0 : .1;
    m.accent.color.set(p.accent); m.ok.color.set(p.ok);
    m.ledOk.color.set(p.ok); m.ledAccent.color.set(p.accent); m.glow.color.set(p.accent);
    m.ledOff.color.set(p.light ? '#cbbfac' : '#3a332d');
    kit.edge.color.set(p.edge); kit.edge.opacity = p.edgeOpacity;
    shadow.material.opacity = p.shadow;
    ambient.intensity = p.light ? 1.6 : .45;
    key.intensity = p.light ? 1.1 : 1.15;
    rim.intensity = p.light ? 0 : 1.4;
    scene.environmentIntensity = p.light ? .25 : .45;
    renderer.toneMappingExposure = p.light ? 1.15 : 1.05;
    if (model.redraw) model.redraw(p);
    request();
  }
  new MutationObserver(applyTheme).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  let width = 1, height = 1;
  function resize() {
    width = visual.clientWidth || 1; height = visual.clientHeight || 1;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    // Le modèle tient dans la hauteur ; on dézoome si la carte devient étroite
    camera.zoom = 1.28 * (model.zoom || 1) * Math.min(1, (width / height) / 1.6);
    camera.updateProjectionMatrix();
    request();
  }
  new ResizeObserver(resize).observe(visual);

  let hover = false, px = 0, py = 0, explode = 0, raf = 0, visible = false, last = performance.now();
  if (finePointer) {
    project.addEventListener('pointerenter', () => { hover = true; request(); });
    project.addEventListener('pointerleave', () => { hover = false; px = py = 0; request(); });
    visual.addEventListener('pointermove', e => {
      const r = visual.getBoundingClientRect();
      px = ((e.clientX - r.left) / r.width - .5) * 2;
      py = ((e.clientY - r.top) / r.height - .5) * 2;
    });
  }

  const tilt = new THREE.Group();
  scene.remove(root); tilt.add(root); scene.add(tilt);

  function frame(now) {
    raf = 0;
    const dt = Math.min(now - last, 50) / 1000; last = now;
    const target = hover ? 1 : 0;
    explode = reducedMotion ? target : explode + (target - explode) * (1 - Math.pow(.004, dt));
    const e = easeInOut(clamp(explode));
    model.update(now, e, palette);
    const sway = reducedMotion ? 0 : Math.sin(now / 2600) * .12;
    tilt.rotation.y += ((sway + px * .25) - tilt.rotation.y) * .06;
    tilt.rotation.x += ((py * .05) - tilt.rotation.x) * .06;
    renderer.render(scene, camera);
    const settling = Math.abs(target - explode) > .001;
    if (visible && !document.hidden && (!reducedMotion || settling)) raf = requestAnimationFrame(frame);
  }
  function request() {
    if (!raf && visible && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(frame); }
  }
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; request(); }, { rootMargin: '120px 0px' }).observe(visual);
  document.addEventListener('visibilitychange', request);

  applyTheme();
  resize();
}

if (webglAvailable()) {
  document.querySelectorAll('.project-visual[data-model]').forEach(visual => {
    try { mount(visual); } catch (err) { console.warn('maquette 3D désactivée', err); }
  });
}
