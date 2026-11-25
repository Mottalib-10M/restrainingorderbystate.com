/** llms.txt (RECETTE §21), generated from the page registry. */
import { PAGES } from '../lib/pages';
import { SITE_URL, LAST_UPDATED, SITE_NAMES } from '../data/site-config';
import { route } from '../i18n/routes';
import { GROUPS } from '../i18n/nav';
import { N_STATES, RETRIEVED, FED } from '../lib/engine/orders';
export function GET() {
  const lines = [
    `# ${SITE_NAMES.en}`, '',
    `> Civil protective and restraining orders in the ${N_STATES} US jurisdictions (50 states and DC), each read in the state statute on ${RETRIEVED}: name of the order, who may ask, filing fee (none for domestic violence, dating violence, sexual assault or stalking under ${FED.vawa.cite}), temporary order and hearing deadline, length of a final order, renewal, police emergency orders and the penalty for a violation. Free tools: order finder, cost, timeline, expiry date, violation, interstate enforcement (${FED.ffc.cite}). Independent site published by Radif Partners, not a law firm, a court or a hotline; no legal advice. Last updated ${LAST_UPDATED}.`, '',
    ...GROUPS.flatMap((g) => [`## ${g.label}`, ...PAGES.filter((p) => p.group === g.id).map((p) => `- [${p.nav}](${SITE_URL}${route(p.id, 'en')}): ${p.card}`), '']),
    '## About', `- [How we read the laws](${SITE_URL}${route('method', 'en')})`, `- [About](${SITE_URL}${route('about', 'en')})`,
  ];
  return new Response(lines.join('\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
