import { system } from "@minecraft/server";
import { scenes } from "../scenes.js";
import { isSuperseded, showDialog } from "./index.js";

const AUTO_PAUSE = 40; // jeda sebelum dialog tanpa tombol lanjut sendiri

/**
 * Jalankan percakapan: tombol bisa menjalankan command, lompat (`next`), atau kembali (`back`).
 * @param {object} start dialog pertama; `then` = lanjutan otomatis
 * @param {(id: string) => object | undefined} [find] cari dialog lokal sebelum scenes.js
 */
export async function runFlow(player, start, find = () => undefined) {
  const history = [];
  let node = start;

  while (node) {
    const result = await showDialog(player, node);
    if (!result) return; // digantikan dialog lain

    const { button, session } = result;
    let target = node.then;

    if (node.buttons?.length) {
      if (!button) break; // ditutup tanpa memilih
      await runActions(player, button);
    }

    // beri kesempatan command yang membuka dialog lain untuk mengambil alih
    await system.waitTicks(node.buttons?.length ? 2 : AUTO_PAUSE);
    if (!player.isValid || isSuperseded(player, session)) return;

    if (button?.back) {
      node = history.pop();
    } else {
      if (button?.next) target = find(button.next) ?? findScene(button.next);
      if (target) history.push(node);
      node = target;
    }
  }

  // Kotak bertombol ditutup di sini; dialog biasa dibiarkan hilang sendiri
  if (player.isValid) player.onScreenDisplay.setActionBar(" ");
}

export function findScene(id) {
  if (!scenes[id]) console.warn(`[DynamicDialog] dialog "${id}" tidak ditemukan`);
  return scenes[id];
}

export function showScene(player, id) {
  const scene = findScene(id);
  return scene && runFlow(player, scene);
}

async function runActions(player, { command, run }) {
  for (const line of [command ?? []].flat()) {
    try {
      player.runCommand(line);
    } catch (error) {
      player.sendMessage(`§c[DynamicDialog] command gagal: ${line}`);
    }
  }

  try {
    await run?.(player);
  } catch (error) {
    console.warn(`[DynamicDialog] aksi tombol gagal: ${error}`);
  }
}
