import { definePage } from '../../lib/page-types';
import { STATES, st, idx, FED, harassmentFees, orderFor, feeText, N_STATES } from '../../lib/engine/orders';

const HF = harassmentFees();
const priced = HF.filter((x) => x.o.fee !== null && x.o.fee > 0).sort((a, b) => b.o.fee! - a.o.fee!);
const free = HF.filter((x) => x.o.fee === 0);
const county = HF.filter((x) => x.o.fee === null);
const sorted = [...STATES].sort((a, b) => a.name.localeCompare(b.name));
const usd = (n: number) => `$${n.toLocaleString('en-US')}`;
export default definePage({
  id: 'restraining-order-cost', group: 'guides', order: 4, slug: 'restraining-order-cost',
  nav: 'Restraining order cost', card: 'Free for abuse cases; the harassment-order fee where a state sets one.',
  title: 'Restraining Order Cost 2026: $0 for Abuse, Fees by State',
  description: 'Restraining order cost in 2026: $0 for domestic violence, dating violence, sexual assault and stalking, and harassment order fees in each state and DC.',
  h1: 'How much does a restraining order cost? $0 in most cases',
  intro: `A <strong>restraining order</strong> against abuse, dating violence, sexual assault or stalking <strong>costs nothing</strong> to file or serve; a court fee can apply only to harassment orders between people with no such link${priced.length ? `, up to <strong>${usd(priced[0].o.fee!)}</strong> in ${priced[0].s.name}` : ''}.`,
  resume: `The cost question has a federal answer. Under ${FED.vawa.cite}, a state, county or city loses its Violence Against Women Act grants unless it certifies that victims of domestic violence, dating violence, sexual assault or stalking do not pay to file, issue, register, modify, enforce, dismiss or serve a protection order. In practice that makes these orders free in every state, including service by the sheriff. The fee that remains is for orders outside those four cases: harassment by a neighbor, a coworker or a stranger. We read a separate order of that kind in ${HF.length} of the ${N_STATES} jurisdictions. ${priced.length} set a filing fee in the statute or the court’s fee schedule, ${free.length} charge nothing, and in ${county.length} the amount is set locally. Even then, a fee waiver is open to anyone who cannot pay, and the fee often drops to zero when the harassment includes violence, threats or stalking. A lawyer is never required.`,
  tool: 'cost', toolTitle: 'What filing costs in your state',
  body: (h) => `
<h2>What is free under federal law</h2>
<p>${FED.vawa.cite} covers more than the filing fee. It reaches every cost tied to the order: issuing it, registering it in another county or state, changing it, enforcing it, dismissing it and serving it on the other person, as well as witness subpoenas. It applies to orders that protect victims of domestic violence, dating violence, sexual assault and stalking, whatever the relationship. If a clerk asks you to pay in one of these cases, ask to speak to the supervisor or a victim advocate.</p>
<h2>Restraining order cost by state</h2>
<p>The table gives, for each jurisdiction, the cost of the main abuse order and of the civil harassment order where a separate one exists.</p>
<details class="plie-etats"><summary>See the list for every state and DC</summary>
${h.table(['State', 'Abuse order', 'Harassment order (non-family)', 'Fee'], sorted.map((s) => { const f = orderFor(s, 5); return [s.name, '$0', f.route === 'none' ? 'No separate order found: ask the clerk' : f.name, f.route === 'none' ? '–' : feeText(f)]; }), 'Filing fees for protective orders', ['l', 'r', 'l', 'r'])}
</details>
<h2>When a harassment order still costs money</h2>
<p>A civil harassment order between neighbors or coworkers falls outside the federal rule unless the facts include stalking or sexual assault. States then charge the ordinary civil filing fee, a reduced fee, or nothing. Two things lower the bill. A fee waiver, available in every state to people with low income or receiving public benefits, is filed with the petition. And many states drop the fee once the petition describes violence, a threat of violence or stalking.</p>
${h.mini('cost', { title: 'Example: harassment by a neighbor in California', defaults: { st: idx('CA'), rel: 5 } })}
<h2>Other costs to expect</h2>
<p>Serving the order is free in abuse cases. Copies of the order and certified copies are usually free for the protected person. Time off work is the cost few people plan for: the filing visit and the hearing can each take most of a day. A lawyer is optional; legal aid offices, law school clinics and domestic violence programs represent many petitioners without charge, and private fees vary widely. See ${h.a('how-to-get-a-restraining-order', 'how to get a restraining order')} for the visits involved.</p>`,
  faqs: [
    { q: 'Is it free to file a restraining order?', a: `Yes when it protects a victim of domestic violence, dating violence, sexual assault or stalking: ${FED.vawa.cite} bars charging the victim for filing, service or any later step. A civil harassment order between people with no such link can carry a fee, which a fee waiver removes for people who cannot pay.`, open: true },
    { q: 'How much does a lawyer cost for a restraining order?', a: 'Nothing if a legal aid office, law school clinic or domestic violence program takes your case; many do. Private lawyers charge by the hour or a flat fee, and prices vary widely by city. You can file and attend the hearing without a lawyer: forms are free and self-help centers explain them.' },
    { q: 'Does the person who files have to pay the sheriff to serve the order?', a: 'Not in abuse, dating violence, sexual assault or stalking cases: service is part of what federal law makes free. For a civil harassment order outside those cases, a sheriff or process server fee may apply unless a fee waiver is granted. Ask the clerk when you file.' },
  ],
  related: ['civil-harassment-restraining-order', 'how-to-get-a-restraining-order', 'domestic-violence-restraining-order'],
  sources: [[`${FED.vawa.cite}: ${FED.vawa.title}`, FED.vawa.url], ...HF.slice(0, 6).filter((x) => x.o.url).map((x) => [`${x.s.name}: ${x.o.name}, ${x.o.statute}`, x.o.url] as [string, string])],
});
