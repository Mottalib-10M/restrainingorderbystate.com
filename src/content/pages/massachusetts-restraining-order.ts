import { statePage } from '../../lib/state-page';
import { st, idx, termText, otherOf, finalText } from '../../lib/engine/orders';

const S = st('MA');
const h258 = otherOf(S, ['harassment']);
export default statePage({
  code: 'MA', slug: 'massachusetts-restraining-order', order: 34,
  nav: 'Massachusetts restraining order', card: 'The 209A abuse prevention order and the 258E harassment prevention order.',
  title: 'Massachusetts Restraining Order 2026: 209A and 258E Orders',
  description: 'Massachusetts restraining order in 2026: the 209A abuse prevention order, the 258E harassment order, after-hours emergency orders, free filing and the term.',
  h1: 'Massachusetts restraining order: 209A or 258E',
  intro: `A <strong>Massachusetts restraining order</strong> against a family member, partner or someone you dated is a 209A abuse prevention order: free, granted ex parte, and extended at a hearing for <strong>${finalText(S).toLowerCase()}</strong>.`,
  resume: `Massachusetts names its orders after the chapters of its General Laws. The ${S.dvOrder} (${S.dvStatute}) covers spouses and exes, relatives by blood or marriage, people who live or lived together, people with a child in common and people in a substantive dating relationship. You can file it in the district court, the Boston Municipal Court, the probate and family court or the superior court.${h258 ? ` For harassment, stalking or sexual assault by anyone else, the ${h258.name} (${h258.statute}) applies.` : ''} A judge can issue a temporary order the same day without the other person, and a hearing follows within about ten court days to decide whether to extend it. After hours, the police can reach an on-call judge for an emergency order that lasts until the next court day.`,
  local: (h) => `
<h2>The hearing to extend</h2>
<p>In Massachusetts the second hearing is called the hearing to extend. If you do not appear, the temporary order usually ends. If the judge extends it, the order typically runs for a year, and at the end you return to court to ask for another extension. After repeated extensions, the judge can make it permanent.</p>
<h2>Which court to choose</h2>
<p>The district court is the most common choice. If you also have a divorce or custody case, the probate and family court can hear the 209A order together with it. You can file in the court for the area where you live, or where you lived before leaving to escape abuse.</p>
<h2>After hours</h2>
<p>Call the police. They contact the on-call judge, who can issue an emergency order by phone. Then go to the court on the next business day to file for the temporary order. ${h.a('emergency-protective-order', 'Emergency orders in other states')} last different lengths.</p>`,
  example: { kind: 'expiry', title: 'A 209A order extended for one year', defaults: { st: idx('MA'), have: 2, y: 2026, m: 5, d: 4, yrs: 1 } },
  faqs: [
    { q: 'How long does a restraining order last in Massachusetts?', a: `A temporary 209A order lasts until the hearing to extend, about ten court days later. An extended order usually lasts ${finalText(S).toLowerCase()}; you then return to court to extend it again, and after that the judge can make it permanent.`, open: true },
    { q: 'What is the difference between 209A and 258E?', a: 'A 209A abuse prevention order requires a family, household or substantive dating relationship. A 258E harassment prevention order covers anyone else and requires three or more acts of willful harassment, or a single act of sexual assault, stalking or similar conduct.' },
    { q: 'Does a Massachusetts restraining order cost anything?', a: 'No. There is no filing fee for a 209A or a 258E order, and service by the police is free. The forms are available at every courthouse and on the Massachusetts trial court website, and court advocates help you fill them in.' },
  ],
  related: ['civil-harassment-restraining-order', 'new-york-order-of-protection', 'virginia-protective-order'],
});
