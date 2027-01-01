---
titolo: "Impuls und Stöße"
sommario: "Impuls, Massenmittelpunkt und Erhaltungssätze bei elastischen und unelastischen Stößen."
---

## Impuls

:::definizione{#quantita-moto titolo="Impulsvektor"}
Ein **Inertialsystem** ist ein Bezugssystem, in dem das erste Newtonsche Gesetz gilt. Ein kräftefreier Körper bleibt in Ruhe oder bewegt sich geradlinig mit konstanter Geschwindigkeit. Ein am Laborboden befestigtes Bezugssystem ist in sehr guter Näherung ein Inertialsystem.

In einem Inertialsystem hat ein Körper von Masse $m$ und Geschwindigkeit $\vec v$ **Impuls**
$$
\vec p=m\vec v.
$$
Impuls ist ein Vektor, das heißt eine Größe mit einer Größe (ein positiver Wert), einer Richtung und einem Sinn. Die Masse ist positiv, $\vec p$ hat also dieselbe Richtung und denselben Sinn wie $\vec v$, und ihre Größe ist $p=mv$. Die Einheit ist der Kilogrammmeter pro Sekunde, $\mathrm{kg\cdot m/s}$.

In einer Dimension, d.h. für die Bewegung entlang einer geraden Linie, wird eine Achse mit einer positiven Richtung gewählt. Die **Komponente** $v_x$ der Geschwindigkeit entspricht $+v$, wenn sich der Körper in die positive Richtung bewegt und $-v$, wenn er sich in die entgegengesetzte Richtung bewegt. Die Impulskomponente ist $p_x=mv_x$ und hat dasselbe Vorzeichen wie $v_x$. Mit der gleichen Achse für jeden Körper, Komponenten der gegenüberliegenden Zeichen subtrahieren von einander, wenn die Summe berechnet wird.

Der Impuls eines Systems, das heißt, einer Gruppe von Körpern, ist die Vektorsumme des Momenta der einzelnen Körper:
$$
\vec P=\sum_jm_j\vec v_j=m_1\vec v_1+m_2\vec v_2+\dots
$$
Das Symbol $\sum$ (Kapitalsigma) bezeichnet eine Summe, und der Index $j$ nummeriert die Körper. Zwei Körper können $\vec P=0$ haben, während beide sich bewegen, wenn ihr Momenta die gleiche Größe und entgegengesetzte Richtungen hat. In diesem Fall sind die kinetischen Energien $K=\dfrac12mv^2$ beide positiv, weil sie das Quadrat der Geschwindigkeit enthalten und ihre Summe positiv bleibt. Die beiden Größen enthalten daher unterschiedliche Informationen. Impuls ist ein Vektor und zeichnet die Richtung der Bewegung auf. Kinetische Energie ist ein **Skalar**, das heißt eine Zahl ohne Richtung, und es ist eine Summe von Termen, die nie negativ sind.

Impuls hängt vom Bezugssystem ab, weil die Geschwindigkeit eines Körpers davon abhängt, wer ihn misst. Bewegt sich ein Beobachter mit Geschwindigkeit $\vec u$ relativ zum Boden, so beträgt die von diesem Beobachter gemessene Körpergeschwindigkeit $\vec v\,'=\vec v-\vec u$. Ein Radfahrer mit $10\,\mathrm{m/s}$, der von einem Beobachter gesehen wird, der sich bei $4\,\mathrm{m/s}$ auf dieselbe Weise bewegt, hat beispielsweise Geschwindigkeit $6\,\mathrm{m/s}$. Um die Daten aller Körper zu vergleichen, wird daher ein einziger Bezugssystem verwendet, in der Regel der Laborboden.

Ein System ist **geschlossen**, wenn kein Körper es betritt oder verlässt, so bleibt seine Gesamtmasse $M$ konstant. Zwei Inertialbeobachter weisen $\vec P$ unterschiedliche Werte zu, da sich jede Geschwindigkeit um $\vec u$ und damit $\vec P\,'=\vec P-M\vec u$ ändert. Für ein geschlossenes System ist der Begriff $M\vec u$ in jedem Augenblick gleich, so dass beide Beobachter die gleiche Änderung in $\vec P$ zwischen zwei Augenblicken messen.
:::

:::esempio{titolo="Kugeln auf zueinander senkrechten Achsen"}
Eine Kugel von $2\,\mathrm{kg}$ fährt nach Osten zu $3\,\mathrm{m/s}$ und eine von $1\,\mathrm{kg}$ fährt nach Norden zu $8\,\mathrm{m/s}$. Die $x$ Achse wird nach Osten positiv und die $y$ Achse positiv nach Norden genommen.
- Die erste Kugel hat $\vec p_1=(2\cdot3,\;0)\,\mathrm{kg\cdot m/s}=(6,0)\,\mathrm{kg\cdot m/s}$.
- Die zweite Kugel hat $\vec p_2=(0,\;1\cdot8)\,\mathrm{kg\cdot m/s}=(0,8)\,\mathrm{kg\cdot m/s}$.

Die Summe wird durch Hinzufügen von Bauteilen nach Komponenten, also $\vec P=(6,8)\,\mathrm{kg\cdot m/s}$. Die Achsen sind senkrecht, so dass durch Pythagoras' Theorem die Größe des Gesamtes ist $\sqrt{6^2+8^2}\,\mathrm{kg\cdot m/s}=\sqrt{100}\,\mathrm{kg\cdot m/s}=10\,\mathrm{kg\cdot m/s}$. Die Summe der Magnituden, $14\,\mathrm{kg\cdot m/s}$, wäre die Größe des Gesamtes nur für zwei parallele Vektoren, die auf dieselbe Weise zeigen.

::grafico{uguale=1 vettori="0,0,6,0,p_1;6,0,6,8,p_2;0,0,6,8,P" xmin=-2 xmax=9 ymin=-2 ymax=10 nomi="pₓ (kg·m/s),pᵧ (kg·m/s)" titolo="Der Nordvektor wird an die Spitze des Ostvektors gesetzt"}
:::

:::esempio{titolo="Kraftstoß bei reiner Richtungsänderung"}
Eine Murmel von $0{,}50\,\mathrm{kg}$ fährt in eine Kurve mit einer Geschwindigkeit von $6\,\mathrm{m/s}$ Richtung Osten und kommt mit derselben Geschwindigkeit nach Norden. Die **Schnelligkeit** Das ist das Geschwindigkeitsbetrag. Nehmen positive Ost-und Nord-, die Menge an Bewegung hat den Betrag $0{,}50\cdot6\,\mathrm{kg\cdot m/s}=3\,\mathrm{kg\cdot m/s}$ zu Beginn und am Ende, und Sie haben
$$
\vec p_i=(3,0)\,\mathrm{kg\cdot m/s},\qquad
\vec p_f=(0,3)\,\mathrm{kg\cdot m/s}.
$$
Die Änderung wird berechnet, indem die Komponente nach Komponenten subtrahiert wird:
$$
\Delta\vec p=\vec p_f-\vec p_i=(0-3,\;3-0)\,\mathrm{kg\cdot m/s}=(-3,3)\,\mathrm{kg\cdot m/s}.
$$
Die $x$ Komponente ist negativ und die $y$ Komponente positiv, so dass die Veränderungspunkte Nord-West. Seine Größe ist $\sqrt{3^2+3^2}\,\mathrm{kg\cdot m/s}$. Die kinetische Energie ist $\dfrac12\cdot0{,}50\cdot6^2\,\mathrm J=9\,\mathrm J$ zu Beginn und am Ende wert. Die Differenz der Größen ist Null, während $\Delta\vec p$ die Stärke $3\sqrt 2\,\mathrm{kg\cdot m/s}$ hat. Die Veränderung des Impulses wird daher durch Subtraktion der Komponenten der Vektoren und nicht durch die Größen gefunden.

In der Abbildung geht der Pfeil $J$ von der Spitze von $\vec p_i$ bis zur Spitze von $\vec p_f$ und stellt die Änderung $\Delta\vec p$ dar, die der Impuls genannt wird.

::grafico{vettori="0,0,3,0,p_i;0,0,0,3,p_f;3,0,0,3,J" uguale=1 xmin=-1 xmax=4 ymin=-1 ymax=4 nomi="pₓ,pᵧ" titolo="Der Kraftstoß verbindet die Spitze des Anfangsimpulses mit der des Endimpulses. Einheit kg·m/s."}
:::

## Kraftstoß

:::teorema{#impulso titolo="Kraftstoß und Impulsänderung"}
Der **Impuls** einer konstanten Kraft $\vec F$, die für ein Zeitintervall $\Delta t$ (lesen Sie "delta t") wirkt, ist der Vektor $\vec J=\vec F\,\Delta t$, mit der gleichen Richtung wie die Kraft. Die **resultierende Kraft** $\vec F_{\mathrm{tot}}$ ist die Vektorsumme aller Kräfte, die auf den Körper wirken.

Für einen Körper von konstanter Masse entspricht der Impuls der resultierenden Kraft zwischen zwei Momenten der Veränderung des Impulses. Wenn die resultierende Kraft konstant ist, ist die Beschleunigung konstant und gleich $\vec a=\dfrac{\vec v_f-\vec v_i}{\Delta t}$. Nach Newtons zweitem Gesetz, $\vec F_{\mathrm{tot}}=m\vec a$, hat man dann
$$
\vec J=\vec F_{\mathrm{tot}}\Delta t
      =m\vec a\,\Delta t=m(\vec v_f-\vec v_i)=\vec p_f-\vec p_i.
$$
Die Einheit des Impulses ist die Newtonsekunde, $\mathrm{N\cdot s}$. Ein Newton entspricht $1\,\mathrm{kg\cdot m/s^2}$, also $1\,\mathrm{N\cdot s}=1\,\mathrm{kg\cdot m/s}$, der Einheit des Impulses.

Wenn die Kraft mit der Zeit variiert, wird das Intervall in kurze Teile unterteilt, in denen die Kraft fast konstant ist, und die Impulse der einzelnen Teile werden hinzugefügt. In einer Dimension, auf dem Graphen der Komponente $F_x$ gegen die Zeit, ist der Impuls eines kurzen Teils die Fläche eines dünnen Rechtecks der Basis $\Delta t$ und Höhe $F_x$. Der Gesamtimpuls ist also der **-signierte Bereich** zwischen dem Graphen $F_x(t)$ und der Zeitachse. Bereiche über der Achse, wo die Kraft positiv ist, zählen mit einem Pluszeichen. Bereiche unterhalb der Achse, wo die Kraft negativ ist, zählen mit einem Minuszeichen.

Der Impuls, der aus $\Delta\vec p$ gewonnen wird, ist der Impuls der resultierenden Kraft, d.h. aller Kräfte zusammen. Die Isolierung des Beitrags einer einzigen Kraft erfordert weitere Daten über die anderen Kräfte.

Die **durchschnittliche Kraft** ist die konstante Kraft, die über das gleiche Intervall denselben Impuls geben würde:
$$
\vec F_m=\frac{\Delta\vec p}{\Delta t}.
$$
Für die gleiche Änderung des Impulses gibt eine längere Zeit eine durchschnittliche Kraft von kleinerer Größe. Dies erklärt den Einsatz von Stoßdämpfern und verformbaren Oberflächen, die die Dauer des Stopps verlängern. Der Durchschnittswert hängt nur von der Veränderung und der Dauer ab, während der **peak**, also der maximale Wert der Kraft, davon abhängt, wie die Kraft von sofort zu sofort variiert.
:::

:::esempio{titolo="Abprallen und Anhalten"}
Die ankommende Richtung ist als positiv eingeschätzt. Ein $0{,}20\,\mathrm{kg}$ Ball erreicht $5\,\mathrm{m/s}$, dann $v_i=+5\,\mathrm{m/s}$ und prallen $3\,\mathrm{m/s}$ gegen, dann $v_f=-3\,\mathrm{m/s}$. Daher gilt
$$
J_x=m(v_f-v_i)=0{,}20\cdot(-3-5)\,\mathrm{N\cdot s}=0{,}20\cdot(-8)\,\mathrm{N\cdot s}=-1{,}6\,\mathrm{N\cdot s}.
$$
Wenn der Ball nur stehen geblieben wäre, wäre der letzte Teil null und der Impuls $0{,}20\cdot(0-5)\,\mathrm{N\cdot s}=-1\,\mathrm{N\cdot s}$. Der Rebound benötigt einen Impuls von größerer Größe, da die Geschwindigkeit von $+5$ bis $0$ und dann von $0$ bis $-3\,\mathrm{m/s}$ reicht, so dass er sich um $8\,\mathrm{m/s}$ insgesamt anstatt $5\,\mathrm{m/s}$ ändert.

::grafico{assi=0 vettori="0,1,5,1,v_i;0,0,-3,0,v_f" xmin=-4 xmax=6 ymin=-.8 ymax=2 titolo="Die positive Richtung zeigt nach rechts. Die Längen stellen die beiden Geschwindigkeitsbeträge dar"}
:::

:::esempio{titolo="Kraftstöße der Kontaktkraft und der Gewichtskraft trennen"}
Ein $0{,}20\,\mathrm{kg}$-Massenball bewegt sich vertikal. Die Achse ist nach oben positiv. Der Ball erreicht mit $v_i=-4\,\mathrm{m/s}$ den Boden und Blätter mit $v_f=+3\,\mathrm{m/s}$. Der Kontakt dauert $0{,}020\,\mathrm s$, die Luft ist vernachlässigbar und $g=10\,\mathrm{m/s^2}$.

Die Veränderung des Schwungs ist
$$
\Delta p=m(v_f-v_i)=0{,}20\cdot\big(3-(-4)\big)\,\mathrm{N\cdot s}=0{,}20\cdot7\,\mathrm{N\cdot s}=1{,}4\,\mathrm{N\cdot s}.
$$
Während des Kontakts wirken zwei Kräfte, das Gewicht und die Kraft des Bodens, also $\Delta p$ ist die Summe ihrer Impulse. Das Gewicht beträgt $mg$ und ist nach unten gerichtet, also ist sein Impuls $-mg\,\Delta t=-0{,}20\cdot10\cdot0{,}020\,\mathrm{N\cdot s}=-0{,}04\,\mathrm{N\cdot s}$. Der Impuls des Bodens wird durch Subtraktion des Gewichtsbeitrags vom Gesamtimpuls gefunden:
$$
J_{\mathrm{pav}}=\Delta p-(-mg\,\Delta t)
                 =1{,}4+0{,}04=1{,}44\,\mathrm{N\cdot s}.
$$
Das Gewicht entfernt einen kleinen Teil des Aufwärtsimpulses, so dass der Boden einen etwas größeren positiven Impuls als die gemessene Veränderung liefern muss.
:::

:::esempio{titolo="Kraftstoß aus vier Messwerten eines Sensors"}
Ein Sensor zeichnet die Komponente der resultierenden Kraft in vier Sekunden auf einer Spur auf. Zwischen zwei Messwerten wird die Kraft durch das gerade Segment angenähert, das sie verbindet. Die Gesamtdauer beträgt $0{,}20\,\mathrm s$.

| $t$ (s) | $F_x$ (N) | Nächster Intervall |
| ---: | ---: | :--- |
| 0 | 0 | Steigung |
| 0,05 | 24 | Abstieg auf Null |
| 0,15 | 0 | negative Korrektur |
| 0,20 | −8 | Ende der Messung |

::grafico{linee="0,0 50,24 150,0 200,-8" area=".48*x;0;0;50|36-.24*x;0;50;150|0;24-.16*x;150;200" punti="50,24,pieno;150,0,pieno;200,-8,pieno" xmin=0 xmax=250 ymin=-12 ymax=28 nomi="t (ms),Fₓ (N)" titolo="Die Zeit ist in Millisekunden angegeben. Der negative Abschnitt beginnt bei 150 ms."}

In der Grafik ist die Zeit in Millisekunden ($1\,\mathrm{ms}=0{,}001\,\mathrm s$). Die drei Bereiche sind Dreiecke, und die Fläche eines Dreiecks ist die Hälfte der Basis mal die Höhe.
- Von $0$ bis $0{,}05\,\mathrm s$: $\dfrac12\cdot0{,}05\cdot24\,\mathrm{N\cdot s}=0{,}60\,\mathrm{N\cdot s}$.
- Von $0{,}05$ bis $0{,}15\,\mathrm s$: $\dfrac12\cdot0{,}10\cdot24\,\mathrm{N\cdot s}=1{,}20\,\mathrm{N\cdot s}$.
- Von $0{,}15$ bis $0{,}20\,\mathrm s$, unter der Achse: $\dfrac12\cdot0{,}05\cdot(-8)\,\mathrm{N\cdot s}=-0{,}20\,\mathrm{N\cdot s}$.

Die Summe ergibt $(0{,}60+1{,}20-0{,}20)\,\mathrm{N\cdot s}=1{,}60\,\mathrm{N\cdot s}$. Die mittlere Kraft beträgt $\dfrac{1{,}60}{0{,}20}\,\mathrm N=8\,\mathrm N$, unter der maximalen Lesestärke von $24\,\mathrm N$. Der Sensor zeichnet nur vier Werte auf, so dass ein Peak zwischen zwei Messwerten vom Segmentmodell verpasst und die Schätzung geändert würde. Bei näheren Messwerten kann der Peak gemessen werden.
:::

## Isolierte Systeme

:::teorema{#conservazione-moto titolo="Bilanz des Gesamtimpulses"}
Ein System ist die Gruppe von Körpern, die zusammen untersucht werden, zum Beispiel zwei Karren, die kollidieren. Für ein geschlossenes System fallen die Kräfte in zwei Gruppen.
- Die **interne Kräfte** die ein Systemkörper auf einem anderen Systemkörper ausübt.
- Die **Außenkräfte** sind die Körper, die nicht Teil des Systems sind, wie die Erde (Gewicht), der Boden, die Luft.

Durch Newtons drittes Gesetz (das Gesetz der Aktion und Reaktion) kommen die inneren Kräfte in gleichen und entgegengesetzten Paaren und handeln gleichzeitig, so dass ihre Impulse paarweise entgegengesetzt sind. Für jeden Körper ist die Änderung des Impulses die Summe des inneren Impulss und des äußeren Impulses, den er empfängt. Diese Gleichungen für alle Körper hinzufügen, die inneren Impulse in Paaren absagen, so
$$
\vec P_f-\vec P_i=\vec J_{\mathrm{est}} .
$$
Ein System wird **isoliert** genannt, wenn der gesamte äußere Impuls Null ist. In diesem Fall wird $\vec P_f=\vec P_i$, d.h. der Gesamtimpuls konserviert. Das gleiche Gleichgewicht gilt für eine einzige Komponente. Ist der äußere Impuls entlang einer Achse gleich Null, wird der Bestandteil der Gesamtlänge dieser Achse konserviert. Auf einer horizontalen Schiene sind das Gewicht und die **Normalkraft** (die Kraft, mit der die Schiene den Wagen unterstützt, senkrecht zur Spur) senkrecht, so dass ihre Impulse senkrecht sind. Die Reibung vernachlässigt, der äußere Impuls entlang der Strecke ist Null, so dass das Bauteil entlang der Strecke erhalten bleibt, obwohl vertikale Kräfte auf die Karren wirken.

Ein **Schock** ist eine kurze Interaktion zwischen zwei Körpern, bei der die Körper sehr intensive innere Kräfte austauschen. Über einen solchen kurzen Zeitraum ist der Impuls der äußeren Kräfte oft klein im Vergleich zu dem Impuls, der zwischen den Körpern ausgetauscht wird, und in diesem Fall wird er vernachlässigt. Der Vergleich betrifft Impulse, d.h. Produkte von Kraft und Zeit, nicht Kräfte allein. Während des Kontakts verändern sich die Momente der einzelnen Körper. Ihre Summe wird konserviert, vorausgesetzt, das System umfasst jeden interagierenden Körper und nur die Komponenten, entlang derer der äußere Impuls vernachlässigbar ist, werden berücksichtigt.
:::

:::esempio{titolo="Die Annahme eines isolierten Systems prüfen"}
Während eines Schlages von $0{,}010\,\mathrm s$ ein Wagen erhält von einem anderen einen Modulimpuls $3\,\mathrm{N\cdot s}$. Der Gesamtwiderstand ist Plus $2\,\mathrm N$ wert, so dass der Betrag seines Impulses auf dem System ist Plus $2\cdot0{,}010\,\mathrm{N\cdot s}=0{,}020\,\mathrm{N\cdot s}$.

Dieser Impuls wird mit dem Austausch zwischen den Wagen verglichen: $\dfrac{0{,}020}{3}\approx0{,}0067$, d.h. etwa $0{,}67\%$. Der Fehler, der durch die Einstellung des gesamten Momenta vor und nach dem Stoß gemacht wird, liegt daher unter einem Prozent des Austausches. Wenn die Summe nahe Null ist, kann der gleiche äußere Impuls stattdessen ein viel größerer Bruchteil der Summe sein.

Bei demselben internen Austausch von $3\,\mathrm{N\cdot s}$ und einem Schlag unterschiedlicher Dauer erfordert die gleiche Genauigkeit wie ein Prozent einen externen Impuls von mehr als $0{,}01\cdot3\,\mathrm{N\cdot s}=0{,}03\,\mathrm{N\cdot s}$. Mit einer Kraft von $2\,\mathrm N$ erreicht man diesen Impuls nach $\dfrac{0{,}03}{2}\,\mathrm s=0{,}015\,\mathrm s=15\,\mathrm{ms}$. Die Annäherung bleibt somit bei Kollisionen bis zu $15\,\mathrm{ms}$ bis zu einem Prozent.

In der Abbildung ist der Impuls in Millinewton pro Sekunde ($1\,\mathrm{mN\cdot s}=0{,}001\,\mathrm{N\cdot s}$) und Punkt $A$ entspricht dem Schlag von $10\,\mathrm{ms}$.

::grafico{linee="0,0 25,50;0,30 25,30" punti="10,20,pieno,A;15,30,pieno,B" xmin=0 xmax=30 ymin=0 ymax=55 nomi="t (ms),J (mN·s)" titolo="Die steigende Gerade ist die äußere Grenze. Die Schwelle von 30 mN·s, also 0,03 N·s, wird bei 15 ms erreicht."}
:::

:::esempio{titolo="Eine Wand wechselt die Seite der Systemgrenze"}
Ein Wagen von $2\,\mathrm{kg}$ erreicht $3\,\mathrm{m/s}$ zu einer Wand und prallen $2\,\mathrm{m/s}$ in Richtung entgegengesetzt. Die Richtung zur Wand ist als positiv eingeschätzt, so
$$
\Delta p=m(v_f-v_i)=2\cdot(-2-3)\,\mathrm{kg\cdot m/s}=-10\,\mathrm{N\cdot s}.
$$
- Enthält das System nur den Wagen, ist die Kraft der Wand extern. Der Impuls von $-10\,\mathrm{N\cdot s}$ kommt von außen und verändert den Impuls des Systems.
- Wenn das System auch die Wand und die Erde enthält, auf die es fixiert ist, ist die gleiche Kontaktkraft intern. Durch das dritte Gesetz erhält das Wand-Erde-System einen Impuls von $+10\,\mathrm{N\cdot s}$, der den Wechsel des Wagens kompensiert.

Die Masse der Erde ist etwa $6\cdot10^{24}\,\mathrm{kg}$, so dass die Änderung in ihrer Geschwindigkeit ist viel zu klein, um beobachtet werden.

In der Abbildung ist die vertikale Linie die Wand. Der Pfeil $J_1$ ist der Impuls auf dem Wagen, nach links, und der Pfeil $J_2$ ist der Impuls auf der Wand, nach rechts.

::grafico{assi=0 vettori="0,1,-3,1,J₁;0,0,3,0,J₂" linee="0,-.5 0,1.5" xmin=-5 xmax=5 ymin=-.8 ymax=1.8 titolo="Wechselwirkung zwischen Wagen und Wand. Die beiden Kraftstöße beim Kontakt sind betragsgleich und entgegengesetzt gerichtet."}
:::

## Schwerpunkt

:::definizione{#centro-massa titolo="Koordinaten und gewichtete mittlere Bewegung"}
Ein **mittel wiegt** von einigen Werten wird berechnet, indem jeder Wert mit seinem Gewicht multipliziert wird, indem die Erzeugnisse addiert und die Gewichte durch die Summe geteilt werden. Das **Schwerpunkt** eines Systems ist der Punkt, dessen Position der Durchschnitt der Positionen der Körper ist, gewichtet durch ihre Massen. Mit $\vec r_j$ der Position des Körpers $j$ und $M=\sum_jm_j$ die Gesamtmasse,
$$
\vec r_{CM}=\frac{\sum_jm_j\vec r_j}{M}.
$$
In einer Dimension, mit zwei Körpern, ist die Koordinaten $x_{CM}=\dfrac{m_1x_1+m_2x_2}{m_1+m_2}$. Die Zentral-von-Masse-Koordinate liegt zwischen den kleinsten und den größten Koordinaten der Körper. Mit zwei Körpern ist es näher an einem der größeren Masse.

Zwischen zwei Momenten bewegt sich jeder Körper um $\Delta\vec r_j$ und die Massen ändern sich nicht, so dass sich der Schwerpunkt um $\Delta\vec r_{CM}=\dfrac{\sum_jm_j\Delta\vec r_j}{M}$ bewegt. Die durch $\Delta t$ geteilte Geschwindigkeit gibt die Geschwindigkeit des Schwerpunkts an:
$$
\vec v_{CM}=\frac{\sum_jm_j\vec v_j}{M}=\frac{\vec P}{M}.
$$
Wenn also die Gesamtmasse konstant ist und der äußere Impuls Null ist, ist $\vec P$ konstant und somit ist auch die Geschwindigkeit des Schwerpunkts konstant. Während eines Zusammenstoßes verändern sich die einzelnen Geschwindigkeiten, während der Mittelpunkt der Masse mit der gleichen Geschwindigkeit weitergeht. Der **Mittel-der-Masse-Bezugssystem** ist der Bezugssystem, der sich mit Geschwindigkeit $\vec v_{CM}$ bewegt. In ihr sinkt jede Geschwindigkeit um $\vec v_{CM}$, also ist das Gesamtimpuls $\vec P-M\vec v_{CM}=0$. Dieser Bezugssystem vereinfacht die Untersuchung von elastischen Kollisionen.
:::

:::esempio{titolo="Ein Mittelwert unter Berücksichtigung der Massen"}
Eine Masse von $2\,\mathrm{kg}$ liegt bei $x=0$ und eine Masse von $6\,\mathrm{kg}$ bei $x=4\,\mathrm m$. Die Zentral-von-Massen-Koordinate ist
$$
x_{CM}=\frac{2\cdot0+6\cdot4}{2+6}\,\mathrm m=\frac{24}{8}\,\mathrm m=3\,\mathrm m.
$$
Der Schwerpunkt ist $3\,\mathrm m$ von der kleineren Masse und $1\,\mathrm m$ von der größeren Masse.

Wird der Ursprung drei Meter nach rechts verschoben, sinkt jede Koordinateneinheit um $3\,\mathrm m$, so werden die beiden Koordinaten $-3\,\mathrm m$ und $1\,\mathrm m$. Der Schwerpunkt hat jetzt die Koordinaten $\dfrac{2\cdot(-3)+6\cdot1}{8}\,\mathrm m=0$. Der physikalische Punkt ist derselbe, und nur die Koordinaten ändern sich.

::grafico{assi=0 linee="-0.4,0 4.58,0;0,-.14 0,.14;3,-.14 3,.14;4,-.14 4,.14" vettori="4.58,0,4.99,0" punti="0,0,pieno;3,0,pieno;4,0,pieno" etichette="-.08,.42,m₁;2.86,.42,CM;3.91,.42,m₂;-.03,-.38,0;2.95,-.38,3;3.95,-.38,4;4.5,.42,x (m)" xmin=-.65 xmax=5.25 ymin=-.65 ymax=.77 titolo="Der Massenmittelpunkt liegt näher an der größeren Masse"}
:::

:::esempio{titolo="Interne Verschiebung auf einer frei beweglichen Plattform"}
Eine Person von $60\,\mathrm{kg}$ und eine Pedal von $40\,\mathrm{kg}$ sind zunächst still. Der Boden ist glatt, das heißt, drehungslos, und die Person geht $2\,\mathrm m$ relativ zur Plattform. Die Richtung, in der die Person als positiv eintritt, und $d$ bezeichnet die signierte Verschiebung der Plattform relativ zum Boden, in Metern. Relativ zum Boden bewegt sich die Person durch ihren eigenen Schritt plus die Verschiebung der Plattform, d.h. durch $d+2$.

Keine horizontalen äußeren Kräfte wirken auf das Personenplattformsystem und das System beginnt in Ruhe, so dass der Schwerpunkt still bleibt. Seine Verschiebung ist $\dfrac{60(d+2)+40d}{100}$, also ist der Zähler Null:
$$
60(d+2)+40d=0,\qquad 100d+120=0,\qquad d=-1{,}2\,\mathrm m.
$$
Die Tretmühle rückt um $1{,}2\,\mathrm m$ zurück und die Verschiebung der Person gegenüber dem Boden beträgt $(-1{,}2+2)\,\mathrm m=+0{,}8\,\mathrm m$. Die beiden Bewegungen, multipliziert mit den Massen, geben $60\cdot0{,}8=48$ und $40\cdot(-1{,}2)=-48$, also sind sie genau gleich.

::grafico{assi=0 linee="-1.55,-.33 1.34,-.33;-1.2,-.42 -1.2,-.24;0,-.42 0,-.24;.8,-.42 .8,-.24;-1.2,0 0,0;0,.9 .8,.9" vettori="0,.25,-1.2,.25,d;0,1.15,.8,1.15,Δx;1.34,-.33,1.6,-.33" etichette="-1.35,-.65,−1,2;-.03,-.65,0;.71,-.65,0,8;1.16,-.66,x (m)" xmin=-1.75 xmax=1.85 ymin=-.92 ymax=1.67 titolo="Relativ zum Boden verschiebt sich die Plattform um −1,2 m und die Person um +0,8 m."}
:::

:::osservazione{titolo="Den Schwerpunkt eines ausgedehnten Körpers verwenden"}
Ein Stab ist **uniform**, wenn seine Masse gleichmäßig über seine ganze Länge verteilt ist, und in diesem Fall ist sein Mittelpunkt der Masse sein Mittelpunkt. Eine **Punktlast** ist ein Körper, der klein genug ist, um als Punkt behandelt zu werden. Um den Mittelpunkt der Masse eines gleichmäßigen Stabes und eine Punktlast zu finden, wird die ganze Masse des Stabes an seinem Mittelpunkt platziert. Diese Substitution bewahrt den Zähler des gewichteten Mittelwertes, weil die Summe der Beiträge der kleinen Stabstücke der Masse der Stabzeit der Koordinaten des Mittelpunktes entspricht. Wenn der Stab $4\,\mathrm m$ lang ist und von Null bis vier Meter verläuft, wird seine Masse auf $x=2\,\mathrm m$ gelegt. Zum Beispiel wird mit einer Stange von $3\,\mathrm{kg}$ und einer Last von $1\,\mathrm{kg}$ bis $x=4\,\mathrm m$ $x_{CM}=\dfrac{3\cdot2+1\cdot4}{3+1}\,\mathrm m=2{,}5\,\mathrm m$ erreicht. Für einen Stab, der an einem Ende dichter ist, ist der Mittelpunkt der Masse nicht der Mittelpunkt, daher muss seine Position zuerst bekannt oder gemessen werden.
:::

## Vollständig unelastischer Stoß und Rückstoß

:::teorema{#anelastico titolo="Gekoppelte Körper und Trennung"}
Eine Kollision ist **perfekt inelastisch**, wenn die beiden Körper nach dem Stoß verbunden bleiben, so dass sie die gleiche Endgeschwindigkeit $\vec v_f$ haben. Während der Kollision wird der äußere Impuls vernachlässigbar, also $m_1\vec v_{1i}+m_2\vec v_{2i}=(m_1+m_2)\vec v_f$. Die Verteilung durch die Gesamtmasse gibt
$$
\vec v_f=\frac{m_1\vec v_{1i}+m_2\vec v_{2i}}{m_1+m_2}.
$$
Diese Formel ist die gleiche wie die Geschwindigkeit des Schwerpunkts, also entspricht die endgültige Geschwindigkeit der Anfangsgeschwindigkeit des Schwerpunkts.

Die **Relativgeschwindigkeit** der beiden Körper ist die Differenz ihrer Geschwindigkeiten, $\vec v_{1i}-\vec v_{2i}$, d.h. die Geschwindigkeit des ersten Körpers, wie sie von der zweiten gesehen wird. Die anfängliche kinetische Energie umfasst die Energie der gemeinsamen Bewegung und die der relativen Bewegung der beiden Körper. Wenn die Körper haften, wird die Relativgeschwindigkeit Null und der Teil aufgrund der relativen Bewegung verschwindet. Der Unterschied geht in Verformung, Heizung und andere Energieübertragungen. Die Erhaltung der kinetischen Energie, sowie des Impulses, wäre nur dann gültig, wenn die anfängliche Relativgeschwindigkeit Null wäre, das heißt, wenn es überhaupt kein Stoß im Modell gäbe.

Der **Rinfuck** ist das Rückwärtsmotorrad eines Körpers, der einen anderen Körper wie ein Boot, von dem Sie springt, wegschiebt. Betrachten Sie zunächst zwei Körper in Ruhe, die sich mit Null äußeren Impuls. Die anfängliche Summe ist Null und muss Null bleiben, also $m_1\vec v_1+m_2\vec v_2=0$, das heißt, $m_1\vec v_1=-m_2\vec v_2$. Die beiden Momenta haben die gleiche Größe und entgegengesetzte Richtungen, so dass der leichtere Körper die Geschwindigkeit von größerer Größe erwirbt. Da $v=\dfrac pm$ kann die kinetische Energie auch geschrieben werden als
$$
K=\frac12mv^2=\frac{p^2}{2m},
$$
So hat der leichtere Körper für die gleiche Impulsbetrag auch die größere kinetische Energie. Die endgültige kinetische Energie ist positiv, obwohl die anfängliche Null ist, weil die innere Energie umgewandelt wird, zum Beispiel wenn eine komprimierte Feder zwischen den Körpern freigesetzt wird.
:::

:::esempio{titolo="Ankoppeln bei entgegengesetzten Bewegungen"}
Ein Wagen von $3\,\mathrm{kg}$ bewegt sich nach rechts bis $4\,\mathrm{m/s}$ und ein Wagen von $2\,\mathrm{kg}$ nach links bis $1\,\mathrm{m/s}$. Mit der Achse rechts ist die Summe vor dem Zusammenstoß
$$
P=\big(3\cdot4+2\cdot(-1)\big)\,\mathrm{kg\cdot m/s}=(12-2)\,\mathrm{kg\cdot m/s}=10\,\mathrm{kg\cdot m/s}.
$$
Nach dem Kleben bilden die beiden Karren einen $5\,\mathrm{kg}$er Körper mit dem gleichen Schwung, so dass sie bei $\dfrac{10}{5}\,\mathrm{m/s}=2\,\mathrm{m/s}$ nach rechts gehen.

Die anfängliche kinetische Energie beträgt $\dfrac12\cdot3\cdot4^2\,\mathrm J+\dfrac12\cdot2\cdot1^2\,\mathrm J=24\,\mathrm J+1\,\mathrm J=25\,\mathrm J$, die letzte $\dfrac12\cdot5\cdot2^2\,\mathrm J=10\,\mathrm J$. So verloren $15\,\mathrm J$ kinetische Energie, während der Impuls $10\,\mathrm{kg\cdot m/s}$ vor und nach.

::grafico{assi=0 vettori="0,1.5,4,1.5,u₁;0,1,-1,1,u₂;0,0,2,0,v" xmin=-2 xmax=5 ymin=-.7 ymax=2.1 titolo="Vor dem Koppeln sind die Bewegungen entgegengesetzt. Oben stehen die Anfangsgeschwindigkeiten, unten die gemeinsame Geschwindigkeit."}
:::

:::osservazione{titolo="Wie viel kinetische Energie kann beim Ankoppeln verloren gehen?"}
$u_1$ und $u_2$ sind die vor dem Zusammenstoß vorzeichenbehafteten Geschwindigkeiten und $V$ die Geschwindigkeit des Schwerpunkts, mit $M=m_1+m_2$. Jede Geschwindigkeit wird als $u_j=V+(u_j-V)$ geschrieben, d.h. die Geschwindigkeit des Schwerpunkts plus die Geschwindigkeit relativ zum Schwerpunkt. Erweiterung des Quadrats der Binomien,
$$
\frac12m_ju_j^2=\frac12m_jV^2+m_jV(u_j-V)+\frac12m_j(u_j-V)^2.
$$
Hinzufügen für die beiden Körper gibt
$$
K_i=\frac{1}{2}(m_1+m_2)V^2+
    \frac{1}{2}m_1(u_1-V)^2+\frac{1}{2}m_2(u_2-V)^2.
$$
Die Kreuzkonditionen stornieren, weil ihre Summe $V\big[m_1(u_1-V)+m_2(u_2-V)\big]$ und $m_1(u_1-V)+m_2(u_2-V)=m_1u_1+m_2u_2-MV=0$ durch die Definition von $V$ ist. Wenn das System isoliert ist, wird $V$ konserviert und der erste Term bleibt gleich. Nach dem Festkleben haben beide Körper die Geschwindigkeit $V$, so dass die beiden Terme der relativen Bewegung Null werden. Die kinetische Energie, die bleibt, ist die der gemeinsamen Bewegung, $\dfrac12MV^2$. Wenn zum Beispiel beide Körper bereits die gleiche Geschwindigkeit hatten, waren die relativen Terme schon vor dem Kontakt Null und keine Energie verloren.

Für zwei Körper sind die Geschwindigkeiten im Verhältnis zum Schwerpunkt
$$
u_1-V=u_1-\frac{m_1u_1+m_2u_2}{M}=\frac{m_2(u_1-u_2)}{M},\qquad
u_2-V=-\frac{m_1(u_1-u_2)}{M}.
$$
Die beiden relativen Terme ersetzen und $\dfrac{m_1m_2(m_1+m_2)}{2M^2}=\dfrac{m_1m_2}{2M}$ sammeln, der Verlust, wenn die Körper haften ist
$$
\Delta K_{\mathrm{persa}}=\frac12\,\frac{m_1m_2}{M}(u_1-u_2)^2.
$$
Der Verlust wächst mit dem Quadrat der Relativgeschwindigkeit, so dass die Verdoppelung der Relativgeschwindigkeit den Verlust viermal größer macht. Im Beispiel der beiden Wagen ist der Vorfaktor $\dfrac12\cdot\dfrac{3\cdot2}{5}\,\mathrm{kg}=0{,}60\,\mathrm{kg}$ wert und die Anfluggeschwindigkeit ist $\big(4-(-1)\big)\,\mathrm{m/s}=5\,\mathrm{m/s}$, also $\Delta K_{\mathrm{persa}}=0{,}60\cdot5^2\,\mathrm J=15\,\mathrm J$, wie bei der direkten Berechnung.

In der Abbildung ist die Kurve $\Delta K=0{,}6\,\Delta v^2$, mit $\Delta v$ Relativgeschwindigkeiten, und Punkt $A$ entspricht dem Beispiel.

::grafico{f="0.6*x^2" legenda=0 xmin=0 xmax=6 ymin=0 ymax=24 punti="0,0,pieno;5,15,pieno,A" nomi="Δv (m/s),ΔK (J)" titolo="Bei der Erweiterung auf verschiedene Relativgeschwindigkeiten entsprechen die 15 J des Beispiels dem Punkt A."}
:::

## Elastische Stöße

:::teorema{#elastico titolo="Zwei Erhaltungssätze und die Relativgeschwindigkeit"}
Eine Kollision ist **elastisch**, wenn in einem isolierten System sowohl das Gesamtimpuls als auch die gesamte kinetische Energie konserviert werden. In einer Dimension $u_1,u_2$ bezeichnen die Anfangsgeschwindigkeiten und $v_1,v_2$ die Endgeschwindigkeiten, alle mit Zeichen. Die beiden Erhaltungsgesetze sind $m_1u_1+m_2u_2=m_1v_1+m_2v_2$ und $\dfrac12m_1u_1^2+\dfrac12m_2u_2^2=\dfrac12m_1v_1^2+\dfrac12m_2v_2^2$. Die Terme des ersten Körpers nach links verschieben und die zweite Gleichung mit $2$ multiplizieren, ergibt
$$
m_1(u_1-v_1)=m_2(v_2-u_2),\qquad
m_1(u_1^2-v_1^2)=m_2(v_2^2-u_2^2).
$$
In der zweiten Gleichung wird der Unterschied der Quadrate $a^2-b^2=(a-b)(a+b)$ verwendet, also $m_1(u_1-v_1)(u_1+v_1)=m_2(v_2-u_2)(v_2+u_2)$. Bei einer tatsächlichen Kollision mit Impulsaustausch ändert der erste Körper die Geschwindigkeit, so dass $u_1-v_1\neq0$ und die zweite Gleichung durch die erste geteilt werden kann. Das Ergebnis ist $u_1+v_1=v_2+u_2$, oder
$$
v_2-v_1=u_1-u_2.
$$
Die Relativgeschwindigkeit ändert sich und behält ihre Größe, d.h. die Körper bewegen sich mit derselben Geschwindigkeit auseinander, mit der sie sich näherten. Diese Gleichung und Impulserhaltung bilden ein System, das beiden Endgeschwindigkeiten auch dann verleiht, wenn sich beide Körper bewegen.

Wenn der zweite Körper zunächst in Ruhe ist, $u_2=0$ und damit $v_2=u_1+v_1$. Die Substitution in Impulserhaltung ergibt $m_1u_1=m_1v_1+m_2(u_1+v_1)$, von denen
$$
v_1=\frac{m_1-m_2}{m_1+m_2}u_1,\qquad
v_2=\frac{2m_1}{m_1+m_2}u_1.
$$
- Mit $m_1=m_2$ hat man $v_1=0$ und $v_2=u_1$, so dass die Geschwindigkeiten ausgetauscht werden.
- Bei $m_1<m_2$ ist der Koeffizient von $v_1$ negativ, so dass der erste Körper rebounds.

In Problemen in mehr Dimensionen werden die Impulskomponenten und die gesamte kinetische Energie konserviert. In der Ebene gibt es vier unbekannte Endkomponenten und drei Gleichungen, so dass eine zusätzliche geometrische Datum erforderlich sein kann, zum Beispiel die Ausgangsrichtung eines der Körper.
:::

:::esempio{titolo="Rückprall der kleineren Masse"}
Mit $m_1=1\,\mathrm{kg}$, $m_2=3\,\mathrm{kg}$, $u_1=4\,\mathrm{m/s}$ und $u_2=0$ ergibt sich die Formel
$$
v_1=\frac{1-3}{1+3}\cdot4\,\mathrm{m/s}=-2\,\mathrm{m/s},\qquad
v_2=\frac{2\cdot1}{1+3}\cdot4\,\mathrm{m/s}=2\,\mathrm{m/s}.
$$
Das erste Impuls ist $1\cdot4\,\mathrm{kg\cdot m/s}=4\,\mathrm{kg\cdot m/s}$ und das letzte ist $\big(1\cdot(-2)+3\cdot2\big)\,\mathrm{kg\cdot m/s}=4\,\mathrm{kg\cdot m/s}$. Die anfängliche kinetische Energie ist $\dfrac12\cdot1\cdot4^2\,\mathrm J=8\,\mathrm J$ und die letzte $\dfrac12\cdot1\cdot2^2\,\mathrm J+\dfrac12\cdot3\cdot2^2\,\mathrm J=2\,\mathrm J+6\,\mathrm J=8\,\mathrm J$. Beide Mengen werden konserviert, so dass das Ergebnis eines elastischen Zusammenstoßes ist.
:::

:::esempio{titolo="Elastischer Stoß im Schwerpunktsystem"}
Auf einer Geraden prallt eine $1\,\mathrm{kg}$ Masse, die bei $6\,\mathrm{m/s}$ kollidiert, elastisch mit einer stationären $2\,\mathrm{kg}$ Masse. Die Geschwindigkeit des Schwerpunkts ist
$$
V=\frac{1\cdot6+2\cdot0}{1+2}\,\mathrm{m/s}=2\,\mathrm{m/s}.
$$
Im Mittel-von-Mass-Bezugssystem $V$ wird von jeder Geschwindigkeit subtrahiert, so dass die Anfangsgeschwindigkeiten $6-2=+4\,\mathrm{m/s}$ und $0-2=-2\,\mathrm{m/s}$ sind. In einem eindimensionalen elastischen Zusammenstoß mit nicht Nullaustausch kehrt in diesem Bezugssystem jeder Körper seine Geschwindigkeit um und behält seine Größe. Das ergibt $-4$ und $+2\,\mathrm{m/s}$. Mit $2\,\mathrm{m/s}$ ergibt sich wiederum die Laborgeschwindigkeiten $-2$ und $+4\,\mathrm{m/s}$. In einem einzigen Schritt beträgt die endgültige Laborgeschwindigkeit $v=2V-u$, zum Beispiel $2\cdot2-6=-2$.

Vor und nach dem Stoß ist der Impuls $1\cdot6=1\cdot(-2)+2\cdot4=6\,\mathrm{kg\cdot m/s}$. Die kinetische Energie ist $\dfrac12\cdot1\cdot6^2\,\mathrm J=18\,\mathrm J$ vor und $\big(\dfrac12\cdot1\cdot2^2+\dfrac12\cdot2\cdot4^2\big)\,\mathrm J=(2+16)\,\mathrm J=18\,\mathrm J$ danach.

::grafico{assi=0 vettori="0,1.5,4,1.5,u₁;0,1,-2,1,u₂;0,0,-4,0,v₁;0,-.5,2,-.5,v₂" linee="0,-1 0,2" xmin=-5.2 xmax=5.2 ymin=-1.2 ymax=2.2 titolo="Oben sind die Annäherungsgeschwindigkeiten im Schwerpunktsystem dargestellt, unten die Richtungsumkehr nach dem Stoß."}
:::

:::osservazione{titolo="Endrichtungen zweier gleicher Massen in der Ebene"}
Das **dot-Produkt** von zwei Vektoren ist $\vec a\cdot\vec b=ab\cos\theta$, wobei $\theta$ (siehe "Theta") der Winkel zwischen den beiden Vektoren ist. Es ist Null, wenn die Vektoren senkrecht sind, weil $\cos90^\circ=0$, und das Skalarprodukt eines Vektors mit sich selbst ist das Quadrat seiner Größe, $\vec a\cdot\vec a=a^2$.

Zwei Pucks gleicher Masse $m$ kollidieren elastisch auf einer Ebene mit vernachlässigbarem Außenimpuls. Man ist zunächst in Ruhe. $\vec u$ sei die einzige Anfangsgeschwindigkeit und $\vec v_1,\vec v_2$ die beiden letzten. Impulserhaltung, geteilt durch $m$, ergibt $\vec u=\vec v_1+\vec v_2$. Kinetische Energiesparmaßnahmen, geteilt durch $\dfrac12m$, ergeben $u^2=v_1^2+v_2^2$. Das Quadrat der ersten Gleichung ist
$$
u^2=(\vec v_1+\vec v_2)\cdot(\vec v_1+\vec v_2)=v_1^2+v_2^2+2\vec v_1\cdot\vec v_2.
$$
Vergleich mit der zweiten Gleichung Blätter $2\vec v_1\cdot\vec v_2=0$. Wenn sich beide Pucks nach dem Kontakt bewegen, sind die Größen $v_1$ und $v_2$ nicht Null, also $\cos\theta=0$ und die beiden ausgehenden Richtungen senkrecht. Wenn man anhält, ist sein Vektor Null und das Produkt ist Null, auch ohne einen definierten Winkel.
:::
