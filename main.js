import {
  AmbientLight,
  Color,
  DirectionalLight,
  GridHelper,
  PerspectiveCamera,
  Scene,
  WebGLRenderer,
} from 'three';
import Mutie from './mutie.js';
import createRendererHelper from './renderer.js';

/**
 * Bootstraps the base Three.js scene so we can drop a Mutie in the world.
 */
async function init() {
  const scene = new Scene();
  scene.background = new Color(0x1b1e2b);

  const camera = new PerspectiveCamera(
    60,
    window.innerWidth / window.innerHeight,
    0.1,
    100,
  );
  camera.position.set(0, 1.5, 4);

  const renderer = new WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(window.devicePixelRatio);
  renderer.setSize(window.innerWidth, window.innerHeight);
  document.body.style.margin = '0';
  document.body.appendChild(renderer.domElement);

  // Simple studio-ish lighting so imported models are visible.
  const ambient = new AmbientLight(0xffffff, 0.4);
  const keyLight = new DirectionalLight(0xffffff, 0.9);
  keyLight.position.set(5, 10, 7);
  scene.add(ambient, keyLight);

  const ground = new GridHelper(10, 10, 0x3f3f46, 0x2b2b33);
  ground.position.y = -0.01;
  scene.add(ground);

  const rendererHelper = createRendererHelper({ renderer, scene, camera });

  const mutie = new Mutie({
    bodyId: 'body_cube',
    pawIds: ['paw_cube', 'paw_cube'],
  });

  try {
    await mutie.build(scene);
  } catch (error) {
    console.error('Failed to build Mutie', error);
  }

  rendererHelper.start();

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    rendererHelper.render();
  });
}

init();

export default init;
