(()=>{
const $=id=>document.getElementById(id),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion: reduce)'),fine=matchMedia('(hover:hover) and (pointer:fine)');
const store={get(k){try{return JSON.parse(localStorage.getItem('prespa-'+k))}catch{return null}},set(k,v){try{localStorage.setItem('prespa-'+k,JSON.stringify(v))}catch{}}};
{const u=new URL(location.href),w=u.searchParams.get('lang');if(w==='en'||w==='bg'){store.set('lang',w);u.searchParams.delete('lang');history.replaceState(null,'',u)}}   // ?lang=en отваря направо английския
let lang=store.get('lang')==='en'?'en':'bg',t=TXT[lang],hi=0,hSize=null;
let bag=(store.get('bag')||[]).filter(l=>ITEMS[l.id]?.s.includes(l.s)&&l.q>0),favs=new Set((store.get('fav')||[]).filter(i=>ITEMS[i]));
const eur=n=>n+'\u00a0€',I=p=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${p}"/></svg>`,src=i=>`img/${i.img}.webp`;
const HEART='M12 20s-7.5-4.6-7.5-10A4.2 4.2 0 0 1 12 7.4 4.2 4.2 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10Z',ARR='M5 12h14m-6-6 6 6-6 6',MARK='<svg class="mark" viewBox="-10 0 760 340" aria-hidden="true"><use href="#logo"/></svg>',STAR='m12 2 3 6.6 7.2.8-5.4 4.8 1.6 7.1L12 17.7l-6.4 3.6 1.6-7.1L1.800 9.400 9 8.600Z';
const sname=s=>s==='one'?t.one:s,wait=ms=>new Promise(r=>setTimeout(r,ms));

/* ---- букви ---- */
let li=0;
const letters=s=>s.split(' ').map(w=>`<span class="wd">${[...w].map(c=>`<span class="lt" style="--i:${li++}">${c}</span>`).join('')}</span>`).join(' ');
const lines=(el,a,dim)=>{li=0;el.setAttribute('aria-label',a.join(' '));el.innerHTML=a.map((s,i)=>`<span class="ln${i===dim?' dim':''}" aria-hidden="true">${letters(s)}</span>`).join('')};

/* ---- карти ---- */
const sizes=(it,on)=>it.s.map((s,n)=>`<button class="sz" ${on!==undefined?`role="radio" aria-checked="${s===on}" tabindex="${s===on||!on&&!n?0:-1}"`:''} data-s="${s}">${sname(s)}</button>`).join('');
const card=(id,i,isnew)=>{const it=ITEMS[id];return `<article class="card" data-w data-id="${id}"><div class="ph slit" style="--i:${i}"><img src="${src(it)}" alt="${it[lang]}" loading="lazy" draggable="false">${isnew?`<span class="tag">${t.isnew}</span>`:''}<button class="plus" aria-label="${t.chooseS}: ${it[lang]}" aria-expanded="false">${I('M12 5v14M5 12h14')}</button><div class="quick"><span>${t.chooseS}</span><div class="sizes">${sizes(it)}</div></div><button class="ico like" aria-pressed="${favs.has(id)}" aria-label="${t.fav}: ${it[lang]}">${I(HEART)}</button></div><div class="meta"><h3>${it[lang]}</h3><b>${eur(it.p)}</b><p>${it.d[lang==='en'?1:0]}</p></div></article>`};
function render(){
  t=TXT[lang];document.documentElement.lang=lang;document.title=t.title;
  $$('[data-t]').forEach(e=>{const v=t[e.dataset.t];if(e.classList.contains('rise'))e.innerHTML=`<span class="rl"><span>${v}</span></span>`;else e.textContent=v});
  $$('[data-l]').forEach(e=>e.setAttribute('aria-label',t[e.dataset.l]));$$('[data-p]').forEach(e=>e.placeholder=t[e.dataset.p]);
  $('lang').textContent=t.other;$('lang').lang=lang==='bg'?'en':'bg';$('lang').setAttribute('aria-label',lang==='bg'?'English':'Български');
  const nav=['yaketa','ekip','snimki','dnevnik'].map((h,i)=>`<a href="#${h}">${t.nav[i]}</a>`).join('');$('links').innerHTML=nav;$('menuL').innerHTML=nav+`<button class="pill dark" lang="${lang==='bg'?'en':'bg'}">${lang==='bg'?'English':'Български'}</button>`;
  $('grid').innerHTML=`<article class="feat"><h3>${t.feat}</h3><button class="cta" data-feat><span>${t.shop}</span><span class="pr">${eur(ITEMS.zhivak.p)}</span><i>${I(ARR)}</i></button>${MARK}<img src="img/portrait.webp" alt="" loading="lazy"></article>`+GRID.map((g,i)=>card(g,i%4,i<2)).join('');
  $('strip').innerHTML=GEAR.map((g,i)=>card(g,i)).join('');
  $('tech').innerHTML=t.tech.map((s,i)=>`<div class="stat slit" style="--i:${i}"><img src="img/tex-${[1,2,3,4][i]}.webp" alt="" loading="lazy"><b><span data-n="${s[0]}">${s[0]<0?'−'+-s[0]:s[0]}</span><small>${s[1]}</small></b><p>${s[2]}</p></div>`).join('');
  lines($('peakT'),t.peak);lines($('flyT'),t.flyT,3);$('notT').innerHTML=t.not.map(s=>`<span>${s}</span>`).join(' ');$('flyEnd').innerHTML=t.flyEnd.map(s=>`<span class="ln">${s}</span>`).join('');
  $('flyN').textContent=`${t.add} „${ITEMS.led[lang]}“`;if(lang==='en')$('flyN').textContent=`Add Ice`;$('flyP').textContent=eur(ITEMS.led.p);
  $('pins').innerHTML=t.pins.map((p,i)=>`<div class="pin ${i===2?'l':''}" style="--i:${i};${['left:60%;top:9%','left:62%;top:34%','right:42%;top:63%','left:50%;top:88%'][i]}"><span>${p}</span></div>`).join('');
  $('cols').innerHTML=[0,1,2].map(c=>`<div style="--v:${['-9rem','8rem','-14rem'][c]}">${[1,2,3].map(r=>`<img src="img/book-${c+1+(r-1)*3}.webp" alt="" loading="lazy">`).join('')}</div>`).join('');
  $('count').innerHTML=t.units.map(u=>`<div><b>0</b><span>${u}</span></div>`).join('');
  $('footA').innerHTML=['yaketa','ekip','snimki','dnevnik','hero'].map((h,i)=>`<li><a href="#${h}">${t.nav[i]||t.top}</a></li>`).join('');$('footB').innerHTML=t.help.map((h,i)=>`<li><button data-help="${i}">${h}</button></li>`).join('');
  $('giant').firstElementChild.innerHTML=[...(lang==='en'?'PRESPA':'ПРЕСПА')].map((c,i)=>`<span class="gl" style="--i:${i}">${c}</span>`).join('');
  $$('.fg').forEach(f=>f.remove());$('giant').insertAdjacentHTML('beforeend',[[1,'left:10%;bottom:66%;width:10.5%'],[2,'left:36.5%;bottom:62%;width:16%'],[3,'left:52%;bottom:93%;width:9.5%'],[4,'left:71%;bottom:92%;width:24%']].map(([n,s],i)=>`<div class="fg" style="--i:${i};${s}"><img src="img/fig-${n}.webp" alt="" loading="lazy"></div>`).join(''));
  $('bagN').textContent='';paintHero(true);buildLog();sync();watch();tickDrop();altitude();
}

/* ---- начало ---- */
const scenes=$('scenes');
const scene=h=>{const d=document.createElement('div');d.className='scene';d.style.cssText=`--a:${h.a};--b:${h.b}`;d.innerHTML=`${MARK}<img src="img/hero-${h.img}.webp" alt="" draggable="false" width="806" height="1422">`;return d};
function paintHero(first){
  const h=HERO[hi],it=ITEMS[h.id],n=it[lang];
  $('hName').setAttribute('aria-label',n);$('hName').innerHTML=[...n].map((c,i)=>`<span class="ch" aria-hidden="true"><span style="--i:${i}">${c}</span></span>`).join('');
  $('hPrice').textContent=eur(it.p);$('hSizes').setAttribute('aria-label',t.size);$('hSizes').innerHTML=sizes(it,hSize||'');
  $('hFacts').innerHTML=`${lang==='en'?h.g[0].replace('Пух','Fill')+' · '+h.g[1].replace(',','.').replace('кг','kg'):h.g.join(' · ')}<br>${t.warm}`;$('hero').setAttribute('aria-label',t.nav[0]);
  if(first||!$('swatches').children.length)$('swatches').innerHTML=HERO.map(x=>`<button class="sw" role="radio"><img src="img/thumb-${x.img}.webp" alt=""><span><b>${ITEMS[x.id][lang]}</b><span>${eur(ITEMS[x.id].p)}</span></span></button>`).join('');
  $('swatches').setAttribute('aria-label',t.colour);[...$('swatches').children].forEach((b,i)=>{b.setAttribute('aria-checked',i===hi);b.tabIndex=i===hi?0:-1});
  if(!scenes.children.length)scenes.append(scene(h));
  document.body.style.backgroundColor=`color-mix(in srgb,${h.a} 40%,${h.b})`;   // Safari боядисва лентите си с фона на страницата
}
function pick(i,x,y){
  i=(i+HERO.length)%HERO.length;if(i===hi)return;hi=i;$('hErr').textContent='';$('hAdd').parentNode.classList.remove('need');
  const r=$('hero').getBoundingClientRect(),b=$('swatches').children[i].getBoundingClientRect(),s=scene(HERO[i]);
  s.style.setProperty('--x',(x??b.x+b.width/2)-r.x+'px');s.style.setProperty('--y',(y??b.y+b.height/2)-r.y+'px');
  const go=()=>{if(HERO[hi]!==HERO[i])return;scenes.append(s);s.classList.add('in');const old=[...scenes.children].slice(0,-1);s.addEventListener('animationend',e=>{if(e.target===s){old.forEach(o=>o.remove());s.classList.remove('in')}})};
  const im=s.querySelector('img');(im.decode?im.decode():Promise.resolve()).then(go,go);paintHero();
}
addEventListener('load',()=>setTimeout(()=>HERO.forEach(h=>{new Image().src=`img/hero-${h.img}.webp`}),600));
$('swatches').onclick=e=>{const b=e.target.closest('.sw');if(b)pick([...$('swatches').children].indexOf(b))};
let hx=null,hy=0,swiped=false;
$('hero').addEventListener('pointerdown',e=>{swiped=false;hx=e.isPrimary&&!e.button?e.clientX:null;hy=e.clientY});
$('hero').addEventListener('pointerup',e=>{if(hx===null)return;const d=e.clientX-hx;if(Math.abs(d)>45&&Math.abs(d)>Math.abs(e.clientY-hy)*1.4){swiped=true;pick(hi+(d<0?1:-1),d<0?innerWidth:0,e.clientY)}hx=null});
$('hero').addEventListener('pointercancel',()=>{hx=null});
$('hero').addEventListener('click',e=>{if(swiped){e.stopPropagation();e.preventDefault();swiped=false}},true);
$('hSizes').onclick=e=>{const b=e.target.closest('.sz');if(!b)return;hSize=b.dataset.s;$$('.sz',$('hSizes')).forEach(x=>{const o=x===b;x.setAttribute('aria-checked',o);x.tabIndex=o?0:-1});$('hErr').textContent=''};
$('hAdd').onclick=()=>{if(!hSize){$('hErr').textContent=t.pick;const p=$('hAdd').parentNode;p.classList.remove('need');void p.offsetWidth;p.classList.add('need');return $('hSizes').firstElementChild.focus({preventScroll:true})}
  const im=scenes.lastElementChild.querySelector('img').getBoundingClientRect();add(HERO[hi].id,hSize,{x:im.x+im.width/2-60,y:im.y+im.height*.4,width:120,height:160})};
// стрелки в групите с избор
document.addEventListener('keydown',e=>{const b=e.target.closest?.('[role=radio]');const d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(!b||!d)return;e.preventDefault();const a=[...b.parentNode.children],n=a[(a.indexOf(b)+d+a.length)%a.length];n.focus();n.click()});

/* ---- сняг ---- */
(()=>{const c=$('snow'),x=c.getContext('2d');let W,H,f=[],on=true,raf=0,last=0;
  const size=()=>{const k=Math.min(2,devicePixelRatio||1);W=c.clientWidth;H=c.clientHeight;c.width=W*k;c.height=H*k;x.setTransform(k,0,0,k,0,0);f=Array.from({length:Math.min(110,W*H/11000|0)},()=>({x:Math.random()*W,y:Math.random()*H,z:.35+Math.random()**2*1.3,p:Math.random()*6}))};
  const draw=n=>{const dt=Math.min(.05,(n-last)/1000);last=n;x.clearRect(0,0,W,H);x.fillStyle='#fff';for(const s of f){s.y+=s.z*42*dt;s.x+=(Math.sin(n/1600+s.p)*9-16*s.z)*dt;if(s.y>H+4){s.y=-4;s.x=Math.random()*W}if(s.x<-4)s.x=W+4;x.globalAlpha=.3+.4*Math.min(1,s.z);x.beginPath();x.arc(s.x,s.y,s.z*1.55,0,7);x.fill()}raf=on&&!calm.matches?requestAnimationFrame(draw):0};
  size();addEventListener('resize',size);new IntersectionObserver(([e])=>{on=e.isIntersecting&&!calm.matches;if(on&&!raf){last=performance.now();raf=requestAnimationFrame(draw)}}).observe($('hero'))})();

/* ---- карти: избор на размер ---- */
const openCard=(c,on)=>{$$('.card.open').forEach(o=>{if(o!==c||!on){o.classList.remove('open');o.querySelector('.plus').setAttribute('aria-expanded',false)}});if(on){c.classList.add('open');c.querySelector('.plus').setAttribute('aria-expanded',true)}};
document.addEventListener('pointerover',e=>{if(e.pointerType!=='mouse')return;const p=e.target.closest?.('.card .ph');if(p)openCard(p.parentNode,true);else if(!e.target.closest?.('.card'))openCard(null,false)});
document.addEventListener('click',e=>{
  const c=e.target.closest('.card');if(!c){if(!e.target.closest('dialog'))openCard(null,false);return}
  const id=c.dataset.id,l=e.target.closest('.like'),s=e.target.closest('.sz');
  if(l){favs.has(id)?favs.delete(id):favs.add(id);store.set('fav',[...favs]);sync();return}
  if(s){const r=c.querySelector('.ph').getBoundingClientRect();openCard(null,false);return add(id,s.dataset.s,r)}
  if(e.target.closest('.ph')&&!e.target.closest('.quick')){const was=c.classList.contains('open');openCard(c,!was||fine.matches);if(e.target.closest('.plus'))c.querySelector('.sz').focus({preventScroll:true})}
});
$('grid').addEventListener('click',e=>{if(e.target.closest('[data-feat]'))toHero(1)});
$('flyAdd').onclick=()=>toHero(0);
function toHero(i){hSize=null;$('hero').scrollIntoView({behavior:calm.matches?'auto':'smooth'});setTimeout(()=>{if(i===hi)paintHero();else pick(i,innerWidth/2,innerHeight/2);$('hErr').textContent=t.pick},calm.matches?0:700)}

/* ---- торба ---- */
async function add(id,s,r){
  const l=bag.find(x=>x.id===id&&x.s===s);l?l.q=Math.min(9,l.q+1):bag.push({id,s,q:1});store.set('bag',bag);
  if(r&&!calm.matches){
    const b=$('bagBtn').getBoundingClientRect(),w=Math.min(r.width,190),h=w*1.3,f=document.createElement('img');f.className='flyer';f.src=src(ITEMS[id]);$('top').classList.remove('hide');
    f.style.cssText=`left:${r.x+r.width/2-w/2}px;top:${r.y+r.height/2-h/2}px;width:${w}px;height:${h}px`;document.body.append(f);
    const dx=b.x+b.width/2-(r.x+r.width/2),dy=Math.max(24,b.y+b.height/2)-(r.y+r.height/2);
    await f.animate([{transform:'scale(.6)',opacity:0},{transform:'translateY(-14px) scale(1) rotate(-4deg)',opacity:1,offset:.28,easing:'cubic-bezier(.5,0,.75,.4)'},{transform:`translate(${dx*.55}px,${dy*.8-30}px) scale(.55) rotate(8deg)`,offset:.72},{transform:`translate(${dx}px,${dy}px) scale(.1) rotate(18deg)`,opacity:.4}],{duration:820,easing:'ease-out'}).finished.catch(()=>{});f.remove();
    $('bagBtn').classList.add('bump');setTimeout(()=>$('bagBtn').classList.remove('bump'),500);
  }
  sync();if(!$('bagD').open)show($('bagD'));
}
const sum=()=>bag.reduce((a,l)=>a+ITEMS[l.id].p*l.q,0),ship=()=>sum()>=FREE?0:6;
const lineH=(l,i,ed)=>{const it=ITEMS[l.id];return `<li class="line"><img src="${src(it)}" alt=""><b>${it[lang]}</b><b>${eur(it.p*l.q)}</b><p>${sname(l.s)}${ed?'':` × ${l.q}`}</p><span></span>${ed?`<div class="qty"><button data-q="${i},-1" aria-label="${t.less}: ${it[lang]}">−</button><span>${l.q}</span><button data-q="${i},1" aria-label="${t.more}: ${it[lang]}">+</button></div><button class="rm" data-rm="${i}">${t.remove}</button>`:''}</li>`};
let pairOpen=null;
function sync(){
  const n=bag.reduce((a,l)=>a+l.q,0),s=sum();$('bagN').hidden=!n;$('bagN').textContent=n;$('favN').hidden=!favs.size;$('favN').textContent=favs.size;
  $('bagBtn').setAttribute('aria-label',`${t.bag} (${n})`);$$('.card').forEach(c=>c.querySelector('.like').setAttribute('aria-pressed',favs.has(c.dataset.id)));
  $('freeT').textContent=s>=FREE?t.free:t.left(eur(FREE-s));$('freeB').style.transform=`scaleX(${Math.min(1,s/FREE)})`;
  $('lines').innerHTML=bag.length?bag.map((l,i)=>lineH(l,i,1)).join(''):`<li class="nil">${t.empty}<a class="pill dark" href="#yaketa" data-x>${t.emptyB}</a></li>`;
  const pr=['shal','shapka','rakavici','zenit','boti'].filter(i=>!bag.some(l=>l.id===i)).slice(0,2);
  $('pair').innerHTML=bag.length&&pr.length?`<h3>${t.pair}</h3>`+pr.map(i=>{const it=ITEMS[i];return `<div class="pr2" data-pid="${i}"><img src="${src(it)}" alt=""><div><b>${it[lang]}</b><p>${eur(it.p)}</p></div><button class="pill dark" data-pair aria-label="${t.add}: ${it[lang]}">${t.add}</button>${pairOpen===i?`<div class="sizes">${sizes(it)}</div>`:''}</div>`}).join(''):'';
  $('dfoot').hidden=!bag.length;$('dfoot').innerHTML=`<p><span>${t.sub2}</span><b>${eur(s)}</b></p><p><span>${t.ship}</span><span>${ship()?eur(ship()):t.freeS}</span></p><button class="cta go" id="goCo"><span>${t.toPay}</span><i>${I(ARR)}</i></button>`;
}
const save=()=>{store.set('bag',bag);sync()};
$('bagD').addEventListener('click',e=>{
  const q=e.target.closest('[data-q]'),r=e.target.closest('[data-rm]'),p=e.target.closest('.pr2');
  if(q){const[i,d]=q.dataset.q.split(',').map(Number),at=q.dataset.q;bag[i].q=Math.min(9,bag[i].q+d);if(bag[i].q<1)bag.splice(i,1);save();(document.querySelector(`[data-q="${at}"]`)||$('bagT')).focus()}
  else if(r){bag.splice(+r.dataset.rm,1);save();$('bagT').focus()}
  else if(p){const id=p.dataset.pid,s=e.target.closest('.sz');if(s){pairOpen=null;add(id,s.dataset.s)}else if(e.target.closest('[data-pair]')){if(ITEMS[id].s.length===1)add(id,'one');else{pairOpen=pairOpen===id?null:id;sync()}}}
  else if(e.target.closest('#goCo'))toCheckout();
});

/* ---- прозорци ---- */
function show(d){d.classList.remove('bye');d.showModal();document.documentElement.style.overflow='hidden';d.querySelector('h2')?.focus({preventScroll:true})}
function hide(d){if(!d.open)return Promise.resolve();return new Promise(r=>{const f=()=>{clearTimeout(k);d.classList.remove('bye');d.close();r()};const k=setTimeout(f,calm.matches?0:270);d.classList.add('bye')})}
$$('dialog').forEach(d=>{
  d.addEventListener('close',()=>{if(!document.querySelector('dialog[open]'))document.documentElement.style.overflow=''});
  d.addEventListener('cancel',e=>{e.preventDefault();hide(d)});
  d.addEventListener('click',e=>{const x=e.target.closest('[data-x],nav a');if(x){if(x.hash){e.preventDefault();const h=x.hash;hide(d).then(()=>document.querySelector(h).scrollIntoView({behavior:calm.matches?'auto':'smooth'}))}else hide(d);return}
    if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)hide(d)}});
});
$('bagBtn').onclick=()=>show($('bagD'));$('menuBtn').onclick=()=>show($('menuD'));
let mode='find';
function list(){
  const q=$('find').value.trim().toLowerCase(),ids=Object.keys(ITEMS).filter(i=>mode==='fav'?favs.has(i):!q||[ITEMS[i].bg,ITEMS[i].en,...ITEMS[i].d].join(' ').toLowerCase().includes(q));
  $('listT').textContent=mode==='fav'?t.fav:t.search;$('findL').hidden=mode==='fav';
  $('list').innerHTML=ids.length?ids.map(i=>{const it=ITEMS[i];return `<div class="pr2" data-pid="${i}"><img src="${src(it)}" alt=""><div><b>${it[lang]}</b><p>${it.d[lang==='en'?1:0]}, ${eur(it.p)}</p></div><button class="pill dark" data-pair aria-label="${t.add}: ${it[lang]}">${t.add}</button>${pairOpen===i?`<div class="sizes">${sizes(it)}</div>`:''}</div>`}).join(''):`<p class="nil">${mode==='fav'?t.noFav:t.none}</p>`;
}
$('find').oninput=list;
const openList=m=>{mode=m;pairOpen=null;$('find').value='';list();show($('listD'));if(m==='find'&&fine.matches)$('find').focus()};
$('findBtn').onclick=()=>openList('find');$('favBtn').onclick=()=>openList('fav');
$('list').onclick=e=>{const p=e.target.closest('.pr2');if(!p)return;const id=p.dataset.pid,s=e.target.closest('.sz');const go=z=>{pairOpen=null;hide($('listD')).then(()=>add(id,z))};if(s)go(s.dataset.s);else if(e.target.closest('[data-pair]')){if(ITEMS[id].s.length===1)go('one');else{pairOpen=pairOpen===id?null:id;list()}}};
$('footB').onclick=e=>{const b=e.target.closest('[data-help]');if(!b)return;const h=t.helpT[b.dataset.help];$('helpT').textContent=h[0];$('helpP').textContent=h[1];show($('helpD'))};
let bi=1;const bk=n=>{bi=(n+8)%9+1;$('bookI').src=`img/book-${bi}.webp`;$('bookI').alt=`${t.nav[2]} ${bi}`;$('bookC').textContent=t.of(bi,9)};
$('bookBtn').onclick=()=>{bk(1);show($('bookD'))};$('bPrev').onclick=()=>bk(bi-1);$('bNext').onclick=()=>bk(bi+1);
$('bookD').addEventListener('keydown',e=>{if(e.key==='ArrowRight')bk(bi+1);if(e.key==='ArrowLeft')bk(bi-1)});let vx=0;$('bookI').addEventListener('pointerdown',e=>{vx=e.clientX;e.preventDefault()});$('bookI').addEventListener('pointerup',e=>{const d=e.clientX-vx;if(Math.abs(d)>40)bk(bi+(d<0?1:-1))});$('bookI').style.touchAction='pan-y';

/* ---- лентата с екипировка ---- */
const strip=$('strip');
(()=>{let px=null,s0=0,v=0,lt=0,lx=0,raf=0,moved=false;
  const stepW=()=>strip.firstElementChild.offsetWidth+16;$('gNext').onclick=()=>strip.scrollBy({left:stepW(),behavior:calm.matches?'auto':'smooth'});$('gPrev').onclick=()=>strip.scrollBy({left:-stepW(),behavior:calm.matches?'auto':'smooth'});
  strip.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button)return;cancelAnimationFrame(raf);px=lx=e.clientX;s0=strip.scrollLeft;v=0;lt=e.timeStamp;moved=false});
  addEventListener('pointermove',e=>{if(px===null)return;const d=e.clientX-px;if(!moved&&Math.abs(d)<5)return;moved=true;strip.classList.add('drag');strip.scrollLeft=s0-d;const dt=Math.max(1,e.timeStamp-lt);v=.7*v+.3*(e.clientX-lx)/dt;lx=e.clientX;lt=e.timeStamp});
  addEventListener('pointerup',e=>{if(px===null)return;px=null;if(!moved)return;if(e.timeStamp-lt>80)v=0;let n0=performance.now();const f=n=>{const dt=Math.min(40,n-n0);n0=n;strip.scrollLeft-=v*dt;v*=Math.exp(-dt/320);if(Math.abs(v)>.02)raf=requestAnimationFrame(f);else strip.classList.remove('drag')};raf=requestAnimationFrame(f)});
  strip.addEventListener('click',e=>{if(moved){e.stopPropagation();e.preventDefault();moved=false}},true);
  const cur=$('cur');strip.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;cur.style.translate=`${e.clientX}px ${e.clientY}px`;cur.classList.toggle('on',!e.target.closest('button,.quick')&&!strip.querySelector('.open')||strip.classList.contains('drag'))});strip.addEventListener('pointerleave',()=>cur.classList.remove('on'));
})();

/* ---- дневник: едно изкачване, пуска се само; знаменцата се докосват ---- */
let climbed=false,sel=5;
const P=LOG.map(l=>[l.x*1880,l.y*910]),r0=document.querySelector('.r0'),r1=document.querySelector('.r1');
const D='M'+P.map((p,i)=>{if(!i)return p.join(' ');const q=P[i-1],m=[(p[0]+q[0])/2+(i%2?-9:9),(p[1]+q[1])/2+(i%2?-7:8)];return `L${m.join(' ')}L${p.join(' ')}`}).join('');
r0.setAttribute('d',D);r1.setAttribute('d',D);
function buildLog(){$('flags').innerHTML=LOG.map((l,i)=>`<button class="flag${climbed?'':' off'}" style="left:${l.x*100}%;top:${l.y*100}%" aria-pressed="${i===sel}" aria-label="${l.m} м, ${l[lang][1]}"><span>${l.m} м</span></button>`).join('');note(sel);setRoute(climbed?1:0)}
function note(i){sel=i;const l=LOG[i];$$('.flag').forEach((f,n)=>f.setAttribute('aria-pressed',n===i));const n=$('note');n.classList.remove('sw2');void n.offsetWidth;n.classList.add('sw2');
  n.innerHTML=`<div class="st" role="img" aria-label="${t.stars(l.r)}">${[1,2,3,4,5].map(k=>`<svg class="star ${k>l.r?'off':''}" viewBox="0 0 24 24"><path d="${STAR}"/></svg>`).join('')}<span>${l.m} м</span></div><q>${l[lang][0]}</q><b>${l[lang][1]}</b>`}
let LEN=0;function setRoute(k){LEN=LEN||r1.getTotalLength();r1.style.strokeDasharray=LEN;r1.style.strokeDashoffset=LEN*(1-k);const p=r1.getPointAtLength(LEN*k);$('walker').style.left=p.x/18.8+'%';$('walker').style.top=p.y/9.1+'%';return p}
function climb(){if(climbed)return;climbed=true;if(calm.matches){$$('.flag').forEach(f=>f.classList.remove('off'));return setRoute(1)}
  const T=3600;let t0=0,last=-1;const f=n=>{t0||=n;const u=Math.min(1,(n-t0)/T),k=u<.5?2*u*u:1-(2-2*u)**2/2,p=setRoute(k);LOG.forEach((l,i)=>{if(i>last&&p.x>=l.x*1880-3){last=i;$('flags').children[i].classList.remove('off');if(!(i%2)||i===5)note(i);else $$('.flag').forEach((g,n)=>g.setAttribute('aria-pressed',n===i))}});if(u<1)requestAnimationFrame(f);else{$$('.flag').forEach(g=>g.classList.remove('off'));note(5)}};requestAnimationFrame(f)}
$('flags').onclick=e=>{const b=e.target.closest('.flag');if(b)note([...$('flags').children].indexOf(b))};

/* ---- брояч и писма ---- */
function tickDrop(){let s=Math.max(0,(DROP-Date.now())/1000|0);if(!s){$('dropP').textContent=t.dropOut;$('count').hidden=true;return}
  const v=[s/86400|0,(s/3600|0)%24,(s/60|0)%60,s%60];[...$('count').children].forEach((d,i)=>{const x=String(v[i]).padStart(2,'0');if(d.firstChild.textContent!==x)d.firstChild.textContent=x})}
setInterval(()=>{if(!document.hidden)tickDrop()},1000);
$$('form.mail').forEach(f=>f.onsubmit=e=>{e.preventDefault();const i=f.querySelector('input'),ok=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(i.value.trim());i.setAttribute('aria-invalid',!ok);f.querySelector('.msg').textContent=ok?t.okMail:t.badMail;if(ok)i.value='';else i.focus()});

/* ---- поява: едно влизане в кадър пуска цялото движение ---- */
let io;
function watch(){
  io?.disconnect();io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const x=e.target;io.unobserve(x);x.classList.remove('wait');seen.add(key(x));$$('[data-n]',x).forEach(count);if(x.id==='mount')climb()}),{rootMargin:'0px 0px -8% 0px',threshold:.1});
  $$('.rise,[data-w],#tech,#peakT,#not,#fly,#giant,#mount').forEach(x=>{if(!seen.has(key(x)))x.classList.add('wait');io.observe(x)});
}
const seen=new Set(),key=x=>x.id||x.dataset.t||(x.closest('[data-id]')?.dataset.id??'s'+[...x.parentNode.children].indexOf(x));
function count(el){const n=+el.dataset.n;if(calm.matches)return;const f0=performance.now(),fmt=v=>v<0?'−'+-v:v;const f=q=>{const k=Math.min(1,(q-f0)/1500),e=1-(1-k)**4;el.textContent=fmt(Math.round(n*e));if(k<1)requestAnimationFrame(f)};el.textContent='0';requestAnimationFrame(f)}

/* ---- скрол: метри, паралакс, лента ---- */
let ly=scrollY,queued=false;
const prog=(el,a,b)=>{const r=el.getBoundingClientRect(),h=innerHeight;return Math.max(0,Math.min(1,(h*a-r.top)/(h*(a-b))))};
function altitude(){
  const max=document.documentElement.scrollHeight-innerHeight,k=Math.max(0,Math.min(1,scrollY/Math.max(1,max))),m=Math.round(1350+1575*k),c=[...CAMPS].reverse().find(x=>m>=x[0]);
  $('altC').textContent=c[lang==='en'?2:1];$('altM').textContent=m+' м';if(lang==='en')$('altM').textContent=m+' m';$('altT').textContent='−'+Math.round(4+18*k)+'°';
}
let still;
function onScroll(e){queued=false;const y=scrollY,h=innerHeight;
  clearTimeout(still);if(!fine.matches||innerWidth<821)still=setTimeout(()=>$('alt').classList.add('off'),900);   // на телефон метрите се виждат само докато се скролва
  $('top').classList.toggle('solid',y>h*.7);if(Math.abs(y-ly)>6){$('top').classList.toggle('hide',y>ly&&y>h*.6);ly=y}
  $('alt').classList.toggle('off',y<h*.5||$('foot').getBoundingClientRect().top<h*.9);altitude();
  if(calm.matches)return;
  $('peak').style.setProperty('--p',(1-prog($('peak'),.9,-.1)).toFixed(4));$('cols').style.setProperty('--p',prog($('snimki'),1,-1).toFixed(4));
}
addEventListener('scroll',()=>{if(!queued){queued=true;requestAnimationFrame(onScroll)}},{passive:true});addEventListener('resize',onScroll);
$('fly').addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||calm.matches)return;const i=$('flyjk').firstElementChild,r=$('flyjk').getBoundingClientRect();i.style.translate=`${(e.clientX-r.x-r.width/2)*.025}px ${(e.clientY-r.y-r.height/2)*.025}px`});

/* ---- поръчка ---- */
const co=$('checkout'),shop=[$('top'),$('main'),$('foot'),$('alt')];
async function curtain(fn){const c=$('curtain');if(calm.matches)return fn();c.style.visibility='visible';await c.animate([{transform:'translateY(101%)'},{transform:'none'}],{duration:520,easing:'cubic-bezier(.76,0,.24,1)',fill:'forwards'}).finished;await fn();await wait(260);await c.animate([{transform:'none'},{transform:'translateY(-101%)'}],{duration:560,easing:'cubic-bezier(.76,0,.24,1)',fill:'forwards'}).finished;c.style.visibility=''}
let backY=0;
const jump=y=>scrollTo({top:y,behavior:'instant'});
function toCheckout(){curtain(()=>{$('bagD').close();backY=scrollY;history.pushState({co:1},'','#porachka');viewCo(true)})}
function viewCo(on){shop.forEach(e=>e.hidden=on);$('alt').style.display=on?'none':'';co.hidden=!on;if(on){paintCo();jump(0);co.querySelector('h2').focus({preventScroll:true})}else{jump(backY);onScroll()}}
function paintCo(){
  const f=(n,l,ty,ac,w)=>`<label class="fld ${w?'w':''}">${l}<input name="${n}" type="${ty}" autocomplete="${ac}" aria-describedby="e-${n}"><em id="e-${n}" role="alert"></em></label>`;
  co.innerHTML=`<div class="wrap"><div class="cotop"><button class="back" data-back>${I('M19 12H5m6-6-6 6 6 6')}${t.back}</button>${MARK}</div><h2 tabindex="-1">${t.coT}</h2>${bag.length?`<form class="cog" novalidate><div><fieldset><legend>${t.c1}</legend>${f('name',t.name,'text','name')}${f('phone',t.phone,'tel','tel')}${f('email',t.mail,'email','email',1)}</fieldset><fieldset><legend>${t.c2}</legend>${f('city',t.city,'text','address-level2')}${f('addr',t.addr,'text','street-address')}</fieldset><fieldset><legend>${t.c3}</legend>${t.pay.map((p,i)=>`<label class="payo"><input type="radio" name="pay" ${i?'':'checked'}><span><b>${p[0]}</b><span>${p[1]}</span></span></label>`).join('')}</fieldset><p>${t.demoPay}</p><button class="cta" style="margin-top:1rem"><span>${t.place}</span><span class="pr">${eur(sum()+ship())}</span><i>${I(ARR)}</i></button></div><aside class="sum"><h3>${t.yours}</h3><ul>${bag.map((l,i)=>lineH(l,i,0)).join('')}</ul><p class="tot"><span>${t.ship}</span><span>${ship()?eur(ship()):t.freeS}</span></p><p class="tot big"><span>${t.total}</span><span>${eur(sum()+ship())}</span></p></aside></form>`:`<p class="nil">${t.empty}</p>`}</div>`;
}
co.addEventListener('click',e=>{if(e.target.closest('[data-back]'))history.state?.co?history.back():curtain(()=>{history.replaceState(null,'',location.pathname+location.search);viewCo(false)})});
addEventListener('popstate',()=>{const on=location.hash==='#porachka';if(on===!co.hidden)return;curtain(()=>viewCo(on))});
const bad=i=>{const v=i.value.trim();return !v?t.req:i.name==='phone'&&v.replace(/\D/g,'').length<8?t.badPhone:i.name==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)?t.badMail:''};
const mark=i=>{const b=bad(i);i.setAttribute('aria-invalid',!!b);i.nextElementSibling.textContent=b;return b};
co.addEventListener('input',e=>{if(e.target.getAttribute('aria-invalid')==='true')mark(e.target)});
co.addEventListener('submit',e=>{e.preventDefault();const w=$$('.fld input',co).filter(mark);if(w.length)return w[0].focus();
  curtain(()=>{bag=[];save();co.innerHTML=`<div class="wrap done">${MARK}<h2 tabindex="-1">${t.thanks}</h2><p>${t.thanksP}</p><button class="pill" data-back>${t.again}</button></div>`;co.querySelector('.mark').style.width='7.2rem';jump(0);co.querySelector('h2').focus({preventScroll:true})})});

/* Safari на iPhone понякога не праща click за докосване веднага след плъзгане: изпълняваме го сами */
let press=null,ours=0;
document.addEventListener('pointerdown',e=>{press=e.pointerType==='touch'&&e.isPrimary?{el:e.target.closest('button,a,.card .ph'),x:e.clientX,y:e.clientY,s:scrollY,id:e.pointerId}:null},true);
document.addEventListener('pointercancel',()=>{press=null},true);
document.addEventListener('pointerup',e=>{const p=press;if(!p||!p.el||p.id!==e.pointerId||Math.hypot(e.clientX-p.x,e.clientY-p.y)>9||Math.abs(scrollY-p.s)>4)return press=null;setTimeout(()=>{if(press!==p)return;press=null;if(p.el.isConnected){p.el.click();ours=performance.now()}},120)},true);
document.addEventListener('click',e=>{if(!e.isTrusted)return;press=null;if(performance.now()-ours<700&&e.pointerType!=='mouse'){e.stopPropagation();e.preventDefault()}},true);

$('menuL').addEventListener('click',e=>{if(e.target.closest('button'))hide($('menuD')).then(()=>$('lang').click())});
$('lang').onclick=()=>{lang=lang==='bg'?'en':'bg';store.set('lang',lang);render();onScroll()};
render();onScroll();if(location.hash==='#porachka')viewCo(true);

/* ---- зареждане: изкачване до върха, после екранът се разрязва ---- */
(async()=>{const L=$('load');if(calm.matches||location.hash||sessionStorageGet()){return L.remove()}
  const t0=performance.now(),T=1300;const f=n=>{const k=Math.max(0,Math.min(1,(n-t0)/T)),e=1-(1-k)**2.6,m=Math.round(1350+1575*e);$('loadM').textContent=m;$('loadC').textContent=[...CAMPS].reverse().find(c=>m>=c[0])[lang==='en'?2:1];if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f);
  await wait(T+120);await Promise.race([document.fonts?.ready,wait(1200)]);L.classList.add('open');$('hName').innerHTML=$('hName').innerHTML;await wait(1000);L.remove()})();
function sessionStorageGet(){try{const s=sessionStorage.getItem('prespa-in');sessionStorage.setItem('prespa-in',1);return s}catch{return null}}
})();
