import { definePage } from '../../lib/page-types';
import { STATES, st, idx, FED, N_STATES } from '../../lib/engine/orders';

const opNamed = STATES.filter((s) => /order of protection/i.test(s.dvOrder)).sort((a, b) => a.name.localeCompare(b.name));
const list = (xs: string[]) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`);
export default definePage({
  id: 'order-of-protection', group: 'guides', order: 10, slug: 'order-of-protection',
  nav: 'Order of protection', card: 'The same order under another name, and how it follows you to another state.',
  title: 'Order of Protection 2026: Names, States and Moving Away',
  description: 'Order of protection in 2026: the states that use the name, how it differs from a restraining order, and how federal law enforces it when you move or travel.',
  h1: 'Order of protection: the name, and protection in every state',
  intro: `An <strong>order of protection</strong> is the name ${opNamed.length} jurisdictions give to their restraining order; under ${FED.ffc.cite} it is enforced in every other state <strong>without registration</strong>.`,
  resume: `Restraining order, protective order, order of protection, injunction for protection, protection from abuse order: the words differ, the order is the same kind of civil court order. “Order of protection” is the term used in ${list(opNamed.map((s) => s.name))}. What matters more than the name is that the order travels with you. Under ${FED.ffc.cite}, every state, tribe and territory must enforce a protection order issued elsewhere as if its own court had issued it, provided the other person had notice and a chance to be heard, or will have one for a temporary order. You do not need to register the order in the new state for it to be valid there; registration only makes it easier for police to see it in their system. And the federal law forbids notifying the restrained person that you registered it, unless you ask. Of the ${N_STATES} jurisdictions we read, none can refuse to enforce a valid out-of-state order.`,
  tool: 'interstate', toolTitle: 'Your order in another state', toolDefaults: { to: idx('FL') },
  body: (h) => `
<h2>The names of the order</h2>
<p>Here is the name used by each state that calls it an order of protection, with the statute. ${h.a('domestic-violence-restraining-order', 'The domestic violence restraining order guide')} lists the name in every state.</p>
${h.table(['State', 'Name of the order', 'Statute'], opNamed.map((s) => [s.name, s.dvOrder, h.ext(s.dvStatuteUrl, s.dvStatute)]), 'States that use “order of protection”', ['l', 'l', 'l'])}
<h2>Moving or traveling with an order of protection</h2>
<p>Carry a certified copy. If the other person violates the order in your new state, its police enforce it and its prosecutors charge the violation under their own law. Registering the order with the new state’s court or police is optional and free under ${FED.vawa.cite}; it helps officers confirm the order quickly. When the order nears its end, renew it in the state that issued it: the issuing court keeps the case.</p>
<p>The example below shows the rule for an order issued in Texas and carried to California.</p>
${h.mini('interstate', { title: 'A Texas order carried to California', defaults: { st: idx('TX'), to: idx('CA') } })}
<h2>When it matters at the border</h2>
<p>If the restrained person crosses a state line to violate the order, or forces you to, it becomes a federal crime under ${FED.interstate.cite}, on top of the state charge. ${h.a('violating-a-restraining-order', 'Violating a restraining order')} has the penalties.</p>`,
  faqs: [
    { q: 'Is an order of protection the same as a restraining order?', a: 'In practice, yes. Both are civil court orders that forbid abuse and contact, and each state picks its own name. New York, Illinois and others say order of protection; California says restraining order; Texas says protective order. Some states use “restraining order” for a narrower order in divorce cases, so read the statute named on your copy.', open: true },
    { q: 'Is my order of protection valid in another state?', a: `Yes. ${FED.ffc.cite} requires every state to enforce a valid protection order from another state as if it were its own, without any registration. Carry a copy. Registration in the new state is optional, free and kept from the other person unless you ask otherwise.` },
    { q: 'Do I need to register my order when I move?', a: 'No, the order is valid without it. Registering helps police in the new state find it in their database. It costs nothing in abuse, dating violence, sexual assault and stalking cases, and federal law bars telling the restrained person that you registered it unless you request it.' },
  ],
  related: ['violating-a-restraining-order', 'how-long-does-a-restraining-order-last', 'domestic-violence-restraining-order'],
  sources: [[`${FED.ffc.cite}: ${FED.ffc.title}`, FED.ffc.url], [`${FED.interstate.cite}: ${FED.interstate.title}`, FED.interstate.url], [`${FED.vawa.cite}`, FED.vawa.url], [`${st('NY').name}: ${st('NY').dvStatute}`, st('NY').dvStatuteUrl]],
});
