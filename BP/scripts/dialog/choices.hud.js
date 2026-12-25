import { system } from "@minecraft/server";
import { LINE_COUNT, MAX_BUTTONS, render } from "./hud.js";

const POLL_TICKS = 2;
const REFRESH_TICKS = 20; // actionbar hilang sendiri jika tidak dikirim ulang

const format = ({ label }, isSelected) => (isSelected ? `§c❤ §e${label}` : `§f   ${label}`);

/** Mode gerak: slot hotbar = pilih, jongkok = konfirmasi. */
export async function askHud(player, dialog, lines, options, isActive) {
  const buttons = options.slice(0, MAX_BUTTONS);
  const text = Array.from({ length: LINE_COUNT }, (_, i) => lines[i] ?? "");
  let selected = 0;
  let lastSlot = player.selectedSlotIndex;
  let wasSneaking = player.isSneaking;
  let drawnAt = -Infinity;
  let dirty = true;

  while (isActive()) {
    if (dirty || system.currentTick - drawnAt >= REFRESH_TICKS) {
      render(player, dialog, text, buttons.map((button, i) => format(button, i === selected)));
      drawnAt = system.currentTick;
      dirty = false;
    }

    await system.waitTicks(POLL_TICKS);
    if (!isActive()) return;

    const slot = player.selectedSlotIndex;
    if (slot !== lastSlot) {
      lastSlot = slot;
      if (slot < buttons.length) {
        selected = slot;
        dirty = true;
        player.playSound("random.click");
      }
    }

    const sneaking = player.isSneaking;
    if (sneaking && !wasSneaking) return buttons[selected];
    wasSneaking = sneaking;
  }
}
