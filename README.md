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
MONGA_DB_URL=https://monga-db.trexova-wabot.workers.dev/api/db/v1/mdb_0d257412e66b9f0a201bbb36166bf6b4c022/nwr-bykry
```
ثم: `GET https://monga-db.trexova-wabot.workers.dev/api/db/v1/mdb_0d257412e66b9f0a201bbb36166bf6b4c022/nwr-bykry/products`

> اللينك فيه مفتاح قاعدتك — متشاركهوش مع حد مش من فريقك.
