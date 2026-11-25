import { definePage } from '../../lib/page-types';
import { STATES, st, idx, FED, harassmentFees, orderFor, feeText, termText, N_STATES } from '../../lib/engine/orders';

const HF = harassmentFees().sort((a, b) => a.s.name.localeCompare(b.s.name));
const none = STATES.filter((s) => orderFor(s, 5).route === 'none');
const list = (xs: string[]) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`);
const CA = st('CA'); const caH = orderFor(CA, 5);
const viaStalk = STATES.filter((s) => orderFor(s, 5).route === 'other' && !HF.some((x) => x.s === s));
export default definePage({
  id: 'civil-harassment-restraining-order', group: 'guides', order: 6, slug: 'civil-harassment-restraining-order',
  nav: 'Civil harassment restraining order', card: 'Neighbors, coworkers, strangers: the order, fee and term by state.',
  title: 'Civil Harassment Restraining Order 2026: Fees by State',
  description: 'Civil harassment restraining order in 2026: the order against a neighbor, coworker or stranger, its fee, its length and when it is free, state by state.',
  h1: 'Civil harassment restraining order: the order for non-family cases',
  intro: `A <strong>civil harassment restraining order</strong> protects you from someone who is not family or a partner, such as a neighbor, coworker or stranger; we read one in <strong>${HF.length}</strong> of the ${N_STATES} jurisdictions.`,
  resume: `The domestic violence order requires a family or intimate relationship. When the person harassing you is a neighbor, a coworker, an acquaintance or a stranger, most states offer a separate civil order, usually called a civil harassment, anti-harassment or no-contact order. In California it is the ${caH.name}, under ${caH.statute}. The rules are close to the abuse order: a sworn petition, a temporary order when the danger is urgent, a hearing and a final order for a set term. Two things differ. The judge must find a course of conduct that seriously alarms or harms you, usually more than one incident, and the order can carry a court fee, because federal law only makes orders free for domestic violence, dating violence, sexual assault and stalking. When the harassment includes stalking or sexual assault, that fee drops to zero. ${none.length ? `In ${list(none.map((s) => s.name))}, we found no separate civil order of this kind: the police and the criminal court are the route.` : ''}`,
  tool: 'harassment', toolTitle: 'The harassment order of your state', 
  body: (h) => `
<h2>What counts as harassment for these orders</h2>
<p>Most statutes describe a pattern rather than a single act: repeated calls, messages, following, showing up at your home or work, damaging property, or threats, done on purpose and serving no legitimate purpose. One act of violence or a credible threat is usually enough on its own. A rude neighbor or a single argument is not. Write each incident with its date in the petition; the judge looks for the pattern.</p>
<h2>Civil harassment orders by state</h2>
${h.table(['State', 'Order', 'Fee', 'Final order'], HF.map(({ s }) => { const f = orderFor(s, 5); return [s.name, f.name, feeText(f), termText(f.finalMaxYears)]; }), 'Orders for harassment by someone outside the family', ['l', 'l', 'r', 'l'])}
${viaStalk.length ? `<p><strong>Use the stalking order in ${list(viaStalk.map((s) => s.name))}.</strong> These states have no separate harassment order, but their stalking order covers a neighbor, coworker or stranger who follows, contacts or threatens you again and again. The tool at the top of this page shows that order, free, for your state.</p>` : ''}
<h2>When the fee is zero</h2>
<p>If the conduct amounts to stalking or sexual assault, ${FED.vawa.cite} applies and the order is free, including service. Several states also waive the fee whenever the petition describes violence or a threat of violence. And anyone who cannot afford the fee can file a fee waiver request with the petition.</p>
<p>The example below runs the same check for a stalking case, where the fee falls to zero.</p>
${h.mini('finder', { title: 'Stalking by someone outside the family', defaults: { st: idx('CA'), rel: 4 } })}
<h2>Workplace orders</h2>
<p>Some states let an employer ask for an order protecting an employee from violence or threats at work. If your employer knows of the harassment, ask whether it will file; otherwise you can file the civil harassment order yourself. Read ${h.a('restraining-order-cost', 'what a restraining order costs')} for the fee waiver.</p>`,
  faqs: [
    { q: 'Can I get a restraining order against a neighbor?', a: 'Yes, in most states, through a civil harassment or anti-harassment order. You must show a pattern of conduct that seriously alarms, annoys or harms you and serves no legitimate purpose, or violence or a credible threat. A dispute over a fence or noise alone is usually not enough; ask the court about mediation instead.', open: true },
    { q: 'How long does a civil harassment restraining order last?', a: 'The state statute sets the cap, and it is often shorter than for a domestic violence order. The table on this page gives the final order term for each state where we read one. Most states allow a renewal before it ends if the harassment continues.' },
    { q: 'Is a civil harassment order free?', a: `Not always. Federal law makes orders free only for domestic violence, dating violence, sexual assault and stalking (${FED.vawa.cite}). Harassment outside those cases can carry the court’s civil filing fee, removed by a fee waiver when you cannot pay, and many states drop it when violence or threats are involved.` },
  ],
  related: ['restraining-order-cost', 'no-contact-order', 'how-to-get-a-restraining-order'],
  sources: [[`${FED.vawa.cite}`, FED.vawa.url], ...HF.slice(0, 8).filter((x) => x.o.url).map((x) => [`${x.s.name}: ${x.o.name}, ${x.o.statute}`, x.o.url] as [string, string])],
});
