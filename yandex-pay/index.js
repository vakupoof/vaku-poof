/**
 * Vaku Poof — оплата через Точка Банк (интернет-эквайринг + чеки 54-ФЗ). Yandex Cloud Functions, Node.js 20.
 *
 *   POST <url>                    — создать ссылку на оплату (вызывает сайт);
 *   POST <url>?action=webhook     — уведомление Точки об оплате → сообщение в Telegram.
 *
 * Секреты только в переменных окружения функции (см. README.md). В коде их нет и быть не должно.
 */
const crypto = require('crypto');
const { priceOrder, OrderError } = require('./pricing');

const API = () => process.env.TOCHKA_API_BASE || 'https://enter.tochka.com/uapi';
const PUBLIC_KEY_URL = 'https://enter.tochka.com/doc/openapi/static/keys/public';
const WANTED_MODES = ['sbp', 'card', 'tinkoff'];

/** Полный https-адрес из переменной окружения («vakupoof.ru», с «/» на конце или пусто — тоже годится). */
function httpsOrigin(...values) {
  for (const value of [...values, 'https://vakupoof.ru']) {
    const host = String(value || '').trim().replace(/^["']|["']$/g, '').replace(/^https?:\/\//i, '');
    if (!host) continue;
    try {
      const url = new URL(`https://${host}`);
      if (url.hostname.includes('.')) return url.origin;
    } catch {
      /* пробуем следующий */
    }
  }
}
const siteUrl = () => httpsOrigin(process.env.SITE_URL, process.env.ALLOWED_ORIGIN);
const allowedOrigin = () => httpsOrigin(process.env.ALLOWED_ORIGIN);

const cache = {}; // живёт, пока «тёплый» экземпляр функции

/* ---------- Точка.API ---------- */

async function tochka(path, init = {}) {
  const res = await fetch(API() + path, {
    ...init,
    headers: { Authorization: `Bearer ${process.env.TOCHKA_JWT}`, 'Content-Type': 'application/json' },
    signal: AbortSignal.timeout(15000),
  });
  const text = await res.text();
  if (!res.ok) throw new Error(`Tochka ${path} → HTTP ${res.status}: ${text.slice(0, 600)}`);
  return JSON.parse(text);
}

async function customerCode() {
  if (process.env.TOCHKA_CUSTOMER_CODE) return process.env.TOCHKA_CUSTOMER_CODE;
  if (!cache.customerCode) {
    const { Data } = await tochka('/open-banking/v1.0/customers');
    const business = Data.Customer.find((c) => c.customerType === 'Business');
    if (!business) throw new Error('В ответе Get Customers List нет клиента customerType=Business');
    cache.customerCode = business.customerCode;
  }
  return cache.customerCode;
}

/** Торговая точка: merchantId и доступные способы оплаты. */
async function retailer(code) {
  if (!cache.retailer) {
    const { Data } = await tochka(`/acquiring/v1.0/retailers?customerCode=${encodeURIComponent(code)}`);
    const wanted = process.env.TOCHKA_MERCHANT_ID;
    const found = wanted
      ? Data.Retailer.find((r) => r.merchantId === wanted)
      : Data.Retailer.find((r) => r.status === 'REG' && String(r.isActive) === 'true');
    if (!found && !wanted) throw new Error('Нет активной зарегистрированной торговой точки (status=REG, isActive)');
    cache.retailer = found || { merchantId: wanted, paymentModes: WANTED_MODES };
  }
  return cache.retailer;
}

/* ---------- Проверка данных покупателя ---------- */

function cleanText(value, max) {
  return String(value ?? '').replace(/\s+/g, ' ').trim().slice(0, max);
}

function readClient(body) {
  const name = cleanText(body.name, 120);
  const email = cleanText(body.email, 120);
  const address = cleanText(body.address, 140);
  const digits = String(body.phone ?? '').replace(/\D/g, '');
  const phone = digits.length === 11 && /^[78]/.test(digits) ? '+7' + digits.slice(1) : digits.length === 10 ? '+7' + digits : '';
  if (name.length < 5) throw new OrderError('BAD_CLIENT', 'Укажите ФИО полностью');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) throw new OrderError('BAD_CLIENT', 'Проверьте email — на него придёт чек');
  if (!phone) throw new OrderError('BAD_CLIENT', 'Проверьте номер телефона');
  if (address.length < 4) throw new OrderError('BAD_CLIENT', 'Укажите адрес ПВЗ');
  if (body.consent !== true) throw new OrderError('BAD_CLIENT', 'Нужно согласие с офертой и политикой');
  return { name, email, phone, address };
}

/* ---------- Создание платежа ---------- */

function buildPayment(order, client, code, shop, origin) {
  const orderId = `VP-${Date.now().toString(36)}-${crypto.randomBytes(3).toString('hex')}`.toUpperCase();
  const common = { vatType: 'none', paymentMethod: process.env.PAYMENT_METHOD || 'full_payment', measure: 'шт.' };
  const items = order.lines.map((l) => ({
    ...common,
    name: `Вакуумная сумка Vaku Poof ${l.title}, ${l.colorName}`.slice(0, 256),
    amount: l.unitKop / 100,
    quantity: l.qty,
    paymentObject: 'goods',
  }));
  // служба, город и адрес ПВЗ — в строке доставки: так они попадают в чек и в уведомление об оплате без базы данных
  const city = (order.place.exact ? 'г. ' : '') + order.place.name + (order.place.region !== order.place.name ? `, ${order.place.region}` : '');
  items.push({
    ...common,
    name: `Доставка: ${order.deliveryName}; ${city}; ${client.address}`.slice(0, 256),
    amount: order.delivery,
    quantity: 1,
    paymentObject: 'service',
  });
  const modes = WANTED_MODES.filter((m) => !shop.paymentModes || shop.paymentModes.includes(m));
  return {
    orderId,
    body: {
      Data: {
        customerCode: code,
        merchantId: shop.merchantId,
        amount: order.totalKop / 100,
        purpose: `Заказ ${orderId}: вакуумные сумки Vaku Poof с доставкой`.slice(0, 140),
        paymentMode: modes.length ? modes : ['sbp', 'card'],
        paymentLinkId: orderId,
        redirectUrl: `${origin}/?payment=success&order=${orderId}`,
        failRedirectUrl: `${origin}/?payment=fail&order=${orderId}`,
        taxSystemCode: 'usn_income',
        Client: { name: client.name, email: client.email, phone: client.phone },
        Items: items,
      },
    },
  };
}

async function createPayment(body) {
  const order = priceOrder(body);
  const client = readClient(body);
  const code = await customerCode();
  const shop = await retailer(code);
  const { orderId, body: payload } = buildPayment(order, client, code, shop, siteUrl());
  const { Data } = await tochka('/acquiring/v1.0/payments_with_receipt', { method: 'POST', body: JSON.stringify(payload) });
  console.log(JSON.stringify({ event: 'payment_created', orderId, operationId: Data.operationId, amount: payload.Data.amount }));
  return { paymentUrl: Data.paymentLink, orderId, amount: payload.Data.amount };
}

/* ---------- Webhook ---------- */

/** Тело webhook — JWT (RS256), подписанный Точкой. Непроверенным данным не верим. */
async function verifyJwt(token) {
  const parts = String(token).trim().split('.');
  if (parts.length !== 3) throw new Error('not a JWT');
  const [head, payload, signature] = parts;
  if (JSON.parse(Buffer.from(head, 'base64url')).alg !== 'RS256') throw new Error('unexpected alg');
  if (!cache.publicKey) {
    const res = await fetch(PUBLIC_KEY_URL, { signal: AbortSignal.timeout(10000) });
    if (!res.ok) throw new Error(`public key HTTP ${res.status}`);
    const jwk = await res.json();
    cache.publicKey = crypto.createPublicKey({ key: jwk.keys ? jwk.keys[0] : jwk, format: 'jwk' });
  }
  const ok = crypto.verify('RSA-SHA256', Buffer.from(`${head}.${payload}`), cache.publicKey, Buffer.from(signature, 'base64url'));
  if (!ok) throw new Error('bad signature');
  return JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
}

function paidMessage(op, hook) {
  const items = (op.Items || []).map((i) => `• ${i.name} — ${i.quantity} × ${i.amount} ₽`);
  return [
    '✅ ОПЛАЧЕНО!',
    `Сумма: ${op.amount} ₽${hook.paymentType ? ` (${hook.paymentType})` : ''}`,
    `Заказ: ${op.paymentLinkId || hook.paymentLinkId || '—'}`,
    '',
    ...items,
    '',
    `ФИО: ${op.Client?.name || '—'}`,
    `Телефон: ${op.Client?.phone || '—'}`,
    `Email: ${op.Client?.email || '—'}`,
  ].join('\n');
}

async function notify(text) {
  const base = process.env.TG_API_BASE || 'https://api.telegram.org';
  const res = await fetch(`${base}/bot${process.env.TG_BOT_TOKEN}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chat_id: process.env.TG_ADMIN_CHAT_ID, text: text.slice(0, 4000), disable_web_page_preview: true }),
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`Telegram HTTP ${res.status}`);
}

/**
 * Отвечаем банку всегда 200 (иначе он не регистрирует адрес). Защита — не в коде ответа:
 * сообщение уходит, только если подпись верна и сам банк подтвердил оплату (APPROVED).
 */
async function webhook(rawBody) {
  let hook;
  try {
    hook = await verifyJwt(rawBody.trim().replace(/^"|"$/g, ''));
  } catch (e) {
    console.log('webhook пропущен:', e.message);
    return;
  }
  if (hook.webhookType !== 'acquiringInternetPayment' || hook.status !== 'APPROVED') return;

  // источник правды — сама операция в банке
  let op;
  try {
    const { Data } = await tochka(`/acquiring/v1.0/payments/${encodeURIComponent(hook.operationId)}`);
    op = Data.Operation[0];
  } catch (e) {
    console.error('не удалось получить операцию', hook.operationId, e.message);
    return;
  }
  if (!op || op.status !== 'APPROVED') return;

  // банк повторять не будет (мы отвечаем 200), поэтому повторяем сами
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      await notify(paidMessage(op, hook));
      return;
    } catch (e) {
      console.error(`ОПЛАЧЕНО, НО TELEGRAM НЕ ОТПРАВЛЕН (попытка ${attempt}): заказ ${op.paymentLinkId}, операция ${hook.operationId}:`, e.message);
    }
  }
}

/* ---------- Точка входа ---------- */

function reply(status, data) {
  return {
    statusCode: status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Access-Control-Allow-Origin': allowedOrigin(),
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      Vary: 'Origin',
    },
    body: JSON.stringify(data),
  };
}

module.exports.handler = async (event) => {
  const raw = event.isBase64Encoded ? Buffer.from(event.body || '', 'base64').toString('utf8') : event.body || '';
  const query = event.queryStringParameters || {};
  console.log(JSON.stringify({ event: 'request', method: event.httpMethod, query, bytes: raw.length }));

  // webhook: любой метод и любое тело — всегда 200
  if (query.action === 'webhook') {
    const headers = { ...event.headers };
    delete headers.Authorization;
    console.log(JSON.stringify({ event: 'webhook', headers, body: raw.slice(0, 4000) }));
    try {
      if (event.httpMethod === 'POST' && raw.length <= 20000) await webhook(raw);
    } catch (e) {
      console.error('webhook: ошибка обработки', e.message);
    }
    return reply(200, { ok: true });
  }

  if (event.httpMethod === 'OPTIONS') return reply(204, {});
  if (event.httpMethod !== 'POST') return reply(405, { error: 'METHOD', message: 'Только POST' });
  if (raw.length > 20000) return reply(413, { error: 'TOO_LARGE', message: 'Слишком большой запрос' });

  const origin = event.headers?.Origin || event.headers?.origin;
  if (origin !== allowedOrigin()) return reply(403, { error: 'ORIGIN', message: 'Запрос не с сайта магазина' });
  if (!process.env.TOCHKA_JWT) return reply(503, { error: 'NOT_CONFIGURED', message: 'Онлайн-оплата ещё не настроена' });

  let body;
  try {
    body = JSON.parse(raw);
  } catch {
    return reply(400, { error: 'BAD_JSON', message: 'Неверный запрос' });
  }
  try {
    return reply(200, await createPayment(body));
  } catch (e) {
    if (e instanceof OrderError) return reply(400, { error: e.code, message: e.message });
    console.error('create payment failed:', e.message);
    return reply(502, { error: 'BANK', message: 'Банк не принял запрос. Оформите заказ через мессенджер.' });
  }
};

module.exports._test = { cache, buildPayment, paidMessage, siteUrl };
