
'use strict';const $=id=>document.getElementById(id);let key='squat',pos=0,running=false,raf=0,prev=0;
const p=(x,y)=>[x,y], off=(a,x,y)=>p(a[0]+x,a[1]+y), deg=a=>a*Math.PI/180, up=(a,l,d)=>off(a,l*Math.sin(deg(d)),-l*Math.cos(deg(d)));
function path(id,points){$(id).setAttribute('d',points.length?'M'+points.map(a=>a.join(',')).join(' L'):'');}
function draw(){const t=(1-Math.cos(Math.PI*2*pos/100))/2;let a=p(177,211),k,h,s,e,w,head,spot,far=[],leg=[],prop='',weight=false;
if(['incline','push','decline'].includes(key)){
const fy=key==='decline'?161:213,hy=key==='incline'?145:213;
a=p(70,fy);s=p(235+6*t,hy-61+40*t);h=p(161,fy+.55*(s[1]-fy));k=p(116,fy+.28*(s[1]-fy));head=off(s,23,-8);w=p(235,hy);
const dx=w[0]-s[0],dy=w[1]-s[1],d=Math.hypot(dx,dy),u=Math.sqrt(Math.max(0,32**2-d*d/4));e=off(s,dx/2-dy*u/d,dy/2+dx*u/d);
prop=key==='incline'?'M222 150H309 M295 150V219':key==='decline'?'M40 166H79V219':'';spot=[s,e];leg=[h,k,a,off(a,5,6)];
}else if(['split','rear'].includes(key)){
const raised=key==='rear';a=p(226,212);k=p(218+21*t,157+8*t);h=p(177+5*t,114+41*t);s=p(178+9*t,63+42*t);head=off(s,7,-23);e=off(s,13,26);w=off(e,12,13);far=[h,p(141+10*t,157+44*t),p(113,raised?162:195),p(123,raised?169:218)];prop=raised?'M78 169H131 M90 169V219 M127 169V219':'';spot=[h,k];
}else if(key==='wall'){
 a=p(150,211);const l=25+12*t;k=up(a,48,l);h=up(k,47,l);s=up(h,48,l);head=up(s,25,l);w=p(268,82);const dx=w[0]-s[0],dy=w[1]-s[1],d=Math.hypot(dx,dy),u=Math.sqrt(Math.max(0,32**2-d*d/4));e=off(s,dx/2-dy*u/d,dy/2+dx*u/d);spot=[s,e];prop='M272 62V219';
}else if(['bridge','singleglute'].includes(key)){
 a=p(245,211);k=p(225,162-9*t);h=p(176+3*t,207-38*t);s=p(117,204);head=p(94,205);e=p(145,214);w=p(174,215);spot=[p(h[0]-14,h[1]),h];if(key==='singleglute')far=[h,p(222,142-15*t),p(258,156-21*t)];
}else if(key==='bird'){
 h=p(155,157);s=p(214,153);head=p(237,152);k=p(154-43*t,211-52*t);a=p(116-50*t,214-55*t);e=p(214+25*t,184-31*t);w=p(213+55*t,216-65*t);far=[h,p(155,212),p(120,216)];prop='M214 154L214 214';spot=[h,s];leg=[h,k,a];
}else if(key==='row'){
 a=p(160,211);k=p(174,161);h=p(150,120);s=p(199,102);head=p(220,87);e=up(s,32,176+108*t);w=up(e,29,176-3*t);prop='M248 158H306 M256 158V219 M297 158V219 M200 103L248 157';weight=true;spot=[h,s];
}else{
 const lower=['squat','goblet'].includes(key)||key==='hinge';
 if(['calf','singlecalf'].includes(key))a=p(177,211-12*t);
 k=up(a,49,lower?(['squat','goblet'].includes(key)?28:8)*t:0);h=up(k,48,lower?(['squat','goblet'].includes(key)?-66:-33)*t:0);
 const tilt=lower?(['squat','goblet'].includes(key)?26:60)*t:0;s=up(h,51,tilt);head=up(s,24,tilt);e=up(s,28,['squat','goblet'].includes(key)?163-71*t:170);w=up(e,27,key==='curl'?164-147*t:['squat','goblet'].includes(key)?157-69*t:174);
 spot=['calf','singlecalf'].includes(key)?[k,a]:key==='curl'?[s,e]:[h,k];if(['calf','singlecalf'].includes(key)){prop='M265 111V219';e=p(220,110-10*t);w=p(265,110);}weight=key==='curl';
}
if(key==='goblet'){e=off(s,16,24);w=off(s,19,7);weight=true;}if(key==='singlecalf')far=[h,off(k,-10,2),off(a,-31,-24)];
const foot=['calf','singlecalf'].includes(key)?p(196,217):off(a,19,6);
if(!leg.length)leg=[h,k,a,foot];if(!far.length&&key!=='bridge')far=leg.map(q=>off(q,-9,-1));
path('leg',leg);path('far',far);path('body',[h,s]);path('arm',[s,e,w]);path('focus',spot);$('prop').setAttribute('d',prop);$('head').setAttribute('cx',head[0]);$('head').setAttribute('cy',head[1]);$('weight').toggleAttribute('hidden',!weight);$('weight').setAttribute('x',w[0]-8);$('weight').setAttribute('y',w[1]-4);
const val=Math.round(pos), phase=val===0?'Start':val===100?'Rep complete':val<45?'Move out':val<=55?'Turnaround':'Return';$('rep').value=val;$('phase').textContent=phase;$('rep').setAttribute('aria-valuetext',val+'% · '+phase);
}
function stop(){running=false;prev=0;cancelAnimationFrame(raf);$('play').textContent=pos>0&&pos<100?'Resume':'Play one rep';}
function tick(now){if(!running)return;if(prev)pos=Math.min(100,pos+Math.min(now-prev,50)*Number($('speed').value)/35);prev=now;draw();if(pos===100)stop();else raf=requestAnimationFrame(tick);}
function show(){pos=0;stop();const m=MOVES[key];$('move-title').textContent=m.name;$('demo-title').textContent=m.name+' demonstration';for(const item of ['equip','purpose','muscles'])$(item).textContent=m[item];$('mistake').textContent=m.cue;$('exercise-source').href=m.source;$('steps').replaceChildren(...m.steps.map(x=>{const li=document.createElement('li');li.textContent=x;return li;}));draw();}
function choices(){const g=$('group').value,l=$('difficulty').value, items=Object.entries(MOVES).filter(([,m])=>(g==='all'||g===m.group)&&(l==='all'||l===m.level));$('move-count').textContent=items.length?`${items.length} matching exercises`:'No matches. Try another level or body area.';$('exercise').disabled=!items.length;$('exercise').replaceChildren(...items.map(([k,m])=>new Option(m.name,k)));$('lab').classList.toggle('no-exercise',!items.length);if(!items.length){stop();return;}if(!items.some(([k])=>k===key))key=items[0][0];$('exercise').value=key;show();}
$('group').onchange=choices;$('difficulty').onchange=choices;$('exercise').onchange=()=>{key=$('exercise').value;show();};$('rep').oninput=()=>{pos=Number($('rep').value);stop();draw();};$('reset').onclick=()=>{pos=0;stop();draw();};$('play').onclick=()=>{if(running){stop();return;}if(pos===100)pos=0;running=true;$('play').textContent='Pause';raf=requestAnimationFrame(tick);};document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
const pick=new URLSearchParams(location.search).get('move');if(pick&&Object.hasOwn(MOVES,pick))key=pick;choices();$('lab').hidden=false;$('fallback-exercises').hidden=true;
