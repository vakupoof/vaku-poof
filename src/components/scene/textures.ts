import * as THREE from 'three';

/**
 * Процедурная текстура нейлона рипстоп (генерируется в браузере, без файлов и сети).
 * Используется как bump- и roughness-карта: «клетка» усиленных нитей + мелкое плетение.
 */
export function createRipstopTexture(): THREE.CanvasTexture {
  const S = 256;
  const cv = document.createElement('canvas');
  cv.width = cv.height = S;
  const ctx = cv.getContext('2d')!;
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, S, S);

  // мелкое плетение
  const img = ctx.getImageData(0, 0, S, S);
  for (let y = 0; y < S; y++) {
    for (let x = 0; x < S; x++) {
      const weave = ((x + (y % 2)) % 2) * 10 - 5;
      const noise = (Math.random() - 0.5) * 14;
      const v = 128 + weave + noise;
      const i = (y * S + x) * 4;
      img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
    }
  }
  ctx.putImageData(img, 0, 0);

  // клетка рипстопа: 8 ячеек на плитку
  ctx.strokeStyle = 'rgba(170,170,170,0.55)';
  ctx.lineWidth = 1.5;
  const step = S / 8;
  for (let k = 0; k <= 8; k++) {
    const t = Math.round(k * step) + 0.5;
    ctx.beginPath();
    ctx.moveTo(t, 0);
    ctx.lineTo(t, S);
    ctx.moveTo(0, t);
    ctx.lineTo(S, t);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(cv);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.NoColorSpace;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}
