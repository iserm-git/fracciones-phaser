import Phaser from "phaser";

export class BootScene extends Phaser.Scene {
  constructor() {
    super("Boot");
  }
  preload() {
    // Carga de fuentes/imagenes si tienes assets; por ahora mínimo
  }
  create() {
    this.scene.start("Menu");
  }
}
