import { statePage } from '../../lib/state-page';
import { st, idx, termText, hearingText, otherOf, finalText } from '../../lib/engine/orders';

const S = st('MI');
const stalk = otherOf(S, ['stalking', 'harassment']);
export default statePage({
  code: 'MI', slug: 'michigan-ppo', order: 29,
  nav: 'Michigan PPO', card: 'Domestic, stalking and sexual assault personal protection orders in Michigan.',
  title: 'Michigan PPO 2026: Personal Protection Order Rules and Cost',
  description: 'Michigan PPO in 2026: domestic, stalking and sexual assault personal protection orders, free filing in circuit court, ex parte orders and how long they last.',
  h1: 'Michigan PPO: the personal protection order',
  intro: `A Michigan <strong>PPO</strong> (personal protection order) is filed in circuit court for free; most are issued <strong>ex parte</strong>, from the petition alone, for the length the judge writes on the order.`,
  resume: `Michigan calls its order a personal protection order and has three kinds. The domestic relationship PPO (${S.dvStatute}) covers a spouse or former spouse, someone you have a child with, someone you dated and someone you live or lived with.${stalk ? ` The non-domestic stalking PPO (${stalk.statute}) covers stalking by anyone.` : ''} A third kind covers sexual assault by someone outside those relationships. All are filed with the family division of the circuit court, and none costs anything. The procedure differs from many states: most PPOs are granted ex parte, from the petition alone, and the judge can issue a full-length order that way. The respondent then has a set time to ask for a hearing to modify or end it. If the judge refuses an ex parte order, you can ask for a hearing on the petition, and the court sets its date.`,
  local: (h) => `
<h2>An ex parte PPO is already the full order</h2>
<p>In Michigan the ex parte PPO is not a short temporary order: it usually runs for the full term the judge chooses. The burden then shifts to the respondent, who can file a motion to terminate or modify it. If they do, you will be notified of a hearing and should attend with your evidence, or the order may be ended.</p>
<h2>Filing without a lawyer</h2>
<p>The forms are on the Michigan courts’ website and at every circuit court clerk; many counties have a PPO office or a domestic violence advocate who helps. Michigan Legal Help has a free guided interview that fills the forms from your answers.</p>
<h2>Minors</h2>
<p>A PPO can be issued against a minor respondent, and a minor can file through a next friend, usually a parent or guardian. Juvenile cases are enforced through the family court. ${h.a('domestic-violence-restraining-order', 'Minors and orders in other states')} have different rules.</p>`,
  example: { kind: 'finder', title: 'Michigan: someone you dated', defaults: { st: idx('MI'), rel: 2 } },
  faqs: [
    { q: 'How long does a PPO last in Michigan?', a: `As long as the judge writes on the order, whether it is granted ex parte or after a hearing; we could not read a maximum in the statute at the official source, so check the date on your copy. You can ask the court to extend it before it expires. The respondent can ask the court to modify or end it, which leads to a hearing.`, open: true },
    { q: 'Does it cost money to file a PPO in Michigan?', a: 'No. Michigan charges no filing fee for any kind of personal protection order, and service by a police officer is free for the petitioner. You can also serve it through any adult who is not a party to the case.' },
    { q: 'What if the judge denies my PPO?', a: 'If the judge denies an ex parte PPO, you can ask for a hearing on the petition, which the court must hold within the time the rules set. Bring witnesses and evidence. You can also file a new petition if new incidents happen.' },
  ],
  related: ['illinois-order-of-protection', 'ohio-protection-order', 'how-to-get-a-restraining-order'],
});
