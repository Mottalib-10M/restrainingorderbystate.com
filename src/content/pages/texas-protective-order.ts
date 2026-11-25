import { statePage } from '../../lib/state-page';
import { st, idx, orderFor, termText, hearingText, otherOf, finalText } from '../../lib/engine/orders';

const S = st('TX');
const stalk = otherOf(S, ['stalking', 'sexual']);
export default statePage({
  code: 'TX', slug: 'texas-protective-order', order: 21,
  nav: 'Texas protective order', card: 'The Family Code order, the magistrate’s emergency order and the stalking order.',
  title: 'Texas Protective Order 2026: How to Get One, Cost, Length',
  description: 'Texas protective order in 2026: the Family Code order, free filing, who can file for you, the temporary ex parte order, the hearing and how long it lasts.',
  h1: 'Texas protective order: who files, how fast, how long',
  intro: `A <strong>Texas protective order</strong> against a partner, an ex, someone you dated or a relative is free, needs no hitting (threats count), can start with a temporary order the day you apply (signed before the other person is told), and a final order usually lasts <strong>${finalText(S).toLowerCase()}</strong>, longer after serious violence. Someone who stalks you, even with no hitting and no relationship, can be covered by a separate Texas order: the protective order for victims of stalking, sexual assault or trafficking, which needs no family or dating link and has its own length, set in the order (the tool below shows it).`,
  resume: `Texas law puts its main order in the Family Code (${S.dvStatute}). It protects against family violence, dating violence and violence within a household, and it is filed in the district or county court of the county where you or the other person live. Texas has one feature most states lack: the county or district attorney can file the application for you, and many have a protective order unit that does. A judge can sign a temporary ex parte order on your sworn statement, ${S.exParte.toLowerCase().startsWith('a ') ? 'which' : 'and it'} lasts until the hearing, ${hearingText(S).toLowerCase()}. After an arrest, a magistrate can also issue an order for emergency protection without your request.${stalk ? ` For stalking, sexual assault, indecent assault or trafficking by anyone, the ${stalk.name} (${stalk.statute}) needs no family link.` : ''}`,
  local: (h) => `
<h2>Who can file for you in Texas</h2>
<p>You can apply yourself, but the county attorney or district attorney can also file and present the case at no cost to you, and so can a legal aid office. Call the protective order unit of the county attorney before you go: some counties take applications by phone or online and send an advocate to the hearing.</p>
<h2>How long a Texas protective order lasts</h2>
<p>The judge sets the term. It is usually two years at most, but the order can run longer when the other person committed an act that is a felony, caused serious bodily injury, or was already subject to two earlier orders for the same victim. If the restrained person is in prison when the order would end, it is extended until a year after release.</p>
<h2>The magistrate’s order after an arrest</h2>
<p>When someone is arrested for family violence, stalking or a sexual offense, the magistrate at the first appearance can issue an order for emergency protection. ${S.emergencyOrder ?? ''} You do not have to ask for it, but you can. It does not replace the Family Code order; apply for that too. ${h.a('emergency-protective-order', 'Emergency protective orders in other states')} work in a similar way.</p>`,
  example: { kind: 'violation', title: 'The penalty for violating a Texas protective order', defaults: { st: idx('TX') } },
  faqs: [
    { q: 'How much does a protective order cost in Texas?', a: 'Nothing. Texas law bars charging the applicant any fee for filing, service or a copy of a family violence protective order, and the court can order the respondent to pay costs instead. The same is true for a stalking or sexual assault protective order.', open: true },
    { q: 'How long does a protective order last in Texas?', a: `Usually ${finalText(S).toLowerCase()}, as set by the judge. It can run longer, even for life in some cases, when the respondent committed a felony offense, caused serious bodily injury or violated earlier orders. A temporary ex parte order lasts until the hearing.` },
    { q: 'Do I need the district attorney to get a protective order in Texas?', a: 'No, you can file on your own or through a lawyer or legal aid. But the county or district attorney can file and argue the case for you for free, and in many counties that is the most common route. Their victim services staff can also help with safety planning.' },
  ],
  related: ['emergency-protective-order', 'violating-a-restraining-order', 'california-restraining-order'],
});
