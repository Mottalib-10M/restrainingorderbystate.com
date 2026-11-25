import { statePage } from '../../lib/state-page';
import { st, idx, termText, hearingText, otherOf, finalText } from '../../lib/engine/orders';

const S = st('WA');
const ah = otherOf(S, ['harassment']);
export default statePage({
  code: 'WA', slug: 'washington-protection-order', order: 32,
  nav: 'Washington protection order', card: 'One law, six civil protection orders: which one fits in Washington.',
  title: 'Washington Protection Order 2026: Which of the Six Orders',
  description: 'Washington protection order in 2026: the six civil orders of chapter 7.105 RCW, from domestic violence to anti-harassment, free filing and remote hearings.',
  h1: 'Washington protection order: one law, six orders',
  intro: `A <strong>Washington protection order</strong> is filed under one law with six types; a temporary order can be issued the day you file, and the full hearing comes ${hearingText(S).toLowerCase()}.`,
  resume: `Since July 2022, Washington has brought all its civil protection orders into one chapter, ${S.dvStatute}, with one petition form and one procedure. The six orders are the domestic violence protection order, the sexual assault protection order, the stalking protection order, the vulnerable adult protection order, the extreme risk protection order (about firearms) and the anti-harassment protection order. You pick the one that matches what happened and who the other person is. Filing and service are free for all but the anti-harassment order, and even that one is free when the conduct includes stalking or violence, or when the court waives the fee. A judge can issue a temporary order the same day, and the full hearing follows ${hearingText(S).toLowerCase()}, often by video. The final order lasts at least a year unless you ask for a shorter one, and it can be renewed.`,
  local: (h) => `
<h2>Choosing among the six</h2>
<p>A partner, ex, family or household member: domestic violence protection order. Non-consensual sexual contact by anyone: sexual assault protection order. Stalking by anyone: stalking protection order. Abuse or exploitation of a vulnerable adult: vulnerable adult protection order. Someone who is a danger with a gun: extreme risk protection order. Unlawful harassment by anyone else${ah ? `: ${ah.name}` : ''}. If you are unsure, say so: the judge can issue the type that fits the facts.</p>
<h2>Remote hearings and advocates</h2>
<p>Washington courts must allow hearings by phone or video in protection order cases, and they must let you bring an advocate or support person. You can ask the court to keep your address confidential.</p>
<h2>Firearms</h2>
<p>When the order is granted after a hearing and the conditions are met, the court orders the respondent to surrender firearms and concealed pistol licenses. ${h.a('civil-harassment-restraining-order', 'Harassment orders in other states')} rarely do the same.</p>`,
  example: { kind: 'cost', title: 'Washington: anti-harassment by a neighbor', defaults: { st: idx('WA'), rel: 5 } },
  faqs: [
    { q: 'How long does a protection order last in Washington?', a: `A full order lasts at least one year unless you ask for a shorter term, and it can be longer or permanent (${finalText(S).toLowerCase()}). A temporary order lasts until the full hearing. Ask for renewal before the end date.`, open: true },
    { q: 'Does it cost money to get a protection order in Washington?', a: 'No fee is charged for domestic violence, sexual assault, stalking, vulnerable adult or extreme risk protection orders. An anti-harassment protection order can carry a fee, which is waived when the harassment involves stalking, violence or threats, or when you cannot pay.' },
    { q: 'What changed in Washington’s protection order law?', a: 'In 2022 Washington combined its separate statutes into chapter 7.105 RCW, with one procedure for all six types of civil protection order. It also added coercive control to the definition of domestic violence, required remote hearing options and expanded firearm surrender rules.' },
  ],
  related: ['civil-harassment-restraining-order', 'arizona-order-of-protection', 'california-restraining-order'],
});
