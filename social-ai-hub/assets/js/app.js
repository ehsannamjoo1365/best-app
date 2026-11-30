(()=> {
 const root=document.documentElement;
 try { const saved=localStorage.getItem('sah-theme'); if(saved==='dark'||saved==='light') root.dataset.theme=saved; } catch(e) {}
 document.getElementById('themeToggle')?.addEventListener('click',()=>{
   root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';
   try { localStorage.setItem('sah-theme',root.dataset.theme); } catch(e) {}
 });
 const panel=document.getElementById('aiPanel');
 const fab=document.getElementById('aiFab');
 const close=document.getElementById('aiClose');
 const toggle=()=>panel?.classList.toggle('open');
 fab?.addEventListener('click',toggle);
 fab?.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();toggle();}});
 close?.addEventListener('click',()=>panel?.classList.remove('open'));
 const form=document.getElementById('aiForm'), input=document.getElementById('aiInput'), messages=document.getElementById('aiMessages');
 function bubble(text,cls){const d=document.createElement('div');d.className=cls;d.textContent=text;messages.appendChild(d);messages.scrollTop=messages.scrollHeight;return d;}
 form?.addEventListener('submit',async ev=>{
   ev.preventDefault(); const message=input.value.trim(); if(!message)return;
   bubble(message,'user-msg'); input.value=''; const pending=bubble('در حال دریافت پاسخ...','bot-msg');
   const data=new FormData();data.append('csrf',window.APP_CSRF||'');data.append('message',message);
   try {
     const r=await fetch('index.php?action=ask-ai',{method:'POST',body:data,credentials:'same-origin',headers:{'Accept':'application/json'}});
     const j=await r.json();
     pending.textContent=j.answer||j.error||'پاسخی دریافت نشد.';
   } catch(e) { pending.textContent='ارتباط برقرار نشد. تنظیمات سرور و اینترنت را بررسی کن.'; }
 });
 if('serviceWorker' in navigator) window.addEventListener('load',()=>navigator.serviceWorker.register('service-worker.js').catch(()=>{}));
})();
