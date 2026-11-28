window.EnglishWorld=window.EnglishWorld||{};
(function(){
 const T=window.THREE,EW=window.EnglishWorld;
 const defs=[
  {id:"maya",name:"Maya",role:"Explorer Guide",initial:{x:8,z:20},color:0xe6a67b,shirt:0xffc75a,letter:"M",
   lines:["Olá, explorador! / Hello, explorer!","Saudações são as primeiras palavras da aventura.","Welcome! Comece pelo meu treino de FIRST WORDS."]},
  {id:"leo",name:"Leo",role:"Word Ranger",initial:{x:-27,z:13},color:0xc98b62,shirt:0x56b2a7,letter:"L",
   lines:["Hi! I’m Leo.","Veja as cores e os animais pelo caminho.","Eu tenho uma missão para você na praça."]},
  {id:"ana",name:"Ana",role:"Island Keeper",initial:{x:-8,z:25},color:0x9a653f,shirt:0xd8899e,letter:"A",
   lines:["Bom dia! / Good morning!","Esta ponte leva ao treinamento de inglês.","Complete FIRST WORDS para receber sua recompensa."]}
 ];
 EW.npcs=[];
 EW.createNPCs=function(scene){
  defs.forEach((d,i)=>{
   const g=new T.Group();
   const body=new T.Mesh(new T.CapsuleGeometry(.52,1.1,4,8),new T.MeshStandardMaterial({color:d.shirt,roughness:.85}));
   body.position.y=2.05;body.castShadow=true;g.add(body);
   const head=new T.Mesh(new T.SphereGeometry(.48,10,7),new T.MeshStandardMaterial({color:d.color,roughness:.8}));head.position.y=3.35;head.castShadow=true;g.add(head);
   const hair=new T.Mesh(new T.SphereGeometry(.51,10,6,0,Math.PI*2,0,Math.PI*.48),new T.MeshStandardMaterial({color:i===2?0x4b352c:0x263d45}));hair.position.y=3.56;hair.scale.y=.7;g.add(hair);
   g.position.set(d.initial.x,1.35,d.initial.z);g.rotation.y=i*1.7;g.userData.baseY=g.position.y;scene.add(g);
   EW.world.colliders.push({x:d.initial.x,z:d.initial.z,r:1.2});
   EW.npcs.push({...d,group:g,chatIndex:0});
  });
  return EW.npcs;
 };
 EW.updateNPCs=function(time){
  EW.npcs.forEach((n,i)=>{n.group.rotation.y+=Math.sin(time*.001+i)*.002;n.group.position.y=n.group.userData.baseY+Math.sin(time*.002+i)*.05});
 };
})();
