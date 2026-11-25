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

/**
 * Скруглённый «мешок» + морф-таргет сжатия.
 * Морф считается один раз при создании (а не на CPU каждый кадр):
 * толщина ×0.5, на больших гранях — складки, бока чуть втягиваются.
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

    // --- сжатое состояние ---
    const fx = 1 - Math.pow(Math.abs(p.x) / (w / 2), 4);
    const fy = 1 - Math.pow(Math.abs(p.y) / (h / 2), 4);
    const field = clamp(fx * fy, 0, 1);
    // жёсткие зоны: молния и площадка насоса не мнутся
    const zipMask = smooth(0.06, 0.32, Math.abs(p.x - ZIP_X));
    const padMask = smooth(0.42, 0.7, Math.hypot(p.x - PUMP.x, (p.y - PUMP.y) * 0.85));
    const front = p.z > 0 ? zipMask * padMask : 1;
    const wr =
      Math.sin(p.x * 4.7 + p.y * 1.9) * Math.sin(p.y * 3.3 - p.x * 1.1) * 0.6 +
      Math.sin(p.x * 9.3 - p.y * 6.1) * 0.25 +
      Math.sin(p.y * 11.0 + p.x * 2.0) * 0.15;
    const dent = (0.05 + 0.035 * wr) * field * az * front; // вакуум тянет внутрь

    let sx = p.x * 0.975;
    let sy = p.y * 0.985;
    let sz = p.z * VACUUM_SCALE - Math.sign(p.z) * dent;
    // бока слегка «проваливаются»
    sx -= Math.sign(p.x) * 0.05 * ax * fy;
    sy -= Math.sign(p.y) * 0.03 * ay * fx;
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
