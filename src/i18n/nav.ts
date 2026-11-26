import { route, type Locale } from './routes';
import { PAGES, pageById } from '../lib/pages';
import type { Group } from '../lib/page-types';
import { STATES } from '../lib/engine/orders';
export interface NavLink { href: string; label: string } export interface NavCategory { label: string; links: NavLink[] }
const CORE: Record<string, string> = { home: 'Protective order finder', method: 'How we read the laws', about: 'About', widget: 'Embed the finder', contact: 'Contact', editorial: 'Editorial policy', privacy: 'Privacy', terms: 'Legal notice', cookies: 'Cookies' };
export const GROUPS: Array<{ id: Group; label: string }> = [
  { id: 'guides', label: 'Guides' },
  { id: 'states', label: 'States' },
];
export const label = (id: string, _lang?: Locale) => CORE[id] ?? pageById(id)?.nav ?? id;
const link = (id: string, lang: Locale): NavLink => ({ href: route(id, lang), label: label(id) });
const inMenu = (g: Group, lang: Locale): NavLink[] => PAGES.filter((p) => p.group === g).map((p) => link(p.id, lang));
/** Top menu by situation (trame 2026-11-25, REPORT-SITES.md): the reader's situation, not our page types.
 *  `court`: shorter label for the desktop bar (check-layout: header too full at 1,024 px); the full label is in the
 *  phone menu, in the footer and on each desktop panel (`sub`). Each guide appears once. */
const SITUATIONS: Array<{ label: string; court: string; sub: string; ids: string[] }> = [
  { label: 'I am in danger now', court: 'In danger', sub: 'Emergency and temporary orders, the same day', ids: ['emergency-protective-order', 'temporary-restraining-order', 'how-to-get-a-restraining-order'] },
  { label: 'A partner, ex or relative', court: 'Partner, family', sub: 'Abuse by a partner, an ex, a date or family', ids: ['domestic-violence-restraining-order', 'order-of-protection'] },
  { label: 'A neighbor, coworker or stranger', court: 'Neighbor', sub: 'Harassment or stalking outside the family', ids: ['civil-harassment-restraining-order', 'peace-order'] },
  { label: 'Cost and how long it lasts', court: 'Cost, length', sub: 'Filing fees and how long an order lasts', ids: ['restraining-order-cost', 'how-long-does-a-restraining-order-last'] },
  { label: 'I already have an order', court: 'Have an order', sub: 'Violations, no-contact orders', ids: ['violating-a-restraining-order', 'no-contact-order'] },
];
export function navCategories(lang: Locale): Array<NavCategory & { sub: string; court: string }> {
  return SITUATIONS.map((x) => ({ label: x.label, court: x.court, sub: x.sub, links: x.ids.filter((id) => pageById(id)).map((id) => link(id, lang)) })).filter((c) => c.links.length);
}
const statePages = () => PAGES.filter((p) => p.group === 'states' && p.toolDefaults?.st).map((p) => ({ id: p.id, name: STATES[p.toolDefaults!.st - 1].name })).sort((a, b) => a.name.localeCompare(b.name));
/** « Your state » in the menu: leads to that state's page. */
export const navChoix = (lang: Locale) => ({ label: 'Your state', choisir: 'State pages', options: statePages().map((p) => ({ label: p.name, href: route(p.id, lang) })) });
export const navDirect = (_lang: Locale): NavLink[] => [];
export const footerColumns = (lang: Locale): NavCategory[] => [
  { label: 'Protective order guides', links: inMenu('guides', lang) },
  { label: 'Protective orders by state', links: inMenu('states', lang) },
  { label: 'This site', links: ['home', 'method', 'about', 'contact', 'editorial', 'widget', 'terms', 'privacy', 'cookies'].map((i) => link(i, lang)) },
].filter((c) => c.links.length);
export const popularLinks = (lang: Locale): NavLink[] => ['how-to-get-a-restraining-order', 'restraining-order-cost', 'how-long-does-a-restraining-order-last', 'california-restraining-order', 'texas-protective-order'].filter((id) => pageById(id)).map((id) => link(id, lang));
