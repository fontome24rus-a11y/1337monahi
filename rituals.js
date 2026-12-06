/* Пантеон — вымышленные божества ордена. Меняйте имена, предания и эмблемы здесь. */
(()=>{'use strict';
const q=s=>document.querySelector(s), qa=s=>[...document.querySelectorAll(s)];
const gods=[
  {
    "id": "gosling",
    "name": "Райан Гослинг",
    "domain": "Мир · самообладание",
    "group": "peace",
    "color": "#e4cba3",
    "caption": "Святой Безмолвия",
    "lore": "В преданиях ордена Святой Безмолвия хранит тех, кто идёт своим путём, не требуя признания. Белые лилии в его руках — знак мира и достоинства. Ему посвящают обет спокойствия перед лицом невзгод.",
    "vow": "Сохраняй достоинство даже тогда, когда никто не видит."
  },
  {
    "id": "durden",
    "name": "Тайлер Дёрден",
    "domain": "Война · свобода",
    "group": "war",
    "color": "#e69a85",
    "caption": "Святой Непокорности",
    "lore": "Святой Непокорности напоминает монахам, что не всякая цепь сделана из железа. В предании ордена его образ воплощает борьбу со страхом, зависимостью от вещей и слепым подчинением. Его почитают за свободу духа, а не за разрушение ради разрушения.",
    "vow": "Не позволяй страху решать, кем тебе быть."
  },
  {
    "id": "dafoe",
    "name": "Уиллем Дефо",
    "domain": "Равновесие · мудрость",
    "group": "balance",
    "color": "#d9bb8a",
    "caption": "Святой Откровения",
    "lore": "Святой Откровения в летописи ордена — хранитель сомнения и прозрения. Его поднятая рука означает благословение странника, а свет нимба — поиск истины даже во мраке. К нему обращаются перед трудным выбором.",
    "vow": "Смотри в лицо истине, даже если она тебе не по нраву."
  }
];
const storage={get(k,fallback){try{const v=localStorage.getItem('lotus.v2.'+k);return v===null?fallback:JSON.parse(v)}catch{return fallback}},set(k,v){try{localStorage.setItem('lotus.v2.'+k,JSON.stringify(v));return true}catch{return false}}};
let offerings=storage.get('offerings',{});if(!offerings||typeof offerings!=='object'||Array.isArray(offerings))offerings={};
const grid=q('#deity-grid'), detail=q('#deity-dialog');let selected=null,filter='all';
function render(){grid.replaceChildren();const visible=gods.filter(g=>filter==='all'||g.group===filter);visible.forEach((g,i)=>{const b=document.createElement('button');b.type='button';b.className='deity-card';b.style.setProperty('--god-color',g.color);b.style.setProperty('--card-delay',`${i*55}ms`);const img=document.createElement('img');img.src=`assets/god-${g.id}.webp`;img.alt='';img.loading='lazy';img.decoding='async';img.className='deity-emblem';const domain=document.createElement('span');domain.className='god-domain';domain.textContent=g.domain;const title=document.createElement('strong');title.textContent=g.name;const caption=document.createElement('span');caption.className='god-caption';caption.textContent=g.caption;const more=document.createElement('span');more.className='god-more';more.textContent='Открыть предание ↗';b.append(img,domain,title,caption,more);b.addEventListener('click',()=>openGod(g));grid.append(b)});q('#deity-count').textContent=`${visible.length} / ${gods.length} святилищ`;}
function count(){const n=Number(offerings[selected.id]);return Number.isSafeInteger(n)&&n>=0?n:0}
function openGod(g){selected=g;q('#deity-emblem').alt=`${g.name} в образе святого`;q('#deity-emblem').src=`assets/god-${g.id}.webp`;q('#deity-domain').textContent=g.domain;q('#deity-title').textContent=g.name;q('#deity-epithet').textContent=g.caption;const p=document.createElement('p');p.textContent=g.lore;q('#deity-lore').replaceChildren(p);q('#deity-vow').textContent=g.vow;q('#offering-count').textContent=`Твои подношения: ${count()}`;q('#offering-status').textContent='';detail.showModal();}
qa('[data-filter]').forEach(b=>b.addEventListener('click',()=>{filter=b.dataset.filter;qa('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));render()}));
q('#offer-button').addEventListener('click',()=>{if(!selected)return;offerings[selected.id]=count()+1;const saved=storage.set('offerings',offerings);q('#offering-count').textContent=`Твои подношения: ${count()}`;q('#offering-status').textContent=saved?'Лотос оставлен в святилище.':'Лотос оставлен до закрытия страницы.';const b=q('#offer-button');b.classList.remove('offered');void b.offsetWidth;b.classList.add('offered')});detail.addEventListener('click',e=>{if(e.target===detail)detail.close()});render();
const fortunes=['Тот, кто спешит к вершине, забывает смотреть под ноги.','Вода не спорит с камнем, но находит дорогу.','Не всякое молчание — слабость.','Слово, данное брату, тяжелее меча.','Прежде чем изменить мир, приведи в порядок собственные мысли.','Сильный не тот, кто никогда не падает, а тот, кто умеет подняться.','Не ищи врага там, где достаточно разговора.','Терпение — это действие, которое не требует шума.','Обитель начинается с уважения к тому, кто стоит рядом.','В ясный день готовься к дождю, в ненастье помни о солнце.'];
const today=()=>{const d=new Date();return `${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`};
function showFortune(f,animate){q('#fortune-text').textContent=fortunes[f.index];q('#fortune-button').textContent='Свиток открыт · до завтра';q('#fortune-button').disabled=true;if(animate){q('#fortune-text').classList.remove('drawn');void q('#fortune-text').offsetWidth;q('#fortune-text').classList.add('drawn')}}
function syncFortune(){const f=storage.get('fortune',null);if(f&&f.date===today()&&Number.isInteger(f.index)&&fortunes[f.index])showFortune(f,false);else{q('#fortune-text').textContent='Запечатанный свиток ждёт своего часа.';q('#fortune-button').textContent='Вытянуть свиток →';q('#fortune-button').disabled=false}}
syncFortune();q('#fortune-button').addEventListener('click',()=>{const f={date:today(),index:Math.floor(Math.random()*fortunes.length)};storage.set('fortune',f);showFortune(f,true)});
const altar=q('#altar');let bellTimer,audio;const bell=q('#bell-button');bell.addEventListener('click',async()=>{altar.classList.remove('ringing');void altar.offsetWidth;altar.classList.add('ringing');clearTimeout(bellTimer);bellTimer=setTimeout(()=>altar.classList.remove('ringing'),2300);q('#ritual-status').textContent='Колокол прозвучал.';try{const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)throw Error('audio');audio??=new Audio();await audio.resume();const now=audio.currentTime;[196,293.7,411.6,579,761].forEach((freq,i)=>{const osc=audio.createOscillator(),gain=audio.createGain();osc.type='sine';osc.frequency.value=freq;gain.gain.setValueAtTime(.0001,now);gain.gain.exponentialRampToValueAtTime(.12/(i+1),now+.016);gain.gain.exponentialRampToValueAtTime(.0001,now+3.1-i*.32);osc.connect(gain);gain.connect(audio.destination);osc.start(now);osc.stop(now+3.2)})}catch{q('#ritual-status').textContent='Колокол прозвучал без звука (аудио недоступно).'}});
q('#incense-button').addEventListener('click',()=>{const on=altar.classList.toggle('incense-on');q('#incense-button').setAttribute('aria-pressed',String(on));q('#incense-button').innerHTML=on?'Погасить благовоние <span>♨</span>':'Зажечь благовоние <span>♨</span>';q('#ritual-status').textContent=on?'Благовоние зажжено.':'Благовоние погашено.'});
const root=document.documentElement, hero=q('.hero'), art=q('.hero-art'), canvas=q('#petals'), ctx=canvas.getContext('2d');const reduced=matchMedia('(prefers-reduced-motion: reduce)');let motion=storage.get('motion',!reduced.matches)!==false&&!reduced.matches,night=storage.get('night',false)===true,frame=0,visible=true,w=0,h=0,particles=[],last=0;
function applyNight(){root.classList.toggle('night',night);const b=q('#scene-toggle');b.setAttribute('aria-pressed',String(night));b.setAttribute('aria-label',night?'Включить день':'Включить ночь');b.innerHTML=night?'<span>☀</span> <b>День</b>':'<span>☾</span> <b>Ночь</b>'}q('#scene-toggle').addEventListener('click',()=>{night=!night;storage.set('night',night);applyNight()});applyNight();
function resetPetal(initial){return{x:Math.random()*w,y:initial?Math.random()*h:-20,r:2+Math.random()*4,s:15+Math.random()*28,drift:8+Math.random()*18,angle:Math.random()*Math.PI*2,spin:(Math.random()-.5)*1.5,phase:Math.random()*6.28}}
function resize(){const rect=hero.getBoundingClientRect();w=rect.width;h=rect.height;const dpr=Math.min(devicePixelRatio||1,2);canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);if(ctx)ctx.setTransform(dpr,0,0,dpr,0,0);particles=Array.from({length:w<600?26:50},()=>resetPetal(true))}
function tick(t){frame=0;if(!motion||!visible||document.hidden||!ctx)return;const dt=Math.min(.04,(t-(last||t))/1000);last=t;ctx.clearRect(0,0,w,h);for(let i=0;i<particles.length;i++){const p=particles[i];p.y+=p.s*dt;p.x+=(p.drift+Math.sin(t*.001+p.phase)*16)*dt;p.angle+=p.spin*dt;if(p.y>h+20||p.x>w+15)particles[i]=resetPetal(false);ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.angle);ctx.fillStyle=night?'rgba(181,199,223,.52)':'rgba(226,165,146,.65)';ctx.beginPath();ctx.moveTo(0,-p.r*1.6);ctx.bezierCurveTo(p.r*1.7,-p.r,p.r*1.2,p.r,0,p.r*1.6);ctx.bezierCurveTo(-p.r*1.2,p.r,-p.r*1.7,-p.r,0,-p.r*1.6);ctx.fill();ctx.restore()}frame=requestAnimationFrame(tick)}
function start(){if(motion&&visible&&!document.hidden&&!frame&&ctx){last=0;frame=requestAnimationFrame(tick)}}function stop(){if(frame)cancelAnimationFrame(frame);frame=0;if(ctx)ctx.clearRect(0,0,w,h)}
function applyMotion(){root.classList.toggle('motion-off',!motion);const b=q('#motion-toggle');b.setAttribute('aria-pressed',String(!motion));b.setAttribute('aria-label',motion?'Остановить эффекты':'Включить эффекты');b.innerHTML=motion?'<span>Ⅱ</span> <b>Эффекты</b>':'<span>▷</span> <b>Эффекты</b>';if(motion)start();else{stop();art.style.transform=''}}q('#motion-toggle').addEventListener('click',()=>{motion=!motion;storage.set('motion',motion);applyMotion()});reduced.addEventListener?.('change',e=>{if(e.matches){motion=false;applyMotion()}});resize();window.addEventListener('resize',resize,{passive:true});applyMotion();document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();else{start();syncFortune()}});
if('IntersectionObserver'in window){new IntersectionObserver(es=>{visible=es[0].isIntersecting;if(visible)start();else stop()}).observe(hero);const reveal=qa('.section-heading,.scroll-card,.path-visual,.path-text,.shrine-bar,.ritual-copy,.altar,.chronicle-row,.join-inner');const observer=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in-view');observer.unobserve(e.target)}}),{threshold:.12});reveal.forEach((el,i)=>{el.classList.add('reveal');el.style.setProperty('--delay',`${i%3*65}ms`);observer.observe(el)});root.classList.add('reveal-ready')}
hero.addEventListener('pointermove',e=>{if(!motion||e.pointerType!=='mouse')return;const r=hero.getBoundingClientRect();art.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.012}px,${(e.clientY-r.top-r.height/2)*.012}px) scale(1.055)`});hero.addEventListener('pointerleave',()=>art.style.transform='');
let pending=false;function progress(){const range=document.documentElement.scrollHeight-innerHeight;const p=range>0?Math.min(100,Math.max(0,scrollY/range*100)):0;q('.reading-line').style.width=p+'%';q('#back-top').classList.toggle('visible',scrollY>innerHeight*.8);pending=false}addEventListener('scroll',()=>{if(!pending){pending=true;requestAnimationFrame(progress)}},{passive:true});addEventListener('resize',progress);progress();q('#back-top').addEventListener('click',()=>window.scrollTo({top:0,behavior:motion?'smooth':'instant'}));
})();
