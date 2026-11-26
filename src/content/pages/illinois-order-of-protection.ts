import { statePage } from '../../lib/state-page';
import { st, idx, termText, hearingText, otherOf, finalText } from '../../lib/engine/orders';

const S = st('IL');
const stalk = otherOf(S, ['stalking']);
const sex = otherOf(S, ['sexual']);
export default statePage({
  code: 'IL', slug: 'illinois-order-of-protection', order: 25,
  nav: 'Illinois order of protection', card: 'Emergency, interim and plenary orders, plus stalking and civil no-contact orders.',
  title: 'Illinois Order of Protection 2026: Emergency to Plenary',
  description: 'Illinois order of protection in 2026: emergency, interim and plenary orders, who qualifies, the free filing, how long each lasts and the stalking order.',
  h1: 'Illinois order of protection: emergency, interim, plenary',
  intro: `An <strong>Illinois order of protection</strong> starts as an emergency order granted the day you file; the plenary order after the hearing lasts <strong>${finalText(S).toLowerCase()}</strong> and can be extended.`,
  resume: `The Illinois Domestic Violence Act (${S.dvStatute}) uses three names for the three stages. The emergency order of protection is granted without the other person, usually the day you file, and lasts until the hearing, ${hearingText(S).toLowerCase()}. An interim order can bridge the gap when the other person has not yet been served. The plenary order is the final one, issued after a hearing with notice. The Act covers family and household members, people with a child in common, people in a dating or engagement relationship and, unusually, people with disabilities and their caregivers. You can file at the circuit clerk in your county, or by e-filing, and you pay nothing.${stalk ? ` Stalking by anyone outside those relationships goes through the ${stalk.name} (${stalk.statute}).` : ''}${sex ? ` Non-consensual sexual conduct has its own ${sex.name}.` : ''}`,
  local: (h) => `
<h2>Filing with a criminal case</h2>
<p>If the other person has been charged with a crime against you, the order of protection can be issued by the criminal court as part of that case, and the State’s Attorney asks for it with you. It is the same order with the same remedies, but it follows the criminal case. You can still file a civil petition instead.</p>
<h2>What an Illinois order can include</h2>
<p>The Act lists many remedies: stay away and no contact, exclusive possession of the home, temporary custody and parenting time, support, payment for losses, return of personal property and pets, a ban on firearms, and counseling. Check each one you need on the petition form.</p>
<h2>Remote hearings and e-filing</h2>
<p>Illinois courts accept petitions through e-filing and many hold emergency hearings by video, so you may not need to go to the courthouse. Ask the circuit clerk or a domestic violence advocate in your county. ${h.a('temporary-restraining-order', 'Temporary orders in other states')} follow different clocks.</p>`,
  example: { kind: 'tro', title: 'Illinois: the emergency order and its hearing', defaults: { st: idx('IL'), rel: 1 } },
  faqs: [
    { q: 'How long does an order of protection last in Illinois?', a: `An emergency order lasts until the hearing. A plenary order lasts ${finalText(S).toLowerCase()}, as set by the judge, or can be tied to a pending divorce or criminal case. You can ask the same court to extend it before it ends.`, open: true },
    { q: 'Who can get an order of protection in Illinois?', a: 'Family and household members, which Illinois defines widely: spouses and exes, relatives, people who live or lived together, people with a child in common, dating or engaged partners, and people with disabilities and their caregivers. Stalking and sexual assault by anyone else are covered by separate no-contact orders.' },
    { q: 'Is there a fee for an Illinois order of protection?', a: 'No. Illinois charges no fee to file, serve or certify an order of protection, a stalking no-contact order or a civil no-contact order. Service by the sheriff is free as well. If a clerk asks for a fee, ask for the supervisor.' },
  ],
  related: ['order-of-protection', 'temporary-restraining-order', 'michigan-ppo'],
});
