---
titolo: "Elektrisches Potenzial und elektrostatische Energie"
sommario: "Konservatives elektrostatisches Feld, potenzielle Energie und Potenzial, Berechnung des Potenzials von Punktladungen und kontinuierlichen Verteilungen, Feld aus dem Potenzial und Energieerhaltung bei bewegten Ladungen."
---

## Arbeit der elektrischen Kraft

In diesem Kapitel ruhen die felderzeugenden Ladungen in einem Inertialsystem. Das von ihnen erzeugte Feld heißt elektrostatisches Feld.

:::richiamo{titolo="Ein Vektorfeld integral"}
Bei einer regelmäßigen Kurve $\gamma$ von $A$ bis $B$ und einem kontinuierlichen Vektorfeld $\vec{F}$ ist die Linie integral $\displaystyle\int_\gamma \vec{F} \cdot d\vec{\ell}$ die Grenze der Summen $\sum_i \vec{F}(P_i) \cdot \Delta\vec{\ell}_i$ über die kleinen Stücke, in die die Kurve geteilt wird. Wenn die Kurve geschlossen ist, wird das Integral $\displaystyle\oint_\gamma \vec{F} \cdot d\vec{\ell}$ geschrieben und wird **Zirkulation** genannt. Siehe das Thema Kurven und Linienintegrale in Mathematische Analyse 2.
:::

:::definizione{#lavoro-forza-elettrica titolo="Arbeit der elektrischen Kraft"}
Eine Prüfladung $q_0$ bewegt sich entlang einer Kurve $\gamma$ von $A$ zu $B$ in einem elektrostatischen Feld $\vec{E}$, und auf sie wirkt die Kraft $\vec{F} = q_0 \vec{E}$. Die durch die elektrische Kraft durchgeführte **Arbeit** ist
$$
W_{A \to B} = \int_\gamma q_0\, \vec{E} \cdot d\vec{\ell} = q_0 \int_\gamma \vec{E} \cdot d\vec{\ell} .
$$
In diesem Thema Arbeit wird durch $W$, weil der Buchstabe $L$ ist für Induktivität vorbehalten. Die Arbeit ist proportional zu $q_0$, so dass das Verhältnis $\dfrac{W_{A \to B}}{q_0}$ nur vom Feld und von der Kurve abhängt. In einem homogenen Feld und entlang eines Segments $\vec{s}$ reduziert sich die Definition auf $W = q_0\, \vec{E} \cdot \vec{s}$; zum Beispiel erhält ein Proton, das $2{,}0\,\mathrm{cm}$ in Richtung eines homogenen Feldes $5{,}0 \cdot 10^3\,\mathrm{N/C}$ bewegt, das Werk $1{,}60 \cdot 10^{-19} \cdot 5{,}0 \cdot 10^3 \cdot 0{,}020\,\mathrm{J} = 1{,}6 \cdot 10^{-17}\,\mathrm{J}$.
:::

::::teorema{#lavoro-campo-carica-puntiforme titolo="Arbeit im Bereich einer Punkt-Ladung"}
$Q$ sei eine Punktladung in Ruhe und $q_0$ sei eine Probeladung, die von einem Punkt $A$, in der Entfernung $r_A$ von $Q$, zu einem Punkt $B$, in der Entfernung $r_B$, entlang einer beliebigen Kurve geht. Die Arbeit der elektrischen Kraft ist
$$
W_{A \to B} = k Q q_0 \left( \frac{1}{r_A} - \frac{1}{r_B} \right) .
$$
Die Arbeit hängt nur von der Anfangs- und Endabstände ab, so dass es für alle Kurven, die $A$ und $B$ verbinden, gleich ist. Wenn die Ladungen das gleiche Zeichen haben und $q_0$ sich von $Q$ entfernt, ist die Arbeit positiv, weil die abstoßende Kraft ihre radiale Komponente in die gleiche Richtung wie die Verschiebung hat. Mit $Q = 4{,}0\,\mathrm{nC}$, $q_0 = 1{,}0\,\mathrm{nC}$, $r_A = 2{,}0\,\mathrm{cm}$ und $r_B = 6{,}0\,\mathrm{cm}$ erhält man zum Beispiel $W = 8{,}99 \cdot 10^9 \cdot 4{,}0 \cdot 10^{-18} \cdot (50 - 16{,}7)\,\mathrm{J} \approx 1{,}2 \cdot 10^{-6}\,\mathrm{J}$.

::grafico{assi=0 uguale=1 curve="(1.5+2*t-0.5*sin(pi*t))*cos(0.2618+0.8727*t+0.5*sin(pi*t)),(1.5+2*t-0.5*sin(pi*t))*sin(0.2618+0.8727*t+0.5*sin(pi*t)),0,1;3.5*cos(t),3.5*sin(t),0.2618,1.1345" linee="1.449,0.388 3.381,0.906" punti="0,0,pieno,+Q;1.449,0.388,pieno,A;1.479,3.172,pieno,B" etichette="0.35,2.3,γ₁;3.4,2.3,γ₂" xmin=-0.6 xmax=4.4 ymin=-0.5 ymax=4.4 legenda=0 titolo="Zwei Wege von $A$ nach $B$ im Feld von $Q$. Auf $\gamma_2$ trägt nur der radiale Abschnitt zur Arbeit bei, der Kreisbogen liefert keinen Beitrag. Auf $\gamma_1$ ergibt sich dieselbe Arbeit"}

:::dimostrazione
Das Feld $Q$ ist $\vec{E} = \dfrac{kQ}{r^2}\,\hat{r}$, wie im Thema auf dem elektrischen Feld gesehen. Eine unendliche Verschiebung $d\vec{\ell}$ entlang der Kurve wird in einen Teil entlang $\hat{r}$, der signierten Länge $dr$ und einen Teil senkrecht zu $\hat{r}$ zerlegt. Das Feld ist radial, so dass der senkrechte Teil gibt keinen Beitrag und $\vec{E} \cdot d\vec{\ell} = \dfrac{kQ}{r^2}\,dr$. Daher gilt
$$
W_{A \to B} = q_0 \int_{r_A}^{r_B} \frac{kQ}{r^2}\,dr = k Q q_0 \left[ -\frac{1}{r} \right]_{r_A}^{r_B} = k Q q_0 \left( \frac{1}{r_A} - \frac{1}{r_B} \right) .
$$
Das Ergebnis enthält nur $r_A$ und $r_B$, so dass es nicht von der Kurve abhängt.
:::
::::

## Konservatives elektrostatisches Feld

::::teorema{#circuitazione-campo-elettrostatico titolo="Elektrostatische Feldkreisung"}
Das elektrostatische Feld $\vec{E}$, das von jedem System der Ladungen in Ruhe erzeugt wird, ist **konservativ**: Die Arbeit, die die elektrische Kraft auf einer Prüfladung zwischen zwei Punkten $A$ und $B$ durchführt, ist für alle Kurven, die sie verbinden, gleich. Entsprechend ist die Zirkulation von $\vec{E}$ entlang jeder geschlossenen Kurve $\gamma$ gleich Null,
$$
\oint_\gamma \vec{E} \cdot d\vec{\ell} = 0 .
$$
Die elektrische Potentialenergie und das Potential basieren auf dieser Immobilie. Eine Ladung, die eine geschlossene Kurve durchläuft und zum Ausgangspunkt zurückkehrt, erhält vom elektrostatischen Feld eine Gesamtarbeit, die nicht mehr funktioniert; um einen Strom in einen geschlossenen Stromkreis zu bringen, benötigt man einen Generator, wie man im Argument über Strom und Gleichstrom sehen kann.

:::dimostrazione
Für eine einzelne Punktladung wird das Theorem für **Arbeit im Bereich einer Punktladung** verwendet. Auf einer geschlossenen Kurve fallen der Anfangspunkt und der Endpunkt zusammen, also $r_A = r_B$ und die Arbeit ist Null. Für ein System von Ladungen $Q_1, \dots, Q_n$ ist das Feld die Summe der Felder $\vec{E}_i$ der einzelnen Ladungen, nach dem Überlagerungsprinzip, und die Linie Integral ist linear, daher
$$
\oint_\gamma \vec{E} \cdot d\vec{\ell} = \sum_{i=1}^{n} \oint_\gamma \vec{E}_i \cdot d\vec{\ell} = 0 .
$$
Für eine kontinuierliche Verteilung ist das Argument dasselbe, mit einem Integral über die Ladung anstelle der Summe. Wenn $\gamma_1$ und $\gamma_2$ zwei Kurven von $A$ bis $B$ sind, dann hat die geschlossene Kurve, die von $\gamma_1$ und von $\gamma_2$ rückwärts getraversiert wird, eine Nullzirkulation; so sind die Integrale von $\vec{E}$ entlang $\gamma_1$ und entlang $\gamma_2$ gleich.
:::
::::

:::richiamo{titolo="Stokes-Theorie"}
Wenn $S$ eine orientierte Oberfläche mit einer durchweg bound $\partial S$ ist und $\vec{F}$ ein Feld der Klasse $C^1$ ist, dann $\displaystyle\oint_{\partial S} \vec{F} \cdot d\vec{\ell} = \iint_S (\nabla \times \vec{F}) \cdot \hat{n}\,dA$. Auf Oberflächen, Flüssen und Theoretikern von Gauss und Stokes von Analyse 2 wird auf das Thema verwiesen.
:::

:::osservazione{#forma-locale-circuitazione titolo="Lokale Form der Rundung"}
Durch Stokes' Theorem ist die Zirkulation von $\vec{E}$ entlang der Grenze einer Oberfläche der Fluss der Locke von $\vec{E}$ durch die Oberfläche. Die Zirkulation ist Null entlang *jeder* geschlossenen Kurve, so dass der Fluss der Locke ist Null durch jede Oberfläche, und daher
$$
\nabla \times \vec{E} = \vec{0}
$$
an jedem Punkt. Die Relation gilt für Felder, die durch Ladungen in Ruhe erzeugt werden. In Gegenwart von zeitveränderlichen Magnetfeldern ist die Zirkulation des elektrischen Feldes ungleich Null; siehe das Thema elektromagnetische Induktion.
:::

## Elektrische potenzielle Energie

:::definizione{#energia-potenziale-elettrica titolo="Elektrische potenzielle Energie"}
Da das elektrostatische Feld konservativ ist, wird einer Ladung $q_0$, die in ein elektrostatisches Feld gelegt wird, eine **potentielle Energie** $U$ zugeordnet, eine Funktion der Position, so dass für jedes Paar von Punkten
$$
W_{A \to B} = U_A - U_B = -\Delta U .
$$
Die potentielle Energie wird bis zu einer additiven Konstante definiert, die durch die Wahl des Punktes, wo $U = 0$ festgelegt wird; für Ladungen in einem begrenzten Bereich wählt man normalerweise $U = 0$ in unendlicher Entfernung. Es wird in Joule gemessen. Wenn das Feld positive Arbeit verrichtet, sinkt die potentielle Energie, wie es für das Gewicht eines Körpers, der nach unten bewegt (siehe das Thema Arbeit und Energie).
:::

::::teorema{#energia-potenziale-due-cariche titolo="Potential von zwei Punktlasten"}
Zwei Punktladungen $q_1$ und $q_2$ in der Entfernung $r$ haben die potentielle Energie, die gewählt wird, um Null in der unendlichen Entfernung zu sein,
$$
U(r) = \frac{k\, q_1 q_2}{r} .
$$
Das Vorzeichen von $U$ ist das Vorzeichen des Produkts $q_1 q_2$.

- Wenn die Ladungen das gleiche Zeichen haben, nehmen $U > 0$ und $U$ ab, als $r$ zunimmt; positive externe Arbeiten sind erforderlich, um die Ladungen näher zu bringen.
- Wenn die Ladungen gegenüberliegende Zeichen haben, $U < 0$ und $U$ erhöht sich auf $0$ mit $r$ erhöht; das System ist gebunden, und die externe Arbeit $\dfrac{k\,|q_1 q_2|}{r}$ ist erforderlich, um die Ladungen auf unendliche Entfernung zu trennen.

Im Wasserstoffatom sind beispielsweise das Elektron und das Proton etwa $5{,}3 \cdot 10^{-11}\,\mathrm{m}$ voneinander getrennt, und die potentielle Energie beträgt $U = -\dfrac{8{,}99 \cdot 10^9 \cdot (1{,}60 \cdot 10^{-19})^2}{5{,}3 \cdot 10^{-11}}\,\mathrm{J} \approx -4{,}3 \cdot 10^{-18}\,\mathrm{J}$.

::grafico{f="1/x;-1/x" xmin=0 xmax=5 ymin=-3 ymax=3 nomi="r,U" legenda="q_1 q_2 > 0;q_1 q_2 < 0" titolo="Potenzielle Energie zweier Ladungen in Abhängigkeit vom Abstand. Bei gleichnamigen Ladungen ist sie positiv und fällt, bei ungleichnamigen negativ und steigt gegen $0$"}

:::dimostrazione
$q_1$ fest halten und $q_2$ als Prüfladung betrachten. Nach der Formel für die Arbeit im Feld der Punktladung, wenn $q_2$ von der Entfernung $r$ zur unendlichen Entfernung geht, das Feld von $q_1$ tut die Arbeit $W_{r \to \infty} = k q_1 q_2 \left( \dfrac{1}{r} - 0 \right)$. Mit der Definition der potentiellen Energie $W_{r \to \infty} = U(r) - U(\infty) = U(r)$, also $U(r) = \dfrac{k q_1 q_2}{r}$.
:::
::::

## Elektrisches Potenzial und Potenzialdifferenz

:::definizione{#potenziale-elettrico titolo="Elektrisches Potential"}
Das **elektrische Potential** an einem Punkt $P$ ist die potentielle Energie pro Stückladung einer Prüfladung $q_0$, die bei $P$ liegt,
$$
V(P) = \frac{U(P)}{q_0} .
$$
Das Potential hängt nur von der Quellladung und der Position von $P$ ab und wird in **Volts**, $1\,\mathrm{V} = 1\,\mathrm{J/C}$ gemessen. Der mögliche Unterschied zwischen $B$ und $A$ ist $\Delta V = V_B - V_A$, und die Arbeit durch das Feld auf eine Ladung $q$ gehen von $A$ bis $B$ durchgeführt wird
$$
W_{A \to B} = -q\, \Delta V = q\,(V_A - V_B) .
$$
Eine positive, freie Ladung bewegt sich in Richtung kleinerer Potentiale und eine negative in Richtung größerer Potentiale; in beiden Fällen verringert sich ihre potentielle Energie. Zum Beispiel erhält eine Ladung von $3{,}0\,\mu\mathrm{C}$, die von einem Punkt bei $120\,\mathrm{V}$ zu einem Punkt bei $20\,\mathrm{V}$ geht, vom Feld die Arbeit $3{,}0 \cdot 10^{-6} \cdot 100\,\mathrm{J} = 3{,}0 \cdot 10^{-4}\,\mathrm{J}$.
:::

::::teorema{#differenza-di-potenziale-e-campo titolo="Differenz zwischen Potential und Feld"}
In einem elektrostatischen Feld $\vec{E}$, für jede Kurve $\gamma$ von $A$ bis $B$ hält die folgende Relation
$$
V_B - V_A = -\int_\gamma \vec{E} \cdot d\vec{\ell} .
$$
Das Potential wird daher aus dem Feld mit einer Linie Integral, berechnet entlang der bequemsten Kurve; mit der Referenz bei Unendlichkeit hat man $V(P) = \displaystyle\int_P^{\infty} \vec{E} \cdot d\vec{\ell}$. Die Formel zeigt auch, dass das Feld in Volt pro Meter gemessen werden kann, und zwar $1\,\mathrm{V/m} = 1\,\mathrm{J/(C \cdot m)} = 1\,\mathrm{N/C}$.

:::dimostrazione
Durch die Definition der Arbeit, die durch die elektrische Kraft $W_{A \to B} = q_0 \displaystyle\int_\gamma \vec{E} \cdot d\vec{\ell}$ und durch die Definition des Potentials $W_{A \to B} = q_0\,(V_A - V_B)$ durchgeführt wird. Die beiden Ausdrücke zu kreuzen und durch $q_0$ zu teilen, gibt den Anspruch. Das Ergebnis hängt nicht von $\gamma$ ab, da die Durchblutung des elektrostatischen Feldes Null ist.
:::
::::

::::teorema{#potenziale-campo-uniforme titolo="Potentialdifferenz in einem einheitlichen Bereich"}
In einem homogenen Feld $\vec{E}$ gilt für zwei Punkte $A$ und $B$ die folgende Relation:
$$
V_B - V_A = -\vec{E} \cdot \overrightarrow{AB} = -E\, d ,
$$
wobei $d$ die Projektion der Verschiebung von $A$ auf $B$ in die Richtung von $\vec{E}$ ist, wenn sie in dieselbe Richtung wie das Feld verläuft. Das Potential sinkt linear entlang der Feldlinien und bleibt in den Richtungen senkrecht zum Feld konstant. Zum Beispiel ist zwischen zwei flachen parallelen Platten ein Abstand $d = 5{,}0\,\mathrm{mm}$ auseinander mit einer möglichen Differenz von $200\,\mathrm{V}$ das Feld, gleichmäßig, wenn Randeffekte vernachlässigbar sind, $E = \dfrac{\Delta V}{d} = 4{,}0 \cdot 10^4\,\mathrm{V/m}$.

::grafico{assi=0 uguale=1 linee="0,0 0,4.5;6,0 6,4.5" vettori="0.4,0.4,1.6,0.4;0.4,2.2,1.6,2.2,E;0.4,4,1.6,4;4.3,0.4,5.5,0.4;4.3,4,5.5,4" segmenti="1.5,1.2,4.5,3.4;1.5,1.2,4.5,1.2;4.5,1.2,4.5,3.4" punti="1.5,1.2,pieno,A;4.5,3.4,pieno,B" etichette="3,0.85,d;-0.35,2.25,+;6.3,2.25,−" xmin=-0.6 xmax=6.6 ymin=-0.3 ymax=4.8 titolo="Im homogenen Feld zwischen zwei Platten zählt nur die Projektion $d$ der Verschiebung $\overrightarrow{AB}$ auf die Feldrichtung und es gilt $V_B - V_A = -E d$"}

:::dimostrazione
Wählen Sie als Kurve das Segment von $A$ bis $B$. Das Feld ist konstant, so dass es aus dem integralen und
$$
\int_{AB} \vec{E} \cdot d\vec{\ell} = \vec{E} \cdot \int_{AB} d\vec{\ell} = \vec{E} \cdot \overrightarrow{AB} = E\, d ,
$$
weil das Skalarprodukt die Größe von $\vec{E}$ mal die Projektion von $\overrightarrow{AB}$ auf die Richtung des Feldes ist. Der Anspruch ergibt sich aus dem Satz über mögliche Differenz und Feld.
:::
::::

:::definizione{#elettronvolt titolo="Elektronenvolt"}
Die **Elektronvolt** ist die Arbeit, die das Feld auf einer Ladung $e$ leistet, wenn es einen möglichen Unterschied von $1\,\mathrm{V}$ in Richtung niedrigerer Potentiale durchquert,
$$
1\,\mathrm{eV} = 1{,}60 \cdot 10^{-19}\,\mathrm{C} \cdot 1\,\mathrm{V} = 1{,}60 \cdot 10^{-19}\,\mathrm{J} .
$$
Der Elektronvolt ist eine Einheit der Energie, während der Volt die Einheit des Potentials ist. Es wird für die Energien von Elektronen, Ionen und Kernen verwendet, die in Joule sehr kleine Zahlen sind: ein Elektron beschleunigt aus der Ruhe durch einen möglichen Unterschied von $2{,}0\,\mathrm{kV}$ erwirbt die kinetische Energie $2{,}0\,\mathrm{keV} = 3{,}2 \cdot 10^{-16}\,\mathrm{J}$, und die potentielle Energie des Wasserstoffatoms ist etwa $-27\,\mathrm{eV}$.
:::

## Potenzial von Punktladungen

::::teorema{#potenziale-carica-puntiforme titolo="Potenzial einer Punktladung"}
Das Potential einer Punktladung $Q$ in der Entfernung $r$, mit $V = 0$ in der unendlichen Entfernung, ist
$$
V(r) = \frac{kQ}{r} .
$$
Das Potential hat das Vorzeichen $Q$ und sein Absolutwert sinkt als $\dfrac{1}{r}$ langsamer als der Betrag der Feldstärke, das als $\dfrac{1}{r^2}$ abnimmt. Bei $30\,\mathrm{cm}$ von einer Ladung von $2{,}0\,\mathrm{nC}$ beträgt das Potential beispielsweise $V = \dfrac{8{,}99 \cdot 10^9 \cdot 2{,}0 \cdot 10^{-9}}{0{,}30}\,\mathrm{V} \approx 60\,\mathrm{V}$.

:::dimostrazione
Nach der Formel für die potentielle Energie von zwei Punktladungen hat eine Prüfladung $q_0$ in der Entfernung $r$ von $Q$ potentielle Energie $U = \dfrac{kQq_0}{r}$. Durch die Definition des Potentials teilt man sich durch $q_0$ und erhält $V = \dfrac{kQ}{r}$.
:::
::::

::::teorema{#sovrapposizione-potenziale titolo="Potential eines Ladungssystems"}
Das Potential, das in einer Nummer $P$ durch die Punktladung $Q_1, \dots, Q_n$ in den Entfernungen $r_1, \dots, r_n$ von $P$ erzeugt wird, ist die Summe der Potentiale der einzelnen Ladungen.
$$
V(P) = \sum_{i=1}^{n} \frac{k Q_i}{r_i} .
$$
Die Summe ist eine Summe von Skalarn, also erfordert sie keine Zersetzung von Vektoren in Komponenten, und aus diesem Grund ist das Potential leichter zu berechnen als das Feld. Am Mittelpunkt zwischen zwei Ladungen $+q$ und $-q$ liegt das Potential bei Null, da die beiden Terme gegenüber liegen, während das Feld nicht Null ist, weil die beiden Felder die gleiche Richtung haben. Das Potential an einem Punkt misst die externe Arbeit pro Stückladung, die benötigt wird, um eine Ladung langsam aus der Unendlichkeit heraus zu bringen, das Feld misst die Kraft pro Stückladung an diesem Punkt.

:::dimostrazione
Nach dem Überlagerungsprinzip ist das Feld $\vec{E} = \sum_i \vec{E}_i$. Durch die Beziehung zwischen möglicher Differenz und Feld, mit dem Bezug auf Unendlichkeit,
$$
V(P) = \int_P^{\infty} \vec{E} \cdot d\vec{\ell} = \sum_{i=1}^{n} \int_P^{\infty} \vec{E}_i \cdot d\vec{\ell} = \sum_{i=1}^{n} \frac{k Q_i}{r_i} ,
$$
wenn der letzte Schritt das Potential einer Punktladung für jeden Term nutzt.
:::
::::

::::teorema{#potenziale-dipolo titolo="Potential eines Dipols in großer Entfernung"}
Ein Dipol besteht aus den Ladungen $+q$ und $-q$ im Abstand von $d$, mit Dipolmoment $\vec{p}$ des Betrags $p = qd$, das von der negativen bis zum positiven Ladung geleitet wird. $P$ in der Entfernung $r$ vom Zentrum des Dipols, mit $r$ viel größer als $d$, und so, dass das Segment von der Mitte zu $P$ macht den Winkel $\theta$ mit $\vec{p}$, das Potential ist
$$
V \approx \frac{k\, p \cos\theta}{r^2} .
$$
Das Potential ist auf der Ebene senkrecht zum Dipol durch seine Mitte, wo $\theta = 90^\circ$, und es sinkt als $\dfrac{1}{r^2}$, schneller als die einer Punktladung, weil in großer Entfernung die Beiträge der beiden Ladungen fast stornieren.

::grafico{assi=0 uguale=1 linee="-1.13,-0.59 -1.23,-0.57 -1.32,-0.53 -1.40,-0.48 -1.47,-0.41 -1.53,-0.34 -1.57,-0.26 -1.61,-0.17 -1.63,-0.06 -1.63,0.06 -1.61,0.17 -1.57,0.27 -1.52,0.35 -1.46,0.42 -1.39,0.48 -1.32,0.53 -1.22,0.57 -1.12,0.59 -0.99,0.59 -0.88,0.57 -0.79,0.54 -0.71,0.49 -0.64,0.43 -0.58,0.36 -0.53,0.27 -0.49,0.18 -0.47,0.07 -0.47,-0.04 -0.49,-0.16 -0.52,-0.25 -0.57,-0.34 -0.62,-0.41 -0.69,-0.47 -0.77,-0.53 -0.86,-0.57 -0.96,-0.59 -1.09,-0.60 -1.13,-0.59;-1.24,-0.96 -1.40,-0.93 -1.55,-0.87 -1.67,-0.80 -1.78,-0.71 -1.88,-0.60 -1.96,-0.48 -2.02,-0.34 -2.06,-0.19 -2.08,-0.01 -2.07,0.17 -2.03,0.33 -1.96,0.47 -1.89,0.59 -1.79,0.70 -1.68,0.79 -1.56,0.87 -1.42,0.92 -1.25,0.96 -1.06,0.96 -0.90,0.93 -0.76,0.87 -0.64,0.79 -0.53,0.69 -0.44,0.58 -0.37,0.45 -0.32,0.31 -0.29,0.14 -0.28,-0.05 -0.30,-0.23 -0.34,-0.38 -0.41,-0.52 -0.49,-0.64 -0.58,-0.74 -0.69,-0.83 -0.83,-0.90 -0.98,-0.95 -1.16,-0.96 -1.24,-0.96;-1.47,-1.47 -1.72,-1.43 -1.94,-1.35 -2.13,-1.24 -2.30,-1.10 -2.44,-0.95 -2.56,-0.77 -2.66,-0.57 -2.73,-0.34 -2.77,-0.07 -2.75,0.22 -2.70,0.46 -2.61,0.68 -2.50,0.87 -2.37,1.03 -2.21,1.18 -2.03,1.30 -1.83,1.39 -1.59,1.46 -1.31,1.47 -1.06,1.43 -0.84,1.34 -0.66,1.23 -0.50,1.08 -0.38,0.91 -0.27,0.71 -0.20,0.48 -0.16,0.23 -0.15,-0.06 -0.17,-0.33 -0.23,-0.58 -0.31,-0.79 -0.42,-0.98 -0.56,-1.14 -0.73,-1.28 -0.92,-1.38 -1.15,-1.45 -1.43,-1.47 -1.47,-1.47;1.30,-1.47 1.58,-1.46 1.82,-1.40 2.03,-1.30 2.21,-1.18 2.36,-1.04 2.50,-0.87 2.61,-0.68 2.70,-0.47 2.75,-0.23 2.77,0.06 2.73,0.33 2.66,0.56 2.57,0.76 2.45,0.94 2.30,1.10 2.14,1.23 1.95,1.34 1.73,1.42 1.47,1.47 1.20,1.46 0.96,1.40 0.76,1.30 0.59,1.17 0.44,1.01 0.33,0.83 0.24,0.62 0.18,0.38 0.15,0.11 0.15,-0.18 0.19,-0.44 0.26,-0.67 0.36,-0.88 0.48,-1.06 0.63,-1.21 0.81,-1.33 1.02,-1.42 1.27,-1.47 1.30,-1.47;1.07,-0.96 1.26,-0.96 1.43,-0.92 1.57,-0.86 1.69,-0.78 1.80,-0.69 1.89,-0.58 1.97,-0.46 2.03,-0.32 2.07,-0.16 2.08,0.02 2.06,0.20 2.02,0.35 1.95,0.49 1.87,0.61 1.78,0.71 1.67,0.80 1.54,0.88 1.40,0.93 1.23,0.96 1.04,0.96 0.88,0.92 0.74,0.86 0.62,0.78 0.52,0.68 0.43,0.56 0.36,0.43 0.31,0.28 0.28,0.11 0.28,-0.08 0.30,-0.25 0.35,-0.40 0.42,-0.54 0.50,-0.66 0.60,-0.76 0.71,-0.84 0.85,-0.91 1.00,-0.95 1.07,-0.96;0.96,-0.59 1.09,-0.60 1.20,-0.58 1.30,-0.54 1.38,-0.49 1.45,-0.43 1.51,-0.37 1.56,-0.29 1.60,-0.20 1.63,-0.09 1.63,0.03 1.62,0.14 1.58,0.24 1.54,0.32 1.48,0.40 1.42,0.46 1.34,0.52 1.25,0.56 1.15,0.59 1.03,0.60 0.91,0.58 0.82,0.55 0.73,0.50 0.66,0.45 0.60,0.38 0.55,0.30 0.50,0.21 0.48,0.11 0.47,-0.01 0.48,-0.12 0.51,-0.22 0.55,-0.31 0.61,-0.39 0.67,-0.46 0.74,-0.51 0.83,-0.55 0.93,-0.59 0.96,-0.59" segmenti="0,-3,0,3" punti="1,0,pieno;-1,0,pieno" etichette="0.15,2.6,V = 0;0.85,0.18,+q;-1.2,0.18,−q" xmin=-4.5 xmax=4.5 ymin=-3 ymax=3 titolo="Äquipotenziallinien in der Dipolebene umschließen die Ladungen mit entgegengesetzten Potenzialen an symmetrischen Stellen. Auf der Symmetrieebene verschwindet das Potenzial"}

:::dimostrazione
$r_+$ und $r_-$ sind die Entfernungen von $P$ von den Ladungen $+q$ und $-q$. Nach der Formel für das Potential eines Ladungssystems
$$
V = kq \left( \frac{1}{r_+} - \frac{1}{r_-} \right) = kq\, \frac{r_- - r_+}{r_+\, r_-} .
$$
Wenn $r$ viel größer ist als $d$, sind die Segmente von $P$ zu den beiden Ladungen fast parallel; der Unterschied $r_- - r_+$ ist ungefähr die Projektion des Segments der Länge $d$ auf die Richtung von $P$, das heißt, $d\cos\theta$, und das Produkt $r_+ r_-$ ist ungefähr $r^2$. Ersetzen Sie $V \approx \dfrac{kqd\cos\theta}{r^2} = \dfrac{kp\cos\theta}{r^2}$.
:::
::::

## Potenzial kontinuierlicher Ladungsverteilungen

:::osservazione{#potenziale-distribuzione-continua titolo="Potential für eine kontinuierliche Verteilung"}
Man zerlegt die Ladungsverteilung in Ladungselemente $dq$, die so klein sind, dass man sie als Punktladungen behandeln kann. Ein Element im Abstand $r$ vom Punkt $P$ liefert den Beitrag $\dfrac{k\,dq}{r}$. Wie beim Potential eines Systems von Punktladungen ist das Gesamtpotential die Summe der Einzelbeiträge. Im Grenzübergang erhält man
$$
V(P) = k \int \frac{dq}{r} ,
$$
mit $dq = \lambda\, d\ell$ für eine Linienverteilung, $dq = \sigma\, dA$ für eine Oberflächenverteilung und $dq = \rho\, d\tau$ für eine Volumenverteilung, wobei $d\tau$ das Volumenelement ist. Der Integrand ist ein Skalar, so dass die Berechnung der Komponenten für das Feld benötigt wird vermieden; für mehrere Integrale, siehe das Thema über Doppel-und Dreifach-Integrale in Mathematische Analyse 2. Die Formel nimmt $V = 0$ an der Unendlichkeit an, und daher gilt sie für die Verteilungen, die in einem begrenzten Gebiet enthalten sind.
:::

::::teorema{#potenziale-anello titolo="Potential eines Rings auf der Achse"}
Ein dünner Ring mit Radius $R$ bringt die gleichmäßig verteilte Ladung $Q$. Bei einem Punkt $P$ auf der Achse des Rings in der Entfernung $x$ vom Zentrum ist das Potential
$$
V(x) = \frac{kQ}{\sqrt{R^2 + x^2}} .
$$
Das Potential ist in der Mitte, wo es $\dfrac{kQ}{R}$ entspricht, und für $x$ viel größer als $R$ neigt es zu $\dfrac{kQ}{|x|}$, dem Potential einer Punktladung. Zum Beispiel beträgt $R = 5{,}0\,\mathrm{cm}$ und $Q = 10\,\mathrm{nC}$ das Potential in der Mitte $\dfrac{8{,}99 \cdot 10^9 \cdot 1{,}0 \cdot 10^{-8}}{0{,}050}\,\mathrm{V} \approx 1{,}8\,\mathrm{kV}$.

::grafico{assi=0 uguale=1 curve="0.35*cos(t),2*sin(t),0,6.29" linee="-1,0 5.6,0" segmenti="0,2,4,0;0,0,0,2" punti="0,2,pieno,dq;4,0,pieno,P;0,0,pieno" etichette="-0.45,1,R;2,-0.35,x;2.25,1.35,r" xmin=-1.2 xmax=5.8 ymin=-2.4 ymax=2.6 titolo="Jedes Ringelement $dq$ hat von $P$ denselben Abstand $r = \sqrt{R^2 + x^2}$. Daher ist das Potenzial in $P$ gleich $\dfrac{kQ}{r}$"}

:::dimostrazione
Nach der Formel für das Potential einer kontinuierlichen Verteilung $V = k \displaystyle\int \frac{dq}{r}$. Jedes Element $dq$ des Rings ist $P$ von der gleichen Länge $r = \sqrt{R^2 + x^2}$ für das Theorem von Pythagora im Rechteckdreieck mit $R$ und $x$ Katheten. Der Nenner ist konstant und kommt aus dem Integral, daher
$$
V = \frac{k}{\sqrt{R^2 + x^2}} \int dq = \frac{kQ}{\sqrt{R^2 + x^2}} .
$$
:::
::::

::::teorema{#potenziale-disco titolo="Potential einer Platte auf der Achse"}
Eine dünne Scheibe mit Radius $R$ bringt eine gleichmäßig verteilte Ladung mit einer Oberflächendichte von $\sigma$. An einem Punkt auf der Achse der Scheibe in der Entfernung $x > 0$ vom Zentrum ist das Potential
$$
V(x) = \frac{\sigma}{2\varepsilon_0} \left( \sqrt{R^2 + x^2} - x \right) .
$$
In der Mitte der Scheibe ist das Potential $\dfrac{\sigma R}{2\varepsilon_0}$. Für $x$ viel größer als $R$ hat man $\sqrt{R^2 + x^2} - x = \dfrac{R^2}{\sqrt{R^2 + x^2} + x} \approx \dfrac{R^2}{2x}$, also $V \approx \dfrac{\sigma \pi R^2}{4\pi\varepsilon_0\, x} = \dfrac{kQ}{x}$, mit $Q = \sigma \pi R^2$ die Ladung der Scheibe, wie für eine Punktladung.

:::dimostrazione
Die Scheibe ist in konzentrische Ringe mit Radius $s$ und Breite $ds$ unterteilt; der Ring hat eine Fläche von $2\pi s\, ds$ und lädt $dq = 2\pi\sigma s\, ds$ auf. Mit der Formel für das Potential eines Rings auf seiner Achse ist sein Beitrag $\dfrac{k\, dq}{\sqrt{s^2 + x^2}}$, so
$$
\begin{aligned}
V &= \int_0^R \frac{2\pi k \sigma\, s}{\sqrt{s^2 + x^2}}\, ds \\[6pt]
&= 2\pi k \sigma \left[ \sqrt{s^2 + x^2} \right]_0^R \\[6pt]
&= \frac{\sigma}{2\varepsilon_0} \left( \sqrt{R^2 + x^2} - x \right) ,
\end{aligned}
$$
bei denen $2\pi k = \dfrac{2\pi}{4\pi\varepsilon_0} = \dfrac{1}{2\varepsilon_0}$ und $\sqrt{x^2} = x$ für $x > 0$ verwendet wurden.
:::
::::

:::richiamo{titolo="Bereich einer Symmetrieverteilung in der Kugel"}
Für eine Ladung $Q$, die mit kugelförmiger Symmetrie in einer Kugel mit Radius $R$ verteilt wird, ist das Feld radial und, im Abstand $r$ vom Zentrum, gleich $E = \dfrac{kQ}{r^2}$ für $r \geq R$. Im Inneren, für $r < R$, ist das Feld Null, wenn die Ladung auf einer dünnen sphärischen Schale liegt und entspricht $E = \dfrac{kQ\,r}{R^3}$, wenn die Ladung gleichmäßig über das Volumen verteilt ist (siehe das Thema über elektrischen Fluss und Gauß's Gesetz).
:::

::::teorema{#potenziale-sfera titolo="Potential einer geladenen Kugel"}
Eine Ladung $Q$ ist mit Kugelsymmetrie in eine Kugel mit Radius $R$ verteilt. Außen, für $r \geq R$, ist das Potential das einer Punktladung, die in der Mitte, $V(r) = \dfrac{kQ}{r}$ platziert wird. Innen:

- bei einer dünnen Kugelschale ist das Potential konstant, $V(r) = \dfrac{kQ}{R}$;
- für eine Kugel, die gleichmäßig in ihrem gesamten Volumen aufgeladen wird
$$
V(r) = \frac{kQ\,(3R^2 - r^2)}{2R^3} .
$$

Im zweiten Fall liegt das Potential in der Mitte $\dfrac{3}{2}$ des Potentials an der Oberfläche. In beiden Fällen ist $V$ kontinuierlich bei $r = R$, während das Feld der Schale an der Oberfläche diskontinuierlich ist.

::grafico{f="x<1 ? (3-x^2)/2 : 1/x;x<1 ? x : 1/x^2" segmenti="1,0,1,1.5" etichette="1.05,1.62,R" xmin=0 xmax=4 ymin=0 ymax=1.8 nomi="r,V  E" legenda="V(r);E(r)" titolo="Potenzial und Feld einer gleichmäßig geladenen Kugel mit $R = 1$ und $\dfrac{kQ}{R} = 1$ und dem Feld in Einheiten von $\dfrac{kQ}{R^2}$. Im Zentrum ist das Potenzial maximal und das Feld null"}

:::dimostrazione
Das Feld ist radial, also integriert man sich entlang eines Radius und, durch die Beziehung zwischen möglicher Differenz und Feld, $V(r) = \displaystyle\int_r^{\infty} E(s)\, ds$. Für $r \geq R$ gilt $V(r) = \displaystyle\int_r^{\infty} \frac{kQ}{s^2}\, ds = \frac{kQ}{r}$. Für $r < R$ wird das Integral mit $r = R$ geteilt:
$$
V(r) = V(R) + \int_r^R E(s)\, ds = \frac{kQ}{R} + \int_r^R E(s)\, ds .
$$
Für die Schale ist das Innenfeld Null, also $V(r) = \dfrac{kQ}{R}$. Für die gleichmäßig geladene Kugel
$$
V(r) = \frac{kQ}{R} + \frac{kQ}{R^3} \cdot \frac{R^2 - r^2}{2} = \frac{kQ\,(3R^2 - r^2)}{2R^3} .
$$
:::
::::

::::teorema{#potenziale-filo-infinito titolo="Potentialdifferenz im Bereich eines unendlichen Drahtes"}
Ein unendlicher gerader Draht trägt eine gleichmäßig verteilte Ladung mit linearer Dichte $\lambda$. Für zwei Punkte bei den Entfernungen $r_A$ und $r_B$ vom Draht
$$
V_B - V_A = \frac{\lambda}{2\pi\varepsilon_0} \ln \frac{r_A}{r_B} .
$$
Das Potential kann nicht in Unendlichkeit auf Null gesetzt werden, denn für $r_B \to +\infty$ divergiert der Logarithmus; die Ladung des Drahtes erstreckt sich tatsächlich bis in die Unendlichkeit. Man wählt dann $V = 0$ in einer endlichen Entfernung $r_0$ und erhält $V(r) = \dfrac{\lambda}{2\pi\varepsilon_0} \ln \dfrac{r_0}{r}$. Für $\lambda = 10\,\mathrm{nC/m}$ ist der Unterschied zwischen dem Potential bei $1{,}0\,\mathrm{cm}$ und dem bei $10\,\mathrm{cm}$ aus dem Draht $2k\lambda \ln 10 \approx 4{,}1 \cdot 10^2\,\mathrm{V}$.

:::dimostrazione
Nach Gauss' Gesetz ist das Feld des Drahtes radial und gleich $E = \dfrac{\lambda}{2\pi\varepsilon_0\, r}$ (siehe das Thema über elektrischen Fluss und Gauß' Gesetz). Integration entlang eines Radius, durch die Beziehung zwischen möglicher Differenz und Feld
$$
V_B - V_A = -\int_{r_A}^{r_B} \frac{\lambda}{2\pi\varepsilon_0\, r}\, dr = -\frac{\lambda}{2\pi\varepsilon_0} \ln \frac{r_B}{r_A} = \frac{\lambda}{2\pi\varepsilon_0} \ln \frac{r_A}{r_B} .
$$
:::
::::

## Äquipotenzialflächen

:::definizione{#superfici-equipotenziali titolo="Äquipotenzialflächen"}
Eine **equipotentielle Oberfläche** ist die Menge von Punkten, bei denen das Potential einen zugewiesenen Wert $V_0$ hat, d. h. die Fläche mit Gleichung $V(x, y, z) = V_0$. Für eine Punktladung sind die geräteischen Oberflächen mit der Ladung konzentrische Kugeln, für ein homogenes Feld sind sie senkrecht zum Feld. Die Arbeit des Feldes auf einer Ladung, die sich zwischen zwei Punkten derselben gerätetechnischen Oberfläche bewegt, ist Null, weil $W = -q\,\Delta V$ und $\Delta V = 0$.

::grafico{assi=0 uguale=1 curve="cos(t),sin(t),0,6.29;1.5*cos(t),1.5*sin(t),0,6.29;3*cos(t),3*sin(t),0,6.29" vettori="0.3,0,3.7,0;0,0.3,0,3.7;-0.3,0,-3.7,0;0,-0.3,0,-3.7;0.21,0.21,2.62,2.62,E;-0.21,0.21,-2.62,2.62;-0.21,-0.21,-2.62,-2.62;0.21,-0.21,2.62,-2.62" punti="0,0,pieno,+Q" etichette="0.68,-1.02,V₁;0.62,-1.66,V₂;2.98,-1.1,V₃" xmin=-4 xmax=4 ymin=-4 ymax=4 legenda=0 titolo="Äquipotenzialflächen einer positiven Ladung mit gleichen Potenzialdifferenzen, $V_1 = 3V_3$ und $V_2 = 2V_3$. Bei schwächerem Feld liegen die Kugelflächen weiter auseinander. Die Feldlinien schneiden sie senkrecht"}

:::

::::teorema{#campo-perpendicolare-equipotenziali titolo="Feld und quarantänemäßige Flächen"}
An jedem Punkt ist das elektrostatische Feld senkrecht zur gerätetechnischen Oberfläche durch diesen Punkt und richtet sich auf abnehmende Potentiale. Wenn zwei nahegelegene gerätebezogene Flächen sich um $\Delta V$ unterscheiden und einen Abstand von $\Delta s$ voneinander haben, ist der Betrag der Feldstärke zwischen ihnen ungefähr
$$
E \approx \frac{|\Delta V|}{\Delta s} .
$$
Das Feld ist daher stärker, wenn die geräteseitigen Flächen mit gleichen möglichen Schritten näher zusammen sind. Feldlinien und ausstattungsbezogene Flächen werden zusammengezogen: Sobald eine Familie bekannt ist, wird die andere senkrecht zu ihr gezogen.

:::dimostrazione
Durch die Beziehung zwischen möglicher Differenz und Feld erzeugt eine unendliche Verschiebung $d\vec{\ell}$ die Veränderung $dV = -\vec{E} \cdot d\vec{\ell}$. Wenn $d\vec{\ell}$ tangential auf die geräteseitige Oberfläche ist, $dV = 0$ und damit $\vec{E} \cdot d\vec{\ell} = 0$; das Feld ist senkrecht zu jeder tangentialen Richtung, das heißt, zur Oberfläche. Wenn $d\vec{\ell}$ in die gleiche Richtung wie $\vec{E}$, $dV = -E\, d\ell < 0$ ist, sinkt das Potential in die Richtung des Feldes. Schließlich sind entlang der Normalen die beiden Oberflächen einen Abstand $\Delta s$ voneinander und $|\Delta V| \approx E\, \Delta s$, von dem die Schätzung der Größe folgt.
:::
::::

## Elektrisches Feld als negativer Potenzialgradient

:::richiamo{titolo="Gradient"}
Der Gradient einer differenzierbaren Funktion $f(x, y, z)$ ist der Vektor $\nabla f = \left( \dfrac{\partial f}{\partial x}, \dfrac{\partial f}{\partial y}, \dfrac{\partial f}{\partial z} \right)$ und der Differentialwert $f$ $df = \nabla f \cdot d\vec{r}$. Der Gradient ist senkrecht zu den Level-Sets von $f$ und weist auf steigende Werte hin. Siehe dazu das Argument der Differenzberechnung in mehreren Variablen der Analyse 2.
:::

::::teorema{#campo-gradiente-potenziale titolo="Elektrisches Feld als negativer Potenzialgradient"}
Wenn das Potential $V$ differenzierbar ist, ist das elektrostatische Feld
$$
\vec{E} = -\nabla V , \qquad \text{also} \qquad E_x = -\frac{\partial V}{\partial x} , \quad E_y = -\frac{\partial V}{\partial y} , \quad E_z = -\frac{\partial V}{\partial z} .
$$
Wenn $V$ nur von der Entfernung $r$ von einem Zentrum abhängt, ist das Feld mit Bauteil $E_r = -\dfrac{dV}{dr}$ radial. Das Theorem ermöglicht es, zunächst das Potential, das eine Summe von Skalarn ist, und dann das Feld mit einer Differenzierung zu berechnen. Zum Beispiel erhält man aus dem Potential eines Rings auf seiner Achse
$$
E_x = -\frac{d}{dx}\, \frac{kQ}{\sqrt{R^2 + x^2}} = \frac{kQ\, x}{(R^2 + x^2)^{\frac{3}{2}}} ,
$$
welches das Feld des Rings ist, das durch Integration in das Thema auf dem elektrischen Feld abgeleitet wird.

:::dimostrazione
Durch die Beziehung zwischen möglicher Differenz und Feld, die auf eine unendliche Verschiebung $d\vec{r}$ angewendet wird, beträgt die Veränderung des Potentials $dV = -\vec{E} \cdot d\vec{r}$. $V$ ist dagegen unterschiedsfähig, also $dV = \nabla V \cdot d\vec{r}$. Die Äquationszahl gibt $(\vec{E} + \nabla V) \cdot d\vec{r} = 0$ für jeden $d\vec{r}$ und ein Vektor, dessen Skalarprodukt bei jedem Vektor Null ist, ist der Nullvektor; daher $\vec{E} = -\nabla V$.
:::
::::

:::esempio{titolo="Feld mit einem zugewiesenen Potential"}
In einer ladungsfreien Region liegt das Potential bei $V(x, y) = a\,(x^2 - y^2)$ mit $a = 40\,\mathrm{V/m^2}$. Durch die Formel für das Feld als Gradient des Potentials
$$
E_x = -\frac{\partial V}{\partial x} = -2ax , \qquad E_y = -\frac{\partial V}{\partial y} = 2ay .
$$
An der Stelle mit Koordinaten $(1{,}0\,\mathrm{m};\ 0{,}50\,\mathrm{m})$ hat man $\vec{E} = (-80\,\hat{\imath} + 40\,\hat{\jmath})\,\mathrm{V/m}$, mit der Magnitude $\sqrt{80^2 + 40^2}\,\mathrm{V/m} \approx 89\,\mathrm{V/m}$. Die ausstattungsbezogenen Linien $x^2 - y^2 = \text{konstant}$ sind Hyperbolas, und das Feld ist senkrecht zu ihnen an jedem Punkt.
:::

## Energie eines Ladungssystems

::::teorema{#energia-sistema-cariche titolo="Elektrostatische Energie eines Ladungssystems"}
Die elektrostatische Potentialenergie eines Punktsystems lädt $q_1, \dots, q_n$, mit $r_{ij}$ der Abstand zwischen $q_i$ und $q_j$, ist die Summe der Beiträge aller Paare, die jeweils einmal gezählt werden:
$$
U = \sum_{i < j} \frac{k\, q_i q_j}{r_{ij}} .
$$
Die Nummer $U$ ist die externe Arbeit, die benötigt wird, um das System zusammenzubauen, indem die Ladungen eins nach dem anderen aus der Unendlichkeit mit vernachlässigbarer Geschwindigkeit gebracht werden; $-U$ ist die externe Arbeit, die benötigt wird, um sie wieder in unendliche Entfernungen zu trennen. Zum Beispiel für die Ladungen $+q$, $+q$, $-q$ an den Eckpunkten eines gleichseitigen Dreiecks der Seite $a$ gibt es drei Paare und $U = \dfrac{kq^2}{a}(1 - 1 - 1) = -\dfrac{kq^2}{a}$; mit $q = 1{,}0\,\mu\mathrm{C}$ und $a = 3{,}0\,\mathrm{cm}$ erhält man $U \approx -0{,}30\,\mathrm{J}$.

::grafico{assi=0 uguale=1 linee="0,0 4,0 2,3.464 0,0" punti="0,0,pieno,q₁;4,0,pieno,q₂;2,3.464,pieno,q₃" etichette="1.9,-0.4,r₁₂;0.55,1.85,r₁₃;3.05,1.85,r₂₃" xmin=-0.8 xmax=4.8 ymin=-0.8 ymax=4 titolo="Drei Ladungen mit den Abständen $r_{12}$, $r_{13}$ und $r_{23}$. Jedes Paar liefert einen Term zur Gesamtenergie"}

:::dimostrazione
Bringen Sie $q_1$ von Unendlichkeit zu seiner Position: es gibt keine anderen Ladungen, also gibt es kein Feld und die externe Arbeit ist Null. Dann bringen $q_2$: die Ladung bewegt sich im Feld von $q_1$, und die externe Arbeit, im Gegensatz zu der Arbeit durch das Feld durchgeführt, weil die kinetische Energie Null bleibt, ist $q_2 V_1 = \dfrac{k q_1 q_2}{r_{12}}$, wo $V_1$ ist das Potential von $q_1$ an der endgültigen Position von $q_2$. Die Ladung $q_3$ bewegt sich im Feld $q_1$ und $q_2$, also nach der Formel für das Potential eines Ladungssystems ist die externe Arbeit $q_3 \left( \dfrac{k q_1}{r_{13}} + \dfrac{k q_2}{r_{23}} \right)$. Die Ladung $q_j$ trägt weiterhin jeweils eine Laufzeit für jede Ladung $q_i$ bei, wobei $i < j$ bereits vorhanden ist, und die Summe aller Werke ist der Anspruch.
:::
::::

:::osservazione{#energia-come-somma-potenziali titolo="Energie als Summe von Ladungen für potenzielle"}
Wenn $V_i$ das Potential an der Position von $q_i$ ist, die durch alle *anderen* Ladungen erzeugt wird, kann die Energie des Systems geschrieben werden
$$
U = \frac{1}{2} \sum_{i=1}^{n} q_i V_i .
$$
Tatsächlich enthält die Summe $\sum_i q_i V_i$ jedes Paar zweimal, einmal als $q_i \dfrac{k q_j}{r_{ij}}$ und einmal als $q_j \dfrac{k q_i}{r_{ij}}$, und der Faktor $\dfrac{1}{2}$ zählt es nur einmal. Für eine kontinuierliche Verteilung wird das System durch Nachschub nach und nach zusammengebaut. Für eine kugelförmige Schale mit Radius $R$, die bereits die Ladung $q$ trägt, ist das Potential an der Oberfläche $\dfrac{kq}{R}$, und die Ladung $dq$ aus der Unendlichkeit zu bringen, erfordert die Arbeit $\dfrac{kq}{R}\,dq$; daher ist die Energie einer Schale mit Ladung $Q$
$$
U = \int_0^Q \frac{kq}{R}\, dq = \frac{kQ^2}{2R} = \frac{1}{2} Q V .
$$
Für die Energie, die in Kondensatoren und im elektrischen Feld gespeichert wird, siehe das Thema Leiter, Kondensatoren und Dielektrik.
:::

## Bewegung von Ladungen und Energieerhaltung

:::richiamo{titolo="Arbeitssatz"}
Die Gesamtarbeit der Kräfte, die auf eine Punktmasse $m$ wirken, die von $A$ bis $B$ geht, entspricht der Veränderung ihrer kinetischen Energie, $W_{\text{ges}} = \dfrac{1}{2} m v_B^2 - \dfrac{1}{2} m v_A^2$ (siehe das Thema Arbeit und Energie).
:::

::::teorema{#conservazione-energia-cariche titolo="Energiespeicherung für eine Ladung in einem elektrostatischen Feld"}
Betrachten Sie ein Teilchen der Masse $m$ und Ladung $q$ nur der Kraft eines elektrostatischen Feldes unterliegen, mit vernachlässigbarem Gewicht. Dann wird die Summe der kinetischen Energie und der elektrischen Potentialenergie eingespart: für zwei Punkte $A$ und $B$ der Flugbahn
$$
\frac{1}{2} m v_A^2 + q V_A = \frac{1}{2} m v_B^2 + q V_B .
$$
Ein Teilchen, das von einem Stillstand aus in einen Unterschied des Absolutwerts $|\Delta V|$ gerät, in dem seine potentielle Energie abnimmt, erreicht die Geschwindigkeit
$$
v = \sqrt{\frac{2\, |q|\, |\Delta V|}{m}} .
$$
Ein Elektron, das von der Ruhe durch $100\,\mathrm{V}$ beschleunigt wird, erreicht beispielsweise $v = \sqrt{\dfrac{2 \cdot 1{,}60 \cdot 10^{-19} \cdot 100}{9{,}11 \cdot 10^{-31}}}\,\mathrm{m/s} \approx 5{,}9 \cdot 10^6\,\mathrm{m/s}$. Das Gewicht des Elektrons, etwa $9 \cdot 10^{-30}\,\mathrm{N}$, ist im Vergleich zu elektrischen Kräften wie $eE \approx 1{,}6 \cdot 10^{-17}\,\mathrm{N}$ in einem Feld von nur $100\,\mathrm{V/m}$ vernachlässigbar.

:::dimostrazione
Durch den Arbeitsenergiesatz entspricht die Arbeit der elektrischen Kraft, die die einzige Kraft ist, der Veränderung der kinetischen Energie, $W_{A \to B} = \dfrac{1}{2} m v_B^2 - \dfrac{1}{2} m v_A^2$. Durch die Definition des Potentials $W_{A \to B} = q\,(V_A - V_B)$. Die beiden Ausdrücke zu kreuzen und neu zu arrangieren, gibt den Anspruch. Mit $v_A = 0$ hat man $\dfrac{1}{2} m v_B^2 = q\,(V_A - V_B) = |q|\,|\Delta V|$, von dem die Formel für die Geschwindigkeit folgt.
:::
::::

:::osservazione{#distanza-minima-avvicinamento titolo="Kleinster Abstand bei Annäherung"}
Ein Teilchen der Ladung $q$ und kinetische Energie $K_0$, weit entfernt von einer festen Ladung $Q$ übereinstimmend, bewegt sich in Richtung $Q$ entlang der Linie, die sie verbindet. Die Kraft ist abstoßend, so dass das Teilchen verlangsamt, bis es an der **Entfernung des nächsten Ansatzes stoppt** $r_{\min}$ und dann zurück dreht. Durch die Erhaltung der Energie, mit $V = 0$ in der Unendlichkeit,
$$
K_0 = \frac{k\, q Q}{r_{\min}} \quad\Longrightarrow\quad r_{\min} = \frac{k\, q Q}{K_0} .
$$
Für ein Alphateilchen, von Ladung $2e$, mit $K_0 = 5{,}0\,\mathrm{MeV}$, gerichtet auf einen Goldkern der Ladung $79e$, die in Ruhe betrachtet wird, weil es viel massiver ist, erhält man $r_{\min} = \dfrac{8{,}99 \cdot 10^9 \cdot 158 \cdot (1{,}60 \cdot 10^{-19})^2}{5{,}0 \cdot 10^6 \cdot 1{,}60 \cdot 10^{-19}}\,\mathrm{m} \approx 4{,}5 \cdot 10^{-14}\,\mathrm{m}$.

::grafico{f="2/x;1" punti="2,1,pieno" segmenti="2,0,2,1" etichette="2.4,0.2,r min;5.3,1.15,K₀" xmin=0 xmax=6 ymin=0 ymax=3 nomi="r,U" legenda="U(r) = \dfrac{kqQ}{r};K_0" titolo="Das Teilchen kann sich nur dort befinden, wo $U(r) \leq K_0$ gilt. Die Gerade auf der Höhe $K_0$ schneidet die Potenzialkurve am Umkehrpunkt $r_{\min}$"}

:::
