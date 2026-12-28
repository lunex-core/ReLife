// Offline, rule-based guide. No external requests or AI service.
(function(){
 const panel=document.createElement('dialog'); panel.id='guideChat';
 panel.setAttribute('aria-label','Guide conversation');
 panel.innerHTML='<div class="gc-head"><strong id="gcName"></strong><button id="gcClose" type="button">Close</button></div><div id="gcLog" role="log" aria-live="polite"></div><div id="gcChoices"></div><form id="gcForm"><label for="gcInput">Ask a question</label><div class="gc-input"><input id="gcInput" maxlength="300" placeholder="e.g. how do I save?" required><button>Ask</button></div></form><p class="gc-note">Offline guide · preset responses, not AI. Avoid entering personal information.</p>';
 document.body.append(panel);
 const $g=id=>document.getElementById(id), log=$g('gcLog');
 function line(who,msg){const p=document.createElement('p');p.textContent=who+': '+msg;log.append(p);log.scrollTop=log.scrollHeight;}
 function reply(input){const s=input.toLowerCase();
 if(/save|backup|export|import/.test(s)) return 'Open Journal & saves to export a JSON backup. Progress is stored in this browser, not in the cloud.';
 if(/chapter|unlock|locked/.test(s)) return 'Chapter path unlocks each next quest after the previous one. Free explore lets you choose any quest.';
 if(/hint|help|confus|stuck|explain/.test(s)&&active) return 'Review the lesson: '+active.q[1]+' Think about which option applies that idea. You can retry.';
 if(/xp|level|reward/.test(s)) return 'New quest completions earn 30 XP and a collectible. Every 100 XP raises your level. Reviewing does not award extra XP.';
 if(/quest|mission|world|map|location/.test(s)) return world?'Choose a location or quest in this world. You can switch between free explore and chapter path.':'Choose a portal on the Sanctuary map to explore a world.';
 if(/guide|character|avatar|style|theme/.test(s)) return 'Use Character to change your avatar or guide. On the Sanctuary, use the style selector to change the map appearance.';
 if(/daily|expedition/.test(s)) return 'Daily expeditions are optional real-world missions. Open Daily expeditions in the Sanctuary to see them.';
 if(/difficulty|practice|question|check/.test(s)) return 'Read the lesson, then try the two checks. The practice order adapts to your recent results; you can retry.';
 if(/hello|hi\b|hey/.test(s)) return 'Hello, traveler! Choose a topic below or ask about quests, saves or your current lesson.';
 return 'I only know preset ReLife topics. Try asking about quests, saves, chapters, XP, daily expeditions or a lesson hint.';
 }
 function open(){log.replaceChildren();$g('gcName').textContent=(guides[state.guide]?.join(' ')||'Guide')+' · Guide';line('Guide','What would you like to know?');if(active)line('Guide','Current lesson: '+active.q[0]);const choices=$g('gcChoices');choices.replaceChildren();['How do quests work?','How do I save?','Explain chapters','What is XP?','Daily expeditions','Give me a hint'].forEach(q=>{const b=document.createElement('button');b.type='button';b.textContent=q;b.onclick=()=>ask(q);choices.append(b);});panel.showModal();}
 function ask(q){line('You',q);line('Guide',reply(q));}
 $g('gcClose').onclick=()=>panel.close();$g('gcForm').onsubmit=e=>{e.preventDefault();const i=$g('gcInput'),q=i.value.trim();if(q){ask(q);i.value='';}};
 document.getElementById('guideHelp').onclick=open;
})();
