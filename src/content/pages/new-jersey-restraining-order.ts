import { statePage } from '../../lib/state-page';
import { st, idx, termText, hearingText, otherOf } from '../../lib/engine/orders';

const S = st('NJ');
const other = otherOf(S, ['stalking', 'sexual', 'harassment']);
export default statePage({
  code: 'NJ', slug: 'new-jersey-restraining-order', order: 30,
  nav: 'New Jersey restraining order', card: 'TRO and FRO under the Prevention of Domestic Violence Act; the survivor protection orders.',
  title: 'New Jersey Restraining Order 2026: TRO, FRO and Duration',
  description: 'New Jersey restraining order in 2026: the TRO, the final restraining order with no end date, free filing, the hearing deadline and orders for stalking.',
  h1: 'New Jersey restraining order: from TRO to FRO',
  intro: `A <strong>New Jersey restraining order</strong> starts as a TRO the day you file and becomes a final restraining order (FRO) at a hearing ${hearingText(S).toLowerCase()}; an FRO has <strong>no end date</strong>.`,
  resume: `New Jersey’s Prevention of Domestic Violence Act (${S.dvStatute}) protects spouses and former spouses, household members, people with a child in common and people in a dating relationship, of any age if the act was committed by an adult or emancipated minor. You ask for a temporary restraining order (TRO) at the Family Part of the Superior Court during the day, or at the police station at night, where a municipal judge can grant it by phone or video. The final hearing comes ${hearingText(S).toLowerCase()} later. A final restraining order (FRO) then stays in force indefinitely: it does not expire, and only a judge can dissolve it, on a motion with good cause.${other ? ` Since 2023, the ${other.name} (${other.statute}) protects victims of sexual violence, stalking and cyber-harassment by anyone, even without a domestic relationship.` : ''}`,
  local: (h) => `
<h2>An order without an end date</h2>
<p>The New Jersey FRO is one of the few final orders in the country that never expires on its own. That is why the judge applies a two-part test at the final hearing: that a predicate act listed in the Act occurred, and that an order is needed to protect you from immediate danger or further abuse. Bring proof of both.</p>
<h2>At night and on weekends</h2>
<p>Go to any police station. Officers contact a municipal court judge, who can issue a TRO remotely. The Family Part then schedules the final hearing. A TRO issued after hours is just as valid as one issued in court.</p>
<h2>Weapons</h2>
<p>A New Jersey TRO can order police to seize the defendant’s weapons and firearms permits, and an FRO bars the defendant from having them. ${h.a('violating-a-restraining-order', 'Violating a restraining order')} in New Jersey is contempt, a crime of the fourth degree or a disorderly persons offense depending on the facts.</p>`,
  example: { kind: 'tro', title: 'New Jersey: TRO to final hearing', defaults: { st: idx('NJ'), rel: 1 } },
  faqs: [
    { q: 'How long does a restraining order last in New Jersey?', a: 'A TRO lasts until the final hearing. A final restraining order has no end date: it stays in force until a judge dissolves it on a motion showing good cause, which the court weighs against your safety. You will be notified and can oppose the motion.', open: true },
    { q: 'Can I drop a restraining order in New Jersey?', a: 'You can ask the court to dismiss a TRO before the final hearing, or file a motion to dissolve an FRO. A judge must approve it, and often speaks with you first to make sure you are not being pressured. Talk with a domestic violence advocate before you decide.' },
    { q: 'Is there a fee for a restraining order in New Jersey?', a: 'No. There is no fee to file a domestic violence complaint, to get a TRO or FRO, or to have it served by the police. The same is true for the survivor protection orders for sexual violence and stalking. Court staff help you write the complaint.' },
  ],
  related: ['how-long-does-a-restraining-order-last', 'new-york-order-of-protection', 'pennsylvania-pfa-order'],
});
