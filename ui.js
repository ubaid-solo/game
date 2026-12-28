const ui=document.querySelector('#ui')
const data={coins:2500,owned:[0],vehicle:0,paint:'',rides:0,meters:0,escaped:0,claimed:[],scores:[],day:0,volume:65,quality:1,levels:[0,0,0],...JSON.parse(localStorage.rushSave||'{}')}
function save(){localStorage.rushSave=JSON.stringify(data)}
let audio,screenName,mode=0,city=0,time=0,engine=false
function beep(hz){
 if(data.mute||!window.AudioContext)return
 audio??=new AudioContext()
 const osc=audio.createOscillator(),v=audio.createGain()
 osc.frequency.value=hz;v.gain.value=data.volume*.001;v.gain.exponentialRampToValueAtTime(.0001,audio.currentTime+.18)
 osc.connect(v).connect(audio.destination);osc.start();osc.stop(audio.currentTime+.2)
}
const modes=['Career','Police Chase','Endless','Time Trial','Free Ride']
const maps=['Old City','Badshahi','Fort','Gulberg','Canal']
const vehicles=['Classic','City','Royal','Racer','Truck Art','Electric']
const prices=[0,1200,3000,2000,2200,3500]
const paints=['#00854a','#f4b600','#143fb5','#da172c','#fa3185','#d2f4ff']
const payouts=[100,150,200,250,300,400,700]
const icon=(n,s=1.5)=>'<i style="background-size:832% 520%;background-position:'+((114+n%8*194-95)/1396*100)+'% '+((112+Math.floor(n/8)*194-95)/802*100)+'%;'+(s?'width:'+s+'em;height:'+s+'em':'')+'"></i>'
function sprite(file,n,w=5){
 const [cols,rows,ratio]={vehicles:[4,4,1.33],city:[5,5,1],people:[6,4,1]}[file]
 return '<span class="sprite" style="width:'+w+'em;height:'+w/ratio+'em;background:url(design/'+file+'.png) '+(n%cols*100/(cols-1))+'% '+(Math.floor(n/cols)*100/(rows-1))+'%/'+cols*100+'% '+rows*100+'%"></span>'
}
const actions=[]
function btn(label,fn,cls='',name=''){
 return '<button '+(name?'aria-label="'+name+'" ':'')+'class="'+cls+'" '+(fn?'data-id="'+(actions.push(fn)-1)+'"':'disabled')+'>'+label+'</button>'
}
ui.onclick=e=>{
 const el=e.target.closest('button[data-id]')
 if(el){actions[el.dataset.id]();beep(420)}
}
const money=()=>'<div class="pill">'+icon(8,1.35)+data.coins.toLocaleString('en-US')+'</div>'
function show(name,html){
 screenName=name;ui.className=name;ui.innerHTML=html;ui.scrollTop=0
}
function home(){
 actions.length=0
 if(engine)hideGame()
 show('home','<nav>'+money()+btn(icon(data.mute?35:34,0),()=>{data.mute=!data.mute;save();home()},'',data.mute?'Enable sound':'Mute sound')+btn(icon(32,0),settings,'','Settings')+'</nav><aside>'+
 btn(icon(10,2.25)+'<span>Daily <br>Reward</span>',daily)+btn(icon(12,2.15)+'<span>Leaderboard</span>',leaderboard)+btn(icon(13,2.12)+'Missions',missions)+'</aside><footer>'+
 btn('<svg viewBox="0 0 24 24"><path d="M22 3l-5 5-3-1-1-3 4-4a7 7 0 0 0-8 9L1 17a3.5 3.5 0 0 0 5 5l8-9A7 7 0 0 0 22 3Z"/></svg>Garage',garage)+btn('<span class="triangle"></span>Play',selectMode,'gold')+btn('<svg viewBox="0 0 24 24"><path d="M4 2h16l3 6q-1 5-5.5 2-3 3-5.5 0-3 3-5.5 0Q2 13 1 8ZM3 13h3v6h6v-6h9v9H3Z"/></svg>Shop',shop)+'</footer>')
}
function page(title,content,back=home){
 show('page','<header>'+btn(icon(1),back,'','Back')+'<h2>'+title+'</h2>'+money()+'</header><article>'+content+'</article>')
}
const row=items=>'<div class="row">'+items.join('')+'</div>'
const goldBtn=(text,fn)=>btn(text,fn,'gold')
function daily(){
 const today=Math.floor(Date.now()/86400000),ready=data.last!==today
 const index=ready?(data.last===today-1?data.day%7:0):data.day-1
 page('Daily Rewards',row(payouts.map((p,i)=>'<div class="card">Day '+(i+1)+icon(i===6?10:8,2)+'<b>'+p+'</b>'+(i<index||i===index&&!ready?'✓':i===index?'Today':'—')+'</div>'))+goldBtn(ready?'Claim '+payouts[index]:'Claimed today',ready&&(()=>{data.coins+=payouts[index];data.day=index+1;data.last=today;save();daily()})))
}
function leaderboard(){
 page('Leaderboard',icon(12,3)+'Best rides on this device'+(data.scores.map((s,i)=>'<div>#'+(i+1)+' · '+modes[s.mode]+' · <b>'+s.m+' m</b> · '+s.f+' coins</div>').join('')||'<small>Finish a ride to set your first score.</small>')+goldBtn('Play',selectMode))
}
function missions(){
 page('Missions',[['Pick up 3 riders',data.rides,3,200],['Drive 2 km',Math.floor(data.meters),2000,300],['Escape police',data.escaped,1,500]].map(([label,value,target,bonus],i)=>row([icon([13,27,29][i]),label,'<progress value="'+value+'" max="'+target+'"></progress>',data.claimed.includes(i)?'✓ Claimed':value<target?Math.floor(value)+' / '+target:goldBtn('Claim '+bonus,()=>{data.claimed.push(i);data.coins+=bonus;save();missions()})])).join('')+goldBtn('Play',selectMode))
}
function shop(){
 page('Shop',row(vehicles.map((name,i)=>{
 const own=data.owned.includes(i),active=i===data.vehicle
 return '<div class="card">'+name+sprite('vehicles',i,6)+btn(active?'Equipped':own?'Equip':icon(8)+prices[i],!active&&(own||data.coins>=prices[i])&&(()=>{
 if(!own){data.coins-=prices[i];data.owned.push(i)}
 data.vehicle=i;data.paint='';save();shop()
 }),active?'':'gold')+'</div>'
 }))+btn('Garage',garage))
}
function garage(){
 const i=data.vehicle
 page('Garage',vehicles[i]+sprite('vehicles',i,8)+'Body paint'+row(paints.map((color,j)=>btn('<span style="background:'+color+';width:1.5em;height:1.5em;border-radius:40%">'+((data.paint||paints[i])===color?'✓':'')+'</span>',()=>{data.paint=color;save();garage()},'','Paint '+['green','yellow','blue','red','pink','white'][j])))+row([btn('Shop',shop),btn('Upgrades',upgrades),goldBtn('Play',selectMode)]))
}
function upgrades(){
 page('Upgrades',['Speed','Handling','Brakes'].map((title,i)=>row([icon([26,21,22][i]),title,'<b>'+data.levels[i]+'/3</b>',goldBtn(data.levels[i]===3?'Max':'Upgrade 500',data.levels[i]<3&&data.coins>=500&&(()=>{data.levels[i]++;data.coins-=500;save();upgrades()}))])).join(''),garage)
}
function settings(){
 page('Settings',row([btn(icon(data.mute?35:34)+(data.mute?'Sound off':'Sound on'),()=>{data.mute=!data.mute;save();settings()}),'<input aria-label="Volume" type="range" value="'+data.volume+'">'])+'Graphics'+row(['Low','Medium','High'].map((label,i)=>btn(label,()=>{data.quality=i;save();settings()},i===data.quality?'gold':'')))+btn('How to play',()=>guide(settings,settings))+goldBtn('Done',home))
 ui.querySelector('input').onchange=e=>{data.volume=+e.target.value;data.mute=!data.volume;save();settings();beep(620)}
}
function selectMode(){
 page('Mode select',row(modes.map((m,i)=>btn(icon([12,29,27,26,31][i],3)+m,()=>{mode=i;time=i===1?2:0;selectMap()},'card'))))
}
function selectMap(){
 page('Map select',row(maps.map((m,i)=>btn(sprite('city',[3,0,2,4,13][i],4)+m,()=>{city=i;selectMap()},'card '+(i===city?'gold':''))))+row(['Day','Sunset','Night'].map((m,i)=>btn(icon(i===2?39:38)+m,()=>{time=i;selectMap()},time===i?'gold':'')))+goldBtn('Start',()=>data.cityTrained?launch():guide(launch,selectMap)),selectMode)
}
function guide(next,back){
 page('How to play',row([icon(1),'Steer with arrows or A / D',icon(2)])+'Hold W or ↑ for gas, S or ↓ to brake and reverse. Hold left or right to turn. Space for handbrake. C changes camera.'+row([sprite('people',22,2),'Pick up a rider',sprite('people',23,2),'Drop off for 100 coins'])+'Slow down inside the beacon. Follow the gold dot on the map. Esc pauses.'+goldBtn('Got it',()=>{data.cityTrained=true;save();next()}),back)
}
function load(src){
 return new Promise((resolve,reject)=>{const s=document.createElement('script');s.src=src;s.onload=resolve;s.onerror=reject;document.body.append(s)})
}
async function launch(){
 show('page','<article>'+sprite('vehicles',data.vehicle,8)+'Loading…</article>')
 try{
 if(!engine){if(!window.THREE)await load('three.min.js');await load('game.js');if(typeof begin!=="function")throw Error("Game unavailable");engine=true}
 begin()
 }catch(e){console.error(e);page('Ride unavailable','Enable WebGL and reload to drive.'+btn('Reload',()=>location.reload()))}
}
home()
