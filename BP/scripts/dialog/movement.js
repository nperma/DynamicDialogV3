import { InputPermissionCategory, world } from "@minecraft/server";

const FLAG = "dd:locked";

/** Hanya membuka kunci yang dibuat oleh addon ini. */
export function setLocked(player, locked) {
  if (!locked && !player.getDynamicProperty(FLAG)) return;
  player.inputPermissions.setPermissionCategory(InputPermissionCategory.Movement, !locked);
  player.setDynamicProperty(FLAG, locked || undefined);
}

// Player keluar saat terkunci: buka lagi ketika masuk
world.afterEvents.playerSpawn.subscribe(({ player, initialSpawn }) => {
  if (initialSpawn) setLocked(player, false);
});
