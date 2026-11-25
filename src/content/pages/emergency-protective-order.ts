import { definePage } from '../../lib/page-types';
import { STATES, st, idx, emergencyStates, N_STATES, HOTLINE } from '../../lib/engine/orders';

const EM = [...emergencyStates()].sort((a, b) => a.name.localeCompare(b.name));
const none = STATES.filter((s) => s.emergencyDays === null);
// Texas's magistrate order after an arrest runs for months: it is shown apart, not in the « few days » range.
const SHORT = EM.filter((s) => s.emergencyDays! <= 14);
const LONG = EM.filter((s) => s.emergencyDays! > 14);
const maxD = Math.max(...SHORT.map((s) => s.emergencyDays!));
const minD = Math.min(...SHORT.map((s) => s.emergencyDays!));
const list = (xs: string[]) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`);
const CA = st('CA');
export default definePage({
  id: 'emergency-protective-order', group: 'guides', order: 8, slug: 'emergency-protective-order',
  nav: 'Emergency protective order', card: 'The police-requested order at night or on weekends, and how long it lasts.',
  title: 'Emergency Protective Order 2026: How Long It Lasts by State',
  description: 'Emergency protective order in 2026: the short order police get from an on-call judge at night or on weekends, how long it lasts and which states have one.',
  h1: 'Emergency protective order: protection when the court is closed',
  intro: `An <strong>emergency protective order</strong> is requested by a police officer from an on-call judge, at any hour; in most states it lasts <strong>${minD} to ${maxD} days</strong>, time enough to file for a temporary order.`,
  resume: `Abuse often happens at night or on a weekend, when the clerk’s office is closed. ${EM.length} of the ${N_STATES} jurisdictions answer that gap with an emergency order: the officer who responds to the call phones or messages a judge on duty, who can grant a short order on the spot, and the officer serves it on the other person there and then. In California it is the Emergency Protective Order: ${CA.emergencyOrder ?? ''} The emergency order is usually short, from ${minD} to ${maxD} days, because no judge has yet read a full petition${LONG.length ? `; ${list(LONG.map((s) => s.name))} ${LONG.length === 1 ? 'is the exception' : 'are the exceptions'}, with an order issued by a magistrate after an arrest that lasts up to ${Math.max(...LONG.map((s) => s.emergencyDays!))} days` : ''}. Its job is to bridge to the court: during those days you file for a temporary order, which lasts until the full hearing. ${none.length ? `In ${none.length} jurisdictions we found no police emergency order in the protective order statute; there, a judge on call or the next court day is the route, and an arrest itself often brings a no-contact condition.` : ''}`,
  tool: 'emergency', toolTitle: 'The emergency order of your state',
  body: (h) => `
<h2>How to ask for an emergency order</h2>
<p>Call 911 and tell the officer you are afraid for your safety and want an emergency protective order. You do not need forms. The officer must believe there is an immediate danger of abuse; describe what happened and any threats. The officer gives you a copy and tells you how long it lasts. Write down the officer’s name and the report number.</p>
<h2>Emergency orders by state</h2>
<details class="plie-etats"><summary>See the list for every state and DC</summary>
${h.table(['State', 'Longest duration', 'How it works'], EM.map((s) => [s.name, `${s.emergencyDays} day${s.emergencyDays === 1 ? '' : 's'}`, s.emergencyOrder ?? '']), 'Police-requested emergency orders', ['l', 'r', 'l'])}
</details>
${none.length ? `<p>No police emergency order was found in the protective order statute of ${list(none.map((s) => s.name))}.</p>` : ''}
<h2>The next morning</h2>
<p>Go to the courthouse as soon as it opens, or the self-help center, and file the petition for the regular order. Bring the emergency order: it shows the judge that police found reason to act. The ${h.a('temporary-restraining-order', 'temporary order')} then takes over until the hearing.</p>
<p>Here is the same check for Texas, where the order is called a magistrate’s order for emergency protection.</p>
${h.mini('emergency', { title: 'Texas: the emergency order after an arrest', defaults: { st: idx('TX') } })}
<h2>Planning for the gap</h2>
<p>An emergency order expires on its own. If you need somewhere to stay or help with the next steps, the ${HOTLINE.name} answers at ${HOTLINE.phone} or by text (${HOTLINE.text}).</p>`,
  faqs: [
    { q: 'Who can request an emergency protective order?', a: 'A police officer, from a judge on duty, in the states that have one. You ask the officer when they respond to a call; you do not file anything. The officer must believe you are in immediate danger. Outside those states, call the court’s after-hours line if it has one, or file as soon as the court opens.', open: true },
    { q: 'How long does an emergency protective order last?', a: `Usually a few days: from ${minD} to ${maxD} days in most states whose statute we read, often ending at a set number of court days${LONG.length ? `; the magistrate’s order in ${list(LONG.map((s) => s.name))} runs much longer` : ''}. It is meant to cover the time it takes to file for a temporary order, which then lasts until the full hearing.` },
    { q: 'Does an emergency protective order go on record?', a: 'It is entered in the police database so other officers can enforce it, and a copy goes to the court. It is not a criminal conviction. Violating it is a crime in the same way as violating any protective order.' },
  ],
  related: ['temporary-restraining-order', 'how-to-get-a-restraining-order', 'no-contact-order'],
  sources: EM.slice(0, 8).map((s) => [`${s.name}: ${s.dvStatute}`, s.dvStatuteUrl] as [string, string]),
});
