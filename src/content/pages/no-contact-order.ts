import { definePage } from '../../lib/page-types';
import { st, idx, FED, STATES, otherOf } from '../../lib/engine/orders';

const named = STATES.filter((s) => /no[- ]contact/i.test(s.dvOrder) || s.otherOrders.some((o) => /no[- ]contact/i.test(o.name)));
const list = (xs: string[]) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`);
export default definePage({
  id: 'no-contact-order', group: 'guides', order: 7, slug: 'no-contact-order',
  nav: 'No-contact order', card: 'The criminal court’s order after an arrest, and how it differs from yours.',
  title: 'No Contact Order 2026: Criminal Case vs Protective Order',
  description: 'No contact order in 2026: the order a criminal judge sets after an arrest, how long it lasts, who can lift it, and when you need your own protective order.',
  h1: 'No-contact order: what it is and when you need more',
  intro: `A <strong>no-contact order</strong> is usually set by a criminal judge after an arrest, as a condition of release or sentence; it ends with the criminal case, while a protective order you file yourself has its own term.`,
  resume: `After an arrest for domestic violence, assault or stalking, the judge at the first appearance often orders the defendant to have no contact with the victim as a condition of bail or release. The prosecutor asks for it, not you, and you are not a party to it. It forbids contact in person, by phone, by message and through others, and a violation can send the defendant back to jail and add a new charge. Its weakness is its length: it lasts as long as the criminal case or the sentence, so it ends at a dismissal, an acquittal or the end of probation. That is why many victims also file a civil protective order, which they control, which can cover custody and the home, and which lasts for the term the state allows. ${named.length ? `A few states also use the words “no-contact order” for a civil order: ${list(named.map((s) => s.name))}.` : ''} The tool compares the two routes in your state.`,
  tool: 'nocontact', toolTitle: 'Which order protects you, and for how long',
  body: (h) => `
<h2>How a no-contact order is made</h2>
<p>At the arraignment or bail hearing, the prosecutor or the judge raises it, and the judge sets it in the release conditions. You may be asked by a victim advocate from the prosecutor’s office whether you want it; tell them about children, a shared home or work. A copy goes to the police. If you later want contact, only the judge can change it, usually after a hearing where the prosecutor gives a view.</p>
<h2>No-contact order vs protective order</h2>
${h.table(['', 'No-contact order (criminal)', 'Protective order (civil)'], [
  ['Who asks for it', 'The prosecutor or the judge', 'You, by petition'],
  ['Needs an arrest or charge', 'Yes', 'No'],
  ['Can give you the home or custody', 'Rarely', 'Yes, in most states'],
  ['Ends', 'With the criminal case or sentence', 'At the term the judge sets'],
  ['Cost to you', 'Nothing', `Nothing for abuse and stalking (${FED.vawa.cite})`],
], 'Two orders, two courts', ['l', 'l', 'l'])}
<h2>Having both at once</h2>
<p>Both can be in force together, and the stricter rule applies in practice. If the criminal case is dismissed, the civil order keeps protecting you. Bring a copy of the no-contact order to the civil hearing: it shows the judge that a court already found reason for one.</p>
<p>The example below shows the civil order for a household member in New York, with no criminal case.</p>
${h.mini('nocontact', { title: 'No criminal case: the civil route in New York', defaults: { st: idx('NY'), rel: 3, crim: 2 } })}
<h2>When the defendant breaks it</h2>
<p>Call 911. A violation of a release condition can lead to arrest, revocation of bail and a new charge, as explained in ${h.a('violating-a-restraining-order', 'violating a restraining order')}. Keep messages and call logs as evidence.</p>`,
  faqs: [
    { q: 'Can the victim drop a no-contact order?', a: 'No. The order belongs to the criminal court, not to the victim. You can tell the prosecutor or the judge that you want it changed, and the judge decides, often after a hearing. Until then the defendant can be arrested for contacting you, even at your invitation.', open: true },
    { q: 'How long does a no-contact order last?', a: 'As long as the criminal case, and sometimes through probation if the judge makes it part of the sentence. It ends when the case is dismissed, the defendant is acquitted or the sentence is over. A civil protective order lasts for its own term, which is why many people file one too.' },
    { q: 'Is a no-contact order the same as a restraining order?', a: 'Not quite. A restraining or protective order is a civil order you ask for yourself, which can also cover the home, custody and support. A no-contact order is usually a criminal release or sentence condition. Both forbid contact, both are enforced by the police, and both can exist at once.' },
  ],
  related: ['how-to-get-a-restraining-order', 'violating-a-restraining-order', 'civil-harassment-restraining-order'],
  sources: [[`${st('NY').name}: ${st('NY').dvStatute}`, st('NY').dvStatuteUrl], [`${st('WA').name}: ${st('WA').dvStatute}`, st('WA').dvStatuteUrl], [`${FED.vawa.cite}`, FED.vawa.url]],
});
