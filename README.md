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
MONGA_DB_URL=https://monga-db.trexova-wabot.workers.dev/api/db/v1/mdb_00c79730a90d5bdc7fc2c3d304147d7f160f/nwr-bykry
```
ثم: `GET https://monga-db.trexova-wabot.workers.dev/api/db/v1/mdb_00c79730a90d5bdc7fc2c3d304147d7f160f/nwr-bykry/products`

> اللينك فيه مفتاح قاعدتك — متشاركهوش مع حد مش من فريقك.
