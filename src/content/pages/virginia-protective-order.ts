import { statePage } from '../../lib/state-page';
import { st, idx, termText, otherOf, finalText } from '../../lib/engine/orders';

const S = st('VA');
const gen = otherOf(S, ['harassment', 'stalking']);
export default statePage({
  code: 'VA', slug: 'virginia-protective-order', order: 33,
  nav: 'Virginia protective order', card: 'Emergency, preliminary and permanent protective orders in Virginia.',
  title: 'Virginia Protective Order 2026: Emergency to Permanent Order',
  description: 'Virginia protective order in 2026: the emergency order from a magistrate, the preliminary order, the full protective order, who qualifies and the cost.',
  h1: 'Virginia protective order: emergency, preliminary, full',
  intro: `A <strong>Virginia protective order</strong> comes in three steps: an emergency order from a magistrate, a preliminary order from the judge, and a full order lasting <strong>${finalText(S).toLowerCase()}</strong>.`,
  resume: `Virginia uses the same three steps for family abuse and for everyone else, in two different courts. For family abuse, under ${S.dvStatute}, you go to the juvenile and domestic relations district court; family or household members include spouses and exes, parents, children, siblings, in-laws who live with you, people who share a child and people who lived together in the past year.${gen ? ` For an act of violence, force or threat by anyone else, you go to the general district court under ${gen.statute}.` : ''} A magistrate can issue an emergency protective order at any hour; ${S.emergencyOrder ?? 'it is short'}. A judge then issues a preliminary protective order from your sworn statement, which lasts until the full hearing. The full protective order can last up to two years and be extended. There is no fee for any of them.`,
  local: (h) => `
<h2>The magistrate at any hour</h2>
<p>Virginia magistrates are on duty around the clock. A police officer can ask one for an emergency protective order, or you can go to the magistrate’s office yourself. The emergency order ends quickly, so ask the court for a preliminary order on the next business day.</p>
<h2>Two courts, same protection</h2>
<p>The family abuse order and the general district court order give similar protections: no further acts of violence, no contact, stay away from the home. The family abuse order can also give you the home, a car, temporary custody and support, which the general order cannot.</p>
<h2>Extending the full order</h2>
<p>Before the full order ends, you can ask the court to extend it for up to two more years. Ask in time; ${h.a('how-long-does-a-restraining-order-last', 'renewal in other states')} varies.</p>`,
  example: { kind: 'violation', title: 'Virginia: the penalty for a violation', defaults: { st: idx('VA') } },
  faqs: [
    { q: 'How long does a protective order last in Virginia?', a: `An emergency order lasts a few days, a preliminary order until the full hearing, and a full protective order ${finalText(S).toLowerCase()}, as set by the judge. You can ask the court to extend a full order before it ends.`, open: true },
    { q: 'Where do I file a protective order in Virginia?', a: 'For a family or household member, at the juvenile and domestic relations district court. For anyone else, at the general district court. At night or on a weekend, a magistrate can issue an emergency protective order. Filing and service are free in all of them.' },
    { q: 'Can a Virginia protective order give me the house?', a: 'A family abuse protective order can grant you exclusive possession of a shared home, the use of a car and temporary custody and support. A protective order from the general district court protects you but does not decide those family matters.' },
  ],
  related: ['emergency-protective-order', 'north-carolina-protective-order', 'massachusetts-restraining-order'],
});
