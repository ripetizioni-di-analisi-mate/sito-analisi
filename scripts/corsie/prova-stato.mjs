// Prova del blocco e dello stato con riferimenti a parte (CORSIE_PROVA=…), senza toccare quelli veri.
import assert from 'node:assert/strict';
import { conLucchetto, git, ordine, salvaStato, statoBreve, cambiatiFra } from './stato.mjs';
const eventi = [];
const lavoro = (n) => conLucchetto(async () => { eventi.push(`+${n}`); await new Promise((r) => setTimeout(r, 1500)); eventi.push(`-${n}`); });
await Promise.all([lavoro(1), lavoro(2)]);
assert.equal(eventi[0][1], eventi[1][1]); assert.equal(eventi[2][1], eventi[3][1]); console.log('blocco ok', eventi.join(' '));
const prima = statoBreve();
salvaStato({ prova: 1 }, prima?._ref); const s = statoBreve(); assert.equal(s.prova, 1);
salvaStato({ ...s, prova: 2 }); assert.equal(statoBreve().prova, 2);
assert.throws(() => salvaStato({ ...s, prova: 3 })); console.log('stato ok: una scrittura vecchia viene rifiutata');
const sha = git('rev-parse', 'HEAD'); console.log('ordine', ordine(sha));
console.log('cambiati da 41d588026:', cambiatiFra('41d588026d3249ca3ac23a1b3ea865e5a1c09447', sha).length);
git('push', '-q', 'origin', `:refs/corsie/stato-${process.env.CORSIE_PROVA}`);
