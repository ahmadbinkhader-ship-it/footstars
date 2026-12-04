# نشر «نجوم الملاعب» على Microsoft Store بنفس طريقة «نور الأقصى»
من إعداد: خضر أحمد عريقات

## 1) ارفع الملفات على GitHub Pages
1. من حسابك على GitHub أنشئ مستودعاً عاماً جديداً باسم `footstars`.
2. ارفع كل ملفات هذا المجلد إليه، بما فيها `index.html` و`data.js` و`manifest.webmanifest` و`sw.js` والأيقونات.
3. افتح Settings ثم Pages، واختر النشر من الفرع `main`، المجلد `/ (root)`.
4. بعد دقيقة يصبح التطبيق متاحاً على الرابط:
   https://ahmadbinkhader-ship-it.github.io/footstars/

## 2) احجز اسماً جديداً في نفس حساب Partner Center
1. اختر Apps and games ثم New product ثم MSIX or PWA app.
2. احجز الاسم «نجوم الملاعب FootStars».
3. افتح Product management ثم Product identity، وانسخ:
   - Package/Identity/Name
   - Publisher ID (يبدأ بـ CN=، وهو نفسه الموجود في نور الأقصى)
   - Publisher display name

## 3) ولّد حزمة MSIX من PWABuilder
1. افتح https://www.pwabuilder.com وأدخل رابط GitHub Pages الخاص بالتطبيق.
2. اختر Package For Stores ثم Windows، والصق القيم الثلاث من الخطوة السابقة.
3. نزّل الحزمة المضغوطة، ثم ارفع ملف `.msixbundle` في صفحة Packages للمنتج الجديد.

## 4) املأ صفحة المتجر
- التصنيف: Sports أو Education. السعر: مجاني.
- الوصف: «ألبوم تفاعلي لـ 50 نجماً عالمياً: المسيرة، الإحصائيات، الإصابات، التمارين، الأخبار، ومسابقات ممتعة».
- لقطات الشاشة: من التطبيق نفسه.
- سياسة الخصوصية: «التطبيق لا يجمع أي بيانات شخصية؛ يحفظ نقاط المسابقات على جهاز المستخدم فقط».
- أرسل التطبيق للمراجعة (Submit for certification).

تنبيه: اترك صفحة «عن التطبيق» وإخلاء المسؤولية كما هما، فهما يساعدان في اجتياز مراجعة الأسماء والعلامات التجارية.
