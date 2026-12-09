(()=>{'use strict';
// Demo form email delivery (Web3Forms). Get a free access key at https://web3forms.com using scaling@solulab.com, then paste it below.
const WEB3FORMS_ACCESS_KEY='c254ec21-73fc-48ed-83fb-75a3322a0e8c';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
// Preserve first-touch campaign attribution for the current browser session.
const params=new URLSearchParams(location.search);['utm_source','utm_medium','utm_campaign','utm_term','utm_content'].forEach(k=>{if(params.has(k)&&params.get(k)){try{sessionStorage.setItem('solulab_'+k,params.get(k));}catch(_){}}});
const form=$('#demo-form');if(form){const status=$('#form-status'),btn=$('#demo-submit'),btnLabel=btn?btn.textContent:'';const fields={name:$('#full_name'),email:$('#email'),company:$('#company_name'),phone:$('#phone')};
if(fields.phone){fields.phone.setAttribute('maxlength','22');fields.phone.addEventListener('input',()=>{const p=fields.phone,v=p.value;let d=0,o='';for(const c of v){if(/\d/.test(c)){if(d<15){o+=c;d++;}}else if(/[+()\-\s]/.test(c)&&!(c==='+'&&o.length)){o+=c;}}if(o!==v){const pos=p.selectionStart-(v.length-o.length);p.value=o;try{p.setSelectionRange(pos,pos);}catch(_){}}});}
const personal=['gmail.com','yahoo.com','hotmail.com','outlook.com'];
function err(key,msg){const el=$(`[data-error="${key}"]`);if(el)el.textContent=msg||'';const input=fields[key];if(input){input.setAttribute('aria-invalid',msg?'true':'false');}}
function validate(key){const v=(fields[key]?.value||'').trim();let m='';if(['name','email','company'].includes(key)&&!v)m='Please complete this required field.';if(key==='email'&&v&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v))m='Please enter a valid work email address.';if(key==='phone'&&v){if(!/^[0-9+()\-\s]+$/.test(v)||((v.match(/\d/g)||[]).length<7)||((v.match(/\d/g)||[]).length>15))m='Enter a valid phone number with 7-15 digits.';}err(key,m);return !m;}
Object.keys(fields).forEach(k=>{fields[k]?.addEventListener('input',()=>validate(k));fields[k]?.addEventListener('blur',()=>validate(k));});
form.addEventListener('submit',async e=>{e.preventDefault();let ok=true;Object.keys(fields).forEach(k=>{if(!validate(k))ok=false;});if(!ok){status.className='form-status failure';status.textContent='Please check the highlighted fields and try again.';const first=$('[aria-invalid="true"]');first?.focus();return;}
const email=fields.email.value.trim(),domain=email.split('@')[1]?.toLowerCase();if(personal.includes(domain)){status.className='form-status info';status.textContent='Please use your work email so we can tailor the demo to your company. You can still submit this request.';}
const fd=new FormData(form),val=k=>String(fd.get(k)||'').trim(),data=new FormData();data.set('access_key',WEB3FORMS_ACCESS_KEY);data.set('subject','New Construction ERP Demo Request - '+val('company'));data.set('from_name','DATUM Website');data.set('replyto',val('email'));if(val('_honey'))data.set('botcheck','1');[['Full Name','name'],['Work Email','email'],['Company','company'],['Phone','phone'],['Company Size','company_size'],['Biggest Challenge','biggest_challenge'],['Description','message']].forEach(([l,k])=>{if(form.elements[k])data.set(l,val(k)||'Not provided');});data.set('Submitted At',new Date().toLocaleString('en-GB',{dateStyle:'medium',timeStyle:'short'})+' ('+(Intl.DateTimeFormat().resolvedOptions().timeZone||'local time')+')');data.set('Page',/^https?:/.test(location.href)?location.href.split('?')[0]:'Shared HTML file');data.set('Referrer',document.referrer||'Direct visit');[['UTM Source','utm_source'],['UTM Medium','utm_medium'],['UTM Campaign','utm_campaign'],['UTM Term','utm_term'],['UTM Content','utm_content']].forEach(([l,k])=>{let v='';try{v=sessionStorage.getItem('solulab_'+k)||'';}catch(_){}if(v)data.set(l,v);});
btn.disabled=true;btn.textContent='Sending…';btn.setAttribute('aria-busy','true');status.className='form-status';if(!status.textContent)status.textContent='Sending your request securely…';
try{if(!WEB3FORMS_ACCESS_KEY||WEB3FORMS_ACCESS_KEY.startsWith('YOUR_'))throw new Error('Web3Forms access key is not set in script.js');const res=await fetch('https://api.web3forms.com/submit',{method:'POST',body:data,headers:{'Accept':'application/json'}});let result={};try{result=await res.json()}catch(_){}if(!res.ok||result.success===false)throw new Error(result.message||'Submission failed');
try{if(typeof window.gtag==='function')window.gtag('event','generate_lead',{form_name:'construction_erp_demo'});}catch(_){}try{if(Array.isArray(window.dataLayer))window.dataLayer.push({event:'demo_request_submitted'});}catch(_){}try{if(typeof window.fbq==='function')window.fbq('track','Lead');}catch(_){}// LinkedIn Insight: add window.lintrk('track',{conversion_id: YOUR_CONVERSION_ID}) here after inserting your LinkedIn conversion ID.
const first=fields.name.value.trim().split(/\s+/)[0]||'there';form.hidden=true;status.className='form-status success';status.setAttribute('role','status');status.innerHTML='Thank you, '+first.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))+'! 🎉 Your demo request has been received. Our Construction ERP specialist will contact you within 1 business day.';
}catch(ex){console.error('Demo form submission failed:',ex);status.className='form-status failure';status.setAttribute('role','alert');const mb='mailto:scaling@solulab.com?subject='+encodeURIComponent('Construction ERP Demo Request - '+val('company'))+'&body='+encodeURIComponent('Name: '+val('name')+'\nWork email: '+val('email')+'\nCompany: '+val('company')+'\nBiggest challenge: '+val('biggest_challenge')+'\nDescription: '+(val('message')||'Not provided'));status.innerHTML='We could not send your request from here. This can happen when the page is opened inside a preview (for example Teams or OneDrive) or without an internet connection. Please open it in Chrome or Edge and try again, or <a href="'+mb+'">send it to scaling@solulab.com by email</a>.';btn.disabled=false;btn.textContent=btnLabel;btn.removeAttribute('aria-busy');}
});}
// ROI calculator
const roi=$('#roi-calc');if(roi){const fmt=n=>'AED '+Math.round(n).toLocaleString('en-US');const calc=()=>{const v=id=>Math.max(0,Number($('#'+id).value)||0);const rev=v('revenue'),over=v('overrun'),mat=v('materials'),finance=v('finance'),impl=v('implementation'),annual=v('annual_cost');const gross=rev*(over/100+mat/100)+finance;const net=gross-annual;const first=net-impl;const pay=net>0?impl/(net/12):Infinity;const payMsg=net<=0?'Not reached':impl===0?'Immediate':pay.toFixed(1)+' months';$('#roi-gross').textContent=fmt(gross);$('#roi-net').textContent=fmt(first);$('#roi-payback').textContent=payMsg;$('#roi-working').textContent=fmt(rev*(v('working')/100));$('#roi-note').textContent=net<=0?'Payback cannot be calculated: with these assumptions the annual benefit does not exceed the annual recurring ERP cost. Review the inputs with your finance team.':impl===0?'No one-time implementation investment entered, so there is no payback period to recover.':'Estimates are based on the values you enter. Actual results depend on your projects, data and implementation scope.';};roi.addEventListener('input',calc);calc();$('#roi-print')?.addEventListener('click',()=>window.print());}
// Product prototype tabs
$$('[data-screen]').forEach(b=>b.addEventListener('click',()=>{$$('[data-screen]').forEach(x=>x.classList.toggle('active',x===b));$$('.screen').forEach(x=>x.hidden=x.id!==b.dataset.screen);}));
// Prototype workspace personalisation
const dc=$('#demo-company');if(dc){const dp=$('#demo-project'),dv=$('#demo-contract');const sync=()=>{$('#demo-heading').textContent=dc.value.trim()||'Your Construction Company';$('#demo-subheading').textContent=(dp.value.trim()||'Harbour View Development')+' · Project overview';const n=Math.max(0,Number(dv.value)||0);$('#demo-value').textContent='AED '+(n>=1e6?(n/1e6).toFixed(1)+'M':n>=1e3?Math.round(n/1e3)+'K':n);};[dc,dp,dv].forEach(x=>x.addEventListener('input',sync));sync();}
// Product demo live scenario calculators
if($('[data-calc]')){const num=id=>Math.max(0,Number($('#'+id)?.value)||0);const out=(k,t)=>{const e=$('[data-out="'+k+'"]');if(e)e.textContent=t;};
const aed=n=>{const a=Math.abs(n),sg=n<0?'−':'';return sg+'AED '+(a>=1e6?(+(a/1e6).toFixed(2))+'M':a>=1e4?(+(a/1e3).toFixed(1))+'K':Math.round(a).toLocaleString('en-US'));};
const pct=n=>(Number.isFinite(n)?(+n.toFixed(1)):0)+'%';
const margin=()=>{const C=num('m_contract'),m=num('m_margin');const d={materials:num('m_materials'),labour:num('m_labour'),subs:num('m_subs'),rework:num('m_rework')};const inc=d.materials+d.labour+d.subs+d.rework;const budget=C*(1-m/100),orig=C-budget,fcost=budget+inc,fprofit=C-fcost,fm=C>0?fprofit/C*100:0,gap=m-fm;
out('m_orig',aed(orig));out('m_fprofit',aed(fprofit));out('m_risk',aed(inc));out('m_budget',aed(budget));out('m_fcost',aed(fcost));out('m_fmargin',pct(fm));out('m_total',aed(inc));
const names={materials:'material purchase commitments',labour:'labour and overtime',subs:'subcontractor changes',rework:'rework and other costs'};const top=Object.entries(d).filter(([,v])=>v>0).sort((a,b)=>b[1]-a[1]).slice(0,2).map(([k])=>names[k]);
out('m_action',!C?'Enter a contract value to see the forecast.':inc===0?'Costs are tracking to budget. Keep reviewing commitments and actuals against the approved budget.':fprofit<0?'The project is now forecast to make a loss of '+aed(-fprofit)+'. Escalate to management and review '+top.join(' and ')+' immediately.':'Review '+top.join(' and ')+'. The expected margin is '+(+gap.toFixed(1))+' percentage points below target.');};
const delay=()=>{const orders=num('d_orders'),risk=num('d_risk'),acts=num('d_acts'),days=num('d_days'),daily=num('d_daily'),exp=num('d_expedite');const cost=acts*days*daily,net=cost-exp,share=orders>0?Math.min(100,risk/orders*100):0;
out('d_share',pct(share));out('d_cost',aed(cost));out('d_net',(net>=0?'Saves ':'Costs ')+aed(Math.abs(net)));
out('d_action',risk===0?'No deliveries are currently at risk. Keep confirming supplier dates against the site programme.':cost===0?'Enter the expected delay and daily cost to size the impact of the '+risk+' at-risk deliveries.':net>0?'Expedite or source alternates for the '+risk+' at-risk deliveries: it costs '+aed(exp)+' against a potential delay cost of '+aed(cost)+'. Confirm owners and revised dates today.':'Expediting costs more than the potential delay. Re-sequence the '+acts+' impacted activities and agree revised delivery dates with suppliers.');};
const cash=()=>{const cl=num('c_claims'),rt=num('c_retention'),od=num('c_overdue'),days=num('c_days'),rate=num('c_rate');const total=cl+rt+od,monthly=total*rate/100/12,delayCost=cl*rate/100*days/365;
out('c_total',aed(total));out('c_monthly',aed(monthly));out('c_delay',aed(delayCost));
const big=[['claims',cl],['overdue',od],['retention',rt]].sort((a,b)=>b[1]-a[1])[0];
out('c_action',total===0?'No cash is tied up in claims, retention or overdue receivables.':big[0]==='claims'?'Prioritize certification of the '+aed(cl)+' in claims under review. At '+days+' days to certify, the delay costs about '+aed(delayCost)+' in financing.':big[0]==='overdue'?'Escalate follow-up on '+aed(od)+' of overdue receivables and agree payment dates with each client.':'Plan the release of '+aed(rt)+' in retention: confirm defects-liability dates and completion documents.');};
const map={margin,delay,cash};$$('[data-calc]').forEach(p=>{const fn=map[p.dataset.calc];if(fn){p.addEventListener('input',fn);fn();}});}
// Open a scenario tab from links elsewhere on the page
$$('[data-open]').forEach(a=>a.addEventListener('click',()=>$('[data-screen="'+a.dataset.open+'"]')?.click()));
// Hide the sticky demo bar while the demo form is on screen
const sticky=$('.hp-sticky'),rd=$('#request-demo');if(sticky&&rd&&'IntersectionObserver' in window){new IntersectionObserver(es=>es.forEach(e=>sticky.classList.toggle('hide',e.isIntersecting)),{threshold:.15}).observe(rd);}
// Readiness assessment
const assess=$('#assessment');if(assess){const levels=['Not in place','Mostly manual','Partially connected','Connected and measured'];const tips={1:'Unify budget, commitment and actual cost tracking by cost code.',2:'Standardize forecast-at-completion updates on a fixed cycle.',3:'Route purchase requests through traceable, role-based approvals.',4:'Share supplier delivery status with site teams in one place.',5:'Give every project location shared inventory visibility.',6:'Use one daily site report format across all projects.',7:'Track subcontractor scopes, progress and commitments together.',8:'Control variations through a single change-approval workflow.',9:'Link progress claims, retention and collections in one view.',10:'Build cross-project dashboards from connected ERP data.'};const esc=t=>t.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));const update=()=>{const sel=$$('select[data-score]',assess);const done=sel.filter(x=>x.value!=='');const gaps=$('#assessment-gaps');if(!done.length){$('#assessment-score').textContent='';$('#assessment-label').textContent='Answer the questions to see your result';$('#assessment-summary').textContent='Your result will update as you answer the questions.';gaps.innerHTML='';return;}const vals=done.map(x=>Number(x.value));const score=Math.round(vals.reduce((a,b)=>a+b,0)/(vals.length*3)*100);$('#assessment-score').textContent=score+'%';$('#assessment-label').textContent=score<35?'Early-stage digital maturity':score<70?'Developing operational maturity':'Advanced operational maturity';const start=score<35?'Start with unified project cost, procurement and finance visibility.':score<70?'Prioritize integration, forecasting and consistent site reporting.':'Focus on predictive insights, automation and continuous optimization.';$('#assessment-summary').textContent=(done.length<sel.length?'Based on '+done.length+' of '+sel.length+' answers. ':'')+'Suggested starting point: '+start;const items=sel.map((x,k)=>({k:k+1,v:x.value===''?null:Number(x.value),q:x.getAttribute('aria-label')})).filter(o=>o.v!==null&&o.v<3).sort((a,b)=>a.v-b.v||a.k-b.k).slice(0,3);const dist=levels.map((l,i)=>l+': '+vals.filter(v=>v===i).length).join(' · ');const strong=sel.map((x,k)=>({v:x.value===''?null:Number(x.value),q:x.getAttribute('aria-label')})).filter(o=>o.v!==null&&o.v>=2&&!items.some(i=>i.q===o.q)).sort((a,b)=>b.v-a.v).slice(0,3);gaps.innerHTML='<div class="result"><b>Response distribution</b><p class="smallprint" style="margin:6px 0 0">'+dist+'</p></div>'+'<div class="result"><b>Strongest workflow areas</b>'+(strong.length?'<ul style="margin:8px 0 0;padding-left:18px">'+strong.map(o=>'<li>'+esc(o.q)+' <span class="muted">('+levels[o.v]+')</span></li>').join('')+'</ul>':'<p>No strong areas yet. Answers so far are "Not in place" or "Mostly manual".</p>')+'</div>'+'<div class="result"><b>Areas that may need attention</b>'+(items.length?'<ul style="margin:8px 0 0;padding-left:18px">'+items.map(o=>'<li style="margin-bottom:8px">'+esc(o.q)+' <span class="muted">('+levels[o.v]+')</span><br><small>Improvement opportunity: '+esc(tips[o.k])+'</small></li>').join('')+'</ul>':'<p>No areas flagged so far. All answered workflows are connected and measured.</p>')+'</div>';};assess.addEventListener('change',update);update();$('#assessment-print')?.addEventListener('click',()=>window.print());}
})();
// Homepage live scenario cards (margin, delay, cash) with AED/USD switch. USD pegged at 1 USD = 3.6725 AED.
(function(){const RATE=3.6725;
const live=(id,calc)=>{const box=document.getElementById(id);if(!box)return;const cur=box.querySelector('select[data-currency]');const money=[...box.querySelectorAll('[data-money]')];
const c={usd:()=>cur.value==='USD',
 el:i=>box.querySelector('#'+i),
 aed:i=>Number(box.querySelector('#'+i).dataset.aed)||0,
 num:i=>Math.max(0,Number(box.querySelector('#'+i).value)||0),
 out:(k,t)=>box.querySelectorAll('[data-o="'+k+'"],[data-hm="'+k+'"]').forEach(e=>e.textContent=t),
 fmt:v=>{const x=cur.value==='USD'?v/RATE:v,a=Math.abs(x),sg=x<0?'-':'';let t;if(a>=1e6)t=(a/1e6).toFixed(a>=1e7?1:2).replace(/\.?0+$/,'')+'M';else if(a>=1e3)t=(a/1e3).toFixed(a>=1e5?0:1).replace(/\.0$/,'')+'K';else t=Math.round(a).toLocaleString('en-US');return sg+cur.value+' '+t;},
 box};
const run=()=>{calc(c);c.out('rate',c.usd()?'USD values converted at 1 USD = 3.6725 AED.':'');};
money.forEach(el=>el.addEventListener('input',()=>{el.dataset.aed=Math.max(0,Number(el.value)||0)*(c.usd()?RATE:1);run();}));
box.addEventListener('input',e=>{if(e.target!==cur&&!e.target.hasAttribute('data-money'))run();});
cur.addEventListener('change',()=>{const r=c.usd()?RATE:1;money.forEach(el=>{el.value=Math.round((Number(el.dataset.aed)||0)/r);});box.querySelectorAll('[data-cur-sym]').forEach(e=>e.textContent=cur.value);run();});
run();};
const pts=x=>x.toFixed(1).replace(/\.0$/,'');
const cap=t=>t.charAt(0).toUpperCase()+t.slice(1);
const join=a=>a.length<2?(a[0]||''):a.slice(0,-1).join(', ')+' and '+a[a.length-1];

live('hp-margin-calc',c=>{const C=c.aed('hm_contract'),m=Math.min(100,c.num('hm_margin'));
 const d=[['material purchase commitments',c.aed('hm_materials')],['labour and overtime',c.aed('hm_labour')],['subcontractor changes',c.aed('hm_subs')],['rework and other costs',c.aed('hm_rework')]];
 const inc=d.reduce((a,x)=>a+x[1],0),orig=C*m/100,fp=orig-inc,fm=C?fp/C*100:0;
 c.out('orig',c.fmt(orig));c.out('fprofit',c.fmt(fp));c.out('risk',c.fmt(inc));c.out('fmargin',(C?fm.toFixed(1):'0.0')+'%');
 const top=d.filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]).slice(0,2).map(x=>x[0]);
 c.out('action',!C?'Enter a contract value to see the forecast margin.':inc<=0?'No projected cost increase entered. The project is on track for its '+pts(m)+'% expected margin.':cap('Review '+join(top)+'. The expected margin is '+pts(m-fm)+' percentage points below target'+(fp<0?' and the project is now forecast to make a loss.':'.')));});

live('hp-delay-calc',c=>{const h=c.num('hd_hours'),daily=c.aed('hd_daily'),days=c.num('hd_days');
 const acts={hd_s1:'complete the formwork installation',hd_s2:'confirm the steel delivery',hd_s3:'escalate the consultant inspection',hd_s4:'confirm crew availability with the subcontractor'};
 const open=[];Object.keys(acts).forEach(i=>{const sel=c.el(i),o=sel.value==='open';sel.className='hm-status '+(o?sel.dataset.openCls:'ok');if(o)open.push(acts[i]);});
 const n=open.length,exp=n?daily*days:0;
 c.out('hours',pts(h)+' hrs');c.out('blockers',String(n));c.out('exposure',c.fmt(exp));
 c.box.querySelector('[data-o="blockers"]').parentElement.className=n?'warn':'';c.box.querySelector('[data-o="exposure"]').parentElement.className=n?'bad':'';
 c.out('action',!n?'All prerequisites are complete. The pour can proceed as scheduled in '+pts(h)+' hrs.':cap(join(open))+' before mobilizing equipment. '+n+' open blocker'+(n>1?'s':'')+' could cost '+c.fmt(exp)+' if the pour slips '+pts(days)+' day'+(days===1?'':'s')+'.');});

live('hp-cash-calc',c=>{const ob=c.aed('hc_oblig');const st=[['hc_unsub','payment application preparation'],['hc_cert','certification follow-ups'],['hc_var','variation approvals'],['hc_over','overdue invoice collection'],['hc_ret','retention release']].map(([i,a])=>({v:c.aed(i),r:Number(c.el(i).dataset.rate)/100,a}));
 const pipe=st.reduce((s,x)=>s+x.v,0),col=st.reduce((s,x)=>s+x.v*x.r,0),gap=ob-col;
 c.out('pipeline',c.fmt(pipe));c.out('oblig',c.fmt(ob));c.out('collect',c.fmt(col));
 c.out('gaplabel',gap>0?'Funding gap':'Funding surplus');c.out('gap',c.fmt(Math.abs(gap)));c.box.querySelector('[data-o-box="gap"]').className=gap>0?'bad':'good';
 const top=st.filter(x=>x.v>0).sort((a,b)=>b.v-a.v).slice(0,2).map(x=>x.a);
 c.out('action',!pipe?'Enter pipeline values to see expected collections.':'Prioritize '+join(top)+'. Expected 30-day collections are '+c.fmt(col)+(gap>0?', leaving a funding gap of '+c.fmt(gap)+'.':', covering 30-day obligations with '+c.fmt(-gap)+' to spare.'));});
})();

// Description field: 500 character limit with live counter
(function(){const m=document.getElementById('message'),c=document.getElementById('message-count');if(!m||!c)return;const max=Number(m.getAttribute('maxlength'))||500;const u=()=>{if(m.value.length>max)m.value=m.value.slice(0,max);c.textContent=m.value.length+' / '+max;c.classList.toggle('limit',m.value.length>=max);};m.addEventListener('input',u);m.form&&m.form.addEventListener('reset',()=>setTimeout(u));u();})();

/* v4: mobile menu, tabs, filters (added) */
(function(){
  var nav=document.querySelector('.nav'),b=document.querySelector('.nav-burger');
  if(nav&&b){b.addEventListener('click',function(){nav.classList.toggle('open');});
    nav.querySelectorAll('.navlinks a').forEach(function(a){a.addEventListener('click',function(){if(!a.parentElement.classList.contains('dd')||window.innerWidth>1020)nav.classList.remove('open');});});}
  document.querySelectorAll('[data-tabs]').forEach(function(box){
    var btns=box.querySelectorAll('.x-tabs button'),panes=box.querySelectorAll('.x-pane');
    btns.forEach(function(btn){btn.addEventListener('click',function(){
      btns.forEach(function(x){x.classList.toggle('on',x===btn);});
      panes.forEach(function(p){p.classList.toggle('on',p.getAttribute('data-pane')===btn.getAttribute('data-tab'));});});});});
  document.querySelectorAll('[data-filters]').forEach(function(box){
    var target=document.querySelector(box.getAttribute('data-filters'));if(!target)return;
    box.querySelectorAll('button').forEach(function(btn){btn.addEventListener('click',function(){
      box.querySelectorAll('button').forEach(function(x){x.classList.toggle('on',x===btn);});
      var f=btn.getAttribute('data-filter');
      target.querySelectorAll('[data-cat]').forEach(function(it){it.style.display=(f==='all'||(' '+it.getAttribute('data-cat')+' ').indexOf(' '+f+' ')>-1)?'':'none';});});});});
})();

/* video chapters (added) */
(function(){document.querySelectorAll('.erp-chapters[data-video]').forEach(function(list){
  var v=document.getElementById(list.getAttribute('data-video'));if(!v)return;
  var items=[].slice.call(list.querySelectorAll('li'));
  items.forEach(function(li){var b=li.querySelector('button');b.addEventListener('click',function(){
    var t=Number(b.getAttribute('data-t'))||0;try{v.currentTime=t;}catch(e){}var p=v.play();if(p&&p.catch)p.catch(function(){});});});
  function mark(){var t=v.currentTime,cur=0;items.forEach(function(li,i){if(t>=Number(li.querySelector('button').getAttribute('data-t'))-0.25)cur=i;});
    items.forEach(function(li,i){li.classList.toggle('on',i===cur);});}
  v.addEventListener('timeupdate',mark);mark();});})();

/* Split rows: pin the shorter column while the longer one scrolls (desktop only) */
(function(){var rows=[].slice.call(document.querySelectorAll('.x-split'));if(!rows.length)return;
function run(){rows.forEach(function(r){var k=[].slice.call(r.children);k.forEach(function(c){c.classList.remove('x-stick');});
if(window.innerWidth<901||k.length!==2)return;var a=k[0].offsetHeight,b=k[1].offsetHeight,s=a<b?k[0]:k[1],h=Math.min(a,b),H=Math.max(a,b);
if(H-h>80&&h<window.innerHeight-130)s.classList.add('x-stick');});}
var t;window.addEventListener('resize',function(){clearTimeout(t);t=setTimeout(run,150);});window.addEventListener('load',run);run();})();

/* Avatar intro video popup: loads the player only when opened, removes it on close (stops audio) */
(function(){var m=document.getElementById('avatar-modal');if(!m)return;var frame=m.querySelector('.av-frame'),last=null;
function open(e){if(e)e.preventDefault();last=document.activeElement;if(!frame.querySelector('iframe')){var f=document.createElement('iframe');f.src=frame.getAttribute('data-src');f.title='DATUM intro video';f.allow='autoplay; fullscreen; picture-in-picture';f.setAttribute('allowfullscreen','');frame.appendChild(f);}
m.hidden=false;document.body.classList.add('av-open');var c=m.querySelector('.av-close');if(c)c.focus();}
function close(){if(m.hidden)return;m.hidden=true;document.body.classList.remove('av-open');frame.innerHTML='';if(last&&last.focus)last.focus();}
document.querySelectorAll('[data-avatar-open]').forEach(function(b){b.addEventListener('click',open);});
m.querySelectorAll('[data-avatar-close]').forEach(function(b){b.addEventListener('click',close);});
document.addEventListener('keydown',function(e){if(e.key==='Escape')close();});})();

/* Hero "Watch the 2-minute intro": scroll to the inline intro video and start it */
(function(){document.querySelectorAll('[data-avatar-play]').forEach(function(b){b.addEventListener('click',function(){
var v=document.getElementById(b.getAttribute('data-avatar-play'));if(!v)return;
v.scrollIntoView({behavior:'smooth',block:'center'});var p=v.play();if(p&&p.catch)p.catch(function(){});});});})();

/* FAQ: open the answer a link points to (e.g. faq.html#implementation) */
(function(){function o(){var h=location.hash.slice(1);if(!h)return;var d=document.getElementById(h);if(d&&d.tagName==='DETAILS'){d.open=true;requestAnimationFrame(function(){d.scrollIntoView({block:'start'});});}}o();window.addEventListener('hashchange',o);})();


/* Homepage: scroll reveal, count-up stats and animated graphics */
(function(){
  if(!document.querySelector('.hp-hero')||!('IntersectionObserver' in window))return;
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.15});
  document.querySelectorAll('.hp-life-track,.hp-build').forEach(function(el){io.observe(el);});
  if(!reduce){
    ['.hp-chal','.hp-life figure','.hp-cap','.hp-res','.hp-exp','.hp-why>div','.hp-steps li'].forEach(function(sel){
      document.querySelectorAll(sel).forEach(function(el){
        var i=Array.prototype.indexOf.call(el.parentNode.children,el);
        el.classList.add('rv');el.style.transitionDelay=Math.min(i,6)*80+'ms';io.observe(el);
      });
    });
  }
  var cio=new IntersectionObserver(function(es){es.forEach(function(e){
    if(!e.isIntersecting)return;cio.unobserve(e.target);
    var b=e.target,m=b.textContent.match(/^([^\d]*)([\d.]+)(.*)$/);if(!m||reduce)return;
    var end=parseFloat(m[2]),dec=(m[2].split('.')[1]||'').length,t0=null;
    function step(t){if(!t0)t0=t;var p=Math.min((t-t0)/1400,1),v=end*(1-Math.pow(1-p,3));b.textContent=m[1]+v.toFixed(dec)+m[3];if(p<1)requestAnimationFrame(step);}
    requestAnimationFrame(step);
  });},{threshold:.6});
  document.querySelectorAll('.section .x-stats b').forEach(function(b){cio.observe(b);});
})();

/* Homepage reveal safety net: show anything already scrolled past (fast scrolls, anchor jumps) */
(function(){if(!document.querySelector('.hp-hero'))return;var q=false;function chk(){q=false;var h=window.innerHeight;document.querySelectorAll('.rv:not(.in),.hp-life-track:not(.in),.hp-build:not(.in)').forEach(function(e){if(e.getBoundingClientRect().top<h)e.classList.add('in');});}window.addEventListener('scroll',function(){if(!q){q=true;setTimeout(chk,120);}},{passive:true});window.addEventListener('load',chk);})();
