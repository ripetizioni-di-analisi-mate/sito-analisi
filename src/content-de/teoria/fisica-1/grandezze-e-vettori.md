---
titolo: "Physikalische Größen, Maßeinheiten und Vektoren"
sommario: "Wir messen physikalische Größen im Internationalen Einheitensystem, prüfen Formeln und Ergebnisse mit Dimensionsanalyse und signifikanten Stellen und rechnen mit Vektoren für Verschiebungen, Kräfte, Arbeit und Drehmomente."
---

## Physikalische Größen und Messung

:::definizione{#grandezza-fisica titolo="Körpergröße"}
Eine **physikalische Größe** ist eine messbare Eigenschaft eines Körpers oder eines Vorgangs. Messen bedeutet, die Größe mit einer gleichartigen, als **Maßeinheit** gewählten Referenzgröße zu vergleichen. Die Maßzahl gibt an, wie oft die Einheit in der Größe enthalten ist. Den Wert der Größe schreibt man als Produkt aus Maßzahl und Einheit:
$$
\ell = 2{,}5\,\mathrm{m}
\quad\text{bedeutet}\quad
\ell = 2{,}5 \cdot (1\,\mathrm{m}) .
$$
Die Maßzahl hängt von der gewählten Einheit ab. Dieselbe Länge hat in Metern die Maßzahl $2{,}5$ und in Zentimetern die Maßzahl $250$. Ein numerisches Ergebnis ist in der Physik also *nur* mit Angabe der Maßeinheit vollständig.
:::

:::definizione{#grandezze-fondamentali-e-derivate titolo="Grundgrößen und Ableitungen"}
Die **Basismengen** (oder die Grundmengen) sind eine kleine Menge, die als unabhängig ausgewählt wird, wobei jede einzelne Einheit unabhängig definiert wird. Die **abgeleiteten Mengen** werden von den Basisgrößen durch eine mathematische Relation definiert, und ihre Einheit wird aus derselben Relation gewonnen. Die mittlere Geschwindigkeit ist das Verhältnis von Verschiebung zu einem Zeitintervall, $v = \dfrac{\Delta x}{\Delta t}$, also wird sie in Meter pro Sekunde, $\mathrm{m/s}$ gemessen; die Fläche eines Rechtecks ist das Produkt von zwei Längen, also wird sie in $\mathrm{m^2}$ gemessen.
:::

## Das Internationale Einheitensystem

:::definizione{#sistema-internazionale titolo="Internationales Einheitssystem"}
Das **International System** (SI) setzt sieben Basismengen und die entsprechenden Einheiten fest.

| Größe | Einheit | Symbol |
|---|---|---|
| Länge | Meter | $\mathrm{m}$ |
| Masse | Kilogramm | $\mathrm{kg}$ |
| Zeit | Zweitens | $\mathrm{s}$ |
| Stromintensität | ampere | $\mathrm{A}$ |
| Thermodynamische Temperatur | Kelvin | $\mathrm{K}$ |
| Stoffmenge | Mol | $\mathrm{mol}$ |
| Lichtstärke | Kerze | $\mathrm{cd}$ |

Da 2019 ist jede Basiseinheit durch die Festlegung des genauen Wertes einer Konstante der Natur definiert: die zweite durch die Frequenz eines Übergangs des Cäsium-133 Atoms, der Meter durch die Lichtgeschwindigkeit im Vakuum, $c = 299\,792\,458\,\mathrm{m/s}$, das Kilogramm durch die Planck-Konstante. In der Mechanik reichen das Meter, das Kilogramm und das zweite; Kelvin und Mol erscheinen in der Thermodynamik.

Einige abgeleitete Einheiten haben einen eigenen Namen: die Newton für Kraft, $1\,\mathrm{N} = 1\,\mathrm{kg\cdot m/s^2}$, das Joule für Arbeit und Energie, $1\,\mathrm{J} = 1\,\mathrm{N\cdot m}$, das Watt für Leistung, $1\,\mathrm{W} = 1\,\mathrm{J/s}$, und der Pascal für Druck, $1\,\mathrm{Pa} = 1\,\mathrm{N/m^2}$. Jeder von ihnen kann immer in Bezug auf Basiseinheiten neu geschrieben werden; zum Beispiel $1\,\mathrm{J} = 1\,\mathrm{kg\cdot m^2/s^2}$.
:::

:::definizione{#multipli-e-sottomultipli titolo="Multiplikatoren und Subplikatoren"}
Um sehr große oder sehr kleine Werte auszudrücken, wird ein **Präfix** vor das Einheitssymbol gestellt; das Präfix multipliziert die Einheit mit einer Leistung von zehn.

| Präfix | Symbol | Faktor |
|---|---|---|
| Tera | $\mathrm{T}$ | $10^{12}$ |
| Giga | $\mathrm{G}$ | $10^{9}$ |
| Mega | $\mathrm{M}$ | $10^{6}$ |
| Kilo | $\mathrm{k}$ | $10^{3}$ |
| Zentimeter | $\mathrm{c}$ | $10^{-2}$ |
| Milli | $\mathrm{m}$ | $10^{-3}$ |
| Mikro | $\mu$ | $10^{-6}$ |
| Zwerg | $\mathrm{n}$ | $10^{-9}$ |
| pico | $\mathrm{p}$ | $10^{-12}$ |

Das Präfix bildet eine Einheit mit dem Symbol, so dass ein Exponent auch für das Präfix gilt: $1\,\mathrm{cm^2} = (10^{-2}\,\mathrm{m})^2 = 10^{-4}\,\mathrm{m^2}$ und $1\,\mathrm{cm^3} = 10^{-6}\,\mathrm{m^3}$. Bei der Masse werden die Präfixe auf das Gramm aufgetragen, da das Kilogramm bereits das Präfix Kilo enthält: $1\,\mathrm{mg} = 10^{-3}\,\mathrm{g} = 10^{-6}\,\mathrm{kg}$.
:::

:::osservazione{#conversione-di-unita titolo="Einheitenumstellung"}
Um Einheiten zu ändern, wird jede Einheit durch ihren Wert in der neuen Einheit ersetzt und der Ausdruck wird als Produkt von Zahlen vereinfacht. Für eine Geschwindigkeit von $90\,\mathrm{km/h}$, seit $1\,\mathrm{km} = 1000\,\mathrm{m}$ und $1\,\mathrm{h} = 3600\,\mathrm{s}$, erhält man
$$
90\,\frac{\mathrm{km}}{\mathrm{h}} = 90 \cdot \frac{1000\,\mathrm{m}}{3600\,\mathrm{s}} = 25\,\mathrm{m/s} .
$$
Das Verhältnis $\dfrac{3600}{1000}$ entspricht $3{,}6$, also geht man von $\mathrm{km/h}$ bis $\mathrm{m/s}$ durch Division durch $3{,}6$ und in entgegengesetzter Richtung durch Multiplikation mit $3{,}6$. Wenn eine Einheit zu einer Potenz erhoben erscheint, muss der Umrechnungsfaktor auf dieselbe Potenz erhoben werden; eine Dichte von $1\,\mathrm{g/cm^3}$ ist daher
$$
1\,\frac{\mathrm{g}}{\mathrm{cm^3}} = \frac{10^{-3}\,\mathrm{kg}}{10^{-6}\,\mathrm{m^3}} = 10^{3}\,\mathrm{kg/m^3} .
$$
:::

## Dimensionsanalyse

:::definizione{#dimensioni titolo="Dimensionen einer physikalischen Größe"}
Die **Abmessungen** einer Menge geben an, wie sie unabhängig von den gewählten Einheiten von den Basismengen abhängen. In der Mechanik wird Länge durch $[L]$, Masse durch $[M]$ und Zeit durch $[T]$, und die Abmessungen einer Menge $G$ geschrieben $[G] = [L^{a} M^{b} T^{c}]$, mit Exponenten aus der Definition von $G$ erhalten. Zum Beispiel
$$
[v] = \frac{[L]}{[T]} = [L\,T^{-1}],
\qquad
[a] = [L\,T^{-2}],
\qquad
[F] = [m]\,[a] = [M\,L\,T^{-2}] .
$$
Eine Größe mit allen Null-Leute wird **dimensional** und $[1]$ geschrieben. Reine Zahlen, wie $2$ oder $\pi$, sind dimensionslos, und so sind Winkel in Radianten, weil ein Winkel in Radianten das Verhältnis der Länge eines Bogens zum Radius ist.
:::

:::teorema{#omogeneita-dimensionale titolo="Prinzip der dimensionalen Homogenität"}
Dies ist der Grundsatz, den jede richtige physische Beziehung erfüllen muss:

- die beiden Seiten einer Gleichheit haben die gleichen Dimensionen;
- nur Terme mit denselben Dimensionen werden hinzugefügt oder abgezogen;
- Das Argument von Funktionen wie $\sin$, $\cos$, $\exp$ und $\ln$ ist dimensionslos.

Das Prinzip folgt der Definition der Messung, da eine Gleichwertigkeit zwischen den Größen bei einer Änderung der Einheiten *nur dann wahr bleibt, wenn* jeder Begriff sich um denselben Faktor wandelt. Das Argument von $\exp$ muss dimensionslos sein, weil $e^{x} = 1 + x + \dfrac{x^2}{2} + \dots$ verschiedene Kräfte von $x$ hinzusetzt. Das Prinzip wird verwendet, um eine Formel vor der Verwendung zu überprüfen. Eine uneinheitliche Formel ist sicherlich falsch, eine homogene Formel kann jedoch noch einen falschen numerischen Koeffizienten enthalten. In der Positionsfunktion $x = x_0 + v_0 t + \dfrac{1}{2} a t^2$ hat jeder Begriff die Dimension $[L]$, seit $[v_0 t] = [L\,T^{-1}]\,[T] = [L]$ und $[a t^2] = [L\,T^{-2}]\,[T^2] = [L]$.
:::

:::esempio{titolo="Pendelzeit von der Dimensionsanalyse"}
Nehmen wir an, dass die Periode $T$ der kleinen Schwingungen eines Pendels nur von der Länge $\ell$ der Schnur, von der Masse $m$ und $g$, in Form $T = k\,\ell^{\alpha} m^{\beta} g^{\gamma}$ mit $k$ dimensionslos, abhängt. Die Abmessungen der beiden Seiten sind
$$
[T] = [L]^{\alpha}\,[M]^{\beta}\,[L\,T^{-2}]^{\gamma} = [L^{\alpha + \gamma}\, M^{\beta}\, T^{-2\gamma}] ,
$$
und Gleichsetzung der Exponenten von $[L]$, $[M]$ und $[T]$ gibt dem System
$$
\begin{cases}
\alpha + \gamma = 0 \\[4pt]
\beta = 0 \\[4pt]
-2\gamma = 1
\end{cases}
$$
und somit $\gamma = -\dfrac{1}{2}$, $\alpha = \dfrac{1}{2}$, $\beta = 0$ und
$$
T = k\,\sqrt{\frac{\ell}{g}} .
$$
Die Periode **hängt nicht von der Masse** ab. Die Dimensionsanalyse liefert nicht die Konstante $k$, die $2\pi$ entspricht, wie sie im Thema Oszillationen und harmonische Bewegung abgeleitet wird.
:::

## Wissenschaftliche Schreibweise und signifikante Stellen

:::definizione{#notazione-scientifica titolo="Wissenschaftliche Schreibweise"}
Eine Zahl ist in **wissenschaftliche Anmerkung** geschrieben, wenn sie die Form $a \cdot 10^{n}$ hat, mit $1 \leq |a| < 10$ und $n$ vollständig. Die Masse der Erde beträgt etwa $5{,}97 \cdot 10^{24}\,\mathrm{kg}$, der Radius des Wasserstoffatoms im Bohr-Modell etwa $5{,}3 \cdot 10^{-11}\,\mathrm{m}$. In dieser Form werden die Erzeugnisse und Quotienten berechnet, indem die Koeffizienten von den Kräften von zehn getrennt werden:
$$
(3{,}0 \cdot 10^{8}) \cdot (2{,}0 \cdot 10^{-3}) = 6{,}0 \cdot 10^{5},
\qquad
\frac{6{,}0 \cdot 10^{5}}{1{,}5 \cdot 10^{2}} = 4{,}0 \cdot 10^{3} .
$$
:::

:::definizione{#cifre-significative titolo="Signifikante Stellen"}
Jede Messung hat eine Unsicherheit, und die Anzahl der Ziffern, mit denen ein Wert geschrieben wird, zeigt ihre Genauigkeit an. Die **signifikanten Zahlen** einer Zahl sind alle Ziffern, die von der ersten nicht-nullen Stelle von links ausgehen; die führenden Nullen geben nur die Position des Dezimaltrennzeichens an. $0{,}00470$ hat daher drei signifikante Zahlen, nämlich $4$, $7$ und die letzte Null, und $2{,}50\,\mathrm{kg}$ zeigt eine Genauigkeit auf das Hundertste eines Kilogramms, während $2{,}5\,\mathrm{kg}$ auf das Zehnte. Wissenschaftliche Notation entfernt die Zweideutigkeit von Nullen in ganzen Zahlen: $1{,}20 \cdot 10^{3}\,\mathrm{m}$ hat drei signifikante Zahlen, $1{,}2 \cdot 10^{3}\,\mathrm{m}$ hat zwei.
:::

:::osservazione{#cifre-nei-calcoli titolo="Erhebliche Zahlen für die Berechnungen"}
Ein berechnetes Ergebnis hat die Genauigkeit der Daten, und um es zu aufrunden, werden zwei praktische Regeln verwendet.

- Bei Produkten und Quotienten hat das Ergebnis so viele signifikante Zahlen wie das Ergebnis, das weniger ist.
- In Summen und Unterschieden hat das Ergebnis so viele Dezimalstellen, wie es weniger hat.

Wenn ein Auto $125\,\mathrm{m}$ in $4{,}8\,\mathrm{s}$ bedeckt, ist die Durchschnittsgeschwindigkeit $\dfrac{125\,\mathrm{m}}{4{,}8\,\mathrm{s}} = 26{,}04\ldots\,\mathrm{m/s}$, und da $4{,}8$ zwei signifikante Zahlen hat, ist das Ergebnis $26\,\mathrm{m/s}$ geschrieben. In Zwischenschritten wird mindestens eine zusätzliche Ziffer gehalten und nur das Endergebnis abgerundet, so dass sich Rundungsfehler nicht ansammeln.
:::

:::definizione{#ordine-di-grandezza titolo="Größenordnung"}
Die **Größenordnung** einer positiven Zahl ist die Leistung von zehn der Zahl auf der logarithmischen Skala am nächsten. Wenn die Zahl $a \cdot 10^{n}$ mit $1 \leq a < 10$ geschrieben wird, ist die Größenordnung $10^{n}$, wenn $a < \sqrt{10} \approx 3{,}16$ und $10^{n+1}$, wenn $a \geq \sqrt{10}$. Ein Tag dauert $24 \cdot 3600\,\mathrm{s} = 8{,}64 \cdot 10^{4}\,\mathrm{s}$ und da $8{,}64 > 3{,}16$ Größe $10^{5}\,\mathrm{s}$. Die Werte werden zur Ergebniskontrolle verwendet, da ein Wert, der sich von der Schätzung durch mehrere Größenordnungen unterscheidet, einen Fehler in der Berechnung oder in den Einheiten anzeigt.
:::

## Skalare und vektorielle Größen

:::definizione{#scalari-e-vettori titolo="Skalare und vektorielle Größen"}
Eine Größe **Skalieren** wird durch eine Zahl mit ihrer Einheit wie Masse, Zeit, Temperatur und Energie identifiziert. Eine **vettoriale Größe** erfordert auch eine Richtung und einen Vers und wird durch einen Vektor dargestellt, d.h. durch einen Pfeil, dessen Länge in einer festgelegten Skala die Intensität der Größe ist. Verdrängung, Geschwindigkeit, Beschleunigung und Kraft sind Vektorgrößen. Man schreibt $\vec{F}$ für den Vektor und $F$ oder $|\vec{F}|$ für seine **Magnitude**, die eine nichtnegative Zahl mit der Einheit der Menge ist. Für einige Mengen ist der Anwendungsort ebenfalls wichtig: Eine Kraft, die auf einen erweiterten Körper angewendet wird, hat je nach Punkt unterschiedliche Rotationseffekte, und diese Effekte werden durch das Drehmoment der Kraft beschrieben. Für die geometrische Theorie der Vektoren beziehen wir uns auf das Thema Vektoren in der Ebene und im Raum in Linear Algebra.
:::

:::definizione{#somma-di-vettori titolo="Vektoraddition"}
Für die **Summe** $\vec{A} + \vec{B}$ zeichnet man $\vec{B}$ so, dass sein Anfangspunkt an der Spitze von $\vec{A}$ liegt. Der Summenvektor verläuft vom Anfangspunkt von $\vec{A}$ zur Spitze von $\vec{B}$. Haben beide Vektoren denselben Anfangspunkt, so ist ihre Summe die Diagonale des von ihnen aufgespannten Parallelogramms. Physikalisch entspricht die Summe zweier aufeinanderfolgender Verschiebungen der gesamten Ortsänderung. Mehrere Kräfte an einem Massenpunkt lassen sich durch ihre **Resultierende**, also ihre Vektorsumme, ersetzen. Für den Betrag der Summe gilt $|\vec{A} + \vec{B}| \leq A + B$. Gleichheit gilt *nur* bei gleicher Richtung und Orientierung. Zwei senkrecht zueinander stehende Kräfte mit den Beträgen $3\,\mathrm{N}$ und $4\,\mathrm{N}$ haben eine Resultierende vom Betrag $5\,\mathrm{N}$.

::grafico{vettori="0,0,4,1,A;4,1,5,4,B;0,0,5,4,A + B;0,0,1,3,B" segmenti="1,3,5,4" xmin=-0.6 xmax=5.8 ymin=-0.6 ymax=4.6 uguale=1 titolo="Die Verschiebung $\vec{A}$ gefolgt von $\vec{B}$ entspricht $\vec{A} + \vec{B}$, was auch die Diagonale des Parallelogramms der Seiten $\vec{A}$ und $\vec{B}$ ist"}

:::

:::definizione{#differenza-di-vettori titolo="Produkt für eine Kletter-und Differenz"}
Das Produkt einer Zahl $k$ und eines Vektors $\vec{A}$ ist der Vektor $k\vec{A}$ mit der Helligkeit $|k|\,A$, parallel zu $\vec{A}$, zeigt in die gleiche Richtung, wenn $k > 0$ und in die entgegengesetzte Richtung, wenn $k < 0$. Wenn $k$ eine physikalische Größe ist, ändert das Produkt auch die Einheit; der Impuls $m\vec{v}$ ist parallel zu und zeigt in die gleiche Richtung wie die Geschwindigkeit und wird in $\mathrm{kg\cdot m/s}$ gemessen. Die **Differenz** beträgt $\vec{A} - \vec{B} = \vec{A} + (-\vec{B})$ und wenn die beiden Vektoren an derselben Stelle angewendet werden, reicht $\vec{A} - \vec{B}$ von der Spitze von $\vec{B}$ bis $\vec{A}$. Aus diesem Grund ist die Verschiebung zwischen den Positionen $\vec{r}_1$ und $\vec{r}_2$ $\Delta\vec{r} = \vec{r}_2 - \vec{r}_1$. In gleicher Weise ist die Änderung der Geschwindigkeit $\Delta\vec{v} = \vec{v}_2 - \vec{v}_1$ ungleich Null, wenn die Geschwindigkeit die Richtung ändert, *auch* wenn ihre Größe gleich bleibt.

::grafico{vettori="0,0,1,3,r₁;0,0,4,1,r₂;1,3,4,1,Δr" punti="1,3,pieno;4,1,pieno" xmin=-0.6 xmax=4.8 ymin=-0.6 ymax=3.6 uguale=1 titolo="Die Verschiebung $\Delta\vec{r} = \vec{r}_2 - \vec{r}_1$ reicht von der Ausgangs- zur Endstellung"}

:::

## Kartesische und polare Komponenten

:::definizione{#componenti-cartesiane titolo="Kartenkomponenten"}
Fixieren Sie einen orthogonalen kartesischen Referenzrahmen $Oxyz$ und bezeichnen Sie mit $\hat{\imath}$, $\hat{\jmath}$, $\hat{k}$ die **Einheitsvektoren** der Achsen, d.h. die dimensionslosen Vektoren der Helligkeit $1$, die wie die Achsen ausgerichtet sind. Jeder Vektor kann auf genau eine Weise geschrieben werden, wie
$$
\vec{A} = A_x\,\hat{\imath} + A_y\,\hat{\jmath} + A_z\,\hat{k} ,
$$
Die Zahlen $A_x$, $A_y$, $A_z$, die die Einheit $\vec{A}$ haben, sind ihre **Cartesian Komponenten**; man schreibt auch $\vec{A} = (A_x, A_y, A_z)$. Die Komponente $A_x$ ist die Projektion von $\vec{A}$ auf die $x$-Achse, mit positivem Vorzeichen, wenn die Projektion in die gleiche Richtung wie die Achse und negatives Vorzeichen zeigt, wenn sie in die entgegengesetzte Richtung zeigt. Durch den Pythagoreen Satz ist die Größe
$$
A = \sqrt{A_x^2 + A_y^2 + A_z^2} .
$$
Der Einheitsvektor eines Nicht-Null-Vektors ist $\hat{u}_A = \dfrac{\vec{A}}{A}$, die den Betrag $1$ hat und parallel zu und in dieselbe Richtung wie $\vec{A}$ zeigt, und ermöglicht es, $\vec{A} = A\,\hat{u}_A$ zu schreiben, indem die Größe von der Richtung getrennt wird.
:::

:::teorema{#componenti-polari titolo="Kartenkomponenten und Polarkoordinaten"}
$\vec{A}$ sei ein Vektor in der $xy$-Ebene mit der Helligkeit $A$, und $\theta$ sei der Winkel, den er mit der positiven $x$-Achse bildet, gemessen gegen den Uhrzeigersinn. Dann gilt
$$
A_x = A\cos\theta,
\qquad
A_y = A\sin\theta ,
$$
und umgekehrt
$$
A = \sqrt{A_x^2 + A_y^2},
\qquad
\tan\theta = \frac{A_y}{A_x} \quad (A_x \neq 0) .
$$
Die ersten beiden Formeln folgen der Definition von Sinus und Kosinus auf dem Einheitskreis, da die Spitze von $\vec{A}$, die am Ursprung angewendet wird, auf dem Kreis von Radius $A$ liegt; sie halten daher für alle $\theta$, einschließlich nicht-akuter. Das Paar $(A, \theta)$ ist die **polare** Beschreibung des Vektors, bequem, wenn die Daten eine Größe und einen Winkel sind; die kartesischen Komponenten sind bequem zum Hinzufügen. Für $A = 5$ und $\cos\theta = \dfrac{4}{5}$, $\sin\theta = \dfrac{3}{5}$ erhält man $\vec{A} = (4, 3)$.

::grafico{vettori="0,0,4,3,A" segmenti="4,0,4,3;0,3,4,3" etichette="0.9,0.25,θ;1.5,-0.5,A cos θ;4.1,1.5,A sin θ" xmin=-0.6 xmax=5.4 ymin=-0.8 ymax=3.6 uguale=1 titolo="$\vec{A}$ hat den Betrag $5$ und bildet mit der Achse $x$ den Winkel $\theta$ mit $\cos\theta = \dfrac{4}{5}$, dann $A_x = 4$ und $A_y = 3$"}

:::

:::attenzione
Die Funktion $\arctan$ gibt Winkel zwischen $-90^\circ$ und $90^\circ$ zurück, so dass der Winkel $\vec{A}$ *nur* bei $A_x > 0$ ergibt. Für $\vec{A} = (-3, 4)$ erhält man $\arctan\left(-\dfrac{4}{3}\right) \approx -53{,}1^\circ$, das ist der Winkel des gegenüberliegenden Vektors $(3, -4)$. Da $\vec{A}$ im zweiten Quadranten liegt, wird sein Winkel durch die Zugabe von $180^\circ$, d.h. $\theta \approx 126{,}9^\circ$, erreicht.

::grafico{vettori="0,0,-3,4,A;0,0,3,-4,−A" segmenti="-3,0,-3,4" xmin=-4 xmax=4 ymin=-4.6 ymax=4.6 uguale=1 titolo="$\vec{A} = (-3, 4)$ Form mit der Achse $x$ der Winkel $126{,}9^\circ$; der Winkel $-53{,}1^\circ$ durch den Bogen ist $-\vec{A}$"}

:::

:::teorema{#operazioni-in-componenti titolo="Transaktionen mit Komponenten"}
$\vec{A} = (A_x, A_y, A_z)$, $\vec{B} = (B_x, B_y, B_z)$ und $k$ eine echte Zahl sein lassen. Dann gilt
$$
\vec{A} + \vec{B} = (A_x + B_x,\ A_y + B_y,\ A_z + B_z),
\qquad
k\vec{A} = (kA_x,\ kA_y,\ kA_z) .
$$
Die Formeln folgen, indem die Vektoren in Bezug auf die Einheitsvektoren geschrieben und $\hat{\imath}$, $\hat{\jmath}$, $\hat{k}$ gesammelt werden. Zwei Vektoren sind gleich, wenn und nur wenn sie die gleichen Komponenten haben, also ist eine Gleichheit zwischen Vektoren in der Ebene gleich zwei Gleichheiten zwischen Zahlen, eine pro Achse. Die Berechnung des Ergebnises mehrerer Kräfte basiert darauf: Jede Kraft wird in Komponenten aufgelöst, die $x$ Komponenten und die $y$ Komponenten werden separat addiert und der Betrag und die Richtung aus den Komponenten der Summe gewonnen.
:::

:::esempio{titolo="Zwei Kräfte"}
Auf einem Punkt werden $\vec{F}_1$ Betrag $10\,\mathrm{N}$ bis $30^\circ$ und $\vec{F}_2$ Betrag $6{,}0\,\mathrm{N}$ bis $120^\circ$. Die Komponenten sind $\vec{F}_1 = (8{,}66;\ 5{,}00)\,\mathrm{N}$ und $\vec{F}_2 = (-3{,}00;\ 5{,}20)\,\mathrm{N}$, daher
$$
\vec{R} = \vec{F}_1 + \vec{F}_2 = (5{,}66;\ 10{,}20)\,\mathrm{N},
\qquad
R = \sqrt{5{,}66^2 + 10{,}20^2}\,\mathrm{N} \approx 11{,}7\,\mathrm{N} .
$$
Da $R_x > 0$ ist der Winkel $\theta = \arctan\dfrac{10{,}20}{5{,}66} \approx 61{,}0^\circ$. Die beiden Kräfte sind senkrecht, und in der Tat $R = \sqrt{10^2 + 6{,}0^2}\,\mathrm{N}$.

::grafico{vettori="0,0,8.66,5,F₁;0,0,-3,5.196,F₂;0,0,5.66,10.196,R" segmenti="8.66,5,5.66,10.196;-3,5.196,5.66,10.196" xmin=-4 xmax=10 ymin=-1 ymax=11 uguale=1 titolo="Das Ergebnis $\vec{R}$ von $\vec{F}_1$ und $\vec{F}_2$ ist die Diagonale des Parallelogramms, das auf beiden Kräften gebaut wurde"}

:::

## Skalarprodukt und Arbeit

:::definizione{#prodotto-scalare titolo="Skalarprodukt"}
Das **dot-Produkt** von zwei Vektoren $\vec{A}$ und $\vec{B}$ ist die Zahl
$$
\vec{A} \cdot \vec{B} = A B \cos\theta ,
$$
wobei $\theta \in [0^\circ, 180^\circ]$ der Winkel zwischen den beiden Vektoren ist, der an demselben Punkt angewendet wird. in Bauteilen
$$
\vec{A} \cdot \vec{B} = A_x B_x + A_y B_y + A_z B_z ,
$$
eine Formel, die sich aus dem Gesetz der Kosinen ergibt und für deren Beweis wir uns auf das Thema Vektoren in der Ebene und im Raum in Linear Algebra beziehen. Das Skalarprodukt ist positiv für akute Winkel, Null für senkrechte Vektoren und Negativ für stumpfe Winkel; darüber hinaus $\vec{A} \cdot \vec{A} = A^2$. Vergleich der beiden Ausdrücke gibt den Winkel zwischen zwei Vektoren in Komponenten angegeben, $\cos\theta = \dfrac{\vec{A} \cdot \vec{B}}{A B}$. Die Einheit des Produkts ist das Produkt der Einheiten, so dass das Skalarprodukt einer Kraft in $\mathrm{N}$ und eine Verschiebung in $\mathrm{m}$ wird in $\mathrm{N\cdot m} = \mathrm{J}$ gemessen.
:::

:::osservazione{#componente-lungo-una-direzione titolo="Komponente in einer Richtung"}
Wenn $\hat{u}$ ein Einheitsvektor ist und $\theta$ der Winkel zwischen $\vec{A}$ und $\hat{u}$ ist, ist die Zahl $\vec{A} \cdot \hat{u} = A\cos\theta$ die **Komponente** von $\vec{A}$ entlang der Richtung und des Sinnes von $\hat{u}$; insbesondere $A_x = \vec{A} \cdot \hat{\imath}$. Die Achsen, entlang deren ein Vektor aufgelöst wird, können frei gewählt werden, vorausgesetzt, sie sind senkrecht, und die Wahl, die dem Problem entspricht, vereinfacht die Berechnungen. Auf einer im Winkel $\alpha$ geneigten Ebene ist es praktisch, eine Achse parallel zur Ebene und eine senkrecht zur Ebene zu nehmen; das Gewicht der Magnitude $mg$ hat dann eine Komponente $mg\sin\alpha$ parallel zur Ebene, nach unten gerichtet, und eine Komponente $mg\cos\alpha$ senkrecht zur Ebene. Die Verwendung dieser Zersetzung in Dynamik wird im Thema Newtons Gesetze behandelt.

::grafico{curve="t,0.57735*t,0,6.5" vettori="3,2.5,3,0.1,P;3,2.5,1.961,1.9;3,2.5,4.039,0.7,P⊥" segmenti="0,0,6.5,0;1.961,1.9,3,0.1;4.039,0.7,3,0.1" etichette="1.1,0.2,α;1.55,2.2,P∥" xmin=-0.5 xmax=6.8 ymin=-0.6 ymax=4.2 uguale=1 titolo="Auf einer geneigten Ebene von $\alpha = 30^\circ$ wird das Gewicht $\vec{P}$ in $P_{\parallel} = mg\sin\alpha$ entlang der Ebene und $P_{\perp} = mg\cos\alpha$ senkrecht zur Ebene zerfallen"}

:::

:::definizione{#lavoro-di-una-forza-costante titolo="Arbeit einer konstanten Kraft"}
Wenn ein Körper eine gerade Linie Verschiebung $\vec{s}$ durchläuft, während eine konstante Kraft $\vec{F}$ auf sie wirkt, ist das **Arbeit** durch die Kraft durchgeführt
$$
L = \vec{F} \cdot \vec{s} = F s \cos\theta .
$$
Die Arbeit hängt nur von der Komponente der Kraft entlang der Verschiebung, $F\cos\theta$, während die Komponente senkrecht zur Verschiebung arbeitet Null. Die Arbeit ist positiv (Fahren) für $\theta < 90^\circ$, Null für $\theta = 90^\circ$, negativ (Widerstand) für $\theta > 90^\circ$. Aus diesem Grund arbeitet die Normalkraft des Bodens auf einer Kiste, die horizontal gleitet, ohne Arbeit. Wenn die Kasse gezogen wird, um $5{,}0\,\mathrm{m}$ mit einer Stärke von $40\,\mathrm{N}$ schräg $60^\circ$ auf der Horizontalen, die Kraft die Arbeit erfüllt $L = 40 \cdot 5{,}0 \cdot \cos 60^\circ\,\mathrm{J} = 1{,}0 \cdot 10^{2}\,\mathrm{J}$. Die Arbeit variabler Kräfte und ihre Verbindung mit Energie werden im Thema Arbeit und Energie behandelt.

::grafico{vettori="0,0,5,0,s;0,0,2,3.464,F" segmenti="2,3.464,2,0" etichette="0.35,0.3,θ;1.2,-0.45,F cos θ" xmin=-0.6 xmax=5.8 ymin=-0.8 ymax=4 uguale=1 titolo="Nur die Komponente $F\cos\theta$ der Kraft, parallel zur Verschiebung $\vec{s}$, arbeitet"}

:::

## Kreuzprodukt und Drehmoment einer Kraft

:::definizione{#prodotto-vettoriale titolo="Kreuzprodukt"}
Das **Kreuzprodukt** $\vec{A} \times \vec{B}$ von zwei Vektoren im Raum ist der Vektor, der hat:

- den Betrag $A B \sin\theta$, bei $\theta \in [0^\circ, 180^\circ]$ der Winkel zwischen den beiden Vektoren, gleich dem Bereich des Parallelogramms mit den Seiten $\vec{A}$ und $\vec{B}$;
- Richtung senkrecht zur Ebene mit $\vec{A}$ und $\vec{B}$;
- Sinn gegeben durch die **rechte Hand Regel**: mit dem Daumen entlang $\vec{A}$ und dem Zeigefinger entlang $\vec{B}$, zeigt der Mittelfinger entlang $\vec{A} \times \vec{B}$.

In Komponenten wird das Produkt als symbolischer Determinant berechnet:
$$
\begin{aligned}
\vec{A} \times \vec{B}
&= \begin{vmatrix} \hat{\imath} & \hat{\jmath} & \hat{k} \\ A_x & A_y & A_z \\ B_x & B_y & B_z \end{vmatrix} \\[6pt]
&= (A_y B_z - A_z B_y)\,\hat{\imath} + (A_z B_x - A_x B_z)\,\hat{\jmath} + (A_x B_y - A_y B_x)\,\hat{k} .
\end{aligned}
$$
Aus der Formel folgen die Eigenschaften $\vec{B} \times \vec{A} = -\,\vec{A} \times \vec{B}$, $\vec{A} \times \vec{A} = \vec{0}$ und $\hat{\imath} \times \hat{\jmath} = \hat{k}$, $\hat{\jmath} \times \hat{k} = \hat{\imath}$, $\hat{k} \times \hat{\imath} = \hat{\jmath}$; für die Äquivalenz zwischen der Formel und der geometrischen Beschreibung beziehen wir uns auf das Thema Vektoren in der Ebene und im Raum in Linear Algebra. Die Reihenfolge der Faktoren ist wichtig, weil sie tauschen sie umgekehrt die Richtung des Produkts. Das Produkt ist Null für parallele Vektoren und hat maximale Größe, $AB$, für senkrechte Vektoren.
:::

:::definizione{#momento-di-una-forza titolo="Drehmoment einer Kraft"}
$\vec{F}$ sei eine Kraft, die an der Stelle $P$ angewandt werde und $O$ ein fester Punkt, der **Referenzpunkt** genannt werde. Der **torque** von $\vec{F}$ ist etwa $O$ der Vektor
$$
\vec{\tau} = \vec{r} \times \vec{F},
\qquad
\vec{r} = \overrightarrow{OP} .
$$
Die Stärke der Kraft beträgt $\tau = r F \sin\theta = F\,b$, wobei $b = r\sin\theta$ der Hebelarm ist, d.h. der Abstand von $O$ zur Wirkungslinie der Kraft. Das Drehmoment misst den Rotationseffekt der Kraft um eine Achse durch $O$ senkrecht zur Ebene von $\vec{r}$ und $\vec{F}$. Da $\tau = F\,b$ hat eine Kraft, deren Wirkungslinie $O$ durchläuft, ein Nulldrehmoment, und für dieselbe Kraft steigt der Effekt mit dem Hebelarm, wie man beim Öffnen einer Tür durch das Anschieben nahe an den Scharnieren oder weit von ihnen erfährt. Der Drehmomentpunkt wird in $\mathrm{N\cdot m}$ gemessen; die Einheit fällt mit der Arbeit zusammen, aber der Name Joule wird für Drehmoment vermieden, da Drehmoment ein Vektor ist und Arbeit ein Skalar ist. Die Dynamik der Rotationen wird im Thema der starren Körperdynamik behandelt.

::grafico{vettori="0,0,4,0,r;4,0,5.5,2.598,F" segmenti="2.2,-3.118,5.8,3.118;0,0,3,-1.732" punti="0,0,pieno;4,0,pieno,P" etichette="1.1,-1.3,b;4.35,0.25,θ" xmin=-0.6 xmax=6.2 ymin=-3.4 ymax=3.4 uguale=1 titolo="Der Arm $b$ ist der Abstand von Pol $O$ von der Aktionsgeraden von $\vec{F}$, dann $\tau = F\,b = r F \sin\theta$"}

:::

:::esempio{titolo="Moment in Komponenten"}
Eine Kraft $\vec{F} = (2{,}0\,\hat{\imath} + 3{,}0\,\hat{\jmath})\,\mathrm{N}$ wird in der Position $\vec{r} = (0{,}50\,\hat{\imath} - 0{,}20\,\hat{\jmath})\,\mathrm{m}$ in Bezug auf den Pol aufgebracht. Die beiden Vektoren liegen in der $xy$-Ebene, so dass das Kreuzprodukt nur die $z$ Komponente hat:
$$
\tau_z = x F_y - y F_x = 0{,}50 \cdot 3{,}0 - (-0{,}20) \cdot 2{,}0 = 1{,}9\,\mathrm{N\cdot m} .
$$
Daher gilt $\vec{\tau} = 1{,}9\,\hat{k}\,\mathrm{N\cdot m}$. Das positive Vorzeichen zeigt, dass die Kraft dazu neigt, den Körper gegen den Uhrzeigersinn zu drehen, wie aus der positiven $z$-Achse zu sehen ist.
:::

## Ableitung eines Vektors

:::richiamo{titolo="Ableitung"}
Die Ableitung einer Funktion $f$ zum Zeitpunkt $t$ ist die Grenze des Differenzquotienten, $\dfrac{df}{dt} = \displaystyle\lim_{\Delta t \to 0} \frac{f(t + \Delta t) - f(t)}{\Delta t}$, wenn sie existiert und endlich ist. Für die Differenzierungsregeln beziehen wir uns auf das Thema Differentialrechnung in Mathematischer Analyse 1.
:::

:::definizione{#derivata-di-un-vettore titolo="Ableitung eines Vektors"}
$\vec{A}(t) = A_x(t)\,\hat{\imath} + A_y(t)\,\hat{\jmath} + A_z(t)\,\hat{k}$ sei ein zeitabhängiger Vektor. Die **Ableitungen** von $\vec{A}$ sind:
$$
\frac{d\vec{A}}{dt}
= \lim_{\Delta t \to 0} \frac{\vec{A}(t + \Delta t) - \vec{A}(t)}{\Delta t}
= \frac{dA_x}{dt}\,\hat{\imath} + \frac{dA_y}{dt}\,\hat{\jmath} + \frac{dA_z}{dt}\,\hat{k} .
$$
Die zweite Gleichheit gilt, weil die Einheitsvektoren eines festen Referenzrahmens konstant sind, so dass die Grenze von Komponente zu Komponente berechnet wird. Die Ableitung hat die Einheit $\vec{A}$ geteilt durch die zweite. Die Hauptanwendung ist Kinematik: Wenn $\vec{r}(t)$ die Position eines Punktes ist, ist die Geschwindigkeit $\vec{v} = \dfrac{d\vec{r}}{dt}$ und die Beschleunigung $\vec{a} = \dfrac{d\vec{v}}{dt}$, wie in den Themen auf eindimensionale Kinematik und auf Bewegung in der Ebene zu sehen. Der Vektor $\Delta\vec{r} = \vec{r}(t + \Delta t) - \vec{r}(t)$ ist ein Akkord der Flugbahn, und als $\Delta t$ neigt zu Null seine Richtung neigt zu der der Tangente. Die Geschwindigkeit ist daher **tangent zur Flugbahn**.

::grafico{f="2*x - x^2/4" vettori="0,0,2,3,r(t);2,3,4,4,Δr;2,3,4,5,v" punti="2,3,pieno;4,4,pieno" xmin=-0.6 xmax=8.6 ymin=-0.6 ymax=5.6 uguale=1 titolo="Das Seil $\Delta\vec{r}$ zwischen den Positionen $t$ und $t + \Delta t$ neigt zur Richtung der Tangente, so dass $\vec{v}$ ist Tangente auf der Flugbahn"}

:::

::::teorema{#regole-di-derivazione-vettori titolo="Ableitungsregeln für Beförderer"}
$\vec{A}(t)$ und $\vec{B}(t)$ sind Vektoren und $f(t)$ eine skalare Funktion, alles differenzierbar. Dann gilt

- $\dfrac{d}{dt}\big(\vec{A} + \vec{B}\big) = \dfrac{d\vec{A}}{dt} + \dfrac{d\vec{B}}{dt}$;
- $\dfrac{d}{dt}\big(f\vec{A}\big) = \dfrac{df}{dt}\,\vec{A} + f\,\dfrac{d\vec{A}}{dt}$;
- $\dfrac{d}{dt}\big(\vec{A} \cdot \vec{B}\big) = \dfrac{d\vec{A}}{dt} \cdot \vec{B} + \vec{A} \cdot \dfrac{d\vec{B}}{dt}$;
- $\dfrac{d}{dt}\big(\vec{A} \times \vec{B}\big) = \dfrac{d\vec{A}}{dt} \times \vec{B} + \vec{A} \times \dfrac{d\vec{B}}{dt}$, die Reihenfolge der Faktoren beibehalten.

Sie sind die Analogien der Produktregel. Sie werden verwendet, um die Mengen zu unterscheiden, die als Produkte definiert sind: das Momentum $m\vec{v}$, die kinetische Energie $\dfrac{1}{2} m\,\vec{v} \cdot \vec{v}$, das Drehimpuls $\vec{r} \times m\vec{v}$. Zum Beispiel bei konstanter Masse, $\dfrac{d}{dt}\left(\dfrac{1}{2} m\,\vec{v} \cdot \vec{v}\right) = m\,\vec{v} \cdot \vec{a}$.

:::dimostrazione
Die ersten beiden Regeln folgen, indem auf jede Komponente die Summe und Produktregeln für skalare Funktionen angewendet werden. Für das Skalarprodukt $\vec{A} \cdot \vec{B} = A_x B_x + A_y B_y + A_z B_z$ und die Differenzierung jeder Bezeichnung mit der Produktregel ergibt
$$
\begin{aligned}
\frac{d}{dt}\big(\vec{A} \cdot \vec{B}\big)
&= \frac{dA_x}{dt} B_x + \frac{dA_y}{dt} B_y + \frac{dA_z}{dt} B_z + A_x \frac{dB_x}{dt} + A_y \frac{dB_y}{dt} + A_z \frac{dB_z}{dt} \\[6pt]
&= \frac{d\vec{A}}{dt} \cdot \vec{B} + \vec{A} \cdot \frac{d\vec{B}}{dt} .
\end{aligned}
$$
Für das Kreuzprodukt ist die Argumentation dieselbe: Jede Komponente, zum Beispiel $A_y B_z - A_z B_y$, ist ein Unterschied von Produkten, und es unterscheidet sich von der entsprechenden Komponente von $\dfrac{d\vec{A}}{dt} \times \vec{B} + \vec{A} \times \dfrac{d\vec{B}}{dt}$.
:::
::::

::::teorema{#vettore-di-modulo-costante titolo="Ein Konstante Modulträger ist nicht mehr verfügbar"}
$\vec{A}(t)$ sei ein differenzierbarer Vektor von konstanter Größe. Dann in jedem Augenblick
$$
\vec{A} \cdot \frac{d\vec{A}}{dt} = 0 ,
$$
Das heißt, die Ableitung ist senkrecht zu $\vec{A}$ oder Null. Ein konstanter Modul Vektor kann nur Richtung ändern, und seine sofortige Änderung ist senkrecht zu ihm. Für den Einheitsvektor $\hat{u}(\theta) = \cos\theta\,\hat{\imath} + \sin\theta\,\hat{\jmath}$ hat man $\dfrac{d\hat{u}}{d\theta} = -\sin\theta\,\hat{\imath} + \cos\theta\,\hat{\jmath}$, die senkrecht zu $\hat{u}$ ist. In Bewegung auf einem Kreis hat der Positionsvektor relativ zum Zentrum konstante Größe, so dass die Geschwindigkeit senkrecht zum Radius ist; in gleichmäßiger Kreisbewegung hat die Geschwindigkeit auch konstante Größe, so dass die Beschleunigung senkrecht zur Geschwindigkeit ist, wie im Thema Bewegung in der Ebene zu sehen ist.

::grafico{curve="2*cos(t),2*sin(t),0,6.29" vettori="0,0,1.732,1,r;1.732,1,0.982,2.299,v" punti="0,0,pieno" xmin=-2.6 xmax=2.6 ymin=-2.6 ymax=2.6 uguale=1 titolo="Auf dem Umfang hat der Vektor Position $\vec{r}$ konstante Modul, so dass $\vec{v} = \dfrac{d\vec{r}}{dt}$ ist senkrecht zu $\vec{r}$"}

:::dimostrazione
Da die Größe konstant ist, ist $\vec{A} \cdot \vec{A} = A^2$ konstant und seine Ableitung gleich Null. Durch die Differenzierungsregel für das Skalarprodukt
$$
0 = \frac{d}{dt}\big(\vec{A} \cdot \vec{A}\big) = \frac{d\vec{A}}{dt} \cdot \vec{A} + \vec{A} \cdot \frac{d\vec{A}}{dt} = 2\,\vec{A} \cdot \frac{d\vec{A}}{dt} ,
$$
$\vec{A} \cdot \dfrac{d\vec{A}}{dt} = 0$.
:::
::::
