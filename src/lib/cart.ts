'use client';

import { useSyncExternalStore } from 'react';
import { products, ColorId, ProductCategory } from '@/data/products';
import { PRICES_RUB } from '@/config/pricing';
import { SHOP } from '@/config/shop';

export interface CartItem {
  productId: string;
  colorId: ColorId;
  qty: number;
}

interface CartState {
  items: CartItem[];
  open: boolean;
}

const KEY = 'vaku-poof-cart-v1';
const EMPTY: CartState = { items: [], open: false };
let state: CartState = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === 'undefined') return;
  loaded = true;
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? '[]');
    if (Array.isArray(raw)) {
      const items = raw.filter(
        (i): i is CartItem =>
          i && typeof i.qty === 'number' && i.qty > 0 && PRICES_RUB[i.productId] != null && !!findColor(i.productId, i.colorId)?.inStock,
      );
      state = { items, open: false };
    }
  } catch {
    /* повреждённые данные — начинаем с пустой корзины */
  }
}

function commit(next: CartState) {
  state = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next.items));
  } catch {
    /* приватный режим — корзина живёт до перезагрузки */
  }
  listeners.forEach((l) => l());
}

function findColor(productId: string, colorId: string) {
  return products.find((p) => p.id === productId)?.colors.find((c) => c.id === colorId);
}

export function addToCart(productId: string, colorId: ColorId, openCart = false) {
  load();
  if (!findColor(productId, colorId)?.inStock) return; // нет в наличии
  const exists = state.items.some((i) => i.productId === productId && i.colorId === colorId);
  const items = exists
    ? state.items.map((i) => (i.productId === productId && i.colorId === colorId ? { ...i, qty: Math.min(i.qty + 1, 20) } : i))
    : [...state.items, { productId, colorId, qty: 1 }];
  commit({ items, open: openCart || state.open });
}

export function changeQty(productId: string, colorId: ColorId, delta: number) {
  load();
  const items = state.items
    .map((i) => (i.productId === productId && i.colorId === colorId ? { ...i, qty: Math.min(i.qty + delta, 20) } : i))
    .filter((i) => i.qty > 0);
  commit({ ...state, items });
}

export function removeFromCart(productId: string, colorId: ColorId) {
  load();
  commit({ ...state, items: state.items.filter((i) => !(i.productId === productId && i.colorId === colorId)) });
}

export function clearCart() {
  load();
  commit({ ...state, items: [] });
}

export function setCartOpen(open: boolean) {
  load();
  state = { ...state, open };
  listeners.forEach((l) => l());
}

function subscribe(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}

function getSnapshot() {
  load();
  return state;
}

export function useCart() {
  const s = useSyncExternalStore(subscribe, getSnapshot, () => EMPTY);
  return { ...s, ...computeTotals(s.items) };
}

export interface CartLine {
  productId: string;
  colorId: ColorId;
  qty: number;
  category: ProductCategory;
  name: string;
  title: string;
  colorName: string;
  unitPrice: number;
  photo: string | null;
}

export function computeTotals(items: CartItem[]) {
  const lines: CartLine[] = items.flatMap((i) => {
    const p = products.find((x) => x.id === i.productId);
    const c = p?.colors.find((x) => x.id === i.colorId);
    const price = PRICES_RUB[i.productId];
    if (!p || !c || price == null) return [];
    return [{ ...i, category: p.category, name: p.name, title: p.volumeL ? `${p.name} · ${p.volumeL} л` : p.name, colorName: c.name, unitPrice: price, photo: c.photos[0] ?? null }];
  });
  const count = lines.reduce((n, l) => n + l.qty, 0);
  const subtotal = lines.reduce((n, l) => n + l.qty * l.unitPrice, 0);
  // скидка считается отдельно для каждого типа товара: от 2 сумок — на сумки, от 2 пуфов — на пуфы
  let discount = 0;
  const discountedCategories: ProductCategory[] = [];
  const upsell: ProductCategory[] = [];
  for (const cat of ['bag', 'pouf'] as const) {
    const part = lines.filter((l) => l.category === cat);
    const qty = part.reduce((n, l) => n + l.qty, 0);
    if (qty >= SHOP.discountFromQty) {
      discountedCategories.push(cat);
      discount += Math.round((part.reduce((n, l) => n + l.qty * l.unitPrice, 0) * SHOP.discountPercent) / 100);
    } else if (qty > 0) upsell.push(cat);
  }
  return { lines, count, subtotal, discount, discounted: discountedCategories.length > 0, discountedCategories, upsell, total: subtotal - discount };
}

export const rub = (v: number) => `${v.toLocaleString('ru-RU')} ₽`;
