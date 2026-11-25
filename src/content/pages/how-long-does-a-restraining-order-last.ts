import { definePage } from '../../lib/page-types';
import { STATES, st, idx, termText, termGroups, noEndStates, permanentStates, N_STATES, finalText } from '../../lib/engine/orders';

const TG = termGroups();
const list = (xs: string[]) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`);
const sorted = [...STATES].sort((a, b) => a.name.localeCompare(b.name));
export default definePage({
  id: 'how-long-does-a-restraining-order-last', group: 'guides', order: 3, slug: 'how-long-does-a-restraining-order-last',
  nav: 'How long a restraining order lasts', card: 'First term, renewal and permanent orders, state by state, with your end date.',
  title: 'Restraining Order Length 2026: How Long It Lasts by State',
  description: 'How long does a restraining order last in 2026? The first term of a final order in each state and DC, renewal rules, permanent orders and your end date.',
  h1: 'How long does a restraining order last? Every state’s term',
  intro: `A temporary order lasts until the hearing; a final <strong>restraining order lasts</strong> as long as the judge sets within the state’s cap, most often <strong>${TG[0][0].toLowerCase()}</strong> (${TG[0][1].length} jurisdictions), and it can be renewed.`,
  resume: `There are two clocks. The temporary order runs only until the full hearing, a matter of days or weeks. The final order runs for a term the judge writes on it, within a maximum set by the state statute. We read that maximum in all ${N_STATES} jurisdictions: ${list(TG.map(([t, s]) => `${t.toLowerCase()} in ${s.length}`))}. ${noEndStates().length} jurisdictions issue final orders with no end date as the rule. Almost every state lets you ask for a renewal before the order expires, and ${permanentStates().length} allow an order to become permanent, either from the start or on renewal. The end date that counts is the one printed on your copy; the calculator works it out from the day the order was granted and the length written on it, and warns you when that length is longer than your state’s first term.`,
  tool: 'expiry', toolTitle: 'Your order’s end date',
  body: (h) => `
<h2>How long a restraining order lasts, state by state</h2>
<p>The first term below is the longest a judge can set at the first final hearing. Renewal rules say what happens next.</p>
<details class="plie-etats"><summary>See the list for every state and DC</summary>
${h.table(['State', 'First term of a final order', 'Renewal'], sorted.map((s) => [s.name, finalText(s), s.renewal]), 'Final protective orders: first term and renewal', ['l', 'l', 'l'])}
</details>
<h2>Renewing before it runs out</h2>
<p>Ask for the renewal before the end date: once an order has expired, most states treat a new request as a new case, with a new petition and a new temporary order. In several states you do not have to show new abuse, only that you still fear it. File with the same court, bring a copy of the order, and keep the end date in your phone calendar a month ahead.</p>
<p>Here is the same calculation for a five-year California order granted in March 2023.</p>
${h.mini('expiry', { title: 'Example: a California partner order granted in 2023', defaults: { st: idx('CA'), rel: 1, have: 2, y: 2023, m: 3, d: 10, yrs: 5 } })}
<h2>Can a restraining order be ended early?</h2>
<p>Only by the judge. Either side can ask the court to change or end the order, and the judge decides after a hearing. The protected person cannot end it alone by agreeing to contact: in most states the restrained person can still be arrested for a violation even if you invited them, because the order is the court’s, not yours. If you want contact to resume, ask the court to modify the order first.</p>
<h2>Orders that never end</h2>
<p>${list(noEndStates().map((s) => s.name))} issue${noEndStates().length === 1 ? 's' : ''} final orders that stay in force until a court lifts them. Elsewhere a permanent order comes on renewal, after a finding that the risk continues. See ${h.a('order-of-protection', 'orders of protection')} for how an order follows you when you move.</p>`,
  faqs: [
    { q: 'Does a restraining order expire automatically?', a: 'Yes, on the date written on it, unless it was issued with no end date. Nothing is sent to remind you. If you still need protection, ask the same court to renew it before that date; after it lapses, most states require a new petition. The calculator gives the date from your copy.', open: true },
    { q: 'Does the time under a temporary order count toward the final term?', a: 'No. The final term starts on the date the final order is granted, or in some states the date it is served, and the weeks under the temporary order are not deducted. Read the start and end dates printed on the final order: they are the ones that count.' },
    { q: 'Can a restraining order be made permanent?', a: `In ${permanentStates().length} jurisdictions, yes: some issue orders without an end date, others make an order permanent on renewal when the judge finds the risk continues. Elsewhere each renewal sets a new term. Check the renewal column of the table for your state.` },
    { q: 'Does the order end if we get back together?', a: 'No. Only the court can change or end the order, even if both of you want contact. The restrained person can be arrested for contacting you while the order is in force. Ask the court to modify or dismiss it first; an advocate can help you think through your safety before you do.' },
  ],
  related: ['temporary-restraining-order', 'violating-a-restraining-order', 'order-of-protection'],
  sources: [[`${st('CA').name}: ${st('CA').dvStatute}`, st('CA').dvStatuteUrl], [`${st('NJ').name}: ${st('NJ').dvStatute}`, st('NJ').dvStatuteUrl], [`${st('TX').name}: ${st('TX').dvStatute}`, st('TX').dvStatuteUrl], [`${st('NY').name}: ${st('NY').dvStatute}`, st('NY').dvStatuteUrl]],
});
