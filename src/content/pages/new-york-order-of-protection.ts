import { statePage } from '../../lib/state-page';
import { st, idx, termText, hearingText, finalText } from '../../lib/engine/orders';

const S = st('NY');
export default statePage({
  code: 'NY', slug: 'new-york-order-of-protection', order: 22,
  nav: 'New York order of protection', card: 'Family Court, Criminal Court or both: which court and how long the order lasts.',
  title: 'New York Order of Protection 2026: Family vs Criminal Court',
  description: 'Order of protection in New York in 2026: Family Court or Criminal Court, who qualifies, free filing, temporary orders and how long a final order lasts.',
  h1: 'New York order of protection: which court, and how long',
  intro: `An <strong>order of protection in New York</strong> can come from Family Court, which you ask yourself, or from a criminal court after an arrest; a final Family Court order lasts <strong>${finalText(S).toLowerCase()}</strong>, or five with aggravating circumstances.`,
  resume: `New York gives you a choice of court. Family Court hears “family offense” petitions under ${S.dvStatute} when the other person is a spouse or ex-spouse, a relative by blood or marriage, the other parent of your child, or someone you have or had an intimate relationship with, which includes dating. You file the petition yourself, at no cost, and a judge can issue a temporary order of protection the same day. Criminal Court issues orders of protection when the other person is charged with a crime against you, whatever the relationship; the prosecutor asks for it. You can go to both at once, and many people do, because the Family Court order does not depend on the criminal case. A Supreme Court judge can also issue one in a divorce. For people outside those relationships, such as neighbors or strangers, there is no civil order: the criminal court is the route.`,
  local: (h) => `
<h2>Family Court or Criminal Court?</h2>
<p>Family Court is a civil court: you are the petitioner, you control the case, and the judge can also decide temporary custody, visitation and support. Proof is by a fair preponderance of the evidence. Criminal Court is where the prosecutor brings charges; the order of protection is part of the criminal case and ends with it or with the sentence. You do not have to choose: file in Family Court even if a criminal case is open, and tell each judge about the other order.</p>
<h2>How long it lasts</h2>
<p>A temporary order of protection lasts until the next court date and is usually renewed at each date while the case goes on. A final Family Court order lasts up to two years, or up to five when the judge finds aggravating circumstances such as a weapon, serious injury or a violation of an earlier order. Criminal Court final orders follow the sentence and can run longer.</p>
<h2>Courts open at night</h2>
<p>Family offense petitions can be filed online through the state court system. When Family Court is closed, a local criminal court judge can issue a temporary order of protection and send the case to Family Court on its next day. Ask the police where that court sits tonight. ${h.a('no-contact-order', 'Criminal no-contact orders')} explains how the criminal route works in other states.</p>`,
  example: { kind: 'nocontact', title: 'New York: a criminal case is open', defaults: { st: idx('NY'), rel: 1, crim: 1 } },
  faqs: [
    { q: 'How do I get an order of protection in New York?', a: 'Go to the Family Court in your county, or file online through the court system, and ask for a family offense petition. A clerk or an advocate helps fill it in. A judge usually sees you the same day and can grant a temporary order. If the other person was arrested, the criminal court can also issue one at the arraignment.', open: true },
    { q: 'How long is an order of protection in New York?', a: `A final Family Court order lasts ${finalText(S).toLowerCase()}, or up to five with aggravating circumstances. A temporary order lasts until the next court date and is usually renewed while the case is pending. Ask the court for a copy each time it is renewed.` },
    { q: 'Can I get an order of protection against a neighbor in New York?', a: 'Not from Family Court: it only hears cases between family members, partners and people in an intimate relationship. For a neighbor, coworker or stranger, report the conduct to the police; if the person is charged, the criminal court can issue an order of protection.' },
  ],
  related: ['order-of-protection', 'no-contact-order', 'new-jersey-restraining-order'],
});
