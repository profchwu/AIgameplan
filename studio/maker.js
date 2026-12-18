// The same function runs in the classroom preview and the exported, standalone game.
function playMarket(root,game){
 let i=0,correct=0,locked=false,misses=[]
 const el=(type,text)=>{const node=document.createElement(type);node.textContent=text;root.append(node);return node}
 function draw(){
 root.replaceChildren()
 el('small','第 '+(i+1)+' 關 ／ '+game.rounds.length+'　·　答對 '+correct+' 題')
 el('h2',game.title)
 const [cost,price]=game.rounds[i],answer=price-cost
 el('p','今天進貨花了 '+cost+' 元，全部賣出收到 '+price+' 元。沒有其他費用，這一攤的利潤是多少？')
 const opts=[answer,price,price+cost]
 for(let n=opts.length-1;n>0;n--){const j=Math.floor(Math.random()*(n+1));[opts[n],opts[j]]=[opts[j],opts[n]]}
 const buttons=opts.map(value=>{
 const b=el('button',value+' 元')
 b.onclick=()=>{
 if(locked)return
 locked=true;buttons.forEach(item=>item.disabled=true)
 const ok=value===answer
 if(ok)correct++;else misses.push(i+1)
 const msg=el('p',(ok?'✓ 正確！':value===price?'✗ 收入還要扣掉成本。':'✗ 成本是支出，應從收入中減去。')+' '+price+' − '+cost+' ＝ '+answer+' 元。'+(answer<0?'負數代表虧損。':answer===0?'這次打平。':''))
 msg.setAttribute('role','status')
 const next=el('button',i===game.rounds.length-1?'看結算':'下一攤 →')
 next.onclick=()=>{locked=false;i++;if(i<game.rounds.length)draw();else finish()}
 next.focus()
 };return b})
 }
 function finish(){
 root.replaceChildren()
 el('h2','收攤！答對 '+correct+' ／ '+game.rounds.length)
 el('p',misses.length?'再練習第 '+misses.join('、')+' 關。請說說收入和利潤有什麼不同。':'全部答對！請舉一個收入增加、利潤卻下降的例子。')
 const restart=el('button','再玩一次')
 restart.onclick=()=>playMarket(root,game);restart.focus()
 }
 draw()
}
const editor=document.querySelector('#builder')
function data(){
 const values=[...editor.querySelectorAll('input')].map(el=>el.value.trim())
 if(!values[0]||values.slice(1).some(v=>!/^\d{1,4}$/.test(v)||Number(v)<1))return null
 return {title:values[0],rounds:[1,3,5].map(n=>[+values[n],+values[n+1]])}
}
function buildGame(download){
 const game=data(),status=document.querySelector('#result')
 if(!game){status.textContent='請填遊戲名稱，成本與收入都要是 1 到 9999 的整數，避免答案重複。';return}
 playMarket(document.querySelector('#game'),game)
 status.textContent='已套用第 1 關至第 3 關。'
 if(download){
 const payload=JSON.stringify(game).replaceAll('<','\\u003c')
 const html='<!doctype html><html lang="zh-Hant"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>夜市任務</title><style>body{margin:auto;padding:8vh 6%;background:#151a34;color:#fff;font:20px/1.7 system-ui;max-width:640px}button{font:inherit;cursor:pointer;border:none;border-radius:12px;background:#ffda63;color:#161b30;padding:12px 20px;margin:6px}button:disabled{opacity:.55}small{color:#7df3d1}</style><main></main><script>\nconst game='+payload+';\n'+playMarket.toString()+'\nplayMarket(document.querySelector("main"),game);<\/script></html>'
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([html],{type:'text/html;charset=utf-8'}));a.download='index.html';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
 status.textContent='已產生 index.html。請在新視窗開啟，再從第一題測到結算。'
 }}
editor.onsubmit=e=>{e.preventDefault();buildGame(false)}
document.querySelector('#export').onclick=()=>buildGame(true)
editor.oninput=()=>document.querySelector('#result').textContent='題目已修改，請按「更新試玩」。'
buildGame(false)
