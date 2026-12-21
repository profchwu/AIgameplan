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
