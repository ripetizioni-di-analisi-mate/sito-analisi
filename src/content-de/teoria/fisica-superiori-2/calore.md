---
titolo: "Wärme und Kalorimetrie"
sommario: "Spezifische Wärmekapazität, Wärmekapazität, thermisches Gleichgewicht, Leistung und Wärmeübertragung."
---

## Wärme und Temperatur

:::definizione{#calore titolo="Energieübertragung durch einen Temperaturunterschied"}
**Wärme** ist Energie, die aufgrund eines Temperaturunterschieds von einem Körper auf einen anderen übergeht. Wärme fließt vom wärmeren zum kälteren Körper. Man bezeichnet sie mit $Q$ und misst sie in Joule ($\mathrm J$), der Einheit der Energie im Internationalen Einheitensystem (SI). Zwischen zwei Körpern gleicher Temperatur fließt keine Wärme. Man sagt, sie befinden sich im **thermischen Gleichgewicht**.

Das **System** ist das Objekt oder die Gruppe von Objekten, die für das Studium ausgewählt wurden. Das **Budget** des Systems ist die Rechnung für die ein- und ausgehende Energie. In der Bilanz schreibt man $Q>0$, wenn das System Energie als Wärme empfängt und $Q<0$, wenn es es ausgibt. Die Wörter *absorbiert* und *freigegeben* geben an, auf welches Objekt sich das Gleichgewicht bezieht.
:::

:::osservazione{titolo="Vorzeichen der Wärme in der Bilanz"}
Eine warme Tasse auf einer kühleren Untertasse gibt Energie. Für den Becher ist der Transfer negativ, weil der Becher Energie verliert. Für die Untertasse ist die gleiche Übertragung positiv, weil die Untertasse Energie erhält. Wenn das System ist die Tasse und Untertasse zusammen, der Transfer findet in ihm und ändert nicht die gesamte Energie. Überquert man jedoch die Grenze des kombinierten Systems, d.h. die Oberfläche, die sie von dem trennt, was draußen liegt.
:::

:::osservazione{#confine-termico titolo="Die Systemgrenze wählen"}
Das **Grenze** des Systems ist die Oberfläche, die das System von allem anderen trennt, was die **Umrundungen** genannt wird. Wenn das System nur das Wasser in einem Becher ist, liegen sowohl der Becher als auch die Luft außerhalb der Grenze. Während das Wasser erwärmt, bleibt ein Teil der Energie, die dem Becher und Wasser zusammen zugeführt wird, im Becher, so dass die Messung der Energie, die der Kombination geliefert wird, nicht ausreicht, um zu sagen, wie viel Energie das Wasser erhalten hat.

Wenn das System ist der Becher und Wasser zusammen, der Austausch zwischen Tasse und Wasser ist intern und nicht in der Balance erscheinen. Die Bilanz enthält stattdessen:
- den Austausch mit der Luft;
- die von einem Heizgerät gelieferte Energie;
- jede andere Energie, die die gewählte Grenze überschreitet.

Aus diesem Grund wird das System vor der Auslagerung benannt, so dass jeder Beitrag dem richtigen Objekt zugeordnet wird.

Zwei verschiedene Verfahren können dasselbe Wasser auf dieselbe Endtemperatur bringen.
- Das Wasser erwärmt sich in einem heißeren Gefäß. In diesem Fall erhält sie Energie als Wärme, wegen der Temperaturdifferenz.
- Das Wasser erwärmt sich in einem **isolierten** Gefäß, das heißt, ein Wasser, das Wärme nicht mit der Außenseite tauscht, während ein Rührer es lange Zeit mischt. In diesem Fall erhält er Energie als **Arbeit**, d.h. durch die Kraft, die der Rührer während der Bewegung ausübt.

Die Temperaturänderung kann also die gleiche sein, während die Art und Weise, wie die Energie kam, anders ist. Die Wärmeaustauscher werden daher nur dann aus der Temperaturänderung gewonnen, wenn das Problem die anderen Beiträge angibt, zum Beispiel indem man sagt, dass sie vernachlässigbar sind.
:::

## Spezifische Wärmekapazität

:::teorema{#specifico titolo="Erwärmung ohne Phasenübergang"}
Ein Objekt der Masse $m$ bleibt in derselben **Phase**, d.h. es bleibt fest, flüssig oder Gas und ändert die Temperatur nur, weil es Wärme austauscht. Die benötigte Wärme ist **proportional** zur Masse, d.h. die doppelte Masse benötigt doppelt so viel Wärme. Es ist auch proportional zur Temperaturänderung, so dass die doppelte Erhöhung die doppelte Wärme erfordert. Schließlich kommt es auf das Material an. Bei den Zeichen ist die Beziehung

$$
Q=mc\Delta T,\qquad \Delta T=T_f-T_i.
$$

Der griechische Buchstabe $\Delta$ (*delta*) zeigt eine Änderung an, d.h. den Endwert abzüglich des Anfangswertes. Hier $T_i$ ist die Anfangstemperatur und $T_f$ die letzte. Eine Änderung von $1\,{}^\circ\mathrm C$ (Grad Celsius) ist gleich einer Änderung von $1\,\mathrm K$ (kelvin), so dass $\Delta T$ den gleichen Wert in den beiden Einheiten hat. Von $10\,{}^\circ\mathrm C$ bis $40\,{}^\circ\mathrm C$ hat man $\Delta T=(40-10)\,\mathrm K=30\,\mathrm K$.

Die Nummer $c$ ist die **spezifische Wärmekapazität** des Materials. Es ist die Energie, die benötigt wird, um die Temperatur von einem Kilogramm dieses Materials um einen Kelvin zu erhöhen, und es wird in $\mathrm{J/(kg\,K)}$ gemessen, *joules pro Kilogramm pro Kelvin*. Die Relation gilt, wenn $c$ über den betrachteten Temperaturbereich etwa konstant ist.

Da $m>0$ und $c>0$ für die betrachteten Materialien ist das Zeichen $Q$ das Vorzeichen von $\Delta T$.
- Wenn das Objekt erwärmt, d.h. $\Delta T>0$ und $Q>0$, wird die Wärme absorbiert.
- Wenn das Objekt abkühlt, gibt $\Delta T<0$ und die Berechnung eine negative Zahl an. Die **Magnitude** $|Q|$, d.h. der Wert ohne sein Zeichen, ist die Wärme, die freigesetzt wird.

Während einer Änderung des Zustands, wie Eisschmelzen oder Wasser sieden, absorbiert das Objekt Wärme, während seine Temperatur konstant bleibt. Daher gilt das Verhältnis $Q=mc\Delta T$ nicht in dieser Strecke. Diese Fälle werden im Kapitel über Zustandsänderungen mit latenter Hitze untersucht.
:::

:::esempio{titolo="Dieselbe Energiemenge in Kupfer und Wasser"}
Zwei Proben, d. h. zwei Teile Material, haben beide Masse $0{,}50\,\mathrm{kg}$ und nehmen $2100\,\mathrm J$ getrennt auf. Eines davon ist Wasser, mit dem chemischen Symbol $\mathrm{H_2O}$ und $c=4200\,\mathrm{J/(kg\,K)}$. Das andere ist Kupfer, mit Symbol $\mathrm{Cu}$ und $c=400\,\mathrm{J/(kg\,K)}$. Beide bleiben in der gleichen Phase. Die Aufteilung beider Seiten von $Q=mc\Delta T$ durch $mc$ ergibt $\Delta T=\dfrac{Q}{mc}$, so

$$
\Delta T_{\mathrm{H_2O}}=\frac{2100}{0{,}50\cdot4200}\,\mathrm K=\frac{2100}{2100}\,\mathrm K=1{,}0\,\mathrm K,\qquad \Delta T_{\mathrm{Cu}}=\frac{2100}{0{,}50\cdot400}\,\mathrm K=\frac{2100}{200}\,\mathrm K=10{,}5\,\mathrm K.
$$

Mit der gleichen Energie erwärmt sich das Kupfer mehr, weil jeder Kelvin des Aufstiegs $200\,\mathrm J$ für das Kupfer und $2100\,\mathrm J$ für das Wasser benötigt. Im Graphen von $Q$ in Kilojoule ($1\,\mathrm{kJ}=1000\,\mathrm J$) gegen $\Delta T$ ist jedes Material eine Gerade durch den Ursprung, und die Gerade für Wasser ist die steilere.

::grafico{f="2.1*x;0.2*x" legenda="\mathrm{H_2O};\mathrm{Cu}" punti="1,2.1,pieno;10.5,2.1,pieno" xmin=0 xmax=12 ymin=0 ymax=4 nomi="ΔT (K),Q (kJ)" titolo="Die beiden Punkte auf gleicher Höhe entsprechen 2,1 kJ. Ihre Abszissen unterscheiden sich."}
:::

:::esempio{titolo="Dieselbe Probe erwärmen und abkühlen"}
Eine Massenprobe $0{,}30\,\mathrm{kg}$ hat spezifische Wärme $900\,\mathrm{J/(kg\,K)}$ und bleibt in der gleichen Phase. Jeder Kelvin Anstieg erfordert $0{,}30\cdot900=270\,\mathrm J$.
- Wenn es von $10$ auf $40\,{}^\circ\mathrm C$ geht, ist die Änderung $+30\,\mathrm K$ und die Wärmeaufnahme $270\cdot30=+8100\,\mathrm J$.
- Wenn es von $40$ auf $10\,{}^\circ\mathrm C$ zurückgeht, beträgt die Änderung $-30\,\mathrm K$ und die Wärme $270\cdot(-30)=-8100\,\mathrm J$.

Das zweite Ergebnis gilt, wenn die spezifische Wärmekapazität gleich ist und es keine anderen Energieübertragungen gibt.

Die Erwärmung kann auch in zwei Abschnitte aufgeteilt werden, von $10$ bis $25\,{}^\circ\mathrm C$ und von $25$ bis $40\,{}^\circ\mathrm C$. Jede Dehnungsspanne beträgt $15\,\mathrm K$, also jeder Beitrag $270\cdot15=4050\,\mathrm J$. Die Summe $4050+4050$ gibt $8100\,\mathrm J$ zurück, weil in beiden Strecken jeder Kelvin den gleichen $270\,\mathrm J$ benötigt. Die **Slope** einer geraden Linie ist, wie viel die Gerade für jede Einheit der horizontalen Bewegung steigt. Wenn die Messungen zeigen, dass der Wärmeverlauf gegen Temperatur in den beiden Strecken unterschiedliche Abhänge aufweist, wird jede Strecke mit einer eigenen Anzahl Joule pro Kelvin behandelt.
:::

## Wärmekapazität

:::definizione{#capacita titolo="Thermisches Verhalten des gesamten Körpers"}
Die **Wärmekapazität** $C$ eines Objekts ist die Energie, die das gesamte Objekt für jedes Kelvin des Temperaturanstiegs unter den angegebenen Bedingungen absorbiert. Es wird in $\mathrm{J/K}$, *joules pro Kelvin* gemessen. Für ein **homogenes** Objekt, d. h. ein Objekt aus demselben Material an jedem Punkt, der Masse $m$, ist die Wärmekapazität die spezifische Wärmekapazität multipliziert mit der Masse. Die Ersetzung von $C$ durch $mc$ in der Wärmeformel ergibt den zweiten Bericht.

$$
C=mc,\qquad Q=C\Delta T.
$$

Zwei Teile bereits im Gleichgewicht, das heißt bei gleicher Temperatur, zusammen durch $\Delta T$ warm. Die Gesamtenergie beträgt $C_1\Delta T+C_2\Delta T$, und die Faktorierung $\Delta T$ ergibt $(C_1+C_2)\Delta T$. Die Wärmekapazitäten addieren sich nur für Teile, die sich der gleichen Temperaturänderung unterziehen.

In einem Graphen mit $Q$ auf der vertikalen und $\Delta T$ auf der horizontalen Achse wird ein Objekt durch eine Gerade durch den Ursprung dargestellt. Seine Steigung, das heißt, die Erhöhung der $Q$, wenn $\Delta T$ um $1\,\mathrm K$ steigt, ist die Wärmekapazität in $\mathrm{J/K}$. Wenn die Achsen getauscht werden, mit $\Delta T$ senkrecht und $Q$ horizontal, ist die Steigung $\dfrac1C$ und wird in $\mathrm{K/J}$ gemessen.
:::

:::esempio{titolo="Probe und Gefäß getrennt betrachten"}
Eine Masse von $0{,}40\,\mathrm{kg}$ wird mit seinem Behälter erwärmt. Das gemessene Diagramm von $Q$ gegen $\Delta T$ hat Neigung $500\,\mathrm{J/K}$, das ist die Wärmekapazität von Probe und Behälter zusammen. Allein der Behälter hat eine Wärmekapazität $80\,\mathrm{J/K}$. Die Wärmeleistung der Probe beträgt daher $(500-80)\,\mathrm{J/K}=420\,\mathrm{J/K}$. Durch die Teilung der Masse erhalten Sie $c=\dfrac{420}{0{,}40}\,\mathrm{J/(kg\,K)}=1050\,\mathrm{J/(kg\,K)}$. Wenn man der Probe die gesamte Steigung zuschreibt, würde man $\dfrac{500}{0{,}40}\,\mathrm{J/(kg\,K)}=1250\,\mathrm{J/(kg\,K)}$, ein zu großer Wert, erreichen.

::grafico{f="0.5*x;0.42*x;0.08*x" punti="10,5,pieno;10,4.2,pieno;10,0.8,pieno" xmin=0 xmax=12 ymin=0 ymax=7 nomi="ΔT (K),Q (kJ)" legenda="\mathrm{totale};\mathrm{campione};\mathrm{recipiente}" titolo="Bei einem Temperaturanstieg um 10 K nimmt die Probe 4,2 kJ auf und das Gefäß 0,8 kJ."}
:::

:::esempio{#pendenze-calorimetro titolo="Spezifische Wärmekapazität anhand zweier Massen bestimmen"}
Der gleiche Behälter wird in zwei Durchläufen verwendet, um zwei verschiedene Massen desselben Materials zu erhitzen. In jedem Lauf haben die Masse und der Behälter immer die gleiche Temperatur. Die verlorene **Macht**, d.h. die Energie, die jede Sekunde an die Luft geht, ist vernachlässigbar, d.h. so klein, dass sie ignoriert werden kann. Der Graph des Wärmeeintrags gegen den allgemeinen Temperaturanstieg hat als Steigung die Wärmekapazität der Kombination. Dies ist die Summe der Behälterwärmekapazität $C_{\mathrm{rec}}$ und der Probenwärmekapazität $mc$, $C_{\mathrm{tot}}=C_{\mathrm{rec}}+mc$.
- Für $m_1=0{,}20\,\mathrm{kg}$ ist die Steigung $120\,\mathrm{J/K}$.
- Für $m_2=0{,}60\,\mathrm{kg}$ ist die Steigung $280\,\mathrm{J/K}$.

Von der ersten bis zur zweiten Prüfung wird die Masse um $(0{,}60-0{,}20)\,\mathrm{kg}=0{,}40\,\mathrm{kg}$ erhöht und die Steigung um $(280-120)\,\mathrm{J/K}=160\,\mathrm{J/K}$ erhöht. Der Containerbegriff ist in beiden Laufarten gleich, so dass die Subtraktion ihn eliminiert und die Zunahme der Steigung nur auf die hinzugefügte Masse zurückzuführen ist. Dann wird $C_{\mathrm{rec}}$ vom ersten Lauf gefunden, indem die Probewärmekapazität vom Hang abgezogen wird.

$$
\begin{aligned}
c&=\frac{280-120}{0{,}60-0{,}20}\,\mathrm{J/(kg\,K)}=\frac{160}{0{,}40}\,\mathrm{J/(kg\,K)}=400\,\mathrm{J/(kg\,K)}\\[6pt]
C_{\mathrm{rec}}&=(120-0{,}20\cdot 400)\,\mathrm{J/K}=(120-80)\,\mathrm{J/K}=40\,\mathrm{J/K}.
\end{aligned}
$$

Bei der zweiten Prüfung geben Behälter und Probe zusammen $(40+0{,}60\cdot400)\,\mathrm{J/K}=(40+240)\,\mathrm{J/K}=280\,\mathrm{J/K}$, wie im Messumfang. Mit nur einem Lauf kann nur die gesamte Wärmekapazität gefunden werden. Um sie zwischen Behälter und Probe zu teilen, muss eine der beiden Wärmekapazitäten bekannt sein oder eine unabhängige Messung durchgeführt werden.

::grafico{f="120*x;280*x" punti="10,1200,pieno;10,2800,pieno" xmin=0 xmax=12 ymin=0 ymax=3500 nomi="ΔT (K),Q (J)" legenda="0{,}20\,\mathrm{kg};0{,}60\,\mathrm{kg}" titolo="Beide Steigungen beziehen sich auf Probe und Gefäß zusammen. Ihre Differenz ergibt den Beitrag der zusätzlichen 0,40 kg."}
:::

## Thermisches Gleichgewicht

::::teorema{#equilibrio titolo="Energiebilanz eines isolierten Systems"}
Zwei Objekte bei unterschiedlichen Temperaturen, die in Kontaktaustauschwärme platziert werden, bis sie eine gemeinsame Temperatur von $T_f$ erreichen, die **Equilibriumtemperatur** genannt wird. Objekt 1 hat Wärmekapazität $C_1>0$ und Ausgangstemperatur $T_{1,i}$. Objekt 2 hat Wärmekapazität $C_2>0$ und Ausgangstemperatur $T_{2,i}$; in den Subskripten steht $i$ für *initial*. Es gibt drei Voraussetzungen:
- das System isoliert ist, d. h. es tauscht keine Energie mit der Außenseite aus;
- die Objekte in derselben Phase verbleiben;
- die einzigen Übertragungen zwischen den Objekten sind Wärmeübertragungen.

Dann gibt das Gleichgewicht

$$
T_f=\frac{C_1T_{1,i}+C_2T_{2,i}}{C_1+C_2}.
$$

Das ist ein **gewichteter Mittelwert**, d.h. ein Mittelwert, bei dem jeder Wert im Verhältnis zu seinem Gewicht zählt, wobei hier die Wärmekapazität des Objekts ist. $T_f$ liegt daher zwischen den beiden Anfangstemperaturen und ist näher an die des Objekts mit der größeren Wärmekapazität. Sind die Wärmekapazitäten gleich, ergibt sich das arithmetische Mittel $\dfrac{T_{1,i}+T_{2,i}}{2}$. Wenn die Objekte aus derselben Substanz bestehen, ersetzt man $C=mc$ und die spezifische Wärmekapazität löscht, so sind die Gewichte die Massen. Mit drei oder mehr Objekten wird dem Zähler und dem Nenner ein Term pro Objekt hinzugefügt.

:::dimostrazione
Das System ist isoliert, so dass sich die gesamte Energie nicht ändert und die von einem Objekt freigesetzte Wärme vom anderen absorbiert wird. In Symbolen, $Q_1+Q_2=0$. $Q_1=C_1(T_f-T_{1,i})$ und $Q_2=C_2(T_f-T_{2,i})$

$$
C_1(T_f-T_{1,i})+C_2(T_f-T_{2,i})=0.
$$

Durch die Vertriebsimmobilie $C_1(T_f-T_{1,i})=C_1T_f-C_1T_{1,i}$ und die gleiche hält für die zweite Amtszeit. Die Terme ohne $T_f$ werden dann auf die rechte Seite verschoben und ändern ihr Zeichen:

$$
C_1T_f+C_2T_f=C_1T_{1,i}+C_2T_{2,i}.
$$

$T_f$ auf der linken Seite zu komprimieren gibt $(C_1+C_2)T_f$ und man teilt durch $C_1+C_2$, was positiv ist und daher nicht Null. Die Gewichte $\dfrac{C_1}{C_1+C_2}$ und $\dfrac{C_2}{C_1+C_2}$ sind positiv und ihre Summe beträgt $\dfrac{C_1+C_2}{C_1+C_2}=1$. $T_f$ liegt daher zwischen den beiden Anfangstemperaturen.
:::
::::

:::esempio{titolo="Die beiden Wärmemengen ablesen"}
Es werden $0{,}25\,\mathrm{kg}$ Wasser bei $60\,{}^\circ\mathrm C$ und $0{,}75\,\mathrm{kg}$ Wasser bei $20\,{}^\circ\mathrm C$ gemischt, wobei der Behälter und der Handel mit der Umwelt vernachlässigt werden. Die Substanz ist die gleiche, also sind die Gewichte die Massen:

$$
T_f=\frac{0{,}25\cdot60+0{,}75\cdot20}{0{,}25+0{,}75}\,{}^\circ\mathrm C=\frac{15+15}{1{,}00}\,{}^\circ\mathrm C=30\,{}^\circ\mathrm C.
$$

Die spezifische Wärmekapazität ist üblich, so dass die beiden Wärmewerte auch ohne es zu wissen verglichen werden können, indem sie jeweils durch $c$ dividieren. Sie geben $\dfrac{Q_1}{c}=0{,}25\cdot(30-60)\,\mathrm{kg\,K}=-7{,}5\,\mathrm{kg\,K}$ und $\dfrac{Q_2}{c}=0{,}75\cdot(30-20)\,\mathrm{kg\,K}=+7{,}5\,\mathrm{kg\,K}$. Die beiden Ergebnisse haben die gleiche Größe und entgegengesetzte Vorzeichen, so dass das heiße Wasser genau die Energie freigibt, die das kalte Wasser absorbiert.

Im Diagramm für eine Endtemperatur $T$ alle, Kurven $0{,}25\,(60-T)$ und $0{,}75\,(T-20)$ treffen sich am Punkt $E$, a $30\,{}^\circ\mathrm C$.

::grafico{curve="t,0.25*(60-t),20,60;t,0.75*(t-20),20,60" punti="30,7.5,pieno,E" xmin=20 xmax=68 ymin=0 ymax=32 nomi="T finale (°C),|Q|/c (kg K)" legenda="\mathrm{ceduto};\mathrm{assorbito}" titolo="Der Schnittpunkt zeigt die Temperatur, bei der beide Wärmemengen betragsgleich sind."}
:::

:::teorema{#bilancio-aperto titolo="Wann gilt der Mittelwert der Temperaturen?"}
Die Gleichgewichtstemperatur ist das gewichtete Mittel der Anfangstemperaturen, wenn drei Bedingungen zusammenhalten:
- Wärme wird nur innerhalb des Systems ausgetauscht;
- alle Teile in derselben Phase verbleiben;
- jeder Teil erreicht die gleiche Endtemperatur.

Wenn Energie stattdessen von außen an das System gelangt und die anderen Beiträge zur Bilanz vernachlässigbar sind, entspricht die Summe der Wärmewerte der Teile der von außen empfangenen **net** Energie $E_{\mathrm{est}}$, d.h. der Energie, die einging, minus der Energie, die übrig blieb. Mit zwei Teilen schreibt man

$$
C_1(T_f-T_{1,i})+C_2(T_f-T_{2,i})=E_{\mathrm{est}}.
$$

Die Lösung für $T_f$ mit den gleichen Schritten wie im isolierten Gehäuse ergibt den gewichteten Mittelwert plus den Begriff $\dfrac{E_{\mathrm{est}}}{C_1+C_2}$:

$$
T_f=\frac{C_1T_{1,i}+C_2T_{2,i}}{C_1+C_2}+\frac{E_{\mathrm{est}}}{C_1+C_2}.
$$

Mit mehreren Teilen ist der Nenner die Summe aller Kapazitäten, die $\sum_j C_j$; der griechische Buchstabe $\Sigma$ (*sigma* Großbuchstaben) gibt einen Betrag an. Die Wärmekapazitäten sind positiv und werden über die angegebenen Intervalle als konstant angesehen. Wenn ein Heizer etwas Energie liefert und ein Teil davon in die Umgebung geht, ist $E_{\mathrm{est}}$ der Unterschied zwischen den beiden. Zum Beispiel, Teile mit der Gesamtwärmekapazität $400\,\mathrm{J/K}$, die um $10\,\mathrm K$ warm erhalten $400\cdot10=4000\,\mathrm J$. Wenn der Heizer $5000\,\mathrm J$ geliefert hat, ging der andere $5000-4000=1000\,\mathrm J$ in die Umgebung.

Es werden zwei Wärmekapazitäten berücksichtigt, $160\,\mathrm{J/K}$ und $640\,\mathrm{J/K}$, bei $70$ und $20\,{}^\circ\mathrm C$. Der gewichtete Mittelwert ist $\dfrac{160\cdot70+640\cdot20}{800}\,{}^\circ\mathrm C=\dfrac{24000}{800}\,{}^\circ\mathrm C=30\,{}^\circ\mathrm C$. Wird $4000\,\mathrm J$ während des Prozesses von außen geliefert, beträgt die zusätzliche Laufzeit $\dfrac{4000}{800}\,\mathrm K=5\,\mathrm K$ und $T_f=35\,{}^\circ\mathrm C$. Das anfängliche Hot Object Exchange $160\cdot(35-70)\,\mathrm J=-5600\,\mathrm J$, das heißt, es gibt $5600\,\mathrm J$ heraus. Das anfangs kühle Objekt absorbiert $640\cdot(35-20)\,\mathrm J=9600\,\mathrm J$. Die Summe der beiden Beiträge beträgt $-5600+9600=+4000\,\mathrm J$, entspricht also der von außen gelieferten Energie.

Die Tabelle vergleicht drei Versuche mit den gleichen Wärmekapazitäten und den gleichen Anfangstemperaturen. Eine Nettoenergie von $-4\,\mathrm{kJ}$ bedeutet, dass $4\,\mathrm{kJ}$ das System verlässt. In diesem Fall fällt die Endtemperatur um fünf Kelvin, von $30$ bis $25\,{}^\circ\mathrm C$, und der heiße Körper gibt mehr Energie.

| Nettoenergie | Endtemperatur | Wärmespender |
| --- | --- | --- |
| $-4\,\mathrm{kJ}$ | $25\,{}^\circ\mathrm C$ | $-7{,}2\,\mathrm{kJ}$ |
| $0\,\mathrm{kJ}$ | $30\,{}^\circ\mathrm C$ | $-6{,}4\,\mathrm{kJ}$ |
| $+4\,\mathrm{kJ}$ | $35\,{}^\circ\mathrm C$ | $-5{,}6\,\mathrm{kJ}$ |

In der Grafik ist jede Prüfung ein Punkt, und die drei Punkte liegen auf einer geraden Linie. Die Gerade kreuzt die horizontale Achse bei $30\,{}^\circ\mathrm C$, die Gleichgewichtstemperatur ohne Austausch mit der Außenseite.

::grafico{linee="20,-8 45,12" punti="25,-4,pieno;30,0,pieno;35,4,pieno" xmin=19 xmax=46 ymin=-9 ymax=13 nomi="T finale (°C),Energia netta (kJ)" titolo="Der Schnittpunkt mit der waagerechten Achse ergibt die Gleichgewichtstemperatur des isolierten Systems von 30 °C. Für 35 °C sind von außen netto 4 kJ nötig."}
:::

## Kalorimeter und Heizleistung

:::osservazione{#riscaldamento titolo="Energie aufnehmende Körper einbeziehen"}
**Calorimeter** ist ein isolierter Behälter, in dem die Körper zur Messung der Wärme, die sie austauschen, in Berührung kommen. Die Wände des Kalorimeters sind auch warm oder kühl. Ist seine Wärmekapazität $C_{\mathrm{cal}}$ nicht unerheblich, so enthält die Waage den Begriff $C_{\mathrm{cal}}(T_f-T_{\mathrm{cal},i})$, wobei $T_{\mathrm{cal},i}$ die Anfangstemperatur des Kalorimeters ist.
- War der Kalorimeter im Gleichgewicht mit der darin enthaltenen kalten Flüssigkeit, so hat sein Begriff das gleiche Temperaturintervall wie die kalte Flüssigkeit. Daher können die beiden Wärmekapazitäten hinzugefügt werden. Mit $0{,}20\,\mathrm{kg}$ Wasser, $0{,}20\cdot4200=840\,\mathrm{J/K}$ Kapazität, in einem $160\,\mathrm{J/K}$ Kalorimeter, hat der kalte Teil Kapazität $(840+160)\,\mathrm{J/K}=1000\,\mathrm{J/K}$.
- Wenn der Kalorimeter bei einer anderen Temperatur beginnt, wird ein dritter Begriff geschrieben.

Die Wärmekapazität eines Kalorimeters wird auch als **äquivalente Wassermasse**, d. h. die Wassermasse mit derselben Wärmekapazität, ausgedrückt. Es folgt aus $m_{\mathrm{eq}}=\dfrac{C_{\mathrm{cal}}}{c_{\mathrm{acqua}}}$. Für $C_{\mathrm{cal}}=420\,\mathrm{J/K}$ und $c_{\mathrm{acqua}}=4200\,\mathrm{J/(kg\,K)}$ erhalten wir $m_{\mathrm{eq}}=0{,}10\,\mathrm{kg}$.
:::

:::definizione{#potenza-utile titolo="Von der Leistung zur Zeit"}
**Power** ist die übertragene Energie jeder Sekunde. Es wird in Watt ($\mathrm W$) und $1\,\mathrm W=1\,\mathrm{J/s}$ gemessen, also ein Joule pro Sekunde. Eine elektrische Heizung bezieht eine konstante Leistung $P$ aus dem Netz, auf dem Gerät geschrieben und genannt **rated power**. Nur ein Teil dieser Energie erreicht das erwärmte Objekt, während der Rest in die Umgebung geht. Der **Effizienz**$\eta$ (griechischer Buchstabe*eta*) ist das Verhältnis der Energie, die das Objekt zur gezogenen Energie erreicht. Es ist eine Zahl zwischen $0$ und $1$, oft in Prozent geschrieben: $\eta=0{,}80$ entspricht $80\%$. Die **nützliche Macht**, das heißt die Leistung, die das Objekt erreicht, ist daher $\eta P$.

Mit konstanter Nutzleistung erhält das Objekt in einer Zeit $t$ $Q=\eta Pt$. Die Trennung beider Seiten durch $\eta P$ gibt die Zeit, die benötigt wird, um $Q$ zu übertragen:

$$
t=\frac{Q}{\eta P}.
$$

Ein $600\,\mathrm W$ Heizgerät mit $0{,}75$ Leistung überträgt $0{,}75\cdot600=450\,\mathrm J$ jede Sekunde auf den Körper. Für das zu absorbierende Objekt dauert $18\,\mathrm{kJ}=18000\,\mathrm J$ $\dfrac{18000}{450}\,\mathrm s=40\,\mathrm s$. Gleichzeitig zieht der Heizer $600\cdot40=24000\,\mathrm J=24\,\mathrm{kJ}$ aus dem Netz. Wenn sich der Wirkungsgrad während der Erwärmung ändert, würde die Relation mit einem Wirkungsgrad verwendet werden, der für jedes Intervall geeignet ist.

::grafico{f="0.6*x;0.45*x" punti="40,24,pieno;40,18,pieno" xmin=0 xmax=50 ymin=0 ymax=31 nomi="t (s),E (kJ)" legenda="\mathrm{ingresso};\mathrm{utile}" titolo="In 40 s werden 24 kJ zugeführt, davon gelangen 18 kJ zum Körper."}
:::

:::esempio{#potenze-a-tratti titolo="Nutzleistung in zwei Zeitintervallen"}
Ein Heizgerät arbeitet für $40\,\mathrm s$ bis $200\,\mathrm W$ mit Leistung $0{,}70$ und dann für $20\,\mathrm s$ bis $350\,\mathrm W$ mit Leistung $0{,}80$. Innerhalb jedes Intervalls ist die Nutzleistung konstant. Die Nutzenergie jeder Strecke ist ihre Nutzkraft multipliziert mit ihrer Dauer.

$$
\begin{aligned}
E_1&=0{,}70\cdot200\cdot40\,\mathrm J=140\cdot40\,\mathrm J=5600\,\mathrm J\\[6pt]
E_2&=0{,}80\cdot350\cdot20\,\mathrm J=280\cdot20\,\mathrm J=5600\,\mathrm J.
\end{aligned}
$$

Die beiden Dehnungen geben dem Objekt den gleichen Beitrag, denn in der zweiten Phase ist die Nutzleistung doppelt ($280$ gegen $140\,\mathrm W$) und die Dauer halb ($20$ gegen $40\,\mathrm s$). Das Objekt erhält insgesamt $11200\,\mathrm J$. Wenn seine Wärmekapazität $560\,\mathrm{J/K}$ beträgt und bereits alles beinhaltet, was sich erwärmt, steigt die Temperatur um $\dfrac{11200}{560}\,\mathrm K=20\,\mathrm K$.

Die Eingangsenergie wird wie die Nutzenergie berechnet, dehnungsweise: $200\cdot40+350\cdot20=8000+7000=15000\,\mathrm J$. Die Gesamtrendite beträgt also $\dfrac{11200}{15000}\simeq0{,}747$, wobei das Symbol $\simeq$ *ungefähr gleich* steht. Dieser Wert ist der Durchschnitt der beiden Wirkungsgrade, die mit der Eingangsenergie jedes Abschnitts gewogen wurden: $\dfrac{0{,}70\cdot8000+0{,}80\cdot7000}{15000}=\dfrac{11200}{15000}$.

Im Diagramm der Nutzleistung gegen die Zeit ist jeder Dehnung ein Rechteck, und sein Bereich, die Grundzeiten Höhe, ist die nützliche Energie dieser Dehnung.

::grafico{linee="0,140 40,140;40,280 60,280" segmenti="40,140,40,280" poligoni="0,0 40,0 40,140 0,140;40,0 60,0 60,280 40,280" xmin=0 xmax=65 ymin=0 ymax=320 nomi="t (s),P utile (W)" titolo="Die Rechtecke mit den Grundseiten 40 s und 20 s sind flächengleich. Jede Fläche steht für 5,6 kJ an den Körper übertragene Energie."}
:::

:::osservazione{#limite-riscaldamento titolo="Grenztemperatur bei Wärmeverlusten"}
Ein Objekt kann elektrische Energie empfangen, während seine Temperatur konstant bleibt. Dies geschieht, wenn die Leistung, die sie empfängt, der Leistung entspricht, die sie der Umgebung gibt, die als verlorene Macht bezeichnet wird. Eine Probe erhält $240\,\mathrm W$ und die umgebende Luft liegt bei $20\,{}^\circ\mathrm C$. Die Probe gibt $8\,\mathrm W$ an die Luft für jedes Kelvin der Differenz zwischen seiner Temperatur $T$ und der der Luft, so dass die verlorene Leistung $8\,(T-20)\,\mathrm W$ ist.
- A $40\,{}^\circ\mathrm C$ verliert die Probe $8\cdot20=160\,\mathrm W$, weniger als $240\,\mathrm W$ erhalten. So steigt seine Energie und die Temperatur steigt.
- A $50\,{}^\circ\mathrm C$ verliert $8\cdot30=240\,\mathrm W$. Die Nettoleistung ist Null und die Temperatur bleibt konstant.
- Bei einer etwas höheren Temperatur würden die Verluste die Eingangsleistung übersteigen. Daher würde die Temperatur wieder sinken.

Der Wert $50\,{}^\circ\mathrm C$ stammt von $8\,(T-20)=240$, das heißt $T-20=30$. Es ist die Temperatur des Gerätes **-System**, die Temperatur, bei der sich der Körper stabilisiert, und es hilft zu wissen, ob eine gewünschte Temperatur erreicht werden kann. Im Diagramm treffen die beiden Geraden auf Punkt $E$, bei $50\,{}^\circ\mathrm C$.

::grafico{f="240;8*(x-20)" punti="50,240,pieno,E" xmin=20 xmax=61 ymin=0 ymax=330 nomi="T (°C),P (W)" legenda="P_{in};P_{disp}" titolo="Bei 50 °C erreicht die Verlustleistung die Eingangsleistung. Links vom Schnittpunkt erwärmt sich der Körper."}
:::

## Wärmeleitung, Konvektion und Wärmestrahlung

:::definizione{#trasmissione titolo="Drei Arten der Energieübertragung"}
- In **leitung** durchläuft Energie ein stationäres Material, weil seine heißeren Teile es in die benachbarten kälteren Teile übertragen. So erwärmt sich der Griff eines Löffels in heißer Suppe.
- In **convection** bewegt sich eine Flüssigkeit, d.h. eine Flüssigkeit oder ein Gas, und trägt Materie und Energie mit sich. So steigt das Wasser am Boden einer Pfanne auf und das kältere Wasser sinkt.
- In **Strahlung** wird Energie von elektromagnetischen Wellen, wie Licht, die auch durch ein Vakuum. So erreicht die Energie der Sonne die Erde.

Die drei Wege können zusammen agieren. Eine Wand leitet beispielsweise Energie durch ihr Inneres, während die Luft in der Nähe ihrer Flächen Energie durch Konvektion tauscht.
:::

:::teorema{#parete titolo="Wärmestrom durch eine ebene Wand"}
Betrachten Sie eine flache homogene Wand mit einer Dicke von $d$ und Fläche $A$. Die **thermale Leitfähigkeit** $k$ ist eine Eigenschaft des Materials und wird in $\mathrm{W/(m\,K)}$ gemessen. Es zeigt an, wie viele Watt einen Quadratmeter einer Schicht von einem Meter dick durchgehen, wenn sich seine Flächen durch einen Kelvin unterscheiden. Die Voraussetzungen sind wie folgt:
- $k$ ist ungefähr konstant;
- jede Seite hat an allen ihren Punkten die gleiche Temperatur, und die beiden Temperaturen werden fixiert;
- die Wand ist im Zustand **stabil**, d.h. die Temperaturen in ihr ändern sich nicht mehr mit der Zeit;
- Die Verluste an den Rändern sind vernachlässigbar.

Dann ist die Größe der leitbaren Macht, d.h. der Energie, die jede Sekunde die Wand durchquert,

$$
P=\frac{kA(T_{\mathrm{calda}}-T_{\mathrm{fredda}})}{d}.
$$

In der Wand fällt die Temperatur auf eine Gerade vom heißen Gesicht ins kalte Gesicht. Der Temperatursprung geteilt durch die Dicke, $\dfrac{T_{\mathrm{calda}}-T_{\mathrm{fredda}}}{d}$, ist das Temperaturmodul **Gradient**, d.h. die Steigung der Geraden, und wird in $\mathrm{K/m}$ gemessen. Die Leistung ist proportional zur Fläche und zum Temperatursprung und ist **gegen verhältnismässig ** zur Dicke, d.h. eine doppelte Dicke gibt halbierte Leistung. Tatsächlich, für die gleiche Temperaturdifferenz, verdoppelt die Dicke Hälften der Steigung.

Für $k=0{,}04\,\mathrm{W/(m\,K)}$, $A=5\,\mathrm{m^2}$, $d=0{,}10\,\mathrm m$ und einen Sprung von $20\,\mathrm K$ erhalten Sie

$$
P=\frac{0{,}04\cdot5\cdot20}{0{,}10}\,\mathrm W=\frac{4}{0{,}10}\,\mathrm W=40\,\mathrm W.
$$

Die Aufteilung durch die Fläche gibt die Leistung Kreuzung jeder Quadratmeter, $\dfrac{40}{5}=8\,\mathrm{W/m^2}$.

::grafico{linee="0,25 10,5" punti="0,25,pieno;10,5,pieno" xmin=0 xmax=11 ymin=0 ymax=30 nomi="x (cm),T (°C)" titolo="Lineares Temperaturprofil zwischen 25 °C und 5 °C in einer 10 cm dicken Wand."}
:::

:::osservazione{#resistenza-termica titolo="Schichten in Reihe"}
Die Wandformel kann $P=\dfrac{T_{\mathrm{calda}}-T_{\mathrm{fredda}}}{R}$ mit $R=\dfrac{d}{kA}$ geschrieben werden. Die Zahl $R$ ist der **thermale Widerstand** der Schicht; er wird in $\mathrm{K/W}$ gemessen und zeigt an, wie viele Kelvin-Ausweichungen benötigt werden, um einen Wattpass zu machen. Daraus ergibt sich ein Temperaturabfall über eine Schicht von $\Delta T=PR$.

Zwei Schichten mit derselben Fläche sind **in Reihe**, wenn Wärme durch sie eine nach der anderen geht. Im steady-state kreuzt die gleiche Leistung $P$ jede Schicht, weil keine Schicht Energie speichert. Der Gesamttropfen ist die Summe der Tropfen über die beiden Schichten, $PR_1+PR_2=P(R_1+R_2)$, so dass die Widerstände addieren. Mit $R_1=0{,}25\,\mathrm{K/W}$ und $R_2=0{,}75\,\mathrm{K/W}$ und einen Gesamtsprung von $20\,\mathrm K$ es gilt $P=\dfrac{20}{0{,}25+0{,}75}\,\mathrm W=20\,\mathrm W$. Die Sprünge in den beiden Schichten sind $20\cdot0{,}25=5\,\mathrm K$ und $20\cdot0{,}75=15\,\mathrm K$.

Im Graphen sind die Schichten $4$ und $5\,\mathrm{cm}$ dick. Die Temperatur sinkt von $25$ auf $20\,{}^\circ\mathrm C$ in der ersten Schicht und von $20$ auf $5\,{}^\circ\mathrm C$ in der zweiten. Punkt $I$ ist die **Schnittstelle**, also die Kontaktfläche zwischen den beiden Schichten.

::grafico{linee="0,25 4,20 9,5" punti="4,20,pieno,I" xmin=0 xmax=10 ymin=0 ymax=30 nomi="x (cm),T (°C)" titolo="Bei Schichtdicken von 4 und 5 cm liegt die Grenzfläche I bei 20 °C."}
:::

:::osservazione{#vie-termiche-parallele titolo="Zwei mögliche Wege für die Wärme"}
Eine Wand aus zwei seitlichen Abschnitten bietet Wärme zwei Wege, genannt **parallel**, weil Wärme durch einen Abschnitt oder durch den anderen geht. Angenommen, die Flächen beider Abschnitte sind bei den gleichen beiden Temperaturen und die laterale Leitung zwischen den Abschnitten ist vernachlässigbar. Dann ist der Temperaturunterschied $\Delta T$ für beide Wege gleich.
- Mit den Widerständen $R_1$ und $R_2$ sind die Kräfte $\dfrac{\Delta T}{R_1}$ und $\dfrac{\Delta T}{R_2}$.
- Der Gesamtwärmeverlust ist die Summe der beiden Kräfte.
- Der äquivalente Widerstand, d.h. der Widerstand einer einzelnen Wand, der die gleiche Kraft durchlässt, ist der Gegenwert von $\dfrac{1}{R_1}+\dfrac{1}{R_2}$.

Ein Abschnitt, der viel mehr als der Rest der Wand leitet, wird als **thermale Brücke** bezeichnet.

Mit $\Delta T=18\,\mathrm K$, $R_1=0{,}60\,\mathrm{K/W}$ und $R_2=1{,}80\,\mathrm{K/W}$ überträgt die erste Straße $\dfrac{18}{0{,}60}=30\,\mathrm W$ und die zweite $\dfrac{18}{1{,}80}=10\,\mathrm W$. Die Gesamtfestigkeit beträgt $40\,\mathrm W$, also ist die entsprechende Festigkeit $\dfrac{18}{40}\,\mathrm{K/W}=0{,}45\,\mathrm{K/W}$. Es ist kleiner als jeder Widerstand, weil für die gleiche Temperaturdifferenz Wärme hat zwei Wege zur Verfügung. Zum Vergleich: in Schichten in Reihe ist die Leistung üblich und die Temperatur fällt addieren, während parallel die Temperaturdifferenz ist üblich und die Kräfte addieren.
:::

:::esempio{#temperatura-interfaccia titolo="Schichten der Wand vertauschen"}
Zwei Schichten sind in Kontakt und der Bereich, durch den Wärmeströme die gleichen für beide. Die Außenflächen sind bei $24\,{}^\circ\mathrm C$ und bei $-6\,{}^\circ\mathrm C$, also ist der Gesamtunterschied $24-(-6)=30\,\mathrm K$. Die erste Schicht hat $0{,}20\,\mathrm{K/W}$ Widerstand, die zweite $1{,}30\,\mathrm{K/W}$. Bei Drehzahl und ohne Seitenverluste durchquert die gleiche Energie jede Sekunde beide Schichten, so dass die Widerstände addieren und der Gesamtwiderstand $0{,}20+1{,}30=1{,}50\,\mathrm{K/W}$ beträgt. Leistung ist $\dfrac{30}{1{,}50}\,\mathrm W=20\,\mathrm W$. Vom warmen Gesicht bis zum Kontakt fallen die Temperaturen um $20\cdot0{,}20=4\,\mathrm K$, also ist die Schnittstelle auf $24-4=20\,{}^\circ\mathrm C$.

Die Reihenfolge der Schichten ist nun umgekehrt. Der Gesamtwiderstand und die Temperaturen der Außenflächen ändern sich nicht, so dass die Leistung $20\,\mathrm W$ bleibt. Die erste Schicht ist jetzt die von $1{,}30\,\mathrm{K/W}$, so dass der Sprung in sie wird $20\cdot1{,}30=26\,\mathrm K$ und die Schnittstelle wird zu $24-26=-2\,{}^\circ\mathrm C$. Eine Messung der Grenzflächentemperatur unterscheidet daher zwei Wände, die dieselbe Leistung nach außen übertragen. Die Berechnung hält bei festen Strebtemperaturen und sobald der Steady State erreicht ist. Während die Wand selbst abkühlt, können die beiden Schichten Energie in unterschiedlichen Geschwindigkeiten speichern oder freisetzen.

Die Schichten sind dick $4\,\mathrm{cm}$ (Widerstand $0{,}20\,\mathrm{K/W}$) und $7\,\mathrm{cm}$ (Widerstand $1{,}30\,\mathrm{K/W}$), so dass die Schnittstelle umgekehrt von $4$ auf $7\,\mathrm{cm}$. Im Graphen beginnen und enden die beiden Geraden bei den gleichen Temperaturen, während sich die Position und die Temperatur der Schnittstelle ändern.

::grafico{linee="0,24 4,20 11,-6" segmenti="0,24,7,-2;7,-2,11,-6" punti="4,20,pieno,A;7,-2,pieno,B" xmin=0 xmax=12 ymin=-11 ymax=28 nomi="x (cm),T (°C)" titolo="Die durchgezogene Linie trifft die Grenzfläche bei A mit 20 °C. Bei umgekehrter Reihenfolge trifft die gestrichelte Linie sie bei B mit −2 °C."}
:::
