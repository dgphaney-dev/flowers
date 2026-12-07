(() => {
  "use strict";

  // =========================================================================
  // 1. Mensagens Românticas, Rampas ASCII e Paletas Vibrantes
  // =========================================================================
  const MENSAJES = [
    "Cada flor aqui carrega um pensamento bonito sobre voc\u00ea",
    "Se eu pudesse te dar flores todos os dias, come\u00e7aria por este buqu\u00ea",
    "Mesmo em c\u00f3digo, cada p\u00e9tala foi feita para arrancar um sorriso seu",
    "Que seu dia seja t\u00e3o colorido e leve quanto este jardim",
    "Feito linha por linha, pensando em cada detalhe seu",
  ];

  const CARTINHAS = [
    {
      kicker: "Uma pequena lembran\u00e7a",
      title: "Para Voc\u00ea, Raquel",
      body: "Mesmo atrav\u00e9s de linhas de c\u00f3digo, quis transformar esse cantinho em um buqu\u00ea que nunca murcha. Cada flor girando aqui carrega um desejo sincero de que seus dias sejam sempre leves, iluminados e cheios de motivos para sorrir.",
      sign: "Com todo carinho \u2665",
    },
    {
      kicker: "Bilhete de hoje",
      title: "Um Respiro Bonito no Seu Dia",
      body: "Se a rotina andar corrida, lembra de fazer uma pausa s\u00f3 sua. Voc\u00ea merece momentos tranquilos, abra\u00e7os demorados e a certeza de que existem pessoas que torcem muito pela sua felicidade, todos os dias.",
      sign: "Pensando em voc\u00ea \u2665",
    },
    {
      kicker: "Sobre voc\u00ea",
      title: "Cada Detalhe Importa",
      body: "Tem gente que chega e muda a cor do ambiente sem nem perceber. Voc\u00ea tem exatamente esse brilho raro no sorriso e no jeito de ser \u2014 e este jardim inteiro foi montado s\u00f3 para celebrar isso.",
      sign: "Com admira\u00e7\u00e3o e afeto \u2665",
    },
    {
      kicker: "Do tamanho do meu carinho",
      title: "Um Jardim Feito em Pontinhos",
      body: "Flores de verdade s\u00e3o lindas, mas um dia secam. Essas aqui foram desenhadas p\u00e9tala por p\u00e9tala para continuarem abertas sempre que voc\u00ea quiser abrir esta p\u00e1gina e lembrar que \u00e9 muito querida.",
      sign: "Sempre por perto \u2665",
    },
    {
      kicker: "Segredo guardado",
      title: "O Melhor Motivo",
      body: "Se este pequeno buqu\u00ea conseguir arrancar nem que seja um sorriso discreto seu hoje, j\u00e1 valeu cada linha escrita aqui. Seu sorriso tem o poder de deixar qualquer dia cinza muito mais bonito.",
      sign: "S\u00f3 para te ver sorrir \u2665",
    },
    {
      kicker: "Para guardar no cora\u00e7\u00e3o",
      title: "Coisas Boas no Caminho",
      body: "Desejo que o seu caminho esteja sempre cercado de not\u00edcias boas, risadas sinceras, tardes calmas e sonhos se realizando um por um, do jeitinho mais bonito que voc\u00ea merece, Raquel.",
      sign: "Com muito carinho \u2665",
    },
    {
      kicker: "Sob esse c\u00e9u estrelado",
      title: "Luz que N\u00e3o se Apaga",
      body: "Cada estrelinha piscando ao fundo e cada cora\u00e7\u00e3o subindo na tela s\u00e3o um jeito simples de dizer o quanto voc\u00ea \u00e9 especial. Nunca duvide do seu valor e da sua luz.",
      sign: "Feito especialmente para voc\u00ea \u2665",
    },
    {
      kicker: "Cartinha especial",
      title: "Sempre que Bater Saudade",
      body: "Sempre que abrir esta cartinha, vai encontrar uma mensagem diferente esperando por voc\u00ea \u2014 igual ao meu carinho, que se renova em cada pequeno gesto e nunca perde o encanto.",
      sign: "Com todo amor \u2665",
    },
  ];

  // Rampa orgânica e luminosa para pétalas; folhas e embrulho usam caracteres sutis
  const ASCII_RAMP = " .,:;+*oO@";
  const RAMP_CODES = Array.from(ASCII_RAMP, (c) => c.charCodeAt(0));
  const CHAR_CODE_PIPE = "|".charCodeAt(0);
  const CHAR_CODE_DOT = ".".charCodeAt(0);
  const CHAR_CODE_COLON = ":".charCodeAt(0);
  const CHAR_CODE_SEMI = ";".charCodeAt(0);
  const CHAR_CODE_PLUS = "+".charCodeAt(0);
  const CHAR_CODE_STAR = "*".charCodeAt(0);
  const CHAR_CODE_TILDE = "~".charCodeAt(0);
  const CHAR_CODE_BULLET = "\u2022".charCodeAt(0);
  const CHAR_CODE_HEART = "\u2665".charCodeAt(0);
  const CHAR_CODE_FLOWER = "\u273f".charCodeAt(0);
  const CHAR_CODE_SPARK = "\u2726".charCodeAt(0);

  const CHAR_STR_CACHE = new Map();
  for (const ch of (ASCII_RAMP + "|/\\:;!o\u2022~\u2665\u00b7\u273f\u2726")) {
    CHAR_STR_CACHE.set(ch.charCodeAt(0), ch);
  }

  const FLOWER_TYPES = {
    sunflowerGold: {
      petalInner: [255, 174, 10],
      petalOuter: [255, 234, 64],
      petalEdge: [255, 254, 196],
      center: [186, 88, 18],
      centerHi: [255, 162, 48],
    },
    crimsonRose: {
      petalInner: [148, 8, 24],
      petalOuter: [238, 22, 48],
      petalEdge: [255, 146, 162],
      center: [104, 4, 18],
      centerHi: [255, 118, 134],
    },
    whiteRose: {
      petalInner: [196, 210, 236],
      petalOuter: [242, 248, 255],
      petalEdge: [255, 255, 255],
      center: [238, 206, 158],
      centerHi: [255, 250, 228],
    },
    orchidWhitePink: {
      petalInner: [222, 212, 240],
      petalOuter: [250, 246, 255],
      petalEdge: [255, 255, 255],
      center: [216, 20, 122],
      centerHi: [255, 214, 72],
    },
    orchidLilac: {
      petalInner: [148, 52, 220],
      petalOuter: [218, 134, 255],
      petalEdge: [252, 224, 255],
      center: [242, 34, 138],
      centerHi: [255, 224, 92],
    },
    orchidPhalPink: {
      petalInner: [216, 60, 140],
      petalOuter: [255, 148, 204],
      petalEdge: [255, 232, 246],
      center: [188, 10, 76],
      centerHi: [255, 218, 86],
    },
    magentaDaisy: {
      petalInner: [218, 36, 134],
      petalOuter: [255, 108, 198],
      petalEdge: [255, 224, 244],
      center: [255, 198, 28],
      centerHi: [255, 248, 152],
    },
    violetRose: {
      petalInner: [134, 64, 228],
      petalOuter: [198, 138, 255],
      petalEdge: [246, 228, 255],
      center: [255, 208, 64],
      centerHi: [255, 248, 178],
    },
    whiteDaisy: {
      petalInner: [214, 226, 248],
      petalOuter: [248, 252, 255],
      petalEdge: [255, 255, 255],
      center: [255, 178, 22],
      centerHi: [255, 244, 138],
    },
    coralBloom: {
      petalInner: [244, 84, 34],
      petalOuter: [255, 150, 82],
      petalEdge: [255, 228, 178],
      center: [255, 204, 72],
      centerHi: [255, 246, 178],
    },
    blushPink: {
      petalInner: [244, 92, 156],
      petalOuter: [255, 168, 214],
      petalEdge: [255, 240, 250],
      center: [255, 206, 58],
      centerHi: [255, 248, 168],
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
  // 2. Construtor do Buquê 3D — Flores Voltadas para Você + Base Fechada
  // =========================================================================
  class PointCloud {
    constructor(cap = 60000) {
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
    const cloud = new PointCloud(140000);
    const tmpC = [0, 0, 0];

    // --- A. Hastes Verdes na Base (y = -0.66 .. -0.48) ---
    const stemCount = 9;
    for (let s = 0; s < stemCount; s++) {
      const ang = (s / stemCount) * Math.PI * 2;
      const rad = s === 0 ? 0.0 : 0.024;
      const sx0 = Math.cos(ang) * rad;
      const sz0 = Math.sin(ang) * rad;
      for (let iy = 0; iy <= 18; iy++) {
        const t = iy / 18;
        const y = lerp(-0.66, -0.48, t);
        const flare = 0.86 + t * 0.32;
        const x = sx0 * flare;
        const z = sz0 * flare;
        const shadeG = 140 + t * 76;
        cloud.add(x, y, z, x, 0.2, z, 42, shadeG, 64, CHAR_CODE_PIPE, 0.22);
      }
    }

    // --- B. Cone de Embrulho Delicado Sob as Flores (r máx 0.27 < anel de flores 0.32!) ---
    const coneRings = 72;
    const coneSegs = 104;
    for (let ir = 0; ir <= coneRings; ir++) {
      const v = ir / coneRings;
      const y = lerp(-0.50, -0.07, v);
      const ruffleFlare = v > 0.88 ? Math.pow((v - 0.88) / 0.12, 1.4) * 0.024 : 0;
      const baseRadius = lerp(0.048, 0.242, Math.pow(v, 0.86)) + ruffleFlare;
      for (let is = 0; is < coneSegs; is++) {
        const theta = (is / coneSegs) * Math.PI * 2;
        const pleat = Math.sin(theta * 14 + v * 0.9) * 0.008 * (0.35 + v);
        const rimWave = Math.sin(theta * 9) * 0.010 * Math.pow(v, 3.2);
        const r = baseRadius + pleat;
        const x = Math.cos(theta) * r;
        const z = Math.sin(theta) * r;
        const py = y + rimWave;

        const stripe = 0.5 + 0.5 * Math.sin(theta * 7 + v * 2.4);
        const foldGlow = 0.5 + 0.5 * Math.cos(theta * 14);
        let cr, cg, cb;
        let charCode = CHAR_CODE_COLON;
        let bias = 0.18;
        if (v >= 0.21 && v <= 0.30) {
          // Fita de cetim rosa vivo na cintura do embrulho
          cr = 255; cg = 74; cb = 152;
          charCode = CHAR_CODE_STAR;
          bias = 0.30;
        } else if (v > 0.89) {
          cr = 255; cg = 236; cb = 246;
          charCode = is % 2 === 0 ? CHAR_CODE_TILDE : CHAR_CODE_PLUS;
          bias = 0.24;
        } else if (stripe > 0.48) {
          cr = lerp(238, 255, foldGlow);
          cg = lerp(206, 238, foldGlow);
          cb = lerp(224, 248, foldGlow);
          charCode = foldGlow > 0.48 ? CHAR_CODE_PLUS : CHAR_CODE_COLON;
        } else {
          cr = lerp(226, 252, foldGlow);
          cg = lerp(152, 198, foldGlow);
          cb = lerp(186, 224, foldGlow);
          charCode = foldGlow > 0.52 ? CHAR_CODE_SEMI : CHAR_CODE_COLON;
        }

        cloud.add(x, py, z, Math.cos(theta), 0.22, Math.sin(theta), cr, cg, cb, charCode, bias);
      }
    }

    // --- B2. Laço de Cetim 3D Bem Visível na Frente (+Z) ---
    const bowV = 0.255;
    const bowY = lerp(-0.50, -0.07, bowV);
    const coneRAtBow = lerp(0.048, 0.242, Math.pow(bowV, 0.86));
    const bowZ = coneRAtBow + 0.042;

    for (let ia = -3; ia <= 3; ia++) {
      for (let ib = -2; ib <= 2; ib++) {
        cloud.add(ia * 0.008, bowY + ib * 0.008, bowZ + 0.016, 0, 0.2, 1, 255, 168, 210, CHAR_CODE_BULLET, 0.34);
      }
    }
    for (const side of [-1, 1]) {
      for (let iu = 0; iu <= 30; iu++) {
        const t = (iu / 30) * Math.PI * 2;
        const lx = side * (0.034 + Math.sin(t * 0.5) * 0.106);
        const ly = bowY + Math.sin(t) * 0.046;
        const lz = bowZ + Math.cos(t * 0.5) * 0.016;
        for (let w = -1; w <= 1; w++) {
          cloud.add(lx, ly + w * 0.008, lz, side * 0.25, w * 0.25, 0.95, 255, 92 + Math.abs(w) * 32, 158, CHAR_CODE_STAR, 0.30);
        }
      }
      for (let id = 0; id <= 18; id++) {
        const u = id / 18;
        const tx = side * (0.020 + u * 0.086);
        const ty = bowY - u * 0.155;
        const tz = bowZ + 0.012 - u * 0.020 + Math.sin(u * Math.PI) * 0.014;
        cloud.add(tx, ty, tz, side * 0.15, 0.1, 0.98, 255, 86, 150, CHAR_CODE_STAR, 0.28);
      }
    }

    // --- C. Colar de Folhas Verdes Delicadas Saindo Sob a Borda das Flores ---
    const leafCount = 14;
    for (let l = 0; l < leafCount; l++) {
      const theta = (l / leafCount) * Math.PI * 2 + 0.22;
      const startY = -0.09;
      const startR = 0.23;
      const len = 0.205;
      const wid = 0.050;

      const [ax, ay, az] = normalize(Math.cos(theta) * 0.96, -0.22, Math.sin(theta) * 0.96);
      let [bx, by, bz] = cross(ax, ay, az, 0, 1, 0);
      if (Math.hypot(bx, by, bz) < 0.08) [bx, by, bz] = [1, 0, 0];
      [bx, by, bz] = normalize(bx, by, bz);
      const [cx, cy, cz] = cross(bx, by, bz, ax, ay, az);

      const ox = Math.cos(theta) * startR;
      const oz = Math.sin(theta) * startR;

      for (let iu = 0; iu <= 11; iu++) {
        const u = iu / 11;
        const profile = Math.sin(u * Math.PI) * (1 - 0.18 * u);
        for (let iv = -3; iv <= 3; iv++) {
          const v = iv / 3;
          const lat = v * wid * profile;
          const fold = Math.abs(v) * 0.010 * profile;
          const px = ox + ax * len * u + bx * lat + cx * fold;
          const py = startY + ay * len * u + by * lat + cy * fold;
          const pz = oz + az * len * u + bz * lat + cz * fold;

          const greenBoost = 0.35 + 0.55 * u + (1 - Math.abs(v)) * 0.20;
          const r = 24 + greenBoost * 36;
          const g = 104 + greenBoost * 108;
          const b = 42 + greenBoost * 46;
          const leafChar = Math.abs(v) < 0.45 ? CHAR_CODE_SEMI : CHAR_CODE_COLON;
          cloud.add(px, py, pz, cx, cy + 0.6, cz, r, g, b, leafChar, -0.02);
        }
      }
    }

    // Almofada verde escura bem recolhida ao centro interno para zero vazamentos
    for (let ir = 0; ir <= 10; ir++) {
      const rf = ir / 10;
      const pts = ir === 0 ? 1 : ir * 7;
      const rad = rf * 0.20;
      for (let ip = 0; ip < pts; ip++) {
        const a = (ip / pts) * Math.PI * 2;
        const px = Math.cos(a) * rad;
        const pz = Math.sin(a) * rad;
        const py = -0.09 + Math.sqrt(Math.max(0, 1 - rf * rf)) * 0.12;
        cloud.add(px, py, pz, 0, 1, 0, 12, 48, 22, CHAR_CODE_COLON, -0.34);
      }
    }

    // --- D. Flores 3D Cheias (Margaridas Duplas, Flores de 5 Pétalas e Rosas) ---
    let activeFlowerGroup = 0;

    function buildFlowerBasis(ax, ay, az) {
      let [bx, by, bz] = cross(ax, ay, az, 0, 1, 0);
      if (Math.hypot(bx, by, bz) < 0.08) [bx, by, bz] = [1, 0, 0];
      [bx, by, bz] = normalize(bx, by, bz);
      const [ux, uy, uz] = cross(bx, by, bz, ax, ay, az);
      return [bx, by, bz, ux, uy, uz];
    }

    function addFlowerCenter(cx, cy, cz, ax, ay, az, bx, by, bz, ux, uy, uz, centerR, pal) {
      for (let ir = 0; ir <= 5; ir++) {
        const rf = ir / 5;
        const ringPts = ir === 0 ? 1 : ir * 8;
        for (let ip = 0; ip < ringPts; ip++) {
          const a = (ip / ringPts) * Math.PI * 2;
          const cr = rf * centerR;
          const domeLift = Math.sqrt(Math.max(0, 1 - rf * rf)) * centerR * 0.74;
          const px = cx + (bx * Math.cos(a) + ux * Math.sin(a)) * cr + ax * domeLift;
          const py = cy + (by * Math.cos(a) + uy * Math.sin(a)) * cr + ay * domeLift;
          const pz = cz + (bz * Math.cos(a) + uz * Math.sin(a)) * cr + az * domeLift;
          mix3(pal.center, pal.centerHi, 1 - rf * 0.42, tmpC);
          const cc = ir >= 4 ? CHAR_CODE_STAR : CHAR_CODE_BULLET;
          cloud.add(px, py, pz, ax, ay, az, tmpC[0], tmpC[1], tmpC[2], cc, 0.26, activeFlowerGroup);
        }
      }
    }

    function addDaisyFlower(cx, cy, cz, ax, ay, az, radius, petalCount, pal) {
      const [bx, by, bz, ux, uy, uz] = buildFlowerBasis(ax, ay, az);
      const centerR = radius * 0.27;
      addFlowerCenter(cx, cy, cz, ax, ay, az, bx, by, bz, ux, uy, uz, centerR, pal);

      // Camada dupla: camada traseira intercalada fecha vãos; camada frontal brilha com bordas recortadas
      for (const layer of [0, 1]) {
        const isFront = layer === 1;
        const phase = isFront ? 0 : Math.PI / petalCount;
        const layerZLift = isFront ? 0.045 * radius : -0.015 * radius;
        const reach = isFront ? 0.80 : 0.76;
        const baseWidthMul = isFront ? 0.165 : 0.185;

        for (let p = 0; p < petalCount; p++) {
          const ang = (p / petalCount) * Math.PI * 2 + phase;
          const dirX = bx * Math.cos(ang) + ux * Math.sin(ang);
          const dirY = by * Math.cos(ang) + uy * Math.sin(ang);
          const dirZ = bz * Math.cos(ang) + uz * Math.sin(ang);
          const latX = -bx * Math.sin(ang) + ux * Math.cos(ang);
          const latY = -by * Math.sin(ang) + uy * Math.cos(ang);
          const latZ = -bz * Math.sin(ang) + uz * Math.cos(ang);

          for (let iu = 0; iu <= 14; iu++) {
            const u = iu / 14;
            const rDist = centerR * 0.90 + u * radius * reach;
            const cup = Math.sin(u * Math.PI * 0.84) * 0.16 * radius + layerZLift;
            const arch = Math.pow(Math.sin(Math.min(1, u * 1.03) * Math.PI), 0.68);
            const pW = radius * baseWidthMul * arch * (0.48 + 0.58 * u);

            for (let iv = -4; iv <= 4; iv++) {
              const v = iv / 4;
              const cupEdge = Math.abs(v) * 0.036 * radius;
              const px = cx + dirX * rDist + ax * (cup + cupEdge) + latX * v * pW;
              const py = cy + dirY * rDist + ay * (cup + cupEdge) + latY * v * pW;
              const pz = cz + dirZ * rDist + az * (cup + cupEdge) + latZ * v * pW;
              const nx = ax * 0.78 + dirX * (0.28 + u * 0.18) + latX * v * 0.25;
              const ny = ay * 0.78 + dirY * (0.28 + u * 0.18) + latY * v * 0.25;
              const nz = az * 0.78 + dirZ * (0.28 + u * 0.18) + latZ * v * 0.25;

              if (!isFront) {
                mix3(pal.petalInner, pal.petalOuter, u * 0.75, tmpC);
                cloud.add(px, py, pz, nx, ny, nz, tmpC[0], tmpC[1], tmpC[2], 0, -0.06 + u * 0.14, activeFlowerGroup);
              } else {
                if (u < 0.38) mix3(pal.petalInner, pal.petalOuter, u / 0.38, tmpC);
                else mix3(pal.petalOuter, pal.petalEdge, (u - 0.38) / 0.62, tmpC);
                const edgeRim = (u > 0.76 || Math.abs(v) > 0.75) ? 0.18 : 0.0;
                const groove = u < 0.20 ? -0.10 : 0.0;
                cloud.add(px, py, pz, nx, ny, nz, tmpC[0], tmpC[1], tmpC[2], 0, 0.08 + u * 0.12 + edgeRim + groove, activeFlowerGroup);
              }
            }
          }
        }
      }
    }

    function addBlossomFlower(cx, cy, cz, ax, ay, az, radius, petalCount, pal) {
      const [bx, by, bz, ux, uy, uz] = buildFlowerBasis(ax, ay, az);
      const centerR = radius * 0.24;
      addFlowerCenter(cx, cy, cz, ax, ay, az, bx, by, bz, ux, uy, uz, centerR, pal);

      // 5 ou 6 pétalas largas em taça (estilo peônia / cerejeira) cobrindo 100% do disco
      for (let p = 0; p < petalCount; p++) {
        const ang = (p / petalCount) * Math.PI * 2;
        const stepLift = (p % 2) * 0.032 * radius;
        const dirX = bx * Math.cos(ang) + ux * Math.sin(ang);
        const dirY = by * Math.cos(ang) + uy * Math.sin(ang);
        const dirZ = bz * Math.cos(ang) + uz * Math.sin(ang);
        const latX = -bx * Math.sin(ang) + ux * Math.cos(ang);
        const latY = -by * Math.sin(ang) + uy * Math.cos(ang);
        const latZ = -bz * Math.sin(ang) + uz * Math.cos(ang);

        for (let iu = 0; iu <= 15; iu++) {
          const u = iu / 15;
          const rDist = centerR * 0.85 + u * radius * 0.78;
          const bowl = (Math.sin(u * Math.PI * 0.82) * 0.22) * radius + stepLift;
          const round = Math.pow(Math.sin(Math.min(1, u * 0.98) * Math.PI), 0.62);
          const pW = radius * 0.33 * round * (0.46 + 0.58 * u);

          for (let iv = -5; iv <= 5; iv++) {
            const v = iv / 5;
            const cupEdge = (v * v) * 0.065 * radius;
            const px = cx + dirX * rDist + ax * (bowl + cupEdge) + latX * v * pW;
            const py = cy + dirY * rDist + ay * (bowl + cupEdge) + latY * v * pW;
            const pz = cz + dirZ * rDist + az * (bowl + cupEdge) + latZ * v * pW;
            const nx = ax * 0.75 + dirX * (0.30 + u * 0.16) + latX * v * 0.28;
            const ny = ay * 0.75 + dirY * (0.30 + u * 0.16) + latY * v * 0.28;
            const nz = az * 0.75 + dirZ * (0.30 + u * 0.16) + latZ * v * 0.28;

            if (u < 0.40) mix3(pal.petalInner, pal.petalOuter, u / 0.40, tmpC);
            else mix3(pal.petalOuter, pal.petalEdge, (u - 0.40) / 0.60, tmpC);

            const edgeRim = (u > 0.78 || Math.abs(v) > 0.80) ? 0.18 : 0.0;
            const petalBias = 0.04 + u * 0.18 + edgeRim;
            cloud.add(px, py, pz, nx, ny, nz, tmpC[0], tmpC[1], tmpC[2], 0, petalBias, activeFlowerGroup);
          }
        }
      }
    }

    function addRoseFlower(cx, cy, cz, ax, ay, az, radius, pal) {
      const [bx, by, bz, ux, uy, uz] = buildFlowerBasis(ax, ay, az);

      // Botão central aveludado e denso
      for (let ir = 0; ir <= 4; ir++) {
        const rf = ir / 4;
        const ringPts = ir === 0 ? 1 : ir * 7;
        for (let ip = 0; ip < ringPts; ip++) {
          const a = (ip / ringPts) * Math.PI * 2;
          const cr = rf * radius * 0.22;
          const px = cx + (bx * Math.cos(a) + ux * Math.sin(a)) * cr + ax * radius * 0.26;
          const py = cy + (by * Math.cos(a) + uy * Math.sin(a)) * cr + ay * radius * 0.26;
          const pz = cz + (bz * Math.cos(a) + uz * Math.sin(a)) * cr + az * radius * 0.26;
          mix3(pal.center, pal.centerHi, 1 - rf * 0.45, tmpC);
          cloud.add(px, py, pz, ax, ay, az, tmpC[0], tmpC[1], tmpC[2], CHAR_CODE_BULLET, 0.18, activeFlowerGroup);
        }
      }

      // 3 camadas espiraladas densas com sombra na base e brilho na borda curva superior
      const layers = 3;
      for (let lay = 0; lay < layers; lay++) {
        const lf = lay / (layers - 1);
        const petalsInLayer = 4 + lay * 2;
        const layerR = radius * lerp(0.22, 0.74, lf);
        for (let p = 0; p < petalsInLayer; p++) {
          const ang = (p / petalsInLayer) * Math.PI * 2 + lay * 0.85;
          const dirX = bx * Math.cos(ang) + ux * Math.sin(ang);
          const dirY = by * Math.cos(ang) + uy * Math.sin(ang);
          const dirZ = bz * Math.cos(ang) + uz * Math.sin(ang);
          const latX = -bx * Math.sin(ang) + ux * Math.cos(ang);
          const latY = -by * Math.sin(ang) + uy * Math.cos(ang);
          const latZ = -bz * Math.sin(ang) + uz * Math.cos(ang);

          for (let iu = 0; iu <= 8; iu++) {
            const u = iu / 8;
            const span = (u - 0.5) * radius * lerp(0.36, 0.56, lf);
            const arcCurve = Math.cos((u - 0.5) * Math.PI) * radius * 0.06;
            for (let iv = 0; iv <= 6; iv++) {
              const v = iv / 6;
              const r = layerR + v * radius * 0.23 + arcCurve;
              const h = (1 - v) * radius * 0.22 + Math.sin(v * Math.PI * 0.85) * radius * 0.16;
              const px = cx + dirX * r + latX * span + ax * h;
              const py = cy + dirY * r + latY * span + ay * h;
              const pz = cz + dirZ * r + latZ * span + az * h;
              const nx = dirX * (0.45 + v * 0.35) + ax * 0.72;
              const ny = dirY * (0.45 + v * 0.35) + ay * 0.72;
              const nz = dirZ * (0.45 + v * 0.35) + az * 0.72;

              if (v < 0.35) mix3(pal.petalInner, pal.petalOuter, v / 0.35, tmpC);
              else mix3(pal.petalOuter, pal.petalEdge, (v - 0.35) / 0.65, tmpC);

              const petalBias = lerp(-0.14, 0.26, v);
              cloud.add(px, py, pz, nx, ny, nz, tmpC[0], tmpC[1], tmpC[2], 0, petalBias, activeFlowerGroup);
            }
          }
        }
      }
    }

    function addOrchidFlower(cx, cy, cz, ax, ay, az, radius, pal) {
      const [bx, by, bz, ux, uy, uz] = buildFlowerBasis(ax, ay, az);

      // 3 sépalas (1 dorsal + 2 laterais inferiores) + 2 pétalas laterais largas tipo borboleta
      const orchidParts = [
        { ang: Math.PI * 0.50, reach: 0.96, wid: 0.20, lift: 0.02, isPetal: false },
        { ang: -Math.PI * 0.18, reach: 0.92, wid: 0.19, lift: 0.01, isPetal: false },
        { ang: -Math.PI * 0.82, reach: 0.92, wid: 0.19, lift: 0.01, isPetal: false },
        { ang: Math.PI * 0.14, reach: 0.92, wid: 0.31, lift: 0.08, isPetal: true },
        { ang: Math.PI * 0.86, reach: 0.92, wid: 0.31, lift: 0.08, isPetal: true },
      ];

      for (const part of orchidParts) {
        const dirX = bx * Math.cos(part.ang) + ux * Math.sin(part.ang);
        const dirY = by * Math.cos(part.ang) + uy * Math.sin(part.ang);
        const dirZ = bz * Math.cos(part.ang) + uz * Math.sin(part.ang);
        const latX = -bx * Math.sin(part.ang) + ux * Math.cos(part.ang);
        const latY = -by * Math.sin(part.ang) + uy * Math.cos(part.ang);
        const latZ = -bz * Math.sin(part.ang) + uz * Math.cos(part.ang);

        const uSteps = radius > 0.13 ? 13 : 10;
        const vHalf = radius > 0.13 ? 4 : 3;
        for (let iu = 0; iu <= uSteps; iu++) {
          const u = iu / uSteps;
          const rDist = radius * (0.14 + u * part.reach * 0.82);
          const wave = (Math.sin(u * Math.PI * 0.88) * 0.14 + part.lift) * radius;
          const shape = Math.pow(Math.sin(Math.min(1, u * 1.02) * Math.PI), part.isPetal ? 0.58 : 0.78);
          const pW = radius * part.wid * shape * (part.isPetal ? (0.48 + 0.56 * u) : 1.0);

          for (let iv = -vHalf; iv <= vHalf; iv++) {
            const v = iv / vHalf;
            const cupEdge = (v * v) * 0.04 * radius;
            const px = cx + dirX * rDist + ax * (wave + cupEdge) + latX * v * pW;
            const py = cy + dirY * rDist + ay * (wave + cupEdge) + latY * v * pW;
            const pz = cz + dirZ * rDist + az * (wave + cupEdge) + latZ * v * pW;
            const nx = ax * 0.80 + dirX * 0.28 + latX * v * 0.24;
            const ny = ay * 0.80 + dirY * 0.28 + latY * v * 0.24;
            const nz = az * 0.80 + dirZ * 0.28 + latZ * v * 0.24;

            if (u < 0.35) mix3(pal.petalInner, pal.petalOuter, u / 0.35, tmpC);
            else mix3(pal.petalOuter, pal.petalEdge, (u - 0.35) / 0.65, tmpC);

            const edgeRim = (u > 0.78 || Math.abs(v) > 0.78) ? 0.18 : 0.0;
            const bias = 0.06 + u * 0.16 + edgeRim;
            cloud.add(px, py, pz, nx, ny, nz, tmpC[0], tmpC[1], tmpC[2], 0, bias, activeFlowerGroup);
          }
        }
      }

      // Labelo exótico (lábio inferior saliente da orquídea) + pontinho dourado no miolo
      const lipDirX = -ux;
      const lipDirY = -uy;
      const lipDirZ = -uz;
      for (let iu = 0; iu <= 6; iu++) {
        const u = iu / 6;
        const rDist = u * radius * 0.36;
        const lipLift = (0.14 + Math.sin(u * Math.PI) * 0.12) * radius;
        const lipW = radius * 0.17 * (0.65 + Math.sin(u * Math.PI) * 0.65);
        for (let iv = -2; iv <= 2; iv++) {
          const v = iv / 2;
          const px = cx + lipDirX * rDist + ax * lipLift + bx * v * lipW;
          const py = cy + lipDirY * rDist + ay * lipLift + by * v * lipW;
          const pz = cz + lipDirZ * rDist + az * lipLift + bz * v * lipW;
          mix3(pal.center, pal.centerHi, u * 0.45, tmpC);
          const cc = (iu <= 2 && Math.abs(iv) <= 1) ? CHAR_CODE_BULLET : CHAR_CODE_STAR;
          const rgbMix = (iu <= 1 && iv === 0) ? pal.centerHi : tmpC;
          cloud.add(px, py, pz, ax, ay, az, rgbMix[0], rgbMix[1], rgbMix[2], cc, 0.26, activeFlowerGroup);
        }
      }
    }

    // Domo denso com Rosas Vermelhas, Rosas Brancas e Orquídeas preenchendo cada vão
    const flowerLayout = [
      // Anel 1: 7 flores principais na saia inferior derramando além da borda do cone
      { kind: "rose",   pal: "crimsonRose",     theta: (Math.PI * 2 * 0) / 7 + 0.38, y: 0.015, r: 0.325, size: 0.160, tiltY: 0.25 },
      { kind: "daisy",  pal: "sunflowerGold",   theta: (Math.PI * 2 * 1) / 7 + 0.38, y: 0.015, r: 0.325, size: 0.158, petals: 8, tiltY: 0.25 },
      { kind: "rose",   pal: "whiteRose",       theta: (Math.PI * 2 * 2) / 7 + 0.38, y: 0.015, r: 0.325, size: 0.160, tiltY: 0.25 },
      { kind: "orchid", pal: "orchidLilac",     theta: (Math.PI * 2 * 3) / 7 + 0.38, y: 0.015, r: 0.325, size: 0.160, tiltY: 0.25 },
      { kind: "rose",   pal: "crimsonRose",     theta: (Math.PI * 2 * 4) / 7 + 0.38, y: 0.015, r: 0.325, size: 0.160, tiltY: 0.25 },
      { kind: "orchid", pal: "orchidWhitePink", theta: (Math.PI * 2 * 5) / 7 + 0.38, y: 0.015, r: 0.325, size: 0.160, tiltY: 0.25 },
      { kind: "rose",   pal: "whiteRose",       theta: (Math.PI * 2 * 6) / 7 + 0.38, y: 0.015, r: 0.325, size: 0.160, tiltY: 0.25 },

      // Preenchimento inferior (cobre toda a borda entre Anel 1 e o cone de embrulho)
      { kind: "orchid", pal: "orchidWhitePink", theta: (Math.PI * 2 * 0.5) / 7 + 0.38, y: -0.052, r: 0.295, size: 0.118, tiltY: 0.16 },
      { kind: "rose",   pal: "crimsonRose",     theta: (Math.PI * 2 * 1.5) / 7 + 0.38, y: -0.052, r: 0.295, size: 0.118, tiltY: 0.16 },
      { kind: "orchid", pal: "orchidPhalPink",  theta: (Math.PI * 2 * 2.5) / 7 + 0.38, y: -0.052, r: 0.295, size: 0.118, tiltY: 0.16 },
      { kind: "rose",   pal: "whiteRose",       theta: (Math.PI * 2 * 3.5) / 7 + 0.38, y: -0.052, r: 0.295, size: 0.118, tiltY: 0.16 },
      { kind: "rose",   pal: "crimsonRose",     theta: (Math.PI * 2 * 4.5) / 7 + 0.38, y: -0.052, r: 0.295, size: 0.118, tiltY: 0.16 },
      { kind: "rose",   pal: "whiteRose",       theta: (Math.PI * 2 * 5.5) / 7 + 0.38, y: -0.052, r: 0.295, size: 0.118, tiltY: 0.16 },
      { kind: "orchid", pal: "orchidLilac",     theta: (Math.PI * 2 * 6.5) / 7 + 0.38, y: -0.052, r: 0.295, size: 0.118, tiltY: 0.16 },

      // Preenchimento intermediário (tapa os triângulos vazios entre Anel 1 e Anel 2)
      { kind: "rose",   pal: "whiteRose",       theta: (Math.PI * 2 * 0) / 6 + 0.15, y: 0.125, r: 0.268, size: 0.118, tiltY: 0.42 },
      { kind: "orchid", pal: "orchidPhalPink",  theta: (Math.PI * 2 * 1) / 6 + 0.15, y: 0.125, r: 0.268, size: 0.118, tiltY: 0.42 },
      { kind: "rose",   pal: "crimsonRose",     theta: (Math.PI * 2 * 2) / 6 + 0.15, y: 0.125, r: 0.268, size: 0.118, tiltY: 0.42 },
      { kind: "orchid", pal: "orchidWhitePink", theta: (Math.PI * 2 * 3) / 6 + 0.15, y: 0.125, r: 0.268, size: 0.118, tiltY: 0.42 },
      { kind: "rose",   pal: "whiteRose",       theta: (Math.PI * 2 * 4) / 6 + 0.15, y: 0.125, r: 0.268, size: 0.118, tiltY: 0.42 },
      { kind: "orchid", pal: "orchidLilac",     theta: (Math.PI * 2 * 5) / 6 + 0.15, y: 0.125, r: 0.268, size: 0.118, tiltY: 0.42 },

      // Anel 2: 5 flores médias preenchendo o ombro em domo redondo suave
      { kind: "orchid", pal: "orchidWhitePink", theta: (Math.PI * 2 * 0) / 5 + 0.85, y: 0.205, r: 0.205, size: 0.150, tiltY: 0.56 },
      { kind: "rose",   pal: "crimsonRose",     theta: (Math.PI * 2 * 1) / 5 + 0.85, y: 0.205, r: 0.205, size: 0.150, tiltY: 0.56 },
      { kind: "rose",   pal: "whiteRose",       theta: (Math.PI * 2 * 2) / 5 + 0.85, y: 0.205, r: 0.205, size: 0.150, tiltY: 0.56 },
      { kind: "daisy",  pal: "sunflowerGold",   theta: (Math.PI * 2 * 3) / 5 + 0.85, y: 0.205, r: 0.205, size: 0.148, petals: 8, tiltY: 0.56 },
      { kind: "orchid", pal: "orchidLilac",     theta: (Math.PI * 2 * 4) / 5 + 0.85, y: 0.205, r: 0.205, size: 0.150, tiltY: 0.56 },

      // Preenchimento superior entre Anel 2 e a rosa do topo
      { kind: "rose",   pal: "whiteRose",       theta: 0.45, y: 0.285, r: 0.122, size: 0.108, tiltY: 0.78 },
      { kind: "orchid", pal: "orchidPhalPink",  theta: 2.54, y: 0.285, r: 0.122, size: 0.108, tiltY: 0.78 },
      { kind: "rose",   pal: "crimsonRose",     theta: 4.63, y: 0.285, r: 0.122, size: 0.108, tiltY: 0.78 },

      // Rosa vermelha protagonista coroando o topo
      { kind: "rose",   pal: "crimsonRose",     theta: 0.00, y: 0.33, r: 0.00, size: 0.162, tiltY: 1.0, crownForward: true },
    ];

    for (let flowerIndex = 0; flowerIndex < flowerLayout.length; flowerIndex++) {
      const f = flowerLayout[flowerIndex];
      activeFlowerGroup = flowerIndex + 1;
      const cx = Math.cos(f.theta) * f.r;
      const cz = Math.sin(f.theta) * f.r;
      const cy = f.y;
      cloud.flowerCenters[activeFlowerGroup] = [cx, cy, cz];
      const [ax, ay, az] = f.r === 0
        ? normalize(0, 0.90, f.crownForward ? 0.44 : 0)
        : normalize(cx * 1.15, f.tiltY, cz * 1.15);
      const pal = FLOWER_TYPES[f.pal];
      if (f.kind === "daisy") {
        addDaisyFlower(cx, cy, cz, ax, ay, az, f.size, f.petals || 8, pal);
      } else if (f.kind === "blossom") {
        addBlossomFlower(cx, cy, cz, ax, ay, az, f.size, f.petals || 5, pal);
      } else if (f.kind === "orchid") {
        addOrchidFlower(cx, cy, cz, ax, ay, az, f.size, pal);
      } else {
        addRoseFlower(cx, cy, cz, ax, ay, az, f.size, pal);
      }
    }

    // Mosquitinho delicado em pequenos buquês entre as flores
    for (let sp = 0; sp < 14; sp++) {
      const theta = (sp / 14) * Math.PI * 2 + 0.10;
      const r = sp % 2 === 0 ? 0.295 : 0.165;
      const py = sp % 2 === 0 ? 0.09 : 0.26;
      const cx = Math.cos(theta) * r;
      const cz = Math.sin(theta) * r;
      const tint = sp % 3;
      const fg = tint === 0 ? 252 : tint === 1 ? 214 : 244;
      const fb = tint === 0 ? 255 : tint === 1 ? 236 : 196;
      cloud.add(cx, py, cz, cx, 1, cz, 255, fg, fb, CHAR_CODE_FLOWER, 0.28);
      cloud.add(cx * 1.06, py + 0.015, cz * 1.06, cx, 1, cz, 255, fg, fb, CHAR_CODE_DOT, 0.24);
    }

    return cloud;
  }

  const BOUQUET = buildBouquetModel();

  // =========================================================================
  // 3. Atmosfera: Estrelas, Corações Flutuantes e Explosão Interativa
  // =========================================================================
  const STAR_CHARS = [CHAR_CODE_DOT, CHAR_CODE_STAR, CHAR_CODE_PLUS, "\u00b7".charCodeAt(0)];
  const STAR_COLORS = [
    [255, 255, 255],
    [255, 218, 128],
    [255, 146, 196],
    [176, 224, 255],
    [224, 186, 255],
  ];

  function createAtmosphere() {
    const stars = [];
    for (let i = 0; i < 115; i++) {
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
    for (let i = 0; i < 16; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      hearts.push({
        baseX: 0.5 + side * (0.24 + seededRand(i * 5.7) * 0.22),
        yOffset: seededRand(i * 9.3),
        speed: 0.022 + seededRand(i * 15.1) * 0.022,
        swayPhase: seededRand(i * 21.7) * Math.PI * 2,
        r: 255,
        g: 82 + Math.floor(seededRand(i * 27.1) * 70),
        b: 146 + Math.floor(seededRand(i * 31.3) * 50),
      });
    }
    return { stars, hearts };
  }

  const ATMOS = createAtmosphere();
  const burstParticles = [];
  const BURST_CHARS = [CHAR_CODE_HEART, CHAR_CODE_FLOWER, CHAR_CODE_SPARK];

  function triggerHeartBurst(count = 34) {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 0.08 + Math.random() * 0.24;
      const palettePick = i % 3;
      burstParticles.push({
        x: 0.5 + (Math.random() - 0.5) * 0.14,
        y: 0.44 + (Math.random() - 0.5) * 0.12,
        vx: Math.cos(angle) * speed * 0.8,
        vy: -0.14 - Math.random() * 0.22 + Math.sin(angle) * speed * 0.35,
        life: 0,
        maxLife: 1.9 + Math.random() * 1.1,
        charCode: BURST_CHARS[i % BURST_CHARS.length],
        r: 255,
        g: palettePick === 0 ? 78 : palettePick === 1 ? 158 : 228,
        b: palettePick === 0 ? 136 : palettePick === 1 ? 204 : 170,
      });
    }
  }

  // =========================================================================
  // 4. Rasterizador Z-Buffer Monoespaçado + Fundo Degradê & Bokeh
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
      const mobileLayout = width <= 640;
      const targetCellH = mobileLayout
        ? clamp(Math.round(width / 72), 5, 7)
        : clamp(Math.round(height / 118), 6, 9);
      this.cellH = targetCellH;
      this.fontSize = Math.round(targetCellH * 1.16);
      this.cellW = Math.max(3.6, targetCellH * 0.60);

      this.cols = Math.max(48, Math.floor(width / this.cellW));
      this.rows = Math.max(36, Math.floor(height / this.cellH));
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

    render(ctx, width, height, timeSec) {
      const cx = width * 0.5;
      const cy = height * (width <= 640 ? 0.44 : 0.46);
      const pulse = 0.88 + 0.12 * Math.sin(timeSec * 1.4);
      const maxR = Math.max(width, height) * 0.72;

      const bgGrad = ctx.createRadialGradient(cx, cy, 10, cx, cy, maxR);
      bgGrad.addColorStop(0, `rgba(62, 14, 48, ${0.95 * pulse})`);
      bgGrad.addColorStop(0.36, "rgba(22, 5, 24, 0.96)");
      bgGrad.addColorStop(0.72, "#09020b");
      bgGrad.addColorStop(1, "#030105");
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      const haloR = Math.min(width, height) * 0.44 * pulse;
      const auraGrad = ctx.createRadialGradient(cx, cy - haloR * 0.08, 8, cx, cy, haloR);
      auraGrad.addColorStop(0, "rgba(255, 95, 158, 0.24)");
      auraGrad.addColorStop(0.55, "rgba(180, 42, 128, 0.08)");
      auraGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = auraGrad;
      ctx.fillRect(0, 0, width, height);

      ctx.font = `500 ${this.fontSize}px "JetBrains Mono", ui-monospace, "Cascadia Code", Consolas, monospace`;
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
  // 5. Caixinha de Música Suave (Web Audio API)
  // =========================================================================
  let audioCtx = null;
  let musicTimer = null;
  let musicPlaying = false;
  let noteStep = 0;

  const MUSIC_NOTES = [
    587.33, 739.99, 880.0, 1174.66, 987.77, 880.0, 739.99, 659.25,
    493.88, 659.25, 783.99, 987.77, 880.0, 739.99, 659.25, 587.33,
  ];

  function playMusicNote(freq) {
    if (!audioCtx) return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.045, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.95);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 1.0);
  }

  function toggleMusic(btn) {
    if (!audioCtx) {
      const AudioCtor = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtor) return;
      audioCtx = new AudioCtor();
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume();
    }

    if (musicPlaying) {
      clearInterval(musicTimer);
      musicTimer = null;
      musicPlaying = false;
      btn.classList.remove("active");
      btn.textContent = "\u266a M\u00fasica";
    } else {
      musicPlaying = true;
      btn.classList.add("active");
      btn.textContent = "\u275a\u275a M\u00fasica";
      playMusicNote(MUSIC_NOTES[noteStep % MUSIC_NOTES.length]);
      noteStep++;
      musicTimer = setInterval(() => {
        playMusicNote(MUSIC_NOTES[noteStep % MUSIC_NOTES.length]);
        noteStep++;
      }, 520);
    }
  }

  // =========================================================================
  // 6. Estado da Câmera, Controles, Cartinha e Loop de Animação
  // =========================================================================
  const canvas = document.getElementById("bouquetCanvas");
  const ctx = canvas.getContext("2d", { alpha: false });
  const msgBox = document.getElementById("msgBox");
  const msgDots = document.getElementById("msgDots");
  const prevMsgBtn = document.getElementById("prevMsgBtn");
  const nextMsgBtn = document.getElementById("nextMsgBtn");
  const pauseBtn = document.getElementById("pauseBtn");
  const slowerBtn = document.getElementById("slowerBtn");
  const fasterBtn = document.getElementById("fasterBtn");
  const invertBtn = document.getElementById("invertBtn");
  const zoomOutBtn = document.getElementById("zoomOutBtn");
  const zoomInBtn = document.getElementById("zoomInBtn");
  const burstBtn = document.getElementById("burstBtn");
  const letterBtn = document.getElementById("letterBtn");
  const musicBtn = document.getElementById("musicBtn");
  const letterModal = document.getElementById("letterModal");
  const letterKicker = document.getElementById("letterKicker");
  const letterTitle = document.getElementById("letterTitle");
  const letterBody = document.getElementById("letterBody");
  const letterSign = document.getElementById("letterSign");
  const letterCounter = document.getElementById("letterCounter");
  const prevLetterBtn = document.getElementById("prevLetterBtn");
  const nextLetterBtn = document.getElementById("nextLetterBtn");
  const closeLetterBtn = document.getElementById("closeLetterBtn");
  const letterHeartsBtn = document.getElementById("letterHeartsBtn");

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
    angleY: 0.0,
    pitchX: 0.34,
    spinSpeed: 0.18,
    spinDir: 1,
    paused: false,
    zoom: 1.0,
    msgIndex: 0,
    lastMsgAutoTime: performance.now(),
  };

  const dotButtons = MENSAJES.map((_, idx) => {
    const dot = document.createElement("span");
    dot.className = "msg-dot" + (idx === 0 ? " active" : "");
    dot.addEventListener("click", () => {
      state.lastMsgAutoTime = performance.now();
      showMessage(idx);
    });
    msgDots.appendChild(dot);
    return dot;
  });

  let msgFadeTimer = null;
  function showMessage(idx) {
    state.msgIndex = ((idx % MENSAJES.length) + MENSAJES.length) % MENSAJES.length;
    dotButtons.forEach((d, i) => d.classList.toggle("active", i === state.msgIndex));
    if (msgFadeTimer) clearTimeout(msgFadeTimer);
    msgBox.style.opacity = "0";
    msgFadeTimer = setTimeout(() => {
      msgBox.innerHTML = `${MENSAJES[state.msgIndex]} <span class="heart">\u2665</span>`;
      msgBox.style.opacity = "1";
    }, 170);
  }
  msgBox.innerHTML = `${MENSAJES[0]} <span class="heart">\u2665</span>`;

  function togglePause() {
    state.paused = !state.paused;
    pauseBtn.textContent = state.paused ? "Retomar" : "Pausar";
    pauseBtn.classList.toggle("active", state.paused);
  }

  function adjustSpeed(delta) {
    state.spinSpeed = clamp(state.spinSpeed + delta, 0.06, 2.4);
  }

  function invertSpin() {
    state.spinDir *= -1;
  }

  function adjustZoom(factor) {
    state.zoom = clamp(state.zoom * factor, 0.58, 1.85);
  }

  function buildShuffledLetterOrder(avoidFirst) {
    const order = CARTINHAS.map((_, idx) => idx);
    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = order[i];
      order[i] = order[j];
      order[j] = tmp;
    }
    if (order.length > 1 && order[0] === avoidFirst) {
      const swapIdx = 1 + Math.floor(Math.random() * (order.length - 1));
      const tmp = order[0];
      order[0] = order[swapIdx];
      order[swapIdx] = tmp;
    }
    return order;
  }

  let letterOrder = buildShuffledLetterOrder(-1);
  let letterStep = -1;

  function renderLetter(idx) {
    const carta = CARTINHAS[idx];
    if (!carta) return;
    letterKicker.textContent = carta.kicker;
    letterTitle.textContent = carta.title;
    letterBody.textContent = carta.body;
    letterSign.textContent = carta.sign;
    letterCounter.textContent = `${letterStep + 1} / ${CARTINHAS.length}`;
  }

  function stepLetter(delta) {
    if (letterStep < 0) letterStep = 0;
    letterStep = ((letterStep + delta) % letterOrder.length + letterOrder.length) % letterOrder.length;
    renderLetter(letterOrder[letterStep]);
  }

  function openLetterModal() {
    const prevIdx = letterStep >= 0 ? letterOrder[letterStep] : -1;
    if (letterStep + 1 >= letterOrder.length) {
      letterOrder = buildShuffledLetterOrder(prevIdx);
      letterStep = 0;
    } else {
      letterStep += 1;
    }
    renderLetter(letterOrder[letterStep]);
    letterModal.hidden = false;
  }

  function closeLetterModal() {
    letterModal.hidden = true;
  }

  prevMsgBtn.addEventListener("click", () => {
    state.lastMsgAutoTime = performance.now();
    showMessage(state.msgIndex - 1);
  });
  nextMsgBtn.addEventListener("click", () => {
    state.lastMsgAutoTime = performance.now();
    showMessage(state.msgIndex + 1);
  });
  pauseBtn.addEventListener("click", togglePause);
  slowerBtn.addEventListener("click", () => adjustSpeed(-0.12));
  fasterBtn.addEventListener("click", () => adjustSpeed(0.12));
  invertBtn.addEventListener("click", invertSpin);
  zoomOutBtn.addEventListener("click", () => adjustZoom(0.88));
  zoomInBtn.addEventListener("click", () => adjustZoom(1.14));
  burstBtn.addEventListener("click", () => triggerHeartBurst(36));
  letterBtn.addEventListener("click", openLetterModal);
  musicBtn.addEventListener("click", () => toggleMusic(musicBtn));
  prevLetterBtn.addEventListener("click", () => stepLetter(-1));
  nextLetterBtn.addEventListener("click", () => stepLetter(1));
  closeLetterBtn.addEventListener("click", closeLetterModal);
  letterHeartsBtn.addEventListener("click", () => {
    closeLetterModal();
    triggerHeartBurst(48);
  });
  letterModal.addEventListener("click", (e) => {
    if (e.target === letterModal) closeLetterModal();
  });

  const activePointers = new Map();
  let lastPinchDist = null;
  let dragging = false;
  let dragX = 0;
  let dragY = 0;

  canvas.addEventListener("pointerdown", (e) => {
    activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (activePointers.size === 1) {
      dragging = true;
      dragX = e.clientX;
      dragY = e.clientY;
    } else if (activePointers.size === 2) {
      dragging = false;
      const pts = Array.from(activePointers.values());
      lastPinchDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
    }
    canvas.setPointerCapture(e.pointerId);
  });

  canvas.addEventListener("pointermove", (e) => {
    if (!activePointers.has(e.pointerId)) return;
    activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (activePointers.size === 2) {
      const pts = Array.from(activePointers.values());
      const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      if (lastPinchDist && dist > 10) {
        adjustZoom(dist / lastPinchDist);
      }
      lastPinchDist = dist;
      return;
    }

    if (!dragging) return;
    const dx = e.clientX - dragX;
    const dy = e.clientY - dragY;
    dragX = e.clientX;
    dragY = e.clientY;
    state.angleY += dx * 0.009;
    state.pitchX = clamp(state.pitchX + dy * 0.007, -0.35, 0.95);
  });

  function clearPointer(e) {
    activePointers.delete(e.pointerId);
    if (activePointers.size < 2) lastPinchDist = null;
    if (activePointers.size === 0) dragging = false;
  }
  canvas.addEventListener("pointerup", clearPointer);
  canvas.addEventListener("pointercancel", clearPointer);

  canvas.addEventListener("dblclick", () => {
    triggerHeartBurst(36);
  });

  canvas.addEventListener("wheel", (e) => {
    e.preventDefault();
    adjustZoom(e.deltaY < 0 ? 1.08 : 0.92);
  }, { passive: false });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !letterModal.hidden) {
      closeLetterModal();
      return;
    }
    if (e.code === "Space") {
      e.preventDefault();
      togglePause();
    } else if (e.key === "+" || e.key === "=") {
      adjustSpeed(0.12);
    } else if (e.key === "-" || e.key === "_") {
      adjustSpeed(-0.12);
    } else if (e.key === "i" || e.key === "I") {
      invertSpin();
    } else if (e.key === "m" || e.key === "M") {
      state.lastMsgAutoTime = performance.now();
      showMessage(state.msgIndex + 1);
    } else if (e.key === "ArrowRight") {
      if (!letterModal.hidden) {
        stepLetter(1);
      } else {
        state.lastMsgAutoTime = performance.now();
        showMessage(state.msgIndex + 1);
      }
    } else if (e.key === "ArrowLeft") {
      if (!letterModal.hidden) {
        stepLetter(-1);
      } else {
        state.lastMsgAutoTime = performance.now();
        showMessage(state.msgIndex - 1);
      }
    }
  });

  const [LX, LY, LZ] = normalize(-0.16, 0.54, 0.83);
  const bloomStartTime = performance.now() / 1000;
  let lastTime = performance.now();

  setTimeout(() => triggerHeartBurst(26), 1400);

  function tick(now) {
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;

    if (!state.paused && !dragging) {
      state.angleY += dt * state.spinSpeed * state.spinDir;
    }

    if (now - state.lastMsgAutoTime > 8500) {
      state.lastMsgAutoTime = now;
      showMessage(state.msgIndex + 1);
    }

    const timeSec = now / 1000;
    renderer.clear();

    const cols = renderer.cols;
    const rows = renderer.rows;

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
      const row = Math.floor((0.08 + yNorm * 0.80) * rows);
      const pulse = 0.68 + 0.32 * Math.sin(timeSec * 2.2 + ht.swayPhase);
      renderer.plot(
        col, row, -4.5,
        CHAR_CODE_HEART,
        (ht.r * pulse) | 0, (ht.g * pulse) | 0, (ht.b * pulse) | 0
      );
    }

    for (let i = burstParticles.length - 1; i >= 0; i--) {
      const p = burstParticles[i];
      p.life += dt;
      if (p.life >= p.maxLife) {
        burstParticles.splice(i, 1);
        continue;
      }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy -= 0.04 * dt;
      const fade = 1.0 - p.life / p.maxLife;
      const col = Math.floor(p.x * cols);
      const row = Math.floor(p.y * rows);
      renderer.plot(
        col, row, 2.5,
        p.charCode,
        (p.r * fade) | 0, (p.g * fade) | 0, (p.b * fade) | 0
      );
    }

    // Projeção 3D ampla e em destaque entre as barras superior e inferior
    const cosY = Math.cos(state.angleY);
    const sinY = Math.sin(state.angleY);
    const cosX = Math.cos(state.pitchX);
    const sinX = Math.sin(state.pitchX);
    const floatY = Math.sin(timeSec * 1.15) * 0.015;

    const mobileLayout = width <= 640;
    const maxWScale = (width * (mobileLayout ? 0.90 : 0.82)) / 1.02;
    const maxHScale = (height * (mobileLayout ? 0.70 : 0.76)) / 1.08;
    const worldScale = Math.min(maxWScale, maxHScale) * state.zoom;
    const colScale = worldScale / renderer.cellW;
    const rowScale = worldScale / renderer.cellH;
    const centerCol = cols * 0.5;
    const centerRow = rows * (mobileLayout ? 0.42 : 0.425);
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
      let x0 = xs[i], y0 = ys[i] + floatY, z0 = zs[i];
      const group = growthGroups[i];
      if (group > 0) {
        const center = BOUQUET.flowerCenters[group];
        const progress = clamp((timeSec - bloomStartTime - (group - 1) * 0.035) / 0.65, 0, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const scale = 0.06 + eased * 0.94;
        x0 = center[0] + (x0 - center[0]) * scale;
        y0 = center[1] + floatY + (ys[i] - center[1]) * scale;
        z0 = center[2] + (z0 - center[2]) * scale;
      }

      const xr = x0 * cosY - z0 * sinY;
      const zr1 = x0 * sinY + z0 * cosY;

      const yr = y0 * cosX - zr1 * sinX;
      const zr = y0 * sinX + zr1 * cosX;

      const invDepth = camDist / (camDist - zr);
      const col = Math.round(centerCol + xr * invDepth * colScale);
      const row = Math.round(centerRow - yr * invDepth * rowScale);

      const nx1 = nxs[i] * cosY - nzs[i] * sinY;
      const nz1 = nxs[i] * sinY + nzs[i] * cosY;
      const ny2 = nys[i] * cosX - nz1 * sinX;
      const nz2 = nys[i] * sinX + nz1 * cosX;

      const lightDot = nx1 * LX + ny2 * LY + nz2 * LZ;
      const ndotl = group > 0 ? Math.max(0.14, Math.abs(lightDot)) : Math.max(0.0, lightDot);
      const rimFill = Math.max(0.0, nz2) * 0.22;
      const shade = clamp(0.24 + ndotl * 0.46 + rimFill + biases[i], 0.16, 1.0);

      const code = fcs[i] || RAMP_CODES[Math.min(rampMax, Math.max(1, Math.round(shade * rampMax)))];
      const lum = 0.54 + shade * 0.56;

      renderer.plot(
        col, row, zr, code,
        Math.min(255, (rs[i] * lum) | 0),
        Math.min(255, (gs[i] * lum) | 0),
        Math.min(255, (bs[i] * lum) | 0)
      );
    }

    renderer.render(ctx, width, height, timeSec);
    requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
})();
