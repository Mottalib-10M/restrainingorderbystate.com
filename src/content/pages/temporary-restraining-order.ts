import { definePage } from '../../lib/page-types';
import { STATES, st, idx, hearingRange, withHearing, hearingText, N_STATES } from '../../lib/engine/orders';

const HR = hearingRange();
const byDays = [...withHearing()].sort((a, b) => a.hearingWithinDays! - b.hearingWithinDays! || a.name.localeCompare(b.name));
const fastest = byDays.filter((s) => s.hearingWithinDays === HR.min).map((s) => s.name);
const slowest = byDays.filter((s) => s.hearingWithinDays === HR.max).map((s) => s.name);
const open = STATES.filter((s) => s.hearingWithinDays === null);
const list = (xs: string[]) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`);
export default definePage({
  id: 'temporary-restraining-order', group: 'guides', order: 2, slug: 'temporary-restraining-order',
  nav: 'Temporary restraining order', card: 'Signed the day you file; the hearing deadline of every state.',
  title: 'Temporary Restraining Order 2026: Hearing Deadline by State',
  description: `Temporary restraining order in 2026: granted the day you file without the other side, and how many days until the full hearing in each of the 50 states and DC.`,
  h1: 'Temporary restraining order: how long until the hearing in your state',
  intro: `A <strong>temporary restraining order</strong> (TRO, or ex parte order) is signed from your petition alone and lasts until the full hearing, which state law sets within <strong>${HR.min} to ${HR.max} days</strong>.`,
  resume: `A temporary restraining order exists because abuse cannot wait for a trial. The judge reads your sworn petition and, if it shows recent abuse or a real threat, signs an order the same day without hearing the other person. That is what “ex parte” means. Because the other side has not been heard, the law keeps the order short: it lasts until a full hearing, and the statute of each state says how soon that hearing must come. We found a fixed deadline in ${HR.n} of the ${N_STATES} jurisdictions. The shortest is ${HR.min} days, in ${list(fastest)}; the longest is ${HR.max} days, in ${list(slowest)}. ${open.length ? `${list(open.map((s) => s.name))} leave${open.length === 1 ? 's' : ''} the date to the court.` : ''} A hearing can be postponed, usually when the other person has not yet been served, and the temporary order is then extended to the new date.`,
  tool: 'tro', toolTitle: 'Hearing deadline for a temporary order',
  body: (h) => `
<h2>What a temporary restraining order can order</h2>
<p>Everything the judge believes cannot wait: no abuse, no contact, staying a set distance away from you, your home, work and school, and in many states leaving a shared home and temporary custody of children. Money questions such as support usually wait for the full hearing. The order binds the other person only after service, so the sheriff’s delivery is the real start.</p>
<h2>Temporary restraining order deadlines by state</h2>
<p>The table lists every jurisdiction whose statute fixes how soon the full hearing must be held after a temporary order, shortest first. Courts often hear cases sooner; the law sets the outer limit.</p>
<details class="plie-etats"><summary>See the list for every state and DC</summary>
${h.table(['State', 'Full hearing', 'Temporary order in the statute'], byDays.map((s) => [s.name, hearingText(s), s.exParte]), 'Hearing deadline after a temporary order', ['l', 'l', 'l'])}
</details>
<h2>When the hearing is pushed back</h2>
<p>The most common reason is that the papers were not served in time. The judge then resets the date and extends the temporary order, so you stay protected. You can also ask for more time to gather evidence or find a lawyer, and so can the other person. Ask for a written copy of the extended order before you leave the courtroom.</p>
<p>The tool below shows the same rule for Florida, where the law sets the hearing ${hearingText(st('FL')).toLowerCase()} of the temporary injunction.</p>
${h.mini('tro', { title: 'Florida: the temporary injunction', defaults: { st: idx('FL'), rel: 1 } })}
<h2>TRO in a civil lawsuit is something else</h2>
<p>Lawyers also use “temporary restraining order” for an emergency order in a business or property dispute, under the civil procedure rules. That order needs a bond and a showing of irreparable harm. A protective order against abuse needs neither, and costs nothing to file when it protects a victim of domestic violence, dating violence, sexual assault or stalking. See ${h.a('restraining-order-cost', 'what a restraining order costs')}.</p>`,
  faqs: [
    { q: 'How long does a temporary restraining order last?', a: `Until the full hearing, and no longer unless the judge extends it. State law sets the hearing within ${HR.min} to ${HR.max} days in the jurisdictions that fix a deadline. If the hearing is postponed, the temporary order is usually extended to the new date; if you do not appear, it usually ends.`, open: true },
    { q: 'Is a temporary restraining order granted without the other person?', a: 'Yes. That is the point of an ex parte order: the judge decides from your sworn petition alone, often the same day, because waiting could put you in danger. The other person gets the chance to answer at the full hearing, which is why the law keeps the temporary order short.' },
    { q: 'Can the other person contact me before they are served?', a: 'The order is not enforceable against them until they have been served or told of it by the police. Until then, keep your safety plan in place and call 911 if they come near you. Ask the clerk to send the papers to the sheriff right away, and give the best address and workplace you know.' },
  ],
  related: ['how-to-get-a-restraining-order', 'emergency-protective-order', 'how-long-does-a-restraining-order-last'],
  sources: [[`${st('CA').name}: ${st('CA').dvStatute}`, st('CA').dvStatuteUrl], [`${st('NY').name}: ${st('NY').dvStatute}`, st('NY').dvStatuteUrl], [`${st('TX').name}: ${st('TX').dvStatute}`, st('TX').dvStatuteUrl], [`${st('FL').name}: ${st('FL').dvStatute}`, st('FL').dvStatuteUrl]],
});
