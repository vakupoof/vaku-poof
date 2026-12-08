import { SHIPPING } from '@/config/shipping';
import type { DeliveryId } from '@/config/shop';

/** Выбранное место доставки. exact=false — населённого пункта нет в справочнике, считаем по центру выбранной области. */
export interface Place {
  name: string;
  region: string;
  lat: number;
  lon: number;
  exact: boolean;
}

interface CityRow {
  name: string;
  region: string;
  lat: number;
  lon: number;
  pop: number;
  key: string; // нормализованное имя для поиска
}

export interface CityIndex {
  cities: CityRow[];
  regions: { name: string; lat: number; lon: number }[];
}

const norm = (s: string) => s.toLowerCase().replace(/ё/g, 'е').replace(/[^a-zа-я0-9 -]/g, ' ').replace(/\s+/g, ' ').trim();

let loading: Promise<CityIndex> | null = null;

/** Справочник грузится отдельным куском при первом открытии корзины (≈100 КБ), локально, без внешних API. */
export function loadCities(): Promise<CityIndex> {
  if (!loading) {
    loading = import('@/data/cities.json').then((mod) => {
      const raw = mod.default as unknown as { cities: [string, string, number, number, number, number][]; regions: [string, number, number][] };
      return {
        cities: raw.cities.map(([name, region, lat, lon, pop]) => ({ name, region, lat, lon, pop, key: norm(name) })),
        regions: raw.regions.map(([name, lat, lon]) => ({ name, lat, lon })),
      };
    });
  }
  return loading;
}

/** Подсказки по вводу: сначала начало названия, затем начало слова и вхождение; внутри — по населению. */
export function searchCities(index: CityIndex, query: string, limit = 8): CityRow[] {
  const q = norm(query);
  if (q.length < 2) return [];
  const scored: { c: CityRow; rank: number }[] = [];
  for (const c of index.cities) {
    let rank = -1;
    if (c.key === q) rank = 0;
    else if (c.key.startsWith(q)) rank = 1;
    else if (c.key.includes(' ' + q) || c.key.includes('-' + q)) rank = 2;
    else if (q.length >= 3 && c.key.includes(q)) rank = 3;
    if (rank >= 0) scored.push({ c, rank });
  }
  scored.sort((a, b) => a.rank - b.rank || b.c.pop - a.c.pop);
  return scored.slice(0, limit).map((s) => s.c);
}

export function placeFromCity(c: { name: string; region: string; lat: number; lon: number }): Place {
  return { name: c.name, region: c.region, lat: c.lat, lon: c.lon, exact: true };
}

/** Дальнее / авиа-направление: нужен ручной расчёт, онлайн-оплату не предлагаем (см. SHIPPING.manualQuote). */
export function needsManualQuote(place: Place): boolean {
  const q = SHIPPING.manualQuote;
  const name = norm(place.name);
  if ((q.regions as readonly string[]).includes(place.region)) return true;
  if (q.cities.some((c) => norm(c) === name)) return true;
  return !place.exact && (q.unknownPlaceRegions as readonly string[]).includes(place.region);
}

/** Расстояние по прямой, км (гаверсинус). */
export function distanceKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371;
  const rad = (d: number) => (d * Math.PI) / 180;
  const dLat = rad(lat2 - lat1);
  const dLon = rad(lon2 - lon1);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(rad(lat1)) * Math.cos(rad(lat2)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(a));
}

function baseByDistance(km: number): number {
  const pts = SHIPPING.curve;
  if (km <= pts[0][0]) return pts[0][1];
  for (let i = 1; i < pts.length; i++) {
    const [x1, y1] = pts[i];
    const [x0, y0] = pts[i - 1];
    if (km <= x1) return y0 + ((y1 - y0) * (km - x0)) / (x1 - x0);
  }
  // дальше последней точки — продолжаем наклон последнего отрезка
  const [x1, y1] = pts[pts.length - 1];
  const [x0, y0] = pts[pts.length - 2];
  return y1 + ((y1 - y0) / (x1 - x0)) * (km - x1);
}

/** Вес посылки, г: сумки из корзины + упаковка. */
export function parcelWeightG(lines: { productId: string; qty: number }[]): number {
  return lines.reduce((n, l) => n + l.qty * (SHIPPING.weightG[l.productId] ?? 0), 0) + SHIPPING.packagingG;
}

export interface ShippingEstimate {
  km: number;
  kg: number;
  /** общий коэффициент региона/города (1 — обычное направление) */
  zoneMult: number;
  byCarrier: Record<DeliveryId, number>;
}

export function estimateShipping(place: Place, weightG: number): ShippingEstimate {
  const km = distanceKm(SHIPPING.origin.lat, SHIPPING.origin.lon, place.lat, place.lon);
  const kg = weightG / 1000;
  const extra = Math.max(0, kg - SHIPPING.baseKg) * (SHIPPING.extraPerKg.fixed + SHIPPING.extraPerKg.perKm * km);
  const zoneMult = SHIPPING.cityMultipliers[place.name] ?? SHIPPING.regionMultipliers[place.region] ?? 1;
  const raw = (baseByDistance(km) + extra) * zoneMult;
  const byCarrier = {} as Record<DeliveryId, number>;
  for (const id of Object.keys(SHIPPING.carriers) as DeliveryId[]) {
    const c = SHIPPING.carriers[id];
    const price = Math.max(SHIPPING.minPrice, raw * c.mult + c.add);
    byCarrier[id] = Math.ceil(price / SHIPPING.rounding) * SHIPPING.rounding;
  }
  return { km: Math.round(km), kg, zoneMult, byCarrier };
}
