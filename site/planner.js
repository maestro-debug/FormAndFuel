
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
function buildRoutine(){const out=$('routine'),P=activePlan,[techName,,how]=TECHNIQUES[P.technique];out.replaceChildren(elt('h3','Your training week'));
 out.append(elt('p',[LEVEL_NAMES[P.level],GOAL_NAMES[P.goal],EQUIP_NAMES[P.equip],P.days+' days','about '+P.length+' min'].join(' · '),'muted'));
 out.append(elt('p',techName+': '+how,'callout'));
 if(!P.routine)P.routine=buildDays(P);
 const types=dayTypes(P);
 DAYS[P.days].forEach((day,i)=>{const block=elt('div','','rowline');block.append(elt('strong',day+' · '+types[i]));const list=elt('ul','','plan-day');
  P.routine[i].forEach((k,j)=>{const li=elt('li'),rx=prescription(k,P),pair=P.technique==='superset'?String.fromCharCode(65+Math.floor(j/2))+(j%2+1)+'. ':'';
   if(pair)li.append(document.createTextNode(pair));
   li.append(link('exercises/'+k+'.html',BY_ID[k].name));
   let text=' · '+rx.sets+(P.technique==='circuit'?' rounds of ':' × ')+rx.reps+(PER_SIDE.includes(k)?' per side':'');
   if(!['circuit','emom','superset'].includes(P.technique))text+=' · rest '+rx.rest;
   if(['drop','restpause'].includes(P.technique)&&isFinisherSafe(k))text+=' · '+(P.technique==='drop'?'drop':'rest-pause')+' on last set';
   li.append(document.createTextNode(text));addMoveSwap(li,k,i,j);list.append(li);});
  block.append(list);out.append(block);});
 const weeks=[['Week 1','Learn the plan. Finish each set with about 3 good reps left.'],['Week 2','Add a rep or two where form stays clean.'],['Week 3',P.level?'Add a little load, or one set on your first two exercises. Leave 1–2 reps.':'Add a little load or try a slightly harder variation.'],['Week 4',P.level?'Deload: do about half the sets with comfortable loads.':'Repeat week 2 and note what has become easier.']];
 const box=elt('details');box.append(elt('summary','4-week progression'));const ul=elt('ul');ul.append(...weeks.map(([w,t])=>elt('li',w+': '+t)));box.append(ul);out.append(box);
 out.append(elt('p','Warm up for 5–10 minutes, including lighter sets of your first exercise. Take at least one full rest day a week. Stop if a movement causes sharp pain.','callout'));
 if(P.equip===0)out.append(elt('p','Without equipment there is no pulling exercise, and progress is limited for stronger lifters. Choose dumbbells or a full gym if you can.','muted'));
}
function syncChoices(){const level=Number($('experience').value),[min,max]=DAY_LIMITS[level];
 for(const o of $('days').options)o.disabled=o.value<min||o.value>max;
 if($('days').selectedOptions[0].disabled)$('days').value=String(min<=3?3:min);
 for(const o of $('technique').options)o.disabled=TECHNIQUES[o.value][1]>level;
 if($('technique').selectedOptions[0].disabled)$('technique').value='straight';
 const home=$('equipment').value==='0';$('split').disabled=home;if(home)$('split').value='auto';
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
 startPlan(style,skip);$('metrics').replaceChildren(...cards);buildMenu(style,skip);buildRoutine();$('results').hidden=false;refreshGrocery();$('status').classList.remove('error');$('status').textContent='Plan ready. Your values were not sent or saved.';$('result-title').focus();
};
$('experience').onchange=$('equipment').onchange=syncChoices;
$('planner').onreset=()=>{setTimeout(syncChoices);$('results').hidden=true;$('status').textContent='';$('status').classList.remove('error');};$('planner').oninput=()=>{if(!$('results').hidden){$('results').hidden=true;$('status').textContent='Inputs changed. Build your plan again to update it.';}};syncChoices();$('planner-card').hidden=false;
