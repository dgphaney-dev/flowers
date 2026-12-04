(() => {
      "use strict";

      // =========================================================================
      // 1. Mensagens Românticas, Rampas ASCII e Paletas Vibrantes
      // =========================================================================
      const MENSAJES = [
        "Cada flor aqui carrega um pensamento bonito sobre você",
        "Se eu pudesse te dar flores todos os dias, começaria por este buquê",
        "Mesmo em código, cada pétala foi feita para arrancar um sorriso seu",
        "Que seu dia seja tão colorido e leve quanto este jardim",
        "Feito linha por linha, pensando em cada detalhe seu",
      ];

      // Rampa densa estilo terminal ANSI
      const ASCII_RAMP = " .,:;-=+*#%@";
      const RAMP_CODES = Array.from(ASCII_RAMP, (c) => c.charCodeAt(0));
      const CHAR_CODE_PIPE = "|".charCodeAt(0);
      const CHAR_CODE_SLASH = "/".charCodeAt(0);
      const CHAR_CODE_STAR = "*".charCodeAt(0);
      const CHAR_CODE_DOT = ".".charCodeAt(0);
      const CHAR_CODE_PLUS = "+".charCodeAt(0);
      const CHAR_CODE_HEART = "♥".charCodeAt(0);
      const CHAR_STR_CACHE = new Map();
      for (const ch of (ASCII_RAMP + "|/\\:;!o♥·")) {
        CHAR_STR_CACHE.set(ch.charCodeAt(0), ch);
      }

      // Paletas inspiradas diretamente no buquê colorido do vídeo
      const FLOWER_TYPES = {
        sunflowerGold: {
          petalInner: [255, 168, 0],
          petalOuter: [255, 224, 48],
          petalEdge: [255, 246, 150],
          center: [128, 62, 10],
          centerHi: [212, 128, 24],
        },
        crimsonRose: {
          petalInner: [148, 10, 34],
          petalOuter: [232, 32, 68],
          petalEdge: [255, 118, 146],
          center: [92, 4, 22],
          centerHi: [195, 26, 56],
        },
        magentaDaisy: {
          petalInner: [188, 24, 108],
          petalOuter: [255, 78, 168],
          petalEdge: [255, 168, 214],
          center: [242, 186, 28],
          centerHi: [255, 232, 110],
        },
        violetRose: {
          petalInner: [88, 34, 178],
          petalOuter: [152, 82, 255],
          petalEdge: [216, 182, 255],
          center: [62, 18, 128],
          centerHi: [188, 140, 255],
        },
        whiteDaisy: {
          petalInner: [168, 182, 204],
          petalOuter: [236, 242, 252],
          petalEdge: [255, 255, 255],
          center: [246, 178, 24],
          centerHi: [255, 228, 98],
        },
        coralBloom: {
          petalInner: [204, 62, 18],
          petalOuter: [255, 118, 48],
          petalEdge: [255, 190, 122],
          center: [142, 42, 10],
          centerHi: [255, 198, 72],
        },
        blushPink: {
          petalInner: [212, 68, 118],
          petalOuter: [255, 134, 178],
          petalEdge: [255, 208, 228],
          center: [164, 34, 82],
          centerHi: [255, 212, 120],
        },
      };

      function seededRand(seed) {
        const s = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
        return s - Math.floor(s);
      }

      function clamp(v, lo, hi) {
        return v < lo ? lo : v > hi ? hi : v;
      }

      function lerp(a, b, t) {
        return a + (b - a) * t;
      }

      function mix3(c1, c2, t, out) {
        out[0] = c1[0] + (c2[0] - c1[0]) * t;
        out[1] = c1[1] + (c2[1] - c1[1]) * t;
        out[2] = c1[2] + (c2[2] - c1[2]) * t;
        return out;
      }

      function normalize(x, y, z) {
        const len = Math.hypot(x, y, z) || 1;
        return [x / len, y / len, z / len];
      }

      function cross(ax, ay, az, bx, by, bz) {
        return [ay * bz - az * by, az * bx - ax * bz, ax * by - ay * bx];
      }

      // =========================================================================
      // 2. Construtor do Modelo 3D do Buquê (Nuvem de Pontos Sombreada)
      // =========================================================================
      class PointCloud {
        constructor(cap = 26000) {
          this.cap = cap;
          this.len = 0;
          this.x = new Float32Array(cap);
          this.y = new Float32Array(cap);
          this.z = new Float32Array(cap);
          this.nx = new Float32Array(cap);
          this.ny = new Float32Array(cap);
          this.nz = new Float32Array(cap);
          this.r = new Uint8Array(cap);
          this.g = new Uint8Array(cap);
          this.b = new Uint8Array(cap);
          // 0 = normal ASCII density, >0 = fixed charCode (e.g. stems / dots)
          this.fixedChar = new Uint16Array(cap);
          this.bias = new Float32Array(cap);
          this.growthGroup = new Uint8Array(cap);
          this.flowerCenters = [[0, 0, 0]];
        }

        add(x, y, z, nx, ny, nz, r, g, b, fixedChar = 0, bias = 0.0, growthGroup = 0) {
          if (this.len >= this.cap) {
            const next = this.cap * 2;
            const growF = (old) => { const n = new Float32Array(next); n.set(old); return n; };
            const growU8 = (old) => { const n = new Uint8Array(next); n.set(old); return n; };
            const growU16 = (old) => { const n = new Uint16Array(next); n.set(old); return n; };
            this.x = growF(this.x); this.y = growF(this.y); this.z = growF(this.z);
            this.nx = growF(this.nx); this.ny = growF(this.ny); this.nz = growF(this.nz);
            this.r = growU8(this.r); this.g = growU8(this.g); this.b = growU8(this.b);
            this.fixedChar = growU16(this.fixedChar);
            this.bias = growF(this.bias);
            this.growthGroup = growU8(this.growthGroup);
            this.cap = next;
          }
          const i = this.len++;
          const invN = 1 / (Math.hypot(nx, ny, nz) || 1);
          this.x[i] = x; this.y[i] = y; this.z[i] = z;
          this.nx[i] = nx * invN; this.ny[i] = ny * invN; this.nz[i] = nz * invN;
          this.r[i] = clamp(Math.round(r), 0, 255);
          this.g[i] = clamp(Math.round(g), 0, 255);
          this.b[i] = clamp(Math.round(b), 0, 255);
          this.fixedChar[i] = fixedChar;
          this.bias[i] = bias;
          this.growthGroup[i] = growthGroup;
        }
      }

      function buildBouquetModel() {
        const cloud = new PointCloud(28000);
        const tmpC = [0, 0, 0];

        // --- A. Haste / Cabo Verde na Base (y = -0.96 .. -0.66) ---
        const stemCount = 9;
        for (let s = 0; s < stemCount; s++) {
          const ang = (s / stemCount) * Math.PI * 2;
          const rad = s === 0 ? 0.0 : 0.036;
          const sx0 = Math.cos(ang) * rad;
          const sz0 = Math.sin(ang) * rad;
          for (let iy = 0; iy <= 22; iy++) {
            const t = iy / 22;
            const y = lerp(-0.96, -0.64, t);
            const flare = 0.85 + t * 0.42;
            const x = sx0 * flare;
            const z = sz0 * flare;
            const shadeG = 110 + t * 75 + (s % 2) * 20;
            cloud.add(x, y, z, x, 0.15, z, 28, shadeG, 44, CHAR_CODE_PIPE, 0.25);
          }
        }

        // --- B. Cone de Papel Embrulho Rosa / Vermelho / Branco (y = -0.66 .. -0.06) ---
        const coneRings = 44;
        const coneSegs = 68;
        for (let ir = 0; ir <= coneRings; ir++) {
          const v = ir / coneRings;
          const y = lerp(-0.66, -0.05, v);
          const baseRadius = lerp(0.058, 0.435, Math.pow(v, 0.86));
          for (let is = 0; is < coneSegs; is++) {
            const theta = (is / coneSegs) * Math.PI * 2;
            // Pregas verticais sutis e borda superior levemente ondulada
            const pleat = Math.sin(theta * 14 + v * 1.4) * 0.018 * (0.3 + v);
            const rimLift = Math.sin(theta * 7) * 0.024 * Math.pow(v, 3.0);
            const r = baseRadius + pleat;
            const x = Math.cos(theta) * r;
            const z = Math.sin(theta) * r;
            const py = y + rimLift;

            // Faixas cromáticas estilo papel de presente dobrado (rosa, vermelho, branco perolado)
            const stripe = 0.5 + 0.5 * Math.sin(theta * 6 + v * 3.5);
            const foldGlow = 0.5 + 0.5 * Math.cos(theta * 14);
            let cr, cg, cb;
            if (v < 0.08) {
              // Fita / laço na cintura do buquê
              cr = 235; cg = 42; cb = 92;
            } else if (v > 0.88 && foldGlow > 0.48) {
              // Borda superior clara
              cr = 255; cg = 224; cb = 234;
            } else if (stripe > 0.62) {
              cr = lerp(242, 255, foldGlow);
              cg = lerp(175, 232, foldGlow);
              cb = lerp(195, 240, foldGlow);
            } else if (stripe > 0.28) {
              cr = lerp(218, 250, foldGlow);
              cg = lerp(68, 128, foldGlow);
              cb = lerp(108, 158, foldGlow);
            } else {
              cr = lerp(155, 212, foldGlow);
              cg = lerp(24, 52, foldGlow);
              cb = lerp(60, 88, foldGlow);
            }

            cloud.add(x, py, z, Math.cos(theta), -0.35, Math.sin(theta), cr, cg, cb, 0, 0.2);
          }
        }

        // --- C. Folhagem Verde de Base + Raminhos Superiores do Buquê ---
        // 30 folhas grandes ao redor da borda do buquê
        const leafCount = 30;
        for (let l = 0; l < leafCount; l++) {
          const theta = (l / leafCount) * Math.PI * 2 + seededRand(l * 5.3) * 0.18;
          const tier = l % 3;
          const startY = tier === 0 ? -0.08 : tier === 1 ? 0.08 : 0.26;
          const startR = tier === 0 ? 0.34 : tier === 1 ? 0.36 : 0.24;
          const len = tier === 2 ? 0.34 : 0.28;
          const wid = 0.072;

          const [ax, ay, az] = normalize(
            Math.cos(theta) * (tier === 2 ? 0.55 : 0.92),
            tier === 2 ? 0.88 : 0.42,
            Math.sin(theta) * (tier === 2 ? 0.55 : 0.92)
          );
          let [bx, by, bz] = cross(ax, ay, az, 0, 1, 0);
          if (Math.hypot(bx, by, bz) < 0.08) [bx, by, bz] = [1, 0, 0];
          [bx, by, bz] = normalize(bx, by, bz);
          const [cx, cy, cz] = cross(bx, by, bz, ax, ay, az);

          const ox = Math.cos(theta) * startR;
          const oz = Math.sin(theta) * startR;

          for (let iu = 0; iu <= 10; iu++) {
            const u = iu / 10;
            const profile = Math.sin(u * Math.PI) * (1 - 0.25 * u);
            const arch = -0.08 * u * u;
            for (let iv = -3; iv <= 3; iv++) {
              const v = iv / 3;
              const lat = v * wid * profile;
              const fold = Math.abs(v) * 0.025 * profile;
              const px = ox + ax * len * u + bx * lat + cx * (arch + fold);
              const py = startY + ay * len * u + by * lat + cy * (arch + fold);
              const pz = oz + az * len * u + bz * lat + cz * (arch + fold);
              const nx = cx + bx * v * 0.35 + ax * 0.2;
              const ny = cy + by * v * 0.35 + ay * 0.2 + 0.3;
              const nz = cz + bz * v * 0.35 + az * 0.2;

              const greenBoost = 0.4 + 0.6 * u + (1 - Math.abs(v)) * 0.25;
              const r = 24 + greenBoost * 46;
              const g = 92 + greenBoost * 116;
              const b = 34 + greenBoost * 48;
              cloud.add(px, py, pz, nx, ny, nz, r, g, b, 0, 0.15);
            }
          }
        }

        // Raminhos finos verdes + pontinhos florais brancos/rosas no topo (como no vídeo)
        for (let sp = 0; sp < 12; sp++) {
          const theta = (sp / 12) * Math.PI * 2 + seededRand(sp * 11.1) * 0.25;
          const lean = 0.08 + seededRand(sp * 17.7) * 0.18;
          const height = 0.16 + seededRand(sp * 23.3) * 0.14;
          const ox = Math.cos(theta) * 0.16;
          const oy = 0.56;
          const oz = Math.sin(theta) * 0.16;
          const dx = Math.cos(theta) * lean;
          const dz = Math.sin(theta) * lean;

          for (let k = 0; k <= 14; k++) {
            const u = k / 14;
            const px = ox + dx * u + Math.sin(u * 2.2) * Math.cos(theta) * 0.04;
            const py = oy + height * u;
            const pz = oz + dz * u + Math.sin(u * 2.2) * Math.sin(theta) * 0.04;
            if (k < 12) {
              cloud.add(px, py, pz, dx, 0.8, dz, 46, 178 + u * 55, 68, CHAR_CODE_SLASH, 0.2);
            } else {
              // Pequenas florzinhas mosquitinho (branco, rosa, amarelo)
              const tint = sp % 3;
              const fr = tint === 0 ? 255 : tint === 1 ? 255 : 255;
              const fg = tint === 0 ? 250 : tint === 1 ? 168 : 230;
              const fb = tint === 0 ? 255 : tint === 1 ? 205 : 110;
              cloud.add(px, py, pz, 0, 1, 0, fr, fg, fb, CHAR_CODE_STAR, 0.4);
            }
          }
        }

        // --- D. Flores 3D Multicoloridas no Domo (Margaridas/Girassóis + Rosas) ---
        let activeFlowerGroup = 0;

        function addDaisyFlower(cx, cy, cz, ax, ay, az, radius, petalCount, pal) {
          let [bx, by, bz] = cross(ax, ay, az, 0, 1, 0);
          if (Math.hypot(bx, by, bz) < 0.08) [bx, by, bz] = [1, 0, 0];
          [bx, by, bz] = normalize(bx, by, bz);
          const [ux, uy, uz] = cross(bx, by, bz, ax, ay, az);

          // Centro (miolo texturizado arredondado)
          const centerR = radius * 0.30;
          for (let ir = 0; ir <= 4; ir++) {
            const rf = ir / 4;
            const ringPts = ir === 0 ? 1 : ir * 6;
            for (let ip = 0; ip < ringPts; ip++) {
              const a = (ip / ringPts) * Math.PI * 2;
              const cr = rf * centerR;
              const domeLift = Math.sqrt(Math.max(0, 1 - rf * rf)) * centerR * 0.55;
              const px = cx + (bx * Math.cos(a) + ux * Math.sin(a)) * cr + ax * domeLift;
              const py = cy + (by * Math.cos(a) + uy * Math.sin(a)) * cr + ay * domeLift;
              const pz = cz + (bz * Math.cos(a) + uz * Math.sin(a)) * cr + az * domeLift;
              mix3(pal.center, pal.centerHi, 1 - rf * 0.65, tmpC);
              cloud.add(px, py, pz, ax, ay, az, tmpC[0], tmpC[1], tmpC[2], 0, 0.25, activeFlowerGroup);
            }
          }

          // Pétalas radiais em 3D (duas camadas sutilmente defasadas)
          for (let p = 0; p < petalCount; p++) {
            const ang = (p / petalCount) * Math.PI * 2;
            const layerLift = (p % 2) * 0.06;
            const dirX = bx * Math.cos(ang) + ux * Math.sin(ang);
            const dirY = by * Math.cos(ang) + uy * Math.sin(ang);
            const dirZ = bz * Math.cos(ang) + uz * Math.sin(ang);
            const latX = -bx * Math.sin(ang) + ux * Math.cos(ang);
            const latY = -by * Math.sin(ang) + uy * Math.cos(ang);
            const latZ = -bz * Math.sin(ang) + uz * Math.cos(ang);

            for (let iu = 1; iu <= 7; iu++) {
              const u = iu / 7;
              const rDist = centerR * 0.92 + u * radius * 0.78;
              const cup = (Math.sin(u * Math.PI * 0.8) * 0.18 + layerLift) * radius;
              const petalProfile = Math.pow(Math.sin(u * Math.PI), 0.55) * (0.82 + 0.18 * u);
              const pW = radius * 0.19 * petalProfile;
              for (let iv = -2; iv <= 2; iv++) {
                const v = iv / 2;
                const px = cx + dirX * rDist + ax * cup + latX * v * pW;
                const py = cy + dirY * rDist + ay * cup + latY * v * pW;
                const pz = cz + dirZ * rDist + az * cup + latZ * v * pW;
                const nx = ax * 0.8 + dirX * 0.35 + latX * v * 0.2;
                const ny = ay * 0.8 + dirY * 0.35 + latY * v * 0.2;
                const nz = az * 0.8 + dirZ * 0.35 + latZ * v * 0.2;

                if (u < 0.45) mix3(pal.petalInner, pal.petalOuter, u / 0.45, tmpC);
                else mix3(pal.petalOuter, pal.petalEdge, (u - 0.45) / 0.55, tmpC);

                cloud.add(px, py, pz, nx, ny, nz, tmpC[0], tmpC[1], tmpC[2], 0, 0.18, activeFlowerGroup);
              }
            }
          }
        }

        function addRoseFlower(cx, cy, cz, ax, ay, az, radius, pal) {
          let [bx, by, bz] = cross(ax, ay, az, 0, 1, 0);
          if (Math.hypot(bx, by, bz) < 0.08) [bx, by, bz] = [1, 0, 0];
          [bx, by, bz] = normalize(bx, by, bz);
          const [ux, uy, uz] = cross(bx, by, bz, ax, ay, az);

          // Espiral de pétalas em camadas (efeito rosa cheia)
          const layers = 5;
          for (let lay = 0; lay < layers; lay++) {
            const lf = lay / (layers - 1);
            const petalsInLayer = 4 + lay * 2;
            const layerR = radius * lerp(0.18, 0.92, lf);
            const tilt = lerp(0.25, 1.15, lf);
            for (let p = 0; p < petalsInLayer; p++) {
              const ang = (p / petalsInLayer) * Math.PI * 2 + lay * 0.85;
              const dirX = bx * Math.cos(ang) + ux * Math.sin(ang);
              const dirY = by * Math.cos(ang) + uy * Math.sin(ang);
              const dirZ = bz * Math.cos(ang) + uz * Math.sin(ang);
              const latX = -bx * Math.sin(ang) + ux * Math.cos(ang);
              const latY = -by * Math.sin(ang) + uy * Math.cos(ang);
              const latZ = -bz * Math.sin(ang) + uz * Math.cos(ang);

              for (let iu = 0; iu <= 5; iu++) {
                const u = iu / 5;
                const arcW = (u - 0.5) * radius * lerp(0.32, 0.72, lf);
                for (let iv = 0; iv <= 4; iv++) {
                  const v = iv / 4;
                  const r = layerR + Math.sin(v * Math.PI * 0.6) * radius * 0.18 * tilt;
                  const h = v * radius * lerp(0.45, 0.36, lf) + Math.cos(u * Math.PI - Math.PI * 0.5) * 0.02;
                  const px = cx + dirX * r + latX * arcW + ax * h;
                  const py = cy + dirY * r + latY * arcW + ay * h;
                  const pz = cz + dirZ * r + latZ * arcW + az * h;
                  const nx = dirX * 0.65 + ax * 0.65;
                  const ny = dirY * 0.65 + ay * 0.65;
                  const nz = dirZ * 0.65 + az * 0.65;

                  if (lf < 0.45) mix3(pal.center, pal.petalInner, lf / 0.45, tmpC);
                  else if (v < 0.7) mix3(pal.petalInner, pal.petalOuter, (lf - 0.45) / 0.55, tmpC);
                  else mix3(pal.petalOuter, pal.petalEdge, (v - 0.7) / 0.3, tmpC);

                  cloud.add(px, py, pz, nx, ny, nz, tmpC[0], tmpC[1], tmpC[2], 0, 0.22, activeFlowerGroup);
                }
              }
            }
          }
        }

        // Flores distribuídas em três níveis, com espaço para distinguir as pétalas.
        const flowerLayout = [
          { kind: "daisy", pal: "sunflowerGold", theta: 0.30, y: 0.03, r: 0.39, size: 0.19, petals: 9 },
          { kind: "daisy", pal: "blushPink",     theta: 1.35, y: 0.03, r: 0.39, size: 0.19, petals: 9 },
          { kind: "daisy", pal: "coralBloom",    theta: 2.40, y: 0.03, r: 0.39, size: 0.19, petals: 9 },
          { kind: "daisy", pal: "violetRose",    theta: 3.45, y: 0.03, r: 0.39, size: 0.19, petals: 9 },
          { kind: "daisy", pal: "whiteDaisy",    theta: 4.50, y: 0.03, r: 0.39, size: 0.19, petals: 9 },
          { kind: "daisy", pal: "magentaDaisy",  theta: 5.55, y: 0.03, r: 0.39, size: 0.19, petals: 9 },
          { kind: "rose",  pal: "crimsonRose",   theta: 0.35, y: 0.27, r: 0.29, size: 0.16 },
          { kind: "daisy", pal: "violetRose",    theta: 1.61, y: 0.27, r: 0.29, size: 0.16, petals: 9 },
          { kind: "daisy", pal: "sunflowerGold", theta: 2.87, y: 0.27, r: 0.29, size: 0.16, petals: 9 },
          { kind: "daisy", pal: "whiteDaisy",    theta: 4.13, y: 0.27, r: 0.29, size: 0.16, petals: 9 },
          { kind: "rose",  pal: "blushPink",     theta: 5.39, y: 0.27, r: 0.29, size: 0.16 },
          { kind: "daisy", pal: "coralBloom",    theta: 0.60, y: 0.46, r: 0.16, size: 0.13, petals: 8 },
          { kind: "daisy", pal: "magentaDaisy",  theta: 2.17, y: 0.46, r: 0.16, size: 0.13, petals: 8 },
          { kind: "daisy", pal: "whiteDaisy",    theta: 3.74, y: 0.46, r: 0.16, size: 0.13, petals: 8 },
          { kind: "daisy", pal: "sunflowerGold", theta: 5.31, y: 0.46, r: 0.16, size: 0.13, petals: 8 },
        ];

        for (let flowerIndex = 0; flowerIndex < flowerLayout.length; flowerIndex++) {
          const f = flowerLayout[flowerIndex];
          activeFlowerGroup = flowerIndex + 1;
          const cx = Math.cos(f.theta) * f.r;
          const cz = Math.sin(f.theta) * f.r;
          const cy = f.y;
          cloud.flowerCenters[activeFlowerGroup] = [cx, cy, cz];
          // Cada flor acompanha a face do buquê em que está posicionada.
          const [ax, ay, az] = normalize(cx * 1.25, 0.8, cz * 1.25);
          const pal = FLOWER_TYPES[f.pal];
          if (f.kind === "daisy") {
            addDaisyFlower(cx, cy, cz, ax, ay, az, f.size, f.petals || 12, pal);
          } else {
            addRoseFlower(cx, cy, cz, ax, ay, az, f.size, pal);
          }
        }

        return cloud;
      }

      const BOUQUET = buildBouquetModel();

      // =========================================================================
      // 3. Partículas Espaciais: Estrelinhas Brilhantes & Corações Flutuantes
      // =========================================================================
      const STAR_CHARS = [CHAR_CODE_DOT, CHAR_CODE_STAR, CHAR_CODE_PLUS, "·".charCodeAt(0)];
      const STAR_COLORS = [
        [255, 255, 255],
        [255, 218, 128],
        [255, 146, 196],
        [156, 224, 255],
        [214, 180, 255],
      ];

      function createAtmosphere() {
        const stars = [];
        for (let i = 0; i < 110; i++) {
          const col = STAR_COLORS[i % STAR_COLORS.length];
          stars.push({
            xNorm: seededRand(i * 3.7),
            yNorm: seededRand(i * 7.9),
            phase: seededRand(i * 13.1) * Math.PI * 2,
            speed: 1.4 + seededRand(i * 19.3) * 2.4,
            charCode: STAR_CHARS[i % STAR_CHARS.length],
            r: col[0], g: col[1], b: col[2],
          });
        }

        const hearts = [];
        for (let i = 0; i < 14; i++) {
          const side = i % 2 === 0 ? -1 : 1;
          hearts.push({
            baseX: 0.5 + side * (0.20 + seededRand(i * 5.7) * 0.25),
            yOffset: seededRand(i * 9.3),
            speed: 0.025 + seededRand(i * 15.1) * 0.022,
            swayPhase: seededRand(i * 21.7) * Math.PI * 2,
            r: 255,
            g: 75 + Math.floor(seededRand(i * 27.1) * 70),
            b: 138 + Math.floor(seededRand(i * 31.3) * 50),
          });
        }
        return { stars, hearts };
      }

      const ATMOS = createAtmosphere();

      // =========================================================================
      // 4. Rasterizador Z-Buffer Monoespaçado em Canvas 2D
      // =========================================================================
      class TerminalAsciiRenderer {
        constructor() {
          this.cols = 0;
          this.rows = 0;
          this.cellW = 6;
          this.cellH = 9;
          this.fontSize = 10;
          this.offsetX = 0;
          this.offsetY = 0;
          this.zBuf = new Float32Array(0);
          this.charCode = new Uint16Array(0);
          this.rgb = new Uint8Array(0);
          this.colorCache = new Map();
        }

        resize(width, height) {
          const targetCellH = clamp(Math.round(height / 88), 7, 11);
          this.cellH = targetCellH;
          this.fontSize = Math.round(targetCellH * 1.12);
          this.cellW = Math.max(4.5, targetCellH * 0.61);

          this.cols = Math.max(44, Math.floor(width / this.cellW));
          this.rows = Math.max(32, Math.floor(height / this.cellH));
          this.offsetX = (width - this.cols * this.cellW) * 0.5;
          this.offsetY = (height - this.rows * this.cellH) * 0.5;

          const count = this.cols * this.rows;
          if (this.zBuf.length < count) {
            this.zBuf = new Float32Array(count);
            this.charCode = new Uint16Array(count);
            this.rgb = new Uint8Array(count * 3);
          }
        }

        clear() {
          const count = this.cols * this.rows;
          this.zBuf.fill(-1e9, 0, count);
          this.charCode.fill(0, 0, count);
        }

        plot(col, row, z, code, r, g, b) {
          if (col < 0 || col >= this.cols || row < 0 || row >= this.rows) return;
          const idx = row * this.cols + col;
          if (z <= this.zBuf[idx]) return;
          this.zBuf[idx] = z;
          this.charCode[idx] = code;
          const cIdx = idx * 3;
          this.rgb[cIdx] = r;
          this.rgb[cIdx + 1] = g;
          this.rgb[cIdx + 2] = b;
        }

        getCssColor(r, g, b) {
          const qr = r & 252;
          const qg = g & 252;
          const qb = b & 252;
          const key = (qr << 16) | (qg << 8) | qb;
          let css = this.colorCache.get(key);
          if (!css) {
            css = `rgb(${qr},${qg},${qb})`;
            this.colorCache.set(key, css);
          }
          return css;
        }

        render(ctx, width, height) {
          ctx.fillStyle = "#000000";
          ctx.fillRect(0, 0, width, height);

          ctx.font = `500 ${this.fontSize}px ui-monospace, "JetBrains Mono", "Cascadia Code", Consolas, monospace`;
          ctx.textBaseline = "top";

          const cols = this.cols;
          const rows = this.rows;
          const cellW = this.cellW;
          const cellH = this.cellH;
          const ox = this.offsetX;
          const oy = this.offsetY;

          let lastCss = "";
          for (let row = 0; row < rows; row++) {
            const y = oy + row * cellH;
            const base = row * cols;
            for (let col = 0; col < cols; col++) {
              const idx = base + col;
              const code = this.charCode[idx];
              if (code === 0 || code === 32) continue;

              const cIdx = idx * 3;
              const css = this.getCssColor(this.rgb[cIdx], this.rgb[cIdx + 1], this.rgb[cIdx + 2]);
              if (css !== lastCss) {
                ctx.fillStyle = css;
                lastCss = css;
              }
              const str = CHAR_STR_CACHE.get(code) || String.fromCharCode(code);
              ctx.fillText(str, ox + col * cellW, y);
            }
          }
        }
      }

      // =========================================================================
      // 5. Estado da Câmera, Controles do Vídeo e Loop de Animação
      // =========================================================================
      const canvas = document.getElementById("bouquetCanvas");
      const ctx = canvas.getContext("2d", { alpha: false });
      const msgBox = document.getElementById("msgBox");
      const pauseBtn = document.getElementById("pauseBtn");
      const slowerBtn = document.getElementById("slowerBtn");
      const fasterBtn = document.getElementById("fasterBtn");
      const invertBtn = document.getElementById("invertBtn");
      const msgBtn = document.getElementById("msgBtn");
      const zoomOutBtn = document.getElementById("zoomOutBtn");
      const zoomInBtn = document.getElementById("zoomInBtn");

      const renderer = new TerminalAsciiRenderer();
      let width = 0;
      let height = 0;
      let dpr = 1;

      function handleResize() {
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        renderer.resize(width, height);
      }

      window.addEventListener("resize", handleResize);
      handleResize();

      const state = {
        angleY: 0.35,
        pitchX: 0.32, // Inclinação suave para revelar o domo colorido
        spinSpeed: 0.18,
        spinDir: 1,
        paused: false,
        zoom: 1.0,
        msgIndex: 0,
        lastMsgAutoTime: performance.now(),
      };

      function showMessage(idx) {
        state.msgIndex = ((idx % MENSAJES.length) + MENSAJES.length) % MENSAJES.length;
        msgBox.style.opacity = "0";
        setTimeout(() => {
          msgBox.innerHTML = `${MENSAJES[state.msgIndex]} <span class="heart">♥</span>`;
          msgBox.style.opacity = "1";
        }, 160);
      }
      msgBox.innerHTML = `${MENSAJES[0]} <span class="heart">♥</span>`;

      function togglePause() {
        state.paused = !state.paused;
        pauseBtn.textContent = state.paused ? "[Espaço] retomar" : "[Espaço] pausar";
      }

      function adjustSpeed(delta) {
        state.spinSpeed = clamp(state.spinSpeed + delta, 0.12, 2.4);
      }

      function invertSpin() {
        state.spinDir *= -1;
      }

      function adjustZoom(factor) {
        state.zoom = clamp(state.zoom * factor, 0.58, 1.65);
      }

      pauseBtn.addEventListener("click", togglePause);
      slowerBtn.addEventListener("click", () => adjustSpeed(-0.2));
      fasterBtn.addEventListener("click", () => adjustSpeed(0.2));
      invertBtn.addEventListener("click", invertSpin);
      msgBtn.addEventListener("click", () => {
        state.lastMsgAutoTime = performance.now();
        showMessage(state.msgIndex + 1);
      });
      zoomOutBtn.addEventListener("click", () => adjustZoom(0.88));
      zoomInBtn.addEventListener("click", () => adjustZoom(1.14));

      // Arraste para girar manualmente & scroll para zoom
      let dragging = false;
      let dragX = 0;
      let dragY = 0;
      canvas.addEventListener("pointerdown", (e) => {
        dragging = true;
        dragX = e.clientX;
        dragY = e.clientY;
        canvas.setPointerCapture(e.pointerId);
      });
      canvas.addEventListener("pointermove", (e) => {
        if (!dragging) return;
        const dx = e.clientX - dragX;
        const dy = e.clientY - dragY;
        dragX = e.clientX;
        dragY = e.clientY;
        state.angleY += dx * 0.009;
        state.pitchX = clamp(state.pitchX + dy * 0.007, -0.35, 0.95);
      });
      canvas.addEventListener("pointerup", () => { dragging = false; });
      canvas.addEventListener("pointercancel", () => { dragging = false; });
      canvas.addEventListener("wheel", (e) => {
        e.preventDefault();
        adjustZoom(e.deltaY < 0 ? 1.08 : 0.92);
      }, { passive: false });

      window.addEventListener("keydown", (e) => {
        if (e.code === "Space") {
          e.preventDefault();
          togglePause();
        } else if (e.key === "+" || e.key === "=") {
          adjustSpeed(0.2);
        } else if (e.key === "-" || e.key === "_") {
          adjustSpeed(-0.2);
        } else if (e.key === "i" || e.key === "I") {
          invertSpin();
        } else if (e.key === "m" || e.key === "M") {
          state.lastMsgAutoTime = performance.now();
          showMessage(state.msgIndex + 1);
        }
      });

      // Direção da luz (frontal-superior-esquerda)
      const [LX, LY, LZ] = normalize(-0.32, 0.56, 0.76);
      const bloomStartTime = performance.now() / 1000;
      let lastTime = performance.now();

      function tick(now) {
        const dt = Math.min(0.05, (now - lastTime) / 1000);
        lastTime = now;

        if (!state.paused && !dragging) {
          state.angleY += dt * state.spinSpeed * state.spinDir;
        }

        // Troca automática suave das mensagens a cada 8 segundos
        if (now - state.lastMsgAutoTime > 8500) {
          state.lastMsgAutoTime = now;
          showMessage(state.msgIndex + 1);
        }

        const timeSec = now / 1000;
        renderer.clear();

        const cols = renderer.cols;
        const rows = renderer.rows;

        // 1) Fundo estrelado cintilante e corações flutuantes (z distante)
        for (let i = 0; i < ATMOS.stars.length; i++) {
          const st = ATMOS.stars[i];
          const tw = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(timeSec * st.speed + st.phase));
          const col = Math.floor(st.xNorm * cols);
          const row = Math.floor(st.yNorm * rows);
          renderer.plot(
            col, row, -5.0,
            st.charCode,
            (st.r * tw) | 0, (st.g * tw) | 0, (st.b * tw) | 0
          );
        }

        for (let i = 0; i < ATMOS.hearts.length; i++) {
          const ht = ATMOS.hearts[i];
          const yNorm = 1.0 - ((ht.yOffset + timeSec * ht.speed) % 1.0);
          const sway = Math.sin(timeSec * 1.4 + ht.swayPhase) * 0.025;
          const col = Math.floor((ht.baseX + sway) * cols);
          const row = Math.floor((0.08 + yNorm * 0.82) * rows);
          const pulse = 0.65 + 0.35 * Math.sin(timeSec * 2.2 + ht.swayPhase);
          renderer.plot(
            col, row, -4.5,
            CHAR_CODE_HEART,
            (ht.r * pulse) | 0, (ht.g * pulse) | 0, (ht.b * pulse) | 0
          );
        }

        // 2) Projeção 3D + Iluminação do Buquê Giratório
        const cosY = Math.cos(state.angleY);
        const sinY = Math.sin(state.angleY);
        const cosX = Math.cos(state.pitchX);
        const sinX = Math.sin(state.pitchX);

        const usablePix = Math.min(cols * renderer.cellW, rows * renderer.cellH * 0.92);
        const mobileLayout = width <= 600;
        const worldScale = (usablePix * (mobileLayout ? 0.47 : 0.41) * state.zoom);
        const colScale = worldScale / renderer.cellW;
        const rowScale = worldScale / renderer.cellH;
        const centerCol = cols * 0.5;
        const centerRow = rows * (mobileLayout ? 0.49 : 0.52);
        const camDist = 2.85;

        const n = BOUQUET.len;
        const xs = BOUQUET.x, ys = BOUQUET.y, zs = BOUQUET.z;
        const nxs = BOUQUET.nx, nys = BOUQUET.ny, nzs = BOUQUET.nz;
        const rs = BOUQUET.r, gs = BOUQUET.g, bs = BOUQUET.b;
        const fcs = BOUQUET.fixedChar;
        const biases = BOUQUET.bias;
        const growthGroups = BOUQUET.growthGroup;
        const rampMax = RAMP_CODES.length - 1;

        for (let i = 0; i < n; i++) {
          let x0 = xs[i], y0 = ys[i], z0 = zs[i];
          const group = growthGroups[i];
          if (group > 0) {
            const center = BOUQUET.flowerCenters[group];
            const progress = clamp((timeSec - bloomStartTime - (group - 1) * 0.12) / 0.72, 0, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const scale = 0.06 + eased * 0.94;
            x0 = center[0] + (x0 - center[0]) * scale;
            y0 = center[1] + (y0 - center[1]) * scale;
            z0 = center[2] + (z0 - center[2]) * scale;
          }

          // Rotação em torno de Y (giro do buquê)
          const xr = x0 * cosY - z0 * sinY;
          const zr1 = x0 * sinY + z0 * cosY;

          // Inclinação em torno de X (pitch da câmera)
          const yr = y0 * cosX - zr1 * sinX;
          const zr = y0 * sinX + zr1 * cosX;

          const invDepth = camDist / (camDist - zr);
          const col = Math.round(centerCol + xr * invDepth * colScale);
          const row = Math.round(centerRow - yr * invDepth * rowScale);

          // Rotacionar normal para iluminação 3D realista
          const nx1 = nxs[i] * cosY - nzs[i] * sinY;
          const nz1 = nxs[i] * sinY + nzs[i] * cosY;
          const ny2 = nys[i] * cosX - nz1 * sinX;
          const nz2 = nys[i] * sinX + nz1 * cosX;

          const lightDot = nx1 * LX + ny2 * LY + nz2 * LZ;
          const ndotl = group > 0 ? Math.abs(lightDot) : Math.max(0, lightDot);
          const shade = clamp(0.22 + ndotl * 0.72 + biases[i], 0.12, 1.0);

          const code = fcs[i] || RAMP_CODES[Math.min(rampMax, Math.max(1, (shade * rampMax) | 0))];
          const lum = 0.44 + shade * 0.64;

          renderer.plot(
            col, row, zr, code,
            Math.min(255, (rs[i] * lum) | 0),
            Math.min(255, (gs[i] * lum) | 0),
            Math.min(255, (bs[i] * lum) | 0)
          );
        }

        renderer.render(ctx, width, height);
        requestAnimationFrame(tick);
      }

      requestAnimationFrame(tick);
    })();
