// Normal map üretimi: yüzey düz kalır, ışık pürüz görür. Kenarlar kesintisiz birleşir.
const NormalMap = (() => {
const yumusak = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const tohum = s => () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const BOY = 512;
function gurultu(kare, s) {                              // döşenebilir değer gürültüsü: kare x kare hücre
  const R = tohum(s), g = Float32Array.from({ length: kare * kare }, R), o = new Float32Array(BOY * BOY);
  for (let y = 0; y < BOY; y++) for (let x = 0; x < BOY; x++) {
    const u = x / BOY * kare, v = y / BOY * kare, i = u | 0, j = v | 0, a = yumusak(0, 1, u - i), b = yumusak(0, 1, v - j);
    const q = (p, r) => g[(r % kare) * kare + p % kare];  // mod alma: sağ kenar sol kenara bağlanır
    o[y * BOY + x] = (q(i, j) * (1 - a) + q(i + 1, j) * a) * (1 - b) + (q(i, j + 1) * (1 - a) + q(i + 1, j + 1) * a) * b;
  } return o;
}
function bulut(kare, kat, s) {                    // fbm: her katta iki kat ince, yarı güçte
  const o = new Float32Array(BOY * BOY); let a = .5, t = 0;
  for (let k = 0; k < kat; k++, a /= 2) { const g = gurultu(kare << k, s + k); t += a; for (let i = 0; i < o.length; i++) o[i] += g[i] * a; }
  return o.map(q => q / t);
}
function tas(kare, s, kay = null, guc = 0) {             // Worley: en yakın iki taşa uzaklık. d1 = taş, d2 - d1 = çatlak çizgisi
  const R = tohum(s), P = Array.from({ length: kare * kare }, () => [R(), R(), R()]), d1 = new Float32Array(BOY * BOY), ara = new Float32Array(BOY * BOY), ton = new Float32Array(BOY * BOY);
  for (let y = 0; y < BOY; y++) for (let x = 0; x < BOY; x++) {
    const n = y * BOY + x, u = x / BOY * kare + (kay ? kay[n] * guc : 0), v = y / BOY * kare + (kay ? kay[(n + 9000) % kay.length] * guc : 0), i = Math.floor(u), j = Math.floor(v);
    let a = 9, b = 9; for (let q = -1; q < 2; q++) for (let p = -1; p < 2; p++) {
      const c = P[((j + q + kare) % kare) * kare + (i + p + kare) % kare], d = Math.hypot(i + p + c[0] - u, j + q + c[1] - v);
      if (d < a) { b = a; a = d; ton[n] = c[2]; } else if (d < b) b = d; }
    d1[n] = a; ara[n] = b - a;
  } return { d1, ara, ton };
}
function normalYap(h, guc) {                      // yükseklik → normal. Normal map asla sRGB işaretlenmez
  const d = new Uint8Array(BOY * BOY * 4), H = (x, y) => h[((y + BOY) % BOY) * BOY + (x + BOY) % BOY];
  for (let y = 0; y < BOY; y++) for (let x = 0; x < BOY; x++) {
    const a = (H(x - 1, y) - H(x + 1, y)) * guc, b = (H(x, y - 1) - H(x, y + 1)) * guc, l = Math.hypot(a, b, 1), i = (y * BOY + x) * 4;
    d[i] = (a / l * .5 + .5) * 255; d[i + 1] = (b / l * .5 + .5) * 255; d[i + 2] = (1 / l * .5 + .5) * 255; d[i + 3] = 255;
  } return d;
}
function renkYap(ton) {                           // 0..1 gri. Köşe rengiyle çarpılır, bu yüzden 1'e yakın durur
  const d = new Uint8Array(BOY * BOY * 4); ton.forEach((q, i) => { d.fill(Math.min(255, Math.max(0, q * 255)), i * 4, i * 4 + 3); d[i * 4 + 3] = 255; });
  return d;
}

function haritalar() {
  const f = bulut(8, 5, 11), n = BOY * BOY, bos = () => new Float32Array(n);
  // asfalt: 2-3 cm'lik taneler + ince çatlaklar. Desen 3,1 metrede bir tekrar eder
  const c = tas(120, 3), kir = tas(4, 5, f, 1.1), ah = bos(), at = bos();
  for (let i = 0; i < n; i++) {
    const tane = 1 - yumusak(.1, .75, c.d1[i]), catlak = (1 - yumusak(0, .03, kir.ara[i])) * yumusak(.42, .6, f[(i * 7 + 90) % n] + .1);
    ah[i] = tane * (.35 + .5 * c.ton[i]) + f[i] * .12 - catlak * 2.2; at[i] = .72 + tane * (c.ton[i] - .4) * .3 + (f[i] - .5) * .55 - catlak * .35;
  }
  // tuğla: 2 x 2 metrelik karoda 8 x 24 tuğla, her sıra yarım tuğla kayık
  const th = bos(), tt = bos(), R = tohum(9), ton = Array.from({ length: 24 * 8 }, R);
  for (let y = 0; y < BOY; y++) for (let x = 0; x < BOY; x++) {
    const i = y * BOY + x, r = y / BOY * 24 | 0, u = x / BOY * 8 + (r % 2) * .5, v = y / BOY * 24 - r, q = Math.floor(u) % 8, a = u - Math.floor(u);
    const m = yumusak(.01, .06, Math.min(a, 1 - a)) * yumusak(.03, .16, Math.min(v, 1 - v));                       // 0 derz, 1 tuğla yüzü
    th[i] = m * (1.3 + ton[r * 8 + q] * .4) + f[i * 3 % n] * .5; tt[i] = m * (.74 + ton[r * 8 + q] * .26) + (1 - m) * .95 + (f[i] - .5) * .25;
  }
  // kaldırım: 60 cm'lik plakalar
  const kh = bos(), kt = bos(); for (let i = 0; i < n; i++) { const u = (i % BOY) / BOY * 4 % 1, v = (i / BOY | 0) / BOY * 4 % 1, m = yumusak(.0, .03, Math.min(u, 1 - u, v, 1 - v));
    kh[i] = m * 1.4 + f[i] * .9; kt[i] = .7 + m * .2 + (f[i] - .5) * .5; }

  // sıra: 0 asfalt, 1 tuğla, 2 kaldırım. Desen boyu 3,1 / 2 / 2,4 m; normal gücü .42 / 1.1 / .9 (scene.js içinde)
  return { normal: [normalYap(ah, 1.5), normalYap(th, 1.4), normalYap(kh, 1.3)], renk: [renkYap(at), renkYap(tt), renkYap(kt)], yukseklik: [ah, th, kh] };
}
return { BOY, haritalar };
})();
