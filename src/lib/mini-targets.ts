/** Where the link under a mini-simulator leads: the page that carries the full tool of that kind. */
import { ROUTES, route } from '../i18n/routes';
const HOME_OF: Record<string, string> = {
  finder: 'how-to-get-a-restraining-order', cost: 'restraining-order-cost', timeline: 'how-to-get-a-restraining-order',
  expiry: 'how-long-does-a-restraining-order-last', violation: 'violating-a-restraining-order', emergency: 'emergency-protective-order',
  tro: 'temporary-restraining-order', interstate: 'order-of-protection', harassment: 'civil-harassment-restraining-order',
  nocontact: 'no-contact-order', peace: 'peace-order',
};
export function miniHref(kind: string, here: string): string {
  const id = HOME_OF[kind];
  const target = id && ROUTES.some((r) => r.id === id) ? route(id, 'en') : route('home', 'en');
  return target === here ? '#calculator' : target;
}
