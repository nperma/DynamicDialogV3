// $(efek) | &(text;sound) | +(text;ticks;sound) | °(text;ticksPerChar;sound) | karakter biasa
const TOKEN =
  /\$\((?<effect>[^)]*)\)|&\((?<instant>.*?)(?:;(?<instantSound>.*?))?\)|\+\((?<timed>.*?);(?<ticks>\d+)(?:;(?<timedSound>.*?))?\)|°\((?<typed>.*?);(?<delay>\d+)(?:;(?<typedSound>.*?))?\)|./g;

/**
 * Ubah sintaks dialog menjadi daftar langkah yang seragam.
 * @returns {({ text: string, wait: number, sound: string } | { effect: string, wait: number })[]}
 */
export function parseText(input, voice) {
  const steps = [];
  const push = (text, wait, sound) => steps.push({ text, wait: Number(wait), sound: sound || voice });

  for (const { 0: raw, groups: g } of input.matchAll(TOKEN)) {
    if (g.effect) steps.push({ effect: g.effect, wait: 1 });
    else if (g.instant) push(g.instant, 1, g.instantSound);
    else if (g.timed) push(g.timed, g.ticks, g.timedSound);
    else if (g.typed) for (const char of g.typed) push(char, g.delay, g.typedSound);
    else push(raw, 1);
  }

  return steps;
}
