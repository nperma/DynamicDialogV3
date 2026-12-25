// JSON UI memotong string per BYTE (UTF-8), bukan per karakter
const sizeOf = (char) => {
  const code = char.codePointAt(0);
  return code < 0x80 ? 1 : code < 0x800 ? 2 : code < 0x10000 ? 3 : 4;
};

/** Isi tepat `length` byte tanpa pernah membelah karakter. */
export function padBytes(text, length) {
  let out = "";
  let used = 0;

  for (const char of text) {
    const size = sizeOf(char);
    if (used + size > length) break;
    out += char;
    used += size;
  }

  return out + "\t".repeat(length - used);
}
