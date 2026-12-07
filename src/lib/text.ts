const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Escapes text and turns "(word)" into the brand's parenthetical emphasis. */
export function fmt(s: string): string {
  return esc(s).replace(
    /\(([^()]+)\)/g,
    '<span class="paren"><span class="pb" aria-hidden="true">(</span><em>$1</em><span class="pb" aria-hidden="true">)</span></span>',
  );
}

/** Plain text without emphasis markers (for meta, aria, JSON-LD). */
export function plain(s: string): string {
  return s.replace(/[()]/g, '');
}

export const pad2 = (n: number) => String(n).padStart(2, '0');
