# Оплата на vakupoof.ru: Точка Банк + Yandex Cloud Functions

Функция создаёт ссылку на оплату с чеком 54-ФЗ (УСН «доходы», без НДС) и после оплаты пишет вам в Telegram.
Пока шаги ниже не выполнены, на сайте работает только заказ через мессенджер.

**Секреты (JWT банка, токен бота) вводите только в настройках функции. Не пишите их в файлы проекта и не присылайте в чат.**

## 0. Перед началом

- В Точке подключены **интернет-эквайринг** и сервис **«Чеки»**, торговая точка прошла проверку.
- Есть аккаунт [Yandex Cloud](https://console.yandex.cloud) с активным платёжным аккаунтом.
- Проверены тарифы доставки в `src/config/shipping.ts`: покупатель будет платить именно эти суммы.

## 1. JWT-ключ Точки

1. Интернет-банк → «Сервисы» → «Все сервисы» → «Интеграции и API» → «Создать JWT-ключ».
2. Разрешения: `MakeAcquiringOperation`, `ReadAcquiringData`, `ReadCustomerData`, `ManageWebhookData`.
3. Сохраните **JWT** и **client_id** (показан рядом) в менеджере паролей. Запишите, когда истекает ключ.

## 2. Telegram-бот для уведомлений

1. У [@BotFather](https://t.me/BotFather) команда `/newbot` → получите токен. Лучше отдельный бот, не тот, что для покупателей.
2. Напишите своему боту любое сообщение.
3. Откройте в браузере `https://api.telegram.org/bot<ТОКЕН>/getUpdates` и найдите `"chat":{"id":...}`. Это `TG_ADMIN_CHAT_ID`.

### Уведомления в MAX (основной канал)

Telegram из российского облака обычно недоступен, поэтому `TG_BOT_TOKEN` и `TG_ADMIN_CHAT_ID` необязательны (дубль).
Чтобы узнать `MAX_ADMIN_USER_ID`: запустите команду, вставьте токен и, пока она ждёт, напишите что-нибудь боту `id540128009310_bot` в MAX.

```powershell
$s = Read-Host 'MAX_BOT_TOKEN' -AsSecureString; $t = [Net.NetworkCredential]::new('', $s).Password.Trim(); [Net.ServicePointManager]::SecurityProtocol = 'Tls12'; try { $r = Invoke-RestMethod -Uri 'https://platform-api2.max.ru/updates?timeout=60' -Headers @{ Authorization = $t }; $ids = $r.updates | ForEach-Object { if ($_.user) { $_.user } else { $_.message.sender } } | Where-Object { $_.user_id }; if ($ids) { $ids | ForEach-Object { 'MAX_ADMIN_USER_ID = {0}   ({1} {2})' -f $_.user_id, $_.first_name, $_.name } } else { 'Событий нет: запустите ещё раз и напишите боту, пока команда ждёт' } } catch { $_.Exception.Message; $_.ErrorDetails.Message }; Remove-Variable s, t
```

Сертификат `certs/russian-trusted-root.pem` (корневой УЦ Минцифры) нужен для связи с `platform-api2.max.ru`; он входит в архив.

## 3. Архив с функцией

В PowerShell из корня проекта:

```powershell
node yandex-pay/sync.cjs
```

```powershell
node yandex-pay/test.cjs
```

```powershell
tar -a -c -f yandex-pay/yandex-pay-deploy.zip -C yandex-pay index.js pricing.js package.json data certs
```

Используйте именно `tar`: `Compress-Archive` в Windows PowerShell 5.1 портит пути внутри архива.

## 4. Создание функции

1. [Консоль Yandex Cloud](https://console.yandex.cloud) → ваш каталог → **Cloud Functions** → «Создать функцию», имя `vaku-pay`.
2. Среда выполнения **Node.js** версии 20 или новее (какая доступна).
3. Способ загрузки **ZIP-архив** → `yandex-pay/yandex-pay-deploy.zip`.
4. Точка входа: `index.handler`.
5. **Таймаут: 30 секунд** (по умолчанию слишком мало). Память: 128 МБ.
6. Переменные окружения:

| Имя | Значение |
|---|---|
| `TOCHKA_JWT` | ключ из шага 1 |
| `TG_BOT_TOKEN` | токен из шага 2 |
| `TG_ADMIN_CHAT_ID` | ваш chat id |
| `MAX_BOT_TOKEN` | токен бота MAX: уведомления об оплате |
| `MAX_ADMIN_USER_ID` | ваш числовой id в MAX (как узнать — ниже) |
| `ALLOWED_ORIGIN` | `https://vakupoof.ru` (без `/` в конце) |
| `SITE_URL` | необязательно: куда возвращать после оплаты, по умолчанию как `ALLOWED_ORIGIN` |
| `TOCHKA_CUSTOMER_CODE` | необязательно: функция получит сама |
| `TOCHKA_MERCHANT_ID` | необязательно: укажите, если торговых точек несколько |
| `PAYMENT_METHOD` | необязательно: признак расчёта в чеке, по умолчанию `full_payment` |

7. «Создать версию».
8. На вкладке «Обзор» включите **«Публичная функция»**.
9. Скопируйте ссылку для вызова: `https://functions.yandexcloud.net/<id>`.

## 5. Webhook в Точке

Выполните в PowerShell по очереди. Значения вводятся по запросу и не остаются в файлах.

```powershell
$jwt = Read-Host 'JWT'; $clientId = Read-Host 'client_id'; $fn = Read-Host 'Ссылка функции'
```

```powershell
Invoke-RestMethod -Method Put -Uri "https://enter.tochka.com/uapi/webhook/v1.0/$clientId" -Headers @{ Authorization = "Bearer $jwt" } -ContentType 'application/json' -Body (@{ webhooksList = @('acquiringInternetPayment'); url = "$($fn)?action=webhook" } | ConvertTo-Json)
```

Точка сразу шлёт пробное уведомление и регистрирует адрес, только если функция ответила 200 (на webhook она отвечает 200 всегда; в Telegram пишет только о подтверждённой банком оплате).
При ошибке посмотрите «Логи» функции.

## 6. Включение оплаты на сайте

Адрес `https://functions.yandexcloud.net/d4eq1abqah5jn340m9oh` уже прописан в `.github/workflows/deploy.yml`. Переменная ниже нужна, только если адрес изменится.

1. GitHub → репозиторий `vakupoof/vaku-poof` → Settings → Secrets and variables → Actions → вкладка **Variables** → «New repository variable».
2. Имя `PAYMENT_API_URL`, значение: ссылка функции **без** `?action=webhook`.
3. Код оплаты должен быть в `main`. Затем Actions → workflow деплоя → «Run workflow».

## 7. Проверка настоящим платежом

Песочница Точки не позволяет оплатить, поэтому проверка только боевая.

1. Оформите на сайте заказ на одну сумку с доставкой по Новосибирску и оплатите через СБП.
2. Должны прийти: сообщение «✅ ОПЛАЧЕНО!» в Telegram и чек на email.
3. Проверьте чек (позиции, «без НДС», УСН доходы) и сделайте возврат в интернет-банке.

## Если что-то не работает

| Что видно | Причина |
|---|---|
| «Запрос не с сайта магазина» | `ALLOWED_ORIGIN` не совпадает с адресом сайта |
| «Онлайн-оплата ещё не настроена» | не задан `TOCHKA_JWT` |
| «Банк не принял запрос» | см. логи функции: там ответ Точки (права ключа, торговая точка, «Чеки») |
| «Цена изменилась» | цены или тарифы на сайте и в функции разошлись: повторите шаг 3 и загрузите новую версию |
| Оплата прошла, сообщения нет | Telegram может быть недоступен из облака. Платёж виден в Точке, в логах функции — строка «ОПЛАЧЕНО, НО УВЕДОМЛЕНИЕ НЕ ОТПРАВЛЕНО». Можно задать `TG_API_BASE` (адрес своего прокси к Bot API) |

## После изменения цен, тарифов или наличия

Повторите шаг 3 и создайте новую версию функции с новым архивом (переменные окружения перенесите из прошлой версии).
Иначе сайт и функция посчитают по-разному, и оплата не пройдёт.

## Что обсудить с бухгалтером и юристом

- Деньги берутся до отправки. Обычно для этого нужен `PAYMENT_METHOD=full_prepayment` и второй (закрывающий) чек при передаче товара.
- Тексты оферты и политики на сайте черновые; в них нет адреса продавца.
- Уведомление Роскомнадзора об обработке персональных данных и передача данных заказа в Telegram.
