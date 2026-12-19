// Both engines share exactly the same questions, answer order and scoring.
const quiz=(()=>{
 const el=id=>document.getElementById(id)
 const rounds=[[60,100,[100,40,160]],[80,80,[160,80,0]],[95,80,[-15,80,175]]]
 let index=0,hits=0,busy=true,engine,miss=[]
 const buttons=[0,1,2].map(i=>{const b=document.createElement('button');b.onclick=()=>choose(i);document.querySelector('nav').append(b);return b})
 function draw(){
 const [cost,revenue,options]=rounds[index]
 el('round').textContent='第 '+(index+1)+' 關 ／ 3　·　找出利潤'
 el('ask').textContent='成本 '+cost+' 元，收入 '+revenue+' 元，賺了多少？'
 el('score').textContent='★ '+hits+' / 3'
 el('result').hidden=true
 buttons.forEach((b,i)=>{b.disabled=false;b.textContent=options[i]+' 元'})
 engine.draw(options);busy=false
 }
 function choose(i){
 if(busy||!Number.isInteger(i)||i<0||i>2)return
 busy=true;buttons.forEach(b=>b.disabled=true)
 const [cost,revenue,opts]=rounds[index],answer=revenue-cost,ok=opts[i]===answer
 if(ok)hits++;else miss.push(index+1)
 engine.pick(i,ok)
 setTimeout(()=>{
 el('score').textContent='★ '+hits+' / 3'
 el('badge').textContent=ok?'★ 答對了':'再想一想'
 el('feedback').textContent=revenue+' − '+cost+' ＝ '+answer+' 元'
 el('math').textContent=(ok?'':opts[i]===revenue?'收入還沒扣掉成本。':'成本是支出，要用減法。')+(answer<0?'這一攤虧了 '+(-answer)+' 元。':answer===0?'收支相等，這次打平。':'扣除成本後賺了 '+answer+' 元。')
 el('next').textContent=index===2?'看結算':'下一關 →'
 el('result').hidden=false;el('next').focus({preventScroll:true})
 },940)
 }
 el('next').onclick=()=>{
 if(++index===3){
 el('badge').textContent='三關完成';el('feedback').textContent='答對 '+hits+' ／ 3'
 el('math').textContent=miss.length?'再挑戰第 '+miss.join('、')+' 關。記得先扣掉成本！':'全對！如果成本增加 10 元，利潤會怎麼變化？'
 el('next').textContent='再玩一次';return
 }
 if(index>3){index=hits=0;miss=[]}
 draw()
 }
 addEventListener('keydown',e=>{
 if(e.repeat||busy)return
 if(['1','2','3'].includes(e.key))choose(Number(e.key)-1)
 })
 setTimeout(()=>{if(!engine)el('loading').textContent='無法載入場景，請確認瀏覽器已開啟硬體加速並重新整理。'},15000)
 return {start(api){engine=api;draw();el('loading').hidden=true;console.log('GAME_READY')},choose,get busy(){return busy}}
})()
