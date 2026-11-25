import { statePage } from '../../lib/state-page';
import { st, idx, termText, otherOf, finalText } from '../../lib/engine/orders';

const S = st('AZ');
const iah = otherOf(S, ['harassment']);
const work = otherOf(S, ['workplace']);
export default statePage({
  code: 'AZ', slug: 'arizona-order-of-protection', order: 31,
  nav: 'Arizona order of protection', card: 'Order of protection, injunction against harassment and the workplace injunction.',
  title: 'Arizona Order of Protection 2026: Cost, Hearing, Duration',
  description: 'Arizona order of protection in 2026: who qualifies, free filing in any court, the hearing a defendant can ask for, how long it lasts, and harassment orders.',
  h1: 'Arizona order of protection: how it works',
  intro: `An <strong>Arizona order of protection</strong> is free, usually granted the day you file after a short hearing with the judge, and lasts <strong>${finalText(S).toLowerCase()}</strong> from the day it is served.`,
  resume: `Arizona’s order of protection (${S.dvStatute}) covers spouses and former spouses, people who live or lived together, people with a child in common, relatives and people in a current or past romantic or sexual relationship. You can file in a superior, justice of the peace or municipal court, and many courts accept petitions online. The judge holds a brief hearing with you alone the same day and either grants or denies the order. Unlike most states, there is no automatic second hearing: the order is in force once served, and the defendant can ask for a hearing to contest it, which the court must then hold quickly.${iah ? ` For anyone else, the ${iah.name} (${iah.statute}) protects against a series of acts of harassment.` : ''}${work ? ` An employer can ask for an ${work.name}.` : ''}`,
  local: (h) => `
<h2>No automatic second hearing</h2>
<p>In Arizona the order you leave court with is already the order that lasts its full term, counted from service. The defendant can request a hearing at any time while it is in force. If they do, you will be notified; go, with your evidence, because the judge can change or end the order.</p>
<h2>Filing online</h2>
<p>Arizona courts run an online protective order service that lets you prepare the petition from home and, in many counties, appear by video. It is free. The court then sends the order for service by a sheriff or constable, at no cost to you.</p>
<h2>Firearms</h2>
<p>If the judge finds a credible threat to your safety, the order can prohibit the defendant from having firearms and order them handed over. ${h.a('domestic-violence-restraining-order', 'Guns and orders')} under federal law add to this.</p>`,
  example: { kind: 'harassment', title: 'Arizona: harassment by a neighbor', defaults: { st: idx('AZ') } },
  faqs: [
    { q: 'How long does an order of protection last in Arizona?', a: `${finalText(S)}, counted from the date it is served on the defendant, not from the date it is issued. If it is never served, it does not take effect. You can file for a new one before it ends if you still need protection.`, open: true },
    { q: 'What is the difference between an order of protection and an injunction against harassment?', a: 'An order of protection requires a family, household or romantic relationship. An injunction against harassment covers anyone else, such as a neighbor or coworker, and requires a series of acts of harassment. The filing steps are similar and both are free in abuse or stalking cases.' },
    { q: 'Can I file an Arizona order of protection online?', a: 'Yes. Arizona courts offer a free online service to prepare and file a petition, and many judges hear the petitioner by video. You can also file in person at a superior, justice or municipal court; a domestic violence advocate can help.' },
  ],
  related: ['civil-harassment-restraining-order', 'california-restraining-order', 'order-of-protection'],
});
