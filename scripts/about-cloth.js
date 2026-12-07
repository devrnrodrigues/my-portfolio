(function initAboutCloth() {
  const wrapper = document.getElementById('aboutPhotoWrapper');
  const canvas = document.getElementById('aboutCloth');
  const aboutSection = document.getElementById('about');
  if (!canvas || !wrapper) return;

  function fallback() {
    wrapper.classList.add('no-cloth');
  }

  const gl = canvas.getContext('webgl', {
    alpha: true,
    antialias: true,
    premultipliedAlpha: true,
    powerPreference: 'high-performance'
  });

  if (!gl) {
    fallback();
    return;
  }

  canvas.addEventListener('webglcontextlost', function (e) {
    e.preventDefault();
    fallback();
  }, false);

  const size = 0.98;
  const aspect = 1.0;
  const spread = 0.98;
  const pinRoll = 5.0 * Math.PI / 180;
  const flutter = 0.35;
  const damping = 0.30;
  const crumple = 0.52;
  const grabRadius = 0.16;
  const carryRadius = 0.24;
  const gravity = 2.4;
  const tilt = -8 * Math.PI / 180;
  const turn = -8 * Math.PI / 180;
  const perspective = 0.45;
  const maxSpeed = 12;
  const steps = 8;

  const COLS = 42;
  const ROWS = 42;
  const NUM_POINTS = COLS * ROWS;
  const CH = size;
  const CW = size * aspect;

  const ct = Math.cos(tilt);
  const st = Math.sin(tilt);
  const cr = Math.cos(turn);
  const sr = Math.sin(turn);
  const R0 = [cr, 0, sr];
  const R1 = [st * sr, ct, -st * cr];
  const R2 = [-ct * sr, st, ct * cr];

  const invR0 = [R0[0], R1[0], R2[0]];
  const invR1 = [R0[1], R1[1], R2[1]];
  const invR2 = [R0[2], R1[2], R2[2]];

  const CAM = Math.exp(Math.log(18) * (1 - perspective) + Math.log(1.7) * perspective);

  const pos = new Float32Array(NUM_POINTS * 3);
  const prev = new Float32Array(NUM_POINTS * 3);
  const flat = new Float32Array(NUM_POINTS * 2);
  const restPos = new Float32Array(NUM_POINTS * 3);
  const uvCoords = new Float32Array(NUM_POINTS * 2);
  const normals = new Float32Array(NUM_POINTS * 3);

  const leftPinIdx = (ROWS - 1) * COLS + 0;
  const rightPinIdx = (ROWS - 1) * COLS + (COLS - 1);

  const halfSpread = 0.5 * CW * spread;
  const topEdge = 0.5 * CH;
  const leftPin = [
    -halfSpread * Math.cos(pinRoll),
    topEdge + halfSpread * Math.sin(pinRoll),
    0
  ];
  const rightPin = [
    halfSpread * Math.cos(pinRoll),
    topEdge - halfSpread * Math.sin(pinRoll),
    0
  ];

  function ridge(x) {
    return Math.sqrt(Math.sin(x) * Math.sin(x) + 0.03) - 0.64;
  }

  function crease(u, v) {
    return crumple * 0.045 * CH * (
      ridge(2.7 * u + 2.9 * v + 0.7) +
      0.8 * ridge(-2.6 * u + 3.3 * v + 2.1) +
      0.5 * Math.sin(4.9 * u - 1.4 * v + 2.2) +
      0.55 * ridge(1.1 * u + 6.4 * v + 1.3) +
      0.4 * ridge(8.3 * u + 3.9 * v + 0.2) +
      0.3 * ridge(-5.7 * u + 9.1 * v + 1.6)
    );
  }

  for (let r = 0; r < ROWS; r++) {
    const v = r / (ROWS - 1);
    for (let c = 0; c < COLS; c++) {
      const u = c / (COLS - 1);
      const idx = (r * COLS + c) * 3;
      const flatIdx = (r * COLS + c) * 2;

      uvCoords[flatIdx] = u;
      uvCoords[flatIdx + 1] = 1 - v;

      const fx = (u - 0.5) * CW;
      const fy = (v - 0.5) * CH;
      flat[flatIdx] = fx;
      flat[flatIdx + 1] = fy;

      const fz = crease(u, v);
      restPos[idx] = fx;
      restPos[idx + 1] = fy;
      restPos[idx + 2] = fz;

      const curSpread = spread + (1 - spread) * Math.pow(1 - v, 2);
      const sx = fx * curSpread;
      const sy = fy;
      const sz = fz;

      const dx = sx;
      const dy = sy - topEdge;
      const rx = dx * Math.cos(pinRoll) + dy * Math.sin(pinRoll);
      const ry = -dx * Math.sin(pinRoll) + dy * Math.cos(pinRoll);

      pos[idx] = rx;
      pos[idx + 1] = ry + topEdge;
      pos[idx + 2] = sz;

      prev[idx] = pos[idx];
      prev[idx + 1] = pos[idx + 1];
      prev[idx + 2] = pos[idx + 2];
    }
  }

  pos[leftPinIdx * 3] = leftPin[0];
  pos[leftPinIdx * 3 + 1] = leftPin[1];
  pos[leftPinIdx * 3 + 2] = leftPin[2];
  prev[leftPinIdx * 3] = leftPin[0];
  prev[leftPinIdx * 3 + 1] = leftPin[1];
  prev[leftPinIdx * 3 + 2] = leftPin[2];

  pos[rightPinIdx * 3] = rightPin[0];
  pos[rightPinIdx * 3 + 1] = rightPin[1];
  pos[rightPinIdx * 3 + 2] = rightPin[2];
  prev[rightPinIdx * 3] = rightPin[0];
  prev[rightPinIdx * 3 + 1] = rightPin[1];
  prev[rightPinIdx * 3 + 2] = rightPin[2];

  const leftPinFlatX = flat[leftPinIdx * 2];
  const leftPinFlatY = flat[leftPinIdx * 2 + 1];
  const rightPinFlatX = flat[rightPinIdx * 2];
  const rightPinFlatY = flat[rightPinIdx * 2 + 1];

  const maxDistLeft = new Float32Array(NUM_POINTS);
  const maxDistRight = new Float32Array(NUM_POINTS);

  for (let i = 0; i < NUM_POINTS; i++) {
    const fx = flat[i * 2];
    const fy = flat[i * 2 + 1];
    maxDistLeft[i] = 1.02 * Math.hypot(fx - leftPinFlatX, fy - leftPinFlatY);
    maxDistRight[i] = 1.02 * Math.hypot(fx - rightPinFlatX, fy - rightPinFlatY);
  }

  const links = [];
  function addLink(p1, p2, stiff) {
    const idx1 = p1 * 3;
    const idx2 = p2 * 3;
    const dx = restPos[idx1] - restPos[idx2];
    const dy = restPos[idx1 + 1] - restPos[idx2 + 1];
    const dz = restPos[idx1 + 2] - restPos[idx2 + 2];
    const restLen = Math.sqrt(dx * dx + dy * dy + dz * dz);
    links.push({ p1, p2, restLen, stiff });
  }

  const bend = 0.02 + (0.60 - 0.02) * 0.60;

  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const p = r * COLS + c;
      if (c + 1 < COLS) addLink(p, r * COLS + (c + 1), 1.0);
      if (r + 1 < ROWS) addLink(p, (r + 1) * COLS + c, 1.0);

      if (c + 1 < COLS && r + 1 < ROWS) {
        addLink(p, (r + 1) * COLS + (c + 1), 0.5);
        addLink(r * COLS + (c + 1), (r + 1) * COLS + c, 0.5);
      }

      if (c + 2 < COLS) addLink(p, r * COLS + (c + 2), bend);
      if (r + 2 < ROWS) addLink(p, (r + 2) * COLS + c, bend);

      if (c + 5 < COLS) addLink(p, r * COLS + (c + 5), bend * 0.5);
      if (r + 5 < ROWS) addLink(p, (r + 5) * COLS + c, bend * 0.5);
    }
  }

  const indices = new Uint16Array((COLS - 1) * (ROWS - 1) * 6);
  let idxCount = 0;
  for (let r = 0; r < ROWS - 1; r++) {
    for (let c = 0; c < COLS - 1; c++) {
      const i0 = r * COLS + c;
      const i1 = r * COLS + (c + 1);
      const i2 = (r + 1) * COLS + c;
      const i3 = (r + 1) * COLS + (c + 1);

      indices[idxCount++] = i0;
      indices[idxCount++] = i1;
      indices[idxCount++] = i2;

      indices[idxCount++] = i1;
      indices[idxCount++] = i3;
      indices[idxCount++] = i2;
    }
  }

  let isPointerOver = false;
  let grabbedPoint = -1;
  let rememberedDepth = 0;
  const pointerOffset = [0, 0];
  const carryWeights = new Float32Array(NUM_POINTS);
  const pointerScreen = [0, 0];

  let cx = 0.5;
  let cy = 0.505;
  let zoom = 1.0;
  let heroW = 1;
  let heroH = 1;
  let aspectRatio = 1;

  function updateView() {
    const rect = canvas.getBoundingClientRect();
    heroW = rect.width || 380;
    heroH = rect.height || 380;
    aspectRatio = heroW / heroH;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(heroW * dpr);
    canvas.height = Math.round(heroH * dpr);

    cx = 0.5;
    cy = 0.505;
    zoom = Math.min(1.0, (0.95 * aspectRatio) / (CW * 1.0), 0.95 / CH);
  }

  window.addEventListener('resize', updateView);
  if (window.ResizeObserver) {
    new ResizeObserver(updateView).observe(wrapper);
  }
  updateView();

  function getPointerScreen(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    const px = ((clientX - rect.left) / rect.width - cx) * aspectRatio / zoom;
    const py = (cy - (clientY - rect.top) / rect.height) / zoom;
    return [px, py];
  }

  function pickPoint(px, py) {
    let bestIdx = -1;
    let bestScore = Infinity;
    const maxRadius = grabRadius / zoom;

    for (let i = 0; i < NUM_POINTS; i++) {
      const idx = i * 3;
      const px_i = pos[idx];
      const py_i = pos[idx + 1];
      const pz_i = pos[idx + 2];

      const qx = R0[0] * px_i + R0[1] * py_i + R0[2] * pz_i;
      const qy = R1[0] * px_i + R1[1] * py_i + R1[2] * pz_i;
      const qz = R2[0] * px_i + R2[1] * py_i + R2[2] * pz_i;

      const scale = CAM / Math.max(CAM - qz, 0.001);
      const sx = qx * scale;
      const sy = qy * scale;

      const dist = Math.hypot(px - sx, py - sy);
      if (dist <= maxRadius) {
        const score = dist - 0.08 * qz;
        if (score < bestScore) {
          bestScore = score;
          bestIdx = i;
        }
      }
    }
    return bestIdx;
  }

  function setupCarryWeights(picked) {
    const fxG = flat[picked * 2];
    const fyG = flat[picked * 2 + 1];
    const denom = carryRadius * CH;

    for (let i = 0; i < NUM_POINTS; i++) {
      if (i === leftPinIdx || i === rightPinIdx) {
        carryWeights[i] = 0;
        continue;
      }
      if (i === picked) {
        carryWeights[i] = 1;
        continue;
      }
      const dist = Math.hypot(flat[i * 2] - fxG, flat[i * 2 + 1] - fyG);
      const d = dist / denom;
      carryWeights[i] = d < 1 ? Math.pow(1 - d * d, 2) : 0;
    }
  }

  canvas.addEventListener('pointermove', function (e) {
    const [px, py] = getPointerScreen(e.clientX, e.clientY);
    pointerScreen[0] = px;
    pointerScreen[1] = py;

    if (grabbedPoint === -1) {
      const picked = pickPoint(px, py);
      isPointerOver = picked !== -1;
      canvas.classList.toggle('is-over', isPointerOver);
    }
  });

  canvas.addEventListener('pointerdown', function (e) {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    const [px, py] = getPointerScreen(e.clientX, e.clientY);
    pointerScreen[0] = px;
    pointerScreen[1] = py;

    const picked = pickPoint(px, py);
    if (picked !== -1) {
      grabbedPoint = picked;
      canvas.setPointerCapture(e.pointerId);
      canvas.classList.add('is-held');
      canvas.classList.remove('is-over');

      const idx = picked * 3;
      const px_i = pos[idx];
      const py_i = pos[idx + 1];
      const pz_i = pos[idx + 2];
      const qx = R0[0] * px_i + R0[1] * py_i + R0[2] * pz_i;
      const qy = R1[0] * px_i + R1[1] * py_i + R1[2] * pz_i;
      const qz = R2[0] * px_i + R2[1] * py_i + R2[2] * pz_i;

      rememberedDepth = qz;
      const scale = CAM / Math.max(CAM - qz, 0.001);
      pointerOffset[0] = qx * scale - px;
      pointerOffset[1] = qy * scale - py;

      setupCarryWeights(picked);
    }
  });

  function releasePointer() {
    if (grabbedPoint !== -1) {
      grabbedPoint = -1;
      canvas.classList.remove('is-held');
      carryWeights.fill(0);
    }
  }

  canvas.addEventListener('pointerup', releasePointer);
  canvas.addEventListener('pointercancel', releasePointer);
  canvas.addEventListener('lostpointercapture', releasePointer);

  canvas.addEventListener('touchstart', function (e) {
    if (e.touches.length === 1) {
      const [px, py] = getPointerScreen(e.touches[0].clientX, e.touches[0].clientY);
      if (pickPoint(px, py) !== -1) {
        e.preventDefault();
      }
    }
  }, { passive: false });

  canvas.addEventListener('touchmove', function (e) {
    if (grabbedPoint !== -1) {
      e.preventDefault();
    }
  }, { passive: false });

  let simTime = 0;
  let sweepForward = true;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)');

  function subStep(h, forcedDamping) {
    simTime += h;
    const curDamp = forcedDamping !== undefined ? forcedDamping : damping;
    const damp = Math.exp(-(0.15 + 5.85 * curDamp) * h);

    const gust = 0.6 + 0.4 * Math.sin(0.37 * simTime) * Math.sin(0.23 * simTime + 1.0);
    const wind = (prefersReduced.matches || forcedDamping !== undefined)
      ? 0
      : flutter * 2.4 * gust * (gravity / 2.6);

    const maxDelta = maxSpeed * h;

    for (let r = 0; r < ROWS; r++) {
      const v = r / (ROWS - 1);
      for (let c = 0; c < COLS; c++) {
        const i = r * COLS + c;
        if (i === leftPinIdx || i === rightPinIdx) continue;

        const idx = i * 3;
        const u = c / (COLS - 1);

        const s1 = Math.sin(9.1 * u - 3.7 * v + 3.1 * simTime);
        const s2 = Math.sin(6.3 * u + 7.9 * v - 2.3 * simTime + 1.3);
        const s3 = Math.sin(2.9 * u + 1.7 * simTime + 0.8 * Math.sin(0.5 * simTime)) * Math.cos(2.3 * v - 0.9 * simTime);

        const ax = wind * 0.25 * Math.sin(3.3 * v + 1.1 * simTime + u);
        const ay = wind * 0.1 * s2 - gravity;
        const az = wind * (0.45 * s1 + 0.35 * s2 + 0.3 * s3);

        let vx = (pos[idx] - prev[idx]) * damp + ax * h * h;
        let vy = (pos[idx + 1] - prev[idx + 1]) * damp + ay * h * h;
        let vz = (pos[idx + 2] - prev[idx + 2]) * damp + az * h * h;

        const vLen = Math.hypot(vx, vy, vz);
        if (vLen > maxDelta) {
          const factor = maxDelta / vLen;
          vx *= factor;
          vy *= factor;
          vz *= factor;
        }

        prev[idx] = pos[idx];
        prev[idx + 1] = pos[idx + 1];
        prev[idx + 2] = pos[idx + 2];

        pos[idx] += vx;
        pos[idx + 1] += vy;
        pos[idx + 2] += vz;
      }
    }

    if (grabbedPoint !== -1) {
      const qz = rememberedDepth;
      const scale = CAM / Math.max(CAM - qz, 0.001);
      const targetQx = (pointerScreen[0] + pointerOffset[0]) / scale;
      const targetQy = (pointerScreen[1] + pointerOffset[1]) / scale;
      const targetQz = qz;

      let tx = invR0[0] * targetQx + invR0[1] * targetQy + invR0[2] * targetQz;
      let ty = invR1[0] * targetQx + invR1[1] * targetQy + invR1[2] * targetQz;
      let tz = invR2[0] * targetQx + invR2[1] * targetQy + invR2[2] * targetQz;

      const dlx = tx - leftPin[0];
      const dly = ty - leftPin[1];
      const dlz = tz - leftPin[2];
      const distL = Math.hypot(dlx, dly, dlz);
      if (distL > maxDistLeft[grabbedPoint]) {
        const facL = maxDistLeft[grabbedPoint] / distL;
        tx = leftPin[0] + dlx * facL;
        ty = leftPin[1] + dly * facL;
        tz = leftPin[2] + dlz * facL;
      }

      const drx = tx - rightPin[0];
      const dry = ty - rightPin[1];
      const drz = tz - rightPin[2];
      const distR = Math.hypot(drx, dry, drz);
      if (distR > maxDistRight[grabbedPoint]) {
        const facR = maxDistRight[grabbedPoint] / distR;
        tx = rightPin[0] + drx * facR;
        ty = rightPin[1] + dry * facR;
        tz = rightPin[2] + drz * facR;
      }

      const gIdx = grabbedPoint * 3;
      const deltaX = tx - pos[gIdx];
      const deltaY = ty - pos[gIdx + 1];
      const deltaZ = tz - pos[gIdx + 2];

      for (let i = 0; i < NUM_POINTS; i++) {
        const w = carryWeights[i];
        if (w <= 0) continue;
        const pIdx = i * 3;
        if (w >= 0.98) {
          pos[pIdx] += deltaX;
          pos[pIdx + 1] += deltaY;
          pos[pIdx + 2] += deltaZ;
          prev[pIdx] = pos[pIdx];
          prev[pIdx + 1] = pos[pIdx + 1];
          prev[pIdx + 2] = pos[pIdx + 2];
        } else {
          pos[pIdx] += deltaX * w;
          pos[pIdx + 1] += deltaY * w;
          pos[pIdx + 2] += deltaZ * w;
          prev[pIdx] += deltaX * w;
          prev[pIdx + 1] += deltaY * w;
          prev[pIdx + 2] += deltaZ * w;
        }
      }
    }

    const numLinks = links.length;
    const start = sweepForward ? 0 : numLinks - 1;
    const end = sweepForward ? numLinks : -1;
    const dir = sweepForward ? 1 : -1;
    sweepForward = !sweepForward;

    for (let k = start; k !== end; k += dir) {
      const link = links[k];
      const p1 = link.p1;
      const p2 = link.p2;

      const isFixed1 = (p1 === leftPinIdx || p1 === rightPinIdx || (grabbedPoint !== -1 && carryWeights[p1] >= 0.98));
      const isFixed2 = (p2 === leftPinIdx || p2 === rightPinIdx || (grabbedPoint !== -1 && carryWeights[p2] >= 0.98));

      if (isFixed1 && isFixed2) continue;

      const i1 = p1 * 3;
      const i2 = p2 * 3;

      const dx = pos[i2] - pos[i1];
      const dy = pos[i2 + 1] - pos[i1 + 1];
      const dz = pos[i2 + 2] - pos[i1 + 2];
      const curDist = Math.hypot(dx, dy, dz);
      if (curDist < 1e-6) continue;

      const diff = ((curDist - link.restLen) / curDist) * link.stiff;

      if (!isFixed1 && !isFixed2) {
        const mx = dx * 0.5 * diff;
        const my = dy * 0.5 * diff;
        const mz = dz * 0.5 * diff;
        pos[i1] += mx;
        pos[i1 + 1] += my;
        pos[i1 + 2] += mz;
        pos[i2] -= mx;
        pos[i2 + 1] -= my;
        pos[i2 + 2] -= mz;
      } else if (!isFixed1) {
        pos[i1] += dx * diff;
        pos[i1 + 1] += dy * diff;
        pos[i1 + 2] += dz * diff;
      } else {
        pos[i2] -= dx * diff;
        pos[i2 + 1] -= dy * diff;
        pos[i2 + 2] -= dz * diff;
      }
    }

    for (let i = 0; i < NUM_POINTS; i++) {
      if (i === leftPinIdx || i === rightPinIdx) continue;
      if (grabbedPoint !== -1 && carryWeights[i] >= 0.98) continue;

      const idx = i * 3;

      const dlx = pos[idx] - leftPin[0];
      const dly = pos[idx + 1] - leftPin[1];
      const dlz = pos[idx + 2] - leftPin[2];
      const distL = Math.hypot(dlx, dly, dlz);
      if (distL > maxDistLeft[i]) {
        const facL = maxDistLeft[i] / distL;
        pos[idx] = leftPin[0] + dlx * facL;
        pos[idx + 1] = leftPin[1] + dly * facL;
        pos[idx + 2] = leftPin[2] + dlz * facL;
      }

      const drx = pos[idx] - rightPin[0];
      const dry = pos[idx + 1] - rightPin[1];
      const drz = pos[idx + 2] - rightPin[2];
      const distR = Math.hypot(drx, dry, drz);
      if (distR > maxDistRight[i]) {
        const facR = maxDistRight[i] / distR;
        pos[idx] = rightPin[0] + drx * facR;
        pos[idx + 1] = rightPin[1] + dry * facR;
        pos[idx + 2] = rightPin[2] + drz * facR;
      }
    }
  }

  for (let s = 0; s < 360; s++) {
    subStep(1 / 240, 1.0);
  }

  function computeNormals() {
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const p = r * COLS + c;
        const cLeft = c > 0 ? p - 1 : p;
        const cRight = c < COLS - 1 ? p + 1 : p;
        const rDown = r > 0 ? (r - 1) * COLS + c : p;
        const rUp = r < ROWS - 1 ? (r + 1) * COLS + c : p;

        const iL = cLeft * 3;
        const iR = cRight * 3;
        const iD = rDown * 3;
        const iU = rUp * 3;

        const dcx = pos[iR] - pos[iL];
        const dcy = pos[iR + 1] - pos[iL + 1];
        const dcz = pos[iR + 2] - pos[iL + 2];

        const drx = pos[iU] - pos[iD];
        const dry = pos[iU + 1] - pos[iD + 1];
        const drz = pos[iU + 2] - pos[iD + 2];

        const nx = dcy * drz - dcz * dry;
        const ny = dcz * drx - dcx * drz;
        const nz = dcx * dry - dcy * drx;

        const len = Math.hypot(nx, ny, nz);
        const normIdx = p * 3;
        if (len > 1e-6) {
          normals[normIdx] = nx / len;
          normals[normIdx + 1] = ny / len;
          normals[normIdx + 2] = nz / len;
        } else {
          normals[normIdx] = 0;
          normals[normIdx + 1] = 0;
          normals[normIdx + 2] = 1;
        }
      }
    }
  }

  function createShader(context, type, source) {
    const s = context.createShader(type);
    context.shaderSource(s, source);
    context.compileShader(s);
    if (!context.getShaderParameter(s, context.COMPILE_STATUS)) {
      console.error(context.getShaderInfoLog(s));
      context.deleteShader(s);
      return null;
    }
    return s;
  }

  function createProgram(context, vsSrc, fsSrc) {
    const vs = createShader(context, context.VERTEX_SHADER, vsSrc);
    const fs = createShader(context, context.FRAGMENT_SHADER, fsSrc);
    if (!vs || !fs) return null;
    const p = context.createProgram();
    context.attachShader(p, vs);
    context.attachShader(p, fs);
    context.linkProgram(p);
    if (!context.getProgramParameter(p, context.LINK_STATUS)) {
      console.error(context.getProgramInfoLog(p));
      context.deleteProgram(p);
      return null;
    }
    return p;
  }

  const clothVS = `
    attribute vec3 a_pos;
    attribute vec3 a_norm;
    attribute vec2 a_uv;

    uniform mat3 u_R;
    uniform float u_CAM;
    uniform float u_zoom;
    uniform float u_aspectRatio;
    uniform vec2 u_c;

    varying vec3 v_viewPos;
    varying vec3 v_viewNormal;
    varying vec2 v_uv;

    void main() {
      vec3 q = u_R * a_pos;
      float scale = u_CAM / max(u_CAM - q.z, 0.001);
      vec2 screen = q.xy * scale * u_zoom;

      float clipX = 2.0 * (u_c.x + screen.x / u_aspectRatio) - 1.0;
      float clipY = 1.0 - 2.0 * (u_c.y - screen.y);
      float clipZ = -q.z * 0.5;

      gl_Position = vec4(clipX, clipY, clipZ, 1.0);
      v_viewPos = q;
      v_viewNormal = normalize(u_R * a_norm);
      v_uv = a_uv;
    }
  `;

  const clothFS = `
    precision highp float;

    varying vec3 v_viewPos;
    varying vec3 v_viewNormal;
    varying vec2 v_uv;

    uniform sampler2D u_texture;
    uniform int u_hasTexture;
    uniform float u_CAM;

    const float PI = 3.141592653589793;

    float box(vec3 dir, vec3 centre, vec2 halfSize, float soft) {
      vec3 up = abs(centre.y) < 0.99 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
      vec3 right = normalize(cross(up, centre));
      vec3 top = cross(centre, right);
      vec2 uv = vec2(dot(dir, right), dot(dir, top));
      vec2 d = (abs(uv) - halfSize) / soft;
      vec2 edge = 1.0 - smoothstep(-0.5, 0.5, d);
      return edge.x * edge.y * max(dot(dir, centre), 0.0);
    }

    vec3 rainbow(float p) {
      return clamp(vec3(0.74, 0.58, 0.96) + vec3(0.26, 0.24, 0.10) * cos(2.0 * PI * (p + vec3(0.0, 0.28, 0.62))), 0.0, 1.0);
    }

    void main() {
      vec3 n = normalize(v_viewNormal);
      bool back = n.z < 0.0;
      if (back) n = -n;

      vec3 V = normalize(vec3(0.0, 0.0, u_CAM) - v_viewPos);
      vec3 Rf = reflect(-V, n);
      vec3 KEY = normalize(vec3(-0.42, 0.45, 0.79));
      float nv = clamp(dot(n, V), 0.0, 1.0);
      float nl = max(dot(n, KEY), 0.0);

      vec3 print;
      if (u_hasTexture == 1) {
        vec4 texCol = texture2D(u_texture, v_uv);
        print = pow(texCol.rgb, vec3(2.2));
      } else {
        print = vec3(0.12, 0.12, 0.14);
      }

      float shade = 0.50 + 0.65 * nl + 0.08 * n.y;
      float key = pow(max(dot(Rf, KEY), 0.0), 24.0);

      float strip = box(Rf, normalize(vec3(0.08, 0.93, 0.36)), vec2(1.1, 0.07), 0.22);
      float side  = box(Rf, normalize(vec3(0.86, 0.12, 0.50)), vec2(0.06, 0.85), 0.20);
      float fill  = box(Rf, KEY, vec2(0.42, 0.30), 0.35);

      float phase = 3.0 * (0.85 * dot(n.xy, vec2(0.6, 0.8)) + 0.75 * (1.0 - nv) + 0.3 * dot(Rf.xy, vec2(-0.8, 0.6))) + 0.4 * sin(5.0 * v_uv.x + 7.0 * v_uv.y);
      vec3 holo = mix(vec3(1.0), pow(rainbow(phase), vec3(2.2)), 0.6);

      float lum = dot(print, vec3(0.2126, 0.7152, 0.0722));
      float gloss = mix(1.0, 0.45, smoothstep(0.55, 0.9, lum));

      vec3 spec = holo * gloss * mix(vec3(1.0), print * 2.2 + 0.08, 0.60) * (0.34 * key + 0.11 * strip + 0.07 * side + 0.02 * fill);
      vec3 colour = print * shade + spec + holo * print * 0.45 * pow(1.0 - nv, 3.0);

      if (back) {
        vec3 foil = vec3(0.24, 0.24, 0.26) * (0.35 + 0.9 * nl) + spec * 1.2;
        colour = mix(foil, print * shade, 0.38);
      }

      colour = min(colour, vec3(0.82)) + vec3(0.18) * (vec3(1.0) - exp(-max(colour - vec3(0.82), vec3(0.0)) / 0.18));
      gl_FragColor = vec4(pow(colour, vec3(1.0 / 2.2)), 1.0);
    }
  `;

  const clothProgram = createProgram(gl, clothVS, clothFS);
  if (!clothProgram) {
    fallback();
    return;
  }

  const posBuffer = gl.createBuffer();
  const normBuffer = gl.createBuffer();
  const uvBuffer = gl.createBuffer();
  const indexBuffer = gl.createBuffer();

  gl.bindBuffer(gl.ARRAY_BUFFER, uvBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, uvCoords, gl.STATIC_DRAW);

  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW);

  const texture = gl.createTexture();
  let hasTexture = 0;

  const clothImg = new Image();
  clothImg.onload = function () {
    const helperCanvas = document.createElement('canvas');
    helperCanvas.width = 1024;
    helperCanvas.height = 1024;
    const helperCtx = helperCanvas.getContext('2d');
    helperCtx.drawImage(clothImg, 0, 0, 1024, 1024);

    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, helperCanvas);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.generateMipmap(gl.TEXTURE_2D);

    const ext = gl.getExtension('EXT_texture_filter_anisotropic') ||
      gl.getExtension('WEBKIT_EXT_texture_filter_anisotropic') ||
      gl.getExtension('MOZ_EXT_texture_filter_anisotropic');
    if (ext) {
      const maxAniso = gl.getParameter(ext.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
      gl.texParameterf(gl.TEXTURE_2D, ext.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(8.0, maxAniso));
    }

    hasTexture = 1;
    renderFrame();
  };
  clothImg.onerror = function () {
    fallback();
  };
  clothImg.src = 'imgs/img-sobre.webp';

  const matR = new Float32Array([
    R0[0], R1[0], R2[0],
    R0[1], R1[1], R2[1],
    R0[2], R1[2], R2[2]
  ]);

  function renderFrame() {
    computeNormals();

    gl.bindBuffer(gl.ARRAY_BUFFER, posBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, pos, gl.DYNAMIC_DRAW);

    gl.bindBuffer(gl.ARRAY_BUFFER, normBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, normals, gl.DYNAMIC_DRAW);

    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

    gl.enable(gl.DEPTH_TEST);
    gl.depthFunc(gl.LEQUAL);

    gl.useProgram(clothProgram);
    gl.uniformMatrix3fv(gl.getUniformLocation(clothProgram, 'u_R'), false, matR);
    gl.uniform1f(gl.getUniformLocation(clothProgram, 'u_CAM'), CAM);
    gl.uniform1f(gl.getUniformLocation(clothProgram, 'u_zoom'), zoom);
    gl.uniform1f(gl.getUniformLocation(clothProgram, 'u_aspectRatio'), aspectRatio);
    gl.uniform2f(gl.getUniformLocation(clothProgram, 'u_c'), cx, cy);
    gl.uniform1i(gl.getUniformLocation(clothProgram, 'u_hasTexture'), hasTexture);

    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.uniform1i(gl.getUniformLocation(clothProgram, 'u_texture'), 1);

    const cPosLoc = gl.getAttribLocation(clothProgram, 'a_pos');
    gl.enableVertexAttribArray(cPosLoc);
    gl.bindBuffer(gl.ARRAY_BUFFER, posBuffer);
    gl.vertexAttribPointer(cPosLoc, 3, gl.FLOAT, false, 0, 0);

    const cNormLoc = gl.getAttribLocation(clothProgram, 'a_norm');
    gl.enableVertexAttribArray(cNormLoc);
    gl.bindBuffer(gl.ARRAY_BUFFER, normBuffer);
    gl.vertexAttribPointer(cNormLoc, 3, gl.FLOAT, false, 0, 0);

    const cUvLoc = gl.getAttribLocation(clothProgram, 'a_uv');
    gl.enableVertexAttribArray(cUvLoc);
    gl.bindBuffer(gl.ARRAY_BUFFER, uvBuffer);
    gl.vertexAttribPointer(cUvLoc, 2, gl.FLOAT, false, 0, 0);

    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer);
    gl.drawElements(gl.TRIANGLES, indices.length, gl.UNSIGNED_SHORT, 0);
  }

  let lastTime = 0;
  let isAboutVisible = true;
  let isTabVisible = !document.hidden;
  let animFrameId = null;

  function loop(now) {
    if (!lastTime) lastTime = now;
    const elapsed = Math.min((now - lastTime) / 1000, 1 / 30);
    lastTime = now;

    const h = elapsed / steps;
    for (let s = 0; s < steps; s++) {
      subStep(h);
    }

    renderFrame();

    if (isAboutVisible && isTabVisible) {
      animFrameId = requestAnimationFrame(loop);
    } else {
      animFrameId = null;
    }
  }

  function startLoop() {
    if (!animFrameId && isAboutVisible && isTabVisible) {
      lastTime = 0;
      animFrameId = requestAnimationFrame(loop);
    }
  }

  const observer = new IntersectionObserver(function (entries) {
    isAboutVisible = entries[0].isIntersecting;
    if (isAboutVisible) startLoop();
  }, { threshold: 0.05 });
  observer.observe(aboutSection);

  document.addEventListener('visibilitychange', function () {
    isTabVisible = !document.hidden;
    if (isTabVisible) startLoop();
  });

  startLoop();
})();
