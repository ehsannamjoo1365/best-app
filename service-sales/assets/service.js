const textMap={
fa:{backToServices:"همه خدمات",backLink:"← بازگشت به فهرست خدمات",enquiryEyebrow:"درخواست اولیه",enquiryTitle:"جزئیات نیازتان را آماده کنید",enquiryText:"این فرم اطلاعات را به سرور ارسال نمی‌کند. با انتخاب دکمه، متن درخواست برای کپی آماده می‌شود.",fieldName:"نام یا نام کسب‌وکار",fieldContact:"راه ارتباطی (اختیاری)",fieldNeed:"شرح کوتاه نیاز",copyRequest:"کپی متن درخواست",formDisclaimer:"درخواست فقط کپی می‌شود؛ ارسال خودکار و پرداخت آنلاین فعال نیست.",loading:"در حال بارگذاری…",notFound:"این خدمت در فهرست وجود ندارد.",included:"در محدوده این خدمت",excluded:"خارج از محدوده فعلی",readiness:"وضعیت آمادگی و نکات مهم",orderTitle:"ثبت درخواست بررسی",priceNote:"قیمت پیشنهادی/تخمینی است و پس از بررسی فنی و توافق نهایی می‌شود.",copied:"متن درخواست کپی شد. آن را برای ارائه‌دهنده خدمت ارسال کنید.",copyFailed:"کپی خودکار ممکن نشد؛ متن زیر را دستی کپی کنید.",nameRequired:"لطفاً نام خود را وارد کنید.",source:"مشاهده مخزن و مستندات",contactTitle:"ارتباط با ارائه‌دهنده",contactText:"برای پیگیری درخواست، از طریق تلگرام پیام بدهید.",contactLink:"گفت‌وگو در تلگرام: @hayperdigitalearmin",noContact:"کانال تماس و ثبت سفارش هنوز به این صفحه متصل نشده است."},
en:{backToServices:"All services",backLink:"← Back to service catalogue",enquiryEyebrow:"Initial enquiry",enquiryTitle:"Prepare your request",enquiryText:"This form does not send data to a server. It creates text for you to copy.",fieldName:"Name or business",fieldContact:"Contact detail (optional)",fieldNeed:"Briefly describe your need",copyRequest:"Copy enquiry text",formDisclaimer:"The request is only copied; automated sending and online payment are not enabled.",loading:"Loading…",notFound:"This service was not found in the catalogue.",included:"Included in this scope",excluded:"Not included at this stage",readiness:"Readiness and important notes",orderTitle:"Request a feasibility review",priceNote:"This is a proposed/indicative price. Final scope and price require technical review and agreement.",copied:"Enquiry copied. Send it to the service provider.",copyFailed:"Automatic copy was unavailable; copy the text below manually.",nameRequired:"Please enter your name.",source:"View source repository and documentation",contactTitle:"Contact the provider",contactText:"Message us on Telegram to follow up on your enquiry.",contactLink:"Chat on Telegram: @hayperdigitalearmin",noContact:"No contact or order channel has been connected to this page yet."}
};
function readSavedLanguage(){try{return localStorage.getItem("service-sales-language")||"fa";}catch{return "fa";}}
function saveLanguage(value){try{localStorage.setItem("service-sales-language",value);}catch{}}
let lang=readSavedLanguage(),activeService=null;
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function setLang(value){
 lang=value;saveLanguage(lang);document.documentElement.lang=lang;document.documentElement.dir=lang==="fa"?"rtl":"ltr";
 document.querySelectorAll("[data-i18n]").forEach(el=>{const k=el.dataset.i18n;if(textMap[lang][k])el.textContent=textMap[lang][k];});
 const toggle=document.getElementById("languageToggle");if(toggle)toggle.textContent=lang==="fa"?"EN":"فا";
 if(activeService){document.title=activeService.title[lang]+" | Service Studio";renderDetail(activeService);}
}
function list(items){return `<ul>${items.map(x=>`<li>${esc(x[lang])}</li>`).join("")}</ul>`;}
function renderDetail(s){
 const t=textMap[lang],d=document.getElementById("serviceDetail"),price=s.price.display[lang],note=s.price.note[lang];
 d.innerHTML=`<section class="detail-hero"><div><span class="status ${s.status==="pilot-review"?"status-pilot":s.status==="prototype"?"status-preview":"status-hold"}">${esc(s.statusLabel[lang])}</span><p class="eyebrow">${esc(s.category[lang])}</p><h1>${esc(s.title[lang])}</h1><p>${esc(s.description[lang])}</p></div><aside class="price-box"><small>${esc(s.price.heading[lang])}</small><strong>${esc(price)}</strong><small>${esc(note)}</small><p>${esc(t.priceNote)}</p></aside></section>
 <div class="detail-sections"><section class="info-panel"><h2>${esc(t.included)}</h2>${list(s.included)}</section><section class="info-panel"><h2>${esc(t.excluded)}</h2>${list(s.excluded)}</section></div>
 <section class="readiness-panel"><h2>${esc(t.readiness)}</h2><p>${esc(s.readiness[lang])}</p><a class="source-link" href="${esc(s.sourceUrl)}" target="_blank" rel="noopener noreferrer">${esc(t.source)} ↗</a></section><section class="readiness-panel contact-panel"><h2>${esc(t.contactTitle)}</h2><p>${esc(t.contactText)}</p><a class="source-link" href="https://t.me/hayperdigitalearmin" target="_blank" rel="noopener noreferrer">${esc(t.contactLink)} ↗</a></section>`;
}
function buildEnquiry(){
 const name=document.getElementById("customerName").value.trim(),contact=document.getElementById("customerContact").value.trim(),need=document.getElementById("customerNeed").value.trim();
 const title=activeService.title[lang],price=activeService.price.display[lang];
 if(!name)return null;
 return lang==="fa"?`درخواست بررسی خدمت: ${title}\nنام: ${name}\nراه ارتباطی: ${contact||"اعلام نشده"}\nشرح نیاز: ${need||"نیازمند گفت‌وگو"}\nقیمت نمایشی: ${price}\nلطفاً امکان اجرا، محدوده، قیمت نهایی و زمان تحویل را اعلام کنید.\nراه تماس: https://t.me/hayperdigitalearmin` :`Service enquiry: ${title}\nName: ${name}\nContact: ${contact||"Not provided"}\nNeed: ${need||"To be discussed"}\nDisplayed price: ${price}\nPlease confirm feasibility, scope, final price and delivery schedule.\nContact: https://t.me/hayperdigitalearmin`;
}
async function copyText(value){
 try{await navigator.clipboard.writeText(value);return true;}catch{
  const area=document.createElement("textarea");area.value=value;area.style.position="fixed";area.style.opacity="0";document.body.appendChild(area);area.select();let ok=false;try{ok=document.execCommand("copy");}catch{}area.remove();return ok;
 }
}
async function boot(){
 document.getElementById("year").textContent=new Date().getFullYear();
 document.getElementById("languageToggle").addEventListener("click",()=>setLang(lang==="fa"?"en":"fa"));
 try{
  const id=new URLSearchParams(location.search).get("id"),response=await fetch("data/services.json");
  if(!response.ok)throw new Error("catalogue unavailable");
  const data=await response.json();activeService=data.services.find(x=>x.id===id);
  if(!activeService){document.getElementById("serviceDetail").textContent=textMap[lang].notFound;document.getElementById("enquiry").hidden=true;return;}
  document.title=activeService.title.fa+" | Service Studio";setLang(lang);
  document.getElementById("enquiryForm").addEventListener("submit",async e=>{
   e.preventDefault();const value=buildEnquiry(),status=document.getElementById("formStatus");
   if(!value){status.textContent=textMap[lang].nameRequired;return;}
   const ok=await copyText(value);status.textContent=ok?textMap[lang].copied:textMap[lang].copyFailed;
   if(!ok){const fallback=document.createElement("textarea");fallback.value=value;fallback.readOnly=true;fallback.style.cssText="width:100%;min-height:130px;margin-top:8px";status.after(fallback);fallback.focus();fallback.select();}
  });
 }catch{document.getElementById("serviceDetail").textContent=lang==="fa"?"خطا در بارگذاری اطلاعات خدمت.":"Could not load service details.";}
}
document.addEventListener("DOMContentLoaded",boot);
