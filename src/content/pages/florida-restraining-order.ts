import { statePage } from '../../lib/state-page';
import { st, idx, termText, hearingText, otherOf, finalText } from '../../lib/engine/orders';

const S = st('FL');
const stalk = otherOf(S, ['stalking']);
const dating = otherOf(S, ['dating']);
export default statePage({
  code: 'FL', slug: 'florida-restraining-order', order: 23,
  nav: 'Florida restraining order', card: 'The four injunctions for protection: domestic, dating, repeat, sexual and stalking.',
  title: 'Florida Restraining Order 2026: Injunctions for Protection',
  description: 'Florida restraining order in 2026: the domestic, dating, repeat, sexual and stalking injunctions, free filing with the clerk and the temporary injunction.',
  h1: 'Florida restraining order: which injunction for protection',
  intro: `In Florida a <strong>restraining order</strong> is an injunction for protection; the domestic violence injunction is free, the clerk helps prepare it, and the temporary injunction lasts until a hearing ${hearingText(S).toLowerCase()}.`,
  resume: `Florida does not use the words “restraining order” in its statutes. It has injunctions for protection, filed in the circuit court of your county, and the type depends on the relationship and on what happened. The ${S.dvOrder} (${S.dvStatute}) covers family or household members, including people who lived together and parents of a child in common.${dating ? ` The ${dating.name} covers a continuing romantic or intimate relationship within the last six months.` : ''} Two more cover anyone: an injunction against repeat violence, for two incidents of violence or stalking, and an injunction against sexual violence.${stalk ? ` The ${stalk.name} (${stalk.statute}) needs no relationship and no physical violence.` : ''} The clerk of court must help you fill in the petition at no charge, and none of these injunctions costs anything to file. The final injunction can last for a set time or until a court changes it.`,
  local: (h) => `
<h2>The clerk prepares the petition with you</h2>
<p>Florida law requires the clerk of the circuit court to give you the forms and help you complete them, and to process the petition without a filing fee. Many clerks have a domestic violence unit or an advocate on site. A judge reviews the petition the same day and either grants a temporary injunction until the hearing or, if it refuses, usually still sets a hearing where you can present more evidence.</p>
<h2>Final injunctions with no end date</h2>
<p>A Florida judge can issue a final injunction for a fixed period or with no end date, valid until the court modifies or dissolves it. Either party can ask the court to change it later. Read the last page of your copy: it says which one you have.</p>
<h2>Firearms and the hearing</h2>
<p>A final domestic violence injunction orders the respondent to surrender firearms and ammunition. Bring evidence of guns you know about, and tell the judge if the respondent carries one for work. ${h.a('violating-a-restraining-order', 'Violating an injunction')} is a crime in Florida and in every state.</p>`,
  example: { kind: 'finder', title: 'Florida: someone you dated', defaults: { st: idx('FL'), rel: 2 } },
  faqs: [
    { q: 'How do I get a restraining order in Florida?', a: 'Go to the clerk of the circuit court in your county, or use the clerk’s online filing where offered, and ask for the injunction that matches your situation. The clerk helps you complete the petition for free. A judge reviews it the same day and can grant a temporary injunction until the hearing.', open: true },
    { q: 'How long does a Florida injunction for protection last?', a: `The judge decides. A final injunction can be for a fixed period or have no end date and stay in force until the court changes it. ${finalText(S)} is the rule we read in the statute. A temporary injunction lasts until the hearing, which can be continued.` },
    { q: 'Can I get a Florida injunction against someone I am not related to?', a: `Yes. The ${stalk ? stalk.name : 'stalking injunction'}, the repeat violence injunction and the sexual violence injunction need no family or dating link. Choose the one that matches what happened; the clerk can help, and none of them costs anything to file.` },
  ],
  related: ['domestic-violence-restraining-order', 'georgia-protective-order', 'violating-a-restraining-order'],
});
