// Phase 4: illustrated map and selectable visual themes.
(() => {
 const themes=[
  ["storybook","Storybook atlas","Soft watercolor-inspired colors and illustrated landscapes"],
  ["pixel","Pixel adventure","Crisp blocky shapes and game-like borders"],
  ["parchment","Parchment journal","Warm paper, ink and vintage map details"],
  ["starlight","Starlight realm","Night skies and luminous portals"]
 ];
 const key="relife-map-theme-v4";
 let theme="storybook";try{const t=localStorage.getItem(key);if(themes.some(x=>x[0]===t))theme=t;}catch(e){}
 function apply(){document.documentElement.dataset.realmTheme=theme;}
 apply();
 const originalHome=home, originalWorld=showWorld;
 const positions=[[17,30],[49,19],[81,31],[25,76],[75,76]];
 function landscape(){
  const wrap=el("section",undefined,"realm-atlas");
  wrap.setAttribute("aria-label","Interactive realm map");
  // Original vector landscape, not copied from the reference images.
  const art=document.createElementNS("http://www.w3.org/2000/svg","svg");
  art.setAttribute("viewBox","0 0 800 420");art.setAttribute("preserveAspectRatio","none");art.setAttribute("aria-hidden","true");
  art.innerHTML=`<defs><linearGradient id="land" x2="0" y2="1"><stop stop-color="#dce9db"/><stop offset="1" stop-color="#a9cbb6"/></linearGradient><pattern id="dots" width="26" height="26" patternUnits="userSpaceOnUse"><circle cx="4" cy="4" r="1.5" fill="#fff" opacity=".45"/></pattern><g id="tree"><path d="M0 15 L-10 0 L-5 0 L-12 -10 L0 -25 L12 -10 L5 -10 L10 0 L5 0 Z" fill="#679a80"/><path d="M0 12v9" stroke="#765f50" stroke-width="3"/></g><g id="house"><path d="M-18 0h36v23h-36z" fill="#f5e4c6" stroke="#8b766c" stroke-width="2"/><path d="M-24 0L0 -21 24 0Z" fill="#a87b98" stroke="#8b766c" stroke-width="2"/><path d="M-4 23V8h8v15" fill="#8b766c"/></g></defs>
  <rect width="800" height="420" fill="url(#land)"/><rect width="800" height="420" fill="url(#dots)"/>
  <path d="M0 160 Q140 110 270 175 T520 190 T800 140 V0 H0Z" fill="#b9d6bc"/>
  <path d="M0 300 Q170 260 290 330 T550 320 T800 275 V420 H0Z" fill="#96bea8"/>
  <path d="M390 0 Q330 75 400 145 T390 260 T420 420" fill="none" stroke="#a3cbd5" stroke-width="36" opacity=".9"/>
  <g fill="none" stroke="#f5e3bd" stroke-width="12" stroke-linecap="round" stroke-dasharray="3 14">
  <path d="M400 210 Q250 180 136 126 M400 210 Q390 130 392 80 M400 210 Q570 155 648 130 M400 210 Q300 290 200 320 M400 210 Q530 280 600 320"/></g>
  <g opacity=".8"><use href="#tree" x="45" y="205"/><use href="#tree" x="75" y="225"/><use href="#tree" x="52" y="245"/><use href="#tree" x="280" y="55"/><use href="#tree" x="305" y="73"/><use href="#tree" x="720" y="200"/><use href="#tree" x="750" y="225"/><use href="#tree" x="700" y="235"/><use href="#tree" x="320" y="365"/><use href="#tree" x="350" y="390"/><use href="#tree" x="480" y="55"/><use href="#tree" x="510" y="70"/></g>
  <g><use href="#house" x="80" y="85"/><use href="#house" x="700" y="85"/><use href="#house" x="115" y="355"/><use href="#house" x="685" y="360"/></g>
  <g transform="translate(400 210)"><circle r="31" fill="#f4e7ff" stroke="#a48bc3" stroke-width="5"/><path d="M0 -19L5 -5 19 0 5 5 0 19 -5 5 -19 0 -5 -5Z" fill="#aa8fc6"/></g>`;
  wrap.append(art);
  const center=el("span","✧ Sanctuary","map-center");wrap.append(center);
  worlds.forEach((w,i)=>{
   const b=btn(w.symbol+" "+w.name,()=>enter(w));b.className="map-portal";
   b.style.left=positions[i][0]+"%";b.style.top=positions[i][1]+"%";
   b.style.setProperty("--portal",w.color);
   b.append(el("small",w.quests.filter((q,j)=>state.completed[w.id+"-"+j]).length+"/3 quests"));
   wrap.append(b);
  });
  return wrap;
 }
 function themeControls(){
  const box=el("div",undefined,"realm-settings");
  const label=el("label","Map style ");const select=el("select");select.setAttribute("aria-label","Map style");
  themes.forEach(([id,name])=>{const opt=el("option",name);opt.value=id;select.append(opt);});
  select.value=theme;select.onchange=()=>{theme=select.value;apply();try{localStorage.setItem(key,theme);}catch(e){toast("Style could not be saved.");}};
  label.append(select);box.append(label);return box;
 }
 home=function(){originalHome();const v=$("view");v.prepend(themeControls(),landscape());};
 showWorld=function(){
  originalWorld();
  const section=el("section",undefined,"location-map");
  section.append(el("h3","Explore locations"),el("p","Choose a location to begin its quest."));
  const grid=el("div",undefined,"location-nodes");
  world.quests.forEach((q,i)=>{
   const done=!!state.completed[world.id+"-"+i];
   const locked=mode==="chapter"&&i>0&&!state.completed[world.id+"-"+(i-1)];
   const b=btn((done?"✓ ":"")+world.symbol+" "+q[0],()=>start(i));b.disabled=locked;
   b.append(el("small",locked?"Chapter locked":done?"Completed":"Available"));grid.append(b);
  });section.append(grid);$("view").prepend(section);
 };
 // Chapter/free controls are still available below the map.
 home();
})();
