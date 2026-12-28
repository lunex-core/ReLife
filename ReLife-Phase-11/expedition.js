// Phase 3: daily expeditions, accessible from the sanctuary.
const expeditions = [
 {world:'everwood',title:'Market expedition',task:'Make a short shopping list from what you already have at home. Compare two unit prices.',reflection:'What helped you choose?',minutes:10},
 {world:'lunaria',title:'Recall expedition',task:'Choose one topic, close your notes and write three things you remember. Check your notes afterward.',reflection:'What did you need to revise?',minutes:15},
 {world:'golden',title:'Idea expedition',task:'Describe a small problem and one possible solution. Identify who might benefit.',reflection:'How could you test your idea?',minutes:10},
 {world:'horizons',title:'Coding expedition',task:'Write a simple program or pseudocode that stores two numbers and adds them.',reflection:'What did the program do?',minutes:15},
 {world:'aetheria',title:'Team expedition',task:'Plan a small project with a goal and two clear responsibilities.',reflection:'How would you check progress?',minutes:10}
];
const EXP_KEY='relife-expeditions-v3';
let expeditionState={day:'',done:[],notes:{}};
try {const saved=JSON.parse(localStorage.getItem(EXP_KEY)||'null');if(saved&&typeof saved.day==='string'&&Array.isArray(saved.done)&&saved.notes&&typeof saved.notes==='object') expeditionState=saved;}catch(e){}
function todayKey(){const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');}
function saveExpedition(){try{localStorage.setItem(EXP_KEY,JSON.stringify(expeditionState));}catch(e){toast('Unable to save expedition in this browser.');}}
function resetExpeditionDay(){const day=todayKey();if(expeditionState.day!==day){expeditionState={day,done:[],notes:{}};saveExpedition();}}
function showExpeditions(){
 resetExpeditionDay();world=null;active=null;header('Daily expeditions','Small real-world missions to practice your skills.','SANCTUARY · DAILY MISSIONS');
 say('Choose a mission, try it away from the screen, and write a reflection. These missions are optional.');
 const list=el('div',undefined,'quest-list');
 list.append(el('h3',expeditionState.done.length+' / '+expeditions.length+' completed today'));
 expeditions.forEach((m,i)=>{
 const item=el('article',undefined,'quest');item.append(el('strong',(expeditionState.done.includes(i)?'✓ ':'')+m.title),el('p',m.minutes+' min · '+worlds.find(w=>w.id===m.world).name),el('p',m.task));
 const note=el('textarea');note.rows=2;note.placeholder=m.reflection;note.setAttribute('aria-label',m.reflection);note.value=expeditionState.notes[i]||'';
 const actions=el('div',undefined,'actions');
 actions.append(btn('Save reflection',()=>{expeditionState.notes[i]=note.value;saveExpedition();toast('Reflection saved');}),btn(expeditionState.done.includes(i)?'Completed':'Mark complete',()=>{if(expeditionState.done.includes(i))return;expeditionState.notes[i]=note.value;expeditionState.done.push(i);saveExpedition();toast('Mission complete!');showExpeditions();}));
 item.append(note,actions);list.append(item);
 });
 $('view').append(list,btn('Back to sanctuary',home));
}
// Extend the existing sanctuary without changing the original quest save format.
const originalHome=home;
home=function(){originalHome();const b=btn('✧ Daily expeditions',showExpeditions);$('view').prepend(b);};
$('home').onclick=home;
if(typeof home==='function')home();
