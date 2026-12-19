// All image pairs use project captures. Changing the viewer never changes the student's plan.
(()=>{
const base=new URL('.',document.currentScript.src),url=p=>new URL(p,base).href
const labels={html:'HTML',godot:'Godot 4',three:'Three.js',babylon:'Babylon.js',pc:'PlayCanvas',phaser:'Phaser',aframe:'A-Frame'}
const stills={html:'../course/img/game-day1.jpg',godot:'v3',three:'full',babylon:'check1',pc:'pcfine',phaser:'v8',aframe:'v9'}
const shots={html:'夜市小老闆｜網頁介面',godot:'北校門｜主題樂園',three:'竹師中庭｜跑動與戰鬥',babylon:'竹師大樓｜建築光照',pc:'竹師中庭｜場景設計',phaser:'夜市接金幣｜2D',aframe:'校園尋寶｜3D'}
const clips={godot:[3,2,5],three:[4],babylon:[6],pc:[7],phaser:[8],aframe:[9]}
const titles={2:'北校門・早期跑動',3:'北校門・主題樂園',4:'中庭・轉身開火',5:'北校門・調整後',6:'中庭・日光開關',7:'中庭・環境改造',8:'夜市接金幣',9:'校園尋寶'}
const observations={phaser:'點選金幣，或用左右鍵移動攤車、空白鍵接住。第一題故意接到收入，觀察提示能否幫你理解錯法。',aframe:'拖曳環視星星大學，點選寶箱或下方數字。觀察同題放進立體場景後，找答案時需要多做哪個動作？',html:'找出買賣決策、剩餘預算和回饋訊息。換成手機，你想先保留哪一項？',godot:'先看 3 秒，指出主角、入口與敵人。用下方選單切換北校門兩次跑動，觀察路緣是否跳動。',three:'走到門架下時，看地面反光與角色腳底的陰影。移動鏡頭後，建築仍容易辨認嗎？',babylon:'第 5 至 7 秒切換日光，留意牆面明暗。這段測試刻意拿掉角色和植栽。',pc:'第 2 秒切換場景後，找出三項引導視線的物件。近看右側窗框是否仍有深度？'}
const pairs=[
 ['Phaser ↔ A-Frame｜同題不同操作','v8','v9','Phaser · 2D','A-Frame · 3D','兩版都問「成本 60 元，收入 100 元」，選項順序與計分相同。比較金幣與寶箱的辨識、點選難度和錯誤回饋。場景與操作不同，不能據此評比效能。'],
 ['PlayCanvas｜原模型與精緻版','pcbasic','pcfine','原模型','精緻版','引擎和機位相同。右側多了植栽、鋪面與招牌，效果來自整體美術改造。'],
 ['Godot｜簡模與 Blender','gdwide1','gdwide3','原生簡模','匯入細模','先找門架的鋼桁架。這組同時改變了工具和構件數量，再比較下一組。'],
 ['Godot｜原生細模與 Blender','gdwide2','gdwide3','原生細模','Blender','兩邊都使用相同的 1,972 個構件尺寸。辨認倒角，看看從遠處是否仍有差別。'],
 ['Godot｜近看窗框','gdclose2','gdclose3','原生細模','Blender','鎖定右側磚柱和窗台。若差距很小，下一步該花時間改模型還是打光？'],
 ['Godot｜簡模與細模近景','gdclose1','gdclose2','簡模','細模','都是 Godot 原生模型。找出最影響窗框深度的構件。'],
 ['Godot｜相同裝飾與細模','gddecor2','gddecor3','原生細模','Blender','加入相同的燈具和鋪面後，還能分辨模型差異嗎？'],
 ['Godot｜加入鋪面與路燈','gddecor1','gddecor3','原生簡模','Blender','兩側都加入相同路燈與鋪面。試著只看建築輪廓。'],
 ['Three.js｜日光開關','three2','three1','關閉日光','開啟日光','觀察同一模型的投影方向，分辨暗部和凹陷的差別。'],
 ['Three.js｜整體美術','three1','full','原模型','完整場景','角色、光照與鋪面同時改變。找出最影響深度感的線索。'],
 ['Three.js ↔ Babylon.js','three1','check1','Three.js','Babylon.js'],
 ['Three.js ↔ PlayCanvas','three1','pcbasic','Three.js','PlayCanvas'],
 ['Babylon.js ↔ PlayCanvas','check1','pcbasic','Babylon.js','PlayCanvas'],
 ['Godot＋Blender ↔ PlayCanvas','gdwide3','pcbasic','Godot','PlayCanvas'],
 ['Babylon.js｜日光開關','check2','check1','關閉日光','開啟日光','光源改變後，觀察窗格明暗和幾何輪廓。'],
 ['PlayCanvas｜日光開關','pcoff','pcbasic','關閉日光','開啟日光','比較右側建築的遮陽板陰影。']
]
const still=n=>url(n.includes('/')?n:'media/'+n+'.webp')
class Lab extends HTMLElement{
 connectedCallback(){
 if(this.shadowRoot)return
 const root=this.attachShadow({mode:'open'}),q=s=>root.querySelector(s)
 const requested=new URLSearchParams(location.search).get('engine')
 const first=this.getAttribute('engine')||(Object.hasOwn(labels,requested)?requested:'pc')
 root.innerHTML=`<style>
 :host{display:block;margin:16px 0;color:#f8f7ef;font:15px/1.6 system-ui,sans-serif}*{box-sizing:border-box}
 section{background:#191c32;padding:clamp(12px,2vw,22px);border-radius:18px}header,nav,footer{display:flex;align-items:center;gap:9px;flex-wrap:wrap}header{justify-content:space-between}strong{font-size:18px}a{color:#88efda}button,select{font:inherit;font-weight:650;color:inherit;background:#292f49;border:1px solid #575d78;padding:8px 12px;border-radius:9px;cursor:pointer;max-width:100%;min-height:43px}
 button[aria-pressed=true]{background:#ffcf3a;color:#151428;border-color:transparent}nav{margin:12px 0}#scene{border-radius:11px;overflow:hidden;position:relative;background:#101226}
 img,video{display:block;width:100%;max-height:510px;object-fit:contain}#scene.split{aspect-ratio:16/9;max-width:905px;margin:auto}#scene.split img{height:100%;object-fit:fill}#left{position:absolute;inset:0;clip-path:inset(0 calc(100% - var(--x)) 0 0)}
 .bar{position:absolute;top:0;bottom:0;left:var(--x);width:3px;background:white;box-shadow:0 0 7px #0006}.bar b{position:absolute;top:50%;transform:translate(-50%,-50%);border-radius:30px;background:white;color:#171931;padding:3px 11px;font-size:22px}
 input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:ew-resize;touch-action:pan-y}#scene:focus-within{outline:3px solid #ffcf3a}
 .tag{position:absolute;bottom:6%;left:3%;background:#101328eb;color:white;padding:3px 8px;border-radius:6px;font-weight:700}.right{left:auto;right:3%}
 p{color:#d9dcee;margin:10px 0}small{color:#bec7e1}footer{justify-content:space-between;margin-top:12px}summary{cursor:pointer}#sel{margin-bottom:10px}
 @media(max-width:570px){button,select{font-size:13px;padding:7px}nav{gap:5px}.tag{font-size:11px}header{gap:4px}strong{font-size:16px}}
 </style><section><header><strong>實機觀察室</strong><small>僅供預覽，不改動開發設定</small></header>
 <nav><button id="look">實機畫面</button><button id="diff">拖曳比較</button><select id="engine" aria-label="預覽框架">${Object.keys(labels).map(k=>'<option value="'+k+'">'+labels[k]+'</option>').join('')}</select></nav>
 <div id="sel"></div><div id="scene"></div><p id="note"></p>
 <footer><a href="${url('index.html#2')}">實作課 · 框架選擇 ↗</a><details><summary>來源與限制</summary><small>本課程專案與校園遊戲的瀏覽器實機截圖、靜音錄影，網頁版已壓縮。各引擎的光照與材質處理不同，請勿直接用影片幀率評比效能。<br><a href="${url('sources.html')}">素材說明與署名</a></small></details></footer></section>`
 const sel=q('#sel'),scene=q('#scene'),engine=q('#engine'),note=q('#note')
 engine.value=first
 const media=(n)=>{scene.innerHTML='<video controls playsinline preload="none" aria-label="'+titles[n]+'" poster="'+still(({4:'full',6:'check1',7:'pcfine'})[n]||'v'+n)+'" src="'+url('media/v'+n+'.mp4')+'"></video>'}
 function view(compare=false){
 q('#look').setAttribute('aria-pressed',!compare);q('#diff').setAttribute('aria-pressed',compare)
 const k=engine.value
 scene.className=compare?'split':'';sel.innerHTML=''
 if(compare){
 sel.innerHTML='<select aria-label="實機對照組">'+pairs.map(a=>'<option>'+a[0]+'</option>').join('')+'</select>'
 const choice=sel.firstChild
 const games=document.createElement('div')
 games.innerHTML='<a target="_blank" rel="noopener" href="'+url('phaser/')+'">玩 2D 接金幣 ↗</a>　<a target="_blank" rel="noopener" href="'+url('aframe/')+'">玩 3D 尋寶 ↗</a>'
 sel.append(games)
 choice.selectedIndex=({pc:1,godot:2,three:10,babylon:10,phaser:0,aframe:0})[k]??0
 choice.onchange=()=>{
 games.hidden=choice.selectedIndex!==0
 const [,l,r,a,b,t]=pairs[choice.selectedIndex]
 scene.style.setProperty('--x','50%')
 scene.innerHTML=`<img src="${still(r)}" alt="${b}"><img id="left" src="${still(l)}" alt="${a}"><span class="tag">${a}</span><span class="tag right">${b}</span><div class="bar"><b>↔</b></div><input type="range" value="50" aria-label="左右拖曳比較兩張實機圖">`
 scene.lastChild.oninput=e=>scene.style.setProperty('--x',e.target.value+'%')
 note.textContent=t||'兩側使用同一份竹師大樓模型與 53° 視角。留意暗部、亮度與陰影，曝光和渲染設定沒有完全對齊。'
 };choice.onchange();return
 }

 note.textContent=observations[k]
 if(k==='html'){
 sel.innerHTML='<a href="'+url('../examples/finance/')+'" target="_blank" rel="noopener">試玩夜市小老闆 ↗</a>'
 scene.innerHTML='<img loading="lazy" alt="夜市小老闆實機截圖" src="'+still(stills.html)+'">'
 }else{
 if(k==='godot'){
 sel.innerHTML='<select aria-label="Godot 實機片段">'+clips[k].map(n=>'<option value="'+n+'">'+titles[n]+'</option>').join('')+'</select>'
 sel.firstChild.onchange=e=>media(e.target.value)
 }else sel.textContent=shots[k]
 if(k==='pc')sel.innerHTML+='　<a target="_blank" rel="noopener" href="'+still('pcclose')+'">看窗框近景 ↗</a>'
 if(k==='phaser'||k==='aframe')sel.innerHTML+='　<a target="_blank" rel="noopener" href="'+url(k+'/')+'">直接試玩 ↗</a>'
 media(clips[k][0])
 }}
 q('#look').onclick=()=>view();q('#diff').onclick=()=>view(true);engine.onchange=()=>view();view()
 this.pause=()=>q('video')?.pause()
 }
}
customElements.define('game-lab',Lab)
addEventListener('hashchange',()=>document.querySelectorAll('game-lab').forEach(lab=>lab.pause?.()))
})()
