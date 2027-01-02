import test from 'node:test'
import assert from 'node:assert/strict'
import {serieGuidate} from './eserciziario/serie-guidate.mjs'
import {compilaBanca} from '../src/lib/banca-eserciziario.mjs'

const t=String.raw
const domanda='Trova la velocità.|Find the velocity.|Halla la velocidad.'
const nota='Conta il segno.|The sign matters.|El signo importa.'
function esempio(b) {
  const {parte,s}=serieGuidate(b)
  for(const slug of ['a','b']) {
    parte(slug,'Moto|Motion|Movimiento',['spostamento'])
    for(const l of [1,2,3]) s(l,domanda,'x_i:m x_f:m t:s',i=>[-1-i,4+l,3],
      'v:m/s',(x,y,t)=>(y-x)/t,t`\frac{@2-@1}{@3}`,l===2?undefined:nota)
  }
}
test('i casi guida sono distinti dalle tracce e conservano segni, frazioni e unità',()=>{
  const [a,b]=compilaBanca(esempio).paragrafi
  assert.equal(a.gruppi.flatMap(g=>g.esercizi).length,24)
  assert.equal(b.gruppi[0].esercizi[0].n,25)
  assert.equal(a.guide.length,2)
  assert.equal(a.gruppi[0].esercizi[0].r,t`v=2\,\mathrm{m/s}`)
  assert.ok(a.guide[0].passaggi[2].includes(t`\frac{5-(-9)}{3}`))
  assert.equal(a.guide[0].passaggi.at(-1),t`v\simeq 4{,}6667\,\mathrm{m/s}`)
  assert.equal(compilaBanca(esempio,'en').paragrafi[0].guide[0].passaggi.at(-1),t`v\simeq 4.6667\,\mathrm{m/s}`)
})
test('un dato mancante, una guida ripetuta o una divisione per zero impediscono la pubblicazione',()=>{
  const {s}=serieGuidate({gruppo(){},es(){},guida(){}})
  const prova=f=>s(1,domanda,'x t',f,'v',(x,t)=>x/t,t`\frac{@1}{@2}`,nota)
  assert.throws(()=>prova(i=>[i]),/Dati incompleti/)
  assert.throws(()=>prova(i=>[i%8,1]),/Dati ripetuti/)
  assert.throws(()=>prova(i=>[i,8-i]),/non finito/)
})
test('la sostituzione numerica distingue gradi e radianti negli argomenti trigonometrici',()=>{
  const righe=[]
  const {s}=serieGuidate({gruppo(){},es(){},guida:(_,passi)=>righe.push(passi)})
  s(1,'','a:°',i=>[80+5*i],'y',a=>Math.cos(a*Math.PI/180),t`\cos(@1)`,nota)
  s(1,'','a:°',i=>[15+5*i],'y',a=>Math.sin(a*Math.PI/180),t`\sin\left(@1\right)`,nota)
  s(1,'','a:rad',i=>[i/8],'y',a=>Math.sin(a),t`\sin(@1)`,nota)
  assert.equal(righe[0][1],t`y=\cos(a)`)
  assert.equal(righe[0][2],t`y=\cos(120^\circ)`)
  assert.equal(righe[1][2],t`y=\sin\left(55^\circ\right)`)
  assert.equal(righe[2][2],t`y=\sin(1)`)
})
