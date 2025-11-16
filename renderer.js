class RendererController {
  constructor({ renderer, scene, camera }) {
    this.renderer = renderer;
    this.scene = scene;
    this.camera = camera;
    this.updateCallback = null;
    this.isRunning = false;

    this.#loop = this.#loop.bind(this);
  }

  setUpdate(fn) {
    this.updateCallback = fn;
  }

  start() {
    if (this.isRunning) return;
    this.isRunning = true;
    this.#loop();
  }

  stop() {
    this.isRunning = false;
  }

  render() {
    this.renderer.render(this.scene, this.camera);
  }

  #loop() {
    if (!this.isRunning) return;

    if (typeof this.updateCallback === 'function') {
      this.updateCallback();
    }

    this.render();
    requestAnimationFrame(this.#loop);
  }
}

const createRendererHelper = (options) => new RendererController(options);

export default createRendererHelper;
