import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,globSync} from 'node:fs'
import {compilaBanca} from '../src/lib/banca-eserciziario.mjs'
import {inglese} from './eserciziario/inglese.mjs'

const leggi=s=>[...s.matchAll(/\\text\{([^}]+)\}/g)].map(m=>m[1]).join(' ')
for(const p of globSync('strumenti/eserciziario/corsi/*/inglese.mjs')){
 const sorgente=readFileSync(p,'utf8')
 if(!sorgente.includes("from '../../inglese.mjs'"))continue
 test(p+' · alternativa corretta e spiegazione in tutte le lingue',async()=>{
  const modulo=(await import('../'+p)).default
  const chiavi=sorgente.split('\n').filter(s=>/\[[^\[\]]+\/[^\[\]]+\/[^\[\]]+\]/.test(s))
  for(const l of ['it','en','es','de','fr']){
   let n=0
   const lettere=new Set()
   const controlla=(testo,esito,soluzione)=>{
    const domanda=chiavi[n++]
    const [,pref,risp,coda]=domanda.match(/^([^\[]*)\[([^\]]+)\](.*)$/)
    const scelta=risp.split('/')[0]
    const opzioni=leggi(testo).split(/ [ABC]\) /)
    assert.equal(opzioni.length,4)
    assert.equal(opzioni[0],pref+'…'+coda)
    const esatta=leggi(esito)
    assert.equal(esatta.slice(3),scelta)
    lettere.add(esatta[0])
    assert.equal(opzioni[' ABC'.indexOf(esatta[0])],scelta)
    if(soluzione)assert.equal(leggi(soluzione),pref+scelta+coda)
   }
   for(const sezione of compilaBanca(modulo,l).paragrafi){
    for(const [j,g] of sezione.gruppi.entries()){
     for(const e of g.esercizi)controlla(e.t,e.r)
     if(j!==1)controlla(...sezione.guide[j/2].passaggi)
    }
   }
   assert.equal(n,chiavi.length)
   assert.equal(lettere.size,3)
  }
 })
}
test('rifiuta alternative identiche e frasi ripetute',()=>{
 const unita=inglese({parte(){},gruppo(){},es(){}})
 const frasi=s=>Array(26).fill(s).join('\n')
 assert.throws(()=>unita('x','','a',frasi('[now/now/then]'),'x','y'),/now/)
 assert.throws(()=>unita('y','','a',frasi('[a/b/c] repeated'),'x','y'),/repeated/)
})
