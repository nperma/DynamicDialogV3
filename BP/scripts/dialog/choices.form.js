import { system } from "@minecraft/server";
import { ActionFormData, FormCancelationReason } from "@minecraft/server-ui";
import { MAX_BUTTONS } from "./hud.js";

// Harus sama dengan RP/ui/server_form.json: "dd:" + background (100) + avatar
const TITLE_FLAG = "dd:";
const RETRY_TICKS = 5;
const MAX_BUSY = 120; // ~30 detik menunggu chat/menu ditutup
const MAX_CLOSED = 3; // jalan keluar jika form terus ditutup

/** Mode diam: pilihan diklik langsung di dalam kotak. */
export async function askForm(player, dialog, lines, options, isActive) {
  const buttons = options.slice(0, MAX_BUTTONS);
  const form = new ActionFormData()
    .title(TITLE_FLAG + dialog.background.slice(0, 100).padEnd(100, "\t") + dialog.avatar)
    .body(lines.filter(Boolean).map((line) => `§r• ${line}`).join("\n"));

  for (const { label } of buttons) form.button(label);

  player.onScreenDisplay.setActionBar(" ");

  for (let busy = 0, closed = 0; busy < MAX_BUSY && closed < MAX_CLOSED && isActive(); ) {
    const { canceled, cancelationReason, selection } = await form.show(player);
    if (!isActive()) return;
    if (!canceled) return buttons[selection];

    if (cancelationReason === FormCancelationReason.UserBusy) busy++;
    else closed++;
    await system.waitTicks(RETRY_TICKS);
  }
}
