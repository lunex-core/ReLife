/* ReLife Phase 9 — Playable World Exploration
   Uses the main ReLife save so exploration, discoveries and materials travel together. */
(()=>{
  const $=id=>document.getElementById(id);
  const realmNames=['Everlight City','Verdant Hollow','Aether Academy','Moonveil Coast','Emberwild'];
  const residents=[
    {name:'Mira',role:'town artisan',line:'Everlight is built by people who share what they know. What would you like to learn today?',task:'Sort the market supplies',question:'A stall has 3 baskets with 4 apples each. How many apples are there?',answers:['7','12','14'],correct:1,reward:'Market token'},
    {name:'Sage Rowan',role:'forest keeper',line:'The forest rewards patience. Notice what is around you before choosing your next step.',task:'Read the grove signs',question:'Which action best helps you remember a new idea?',answers:['Recall it from memory','Only highlight it','Read it once quickly'],correct:0,reward:'Leaf charm'},
    {name:'Orin',role:'academy apprentice',line:'A good experiment starts with a small question and a test you can repeat.',task:'Test a little invention',question:'What makes a test more useful?',answers:['Change everything at once','Record what you changed','Guess the result'],correct:1,reward:'Study badge'},
    {name:'Nova',role:'coast storyteller',line:'Every journey has a story. Listen carefully and decide what matters to you.',task:'Collect a story fragment',question:'What is a helpful first step when a friend disagrees?',answers:['Listen to their view','Interrupt them','Assume their reason'],correct:0,reward:'Tideglass'},
    {name:'Ari',role:'emberwild ranger',line:'Big goals become manageable when you turn them into small, repeatable actions.',task:'Plan a trail route',question:'Which plan is easiest to begin?',answers:['Do everything today','Choose one clear next step','Wait until it feels perfect'],correct:1,reward:'Trail compass'}
  ];
  const landmarks=[
    [{x:2,y:2,icon:'🏛️',name:'Town Hall',kind:'building'},{x:8,y:2,icon:'🏠',name:'Aveline’s Home',kind:'home'},{x:2,y:6,icon:'🛍️',name:'Market',kind:'market'},{x:8,y:6,icon:'🌳',name:'Fountain Garden',kind:'discovery'}],
    [{x:2,y:2,icon:'🌿',name:'Herbalist Hut',kind:'building'},{x:8,y:2,icon:'🪵',name:'Woodland Cabin',kind:'home'},{x:2,y:6,icon:'🍄',name:'Mushroom Circle',kind:'discovery'},{x:8,y:6,icon:'💧',name:'Spring',kind:'discovery'}],
    [{x:2,y:2,icon:'📚',name:'Grand Library',kind:'building'},{x:8,y:2,icon:'🏠',name:'Dormitory',kind:'home'},{x:2,y:6,icon:'🔭',name:'Observatory',kind:'discovery'},{x:8,y:6,icon:'🧪',name:'Workshop',kind:'building'}],
    [{x:2,y:2,icon:'🛶',name:'Harbor House',kind:'building'},{x:8,y:2,icon:'🏡',name:'Seaside Cottage',kind:'home'},{x:2,y:6,icon:'🐚',name:'Shell Beach',kind:'discovery'},{x:8,y:6,icon:'🗼',name:'Lighthouse',kind:'discovery'}],
    [{x:2,y:2,icon:'🧭',name:'Ranger Post',kind:'building'},{x:8,y:2,icon:'🏕️',name:'Camp',kind:'home'},{x:2,y:6,icon:'🔥',name:'Old Campfire',kind:'discovery'},{x:8,y:6,icon:'🪨',name:'Echo Ridge',kind:'discovery'}]
  ];
  const fresh=()=>({world:0,x:5,y:4,steps:0,materials:0,crafted:false,discovered:[],talked:[],tasks:[],choices:{},eventDay:'',eventDone:false});
  if(!state.adventure||typeof state.adventure!=='object')state.adventure=fresh();
  let a=state.adventure;
  const normalize=()=>{a={...fresh(),...a};a.world=Math.max(0,Math.min(4,Number(a.world)||0));a.x=Math.max(0,Math.min(10,Number(a.x)||5));a.y=Math.max(0,Math.min(8,Number(a.y)||4));a.discovered=Array.isArray(a.discovered)?a.discovered:[];a.talked=Array.isArray(a.talked)?a.talked:[];a.tasks=Array.isArray(a.tasks)?a.tasks:[];a.choices=a.choices&&typeof a.choices==='object'?a.choices:{};state.adventure=a;};
  normalize();
  const saveAdventure=()=>{state.adventure=a;save();};
  const currentLandmarks=()=>landmarks[a.world];
  const resident=()=>residents[a.world];
  const key=(type,id)=>a.world+':'+type+':'+id;
  const near=(x,y)=>Math.abs(a.x-x)+Math.abs(a.y-y)<=1;
  const tileAt=(x,y)=>{
    if(x===5&&y===4)return '✦';
    if(x===1&&y===4)return '🎒';
    if((x===0||x===10||y===0||y===8))return '🌲';
    if((x===4||x===6)&&y>=2&&y<=6)return '🌼';
    if((x===1||x===9)&&y>=2&&y<=6)return '🌿';
    if((x===3||x===7)&&y===4)return '🪨';
    return (x+y+a.world)%7===0?'🌱':'·';
  };
  const blocked=(x,y)=>x<0||x>10||y<0||y>8||((x===3||x===7)&&y===4)||currentLandmarks().some(p=>p.x===x&&p.y===y&&p.kind!=='discovery');
  function open(){a=state.adventure||fresh();normalize();world=null;active=null;header('Living Worlds','Walk, discover, meet residents and turn small explorations into meaningful progress.','PHASE 9 · PLAYABLE EXPLORATION');say('Move with the arrow keys, WASD, or the on-screen controls. Walk next to a resident or landmark to interact.');render();}
  function render(){
    const v=$('view');v.replaceChildren();
    const top=el('div',undefined,'adventure-toolbar');
    const label=el('label','Choose realm');const select=el('select');select.setAttribute('aria-label','Choose exploration realm');realmNames.forEach((n,i)=>{const o=el('option',n);o.value=i;select.append(o);});select.value=a.world;select.onchange=()=>{a.world=Number(select.value);a.x=5;a.y=4;saveAdventure();render();};label.append(select);top.append(label,btn('← Sanctuary',home));v.append(top);
    const stats=el('div',undefined,'adventure-stats');stats.append(el('span','🧭 '+a.steps+' steps'),el('span','✨ '+a.discovered.length+' discoveries'),el('span','🧺 '+a.materials+' materials'));v.append(stats);
    const scene=el('div',undefined,'adventure-scene');const title=el('div','✧ '+realmNames[a.world]+' · Explore at your own pace','adventure-scene-title');scene.append(title);
    const board=el('div',undefined,'adventure-board');board.setAttribute('role','grid');board.setAttribute('aria-label',realmNames[a.world]+' exploration map');
    const points=currentLandmarks();const npc={x:5,y:2};
    for(let y=0;y<9;y++)for(let x=0;x<11;x++){
      const cell=el('div',undefined,'adventure-tile');cell.setAttribute('role','gridcell');let point=points.find(p=>p.x===x&&p.y===y);let icon=point?point.icon:tileAt(x,y);
      if(x===npc.x&&y===npc.y)icon='🧑';if(a.x===x&&a.y===y){icon='🧝';cell.classList.add('player-tile');}
      if(point&&a.discovered.includes(key('place',point.name)))cell.classList.add('discovered-tile');
      cell.textContent=icon;cell.title=point?point.name:(x===npc.x&&y===npc.y?resident().name:'Path');board.append(cell);
    }
    scene.append(board);v.append(scene);
    const controls=el('div',undefined,'adventure-controls');const pad=el('div',undefined,'adventure-pad');
    [['↑',0,-1,'Move north'],['←',-1,0,'Move west'],['↓',0,1,'Move south'],['→',1,0,'Move east']].forEach(([s,dx,dy,aria])=>{const b=btn(s,()=>move(dx,dy));b.setAttribute('aria-label',aria);pad.append(b);});controls.append(pad);
    const side=el('div',undefined,'adventure-nearby');side.append(el('strong','Nearby interactions'),el('p','Move beside a place or resident to interact.'));
    const npcNear=near(npc.x,npc.y);const talk=btn('💬 Talk to '+resident().name,()=>talkToResident());talk.disabled=!npcNear;side.append(talk);
    points.forEach(p=>{const b=btn(p.icon+' '+p.name,()=>visit(p));b.disabled=!near(p.x,p.y);side.append(b);});
    const crate=btn('🎒 Search supply basket',collect);crate.disabled=!near(1,4);side.append(crate);
    controls.append(side);v.append(controls);
    const footer=el('div',undefined,'adventure-footer');footer.append(btn(a.crafted?'✓ Field kit crafted':'🛠 Craft a field kit · 2 materials',craft));footer.lastChild.disabled=a.materials<2||a.crafted;
    footer.append(btn('🌤 Daily world event',dailyEvent),btn('📖 Exploration log',log),btn('⬇ Export exploration backup',backup));v.append(footer);
  }
  function move(dx,dy){const nx=a.x+dx,ny=a.y+dy;if(blocked(nx,ny)){toast('That path is blocked. Try another direction.');return;}a.x=nx;a.y=ny;a.steps++;saveAdventure();render();}
  function awardDiscovery(id,label){if(a.discovered.includes(id))return false;a.discovered.push(id);state.xp+=10;state.inventory.push('✧ '+label);saveAdventure();toast('Discovery recorded · +10 XP');return true;}
  function visit(p){const id=key('place',p.name);if(!a.discovered.includes(id)){awardDiscovery(id,p.name);}const b=modal(p.name);b.append(el('p',p.kind==='home'?'A quiet place to pause and plan your next little adventure.':p.kind==='market'?'A lively corner filled with useful things, friendly voices and small opportunities to learn.':p.kind==='discovery'?'You notice a detail that other travelers might have missed. It feels worth remembering.':'A welcoming place where the people of this realm gather and share ideas.'));
    if(p.kind==='home')b.append(btn('Rest and reflect',()=>{state.notes=(state.notes?state.notes+'\n':'')+'Rested at '+p.name+' in '+realmNames[a.world]+'.';saveAdventure();$('modal').close();toast('A reflection was added to your journal.');}));
    if(p.kind==='discovery')b.append(btn('Record this discovery',()=>{state.notes=(state.notes?state.notes+'\n':'')+'Discovery: '+p.name+' — '+realmNames[a.world]+'.';saveAdventure();$('modal').close();toast('Added to your journal.');}));
  }
  function talkToResident(){const r=resident(),id=key('resident',r.name),b=modal(r.name+' · '+r.role);b.append(el('p',r.line),el('p','“'+r.task+'”'));
    if(!a.talked.includes(id))b.append(btn('Accept the small challenge',()=>challenge(r,id)));
    else b.append(el('p','You have already completed this resident’s challenge in this realm.'));
    b.append(btn('Share a friendly response',()=>{a.choices[id]='friendly';saveAdventure();$('modal').close();toast(r.name+' appreciated your kindness.');}));
  }
  function challenge(r,id){const b=modal(r.task);b.append(el('p',r.question));const feedback=el('p','Choose an answer to complete the challenge.');b.append(feedback);r.answers.forEach((answer,i)=>b.append(btn(answer,()=>{if(i!==r.correct){feedback.textContent='Not quite. Take another look and try again.';return;}a.talked.push(id);a.materials++;state.xp+=20;state.inventory.push(r.reward);saveAdventure();$('modal').close();toast('Challenge complete · +20 XP · '+r.reward);render();})));}
  function collect(){const id=key('crate','supply');if(a.choices[id]){toast('This supply basket is already empty.');return;}a.choices[id]=true;a.materials++;saveAdventure();toast('You found 1 crafting material.');render();}
  function craft(){if(a.materials<2||a.crafted)return;a.materials-=2;a.crafted=true;state.inventory.push('🧰 Field kit');state.xp+=15;saveAdventure();toast('Field kit crafted · +15 XP');render();}
  function dailyEvent(){const today=new Date().toLocaleDateString();if(a.eventDay!==today){a.eventDone=false;a.eventDay=today;saveAdventure();}const b=modal('A small moment in '+realmNames[a.world]);if(a.eventDone)b.append(el('p','You have already completed today’s little world event. Come back another day.'));else{b.append(el('p','A neighbor is preparing a welcome table and could use a hand. Choose how you would like to help.'));b.append(btn('Arrange the supplies',()=>completeEvent('organize')),btn('Welcome the visitors',()=>completeEvent('welcome')),btn('Share a helpful idea',()=>completeEvent('idea')));}}
  function completeEvent(choice){a.eventDone=true;a.eventDay=new Date().toLocaleDateString();a.choices[key('event','daily')]=choice;state.xp+=15;state.notes=(state.notes?state.notes+'\n':'')+'World event: '+choice+' in '+realmNames[a.world]+'.';saveAdventure();$('modal').close();toast('World event completed · +15 XP');render();}
  function log(){const b=modal('Exploration log');b.append(el('p','Realm: '+realmNames[a.world]),el('p','Steps taken: '+a.steps),el('p','Discoveries: '+a.discovered.length),el('p','Resident challenges: '+a.talked.length),el('p','Materials: '+a.materials+(a.crafted?' · Field kit crafted':'')));if(a.discovered.length)b.append(el('h3','Places discovered'),el('p',a.discovered.filter(x=>x.includes(':place:')).map(x=>x.split(':place:')[1]).join(' · ')));}
  function backup(){const b=modal('Exploration backup');b.append(el('p','Your exploration is also included in the main ReLife save export under Journal & saves. You can export a separate copy here too.'));b.append(btn('Export exploration JSON',()=>{const u=URL.createObjectURL(new Blob([JSON.stringify({version:2,adventure:a},null,2)],{type:'application/json'}));const l=el('a');l.href=u;l.download='relife-exploration.json';l.click();setTimeout(()=>URL.revokeObjectURL(u),1000);}));}
  document.addEventListener('keydown',e=>{if($('locationTitle')?.textContent!=='Living Worlds'||$('modal')?.open||/INPUT|TEXTAREA|SELECT|BUTTON/.test(e.target.tagName))return;const d={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0],w:[0,-1],s:[0,1],a:[-1,0],d:[1,0]}[e.key];if(d){e.preventDefault();move(...d);}});
  const nav=btn('Adventure',open);nav.id='adventureNav';$('learningPaths').after(nav);
})();
