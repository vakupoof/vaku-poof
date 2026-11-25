'use client';

import { useSyncExternalStore } from 'react';

/** Состояние, которое делят DOM-интерфейс и 3D-сцена. */
export type BagColor = 'black' | 'khaki';
export type HotspotId = 'pump' | 'zipper' | 'material';

interface UiState {
  color: BagColor;
  vacuum: boolean;
  hotspot: HotspotId | null;
  waitlistModel: string;
}

let state: UiState = {
  color: 'black',
  vacuum: false,
  hotspot: null,
  waitlistModel: 'model-m',
};
const listeners = new Set<() => void>();

export function setUi(patch: Partial<UiState>) {
  state = { ...state, ...patch };
  listeners.forEach((l) => l());
}

export function getUi() {
  return state;
}

function subscribe(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}

export function useUi<T>(selector: (s: UiState) => T): T {
  return useSyncExternalStore(
    subscribe,
    () => selector(state),
    () => selector(state),
  );
}

/**
 * Прогресс скролла — НЕ React-state (никаких ре-рендеров на каждый кадр).
 * chapter: 0 — первый экран, 1 — экономия места, 2 — вода, 3 — чемодан.
 * Пишет ScrollTrigger, читает useFrame с демпфированием.
 */
export const scroll = { chapter: 0 };
