window.EnglishWorld=window.EnglishWorld||{};
(function(){
 const EW=window.EnglishWorld;
 const defaults={xp:0,level:1,coins:0,inventory:["Starter Cap"],completed:{},quizIndex:0,position:null};
 const saved=EW.save.load();
 const state=Object.assign({},defaults,saved||{},saved?.completed?{completed:saved.completed}:{});
 EW.progress=state;
 function xpNeeded(){return state.level*100}
 function persist(){EW.save.write(state)}
 function render(){
  document.getElementById("level-value").textContent=state.level;
  document.getElementById("coin-value").textContent=state.coins;
  const need=xpNeeded(),percent=Math.min(100,state.xp/need*100);
  document.getElementById("xp-fill").style.width=percent+"%";
  document.getElementById("xp-text").textContent=`${state.xp} / ${need} XP`;
 }
 EW.addReward=function(xp,coins,item){
  state.xp+=xp;state.coins+=coins;
  while(state.xp>=xpNeeded()){state.xp-=xpNeeded();state.level++}
  if(item&&!state.inventory.includes(item))state.inventory.push(item);
  persist();render();EW.ui?.refreshInventory();EW.ui?.toast(`+${xp} XP  •  +${coins} moedas`);
 };
 EW.completeMission=function(id,reward){
  if(state.completed[id])return false;
  state.completed[id]=true;EW.addReward(reward.xp,reward.coins,reward.item);persist();EW.ui?.refreshMissions();return true;
 };
 EW.resetProgress=function(){Object.assign(state,defaults,{completed:{},inventory:["Starter Cap"]});persist();render();EW.ui?.refreshInventory();EW.ui?.refreshMissions()};
 EW.saveProgress=persist;EW.renderProgress=render;
 render();
})();
