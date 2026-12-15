const i18n = {
  fa:{navServices:"خدمات",navProcess:"مراحل سفارش",eyebrow:"خدمات دیجیتال، با محدوده روشن",heroTitle:"از ایده تا راه‌اندازی؛",heroTitle2:"شفاف و مرحله‌به‌مرحله.",heroLead:"خدمات و نمونه‌های نرم‌افزاری را با امکانات واقعی، محدودیت‌های مشخص و مسیر سفارش قابل پیگیری بررسی کنید.",browseServices:"مشاهده خدمات",howItWorks:"نحوه سفارش",trust1:"امکانات و محدودیت‌ها شفاف",trust2:"بدون وعده قابلیت پیاده‌نشده",visualCore:"خدمت مناسب",visualCore2:"برای نیاز واقعی",visualCard1:"بررسی نیاز",visualCard2:"تست و تحویل",catalogEyebrow:"فهرست خدمات",catalogTitle:"خدمات و محصولات در دسترس",catalogSubtitle:"وضعیت هر مورد کنار آن درج شده است؛ نمونه اولیه با سرویس آماده فروش اشتباه گرفته نمی‌شود.",legendPilot:"پایلوت پس از تست",legendPreview:"صرفاً نمونه اولیه",legendHold:"فعلاً سفارش‌پذیر نیست",loading:"در حال بارگذاری فهرست خدمات…",processEyebrow:"فرایند همکاری",processTitle:"از درخواست تا تحویل",processSubtitle:"هیچ پرداخت یا استقرار خودکاری در این صفحه انجام نمی‌شود. ابتدا محدوده کار و آمادگی فنی تأیید می‌شود.",step1Title:"ثبت نیاز",step1Text:"نوع خدمت و هدف خود را مشخص کنید.",step2Title:"بررسی امکان اجرا",step2Text:"محدودیت‌ها، دسترسی‌ها و آمادگی فنی بررسی می‌شوند.",step3Title:"توافق شفاف",step3Text:"قیمت، زمان، خروجی و موارد خارج از محدوده تأیید می‌شوند.",step4Title:"تست و تحویل",step4Text:"تحویل فقط پس از تست قابل تکرار و پذیرش مشتری انجام می‌شود.",closingEyebrow:"شروع همکاری",closingTitle:"نیاز شما دقیقاً در کدام دسته قرار می‌گیرد؟",closingText:"یک خدمت را انتخاب کنید و درخواست اولیه را آماده کنید. فرم فقط متن درخواست را می‌سازد و چیزی ارسال نمی‌کند.",closingButton:"انتخاب خدمت",footerNote:"نسخه نمایشی کاتالوگ خدمات؛ وضعیت عملیاتی هر محصول جداگانه بررسی می‌شود.",details:"جزئیات و محدوده",from:"پیشنهاد شروع",quote:"پس از بررسی",preview:"مشاهده نمونه"}
  ,en:{navServices:"Services",navProcess:"How it works",eyebrow:"Digital services, clearly scoped",heroTitle:"From idea to delivery;",heroTitle2:"Clearly scoped, step by step.",heroLead:"Explore services and software prototypes with honest feature lists, clear limitations and a traceable enquiry process.",browseServices:"Explore services",howItWorks:"How it works",trust1:"Clear scope and limitations",trust2:"No claims for unfinished features",visualCore:"The right service",visualCore2:"for a real need",visualCard1:"Scope review",visualCard2:"Test & handover",catalogEyebrow:"Service catalogue",catalogTitle:"Services and products",catalogSubtitle:"Readiness is shown on every item. A prototype is never presented as a production-ready service.",legendPilot:"Pilot after testing",legendPreview:"Prototype preview only",legendHold:"Not accepting orders yet",loading:"Loading services…",processEyebrow:"Working process",processTitle:"From enquiry to handover",processSubtitle:"This page does not process payments or deploy services. Scope and technical readiness are checked first.",step1Title:"Share your need",step1Text:"Choose a service and describe your goal.",step2Title:"Feasibility review",step2Text:"Access, limitations and technical readiness are checked.",step3Title:"Clear agreement",step3Text:"Price, schedule, deliverables and exclusions are agreed.",step4Title:"Test and handover",step4Text:"Delivery follows repeatable testing and customer acceptance.",closingEyebrow:"Get started",closingTitle:"Which service matches your need?",closingText:"Choose a service and prepare an initial enquiry. The form only creates text; it does not send anything.",closingButton:"Choose a service",footerNote:"Demonstration service catalogue; live readiness is verified separately for each product.",details:"Scope and details",from:"Pilot proposal",quote:"After review",preview:"View details"}
};
const escapeHTML = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function readSavedLanguage(){try{return localStorage.getItem("service-sales-language")||"fa";}catch{return "fa";}}
function saveLanguage(value){try{localStorage.setItem("service-sales-language",value);}catch{}}
let currentLanguage = readSavedLanguage();
function setLanguage(lang){
  currentLanguage = lang;
  saveLanguage(lang);
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "fa" ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach(el => {const key=el.dataset.i18n;if(i18n[lang][key])el.textContent=i18n[lang][key];});
  const toggle=document.getElementById("languageToggle"); if(toggle)toggle.textContent=lang==="fa"?"EN":"فا";
  renderCards();
}
function renderCards(){
  const grid=document.getElementById("serviceGrid"); if(!grid || !window.serviceData)return;
  const t=i18n[currentLanguage];
  const cards=window.serviceData.services.map(service=>{
    const title=service.title[currentLanguage],description=service.shortDescription[currentLanguage];
    const label=service.statusLabel[currentLanguage],statusClass=service.status==="pilot-review"?"status-pilot":service.status==="prototype"?"status-preview":"status-hold";
    const price=service.price.display[currentLanguage];
    return `<article class="service-card" style="--glow:${service.glow}">
      <div class="service-top"><span class="service-icon">${escapeHTML(service.icon)}</span><span class="status ${statusClass}">${escapeHTML(label)}</span></div>
      <h3>${escapeHTML(title)}</h3><p>${escapeHTML(description)}</p>
      <div class="card-bottom"><span class="card-price">${escapeHTML(price)}<small>${escapeHTML(service.price.note[currentLanguage])}</small></span><a class="card-link" href="service.html?id=${encodeURIComponent(service.id)}">${escapeHTML(t.details)} ↗</a></div>
    </article>`;
  }).join("");
  grid.innerHTML=cards;
}
async function boot(){
  document.getElementById("year").textContent=new Date().getFullYear();
  try{const response=await fetch("data/services.json");if(!response.ok)throw new Error("Catalogue unavailable");window.serviceData=await response.json();setLanguage(currentLanguage);}
  catch{document.getElementById("serviceGrid").textContent=currentLanguage==="fa"?"فهرست خدمات بارگذاری نشد.":"The service catalogue could not be loaded.";}
  document.getElementById("languageToggle").addEventListener("click",()=>setLanguage(currentLanguage==="fa"?"en":"fa"));
}
document.addEventListener("DOMContentLoaded",boot);
