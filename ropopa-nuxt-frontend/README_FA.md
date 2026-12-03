# فرانت‌اند بازطراحی‌شده ROPOPA

این پوشه یک پروژه مستقل `Nuxt 4` برای بازطراحی سایت روشن پولاد پارس است. رندر سمت سرور فعال است و رابط کاربری انگلیسی/فارسی، واکنش‌گرا و بدون فریم‌ورک CSS اضافه پیاده‌سازی شده است.

## اجرای پروژه

در ترمینال داخل همین پوشه اجرا کنید:

```bash
npm install
cp .env.example .env
```

قبل از اجرای سرور، مراحل بخش «تصاویر Open Graph و Purge Token» را انجام دهید و دو Secret را در `.env` قرار دهید؛ سپس اجرا کنید:

```bash
npm run dev
```

در PowerShell ویندوز به‌جای `cp` از `Copy-Item .env.example .env` استفاده کنید. سرور روی پورت `3000` اجرا می‌شود. برای اشتراک کوکی نشست، بهتر است فرانت‌اند و فرپ با یک نام میزبان و پورت متفاوت باز شوند؛ مثلاً `frappe.localhost:3000` برای ناکست و `frappe.localhost:8000` برای فرپ. در صورت تفاوت نام میزبان، آن را به `NUXT_ALLOWED_HOSTS` اضافه کنید.

## صفحات آماده

- صفحه اصلی
- درباره شرکت
- فهرست خدمات و صفحه جزئیات هر خدمت
- کاتالوگ محصولات با جست‌وجو و فیلتر دسته‌بندی
- صفحه جزئیات محصول و درخواست استعلام
- پروژه‌ها
- اخبار و رویدادها
- ارتباط با ما و فرم درخواست

## اتصال به Frappe

پروژه برای دریافت داده از APIهای `Frappe` آماده شده، اما چون نام و ساختار متدهای بک‌اند ROPOPA در این مرحله مشخص نشده، متد فرضی داخل پروژه فعال نشده است. در حالت فعلی اطلاعات نمونه از فایل `app/data/site.js` نمایش داده می‌شود.

در فایل `.env` ابتدا آدرس سایت Frappe را وارد کنید:

```env
NUXT_FRAPPE_BASE_URL=http://frappe.localhost:8000
```

بعد از ساخت متدهای مجاز در اپ Frappe، نام دقیق متدها را در این متغیرها قرار دهید. نام‌های زیر صرفاً نمونه‌اند و باید متدهای متناظر را خودتان در بک‌اند بسازید:

```env
NUXT_FRAPPE_ALLOWED_METHODS=ropopa.api.catalog.get_services,ropopa.api.catalog.get_products,ropopa.api.projects.get_projects,ropopa.api.events.get_events,ropopa.api.inquiries.create

NUXT_PUBLIC_FRAPPE_METHODS_SERVICES=ropopa.api.catalog.get_services
NUXT_PUBLIC_FRAPPE_METHODS_PRODUCTS=ropopa.api.catalog.get_products
NUXT_PUBLIC_FRAPPE_METHODS_PROJECTS=ropopa.api.projects.get_projects
NUXT_PUBLIC_FRAPPE_METHODS_EVENTS=ropopa.api.events.get_events
NUXT_FRAPPE_INQUIRY_METHOD=ropopa.api.inquiries.create
```

سپس سرور Nuxt را مجدداً اجرا کنید. پاسخ متدهای لیست باید آرایه‌ای از رکوردها با فیلدهای نمونه موجود در `app/data/site.js` باشد. جزئیات کامل فیلدها و روش اتصال در فایل `README.md` نوشته شده است.

**نکته:** پروکسی سمت سرور فقط متدهایی را عبور می‌دهد که در `NUXT_FRAPPE_ALLOWED_METHODS` تعریف شده باشند. این محدودیت امنیتی را حذف نکنید. فرم تماس تا زمان معرفی متد ثبت درخواست در فرپ، اطلاعات را ذخیره نمی‌کند و پیام اتصال‌نداشتن نمایش می‌دهد.

## زبان و تصاویر

زبان پیش‌فرض انگلیسی است و از کنترل `EN / فا` در سربرگ می‌توانید فارسی را فعال کنید. در حالت فارسی جهت صفحه و چیدمان راست‌چین می‌شود. در این نسخه فقط انگلیسی و فارسی پیاده‌سازی شده‌اند.

تصاویر فعلی از CDN خارجی بارگذاری می‌شوند و تصویرهای آرشیوی سایت قدیمی داخل پروژه کپی نشده‌اند. پس از آماده شدن تصاویر تأییدشده شرکت، آدرس آن‌ها را در `app/data/site.js` جایگزین کنید.

## تصاویر Open Graph و Purge Token

ماژول `nuxt-og-image` نسخه ۷ و Renderer مبتنی بر `Takumi` در پروژه فعال شده‌اند. برای صفحات اصلی، خدمات، محصولات، پروژه‌ها، رویدادها و جزئیات خدمات/محصولات تصویر اشتراک‌گذاری اختصاصی تولید می‌شود. قالب تصویر در `app/components/OgImage/Ropopa.takumi.vue` قرار دارد.

### راه‌اندازی Secretها

۱. وابستگی‌ها را نصب کنید:

```bash
npm install
```

۲. Secret امضای URL تصاویر را بسازید:

```bash
npx nuxt-og-image generate-secret
```

مقدار خروجی را به‌عنوان `NUXT_APP_SECRET` در فایل `.env` قرار دهید. این مقدار را تغییر ندهید مگر اینکه قصد باطل‌کردن امضاهای قبلی را داشته باشید.

۳. یک کلید مدیریتی جداگانه بسازید. در Ubuntu/WSL:

```bash
openssl rand -hex 32
```

خروجی را در `.env` به‌عنوان `NUXT_OG_PURGE_ADMIN_TOKEN` قرار دهید. این کلید با `NUXT_APP_SECRET` متفاوت است و نباید در کد فرانت‌اند یا Git قرار بگیرد.

۴. مقادیر اصلی `.env` باید شبیه این باشند:

```env
NUXT_SITE_URL=http://frappe.localhost:3000
NUXT_APP_SECRET=YOUR_GENERATED_APP_SECRET
NUXT_OG_PURGE_ADMIN_TOKEN=YOUR_SEPARATE_ADMIN_TOKEN
```

در محیط Production مقدار `NUXT_SITE_URL` را به `https://ropopa.com` تغییر دهید و هر دو Secret را در متغیرهای محیطی سرور تنظیم کنید.

### دریافت Purge Token

مسیر مدیریتی زیر فقط با کلید مدیریتی جداگانه پاسخ می‌دهد و مقدار آن را در کد مرورگر قرار ندهید. در PowerShell:

```powershell
$headers = @{ 'x-og-purge-admin-token' = 'YOUR_NUXT_OG_PURGE_ADMIN_TOKEN' }
$result = Invoke-RestMethod -Method Get -Uri 'http://frappe.localhost:3000/api/admin/og-image-purge-token' -Headers $headers
$result.purgeToken
```

در خروجی، مقدار `purgeToken` را دریافت می‌کنید. آن را به URL تصویر OG اضافه کنید:

```text
http://frappe.localhost:3000/_og/IMAGE_PATH?purge=YOUR_PURGE_TOKEN
```

`IMAGE_PATH` را با مسیر واقعی `og:image` همان صفحه جایگزین کنید. این URL را از سورس HTML صفحه یا تب Network مرورگر پیدا کنید. درخواست به URL تصویر با توکن درست، ورودی کش داخلی Nuxt OG Image را حذف می‌کند و تصویر را دوباره می‌سازد.

**نکات امنیتی و عملیاتی:**

- Endpoint دریافت توکن فقط با هدر `x-og-purge-admin-token` و کلید مدیریتی معتبر پاسخ می‌دهد؛ بدون تنظیم این کلید، مسیر `404` برمی‌گرداند.
- مقدار `NUXT_APP_SECRET` و `NUXT_OG_PURGE_ADMIN_TOKEN` را محرمانه نگه دارید و فایل `.env` را commit نکنید.
- در حالت `npm run dev` کش Runtime فعال نیست و `?purge=` اثری ندارد. برای آزمایش رفتار کش، از Build و Preview یا محیط Production استفاده کنید.
- این عملیات فقط کش داخلی Nitro/Nuxt OG Image را پاک می‌کند؛ کش CDN مانند Cloudflare و کش پیش‌نمایش شبکه‌های اجتماعی جداگانه‌اند و باید جداگانه پاک شوند.

مستندات رسمی: [Runtime Cache](https://nuxtseo.com/docs/og-image/guides/runtime-cache)، [Installation](https://nuxtseo.com/docs/og-image/getting-started/installation).
