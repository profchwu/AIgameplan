const model=document.querySelector('#hero3d');
const state=document.querySelector('#status');
const spin=document.querySelector('#spin');
function fail(){state.textContent='模型未載入。請確認瀏覽器支援 WebGL 2 並重新整理。下方仍可查看對照圖。'}
model.addEventListener('error',fail);
model.addEventListener('load',()=>{
 for(const mat of model.model.materials){
  const surface=mat.pbrMetallicRoughness;
  surface.setBaseColorFactor([.38,.41,.45,1]);
  surface.setRoughnessFactor(.84);
  surface.setMetallicFactor(0);
 }
 state.textContent='模型已載入 · 可自由旋轉';
 document.querySelectorAll('#orbit button').forEach(b=>b.disabled=false);
});
function rotate(on){
 model.autoRotate=on;
 spin.textContent=on?'停止旋轉':'自動旋轉';
 spin.setAttribute('aria-pressed',String(on));
}
spin.onclick=()=>rotate(!model.autoRotate);
document.querySelectorAll('#orbit button').forEach(b=>{
 b.disabled=true;
 if(b===spin)return;
 b.onclick=()=>{
  rotate(false);
  model.resetTurntableRotation();
  const head=b.id==='head';
  model.cameraTarget=head?'-0.054m 0.43m 0.051m':'auto auto auto';
  model.cameraOrbit=head?'90deg 86deg 21%':b.dataset.angle+'deg 82deg 108%';
 };
});
try{
 await import('../vendor/model-viewer.min.js');
 customElements.get('model-viewer').meshoptDecoderLocation=new URL('../vendor/meshopt_decoder.js',import.meta.url).href;
 model.src='media/hero-tripo25.glb';
}catch(e){fail();console.error(e)}
