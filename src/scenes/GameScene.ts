import Phaser from "phaser";
import type { Dificultad, Ejercicio, Opcion } from "../core/types";
import { generar, opciones } from "../core/generator";
import { makeButton, f2str } from "../core/ui";

const RONDA_SEG = 60;

export class GameScene extends Phaser.Scene {
  private dif!: Dificultad;
  private aciertos = 0;
  private errores = 0;
  private restante = RONDA_SEG;
  private timerEvt?: Phaser.Time.TimerEvent;

  private txtTiempo!: Phaser.GameObjects.Text;
  private txtScore!: Phaser.GameObjects.Text;
  private txtEj!: Phaser.GameObjects.Text;
  private botones: { destroy: () => void }[] = [];

  constructor() {
    super("Game");
  }

  init(data: { dif: Dificultad }) {
    this.dif = data.dif;
  }

  create() {
    const { width } = this.scale;
    this.aciertos = 0;
    this.errores = 0;
    this.restante = RONDA_SEG;

    this.add
      .text(width / 2, 100, `Dificultad: ${this.dif}`, {
        fontSize: "32px",
        color: "#a5b4fc",
      })
      .setOrigin(0.5);
    this.txtTiempo = this.add
      .text(width - 40, 40, `${this.restante}`, {
        fontSize: "32px",
        color: "#fff",
      })
      .setOrigin(1, 0.5);
    this.txtScore = this.add
      .text(40, 40, `✓ ${this.aciertos}  ✗ ${this.errores}`, {
        fontSize: "32px",
        color: "#fff",
      })
      .setOrigin(0, 0.5);
    this.txtEj = this.add
      .text(width / 2, 300, "", { fontSize: "64px", color: "#fff" })
      .setOrigin(0.5);

    this.siguiente();

    this.timerEvt = this.time.addEvent({
      delay: 1000,
      loop: true,
      callback: () => {
        this.restante--;
        this.txtTiempo.setText(`${this.restante}`);
        if (this.restante <= 0) {
          this.timerEvt?.remove();
          this.finRonda();
        }
      },
    });
  }

  private siguiente() {
    // Generar ejercicio y opciones
    const ej = generar(this.dif);
    const ops = opciones(ej);
    this.renderEjercicio(ej, ops);
  }

  private renderEjercicio(ej: Ejercicio, ops: Opcion[]) {
    const { width } = this.scale;
    // limpiar botones anteriores
    this.botones.forEach((b) => b.destroy());
    this.botones = [];

    this.txtEj.setText(
      `${f2str(ej.a)}  ${ej.op === "Suma" ? "+" : "−"}  ${f2str(ej.b)}`
    );

    const y0 = 560,
      gap = 140,
      w = 480,
      h = 100;
    ops.forEach((o, i) => {
      const b = makeButton(
        this,
        width / 2,
        y0 + i * gap,
        w,
        h,
        f2str(o),
        () => {
          const ok = o.num === ej.respuesta.num && o.den === ej.respuesta.den;
          if (ok) {
            this.aciertos++;
            this.cameras.main.flash(100, 50, 200, 50);
          } else {
            this.errores++;
            this.cameras.main.shake(80, 0.004);
          }
          this.txtScore.setText(`✓ ${this.aciertos}  ✗ ${this.errores}`);
          this.siguiente();
        }
      );
      this.botones.push(b);
    });
  }

  private finRonda() {
    this.scene.start("Summary", {
      aciertos: this.aciertos,
      errores: this.errores,
      dif: this.dif,
      duracionSeg: RONDA_SEG,
    });
  }
}
