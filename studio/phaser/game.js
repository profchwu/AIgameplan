// All illustrations are drawn at runtime with Phaser graphics.
class Market extends Phaser.Scene{
 create(){
 const g=this.add.graphics(),P=Phaser.Math.RND
 P.sow(['paperlantern'])
 const rng=(l,h)=>P.between(l,h)
 const rect=(x,y,w,h,c)=>g.fillStyle(c).fillRect(x,y,w,h)
 const orb=(x,y,r,c)=>g.fillStyle(c).fillCircle(x,y,r)
 const ink=0x221942
 const text=(x,y,t,size,c='#fff6d8')=>this.add.text(x,y,t,{fontFamily:'system-ui',fontSize:size+'px',fontStyle:'bold',color:c}).setOrigin(.5)
 const grad=this.textures.createCanvas('sky',4,720),ctx=grad.context,bg=ctx.createLinearGradient(0,0,0,720)
 ;['#201b50','#65458b','#f68887','#ffc27a','#7b486b'].forEach((c,i)=>bg.addColorStop(i/4,c))
 ctx.fillStyle=bg;ctx.fillRect(0,0,4,720);grad.refresh()
 this.add.image(640,360,'sky').setDisplaySize(1280,720).setDepth(-1)
 for(let i=0;i<132;i++){const x=rng(0,1280),y=rng(0,340);rect(x,y,3,3,0xffecb4);if(i%7===0){rect(x-3,y,9,2,0xffecb4);rect(x,y-3,2,9,0xffecb4)}}
 orb(1010,184,56,0xffdf9d);orb(1030,165,51,0x654284)
 for(let i=0;i<30;i++){const x=rng(0,1210),y=rng(200,380);rect(x,y,rng(70,155),5,0xd17c99)}
 for(let i=0;i<2;i++)for(let x=-12;x<1280;x+=43){
 const y=rng(295,400)+i*80
 rect(x,y,53,555-y,[0x624171,0x382956][i])
 for(let k=0;k<3;k++)for(let j=0;j<4;j++)if(rng(0,2))rect(x+6+k*13,y+11+j*22,7,11,[0xfead6e,0xffda80,0xab6582][rng(0,2)])
 }
 for(let x=0;x<1280;x+=2){
 const y=64+98*Math.abs(Math.sin(x/1280*Math.PI*2))
 rect(x,y,2,4,ink)
 if(x%80===40){
 rect(x-2,y,4,17,ink);orb(x,y+28,18,0xe33f4f);orb(x,y+28,13,0xff854b);rect(x-5,y+14,10,28,0xffce69)
 rect(x-11,y+8,22,6,ink);rect(x-10,y+44,20,5,ink);rect(x-2,y+49,4,12,0xffb63e)
 }}
 rect(0,522,1280,208,0x422752)
 for(let y=530;y<720;y+=36)for(let x=-70;x<1280;x+=128)rect(x+y%72,y,123,32,[0x58335c,0x633a61,0x502e58][rng(0,2)])
 for(const side of [0,1]){
 const x=side?1112:-30,base=side?0x199b9b:0xda3d57
 rect(x,343,198,239,ink);rect(x+11,366,176,161,0xffc663)
 rect(x+22,386,154,130,0x8f464e)
 rect(x+6,519,187,60,0x863b51)
 for(let j=0;j<6;j++){
 rect(x+j*33,349,33,48,j%2?base:0xffe7a2);orb(x+j*33+16,397,16,j%2?base:0xffe7a2)
 }
 rect(x+32,285,135,69,ink);rect(x+38,291,123,57,base)
 text(x+100,319,side?'果 茶':'串 燒',30)
 for(let j=0;j<5;j++){
 const a=x+36+j*31
 if(side){rect(a,466,21,42,0x95efe5);rect(a+9,444,4,30,0xf5e7ba);rect(a-2,465,25,5,ink)}
 else{rect(a,436,4,76,0xffcf69);for(let k=0;k<3;k++)orb(a+2,446+k*19,10,[0xf07940,0xffc453,0xff8441][k])}
 }
 rect(x-4,506,206,15,0xffb14b)
 }
 const lanes=[293,640,987]
 this.coins=lanes.map((x,i)=>{
 const c=this.add.container(x,330),ring=this.add.graphics()
 ring.fillStyle(0x321a42,.4).fillCircle(0,9,86)
 for(const [r,col] of [[84,ink],[78,0xf69927],[72,0xffe767],[62,0xe59225],[56,0xffca36]])ring.fillStyle(col).fillCircle(0,0,r)
 ring.lineStyle(6,0xfff4a9).beginPath().arc(0,0,69,3.55,4.76).strokePath()
 const label=text(0,-8,'',49,'#4c2544'),unit=text(0,31,'元',20,'#69314b')
 c.add([ring,label,unit]);c.label=label;c.setSize(176,176).setInteractive({useHandCursor:true})
 c.on('pointerdown',()=>quiz.choose(i));c.on('pointerover',()=>{if(!quiz.busy)this.move(i)})
 this.tweens.add({targets:c,y:306,duration:1080+i*95,yoyo:true,repeat:-1,ease:'Sine.easeInOut'})
 return c
 })
 const cart=this.cart=this.add.container(640,534),body=this.add.graphics()
 body.fillStyle(0x1c143b,.48).fillEllipse(0,85,235,28)
 for(const k of [-1,1]){
 body.fillStyle(ink).fillCircle(k*58,71,23).fillStyle(0xffcc65).fillCircle(k*58,71,12)
 body.fillStyle(ink).fillTriangle(k*54,-21,k*18,-43,k*39,-76)
 body.fillStyle(0xffae49).fillTriangle(k*47,-28,k*24,-43,k*38,-67)
 }
 body.fillStyle(ink).fillEllipse(0,-15,118,95).fillStyle(0xffab47).fillEllipse(0,-15,109,88).fillStyle(0xffefcc).fillEllipse(0,0,80,46)
 for(const k of [-1,1])body.fillStyle(ink).fillCircle(k*20,-18,6).fillStyle(0xff7460).fillEllipse(k*32,-4,17,9)
 body.fillStyle(ink).fillTriangle(-6,-7,6,-7,0,-1)
 body.fillStyle(ink).fillRoundedRect(-100,8,200,62,13).fillStyle(0x15b2a2).fillRoundedRect(-94,14,188,49,9).fillStyle(0xffe48f).fillRoundedRect(-107,5,214,11,5)
 cart.add([body,text(0,38,'★　利 潤　★',23)])
 this.move=i=>{this.lane=i;this.tweens.killTweensOf(cart);this.tweens.add({targets:cart,x:lanes[i],duration:185,ease:'Sine.easeOut'})}
 this.input.keyboard.on('keydown',e=>{
 if(quiz.busy||e.repeat||e.target.tagName==='BUTTON')return
 if(e.key==='ArrowLeft'||e.key==='ArrowRight')this.move((this.lane+(e.key==='ArrowRight'?1:2))%3)
 if(e.code==='Space'||e.key==='Enter')quiz.choose(this.lane)
 })
 quiz.start({
 draw:opts=>{this.move(1);this.coins.forEach((c,i)=>{c.label.setText(opts[i]);c.setAlpha(1);c.setScale(1);c.angle=0})},
 pick:(i,ok)=>{
 this.move(i);this.coins.forEach((c,j)=>c.setAlpha(i===j?0:.23))
 const c=this.coins[i],d=this.add.container(c.x,c.y)
 const token=this.add.circle(0,0,64,0xffda44).setStrokeStyle(6,ink)
 d.add([token,text(0,0,c.label.text,42,'#43203e')])
 this.tweens.add({targets:d,y:545,scale:.5,duration:435,delay:100,ease:'Quad.easeIn',onComplete:()=>{
 d.destroy();this.tweens.add({targets:cart,y:552,duration:100,yoyo:true})
 for(let k=0;k<20;k++){
 const s=this.add.star(c.x,524,5,4,10,ok?0xffdf4c:0xff675c)
 this.tweens.add({targets:s,x:s.x+rng(-124,124),y:s.y-rng(35,150),angle:175,alpha:0,duration:390,onComplete:()=>s.destroy()})
 }
 }})
 }
 })
 }}
new Phaser.Game({type:Phaser.AUTO,parent:'world',width:1280,height:720,backgroundColor:'#211846',scale:{mode:Phaser.Scale.FIT,autoCenter:Phaser.Scale.CENTER_BOTH},scene:Market})
