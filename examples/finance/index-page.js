/* ===== 題目資料：老師可直接修改 ===== */
const PRE=[ // 前測 5 題
 {q:'250 元的 20% 是多少元？',o:['25 元', '200 元', '50 元', '230 元'],a:2,e:'20% = 0.2，250 × 0.2 = 50 元。',g:'百分率'},
 {q:'一件 400 元的衣服打八折，要付多少元？',o:['320 元', '80 元', '360 元', '480 元'],a:0,e:'打八折＝付原價的 80%，400 × 0.8 = 320 元。',g:'折扣'},
 {q:'成本 60 元，想賺成本的 25%，售價應訂多少元？',o:['45 元', '85 元', '15 元', '75 元'],a:3,e:'利潤 = 60 × 25% = 15 元，售價 = 60 + 15 = 75 元。',g:'利潤'},
 {q:'存 1000 元，年利率 2%（單利），1 年後的利息是多少元？',o:['2 元', '20 元', '200 元', '1020 元'],a:1,e:'利息 = 本金 × 利率 × 時間 = 1000 × 0.02 × 1 = 20 元。',g:'利息'},
 {q:'原價 500 元，現在賣 400 元，打了幾折？',o:['八折', '二折', '九折', '七五折'],a:0,e:'400 ÷ 500 = 0.8，也就是原價的 80%，打八折。',g:'折扣'}];
const POST=[ // 後測 5 題（同目標、不同數字）
 {q:'320 元的 25% 是多少元？',o:['32 元', '80 元', '64 元', '240 元'],a:1,e:'25% = 0.25，320 × 0.25 = 80 元。',g:'百分率'},
 {q:'一雙 600 元的鞋子打七五折，要付多少元？',o:['150 元', '75 元', '525 元', '450 元'],a:3,e:'七五折 = 75%，600 × 0.75 = 450 元。',g:'折扣'},
 {q:'成本 80 元，想賺成本的 30%，售價應訂多少元？',o:['24 元', '110 元', '104 元', '56 元'],a:2,e:'利潤 = 80 × 30% = 24 元，售價 = 80 + 24 = 104 元。',g:'利潤'},
 {q:'存 2000 元，年利率 1.5%（單利），2 年後的利息共多少元？',o:['60 元', '30 元', '300 元', '2060 元'],a:0,e:'2000 × 0.015 × 2 = 60 元。',g:'利息'},
 {q:'原價 250 元，現在賣 200 元，打了幾折？',o:['二折', '八折', '七折', '九折'],a:1,e:'200 ÷ 250 = 0.8，打八折。',g:'折扣'}];
/* 遊戲關卡：三天夜市 */
const DAYS=[
 {name:'第 1 天：開攤定價',goal:'用百分率算出售價與利潤',item:'珍珠奶茶',qs:[
  {q:'一杯珍奶成本 40 元，你想賺成本的 50%。售價該訂多少？',o:['20 元', '45 元', '90 元', '60 元'],a:3,e:'利潤 = 40 × 50% = 20 元；售價 = 40 + 20 = 60 元。',earn:20,hint:'先算利潤，再加回成本。'},
  {q:'今天賣出 30 杯，每杯賺 20 元，總利潤是多少？',o:['50 元', '1200 元', '600 元', '300 元'],a:2,e:'20 × 30 = 600 元。',earn:60,hint:'每杯利潤 × 杯數。'},
  {q:'隔壁攤成本 50 元、售價 65 元，他的利潤是成本的幾 %？',o:['15%', '30%', '65%', '23%'],a:1,e:'利潤 15 元，15 ÷ 50 = 0.3 = 30%。',earn:30,hint:'利潤 ÷ 成本。'}]},
 {name:'第 2 天：週年慶折扣',goal:'計算折扣後的價格',item:'雞排',qs:[
  {q:'雞排原價 80 元，週年慶打九折，售價多少？',o:['8 元', '88 元', '70 元', '72 元'],a:3,e:'九折 = 90%，80 × 0.9 = 72 元。',earn:30,hint:'打 X 折 = 付原價的 X0%。'},
  {q:'買 2 份打八折（原價每份 80 元），客人要付多少？',o:['128 元', '144 元', '160 元', '64 元'],a:0,e:'80 × 2 = 160，160 × 0.8 = 128 元。',earn:40,hint:'先算總價，再打折。'},
  {q:'哪個比較便宜？甲方案打八折，乙方案先折 10 元再打九折（原價 80 元）',o:['甲比較便宜', '一樣', '乙比較便宜', '無法比較'],a:2,e:'甲：80 × 0.8 = 64 元；乙：(80 − 10) × 0.9 = 63 元，乙比較便宜。',earn:50,hint:'兩個都算出來再比較。'}]},
 {name:'第 3 天：存錢與投資',goal:'計算利息，認識投資風險',item:'存錢筒',qs:[
  {q:'把 1000 元存銀行，年利率 2%（單利），3 年後利息共多少？',o:['60 元', '20 元', '600 元', '1060 元'],a:0,e:'1000 × 0.02 × 3 = 60 元。',earn:60,hint:'本金 × 利率 × 年數。'},
  {q:'若改成複利（每年利息也會生利息），1000 元年利率 10%，2 年後本利和是多少？',o:['1200 元', '1020 元', '1100 元', '1210 元'],a:3,e:'第 1 年 1000 × 1.1 = 1100；第 2 年 1100 × 1.1 = 1210 元。',earn:80,hint:'每年都乘以 1.1。'},
  {q:'同樣存 2 年、年利率 10%，複利比單利多賺多少？',o:['0 元', '10 元', '100 元', '210 元'],a:1,e:'單利本利和 1200 元，複利 1210 元，多 10 元。',earn:80,hint:'把兩種算法都算出來相減。'},
  {q:'小老闆有 1000 元。哪個做法能降低資金集中在單一投資標的的風險？',o:['全部買同一家公司的股票', '全部借給剛認識的網友', '一部分存銀行，一部分分散投資不同標的', '全部買同一檔公司債'],a:2,e:'分散配置可降低單一標的虧損的影響，但仍可能賠錢，不能保證獲利或保本。',earn:100,hint:'想想看：如果其中一項賠錢，會不會全部都沒了？'}]}];
const SURVEY=['這個遊戲能吸引我的注意力。','遊戲內容和我的生活有關。','我有信心算對百分率的題目。','完成遊戲讓我覺得有成就感。'];

/* ===== 狀態 ===== */
const S={seat:'',pre:[],post:[],game:[],money:0,heart:3,survey:[],t0:0,step:'start',d:0,i:0,log:[]};
/* ===== 評量記錄：每一題記一筆（階段、題號、學習目標、選項、對錯、作答毫秒、是否選到迷思選項） ===== */
const MISCON={'pre-1': 1, 'post-1': 0, 'g-1-0': 0}; // 選到折掉的金額，而非應付金額。僅作線索。
let qT=0;const logIt=(phase,item,topic,choice,ok)=>{S.log.push({phase,item:item+1,topic,choice:'ABCD'[choice],correct:ok?1:0,ms:Date.now()-qT,miscon:MISCON[phase+'-'+item]===choice?1:0});};
const $=s=>document.querySelector(s);const V=$('#view');
const hud=()=>{$('#hSeat').textContent='代號 '+(S.seat||'—');$('#hMoney').innerHTML='💰 <span class="coin">'+S.money+'</span> 元';$('#hHeart').textContent='❤️'.repeat(S.heart)+'🤍'.repeat(3-S.heart);};
/* 音效：Web Audio 產生（之後可換成 AI 生成音效） */
let ac;const beep=(f,d=.12,t='sine')=>{try{ac=ac||new AudioContext();const o=ac.createOscillator(),g=ac.createGain();o.type=t;o.frequency.value=f;g.gain.value=.08;o.connect(g);g.connect(ac.destination);o.start();o.stop(ac.currentTime+d);}catch(e){}};
const good=()=>{beep(660);setTimeout(()=>beep(880),120);},bad=()=>beep(200,.25,'square');
/* 攤位插圖（SVG 占位素材） */
const STALL=item=>`<svg viewBox="0 0 200 170" aria-hidden="true"><rect x="20" y="70" width="160" height="90" rx="8" fill="#e8473b"/><path d="M10 70h180l-14-40H24z" fill="#ffcf3a"/><path d="M24 30h152" stroke="#1f2340" stroke-width="4"/>${[0,1,2,3,4].map(i=>`<path d="M${10+i*36} 70q18 20 36 0" fill="${i%2?'#fff':'#ffcf3a'}" stroke="#1f2340" stroke-width="2"/>`).join('')}<rect x="50" y="96" width="100" height="34" rx="6" fill="#fff8e6"/><text x="100" y="120" text-anchor="middle" font-size="18" font-weight="900" fill="#1f2340">${item}</text><circle cx="40" cy="22" r="10" fill="#ffcf3a"><animate attributeName="opacity" values="1;.5;1" dur="1.2s" repeatCount="indefinite"/></circle><circle cx="160" cy="22" r="10" fill="#ffcf3a"><animate attributeName="opacity" values=".5;1;.5" dur="1.2s" repeatCount="indefinite"/></circle></svg>`;

/* ===== 畫面 ===== */
const start=()=>{S.step='start';V.innerHTML=`<div class="scene">${STALL('夜市')}<div><h1>夜市小老闆</h1><p>在夜市擺攤三天：定價、打折、存錢與投資。每答對一題就能賺錢，答錯會失去一顆愛心，但會看到解析。</p><p><b>學習目標：</b>能用百分率計算利潤、折扣與利息，並知道投資有風險、要分散。</p></div></div>
 <div class="row" style="margin-top:18px"><label style="font-size:20px;font-weight:700">本次紀錄不自動保存，請自行下載 CSV。輸入數字代號 <input class="seat" id="seat" inputmode="numeric" maxlength="6" autocomplete="off" placeholder="例：12"></label><button class="btn pri" id="go">開始前測 →</button></div>`;
 $('#go').onclick=()=>{S.seat=$('#seat').value.trim();if(!/^[0-9]{1,6}$/.test(S.seat)){alert('請填入 1 至 6 位數字代號，請勿輸入姓名。');$('#seat').focus();return;}S.t0=Date.now();hud();quiz('pre',0);};};
const quiz=(k,i)=>{const L=k==='pre'?PRE:POST;const it=L[i];V.innerHTML=`<h2>${k==='pre'?'前測':'後測'}　第 ${i+1} / ${L.length} 題</h2><div class="prog"><i style="width:${i/L.length*100}%"></i></div><p class="q">${it.q}</p><div class="opts">${it.o.map((o,j)=>`<button class="opt" data-j="${j}">${'ABCD'[j]}. ${o}</button>`).join('')}</div>`;
 qT=Date.now();V.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{S[k][i]=+b.dataset.j;logIt(k,i,it.g,+b.dataset.j,+b.dataset.j===it.a);i+1<L.length?quiz(k,i+1):(k==='pre'?intro(0):survey());});};
const score=k=>(k==='pre'?PRE:POST).filter((it,i)=>S[k][i]===it.a).length;
const intro=d=>{const D=DAYS[d];V.innerHTML=`<div class="scene">${STALL(D.item)}<div><h2>${D.name}</h2><p>今天的任務：<b>${D.goal}</b></p><p>共 ${D.qs.length} 題，答對賺錢，答錯扣愛心。</p><button class="btn pri" id="go">開張！</button></div></div>`;$('#go').onclick=()=>play(d,0);};
const play=(d,i)=>{const D=DAYS[d],it=D.qs[i];V.innerHTML=`<div class="row"><h2 style="margin:0">${D.name}</h2><span class="sp"></span><span style="font-weight:700;color:var(--muted)">第 ${i+1} / ${D.qs.length} 題</span></div><div class="prog"><i style="width:${(DAYS.slice(0,d).reduce((n,x)=>n+x.qs.length,0)+i)/DAYS.reduce((n,x)=>n+x.qs.length,0)*100}%"></i></div>
 <div class="scene">${STALL(D.item)}<p class="q">${it.q}</p></div><div class="opts">${it.o.map((o,j)=>`<button class="opt" data-j="${j}">${'ABCD'[j]}. ${o}</button>`).join('')}</div><div class="fb" id="fb"></div>`;
 qT=Date.now();V.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{const j=+b.dataset.j,ok=j===it.a;logIt('g-'+d,i,['利潤','折扣','利息與投資'][d],j,ok);V.querySelectorAll('.opt').forEach(x=>x.disabled=true);b.classList.add(ok?'ok':'no');V.querySelectorAll('.opt')[it.a].classList.add('ok');
  S.game.push({d,i,j,ok});if(ok){S.money+=it.earn;good();}else{S.heart=Math.max(0,S.heart-1);bad();}hud();
  const fb=$('#fb');fb.className='fb show '+(ok?'ok':'no');fb.innerHTML=(ok?`<b>答對了！賺進 ${it.earn} 元 🎉</b><br>`:`<b>差一點！提示：${it.hint}</b><br>`)+'解析：'+it.e+`<div style="margin-top:10px"><button class="btn pri" id="nx">${i+1<D.qs.length?'下一題 →':d+1<DAYS.length?'收攤，前往下一天 →':'完成三天，前往後測 →'}</button></div>`;
  $('#nx').onclick=()=>{if(S.heart===0&&d+1<DAYS.length){S.heart=1;hud();}i+1<D.qs.length?play(d,i+1):d+1<DAYS.length?intro(d+1):quiz('post',0);};});};
const survey=()=>{V.innerHTML=`<h2>小問卷（1 非常不同意 ～ 5 非常同意）</h2>${SURVEY.map((q,i)=>`<p style="margin-top:14px"><b>${i+1}. ${q}</b></p><div class="likert">${[1,2,3,4,5].map(n=>`<button data-q="${i}" data-n="${n}" aria-pressed="false">${n}</button>`).join('')}</div>`).join('')}<button class="btn pri" id="go">送出，看成績 →</button>`;
 V.querySelectorAll('.likert button').forEach(b=>b.onclick=()=>{S.survey[b.dataset.q]=+b.dataset.n;V.querySelectorAll(`[data-q="${b.dataset.q}"]`).forEach(x=>x.setAttribute('aria-pressed',x===b));});
 $('#go').onclick=end;};
const end=()=>{const pre=score('pre'),post=score('post'),mins=Math.max(1,Math.round((Date.now()-S.t0)/60000));const wrong=S.game.filter(g=>!g.ok).map(g=>DAYS[g.d].qs[g.i]);
 V.innerHTML=`<h1>收攤結算 🏮</h1><div class="row" style="gap:28px;margin:10px 0 16px"><div><div class="big">${pre} → ${post}</div><p>前測 → 後測（滿分 5）</p></div><div><div class="big">💰 ${S.money}</div><p>三天總收入（元）</p></div><div><div class="big">${'⭐'.repeat(post>=5?3:post>=3?2:1)}</div><p>星等</p></div></div>
 <p><b>代號 ${S.seat}</b>｜遊玩約 ${mins} 分鐘｜${post>pre?'進步了 '+(post-pre)+' 題，太棒了！':post===pre?'和前測一樣，再玩一次挑戰滿分！':'回顧錯題，再試一次吧！'}</p>
 ${wrong.length?`<h2 style="margin-top:14px">錯題回顧</h2><table>${wrong.map(w=>`<tr><td>${w.q}</td><td>${w.e}</td></tr>`).join('')}</table>`:'<p>遊戲中全部答對！</p>'}
 <div class="row" style="margin-top:18px"><button class="btn pri" id="replay">再玩一次</button><button class="btn" id="csv">下載記錄 CSV</button><span style="color:var(--muted)">請截圖或下載 CSV 繳交給老師。</span></div>`;
 $('#replay').onclick=()=>location.reload();$('#csv').onclick=()=>{const head='seat,phase,item,topic,choice,correct,ms,miscon';const rows=S.log.map(r=>[S.seat,r.phase,r.item,r.topic,r.choice,r.correct,r.ms,r.miscon].join(','));
  const sum=`\n# summary,pre=${pre},post=${post},gain_g=${pre<5?((post-pre)/(5-pre)).toFixed(2):'NA'},money=${S.money},minutes=${mins},survey=${S.survey.join('|')}`;
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+head+'\n'+rows.join('\n')+sum],{type:'text/csv'}));a.download='finance_'+S.seat+'.csv';a.click();};};
hud();start();
