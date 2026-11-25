import { definePage } from '../../lib/page-types';
import { STATES, st, idx, FED, HOTLINE, otherOf, N_STATES } from '../../lib/engine/orders';

const sorted = [...STATES].sort((a, b) => a.name.localeCompare(b.name));
const minors = STATES.filter((s) => s.minorPetitioner);
const datingSeparate = STATES.filter((s) => otherOf(s, ['dating']));
const list = (xs: string[]) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`);
const CA = st('CA');
export default definePage({
  id: 'domestic-violence-restraining-order', group: 'guides', order: 5, slug: 'domestic-violence-restraining-order',
  nav: 'Domestic violence restraining order', card: 'Who it covers, what it can order and its name in each state.',
  title: 'Domestic Violence Restraining Order 2026: Rules by State',
  description: 'Domestic violence restraining order in 2026: who it protects, what a judge can order, custody and guns, its name and statute in each of the 50 states and DC.',
  h1: 'Domestic violence restraining order: who it covers and what it orders',
  intro: `A <strong>domestic violence restraining order</strong> protects you from a spouse, partner, ex, relative or household member; it is <strong>free</strong> to file, and a judge can order no contact, a move-out and temporary custody.`,
  resume: `Every state has an order built for abuse inside a family or a relationship, and it is the strongest civil order the law offers. It is called a domestic violence restraining order in California, a protective order in Texas, an order of protection in New York and Illinois, an injunction for protection in Florida and a protection from abuse order in Pennsylvania, but the core is the same. The relationship decides whether you can use it: spouses and former spouses, people who live or lived together, parents of a child in common and close relatives are covered almost everywhere, and most states add dating partners${datingSeparate.length ? `, while ${list(datingSeparate.map((s) => s.name))} keep${datingSeparate.length === 1 ? 's' : ''} a separate dating violence order` : ''}. Abuse usually includes physical harm, threats, stalking and sexual abuse; many states now add coercive control. The order can go much further than “stay away”: it can give you the home, temporary custody and support, protect pets, and, once final, take away the other person’s right to a gun under ${FED.guns.cite}.`,
  tool: 'finder', toolTitle: 'The domestic violence order of your state', toolDefaults: { rel: 1 },
  body: (h) => `
<h2>What a domestic violence restraining order can order</h2>
<p>The petition form lists the protections; you tick the ones you need and explain why. Judges commonly order the other person to stop the abuse, to stay a set distance away from you, your home, work, school and children, and to stop all contact, including texts, social media and messages through friends. They can order the person out of a shared home even if the lease is in their name, set temporary custody and visitation, order support, protect a pet and order the return of a car or personal papers. Some states add counseling or a batterer intervention program for the restrained person.</p>
<h2>Its name and statute in each state</h2>
<details class="plie-etats"><summary>See the list for every state and DC</summary>
${h.table(['State', 'Name of the order', 'Statute'], sorted.map((s) => [s.name, s.dvOrder, h.ext(s.dvStatuteUrl, s.dvStatute)]), 'Domestic violence orders by state', ['l', 'l', 'l'])}
</details>
<h2>Guns and the final order</h2>
<p>Under ${FED.guns.cite}, a person subject to a final order issued after a hearing they were told about, which protects an intimate partner or that partner’s child, may not have a firearm or ammunition. Many states add their own surrender procedure, with a deadline to hand weapons to the police or a dealer. Tell the judge if the other person owns guns; it changes what the order says.</p>
<h2>Minors and children</h2>
<p>A parent can ask for an order on behalf of a child. ${minors.length} jurisdictions also let a minor ask on their own or with an adult’s help in some cases; California, for example: ${CA.minorPetitioner ?? 'see the court’s self-help page'}. Children who saw abuse can be listed as protected persons in the parent’s order.</p>
<p>To see the order for someone you dated in another state, change the state below.</p>
${h.mini('finder', { title: 'Someone you dated: which order?', defaults: { st: idx('FL'), rel: 2 } })}
<h2>Before you file</h2>
<p>The day the order is served can be the most dangerous. The ${HOTLINE.name} (${HOTLINE.phone}, ${HOTLINE.text}) helps you plan where to stay and what to take. Then follow ${h.a('how-to-get-a-restraining-order', 'the steps to get a restraining order')}; the order is free under ${FED.vawa.cite}.</p>`,
  faqs: [
    { q: 'Who counts as family for a domestic violence restraining order?', a: 'Almost every state covers spouses and former spouses, people who live or have lived together, people with a child in common and close blood or marriage relatives. Most add current or former dating partners. Roommates, in-laws and step-relatives are covered in some states only. The finder gives the right order when you choose who the person is.', open: true },
    { q: 'Can a domestic violence restraining order give me temporary custody?', a: 'Yes in most states. The judge can set temporary custody and visitation in the order, often with exchanges in a public place or supervised visits, until a family court decides custody in a divorce or custody case. Ask for it in the petition and describe how the children were affected.' },
    { q: 'Does a domestic violence restraining order go on the other person’s record?', a: 'It is a civil order, not a criminal conviction, so it does not create a criminal record by itself. It is entered in police databases so officers can enforce it, and a final order can block gun purchases. A violation is a crime and is recorded as one.' },
  ],
  related: ['how-to-get-a-restraining-order', 'restraining-order-cost', 'violating-a-restraining-order'],
  sources: [[`${CA.name}: ${CA.dvStatute}`, CA.dvStatuteUrl], [`${st('TX').name}: ${st('TX').dvStatute}`, st('TX').dvStatuteUrl], [`${st('PA').name}: ${st('PA').dvStatute}`, st('PA').dvStatuteUrl], [`${FED.guns.cite}`, FED.guns.url], [`${FED.vawa.cite}`, FED.vawa.url]],
});
