(()=>{const T=window.THREE,EW=window.EnglishWorld;
 if(!T)throw new Error("Three.js não carregado.");
 const container=document.getElementById("world-canvas");
 const {scene,camera}=EW.createScene();EW.scene=scene;EW.camera=camera;
 EW.createLighting(scene);EW.world=EW.createGround(scene);EW.createNPCs(scene);
 const renderer=new T.WebGLRenderer({antialias:true,powerPreference:"high-performance"});
 renderer.setPixelRatio(Math.min(devicePixelRatio,innerWidth<760?1.35:1.8));renderer.setSize(innerWidth,innerHeight);
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.outputColorSpace=T.SRGBColorSpace;
 container.appendChild(renderer.domElement);EW.renderer=renderer;
 const player=EW.createPlayer(scene);EW.paused=false;
 let cameraAngle=.75,dragPointer=null,lastPointerX=0;
 renderer.domElement.style.touchAction="none";
 renderer.domElement.addEventListener("pointerdown",e=>{if(e.pointerType==="mouse"&&e.button!==0)return;dragPointer=e.pointerId;lastPointerX=e.clientX;renderer.domElement.setPointerCapture(e.pointerId)});
 renderer.domElement.addEventListener("pointermove",e=>{if(dragPointer!==e.pointerId)return;cameraAngle-= (e.clientX-lastPointerX)*.006;lastPointerX=e.clientX});
 renderer.domElement.addEventListener("pointerup",()=>dragPointer=null);
 EW.togglePause=()=>EW.ui.togglePause();
 let nearest=null;
 EW.tryInteract=function(){if(EW.paused)return;if(nearest)EW.ui.showDialog(nearest);else EW.ui.toast("Aproxime-se de um personagem")};
 function updateNearest(){nearest=null;let best=4.2;for(const npc of EW.npcs){const d=npc.group.position.distanceTo(player.group.position);if(d<best){best=d;nearest=npc}}document.getElementById("interaction-hint").classList.toggle("hidden",!nearest)}
 let last=performance.now(),saveClock=0;
 function animate(now){
  requestAnimationFrame(animate);const dt=Math.min(.033,(now-last)/1000||.016);last=now;
  EW.updateControls();
  if(!EW.paused){player.update(dt,EW.controls.move,EW.controls.run,EW.world,camera);EW.updateNPCs(now);EW.world.animated.forEach((m,i)=>{if(m.material.opacity!==undefined)m.material.opacity=.72+Math.sin(now*.002+i)*.08})}
  updateNearest();
  const target=player.group.position.clone();target.y+=2.2;
  const distance=innerWidth<760?17:20;
  const desired=new T.Vector3(target.x+Math.sin(cameraAngle)*distance,target.y+10,target.z+Math.cos(cameraAngle)*distance);
  camera.position.lerp(desired,EW.paused?1:1-Math.pow(.001,dt));camera.lookAt(target);
  if(!EW.paused){saveClock+=dt;if(saveClock>3){saveClock=0;EW.progress.position={x:player.group.position.x,z:player.group.position.z};EW.saveProgress()}}
  renderer.render(scene,camera);
 }
 addEventListener("resize",()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});
 setTimeout(()=>EW.ui.toast("Bem-vindo à Starter Island!"),700);
 requestAnimationFrame(animate);
})();
