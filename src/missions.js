window.EnglishWorld=window.EnglishWorld||{};
(function(){
 const EW=window.EnglishWorld;
 const questions=[
  {cat:"Saudações",q:"Como se diz “Olá” em inglês?",options:["Hello","Good night","Thanks","Book"],answer:"Hello",tip:"Hello é usado para cumprimentar alguém."},
  {cat:"Cores",q:"Qual é a palavra para azul?",options:["Red","Blue","Green","Yellow"],answer:"Blue",tip:"Blue = azul."},
  {cat:"Animais",q:"Como se diz cachorro?",options:["Cat","Bird","Dog","Fish"],answer:"Dog",tip:"Dog = cachorro."},
  {cat:"Objetos",q:"Qual palavra significa livro?",options:["Table","Book","Pen","Chair"],answer:"Book",tip:"Book = livro."},
  {cat:"Números",q:"Qual palavra representa o número 3?",options:["One","Two","Three","Four"],answer:"Three",tip:"Three = três."},
  {cat:"Saudações",q:"Como se diz “Obrigado”?",options:["Please","Sorry","Hello","Thank you"],answer:"Thank you",tip:"Thank you = obrigado."},
  {cat:"Cores",q:"Qual é a cor vermelha em inglês?",options:["Red","Blue","Pink","Black"],answer:"Red",tip:"Red = vermelho."},
  {cat:"Animais",q:"Como se diz gato?",options:["Cat","Horse","Duck","Cow"],answer:"Cat",tip:"Cat = gato."}
 ];
 EW.missionData={id:"first-words",name:"FIRST WORDS",description:"Aprenda 8 palavras básicas em inglês.",questions,reward:{xp:80,coins:25,item:"Golden Word Badge"}};
 EW.quiz={index:EW.progress.quizIndex||0,locked:false};
 function start(){
  EW.quiz.index=EW.progress.completed["first-words"]?0:(EW.progress.quizIndex||0);
  EW.quiz.locked=false;EW.ui.hideDialog();EW.ui.showQuiz();EW.ui.renderQuestion();
 }
 EW.startMission=start;
 EW.answerQuestion=function(answer){
  if(EW.quiz.locked)return;
  const q=questions[EW.quiz.index];
  if(answer===q.answer){
   EW.quiz.locked=true;EW.ui.renderAnswer(true,q.tip);
   setTimeout(()=>{
    EW.quiz.index++;EW.progress.quizIndex=EW.quiz.index;EW.saveProgress();
    if(EW.quiz.index>=questions.length){
     EW.completeMission("first-words",EW.missionData.reward);EW.ui.hideQuiz();EW.ui.toast("Missão FIRST WORDS concluída!");
    }else{EW.quiz.locked=false;EW.ui.renderQuestion()}
   },850);
  }else{EW.ui.renderAnswer(false,"Ainda não. Tente novamente: "+q.tip)}
 };
})();
