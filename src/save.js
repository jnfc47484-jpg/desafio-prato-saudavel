window.EnglishWorld=window.EnglishWorld||{};
(function(){
 const key="english-world-progress-v1";
 window.EnglishWorld.save={
  load(){try{return JSON.parse(localStorage.getItem(key))||null}catch(e){return null}},
  write(data){try{localStorage.setItem(key,JSON.stringify(data));return true}catch(e){return false}},
  clear(){localStorage.removeItem(key)}
 };
})();
