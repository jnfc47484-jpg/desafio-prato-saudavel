window.EnglishWorld = window.EnglishWorld || {};

window.EnglishWorld.createLighting = function createLighting(scene) {
  const skyLight = new window.THREE.HemisphereLight(0xdff6ff, 0x69875a, 2);
  scene.add(skyLight);

  const sunlight = new window.THREE.DirectionalLight(0xffefcf, 3);
  sunlight.position.set(-18, 30, 18);
  sunlight.castShadow = true;
  sunlight.shadow.mapSize.set(1024, 1024);
  sunlight.shadow.camera.left = -28;
  sunlight.shadow.camera.right = 28;
  sunlight.shadow.camera.top = 28;
  sunlight.shadow.camera.bottom = -28;
  sunlight.shadow.camera.near = 0.5;
  sunlight.shadow.camera.far = 80;
  sunlight.shadow.normalBias = 0.03;
  sunlight.shadow.radius = 4;
  scene.add(sunlight);
};
