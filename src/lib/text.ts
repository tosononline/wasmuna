const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Escapes text and turns "(word)" into the brand's parenthetical emphasis. */
export function fmt(s: string): string {
  const open = '<span class="pb" aria-hidden="true">(</span>';
  const close = '<span class="pb" aria-hidden="true">)</span>';
  // One <em class="pe"> per word, so the line animation can split the phrase cleanly if it ever wraps.
  // The brackets stay attached to the first and last word by normal line-breaking rules. The phrase
  // normally stays on one line; if it is wider than its column, motion.ts removes the .paren wrapper.
  return esc(s).replace(/\(([^()]+)\)/g, (_m, inner: string) =>
    `<span class="paren">${open}${inner.trim().split(/\s+/).map((w) => `<em class="pe">${w}</em>`).join(' ')}${close}</span>`);
}

/** Plain text without emphasis markers (for meta, aria, JSON-LD). */
export function plain(s: string): string {
  return s.replace(/[()]/g, '');
}

export const pad2 = (n: number) => String(n).padStart(2, '0');
