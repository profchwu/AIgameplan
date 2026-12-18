const $=s=>document.querySelector(s)
const short=['目標與玩法','框架選擇','做出遊戲','改版驗收','試玩分析','發布與評量']
$('#tabs').innerHTML=short.map((t,i)=>'<a href="#'+(i+1)+'">0'+(i+1)+'　'+t+'</a>').join('')
let active=0
function load(){
 const n=Number(location.hash.slice(1))
 if(n>=1&&n<=6&&Number.isInteger(n))active=n-1
 else if($('#body').children.length)return
 const l=lessons[active]
 document.querySelectorAll('#tabs a').forEach((a,i)=>a.setAttribute('aria-current',i===active?'step':'false'))
 $('#body').innerHTML=`<div class="columns intro"><div><div class="eyebrow">LESSON 0${active+1}　·　90 MIN</div><h2>${l.title}</h2><p>${l.goal}</p><strong>開場提問</strong><p>${l.question}</p><div class="links"><a href="${l.url}">${l.link} ↗</a><a href="../course.html#${l.slide}">投影片 ${l.slide} ↗</a><a href="../index.html#${l.route}">任務地圖 ↗</a></div></div><img alt="教學案例畫面" src="../course/img/${l.photo}.jpg"></div>
 <div class="schedule"><div><b>時間</b><b>教師示範</b><b>學員動手做</b></div>${l.steps.map(([min,name,teach,doit])=>`<div><b>${min} 分<br>${name}</b><span>${teach}</span><span>${doit}</span></div>`).join('')}</div>
 <div class="prompt"><div class="row"><h3>示範提示詞</h3><button id="copy">複製指令</button></div><p>${l.prompt}</p></div>
 <details><summary>教師解答與討論方向</summary><p>${l.answer}</p></details><div class="row"><p><b>本堂交件　</b>${l.submit}</p><a class="btn" href="#${active===5?'review':active+2}">${active===5?'進入評量':'下一堂'} →</a></div>`
 $('#copy').onclick=async()=>{try{await navigator.clipboard.writeText(l.prompt);$('#copy').textContent='已複製'}catch{window.prompt('請複製以下指令',l.prompt)}}
 $('#sheet').innerHTML=`<h1>第 ${active+1} 堂　${l.title}</h1><p>組別代號 __________　角色 □ 操作　□ 觀察</p><p>${l.goal}</p><h3>${l.question}</h3><div class="lines"></div>${l.steps.slice(1,4).map(s=>'<h3>'+s[1]+'</h3>'+s[3]+'<div class="lines"></div>').join('')}<p><b>交件</b>　${l.submit}</p><p>□ 有實測紀錄　□ 能解釋一次改動　□ 無個資</p>`
 if(n)$('#lesson').scrollIntoView()
}
addEventListener('hashchange',load);load()
$('#print').onclick=()=>window.print()
const items=[
 [24,'教學與題目','三道算式均正確，能解釋每個錯誤選項。','答案正確，回饋只有對錯。'],
 [24,'可玩性','從作答到重玩可走完，連點不會多算分。','可以結算，但重玩或防連點有問題。'],
 [16,'畫面與操作','在兩種裝置實測，文字可讀且操作清楚。','只測過一種裝置，或仍有遮擋。'],
 [20,'AI 指令與修正','提供前後指令、同條件截圖與重測結果。','有修改紀錄，缺少前後實測證據。'],
 [16,'證據與交接','有匿名紀錄、限制說明、啟動步驟與素材來源。','有作品和部分文件，交接仍需作者協助。']]
$('#rubric').innerHTML=items.map(([max,name,full,half],i)=>`<div><b>${name}</b><div>滿分　${full}<br>半分　${half}</div><select aria-label="${name}"><option value="">未評</option><option value="${max}">${max} 分</option><option value="${max/2}">${max/2} 分</option><option value="0">無證據 0 分</option></select></div>`).join('')
const grades=()=>[...document.querySelectorAll('#rubric select')].map(n=>n.value)
function calc(){const g=grades();$('#total').textContent='已評 '+g.filter(Boolean).length+' / 5　累計 '+g.reduce((s,v)=>s+Number(v),0)+' / 100 分'}
calc();$('#rubric').onchange=calc
$('#record').onclick=()=>{
 const lines=grades().map((v,i)=>items[i][1]+'　'+(v===''?'未評':v+' / '+items[i][0]))
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([[...lines,$('#total').textContent,$('#comment').value].join('\n')],{type:'text/plain;charset=utf-8'}));a.download='遊戲作品評量.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
}
