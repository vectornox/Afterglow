const cv=document.querySelector('canvas'),c=cv.getContext('2d'),pi=Math.PI,T=2*pi,ink='#0b1028',cream='#fff6da',gold='#ffd68d',red='#ff503b',colors=['#fff5cf','#fd99b9','#82ecff','#a4ffbb'],names=['Pip','Dot','Blu','Pea'],rand=Math.random,hyp=Math.hypot
let W,H,S,X,Y,t=0,portrait,buttons=[],sounds=true,audio,room,joining=false,msg='',until=0,me=0,mode='title',g,keys={},stick,press=0,local=false,best=0,fx=[],shake=0,lastEvent='',lastTick='',channel,peer={},id=Math.random().toString(36).slice(2),remote={},pending=false
function at(x,y,s,a,f){c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);f();c.restore()}
function paint(fill,b=0,line=ink){if(fill){c.fillStyle=fill;c.fill()}if(b){c.lineWidth=b;c.strokeStyle=line;c.stroke()}}
function oval(x,y,w,h,f,b,l){c.beginPath();c.ellipse(x,y,w,h,0,0,T);paint(f,b,l)}
function box(x,y,w,h,r,f,b,l){c.beginPath();c.roundRect(x-w/2,y-h/2,w,h,r);paint(f,b,l)}
function line(x,y,u,v,b,f){c.beginPath();c.moveTo(x,y);c.lineTo(u,v);paint(null,b,f)}
function star(x,y,r,f,n=4){c.beginPath();for(let i=0;i<2*n;i++){let a=i*pi/n,k=i%2?r*.33:r;c.lineTo(x+k*Math.sin(a),y-k*Math.cos(a))}c.closePath();paint(f)}
const $=x=>document.getElementById(x),sin=Math.sin,cos=Math.cos,clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),tau=T
let bg=document.createElement('canvas'),cw,ch,scale,level=0,letters=0,high=0,seed=42,scroll=0
function rng(){seed=seed*16807%2147483647;return seed/2147483647}
function glow(x,y,r,f){let h=c.createRadialGradient(x,y,0,x,y,r);h.addColorStop(0,f);h.addColorStop(1,f.slice(0,7)+'00');oval(x,y,r,r,h)}
function poly(f,...a){c.beginPath();for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1]);c.closePath();paint(f)}
function gradient(y,h,...a){let b=c.createLinearGradient(0,y,0,h);a.forEach((v,i)=>b.addColorStop(i/(a.length-1),v));return b}
function pine(x,y,h,f){line(x,y,x,y-h,h*.018,f);for(let j=1;j<15;j++){let v=h*j/16,w=(.06+j*.009)*h;for(let k of [-1,1]){let b=y-h+v;poly(f,x,b-h*.12,x+k*w*(.55+rng()*.55),b+h*.06,x+k*w*.34,b+h*.038,x,b+h*.07)}}}
function resize(){
let d=Math.min(2,devicePixelRatio);cw=cv.clientWidth;ch=cv.clientHeight;cv.width=cw*d;cv.height=ch*d;portrait=cw<ch;W=1000;H=600;scale=Math.min(cw/W,ch/710);X=cw/2;Y=ch/2
scenery()
}
function scenery(){
seed=438;let w=cv.width,h=cv.height,home=mode==='title',mx=home?(portrait?.52:.747):.56,my=home?(portrait?.21:.32):.27,base=portrait&&home?.41:.67
let a=mx*w,b=my*h,r=Math.min(w,h)*(home?.134:.125),ground=h*base
c.setTransform(1,0,0,1,0,0)
let palette=[['#131537','#374977','#cb7fa6'],['#081d37','#136378','#72d9bf'],['#140f37','#623c88','#fc9995'],['#11183e','#315399','#ffc078'],['#211438','#a34e74','#ffbb75']][level%5]
c.fillStyle=gradient(0,ground,...palette);c.fillRect(0,0,w,h)
for(let i=0;i<190;i++){let x=rng()*w,y=rng()*ground;glow(x,y,w*.09,'#a581fa0b')}
for(let i=0;i<1000;i++){let x=rng()*w,y=rng()*ground;oval(x,y,rng()*1.7,1,'#fff7da88')}
glow(a,b,r*3.3,'#ffbe86ad');glow(a,b,r*1.48,'#fff3bbcc');oval(a,b,r,r,gradient(b-r,b+r,'#fffee0','#ffd296'))
for(let j=0;j<4;j++)oval(a,b,r*(1.06+.14*j),r*(1.06+.14*j),null,1,'#ffe6ad50')
for(let j=0;j<25;j++){let x=rng()*w,y=ground*(.4+.56*rng());for(let k=0;k<15;k++)oval(x+rng()*w*.18,y-rng()*h*.02,w*.06*rng(),h*.007,'#ffd3cc14')}
for(let l=0;l<4;l++){let f=['#815486','#543f74','#302e5a','#191e41'][l],last=0
for(let i=0;i<=500;i++){let x=i*w/500,y=ground-ground*(.31-.066*l)*(.9+.27*sin(i*.051+l*8)+.32*cos(i*.027+l*4)+.1*sin(i*.134)+.05*rng());c.fillStyle=f;c.fillRect(x,y,w/500+1,ground-y);if(l>0)pine(x,y+4,(.008+rng()*.04)*l*ground,f)}}
c.fillStyle=gradient(ground,h,'#825788','#1c2855','#080f27');c.fillRect(0,ground,w,h-ground)
for(let i=0;i<1600;i++){let v=rng(),x=rng()*w,y=ground+v*(h-ground);line(x,y,x+w*.045*rng(),y,rng()*3,Math.abs(x-a)<r*(.23+rng()+v)?'#ffdc9b7c':'#aea2ff22')}
for(let k of [0,1])for(let i=0;i<32;i++){let u=rng()*.25,x=w*(k?1-u:u);pine(x,ground+ground*(.09-u*.3),ground*(.9-3*u)*rng(),'#0c1632')}
if(home){
let y=ground+.12*h
for(let i=0;i<300;i++){let x=w*i/300,z=y+Math.min(.24,Math.pow((x-a)/w,2)*4)*h+rng()*9;c.fillStyle='#090f25';c.fillRect(x,z,w/300+2,h);line(x,z,x+rng()*10-5,z-rng()*20,2,'#0d1631');if(rng()<.24)glow(x,z-4,12,'#ffb84a99')}
c.fillStyle=portrait?gradient(.34*h,.7*h,'#060c2400','#080e26'):c.createLinearGradient(0,0,.69*w,0)
if(!portrait){c.fillStyle.addColorStop(0,'#060c24ed');c.fillStyle.addColorStop(.55,'#0b1231bd');c.fillStyle.addColorStop(1,'#080d2400')}
c.fillRect(0,0,w,h)}
else{c.fillStyle='#070d2b98';c.fillRect(0,0,w,h)}
bg.width=w;bg.height=h;bg.getContext('2d').drawImage(cv,0,0)
}
function fox(x,y,s,f,dir=1,phase=0){at(x,y,s,0,()=>{
c.scale(dir,1);glow(0,0,49,f+'70')
at(-8,6,1,sin(t*4+phase)*.17,()=>{c.beginPath();c.moveTo(3,5);c.bezierCurveTo(-31,24,-39,0,-45,-12);c.bezierCurveTo(-23,1,-18,-14,3,5);paint(gradient(-10,13,f,'#fc9a5f'))})
oval(0,5,14,14,f);for(let k of [-1,1]){oval(k*7,16,5,3,f);poly(f,1,-9,k*17,-30,k*16,-3);poly('#e69383',k*7,-12,k*15,-24,k*13,-10)}
oval(0,-6,18,14,f);poly(f,-20,-5,20,-5,0,10)
for(let k of [-1,1]){oval(k*8,-6,1.9,sin(t*2+phase)>.98?.3:3,ink);oval(k*12,-2,3,1.5,'#f58e76')}
oval(0,-3,2,1.5,ink);line(-10,6,9,6,4,'#fa574d');poly('#ff614e',-8,4,-30,5+sin(t*6)*5,-25,10,-10,8);star(0,7,4,gold)
})}
let master,echo,beat=0,next=0
function unlock(){
playMusic()
if(!window.AudioContext)return
if(!audio){
audio=new AudioContext();master=audio.createGain();master.connect(audio.destination);master.gain.value=sounds?.66:0
echo=audio.createDelay();echo.delayTime.value=.36;let tail=audio.createGain();tail.gain.value=.23;echo.connect(tail);tail.connect(echo);tail.connect(master)
next=audio.currentTime;setInterval(()=>{if(trackAudio.error&&book.music&&!paused)score()},70)}
audio.resume()
}
function note(m,len=.6,vol=.1,delay=0,wave='sine',attack=.012){
if(!audio||!sounds)return
let o=audio.createOscillator(),a=audio.createGain(),s=audio.currentTime+delay
o.frequency.value=440*2**((m-69)/12);o.type=wave;a.gain.setValueAtTime(0,s);a.gain.linearRampToValueAtTime(vol,s+attack);a.gain.exponentialRampToValueAtTime(.00001,s+len);o.connect(a);a.connect(master);a.connect(echo);o.start(s);o.stop(s+len+.01)
}
function score(){
let now=audio.currentTime;if(next<now)next=now
while(next<now+.2){let d=next-now,k=beat%8,b=Math.floor(beat/8)%8,chord=[[50,57,62,65],[46,53,58,62],[41,48,57,60],[48,55,60,64],[43,50,58,62],[46,53,62,65],[48,55,60,67],[50,57,62,65]][b]
let urgent=mode==='play'&&g?.left<14&&g.win<0
if(!k)for(let m of chord)note(m,3.9,.065,d,'sine',.36)
if(k%2===0||urgent)note(chord[[0,1,2,1,3,2,1,2][k]]+12,1.7,.07,d,'triangle')
let m=[74,0,77,81,0,79,77,0,74,0,72,0,69,0,0,0,69,72,0,77,79,0,81,0,79,0,76,0,72,0,0,0][beat%32]
if(m)note(m,1.5,.095,d)
if(urgent||g?.chain>=4)note(k%2?45:38,.17,.18,d)
next+=urgent?.205:.315;beat++}}
const stories=[
['The promise','You kept the porch light on, even after the river took our bridge. I saw it from the hill.'],
['The scarf','You tied your red scarf to the tallest pine. I wore it all winter. Sorry about the holes.'],
['The quiet','On the coldest nights I tapped our secret rhythm on the ice. Last night, something tapped back.'],
['Two shadows','I followed the second shadow on the snow. It had your crooked ear. I ran the whole way.'],
['Home','You grew taller. I forgot what I was going to say. So I put my head on your shoulder, and we watched the stars go out.']]
stories.push(['The other bank','“I thought the river was quiet.” Lumi took my paw. Under the ice, three little voices were calling for their mothers.'],
['A map in the sky','We took turns naming the stars. Then Lumi joined the dots. The shape was unmistakable. It was our old bridge.'],
['The dawn chorus','With the last plank in place, we heard a hundred tiny footsteps. Every family on the far bank was coming home. We left the lantern burning.'])
const trackAudio=new Audio('chorus.mp3'),pal=['#ffdc9f','#91fff4','#ff9bcf','#c0aaff'],modes={story:'Letters',daily:'Daily sky',rush:'Star rush',quiet:'Sanctuary',eclipse:'Eclipse'}
trackAudio.loop=true
let book={music:true,fx:true,rows:[],badges:[],tint:0,day:'',daily:0},paused=false,chosen='story',path=[],randomState=1
try{Object.assign(book,JSON.parse(localStorage.afterChorus||'{}'))}catch{}
sounds=book.fx
function storeBook(){try{localStorage.afterChorus=JSON.stringify(book)}catch{}}
function playMusic(){
 if(!book.music||document.hidden||paused){trackAudio.pause();return}
 trackAudio.volume=mode==='play'&&g?.win<0?.38:.21
 if(trackAudio.paused)trackAudio.play().catch(()=>{})
}
document.addEventListener('visibilitychange',playMusic)
function dateCode(){return new Date().toISOString().slice(0,10)}
function roll(){return chosen==='daily'?(randomState=randomState*16807%2147483647)/2147483647:rand()}
const goals=['Guide a lost cub home','Trace the three stars','Free the eclipse']
const gems=['Ward','Tailwind','Magnet','Hourglass','Duet']
const gemColors=['#95f7ef','#ffacbf','#c9abff','#ffdf88','#98ff99']
const markers=[{x:180,y:420},{x:500,y:108},{x:820,y:420}]
const gates=[{x:80,y:295},{x:920,y:295}]
function mission(){
 if(g.task===0&&!g.rescue)return g.p.some(p=>p.cub)?'Bring the cub home':'Find the pink cub'
 if(g.task===1&&g.map<3)return 'Touch star '+(g.map+1)+' of 3'
 if(g.task===2&&!g.defeat)return g.boss?'Pulse the eclipse • '+g.boss.hp+' left':'Eclipse rises in '+Math.ceil(g.arrival-g.time)+'s'
 return ''
}
function notice(s){g.notice=s;g.showFor=2}
function sky(dt){
 g.time+=dt;g.showFor-=dt;g.double-=dt;g.bloom-=dt;g.harmony-=dt
 if(g.time>=g.next){
 g.gem={...spawn(),kind:g.pick++%5};g.next+=8
 }
 if(g.time>=g.arrival&&!g.born){
 g.born=true;g.boss={x:500,y:100,hp:3,wait:0};notice('Pulse close to the eclipse')
 }
 let b=g.boss
 if(b){b.wait-=dt;b.x=500+310*sin((g.time-g.arrival)*.65);b.y=300-171*cos((g.time-g.arrival)*.65)}
 if(!g.cub&&!g.p.some(p=>p.cub)&&!g.rescue&&g.time>2&&g.task!==1&&g.task!==2)g.cub={x:745,y:160}
}
function bonus(p,i,dt,pulsed){
 p.boost-=dt;p.pull-=dt;p.warp-=dt
 if(g.gem&&dist(p,g.gem)<42){
 let k=g.gem.kind;g.gem=null;g.score+=60;notice(gems[k]+[' • one safe hit',' • faster flight',' • lights follow you',' • +4 seconds',' • double deliveries'][k])
 if(k===0)p.guard=true
 if(k===1)p.boost=6
 if(k===2)p.pull=7
 if(k===3){if(g.style==='quiet'){g.score+=200;notice('Hourglass • +200')}else g.left+=4}
 if(k===4)g.double=7
 event('spark',p)
 }
 if(g.portals&&p.warp<=0)for(let j=0;j<2;j++)if(dist(p,gates[j])<31){
 p.x=gates[1-j].x;p.warp=1.5;p.safe=1;event('spark',p);break}
 if(g.cub&&dist(p,g.cub)<44){p.cub=true;g.cub=null;notice('Lead the cub to the lantern');event('spark',p)}
 if(p.cub&&dist(p,hearth)<68){p.cub=false;g.rescue=true;g.score+=350;notice('A family reunited  +350');event('home',p)}
 if(g.route&&g.map<3&&dist(p,markers[g.map])<42){g.map++;event('spark',p);if(g.map===3){g.score+=500;g.freeze=5;notice('Bridge traced  +500')}}
 if(pulsed){
 if(g.lastSinger!==i&&g.time-g.sang<.65&&g.harmony<=0){g.harmony=6;g.freeze=4;g.score+=220;g.duets++;notice('Harmony • time stands still')}
 g.lastSinger=i;g.sang=g.time
 }
 let b=g.boss
 if(b&&b.wait<=0&&p.ring>0&&dist(p,b)<210){
 b.hp--;b.wait=.85;event('clear',b)
 if(!b.hp){g.boss=null;g.defeat=true;g.score+=800;g.shadows=[];notice('Eclipse freed  +800')}
 }else if(b&&b.wait<=0&&dist(p,b)<51&&p.safe<=0&&p.ring<=0&&!g.freeze)hurt(p)
}
function hurt(p){
 p.safe=1.6
 if(p.guard){p.guard=false;notice('Ward absorbed a shadow');event('spark',p);return}
 p.hold=Math.max(0,p.hold-1);g.chain=0;g.left-=1.5;g.hits++;event('hit',p)
}
function deposit(p){
 if(p.hold===5){g.full++;p.cd=0;notice('Full flight • Pulse ready')}
 g.max=Math.max(g.max,g.chain)
 if(g.chain===3&&g.bloom<=0){g.bloom=6;g.flowers++;notice('Starfall • every delivery shines brighter')}
 g.score+=(p.hold*(90+10*g.chain)+25*p.hold*(p.hold-1))*(g.double>0?2:1)+(g.bloom>0?150:0)
}
function embellish(){
 if(g.portals)for(let a of gates)at(a.x,a.y,1,0,()=>{
 glow(0,0,55,'#a275ff8c');oval(0,0,18,36,'#3e207296',2,'#ddaaff')
 for(let i=0;i<8;i++)star(21*cos(t*2+i*pi/4),38*sin(t*2+i*pi/4),5,'#f3ddff')})
 if(g.route)markers.forEach((q,i)=>{
 let active=i<=g.map
 if(i)line(markers[i-1].x,markers[i-1].y,q.x,q.y,2,i<g.map?'#abfff5':'#ffffff44')
 if(i===g.map)glow(q.x,q.y,65,'#a0efffb0')
 oval(q.x,q.y,23,23,ink,2,active?'#8efbf7':'#aba1ca');text(i<g.map?'✦':i+1,q.x,q.y,21,cream)})
 if(g.gem){let {x,y,kind:k}=g.gem,f=gemColors[k]
 glow(x,y,57,f+'91');at(x,y,1,t,()=>{for(let i=0;i<6;i++)oval(16*cos(i*T/6),16*sin(i*T/6),8,8,f)})
 oval(x,y,14,14,ink);text(['W','»','M','+','×'][k],x,y,16,f);text(gems[k],x,y+37,16,f)}
 if(g.cub){fox(g.cub.x,g.cub.y,.83,colors[1],-1);text('HELP',g.cub.x,g.cub.y-35,15,colors[1])}
 if(g.boss){let b=g.boss;at(b.x,b.y,1,t*.4,()=>{
 glow(0,0,97,'#ff377bc2');star(0,0,62+6*sin(t*5),'#fb82aa',16);oval(0,0,39,39,b.wait>0?'#c38aaa':ink,3,'#ffd0ce')
 oval(-6,-3,27,27,'#ffb082');oval(3,-8,26,26,ink)})
 text('PULSE  '+b.hp,b.x,b.y+64,17,'#ffc0bd')}
 if(g.bloom>0)for(let i=0;i<32;i++)star(i*137%1000,(i*73+t*100)%600,4,gold)
 let p=g.p[me];if(p.on&&g.win<0){path.push([p.x,p.y]);if(path.length>19)path.shift()}
 path.forEach(([x,y],j)=>{c.globalAlpha=j/28;star(x,y,j*.42,pal[book.tint])});c.globalAlpha=1
}
function bridge(){
 if(letters<5)return
 let count=[3,7,12,18][Math.min(3,letters-5)]
 at(cw*(portrait?.52:.747),ch*(portrait?.546:.824),Math.min(cw,ch)/405,0,()=>{
 for(let i=0;i<count;i++){
 let x=(i-9)*16,y=16*(x/144)**2
 at(x,y,1,x/720,()=>{
 box(0,0,17,9,2,'#4b3149',1,'#f0a983')
 if(i%3===0||i===17){line(0,12,0,-22,4,'#372740');glow(0,-25,19,'#ffaa4677');star(0,-25,6,gold)}
 line(-8,-15,8,-15,2,'#efa177')
 })
 }
 })
}
function aurora(){
 c.save();c.globalCompositeOperation='screen'
 for(let j=0;j<3;j++){c.beginPath()
 for(let i=0;i<=64;i++){let x=i/64,y=ch*(.13+.05*j+.05*sin(8*x+t*.33+j*.5)+.04*cos(4*x-t*.18));c.lineTo(x*cw,y)}
 c.lineTo(cw,0);c.lineTo(0,0);paint(gradient(0,ch*.29,'#62ffe000',j===1?'#b694ff11':'#5ecde91c','#73f4ff33'))}
 c.restore()
}
function saveFlight(){
 let fresh=[],flags=[['Homeward',g.win],['Keeper',g.rescue],['Astronomer',g.map===3],['Brave',g.defeat],['Twins',g.duets],['Flawless',g.win&&!g.hits],['Courier',g.full>=2],['Starfall',g.flowers]]
 for(let [name,ok] of flags)if(ok&&!book.badges.includes(name)){book.badges.push(name);fresh.push(name)}
 let label=g.style==='story'?'Night '+(g.chapter+1):modes[g.style]
 if(g.style!=='quiet'){book.rows.push({label,score:g.score});book.rows.sort((a,b)=>b.score-a.score);book.rows.length=Math.min(5,book.rows.length)}
 if(g.style==='daily'){book.daily=book.day===g.date?Math.max(book.daily,g.score):g.score;book.day=g.date}
 storeBook();playMusic()
 return '<div class="stats">'+g.full+' full loads  ·  Best chain ×'+g.max+'  ·  '+g.hits+' hits</div>'+(fresh.length?'<p class="gain">New badges · '+fresh.join(' ✦ ')+'</p>':'')
}

let second=0,used=[],record=0,session='',token,boardText='',trails=[],finished='',last=0,scene=-1
try{letters=+localStorage.glowLetters||0;high=+localStorage.glowBest||0}catch{}
function toast(s){$('toast').hidden=false;$('toast').textContent=s;until=t+3}
function hide(...ids){ids.forEach(i=>$(i).hidden=true)}
function show(...ids){ids.forEach(i=>$(i).hidden=false)}
function display(){
paused=false;hide('resume');$('pause').hidden=mode!=='play'||!!room
$('music').textContent=book.music?'♫ Music':'Music off';$('sfx').textContent=sounds?'FX':'FX off'

if(mode==='title'){hide('exit','pulse','invite','hint','over','panel');show('menu');level=[0,1,2,3,4,1,2,4,4][letters];$('intro').innerHTML=letters>=8?'The bridge is whole again.<br>Who else can we bring home?':letters>=5?'We found each other.<br>Now let’s rebuild the bridge.':'My sister left a trail of stars.<br>Tonight, we follow it home.'
$('chapter').textContent=letters>=8?'The dawn chorus  ·  Encore':'Night '+(letters+1)+'   ✦   '+stories[letters][0]
$('journal').textContent='Letters  '+letters+'/8';$('play').textContent=letters>=8?'Encore':letters?'Continue':'Begin flight'
$('host').textContent=joining?'Connecting…':code?'Join friend':window.connectLan?'Host LAN':'Fly together'}
else{hide('menu','panel','over');show('exit','pulse','hint');$('invite').hidden=!room}
scenery()}
function input(){let x=+!!keys.KeyD-!!keys.KeyA,y=+!!keys.KeyS-!!keys.KeyW
if(!local){x+=+!!keys.ArrowRight-!!keys.ArrowLeft;y+=+!!keys.ArrowDown-!!keys.ArrowUp}
if(stick){let p=g.p[me];x=stick.x-p.x;y=stick.y-p.y;if(hyp(x,y)<7)x=y=0}
return [x,y,press]}
function spawn(){let a=roll()*T,r=.52+roll()*.44;return {x:500+cos(a)*450*r,y:300+sin(a)*252*r,a}}
function start(style='story'){
 chosen=style;let date=dateCode();randomState=+date.replaceAll('-','')
 let chapter=style==='story'?(letters<8?letters:Math.floor(rand()*8)):style==='daily'?Math.floor(roll()*5):style==='quiet'?0:style==='rush'?1:7
 mode='play';level=[0,1,2,3,4,1,2,4][chapter];round++;used=[press,second];fx=[];last=0
 let task=chapter-5,duration=style==='rush'?30:60
 g={round,level,chapter,style,date,task,duration,time:0,uid:rand(),left:duration,win:-1,
 target:style==='rush'?14:style==='quiet'?15:style==='daily'?22:style==='eclipse'?16:[12,16,20,24,29,20,22,24][chapter],
 arrival:style==='eclipse'?3:18,born:task!==2,map:0,portals:chapter>=1||style==='quiet',route:task===1||style==='daily',
 pick:Math.floor(roll()*5),next:3,double:0,bloom:0,harmony:0,sang:-5,showFor:0,hits:0,duets:0,flowers:0,full:0,max:0,
 score:0,saved:0,chain:0,combo:0,ev:0,kind:'',storm:0,
p:colors.map((_,i)=>({x:393+i*70,y:355,cd:0,boost:0,pull:0,warp:0,hold:0,safe:0,on:false,ring:0,dir:1})),
lights:[{x:283,y:355,a:0},...Array.from({length:7},spawn)],shadows:[]}
begin()}
function begin(){path=[];playMusic();session=g.uid;level=g.level;last=g.ev;display();token=null;boardText=''
if(room?.isHost&&client?.leaderboards&&cfg.projectId!=='proj_star_arena'){let uid=session;client.leaderboards.startRun('global').then(r=>{if(uid===session)token=r.token}).catch(()=>boardText='Score kept locally')}
note(62);note(69,.9,.1,.15)}
function event(kind,p){g.ev++;g.kind=kind;g.ex=p.x;g.ey=p.y}
function dist(p,q){return hyp(p.x-q.x,p.y-q.y)}
const hearth={x:500,y:300}
function step(dt){
if(g.win>=0)return
if(paused||room&&room.humans.length===1&&g.time===0)return
sky(dt);if(g.style!=='quiet')g.left-=dt;let time=g.time;g.combo-=dt;if(g.combo<=0)g.chain=0
if(g.p.some((p,i)=>p.cub&&room&&!seats[i])){
 for(let p of g.p)if(p.cub){p.cub=false;g.cub={x:p.x,y:p.y}}
}
let people=[]
g.freeze=Math.max(0,(g.freeze||0)-dt)
let wave=Math.floor(time/13)
if(wave>0&&g.wave!==wave){g.wave=wave;g.comet={x:wave%2?0:1000,y:150+roll()*300,v:wave%2?172:-172}}
if(g.comet){g.comet.x+=g.comet.v*dt;g.comet.y+=sin(time*3)*dt*120;if(g.comet.x<0||g.comet.x>1000)g.comet=null}
for(let [i,p] of g.p.entries()){
p.on=room?!!seats[i]:i===0||local&&i===1;if(!p.on)continue
people.push(p)
let [x,y,n]=i===me?input():local?[+!!keys.ArrowRight-!!keys.ArrowLeft,+!!keys.ArrowDown-!!keys.ArrowUp,second]:remote[seats[i]]||[0,0,0]
let d=hyp(x,y)||1;if(x)p.dir=Math.sign(x)
p.x=clamp(p.x+x/d*dt*(p.boost>0?395:278),27,973);p.y=clamp(p.y+y/d*dt*(p.boost>0?395:278),36,565)
if(g.comet&&dist(p,g.comet)<47){g.freeze=3.6;g.comet=null;g.score+=150;event('clear',p)}
p.cd-=dt;p.safe-=dt;p.ring-=dt
if(n>0&&n!==used[i]&&p.cd<=0){p.cd=3.4;p.ring=.55;p.safe=.95;event('pulse',p)}
bonus(p,i,dt,n>0&&n!==used[i]&&p.ring===.55);used[i]=n
for(let q of g.lights){let r=dist(p,q);if((p.ring>0&&r<193||p.pull>0&&r<145)&&p.hold<5){q.x+=(p.x-q.x)*dt*8;q.y+=(p.y-q.y)*dt*8}}
}
if(!people.length)return
for(let q of g.lights){
if(g.level===1)q.x+=dt*51*cos(time*.9)
if(g.level===2){let a=(q.x-500)*dt*.22;q.x-=(q.y-300)*dt*.22;q.y+=a}
if(g.level===4){q.x+=dt*55*sin(time+q.y*.01);q.y+=dt*49*cos(time+q.x*.01)}
q.x=clamp(q.x+sin(time+q.a)*dt*22,28,972);q.y=clamp(q.y+cos(time*1.2+q.a)*dt*24,43,555)
let p=people.find(p=>p.hold<5&&dist(q,p)<39)
if(!p)for(let j=1;j<people.length;j++){let a=people[j-1],b=people[j],x=b.x-a.x,y=b.y-a.y,d=x*x+y*y
if(d>340**2||d<1)continue
let k=clamp(((q.x-a.x)*x+(q.y-a.y)*y)/d,0,1)
if(hyp(q.x-a.x-k*x,q.y-a.y-k*y)<17){p=a.hold<b.hold?a:b;if(p.hold>=5)p=null;else break}}
if(p){p.hold++;event('catch',q);Object.assign(q,spawn())}}
for(let p of people)if(p.hold&&dist(p,hearth)<66){g.saved+=p.hold;g.chain=Math.min(8,g.chain+1);g.combo=6;deposit(p);p.hold=0;event('home',p)}
if(g.style!=='quiet'&&time>4&&g.shadows.length<Math.min(9,1+Math.floor(time/10)+Math.floor(level/2)+people.length-1)&&g.storm<=0){
let q=spawn();q.x=q.x>500?1030:-30;q.hp=1;g.shadows.push(q);g.storm=1.7}
g.storm-=dt
for(let q of g.shadows){
let p=people.reduce((a,b)=>dist(a,q)-a.hold*50<dist(b,q)-b.hold*50?a:b),d=dist(p,q)||1,v=79+level*9+time*.8
if(g.level===3&&sin(time*2+q.a)>.78)v*=2.2
if(!g.freeze){q.x+=dt*((p.x-q.x)/d*v+sin(time*3+q.a)*34);q.y+=dt*((p.y-q.y)/d*v+cos(time*3+q.a)*34)}
if(people.some(a=>a.ring>0&&dist(a,q)<205)){q.hp=0;g.score+=35;event('clear',q)}
else if(!g.freeze&&d<33&&p.safe<=0&&dist(p,hearth)>65){hurt(p);q.hp=0}}
g.shadows=g.shadows.filter(a=>a.hp)
if(g.style==='quiet'&&g.saved>=g.target)g.win=1
if(g.left<=0){
 if(!g.extra&&g.saved<g.target&&people.reduce((a,p)=>a+p.hold,g.saved)>=g.target){g.left=4;g.extra=true;notice('Last chance • fly home!')}
 else {g.left=0;g.win=+(g.saved>=g.target&&!mission())}
}
}
let code=new URLSearchParams(location.search).get('room')
let seats=[],lastNet=0,client,invite='',pointer,round=0
function home(){paused=false;code=null;room?.leave();room=null;stick=null;me=0;seats=[];local=false;mode='title';g=null;playMusic();display();invite='';if(location.search)try{history.replaceState({},'',location.pathname)}catch{}}
function roster(){let ids=room.humans.map(p=>p.playerId);seats=seats.map(a=>ids.includes(a)?a:null);for(let a of ids)if(!seats.includes(a)){let i=seats.findIndex(x=>!x);seats[i<0?seats.length:i]=a}me=seats.indexOf(room.myPlayerId)}
function sync(s){if(!room||room.isHost||!s?.glow)return;let a=s.glow;if(!Array.isArray(a.seats)||a.g?.p?.length!==4)return;g=structuredClone(a.g);round=g.round;seats=a.seats;me=seats.indexOf(room.myPlayerId);if(me<0)me=0;mode='play'}
async function online(key){
if(joining)return;joining=true;display();let expired=false,timeout=setTimeout(()=>{expired=true;joining=false;display();toast('Room unavailable. Retry or play offline.')},30000)
try{client??=makeClient({...cfg,storageNamespace:'glow-'+id,analytics:{enabled:false}})
let r=await(key?client.rooms.join(key):client.rooms.create({name:'Afterglow',isPublic:false,maxPlayers:4}))
if(expired||mode!=='title'){r.leave();return}room=r;invite=new URL(location.href);invite.searchParams.set('room',r.roomCode)
r.on('move',(a,from)=>{if(Array.isArray(a)&&a.length===3&&a.every(Number.isFinite))remote[from]=a})
r.on('again',(_,from)=>{if(r.isHost&&g?.win>=0&&seats.includes(from))start()})
r.onStateChange(sync);r.onStatusChange(s=>{if(room===r&&s!=='connected')toast('Connection interrupted')})
if(r.isHost){roster();start()}else{start();sync(r.state)}
}catch(e){if(!expired)toast('Room unavailable. Retry or play offline.');console.warn(e)}
finally{clearTimeout(timeout);if(!expired){joining=false;if(mode==="title")display()}}
}
async function copy(){try{await navigator.clipboard.writeText(String(invite));toast('Invite link copied!')}catch{prompt('Share your game link',String(invite))}}
function network(){if(!room||!room.connected||t-lastNet<.05)return;lastNet=t
if(room.isHost){roster();room.setRoomState({glow:{seats:[...seats],g:JSON.parse(JSON.stringify(g,(k,v)=>typeof v==='number'&&k!=='uid'?Math.round(v*100)/100:v))}})}
else room.emit('move',input(),room.hostPlayerId)}
function text(s,x,y,z,f=cream){c.font=z+'px N';c.textAlign='center';c.textBaseline='middle';c.lineWidth=5;c.strokeStyle='#090e28cb';c.strokeText(s,x,y);c.fillStyle=f;c.fillText(s,x,y)}
function motes(){for(let i=0;i<110;i++){let x=(i*197+t*(i%11+2))%cw,y=(i*311+ch*2-((t*10)%ch)+sin(t+i)*8)%ch
c.globalAlpha=.55+.4*sin(t*2+i);glow(x,y,9,'#ffe49972');star(x,y,1+i%4,'#fff5cd')}c.globalAlpha=1}
function finish(){
finished=g.uid;let stats=saveFlight();if(g.style!=='quiet')high=Math.max(high,g.score);if(g.win&&g.style==='story'&&letters===g.chapter)letters++
try{localStorage.glowLetters=letters;localStorage.glowBest=high}catch{}
let z=g.score
if(token&&room?.isHost&&cfg.projectId!=='proj_star_arena')client.leaderboards.submit('global',z,{runToken:token}).then(r=>toast(r.accepted?'Team score posted':'Score saved on this device')).catch(()=>toast('Score saved on this device'))
let [title,story]=stories[g.chapter]
if(g.style!=='story'){title=modes[g.style];story=g.style==='quiet'?'For once, we had all the time in the world.':g.style==='daily'?'Today’s best on this device is '+book.daily+' points.':'The lantern will remember your light.'}
else if(g.win&&letters<g.chapter)story+=' (Complete earlier nights to keep this letter.)'
let goal=mission()||'Bring '+g.target+' lights home'
$('over').innerHTML='<small>'+g.saved+' lights home  ·  '+z+' points</small><h2>'+(g.win?title:'One more night')+'</h2><p>'+(g.win?'“'+story+'”':'“I’ll wait for you at the bend in the river.”<br>'+goal+'.')+'</p>'+stats+'<section><button class=primary id=again>'+(g.win&&g.style==='story'&&letters<8?'Next night':'Fly again')+'</button><button id=back>Home</button></section>'
hide('pause')
show('over');hide('pulse','hint');$('again').onclick=()=>room&&!room.isHost?room.emit('again',{}):start(g.style);$('back').onclick=home
;(g.win?[62,69,74,77,81,86]:[69,65,62]).forEach((n,i)=>note(n,2,.15,i*.22))}
function render(dt){
if(session!==g.uid)begin()
if(room&&!room.connected)text('Connection interrupted',X,Y,20,gold);if(g.ev!==last){last=g.ev;let kind=g.kind;let f=kind==='hit'?'#ff5369':kind==='pulse'||kind==='clear'?'#79efff':gold
let m={hit:41,pulse:55,catch:81,home:74,clear:89,spark:86}[kind]
note(m,1,.16,0,kind==='hit'?'triangle':'sine');if(kind==='home'){note(81,1,.15,.09);note(86,1,.12,.19)}
for(let j=0;j<26;j++){let a=rand()*T,v=rand()*200;fx.push({x:g.ex,y:g.ey,u:cos(a)*v,v:sin(a)*v,life:.3+.45*rand(),f})}}
at(X,Y,scale,0,()=>{c.translate(-500,-300)
box(500,300,1000,600,42,'#141c442d',2,'#bbdcff42')
embellish();let n=g.saved/g.target
glow(500,300,130+Math.min(n,1)*30,'#ffa643b0')
for(let j=0;j<3;j++)oval(500,300,60+j*6+sin(t*2)*3,60+j*6+sin(t*2)*3,null,1.3,'#ffe2a28a')
for(let j=0;j<12;j++)star(500+68*cos(t*.3+j*T/12),300+68*sin(t*.3+j*T/12),3,gold)
at(500,300+sin(t*2)*4,1,0,()=>{
oval(0,-29,8,11,null,3,gold);box(0,0,46,56,12,gradient(-28,28,'#fff7ad','#ff833e'),3,'#ffdc86')
for(let k of [-1,1]){box(0,k*28,35,7,3,'#632d41',2,gold);line(k*13,-23,k*13,23,2,'#d76440')}
star(0,0,16,'#fffde0');line(0,31,0,44,3,gold)})
text('HOME',500,390,17,gold)
for(let q of g.lights){let y=q.y+sin(t*4+q.a)*4;glow(q.x,y,44,'#ffb136ab');star(q.x,y,20,gold);oval(q.x,y,10,10,'#fff5ae');for(let k of [-1,1])oval(q.x+k*4,y,1.3,2,ink)}
if(g.comet){let {x,y,v}=g.comet;for(let j=8;j>0;j--){glow(x-v*j*.06,y,20,'#69faff63')}star(x,y,27,'#84fcff');star(x,y,15,cream)}
if(g.freeze){box(500,300,1000,600,42,'#79fdff1c',3,'#79fdff');text('Still time  ·  '+g.freeze.toFixed(1),500,36,20,'#adffff')}
for(let q of g.shadows)at(q.x,q.y,1,0,()=>{glow(0,0,50,'#ff275dc9')
for(let i=0;i<9;i++)oval(15*sin(t*4+i),14*cos(t*4+i),10+3*sin(t*6+i),10,'#180f30')
oval(0,0,19,19,'#100c26');for(let k of [-1,1])line(k*5,1,k*11,-3,4,'#ff536b')})
let a
g.p.forEach((p,i)=>{if(!p.on)return
if(a&&dist(a,p)<=340){line(a.x,a.y,p.x,p.y,9,'#9aefff36');line(a.x,a.y,p.x,p.y,2,'#b7faff');for(let j=0;j<6;j++){let k=(t*.55+j/6)%1;star(a.x+(p.x-a.x)*k,a.y+(p.y-a.y)*k,6,cream)}}
a=p})
g.p.forEach((p,i)=>{if(!p.on)return
if(p.cub)fox(p.x-48*p.dir,p.y+23+5*sin(t*4),.63,colors[1],p.dir)
if(p.guard)oval(p.x,p.y,35,35,'#90fff51c',2,'#94fff1')
if(p.ring>0){let r=205*(1-p.ring/.55);oval(p.x,p.y,r,r,'#8eeaff19',4,'#aeefff')}
for(let j=0;j<p.hold;j++){let a=t*2+j*T/p.hold,x=p.x+cos(a)*40,y=p.y+sin(a)*32;glow(x,y,16,'#ffc146be');star(x,y,9,gold)}
c.globalAlpha=p.safe>0?.65+.35*sin(t*24):1;fox(p.x,p.y+sin(t*5+i)*3,1.05,colors[i],p.dir,i);c.globalAlpha=1
text(local?'P'+(i+1):i===me?'YOU':names[i],p.x,p.y-49,16,colors[i])})
for(let z of fx){z.x+=dt*z.u;z.y+=dt*z.v;z.life-=dt;star(z.x,z.y,z.life*9,z.f)}fx=fx.filter(z=>z.life>0)
})
let sz=clamp(cw/48,14,21),hy=portrait?Y-350*scale:cw<780?57:30
text(g.saved+' / '+g.target+'  ✦',X-Math.min(cw*.29,129),hy,sz,gold);text(g.style==='quiet'?'∞':Math.ceil(g.left)+'s',X,hy,sz+4,g.left<14?'#ff8276':cream);text(g.score+' pts',X+Math.min(cw*.29,129),hy,sz)
if(g.chain>=2)text('Chain ×'+g.chain,X,hy+28,15,gold)
let p=g.p[me]
$('pulse').textContent=p.cd>0?'Pulse  '+p.cd.toFixed(1):'✧  Pulse'
$('hint').textContent=g.comet?'Catch the blue comet to freeze shadows':p.hold?'Carry '+p.hold+'/5  ·  Return to the lantern':g.left>54?(local?'WASD + Space   /   Arrows + Enter':portrait?'Drag to collect golden lights':'Move with WASD or drag to gather lights'):g.left>51?['Gather lights before dawn','Wind sweeps the valley','Lights orbit the lantern','Watch for lunging shadows','The last storm scatters the lights'][g.level]:g.left>48?'Pulse to repel shadows':local||room?'Stay close to weave a ribbon':'Space to pulse  ·  Carry up to five'
let effects=[p.guard?'Ward':'',p.pull>0?'Magnet '+Math.ceil(p.pull):'',p.boost>0?'Wind '+Math.ceil(p.boost):'',g.double>0?'Double '+Math.ceil(g.double):'',g.bloom>0?'Starfall '+Math.ceil(g.bloom):''].filter(Boolean)
if(effects.length)text(effects.join(' · '),X,Y+scale*267,15,'#adfff5')
if(g.showFor>0)$('hint').textContent=g.notice
else if(mission())$('hint').textContent=mission()+'  ·  '+p.hold+'/5'
if(room&&room.humans.length===1&&!g.time)$('hint').textContent='Copy Invite to start with a friend'
if(room)$('invite').textContent='Invite  '+room.humans.length+'/4'
if(g.left<11&&g.left>0&&g.win<0&&lastTick!==Math.ceil(g.left)){lastTick=Math.ceil(g.left);note(50,.22,.077);note(57,.16,.04,.13)}
if(g.win>=0&&finished!==g.uid)finish()
}
function frame(now){let dt=Math.min(.08,now/1000-t);t=now/1000;let d=cv.width/cw
c.setTransform(1,0,0,1,0,0);c.drawImage(bg,0,0);c.setTransform(d,0,0,d,0,0);c.lineCap=c.lineJoin='round'
aurora();motes()
if(mode==='title'){
let x=cw*(portrait?.52:.747),y=ch*(portrait?.53:.79),s=Math.min(cw,ch)/193
bridge();fox(x,y-17*s,s,colors[0],-1)
if(letters>=5)fox(x-42*s,y-13*s,s*.8,colors[1],1)
for(let j=0;j<letters+1;j++){let u=x+sin(t*.7+j*1.17)*s*38,v=y-s*(46+5*cos(t+j));glow(u,v,s*10,'#ffba57ae');star(u,v,s*3,cream)}}
else{if(!paused&&(!room||room.isHost&&room.connected))for(let n=dt;n>0;n-=.012)step(Math.min(n,.012))
network();render(dt)}
if(t>until)hide('toast')
requestAnimationFrame(frame)}
function popup(s){hide('menu');$('panel').innerHTML=s+'<button id=close>Back</button>';show('panel');$('close').onclick=display}
$('journal').onclick=()=>{if(!joining)popup('<h2>Letters from Lumi</h2>'+(letters?stories.slice(0,letters).map(([a,b])=>'<small>'+a+'</small><p>'+b+'</p>').join(''):'<p>Bring the lost lights home to find the first letter. Each night reveals a little more of the journey.</p>'))}
$('rank').onclick=async()=>{
 if(joining)return
 popup('<small>Personal best  ·  '+high+'</small><h2>Highest flights</h2><div class="rows">'+(book.rows.map((a,i)=>'<div><span>0'+(i+1)+'　'+a.label+'</span><b>'+a.score+' pts</b></div>').join('')||'Complete a timed flight to place here.')+'</div><small>Online teams</small><div id=chart>Loading…</div>')
 let chart=$('chart')
 if(cfg.projectId==='proj_star_arena'||window.connectLan){chart.textContent='Available on a linked iuiu project.';return}
 try{client??=makeClient({...cfg,storageNamespace:'glow-'+id,analytics:{enabled:false}});let r=await client.leaderboards.getTop('global',{limit:5});chart.textContent=r.entries.map(e=>e.rank+'. '+e.displayName+'   '+e.score).join(' • ')||'No scores yet.'}catch{chart.textContent='Online board unavailable'}}
$('routes').onclick=()=>{
 if(joining)return
 popup('<small>Choose a solo flight</small><h2>Beyond the valley</h2><div class="routes">'+['daily','rush','quiet','eclipse'].map((k,i)=>'<button data-mode="'+k+'"><strong>'+modes[k]+'</strong><span>'+['Same seed today · Best '+(book.day===dateCode()?book.daily:0),'14 lights in 30 seconds','No shadows or clock','16 lights + pulse the giant 3 times'][i]+'</span></button>').join('')+'</div>')
 document.querySelectorAll('[data-mode]').forEach(a=>a.onclick=()=>start(a.dataset.mode))
}
$('guide').onclick=()=>{
 if(joining)return
 popup('<small>Field notes</small><h2>How to fly</h2><p>Drag or use arrows / WASD. Gather up to five stars and return to the lantern. Pulse with Space to pull in lights and clear shadows. P2 uses arrows and Enter.</p><p>Fill your satchel to recharge Pulse on delivery. Chain three trips to start Starfall. Pulse together within 0.65 seconds to freeze danger.</p><p>Find the pink cub and lead it home. Touch numbered stars in order. Violet gates cross the valley. Pulse near the eclipse three times.</p><p>Flowers grant a shield, speed, magnetism, extra time or double delivery points. Blue comets freeze shadows.</p>')
}
$('collect').onclick=()=>{
 if(joining)return
 let tags=['Homeward','Keeper','Astronomer','Brave','Twins','Flawless','Courier','Starfall']
 popup('<small>'+book.badges.length+' of 8 badges</small><h2>Starlight</h2><div class=rows>'+tags.map((n,i)=>'<div><b style="color:'+(book.badges.includes(n)?gold:'#99a2c9')+'">'+(book.badges.includes(n)?'✦ ':'◇ ')+n+'</b><span>'+['Win a flight','Rescue a cub','Trace a route','Free the eclipse','Pulse together','Win untouched','Two full loads','Chain 3'][i]+'</span></div>').join('')+'</div><small>Trail · unlock every two badges</small><section id=tints>'+pal.map((f,i)=>'<button data-tint="'+i+'" style="color:'+f+'" '+(book.badges.length<i*2?'disabled':'')+'>'+(book.tint===i?'✦':book.badges.length<i*2?i*2:'○')+'</button>').join('')+'</section>')
 document.querySelectorAll('[data-tint]').forEach(a=>a.onclick=()=>{book.tint=+a.dataset.tint;storeBook();$('collect').click()})
}
$('music').onclick=()=>{book.music=!book.music;playMusic();storeBook();$('music').textContent=book.music?'♫ Music':'Music off'}
$('sfx').onclick=()=>{sounds=book.fx=!sounds;if(master)master.gain.value=sounds?.66:0;storeBook();$('sfx').textContent=sounds?'FX':'FX off'}
function togglePause(){paused=!paused;stick=null;keys={};$('resume').hidden=!paused;playMusic()}
$('pause').onclick=$('resume').onclick=togglePause
$('exit').onclick=home;$('invite').onclick=copy;$('play').onclick=()=>{if(!joining)start()};$('duo').onclick=()=>{if(!joining){local=true;start()}}
$('host').onclick=()=>online(code)
$('pulse').onpointerdown=()=>press++
onkeydown=e=>{if(e.code==="Escape"&&!e.repeat&&mode==="play"&&!room&&g.win<0){togglePause();return}unlock();if(e.repeat||paused)return;if(mode==='play'&&g.win<0&&e.code==='Enter')e.preventDefault();keys[e.code]=1;if(e.code==='Space'&&mode==='play'){e.preventDefault();press++}if(e.code==='Enter')second++}
onkeyup=e=>keys[e.code]=0
onblur=()=>{keys={};stick=null;if(mode==='play'&&!room&&g.win<0&&!paused)togglePause()}
addEventListener('pointerdown',unlock)
function track(e){stick={id:e.pointerId,x:clamp((e.clientX-X)/scale+500,10,990),y:clamp((e.clientY-Y)/scale+300,20,580)}}
cv.onpointerdown=e=>{if(mode==='play'&&!paused&&g.win<0){cv.setPointerCapture(e.pointerId);track(e)}}
cv.onpointermove=e=>{if(stick?.id===e.pointerId)track(e)}
cv.onpointerup=cv.onpointercancel=()=>stick=null
onresize=resize;resize();display();if(code)online(code);requestAnimationFrame(frame)
