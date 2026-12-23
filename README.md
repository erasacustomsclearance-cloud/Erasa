# موقع irasa للتخليص الجمركي

## 1) قاعدة البيانات (Supabase، لها خطة مجانية)
1. أنشئ مشروعاً في supabase.com
2. من SQL Editor الصق محتوى `setup.sql` كاملاً ثم اضغط Run
3. من Authentication ← Providers ← Email: **أوقف** خيار Confirm email (ضروري)
4. من Project Settings ← API انسخ Project URL ومفتاح anon وضعهما في `config.js`

## 2) GitHub
New repository ← Add file ← Upload files ← اسحب كل الملفات (بعد فك الضغط) ← Commit changes

## 3) Vercel
Add New ← Project ← اختر المستودع ← Framework: Other ← Deploy

## 4) حساب المدير
1. افتح الموقع وأنشئ حساباً برقم هاتفك
2. في SQL Editor نفّذ (غيّر الرقم، بنفس الأرقام التي سجلت بها، دون + أو 00):

       insert into public.admins select id from auth.users where email = '218910000000@clients.irasa.app';

3. لوحة المدير: `رابط-موقعك/admin.html`

## ملاحظات
- رقم الهاتف لا يتم التحقق منه برسالة SMS.
- لا يوجد دفع إلكتروني؛ العميل يختار طريقة الدفع فقط.
- لا توجد استعادة تلقائية لكلمة المرور؛ يغيّرها المدير من Supabase.
- يظهر الرد للعميل داخل الموقع، ولا تصله رسالة أو إشعار...
