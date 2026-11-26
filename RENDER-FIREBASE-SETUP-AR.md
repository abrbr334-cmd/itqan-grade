# ربط إتقان مع Firebase وRender

تم تحديث firebase-applet-config.json إلى مشروع itqan-47f5e.

1. تأكد من إضافة itqan-grade.onrender.com في Firebase Authentication > Settings > Authorized domains.
2. تأكد من تفعيل Google وEmail/Password في Sign-in method.
3. ارفع محتويات هذا المشروع إلى مستودع GitHub المرتبط بخدمة Render، ثم أعد النشر.
4. Render Web Service: Build Command = npm ci && npm run build ، Start Command = npm start.
5. في Render > Environment، إذا كانت هناك متغيرات VITE_FIREBASE_* قديمة، حدّثها لتطابق مشروع itqan-47f5e أو احذفها حتى يستخدم الموقع إعدادات الملف المرفق.
6. إذا كانت Firestore غير مفعلة، أنشئ قاعدة (default) واضبط قواعد الأمان المناسبة.
7. اختبر Google Sign-in على الرابط المنشور، ثم راجع Logs وConsole عند حدوث خطأ.

تنبيه: تسجيل الدخول الحقيقي يعتمد على إعدادات Firebase وRender ولا يمكن تأكيد نجاحه من ZIP فقط. ميزات الخادم مثل الاشتراكات قد تتطلب إعداد FIREBASE_SERVICE_ACCOUNT_JSON بشكل آمن في Render.
