import type { HotspotId } from './store';

/**
 * Реестр хотспотов без зависимости от three — чтобы DOM-слой
 * не тянул Three.js в основной бандл (сцена грузится лениво).
 */
export interface AnchorRec {
  /** THREE.Object3D якоря в сцене */
  obj: { getWorldPosition: Function; getWorldQuaternion: Function };
  normal: [number, number, number];
}
export const anchors = new Map<HotspotId, AnchorRec>();
export const hotspotEls = new Map<HotspotId, HTMLElement>();

/** DOM-индикаторы, которые сцена обновляет напрямую (без React-ре-рендеров). */
export const readouts: { squeeze: HTMLElement | null } = { squeeze: null };
