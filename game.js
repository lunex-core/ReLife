const $=id=>document.getElementById(id);
const KEY="relife-v2", OLD="relife-progress-v1";
const guides=[["🦊","Fenn the fox"],["🧙","The scholar"],["🐉","Little dragon"],["🧚","Fairy guide"],["🧑‍🚀","Explorer"],["🦉","Owl companion"]];
const avatars=["🧑‍🎓","🧙","🧝","🧑‍🚀","🦸","🌙","🦋","🐱"];
const fresh=()=>({version:2,name:"Traveler",avatar:0,guide:0,xp:0,completed:{},visited:{},difficulty:0,streak:0,notes:"",inventory:[]});
let state=fresh(), world=null, mode="explore", active=null, question=0, errors=0;
try {
 const saved=JSON.parse(localStorage.getItem(KEY)||"null");
 if(saved && saved.version===2) state={...state,...saved};
 else {const old=JSON.parse(localStorage.getItem(OLD)||"{}"); worlds.forEach(w=>{if(old[w.id]?.visited) state.visited[w.id]=true;});}
} catch(e) {}
function save(){try{localStorage.setItem(KEY,JSON.stringify(state));}catch(e){toast("Browser storage unavailable; export a backup.");} status();}
function toast(msg){$("toast").textContent=msg;clearTimeout(toast.timer);toast.timer=setTimeout(()=>$("toast").textContent="",3000);}
function el(tag,txt,cls){const e=document.createElement(tag);if(txt!==undefined)e.textContent=txt;if(cls)e.className=cls;return e;}
function btn(txt,fn){const e=el("button",txt);e.onclick=fn;return e;}
function modal(title){$("modalBody").replaceChildren(el("h2",title));if(!$("modal").open)$("modal").showModal();return $("modalBody");}
function status(){
 $("avatarIcon").textContent=avatars[state.avatar]||avatars[0];$("playerName").textContent=state.name;
 $("level").textContent="Level "+(1+Math.floor(state.xp/100))+" · "+state.xp+" XP";
 $("xpbar").value=state.xp%100;
 $("stats").textContent=Object.keys(state.completed).length+"/15 quests · "+["Explorer","Practitioner","Challenger"][state.difficulty];
 $("guideIcon").textContent=guides[state.guide]?.[0]||"🦊";$("guideName").textContent=guides[state.guide]?.[1]||"Fenn";
}
function header(title,desc,eyebrow){$("locationTitle").textContent=title;$("locationDescription").textContent=desc;$("eyebrow").textContent=eyebrow;$("view").replaceChildren();}
function say(s){$("guideText").textContent=s;}
function home(){
 world=null;active=null;mode="explore";header("The Realm Between","A sanctuary connecting five worlds.","STARTING SANCTUARY");
 say("Choose a portal to explore freely, or follow the chapter path in each world.");
 const grid=el("div",undefined,"portal-grid");
 worlds.forEach(w=>{const b=btn(w.symbol+"  "+w.name,()=>enter(w));b.className="portal";b.style.background=w.color;b.append(el("small",w.skills),el("small",Object.keys(state.completed).filter(k=>k.startsWith(w.id+"-")).length+"/3 quests"));grid.append(b);});$("view").append(grid,btn("Open the World Atlas  ✧",worldsScreen));status();
}
function enter(w){world=w;state.visited[w.id]=true;save();showWorld();}
function showWorld(){
 mode="explore";active=null;header(world.name,world.intro,"WORLD · "+world.skills.toUpperCase());
 say("Explore any quest, or follow the chapters in order. Complete a lesson and its checks to earn XP.");
 const controls=el("div",undefined,"actions");controls.append(btn("Free explore",()=>{mode="explore";quests();}),btn("Chapter path",()=>{mode="chapter";quests();}),btn("Return to sanctuary",home));$("view").append(controls);quests();
}
function quests(){
 const old=$("questList");if(old)old.remove();
 const list=el("div",undefined,"quest-list");list.id="questList";
 list.append(el("h3",mode==="chapter"?"Chapter path":"Explore quests"));
 world.quests.forEach((q,i)=>{
 const key=world.id+"-"+i, done=!!state.completed[key], locked=mode==="chapter"&&i>0&&!state.completed[world.id+"-"+(i-1)];
 const item=el("article",undefined,"quest");item.append(el("strong",(done?"✓ ":"")+(i+1)+". "+q[0]),el("p",q[1]));
 const b=btn(locked?"Complete previous chapter":done?"Review lesson":"Start quest",()=>start(i));b.disabled=locked;item.append(b);list.append(item);
 });$("view").append(list);
}
function start(i){
 active={i,q:world.quests[i],key:world.id+"-"+i,level:state.difficulty};question=0;errors=0;
 header(active.q[0],active.q[1],"QUEST · "+world.name.toUpperCase());
 say("Read the lesson, then try two checks. At higher levels the application question comes first. You can retry without losing progress.");
 $("view").append(btn("Begin checks",()=>check()),btn("Back to world",showWorld));
}
function check(){
 const q=active.q;header(q[0],"Check "+(question+1)+" of 2","QUEST PRACTICE");
 const second=question===1;
 const useSecond=active.level>0 ? !second : second;
 const prompt=q[useSecond?6:3], choices=q[useSecond?7:4], correct=q[useSecond?8:5];
 $("view").append(el("h3",prompt));const list=el("div",undefined,"answers");
 choices.forEach((answer,i)=>list.append(btn(answer,()=>{
 if(i!==correct){errors++;say("Not quite. Review the lesson and try again.");return;}
 say("Correct!");if(!second){question++;check();}else finish();
 })));
 $("view").append(list,btn("Back to world",showWorld));
}
function finish(){
 const key=active.key, first=!state.completed[key];
 if(first){state.completed[key]=true;state.xp+=30;state.inventory.push(world.symbol+" "+active.q[0]);}
 if(errors===0){state.streak++;if(state.streak>=2){state.difficulty=Math.min(2,state.difficulty+1);state.streak=0;}}
 else {state.streak=0;state.difficulty=Math.max(0,state.difficulty-1);}
 save();header("Quest complete!",first?"+30 XP · Reward collected":"Review complete · No additional XP","QUEST COMPLETE");
 say("Well done! Your practice level adapts to your recent answers.");
 $("view").append(btn("Back to world",showWorld),btn("Sanctuary",home));active=null;
}
function profile(){
 world=null;active=null;header("Aveline · Character Profile","Your journey, your look, your companion.","CHARACTER SANCTUARY");
 say("Every choice shapes your journey. Customize Aveline and care for the companion who travels beside her.");
 const wrap=el("div",undefined,"character-screen");
 const left=el("section",undefined,"character-art-card");
 const portrait=el("div",undefined,"character-portrait");const portraitImg=el("img");portraitImg.src="assets/aveline-lumi.webp";portraitImg.alt="Aveline and her companion Lumi";portrait.append(portraitImg);left.append(el("div","✿  CHARACTER PORTRAIT","eyebrow"),portrait,el("h3",state.name||"Aveline"),el("p","The Dreamer · Level "+(1+Math.floor(state.xp/100))));
 const outfits=["Meadow traveler","Sky academy","Moonlit scholar","Forest keeper","Starlight wanderer"];
 let selected=Number.isInteger(state.outfit)?state.outfit:0;
 const outfitRow=el("div",undefined,"outfit-row");
 outfits.forEach((name,i)=>{const b=btn(["🌼","💠","🌙","🍃","✨"][i]+" "+name,()=>{selected=i;state.outfit=i;save();Array.from(outfitRow.children).forEach((x,j)=>x.setAttribute("aria-pressed",String(j===i)));toast("Outfit selected");});b.setAttribute("aria-pressed",String(i===selected));outfitRow.append(b);});
 left.append(el("h3","Outfit collection"),outfitRow);
 const right=el("section",undefined,"character-details");
 const stats=el("div",undefined,"character-stats");
 [["Level",1+Math.floor(state.xp/100)],["Experience",state.xp+" XP"],["Quests",Object.keys(state.completed).length+" / 15"],["Worlds visited",Object.keys(state.visited).filter(k=>state.visited[k]).length+" / 5"]].forEach(([k,v])=>{const card=el("div",undefined,"stat-card");card.append(el("small",k),el("strong",String(v)));stats.append(card);});
 right.append(el("h3","Stats overview"),stats,el("h3","Companion · Lumi"));
 const companion=el("div",undefined,"companion-card");companion.append(el("span","🐈","companion-portrait"),el("div","Lumi · Your little companion","companion-name"),el("p","A curious friend who follows you between worlds."));
 const bond=el("div",undefined,"bond-meter");bond.append(el("span","Bond"),el("progress",undefined));bond.lastChild.max=100;bond.lastChild.value=Math.min(100,25+Object.keys(state.completed).length*5);companion.append(bond);right.append(companion);
 const actions=el("div",undefined,"actions");actions.append(btn("Edit character name",()=>{const body=modal("Rename your character");const input=el("input");input.value=state.name;input.maxLength=32;input.setAttribute("aria-label","Character name");body.append(input,btn("Save name",()=>{state.name=input.value.trim()||"Traveler";save();$("modal").close();profile();toast("Character updated");}));}),btn("Return to sanctuary",home));right.append(actions);wrap.append(left,right);$("view").append(wrap);status();
}
function journal(){
 const body=modal("Journal & saves");body.append(el("p","Progress is saved in this browser. Export a backup to transfer it to another device."));
 body.append(el("h3","Achievements & inventory"));
 body.append(el("p",state.xp>=100?"✧ Level 2 achieved":"✧ Reach 100 XP to unlock Level 2"));
 body.append(el("p",state.inventory.length?state.inventory.join(" · "):"Complete a quest to collect a reward."));
 worlds.forEach(w=>body.append(el("p",w.name+": "+w.quests.filter((q,i)=>state.completed[w.id+"-"+i]).length+"/3 complete")));
 const notes=el("textarea");notes.value=state.notes;notes.rows=5;notes.placeholder="Write a personal reflection…";notes.setAttribute("aria-label","Journal notes");body.append(el("h3","Personal notes"),notes,btn("Save notes",()=>{state.notes=notes.value;save();toast("Notes saved locally");}));
 body.append(el("h3","Backup"),btn("Export save",()=>{
 const url=URL.createObjectURL(new Blob([JSON.stringify(state,null,2)],{type:"application/json"}));const a=el("a");a.href=url;a.download="relife-save.json";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
 }));
 const file=el("input");file.type="file";file.accept=".json,application/json";file.setAttribute("aria-label","Import save");
 file.onchange=async()=>{try{const f=file.files[0];if(!f)return;if(f.size>1000000)throw Error();const s=JSON.parse(await f.text());
 if(s.version!==2||typeof s.name!=="string"||!Number.isInteger(s.avatar)||s.avatar<0||s.avatar>=avatars.length||!Number.isInteger(s.guide)||s.guide<0||s.guide>=guides.length||!Number.isFinite(s.xp)||s.xp<0||!s.completed||typeof s.completed!=="object"||Array.isArray(s.completed)||!Array.isArray(s.inventory)||!s.inventory.every(x=>typeof x==="string")||typeof s.notes!=="string"||!Number.isInteger(s.difficulty)||s.difficulty<0||s.difficulty>2)throw Error();
 if(!confirm("Replace this browser's current save?"))return;
 state={...fresh(),...s};save();$("modal").close();home();toast("Save imported");
 }catch(e){toast("Invalid ReLife save file");}file.value="";};body.append(file);
 body.append(btn("Reset progress",()=>{if(confirm("Delete all local progress and notes? Export a backup first.")){state=fresh();save();$("modal").close();home();}}));
}
$("home").onclick=home;$("worldsNav").onclick=worldsScreen;$("profile").onclick=profile;$("journal").onclick=journal;$("closeModal").onclick=()=>$("modal").close();
$("guideHelp").onclick=()=>{const body=modal("Ask your guide");body.append(el("p","Choose a topic for a quick explanation."));body.append(btn("How to play",()=>{$("modal").close();say("Choose a world, start a quest, read the lesson and answer the checks. Earn XP for new completions.");}),btn("How saves work",()=>{$("modal").close();say("Progress stays in this browser. Use Journal & saves to export a backup.");}),btn("How chapters work",()=>{$("modal").close();say("Chapter path unlocks quests in order; free explore lets you choose any quest.");}));};
home();
