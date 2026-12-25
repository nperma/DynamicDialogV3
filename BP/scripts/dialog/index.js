import { uiManager } from "@minecraft/server-ui";
import { DEFAULTS } from "../config.js";
import { chooseButton } from "./choices.js";
import { DialogHud } from "./hud.js";
import { setLocked } from "./movement.js";
import { typeLines } from "./typewriter.js";

// Satu dialog aktif per player; dialog baru membatalkan yang lama
const sessions = new Map();
// Dialog terakhir yang diminta tiap player, untuk menghentikan rangkaian lama
const latest = new Map();

/**
 * @param {import("@minecraft/server").Player} player
 * @param {object} options
 * @param {string[]} options.lines maksimal 3 baris
 * @param {{ label: string, confirm?: boolean | string, next?: string, command?: string, run?: Function }[]} [options.buttons] maksimal 4
 * @param {boolean} [options.movable] true = bisa gerak, false = diam. Pilihan selalu diklik.
 *   Default: diam jika ada tombol.
 * @param {string} [options.background]
 * @param {string} [options.avatar]
 * @param {string} [options.voice] "" = tanpa suara
 * @param {string} [options.popup] pesan saat player terkunci mencoba bergerak
 * @returns {Promise<{ button?: object, session: symbol } | undefined>} undefined jika digantikan
 */
export async function showDialog(player, options) {
  const dialog = { ...DEFAULTS, buttons: [], ...options };
  dialog.movable ??= !dialog.buttons.length;

  if (sessions.has(player.id)) uiManager.closeAllForms(player);
  const session = Symbol();
  sessions.set(player.id, session);
  latest.set(player.id, session);
  const isCurrent = () => sessions.get(player.id) === session;
  const isActive = () => player.isValid && isCurrent();

  const hud = new DialogHud(player, dialog, isActive);
  try {
    setLocked(player, !dialog.movable);
    if (!(await typeLines(player, hud, dialog.lines, dialog.voice, isActive))) return;

    if (!dialog.buttons.length) {
      await hud.settle();
      return isActive() ? { session } : undefined;
    }

    const button = await chooseButton(player, hud, dialog, isActive);
    return isActive() ? { button, session } : undefined;
  } finally {
    hud.stop();
    // Sesi yang digantikan tidak boleh mengubah keadaan milik sesi baru
    if (isCurrent()) {
      sessions.delete(player.id);
      if (player.isValid) setLocked(player, false);
    }
  }
}

/** true jika sudah ada dialog yang lebih baru untuk player ini. */
export const isSuperseded = (player, session) => latest.get(player.id) !== session;
