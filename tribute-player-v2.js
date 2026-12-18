const gallery=document.getElementById('gallery'), photos=window.tributePhotos, dialog=document.getElementById('lightbox');
let current=0, opener=null;
photos.forEach((p,i)=>{const b=document.createElement('button');b.className='gallery-photo';b.setAttribute('aria-label','View photograph: '+p.alt);const img=document.createElement('img');img.src=''+p.file;img.alt=p.alt;img.loading='lazy';b.append(img);b.addEventListener('click',()=>{opener=b;show(i);dialog.showModal()});gallery.append(b)});
function show(i){current=(i+photos.length)%photos.length;const p=photos[current],img=document.getElementById('largePhoto');img.src=''+p.file;img.alt=p.alt;document.getElementById('photoCount').textContent=(current+1)+' / '+photos.length;document.getElementById('photoCaption').textContent=p.alt}
document.getElementById('previous').onclick=()=>show(current-1);document.getElementById('next').onclick=()=>show(current+1);document.getElementById('closePhoto').onclick=()=>dialog.close();dialog.addEventListener('close',()=>opener?.focus());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});dialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')show(current-1);if(e.key==='ArrowRight')show(current+1)});
let touchX;dialog.addEventListener('touchstart',e=>touchX=e.changedTouches[0].clientX,{passive:true});dialog.addEventListener('touchend',e=>{if(touchX===undefined)return;let delta=e.changedTouches[0].clientX-touchX;if(Math.abs(delta)>55)show(current+(delta<0?1:-1));touchX=undefined},{passive:true});
const panel=document.getElementById('musicPanel'), toggle=document.getElementById('musicToggle'),player=document.getElementById('player');
function music(open){panel.hidden=!open;toggle.setAttribute('aria-expanded',String(open))}
toggle.onclick=()=>music(panel.hidden);document.getElementById('closeMusic').onclick=()=>{music(false);toggle.focus()};
function updateMusic(){toggle.innerHTML='<span aria-hidden="true">♫</span> '+(player.paused?'Music':'Music playing');}
player.addEventListener('play',updateMusic);player.addEventListener('pause',updateMusic);
// Browsers may block audio until the first genuine user interaction.
let started=false;
function startPlayback(){if(started)return;player.play().then(()=>{started=true;document.removeEventListener('click',onFirstTap,true);document.removeEventListener('keydown',onFirstKey,true)}).catch(()=>{toggle.innerHTML='<span aria-hidden="true">♫</span> Tap for music'});}
function onFirstTap(){startPlayback()}
function onFirstKey(e){if(e.key==='Enter'||e.key===' ')startPlayback()}
player.addEventListener('play',()=>{started=true;document.removeEventListener('click',onFirstTap,true);document.removeEventListener('keydown',onFirstKey,true)});
document.addEventListener('click',onFirstTap,true);
document.addEventListener('keydown',onFirstKey,true);
startPlayback();
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('motion');const obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');obs.unobserve(e.target)}}),{threshold:.08});document.querySelectorAll('.reveal').forEach(el=>obs.observe(el))}
