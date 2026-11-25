import { definePage } from '../../lib/page-types';
import { st, idx, hearingRange, emergencyStates, FED, HOTLINE, hearingText } from '../../lib/engine/orders';

const HR = hearingRange();
const CA = st('CA'); const TX = st('TX'); const NY = st('NY'); const FL = st('FL'); const OH = st('OH');
export default definePage({
  id: 'how-to-get-a-restraining-order', group: 'guides', order: 1, slug: 'how-to-get-a-restraining-order',
  nav: 'How to get a restraining order', card: 'The five steps, from the petition to the final order, with your dates.',
  title: 'Restraining Order Steps 2026: How to Get One in Your State',
  description: 'How to get a restraining order in 2026: where to file, the free forms, the temporary order the same day, service and the full hearing, with your own dates.',
  h1: 'How to get a restraining order: the steps and your dates',
  intro: `To get a <strong>restraining order</strong>, you file a sworn petition at the court that hears these cases in your county; a judge can sign a temporary order the same day, and the full hearing follows within <strong>${HR.min} to ${HR.max} days</strong> where state law sets the deadline.`,
  resume: `Getting a restraining order follows the same five steps in every state, even though the forms and names differ. You fill in a petition describing what happened, sign it under oath and file it with the clerk; for abuse, dating violence, sexual assault and stalking this costs nothing under ${FED.vawa.cite}. A judge reads it, usually the same day, and can grant a temporary order without the other person present. A sheriff or police officer then serves the papers. At the full hearing both sides can speak and bring evidence, and the judge decides whether to grant a final order and for how long. The deadline between the temporary order and that hearing is set by each state: ${hearingText(FL).toLowerCase()} in Florida, ${hearingText(TX).toLowerCase()} in Texas, ${hearingText(OH).toLowerCase()} in Ohio. Enter your state and the day you plan to file: the tool gives the latest hearing date the law allows and the date a final order would end.`,
  tool: 'timeline', toolTitle: 'Your dates, from filing to the final order',
  body: (h) => `
<h2>Step 1: find the right court and the right form</h2>
<p>The order is filed in the county where you live, where the other person lives or where the abuse happened; most states accept any of the three. The court has many names: Superior Court in California, district or county court in Texas, Family Court in New York, circuit court in many others. The clerk’s office or the court’s self-help center hands out the forms for free, and most states publish them online. Pick the form that matches the person you need protection from; the finder on the ${h.a('home', 'home page')} names it for your state.</p>
<h2>Step 2: write the petition</h2>
<p>The judge decides the temporary order from your written account alone, so it carries the case. Describe the most recent incident first, with the date, what was said or done and any injury, then earlier incidents and threats. Mention weapons, children who saw the abuse and any police report. Keep the evidence: screenshots of threatening texts showing the date and the number, a written log of each visit with the date and time, names of people who saw it; bring copies to court. Ask for every protection you need: no contact, stay-away distances, leaving a shared home, temporary custody, the return of personal items. A domestic violence advocate can read your draft at no cost; the ${HOTLINE.name} can point you to one near you.</p>
<h2>Step 3: the temporary order</h2>
<p>A judge reviews the petition without the other side, sometimes within hours. If it is granted, the temporary order protects you until the hearing. If the judge refuses it, most states still schedule a hearing, so the case goes on. At night or on a weekend, a police officer can ask an on-call judge for an emergency order in ${emergencyStates().length} jurisdictions; it lasts only days, and the petition still has to be filed.</p>
<h2>Step 4: service on the other person</h2>
<p>The order binds the other person once they are served or told of it. A sheriff, constable or police officer serves the papers, free of charge in abuse, dating violence, sexual assault and stalking cases. Give the clerk the best address you have, a workplace and a description or photo. Do not serve the papers yourself.</p>
<h2>Step 5: the full hearing</h2>
<p>Bring copies of messages, photos, medical records and police reports, and witnesses if you have them. The other person can answer and bring their own evidence. The judge then grants a final order, with its length, or dismisses the case. If you miss the hearing, the temporary order usually ends; if the other person does not come after being served, the judge can decide without them.</p>
<h2>After the order</h2>
<p>Keep a copy with you at all times. It is valid in every state under ${FED.ffc.cite}, and a violation is reported to the police, not to the court clerk. ${h.a('how-long-does-a-restraining-order-last', 'How long a restraining order lasts')} explains the end date and renewal; ${h.a('violating-a-restraining-order', 'violating a restraining order')} explains what happens when the other person breaks it.</p>`,
  faqs: [
    { q: 'Can I get a restraining order the same day?', a: 'Often yes. Most courts review a petition for a temporary order on the day it is filed, and some judges sign it within hours. Arrive early: many clerks stop taking same-day petitions in the early afternoon. Outside court hours, ask the police about an emergency order where your state has one.', open: true },
    { q: 'What evidence do I need for a restraining order?', a: 'Your sworn statement is evidence in itself, and many orders are granted on testimony alone. Anything that backs it up helps: texts, voicemails, emails, social media messages, photos of injuries or damage, medical records, police reports and witnesses. Write down dates as soon as you can; judges look for specific incidents.' },
    { q: 'Do I have to see the person at the hearing?', a: 'Usually the other person may attend and both sides speak to the judge, not to each other. Ask the clerk about waiting in a separate room, bringing an advocate, or testifying remotely, which several states now allow. Court security officers are present; tell them if you feel unsafe.' },
    { q: 'What if the judge denies the temporary order?', a: 'A denied temporary order does not end the case in most states: the judge still sets a full hearing where you can present more evidence. You can also file again if new incidents happen. Ask the self-help center why it was denied; missing dates or vague descriptions are the most common reasons.' },
  ],
  related: ['temporary-restraining-order', 'restraining-order-cost', 'how-long-does-a-restraining-order-last'],
  sources: [[`${CA.name}: ${CA.dvStatute}`, CA.dvStatuteUrl], [`${TX.name}: ${TX.dvStatute}`, TX.dvStatuteUrl], [`${NY.name}: ${NY.dvStatute}`, NY.dvStatuteUrl], [`${FED.vawa.cite}`, FED.vawa.url], [`${FED.ffc.cite}`, FED.ffc.url]],
});
