/* Gym Duty 2.1 — one continuous score-attack, original 320×220 pixel scenes. */
const gymTasks20=[
 ['bench','Wipe the Bench','Drag across every sweat mark.'],
 ['window','Clean the Windows','Swipe the squeegee over all the grime.'],
 ['trash','Trash Talk','Drag toward the bin and release to throw.'],
 ['rack','Rack Attack','Drag plates to the matching numbered rack.'],
 ['etiquette','Rack Patrol','Tap the lifters leaving weights behind (!).'],
 ['switch','Lights Out','Switch off amber lights; leave green ones on.'],
 ['mop','Mop Madness','Drag the mop across every puddle.'],
 ['rush','Gym Rush','Tap the item the next member requests.'],
 ['towel','Towel Toss','Slide the laundry basket under falling towels.'],
 ['water','Water Works','Hold to fill. Release inside the green zone.'],
 ['lock','Lockdown','Drag each key to its numbered locker.'],
 ['member','Member Mayhem','Admit valid cards; reject expired cards.'],
 ['spot','Spot Me!','Tap SPOT when the marker enters the green zone.'],
 ['plunger','Plunger Panic','Tap or pump the plunger to clear the clog.']
].map(([id,name,hint])=>({id,name,hint}));
let gym20=null,gymFrame20=0;window.gym20Running=false;
document.body.insertAdjacentHTML('beforeend','<section id="gymGame" hidden role="dialog" aria-modal="true" aria-label="Gym Duty arcade game"></section>');
const GCOL={ink:'#1D2622',shadow:'#334139',wall:'#849484',floor:'#626F62',cream:'#F7E7BF',gold:'#E6B85F',green:'#76C98B',red:'#D66A50',blue:'#75AABC',iron:'#343C3B',steel:'#9AABAA'};
const gClamp=(n,a,b)=>Math.max(a,Math.min(b,n)),gRand=(a,b)=>a+Math.random()*(b-a);
function gymRect(c,x,y,w,h,col){c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),Math.max(0,Math.round(w)),Math.max(0,Math.round(h)))}
function gymText(c,t,x,y,col=GCOL.cream,size=10,align='left'){c.fillStyle=col;c.font='bold '+size+'px monospace';c.textAlign=align;c.textBaseline='middle';c.fillText(String(t),Math.round(x),Math.round(y))}
function gymFrame(c,x,y,w,h,col=GCOL.iron,border=GCOL.ink){gymRect(c,x,y,w,h,border);gymRect(c,x+2,y+2,w-4,h-4,col);gymRect(c,x+3,y+3,w-6,2,'#ffffff28');gymRect(c,x+2,y+h-4,w-4,2,'#00000030')}
function gymDisc(c,x,y,r,color=GCOL.iron,label=''){let q=Math.max(3,Math.round(r*.3));gymRect(c,x-r+q,y-r,2*r-2*q,2*r,GCOL.ink);gymRect(c,x-r,y-r+q,2*r,2*r-2*q,GCOL.ink);gymRect(c,x-r+q+1,y-r+2,2*r-2*q-2,2*r-4,color);gymRect(c,x-r+2,y-r+q+1,2*r-4,2*r-2*q-2,color);gymRect(c,x-r+q+3,y-r+4,2*r-2*q-6,2,'#ADB8A3');gymRect(c,x-3,y-3,6,6,GCOL.ink);gymRect(c,x-1,y-1,2,2,GCOL.steel);if(label)gymText(c,label,x,y+r-7,GCOL.cream,8,'center')}
function gymBase(c,room='gym'){
 c.imageSmoothingEnabled=false;gymRect(c,0,0,320,220,GCOL.floor);
 let bg=room==='locker'?'#788D8B':room==='bath'?'#879FA0':room==='front'?'#A2967A':GCOL.wall;
 gymRect(c,0,0,320,128,bg);gymRect(c,0,0,320,7,'#445547');gymRect(c,0,13,320,3,'#D0CC9E');
 for(let y=30;y<126;y+=24){gymRect(c,0,y,320,1,'#00000015');for(let x=y%48?0:24;x<320;x+=48)gymRect(c,x,y,1,24,'#00000012')}
 gymRect(c,0,122,320,5,'#39473D');gymRect(c,0,127,320,3,'#B2B18F');
 for(let y=145;y<220;y+=19){gymRect(c,0,y,320,1,'#424F44');for(let x=y%38?0:20;x<320;x+=40)gymRect(c,x,y,1,19,'#424F44')}
 gymFrame(c,10,25,68,30,'#384A3C');gymText(c,'CABEZA’S',44,34,GCOL.gold,8,'center');gymText(c,'GYM',44,45,GCOL.cream,10,'center');
 gymFrame(c,249,22,57,44,'#425B61');gymRect(c,254,27,47,34,'#9FBDC0');gymRect(c,276,27,3,34,'#435B5D');gymRect(c,255,30,15,3,'#D2E4DB');gymRect(c,249,65,57,4,'#37413A')
 for(let x=15;x<320;x+=80){gymRect(c,x,133,30,2,'#758579');gymRect(c,x+5,211,22,1,'#748376')}
 gymRect(c,20,11,39,3,'#F3D99D');gymRect(c,255,11,39,3,'#F3D99D');
}
function gymBench(c){gymRect(c,70,178,181,10,'#35443B');gymRect(c,88,145,10,40,GCOL.iron);gymRect(c,216,145,10,40,GCOL.iron);gymFrame(c,61,83,199,69,'#414F48');gymRect(c,67,88,187,4,'#65746B');gymRect(c,67,144,187,3,'#283530')}
function gymPerson(c,x,y,shirt=GCOL.green,held=false){gymRect(c,x-9,y-29,18,15,'#332B24');gymRect(c,x-7,y-28,14,14,'#E8B28A');gymRect(c,x-6,y-29,10,3,'#3F302A');gymRect(c,x-5,y-24,2,2,'#563C28');gymRect(c,x+3,y-24,2,2,'#563C28');gymRect(c,x-2,y-18,5,1,'#965C44');gymRect(c,x-11,y-14,22,19,shirt);gymRect(c,x-8,y-11,15,2,'#FFFFFF38');gymRect(c,x+6,y-8,3,11,'#00000032');gymRect(c,x-10,y+2,20,3,'#00000022');gymRect(c,x-13,y-12,5,15,'#E8B28A');gymRect(c,x+8,y-12,5,15,'#E8B28A');gymRect(c,x-9,y+5,7,16,GCOL.ink);gymRect(c,x+2,y+5,7,16,GCOL.ink);gymRect(c,x-12,y+19,10,4,'#D0C7A4');gymRect(c,x+2,y+19,10,4,'#D0C7A4');if(held){gymRect(c,x+9,y-3,19,4,GCOL.steel);gymDisc(c,x+25,y-1,7,GCOL.iron)}}
function gymMeter(c,x,y,w,h,v,color=GCOL.green){gymFrame(c,x,y,w,h,GCOL.ink);gymRect(c,x+3,y+3,(w-6)*gClamp(v,0,1),h-6,color)}
function gymItem(c,type,x,y,scale=1){c.save();c.translate(Math.round(x),Math.round(y));c.scale(scale,scale);if(type==='towel'){gymRect(c,-13,-9,26,18,GCOL.ink);gymRect(c,-11,-7,22,14,'#E3DAB8');gymRect(c,-10,-5,19,3,'#F9EDCC');gymRect(c,-8,3,15,2,'#B5AD90')}else if(type==='water'){gymFrame(c,-8,-16,16,31,GCOL.blue);gymRect(c,-5,-20,10,5,GCOL.cream);gymRect(c,-4,-9,3,16,'#CEDECF');gymRect(c,-7,0,14,6,'#436D7B')}else{gymFrame(c,-11,-8,22,16,GCOL.gold);gymRect(c,-7,-4,14,2,'#967636');gymRect(c,-7,1,8,2,'#967636')}c.restore()}
function gymPreviewDraw20(){let can=$('#gymPreview20');if(!can)return;let c=can.getContext('2d');c.save();c.scale(1,180/220);gymBase(c);gymBench(c);gymPerson(c,45,132,'#BB8758',true);gymDisc(c,278,174,20,GCOL.iron,'45');gymText(c,'GYM DUTY',160,55,GCOL.cream,17,'center');c.restore()}
function gymShuffle(a){for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function arcadePage20(){let dur=[30,60,90,120].includes(S.arcade.duration)?S.arcade.duration:60;return `<h1 class="main-screen-title">Arcade</h1>${tourPanel('arcade')}<div class="games-hero"><h2>Gym Duty</h2><p>Think you've got what it takes to run a gym? Prove it.</p><canvas id="gymPreview20" width="320" height="180" aria-label="Pixel gym"></canvas></div><div class="card stack"><div class="arcade-row"><strong>Shift length</strong><span>14 scenes</span></div><div class="seg">${[30,60,90,120].map(t=>btn(t+'s',`setDuration20(${t});render()`,dur===t?'active':'')).join('')}</div>${btn('Play Gym Duty','startGymFromPage20()','primary')}</div><div class="game-stats"><div class="card"><small>High score</small><strong>${S.arcade.best||0}</strong></div><div class="card"><small>Tasks completed</small><strong>${S.arcade.tasks||0}</strong></div></div>`}
function setDuration20(v){let n=Number(v);if(![30,60,90,120].includes(n))return false;S.arcade.duration=n;save();return true}
function startGymFromPage20(){startGym20([30,60,90,120].includes(S.arcade.duration)?S.arcade.duration:60)}
function restGamePanel20(){modal(`<h2>Gym Duty</h2>${bcMarkup("Think you've got what it takes to run a gym? Prove it.",{key:'rest21',pose:'smirk'})}<div class="seg">${[30,60,90,120].map(t=>btn(t+'s',`setDuration20(${t});closeM(true);startGym20(${t})`)).join('')}</div>${btn('Not now','closeM()','plain wide')}`)}
function startGym20(seconds){
 if(window.gym20Running||![30,60,90,120].includes(+seconds))return;bcHidePopup();closeM(true);let ov=$('#gymGame');ov.hidden=false;window.gym20Running=true;
 gym20={duration:+seconds,deadline:Date.now()+seconds*1000,score:0,completed:0,attempts:0,combo:0,bestCombo:0,bag:[],last:'',objects:[],pointer:null,transition:0,epoch:profileEpoch,lastFrame:performance.now(),fx:[],assisted:false};
 ov.innerHTML='<div class="gym-wrap"><div class="gym-top"><span>GYM DUTY</span><span id="gymClock20">0:00</span><button aria-label="End Gym Duty" onclick="finishGym20(false)">End</button></div><div class="gym-meter"><i id="gymMeter20"></i></div><div class="gym-controls gym-scorecard"><span id="gymScore20">0000</span><span id="gymCombo20">COMBO ×1</span><span id="gymTasks20">0 CLEARED</span></div><h2 class="gym-task" id="gymTitle20"></h2><p class="gym-instruction" id="gymHint20"></p><canvas id="gymCanvas20" class="gym-scene" width="320" height="220" tabindex="0" aria-label="Gym Duty game"></canvas><div class="gym-controls"><button class="gym-alt" onclick="skipGymTask20()">Skip</button><button class="gym-alt" onclick="gymAssist20()">Assist (unranked)</button></div></div>';
 let can=$('#gymCanvas20');can.addEventListener('pointerdown',gymDown20);can.addEventListener('pointermove',gymMove20);can.addEventListener('pointerup',gymUp20);can.addEventListener('pointercancel',gymCancel20);can.addEventListener('lostpointercapture',gymCancel20);can.addEventListener('keydown',e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();gymAssist20()}});can.focus({preventScroll:true});nextGymTask20();gymFrame20=requestAnimationFrame(gymLoop20);
 let v=S.drafts[day()?.id];if(v&&!v.practice&&draftHasWork(v)){v.lastActivity=Date.now();save()}
}
function gymHUD(){let g=gym20;$('#gymScore20').textContent=String(g.score).padStart(4,'0');$('#gymTasks20').textContent=g.completed+' CLEARED';$('#gymCombo20').textContent='COMBO ×'+(1+Math.min(4,g.combo));}
function nextGymTask20(forced){
 let g=gym20;if(!g||!window.gym20Running)return;
 if(!g.bag.length){g.bag=gymShuffle(gymTasks20.map(t=>t.id));if(g.bag.at(-1)===g.last)[g.bag[g.bag.length-1],g.bag[0]]=[g.bag[0],g.bag[g.bag.length-1]]}
 let id=forced||g.bag.pop();g.last=id;g.task=gymTasks20.find(t=>t.id===id);g.objects=[];g.pointer=null;g.transition=0;g.started=performance.now();g.attempts++;g.fx=[];g.level=Math.min(6,Math.floor(g.completed/3));g.state={};let l=g.level,s=g.state;
 const obj=(x,y,r,extra={})=>({x,y,r,done:false,...extra});
 if(id==='bench'||id==='window'||id==='mop'){let n=(id==='mop'?5:6)+Math.min(4,l);let cols=id==='mop'?5:3;for(let i=0;i<n;i++){let x=id==='mop'?38+(i%cols)*58:85+(i%cols)*73,y=id==='bench'?95+Math.floor(i/cols)*17:id==='window'?54+Math.floor(i/cols)*35:151+Math.floor(i/cols)*40;g.objects.push(obj(x+gRand(-6,6),y+gRand(-4,4),id==='mop'?13:9,{clean:0}))}}
 if(id==='trash'){s.binX=253;s.binY=104;s.flight=null;for(let i=0;i<2+Math.min(3,l);i++)g.objects.push(obj(35+i*42,178,12,{homeX:35+i*42,homeY:178,color:['#E4D4AD','#9EBFC2','#DDAB6C'][i%3]}))}
 if(id==='rack'||id==='lock'){let vals=id==='rack'?[10,25,45]:[1,2,3,4],n=id==='rack'?3+Math.min(2,l):3+Math.min(1,l);let seq=gymShuffle(Array.from({length:n},(_,i)=>vals[i%vals.length]));seq.forEach((v,i)=>g.objects.push(obj(38+i*(244/Math.max(1,n-1)),178,15,{v,homeX:38+i*(244/Math.max(1,n-1)),homeY:178})))}
 if(id==='etiquette'){for(let i=0;i<4+Math.min(4,l);i++)g.objects.push(obj(25-i*51,111+(i%2)*43,17,{speed:30+l*7+i*2,warning:i!==1&&i%4!==3}))}
 if(id==='switch'){for(let i=0;i<6;i++)g.objects.push(obj(70+i%3*90,81+Math.floor(i/3)*76,21,{lit:Math.random()<.68}));if(!g.objects.some(o=>o.lit))g.objects[0].lit=true;if(g.objects.every(o=>o.lit))g.objects[2].lit=false;}
 if(id==='towel'){s.basket=160;s.caught=0;s.need=3+Math.min(3,l);s.spawn=0;s.spawned=0;s.falls=[]}
 if(id==='water'){s.fill=0;s.holding=false;s.target=.66+gRand(-.07,.12);s.zone=Math.max(.055,.115-l*.009);s.n=0;s.need=2+Math.min(2,Math.floor(l/2))}
 if(id==='member'||id==='rush'){s.n=0;s.need=3+Math.min(3,l);s.cards=Array.from({length:s.need},(_,i)=>id==='member'?{valid:Math.random()>.42,num:Math.floor(gRand(100,999))}:{type:['towel','water','pass'][Math.floor(Math.random()*3)]});if(id==='member'&&s.cards.every(c=>c.valid))s.cards[1].valid=false;}
 if(id==='spot'){s.phase=.04;s.n=0;s.need=3+Math.min(2,l);s.zone=Math.max(.09,.19-l*.012);s.target=gRand(.46,.67)}
 if(id==='plunger'){s.pressure=0;s.water=.45;s.pumps=0;s.lastPump=0;s.need=7+Math.min(5,l);s.plunge=0;s.dy=0;s.nextDir=1}
 $('#gymTitle20').textContent=g.task.name;$('#gymHint20').textContent=g.task.hint;gymHUD()
}
function gymFX(x,y,txt,color=GCOL.green){let g=gym20;if(!g)return;g.fx.push({x,y,text:txt,color,t:performance.now()});for(let i=0;i<7;i++)g.fx.push({x,y,vx:gRand(-55,55),vy:gRand(-75,-15),color,t:performance.now()})}
function gymBad(x=160,y=107){let g=gym20;g.combo=0;g.score=Math.max(0,g.score-3);gymFX(x,y,'MISS',GCOL.red);navigator.vibrate?.(8);gymHUD()}
function gymPointAward(x,y,n=10){let g=gym20;g.score+=n;gymFX(x,y,'+'+n);gymHUD()}
function gymSceneDone(){let g=gym20;if(!g||g.transition)return;g.completed++;g.combo++;g.bestCombo=Math.max(g.bestCombo,g.combo);let bonus=20+5*Math.min(8,g.combo-1);g.score+=bonus;g.bonus=bonus;g.success=true;g.transition=performance.now()+240;g.pointer=null;gymHUD();navigator.vibrate?.(12)}
function gymRequired20(o){return gym20.task.id==='etiquette'?o.warning:gym20.task.id==='switch'?o.lit:true}
function gymCompleteObject20(o){if(!o||o.done||gym20.transition)return;o.done=true;gymPointAward(o.x,o.y);if(gym20.objects.filter(gymRequired20).every(x=>x.done))gymSceneDone()}
function gymHit(o,x,y,pad=0){return Math.hypot(o.x-x,o.y-y)<=o.r+pad}
function gymPoint(ev){let el=ev.currentTarget,r=el.getBoundingClientRect(),bx=el.clientLeft||0,by=el.clientTop||0,w=el.clientWidth||r.width,h=el.clientHeight||r.height,scale=Math.min(w/320,h/220),ox=(w-320*scale)/2,oy=(h-220*scale)/2;return {x:gClamp((ev.clientX-r.left-bx-ox)/scale,0,320),y:gClamp((ev.clientY-r.top-by-oy)/scale,0,220)}}
function gymClean20(x,y){let g=gym20;if(g.transition)return;for(let o of g.objects){if(!o.done&&gymHit(o,x,y,g.task.id==='mop'?15:10)){gymCompleteObject20(o)}}}
function gymChoice(id){let g=gym20,s=g.state,card=s.cards[s.n];if(!card||g.transition)return;let ok=g.task.id==='member'?id===card.valid:id===card.type;if(ok){gymPointAward(160,120);s.n++;if(s.n>=s.need)gymSceneDone()}else gymBad(160,120)}
function gymPump(){let g=gym20,s=g.state,now=performance.now();if(now-s.lastPump<105||g.transition)return;s.lastPump=now;s.pumps++;s.plunge=now+140;s.pressure=Math.min(1,s.pressure+1/s.need);s.water=Math.max(.12,s.water-.045);gymPointAward(180,114,3);if(s.pumps>=s.need)gymSceneDone()}
function gymDown20(e){
 let g=gym20;if(!g||g.transition||g.pointer||!window.gym20Running)return;e.preventDefault();let q=gymPoint(e),k=g.task.id,s=g.state;try{e.currentTarget.setPointerCapture?.(e.pointerId)}catch{};g.pointer={id:e.pointerId,...q,sx:q.x,sy:q.y,at:performance.now(),obj:null};
 if(['bench','window','mop'].includes(k))gymClean20(q.x,q.y);
 if(['trash','rack','lock'].includes(k)){if(k==='trash'&&s.flight)return;g.pointer.obj=[...g.objects].reverse().find(o=>!o.done&&gymHit(o,q.x,q.y,10));if(g.pointer.obj){let o=g.pointer.obj;g.pointer.ox=o.x;g.pointer.oy=o.y}}
 if(k==='etiquette'||k==='switch'){let o=g.objects.find(o=>!o.done&&gymHit(o,q.x,q.y,12));if(o&&gymRequired20(o))gymCompleteObject20(o);else if(o)gymBad(q.x,q.y)}
 if(k==='towel')s.basket=gClamp(q.x,30,290);
 if(k==='water'&&q.y>42){s.holding=true}
 if(k==='rush'&&q.y>145)gymChoice(q.x<111?'towel':q.x<210?'water':'pass');
 if(k==='member'&&q.y>153)gymChoice(q.x>160);
 if(k==='spot'&&q.y>113){if(Math.abs(s.phase-s.target)<=s.zone/2){gymPointAward(160,120);s.n++;s.target=gRand(.28,.76);if(s.n>=s.need)gymSceneDone()}else gymBad(q.x,q.y)}
 if(k==='plunger'&&q.y>45){gymPump();s.dy=q.y;s.nextDir=1}
}
function gymMove20(e){let g=gym20,p=g?.pointer;if(!p||p.id!==e.pointerId||g.transition)return;e.preventDefault();let q=gymPoint(e),k=g.task.id,s=g.state;
 if(['bench','window','mop'].includes(k)){let steps=Math.max(1,Math.ceil(Math.hypot(q.x-p.x,q.y-p.y)/6));for(let i=1;i<=steps&&g.pointer;i++)gymClean20(p.x+(q.x-p.x)*i/steps,p.y+(q.y-p.y)*i/steps)}
 if(['rack','lock'].includes(k)&&p.obj&&!p.obj.done){p.obj.x=q.x;p.obj.y=q.y}
 if(k==='towel')s.basket=gClamp(q.x,30,290);
 if(k==='plunger'){if((q.y-s.dy)*s.nextDir>22){gymPump();s.dy=q.y;s.nextDir*=-1}}
 p.x=q.x;p.y=q.y;
}
function gymUp20(e){let g=gym20,p=g?.pointer;if(!p||p.id!==e.pointerId)return;let q=gymPoint(e),o=p.obj,s=g.state,k=g.task.id;g.pointer=null;if(g.transition)return;
 if(o&&!o.done&&(k==='rack'||k==='lock')){let tx=k==='rack'?{10:70,25:160,45:250}[o.v]:40+(o.v-1)*80;if(Math.abs(q.x-tx)<(k==='rack'?36:32)&&q.y>32&&q.y<137)gymCompleteObject20(o);else{o.x=p.ox;o.y=p.oy;gymBad(q.x,q.y)}}
 if(o&&!o.done&&k==='trash'&&!s.flight){let dx=q.x-p.sx,dy=q.y-p.sy;if(Math.abs(q.x-s.binX)<24&&Math.abs(q.y-s.binY)<15){gymCompleteObject20(o)}else if(Math.hypot(dx,dy)>14){let t=.48;let scale=1.12;s.flight={o,x:o.x,y:o.y,vx:dx*scale/t,vy:dy*scale/t-110,age:0};}else gymBad(q.x,q.y)}
 if(k==='water'&&s.holding){s.holding=false;if(Math.abs(s.fill-s.target)<=s.zone){gymPointAward(160,100,15);s.n++;s.fill=0;s.target=gRand(.63,.82);if(s.n>=s.need)gymSceneDone()}else{gymBad(160,100);s.fill=0}}
 if(k==='member'&&p.sy<153&&Math.abs(q.x-p.sx)>35)gymChoice(q.x>p.sx)
}
function gymCancel20(e){let g=gym20,p=g?.pointer;if(!p||p.id!==e.pointerId)return;if(p.obj&&!p.obj.done){p.obj.x=p.ox;p.obj.y=p.oy}if(g.state)g.state.holding=false;g.pointer=null}
function gymFailScene(){let g=gym20;g.combo=0;g.success=false;g.transition=performance.now()+230;g.pointer=null;gymHUD()}
function skipGymTask20(){if(gym20&&!gym20.transition)gymFailScene()}
function gymAssist20(){let g=gym20;if(!g||g.transition)return;g.assisted=true;let o=g.objects.find(x=>!x.done&&gymRequired20(x));if(o)gymCompleteObject20(o);else{gymPointAward(160,120,5);gymSceneDone()}}
function gymUpdateScene(dt,now){let g=gym20,k=g.task.id,s=g.state,l=g.level;if(g.transition)return;
 // Maximum scene dwell prevents a stuck task from consuming the entire shift.
 if(now-g.started>(k==='towel'?16000:14500)){gymFailScene();return}
 if(k==='trash'){
  s.binX=253+Math.sin((now-g.started)/650)*Math.min(17,l*3);
  if(s.flight){let f=s.flight;let prevY=f.y;f.age+=dt;f.vy+=470*dt;f.x+=f.vx*dt;f.y+=f.vy*dt;f.o.x=f.x;f.o.y=f.y;
   if(Math.abs(f.x-s.binX)<27&&Math.abs(f.y-s.binY)<15&&(f.vy>0||f.age>.28)){gymCompleteObject20(f.o);s.flight=null}
   else if(f.x<-15||f.x>335||f.y>230||f.age>1.5){let o=f.o;o.x=o.homeX;o.y=o.homeY;s.flight=null;gymBad(gClamp(f.x,20,300),gClamp(f.y,20,200))}
  }
 }
 if(k==='etiquette')for(let o of g.objects){if(o.done)continue;o.x+=o.speed*dt;if(o.x>340){if(o.warning){o.x=-25;gymBad(285,o.y)}else o.done=true}}
 if(k==='towel'){
  s.spawn-=dt;if(s.spawn<=0&&s.spawned<s.need+8){s.spawned++;s.spawn=Math.max(.43,.88-l*.06);s.falls.push({x:Math.round(gRand(30,290)),y:15,vy:69+l*13+gRand(0,25)})}
  for(let o of s.falls){if(o.done)continue;o.y+=o.vy*dt;if(o.y>166){if(Math.abs(o.x-s.basket)<32&&o.y<197){o.done=true;s.caught++;gymPointAward(o.x,165);if(s.caught>=s.need)gymSceneDone()}else if(o.y>219){o.done=true;gymBad(o.x,190)}}}s.falls=s.falls.filter(o=>!o.done)
 }
 if(k==='water'&&s.holding){s.fill=Math.min(1.15,s.fill+dt*(.40+.035*l));if(s.fill>1.04){s.holding=false;gymBad(160,90);s.fill=0}}
 if(k==='spot')s.phase=(s.phase+dt*(.53+.09*l))%1;
 if(k==='plunger'){s.pressure=Math.max(0,s.pressure-dt*.055);s.water=Math.min(.98,s.water+dt*(.035+l*.008));if(s.water>=.97){gymBad(160,100);s.water=.53;s.pumps=Math.max(0,s.pumps-2)}}
}
function gymTarget(c,x,y,w,h,label,color=GCOL.iron){gymFrame(c,x,y,w,h,color);gymText(c,label,x+w/2,y+h/2,GCOL.cream,11,'center')}
function drawGym20(){let g=gym20,can=$('#gymCanvas20');if(!g||!can)return;let c=can.getContext('2d'),k=g.task.id,s=g.state,now=performance.now();gymBase(c,['lock','towel'].includes(k)?'locker':['plunger','water','mop'].includes(k)?'bath':['rush','member'].includes(k)?'front':'gym');
 if(k==='bench'||k==='window'||k==='mop'){
  if(k==='bench')gymBench(c);if(k==='window'){gymFrame(c,53,29,214,143,'#476367');gymRect(c,60,36,200,130,'#9BBEC0');gymRect(c,60,98,200,4,'#D6DCD0');gymRect(c,157,36,4,130,'#D6DCD0');gymRect(c,67,42,32,4,'#DBE5DA')}
  if(k==='mop'){gymFrame(c,254,61,40,35,'#697B7B');gymRect(c,258,66,32,23,GCOL.blue);gymText(c,'WET',273,103,GCOL.gold,8,'center');gymRect(c,24,65,21,46,GCOL.iron);gymRect(c,28,69,13,38,'#A9B5A1')}
  for(let o of g.objects){if(o.done)continue;let col=k==='window'?'#687F7A':'#83ADB7';gymRect(c,o.x-o.r,o.y-4,o.r*2,8,col);gymRect(c,o.x-o.r+3,o.y-7,o.r*2-6,14,col);if(k==='mop'){gymRect(c,o.x-16,o.y+3,7,3,col);gymRect(c,o.x+8,o.y-10,4,3,col)}else gymRect(c,o.x-5,o.y-o.r,8,o.r*2,col);gymRect(c,o.x-7,o.y-4,6,2,'#DCE9DD');gymRect(c,o.x+2,o.y+3,8,2,'#426F7B')}
  if(g.pointer){let {x,y}=g.pointer;if(k==='bench'){gymFrame(c,x-12,y-7,24,15,GCOL.gold)}else if(k==='window'){gymRect(c,x-16,y-6,32,6,GCOL.cream);gymRect(c,x-3,y,6,23,GCOL.ink)}else{gymRect(c,x-3,y-36,5,32,'#AE8D58');gymFrame(c,x-15,y-4,30,13,GCOL.cream);for(let j=-10;j<=10;j+=5)gymRect(c,x+j,y+8,3,5,'#B0B5A4')}}
 }
 else if(k==='trash'){
  gymFrame(c,s.binX-25,s.binY+3,50,64,'#405D4D');gymRect(c,s.binX-29,s.binY-4,58,10,GCOL.ink);gymRect(c,s.binX-24,s.binY,48,5,'#101C16');gymText(c,'BIN',s.binX,s.binY+29,GCOL.cream,11,'center');for(let x=-16;x<20;x+=9)gymRect(c,s.binX+x,s.binY+39,3,16,'#2A4237');gymRect(c,s.binX-18,s.binY+8,36,2,'#718B72');
  for(let o of g.objects)if(!o.done){gymRect(c,o.x-10,o.y-7,20,14,GCOL.ink);gymRect(c,o.x-8,o.y-8,15,14,o.color);gymRect(c,o.x-3,o.y-9,9,4,GCOL.cream)}
  let p=g.pointer;if(p?.obj){let dx=p.x-p.sx,dy=p.y-p.sy;for(let t=.09;t<.85;t+=.09){let x=p.obj.x+dx*1.12/.48*t,y=p.obj.y+(dy*1.12/.48-110)*t+235*t*t;gymRect(c,x-2,y-2,4,4,GCOL.gold)}gymText(c,'RELEASE TO THROW',160,209,GCOL.cream,8,'center')}
 }
 else if(k==='rack'||k==='lock'){
  let vals=k==='rack'?[10,25,45]:[1,2,3,4];vals.forEach((v,i)=>{let x=k==='rack'?70+i*90:40+i*80;gymFrame(c,x-32,38,64,97,k==='rack'?'#455348':'#667E7F');gymText(c,k==='rack'?v+' LB':'NO. '+v,x,53,GCOL.gold,10,'center');if(k==='rack'){gymRect(c,x-25,97,50,5,GCOL.ink);gymDisc(c,x,81,14,GCOL.iron)}else{gymRect(c,x-23,59,46,3,'#405B5C');gymRect(c,x+13,93,5,12,GCOL.cream);gymRect(c,x-22,125,44,3,'#344A4C')}let n=g.objects.filter(o=>o.done&&o.v===v).length;if(n)gymText(c,'✓ '+n,x,116,GCOL.green,9,'center')});
  for(let o of g.objects)if(!o.done){if(k==='rack')gymDisc(c,o.x,o.y,15,GCOL.iron,String(o.v));else{gymFrame(c,o.x-13,o.y-8,19,17,GCOL.gold);gymRect(c,o.x+5,o.y-2,16,5,GCOL.gold);gymRect(c,o.x+14,o.y+2,4,5,GCOL.gold);gymText(c,o.v,o.x-4,o.y,GCOL.ink,10,'center')}}
 }
 else if(k==='etiquette'){gymFrame(c,275,74,38,99,'#40514A');gymText(c,'EXIT',294,66,GCOL.cream,9,'center');for(let o of g.objects)if(!o.done&&o.x>-22&&o.x<340){gymPerson(c,o.x,o.y,o.warning?GCOL.red:GCOL.green,o.warning);if(o.warning)gymText(c,'!',o.x,o.y-40,GCOL.gold,20,'center')}}
 else if(k==='switch'){gymFrame(c,34,38,252,160,'#C0C6B0');for(let o of g.objects){gymFrame(c,o.x-23,o.y-21,46,42,'#4C5C53');gymRect(c,o.x-8,o.y-14,16,28,GCOL.ink);gymRect(c,o.x-6,o.y+(o.done||!o.lit?2:-12),12,10,o.done?'#718275':o.lit?GCOL.gold:GCOL.green);gymText(c,o.done?'OFF':o.lit?'ON':'KEEP',o.x,o.y+28,GCOL.ink,8,'center')}}
 else if(k==='rush'||k==='member'){
  gymFrame(c,16,129,288,28,'#A38D65');gymRect(c,22,132,276,4,'#D6BB83');gymPerson(c,40,102,'#C58E62');
  let card=s.cards[s.n];if(card){if(k==='rush'){gymFrame(c,97,42,126,76,'#E4D7AF');gymText(c,'NEED:',160,55,GCOL.ink,10,'center');gymItem(c,card.type,160,88,1.1);['towel','water','pass'].forEach((a,i)=>{let x=58+i*102;gymTarget(c,x-42,159,84,52,'','#394D40');gymItem(c,a,x,179);gymText(c,a.toUpperCase(),x,202,GCOL.cream,8,'center')})}else{gymFrame(c,87,36,146,87,'#E0D4B1');gymText(c,'MEMBER #'+card.num,160,49,GCOL.ink,10,'center');gymRect(c,100,63,22,24,'#788D76');gymText(c,card.valid?'VALID':'EXPIRED',176,80,card.valid?'#235B38':'#9A362A',14,'center');gymText(c,'SWIPE OR TAP',160,111,GCOL.ink,7,'center');gymTarget(c,24,164,126,43,'✕ REJECT','#8B473C');gymTarget(c,170,164,126,43,'✓ ADMIT','#396C49')}}
  gymText(c,s.n+'/'+s.need,160,17,GCOL.cream,10,'center')
 }
 else if(k==='towel'){
  gymFrame(c,32,39,256,21,'#45584D');gymText(c,'LAUNDRY DROP',160,50,GCOL.cream,10,'center');for(let o of s.falls)gymItem(c,'towel',o.x,o.y,1);
  gymFrame(c,s.basket-29,173,58,31,'#957C50');for(let x=-20;x<28;x+=10)gymRect(c,s.basket+x,179,3,19,'#594C37');gymRect(c,s.basket-33,169,66,6,GCOL.ink);gymRect(c,s.basket-29,170,58,2,'#D0A866');gymRect(c,s.basket-26,188,52,3,'#B49A65');gymRect(c,s.basket-23,202,46,3,'#2B362E');gymText(c,s.caught+'/'+s.need+' CAUGHT',160,213,GCOL.cream,9,'center')
 }
 else if(k==='water'){
  gymFrame(c,111,28,100,153,'#414E4E');gymRect(c,118,35,86,141,'#BBD1C5');let floor=172,h=132;gymRect(c,122,floor-h*gClamp(s.fill,0,1),78,h*gClamp(s.fill,0,1),GCOL.blue);if(s.fill>0){gymRect(c,124,floor-h*gClamp(s.fill,0,1),74,2,'#D1EFF0');for(let i=0;i<3;i++)gymRect(c,134+i*21,floor-h*gClamp(s.fill,0,1)+6+(i*3),2,3,'#D2E7E1')}for(let i=1;i<=4;i++)gymRect(c,119,floor-26*i,5,1,'#5A7B78');gymRect(c,118,floor-h*(s.target+s.zone),86,2,GCOL.green);gymRect(c,118,floor-h*(s.target-s.zone),86,2,GCOL.green);gymRect(c,204,floor-h*(s.target+s.zone),7,2*h*s.zone,GCOL.green);gymText(c,'TARGET',245,floor-h*s.target,GCOL.cream,9,'center');
  gymTarget(c,105,184,110,28,s.holding?'RELEASE':'HOLD TO FILL','#3A6550');gymText(c,s.n+'/'+s.need+' FILLED',160,16,GCOL.cream,10,'center')
 }
 else if(k==='spot'){
  gymBench(c);gymRect(c,110,88,102,22,'#273B33');gymRect(c,147,79,26,23,'#52392C');gymRect(c,149,82,22,19,'#E8B28A');gymRect(c,153,88,3,3,'#573D2C');gymRect(c,164,88,3,3,'#573D2C');gymRect(c,136,101,49,24,'#C38860');gymRect(c,141,103,38,3,'#E6AB7C');gymRect(c,140,125,16,13,'#242F2C');gymRect(c,167,125,16,13,'#242F2C');let yy=88-15*s.n/s.need;gymRect(c,107,yy+4,6,101-yy,'#E8B28A');gymRect(c,208,yy+4,6,101-yy,'#E8B28A');gymRect(c,59,yy,202,7,GCOL.steel);gymDisc(c,75,yy,17,GCOL.iron);gymDisc(c,245,yy,17,GCOL.iron);gymMeter(c,37,133,246,19,1,'#42594A');gymRect(c,40+240*(s.target-s.zone/2),136,240*s.zone,13,GCOL.green);gymRect(c,40+240*s.phase-2,132,4,21,GCOL.cream);gymTarget(c,106,169,108,39,'SPOT!','#486D49');gymText(c,s.n+'/'+s.need+' REPS',160,18,GCOL.cream,10,'center');
 }
 else if(k==='plunger'){
  gymFrame(c,93,55,70,62,'#D1DACE');gymRect(c,100,60,56,7,'#EDF1D8');gymRect(c,143,70,11,4,'#798D8D');gymRect(c,99,83,5,21,'#EDF1D8');gymFrame(c,84,113,151,45,'#E2E3CA');gymRect(c,89,119,141,3,'#F4EFDA');gymRect(c,93,122,134,25,'#526F75');gymRect(c,99,141-19*s.water,122,19*s.water,'#76AACA');gymRect(c,105,140-19*s.water,32,2,'#D0E7DF');gymRect(c,94,158,130,8,'#C6D4CB');gymRect(c,104,166,109,13,'#B8CBC3');gymRect(c,117,179,84,15,'#C6D4CB');gymRect(c,112,194,94,7,GCOL.ink);
  let y=now<s.plunge?122:105;gymRect(c,176,y-57,7,61,'#B59866');gymRect(c,168,y-61,23,7,'#9D8252');gymRect(c,163,y,34,13,GCOL.red);gymRect(c,159,y+10,42,5,'#713F32');gymMeter(c,35,33,250,12,s.pumps/s.need,GCOL.green);gymText(c,'CLEAR THE CLOG',160,20,GCOL.cream,10,'center');gymText(c,'PUMP!',260,187,GCOL.gold,14,'center')
 }
 for(let f of g.fx){let t=(now-f.t)/1000;if(t>.52)continue;if(f.text)gymText(c,f.text,f.x,f.y-20*t,f.color,10,'center');else gymRect(c,f.x+f.vx*t,f.y+f.vy*t+70*t*t,3,3,f.color)}g.fx=g.fx.filter(f=>now-f.t<540);
 if(g.transition){gymRect(c,0,0,320,220,'#15251D99');gymFrame(c,83,91,154,37,g.success?'#376247':'#6C4B35');gymText(c,g.success?'JOB DONE!  +'+g.bonus:'NEXT JOB',160,110,g.success?GCOL.cream:GCOL.gold,13,'center')}
}
function gymLoop20(now){if(!window.gym20Running||!gym20)return;let g=gym20;if(g.epoch!==profileEpoch){finishGym20(false);return}let left=Math.max(0,g.deadline-Date.now());if(!left){finishGym20(true);return}let sec=Math.ceil(left/1000);$('#gymClock20').textContent=Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0');$('#gymMeter20').style.width=(100*left/(g.duration*1000))+'%';let dt=Math.min(.055,Math.max(0,(now-g.lastFrame)/1000));g.lastFrame=now;if(g.transition&&now>=g.transition)nextGymTask20();if(!g.transition)gymUpdateScene(dt,now);drawGym20();gymFrame20=requestAnimationFrame(gymLoop20)}
function finishGym20(expired){let g=gym20;if(!g||!window.gym20Running)return;window.gym20Running=false;cancelAnimationFrame(gymFrame20);if(g.epoch!==profileEpoch){$('#gymGame').hidden=true;gym20=null;return}let a=S.arcade,record=expired&&!g.assisted&&g.score>(a.best||0);a.played=(a.played||0)+1;a.tasks=(a.tasks||0)+g.completed;if(expired&&!g.assisted)a.best=Math.max(a.best||0,g.score);let v=S.drafts[day()?.id];if(v&&!v.practice&&draftHasWork(v))v.lastActivity=Date.now();save();if(expired)navigator.vibrate?.([70,45,70]);let lines=["Congratulations. You're employee of the minute. Now back to the weights.","You're fired. From gym duty, anyway. Back to lifting.","Not bad. But last I checked, you came here to lift.","Your shift is over. The dumbbells aren't going to lift themselves."];let line=lines[Math.floor(Math.random()*lines.length)];$('#gymGame').innerHTML=`<div class="gym-wrap"><div class="gym-result"><small>${record?'NEW HIGH SCORE':'SHIFT COMPLETE'}</small><h2>${g.score} points</h2><div class="gym-controls"><span>${g.completed} jobs cleared</span><span>Best combo ×${g.bestCombo+1}</span></div>${bcMarkup(line,{key:'gym-end-'+Date.now(),pose:'cheer'})}${btn('Return to '+(tab==='workout'&&workoutView==='session'?'workout':'arcade'),'closeGym20()','primary')}</div></div>`;bcInit($('#gymGame'));$('#gymGame').querySelector('button.primary')?.focus()}
function closeGym20(){let ov=$('#gymGame');ov.hidden=true;ov.querySelectorAll('.bc-dialogue').forEach(bcStop);ov.innerHTML='';gym20=null;render()}
