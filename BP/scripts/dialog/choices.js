import { system } from "@minecraft/server";
import { ActionFormData, FormCancelationReason } from "@minecraft/server-ui";
import { typeLines } from "./typewriter.js";

const TITLE_FLAG = "dd:"; // dikenali RP/ui/server_form.json
const MAX_BUTTONS = 4;
const RETRY_TICKS = 5;
const MAX_BUSY = 120; // ~30 detik menunggu chat/menu ditutup
const MAX_CLOSED = 3; // jalan keluar jika form terus ditutup
const BACK = { label: "Back" };

/** Kotak & teks tetap di HUD; form hanya lapisan transparan berisi pilihan. */
async function ask(player, options, isActive) {
  const buttons = options.slice(0, MAX_BUTTONS);
  const form = new ActionFormData().title(TITLE_FLAG);
  for (const { label } of buttons) form.button(label);

  for (let busy = 0, closed = 0; busy < MAX_BUSY && closed < MAX_CLOSED && isActive(); ) {
    const { canceled, cancelationReason, selection } = await form.show(player);
    if (!isActive()) return;
    if (!canceled) return buttons[selection];

    if (cancelationReason === FormCancelationReason.UserBusy) busy++;
    else closed++;
    await system.waitTicks(RETRY_TICKS);
  }
}

/**
 * Pilih tombol, lalu konfirmasi Ya / Kembali jika tombol punya `confirm`.
 * @returns {Promise<object | undefined>}
 */
export async function chooseButton(player, hud, dialog, isActive) {
  const lines = hud.lines;

  while (isActive()) {
    hud.lines = lines;
    const picked = await ask(player, dialog.buttons, isActive);
    if (!picked?.confirm) return picked;

    const question = typeof picked.confirm === "string" ? picked.confirm : "Are you sure?";
    if (!(await typeLines(player, hud, [question], dialog.voice, isActive))) return;

    const answer = await ask(player, [{ label: "Yes", yes: true }, BACK], isActive);
    if (!answer) return;
    if (answer.yes) return picked;
  }
}
