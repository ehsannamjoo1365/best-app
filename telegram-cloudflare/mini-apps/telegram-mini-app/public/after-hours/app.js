(() => {
  const tg = window.Telegram?.WebApp;
  tg?.ready(); tg?.expand();
  const gate=document.getElementById("age-gate"), catalog=document.getElementById("catalog"), geo=document.getElementById("geo-block");
  const checkbox=document.getElementById("age-confirm"), enter=document.getElementById("enter-btn"), error=document.getElementById("gate-error");
  checkbox.addEventListener("change",()=>{enter.disabled=!checkbox.checked;});
  enter.addEventListener("click",async()=>{
    if(!checkbox.checked)return; error.textContent="";
    try{
      const response=await fetch("/mini-app/api/adult/access",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({initData:tg?.initData||"",ageConfirmed:true})});
      if(response.status===451){gate.classList.add("hidden");geo.classList.remove("hidden");return;}
      if(!response.ok)throw new Error("Access service is not configured.");
      const result=await response.json();if(!result.allowed)throw new Error(result.message||"Access denied.");
      gate.classList.add("hidden");catalog.classList.remove("hidden");
    }catch(e){
      if(location.protocol==="file:"||location.hostname==="localhost"||location.hostname.endsWith("github.io")){
        gate.classList.add("hidden");catalog.classList.remove("hidden");
        document.querySelector(".demo-note").textContent="Local preview only: age confirmation is not legally verified; geo-blocking, Telegram authentication, playback and VIP checks require the production API.";
      }else error.textContent="The secure access service is not configured yet. Please try again later.";
    }
  });
  document.querySelectorAll("[data-episode]").forEach(button=>button.addEventListener("click",()=>{
    const episode=Number(button.dataset.episode);
    alert(episode===1?"Free episode preview. Connect the approved video playback API to enable streaming.":"VIP episode. Connect server-verified subscription entitlements and an approved payment provider before enabling access.");
  }));
})();