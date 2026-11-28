window.EnglishWorld=window.EnglishWorld||{};
(function(){
 const T=window.THREE;
 const EW=window.EnglishWorld;
 EW.createPlayer=function(scene){
  const g=new T.Group();
  const skin=new T.MeshStandardMaterial({color:0xd69a72,roughness:.8});
  const shirt=new T.MeshStandardMaterial({color:0x45a6a8,roughness:.8});
  const dark=new T.MeshStandardMaterial({color:0x3e4f5d,roughness:.9});
  const shoes=new T.MeshStandardMaterial({color:0xffd264,roughness:.9});
  const body=new T.Mesh(new T.CapsuleGeometry(.62,1.25,4,8),shirt);body.position.y=2.15;body.castShadow=true;g.add(body);
  const head=new T.Mesh(new T.SphereGeometry(.55,12,8),skin);head.position.y=3.55;head.castShadow=true;g.add(head);
  const hair=new T.Mesh(new T.SphereGeometry(.58,12,6,0,Math.PI*2,0,Math.PI*.52),dark);hair.position.y=3.77;hair.scale.y=.65;g.add(hair);
  const armGeo=new T.CapsuleGeometry(.17,.82,3,6),legGeo=new T.CapsuleGeometry(.22,1,3,6);
  const leftArm=new T.Mesh(armGeo,skin),rightArm=new T.Mesh(armGeo,skin),leftLeg=new T.Mesh(legGeo,dark),rightLeg=new T.Mesh(legGeo,dark);
  leftArm.position.set(-.85,2.15,0);rightArm.position.set(.85,2.15,0);leftLeg.position.set(-.32,.75,0);rightLeg.position.set(.32,.75,0);
  [leftArm,rightArm,leftLeg,rightLeg].forEach(m=>m.castShadow=true);g.add(leftArm,rightArm,leftLeg,rightLeg);
  const shadow=new T.Mesh(new T.CircleGeometry(.9,16),new T.MeshBasicMaterial({color:0x2d4c44,transparent:true,opacity:.18,depthWrite:false}));
  shadow.rotation.x=-Math.PI/2;shadow.position.y=.04;g.add(shadow);
  g.position.set(8,1.35,30);scene.add(g);
  const saved=EW.progress.position;if(saved)g.position.set(saved.x,1.35,saved.z);
  const state={group:g,velocityY:0,onGround:true,walkTime:0,leftArm,rightArm,leftLeg,rightLeg};
  EW.player=state;
  state.update=function(dt,move,run,world,camera){
   const mag=Math.hypot(move.x,move.z);
   if(mag>.05){
    const speed=(run?9:5.5)*dt;
    const cameraAngle=Math.atan2(camera.position.x-g.position.x,camera.position.z-g.position.z);
    const forward=new T.Vector3(-Math.sin(cameraAngle),0,-Math.cos(cameraAngle));
    const right=new T.Vector3(Math.cos(cameraAngle),0,-Math.sin(cameraAngle));
    const dir=forward.multiplyScalar(-move.z).add(right.multiplyScalar(move.x)).normalize();
    const next=g.position.clone().add(dir.multiplyScalar(speed));
    let blocked=false;
    for(const c of world.colliders){if(Math.hypot(next.x-c.x,next.z-c.z)<c.r+.55){blocked=true;break}}
    if(!blocked){g.position.x=next.x;g.position.z=next.z}
    const target=Math.atan2(dir.x,dir.z);let delta=((target-g.rotation.y+Math.PI)%(Math.PI*2))-Math.PI;g.rotation.y+=delta*Math.min(1,dt*10);
    state.walkTime+=dt*(run?13:8);
    const swing=Math.sin(state.walkTime)*.55;
    leftLeg.rotation.x=swing;rightLeg.rotation.x=-swing;leftArm.rotation.x=-swing*.7;rightArm.rotation.x=swing*.7;
   }else{leftLeg.rotation.x*=.8;rightLeg.rotation.x*=.8;leftArm.rotation.x*=.8;rightArm.rotation.x*=.8}
   const dist=Math.hypot(g.position.x,g.position.z);
   if(dist>65){g.position.x*=.94;g.position.z*=.94}
   state.velocityY-=16*dt;if(EW.controls.jumpRequested&&state.onGround){state.velocityY=7.5;state.onGround=false;EW.controls.jumpRequested=false}
   g.position.y+=state.velocityY*dt;if(g.position.y<1.35){g.position.y=1.35;state.velocityY=0;state.onGround=true}
  };
  return state;
 };
})();
