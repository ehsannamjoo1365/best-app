(() => {
  const tg = window.Telegram?.WebApp;
  const state = document.getElementById("authState");
  const name = document.getElementById("userName");
  let lang = "fa";
  const strings = {
    fa:{workspace:"فضای کاری شما",intro:"محتوا را آماده کن، بررسی کن و برای انتشار برنامه‌ریزی کن.",checking:"در حال بررسی اتصال امن تلگرام…",drafts:"پیش‌نویس‌ها",draftsDesc:"آماده‌سازی و نگهداری محتوا",coming:"در حال آماده‌سازی",channels:"شبکه‌ها و کانال‌ها",channelsDesc:"مدیریت اتصال حساب‌ها",notConnected:"هنوز متصل نشده",assistant:"دستیار هوش مصنوعی",assistantDesc:"کمک در ایده‌پردازی و نگارش",calendar:"تقویم انتشار",calendarDesc:"مرور برنامه محتوایی",previewTitle:"نسخهٔ اولیهٔ مینی‌اپ",previewText:"ورود امن تلگرام در این نسخه بررسی می‌شود. اتصال شبکه‌های اجتماعی، انتشار واقعی و همگام‌سازی با وب‌اپ تا زمان تکمیل و آزمون سرور فعال نیستند.",welcome:"خوش آمدی",secure:"اتصال تلگرام تأیید شد.",invalid:"این صفحه را از داخل ربات تلگرام باز کن تا هویتت تأیید شود.",failed:"تأیید هویت انجام نشد. صفحه را دوباره باز کن."},
    en:{workspace:"Your workspace",intro:"Prepare content, review it and plan your publishing.",checking:"Verifying your secure Telegram session…",drafts:"Drafts",draftsDesc:"Create and organize content",coming:"Coming soon",channels:"Networks & channels",channelsDesc:"Manage connected accounts",notConnected:"Not connected yet",assistant:"AI assistant",assistantDesc:"Ideation and writing support",calendar:"Publishing calendar",calendarDesc:"Review your content schedule",previewTitle:"Mini App preview",previewText:"This build verifies Telegram identity. Social account connections, live publishing and web-app synchronization remain disabled until their server integration is implemented and tested.",welcome:"Welcome",secure:"Telegram session verified.",invalid:"Open this page inside the Telegram bot to verify your identity.",failed:"Identity verification failed. Please reopen the app."}
  };
  function applyLanguage(){
    document.documentElement.lang=lang;document.documentElement.dir=lang==="fa"?"rtl":"ltr";
    document.querySelectorAll("[data-i18n]").forEach(el=>{const k=el.dataset.i18n;el.textContent=strings[lang][k]||el.textContent});
    const title=document.querySelector(".welcome h1");title.lastChild.textContent="، "+strings[lang].welcome;
    document.getElementById("lang").textContent=lang==="fa"?"EN":"فا";
  }
  document.getElementById("lang").addEventListener("click",()=>{lang=lang==="fa"?"en":"fa";applyLanguage()});
  if(tg){tg.ready();tg.expand();tg.setHeaderColor?.("#101827");tg.setBackgroundColor?.("#101827");}
  async function authenticate(){
    if(!tg?.initData){state.className="status error";state.lastElementChild.textContent=strings[lang].invalid;return}
    try{
      const response=await fetch("/mini-app/api/auth",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({initData:tg.initData})});
      const result=await response.json();
      if(!response.ok||!result.ok)throw new Error("auth");
      const u=result.user||{};name.textContent=[u.first_name,u.last_name].filter(Boolean).join(" ")||u.username||"کاربر";
      state.className="status ok";state.lastElementChild.textContent=strings[lang].secure;
    }catch{state.className="status error";state.lastElementChild.textContent=strings[lang].failed}
  }
  applyLanguage();authenticate();
})();