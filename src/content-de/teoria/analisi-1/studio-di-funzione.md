---
titolo: "Kurvendiskussion"
sommario: "Die vollständige Kurvendiskussion mit Kriterien für Maxima, Minima und Wendepunkte, der Untersuchung der Konvexität und einer Skizze des Funktionsgraphen."
---

## Ablauf einer Kurvendiskussion

:::definizione{#schema-dello-studio titolo="Ablauf einer Kurvendiskussion"}
**Das Studium einer Funktion** bedeutet, dass aus ihrem Ausdruck die Eigenschaften differenziert werden, die ihren Graphen bestimmen. *Jede* Schritt basiert auf einem Ergebnis der Theorie:

- Definitionsmenge: Bedingungen für die Definition des Ausdrucks (Null-Nenner, positive Argumente von Logarithmen, nichtnegative Radicands von Gleichindexwurzeln), die als System vorgeschrieben werden, wenn es mehr als ein System gibt;
- Symmetrien und Periodizität: $f(-x) = f(x)$ für eine gleich große Funktion (symmetrische Darstellung gegenüber der Achse $y$), $f(-x) = -f(x)$ für eine ungerade Funktion (symmetrische Darstellung gegenüber der Herkunft), $f(x + T) = f(x)$ für eine Periode, die nur über einen Zeitraum untersucht wird;
- Vorzeichen und Schnitte mit den Achsen: die Ungleichung $f(x) > 0$ und die Gleichung $f(x) = 0$; wenn die Gleichung nicht auf algebraischem Wege gelöst wird, werden die Nullstellen mit dem Nulltheorem lokalisiert;
- Grenzwerte an den Endpunkten der Definitionsmenge und der Asymptoten: Definitionen von Grenzwerten und Asymptote aus dem Kapitel über Grenzwerte;
- Stetigkeit: Stetigkeitstheoretik der Grundfunktionen und der Operationen zwischen stetigen Funktionen;
- Ableitung und Ableitung vor: Ableitungsregeln für Ableitungen; an Anschlusspunkten, Grenzwert des Nachschubverhältnisses oder seitliche Grenzwerte von $f'$;
- Monotonie und stationäre Punkte: Monotoniekriterium;
- relative und absolute Höchst- und Mindestwerte: Fermat-Theorem, Kriterium der ersten Ableitung, Kriterium der zweiten Ableitung, Weierstraßess-Theorem;
- Konkavität, Konvexibilität und Wendepunkte: Charakterisierung der Konvivalität mit der zweiten Ableitung;
- qualitatives Diagramm: Zusammenfassung aller Informationen in einem kohärenten Design.
:::

:::osservazione
Die Schritte werden aufeinander überprüft. Wenn die Sign-Studie $f(x) > 0$ auf einem Intervall gibt und die Berechnung von Grenzwerten $f(x) \to -\infty$ an einem ihrer Endpunkte ergibt, ist *mindestens ein* der beiden Ergebnisse **falsch**; wenn die Funktion gleich ist, erscheinen Maxima, Minima und Wendepunktspunkte in symmetrischen Paaren. Eine **Kohärenzkontrolle** zwischen den Schritten zeigt Rechenfehler vor dem Diagrammdesign auf.
:::

## Monotonie und stationäre Stellen

:::teorema{#test-di-monotonia titolo="Monotoniekriterium"}
Sowohl $f$ stetig auf einem Bereich $I$ und differenziert werden kann in den inneren Punkten von $I$.

- Wenn $f'(x) > 0$ an jedem Innenpunkt, $f$ ist **streng erhöht** auf $I$.
- Wenn $f'(x) < 0$ an jedem inneren Punkt, $f$ ist **streng monoton fallend** nach $I$.
- Wenn $f'(x) = 0$ an jedem inneren Punkt, $f$ ist **Konstante** nach $I$.

Das Theorem folgt aus dem **Mittelwertsatz der Differentialrechnung** und der Beweis ist im Kapitel über Ableitungen. In der Kurvendiskussion wird die Ungleichung $f'(x) > 0$ gelöst und das Ergebnis in der Vorzeichentabelle dargestellt: Auf jedem Bereich, in dem $f'$ konstante Vorzeichen hat, wird die Monotonie bestimmt.
:::

:::definizione{#punti-stazionari titolo="Stationäre Stelle"}
Ein $x_0$ innerer Punkt der Definitionsmenge, mit $f$ abgeleitet in $x_0$ und $f'(x_0) = 0$, heißt **stationär**: die Tangente gerade in $(x_0, f(x_0))$ ist horizontal. Die stationären Punkte sind die natürlichen Kandidaten für die maximalen und minimalen relativen Inneren, und ihre Art wird anhand der Kriterien der ersten und zweiten Ableitung festgelegt.
:::

:::attenzione
Das Monotoniekriterium gilt auf einem *Intervall*. Auf die Vereinigung getrennter Intervalle lässt es sich *nicht* direkt anwenden. Für $f(x) = \dfrac{1}{x}$ haben wir $f'(x) = -\dfrac{1}{x^2} < 0$ an jedem Punkt der Definitionsmenge, daher $f$ ist auf $(-\infty, 0)$ und auf $(0, +\infty)$ separat; auf der Gewerkschaft ist es **nicht**, weil $f(-1) = -1 < 1 = f(1)$.

::grafico{f="1/x" xmin=-4 xmax=4 ymin=-4 ymax=4 asintoti="x=0" punti="-1,-1,pieno;1,1,pieno" titolo="Die Funktion $y = \dfrac{1}{x}$ fällt auf $(-\infty, 0)$ und auf $(0, +\infty)$, dennoch gilt $f(-1) = -1 < 1 = f(1)$"}

:::

## Lokale Maxima und Minima

:::definizione{#massimi-minimi-relativi titolo="Lokales Maximum und Minimum"}
Sowohl $f : A \to \mathbb{R}$. Ein Punkt $x_0 \in A$ beträgt **relativ max.**(oder lokal max.), wenn es eine $U$ von $x_0$ gibt, die $f(x) \leq f(x_0)$ für jeden $x \in U \cap A$ beträgt;**rel.min.** wenn unter den gleichen Bedingungen $f(x) \geq f(x_0)$. Der Wert $f(x_0)$ wird als der relative Höchstwert (oder der relative Mindestwert) bezeichnet, der Punkt $x_0$ der maximalen (oder minimalen) Punkt. Die Suche nach diesen Punkten basiert auf dem Theorem von Fermat, das im Kapitel über Ableitungen gezeigt wurde.
:::

:::richiamo{titolo="Satz von Fermat"}
Wenn $x_0$ in der Definitionsmenge ist, ist $f$ bei $x_0$ und $x_0$ ein relativer Maximum oder Minimumpunkt, dann $f'(x_0) = 0$.
:::

:::osservazione
Das **Theorem von Fermat** reduziert die Suche nach Maximal- und Minimalwerten für drei Kandidatenfamilien: stationäre Punkte, Punkte, in denen $f$ nicht differenziert werden kann, die Enden der Definitionsmenge, in denen Theorem nicht angewendet wird, weil der Punkt nicht innen ist. Das Theorem *kann nicht* umgekehrt werden: $f(x) = x^3$ hat $f'(0) = 0$, aber $0$ ist weder ein Maximum noch ein Minimum, da die Funktion streng erhöht wird.
:::

## Kriterien zur Klassifikation stationärer Stellen

:::teorema{#criterio-derivata-prima titolo="Kriterium der ersten Ableitung"}
Sowohl $f$ stetig in $x_0$ und differenzierbar in einem Kreis von $x_0$, außer am mehr als $x_0$ selbst.

- Wenn $f'(x) > 0$ links von $x_0$ und $f'(x) < 0$ rechts, ist $x_0$ ein **relativer Maximum** Punkt.
- Wenn $f'(x) < 0$ nach links und $f'(x) > 0$ nach rechts, ist $x_0$ ein **relatives Minimum** Punkt.
- Hat der $f'$ das gleiche Vorzeichen auf beiden Seiten, so ist $x_0$ weder von Maximum noch von Minimum.

Das Kriterium folgt dem Monotoniekriterium auf die beiden Seiten von $x_0$. *Nicht* erfordert die Ableitung in $x_0$, dann rangiert auch die Knickpunkte und die Kuppiden; in der Praxis entspricht es dem Lesen der Zeile von $f'$ in der Vorzeichentabelle.
:::

:::teorema{#criterio-derivata-seconda titolo="Kriterium der zweiten Ableitung"}
Sowohl $f$ kann zweimal in $x_0$ mit $f'(x_0) = 0$ differenziert werden.

- Wenn $f''(x_0) > 0$, $x_0$ ein **relativer Mindestwert** ist.
- Wenn $f''(x_0) < 0$, $x_0$ ein **relativer Maximum**-Punkt ist.
- Wenn $f''(x_0) = 0$, das Kriterium *nicht* entscheidet: $x^4$, $-x^4$ und $x^3$ haben verschwindende erste und zweite Ableitungen in $0$, die jeweils ein Minimum, ein Maximum, weder ein oder zwei Punkte ist.

::grafico{f="x^4;-x^4;x^3" xmin=-1.6 xmax=1.6 ymin=-2 ymax=2 punti="0,0,pieno" titolo="Bei $y = x^4$ (farbig), $y = -x^4$ (gestrichelt) und $y = x^3$ (rot) sind die erste und die zweite Ableitung an der Stelle $0$ jeweils null. Dort hat die erste Funktion ein Minimum, die zweite ein Maximum und die dritte einen Wendepunkt"}

Das Kriterium ist bequem, wenn das Vorzeichen von $f'$ hart arbeitet und der Wert $f''(x_0)$ schnell berechnet wird.
:::

:::teorema{#criterio-derivate-successive titolo="Kriterium der höheren Ableitungen"}
Sowohl $f$ abnehmbar $n$ mal in $x_0$, mit $n \geq 2$ und
$$
f'(x_0) = f''(x_0) = \dots = f^{(n-1)}(x_0) = 0, \qquad f^{(n)}(x_0) \neq 0 .
$$
Aus dem **Taylorformel** (Kapitel über Ableitungen) folgt
$$
f(x) - f(x_0) = \frac{f^{(n)}(x_0)}{n!}\,(x - x_0)^n + o\bigl((x - x_0)^n\bigr) ,
$$
Also nahe bei $x_0$ hat der Unterschied $f(x) - f(x_0)$ das Vorzeichen von Taylors Term.

- Wenn $n$ *even* und $f^{(n)}(x_0) > 0$ ist, ist $x_0$ ein relativer Mindestpunkt; wenn $f^{(n)}(x_0) < 0$ ein relativer Maximalpunkt.
- Wenn $n$ ist *ungerade*, $x_0$ Es ist weder von maximal noch von minimal; es ist ein **Horizontal-Tensid-Wendepunkt**.

Für $f(x) = x^4$ in $0$ Die ersten drei Ableitungen sind null und $f^{(4)}(0) = 24 > 0$, mit $n = 4$ gleich, also $0$ Das ist ein Minimum.
:::

:::esempio{titolo="Die drei Kriterien an derselben Funktion"}
$f(x) = x^4 - 4x^3$, $f'(x) = 4x^3 - 12x^2 = 4x^2(x - 3)$, stationäre Punkte $0$ und $3$. Aus der zweiten Ableitung $f''(x) = 12x^2 - 24x$ erhalten wir $f''(3) = 36 > 0$, daher ist $3$ ein **relativer Mindestpunkt**, mit $f(3) = -27$. Da $f''(0) = 0$ in $0$ das Kriterium der zweiten Ableitung nicht entscheidet; die erste Ableitung ist negativ sowohl links als auch rechts von $0$, weil der Faktor $4x^2$ positiv ist und $x - 3 < 0$, so $0$ ist weder von der maximalen noch von der minimalen. Alternativ $f'''(0) = -24 \neq 0$ mit $n = 3$ ungeraden, daher ist $0$ ein **Einbiegungspunkt mit einer horizontalen Tangente**.

::grafico{f="x^4-4*x^3" xmin=-2 xmax=5 ymin=-30 ymax=15 titolo="Die Funktion $y = x^4 - 4x^3$ hat ein Minimum bei $x = 3$ und einen Wendepunkt mit waagerechter Tangente bei $x = 0$"}

:::

## Globale Maxima und Minima

:::definizione{#massimi-minimi-assoluti titolo="Globales Maximum und Minimum"}
$x_0 \in A$ ist ein **absolutes Maximum**für $f : A \to \mathbb{R}$, wenn $f(x) \leq f(x_0)$ für $x \in A$; es ist ein**absolutes Minimum**, wenn $f(x) \geq f(x_0)$ für alle $x \in A$. Wenn $f$ auf einem geschlossenen und beschränkten Intervall $[a, b]$ stetig ist, garantiert der **extreme Wertsatz** (Kapitel auf Grenzwerte) das absolute Maximum und Minimum; durch Fermat's Satz sind sie unter den inneren stationären Punkten, den Innenpunkten der Nichtdifferenzierbarkeit und den Endpunkten $a$ und $b$ zu suchen. Das absolute Maximum ist der größte der Werte von $f$ an diesen Stellen, das absolute Minimum das kleinste.
:::

:::esempio{titolo="Maximum und Minimum auf einem abgeschlossenen Intervall"}
$f(x) = x^3 - 3x$ von $[0, 2]$. Die Funktion ist überall abnehmbar und $f'(x) = 3x^2 - 3$ storniert in $x = 1$; Punkt $x = -1$ gehört nicht zum Bereich. Die Kandidaten sind $0$, $1$ und $2$, mit
$$
f(0) = 0, \qquad f(1) = -2, \qquad f(2) = 2 ,
$$
Das **absolute Minimum**ist $-2$, das bei $x = 1$ erreicht wird, und das**absolute Maximum** ist $2$, das bei $x = 2$ erreicht wird.

::grafico{f="x^3-3*x+0*sqrt(x*(2-x));x^3-3*x+0*sqrt(x*(x-2))" xmin=-2.3 xmax=2.6 ymin=-3 ymax=3.5 punti="0,0,pieno;1,-2,pieno,min;2,2,pieno,max" titolo="Die Funktion $y = x^3 - 3x$ ist auf $[0, 2]$ farbig dargestellt. Das globale Minimum $-2$ wird an der stationären Stelle $x = 1$ angenommen, das globale Maximum $2$ am Randpunkt $x = 2$. Die stationäre Stelle $x = -1$ liegt außerhalb des Intervalls"}

:::

:::osservazione
Auf einer nicht geschlossenen oder nicht gebundenen Definitionsmenge ist die Existenz eines absoluten Maximums und Minimums *nicht* garantiert und wird mit Grenzwerte entschieden. Wenn $f(x) \to +\infty$ an einem Endpunkt der Definitionsmenge, das absolute Maximum **nicht existiert**; wenn $f$ beschränkt ist, aber das Supremum kein erreichter Wert ist, existiert das Maximum nicht und die Funktion hat nur ein Supremum.
:::

## Konvexe und konkave Funktionen

:::definizione{#convessita titolo="Konvexe und konkave Funktionen"}
$f$ ist **convex** bei einem Intervall von $I$, wenn für alle $x_1, x_2 \in I$ und alle $t \in [0, 1]$
$$
f\bigl((1 - t)\,x_1 + t\,x_2\bigr) \leq (1 - t)\,f(x_1) + t\,f(x_2) ,
$$
Das bedeutet, dass keine Verbindungsstrecke zwischen zwei Punkten des Graphen unterhalb des Graphen verläuft. Die Funktion $f$ ist **konkav**, wenn die umgekehrte Ungleichung gilt, also wenn $-f$ konvex ist. Gelten für $x_1 \neq x_2$ und $0 < t < 1$ die strengen Ungleichungen, spricht man von strenger Konvexität bzw. strenger Konkavität. Die Definition setzt Differenzierbarkeit *nicht* voraus. Bei zweimal differenzierbaren Funktionen kann man die zweite Ableitung zur Prüfung heranziehen.

::grafico{f="x^2" xmin=-2 xmax=3 ymin=-0.5 ymax=5.5 segmenti="-1,1,2,4" punti="-1,1,pieno,A;2,4,pieno,B" titolo="Die Funktion $y = x^2$ ist konvex. Die Verbindungsstrecke zwischen $A = (-1, 1)$ und $B = (2, 4)$ liegt über dem Graphen"}

:::

:::teorema{#convessita-derivata-seconda titolo="Konvexität und zweite Ableitung"}
Sowohl $f$ auf einem Intervall zweimal differenzierbar $I$. $f$ ist **konvex** nach $I$ *genau dann, wenn* $f''(x) \geq 0$ für alle $x \in I$; wenn $f''(x) > 0$ an den inneren Stellen, $f$ ist streng konvex. $f$ ist ebenfalls **concave** auf $I$ wenn und nur wenn $f''(x) \leq 0$. Die konvexe Wirkung entspricht dem Wachstum von $f'$, das Ergebnis folgt dem Monotoniekriterium von $f'$, und die Gleichwertigkeit von konvexer Wirkung und Wachstum von $f'$ wird ohne Nachweis angenommen. In der Kurvendiskussion wird die Konkavität aus der in der Vorzeichentabelle angegebenen Ungleichung $f''(x) > 0$ abgeleitet.
:::

:::teorema{#convessita-e-tangente titolo="Lage des Graphen zur Tangente"}
Sowohl $f$ über einen Bereich differenziert werden kann $I$. $f$ ist auf $I$ *genau dann, wenn* für alle $x_0 \in I$ Die Abbildung ist: **über der Tangente** in $x_0$, d.h
$$
f(x) \geq f(x_0) + f'(x_0)\,(x - x_0) \qquad \text{für alle } x \in I ;
$$
für eine konkave Funktion liegt der Graph **unter jeder Tangente**. Aus dem Theorem werden Ungleichungen gewonnen: $e^x$ ist auf $\mathbb{R}$ konvex, weil seine zweite Ableitung $e^x$ positiv ist, und die Tangente in $0$ ist die Gerade $y = 1 + x$, dann $e^x \geq 1 + x$ für alle $x \in \mathbb{R}$.
:::

:::esempio
$f(x) = e^x$ und Tangente in $0$. Die Grafik berührt die Gerade $y = 1 + x$ *nur* unter Punkt $(0, 1)$ und es ist **oben** in jedem anderen Punkt der Funktion, wie bei jeder streng konvexen Funktion und jeder ihrer Tangenten.

::grafico{f="exp(x);1+x" xmin=-3 xmax=2.5 ymin=-2 ymax=8 punti="0,1,pieno" titolo="Die Funktion $y = e^x$ ist konvex. Ihr Graph liegt oberhalb der Tangente an der Stelle $0$, der gestrichelten Geraden $y = 1 + x$, und berührt sie dort"}

:::

::::teorema{#metodo-di-newton titolo="Newton-Verfahren"}
Sowohl $f$ zweimal in $[a, b]$ differenziert werden und die Bedingungen gelten
$$
\begin{cases}
f(a) < 0 < f(b) \\[4pt]
f'(x) > 0 \quad \text{für alle } x \in [a, b] \\[4pt]
f''(x) \geq 0 \quad \text{für alle } x \in [a, b]
\end{cases}
$$
Dann hat $f$ eine *unique*-Null $\xi$ in $(a, b)$, und die Sequenz definiert durch
$$
x_0 = b , \qquad x_{n+1} = x_n - \frac{f(x_n)}{f'(x_n)}
$$
ist monoton fallend und beträgt $\xi$. Die Nummer $x_{n+1}$ ist der Schnittpunkt mit der Achse $x$ der Tangente in der Abbildung in Punkt $(x_n, f(x_n))$, weshalb das Verfahren auch als **Tentenmethode bezeichnet wird**. In den anderen Fällen, in denen $f'$ und $f''$ konstante Vorzeichen haben, ist das gleiche Ergebnis zu verzeichnen, angefangen mit dem Extrem, in dem $f$ das Vorzeichen von $f''$ hat. Die Methode ist annähernd die Lösung der nicht relöslichen Gleichungen, die auf algebraischem Wege gelöst werden können, und erreicht in der Regel die gleiche Genauigkeit wie die Zweischnittmethode mit einer wesentlich geringeren Anzahl von Schritten.

:::dimostrazione
Die Funktion $f$ ist stetig und streng in $[a, b]$ gewachsen, weil $f' > 0$, also für das **Theorem der Nullen** eine Null $\xi \in (a, b)$ hat, die einzigartig ist. Da $f'' \geq 0$ konvex ist und seine Grafik über jeder Tangente steht: für jeden $n$ so, dass $x_n \in [a, b]$ gilt
$$
f(x) \geq f(x_n) + f'(x_n)\,(x - x_n) \qquad \text{für alle } x \in [a, b] .
$$
Es zeigt sich durch Induktion, dass $\xi \leq x_n \leq b$ pro $n$. Für $n = 0$ ist das Grundstück wahr, weil $x_0 = b$. Jetzt sei es $\xi \leq x_n \leq b$. Da $f$ wächst, $f(x_n) \geq f(\xi) = 0$, also $x_{n+1} = x_n - \dfrac{f(x_n)}{f'(x_n)} \leq x_n \leq b$. Außerdem ergibt die Ungleichung des Tangens, berechnet in $x = \xi$, $0 = f(\xi) \geq f(x_n) + f'(x_n)\,(\xi - x_n)$; Division durch $f'(x_n) > 0$ ergibt $\xi \leq x_n - \dfrac{f(x_n)}{f'(x_n)} = x_{n+1}$. Die Folge ist daher degressiv und unter $\xi$ beschränkt und für das **Theorem über monotone Folgen** entspricht es eines Grenzwerts von $\ell \in [\xi, b]$. Die Aufgaben $f$ und $f'$ sie sind stetig und $f'(\ell) > 0$, und deshalb geht es um der Grenzwert in dem Bericht, der $x_{n+1}$ man erhält $\ell = \ell - \dfrac{f(\ell)}{f'(\ell)}$, d.h $f(\ell) = 0$. Für die Eindeutigkeit der Null ergibt $\ell = \xi$.
:::
::::

:::richiamo{titolo="Konvergenzsatz für monotone Folgen"}
Eine monotone und beschränkte Reihenfolge ist konvergierend.
:::

:::esempio{titolo="Quadratwurzel mit dem Newton-Verfahren berechnen"}
Für $f(x) = x^2 - 2$ nach $[1, 2]$ es gilt $f(1) = -1 < 0 < 2 = f(2)$, $f'(x) = 2x > 0$ und $f''(x) = 2 > 0$, so dass die Annahmen erfüllt sind und die Null ist $\sqrt{2}$. Die Formel wird
$$
x_{n+1} = x_n - \frac{x_n^2 - 2}{2x_n} = \frac{1}{2} \left( x_n + \frac{2}{x_n} \right) ,
$$
und ausgehend von $x_0 = 2$ wird es erreicht
$$
x_1 = \frac{3}{2} , \qquad x_2 = \frac{17}{12} \approx 1{,}41667 , \qquad x_3 = \frac{577}{408} \approx 1{,}414216 .
$$
Da $\sqrt{2} = 1{,}414213\ldots$, der dritte Term bereits fünf Dezimalstellen hat, sind sie genau. Bei $f(x) = x^2 - k$, $k > 0$ wird die Formel $x_{n+1} = \dfrac{1}{2} \left( x_n + \dfrac{k}{x_n} \right)$ für die annähernde Berechnung von $\sqrt{k}$ verwendet.
:::

## Wendepunkte

:::definizione{#punti-di-flesso titolo="Wendepunkt"}
Ein Punkt $x_0$ innerhalb der Definitionsmenge ist **flexo**, wenn $f$ in $x_0$ fortgesetzt wird, erlaubt das Diagramm Tangente in $(x_0, f(x_0))$, möglicherweise vertikal, und es gibt eine $x_0$ herum, in der $f$ konvex ist einerseits und konkav auf der anderen Seite. An einem Wendepunkt ist der Graph **Kreuze** seine eigene Tangente. Die Wendepunkte wird horizontal tangential, wenn $f'(x_0) = 0$, schräg tangential, wenn $f'(x_0) \neq 0$, tangential vertikal tangential, wenn das Verhältnis nach oben $+\infty$ oder $-\infty$ beträgt.

::grafico{f="sin(x);x" xmin=-3.6 xmax=3.6 ymin=-2 ymax=2 punti="0,0,pieno" titolo="Der Graph von $y = \sin x$ hat im Ursprung einen Wendepunkt mit schiefer Tangente. Er kreuzt die gestrichelte Tangente $y = x$ und liegt für $x < 0$ oberhalb und für $x > 0$ unterhalb der Tangente"}

:::

:::teorema{#flessi-derivata-seconda titolo="Notwendige Bedingung für einen Wendepunkt"}
Wenn $x_0$ ein Wendepunktuspunkt ist und $f$ zweimal in $x_0$ differenziert werden kann, dann $f''(x_0) = 0$. Die Kandidaten sind daher die Nullstellen von $f''$ und die Punkte, an denen $f''$ nicht existiert; ein Kandidat ist ein Wendepunkt, wenn $f''$ **das Vorzeichen** durch die Charakterisierung der Konvexität durch die zweite Ableitung ändert.
:::

:::attenzione
Das Verschwinden der zweiten Ableitung ist ein *notwendiger*aber*nicht ausreichend*Zustand. $f(x) = x^4$ hat $f''(x) = 12x^2$, Null bei $0$, aber ohne eine Änderung des Vorzeichens, daher $0$**ist kein Wendepunkt**; es ist ein minimaler Punkt.
:::

## Vorzeichentabelle und Graphenskizze

:::definizione{#tabella-dei-segni titolo="Vorzeichentabelle für f' und f''"}
Das **Vorzeichendiagramm** sammelt auf parallelen Zeilen das Vorzeichen $f'$ und das von $f''$ mit einer Spalte für jedes Intervall, das an die entsprechenden Punkte gebunden ist: Nullen der Ableitungen, Punkte der Nichtdifferenzierbarkeit, Punkte, die vom Bereich ausgeschlossen sind. Aus der Zeile von $f'$ wird die Monotonie für den Monotoniekriterium, aus der Zeile von $f''$ die Konkavität, für die Charakterisierung der konvexen. Die letzte Zeile kombiniert die beiden Informationen in der Form des Diagramms über jeden Bereich.
:::

:::esempio{titolo="Vorzeichentabelle für y = x³ − 3x"}
$f(x) = x^3 - 3x$, $f'(x) = 3x^2 - 3$, $f''(x) = 6x$. Die erste Ableitung storniert in $\pm 1$ und ist für $|x| > 1$; die zweite Ableitung storniert in $0$ und ist für $x > 0$ positiv.
$$
\begin{array}{c|ccccccc}
 & x < -1 & -1 & -1 < x < 0 & 0 & 0 < x < 1 & 1 & x > 1 \\ \hline
f' & + & 0 & - & - & - & 0 & + \\
f'' & - & - & - & 0 & + & + & + \\
f & \nearrow\ \cap & \text{Max.} & \searrow\ \cap & \text{Wendepunkt} & \searrow\ \cup & \text{Min.} & \nearrow\ \cup
\end{array}
$$
Die Charts geben das **relative Maximum**bei $-1$ mit $f(-1) = 2$, das**relative Minimum** bei $1$ mit $f(1) = -2$ und den Wendepunkt bei $0$, mit Tangenten $y = -3x$ weil $f'(0) = -3$.
:::

:::definizione{#grafico-qualitativo titolo="Graphenskizze"}
Das **qualitative Diagramm** ist eine Zeichnung, die die aus der Studie gewonnenen Eigenschaften korrekt zeigt, ohne die *genaue Skalierung* zu beanspruchen. Es muss die Definitionsmenge mit allen ausgeschlossenen Punkten, die Nullstellen und das Vorzeichen, die Asymptoten mit der Richtung des Anflugs, die maximale, minimale und Einbiegungspunkte mit ihren Koordinaten, die Monotonizität und die Konkavität auf jedem Intervall zeigen. Ein Diagramm, das mit der Vorzeichentabelle übereinstimmt, schließt die Studie ab und erlaubt es, weitere Fragen zu beantworten, wie z. B. die Anzahl der Lösungen der Gleichung $f(x) = k$ bei einer Abweichung von $k \in \mathbb{R}$.
:::

:::esempio{titolo="Graph von y = x³ − 3x"}
Die Funktion ist **odd**, verschwindet bei $0$ und bei $\pm\sqrt{3}$, neigt zu $\pm\infty$ als $x \to \pm\infty$ **ohne Asymptoten**, weil $\dfrac{f(x)}{x} = x^2 - 3 \to +\infty$, hat relative maximal $2$ bei $-1$, relative Minimum $-2$ bei $1$ und einen Wendepunkt am Ursprung.

::grafico{f="x^3-3*x" xmin=-3 xmax=3 ymin=-4.5 ymax=4.5 titolo="Die Funktion $y = x^3 - 3x$ hat ein Maximum bei $(-1, 2)$, ein Minimum bei $(1, -2)$ und einen Wendepunkt bei $(0, 0)$"}

:::
