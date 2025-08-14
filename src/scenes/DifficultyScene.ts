import Phaser from "phaser";
import { Dificultad } from "../core/types";
import { makeButton } from "../core/ui";

export class DifficultyScene extends Phaser.Scene {
  constructor() {
    super("Difficulty");
  }
  create() {
    const { width, height } = this.scale;
    this.add
      .text(width / 2, 180, "Elige dificultad", {
        fontSize: "48px",
        color: "#fff",
      })
      .setOrigin(0.5);
    const go = (dif: Dificultad) => this.scene.start("Game", { dif });
    makeButton(this, width / 2, 420, 360, 90, "BÁSICO", () =>
      go(Dificultad.Basico)
    );
    makeButton(this, width / 2, 560, 360, 90, "INTERMEDIO", () =>
      go(Dificultad.Intermedio)
    );
    makeButton(this, width / 2, 700, 360, 90, "AVANZADO", () =>
      go(Dificultad.Avanzado)
    );
  }
}
