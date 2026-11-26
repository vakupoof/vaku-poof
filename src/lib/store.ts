'use client';

import { useSyncExternalStore } from 'react';

/** Крошечное общее состояние: какая модель выбрана в листе ожидания. */
interface UiState {
  waitlistModel: string;
}

let state: UiState = { waitlistModel: 'model-m' };
const listeners = new Set<() => void>();

export function setUi(patch: Partial<UiState>) {
  state = { ...state, ...patch };
  listeners.forEach((l) => l());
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
