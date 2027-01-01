import {coniche} from '../../coniche.mjs'

export default function(b){
 const {parte}=b,{s,righe,dati}=coniche(b),T=String.raw
 const simboli={'!':T`\lnot `,'&':T`\land `,'|':T`\lor `,'>':T`\Rightarrow `,'~':T`\Leftrightarrow `,'^':T`\oplus `}
 const tex=p=>[...p].map(c=>simboli[c]||c).join('')
 const tuple=r=>'('+[...r].join(',')+')'
 const righe2=['11','10','01','00'],righe3=righe2.flatMap(r=>[r+'1',r+'0'])
 const tabella=p=>p.includes('C')?righe3:righe2
 // Un operatore binario per livello. Le parentesi determinano l’ordine.
 function valore(p,r){
  if(p.length===1)return Number(r['ABC'.indexOf(p)])
  let d=0
  for(let i=0;i<p.length;i++){
   const c=p[i]
   if(c==='(')d++
   if(c===')')d--
   if(d||!'&|>~^'.includes(c))continue
   const x=valore(p.slice(0,i),r),y=valore(p.slice(i+1),r)
   return Number({'&':x&&y,'|':x||y,'>':x<=y,'~':x===y,'^':x!==y}[c])
  }
  if(p[0]==='!')return 1-valore(p.slice(1),r)
  if(p[0]==='('&&p.at(-1)===')')return valore(p.slice(1,-1),r)
  throw Error(p)
 }
 const riga=(p,r)=>[T`(A,B,C)=${tuple(r)},\quad P=${tex(p)}`,T`P=${tex(p.replace(/[ABC]/g,c=>r['ABC'.indexOf(c)]))}=${valore(p,r)}`]
 const pref=p=>d=>p.split('|').map((x,i)=>x+' '+d.split('|')[i]).join('|')
 const bin=pref('Usa 1 per vero e 0 per falso.|Use 1 for true and 0 for false.|Usa 1 para verdadero y 0 para falso.')
 const tab=(l,t,elenco,f,passi,nota)=>{
  const v=typeof elenco==='string'?elenco.split(' '):elenco
  s(l,t,v.map((_,i)=>[i]),i=>f(v[i]),passi,nota)
 }
 const calcola=(l,t,casi,passi,nota)=>tab(l,bin(t),casi,x=>riga(x.slice(4),x.slice(0,3)),passi,nota)
 const riscrivi=(l,t,casi,passi,nota)=>tab(l,t,casi,x=>x.split('/').map(tex),passi,nota)
 const elenco=rr=>rr.length?T`\{${rr.map(tuple).join(',')}\}`:T`\emptyset`

 parte('valori','Valutare una regola|Evaluating a rule|Evaluar una regla',['proposizione','proposizioni-composte','negazione','congiunzione','disgiunzione-inclusiva','disgiunzione-esclusiva'])
 calcola(1,T`Per una domanda $A$ indica firma, $B$ pagamento, $C$ allegato. Calcola il valore della condizione $P$.|For an application $A$ means signed, $B$ paid and $C$ attachment present. Find the value of condition $P$.|En una solicitud $A$ indica firma, $B$ pago y $C$ anexo. Calcula el valor de la condición $P$.`,
 '110:A&!C 001:B|C 011:!B&C 100:!A|B 010:A&!B 101:!C|A')
 calcola(2,T`Valuta $P$ iniziando dalla parentesi. Il simbolo $\lor$ include il caso in cui entrambe le alternative sono vere.|Evaluate $P$ starting inside the brackets. The symbol $\lor$ includes the case where both alternatives are true.|Evalúa $P$ empezando por el paréntesis. El símbolo $\lor$ incluye el caso en que ambas opciones son verdaderas.`,
 '110:(A|B)&C 011:!(A|B)&C 101:(A&!B)|C 001:!A&(B|C) 111:B&!(C&A) 000:!(A&B)|C 110:A&!(B&C)',
 [T`B\land C=1\land0=0`,T`\lnot(B\land C)=1,\qquad A=1`],
 'La negazione agisce su tutta la parentesi. Per rendere falsa la congiunzione interna basta che manchi C. Il secondo fattore diventa vero e coincide in valore con il primo.|Negation applies to the whole bracket. A false C is enough to make the inner conjunction false. The second factor becomes true and matches the first.|La negación afecta a todo el paréntesis. Basta que C sea falsa para que la conjunción interna sea falsa. El segundo factor se vuelve verdadero y coincide con el primero.')
 calcola(2,T`Per una prenotazione $A$ indica conferma, $B$ avviso per email, $C$ avviso per SMS. Valuta $P$ sapendo che $\oplus$ significa esattamente una delle due alternative.|For a booking $A$ means confirmation, $B$ email notice, $C$ text notice. Evaluate $P$ where $\oplus$ means exactly one of the two alternatives.|En una reserva $A$ indica confirmación, $B$ aviso por correo y $C$ aviso por SMS. Evalúa $P$ sabiendo que $\oplus$ significa exactamente una de las dos alternativas.`,
 '111:A&(B^C) 101:A&(B^C) 011:!A&(B^C) 001:(A|B)^C 110:A^(B&C) 010:!(B^C)|A')
 calcola(3,T`Calcola $P$ separando i due blocchi. Il simbolo $\oplus$ indica la disgiunzione esclusiva.|Evaluate $P$ by working out each block separately. The symbol $\oplus$ means exclusive OR.|Calcula $P$ separando los dos bloques. El símbolo $\oplus$ indica la disyunción exclusiva.`,
 '110:(A&!C)^(B|C) 101:(!A|B)^(A&C) 001:!(A|C)&(!B^C) 111:(A^B)|!(B&!C) 011:!(A&B)^(B&C) 100:(A|!C)&!(B^C) 010:(A^B)&!(C|A)',
 [T`A\oplus B=0\oplus1=1`,T`C\lor A=0\lor0=0,\qquad\lnot(C\lor A)=1`],
 'I valori diversi rendono vero il primo blocco. Nel secondo sono falsi entrambi i termini interni e la negazione cambia il valore in vero. Verifica che il solo dato positivo B soddisfa entrambi i blocchi.|Different values make the first block true. In the second, both inner terms are false so negation gives true. Check that B alone being true satisfies both blocks.|Los valores distintos hacen verdadero el primer bloque. En el segundo los dos términos internos son falsos y la negación da verdadero. Comprueba que con solo B verdadera se cumplen ambos bloques.')

 parte('de-morgan','Negare una condizione composta|Negating a compound condition|Negar una condición compuesta',['equivalenza-logica','de-morgan','negazione-quantificatori','ne-ne-e-ma'])
 riscrivi(1,'Nega la condizione data. Lascia le negazioni solo sulle singole lettere.|Negate the condition. Leave negations only on individual letters.|Niega la condición. Deja las negaciones solo sobre letras individuales.',
 'A&!B/!A|B !A&C/A|!C !B&!C/B|C B|!A/!B&A !C|A/C&!A !A|!B/A&B')
 riscrivi(2,'Elimina la negazione esterna senza cambiare il valore della formula. Usa le leggi di De Morgan.|Remove the outer negation without changing the truth value. Use De Morgan’s laws.|Elimina la negación exterior sin cambiar el valor de verdad. Aplica las leyes de De Morgan.',
 '!((A&B)|C)/(!A|!B)&!C !(A|(B&!C))/!A&(!B|C) !((!A|B)&C)/(A&!B)|!C !((A&!C)|!B)/(!A|C)&B !(B&(!A|!C))/!B|(A&C) !(!C|(A&B))/C&(!A|!B) !(A&(!B|C))/!A|(B&!C)',
 [T`\lnot(A\land(\lnot B\lor C))\equiv\lnot A\lor\lnot(\lnot B\lor C)`,T`\lnot(\lnot B\lor C)\equiv\lnot\lnot B\land\lnot C`],
 'La congiunzione esterna diventa una disgiunzione. Nega poi la parentesi interna e cancella la doppia negazione. Se A è falsa, sia la formula data sia la nuova risultano vere.|The outer conjunction becomes a disjunction. Negate the inner bracket next and cancel the double negation. If A is false, both the given formula and its new form are true.|La conjunción exterior pasa a ser una disyunción. Niega luego el paréntesis interior y elimina la doble negación. Si A es falsa, la fórmula original y la nueva son verdaderas.')
 const limiti=tipo=>x=>{
  const [a,d]=x
  return tipo===1?[T`${a}\le x\le ${d}`,T`x\le ${a-1}\lor x\ge ${d+1}`]:[T`x\le ${a}\lor x\ge ${d}`,T`${a+1}\le x\le ${d-1}`]
 }
 tab(2,'Il numero intero $x$ di verbali firmati deve rispettare entrambi i limiti indicati. Scrivi la negazione usando limiti inclusivi.|The integer number $x$ of signed reports must meet both limits. Write the negation using inclusive bounds.|La cantidad entera $x$ de actas firmadas debe cumplir ambos límites. Escribe la negación con límites inclusivos.',
 [[5,12],[9,17],[14,20],[8,11],[19,31],[3,15]],limiti(1))
 tab(3,'Una verifica scatta quando il numero intero $x$ di pratiche soddisfa la condizione scritta. Nega la condizione e indica il più piccolo e il più grande valore senza verifica.|A check is triggered when the integer case count $x$ meets the given condition. Negate it and give the smallest and largest counts avoiding a check.|Se activa una revisión cuando el número entero $x$ de expedientes cumple la condición. Niégala e indica el menor y el mayor número sin revisión.',
 [[4,19],[7,32],[15,26],[28,44],[22,25],[6,8],[12,21]],limiti(2),
 [T`\lnot(x\le12\lor x\ge21)\equiv(x>12)\land(x<21)`,T`x>12\iff x\ge13,\qquad x<21\iff x\le20`],
 'Per evitare la verifica entrambe le condizioni devono essere false. Poiché il conteggio è intero, passa al successivo e al precedente. I valori 12 e 21 attivano la verifica, mentre 13 e 20 la evitano.|Both conditions must be false to avoid the check. For integers use the next and previous counts. The values 12 and 21 trigger the check while 13 and 20 avoid it.|Para evitar la revisión ambas condiciones deben ser falsas. Como el recuento es entero, usa el siguiente y el anterior. Los valores 12 y 21 activan la revisión, mientras que 13 y 20 la evitan.')

 parte('traduzione','Dal testo alla formula|From words to symbols|Del texto a la fórmula',['solo-se','a-meno-che','ne-ne-e-ma','negazione-quantificatori','implicazione','disgiunzione-esclusiva'])
 // La frase è localizzata, le tre edizioni usano la medesima chiave simbolica.
 const frase=(l,t,elenco,passi,nota)=>tab(l,t,elenco,x=>{
  const [p,...lingue]=x.split('|')
  return [lingue.map(u=>u.split('/').length>1?righe(...u.split('/').map(w=>T`\text{${w}}`)):T`\text{${u}}`),tex(p.replaceAll('∨','|'))]
 },passi,nota)
 frase(1,T`Per un invio $A$ indica firma, $B$ timbro e $C$ allegato. Traduci la descrizione in simboli. Usa $\oplus$ per la disgiunzione esclusiva.|For a submission $A$ means signature, $B$ stamp and $C$ attachment. Translate the description into symbols. Use $\oplus$ for exclusive OR.|En un envío $A$ indica firma, $B$ sello y $C$ anexo. Traduce la descripción a símbolos. Usa $\oplus$ para la disyunción exclusiva.`,[
 'A&!B|Firma ma nessun timbro|Signature but no stamp|Firma pero sin sello',
 '!B&!C|Né timbro né allegato|Neither stamp nor attachment|Ni sello ni anexo',
 'A^C|Firma o allegato,/non entrambi|Signature or attachment,/not both|Firma o anexo,/pero no ambos',
 'B∨C|Timbro o allegato o entrambi|Stamp or attachment or both|Sello o anexo o ambos',
 '!A&C|Allegato senza firma|Attachment without signature|Anexo sin firma',
 '!(A&B)|Non ci sono sia firma/sia timbro|Signature and stamp/are not both present|No están a la vez/firma y sello'
 ])
 const accesso=pref('Poni $A$ per «entro», $B$ per «ho il badge», $C$ per «ho il codice».|Let $A$ mean “I enter”, $B$ “I have a badge”, $C$ “I have the code”.|Usa $A$ para «entro», $B$ para «tengo tarjeta» y $C$ para «tengo el código».')
 frase(2,accesso('Traduci in simboli usando una sola implicazione.|Translate into symbols using one implication.|Traduce a símbolos usando una sola implicación.'),[
 'A>B|Entro solo se ho il badge|I enter only if I have a badge|Entro solo si tengo tarjeta',
 'C>A|Se ho il codice entro|If I have the code I enter|Si tengo el código entro',
 'A>!C|Entro solo se/non ho il codice|I enter only if/I lack the code|Entro solo si/no tengo el código',
 '!B>!A|Se non ho il badge non entro|If I lack a badge I stay out|Si no tengo tarjeta no entro',
 'B>C|Se ho il badge/ho il codice|If I have a badge/I have the code|Si tengo tarjeta/tengo el código',
 'C>B|Ho il codice/solo se ho il badge|I have the code/only with a badge|Tengo el código/solo si tengo tarjeta',
 'A>(B&C)|Per entrare mi servono/badge e codice|To enter I need/both a badge and the code|Para entrar necesito/tarjeta y código'
 ],[T`A\Rightarrow B,\qquad A\Rightarrow C`,T`(A\Rightarrow B)\land(A\Rightarrow C)\equiv\lnot A\lor(B\land C)`],
 'Il badge e il codice sono entrambi necessari in caso di ingresso. Se entro senza codice la regola è violata, anche se ho il badge. Il possesso di entrambi da solo non obbliga a entrare.|A badge and the code are both necessary for entry. Entering without the code breaks the rule even with a badge. Having both does not force me to enter.|La tarjeta y el código son necesarios para entrar. Entrar sin el código incumple la regla aun con tarjeta. Tener ambos no obliga a entrar.')
 frase(2,T`Per la consegna $A$ indica «parto», $B$ «piove», $C$ «ricevo un avviso». Scrivi un’implicazione. Leggi «P a meno che Q» come «se non Q allora P».|For a delivery $A$ means “I leave”, $B$ “it rains”, $C$ “I receive an alert”. Write an implication. Read “P unless Q” as “if not Q then P”.|Para la entrega $A$ indica «salgo», $B$ «llueve», $C$ «recibo un aviso». Escribe una implicación. Lee «P a menos que Q» como «si no Q, entonces P».`,[
 '!B>A|Parto a meno che non piova|I leave unless it rains|Salgo a menos que llueva',
 '!C>!A|Non parto a meno che/non riceva un avviso|I stay put unless/I receive an alert|No salgo a menos que/reciba un aviso',
 '!C>A|Parto/salvo avviso|I leave unless/I receive an alert|Salgo salvo que/reciba un aviso',
 '!B>!A|Non parto a meno che non piova|I stay put unless it rains|No salgo a menos que llueva',
 '!(B∨C)>A|Parto a meno che piova/o riceva un avviso|I leave unless it rains/or I receive an alert|Salgo a menos que llueva/o reciba un aviso',
 '!(B&C)>!A|Non parto a meno che piova/e riceva anche un avviso|I stay put unless it rains/and I also receive an alert|No salgo a menos que llueva/y reciba además un aviso'
 ])
 frase(3,T`Per una pratica $x$, $F(x)$ indica la presenza della firma e $R(x)$ la registrazione. Nega la frase. Usa $\forall$ per «ogni» ed $\exists$ per «esiste almeno una».|For a file $x$, $F(x)$ means signed and $R(x)$ means registered. Negate the statement. Use $\forall$ for “every” and $\exists$ for “at least one”.|Para un expediente $x$, $F(x)$ indica la firma y $R(x)$ el registro. Niega la frase. Usa $\forall$ para «cada» y $\exists$ para «existe al menos uno».`,[
 T`\exists x\,!F(x)|Tutte sono firmate|All files are signed|Todos están firmados`,
 T`\forall x\,!R(x)|Almeno una è registrata|At least one is registered|Al menos uno está registrado`,
 T`\exists x\,R(x)|Nessuna è registrata|No file is registered|Ninguno está registrado`,
 T`\forall x\,F(x)|Almeno una è senza firma|At least one file is unsigned|Al menos uno está sin firmar`,
 T`\exists x\,(F(x)&R(x))|Nessuna è sia firmata/sia registrata|No file is both signed/and registered|Ninguno está firmado/y registrado a la vez`,
 T`\forall x\,(!F(x)∨!R(x))|Almeno una è sia firmata/sia registrata|At least one file is both/signed and registered|Al menos uno está firmado/y registrado a la vez`,
 T`\exists x\,(F(x)&!R(x))|Tutte le pratiche firmate/sono registrate|Every signed file/is registered|Todo expediente firmado/está registrado`
 ],[T`\forall x\,(F(x)\Rightarrow R(x))`,T`\lnot\forall x\,(F(x)\Rightarrow R(x))\equiv\exists x\,\lnot(F(x)\Rightarrow R(x))`],
 'Per smentire una regola universale basta una pratica che la violi. Cerca una pratica firmata ma non registrata. Una pratica senza firma non smentirebbe la regola, perché non soddisfa la premessa.|One violating file refutes a universal rule. Look for a signed file that is not registered. An unsigned file would not refute the rule because it fails the premise.|Basta un expediente que incumpla la regla universal. Busca uno firmado pero sin registrar. Uno sin firma no refutaría la regla porque no cumple la premisa.')

 parte('implicazione','La regola e le sue violazioni|A rule and its violations|Una regla y sus incumplimientos',['implicazione','lettura-implicazione','negazione-implicazione','implicazione-come-disgiunzione','doppia-implicazione'])
 calcola(1,'Valuta la regola $P$. Ricorda che un antecedente falso rende vera l’implicazione.|Evaluate rule $P$. Remember that a false antecedent makes an implication true.|Evalúa la regla $P$. Recuerda que un antecedente falso hace verdadera la implicación.',
 '011:A>B 011:B>A 110:B>!A 101:!C>B 100:!B>C 000:A>!C')
 riscrivi(2,'Nega l’implicazione. Scrivi la condizione che la rende falsa senza usare frecce.|Negate the implication. Write its failure condition without arrows.|Niega la implicación. Escribe la condición que la hace falsa sin usar flechas.',
 '!A>B/!A&!B A>!B/A&B (A&B)>C/(A&B)&!C A>(B|C)/A&(!B&!C) (A|C)>!B/(A|C)&B !A>(B&C)/!A&(!B|!C) (A&!B)>(C|B)/(A&!B)&(!C&!B)',
 [T`\lnot(P\Rightarrow Q)\equiv P\land\lnot Q`,T`P=A\land\lnot B,\quad\lnot Q=\lnot(C\lor B)\equiv\lnot C\land\lnot B`],
 'Conserva la premessa e nega la conclusione. La negazione di B compare due volte e basta imporla una volta. Con A vera e con B e C false la regola di partenza è effettivamente violata.|Keep the premise and negate the conclusion. The negation of B occurs twice and need only be imposed once. With A true and both B and C false the original rule is indeed violated.|Conserva la premisa y niega la conclusión. La negación de B se repite y basta imponerla una vez. Con A verdadera y B y C falsas se incumple la regla original.')
 riscrivi(2,T`Riscrivi la regola con i soli connettivi $\lnot,\land,\lor$ senza modificarne il valore di verità.|Rewrite the rule using only $\lnot,\land,\lor$ without changing its truth value.|Reescribe la regla usando solo $\lnot,\land,\lor$ sin cambiar su valor de verdad.`,
 'B>!C/!B|!C !C>!A/C|!A (B|C)>A/(!B&!C)|A A>(B&!C)/!A|(B&!C) (B&!C)>!A/(!B|C)|!A (!A|B)>(C&A)/(A&!B)|(C&A)')
 const casi=(p,f)=>T`(A,B,C)\in`+elenco(righe3.filter(r=>valore(p,r)===f))
 tab(3,bin('Elenca tutte le terne $(A,B,C)$ che rendono falsa la doppia implicazione.|List all triples $(A,B,C)$ making the biconditional false.|Enumera todas las ternas $(A,B,C)$ que hacen falsa la doble implicación.'),
 'A~(B&C) B~(!A|C) !C~(A&B) (A|!C)~B (B&!C)~!A (A&B)~(A&C) C~(A|B)',p=>[tex(p),casi(p,0)],
 [T`C=1,\quad A\lor B=0\ \Longrightarrow\ (0,0,1)`,T`C=0,\quad A\lor B=1\ \Longrightarrow\ (1,1,0),(1,0,0),(0,1,0)`],
 'I due lati devono avere valori diversi. Con C vera esiste una sola coppia possibile. Con C falsa vanno bene tutte le coppie tranne quella con due zeri. Le quattro terne rimaste rendono vera la doppia implicazione.|The two sides must differ. With C true only one pair works. With C false all pairs except two zeros work. The other four triples make the biconditional true.|Los lados deben tener valores diferentes. Con C verdadera solo sirve una pareja. Con C falsa sirven todas salvo la de dos ceros. Las otras cuatro ternas hacen verdadera la doble implicación.')

 parte('direzione','Scambio e negazione dei due termini|Swapping and negating the two terms|Intercambiar y negar los dos términos',['inversa-contraria-contronominale','contronominale','metodi-rapidi'])
 riscrivi(1,'Scrivi l’inversa scambiando antecedente e conseguente.|Write the converse by swapping antecedent and consequent.|Escribe la recíproca intercambiando antecedente y consecuente.',
 'A>C/C>A B>!A/!A>B C>!B/!B>C !B>A/A>!B (A|B)>C/C>(A|B) !C>(A&B)/(A&B)>!C')
 riscrivi(2,'Scrivi la contraria. Nega entrambi i termini senza scambiarli e semplifica le negazioni.|Write the inverse. Negate both terms without swapping them and simplify the negations.|Escribe la inversa. Niega ambos términos sin intercambiarlos y simplifica las negaciones.',
 'B>C/!B>!C !A>C/A>!C A>(!B|C)/!A>(B&!C) (B&C)>!A/(!B|!C)>A (C|A)>B/(!C&!A)>!B (A&!C)>B/(!A|C)>!B (!A|C)>!B/(A&!C)>B',
 [T`P=\lnot A\lor C,\quad Q=\lnot B`,T`\lnot P=A\land\lnot C,\quad \lnot Q=B`],
 'Mantieni l’ordine dei due termini. Nella premessa applica De Morgan, nella conclusione elimina la doppia negazione. Se A, B e C sono vere, la frase iniziale è falsa e la contraria vera. Le due frasi possono quindi differire.|Keep the original order. Use De Morgan’s law in the premise and cancel the double negation in the conclusion. When A, B and C are true the original is false and the inverse true, so the two can differ.|Mantén el orden original. Aplica la ley de De Morgan en la premisa y elimina la doble negación en la conclusión. Si A, B y C son verdaderas, la original es falsa y la inversa verdadera. Por tanto pueden diferir.')
 riscrivi(2,'Scrivi la contronominale equivalente, con negazioni solo sulle lettere.|Write the equivalent contrapositive, with negations only on letters.|Escribe la contrarrecíproca equivalente, con negaciones solo sobre las letras.',
 'C>!A/A>!C !B>!C/C>B (A&C)>B/!B>(!A|!C) A>(B&!A)/(!B|A)>!A !B>(A|C)/(!A&!C)>B (!B&C)>(A|!C)/(!A&C)>(B|!C)')
 tab(3,bin('Elenca le terne $(A,B,C)$ in cui l’implicazione scritta è vera ma la sua inversa è falsa.|List the triples $(A,B,C)$ where the given implication is true but its converse is false.|Enumera las ternas $(A,B,C)$ en las que la implicación dada es verdadera pero su recíproca es falsa.'),
 '(A&B)>!C (!A&C)>B C>(A&!B) (A|C)>B (B|!A)>C !A>(B|!C) (A|B)>!C',p=>{const [a,c]=p.split('>');return[tex(p),casi('!'+a+'&'+c,1)]},
 [T`\lnot C\Rightarrow(A\lor B)`,T`\lnot C=1,\quad A\lor B=0\ \Longrightarrow\ A=B=C=0`],
 'Per avere l’inversa falsa servono il conseguente originale vero e la premessa originale falsa. Queste condizioni rendono automaticamente vera la frase data. Qui impongono tre zeri e quindi un’unica terna.|For the converse to be false the original conclusion must be true and the original premise false. This automatically makes the given implication true. Here it forces three zeros and hence a unique triple.|Para que la recíproca sea falsa, la conclusión original debe ser verdadera y la premisa original falsa. Esto hace verdadera la implicación dada. Aquí obliga a tres ceros y por tanto a una sola terna.')

 parte('deduzioni','Dati certi e possibilità residue|Known facts and remaining possibilities|Hechos seguros y posibilidades restantes',['disgiunzione-esclusiva','lettura-implicazione','doppia-implicazione','metodi-rapidi'])
 const prove=x=>x.split('/').map(tex)
 const valide=x=>righe3.filter(r=>x.split('/').every(p=>valore(p,r)))
 tab(1,bin(T`Le due affermazioni sono vere. Ricava il valore di $B$. Il simbolo $\oplus$ indica «una sola delle due».|Both statements are true. Find the value of $B$. The symbol $\oplus$ means “exactly one”.|Ambas afirmaciones son verdaderas. Halla el valor de $B$. El símbolo $\oplus$ significa «exactamente una».`),
 'B|A/!A B>A/!A A^B/A A^B/!A A~B/!A !A|B/A',p=>[dati(...prove(p)),'B='+valide(p)[0][1]])
 tab(2,bin('Poni $A$ per «lo sportello è aperto», $B$ per «il terminale funziona» e $C$ per «la stampante è pronta». Le tre affermazioni sono vere. Ricostruisci la terna $(A,B,C)$.|Let $A$ mean the desk is open, $B$ the terminal works and $C$ the printer is ready. All three statements are true. Find the triple $(A,B,C)$.|Sea $A$ que la ventanilla está abierta, $B$ que funciona el terminal y $C$ que la impresora está lista. Las tres afirmaciones son verdaderas. Halla la terna $(A,B,C)$.'),
 'A>B/B>C/A B>C/A>B/!C C>A/A>!B/C !A>B/B>!C/!A B>A/C>B/!A A>!B/!B>C/A A>B/C>!A/A',p=>[dati(...prove(p)),T`(A,B,C)=${tuple(valide(p)[0])}`],
 [T`A=1,\quad A\Rightarrow B\ \Longrightarrow\ B=1`,T`\lnot A=0,\quad C\Rightarrow\lnot A\ \Longrightarrow\ C=0`],
 'La prima regola richiede B perché A è vera. Nella seconda il conseguente è falso, quindi anche C deve essere falsa. Sostituendo la terna trovi due implicazioni vere e il fatto iniziale confermato.|The first rule requires B because A is true. The second has a false conclusion, so C must be false as well. Substitution gives two true implications and confirms the initial fact.|La primera regla exige B porque A es verdadera. En la segunda la conclusión es falsa y C también debe serlo. Al sustituir obtienes dos implicaciones verdaderas y confirmas el hecho inicial.')
 tab(2,bin(T`Le due regole valgono insieme. Elenca tutte le terne $(A,B,C)$ compatibili. Il simbolo $\oplus$ indica «una sola delle due».|Both rules hold. List all possible triples $(A,B,C)$. The symbol $\oplus$ means “exactly one”.|Ambas reglas se cumplen. Enumera todas las ternas $(A,B,C)$ compatibles. El símbolo $\oplus$ significa «exactamente una».`),
 'A^B/C>A A~C/B|C A|B/B>!C A>B/B~C A^C/B^C !A|B/A~C',p=>[dati(...prove(p)),T`(A,B,C)\in`+elenco(valide(p))])
 tab(3,bin('Quante terne $(A,B,C)$ soddisfano insieme le tre condizioni? Elencale prima di contarle. Se non ce ne sono scrivi l’insieme vuoto.|How many triples $(A,B,C)$ satisfy all three conditions together? List them before counting. Write the empty set if none exist.|¿Cuántas ternas $(A,B,C)$ cumplen las tres condiciones a la vez? Enuméralas antes de contarlas. Si no existen escribe el conjunto vacío.'),
 'A|B/B>C/C>A A>B/B>C/A&!C !A|B/B|C/C>!B A~B/B~C/!C|!A !A>C/C>B/!B>A A|B/A>!C/B>!C A|B/A>C/B>!C',p=>{const r=valide(p);return[dati(...prove(p)),T`S=${elenco(r)},\qquad |S|=${r.length}`]},
 [T`A=B=0\ \Longrightarrow\ A\lor B=0`,T`A=B=1\ \Longrightarrow\ C\land\lnot C`,T`(A,B)=(1,0)\Rightarrow C=1,\qquad(0,1)\Rightarrow C=0`],
 'La prima condizione esclude i due zeri. Due valori veri imporrebbero a C valori opposti. Rimangono le coppie miste, ciascuna con una sola scelta per C. Entrambe soddisfano tutte le condizioni.|The first condition rules out two zeros. Two true values would force opposite values for C. The two mixed pairs remain, each with a single choice for C. Both satisfy all the conditions.|La primera condición excluye los dos ceros. Dos valores verdaderos exigirían valores opuestos de C. Quedan las parejas mixtas, cada una con una sola opción para C. Ambas cumplen todas las condiciones.')

 parte('tavole','Tavole, equivalenze e controesempi|Truth tables, equivalences and counterexamples|Tablas, equivalencias y contraejemplos',['proposizioni-composte','equivalenza-logica','tautologie-contraddizioni','tautologie-ed-equivalenze','metodi-rapidi'])
 const colonna=p=>righe2.map(r=>valore(p,r)).join('')
 const ordine=pref(bin(T`Leggi le coppie $(A,B)$ nell’ordine $(1,1),(1,0),(0,1),(0,0)$.|Read pairs $(A,B)$ in the order $(1,1),(1,0),(0,1),(0,0)$.|Lee las parejas $(A,B)$ en el orden $(1,1),(1,0),(0,1),(0,0)$.`))
 tab(1,ordine('Scrivi la colonna finale come sequenza ordinata di quattro valori.|Write the final column as an ordered sequence of four values.|Escribe la columna final como secuencia ordenada de cuatro valores.'),
 'A&!B !A|B !(A&B) A~!B B>A !A>!B',p=>[T`P=${tex(p)}`,T`P:${tuple(colonna(p))}`])
 tab(2,ordine(T`Indica la colonna finale e classifica con $T$ per tautologia, $K$ per contraddizione, $M$ per colonna mista.|Give the final column and classify it using $T$ for tautology, $K$ for contradiction and $M$ for a mixed column.|Da la columna final y clasifícala con $T$ para tautología, $K$ para contradicción y $M$ para columna mixta.`),
 '(A&B)>B (A|B)&(!A&!B) (A>B)&A !A|(B>A) (A~B)&(A&!B) (B|!A)>B (A>B)|(!A>B)',p=>{const c=colonna(p)
 return[tex(p),T`${tuple(c)}\;\Longrightarrow\;${c==='1111'?'T':c==='0000'?'K':'M'}`]},
 [T`A\Rightarrow B:\ (1,0,1,1)`,T`\lnot A\Rightarrow B:\ (1,1,0,1)`],
 'Applica la disgiunzione riga per riga. I due zeri sono in posizioni diverse, perciò almeno una delle due implicazioni è sempre vera. Infatti le premesse opposte non possono essere vere insieme.|Apply OR row by row. The two zeros are in different positions, so at least one implication is always true. Indeed, the opposite premises cannot both be true.|Aplica la disyunción fila por fila. Los dos ceros están en posiciones diferentes, así que al menos una implicación siempre es verdadera. Las premisas opuestas no pueden ser verdaderas a la vez.')
 const diff=p=>{const [u,v]=p.split('/');return tabella(p).filter(r=>valore(u,r)!==valore(v,r))}
 tab(2,ordine(T`Confronta le colonne di $P$ e $Q$ e concludi con $\equiv$ o $\not\equiv$.|Compare the columns of $P$ and $Q$ and conclude with $\equiv$ or $\not\equiv$.|Compara las columnas de $P$ y $Q$ y concluye con $\equiv$ o $\not\equiv$.`),
 'A>B/!B>!A A>B/B>A !(A&B)/!A&!B !A|!B/!(B&A) A~B/(A>B)&(B>A) A|B/!A>B',p=>{const [u,v]=p.split('/')
 return[righe('P='+tex(u),'Q='+tex(v)),righe(dati('P:'+tuple(colonna(u)),'Q:'+tuple(colonna(v))),diff(p).length?T`P\not\equiv Q`:T`P\equiv Q`)]})
 tab(3,bin(T`Trova tutte le terne $(A,B,C)$ in cui $P$ e $Q$ hanno valori diversi. Se sono equivalenti scrivi $\emptyset$.|Find all triples $(A,B,C)$ where $P$ and $Q$ differ in truth value. If they are equivalent write $\emptyset$.|Halla todas las ternas $(A,B,C)$ donde $P$ y $Q$ tienen distinto valor de verdad. Si son equivalentes escribe $\emptyset$.`),
 'A>(B|C)/(A>B)|C (A&B)>C/(A>C)&(B>C) A&(B|C)/(A&B)|(A&C) !(A|(B&C))/!A&(!B&!C) A>(B>C)/(A&B)>C (A~B)&C/A~(B&C) (A|B)>C/(A>C)|(B>C)',p=>{const [u,v]=p.split('/')
 return[righe('P='+tex(u),'Q='+tex(v)),'S='+elenco(diff(p))]},
 [T`C=1\ \Longrightarrow\ P=Q=1`,T`C=0\ \Longrightarrow\ P\equiv\lnot A\land\lnot B,\quad Q\equiv\lnot A\lor\lnot B`,T`C=0,\quad A\ne B\ \Longrightarrow\ P=0,\quad Q=1`],
 'Distingui i casi sul conseguente C. Se è falso, la prima formula richiede due premesse false, mentre alla seconda ne basta una. I valori divergono solo per le due coppie miste con C falsa.|Split on the consequent C. When it is false the first formula requires both premises to be false, whereas the second needs just one false premise. Only the two mixed pairs with C false give different results.|Separa los casos según el consecuente C. Si es falso la primera fórmula exige dos premisas falsas, mientras que a la segunda le basta una. Los valores difieren solo en las dos parejas mixtas con C falsa.')
}
