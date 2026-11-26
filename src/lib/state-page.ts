/** Shared pieces of a state page: the facts table, the neighbors, the sources. Every value from the engine. */
import { st, idx, orderFor, feeText, termText, hearingText, RETRIEVED, FED, finalText } from './engine/orders';
import { day } from './fmt';
import type { Helpers } from './page-types';
import { definePage, type PageDef, type FAQ } from './page-types';
import { RELATIONS, type Relation } from './engine/orders';

export const NEIGHBORS: Record<string, string[]> = {
  AZ: ['CA', 'NV', 'UT', 'NM'], CA: ['OR', 'NV', 'AZ'], FL: ['GA', 'AL'], GA: ['FL', 'AL', 'TN', 'SC', 'NC'], IL: ['IN', 'WI', 'IA', 'MO', 'KY'],
  MA: ['NY', 'CT', 'RI', 'NH', 'VT'], MD: ['VA', 'PA', 'DE', 'WV', 'DC'], MI: ['OH', 'IN', 'WI'], NC: ['VA', 'SC', 'GA', 'TN'], NJ: ['NY', 'PA', 'DE'],
  NY: ['NJ', 'CT', 'PA', 'MA', 'VT'], OH: ['PA', 'MI', 'IN', 'KY', 'WV'], PA: ['NY', 'NJ', 'OH', 'MD', 'DE', 'WV'], TX: ['NM', 'OK', 'AR', 'LA'],
  VA: ['MD', 'NC', 'TN', 'KY', 'WV', 'DC'], WA: ['OR', 'ID'],
};
export function factsTable(h: Helpers, code: string) {
  const s = st(code);
  const harass = orderFor(s, 5);
  const rows: Array<[string, string]> = [
    ['Order for a partner or family member', `${s.dvOrder} (${h.ext(s.dvStatuteUrl, s.dvStatute)})`],
    ['Filing fee', `$${s.dvFee} (${s.dvFeeSource})`],
    ['Where to file', s.court],
    ['Temporary order', s.exParte],
    ['Full hearing', hearingText(s)],
    ['Final order', s.finalNote],
    ['Renewal', s.renewal],
    ['Police emergency order', s.emergencyOrder ?? 'None in the protective order statute'],
    ['Violation', s.unread.includes('violation') ? 'Breaking the order is a crime: call 911. Ask the court clerk for the exact penalty' : `${s.violation} (${h.ext(s.violationUrl, s.violationStatute)})`],
    ['Harassment by a non-family member', harass.route === 'none' ? 'No separate civil order read' : `${harass.name}, fee ${feeText(harass)}`],
    ['Law checked on', day(RETRIEVED)],
  ];
  return h.table(['', s.name], rows, `${s.name} protective orders at a glance`);
}
export function neighborsTable(h: Helpers, code: string) {
  const list = [code, ...(NEIGHBORS[code] ?? [])].map(st);
  return h.table(['State', 'Order', 'Full hearing', 'Final order'], list.map((s) => [s.code === code ? `<strong>${s.name}</strong>` : s.name, s.dvOrder, hearingText(s), finalText(s)]), `${st(code).name} and its neighbors`, ['l', 'l', 'l', 'l']);
}
export function stateSources(code: string): Array<[string, string]> {
  const s = st(code);
  const out: Array<[string, string]> = [[`${s.name}: ${s.dvStatute}`, s.dvStatuteUrl]];
  if (s.violationUrl !== s.dvStatuteUrl) out.push([`${s.name}: ${s.violationStatute}`, s.violationUrl]);
  out.push([`${s.name} courts: protective order self-help`, s.selfHelpUrl]);
  for (const o of s.otherOrders) if (o.url && !out.some(([, u]) => u === o.url)) out.push([`${s.name}: ${o.name}, ${o.statute}`, o.url]);
  out.push([`${FED.vawa.cite}: no cost to victims`, FED.vawa.url]);
  return out.filter(([, u]) => !!u);
}
// Trame 2026-11-25 : the page gives its state (« Showing Texas on this page. »), the reader can change it.
export const lockedState = (code: string) => ({ tool: 'finder', toolDefaults: { st: idx(code) }, toolLocked: ['st'] });

/** Table: which order for which person, in one state. */
export function routesTable(h: Helpers, code: string) {
  const s = st(code);
  return h.table(['The person', 'Order', 'Fee', 'Final order'], RELATIONS.map((r) => { const f = orderFor(s, r.value as Relation); return [r.label, f.route === 'none' ? 'No civil order read' : f.name, feeText(f), f.route === 'none' ? '–' : termText(f.finalMaxYears)]; }), `${s.name}: which order for which person`, ['l', 'l', 'r', 'l']);
}
interface StateCfg {
  code: string; slug: string; order: number; nav: string; card: string; title: string; description: string; h1: string;
  intro: string; resume: string;
  /** Paragraphs specific to the state (its courts, its words, its recent changes). */
  local: (h: Helpers) => string;
  /** Example tool in the text. */
  example: { kind: string; title: string; defaults: Record<string, number> };
  faqs: FAQ[]; related: string[];
}
/** A state page: hero finder locked on the state, the state's own text, the facts, the routes, the neighbors. */
export function statePage(c: StateCfg): PageDef {
  const s = st(c.code);
  return definePage({
    id: c.slug, group: 'states', order: c.order, slug: c.slug, nav: c.nav, card: c.card, title: c.title, description: c.description, h1: c.h1,
    intro: c.intro, resume: c.resume, ...lockedState(c.code), toolTitle: `Which ${s.name} order fits`,
    body: (h) => `${c.local(h)}
<h2>${s.name} protective orders at a glance</h2>
${factsTable(h, c.code)}
<h2>Which ${s.name} order for which person</h2>
${routesTable(h, c.code)}
${h.mini(c.example.kind, { title: c.example.title, defaults: c.example.defaults })}
<h2>${s.name} compared with nearby states</h2>
${neighborsTable(h, c.code)}`,
    faqs: c.faqs, related: c.related, sources: stateSources(c.code),
  });
}
