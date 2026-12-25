// $(efek) | &(text;sound) | +(text;ticks;sound) | °(text;ticksPerChar;sound) | karakter biasa
const TOKEN =
  /\$\((?<effect>[^)]*)\)|&\((?<instant>.*?)(?:;(?<instantSound>.*?))?\)|\+\((?<timed>.*?);(?<ticks>\d+)(?:;(?<timedSound>.*?))?\)|°\((?<typed>.*?);(?<delay>\d+)(?:;(?<typedSound>.*?))?\)|./g;

/**
 * Ubah sintaks dialog menjadi daftar langkah yang seragam.
 * @returns {({ text: string, wait: number, sound: string } | { effect: string, wait: number })[]}
 */
export function parseText(input, voice) {
  const steps = [];

  for (const { 0: raw, groups: g } of input.matchAll(TOKEN)) {
    if (g.effect) steps.push({ effect: g.effect, wait: 1 });
    else if (g.instant) steps.push({ text: g.instant, wait: 1, sound: g.instantSound || voice });
    else if (g.timed) steps.push({ text: g.timed, wait: Number(g.ticks), sound: g.timedSound || voice });
    else if (g.typed) for (const char of g.typed) steps.push({ text: char, wait: Number(g.delay), sound: g.typedSound || voice });
    else steps.push({ text: raw, wait: 1, sound: voice });
  }

  return steps;
}
