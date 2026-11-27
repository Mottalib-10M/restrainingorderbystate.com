import { describe, it, expect } from 'vitest';
import { STATES, N_STATES, st, idx, byIdx, orderFor, expiry, addDays, hearingRange, termText, feeText, FED, HOTLINE, usualHearing, usualHearingSource, hearingText } from '../src/lib/engine/orders';
import { getSpec, KINDS, CITE, sansCite } from '../src/lib/mini-specs';

describe('state data', () => {
  it('has the 50 states and DC, each once', () => {
    expect(N_STATES).toBe(51);
    expect(new Set(STATES.map((s) => s.code)).size).toBe(51);
  });
  it('every state has a statute link, a court and a violation rule', () => {
    for (const s of STATES) {
      // A state with no official page readable keeps an empty link and says so (unread), never a guessed one.
      if (s.dvStatuteUrl) expect(s.dvStatuteUrl, s.code).toMatch(/^https:\/\//);
      else expect(s.unread, s.code).toContain('dvStatuteUrl');
      if (s.violationUrl) expect(s.violationUrl, s.code).toMatch(/^https:\/\//);
      expect(s.court.length, s.code).toBeGreaterThan(3);
      expect(s.violationClass.length, s.code).toBeGreaterThan(3);
    }
  });
  it('abuse orders are free everywhere (34 U.S.C. § 10450)', () => {
    for (const s of STATES) expect(s.dvFee, s.code).toBe(0);
  });
  it('hearing deadlines are plausible', () => {
    const r = hearingRange();
    expect(r.min).toBeGreaterThanOrEqual(1);
    expect(r.max).toBeLessThanOrEqual(60);
  });
  it('idx and byIdx round-trip', () => {
    for (const s of STATES) expect(byIdx(idx(s.code)).code).toBe(s.code);
  });
});

describe('orderFor', () => {
  it('a partner always gets the domestic violence order, free', () => {
    for (const s of STATES) { const f = orderFor(s, 1); expect(f.route).toBe('dv'); expect(f.fee).toBe(0); }
  });
  it('stalking is always free', () => {
    for (const s of STATES) expect(orderFor(s, 4).fee, s.code).toBe(0);
  });
  it('Maryland harassment by a neighbor routes to the peace order', () => {
    expect(orderFor(st('MD'), 5).name.toLowerCase()).toContain('peace');
  });
});

describe('dates', () => {
  it('addDays crosses month and year ends', () => {
    expect(addDays(2026, 12, 25, 10)).toEqual({ y: 2027, m: 1, d: 4 });
    expect(addDays(2028, 2, 25, 5)).toEqual({ y: 2028, m: 3, d: 1 });
  });
  it('expiry adds whole years and handles 29 February', () => {
    expect(expiry(2025, 6, 15, 5)).toEqual({ y: 2030, m: 6, d: 15 });
    expect(expiry(2024, 2, 29, 1)).toEqual({ y: 2025, m: 2, d: 28 });
    expect(expiry(2024, 2, 29, 4)).toEqual({ y: 2028, m: 2, d: 29 });
  });
  it('term text', () => {
    expect(termText(0)).toMatch(/no end/i);
    expect(termText(null)).toMatch(/judge/i);
  });
});

describe('federal and hotline constants', () => {
  it('cites the four federal laws and the hotline', () => {
    expect(FED.vawa.cite).toContain('10450');
    expect(FED.ffc.cite).toContain('2265');
    expect(FED.interstate.cite).toContain('2262');
    expect(FED.guns.cite).toContain('922');
    expect(HOTLINE.phone).toBe('1-800-799-7233');
  });
});

describe('mini tools', () => {
  it('every tool runs on its defaults and on every state', () => {
    for (const k of KINDS()) {
      const spec = getSpec(k, 'en');
      const base = Object.fromEntries(spec.inputs.map((i) => [i.id, i.def]));
      const hasSt = spec.inputs.some((i) => i.id === 'st');
      // No state or person chosen yet: empty choice (`choisir`, def 0); the trame asks for it (mini-etat `attente`)
      // and never answers for a state the reader did not pick.
      for (const i of spec.inputs.filter((n) => n.id === 'st' || (n.id === 'rel' && n.choisir))) { expect(i.def, `${k} ${i.id}`).toBe(0); expect(i.choisir, `${k} ${i.id}`).toBeTruthy(); }
      if (hasSt) expect(spec.inputs.find((i) => i.id === 'st')!.remember, k).toBe('robs-state');
      expect(spec.run(hasSt ? { ...base, st: idx('TX'), to: idx('CA'), rel: base.rel || 1, crim: base.crim || 1 } : base).rows.length, k).toBeGreaterThan(0);
      if (hasSt) for (const s of STATES) for (const r of [1, 2, 3, 4, 5]) expect(() => spec.run({ ...base, st: idx(s.code), to: idx(s.code), rel: r, crim: 1 }), `${k} ${s.code}`).not.toThrow();
    }
  });
  it('an unread hearing deadline gives the usual range first, then the clerk, with its source', () => {
    const u = usualHearing();
    expect(u.lo).toBeLessThan(u.hi);
    expect(u.inside).toBeGreaterThan(u.n / 2);
    const ny = st('NY');
    expect(ny.hearingWithinDays).toBeNull();
    expect(hearingText(ny)).toBe(`Usually ${u.lo} to ${u.hi} days in most states; confirm with the court clerk`);
    // An official court guide's usual wait comes before the national range (California, DV-500-INFO).
    expect(hearingText(st('CA'))).toMatch(/^Usually about 3 weeks \(California Courts, form DV-500-INFO\); confirm/);
    // Court days are said, and the timeline counts weekdays: Ohio, filed Tue Dec 1 2026 + 10 court days = Tue Dec 15.
    expect(hearingText(st('OH'))).toBe('Within 10 court days (weekdays)');
    expect(getSpec('timeline', 'en').run({ st: idx('OH'), m: 12, d: 1, y: 2026 }).head[1]).toBe('By December 15, 2026');
    // One statute per result: the Ohio stalking order cites its own law only.
    const oh = getSpec('finder', 'en').run({ st: idx('OH'), rel: 5 });
    expect(oh.sources).toContain('2903.214'); expect(oh.sources).not.toContain('3113.31');
    expect(hearingText(st('TX'))).toBe(`Within ${st('TX').hearingWithinDays} days`);
    const out = getSpec('tro', 'en').run({ st: idx('NY'), rel: 1 });
    expect(out.head[1]).toMatch(/^Usually/);
    expect(out.sources).toContain(usualHearingSource());
  });
  it('a neighbor who stalks is covered by a combined stalking order (Ohio, Texas)', () => {
    for (const c of ['OH', 'TX']) { const f = orderFor(st(c), 5); expect(f.route, c).toBe('other'); expect(f.name, c).toMatch(/stalk/i); }
    expect(getSpec('finder', 'en').run({ st: idx('OH'), rel: 5 }).alert).toMatch(/needs stalking/);
    // Free by federal law, service included: no « sheriff fee » line under a $0 stalking order.
    const c = getSpec('cost', 'en').run({ st: idx('OH'), rel: 5 });
    expect(c.head[1]).toBe('$0'); expect(c.rows.find(([l]) => l === 'Serving the papers')?.[1]).toMatch(/^\$0/);
    // No order yet: the end-date tool gives the length, not a made-up end date.
    const e = getSpec('expiry', 'en').run({ st: idx('OH'), have: 1, m: 6, d: 15, y: 2026, yrs: 1 });
    expect(e.head[0]).toBe('A final order in Ohio can last');
    expect(getSpec('expiry', 'en').run({ st: idx('OH'), rel: 1, have: 1, m: 6, d: 15, y: 2026, yrs: 1 }).head[0]).toBe('A final order in Ohio can last');
    // The date tools follow the person: a neighbor in Ohio gets the stalking order's own law and term, the clerk for the date.
    const t = getSpec('timeline', 'en').run({ st: idx('OH'), rel: 5, m: 12, d: 1, y: 2026 });
    expect(t.head[1]).toBe('December 1, 2026, the day you file'); expect(t.rows[0]).toEqual(['Full hearing', 'The clerk gives you the date when you file']); expect(t.sources).toContain('2903.214'); expect(t.sources).not.toContain('3113.31');
    expect(getSpec('finder', 'en').run({ st: idx('OH'), rel: 5 }).head[1]).toBe('Stalking protection order');
  });
  it('no statute citation in a result line: citations are in « Sources » (check-simulateurs, trame 2026-11-25)', () => {
    for (const k of KINDS()) {
      const spec = getSpec(k, 'en');
      const base = Object.fromEntries(spec.inputs.map((i) => [i.id, i.def]));
      for (const s of STATES) for (const r of [1, 2, 3, 4, 5]) for (const have of [1, 2]) for (const crim of [1, 2]) {
        const o = spec.run({ ...base, st: idx(s.code), to: idx(s.code), rel: r, have, crim });
        const lignes = [...o.rows, ...(Array.isArray(o.details) ? o.details : [])].map(([l, x]) => `${l} ${x}`).join(' | ');
        expect(lignes, `${k} ${s.code} ${r}`).not.toMatch(CITE);
      }
    }
    expect(sansCite('Class A misdemeanor (A.R.S. § 13-2810): up to 6 months (§ 13-707)')).toEqual(['Class A misdemeanor: up to 6 months', ['A.R.S. § 13-2810', '§ 13-707']]);
  });
  it('feeText never shows a negative fee', () => {
    for (const s of STATES) for (const r of [1, 2, 3, 4, 5]) expect(feeText(orderFor(s, r as 1))).not.toMatch(/-\$/);
  });
});

import { decouperPhrases } from '../src/lib/clamp';
describe('summary folding', () => {
  it('does not cut a sentence inside a US statute citation', () => {
    expect(decouperPhrases('The order is under Cal. Fam. Code § 6200 et seq. and is free. Then a hearing.')).toEqual(['The order is under Cal. Fam. Code § 6200 et seq. and is free.', 'Then a hearing.']);
  });
});
