import { system } from "@minecraft/server";
import { LINE_COUNT } from "./hud.js";
import { parseText } from "./parser.js";

const EFFECT_PAUSE = 8; // beri waktu animasi terlihat sebelum teks lanjut

/**
 * Animasikan teks ke HUD.
 * @returns {Promise<boolean>} false jika dibatalkan
 */
export async function typeLines(player, hud, sources, voice, isActive) {
  hud.lines = [];

  for (let line = 0; line < LINE_COUNT; line++) {
    for (const step of parseText(sources[line] ?? "", voice)) {
      await system.waitTicks(Math.max(1, step.wait));
      if (!isActive()) return false;

      if (step.effect) {
        hud.play(step.effect);
        await system.waitTicks(EFFECT_PAUSE);
        continue;
      }

      hud.append(line, step.text);
      if (step.sound) player.playSound(step.sound);
    }
  }

  return isActive();
}
