/**
 * Tidy what shops type into the application form before it reaches a title
 * tag, a heading or the database.
 *
 * A provider's business name and town go straight into the page title since
 * 2026-09-17, so "aces collision center" in "Gardena ca" was live as exactly
 * that. These helpers fix the common cases without pretending to know the
 * right casing of every trade name: a name typed ALL IN ONE CASE is
 * title-cased; a name with mixed case (BMW Werks, McLaren Specialists) is
 * left alone.
 */

const US_STATES = new Set([
  'AL','AK','AZ','AR','CA','CO','CT','DE','FL','GA','HI','ID','IL','IN','IA','KS','KY','LA','ME','MD',
  'MA','MI','MN','MS','MO','MT','NE','NV','NH','NJ','NM','NY','NC','ND','OH','OK','OR','PA','RI','SC',
  'SD','TN','TX','UT','VT','VA','WA','WV','WI','WY','DC',
]);

// Full state names as shops type them, so "Carlsbad, California" lists
// beside "Austin, TX" in the same form.
const STATE_NAMES: Record<string, string> = {
  alabama: 'AL', alaska: 'AK', arizona: 'AZ', arkansas: 'AR', california: 'CA', colorado: 'CO',
  connecticut: 'CT', delaware: 'DE', florida: 'FL', georgia: 'GA', hawaii: 'HI', idaho: 'ID',
  illinois: 'IL', indiana: 'IN', iowa: 'IA', kansas: 'KS', kentucky: 'KY', louisiana: 'LA',
  maine: 'ME', maryland: 'MD', massachusetts: 'MA', michigan: 'MI', minnesota: 'MN',
  mississippi: 'MS', missouri: 'MO', montana: 'MT', nebraska: 'NE', nevada: 'NV',
  'new hampshire': 'NH', 'new jersey': 'NJ', 'new mexico': 'NM', 'new york': 'NY',
  'north carolina': 'NC', 'north dakota': 'ND', ohio: 'OH', oklahoma: 'OK', oregon: 'OR',
  pennsylvania: 'PA', 'rhode island': 'RI', 'south carolina': 'SC', 'south dakota': 'SD',
  tennessee: 'TN', texas: 'TX', utah: 'UT', vermont: 'VT', virginia: 'VA', washington: 'WA',
  'west virginia': 'WV', wisconsin: 'WI', wyoming: 'WY', 'district of columbia': 'DC',
};

const SMALL_WORDS =new Set(['of', 'and', 'the', 'at', 'by', 'for', 'in', 'on', 'or', 'a', 'an', '&']);

function titleCase(s: string): string {
  return s
    .split(/(\s+|-|\/)/)
    .map((part, i) => {
      if (!part || /^(\s+|-|\/)$/.test(part)) return part;
      const lower = part.toLowerCase();
      if (i > 0 && SMALL_WORDS.has(lower)) return lower;
      if (lower.startsWith('mc') && lower.length > 3) return 'Mc' + lower[2].toUpperCase() + lower.slice(3);
      return lower[0].toUpperCase() + lower.slice(1);
    })
    .join('');
}

/** Collapse whitespace; title-case only when the whole name is one case. */
export function formatBusinessName(raw: string | null | undefined): string {
  const s = (raw ?? '').replace(/\s+/g, ' ').trim();
  if (!s) return '';
  const letters = s.replace(/[^a-z]/gi, '');
  if (!letters) return s;
  const oneCase = letters === letters.toLowerCase() || letters === letters.toUpperCase();
  return oneCase ? titleCase(s) : s;
}

/**
 * "gardena ca" -> "Gardena, CA"; "san diego, california" -> "San Diego, CA";
 * "Los Angeles, CA" unchanged. Never invents a state that was not typed.
 */
export function formatLocation(raw: string | null | undefined): string {
  let s = (raw ?? '').replace(/\s+/g, ' ').replace(/\s*,\s*/g, ', ').trim().replace(/,$/, '');
  if (!s) return '';
  // A full state name after the last comma becomes its two-letter code.
  s = s.replace(/,\s*([a-z .]+)$/i, (whole, st: string) => {
    const code = STATE_NAMES[st.trim().toLowerCase()];
    return code ? `, ${code}` : whole;
  });
  // Trailing two-letter state with no comma before it.
  const m = s.match(/^(.*?[a-z])\s+([a-z]{2})$/i);
  if (m && US_STATES.has(m[2].toUpperCase())) s = `${m[1]}, ${m[2]}`;
  // Uppercase a two-letter state after the last comma.
  s = s.replace(/,\s*([a-z]{2})$/i, (_, st: string) => (US_STATES.has(st.toUpperCase()) ? `, ${st.toUpperCase()}` : `, ${st}`));
  // Title-case the place part only when it was typed in one case.
  const [place, ...rest] = s.split(', ');
  const letters = place.replace(/[^a-z]/gi, '');
  const oneCase = !letters || letters === letters.toLowerCase() || letters === letters.toUpperCase();
  return [oneCase ? titleCase(place) : place, ...rest].join(', ');
}

// Places outside the United States, keyed by what a shop types after the last
// comma of its location. Only unambiguous spellings: a two-letter code that is
// also a US state (CA, DE, IN, WA) is always read as the state.
const COUNTRY_ALIASES: Record<string, string> = {
  uk: 'United Kingdom', 'u.k.': 'United Kingdom', gb: 'United Kingdom', 'united kingdom': 'United Kingdom',
  'great britain': 'United Kingdom', england: 'United Kingdom', scotland: 'United Kingdom',
  wales: 'United Kingdom', 'northern ireland': 'United Kingdom',
  canada: 'Canada', bc: 'Canada', on: 'Canada', qc: 'Canada', ab: 'Canada', mb: 'Canada', sk: 'Canada',
  ns: 'Canada', nb: 'Canada', nl: 'Canada', pe: 'Canada', 'british columbia': 'Canada', ontario: 'Canada',
  quebec: 'Canada', alberta: 'Canada', manitoba: 'Canada', saskatchewan: 'Canada', 'nova scotia': 'Canada',
  'new brunswick': 'Canada',
  australia: 'Australia', nsw: 'Australia', vic: 'Australia', qld: 'Australia', tas: 'Australia',
  'new south wales': 'Australia', victoria: 'Australia', queensland: 'Australia', tasmania: 'Australia',
  'new zealand': 'New Zealand', nz: 'New Zealand',
  germany: 'Germany', deutschland: 'Germany', italy: 'Italy', italia: 'Italy', france: 'France',
  netherlands: 'Netherlands', 'the netherlands': 'Netherlands', belgium: 'Belgium', switzerland: 'Switzerland',
  austria: 'Austria', spain: 'Spain', portugal: 'Portugal', ireland: 'Ireland', sweden: 'Sweden',
  norway: 'Norway', denmark: 'Denmark', monaco: 'Monaco', japan: 'Japan', mexico: 'Mexico',
  uae: 'United Arab Emirates', 'united arab emirates': 'United Arab Emirates', 'south africa': 'South Africa',
  singapore: 'Singapore', 'hong kong': 'Hong Kong',
};

/**
 * The country a location names, for shops outside the United States; null for
 * a US location and for one that names no country at all. Read from the text
 * after the last comma, so "Cranleigh, Surrey, UK" is the United Kingdom and
 * plain "Cranleigh" is null. Never guesses a country from a town name.
 */
export function countryOf(raw: string | null | undefined): string | null {
  const s = (raw ?? '').replace(/\s+/g, ' ').trim().replace(/[.,]+$/, '');
  if (!s.includes(',')) return null;
  const last = s.slice(s.lastIndexOf(',') + 1).trim().toLowerCase();
  if (!last || US_STATES.has(last.toUpperCase()) || STATE_NAMES[last]) return null;
  if (last === 'usa' || last === 'us' || last === 'united states') return null;
  return COUNTRY_ALIASES[last] ?? null;
}
