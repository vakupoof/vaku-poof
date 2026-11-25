import * as THREE from 'three';

/**
 * Габариты Model S в единицах сцены (1 ед. = 10 см): 43 × 26 × 18 см.
 * Сумка стоит вертикально: высота по Y, ширина по X, толщина по Z.
 * Фронт (+Z) — молния и площадка насоса.
 */
export const BAG = { w: 2.6, h: 4.3, d: 1.8, r: 0.3 };
/** Во сколько раз уменьшается толщина в режиме «Вакуум (−50%)». */
export const VACUUM_SCALE = 0.5;
/** X-координата молнии на фронте. */
export const ZIP_X = -0.28;
/** Центр площадки насоса на фронте. */
export const PUMP = { x: 0.62, y: 1.45 };

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const smooth = (e0: number, e1: number, x: number) => {
  const t = clamp((x - e0) / (e1 - e0), 0, 1);
  return t * t * (3 - 2 * t);
};

/** Гладкий «колокол»: 1 в центре, 0 на краю, без изломов. t ∈ [-1, 1]. */
const bell = (t: number) => {
  const u = clamp(1 - t * t, 0, 1);
  return u * u;
};

/** Параметры сжатого состояния (в единицах сцены). */
const SQ = {
  kx: 0.985,
  ky: 0.99,
  // внутренний каркас по Z: (d·0.5/2 − r) / (d/2 − r) → итоговая толщина ровно ×0.5
  kz: ((BAG.d * VACUUM_SCALE) / 2 - BAG.r) / (BAG.d / 2 - BAG.r),
  dish: 0.035, // глубина вогнутости граней
  side: 0.025, // прогиб боковин
};

/**
 * Скруглённый корпус + морф-таргет сжатия.
 * Морф считается один раз при создании (а не на CPU каждый кадр):
 * толщина ×0.5 с сохранением радиуса кромок и мягкой вогнутостью граней.
 */
export function createBagGeometry(): THREE.BufferGeometry {
  const { w, h, d, r } = BAG;
  const geo = new THREE.BoxGeometry(w, h, d, 40, 64, 28);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  const nor = geo.attributes.normal as THREE.BufferAttribute;
  const uv = geo.attributes.uv as THREE.BufferAttribute;
  const ix = w / 2 - r;
  const iy = h / 2 - r;
  const iz = d / 2 - r;

  const p = new THREE.Vector3();
  const c = new THREE.Vector3();
  const o = new THREE.Vector3();
  const squeezed = new Float32Array(pos.count * 3);
  const TILE = 0.32; // размер плитки рипстопа в ед. сцены (8 ячеек ≈ 4 мм)

  for (let i = 0; i < pos.count; i++) {
    p.fromBufferAttribute(pos, i);
    c.set(clamp(p.x, -ix, ix), clamp(p.y, -iy, iy), clamp(p.z, -iz, iz));
    o.subVectors(p, c);
    if (o.lengthSq() < 1e-10) o.set(0, 0, Math.sign(p.z) || 1);
    o.normalize();
    p.copy(c).addScaledVector(o, r);
    pos.setXYZ(i, p.x, p.y, p.z);
    nor.setXYZ(i, o.x, o.y, o.z);

    // UV по доминирующей оси — равномерная плотность ткани на всех гранях
    const ax = Math.abs(o.x), ay = Math.abs(o.y), az = Math.abs(o.z);
    if (ax >= ay && ax >= az) uv.setXY(i, p.z / TILE, p.y / TILE);
    else if (ay >= az) uv.setXY(i, p.x / TILE, p.z / TILE);
    else uv.setXY(i, p.x / TILE, p.y / TILE);

    // --- сжатое состояние: тот же скруглённый «слэб», только тоньше ---
    // Внутренний каркас сжимаем по Z, радиус кромок сохраняем → кромки остаются
    // круглыми (а не сплющенными), поверхность — гладкой, без шума и складок.
    const s0x = c.x * SQ.kx, s0y = c.y * SQ.ky, s0z = c.z * SQ.kz;
    let sx = s0x + o.x * r;
    let sy = s0y + o.y * r;
    let sz = s0z + o.z * r;

    // Мягкая вогнутость больших граней (вакуум слегка «втягивает» ткань).
    // Колокол (1−t²)² гладкий, с нулевой производной на краях → без рёбер и пятен.
    const bx = bell(c.x / ix);
    const by = bell(c.y / iy);
    // молния и площадка насоса жёсткие — вокруг них ткань натянута ровно
    const zipMask = smooth(0.04, 0.5, Math.abs(c.x - ZIP_X));
    const padMask = smooth(0.38, 0.9, Math.hypot(c.x - PUMP.x, (c.y - PUMP.y) * 0.85));
    const rigid = o.z > 0 ? zipMask * padMask : 1;
    sz -= Math.sign(o.z) * SQ.dish * bx * by * az * az * rigid;
    // бока чуть прогибаются внутрь — так же плавно
    sx -= Math.sign(o.x) * SQ.side * ax * ax * by;

    squeezed[i * 3] = sx;
    squeezed[i * 3 + 1] = sy;
    squeezed[i * 3 + 2] = sz;
  }
  pos.needsUpdate = true;
  nor.needsUpdate = true;
  uv.needsUpdate = true;

  // Нормали сжатого состояния: считаем и усредняем по совпадающим вершинам
  const tmp = geo.clone();
  tmp.setAttribute('position', new THREE.BufferAttribute(squeezed, 3));
  tmp.computeVertexNormals();
  const tn = tmp.attributes.normal as THREE.BufferAttribute;
  const buckets = new Map<string, number[]>();
  for (let i = 0; i < pos.count; i++) {
    const k = `${pos.getX(i).toFixed(4)}|${pos.getY(i).toFixed(4)}|${pos.getZ(i).toFixed(4)}`;
    const b = buckets.get(k);
    if (b) b.push(i);
    else buckets.set(k, [i]);
  }
  const n = new THREE.Vector3();
  buckets.forEach((ids) => {
    if (ids.length < 2) return;
    n.set(0, 0, 0);
    ids.forEach((id) => n.add(new THREE.Vector3().fromBufferAttribute(tn, id)));
    n.normalize();
    ids.forEach((id) => tn.setXYZ(id, n.x, n.y, n.z));
  });

  geo.morphAttributes.position = [tmp.attributes.position as THREE.BufferAttribute];
  geo.morphAttributes.normal = [tn];
  tmp.dispose();
  geo.computeBoundingSphere();
  return geo;
}

/** Скруглённый прямоугольник для площадки насоса. */
export function roundedRectShape(w: number, h: number, r: number) {
  const s = new THREE.Shape();
  const x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
}
