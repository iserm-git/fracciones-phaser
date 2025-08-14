import Phaser from "phaser";
import { makeButton } from "../core/ui";

export class MenuScene extends Phaser.Scene {
  constructor() {
    super("Menu");
  }
  create() {
    const { width, height } = this.scale;
    this.add
      .text(width / 2, 150, "Fracciones", { fontSize: "64px", color: "#fff" })
      .setOrigin(0.5);
    makeButton(this, width / 2, height / 2, 360, 100, "Jugar", () =>
      this.scene.start("Difficulty")
    );
    makeButton(this, width / 2, height / 2 + 140, 360, 100, "Progreso", () => {
      /* futura pantalla */
    });
  }
}
