import { ButtonState, InputButton, system } from "@minecraft/server";
import { EFFECTS, FRAME_TICKS, HOLD_TICKS } from "../effects.js";
import { padBytes } from "./bytes.js";

export const LINE_COUNT = 3;

const REFRESH_TICKS = 20; // actionbar hilang sendiri jika tidak dikirim ulang
const POPUP_TICKS = 30;
const WARN_COOLDOWN = 40;

// Panjang (byte) tiap segmen harus sama dengan potongan di RP/ui/hud_screen.json

/** Satu-satunya penulis actionbar: teks, emote, dan popup. */
export class DialogHud {
  #player;
  #dialog;
  #lines = Array(LINE_COUNT).fill("");
  #effect;
  #effectStart = 0;
  #popupUntil = 0;
  #nextWarn = 0;
  #frame = "";
  #drawnAt = 0;
  #dirty = false;
  #timer;

  constructor(player, dialog, isActive) {
    this.#player = player;
    this.#dialog = dialog;
    this.#timer = system.runInterval(() => (isActive() ? this.#tick() : this.stop()));
  }

  get lines() {
    return [...this.#lines];
  }

  set lines(lines) {
    this.#lines = Array.from({ length: LINE_COUNT }, (_, i) => lines[i] ?? "");
    this.#dirty = true;
  }

  append(line, text) {
    this.#lines[line] += text;
    this.#dirty = true;
  }

  play(name) {
    const effect = EFFECTS[name];
    if (!effect) return console.warn(`[DynamicDialog] efek "${name}" tidak dikenal`);
    this.#effect = effect;
    this.#effectStart = system.currentTick;
    if (effect.sound) this.#player.playSound(effect.sound);
  }

  /** Tunggu sampai animasi & gambar terakhir selesai. */
  async settle() {
    while (this.#timer !== undefined && (this.#dirty || this.#effect)) await system.waitTicks(FRAME_TICKS);
  }

  stop() {
    if (this.#timer !== undefined) system.clearRun(this.#timer);
    this.#timer = undefined;
  }

  #isTryingToMove() {
    const { x, y } = this.#player.inputInfo.getMovementVector();
    return x !== 0 || y !== 0 || this.#player.inputInfo.getButtonState(InputButton.Jump) === ButtonState.Pressed;
  }

  #tick() {
    const now = system.currentTick;

    if (!this.#dialog.movable && now >= this.#nextWarn && this.#isTryingToMove()) {
      this.#nextWarn = now + WARN_COOLDOWN;
      this.#popupUntil = now + POPUP_TICKS;
    }

    let emote = "";
    let pose = "";
    if (this.#effect) {
      const age = now - this.#effectStart;
      const { frames } = this.#effect;
      pose = frames[Math.floor(age / FRAME_TICKS)] ?? "";
      if (age < Math.max(frames.length * FRAME_TICKS, this.#effect.emote ? HOLD_TICKS : 0)) emote = this.#effect.emote;
      else this.#effect = undefined;
    }

    const popup = now < this.#popupUntil ? this.#dialog.popup : "";

    const frame = padBytes(pose, 20) + padBytes(emote, 80) + padBytes(popup, 100);
    if (!this.#dirty && frame === this.#frame && now - this.#drawnAt < REFRESH_TICKS) return;

    const { background, avatar } = this.#dialog;
    this.#player.onScreenDisplay.setActionBar(
      "dialog:" + padBytes(background, 200) + padBytes(avatar, 200) + this.#lines.map((line) => padBytes(line, 400)).join("") + frame
    );
    this.#frame = frame;
    this.#drawnAt = now;
    this.#dirty = false;
  }
}
