// Che cosa è online: l'elenco dei file dell'ultima ricostruzione completa (artefatto di GitHub) più le modifiche
// delle corsie veloci, in refs/corsie/stato. refs/corsie/lucchetto impedisce a due pubblicazioni di sovrapporsi.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { randomUUID } from 'node:crypto';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { gunzipSync } from 'node:zlib';

const ZERO = '0'.repeat(40);
const SUFF = process.env.CORSIE_PROVA ? `-${process.env.CORSIE_PROVA}` : '';
const STATO = `refs/corsie/stato${SUFF}`, LUCCHETTO = `refs/corsie/lucchetto${SUFF}`;
export const ARTEFATTO = `stato-completo${SUFF}`;
const REPO = process.env.GITHUB_REPOSITORY;
const autore = { ...process.env, GIT_AUTHOR_NAME: 'Corsie', GIT_AUTHOR_EMAIL: 'noreply@github.com', GIT_COMMITTER_NAME: 'Corsie', GIT_COMMITTER_EMAIL: 'noreply@github.com' };
export const git = (...a) => execFileSync('git', a, { encoding: 'utf8', maxBuffer: 1 << 30, env: autore, stdio: ['pipe', 'pipe', 'pipe'] }).trim();
const gitCon = (input, ...a) => execFileSync('git', a, { input, encoding: 'utf8', maxBuffer: 1 << 30, env: autore }).trim();
const gh = (...a) => execFileSync('gh', ['api', ...a], { encoding: 'utf8', maxBuffer: 1 << 30 });
const attesa = (ms) => new Promise((ok) => setTimeout(ok, ms));

// Posizione di un commit nella storia di main: dice quale fra due versioni è la più recente.
export function ordine(sha) {
  const [owner, name] = REPO.split('/');
  const r = JSON.parse(gh('graphql', '-f', `query=query{repository(owner:"${owner}",name:"${name}"){object(oid:"${sha}"){... on Commit{history{totalCount}}}}}`));
  const n = r.data?.repository?.object?.history?.totalCount;
  if (!n) throw new Error(`Commit non trovato: ${sha}`);
  return n;
}
function punta(ref) { return git('ls-remote', 'origin', ref).split(/\s/)[0] || ZERO; }
function scriviRef(ref, prima, file, contenuto) {
  const blob = gitCon(contenuto, 'hash-object', '-w', '--stdin');
  const albero = gitCon(`100644 blob ${blob}\t${file}\n`, 'mktree');
  const commit = git('commit-tree', albero, '-m', file);
  git('push', '--no-verify', '-q', `--force-with-lease=${ref}:${prima === ZERO ? '' : prima}`, 'origin', `${commit}:${ref}`);
  return commit;
}
function leggiRef(ref, file) {
  const sha = punta(ref);
  if (sha === ZERO) return null;
  git('fetch', '-q', '--depth=1', '--no-tags', '--no-filter', 'origin', sha);
  return { sha, dati: JSON.parse(git('show', `${sha}:${file}`)) };
}

export async function conLucchetto(lavoro, massimo = 8 * 60_000) {
  const inizio = Date.now();
  let mio;
  for (;;) {
    try { mio = scriviRef(LUCCHETTO, ZERO, 'lucchetto.json', JSON.stringify({ run: process.env.GITHUB_RUN_ID, quando: Date.now(), firma: randomUUID() })); break; } catch { /* occupato */ }
    const altro = (() => { try { return leggiRef(LUCCHETTO, 'lucchetto.json'); } catch { return null; } })();
    // Una pubblicazione interrotta a metà non deve bloccare le altre per sempre.
    if (altro && Date.now() - altro.dati.quando > 10 * 60_000) {
      try { git('push', '-q', `--force-with-lease=${LUCCHETTO}:${altro.sha}`, 'origin', `:${LUCCHETTO}`); console.log('Tolto un blocco vecchio'); } catch { /* lo ha già tolto un'altra */ }
      continue;
    }
    if (Date.now() - inizio > massimo) throw new Error('Un’altra pubblicazione è in corso da troppo tempo');
    console.log('Aspetto che finisca un’altra pubblicazione…');
    await attesa(3000);
  }
  try { return await lavoro(); }
  finally { try { git('push', '-q', `--force-with-lease=${LUCCHETTO}:${mio}`, 'origin', `:${LUCCHETTO}`); } catch (e) { console.warn('Blocco non tolto:', e.message.slice(0, 200)); } }
}

// Solo la parte piccola dello stato (basta per decidere la corsia).
export const statoBreve = () => { const r = leggiRef(STATO, 'stato.json'); return r && { ...r.dati, _ref: r.sha }; };
// Elenco dei file della ricostruzione completa a cui lo stato si riferisce.
export function baseCompleta(stato) {
  const lista = JSON.parse(gh(`repos/${REPO}/actions/runs/${stato.base.run}/artifacts?name=${ARTEFATTO}&per_page=20`)).artifacts ?? [];
  const a = lista.filter((x) => !x.expired).sort((x, y) => y.id - x.id)[0];
  if (!a) throw Object.assign(new Error('Manca l’elenco dell’ultima ricostruzione completa'), { serveCompleta: true });
  const dove = mkdtempSync(join(tmpdir(), 'stato-'));
  const zip = join(dove, 'a.zip');
  writeFileSync(zip, execFileSync('gh', ['api', `repos/${REPO}/actions/artifacts/${a.id}/zip`], { maxBuffer: 1 << 30 }));
  execFileSync('unzip', ['-q', '-o', zip, '-d', dove]);
  const base = JSON.parse(gunzipSync(readFileSync(join(dove, 'stato-completo.json.gz'))));
  rmSync(dove, { recursive: true, force: true });
  return base; // { file, date }
}
export function salvaStato(stato, prima) {
  const { _ref, ...dati } = stato;
  return scriviRef(STATO, prima ?? _ref ?? ZERO, 'stato.json', JSON.stringify(dati));
}
// Elenco completo online = base + modifiche successive.
export function elencoOnline(base, recenti) {
  const file = { ...base };
  for (const [p, v] of Object.entries(recenti ?? {})) { if (v[0]) file[p] = [v[0], v[1]]; else delete file[p]; }
  return file;
}
// Modifiche fra due commit, anche con una copia poco profonda del repository.
export function cambiatiFra(da, a) {
  git('fetch', '-q', '--depth=1', '--no-tags', 'origin', da);
  return git('-c', 'core.quotePath=false', 'diff', '--name-status', '--no-renames', da, a).split('\n').filter(Boolean).map((r) => r.split('\t'));
}
