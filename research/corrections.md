# Corrections applied by build-states.py (2026-11-25)

`kinds`: the kind of a non-family order decides which order the finder shows for "neighbor, coworker or stranger" (harassment) and for "stalking or sexual assault". The automatic guess from the name was wrong for these, read against each order's own description in the raw rows:
- CO Civil Protection Order: covers any person and harassment grounds ($95 outside DV, sexual assault and stalking) → harassment.
- ND Disorderly Conduct Restraining Order, NH Civil Restraining Order, VA protective order for an act of violence, force or threat, OK order for non-family victims, NV Stalking and Harassment order, SC Restraining Order (harassment and stalking): orders against anyone for harassment → harassment.
- MI nondomestic PPO, MO order for stalking or sexual assault, CT civil protection order: stalking-based orders → stalking.
Montana links: leg.mt.gov paths unpadded by the researcher (title_0040 for title 40) gave 404; rewritten to the MCA site's own pattern (title_0400 …) on mca.legmt.gov, each checked 200 on 2026-11-25.
