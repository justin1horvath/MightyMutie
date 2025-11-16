import { Group } from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

const loader = new GLTFLoader();
const gltfCache = new Map();

const assetUrl = (relativePath) => new URL(relativePath, import.meta.url).href;

const bodyRegistry = {
  body_cube: {
    id: 'body_cube',
    name: 'Cube Body',
    path: assetUrl('./assets/bodies/body_cube.glb'),
  },
  body_cone: {
    id: 'body_cone',
    name: 'Cone Body',
    path: assetUrl('./assets/bodies/body_cone.glb'),
  },
};

const pawRegistry = {
  paw_cube: {
    id: 'paw_cube',
    name: 'Cube Paw',
    path: assetUrl('./assets/paws/paw_cube.glb'),
  },
  paw_cone: {
    id: 'paw_cone',
    name: 'Cone Paw',
    path: assetUrl('./assets/paws/paw_cone.glb'),
  },
};

const loadGLTF = async (path) => {
  if (!gltfCache.has(path)) {
    gltfCache.set(
      path,
      new Promise((resolve, reject) => {
        loader.load(path, (gltf) => resolve(gltf.scene), undefined, reject);
      }),
    );
  }
  const scene = await gltfCache.get(path);
  return scene.clone(true);
};

const findPawSlots = (bodyRoot) => {
  const slots = [];
  bodyRoot.traverse((child) => {
    if (!child.name) return;
    if (child.name.toLowerCase().startsWith('paw_slot')) {
      slots.push(child);
    }
  });
  return slots;
};

const loadBody = async (id) => {
  const entry = bodyRegistry[id];
  if (!entry) {
    throw new Error(`Unknown body: ${id}`);
  }

  const root = await loadGLTF(entry.path);
  const pawSlots = findPawSlots(root);

  if (pawSlots.length === 0) {
    // Provide two fake slots in case the model has not been set up yet.
    const fallbackSlotLeft = new Group();
    fallbackSlotLeft.name = 'Paw_Slot_Fallback_Left';
    fallbackSlotLeft.position.set(-0.5, 0, 0.5);
    const fallbackSlotRight = new Group();
    fallbackSlotRight.name = 'Paw_Slot_Fallback_Right';
    fallbackSlotRight.position.set(0.5, 0, 0.5);
    root.add(fallbackSlotLeft, fallbackSlotRight);
    pawSlots.push(fallbackSlotLeft, fallbackSlotRight);
  }

  return {
    ...entry,
    root,
    pawSlots,
  };
};

const loadPaw = async (id) => {
  const entry = pawRegistry[id];
  if (!entry) {
    throw new Error(`Unknown paw: ${id}`);
  }

  const root = await loadGLTF(entry.path);
  root.position.set(0, 0, 0);

  return {
    ...entry,
    root,
  };
};

const PartsLibrary = {
  loadBody,
  loadPaw,
  bodyRegistry,
  pawRegistry,
};

export default PartsLibrary;
