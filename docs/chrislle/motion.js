const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s)),motion=matchMedia('(prefers-reduced-motion: reduce)'),blue='#173bde';
const head=$('header'),toggle=$('#toggle'),menu=$('#menu');
for(const el of all('[data-name]')){
 const link=document.createElement('a');link.href='#'+el.id;link.innerHTML='<span>'+el.dataset.name+'</span><small>'+el.dataset.type+'</small>';menu.append(link);
}
function showMenu(state){menu.hidden=!state;toggle.setAttribute('aria-expanded',String(state))}
toggle.onclick=()=>showMenu(menu.hidden);
document.addEventListener('click',e=>{if(!e.target.closest('#toggle'))showMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden){showMenu(false);toggle.focus()}});
head.addEventListener('focusout',e=>{if(e.relatedTarget&&!head.contains(e.relatedTarget))showMenu(false)});
const how=()=>motion.matches?'instant':'smooth';
menu.onclick=e=>{let l=e.target.closest('a');if(!l)return;e.preventDefault();let target=$(l.hash);showMenu(false);target.tabIndex=-1;target.focus({preventScroll:true});const top=target.getBoundingClientRect().top+scrollY-(target.classList.contains('show')?(parseFloat(getComputedStyle(target).translate.split(' ')[1])||0):0)-head.offsetHeight-(target.id==='prints'?0:18);window.scrollTo({top,behavior:how()})};
$('#top').onclick=()=>window.scrollTo({top:0,behavior:how()});
function clock(){$('.clock time').textContent=new Date().toLocaleTimeString('en-GB',{timeZone:'Asia/Hong_Kong',hour:'2-digit',minute:'2-digit'})}
clock();setInterval(clock,30000);
const hero=$('.hero'),sprites=all('.fan>*'),intro=$('.intro'),canvas=$('.canvas'),cue=$('.scrollcue'),layers=all('.show:not(.record)'),clamp=n=>Math.max(0,Math.min(n,1));
let busy=false,progress=0,tx=0,ty=0;
function update(){
 busy=false;const H=canvas.offsetHeight,W=canvas.offsetWidth,y=window.scrollY;
 head.classList.toggle('solid',y>36);
 if(motion.matches)return;
 const p=clamp(y/Math.max(1,intro.offsetHeight-H));
 head.style.setProperty('--angle',y*.21+'deg');
 if(y<intro.offsetHeight){
  sprites.forEach((el,i)=>{
   const h=[-1,-.33,1,-.8,.24,1,.6,-.52,.76][i],v=[-.5,-1,-.55,.7,.9,.47,-1,.85,.5][i];
   const f=(i%3+1)*.005;
   el.style.transform='translate(-50%,-50%) translate('+(W*(h*p*.22+tx*f))+'px,'+(H*(v*p*.33+ty*f))+'px) rotate(calc(var(--r,0deg) + '+(h*v*p*24+f*tx*60)+'deg))';
  });
  hero.style.transform='translate(-50%,-50%) scale('+(1+p*.13)+') rotate('+(p*3)+'deg)';
  cue.style.opacity=clamp(1-p*5);
 }
 layers.forEach(el=>{const box=el.getBoundingClientRect();const v=clamp((box.top-innerHeight*.73)/(innerHeight*.37));el.style.translate='0 '+(v*50)+'px';el.style.opacity=1-v*.78})
}
function schedule(){if(!busy){busy=true;requestAnimationFrame(update)}}
addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);
intro.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;tx=e.clientX/innerWidth-.5;ty=e.clientY/innerHeight-.5;schedule()});
motion.addEventListener('change',()=>{for(const el of [hero,cue,...sprites,...layers])el.removeAttribute('style');schedule()});update();
const belt=$('.belt'),pics=all('.belt figure');
function slideTo(i){let el=pics[i];belt.scrollTo({left:el.offsetLeft-pics[0].offsetLeft,behavior:how()})}
pics.forEach((p,i)=>{const button=document.createElement('button');button.setAttribute('aria-label','查看'+p.querySelector('figcaption').textContent);button.onclick=()=>slideTo(i);$('.pager').append(button)});
function setSlide(){
 const last=belt.scrollWidth-belt.clientWidth;
 let sel=belt.scrollLeft>=last-2?pics.length-1:Math.round(belt.scrollLeft/(pics[1].offsetLeft-pics[0].offsetLeft));
 all('.pager button').forEach((b,i)=>b.setAttribute('aria-current',String(i===sel)));return sel
}
belt.addEventListener('scroll',setSlide,{passive:true});setSlide();
belt.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();slideTo(Math.max(0,Math.min(pics.length-1,setSlide()+(e.key==='ArrowRight'?1:-1))))}};
let start=null;belt.onpointerdown=e=>{if(e.pointerType!=='mouse')return;start=[e.clientX,belt.scrollLeft];belt.classList.add('dragging');belt.setPointerCapture(e.pointerId)};
belt.onpointermove=e=>{if(start)belt.scrollLeft=start[1]+start[0]-e.clientX};
belt.onlostpointercapture=belt.onpointerup=()=>{if(!start)return;start=null;belt.classList.remove('dragging');slideTo(setSlide())};
const media=all('video,audio');const time=n=>Math.floor(n/60)+':'+String(Math.floor(n%60)).padStart(2,'0');
for(const el of media){
 const parent=el.parentElement,btn=parent.querySelector('button'),audio=el.tagName==='AUDIO';
 function set(playing){if(audio){
 btn.querySelector('use').setAttribute('href',playing?'#pause':'#play');btn.setAttribute('aria-label',(playing?'暂停':'播放')+parent.querySelector('strong').textContent);
 $('.songs').classList.toggle('on',!!$('audio:not([hidden])')&&media.some(m=>m.tagName==='AUDIO'&&!m.paused));
 }else{parent.classList.toggle('playing',playing);el.controls=playing}}
 el.onplay=()=>{media.forEach(m=>{if(m!==el)m.pause()});set(true)};
 el.onended=()=>set(false);el.onpause=()=>{if(audio)set(false)};
 btn.onclick=()=>{if(!el.paused)el.pause();else{if(!audio)el.controls=true;el.play().catch(()=>{if(!audio){el.controls=true;parent.classList.add('playing')}else{parent.querySelector('time').textContent='重试'}})}};
 if(audio){const range=parent.querySelector('input');const progress=()=>{if(!isFinite(el.duration))return;range.value=el.currentTime/el.duration*1000;parent.querySelector('time').textContent=time(el.paused&&!el.currentTime?el.duration:el.currentTime)};el.ontimeupdate=el.onloadedmetadata=progress;progress();range.oninput=()=>{if(isFinite(el.duration))el.currentTime=range.value*el.duration/1000}}
}
all('.making').forEach(el=>el.addEventListener('toggle',schedule));
const demo=$('#demo'),full=$('#full'),copy=$('.copyurl');
for(const link of all('.visit')){
 link.setAttribute('aria-haspopup','dialog');
 link.addEventListener('click',e=>{
 if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||typeof demo.showModal!=='function')return;
 e.preventDefault();
 const id=link.closest('article').id;
 for(const el of all('.sample'))el.hidden=el.id.toLowerCase()!=='play'+id;
 $('#appName').textContent=link.querySelector('h3').textContent;
 full.href=link.href;
 copy.textContent='复制网址';$('.addr')?.remove();
 media.forEach(m=>m.pause());
 demo.showModal();demo.scrollTop=0;
 })
}
$('#dismiss').onclick=()=>demo.close();
demo.onclick=e=>{if(e.target===demo){const r=demo.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)demo.close()}};
copy.onclick=async()=>{
 try{await navigator.clipboard.writeText(full.href);copy.textContent='已复制，粘贴到浏览器打开'}
 catch{let addr=$('.addr');if(!addr){addr=document.createElement('input');addr.className='addr';addr.setAttribute('aria-label','项目网址');addr.readOnly=true;copy.after(addr)}addr.value=full.href;addr.focus();addr.select();addr.setSelectionRange(0,addr.value.length);copy.textContent='长按网址复制'}
};
const hair=$('#hair'),shirt=$('#shirt'),doll=$('#doll');
const cuts=[hair.getAttribute('d'),'M43 86Q12 76 41 53Q11 23 62 37Q89 2 125 30Q173 8 178 48Q207 60 176 91L149 64L73 72Z','M44 85Q29 25 75 31L103 13L106 30L141 14L137 35Q181 26 177 84L144 64L122 64L83 57Z'];
const colors=['#ffe665','#71dbbc','#9ea9ff','#ff6961'];
let score=0,styleNo=0,colorNo=0;
function redraw(){$('#points').textContent=score+' HIT';hair.setAttribute('d',cuts[styleNo]);shirt.setAttribute('fill',colors[colorNo])}
$('#cut').onclick=()=>{styleNo=(styleNo+1)%cuts.length;redraw()};
$('#dress').onclick=()=>{colorNo=(colorNo+1)%colors.length;redraw()};
$('#reset').onclick=()=>{styleNo=colorNo=score=0;redraw()};
doll.onclick=()=>{score++;redraw();if(!motion.matches)doll.animate(['rotate(0)','rotate('+(score%2?17:-17)+'deg) scale(.9,1.08)','rotate('+(score%2?-8:8)+'deg)','rotate(0)'],{duration:370})};
$('#sku').oninput=()=>{const match='1041'.includes($('#sku').value.trim());$('#match').hidden=!match;$('#hint').textContent=match?'本站展示 1041 一款，草稿不会发送。':'没有匹配的样品，请试试 1041。'};
function draft(){const q=$('#quantity');$('#message').textContent=q.value&&q.validity.valid?'您好，我想了解 GLORY 1041 的报价。计划采购 '+q.value+' 件，请问交期是多久？':'请输入 1 到 999999 之间的整数。'}
$('#ask').onclick=()=>{$('#draft').hidden=false;draft();$('#draft').scrollIntoView({block:'nearest'})};
$('#quantity').oninput=draft;
let stored='',done=false,remaining=900,until=0;
function report(){
 $('#report').textContent=($('#answer').value===stored&&stored?'已保存在本页':'未保存')+'　·　'+(done?'已完成':'未完成');
 $('#done').textContent=done?'撤销完成':'标记完成'
}
report();
$('#save').onclick=()=>{if(!$('#answer').value.trim()){$('#report').textContent='请先写下答案';$('#answer').focus();return}stored=$('#answer').value;report()};
$('#answer').oninput=()=>{done=false;report()};
$('#done').onclick=()=>{done=!done;report()};
function tick(){if(until)remaining=Math.max(0,Math.ceil((until-Date.now())/1000));if(!remaining)until=0;$('#clock').textContent=time(remaining);$('#startTime').textContent=until?'暂停':remaining===900?'开始计时':remaining?'继续计时':'重新计时'}
$('#startTime').onclick=()=>{if(!remaining)remaining=900;until=until?0:Date.now()+remaining*1000;tick()};
setInterval(()=>{if(until)tick()},500);
demo.addEventListener('close',()=>{if(until){tick();until=0;tick()}});

// One player per project keeps the alternate edit in the same place.
for (const group of all('.switches')) {
 const article=group.closest('article'),frame=article.querySelector('.frame'),vid=frame.querySelector('video');
 const play=frame.querySelector('button');
 group.onclick=e=>{
  const button=e.target.closest('button');
  if(!button||button.getAttribute('aria-pressed')==='true') return;
  for(const item of group.querySelectorAll('button'))item.setAttribute('aria-pressed',String(item===button));
  const {file,poster,title}=button.dataset;
  const playing=!vid.paused,position=vid.currentTime;
  vid.pause();vid.controls=false;frame.classList.remove('playing');
  vid.setAttribute('aria-label',title);play.setAttribute('aria-label','播放'+title);
  vid.poster='media/'+poster+'-signed.webp';
  vid.src='media/'+file+'-signed.mp4';
  vid.load();
  if(playing){
   if(article.id==='valley')vid.currentTime=position;
   vid.play().catch(()=>{vid.controls=true;frame.classList.add('playing')});
  }
 }
}
const viewer=$('#lightbox'),zoomed=$('#largeStill'),galleryTitle=$('#photoTitle');
let groupPhotos=[],currentShot=0;
function changeStill(index){
 currentShot=(index+groupPhotos.length)%groupPhotos.length;
 const src=groupPhotos[currentShot].querySelector('img');
 zoomed.src=src.src;zoomed.alt=src.alt;galleryTitle.textContent=src.alt;
 viewer.querySelector('output').textContent=(currentShot+1)+' / '+groupPhotos.length;
}
for(const shot of all('button.still')){
 shot.onclick=()=>{
  groupPhotos=Array.from(shot.parentElement.querySelectorAll('button.still'));
  media.forEach(m=>m.pause());changeStill(groupPhotos.indexOf(shot));viewer.showModal();
 }
}
viewer.querySelector('.lightbar button').onclick=()=>viewer.close();
viewer.querySelectorAll('.lightnav button').forEach((b,i)=>b.onclick=()=>changeStill(currentShot+(i?1:-1)));
viewer.onkeydown=e=>{if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();changeStill(currentShot+(e.key==='ArrowRight'?1:-1))}};
viewer.onclick=e=>{if(e.target===viewer){const r=viewer.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)viewer.close()}};
let touchX=0;
zoomed.addEventListener('touchstart',e=>{touchX=e.touches.length===1?e.touches[0].clientX:0},{passive:true});
zoomed.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-touchX;if(touchX&&Math.abs(dx)>50)changeStill(currentShot+(dx<0?1:-1));touchX=0},{passive:true});
