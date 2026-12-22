@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo === تجهيز مشروع Android لمصروف ===
where node >nul 2>nul || (echo يلزم تثبيت Node.js LTS ثم إعادة المحاولة.& pause & exit /b 1)
where npm >nul 2>nul || (echo npm غير موجود. أعد تثبيت Node.js LTS.& pause & exit /b 1)
echo [1/3] تثبيت أدوات Capacitor...
call npm install || (echo فشل تثبيت الحزم. تحقق من اتصال الإنترنت.& pause & exit /b 1)
if not exist android\build.gradle (
  echo [2/3] إنشاء مشروع Android...
  call npx cap add android || (echo تعذر إنشاء مشروع Android.& pause & exit /b 1)
) else (
  echo [2/3] مشروع Android موجود بالفعل.
)
echo [3/3] مزامنة ملفات التطبيق...
call npx cap sync android || (echo فشلت المزامنة.& pause & exit /b 1)
echo.
echo اكتمل تجهيز مشروع Android. سيتم فتحه في Android Studio الآن.
call npx cap open android
pause
