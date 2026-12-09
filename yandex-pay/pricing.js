/**
 * Пересчёт заказа на сервере. Клиенту не доверяем: цены, скидка, наличие и доставка считаются здесь
 * по data/*.json (генерируются из сайта скриптом sync.cjs). Формула доставки повторяет src/lib/shipping.ts —
 * совпадение проверяет test.cjs.
 */
const catalog = require('./data/catalog.json');
const T = require('./data/tariffs.json');
const geo = require('./data/cities.json');

class OrderError extends Error {
  constructor(code, message) {
    super(message);
    this.code = code;
  }
}

const norm = (s) => String(s).toLowerCase().replace(/ё/g, 'е').replace(/[^a-zа-я0-9 -]/g, ' ').replace(/\s+/g, ' ').trim();

/** Место доставки: координаты берём только из своего справочника. */
function resolvePlace(input) {
  const name = String(input?.name ?? '').trim().slice(0, 60);
  const region = String(input?.region ?? '');
  if (!name || !region) throw new OrderError('BAD_PLACE', 'Не указан город доставки');
  if (input.exact === false) {
    const r = geo.regions.find((x) => x[0] === region);
    if (!r) throw new OrderError('BAD_PLACE', 'Неизвестный регион');
    return { name, region, lat: r[1], lon: r[2], exact: false };
  }
  const c = geo.cities.find((x) => x[0] === name && x[1] === region);
  if (!c) throw new OrderError('BAD_PLACE', 'Город не найден в справочнике');
  return { name, region, lat: c[2], lon: c[3], exact: true };
}

function needsManualQuote(place) {
  const q = T.manualQuote;
  const name = norm(place.name);
  if (q.regions.includes(place.region)) return true;
  if (q.cities.some((c) => norm(c) === name)) return true;
  return !place.exact && q.unknownPlaceRegions.includes(place.region);
}

function distanceKm(lat1, lon1, lat2, lon2) {
  const rad = (d) => (d * Math.PI) / 180;
  const a = Math.sin(rad(lat2 - lat1) / 2) ** 2 + Math.cos(rad(lat1)) * Math.cos(rad(lat2)) * Math.sin(rad(lon2 - lon1) / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.sqrt(a));
}

function baseByDistance(km) {
  const pts = T.curve;
  if (km <= pts[0][0]) return pts[0][1];
  for (let i = 1; i < pts.length; i++) {
    const [x1, y1] = pts[i];
    const [x0, y0] = pts[i - 1];
    if (km <= x1) return y0 + ((y1 - y0) * (km - x0)) / (x1 - x0);
  }
  const [x1, y1] = pts[pts.length - 1];
  const [x0, y0] = pts[pts.length - 2];
  return y1 + ((y1 - y0) / (x1 - x0)) * (km - x1);
}

function shippingPrice(place, weightG, carrierId) {
  const c = T.carriers[carrierId];
  if (!c) throw new OrderError('BAD_DELIVERY', 'Неизвестная служба доставки');
  const km = distanceKm(T.origin.lat, T.origin.lon, place.lat, place.lon);
  const extra = Math.max(0, weightG / 1000 - T.baseKg) * (T.extraPerKg.fixed + T.extraPerKg.perKm * km);
  const mult = T.cityMultipliers[place.name] ?? T.regionMultipliers[place.region] ?? 1;
  const price = Math.max(T.minPrice, (baseByDistance(km) + extra) * mult * c.mult + c.add);
  return Math.ceil(price / T.rounding) * T.rounding;
}

/** Строит проверенный заказ: позиции, скидка, доставка, итог. */
function priceOrder(body) {
  const raw = Array.isArray(body?.items) ? body.items : [];
  if (raw.length === 0 || raw.length > 20) throw new OrderError('BAD_ITEMS', 'Корзина пуста или слишком большая');
  const lines = raw.map((i) => {
    const p = catalog.products[i?.productId];
    const color = p?.colors[i?.colorId];
    const qty = Number(i?.qty);
    if (!p || !color || !Number.isInteger(qty) || qty < 1 || qty > 20) throw new OrderError('BAD_ITEMS', 'Неверный состав корзины');
    if (!color.inStock) throw new OrderError('OUT_OF_STOCK', `${p.title}, ${color.name} — нет в наличии`);
    return { productId: i.productId, title: p.title, receiptName: p.receiptName, category: p.category, colorName: color.name, qty, price: p.price };
  });
  const count = lines.reduce((n, l) => n + l.qty, 0);
  if (count > 20) throw new OrderError('BAD_ITEMS', 'Не больше 20 товаров в одном заказе');
  // скидка считается отдельно для каждого типа товара (сумки / пуфы), как на сайте
  const perCategory = {};
  for (const l of lines) perCategory[l.category] = (perCategory[l.category] || 0) + l.qty;
  const discounted = Object.values(perCategory).some((n) => n >= catalog.discountFromQty);
  // цена за штуку со скидкой — в копейках, чтобы сумма чека сходилась с суммой платежа
  for (const l of lines) l.unitKop = Math.round(l.price * (perCategory[l.category] >= catalog.discountFromQty ? 100 - catalog.discountPercent : 100));

  const place = resolvePlace(body.place);
  if (needsManualQuote(place)) throw new OrderError('MANUAL_QUOTE', 'Для этого направления нужен ручной расчёт доставки');
  const weightG = lines.reduce((n, l) => n + l.qty * (T.weightG[l.productId] ?? 0), 0) + T.packagingG;
  const delivery = shippingPrice(place, weightG, body.delivery);
  // сайт присылает цену доставки, которую увидел покупатель: списываем только её же
  if (Number(body.shippingPrice) !== delivery) {
    throw new OrderError('PRICE_CHANGED', 'Стоимость доставки изменилась. Обновите страницу и повторите.');
  }
  const goodsKop = lines.reduce((n, l) => n + l.unitKop * l.qty, 0);
  return {
    lines,
    discounted,
    place,
    deliveryName: catalog.delivery[body.delivery],
    delivery,
    totalKop: goodsKop + delivery * 100,
  };
}

module.exports = { priceOrder, shippingPrice, needsManualQuote, resolvePlace, OrderError };
