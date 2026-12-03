
{
 const $=s=>__root.querySelector(s);

 __html.setAttribute('data-theme','dark');

 // reveal + timeline progress
 const onS=()=>{const tl=$('#tl'),r=tl.getBoundingClientRect(),p=Math.max(0,Math.min(1,(innerHeight*.8-r.top)/(r.height+innerHeight*.3)));
  {const f=$('#tlfill'),v=innerWidth<=760;f.style.width=v?'':p*100+'%';f.style.height=v?p*100+'%':''}tl.querySelectorAll('.m').forEach((m,i,a)=>m.classList.toggle('on',p>=(i+.5)/a.length))};
 __winAdd('scroll',onS,{passive:true});onS();
 if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
  __root.querySelectorAll('.rv').forEach(el=>io.observe(el))}else __root.querySelectorAll('.rv').forEach(el=>el.classList.add('in'));

 const win=(img,path,alt)=>`<div class="win"><div class="tb"><i></i><i></i><i></i><span>${path}</span></div><img src="/slatesy/images/${img}.jpg" alt="${alt}"></div>`;

 // Robert's day
 const D=[
  ['9:02','Who made it in?','attendance','slatesy / attendance','Monday, 9:02','Robert opens Employee Attendance. Present, Late and Absent are soft colour chips, so he spots Aisha\'s absence and Olamide running late without reading a single number.'],
  ['9:40','A shift swap request','shift','slatesy / attendance / shifts','9:40 am','Someone asks to move to the morning shift. The Shift Scheduler lists every shift with time, location, manager and an intensity tag, with edit and delete right on the row.'],
  ['11:15','A new joiner starts','addemp','slatesy / people / new','11:15 am','A designer joins on Monday. Adding her is four calm tabs (personal, professional, documents, account access) instead of one endless form.'],
  ['1:30','Approve a field trip','tripdetail','slatesy / expenses / trips','1:30 pm','A trip claim comes in. One card shows dates, distance, policy, vehicle and the route on a map, so Robert can approve without opening five pages.'],
  ['3:00','Holidays for two cities','holiday','slatesy / settings / holidays','3:00 pm','Pune and Mumbai need their 2024 holiday list. He adds a holiday on the left and watches the live list for both locations update on the right.'],
  ['5:30','Timesheets before payroll','timesheet','slatesy / timesheet','5:30 pm','Before signing off, a summary strip tells him 12 employees, 8 working, 4 absent, 2 late, with every timesheet and its project hours underneath.']];
 let di=0;const dl=$('#dayList'),ds=$('#dayShot'),dsay=$('#daySay'),dn=$('#dayNext');
 dl.innerHTML=D.map((d,i)=>`<button type="button" role="tab" data-i="${i}"><time>${d[0]}</time><b>${d[1]}</b><small>Tap to see the screen</small><span class="prog" aria-hidden="true"></span></button>`).join('');
 // auto-advance: moves to the next moment every few seconds while the section is on screen
 const DAY_MS=5500,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 let dayT=null,dayVis=false,dayHold=false;
 const tickD=()=>{clearTimeout(dayT);const run=dayVis&&!dayHold&&!reduce;dl.classList.toggle('auto',run);if(run)dayT=setTimeout(()=>showD((di+1)%D.length),DAY_MS)};
 const showD=i=>{di=i;const d=D[i];dl.querySelectorAll('button').forEach((b,k)=>{b.classList.remove('on');b.setAttribute('aria-selected',k===i)});
  void dl.offsetWidth;dl.querySelectorAll('button')[i].classList.add('on');
  ds.innerHTML=win(d[2],d[3],d[1]);dsay.innerHTML=`<b>${d[4]}</b><p>${d[5]}</p>`;dn.textContent=i===D.length-1?'Start again ↺':'Next →';tickD()};
 dl.addEventListener('click',e=>{const b=e.target.closest('button');if(b)showD(+b.dataset.i)});
 dn.addEventListener('click',()=>showD((di+1)%D.length));$('#dayReset').addEventListener('click',()=>showD(0));
 const dayWrap=__root.querySelector('.dayw');
 dayWrap.addEventListener('mouseenter',()=>{dayHold=true;tickD()});dayWrap.addEventListener('mouseleave',()=>{dayHold=false;showD(di)});
 dayWrap.addEventListener('focusin',()=>{dayHold=true;tickD()});dayWrap.addEventListener('focusout',e=>{if(!dayWrap.contains(e.relatedTarget)){dayHold=false;tickD()}});
 if('IntersectionObserver' in window){new IntersectionObserver(es=>es.forEach(e=>{dayVis=e.isIntersecting;if(dayVis)showD(di);else tickD()}),{threshold:.35}).observe(dayWrap)}
 showD(0);

 // before / after
 const ba=$('#baBox'),br=$('#baRange');br.addEventListener('input',()=>ba.style.setProperty('--x',br.value+'%'));

 // flip cards
 __root.querySelectorAll('.flip').forEach(c=>c.addEventListener('click',()=>c.classList.toggle('on')));

 // IA
 const IA={'Attendance & Time':['Attendance Dashboard','Attendance Policy','My Attendance','Shift Scheduler','My Timesheets','Projects & Clients','Approval Settings'],
  'People':['All Employees','All Departments','Add New Employee','Onboarding Forms','IT Asset Tracker','Exit Details'],
  'Leave':['Leave','Holidays','Calendar Setting'],
  'Payroll':['Salary Templates','Earnings','Pre-Tax Deductions','Statutory Components','Taxes','IT Declaration'],
  'Expenses':['Expense Dashboard','Trips','Expenses Policy','Field Staff Tracking'],
  'Settings':['General Setting','Calendar Setting','Holiday Setting','Geofences','User Roles & Permissions','Setup Payroll','IT Asset Tracker']};
 const IAn={'Attendance & Time':'Everything about when people work.','People':'Every record about who works here.','Leave':'Time off and the calendar it runs on.','Payroll':'Money in, deductions out, taxes declared.','Expenses':'Spend, trips and the rules behind them.','Settings':'Company-wide rules, set once.'};
 const it=$('#iaTabs'),ip=$('#iaPanel');
 it.innerHTML=Object.keys(IA).map(k=>`<button type="button" role="tab" data-k="${k}">${k}</button>`).join('');
 const showI=k=>{it.querySelectorAll('button').forEach(b=>{const on=b.dataset.k===k;b.classList.toggle('on',on);b.setAttribute('aria-selected',on)});
  ip.innerHTML=`<h3>${k}</h3><p>${IAn[k]}</p><div class="chips">${IA[k].map((x,i)=>`<span style="animation-delay:${i*50}ms">${x}</span>`).join('')}</div>`};
 it.addEventListener('click',e=>{const b=e.target.closest('button');if(b)showI(b.dataset.k)});showI('Attendance & Time');

 // modules
 const M=[
  ['var(--blue)','#fff','Module 01','Attendance & Time',[['attendance','attendance'],['timesheet','timesheet'],['shift','shifts']],'Who\'s in, who\'s late, who logged what. Status chips do the reading for you.',['One toolbar: search, department filter, date, CSV export','Present / Late / Absent as tinted chips','Timesheets open with a working / absent / late summary','Shifts tagged by intensity, editable on the row']],
  ['var(--yel)','#111','Module 02','People',[['allemp','people'],['addemp','people / new'],['asset','assets']],'One home for every employee, and the things they hold.',['Directory that reads like a clean list, with pagination','Add New Employee split into four tabs','Asset Tracker links machines to the people who hold them']],
  ['var(--pink)','#111','Module 03','Expenses & Trips',[['tripdetail','trips / A5238'],['expenses','expenses'],['trips','trip policy']],'Spend made visible, approvals made quick.',['Category tags: Food, Travel, Medical','Monthly limit vs used, per employee','Trip detail card with the route on a map','Trip policy with vehicle types and rate per km']],
  ['var(--mint)','#111','Module 04','Settings & Holidays',[['calendar','settings / general'],['holiday','settings / holidays']],'Company rules, set once, in one tabbed pattern.',['General, Calendar, Holiday and Account tabs share one layout','Work week, time and date format in one form','Add a holiday and see the location list update beside it']],
  ['var(--sky)','#111','Module 05','Payroll & Tax',[['itdecl','payroll / it declaration']],'The densest area, broken into small decisions.',['Salary templates, earnings, deductions, statutory, taxes','IT declaration as six section cards']]];
 const mt=$('#mods'),mv=$('#mview');
 mt.innerHTML=M.map((m,i)=>`<button type="button" role="tab" data-i="${i}" style="background:${m[0]};color:${m[1]}"><small>${m[2]}</small><b>${m[3]}</b></button>`).join('');
 const showM=i=>{const m=M[i];mt.querySelectorAll('button').forEach((b,k)=>{b.classList.toggle('on',k===i);b.setAttribute('aria-selected',k===i)});
  const pics=`<div class="pic">${m[4].map((p,k)=>`<div class="${k===0?'big':''}" style="animation:pop .4s ${k*80}ms both">${win(p[0],'slatesy / '+p[1],m[3]+' screen '+(k+1))}</div>`).join('')}</div>`;
  mv.innerHTML=`<div class="top"><div><span class="pill" style="margin-bottom:8px">${m[2]}</span><h3>${m[3]}</h3><p style="margin:0">${m[5]}</p></div><ul>${m[6].map(x=>`<li>${x}</li>`).join('')}</ul></div>${pics}`};
 mt.addEventListener('click',e=>{const b=e.target.closest('button');if(b)showM(+b.dataset.i)});showM(0);

 // film controls
 const vid=$('#vid'),vb=$('#vbtn'),sb=$('#sbtn');
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){vid.pause();vid.removeAttribute('autoplay')}
 const vsync=()=>{vb.textContent=vid.paused?'▶ Play film':'❚❚ Pause'};
 vb.addEventListener('click',()=>{vid.paused?vid.play().catch(()=>{}):vid.pause()});
 vid.addEventListener('play',vsync);vid.addEventListener('pause',vsync);vsync();
 let userPaused=false,wantSound=false;
 vb.onclick=null;
 sb.addEventListener('click',()=>{wantSound=vid.muted;vid.muted=!wantSound;if(wantSound&&vid.paused&&!userPaused){vid.play().catch(()=>{})}sb.textContent=wantSound?'♪ Sound off':'♪ Sound on'});
 vid.addEventListener('pause',()=>{if(document.visibilityState==='visible'&&vid.dataset.auto!=='1')userPaused=true;vid.dataset.auto=''});
 vid.addEventListener('play',()=>{userPaused=false});
 // sound and playback only while the film is on screen
 if('IntersectionObserver' in window){new IntersectionObserver(es=>es.forEach(e=>{
   if(e.isIntersecting){vid.muted=!wantSound;if(!userPaused)vid.play().catch(()=>{})}
   else{vid.muted=true;if(!vid.paused){vid.dataset.auto='1';vid.pause()}}
 }),{threshold:.35}).observe(vid)}
 __docAdd('visibilitychange',()=>{if(document.hidden){vid.muted=true}else{vid.muted=!wantSound}});

 // final strip
 const F=[['attendance','Employee Attendance','Status chips you read in a glance.'],['timesheet','My Timesheet','A summary strip before the detail.'],['shift','Shift Scheduler','Every shift, tagged by intensity.'],['allemp','All Employees','A directory that reads like a list.'],['addemp','Add New Employee','Four calm tabs, not one long form.'],['asset','Asset Tracker','Machines and who holds them.'],['expenses','Expenses','Limits and categories per person.'],['trips','Trip Policy','Vehicle types and rates.'],['tripdetail','Trip Details','The route, right on the card.'],['calendar','General Settings','Company rules in one form.'],['holiday','Holiday Settings','Add and review side by side.'],['itdecl','IT Declaration','Tax sections as simple cards.']];
 const strip=$('#strip');
 strip.innerHTML=F.map((f,i)=>`<figure><img src="/slatesy/images/${f[0]}.jpg" alt="${f[1]} screen" loading="lazy"><figcaption><b>${i+1}. ${f[1]}</b>${f[2]}</figcaption></figure>`).join('');
 const step=d=>{const f=strip.querySelector('figure');strip.scrollBy({left:d*(f.offsetWidth+22),behavior:'smooth'})};
 $('#prev').addEventListener('click',()=>step(-1));$('#nxt').addEventListener('click',()=>step(1));
 strip.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();step(1)}if(e.key==='ArrowLeft'){e.preventDefault();step(-1)}});
 let dg=false,sx=0,sl=0;
 strip.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;dg=true;sx=e.clientX;sl=strip.scrollLeft;strip.style.scrollSnapType='none'});
 __winAdd('pointermove',e=>{if(dg)strip.scrollLeft=sl-(e.clientX-sx)});
 __winAdd('pointerup',()=>{if(dg){dg=false;strip.style.scrollSnapType=''}});
 // cinematic reveals for screens and frames present at load
 __root.querySelectorAll('.fframe,.baw,.duo .shot,.iaw .nav,.ctx .box,#dayShot,.mob .ph').forEach(el=>el.classList.add('cine'));
 if('IntersectionObserver' in window){const co=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('shown');co.unobserve(e.target)}}),{threshold:.2});
  __root.querySelectorAll('.cine').forEach(el=>co.observe(el))}else __root.querySelectorAll('.cine').forEach(el=>el.classList.add('shown'));
 // hero parallax
 const gi=$('#giant'),lp=$('#heroLap');let tick=false;
 const par=()=>{const y=Math.min(scrollY,900);gi.style.transform=`translateY(${y*.35}px) scale(${1+y*.0002})`;lp.style.transform=`translateX(-50%) translateY(${-y*.18}px) rotate(${-y*.004}deg) scale(${1+y*.00025})`;tick=false};
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches){__winAdd('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(par)}},{passive:true});par()}
}



;__root.querySelectorAll('.fd').forEach(f=>{const c=f.querySelector('.fd-cta');let tm;const set=o=>{f.classList.toggle('open',o);f.setAttribute('aria-expanded',o);if(c)c.textContent=o?'Tap to put it back':'Tap to see the fix'};const t=()=>{clearTimeout(tm);const o=!f.classList.contains('open');set(o);if(o)tm=setTimeout(()=>set(false),3500)};f.addEventListener('click',t);f.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();t()}})});
