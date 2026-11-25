import { statePage } from '../../lib/state-page';
import { st, idx, termText, hearingText, otherOf, finalText } from '../../lib/engine/orders';

const S = st('NC');
const nc = otherOf(S, ['harassment', 'stalking', 'sexual']);
export default statePage({
  code: 'NC', slug: 'north-carolina-protective-order', order: 28,
  nav: 'North Carolina protective order', card: 'The 50B domestic violence order and the 50C civil no-contact order.',
  title: 'North Carolina Protective Order 2026: 50B and 50C Orders',
  description: 'North Carolina protective order in 2026: the 50B domestic violence order, the 50C civil no-contact order, free filing, the ex parte order and its term.',
  h1: 'North Carolina protective order: 50B or 50C',
  intro: `In North Carolina a <strong>protective order</strong> against a partner or relative is a 50B domestic violence protective order: free, an ex parte order the day you file, and a final order for <strong>${finalText(S).toLowerCase()}</strong>.`,
  resume: `North Carolina names its orders after the chapters of its General Statutes. A Chapter 50B domestic violence protective order (${S.dvStatute}) covers a current or former spouse, people of the opposite sex who live or lived together, parents and children, grandparents and grandchildren, people with a child in common, current or former household members and people in a dating relationship. You file in district court; when court is not in session, a magistrate can issue an ex parte order that lasts until the district court can hear you.${nc ? ` A Chapter 50C ${nc.name} (${nc.statute}) covers stalking or non-consensual sexual conduct by someone outside those relationships.` : ''} After the ex parte order, the hearing must come ${hearingText(S).toLowerCase()}. The final 50B order can be renewed for good cause, and it can order the respondent to surrender firearms.`,
  local: (h) => `
<h2>Magistrates outside court hours</h2>
<p>North Carolina magistrates sit at night and on weekends. When the district court is closed, a magistrate can hear you and issue an ex parte 50B order, which lasts until the next session of district court. Then the court sets the hearing.</p>
<h2>Same-sex partners and dating relationships</h2>
<p>The statute’s “opposite sex” wording for people living together has been held unconstitutional by the state’s appellate courts, and same-sex partners use 50B like anyone else. A dating relationship counts when it is continuing and romantic, not a casual acquaintance.</p>
<h2>Renewing a 50B order</h2>
<p>Ask for a renewal before the order ends; the judge can renew it for good cause, and the statute does not require a new act of violence. ${h.a('civil-harassment-restraining-order', 'Orders for non-family harassment')} in other states compare with 50C.</p>`,
  example: { kind: 'emergency', title: 'North Carolina: the magistrate after hours', defaults: { st: idx('NC') } },
  faqs: [
    { q: 'What is the difference between 50B and 50C in North Carolina?', a: 'A 50B order is for domestic violence between people in a personal relationship: spouses, partners, dating partners, relatives and household members. A 50C civil no-contact order is for stalking or non-consensual sexual conduct by someone outside those relationships, such as a neighbor or acquaintance.', open: true },
    { q: 'How long does a 50B protective order last?', a: `A final 50B order lasts ${finalText(S).toLowerCase()}, as the judge sets it, and can be renewed for good cause before it ends. An ex parte order lasts until the hearing, which the law sets ${hearingText(S).toLowerCase()}. Bring your evidence and any witnesses to that hearing.` },
    { q: 'Does a 50B order cost anything?', a: 'No. North Carolina charges no court costs or fees to file or serve a 50B domestic violence protective order, and the same applies to a 50C order when the case involves stalking or sexual conduct. Ask the clerk of superior court for the forms.' },
  ],
  related: ['civil-harassment-restraining-order', 'virginia-protective-order', 'georgia-protective-order'],
});
