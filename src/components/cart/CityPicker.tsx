'use client';

import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { loadCities, placeFromCity, searchCities, type CityIndex, type Place } from '@/lib/shipping';

interface Props {
  query: string;
  onQuery: (q: string) => void;
  place: Place | null;
  onPlace: (p: Place | null) => void;
  invalid?: boolean;
  /** грузить справочник, только когда корзина открыта */
  active: boolean;
  className: string;
}

/** Поле «Город / населённый пункт» с автоподсказками из локального справочника и запасным выбором области. */
export function CityPicker({ query, onQuery, place, onPlace, invalid, active, className }: Props) {
  const [index, setIndex] = useState<CityIndex | null>(null);
  const [focused, setFocused] = useState(false);
  const [hi, setHi] = useState(0);
  const [regionMode, setRegionMode] = useState(false);
  const listId = useId();
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (active && !index) loadCities().then(setIndex);
  }, [active, index]);

  const found = useMemo(() => (index && !place ? searchCities(index, query) : []), [index, query, place]);
  const showList = focused && !place && found.length > 0;
  const q = query.trim();

  const pick = (i: number) => {
    const c = found[i];
    if (!c) return;
    onPlace(placeFromCity(c));
    onQuery(c.name);
    setRegionMode(false);
    setFocused(false);
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (!showList) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHi((h) => Math.min(h + 1, found.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHi((h) => Math.max(h - 1, 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      pick(hi);
    } else if (e.key === 'Escape') {
      e.stopPropagation();
      setFocused(false);
    }
  };

  const onRegion = (name: string) => {
    const r = index?.regions.find((x) => x.name === name);
    if (!r || !q) return;
    onPlace({ name: q, region: r.name, lat: r.lat, lon: r.lon, exact: false });
  };

  return (
    <div ref={wrapRef} className="relative">
      <input
        value={query}
        onChange={(e) => {
          onQuery(e.target.value);
          if (place) onPlace(null);
          setHi(0);
        }}
        onFocus={() => setFocused(true)}
        onBlur={() => setTimeout(() => setFocused(false), 120)}
        onKeyDown={onKey}
        role="combobox"
        aria-expanded={showList}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-activedescendant={showList ? `${listId}-${hi}` : undefined}
        aria-label="Город / населённый пункт"
        aria-invalid={invalid}
        autoComplete="off"
        placeholder="Город / населённый пункт (начните вводить)"
        className={`${className} ${invalid ? 'border-red-500' : ''}`}
      />

      {showList && (
        <ul
          id={listId}
          role="listbox"
          className="absolute left-0 right-0 top-full z-20 mt-1 max-h-60 overflow-y-auto rounded-xl border border-ink/15 bg-white py-1 shadow-xl"
        >
          {found.map((c, i) => (
            <li
              key={`${c.name}-${c.region}`}
              id={`${listId}-${i}`}
              role="option"
              aria-selected={i === hi}
              onMouseDown={(e) => {
                e.preventDefault();
                pick(i);
              }}
              onMouseEnter={() => setHi(i)}
              className={`cursor-pointer px-4 py-2 text-[14px] leading-tight ${i === hi ? 'bg-bone' : ''}`}
            >
              <span className="font-medium">{c.name}</span>
              {c.region !== c.name && <span className="text-ink/50"> · {c.region}</span>}
            </li>
          ))}
        </ul>
      )}

      {place && (
        <p className="mt-1.5 text-[12px] leading-snug text-ink/55">
          {place.exact ? (
            <>
              {place.name}
              {place.region !== place.name && <> · {place.region}</>}
            </>
          ) : (
            <>
              {place.name} · {place.region} <span className="text-ink/40">(расчёт по центру области)</span>
            </>
          )}
        </p>
      )}

      {!place && q.length >= 2 && (
        <div className="mt-1.5 text-[12px] leading-snug text-ink/55">
          {!index ? (
            'Загружаем список городов…'
          ) : found.length === 0 || regionMode ? (
            <>
              {found.length === 0 && <span>Не нашли «{q}» в списке. </span>}
              <label className="mt-1 block">
                <span className="text-ink/70">Выберите область — рассчитаем по её центру:</span>
                <select
                  defaultValue=""
                  onChange={(e) => onRegion(e.target.value)}
                  aria-label="Область или регион"
                  className="mt-1 w-full rounded-xl border border-ink/15 bg-white px-3 py-2.5 text-[14px] text-ink outline-none focus:border-ink"
                >
                  <option value="" disabled>
                    Область / край / республика
                  </option>
                  {index.regions.map((r) => (
                    <option key={r.name} value={r.name}>
                      {r.name}
                    </option>
                  ))}
                </select>
              </label>
            </>
          ) : (
            <button type="button" onClick={() => setRegionMode(true)} className="underline underline-offset-2 hover:text-ink">
              Нет в списке? Выбрать область
            </button>
          )}
        </div>
      )}
    </div>
  );
}
