import { definePage } from '../../lib/page-types';
import { STATES, st, idx, FED, violationShort } from '../../lib/engine/orders';

const sorted = [...STATES].sort((a, b) => a.name.localeCompare(b.name));
const felonyFirst = STATES.filter((s) => /felony/i.test(s.violationClass.split(/;|,|repeat|second|prior/i)[0]));
export default definePage({
  id: 'violating-a-restraining-order', group: 'guides', order: 9, slug: 'violating-a-restraining-order',
  nav: 'Violating a restraining order', card: 'What a violation is, what to do, and the penalty in each state.',
  title: 'Violating a Restraining Order 2026: Penalties by State',
  description: 'Violating a restraining order in 2026: what counts as a violation, what to do when it happens, and the criminal penalty in each state and DC, with the law.',
  h1: 'Violating a restraining order: what to do and what it risks',
  intro: `<strong>Violating a restraining order</strong> is a crime in every state, usually a misdemeanor on a first offense and often a felony when it is repeated or involves violence; call 911 when it happens.`,
  resume: `Once the other person has been served or told of the order, any contact or approach it forbids is a violation: a text, a call, a social media message, a gift left at the door, a message through a friend, showing up within the stay-away distance. The police can arrest without a warrant in most states when they have probable cause, and the prosecutor brings the charge; you do not have to “press charges”. Each state sets the penalty in its criminal code. A first violation is a misdemeanor in most states${felonyFirst.length ? `, and can be a felony from the start in ${felonyFirst.length}` : ''}; repeated violations, violations with an assault, or with a weapon usually become felonies. Crossing a state line to violate an order is also a federal crime under ${FED.interstate.cite}. The protected person cannot be charged for contacting the restrained person, but an invitation does not make the contact legal for them, and it can complicate the case.`,
  tool: 'violation', toolTitle: 'The penalty for a violation in your state',
  body: (h) => `
<h2>What counts as a violation</h2>
<p>Anything the order forbids, done after service or notice. Indirect contact counts: messages through friends or children, tagging you online, sending money or gifts. So does going to a place the order lists, even if you are not there. A contact you start does not change what the order forbids for the other person, but tell the police how it happened.</p>
<h2>What to do when it happens</h2>
<ol>
<li>If you are in danger, call 911 and tell the dispatcher you have a protective order.</li>
<li>Keep the evidence: screenshots with dates, call logs, voicemails, photos, names of witnesses.</li>
<li>Give the officer a copy of the order and the report number to the court if you go back for a change or renewal.</li>
<li>Write down every incident, even small ones; a pattern matters for a renewal.</li>
</ol>
<h2>Penalties for violating a restraining order by state</h2>
<details class="plie-etats"><summary>See the list for every state and DC</summary>
${h.table(['State', 'Penalty', 'Law'], sorted.map((s) => [s.name, violationShort(s), h.ext(s.violationUrl, s.violationStatute)]), 'Criminal penalty for violating a protective order', ['l', 'l', 'l'])}
</details>
<p>The example below runs the same check for Florida, where violating an injunction for protection is a first-degree misdemeanor.</p>
${h.mini('violation', { title: 'Florida: a violation of an injunction', defaults: { st: idx('FL') } })}
<h2>Violations across state lines</h2>
<p>An order is enforceable in every state under ${FED.ffc.cite}. Under ${FED.interstate.cite}, a person who travels across a state line, or makes the protected person do so, and then violates the order commits a federal crime, punished by up to five years in the ordinary case and more when there is serious injury. See ${h.a('order-of-protection', 'orders of protection across state lines')}.</p>`,
  faqs: [
    { q: 'What happens if someone violates a restraining order?', a: 'Call the police: in most states officers can arrest without a warrant when they see probable cause of a violation. The prosecutor decides on the charge, usually a misdemeanor for a first violation and a felony for repeat or violent ones. The court can also hold the person in contempt, and the violation helps you if you ask for a renewal.', open: true },
    { q: 'Can I get in trouble if I contact the person?', a: 'The order restrains the other person, not you, so contacting them is not a violation by you in almost every state. It can still weaken the case for a renewal and confuse the police. If you want contact, ask the court to modify the order first.' },
    { q: 'Is a text message a violation of a restraining order?', a: 'Yes, if the order forbids contact, which almost every order does. Texts, calls, emails, direct messages and comments on your posts all count, and so do messages sent through friends or family. Screenshot them with the date and time visible before you block the sender.' },
  ],
  related: ['how-long-does-a-restraining-order-last', 'no-contact-order', 'order-of-protection'],
  sources: [[`${FED.interstate.cite}`, FED.interstate.url], [`${st('CA').name}: ${st('CA').violationStatute}`, st('CA').violationUrl], [`${st('TX').name}: ${st('TX').violationStatute}`, st('TX').violationUrl], [`${st('FL').name}: ${st('FL').violationStatute}`, st('FL').violationUrl], [`${st('NY').name}: ${st('NY').violationStatute}`, st('NY').violationUrl]],
});
