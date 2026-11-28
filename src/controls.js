window.EnglishWorld=window.EnglishWorld||{};
(function(){
 const EW=window.EnglishWorld;
 const keys={};
 const controls={move:{x:0,z:0},run:false,jumpRequested:false,enabled:true};
 EW.controls=controls;
 addEventListener("keydown",e=>{keys[e.code]=true;if(e.code==="Space"){e.preventDefault();controls.jumpRequested=true}if(e.code==="KeyE")EW.tryInteract?.();if(e.code==="Escape")EW.togglePause?.();});
 addEventListener("keyup",e=>{keys[e.code]=false});
 const joystick=document.getElementById("joystick"),knob=document.getElementById("joystick-knob");
 let joyPointer=null;
 function joyMove(e){
  if(joyPointer!==e.pointerId)return;const r=joystick.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2);
  const len=Math.hypot(dx,dy),max=32,scale=len>max?max/len:1,x=dx*scale,y=dy*scale;knob.style.transform=`translate(${x}px,${y}px)`;controls.move.x=x/max;controls.move.z=y/max;
 }
 joystick.addEventListener("pointerdown",e=>{joyPointer=e.pointerId;joystick.setPointerCapture(e.pointerId);joyMove(e)});
 joystick.addEventListener("pointermove",joyMove);joystick.addEventListener("pointerup",()=>{joyPointer=null;knob.style.transform="";controls.move.x=controls.move.z=0});
 document.getElementById("jump-button").addEventListener("pointerdown",()=>controls.jumpRequested=true);
 document.getElementById("interact-button").addEventListener("click",()=>EW.tryInteract?.());
 EW.updateControls=function(){
  const keyboardX=(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0);
  const keyboardZ=(keys.KeyS||keys.ArrowDown?1:0)-(keys.KeyW||keys.ArrowUp?1:0);
  if(keyboardX||keyboardZ){controls.move.x=keyboardX;controls.move.z=keyboardZ}else if(!joyPointer){controls.move.x=0;controls.move.z=0}
  controls.run=keys.ShiftLeft||keys.ShiftRight;
 };
})();
