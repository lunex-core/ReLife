// Phase 7: rewards are derived from existing quest progress.
(function(){
 const badges=[
  {id:"first",icon:"🌱",name:"First steps",desc:"Complete one quest",test:s=>Object.values(s.completed).filter(Boolean).length>=1},
  {id:"level",icon:"⭐",name:"Rising star",desc:"Reach 100 XP",test:s=>s.xp>=100},
  {id:"explorer",icon:"🧭",name:"World explorer",desc:"Complete a quest in every world",test:s=>worlds.every(w=>w.quests.some((q,i)=>s.completed[w.id+"-"+i]))},
  {id:"master",icon:"🏆",name:"Realm scholar",desc:"Complete all 15 quests",test:s=>worlds.every(w=>w.quests.every((q,i)=>s.completed[w.id+"-"+i]))}
 ];
 function show(){
  const body=modal("Inventory & achievements");
  const count=badges.filter(b=>b.test(state)).length;
  body.append(el("p",count+" / "+badges.length+" achievements unlocked"));
  const grid=el("div",undefined,"reward-grid");
  badges.forEach(b=>{
   const card=el("div",undefined,"reward-card");
   card.append(el("strong",b.icon+" "+b.name),el("p",b.desc),el("small",b.test(state)?"Unlocked":"Locked"));
   grid.append(card);
  });body.append(grid,el("h3","Quest collection"));
  if(!state.inventory.length) body.append(el("p","Complete quests to collect rewards."));
  else {const list=el("ul");state.inventory.forEach(item=>list.append(el("li",item)));body.append(list);}
  body.append(el("p","Achievements are calculated from your saved quest progress. Quest rewards are earned once per quest."));
 }
 document.getElementById("rewards").onclick=show;
})();
