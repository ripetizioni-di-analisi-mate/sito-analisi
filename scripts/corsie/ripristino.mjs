import { cloudflare } from './cloudflare.mjs';
const cf = cloudflare({ nome: 'sito-analisi' });
const d = (await cf.chiama(`${cf.base}/scripts/sito-analisi/deployments`)).deployments.slice(0, 5);
for (const x of d) console.log(x.created_on, x.versions.map((v) => `${v.version_id} ${v.percentage}%`).join(), x.annotations?.['workers/message'] ?? '-');
if (!/^completa /.test(d[0].annotations?.['workers/message'] ?? '') && !(await cf.chiama(`${cf.base}/scripts/sito-analisi/versions/${d[0].versions[0].version_id}`)).annotations?.['workers/message']?.startsWith('completa ')) { console.log('La versione online non è quella delle corsie: non tocco nulla'); process.exit(0); }
await cf.ripristina(d[1].versions[0].version_id);
console.log('ONLINE ORA', await cf.versioneOnline());
