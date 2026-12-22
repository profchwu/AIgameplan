'use strict';
const el=id=>document.getElementById(id);
const angles=['正面','45°','側面'], labels=['設定參考','模型 A','模型 B'];
const items=[['臉型','看顴骨寬度、鼻尖突出量、下顎轉折。'],['髮型','看分線、髮束與後腦的厚度。'],['肢體','看肩寬、指縫和手臂與軀幹間隙。'],['服裝','看衣領、背帶與腰包是否分得開。'],['鞋子','看鞋頭弧度、鞋底厚度與左右對稱。']];
const panels=angles.map((angle,i)=>{
 const panel=document.createElement('div'),button=document.createElement('button');
 panel.className='frames';button.textContent=angle;
 labels.forEach(label=>{
  const slot=document.createElement('label');
  slot.className='slot';
  slot.innerHTML='<b>'+label+'</b><img alt="'+angle+' '+label+'"><input aria-label="'+angle+' '+label+'" type="file" accept="image/png,image/jpeg,image/webp"><span>選取本機圖片</span>';
  const img=slot.querySelector('img'),input=slot.querySelector('input'),status=slot.querySelector('span');
  img.src='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><circle cx="100" cy="100" r="31" fill="none" stroke="#107276" stroke-dasharray="4 4"/><path stroke="#107276" stroke-width="3" d="M86 100h28M100 86v28"/></svg>');
  input.onchange=()=>{
   const file=input.files[0];if(!file)return;
   if(!['image/png','image/jpeg','image/webp'].includes(file.type)){status.textContent='請用 PNG、JPEG 或 WebP';return}
   const url=URL.createObjectURL(file);
   img.onload=()=>{URL.revokeObjectURL(url);status.textContent=img.naturalWidth+' × '+img.naturalHeight};
   img.onerror=()=>{URL.revokeObjectURL(url);status.textContent='讀取失敗，請重選';};
   img.src=url;
  };
  panel.append(slot);
 });
 button.onclick=()=>panels.forEach((v,j)=>{v.panel.style.display=i===j?'grid':'none';v.button.setAttribute('aria-pressed',String(i===j))});
 el('angles').append(button);el('views').append(panel);return {button,panel};
});
panels[0].button.click();
const rows=items.map(([name,hint])=>{
 const label=document.createElement('div');label.innerHTML='<b>'+name+'</b><small>'+hint+'</small>';el('rubric').append(label);
 return ['A','B'].map(id=>{
  const s=document.createElement('select');s.setAttribute('aria-label',name+' '+id);
  for(const value of ['','0','1','2'])s.add(new Option(value||'—',value));
  s.onchange=update;el('rubric').append(s);return s;
 });
});
function update(){
 const matched=rows.filter(r=>r.every(s=>s.value!==''));
 el('totals').textContent=matched.length?'雙方都有評分的 '+matched.length+' 項　'+['A','B'].map((id,i)=>id+' '+matched.reduce((sum,r)=>sum+Number(r[i].value),0)+' / '+matched.length*2).join('　'):'尚無雙方都評過的項目';
}
update();
el('save').onclick=()=>{
 const lines=['角色建模比較｜Meshy × Tripo','項目　A　B',...rows.map((r,i)=>[items[i][0],...r.map(s=>s.value||'未評')].join('　')),el('totals').textContent,el('notes').value];
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([lines.join('\n')],{type:'text/plain;charset=utf-8'}));a.download='角色建模比較.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);
};

const detailsByPart=[
 ['全身','77 36 362 450','36 61 527 655',el('observation').textContent],
 ['臉與頭髮','192 34 110 137','184 54 160 199','Tripo 的髮束沿額頭分開，眉骨、鼻樑與下顎線較好辨認。Meshy 的髮型外輪廓清楚，眼鼻和嘴部邊界較柔。兩版都難以確認定裝圖中微張的嘴與視線。'],
 ['衣服與背包','151 99 200 249','119 148 291 362','Meshy 的外套開襟、袖口和肩帶容易追蹤。Tripo 在背帶扣、包袋分層與袖子摺痕上有較多可見線條。單張圖無法證實肩帶與衣服是否分離。'],
 ['手部','264 180 110 137','301 240 160 199','看畫面右側張開的手。兩版的指尖都聚在一起，難以逐根分辨。若主角要換槍或握物，應先檢查指縫與關節能否分開彎曲。'],
 ['鞋子','143 295 194 241','146 435 282 351','兩版都有厚底與褲腳堆疊。Tripo 的鞋底外緣與鞋面線條較容易辨認，Meshy 的鞋頭比較圓滑。這組盲評使用原始灰模，鞋面配色請回上方切換彩色預覽。']
];
const previews=document.querySelectorAll('.pair svg');
detailsByPart.forEach(([part,a,b,note],i)=>{
 const button=document.createElement('button');
 button.textContent=part;button.setAttribute('aria-pressed',String(i===0));
 button.onclick=()=>{
  const source=['-92 -8 804 1000','175 -20 253 315','110 114 459 571','381 259 253 315','84 520 446 554'];
  previews[0].setAttribute('viewBox',source[i]);previews[1].setAttribute('viewBox',a);previews[2].setAttribute('viewBox',b);
  el('observation').textContent=note;
  for(const item of el('focus').children)item.setAttribute('aria-pressed',String(item===button));
 };
 el('focus').append(button);
});
