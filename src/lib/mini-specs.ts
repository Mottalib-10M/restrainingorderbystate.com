/** Calculators of the site (RECETTE §9.3), one entry per subject. MiniSim renders them all: the full tool at the top
 *  of each page and the mini-simulators inside the text. State field = 1-based index in STATES (engine).
 *  Every figure and every rule comes from lib/engine/orders.ts; no date of the day (hydration, RECETTE §17.5). */
import type { Ensuite, MiniOut, MiniSpec } from './mini-types';
import {
  STATES, byIdx, idx, orderFor, usualHearing, addWeekdays, feeText, fitTerm, termText, hearingText, expiry, addDays, ymd, RETRIEVED, FED, HOTLINE, RELATIONS,
  otherOf, violationShort, type Relation, finalText, usualHearingSource } from './engine/orders';
import { day } from './fmt';
import P from '../data/params-2026.json';

/** The one example person of the site (params-2026.json `exemple`, MASTERFACTORY §9.3): filing date and order length. */
const EX = P.exemple.valeurs;

const stateOpts = STATES.map((s, i) => ({ value: String(i + 1), label: s.name }));
/** Empty by default (`choisir`, trame 2026-11-25) and remembered from page to page (mini-etat.ts); the six most
 *  populous states as quick buttons. */
export const STATE_KEY = 'robs-state';
const RAPIDES = ['CA', 'TX', 'FL', 'NY', 'PA', 'IL'].map((c) => String(idx(c)));
const stateIn = (label = 'Your state', id = 'st', remember: string | undefined = STATE_KEY) => ({ id, label, def: 0, choisir: 'Choose your state', options: stateOpts, rapides: RAPIDES, remember });
const hearingSrc = (s: ReturnType<typeof byIdx>) => (s.hearingWithinDays === null && !s.hearingUsualDays ? ` ${usualHearingSource()}; ${s.name}'s own deadline was not read at an official source.` : '');
// Trame 2026-11-25 : la loi et sa date de lecture vont dans le repli « Sources » sous le résultat (testeurs : 3/3 au tour 10).
// Testeurs naïfs du 2026-11-25 : « Spouse, partner or ex » préchoisi était gardé par erreur. La personne décide de
// l'ordre : choix vide (`choisir`, 5 boutons), retenu d'une page à l'autre. `def` > 0 : page qui donne la personne (peace order).
const relIn = (def = 0) => ({ id: 'rel', label: 'The person you need protection from', def, ...(def === 0 ? { choisir: 'Choose who it is' } : {}), options: RELATIONS.map((r) => ({ value: String(r.value), label: r.label })), remember: 'robs-person' });
const MONTH_OPTS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map((m, i) => ({ value: String(i + 1), label: m }));
// Day and length as lists, not typed numbers (check-layout's hydration test clicks the first number field, which can sit
// in a folded worked example — factory defect noted in RAPPORT-CONSTRUCTION; a list is also easier on a phone).
const DAY_OPTS = Array.from({ length: 31 }, (_, i) => ({ value: String(i + 1), label: String(i + 1) }));
const YRS_OPTS = [...Array.from({ length: 10 }, (_, i) => i + 1), 15, 20, 25, 30, 50, 99].map((y) => ({ value: String(y), label: `${y} year${y === 1 ? '' : 's'}` }));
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
    ['Name on the court form', f.name] as [string, string], ['Final order lasts', fitTerm(f)] as [string, string],
  ],
  note: f.route === 'none' ? danger : undefined,
  sources: f.route === 'none' ? undefined : read(s, f.statute),
  ensuite: fileNext(s, f),
});
const danger = `In danger now: call 911. Hotline ${HOTLINE.phone}, ${HOTLINE.text}.`;
// Trame 2026-11-27 (D) : une étape suivante sous chaque résultat, tirée de ce que le site a lu (court du state, ordre
// non conjugal déposé au tribunal du comté, police quand aucun ordre civil n'existe). Jamais une démarche devinée.
const HOW: [string, string] = ['How to file, step by step →', '/en/how-to-get-a-restraining-order/'];
const FILE = { texte: 'Ask the court clerk for the petition forms, fill them in and file them: the forms are free at the court.', lien: HOW };
const fileNext = (s: ReturnType<typeof byIdx>, f: ReturnType<typeof orderFor>): Ensuite =>
  f.route === 'none' ? { texte: `Report it to the police, or ask the court clerk in ${s.name} which order fits your case.` }
    : f.route === 'other' ? { texte: `File the petition at your county court in ${s.name}: the clerk tells you which division and gives you the forms.`, lien: HOW }
      : { texte: 'File the petition with the court clerk in your county: the judge can sign a temporary order the day you file.', lien: HOW };

const SPECS: Record<string, (lang: string) => MiniSpec> = {
  finder: () => ({
    title: 'Which protective order, and what it takes in your state', cta: 'How to file, step by step',
    inputs: [stateIn(), relIn()], ensuite: FILE,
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
          ['Final order lasts', fitTerm(f)],
        ],
        // Hearing deadline and court were read for the abuse order only: not repeated for another order.
        details: [
          ...(f.route === 'dv' ? [['Full hearing', hearingText(s)] as [string, string]] : []),
          ['Where to file', f.route === 'dv' ? s.court : 'Your county court; the clerk tells you which division'],
        ],
        note: danger,
        sources: `${read(s, f.route === 'other' ? f.statute : s.dvStatute)}${f.route === 'dv' ? hearingSrc(s) : ''}`,
        ensuite: fileNext(s, f),
      };
    },
  }),
  cost: () => ({
    title: 'What filing a protective order costs in your state', cta: 'Every fee, state by state',
    inputs: [stateIn(), relIn()], ensuite: FILE,
    exemple: (v) => `Example for ${RELATIONS[v.rel - 1].label.toLowerCase()} in ${byIdx(v.st).name}`,
    run: (v) => {
      const s = byIdx(v.st); const f = orderFor(s, v.rel as Relation);
      return {
        head: [`Filing fee in ${s.name}`, feeText(f)],
        rows: [
          ['Order', f.name],
          ['Serving the papers', f.vawaFree ? '$0: the sheriff serves them' : 'Sheriff or server fee, set locally'],
          ['Lawyer', 'Not required: forms are free at the court'],
          ['Why it costs this', f.vawaFree ? `Federal grant law (${FED.vawa.cite})` : f.feeNote || 'Court fee schedule'],
        ],
        sources: `${f.route === 'dv' ? s.dvFeeSource : f.statute}. Law checked on ${day(RETRIEVED)}.`,
        ensuite: f.fee !== 0 && f.route !== 'none' ? { texte: 'If you cannot pay, ask the clerk for a fee waiver form and file it with your petition.', lien: HOW } : fileNext(s, f),
      };
    },
  }),
  timeline: () => ({
    title: 'Your protective order timeline', cta: 'What happens at each step',
    // Trame 2026-11-27 (défaut 43) : la date d'exemple part d'aujourd'hui (tour 11 : « Dec 1 2026 » prérempli).
    inputs: [stateIn(), relIn(), { id: 'm', label: 'Month you file', def: EX.m, options: MONTH_OPTS, dateExemple: { joursAvant: 0, partie: 'm' } }, { id: 'd', label: 'Day', def: EX.d, options: DAY_OPTS, dateExemple: { joursAvant: 0, partie: 'j' } }, { id: 'y', label: 'Year', def: EX.y, options: YEAR_OPTS, dateExemple: { joursAvant: 0, partie: 'a' } }],
    ensuite: FILE,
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
        note: 'Deadlines are the outer limits the law sets; many courts hear cases sooner.',
        sources: `${read(s)}${hearingSrc(s)}`,
        ensuite: fileNext(s, f),
      };
    },
  }),
  expiry: () => ({
    title: 'When does my protective order end?', cta: 'How long orders last in each state',
    // Testeurs naïfs du 2026-11-25 : une date d'octroi pré-remplie passait pour la leur, avant même d'avoir un ordre.
    // The person changes the answer only before the order exists (which order, how long); a copy in hand has its date.
    inputs: [stateIn(), { ...relIn(), showIf: (v: Record<string, number>) => v.have !== 2 }, { id: 'have', label: 'Do you already have a final order?', def: 1, options: [{ value: '1', label: 'Not yet' }, { value: '2', label: 'Yes, I have a copy' }] },
      { id: 'm', label: 'Month granted', def: EX.m, options: MONTH_OPTS, showIf: has }, { id: 'd', label: 'Day', def: EX.d, options: DAY_OPTS, showIf: has }, { id: 'y', label: 'Year granted', def: EX.y, options: YEAR_OPTS, showIf: has },
      { id: 'yrs', label: 'Length written on the order', def: EX.yrs, options: YRS_OPTS, help: 'Look for “expires” or “in effect until” on your copy', showIf: has }],
    ensuite: FILE,
    exemple: (v) => (v.have === 2 ? `Example for a ${v.yrs}-year order granted ${ymd({ y: v.y, m: v.m, d: v.d })} in ${byIdx(v.st).name}` : `Showing ${byIdx(v.st).name}`),
    run: (v) => {
      const s = byIdx(v.st); const d = Math.min(Math.max(Math.round(v.d) || 1, 1), 31);
      const f = fitOf(s, v);
      if (v.have !== 2 && f.route !== 'dv') return { ...otherDates(s, f), head: [`${plain(f)} in ${s.name} can last`, f.route === 'none' ? 'No separate civil order' : fitTerm(f)], vide: true };
      if (v.have !== 2) return {
        vide: true,
        head: [`A final order in ${s.name} can last`, finalText(s)],
        rows: [['Can it be renewed?', s.renewal], ['Can it become permanent?', s.permanentPossible ? 'Yes, in some cases' : 'No'], ['Already have one?', 'Answer “Yes, I have a copy” to see its end date']],
        note: 'The judge writes the length on the order.',
        sources: read(s),
        ensuite: fileNext(s, f),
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
        note: 'The date on your copy of the order controls.',
        sources: read(s),
        ensuite: yrs === 0 ? { texte: 'Keep a copy of the order with you.' } : { texte: `Before ${ymd(end)}, ask the clerk of the court that issued it whether and how it can be renewed.` },
      };
    },
  }),
  violation: () => ({
    title: 'What a violation risks in your state', cta: 'Violations, arrests and contempt',
    inputs: [stateIn()], ensuite: { texte: 'Call 911 when an order is violated.' },
    exemple: (v) => `Example for ${byIdx(v.st).name}`,
    run: (v) => {
      const s = byIdx(v.st);
      return {
        head: [`Violating an order in ${s.name}`, violationShort(s)],
        rows: [
          ['Penalty in the law', s.violation],
          ['Crossing a state line to violate it', `Federal crime (${FED.interstate.cite})`],
          ['Guns after a final order against a partner', `Banned (${FED.guns.cite})`],
        ],
        sources: `${s.violationStatute}. ${read(s)}`,
      };
    },
  }),
  emergency: () => ({
    title: 'Police emergency order in your state', cta: 'Emergency orders explained',
    inputs: [stateIn()], ensuite: FILE,
    exemple: (v) => `Example for ${byIdx(v.st).name}`,
    run: (v) => {
      const s = byIdx(v.st);
      return {
        head: [`Emergency order in ${s.name}`, s.emergencyDays === null ? 'Not in the statute' : `Up to ${s.emergencyDays} day${s.emergencyDays === 1 ? '' : 's'}`],
        alert: s.emergencyDays === null ? `File for a temporary order at the court: in ${s.name} the police cannot ask a judge for one at night under the protective order statute.` : undefined,
        rows: [
          ['How it works', s.emergencyOrder ?? 'No police emergency order in the protective order law'],
        ],
        note: danger,
        sources: read(s),
        ensuite: { texte: `File for a ${s.dvOrder} with the court clerk in your county${s.emergencyDays === null ? '' : ' before the emergency order ends'}.`, lien: HOW },
      };
    },
  }),
  tro: () => ({
    title: 'Temporary order in your state', cta: 'Temporary orders explained',
    inputs: [stateIn(), relIn()], ensuite: FILE,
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
        sources: `${read(s)}${hearingSrc(s)}`,
        ensuite: fileNext(s, f),
      };
    },
  }),
  interstate: () => ({
    title: 'Does my order work in another state?', cta: 'Moving with a protective order',
    inputs: [stateIn('State that issued the order'), stateIn('State you are moving to or visiting', 'to', undefined)],
    ensuite: { texte: 'Keep a copy of the order with you: police in the other state enforce it as it is.' },
    exemple: (v) => `Example for a ${byIdx(v.st).name} order taken to ${byIdx(v.to).name}`,
    run: (v) => {
      const a = byIdx(v.st); const b = byIdx(v.to);
      return {
        head: [`Is a ${a.name} order enforced in ${b.name}?`, 'Yes'],
        rows: [
          ['Rule', `Full faith and credit (${FED.ffc.cite})`],
          ['Registration needed first?', 'No: police must enforce it as it is'],
          ['Is the other person told you registered it?', 'Not unless you ask'],
          [`Violation in ${b.name}`, violationShort(b)],
        ],
        sources: `${FED.ffc.cite}, read on ${day(RETRIEVED)}.`,
      };
    },
  }),
  harassment: () => ({
    title: 'Civil harassment order in your state', cta: 'Civil harassment orders by state',
    inputs: [stateIn()], ensuite: FILE,
    exemple: (v) => `Example for ${byIdx(v.st).name}`,
    run: (v) => {
      const s = byIdx(v.st); const f = orderFor(s, 5);
      return {
        head: [`Harassment by a non-family member in ${s.name}`, plain(f)],
        // Tour 11 : « $0 » répété quand le prix est déjà $0 → la ligne n'apparaît que pour un ordre payant.
        // Ohio : Ohio Rev. Code § 2903.214(C)(1), lu le 2026-11-27 (reports/sources-2026-11-27) : menacing by stalking
        // (§ 2903.211) OU une infraction sexuelle suffit (testeurs du tour 11, 3/3, nom officiel trompeur).
        alert: s.code === 'OH' && f.route === 'other' ? 'Despite its name, this order does not need a sexual offense: stalking alone (menacing by stalking) is enough.' : undefined,
        rows: [...(plain(f) !== f.name ? [['Name on the court form', f.name] as [string, string]] : []), ['Filing fee', feeText(f)], ['Final order lasts', fitTerm(f)], ...(f.fee === 0 || f.route === 'none' ? [] : [['If it involves stalking or sexual assault', `$0 (${FED.vawa.cite})`] as [string, string]])],
        sources: `${f.statute || 'No statute read for this case'}. Law checked on ${day(RETRIEVED)}.`,
        ensuite: fileNext(s, f),
      };
    },
  }),
  nocontact: () => ({
    title: 'No-contact order or protective order?', cta: 'No-contact orders explained',
    ensuite: FILE,
    inputs: [stateIn(), relIn(), { id: 'crim', label: 'Has the person been arrested or charged?', def: 0, choisir: 'Choose one', options: [{ value: '1', label: 'Yes, there is a criminal case' }, { value: '2', label: 'No criminal case' }] }],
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
          ['Civil order lasts', fitTerm(f)],
        ],
        sources: read(s),
        ensuite: crim ? { texte: 'Ask the prosecutor or victim advocate about the no-contact order.' } : fileNext(s, f),
      };
    },
  }),
  peace: () => ({
    title: 'Peace order or protective order in Maryland?', cta: 'Maryland peace orders',
    inputs: [relIn(5)], ensuite: FILE,
    exemple: (v) => `Example for ${RELATIONS[v.rel - 1].label.toLowerCase()} in Maryland`,
    run: (v) => {
      const s = byIdx(idx('MD')); const f = orderFor(s, v.rel as Relation);
      const p = otherOf(s, ['peace']);
      return {
        head: ['Order to ask for in Maryland', f.name],
        rows: [['Filing fee', feeText(f)], ['Final order lasts', fitTerm(f)]],
        ensuite: fileNext(s, f),
        sources: `${f.statute}${p && p.statute !== f.statute ? `; ${p.statute}` : ''}. Law checked on ${day(RETRIEVED)}.`,
      };
    },
  }),
};

/** Same pattern as scripts/check-simulateurs.py (CITATION): a statute citation in a result line. */
export const CITE = /§\s*\d|\bU\.S\.C\.|\b[A-Z][a-z]{1,4}\.\s*(?:Stat|Code|Fam\.\s*Code)\.?\s|\bs\.\s*\d+\(\d|\b(?:[Aa]rt\.|Article)\s*\d/;
/** A line of state data without its citations in brackets (« … class 1 misdemeanor (A.R.S. § 13-2810) »): the words
 *  stay in the result, the citations go to « Sources » (trame 2026-11-25, §17.3; testeurs : lois sous chaque résultat). */
export function sansCite(x: string): [string, string[]] {
  const cites: string[] = [];
  const t = x.replace(/\s*\(((?:[^()]|\([^()]*\))*)\)/g, (m, dedans: string) => (CITE.test(dedans) ? (cites.push(dedans), '') : m))
    .replace(/\s+([.;,:])/g, '$1').replace(/[;,:]\s*$/, '').trim();
  return [t || 'Set in the law (Sources)', cites];
}
const nettoyer = (out: MiniOut): MiniOut => {
  const cites: string[] = [];
  // A citation inside the sentence (7 lines of the 51 states, « … the amount in § 22-3571.01 »): the whole line goes to
  // « Sources », the result says where it is.
  const lignes = (rows: Array<[string, string]>) => rows.map(([l, x]): [string, string] => { const [t, c] = sansCite(x); if (CITE.test(t)) { cites.push(`${l}: ${x}`); return [l, 'Set in the law (Sources)']; } cites.push(...c); return [l, t]; });
  const rows = lignes(out.rows);
  const details = Array.isArray(out.details) ? lignes(out.details) : out.details;
  const extra = [...new Set(cites)].filter((c) => !out.sources?.includes(c));
  return { ...out, rows, details, sources: [out.sources, extra.length ? `Also cited: ${extra.join('; ')}.` : ''].filter(Boolean).join(' ') || undefined };
};


/** Une spec par sujet et langue, toujours le même objet (2026-11-27, défauts 34, 37 : un objet neuf à chaque rendu
 *  relançait l'effet de useMiniEtat). MiniSim la mémoïse aussi : un site qui garde son ancien getSpec reste couvert. */
const DEJA = new Map<string, MiniSpec>();
export function getSpec(kind: string, lang: string): MiniSpec {
  const f = SPECS[kind];
  if (!f) throw new Error(`mini-specs : aucun mini-simulateur « ${kind} » — à décrire dans src/lib/mini-specs.ts`);
  const k = `${kind}|${lang}`;
  if (!DEJA.has(k)) {
    const spec = f(lang);
    DEJA.set(k, { ...spec, run: (v, t) => nettoyer(spec.run(v, t)) });
  }
  return DEJA.get(k)!;
}
/** Sujets décrits (tests/trame-2026-11-26c.test.ts : chaque spec part de params.exemple). */
export const KINDS = () => Object.keys(SPECS);
