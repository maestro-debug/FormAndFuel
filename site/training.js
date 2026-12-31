'use strict';
// Exercise pool: [id, name, pattern, equipment (0 none, 1 dumbbells + bench, 2 full gym), minimum level (0-2)]
const POOL=[
['squat','Bodyweight squat','squat',0,0],['goblet','Goblet squat','squat',1,0],['leg-press','Leg press','squat',2,0],
['split','Split squat','lunge',0,0],['reverse-lunge','Reverse lunge','lunge',1,0],['rear','Rear-foot elevated split squat','lunge',1,1],
['hinge','Hip hinge','hinge',0,0],['deadlift','Barbell deadlift','hinge',2,2],
['bridge','Glute bridge','glute',0,0],['singleglute','Single-leg glute bridge','glute',0,1],
['leg-curl','Leg curl','hamstring',2,0],
['wall','Wall push-up','hpush',0,0],['incline','Countertop push-up','hpush',0,0],['push','Floor push-up','hpush',0,1],['decline','Feet-elevated push-up','hpush',0,2],['incline-press','Incline dumbbell press','hpush',1,1],['bench-press','Barbell bench press','hpush',2,1],
['shoulder-press','Shoulder press','vpush',1,1],['dip','Dip','vpush',2,2],
['row','Supported dumbbell row','hpull',1,0],['lat-pulldown','Lat pulldown','vpull',2,0],['pull-up','Pull-up','vpull',2,2],
['curl','Dumbbell curl','biceps',1,0],['hammer-curl','Hammer curl','biceps',1,0],['preacher-curl','Preacher curl','biceps',2,1],
['triceps-pushdown','Triceps pushdown','triceps',2,0],['overhead-extension','Overhead triceps extension','triceps',2,1],
['lateral-raise','Lateral raise','sidedelt',1,0],['rear-delt-fly','Rear delt fly','reardelt',1,0],['chest-fly','Chest fly','fly',2,1],
['calf','Standing calf raise','calf',0,0],['singlecalf','Single-leg calf raise','calf',0,1],['bird','Bird dog','core',0,0]
].map(([id,name,pattern,equip,level])=>({id,name,pattern,equip,level}));
const BY_ID=Object.fromEntries(POOL.map(x=>[x.id,x]));
const PER_SIDE=['bird','row','split','rear','reverse-lunge','singleglute','singlecalf'];
const DAYS={2:['Monday','Thursday'],3:['Monday','Wednesday','Friday'],4:['Monday','Tuesday','Thursday','Friday'],5:['Monday','Tuesday','Wednesday','Friday','Saturday'],6:['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday']};
const DAY_LIMITS=[[2,4],[2,5],[3,6]];
const TEMPLATES={
 'Full body A':['squat','hpush','hpull','hinge','vpush','core','calf','biceps'],
 'Full body B':['lunge','vpull','vpush','glute','hpush','core','triceps','calf'],
 'Full body C':['hinge','hpull','hpush','squat','sidedelt','hamstring','core','biceps'],
 Upper:['hpush','hpull','vpush','vpull','biceps','triceps','sidedelt','reardelt'],
 Lower:['squat','hinge','lunge','hamstring','calf','glute','core'],
 Push:['hpush','vpush','hpush','sidedelt','triceps','fly','core','triceps'],
 Pull:['vpull','hpull','reardelt','biceps','core','vpull','biceps'],
 Legs:['squat','hinge','lunge','hamstring','calf','glute','core']
};
const TECHNIQUES={
 straight:['Straight sets',0,'Finish all sets of one exercise, rest, then move on.'],
 superset:['Supersets',0,'Alternate the two exercises marked with the same letter, then rest.'],
 circuit:['Circuit',0,'Do one set of every exercise in order, rest 1–2 minutes, then repeat for the listed rounds.'],
 tempo:['Slow lowering (tempo)',0,'Take about 3 seconds to lower each rep, then lift with control.'],
 pause:['Pause reps',1,'Hold still for 2 seconds at the hardest point of each rep.'],
 pyramid:['Pyramid sets',1,'Add a little load and drop 2 reps on each set.'],
 emom:['Every minute on the minute',1,'Start one set each minute and rest for whatever is left. Stop if your form slips.'],
 drop:['Drop sets',1,'On the last set of marked exercises, reduce the load by about 20% and continue with good form.'],
 restpause:['Rest-pause',2,'On the last set of marked exercises, rest 15–20 seconds, then do a few more clean reps.']
};
const LEVEL_NAMES=['Beginner','Medium','Advanced'];
const EQUIP_NAMES=['Home / bodyweight','Dumbbells + bench','Full gym'];
const GOAL_NAMES={fitness:'General fitness',strength:'Strength',muscle:'Muscle gain',endurance:'Muscular endurance'};
const SPLIT_NAMES={auto:'Recommended',full:'Full body',upperlower:'Upper / lower',ppl:'Push / pull / legs'};

function dayTypes(p){
 const n=p.days,full=['Full body A','Full body B','Full body C'];
 let split=p.split==='auto'?(n<=3?'full':n===4?'upperlower':n===5?'mix':'ppl'):p.split;
 if(p.equip===0) return Array.from({length:n},(_,i)=>n<=3?full[i%3]:i%2?'Lower':full[(i/2)%3]);
 if(split==='full') return Array.from({length:n},(_,i)=>full[i%3]);
 if(split==='upperlower') return Array.from({length:n},(_,i)=>i%2?'Lower':'Upper');
 if(split==='mix') return ['Push','Pull','Legs','Upper','Lower'];
 return Array.from({length:n},(_,i)=>['Push','Pull','Legs'][i%3]);
}
function candidates(pattern,p){
 return POOL.filter(x=>x.pattern===pattern&&x.equip<=p.equip&&x.level<=p.level&&!(x.id==='wall'&&p.level>0))
  .sort((a,b)=>b.equip-a.equip||b.level-a.level);
}
function buildDays(p){
 const size={30:4,45:6,60:7}[p.length],seen={};
 return dayTypes(p).map(type=>{
  const turn=seen[type]=(seen[type]??-1)+1,picked=[];
  for(let pass=0;pass<2&&picked.length<size;pass++)for(const pattern of TEMPLATES[type]){
   if(picked.length>=size)break;
   const list=candidates(pattern,p).filter(x=>!picked.includes(x.id));
   if(list.length)picked.push(list[(turn+pass)%Math.min(list.length,2)].id);
  }
  return picked;
 });
}
const isFinisherSafe=id=>['biceps','triceps','sidedelt','reardelt','fly','hamstring','calf'].includes(BY_ID[id].pattern)||['leg-press','lat-pulldown'].includes(id);
function prescription(id,p){
 const x=BY_ID[id],big=['squat','lunge','hinge','hpush','vpush','hpull','vpull'].includes(x.pattern);
 let sets=[2,3,big?4:3][p.level],reps,rest;
 if(p.goal==='strength'){reps=big&&x.equip>0?(p.level?'4–6':'6–10'):'8–12';rest=big?'2–3 min':'90 s';}
 else if(p.goal==='muscle'){reps=big?'8–12':'10–15';rest=big?'90–120 s':'60–90 s';}
 else if(p.goal==='endurance'){reps='15–20';rest='30–45 s';}
 else{reps='8–12';rest='60–90 s';}
 if(x.pattern==='core')reps='6–10 slow';
 if(x.equip===0&&p.goal==='strength')reps='8–12';
 if(id==='pull-up'||id==='dip')reps=p.goal==='endurance'?'as many clean reps as you can, leaving 2':'4–8';
 return {sets,reps,rest};
}
