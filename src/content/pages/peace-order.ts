import { definePage } from '../../lib/page-types';
import { st, idx, orderFor, feeText, termText, hearingText } from '../../lib/engine/orders';
import { factsTable, neighborsTable, stateSources } from '../../lib/state-page';

const MD = st('MD');
const peace = orderFor(MD, 5);
export default definePage({
  id: 'peace-order', group: 'states', order: 50, slug: 'peace-order',
  nav: 'Maryland peace order', card: 'Maryland’s order for non-family cases, next to its protective order.',
  title: 'Peace Order in Maryland 2026: Who Qualifies, Cost, Length',
  description: 'Peace order in Maryland in 2026: the order against a neighbor, coworker or stranger, its fee, hearing and length, and when a protective order fits better.',
  h1: 'Peace order in Maryland: the order outside the family',
  intro: `A Maryland <strong>peace order</strong> protects you from someone who is not a family member or partner; it costs <strong>${feeText(peace)}</strong> and a final peace order lasts <strong>${termText(peace.finalMaxYears).toLowerCase()}</strong>.`,
  resume: `Maryland splits its civil orders by relationship. The ${MD.dvOrder} (${MD.dvStatute}) covers spouses, partners, relatives, people who lived together and people with a child in common. Everyone else, such as a neighbor, a coworker, someone you dated briefly or a stranger, goes through the peace order, under ${peace.statute}. The procedure looks alike: a petition, a temporary peace order, a hearing and a final order. The differences are in the length, which is shorter for a peace order, and the cost, which can apply unless the case involves stalking or sexual abuse, where federal law makes it free. The tool shows both orders for the person you need protection from. For the protective order, ${hearingText(MD).toLowerCase()}.`,
  tool: 'peace', toolTitle: 'Peace order or protective order?', toolDefaults: { rel: 5 },
  body: (h) => `
<h2>Who can ask for a peace order</h2>
<p>Anyone who is not eligible for a protective order, against someone who committed certain acts against them in the past period the statute sets: assault, harassment, stalking, trespass, malicious destruction of property, or threats, among others. The petition is filed with the District Court commissioner when the clerk is closed, or with the clerk during the day.</p>
<h2>Maryland at a glance</h2>
${factsTable(h, 'MD')}
<h2>Maryland and its neighbors</h2>
${neighborsTable(h, 'MD')}
<p>The example below shows the route for a partner, where the protective order applies instead.</p>
${h.mini('peace', { title: 'A partner: the protective order', defaults: { rel: 1 } })}
<h2>Which to choose</h2>
<p>If you qualify for both, the protective order is usually stronger: it lasts longer and can cover custody and the home. If the person is outside the family, the peace order is the route. See ${h.a('civil-harassment-restraining-order', 'civil harassment orders in other states')}.</p>`,
  faqs: [
    { q: 'What is the difference between a peace order and a protective order in Maryland?', a: 'The relationship. A protective order is for spouses, partners, relatives, household members and parents of a child in common; a peace order is for everyone else. The protective order lasts longer and can settle custody and the home; the peace order is shorter and can carry a fee outside stalking or sexual abuse cases.', open: true },
    { q: 'How long does a peace order last in Maryland?', a: `A final peace order lasts ${termText(peace.finalMaxYears).toLowerCase()}, as set in ${peace.statute}, and can be extended by the court in some cases. The temporary peace order lasts until the final hearing. Check the date printed on your copy.` },
    { q: 'Can I get a peace order at night?', a: 'Yes. When the clerk’s office is closed, a District Court commissioner can issue an interim peace order, which lasts until the court is open and a judge can hear a temporary peace order. Commissioners are available around the clock in most counties.' },
  ],
  related: ['civil-harassment-restraining-order', 'restraining-order-cost', 'how-to-get-a-restraining-order'],
  sources: stateSources('MD'),
});
