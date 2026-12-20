{
// every page shares this file, so a missing element becomes a harmless stand-in
const has=i=>!!document.getElementById(i),$=i=>document.getElementById(i)||document.createElement('input'),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const SV=[
['ai','AI and data',[['AI solutions','Chatbots, ML models and automation built around your data'],['Data analytics','Dashboards that turn raw data into decisions'],['Automation','Workflow, document and process automation']]],
['web','Websites and apps',[['Website development','Fast, search-friendly sites that bring in enquiries'],['Mobile apps','iOS and Android apps from one codebase'],['UI and UX design','Interfaces researched, prototyped and tested'],['Social media management','Meta Ads, Google Ads and organic content']]],
['biz','Business software',[['Custom software','Systems designed around your exact workflow'],['ERP','Operations, inventory, finance and reporting together'],['CRM','Sales pipelines, client portals and follow-ups'],['API development','Documented APIs and third-party integrations'],['Blockchain','Smart contracts and decentralised applications']]],
['cloud','Cloud and security',[['Cloud infrastructure','Deployments on AWS, Azure and Google Cloud'],['DevOps','CI/CD pipelines, monitoring and infrastructure as code'],['Cyber security','Hardening, audits and secure engineering'],['IoT','Connected devices, telemetry and real-time control']]],
['learn','Training and guidance',[['Student internship','Project work with placement support'],['College workshop','Hands-on sessions for classes and departments'],['Engineering student project','Mentoring for final-year projects and research'],['Business guidance','Startup consulting and mentoring'],['Government schemes','Help with schemes, tenders and funding applications']]]];
$('tick').innerHTML=('React,Next.js,Angular,Vue,Node.js,Python,Java,.NET,Flutter,React Native,TensorFlow,OpenAI,AWS,Azure,Google Cloud,Docker,Kubernetes,MongoDB,PostgreSQL,MySQL,Redis,Firebase'.split(',').map(t=>`<span>${t}</span>`).join('')).repeat(2);

// services
let cat=new URLSearchParams(location.search).get('group')||'';const PH=[['s-ai','Program code on a screen'],['s-web','Designers sketching page layouts'],['s-biz','Person typing on a laptop at a clean desk'],['s-cloud','City buildings lit up at night from above'],['s-learn','Trainer presenting to a room of learners']];const GI=k=>SV.findIndex(g=>g[0]==k);
$('chips').innerHTML=[['','All'],...SV].map(([k,n])=>`<button type="button" class="chip" data-k="${k}" aria-pressed="${!k}">${n}</button>`).join('');
function services(){const q=$('svcq').value.trim().toLowerCase();let n=0;
 $('svc').innerHTML=SV.filter(g=>!cat||g[0]==cat).map(([k,t,l])=>{const m=l.filter(s=>(t+s.join(' ')).toLowerCase().includes(q));n+=m.length;return m.length?`<article class="grp" style="--k:var(--c${[1,4,3,2,5][GI(k)]})"><div class="pic"><img src="images/site/${PH[GI(k)][0]}.jpg" alt="${PH[GI(k)][1]}" loading="lazy"></div><div class="gb"><h3>${t}</h3><ul>${m.map(s=>`<li><button type="button" data-ask="${s[0]}"><b>${s[0]}</b><span>${s[1]}</span></button></li>`).join('')}</ul></div></article>`:''}).join('');
 $('none').hidden=n>0;document.querySelectorAll('#chips .chip').forEach(c=>c.setAttribute('aria-pressed',c.dataset.k==cat))}
$('svcq').oninput=services;$('chips').onclick=e=>{const b=e.target.closest('button');if(b){cat=b.dataset.k;services()}};services();
addEventListener('claude:export',e=>e.detail.setRows('#svc',SV.flatMap(g=>g[2].map(s=>({Group:g[1],Service:s[0],Details:s[1]})))));


// work
const PJ=[["Realty CRM and website", "Leads were scattered and followed up by hand. We built one CRM with enquiry capture and dashboards, plus a modern public site.", "React, Node.js, MongoDB", "w-realty", "Furnished living room of a modern home"], ["Construction company platform", "The firm had no digital presence to support tenders. We built a production-grade corporate site that shows its projects.", "HTML, CSS, JavaScript, SEO", "w-build", "Newly built space with steel frames and glass walls"], ["Flat rental platform", "Rental search was fragmented. We built a marketplace for several user roles, with listings, verification and paid plans.", "Full stack, payments, sign-in", "w-rent", "Open kitchen and living area of a flat"], ["School management system", "A complete full-stack system for running a school, delivered.", "Node.js, MongoDB", "w-school", "Student writing notes beside a stack of books"], ["E-commerce website", "An online store with payment integration, now in development.", "In progress", "w-shop", "Person shopping on a mobile phone"]];
const pj=l=>l.map(p=>`<article class="proj card"><div class="pic"><img src="images/site/${p[3]}.jpg" alt="${p[4]}" loading="lazy"></div><div class="tx"><h3>${p[0]}</h3><p>${p[1]}</p><small>${p[2]}</small></div></article>`).join('');$('rail').innerHTML=pj(PJ);$('hwork').innerHTML=pj(PJ.slice(0,3));
const TX=['Chatbots, dashboards and automation built on your data.','Fast sites, mobile apps, design and social campaigns.','Custom systems, ERP, CRM, APIs and integrations.','Hosting, deployment, security and connected devices.','Internships, workshops, project mentoring and startup guidance.'];
$('five').innerHTML=SV.map((g,i)=>`<li><a class="card" draggable="false" href="services.html?group=${g[0]}" data-k="${g[0]}"><div class="pic"><img src="images/site/${PH[i][0]}.jpg" alt="${PH[i][1]}" draggable="false" loading="lazy"></div><div><h3>${g[1]}</h3><p>${TX[i]}</p></div></a></li>`).join('');
$('steps').innerHTML=[['Discovery','We listen to your goals'],['Research','Users, data, constraints'],['Planning','Scope, quote, dates'],['Design','Screens you approve'],['Development','Short sprints, demos'],['Testing','Checked on real devices'],['Deployment','Launch on your domain'],['Support','Updates and fixes']].map(s=>`<li><b>${s[0]}</b>${s[1]}</li>`).join('');
$('why').innerHTML=[['Fixed price','You get a quote for design, development, testing and deployment before work begins.'],['Security at every layer','Security is reviewed as we build, with senior review on every project.'],['Support after launch','Every project includes a support window. Maintenance plans cover monitoring, backups and new features.']].map(s=>`<div class="card"><h3>${s[0]}</h3><p>${s[1]}</p></div>`).join('');
$('team').innerHTML=[['tejas','Tejas Shelke','Founder and CEO'],['nandan','Nandan','Marketing Manager'],['priti','Priti Patil','HR Manager'],['dikshant','Dikshant Sawant','IT Engineer, Team Leader'],['vivek','Vivek','Electronic Engineer, Project Head'],['pooja','Pooja Chavan','Data Analyst'],['sejal','Sejal Sonawane','Backend Developer'],['unnati','Unnati Salunke','Frontend Developer'],['minakshi','Minakshi Kasav','Electronic Engineer']].map(t=>`<li><img src="images/site/${t[0]}.jpg" alt="${t[1]}, ${t[2]} at Taron Technology" width="480" height="480" loading="lazy"><b>${t[1]}</b><span>${t[2]}</span></li>`).join('')+'<li class="you"><button type="button" data-ask="Student internship">This place is open for our next intern</button></li>';
$('yrs').innerHTML=[['2021','Taron Technology is founded'],['2022','First enterprise client'],['2023','End-to-end web, mobile and cloud'],['2024','AI features in client products'],['2025','100+ projects delivered'],['2026','Partnerships beyond India']].map(y=>`<div><b>${y[0]}</b><span>${y[1]}</span></div>`).join('');

// news
const D='https://www.deccanherald.com/technology/',M='https://www.medianama.com/2026/12/223-';
const NEWS=[
['Security','India steps up its move to quantum-safe security','Five post-quantum measures for critical infrastructure arrived inside one week, as governments prepare for computers that could break current encryption.','20 Dec','Deccan Herald',D+'india-and-the-post-quantum-shift-five-new-measures-to-secure-critical-infrastructure-4261022'],
['Skills','Samsung and Intel back AI-readiness courses for young Indians','Learners can go at their own pace, with lessons planned in English and 23 Indian languages.','20 Dec','Deccan Herald',D+'gadgets-weekly-lenovo-yoga-tab-gen-2-lg-quad-color-micro-rgb-ai-tv-and-more-4258071'],
['Policy','Draft rules would switch on child safety by default','A child-rights body wants social and gaming platforms in India to protect under-18s from the moment an account is made.','19 Dec','MediaNama',M+'ncpcr-social-media-guidelines-children/'],
['Apps','WhatsApp begins checking your SIM in India','Removing or replacing the SIM behind your number could cost you access, so plan ahead before changing a business number.','18 Dec','MediaNama',M+'whatsapp-rolling-out-sim-binding-india/'],
['AI','Telangana court: AI may help draft orders, not decide them','Nearly 30 Collector orders were set aside over alleged AI use. Keep a person accountable for every decision.','18 Dec','MediaNama',M+'telangana-hc-set-aside-collector-ai-generated-land-orders/'],
['SEO','Google finishes its fifth spam update of 2026','The worldwide rollout ended on 9 December. If your traffic moved that week, check Search Console first.','9 Dec','Semrush','https://www.semrush.com/blog/google-spam-update-december-2026/']].map(([topic,title,summary,date,source,url])=>({topic,title,summary,date,source,url}));
let news=NEWS,nt='';
const today=()=>new Date().toLocaleDateString('en-IN',{day:'numeric',month:'long',year:'numeric'});
function drawNews(){const t=[...new Set(news.map(n=>n.topic))];
 $('nchips').innerHTML=['',...t].map(k=>`<button type="button" class="chip" data-k="${esc(k)}" aria-pressed="${k==nt}">${esc(k)||'All'}</button>`).join('');
 const nh=l=>l.map(n=>`<article class="card"><i>${esc(n.topic)}</i><h3>${esc(n.title)}</h3><p>${esc(n.summary)}</p><footer><span>${esc(n.date)}</span><a href="${esc(n.url)}" target="_blank" rel="noopener noreferrer">Read at ${esc(n.source)}</a></footer></article>`).join('');$('nw').innerHTML=nh(news.filter(n=>!nt||n.topic==nt));$('hnw').innerHTML=nh(news.slice(0,3))}
$('nchips').onclick=e=>{const b=e.target.closest('button');if(b){nt=b.dataset.k;drawNews()}};
drawNews();

// AI
const FAQ=[["How long does a typical project take?", "A standard business website takes 2 to 4 weeks. Custom applications and CRMs usually take 6 to 12 weeks, depending on scope. We share a detailed timeline before any work begins."], ["How is pricing decided?", "After a free consultation we quote a fixed price based on scope. It covers design, development, testing and deployment, with maintenance options after launch."], ["Do you provide support after launch?", "Yes. Every project includes a support window, and maintenance plans cover updates, monitoring, backups and new features."], ["Can you add AI to our existing software?", "Yes. We add chatbots, document automation, analytics and machine learning to existing systems without a full rebuild."], ["Do you work with clients outside Nashik?", "Yes. We work remotely with clients across India and abroad, with regular video check-ins and shared project dashboards."]];
let busy=false;
function local(q){q=q.toLowerCase();const has=(...w)=>w.some(x=>q.includes(x));
 if(has('partner','tie up','tie-up','collab'))return'We work with K&K Solutions, AnkTechSol, HSD Tours and Travels, NashikFlatFinder and Namami Project. To become a partner, WhatsApp +91 73501 90105.';
 if(has('phone','call','number','contact','whatsapp','email','address','where','hour','open'))return'Call or WhatsApp +91 73501 90105, or email tarontechnology@gmail.com. We are in Nashik and open Monday to Saturday, 10 am to 5 pm.';
 if(has('intern','placement','student','training','college','workshop'))return'Our new internship programme gives students project work with placement support. We also mentor final-year projects and run college workshops. For dates and fees, WhatsApp +91 73501 90105.';
 if(has('price','cost','pricing','quote','charge','budget'))return FAQ[1][1];if(has('long','time','week','when','deadline'))return FAQ[0][1];if(has('support','maintenance','after launch'))return FAQ[2][1];if(has('existing','add ai'))return FAQ[3][1];if(has('outside','remote','abroad','other cit'))return FAQ[4][1];
 const s=SV.flatMap(g=>g[2]).filter(s=>(s[0]+' '+s[1]).toLowerCase().split(/\W+/).some(w=>w.length>2&&!['and','from','for','that','your','with','one'].includes(w)&&q.split(/\W+/).includes(w))).slice(0,3);
 if(s.length)return'Yes, we do that:\n'+s.map(x=>x[0]+': '+x[1]+'.').join('\n')+'\nSend us the details on WhatsApp at +91 73501 90105 for a quote.';
 return'I can help with services, timelines, pricing, internships and contact details. For anything else, call +91 73501 90105.'}
function say(t,c=''){const p=document.createElement('p');p.className=c;p.textContent=t;$('log').append(p);$('log').scrollTop=1e6;return p}
async function ask(q){if(!q||busy)return;busy=true;say(q,'me');
 const a=local(q);say(a);busy=false}
function chat(o){$('chat').hidden=!o;$('fab').hidden=o;if(o){if(!$('log').children.length)say('Hello! Ask me about our services, timelines or internships, in English, हिंदी or मराठी.');$('ci').focus({preventScroll:true})}else $('fab').focus({preventScroll:true})}
$('sug').innerHTML=['How long does a website take?','How is pricing decided?','Tell me about the internship','Can you add AI to my software?'].map(s=>`<button type="button">${s}</button>`).join('');
$('sug').onclick=e=>{if(e.target.matches('button'))ask(e.target.textContent)};$('cx').onclick=()=>chat(false);$('chat').onkeydown=e=>{if(e.key=='Escape')chat(false)};
$('cf').onsubmit=e=>{e.preventDefault();if(busy)return;const q=$('ci').value.trim();$('ci').value='';ask(q)};

// contact
$('ftype').innerHTML='<option>General enquiry</option><option>Partnership</option>'+SV.map(g=>`<optgroup label="${g[1]}">${g[2].map(s=>`<option>${s[0]}</option>`).join('')}</optgroup>`).join('');
const text=()=>`Hello Taron Technology,\nName: ${$('fname').value.trim()}\nPhone: ${$('fphone').value.trim()}\nI need: ${$('ftype').value}\n\n${$('fmsg').value.trim()}`;
function sync(){const t=$('ftype').value,g=SV.find(g=>g[2].some(s=>s[0]==t))?.[0];$('hint').textContent=t=='Website development'?'A standard business website usually takes 2 to 4 weeks.':g=='learn'?'Tell us your college or business and what you want to achieve.':['Mobile apps','Custom software','ERP','CRM'].includes(t)?'Custom applications and CRMs usually take 6 to 12 weeks, depending on scope.':'The first consultation is free. We reply within one business day.';$('wa').href='https://wa.me/917350190105?text='+encodeURIComponent(text())}
$('form').addEventListener('input',sync);$('form').addEventListener('change',sync);
function ok(){let bad=null;for(const [i,t]of[['fname',v=>v],['fphone',v=>/^\d{10,15}$/.test(v.replace(/[\s+()-]/g,''))],['fmsg',v=>v]]){const b=!t($(i).value.trim());$(i).setAttribute('aria-invalid',b);if(b&&!bad)bad=i}
 if(bad){$('fst').textContent={fname:'Please add your name.',fphone:'Please enter a phone number with 10 to 15 digits.',fmsg:'Please describe what you need.'}[bad];$(bad).focus()}return!bad}
const need=new URLSearchParams(location.search).get('need');if(need&&[...($('ftype').options||[])].some(o=>o.value==need))$('ftype').value=need;
if(has('form')){sync();
$('wa').onclick=e=>{sync();if(!ok())e.preventDefault();else $('fst').textContent='Your message is ready in WhatsApp. Press send there to reach us.'};
$('form').onsubmit=async e=>{e.preventDefault();if(!ok()||$('send').disabled)return;$('send').disabled=true;$('fst').textContent='Sending your enquiry.';
 try{const r=await fetch('/api/submit',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:$('fname').value.trim(),phone:$('fphone').value.trim(),service:$('ftype').value,message:$('fmsg').value.trim()})});if(!r.ok)throw 0;$('form').reset();sync();$('fst').textContent='Thank you. We have your enquiry and will reply within one business day.'}
 catch{$('fst').textContent='We could not send that. Your text is still here, so please use WhatsApp or call +91 73501 90105.'}
 $('send').disabled=false}}
document.addEventListener('click',e=>{const a=e.target.closest('[data-ask]');if(a){$('ftype').value=a.dataset.ask;sync();if(!has('form'))location.href='contact.html?need='+encodeURIComponent(a.dataset.ask)}if(e.target.closest('[data-chat]'))chat(true);if(e.target.closest('#nav a')){$('nav').classList.remove('on');$('burger').setAttribute('aria-expanded',false)}});
$('burger').onclick=()=>$('burger').setAttribute('aria-expanded',$('nav').classList.toggle('on'));


const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
// service cover flow
if(has('five')){const F=$('five'),L=[...F.children],N=L.length;let pos=0,to=0,raf=0,dn=null,moved=false,hold=false,vis=false;
 const wrap=d=>((d+N/2)%N+N)%N-N/2,near=()=>((Math.round(to)%N)+N)%N;
 function lay(){const w=L[0].offsetWidth;L.forEach((e,i)=>{const d=wrap(i-pos),a=Math.abs(d);e.style.transform=`translateX(${Math.sign(d)*(Math.min(a,1)*.74+Math.max(a-1,0)*.46)*w}px) translateZ(${-a*210}px) rotateY(${-Math.max(-1,Math.min(1,d))*48}deg)`;e.style.zIndex=20-Math.round(a*4);e.style.opacity=a>2.2?Math.max(0,(2.5-a)/.3):1;e.style.setProperty('--sh',Math.min(a*.2,.42))})}
 function step(){pos+=(to-pos)*.11;if(Math.abs(to-pos)<.002){pos=to;raf=0}else raf=requestAnimationFrame(step);lay()}
 const turn=v=>{to=v;if(!raf)raf=requestAnimationFrame(step)};
 if(!still){lay();addEventListener('resize',lay);$('fp').onclick=()=>{hold=true;turn(Math.round(to)-1)};$('fn').onclick=()=>{hold=true;turn(Math.round(to)+1)};
 F.addEventListener('pointerdown',e=>{if(e.button)return;dn={x:e.clientX,p:to};moved=false;hold=true});addEventListener('pointermove',e=>{if(!dn)return;const d=e.clientX-dn.x;if(Math.abs(d)>6)moved=true;if(moved)turn(dn.p-d/(L[0].offsetWidth*.74))});const up=()=>{if(dn){dn=null;turn(Math.round(to))}};addEventListener('pointerup',up);addEventListener('pointercancel',up);
 F.addEventListener('focusin',e=>{const i=L.indexOf(e.target.closest('li'));if(i>=0&&!dn){hold=true;turn(to+wrap(i-near()))}});
 const fio=new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis)lay()});fio.observe(F);setInterval(()=>{if(vis&&!hold&&!document.hidden&&!F.matches(':hover'))turn(Math.round(to)+1)},3800)}
 F.addEventListener('click',e=>{const li=e.target.closest('li');if(!li)return;const d=wrap(L.indexOf(li)-near());if(!still&&(moved||d)){e.preventDefault();if(!moved)turn(to+d);return}cat=li.firstElementChild.dataset.k;$('svcq').value='';services()})}

// 3D laptop and phone
if(has('d3')){const box=$('d3'),NM=['CRM','Stock and orders','Online store'];let api=null,scr=0;
 $('dt').innerHTML=NM.map((t,i)=>`<button type="button" class="chip" aria-pressed="${!i}">${t}</button>`).join('');
 $('dt').onclick=e=>{const b=e.target.closest('button');if(!b)return;scr=[...$('dt').children].indexOf(b);[...$('dt').children].forEach((c,i)=>c.setAttribute('aria-pressed',i==scr));api?.(scr)};
 const photo=()=>{box.innerHTML='<img src="images/site/s-biz.jpg" alt="">';box.style.cursor='auto'};
 const dio=new IntersectionObserver(e=>{if(!e[0].isIntersecting)return;dio.disconnect();const t=document.createElement('script');t.src='https://cdn.jsdelivr.net/npm/three@0.158.0/build/three.min.js';t.onerror=photo;t.onload=async()=>{try{await document.fonts.load('600 30px "Encode Sans"')}catch{}try{build()}catch(x){photo()}};document.head.append(t)},{rootMargin:'500px'});dio.observe(box);
 const T='#26282c',M='#6b6e74',L='#dcdad4',A='#2f5a5e',G='#c39a4a',S='#f3f2ef';
 function kit(c){const x=c.getContext('2d');return{x,b(X,Y,w,h,f,r=14,st){x.beginPath();x.roundRect(X,Y,w,h,r);x.fillStyle=f;x.fill();if(st){x.strokeStyle=st;x.lineWidth=2;x.stroke()}},t(s,X,Y,z=26,f=T,wt=500){x.font=`${wt} ${z}px "Encode Sans",sans-serif`;x.fillStyle=f;x.fillText(s,X,Y)}}}
 function desk(c,n){const{x,b,t}=kit(c);x.clearRect(0,0,1440,900);b(0,0,1440,900,'#fff',0);b(0,0,270,900,S,0);b(34,38,40,40,A,10);t(['Leads','Operations','Storefront'][n],88,68,28,T,650);
  [['Pipeline','Contacts','Site visits','Reports'],['Overview','Inventory','Purchases','Accounts'],['Products','Orders','Customers','Payments']][n].forEach((s,i)=>{if(!i)b(22,118,226,60,'#e7e2d8');t(s,46,157+i*70,25,i?M:T,i?450:600)});
  const kp=a=>a.forEach(([v,l],i)=>{b(310+i*366,40,336,140,'#fff',18,L);t(v,338+i*366,104,50,T,600);t(l,338+i*366,150,24,M,450)});
  if(n==0){kp([['48','New leads'],['17','Visits booked'],['9','Deals closed']]);[['New',['2 BHK, Gangapur Road','Shop, College Road','Plot, Pathardi']],['Visit booked',['3 BHK, Indira Nagar','Row house, Deolali']],['Closed',['Office, Mahatma Nagar','1 BHK, Panchavati','Flat, Nashik Road']]].forEach(([h,l],i)=>{const X=310+i*366;b(X,212,336,648,S,18);t(h,X+24,260,26,T,650);l.forEach((s,k)=>{b(X+18,288+k*150,300,130,'#fff',14,i==1&&!k?A:L);t(s,X+36,340+k*150,23,T,600);b(X+36,370+k*150,[150,110,180][k],14,[G,A,'#5f8a8b'][i],7)})})}
  if(n==1){kp([['312','Orders this month'],['24','Items to reorder'],['96%','Sent on time']]);b(310,212,1068,648,'#fff',18,L);t('Orders by month',342,264,28,T,650);const v=[38,52,46,63,58,74,70,86,82,97,93,112],X=i=>372+i*86,Y=k=>800-k*4.2;v.forEach((k,i)=>b(X(i)-24,800-k*2.5,48,k*2.5,'#e0c992',8));x.beginPath();v.forEach((k,i)=>i?x.lineTo(X(i),Y(k)):x.moveTo(X(i),Y(k)));x.strokeStyle=A;x.lineWidth=8;x.lineJoin='round';x.stroke();v.forEach((k,i)=>{x.beginPath();x.arc(X(i),Y(k),9,0,7);x.fillStyle=A;x.fill()})}
  if(n==2){b(310,40,1068,230,'#e7e2d8',20);t('New season, made in Nashik',352,132,46,T,650);b(352,170,190,62,A,12);t('Shop now',384,211,25,'#fff',600);['Cotton kurta','Copper bottle','Jute bag'].forEach((s,i)=>{const X=310+i*366;b(X,304,336,556,'#fff',18,L);const im=IM[i];x.save();x.beginPath();x.roundRect(X,304,336,390,[18,18,0,0]);x.clip();x.fillStyle=['#5f8a8b','#e0c992','#b9b2a2'][i];x.fillRect(X,304,336,390);im(x,X+168,500);x.restore();t(s,X+26,752,28,T,600);t('In stock',X+26,796,23,M,450)})}}
 const IM=[(x,a,b)=>{x.fillStyle='#fdfdfc';x.beginPath();x.moveTo(a-44,b-118);x.quadraticCurveTo(a,b-86,a+44,b-118);x.lineTo(a+112,b-72);x.lineTo(a+86,b-10);x.lineTo(a+58,b-28);x.lineTo(a+72,b+136);x.lineTo(a-72,b+136);x.lineTo(a-58,b-28);x.lineTo(a-86,b-10);x.lineTo(a-112,b-72);x.fill();x.fillStyle='#c39a4a';x.fillRect(a-4,b-92,8,70)},(x,a,b)=>{const g=x.createLinearGradient(a-55,0,a+55,0);g.addColorStop(0,'#8a4a26');g.addColorStop(.35,'#e09a68');g.addColorStop(1,'#7c3f1f');x.fillStyle=g;x.beginPath();x.roundRect(a-55,b-62,110,196,[38,38,16,16]);x.roundRect(a-26,b-112,52,60,8);x.fill()},(x,a,b)=>{x.strokeStyle='#6f5326';x.lineWidth=12;x.beginPath();x.arc(a,b-40,48,Math.PI,0);x.stroke();x.fillStyle='#a37b3c';x.beginPath();x.moveTo(a-88,b-42);x.lineTo(a+88,b-42);x.lineTo(a+74,b+132);x.lineTo(a-74,b+132);x.fill();x.fillStyle='#2f5a5e';x.fillRect(a-82,b+24,164,26)}];
 function hand(c,n){const{x,b,t}=kit(c);b(0,0,430,900,'#fdfdfc',0);b(0,0,430,150,A,0);t(['Today','Stock alerts','Your cart'][n],34,108,42,'#fff',650);[[['Call 2 BHK lead','11:00 am'],['Site visit','2:30 pm'],['Send agreement','5:00 pm']],[['Steel rod 8 mm','Reorder'],['Cement bags','Low'],['Wall putty','In stock']],[['Cotton kurta','Size M'],['Copper bottle','1 litre'],['Delivery','Tomorrow']]][n].forEach((r,i)=>{b(26,184+i*160,378,136,'#fff',20,L);b(48,214+i*160,12,76,i==1?G:'#5f8a8b',6);t(r[0],82,244+i*160,31,T,600);t(r[1],82,286+i*160,26,M,450)});b(26,770,378,88,A,20);t(['Add a task','Order stock','Pay by UPI'][n],118,826,32,'#fff',650)}
 function build(){const H=THREE,rd=new H.WebGLRenderer({antialias:true,alpha:true});rd.setPixelRatio(Math.min(devicePixelRatio,2));rd.shadowMap.enabled=true;rd.shadowMap.type=H.PCFSoftShadowMap;rd.toneMapping=H.ACESFilmicToneMapping;rd.toneMappingExposure=1.15;
  const sc=new H.Scene,cam=new H.PerspectiveCamera(29,1,.1,60),all=new H.Group;sc.add(all);
  sc.add(new H.HemisphereLight(0xffffff,0xb9b2a2,1.5));const key=new H.DirectionalLight(0xfff4e2,3.1);key.position.set(-2,7.5,3.6);key.castShadow=true;key.shadow.mapSize.set(1024,1024);key.shadow.radius=9;key.shadow.bias=-.0006;Object.assign(key.shadow.camera,{left:-4,right:4,top:4,bottom:-3});sc.add(key);const rim=new H.DirectionalLight(0xa3cbca,1.6);rim.position.set(5,3,-4);sc.add(rim);
  const slab=(w,d,h,r,mat)=>{const s=new H.Shape,a=w/2-.012,b=d/2-.012;s.moveTo(-a+r,-b);s.lineTo(a-r,-b);s.quadraticCurveTo(a,-b,a,-b+r);s.lineTo(a,b-r);s.quadraticCurveTo(a,b,a-r,b);s.lineTo(-a+r,b);s.quadraticCurveTo(-a,b,-a,b-r);s.lineTo(-a,-b+r);s.quadraticCurveTo(-a,-b,-a+r,-b);const g=new H.ExtrudeGeometry(s,{depth:h-.024,bevelEnabled:true,bevelSize:.012,bevelThickness:.012,bevelSegments:3,curveSegments:10});g.translate(0,0,.012-h/2);g.rotateX(-Math.PI/2);const m=new H.Mesh(g,mat);m.castShadow=m.receiveShadow=true;return m};
  const metal=new H.MeshStandardMaterial({color:0xc9c6bf,metalness:.45,roughness:.38}),dark=new H.MeshStandardMaterial({color:0x1b1d20,roughness:.5,metalness:.2}),pad=new H.MeshStandardMaterial({color:0xb9b6af,roughness:.32,metalness:.4});
  const tex=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const t=new H.CanvasTexture(c);t.colorSpace=H.SRGBColorSpace;t.anisotropy=rd.capabilities.getMaxAnisotropy();return[c,t]},[dc,dt]=tex(1440,900),[pc,pt]=tex(430,900),lit=t=>new H.MeshBasicMaterial({map:t,toneMapped:false});
  const lap=new H.Group;lap.position.set(-.35,0,0);all.add(lap);const base=slab(3.5,2.35,.13,.13,metal);base.position.y=.065;lap.add(base);
  const well=slab(3.06,1.06,.012,.05,dark);well.position.set(0,.131,-.34);lap.add(well);const kg=slab(.185,.17,.03,.025,new H.MeshStandardMaterial({color:0x34373b,roughness:.65})).geometry,keys=new H.InstancedMesh(kg,new H.MeshStandardMaterial({color:0x3a3d42,roughness:.6}),70),mt=new H.Matrix4;let q=0;for(let a=0;a<5;a++)for(let b=0;b<14;b++)keys.setMatrixAt(q++,mt.makeTranslation(-1.385+b*.213,.148,-.745+a*.2));lap.add(keys);
  const tp=slab(1.15,.66,.008,.05,pad);tp.position.set(0,.132,.71);lap.add(tp);
  const lid=new H.Group;lid.position.set(0,.14,-1.15);lap.add(lid);const shell=slab(3.5,2.3,.07,.13,metal);shell.position.set(0,.035,1.15);lid.add(shell);const bez=slab(3.42,2.22,.01,.1,dark);bez.position.set(0,-.003,1.15);lid.add(bez);const sm=new H.Mesh(new H.PlaneGeometry(3.28,2.05),lit(dt));sm.rotation.x=Math.PI/2;sm.position.set(0,-.018,1.17);lid.add(sm);
  const ph=new H.Group;all.add(ph);const pb=slab(.86,1.76,.09,.13,dark);pb.rotation.x=Math.PI/2;ph.add(pb);const ps=new H.Mesh(new H.PlaneGeometry(.77,1.61),lit(pt));ps.position.z=.056;ph.add(ps);
  const fl=new H.Mesh(new H.PlaneGeometry(30,30),new H.ShadowMaterial({opacity:.24}));fl.rotation.x=-Math.PI/2;fl.receiveShadow=true;sc.add(fl);
  let spin=0;api=n=>{desk(dc,n);hand(pc,n);dt.needsUpdate=pt.needsUpdate=true;spin=1;draw()};
  let ry=-.32,rx=0,ty=ry,tx=0,open=still?1:0,on=false,dn=null,t0=0;
  function size(){const w=box.clientWidth,h=box.clientHeight;if(!w)return;rd.setSize(w,h,false);cam.aspect=w/h;const z=Math.max(7,9.3/cam.aspect);cam.position.set(0,2.2*z/7,z);cam.lookAt(.1,.92,0);cam.updateProjectionMatrix();draw()}
  function draw(){const e=open*open*(3-2*open);lid.rotation.x=-e*1.93;all.rotation.set(rx,ry+spin*.0,0);ph.position.set(1.92,1.02+Math.sin(t0*1.1)*.06*(still?0:1)-(1-e)*.1,1.18);ph.rotation.set(-.1,-.34+Math.sin(t0*.7)*.1+(1-e)*2.2+spin*Math.PI*2,.03);rd.render(sc,cam)}
  function loop(n){if(!on)return;const k=n/1000,dl=Math.min(.05,k-(loop.l||k));loop.l=k;t0+=dl;const b=box.getBoundingClientRect(),want=Math.max(0,Math.min(1,(innerHeight*1.0-b.top)/(innerHeight*.62)));open+=(want-open)*.09;spin*=.93;if(spin<.002)spin=0;if(!dn)ty+=((-.32+Math.sin(t0*.45)*.16)-ty)*.02;ry+=(ty-ry)*.12;rx+=(tx-rx)*.12;draw();requestAnimationFrame(loop)}
  box.append(rd.domElement);const dro=new ResizeObserver(size);dro.observe(box);api(scr);spin=0;size();
  box.addEventListener('pointerdown',e=>{dn={x:e.clientX,y:e.clientY,r:ty};});addEventListener('pointermove',e=>{if(!dn)return;ty=dn.r+(e.clientX-dn.x)*.009;if(e.pointerType=='mouse')tx=Math.max(-.1,Math.min(.5,(e.clientY-dn.y)*.004));if(still){ry=ty;rx=tx;draw()}});const up=()=>{dn=null;tx=0};addEventListener('pointerup',up);addEventListener('pointercancel',up);
  const lio=new IntersectionObserver(e=>{const o=e[0].isIntersecting;if(o&&!on&&!still){on=true;loop.l=0;requestAnimationFrame(loop)}else on=o&&!still;if(still)draw()});lio.observe(box)}
}

// pages
const pages=[...document.querySelectorAll('.page')];
document.querySelectorAll('h1').forEach(h=>{let i=0;[...h.childNodes].forEach(n=>{if(n.nodeType==3)n.replaceWith(...n.data.split(/(\s+)/).map(w=>{if(!w.trim())return w;const s=document.createElement('span');s.className='wd';s.style.setProperty('--i',i++);s.textContent=w;return s}))})});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);const t=e.target;t.classList.add('sh');setTimeout(()=>t.classList.remove('rv','sh'),1500)}}),{rootMargin:'0px 0px -6% 0px'});
function arm(p){if(still)return;p.querySelectorAll('.head,.card,.solo,.grp,.steps li,.team li,.yrs div,.teaser>div,.con>div,.con>form,.faq>div,.cta h2,.cta .acts').forEach(e=>{if(e.parentElement.closest('.rv'))return;e.classList.remove('sh');e.classList.add('rv');e.style.setProperty('--dl',[...e.parentElement.children].indexOf(e)%6*.08+'s');io.observe(e)})}
const fg=[...document.querySelectorAll('#fan figure')];let si=0,sT;
$('dots').innerHTML=fg.map((_,i)=>`<button type="button" aria-label="Photo ${i+1}"></button>`).join('');
function slide(i){const o=si;si=i;fg.forEach((f,j)=>{f.classList.toggle('out',!still&&o!=i&&j==o);f.dataset.p=(j-i+3)%3});[...$('dots').children].forEach((b,j)=>b.setAttribute('aria-pressed',i==j))}slide(0);
fg.forEach(f=>f.addEventListener('animationend',()=>f.classList.remove('out')));
if(!still)sT=setInterval(()=>{if(!document.hidden&&cur=='home')slide((si+1)%3)},4600);
$('dots').onclick=e=>{const b=e.target.closest('button');if(b){clearInterval(sT);slide([...$('dots').children].indexOf(b))}};
// one flowing multicolour ribbon scene, moved to whichever page header is open
const ribbon=(()=>{const c=document.createElement('canvas');c.id='flow';c.setAttribute('aria-hidden','true');const g=c.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:true});if(!g)return{to(){}};
 const sh=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))console.error(g.getShaderInfoLog(o));return o},p=g.createProgram();
 g.attachShader(p,sh(g.VERTEX_SHADER,`attribute vec2 q;uniform float t,k,asp,wd;uniform vec2 a,b,m;varying vec2 w;varying float th,hh;
 void main(){float u=q.x,v=q.y;w=vec2(u,v);vec2 d=b-a,n=normalize(vec2(-d.y,d.x*asp));
 float ang=k*1.9+u*(4.4+k*.7)+sin(u*5.+t*.5+k*2.)*.75+t*.23+m.x*.7;float c=cos(ang),s=sin(ang);th=ang;
 float wave=sin(u*6.2+t*.45+k*1.7)*.17+sin(u*2.7-t*.31+k)*.14;float W=wd*(.72+.28*sin(u*3.1+k));
 vec2 pos=a+d*u+n*(wave+(k-1.)*.13+c*v*W+m.y*.08*k);float z=s*v*W+sin(u*4.+k*2.1+t*.2)*.2;pos*=1.+z*.3;hh=s*v;
 gl_Position=vec4(pos,-z*.5-k*.02,1.);}`));
 g.attachShader(p,sh(g.FRAGMENT_SHADER,`precision highp float;varying vec2 w;varying float th,hh;uniform float t,k,dk;
 vec3 pal(float x){x=fract(x)*6.;vec3 c0=vec3(.165,.65,.63),c1=vec3(.35,.66,.9),c2=vec3(.55,.48,.9),c3=vec3(.95,.54,.7),c4=vec3(1.,.5,.415),c5=vec3(1.,.745,.3);
 vec3 c=mix(c0,c1,smoothstep(0.,1.,x));c=mix(c,c2,smoothstep(1.,2.,x));c=mix(c,c3,smoothstep(2.,3.,x));c=mix(c,c4,smoothstep(3.,4.,x));c=mix(c,c5,smoothstep(4.,5.,x));return mix(c,c0,smoothstep(5.,6.,x));}
 void main(){float f=abs(cos(th));vec3 c=pal(w.x*1.05+w.y*.16+k*.31-t*.028);float l=.8+.24*f+.16*sin(th+w.y*1.4);c*=l;c+=pow(max(0.,sin(th*1.+w.y*1.9)),14.)*.3;c+=(sin(w.y*64.)*.5+.5)*.045*f;c=mix(c,c*c*.9+c*.12,dk*.45);
 float e=smoothstep(0.,.02,w.x)*smoothstep(1.,.98,w.x);float A=(.93)*e;gl_FragColor=vec4(min(c,1.)*A,A);}`));
 g.linkProgram(p);g.useProgram(p);const U={};['t','k','asp','wd','a','b','m','dk'].forEach(n=>U[n]=g.getUniformLocation(p,n));
 const N=240,M=40,V=[],I=[];for(let i=0;i<=N;i++)for(let j=0;j<=M;j++)V.push(i/N,j/M*2-1);for(let i=0;i<N;i++)for(let j=0;j<M;j++){const o=i*(M+1)+j;I.push(o,o+1,o+M+1,o+1,o+M+2,o+M+1)}
 g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array(V),g.STATIC_DRAW);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ELEMENT_ARRAY_BUFFER,new Uint16Array(I),g.STATIC_DRAW);const q=g.getAttribLocation(p,'q');g.enableVertexAttribArray(q);g.vertexAttribPointer(q,2,g.FLOAT,false,0,0);g.enable(g.DEPTH_TEST);
 let T=3,last=0,on=false,mx=0,my=0,x=0,y=0,sd=0;
 function draw(){const W=c.clientWidth,H=c.clientHeight;if(!W)return;const d=Math.min(devicePixelRatio,1.75);if(c.width!=Math.round(W*d)||c.height!=Math.round(H*d)){c.width=Math.round(W*d);c.height=Math.round(H*d)}g.viewport(0,0,c.width,c.height);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);
  const n=W<=760,lt=getComputedStyle(document.body).color.match(/\d+/)[0]>128;g.uniform1f(U.t,T+sd*9);g.uniform1f(U.asp,W/H);g.uniform1f(U.wd,n?.27:.44);g.uniform2f(U.a,n?-1.35:W/H>2.4?.22:.02,n?-1.05:W/H>2.4?-2.1:-1.5);g.uniform2f(U.b,n?1.35:1.28,n?-.42:1.4);g.uniform2f(U.m,x,y);g.uniform1f(U.dk,lt?1:0);for(let k=0;k<3;k++){g.uniform1f(U.k,k);g.drawElements(g.TRIANGLES,I.length,g.UNSIGNED_SHORT,0)}}
 function loop(n){if(!on)return;T+=Math.min(50,n-(last||n))/1000;last=n;x+=(mx-x)*.04;y+=(my-y)*.04;draw();requestAnimationFrame(loop)}
 const flowIo=new IntersectionObserver(e=>{const o=e[e.length-1].isIntersecting;if(still){draw();return}if(o&&!on){on=true;last=0;requestAnimationFrame(loop)}else on=o});flowIo.observe(c);const flowRo=new ResizeObserver(draw);flowRo.observe(c);
 addEventListener('pointermove',e=>{if(e.pointerType!='mouse'||still)return;mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5;const f=c.parentElement?.querySelector('.fan');if(on&&f){f.style.setProperty('--mx',mx);f.style.setProperty('--my',my)}});
 return{to(h,i){if(h){sd=i;h.prepend(c);draw()}}}})();

// water: one shader, used for the river on Services and the water at the foot of each page
const FS=`precision highp float;uniform vec2 R;uniform vec3 S[48];uniform float D,t,off,full,hw,dk;uniform vec3 rp[12];
float hs(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
const mat2 M=mat2(.8,.6,-.6,.8);
float hgt(vec2 q,vec2 at){q+=.55*vec2(ns(q*.9+t*.16),ns(q*.9+7.-t*.13));float h=ns(q)*.55;q=M*q*2.07;h+=ns(q+t*.21)*.28;q=M*q*2.1;h+=ns(q-t*.28)*.15;
 for(int i=0;i<12;i++){vec3 r=rp[i];if(r.z>0.&&r.z<3.2){float d=distance(at,r.xy),w=r.z*105.;h+=sin((d-w)*.2)*exp(-abs(d-w)/17.)*exp(-r.z*1.3)*.3;}}return h;}
vec3 pal(float x){x=fract(x)*4.;vec3 a=vec3(.1,.66,.64),b=vec3(.16,.56,.92),c=vec3(.46,.42,.92),d=vec3(.86,.46,.74);vec3 o=mix(a,b,smoothstep(0.,1.,x));o=mix(o,c,smoothstep(1.,2.,x));o=mix(o,d,smoothstep(2.,3.,x));return mix(o,a,smoothstep(3.,4.,x));}
void main(){vec2 at=vec2(gl_FragCoord.x/D,R.y-gl_FragCoord.y/D+off);float e=0.,A=1.,dep,tx=0.;vec2 q;
 if(full>.5){float top=44.+sin(at.x*.011+t*.9)*9.+sin(at.x*.023-t*1.3)*5.;e=at.y-top;if(e<-2.){gl_FragColor=vec4(0);return;}A=smoothstep(-1.,1.,e);dep=clamp(e/170.,0.,1.);q=vec2(at.x*.0075-t*.32,at.y*.0125);}
 else{float bd=1e9,arc=0.,sw=0.,sg=1.;for(int i=0;i<47;i++){vec2 a=S[i].xy,v=S[i+1].xy-a,m=at-a;float k=clamp(dot(m,v)/max(dot(v,v),.01),0.,1.);float g=distance(m,v*k);float wt=exp(-g*.11);sw+=wt;arc+=wt*mix(S[i].z,S[i+1].z,k);if(g<bd){bd=g;sg=v.x*m.y-v.y*m.x>0.?1.:-1.;}}
  arc/=max(sw,1e-20);float d=bd*sg,w=hw*(1.+.13*sin(arc*.012+1.)+.1*sin(arc*.0051))+(ns(vec2(arc*.022,sg*9.+t*.22))-.5)*hw*.22;e=w-bd;if(e<-18.){gl_FragColor=vec4(0);return;}
  dep=clamp(e/(w*.9),0.,1.);q=vec2(d*.0145,arc*.0105-t*.62);A=smoothstep(-1.,1.2,e);tx=arc;
  if(e<0.){float b=smoothstep(-18.,0.,e)*mix(.6,.2,dk);vec3 sd=mix(vec3(.82,.75,.62),vec3(.5,.56,.55),dk);gl_FragColor=vec4(sd*b,b);if(e<-1.)return;}}
 float s0=.045,h=hgt(q,at),hx=hgt(q+vec2(s0,0),at+vec2(3.,0)),hy=hgt(q+vec2(0,s0),at+vec2(0,3.));vec3 N=normalize(vec3((h-hx)*3.1,(h-hy)*3.1,.36));
 vec3 deep=mix(vec3(.03,.33,.44),vec3(.02,.22,.31),dk),sh=mix(vec3(.45,.83,.82),vec3(.2,.55,.58),dk);vec3 c=mix(sh,deep,smoothstep(0.,.95,dep));
 vec3 tint=pal(full>.5?at.x/R.x*.9+t*.015:tx*.00045+t*.012);c=mix(c,tint*(.55+.5*h),full>.5?.3:.36);
 float ca=1.-abs(ns(q*2.3+vec2(t*.25,-t*.2))-ns(q*2.3+vec2(5.-t*.2,t*.3)))*1.9;c+=pow(max(ca,0.),9.)*.2*(1.-dep*.45)*vec3(.85,1.,.97);
 vec3 L=normalize(vec3(-.45,.6,.72)),H=normalize(L+vec3(0,0,1));c*=.72+.5*max(0.,dot(N,L));c+=pow(max(0.,dot(N,H)),70.)*.75;c+=pow(1.-N.z,2.)*.5*vec3(.75,.93,1.);
 float fo=smoothstep(full>.5?9.:13.,0.,e+(ns(q*5.)-.5)*16.);c=mix(c,vec3(1.),fo*.75);if(full>.5)c*=mix(1.,.78,dep);
 vec3 bk=gl_FragColor.rgb*0.;gl_FragColor=vec4(clamp(c,0.,1.)*A,A);}`;
function water(c,full,info){const g=c.getContext('webgl',{alpha:true,premultipliedAlpha:true});if(!g)return null;const mk=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))console.error(g.getShaderInfoLog(o));return o},p=g.createProgram();g.attachShader(p,mk(g.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}'));g.attachShader(p,mk(g.FRAGMENT_SHADER,FS));g.linkProgram(p);g.useProgram(p);
 g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);const l=g.getAttribLocation(p,'a');g.enableVertexAttribArray(l);g.vertexAttribPointer(l,2,g.FLOAT,false,0,0);const U=n=>g.getUniformLocation(p,n),u={};['R','S','D','t','off','full','hw','dk','rp'].forEach(n=>u[n]=U(n));
 const rp=Array.from({length:12},()=>[0,0,-1]);let k=0,T=4,last=0,on=false;
 const o={drop(x,y){rp[k++%12]=[x,y,.01]},draw,
  kick(){if(still)draw()}};
 function draw(){const W=c.clientWidth,H=c.clientHeight;if(!W)return;const d=Math.min(devicePixelRatio,innerWidth<861?1.5:1.15),a=Math.round(W*d),b=Math.round(H*d);if(c.width!=a||c.height!=b){c.width=a;c.height=b}g.viewport(0,0,a,b);const f=info();g.uniform2f(u.R,W,H);g.uniform1f(u.D,d);g.uniform1f(u.t,T);g.uniform1f(u.off,f.off);g.uniform1f(u.full,full);g.uniform1f(u.hw,f.hw);g.uniform1f(u.dk,getComputedStyle(document.body).color.match(/\d+/)[0]>128?1:0);g.uniform3fv(u.S,f.S);g.uniform3fv(u.rp,rp.flat());g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT);g.drawArrays(g.TRIANGLES,0,3)}
 function loop(n){if(!on)return;const dt=Math.min(.05,(n-(last||n))/1000);last=n;T+=dt;rp.forEach(r=>{if(r[2]>0)r[2]+=dt});o.tick?.(dt);draw();requestAnimationFrame(loop)}
 const wio=new IntersectionObserver(e=>{const v=e[e.length-1].isIntersecting;if(still){draw();return}if(v&&!on){on=true;last=0;requestAnimationFrame(loop)}else on=v});wio.observe(c);const wro=new ResizeObserver(draw);wro.observe(c);return o}
const stir=(host,w,pt)=>{let lx=-99,ly=-99;host.addEventListener('pointermove',e=>{if(e.pointerType!='mouse')return;const[x,y]=pt(e);if(Math.hypot(x-lx,y-ly)>46){lx=x;ly=y;w.drop(x,y)}});host.addEventListener('pointerdown',e=>w.drop(...pt(e)))};
// river course: runs beside each card, then crosses the gap to the other bank
const river=has('river')&&(()=>{const sec=$('river'),cv=$('rv'),bt=$('boat');let A=[[0,0,0],[0,1,1]],hw=80,by=0,age=0;const S=new Float32Array(144);
 const top=e=>{let y=0;while(e&&e!=sec){y+=e.offsetTop;e=e.offsetParent}return y},left=e=>{let x=0;while(e&&e!=sec){x+=e.offsetLeft;e=e.offsetParent}return x};
 function course(){const W=sec.clientWidth,H=sec.clientHeight;if(!W)return;const nar=W<=860,g=[...$('svc').children],p=[];hw=nar?19:Math.min(88,W*.062);
  if(nar){const x=Math.max(16,W*.05)+24,y0=top(document.querySelector('.along'))-4;for(let y=y0;y<H+90;y+=45)p.push([x+Math.sin(y*.011)*7,y])}
  else{const B=$('svc').offsetWidth,L=left($('svc')),R=L+B;let last=null;g.forEach((c,i)=>{const t=top(c),h=c.offsetHeight,e=i%2==0,x=e?(L+c.offsetWidth+Math.min(W,R+70))/2+4:(Math.max(0,L-70)+L+B-c.offsetWidth)/2-4;const a=i?t+h*.3:-60,b=t+h*.72;if(last)bez(last,[x,a]);for(let k=0;k<=5;k++){const y=a+(b-a)*k/5;p.push([x+Math.sin(k/5*Math.PI*2)*(i?10:20),y])}last=[x,b]});if(!last)last=[W*.82,-60],p.push(last);bez(last,[W*.5,H+90])
   function bez(a,b){const d=(b[1]-a[1])*.82;for(let k=1;k<16;k++){const t=k/16,u=1-t;p.push([a[0]*(u*u*u+3*u*u*t)+b[0]*(3*u*t*t+t*t*t),a[1]*u*u*u+3*u*u*t*(a[1]+d)+3*u*t*t*(b[1]-d)+b[1]*t*t*t])}}p.push([W*.5,H+90])}
  // even out the curve: dense points, averaged, then spaced equally
  const dn=(l,st)=>{const o=[l[0]];let c=0;for(let i=1;i<l.length;i++){const a=l[i-1],b=l[i],g=Math.hypot(b[0]-a[0],b[1]-a[1]);if(!g)continue;let u=st-c;while(u<=g){o.push([a[0]+(b[0]-a[0])*u/g,a[1]+(b[1]-a[1])*u/g]);u+=st}c=g-(u-st)}return o};
  let q=dn(p,12);for(let n=0;n<14;n++)q=q.map((v,i)=>i&&i<q.length-1?[(q[i-1][0]+v[0]*2+q[i+1][0])/4,(q[i-1][1]+v[1]*2+q[i+1][1])/4]:v);p.length=0;p.push(...dn(q,nar?36:50));
  let s=0;A=p.map((q,i)=>{if(i)s+=Math.hypot(q[0]-p[i-1][0],q[1]-p[i-1][1]);return[q[0],q[1],s]})}
 const cen=y=>{let i=1;while(i<A.length-1&&A[i][1]<y)i++;const a=A[i-1],b=A[i],k=Math.max(0,Math.min(1,(y-a[1])/Math.max(.01,b[1]-a[1])));return a[0]+(b[0]-a[0])*k};
 const view=off=>{let i=0;while(i<A.length-2&&A[i+1][1]<off-200)i++;for(let k=0;k<48;k++)S.set(A[Math.min(A.length-1,i+k)],k*3);return S};
 const w=water(cv,0,()=>{const off=cv.getBoundingClientRect().top-sec.getBoundingClientRect().top;return{off,hw,S:view(off)}});if(!w){bt.hidden=true;return null}
 function place(){const b=sec.getBoundingClientRect(),aim=Math.max(A[0][1]+60,Math.min(b.height-70,innerHeight*.56-b.top)),old=by;by+=(aim-by)*(still?1:.045);const x=cen(by),sl=(cen(by+14)-cen(by-14))/28,s=bt.offsetWidth;bt.style.transform=`translate(${x-s/2}px,${by-s*.62}px) rotate(${Math.max(-16,Math.min(16,sl*9))}deg) scaleX(${sl<-.25?-1:1})`;return[x,Math.abs(by-old)]}
 w.tick=dt=>{const[x,v]=place();age+=dt*(1+v*.5);if(age>1.5){age=0;w.drop(x,by+8)}};const cro=new ResizeObserver(()=>{course();place();w.draw()});cro.observe(sec);cro.observe($('svc'));addEventListener('scroll',()=>{if(still&&sec.clientWidth){place();w.draw()}},{passive:true});
 stir(sec,w,e=>{const b=sec.getBoundingClientRect();return[e.clientX-b.left,e.clientY-b.top]});return w})();
const sea=(()=>{const c=document.createElement('canvas');c.id='sea';c.setAttribute('aria-hidden','true');const S=new Float32Array(144),w=water(c,1,()=>({off:0,hw:1,S}));const L=[...document.querySelectorAll('.cta')];if(!w){L.forEach(e=>e.classList.add('nogl'));return{to(){}}}let rain=0;w.tick=dt=>{rain+=dt;if(rain>1.1){rain=0;w.drop(Math.random()*c.clientWidth,70+Math.random()*(c.clientHeight-80))}};
 L.forEach(h=>stir(h,w,e=>{const b=h.getBoundingClientRect();return[e.clientX-b.left,e.clientY-b.top]}));return{to(h){if(h){h.prepend(c);w.draw()}}}})();
let cur='';
function show(id){cur=id;const p=$('p-'+id);ribbon.to(p.querySelector('.hero,.ph'),Math.max(0,['home','services','work','internship','about','news','contact','partners'].indexOf(id)));sea.to(p.querySelector('.cta'));arm(p);prog()}
function prog(){const m=document.documentElement.scrollHeight-innerHeight;$('bar').style.transform=`scaleX(${m>0?scrollY/m:0})`}addEventListener('scroll',prog,{passive:true});
document.addEventListener('pointermove',e=>{if(still||e.pointerType!='mouse')return;const c=e.target.closest?.('.card');if(tl&&tl!=c){tl.style.setProperty('--rx','0deg');tl.style.setProperty('--ry','0deg')}tl=c;if(!c)return;const b=c.getBoundingClientRect(),x=(e.clientX-b.left)/b.width,y=(e.clientY-b.top)/b.height;c.style.setProperty('--px',x*100+'%');c.style.setProperty('--sx',(.5-x)*7+'%');c.style.setProperty('--sy',(.5-y)*7+'%');c.style.setProperty('--py',y*100+'%');c.style.setProperty('--rx',(.5-y)*11+'deg');c.style.setProperty('--ry',(x-.5)*13+'deg')});var tl=null;
if(!still&&has('rot')){const w=[...$('rot').children];let k=0;setInterval(()=>{w.forEach(s=>s.classList.remove('z'));w[k].className='z';k=(k+1)%w.length;w[k].className='a'},2600)}
show(document.body.dataset.page);
}
