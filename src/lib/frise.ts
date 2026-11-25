/** Steps of a protective order case for the timeline (RECETTE §17.6). Durations from the statutes (engine), never typed. */
import { hearingRange, FED } from './engine/orders';
import type { FriseStep, FriseLabels } from '../components/ui/Frise';
export function friseFor(): { steps: FriseStep[]; labels: FriseLabels; defaultStart: string } {
  const HR = hearingRange();
  return {
    defaultStart: '2026-12-01',
    steps: [
      { id: 'file', title: 'File the petition', detail: 'Free for abuse, dating violence, sexual assault and stalking', minDays: 0, maxDays: 0, source: { label: FED.vawa.cite, href: FED.vawa.url } },
      { id: 'temp', title: 'Temporary order', detail: 'Signed from your petition alone, often the same day', minDays: 0, maxDays: 1 },
      { id: 'serve', title: 'Service, then the full hearing', detail: `Most state laws set ${HR.min} to ${HR.max} days; where none does, the court picks the date`, minDays: HR.min, maxDays: HR.max },
      { id: 'final', title: 'Final order granted or denied', detail: 'The judge sets its length within the state maximum', minDays: 0, maxDays: 0 },
    ],
    labels: { start: 'Date you file', end: 'Hearing by', between: 'between', and: 'and', today: 'Today', done: 'Done', current: 'Now', upcoming: 'Next',
      day: 'day', days: 'days', week: 'week', weeks: 'weeks', month: 'month', months: 'months', milestone: 'Same day',
      caption: 'Timeline of a protective order case, from the petition to the full hearing, with the shortest and longest hearing deadlines in state law' },
  };
}
