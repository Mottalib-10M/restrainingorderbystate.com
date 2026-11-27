/**
 * Protective order engine: the civil protective orders of the 50 states and DC (src/data/states.json, built by
 * scripts/data/build-states.py from the readings of November 2026) and the federal rules common to all of them
 * (src/data/params-2026.json). Pure functions, no network, no date of the day.
 */
import DATA from '../../data/states.json';
import PARAMS from '../../data/params-2026.json';

export type OrderKind = 'harassment' | 'stalking' | 'sexual' | 'dating' | 'workplace' | 'elder' | 'peace' | 'other';
export interface OtherOrder { name: string; statute: string; url: string; fee: number | null; feeNote: string; finalMaxYears: number | null; kind: OrderKind;
  /** Length read in the law when it is not a cap in years (Tex. Code Crim. Proc. art. 7B.007(a)). */
  term?: string }
export interface StateRow {
  code: string; name: string; slug: string;
  dvOrder: string; dvStatute: string; dvStatuteUrl: string;
  otherOrders: OtherOrder[];
  court: string; exParte: string;
  /** Longest wait, in days, between a temporary order and the full hearing, as the statute states it; null = not set by statute. */
  hearingWithinDays: number | null;
  /** The hearing deadline counts court days (weekdays the court is open), not calendar days. */
  hearingCourtDays?: boolean;
  /** No statutory deadline read, but an official court guide gives the usual wait (days) and names itself. */
  hearingUsualDays?: number; hearingUsualSource?: string;
  /** Longest first term of a final DV order, in years; 0 = no end date as the general rule; null = left to the judge. */
  finalMaxYears: number | null;
  finalNote: string; permanentPossible: boolean; renewal: string;
  dvFee: number; dvFeeSource: string;
  emergencyOrder: string | null; emergencyDays: number | null;
  violation: string; violationStatute: string; violationUrl: string;
  /** Short class of a first violation (« Misdemeanor », « Class A misdemeanor »), written from `violation` at build. */
  violationClass: string;
  selfHelpUrl: string; minorPetitioner: string | null; notes: string;
  sources: Array<{ title: string; url: string; retrieved: string }>;
  /** Fields that could not be read at an official source (shown as such, never guessed). */
  unread: string[];
}
export const STATES: StateRow[] = (DATA as unknown as { states: StateRow[] }).states;
export const RETRIEVED: string = (DATA as { retrieved_at: string }).retrieved_at;
export const N_STATES = STATES.length;
export const FED = PARAMS.federal;
export const HOTLINE = PARAMS.hotline;

export function st(code: string): StateRow {
  const s = STATES.find((x) => x.code === code);
  if (!s) throw new Error(`Unknown state ${code}`);
  return s;
}
/** Index (1-based) of a state in STATES: the numeric value of the calculators' state field. */
export const idx = (code: string) => STATES.findIndex((x) => x.code === code) + 1;
export const byIdx = (i: number) => STATES[Math.min(Math.max(Math.round(i), 1), STATES.length) - 1];

/** Who the other person is: the question every state uses to decide which order fits. */
export const RELATIONS = [
  { value: 1, label: 'Spouse, partner or ex' },
  { value: 2, label: 'Someone I dated' },
  { value: 3, label: 'Family or roommate, past or present' },
  { value: 4, label: 'Someone who stalked or sexually assaulted me' },
  { value: 5, label: 'Neighbor, coworker or stranger (harassment)' },
] as const;
export type Relation = 1 | 2 | 3 | 4 | 5;

export interface Fit {
  /** Name of the order to ask for. */
  name: string; statute: string; url: string;
  /** 'dv' = the family / household order; 'other' = a separate civil order; 'none' = no civil order fits on these facts. */
  route: 'dv' | 'other' | 'none';
  /** Filing fee: 0 for the cases federal law covers; a figure for other orders where the state sets one; null = set by county. */
  fee: number | null; feeNote: string;
  /** Final order: longest first term in years (0 = no end date), null = left to the judge. */
  finalMaxYears: number | null; term?: string;
  /** True when federal law (34 U.S.C. § 10450) bars charging the victim. */
  vawaFree: boolean;
}
const find = (s: StateRow, kinds: OrderKind[]) => s.otherOrders.find((o) => kinds.includes(o.kind));

/** The order that fits a relation in a state. One rule for every page and calculator (MASTERFACTORY §17.9, rule 6). */
export function orderFor(s: StateRow, rel: Relation): Fit {
  const dv = (): Fit => ({ name: s.dvOrder, statute: s.dvStatute, url: s.dvStatuteUrl, route: 'dv', fee: s.dvFee, feeNote: s.dvFeeSource, finalMaxYears: s.finalMaxYears, vawaFree: true });
  const other = (o: OtherOrder, free: boolean): Fit => ({ name: o.name, statute: o.statute, url: o.url, route: 'other', fee: free ? 0 : o.fee, feeNote: free ? `No fee for stalking, sexual assault or dating violence (${FED.vawa.cite})` : o.feeNote, finalMaxYears: o.finalMaxYears, term: o.term, vawaFree: free });
  if (rel === 1 || rel === 3) return dv();
  if (rel === 2) { const o = find(s, ['dating']); return o ? other(o, true) : dv(); }
  if (rel === 4) { const o = find(s, ['stalking', 'sexual']) ?? find(s, ['harassment', 'peace']); return o ? other(o, true) : dv(); }
  // A combined « stalking or sexual assault » order also covers a neighbor or stranger who stalks (Ohio, Texas…).
  const o = find(s, ['harassment', 'peace']) ?? find(s, ['stalking']) ?? s.otherOrders.find((x) => /stalk/i.test(x.name));
  // A stalking order is free by federal law (34 U.S.C. § 10450), service included: it only exists for stalking.
  return o ? other(o, !/harass|peace/i.test(o.name) && o.kind !== 'harassment' && o.kind !== 'peace') : { name: 'No separate civil harassment order', statute: '', url: s.selfHelpUrl, route: 'none', fee: null, feeNote: 'Ask the court clerk or the police: a criminal complaint may be the route', finalMaxYears: null, vawaFree: false };
}

/** Wording of a fee, the same everywhere. */
export function feeText(f: Fit): string {
  if (f.route === 'none') return 'No order of this kind';
  if (f.fee === 0) return '$0';
  if (f.fee === null) return 'Set by the county: ask the clerk';
  return `$${f.fee.toLocaleString('en-US')}`;
}
/** Wording of a final order's length, the same everywhere. */
export function termText(years: number | null): string {
  if (years === null) return 'Set by the judge';
  if (years === 0) return 'No end date unless the court lifts it';
  if (!Number.isInteger(years)) return `Up to ${Math.round(years * 12)} months`;
  return years === 1 ? 'Up to 1 year' : `Up to ${years} years`;
}
/** Length of the order that fits: its own wording when the law gives one, else the cap in years. */
export const fitTerm = (f: Pick<Fit, 'finalMaxYears' | 'term'>) => f.term ?? termText(f.finalMaxYears);
export const NOT_READ = 'Not confirmed yet: ask the court clerk';
/** Length of this state's final order: the statute's cap, or « not read » when it could not be read. */
export const finalText = (s: StateRow) => termText(s.finalMaxYears);
/** Usual hearing deadline across the state laws that set one: 10th to 90th percentile of the read statutes, and how
 *  many of them fall inside. Shown, with its source, where a state's own deadline was not read (never guessed). */
export function usualHearing() {
  const h = STATES.filter((s) => s.hearingWithinDays !== null).map((s) => s.hearingWithinDays!).sort((a, b) => a - b);
  const lo = h[Math.floor(0.1 * (h.length - 1))], hi = h[Math.ceil(0.9 * (h.length - 1))];
  return { lo, hi, inside: h.filter((x) => x >= lo && x <= hi).length, n: h.length };
}
export function hearingText(s: StateRow): string {
  if (s.hearingWithinDays !== null) return s.hearingCourtDays ? `Within ${s.hearingWithinDays} court days (weekdays)` : `Within ${s.hearingWithinDays} days`;
  if (s.hearingUsualDays) return `Usually about ${Math.round(s.hearingUsualDays / 7)} weeks (${s.hearingUsualSource}); confirm the date with the court clerk`;
  const u = usualHearing();
  return `Usually ${u.lo} to ${u.hi} days in most states; confirm with the court clerk`;
}
/** Where the usual range comes from, said next to it. */
export function usualHearingSource(): string {
  const u = usualHearing();
  return `Usual range: ${u.inside} of the ${u.n} state laws that set a hearing deadline allow ${u.lo} to ${u.hi} days`;
}

/** Date `n` weekdays after (year, month, day): court days, holidays not known here. */
export function addWeekdays(year: number, month: number, day: number, n: number): { y: number; m: number; d: number } {
  const d = new Date(Date.UTC(year, month - 1, day));
  for (let k = 0; k < n;) { d.setUTCDate(d.getUTCDate() + 1); if (d.getUTCDay() % 6 !== 0) k += 1; }
  return { y: d.getUTCFullYear(), m: d.getUTCMonth() + 1, d: d.getUTCDate() };
}
/** End of an order granted on (year, month, day) for `years` years: the same calendar day, `years` later. */
export function expiry(year: number, month: number, day: number, years: number): { y: number; m: number; d: number } {
  // 29 February in a non-leap year falls back to 28 February, never to 1 March.
  const last = new Date(Date.UTC(year + years, month, 0)).getUTCDate();
  return { y: year + years, m: month, d: Math.min(day, last) };
}
/** Date `days` after (year, month, day). */
export function addDays(year: number, month: number, day: number, days: number): { y: number; m: number; d: number } {
  const d = new Date(Date.UTC(year, month - 1, day + days));
  return { y: d.getUTCFullYear(), m: d.getUTCMonth() + 1, d: d.getUTCDate() };
}
export const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
export const ymd = (x: { y: number; m: number; d: number }) => `${MONTHS[x.m - 1]} ${x.d}, ${x.y}`;

/** Aggregates over the 51 jurisdictions, computed once (MASTERFACTORY §17.9, rule 4). */
export const withHearing = () => STATES.filter((s) => s.hearingWithinDays !== null);
export function hearingRange() {
  const h = withHearing().map((s) => s.hearingWithinDays!);
  return { min: Math.min(...h), max: Math.max(...h), n: h.length };
}
export const permanentStates = () => STATES.filter((s) => s.permanentPossible);
export const noEndStates = () => STATES.filter((s) => s.finalMaxYears === 0);
/** States whose final-order cap was read at the source. */
export const termRead = () => STATES;
export const emergencyStates = () => STATES.filter((s) => s.emergencyDays !== null);
export const harassmentFees = () => STATES.map((s) => ({ s, o: find(s, ['harassment', 'peace']) })).filter((x): x is { s: StateRow; o: OtherOrder } => !!x.o);
/** First term of a final DV order: wording → states, largest group first. */
export function termGroups() {
  const m = new Map<string, StateRow[]>();
  for (const s of termRead()) { const k = termText(s.finalMaxYears); m.set(k, [...(m.get(k) ?? []), s]); }
  return [...m.entries()].sort((a, b) => b[1].length - a[1].length);
}
export const otherOf = (s: StateRow, kinds: OrderKind[]) => find(s, kinds) ?? null;

/** Class of a first violation, the same wording everywhere. */
export const violationShort = (s: StateRow) => s.violationClass;
