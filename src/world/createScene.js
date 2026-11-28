window.EnglishWorld = window.EnglishWorld || {};
window.EnglishWorld.createScene = function createScene() {
  const T = window.THREE;
  const scene = new T.Scene();
  scene.background = new T.Color(0x75cfee);
  scene.fog = new T.Fog(0x75cfee, 115, 230);
  const camera = new T.PerspectiveCamera(48, innerWidth / innerHeight, .1, 300);
  camera.position.set(8, 24, 48);
  return { scene, camera, cameraTarget: new T.Vector3(8, 2, 30) };
};
