# مخبز حلويات النور

اتبنى بـ **Monga DB** من طلبك: "موقع لمخبز حلويات النور: منتجات وأسعار ووحدة البيع"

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
MONGA_DB_URL=https://monga-db.trexova-wabot.workers.dev/api/db/v1/mdb_60223f78afcdf1dce1c8b075f890f30449d7/nwr-bykry
```
ثم: `GET https://monga-db.trexova-wabot.workers.dev/api/db/v1/mdb_60223f78afcdf1dce1c8b075f890f30449d7/nwr-bykry/bakery_products`

> اللينك فيه مفتاح قاعدتك — متشاركهوش مع حد مش من فريقك.
