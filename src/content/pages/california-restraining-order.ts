import { statePage } from '../../lib/state-page';
import { st, idx, orderFor, termText, hearingText, otherOf, finalText } from '../../lib/engine/orders';

const S = st('CA');
const ch = orderFor(S, 5);
const elder = otherOf(S, ['elder']);
const work = otherOf(S, ['workplace']);
export default statePage({
  code: 'CA', slug: 'california-restraining-order', order: 20,
  nav: 'California restraining order', card: 'DVRO, civil harassment, elder abuse and workplace orders in California.',
  title: 'California Restraining Order 2026: DVRO, Cost and Duration',
  description: 'California restraining order in 2026: which of the four orders fits, $0 for abuse cases, the temporary order, the hearing and how long a final DVRO can last.',
  h1: 'California restraining order: the four orders and how long they last',
  intro: `A <strong>California restraining order</strong> against a partner, ex or relative is the ${S.dvOrder} (DVRO): free to file, decided as a temporary order the same or next court day, and a final order lasts <strong>${finalText(S).toLowerCase()}</strong>.`,
  resume: `California has the widest set of civil orders in the country, and choosing the right one is the first step. The ${S.dvOrder}, under ${S.dvStatute}, covers spouses and exes, people you dated or lived with, the other parent of your child and close relatives. Harassment, stalking or threats by a neighbor, coworker or stranger go through the ${ch.name} (${ch.statute}).${elder ? ` Abuse of a person 65 or older or a dependent adult has its own ${elder.name}.` : ''}${work ? ` An employer can ask for a ${work.name} to protect staff.` : ''} All are filed at the Superior Court of your county, most can now be filed online, and the court’s self-help center checks the forms at no cost. A judge decides the temporary order from the papers, usually the same or next court day. At the hearing, the judge can grant a final DVRO for ${finalText(S).toLowerCase()}, and renew it for five more years or permanently, without proof of new abuse.`,
  local: (h) => `
<h2>What is special about California</h2>
<p>California defines abuse broadly. Since a 2021 amendment, “disturbing the peace” in the DVRO statute expressly includes coercive control: cutting someone off from friends and family, controlling money or movement, or monitoring their phone. A judge can grant a DVRO on that pattern alone, without physical violence.</p>
<p>Renewal is the second difference. At the end of the first term you can ask the court to renew a DVRO for five years or permanently, and you do not need to show that abuse happened again: a reasonable fear of future abuse is enough. Ask before the end date, at the same court.</p>
<p>Third, guns. A California restraining order, even a temporary one, requires the restrained person to turn in or sell firearms within a short deadline and file a receipt with the court. Tell the judge about any weapon you know of.</p>
<p>If police respond at night, ask them for an emergency protective order: ${S.emergencyOrder ?? 'see below'} Then file the DVRO, as explained in ${h.a('how-to-get-a-restraining-order', 'how to get a restraining order')}.</p>`,
  example: { kind: 'expiry', title: 'A California DVRO granted for five years', defaults: { st: idx('CA'), y: 2025, m: 9, d: 2, yrs: 5 } },
  faqs: [
    { q: 'How much does a restraining order cost in California?', a: `Nothing for a domestic violence, elder abuse or stalking-based order, and nothing for service by the sheriff. A ${ch.name} can carry the civil filing fee unless it involves violence, a threat of violence or stalking, or you get a fee waiver. The table on this page gives the amount we read.`, open: true },
    { q: 'How long does a California restraining order last?', a: `A temporary order lasts until the hearing. A final DVRO lasts ${finalText(S).toLowerCase()}, as set by the judge, and can then be renewed for five years or permanently without new abuse. A civil harassment order follows its own term, shown in the table above.` },
    { q: 'Can I file a California restraining order online?', a: 'Most Superior Courts accept DVRO and civil harassment petitions online, and some hold hearings by video. Check your county court’s website, or go to its self-help center, which helps fill in the forms for free. You can also file in person at the clerk’s office.' },
  ],
  related: ['civil-harassment-restraining-order', 'how-long-does-a-restraining-order-last', 'texas-protective-order'],
});
