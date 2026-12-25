// Pose per frame: SL/SR = kotak getar, HU/HD/HL/HR = kepala bergerak, B = gelembung membesar
const SHAKE = ["SL", "SR", "SL", "SR", "SL", "SR"];

export const FRAME_TICKS = 2;
export const HOLD_TICKS = 30; // lama gelembung emote tampil

const emote = (name, sound, frames) => ({ emote: name && `textures/dialogue/emote_${name}`, sound, frames });

// Dipakai di teks dengan sintaks $(nama)
export const EFFECTS = {
  "!": emote("exclaim", "random.orb", SHAKE.map((shake, i) => `${shake} ${i < 3 ? "HU B" : ""}`)),
  "?": emote("question", "random.pop", ["B", "B HD", "HD", "HD", "", "HD"]),
  "??": emote("confused", "note.bass", ["B HL", "B HL", "HL", "", "HR", "HR", "HR", "", "HL", "HL"]),
  "...": emote("dots", "", ["B", "B"]),
  "<3": emote("love", "note.chime", ["B HU", "B", "HU", "", "HU"]),
  "#": emote("angry", "note.bd", SHAKE.map((shake, i) => `${shake} ${i % 2 ? "HL" : "HR B"}`)),
  shake: emote("", "", SHAKE),
  jump: emote("", "random.pop", ["HU", "HU", "", "HU"])
};
