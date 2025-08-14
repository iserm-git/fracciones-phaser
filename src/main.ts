import Phaser from "phaser";
import { BootScene } from "./scenes/BootScene";
import { MenuScene } from "./scenes/MenuScene";
import { DifficultyScene } from "./scenes/DifficultyScene";
import { GameScene } from "./scenes/GameScene";
import { SummaryScene } from "./scenes/SummaryScene";

const config: Phaser.Types.Core.GameConfig = {
  type: Phaser.AUTO,
  parent: "app",
  backgroundColor: "#0f172a",
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
    width: 720, // base virtual
    height: 1280, // base virtual (vertical)
  },
  scene: [BootScene, MenuScene, DifficultyScene, GameScene, SummaryScene],
};

new Phaser.Game(config);
