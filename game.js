const T=THREE,scene=new T.Scene(),cam=new T.PerspectiveCamera(50,1,.1,180),renderer=new T.WebGLRenderer({alpha:true,antialias:true})
document.body.prepend(renderer.domElement)
scene.fog=new T.FogExp2(0xffefd6,.018)
scene.add(new T.HemisphereLight(0xfffaff,0xffdfef,1.86))
const sun=new T.DirectionalLight(0xffefcf,2.05)
sun.position.set(7,10,4);scene.add(sun)
const box=new T.BoxGeometry(),ball=new T.DodecahedronGeometry(.5),tube=new T.CylinderGeometry(.5,.5,1,16)
const ink=0x142038,gold=0xffb400,green=0x00985d,red=0xee3130,white=0xfff4ce,blue=0x137ec5
function group(parent,x=0,y=0,z=0){
 const g=new T.Group();parent.add(g);g.position.set(x,y,z);return g
}
const mats=new Map()
function block(g,c,x,y,z,w,h,d,geo=box){
 if(!mats.has(c))mats.set(c,new T.MeshLambertMaterial({color:c}))
 const m=new T.Mesh(geo,mats.get(c));m.position.set(x,y,z);m.scale.set(w,h,d);g.add(m);return m
}
function label(g,str,bg,fg,x,y,z,w,h,angle=0){
 const canvas=document.createElement('canvas');canvas.width=512;canvas.height=144
 const ctx=canvas.getContext('2d');ctx.fillStyle=bg;ctx.fillRect(0,0,512,144);ctx.fillStyle=fg;ctx.font='bold 98px sans-serif';ctx.textAlign='center';ctx.fillText(str,256,108,485)
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace
 const mesh=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map}))
 mesh.position.set(x,y,z);mesh.rotation.y=angle;g.add(mesh)
}
// Batch repeated geometry while preserving signs and movable groups.
function batch(g){
 const sets=new Map()
 for(const m of [...g.children]){
 if(!m.isMesh||m.material.map)continue
 const key=m.geometry.id+'-'+m.material.id
 if(!sets.has(key))sets.set(key,[])
 sets.get(key).push(m);g.remove(m)
 }
 for(const list of sets.values()){
 const mesh=new T.InstancedMesh(list[0].geometry,list[0].material,list.length)
 list.forEach((m,i)=>{m.updateMatrix();mesh.setMatrixAt(i,m.matrix)})
 g.add(mesh)
 }
}
function shadow(g,w,d){block(g,0x39394a,0,.023,0,w,.012,d,tube)}
const auto=group(scene)
shadow(auto,2.55,3.8)
for(const s of [-1,1]){
 block(auto,ink,s*.91,.38,.85,.76,.76,.32,tube).rotation.z=Math.PI/2
 block(auto,white,s*1.09,.38,.85,.35,.35,.05,tube).rotation.z=Math.PI/2
 block(auto,green,s*.95,.79,.85,.42,.22,1)
 block(auto,ink,s*.86,1.52,-1.15,.09,1.65,.1)
 block(auto,gold,s*.88,1.28,-.52,.08,.1,1.5)
 block(auto,ink,s*1.05,1.76,-1.19,.46,.045,.055)
 block(auto,ink,s*1.27,1.81,-1.19,.26,.34,.16,ball)
}
block(auto,ink,0,.36,-1.39,.76,.76,.35,tube).rotation.z=Math.PI/2
block(auto,green,0,.73,0,1.85,.64,2.75)
block(auto,green,0,1.14,-1.26,1.8,.52,.33)
block(auto,ink,0,1,-.38,1.45,.42,.48)
block(auto,gold,0,1.74,.87,1.94,1.42,1.03)
block(auto,ink,0,2.37,.04,2.09,.12,2.87)
block(auto,gold,0,2.5,.04,2.11,.2,2.9)
block(auto,gold,0,2.62,.04,1.93,.1,2.72)
block(auto,ink,0,1.87,1.4,1.62,.69,.05)
block(auto,0x244462,0,1.87,1.43,1.49,.56,.02)
label(auto,'★ LAHORE ★','#006240','#fff9c2',0,1.315,1.407,1.64,.32)
block(auto,ink,0,.54,1.42,2.1,.15,.19)
label(auto,'LEA 786','#ffcc20','#112333',0,.75,1.41,.68,.2)
for(const s of [-1,1]){
 for(let i=0;i<3;i++)block(auto,[red,white,gold][i],s*.82,.95-i*.119,1.41,.21,.103,.08)
 for(let i=0;i<6;i++)block(auto,[red,white,blue][i%3],s*(.09+.164*i),2.32,1.49,.112,.112,.05).rotation.z=.785
 for(let i=0;i<8;i++)block(auto,i%2?white:gold,s*(.08+.09*i),1.04,1.4,.065,.065,.05).rotation.z=.785
 for(let i=0;i<6;i++)block(auto,red,s*.547+.105*Math.sin(i*1.047),.815+.105*Math.cos(i*1.047),1.41,.12,.12,.08,ball)
 block(auto,gold,s*.547,.815,1.45,.13,.13,.08,ball)
}
batch(auto)
const skyline=group(scene)
for(let j=-1;j<=1;j++){
 const x=j*10
 block(skyline,0xd57247,x,5,-77,10,10,8)
 block(skyline,white,x,10,-77,9,10,9,ball)
 block(skyline,gold,x,15,-77,.4,3,.4)
 for(const s of [-1,1]){
 block(skyline,0xdc8459,x+s*5,9,-76,1.7,18,1.7,tube)
 for(let k=0;k<4;k++)block(skyline,white,x+s*5,8+k*3,-76,2.2,.55,2.2,tube)
 block(skyline,white,x+s*5,18,-76,2,3,2,ball)
 }
}
batch(skyline)
const cars=[red,blue,white,gold].map(c=>{
 const g=group(scene);shadow(g,2.35,4)
 block(g,c,0,.75,0,2,.93,3.7)
 block(g,0x213857,0,1.42,-.14,1.8,.65,2.3)
 block(g,c,0,1.78,-.14,1.85,.14,2.4)
 for(const s of [-1,1]){
 block(g,red,s*.69,.92,1.86,.5,.23,.05)
 for(const t of [-1,1])block(g,ink,s,.4,t*1.14,.74,.74,.23,tube).rotation.z=1.571
 }
 block(g,white,0,.76,1.86,.55,.2,.05);batch(g);return g
})
const stopMark=group(scene),person=group(stopMark)
block(person,blue,0,.9,0,.64,1.2,.46)
block(person,0xc67a44,0,1.74,0,.56,.62,.56,ball)
block(person,white,0,1.99,0,.56,.16,.56,tube)
block(person,blue,.51,1.6,0,.21,1,.22).rotation.z=-.48
for(const s of [-1,1])block(person,white,s*.18,.25,0,.21,.5,.25)
block(stopMark,gold,0,.04,0,2.6,.04,3,tube)
const arrow=block(stopMark,gold,0,3,0,1.3,1.4,1.3,new T.ConeGeometry(.5,1,6));arrow.rotation.x=Math.PI
const patrol=cars[0].clone()
scene.add(patrol)
const lamps=[-1,1].map(x=>block(patrol,x<0?red:blue,x*.39,1.94,0,.75,.24,.38))
const lamp=new T.PointLight(0xffdf99,38,14)
scene.add(lamp)
const bodyParts=auto.children.filter(m=>m.material===mats.get(green))
const roofParts=auto.children.filter(m=>m.material===mats.get(gold))
const paintMat=new T.MeshLambertMaterial(),roofMat=paintMat.clone()
bodyParts.forEach(m=>m.material=paintMat)
roofParts.forEach(m=>m.material=roofMat)
function resize(){
 cam.aspect=innerWidth/innerHeight;cam.fov=cam.aspect<.8?65:50;cam.updateProjectionMatrix()
 renderer.setPixelRatio(Math.min(devicePixelRatio,[.8,1.25,1.8][data.quality]));renderer.setSize(innerWidth,innerHeight)
}
window.addEventListener('resize',resize)
function hideGame(){running=false;renderer.domElement.hidden=true}
// Streets meet every 60 metres. Positive headings turn clockwise from north.
const P=auto.position,PI=Math.PI,{sin,cos,abs,hypot}=Math
const limit=(v,a,b)=>Math.max(a,Math.min(b,v))
const centre=v=>Math.round(v/60)*60
const offset=v=>abs(v-centre(v))
const streets=[-180,-120,-60,0,60,120,180]
const open=(x,z)=>abs(x)<186&&abs(z)<186&&Math.min(offset(x),offset(z))<6.55
const starts=[[0,37],[-60,-20],[60,-80],[120,100],[-120,95]]
let seed=786
function random(){seed=seed*16807%2147483647;return seed/2147483647}
function texture(w,h,paint){
 const c=document.createElement('canvas');c.width=w;c.height=h
 paint(c.getContext('2d'))
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t
}
const asphalt=texture(512,512,c=>{
 c.fillStyle='#57575a';c.fillRect(0,0,512,512)
 for(let i=0;i<95000;i++){
 c.fillStyle=random()<.5?'#221e1926':'#e1ddd21f';c.fillRect(random()*512,random()*512,1.6,1.6)
 }
 for(let i=0;i<10;i++){
 let x=random()*512,y=random()*512;c.strokeStyle='#21232a40';c.beginPath();c.moveTo(x,y)
 for(let j=0;j<13;j++)c.lineTo(x+=random()*8-3,y+=random()*6)
 c.stroke()
 }
})
asphalt.wrapS=asphalt.wrapT=T.RepeatWrapping;asphalt.repeat.set(40,40)
const road=block(scene,0xfafafa,0,-.1,0,600,.2,600)
road.material=new T.MeshLambertMaterial({map:asphalt})
const cityMesh=group(scene),facades=group(scene)
skyline.position.set(-30,0,47)
const storefrontGlass=texture(256,128,c=>{
 const grad=c.createLinearGradient(0,0,0,128)
 grad.addColorStop(0,'#0c161c');grad.addColorStop(.72,'#504036');grad.addColorStop(1,'#131b1e')
 c.fillStyle=grad;c.fillRect(0,0,256,128)
 for(const x of [0,167])for(const y of [32,57,82]){
 c.fillStyle='#1b1411';c.fillRect(x,y+17,89,6)
 for(let j=0;j<10;j++){
 c.fillStyle=['#9b5835','#d6a765','#375249','#78514c'][Math.floor(Math.random()*4)]
 c.fillRect(x+j*9,y+4,7,13)
 }
 }
 c.fillStyle='#c7eff220';c.beginPath();c.moveTo(0,0);c.lineTo(220,0);c.lineTo(70,128);c.lineTo(0,128);c.fill()
 c.fillStyle='#ffc672';c.fillRect(10,10,69,3);c.fillRect(174,10,69,3)
})
const shopNames=['چائے خانہ','KASHMIR BAKERS','لاہور بریانی','CITY MOTORS','پنجاب ہوٹل','AL NOOR','FRESH MART','دوا خانہ']
const signs=shopNames.map((name,i)=>new T.MeshBasicMaterial({map:texture(512,96,c=>{
 c.fillStyle=['#176656','#913629','#225375','#75442f'][i%4];c.fillRect(0,0,512,96)
 c.strokeStyle='#ffdf95';c.lineWidth=4;c.strokeRect(6,6,500,84)
 c.fillStyle='#ffefca';c.font='bold 54px sans-serif';c.textAlign='center';c.fillText(name,256,67,478)
})}))
const windows=0x354958,concrete=0xc0ad97
function tree(x,z){
 block(cityMesh,0x614433,x,2.3,z,.4,4.6,.4)
 for(let k=0;k<5;k++)block(cityMesh,[0x344d29,0x496931,0x668243][k%3],x+sin(k*2)*1.55,4.3+k*.55,z+cos(k*2)*1.55,4.6,4.4,4.6,ball)
}
function storefront(x,z,angle,tall){
 const g=group(facades,x,0,z);g.rotation.y=angle
 const h=7+3*Math.floor(random()*(tall?7:3)),index=Math.floor(random()*8)
 const hue=tall?0x8699a5:[0xc48662,0xd9b987,0xd7c7b0,0xa6634a,0x93a399][index%5]
 block(g,hue,0,h/2,-5,10,h,10)
 block(g,concrete,0,h,-5,10.2,.32,10.5)
 block(g,0x424447,2,h+1,-3,1.8,2,1.8,tube)
 block(g,0x262b2c,0,1.65,.04,8.9,3.3,.15)
 for(let j=-3;j<=3;j+=2)block(g,0x776854,j,1.6,.16,.1,3,.1)
 const sign=block(g,white,0,3.7,.16,9.5,1.3,.1);sign.material=signs[index]
 for(let j=0;j<10;j++)block(g,j%2?white:[red,green,blue][index%3],j-4.5,2.95,.83,1,.12,1.8).rotation.x=.23
 for(let y=5.65;y<h;y+=3){
 for(const j of [-3,0,3]){
 block(g,windows,j,y,.06,1.95,1.95,.12)
 block(g,concrete,j,y,.16,.09,2,.1)
 block(g,concrete,j,y-1,.17,2.3,.14,.42)
 }
 if(y>6&&!tall){
 block(g,concrete,0,y-1,.75,9,.22,1.55)
 for(let j=0;j<3;j++)block(g,ink,0,y-.8+j*.38,1.48,9,.065,.065)
 for(let j=-4;j<=4;j++)block(g,ink,j,y-.4,1.48,.055,1,.055)
 }
 }
 g.updateMatrix()
 for(const m of [...g.children]){
 m.updateMatrix();m.applyMatrix4(g.matrix);cityMesh.add(m)
 }
}
for(const x of streets)for(const z of streets){
 for(let i=10;i<52;i+=6)for(const d of [-1,1]){
 if(z<180)block(cityMesh,white,x+d*.16,.012,z+i,.08,.01,3.5)
 if(x<180)block(cityMesh,white,x+i,.012,z+d*.16,3.5,.01,.08)
 }
 if(x===180||z===180)continue
 block(cityMesh,concrete,x+30,.12,z+30,45,.24,45)
 const park=x===-180||x===-60&&z===-60
 if(park){
 block(cityMesh,0x78834c,x+30,.27,z+30,40,.1,40)
 if(x===-180)block(cityMesh,0x34849c,x+30,.34,z+30,22,.05,40)
 }else{
 for(const s of [-1,1])for(let j=-15;j<=15;j+=10){
 storefront(x+30+j,z+30+s*20,s>0?0:PI,x>=60)
 if(abs(j)<15)storefront(x+30+s*20,z+30+j,s*PI/2,x>=60)
 }
 }
 for(const s of [-1,1]){
 tree(x+30+s*21,z+30+s*13)
 tree(x+30+s*10,z+30-s*21)
 const a=x+30+s*21,b=z+30-s*18
 block(cityMesh,ink,a,3.5,b,.15,7,.15)
 block(cityMesh,ink,a+s,7,b,2,.15,.15)
 block(cityMesh,0xffe7a6,a+2*s,6.91,b,.84,.14,.4)
 for(let k=0;k<22;k++){
 const c=k%2?0x393934:0xeee0bc
 block(cityMesh,c,x+30+s*22.5,.14,z+9+k*2,.26,.28,2)
 block(cityMesh,c,x+9+k*2,.14,z+30+s*22.5,2,.28,.26)
 }
 }
}
for(let i=0;i<120;i++){
 const a=i*PI/60,h=9+random()*44
 block(cityMesh,0x8c8a86,235*sin(a),h/2,235*cos(a),16,h,16)
}
mats.get(0x262b2c).map=storefrontGlass;mats.get(0x262b2c).color.set(0xffffff)
for(const s of [-1,1]){
 block(cityMesh,0xae7d5d,190*s,1.5,0,2,3,380)
 block(cityMesh,0xae7d5d,0,1.5,190*s,380,3,2)
}
// Partition static geometry so distant streets are culled.
const chunks=new Map()
for(const mesh of [...cityMesh.children]){
 const id=Math.floor(mesh.position.x/90)+','+Math.floor(mesh.position.z/90)
 if(!chunks.has(id))chunks.set(id,group(scene))
 chunks.get(id).add(mesh)
}
for(const chunk of chunks.values())batch(chunk)
const sky=new T.Mesh(new T.SphereGeometry(160,32,16),new T.ShaderMaterial({
 side:T.BackSide,depthWrite:false,uniforms:{zenith:{value:new T.Color()},horizon:{value:new T.Color()}},
 vertexShader:'varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec3 dir;uniform vec3 zenith,horizon;
 void main(){vec3 v=normalize(dir);float a=max(0.,dot(v,normalize(vec3(.5,.23,-1.))));
 vec3 color=mix(horizon,zenith,smoothstep(-.09,.55,v.y));
 gl_FragColor=vec4(color+vec3(1.,.76,.42)*(pow(a,32.)*.35+pow(a,1800.)),1.);
 #include <colorspace_fragment>
 }`
}))
scene.add(sky)
scene.remove(facades)
scene.fog.density=.009
renderer.shadowMap.enabled=true
renderer.shadowMap.type=T.PCFShadowMap
sun.castShadow=true;scene.add(sun.target)
sun.shadow.mapSize.set(1024,1024)
Object.assign(sun.shadow.camera,{left:-48,right:48,top:48,bottom:-48,far:180})
sun.shadow.normalBias=.04
scene.traverse(m=>{if(m.isMesh){m.castShadow=m!==road;m.receiveShadow=true}})
mats.get(0xffe7a6).emissive.set(0xffbf60)
patrol.children.filter(m=>m.material===mats.get(red)).forEach(m=>m.material=mats.get(white))
for(const g of cars)for(const s of [-1,1])block(g,0xffe7a6,s*.66,.95,-1.87,.52,.21,.06)
const traffic=[]
for(let i=0;i<28;i++){
 const g=i<4?cars[i]:cars[i%4].clone()
 scene.add(g);traffic.push(g)
}
const people=[]
for(let i=0;i<70;i++){
 const g=group(scene)
 const tint=[0x853c35,white,0x2b5048,0x607997][i%4]
 block(g,tint,0,1,0,.47,.92,.31)
 block(g,0xa96d4a,0,1.65,0,.43,.5,.45,ball)
 block(g,ink,0,1.82,0,.46,.26,.46,ball)
 const legs=[-1,1].map(s=>block(g,ink,s*.13,.29,0,.18,.58,.18))
 people.push({g,legs})
}
let running=false,travel,fare,lives,onboard,trips,elapsed,speed,last,heading,follow,steering,cooldown,wide=false,animation
const held=new Set(),waypoints=[]
let motor,gain
function soundEngine(){
 if(data.mute||!window.AudioContext)return
 audio??=new AudioContext()
 if(!motor){
 motor=audio.createOscillator();motor.type='triangle'
 gain=audio.createGain();gain.gain.value=0;motor.connect(gain).connect(audio.destination);motor.start()
 }
 gain.gain.value=data.volume*.001
}
function begin(){
 resize();renderer.domElement.hidden=false
 travel=fare=elapsed=trips=speed=heading=follow=steering=cooldown=0
 lives=3;onboard=false
 const [x,z]=starts[city]
 P.set(x-3,0,z);stopMark.position.set(x-5,0,z-20)
 waypoints.length=0;patrol.position.set(P.x,0,z+24);patrol.visible=mode===1
 stopMark.visible=mode===0||mode===4;person.visible=true
 paintMat.color.set(data.paint||paints[data.vehicle])
 roofMat.color.set([gold,ink,blue,red,0xff3882,white][data.vehicle])
 scene.background=new T.Color([0x70cfff,0xff9961,0x142147][time])
 scene.fog.color.set([0xffefd6,0xffb375,0x182341][time])
 sun.intensity=[2.05,1.4,.15][time];scene.children[0].intensity=[1.86,1.25,.56][time]
 lamp.visible=time!==0
 sky.material.uniforms.zenith.value.set([0x297fca,0x945372,0x020616][time]);sky.material.uniforms.horizon.value.copy(scene.fog.color)
 sun.color.set([0xffedcf,0xff9654,0x92a9ff][time])
 renderer.shadowMap.enabled=data.quality>0&&time!==2
 mats.get(windows).emissive.set(time===2?0x855732:0)
 resume()
}
function resume(){
 held.clear();soundEngine()
 show('drive','<div class="hud">'+btn(icon(5),pauseRide,'','Pause')+'<div id="goal"></div><div id="score"></div></div><canvas id="radar" width="240" height="240"></canvas>'+btn(icon(36),()=>wide=!wide,'camera','Camera')+'<div class="keys"><span>'+btn(icon(1,3),()=>{},'','Left')+btn(icon(2,3),()=>{},'','Right')+'</span><b id="speed"></b><span>'+btn(icon(22,3),()=>{},'','Brake')+btn(icon(23,3),()=>{},'','Accelerate')+'</span></div>')
 ui.querySelectorAll('.keys button').forEach((b,i)=>{
 const key=['a','d','s','w'][i]
 b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);held.add(key)}
 b.onlostpointercapture=()=>held.delete(key)
 })
 cancelAnimationFrame(animation)
 running=true;last=performance.now();animation=requestAnimationFrame(frame)
}
function pauseRide(){
 if(!running)return
 running=false;if(gain)gain.gain.value=0;save()
 page('Paused',goldBtn('Resume',resume)+btn('Restart',begin)+btn('End ride',()=>finish(false))+btn('Home',home),resume)
}
function finish(win){
 running=false;if(gain)gain.gain.value=0
 if(win){fare+=300;if(mode===1)data.escaped++}
 data.coins+=fare
 data.scores.push({mode,m:Math.floor(travel),f:fare})
 data.scores.sort((a,b)=>b.m-a.m);data.scores.length=Math.min(10,data.scores.length);save()
 page(win?'Mission complete':'Ride over',icon(win?12:26,3)+Math.floor(travel)+' m · +'+fare+' coins'+goldBtn('Ride again',begin)+btn('Home',home))
}
const key=e=>({ArrowLeft:'a',ArrowRight:'d',ArrowUp:'w',ArrowDown:'s'}[e.key]||e.key.toLowerCase())
window.addEventListener('keydown',e=>{
 if(e.repeat)return
 if(e.key==='Escape'){if(running)pauseRide();else ui.querySelector('header button')?.click();return}
 if(!running)return
 if(key(e)==='c')wide=!wide
 if(key(e)===' ')e.preventDefault()
 held.add(key(e))
})
window.addEventListener('keyup',e=>held.delete(key(e)))
window.addEventListener('blur',pauseRide)
function bump(){
 if(cooldown>0)return
 cooldown=2;beep(88)
 if(mode!==4&&--lives===0)finish(false)
}
function step(dt){
 elapsed+=dt;cooldown-=dt
 const gas=held.has('w'),reverse=held.has('s'),hand=held.has(' ')
 const steer=Number(held.has('d'))-Number(held.has('a'))
 steering+=(steer-steering)*(1-Math.exp(-dt*(6+data.levels[1])))
 if(hand||(!gas&&!reverse)){
 const drag=hand?13:1.15+abs(speed)*.09
 speed=Math.sign(speed)*Math.max(0,abs(speed)-drag*dt)
 }else if(reverse)speed=Math.max(-6,speed-(speed>0?12+data.levels[2]*2:3)*dt)
 else speed=Math.min(23+data.levels[0],speed+(speed<0?10:7-speed*.23)*dt)
 heading+=steering*limit(speed*.17,-1.4,1.4)*(hand?1.55:1)*dt
 const dx=sin(heading)*speed*dt,dz=-cos(heading)*speed*dt
 const oldX=P.x,oldZ=P.z
 if(open(P.x+dx,P.z))P.x+=dx
 if(open(P.x,P.z+dz))P.z+=dz
 const distance=hypot(P.x-oldX,P.z-oldZ)
 if(distance<abs(speed)*dt*.55)speed*=.72
 travel+=distance;data.meters+=distance
 if(motor)motor.frequency.value=48+abs(speed)*4
 for(let i=0;i<traffic.length;i++){
 const g=traffic[i],s=i%2?1:-1,axis=streets[Math.floor(i/4)]
 const ahead=i%4<2?(P.z-g.position.z)*s:(P.x-g.position.x)*s
 const lateral=i%4<2?abs(P.x-axis-s*3):abs(P.z-axis+s*3)
 if(elapsed<=dt)g.userData.clock=0
 if(!(ahead>3&&ahead<9&&lateral<2&&abs(speed)<7))g.userData.clock+=dt
 const v=((g.userData.clock*8+i*103+210)%420-210)*s
 if(i%4<2)g.position.set(axis+s*3,0,v)
 else g.position.set(v,0,axis-s*3)
 g.rotation.y=(i%4<2?0:PI/2)+(s<0?PI:0)
 g.visible=g.position.distanceTo(P)<105
 if(g.position.distanceTo(P)<2.5&&abs(speed)>1&&cooldown<=0){speed*=-.24;bump();if(!running)return}
 }
 if(stopMark.visible&&P.distanceTo(stopMark.position)<4.3&&abs(speed)<7){
 if(onboard){fare+=100;trips++}else data.rides++
 onboard=!onboard;person.visible=!onboard;beep(onboard?680:950)
 if(mode===0&&trips===3)return finish(true)
 do{
 const x=streets[1+Math.floor(random()*5)],z=streets[1+Math.floor(random()*5)]
 stopMark.position.set(x+5,0,z+21)
 }while(P.distanceTo(stopMark.position)<55||P.distanceTo(stopMark.position)>235)
 }
 if(!stopMark.visible)fare=Math.floor(travel/50)*10
 if(mode===1){
 const q=patrol.position
 if(!waypoints.length||waypoints.at(-1).distanceTo(P)>1)waypoints.push(P.clone())
 const dest=waypoints[0],dir=dest.clone().sub(q)
 patrol.rotation.y=Math.atan2(dir.x,dir.z)
 const advance=Math.min(dir.length(),dt*(elapsed<2?5:12))
 q.addScaledVector(dir.normalize(),advance)
 if(q.distanceTo(dest)<.3)waypoints.shift()
 lamps.forEach((m,i)=>m.visible=Math.floor(elapsed*6)%2===i)
 if(q.distanceTo(P)<2.6)return finish(false)
 if(travel>=500)return finish(true)
 }
 if(mode===3){
 if(travel>=500)return finish(true)
 if(elapsed>=30)return finish(false)
 }
}
function radar(){
 const c=document.querySelector('#radar').getContext('2d')
 c.fillStyle='#273534';c.fillRect(0,0,240,240)
 c.save();c.translate(120,120);c.rotate(-heading)
 c.scale(1.35,1.35);c.translate(-P.x,-P.z)
 c.fillStyle='#89928e'
 for(const x of streets){c.fillRect(x-7,-187,14,374);c.fillRect(-187,x-7,374,14)}
 for(const g of traffic)if(g.visible){c.fillStyle='#eee';c.fillRect(g.position.x-1.5,g.position.z-1.5,3,3)}
 if(stopMark.visible||patrol.visible){
 const diff=(patrol.visible?patrol:stopMark).position.clone().sub(P).clampLength(0,80)
 c.fillStyle=patrol.visible?'#ff4635':'#ffcd11';c.beginPath();c.arc(P.x+diff.x,P.z+diff.z,6,0,2*PI);c.fill()
 }
 c.restore();c.fillStyle='white';c.beginPath();c.moveTo(120,104);c.lineTo(131,132);c.lineTo(120,127);c.lineTo(109,132);c.fill();c.stroke()
}
function frame(now){
 if(!running)return
 const dt=limit((now-last)/1000,0,.12);last=now
 for(let t=dt;t>0&&running;t-=.016)step(Math.min(t,.016))
 if(!running)return
 auto.rotation.order='YXZ';auto.rotation.y=-heading;auto.rotation.z=steering*speed*.003
 auto.rotation.x=.003*sin(travel*3)
 follow+=(heading-follow)*(1-Math.exp(-dt*6))
 const back=wide?12:8.2
 let d=back
 for(let r=1;r<back;r+=.45){
 const x=P.x-sin(follow)*r,z=P.z+cos(follow)*r
 if(Math.min(offset(x),offset(z))>9){d=r-.5;break}
 }
 cam.position.set(P.x-sin(follow)*d,(wide?6:3.9)+Math.max(0,6-d)*.42,P.z+cos(follow)*d)
 cam.lookAt(P.x+sin(follow)*4,1.45,P.z-cos(follow)*4)
 cam.fov=(cam.aspect<.8?74:57)+abs(speed)*.27;cam.updateProjectionMatrix()
 sun.target.position.copy(P);sun.position.set(P.x+35,time===1?24:55,P.z+24)
 lamp.position.set(P.x+sin(heading)*4,1.4,P.z-cos(heading)*4)
 arrow.position.y=3+.18*sin(elapsed*4)
 people.forEach(({g,legs},i)=>{
 const x=streets[i%7]+(i%2?8.8:-8.8),z=-150+60*(i%6)+19*sin(elapsed*.07+i*39)
 g.position.set(x,.24,z);g.visible=g.position.distanceTo(P)<55
 if(g.visible)legs.forEach((leg,j)=>leg.rotation.x=sin(elapsed*6+j*PI)*.42)
 })
 const dist=P.distanceTo(stopMark.position)
 const task=stopMark.visible?(dist<5&&abs(speed)>=7?'Slow down':(onboard?'Drop off':'Pick up')+' · '+Math.round(dist)+' m')+(mode===0?' · '+trips+'/3':''):mode===2?Math.floor(travel)+' m':(mode===1?'Escape':'Time trial · '+Math.ceil(30-elapsed)+'s')+' · '+Math.ceil(500-travel)+' m'
 document.querySelector('#goal').textContent=task
 document.querySelector('#score').textContent=(mode===4?'':'♥'.repeat(lives))+' +'+fare
 document.querySelector('#speed').textContent=(speed<0?'R ':'')+Math.round(abs(speed)*3.6)+' km/h'
 sky.position.copy(cam.position);radar();renderer.render(scene,cam);animation=requestAnimationFrame(frame)
}
