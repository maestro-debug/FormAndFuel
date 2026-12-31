
'use strict';const $=id=>document.getElementById(id);
const menus={
 balanced:[['oats','lemon','lentil'],['yogurt','tuna','turkey'],['oats','redlentil','lemon']],
 highprotein:[['yogurt','lemon','turkey'],['pepper','tuna','tempeh'],['yogurt','lentil','lemon']],
 higherfat:[['pepper','salmon','tempeh'],['avoeggs','tempeh','salmon'],['pepper','salmon','tempeh']],
 keto:[['pepper','salmon','ginger'],['avoeggs','sardine','caulitofu'],['pepper','salmon','ginger']],
 vegan:[['oats','lentil','tempeh'],['soyjar','chickwrap','redlentil'],['oats','tempeh','chickpea']],
 vegetarian:[['pepper','lentil','chickpea'],['oats','tempeh','pepper'],['yogurt','chickpea','lentil']],
 budget:[['oats','tuna','chickpea'],['oats','chickpea','tuna'],['oats','tuna','chickpea']]
};
const names={balanced:'Balanced',highprotein:'Higher protein',higherfat:'Higher fat',keto:'Keto-style / lower carb',vegan:'Vegan',vegetarian:'Vegetarian',budget:'Budget-friendly'};
function elt(tag,value,cls){const n=document.createElement(tag);if(value)n.textContent=value;if(cls)n.className=cls;return n;}
function link(url,value){const a=elt('a',value);a.href=url;return a;}
function metric(name,value,caption){const c=elt('article','','card');c.append(elt('h3',name),elt('span',value,'metric'),elt('p',caption,'muted'));return c;}
function fail(msg,id){$('status').textContent=msg;$('status').classList.add('error');$('results').hidden=true;$(id).focus();}
function item(k){return Object.hasOwn(RECIPES,k)?link('meals.html#'+k,RECIPES[k]):document.createTextNode(k);}
function buildMenu(style,skip){const out=$('menu');out.replaceChildren(elt('h3','Sample meal plan'));
 if(skip){out.append(elt('p','Nutrition estimates and the sample menu are off. If you follow a medical diet, use a plan from your clinician or dietitian.'));return;}
 if(style==='lessprotein'){out.append(elt('p','This option shows lower-protein sides, not a complete daily menu or a protein target. A clinical restriction must be set by your care team.'),item('rice'),document.createTextNode(' · '),item('pepperpasta'));return;}
 out.append(elt('p',names[style]+' · Three-day rotation. Adjust quantities to appetite and needs; the menu is not calculated to match the protein or calorie reference. Check ingredients for allergens.','muted'));
 activePlan.meals.forEach((day,i)=>{const block=elt('div','','rowline');block.append(elt('strong','Day '+(i+1)));const ul=elt('ul','','plan-day');day.forEach((k,j)=>{const li=elt('li',['Breakfast: ','Lunch: ','Dinner: '][j]);li.append(item(k));if(!activePlan.skip)addMealSwap(li,style,k,i,j);ul.append(li);});block.append(ul);out.append(block);});
 const tip=style==='vegan'?'Plan a reliable B12 source, such as appropriate fortified foods or a supplement.':style==='keto'?'These are lower-carb examples, not a measured ketosis plan. If you take glucose-lowering medicine, consult your care team before restricting carbs.':style==='higherfat'?'The emphasis is on fats from foods such as fish, nuts, avocado and olive oil, not on eliminating carbs.':'Prep two main dishes and rotate them. Chill or freeze extras according to the meal-prep guide.';
 out.append(elt('p',tip,'callout'));
}
function buildRoutine(gym,regular,strength,days){const out=$('routine');out.replaceChildren(elt('h3','Sample training week'));
 out.append(elt('p',(gym?'Dumbbell + bench':'Home / bodyweight')+' · '+(regular?'Regular lifter':'New / returning')+' · '+(strength?'Strength focus':'General fitness'),'muted'));
 const sets=regular?(strength?'2–3 sets of 6–10':'2 sets of 8–12'):'1 easy set of 6–10';
 const a=gym?[regular?'goblet':'squat','row',regular?'push':'wall','bridge']:[regular?'split':'squat',regular?'push':'wall','hinge','bird'];const b=gym?['hinge','row',regular?'push':'wall','calf']:[regular?'split':'squat',regular?'push':'wall',regular?'singleglute':'bridge','calf'];
 if(!activePlan.routine)activePlan.routine=Array.from({length:days},(_,i)=>(i%2?b:a).slice());
 (days===3?['Monday','Wednesday','Friday']:['Monday','Thursday']).forEach((day,i)=>{const block=elt('div','','rowline');block.append(elt('strong',day+' · '+sets+' per movement'));const list=elt('ul','','plan-day');activePlan.routine[i].forEach((k,j)=>{const li=elt('li');li.append(link('workouts.html?move='+k+'#lab',MOVES[k].name));if(['bird','row','split','rear','singleglute','singlecalf'].includes(k))li.append(document.createTextNode(' (per side)'));addMoveSwap(li,k,i,j,gym,regular);list.append(li);});block.append(list);out.append(block);});
 out.append(elt('p','Warm up with a few minutes of easy movement. Rest as needed between sets, and leave a few controlled reps in reserve. Take a rest day between sessions. Stop if a movement causes sharp pain.','callout'));
 if(!gym)out.append(elt('p','The bodyweight template has no loaded pulling. Add a supported row when you have suitable equipment.','muted'));
}
const num=id=>$(id).valueAsNumber;
$('planner').onsubmit=e=>{e.preventDefault();const h=num('height'),w=num('mass'),age=num('age'),coeff=$('coefficient').value, skip=$('medical').checked, style=$('style').value;
 if(!Number.isFinite(h)||h<120||h>230)return fail('Enter a height from 120 to 230 cm.','height');
 if(!Number.isFinite(w)||w<35||w>250)return fail('Enter a body weight from 35 to 250 kg.','mass');
 if(!$('adult').checked)return fail('Confirm that you are 20 or older.','adult');
 if(!skip&&coeff&&(!Number.isInteger(age)||age<20||age>78))return fail('Enter an age from 20 to 78 for the optional calorie estimate, or skip that estimate.','age');
 const bmi=w/((h/100)**2), category=bmi<18.5?'Underweight':bmi<25?'Healthy-weight range':bmi<30?'Overweight':'Obesity range';
 const cards=[metric('BMI',bmi.toFixed(1),category+' · Adult screening result, not a body-fat measurement.')];
 if(!skip&&coeff){const f=10*w+6.25*h-5*age-161;const m=f+166;const rounded=v=>Math.round(v/10)*10;cards.push(metric('Estimated resting energy', (coeff==='both'?rounded(f)+'–'+rounded(m):rounded(coeff==='female'?f:m))+' kcal/day','Mifflin–St Jeor estimate at rest. Not a daily intake target.'));}
 if(!skip&&style!=='lessprotein'&&$('protein').value==='yes')cards.push(metric('Exercise protein reference',Math.round(w*1.4)+'–'+Math.round(w*2)+' g/day','1.4–2.0 g/kg/day for generally healthy adults who train regularly. Includes food and any supplements; not a prescription.'));
 startPlan(style,skip);$('metrics').replaceChildren(...cards);buildMenu(style,skip);buildRoutine($('equipment').value==='gym',$('experience').value==='regular',$('goal').value==='strength',Number($('days').value));$('results').hidden=false;refreshGrocery();$('status').classList.remove('error');$('status').textContent='Plan ready. Your values were not sent or saved.';$('result-title').focus();
};
$('planner').onreset=()=>{$('results').hidden=true;$('status').textContent='';$('status').classList.remove('error');};$('planner').oninput=()=>{if(!$('results').hidden){$('results').hidden=true;$('status').textContent='Inputs changed. Build your plan again to update it.';}};$('planner-card').hidden=false;
