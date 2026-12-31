
{
const $ = i => document.getElementById(i), V3 = window.V3, still = matchMedia('(prefers-reduced-motion:reduce)').matches;
const mix = (a, b, t) => a + (b - a) * t, clamp = (v, a, b) => Math.min(b, Math.max(a, v)), ease = t => t * t * (3 - 2 * t), num = (x, d = 1) => V3.f(x, d);
let lib;

const script = src => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = () => window.THREE ? ok() : no(new Error('3D кітапханасы оқылмады')); s.onerror = () => { s.remove(); no(new Error('3D кітапханасы жүктелмеді')); }; document.head.append(s); });
const load = () => lib || (lib = script('../lib/three.min.js').catch(() => script('https://cdn.jsdelivr.net/npm/three@0.149.0/build/three.min.js')).then(() => { THREE.ColorManagement.legacyMode = false; }).catch(e => { lib = null; throw e; }));


const stage = (el, ratio, fov) => {
  let r; try { r = new THREE.WebGLRenderer({ antialias: true, alpha: true }); } catch { try { r = new THREE.WebGLRenderer({ alpha: true, precision: 'mediump' }); } catch { throw new Error('браузер 3D графиканы (WebGL) қосуға рұқсат бермеді'); } }
  r.setPixelRatio(Math.min(devicePixelRatio, 2)); r.outputEncoding = THREE.sRGBEncoding; r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = .92; r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap;
  el.prepend(r.domElement); r.domElement.style.cssText = 'display:block;width:100%;height:100%';
  const S = new THREE.Scene(), cam = new THREE.PerspectiveCamera(fov, 1, .1, 200);
  { const e = new THREE.Scene(); e.background = new THREE.Color(0x6f7a90); const q = (x, y, z, w, h, k) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(0xffffff).multiplyScalar(k), side: 2 })); m.position.set(x, y, z); m.lookAt(0, 0, 0); e.add(m); }; q(0, 9, 0, 12, 8, 1.5); q(-9, 3, 4, 3, 9, 3); q(9, 2, 3, 2, 9, 1.8); q(0, -9, 0, 20, 20, .25); S.environment = new THREE.PMREMGenerator(r).fromScene(e, .03).texture; }
  const sun = new THREE.DirectionalLight(0xfff3e0, 1.9); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.radius = 4; sun.shadow.bias = -.0005; sun.shadow.normalBias = .02; S.add(sun, sun.target);
  const st = { r, S, cam, sun, w: 1, h: 1, tags: [], loops: new Set(), drag: 0 };
  let vis = false, req = 0, prev = 0;
  const frame = now => { req = 0; const dt = Math.min(.05, (now - prev) / 1000 || .016); prev = now; let more = false; for (const f of [...st.loops]) if (f(dt) === false) st.loops.delete(f); else more = true;
    st.before?.(); r.render(S, cam); const put = []; for (const t of st.apart ? [...st.tags].sort((a, b) => (b.top || 0) - (a.top || 0)) : st.tags) { const p = t.at && t.at(); t.e.style.opacity = p ? 1 : 0; if (!p) continue; const q = p.clone().project(cam), ew = t.e.offsetWidth, eh = t.e.offsetHeight; X = clamp((q.x + 1) / 2 * st.w - ew / 2, 4, st.w - ew - 4), Y0 = clamp((1 - q.y) / 2 * st.h - eh / 2, 4, st.h - eh - 4); let Y = Y0;
      if (st.apart) { for (const k of [0, -1, 1, -2, 2, -3]) { Y = Y0 + k * eh * .62; if (Y >= 4 && Y <= st.h - eh - 4 && !put.some(b => X < b[0] + b[2] + 3 && b[0] < X + ew + 3 && Y < b[1] + b[3] + 3 && b[1] < Y + eh + 3)) break; Y = Y0; } put.push([X, Y, ew, eh]); }
      t.e.style.transform = `translate(${X}px,${Y}px)`; }
    if (more) st.draw(); };
  st.draw = () => { if (vis && !req && !st.dead) req = requestAnimationFrame(frame); };
  st.loop = f => { st.loops.add(f); st.draw(); };
  st.tag = (cls = '') => { const e = document.createElement('span'); e.className = 't3 ' + cls; el.append(e); const t = { e, at: null, set: s => { if (e.textContent !== s) e.textContent = s; } }; st.tags.push(t); return t; };
  const size = () => { st.w = el.clientWidth || 1; st.h = Math.round(clamp(st.w * ratio, 230, 460)); el.style.height = st.h + 'px'; r.setSize(st.w, st.h, false); cam.aspect = st.w / st.h; cam.updateProjectionMatrix(); st.draw(); };
  st.ro = new ResizeObserver(size); st.ro.observe(el); size();
  st.io = new IntersectionObserver(e => { vis = e[e.length - 1].isIntersecting; if (vis) { prev = 0; st.seen?.(); st.draw(); } }, { rootMargin: '80px' }); st.io.observe(el);
  
  const ray = new THREE.Raycaster(); let d = null;
  el.style.touchAction = 'pan-y';
  r.domElement.onpointerdown = e => { d = { x: e.clientX, y: e.clientY, a: st.drag, m: 0 }; };
  r.domElement.onpointermove = e => { if (!d) return; d.m = Math.max(d.m, Math.hypot(e.clientX - d.x, e.clientY - d.y)); if (d.m > 6) { r.domElement.setPointerCapture(e.pointerId); st.drag = d.a - (e.clientX - d.x) * .008; st.draw(); } };
  r.domElement.onpointerup = e => { if (d && d.m <= 6) { const b = r.domElement.getBoundingClientRect(); ray.setFromCamera(new THREE.Vector2((e.clientX - b.left) / b.width * 2 - 1, 1 - (e.clientY - b.top) / b.height * 2), cam); for (const h of ray.intersectObjects(S.children, true)) { let o = h.object; while (o && !o.userData.hit) o = o.parent; if (o) { o.userData.hit(); break; } } } d = null; };
  r.domElement.onpointercancel = () => d = null;
  st.dispose = () => { st.dead = true; vis = false; st.loops.clear(); cancelAnimationFrame(req); st.ro.disconnect(); st.io.disconnect(); S.traverse(o => { o.geometry?.dispose(); for (const m of [].concat(o.material || [])) { m.map?.dispose(); m.dispose(); } }); r.dispose(); r.forceContextLoss(); el.replaceChildren(); el.style.height = ''; };
  return st;
};
const V = (x, y, z) => new THREE.Vector3(x, y, z), std = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: .6, ...o });
const add = (p, g, m, x = 0, y = 0, z = 0, sh = true) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = sh; o.receiveShadow = true; p.add(o); return o; };
const cyl = (a, b, h, n = 32, open = false) => new THREE.CylinderGeometry(a, b, h, n, 1, open);

const rb = (w, h, d, q = .03) => { q = Math.min(q, w / 3, h / 3, d / 3); const s = new THREE.Shape(), x = w / 2 - q, y = d / 2 - q, c = Math.min(q, x, y); s.moveTo(-x + c, -y); s.lineTo(x - c, -y); s.quadraticCurveTo(x, -y, x, -y + c); s.lineTo(x, y - c); s.quadraticCurveTo(x, y, x - c, y); s.lineTo(-x + c, y); s.quadraticCurveTo(-x, y, -x, y - c); s.lineTo(-x, -y + c); s.quadraticCurveTo(-x, -y, -x + c, -y); const g = new THREE.ExtrudeGeometry(s, { depth: h - 2 * q, bevelSize: q, bevelThickness: q, bevelSegments: 3, curveSegments: 5 }); g.translate(0, 0, q); g.rotateX(-Math.PI / 2); return g; };
const tex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; t.anisotropy = 8; t.wrapS = t.wrapT = 1000; return t; };

if (V3) V3.kit = { load, stage, V, std, add, cyl, rb, tex, num, clamp, mix, ease, still };


const flat = el => {
  const st = stage(el, .82, 28), { S, cam, sun } = st, H = 1.5, W = 7, D = 5.2, all = new THREE.Group(), up = new THREE.Group(); S.add(all); all.add(up); all.position.set(-W / 2, 0, -D / 2);
  sun.position.set(-6, 10, 5); Object.assign(sun.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6, near: 1, far: 26 });
  const wood = (a, b) => tex(512, 512, (g, w) => { for (let i = 0; i < 8; i++) for (let j = 0; j < 3; j++) { g.fillStyle = (i * 7 + j * 5) % 3 ? a : b; g.fillRect(j * 171 - (i % 2) * 85, i * 64, 171, 64); g.fillRect(j * 171 - (i % 2) * 85 + 512, i * 64, 171, 64); g.strokeStyle = '#00000018'; for (let k = 0; k < 5; k++) { g.beginPath(); g.moveTo(j * 171, i * 64 + k * 13 + 4); g.lineTo(j * 171 + 171, i * 64 + k * 13 + 8); g.stroke(); } } g.strokeStyle = '#0000003a'; g.lineWidth = 2; for (let i = 0; i < 8; i++) { g.strokeRect(-4, i * 64, w + 8, 64); for (let j = 0; j < 4; j++) { g.beginPath(); g.moveTo(j * 171 - (i % 2) * 85, i * 64); g.lineTo(j * 171 - (i % 2) * 85, i * 64 + 64); g.stroke(); } } });
  const tile = (a, l) => tex(128, 128, g => { g.fillStyle = l; g.fillRect(0, 0, 128, 128); g.fillStyle = a; for (const [x, y] of [[2, 2], [66, 2], [2, 66], [66, 66]]) g.fillRect(x, y, 60, 60); });
  const F = [[wood('#d9ae7c', '#cfa06c'), .45], [wood('#c98f5f', '#bd8252'), .45], [tile('#eef0ea', '#c5ccc4'), 1.25], [tile('#dcd3c6', '#b9ae9e'), 1.25], [tile('#bfe0e4', '#8fbcc2'), 1.7]];
  const floors = V3.rooms.map(([n, x, z, w, d], i) => { const t = F[i][0]; t.repeat.set(w * F[i][1], d * F[i][1]); const m = std(0xffffff, { map: t, roughness: .5 }), o = add(all, new THREE.PlaneGeometry(w, d), m, x + w / 2, .001, z + d / 2, false); o.rotation.x = -Math.PI / 2; o.userData.hit = () => V3.pickRoom(i); return m; });
  add(all, rb(W + .5, .16, D + .5, .05), std(0x8d93ad), W / 2, -.18, D / 2);
  
  const wm = std(0xf6f1e8, { roughness: .85 }), cap = std(0x14183a), gm = std(0xbfe4f5, { transparent: true, opacity: .4, roughness: .05 }), fr = std(0xffffff), T = .1;
  const wall = (ax, fix, a, b, ops = [], H = 1.5) => { const put = (s, e, y0, y1, m, th = T) => { const L = e - s, o = add(up, new THREE.BoxGeometry(ax ? th : L, y1 - y0, ax ? L : th), m); o.position.set(ax ? fix : (s + e) / 2, (y0 + y1) / 2, ax ? (s + e) / 2 : fix); return o; };
    let p = a - T / 2; for (const [c, w, k] of [...ops, [b + T / 2, 0, 'end']]) { const s = c - w / 2, e = c + w / 2; if (s > p) { put(p, s, 0, H, wm); put(p, s, H, H + .02, cap); } if (k == 'w') { put(s, e, 0, .85, wm); put(s, e, .85, H, gm, .03).castShadow = false; put(s, e, .85, .9, fr, .16); put(c - .02, c + .02, .9, H, fr, .06); put(s, e, H, H + .02, cap); }
      if (k == 'd') { const l = add(up, rb(w - .06, H - .04, .045, .01), std(0xb9794a, { roughness: .45 })); l.position.set(ax ? fix + .02 : s + .03, 0, ax ? s + .03 : fix + .02); const h = new THREE.Group(); up.add(h); h.position.copy(l.position); l.position.set((w - .06) / 2, 0, 0); h.add(l); h.rotation.y = ax ? -.35 : -1.15; } p = e; } };
  wall(0, 0, 0, W, [[2.25, 1.8, 'w'], [5.75, 1.2, 'w']]); wall(1, 0, 0, D, [[4.2, 1, 'w']]); wall(1, W, 0, D, [], .32); wall(0, D, 0, W, [[4, .9, 'g']], .32);
  wall(0, 3.2, 0, W, [[3.7, .8, 'd']]); wall(1, 4.5, 0, 3.2, [[2.65, .8, 'd']]); wall(1, 3, 3.2, D, [[4.2, .8, 'd']]); wall(1, 5, 3.2, D, [[3.95, .7, 'd']]);
  
  const blue = std(0x3d57c9, { roughness: .9 }), white = std(0xfafafa, { roughness: .35 }), dark = std(0x23263a, { roughness: .3 }), oak = std(0xb98352, { roughness: .5 }), cream = std(0xf1e4d0, { roughness: .9 }), green = std(0x3f8f4e, { roughness: .8 }), steel = std(0xcfd4dc, { metalness: .9, roughness: .25 }), red = std(0xd93a16, { roughness: .85 }), wat = std(0x9fd9ec, { roughness: .08 });
  const item = (name, room, x, z, w, d, rot, build) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = rot; up.add(g); build(g); g.userData.hit = () => V3.pickRoom(room); };
  const leg = (g, x, z, h, m = oak) => { for (const a of [-1, 1]) for (const b of [-1, 1]) add(g, cyl(.025, .02, h, 10), m, a * x, h / 2, b * z); };
  add(up, rb(2.3, .02, 1.7, .008), std(0xe9c9b4, { roughness: 1 }), 1.75, .003, 1.45);
  item('Диван', 0, 3.1, 1.45, 2.1, .9, -Math.PI / 2, g => { add(g, rb(2.1, .4, .9, .07), blue); add(g, rb(2.1, .8, .24, .08), blue, 0, 0, -.33); for (const x of [-1, 1]) { add(g, rb(.2, .6, .9, .07), blue, x * .95); add(g, rb(.82, .16, .62, .06), std(0x5870dd, { roughness: .9 }), x * .43, .38, .1); } add(g, rb(.4, .36, .14, .06), std(0xffc629, { roughness: .9 }), -.55, .52, -.1); });
  item('Журнал үстелі', 0, 1.8, 1.45, 1, .55, Math.PI / 2, g => { add(g, rb(1, .05, .55, .02), oak, 0, .36); leg(g, .42, .2, .36); add(g, rb(.26, .03, .18, .01), red, .2, .41); add(g, cyl(.04, .035, .09, 18), white, -.2, .455); });
  item('Теледидар тумбасы', 0, .32, 1.45, 1.6, .4, Math.PI / 2, g => { add(g, rb(1.6, .42, .4, .03), oak); add(g, rb(1.25, .72, .05, .02), dark, 0, .5); add(g, new THREE.PlaneGeometry(1.17, .64), new THREE.MeshBasicMaterial({ color: 0x5b8def }), 0, .86, .027, false); });
  item('Кітап шкафы', 0, 3.78, .24, 1.1, .32, 0, g => { add(g, rb(1.1, 1.45, .3, .02), oak); for (let i = 0; i < 3; i++) for (let j = 0; j < 9; j++) add(g, new THREE.BoxGeometry(.07, .26 + (j * 7 % 4) * .03, .05), [red, blue, green, cream, dark][(i * 2 + j) % 5], -.42 + j * .105, .3 + i * .45, .16); });
  const plant = (x, z) => { add(up, cyl(.15, .11, .26, 20), cream, x, .13, z); for (let i = 0; i < 9; i++) { const q = add(up, new THREE.SphereGeometry(.13, 10, 8), green, x + Math.cos(i * 2.4) * .12, .45 + (i % 4) * .13, z + Math.sin(i * 2.4) * .12); q.scale.set(.6, 1.2, .6); } }; plant(.36, .36); plant(4.18, 2.0);
  item('Төсек', 1, 5.9, 1.15, 2, 1.6, 0, g => { add(g, rb(2, .3, 1.6, .05), oak); add(g, rb(.1, .85, 1.6, .04), oak, .98); add(g, rb(1.9, .22, 1.52, .09), white, 0, .28); add(g, rb(1.3, .1, 1.58, .045), red, -.32, .46); for (const z of [-1, 1]) add(g, rb(.42, .16, .6, .07), cream, .62, .48, z * .38); });
  item('Шкаф', 1, 6.2, 2.86, 1.3, .55, 0, g => { add(g, rb(1.3, 1.45, .55, .02), cream); add(g, new THREE.BoxGeometry(.01, 1.36, .01), dark, 0, .72, -.28); for (const x of [-1, 1]) add(g, new THREE.BoxGeometry(.02, .22, .03), steel, x * .06, .75, -.29); });
  item('Тумбочка', 1, 6.72, 2.22, .42, .42, 0, g => { add(g, rb(.42, .45, .42, .03), oak); add(g, cyl(.02, .06, .22, 14), steel, 0, .56); add(g, cyl(.08, .13, .17, 20), std(0xfff0c0, { emissive: 0xffd98a, emissiveIntensity: .7 }), 0, .74); });
  item('Ас үй жиһазы', 2, 1.15, 4.84, 2.1, .6, 0, g => { add(g, rb(2.1, .82, .6, .02), std(0x2f7f86, { roughness: .4 })); add(g, rb(2.14, .05, .64, .015), cream, 0, .82); add(g, rb(.56, .02, .48, .008), dark, -.6, .87); for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) add(g, cyl(.085, .085, .01, 24), steel, -.6 + x * .13, .893, z * .11); add(g, rb(.5, .02, .38, .008), steel, .45, .865); const t = add(g, new THREE.TorusGeometry(.09, .016, 8, 18, Math.PI), steel, .45, 1.0, .16); t.rotation.y = Math.PI / 2; add(g, cyl(.016, .016, .14, 8), steel, .45, .94, .25); add(g, cyl(.1, .1, .13, 24), red, -.47, .96, .11); });
  item('Тоңазытқыш', 2, 2.6, 4.84, .6, .6, 0, g => { add(g, rb(.6, 1.48, .6, .04), white); add(g, new THREE.BoxGeometry(.56, .01, .01), dark, 0, .9, -.3); add(g, rb(.03, .3, .03, .01), steel, .22, 1.05, -.32); });
  item('Ас үстелі', 2, .85, 3.83, .85, .85, 0, g => { add(g, cyl(.425, .425, .04, 40), oak, 0, .72); add(g, cyl(.04, .04, .7, 14), dark, 0, .36); add(g, cyl(.24, .26, .03, 28), dark, 0, .02); add(g, cyl(.13, .09, .06, 24), white, .05, .77); for (const s of [-1, 1]) { add(g, cyl(.17, .17, .05, 24), red, s * .62, .45); add(g, cyl(.03, .1, .44, 12), dark, s * .62, .22); } });
  item('Аяқкиім тумбасы', 3, 4.55, 3.43, .7, .3, 0, g => { add(g, rb(.7, .5, .3, .03), oak); add(g, rb(.24, .09, .09, .03), blue, -.15, .5); add(g, cyl(.05, .04, .16, 16), red, .2, .58); });
  add(up, rb(.75, .02, .45, .008), std(0x6b7280, { roughness: 1 }), 4, .003, 4.85);
  item('Ванна', 4, 5.97, 4.8, 1.7, .7, 0, g => { add(g, rb(1.7, .55, .7, .09), white); add(g, rb(1.5, .02, .52, .01), wat, 0, .54); add(g, cyl(.02, .02, .22, 10), steel, .7, .65); for (let i = 0; i < 7; i++) add(g, new THREE.SphereGeometry(.05 + i % 3 * .02, 12, 8), white, -.55 + (i * .13), .57, (i % 3 - 1) * .09); });
  item('Унитаз', 4, 5.75, 3.56, .38, .6, 0, g => { add(g, rb(.38, .72, .17, .04), white, 0, 0, -.2); const b = add(g, cyl(.18, .12, .38, 28), white, 0, .19, .1); b.scale.z = 1.25; const s = add(g, cyl(.19, .19, .03, 28), cream, 0, .4, .1); s.scale.z = 1.25; });
  item('Қолжуғыш', 4, 6.62, 3.5, .55, .42, 0, g => { add(g, rb(.55, .75, .42, .04), oak); add(g, rb(.57, .09, .44, .04), white, 0, .75); add(g, cyl(.15, .12, .02, 28), wat, 0, .835, .03); add(g, cyl(.015, .015, .15, 8), steel, 0, .9, -.13); });
  let mode = 0, k = 0, sel = V3.roomNow(), born = false;
  const names = V3.rooms.map(([n, x, z, w, d], i) => { const t = st.tag(); t.set(n); t.at = () => mode < .5 || i == sel ? V(x + w / 2 - W / 2, mix(.02, .9, k), z + d / 2 - D / 2) : null; return t; }), tw = st.tag('dim'), td = st.tag('dim'); st.apart = true; tw.top = td.top = 2;
  
  const beam = new THREE.Group(); up.add(beam); const lit = (c, o, x = {}) => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: o, toneMapped: false, depthWrite: false, ...x });
  const core = lit(0x12c4ff, 1, { depthTest: false }), halo = lit(0x35d0ff, .26, { depthTest: false }), veil = lit(0xffffff, .75, { side: 2, map: tex(4, 64, g => { const q = g.createLinearGradient(0, 0, 0, 64); q.addColorStop(0, 'rgba(18,196,255,1)'); q.addColorStop(1, 'rgba(18,196,255,.28)'); g.fillStyle = q; g.fillRect(0, 0, 4, 64); }) });
  const spark = [...Array(16)].map((_, i) => { const o = add(up, new THREE.SphereGeometry(.13 * (1 - i / 20), 12, 8), lit(i < 4 ? 0xffffff : 0x8fe6ff, 1 - i / 17, { depthTest: false }), 0, 0, 0, false); o.renderOrder = 12; o.visible = false; return o; });
  let path = [], run = 0; const line = (a, b) => { const l = a.distanceTo(b), v = Math.abs(a.y - b.y) > .01, ax = Math.abs(a.x - b.x) > .01; for (const [m, t, n] of [[halo, .24, 10], [core, .085, 11]]) { const g = new THREE.BoxGeometry(ax ? l + t : t, v ? l : t, !ax && !v ? l + t : t), o = add(beam, g, m, (a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2, false); o.renderOrder = n; } };
  const trace = () => { for (const o of [...beam.children]) { o.geometry.dispose(); beam.remove(o); } const [, x, z, w, d] = V3.rooms[sel], lo = .36, hi = H + .04, c = [[x, z], [x + w, z], [x + w, z + d], [x, z + d]], h = [hi, x + w > W - .01 ? lo : hi, z + d > D - .01 ? lo : hi, hi]; path = [];
    c.forEach(([a, b], i) => { const [e, f] = c[(i + 1) % 4], p = V(a, h[i], b), q = V(e, h[i], f), n = h[(i + 1) % 4]; path.push(p, q); line(p, q); if (n != h[i]) line(q, V(e, n, f));
      const g = new THREE.PlaneGeometry(Math.hypot(e - a, f - b) - .14, h[i] - .03), o = add(beam, g, veil, (a + e) / 2 - (f - b) / Math.hypot(e - a, f - b) * .07, h[i] / 2, (b + f) / 2 + (e - a) / Math.hypot(e - a, f - b) * .07, false); o.receiveShadow = false; o.rotation.y = i % 2 ? Math.PI / 2 : 0; }); path.push(path[0]); };
  const along = s => { for (let i = 1; i < path.length; i++) { const l = path[i - 1].distanceTo(path[i]); if (s <= l) return path[i - 1].clone().lerp(path[i], l ? s / l : 0); s -= l; } return path[0]; };
  
  const fly = dt => { const L = path.reduce((q, p, i) => i ? q + p.distanceTo(path[i - 1]) : 0, 0); run += dt * L / 2.2; const on = run < L * 2; spark.forEach((o, i) => { const s = run - i * .11; o.visible = on && s > 0; if (o.visible) o.position.copy(along(s % L)); }); return on; };
  const mark = () => { const [, x, z, w, d] = V3.rooms[sel], u = mode ? ' м' : ' см'; tw.set(num(w) + u); td.set(num(d) + u); tw.at = () => V(x + w / 2 - W / 2, mix(.02, H * .1, k), z + d - .12 - D / 2); td.at = () => V(x + .22 - W / 2, mix(.02, H * .1, k), z + d * mix(.2, .5, k) - D / 2); floors.forEach((m, i) => { m.emissive.set(i == sel ? 0x12a8ff : 0); m.emissiveIntensity = i == sel ? .3 : 0; }); names.forEach((t, i) => t.top = i == sel ? 1 : 0); trace(); if (!still) { run = 0; st.loop(fly); } st.draw(); };
  V3.room = i => { sel = i; mark(); };
  st.before = () => { const e = ease(k), p = mix(.0005, .8, e), a = mix(0, .42, e) + st.drag * e, tan = Math.tan(cam.fov * Math.PI / 360), d = Math.max(mix(7.8, 10, e) / (2 * tan * cam.aspect), mix(6.1, 6.9, e) / (2 * tan)); cam.position.set(Math.sin(p) * Math.sin(a) * d, Math.cos(p) * d, Math.sin(p) * Math.cos(a) * d); cam.lookAt(0, mix(0, .15, e), 0); up.scale.y = Math.max(.012, e); };
  const go = m => { mode = m; mark(); for (const b of $('planmode').children) b.setAttribute('aria-pressed', b.dataset.v == m); if (still) { k = m; st.draw(); return; } st.loop(dt => { k = clamp(k + (m ? 1 : -1) * dt / 1.3, 0, 1); if (k == m) return false; }); };
  $('planmode').hidden = false; $('planmode').onclick = e => { const b = e.target.closest('button'); if (b) go(+b.dataset.v); }; st.seen = () => { if (!born) { born = true; setTimeout(() => go(1), 900); } }; mark();
};


const road = el => {
  const st = stage(el, .72, 30), { S, cam, sun } = st, L = 15, z1 = -.85, z2 = .95; S.background = new THREE.Color(0xcfe7f7); S.fog = new THREE.Fog(0xcfe7f7, 34, 75);
  sun.position.set(-9, 14, 9); Object.assign(sun.shadow.camera, { left: -14, right: 14, top: 12, bottom: -10, near: 1, far: 40 });
  const grass = add(S, new THREE.PlaneGeometry(160, 90), std(0x9ccb74, { roughness: 1 }), 0, -.03, -14, false); grass.rotation.x = -Math.PI / 2;
  add(S, new THREE.BoxGeometry(90, .04, 4.3), std(0x4a4652, { roughness: .95 }), 0, 0, .05, false); for (const z of [-2, 2.1]) add(S, new THREE.BoxGeometry(90, .045, .09), std(0xffffff), 0, 0, z, false); for (let i = -22; i <= 22; i++) add(S, new THREE.BoxGeometry(.95, .045, .1), std(0xffffff), i * 1.9, 0, .05, false);
  
  const rnd = i => { const x = Math.sin(i * 91.7) * 43758.5; return x - Math.floor(x); };
  for (let i = 0; i < 9; i++) { const h = add(S, new THREE.SphereGeometry(1, 28, 16), std([0x86bb62, 0x79ad58, 0xa8d183][i % 3], { roughness: 1 }), -26 + i * 6.6, -.6, -17 - rnd(i) * 9, false); h.scale.set(6 + rnd(i + 9) * 4, 2.6 + rnd(i + 20) * 3, 4); }
  const tr = std(0x7a5236), lf = [std(0x3f8f4e), std(0x5aa657), std(0x2f7a46)]; for (let i = 0; i < 26; i++) { const x = -19 + rnd(i) * 38, z = i % 4 == 3 ? 4.3 + rnd(i + 3) * 1.2 : -3.6 - rnd(i + 5) * 8, s = i % 4 == 3 ? .55 : .8 + rnd(i + 7) * .7; add(S, cyl(.09 * s, .12 * s, .7 * s, 8), tr, x, .35 * s, z); for (let j = 0; j < 3; j++) add(S, new THREE.ConeGeometry((.75 - j * .17) * s, .95 * s, 9), lf[i % 3], x, (.95 + j * .5) * s, z); }
  for (const [x, c] of [[-6.2, 0xf4d9b5], [4.4, 0xf2c1ad], [10.5, 0xdfe6f2]]) { add(S, new THREE.BoxGeometry(1.7, 1.2, 1.5), std(c), x, .6, -5.4); const r = add(S, new THREE.ConeGeometry(1.45, .9, 4), std(0xc5492c), x, 1.65, -5.4); r.rotation.y = Math.PI / 4; add(S, new THREE.BoxGeometry(.4, .7, .05), tr, x + .4, .35, -4.63); add(S, new THREE.BoxGeometry(.42, .4, .05), std(0x9fd9ec, { roughness: .1 }), x - .4, .7, -4.63); }
  const clouds = [[-9, 7.4, -15], [1, 8.6, -18], [10, 7, -14]].map(([x, y, z], i) => { const g = new THREE.Group(); g.position.set(x, y, z); S.add(g); for (let j = 0; j < 5; j++) add(g, new THREE.SphereGeometry(.8 + rnd(i * 5 + j) * .6, 16, 12), new THREE.MeshBasicMaterial({ color: 0xffffff }), (j - 2) * .95, rnd(j + i) * .5, 0, false); return g; });
  const dig = n => tex(128, 128, g => { g.fillStyle = '#fff'; g.beginPath(); g.arc(64, 64, 58, 0, 7); g.fill(); g.fillStyle = '#14183a'; g.font = '800 92px Onest,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(n, 64, 70); });
  const car = (color, n) => { const g = new THREE.Group(), m = std(color, { roughness: .22, metalness: .25 }), gl = std(0x1b2740, { roughness: .06, metalness: .3 }), ex = (pts, d, mt, b = .07) => { const s = new THREE.Shape(); pts.forEach((p, i) => p.length == 2 ? s[i ? 'lineTo' : 'moveTo'](...p) : s.quadraticCurveTo(...p)); const q = new THREE.ExtrudeGeometry(s, { depth: d - 2 * b, bevelSize: b, bevelThickness: b, bevelSegments: 4, curveSegments: 10 }); q.translate(0, 0, -d / 2 + b); return add(g, q, mt); };
    ex([[-1.25, .26], [1.25, .26], [1.32, .55], [1.3, .72, 1.05, .76], [.62, .84], [-1.0, .86], [-1.32, .84, -1.3, .6]], 1.16, m); ex([[-1.0, .84], [.68, .84], [.28, 1.26], [.2, 1.32, .05, 1.32], [-.55, 1.32], [-.75, 1.32, -.82, 1.24]], .98, gl, .05); ex([[-.6, 1.31], [.14, 1.31], [.1, 1.37], [-.55, 1.37]], .92, m, .02); add(g, new THREE.BoxGeometry(.09, .5, 1.05), m, -.25, 1.08);
    const wh = []; for (const x of [-.78, .8]) for (const z of [-1, 1]) { const w = new THREE.Group(); w.position.set(x, .27, z * .54); g.add(w); const a = add(w, cyl(.27, .27, .2, 28), std(0x17171b, { roughness: .9 })); a.rotation.x = Math.PI / 2; const h = add(w, cyl(.15, .15, .22, 6), std(0xd7dbe2, { metalness: .9, roughness: .25 })); h.rotation.x = Math.PI / 2; wh.push(w); }
    for (const z of [-1, 1]) { add(g, new THREE.SphereGeometry(.1, 14, 10), std(0xffffff, { emissive: 0xfff2c0, emissiveIntensity: 1 }), 1.32, .6, z * .4); add(g, new THREE.BoxGeometry(.05, .12, .2), std(0xff3020, { emissive: 0xff2010, emissiveIntensity: .6 }), -1.33, .66, z * .4); const p = add(g, new THREE.PlaneGeometry(.42, .42), new THREE.MeshBasicMaterial({ map: dig(n), transparent: true }), .22, .56, z * .592, false); if (z < 0) p.rotation.y = Math.PI; }
    g.scale.setScalar(.92); S.add(g); return { g, wh }; };
  const c1 = car(0x2440d8, 1), c2 = car(0xd93a16, 2);
  const arrow = c => { const g = new THREE.Group(), m = std(c, { emissive: c, emissiveIntensity: .35 }), b = add(g, new THREE.BoxGeometry(1, .1, .16), m, .5), h = add(g, new THREE.ConeGeometry(.24, .5, 20), m); h.rotation.z = -Math.PI / 2; S.add(g); return (x, z, dir, v) => { const l = .25 + v / 130 * 1.5; g.position.set(x + dir * 1.45, .62, z); g.scale.x = dir; b.scale.x = l; b.position.x = l / 2; h.position.x = l + .2; }; }, a1 = arrow(0x6f86ff), a2 = arrow(0xff8a66);
  
  const trail = (c, z) => { const o = add(S, new THREE.BoxGeometry(1, .02, .95), std(c, { transparent: true, opacity: .62, roughness: .8 }), 0, .035, z, false); return (a, b) => { o.visible = Math.abs(b - a) > .02; o.scale.x = Math.max(.01, Math.abs(b - a)); o.position.x = (a + b) / 2; }; }, t1 = trail(0x4d66ff, z1), t2 = trail(0xff5a33, z2);
  const br = std(0x14183a), bar = add(S, new THREE.BoxGeometry(1, .07, .07), br, 0, 2.45, 0, false), e1 = add(S, new THREE.BoxGeometry(.07, .5, .07), br, 0, 2.45, 0, false), e2 = add(S, new THREE.BoxGeometry(.07, .5, .07), br, 0, 2.45, 0, false), gap = st.tag('big'), posts = [...Array(9)].map(() => { const p = add(S, cyl(.05, .05, .7, 10), std(0xffffff), 0, .35, 2.75), t = st.tag('km'); return { p, t }; });
  let X = v => v; const flag = new THREE.Group(); S.add(flag); add(flag, cyl(.04, .04, 1.9, 10), std(0xffffff), 0, .95); add(flag, new THREE.BoxGeometry(.7, .42, .03), std(0xffc629, { side: 2 }), .37, 1.66);
  V3.road = s => { X = v => (v - s.lo) / (s.hi - s.lo) * L - L / 2; const x1 = X(s.x1(s.t)), x2 = X(s.x2(s.t)), d1 = s.mm == 'apart' ? -1 : 1, d2 = s.mm == 'toward' ? -1 : 1;
    c1.g.position.set(x1, 0, z1); c1.g.rotation.y = d1 > 0 ? 0 : Math.PI; c2.g.position.set(x2, 0, z2); c2.g.rotation.y = d2 > 0 ? 0 : Math.PI; const r = 1 / .25; c1.wh.forEach(w => w.rotation.z = -Math.abs(x1 - X(s.x1(0))) * r); c2.wh.forEach(w => w.rotation.z = -Math.abs(x2 - X(s.x2(0))) * r); a1(x1, z1, d1, s.a); a2(x2, z2, d2, s.b); t1(X(s.x1(0)), x1); t2(X(s.x2(0)), x2);
    const l = Math.min(x1, x2), q = Math.max(x1, x2); bar.scale.x = Math.max(.02, q - l); bar.position.x = (l + q) / 2; e1.position.x = l; e2.position.x = q; gap.set(num(s.d(s.t)) + ' км'); gap.at = () => V((l + q) / 2, 3.05, 0);
    flag.visible = s.meet != null && s.meet <= 12; flag.position.set(flag.visible ? X(s.x1(s.meet)) : 0, 0, -2.35);
    const sp = s.hi - s.lo, raw = sp / (st.w < 560 ? 4 : 7), p = 10 ** Math.floor(Math.log10(raw)), stp = [1, 2, 5, 10].map(q => q * p).find(q => q >= raw); let v = Math.ceil(s.lo / stp - 1e-9) * stp; for (const o of posts) { const on = v <= s.hi + 1e-6, x = X(v); o.p.visible = on; o.p.position.x = x; o.t.set(num(v, 0) + ' км'); o.t.at = on ? () => V(x, -.05, 3.55) : null; v += stp; } st.draw(); };
  st.before = () => { const a = clamp(st.drag, -.9, .9), tan = Math.tan(cam.fov * Math.PI / 360), d = Math.max(18.6 / (2 * tan * cam.aspect), 15), p = 1.17; cam.position.set(Math.sin(p) * Math.sin(a) * d, Math.cos(p) * d + 2, Math.sin(p) * Math.cos(a) * d); cam.lookAt(0, 2.5, 0); };
  if (!still) st.loop(dt => { clouds.forEach((c, i) => { c.position.x += dt * (.12 + i * .05); if (c.position.x > 17) c.position.x = -17; }); });
  $('road').hidden = true;
};


const lab = el => {
  const st = stage(el, .92, 30), { S, cam, sun } = st; sun.position.set(-5, 9, 7); Object.assign(sun.shadow.camera, { left: -7, right: 7, top: 8, bottom: -3, near: 1, far: 26 });
  S.background = new THREE.Color(0xdfeef0);
  const wall = add(S, new THREE.PlaneGeometry(30, 16), std(0xe6f3f3, { roughness: 1, map: tex(128, 128, g => { g.fillStyle = '#d3e8e9'; g.fillRect(0, 0, 128, 128); g.fillStyle = '#e9f5f5'; g.fillRect(3, 3, 122, 122); }) }), 0, 5, -2.4, false); wall.material.map.repeat.set(26, 14);
  add(S, rb(16, .3, 5.4, .06), std(0xc9925f, { roughness: .45 }), 0, -.3, .2); const steel = std(0xd2d7de, { metalness: .95, roughness: .18 }), glass = new THREE.MeshPhysicalMaterial({ color: 0xe8fbff, transparent: true, opacity: .2, roughness: .03, depthWrite: false, side: 2 }), ink = std(0x14183a), white = std(0xfafafa, { roughness: .4 });
  
  add(S, rb(5.4, .12, .8, .03), std(0x9b6a40), -2.9, 3.35, -1.95); const lathe = (p, m, x, y, z, par = S) => add(par, new THREE.LatheGeometry(p.map(q => new THREE.Vector2(...q)), 40), m, x, y, z);
  [[-4.7, 0xd93a16], [-3.7, 0xffc629], [-2.7, 0x2440d8], [-1.6, 0x8a4fc9]].forEach(([x, c], i) => { if (i % 2) { lathe([[0, 0], [.36, 0], [.38, .05], [.13, .62], [.13, .9], [.17, .92]], glass, x, 3.47, -1.9); lathe([[0, .02], [.34, .02], [.35, .06], [.22, .36], [0, .36]], std(c, { roughness: .15 }), x, 3.47, -1.9); } else { lathe([[0, 0], [.2, 0], [.36, .18], [.38, .34], [.28, .55], [.11, .66], [.11, .95], [.15, .97]], glass, x, 3.47, -1.9); lathe([[0, .02], [.19, .02], [.34, .18], [.36, .33], [0, .33]], std(c, { roughness: .15 }), x, 3.47, -1.9); } });
  const pst = add(S, new THREE.PlaneGeometry(2.6, 1.75), new THREE.MeshBasicMaterial({ map: tex(780, 525, (g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.fillStyle = '#08707c'; g.fillRect(0, 0, w, 110); g.fillStyle = '#fff'; g.font = '800 58px Onest,sans-serif'; g.textAlign = 'center'; g.fillText('Концентрация', w / 2, 76); g.fillStyle = '#14183a'; g.font = '600 50px "Golos Text",sans-serif'; g.fillText('қант массасы', w / 2 - 70, 235); g.fillRect(110, 262, 420, 6); g.fillText('ерітінді массасы', w / 2 - 70, 335); g.fillText('· 100%', 640, 285); g.fillStyle = '#d93a16'; g.font = '600 42px "Golos Text",sans-serif'; g.fillText('Қант жоғалмайды!', w / 2, 450); }) }), 2.05, 4.0, -2.3, false); pst.scale.setScalar(.88); add(S, rb(2.42, 1.68, .06, .02), ink, 2.05, 3.16, -2.37, false);
  
  const base = new THREE.Group(); S.add(base); add(base, rb(2.7, .42, 2.3, .09), std(0x2a2f4a, { roughness: .35 })); const hot = std(0x3a3f55, { roughness: .4, emissive: 0xff3a10, emissiveIntensity: 0 }); add(base, cyl(1.08, 1.08, .06, 56), hot, 0, .45);
  const sc = document.createElement('canvas'); sc.width = 512; sc.height = 90; const sx = sc.getContext('2d'), sT = new THREE.CanvasTexture(sc); sT.encoding = THREE.sRGBEncoding; add(base, new THREE.PlaneGeometry(1.9, .33), new THREE.MeshBasicMaterial({ map: sT }), 0, .215, 1.156, false);
  
  const Y = .48, HB = 3.1, lvl = m => m / 1300 * (HB - .15); add(S, cyl(.98, .98, HB, 64, true), glass, 0, Y + HB / 2, 0, false).renderOrder = 4; const rim = add(S, new THREE.TorusGeometry(.98, .03, 12, 64), std(0xffffff, { transparent: true, opacity: .75, roughness: .05 }), 0, Y + HB, 0, false); rim.rotation.x = Math.PI / 2; add(S, cyl(.98, .98, .05, 56), std(0xeefcff, { transparent: true, opacity: .6 }), 0, Y + .02, 0, false);
  const lm = new THREE.MeshPhysicalMaterial({ color: 0x9adbe0, transparent: true, opacity: .8, roughness: .06, depthWrite: false }), liq = add(S, cyl(.94, .94, 1, 56), lm, 0, 1, 0, false); liq.renderOrder = 3; const tops = add(S, new THREE.CircleGeometry(.94, 56), new THREE.MeshPhysicalMaterial({ color: 0xc8f0f3, transparent: true, opacity: .5, roughness: .03, depthWrite: false }), 0, 1, 0, false); tops.rotation.x = -Math.PI / 2; tops.renderOrder = 3;
  for (let g = 100; g <= 1200; g += 100) { const big = g % 200 == 0, t = add(S, new THREE.BoxGeometry(big ? .3 : .16, .022, .02), ink, 0, 0, 0, false), a = .62; t.position.set(Math.sin(a) * .99, Y + .04 + lvl(g), Math.cos(a) * .99); t.rotation.y = a; if (g % 400 == 0) { const q = st.tag('km'); q.set(g + ' г'); q.at = () => V(1.42, Y + .04 + lvl(g), .55); } }
  const NM = 160, dm = new THREE.InstancedMesh(new THREE.SphereGeometry(.06, 12, 9), std(0x063f47, { roughness: .4, transparent: true }), NM), D = new THREE.Object3D(), fr = (i, k) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5; return x - Math.floor(x); }; dm.frustumCulled = false; dm.renderOrder = 5; S.add(dm);
  
  const tap = new THREE.Group(); S.add(tap); add(tap, rb(.5, .16, .5, .05), steel, -2.15, 0, -.5); add(tap, cyl(.09, .09, 3.95, 20), steel, -2.15, 2.05, -.5); const arm = add(tap, cyl(.08, .08, 1.95, 20), steel, -1.22, 4.03, -.25); arm.rotation.z = Math.PI / 2; arm.rotation.y = -.26; add(tap, new THREE.SphereGeometry(.12, 20, 14), steel, -2.15, 4.03, -.5); add(tap, cyl(.1, .075, .3, 20), steel, -.32, 3.9, 0); const knob = new THREE.Group(); knob.position.set(-2.15, 4.2, -.5); tap.add(knob); add(knob, cyl(.05, .05, .16, 12), steel, 0, .02); add(knob, rb(.7, .11, .13, .05), std(0x2440d8, { roughness: .3 }), 0, .08); add(knob, rb(.13, .11, .7, .05), std(0x2440d8, { roughness: .3 }), 0, .08);
  const jet = add(S, cyl(.055, .045, 1, 18), new THREE.MeshPhysicalMaterial({ color: 0x9fe0ee, transparent: true, opacity: .75, roughness: .05 }), -.32, 0, 0, false); jet.visible = false;
  
  const jar = new THREE.Group(); jar.position.set(2.5, 0, .35); S.add(jar); add(jar, cyl(.58, .58, 1.25, 44, true), glass, 0, .63, 0, false); add(jar, cyl(.55, .55, .9, 44), std(0xffffff, { roughness: 1 }), 0, .47); add(jar, cyl(.62, .62, .16, 44), std(0xd93a16, { roughness: .4 }), 0, 1.33); const lb = add(jar, new THREE.CylinderGeometry(.592, .592, .42, 30, 1, true, -.75, 1.5), new THREE.MeshBasicMaterial({ map: tex(512, 160, g => { g.fillStyle = '#fff'; g.fillRect(0, 0, 512, 160); g.fillStyle = '#d93a16'; g.font = '800 96px Onest,sans-serif'; g.textAlign = 'center'; g.fillText('ҚАНТ', 256, 114); }) }), 0, .6, 0, false);
  const spoon = new THREE.Group(); S.add(spoon); spoon.visible = false; { const b = add(spoon, new THREE.SphereGeometry(.27, 24, 12, 0, 7, Math.PI / 2, Math.PI / 2), std(0xd2d7de, { metalness: .95, roughness: .2, side: 2 })); b.scale.set(1.2, .6, 1); const s = add(spoon, new THREE.SphereGeometry(.24, 20, 10, 0, 7, 0, Math.PI / 2), std(0xffffff, { roughness: 1 })); s.scale.set(1.15, .55, 1); const h = add(spoon, cyl(.035, .045, 1.3, 12), steel, .92, .1); h.rotation.z = -1.45; } spoon.position.set(.55, 4, .15);
  const gr = [...Array(26)].map(() => { const o = add(S, new THREE.BoxGeometry(.05, .05, .05), white, 0, 0, 0, false); o.visible = false; return o; });
  const puff = tex(64, 64, g => { const q = g.createRadialGradient(32, 32, 2, 32, 32, 32); q.addColorStop(0, 'rgba(255,255,255,.9)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, 64, 64); }), steam = [...Array(14)].map((_, i) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: puff, transparent: true, depthWrite: false, opacity: 0 })); s.renderOrder = 6; S.add(s); return { s, t: i / 14, x: (fr(i, 3) - .5) * 1.2 }; });
  
  add(S, rb(1.5, .1, .5, .03), std(0x9b6a40), -3.6, 0, .9); add(S, rb(1.5, .07, .5, .02), std(0x9b6a40), -3.6, .62, .9); [0xffc629, 0x2ba5b0, 0xd93a16].forEach((c, i) => { const x = -4.05 + i * .45; add(S, cyl(.12, .12, 1, 20, true), glass, x, .62, .9, false); add(S, cyl(.105, .09, .42 + i * .13, 20), std(c, { roughness: .15 }), x, .33 + i * .065, .9); });
  add(S, rb(1.1, .16, .8, .03), std(0x2440d8), 3.9, 0, 1.2); add(S, rb(1, .14, .72, .03), std(0xffc629), 3.92, .16, 1.18);
  const cs = st.tag('big'); cs.at = () => V(-.25, Y + lvl(cur.m) + .5, 1);
  let goal = null, cur = { m: 200, s: 40 }, last = null, water = 0, sugar = 0, heat = 0, T = 0; const low = new THREE.Color(0x67cbe0), high = new THREE.Color(0x04515e);
  const paint = () => { const h = Math.max(.02, lvl(cur.m)); liq.scale.y = h; liq.position.y = Y + .05 + h / 2; tops.position.y = Y + .055 + h; const p = cur.s / cur.m; lm.color.copy(low).lerp(high, clamp(p / .6, 0, 1)); const n = Math.min(NM, Math.round(goal.ms / 4)); for (let i = 0; i < NM; i++) { const a = fr(i, 1) * 6.283, q = Math.sqrt(fr(i, 2)) * .84; D.position.set(Math.cos(a + T * .12 * (i % 2 ? 1 : -1)) * q, Y + .11 + fr(i, 4) * Math.max(0, h - .12) + Math.sin(T * 1.3 + i) * .015, Math.sin(a + T * .12 * (i % 2 ? 1 : -1)) * q); D.scale.setScalar(i < n ? 1 : 0); D.updateMatrix(); dm.setMatrixAt(i, D.matrix); } dm.instanceMatrix.needsUpdate = true;
    sx.fillStyle = '#0d2b1c'; sx.fillRect(0, 0, 512, 90); sx.fillStyle = '#7dffb0'; sx.font = '700 58px ui-monospace,monospace'; sx.textAlign = 'left'; sx.fillText(num(cur.m, 0) + ' г', 26, 66); sx.textAlign = 'right'; sx.fillText(num(cur.s / cur.m * 100) + '%', 488, 66); sT.needsUpdate = true; cs.set(num(cur.s / cur.m * 100) + '%'); };
  V3.lab = g => { goal = g; if (last && !still) { if (g.w > last.w) water = 1.6; if (g.s > last.s) sugar = 1.2; if (g.e > last.e) heat = 2; } last = g; if (still) { cur = { m: g.mt, s: g.ms }; paint(); st.draw(); } };
  if (!still) st.loop(dt => { if (!goal) return; T += dt; const k = 1 - Math.exp(-dt * 3.2); cur.m += (goal.mt - cur.m) * k; cur.s += (goal.ms - cur.s) * k; if (Math.abs(goal.mt - cur.m) < .4) cur.m = goal.mt; if (Math.abs(goal.ms - cur.s) < .2) cur.s = goal.ms; paint();
    water = Math.max(0, water - dt); jet.visible = water > 0; knob.rotation.y += ((water > 0 ? 1.6 : 0) - knob.rotation.y) * k; const y0 = Y + .05 + lvl(cur.m); jet.scale.y = 3.76 - y0; jet.position.y = (3.76 + y0) / 2;
    sugar = Math.max(0, sugar - dt); spoon.visible = sugar > 0; spoon.rotation.z = sugar > 0 ? mix(1.1, 0, clamp((sugar - .5) / .7, 0, 1)) : 0; gr.forEach((o, i) => { const t = (1.2 - sugar) * 1.5 - i * .035 - .25; o.visible = sugar > 0 && t > 0 && t < .75; o.position.set(.3 + (fr(i, 7) - .5) * .3, 3.95 - t * t * 6, .15 + (fr(i, 8) - .5) * .3); if (o.position.y < y0) o.visible = false; });
    heat = Math.max(0, heat - dt); hot.emissiveIntensity += ((heat > 0 ? 1.5 : 0) - hot.emissiveIntensity) * k; steam.forEach(o => { o.t = (o.t + dt * .55) % 1; const a = clamp(heat, 0, 1) * Math.sin(o.t * Math.PI); o.s.material.opacity = a * .75; o.s.position.set(o.x * (1 + o.t * .4) + Math.sin(T * 2 + o.x * 9) * .08, y0 + o.t * 2.6, .1); o.s.scale.setScalar(.45 + o.t * .9); }); });
  const bump = (id, v) => { const e = $(id), a = +e.value; e.value = a + v; if (+e.value === a) return; e.dispatchEvent(new Event('input', { bubbles: true })); };
  tap.userData.hit = () => bump('xw', 50); jar.userData.hit = () => bump('xs', 20); base.userData.hit = () => bump('xe', 50);
  for (const b of document.querySelectorAll('#labbt button')) b.onclick = () => b.dataset.id ? bump(b.dataset.id, +b.dataset.v) : $('tkr').click(); $('labbt').hidden = $('labtx').hidden = false;
  st.before = () => { const a = clamp(st.drag, -.7, .7), tan = Math.tan(cam.fov * Math.PI / 360), d = Math.max(6.5 / (2 * tan * cam.aspect), 5.6 / (2 * tan)), p = 1.36; cam.position.set(Math.sin(p) * Math.sin(a) * d, Math.cos(p) * d + 2.1, Math.sin(p) * Math.cos(a) * d); cam.lookAt(0, 2.05, 0); };
};


const boot = (id, build, after) => {
  const el = $(id), run = async () => {
    el.classList.remove('off'); el.setAttribute('role', 'img'); el.replaceChildren();
    try { if (!V3) throw new Error('браузер сайттың ескі нұсқасын көрсетіп тұр, бетті жаңартыңыз'); await load(); await (document.fonts?.ready); build(el); el.classList.add('on'); after(); }
    catch (x) {
      console.warn('3D қолжетімсіз', x); el.style.height = ''; el.classList.remove('on'); el.classList.add('off'); el.setAttribute('role', 'group');
      const p = document.createElement('p'), b = document.createElement('button'); p.textContent = '3D іске қосылмады: ' + x.message + '. Төменде кәдімгі сызба бар, ол жұмыс істейді.'; b.type = 'button'; b.textContent = 'Қайта көру'; b.onclick = run; el.replaceChildren(p, b);
    }
  };
  const io = new IntersectionObserver(e => { if (e.some(x => x.isIntersecting)) { io.disconnect(); run(); } }, { rootMargin: '900px 0px' }); io.observe(el);
};
boot('flat3', flat, () => { $('plan').style.display = 'none'; $('rooms3').hidden = false; });
boot('road3', road, () => V3.drawMove());
boot('lab3', lab, () => V3.drawTank());
}
