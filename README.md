# موقع ياسين عبده – Portfolio (Next.js + TypeScript + Tailwind)

## التشغيل محلياً
المتطلبات: Node.js 18.18 أو أحدث.
```
npm install
npm run dev        # افتح http://localhost:3000
```

## بناء نسخة للنشر
```
npm run build      # ينتج مجلد out/ (موقع ثابت)
npm start          # معاينة out/ محلياً
```

## النشر على الإنترنت
- **Vercel**: ارفع المشروع إلى GitHub ثم Import في vercel.com، ولا تحتاج إعدادات إضافية.
- **Netlify**: Build command: `npm run build` ، Publish directory: `out`
- **GitHub Pages أو أي استضافة**: ارفع محتويات مجلد `out/` كما هي.

## تعديل المعلومات
كل المحتوى في ملف واحد: `data/content.ts`
- `CONFIG`: البريد، رابط واتساب (مثل https://wa.me/رقمك)، رابط لينكدإن، اسم الجامعة. أي حقل فارغ لا يظهر في الموقع، وإلى أن تضيف بريدك لن يرسل نموذج التواصل شيئاً.
- `T`: كل النصوص بالعربية والإنجليزية.
- `PROJECTS`: المشاريع.

## إضافة مشروع جديد
1. ضع الصور في `public/projects/` .
2. أضف عنصراً جديداً إلى `PROJECTS` بنفس شكل المشروع الموجود (id مختلف، title/status/desc/facts/parts بالعربية والإنجليزية، tech، وimages مثل `"/projects/my-image.jpg"` ، وvideo اختياري مثل `"/projects/demo.mp4"`).
3. سيظهر المشروع تلقائياً كبطاقة قابلة للنقر.

## الهيكل
```
app/            layout (SEO + الخطوط)، page، globals.css
components/     LangProvider (اللغة + RTL/LTR)، Chrome، Hero، Sections
data/content.ts كل البيانات
public/projects صور المشاريع
```
