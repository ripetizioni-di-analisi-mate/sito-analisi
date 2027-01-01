---
titolo: "Temperatur, Wärme und Phasenübergänge"
sommario: "Temperatur und Temperaturskalen, Energieübertragung durch Wärme, Erwärmung von Körpern, thermisches Gleichgewicht bei unterschiedlichen Anfangstemperaturen und Änderungen des Aggregatzustands."
---

## Temperatur und thermisches Gleichgewicht

:::definizione{#temperatura titolo="Temperatur"}
Anhand der **Temperatur** lässt sich feststellen, ob zwei Körper im thermischen Gleichgewicht sind. Zwei Körper in Kontakt stehen im **thermischen Gleichgewicht**, wenn sie dieselbe Temperatur haben und infolge eines Temperaturunterschieds netto keine Energie mehr zwischen ihnen fließt.

Wenn eine Tasse heißes Wasser in einem Raum gelassen wird, überträgt das Wasser Energie in seine Umgebung und kühlt ab. Wenn die Raumtemperatur konstant bleibt, erreicht das Wasser diese Temperatur, die genügend Zeit hat. So nähert sich Wasser bei $60\,^\circ\mathrm{C}$ zunächst der Raumtemperatur von $20\,^\circ\mathrm{C}$.

Die Temperatur wird mit einem Thermometer gemessen. Das Thermometer muss Energie mit dem Objekt austauschen, bis es ein thermisches Gleichgewicht erreicht, so dass eine Messung nicht augenblicklich erfolgt. Im idealen Messmodell verändert das Thermometer die Körpertemperatur vernachlässigbar.
:::

:::teorema{#equilibrio-termico titolo="Nullter Hauptsatz der Thermodynamik"}
Wenn zwei Objekte jeweils im thermischen Gleichgewicht mit einem dritten Objekt sind, sind sie auch im thermischen Gleichgewicht miteinander. Dieses experimentell etablierte Prinzip ist die Grundlage für den Temperaturvergleich.

Ein Thermometer, das $25\,^\circ\mathrm{C}$ liest, nachdem er das Gleichgewicht mit Objekt $A$ erreicht hat, und auch mit Objekt $B$ zeigt die gleiche Temperatur für beide Objekte an. Wenn $A$ und $B$ in Kontakt gebracht werden, ist die Temperaturdifferenz zwischen ihnen Null.
:::

:::osservazione{titolo="Messung und Wärmeempfinden"}
Wie sich ein Objekt anfühlt, hängt auch von der Geschwindigkeit des Energietransfers ab. Ein Metallobjekt und ein Holzobjekt, beide bei Raumtemperatur, können sich anders als die Hand fühlen. Das Metall kann Energie schneller übertragen als das Holz und die Haut schneller abkühlen. Ein Thermometer, das mit jedem Objekt ins Gleichgewicht gebracht wird, erlaubt den Vergleich ihrer Temperaturen. Eine Beschreibung der Wärmeübertragung unterscheidet daher die gemessene Temperatur von der Übertragungsrate.
:::

## Celsius- und Kelvin-Skala

:::definizione{#scale-termometriche titolo="Grad Celsius und Kelvin"}
Die Temperatur auf der Celsiusskala wird in **Grad Celsius**, mit dem Symbol $^\circ\mathrm{C}$, angegeben. Für reines Wasser bei Standard-Atmosphärendruck schmilzt $101\,325\,\mathrm{Pa}$, Eis schmilzt bei ca. $0\,^\circ\mathrm{C}$ und Wasser kocht bei ca. $100\,^\circ\mathrm{C}$.

Die Einheit im Internationalen Einheitensystem ist das **kelvin** mit dem Symbol $\mathrm{K}$. Die Null der Kelvin-Skala entspricht $-273{,}15\,^\circ\mathrm{C}$ und wird als absolute Null bezeichnet. Ein Temperaturintervall von einem Kelvin ist die gleiche Größe wie ein Intervall von einem Grad Celsius.

$t_C$ bezeichnen den *numerischen Wert* der Temperatur in Grad Celsius und $T_K$ seinen numerischen Wert in Kelvins. Die Umrechnungsformeln sind
$$
T_K=t_C+273{,}15,
\qquad
t_C=T_K-273{,}15.
$$
Zum Beispiel $20\,^\circ\mathrm{C}$ entspricht $293{,}15\,\mathrm{K}$. Die Zahl wächst um $273{,}15$, weil sie die Null der Skala ändert; die körperliche Körpertemperatur bleibt die gleiche.

::grafico{assi=0 uguale=1 linee="0,0 8,0;0,2 8,2;1,-0.2 1,0.2;4,-0.2 4,0.2;7,-0.2 7,0.2;1,1.8 1,2.2;4,1.8 4,2.2;7,1.8 7,2.2" etichette="0.6,2.65,0 °C;3.6,2.65,50 °C;6.5,2.65,100 °C;0.3,-0.8,273,15 K;3.3,-0.8,323,15 K;6.3,-0.8,373,15 K" xmin=-0.4 xmax=8.8 ymin=-1.3 ymax=3.2 titolo="Beide Skalen haben gleich große Intervalle. Einem Anstieg um $50\,^\circ\mathrm{C}$ entspricht ein Anstieg um $50\,\mathrm{K}$"}
:::

:::osservazione{#variazione-temperatura titolo="Temperaturänderung"}
Die **Temperaturänderung** ist die Endtemperatur minus die Anfangstemperatur. Das Symbol $\Delta$, das "delta" bedeutet diesen Unterschied. Heizung von $15\,^\circ\mathrm{C}$ bis $35\,^\circ\mathrm{C}$ gibt
$$
\Delta T=20\,\mathrm{K}.
$$
In der Kelvin-Skala sind die gleichen Extreme $288{,}15\,\mathrm{K}$ und $308{,}15\,\mathrm{K}$, und ihr Unterschied ist immer noch $20\,\mathrm{K}$. Die Kühlung von $35\,^\circ\mathrm{C}$ bis $15\,^\circ\mathrm{C}$ gibt $\Delta T=-20\,\mathrm{K}$ statt.
:::

:::attenzione
Bei einem Temperaturunterschied wird $273{,}15$ nicht hinzugefügt. Wenn die Temperatur um $10\,^\circ\mathrm{C}$ steigt, steigt sie um $10\,\mathrm{K}$; der Wert $283{,}15\,\mathrm{K}$ ist die Temperatur, die $10\,^\circ\mathrm{C}$ entspricht.
:::

## Wärme und innere Energie

:::definizione{#calore titolo="Ausgetauschte Wärme"}
**Wärme** ist Energie, die durch einen Temperaturunterschied zwischen den Körpern übertragen wird. Es wird mit $Q$ bezeichnet und in Joule mit dem Symbol $\mathrm{J}$ gemessen. Bei gewöhnlichem thermischen Kontakt fließt Energie spontan aus dem Objekt bei der höheren Temperatur zu dem bei der niedrigeren Temperatur.

Sobald ein Objekt als System gewählt wird, nehmen Sie $Q>0$, wenn es Wärme absorbiert und $Q<0$, wenn es Wärme freisetzt. Wenn ein Block $600\,\mathrm{J}$ in Wasser abgibt, dann für den Block $Q=-600\,\mathrm{J}$. Wenn das Wasser all diese Energie erhält, dann für das Wasser $Q=+600\,\mathrm{J}$.

Die **Energie im Innern** ist die Energie, die mit der mikroskopischen Bewegung und den Interaktionen der Teilchen, die einen Körper bilden, verbunden ist. Wärme beschreibt eine Übertragung von Energie, während innere Energie eine Eigenschaft des Objekts in seinem aktuellen Zustand ist. Bei den hier betrachteten Heizprozessen sind Arbeit und andere Formen der Energieübertragung vernachlässigbar.
:::

:::osservazione
Die Temperatur allein bestimmt nicht, wie viel Energie man braucht, um einen Körper zu erwärmen. Für dieselbe Substanz und die gleiche Temperaturerhöhung benötigt eine größere Masse mehr Energie. Zum Beispiel zwei Mengen Wasser von Massen $1\,\mathrm{kg}$ und $2\,\mathrm{kg}$ können beide $20\,^\circ\mathrm{C}$; um beides zu erreichen $30\,^\circ\mathrm{C}$ Die zweite erfordert doppelt so viel Wärme wie die erste.
:::

## Spezifische Wärmekapazität und Erwärmung

:::definizione{#calore-specifico titolo="Spezifische Wärmekapazität"}
Die **spezifische Wärmekapazität** $c$ eines Stoffes ist die Wärme, die benötigt wird, um die Temperatur von einem Kilogramm dieser Substanz unter den gegebenen Bedingungen um ein Kelvin zu erhöhen. Die Einheit ist $\mathrm{J/(kg\cdot K)}$.

Für flüssiges Wasser verwenden wir den ungefähren Wert $c_a=4180\,\mathrm{J/(kg\cdot K)}$ und nehmen ihn für jeden Problembereich als konstant über den Temperaturbereich. Daher benötigt ein Kilogramm Wasser etwa $4180\,\mathrm{J}$ für einen Temperaturanstieg von $1\,\mathrm{K}$. Für Aluminium verwenden wir $c_{\mathrm{Al}}=900\,\mathrm{J/(kg\cdot K)}$, wo angegeben. Für die gleiche Masse und Temperaturerhöhung benötigt Wasser mehr Wärme als Aluminium.
:::

:::teorema{#legge-calorimetria titolo="Grundgleichung der Kalorimetrie"}
Bei einem homogenen Objekt der Masse $m$ mit einer spezifischen Wärmekapazität $c$ angenommen konstant, ist die übertragene Wärme
$$
Q=mc\Delta T
$$
wenn sich seine Temperatur um $\Delta T$ ändert, ohne dass sich der Zustand unter den Bedingungen ändert, für die $c$ angegeben wird. Diese empirische Beziehung beschreibt die Erwärmung und Kühlung vieler Feststoffe und Flüssigkeiten unter normalen Bedingungen.

Die Formel kann auch verwendet werden, um eine der anderen Mengen zu finden. Für $m>0$ und $c>0$ hat man
$$
\Delta T=\frac{Q}{mc}.
$$
Die Einheiten $\mathrm{kg}$, $\mathrm{J/(kg\cdot K)}$ und $\mathrm{K}$ zu vervielfachen, ergibt $\mathrm{J}$, also ist das Ergebnis eine Energie. Wenn das Objekt abkühlt, ist die Temperaturänderung negativ, also ist $Q$ auch negativ.
:::

:::esempio{titolo="Ein halbes Kilogramm Wasser erwärmen"}
Um $0{,}50\,\mathrm{kg}$ Wasser von $20\,^\circ\mathrm{C}$ auf $30\,^\circ\mathrm{C}$ zu bringen, ohne Verluste, wird zuerst $\Delta T=10\,\mathrm{K}$ berechnet. Also gilt
$$
Q=0{,}50\,\mathrm{kg}\cdot4180\,\mathrm{J/(kg\cdot K)}\cdot10\,\mathrm{K}
=20\,900\,\mathrm{J}.
$$
Das Ergebnis ist positiv, weil das Wasser Energie absorbiert.

::grafico{f="2.09*x" xmin=0 xmax=20 ymin=0 ymax=45 nomi="ΔT,Q" legenda=0 punti="10,20.9,pieno" titolo="Für $0{,}50\,\mathrm{kg}$ Wasser ist die Wärme $Q$ in Kilojoule proportional zu $\Delta T$ in Kelvin. Einem Anstieg um $10\,\mathrm{K}$ entsprechen $20{,}9\,\mathrm{kJ}$"}
:::

## Wärmekapazität

:::definizione{#capacita-termica titolo="Wärmekapazität eines Körpers"}
Die **Wärmekapazität** $C$ eines Objekts ist die Wärmeübertragung, geteilt durch die Temperaturänderung, sofern die Änderung nicht Null ist und es keine Zustandsänderung gibt. Es wird im $\mathrm{J/K}$ gemessen und wird durch
$$
C=\frac{Q}{\Delta T}.
$$
Für ein homogenes Objekt unter den Bedingungen der spezifischen Wärmegleichung ergibt dies $C=mc$. Die Wärmekapazität hängt daher sowohl vom Stoff als auch von seiner Masse ab. Ein Aluminiumblock von $2\,\mathrm{kg}$ mit $c=900\,\mathrm{J/(kg\cdot K)}$ hat $C=1800\,\mathrm{J/K}$. Die Erhöhung der Temperatur um $5\,\mathrm{K}$ erfordert $Q=C\Delta T=9000\,\mathrm{J}$.

Die Wärmekapazität kann auch ein Objekt aus verschiedenen Teilen beschreiben, wenn alle Teile die gleiche Temperaturänderung erfahren. In diesem Fall werden ihre Wärmekapazitäten hinzugefügt. Ein Objekt mit einer Wärmekapazität von $300\,\mathrm{J/K}$ benötigt $600\,\mathrm{J}$ für einen Temperaturanstieg von $2\,\mathrm{K}$.
:::

## Thermischer Kontakt und Mischungen

::::teorema{#bilancio-termico titolo="Gleichgewichtstemperatur zweier Körper"}
Zwei Objekte werden in einem Behälter, der von der Umgebung isoliert ist, in Kontakt gebracht. Die Wärmekapazität des Behälters ist vernachlässigbar, es gibt keine Zustandsänderungen, und die spezifischen Wärmekapazitäten bleiben konstant. $m_1,m_2$ bezeichnen die Massen, $c_1,c_2$ die spezifischen Wärmekapazitäten und $t_1,t_2$ die Anfangstemperaturen in Grad Celsius. Die gemeinsame Endtemperatur ist
$$
t_e=\frac{m_1c_1t_1+m_2c_2t_2}{m_1c_1+m_2c_2}.
$$
Die Temperaturen in dieser Formel sind numerische Werte, die alle auf der gleichen Skala angegeben sind. Die Relation gilt auch, wenn Kelvins verwendet werden. Das Kühlerobjekt absorbiert die Wärme, die durch das wärmere Objekt freigesetzt wird, so dass die Endtemperatur zwischen den beiden Ausgangstemperaturen liegt.

:::dimostrazione
Die Summe der Wärmeübertragungen muss gleich Null sein, da das System isoliert ist und der Behälter vernachlässigbare Energie absorbiert. Daher
$$
m_1c_1(t_e-t_1)+m_2c_2(t_e-t_2)=0.
$$
Sammeln der Terme, die $t_e$ enthält
$$
(m_1c_1+m_2c_2)t_e=m_1c_1t_1+m_2c_2t_2.
$$
Die Massen und spezifischen Wärmekapazitäten sind positiv, so dass die Division durch $m_1c_1+m_2c_2$ gibt die Formel.
:::
::::

:::esempio{titolo="Zwei Mengen desselben Wassers"}
Eine Probe von $1\,\mathrm{kg}$ Wasser bei $60\,^\circ\mathrm{C}$ wird unter den in der Energiebilanz angenommenen Bedingungen mit $2\,\mathrm{kg}$ Wasser bei $15\,^\circ\mathrm{C}$ gemischt. Die spezifischen Wärmekapazitäten sind gleich, so dass sie absagen, geben
$$
t_e=\frac{1\cdot60+2\cdot15}{1+2}=30.
$$
Die Endtemperatur ist $30\,^\circ\mathrm{C}$. Die größere Wassermenge ändert sich weniger, denn das heiße Wasser kühlt um $30\,\mathrm{K}$, das kalte Wasser erwärmt sich um $15\,\mathrm{K}$.

::grafico{assi=0 uguale=1 linee="0,0 0,2 2,2 2,0 0,0;4,0 4,2 6,2 6,0 4,0;8,0 8,2 10,2 10,0 8,0" vettori="6.4,1,7.6,1" etichette="2.8,1,+;0.3,1.2,1 kg;0.2,0.5,60 °C;4.3,1.2,2 kg;4.2,0.5,15 °C;8.3,1.2,3 kg;8.2,0.5,30 °C" xmin=-0.5 xmax=10.5 ymin=-0.5 ymax=2.7 titolo="Skizze zum Mischen. Die beiden Ausgangsmengen ergeben zusammen $3\,\mathrm{kg}$ Wasser mit der gemeinsamen Temperatur $30\,^\circ\mathrm{C}$"}
:::

:::osservazione{titolo="Voraussetzungen der Wärmebilanz"}
Die Energiebilanz für zwei Objekte macht die Energie aus, die während des gesamten Prozesses ausgetauscht wird, vom ersten Moment bis zum Gleichgewicht. Wärmedämmung macht Wärmeübertragung in die Umgebung oder aus der Umgebung vernachlässigbar. Da der Behälter eine geringe Wärmekapazität hat, ist auch die Energie, die er absorbiert oder freigibt, zu vernachlässigen. Wenn der Behälter an dem Austausch teilnimmt, erscheint die Wärme, die er absorbiert oder freigibt, als zusätzlicher Begriff in der Summe. Eine gemeinsame Endtemperatur geht auch davon aus, dass die Objekte lange genug in Kontakt waren, um Gleichgewicht zu erreichen.
:::

## Übergänge zwischen Aggregatzuständen

:::definizione{#cambiamenti-di-stato titolo="Schmelzen, Erstarren und Verdampfen"}
**Infusion** ist der Übergang vom festen zum flüssigen Zustand;**Verfestigung** ist der umgekehrte Durchgang. **Verdampfung** ist der Übergang von Flüssigkeit zu Dampf;**Kondensation** ist der umgekehrte Durchgang.

Wenn eine reine Substanz bei konstantem Druck im Gleichgewicht schmilzt, bleibt ihre Temperatur am Schmelzpunkt, solange beide Phasen vorhanden sind. Die absorbierte Wärme ermöglicht es, den Zustand zu ändern. Das gleiche gilt beim Sieden bei konstantem Druck. So können beispielsweise Eis und reines flüssiges Wasser bei etwa $0\,^\circ\mathrm{C}$ bei Standard-Atmosphärendruck nebeneinander bestehen.

Die Verdunstung erfolgt an der Oberfläche einer Flüssigkeit selbst bei Temperaturen unterhalb ihres Siedepunkts. Das Kochen dagegen erfolgt in der gesamten Flüssigkeit als Dampfblasen. Der Siedepunkt ist vom Druck abhängig, so dass der Wert $100\,^\circ\mathrm{C}$ für Wasser bei Standard-Atmosphärendruck gilt.
:::

:::teorema{#calore-latente titolo="Wärme für den Phasenübergang"}
Die Wärme, die in der Schmelzmasse $m$ bereits an seinem Schmelzpunkt absorbiert wird, ist
$$
Q=mL_f,
$$
wobei $L_f$ die spezifische latente Schmelzwärme ist, ausgedrückt in $\mathrm{J/kg}$. Für die Verdampfung am Siedepunkt ist die Relation $Q=mL_v$. Dies sind empirische Beziehungen für den gegebenen Stoff und Druck.

Für Wasser bei Standard-Atmosphärendruck verwenden wir $L_f=334\,000\,\mathrm{J/kg}$ und $L_v=2\,260\,000\,\mathrm{J/kg}$. Die Herstellung von $0{,}10\,\mathrm{kg}$ Eis bereits bei $0\,^\circ\mathrm{C}$ erfordert $33\,400\,\mathrm{J}$. Wenn die gleiche Masse gefriert, gibt es $33\,400\,\mathrm{J}$, also für das Wasser $Q=-33\,400\,\mathrm{J}$.
:::

:::osservazione{#processi-in-piu-fasi titolo="Erwärmen in mehreren Schritten"}
Bei $0\,^\circ\mathrm{C}$ macht man bei $20\,^\circ\mathrm{C}$ Eis in Wasser zwei Stufen. Zuerst schmilzt das Eis, dann erwärmt sich das flüssige Wasser. Die Gesamtwärme ist die Summe
$$
Q_{\mathrm{tot}}=mL_f+mc_a\Delta T.
$$
Für $0{,}10\,\mathrm{kg}$ wird $33\,400\,\mathrm{J}+8360\,\mathrm{J}=41\,760\,\mathrm{J}$ erreicht. Die Temperatur bleibt während der ersten Stufe konstant und steigt während der zweiten.

::grafico{linee="0,0 33.4,0 41.76,20" xmin=0 xmax=50 ymin=-5 ymax=25 nomi="Q,t" titolo="Schmelzen und Erwärmen von $0{,}10\,\mathrm{kg}$ Eis mit Anfangstemperatur $0\,^\circ\mathrm{C}$. Die Größe $Q$ ist in Kilojoule und die Temperatur in Grad Celsius angegeben"}
:::

## Arten der Wärmeübertragung

:::definizione{#propagazione-calore titolo="Wärmeleitung, Konvektion und Wärmestrahlung"}
In **conduction** bewegt sich Energie durch ein Material ohne Schüttbewegung des Materials selbst. Ein in heißes Wasser eingetauchter Metalllöffel erwärmt sich auch entlang seines Griffs, weil Energie von den wärmeren Teilen zu den kühleren Teilen fließt.

**Konvektion** führt zur Bewegung einer Flüssigkeit, d. h. einer Flüssigkeit oder eines Gases. In einem von unten erhitzten Topf können einige Teile der Flüssigkeit steigen und andere sinken, wobei sie Energie mit sich tragen. Diese Durchblutung hängt von den Dichteunterschieden und den Bedingungen in der Flüssigkeit ab.

Bei der **Strahlung** wird die Energie durch elektromagnetische Wellen transportiert, die sich auch im Vakuum ausbreiten können. Die Sonnenenergie erreicht die Erde auf diese Weise. Ein Körper strahlt Strahlung aus und absorbiert sie; der Nettoaustausch hängt sowohl vom Körper als auch von der Umwelt ab.

In der Praxis können mehrere Arten von Wärmeübertragung zusammenwirken. In einem Behälter mit heißem Wasser kann beispielsweise Energie durch die Wände durch leitende Leitung hindurchgehen und dann auch durch Konvektion an die Luft übertragen werden. Ein isolierter Behälter reduziert die Wärmeübertragung und entspricht damit dem isolierten System, das bei Mischproblemen verwendet wird.
:::
