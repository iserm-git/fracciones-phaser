import Phaser from "phaser";
import type { Fraccion } from "./types";

export function makeButton(
  scene: Phaser.Scene,
  x: number,
  y: number,
  w: number,
  h: number,
  label: string,
  onClick: () => void
) {
  const rect = scene.add
    .rectangle(x, y, w, h, 0x1f2937)
    .setStrokeStyle(2, 0x93c5fd)
    .setInteractive({ useHandCursor: true });
  const text = scene.add
    .text(x, y, label, {
      fontFamily: "system-ui, Arial",
      fontSize: "36px",
      color: "#e5e7eb",
    })
    .setOrigin(0.5);
  rect.on("pointerup", onClick);
  return {
    rect,
    text,
    destroy: () => {
      rect.destroy();
      text.destroy();
    },
  };
}

export const f2str = (f: Fraccion) => `${f.num}/${f.den}`;
