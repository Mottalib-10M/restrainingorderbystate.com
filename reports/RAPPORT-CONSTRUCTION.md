# Rapport de construction — restrainingorderbystate.com (site n° 4) — VALIDÉ au tour 12 (2026-11-27, factory du 27/11 portée)

## Domaine
Préféré : **restrainingorderbystate.com** (requête tête + promesse « by state », nom du dossier). Autres : protectiveorderbystate.com, orderofprotectionbystate.com. Tous LIBRE, passé vierge, .com ouvert (`reports/DOMAINES.md`).

## Le site
- **37 pages HTML** (29 indexables) : accueil (outil « quel ordre, combien, combien de temps »), 10 guides, 16 pages d'État (CA, TX, NY, FL, PA, IL, OH, GA, NC, MI, NJ, AZ, WA, VA, MA + peace order du Maryland), méthode, à propos, contact, politique éditoriale, widget, pages légales, embed.
- Données : `src/data/states.json`, 51 juridictions lues le 2026-11-25 sur les sites officiels (législatures, tribunaux) ; 4 lois fédérales lues sur govinfo (34 U.S.C. § 10450, 18 U.S.C. §§ 2262, 2265, 922(g)(8)). Brut : `research/states-raw/`, corrections motivées : `research/corrections.md`.
- **Valeur non lue = jamais devinée** : le champ `unread` la signale et la page dit « Not read at an official source yet ». 23 États entièrement lus ; lacunes fortes : Arkansas, Mississippi, Wisconsin (sites officiels inaccessibles d'ici), partielles : CA (sanction, délai d'audience), CO, MI, TN, WV, NV.
- Sécurité (sujet sensible) : bouton rouge « Quick exit » sur chaque page (remplace la page par une recherche météo, `location.replace`), Échap deux fois = sortie, bandeau 911 + National DV Hotline (1-800-799-7233, texte START au 88788) en haut de chaque page, ton sobre, aucun conseil personnalisé, aucune donnée envoyée, aucun cookie.
- Charte §10.5 : bleu marine #0A3161 + rouge #B31942 (drapeau US) ; favicon/logo plein cadre (barre rouge, deux flèches qui s'écartent).
- Tests : 65 vitest (dont 14 sur le moteur : 51 juridictions, gratuité VAWA, routes, dates, 29 février, chaque outil sur chaque État).

## npm run check
**EXIT 0** (après les 3 tours de testeurs) : snippets 29/29, unicité 0 paire trop proche, 0 FAQ recyclée, liens 0, layout 0 (29 pages × 4 largeurs), sources 301 (0 morte, 23 injoignables + 24 bloquées aux robots, à revérifier à la main), simulateurs 27/27, hreflang 0, portefeuille 0 lien / 0 copie, cookies 0, premier écran 0, droits 0, nombres 0, **contraste 0**, **saisie 0**, règles 0, mot-clé 0/27.

## Testeurs naïfs (§15.8) : NON PASSÉ
Trois tours de trois testeurs neufs (Dana 45 ans CA, Jordan 24 ans TX, Margaret 61 ans OH voisin) ; dossiers `reports/test-naif-2026-11-25{,-tour2,-tour3}/`.
| Tour | Clarté | Facilité | Utilité |
|---|---|---|---|
| 1 | 6 · 6 · 5 → 5,7 | 6 · 5 · 5 → 5,3 | 7 · 6 · 6 → 6,3 |
| 2 | 7 · 6 · 5 → 6,0 | 6 · 5 · 4 → 5,0 | 7 · 6 · 6 → 6,3 |
| 3 | 7 · 7 · 6 → 6,7 | 6 · 6 · 5 → 5,7 | 7 · 7 · 7 → 7,0 |
| 4 | 6 · 6 · 6 → 6,0 | 6 · 6 · 6 → 6,0 | 7 · 7 · 7 → 7,0 |
| 5 | 6 · 7 · 6 → 6,3 | 6 · 6 · 5 → 5,7 | 7 · 7 · 7 → 7,0 |
| 6 | 7 · 7 · 7 → 7,0 | 6 · 6 · 6 → 6,0 | 8 · 8 · 8 → 8,0 |
| 7 | 7 · 7 · 6 → 6,7 | 7 · 6 · 6 → 6,3 | 8 · 8 · 7 → 7,7 |
| 8 | 7 · 7 · 6 → 6,7 | 6 · 7 · 6 → 6,3 | 7 · 8 · 7 → 7,3 |
| 9 | 7 · 7 · 7 → 7,0 | 6 · 6 · 6 → 6,0 | 8 · 8 · 8 → 8,0 |
| 10 | 7 · 7 · 6 → 6,7 | 7 · 6 · 6 → 6,3 | 8 · 8 · 7 → 7,7 |

**État au 2026-11-25 22 h : seuil NON atteint après 10 tours** (Facilité bloquée entre 6,0 et 6,3 depuis le tour 4). `npm run check` = 0 sur 1c1cb94 ; dernier commit local après correction Texas (voir `git log`). Arrêt décidé : les blocages restants relèvent de la trame ou d'un choix éditeur, pas de retouches de copie.

Tours 7 à 10 : nom simple « Stalking protection order » + ligne « Name on the court form » ; ordre anti-stalking pour un voisin gratuit (VAWA) ; « Family or roommate, past or present » ; outil date de fin avec « Not yet » ; ligne « This phone remembers your answers… [Forget them] » ; Exit efface aussi `robs-state`/`robs-person` (dit dans Safety first) ; mini-outils en double retirés des pages durée, temporaire, coût ; intro Texas : durée propre à l'ordre anti-stalking.

Pour passer 7 en Facilité (décision éditeur / trame) :
1. Replier la source datée sous chaque résultat (« Source ▸ ») : règle de trame aujourd'hui.
2. Ligne d'écoute non conjugale (stalking, voisin) : aucune autre ligne vérifiée pour l'instant.
3. Liens vers formulaires/tribunal par État (données à lire, 51 juridictions).
4. Raccourcir l'intro de l'accueil et remplacer les cartes chiffrées ; retirer le bloc « TRO in a civil lawsuit ».
5. Vérifier Tex. Code Crim. Proc. art. 7B.007 (durée par défaut).

Défauts de trame relevés : check-test-naif trie les dossiers par nom (« tour9 » passe après « tour10 ») et regarde le git du dossier ; verrou Playwright ; citations clamp.ts ; libellés « change any figure » / « Set by this page » ; MiniSim sans mémoire ni état vide (fait ici, à porter) ; frise illisible à 390 px ; captures.mjs exige un dossier neuf et ne scripte pas de choix ; new-site.py écrit dans `_trame` ; règle de source datée sous chaque résultat qui pèse sur la clarté des sites juridiques.

Tours 4 à 6 (reprise du 2026-11-25 soir, git local du site, parcours scripté `reports/test-naif-2026-11-25-tour*/parcours.mjs` : le visiteur choisit Ohio + voisin sur l'accueil, puis on vérifie que les pages suivantes reprennent ses choix) :
- État vide par défaut (« Choose your state ») et **retenu entre les pages** (localStorage `robs-state`, repli silencieux si le stockage est bloqué) ; la **personne** aussi (`robs-person`) ; une page d'État part de son État (plus de « Set by this page ») ; les outils des guides ne partent plus de la Californie.
- Libellé « change any figure… » → « pick your own answers above to see your case » (test de trame copié adapté, commentaire à l'appui) ; un choix seulement retenu ne retire pas la mention d'exemple.
- Délai d'audience non lu : d'abord la fourchette usuelle sourcée (« Usually 10 to 21 days in most states; confirm with the court clerk », 33 des 38 lois qui en fixent un), ou la durée usuelle d'un guide officiel (Californie : « about 3 weeks », DV-500-INFO), puis le greffe. OH, MA, PA : délais en jours ouvrés (« court days (weekdays) »), dates calculées en jours de semaine.
- Frise : barre SVG masquée sous 640 px, statut en casse normale (« Same day » au lieu de « NEXT · MILESTONE »).
- Fond : un voisin qui harcèle est couvert par l'ordre anti-stalking là où il n'y a pas d'ordre de harcèlement (OH, TX, NJ, KS…), gratuit (34 U.S.C. § 10450) ; une seule loi citée par résultat ; lignes audience/tribunal de l'ordre conjugal retirées pour un autre ordre ; outil « date de fin » : « Do you already have a final order? ».

Corrigé entre les tours : notes de travail visibles (« not read ») → « ask the court clerk », phrase « you do not need to have been hit » + voisin couvert, chemin voisin/harcèlement depuis Safety first, coût par défaut $0, date d'exemple future, Exit expliqué pour téléphone, listes de 51 États repliées, frise contradictoire et encadré Texas retirés de la page étapes, conseils de preuves, ordre texan anti-stalking nommé, parenthèse NJ, « Law checked on ».
Blocages restants, surtout de trame : Californie par défaut et État non retenu entre pages ; « change any figure » et « Set by this page » (libellés de trame protégés par tests) ; citations de lois sous chaque résultat (règle de source datée) ; « The court sets the date: ask the clerk » en réponse principale là où aucun délai légal n'a été lu (CA, NY…).

## Volume par page (§2.0.2)
Non mesuré page par page dans le KP (pas fait dans ce lot). Fourchettes de l'étude KP du 2026-11-25 (`kp-brut/lot01-02`) :
| Page | Requête | Volume |
|---|---|---|
| / | restraining order | 10 k – 100 k |
| /order-of-protection/ | order of protection | 10 k – 100 k |
| /temporary-restraining-order/ | temporary restraining order | 10 k – 100 k |
| /how-to-get-a-restraining-order/ | how to get a restraining order | 10 k – 100 k |
| /california-restraining-order/ | restraining order california | 1 k – 10 k |
| /texas-protective-order/ | protective order texas | 1 k – 10 k |
| /new-york-order-of-protection/ | order of protection new york | 1 k – 10 k |
| /arizona-order-of-protection/ | az order of protection | 1 k – 10 k |
| /how-long-does-a-restraining-order-last/ | how long does a restraining order last | 1 k – 10 k |
| /restraining-order-cost/ | how much does it cost for a restraining order | 1 k – 10 k |
| /domestic-violence-restraining-order/ | domestic violence restraining order | 1 k – 10 k |
| /civil-harassment-restraining-order/ | civil harassment restraining order | 1 k – 10 k |
| /no-contact-order/ | no contact order | 1 k – 10 k |
| /emergency-protective-order/ | emergency protective order | 1 k – 10 k |
| /violating-a-restraining-order/ | violating a restraining order | 1 k – 10 k |
| /peace-order/ | peace order | 1 k – 10 k |
| FL, PA, IL, OH, GA, NC, MI, NJ, WA, VA, MA | — | non mesuré |

## Reste à faire avant la mise en ligne
1. Faire passer le test naïf : décider des points de trame ci-dessus (État par défaut vide ou mémorisé, libellé d'exemple pour menus, source repliable), puis 3 nouveaux testeurs.
2. Relire depuis un réseau US les États non lus (AR, MS, WI) et partiels (CA dont Fam. Code § 242 pour le délai d'audience, CO, MI, TN, WV, NV).
3. Vérifier à la main les 47 sources injoignables ou bloquées.
4. Volumes KP page par page (non mesurés), SERP géolocalisée à refaire.
5. Images OG (`npm run og`) non générées.
6. Achat du domaine, GitHub, déploiement : l'éditeur, par lot.

## Défauts de trame
1. `check-test-naif.py` compare tout le dépôt (`git diff` de HEAD) : des changements de `_trame/` par d'autres agents invalident le test de chaque site ; et un dossier de site non suivi par git n'est jamais vérifié. Il faudrait limiter le diff au dossier du site.
2. Verrou Playwright : `avec-verrou-playwright.sh` attend un dossier (mkdir) tandis que d'autres agents prennent `lockf -k` sur le même chemin (fichier) → attente infinie ; `npm run check` lance Playwright sans verrou.
3. `decouperPhrases` (clamp.ts) coupait aux abréviations de citations US (« Cal. Fam. Code ») : corrigé dans la copie du site + test, à reporter dans `_trame/_template/src/lib/clamp.ts`.
4. Libellé « change any figure to see your own result » faux pour les outils à menus seuls ; « Set by this page: Your state » maladroit ; aucun moyen de les adapter par site sans casser les tests de trame.
5. MiniSim : pas d'État par défaut vide ni de mémorisation du choix entre pages (reproche n° 1 des testeurs sur un site « par État »).
6. Frise : libellés de jalons illisibles à 390 px (« Today 2 3 », « NEXT · MILESTONE ») et une seule fourchette globale, sans état par État.
7. `captures.mjs` refuse un dossier non vide : prévoir le dossier neuf par défaut.
8. `new-site.py` ajoute une ligne à `_trame/icones-drapeau.txt` (écriture dans `_trame/` hors du brief) ; registre §19.1 non tenable sous ce brief.
9. Restes de brouillon des agents de recherche (g3 tools/, dl/, srv/) dans le scratchpad.

## 2026-11-26 : factory du 25/11 et du 26/11 portée (BRIEF-PORTAGE-26), tour 11
- Fusion trois voies (`git merge-file`) avec pour base le gabarit du site (`_trame/_template` au commit c30e997, d'où le
  site est parti) et la trame actuelle (d706803). Copiés tels quels (site = base) : scripts check-*, Clamp, GuideLayout,
  LegalIdentity, Sources, MentionExemple, MiniSimAutonome, kit, NumberField, Toggle, format ; nouveaux : Fond.astro,
  mini-etat.ts, tests trame-2026-11-25/26. Conflits réglés : clamp.ts, libelles-trame.ts, test testeurs-naifs (trame :
  elle contient déjà le correctif des citations US du site) ; MiniSim et mini-types = trame (mémoire « maison »
  `memoriser` et « Forget them » du site retirés : la trame retient et efface elle-même) ; BaseLayout (data-nav-liens
  text-white, Exit garde l'effacement de `robs-state`/`robs-person` + clés `-rapide`, Échap ×2, choix « Your state ») ;
  params-2026.json : personnage d'exemple unique (dépôt le 1er déc. 2026, ordre d'un an).
- Specs : État `choisir` + 6 boutons rapides (CA, TX, FL, NY, PA, IL), mémoire `robs-state` ; personne `choisir` (5 boutons)
  partout, mémoire `robs-person` ; « arrested or charged? » en boutons ; État d'arrivée (interstate) vide ; lignes
  secondaires en `details` ; TOUTES les citations de loi → repli « Sources » (aussi celles des données d'État, entre
  parenthèses, via `sansCite` ; 7 lignes à citation dans la phrase → « Set in the law (Sources) ») ; test vitest qui le
  vérifie sur 51 États × 5 personnes.
- Pages d'État : `locked: ['st']` ; exemples du texte : leurs choix (État, personne) fixés par la page, chiffres modifiables.
- Texte de fond replié (`<Fond>`) sur toutes les pages ; accueil : outil, encadré Safety first, résumé, liens des guides ;
  cartes chiffrées retirées ; tableau des 51 juridictions dans le repli.
- Menu par situation (exemple de REPORT-SITES) : « I am in danger now » · « A partner, ex or relative » · « A neighbor,
  coworker or stranger » · « Cost and how long it lasts » · « I already have an order » + « Your state » ; libellés courts
  sur la barre d'ordinateur (`court`, en-tête à 1 024 px), libellés complets sur téléphone, `sub` sur chaque rubrique.
- check-simulateurs : doublons retirés (page violences conjugales : personne fixée ; exemple Floride → Géorgie).
- package.json : `check:statique` / `check:navigateur` (sous verrou), `preview --host 127.0.0.1`.
- Défaut de factory (1er passage de check-puis-captures, rc 1) : `_template/scripts/check-layout.mjs` l. 356 (contrôle 7,
  hydratation) clique `main form input[inputmode="decimal"]` `.first()` sans filtrer les champs visibles ; depuis `<Fond>`
  (texte de fond replié), le premier champ chiffré peut être dans un repli fermé (exemple de la page Californie) →
  `locator.click` attend 30 s puis le script plante (TimeoutError), sans message de contrôle. Contourné dans le site :
  jour et durée en listes (plus aucun champ chiffré), sans toucher au script.
- Passages de check-puis-captures : 1 (check-layout plante, champ chiffré dans un repli, défaut ci-dessus) ; 2 (en-tête
  trop plein de 62 px à 1 024 px : libellés courts raccourcis) ; 3 (premier écran : intros CA, violences conjugales et
  Texas raccourcies, faits inchangés) ; 4 : rc 0 (navigateur + captures sous le verrou, statique à 0 lancé à part sur le
  même code). Commit testé 578900b.
- **Tour 11** (`reports/test-naif-2026-11-26-tour11`) : un cas `--neuf` par persona (07 Dana, Californie + ex-mari ;
  08 Jordan, page Texas + « Someone I dated » ; 09 Margaret, page harcèlement + Ohio). Notes 8/7/8 · 8/8/8 · 7/8/7 →
  **7,7 / 7,7 / 7,7** (tour 10 : 6,7 / 6,3 / 7,7). `check-test-naif.py` : 0 défaut → **VALIDÉ**.
- Reste (synthèse du tour 11, pistes non faites pour garder la version testée) : phrase « despite its name » sous l'ordre
  ohioen anti-stalking (à rédiger sur Ohio Rev. Code § 2903.214) ; texte de fond qui ne suit pas l'État choisi ; étape
  suivante sous les résultats non conjugaux ; ligne VAWA redondante quand le prix est déjà $0 ; jargon du texte replié ;
  Tex. Code Crim. Proc. art. 7B.007 toujours à vérifier ; reste avant mise en ligne inchangé (sources injoignables, États
  non lus, volumes KP, images OG, domaine).
- Défauts de factory vus : check-layout.mjs l. 356 (ci-dessus) ; deux replis à la suite (Clamp « Read the rest of this
  answer » puis Fond « Read the full explanation ») jugés en doublon par 2 testeurs sur 3 ; check-puis-captures relance
  check:statique (~55 min, check-sources) à chaque passage ; file du verrou Playwright ~1 h par passage.

## 2026-11-27 : factory du 27/11 portée (C, D, D3, D4, D5, D6), tour 12
- Fusion trois voies en une fois : base = `_trame/_template` au commit d706803 (factory portée le 26/11), trame =
  d176c91 puis eb57ea2 (D6). Conflits : PageLayout (prop `hero` de la trame prise), mini-specs (`getSpec` mémoïsé qui
  garde `nettoyer`, `KINDS` devenu fonction, orders.test.ts adapté). package.json : tsc, check-charte,
  check-reste-autre-site, relever-statique. astro.config : `lastmod` en chaîne ISO (tsc).
- Specs : `ensuite` sous chaque résultat (dépôt au tribunal du comté et lien « How to file », police quand aucun ordre
  civil, demande de dispense de frais quand l'ordre est payant, renouvellement avant la date de fin, 911 après une
  violation, procureur pour l'ordre pénal) ; alertes et notes qui disaient déjà l'étape suivante déplacées (allègement) ;
  `dateExemple` (date du jour) sur l'outil de calendrier. Pas de `reponse` (aucun outil à verdict), pas d'`<Exemple>`
  (aucun texte d'exemple chiffré sous l'outil : les exemples sont des outils dans le texte replié), 27d vert sans
  `lignesLibres`.
- Reproches du tour 11 traités : ligne VAWA « $0 » masquée quand le frais est déjà $0 ; texte de la page harcèlement
  sans la Californie, outil d'exemple qui reprend l'État retenu ; Ohio « Despite its name » d'après Ohio Rev. Code
  § 2903.214(C)(1) lu (copie archivée du 2026-10-09, `reports/sources-2026-11-27/`) ; Texas ch. 7B : art. 7B.007(a)
  lu le 2026-11-27, « No end date » remplacé par « For life or a shorter period the judge writes; 2 years if the order
  states no period » (`term`, `fitTerm`) ; deux replis à la suite : libellé Fond du correctif C.
- check-simulateurs (correctif C, citations insensibles à la casse) : « art. 17.292 » restait dans un résultat ;
  `CITE` du site accepte « art. » en minuscule.
- Navigateur + captures : passage 1 rc 1 (gestes `[data-choix=1]` refusés par Playwright : sélecteur CSS invalide sans
  guillemets), passage 2 rc 0 avec `[data-choix="1"]`. Commit testé 462e7d0.
- **Tour 12** (`reports/test-naif-2026-11-27-tour12`) : 8/8/8 · 8/8/7 · 7/8/7 → **7,7 / 8,0 / 7,3** (tour 11 :
  7,7 / 7,7 / 7,7).
- Défauts de factory : `_trame/test-naif/PROMPT-TESTEURS-MODELE.md` et en-tête de captures.mjs donnent
  `[data-choix=13]` (sélecteur invalide quand la valeur commence par un chiffre : écrire `[data-choix="13"]`) ;
  césure dans les lignes du résultat (« oth-er », « vio-lence ») ; lien de l'étape suivante en double avec le `cta`
  de la spec quand ils mènent à la même page ; `lot-testeur-K.txt` met le cas du testeur en fin de lot, pas en tête.
