const worlds = [
{id:"everwood",name:"Everwood Village",symbol:"🌿",color:"#d7e9d5",skills:"Cooking, gardening and budgeting",intro:"Explore a woodland village and learn everyday skills.",quest:"The Village Market"},
{id:"lunaria",name:"Lunaria Academy",symbol:"🌙",color:"#e4d5f8",skills:"Study, research and communication",intro:"Enter a magical academy of knowledge.",quest:"The Study Hall"},
{id:"golden",name:"The Golden Era",symbol:"☀️",color:"#f6e2ad",skills:"Business and negotiation",intro:"Visit a thriving Renaissance-inspired merchant city.",quest:"The Merchant's Workshop"},
{id:"horizons",name:"New Horizons",symbol:"🏙️",color:"#cfe4f4",skills:"Coding, careers and independent living",intro:"Discover a modern city full of practical challenges.",quest:"Your First Apartment"},
{id:"aetheria",name:"Aetheria",symbol:"💎",color:"#f4d5e8",skills:"Technology, leadership and systems thinking",intro:"Explore a futuristic world of crystals and technology.",quest:"The Crystal Network"}
];
const $ = id => document.getElementById(id);
const SAVE_KEY = "relife-progress-v1";
let selectedWorld=null, currentWorld=null, travelling=false, progress={};
try {progress=JSON.parse(localStorage.getItem(SAVE_KEY)) || {};} catch {progress={};}
function saveProgress() {
  try {localStorage.setItem(SAVE_KEY,JSON.stringify(progress));}
  catch {alert("Browser storage is unavailable. Progress may not be saved.");}
}
function showWelcome() {
  currentWorld=null;
  $("locationTitle").textContent="The Realm Between";
  $("locationDescription").textContent="A peaceful sanctuary connecting five worlds.";
  $("guideText").textContent="Welcome, traveler! Each portal leads to a different world where you can learn real-life skills. Choose a world and I'll teleport you there.";
  $("worlds").hidden=false; $("worldView").hidden=true;
}
function renderPortals() {
  $("worlds").replaceChildren();
  worlds.forEach(world=>{
    const button=document.createElement("button"); button.className="portal";
    button.style.setProperty("--portal-color",world.color);
    const symbol=document.createElement("span"); symbol.className="portal-symbol"; symbol.textContent=world.symbol;
    const name=document.createElement("span"); name.className="portal-name"; name.textContent=world.name;
    const description=document.createElement("span"); description.className="portal-description"; description.textContent=world.skills;
    button.append(symbol,name,description);
    button.addEventListener("click",()=>{
      selectedWorld=world; $("previewTitle").textContent=world.name;
      $("previewText").textContent=world.intro+" Skills: "+world.skills+".";
      $("preview").showModal();
    });
    $("worlds").appendChild(button);
  });
}
function teleportTo(world) {
  if(travelling)return;
  travelling=true; $("teleport").classList.add("active");
  setTimeout(()=>{
    if(world) {
      currentWorld=world;
      progress[world.id]={...progress[world.id],visited:true}; saveProgress();
      $("locationTitle").textContent=world.name; $("locationDescription").textContent=world.intro;
      $("guideText").textContent="We've arrived at "+world.name+"! You can begin a quest or return to the sanctuary.";
      $("worlds").hidden=true; $("worldView").hidden=false;
      $("worldHeading").textContent=world.quest;
      $("worldIntro").textContent="Your first beginner quest is ready to explore.";
      $("questButton").disabled=false;
    } else {showWelcome();}
    setTimeout(()=>{$("teleport").classList.remove("active");travelling=false;},400);
  },400);
}
$("enterButton").onclick=()=>{$("preview").close();if(selectedWorld)teleportTo(selectedWorld);};
$("cancelButton").onclick=()=>$("preview").close();
$("returnButton").onclick=()=>teleportTo(null);
$("questButton").onclick=()=>{
  if(!currentWorld)return;
  progress[currentWorld.id]={...progress[currentWorld.id],questStarted:true};saveProgress();
  $("worldIntro").textContent="Quest started! Your guide will help you practise "+currentWorld.skills.toLowerCase()+".";
  $("questButton").disabled=true;
};
$("journalButton").onclick=()=>{
  const content=$("journalContent");content.replaceChildren();
  worlds.forEach(world=>{
    const entry=document.createElement("p"),state=progress[world.id];
    const status=state?.questStarted?"Quest started":state?.visited?"Visited":"Not visited";
    entry.textContent=world.name+" — "+status;content.appendChild(entry);
  });
  $("journal").showModal();
};
$("closeJournal").onclick=()=>$("journal").close();
renderPortals();showWelcome();
