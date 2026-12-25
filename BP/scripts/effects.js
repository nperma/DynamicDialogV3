// Pose per frame: SL/SR = kotak getar, HU/HD/HL/HR = kepala bergerak, B = gelembung membesar
export const FRAME_TICKS = 2;
export const HOLD_TICKS = 30; // lama gelembung emote tampil

// Dipakai di teks dengan sintaks $(nama)
export const EFFECTS = {
  "!": {
    emote: "textures/dialogue/emote_exclaim",
    sound: "random.orb",
    frames: ["SL HU B", "SR HU B", "SL HU B", "SR ", "SL ", "SR "]
  },
  "?": {
    emote: "textures/dialogue/emote_question",
    sound: "random.pop",
    frames: ["B", "B HD", "HD", "HD", "", "HD"]
  },
  "??": {
    emote: "textures/dialogue/emote_confused",
    sound: "note.bass",
    frames: ["B HL", "B HL", "HL", "", "HR", "HR", "HR", "", "HL", "HL"]
  },
  "...": {
    emote: "textures/dialogue/emote_dots",
    sound: "",
    frames: ["B", "B"]
  },
  "<3": {
    emote: "textures/dialogue/emote_love",
    sound: "note.chime",
    frames: ["B HU", "B", "HU", "", "HU"]
  },
  "#": {
    emote: "textures/dialogue/emote_angry",
    sound: "note.bd",
    frames: ["SL HR B", "SR HL", "SL HR B", "SR HL", "SL HR B", "SR HL"]
  },
  shake: {
    emote: "",
    sound: "",
    frames: ["SL", "SR", "SL", "SR", "SL", "SR"]
  },
  jump: {
    emote: "",
    sound: "random.pop",
    frames: ["HU", "HU", "", "HU"]
  }
};
