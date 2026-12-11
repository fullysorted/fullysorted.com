// Pure string helper, safe to import from client components.

/**
 * What follows the model name when the generation is written on the same line.
 * Never brackets inside brackets (2026-12-11): "Delta (HF Integrale (Type 831))"
 * read as a mistake in page titles, share cards and search results.
 *
 *  - generation repeats the model      "MGB" + "MGB (Roadster and GT)"   -> " (Roadster and GT)"
 *  - generation has no brackets        "911" + "964"                     -> " (964)"
 *  - generation has its own brackets   "Delta" + "HF Integrale (Type 831)" -> ", HF Integrale (Type 831)"
 */
export function generationSuffix(model: string, generation: string | null | undefined): string {
  const g = (generation || '').trim();
  const mdl = (model || '').trim();
  if (!g || g.toLowerCase() === mdl.toLowerCase()) return '';
  if (mdl && g.toLowerCase().startsWith(mdl.toLowerCase()) && !/[a-z0-9]/i.test(g.charAt(mdl.length))) {
    const rest = g.slice(mdl.length).trim();
    if (!rest) return '';
    return rest.startsWith(',') ? rest : ` ${rest}`;
  }
  return /[()]/.test(g) ? `, ${g}` : ` (${g})`;
}
