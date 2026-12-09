/**
 * Проверка функции без банка и Telegram (все внешние запросы подменяются):
 *   node yandex-pay/test.cjs
 */
const assert = require('assert');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const { build, load } = require('./sync.cjs');

let passed = 0;
const siteWeight = (site, its) => site.parcelWeightG(its);
const ok = (name) => {
  passed++;
  console.log('  ✓', name);
};

(async () => {
  // 1) data/ соответствует сайту
  for (const [name, text] of Object.entries(build())) {
    assert.strictEqual(fs.readFileSync(path.join(__dirname, 'data', name), 'utf8'), text, `data/${name} устарел: node yandex-pay/sync.cjs`);
  }
  ok('data/ совпадает с src/');

  const server = require('./pricing');
  const site = load('lib/shipping.ts');
  const geo = require('./data/cities.json');

  // 2) расчёт доставки на сервере = расчёт на сайте (все города и регионы, разный вес)
  let n = 0;
  const places = [
    ...geo.cities.map(([name, region, lat, lon]) => ({ name, region, lat, lon, exact: true })),
    ...geo.regions.map(([region, lat, lon]) => ({ name: 'Деревня', region, lat, lon, exact: false })),
  ];
  for (const place of places) {
    for (const w of [300, 700, 2100]) {
      const est = site.estimateShipping(place, w);
      for (const id of ['yandex', 'wb', 'ozon']) {
        assert.strictEqual(server.shippingPrice(place, w, id), est.byCarrier[id], `${place.name} ${place.region} ${w} ${id}`);
        n++;
      }
    }
    assert.strictEqual(server.needsManualQuote(place), site.needsManualQuote(place), place.name);
  }
  ok(`доставка сервер = сайт (${n} расчётов)`);

  // 3) заказ: скидка, наличие, подмена цены, дальние направления
  const moscow = { name: 'Москва', region: 'Москва', exact: true };
  const mPlace = server.resolvePlace(moscow);
  const items = [
    { productId: 'model-s', colorId: 'khaki', qty: 1 },
    { productId: 'model-m', colorId: 'grey', qty: 1 },
  ];
  const ship = server.shippingPrice(mPlace, 200 + 250 + 100, 'yandex');
  const good = { items, place: moscow, delivery: 'yandex', shippingPrice: ship, name: 'Иванов Иван Иванович', phone: '8 999 000-00-00', email: 'a@example.com', address: 'ул. Ленина 15', consent: true };
  const order = server.priceOrder(good);
  assert.strictEqual(order.totalKop, (2090 + 2375 + ship) * 100);
  ok('скидка 5% от 2 шт. и итог считаются на сервере');
  assert.strictEqual(server.priceOrder({ ...good, items: [items[0]], shippingPrice: server.shippingPrice(mPlace, 300, 'yandex') }).lines[0].unitKop, 220000);
  ok('на 1 сумку скидки нет');
  // пуфы: скидка 5% от 2 шт. отдельно от сумок; корзина сайта и сервер считают одинаково
  const cart = load('lib/cart.ts');
  const wOf = (its) => its.reduce((w, i) => w + i.qty * { 'model-s': 200, 'model-m': 250, pouf: 1000 }[i.productId], 100);
  const combos = {
    '1 пуф': [{ productId: 'pouf', colorId: 'chocolate', qty: 1 }],
    '2 пуфа': [{ productId: 'pouf', colorId: 'chocolate', qty: 1 }, { productId: 'pouf', colorId: 'cognac', qty: 1 }],
    '3 пуфа в одной позиции': [{ productId: 'pouf', colorId: 'black', qty: 3 }],
    'сумка + пуф': [items[0], { productId: 'pouf', colorId: 'black', qty: 1 }],
    '2 сумки + 1 пуф': [...items, { productId: 'pouf', colorId: 'black', qty: 1 }],
    '2 сумки + 2 пуфа': [...items, { productId: 'pouf', colorId: 'cognac', qty: 2 }],
    '1 сумка + 2 пуфа': [items[0], { productId: 'pouf', colorId: 'chocolate', qty: 2 }],
  };
  const expectedGoods = { '1 пуф': 1800, '2 пуфа': 3420, '3 пуфа в одной позиции': 5130, 'сумка + пуф': 2200 + 1800, '2 сумки + 1 пуф': 2090 + 2375 + 1800, '2 сумки + 2 пуфа': 2090 + 2375 + 3420, '1 сумка + 2 пуфа': 2200 + 3420 };
  for (const [name, its] of Object.entries(combos)) {
    const ship2 = server.shippingPrice(mPlace, wOf(its), 'yandex');
    const o = server.priceOrder({ ...good, items: its, shippingPrice: ship2 });
    assert.strictEqual(o.totalKop, (expectedGoods[name] + ship2) * 100, name);
    assert.strictEqual(cart.computeTotals(its).total, expectedGoods[name], `сайт: ${name}`);
    assert.strictEqual(siteWeight(site, its), wOf(its), `вес: ${name}`);
  }
  assert.ok(server.priceOrder({ ...good, items: combos['2 пуфа'], shippingPrice: server.shippingPrice(mPlace, wOf(combos['2 пуфа']), 'yandex') }).lines.every((l) => l.unitKop === 171000));
  ok('пуфы: скидка 5% от 2 шт. отдельно от сумок, сайт = сервер, вес посылки');
  assert.throws(() => server.priceOrder({ ...good, shippingPrice: 1 }), { code: 'PRICE_CHANGED' });
  assert.throws(() => server.priceOrder({ ...good, items: [{ productId: 'model-s', colorId: 'grey', qty: 1 }] }), { code: 'BAD_ITEMS' });
  assert.throws(() => server.priceOrder({ ...good, items: [{ ...items[0], qty: -1 }] }), { code: 'BAD_ITEMS' });
  assert.throws(() => server.priceOrder({ ...good, place: { name: 'Норильск', region: 'Красноярский край', exact: true } }), { code: 'MANUAL_QUOTE' });
  assert.throws(() => server.priceOrder({ ...good, place: { name: 'норильск', region: 'Красноярский край', exact: false } }), { code: 'MANUAL_QUOTE' });
  assert.throws(() => server.priceOrder({ ...good, items: [{ productId: 'model-s', colorId: 'black', qty: 1 }] }), { code: 'OUT_OF_STOCK' });
  ok('подмена цены доставки, чужой цвет, дальние направления отклоняются');

  // 4) обработчик целиком с поддельным банком
  const { publicKey, privateKey } = crypto.generateKeyPairSync('rsa', { modulusLength: 2048 });
  const sent = { bank: null, tg: [], max: [] };
  let maxFails = false;
  let opStatus = 'APPROVED';
  let tgFails = false;
  global.fetch = async (url, init = {}) => {
    const json = (data, status = 200) => ({ ok: status < 300, status, text: async () => JSON.stringify(data), json: async () => data });
    if (url.endsWith('/keys/public')) return json(publicKey.export({ format: 'jwk' }));
    if (url.includes('/customers')) return json({ Data: { Customer: [{ customerCode: '111111111', customerType: 'Personal' }, { customerCode: '300000092', customerType: 'Business' }] } });
    if (url.includes('/retailers')) return json({ Data: { Retailer: [{ status: 'REG', isActive: true, merchantId: '200000000001056', paymentModes: ['sbp', 'card'] }] } });
    if (url.endsWith('/payments_with_receipt')) {
      sent.bank = JSON.parse(init.body);
      return json({ Data: { paymentLink: 'https://merch.tochka.com/order/?uuid=test', operationId: 'op-1' } });
    }
    if (url.includes('/payments/')) {
      if (url.endsWith('/unknown')) return json({ message: 'not found' }, 404);
      const d = sent.bank.Data;
      return json({ Data: { Operation: [{ status: opStatus, amount: d.amount, paymentLinkId: d.paymentLinkId, Client: d.Client, Items: d.Items }] } });
    }
    if (url.includes('api.telegram.org')) {
      if (tgFails) return json({}, 500);
      sent.tg.push(JSON.parse(init.body));
      return json({ ok: true });
    }
    throw new Error('неожиданный запрос ' + url);
  };
  Object.assign(process.env, { TOCHKA_JWT: 'test', TG_BOT_TOKEN: 'test', TG_ADMIN_CHAT_ID: '1', ALLOWED_ORIGIN: 'https://vakupoof.ru', MAX_BOT_TOKEN: 'max-test', MAX_ADMIN_USER_ID: '42' });
  const { handler, _test } = require('./index');
  _test.transport.postToMax = async (url, headers, body) => {
    assert.strictEqual(url, 'https://platform-api2.max.ru/messages?user_id=42');
    assert.strictEqual(headers.Authorization, 'max-test');
    if (maxFails) return { status: 500, text: 'fail' };
    sent.max.push(JSON.parse(body));
    return { status: 200, text: '{}' };
  };
  const call = async (body, extra = {}) => {
    const r = await handler({ httpMethod: 'POST', headers: { Origin: 'https://vakupoof.ru' }, body, ...extra });
    return { status: r.statusCode, data: JSON.parse(r.body) };
  };

  const created = await call(JSON.stringify(good));
  assert.strictEqual(created.status, 200, JSON.stringify(created.data));
  const d = sent.bank.Data;
  assert.strictEqual(created.data.paymentUrl, 'https://merch.tochka.com/order/?uuid=test');
  assert.strictEqual(d.customerCode, '300000092');
  assert.deepStrictEqual(d.paymentMode, ['sbp', 'card']); // tinkoff не подключён у точки
  assert.strictEqual(d.taxSystemCode, 'usn_income');
  assert.ok(d.Items.every((i) => i.vatType === 'none' && i.name.length <= 256));
  assert.strictEqual(Math.round(d.Items.reduce((s, i) => s + i.amount * i.quantity, 0) * 100), Math.round(d.amount * 100));
  assert.strictEqual(d.Client.phone, '+79990000000');
  assert.ok(d.paymentLinkId.length <= 45 && d.purpose.length <= 140);
  ok('платёж: код клиента, точка, чек (УСН, без НДС), сумма = сумме позиций');

  assert.strictEqual((await call(JSON.stringify(good), { headers: { Origin: 'https://evil.example' } })).status, 403);
  assert.strictEqual((await call('{')).status, 400);
  assert.strictEqual((await call(JSON.stringify({ ...good, consent: false }))).status, 400);
  assert.strictEqual((await call(JSON.stringify({ ...good, email: 'нет' }))).status, 400);
  ok('чужой сайт, плохой JSON, без согласия, без email — отказ');

  const sign = (payload, key = privateKey) => {
    const part = (o) => Buffer.from(JSON.stringify(o)).toString('base64url');
    const head = `${part({ alg: 'RS256', typ: 'JWT' })}.${part(payload)}`;
    return `${head}.${crypto.sign('RSA-SHA256', Buffer.from(head), key).toString('base64url')}`;
  };
  const hook = { webhookType: 'acquiringInternetPayment', status: 'APPROVED', operationId: 'op-1', paymentType: 'sbp' };
  const wh = { queryStringParameters: { action: 'webhook' }, headers: {} };

  const forged = crypto.generateKeyPairSync('rsa', { modulusLength: 2048 }).privateKey;
  assert.strictEqual((await call(sign(hook, forged), wh)).status, 200);
  assert.strictEqual(sent.tg.length + sent.max.length, 0);
  ok('поддельный webhook отклонён, ничего не отправлено');

  // проверка доступности адреса при регистрации
  for (const probe of ['', '{}', 'test', JSON.stringify(hook)]) {
    assert.strictEqual((await call(probe, wh)).status, 200);
  }
  for (const httpMethod of ['GET', 'HEAD']) {
    assert.strictEqual((await call('', { ...wh, httpMethod })).status, 200);
  }
  assert.strictEqual(sent.tg.length + sent.max.length, 0);
  ok('пробные запросы к webhook → 200 без сообщений');

  assert.strictEqual((await call(sign(hook), wh)).status, 200);
  const text = sent.max[0].text;
  assert.strictEqual(sent.tg[0].text, text);
  for (const piece of ['✅ ОПЛАЧЕНО!', 'Иванов Иван Иванович', '+79990000000', 'a@example.com', 'Яндекс Доставка', 'ул. Ленина 15', 'Model M']) {
    assert.ok(text.includes(piece), 'в сообщении нет: ' + piece);
  }
  ok('оплата → сообщение в MAX (и дубль в Telegram) со всеми данными');

  assert.strictEqual((await call(Buffer.from(sign(hook)).toString('base64'), { ...wh, isBase64Encoded: true })).status, 200);
  assert.strictEqual((await call(sign({ ...hook, operationId: 'unknown' }), wh)).status, 200);
  opStatus = 'CREATED';
  const before = sent.tg.length;
  assert.strictEqual((await call(sign(hook), wh)).status, 200);
  assert.strictEqual(sent.tg.length, before);
  opStatus = 'APPROVED';
  tgFails = true;
  assert.strictEqual((await call(sign(hook), wh)).status, 200);
  const had = sent.max.length;
  assert.strictEqual((await call(sign(hook), wh)).status, 200);
  assert.strictEqual(sent.max.length, had + 1); // Telegram лежит — MAX доставлен
  maxFails = true;
  assert.strictEqual((await call(sign(hook), wh)).status, 200);
  ok('base64, тестовый webhook, неоплаченная операция, сбой Telegram и MAX — всегда 200');

  assert.strictEqual(_test.safe(new Error('x a@b.ru +79990000000')), 'x [email] [номер]');
  ok('в логах нет email и телефонов');

  delete process.env.SITE_URL;
  for (const value of [undefined, '', 'vakupoof.ru', 'https://vakupoof.ru/', 'http://vakupoof.ru']) {
    if (value === undefined) delete process.env.ALLOWED_ORIGIN;
    else process.env.ALLOWED_ORIGIN = value;
    const built = require('./index.js')._test.siteUrl();
    assert.strictEqual(built, 'https://vakupoof.ru', `ALLOWED_ORIGIN=${value} → ${built}`);
  }
  ok('адрес возврата всегда полный https');

  console.log(`\nВсе проверки пройдены: ${passed}`);
})().catch((e) => {
  console.error('\nПРОВАЛ:', e.message);
  process.exit(1);
});
