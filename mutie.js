import { Group } from 'three';
import PartsLibrary from './parts.js';

class Mutie {
  constructor({ bodyId = 'body_cube', pawIds = [] } = {}) {
    this.bodyId = bodyId;
    this.pawIds = pawIds.length ? pawIds : ['paw_cube', 'paw_cube'];

    this.group = new Group();
    this.bodyInstance = null;
    this.attachedPaws = new Map();

    this.bodyDirty = true;
    this.pawsDirty = true;
  }

  setBody(id) {
    if (!id || id === this.bodyId) return;
    this.bodyId = id;
    this.bodyDirty = true;
  }

  setPaws(ids = []) {
    this.pawIds = ids.length ? ids : ['paw_cube', 'paw_cube'];
    this.pawsDirty = true;
  }

  async build(scene) {
    if (this.bodyDirty) {
      await this.#loadBody();
      this.bodyDirty = false;
      // Slots have changed, so paws must be reattached.
      this.pawsDirty = true;
    }

    if (this.pawsDirty) {
      await this.#attachPaws();
      this.pawsDirty = false;
    }

    if (scene && !scene.children.includes(this.group)) {
      scene.add(this.group);
    }

    return this.group;
  }

  async #loadBody() {
    if (this.bodyInstance?.root) {
      this.group.remove(this.bodyInstance.root);
    }

    this.bodyInstance = await PartsLibrary.loadBody(this.bodyId);
    this.group.add(this.bodyInstance.root);
  }

  async #attachPaws() {
    if (!this.bodyInstance?.root) return;
    const pawSlots = this.bodyInstance.pawSlots ?? [];

    const pawPromises = pawSlots.map(async (slot, index) => {
      const previous = this.attachedPaws.get(slot.uuid);
      if (previous) {
        slot.remove(previous);
        this.attachedPaws.delete(slot.uuid);
      }

      const pawId = this.pawIds[index] || this.pawIds[0] || 'paw_cube';
      try {
        const paw = await PartsLibrary.loadPaw(pawId);
        paw.root.position.set(0, 0, 0);
        paw.root.rotation.set(0, 0, 0);
        slot.add(paw.root);
        this.attachedPaws.set(slot.uuid, paw.root);
      } catch (error) {
        console.warn(`Failed to load paw ${pawId}`, error);
      }
    });

    await Promise.all(pawPromises);
  }
}

export default Mutie;
