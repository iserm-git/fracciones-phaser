import Phaser from "phaser";
import { Dificultad } from "../core/types";
import { saveResultado } from "../core/store";
import { makeButton } from "../core/ui";

export class SummaryScene extends Phaser.Scene {
  constructor() {
    super("Summary");
  }
  async init(data: {
    aciertos: number;
    errores: number;
    dif: Dificultad;
    duracionSeg: number;
  }) {
    const r = {
      aciertos: data.aciertos,
      errores: data.errores,
      dif: data.dif,
      duracionSeg: data.duracionSeg,
      fechaISO: new Date().toISOString(),
    };
    await saveResultado(r);
  }
  create(data: {
    aciertos: number;
    errores: number;
    dif: Dificultad;
    duracionSeg: number;
  }) {
    const { width, height } = this.scale;
    this.add
      .text(width / 2, 220, "Resumen de ronda", {
        fontSize: "48px",
        color: "#fff",
      })
      .setOrigin(0.5);
    this.add
      .text(
        width / 2,
        360,
        `✓ Aciertos: ${data.aciertos}\n✗ Errores: ${data.errores}\nDuración: ${data.duracionSeg}s`,
        { fontSize: "36px", color: "#e5e7eb", align: "center" }
      )
      .setOrigin(0.5);
    makeButton(this, width / 2, height - 260, 360, 90, "Continuar", () =>
      this.scene.start("Menu")
    );
  }
}
