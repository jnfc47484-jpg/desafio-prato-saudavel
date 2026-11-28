window.EnglishWorld=window.EnglishWorld||{};
(function(){
 const EW=window.EnglishWorld;
 const ui={};
 EW.ui=ui;
 function closePanels(){["missions-panel","inventory-panel","settings-panel"].forEach(id=>document.getElementById(id).classList.add("hidden"))}
 ui.togglePanel=function(id){const el=document.getElementById(id),open=!el.classList.contains("hidden");closePanels();if(!open)el.classList.remove("hidden")}
 ui.toast=function(text){const el=document.getElementById("toast");el.textContent=text;el.classList.add("show");clearTimeout(ui.toastTimer);ui.toastTimer=setTimeout(()=>el.classList.remove("show"),2200)}
 ui.refreshInventory=function(){
  const grid=document.getElementById("inventory-grid");grid.innerHTML="";
  const icons={"Starter Cap":"🧢","Golden Word Badge":"🏅","Book of Words":"📘"};
  const items=EW.progress.inventory||[];
  for(let i=0;i<9;i++){const item=items[i];const el=document.createElement("div");el.className="inventory-item"+(item?"":" empty");
   el.innerHTML=item?`<span class="item-icon">${icons[item]||"🎁"}</span><strong>${item}</strong><small>${item==="Golden Word Badge"?"Recompensa de FIRST WORDS":"Item inicial"}</small>`:`<span class="item-icon">·</span><small>Vazio</small>`;
   grid.appendChild(el)}
 };
 ui.refreshMissions=function(){
  const list=document.getElementById("mission-list"),done=!!EW.progress.completed["first-words"];
  list.innerHTML=`<div class="mission-card ${done?"done":""}"><h3>${done?"✓ ":""}FIRST WORDS</h3><p>Saudações, cores, animais, objetos e números.</p><button id="mission-start">${done?"Revisar missão":"Começar missão"}</button></div>`;
  document.getElementById("mission-start").onclick=()=>{closePanels();EW.startMission()};
 };
 ui.showDialog=function(npc){
  const panel=document.getElementById("dialog-panel");panel.classList.remove("hidden");
  document.getElementById("dialog-portrait").textContent=npc.letter;document.getElementById("dialog-name").textContent=npc.name;document.getElementById("dialog-role").textContent=npc.role;
  const line=npc.lines[npc.chatIndex%npc.lines.length];npc.chatIndex++;document.getElementById("dialog-text").textContent=line;
  const opts=document.getElementById("dialog-options");opts.innerHTML="";
  [["Oi / Hello","Oi! (Hello!)"],["Sobre a missão","FIRST WORDS tem 8 desafios básicos."],["Fechar","close"]].forEach(([label,reply])=>{
   const b=document.createElement("button");b.textContent=label;b.onclick=()=>{if(reply==="close")ui.hideDialog();else{document.getElementById("dialog-text").textContent=reply;if(label==="Sobre a missão"){EW.startMission();ui.hideDialog()}}};opts.appendChild(b);
  });
 };
 ui.hideDialog=()=>document.getElementById("dialog-panel").classList.add("hidden");
 ui.showQuiz=()=>document.getElementById("quiz-panel").classList.remove("hidden");
 ui.hideQuiz=()=>document.getElementById("quiz-panel").classList.add("hidden");
 ui.renderQuestion=function(){
  const q=EW.missionData.questions[EW.quiz.index];document.getElementById("quiz-category").textContent=q.cat;
  document.getElementById("quiz-progress").textContent=`${EW.quiz.index+1} / ${EW.missionData.questions.length}`;
  document.getElementById("quiz-question").textContent=q.q;document.getElementById("quiz-feedback").textContent="";
  const box=document.getElementById("quiz-options");box.innerHTML="";
  q.options.forEach(option=>{const b=document.createElement("button");b.textContent=option;b.onclick=()=>EW.answerQuestion(option);box.appendChild(b)});
 };
 ui.renderAnswer=function(correct,tip){
  document.getElementById("quiz-feedback").textContent=(correct?"✓ ":"× ")+" "+tip;
  const q=EW.missionData.questions[EW.quiz.index];document.querySelectorAll("#quiz-options button").forEach(b=>{if(b.textContent===q.answer)b.classList.add("correct");else if(!correct&&b.classList.contains("wrong")){}});
 };
 ui.togglePause=function(force){
  const menu=document.getElementById("pause-menu");const open=force===undefined?menu.classList.contains("hidden"):force;menu.classList.toggle("hidden",!open);EW.paused=open;
 };
 document.getElementById("missions-button").onclick=()=>ui.togglePanel("missions-panel");
 document.getElementById("inventory-button").onclick=()=>ui.togglePanel("inventory-panel");
 document.getElementById("settings-button").onclick=()=>ui.togglePanel("settings-panel");
 document.querySelectorAll(".close-button").forEach(b=>b.onclick=()=>document.getElementById(b.dataset.close).classList.add("hidden"));
 document.getElementById("pause-button").onclick=()=>ui.togglePause(true);
 document.getElementById("resume-button").onclick=()=>ui.togglePause(false);
 document.getElementById("pause-missions").onclick=()=>{ui.togglePause(false);ui.togglePanel("missions-panel")};
 document.getElementById("reset-button").onclick=()=>{if(confirm("Resetar todo o progresso da ilha?"))EW.resetProgress()};
 document.getElementById("sound-toggle").onchange=e=>EW.soundEnabled=e.target.checked;
 document.getElementById("quality-toggle").onchange=e=>{EW.renderer.setPixelRatio(e.target.checked?Math.min(devicePixelRatio,2):1)};
 ui.refreshInventory();ui.refreshMissions();
})();
