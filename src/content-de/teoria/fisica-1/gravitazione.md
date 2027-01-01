---
titolo: "Gravitation"
sommario: "Das allgemeine Gravitationsgesetz, Gravitationsfeld und potentielle Energie, die Höhenabhängigkeit von g, Satelliten auf Kreisbahnen, Fluchtgeschwindigkeit und die Herleitung der Keplerschen Gesetze aus der Dynamik."
---

## Allgemeines Gravitationsgesetz

:::teorema{#legge-di-gravitazione-universale titolo="Allgemeines Gravitationsgesetz"}
Zwei Massenpunkte mit den Massen $m_1$ und $m_2$ im Abstand $r$ ziehen einander an. Die Kräfte wirken längs der Verbindungsgeraden und haben den Betrag
$$
F = G\,\frac{m_1 m_2}{r^2} ,
$$
$G = 6{,}67 \cdot 10^{-11}\,\mathrm{N\cdot m^2/kg^2}$ ist die **universale Gravitationskonstante**. In Vektorform, mit $\hat{u}_r$ der Einheitsvektor zeigt von $m_1$ in Richtung $m_2$, die Kraft, die $m_1$ übt auf $m_2$ ist
$$
\vec{F}_{12} = -\,G\,\frac{m_1 m_2}{r^2}\,\hat{u}_r ,
$$
und die Kraft, die $m_2$ auf $m_1$ ausübt, ist $\vec{F}_{21} = -\vec{F}_{12}$, in Übereinstimmung mit Newtons drittem Gesetz.

Es ist ein experimentelles Gesetz, das von Newton formuliert und im Labor von Cavendish mit der Torsionsbilanz verifiziert wurde, mit der der Wert $G$ erstmals gemessen wurde. Es wird verwendet, um die Kraft zwischen zwei Körpern zu berechnen, wenn ihre Größen klein sind im Vergleich zu ihrer Entfernung, und durch Überlagerung, die Kraft zwischen erweiterten Körpern. Zwei Personen von $70\,\mathrm{kg}$ und $60\,\mathrm{kg}$ bis $1{,}0\,\mathrm{m}$ entfernt ziehen sich mit einer Stärke von $6{,}67 \cdot 10^{-11} \cdot \dfrac{70 \cdot 60}{1{,}0^2}\,\mathrm{N} = 2{,}8 \cdot 10^{-7}\,\mathrm{N}$, weniger als ein Milliardstel des Gewichts jeder; Gravitation wird relevant *nur*, wenn mindestens eine der Massen astronomisch ist.
:::

:::osservazione{#accelerazione-della-luna titolo="Beschleunigung des Mondes"}
Die $\dfrac{1}{r^2}$ Abhängigkeit kann mit der Bewegung des Mondes überprüft werden. Der Mond kreist um die Erde, fast rund um den Radius $d = 3{,}84 \cdot 10^8\,\mathrm{m}$ in $T = 27{,}3$ Tage, so dass seine Beschleunigung centripeta ist
$$
a_L = \frac{4\pi^2 d}{T^2} = 2{,}72 \cdot 10^{-3}\,\mathrm{m/s^2} .
$$
Die Entfernung zwischen Erde und Mond beträgt etwa $60$ mal den Radius $R_T = 6{,}37 \cdot 10^6\,\mathrm{m}$ der Erde; wenn die Anziehungskraft der Erde als $\dfrac{1}{r^2}$ sinkt, ist die Gravitationsbeschleunigung $g_0 \left( \dfrac{R_T}{d} \right)^2 = 2{,}70 \cdot 10^{-3}\,\mathrm{m/s^2}$, wo $g_0 = 9{,}81\,\mathrm{m/s^2}$ der Wert an der Erdoberfläche ist. Die beiden Werte unterscheiden sich um etwa $1\%$, daher hält dieselbe Kraft, die Körper auf die Erde fallen lässt, den Mond im Orbit.
:::

:::teorema{#principio-di-sovrapposizione titolo="Überlappungsprinzip"}
Wenn eine Punktmasse $m$ mit den Punktmassen $m_1, \dots, m_n$ interagiert, ist die Gesamtgravitationskraft auf $m$ die Vektorsumme der Kräfte, die jede Masse allein ausüben würde:
$$
\vec{F} = \vec{F}_1 + \vec{F}_2 + \dots + \vec{F}_n .
$$
Es ist eine experimentelle Tatsache: Die Anwesenheit der anderen Massen ändert nicht die Kraft, die von jedem ausgeübt wird. Das Prinzip ermöglicht es, die Kraft aufgrund mehrerer Körper und durch die Aufteilung eines erweiterten Körpers in kleine Teile, die Kraft durch einen erweiterten Körper berechnen. Kräfte addieren als Vektoren, so dass in einem planaren Problem die Komponenten $F_x$ und $F_y$ separat hinzugefügt werden.

::grafico{vettori="0,0,1.94,0.485,F₁;0,0,0.6,1.8,F₂;0,0,2.54,2.29,F" segmenti="1.94,0.485,2.54,2.29;0.6,1.8,2.54,2.29" punti="0,0,pieno,m;4,1,pieno,m₁;1,3,pieno,m₂" xmin=-0.6 xmax=4.6 ymin=-0.6 ymax=3.4 uguale=1 titolo="Die Gesamtkraft von $m$ ist die Vektorsumme der Kräfte $\vec{F}_1$ und $\vec{F}_2$, die auf $m_1$ und $m_2$ gerichtet sind"}

:::

:::esempio{titolo="Sich ablösende Kräfte"}
Ein Massekörper $m = 1{,}0\,\mathrm{kg}$ ist in der Herkunft einer Achse $x$; eine Masse von $3{,}0\,\mathrm{kg}$ befindet sich in $x = 0{,}30\,\mathrm{m}$ und einer von $12\,\mathrm{kg}$ in $x = -0{,}60\,\mathrm{m}$. Die beiden Kräfte haben Größen
$$
F_1 = G\,\frac{3{,}0 \cdot 1{,}0}{0{,}30^2}\,\mathrm{N} = 2{,}2 \cdot 10^{-9}\,\mathrm{N},
\qquad
F_2 = G\,\frac{12 \cdot 1{,}0}{0{,}60^2}\,\mathrm{N} = 2{,}2 \cdot 10^{-9}\,\mathrm{N},
$$
Da $\dfrac{3{,}0}{0{,}09} = \dfrac{12}{0{,}36}$ und entgegengesetzte Richtungen, so dass die Gesamtkraft auf den Körper ist **null**. Die größere Masse, die in doppelter Entfernung liegt, übt dieselbe Kraft aus wie die kleinere Masse.
:::

## Gravitationsfeld

:::definizione{#campo-gravitazionale titolo="Gravitationsfeld"}
$\vec{F}$ sei die Gravitationskraft, die ein Massensystem auf eine Punktmasse $m$ ausübt, die bei $P$ platziert ist. Das **Gravitationsfeld** des Systems an der Stelle $P$ ist
$$
\vec{g}(P) = \frac{\vec{F}}{m} .
$$
Das Feld hängt nicht von $m$ ab, weil die Kraft proportional zu $m$ ist; es hängt nur von den Massen ab, die es erzeugen, und von der Position von $P$. Es wird in $\mathrm{N/kg}$ gemessen, einer Einheit, die mit $\mathrm{m/s^2}$ zusammenfällt. Ist das Feld bekannt, so beträgt die Kraft auf einer Masse, die $P$ erreicht, $\vec{F} = m\,\vec{g}(P)$, und wenn es die einzige Kraft ist, die wirkt, beträgt die Beschleunigung der Masse genau $\vec{g}(P)$.
:::

:::osservazione{#campo-di-una-massa-puntiforme titolo="Bereich einer Punktmasse"}
Aus dem Gravitationsgesetz ergibt sich das Feld, das durch eine Punktmasse $M$ in der Entfernung $r$ erzeugt wird
$$
\vec{g} = -\,\frac{GM}{r^2}\,\hat{u}_r , \qquad g = \frac{GM}{r^2} ,
$$
wobei $\hat{u}_r$ der Einheitsvektor ist, der von $M$ auf den betrachteten Punkt zeigt. Das Feld ist auf die Masse gerichtet, die es erzeugt und seine Größe wird auf ein Viertel reduziert, wenn sich der Abstand verdoppelt. Nach dem **Superpositionsprinzip** ist das Feld mehrerer Massen die Vektorsumme der Felder jedes einzelnen, $\vec{g} = \vec{g}_1 + \dots + \vec{g}_n$.

::grafico{curve="0.4*cos(t),0.4*sin(t),0,6.29" vettori="1.478,0.612,0.554,0.230;0.612,1.478,0.230,0.554;-0.612,1.478,-0.230,0.554;-1.478,0.612,-0.554,0.230;-1.478,-0.612,-0.554,-0.230;-0.612,-1.478,-0.230,-0.554;0.612,-1.478,0.230,-0.554;1.478,-0.612,0.554,-0.230;2.956,1.225,2.725,1.129;1.225,2.956,1.129,2.725;-1.225,2.956,-1.129,2.725;-2.956,1.225,-2.725,1.129;-2.956,-1.225,-2.725,-1.129;-1.225,-2.956,-1.129,-2.725;1.225,-2.956,1.129,-2.725;2.956,-1.225,2.725,-1.129" etichette="0.35,0.4,M" xmin=-3.6 xmax=3.6 ymin=-3.6 ymax=3.6 uguale=1 titolo="Das Feld einer Masse von $M$ Spitze in Richtung $M$; in doppelter Entfernung ist der Betrag $\dfrac{1}{4}$, wie die Länge der Pfeile zeigt"}

:::

:::esempio{titolo="Nullfeldpunkt zwischen Erde und Mond"}
Mit $M_T = 5{,}97 \cdot 10^{24}\,\mathrm{kg}$, $M_L = 7{,}35 \cdot 10^{22}\,\mathrm{kg}$ und Abstand $d = 3{,}84 \cdot 10^8\,\mathrm{m}$ zwischen den Zentren suchen wir nach dem Punkt des Erd-Mond-Segments, in der Entfernung $x$ von der Erde, wo die beiden Felder die gleiche Größe haben. Da die beiden Felder entgegengesetzte Richtungen haben, ist das Gesamtfeld Null, wenn
$$
\frac{G M_T}{x^2} = \frac{G M_L}{(d - x)^2}
\quad\Longleftrightarrow\quad
\frac{x}{d - x} = \sqrt{\frac{M_T}{M_L}} = 9{,}01 ,
$$
wobei die Quadratwurzel aus zwei positiven Mengen entnommen wurde. Wir erhalten $x = \dfrac{9{,}01}{10{,}01}\,d = 3{,}46 \cdot 10^8\,\mathrm{m}$, das heißt, der Punkt liegt bei etwa $90\%$ der Entfernung, nahe dem Mond.
:::

## Potentielle Energie im Gravitationsfeld

:::richiamo{titolo="Erhaltungskraft und potenzielle Energie"}
Eine Kraft ist erhaltend, wenn ihre Arbeit zwischen zwei Punkten $A$ und $B$ nur von $A$ und $B$ abhängt. In diesem Fall existiert eine Funktion $U$, die potentielle Energie, definiert bis zu einer Konstante, so dass die Arbeit $L_{A \to B} = U(A) - U(B)$ ist (siehe das Thema Arbeit und Energie).
:::

:::richiamo{titolo="Volle Leistung"}
Für $0 < a < b$ haben wir $\displaystyle\int_a^b \frac{dx}{x^2} = \frac{1}{a} - \frac{1}{b}$, weil $-\dfrac{1}{x}$ ist eine Stammfunktion von $\dfrac{1}{x^2}$ (siehe das Thema über Integrale in Mathematische Analyse 1).
:::

::::teorema{#energia-potenziale-gravitazionale titolo="Potentielle Energie im Gravitationsfeld"}
$M$ sei eine Punktmasse, die am Ursprung platziert werde und $m$ sei eine Punktmasse in der Entfernung $r$ von ihr. Die Gravitationskraft von $M$ auf $m$ ist konservativ und ihre potentielle Energie, die in unendlicher Entfernung als Null gewählt wird, ist
$$
U(r) = -\,\frac{G M m}{r} .
$$
Die potentielle Energie ist in jeder fertigen Entfernung negativ und wächst in Richtung $0$ zu erhöhen $r$, dann zu entfernen $m$ Energie muss bereitgestellt werden. Die Formel gilt auch, wenn $M$ eine sphärisch symmetrische Kugel ist, für Punkte außerhalb der Kugel, mit $r$ der Abstand von seinem Zentrum, wie folgt vom Schalensatz. Um zum Beispiel einen Körper von $1\,\mathrm{kg}$ von der Erdoberfläche in unendliche Entfernung zu bringen, ist die Arbeit $\dfrac{G M_T m}{R_T} = 6{,}25 \cdot 10^7\,\mathrm{J}$ erforderlich.

:::dimostrazione
Wir berechnen die Arbeit der Kraft entlang eines beliebigen Pfades von einem Punkt $A$ in der Entfernung $r_A$ zu einem Punkt $B$ in der Entfernung $r_B$. Eine unendliche Verschiebung $d\vec{s}$ wird in einen Teil entlang $\hat{u}_r$, der Länge $dr$ und einen Teil senkrecht zu $\hat{u}_r$ zerlegt. Die Kraft $\vec{F} = -\dfrac{GMm}{r^2}\,\hat{u}_r$ ist radial, so dass der rechtwinklige Teil gibt keinen Beitrag und $\vec{F} \cdot d\vec{s} = -\dfrac{GMm}{r^2}\,dr$. Daher gilt
$$
L_{A \to B} = \int_{r_A}^{r_B} \left( -\frac{GMm}{r^2} \right) dr = G M m \left( \frac{1}{r_B} - \frac{1}{r_A} \right) .
$$
Die Arbeit hängt nur von $r_A$ und $r_B$ ab, so dass die Kraft **konservativ** ist. Das Ergebnis ist $L_{A \to B} = U(r_A) - U(r_B)$ mit $U(r) = -\dfrac{GMm}{r} + c$ geschrieben und die Wahl $U(\infty) = 0$ Kräfte $c = 0$.
:::
::::

:::definizione{#potenziale-gravitazionale titolo="Schwerkraftpotenzial"}
Das **Gravitationspotential** an einem Punkt $P$ ist die potentielle Energie pro Masseeinheit, $V(P) = \dfrac{U}{m}$; bei einer Punktmasse $M$ in Entfernung $r$ ist es
$$
V(r) = -\,\frac{GM}{r} ,
$$
und es wird im $\mathrm{J/kg}$ gemessen. Das Potential ist eine skalare Menge, also ist das Potential mehrerer Massen die Summe der Potentiale jedes einzelnen, ohne Komponenten zu berechnen. Zum Beispiel ist das Feld in der Mitte zwischen zwei gleichen Massen $M$, die in der Entfernung $2a$ platziert sind, gleich Null, während das Potenzial $-\dfrac{2GM}{a}$ beträgt.
:::

:::osservazione{#energia-di-un-sistema-di-masse titolo="Potential einer Massenanlage"}
Für ein System von Punktmassen ist die Gravitationspotentialenergie die Summe der Beiträge aller Paare, die einmal gezählt werden:
$$
U = -\sum_{i < j} \frac{G m_i m_j}{r_{ij}} ,
$$
wobei $r_{ij}$ der Abstand zwischen $m_i$ und $m_j$ ist. Die Zahl $-U$ ist die Arbeit, die benötigt wird, um alle Massen zu trennen und sie in unendliche Entfernung voneinander zu bringen. Für drei gleiche Massen $m$ an den Eckpunkten eines gleichseitigen Dreiecks der Seite $\ell$ gibt es drei Paare, also $U = -\dfrac{3Gm^2}{\ell}$.
:::

:::osservazione{#forza-ed-energia-potenziale titolo="Potentielle Energie und Kraft"}
Die radiale Komponente der Kraft wird durch Differenzierung der potentiellen Energie gewonnen:
$$
F_r = -\,\frac{dU}{dr} = -\,\frac{d}{dr}\left( -\frac{GMm}{r} \right) = -\,\frac{GMm}{r^2} .
$$
Das negative Vorzeichen zeigt an, dass die Kraft auf eine Abnahme von $r$, also auf $M$ ausgerichtet ist. In der gleichen Weise wird das Feld aus dem Potential mit $g_r = -\dfrac{dV}{dr}$ gewonnen; für die Ableitung beziehen wir uns auf das Thema Ableitungen in Mathematische Analyse 1. Die Beziehung ermöglicht es, vom Potential, das ein Skalar ist, zur Kraft zu gehen.
:::

:::osservazione{#energia-potenziale-vicino-alla-superficie titolo="Potenzielle Energie in der Nähe der Oberfläche"}
Für einen Körper, der von der Erdoberfläche, in der Entfernung $R_T$ vom Zentrum, zur Höhe $h$ aufsteigt, ist die Veränderung der potentiellen Energie
$$
\Delta U = G M_T m \left( \frac{1}{R_T} - \frac{1}{R_T + h} \right) = \frac{G M_T m\,h}{R_T (R_T + h)} .
$$
Wenn $h$ klein ist im Vergleich zu $R_T$, der Nenner ist etwa $R_T^2$, und seit $\dfrac{G M_T}{R_T^2} = g_0$ erhalten wir $\Delta U \approx m g_0 h$, die potentielle Energie des Gewichts in der Nähe des Bodens verwendet. Die Annäherung überschätzt $\Delta U$ um den Faktor $1 + \dfrac{h}{R_T}$: Der Fehler ist $0{,}016\%$ für $h = 1\,\mathrm{km}$ und $16\%$ für $h = 1000\,\mathrm{km}$.

::grafico{f="x>=1 ? -1/x : NaN;x-2" punti="1,-1,pieno" xmin=0 xmax=6 ymin=-1.3 ymax=1.2 nomi="r,U" etichette="4.2,-0.5,U = −GMm/r;2.75,0.45,retta tangente" titolo="$U(r)$ mal $r \geq R$, mit $R = 1$ und $\dfrac{GMm}{R} = 1$; die Tangente in $r = R$ ist $mg_0$ Steigung und entspricht $U \approx mg_0 h$"}

:::

## Kugelsymmetrische Körper

::::teorema{#teorema-del-guscio-sferico titolo="Sphärisches Schalentheorem"}
Betrachten Sie eine dünne Kugelschale mit Mitte $O$, Radius $R$ und Masse $M$ gleichmäßig verteilt, und lassen $P$ einen Punkt in Abstand $r$ von $O$ sein. Dann gilt
$$
V(r) =
\begin{cases}
-\,\dfrac{GM}{r} & \text{falls } r > R \\[10pt]
-\,\dfrac{GM}{R} & \text{falls } r < R
\end{cases}
\qquad
g(r) =
\begin{cases}
\dfrac{GM}{r^2} & \text{falls } r > R \\[10pt]
0 & \text{falls } r < R
\end{cases}
$$
Draußen zieht die Schale an, als ob alle ihre Masse in der Mitte konzentriert wäre; innen ist das Feld Null. Der Theorem rechtfertigt die Verwendung der Entfernung vom Zentrum im Gesetz der Gravitation, wenn die Körper Kugeln sind, wie die Planeten, auch wenn ihre Größen sind nicht klein im Vergleich zu der Entfernung.

:::dimostrazione
Wir teilen die Schale mit der Achse $OP$ in dünne Ringe auf. Der Ring, der durch den Winkel $\theta$ zwischen $OP$ und dem Radius von $d\theta$ Breite gekennzeichnet ist, hat eine Fläche von $2\pi R^2 \sin\theta\,d\theta$; die Oberfläche der Schale ist $4\pi R^2$, so dass die Masse des Ringes $dM = \dfrac{M}{2} \sin\theta\,d\theta$ ist. Alle Punkte des Ringes haben den gleichen Abstand $s$ von $P$ und nach dem Gesetz der Kosinus
$$
s^2 = R^2 + r^2 - 2Rr\cos\theta .
$$
Das Potential ist ein Skalar, daher ist der Beitrag des Rings $dV = -\dfrac{G\,dM}{s}$. Die Unterscheidung der vorherigen Beziehung ergibt $2s\,ds = 2Rr\sin\theta\,d\theta$, also $\sin\theta\,d\theta = \dfrac{s\,ds}{Rr}$ und
$$
dV = -\,\frac{GM}{2s} \cdot \frac{s\,ds}{Rr} = -\,\frac{GM}{2Rr}\,ds .
$$
$\theta$ geht von $0$ bis $\pi$, die Entfernung $s$ geht von $|r - R|$ bis $r + R$. Wenn $r > R$, das Intervall der Integration hat Länge $(r + R) - (r - R) = 2R$, also $V = -\dfrac{GM}{2Rr} \cdot 2R = -\dfrac{GM}{r}$. Wenn $r < R$, das Intervall von $R - r$ bis $R + r$ und hat die Länge $2r$, also $V = -\dfrac{GM}{2Rr} \cdot 2r = -\dfrac{GM}{R}$, eine Konstante. Das Feld ist $g_r = -\dfrac{dV}{dr}$: außerhalb entspricht es $-\dfrac{GM}{r^2}$, das heißt, es hat den Betrag $\dfrac{GM}{r^2}$ und ist auf $O$ gerichtet, während innerhalb des Potentials konstant ist und das Feld Null ist.
:::
::::

::::teorema{#campo-di-una-sfera-omogenea titolo="Bereich einer homogenen Kugel"}
Betrachten Sie eine feste Kugel mit Radius $R$ und Masse $M$ mit gleichmäßiger Dichte, und lassen Sie $r$ den Abstand vom Zentrum sein. Die Größe des Gravitationsfeldes ist
$$
g(r) =
\begin{cases}
\dfrac{GM}{r^2} & \text{falls } r \geq R \\[10pt]
\dfrac{GM}{R^3}\,r & \text{falls } r \leq R
\end{cases}
$$
Draußen verhält sich die Kugel wie eine Punktmasse, die in der Mitte platziert ist; innen wächst das Feld linear mit $r$ und ist Null in der Mitte. Das äußere Ergebnis hält für jede Sphäre, deren Dichte nur von der Entfernung vom Zentrum abhängt, so dass es sich auf eine gute Annäherung an die Erde und die Planeten bezieht. Zum Beispiel, in der einheitlichen Modell, auf halbem Weg zwischen der Oberfläche und dem Zentrum der Erde ist das Feld $\dfrac{g_0}{2} = 4{,}9\,\mathrm{m/s^2}$.

::grafico{f="min(x,1/x^2)" segmenti="1,0,1,1" punti="1,1,pieno" etichette="1.1,1.15,r = R" xmin=0 xmax=4 ymin=0 ymax=1.3 nomi="r,g" titolo="Feldmodul einer homogenen Kugel mit $R = 1$ und $\dfrac{GM}{R^2} = 1$: wächst linear innen und fällt wie $\dfrac{1}{r^2}$ außen"}

:::dimostrazione
Wir teilen die Kugel in dünne konzentrische Schalen und wenden den **-Schalensatz** auf jede. Wenn $r \geq R$, der Punkt außerhalb aller Schalen ist, und jeder zieht wie eine Punktmasse an, die in der Mitte platziert ist; addiert, zieht die Kugel wie die Masse $M$ in der Mitte platziert. Wenn $r < R$, die Schalen mit einem Radius größer als $r$ Nullfeld geben, während die von Radius kleiner als $r$ eine Kugel mit einem Radius $r$ bilden. Da die Dichte gleichförmig ist, ist die Masse dieser Kugel proportional zum Volumen, d.h. $M(r) = M\,\dfrac{r^3}{R^3}$. Also gilt
$$
g(r) = \frac{G M(r)}{r^2} = \frac{G M r^3}{R^3 r^2} = \frac{GM}{R^3}\,r .
$$
:::
::::

## Fallbeschleunigung und Höhe

:::definizione{#accelerazione-di-gravita-alla-superficie titolo="Beschleunigtes Beschleunigen der Oberfläche"}
Für einen sphärischen Planeten von Masse $M$ und Radius $R$ ist die **Gravitationsbeschleunigung an der Oberfläche** die Größe des Feldes an der Oberfläche,
$$
g_0 = \frac{GM}{R^2} .
$$
Mit $M_T = 5{,}97 \cdot 10^{24}\,\mathrm{kg}$ und $R_T = 6{,}37 \cdot 10^6\,\mathrm{m}$ erhalten wir $g_0 = 9{,}81\,\mathrm{m/s^2}$; der gemessene Wert variiert geringfügig mit der Breite, wegen der Rotation und der Abflachung der Erde, Effekte, die hier vernachlässigt werden. Die Relation $GM = g_0 R^2$ ermöglicht es, das Produkt $GM$ durch an der Oberfläche messbare Mengen zu ersetzen. Lesen Sie umgekehrt, es gibt die Masse der Erde aus $g_0$, $R_T$ und $G$: $M_T = \dfrac{g_0 R_T^2}{G} = 5{,}97 \cdot 10^{24}\,\mathrm{kg}$.
:::

:::richiamo{titolo="Annäherung an die erste Reihenfolge"}
Für kleine $|x|$ haben wir $(1 + x)^{\alpha} \approx 1 + \alpha x$, die die erste Ordnung Taylor Formel der Funktion $(1 + x)^{\alpha}$ bei $x = 0$ (siehe das Thema zu Ableitungen in Mathematische Analyse 1).
:::

::::teorema{#variazione-di-g-con-la-quota titolo="Veränderung von g mit Quoten"}
$g_0$ sei die Gravitationsbeschleunigung an der Oberfläche eines sphärischen Planeten mit Radius $R$. In der Höhe $h$ über der Oberfläche ist die Gravitationsbeschleunigung
$$
g(h) = g_0\,\frac{R^2}{(R + h)^2} ,
$$
und für $h$ kleine im Vergleich zu $R$ gilt folgende Annäherung:
$$
g(h) \approx g_0 \left( 1 - \frac{2h}{R} \right) .
$$
Die erste Formel gibt den genauen Wert in jeder Höhe an; die zweite zeigt, dass die Fläche $g$ für jeden Kilometer Höhe um etwa $0{,}03\%$ abnimmt, seit $\dfrac{2}{6370} \approx 3 \cdot 10^{-4}$. Für $h = 300\,\mathrm{km}$ ergibt die genaue Formel $g = 8{,}95\,\mathrm{m/s^2}$ und die ungefähre $8{,}89\,\mathrm{m/s^2}$; in der Höhe $h = R$ ist das Feld ein Viertel des Oberflächenwertes.

:::dimostrazione
In der Höhe $h$ ist die Entfernung vom Zentrum $R + h$, also vom Ausdruck für das **Feld einer einheitlichen Kugel** außerhalb davon haben wir $g(h) = \dfrac{GM}{(R + h)^2}$. $GM = g_0 R^2$ zu ersetzen, gibt die erste Formel. Das Schreiben $\dfrac{R^2}{(R + h)^2} = \left( 1 + \dfrac{h}{R} \right)^{-2}$ und die Anwendung der ersten Ordnung Annäherung mit $x = \dfrac{h}{R}$ und $\alpha = -2$ gibt die zweite.
:::
::::

:::osservazione{#variazione-di-g-con-la-profondita titolo="Veränderung von g bei Tiefe"}
In der einheitlichen Erdmodell, in der Tiefe $d$ unter der Oberfläche ist der Abstand vom Zentrum $R_T - d$, so dass vom Ausdruck für das **Feld einer einheitlichen Kugel** in ihm haben wir
$$
g(d) = \frac{G M_T}{R_T^3}\,(R_T - d) = g_0 \left( 1 - \frac{d}{R_T} \right) .
$$
Bei der Oberfläche $g$ sinkt mit der Tiefe in einer Geschwindigkeit, die der Hälfte der Geschwindigkeit entspricht, mit der sie mit der Höhe abnimmt. In der realen Erde steigt die Dichte in Richtung Zentrum, daher beschreibt diese Formel das Verhalten qualitativ und wird in Übungen verwendet, die die Voraussetzung der einheitlichen Dichte zu erklären.
:::

## Kreisbahnen und Satelliten

:::richiamo{titolo="Gleichförmige Kreisbewegung"}
Ein Punkt, der einen Radius von $r$ mit konstanter Geschwindigkeitsbetrag $v$ erreicht, hat eine direkte Beschleunigung in Richtung der Mitte des Betrags $a_c = \dfrac{v^2}{r}$ und der Zeitraum ist $T = \dfrac{2\pi r}{v}$ (Thema auf der Bewegung in der Ebene).
:::

::::teorema{#orbita-circolare titolo="Geschwindigkeit und Zeit in der Umlaufbahn"}
Ein Massensatelliten $m$ Er fährt eine Kreisbahn des Radius $r$ um einen kugelförmigen Massenkörper $M \gg m$, deren Mittelpunkt als fest gilt und der nur Gravitationskraft unterliegt. Dann ist die Bewegung gleichförmig und
$$
v = \sqrt{\frac{GM}{r}} , \qquad T = 2\pi\,\sqrt{\frac{r^3}{GM}} .
$$
Geschwindigkeit und Periode hängen nur von der Masse des Zentralkörpers und vom Radius der Umlaufbahn ab, so dass Satelliten unterschiedlicher Masse auf derselben Umlaufbahn zusammenziehen; außerdem sinkt die Geschwindigkeit mit $r$ Zunahmen. Für eine Umlaufbahn, die die Erdoberfläche beweist, $r = R_T$, haben wir $v = \sqrt{g_0 R_T} = 7{,}91\,\mathrm{km/s}$ und $T = 5{,}06 \cdot 10^3\,\mathrm{s}$, etwa $84$ Minuten.

::grafico{curve="3*cos(t),3*sin(t),0,6.29;0.5*cos(t),0.5*sin(t),0,6.29" vettori="2.298,1.928,1.270,3.154,v;2.298,1.928,1.379,1.157,a" segmenti="0,0,2.298,1.928" punti="2.298,1.928,pieno,m" etichette="0.1,-0.85,M;1.25,0.5,r" xmin=-4 xmax=4 ymin=-3.8 ymax=3.8 uguale=1 titolo="In der Kreisbahn ist die Geschwindigkeit $\vec{v}$ tangential in die Umlaufbahn und die Beschleunigung $\vec{a}$, aufgrund der Schwerkraft, wird in Richtung Zentrum geleitet"}

:::dimostrazione
Die einzige Kraft auf dem Satelliten ist die Gravitationsanziehung, die in Richtung Zentrum der Umlaufbahn und von konstanter Helligkeit $\dfrac{GMm}{r^2}$ gerichtet ist. Nach Newtons zweitem Gesetz ist die Beschleunigung auf das Zentrum gerichtet und hat keine tangentiale Komponente, also ist der Betrag der Geschwindigkeit konstant und die Bewegung ist gleichmäßige kreisförmige Bewegung. Die Beschleunigung ist dann die Zentripetal ein $\dfrac{v^2}{r}$, und das zweite Gesetz gibt
$$
\frac{GMm}{r^2} = m\,\frac{v^2}{r}
\quad\Longrightarrow\quad
v = \sqrt{\frac{GM}{r}} .
$$
Der Zeitraum ist die Zeit, um den Umfang, $T = \dfrac{2\pi r}{v} = 2\pi r \sqrt{\dfrac{r}{GM}} = 2\pi \sqrt{\dfrac{r^3}{GM}}$ zu reisen.
:::
::::

:::osservazione{#satellite-geostazionario titolo="Geostationärer Satelliten"}
Ein **geostationärer Satellit** fährt in der Äquatorialguinea-Ebene in dieselbe Richtung wie die Erdumdrehung, wobei die Zeit der Erdumdrehung am Sideo-Tag $T = 86\,164\,\mathrm{s}$, also immer über dem gleichen Punkt wie der Äquator bleibt. Aus der Formel für den Zeitraum
$$
r = \sqrt[3]{\frac{G M_T T^2}{4\pi^2}} = 4{,}21 \cdot 10^7\,\mathrm{m} ,
$$
Das heißt, etwa $36\,000\,\mathrm{km}$ Höhenmeter. Antennen, die auf diese Satelliten gerichtet sind, bleiben fest, weshalb diese Satelliten für die Telekommunikation verwendet werden.
:::

:::osservazione{#assenza-di-peso-in-orbita titolo="Keine Gewichtsverteilung in der Umlaufbahn"}
In der Höhe der Internationalen Raumstation, etwa $400\,\mathrm{km}$, ergibt die **Veränderung von g mit Höhe** $g = 8{,}69\,\mathrm{m/s^2}$, etwa $89\%$ des Wertes am Boden. Astronauten schweben, weil die Station und ihre Körper die gleiche Beschleunigung haben $\vec{g}$: sie sind im freien Fall zusammen, so dass der Boden keine normale Kraft ausübt. Was als Gewicht wahrgenommen wird, ist die Zwangskraft, daher ist im freien Fall das scheinbare Gewicht Null, obwohl die Gravitationskraft vorhanden ist.
:::

::::teorema{#energia-di-un-satellite titolo="Energie eines Satelliten in der Umlaufbahn"}
Unter den Annahmen des Theorems auf **Geschwindigkeit und Periode in einer kreisförmigen Umlaufbahn**, hat der Satellit kinetische Energie, potentielle Energie und mechanische Energie
$$
K = \frac{GMm}{2r}, \qquad U = -\,\frac{GMm}{r}, \qquad E = K + U = -\,\frac{GMm}{2r} .
$$
Somit $E = -K$ und $U = 2E$. Die mechanische Energie ist negativ und steigt, nähert sich $0$, als $r$ steigt: um einen Satelliten zu einer höheren Umlaufbahn zu bringen, muss die Arbeit $E_2 - E_1 > 0$ geliefert werden, obwohl in der neuen Umlaufbahn seine kinetische Energie ist *kleiner*. Ein Satelliten von $1000\,\mathrm{kg}$ in der Kreisbahn $2R_T$ entfernt vom Erdzentrum hat $E = -\dfrac{G M_T \cdot 1000}{4R_T} = -1{,}56 \cdot 10^{10}\,\mathrm{J}$.

:::dimostrazione
Von der Umlaufgeschwindigkeit $v^2 = \dfrac{GM}{r}$ folgt dieser $K = \dfrac{1}{2} m v^2 = \dfrac{GMm}{2r}$. Die potentielle Energie ist die, die durch den Ausdruck für **Gravitationspotentialenergie**, $U = -\dfrac{GMm}{r}$ gegeben wird. Hinzu kommt, dass wir $E = \dfrac{GMm}{2r} - \dfrac{GMm}{r} = -\dfrac{GMm}{2r}$ bekommen, was das Negativ von $K$ ist.
:::
::::

## Fluchtgeschwindigkeit und ungebundene Bewegungen

:::richiamo{titolo="Erhaltung der mechanischen Energie"}
Wenn nur konservative Kräfte an dem System arbeiten, bleibt die mechanische Energie $E = K + U$ während der Bewegung konstant (siehe das Thema Arbeit und Energie).
:::

::::teorema{#velocita-di-fuga titolo="Fluchtgeschwindigkeit"}
Ein Körper wird von der Oberfläche eines Kugel-Planeten mit einer Masse von $M$ und Radius von $R$, ohne Atmosphäre, nach außen geworfen, und die Drehung des Planeten und die Anziehungskraft der anderen Körper werden vernachlässigt. Der Körper bewegt sich auf unbestimmte Zeit weg, egal in welche Richtung der Start, wenn und nur, wenn die Anfangsgeschwindigkeit $v_0$ $v_0 \geq v_f$ erfüllt, wo
$$
v_f = \sqrt{\frac{2GM}{R}} = \sqrt{2 g_0 R}
$$
ist die **Fanggeschwindigkeit**. Für die Erde $v_f = 11{,}2\,\mathrm{km/s}$, für den Mond $2{,}37\,\mathrm{km/s}$. Die Fluchtgeschwindigkeit hängt nicht von der Masse des gestarteten Körpers ab, und im gleichen Abstand vom Zentrum ist es $\sqrt{2}$ mal die Geschwindigkeit der kreisförmigen Umlaufbahn, seit $\sqrt{\dfrac{2GM}{r}} = \sqrt{2}\,\sqrt{\dfrac{GM}{r}}$.

:::dimostrazione
Die einzige Kraft ist die Schwerkraft, die konservativ ist, also bleibt die mechanische Energie erhalten:
$$
E = \frac{1}{2} m v^2 - \frac{GMm}{r} = \frac{1}{2} m v_0^2 - \frac{GMm}{R} .
$$
Wenn $E < 0$, seit $K \geq 0$ haben wir $\dfrac{GMm}{r} = K - E \geq |E|$, das heißt, $r \leq \dfrac{GMm}{|E|}$, und der Körper geht nicht über diese Distanz hinaus. Wenn $E \geq 0$, für jeden $r$ wir $\dfrac{1}{2} m v^2 = E + \dfrac{GMm}{r} > 0$ haben, so verschwindet die Geschwindigkeit nie und die Energie setzt keine Grenze auf die Entfernung; bei einem vertikalen Start steigt der Körper immer und $r$ wächst ohne gebunden, während für die anderen Richtungen der Schluss folgt aus der Form der Flugbahnen in gebundenen und ungebundenen Bewegung beschrieben. Der Körper entkommt daher, wenn und nur, wenn $E \geq 0$, d. h. $\dfrac{1}{2} m v_0^2 \geq \dfrac{GMm}{R}$, was $v_0 \geq \sqrt{\dfrac{2GM}{R}}$ entspricht. Mit $GM = g_0 R^2$ erhalten wir die zweite Form.
:::
::::

:::definizione{#moti-legati-e-non-legati titolo="Legierte und nichtlegierte Bewegungen"}
Die Bewegung eines Körpers im Feld einer Masse $M$ ist **gebunden**wenn die mechanische Energie $E = \dfrac{1}{2} m v^2 - \dfrac{GMm}{r}$ negativ ist,**ungebunden** wenn $E \geq 0$. In der gebundenen Bewegung überschreitet der Abstand vom Zentrum nicht
$$
r_{\max} = \frac{GMm}{|E|} ,
$$
der Wert, bei dem $U(r) = E$ und die kinetische Energie verschwinden. In ungebundener Bewegung erreicht der Körper mit kinetischer Energie $E$ unendliche Distanz, also mit Geschwindigkeit $v_{\infty} = \sqrt{\dfrac{2E}{m}}$. Es kann auch gezeigt werden, dass die Bahnen Konika mit einem Fokus im Zentrum von $M$ sind: Ellipsen (oder Kreise) für $E < 0$, Parabola für $E = 0$, Zweige von Hyperbolas für $E > 0$; der Beweis ist jenseits des Rahmens des Kurses.

::grafico{f="x>=1 ? -1/x : NaN" segmenti="1,-0.5,2,-0.5;2,-0.5,2,0;1,0.3,6,0.3" punti="2,-0.5,pieno,r max" etichette="3.3,-0.5,E < 0 : moto legato;3.3,0.45,E > 0 : moto non legato;4.3,-0.13,U(r)" xmin=0 xmax=6 ymin=-1.2 ymax=0.8 nomi="r,U" titolo="Mit $E < 0$ bleibt der Körper dort, wo $U(r) \leq E$, d.h. bis $r_{\max}$; mit $E > 0$ ist der Zustand $U(r) \leq E$ in jeder Entfernung gültig"}

:::

:::esempio{titolo="Maximale Höhe eines vertikalen Wurfs"}
Ein Körper wird vertikal von der Erdoberfläche mit $v_0 = 4{,}0\,\mathrm{km/s}$ geworfen, niedriger als die Fluchtgeschwindigkeit, die die Atmosphäre vernachlässigt. Am höchsten Punkt ist die Geschwindigkeit Null, also Energieerhaltung gibt
$$
\frac{1}{2} v_0^2 - \frac{G M_T}{R_T} = -\,\frac{G M_T}{r_{\max}}
\quad\Longrightarrow\quad
\frac{1}{r_{\max}} = \frac{1}{R_T} - \frac{v_0^2}{2 G M_T} ,
$$
davon $r_{\max} = 7{,}30 \cdot 10^6\,\mathrm{m}$ und eine maximale Höhe von $9{,}3 \cdot 10^5\,\mathrm{m}$. Die Formel für gleichmäßig beschleunigte Bewegung, $\dfrac{v_0^2}{2g_0} = 8{,}2 \cdot 10^5\,\mathrm{m}$, unterschätzt die Höhe, da sie den Rückgang von $g$ während des Aufstiegs nicht berücksichtigt.
:::

## Keplersche Gesetze

:::teorema{#leggi-di-keplero titolo="Keplersche Gesetze"}
Die Bewegung der Planeten um die Sonne erfüllt drei Gesetze.

- Erstes Gesetz: Jeder Planet reist auf einer Ellipse, und die Sonne nimmt einen der beiden Schwerpunkte ein.
- Zweites Gesetz: Das Segment, das die Sonne mit dem Planeten verbindet, fegt in gleichen Zeiten gleiche Bereiche aus.
- Drittes Gesetz: Das Quadrat der Periode der Umdrehung ist proportional zum Würfel der Halb-Hauptachse $a$ der Umlaufbahn, $\dfrac{T^2}{a^3} = k$, mit der gleichen Konstante $k$ für alle Planeten.

Sie sind experimentelle Gesetze, die Kepler aus den Beobachtungen von Tycho Brahe abgeleitet und zwischen $1609$ und $1619$ veröffentlicht hat. Newton leitet sie aus dem Gesetz der Gravitation und den Gesetzen der Dynamik ab; das zweite folgt aus der Erhaltung des Drehimpulses, das dritte, im Falle von kreisförmigen Bahnen, aus der Formel für die Periode in einer kreisförmigen Umlaufbahn. Die gleichen Gesetze gelten für Monde um einen Planeten und für künstliche Satelliten, mit dem Planeten an Stelle der Sonne und einer anderen Konstante $k$.

::grafico{curve="4*cos(t),3*sin(t),0,6.29" area="0.926*(x-2.646);-0.926*(x-2.646);2.646;3.757|3*sqrt(1-(x/4)^2);-3*sqrt(1-(x/4)^2);3.757;4|0.03346*(2.646-x);-0.03346*(2.646-x);-3.989;2.646|3*sqrt(1-(x/4)^2);-3*sqrt(1-(x/4)^2);-4;-3.989" punti="2.646,0,pieno,S;-2.646,0,vuoto" etichette="3.6,1.6,perielio;-5,1.0,afelio" xmin=-5 xmax=5 ymin=-3.6 ymax=3.6 uguale=1 titolo="Die beiden farbigen Regionen haben die gleiche Fläche und werden gleichzeitig beschrieben: nahe dem Periel ist der Planet schneller als nahe dem Afelium"}

:::

:::richiamo{titolo="Kreuzprodukt"}
Für zwei Vektoren $\vec{u}$ und $\vec{v}$, die den Winkel $\theta$ bilden, haben wir $|\vec{u} \times \vec{v}| = |\vec{u}|\,|\vec{v}|\sin\theta$, das ist der Bereich des Parallelogramms mit Seiten $\vec{u}$ und $\vec{v}$; wenn $\vec{u}$ und $\vec{v}$ parallel sind, $\vec{u} \times \vec{v} = \vec{0}$. Die Ableitung eines Kreuzprodukts wird mit der Produktregel berechnet, wobei die Reihenfolge der Faktoren eingehalten wird (siehe das Thema Vektoren in Linear Algebra).
:::

::::teorema{#seconda-legge-di-keplero titolo="Zweites Keplersches Gesetz"}
$m$ sei eine Punktmasse, die nur der Gravitationskraft einer Masse $M$ am Ursprung unterworfen sei. Dann ist der **eckige Impuls** $\vec{L} = \vec{r} \times m\vec{v}$ über den Ursprung konstant, die Bewegung erfolgt in der Ebene durch den Ursprung senkrecht zu $\vec{L}$, und der Bereich $A$ durch den Positionsvektor ausgefegt erfüllt
$$
\frac{dA}{dt} = \frac{|\vec{L}|}{2m} = \text{konstant} .
$$
Die Menge $\dfrac{dA}{dt}$ ist die **areale Geschwindigkeit**. An den Punkten der Umlaufbahn, wo die Geschwindigkeit senkrecht zum Positionsvektor, Perihelion und Aphelion ist, haben wir $|\vec{L}| = m r v$, also
$$
r_p v_p = r_a v_a ,
$$
und der Planet ist schneller, wo er näher an der Sonne ist. Die Erde hat Perihelion $1{,}471 \cdot 10^{11}\,\mathrm{m}$ und Aphelion $1{,}521 \cdot 10^{11}\,\mathrm{m}$, daher ist sie bei Perihelion schneller als bei Aphelion durch $3{,}4\%$.

:::dimostrazione
Differenzierung des Kreuzprodukts mit der Produktregel, die wir erhalten
$$
\frac{d\vec{L}}{dt} = \frac{d\vec{r}}{dt} \times m\vec{v} + \vec{r} \times m\frac{d\vec{v}}{dt} = \vec{v} \times m\vec{v} + \vec{r} \times \vec{F} .
$$
Der erste Term ist Null, weil $\vec{v}$ und $m\vec{v}$ parallel sind; der zweite ist Null, weil die Gravitationskraft entlang $\vec{r}$ gerichtet ist. $\vec{L}$ ist also konstant. Da $\vec{L}$ senkrecht zu $\vec{r}$ und $\vec{v}$ ist, bleibt die Position in der Ebene durch den Ursprung senkrecht zu $\vec{L}$. In der Zeit $dt$ geht der Positionsvektor von $\vec{r}$ bis $\vec{r} + \vec{v}\,dt$ und fegt das Dreieck mit den Seiten $\vec{r}$ und $\vec{v}\,dt$ aus, dessen Fläche halb so groß ist wie das entsprechende Parallelogramm:
$$
dA = \frac{1}{2}\,|\vec{r} \times \vec{v}\,dt| = \frac{|\vec{L}|}{2m}\,dt .
$$
Mit $dt$ teilen wir uns den Anspruch.
:::
::::

::::teorema{#terza-legge-di-keplero titolo="Drittes Gesetz von Kepler für Kreisbahnen"}
Für Körper in kreisförmiger Umlaufbahn um dieselbe zentrale Masse $M$, unter den Annahmen des Theorems auf **Geschwindigkeit und Periode in einer kreisförmigen Umlaufbahn**, haben wir
$$
\frac{T^2}{r^3} = \frac{4\pi^2}{GM} ,
$$
mit der gleichen Konstante für alle Körper. Für zwei Umlaufbahnen um denselben Körper haben wir daher $\dfrac{T_1^2}{T_2^2} = \dfrac{r_1^3}{r_2^3}$, und für elliptische Umlaufbahnen hält sich das Verhältnis an die semi-major-Achse $a$ anstelle von $r$. Das Gesetz ermöglicht es, die Masse des Zentralkörpers aus der Bewegung eines seiner Satelliten zu messen: aus der Umlaufbahn der Erde, mit $r = 1{,}50 \cdot 10^{11}\,\mathrm{m}$ und $T = 3{,}156 \cdot 10^7\,\mathrm{s}$, erhalten wir $M_S = \dfrac{4\pi^2 r^3}{G T^2} = 2{,}0 \cdot 10^{30}\,\mathrm{kg}$.

::grafico{f="x" punti="0.058,0.058,pieno;0.378,0.378,pieno,Venere;1,1,pieno,Terra;3.54,3.538,pieno,Marte" etichette="0.25,0.0,Mercurio" xmin=0 xmax=4 ymin=0 ymax=4 uguale=1 nomi="a³,T²" titolo="Mit $a$ in astronomischen Einheiten und $T$ in Jahren, die vier internen Planeten stehen auf der Linie $T^2 = a^3$"}

:::dimostrazione
Aus der Formel für die Periode in einer kreisförmigen Umlaufbahn, $T = 2\pi \sqrt{\dfrac{r^3}{GM}}$, Quadratierung erhalten wir $T^2 = \dfrac{4\pi^2}{GM}\,r^3$. Die durch $r^3$ geteilte Forderung findet man; die Konstante $\dfrac{4\pi^2}{GM}$ hängt nur von der zentralen Masse ab. Das Verhältnis zwischen zwei Orbits wird durch die Aufteilung der entsprechenden Seiten der Beziehungen $T_1^2 = \dfrac{4\pi^2}{GM}\,r_1^3$ und $T_2^2 = \dfrac{4\pi^2}{GM}\,r_2^3$ erreicht.
:::
::::
