/**
 * Переносит цены, наличие, тарифы доставки и справочник городов из сайта (src/) в yandex-pay/data/,
 * чтобы сервер пересчитывал заказ по тем же данным. Запуск после любой правки цен / тарифов / наличия:
 *   node yandex-pay/sync.cjs
 */
const fs = require('fs');
const path = require('path');
const ts = require(path.join(__dirname, '..', 'node_modules', 'typescript'));

const SRC = path.join(__dirname, '..', 'src');

/** Выполняет TS-модуль сайта (только простые конфиги без React). */
function load(rel) {
  const file = path.join(SRC, rel);
  const js = ts.transpileModule(fs.readFileSync(file, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  const mod = { exports: {} };
  const req = (id) => (id.startsWith('@/') ? load(id.slice(2) + '.ts') : require(id));
  new Function('exports', 'require', 'module', js)(mod.exports, req, mod);
  return mod.exports;
}

function build() {
  const { products } = load('data/products.ts');
  const { PRICES_RUB } = load('config/pricing.ts');
  const { SHOP, DELIVERY } = load('config/shop.ts');
  const { SHIPPING } = load('config/shipping.ts');
  const catalog = {
    discountFromQty: SHOP.discountFromQty,
    discountPercent: SHOP.discountPercent,
    delivery: Object.fromEntries(DELIVERY.map((d) => [d.id, d.name])),
    products: Object.fromEntries(
      products.map((p) => [
        p.id,
        {
          title: `${p.name} · ${p.volumeL} л`,
          category: p.category,
          // название позиции в чеке (без цвета)
          receiptName: p.category === 'pouf' ? `Пуф-органайзер Vaku Poof, экокожа, ${p.volumeL} л` : `Вакуумная сумка Vaku Poof ${p.name} · ${p.volumeL} л`,
          price: PRICES_RUB[p.id],
          colors: Object.fromEntries(p.colors.map((c) => [c.id, { name: c.name, inStock: c.inStock }])),
        },
      ]),
    ),
  };
  const cities = JSON.parse(fs.readFileSync(path.join(SRC, 'data', 'cities.json'), 'utf8'));
  return {
    'catalog.json': JSON.stringify(catalog, null, 1) + '\n',
    'tariffs.json': JSON.stringify(SHIPPING, null, 1) + '\n',
    'cities.json': JSON.stringify(cities) + '\n',
  };
}

module.exports = { build, load };

if (require.main === module) {
  const out = path.join(__dirname, 'data');
  fs.mkdirSync(out, { recursive: true });
  for (const [name, text] of Object.entries(build())) fs.writeFileSync(path.join(out, name), text);
  console.log('yandex-pay/data обновлён');
}
