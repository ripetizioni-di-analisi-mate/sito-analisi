import {laboratorio} from '../../laboratorio.mjs'
import {lingue,righe as testo} from '../../lettura.mjs'
const t=String.raw
const scelta=lingue('Abbina ogni indizio a una voce.|Match each clue to one item.|Relaciona cada pista con una opción.|Ordne jedem Hinweis einen Begriff zu.')
const verita=lingue('Valuta se ogni affermazione è vera o falsa nelle condizioni indicate.|Decide whether each statement is true or false under the stated conditions.|Decide si cada afirmación es verdadera o falsa en las condiciones indicadas.|Entscheide, ob die Aussage unter den genannten Bedingungen wahr oder falsch ist.')
const giudizi=[testo('Falso|False|Falso|Falsch'),testo('Vero|True|Verdadero|Wahr')]

export default b=>{
 const {parte,serie,righe,frazione:f,dec}=laboratorio(b)
 function associa(voci,indizi,passo,perche){
  const scelte=lingue(voci).map(s=>s.split('/'))
  const domanda=scelta.map((d,i)=>d+' '+scelte[i].map((x,j)=>'ABC'[j]+') '+x+'.').join(' '))
  b.gruppo(domanda)
  if(indizi.length!==7||scelte.some(v=>v.length!==3))throw Error(voci)
  for(const [i,s] of indizi.entries()){
   const j='ABC'.indexOf(s[0]),q=testo(s.slice(2))
   if(j===-1)throw Error(s)
   const r=testo(scelte.map(x=>s[0]+') '+x[j]))
   if(i<6)b.es(1,q,r)
   else b.guida(domanda,[q,testo(passo),r],perche)
  }
 }
 function vero(righe){
  b.gruppo(verita)
  if(righe.length!==6)throw Error('Sei giudizi per parte')
  for(const s of righe){
   if(!/^[01] /.test(s))throw Error(s)
   b.es(2,testo(s.slice(2)),giudizi[Number(s[0])])
  }
 }
 parte('molecole','Struttura delle biomolecole|Biomolecular structure|Estructura de biomoléculas|Aufbau von Biomolekülen',['biomolecole','proteine'])
 associa('Carboidrati/Lipidi/Proteine|Carbohydrates/Lipids/Proteins|Carbohidratos/Lípidos/Proteínas|Kohlenhydrate/Lipide/Proteine',[
 'A Il glucosio|Glucose|La glucosa|Glucose',
 'C Una catena polipeptidica|A polypeptide chain|Una cadena polipeptídica|Eine Polypeptidkette',
 'B Un trigliceride|A triglyceride|Un triglicérido|Ein Triglycerid',
 'A L’amido dei semi|Starch in seeds|El almidón de las semillas|Stärke in Samen',
 'B Il colesterolo|Cholesterol|El colesterol|Cholesterin',
 'C L’emoglobina|Haemoglobin|La hemoglobina|Hämoglobin',
 'A La cellulosa delle pareti vegetali|Cellulose in plant cell walls|La celulosa de las paredes vegetales|Cellulose in Pflanzenzellwänden'
 ],'Unità ripetute di glucosio|Repeating glucose units|Unidades repetidas de glucosa|Wiederholte Glucoseeinheiten',
 'La cellulosa è un polisaccaride strutturale. La sua funzione di sostegno è diversa da quella di riserva dell’amido, ma entrambi sono carboidrati.|Cellulose is a structural polysaccharide. Its support role differs from the storage role of starch, yet both are carbohydrates.|La celulosa es un polisacárido estructural. Su función de sostén difiere de la reserva del almidón, pero ambos son carbohidratos.|Cellulose ist ein stützendes Polysaccharid. Stärke dient als Speicher. Beide gehören zu den Kohlenhydraten.')
 vero([
 '1 L’acqua è una molecola polare.|Water is a polar molecule.|El agua es una molécula polar.|Wasser ist ein polares Molekül.',
 '0 Ogni lipide è un polimero di glucosio.|Every lipid is a glucose polymer.|Todo lípido es un polímero de glucosa.|Jedes Lipid ist ein Glucosepolymer.',
 '1 Il ripiegamento può cambiare la funzione di una proteina.|Folding can affect protein function.|El plegamiento puede afectar la función de una proteína.|Die Faltung kann die Proteinfunktion beeinflussen.',
 '0 La denaturazione spezza sempre tutti i legami peptidici.|Denaturation always breaks all peptide bonds.|La desnaturalización siempre rompe todos los enlaces peptídicos.|Denaturierung spaltet immer alle Peptidbindungen.',
 '0 Il glicogeno è una proteina di trasporto.|Glycogen is a transport protein.|El glucógeno es una proteína de transporte.|Glykogen ist ein Transportprotein.',
 '1 Un enzima può ridurre l’energia di attivazione.|An enzyme can lower activation energy.|Una enzima puede reducir la energía de activación.|Ein Enzym kann die Aktivierungsenergie senken.'
 ])
 serie(3,'Una proteina contiene $k$ catene lineari separate, ciascuna di $n$ amminoacidi. Conta i legami peptidici interni alle catene.|A protein has $k$ separate linear chains of $n$ amino acids each. Count the peptide bonds within the chains.|Una proteína tiene $k$ cadenas lineales separadas de $n$ aminoácidos cada una. Cuenta los enlaces peptídicos internos.|Ein Protein enthält $k$ getrennte lineare Ketten mit jeweils $n$ Aminosäuren. Zähle die Peptidbindungen innerhalb der Ketten.',i=>{
  const k=2+i%3,n=32+9*i
  return [t`k=${k},\quad n=${n}`,String(k*(n-1)),t`n-1=${n-1}`,t`k(n-1)=${k}\cdot ${n-1}`]
 },'In una catena aperta ogni legame unisce due unità consecutive. Ripeti il conteggio per ciascuna catena senza unire tra loro le estremità.|In an open chain each bond connects consecutive units. Count each chain separately without joining its ends to another chain.|En una cadena abierta cada enlace une unidades consecutivas. Cuenta cada cadena sin unir sus extremos con los de otra.|In einer offenen Kette verbindet jede Bindung zwei benachbarte Einheiten. Zähle jede Kette getrennt, ohne die Enden verschiedener Ketten zu verbinden.')

 parte('membrana','Membrane e bilancio dei flussi|Membranes and net flows|Membranas y balance de flujos|Membranen und Flussbilanz',['membrane','osmosi'])
 associa('Diffusione semplice/Diffusione facilitata/Trasporto attivo|Simple diffusion/Facilitated diffusion/Active transport|Difusión simple/Difusión facilitada/Transporte activo|Einfache Diffusion/Erleichterte Diffusion/Aktiver Transport',[
 'B Flusso passivo in un canale|Passive flow through a channel|Flujo pasivo por un canal|Passiver Fluss durch einen Kanal',
 'C Pompa che consuma ATP|Pump consuming ATP|Bomba que consume ATP|Pumpe mit ATP-Verbrauch',
 'A Ossigeno attraverso i lipidi|Oxygen crossing the lipid layer|Oxígeno a través de los lípidos|Sauerstoff durch die Lipidschicht',
 'B Passaggio passivo con un trasportatore|Passive movement via a carrier|Paso pasivo con transportador|Passage durch einen passiven Carrier',
 'A Gas che attraversa il doppio strato senza proteine|Gas crossing the bilayer without proteins|Gas que cruza la bicapa sin proteínas|Gas durch die Doppelschicht ohne Proteine',
 'C Ioni spinti contro il gradiente elettrochimico|Ions driven against their electrochemical gradient|Iones contra su gradiente electroquímico|Ionen gegen das elektrochemische Gefälle',
 'B Acqua che scorre passivamente in un’acquaporina|Water moving passively through an aquaporin|Agua que pasa de forma pasiva por una acuaporina|Wasser fließt passiv durch ein Aquaporin'
 ],'Canale proteico e flusso passivo|Protein channel and passive flow|Canal proteico y flujo pasivo|Proteinkanal und passiver Fluss',
 'La proteina offre una via di passaggio. Il movimento dell’acqua segue il suo gradiente di potenziale e la cellula non deve alimentare una pompa.|The protein provides a pathway. Water moves down its potential gradient without a powered pump.|La proteína ofrece una vía. El agua sigue su gradiente de potencial sin necesidad de una bomba que consuma energía.|Das Protein bietet einen Weg. Wasser folgt seinem Potenzialgefälle ohne energieverbrauchende Pumpe.')
 vero([
 '1 Le teste dei fosfolipidi sono idrofile.|Phospholipid heads are hydrophilic.|Las cabezas de los fosfolípidos son hidrófilas.|Phospholipidköpfe sind hydrophil.',
 '0 In equilibrio le molecole smettono di muoversi.|At equilibrium molecules stop moving.|En equilibrio las moléculas dejan de moverse.|Im Gleichgewicht endet die Molekülbewegung.',
 '0 Una cellula animale in un mezzo ipertonico acquista acqua per osmosi.|An animal cell gains water by osmosis in a hypertonic medium.|Una célula animal gana agua por ósmosis en un medio hipertónico.|Eine Tierzelle nimmt in hypertonischer Umgebung durch Osmose Wasser auf.',
 '1 Una membrana può essere selettivamente permeabile.|A membrane can be selectively permeable.|Una membrana puede ser selectivamente permeable.|Eine Membran kann selektiv durchlässig sein.',
 '1 L’ingresso di acqua può aumentare il turgore vegetale.|Water uptake can increase plant turgor.|La entrada de agua puede aumentar la turgencia vegetal.|Wasseraufnahme kann den pflanzlichen Turgor erhöhen.',
 '0 La diffusione semplice richiede sempre ATP.|Simple diffusion always needs ATP.|La difusión simple siempre exige ATP.|Einfache Diffusion benötigt immer ATP.'
 ])
 serie(3,'Un modello di membrana registra in un minuto $I$ passaggi verso l’interno e $U$ verso l’esterno. Le particelle interne erano $N$. Qual è la variazione percentuale con segno, in assenza di reazioni?|A membrane model counts $I$ inward and $U$ outward crossings in one minute. Initially $N$ particles were inside. Find the signed percentage change with no reactions.|Un modelo de membrana registra en un minuto $I$ entradas y $U$ salidas. Había $N$ partículas dentro. Halla la variación porcentual con signo sin reacciones.|Ein Membranmodell zählt pro Minute $I$ Eintritte und $U$ Austritte. Anfangs waren $N$ Teilchen innen. Berechne die prozentuale Änderung mit Vorzeichen ohne Reaktionen.',i=>{
  const n=200+100*i,a=30+5*i,d=(i-4)*(n/100),u=a-d
  return [righe(t`I=${a},\quad U=${u}`,'N='+n),t`${i-4}\%`,t`\Delta N=${a}-${u}=${d}`,t`100\cdot\frac{${d}}{${n}}=${i-4}`]
 },'Il saldo è la differenza tra entrate e uscite. Lo si confronta con la popolazione iniziale e si conserva il segno.|Subtract exits from entries. Compare this net change with the initial count and retain its sign.|Resta las salidas a las entradas. Compara el saldo con la cantidad inicial y conserva el signo.|Ziehe die Austritte von den Eintritten ab. Beziehe die Bilanz mit Vorzeichen auf den Anfangsbestand.')

 parte('compartimenti','Strutture cellulari ed energia|Cell structures and energy|Estructuras celulares y energía|Zellstrukturen und Energie',['cellula','organelli','metabolismo'])
 associa('Nucleo/Mitocondrio/Ribosoma|Nucleus/Mitochondrion/Ribosome|Núcleo/Mitocondria/Ribosoma|Zellkern/Mitochondrium/Ribosom',[
 'A Sede dei cromosomi nucleari|Site of nuclear chromosomes|Sede de los cromosomas nucleares|Ort der Kernchromosomen',
 'C Complesso che legge i codoni|Complex that reads codons|Complejo que lee codones|Komplex zum Lesen der Codons',
 'B Organello con creste interne|Organelle with internal cristae|Orgánulo con crestas internas|Organell mit inneren Cristae',
 'C Particella senza membrana in procarioti ed eucarioti|Particle without a membrane in prokaryotes and eukaryotes|Partícula sin membrana de procariotas y eucariotas|Partikel ohne Membran in Prokaryoten und Eukaryoten',
 'A Compartimento che contiene il nucleolo|Compartment containing the nucleolus|Compartimento que contiene el nucléolo|Kompartiment mit dem Nucleolus',
 'B Sede del ciclo di Krebs negli animali|Site of the Krebs cycle in animals|Sede del ciclo de Krebs en animales|Ort des Citratzyklus bei Tieren',
 'B Organello respiratorio con DNA proprio nelle piante|Respiratory organelle with its own DNA in plants|Orgánulo respiratorio con ADN propio en plantas|Atmungsorganell mit eigener DNA in Pflanzen'
 ],'Respirazione cellulare e creste|Cellular respiration and cristae|Respiración celular y crestas|Zellatmung und Cristae',
 'Anche le piante respirano. I mitocondri hanno una membrana interna ripiegata e conservano parte della propria informazione genetica.|Plants also respire. Mitochondria have a folded inner membrane and retain some genetic information of their own.|Las plantas también respiran. Las mitocondrias tienen una membrana interna plegada y conservan parte de su información genética.|Auch Pflanzen betreiben Zellatmung. Mitochondrien besitzen eine gefaltete Innenmembran und eigene Erbinformation.')
 vero([
 '0 I procarioti hanno un nucleo delimitato da membrana.|Prokaryotes have a membrane-bound nucleus.|Los procariotas tienen núcleo con membrana.|Prokaryoten haben einen Zellkern mit Membran.',
 '1 Le cellule vegetali contengono ribosomi.|Plant cells contain ribosomes.|Las células vegetales contienen ribosomas.|Pflanzenzellen enthalten Ribosomen.',
 '1 L’apparato di Golgi modifica e smista proteine.|The Golgi apparatus modifies and sorts proteins.|El aparato de Golgi modifica y clasifica proteínas.|Der Golgi-Apparat verändert und sortiert Proteine.',
 '0 L’ATP è la principale riserva energetica a lungo termine degli animali.|ATP is the main long-term energy store in animals.|El ATP es la principal reserva energética animal a largo plazo.|ATP ist der wichtigste langfristige Energiespeicher der Tiere.',
 '0 La glicolisi avviene solo nei cloroplasti.|Glycolysis takes place only in chloroplasts.|La glucólisis solo ocurre en los cloroplastos.|Glykolyse findet nur in Chloroplasten statt.',
 '1 Il catabolismo comprende la demolizione di molecole.|Catabolism includes the breakdown of molecules.|El catabolismo incluye la degradación de moléculas.|Der Katabolismus umfasst den Abbau von Molekülen.'
 ])
 serie(3,'In un bilancio energetico semplificato, il processo usa $c$ unità di ATP e ne forma $p$ per ciclo. Calcola il saldo di $n$ cicli uguali.|In a simplified energy budget a process uses $c$ units of ATP and forms $p$ per cycle. Find the net gain over $n$ identical cycles.|En un balance energético simplificado un proceso utiliza $c$ unidades de ATP y forma $p$ por ciclo. Calcula el saldo de $n$ ciclos iguales.|Ein Modell verbraucht je Durchlauf $c$ ATP-Einheiten und bildet $p$. Berechne die Bilanz für $n$ gleiche Durchläufe.',i=>{
  const c=1+i%3,p=c+2+i%4,n=4+i
  return [t`c=${c},\quad p=${p},\quad n=${n}`,String(n*(p-c)),t`p-c=${p-c}`,t`n(p-c)=${n}\cdot ${p-c}`]
 },'Dal totale prodotto sottrai la spesa in ciascun ciclo. Moltiplica per il numero di cicli soltanto dopo aver trovato il guadagno netto.|Subtract the cost from production within a cycle. Multiply the net gain by the number of cycles.|Resta el gasto a la producción de un ciclo. Multiplica el saldo neto por el número de ciclos.|Ziehe den Verbrauch von der Produktion eines Durchlaufs ab. Multipliziere den Nettogewinn mit der Anzahl der Durchläufe.')

 parte('informazione','Informazione genetica|Genetic information|Información genética|Erbinformation',['dna-rna','espressione'])
 associa('DNA/RNA messaggero/RNA di trasporto|DNA/Messenger RNA/Transfer RNA|ADN/ARN mensajero/ARN de transferencia|DNA/Boten-RNA/Transfer-RNA',[
 'C Porta un amminoacido al ribosoma|Carries an amino acid to the ribosome|Lleva un aminoácido al ribosoma|Bringt eine Aminosäure zum Ribosom',
 'B Presenta i codoni al ribosoma|Presents codons to the ribosome|Presenta codones al ribosoma|Liefert Codons für das Ribosom',
 'A Contiene desossiribosio|Contains deoxyribose|Contiene desoxirribosa|Enthält Desoxyribose',
 'A Costituisce la doppia elica cromosomica|Forms the chromosomal double helix|Forma la doble hélice cromosómica|Bildet die chromosomale Doppelhelix',
 'C Possiede un anticodone|Has an anticodon|Tiene un anticodón|Besitzt ein Anticodon',
 'B È lo stampo diretto per la traduzione|Direct template for translation|Molde directo para la traducción|Direkte Vorlage für die Translation',
 'C Fa da adattatore fra codone e amminoacido|Acts as an adapter between codon and amino acid|Adapta un codón a un aminoácido|Verknüpft als Adapter Codon und Aminosäure'
 ],'Anticodone e sito per l’amminoacido|Anticodon and amino acid attachment site|Anticodón y sitio para el aminoácido|Anticodon und Bindungsstelle für die Aminosäure',
 'La stessa molecola riconosce un codone attraverso il proprio anticodone e porta l’amminoacido corrispondente.|The same molecule recognises a codon with its anticodon and carries the corresponding amino acid.|La misma molécula reconoce un codón con su anticodón y transporta el aminoácido correspondiente.|Dasselbe Molekül erkennt mit seinem Anticodon das Codon und trägt die passende Aminosäure.')
 vero([
 '1 Nel DNA a doppio filamento la quantità totale di adenina eguaglia quella di timina.|In double-stranded DNA total adenine equals total thymine.|En el ADN de doble cadena la adenina total iguala la timina total.|In doppelsträngiger DNA sind die Mengen an Adenin und Thymin gleich.',
 '0 Un codone contiene due basi.|A codon has two bases.|Un codón contiene dos bases.|Ein Codon besteht aus zwei Basen.',
 '0 La trascrizione produce direttamente una proteina.|Transcription directly produces a protein.|La transcripción produce directamente una proteína.|Transkription erzeugt direkt ein Protein.',
 '1 L’RNA contiene ribosio.|RNA contains ribose.|El ARN contiene ribosa.|RNA enthält Ribose.',
 '0 Un codone di stop ordinario aggiunge sempre un amminoacido.|An ordinary stop codon always adds an amino acid.|Un codón de parada normal siempre añade un aminoácido.|Ein gewöhnliches Stoppcodon fügt immer eine Aminosäure hinzu.',
 '1 Più codoni possono indicare lo stesso amminoacido.|Several codons can specify the same amino acid.|Varios codones pueden indicar el mismo aminoácido.|Mehrere Codons können dieselbe Aminosäure bezeichnen.'
 ])
 serie(3,'In un tratto di DNA a doppia elica ci sono $N$ coppie di basi. L’adenina è il $p$ per cento delle basi totali. Conta le citosine su entrambi i filamenti.|A double helix contains $N$ base pairs. Adenine accounts for $p$ percent of all bases. Count cytosines across both strands.|Una doble hélice tiene $N$ pares de bases. La adenina es el $p$ por ciento de las bases totales. Cuenta las citosinas de ambas hebras.|Eine Doppelhelix enthält $N$ Basenpaare. Adenin macht $p$ Prozent aller Basen aus. Zähle die Cytosine beider Stränge.',i=>{
  const n=250+50*i,p=15+2*i
  return [t`N=${n},\quad p=${p}`,'C='+n*(100-2*p)/100,t`A=T=2\cdot ${n}\cdot${f(p,100)}=${n*p/50}`,t`C=G=\frac{${2*n}-${n*p/25}}{2}`]
 },'Ogni coppia contiene due basi. Sottrai adenine e timine dal totale, poi ripartisci il resto in parti uguali fra citosine e guanine.|Each pair contains two bases. Subtract adenines and thymines, then divide the remainder equally between cytosines and guanines.|Cada par contiene dos bases. Resta adeninas y timinas y reparte el resto a partes iguales entre citosinas y guaninas.|Jedes Paar enthält zwei Basen. Ziehe Adenin und Thymin ab und teile den Rest gleichmäßig auf Cytosin und Guanin auf.')

 parte('eredita','Ereditarietà mendeliana|Mendelian inheritance|Herencia mendeliana|Mendelsche Vererbung',['genetica-mendeliana'])
 associa('Omozigote dominante/Eterozigote/Omozigote recessivo|Dominant homozygote/Heterozygote/Recessive homozygote|Homocigoto dominante/Heterocigoto/Homocigoto recesivo|Dominant homozygot/Heterozygot/Rezessiv homozygot',[
 'B Alleli diversi dello stesso gene|Different alleles of one gene|Alelos distintos del mismo gen|Verschiedene Allele eines Gens',
 'A Due copie dell’allele dominante|Two copies of the dominant allele|Dos copias del alelo dominante|Zwei dominante Allele',
 'C Due copie dell’allele recessivo|Two copies of the recessive allele|Dos copias del alelo recesivo|Zwei rezessive Allele',
 'C Fenotipo recessivo con dominanza completa in un diploide|Recessive phenotype under complete dominance in a diploid|Fenotipo recesivo con dominancia completa en un diploide|Rezessiver Phänotyp bei vollständiger Dominanz in einem Diploiden',
 'B Genotipo Aa|Genotype Aa|Genotipo Aa|Genotyp Aa',
 'A Genotipo AA con A dominante|Genotype AA with dominant A|Genotipo AA con A dominante|Genotyp AA mit dominantem A',
 'B Figlio di AA e aa al locus indicato|Offspring of AA and aa at this locus|Descendiente de AA y aa en este locus|Nachkomme von AA und aa an diesem Locus'
 ],'Un allele A e un allele a|One allele A and one allele a|Un alelo A y un alelo a|Ein Allel A und ein Allel a',
 'Ciascun genitore è omozigote e trasmette una sola variante. Le due varianti ricevute sono diverse.|Each parent is homozygous and passes on one variant. The two inherited variants differ.|Cada progenitor es homocigoto y transmite una sola variante. Las dos variantes heredadas son distintas.|Beide Eltern sind homozygot und geben je eine Variante weiter. Die geerbten Varianten unterscheiden sich.')
 vero([
 '0 Un allele dominante è sempre più frequente.|A dominant allele is always more frequent.|Un alelo dominante siempre es más frecuente.|Ein dominantes Allel ist immer häufiger.',
 '1 Un gamete aploide porta un solo allele per un locus autosomico.|A haploid gamete carries one allele at an autosomal locus.|Un gameto haploide lleva un alelo por locus autosómico.|Eine haploide Keimzelle trägt an einem autosomalen Locus nur ein Allel.',
 '1 Due eterozigoti Aa possono avere un discendente aa.|Two Aa heterozygotes can have an aa offspring.|Dos heterocigotos Aa pueden tener descendencia aa.|Zwei Aa-Heterozygote können aa-Nachkommen haben.',
 '0 Due genitori aa producono necessariamente figli Aa.|Two aa parents necessarily produce Aa offspring.|Dos progenitores aa producen necesariamente hijos Aa.|Zwei aa-Eltern erzeugen zwingend Aa-Nachkommen.',
 '1 Il fenotipo può risentire dell’ambiente.|The environment may affect phenotype.|El ambiente puede influir en el fenotipo.|Die Umwelt kann den Phänotyp beeinflussen.',
 '0 Una probabilità di un quarto impone un caso ogni quattro nascite.|A probability of one quarter forces one case in every four births.|Una probabilidad de un cuarto exige un caso en cada cuatro nacimientos.|Eine Wahrscheinlichkeit von einem Viertel erzwingt einen Fall je vier Geburten.'
 ])
 serie(3,'Nel modello mendeliano con dominanza completa di $A$, entrambi i genitori sono $Aa$. Su $n$ discendenti con fenotipo dominante quanti eterozigoti ci si attende?|In a Mendelian model with full dominance of $A$, both parents are $Aa$. Among $n$ offspring with the dominant phenotype, how many heterozygotes are expected?|En un modelo mendeliano con dominancia completa de $A$, ambos progenitores son $Aa$. Entre $n$ descendientes de fenotipo dominante, ¿cuántos heterocigotos se esperan?|Im Mendel-Modell mit vollständiger Dominanz von $A$ sind beide Eltern $Aa$. Wie viele Heterozygote erwartet man unter $n$ Nachkommen mit dominantem Phänotyp?',i=>{
  const n=15+6*i
  return ['n='+n,String(2*n/3),t`AA:Aa:aa=1:2:1`,t`P(Aa\mid AA\cup Aa)=\frac{2}{3}`,t`${n}\cdot\frac23`]
 },'Il gruppo osservato esclude il genotipo recessivo. Restano tre esiti equiprobabili, due dei quali eterozigoti. Il risultato è un valore atteso.|The observed group excludes the recessive genotype. Two of the three remaining equally likely outcomes are heterozygous. This is an expected count.|El grupo observado excluye el genotipo recesivo. Dos de los tres resultados equiprobables restantes son heterocigotos. Es una cantidad esperada.|Die beobachtete Gruppe schließt den rezessiven Genotyp aus. Zwei der drei verbleibenden gleich wahrscheinlichen Fälle sind heterozygot. Das Ergebnis ist ein Erwartungswert.')

 parte('divisioni','Cromosomi e divisioni cellulari|Chromosomes and cell divisions|Cromosomas y divisiones celulares|Chromosomen und Zellteilungen',['ciclo-cellulare','meiosi'])
 associa('Fase S/Mitosi/Meiosi I|S phase/Mitosis/Meiosis I|Fase S/Mitosis/Meiosis I|S-Phase/Mitose/Meiose I',[
 'A Duplicazione del DNA nucleare|Replication of nuclear DNA|Duplicación del ADN nuclear|Verdopplung der Kern-DNA',
 'C Separazione dei cromosomi omologhi|Separation of homologous chromosomes|Separación de cromosomas homólogos|Trennung homologer Chromosomen',
 'B Divisione nucleare di una cellula somatica durante la crescita|Nuclear division of a somatic cell during growth|División nuclear de una célula somática al crecer|Kernteilung einer Körperzelle beim Wachstum',
 'A Intervallo fra G1 e G2|Interval between G1 and G2|Intervalo entre G1 y G2|Abschnitt zwischen G1 und G2',
 'C Appaiamento degli omologhi in profase|Homologues pair in prophase|Los homólogos se aparean en profase|Paarung homologer Chromosomen in der Prophase',
 'B Separazione dei cromatidi fratelli in una divisione somatica|Sister chromatids separate in a somatic division|Separación de cromátidas hermanas en una división somática|Trennung der Schwesterchromatiden bei einer somatischen Teilung',
 'C Il numero di serie cromosomiche passa da due a una|The number of chromosome sets falls from two to one|Los juegos cromosómicos pasan de dos a uno|Die Zahl der Chromosomensätze sinkt von zwei auf einen'
 ],'Separazione degli omologhi|Homologues separate|Separación de homólogos|Trennung der homologen Chromosomen',
 'Alla prima divisione meiotica i due cromosomi di ciascuna coppia vanno a poli opposti. Ogni cromosoma conserva ancora due cromatidi.|In the first meiotic division the two homologues move to opposite poles. Each chromosome still has two chromatids.|En la primera división meiótica los dos homólogos van a polos opuestos. Cada cromosoma conserva dos cromátidas.|In der ersten meiotischen Teilung wandern die homologen Chromosomen zu entgegengesetzten Polen. Jedes besitzt noch zwei Chromatiden.')
 vero([
 '0 La fase S raddoppia la ploidia.|S phase doubles ploidy.|La fase S duplica la ploidía.|Die S-Phase verdoppelt die Ploidie.',
 '1 I cromatidi fratelli si separano nella meiosi II.|Sister chromatids separate in meiosis II.|Las cromátidas hermanas se separan en la meiosis II.|Schwesterchromatiden trennen sich in der Meiose II.',
 '0 Fra le due divisioni meiotiche si replica tutto il DNA.|All DNA replicates between the meiotic divisions.|Todo el ADN se replica entre las divisiones meióticas.|Zwischen den meiotischen Teilungen wird die gesamte DNA kopiert.',
 '1 Il crossing-over può generare nuove combinazioni di alleli.|Crossing over can create new allele combinations.|El entrecruzamiento puede generar nuevas combinaciones de alelos.|Crossing-over kann neue Allelkombinationen erzeugen.',
 '0 La mitosi dimezza sempre il numero cromosomico.|Mitosis always halves the chromosome count.|La mitosis siempre reduce a la mitad el número de cromosomas.|Mitose halbiert immer die Chromosomenzahl.',
 '1 La citodieresi riguarda la divisione del citoplasma.|Cytokinesis divides the cytoplasm.|La citocinesis divide el citoplasma.|Die Cytokinese teilt das Cytoplasma.'
 ])
 serie(3,'Dato il numero diploide, conta cromosomi $K$ e cromatidi $C$ in una singola cellula alla fine della meiosi I, in condizioni regolari.|Given the diploid count, find chromosomes $K$ and chromatids $C$ per cell at the end of normal meiosis I.|Dado el número diploide, cuenta los cromosomas $K$ y las cromátidas $C$ por célula al final de la meiosis I normal.|Bestimme aus der diploiden Zahl die Chromosomen $K$ und Chromatiden $C$ pro Zelle am Ende der normalen Meiose I.',i=>{
  const n=4+3*i
  return ['2n='+2*n,t`K=${n},\quad C=${2*n}`,t`n=\frac{${2*n}}2=${n}`,t`C=2K`]
 },'Resta un cromosoma per coppia di omologhi. I due cromatidi di ciascun cromosoma sono ancora uniti e si contano entrambi.|One chromosome from each homologous pair remains. Both sister chromatids are still joined and both must be counted.|Queda un cromosoma por pareja de homólogos. Las dos cromátidas siguen unidas y se cuentan ambas.|Von jedem homologen Paar bleibt ein Chromosom. Seine beiden Chromatiden sind noch verbunden und werden beide gezählt.')

 parte('tessuti','Tessuti e apparati|Tissues and organ systems|Tejidos y aparatos|Gewebe und Organsysteme',['tessuti','apparati'])
 associa('Epiteliale/Connettivo/Muscolare|Epithelial/Connective/Muscle|Epitelial/Conjuntivo/Muscular|Epithelgewebe/Bindegewebe/Muskelgewebe',[
 'B Cartilagine|Cartilage|Cartílago|Knorpel',
 'C Miocardio|Myocardium|Miocardio|Herzmuskel',
 'A Rivestimento interno dell’intestino a contatto con il lume|Intestinal lining facing the lumen|Revestimiento intestinal en contacto con la luz|Darmauskleidung an der Grenze zum Lumen',
 'B Tessuto adiposo|Adipose tissue|Tejido adiposo|Fettgewebe',
 'A Epidermide umana|Human epidermis|Epidermis humana|Menschliche Oberhaut',
 'C Fibre contrattili del bicipite|Contractile fibres of the biceps|Fibras contráctiles del bíceps|Kontraktile Fasern des Bizeps',
 'B Tessuto osseo compatto|Compact bone tissue|Tejido óseo compacto|Kompaktes Knochengewebe'
 ],'Matrice extracellulare mineralizzata|Mineralised extracellular matrix|Matriz extracelular mineralizada|Mineralisierte extrazelluläre Matrix',
 'La matrice abbondante e mineralizzata conferisce sostegno e resistenza. Il tessuto osseo è un connettivo specializzato.|The abundant mineralised matrix provides support and strength. Bone is a specialised connective tissue.|La matriz mineralizada aporta sostén y resistencia. El hueso es un tejido conjuntivo especializado.|Die reichliche mineralisierte Matrix gibt Halt und Festigkeit. Knochen ist ein spezialisiertes Bindegewebe.')
 vero([
 '1 Gli alveoli offrono una superficie di scambio.|Alveoli provide an exchange surface.|Los alvéolos ofrecen una superficie de intercambio.|Alveolen bieten eine Austauschfläche.',
 '0 Le arterie portano sempre sangue ricco di ossigeno.|Arteries always carry oxygen-rich blood.|Las arterias siempre llevan sangre oxigenada.|Arterien führen immer sauerstoffreiches Blut.',
 '1 Il nefrone partecipa alla formazione dell’urina.|The nephron helps form urine.|La nefrona participa en la formación de orina.|Das Nephron ist an der Harnbildung beteiligt.',
 '0 Il sangue scorre direttamente dagli atri nelle arterie sistemiche.|Blood flows directly from the atria into systemic arteries.|La sangre pasa directamente de las aurículas a las arterias sistémicas.|Blut fließt direkt aus den Vorhöfen in die Körperarterien.',
 '0 I neuroni sono cellule del tessuto muscolare.|Neurons are muscle cells.|Las neuronas son células musculares.|Neuronen sind Muskelzellen.',
 '1 I villi aumentano la superficie di assorbimento intestinale.|Villi increase intestinal absorptive area.|Las vellosidades aumentan el área de absorción intestinal.|Zotten vergrößern die Aufnahmefläche im Darm.'
 ])
 serie(3,'In un modello del cuore, la gittata per battito è $V$ in millilitri e la frequenza è $f$ in battiti al minuto. Calcola la portata in litri al minuto.|In a heart model stroke volume is $V$ millilitres and rate is $f$ beats per minute. Find flow in litres per minute.|En un modelo del corazón el volumen por latido es $V$ mililitros y la frecuencia es $f$ latidos por minuto. Halla el caudal en litros por minuto.|Im Herzmodell ist das Schlagvolumen $V$ Milliliter und die Frequenz $f$ Schläge pro Minute. Berechne den Fluss in Litern pro Minute.',i=>{
  const v=55+3*i,h=62+2*i
  return [t`V=${v},\quad f=${h}`,t`${dec(v*h/1000)}\,\mathrm{L/min}`,t`Vf=${v*h}\,\mathrm{mL/min}`,t`1\,\mathrm{L}=1000\,\mathrm{mL}`]
 },'Moltiplica il volume di un battito per il numero dei battiti in un minuto. Dividi poi per mille per passare ai litri.|Multiply the volume per beat by the number of beats per minute. Then divide by a thousand for litres.|Multiplica el volumen por latido por el número de latidos por minuto. Divide entre mil para obtener litros.|Multipliziere das Schlagvolumen mit der Schlagzahl pro Minute. Teile für die Umrechnung in Liter durch tausend.')

 parte('piante','Trasporto nelle piante e fotosintesi|Plant transport and photosynthesis|Transporte vegetal y fotosíntesis|Pflanzentransport und Fotosynthese',['piante','fotosintesi'])
 associa('Xilema/Floema/Stomi|Xylem/Phloem/Stomata|Xilema/Floema/Estomas|Xylem/Phloem/Spaltöffnungen',[
 'A Via principale dell’acqua dalle radici|Main water pathway from roots|Vía principal del agua desde la raíz|Hauptweg des Wassers aus den Wurzeln',
 'C Aperture regolate da cellule di guardia|Pores regulated by guard cells|Poros regulados por células oclusivas|Durch Schließzellen geregelte Poren',
 'B Trasporto di zuccheri verso un frutto|Transport of sugars to a fruit|Transporte de azúcares al fruto|Transport von Zucker zur Frucht',
 'A Tessuto che comprende le tracheidi|Tissue containing tracheids|Tejido con traqueidas|Gewebe mit Tracheiden',
 'B Tessuto con tubi cribrosi|Tissue with sieve tubes|Tejido con tubos cribosos|Gewebe mit Siebröhren',
 'C Pori per gli scambi gassosi della foglia|Pores for leaf gas exchange|Poros de intercambio gaseoso foliar|Poren für den Gasaustausch des Blatts',
 'B Via del saccarosio da una foglia a una radice di riserva|Sucrose pathway from leaf to storage root|Vía de la sacarosa desde la hoja a una raíz de reserva|Weg der Saccharose vom Blatt zur Speicherwurzel'
 ],'Da organo produttore a organo di accumulo|From source to storage organ|De órgano productor a órgano de reserva|Vom Bildungsort zum Speicherorgan',
 'La foglia esporta zuccheri verso una parte della pianta che li accumula. Il floema collega la sorgente al pozzo di assimilati.|The leaf exports sugars to a storage organ. Phloem connects the source to the sink.|La hoja exporta azúcares a un órgano de reserva. El floema conecta la fuente con el sumidero.|Das Blatt liefert Zucker an ein Speicherorgan. Das Phloem verbindet Quelle und Senke.')
 vero([
 '1 La clorofilla assorbe luce.|Chlorophyll absorbs light.|La clorofila absorbe luz.|Chlorophyll nimmt Licht auf.',
 '0 L’ossigeno liberato dalla fotosintesi ossigenica proviene dal diossido di carbonio.|Oxygen released in oxygenic photosynthesis comes from carbon dioxide.|El oxígeno de la fotosíntesis oxigénica procede del dióxido de carbono.|Der Sauerstoff der oxygenen Fotosynthese stammt aus Kohlendioxid.',
 '1 Gli stomi aperti favoriscono anche la perdita di acqua.|Open stomata also favour water loss.|Los estomas abiertos también favorecen la pérdida de agua.|Offene Spaltöffnungen begünstigen auch Wasserverlust.',
 '0 Tutte le cellule di una pianta verde contengono cloroplasti maturi.|All cells of a green plant have mature chloroplasts.|Todas las células de una planta verde tienen cloroplastos maduros.|Jede Zelle einer grünen Pflanze besitzt reife Chloroplasten.',
 '1 Le piante respirano anche al buio.|Plants respire in darkness too.|Las plantas también respiran en la oscuridad.|Pflanzen betreiben auch im Dunkeln Zellatmung.',
 '0 La fotosintesi crea energia dal nulla.|Photosynthesis creates energy from nothing.|La fotosíntesis crea energía de la nada.|Fotosynthese erzeugt Energie aus dem Nichts.'
 ])
 serie(3,'Un modello di foglia fissa in un’ora $P$ unità di carbonio alla luce. La respirazione ne libera $R$ ogni ora. Le ore di luce sono $h$. Trova il bilancio netto su 24 ore.|A leaf model fixes $P$ carbon units per hour in light. Respiration releases $R$ units every hour. There are $h$ hours of light. Find the net balance over 24 hours.|Una hoja fija $P$ unidades de carbono por hora de luz. La respiración libera $R$ cada hora. Hay $h$ horas de luz. Calcula el balance neto en 24 horas.|Ein Blatt bindet bei Licht stündlich $P$ Kohlenstoffeinheiten. Die Atmung gibt jede Stunde $R$ Einheiten ab. Es gibt $h$ Lichtstunden. Bestimme die Bilanz über 24 Stunden.',i=>{
  const p=4+i,r=1+i%3,h=8+i
  return [t`P=${p},\quad R=${r},\quad h=${h}`,String(p*h-24*r),t`Ph=${p*h},\quad 24R=${24*r}`,t`Ph-24R=${p*h}-${24*r}`]
 },'La fissazione è limitata alle ore di luce. La respirazione continua sia di giorno sia di notte e va sottratta per tutte le ventiquattro ore.|Fixation is restricted to daylight. Respiration continues day and night, so subtract it over all twenty-four hours.|La fijación se limita a las horas de luz. La respiración continúa día y noche y se resta durante las veinticuatro horas.|Die Bindung erfolgt nur bei Licht. Die Atmung läuft Tag und Nacht und wird für alle vierundzwanzig Stunden abgezogen.')

 parte('discendenza','Classificazione ed evoluzione|Classification and evolution|Clasificación y evolución|Systematik und Evolution',['classificazione','evoluzione'])
 associa('Selezione naturale/Deriva genetica/Flusso genico|Natural selection/Genetic drift/Gene flow|Selección natural/Deriva genética/Flujo génico|Natürliche Selektion/Gendrift/Genfluss',[
 'C Polline di un’altra popolazione che feconda un fiore|Pollen from another population fertilises a flower|Polen de otra población fecunda una flor|Pollen einer anderen Population befruchtet eine Blüte',
 'B Perdita casuale di un allele raro in una piccola popolazione|Random loss of a rare allele in a small population|Pérdida aleatoria de un alelo raro en una población pequeña|Zufälliger Verlust eines seltenen Allels in einer kleinen Population',
 'A Un tratto ereditabile aumenta stabilmente il successo riproduttivo|A heritable trait consistently increases reproductive success|Un rasgo heredable aumenta de forma constante el éxito reproductivo|Ein erbliches Merkmal erhöht dauerhaft den Fortpflanzungserfolg',
 'C Immigrati che trasmettono alleli alla popolazione locale|Immigrants contribute alleles to the local population|Inmigrantes aportan alelos a la población local|Zuwanderer geben Allele an die lokale Population weiter',
 'A Un mimetismo ereditabile fa lasciare più discendenti|Inherited camouflage leads to more offspring|El camuflaje heredable permite dejar más descendencia|Erbliche Tarnung führt zu mehr Nachkommen',
 'B Frequenze che oscillano per puro caso|Frequencies fluctuating purely by chance|Frecuencias que fluctúan por puro azar|Häufigkeiten schwanken rein zufällig',
 'B Una tempesta lascia un campione casuale di pochi superstiti|A storm leaves a small random sample of survivors|Una tormenta deja una pequeña muestra aleatoria de supervivientes|Ein Sturm lässt zufällig wenige Überlebende zurück'
 ],'Collo di bottiglia casuale|Random population bottleneck|Cuello de botella aleatorio|Zufälliger Flaschenhals',
 'La sopravvivenza casuale può alterare la composizione del gruppo senza un vantaggio ereditabile. Il cambiamento riflette l’effetto del campionamento.|Chance survival can alter the group composition without any inherited advantage. The change reflects random sampling.|La supervivencia al azar puede cambiar la composición del grupo sin ventaja heredable. El cambio refleja el muestreo aleatorio.|Zufälliges Überleben kann die Zusammensetzung ohne erblichen Vorteil ändern. Die Änderung beruht auf einer Zufallsstichprobe.')
 vero([
 '1 Nel nome binomiale la prima parola indica il genere.|The first word of a binomial name identifies the genus.|La primera palabra del nombre binomial indica el género.|Das erste Wort des zweiteiligen Namens bezeichnet die Gattung.',
 '0 Due specie dello stesso genere sono sempre la stessa specie.|Two species in one genus must be the same species.|Dos especies del mismo género son siempre la misma especie.|Zwei Arten derselben Gattung sind immer dieselbe Art.',
 '1 Un nodo interno di un albero filogenetico può rappresentare un antenato comune.|An internal phylogenetic node may represent a common ancestor.|Un nodo interno filogenético puede representar un antepasado común.|Ein innerer Knoten im Stammbaum kann einen gemeinsamen Vorfahren darstellen.',
 '0 La somiglianza esterna prova da sola una parentela stretta.|External similarity alone proves close relatedness.|La semejanza externa por sí sola demuestra parentesco cercano.|Äußere Ähnlichkeit allein beweist enge Verwandtschaft.',
 '0 Ogni cambiamento evolutivo è adattativo.|Every evolutionary change is adaptive.|Todo cambio evolutivo es adaptativo.|Jede evolutionäre Änderung ist adaptiv.',
 '1 Un carattere omologo può assumere funzioni diverse.|A homologous trait can serve different functions.|Un rasgo homólogo puede tener distintas funciones.|Ein homologes Merkmal kann verschiedene Funktionen haben.'
 ])
 serie(3,'In una popolazione diploide, i conteggi sono dati per genotipo. Trova la frequenza dell’allele $A$ come frazione ridotta.|Counts by genotype are given for a diploid population. Find the frequency of allele $A$ as a reduced fraction.|Se dan los recuentos por genotipo de una población diploide. Halla la frecuencia del alelo $A$ como fracción reducida.|Für eine diploide Population sind die Genotypzahlen gegeben. Bestimme die Häufigkeit des Allels $A$ als gekürzten Bruch.',i=>{
  const x=10+i,y=26-2*i,z=14+2*i
  return [righe(t`N_{AA}=${x},\quad N_{Aa}=${y}`,t`N_{aa}=${z}`),f(2*x+y,2*(x+y+z)),t`N_A=2\cdot ${x}+${y}=${2*x+y}`,t`2N=2(${x}+${y}+${z})=${2*(x+y+z)}`]
 },'Ogni omozigote per l’allele cercato fornisce due copie, ogni eterozigote una. Il denominatore conta tutte le copie del locus.|Each homozygote for the target allele supplies two copies and each heterozygote one. The denominator counts all copies at this locus.|Cada homocigoto del alelo buscado aporta dos copias y cada heterocigoto una. El denominador cuenta todas las copias del locus.|Jeder für das gesuchte Allel Homozygote liefert zwei Kopien, jeder Heterozygote eine. Der Nenner zählt alle Kopien am Locus.')

 parte('ambiente','Ecologia e livelli trofici|Ecology and trophic levels|Ecología y niveles tróficos|Ökologie und Trophiestufen',['ecologia','flusso-energia','interazioni'])
 associa('Mutualismo/Competizione/Parassitismo|Mutualism/Competition/Parasitism|Mutualismo/Competencia/Parasitismo|Mutualismus/Konkurrenz/Parasitismus',[
 'B Due piante si ostacolano per la luce|Two plants limit each other’s access to light|Dos plantas se estorban por la luz|Zwei Pflanzen behindern einander beim Zugang zu Licht',
 'A Un insetto ottiene nettare e impollina il fiore|An insect gains nectar and pollinates the flower|Un insecto obtiene néctar y poliniza la flor|Ein Insekt erhält Nektar und bestäubt die Blüte',
 'C Una zecca si nutre a spese del cane|A tick feeds at the expense of a dog|Una garrapata se alimenta a expensas de un perro|Eine Zecke ernährt sich auf Kosten des Hundes',
 'A Entrambe le specie traggono beneficio|Both species benefit|Ambas especies se benefician|Beide Arten profitieren',
 'B Due specie subiscono costi per la stessa risorsa scarsa|Two species incur costs over the same scarce resource|Dos especies sufren costes por un recurso escaso compartido|Beide Arten erleiden Nachteile durch dieselbe knappe Ressource',
 'C Il vischio sottrae risorse all’albero ospite|Mistletoe takes resources from its host tree|El muérdago extrae recursos del árbol hospedador|Eine Mistel entzieht dem Wirtsbaum Ressourcen',
 'A Una pianta cede zuccheri e riceve minerali da un fungo con vantaggio reciproco|A plant supplies sugars and receives minerals from a fungus to mutual benefit|Una planta aporta azúcares y recibe minerales de un hongo con beneficio mutuo|Eine Pflanze gibt Zucker ab und erhält Mineralstoffe vom Pilz zum Nutzen beider'
 ],'Due effetti positivi|Two positive effects|Dos efectos positivos|Zwei positive Effekte',
 'Il fungo riceve composti organici e la pianta ottiene minerali. Conta il segno del beneficio per ciascuna specie, anche quando le risorse sono diverse.|The fungus receives organic compounds and the plant gains minerals. Consider the sign of the effect on each species even when they exchange different resources.|El hongo recibe compuestos orgánicos y la planta obtiene minerales. Cuenta el signo del efecto sobre cada especie aunque intercambien recursos distintos.|Der Pilz erhält organische Stoffe, die Pflanze Mineralstoffe. Entscheidend ist das Vorzeichen der Wirkung auf jede Art, auch bei verschiedenen Ressourcen.')
 vero([
 '0 Una popolazione comprende per definizione specie diverse.|A population by definition includes multiple species.|Una población incluye por definición varias especies.|Eine Population umfasst definitionsgemäß mehrere Arten.',
 '1 Un ecosistema comprende anche fattori abiotici.|An ecosystem also includes abiotic factors.|Un ecosistema también incluye factores abióticos.|Ein Ökosystem umfasst auch abiotische Faktoren.',
 '0 Tutta l’energia di un livello passa al successivo.|All energy at a level reaches the next one.|Toda la energía de un nivel pasa al siguiente.|Die gesamte Energie einer Stufe erreicht die nächste.',
 '1 I decompositori contribuiscono al riciclo della materia.|Decomposers help recycle matter.|Los descomponedores contribuyen al reciclaje de la materia.|Destruenten tragen zum Stoffkreislauf bei.',
 '1 La produzione primaria netta esclude la spesa respiratoria dei produttori.|Net primary production excludes producer respiration costs.|La producción primaria neta excluye el coste respiratorio de los productores.|Die Nettoprimärproduktion schließt den Atmungsverbrauch der Produzenten aus.',
 '0 Ogni rete alimentare è una singola catena.|Every food web is one single chain.|Toda red trófica es una única cadena.|Jedes Nahrungsnetz besteht aus genau einer Kette.'
 ])
 serie(3,'La produzione primaria netta è $E$ in kJ. In due trasferimenti successivi passano rispettivamente il $p$ e il $q$ per cento dell’energia del livello precedente. Trova i kJ che arrivano al terzo livello.|Net primary production is $E$ in kJ. Two successive transfers pass on $p$ and $q$ percent of the preceding level’s energy respectively. Find the kJ reaching the third level.|La producción primaria neta es $E$ en kJ. Dos transferencias sucesivas transmiten el $p$ y el $q$ por ciento de la energía del nivel anterior. Halla los kJ del tercer nivel.|Die Nettoprimärproduktion beträgt $E$ in kJ. Zwei Übertragungen geben $p$ bzw. $q$ Prozent der Energie der vorherigen Stufe weiter. Bestimme die kJ der dritten Stufe.',i=>{
  const e=10000+2000*i,p=8+i,q=15+i%3
  return [righe('E='+e,t`p=${p},\quad q=${q}`),t`${dec(e*p*q/10000)}\,\mathrm{kJ}`,t`E_2=${e}\cdot ${f(p,100)}=${e*p/100}`,t`E_3=${e*p/100}\cdot ${f(q,100)}`]
 },'La seconda quota si applica all’energia già trasferita al secondo livello. Le due efficienze si moltiplicano.|Apply the second fraction to the energy that reached the second level. Multiply the two efficiencies.|La segunda fracción se aplica a la energía que alcanzó el segundo nivel. Las eficiencias se multiplican.|Der zweite Anteil bezieht sich auf die Energie der zweiten Stufe. Die beiden Wirkungsgrade werden multipliziert.')
}
