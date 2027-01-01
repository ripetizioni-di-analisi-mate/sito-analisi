import { serieGuidate } from '../../serie-guidate.mjs';
import {fisica} from '../../fisica-scuola.mjs';

const t = String.raw;

export default function (b) {
  const { parte, s } = serieGuidate(b);
  function figura(testi, dati) {
    const [titolo, titoloEn, titoloEs] = testi.split('|');
    b.schema({ riferimento: 0, etichetteGrandi: 1, titolo, titoloEn, titoloEs, ...dati });
  }

  parte('campioni','Massa, volume e densità|Mass, volume and density|Masa, volumen y densidad',['fluidi','densita']);
  s(1,t`Un campione omogeneo di liquido ha massa $m$ e volume $V$. Calcola la densità.|A uniform liquid sample has mass $m$ and volume $V$. Find its density.|Una muestra homogénea de líquido tiene masa $m$ y volumen $V$. Calcula su densidad.`,
    'm:kg V:m^3',i=>[(0.002+0.001*i)*(750+25*i),0.002+0.001*i],t`\rho:kg/m^3`,(m,v)=>m/v,t`\frac{@1}{@2}`,
    t`Dividendo la massa per il volume si trova la massa di un metro cubo dello stesso liquido. Un volume inferiore a un metro cubo spiega perché il numero ottenuto supera quello della massa in chilogrammi.|Dividing mass by volume gives the mass of one cubic metre of the same liquid. Since the sample occupies less than one cubic metre, the result exceeds the numerical value of its mass in kilograms.|Al dividir la masa entre el volumen se obtiene la masa de un metro cúbico del mismo líquido. Como la muestra ocupa menos de un metro cúbico, el resultado supera el valor numérico de su masa en kilogramos.`);
  s(2,t`Una tanica contiene un volume $V$ in litri di olio di densità $\rho$. Trova la massa del solo olio in chilogrammi.|A can holds a volume $V$ in litres of oil of density $\rho$. Find the mass of the oil alone in kilograms.|Una garrafa contiene un volumen $V$ en litros de aceite de densidad $\rho$. Halla la masa del aceite solo en kilogramos.`,
    t`V:L \rho:kg/m^3`,i=>[3+i,860+5*i],'m:kg',(v,r)=>v*r/1000,t`\frac{@1\cdot @2}{1000}`);
  s(3,t`Un recipiente vuoto ha massa $m_0$. Dopo aver versato un liquido di densità $\rho$, la bilancia indica $m_1$. Calcola il volume versato in litri.|An empty container has mass $m_0$. After a liquid of density $\rho$ is poured in, the scale reads $m_1$. Find the volume added in litres.|Un recipiente vacío tiene masa $m_0$. Tras verter un líquido de densidad $\rho$, la balanza marca $m_1$. Calcula el volumen vertido en litros.`,
    t`m_0:kg \rho:kg/m^3 m_1:kg`,i=>[0.4+i/10,800+50*i,0.4+i/10+(800+50*i)*(2+i)/1000],'V:L',(a,r,b)=>1000*(b-a)/r,t`\frac{1000\cdot(@3-@1)}{@2}`,
    t`La seconda lettura comprende anche il recipiente. Sottraendo la tara si ottiene la massa del liquido. Dividendo per la densità si trovano i metri cubi, da moltiplicare per mille per passare ai litri.|The second reading includes the container. Subtract the empty mass to obtain the liquid mass. Divide by the density to get cubic metres and multiply by a thousand to convert to litres.|La segunda lectura incluye el recipiente. Al restar la tara se obtiene la masa del líquido. Al dividir por la densidad se obtienen metros cúbicos, que se multiplican por mil para pasar a litros.`);

  parte('superfici','Forze sulle superfici|Forces on surfaces|Fuerzas sobre superficies',['pressione','pressione-fluido','pressione-assoluta-relativa']);
  figura('La forza è perpendicolare alla superficie di appoggio.|The force is perpendicular to the supporting surface.|La fuerza es perpendicular a la superficie de apoyo.',{
    linee:'0,0 6,0', poligoni:'1.5,0 4.5,0 4.5,0.55 1.5,0.55', frecce:'3,2.1,3,0.55,F', etichette:'3,-0.36,A',
  });
  s(1,t`Una base di area $A$ preme sul banco con una forza perpendicolare $F$. Qual è la pressione media di contatto?|A base of area $A$ presses on a bench with normal force $F$. Find the mean contact pressure.|Una base de área $A$ presiona una mesa con una fuerza perpendicular $F$. Halla la presión media de contacto.`,
    'A:m^2 F:N',i=>[0.02+i*0.01,(2+i)*(12+i)],'p:Pa',(a,f)=>f/a,t`\frac{@2}{@1}`,
    t`La forza è distribuita sull’intera base. Dividendo i newton per i metri quadrati si ottiene la pressione media in pascal.|The force is spread over the entire base. Dividing newtons by square metres gives the mean pressure in pascals.|La fuerza se reparte sobre toda la base. Al dividir los newtons entre los metros cuadrados se obtiene la presión media en pascales.`);
  s(2,t`Una pressione uniforme $p$ agisce su una faccia di area $A$ espressa in centimetri quadrati. Trova la forza su quella faccia in newton.|Uniform pressure $p$ acts on a face of area $A$ given in square centimetres. Find the force on that face in newtons.|Una presión uniforme $p$ actúa sobre una cara de área $A$ expresada en centímetros cuadrados. Halla la fuerza sobre esa cara en newtons.`,
    'p:Pa A:cm^2',i=>[110000+2000*i,12+3*i],'F:N',(p,a)=>p*a/10000,t`\frac{@1\cdot @2}{10000}`);
  figura('Le pressioni sulle due facce della membrana producono forze opposte.|The pressures on the two faces of the membrane produce opposing forces.|Las presiones sobre las dos caras de la membrana producen fuerzas opuestas.',{
    poligoni:'3,0 3.2,0 3.2,2.2 3,2.2', frecce:'0.3,1.1,3,1.1;5.1,1.1,3.2,1.1',etichette:'1.5,1.55,p_1;4.35,1.55,p_2',
  });
  s(3,t`Una membrana piana di area $A$ separa due gas con pressioni uniformi $p_1>p_2$. Calcola il modulo della forza risultante esercitata dai gas.|A flat membrane of area $A$ separates two gases at uniform pressures $p_1>p_2$. Find the magnitude of the net force exerted by the gases.|Una membrana plana de área $A$ separa dos gases a presiones uniformes $p_1>p_2$. Calcula el módulo de la fuerza resultante ejercida por los gases.`,
    'A:m^2 p_1:Pa p_2:Pa',i=>[0.005+0.001*i,106000+2000*i,100000+500*i],'F:N',(a,p,q)=>a*(p-q),t`(@2-@3)\cdot @1`,
    t`Su ciascuna faccia agisce una forza pari alla pressione per l’area. Le due forze hanno versi opposti, quindi la risultante punta verso il gas a pressione minore.|The force on each face equals pressure times area. The two forces act in opposite directions, so the net force points towards the gas at lower pressure.|Sobre cada cara actúa una fuerza igual a la presión por el área. Las dos fuerzas tienen sentidos opuestos, por lo que la resultante apunta hacia el gas de menor presión.`);

  parte('profondita','Pressione sotto la superficie|Pressure beneath the surface|Presión bajo la superficie',['pressione-assoluta-relativa','stevino','vasi-comunicanti']);
  figura('La profondità del sensore si misura in verticale dalla superficie.|The depth of the sensor is measured vertically from the surface.|La profundidad del sensor se mide en vertical desde la superficie.',{
    acqua:'0,0 5,0 5,3 0,3', linee:'0,3.4 0,0 5,0 5,3.4', pelo:'0,5,3', punti:'2.8,0.8,S,pieno', tratteggi:'2.8,0.8 5,0.8', quote:'5 0.8,5 3,,0.6', etichette:'6,1.8,h',
  });
  s(1,t`Un sensore si trova alla profondità $h$ in acqua ferma di densità $\rho$. Trova l’aumento di pressione rispetto alla superficie con $g=10\,\mathrm{m/s^2}$.|A sensor is at depth $h$ in still water of density $\rho$. Find the pressure increase from the surface using $g=10\,\mathrm{m/s^2}$.|Un sensor está a una profundidad $h$ en agua en reposo de densidad $\rho$. Halla el aumento de presión respecto a la superficie con $g=10\,\mathrm{m/s^2}$.`,
    t`h:m \rho:kg/m^3`,i=>[0.4+0.35*i,1000],t`\Delta{p}:Pa`,(h,r)=>10*r*h,t`@2\cdot10\cdot @1`,
    t`Il peso della colonna d’acqua per unità di area dà l’aumento di pressione. La pressione dell’aria agisce anche sulla superficie, perciò si elimina nella differenza.|The weight of the water column per unit area gives the increase in pressure. Air pressure also acts on the surface, so it cancels in the difference.|El peso de la columna de agua por unidad de área da el aumento de presión. La presión del aire también actúa en la superficie, por lo que se cancela en la diferencia.`);
  s(2,t`Sulla superficie di un olio in quiete di densità $\rho$ agisce la pressione assoluta $p_0$. Calcola la pressione assoluta alla profondità $h$ con $g=10\,\mathrm{m/s^2}$.|The surface of stationary oil of density $\rho$ is at absolute pressure $p_0$. Find the absolute pressure at depth $h$ using $g=10\,\mathrm{m/s^2}$.|En la superficie de un aceite en reposo de densidad $\rho$ actúa la presión absoluta $p_0$. Calcula la presión absoluta a profundidad $h$ con $g=10\,\mathrm{m/s^2}$.`,
    t`\rho:kg/m^3 p_0:Pa h:m`,i=>[820+10*i,100000+100*i,0.5+i/4],'p:Pa',(r,p,h)=>p+10*r*h,t`(@2+@1\cdot10\cdot @3)`);
  figura('Il punto A e il punto B si trovano alla stessa quota nel liquido in equilibrio.|Points A and B are at the same elevation in the liquid at rest.|Los puntos A y B están a la misma altura en el líquido en equilibrio.',{
    acqua:'0,0 6,0 6,2.9 5,2.9 5,0.9 3,0.9 3,2.9 0,2.9',linee:'0,3.3 0,0 6,0 6,3.3;3,3.3 3,0.9 5,0.9 5,3.3',tratteggi:'0,0.4 6,0.4;0,2.9 6,2.9', punti:'1.4,0.4,A,pieno;5.5,0.4,B,pieno', quote:'6 0.4,6 2.9,,0.65', etichette:'7.05,1.55,h',
  });
  s(3,t`Due vasi comunicanti aperti contengono lo stesso liquido in quiete di densità $\rho$. La pressione assoluta al punto A è $p_A$ e quella atmosferica è $p_0$. A che profondità si trova B, alla stessa quota di A nell’altro vaso? Usa $g=10\,\mathrm{m/s^2}$ e trascura la capillarità.|Two open connected vessels hold the same liquid at rest, of density $\rho$. The absolute pressure at A is $p_A$ and atmospheric pressure is $p_0$. How deep is B, at the same elevation as A in the other vessel? Use $g=10\,\mathrm{m/s^2}$ and neglect capillarity.|Dos vasos comunicantes abiertos contienen el mismo líquido en reposo de densidad $\rho$. La presión absoluta en A es $p_A$ y la atmosférica es $p_0$. ¿A qué profundidad está B, a la misma altura que A en el otro vaso? Usa $g=10\,\mathrm{m/s^2}$ y desprecia la capilaridad.`,
    t`\rho:kg/m^3 p_A:Pa p_0:Pa`,i=>[900+20*i,100000+(900+20*i)*(5+2*i),100000],'h:m',(r,p,q)=>(p-q)/(10*r),t`\frac{@2-@3}{10\cdot @1}`,
    t`Le superfici libere sono alla stessa quota. In A e in B la pressione è la stessa. Si sottrae la pressione atmosferica e si divide la differenza per $\rho g$ per ricavare la profondità.|The free surfaces are level. The pressure is the same at A and B. Subtract atmospheric pressure and divide the difference by $\rho g$ to find the depth.|Las superficies libres están al mismo nivel. La presión es igual en A y B. Se resta la presión atmosférica y se divide la diferencia entre $\rho g$ para hallar la profundidad.`);

  parte('torchio','Due pistoni alla stessa quota|Two pistons at the same height|Dos pistones a la misma altura',['pascal','pressione']);
  const torchio = domanda => domanda.split('|').map((v,i)=>[
    'In un torchio ideale i pistoni sono alla stessa quota e hanno la stessa pressione atmosferica esterna. ',
    'In an ideal hydraulic press the pistons are level and exposed to the same atmospheric pressure. ',
    'En una prensa hidráulica ideal los pistones están al mismo nivel y expuestos a la misma presión atmosférica. ',
  ][i]+v);
  figura('Le due forze indicate agiscono sui pistoni in equilibrio.|The two forces shown act on the pistons in equilibrium.|Las dos fuerzas indicadas actúan sobre los pistones en equilibrio.',{
    acqua:'0,0 6,0 6,2 3,2 3,0.7 1,0.7 1,2 0,2', linee:'0,2.5 0,0 6,0 6,2.5;1,2.5 1,0.7 3,0.7 3,2.5', poligoni:'0,2 1,2 1,2.2 0,2.2;3,2 6,2 6,2.2 3,2.2', frecce:'0.5,3.2,0.5,2.2,F_1;4.5,4,4.5,2.2,F_2',etichette:'0.5,1.4,A_1;4.5,1.4,A_2',
  });
  s(1,torchio(t`Si applica $F_1$ al pistone di area $A_1$. Quale forza equilibra il pistone di area $A_2$?|A force $F_1$ acts on the piston of area $A_1$. What force balances the piston of area $A_2$?|Se aplica $F_1$ al pistón de área $A_1$. ¿Qué fuerza equilibra el pistón de área $A_2$?`),
    'F_1:N A_1:cm^2 A_2:cm^2',i=>[16+2*i,4+i,(4+i)*(3+i)],'F_2:N',(f,a,b)=>f*b/a,t`@1\cdot\frac{@3}{@2}`,
    t`La pressione aggiuntiva è la stessa. Il rapporto delle aree moltiplica la forza. Le due aree sono nella stessa unità, che si semplifica nel rapporto.|The added pressure is the same. The area ratio multiplies the force. Both areas use the same unit, which cancels in their ratio.|El aumento de presión es el mismo. La razón de las áreas multiplica la fuerza. Las áreas se expresan en la misma unidad, que se cancela en el cociente.`);
  s(2,torchio(t`Sul pistone di area $A_2$ grava un carico di peso $P$. Quale forza applicare all’area $A_1$ per l’equilibrio?|The piston of area $A_2$ supports a load of weight $P$. What force must act on area $A_1$ for equilibrium?|El pistón de área $A_2$ sostiene una carga de peso $P$. ¿Qué fuerza se debe aplicar al área $A_1$ para mantener el equilibrio?`),
    'A_2:cm^2 P:N A_1:cm^2',i=>[60+10*i,(6+i)*(50+5*i),10],'F_1:N',(a,p,b)=>p*b/a,t`\frac{@2\cdot @3}{@1}`);
  s(3,torchio(t`Con forza $F_1$ sull’area $A_1$ si sostiene una massa $m$. Calcola l’area necessaria del secondo pistone con $g=10\,\mathrm{m/s^2}$.|A force $F_1$ on area $A_1$ supports a mass $m$. Find the required area of the second piston using $g=10\,\mathrm{m/s^2}$.|Una fuerza $F_1$ sobre el área $A_1$ sostiene una masa $m$. Calcula el área necesaria del segundo pistón con $g=10\,\mathrm{m/s^2}$.`),
    'F_1:N A_1:cm^2 m:kg',i=>[50+10*i,5+i,30+10*i],'A_2:cm^2',(f,a,m)=>a*10*m/f,t`\frac{@2\cdot10\cdot @3}{@1}`,
    t`Il secondo pistone deve equilibrare il peso $mg$. Dall’uguaglianza delle pressioni aggiuntive si ricava l’area moltiplicando la prima area per il rapporto delle forze.|The second piston must balance the weight $mg$. Equating the pressure increases gives the second area as the first area times the force ratio.|El segundo pistón debe equilibrar el peso $mg$. Al igualar los aumentos de presión se obtiene la segunda área multiplicando la primera por la razón de las fuerzas.`);

  parte('spinta','Spinta e peso apparente|Buoyancy and apparent weight|Empuje y peso aparente',['archimede','peso-apparente']);
  s(1,t`Un corpo sposta un volume $V$ di liquido in quiete di densità $\rho$. Quanto vale la spinta di Archimede con $g=10\,\mathrm{m/s^2}$?|An object displaces volume $V$ of a stationary liquid of density $\rho$. Find the buoyant force using $g=10\,\mathrm{m/s^2}$.|Un cuerpo desplaza un volumen $V$ de líquido en reposo de densidad $\rho$. Halla el empuje de Arquímedes con $g=10\,\mathrm{m/s^2}$.`,
    t`V:m^3 \rho:kg/m^3`,i=>[0.001+0.0005*i,920+10*i],'F_A:N',(v,r)=>v*r*10,t`@2\cdot @1\cdot10`,
    t`Il prodotto $\rho V$ dà la massa del liquido spostato. Moltiplicandola per la gravità si trova il peso di quel liquido e quindi il modulo della spinta verso l’alto.|The product $\rho V$ is the mass of the displaced liquid. Multiplying by gravitational acceleration gives its weight and thus the magnitude of the upward buoyant force.|El producto $\rho V$ da la masa del líquido desplazado. Al multiplicarla por la aceleración de la gravedad se obtiene su peso y, por tanto, el módulo del empuje ascendente.`);
  s(2,t`Un corpo pesa $P$. Quando è sospeso fermo nel liquido senza toccare il fondo, il dinamometro indica $T$. Determina la spinta verso l’alto.|An object weighs $P$. When it hangs at rest in a liquid clear of the bottom, the spring scale reads $T$. Find the upward buoyant force.|Un cuerpo pesa $P$. Al quedar suspendido en reposo en un líquido sin tocar el fondo, el dinamómetro marca $T$. Determina el empuje ascendente.`,
    'P:N T:N',i=>[35+4*i,28+2*i],'F_A:N',(p,x)=>p-x,t`(@1-@2)`);
  figura('Peso, tensione e spinta sul corpo immerso. Le frecce indicano i versi delle forze.|Weight, tension and buoyancy on the submerged object. Arrows indicate force directions.|Peso, tensión y empuje sobre el cuerpo sumergido. Las flechas indican los sentidos de las fuerzas.',{
    acqua:'0,0 6,0 6,3.1 0,3.1',linee:'0,3.5 0,0 6,0 6,3.5',pelo:'0,6,3.1',poligoni:'2,1.5 4,1.5 4,2 2,2',frecce:'2.8,2,2.8,3.55,T;3.1,1.5,3.1,0.3,P;3.6,2,3.6,2.75,F_A',
  });
  s(3,t`Un solido di massa $m$ e volume $V$ in litri è sospeso fermo in acqua, completamente immerso e lontano dal fondo. Trova la tensione del filo con $\rho=1000\,\mathrm{kg/m^3}$ e $g=10\,\mathrm{m/s^2}$.|A solid of mass $m$ and volume $V$ in litres hangs at rest fully submerged in water, clear of the bottom. Find the string tension using $\rho=1000\,\mathrm{kg/m^3}$ and $g=10\,\mathrm{m/s^2}$.|Un sólido de masa $m$ y volumen $V$ en litros cuelga en reposo completamente sumergido en agua, sin tocar el fondo. Halla la tensión del hilo con $\rho=1000\,\mathrm{kg/m^3}$ y $g=10\,\mathrm{m/s^2}$.`,
    'm:kg V:L',i=>[4+i,1+i/2],'T:N',(m,v)=>10*(m-v),t`10\cdot\left(@1-1000\cdot\frac{@2}{1000}\right)`,
    t`Ogni litro d’acqua spostata ha massa di un chilogrammo. La spinta sostiene parte del peso, quindi il filo deve sostenere soltanto la differenza.|Each litre of displaced water has a mass of one kilogram. Buoyancy supports part of the weight, so the string supports only the difference.|Cada litro de agua desplazada tiene una masa de un kilogramo. El empuje sostiene parte del peso, por lo que el hilo solo soporta la diferencia.`);

  parte('galleggianti','Quanto rimane fuori dall’acqua?|How much stays above water?|¿Qué parte queda fuera del agua?',['galleggiamento','archimede','densita']);
  s(1,t`Un galleggiante di massa $m$ è in equilibrio in un liquido di densità $\rho$. Trova il volume immerso trascurando la spinta dell’aria.|A float of mass $m$ is in equilibrium in a liquid of density $\rho$. Find its submerged volume, neglecting air buoyancy.|Un flotador de masa $m$ está en equilibrio en un líquido de densidad $\rho$. Halla el volumen sumergido despreciando el empuje del aire.`,
    t`m:kg \rho:kg/m^3`,i=>[(850+25*i)*(1+i)/1000,850+25*i],'V_i:m^3',(m,r)=>m/r,t`\frac{@1}{@2}`,
    t`Il peso del galleggiante uguaglia il peso del liquido spostato. La gravità si semplifica, quindi il liquido spostato ha la stessa massa del galleggiante.|The float weighs as much as the liquid it displaces. Gravitational acceleration cancels, so the displaced liquid has the same mass as the float.|El flotador pesa tanto como el líquido desplazado. La aceleración de la gravedad se simplifica, por lo que el líquido desplazado tiene la misma masa que el flotador.`);
  s(2,t`Un blocco omogeneo di densità $\rho_c$ galleggia in acqua di densità $\rho_f$. Quale percentuale del volume emerge? Trascura la spinta dell’aria.|A uniform block of density $\rho_c$ floats in water of density $\rho_f$. What percentage of its volume is above water? Ignore air buoyancy.|Un bloque homogéneo de densidad $\rho_c$ flota en agua de densidad $\rho_f$. ¿Qué porcentaje del volumen queda fuera del agua? Desprecia el empuje del aire.`,
    t`\rho_c:kg/m^3 \rho_f:kg/m^3`,i=>[250+80*i,1000],'q:%',(a,r)=>100*(1-a/r),t`100\cdot\left(1-\frac{@1}{@2}\right)`);
  s(3,t`Una zattera rigida e impermeabile di massa $m$ ha volume totale $V$. Quale massa aggiuntiva può sostenere al limite dell’immersione completa in acqua di densità $\rho$? Il carico resta asciutto. Trascura la spinta dell’aria.|A rigid watertight raft of mass $m$ has total volume $V$. What extra mass can it carry just as it becomes fully submerged in water of density $\rho$? The load stays dry. Ignore air buoyancy.|Una balsa rígida e impermeable de masa $m$ tiene volumen total $V$. ¿Qué masa adicional puede soportar justo al quedar completamente sumergida en agua de densidad $\rho$? La carga permanece seca. Desprecia el empuje del aire.`,
    t`m:kg V:m^3 \rho:kg/m^3`,i=>[45+5*i,0.18+i*0.02,1000],'M:kg',(m,v,r)=>v*r-m,t`@3\cdot @2-@1`,
    t`Al limite la zattera sposta un volume d’acqua pari a tutto il suo volume. La massa di quest’acqua equivale alla massa complessiva sostenuta, da cui si sottrae quella della zattera.|At the limit the raft displaces its entire volume of water. The mass of this water equals the total mass supported. Subtract the mass of the raft itself.|En el límite la balsa desplaza todo su volumen de agua. La masa de esa agua equivale a la masa total sostenida, de la que se resta la masa de la propia balsa.`);

  manometriEColonne(b);
}

function manometriEColonne(b) {
 const {parte,serie:g,F}=fisica(b),T=String.raw
 const manometro=F('Pressione nel serbatoio e pressione esterna|Pressure in the tank and outside pressure|Presión en el depósito y presión exterior',
 '0,0 6,0 6,3 3.4,3 3.4,3.8 4.1,3.8 4.1,5.4 1.9,5.4 1.9,3.8 2.6,3.8 2.6,3 0,3 0,0',
 '3,1.5,p;7,1.5,p₀;3,4.6,pᵣ')
 const pist=F('Pressioni sulle due facce di un pistone|Pressures on the two faces of a piston|Presiones en las dos caras de un pistón',
 '0,0 7,0;0,3 7,3;3.25,0 3.25,3;3.75,0 3.75,3;0.6,1.5 3.2,1.5;2.75,1.7 3.2,1.5 2.75,1.3;6.4,1.5 3.8,1.5;4.25,1.7 3.8,1.5 4.25,1.3',
 '1.8,2.07,p;5.25,2.07,p₀;3.5,-0.5,A')
 parte('riferimento','Pressione assoluta e relativa|Absolute and gauge pressure|Presión absoluta y relativa',['pressione-assoluta-relativa','pressione-fluido'])
 g(1,'Il manometro misura la pressione relativa $p_r$. Conosci la pressione esterna $p_0$. Trova la pressione assoluta nel serbatoio.|A gauge reads a pressure $p_r$ above the outside pressure $p_0$. Find the absolute pressure inside the tank.|Un manómetro indica la presión relativa $p_r$. Conoces la presión exterior $p_0$. Halla la presión absoluta en el depósito.',
 'p_r:kPa p_0:kPa','30 99;15 101;26 98;6 102;52 100;8.5 101;12 97','p:kPa',(r,z)=>r+z,
 [T`p_r=p-p_0\quad\Rightarrow\quad p=p_0+p_r`,T`p=(97+12)\,\mathrm{kPa}`],
 'I due dati sono già nella stessa unità. Una lettura positiva indica che la pressione interna supera quella esterna.|Both values are in the same unit. A positive reading means the internal pressure is higher than the outside pressure.|Los dos datos tienen la misma unidad. Una lectura positiva indica que la presión interior supera la exterior.',manometro)
 g(2,'La pressione interna assoluta è $p$ e quella esterna è $p_0$. Calcola la pressione relativa con il suo segno.|The internal absolute pressure is $p$ and the outside pressure is $p_0$. Find the signed gauge pressure.|La presión absoluta interior es $p$ y la exterior es $p_0$. Halla la presión relativa con su signo.',
 'p:kPa p_0:kPa','87 101;132 99;100 100;88 98;103.5 101;63 102','p_r:kPa',(p,o)=>p-o,null,null,manometro)
 g(3,'Le pressioni uniformi sulle due facce di un pistone di area $A$ sono $p$ a sinistra e $p_0$ a destra. Trova la forza risultante delle pressioni, positiva verso destra.|The uniform pressures on a piston of area $A$ are $p$ on the left and $p_0$ on the right. Find the net pressure force, positive to the right.|Las presiones uniformes sobre un pistón de área $A$ son $p$ a la izquierda y $p_0$ a la derecha. Halla la fuerza resultante de presión, positiva a la derecha.',
 'p:kPa p_0:kPa A:cm^2','102 100 20;95 98 50;110 101 40;87 100 15;99 99 32;108 96 24;93 101 25','F_x:N',(p,z,a)=>(p-z)*a/10,
 [T`F_x=(p-p_0)A`,T`p-p_0=-8\,\mathrm{kPa}=-8000\,\mathrm{Pa}`,T`A=25\cdot10^{-4}=0{,}0025\,\mathrm{m^2}`,T`F_x=(-8000)\cdot0{,}0025\,\mathrm{N}`],
 'Le due spinte sono opposte. Sottrai le pressioni e poi moltiplica per l’area. Il segno negativo indica che prevale la spinta verso sinistra.|The two forces oppose each other. Subtract the pressures and multiply by the area. A negative sign means the push to the left dominates.|Las dos fuerzas se oponen. Resta las presiones y multiplica por el área. El signo negativo indica que domina el empuje a la izquierda.',pist)

 const u=F('Altezze sopra il piano di separazione|Heights above the interface level|Alturas sobre el nivel de separación',
 '0,5 0,0 7,0 7,5;2,5 2,1.3 5,1.3 5,5;0,4.5 2,4.5;5,3.8 7,3.8;0,1.7 2,1.7;5,1.7 7,1.7;0,1.7 -0.75,1.7 -0.75,4.5 0,4.5;7,1.7 7.75,1.7 7.75,3.8 7,3.8',
 '-1.36,3.1,h₁;8.36,2.75,h₂;1,3.1,ρ₁;6,2.75,ρ₂')
 const col=t=>t.split('|').map((x,i)=>['Due liquidi immiscibili sono in equilibrio in un tubo a U aperto. Trascura la capillarità e misura le altezze dallo stesso piano di separazione. ','Two immiscible liquids are in equilibrium in an open U-tube. Ignore capillarity and measure both heights from the same interface level. ','Dos líquidos inmiscibles están en equilibrio en un tubo en U abierto. Desprecia la capilaridad y mide las alturas desde el mismo nivel de separación. '][i]+x)
 parte('livelli','Vasi comunicanti|Communicating vessels|Vasos comunicantes',['vasi-comunicanti','stevino'])
 const vasi=F('Superficie comune e riferimenti a due quote|Common water level and two reference marks|Nivel común del agua y dos marcas de referencia',
 '0,5 0,0 7,0 7,5;2,5 2,1.3 5,1.3 5,5;0,4 2,4;5,4 7,4;0,0 -0.75,0 -0.75,4 0,4;7,2 7.75,2 7.75,4 7,4;7,2 7.75,2 7.75,0 7,0',
 '-1.36,2,h₁;8.36,3,h₂;8.36,1,d',{tratteggi:'2,4 5,4'})
 g(1,'Due vasi comunicanti aperti contengono acqua ferma. La superficie a sinistra è alta $h_1$ rispetto al fondo comune. A destra la scala parte da un segno a distanza $d$ sopra il fondo. Trova l’altezza $h_2$ dell’acqua sopra quel segno. Trascura la capillarità.|Two open communicating vessels hold water at rest. The left surface is at height $h_1$ above the common bottom. The scale on the right starts at a mark $d$ above the bottom. Find the water height $h_2$ above this mark. Ignore capillarity.|Dos vasos comunicantes abiertos contienen agua en reposo. A la izquierda la superficie está a una altura $h_1$ sobre el fondo común. A la derecha la escala empieza en una marca a distancia $d$ sobre el fondo. Halla la altura $h_2$ del agua sobre esta marca. Desprecia la capilaridad.',
 'h_1:cm d:cm','9 3;14 5;16.5 4;21 8.5;28 13;37.5 9.5','h_2:cm',(h,d)=>h-d,null,null,vasi)
 g(2,col('Trova l’altezza $h_2$.|Find the height $h_2$.|Calcula la altura $h_2$.'),
 T`\rho_1:kg/m^3 h_1:cm \rho_2:kg/m^3`,'800 25 1000;900 18 1000;750 32 1000;850 20 1000;960 30 1200;720 15 900;800 15 1000','h_2:cm',(d,h,e)=>d*h/e,
 [T`p_0+\rho_1gh_1=p_0+\rho_2gh_2`,T`\rho_1 h_1=\rho_2h_2`,T`h_2=\frac{\rho_1 h_1}{\rho_2}=\frac{800\cdot15}{1000}\,\mathrm{cm}`],
 'La pressione esterna è uguale nei due rami. Semplifica la gravità e confronta le colonne. Il liquido più denso richiede una colonna più bassa.|Outside pressure is the same in both arms. Cancel gravity and compare the columns. The denser liquid needs a shorter column.|La presión exterior es igual en ambos brazos. Simplifica la gravedad y compara las columnas. El líquido más denso requiere una columna más baja.',u)
 g(3,col('Trova la densità $\\rho_1$ partendo dalle altezze $h_1,h_2$ e dalla densità $\\rho_2$.|Find density $\\rho_1$ from heights $h_1,h_2$ and density $\\rho_2$.|Halla la densidad $\\rho_1$ a partir de las alturas $h_1,h_2$ y la densidad $\\rho_2$.'),
 T`h_1:cm h_2:cm \rho_2:kg/m^3`,'24 18 1000;25 22 1000;32 24 1200;40 34 1000;30 27 1050;20 16 1100;25 23 1000',T`\rho_1:kg/m^3`,(a,b,d)=>d*b/a,
 [T`\rho_1 h_1=\rho_2 h_2`,T`\rho_1=\rho_2\frac{h_2}{h_1}=1000\cdot\frac{23}{25}\,\mathrm{kg/m^3}`,T`\rho_1=40\cdot23\,\mathrm{kg/m^3}`],
 'Le altezze sono entrambe in centimetri, quindi il loro rapporto è un numero puro. La prima colonna è più alta e la sua densità deve risultare minore.|The heights are both in centimetres, so their ratio has no units. The first column is taller, so its density must be lower.|Las alturas están en centímetros y su razón no tiene unidades. La primera columna es más alta y su densidad debe ser menor.',u)
}
