const SHOW_PREVIEW=true; // set to false to hide the preview boxes
const $=s=>document.querySelector(s);
const el=(tag,props={},...kids)=>{const e=Object.assign(document.createElement(tag),props);e.append(...kids);return e};
const isVid=(src,type='')=>type.startsWith('video')||/\.(mp4|webm|mov|m4v)$/i.test(src);
const hover=matchMedia('(hover:hover)').matches;

const iconMuted='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5Z"/><path d="m16 9 5 6M21 9l-5 6"/></svg>';
const iconSound='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5Z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.8 5.5a9 9 0 0 1 0 13"/></svg>';
function media(item,type){
 const card=el('div',{className:'card'});
 if(isVid(item.src,type)){
  const v=el('video',{src:item.src,muted:true,loop:true,playsInline:true,preload:'metadata',tabIndex:0});
  const play=()=>{document.querySelectorAll('video').forEach(o=>o!==v&&o.pause());v.play().catch(()=>{})};
  /* the frame takes the video's own ratio, so nothing is cropped */
  v.onloadedmetadata=()=>{v.style.aspectRatio=v.videoWidth+'/'+v.videoHeight};
  if(hover){v.onmouseenter=play;v.onmouseleave=()=>v.pause()}
  v.classList.add('view');v.onclick=()=>open(v);v.onkeydown=e=>{if(e.key==='Enter')open(v)};
  v.onfocus=play;v.onblur=()=>v.pause();
  if(!hover)v.onfocus=v.onblur=null;
  const s=el('button',{className:'snd',type:'button'});
  const syncSnd=()=>{s.innerHTML=v.muted?iconMuted:iconSound;s.setAttribute('aria-label',v.muted?'Turn sound on':'Turn sound off');s.title=v.muted?'Sound off — click to unmute':'Sound on — click to mute'};
  syncSnd();
  s.onclick=e=>{e.stopPropagation();v.muted=!v.muted;syncSnd();if(!v.muted)play()};
  new IntersectionObserver(([e])=>e.isIntersecting||v.pause()).observe(v);
  card.append(v,s);
 }else{
  const b=el('button',{className:'zoom'},el('img',{src:item.src,alt:item.name,loading:'lazy'}));
  b.classList.add('view');b.onclick=()=>open(b);
  card.append(b);
 }
 card.append(el('div',{className:'name',textContent:item.name}));
 return card;
}

SECTIONS.forEach(([id,title,text,items])=>{
 const grid=el('div',{className:'grid'});
 items.forEach(i=>grid.append(media(i)));
 if(!items.length&&SHOW_PREVIEW){
  const input=el('input',{type:'file',accept:'image/*,video/*'});
  const tile=el('div',{className:'card empty'},el('strong',{textContent:'New work coming soon'}),el('label',{},'Preview a file here',input),el('small',{textContent:'Only you see it, until the page reloads.'}));
  input.onchange=()=>{const f=input.files[0];if(f)grid.insertBefore(media({src:URL.createObjectURL(f),name:f.name},f.type),tile)};
  grid.append(tile);
 }
 $('#work').append(el('section',{id},el('div',{className:'wrap rv'},el('h2',{textContent:title}),el('p',{className:'sub',textContent:text}),grid)));
 $('#menu').append(el('a',{href:'#'+id,textContent:title}));
});
$('#menu').prepend(el('a',{href:'#about',textContent:'About'}));

let shots=[],n=0;
const big=$('#big'),bigv=$('#bigv');
const stop=()=>{bigv.pause();bigv.removeAttribute('src');bigv.load()};
const show=i=>{
 n=(i+shots.length)%shots.length;stop();
 const item=shots[n],vid=item.tagName==='VIDEO';
 big.hidden=vid;bigv.hidden=!vid;
 if(vid){bigv.src=item.src;bigv.muted=false;bigv.play().catch(()=>{bigv.muted=true;bigv.play().catch(()=>{})})}
 else{const im=item.querySelector('img');big.src=im.src;big.alt=im.alt}
};
function open(item){
 document.querySelectorAll('.card video').forEach(v=>v.pause());
 shots=[...item.closest('.grid').querySelectorAll('.view')];$('#box').showModal();show(shots.indexOf(item));
}
$('#box').onclose=stop;
$('#box').onclick=e=>{const g=e.target.dataset.go;if(g==='0'||e.target===$('#box'))$('#box').close();else if(g)show(n+ +g)};
$('#box').onkeydown=e=>{if(e.key==='ArrowRight'){e.preventDefault();show(n+1)}if(e.key==='ArrowLeft'){e.preventDefault();show(n-1)}};

document.documentElement.classList.add('js');
const seen=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('in')),{rootMargin:'0px 0px -60px'});
document.querySelectorAll('.rv').forEach(e=>seen.observe(e));
addEventListener('scroll',()=>{
 $('#bar').style.width=scrollY/(document.body.scrollHeight-innerHeight)*100+'%';
 let cur='';document.querySelectorAll('section').forEach(s=>{if(s.getBoundingClientRect().top<innerHeight/3)cur=s.id});
 document.querySelectorAll('nav a').forEach(a=>{const on=a.hash==='#'+cur;if(on&&!a.classList.contains('on'))$('#menu').scrollTo({left:a.offsetLeft-80,behavior:'smooth'});a.classList.toggle('on',on)});
},{passive:true});
const root=document.documentElement,mq=matchMedia('(prefers-color-scheme:dark)');
const dark=()=>root.dataset.theme?root.dataset.theme==='dark':mq.matches;
const label=()=>{$('#mode').classList.toggle('dark',dark());$('#mode').setAttribute('aria-label',dark()?'Switch to light mode':'Switch to dark mode')};
try{const t=localStorage.getItem('theme');if(t)root.dataset.theme=t}catch(e){}
label();mq.addEventListener('change',label);
$('#mode').onclick=()=>{const t=dark()?'light':'dark';const go=()=>{root.dataset.theme=t;label()};
 document.startViewTransition?document.startViewTransition(go):go();
 try{localStorage.setItem('theme',t)}catch(e){}};
const cv=$('#scene'),g=cv.getContext('2d'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
let W,H,tx=.5,ty=.5,x=.5,y=.5;
const size=()=>{const r=devicePixelRatio||1;W=innerWidth;H=innerHeight;cv.width=W*r;cv.height=H*r;g.setTransform(r,0,0,r,0,0);if(still)draw(0)};
const aim=e=>{tx=e.clientX/W;ty=e.clientY/H};
addEventListener('pointermove',aim);addEventListener('pointerdown',aim);
function draw(t){
 x+=(tx-x)*.06;y+=(ty-y)*.06;t/=1000;
 const fade=Math.max(.3,1-scrollY/H),red=getComputedStyle(root).getPropertyValue('--red').trim();
 g.clearRect(0,0,W,H);g.strokeStyle=g.fillStyle=red;g.lineWidth=1;
 for(let i=0;i<14;i++){
  const d=i/13,base=H*(.08+d*.84),w=Math.sin(t*.5+i*.45)*50;
  g.globalAlpha=fade*(.12+.3*Math.sin(d*Math.PI));
  g.beginPath();g.moveTo(-50,base+w);
  g.bezierCurveTo(W*x*.8,base+(y-.5)*H*1.1+w*2,W*(.2+x*.8),H-base+(y-.5)*H*.6-w*2,W+50,H*y+(d-.5)*H*.7-w);
  g.stroke();
 }
 for(let i=0;i<34;i++){
  const d=.3+(i%5)/6,px=(i*.618%1)*W+(x-.5)*W*.35*d,py=(i*.377%1)*H+(y-.5)*H*.35*d+Math.sin(t+i)*9,s=4+d*9;
  g.globalAlpha=fade*.55*d;g.save();g.translate(px,py);g.rotate(t*.2+i+x*3);g.beginPath();
  if(i%3===0)g.arc(0,0,s/2,0,7);else if(i%3===1)g.rect(-s/2,-s/2,s,s);else{g.moveTo(-s*2,0);g.lineTo(s*2,0);g.rect(-s*2-3,-3,6,6);g.rect(s*2-3,-3,6,6)}
  g.stroke();g.restore();
 }
 if(!still)requestAnimationFrame(draw);
}
addEventListener('resize',size);size();if(!still)requestAnimationFrame(draw);

const bk=$('.book');
if(typeof ABOUT_PAGES!=='undefined'&&ABOUT_PAGES.length){
 bk.innerHTML='';
 ABOUT_PAGES.forEach((pg,idx)=>{
  const a=el('article',{});
  if(pg.title)a.append(el('h2',{textContent:pg.title}));
  (pg.text||[]).forEach(t=>a.append(el('p',{textContent:t})));
  if(pg.images&&pg.images.length){
   a.classList.add('has-img');
   const box=el('div',{className:'pg-imgs'});
   pg.images.forEach(src=>box.append(el('img',{src,alt:pg.title||'',loading:'lazy'})));
   a.append(box);
  }
  a.append(el('span',{className:'pg-num',textContent:String(idx+1).padStart(2,'0')}));
  bk.append(a);
 });
}
let bookSoundOn=true,audioCtx=null;
const bookSndBtn=$('#bookSnd');
const syncBookSnd=()=>{
 if(!bookSndBtn)return;
 bookSndBtn.innerHTML=bookSoundOn?iconSound:iconMuted;
 bookSndBtn.setAttribute('aria-label',bookSoundOn?'Mute page turn sound':'Unmute page turn sound');
 bookSndBtn.title=bookSoundOn?'Page turn sound on':'Page turn sound off';
};
syncBookSnd();
if(bookSndBtn)bookSndBtn.onclick=()=>{bookSoundOn=!bookSoundOn;syncBookSnd()};
function playPageFlip(){
 if(!bookSoundOn)return;
 try{
  const AC=window.AudioContext||window.webkitAudioContext;
  if(!AC)return;
  if(!audioCtx)audioCtx=new AC();
  if(audioCtx.state==='suspended')audioCtx.resume();
  const dur=0.42,sr=audioCtx.sampleRate,len=Math.floor(sr*dur);
  const buf=audioCtx.createBuffer(1,len,sr),data=buf.getChannelData(0);
  let last=0;
  for(let i=0;i<len;i++){
   const white=Math.random()*2-1;
   last=(last+0.08*white)/1.08;
   data[i]=white*0.55+last*0.9;
  }
  const src=audioCtx.createBufferSource();src.buffer=buf;
  const filter=audioCtx.createBiquadFilter();filter.type='bandpass';filter.Q.value=1.1;
  const now=audioCtx.currentTime;
  filter.frequency.setValueAtTime(1100,now);
  filter.frequency.exponentialRampToValueAtTime(2800,now+0.16);
  filter.frequency.exponentialRampToValueAtTime(900,now+dur);
  const gain=audioCtx.createGain();
  gain.gain.setValueAtTime(0.0001,now);
  gain.gain.linearRampToValueAtTime(0.14,now+0.06);
  gain.gain.exponentialRampToValueAtTime(0.07,now+0.22);
  gain.gain.exponentialRampToValueAtTime(0.0001,now+dur);
  src.connect(filter);filter.connect(gain);gain.connect(audioCtx.destination);
  src.start(now);src.stop(now+dur);
 }catch(e){}
}
const leaves=[...document.querySelectorAll('.book article')],wide=matchMedia('(min-width:800px)');
let page=0,busy=false;
const put=(l,r)=>leaves.forEach((a,i)=>{a.classList.toggle('l',i===l);a.classList.toggle('r',i===r)});
const copy=(i,side)=>{const c=leaves[i].cloneNode(true);c.className=side;return c};
function sync(){
 const two=wide.matches,n=two?2:1;if(two)page-=page%2;
 put(page,two?page+1:-1);
 $('#num').textContent=(two?(page+1)+'–'+(page+2):page+1)+' / '+leaves.length;
 $('#prev').disabled=!page;$('#next').disabled=page+n>=leaves.length;
}
function turn(dir){
 const two=wide.matches,n=two?2:1,to=page+dir*n;
 if(busy||to<0||to>=leaves.length)return;
 playPageFlip();
 if(matchMedia('(prefers-reduced-motion:reduce)').matches){page=to;return sync()}
 busy=true;
 const leaf=el('div',{className:'leaf',inert:true}),f=dir>0;
 if(two){
  leaf.append(copy(f?page+1:to+1,''),copy(f?to:page,'lf'));
  put(f?page:to,f?to+1:page+1);
 }else{leaf.append(copy(f?page:to,''));put(f?to:page,-1)}
 bk.append(leaf);
 const keys=two?[{transform:'rotateY(0deg) translateZ(2px)'},{transform:'rotateY(-180deg) translateZ(2px)'}]:[{transform:'rotateY(0deg)',opacity:1},{transform:'rotateY(-65deg)',opacity:1,offset:.7},{transform:'rotateY(-90deg)',opacity:0}];
 leaf.animate(f?keys:keys.reverse(),{duration:950,easing:'cubic-bezier(.45,.05,.25,1)',fill:'forwards'}).onfinish=()=>{page=to;sync();leaf.remove();busy=false};
}
$('#prev').onclick=()=>turn(-1);$('#next').onclick=()=>turn(1);
let from=0;
bk.onpointerdown=e=>from=e.clientX;
bk.onpointerup=e=>{const d=e.clientX-from,r=bk.getBoundingClientRect();
 if(Math.abs(d)>40)turn(d<0?1:-1);else turn(wide.matches&&e.clientX<r.left+r.width/2?-1:1)};
bk.onkeydown=e=>{if(e.key==='ArrowRight')turn(1);if(e.key==='ArrowLeft')turn(-1)};
wide.addEventListener('change',sync);sync();
