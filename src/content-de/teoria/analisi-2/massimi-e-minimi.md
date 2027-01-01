---
titolo: "Extremwerte mit und ohne Nebenbedingungen"
sommario: "Wo sucht man nach Extremwerten einer Funktion mehrerer Variablen? Wir klassifizieren kritische Punkte mit der Hesse-Matrix, untersuchen kompakte Mengen und behandeln Nebenbedingungen mit Lagrange-Multiplikatoren."
---

## Extremwerte ohne Nebenbedingungen

:::definizione{#massimo-e-minimo titolo="Lokale und globale Maxima und Minima"}
$f : A \to \mathbb{R}$ mit $A \subseteq \mathbb{R}^2$ und $(x_0, y_0) \in A$.

- $(x_0, y_0)$ ist **Punkt der absoluten Maximum**wenn $f(x, y) \leq f(x_0, y_0)$ für*jedes * $(x, y) \in A$.
- $(x_0, y_0)$ ist ein **lokaler Maximalpunkt**, wenn $r > 0$ vorhanden sind, so dass $f(x, y) \leq f(x_0, y_0)$ für jeden $(x, y) \in A$ mit $\sqrt{(x - x_0)^2 + (y - y_0)^2} < r$.

Mit den gegenteiligen Ungleichungen definiert man das absolute Minimum und das lokale Minimum; Maxima und Minima werden **extrema** genannt. Die Definitionen sind die gleichen wie im ein-variablen Fall, mit der Kreis Umgebung anstelle des Intervalls, und sie verlängern ohne Änderungen auf $\mathbb{R}^n$. Ein absolutes Extremum ist auch lokal; das Konversum ist *nicht* wahr, daher erfordern die beiden Terme verschiedene Werkzeuge: Differentialrechnung für lokale Extrema und einen Vergleich der Werte an den Kandidaten für absolute.
:::

:::esempio
$f(x, y) = x^2 + y^2$ hat einen **absoluten Minimalpunkt** bei $(0, 0)$, seit $f(x, y) \geq 0 = f(0, 0)$ für jeden $(x, y) \in \mathbb{R}^2$. Die gleiche Funktion **hat kein Maximum**, denn entlang der $x$-Achse haben wir $f(x, 0) = x^2 \to +\infty$.
:::

## Kritische Punkte und Satz von Fermat

:::definizione{#punto-critico titolo="Kritischer Punkt"}
$f$ haben partielle Ableitungen bei $(x_0, y_0)$, einem inneren Punkt der Definitionsmenge. Absatz $(x_0, y_0)$ ist **kritisch**(oder**stationär**) für $f$, wenn der Gradient abfällt, d. h. wenn die beiden Bedingungen erfüllt sind *zusammen*:
$$
\begin{cases}
f_x(x_0, y_0) = 0 \\[4pt]
f_y(x_0, y_0) = 0
\end{cases}
$$
Die kritischen Punkte zu finden bedeutet, dieses System von zwei Gleichungen in zwei Unbekannten zu lösen. An kritischen Punkten ist die Tangentialebene zum Graphen **horizontal**.
:::

::::teorema{#teorema-di-fermat titolo="Satz von Fermat in mehreren Variablen"}
$(x_0, y_0)$ sei ein lokaler Extrempunkt für $f$, innerhalb der Definitionsmenge, und nehme an, dass $f$ partielle Ableitungen bei $(x_0, y_0)$ hat. Dann ist $(x_0, y_0)$ ein **kritischer Punkt**:
$$
\nabla f(x_0, y_0) = (0, 0) .
$$
Der Satz sagt, wo man nach ungezwungenen Extrema suchen sollte: unter den **kritischen Punkten**, zusätzlich zu allen inneren Punkten, wo $f$ nicht partiell differenzierbar ist, und zu den Punkten des Randes des Definitionsmengen. Für $f(x, y) = x^2 + y^2 - 4x$ hat das System $f_x = 2x - 4 = 0$, $f_y = 2y = 0$ die *unique* Lösung $(2, 0)$, daher ist jedes unbeschränkte Extrem bei $(2, 0)$.

:::dimostrazione
$(x_0, y_0)$ sei ein lokaler Maximalpunkt (für das Minimum ist das Argument dasselbe). Die ein-variable Funktion $g(t) = f(t, y_0)$ wird in einer Umgebung von $t = x_0$ definiert, weil der Punkt innen zur Definitionsmenge ist, und es ist differenzierbar bei $x_0$ mit $g'(x_0) = f_x(x_0, y_0)$. Da $f$ ein lokales Maximum bei $(x_0, y_0)$ hat, hat die Beschränkung $g$ ein lokales Maximum bei der Innenstelle $x_0$, also durch **Fermats Satz in einer Variable** $g'(x_0) = 0$, das ist $f_x(x_0, y_0) = 0$. Mit dem gleichen Argument auf $h(t) = f(x_0, t)$ erhalten wir $f_y(x_0, y_0) = 0$.
:::
::::

:::richiamo{titolo="Satz von Fermat in einer Variablen"}
Wenn $x_0$ ein lokaler Extrempunkt für $g$ ist, ist das Innere der Definitionsmenge und $g$ ist bei $x_0$ differenzierbar, dann $g'(x_0) = 0$.
:::

:::definizione{#punto-di-sella titolo="Sattelpunkt"}
Ein kritischer Punkt, der nicht von der lokalen Extremität ist, wird **Sitzpunkt** genannt. Der Name stammt aus dem Graphen von $f(x, y) = x^2 - y^2$: Der Ursprung ist kritisch, aber $f(x, 0) = x^2 > 0$ und $f(0, y) = -y^2 < 0$ für $x, y \neq 0$, daher nimmt die Funktion in jeder Umgebung des Ursprungs Werte sowohl größer als auch kleiner als $f(0, 0) = 0$ und der Ursprung **ist kein Extremum**. Fermat's Theorem bietet eine *notwendige* Bedingung, nicht eine *notwendige* Bedingung, daher nach der Suche nach den kritischen Punkten ein Werkzeug benötigt wird, um sie zu klassifizieren.

::grafico{area="abs(x);-abs(x);-2.5;2.5" segmenti="-2.3,-2.3,2.3,2.3;-2.3,2.3,2.3,-2.3" punti="0,0,pieno" etichette="1.3,0.3,f > 0;-2.1,0.3,f > 0;0.15,1.6,f < 0;0.15,-1.9,f < 0" xmin=-2.5 xmax=2.5 ymin=-2.3 ymax=2.3 uguale=1 titolo="$f(x, y) = x^2 - y^2$ ist positiv in der bunten Region und negativ im Rest: in jeder Umgebung des Ursprungs nimmt beide Vorzeichen"}

:::

## Die Hesse-Matrix und die Klassifikation kritischer Punkte

:::definizione{#matrice-hessiana titolo="Hesse-Matrix"}
$f$ werden auf einer offenen Menge der Klasse $C^2$ sein. Die **Hesse-Matrix** von $f$ in $(x_0, y_0)$ ist die Matrix der zweiten Ableitungen
$$
H_f(x_0, y_0) =
\begin{pmatrix}
f_{xx}(x_0, y_0) & f_{xy}(x_0, y_0) \\[4pt]
f_{yx}(x_0, y_0) & f_{yy}(x_0, y_0)
\end{pmatrix} .
$$
Da $f$ von der Klasse $C^2$ ist, ist die Matrix durch **Schwarzs Satz** zusammenfallen, so dass die Matrix **symmetrisch** ist. In zwei Variablen spielt der Hessische die Rolle der zweiten Ableitung in einer Variable: Seine Bestimmtheit, im Sinne der unten definierten, klassifiziert die kritischen Punkte.
:::

:::definizione{#segno-matrice-simmetrica titolo="Definitheit einer symmetrischen Matrix"}
Eine symmetrische Matrix von $H$ Ordnung $2$ heißt

- **positive definitive** wenn seine Eigenwerte beide positiv sind;
- **negative definitiv** wenn seine Eigenwerte beide negativ sind;
- **indefinit** wenn es einen positiven und einen negativen Eigenwert hat;
- Semidefinit (degeneriert) wenn *mindestens ein* Eigenwert Null ist, das heißt, wenn $\det H = 0$.

Für eine Matrix der Ordnung $2$ kann ihre Bestimmtheit vom Determinanten und dem ersten Eintrag bestimmt werden, *ohne* die Eigenwerte zu berechnen: da $\det H$ das Produkt der Eigenwerte ist, bedeutet $\det H > 0$ Eigenwerte desselben Vorzeichens, wobei das gemeinsame Vorzeichen durch das Vorzeichen $f_{xx}$ gegeben wird, während $\det H < 0$ Eigenwerte gegenüberliegender Vorzeichen bedeutet. In $n$ Variablen verwendet dasselbe Kriterium die führenden Hauptmolls (Sylvester's Kriterium), für die wir auf den linearen Algebra-Kurs beziehen.
:::

::::teorema{#criterio-della-hessiana titolo="Klassifikation mit der Hesse-Matrix"}
$f$ werden von der Klasse $C^2$ und $(x_0, y_0)$ ein kritischer Punkt mit Hessian $H = H_f(x_0, y_0)$ sein.

- Wenn $\det H > 0$ und $f_{xx}(x_0, y_0) > 0$, dann $(x_0, y_0)$ ist ein **lokaler Minimalpunkt**.
- Wenn $\det H > 0$ und $f_{xx}(x_0, y_0) < 0$, dann $(x_0, y_0)$ ist ein **lokaler Maximalpunkt**.
- Wenn $\det H < 0$, dann $(x_0, y_0)$ ist ein **Sattelpunkt**.
- Wenn $\det H = 0$, das Kriterium ist *unbeschleunigt* und der Punkt muss direkt untersucht werden.

Bei den Berechnungen gilt das Kriterium so: Jeder kritische Punkt wird durch Auflösung des Systems $\nabla f = (0, 0)$ ermittelt, wobei die drei zweiten Ableitungen in der Ziffer berechnet werden und $\det H$ und $f_{xx}$ betrachtet werden.

:::dimostrazione
In der Nähe des kritischen Punktes wird der Leitbegriff des Unterschieds $f(x_0 + h, y_0 + k) - f(x_0, y_0)$ durch die quadratische Form bestimmt, die mit dem Hessischen verbunden ist. Sowohl
$$
q(h, k) = f_{xx}(x_0, y_0)\, h^2 + 2 f_{xy}(x_0, y_0)\, h k + f_{yy}(x_0, y_0)\, k^2 .
$$
An einem kritischen Punkt verschwinden die ersten Ableitungen, so dass die **Sekunden-Reihe Taylor Formel** gibt
$$
f(x_0 + h, y_0 + k) - f(x_0, y_0) = \frac{1}{2}\, q(h, k) + o\bigl(h^2 + k^2\bigr) \qquad \text{für } (h, k) \to (0, 0) .
$$
$\lambda_1 \leq \lambda_2$ seien die Eigenwerte von $H$. Durch lineare Algebra erfüllt die quadratische Form $\lambda_1 (h^2 + k^2) \leq q(h, k) \leq \lambda_2 (h^2 + k^2)$. Wenn $H$ positiv ist, dann $\lambda_1 > 0$ und
$$
f(x_0 + h, y_0 + k) - f(x_0, y_0) \geq \bigl(h^2 + k^2\bigr) \left( \frac{\lambda_1}{2} + \frac{o\bigl(h^2 + k^2\bigr)}{h^2 + k^2} \right) .
$$
Der zweite Faktor liegt bei $\dfrac{\lambda_1}{2} > 0$, so dass für die **Dauerhaftigkeit des Vorzeichens** in einer Umgebung von $(0, 0)$ positiv ist: der Unterschied ist positiv für $(h, k) \neq (0, 0)$ ziemlich klein und der Punkt ist von der lokalen Minimum. Wird $H$ als negativ definiert, gilt das Ergebnis $-f$. Wenn $H$ unbestimmt ist, sind es $v_1$ und $v_2$ Personenkraftwagen in der Regel $1$, die sich auf $\lambda_1 < 0$ und $\lambda_2 > 0$ beziehen. Entlang der Geraden für $(x_0, y_0)$ Direkte wie $v_1$ und $v_2$ hat $q(t v_i) = \lambda_i t^2$, dann
$$
f\bigl((x_0, y_0) + t\, v_i\bigr) - f(x_0, y_0) = t^2 \left( \frac{\lambda_i}{2} + \frac{o(t^2)}{t^2} \right) ,
$$
die für ausreichend kleine $t$ von $0$ abweicht, für $i = 1$ negativ und für $i = 2$ positiv ist. In jeder Umgebung des Punktes nimmt die Funktion Werte unter und über $f(x_0, y_0)$, also ist der Punkt ein Sattelpunkt.
:::
::::

:::esempio{titolo="Anwendung des Kriteriums"}
$f(x, y) = x^2 + 3y^2 - 6y$. Das System $f_x = 2x = 0$, $f_y = 6y - 6 = 0$ hat die einzigartige Lösung $(0, 1)$. Die zweiten Ableitungen sind $f_{xx} = 2$, $f_{yy} = 6$, $f_{xy} = 0$, $\det H = 12 > 0$ und $f_{xx} = 2 > 0$: Der Punkt $(0, 1)$ ist ein **lokaler Minimalpunkt**, mit $f(0, 1) = -3$.
:::

## Direkte Vorzeichenuntersuchung im entarteten Fall

:::osservazione{#caso-degenere titolo="Direkte Vorzeichenuntersuchung"}
Wenn $\det H = 0$ an der kritischen Stelle, die Klassifizierung durch die Untersuchung des Vorzeichens der Differenz erhalten
$$
f(x, y) - f(x_0, y_0)
$$
In der Nähe des Punktes. Wenn der Unterschied $\geq 0$ in einer Umgebung ist, ist der Punkt ein **lokaler Minimalpunkt**; wenn er $\leq 0$ ist, ein **lokaler Maximalpunkt**; wenn in *jedem*Viertel beide Vorzeichen benötigt wird, ist der Punkt ein**saddle-Punkt**. Zur Bestimmung des Vorzeichens werden zwei Techniken verwendet, die oft zusammen liegen: eine Summe nichtnegativer Größen (Quadrate, sogar Potenzen) zu erkennen oder die Differenz entlang Kurven, die durch den Punkt (Linien, Parabole) auf der Suche nach verschiedenen Vorzeichen verlaufen, zu berechnen. Für $f(x, y) = x^2 + y^4$ ist der Ursprung bei einem degenerierten Hessen kritisch, und da $f(x, y) \geq 0 = f(0, 0)$ überall, ist der Ursprung ein absoluter Minimalpunkt.
:::

:::attenzione
Entlang der Linien kann das Vorzeichen konstant *even* an einem Sattelpunkt sein. Für $f(x, y) = (y - x^2)(y - 4x^2)$ ist der Ursprung kritisch mit einem degenerierten Hessen und die Beschränkung auf jede Linie durch den Ursprung hat ein Minimum bei $0$; auf der Parabel $y = 2x^2$, stattdessen haben wir $f = -2x^4 < 0$, während auf der $y$-Achse haben wir $f = y^2 > 0$, daher ist der Ursprung ein **Sattelpunkt**. Eine endliche Anzahl von Einschränkungen kann extreme ausschließen, aber *nicht* reicht es aus, dies zu beweisen; die extreme zeigt sich mit einer gültigen Schätzung in einer ganzen Umgebung.

::grafico{f="2*x^2" area="4*x^2;x^2;-1.2;1.2" segmenti="-0.6,-0.6,1.2,1.2" punti="0,0,pieno" xmin=-1.2 xmax=1.2 ymin=-0.6 ymax=3 titolo="$f(x, y) = (y - x^2)(y - 4x^2)$ ist negativ zwischen den Parabeln $y = x^2$ und $y = 4x^2$ (farbige Region): nahe dem Ursprung jede Gerade, wie $y = x$ (gestrichelt), bleibt außerhalb der Region, während die Parabel $y = 2x^2$ bleibt darin"}

:::

## Globale Extremwerte auf kompakten Mengen

:::teorema{#weierstrass-in-piu-variabili titolo="Extremwertsatz von Weierstraß"}
$K \subset \mathbb{R}^2$ ein kompaktes Menge sein, d.h. geschlossen und beschränkt, und $f$ auf $K$ stetig sein lassen. Dann erreicht $f$ ein **absolutes Maximum und Minimum** auf $K$. Das Theorem garantiert, dass das Problem eine Lösung hat *vor* beginnen die Berechnungen sogar: auf einem Rechteck, einer Scheibe oder einem Dreieck (eingeschlossen) existiert immer das absolute Extrem einer stetigen Funktion. Das Theorem ist im Kapitel über Funktionen mehrerer Variablen in $\mathbb{R}^n$ angegeben; der Beweis verwendet Folgen in $\mathbb{R}^n$ und wird weggelassen.
:::

:::osservazione{#metodo-del-compatto titolo="Globale Extremwerte auf einer kompakten Menge bestimmen"}
Die absolute Extrema am $K$ wird an **Innenpunkten** oder an **Randpunkten** erreicht. Bei den Innenextrempunkten **Fermats Satz** gilt, daher sind die Kandidaten von drei Arten:

- die kritischen Punkte im Inneren bis $K$;
- alle Innenstellen, an denen $f$ nicht partiell differenzierbar ist;
- die Extrempunkte der Beschränkung von $f$ auf der Grenzwert von $K$.

Die Werte von $f$ bei *all* werden berechnet und verglichen: Der größte Wert ist das absolute Maximum, der kleinste ist das absolute Minimum. Eine Klassifizierung mit dem Hessen ist bei dieser Methode nicht erforderlich, da der endgültige Vergleich der Werte alles bestimmt; selbst ein innerer Sattelpunkt kann unter den Kandidaten bleiben, ohne Fehler zu verursachen.
:::

:::osservazione{#studio-della-frontiera titolo="Untersuchung des Randes"}
Die Beschränkung von $f$ auf der Grenzwert ist eine Funktion einer Variablen, die mit den Methoden der mathematischen Analyse 1 untersucht werden soll. Die beiden Techniken sind Substitution und Parametrisierung.

- **Substitution**: Auf den Abschnitten, in denen der Rand ein Diagramm ist, wird eine Variable aus der Randgleichung abgeleitet und ersetzt. Auf dem Segment $y = 2$, $x \in [0, 3]$ wird $g(x) = f(x, 2)$ von $[0, 3]$; auf dem Umfang $x^2 + y^2 = 1$ kann $y^2 = 1 - x^2$ durch $x \in [-1, 1]$ ersetzt werden, wenn $f$ von $y$ nur durch $y^2$ abhängt.
- **Parametrie**: Der Rand wird mit einem Parameter beschrieben und die zusammengesetzte Funktion untersucht. Für den Kreis $x^2 + y^2 = r^2$ setzt man $x = r\cos t$, $y = r\sin t$ mit $t \in [0, 2\pi]$ und Studien $g(t) = f(r\cos t, r\sin t)$.

Besteht der Grenzwert aus mehreren Teilen, wie z.B. den Seiten eines Rechtecks oder Dreiecks, wird jedes Stück einzeln untersucht und die **-Kreuzungspunkte** (die Eckpunkte) müssen unter den Kandidaten aufgenommen werden, da sie die Endpunkte der Intervalle der Einschränkungen sind.
:::

:::esempio{titolo="Globale Extremwerte auf einem Quadrat"}
$f(x, y) = xy$ auf dem Quadrat $K = [0, 1] \times [0, 1]$. Die Funktion ist stetig und $K$ ist kompakt, daher gibt es durch den **extremen Wertsatz** das Maximum und Minimum. Der einzige kritische Punkt ist der Ursprung, der *nicht* bei $K$ ist, also sind die Extreme am Rand. Auf den Seiten $x = 0$ und $y = 0$ haben wir $f = 0$; auf der Seite $x = 1$ ist die Einschränkung $g(y) = y$, auf $[0, 1]$, mit Werten von $0$ auf $1$; auf der Seite $y = 1$ ist die Einschränkung $g(x) = x$, mit den gleichen Werten. Der Vergleich ergibt das **absolute Maximum**$1$ bei $(1, 1)$ und das**absolute Minimum** $0$, das an allen Punkten der beiden Seiten der Achsen erreicht wird.

::grafico{curve="(t+abs(t))/2,(abs(t)-t)/2,-1,1" area="1;0;0;1" punti="1,1,pieno,massimo 1" etichette="0.3,-0.27,minimo 0" xmin=-0.4 xmax=1.6 ymin=-0.4 ymax=1.5 uguale=1 titolo="Quadrat $K = [0, 1] \times [0, 1]$: $f(x, y) = xy$ hat maximal $1$ im Scheitelpunkt $(1, 1)$ und mindestens $0$ auf beiden Seiten auf den Achsen (Farbe)"}

:::

## Extremwerte unter Nebenbedingungen mit Lagrange-Multiplikatoren

:::definizione{#estremo-vincolato titolo="Extremwert unter Nebenbedingungen"}
$f$ und $g$ werden die Funktionen der Klasse $C^1$ und $Z = \{ (x, y) : g(x, y) = 0 \}$ werden die Null-Set der Beschränkung. Ein Punkt $(x_0, y_0) \in Z$ ist **höchst gebunden**, wenn $f(x_0, y_0) \geq f(x, y)$ für jede $(x, y) \in Z$ bei $(x_0, y_0)$ liegt; ähnlich wenig. Das heißt, man sucht nach dem Extrema von $f$, das mit Gleichung $g(x, y) = 0$ auf die Kurve beschränkt ist. Fermat's Satz **gilt nicht**, weil die Punkte von $Z$ nicht innen $Z$: ein geeigneter *notwendig*Zustand benötigt wird, und es ist die**Lagrange Multiplikator-Theorem**.
:::

::::teorema{#moltiplicatori-di-lagrange titolo="Satz über Lagrange-Multiplikatoren"}
$f, g$ werden von der Klasse $C^1$ und $(x_0, y_0)$ ein eingeschränkter Extrempunkt für $f$ mit der Einschränkung $g(x, y) = 0$ sein. Wenn $\nabla g(x_0, y_0) \neq (0, 0)$, dann gibt es $\lambda \in \mathbb{R}$, genannt **Lagrange Multiplikator**, so dass
$$
\nabla f(x_0, y_0) = \lambda\, \nabla g(x_0, y_0) .
$$
Bei den eingeschränkten Extrempunkten sind die beiden Gradienten **parallel**: Die Niveaulinien von $f$ sind **tangent** zur Constraint-Kurve, da sie bei Überquerung des Pegels $f$ entlang der Constraint noch zunehmen würden.

:::dimostrazione
Da $\nabla g(x_0, y_0) \neq (0, 0)$ ist einer der beiden partielle Ableitungen von $g$ nicht Null; $g_y(x_0, y_0) \neq 0$ (im Fall $g_x \neq 0$ werden die Rollen der Variablen ausgetauscht). Im Namen des **Satz über implizite Funktionen**, in der Nähe von $(x_0, y_0)$ Gesamt $Z$ ist das Diagramm einer Funktion $y = \varphi(x)$ Klasse $C^1$ mit $\varphi(x_0) = y_0$ und
$$
\varphi'(x_0) = -\frac{g_x(x_0, y_0)}{g_y(x_0, y_0)} .
$$
Die ein-variable Funktion $h(x) = f(x, \varphi(x))$ hat ein lokales Extremum am Innenpunkt $x_0$, also durch **Fermats Satz** und durch die **Kettenregel**
$$
0 = h'(x_0) = f_x(x_0, y_0) + f_y(x_0, y_0)\, \varphi'(x_0)
= f_x(x_0, y_0) - f_y(x_0, y_0)\, \frac{g_x(x_0, y_0)}{g_y(x_0, y_0)} .
$$
Die Bestimmung $\lambda = \dfrac{f_y(x_0, y_0)}{g_y(x_0, y_0)}$, die Gleichheit ergibt sich aus dieser $f_x(x_0, y_0) = \lambda\, g_x(x_0, y_0)$ und die Definition von $\lambda$ ergibt sich aus jener $f_y(x_0, y_0) = \lambda\, g_y(x_0, y_0)$, die der Anspruch ist.
:::
::::

:::richiamo{titolo="Satz über implizite Funktionen"}
Wenn $g$ der Klasse $C^1$, $g(x_0, y_0) = 0$ und $g_y(x_0, y_0) \neq 0$ entspricht, dann ist nahe $(x_0, y_0)$ der Nullsatz von $g$ der Graph einer Funktion $y = \varphi(x)$ der Klasse $C^1$ mit $\varphi'(x) = -\dfrac{g_x(x, \varphi(x))}{g_y(x, \varphi(x))}$.
:::

:::osservazione{#sistema-di-lagrange titolo="Das Lagrange-Gleichungssystem"}
Das Theorem verwandelt die Suche nach eingeschränkten Extrema in die Lösung des **-Systems von drei Gleichungen** in den drei Unbekannten $x$, $y$, $\lambda$:
$$
\begin{cases}
f_x(x, y) = \lambda\, g_x(x, y) \\[4pt]
f_y(x, y) = \lambda\, g_y(x, y) \\[4pt]
g(x, y) = 0
\end{cases}
$$
Die Lösungen des Systems, zusammen mit beliebigen Punkten der Beschränkung mit $\nabla g = (0, 0)$, sind die Kandidaten. Wenn die Beschränkung ein kompakter Satz ist, durch den **extreme Wert Satz** das Maximum und das Minimum vorhanden und werden durch den Vergleich der Werte von $f$ an den Kandidaten gefunden. Wenn die Bindung *nicht* Es ist kompakt, die Existenz geht **gesondert begründet**, zum Beispiel durch die Untersuchung des Verhaltens von $f$ auf dem Weg zur unendlichen Bindung. Der Wert von $\lambda$ dient nur zur Lösung des Systems und erscheint in der Regel nicht in der Antwort.
:::

:::esempio{titolo="Maximum und Minimum auf einem Kreis"}
Extrema von $f(x, y) = x + y$ mit Einschränkungen $g(x, y) = x^2 + y^2 - 2 = 0$. Der Gradient $\nabla g = (2x, 2y)$ verschwindet *nur* am Ursprung, der nicht zur Beschränkung gehört, so dass alle Kandidaten das System lösen
$$
\begin{cases}
1 = 2\lambda x \\[4pt]
1 = 2\lambda y \\[4pt]
x^2 + y^2 = 2
\end{cases}
$$
Von den ersten beiden Gleichungen $\lambda \neq 0$ und $x = y = \dfrac{1}{2\lambda}$; in die dritte zu ersetzen erhalten wir $2x^2 = 2$, daher $x = \pm 1$. Die Kandidaten sind $(1, 1)$ mit $f = 2$ und $(-1, -1)$ mit $f = -2$; da der Umfang kompakt ist, ist der **maximale gebunden**$2$ und der**minimum gebunden** $-2$.

::grafico{curve="sqrt(2)*cos(t),sqrt(2)*sin(t),0,6.29" segmenti="-0.4,2.4,2.4,-0.4;-2.2,2.2,2.2,-2.2;-2.4,0.4,0.4,-2.4" vettori="1,1,1.6,1.6,∇f" punti="1,1,pieno;-1,-1,pieno" etichette="1.65,0.55,x + y = 2;-2.45,-0.9,x + y = −2" xmin=-2.6 xmax=2.6 ymin=-2.5 ymax=2.5 uguale=1 titolo="Die $x^2 + y^2 = 2$- und die $x + y = k$-Level-Richtung für $k = -2, 0, 2$ (unterlegt): höchstens $(1, 1)$ und mindestens $(-1, -1)$ ist die Level-Richtung tangential und $\nabla f$ ist orthogonal für beide"}

:::

:::attenzione
Die Voraussetzung $\nabla g \neq (0, 0)$ darf *nicht* entfallen. Auf der Kurve $g(x, y) = y^3 - x^2 = 0$ hat die Funktion $f(x, y) = y$ im Ursprung ein **Minimum unter der Nebenbedingung**, denn auf der Kurve gilt $y = x^{\frac{2}{3}} \geq 0$. Das Lagrange-System verlangt $(0, 1) = \lambda\,(-2x, 3y^2)$. Im Ursprung ergibt das $(0, 1) = (0, 0)$, also einen Widerspruch. Das Verfahren erfasst den Ursprung nicht, weil $\nabla g(0, 0) = (0, 0)$ gilt. Punkte der Nebenbedingung, in denen der Gradient von $g$ verschwindet, müssen daher **gesondert** in die Kandidatenliste aufgenommen werden.

::grafico{f="cbrt(x*x)" punti="0,0,pieno" xmin=-2 xmax=2 ymin=-0.6 ymax=2 titolo="Unter der Nebenbedingung $y^3 - x^2 = 0$, also $y = \sqrt[3]{x^2}$, hat die Funktion $f(x, y) = y$ im Ursprung ein Minimum. Dort gilt $\nabla g = (0, 0)$ und die Kurve hat eine Spitze."}

:::

## Zwei Nebenbedingungen in drei Variablen

:::teorema{#due-vincoli titolo="Multiplikatoren bei zwei Nebenbedingungen"}
Seien Sie $f, g, h$ Klasse $C^1$ in $\mathbb{R}^3$ und sei $(x_0, y_0, z_0)$ ein extremer Punkt für $f$ auf der Menge, die durch die beiden gleichzeitigen Bedingungen definiert wird
$$
\begin{cases}
g(x, y, z) = 0 \\[4pt]
h(x, y, z) = 0
\end{cases}
$$
die im Allgemeinen eine Raumkurve ist, die Schnittstelle zweier Oberflächen. Wenn $\nabla g$ und $\nabla h$ an der Stelle **linear unabhängig** sind, dann gibt es $\lambda, \mu \in \mathbb{R}$ solcher Art, dass
$$
\nabla f(x_0, y_0, z_0) = \lambda\, \nabla g(x_0, y_0, z_0) + \mu\, \nabla h(x_0, y_0, z_0) .
$$
Das resultierende System hat **fünf Gleichungen** in den fünf Unbekannten $x$, $y$, $z$, $\lambda$, $\mu$. Der typische Fall ist die Schnittmenge einer Kugel mit einer Ebene; wenn eine der Einschränkungen explizit gelöst werden kann, ist es praktisch, sie zu ersetzen und in zwei Variablen auf eine einzige Einschränkung zu reduzieren.
:::

## Geometrische Optimierungsaufgaben

:::osservazione{#impostazione-problemi-geometrici titolo="Ansatz für eine geometrische Aufgabe"}
Ein geometrisches Optimierungsproblem erfordert die Abbildung, die eine maximale oder minimale Größe (Bereich, Volumen, Entfernung, Kosten) unter einem zugewiesenen Zustand macht. Die Einrichtung *immer* folgt den gleichen Schritten.

- Die Variablen werden gewählt, d.h. die Messungen, die die Figur bestimmen, mit den geometrischen Einschränkungen ($x > 0$ für eine Länge).
- Die zu optimierende **objektive Funktion** wird zusammen mit der **constraint Gleichung** geschrieben, die die Variablen verbindet.
- Das Problem wird durch Substitution gelöst, indem eine Variable aus der Beschränkung herausgeholt wird, um auf eine Funktion einer Variablen oder mit Lagrange Multiplikatoren zu reduzieren; mit zwei Variablen und einer Beschränkung, die explizit gelöst werden kann, ist Substitution in der Regel schneller.
- Man rechtfertigt, dass das Extremum gefunden ist wirklich absolut: mit dem Extremwertsatz, wenn die Definitionsmenge kompakt ist, sonst durch das Studium der objektiven Funktion an den Enden der Definitionsmenge (zum Beispiel, ein Volumen, das neigt zu $0$ am Rand macht die einzigartige innenkritische Punkt ein Maximum).

Für Entfernungen ist es praktisch, den **Quadrat der Distanz** zu optimieren, der die gleichen Extrempunkte wie der Abstand hat und die Quadratwurzel in den Berechnungen vermeidet.
:::

:::esempio{titolo="Rechteck mit maximalem Flächeninhalt"}
Unter den Rechtecken mit Perimeter $20$ suchen wir nach dem mit maximaler Fläche. Die Beschriftung durch $x$ und $y$ die Abmessungen, mit $x, y > 0$, die Beschränkung ist $2x + 2y = 20$, das ist $y = 10 - x$ mit $x \in (0, 10)$, und das Ziel wird
$$
A(x) = x\,(10 - x) = 10x - x^2 .
$$
Da $A'(x) = 10 - 2x$ erst bei $x = 5$ verschwindet, $A$ vor und nach dem Absinken, ist das **absolute Maximum**am $(0, 10)$ $A(5) = 25$, das durch das**square** der Seite $5$ erreicht wird. Am Ende der Definitionsmenge neigt die Fläche zu $0$, in Übereinstimmung mit der Tatsache, dass das Maximum ist innen.

::grafico{f="x*(10-x)" xmin=0 xmax=10 ymin=0 ymax=30 punti="5,25,pieno" nomi="x,A" legenda="A(x) = x(10 - x)" titolo="Der Bereich $A(x) = x(10 - x)$ der Rechtecke des Umkreises $20$: der Maximum ist im Scheitelpunkt, für $x = 5$"}

:::
