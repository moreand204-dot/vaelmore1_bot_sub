# موقع VAELMORE BOT — نشر على Vercel

## 1) ربط الموقع بالبوت
الموقع ثابت (HTML/CSS/JS) وكل طلبات `/api/*` بتتحول للبوت عن طريق `vercel.json`.

- افتح `vercel.json` وغيّر `destination` لرابط البوت الحقيقي (نفس `PANEL_URL` بتاع البوت) وخلّي في الآخر `/api/:path*`.
  مثال: `https://your-bot-domain.com/api/:path*`
- لازم رابط البوت يكون **https**.

## 2) نشر الموقع
- ارفع المجلد ده كمشروع على Vercel (Framework: Other، من غير build command).
- أو بالأمر: `vercel --prod`

## 3) تجهيز البوت (مرة واحدة)
فك `vaelmore-bot-patch.zip` فوق مجلد البوت (ملفين في `system/`)، وبعدين:
- حدد بورت اللوحة: `PANEL_PORT` (أو `SERVER_PORT`/`PORT` من الاستضافة).
- حدد الرابط العام: `PANEL_URL=https://your-bot-domain.com`
- شغّل البوت. المفروض تلاقي في اللوج: `[WebPanel] شغال على البورت ...`
- جرّب في المتصفح: `PANEL_URL/api/info` لازم يرجع JSON فيه `"ready":true`.

اختياري: `SITE_MAX_BOTS` (الحد الأقصى، الافتراضي 200) و `SITE_PUBLIC_NAMES=1` (إظهار أسماء الواتساب في قائمة البوتات).

## ملاحظات أمان
- الحسابات في `data/site_accounts.json` ومفتاح الجلسات في `data/site_secret.key` — متنزلهمش على GitHub.
- توكن بوت تيليجرام موجود جوه `data/telegram.json` في الزيب. حطه في المتغير `TELEGRAM_BOT_TOKEN` وغيّره من BotFather.
