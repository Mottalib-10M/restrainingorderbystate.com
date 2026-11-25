#!/usr/bin/env node
/**
 * Parcours du tour 10 (testeurs naïfs, 2026-11-25) : comme _trame/test-naif/captures.mjs (iPhone 390 × 844, mémoire
 * vide, en-US), mais le visiteur CHOISIT son État sur l'accueil, puis on vérifie que les pages suivantes le reprennent.
 * Usage : node parcours.mjs <url-de-base> <dossier-neuf>
 */
import { createRequire } from 'module';
import { mkdirSync, writeFileSync, existsSync, readdirSync } from 'fs';
import { execFileSync } from 'child_process';
import { join } from 'path';
const require = createRequire('/opt/homebrew/lib/node_modules/');
const { chromium } = require('playwright');
const [base, out] = process.argv.slice(2);
if (!base || !out || (existsSync(out) && readdirSync(out).length)) { console.error('usage : node parcours.mjs <url> <dossier-neuf>'); process.exit(2); }
mkdirSync(out, { recursive: true });
const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, locale: 'en-US', isMobile: true, hasTouch: true });
const p = await ctx.newPage(); const erreurs = []; p.on('pageerror', (e) => erreurs.push(String(e)));
let n = 0; const parcours = []; const anomalies = [];
const shot = async (nom, quoi) => { n += 1; const f = `${String(n).padStart(2, '0')}-${nom}`; parcours.push(`${f} ${quoi}`); await p.screenshot({ path: join(out, `${f}-1.png`) }); await p.screenshot({ path: join(out, `${f}-TALL.png`), fullPage: true }); };
const go = async (chemin) => { await p.goto(new URL(chemin, base).href, { waitUntil: 'networkidle' }); await p.waitForTimeout(1200); };
const choix = async (sel) => (await p.locator(sel).first().evaluate((e) => e.options[e.selectedIndex].text));

await go('/en/');
await shot('accueil', '/en/ : premier passage, rien choisi');
// Le visiteur choisit Ohio puis « Neighbor, coworker or stranger » dans l'outil de l'accueil.
await p.selectOption('#home-finder-st', '36'); await p.selectOption('#home-finder-rel', '5'); await p.waitForTimeout(400);
await p.locator('#home-finder-st').scrollIntoViewIfNeeded();
await shot('accueil-ohio-voisin', '/en/ : Ohio et « Neighbor, coworker or stranger » choisis dans l’outil');
if (!(await p.locator('[data-mini="finder"]').first().innerText()).includes('Ohio')) anomalies.push('accueil : résultat sans Ohio après le choix');
for (const [chemin, sel] of [
  ['/en/how-long-does-a-restraining-order-last/', '#calc-expiry-st'],
  ['/en/restraining-order-cost/', '#calc-cost-st'],
  ['/en/how-to-get-a-restraining-order/', null],
  ['/en/civil-harassment-restraining-order/', '#calc-harassment-st'],
  ['/en/california-restraining-order/', '#calc-finder-st'],
  ['/en/texas-protective-order/', '#calc-finder-st'],
  ['/en/temporary-restraining-order/', null],
]) {
  await go(chemin);
  await shot(chemin.replace(/^\/en\/|\/$/g, ''), chemin);
  if (sel) parcours.push(`   état affiché par l'outil : ${await choix(sel).catch(() => '?')}`);
}
writeFileSync(join(out, 'parcours.txt'), parcours.join('\n') + '\n');
await b.close();
execFileSync('python3', ['-I', `${process.env.HOME}/Documents/GitHub/_trame/test-naif/decoupe.py`, out], { stdio: 'inherit' });
console.log(`parcours : ${n} écrans · erreurs JS : ${erreurs.length} ${erreurs.slice(0, 2).join(' | ')} · anomalies : ${anomalies.join(' | ') || 0}`);
