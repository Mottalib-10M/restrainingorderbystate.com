import { statePage } from '../../lib/state-page';
import { st, idx, termText, hearingText, otherOf, finalText } from '../../lib/engine/orders';

const S = st('PA');
const svp = otherOf(S, ['sexual', 'stalking', 'harassment']);
export default statePage({
  code: 'PA', slug: 'pennsylvania-pfa-order', order: 24,
  nav: 'Pennsylvania PFA order', card: 'Protection From Abuse orders, the emergency PFA and the sexual violence order.',
  title: 'PFA Order in Pennsylvania 2026: Protection From Abuse Rules',
  description: 'PFA order in Pennsylvania in 2026: who can file for Protection From Abuse, the free temporary PFA, the emergency PFA at night, the hearing and the term.',
  h1: 'Pennsylvania PFA order: Protection From Abuse step by step',
  intro: `A Pennsylvania <strong>PFA order</strong> (Protection From Abuse) is free, starts with a temporary order the day you file, and a final PFA lasts <strong>${finalText(S).toLowerCase()}</strong>, with an extension possible.`,
  resume: `Pennsylvania’s Protection From Abuse Act (${S.dvStatute}) protects family or household members, sexual or intimate partners and people who share a child. The petition is filed with the Prothonotary or the PFA office of the Court of Common Pleas in your county, and nothing is charged. A judge hears you the same day without the other person and can sign a temporary PFA, which lasts until the final hearing, ${hearingText(S).toLowerCase()}. When the court is closed, a magisterial district judge can issue an emergency PFA, which ends at the close of the next business day; file the regular petition then. At the final hearing, the other side can agree to an order without admitting abuse, which happens often, or contest it.${svp ? ` For sexual violence, intimidation or stalking by someone outside the family, Pennsylvania has the ${svp.name} (${svp.statute}).` : ''}`,
  local: (h) => `
<h2>The emergency PFA at night and on weekends</h2>
<p>Outside court hours, go to the magisterial district judge on duty or ask the police to contact one. The emergency order is short: it lasts until the Court of Common Pleas reopens, when you must file the regular PFA petition to keep protection.</p>
<h2>Consent orders</h2>
<p>Many final PFAs in Pennsylvania are entered by agreement: the defendant accepts the order “without admission” of abuse, and no hearing on the facts takes place. The order is just as enforceable. If you do not want to agree to changed terms, you can ask for the hearing.</p>
<h2>Extending a PFA</h2>
<p>Before it ends, you can ask the court to extend a final PFA when the defendant has committed new abuse, shows a pattern that means the risk continues, or was found in contempt of the order. File at the same court; ${h.a('how-long-does-a-restraining-order-last', 'renewal rules in other states')} differ widely.</p>`,
  example: { kind: 'emergency', title: 'Pennsylvania: the emergency PFA', defaults: { st: idx('PA') } },
  faqs: [
    { q: 'How long does a PFA last in Pennsylvania?', a: `A final PFA lasts ${finalText(S).toLowerCase()}, as the judge sets it, and can be extended if there is new abuse or a contempt finding. A temporary PFA lasts until the final hearing. An emergency PFA ends at the close of the next business day.`, open: true },
    { q: 'Does it cost money to file a PFA?', a: 'No. Pennsylvania charges no fee to the plaintiff for filing or serving a PFA, and the court can assess costs against the defendant at the end. Legal aid offices and domestic violence programs in each county help with the petition and often attend the hearing.' },
    { q: 'What happens if the defendant violates a PFA?', a: 'Call the police. A violation is indirect criminal contempt, which can bring jail time and a fine, and the defendant can be arrested without a warrant. The table above gives the rule and its statute. Keep a copy of the order with you.' },
  ],
  related: ['how-long-does-a-restraining-order-last', 'emergency-protective-order', 'ohio-protection-order'],
});
