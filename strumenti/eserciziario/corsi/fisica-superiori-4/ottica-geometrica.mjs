import {fisica} from '../../fisica-scuola.mjs'

export default function(b){
 const {parte,F,num,s,misure:valoriSI,righe,polilinea}=fisica(b),T=String.raw
 const misure=(...v)=>valoriSI(...v).replaceAll(T`\,\mathrm{deg}`,'^\\circ')
 const fig=(tit,{linee='',etichette='',...extra})=>b.schema(F(tit,linee,etichette,extra))
 const con=t=>d=>t.split('|').map((p,i)=>p+' '+d.split('|')[i]).join('|')
 function serie(l,t,campi,casi,uscita,calcolo,formula,legge,nota){
  const nomi=campi.split(' ').map(c=>c.split(':')[0])
  const [q,u]=uscita.split(':')
  const dati=casi.split(';').map(r=>r.split(' ').map(Number))
  const valori=dati.at(-1)
  const lett=q+'='+formula.replace(/@g/g,'g').replace(/@(\d)/g,(_,n)=>nomi[n-1])
  const numeri=formula.replace(/@g/g,'10').replace(/@(\d)/g,(_,n)=>valori[n-1]<0?'('+num(valori[n-1])+')':num(valori[n-1]))
  const sost=q+'='+T`\left(${numeri}\right)`+(u==='deg'?T`^\circ`:u?T`\,\mathrm{${u}}`:'')
  s(l,t,dati,(...z)=>{
   const r=misure(uscita,calcolo(...z))
   const esempio=z.every((x,j)=>x===valori[j])&&Boolean(nota)
   return [misure(campi,...z),esempio?r:righe(lett,r)]
  },nota?[...[legge].flat(),lett,sost]:null,nota)
 }

 parte('raggi','Tempi di percorrenza e riflessione|Travel times and reflection|Tiempos de recorrido y reflexión',['indice','riflessione'])
 const strato=()=>fig('Incidenza normale su uno strato omogeneo.|Normal incidence on a uniform layer.|Incidencia normal en una capa homogénea.',{linee:'0,-0.5 0,2.4;4,-0.5 4,2.4',frecce:'-1.6,1,5.6,1',quote:'0 0,4 0,d,0.7',etichette:'2,1.8,n'})
 const luce=con(T`Usa $c=3\cdot10^8\,\mathrm{m/s}$. La luce attraversa perpendicolarmente uno strato omogeneo di spessore $d$.|Use $c=3\cdot10^8\,\mathrm{m/s}$. Light crosses a uniform layer of thickness $d$ at normal incidence.|Usa $c=3\cdot10^8\,\mathrm{m/s}$. La luz atraviesa perpendicularmente una capa homogénea de espesor $d$.`)
 strato()
 serie(1,luce(T`Dato l’indice $n$, trova il tempo in nanosecondi.|Given the index $n$ find the time in nanoseconds.|Dado el índice $n$ halla el tiempo en nanosegundos.`),
 'd:cm n','18 1.45;25 1.56;36 1.6;48 1.35;15 1.66;60 1.48','t:ns',(d,n)=>d*n/30,T`\dfrac{@1\cdot @2}{30}`)
 strato()
 serie(2,luce(T`Rispetto allo stesso tragitto nel vuoto si misura un ritardo $\Delta t$. Ricava l’indice del mezzo.|The measured delay relative to the same path in vacuum is $\Delta t$. Determine the refractive index.|Respecto al mismo trayecto en el vacío se mide un retardo $\Delta t$. Halla el índice del medio.`),
 T`d:cm \Delta{t}:ns`,'24 0.32;45 0.9;12 0.18;36 0.42;50 0.85;16 0.24;75 1.3','n',(d,t)=>1+30*t/d,T`1+\dfrac{30\cdot @2}{@1}`,
 [T`c=30\,\mathrm{cm/ns},\quad u=\dfrac cn`,T`\Delta t=\dfrac du-\dfrac dc=(n-1)\dfrac dc`],
 T`Il ritardo è la differenza dei tempi. Nel vuoto il percorso richiede $2{,}5\,\mathrm{ns}$, nello strato $3{,}8\,\mathrm{ns}$. Il rapporto dei due tempi, mezzo su vuoto, dà lo stesso indice.|The delay is the difference in travel times. The path takes $2{,}5\,\mathrm{ns}$ in vacuum and $3{,}8\,\mathrm{ns}$ in the layer. Dividing the latter by the former gives the same index.|El retardo es la diferencia entre tiempos. El trayecto requiere $2{,}5\,\mathrm{ns}$ en el vacío y $3{,}8\,\mathrm{ns}$ en la capa. Dividir el segundo por el primero da el mismo índice.`)
 const specchio=()=>fig('Raggio incidente e riflesso. La linea tratteggiata è la normale.|Incident and reflected rays. The dashed line is the normal.|Rayos incidente y reflejado. La línea discontinua es la normal.',{linee:'-3.5,0 3.5,0',frecce:'-3,2.5,0,0;0,0,3,2.5',tratteggi:'0,0 0,3',etichette:'-3.25,2.95,A;0,-0.45,O;3.25,2.95,B'})
 specchio()
 serie(2,T`Il raggio incidente forma con il piano dello specchio un angolo $\alpha$. Quanto misura l’angolo $A\widehat OB$ fra i segmenti dei raggi nel semispazio illuminato?|The incident ray makes an angle $\alpha$ with the mirror plane. Find the angle $A\widehat OB$ between the ray segments in the illuminated half-space.|El rayo incidente forma un ángulo $\alpha$ con el plano del espejo. ¿Cuánto mide el ángulo $A\widehat OB$ entre los segmentos de los rayos en el semiespacio iluminado?`,
 T`\alpha:deg`,'18;27;36;49;57;72',T`\gamma:deg`,a=>2*(90-a),'2(90-@1)')
 specchio()
 serie(3,T`Un raggio resta fisso e lo specchio piano ruota attorno al punto d’incidenza nel piano del disegno. La normale si avvicina al semiraggio $OA$ senza oltrepassarlo. L’angolo $A\widehat OB$ passa da $\gamma_i$ a $\gamma_f$. Di quanto ha ruotato lo specchio?|A ray stays fixed while the plane mirror turns about the point of incidence in the plane of the diagram. The normal moves closer to ray $OA$ without crossing it. Angle $A\widehat OB$ changes from $\gamma_i$ to $\gamma_f$. How far has the mirror turned?|Un rayo permanece fijo y el espejo plano gira alrededor del punto de incidencia en el plano del dibujo. La normal se acerca a la semirrecta $OA$ sin cruzarla. El ángulo $A\widehat OB$ pasa de $\gamma_i$ a $\gamma_f$. ¿Cuánto ha girado el espejo?`,
 T`\gamma_i:deg \gamma_f:deg`,'94 68;120 82;72 47;86 51;115 90;136 103;112 76',T`\delta:deg`,(a,b)=>(a-b)/2,T`\dfrac{@1-@2}{2}`,
 T`\gamma_i=2\theta_i,\quad\gamma_f=2\theta_f,\quad\delta=\theta_i-\theta_f`,
 T`La normale biseca l’angolo e ruota insieme allo specchio. L’incidenza scende da $56^\circ$ a $38^\circ$. Il raggio riflesso ruota di $36^\circ$, il doppio dell’angolo trovato.|The normal bisects the angle and rotates with the mirror. Incidence falls from $56^\circ$ to $38^\circ$. The reflected ray turns by $36^\circ$, twice the angle found.|La normal biseca el ángulo y gira con el espejo. La incidencia baja de $56^\circ$ a $38^\circ$. El rayo reflejado gira $36^\circ$, el doble del ángulo hallado.`)


 parte('snell','Rifrazione e soglia di riflessione totale|Refraction and the threshold for total reflection|Refracción y umbral de reflexión total',['snell','angolo-limite'])
 const passaggio=()=>fig('Il raggio entra nel mezzo a indice maggiore. Angoli dalla normale.|The ray enters the higher-index medium. Angles from the normal.|El rayo entra en el medio de mayor índice. Ángulos desde la normal.',{linee:'-3,0 3,0',frecce:'-2.7,2,0,0;0,0,1.3,-2.5',tratteggi:'0,-2.7 0,2.4',etichette:'2.2,1.5,n_1;-2.3,-1.7,n_2'})
 const snell=con(T`Un raggio passa dal mezzo 1 al mezzo 2. Poni $s_1=\sin\theta_1$ e $s_2=\sin\theta_2$, con gli angoli rispetto alla normale.|A ray passes from medium 1 to medium 2. Let $s_1=\sin\theta_1$ and $s_2=\sin\theta_2$ with angles measured from the normal.|Un rayo pasa del medio 1 al medio 2. Toma $s_1=\sin\theta_1$ y $s_2=\sin\theta_2$ con ángulos respecto a la normal.`)
 passaggio()
 serie(1,snell(T`Dati gli indici e $s_1$, trova $s_2$.|Given both indices and $s_1$ find $s_2$.|Con ambos índices y $s_1$ halla $s_2$.`),
 'n_1 n_2 s_1','1 1.6 0.72;1.2 1.5 0.7;1.25 1.75 0.56;1 1.25 0.9;1.4 1.6 0.48;1.3 1.5 0.75','s_2',(a,b,s)=>a*s/b,T`\dfrac{@1\cdot @3}{@2}`)
 passaggio()
 serie(2,snell(T`Dati i due seni e il primo indice, ricava l’indice del secondo mezzo.|Given the two sines and the first index determine the second index.|Dados los dos senos y el primer índice halla el segundo índice.`),
 's_1 s_2 n_1','0.78 0.6 1.2;0.84 0.56 1;0.72 0.54 1.2;0.64 0.5 1.25;0.55 0.44 1.4;0.36 0.3 1.25;0.68 0.5 1.1','n_2',(x,y,a)=>a*x/y,T`\dfrac{@3\cdot @1}{@2}`,
 T`n_1s_1=n_2s_2`,
 T`Il seno diminuisce, quindi ci si aspetta un indice maggiore. Verifica sostituendo il nuovo indice nella legge di Snell. Da entrambi i lati si ottiene $0{,}748$.|The sine decreases, so the index should increase. Check by substituting the new index in Snell’s law. Both sides give $0{,}748$.|El seno disminuye, así que se espera un índice mayor. Comprueba el nuevo índice en la ley de Snell. En ambos lados se obtiene $0{,}748$.`)
 const limite=()=>fig('Raggio al limite di uscita dal mezzo 1. La sorgente S è alla profondità h.|Limiting ray leaving medium 1. Source S is at depth h.|Rayo límite que sale del medio 1. La fuente S está a profundidad h.',{linee:'-3,0 4.5,0',tratteggi:'-1.6,0 -1.6,-2.4;1.6,-2.4 1.6,1.5',frecce:'-1.6,-2.4,1.6,0;1.6,0,4.2,0',etichette:'-2,-2.7,S;-2.1,-1.2,h;0,0.5,r;3.3,1,n_2;3.3,-1.6,n_1'})
 limite()
 serie(2,T`La luce passa da $n_1$ a $n_2<n_1$. Trova il seno dell’angolo critico al quale il raggio rifratto è radente.|Light goes from $n_1$ to $n_2<n_1$. Find the sine of the critical angle for grazing refraction.|La luz pasa de $n_1$ a $n_2<n_1$. Halla el seno del ángulo crítico para el que el rayo refractado es rasante.`,
 'n_1 n_2','1.6 1.2;1.5 1.35;1.75 1.4;1.25 1;2.4 1.5;2 1.3',T`\sin\theta_c`,(a,b)=>b/a,T`\dfrac{@2}{@1}`)
 limite()
 serie(3,T`Una sorgente puntiforme si trova a profondità $h$ in un mezzo di indice $n_1$. Oltre la superficie piana l’indice è $n_2<n_1$. Trova il raggio del cerchio entro cui i raggi diretti possono uscire.|A point source lies at depth $h$ in a medium of index $n_1$. Beyond the plane surface the index is $n_2<n_1$. Find the radius of the circle through which direct rays can escape.|Una fuente puntual está a profundidad $h$ en un medio de índice $n_1$. Más allá de la superficie plana el índice es $n_2<n_1$. Halla el radio del círculo por el que pueden salir rayos directos.`,
 'h:cm n_1 n_2','18 1.25 1;32 2 1.2;25 1.3 1.2;45 1.7 1.5;24 1.5 1.2;30 2.55 1.2;36 1.5 1.2','r:cm',(h,a,b)=>h*b/Math.sqrt(a*a-b*b),T`\dfrac{@1\cdot @3}{\sqrt{@2^2-@3^2}}`,
 [T`\sin\theta_c=\dfrac{n_2}{n_1},\quad r=h\tan\theta_c`,T`\tan\theta_c=\dfrac{\sin\theta_c}{\sqrt{1-\sin^2\theta_c}}`],
 T`Il raggio limite arriva con seno $0{,}8$ e coseno $0{,}6$. La distanza dalla sorgente al bordo è $60\,\mathrm{cm}$. Il rapporto $\dfrac{48}{60}$ conferma il seno critico.|The limiting ray has sine $0{,}8$ and cosine $0{,}6$. The source is $60\,\mathrm{cm}$ from the rim. The ratio $\dfrac{48}{60}$ confirms the critical sine.|El rayo límite tiene seno $0{,}8$ y coseno $0{,}6$. La fuente dista $60\,\mathrm{cm}$ del borde. La razón $\dfrac{48}{60}$ confirma el seno crítico.`)


 parte('lastra','Lastre e profondità apparente|Slabs and apparent depth|Láminas y profundidad aparente',['lastra','spostamento-lastra','immagini','profondita-apparente'])
 const lastra=()=>fig('Raggio emergente parallelo a quello incidente. Il tratteggio prolunga la direzione iniziale.|Emerging ray parallel to the incident ray. The dashed line continues the initial direction.|Rayo emergente paralelo al incidente. El trazo discontinuo prolonga la dirección inicial.',{linee:'-3,0 5,0;-3,2 5,2',frecce:'-2,3.5,0,2;0,2,1,0;1,0,3,-1.5',tratteggi:'0,2 4.6667,-1.5',quote:'-3 2,-3 0,t,0.65'})
 const slab=con(T`Una lastra a facce parallele è immersa in aria. Lo spessore è $t$, l’angolo d’incidenza è $\theta_1$ e quello interno $\theta_2$, entrambi dalla normale.|A parallel-sided slab is in air. Its thickness is $t$, the incidence angle is $\theta_1$ and the internal angle is $\theta_2$, both measured from the normal.|Una lámina de caras paralelas está en aire. El espesor es $t$, el ángulo de incidencia es $\theta_1$ y el interior $\theta_2$, ambos desde la normal.`)
 lastra()
 serie(1,slab(T`Dato $C=\cos\theta_2$, trova la lunghezza del percorso interno diretto.|Given $C=\cos\theta_2$ find the direct path length inside the slab.|Dado $C=\cos\theta_2$ halla la longitud del trayecto interno directo.`),
 't:mm C','12 0.8;14.4 0.9;22 0.88;7.2 0.96;19 0.95;24 0.75','s:mm',(t,c)=>t/c,T`\dfrac{@1}{@2}`)
 lastra()
 serie(2,slab(T`Noti $S=\sin(\theta_1-\theta_2)$ e $C=\cos\theta_2$, calcola la distanza perpendicolare fra il raggio emergente e il prolungamento di quello incidente.|Given $S=\sin(\theta_1-\theta_2)$ and $C=\cos\theta_2$ calculate the perpendicular distance between the emerging ray and the extension of the incident ray.|Dados $S=\sin(\theta_1-\theta_2)$ y $C=\cos\theta_2$, calcula la distancia perpendicular entre el rayo emergente y la prolongación del incidente.`),
 't:mm S C','18 0.22 0.9;16 0.4 0.8;12 0.15 0.96;15 0.37 0.75;19 0.1 0.95;22 0.32 0.88;24 0.35 0.8','d:mm',(t,s,c)=>t*s/c,T`\dfrac{@1\cdot @2}{@3}`,
 T`s=\dfrac{t}{C},\qquad d=s\sin(\theta_1-\theta_2)`,
 T`Il segmento interno misura $30\,\mathrm{mm}$. Proiettalo sulla direzione perpendicolare al raggio incidente. Il risultato è minore del percorso interno e si annullerebbe se i due angoli coincidessero.|The inside segment measures $30\,\mathrm{mm}$. Project it perpendicular to the incident ray. The result is shorter than the inside path and would vanish if the angles were equal.|El segmento interno mide $30\,\mathrm{mm}$. Proyéctalo en perpendicular al rayo incidente. El resultado es menor que el recorrido interno y se anularía si los ángulos coincidieran.`)
 const acqua=()=>fig('Il prolungamento del raggio rifratto individua il punto apparente I sopra l’oggetto O.|Extending the refracted ray locates the apparent point I above object O.|La prolongación del rayo refractado sitúa el punto aparente I encima del objeto O.',{linee:'-2,0 5,0',frecce:'0,-3,1.8,0;1.8,0,4.2,2',tratteggi:'0,-1.5 1.8,0;0,-3 0,0',punti:'0,-3,,pieno;0,-1.5,,pieno',etichette:'-0.5,-3,O;-0.5,-1.5,I;-1,1,n_2;3.5,-1.5,n_1'})
 const vista=con(T`Osservi quasi normalmente dal mezzo di indice $n_2$ un punto nel mezzo di indice $n_1>n_2$ attraverso una superficie piana. Usa il modello parassiale.|Looking almost normally from a medium of index $n_2$ you see a point in a medium of index $n_1>n_2$ through a plane surface. Use the paraxial model.|Observas casi perpendicularmente desde un medio de índice $n_2$ un punto en un medio de índice $n_1>n_2$ a través de una superficie plana. Usa el modelo paraxial.`)
 acqua()
 serie(2,vista(T`Dalla profondità apparente $d'$ ricava quella reale.|From apparent depth $d'$ find the true depth.|A partir de la profundidad aparente $d'$ halla la real.`),
 "n_2 n_1 d':cm",'1 1.33 18;1.2 1.5 24;1 1.6 15;1.25 1.45 35;1.3 1.56 41;1 1.4 22','d:cm',(a,b,h)=>h*b/a,T`\dfrac{@3\cdot @2}{@1}`)
 acqua()
 serie(3,vista(T`Il punto sembra sollevato di $s$ rispetto alla posizione reale. Trova la profondità reale.|The point appears raised by $s$ from its true position. Find its actual depth.|El punto parece elevado $s$ respecto a su posición real. Halla la profundidad real.`),
 'n_2 n_1 s:cm','1 1.4 6;1 1.6 9;1.25 1.5 5;1.2 1.6 8;1 1.35 4.2;1.1 1.32 3;1 1.5 7','d:cm',(a,b,s)=>s*b/(b-a),T`\dfrac{@3\cdot @2}{@2-@1}`,
 T`s=d-d',\qquad d'=d\dfrac{n_2}{n_1}`,
 T`Nel modello adottato la profondità apparente è due terzi di quella reale, quindi il sollevamento è un terzo. Con $d=21\,\mathrm{cm}$ si vede il punto a $14\,\mathrm{cm}$, sette centimetri più in alto.|In this model apparent depth is two thirds of actual depth, so the rise is one third. With $d=21\,\mathrm{cm}$ the point appears at $14\,\mathrm{cm}$, seven centimetres higher.|En este modelo la profundidad aparente es dos tercios de la real, así que el ascenso es un tercio. Con $d=21\,\mathrm{cm}$ el punto se ve a $14\,\mathrm{cm}$, siete centímetros más arriba.`)


 parte('lenti','Lenti sottili e immagini sullo schermo|Thin lenses and projected images|Lentes delgadas e imágenes en pantalla',['immagini','lenti'])
 const lente=con(T`Una lente sottile in aria forma l’immagine di un oggetto reale a distanza $p$. Prendi $q>0$ per immagini reali e $q<0$ per quelle virtuali.|A thin lens in air images a real object at distance $p$. Use $q>0$ for real images and $q<0$ for virtual ones.|Una lente delgada en aire forma la imagen de un objeto real a distancia $p$. Usa $q>0$ para imágenes reales y $q<0$ para las virtuales.`)
 const reale=()=>fig('Lente convergente e immagine reale capovolta. Due raggi partono dalla punta di O.|Converging lens and inverted real image. Two rays start at the tip of O.|Lente convergente e imagen real invertida. Dos rayos salen de la punta de O.',{linee:'-4.8,0 3,0;0,-2.3 0,2.4;-4,1.8 0,1.8 2,-0.9;-4,1.8 2,-0.9',frecce:'-4,0,-4,1.8;2,0,2,-0.9',etichette:'-4,-0.55,O;2,0.6,I;0,2.95,L'})
 reale()
 serie(1,lente(T`Da $p,q$ e dall’altezza $h$ trova l’altezza con segno dell’immagine.|From $p,q$ and height $h$ determine the signed image height.|Con $p,q$ y la altura $h$ halla la altura con signo de la imagen.`),
 'p:cm q:cm h:cm','24 18 2.4;42 21 5;32 48 3.2;50 15 6;20 36 1.5;45 30 3.6',"h':cm",(p,q,h)=>-q*h/p,T`-\dfrac{@2\cdot @3}{@1}`)
 fig('Lente divergente. I prolungamenti si incontrano sul lato dell’oggetto.|Diverging lens. Backward extensions meet on the object side.|Lente divergente. Las prolongaciones se cortan en el lado del objeto.',{linee:'-5,0 3.5,0;0,-1.7 0,2.8;-4,1.6 0,1.6 2,2.4;-4,1.6 3,-1.2',tratteggi:'-4,0 0,1.6',frecce:'-4,0,-4,1.6;-2,0,-2,0.8',etichette:'-4.5,2,O;-2,-0.6,I;0,3.3,L'})
 serie(2,lente(T`La focale $f$ è negativa. Dove si forma l’immagine? Calcola $q$.|The focal length $f$ is negative. Where is the image? Find $q$.|La distancia focal $f$ es negativa. ¿Dónde se forma la imagen? Calcula $q$.`),
 'p:cm f:cm','24 -8;45 -15;40 -10;18 -12;20 -30;42 -14;36 -18','q:cm',(p,f)=>p*f/(p-f),T`\dfrac{@1\cdot @2}{@1-@2}`,
 T`\dfrac{1}{q}=\dfrac{1}{f}-\dfrac{1}{p}=\dfrac{p-f}{fp}`,
 T`Inserisci la focale con il suo segno prima di invertire il rapporto. Il risultato negativo colloca l’immagine dal lato dell’oggetto. L’ingrandimento $M=\dfrac13$ conferma che è diritta e ridotta.|Use the signed focal length before inverting the fraction. A negative result places the image on the object side. Magnification $M=\dfrac13$ confirms that it is upright and reduced.|Usa la distancia focal con su signo antes de invertir la fracción. El resultado negativo sitúa la imagen del lado del objeto. El aumento $M=\dfrac13$ confirma que es derecha y reducida.`)
 fig('Oggetto entro la focale. I raggi emergenti divergono e i loro prolungamenti formano I.|Object inside the focal length. Outgoing rays diverge and their extensions form I.|Objeto dentro de la distancia focal. Los rayos emergentes divergen y sus prolongaciones forman I.',{linee:'-5,0 4,0;0,-2 0,2.6;-2,1 0,1 3,0.25;-2,1 3,-1.5',tratteggi:'-4,2 -2,1;-4,2 0,1',frecce:'-2,0,-2,1;-4,0,-4,2',etichette:'-4,-0.6,I;-2,-0.6,O;0,3.1,L'})
 serie(2,lente(T`La lente è convergente e l’immagine è diritta, con ingrandimento $M>1$. Da $p$ e $M$ ricava la focale.|The lens is converging and the image is upright with magnification $M>1$. From $p$ and $M$ find the focal length.|La lente es convergente y la imagen es derecha, de aumento $M>1$. Con $p$ y $M$ halla la distancia focal.`),
 'p:cm M','8 3;16 5;12 1.5;14 3;10 2.25;18 4','f:cm',(p,m)=>m*p/(m-1),T`\dfrac{@1\cdot @2}{@2-1}`)
 fig('Due posizioni alternative della lente fra oggetto O e schermo S.|Two alternative lens positions between object O and screen S.|Dos posiciones alternativas de la lente entre el objeto O y la pantalla S.',{linee:'0,0 7,0;2,-0.9 2,1.7;7,-1 7,1.9',tratteggi:'5,-0.9 5,1.7',frecce:'0,0,0,1.4',quote:'0 -1,7 -1,D,0.8;5 1.7,2 1.7,d,0.7',etichette:'-0.5,1.4,O;7.5,1.6,S'})
 serie(3,T`Oggetto e schermo sono fissi, distanti $D$. Una lente sottile convergente in aria dà immagini nitide sullo schermo in due posizioni distanti $d$. Trova la focale.|An object and a screen are fixed a distance $D$ apart. A thin converging lens in air gives sharp images on the screen in two positions separated by $d$. Find the focal length.|Un objeto y una pantalla están fijos a distancia $D$. Una lente delgada convergente en aire da imágenes nítidas en dos posiciones separadas por $d$. Halla la distancia focal.`,
 'D:cm d:cm','90 30;100 40;120 36;75 15;96 48;150 60;108 36','f:cm',(D,d)=>(D*D-d*d)/(4*D),T`\dfrac{@1^2-@2^2}{4\cdot @1}`,
 [T`p+q=D,\quad |p-q|=d`,T`4pq=D^2-d^2,\quad f=\dfrac{pq}{p+q}`],
 T`Scambiando le due distanze l’equazione della lente resta invariata. Si ricavano $36\,\mathrm{cm}$ e $72\,\mathrm{cm}$. La somma dei reciproci è $\dfrac{1}{24}\,\mathrm{cm^{-1}}$ in entrambe le posizioni.|Swapping the distances preserves the lens equation. The distances are $36\,\mathrm{cm}$ and $72\,\mathrm{cm}$. Their reciprocals add to $\dfrac{1}{24}\,\mathrm{cm^{-1}}$ in both positions.|Intercambiar las distancias conserva la ecuación de la lente. Se obtienen $36\,\mathrm{cm}$ y $72\,\mathrm{cm}$. Los recíprocos suman $\dfrac{1}{24}\,\mathrm{cm^{-1}}$ en ambas posiciones.`)


 parte('specchi','Specchi sferici e segno dell’immagine|Spherical mirrors and image signs|Espejos esféricos y signo de la imagen',['specchi','immagini'])
 const sferico=con(T`Specchio sferico nel modello parassiale con oggetto reale a distanza $p$. Il raggio di curvatura $R$ è positivo. Prendi $q>0$ davanti allo specchio e $q<0$ dietro.|Use the paraxial model of a spherical mirror with a real object at distance $p$. The radius of curvature $R$ is positive. Take $q>0$ in front of the mirror and $q<0$ behind it.|Espejo esférico en el modelo paraxial con objeto real a distancia $p$. El radio de curvatura $R$ es positivo. Toma $q>0$ delante del espejo y $q<0$ detrás.`)
 const convesso=()=>fig('Specchio convesso. Il fuoco virtuale F è dietro al vertice V.|Convex mirror. Virtual focus F is behind vertex V.|Espejo convexo. El foco virtual F está detrás del vértice V.',{linee:polilinea(y=>[6-Math.sqrt(36-y*y),y],-2,2)+';-4.5,0 3.8,0',frecce:'-3.6,0,-3.6,1.4',punti:'0,0,,pieno;3,0,,pieno',etichette:'-3.6,-0.6,O;-0.48,-0.6,V;3,-0.6,F'})
 const concavo=()=>fig('Specchio concavo. C è il centro di curvatura e F il fuoco.|Concave mirror. C is the centre of curvature and F the focus.|Espejo cóncavo. C es el centro de curvatura y F el foco.',{linee:polilinea(y=>[Math.sqrt(36-y*y)-6,y],-2,2)+';-6.8,0 1,0',punti:'-6,0,,pieno;0,0,,pieno;-3,0,,pieno',etichette:'-6,-0.6,C;0.48,-0.6,V;-3,-0.6,F'})
 convesso()
 serie(1,sferico(T`Per uno specchio convesso ricava da $R$ la focale con segno.|For a convex mirror use $R$ to find the signed focal length.|En un espejo convexo deduce de $R$ la distancia focal con signo.`),
 'R:cm','44;57;96;125;138;215','f:cm',r=>-r/2,T`-\dfrac{@1}{2}`)
 concavo()
 serie(2,sferico(T`Lo specchio è concavo. Da $p,R$ calcola $q$.|The mirror is concave. From $p,R$ find $q$.|El espejo es cóncavo. Con $p,R$ halla $q$.`),
 'p:cm R:cm','24 32;18 54;48 48;20 56;45 36;15 50;28 42','q:cm',(p,r)=>p*r/(2*p-r),T`\dfrac{@1\cdot @2}{2\cdot @1-@2}`,
 T`f=\dfrac R2,\qquad \dfrac1q=\dfrac2R-\dfrac1p`,
 T`Confronta $p$ con la focale di $21\,\mathrm{cm}$. L’oggetto è tra fuoco e centro di curvatura. L’immagine reale si trova oltre il centro, a $84\,\mathrm{cm}$, con ingrandimento $-3$.|Compare $p$ with the focal length of $21\,\mathrm{cm}$. The object lies between focus and centre of curvature. The real image lies beyond the centre at $84\,\mathrm{cm}$ with magnification $-3$.|Compara $p$ con la distancia focal de $21\,\mathrm{cm}$. El objeto está entre el foco y el centro de curvatura. La imagen real queda más allá del centro a $84\,\mathrm{cm}$ con aumento $-3$.`)
 convesso()
 serie(2,sferico(T`Lo specchio è convesso. Da $p,R$ ricava l’ingrandimento trasversale con segno.|The mirror is convex. From $p,R$ find the signed transverse magnification.|El espejo es convexo. Con $p,R$ halla el aumento transversal con signo.`),
 'p:cm R:cm','36 48;75 50;15 90;44 132;48 24;63 14','M',(p,r)=>r/(2*p+r),T`\dfrac{@2}{2\cdot @1+@2}`)
 concavo()
 serie(3,sferico(T`Uno specchio concavo proietta un’immagine capovolta su uno schermo. L’altezza dell’immagine in modulo è $a$ volte quella dell’oggetto e lo schermo è a distanza $q$ dallo specchio. Ricava $R$.|A concave mirror projects an inverted image onto a screen. The image height magnitude is $a$ times the object height and the screen is a distance $q$ from the mirror. Find $R$.|Un espejo cóncavo proyecta una imagen invertida en una pantalla. La altura de la imagen en módulo es $a$ veces la del objeto y la pantalla queda a distancia $q$ del espejo. Halla $R$.`),
 'a q:cm','1.5 75;2.5 84;4 120;3.5 81;2.2 96;5 135;3 108','R:cm',(a,q)=>2*q/(1+a),T`\dfrac{2\cdot @2}{1+@1}`,
 [T`M=-a=-\dfrac qp,\quad p=\dfrac qa`,T`\dfrac2R=\dfrac1p+\dfrac1q=\dfrac{a+1}{q}`],
 T`L’immagine è reale, perciò la distanza immagine è positiva anche se l’ingrandimento è negativo. La distanza oggetto è $36\,\mathrm{cm}$ e la focale $27\,\mathrm{cm}$. Il loro ordine conferma che l’immagine ingrandita si può proiettare.|The image is real, so its distance is positive even though magnification is negative. Object distance is $36\,\mathrm{cm}$ and focal length $27\,\mathrm{cm}$. Their order confirms that the enlarged image can be projected.|La imagen es real y su distancia es positiva aunque el aumento sea negativo. La distancia objeto es $36\,\mathrm{cm}$ y la focal $27\,\mathrm{cm}$. Su orden confirma que se puede proyectar la imagen ampliada.`)


 parte('potere','Diottrie e lenti a contatto|Dioptres and lenses in contact|Dioptrías y lentes en contacto',['diottrie','lenti-a-contatto','lenti'])
 const doppia=()=>fig('Due lenti sottili a contatto lungo lo stesso asse ottico.|Two thin lenses in contact on the same optical axis.|Dos lentes delgadas en contacto sobre el mismo eje óptico.',{linee:'-3,0 3,0;-0.1,-1.7 -0.1,1.7;0.1,-1.7 0.1,1.7',etichette:'-0.8,1.3,D_1;0.8,1.3,D_2'})
 fig('Lente sottile in aria e asse ottico.|Thin lens in air and optical axis.|Lente delgada en aire y eje óptico.',{linee:'-3,0 3,0;0,-1.7 0,1.7',etichette:'0.5,1.2,L'})
 serie(1,T`Per una lente sottile in aria la focale $f$ è data in centimetri con segno. Trova il potere in diottrie.|The signed focal length $f$ of a thin lens in air is given in centimetres. Find its power in dioptres.|La distancia focal $f$ de una lente delgada en aire se da en centímetros con signo. Halla la potencia en dioptrías.`,
 'f:cm','-40;12.5;80;-16;32;-62.5','D:D',f=>100/f,T`\dfrac{100}{@1}`)
 const contatto=con('Due lenti sottili sono a contatto in aria e hanno lo stesso asse ottico.|Two thin lenses are in contact in air and share an optical axis.|Dos lentes delgadas están en contacto en aire y comparten el eje óptico.')
 doppia()
 serie(2,contatto(T`Da $D_1,D_2$ ricava la focale equivalente in centimetri con segno.|Given $D_1,D_2$ find the signed equivalent focal length in centimetres.|Con $D_1,D_2$ halla la distancia focal equivalente en centímetros con signo.`),
 'D_1:D D_2:D','6.25 -2.25;-7.5 2.5;4 2.25;12 -4;2.5 -3.75;-6 -2;7.5 -5','f:cm',(a,b)=>100/(a+b),T`\dfrac{100}{@1+@2}`,
 T`D=D_1+D_2,\qquad f_{\mathrm m}=\dfrac1D`,
 T`Somma i poteri con i loro segni prima di passare alla focale. Restano $2{,}5\,\mathrm D$, quindi il sistema è convergente. La verifica dà $2{,}5\cdot0{,}40=1$ usando i metri.|Add the signed powers before finding focal length. The result is $2{,}5\,\mathrm D$, so the system converges. Checking gives $2{,}5\cdot0{,}40=1$ with length in metres.|Suma las potencias con sus signos antes de hallar la distancia focal. Quedan $2{,}5\,\mathrm D$, así que el sistema es convergente. Se verifica $2{,}5\cdot0{,}40=1$ usando metros.`)
 doppia()
 serie(2,contatto(T`La prima ha focale $f_1$. Quale potere deve avere la seconda per rendere afocale il sistema?|The first has focal length $f_1$. What power must the second have to make the combination afocal?|La primera tiene distancia focal $f_1$. ¿Qué potencia debe tener la segunda para que el sistema sea afocal?`),
 'f_1:cm','-20;40;16;-80;50;-25','D_2:D',f=>-100/f,T`-\dfrac{100}{@1}`)
 doppia()
 serie(3,contatto(T`La prima ha potere $D_1$. Un oggetto reale a distanza $p$ deve dare un’immagine virtuale a distanza $b$ dal sistema, sul lato dell’oggetto. Trova il potere della seconda lente.|The first has power $D_1$. A real object at distance $p$ must form a virtual image at distance $b$ from the system on the object side. Find the second lens power.|La primera tiene potencia $D_1$. Un objeto real a distancia $p$ debe dar una imagen virtual a distancia $b$ del sistema del lado del objeto. Halla la potencia de la segunda lente.`),
 'D_1:D p:cm b:cm','3 25 80;2.5 20 50;-1.5 40 25;5 16 40;1.25 50 20;-3 80 40;4 25 100','D_2:D',(a,p,b)=>100/p-100/b-a,T`\dfrac{100}{@2}-\dfrac{100}{@3}-@1`,
 [T`q=-b,\qquad D_1+D_2=\dfrac1{p_{\mathrm m}}+\dfrac1{q_{\mathrm m}}`,T`D=\dfrac{100}{p_{\mathrm{cm}}}-\dfrac{100}{b_{\mathrm{cm}}}`],
 T`Assegna il segno alla distanza immagine e converti le distanze in metri. Servono in totale $3\,\mathrm D$. La seconda lente è divergente. Con il potere complessivo la focale supera la distanza oggetto, coerentemente con l’immagine virtuale.|Assign the image distance sign and convert distances to metres. The required total is $3\,\mathrm D$. The second lens diverges. The combined focal length exceeds the object distance, consistent with a virtual image.|Asigna el signo a la distancia imagen y convierte las distancias en metros. Se necesitan en total $3\,\mathrm D$. La segunda lente es divergente. La focal total supera la distancia objeto, de acuerdo con la imagen virtual.`)
}

