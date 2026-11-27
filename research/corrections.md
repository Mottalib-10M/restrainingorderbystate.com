# Corrections applied by build-states.py (2026-11-25)

`kinds`: the kind of a non-family order decides which order the finder shows for "neighbor, coworker or stranger" (harassment) and for "stalking or sexual assault". The automatic guess from the name was wrong for these, read against each order's own description in the raw rows:
- CO Civil Protection Order: covers any person and harassment grounds ($95 outside DV, sexual assault and stalking) → harassment.
- ND Disorderly Conduct Restraining Order, NH Civil Restraining Order, VA protective order for an act of violence, force or threat, OK order for non-family victims, NV Stalking and Harassment order, SC Restraining Order (harassment and stalking): orders against anyone for harassment → harassment.
- MI nondomestic PPO, MO order for stalking or sexual assault, CT civil protection order: stalking-based orders → stalking.
Montana links: leg.mt.gov paths unpadded by the researcher (title_0040 for title 40) gave 404; rewritten to the MCA site's own pattern (title_0400 …) on mca.legmt.gov, each checked 200 on 2026-11-25.

## 2026-11-25 (tour 4 des testeurs naïfs)
- `hearingCourtDays` (OH, MA, PA) : le délai d'audience est compté en jours ouvrés du tribunal, d'après les notes de lecture : Ohio R.C. 3113.31(D)(2)(a) « 10 court days », Mass. G.L. c. 209A § 4 « 10 court business days », 23 Pa.C.S. § 6107(a) « 10 business days ».
- `hearingUsualDays` / `hearingUsualSource` (CA) : aucun délai légal lu (Fam. Code § 242 inaccessible) ; la fiche officielle DV-500-INFO (lue, rev. 1er janv. 2025) dit « usually about three weeks after filing » : affiché comme durée usuelle, jamais comme délai légal.

## 2026-11-27 (portage factory D, reproche du tour 11)
- TX, ordre du ch. 7B (agression sexuelle, harcèlement obsessionnel, traite) : `finalMaxYears` 0 (« No end date ») remplacé par `term` lu dans Tex. Code Crim. Proc. art. 7B.007(a) (tcss.legis.texas.gov, lu le 2026-11-27, copie `reports/sources-2026-11-27/CR.7B.htm`) : « may be effective for the duration of the lives of the offender and victim or for any shorter period stated in the order. If a period is not stated in the order, the order is effective until the second anniversary ». Corrigé directement dans `src/data/states.json` (comme les corrections du 25/11 : relancer build-states.py perdrait `hearingUsualDays` et `hearingCourtDays`).
