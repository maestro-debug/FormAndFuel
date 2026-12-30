'use strict';
const $=id=>document.getElementById(id);
const moves={
 squat:{group:'lower',name:'Bodyweight squat',equip:'LOWER BODY / NO EQUIPMENT',purpose:'Practice the sit-to-stand pattern and build lower-body strength.',muscles:'Quadriceps and glutes; the trunk helps keep you steady.',steps:['Stand with feet comfortably apart and toes slightly out.','Bend hips and knees together. Keep your feet planted and knees tracking in the direction of your toes.','Go only as deep as you can control, then push through your whole foot to stand.'],mistake:'If your heels lift or knees cave inward, try a shallower squat or use a stable chair as a target.',source:'https://www.acefitness.org/resources/everyone/exercise-library/135/bodyweight-squat/'},
 hinge:{group:'lower',name:'Hip hinge',equip:'LOWER BODY / NO EQUIPMENT',purpose:'Learn how to fold at the hips, a pattern used in deadlifts and in picking things up.',muscles:'Glutes and hamstrings, with the trunk working to keep the spine steady.',steps:['Stand tall with feet about hip-width apart and soften your knees.','Send your hips back as your torso tips forward. Keep your neck in line with your back.','Stop before your back rounds. Drive your hips forward and stand tall without leaning back.'],mistake:'Don’t turn it into a squat. Your knees bend slightly, but the hips do most of the moving.',source:'https://www.acefitness.org/resources/everyone/exercise-library/33/hip-hinge/'},
 wall:{group:'upper',name:'Wall push-up',equip:'UPPER BODY / STABLE WALL',purpose:'Practice pressing with less body weight than a floor push-up.',muscles:'Chest and triceps, with help from the shoulders and trunk.',steps:['Place both palms on a stable wall near shoulder height, slightly wider than your shoulders.','Keep your trunk in one line. Bend the elbows and bring your chest toward the wall.','Press away smoothly. Stand closer to the wall if you need an easier version.'],mistake:'Avoid letting your lower back sag or your head reach ahead of your chest.',source:'https://monument.health/mayo-clinic-health-information-library/article/?mayo-id=VID-20084674'}
};
let move='squat',pos=0,running=false,frame=0,previous=null;
const ns='http://www.w3.org/2000/svg';
const joints=Array.from({length:5},()=>{const el=document.createElementNS(ns,'circle');el.setAttribute('r',3.25);$('joints').append(el);return el;});
const p=(x,y)=>[x,y], offset=(a,x,y)=>p(a[0]+x,a[1]+y), rad=deg=>deg*Math.PI/180;
const toward=(a,length,deg)=>offset(a,length*Math.sin(rad(deg)),-length*Math.cos(rad(deg)));
function line(id,...points){$(id).setAttribute('d',points.length?'M'+points.map(a=>a.join(',')).join(' L'):'');}
function joint(el,a){el.setAttribute('cx',a[0]);el.setAttribute('cy',a[1]);}
function draw(){
 const t=(1-Math.cos(2*Math.PI*pos/100))/2;
 let ankle,knee,hip,shoulder,elbow,hand,head,highlight;
 $('wall').setAttribute('visibility',move==='wall'?'visible':'hidden');
 if(move==='wall'){
  ankle=p(150,211); const lean=25+12*t;
  knee=toward(ankle,48,lean);hip=toward(knee,47,lean);shoulder=toward(hip,48,lean);head=toward(shoulder,25,lean);hand=p(268,82);
  const dx=hand[0]-shoulder[0],dy=hand[1]-shoulder[1],d=Math.hypot(dx,dy),mid=offset(shoulder,dx/2,dy/2),height=Math.sqrt(Math.max(0,32**2-d*d/4));
  elbow=offset(mid,-dy/d*height,dx/d*height);highlight=[shoulder,elbow];
 }else{
  ankle=p(177,211);
  if(move==='squat'){
   knee=toward(ankle,49,28*t);hip=toward(knee,48,-66*t);shoulder=toward(hip,51,26*t);
   elbow=toward(shoulder,28,162-70*t);hand=toward(elbow,27,157-69*t);highlight=[hip,knee];
  }else{
   knee=toward(ankle,49,8*t);hip=toward(knee,48,-33*t);shoulder=toward(hip,51,60*t);
   elbow=toward(shoulder,28,176);hand=toward(elbow,26,177);highlight=[hip,knee];
  }
  const angle=Math.atan2(shoulder[0]-hip[0],hip[1]-shoulder[1])*180/Math.PI;
  head=toward(shoulder,24,angle);
 }
 const foot=offset(ankle,19,6);
 line('far',offset(hip,-10,-2),offset(knee,-10,-1),offset(ankle,-10,0),offset(foot,-10,0));
 line('leg',hip,knee,ankle,foot);line('body',hip,shoulder);line('arm',shoulder,elbow,hand);line('focus',...highlight);joint($('head'),head);
 [hip,knee,ankle,elbow,shoulder].forEach((a,i)=>joint(joints[i],a));
 $('rep').value=Math.round(pos);const phase=pos===0?'Start':pos===100?'Rep complete':pos<45?(move==='hinge'?'Hinge back':'Lower'):pos<=55?'Turnaround':(move==='wall'?'Press away':'Stand tall');
 $('phase').textContent=phase;$('rep').setAttribute('aria-valuetext',Math.round(pos)+'% · '+phase);
}
function stop(){running=false;cancelAnimationFrame(frame);previous=null;$('play').textContent=pos>0&&pos<100?'Resume':'Play one rep';}
function tick(time){if(!running)return;if(previous!==null)pos=Math.min(100,pos+Math.min(50,time-previous)*Number($('speed').value)/35);previous=time;draw();if(pos===100)stop();else frame=requestAnimationFrame(tick);}
function display(){pos=0;stop();const m=moves[move];$('move-title').textContent=m.name;$('svg-title').textContent=m.name+' demonstration';$('equip').textContent=m.equip;$('purpose').textContent=m.purpose;$('muscles').textContent=m.muscles;$('mistake').textContent=m.mistake;$('exercise-source').href=m.source;$('steps').replaceChildren(...m.steps.map(s=>{const li=document.createElement('li');li.textContent=s;return li;}));draw();}
function options(){const group=$('group').value;const matches=Object.entries(moves).filter(([,m])=>group==='all'||group===m.group);if(!matches.some(([id])=>id===move))move=matches[0][0];$('exercise').replaceChildren(...matches.map(([id,m])=>new Option(m.name,id)));$('exercise').value=move;display();}
$('group').addEventListener('change',options);$('exercise').addEventListener('change',()=>{move=$('exercise').value;display();});
$('rep').addEventListener('input',()=>{pos=Number($('rep').value);stop();draw();});
$('reset').addEventListener('click',()=>{pos=0;stop();draw();});
$('play').addEventListener('click',()=>{if(running){stop();return;}if(pos===100)pos=0;running=true;$('play').textContent='Pause';frame=requestAnimationFrame(tick);});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&running)stop();});
function mealFilter(){const v=$('diet').value;let count=0;document.querySelectorAll('#recipes article').forEach(card=>{card.hidden=v!=='all'&&!card.dataset.diet.split(' ').includes(v);if(!card.hidden)count++;});$('meal-count').textContent=count+' '+(count===1?'recipe':'recipes');}
$('diet').addEventListener('change',mealFilter);options();mealFilter();$('lab').hidden=false;$('mealtools').hidden=false;
