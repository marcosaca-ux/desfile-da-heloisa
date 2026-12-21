{
const $=id=>document.getElementById(id);
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const KEY='desfileHeloisa1';
const DEF=JSON.stringify({coins:0,stars:{},place:{},own:[],sound:1,look:{skin:2,body:1,hair:0,hc:2,eye:0}});
let S=JSON.parse(DEF),guest=false,cloudT=null;
const N=()=>window.NET&&window.NET.user?window.NET:null;
function save(){try{localStorage.setItem(N()?KEY+':'+N().user.uid:KEY,JSON.stringify(S))}catch(e){}
 if(N()){clearTimeout(cloudT);cloudT=setTimeout(()=>{N()&&N().save(S,totalStars()).catch(()=>toast('Sem internet: o progresso será salvo depois'))},1200)}}
function useProgress(p){let x=null;try{x=typeof p=='string'?JSON.parse(p):p}catch(e){}S={...JSON.parse(DEF),...(x||{})}}
function load(d){try{const x=JSON.parse(localStorage.getItem(KEY)||'null');if(x)S={...S,...x}}catch(e){}if(d&&d.S)S={...S,...d.S}}

/* ---------- som ---------- */
let AC=null;
function ac(){if(!S.sound)return null;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state=='suspended')AC.resume()}catch(e){AC=null}return AC}
function beep(f,d=.12,type='sine',v=.15,when=0){const a=ac();if(!a)return;const o=a.createOscillator(),g=a.createGain(),t=a.currentTime+when;o.type=type;o.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(a.destination);o.start(t);o.stop(t+d)}
const sfx={
 tap:()=>beep(880,.06,'triangle',.08),
 coin:()=>{beep(988,.1,'square',.06);beep(1319,.25,'square',.06,.08)},
 tick:()=>beep(1200,.05,'square',.05),
 fan:()=>[523,659,784,1047].forEach((f,i)=>beep(f,.3,'triangle',.12,i*.12)),
 sad:()=>[392,330,262].forEach((f,i)=>beep(f,.3,'triangle',.1,i*.18)),
 buzz:()=>beep(160,.5,'sawtooth',.08),
 clap(sec,vol){const a=ac();if(!a)return;const n=Math.round(sec*14*vol+4);for(let i=0;i<n;i++){const t=a.currentTime+Math.random()*sec,b=a.createBuffer(1,a.sampleRate*.05,a.sampleRate),c=b.getChannelData(0);for(let j=0;j<c.length;j++)c[j]=(Math.random()*2-1)*Math.pow(1-j/c.length,3);const s=a.createBufferSource(),g=a.createGain(),fl=a.createBiquadFilter();fl.type='bandpass';fl.frequency.value=1200+Math.random()*1400;g.gain.value=.25*vol;s.buffer=b;s.connect(fl).connect(g).connect(a.destination);s.start(t)}}};

/* ---------- telas ---------- */
function show(id){document.querySelectorAll('.screen').forEach(s=>s.classList.toggle('on',s.id==id));if(id=='home')home();if(id=='map')map()}
document.addEventListener('click',e=>{const g=e.target.closest('[data-go]');if(g){sfx.tap();stopTimer();show(g.dataset.go)}});
function toast(m,ms=1600){const t=document.createElement('div');t.className='toast';t.textContent=m;document.body.appendChild(t);setTimeout(()=>t.remove(),ms)}
const totalStars=()=>Object.values(S.stars).reduce((a,b)=>a+b,0);
function hudNums(){$('hStars').textContent=$('mStars').textContent=totalStars();$('hCoins').textContent=$('mCoins').textContent=$('dCoins').textContent=S.coins}

function home(){hudNums();whoLine();const gala=ITEMS.find(i=>i.k=='vestGala'),ti=ITEMS.find(i=>i.k=='tiara'),sa=ITEMS.find(i=>i.k=='salto'),pe=ITEMS.find(i=>i.k=='perolas');
 $('homeDoll').innerHTML=dollSVG({...S.look,w:{dress:gala.id,head:ti.id,shoe:sa.id,neck:pe.id,lip:ITEMS.find(i=>i.c=='lip').id}});
 $('bSound').textContent=S.sound?'🔊 Som ligado':'🔇 Som desligado';
 if(!$('spk').children.length)$('spk').innerHTML=Array.from({length:18},(_,i)=>`<i style="left:${Math.random()*96}%;top:${Math.random()*96}%;animation-delay:${Math.random()*2}s;font-size:${12+Math.random()*16}px">✦</i>`).join('')}
$('bPlay').onclick=()=>{sfx.tap();show(N()||guest?'map':'login')};
$('bFree').onclick=()=>{sfx.tap();startLevel(-1)};
function whoLine(){const w=$('who2');w.textContent='';
 if(N()){w.append('👤 Jogando como ');const b=document.createElement('b');b.textContent=N().user.apelido;w.append(b,' · ');const o=document.createElement('button');o.className='pill';o.style.color='var(--plum)';o.textContent='Sair';o.onclick=async()=>{await N().logout();guest=false;useProgress(null);show('home')};w.append(o)}
 else{const o=document.createElement('button');o.className='pill';o.style.color='var(--plum)';o.textContent=guest?'💾 Salvar online: entrar ou criar jogadora':'👤 Entrar ou criar jogadora';o.onclick=()=>show('login');w.append(o)}}
/* ---------- login ---------- */
let lmode='login';
document.querySelectorAll('.lmode button').forEach(b=>b.onclick=()=>{lmode=b.dataset.m;document.querySelectorAll('.lmode button').forEach(x=>x.classList.toggle('on',x==b));$('lGo').textContent=lmode=='new'?'Criar jogadora ✨':'Entrar ▶';$('lErr').textContent=''});
$('lCode').oninput=e=>e.target.value=e.target.value.replace(/\D/g,'').slice(0,6);
$('lForm').onsubmit=async e=>{e.preventDefault();sfx.tap();const NET=window.NET;if(!NET){$('lErr').textContent='Carregando... tente de novo em instantes.';return}
 const a=$('lNick').value,c=$('lCode').value;$('lGo').disabled=true;$('lErr').textContent='';
 try{if(lmode=='new'){const old=guest||totalStars()?JSON.stringify(S):null;await NET.signup(a,c);useProgress(old);save();toast('Jogadora criada! 🎉')}
  else{const r=await NET.login(a,c);useProgress(r.progresso);try{localStorage.setItem(KEY+':'+r.uid,JSON.stringify(S))}catch(x){}toast('Oi, '+r.apelido+'! 💖')}
  guest=false;$('lCode').value='';show('home')}
 catch(err){$('lErr').textContent=err.message;sfx.buzz()}finally{$('lGo').disabled=false}};
$('bGuest').onclick=()=>{sfx.tap();guest=true;show('home')};
/* ---------- ranking ---------- */
$('bRank').onclick=async()=>{sfx.tap();show('rank');const L=$('rList');L.innerHTML='<div class="rrow">Carregando...</div>';
 try{if(!window.NET)throw 0;const r=await window.NET.ranking();L.innerHTML='';if(!r.length)L.innerHTML='<div class="rrow">Ainda não tem ninguém. Seja a primeira! ⭐</div>';
  r.forEach((p,i)=>{const d=document.createElement('div');d.className='rrow'+(N()&&N().user.uid==p.uid?' me':'');const b=document.createElement('b');b.textContent=['🥇','🥈','🥉'][i]||(i+1)+'º';const n=document.createElement('span');n.textContent=p.apelido;const v=document.createElement('div');v.textContent=`⭐ ${p.estrelas}  🪙 ${p.moedas}`;d.append(b,n,v);L.append(d)})}
 catch(e){L.innerHTML='<div class="rrow">Não deu para carregar o ranking agora. Verifique a internet.</div>'}};
$('bSound').onclick=()=>{S.sound=S.sound?0:1;save();home();sfx.tap()};

function unlocked(i){return i==0||(S.stars[i-1]>0)}
function map(){hudNums();$('levels').innerHTML=LEVELS.map((L,i)=>{const T=THEMES[L.t],s=S.stars[i]||0,ok=unlocked(i),pl=S.place[i];
 return `<button class="lv ${ok?'':'lock'}" data-lv="${i}" ${ok?'':'aria-disabled="true"'}><span class="n">${i+1}</span>${pl?`<span class="medal">${['','🥇','🥈','🥉'][pl]||''}</span>`:''}<div class="e">${ok?T.e:'🔒'}</div><b>${T.n}</b><small>${L.ch?L.ch.t:T.d.split('!')[0]}</small><div class="st">${'★'.repeat(s)}${'☆'.repeat(3-s)}</div></button>`}).join('')}
$('levels').onclick=e=>{const b=e.target.closest('.lv');if(!b)return;const i=+b.dataset.lv;if(!unlocked(i)){toast('Fique no pódio na fase anterior para liberar! 🔒');return}sfx.tap();startLevel(i)};

/* ---------- pontuação ---------- */
const worn=lk=>Object.values(lk.w).filter(Boolean).map(id=>byId[id]);
const MAKE=['lip','blush','shadow','spark'],ACCS=['head','eye','neck','hand','glove','ear'];
function hasMust(items,m){if(m.k)return items.some(i=>m.k.includes(i.k));if(m.c)return items.some(i=>m.c.includes(i.c));if(m.tag)return items.filter(i=>i.tag==m.tag).length>=(m.min||1);return false}
function chOK(items,ch){if(!ch)return true;if(ch.color)return items.some(i=>!MAKE.includes(i.c)&&i.col.includes(ch.color));if(ch.colors){const s=new Set();items.forEach(i=>{if(!MAKE.includes(i.c))i.col.forEach(c=>s.add(c))});return s.size>=ch.colors}return hasMust(items,ch)}
const MAXP={};
function maxPts(t,ch){const k=t+(ch?1:0);if(MAXP[k])return MAXP[k];const best=c=>Math.max(0,...ITEMS.filter(i=>i.c==c).map(i=>i.fit[t]||0));
 let m=Math.max(best('dress'),best('top')+best('bot'));for(const c of['shoe','out',...ACCS,...MAKE])m+=best(c);m+=THEMES[t].must.length*3+(ch?4:0)+2;return MAXP[k]=m}
function score(lk,t,ch){const T=THEMES[t],it=worn(lk),r={good:[],bad:[],miss:[],pts:0};
 const has=c=>it.some(i=>i.c==c);
 if(!has('dress')&&!(has('top')&&has('bot'))){r.pts-=5;r.bad.push('Faltou completar a roupa! 👗')}
 if(!has('shoe')){r.pts-=2;r.miss.push('sapatos')}
 it.forEach(i=>{const f=i.fit[t]||0;r.pts+=f;if(f>=2&&!MAKE.includes(i.c))r.good.push(i);if(f<=-2)r.bad.push(T.bad(i.n))});
 T.must.forEach(m=>{if(hasMust(it,m))r.pts+=3;else r.miss.push(m.t)});
 r.ch=chOK(it,ch);if(ch&&r.ch)r.pts+=4;
 if(it.some(i=>MAKE.includes(i.c)))r.pts+=1;if(it.filter(i=>ACCS.includes(i.c)).length>=2)r.pts+=1;
 r.nota=Math.max(0,Math.min(10,Math.round(r.pts/(maxPts(t,ch)*.8)*20)/2));
 if(ch&&!r.ch)r.nota=Math.min(r.nota,7);
 return r}
const starsOf=n=>n>=8.5?3:n>=6?2:n>=3.5?1:0;

/* ---------- adversárias ---------- */
function rivalLook(t,skill){const w={},R=c=>{const all=ITEMS.filter(i=>i.c==c&&(!i.p||Math.random()<.3)),good=all.filter(i=>(i.fit[t]||0)>=2),ok=all.filter(i=>(i.fit[t]||0)>=-1),r=Math.random();return(r<skill&&good.length?pick(good):r<.88&&ok.length?pick(ok):pick(all)).id};
 const dressOk=ITEMS.some(i=>i.c=='dress'&&(i.fit[t]||0)>=2);
 if(dressOk&&Math.random()<.5)w.dress=R('dress');else{w.top=R('top');w.bot=R('bot')}
 if(Math.random()<.9)w.shoe=R('shoe');
 const cold=['inverno','esqui','outono','montanha'].includes(t);if(cold?Math.random()<skill+.1:Math.random()<.15)w.out=R('out');
 const nAcc=1+Math.floor(Math.random()*(2+skill*3));for(let i=0;i<nAcc;i++){const c=pick(ACCS);w[c]=R(c)}
 if(Math.random()<.7)w.lip=R('lip');if(Math.random()<.5)w.shadow=R('shadow');if(Math.random()<.4)w.blush=R('blush');
 if(t=="esqui"&&Math.random()<skill*.6){w.eye=ITEMS.find(i=>i.k=='goggle').id;w.glove=ITEMS.find(i=>i.k=='luvas').id}
 return{skin:Math.floor(Math.random()*SKINS.length),body:Math.floor(Math.random()*3),hair:Math.floor(Math.random()*7),hc:Math.floor(Math.random()*HAIRCOLORS.length),eye:Math.floor(Math.random()*6),w}}

/* ---------- fase ---------- */
let G=null,timer=null;
function startLevel(i){const free=i<0,L=free?null:LEVELS[i];
 G={lv:i,free,t:free?null:L.t,ch:free?null:L.ch,time:60,look:{...S.look,w:{}},undo:[],tab:'roupas'};
 if(free){G.tab='look';enterDress();return}
 const names=[...RIVAL_NAMES].sort(()=>Math.random()-.5),skill=Math.min(.85,.4+i*.028);
 G.rivals=[0,1,2].map(j=>({name:names[j],look:rivalLook(G.t,skill)}));
 const T=THEMES[G.t];
 $('board').innerHTML=`<div class="lab">${L.final?'GRANDE FINAL':'FASE '+(i+1)} · TEMA DO DESFILE</div><div class="te">${T.e}</div><h2>${T.n}</h2><p>${T.d}</p>${G.ch?`<div class="chal">Desafio extra: ${G.ch.t}</div>`:''}`;
 const b=$('board');b.style.animation='none';b.offsetWidth;b.style.animation='';
 $('rivalsPrev').innerHTML=G.rivals.map(r=>`<div><svg viewBox="66 20 168 220">${dollSVG({...r.look,w:{}})}</svg><div style="font-weight:800">${r.name}</div></div>`).join('');
 show('sign');setTimeout(()=>sfx.fan(),500)}
$('bStart').onclick=()=>{sfx.tap();enterDress()};

function enterDress(){show('dress');hudNums();
 $('timer').style.display=G.free?'none':'';
 $('miniSign').innerHTML=G.free?`<span>🎀</span><div>Modo livre<small>Monte o look que quiser, sem tempo!</small></div>`:`<span>${THEMES[G.t].e}</span><div>${THEMES[G.t].n}<small>${G.ch?G.ch.t:THEMES[G.t].d}</small></div>`;
 tabs();draw();if(!G.free)startTimer()}
function startTimer(){stopTimer();G.time=60;paintTimer();timer=setInterval(()=>{G.time--;paintTimer();if(G.time<=10&&G.time>0)sfx.tick();if(G.time<=0){stopTimer();sfx.buzz();toast('⏰ Tempo esgotado! Pra passarela!');setTimeout(walk,1200)}},1000)}
function stopTimer(){clearInterval(timer);timer=null}
function paintTimer(){$('tNum').textContent=G.time;$('tArc').style.strokeDashoffset=106.8*(1-G.time/60);$('tArc').style.stroke=G.time<=10?'#ff4f6d':'#ffc83d';$('timer').classList.toggle('hurry',G.time<=10)}

function tabs(){$('tabs').innerHTML=CATS.map(c=>`<button class="tab ${c.k==G.tab?'on':''}" data-t="${c.k}">${c.n}</button>`).join('')}
$('tabs').onclick=e=>{const b=e.target.closest('.tab');if(!b)return;sfx.tap();G.tab=b.dataset.t;tabs();items();$('items').scrollTop=0};
function draw(){$('doll').innerHTML=dollSVG(G.look);items()}
const owned=k=>S.own.includes(k);
const lockH=(p,k)=>p&&!owned(k)?`<div class="lock">🪙 ${p}</div>`:'';
const sec=(t,h)=>`<h4>${t}</h4><div class="grid">${h}</div>`;
function sw(a,i,on,bg,name,p,key){return `<button class="it ${on?'on':''}" data-a="${a}" data-v="${i}" data-p="${p||0}" data-k="${key||''}" aria-label="${name}"><div class="sw" style="background:${bg}"></div><span>${name}</span>${lockH(p,key)}</button>`}
function itemBtn(it){const on=G.look.w[it.c]==it.id;return `<button class="it ${on?'on':''}" data-a="item" data-v="${it.id}" data-p="${it.p}" data-k="${it.id}" aria-label="${it.n}">${thumbSVG(it,G.look)}<span>${it.n}</span>${lockH(it.p,it.id)}</button>`}
function items(){const lk=G.look,t=G.tab,cat=CATS.find(c=>c.k==t);let h='';
 if(t=='look'){h+=sec('Cor da pele',SKINS.map((s,i)=>sw('skin',i,lk.skin==i,s.h,s.n)).join(''));
  h+=sec('Corpo',BODIES.map((b,i)=>`<button class="it ${lk.body==i?'on':''}" data-a="body" data-v="${i}"><svg viewBox="40 20 220 600">${dollSVG({...lk,body:i,w:{}})}</svg><span>${b.n}</span></button>`).join(''))}
 else if(t=='cabelo'){h+=sec('Penteado',HAIRS.map((x,i)=>`<button class="it ${lk.hair==i?'on':''}" data-a="hair" data-v="${i}" data-p="${x.p||0}" data-k="hair${i}">${headThumb(lk,i)}<span>${x.n}</span>${lockH(x.p,'hair'+i)}</button>`).join(''));
  h+=sec('Cor do cabelo',HAIRCOLORS.map((c,i)=>sw('hc',i,lk.hc==i,`linear-gradient(135deg,${shade(c.h,.3)},${c.h} 60%,${shade(c.h,-.3)})`,c.n,c.p,'hc'+i)).join(''))}
 else if(t=='rosto'){h+=sec('Cor dos olhos',EYES.map((c,i)=>sw('eye',i,lk.eye==i,`radial-gradient(circle,#1a0f0a 0 22%,${c.h} 24% 62%,#fff 64%)`,c.n,c.p,'eye'+i)).join(''));
  for(const c of MAKE)h+=sec(CATNAME[c],ITEMS.filter(i=>i.c==c).map(itemBtn).join(''))}
 else for(const c of cat.c)h+=sec(CATNAME[c],ITEMS.filter(i=>i.c==c).map(itemBtn).join(''));
 $('items').innerHTML=h}
let buyArm=null;
$('items').onclick=e=>{const b=e.target.closest('.it');if(!b)return;const a=b.dataset.a,v=b.dataset.v,p=+b.dataset.p,k=b.dataset.k;
 if(p&&!owned(k)){if(S.coins<p){sfx.buzz();toast(`Faltam ${p-S.coins} 🪙 moedas. Desfile para ganhar mais!`);return}
  if(buyArm!==k){buyArm=k;toast(`Custa ${p} 🪙 — toque de novo para comprar`,2200);setTimeout(()=>{if(buyArm==k)buyArm=null},2500);return}
  buyArm=null;S.coins-=p;S.own.push(k);save();hudNums();sfx.coin();toast('Comprado! ✨')}
 sfx.tap();G.undo.push(JSON.stringify(G.look));const lk=G.look;
 if(a=='item'){const it=byId[v];if(lk.w[it.c]==v)delete lk.w[it.c];else{lk.w[it.c]=v;if(it.c=='dress'){delete lk.w.top;delete lk.w.bot}if(it.c=='top'||it.c=='bot')delete lk.w.dress}}
 else{lk[a]=+v;S.look={skin:lk.skin,body:lk.body,hair:lk.hair,hc:lk.hc,eye:lk.eye};save()}
 draw()};
$('bUndo').onclick=()=>{if(!G.undo.length){toast('Nada para desfazer');return}sfx.tap();G.look=JSON.parse(G.undo.pop());S.look={skin:G.look.skin,body:G.look.body,hair:G.look.hair,hc:G.look.hc,eye:G.look.eye};save();draw()};
$('bWalk').onclick=()=>{sfx.tap();walk()};

/* ---------- passarela ---------- */
function audience(){let o='';const rows=[[52,11,24],[80,14,30]];rows.forEach(([y,r,sp],ri)=>{for(let x=sp/2+ri*8;x<410;x+=sp){const sk=pick(SKINS).h,hc=pick(HAIRCOLORS).h,sh=pick(['#ff4fa3','#ffc83d','#5aa9ff','#7ed9a8','#b48cff','#fff']);
 o+=`<g><ellipse cx="${x}" cy="${y+r*1.9}" rx="${r*1.2}" ry="${r*1.1}" fill="${sh}"/><circle cx="${x}" cy="${y}" r="${r}" fill="${sk}"/><path d="M${x-r} ${y} Q${x} ${y-r*1.9} ${x+r} ${y}" fill="${hc}"/><g class="hands" style="display:none"><circle class="clap" cx="${x-r*.7}" cy="${y+r*.9}" r="${r*.35}" fill="${sk}"/><circle class="clap" cx="${x+r*.7}" cy="${y+r*.9}" r="${r*.35}" fill="${sk}" style="animation-delay:.12s"/></g></g>`}});$('aud').innerHTML=o}
function cheer(on){document.querySelectorAll('#aud .hands').forEach(h=>h.style.display=on&&Math.random()<on?'':'none')}
function flashes(n){for(let i=0;i<n;i++)setTimeout(()=>{const f=document.createElement('div');f.className='flash';f.style.left=Math.random()*95+'%';f.style.top=55+Math.random()*30+'%';$('fx').appendChild(f);setTimeout(()=>f.remove(),450)},i*120)}
function bubble(txt,side){const b=document.createElement('div');b.className='bubble';b.textContent=txt;b.style[side?'right':'left']='6%';b.style.bottom=(26+Math.random()*30)+'%';$('fx').appendChild(b);setTimeout(()=>b.remove(),2300)}
let skip=false;
async function walkOne(name,look,dur,res,me){const w=$('walker');w.getAnimations().forEach(a=>a.cancel());w.innerHTML=dollSVG(look);$('who').textContent=me?`💖 ${name} está desfilando!`:`${name} está desfilando...`;
 $('meter').style.height='0';cheer(0);
 const sway=[0,1,2,3,4,5,6,7,8].map(i=>({transform:`translateX(-50%) translateY(${-50+i*50/8}%) scale(${.42+i*.58/8}) rotate(${i%2?2:-2}deg)`,opacity:i?1:0}));
 const an=w.animate(sway,{duration:skip?1:dur,fill:'forwards',easing:'linear'});await Promise.race([an.finished,sleep(dur+50)]);
 if(skip)return;
 const n=res.nota;$('fx').insertAdjacentHTML('beforeend',`<div class="score">${me?'Heloísa':name}: nota ${String(n).replace('.',',')}</div>`);
 $('meter').style.height=n*10+'%';cheer(n/10);sfx.clap(me?2.4:1.2,Math.max(.2,n/10));if(n>=7)flashes(me?10:4);
 if(me){const said=[...res.good.slice(0,2).map(i=>`${i.n}: perfeito! 😍`),...res.bad.slice(0,2)];for(let i=0;i<said.length&&!skip;i++){bubble(said[i],i%2);await sleep(900)}await sleep(1200)}else await sleep(1100);
 $('fx').querySelectorAll('.score').forEach(s=>s.remove());cheer(0)}
async function walk(){stopTimer();show('show');audience();$('fx').innerHTML='';skip=false;
 if(G.free){$('showBanner').textContent='Desfile livre ✨';await walkOne('Heloísa',G.look,3000,{nota:10,good:[],bad:['Que look lindo! 😍','A plateia amou! 👏']},1);if(!skip)await sleep(600);show('dress');return}
 $('showBanner').textContent=`${THEMES[G.t].e} Desfile ${THEMES[G.t].n}`;
 G.rivals.forEach(r=>r.res=score(r.look,G.t,G.ch));G.res=score(G.look,G.t,G.ch);
 for(const r of G.rivals){if(skip)break;await walkOne(r.name,r.look,1500,r.res,0)}
 if(!skip)await walkOne('Heloísa',G.look,3000,G.res,1);
 results()}
$('bSkip').onclick=()=>{skip=true;if(G&&G.free)show('dress');else results()};

/* ---------- resultado ---------- */
let shown=false;
function results(){if(!$('show').classList.contains('on'))return;
 const me={name:'Heloísa',look:G.look,res:G.res,me:1},all=[me,...G.rivals].sort((a,b)=>b.res.nota-a.res.nota||(b.me?1:0)-(a.me?1:0));
 const place=all.indexOf(me)+1,st=place<=3?starsOf(G.res.nota):0,coins=Math.round(G.res.nota*3)+Math.floor(G.time/6)+[0,20,12,6,0][place];
 S.coins+=coins;if(st>(S.stars[G.lv]||0))S.stars[G.lv]=st;if(place<=3&&(!S.place[G.lv]||place<S.place[G.lv]))S.place[G.lv]=place;save();
 $('rTitle').textContent=['','1º lugar! Campeã! 🏆','2º lugar! Arrasou! 🥈','3º lugar! No pódio! 🥉','4º lugar... quase! 💪'][place];
 const col=(p,h)=>{const x=all[p-1];return `<div class="pod ${x.me?'me':''}"><svg viewBox="40 20 220 600">${dollSVG(x.look)}</svg><div class="nm">${x.name}</div><div class="blk" style="height:${h}px">${p}º<small>nota ${String(x.res.nota).replace('.',',')}</small></div></div>`};
 $('podium').innerHTML=col(2,64)+col(1,92)+col(3,46);
 const r=G.res,T=THEMES[G.t],next=G.lv+1<LEVELS.length&&place<=3;
 let h=`<div class="stars">${[0,1,2].map(i=>`<i style="animation-delay:${.3+i*.3}s">${i<st?'⭐':'☆'}</i>`).join('')}</div>`;
 h+=`<div class="rew"><span>Nota da plateia: ${String(r.nota).replace('.',',')}</span><span>+${coins} 🪙</span></div>`;
 if(place==4)h+=`<p style="margin:4px 0"><b>Heloísa ficou em 4º.</b> Fique entre as 3 primeiras para passar de fase!</p>`;
 h+='<ul>'+r.good.slice(0,4).map(i=>`<li>✅ ${i.n} combinou com ${T.n}!</li>`).join('')+r.bad.slice(0,3).map(b=>`<li>❌ ${b}</li>`).join('')+r.miss.slice(0,3).map(m=>`<li>💡 Dica: faltou ${m}.</li>`).join('');
 if(G.ch)h+=`<li>${r.ch?'🌟 Desafio cumprido':'🎯 Desafio não cumprido'}: ${G.ch.t}</li>`;h+='</ul>';
 $('rcard').innerHTML=h;
 $('rBtns').innerHTML=(next?`<button class="big gold" id="bNext">Próxima fase ▶</button>`:'')+`<button class="big ghost" id="bAgain">Tentar de novo ↻</button><button class="big ghost" data-go="map">Fases</button>`;
 if($('bNext'))$('bNext').onclick=()=>{sfx.tap();startLevel(G.lv+1)};
 $('bAgain').onclick=()=>{sfx.tap();startLevel(G.lv)};
 show('result');$('result').scrollTop=0;
 if(place==1){sfx.fan();confetti()}else if(place<=3)sfx.fan();else sfx.sad();
 if(G.lv==LEVELS.length-1&&place==1)setTimeout(()=>toast('🏆 Heloísa é a SUPER MODELO campeã de todos os desfiles!',3500),1200)}
function confetti(){const cs=['#ff4fa3','#ffc83d','#5aa9ff','#7ed9a8','#b48cff','#fff'];for(let i=0;i<60;i++){const d=document.createElement('div');d.style.cssText=`position:fixed;top:-20px;left:${Math.random()*100}%;width:9px;height:14px;background:${pick(cs)};border-radius:2px;z-index:60;pointer-events:none`;document.body.appendChild(d);
 d.animate([{transform:'translateY(0) rotate(0)'},{transform:`translateY(${innerHeight+40}px) rotate(${Math.random()*720}deg)`}],{duration:2000+Math.random()*1800,delay:Math.random()*600,easing:'ease-in'}).finished.then(()=>d.remove())}}

/* ---------- início ---------- */
const H=window.claude?.hot;
function start(d){load(d);H?.snapshot?.(()=>({S}));show('home')}
addEventListener('net-user',e=>{const u=e.detail;if(u){let c=null;try{c=localStorage.getItem(KEY+':'+u.uid)}catch(x){}useProgress(u.progresso||c);guest=false}
 if($('home').classList.contains('on')||$('login').classList.contains('on'))show('home')});
H?.ready?H.ready(start):start(H?.data??{});
}
