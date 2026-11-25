/** Calculators of the site (RECETTE §9.3), one entry per subject. MiniSim renders them all: the full tool at the top
 *  of each page and the mini-simulators inside the text. State field = 1-based index in STATES (engine).
 *  Every figure and every rule comes from lib/engine/orders.ts; no date of the day (hydration, RECETTE §17.5). */
import type { MiniSpec } from './mini-types';
import {
  STATES, byIdx, idx, orderFor, usualHearing, addWeekdays, feeText, termText, hearingText, expiry, addDays, ymd, RETRIEVED, FED, HOTLINE, RELATIONS,
  otherOf, violationShort, type Relation, finalText, usualHearingSource } from './engine/orders';
import { day } from './fmt';

const stateOpts = STATES.map((s, i) => ({ value: String(i + 1), label: s.name }));
/** Empty by default (0 = « Choose your state ») and remembered from page to page (testeurs naïfs du 2026-11-25). */
export const STATE_KEY = 'robs-state';
const stateIn = (label = 'Your state') => ({ id: 'st', label, def: 0, options: [{ value: '0', label: 'Choose your state' }, ...stateOpts], remember: STATE_KEY });
const hearingSrc = (s: ReturnType<typeof byIdx>) => (s.hearingWithinDays === null && !s.hearingUsualDays ? ` ${usualHearingSource()}; ${s.name}'s own deadline was not read at an official source.` : '');
// Testeurs naïfs du 2026-11-25 : « Spouse, partner or ex » préchoisi était gardé par erreur ; 0 = à choisir (outils où la personne décide de l'ordre).
const relIn = (def = 0) => ({ id: 'rel', label: 'The person you need protection from', def, options: [...(def === 0 ? [{ value: '0', label: 'Choose who it is' }] : []), ...RELATIONS.map((r) => ({ value: String(r.value), label: r.label }))], remember: 'robs-person' });
const MONTH_OPTS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map((m, i) => ({ value: String(i + 1), label: m }));
const YEAR_OPTS = Array.from({ length: 13 }, (_, i) => 2016 + i).map((y) => ({ value: String(y), label: String(y) }));
// One statute per result: the one behind the order shown (testeurs naïfs du 2026-11-25 : « 2903.214 puis 3113.31 »).
const read = (s: ReturnType<typeof byIdx>, statute = s.dvStatute) => `Law checked on ${day(RETRIEVED)}: ${statute}.`;
const has = (v: Record<string, number>) => v.have === 2;
/** The order for the person the reader chose (remembered from page to page); partner or family when none. */
const fitOf = (s: ReturnType<typeof byIdx>, v: Record<string, number>) => orderFor(s, (v.rel || 1) as Relation);
/** A long official stalking order name gets a plain title; the official name follows in the rows (testeurs naïfs du 2026-11-25). */
const plain = (f: ReturnType<typeof orderFor>) => (f.route === 'other' && /stalk/i.test(f.name) && !/harass|peace/i.test(f.name) && f.name.length > 40 ? 'Stalking protection order' : f.name);
/** Rows for a non-family order in the date tools: its own law, its own term, the clerk for the date. */
// Testeurs naïfs du 2026-11-25 : en gros, ce qui est sûr (la protection peut commencer le jour du dépôt), l'audience en ligne.
const otherDates = (s: ReturnType<typeof byIdx>, f: ReturnType<typeof orderFor>, start?: string) => ({
  head: [f.route === 'none' ? `For this person in ${s.name}` : `${plain(f)} in ${s.name}: protection can start`, f.route === 'none' ? 'No separate civil order' : start ? `${start}, the day you file` : 'The day you file'] as [string, string],
  alert: f.route === 'none' ? `Report it to the police or ask the court clerk: ${s.name} has no separate civil order for this case.` : undefined,
  rows: f.route === 'none' ? [] : [
    ['Full hearing', 'The clerk gives you the date when you file'] as [string, string],
    ['Name on the court form', f.name] as [string, string], ['Final order lasts', termText(f.finalMaxYears)] as [string, string],
  ],
  note: f.route === 'none' ? danger : read(s, f.statute),
});
const danger = `In danger now: call 911. Hotline ${HOTLINE.phone}, ${HOTLINE.text}.`;

const SPECS: Record<string, (lang: string) => MiniSpec> = {
  finder: () => ({
    title: 'Which protective order, and what it takes in your state', cta: 'How to file, step by step',
    inputs: [stateIn(), relIn()],
    exemple: (v) => `Example for ${RELATIONS[v.rel - 1].label.toLowerCase()} in ${byIdx(v.st).name}`,
    run: (v) => {
      const s = byIdx(v.st); const f = orderFor(s, v.rel as Relation);
      return {
        head: [`Order to ask for in ${s.name}${f.route === 'other' ? ' (separate from the family order)' : ''}`, plain(f)],
        alert: f.route === 'none' ? `${s.name} has no separate civil order for harassment by someone outside the family: report it to the police or ask the court clerk.`
          : v.rel === 5 && f.route === 'other' && !/harass|peace/i.test(f.name) ? `This is ${s.name}'s order against stalking (its official name can also mention sexual offenses). For a neighbor, coworker or stranger, it needs stalking: repeated following, contact or threats that make you afraid. A one-off dispute is not enough: report it to the police.` : undefined,
        rows: [
          ...(plain(f) !== f.name ? [['Name on the court form', f.name] as [string, string]] : []),
          ['Filing fee', feeText(f)],
          ['Temporary order', 'Possible the day you file, before the other person is told'],
          // Hearing deadline and court were read for the abuse order only: not repeated for another order.
          ...(f.route === 'dv' ? [['Full hearing', hearingText(s)] as [string, string]] : []),
          ['Final order lasts', termText(f.finalMaxYears)],
          ['Where to file', f.route === 'dv' ? s.court : 'Your county court; the clerk tells you which division'],
        ],
        note: `${read(s, f.route === 'other' ? f.statute : s.dvStatute)}${f.route === 'dv' ? hearingSrc(s) : ''} ${danger}`,
      };
    },
  }),
  cost: () => ({
    title: 'What filing a protective order costs in your state', cta: 'Every fee, state by state',
    inputs: [stateIn(), relIn()],
    exemple: (v) => `Example for ${RELATIONS[v.rel - 1].label.toLowerCase()} in ${byIdx(v.st).name}`,
    run: (v) => {
      const s = byIdx(v.st); const f = orderFor(s, v.rel as Relation);
      return {
        head: [`Filing fee in ${s.name}`, feeText(f)],
        alert: f.fee !== null && f.fee > 0 ? 'If you cannot pay, ask the clerk for a fee waiver form before you file.' : undefined,
        rows: [
          ['Order', f.name],
          ['Serving the papers', f.vawaFree ? '$0: the sheriff serves them' : 'Sheriff or server fee, set locally'],
          ['Lawyer', 'Not required: forms are free at the court'],
          ['Why it costs this', f.vawaFree ? `Federal grant law, ${FED.vawa.cite}` : f.feeNote || 'Court fee schedule'],
        ],
        note: `${f.route === 'dv' ? s.dvFeeSource : f.statute}. Law checked on ${day(RETRIEVED)}.`,
      };
    },
  }),
  timeline: () => ({
    title: 'Your protective order timeline', cta: 'What happens at each step',
    inputs: [stateIn(), relIn(1), { id: 'm', label: 'Month you file', def: 12, options: MONTH_OPTS }, { id: 'd', label: 'Day', def: 1, max: 31 }, { id: 'y', label: 'Year', def: 2026, options: YEAR_OPTS }],
    exemple: (v) => `Example for a petition filed on ${ymd({ y: v.y, m: v.m, d: v.d })} in ${byIdx(v.st).name}`,
    run: (v) => {
      const s = byIdx(v.st); const d = Math.min(Math.max(Math.round(v.d) || 1, 1), 31);
      const f = fitOf(s, v);
      if (f.route !== 'dv') return otherDates(s, f, ymd(addDays(v.y, v.m, d, 0)));
      const h = s.hearingWithinDays === null ? null : s.hearingCourtDays ? addWeekdays(v.y, v.m, d, s.hearingWithinDays) : addDays(v.y, v.m, d, s.hearingWithinDays);
      const end = h && s.finalMaxYears ? expiry(h.y, h.m, h.d, s.finalMaxYears) : null;
      return {
        head: [`Full hearing in ${s.name} if you file ${ymd({ y: v.y, m: v.m, d })}`, h ? `By ${ymd(h)}` : s.hearingUsualDays ? `About ${ymd(addDays(v.y, v.m, d, s.hearingUsualDays))}` : `Usually by ${ymd(addDays(v.y, v.m, d, usualHearing().hi))}`],
        rows: [
          ['Temporary order', `Can start ${ymd(addDays(v.y, v.m, d, 0))}, the day you file`],
          ['Hearing deadline in the law', hearingText(s)],
          ['Final order lasts', finalText(s)],
          ['If granted at the latest hearing date, it ends', end ? ymd(end) : s.finalMaxYears === 0 ? 'No end date' : 'On the date the judge writes'],
          ...(h ? [] : [['Confirm the date', 'The court clerk gives the exact hearing date'] as [string, string]]),
          ...(s.hearingCourtDays ? [['How days are counted', 'Weekdays only; a court holiday adds a day'] as [string, string]] : []),
        ],
        note: `Deadlines are the outer limits the law sets; many courts hear cases sooner. ${read(s)}${hearingSrc(s)}`,
      };
    },
  }),
  expiry: () => ({
    title: 'When does my protective order end?', cta: 'How long orders last in each state',
    // Testeurs naïfs du 2026-11-25 : une date d'octroi pré-remplie passait pour la leur, avant même d'avoir un ordre.
    inputs: [stateIn(), relIn(1), { id: 'have', label: 'Do you already have a final order?', def: 1, options: [{ value: '1', label: 'Not yet' }, { value: '2', label: 'Yes, I have a copy' }] },
      { id: 'm', label: 'Month granted', def: 6, options: MONTH_OPTS, showIf: has }, { id: 'd', label: 'Day', def: 15, max: 31, showIf: has }, { id: 'y', label: 'Year granted', def: 2026, options: YEAR_OPTS, showIf: has },
      { id: 'yrs', label: 'Length written on the order (years)', def: 1, max: 99, help: 'Look for “expires” or “in effect until” on your copy', showIf: has }],
    exemple: (v) => (v.have === 2 ? `Example for a ${v.yrs}-year order granted ${ymd({ y: v.y, m: v.m, d: v.d })} in ${byIdx(v.st).name}` : `Showing ${byIdx(v.st).name}`),
    run: (v) => {
      const s = byIdx(v.st); const d = Math.min(Math.max(Math.round(v.d) || 1, 1), 31);
      const f = fitOf(s, v);
      if (v.have !== 2 && f.route !== 'dv') return { ...otherDates(s, f), head: [`${plain(f)} in ${s.name} can last`, f.route === 'none' ? 'No separate civil order' : termText(f.finalMaxYears)], vide: true };
      if (v.have !== 2) return {
        vide: true,
        head: [`A final order in ${s.name} can last`, finalText(s)],
        rows: [['Can it be renewed?', s.renewal], ['Can it become permanent?', s.permanentPossible ? 'Yes, in some cases' : 'No'], ['Already have one?', 'Choose “Yes” above for its end date']],
        note: `The judge writes the length on the order. ${read(s)}`,
      };
      const yrs = Math.max(0, Math.round(v.yrs));
      const end = expiry(v.y, v.m, d, yrs);
      const over = s.finalMaxYears !== null && s.finalMaxYears > 0 && yrs > s.finalMaxYears;
      return {
        head: ['Your order ends on', yrs === 0 ? 'No end date' : ymd(end)],
        alert: over ? `${s.name} sets a first term of ${finalText(s).toLowerCase()}: check the date on your copy, it may be a renewal.` : undefined,
        rows: [
          ['Longest first term in the law', finalText(s)],
          ['Can it be renewed?', s.renewal],
          ['Can it become permanent?', s.permanentPossible ? 'Yes, in some cases' : 'No'],
        ],
        note: `The date on your copy of the order controls. ${read(s)}`,
      };
    },
  }),
  violation: () => ({
    title: 'What a violation risks in your state', cta: 'Violations, arrests and contempt',
    inputs: [stateIn()],
    exemple: (v) => `Example for ${byIdx(v.st).name}`,
    run: (v) => {
      const s = byIdx(v.st);
      return {
        head: [`Violating an order in ${s.name}`, violationShort(s)],
        rows: [
          ['Penalty in the law', s.violation],
          ['Crossing a state line to violate it', `Federal crime, ${FED.interstate.cite}`],
          ['Guns after a final order against a partner', `Banned, ${FED.guns.cite}`],
        ],
        note: `${s.violationStatute}. ${read(s)} Call 911 when an order is violated.`,
      };
    },
  }),
  emergency: () => ({
    title: 'Police emergency order in your state', cta: 'Emergency orders explained',
    inputs: [stateIn()],
    exemple: (v) => `Example for ${byIdx(v.st).name}`,
    run: (v) => {
      const s = byIdx(v.st);
      return {
        head: [`Emergency order in ${s.name}`, s.emergencyDays === null ? 'Not in the statute' : `Up to ${s.emergencyDays} day${s.emergencyDays === 1 ? '' : 's'}`],
        alert: s.emergencyDays === null ? `File for a temporary order at the court: in ${s.name} the police cannot ask a judge for one at night under the protective order statute.` : undefined,
        rows: [
          ['How it works', s.emergencyOrder ?? 'No police emergency order in the protective order law'],
          ['Next step', `File for a ${s.dvOrder} before it ends`],
        ],
        note: `${read(s)} ${danger}`,
      };
    },
  }),
  tro: () => ({
    title: 'Temporary order in your state', cta: 'Temporary orders explained',
    inputs: [stateIn(), relIn(1)],
    exemple: (v) => `Example for ${byIdx(v.st).name}`,
    run: (v) => {
      const s = byIdx(v.st); const f = fitOf(s, v);
      if (f.route !== 'dv') return otherDates(s, f);
      return {
        head: [`Full hearing in ${s.name}`, hearingText(s)],
        rows: [
          ['What the law says', s.exParte],
          ['Is the other person there when it is signed?', 'No: the judge reads only your papers; both of you can speak at the full hearing'],
          ['After the hearing', `Final order: ${finalText(s).toLowerCase()}`],
        ],
        note: `${read(s)}${hearingSrc(s)}`,
      };
    },
  }),
  interstate: () => ({
    title: 'Does my order work in another state?', cta: 'Moving with a protective order',
    inputs: [stateIn('State that issued the order'), { id: 'to', label: 'State you are moving to or visiting', def: idx('NV') || 2, options: stateOpts }],
    exemple: (v) => `Example for a ${byIdx(v.st).name} order taken to ${byIdx(v.to).name}`,
    run: (v) => {
      const a = byIdx(v.st); const b = byIdx(v.to);
      return {
        head: [`Is a ${a.name} order enforced in ${b.name}?`, 'Yes'],
        rows: [
          ['Rule', `Full faith and credit, ${FED.ffc.cite}`],
          ['Registration needed first?', 'No: police must enforce it as it is'],
          ['Is the other person told you registered it?', 'Not unless you ask'],
          [`Violation in ${b.name}`, violationShort(b)],
        ],
        note: `Keep a copy of the order with you. ${FED.ffc.cite}, read on ${day(RETRIEVED)}.`,
      };
    },
  }),
  harassment: () => ({
    title: 'Civil harassment order in your state', cta: 'Civil harassment orders by state',
    inputs: [stateIn()],
    exemple: (v) => `Example for ${byIdx(v.st).name}`,
    run: (v) => {
      const s = byIdx(v.st); const f = orderFor(s, 5);
      return {
        head: [`Harassment by a non-family member in ${s.name}`, plain(f)],
        rows: [...(plain(f) !== f.name ? [['Name on the court form', f.name] as [string, string]] : []), ['Filing fee', feeText(f)], ['Final order lasts', termText(f.finalMaxYears)], ['If it involves stalking or sexual assault', `$0 (${FED.vawa.cite})`]],
        note: `${f.statute || 'No statute read for this case'}. Law checked on ${day(RETRIEVED)}.`,
      };
    },
  }),
  nocontact: () => ({
    title: 'No-contact order or protective order?', cta: 'No-contact orders explained',
    inputs: [stateIn(), relIn(), { id: 'crim', label: 'Has the person been arrested or charged?', def: 1, options: [{ value: '1', label: 'Yes, there is a criminal case' }, { value: '2', label: 'No criminal case' }] }],
    exemple: (v) => `Example for ${byIdx(v.st).name}, ${v.crim === 1 ? 'with' : 'without'} a criminal case`,
    run: (v) => {
      const s = byIdx(v.st); const f = orderFor(s, v.rel as Relation);
      const crim = v.crim === 1;
      return {
        head: [crim ? 'Two orders can protect you' : 'The order you can ask for', crim ? 'No-contact + civil order' : f.name],
        rows: [
          ['No-contact order', crim ? 'Set by the criminal judge, often at the first appearance' : 'Only once there is a criminal case'],
          ['Ends when', crim ? 'The criminal case or sentence ends' : '–'],
          ['Civil order you file yourself', f.route === 'none' ? 'None for this situation' : f.name],
          ['Civil order lasts', termText(f.finalMaxYears)],
        ],
        note: `Ask the prosecutor or victim advocate about the no-contact order. ${read(s)}`,
      };
    },
  }),
  peace: () => ({
    title: 'Peace order or protective order in Maryland?', cta: 'Maryland peace orders',
    inputs: [relIn(5)],
    exemple: (v) => `Example for ${RELATIONS[v.rel - 1].label.toLowerCase()} in Maryland`,
    run: (v) => {
      const s = byIdx(idx('MD')); const f = orderFor(s, v.rel as Relation);
      const p = otherOf(s, ['peace']);
      return {
        head: ['Order to ask for in Maryland', f.name],
        rows: [['Filing fee', feeText(f)], ['Final order lasts', termText(f.finalMaxYears)], ['Statute', f.statute]],
        note: p ? `${p.statute}. Law checked on ${day(RETRIEVED)}.` : `Law checked on ${day(RETRIEVED)}.`,
      };
    },
  }),
};

export function getSpec(kind: string, lang: string): MiniSpec {
  const f = SPECS[kind];
  if (!f) throw new Error(`mini-specs : aucun mini-simulateur « ${kind} » — à décrire dans src/lib/mini-specs.ts`);
  const spec = f(lang);
  if (!spec.inputs.some((i) => i.id === 'st')) return spec;
  // No state chosen yet: ask for it, never answer for a state the reader did not pick.
  const relVide = (v: Record<string, number>) => spec.inputs.some((i) => i.id === 'rel' && i.def === 0) && !v.rel;
  return { ...spec, exemple: (v) => (v.st && !relVide(v) ? (typeof spec.exemple === 'function' ? spec.exemple(v) : spec.exemple ?? '') : ''),
    run: (v, t) => (!v.st ? { head: ['Your answer', 'Choose your state above'], rows: [], note: danger, vide: true }
      : relVide(v) ? { head: ['Your answer', 'Choose who it is above'], rows: [], note: danger, vide: true }
      : spec.run(v, t)) };
}
export const KINDS = Object.keys(SPECS);
