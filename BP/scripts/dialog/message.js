import { DEFAULTS } from "../config.js";
import { findProblem } from "./validate.js";

// Pemisah antar dialog: "&&" (command yang ditempel beruntun juga diterima)
const SEPARATOR = /\s*&&\s*|\s*\/scriptevent\s+dialog:text\s+/;
const NAME = /^\s*([\w-]+)::/; // "nama::teks" = dialog tujuan
const INLINE_BUTTONS = /\{\{(.*)\}\}/; // cara singkat menulis tombol
const MOVE_MODES = { gerak: true, diam: false };

// "Label>aksi>aksi;;Label" | aksi: "@nama" lompat, "<" kembali, lainnya command. Awalan "!" = konfirmasi
function parseButtons(input) {
  return input
    .split(";;")
    .filter((entry) => entry.trim())
    .map((entry) => {
      const confirm = entry.startsWith("!");
      const [label, ...actions] = entry.slice(confirm ? 1 : 0).split(">");
      const button = { label: label.trim(), confirm, command: [] };

      // "Back><" terpecah menjadi ["Back", "<"]
      for (const action of actions.map((a) => a.trim()).filter(Boolean)) {
        if (action === "<") button.back = true;
        else if (action.startsWith("@")) button.next = action.slice(1);
        else button.command.push(action.replace(/^\//, ""));
      }

      return button;
    });
}

function parsePart(part, demo) {
  const name = part.match(NAME)?.[1];
  let body = part.replace(NAME, "");
  const inline = body.match(INLINE_BUTTONS)?.[1];
  body = body.replace(INLINE_BUTTONS, "");

  const [text1, text2 = "", text3 = "", background, avatar, voice, buttons = "", move] = body.split("|");
  const problem = findProblem({ background, avatar, voice });
  if (problem) throw new Error(problem);

  return {
    name,
    lines: text1 ? [text1, text2, text3] : demo,
    background: background || DEFAULTS.background,
    avatar: avatar ?? DEFAULTS.avatar,
    voice: voice || DEFAULTS.voice,
    buttons: parseButtons(inline ?? buttons),
    movable: MOVE_MODES[move?.trim()]
  };
}

/**
 * @returns {{ start: object, find: (id: string) => object | undefined }}
 */
export function parseMessage(message, demo) {
  const parts = message.split(SEPARATOR).filter(Boolean);
  const nodes = (parts.length ? parts : [""]).map((part) => parsePart(part, demo));

  // Dialog tanpa nama adalah lanjutan otomatis dari dialog sebelumnya
  for (let i = 0; i < nodes.length - 1; i++) {
    if (!nodes[i + 1].name) nodes[i].then = nodes[i + 1];
  }

  return { start: nodes[0], find: (id) => nodes.find((node) => node.name === id) };
}
