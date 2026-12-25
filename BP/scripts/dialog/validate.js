const TEXTURE = /^textures\/[\w\-./]{1,80}$/;
const SOUND = /^[\w.:\-]{1,64}$/;

/** @returns {string | undefined} alasan pesan dialog:text ditolak */
export function findProblem({ background, avatar, voice }) {
  if (background && !TEXTURE.test(background)) return `Path background tidak valid: ${background.slice(0, 40)}`;
  if (avatar && !TEXTURE.test(avatar)) return `Path avatar tidak valid: ${avatar.slice(0, 40)}`;
  if (voice && !SOUND.test(voice)) return `Nama sound tidak valid: ${voice.slice(0, 40)}`;
}
