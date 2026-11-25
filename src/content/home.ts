/** Text of the home page (the pillar). Every rule and figure comes from the engine (states.json, params-2026.json). */
import { st, idx, N_STATES, RETRIEVED, FED, HOTLINE, hearingRange, noEndStates, permanentStates, emergencyStates, harassmentFees, termText, termGroups, finalText } from '../lib/engine/orders';
import { day } from '../lib/fmt';
import type { Helpers } from '../lib/page-types';
import type { FAQItem } from '../lib/seo';

const HR = hearingRange();
const list = (xs: string[]) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`);
const TG = termGroups();
const EM = emergencyStates();
const HF = harassmentFees();

/** The value sentence (RECETTE §2.4), shown on the home page, the About page and the method page. */
export const VALUE = `The pages that answer “restraining order” first are national articles: they say a temporary order lasts “10 to 20 days” and a final one “typically a year”, then send you to a lawyer directory or to dozens of sub-pages. Here, each of the 50 states and the District of Columbia has been read in its own statute: the name of the order, who can ask for it, what it costs, how soon the full hearing must come, how long a final order can last and what a violation risks, each with its citation and the date we read it.`;

export const HOME = {
  title: 'Restraining Order by State 2026: Cost, Hearing, Duration',
  description: `Restraining order by state in 2026: which order fits, $0 filing for abuse cases, hearing deadlines and how long a final order lasts in all 50 states and DC.`,
  h1: 'Restraining order by state: which one, what it costs, how long it lasts',
  answer: `A <strong>restraining order</strong> against a partner, ex, relative or stalker costs <strong>$0</strong> to file, can start the day you ask, and leads to a full hearing within <strong>${HR.min} to ${HR.max} days</strong> depending on the state. Threats, repeated texts, following you or showing up at your home or work can be enough: you do not need to have been hit. A harassing neighbor or coworker is covered too. Pick your state and the person you need protection from.`,
  resume: `Every state and the District of Columbia lets a court order someone to stay away, stop contacting you and stop the abuse, but each one names the order differently (protective order in Texas, order of protection in New York, injunction for protection in Florida, protection from abuse in Pennsylvania) and sets its own clock. On ${day(RETRIEVED)} we read the law of all 50 states and DC. The first order is almost always temporary: a judge can sign it on the day you file, from your sworn statement alone, and it lasts until a full hearing where the other person can answer. Where the law fixes that wait, it runs from ${HR.min} to ${HR.max} days. A final order then lasts for a term the statute caps: ${list(TG.slice(0, 3).map(([t, s]) => `${t.toLowerCase()} in ${s.length}`))}. In ${noEndStates().length} jurisdictions it can have no end date, and in ${permanentStates().length} it can become permanent on renewal. Filing costs nothing for domestic violence, dating violence, sexual assault or stalking: ${FED.vawa.cite} withholds federal grants from states that charge victims.`,
  start: (h: Helpers) => `
<h2>Restraining order: the three orders you will hear about</h2>
<p>Most people meet three documents in a row, and the words change from one court to the next. Knowing which one you hold tells you how long it protects you and what comes next.</p>
${h.table(['Order', 'Who signs it', 'When', 'How long'], [
  ['Emergency order', 'A judge, at the request of a police officer', 'At the scene, often at night or on a weekend', `${Math.min(...EM.map((s) => s.emergencyDays!))} to ${Math.max(...EM.filter((s) => s.emergencyDays! <= 14).map((s) => s.emergencyDays!))} days in most states that have one`],
  ['Temporary order', 'A judge, from your petition alone', 'The day you file, before the other person is told', 'Until the full hearing'],
  ['Final order', 'A judge, after a hearing both sides can attend', `Within ${HR.min} to ${HR.max} days where the law sets the deadline`, `${finalText(st('CA'))} in California, ${finalText(st('NJ')).toLowerCase()} in New Jersey`],
], 'Emergency, temporary and final orders', ['l', 'l', 'l', 'l'])}
<p>The temporary order is the one that matters most in the first weeks. It is served on the other person by a sheriff or a police officer, and it takes effect for them once they are served or told of it. ${h.a('temporary-restraining-order', 'The temporary restraining order guide')} gives the hearing deadline of every state.</p>`,
  guide: (h: Helpers) => `
<h2>How to choose the right order in your state</h2>
<p>The law asks one question before any other: who is the person you need protection from? The answer decides the name of the order, whether a fee can be charged and how long the order may last.</p>
<h3>A spouse, partner, ex or relative</h3>
<p>This is the domestic violence order, the one every state has. Most states include people you lived with, the parent of your child and close relatives. Since the Violence Against Women Act grant rules, the clerk cannot charge you to file it or to have it served. The finder above gives its name and court for your state; ${h.a('domestic-violence-restraining-order', 'the domestic violence restraining order guide')} explains what it can order, from leaving the home to temporary custody.</p>
<h3>Someone you dated</h3>
<p>Most states now cover a dating relationship inside the domestic violence order. A few keep a separate dating violence order: Florida is one, with its own injunction. Either way, the filing is free under ${FED.vawa.cite}.</p>
<h3>A stalker, or someone who sexually assaulted you</h3>
<p>No relationship is needed. Many states have a stalking order or a sexual assault order for these cases, and the fee rule is the same: no cost to the victim.</p>
<h3>A neighbor, a coworker, a stranger</h3>
<p>Here the order is usually called a civil harassment, anti-harassment or no-contact order, and it is the one case where a court fee can apply. We read a separate order of this kind in ${HF.length} jurisdictions. ${h.a('civil-harassment-restraining-order', 'Civil harassment orders by state')} lists the fee where the state fixes one, and the cases where it drops to zero.</p>
<p>The example below runs the finder for harassment by a neighbor in Washington, where the anti-harassment order has its own statute.</p>
${h.mini('finder', { title: 'Example: harassment by a neighbor in Washington', defaults: { st: idx('WA'), rel: 5 } })}`,
  more: (h: Helpers) => `
<h2>Why the state changes everything</h2>
<p>Two people with the same story get different answers in two states. A final order granted in California lasts up to five years and can be renewed for five more, or permanently, without new abuse; the same order in a state with a one-year term must be renewed each year, and some states ask why it is still needed. A hearing can be required within ${HR.min} days in one state and ${HR.max} in another. The penalty for a violation ranges from a misdemeanor to a felony on a repeat offense. National articles average these rules away; this site keeps them apart, state by state, with the law behind each one.</p>
<h2>What a protective order can and cannot do</h2>
<p>A judge can order the other person to stop the abuse, stay away from your home, work and school, stop all contact including through others or online, move out of a shared home, and, in most states, follow temporary custody and support arrangements. Under ${FED.guns.cite}, a final order issued after a hearing against an intimate partner also bars that person from having a gun. An order is enforced in every other state as if it were local, under ${FED.ffc.cite}, without registration. What it cannot do is guarantee safety by itself: it gives the police the power to arrest on a violation, which is why the ${HOTLINE.name} helps people plan for safety around the day the order is served.</p>
<h2>Before you file: four practical points</h2>
<ol>
<li>Write down dates, messages and injuries. The petition is your sworn account, and the judge decides the temporary order from it alone.</li>
<li>Ask the court’s self-help center or a domestic violence advocate to check your forms. Most courthouses have one and it costs nothing.</li>
<li>Know the other person’s address if you can: the order has no effect on them until it is served.</li>
<li>Keep a copy of the order with you, and give one to your child’s school or your employer if they are covered.</li>
</ol>
<p>For the steps in order, with a timeline worked out from your filing date, read ${h.a('how-to-get-a-restraining-order', 'how to get a restraining order')}.</p>`,
  faqs: [
    { q: 'How much does a restraining order cost?', a: `Nothing, when it protects a victim of domestic violence, dating violence, sexual assault or stalking: ${FED.vawa.cite} withholds federal grants from any state whose rules make the victim pay to file or serve it. A fee can apply to a civil harassment order between neighbors, coworkers or strangers; the cost page gives it state by state.`, open: true } as FAQItem,
    { q: 'How fast can I get a restraining order?', a: `Usually the same day you file. A judge reads your petition and can sign a temporary order without the other person present. It lasts until the full hearing, which the law sets within ${HR.min} to ${HR.max} days in the states that fix a deadline. At night or on a weekend, the police can ask a judge for an emergency order in ${EM.length} jurisdictions.` },
    { q: 'Do I need a lawyer to get a restraining order?', a: 'No. The forms are free at the court and online, the clerk or a self-help center explains them, and domestic violence advocates often come to the hearing with you without charge. A lawyer helps when the other side has one or when custody is contested; legal aid offices take many of these cases for free.' },
    { q: 'Does a restraining order show up on a background check?', a: 'A civil protective order is not a criminal conviction, so it is not a criminal record for the person restrained. It is entered in police databases so officers can enforce it, and it can block a gun purchase under federal law. Violating it is a crime, and that conviction does appear on a record.' },
    { q: 'Will the other person know where I live?', a: 'The petition usually asks for your address, but many states let you keep it confidential or give a mailing address instead, and several run address confidentiality programs through the Secretary of State. Ask the clerk before you file which form keeps your address off the copy served on the other person.' },
    { q: 'Is this site connected to the courts or the hotline?', a: `No. It is an independent site that reads each state’s statute and court pages and dates its readings; it is not a court, a government office, a law firm or the ${HOTLINE.name}. It gives general information, not legal advice, and asks for nothing about you.` },
  ] as FAQItem[],
  sources: [
    ['34 U.S.C. § 10450: no cost to victims for protection orders', FED.vawa.url],
    ['18 U.S.C. § 2265: full faith and credit for protection orders', FED.ffc.url],
    ['18 U.S.C. § 922(g)(8): firearms and protection orders', FED.guns.url],
    ['California Family Code, Domestic Violence Prevention Act', st('CA').dvStatuteUrl],
    ['Texas Family Code, protective orders', st('TX').dvStatuteUrl],
    ['New York Family Court Act, family offense proceedings', st('NY').dvStatuteUrl],
    [`${HOTLINE.name}`, HOTLINE.url],
  ] as Array<[string, string]>,
};
