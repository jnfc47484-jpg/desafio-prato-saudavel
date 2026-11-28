window.EnglishWorld = window.EnglishWorld || {};

window.EnglishWorld.createGround = function createGround(scene) {
  const T = window.THREE;
  const world = { colliders: [], animated: [], npcs: [] };
  const mat = (color, opts={}) => new T.MeshStandardMaterial({ color, roughness: .9, ...opts });

  const ocean = new T.Mesh(new T.CircleGeometry(190, 64), mat(0x36acd1,{roughness:.25,metalness:.08}));
  ocean.rotation.x=-Math.PI/2;ocean.position.y=-.7;ocean.receiveShadow=true;scene.add(ocean);

  const beach = new T.Mesh(new T.CylinderGeometry(68,72,1.2,48),mat(0xeed59a));beach.position.y=.05;beach.receiveShadow=true;scene.add(beach);
  const grass = new T.Mesh(new T.CylinderGeometry(57,62,1.25,48),mat(0x64b95f));grass.position.y=.62;grass.receiveShadow=true;scene.add(grass);

  // Mountains and hills
  [[-38,-30,12],[38,-34,14],[43,28,11],[-42,24,10],[0,-52,13]].forEach(([x,z,r],i)=>{
    const mountain=new T.Mesh(new T.ConeGeometry(r,r*1.45,7),mat(i%2?0x668d72:0x718b68));mountain.position.set(x,r*.48,z);mountain.castShadow=true;scene.add(mountain);
  });

  // River and lake
  const riverMat=mat(0x56bddd,{roughness:.2,metalness:.05});
  const river=new T.Mesh(new T.PlaneGeometry(8,70,1,12),riverMat);river.rotation.x=-Math.PI/2;river.rotation.z=.18;river.position.set(-22,.36,8);river.receiveShadow=true;scene.add(river);world.animated.push(river);
  const lake=new T.Mesh(new T.CylinderGeometry(12,12,.12,32),riverMat);lake.position.set(-22,1.25,-28);lake.receiveShadow=true;scene.add(lake);
  const waterfall=new T.Mesh(new T.PlaneGeometry(7,10),mat(0xb7eff0,{transparent:true,opacity:.82,side:T.DoubleSide}));
  waterfall.position.set(-22,7,-40);waterfall.rotation.x=-.12;scene.add(waterfall);

  // Curving central paths
  [[0,0,4,62,0],[23,5,4,42,.72],[-15,18,4,38,-.55]].forEach(([x,z,w,l,r])=>{
    const path=new T.Mesh(new T.PlaneGeometry(w,l),mat(0xdcbf86));path.rotation.x=-Math.PI/2;path.rotation.z=r;path.position.set(x,1.31,z);path.receiveShadow=true;scene.add(path);
  });

  // Wooden bridges
  [-16,-22,-28].forEach((x,i)=>{
    const bridge=new T.Mesh(new T.BoxGeometry(12,0.45,5),mat(0x986b43));bridge.position.set(x,1.45,i===1?-4:8);bridge.rotation.y=i===1?-.18:.65;bridge.receiveShadow=true;bridge.castShadow=true;scene.add(bridge);
  });

  // Plaza
  const plaza=new T.Mesh(new T.CylinderGeometry(10,10,.18,32),mat(0xf1dfac));plaza.position.set(8,1.33,8);plaza.receiveShadow=true;scene.add(plaza);
  const fountain=new T.Mesh(new T.CylinderGeometry(3.8,4.2,1.4,24),mat(0xcac5aa));fountain.position.set(8,2.05,8);fountain.castShadow=true;fountain.receiveShadow=true;scene.add(fountain);
  const water=new T.Mesh(new T.CylinderGeometry(3.45,3.45,.12,24),riverMat);water.position.set(8,2.78,8);scene.add(water);world.animated.push(water);

  // Houses
  function house(x,z,c,rz=0){
    const g=new T.Group();g.position.set(x,1.35,z);g.rotation.y=rz;
    const body=new T.Mesh(new T.BoxGeometry(7,5,6),mat(c));body.position.y=2.5;body.castShadow=true;g.add(body);
    const roof=new T.Mesh(new T.ConeGeometry(5.8,3.2,4),mat(0xb96945));roof.position.y=6.1;roof.rotation.y=Math.PI/4;roof.castShadow=true;g.add(roof);
    const door=new T.Mesh(new T.BoxGeometry(1.8,2.8,.15),mat(0x654938));door.position.set(0,1.4,3.05);g.add(door);
    const windowMat=mat(0x8fe1ef,{emissive:0x284b50,emissiveIntensity:.15});
    [[-2.2,3.1],[2.2,3.1]].forEach(([wx,wz])=>{const w=new T.Mesh(new T.BoxGeometry(1.1,1.1,.12),windowMat);w.position.set(wx,3.2,3.05);g.add(w)});
    scene.add(g);world.colliders.push({x,z,r:5});
  }
  house(-8,30,0xefd8a4,.1);house(31,26,0xa5d7cf,-.55);house(30,-18,0xe7a6a2,.8);house(-38,-6,0xb9b2dd,-.5);

  // Training pavilion
  const pavilion=new T.Group();pavilion.position.set(-27,1.35,20);
  [[-6,-4],[6,-4],[-6,4],[6,4]].forEach(([x,z])=>{const p=new T.Mesh(new T.CylinderGeometry(.35,.35,5,8),mat(0x855b3d));p.position.set(x,2.5,z);p.castShadow=true;pavilion.add(p)});
  const roof=new T.Mesh(new T.ConeGeometry(9,3.5,8),mat(0x4e8e74));roof.position.y=6.2;roof.castShadow=true;pavilion.add(roof);scene.add(pavilion);world.colliders.push({x:-27,z:20,r:7});

  // Portal
  const portal=new T.Group();portal.position.set(45,1.35,-5);
  const ring=new T.Mesh(new T.TorusGeometry(5,1,8,24),mat(0x7e67ba,{emissive:0x554c96,emissiveIntensity:.25}));ring.position.y=5.5;ring.castShadow=true;portal.add(ring);
  const inner=new T.Mesh(new T.CircleGeometry(4.15,32),mat(0x8bdff2,{transparent:true,opacity:.42,emissive:0x466d91,emissiveIntensity:.3,side:T.DoubleSide}));inner.position.y=5.5;portal.add(inner);
  [[-5,0],[5,0]].forEach(([x,z])=>{const stone=new T.Mesh(new T.BoxGeometry(2,8,2),mat(0xa8aca0));stone.position.set(x,4,z);stone.castShadow=true;portal.add(stone)});
  scene.add(portal);world.colliders.push({x:45,z:-5,r:6});

  // Trees, flowers, rocks and bushes
  const trunkGeo=new T.CylinderGeometry(.32,.48,2.7,7),leafGeo=new T.ConeGeometry(2.1,4.4,7);
  const trunkMat=mat(0x79543a), leafMats=[mat(0x328a4e),mat(0x47a85a),mat(0x63bc63)];
  const treePositions=[[-45,-22],[48,-27],[-48,38],[48,40],[20,38],[-28,-36],[35,43],[-5,-40],[6,43],[-30,36],[43,-43],[-52,8],[52,8],[16,-42],[-18,48]];
  treePositions.forEach(([x,z],i)=>{
    const g=new T.Group();g.position.set(x,1.25,z);g.scale.setScalar(.85+(i%3)*.12);
    const trunk=new T.Mesh(trunkGeo,trunkMat);trunk.position.y=1.35;trunk.castShadow=true;g.add(trunk);
    const leaves=new T.Mesh(leafGeo,leafMats[i%3]);leaves.position.y=4.2;leaves.castShadow=true;g.add(leaves);scene.add(g);world.colliders.push({x,z,r:1.5});
  });
  const palmGeo=new T.ConeGeometry(1.8,3.8,6);
  [[-58,-4],[58,16],[-54,26],[54,-17],[-62,48]].forEach(([x,z],i)=>{
    const g=new T.Group();g.position.set(x,1,z);g.rotation.z=(i%2-.5)*.08;
    const trunk=new T.Mesh(trunkGeo,trunkMat);trunk.position.y=1.8;trunk.castShadow=true;g.add(trunk);
    const crown=new T.Mesh(palmGeo,mat(0x55a85d));crown.position.y=4.7;crown.castShadow=true;crown.scale.z=.55;g.add(crown);scene.add(g);world.colliders.push({x,z,r:1.2});
  });

  const rockGeo=new T.DodecahedronGeometry(1,0),rockMat=mat(0x91a09a);
  [[-35,44],[40,-8],[-17,-48],[35,32],[55,29],[22,-48],[-48,-42],[5,34]].forEach(([x,z],i)=>{
    const r=new T.Mesh(rockGeo,rockMat);r.position.set(x,1.8,z);r.scale.set(1.4+i%2,.9,1.1);r.rotation.set(.2,i,.3);r.castShadow=true;r.receiveShadow=true;scene.add(r);world.colliders.push({x,z,r:1.3});
  });

  const flowerColors=[0xffcf58,0xf48b9a,0xa995db,0xffffff];
  for(let i=0;i<55;i++){
    const a=i*2.399,z=(i%11)*8-40,x=Math.cos(a)*(20+(i%17))*(.55+.12*(i%3));
    const flower=new T.Mesh(new T.SphereGeometry(.25,5,4),mat(flowerColors[i%4]));
    flower.position.set(x,1.65,z);flower.castShadow=true;scene.add(flower);
  }

  // Signpost
  const sign=new T.Group();sign.position.set(8,1.35,20);
  const pole=new T.Mesh(new T.BoxGeometry(.35,3,.35),mat(0x79543a));pole.position.y=1.5;sign.add(pole);
  const board=new T.Mesh(new T.BoxGeometry(4,1.3,.25),mat(0xe0bd7a));board.position.y=3.1;board.rotation.y=.2;sign.add(board);scene.add(sign);

  window.EnglishWorld.world=world;
  return world;
};
