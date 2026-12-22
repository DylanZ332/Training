/* Gym Duty 2.2 — Golden Era pixel artwork, 640×440 canvas, original logical gameplay. */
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
const gClamp=(n,a,b)=>Math.max(a,Math.min(b,n)),gRand=(a,b)=>a+Math.random()*(b-a);
function gymRect(c,x,y,w,h,col){c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),Math.max(0,Math.round(w)),Math.max(0,Math.round(h)))}
function gymText(c,t,x,y,col=GCOL.cream,size=10,align='left'){c.fillStyle=col;c.font='bold '+size+'px monospace';c.textAlign=align;c.textBaseline='middle';c.fillText(String(t),Math.round(x),Math.round(y))}
function gymFrame(c,x,y,w,h,col=GCOL.iron,border=GCOL.ink){gymRect(c,x,y,w,h,border);gymRect(c,x+2,y+2,w-4,h-4,col);gymRect(c,x+3,y+3,w-6,2,'#ffffff28');gymRect(c,x+2,y+h-4,w-4,2,'#00000030')}
/* Golden Era rendering layer. All drawing coordinates remain in the original
   320 × 220 logical playfield, independent of the higher-resolution canvas. */
const GCOL={ink:'#302A24',shadow:'#543C2D',wall:'#E7C998',floor:'#BB935C',cream:'#FFF1D2',gold:'#F6C862',green:'#5DCD92',red:'#E66F59',blue:'#65C7DA',iron:'#45423B',steel:'#B6B6A4'};
let gymArt22=null;
if(typeof Image!=='undefined'){
 gymArt22=new Image();gymArt22.onload=()=>{if(typeof $==='function'&&!window.gym20Running)gymPreviewDraw20()};gymArt22.src='./gym-golden-atlas.png';
}
const gymRooms22={gym:0,locker:1,bath:2,front:3};
function gymPoly(c,pts,col){c.fillStyle=col;c.beginPath();c.moveTo(Math.round(pts[0][0]),Math.round(pts[0][1]));for(let i=1;i<pts.length;i++)c.lineTo(Math.round(pts[i][0]),Math.round(pts[i][1]));c.closePath();c.fill()}
function gymRim(c,x,y,w,h,col,edge=GCOL.ink){gymPoly(c,[[x+3,y],[x+w-3,y],[x+w,y+3],[x+w,y+h-3],[x+w-3,y+h],[x+3,y+h],[x,y+h-3],[x,y+3]],edge);gymPoly(c,[[x+4,y+2],[x+w-4,y+2],[x+w-2,y+4],[x+w-2,y+h-4],[x+w-4,y+h-2],[x+4,y+h-2],[x+2,y+h-4],[x+2,y+4]],col);gymRect(c,x+4,y+3,w-8,1,'#FFFFFF5A');gymRect(c,x+4,y+h-4,w-8,2,'#1C171750')}
function gymTextOutline(c,t,x,y,col=GCOL.cream,size=10,align='center'){gymText(c,t,x-1,y,'#302A24',size,align);gymText(c,t,x+1,y,'#302A24',size,align);gymText(c,t,x,y-1,'#302A24',size,align);gymText(c,t,x,y+1,'#302A24',size,align);gymText(c,t,x,y,col,size,align)}
function gymShadow(c,x,y,w,h=5){gymRect(c,x+4,y,w-8,h,'#29201E36');gymRect(c,x,y+2,w,h-3,'#29201E26')}
function gymStar(c,x,y,r,col=GCOL.gold){gymRect(c,x-1,y-r,3,2*r+1,col);gymRect(c,x-r,y-1,2*r+1,3,col);if(r>4){gymRect(c,x-3,y-3,2,2,col);gymRect(c,x+2,y+2,2,2,col)}}
function gymStatus(c,txt,x=160,y=5,w=90){gymRim(c,x-w/2,y,w,17,'#34563E','#3C2F24');gymRect(c,x-w/2+5,y+3,w-10,1,'#D7B16A');gymText(c,txt,x,y+9,GCOL.cream,9,'center')}
function gymBase(c,room='gym'){
 c.imageSmoothingEnabled=false;
 // The atlas is drawn beneath every dynamic element. A procedural fallback keeps offline/old clients playable.
 const a=gymArt22;
 if(a&&a.complete!==false&&(a.naturalWidth||a.width)>0){
  const w=a.naturalWidth||a.width,h=a.naturalHeight||a.height,i=gymRooms22[room]??0,tw=Math.floor(w/2),th=Math.floor(h/2);
  // Keep the exact logical stage bounds, with a narrow inset to avoid adjacent atlas tiles.
  c.drawImage(a,(i%2)*tw+3,Math.floor(i/2)*th+3,tw-6,th-6,0,0,320,220);
  gymRect(c,0,0,320,220,'#FFDB8D0D');
 }else{
  const bath=room==='bath',locker=room==='locker';
  gymRect(c,0,0,320,220,bath?'#B1B7A4':locker?'#C59771':'#B38550');
  gymRect(c,0,0,320,130,'#F1DAB0');gymRect(c,0,0,320,10,'#845B3F');gymRect(c,0,10,320,3,'#F3CE7D');
  for(let x=0;x<320;x+=49){gymRect(c,x,14,1,106,'#D0AF7C');gymRect(c,x+1,14,1,106,'#F7E8C5')}
  for(let y=22;y<126;y+=26)gymRect(c,0,y,320,1,'#CEAB7A77');
  gymRect(c,0,99,320,25,bath?'#9CB4A0':'#496A4E');for(let x=0;x<320;x+=13)gymRect(c,x,101,1,21,'#2F4B3C');
  gymRect(c,0,123,320,4,'#493B2D');gymRect(c,0,127,320,3,'#D5B27E');
  for(let y=133;y<220;y+=15){gymRect(c,0,y,320,1,'#6F4F3B70');for(let x=(y%30===13?0:22);x<320;x+=44){gymRect(c,x,y,1,15,'#6D543B65');gymRect(c,x+3,y+3,31,1,'#DEBB7A75')}}
  gymRim(c,8,19,70,61,'#90CCCF');gymRect(c,13,24,60,51,'#C1E5DA');for(let x=15;x<72;x+=18){gymRect(c,x,24,2,51,'#6F684B');gymRect(c,x+2,25,2,17,'#FFF5D5')}gymRect(c,13,49,60,2,'#74674F');
  gymRim(c,246,25,65,80,'#53705B');for(let y=41;y<102;y+=21){gymRect(c,250,y,57,2,'#DAC286');for(let x=257;x<304;x+=15){gymRect(c,x-5,y-9,10,7,'#403A30');gymRect(c,x-4,y-8,2,3,'#B7B39C')}}
  gymRim(c,98,32,123,56,'#EED7A6');gymRect(c,104,38,111,44,'#AFC6BE');gymRect(c,104,38,111,3,'#D9F2E2');gymRect(c,159,40,2,40,'#656951');
  for(let x=20;x<320;x+=75){gymRect(c,x,14,38,2,'#F6D995');gymRect(c,x+3,17,32,1,'#FFF2C5')}
 }
}
function gymBench(c){
 // Sculpted red leather pad, visible seams, cream/green cast-metal frame.
 gymShadow(c,56,180,208,8);gymPoly(c,[[76,147],[86,147],[91,179],[105,179],[105,184],[72,184],[72,179],[81,175]],'#332A25');
 gymPoly(c,[[80,148],[86,148],[89,178],[102,178],[102,181],[75,181],[75,179],[84,175]],'#50705B');gymRect(c,84,150,2,25,'#C2C4AB');
 gymPoly(c,[[221,147],[232,147],[237,176],[248,179],[248,184],[215,184],[215,180],[227,176]],'#332A25');gymPoly(c,[[225,149],[230,149],[234,176],[245,180],[218,180],[230,175]],'#50705B');gymRect(c,229,151,2,22,'#C2C4AB');
 gymRect(c,87,155,145,6,'#39382D');gymRect(c,91,155,136,2,'#A4A995');
 gymPoly(c,[[66,83],[254,83],[260,89],[264,144],[260,153],[61,153],[57,145],[61,89]],'#3D2924');
 gymPoly(c,[[67,85],[253,85],[258,90],[260,141],[255,149],[65,149],[61,142],[63,90]],'#A6473C');
 gymRect(c,66,90,189,5,'#CB6853');gymRect(c,68,88,185,2,'#E9A48A');gymRect(c,64,140,193,7,'#84362F');gymRect(c,68,147,184,2,'#58302A');gymRect(c,69,94,181,2,'#BA5848');
 for(let x=110;x<240;x+=48){gymRect(c,x,94,1,46,'#783B34');gymRect(c,x+1,94,1,42,'#CB7961')}
 for(let y=99;y<140;y+=7){gymRect(c,65,y,2,3,'#E7BA94');gymRect(c,253,y,2,3,'#E7BA94')}
}
function gymDisc(c,x,y,r,color=GCOL.iron,label=''){
 let q=Math.max(3,Math.round(r*.30)),v=Math.round(r*.60);
 gymPoly(c,[[x-r+q,y-r],[x+r-q,y-r],[x+r,y-r+q],[x+r,y+r-q],[x+r-q,y+r],[x-r+q,y+r],[x-r,y+r-q],[x-r,y-r+q]],'#302A26');
 gymPoly(c,[[x-r+q+1,y-r+2],[x+r-q-1,y-r+2],[x+r-2,y-r+q],[x+r-2,y+r-q],[x+r-q-1,y+r-2],[x-r+q+1,y+r-2],[x-r+2,y+r-q],[x-r+2,y-r+q]],color);
 gymRect(c,x-r+q+1,y-r+3,2*r-2*q-2,2,'#CBC0A3');gymRect(c,x-r+3,y-r+q,2,2*r-2*q,'#A59E88');
 gymPoly(c,[[x-v+2,y-v],[x+v-2,y-v],[x+v,y-v+3],[x+v,y+v-3],[x+v-2,y+v],[x-v+2,y+v],[x-v,y+v-3],[x-v,y-v+3]],'#242A2750');
 gymRect(c,x-4,y-4,8,8,'#2A2622');gymRect(c,x-3,y-3,6,6,'#A0A28F');gymRect(c,x-2,y-2,4,4,'#332F29');gymRect(c,x-1,y-1,2,2,'#D5CAB1');
 if(label)gymTextOutline(c,label,x,y+r-6,GCOL.cream,8,'center')
}
function gymPerson(c,x,y,shirt='#62835F',held=false,walk=false,now=0){
 // Original small bodybuilder sprite: a shaded face, clothing folds, socks, shoes and motion.
 let offset=walk?Math.round(Math.sin(now/90)*1):0,step=walk?Math.round(Math.sin(now/90)*3):0;y+=offset;
 const skin='#E9B67F',shade='#BC7955',light='#FFD9A0',edge='#493025',hair='#573729';
 gymShadow(c,x-14,y+23,28,4);
 gymRect(c,x-8,y+4,16,9,edge);gymRect(c,x-7,y+5,14,7,'#3C5F4B');gymRect(c,x-7,y+9,14,2,'#263D34');
 gymRect(c,x-9+step,y+12,7,10,edge);gymRect(c,x-8+step,y+12,5,8,skin);gymRect(c,x-8+step,y+18,5,4,'#F4E7C9');gymRect(c,x-12+step,y+22,10,3,edge);gymRect(c,x-11+step,y+21,9,2,'#F8E5B9');
 gymRect(c,x+2-step,y+12,7,10,edge);gymRect(c,x+3-step,y+12,5,8,skin);gymRect(c,x+3-step,y+18,5,4,'#F4E7C9');gymRect(c,x+2-step,y+22,10,3,edge);gymRect(c,x+3-step,y+21,9,2,'#F8E5B9');
 gymPoly(c,[[x-9,y-14],[x-15,y-10],[x-16,y-2],[x-12,y+4],[x-9,y+3],[x-9,y+9],[x+9,y+9],[x+9,y+3],[x+13,y+4],[x+16,y-2],[x+15,y-10],[x+9,y-14]],edge);
 gymPoly(c,[[x-11,y-12],[x-14,y-8],[x-14,y-2],[x-11,y+2],[x-9,y-1],[x-9,y-8]],skin);gymRect(c,x-13,y-8,2,6,light);
 gymPoly(c,[[x+11,y-12],[x+14,y-8],[x+14,y-2],[x+11,y+2],[x+9,y-1],[x+9,y-8]],skin);gymRect(c,x+12,y-6,2,6,shade);
 gymPoly(c,[[x-8,y-13],[x-4,y-14],[x-3,y-8],[x+3,y-8],[x+4,y-14],[x+8,y-13],[x+10,y+5],[x-10,y+5]],shirt);gymRect(c,x-7,y-5,13,2,'#FFFFFF50');gymRect(c,x+5,y-3,3,6,'#00000035');
 gymRect(c,x-4,y-17,8,5,skin);
 gymPoly(c,[[x-8,y-31],[x+6,y-31],[x+11,y-26],[x+10,y-17],[x+6,y-13],[x-6,y-13],[x-10,y-18],[x-11,y-25]],edge);
 gymPoly(c,[[x-7,y-29],[x+6,y-29],[x+9,y-24],[x+8,y-18],[x+5,y-15],[x-5,y-15],[x-8,y-19],[x-9,y-24]],skin);
 gymRect(c,x-7,y-27,3,8,light);gymRect(c,x+6,y-23,2,5,shade);gymRect(c,x-9,y-30,16,5,hair);gymRect(c,x-7,y-32,11,3,hair);gymRect(c,x-7,y-31,7,1,'#98623C');gymRect(c,x+5,y-29,4,5,hair);
 let blink=walk&&Math.floor(now/170)%23===0;
 gymRect(c,x-5,y-23,3,blink?1:2,edge);gymRect(c,x+3,y-23,3,blink?1:2,edge);gymRect(c,x-2,y-22,3,3,shade);
 gymRect(c,x-3,y-18,7,2,edge);gymRect(c,x-2,y-17,5,1,'#FFF1D2');
 if(held==='towel'){gymItem(c,'towel',x+18,y-2,.62)}
 else if(held){gymRect(c,x+10,y-4,20,3,GCOL.steel);gymDisc(c,x+15,y-3,6,'#55524A');gymDisc(c,x+28,y-3,6,'#55524A')}
}
function gymItem(c,type,x,y,scale=1){
 c.save();c.translate(Math.round(x),Math.round(y));c.scale(scale,scale);
 if(type==='towel'){
  gymRim(c,-14,-10,28,20,'#F4EDD8');gymRect(c,-10,-7,20,4,'#FFFCED');gymRect(c,-10,2,20,4,'#D6C8A8');gymRect(c,-9,0,18,1,'#B3AD91');gymRect(c,-8,5,15,1,'#FDF8E5');gymRect(c,9,-5,2,10,'#C6BDA2');gymRect(c,-10,-4,2,5,'#D8D0B6');
 }else if(type==='water'){
  gymPoly(c,[[-5,-18],[5,-18],[8,-14],[9,-10],[9,13],[6,16],[-6,16],[-9,13],[-9,-10],[-8,-14]],GCOL.ink);
  gymPoly(c,[[-4,-15],[4,-15],[6,-12],[7,-8],[7,12],[5,14],[-5,14],[-7,12],[-7,-8],[-6,-12]],'#7DC6D0');
  gymRect(c,-5,-9,2,20,'#E1F6ED');gymRect(c,4,-9,2,20,'#40899D');gymRect(c,-6,-20,12,4,'#F5EAD1');gymRect(c,-7,0,14,7,'#3D6E56');gymRect(c,-4,2,8,2,'#F2E5B9');
 }else{
  gymRim(c,-13,-9,26,18,'#F2CD79');gymRect(c,-9,-5,6,8,'#A47A45');gymRect(c,0,-4,9,2,'#79623E');gymRect(c,0,0,9,1,'#79623E');gymRect(c,0,3,5,1,'#79623E');
 }
 c.restore();
}
function gymDroplet(c,x,y,r,type,now){
 if(type==='window'){
  gymPoly(c,[[x-r+1,y-5],[x-4,y-r],[x+4,y-r+1],[x+r,y-3],[x+r-2,y+6],[x+2,y+r],[x-r,y+3]],'#7E7E60');gymRect(c,x-r+3,y-3,r+4,5,'#B4A37D');gymRect(c,x+1,y-6,4,4,'#C8B98A');gymRect(c,x-4,y+3,9,2,'#93875F');
 }else if(type==='mop'){
  gymPoly(c,[[x-17,y-2],[x-10,y-8],[x+4,y-11],[x+14,y-6],[x+17,y+1],[x+8,y+7],[x-6,y+8],[x-17,y+4]],'#36565E');
  gymPoly(c,[[x-15,y-2],[x-9,y-6],[x+3,y-9],[x+12,y-5],[x+15,y+1],[x+7,y+5],[x-6,y+6],[x-15,y+3]],'#71C2D1');gymRect(c,x-10,y-3,10,2,'#C8F7E9');gymRect(c,x+3,y+3,6,1,'#B9EEEB');
 }else{
  gymPoly(c,[[x,y-r-1],[x+3,y-6],[x+7,y-1],[x+9,y+4],[x+5,y+8],[x-5,y+8],[x-9,y+4],[x-7,y-1],[x-3,y-6]],'#294950');
  gymPoly(c,[[x,y-r+1],[x+5,y],[x+7,y+3],[x+4,y+6],[x-4,y+6],[x-7,y+3],[x-5,y]],'#51BCD3');gymRect(c,x-3,y-2,2,5,'#E6FCF2');gymRect(c,x-2,y+3,4,1,'#A8E9E7');
 }
 if(Math.floor(now/230+x)%13===0)gymStar(c,x+r,y-r,2,'#F9F2D5')
}
function gymTarget(c,x,y,w,h,label,color='#41684B'){gymRim(c,x,y,w,h,color);gymRect(c,x+5,y+4,w-10,1,'#D4B16E');if(label)gymText(c,label,x+w/2,y+h/2,GCOL.cream,11,'center')}
function gymPreviewDraw20(){
 let can=$('#gymPreview20');if(!can)return;
 let c=can.getContext('2d');if(!c)return;c.save();c.setTransform((can.width||320)/320,0,0,(can.height||220)/220,0,0);gymBase(c);gymBench(c);gymPerson(c,29,140,'#688A63','towel');gymDisc(c,284,181,19,'#58534B','45');[99,160,221].forEach((x,i)=>gymDroplet(c,x,109+(i%2)*13,9,'bench',0));gymStar(c,237,90,5,GCOL.gold);c.restore();
}

function gymShuffle(a){for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function arcadePage20(){let dur=[30,60,90,120].includes(S.arcade.duration)?S.arcade.duration:60;return `<h1 class="main-screen-title">Arcade</h1>${tourPanel('arcade')}<div class="games-hero"><h2>Gym Duty</h2><p>Think you've got what it takes to run a gym? Prove it.</p><canvas id="gymPreview20" width="640" height="440" aria-label="Pixel gym"></canvas></div><div class="card stack"><div class="arcade-row"><strong>Shift length</strong><span>14 scenes</span></div><div class="seg">${[30,60,90,120].map(t=>btn(t+'s',`setDuration20(${t});render()`,dur===t?'active':'')).join('')}</div>${btn('Play Gym Duty','startGymFromPage20()','primary')}</div><div class="game-stats"><div class="card"><small>High score</small><strong>${S.arcade.best||0}</strong></div><div class="card"><small>Tasks completed</small><strong>${S.arcade.tasks||0}</strong></div></div>`}
function setDuration20(v){let n=Number(v);if(![30,60,90,120].includes(n))return false;S.arcade.duration=n;save();return true}
function startGymFromPage20(){startGym20([30,60,90,120].includes(S.arcade.duration)?S.arcade.duration:60)}
function restGamePanel20(){modal(`<h2>Gym Duty</h2>${bcMarkup("Think you've got what it takes to run a gym? Prove it.",{key:'rest21',pose:'smirk'})}<div class="seg">${[30,60,90,120].map(t=>btn(t+'s',`setDuration20(${t});closeM(true);startGym20(${t})`)).join('')}</div>${btn('Not now','closeM()','plain wide')}`)}
function startGym20(seconds){
 if(window.gym20Running||![30,60,90,120].includes(+seconds))return;bcHidePopup();closeM(true);let ov=$('#gymGame');ov.hidden=false;window.gym20Running=true;
 gym20={duration:+seconds,deadline:Date.now()+seconds*1000,score:0,completed:0,attempts:0,combo:0,bestCombo:0,bag:[],last:'',objects:[],pointer:null,transition:0,epoch:profileEpoch,lastFrame:performance.now(),fx:[],assisted:false};
 ov.innerHTML='<div class="gym-wrap"><div class="gym-top"><span>GYM DUTY</span><span id="gymClock20">0:00</span><button aria-label="End Gym Duty" onclick="finishGym20(false)">End</button></div><div class="gym-meter"><i id="gymMeter20"></i></div><div class="gym-controls gym-scorecard"><span id="gymScore20">0000</span><span id="gymCombo20">COMBO ×1</span><span id="gymTasks20">0 CLEARED</span></div><h2 class="gym-task" id="gymTitle20"></h2><p class="gym-instruction" id="gymHint20"></p><canvas id="gymCanvas20" class="gym-scene" width="640" height="440" tabindex="0" aria-label="Gym Duty game"></canvas><div class="gym-controls"><button class="gym-alt" onclick="skipGymTask20()">Skip</button><button class="gym-alt" onclick="gymAssist20()">Assist (unranked)</button></div></div>';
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
function drawGym20(){
 let g=gym20,can=$('#gymCanvas20');if(!g||!can)return;
 let c=can.getContext('2d'),k=g.task.id,s=g.state,now=performance.now();
 c.save();c.setTransform((can.width||320)/320,0,0,(can.height||220)/220,0,0);c.imageSmoothingEnabled=false;
 gymBase(c,['lock','towel'].includes(k)?'locker':['plunger','mop'].includes(k)?'bath':['rush','member','water','switch'].includes(k)?'front':'gym');
 if(k==='bench'||k==='window'||k==='mop'){
  if(k==='bench'){gymBench(c);gymPerson(c,29,142,'#6B815D','towel');gymDisc(c,289,182,16,'#514D45')}
  if(k==='window'){
   gymShadow(c,47,175,226,7);gymRim(c,53,29,214,143,'#94CACE','#513D2B');
   gymRect(c,59,35,202,131,'#BBDDD8');gymRect(c,59,35,202,38,'#BFE6DB');
   // Skyline and subtle glass reflections, all dirt remains on top.
   for(let i=0;i<7;i++){let x=61+i*29,height=24+(i*17)%47;gymRect(c,x,165-height,24,height,['#86ACAB','#9BC3B9','#A9C7B8'][i%3]);for(let j=0;j<height-8;j+=10){gymRect(c,x+5,165-height+5+j,4,4,'#E2DFB9');gymRect(c,x+14,165-height+5+j,4,4,'#D0DBBC')}}
   gymPoly(c,[[61,44],[104,35],[174,115],[157,124]],'#F9F8D743');gymPoly(c,[[171,36],[198,36],[258,104],[258,130]],'#FFF8DC55');
   gymRect(c,61,98,198,4,'#71634A');gymRect(c,157,36,4,130,'#71634A');gymRect(c,61,98,198,1,'#EDE0AF');gymRect(c,157,36,1,130,'#EDE0AF');
   gymRect(c,58,34,204,2,'#DEBD80');gymRect(c,55,166,210,5,'#8B633F');gymRect(c,50,172,220,4,'#E1B87C');
  }
  if(k==='mop'){
   gymShadow(c,254,104,45,5);gymRim(c,255,67,39,30,'#D1A04E');gymRect(c,259,71,31,8,'#7BC5C9');gymRect(c,260,72,24,1,'#DFF9E2');gymRect(c,258,88,33,3,'#91642F');gymTextOutline(c,'WET',274,103,GCOL.gold,8);
   gymRim(c,21,69,23,43,'#B2B8A2');gymRect(c,24,74,17,24,'#E5DDC2');gymRect(c,28,100,10,4,'#77907C');
  }
  for(let o of g.objects)if(!o.done)gymDroplet(c,o.x,o.y,o.r,k,now);
  if(g.pointer){let {x,y}=g.pointer;
   if(k==='bench'){gymItem(c,'towel',x,y,.88);gymRect(c,x-6,y-7,12,2,'#FFFFFF84')}
   else if(k==='window'){gymRim(c,x-17,y-6,34,7,'#DFD6B6');gymRect(c,x-15,y-4,30,2,'#707E6E');gymRect(c,x-3,y+1,6,23,'#413D32');gymRect(c,x-2,y+2,2,18,'#C4B69A')}
   else{gymRect(c,x-3,y-37,6,34,'#755734');gymRect(c,x-1,y-36,2,32,'#DDBC83');gymRim(c,x-15,y-4,30,10,'#E7DEBF');for(let j=-12;j<=12;j+=4){gymRect(c,x+j,y+5,3,7,'#CEC8AE');gymRect(c,x+j,y+7,1,5,'#F7EDD4')}}
  }
  gymStatus(c,g.objects.filter(o=>o.done).length+'/'+g.objects.length+' CLEAN',160,5,90)
 }
 else if(k==='trash'){
  let x=s.binX,y=s.binY;
  gymShadow(c,x-28,y+65,56,7);gymPoly(c,[[x-26,y+1],[x+26,y+1],[x+21,y+65],[x-21,y+65]],'#332E24');
  gymPoly(c,[[x-23,y+5],[x+23,y+5],[x+18,y+62],[x-18,y+62]],'#51745A');gymRect(c,x-20,y+7,3,52,'#A6AD82');gymRect(c,x+15,y+9,4,48,'#324C40');
  for(let j=-13;j<=13;j+=9)gymRect(c,x+j,y+27,2,30,'#385540');gymRim(c,x-29,y-5,58,12,'#43493A');gymRect(c,x-24,y-2,48,6,'#242821');gymRect(c,x-23,y-2,44,1,'#9B9D77');gymRim(c,x-16,y+12,32,16,'#DED1AA');gymText(c,'BIN',x,y+20,GCOL.ink,10,'center');
  // Crisp individual trash silhouettes: paper, bottle and cup.
  for(let i=0;i<g.objects.length;i++){let o=g.objects[i];if(o.done)continue;let x=o.x,y=o.y;gymShadow(c,x-12,y+9,24,3);
   if(i%3===1){gymItem(c,'water',x,y,.65);gymRect(c,x-4,y+3,8,2,'#E5DCCE')}
   else if(i%3===2){gymPoly(c,[[x-10,y-9],[x+10,y-9],[x+7,y+10],[x-7,y+10]],GCOL.ink);gymPoly(c,[[x-8,y-7],[x+8,y-7],[x+5,y+8],[x-5,y+8]],'#D4A86D');gymRect(c,x-11,y-10,22,4,'#F7E9C9');gymRect(c,x-5,y-1,9,3,'#F0DCB1')}
   else{gymPoly(c,[[x-10,y-3],[x-7,y-9],[x,y-7],[x+7,y-9],[x+11,y-3],[x+7,y+8],[x-6,y+7]],'#3C352B');gymPoly(c,[[x-8,y-3],[x-5,y-7],[x,y-5],[x+5,y-7],[x+9,y-3],[x+5,y+6],[x-5,y+5]],o.color);gymRect(c,x-4,y-5,6,2,'#FFF4D9');gymRect(c,x+1,y+1,6,2,'#AC9A7B')}
  }
  let p=g.pointer;if(p?.obj){
   let dx=p.x-p.sx,dy=p.y-p.sy;for(let t=.09;t<.85;t+=.09){let x=p.obj.x+dx*1.12/.48*t,y=p.obj.y+(dy*1.12/.48-110)*t+235*t*t;gymRect(c,x-2,y-2,5,5,'#58442A');gymRect(c,x-1,y-1,3,3,GCOL.gold)}
   gymStatus(c,'RELEASE TO THROW',160,199,129);
  }
 }
 else if(k==='rack'||k==='lock'){
  let vals=k==='rack'?[10,25,45]:[1,2,3,4];
  vals.forEach((v,i)=>{
   let x=k==='rack'?70+i*90:40+i*80;
   gymShadow(c,x-35,134,70,5);
   if(k==='rack'){
    gymRim(c,x-32,38,64,97,'#B49C6A');gymRect(c,x-28,42,56,88,'#564A35');gymRect(c,x-28,42,5,87,'#A4A18C');gymRect(c,x+23,42,5,87,'#818675');gymRect(c,x-26,96,52,7,'#322F29');gymRect(c,x-25,97,50,2,'#BDB69D');gymRect(c,x-25,124,50,5,'#252721');gymDisc(c,x,81,14,'#494843');
   }else{
    gymRim(c,x-32,38,64,97,'#53765A');gymRect(c,x-28,43,56,87,'#69846A');gymRect(c,x-27,43,1,80,'#BDCA98');gymRect(c,x+26,43,2,87,'#334C3D');for(let j=0;j<4;j++)gymRect(c,x-15,63+j*4,30,2,'#304C3C');gymRim(c,x+11,89,9,17,'#BEA466');gymRect(c,x+14,96,3,6,'#423D2F');
   }
   gymRim(c,x-25,43,50,17,'#F1D79D');gymText(c,k==='rack'?v+' LB':'NO. '+v,x,52,GCOL.ink,10,'center');let n=g.objects.filter(o=>o.done&&o.v===v).length;if(n)gymTextOutline(c,'✓ '+n,x,116,GCOL.green,10);
  });
  for(let o of g.objects)if(!o.done){gymShadow(c,o.x-16,o.y+15,32,4);if(k==='rack'){gymDisc(c,o.x,o.y,15,'#555047',String(o.v))}else{
    gymRim(c,o.x-13,o.y-8,19,17,'#D9AC58');gymRect(c,o.x-10,o.y-5,6,6,'#3A3529');gymRect(c,o.x+4,o.y-2,17,6,'#3C3025');gymRect(c,o.x+5,o.y-1,15,4,'#F1C96F');gymRect(c,o.x+14,o.y+2,5,5,'#DAB05E');gymText(c,o.v,o.x+1,o.y,GCOL.ink,9,'center')
   }}
 }
 else if(k==='etiquette'){
  gymRim(c,275,74,38,99,'#6B5038');gymRect(c,279,79,30,89,'#A5855A');gymRect(c,282,82,24,50,'#CBD7AC');gymRect(c,283,83,22,2,'#E9EAC8');gymRect(c,301,141,4,5,'#F5D69A');gymRim(c,274,54,40,15,'#3D684C');gymText(c,'EXIT',294,62,GCOL.cream,9,'center');
  for(let o of g.objects)if(!o.done&&o.x>-22&&o.x<340){gymPerson(c,o.x,o.y,o.warning?'#B65D48':'#67855C',o.warning,true,now+o.y*3);if(o.warning){gymRim(c,o.x-9,o.y-50,18,19,'#E8B959');gymText(c,'!',o.x,o.y-40,'#493A29',15,'center')}}
 }
 else if(k==='switch'){
  gymShadow(c,28,198,264,5);gymRim(c,34,38,252,160,'#D1C2A0');gymRect(c,40,43,240,150,'#E5D8B7');gymRect(c,42,45,236,2,'#F2E8CE');gymRect(c,42,190,236,2,'#A49679');
  for(let o of g.objects){
   gymRim(c,o.x-23,o.y-21,46,42,'#665B4C');gymRect(c,o.x-19,o.y-17,38,34,'#AA9C7C');gymRim(c,o.x-9,o.y-14,18,28,'#352E26');
   const v=o.done?'#77796A':o.lit?GCOL.gold:'#6BB581',yy=o.y+(o.done||!o.lit?2:-12);gymRim(c,o.x-7,yy,14,10,v);gymRect(c,o.x-4,yy+3,8,1,'#F7E4B5');
   if(!o.done&&o.lit)gymStar(c,o.x+15,o.y-13,3,'#FFE4A2');
   gymText(c,o.done?'OFF':o.lit?'ON':'KEEP',o.x,o.y+28,GCOL.ink,8,'center')
  }
 }
 else if(k==='rush'||k==='member'){
  gymShadow(c,11,156,298,5);gymRim(c,16,129,288,29,'#B38353');gymRect(c,21,133,278,5,'#E5BD83');gymRect(c,22,140,276,12,'#95663F');for(let x=24;x<298;x+=31)gymRect(c,x,142,1,10,'#6C4E37');
  gymPerson(c,40,102,'#789072',false,false,now);
  let card=s.cards[s.n];
  if(card){
   if(k==='rush'){
    gymShadow(c,94,117,132,4);gymRim(c,97,42,126,76,'#F7E5B9');gymRect(c,104,48,112,14,'#D3B77B');gymText(c,'NEED:',160,55,GCOL.ink,10,'center');gymItem(c,card.type,160,88,1.1);
    ['towel','water','pass'].forEach((a,i)=>{let x=58+i*102;gymTarget(c,x-42,159,84,52,'','#45684E');gymItem(c,a,x,179);gymText(c,a.toUpperCase(),x,202,GCOL.cream,8,'center')})
   }else{
    gymShadow(c,83,125,154,4);gymRim(c,87,36,146,87,'#FAE9C2');gymRect(c,92,40,136,14,'#52725A');gymText(c,'MEMBER #'+card.num,160,47,GCOL.cream,10,'center');gymRim(c,100,63,22,24,'#B0B6A2');gymRect(c,106,67,10,9,'#DFAD7E');gymRect(c,103,78,16,7,'#5B765C');gymText(c,card.valid?'VALID':'EXPIRED',176,80,card.valid?'#285B3C':'#A13D33',14,'center');gymText(c,'SWIPE OR TAP',160,111,GCOL.ink,7,'center');gymTarget(c,24,164,126,43,'✕ REJECT','#9E4E40');gymTarget(c,170,164,126,43,'✓ ADMIT','#3C774F')
   }
  }
  gymStatus(c,s.n+'/'+s.need+' SERVED',160,5,89);
 }
 else if(k==='towel'){
  gymRim(c,32,39,256,21,'#3D6450');gymText(c,'LAUNDRY DROP',160,50,GCOL.cream,10,'center');
  for(let o of s.falls){if(o.done)continue;gymItem(c,'towel',o.x,o.y,1);gymRect(c,o.x-10,o.y-13,3,4,'#FFF5D080')}
  let x=s.basket;gymShadow(c,x-34,204,68,6);
  gymPoly(c,[[x-34,169],[x+34,169],[x+28,204],[x-28,204]],GCOL.ink);gymPoly(c,[[x-31,173],[x+31,173],[x+25,201],[x-25,201]],'#BF9557');
  for(let y=177;y<200;y+=5){gymRect(c,x-27,y,54,1,'#825C36');for(let j=-25;j<=25;j+=8)gymRect(c,x+j+(y%2)*3,y+1,2,3,'#F0C77D')}
  gymRim(c,x-34,167,68,8,'#D4AC68');gymRect(c,x-28,170,56,2,'#58422D');gymStatus(c,s.caught+'/'+s.need+' CAUGHT',160,5,91)
 }
 else if(k==='water'){
  // A chrome dispenser and clear level gauge; existing fill zone/hit region is unchanged.
  gymShadow(c,91,181,138,6);gymRim(c,103,26,116,157,'#54594F');gymRect(c,108,31,106,147,'#B2B5A0');gymRect(c,108,31,3,147,'#E9DEB9');gymRect(c,210,32,3,145,'#6B786C');
  gymRim(c,111,28,100,153,'#58665D');gymRect(c,118,35,86,141,'#CDE8D9');
  let floor=172,h=132,fill=h*gClamp(s.fill,0,1),surface=floor-fill;
  gymRect(c,122,surface,78,fill,'#64BDCD');gymRect(c,124,surface,74,2,'#E2F7EE');
  if(s.fill>0){for(let i=0;i<4;i++){let bx=131+i*19,by=Math.min(floor-3,surface+4+((now/80+i*11)%Math.max(5,fill-4)));gymRect(c,bx,by,2,2,'#BFF1EC')}gymRect(c,126,surface+4,2,Math.max(0,fill-8),'#A2E1DD')}
  gymRect(c,119,39,3,129,'#FFF6D4');gymRect(c,201,39,2,129,'#71988B');for(let i=1;i<=4;i++)gymRect(c,119,floor-26*i,5,1,'#5A776B');
  let top=floor-h*(s.target+s.zone),bot=floor-h*(s.target-s.zone);gymRect(c,118,top,86,2,'#288C52');gymRect(c,118,bot,86,2,'#288C52');gymRect(c,204,top,7,bot-top,'#3DAD69');gymTextOutline(c,'TARGET',245,floor-h*s.target,GCOL.cream,9);
  if(s.holding){gymRect(c,158,35,4,Math.max(2,surface-35),'#72D4DE');gymRect(c,159,37,1,Math.max(0,surface-37),'#E7FDFA');gymStar(c,160,surface,3,'#E7FDFA')}
  gymTarget(c,105,184,110,28,s.holding?'RELEASE':'HOLD TO FILL','#416B4D');gymStatus(c,s.n+'/'+s.need+' FILLED',160,5,88)
 }
 else if(k==='spot'){
  gymBench(c);gymRect(c,110,88,102,22,'#683E35');gymRim(c,147,79,26,23,'#5C392B');gymRect(c,150,82,20,18,'#E9B67F');gymRect(c,151,83,4,10,'#F7D5A4');gymRect(c,153,88,3,3,'#563729');gymRect(c,164,88,3,3,'#563729');gymRect(c,157,95,6,2,'#49332A');gymPoly(c,[[140,101],[180,101],[187,110],[182,125],[138,125],[133,110]],'#3C614D');gymRect(c,141,103,38,3,'#91B18A');gymRect(c,140,125,16,13,'#302E29');gymRect(c,167,125,16,13,'#302E29');
  let yy=88-15*s.n/s.need;gymRect(c,105,yy+4,8,101-yy,'#B87955');gymRect(c,107,yy+4,4,101-yy,'#E9B67F');gymRect(c,207,yy+4,8,101-yy,'#B87955');gymRect(c,209,yy+4,4,101-yy,'#E9B67F');
  gymRect(c,58,yy,204,7,'#474940');gymRect(c,59,yy+1,202,3,'#C6C6B3');gymRect(c,59,yy+2,202,1,'#F4ECD2');gymDisc(c,75,yy,17,'#524D46');gymDisc(c,245,yy,17,'#524D46');
  gymRim(c,37,133,246,19,'#574B3A');gymRect(c,40,136,240,13,'#D9CCA4');gymRect(c,40+240*(s.target-s.zone/2),136,240*s.zone,13,'#42B872');gymRect(c,40+240*s.phase-2,132,5,21,'#3A332B');gymRect(c,40+240*s.phase-1,133,3,19,'#FFF0CA');gymTarget(c,106,169,108,39,'SPOT!','#3E714E');gymStatus(c,s.n+'/'+s.need+' REPS',160,5,78)
 }
 else if(k==='plunger'){
  // Porcelain bowl silhouette and layered water ripple, with a visibly moving handle.
  gymShadow(c,98,198,123,8);gymRim(c,93,55,70,62,'#D9D7BC');gymRect(c,100,60,56,7,'#FFF1D3');gymRect(c,143,70,11,4,'#9D8E69');gymRect(c,144,70,8,1,'#F4DBA0');gymRect(c,99,83,5,21,'#F9EACD');
  gymRim(c,84,113,151,45,'#EAE1C4');gymRect(c,89,119,141,3,'#FFF2D5');gymRect(c,93,122,134,25,'#6E9287');gymRect(c,99,141-19*s.water,122,19*s.water,'#67BBCA');gymRect(c,105+(Math.floor(now/90)%5),140-19*s.water,32,2,'#D5F7E6');
  gymPoly(c,[[94,158],[224,158],[211,180],[201,184],[201,194],[117,194],[117,184],[106,180]],'#9EAE9B');gymPoly(c,[[98,159],[220,159],[208,177],[196,181],[196,192],[122,192],[122,181],[109,177]],'#DDDCC0');gymRect(c,117,161,84,3,'#F2EBD2');gymRim(c,112,194,94,7,'#B3B39C');
  let y=now<s.plunge?122:105;gymRect(c,175,y-57,9,61,'#725033');gymRect(c,177,y-56,3,59,'#D4B078');gymRim(c,168,y-61,23,7,'#BA925A');gymPoly(c,[[171,y],[189,y],[197,y+9],[201,y+13],[159,y+13],[163,y+9]],'#6F332B');gymPoly(c,[[173,y+1],[187,y+1],[194,y+9],[197,y+11],[163,y+11],[166,y+9]],'#B3503D');gymRect(c,166,y+9,27,2,'#EF9171');gymRect(c,159,y+12,42,3,'#6F332B');
  gymRim(c,35,33,250,12,'#5C523F');gymRect(c,38,36,244*gClamp(s.pumps/s.need,0,1),6,'#64C889');gymStatus(c,'CLEAR THE CLOG',160,5,111);gymTextOutline(c,'PUMP!',260,187,GCOL.gold,14)
 }
 for(let f of g.fx){
  let t=(now-f.t)/1000;if(t>.52)continue;
  if(f.text)gymTextOutline(c,f.text,f.x,f.y-20*t,f.color,11,'center');
  else{gymRect(c,f.x+f.vx*t,f.y+f.vy*t+70*t*t,3,3,f.color);if(t<.16)gymStar(c,f.x+f.vx*t,f.y+f.vy*t+70*t*t,2,GCOL.cream)}
 }
 g.fx=g.fx.filter(f=>now-f.t<540);
 if(g.transition){
  gymRect(c,0,0,320,220,g.success?'#E9CA8348':'#392B2A55');gymShadow(c,77,130,166,5);gymRim(c,77,87,166,43,g.success?'#365B43':'#78543B');gymRect(c,83,91,154,1,GCOL.gold);gymText(c,g.success?'JOB DONE!  +'+g.bonus:'NEXT JOB',160,109,GCOL.cream,13,'center');if(g.success){gymStar(c,68,97,5,GCOL.gold);gymStar(c,250,119,5,GCOL.gold)}
 }
 c.restore();
}

function gymLoop20(now){if(!window.gym20Running||!gym20)return;let g=gym20;if(g.epoch!==profileEpoch){finishGym20(false);return}let left=Math.max(0,g.deadline-Date.now());if(!left){finishGym20(true);return}let sec=Math.ceil(left/1000);$('#gymClock20').textContent=Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0');$('#gymMeter20').style.width=(100*left/(g.duration*1000))+'%';let dt=Math.min(.055,Math.max(0,(now-g.lastFrame)/1000));g.lastFrame=now;if(g.transition&&now>=g.transition)nextGymTask20();if(!g.transition)gymUpdateScene(dt,now);drawGym20();gymFrame20=requestAnimationFrame(gymLoop20)}
function finishGym20(expired){let g=gym20;if(!g||!window.gym20Running)return;window.gym20Running=false;cancelAnimationFrame(gymFrame20);if(g.epoch!==profileEpoch){$('#gymGame').hidden=true;gym20=null;return}let a=S.arcade,record=expired&&!g.assisted&&g.score>(a.best||0);a.played=(a.played||0)+1;a.tasks=(a.tasks||0)+g.completed;if(expired&&!g.assisted)a.best=Math.max(a.best||0,g.score);let v=S.drafts[day()?.id];if(v&&!v.practice&&draftHasWork(v))v.lastActivity=Date.now();save();if(expired)navigator.vibrate?.([70,45,70]);let lines=["Congratulations. You're employee of the minute. Now back to the weights.","You're fired. From gym duty, anyway. Back to lifting.","Not bad. But last I checked, you came here to lift.","Your shift is over. The dumbbells aren't going to lift themselves."];let line=lines[Math.floor(Math.random()*lines.length)];$('#gymGame').innerHTML=`<div class="gym-wrap"><div class="gym-result"><small>${record?'NEW HIGH SCORE':'SHIFT COMPLETE'}</small><h2>${g.score} points</h2><div class="gym-controls"><span>${g.completed} jobs cleared</span><span>Best combo ×${g.bestCombo+1}</span></div>${bcMarkup(line,{key:'gym-end-'+Date.now(),pose:'cheer'})}${btn('Return to '+(tab==='workout'&&workoutView==='session'?'workout':'arcade'),'closeGym20()','primary')}</div></div>`;bcInit($('#gymGame'));$('#gymGame').querySelector('button.primary')?.focus()}
function closeGym20(){let ov=$('#gymGame');ov.hidden=true;ov.querySelectorAll('.bc-dialogue').forEach(bcStop);ov.innerHTML='';gym20=null;render()}
