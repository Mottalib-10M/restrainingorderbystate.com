import { statePage } from '../../lib/state-page';
import { st, idx, termText, hearingText, otherOf, finalText } from '../../lib/engine/orders';

const S = st('GA');
const stalk = otherOf(S, ['stalking']);
export default statePage({
  code: 'GA', slug: 'georgia-protective-order', order: 27,
  nav: 'Georgia protective order', card: 'Family violence and stalking TPOs in Georgia, from ex parte to a permanent order.',
  title: 'Georgia Protective Order 2026: Family Violence and Stalking',
  description: 'Georgia protective order in 2026: family violence and stalking TPOs, free filing in superior court, the ex parte order, the hearing and how long it lasts.',
  h1: 'Georgia protective order: the family violence and stalking TPO',
  intro: `A <strong>Georgia protective order</strong> starts as a temporary protective order (TPO) signed ex parte; the hearing comes ${hearingText(S).toLowerCase()}, and a final order lasts <strong>${finalText(S).toLowerCase()}</strong> or longer.`,
  resume: `Georgia files both of its protective orders in the superior court of the county where the respondent lives, or where you live if the respondent is out of state. The family violence order, under ${S.dvStatute}, covers past or present spouses, parents of the same child, parents and children, stepparents and stepchildren, foster relationships and people living or formerly living in the same household. Since 2021, a separate dating violence protective order covers people in a dating relationship. For stalking by anyone,${stalk ? ` the ${stalk.name} (${stalk.statute})` : ' a stalking protective order'} applies the same procedure. A judge reads your petition and can sign an ex parte TPO the same day. At the hearing, the judge can grant an order for a set term, convert it to a permanent order after notice, or accept a consent agreement between the parties.`,
  local: (h) => `
<h2>From twelve months to permanent</h2>
<p>Georgia allows several lengths. The first final order is usually for a set term the judge chooses. On a motion to convert, after a hearing, the judge can make it last three years or permanently. Ask about conversion before the first order ends.</p>
<h2>Using the state’s standard forms</h2>
<p>Georgia superior courts use uniform petition and order forms. The clerk’s office gives them for free, and most counties have a domestic violence advocate at the courthouse. A family violence order can also set temporary custody, child support and use of the home.</p>
<h2>Out-of-state respondents</h2>
<p>If the other person lives outside Georgia, you can file in your own county. The order then follows you to other states under federal law; ${h.a('order-of-protection', 'orders across state lines')} explains how.</p>`,
  example: { kind: 'expiry', title: 'A Georgia order granted for twelve months', defaults: { st: idx('GA'), have: 2, y: 2026, m: 3, d: 18, yrs: 1 } },
  faqs: [
    { q: 'How long does a protective order last in Georgia?', a: `${finalText(S)} for the first final order. On a motion, the court can convert it to a three-year or permanent order after a hearing. An ex parte TPO lasts until the hearing. Mark the end date and ask for conversion in time.`, open: true },
    { q: 'Can I get a protective order against someone I dated in Georgia?', a: 'Yes. Since 2021, Georgia has a dating violence protective order for people in a dating relationship, filed in superior court like the family violence order. If the person was never a partner, a stalking protective order may fit, with the same filing steps.' },
    { q: 'Where do I file a protective order in Georgia?', a: 'At the superior court clerk of the county where the respondent lives. If the respondent is not a Georgia resident, file in your own county. There is no fee for a family violence or stalking protective order, and the clerk gives you the uniform forms.' },
  ],
  related: ['florida-restraining-order', 'north-carolina-protective-order', 'how-long-does-a-restraining-order-last'],
});
