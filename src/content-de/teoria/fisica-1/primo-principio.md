---
titolo: "Temperatur, Wärme und der erste Hauptsatz der Thermodynamik"
sommario: "Wie misst man Temperatur und wie verändert Wärme die Temperatur und den Aggregatzustand eines Körpers? Wir beschreiben ideale Gase und untersuchen mit dem ersten Hauptsatz den Zusammenhang zwischen Wärme, Arbeit und innerer Energie bei Zustandsänderungen und Kreisprozessen."
---

## Temperatur und thermisches Gleichgewicht

:::definizione{#sistema-termodinamico titolo="Thermodynamisches System und Statusvariablen"}
Ein **thermodynamisches System** ist ein Teil der Materie, der durch eine reale oder gedachte Grenzfläche von der Umgebung getrennt ist. Ein typisches Beispiel ist ein Gas in einem Zylinder mit Kolben. Ein System heißt *geschlossen*, wenn es mit seiner Umgebung keine Materie austauscht. Es heißt *isoliert*, wenn es weder Materie noch Energie austauscht. Den Gleichgewichtszustand beschreiben wenige makroskopische Größen, die **Zustandsgrößen**. Bei einem Gas sind dies der Druck $p$, das Volumen $V$, die Temperatur $T$ und die Stoffmenge $n$. Eine Größe, die nur vom Zustand und nicht vom Weg dorthin abhängt, heißt **Zustandsfunktion**. Das wichtigste Beispiel ist die innere Energie.
:::

:::definizione{#equilibrio-termico titolo="Wärmegleichgewicht"}
Zwei Systeme, die durch eine Wand in Kontakt gebracht werden, die den Austausch von Energie ermöglicht, eine **diathermische** Wand genannt, entwickeln sich, bis ihre Zustandsvariablen aufhören sich zu ändern; an diesem Punkt werden sie als in **thermisches Gleichgewicht** sein. Eine Wand, die diese Austausche verhindert, wird **adiabatica** genannt, und ein Thermos ungefähr ein Gefäß mit adiabatischen Wänden. Jede Temperaturmessung basiert auf dem thermischen Gleichgewicht, da das Thermometer seinen eigenen Zustand anzeigt, sobald es das Gleichgewicht mit dem zu messenden Körper erreicht hat.
:::

:::teorema{#principio-zero titolo="Null-Grundsatz der Thermodynamik"}
Wenn zwei Systeme $A$ und $B$ jeweils im thermischen Gleichgewicht mit einem dritten System $C$ stehen, dann sind $A$ und $B$ im thermischen Gleichgewicht miteinander.

Das ist ein Grundsatz, das heißt eine Aussage, die aus der Erfahrung stammt und nicht aus anderen Gesetzen nachgewiesen werden kann. Es ermöglicht, **Temperatur** als die Menge zu definieren, die in allen Systemen im thermischen Gleichgewicht miteinander den gleichen Wert einnimmt, und rechtfertigt die Verwendung des Thermometers. Das Thermometer spielt die Rolle des Systems $C$; wenn es den gleichen Wert in Kontakt mit $A$ und $B$ liest, dann sind die beiden Körper im thermischen Gleichgewicht, auch ohne jemals in Kontakt gebracht worden zu sein.
:::

:::definizione{#scale-termometriche titolo="Thermometrische Leitern"}
Eine **thermometrische Skala** verbindet eine Zahl mit der Temperatur mit einer Größe, die sich von ihr unterscheidet, wie etwa die Länge einer Quecksilbersäule oder der Druck eines Gases mit konstantem Volumen und zwei reproduzierbaren festen Punkten. Drei Waagen sind in Gebrauch.

- Celsius-Skala: $0\,^\circ\mathrm{C}$ ist der Schmelzpunkt von Eis und $100\,^\circ\mathrm{C}$ der Siedepunkt von Wasser bei einem Druck von $1\,\mathrm{atm}$.
- Kelvin, oder absolute Skala, die die eine im Internationalen System der Einheiten verwendet ist: es hat die gleichen Intervalle wie die Celsius-Skala und seine Null bei **absolute Null**, die minimale Temperatur, die nicht erreicht werden kann; $T = t_C + 273{,}15$ hält, mit $T$ in Kelvins und $t_C$ in Grad Celsius.
- Fahrenheitsskala: Eis schmilzt bei $32\,^\circ\mathrm{F}$ und Wasser kocht bei $212\,^\circ\mathrm{F}$, daher entsprechen hundert Grad Celsius hundert achtzig Grad Fahrenheit und $t_F = \dfrac{9}{5}\,t_C + 32$.

Da Kelvin und Grad Celsius die gleiche Größe haben, hat eine Temperatur *Differenz* auf den beiden Skalen den gleichen Wert: $\Delta T = 20\,\mathrm{K}$ entspricht $\Delta t_C = 20\,^\circ\mathrm{C}$. In Formeln, die $T$ und nicht $\Delta T$ enthalten, wie z.B. die Gleichung des Gaszustandes, wird die Temperatur in Kelvins verwendet. Zum Beispiel $37\,^\circ\mathrm{C}$ entspricht $310{,}15\,\mathrm{K}$ und $\dfrac{9}{5} \cdot 37 + 32 = 98{,}6\,^\circ\mathrm{F}$.
:::

## Wärmeausdehnung

:::definizione{#dilatazione-lineare titolo="Längenausdehnung"}
Wenn die Temperatur eines Festkörpers steigt, erhöhen sich seine Abmessungen im Allgemeinen. Bei einem Stab der Länge $L_0$ bei der Temperatur $T_0$ über ein nicht zu breites Temperaturintervall ist die Dehnung proportional zur Anfangslänge und zur Temperaturänderung:
$$
\Delta L = \alpha\, L_0\, \Delta T, \qquad L = L_0\,(1 + \alpha\,\Delta T) .
$$
Die Konstante $\alpha$ ist der **Koeffizient der linearen Ausdehnung**; sie wird in $\mathrm{K^{-1}}$ gemessen und hängt vom Material ab; sie ist etwa $1{,}2 \cdot 10^{-5}\,\mathrm{K^{-1}}$ für Stahl und $2{,}3 \cdot 10^{-5}\,\mathrm{K^{-1}}$ für Aluminium. Das Gesetz ist experimentell und wird zur Größe der Erweiterungsverbindungen von Brücken und Gleisen verwendet. Eine lange Stahlschienenlänge von $10\,\mathrm{m}$, die sich um $30\,\mathrm{K}$ erwärmt, verlängert sich um $1{,}2 \cdot 10^{-5} \cdot 10 \cdot 30\,\mathrm{m} = 3{,}6\,\mathrm{mm}$.
:::

:::teorema{#dilatazione-volumica titolo="Oberflächen- und Volumenausdehnung"}
Lassen Sie einen homogenen und isotropen Feststoff einen linearen Ausdehnungskoeffizienten $\alpha$ haben. Bei kleinen Temperaturveränderungen, einer Fläche $S_0$ und einem Volumen $V_0$ der Feststoffänderung durch
$$
\Delta S = 2\alpha\, S_0\, \Delta T, \qquad \Delta V = \beta\, V_0\, \Delta T \quad \text{mit } \beta = 3\alpha .
$$
Tatsächlich hat man für einen Würfel der Kante $\ell_0$ $V = \ell_0^3\,(1 + \alpha\,\Delta T)^3 = V_0\,(1 + 3\alpha\,\Delta T + 3\alpha^2 \Delta T^2 + \alpha^3 \Delta T^3)$ und da $\alpha\,\Delta T$ von der Ordnung $10^{-3}$ ist, sind die Terme mit $\alpha^2$ und $\alpha^3$ vernachlässigbar; für den Bereich ist die Argumentation mit dem Quadrat gleich. Ein Loch in einer Platte streckt sich aus, als wäre es mit demselben Material gefüllt, und auf dieser Tatsache beruht die warme Montage von Metallringen an einem Baum. Bei Flüssigkeiten wird nur eine Volumenerweiterung berücksichtigt, wobei ein Koeffizient $\beta$ direkt und im Allgemeinen größer als der von Feststoffen gemessen wird. Wenn eine Flüssigkeit einen Behälter bis zum Rand füllt und die beiden zusammen erwärmt werden, ist das Volumen, das überläuft $(\beta_{\ell} - 3\alpha_r)\,V_0\,\Delta T$, wo $\beta_{\ell}$ der Koeffizient der Flüssigkeit und $\alpha_r$ das des Behälters ist.
:::

:::osservazione{#acqua-anomala titolo="Wasserverhalten"}
Zwischen $0\,^\circ\mathrm{C}$ und $4\,^\circ\mathrm{C}$ Wasserkontrakte bei Erwärmung, so dass seine Dichte bei etwa $4\,^\circ\mathrm{C}$ maximal ist. Aus diesem Grund bleibt das Wasser am Boden in einem im Winter gefrorenen See bei etwa $4\,^\circ\mathrm{C}$, während sich an der Oberfläche das weniger dichte Eis bildet.
:::

## Wärme und Kalorimetrie

:::definizione{#calore titolo="Wärme"}
**Wärme** $Q$ ist die Energie, die durch einen Temperaturunterschied von einem System in ein anderes wechselt. Wärme ist Energie im Transit; ein Körper * possesses*innere Energie und* Austausche* Wärme mit anderen Körpern. Es wird in Joule gemessen. Die alte Einheit, die **Kalorien**, ist die Wärme, die von $14{,}5\,^\circ\mathrm{C}$ auf $15{,}5\,^\circ\mathrm{C}$ die Temperatur von $1\,\mathrm{g}$ Wasser und $1\,\mathrm{cal} = 4{,}186\,\mathrm{J}$ erhöht. Die Gleichwertigkeit wurde von Joule festgestellt, der eine Wassermasse mit einem durch fallende Gewichte angetriebenen Rad erhitzte und feststellte, dass eine bestimmte Menge mechanischer Arbeiten immer dem gleichen Temperaturanstieg entspricht. In dem Übereinkommen, das angenommen wurde, $Q > 0$, wenn das System Wärme absorbiert und $Q < 0$, wenn es Wärme freisetzt.
:::

:::definizione{#capacita-termica titolo="Wärmeleistung und spezifische Wärme"}
Wenn ein Körper die Wärme $Q$ absorbiert und seine Temperatur ohne Phasenänderungen von $T_i$ bis $T_f$ reicht, ist seine **Wärmekapazität**
$$
C = \frac{Q}{\Delta T}, \qquad \Delta T = T_f - T_i ,
$$
und es wird im $\mathrm{J/K}$ gemessen. Bei einem homogenen Massekörper $m$ ist die Wärmekapazität proportional zur Masse, $C = m\,c$ und die Konstante $c$ ist die **spezifische Wärmekapazität** des Materials, in $\mathrm{J/(kg\cdot K)}$. Das Gesetz der Kalorimetrie folgt:
$$
Q = m\,c\,\Delta T .
$$
Wasser hat $c_a = 4186\,\mathrm{J/(kg\cdot K)}$, einen hohen Wert im Vergleich zu Metallen: etwa $900\,\mathrm{J/(kg\cdot K)}$ für Aluminium, $450$ für Eisen, $385$ für Kupfer. Daher ist für gleiche Masse und gleiche Wärme absorbiert, die Temperatur Anstieg des Wassers etwa ein elftes von der Kupfer. Die Heizung $2{,}0\,\mathrm{kg}$ Wasser von $20\,^\circ\mathrm{C}$ bis $70\,^\circ\mathrm{C}$ erfordert $2{,}0 \cdot 4186 \cdot 50\,\mathrm{J} \approx 4{,}2 \cdot 10^5\,\mathrm{J}$.
:::

:::osservazione{#calore-specifico-variabile titolo="Variabler spezifischer Wärmewert"}
Die spezifische Wärmekapazität hängt schwach von der Temperatur ab und wird in Übungen als konstant betrachtet. Wenn die Abhängigkeit nicht vernachlässigbar ist, gilt das Gesetz für ein unendliches Intervall, $\delta Q = m\,c(T)\,dT$, und die ausgetauschte Wärme ist ein integraler Bestandteil:
$$
Q = m \int_{T_i}^{T_f} c(T)\, dT .
$$
Das Symbol $\delta Q$ ist eine Erinnerung daran, dass Wärme nicht das Differential einer Zustandsfunktion ist, da die Wärme zwischen zwei Zuständen ausgetauscht wird, hängt von dem Prozess ab, der verfolgt wird, wie das erste Gesetz zeigt.
:::

::::teorema{#temperatura-di-equilibrio titolo="Gleichgewichtstemperatur"}
Zwei Körper mit Massen $m_1$, $m_2$, spezifischen Wärmekapazitäten $c_1$, $c_2$ und Ausgangstemperaturen $T_1$, $T_2$ werden in einem Behälter mit adiabatischen Wänden und vernachlässigbarer Wärmekapazität, als ideale **Kalorimeter**, in Berührung gebracht. Wenn keine Phasenänderungen auftreten, erreichen die beiden Körper die Gleichgewichtstemperatur
$$
T_e = \frac{m_1 c_1 T_1 + m_2 c_2 T_2}{m_1 c_1 + m_2 c_2} .
$$
$T_e$ ist der Durchschnitt der anfänglichen Temperaturen, die durch die Wärmekapazitäten gewichtet werden, liegt also zwischen $T_1$ und $T_2$ und liegt näher an der Körpertemperatur mit der größeren Wärmekapazität. Die Formel erstreckt sich auf mehrere Körper, indem sie jeweils einen Term addiert, und sie hält bei Temperaturen in Grad Celsius sowie in Kelvins, weil die Verschiebung der Null zwischen Zähler und Nenner absagt. $1{,}0\,\mathrm{kg}$ Wasser bei $80\,^\circ\mathrm{C}$ mit $2{,}0\,\mathrm{kg}$ Wasser bei $20\,^\circ\mathrm{C}$ zu mischen, ergibt $T_e = \dfrac{80 + 2 \cdot 20}{3}\,^\circ\mathrm{C} = 40\,^\circ\mathrm{C}$.

::grafico{f="40+40*exp(-x);40-20*exp(-x)" asintoti="y=40" xmin=0 xmax=5 ymin=0 ymax=100 nomi="t,T" etichette="0.25,88,corpo 1;0.25,12,corpo 2;3.4,46,Tₑ = 40 °C" titolo="Die Temperaturen von $1{,}0\,\mathrm{kg}$ Wasser bei $80\,^\circ\mathrm{C}$ und $2{,}0\,\mathrm{kg}$ Wasser bei $20\,^\circ\mathrm{C}$ neigen zu $T_e = 40\,^\circ\mathrm{C}$; die Körpertemperatur mit doppelter thermischer Kapazität variiert um die Hälfte"}

:::dimostrazione
Die Wände sind adiabatikisch und der Behälter absorbiert keine Wärme, daher wird die Wärme, die von einem Körper freigesetzt wird, vollständig vom anderen absorbiert und die Summe der Wärmemengen, die ausgetauscht werden, ist Null:
$$
Q_1 + Q_2 = m_1 c_1 (T_e - T_1) + m_2 c_2 (T_e - T_2) = 0 .
$$
$T_e$ ausfaktorieren gibt $(m_1 c_1 + m_2 c_2)\,T_e = m_1 c_1 T_1 + m_2 c_2 T_2$ und seit $m_1 c_1 + m_2 c_2 > 0$ kann man teilen, was den Anspruch gibt.
:::
::::

:::osservazione{#equivalente-in-acqua titolo="Realer und gleichwertiger Kaloriometer in Wasser"}
Ein reales Kalorimeter absorbiert einen Teil der Wärme. Dies wird mit dem **Wasseräquivalent** $m_e$, der Wassermasse, die die gleiche Wärmekapazität wie Behälter, Thermometer und Rührer hat, gerechnet; im Wärmegleichgewicht erscheint das Kalorimeter daher als Masse $m_e$ des Wassers bei der Anfangstemperatur der darin enthaltenen Flüssigkeit. Das Wasseräquivalent wird nur aus einem ersten Experiment mit Wassermassen gewonnen, und es ermöglicht dann, die spezifische Wärmekapazität eines unbekannten Materials zu messen.
:::

## Phasenübergänge und Wärmeübertragung

:::definizione{#calore-latente titolo="Latente Wärme"}
Während einer **Phasenänderung** bei konstantem Druck (Verschmelzung, Erstarrung, Verdampfung, Kondensation) bleibt die Temperatur konstant, und die absorbierte Wärme verändert die Struktur der Substanz. Die Wärme, die benötigt wird, um die Phase einer Masse zu ändern $m$ ist
$$
Q = m\,\lambda ,
$$
$\lambda$ ist die **Latentwärme** des Übergangs, in $\mathrm{J/kg}$. Für Wasser bei $1\,\mathrm{atm}$ ist die latente Fusionswärme $\lambda_f = 3{,}33 \cdot 10^5\,\mathrm{J/kg}$ bei $0\,^\circ\mathrm{C}$ und die latente Verdampfungswärme $\lambda_v = 2{,}26 \cdot 10^6\,\mathrm{J/kg}$ bei $100\,^\circ\mathrm{C}$. Im umgekehrten Übergang (Verfestigung, Kondensation) gibt der Stoff dieselbe Wärme ab, also $Q = -m\,\lambda$. Das Schmelzen von $1\,\mathrm{kg}$ Eis erfordert so viel Wärme wie die Erwärmung von $1\,\mathrm{kg}$ Wasser um etwa $80\,\mathrm{K}$.

::grafico{f="min(0,-20+20*x/0.418)+max(0,min(100,100*(x-3.748)/4.186))+max(0,20*(x-30.534)/0.402)+0*sqrt(30.936-x)" xmin=0 xmax=31 ymin=-40 ymax=160 nomi="Q,T" etichette="0.6,12,fusione;13,112,vaporizzazione" titolo="Temperatur von $0{,}10\,\mathrm{kg}$ Wasser je nach Wärmeaufnahme, von Eis bis $-20\,^\circ\mathrm{C}$ Dampf bei $120\,^\circ\mathrm{C}$, bei $Q$ in $10^4\,\mathrm{J}$; die horizontalen Merkmale entsprechen den Zustandsänderungen"}

:::

:::osservazione{#bilancio-con-cambiamenti-di-stato titolo="Wärmebilanzen bei Phasenübergängen"}
Wenn Eis und Wasser in einem Kalorimeter gemischt werden, ist der endgültige Zustand im Voraus nicht bekannt. Zwei Größen werden dann verglichen, berechnet unter der Annahme $0\,^\circ\mathrm{C}$ als Referenztemperatur: die Wärme $Q_{\text{verf}}$, die das Wasser durch Abkühlen auf $0\,^\circ\mathrm{C}$ abgibt, und die Wärme $Q_{\text{Schmelz}}$, die benötigt wird, um das Eis auf $0\,^\circ\mathrm{C}$ zu bringen und alles zu schmelzen.

- Wenn $Q_{\text{verf}} > Q_{\text{Schmelz}}$ das Eis vollständig schmilzt und die Endtemperatur über $0\,^\circ\mathrm{C}$ aus dem Gleichgewicht $\sum Q = 0$ mit dem Begriff $m\,\lambda_f$ gewonnen wird.
- Wenn $Q_{\text{verf}} < Q_{\text{Schmelz}}$ das Eis nur teilweise schmilzt, beträgt die Endtemperatur $0\,^\circ\mathrm{C}$ und die geschmolzene Masse wird aus der Wärme gewonnen, die nach der Erwärmung auf $0\,^\circ\mathrm{C}$ verfügbar bleibt.
- Wenn $Q_{\text{verf}}$ kleiner ist, als die Wärme, die nur benötigt wird, um das Eis auf $0\,^\circ\mathrm{C}$ zu bringen, verfestigt sich ein Teil des Wassers, und die Argumentation wiederholt sich mit den Rollen ausgetauscht.
:::

:::teorema{#legge-di-fourier titolo="Fouriers Gesetz über die Leitung"}
Eine flache Wand mit einer Dicke von $d$ und einer Fläche von $A$, mit den Gesichtern bei $T_1 > T_2$ gehalten, wird durch die Hitze $Q$ in der Zeit $\Delta t$ mit Leistung durchquert
$$
P = \frac{Q}{\Delta t} = k\,A\,\frac{T_1 - T_2}{d} .
$$
Es ist ein experimentelles Gesetz. Die Konstante $k$ ist die **thermale Leitfähigkeit** des Materials, in $\mathrm{W/(m\cdot K)}$, hoch in Metallen (ca. $400$ für Kupfer) und niedrig in Isolatoren (ca. $0{,}04$ für Glaswolle). Im steady Zustand sinkt die Temperatur innerhalb der Wand linear von einem Gesicht zum anderen. Das Gesetz wird verwendet, um die Wärmeverluste eines Gebäudes zu schätzen: eine Wand von $10\,\mathrm{m^2}$, $30\,\mathrm{cm}$ dick, mit $k = 0{,}60\,\mathrm{W/(m\cdot K)}$ und Gesichtern bei $18\,^\circ\mathrm{C}$ und $4\,^\circ\mathrm{C}$, verliert $P = 0{,}60 \cdot 10 \cdot \dfrac{14}{0{,}30}\,\mathrm{W} = 280\,\mathrm{W}$.

::grafico{f="18-14*x/30+0*sqrt(x*(30-x))" area="20;0;0;30" xmin=-10 xmax=40 ymin=0 ymax=20 nomi="x,T" punti="0,18,pieno;30,4,pieno" etichette="1.5,19,T₁ = 18 °C;31,6,T₂ = 4 °C" titolo="Temperaturprofil in der Wand, mit $x$ in Zentimetern: bei Steady-State-Bewegung $T$ von $T_1$ auf $T_2$"}

:::

:::osservazione{#convezione-e-irraggiamento titolo="Konvektion und Bestrahlung"}
Leitfähigkeit überträgt Energie ohne Verschiebung der Materie. In Flüssigkeiten wird Wärme auch durch **Konvektion** übertragen, was einen Stofftransport beinhaltet; die erwärmte Flüssigkeit dehnt sich aus, wird weniger dicht und steigt an, und ihr Platz wird durch kältere Flüssigkeit eingenommen. Die**Strahlung** ist die Emission elektromagnetischer Wellen und erfolgt auch im Vakuum. Ein Körper mit einer Fläche von $A$ und einer absoluten Temperatur von $T$ strahlt die Leistung $P = e\,\sigma\,A\,T^4$ (**Stefan-Boltzmanns Gesetz**) mit $\sigma = 5{,}67 \cdot 10^{-8}\,\mathrm{W/(m^2\cdot K^4)}$ und $0 \le e \le 1$.
:::

## Ideales Gas und Zustandsgleichung

:::definizione{#gas-perfetto titolo="Ideales Gas"}
Ein **ideales Gas** ist ein Modell eines Gases, in dem die Moleküle ein vernachlässigbares Volumen besitzen und nur durch elastische Kollisionen, ohne Kräfte in der Entfernung, interagieren. Seltene reale Gase, bei nicht zu hohen Drücken und bei Temperaturen weit von der Verflüssigungstemperatur, folgen ihrem Verhalten gut; Luft bei atmosphärischem Druck und Raumtemperatur ist ein Beispiel. Die Gasmenge wird in **moles** gemessen. Ein Mol enthält $N_A = 6{,}022 \cdot 10^{23}$ Partikel (**Avogadro's Zahl**), und $n = \dfrac{m}{M}$, wo $M$ ist die Molmasse: $32{,}0\,\mathrm{g/mol}$ für Sauerstoff $\mathrm{O_2}$, $28{,}0\,\mathrm{g/mol}$ für Stickstoff $\mathrm{N_2}$, etwa $29\,\mathrm{g/mol}$ für Luft.
:::

:::teorema{#leggi-dei-gas titolo="Lesen Sie über Boyle und Gay-Lussac"}
Für eine feste Menge an idealem Gas gelten folgende experimentelle Gesetze.

- **Boyle-Gesetz**, konstante Temperatur: $pV = \text{konstant}$.
- **Erstes Gesetz von Gay-Lussac**, konstanter Druck: $V = V_0\,(1 + \alpha_0\, t_C)$, d.h. $\dfrac{V}{T} = \text{konstant}$.
- **Zweites Gesetz von Gay-Lussac**, konstantes Volumen: $p = p_0\,(1 + \alpha_0\, t_C)$, d.h. $\dfrac{p}{T} = \text{konstant}$.

Hier sind $V_0$ und $p_0$ die Werte bei $0\,^\circ\mathrm{C}$, und $\alpha_0 = \dfrac{1}{273{,}15}\,\mathrm{K^{-1}}$ ist für alle Gase gleich. Extrapoliert, die Gesetze von Charles und Gay-Lussac geben Null Volumen und Null Druck bei $t_C = -273{,}15\,^\circ\mathrm{C}$; dies ist der Ursprung der Kelvin-Skala, auf der die Gesetze werden direkte Proportionalitäten. Ein Gas, das in einem starren Behälter auf $27\,^\circ\mathrm{C}$ verschlossen und auf $327\,^\circ\mathrm{C}$ erhöht wird, verdoppelt den Druck, da die absolute Temperatur von $300\,\mathrm{K}$ auf $600\,\mathrm{K}$ ansteigt.
:::

:::teorema{#equazione-di-stato titolo="Zustandsgleichung des idealen Gases"}
Die Gleichgewichtszustände von $n$ Mol ideales Gas erfüllen
$$
pV = nRT ,
$$
mit $p$ in Pascha, $V$ in Kubikmetern, $T$ in Kelvin und $R = 8{,}314\,\mathrm{J/(mol\cdot K)}$ (**Gaskonstante**). Die Gleichung fasst in einer einzigen Beziehung die Gesetze von Boyle, Charles und Gay-Lussac und Avogadros Gesetz, nach denen gleiche Mengen von verschiedenen Gasen, bei dem gleichen Druck und Temperatur, enthalten die gleiche Anzahl von Molen. Mit der Anzahl der Moleküle $N = n N_A$ geschrieben wird es $pV = N k_B T$, mit $k_B = \dfrac{R}{N_A} = 1{,}38 \cdot 10^{-23}\,\mathrm{J/K}$ (**Boltzmann Konstante**). Zwei der drei Variablen $p$, $V$, $T$ bestimmen das dritte, daher ist der Gleichgewichtszustand einer festen Gasmenge ein Punkt der **Druck-Volumen-Ebene** $(V, p)$. Ein Maulwurf bei $0\,^\circ\mathrm{C}$ und $1{,}013 \cdot 10^5\,\mathrm{Pa}$ nimmt $V = \dfrac{8{,}314 \cdot 273{,}15}{1{,}013 \cdot 10^5}\,\mathrm{m^3} = 22{,}4 \cdot 10^{-3}\,\mathrm{m^3}$ ein, das heißt $22{,}4\,\mathrm{L}$.

::grafico{f="2/x;4/x;6/x" xmin=0 xmax=6 ymin=0 ymax=5 nomi="V,p" etichette="3.05,2.15,T₃;3.05,1.48,T₂;3.05,0.82,T₁" titolo="Perfekte Gasisotherme in der Ebene $(V, p)$ in willkürlichen Einheiten: sie sind Äste der Hyperbel $pV = nRT$, weiter von den Achsen für größere Temperaturen, mit $T_1 < T_2 < T_3$"}

:::

## Thermodynamische Arbeit

:::definizione{#trasformazione-quasistatica titolo="Quasistatische Transformation"}
Eine **Transformation** ist der Übergang eines Systems von einem Gleichgewichtszustand zum anderen. Es ist **quasistatisch**, wenn es so langsam auftritt, dass das System eine Abfolge von Gleichgewichtszuständen durchläuft; in diesem Fall werden $p$, $V$, $T$ in jedem Augenblick definiert, und der Prozess wird durch eine Kurve in der $(V, p)$ Ebene dargestellt. Eine quasistatische Transformation ohne Reibung ist **reversible**: Durch die Wendung der äußeren Bedingungen rückt das System die gleichen Zustände in entgegengesetzter Richtung zurück. Eine schnelle Expansion, wie die eines Gases, das aus einem durchbohrten Zylinder herauskommt, ist unumkehrbar, und in Plan $(V, p)$ sind nur die Anfangs- und Endzustände davon zu sehen.
:::

:::definizione{#lavoro-termodinamico titolo="Thermodynamische Arbeit"}
Ein Druckgas $p$ ist in einem Zylinder mit einem Kolben von $A$ Fläche verschlossen. Bewegt sich der Kolben um $dx$ nach außen, so übt das Gas die Kraft $pA$ entlang der Verschiebung aus und verrichtet die Arbeit $\delta L = pA\,dx = p\,dV$. In einer fast statischen Umwandlung durch Volumen $V_i$ Volumen $V_f$ am **Arbeit durch das System** ist
$$
L = \int_{V_i}^{V_f} p\, dV .
$$
Die Arbeit ist positiv in einer Erweiterung, wo $dV > 0$, negativ in einer Kompression und Null, wenn das Volumen nicht ändert. Bei konstantem Druck ist das Integral $L = p\,(V_f - V_i)$; ein $2{,}0 \cdot 10^5\,\mathrm{Pa}$ Gas, das von $1{,}0\,\mathrm{L}$ auf $3{,}0\,\mathrm{L}$ erweitert wird, macht $L = 2{,}0 \cdot 10^5 \cdot 2{,}0 \cdot 10^{-3}\,\mathrm{J} = 400\,\mathrm{J}$. In Formeln werden Volumen in Kubikmetern, mit $1\,\mathrm{L} = 10^{-3}\,\mathrm{m^3}$ ausgedrückt.
:::

:::richiamo{titolo="Begriffsbestimmung für ’Integral’"}
Wenn $f$ kontinuierlich auf $[a, b]$ und $F$ ist eine Stammfunktion von ihm, dann $\displaystyle\int_a^b f(x)\,dx = F(b) - F(a)$, und für $f \geq 0$ ist das Integral der Bereich unter dem Graphen. Insbesondere für $a, b > 0$, $\displaystyle\int_a^b \frac{dx}{x} = \ln\frac{b}{a}$. Siehe das Thema Integrale in Mathematische Analyse 1.
:::

:::osservazione{#lavoro-come-area titolo="Arbeit als Bereich in der Ebene (V, p)"}
Da $L$ das Integral von $p$ in Bezug auf $V$ ist, ist die Arbeit einer quasistatischen Ausdehnung das **Bereich** unter der Kurve des Prozesses in der $(V, p)$ Ebene, zwischen $V_i$ und $V_f$; in einer Kompression ist der Bereich der gleiche und die Arbeit hat ein negatives Zeichen. Zwei Prozesse mit den gleichen Anfangs- und Endzuständen können verschiedene Bereiche unter der Kurve haben, daher arbeiten *abhängig vom Prozess* und sind keine Zustandsfunktion.

::grafico{f="6/x" area="6/x;0;1.5;4" punti="1.5,4,pieno,A;4,1.5,pieno,B" segmenti="1.5,0,1.5,4;4,0,4,1.5" xmin=0 xmax=6 ymin=0 ymax=5 nomi="V,p" titolo="Die Arbeit der Expansion von $A$ zu $B$ die Fläche unter der Kurve, $L = \displaystyle\int_{V_A}^{V_B} p\,dV$; $V$ und $p$ in willkürlichen Einheiten"}

::grafico{vettori="1,1,1,3;1,3,4,3;1,1,4,1;4,1,4,3" area="3;0;1;4" punti="1,1,pieno,A;4,3,pieno,B;1,3,pieno,C;4,1,pieno,D" xmin=0 xmax=5 ymin=0 ymax=4 nomi="V,p" titolo="Von $A$ zu $B$ lang $ACB$ Arbeit ist der farbige Bereich, $3 \cdot 3 = 9$ mit $V$ und $p$ in willkürlichen Einheiten; lang $ADB$ ist die Fläche unter dem Segment $AD$, $3 \cdot 1 = 3$"}

:::

## Erster Hauptsatz der Thermodynamik

:::definizione{#energia-interna titolo="Innere Energie"}
Die **innere Energie** $U$ eines Systems ist die Summe der kinetischen Energien seiner Teilchen, gemessen im Zentrum der Masse und der potentiellen Energien ihrer Wechselwirkungen. Es ist eine Zustandsfunktion, daher hängt es nur vom Zustand des Systems und nicht von seiner Geschichte ab. In einem Prozess ist es wichtig, die Veränderung $\Delta U = U_f - U_i$, die für alle Prozesse zwischen den beiden gleichen Zuständen gleich ist.
:::

:::teorema{#primo-principio titolo="Erster Hauptsatz der Thermodynamik"}
In jedem Prozess eines geschlossenen Systems zwischen zwei Gleichgewichtszuständen
$$
\Delta U = Q - L ,
$$
wobei $Q$ die vom System absorbierte Wärme und $L$ die vom System geleistete Arbeit ist. In unendlicher Form $dU = \delta Q - \delta L$.

Es ist ein Gesetz, das aus Erfahrung abgeleitet ist. Joules Experimente zeigen, dass zwischen zwei gegebenen Zuständen $Q$ und $L$ vom Prozess abhängen, während der Unterschied $Q - L$ immer gleich ist. Das erste Gesetz erweitert die Energieerhaltung auf thermische Phänomene, da es besagt, dass die absorbierte Wärme zwischen einer Zunahme der inneren Energie und Arbeit nach außen geliefert geteilt wird. Wenn ein Gas $500\,\mathrm{J}$ Wärme absorbiert und $200\,\mathrm{J}$ Arbeit leistet, während es sich ausdehnt, steigt seine innere Energie um $300\,\mathrm{J}$.
:::

:::osservazione{#casi-del-primo-principio titolo="Sonderfälle des ersten Grundsatzes"}
- Isoliertes System: $Q = 0$ und $L = 0$, also $\Delta U = 0$ und innere Energie wird eingespart.
- Adiabatischer Prozess: $Q = 0$, also $\Delta U = -L$; ein Gas, das ohne Wärmeaustausch expandiert, wirkt auf Kosten seiner eigenen inneren Energie.
- Konstanter Volumenprozess: $L = 0$, also $\Delta U = Q$.
- Zyklischer Prozess: Der Endzustand fällt mit dem Anfangszustand zusammen, daher $\Delta U = 0$ und $Q = L$.

Das erste Gesetz gilt auch in Phasenänderungen. Wenn Wasser bei atmosphärischem Druck kocht, wird ein Teil der latenten Wärme zur Arbeit der Ausdehnung des Dampfes und der Rest erhöht die innere Energie.
:::

## Innere Energie und molare Wärmekapazitäten des idealen Gases

:::teorema{#energia-interna-gas-perfetto titolo="Innere Energie des idealen Gases"}
Die innere Energie einer festen Menge an idealem Gas hängt nur von der Temperatur ab: $U = U(T)$.

Es ist ein experimentelles Ergebnis, das Joule mit **freier Expansion** erhält. Ein dünnes Gas, das in einem Behälter mit starren und adiabatischen Wänden verschlossen ist, breitet sich in einem zweiten Behälter im Vakuum aus. Das Gas tauscht keine Wärme aus und arbeitet nicht, weil nichts der Expansion entgegensteht, also durch das erste Gesetz $\Delta U = 0$. Bei der Ausdehnungsmenge und Druckänderung bleibt die gemessene Temperatur gleich; $U$ hängt daher nur von $T$ ab. Im idealen Gasmodell wird das Ergebnis erwartet, da die Moleküle nicht in einer Entfernung interagieren und die innere Energie nur kinetische Energie ist.
:::

:::definizione{#calori-molari titolo="Molwärme"}
Die **molare Wärmekapazität** eines Gases ist die Wärme, die benötigt wird, um die Temperatur eines Mols um $1\,\mathrm{K}$ zu erhöhen. Sein Wert hängt vom Prozess ab, und zwei werden verwendet:
$$
c_V = \frac{1}{n}\,\frac{\delta Q}{dT}\ \text{ bei konstantem Volumen}, \qquad c_p = \frac{1}{n}\,\frac{\delta Q}{dT}\ \text{ bei konstantem Druck},
$$
gemessen im $\mathrm{J/(mol\cdot K)}$. Für ein ideales Gas sind die Molwärmekapazitäten konstant, mit Werten, die von der Struktur der Moleküle abhängen:

- Gas **monoatomisch** (Helium, Argon): $c_V = \dfrac{3}{2}R$ und $c_p = \dfrac{5}{2}R$;
- **Diatomisches** Gas bei Raumtemperatur (Stickstoff, Sauerstoff, Luft): $c_V = \dfrac{5}{2}R$ und $c_p = \dfrac{7}{2}R$.

Das Verhältnis $\gamma = \dfrac{c_p}{c_V}$ ist daher $\dfrac{5}{3}$ für monatomare Gase und $\dfrac{7}{5} = 1{,}40$ für diatomare Gase, und es erscheint in adiabatischen Prozessen. $n$ Mol in einem konstanten Volumenprozess absorbieren $Q = n\,c_V\,\Delta T$ in einem konstanten Druck einen $Q = n\,c_p\,\Delta T$.
:::

::::teorema{#variazione-energia-interna titolo="Änderung der inneren Energie des idealen Gases"}
In *jedem* Prozess von $n$ Mol ideales Gas von der Temperatur $T_i$ bis zur Temperatur $T_f$
$$
\Delta U = n\,c_V\,(T_f - T_i) ,
$$
auch wenn das Volumen nicht konstant ist. Die Formel gibt $\Delta U$ in allen Prozessen des idealen Gases; zum Beispiel $2{,}0\,\mathrm{mol}$ monatomische Gase von $300\,\mathrm{K}$ bis $400\,\mathrm{K}$ haben $\Delta U = 2{,}0 \cdot \dfrac{3}{2} \cdot 8{,}314 \cdot 100\,\mathrm{J} \approx 2{,}5\,\mathrm{kJ}$, unabhängig von dem Prozess.

:::dimostrazione
$A$ und $B$ sind die Ausgangs- und Endzustände, mit Temperaturen $T_i$ und $T_f$, und $C$ der Zustand mit dem gleichen Volumen wie $A$ und Temperatur $T_f$. Entlang des isochorischen Prozesses $AC$ ist die Arbeit Null, daher durch das erste Gesetz $\Delta U_{AC} = Q_{AC} = n\,c_V\,(T_f - T_i)$. Die Zustände $C$ und $B$ haben die gleiche Temperatur und die innere Energie des idealen Gases hängt nur von $T$ ab, also $\Delta U_{CB} = 0$. Da $U$ eine Zustandsfunktion ist, $\Delta U_{AB} = \Delta U_{AC} + \Delta U_{CB} = n\,c_V\,(T_f - T_i)$, unabhängig von dem Prozess von $A$ bis $B$.
:::
::::

::::teorema{#relazione-di-mayer titolo="Bericht von Mayer"}
Für ein ideales Gas
$$
c_p - c_V = R .
$$
Bei konstantem Druck wird das Gas nicht nur die innere Energie erhöhen, sondern auch expandieren, so dass es für die gleiche Temperaturänderung mehr Wärme absorbiert als bei konstantem Volumen. Die Relation ermöglicht es, eine Mol-Wärme-Kapazität von der anderen zu erhalten und gibt $\gamma = 1 + \dfrac{R}{c_V}$.

:::dimostrazione
Das Gas wird mit konstantem Druck um $dT$ erhitzt. Die Wärmeaufnahme beträgt $\delta Q = n\,c_p\,dT$, und nach der Formel für die Änderung der inneren Energie des idealen Gases $dU = n\,c_V\,dT$. Die Unterscheidung der Zustandsgleichung bei konstant $p$ ergibt $p\,dV = nR\,dT$, daher ist die Arbeit $\delta L = p\,dV = nR\,dT$. Die Ersetzung in das erste Gesetz $dU = \delta Q - \delta L$ gibt
$$
n\,c_V\,dT = n\,c_p\,dT - nR\,dT ,
$$
und die Teilung durch $n\,dT$ ergibt $c_V = c_p - R$, das heißt, der Anspruch.
:::
::::

## Zustandsänderungen des idealen Gases

:::teorema{#trasformazione-isocora titolo="Wirtschaftszweig"}
In einem konstanten Volumenprozess von $n$ Mol ideale Gas
$$
\frac{p}{T} = \text{konstant}, \qquad L = 0, \qquad Q = \Delta U = n\,c_V\,\Delta T .
$$
Die Arbeit ist Null, weil $dV = 0$, und das erste Gesetz gibt $Q = \Delta U$. In der $(V, p)$ Ebene ist der isochorische Prozess ein vertikales Segment, und alle absorbierten Wärme erhöht die innere Energie. Ein starres Gefäß mit $1{,}0\,\mathrm{mol}$ erwärmter Luft von $10\,\mathrm{K}$ absorbiert $Q = \dfrac{5}{2} \cdot 8{,}314 \cdot 10\,\mathrm{J} \approx 208\,\mathrm{J}$.
:::

:::teorema{#trasformazione-isobara titolo="Isobarumformung"}
In einem konstanten Druckprozess von $n$ Mol ideales Gas
$$
\frac{V}{T} = \text{konstant}, \qquad L = p\,\Delta V = nR\,\Delta T, \qquad \Delta U = n\,c_V\,\Delta T, \qquad Q = n\,c_p\,\Delta T .
$$
Die Arbeit ist das Integral einer Konstante, und $p\,\Delta V = nR\,\Delta T$ durch die Gleichung des Zustandes. In der $(V, p)$ Ebene ist der isobarische Prozess ein horizontales Segment. Für ein diatomisches Gas sind die drei Terme im Verhältnis $L : \Delta U : Q = 2 : 5 : 7$, daher wird $\dfrac{2}{7}$ der absorbierten Wärme zum Arbeiten.
:::

::::teorema{#trasformazione-isoterma titolo="Isotherme Zustandsänderung"}
Bei einem quasistatischen Prozess bei konstanter Temperatur $T$ von $n$ Mol idealem Gas, vom Volumen $V_i$ bis zum Volumen $V_f$,
$$
pV = \text{konstant}, \qquad \Delta U = 0, \qquad Q = L = nRT \ln\frac{V_f}{V_i} .
$$
In einer isothermen Ausdehnung absorbiert das Gas Wärme und gibt alles als Arbeit zurück; in einer Kompression löst es sich in die Umgebung, als Wärme, die Arbeit, die es erhält. Da $p_i V_i = p_f V_f$ kann das Verhältnis der Volumen durch $\dfrac{p_i}{p_f}$ ersetzt werden. Für $1{,}0\,\mathrm{mol}$ bei $300\,\mathrm{K}$, das sein Volumen verdoppelt, $L = 8{,}314 \cdot 300 \cdot \ln 2\,\mathrm{J} \approx 1{,}73\,\mathrm{kJ}$.

:::dimostrazione
Die Temperatur ändert sich nicht und die innere Energie des idealen Gases hängt nur von $T$ ab, also $\Delta U = 0$ und nach dem ersten Gesetz $Q = L$. Entlang des Prozesses $p = \dfrac{nRT}{V}$ mit $T$ Konstante, daher
$$
L = \int_{V_i}^{V_f} \frac{nRT}{V}\, dV = nRT \int_{V_i}^{V_f} \frac{dV}{V} = nRT \ln\frac{V_f}{V_i} .
$$
:::
::::

::::teorema{#trasformazione-adiabatica titolo="Adiabatische Zustandsänderung"}
In einem quasi-statischen adiabatischen Prozess von $n$ Mol ideale Gas
$$
pV^{\gamma} = \text{konstant}, \qquad TV^{\gamma - 1} = \text{konstant}, \qquad Q = 0 ,
$$
und die vom Gas verrichtete Arbeit aus dem Zustand $(p_i, V_i, T_i)$ bis zum Zustand $(p_f, V_f, T_f)$ durchgeführt wird
$$
L = -\Delta U = n\,c_V\,(T_i - T_f) = \frac{p_i V_i - p_f V_f}{\gamma - 1} .
$$
Da $\gamma > 1$ ist der Adiabat in der $(V, p)$er Ebene steiler als der Isotherm durch den gleichen Punkt. In einer adiabatischen Ausdehnung arbeitet und kühlt das Gas ab; in einer Kompression erwärmt es sich, wie die Luft in einer Fahrradpumpe. Ein diabatisch komprimiertes biatomisches Gas in der Mitte des Volumens wird von $300\,\mathrm{K}$ auf $300 \cdot 2^{0{,}40}\,\mathrm{K} \approx 396\,\mathrm{K}$ erhöht.

::grafico{f="4/x;2*(2/x)^1.4" punti="2,2,pieno,A" xmin=0 xmax=6 ymin=0 ymax=6 nomi="V,p" etichette="4.8,1.05,isoterma;4.4,0.3,adiabatica" titolo="Isoterma $pV = \text{konstant}$ und Adiabatica $pV^{\gamma} = \text{konstant}$ mit $\gamma = 1{,}4$ Passanten für denselben Staat $A$, in willkürlichen Einheiten; die Adiabatika ist steiler"}

:::dimostrazione
Die Wärme ausgetauscht ist Null, also durch das erste Gesetz $dU = -p\,dV$; darüber hinaus durch die Formel für die Änderung der inneren Energie des idealen Gases, $dU = n\,c_V\,dT$. $p = \dfrac{nRT}{V}$ erhält man
$$
n\,c_V\,dT = -\frac{nRT}{V}\,dV
\quad\Longrightarrow\quad
\frac{dT}{T} = -\frac{R}{c_V}\,\frac{dV}{V} = -(\gamma - 1)\,\frac{dV}{V} ,
$$
wobei durch Mayers Beziehung $\dfrac{R}{c_V} = \dfrac{c_p - c_V}{c_V} = \gamma - 1$. Die Integration zwischen dem Ausgangszustand und einem generischen Zustand des Prozesses ergibt
$$
\ln\frac{T}{T_i} = -(\gamma - 1) \ln\frac{V}{V_i}
\quad\Longrightarrow\quad
T V^{\gamma - 1} = T_i V_i^{\gamma - 1} ,
$$
$T = \dfrac{pV}{nR}$ gibt $pV^{\gamma} = p_i V_i^{\gamma}$. Schließlich $L = -\Delta U = n\,c_V\,(T_i - T_f)$; seit $nT = \dfrac{pV}{R}$ und $\dfrac{c_V}{R} = \dfrac{1}{\gamma - 1}$, die Arbeit ist $\dfrac{p_i V_i - p_f V_f}{\gamma - 1}$.
:::
::::

:::osservazione{#confronto-trasformazioni titolo="Rahmen für den Wandel"}
Für $n$ mol ideales Gas werden die Mengen der vier Prozesse immer aus $\Delta U = n\,c_V\,\Delta T$ und aus dem ersten Gesetz $Q = \Delta U + L$ gewonnen.

- Isochorisch: $L = 0$ und $Q = n\,c_V\,\Delta T$.
- Isobarisch: $L = p\,\Delta V$ und $Q = n\,c_p\,\Delta T$.
- Isothermisch: $\Delta U = 0$ und $Q = L = nRT\ln\dfrac{V_f}{V_i}$.
- Adiabatic: $Q = 0$ und $L = -n\,c_V\,\Delta T$.

In Übungen werden die fehlenden Variablen jedes Zustandes aus der Zustandsgleichung gewonnen, $\Delta U$ und $L$ werden berechnet und $Q$ wird durch Differenz gewonnen; das Zeichen jeder Menge ist mit der physikalischen Bedeutung des Prozesses zu vergleichen.
:::

## Thermodynamische Kreisprozesse

:::definizione{#ciclo-termodinamico titolo="Thermodynamischer Kreisprozess"}
Ein **Zyklus** ist eine Folge von Transformationen, nach der das System in den Ausgangszustand zurückkehrt. Da $U$ eine Zustandsfunktion ist, in einem Zyklus $\Delta U = 0$ und durch das erste Gesetz
$$
Q_{\text{ges}} = L_{\text{ges}} ,
$$
wobei $Q_{\text{ges}}$ die algebraische Summe der Wärmemengen ist, die in den einzelnen Prozessen ausgetauscht werden, und $L_{\text{ges}}$ die Summe der Arbeitsmengen. Die Wärme *absorbiert*$Q_{\text{zu}}$ ist die Summe der positiven Terme, die Wärme* freigegeben* $Q_{\text{ab}}$ ist der Betrag der Summe der negativen Terme, daher $L_{\text{ges}} = Q_{\text{zu}} - Q_{\text{ab}}$. Ein Zyklus, der positive Arbeit leistet, verwandelt einen Teil der absorbierten Wärme in Arbeit und ist das Modell einer Wärmemaschine; für die Leistung und die Grenzen dieser Umwandlung wird auf das zweite Prinzip der Thermodynamik verwiesen.
:::

::::teorema{#lavoro-di-un-ciclo titolo="Zyklusarbeit"}
Die Gesamtarbeit eines quasistatischen Zyklus ist im Betrag die Fläche, die von der Kurve des Zyklus in der $(V, p)$ Ebene umschlossen wird; es ist positiv, wenn der Zyklus im Uhrzeigersinn durchquert wird und negativ, wenn er gegen den Uhrzeigersinn durchquert wird.

Das Ergebnis ermöglicht es, die Arbeit eines Zyklus ohne die einzelnen Beiträge zu berechnen. Der rechteckige Zyklus in der Figur, gebildet von zwei isobarischen und zwei isochorischen Prozessen und im Uhrzeigersinn durchquert, verrichtet die Arbeit $L = (p_2 - p_1)(V_2 - V_1)$.

::grafico{vettori="1,1,1,3;1,3,4,3;4,3,4,1;4,1,1,1" area="3;1;1;4" punti="1,1,pieno,A;1,3,pieno,B;4,3,pieno,C;4,1,pieno,D" segmenti="0,1,1,1;0,3,1,3;1,0,1,1;4,0,4,1" etichette="0.25,3.15,p₂;0.25,1.15,p₁;1.1,0.3,V₁;4.1,0.3,V₂" xmin=0 xmax=5 ymin=0 ymax=4 nomi="V,p" titolo="Zyklus $ABCDA$ Strecke im Uhrzeigersinn, in willkürlichen Einheiten: die Gesamtarbeit ist positiv und gleich dem Rechteckbereich, $(p_2 - p_1)(V_2 - V_1)$"}

:::dimostrazione
Betrachten Sie einen Zyklus im Uhrzeigersinn durchquert und teilen Sie ihn in den oberen Teil, von links nach rechts mit $dV > 0$, und den unteren Teil, von rechts nach links mit $dV < 0$ durchquert. Die Arbeit des oberen Teils ist die Fläche darunter, mit einem positiven Zeichen; die Arbeit des unteren Teils ist die Fläche darunter, mit einem negativen Zeichen. Die Summe ist die Differenz der beiden Bereiche, d.h. die Fläche, die durch den Zyklus umschlossen ist. Im Gegenuhrzeigersinn werden die Rollen der beiden Teile ausgetauscht, daher ist das Werkwechselzeichen zu erkennen.
:::
::::
