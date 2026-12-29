# مخبز حلويات النور

اتبنى بـ **Monga DB** من طلبك: "موقع مخبز حلويات النور: منتجات وأسعار ووحدة البيع"

القالب: furn (قالب معتمد من راكون)

## الملفات
- `index.html` — صفحة الموقع (القالب)
- `config.js` — لينك قاعدتك (جاهز)
- `app.js` — بيجيب البيانات من القاعدة ويرسمها
- `.env` — نفس اللينك على سيرفر

## التشغيل
افتح `index.html` في البراوزر — البيانات بتجيله من قاعدتك.

## على سيرفر
```
MONGA_DB_URL=https://monga-db.trexova-wabot.workers.dev/api/db/v1/mdb_e38fe04a5614fdd2cebbaa51d25bd3c4b7ea/nwr-bykry
```
ثم: `GET https://monga-db.trexova-wabot.workers.dev/api/db/v1/mdb_e38fe04a5614fdd2cebbaa51d25bd3c4b7ea/nwr-bykry/bakery_products`

> اللينك فيه مفتاح قاعدتك — متشاركهوش مع حد مش من فريقك.
