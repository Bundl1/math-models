// Окно после ответа: верно или нет, правильный ответ и 3D-сцена с числами этой задачи.
{
const $ = i => document.getElementById(i), V3 = window.V3, BLUE = 0x2440d8, RED = 0xd93a16;

// ================= СЦЕНЫ. Каждая получает описание задачи и возвращает { end, at(t) }: длительность и кадр в момент t
const build = {
  // отрезок с карты вырастает до настоящего расстояния
  grow(st, q, K) {
    const { S } = st, { std, add, cyl, rb, V } = K; ground(st, K); st.view(12.4, 6.6, .9, 1.02);
    const paper = add(S, rb(3.6, .08, 2.5, .03), std(0xffffff), 0, .02, 3.1), grid = K.tex(256, 178, g => { g.fillStyle = '#eef3df'; g.fillRect(0, 0, 256, 178); g.strokeStyle = '#86bdf0'; g.lineWidth = 11; g.beginPath(); g.moveTo(0, 40); g.bezierCurveTo(80, 10, 130, 80, 256, 40); g.stroke(); g.strokeStyle = '#fff'; g.lineWidth = 7; g.beginPath(); g.moveTo(0, 150); g.lineTo(256, 118); g.moveTo(90, 0); g.lineTo(120, 178); g.stroke(); });
    const top = add(S, new THREE.PlaneGeometry(3.4, 2.3), new THREE.MeshBasicMaterial({ map: grid, toneMapped: false }), 0, .105, 3.1, false); top.rotation.x = -Math.PI / 2;
    const pin = (x, z, h, c) => { const g = new THREE.Group(); S.add(g); g.position.set(x, .1, z); add(g, cyl(.02, .02, h, 8), std(0x444a66), 0, h / 2); add(g, new THREE.SphereGeometry(h * .28, 20, 14), std(c, { roughness: .25 }), 0, h); return g; };
    pin(-.75, 3.1, .42, RED); pin(.75, 3.1, .42, BLUE); const small = add(S, new THREE.BoxGeometry(1.5, .05, .09), std(RED), 0, .15, 3.1);
    house(S, K, -5.1, -1.6, 0xf4d9b5); house(S, K, 5.1, -1.6, 0xf2c1ad); const road = add(S, new THREE.BoxGeometry(9.6, .05, .8), std(0x4a4652), 0, .01, -.4, false);
    const ln = add(S, new THREE.BoxGeometry(1, .09, .16), std(RED, { emissive: RED, emissiveIntensity: .25 }), 0, .2, 3.1), a = st.tag('big'), b = st.tag('big'), m = st.tag('hot'); a.set(q.l); b.set(q.L); m.set(q.m);
    a.at = () => V(0, .75, 3.1); return { end: 4.2, at: t => { const k = K.ease(K.clamp((t - .8) / 2.4, 0, 1)); ln.scale.x = K.mix(1.5, 9, k); ln.position.set(0, .2 + Math.sin(k * Math.PI) * 1.7, K.mix(3.1, -.4, k)); m.at = t > .8 && t < 4.1 || q.keep && t > .8 ? () => V(0, 1.9 + Math.sin(k * Math.PI) * .9, K.mix(2.2, -.6, k)) : null; b.at = k > .97 ? () => V(0, q.keep ? .85 : 1, -.4) : null; } };
  },
  // три карты разного масштаба
  maps(st, q, K) {
    const { S } = st, { std, add, rb, V } = K; add(S, rb(13, .2, 6, .05), std(0xc9925f), 0, -.22, 0); st.view(11.2, 5.4, .5, .8);
    const g = q.t.map((name, i) => { const o = new THREE.Group(); o.position.set((i - 1) * 3.7, 0, 0); S.add(o); add(o, rb(3.2, .1, 3.2, .04), std(0xa9c983)); const n = [2, 5, 12][i], c = 2.9 / n, hm = std([0xe08a5b, 0xd9a981, 0xbfa58c][i]), rm = std(0xffffff);
      if (i < 2) for (let x = 1; x < n; x++) { add(o, new THREE.BoxGeometry([.2, .07][i], .02, 3), rm, x * c - 1.45, .11, 0, false); add(o, new THREE.BoxGeometry(3, .02, [.2, .07][i]), rm, 0, .11, x * c - 1.45, false); }
      if (i < 2) for (let x = 0; x < n; x++) for (let z = 0; z < n; z++) for (const [dx, dz] of i ? [[0, 0]] : [[-.3, -.3], [.3, -.3], [-.3, .3], [.3, .3]]) { const w = i ? c * .5 : .42, h = i ? .14 : .4; add(o, new THREE.BoxGeometry(w, h, w), hm, (x + .5) * c - 1.45 + dx, .1 + h / 2, (z + .5) * c - 1.45 + dz); if (!i) { const r = add(o, new THREE.ConeGeometry(.33, .26, 4), std(0xc5492c), (x + .5) * c - 1.45 + dx, .63, (z + .5) * c - 1.45 + dz); r.rotation.y = Math.PI / 4; } }
      else add(o, K.cyl(.16, .16, .05), hm, .2, .12, .1);
      const t = st.tag('big'); t.set(name); t.at = () => V(o.position.x, .1 + o.position.y, 2.1); return o; }), w = st.tag('hot'); w.set(q.w);
    return { end: 3, at: t => { const k = K.ease(K.clamp((t - .9) / 1.2, 0, 1)); g[0].position.y = k * .9; g[0].rotation.y = Math.sin(k * Math.PI) * .25; w.at = k > .9 ? () => V(-3.5, 2.5, 0) : null; } };
  },
  // участок: план и настоящий размер
  plot(st, q, K) {
    const { S } = st, { std, add, rb, V, cyl } = K; ground(st, K, 1); st.view(12.6, 8, .3, .72);
    const u = .8, W = 10 * u, D = 7 * u, base = add(S, new THREE.BoxGeometry(W, .08, D), std(0xb98a5c), 1.2, .02, 0), fence = std(0xffffff);
    for (const [x, z, w, d] of [[1.2, -D / 2, W, .06], [1.2, D / 2, W, .06], [1.2 - W / 2, 0, .06, D], [1.2 + W / 2, 0, .06, D]]) add(S, new THREE.BoxGeometry(w, .34, d), fence, x, .2, z);
    const N = 70, im = new THREE.InstancedMesh(new THREE.BoxGeometry(u * .92, .1, u * .92), std(0x6fb257), N), M = new THREE.Object3D(); im.castShadow = im.receiveShadow = true; S.add(im);
    add(S, rb(5 * .42, .08, 3.5 * .42, .03), std(0xffffff), -4.8, .04, 2.6); add(S, rb(5 * .38, .1, 3.5 * .38, .02), std(0xa9cf8c), -4.8, .05, 2.6); const p = st.tag(); p.set(q.p); p.at = () => V(-4.8, .7, 2.6);
    const a = st.tag('big'), b = st.tag('big'), c = st.tag('hot'), la = add(S, new THREE.BoxGeometry(1, .07, .12), std(RED), 1.2, .45, D / 2 + .25), lb = add(S, new THREE.BoxGeometry(.12, .07, 1), std(BLUE), 1.2 + W / 2 + .25, .45, 0);
    return { end: q.n == 2 ? 4.4 : 2.6, at: t => { const ka = q.n == 0 ? K.ease(K.clamp((t - .5) / 1.3, 0, 1)) : 1, kb = q.n == 0 ? 0 : q.n == 1 ? K.ease(K.clamp((t - .5) / 1.3, 0, 1)) : 1, n = q.n == 2 ? Math.round(K.clamp((t - .5) / 3.4, 0, 1) * N) : 0;
      la.scale.x = Math.max(.01, ka * W); la.position.x = 1.2 - W / 2 * (1 - ka); lb.visible = kb > 0; lb.scale.z = Math.max(.01, kb * D); a.set(q.a); b.set(q.b); a.at = ka > .95 ? () => V(1.2, .6, D / 2 + .5) : null; b.at = kb > .95 ? () => V(1.4 + W / 2, .9, 0) : null;
      for (let i = 0; i < N; i++) { M.position.set(1.2 - W / 2 + (i % 10 + .5) * u, .1, -D / 2 + (Math.floor(i / 10) + .5) * u); M.scale.setScalar(i < n ? 1 : .0001); M.updateMatrix(); im.setMatrixAt(i, M.matrix); } im.instanceMatrix.needsUpdate = true; c.set(n + q.c); c.at = n ? () => V(1.2, 1.1, 0) : null; } };
  },
  // дорога: каждый участник со своей скоростью, над ними промежуток. runs: несколько случаев подряд
  road(st, q, K, cap) {
    const { S } = st, { std, add, V, num } = K, M = MODELS(), L = 10.4; S.background = new THREE.Color(0xcfe7f7); st.view(14.4, 7, 1.5, 1.2);
    const gr = add(S, new THREE.PlaneGeometry(120, 70), std(0x9ccb74, { roughness: 1 }), 0, -.04, -10, false); gr.rotation.x = -Math.PI / 2; S.fog = new THREE.Fog(0xcfe7f7, 34, 75);
    add(S, new THREE.BoxGeometry(70, .04, 4.4), std(0x4a4652, { roughness: .95 }), 0, 0, .05, false); for (let i = -16; i <= 16; i++) add(S, new THREE.BoxGeometry(1, .045, .1), std(0xffffff), i * 2, 0, .05, false);
    for (let i = 0; i < 9; i++) tree(S, K, -9 + i * 2.25 + (i % 2) * .7, -3.7 - (i * 7 % 3) * 1.1, .8 + (i % 3) * .2);
    const runs = q.runs || [q], Z = [-.95, 1.05], cs = [BLUE, RED], SZ = { car: .82, bus: .72, truck: .74, bike: .92 }, HW = { car: 1.15, bus: 1.6, truck: 1.5, bike: .85 };
    const cars = q.who.map((k, i) => { const o = k == 'car' ? M.car(cs[i], i + 1) : k == 'bus' ? M.bus(0xf2a900) : k == 'truck' ? M.truck(0x0b8a99) : M.bike(cs[i]); o.scale.setScalar(SZ[k]); S.add(o); return o; });
    const tr = cs.map((c, i) => add(S, new THREE.BoxGeometry(1, .02, 1), std(c, { transparent: true, opacity: .55 }), 0, .04, Z[i], false)), ink = std(0x14183a), bar = add(S, new THREE.BoxGeometry(1, .06, .06), ink, 0, 2.7, 0, false), es = [0, 1].map(() => add(S, new THREE.BoxGeometry(.06, .4, .06), ink, 0, 2.7, 0, false));
    const gap = st.tag('big'), tg = [st.tag('dim'), st.tag('dim')]; tg[1].e.style.background = '#d93a16'; const fl = new THREE.Group(); S.add(fl); add(fl, K.cyl(.04, .04, 1.9, 10), std(0xffffff), 0, .95); add(fl, new THREE.BoxGeometry(.7, .42, .03), std(0xffc629), .37, 1.66); fl.position.z = -2.5;
    const one = 3.6, hold = 1.3; return { end: runs.length * (one + hold) - (runs.length > 1 ? 0 : hold), at: t => {
      const n = Math.min(runs.length - 1, Math.floor(t / (one + hold))), r = { t0: 0, from: [0, 0], ...runs[n] }, h = r.t0 + (r.t1 - r.t0) * K.clamp((t - n * (one + hold) - .4) / (one - .4), 0, 1);
      const D = [r.d == 'apart' ? -1 : 1, r.d == 'toward' ? -1 : 1], X0 = [0, r.S], km = (i, h) => r.v[i] * Math.max(0, h - r.from[i]), P = (i, h) => X0[i] + D[i] * km(i, h);
      const all = [0, 1].flatMap(i => [X0[i], P(i, r.t1), P(i, r.full || r.t1)]), lo = Math.min(...all), hi = Math.max(...all), X = v => (v - lo) / (hi - lo || 1) * L - L / 2, x = [0, 1].map(i => X(P(i, h)));
      cars.forEach((o, i) => { o.position.set(x[i], 0, Z[i]); o.rotation.y = D[i] > 0 ? 0 : Math.PI; const a = X(X0[i]), w = Math.abs(x[i] - a); tr[i].visible = w > .03; tr[i].scale.x = Math.max(.01, w); tr[i].position.x = (a + x[i]) / 2; const d = km(i, h); tg[i].set(num(h == r.t1 ? d : Math.round(d), 1) + q.u); tg[i].at = d > .5 ? () => V(K.clamp((a + x[i]) / 2 - D[i] * Math.min(w / 2, HW[q.who[i]]) * .6, -5.6, 5.6), i ? .1 : 1.75, i ? 2.3 : -2) : null; });
      const g = Math.abs(P(0, h) - P(1, h)), l = Math.min(...x), m = Math.max(...x), show = g > .5; bar.visible = es[0].visible = es[1].visible = show; bar.scale.x = Math.max(.02, m - l); bar.position.x = (l + m) / 2; es[0].position.x = l; es[1].position.x = m; gap.set(num(g, 0) + q.u); gap.at = show ? () => V((l + m) / 2, 3.3, 0) : null;
      fl.visible = !show && h > .01; fl.position.x = x[0]; if (r.cap) cap(r.cap); } };
  },
  // стакан: долить, досыпать, выпарить, вынуть вещество, смешать с другим
  lab(st, q, K) {
    const { S } = st, { std, add, cyl, V, num } = K, duo = !!q.mix; add(S, K.rb(14, .3, 6, .06), std(0xc9925f, { roughness: .45 }), 0, -.3, .2); S.background = new THREE.Color(0xdfeef0); st.view(duo ? 9.4 : 8.4, 5.6, 1.9, 1.3);
    const g0 = new THREE.MeshPhysicalMaterial({ color: 0xe8fbff, transparent: true, opacity: .22, roughness: .03, depthWrite: false, side: 2 }), fr = (i, k) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5; return x - Math.floor(x); }, low = new THREE.Color(0x67cbe0), high = new THREE.Color(0x04515e), D = new THREE.Object3D(), one = q.g || 2, MAX = q.max || 500, H = 3.2;
    const glass = x => { const g = new THREE.Group(); g.position.x = x; S.add(g); add(g, cyl(1.02, 1.02, H, 56, true), g0, 0, H / 2, 0, false).renderOrder = 4; const rim = add(g, new THREE.TorusGeometry(1.02, .03, 12, 56), std(0xffffff, { transparent: true, opacity: .8 }), 0, H, 0, false); rim.rotation.x = Math.PI / 2;
      const lm = new THREE.MeshPhysicalMaterial({ transparent: true, opacity: .8, roughness: .06, depthWrite: false }), lq = add(g, cyl(.98, .98, 1, 50), lm, 0, .5, 0, false); lq.renderOrder = 3; const N = 130, im = new THREE.InstancedMesh(new THREE.SphereGeometry(.065, 12, 9), std(0x063f47, { transparent: true }), N); im.frustumCulled = false; im.renderOrder = 5; g.add(im); const p = st.tag('big'), w = st.tag();
      return { g, set: (m, s, T, o = {}) => { const h = Math.max(.01, m / MAX * (H - .2)), n = Math.min(N, Math.round(s / one)); lq.visible = m > .5; lq.scale.y = h; lq.position.y = .03 + h / 2; lm.color.copy(low).lerp(high, K.clamp(s / (m || 1) / .6, 0, 1));
        for (let i = 0; i < N; i++) { const a = fr(i, 1) * 6.283 + T * .12 * (i % 2 ? 1 : -1), r = Math.sqrt(fr(i, 2)) * .86; D.position.set(Math.cos(a) * r, .1 + fr(i, 4) * Math.max(0, h - .15) + Math.sin(T * 1.3 + i) * .015, Math.sin(a) * r); if (o.fall && i >= o.fall[0]) D.position.lerp(V(fr(i, 7) * .5 - .25, H + 1.2, 0), 1 - K.clamp(o.fall[1] * 1.6 - (i - o.fall[0]) / Math.max(1, n - o.fall[0]) * .6, 0, 1)); if (o.out != null) { const k = K.ease(K.clamp(o.out * 1.7 - i / n * .7, 0, 1)), q2 = Math.sqrt(fr(i, 9)) * .62, b = fr(i, 5) * 6.283; D.position.lerp(V(2.65 + Math.cos(b) * q2, .16 + (1 - q2 / .62) * .3 * fr(i, 6), Math.sin(b) * q2), k); D.position.y += Math.sin(k * Math.PI) * 3.2; } D.scale.setScalar(i < n ? 1 : .0001); D.updateMatrix(); im.setMatrixAt(i, D.matrix); } im.instanceMatrix.needsUpdate = true;
        p.set(num(m ? s / m * 100 : 0, 1) + '%'); w.set(num(m, 0) + q.u); p.at = o.no ? null : () => V(x, H + .55 + g.position.y, 0); w.at = o.no ? null : () => V(x, .1 + g.position.y, 1.5); } }; };
    if (duo) { const A = glass(-3.1), B = glass(3.1), C = glass(0), [a, b] = q.mix, jets = [-1, 1].map(s => add(S, cyl(.06, .06, 1, 14), new THREE.MeshPhysicalMaterial({ color: 0x5fb9cc, transparent: true, opacity: .8 }), s * .35, 0, 0, false)), sg = [st.tag('hot'), st.tag('hot'), st.tag('hot')]; const src = [a, b, { m: a.m + b.m, s: a.s + b.s }]; sg.forEach((t, i) => t.set(num(src[i].s, 0) + q.us));
      return { end: 4.6, at: t => { const k = K.ease(K.clamp((t - 1) / 2.6, 0, 1)), y = K.ease(K.clamp(t / .9, 0, 1)) * .001; A.g.position.y = B.g.position.y = y; A.set(a.m * (1 - k), a.s * (1 - k), t, { no: k > .98 }); B.set(b.m * (1 - k), b.s * (1 - k), t, { no: k > .98 }); C.set((a.m + b.m) * k, (a.s + b.s) * k, t, { no: k < .02 }); const h = (a.m + b.m) * k / MAX * 3; jets.forEach(j => { j.visible = k > .01 && k < .99; j.scale.y = 3.9 - h; j.position.y = (3.9 + h) / 2; });
        sg[0].at = k < .02 ? () => V(-3.1, 1.1, 1.2) : null; sg[1].at = k < .02 ? () => V(3.1, 1.1, 1.2) : null; sg[2].at = k > .98 ? () => V(0, 1.5, 1.2) : null; } }; }
    const B = glass(q.op == 'take' ? -1.4 : 0), jet = add(S, cyl(.07, .06, 1, 16), new THREE.MeshPhysicalMaterial({ color: 0x9fe0ee, transparent: true, opacity: .8 }), 0, 0, 0, false), sub = st.tag('hot'); if (q.op == 'take') { add(B.g, cyl(.95, .7, .12, 40), std(0xffffff, { roughness: .3 }), 2.65, .05); }
    const puff = K.tex(64, 64, g => { const c = g.createRadialGradient(32, 32, 2, 32, 32, 32); c.addColorStop(0, 'rgba(255,255,255,.95)'); c.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = c; g.fillRect(0, 0, 64, 64); }), steam = [...Array(14)].map((_, i) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: puff, transparent: true, depthWrite: false, opacity: 0 })); s.renderOrder = 6; S.add(s); return { s, p: i / 14, x: (fr(i, 3) - .5) * 1.4 }; });
    const ops = q.ops || [q], one2 = 3.2; let f = q.from; const st0 = ops.map(o => { const a = f, b = { m: a.m + (o.op == 'water' || o.op == 'salt' ? o.x : o.op == 'evap' ? -o.x : 0), s: a.s + (o.op == 'salt' ? o.x : 0) }; f = b; return { ...o, a, b }; });
    return { end: ops.length * one2 + .4, at: t => { const n = Math.min(ops.length - 1, Math.floor(t / one2)), o = st0[n], k = K.clamp((t - n * one2 - .6) / 2, 0, 1), e = K.ease(k), m = K.mix(o.a.m, o.b.m, e), h = m / MAX * 3, on = k > 0 && k < 1;
      B.set(m, o.op == 'salt' ? o.b.s * (k > 0 ? 1 : 0) + o.a.s * (k > 0 ? 0 : 1) : o.a.s, t, o.op == 'salt' && k > 0 ? { fall: [Math.round(o.a.s / one), k] } : o.op == 'take' ? { out: k } : {}); jet.visible = o.op == 'water' && on; jet.scale.y = Math.max(.1, 4.4 - h); jet.position.y = (4.4 + h) / 2;
      steam.forEach(p => { const q2 = (t * .6 + p.p) % 1; p.s.material.opacity = o.op == 'evap' && on ? Math.sin(q2 * Math.PI) * .85 : 0; p.s.position.set(p.x + Math.sin(t * 2 + p.x * 9) * .1, h + q2 * 2.6, .1); p.s.scale.setScalar(.5 + q2); });
      if (o.tag) { sub.set(o.tag); sub.at = o.op == 'take' ? (k > .95 ? () => V(1.25, 1.1, .4) : null) : k > .05 ? () => V(2.35, 2.2, .3) : null; } } };
  },
  // рабочие складывают детали в стену: цвет детали показывает, кто её сделал
  wall(st, q, K, cap) {
    const { S } = st, { std, add, V, num } = K, M = MODELS(), cols = q.cols, rows = Math.ceil(q.N / cols), wd = 6.2, u = Math.min(wd / cols, 3.7 / rows), Wd = u * cols, Hd = u * rows; S.background = new THREE.Color(0xfff3cf); add(S, K.rb(16, .3, 7, .06), std(0xd9c39a, { roughness: .9 }), 0, -.3, 0); st.view(11.4, 6.2, 2, 1.36);
    const ws = q.w.map((w, i) => { const o = M.worker(i ? RED : BLUE); o.scale.setScalar(1.2); o.position.set(i ? Wd / 2 + 1.15 : -Wd / 2 - 1.15, 0, .5); if (i) o.rotation.y = Math.PI; S.add(o); return { o, ...w }; });
    const seq = ws.flatMap((w, i) => Array.from({ length: q.N }, (_, j) => ({ i, t: (w.from || 0) + (j + 1) / w.r }))).sort((a, b) => a.t - b.t).slice(0, q.N), g = new THREE.BoxGeometry(u * .9, u * .9, .55), D = new THREE.Object3D(), im = [BLUE, RED].map(c => { const m = new THREE.InstancedMesh(g, std(c, { roughness: .4 }), q.N); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; S.add(m); return m; });
    const ghost = new THREE.InstancedMesh(g, std(0xffffff, { transparent: true, opacity: .5 }), q.N); S.add(ghost); const P = n => V(-Wd / 2 + (n % cols + .5) * u, (Math.floor(n / cols) + .5) * u, 0); for (let i = 0; i < q.N; i++) { D.position.copy(P(i)); D.scale.setScalar(.8); D.updateMatrix(); ghost.setMatrixAt(i, D.matrix); }
    const clock = st.tag('big'), tg = ws.map((w, i) => { const t = st.tag('dim'); if (i) t.e.style.background = '#d93a16'; return t; }), rest = st.tag('hot'), t0 = q.t0 || 0;
    return { end: q.rest ? 2 : 4.6, at: t => { const h = q.rest ? q.t1 : t0 + (q.t1 - t0) * K.clamp((t - .5) / 3.6, 0, 1), n = [0, 0]; im.forEach(m => { for (let i = 0; i < q.N; i++) { D.scale.setScalar(.0001); D.updateMatrix(); m.setMatrixAt(i, D.matrix); } });
      seq.forEach((b, i) => { if (b.t > h + 1e-6) return; n[b.i]++; const k = q.rest ? 1 : K.clamp((h - b.t) / (q.t1 - t0) * 14 + Math.max(0, t - 4.1) * 3, 0, 1), from = ws[b.i].o.position, p = P(i); D.position.set(K.mix(from.x, p.x, k), K.mix(1.6, p.y, k) + Math.sin(k * Math.PI) * .5, K.mix(.9, 0, k)); D.scale.setScalar(1); D.updateMatrix(); im[b.i].setMatrixAt(i, D.matrix); }); im.forEach(m => m.instanceMatrix.needsUpdate = true);
      ws.forEach((w, i) => { const busy = h >= (w.from || 0) && t < 4.1 && !q.rest; w.o.position.y = busy ? Math.abs(Math.sin(t * 9 + i)) * .09 : 0; w.o.visible = h >= (w.from || 0) - 1e-6 || !!w.from; tg[i].set(q.frac ? n[i] + '/' + q.N : n[i] + q.u); tg[i].at = n[i] ? () => V(w.o.position.x, 2.95, .5) : null; }); clock.set(num(h, 1) + q.uh); clock.at = () => V(0, Hd + .55, 0);
      if (q.rest) { rest.set(q.rest); rest.at = t > .5 ? () => V(0, Hd * .68, .5) : null; } } };
  },
  // бак с притоком и сливом: одна двадцатая бака — одно деление
  tank(st, q, K) {
    const { S } = st, { std, add, cyl, V } = K; S.background = new THREE.Color(0xe4eefb); add(S, K.rb(14, .3, 7, .06), std(0xb9c4d6), 0, -.3, 0); st.view(9, 6.4, 2.2, 1.34); const H = 4, steel = std(0xd2d7de, { metalness: .95, roughness: .2 }), wt = new THREE.MeshPhysicalMaterial({ color: 0x3aa6de, transparent: true, opacity: .82, roughness: .05 });
    add(S, new THREE.BoxGeometry(2.8, H, 1.8), new THREE.MeshPhysicalMaterial({ color: 0xe8fbff, transparent: true, opacity: .25, roughness: .03, depthWrite: false }), 0, H / 2, 0, false).renderOrder = 4; const eg = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(2.8, H, 1.8)), new THREE.LineBasicMaterial({ color: 0x14183a })); eg.position.y = H / 2; S.add(eg); const w = add(S, new THREE.BoxGeometry(2.7, 1, 1.7), wt, 0, .5, 0, false); for (let i = 1; i <= 20; i++) add(S, new THREE.BoxGeometry(i % 5 ? .3 : .6, .025, .02), std(0x14183a), -1.4 + (i % 5 ? .15 : .3), i * H / 20, .92, false);
    add(S, cyl(.13, .13, 2.2, 20), steel, -1.6, 4.9, 0).rotation.z = Math.PI / 2; add(S, cyl(.14, .11, .5, 20), steel, -.5, 4.72, 0); add(S, cyl(.09, .09, 1, 20), steel, 1.8, .18, 0).rotation.z = Math.PI / 2; const a = add(S, cyl(.1, .09, 1, 16), wt, -.5, 0, 0, false), b = add(S, cyl(.045, .04, .5, 12), wt, 2.28, -.05, 0, false), tg = st.tag('dim'), th = st.tag('hot'), r = st.tag('big'), hot = add(S, new THREE.BoxGeometry(2.74, .02, 1.74), std(0xd93a16, { emissive: RED, emissiveIntensity: .3 }), 0, 1, 0, false); tg.set('+4/20'); th.set('−1/20'); r.set('3/20');
    return { end: 5.4, at: t => { const k1 = K.ease(K.clamp((t - .4) / 2, 0, 1)), k2 = K.ease(K.clamp((t - 2.9) / 1.5, 0, 1)), v = Math.max(.02, (4 * k1 - k2) / 20 * H); w.scale.y = v; w.position.y = v / 2; a.visible = k1 > 0 && k1 < 1; a.scale.y = 4.5 - v; a.position.y = (4.5 + v) / 2; b.visible = k2 > 0 && k2 < 1; tg.at = k1 > .02 ? () => V(-2.4, 4.2, 0) : null; th.at = k2 > .02 ? () => V(2.6, .9, 0) : null; hot.visible = k1 > .99 && k2 < 1; hot.position.y = 4 / 20 * H; r.at = k2 > .98 ? () => V(0, 1.15, .9) : null; } };
  }
};
const tree = (S, K, x, z, s) => { K.add(S, K.cyl(.09 * s, .12 * s, .7 * s, 8), K.std(0x7a5236), x, .35 * s, z); for (let j = 0; j < 3; j++) K.add(S, new THREE.ConeGeometry((.75 - j * .17) * s, .95 * s, 9), K.std([0x3f8f4e, 0x5aa657, 0x2f7a46][(Math.abs(Math.round(x * 3)) + j) % 3]), x, (.95 + j * .5) * s, z); };
const house = (S, K, x, z, c) => { K.add(S, new THREE.BoxGeometry(1.7, 1.2, 1.5), K.std(c), x, .6, z); K.add(S, new THREE.ConeGeometry(1.45, .9, 4), K.std(0xc5492c), x, 1.65, z).rotation.y = Math.PI / 4; K.add(S, new THREE.BoxGeometry(.4, .7, .05), K.std(0x7a5236), x, .35, z + .77); };
const ground = (st, K, flat) => { const g = K.add(st.S, new THREE.PlaneGeometry(120, 70), K.std(0xa9d185, { roughness: 1 }), 0, -.04, -6, false); g.rotation.x = -Math.PI / 2; st.S.background = new THREE.Color(0xcfe7f7); st.S.fog = new THREE.Fog(0xcfe7f7, 34, 75); for (let i = 0; i < (flat ? 5 : 8); i++) tree(st.S, K, -7.5 + i * (flat ? 3.6 : 2.1), -4.6 - (i % 3), .8 + (i % 3) * .15); };

// ================= ЧИСЛА ЗАДАЧ
const km = ' км', kg = ' г', X = {
 scale: [
  { k: 'grow', l: '1 см', L: '100 м', m: '× 10 000', cap: '1 см увеличили в 10 000 раз: 10 000 см, то есть 100 м' },
  { k: 'maps', t: ['1 : 5 000', '1 : 50 000', '1 : 500 000'], w: 'Видно каждый дом', cap: 'Чем слабее уменьшили, тем больше деталей' },
  { k: 'grow', l: '7 см', L: '14 км', m: '× 200 000', cap: '7 см увеличили в 200 000 раз: 1 400 000 см, то есть 14 км' },
  { k: 'grow', l: 'l', L: 'L', m: '× M', cap: 'С карты на местность умножаем на M, обратно делим' },
  { k: 'grow', l: '6 см', L: '300 000 см', m: 'M = 300 000 : 6', keep: 1, cap: 'M показывает, во сколько раз реальный отрезок длиннее' },
  [0, 1, 2].map(n => ({ k: 'plot', n, p: '5 × 3,5 см', a: '10 м', b: '7 м', c: ' м²', cap: ['5 см · 200 = 1000 см = 10 м', '3,5 см · 200 = 700 см = 7 м', '7 рядов по 10 квадратных метров'][n] }))],
 move: [
  { k: 'road', who: ['bike', 'bike'], u: km, v: [12, 18], S: 30, d: 'toward', t1: 1, cap: 'За час промежуток сократился на 12 + 18 км' },
  { k: 'road', who: ['car', 'bus'], u: km, v: [90, 60], S: 60, d: 'chase', t1: 1, cap: 'За час было 60 км, стало 30 км: минус 30' },
  { k: 'road', who: ['car', 'car'], u: km, v: [65, 75], S: 210, d: 'toward', t1: 1.5, cap: 'За 1,5 часа: 97,5 + 112,5 = 210 км' },
  { k: 'road', who: ['car', 'car'], u: km, runs: [{ v: [90, 60], S: 60, d: 'chase', t1: 2, cap: 'Вдогонку: промежуток тает на v₁ − v₂' }, { v: [60, 75], S: 20, d: 'apart', t1: 2, cap: 'Врозь: к S₀ прибавляется (v₁ + v₂) · t' }] },
  { k: 'road', who: ['truck', 'car'], u: km, v: [60, 80], S: 0, d: 'chase', from: [0, 1], t1: 4, cap: 'Грузовик ехал 4 ч, машина 3 ч, а путь один: 240 км' },
  [{ t1: 1, full: 3, cap: 'К 9:00 первый проехал 60 км, осталось 280' }, { t0: 1, t1: 2, full: 3, cap: 'За час промежуток сократился на 60 + 80 км' }, { t0: 1, t1: 3, cap: '280 км исчезли за 2 часа, на часах 11:00' }, { t1: 3, cap: 'Первый ехал 3 часа и проехал 180 км' }].map(o => ({ k: 'road', who: ['car', 'car'], u: km, v: [60, 80], S: 340, d: 'toward', from: [0, 1], ...o }))],
 mix: [
  { k: 'lab', u: kg, max: 260, from: { m: 160, s: 0 }, op: 'salt', x: 40, tag: '+40 г сахара', cap: 'Сахар тоже часть раствора: 40 из 200 г' },
  { k: 'lab', u: kg, max: 400, from: { m: 200, s: 40 }, op: 'water', x: 150, tag: '+ вода', cap: 'Крупинок столько же, просто им просторнее' },
  { k: 'lab', u: kg, max: 320, g: 1, from: { m: 250, s: 30 }, op: 'take', tag: '30 г соли', cap: '12% от 250 г — это 30 г соли' },
  { k: 'lab', u: kg, max: 400, from: { m: 300, s: 60 }, ops: [{ op: 'evap', x: 100, tag: '−x г воды' }, { op: 'salt', x: 50, tag: '+x г вещества' }], cap: 'Пар уменьшает только m, добавка увеличивает и вещество, и m' },
  { k: 'lab', u: kg, us: ' г вещества', max: 620, mix: [{ m: 300, s: 45 }, { m: 200, s: 80 }], cap: '45 + 80 = 125 г вещества в 500 г, это 25%' },
  [{ from: { m: 500, s: 40 }, op: 'take', tag: '40 г соли', cap: '8% от 500 г — это 40 г соли' }, { from: { m: 500, s: 40 }, op: 'evap', x: 100, tag: '−100 г воды', cap: 'Соль осталась, раствора стало 400 г' }, { from: { m: 400, s: 40 }, op: 'salt', x: 50, tag: '+50 г соли', cap: 'Соли 90 г в 450 г раствора' }].map(o => ({ k: 'lab', u: kg, max: 580, ...o }))],
 work: [
  { k: 'wall', N: 96, cols: 12, w: [{ r: 12 }], t1: 8, cap: 'Каждый час мастер кладёт один ряд: 12 деталей' },
  { k: 'wall', N: 12, cols: 4, frac: 1, w: [{ r: 3 }, { r: 1 }], t1: 3, cap: 'Помощник взял часть работы, и первый освободился раньше' },
  { k: 'wall', N: 12, cols: 4, frac: 1, w: [{ r: 3 }, { r: 1 }], t1: 3, cap: 'За час 3/12 + 1/12 = 4/12 работы, всё готово за 3 часа' },
  { k: 'wall', N: 12, cols: 4, frac: 1, w: [{ r: 3 }, { r: 1 }], t1: 3, cap: 'Складываем то, что каждый делает за час' },
  { k: 'tank', cap: 'За час налилось 4/20 бака, вытекла 1/20' },
  [{ t1: 4, cap: '15 деталей в час, 4 часа' }, { t1: 4, rest: 'осталось 140', cap: '200 − 60 = 140' }, { t0: 4, t1: 8, cap: 'Вместе 35 деталей в час: 140 : 35 = 4 часа' }, { t1: 8, cap: '4 часа один и 4 часа вдвоём' }].map(o => ({ k: 'wall', N: 200, cols: 20, w: [{ r: 15 }, { r: 20, from: 4 }], ...o }))]
};
for (const s of X.work.flat()) { s.u = ' дет.'; s.uh = ' ч'; }
const spec = (c, i, n) => { const s = X[c][i]; return Array.isArray(s) ? s[n || 0] : s; };

// ================= ОКНО
const box = document.createElement('dialog'); box.id = 'ex'; box.setAttribute('aria-labelledby', 'exh');
box.innerHTML = '<div id="exh"></div><div id="exb"><p id="exr"></p><div id="exs"><div id="ex3" class="s3"></div></div><p id="excap" role="status"></p><button type="button" class="b o" id="exre">Показать ещё раз</button><div id="ext"></div></div><div id="exf"><button type="button" class="b" id="exok"></button></div>';
document.body.append(box);
let live = null, job = 0, after = null; const stop = () => { job++; live?.dispose(); live = null; };
box.addEventListener('close', () => { stop(); document.documentElement.style.overflow = ''; const f = after; after = null; f?.(); });
$('exok').onclick = () => box.close(); box.addEventListener('click', e => { if (e.target == box) box.close(); });
const cap = s => { if ($('excap').textContent != s) $('excap').textContent = s; };
const play = async (c, i, n, pic) => {
  stop(); const me = job, q = spec(c, i, n), el = $('ex3'); $('exre').hidden = true; cap(q.cap || ''); el.className = 's3 wait'; el.replaceChildren();
  try {
    const K = V3.kit; await K.load(); await document.fonts?.ready; if (me != job || !box.open) return; el.className = 's3 on';
    const st = K.stage(el, .66, 30); live = st; st.sun.position.set(-5, 11, 7); Object.assign(st.sun.shadow.camera, { left: -9, right: 9, top: 9, bottom: -8, near: 1, far: 34 }); st.sun.shadow.camera.updateProjectionMatrix();
    // камера: ширина и высота, которые должны поместиться, высота взгляда, наклон
    st.view = (w, h, y, p) => st.before = () => { const a = K.clamp(st.drag, -1, 1) + .0, tan = Math.tan(st.cam.fov * Math.PI / 360), d = Math.max(w / (2 * tan * st.cam.aspect), h / (2 * tan)) + 1.5; st.cam.position.set(Math.sin(p) * Math.sin(a) * d, y + Math.cos(p) * d, Math.sin(p) * Math.cos(a) * d); st.cam.lookAt(0, y, 0); };
    const s = build[q.k](st, q, K, cap); let t = 0; const run = () => { t = K.still ? s.end : 0; s.at(t); $('exre').hidden = K.still; st.loops.clear(); st.loop(dt => { t += dt; s.at(Math.min(t, s.end)); if (t > s.end + .3) return false; }); }; $('exre').onclick = run; run();
  } catch (x) { console.warn('3D недоступно', x); if (me != job) return; live = null; el.className = 's3 flat'; el.style.height = ''; el.innerHTML = pic || ''; }
};
V3.explain = ({ c, i, n, ok, mine, right, html, pic, next, done }) => {
  after = done; box.className = 'ch-' + c + (ok ? ' yes' : ' nope'); $('exh').innerHTML = `<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18"/><path d="${ok ? 'M11 21l6 6 12-14' : 'M13 13l14 14M27 13L13 27'}"/></svg><b>${ok ? 'Верно!' : 'Пока неверно'}</b>` + (ok && !V3.kit?.still ? Array.from({ length: 16 }, (_, j) => `<i style="left:${4 + j * 6.1}%;animation-delay:${(j * 7 % 10) / 14}s;background:${['#ffc629', '#fff', '#8fd6ff', '#ffb199'][j % 4]}"></i>`).join('') : '');
  $('exr').innerHTML = ok ? '' : `<span>Ваш ответ: ${mine}</span>${right ? `<span>Правильный ответ: <b>${right}</b></span>` : ''}`; $('exr').hidden = ok; $('ext').innerHTML = `<p>${html}</p>`; $('exok').textContent = next || 'Понятно';
  if (!box.open) box.showModal(); document.documentElement.style.overflow = 'hidden'; $('exb').scrollTop = 0; play(c, i, n, pic);
};
}
