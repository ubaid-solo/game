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
block(scene,0x656679,0,-.06,-50,15,.12,160)
const flag=new T.ConeGeometry(.5,1,4),street=group(scene)
const buildingColors=[0xffbb71,0xe57655,0x63c5bb,0xffda91,0xe38c68,0xffcd87]
for(let i=0;i<12;i++){
 const z=8-i*8
 for(const s of [-1,1]){
 const x=s*10.8,h=6+(i*7+s+5)%5,c=buildingColors[(i+s+6)%6],accent=[red,green,blue,gold][(i+s+4)%4]
 block(street,0xe4bf9b,s*6.7,.1,z,3,.2,8)
 for(let j=0;j<8;j++)block(street,j%2?ink:gold,s*5.25,.14,z+j-3.5,.32,.28,1)
 block(street,white,s*5,.009,z,.12,.01,8)
 for(let j=0;j<2;j++)block(street,white,s*1.5,.01,z-j*4,.11,.01,2)
 block(street,c,x,h/2,z,6,h,7.9)
 block(street,white,x,h,z,6.45,.28,8)
 block(street,ink,s*7.75,1.5,z,.2,3,6.9)
 for(let j=-1;j<=1;j++){
 block(street,0x305274,s*7.77,5,z+j*2.35,.18,1.85,1.3)
 block(street,white,s*7.67,5,z+j*2.35,.14,1.85,.09)
 block(street,white,s*7.67,4,z+j*2.35,.42,.17,1.6)
 }
 if(h>7)for(let j=-1;j<=1;j++)block(street,0x365775,s*7.75,7.1,z+j*2.35,.2,1.3,1.4)
 for(let j=0;j<12;j++){
 const a=j%2?white:accent
 block(street,a,s*6.94,2.96,z+j*.6-3.3,1.9,.14,.6).rotation.z=s*.26
 block(street,a,s*6.05,2.56,z+j*.6-3.3,.1,.34,.6)
 }
 label(street,['CHAI','لاہور','KARAHI','چائے','BAZAAR','HOTEL'][(i+s+6)%6],['#b32d22','#007763','#174482'][(i+s+3)%3],'white',s*7.53,3.52,z,6.9,.84,-s*1.571)
 if(i%2===0){
 block(street,0x73432d,s*5.96,2,z-3.7,.32,4,.32)
 for(let j=0;j<4;j++)block(street,[0x348755,0x63ad3d,0x90c935,0x67b635][j],s*5.95+Math.sin(j*2),4+j*.47,z-3.7+Math.cos(j*2),2.65,2.6,2.55,ball)
 }else{
 block(street,ink,s*5.6,3,z-3.8,.14,6,.14)
 block(street,ink,s*4.91,6,z-3.8,1.55,.13,.14)
 block(street,white,s*4.3,5.88,z-3.8,.68,.16,.35)
 }
 }
 if(i%3===2)for(let j=-15;j<=15;j++){
 const y=5.8+j*j*.007
 block(street,ink,j*.5,y,z,.54,.035,.04).rotation.z=j*.028
 block(street,[red,blue,gold,green,white][(j+15)%5],j*.5,y-.25,z,.46,.57,.04,flag).rotation.x=Math.PI
 }
}
batch(street)
const next=street.clone();scene.add(next)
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
for(let i=0;i<35;i++)block(skyline,0xffffff,Math.sin(i*31)*64,16+Math.cos(i*2)*5,-65,14,4,6,ball)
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
let running=false,lane,travel,fare,lives,onboard,trips,elapsed,speed,gas,brake,last,policeGap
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
const place=(g,l,z)=>g.position.set(l*3,0,z)
function resize(){
 cam.aspect=innerWidth/innerHeight;cam.fov=cam.aspect<.8?65:50;cam.updateProjectionMatrix()
 renderer.setPixelRatio(Math.min(devicePixelRatio,[.8,1.25,1.8][data.quality]));renderer.setSize(innerWidth,innerHeight)
}
window.addEventListener('resize',resize)
function hideGame(){running=false;renderer.domElement.hidden=true}
function begin(){
 resize();renderer.domElement.hidden=false
 travel=lane=fare=elapsed=trips=0;lives=3;onboard=false;speed=12;policeGap=6
 place(auto,0,0);place(stopMark,-1,-22)
 cars.forEach((g,i)=>{place(g,[1,0,-1,1][i],-12-i*21);g.userData.hit=false})
 patrol.visible=mode===1;place(patrol,0,6)
 stopMark.visible=mode===0||mode===4;person.visible=true
 paintMat.color.set(data.paint||paints[data.vehicle])
 roofMat.color.set([gold,ink,blue,red,0xff3882,white][data.vehicle])
 scene.background=new T.Color([0x70cfff,0xff9961,0x142147][time])
 scene.fog.color.set([0xffefd6,0xffb375,0x182341][time])
 sun.intensity=[2.05,1.4,.15][time];scene.children[0].intensity=[1.86,1.25,.56][time]
 lamp.visible=time!==0
 applyDistrict()
 skyline.visible=city!==3
 resume()
}
function resume(){
 gas=brake=false
 show('drive','<div class="hud">'+btn(icon(5),pauseRide,'','Pause')+'<div id="goal" class="card"></div><div id="score" class="card"></div></div><div class="keys"><span>'+btn(icon(1,3),()=>steer(-1),'','Left')+btn(icon(2,3),()=>steer(1),'','Right')+'</span><b class="card" id="speed"></b><span>'+btn(icon(22,3),()=>{},'','Brake')+btn(icon(23,3),()=>{},'','Accelerate')+'</span></div>')
 for(const b of ui.querySelectorAll('.keys span:last-child button')){
 const hold=v=>{if(b.ariaLabel==='Brake')brake=v;else gas=v}
 b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);hold(true)}
 b.onlostpointercapture=()=>hold(false)
 }
 running=true;last=performance.now();requestAnimationFrame(frame)
}
function pauseRide(){
 if(!running)return
 running=false;save()
 page('Paused',goldBtn('Resume',resume)+btn('Restart',begin)+btn('End ride',()=>finish(false))+btn('Home',home),resume)
}
function finish(win){
 running=false
 if(win){fare+=300;if(mode===1)data.escaped++}
 data.coins+=fare
 data.scores.push({mode,m:Math.floor(travel),f:fare})
 data.scores.sort((a,b)=>b.m-a.m);data.scores.length=Math.min(10,data.scores.length);save()
 page(win?'Mission complete':'Ride over',icon(win?12:26,3)+Math.floor(travel)+' m · +'+fare+' coins'+goldBtn('Ride again',begin)+btn('Home',home))
}
function steer(d){if(running)lane=Math.max(-1,Math.min(1,lane+d))}
window.addEventListener('keydown',e=>{
 if(e.repeat)return
 if(e.key==='Escape'){if(running)pauseRide();else ui.querySelector('header button')?.click();return}
 if(!running)return
 if(['ArrowLeft','KeyA'].includes(e.code))steer(-1)
 if(['ArrowRight','KeyD'].includes(e.code))steer(1)
 if(['ArrowUp','KeyW'].includes(e.code))gas=true
 if(['ArrowDown','KeyS'].includes(e.code))brake=true
})
window.addEventListener('keyup',e=>{
 if(['ArrowUp','KeyW'].includes(e.code))gas=false
 if(['ArrowDown','KeyS'].includes(e.code))brake=false
})
window.addEventListener('blur',pauseRide)
function step(dt){
 elapsed+=dt
 const target=brake?6:Math.min(22,12+travel/170)+(gas?7:0)+data.levels[0]
 speed+=(target-speed)*dt*(brake?4+data.levels[2]:2)
 travel+=dt*speed;data.meters+=dt*speed
 auto.position.x+=(lane*3-auto.position.x)*(1-Math.exp(-(10+data.levels[1]*2)*dt))
 const hit=g=>Math.abs(g.position.x-auto.position.x)<1.68
 for(const g of cars){
 g.position.z+=dt*(speed-4)
 if(g.position.z>10){place(g,Math.floor(Math.random()*3)-1,g.position.z-84);g.userData.hit=false}
 if(!g.userData.hit&&Math.abs(g.position.z)<2.7&&hit(g)){
 g.userData.hit=true;beep(95);speed=6;policeGap-=1.6
 if(mode!==4&&--lives===0)return finish(false)
 }
 }
 if(stopMark.visible){
 stopMark.position.z+=dt*speed
 if(stopMark.position.z>1.5||(Math.abs(stopMark.position.z)<1.5&&hit(stopMark))){
 if(stopMark.position.z<=1.5){
 if(onboard){fare+=100;trips++}else data.rides++
 onboard=!onboard;person.visible=!onboard;beep(onboard?680:950)
 if(mode===0&&trips>=3)return finish(true)
 }
 const lanes=[-1,0,1].filter(l=>!cars.some(g=>g.position.x===l*3&&Math.abs(g.position.z+45*(1-4/speed))<7))
 place(stopMark,lanes[Math.floor(Math.random()*lanes.length)],-45)
 }
 }else fare=Math.floor(travel/50)*10
 if(mode===1){
 policeGap=Math.min(7,policeGap+(speed-13)*dt*.12)
 patrol.position.x+=(auto.position.x-patrol.position.x)*dt*2
 patrol.position.z=policeGap
 lamps.forEach((m,i)=>m.visible=(Math.floor(elapsed*6)%2===i))
 if(policeGap<2.6)return finish(false)
 if(travel>=500)return finish(true)
 }
 if(mode===3){
 if(travel>=500)return finish(true)
 if(elapsed>=30)return finish(false)
 }
 const task=[(onboard?'Drop off':'Pick up')+' '+(stopMark.position.x<0?'←':stopMark.position.x>0?'→':'↑')+' '+Math.max(0,Math.ceil(-stopMark.position.z))+' m · '+trips+'/3','Escape '+Math.ceil(500-travel)+' m · Gap '+policeGap.toFixed(1)+' m',Math.floor(travel)+' m',Math.ceil(500-travel)+' m · '+Math.ceil(30-elapsed)+' s','Free ride · '+(onboard?'Drop off':'Pick up')][mode]
 document.querySelector('#goal').textContent=task
 document.querySelector('#score').textContent=(mode===4?'': '♥'.repeat(lives))+' +'+fare
 document.querySelector('#speed').textContent=Math.round(speed*3.6)+' km/h'
}
function frame(now){
 if(!running)return
 const dt=Math.min(.08,(now-last)/1000);last=now
 step(dt)
 if(!running)return
 auto.rotation.y=(auto.position.x-lane*3)*.08
 auto.position.y=.014*Math.sin(now*.006)
 arrow.position.y=3+.18*Math.sin(now*.004)
 street.position.z=(travel+city*16)%96;next.position.z=street.position.z-96
 districts[city][0].position.z=street.position.z;districts[city][1].position.z=next.position.z
 lamp.position.set(auto.position.x,2,-3)
 cam.position.set(auto.position.x*.55,mode===1?6:4.3,mode===1?13:9)
 cam.rotation.x=mode===1?-.32:-.22
 renderer.render(scene,cam);requestAnimationFrame(frame)
}

// Reuse the street loop with a distinct roadside and skyline for each district.
const districts=maps.map((_,index)=>{
 const g=group(scene)
 for(let i=0;i<12;i++){
 const z=8-i*8
 for(const side of [-1,1]){
 const x=side*7
 if(index===0){
 block(g,0xa05520,x,.55,z,1,1,2)
 for(let k=-2;k<=2;k++)block(g,k%2?gold:red,x,1.2,z+k*.37,.46,.46,.46,ball)
 }else if(index===1){
 block(g,0xb75133,x,2,z,1,4,8)
 block(g,white,x,4.2,z,1.25,.3,8)
 block(g,0xe29561,x,5,z,1.45,10,1.45,tube)
 block(g,white,x,10,z,2.3,3,2.3,ball)
 }else if(index===2){
 block(g,0xbe7243,x,3,z,1.2,6,8)
 for(let k=0;k<4;k++)block(g,0xe69455,x,6.35,z+k*2-3,1.2,.9,1.2)
 block(g,0x8b4428,x,4,z,2,8,2,tube)
 }else if(index===3){
 const h=10+i%4*3
 block(g,0x285989,x,h/2,z,1,h,7.9)
 for(let j=1;j<h;j+=1.6)block(g,0x9bc7dd,x,j,z,1.2,.16,8)
 for(let j=-3;j<=3;j+=2)block(g,0xb9dced,x,h/2,z+j,1.16,h,.15)
 }else{
 block(g,0x129ac5,x,.27,z,2.7,.1,8)
 block(g,white,x,.34,z,.13,.02,4)
 block(g,0x4a983a,x,4,z,3,7,3,ball)
 }
 }
 }
 batch(g)
 const copy=g.clone();scene.add(copy)
 return [g,copy]
})
function applyDistrict(){
 districts.forEach((pair,i)=>pair.forEach(g=>g.visible=i===city))
}
