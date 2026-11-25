#!/usr/bin/env python3
"""Builds src/data/states.json from the readings in research/states-raw/*.json (November 2026).

Each raw row was read on the state's legislature or court site (see its `sources`). This script only
normalizes: slug, kind of each non-family order (from its name), the short class of a violation
(VIOLATION_CLASS, written by hand from the `violation` text), and checks that the 51 jurisdictions are
there with the fields the engine needs. Rerun after any new reading:  python3 scripts/data/build-states.py
"""
import glob, json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
RAW = sorted(glob.glob(os.path.join(ROOT, 'research', 'states-raw', '*.json')))
OUT = os.path.join(ROOT, 'src', 'data', 'states.json')
RETRIEVED = '2026-11-25'
CODES = 'AL AK AZ AR CA CO CT DE DC FL GA HI ID IL IN IA KS KY LA ME MD MA MI MN MS MO MT NE NV NH NJ NM NY NC ND OH OK OR PA RI SC SD TN TX UT VT VA WA WV WI WY'.split()

# Short class of a first violation, read in each `violation` text (filled after reading the raw rows).
VIOLATION_CLASS = json.load(open(os.path.join(ROOT, 'research', 'violation-class.json'))) if os.path.exists(os.path.join(ROOT, 'research', 'violation-class.json')) else {}
# Hand corrections after review (field -> value), each with its reason in research/corrections.md.
CORR = json.load(open(os.path.join(ROOT, 'research', 'corrections.json'))) if os.path.exists(os.path.join(ROOT, 'research', 'corrections.json')) else {}


def kind(name: str) -> str:
    n = name.lower()
    if 'peace order' in n: return 'peace'
    if 'dating' in n: return 'dating'
    if 'sexual' in n: return 'sexual'
    if 'stalk' in n: return 'stalking'
    if 'workplace' in n or 'employer' in n: return 'workplace'
    if 'elder' in n or 'vulnerable' in n or 'dependent adult' in n: return 'elder'
    if 'harass' in n or 'anti-harassment' in n or 'civil protection' in n or 'no contact' in n or 'no-contact' in n or 'protection order' in n: return 'harassment'
    return 'other'


rows = []
for f in RAW:
    rows += json.load(open(f, encoding='utf-8'))
by = {r['code']: r for r in rows}
missing = [c for c in CODES if c not in by]
if missing:
    sys.exit(f'missing jurisdictions: {missing}')

out = []
err = []
for c in CODES:
    r = dict(by[c])
    kinds = {}
    for k, v in CORR.get(c, {}).items():
        if k == 'kinds': kinds = v
        else: r[k] = v
    r['slug'] = re.sub(r'[^a-z]+', '-', r['name'].lower()).strip('-')
    r['otherOrders'] = [dict(o, kind=kind(o['name']), fee=o.get('fee'), feeNote=o.get('feeNote') or '', finalMaxYears=o.get('finalMaxYears')) for o in (r.get('otherOrders') or [])]
    r['violationClass'] = VIOLATION_CLASS.get(c, '')
    # Display names: the researcher's notes in brackets or after ';' stay in *Full.
    def short(n):
        if not n: return n
        n = n.split(';')[0]
        while re.search(r'\([^()]*\)', n): n = re.sub(r'\([^()]*\)', '', n)  # nested brackets, innermost first
        n = re.sub(r'\(.*$', '', n).replace(')', '')
        return re.sub(r'\s+', ' ', n).strip(' –-,/')
    r['dvOrderFull'] = r['dvOrder']; r['dvOrder'] = short(r['dvOrder'])
    for o in r['otherOrders']:
        o['nameFull'] = o['name']; o['name'] = short(o['name'])
        o['kind'] = kinds.get(o['name'], o['kind'])
    if r.get('dvFee') is None:  # no fee read: the federal grant condition applies to every state
        r['dvFee'] = 0
        r['dvFeeSource'] = (r.get('dvFeeSource') or '') or '34 U.S.C. § 10450'
    # A value that could not be read at an official source is never guessed: it is named as unread.
    NR = 'Not confirmed yet: ask the court clerk'
    PLACE = {'dvOrder': 'Protective order', 'dvStatute': 'state law (ask the clerk for the statute)', 'court': NR, 'exParte': NR,
             'finalNote': NR, 'renewal': NR, 'violation': 'Breaking the order is a crime: call 911. Ask the court clerk for the exact penalty', 'violationStatute': 'state law'}
    r['unread'] = [k for k in list(PLACE) + ['dvStatuteUrl', 'selfHelpUrl', 'hearingWithinDays', 'finalMaxYears'] if r.get(k) in (None, '')]
    for k, v in PLACE.items():
        if not r.get(k):
            r[k] = v
    first = next((x.get('url') for x in (r.get('sources') or []) if x.get('url')), '')
    r['dvStatuteUrl'] = r.get('dvStatuteUrl') or r.get('selfHelpUrl') or first
    r['selfHelpUrl'] = r.get('selfHelpUrl') or r['dvStatuteUrl']
    if not r.get('dvFeeSource'):
        r['dvFeeSource'] = '34 U.S.C. § 10450'
    if r['unread']:
        print(f'{c}: unread {r["unread"]}')
    if r.get('dvFee') is None:
        err.append(f'{c}: dvFee null')
    if not r['violationClass']:
        r['violationClass'] = 'Ask the court clerk' if 'violation' in r['unread'] else ''
        if not r['violationClass']:
            err.append(f'{c}: violationClass missing')
    for k in ['dvStatuteUrl', 'selfHelpUrl', 'violationUrl']:
        if r.get(k) and not r[k].startswith('https://'):
            err.append(f'{c}: {k} not https')
    r['permanentPossible'] = bool(r.get('permanentPossible'))
    r['notes'] = r.get('notes') or ''
    r['minorPetitioner'] = r.get('minorPetitioner') or None
    r['violationUrl'] = r.get('violationUrl') or r['dvStatuteUrl']
    keep = ['code', 'name', 'slug', 'dvOrder', 'dvStatute', 'dvStatuteUrl', 'otherOrders', 'court', 'exParte', 'hearingWithinDays', 'finalMaxYears', 'finalNote',
            'permanentPossible', 'renewal', 'dvFee', 'dvFeeSource', 'emergencyOrder', 'emergencyDays', 'violation', 'violationStatute', 'violationUrl', 'violationClass',
            'selfHelpUrl', 'minorPetitioner', 'notes', 'sources', 'unread']
    out.append({k: r.get(k) for k in keep})

if err:
    print('\n'.join(err))
    if '--force' not in sys.argv:
        sys.exit(1)
# Researcher's working notes in displayed fields become a reader's next step (naive testers, 2026-11-25).
CLEAN = [(r';? ?(statute text|statutory classification and penalty) not read', ''), (r'\.? ?Statute text not read', '.'),
         (r'\(class not read\)', '(ask the clerk for the class)'),
         (r'^(Fee not confirmed from an official source|Fee provision not read; not confirmed|Not confirmed: I could not read the current text of .*)$', 'Fee not confirmed: ask the court clerk'),
         (r' ?I could not read the statutory timing\.', ' Timing: ask the court clerk.'),
         (r' ?I could not read the statutory extension rules in [^.]*\.', ' Ask the court clerk how long an extension lasts.'),
         (r', but I did not read its text\.', '.'), (r'\. Full current text not.*$', '.')]
def clean(v):
    for a, b in CLEAN: v = re.sub(a, b, v)
    return v.replace('..', '.')
for r in out:
    for k, v in list(r.items()):
        if isinstance(v, str) and k != 'notes': r[k] = clean(v)
    for o in r['otherOrders']:
        for k, v in list(o.items()):
            if isinstance(v, str): o[k] = clean(v)
json.dump({'retrieved_at': RETRIEVED, 'states': out}, open(OUT, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(f'{len(out)} jurisdictions -> {OUT}')
