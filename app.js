(()=>{'use strict';
const CFG={avatar:'',channel:'https://whatsapp.com/channel/0029VbBbvWcJ3jv1T55BmR0f',support:'https://chat.whatsapp.com/BR3vHZUaLjy1qwhS3ttQpJ?s=cl&p=a&ilr=1',codeTtl:120};
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=s=>String(s).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/\D/g,'');
const IC=(n,c)=>'<svg class="ic ic-'+n+(c?' '+c:'')+'" aria-hidden="true"><use href="#i-'+n+'"/></svg>';
const jget=async u=>{const r=await fetch(u,{cache:'no-store'});if(!r.ok)throw 0;return r.json()};
const toast=m=>{const e=$('#toast');e.textContent=m;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),2200)};
async function api(path,opts={}){
  try{
    const r=await fetch(path,{credentials:'same-origin',headers:{'Content-Type':'application/json',...(opts.headers||{})},...opts});
    let j={};try{j=await r.json()}catch{}
    return{httpOk:r.ok,ok:j.ok===true,status:r.status,...j};
  }catch(e){return{httpOk:false,ok:false,status:0,code:'network',error:'تعذر الاتصال بالخادم'}}
}
if(CFG.avatar){document.documentElement.style.setProperty('--sn','url("'+CFG.avatar+'")');$('#av').textContent='';$('#lg').textContent=''}
$('#l-ch').href=CFG.channel;$('#l-sp').href=CFG.support;
{const u='FAST ✦ NO QR ✦ VAELMORE ✦ ONE MINUTE ✦ '.repeat(8);$('#mqt').textContent=u+u}

/* theme */
const R=document.documentElement;
function setTheme(n){R.classList.toggle('night',n);document.querySelector('meta[name="theme-color"]')?.setAttribute('content',n?'#04060f':'#eaf1fa');$('#theme').innerHTML=IC(n?'sun':'moon');try{localStorage.setItem('vm-theme',n?'n':'d')}catch{}}
$('#theme').onclick=()=>setTheme(!R.classList.contains('night'));
try{setTheme(localStorage.getItem('vm-theme')!=='d')}catch{setTheme(true)}

/* embers */
if(!RM){
  const c=$('#fx'),x=c.getContext('2d');let W,H;
  const rs=()=>{W=c.width=innerWidth;H=c.height=innerHeight};rs();addEventListener('resize',rs);
  const P=Array.from({length:innerWidth<600?16:30},()=>({x:Math.random()*W,y:Math.random()*H,r:Math.random()*2.4+.8,v:Math.random()*.6+.25,s:Math.random()*6,c:Math.random()<.7?'#22e6ff':'#ff2bd6'}));
  (function f(){if(!document.hidden){x.clearRect(0,0,W,H);for(const p of P){p.y-=p.v;p.s+=.02;p.x+=Math.sin(p.s)*.4;if(p.y<-6){p.y=H+6;p.x=Math.random()*W}x.fillStyle=p.c;x.globalAlpha=.15+.45*Math.abs(Math.sin(p.s));x.beginPath();x.arc(p.x,p.y,p.r,0,7);x.fill()}x.globalAlpha=1;}requestAnimationFrame(f)})();
}

/* navigation */
const SC=['home','install','bots','guide','help','login','signup','signup-verify','reset','reset-verify','reset-choose','reset-password','dashboard'];
const AUTH=['login','signup','signup-verify','reset','reset-verify','reset-choose','reset-password','dashboard'];
function go(n,quiet){
  if(!SC.includes(n))n='home';
  SC.forEach(k=>{const el=$('#s-'+k);if(el)el.hidden=k!==n});
  $$('#dock button').forEach(b=>b.classList.toggle('on',b.dataset.go===n));
  $('#dock').hidden=AUTH.includes(n);
  document.body.classList.toggle('auth-mode',AUTH.includes(n));
  if(!quiet)scrollTo({top:0,behavior:RM?'auto':'smooth'});
  if(n==='bots')loadBots();
  if(n==='dashboard')loadDashboard();
  try{history.replaceState(null,'','#'+n)}catch{}
}
$$('[data-go]').forEach(b=>b.addEventListener('click',async()=>{
  const t=b.dataset.go;
  if(t==='login'){const r=await api('/api/auth/me');if(r.ok){go('dashboard');return}}
  go(t);
}));
$$('.q>button').forEach(b=>b.onclick=()=>{const q=b.parentElement,o=!q.classList.contains('open');q.classList.toggle('open',o);b.setAttribute('aria-expanded',o)});

/* modal */
function showModal({title,body,buttons=[]}){
  return new Promise(resolve=>{
    const bd=$('#modal-backdrop');
    $('#modal-title').textContent=title||'';$('#modal-body').textContent=body||'';
    const btns=$('#modal-btns');btns.innerHTML='';
    const finish=v=>{bd.hidden=true;bd.onclick=null;document.removeEventListener('keydown',onKey);resolve(v)};
    const cancelVal=()=>{const b=buttons.find(x=>!x.primary);return b?b.value:null};
    for(const b of buttons){
      const el=document.createElement('button');el.type='button';el.className='btn'+(b.primary?'':' g');el.textContent=b.label;
      el.addEventListener('click',()=>finish(b.value));btns.appendChild(el);
    }
    const onKey=e=>{if(e.key==='Escape')finish(cancelVal())};
    document.addEventListener('keydown',onKey);
    bd.onclick=e=>{if(e.target===bd)finish(cancelVal())};
    bd.hidden=false;
  });
}

/* server status */
async function info(){
  try{
    const j=await jget('/api/info');
    $('#sT').textContent=j.total??'—';$('#sC').textContent=j.connected??'—';$('#sM').textContent=j.max??'—';
    $('#dot').className='dot '+(j.ready?'on':'');$('#stT').textContent=j.ready?'متصل':'جارٍ التجهيز';
  }catch{$('#dot').className='dot off';$('#stT').textContent='غير متصل'}
}
info();setInterval(()=>{if(!document.hidden)info()},30000);

/* install */
const num=$('#num'),err=$('#err');let tick,poll,code='',phone='';
const stp=n=>$$('#stp li').forEach((l,i)=>{l.classList.toggle('on',i===n-1);l.classList.toggle('done',i<n-1)});
const show=p=>['p1','p2','p3'].forEach(k=>$('#'+k).hidden=k!==p);
const stop=()=>{clearInterval(tick);clearInterval(poll)};
const fail=m=>{err.textContent=m;$('#ph').classList.add('bad');const c=$('#inst');c.classList.remove('shake');void c.offsetWidth;c.classList.add('shake')};
const CTY={'20':'مصر','966':'السعودية','971':'الإمارات','965':'الكويت','962':'الأردن','964':'العراق','968':'عُمان','974':'قطر','973':'البحرين','212':'المغرب','213':'الجزائر','216':'تونس','218':'ليبيا','249':'السودان','963':'سوريا','961':'لبنان','970':'فلسطين','967':'اليمن','90':'تركيا'};
num.oninput=()=>{const n=norm(num.value).slice(0,15);if(num.value!==n)num.value=n;
  err.textContent='';$('#ph').classList.remove('bad');$('#cnt').textContent=n.length+'/15';
  const k=[3,2].map(l=>n.slice(0,l)).find(x=>CTY[x]);$('#cty').textContent=k?'الدولة: '+CTY[k]+' (+'+k+')':(n.length>2?'تأكد من رمز الدولة في أول الرقم':'')};
num.addEventListener('keydown',e=>{if(e.key==='Enter')$('#go').click()});
$$('.chip').forEach(b=>b.onclick=()=>{const c=b.dataset.c,cur=norm(num.value);num.value=!cur?c:cur.startsWith(c)?cur.slice(c.length):c+cur;num.oninput();num.focus()});
function cells(c){
  const w=$('#cells');w.innerHTML='';
  const t=String(c).toUpperCase().replace(/[^A-Z0-9]/g,'');code=t;
  const d=t.length===8?t.slice(0,4)+'-'+t.slice(4):t;let i=0;
  for(const ch of d){const s=document.createElement('span');if(ch==='-'){s.className='cell d';s.textContent='–'}else{s.className='cell';s.style.setProperty('--i',i++);s.textContent=ch}w.append(s)}
}
function count(sec){
  let s=sec;clearInterval(tick);
  const f=()=>{
    if(s<=0){$('#left').textContent='انتهى';$('#tm').classList.add('low');clearInterval(tick);return}
    $('#left').textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0');$('#tm').classList.toggle('low',s<=30);s--;
  };
  f();tick=setInterval(f,1000);
}
function burst(){
  if(RM)return;
  for(let i=0;i<14;i++){const e=document.createElement('i');e.className='star';e.innerHTML=IC(['gem','flame','star'][i%3]);e.style.color=['#22e6ff','#ff2bd6','#38f2a8'][i%3];
    e.style.cssText='left:50%;top:40%;--dx:'+(Math.random()*360-180)+'px;--dy:'+(Math.random()*-320-40)+'px';document.body.append(e);setTimeout(()=>e.remove(),1000)}
}
function watch(p){
  clearInterval(poll);
  poll=setInterval(async()=>{try{const j=await jget('/api/status?phone='+encodeURIComponent(p));if(j.connected){stop();stp(4);show('p3');burst();info();loadBots(true)}}catch{}},3000);
}
$('#go').onclick=async()=>{
  err.textContent='';const n=norm(num.value);
  if(n.length<10||n.length>15)return fail('رقم غير صالح. اكتب من 10 لـ 15 رقم مع رمز الدولة.');
  const b=$('#go');b.classList.add('ld');b.disabled=true;
  try{
    const r=await fetch('/api/pair',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({phone:n})});
    const j=await r.json().catch(()=>({}));
    if(!r.ok||!j.code)return fail(j.error||'تعذر إنشاء الكود. حاول تاني.');
    phone=n;$('#tn').textContent=n;cells(j.code);show('p2');stp(2);$('#tm').classList.remove('low');count(j.expiresIn||CFG.codeTtl);watch(n);
  }catch{fail('تعذر الاتصال بالخادم.')}
  finally{b.classList.remove('ld');b.disabled=false}
};
$('#copy').onclick=async()=>{
  try{await navigator.clipboard.writeText(code)}
  catch{const a=document.createElement('textarea');a.value=code;document.body.append(a);a.select();try{document.execCommand('copy')}catch{}a.remove()}
  toast('تم نسخ الكود');
};
const back=()=>{stop();stp(1);show('p1');num.value='';num.oninput();num.focus()};
$('#again').onclick=back;$('#more').onclick=back;

/* active bots */
let BOTS=[];
function drawBots(){
  const q=norm($('#bq').value),l=$('#bl');
  const r=BOTS.filter(b=>!q||String(b.phone).replace(/\D/g,'').endsWith(q));
  $('#bsum').textContent=BOTS.length?BOTS.length+' بوت شغال الآن • مرتبة حسب عدد الرسائل':'';
  l.innerHTML=r.length?r.map((b,i)=>'<div class="bot" style="--i:'+Math.min(i,8)+'"><div class="rank">'+(i+1)+'</div><div style="min-width:0"><b>'+esc(b.name||'Vaelmore')+'</b><small class="ph">'+esc(b.phone||'—')+'</small> <small>• '+(Number(b.messages)||0)+' رسالة</small></div><span class="live">متصل</span></div>').join('')
  :'<div class="empty">'+(BOTS.length?'مفيش نتايج.':'مفيش بوتات شغالة دلوقتي. كن أول واحد')+'</div>';
}
async function loadBots(quiet){
  if(!quiet)$('#bl').innerHTML='<div class="empty">جارٍ التحميل…</div>';
  try{const j=await jget('/api/bots');BOTS=(j.bots||[]).filter(b=>!b.status||b.status==='connected').sort((a,b)=>(Number(b.messages)||0)-(Number(a.messages)||0));drawBots()}
  catch{$('#bl').innerHTML='<div class="empty">تعذر تحميل القائمة.</div>'}
}
$('#bq').oninput=drawBots;$('#rf').onclick=()=>{loadBots();info()};
setInterval(()=>{if(!document.hidden&&!$('#s-bots').hidden)loadBots(true)},20000);

/* guide */
const GS=[['phone','اكتب رقمك','في الصفحة الرئيسية اكتب رقم واتساب مع رمز الدولة، بدون + أو مسافات.'],['key','استلم الكود','اضغط «ثبّت بوتك الآن» وهيظهر كود من 8 خانات صالح لدقائق قليلة. انسخه.'],['dots','افتح الأجهزة المرتبطة','في واتساب اضغط النقاط الثلاث ثم «الأجهزة المرتبطة».'],['link','اضغط ربط جهاز','اختار «ربط جهاز» ثم «الربط برقم الهاتف بدلًا من ذلك» بدل مسح QR.'],['circle-check','أدخل الكود واستمتع','اكتب الكود قبل ما ينتهي، والموقع هيعرفك أول ما البوت يتصل.']];
let gi=0;
function gr(){
  const s=GS[gi];$('#ge').innerHTML=IC(s[0]);$('#gt').textContent=(gi+1)+'. '+s[1];$('#gd').textContent=s[2];
  $('#gn').textContent=(gi+1)+' / '+GS.length;$('#gb').style.width=((gi+1)/GS.length*100)+'%';
  $('#gp').disabled=gi===0;$('#gx').textContent=gi===GS.length-1?'ابدأ التنصيب':'التالي';
  const e=$('#ge');e.style.animation='none';void e.offsetWidth;e.style.animation='';
}
$('#gp').onclick=()=>{if(gi>0){gi--;gr()}};
$('#gx').onclick=()=>{if(gi<GS.length-1){gi++;gr()}else{go('install');setTimeout(()=>num.focus(),300)}};
gr();

$('#share').onclick=async()=>{
  const u=location.href.split('#')[0];
  try{if(navigator.share){await navigator.share({title:'𝐕𝐀𝐄𝐋𝐌𝐎𝐑𝐄 𝐁𝐎𝐓',url:u});return}await navigator.clipboard.writeText(u);toast('تم نسخ الرابط')}catch{toast('تعذرت المشاركة')}
};

/* auth state */
let pendingSignup=null,resetToken=null,otpTick=null;
function startOtpTimer(prefix,seconds){
  clearInterval(otpTick);let s=seconds;
  const el=$('#'+prefix+'-left'),wrap=$('#'+prefix+'-timer');
  const f=()=>{
    if(s<=0){el.textContent='انتهى';wrap.classList.add('low');clearInterval(otpTick);return}
    el.textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0');wrap.classList.toggle('low',s<=30);s--;
  };
  f();otpTick=setInterval(f,1000);
}
['login','signup','reset'].forEach(k=>{
  const inp=$('#'+k+'-phone'),cnt=$('#'+k+'-cnt');
  if(!inp||!cnt)return;
  inp.addEventListener('input',()=>{const n=norm(inp.value).slice(0,15);if(inp.value!==n)inp.value=n;cnt.textContent=n.length+'/15'});
});

/* login */
$('#login-btn').onclick=async()=>{
  const errEl=$('#login-err');errEl.textContent='';
  const phone=norm($('#login-phone').value),password=$('#login-pass').value;
  if(phone.length<10||phone.length>15)return(errEl.textContent='رقم غير صالح');
  if(!password)return(errEl.textContent='كلمة المرور مطلوبة');
  const b=$('#login-btn');b.classList.add('ld');b.disabled=true;
  try{
    const r=await api('/api/auth/login',{method:'POST',body:JSON.stringify({phone,password})});
    if(r.ok){$('#login-pass').value='';go('dashboard');return}
    if(r.code==='phone_not_installed'){errEl.textContent=r.error||'هذا الرقم غير مسجل في نظام التنصيب. ثبّت بوتك أولًا.';return}
    if(r.code==='account_not_created'){
      const c=await showModal({title:'لا يوجد حساب',body:'هذا الرقم مسجل في نظام التنصيب، لكن لم يتم إنشاء حساب له بعد.',buttons:[{label:'إنشاء حساب',value:'create',primary:true},{label:'إلغاء',value:'cancel'}]});
      if(c==='create'){$('#signup-phone').value=phone;$('#signup-phone').dispatchEvent(new Event('input'));go('signup')}
      return;
    }
    if(r.code==='wrong_password'){errEl.textContent='كلمة المرور غير صحيحة';return}
    if(r.code==='account_locked'){errEl.textContent='الحساب مقفل مؤقتًا. حاول لاحقًا.';return}
    if(r.code==='rate_limited'){errEl.textContent=r.error||'محاولات كثيرة. انتظر قليلًا.';return}
    errEl.textContent=r.error||'حدث خطأ غير متوقع';
  }finally{b.classList.remove('ld');b.disabled=false}
};
$('#login-to-signup').onclick=()=>go('signup');
$('#login-to-reset').onclick=()=>go('reset');

/* signup */
$('#signup-btn').onclick=async()=>{
  const errEl=$('#signup-err');errEl.textContent='';
  const phone=norm($('#signup-phone').value),password=$('#signup-pass').value;
  if(phone.length<10||phone.length>15)return(errEl.textContent='رقم غير صالح (10-15 رقمًا)');
  if(password.length<8)return(errEl.textContent='كلمة المرور قصيرة (8 أحرف على الأقل)');
  if(!/[a-zA-Z]/.test(password))return(errEl.textContent='يجب أن تحتوي على حرف واحد على الأقل');
  if(!/\d/.test(password))return(errEl.textContent='يجب أن تحتوي على رقم واحد على الأقل');
  const b=$('#signup-btn');b.classList.add('ld');b.disabled=true;
  try{
    const r=await api('/api/auth/signup/start',{method:'POST',body:JSON.stringify({phone,password})});
    if(r.ok){
      pendingSignup={phone,password};$('#sv-phone').textContent=phone;$('#sv-code').value='';$('#sv-err').textContent='';$('#sv-timer').classList.remove('low');
      go('signup-verify');startOtpTimer('sv',120);setTimeout(()=>$('#sv-code').focus(),120);return;
    }
    if(r.code==='account_exists'){errEl.textContent='يوجد حساب مسجل بهذا الرقم بالفعل.';setTimeout(()=>go('login'),1200);return}
    errEl.textContent=r.error||'تعذر إنشاء الحساب';
  }finally{b.classList.remove('ld');b.disabled=false}
};
$('#signup-to-login').onclick=()=>go('login');
$('#sv-btn').onclick=async()=>{
  const errEl=$('#sv-err');errEl.textContent='';
  if(!pendingSignup){errEl.textContent='انتهت الجلسة. أعد المحاولة من البداية.';return}
  const c=$('#sv-code').value.trim();
  if(!/^\d{6}$/.test(c))return(errEl.textContent='الرمز يجب أن يكون 6 أرقام');
  const b=$('#sv-btn');b.classList.add('ld');b.disabled=true;
  try{
    const r=await api('/api/auth/signup/verify',{method:'POST',body:JSON.stringify({phone:pendingSignup.phone,code:c,password:pendingSignup.password})});
    if(r.ok){
      clearInterval(otpTick);pendingSignup=null;
      await showModal({title:'تم إنشاء الحساب',body:'يمكنك الآن تسجيل الدخول والتحكم في بوتك.',buttons:[{label:'تسجيل الدخول',value:'ok',primary:true}]});
      go('login');return;
    }
    const msg={'wrong-code':'الرمز غير صحيح','expired':'انتهت صلاحية الرمز. اطلب رمزًا جديدًا.','too-many-attempts':'تجاوزت المحاولات. اطلب رمزًا جديدًا.','account_exists':'يوجد حساب بهذا الرقم. سجّل الدخول.','invalid-format':'الرمز يجب أن يكون 6 أرقام'};
    errEl.textContent=msg[r.code]||r.error||'فشل التحقق';
  }finally{b.classList.remove('ld');b.disabled=false}
};
$('#sv-resend').onclick=async()=>{
  const errEl=$('#sv-err');errEl.textContent='';
  if(!pendingSignup)return(errEl.textContent='انتهت الجلسة. ارجع وابدأ من جديد.');
  const r=await api('/api/auth/signup/start',{method:'POST',body:JSON.stringify(pendingSignup)});
  if(r.ok){startOtpTimer('sv',120);toast('تم إرسال رمز جديد')}else errEl.textContent=r.error||'تعذر إعادة الإرسال';
};
$('#sv-back').onclick=()=>{clearInterval(otpTick);pendingSignup=null;go('signup')};

/* reset */
$('#reset-btn').onclick=async()=>{
  const errEl=$('#reset-err');errEl.textContent='';
  const phone=norm($('#reset-phone').value);
  if(phone.length<10||phone.length>15)return(errEl.textContent='رقم غير صالح');
  const b=$('#reset-btn');b.classList.add('ld');b.disabled=true;
  try{
    const r=await api('/api/auth/reset/start',{method:'POST',body:JSON.stringify({phone})});
    if(r.ok){
      $('#rv-phone').textContent=phone;$('#rv-code').value='';$('#rv-err').textContent='';$('#rv-timer').classList.remove('low');
      resetToken=null;window.__resetPhone=phone;go('reset-verify');startOtpTimer('rv',120);setTimeout(()=>$('#rv-code').focus(),120);return;
    }
    errEl.textContent=r.error||'تعذر إرسال الرمز';
  }finally{b.classList.remove('ld');b.disabled=false}
};
$('#reset-to-login').onclick=()=>go('login');
$('#rv-btn').onclick=async()=>{
  const errEl=$('#rv-err');errEl.textContent='';
  const c=$('#rv-code').value.trim(),phone=window.__resetPhone;
  if(!phone)return(errEl.textContent='انتهت الجلسة. ابدأ من جديد.');
  if(!/^\d{6}$/.test(c))return(errEl.textContent='الرمز يجب أن يكون 6 أرقام');
  const b=$('#rv-btn');b.classList.add('ld');b.disabled=true;
  try{
    const r=await api('/api/auth/reset/verify',{method:'POST',body:JSON.stringify({phone,code:c})});
    if(r.ok){clearInterval(otpTick);resetToken=r.resetToken;go('reset-choose');return}
    const msg={'wrong-code':'الرمز غير صحيح','expired':'انتهت صلاحية الرمز. اطلب رمزًا جديدًا.','too-many-attempts':'تجاوزت المحاولات. اطلب رمزًا جديدًا.'};
    errEl.textContent=msg[r.code]||r.error||'فشل التحقق';
  }finally{b.classList.remove('ld');b.disabled=false}
};
$('#rv-resend').onclick=async()=>{
  const errEl=$('#rv-err');errEl.textContent='';
  const phone=window.__resetPhone;
  if(!phone)return(errEl.textContent='انتهت الجلسة. ابدأ من جديد.');
  const r=await api('/api/auth/reset/start',{method:'POST',body:JSON.stringify({phone})});
  if(r.ok){startOtpTimer('rv',120);toast('تم إرسال رمز جديد')}else errEl.textContent=r.error||'تعذر إعادة الإرسال';
};
$('#rc-login').onclick=async()=>{
  if(!resetToken){toast('انتهت الجلسة');return go('reset')}
  const b=$('#rc-login');b.classList.add('ld');b.disabled=true;
  try{
    const r=await api('/api/auth/reset/login',{method:'POST',body:JSON.stringify({resetToken})});
    if(r.ok){resetToken=null;window.__resetPhone=null;go('dashboard');return}
    toast(r.error||'تعذر الدخول');go('reset');
  }finally{b.classList.remove('ld');b.disabled=false}
};
$('#rc-password').onclick=()=>{
  if(!resetToken){toast('انتهت الجلسة');return go('reset')}
  $('#rp-pass').value='';$('#rp-pass2').value='';$('#rp-err').textContent='';go('reset-password');
};
$('#rp-btn').onclick=async()=>{
  const errEl=$('#rp-err');errEl.textContent='';
  if(!resetToken)return(errEl.textContent='انتهت الجلسة. ابدأ من جديد.');
  const p1=$('#rp-pass').value,p2=$('#rp-pass2').value;
  if(p1.length<8)return(errEl.textContent='كلمة المرور قصيرة (8 أحرف على الأقل)');
  if(!/[a-zA-Z]/.test(p1))return(errEl.textContent='يجب أن تحتوي على حرف واحد على الأقل');
  if(!/\d/.test(p1))return(errEl.textContent='يجب أن تحتوي على رقم واحد على الأقل');
  if(p1!==p2)return(errEl.textContent='كلمتا المرور غير متطابقتين');
  const b=$('#rp-btn');b.classList.add('ld');b.disabled=true;
  try{
    const r=await api('/api/auth/reset/password',{method:'POST',body:JSON.stringify({resetToken,password:p1})});
    if(r.ok){
      resetToken=null;window.__resetPhone=null;
      await showModal({title:'تم تحديث كلمة المرور',body:'تم تسجيل دخولك تلقائيًا. جارٍ تحويلك للوحة التحكم.',buttons:[{label:'متابعة',value:'ok',primary:true}]});
      go('dashboard');return;
    }
    if(r.code==='same_password'){errEl.textContent='اختر كلمة مرور مختلفة عن الحالية';return}
    errEl.textContent=r.error||'تعذر تحديث كلمة المرور';
  }finally{b.classList.remove('ld');b.disabled=false}
};

/* dashboard */
const fmt=t=>{if(!t)return'—';const d=new Date(t);return d.toLocaleDateString('ar-EG',{day:'numeric',month:'short',year:'numeric'})+' · '+d.toLocaleTimeString('ar-EG',{hour:'2-digit',minute:'2-digit'})};
const ago=t=>{if(!t)return'';const s=Math.max(0,(Date.now()-new Date(t))/1000|0);return s<60?'الآن':s<3600?'منذ '+(s/60|0)+' د':s<86400?'منذ '+(s/3600|0)+' س':'منذ '+(s/86400|0)+' يوم'};

function renderSleepButton(isOn){
  const btn=$('#btn-sleep');if(!btn)return;
  btn.dataset.state=isOn?'on':'off';
  btn.innerHTML=isOn?IC('sun','ti')+'اصحى':IC('moon','ti')+'نام';
}
function renderPrivateButton(isOn){
  const btn=$('#btn-private');if(!btn)return;
  btn.dataset.state=isOn?'on':'off';
  btn.innerHTML=isOn?IC('lock','ti')+'قفل الخاص':IC('unlock','ti')+'تشغيل الخاص';
}

async function loadDashboard(){
  const r=await api('/api/dashboard/me');
  if(!r.ok){go('login');return}
  const user=r.user||{};
  const bot=r.bot||{};

  const displayName=(user.name&&String(user.name).trim())||'مستخدم';
  $('#dash-name').textContent=displayName;
  $('#dash-phone').textContent=user.phone?'+'+user.phone:'—';

  const av=$('#dash-avatar');
  if(bot.avatar){av.style.background='url("'+bot.avatar+'") center/cover';av.style.color='transparent';av.textContent=''}
  else{av.style.background='';av.style.color='';av.innerHTML=IC('crest')}

  const st=$('#dash-status');
  st.textContent=bot.connected?'متصل':'غير متصل';
  st.classList.toggle('off',!bot.connected);

  $('#dash-row-phone').textContent=bot.phone?'+'+bot.phone:'—';
  $('#dash-row-status').innerHTML='<span class="sd '+(bot.connected?'on':'off')+'"></span>'+(bot.connected?'متصل':(bot.sessionStatus==='pairing'?'في انتظار الربط':'غير متصل'));
  $('#dash-row-msgs').textContent=Number(bot.commandCount??0).toLocaleString('en');
  $('#dash-row-reg').textContent=fmt(bot.registeredAt);
  $('#dash-row-seen').textContent=fmt(bot.lastSeenAt);
  $('#dash-row-ago').textContent=bot.connected?'• متصل الآن':(ago(bot.lastSeenAt)?'• '+ago(bot.lastSeenAt):'');
  $('#dash-upd').textContent='تحديث '+new Date().toLocaleTimeString('ar-EG',{hour:'2-digit',minute:'2-digit'});

  renderSleepButton(r.sleep?.global===true);
  renderPrivateButton(r.private?.mode===true);
}

async function toggleSleep(){
  const btn=$('#btn-sleep');
  if(!btn||btn.dataset.busy==='true')return;
  btn.dataset.busy='true';
  try{
    const r=await api('/api/dashboard/sleep/toggle',{method:'POST'});
    if(r.ok){
      const isOn=r.sleep?.global===true;
      renderSleepButton(isOn);
      toast(isOn?'تم تغيير وضع البوت إلى الخاص':'تم تفعيل الوضع العام');
    }else{
      toast(r.error||'تعذر تغيير الحالة');
    }
  }finally{
    btn.dataset.busy='false';
  }
}

async function togglePrivate(){
  const btn=$('#btn-private');
  if(!btn||btn.dataset.busy==='true')return;
  btn.dataset.busy='true';
  try{
    const r=await api('/api/dashboard/private/toggle',{method:'POST'});
    if(r.ok){
      const isOn=r.private?.mode===true;
      renderPrivateButton(isOn);
      toast(isOn?'تم تفعيل الوضع الخاص':'تم إيقاف الوضع الخاص');
    }else{
      toast(r.error||'تعذر تغيير الحالة');
    }
  }finally{
    btn.dataset.busy='false';
  }
}

$('#dash-logout').onclick=async()=>{await api('/api/auth/logout',{method:'POST'});toast('تم تسجيل الخروج');go('home')};
$('#btn-sleep')?.addEventListener('click',toggleSleep);
$('#btn-private')?.addEventListener('click',togglePrivate);
setInterval(()=>{if(!document.hidden&&!$('#s-dashboard').hidden)loadDashboard()},15000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&!$('#s-dashboard').hidden)loadDashboard()});

/* upgrades: back buttons, Enter, OTP, cooldown */
$$('.backbtn,[data-back]').forEach(b=>b.addEventListener('click',()=>{
  const t=b.dataset.back;clearInterval(otpTick);
  if(t==='reset')resetToken=null;
  if(t==='signup')pendingSignup=null;
  go(t);
}));
const onEnter=(id,fn)=>{const el=$(id);if(el)el.addEventListener('keydown',e=>{if(e.key==='Enter')fn()})};
onEnter('#login-phone',()=>$('#login-pass').focus());
onEnter('#login-pass',()=>$('#login-btn').click());
onEnter('#signup-pass',()=>$('#signup-btn').click());
onEnter('#reset-phone',()=>$('#reset-btn').click());
onEnter('#rp-pass2',()=>$('#rp-btn').click());
[['sv-code','sv-btn','sv-err'],['rv-code','rv-btn','rv-err']].forEach(([i,b,e])=>{
  const el=$('#'+i);if(!el)return;
  el.addEventListener('input',()=>{el.value=norm(el.value).slice(0,6);$('#'+e).textContent='';if(el.value.length===6)$('#'+b).click()});
});
const cool=(btn,sec=30)=>{const t=btn.textContent;btn.disabled=true;let s=sec;const h=setInterval(()=>{btn.textContent=t+' ('+s+')';if(--s<0){clearInterval(h);btn.textContent=t;btn.disabled=false}},1000)};
['#sv-resend','#rv-resend'].forEach(id=>{const el=$(id);if(el)el.addEventListener('click',()=>setTimeout(()=>cool(el),400))});

/* eye toggle for all password fields */
$$('input[type=password]').forEach(inp=>{
  const w=document.createElement('div');w.className='pw';
  inp.parentNode.insertBefore(w,inp);w.appendChild(inp);
  const b=document.createElement('button');b.type='button';b.className='eye';b.setAttribute('aria-label','إظهار كلمة المرور');b.setAttribute('aria-pressed','false');
  b.innerHTML='<svg class="see" viewBox="0 0 24 24"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg><svg class="off" viewBox="0 0 24 24"><path d="M3 3l18 18M10.6 5.1A10 10 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3.2 4M6.7 6.7C3.8 8.5 2 12 2 12s3.6 7 10 7c1.7 0 3.2-.4 4.5-1M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>';
  b.addEventListener('click',()=>{
    const show=inp.type==='password';inp.type=show?'text':'password';
    b.classList.toggle('on',show);b.setAttribute('aria-pressed',show);
    b.setAttribute('aria-label',show?'إخفاء كلمة المرور':'إظهار كلمة المرور');
    inp.focus();
  });
  w.appendChild(b);
});

/* bootstrap */
(async()=>{
  try{const r=await api('/api/auth/me');if(r.ok){go('dashboard',true);return}}catch{}
  go(location.hash.slice(1)||'home',true);
})().finally(()=>$('#main-el').classList.remove('booting'));
})();