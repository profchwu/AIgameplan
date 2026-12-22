{
const deck=document.getElementById('deck');const S=[...deck.querySelectorAll('.slide')];const N=S.length;let i=0;
const isOv=()=>document.body.classList.contains('ov');
const fit=()=>{if(isOv())return;const k=Math.min(innerWidth/1280,(innerHeight-56)/720)*0.98;S.forEach(s=>{s.style.transform=`scale(${k})`;});};
const go=n=>{i=Math.max(0,Math.min(N-1,n));S.forEach((s,j)=>s.classList.toggle('cur',j===i));document.getElementById('count').textContent=`${i+1} / ${N}`;document.getElementById('prog').style.width=((i+1)/N*100)+'%';if(location.hash!=='#'+(i+1))history.replaceState(null,'','#'+(i+1));};
const fromHash=()=>{const n=parseInt(location.hash.slice(1),10);go(isNaN(n)?0:n-1);};
let tt;const toast=m=>{const t=document.getElementById('toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),1500);};
const ov=on=>{document.body.classList.toggle('ov',on);
 if(on){S.forEach((s,j)=>{const w=document.createElement('div');w.className='wrapov'+(j===i?' cur':'');s.before(w);w.append(s);s.style.transform='';});document.getElementById('ovBtn').textContent='返回簡報';}
 else{S.forEach(s=>{const w=s.parentElement;if(w.classList.contains('wrapov')){w.before(s);w.remove();}});document.getElementById('ovBtn').textContent='總覽';fit();go(i);}};
document.getElementById('prev').onclick=()=>go(i-1);
document.getElementById('next').onclick=()=>go(i+1);
document.getElementById('ovBtn').onclick=()=>ov(!isOv());
document.getElementById('fsBtn').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen();}catch(e){toast('此瀏覽器不支援全螢幕');}};
document.getElementById('prBtn').onclick=()=>{if(isOv())ov(false);try{window.print();}catch(e){toast('請用瀏覽器選單的「列印」');}};
deck.addEventListener('click',async e=>{const c=e.target.closest('.copy');
 if(c){e.stopPropagation();const p=c.parentElement.cloneNode(true);p.querySelector('.copy').remove();const txt=p.textContent.trim();try{await navigator.clipboard.writeText(txt);toast('已複製');}catch(_){const a=document.createElement('textarea');a.value=txt;document.body.append(a);a.select();let ok=false;try{ok=document.execCommand('copy')}catch(__){}a.remove();toast(ok?'已複製':'請手動選取文字');}return;}
 if(isOv()){const s=e.target.closest('.slide');if(s){i=S.indexOf(s);ov(false);}}});
addEventListener('keydown',e=>{if(e.target.closest('input,textarea'))return;const k=e.key;
 if(['ArrowRight','PageDown',' ','Enter'].includes(k)&&!e.target.closest('button')){e.preventDefault();go(i+1);}
 else if(['ArrowLeft','PageUp'].includes(k)){e.preventDefault();go(i-1);}
 else if(k==='ArrowRight'){go(i+1);}
 else if(k==='Home')go(0);else if(k==='End')go(N-1);
 else if(k==='o'||k==='O')ov(!isOv());
 else if(k==='f'||k==='F')document.getElementById('fsBtn').click();
 else if(k==='Escape'&&isOv())ov(false);});
let sx=null;deck.addEventListener('touchstart',e=>{sx=e.touches[0].clientX},{passive:true});deck.addEventListener('touchend',e=>{if(sx===null||isOv())return;const dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>50)go(i+(dx<0?1:-1));sx=null;});
addEventListener('resize',fit);addEventListener('hashchange',fromHash);
addEventListener('beforeprint',()=>{S.forEach(s=>s.style.transform='none');});addEventListener('afterprint',fit);
fit();fromHash();
}
