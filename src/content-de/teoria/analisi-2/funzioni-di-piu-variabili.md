---
titolo: "Funktionen mehrerer Variablen"
sommario: "Der Raum ℝⁿ mit Norm, Abstand und Umgebungen, Mengen in der Ebene, Funktionen von zwei oder mehr Variablen mit Definitionsbereichen und Niveaumengen, Grenzwerte in zwei Variablen, Stetigkeit und der Extremwertsatz von Weierstraß."
---

## Der Raum ℝⁿ

:::definizione{#spazio-rn titolo="Der Raum ℝⁿ"}
$\mathbb{R}^n$ ist der Satz der bestellten $n$-Tuples der reellen Zahlen $\mathbf{x} = (x_1, \dots, x_n)$. Für $n = 2$ Punkte sind $(x, y)$ geschrieben, für $n = 3$ sind sie $(x, y, z)$ geschrieben. Die Ergänzung und Multiplikation durch einen Skalar erfolgt **komponentweise**:
$$
\mathbf{x} + \mathbf{y} = (x_1 + y_1, \dots, x_n + y_n),
\qquad
\lambda \mathbf{x} = (\lambda x_1, \dots, \lambda x_n) .
$$
Funktionen mehrerer Variablen sind auf Teilmengen von $\mathbb{R}^n$ definiert; die Definitionen in diesem Kapitel sind für willkürliche $n$ angegeben und in den Übungen werden sie fast immer mit $n = 2$ verwendet.
:::

:::definizione{#norma-e-distanza titolo="Euklidische Norm und Abstand"}
Die **euclide-Norm** von $\mathbf{x} \in \mathbb{R}^n$ ist
$$
\lVert \mathbf{x} \rVert = \sqrt{x_1^2 + \dots + x_n^2},
\qquad
\lVert (x, y) \rVert = \sqrt{x^2 + y^2} \ \text{ in } \mathbb{R}^2 .
$$
Die **Entfernung** zwischen zwei Punkten $P$ und $Q$ beträgt $d(P, Q) = \lVert P - Q \rVert$; im Plan $P = (x_1, y_1)$ und $Q = (x_2, y_2)$,
$$
d(P, Q) = \sqrt{(x_1 - x_2)^2 + (y_1 - y_2)^2} .
$$
Für $n = 1$ fällt die Norm mit dem **Betrag** zusammen, so dass die Norm bis $\mathbb{R}^n$ das Werkzeug ausdehnt, mit dem die Nähe in der Mathematischen Analyse 1 gemessen wird: jede Bedingung der Form $|x - x_0| < \delta$ wird $\lVert P - P_0 \rVert < \delta$.
:::

:::definizione{#intorno-circolare titolo="Kreisförmige Umgebung"}
Für $P_0 \in \mathbb{R}^n$ und $r > 0$ ist die **Umgebung** von $P_0$ Radius $r$
$$
B(P_0, r) = \{ P \in \mathbb{R}^n : \lVert P - P_0 \rVert < r \} .
$$
Im Jahr $\mathbb{R}^2$ ist es die **offene Scheibe**mit Mitte $P_0$ und Radius $r$,*ohne*seinen Grenzkreis; im Jahr $\mathbb{R}^3$ ist es die**offene Kugel**. Die kreisförmige Umgebung ersetzt das Intervall $(x_0 - r, x_0 + r)$ der Mathematischen Analyse 1 und erscheint in allen folgenden Definitionen: Innenpunkte, offene Sätze, Grenzwerte und Stetigkeit.

::grafico{f="NaN" curve="1+1.5*cos(t),1+1.5*sin(t),0,6.29" area="1+sqrt(abs(2.25-(x-1)^2));1-sqrt(abs(2.25-(x-1)^2));-0.5;2.5" segmenti="1,1,2.0607,2.0607" punti="1,1,pieno,P₀" etichette="1.3,1.68,r" xmin=-1.5 xmax=3.5 ymin=-1 ymax=3 uguale=1 titolo="Die offene Platte $B(P_0, r)$: die Punkte weniger als $r$ von $P_0$, ohne den Umfang der Bord (gestrichelt)"}

:::

## Punkte und Mengen in der Ebene

Die folgenden Definitionen sind für $A \subseteq \mathbb{R}^2$ angegeben und halten $\mathbb{R}^n$ identisch.

:::definizione{#punti-interni-esterni-frontiera titolo="Innerer Punkt, äußerer Punkt und Randpunkt"}
Sowohl $A \subseteq \mathbb{R}^2$ als auch $P_0 \in \mathbb{R}^2$. Der Punkt $P_0$ lautet:

- **Interior** bis $A$, wenn es eine Umgebung $B(P_0, r)$ in $A$ enthalten;
- **Außen** bis $A$, wenn es eine Umgebung $B(P_0, r)$ in der Ergänzung von $A$ enthalten;
- a **Grenzwert**Punkt von $A$, wenn*jedes* Viertel von $P_0$ sowohl Punkte von $A$ als auch Punkte der Ergänzung enthält.

Jeder Punkt der Ebene ist von *genau* einer der drei Typen. Die Anzahl der Innenpunkte wird durch $\mathring{A}$, die Anzahl der Randpunkte durch $\partial A$ bezeichnet. Die Klassifizierung der Punkte wird verwendet, um offene und geschlossene Sätze zu erkennen, die in den Voraussetzungen der Theoreme dieses Kapitels erscheinen.
:::

:::esempio{titolo="Punkte der Kreisscheibe"}
$A = \{ (x, y) : x^2 + y^2 < 1 \}$ sei die offene Einheitskreisscheibe. $P_0$ sei ein Punkt mit $x^2 + y^2 < 1$. Die Entfernung vom Ursprung beträgt $\lVert P_0 \rVert < 1$, so dass die Entfernung vom Kreis $1 - \lVert P_0 \rVert$ beträgt. Die Scheibe mit Mitte $P_0$ und Radius $r = 1 - \lVert P_0 \rVert$ ist daher in $A$ enthalten, und $P_0$ ist **innen**. Wenn stattdessen $x^2 + y^2 > 1$, der Abstand von $P_0$ vom Kreis $\lVert P_0 \rVert - 1$, und die Scheibe mit Mittelpunkt $P_0$ und dieser Radius enthält keine Punkte von $A$; daher $P_0$ ist **Außen**. Ein Punkt im Umfang $x^2 + y^2 = 1$ ist **Grenzwert**, da jede seiner Umgebungen Punkte innerhalb und außerhalb der Platte enthält; daher ist $\partial A$ der gleichmäßige Umfang, der nicht zu $A$ gehört.

::grafico{f="NaN" curve="cos(t),sin(t),0,6.29" area="0.2+sqrt(abs(0.1225-(x+0.3)^2));0.2-sqrt(abs(0.1225-(x+0.3)^2));-0.65;0.05|1+sqrt(abs(0.1225-(x-1.5)^2));1-sqrt(abs(0.1225-(x-1.5)^2));1.15;1.85|-0.643+sqrt(abs(0.1225-(x-0.766)^2));-0.643-sqrt(abs(0.1225-(x-0.766)^2));0.416;1.116" punti="-0.3,0.2,pieno,interno;1.5,1,pieno,esterno;0.766,-0.643,pieno,di frontiera" etichette="-0.75,-0.45,A" xmin=-2 xmax=2.6 ymin=-1.5 ymax=1.7 uguale=1 titolo="Die offene Platte $A$ mit gestricheltem Rand: eine um einen inneren Punkt liegt in $A$, eine um einen äußeren Punkt steht aus $A$, jede um einen Randpunkt enthält Punkte innen und außen"}

:::

:::definizione{#punto-di-accumulazione titolo="Häufungspunkt"}
Ein Punkt $P_0 \in \mathbb{R}^2$ ist ein **Häufungspunkt** von $A$, wenn *jede* Umgebung von $P_0$ *mindestens einen* Punkt aus $A$ enthält, der von $P_0$ verschieden ist. Der Punkt selbst muss nicht zu $A$ gehören. Ein Punkt von $A$, der nicht von der Ansammlung für $A$ ist, wird **isoliert** genannt. Wie in einer Variable macht der Grenzwert als $(x, y) \to (x_0, y_0)$ nur dann Sinn, wenn $(x_0, y_0)$ ein Häufungspunkt des Bereichs ist: In den Übungen ist der typische Fall der Ursprung, ein Häufungspunkt von $\mathbb{R}^2 \setminus \{(0,0)\}$.
:::

:::definizione{#aperti-e-chiusi titolo="Offene und abgeschlossene Mengen"}
$A \subseteq \mathbb{R}^2$ ist **offen**wenn jeder seiner Punkte innen ist, das heißt, wenn $A = \mathring{A}$; es ist**geschlossen** wenn seine Ergänzung offen ist, ein Zustand, der $\partial A \subseteq A$ entspricht. Die Scheibe $x^2 + y^2 < 1$ ist geöffnet, die Scheibe $x^2 + y^2 \leq 1$ ist geschlossen. In der Praxis ist ein Satz, der durch strstrenge Ungleichungen zwischen stetigen Funktionen definiert wird, offen, während ein Satz, der durch nicht-strikte Ungleichungen oder durch Gleichheiten definiert wird, geschlossen wird; dieses Kriterium ermöglicht es, die in den Übungen gefundenen Bereiche zu klassifizieren.
:::

:::attenzione
Ein Satz, der nicht geöffnet ist *nicht* ist notwendigerweise geschlossen: Die Krone $\{ (x, y) : 1 \leq x^2 + y^2 < 4 \}$ enthält den inneren Umfang, dessen Punkte nicht innen sind, so dass es nicht geöffnet ist; es enthält nicht den äußeren Umfang, der aus Randpunkten besteht, so dass es nicht geschlossen ist. Die Mengen $\mathbb{R}^2$ und $\varnothing$ hingegen sind *beide* offen *und* geschlossen.

::grafico{curve="cos(t),sin(t),0,6.29;2*cos(t),2*sin(t),0,6.29" area="sqrt(max(0,4-x^2));sqrt(max(0,1-x^2));-2;2|-sqrt(max(0,1-x^2));-sqrt(max(0,4-x^2));-2;2" xmin=-3 xmax=3 ymin=-2.5 ymax=2.5 uguale=1 titolo="Die Krone $1 \leq x^2 + y^2 < 4$: Der innere Umfang gehört zur Menge (stetige Linie), die äußere nicht (gestrichelt)"}

:::

:::definizione{#limitati-e-compatti titolo="Beschränkte und kompakte Mengen"}
$A \subseteq \mathbb{R}^2$ ist **bounded**, wenn es in einer Scheibe enthalten ist, die am Ursprung zentriert ist, d.h. wenn es $R > 0$ mit $\lVert P \rVert \leq R$ für jede $P \in A$ gibt. Ein geschlossener, beschränkter Satz heißt **kompatibel**. Die geschlossene Scheibe $x^2 + y^2 \leq 4$ ist kompakt, die Halbebene $y \geq 0$ ist geschlossen, aber nicht beschränkt, so dass sie nicht kompakt ist. Kompakte Sätze sind die Sätze, auf denen das **extreme Werttheorem** in mehreren Variablen zutrifft, und Probleme mit absolutem Maximum und Minimum werden auf sie gesetzt.
:::

:::definizione{#insiemi-connessi titolo="Zusammenhängende Menge"}
$A \subseteq \mathbb{R}^2$ ist **path-connected**, wenn jedes Paar von Punkten von $A$ durch eine durchgehende Kurve verbunden werden kann, die vollständig in $A$ enthalten ist. Eine Scheibe und eine runde Krone sind miteinander verbunden; die Verbindung zweier getrennter Scheiben ist nicht zusammenhängend. Bei einem offenen Connected Menge hat eine stetige Funktion, die an keinem Punkt verschwindet **konstantes Vorzeichen**, so dass die Connectedness in die Vorzeichenanalyse eintritt: Das Vorzeichen wird an einem Beispielpunkt für jede angeschlossene Komponente bestimmt.
:::

## Funktionen von zwei und mehr Variablen

:::definizione{#funzione-due-variabili titolo="Funktion von zwei oder mehr Variablen"}
Eine **Funktion von zwei Variablen** ist ein Gesetz $f : A \subseteq \mathbb{R}^2 \to \mathbb{R}$, das an jedem Punkt $(x, y) \in A$ eine reelle Zahl $z = f(x, y)$ verbindet. Das **graph**
$$
G_f = \{ (x, y, f(x, y)) : (x, y) \in A \} \subset \mathbb{R}^3
$$
ist im Allgemeinen eine **Oberfläche** im Raum. Für $f(x, y) = x^2 + y^2$ ist der Graph ein Paraboloid, für $f(x, y) = 2 - x + y$ eine Ebene. Bei $n \geq 3$ Variablen ist die Definition identisch, aber der Graph lebt in $\mathbb{R}^{n+1}$ und kann nicht gezeichnet werden; zur Visualisierung der Funktion verwendet man Level-Sets, die im Abschnitt auf ebenen Kurven und ebenen Oberflächen definiert sind.
:::

:::definizione{#dominio-naturale titolo="Maximaler Definitionsbereich"}
Die **maximale Definitionsmenge** von $f(x, y)$ ist die Menge der Punkte der Ebene, bei der der Ausdruck, der $f$ definiert, Sinn macht. Die Bedingungen sind die gleichen wie in Mathematische Analyse 1:

- Nenner, die sich von Null unterscheiden;
- Radikanden mit einer Höhe oder einem Wert von null,
- Argumente von Logarithmen größer als Null;
- Argumente von $\arcsin$ und $\arccos$ zwischen $-1$ und $1$.

Die zu erfüllenden Bedingungen *gleichzeitig* werden in einem **Gleichungssystem**. Das Ergebnis ist eine Region der Ebene, beschrieben durch die Ungleichungen und geometrisch erkannt: Halbebenen, Scheiben, Annuli, Regionen, die von Parabolen oder Hyperbolen beschränkt sind. Man gibt dann an, ob die Definitionsmenge offen oder geschlossen, beschränkt, verbunden ist, da diese Eigenschaften entscheiden, welche Theoreme gelten.
:::

:::esempio{titolo="Definitionsbereich bei einem Logarithmus"}
$f(x, y) = \ln(xy)$ erfordert $xy > 0$, also ist die Definitionsmenge
$$
D = \{ (x, y) : xy > 0 \} ,
$$
die Vereinigung der offenen ersten und dritten Quadranten, Achsen ausgeschlossen. Die Ungleichung ist streng mit stetigen Funktionen, daher ist $D$ **offen**; sie ist **nicht beschränkt** und **nicht zusammenhängend**, da die beiden Quadranten nicht durch eine Kurve verbunden werden können, die die Achsen vermeidet.

::grafico{area="3;0;0;3.5|0;-3;-3.5;0" etichette="1.3,1.5,xy > 0;-2.2,-1.6,xy > 0" xmin=-3.5 xmax=3.5 ymin=-3 ymax=3 titolo="Die Definitionsmenge $\ln(xy)$: erste und dritte Quadrant, ohne Achsen"}

:::

## Niveaulinien und Niveauflächen

:::definizione{#curve-di-livello titolo="Niveaulinie"}
Für $f : A \subseteq \mathbb{R}^2 \to \mathbb{R}$ und $k \in \mathbb{R}$ ist die **-Ebenenkurve**, die $k$ entspricht, die
$$
E_k = \{ (x, y) \in A : f(x, y) = k \} .
$$
Es ist die Projektion auf die $xy$-Ebene der Punkte des Graphen in Höhe $z = k$, wie die Konturlinien einer topographischen Karte. Da $k$ variiert, beschreiben die Niveaulinien die Funktion ohne dreidimensionale Zeichnung: wo die Kurven dichter werden, ändert sich die Funktion **schnell**. Für einige Werte von $k$ kann der Satz $E_k$ auf einen Punkt reduzieren oder leer sein, und die Untersuchung dieser Fälle ist Teil der Übung.
:::

:::esempio{titolo="Niveaulinien des Paraboloids"}
Für $f(x, y) = x^2 + y^2$ ist die Niveaulinie, die $k$ entspricht, der Lösungssatz von $x^2 + y^2 = k$. Wenn $k > 0$ der **Kreis**mit Mittelpunkt am Ursprung und Radius $\sqrt{k}$ ist; wenn $k = 0$ der einzelne Punkt $(0, 0)$ ist; wenn $k < 0$ ist er**leer**, da eine Summe von Quadraten *niemals* negativ ist. Die Kreise werden dichter, sich vom Ursprung zu entfernen, was das immer schnellere Wachstum des Paraboloiden widerspiegelt.

::grafico{curve="cos(t),sin(t),0,6.29;sqrt(2)*cos(t),sqrt(2)*sin(t),0,6.29;sqrt(3)*cos(t),sqrt(3)*sin(t),0,6.29;2*cos(t),2*sin(t),0,6.29" punti="0,0,pieno,k = 0" etichette="0.1,1.04,k = 1;0.1,1.45,k = 2;0.1,1.77,k = 3;0.1,2.04,k = 4" xmin=-3 xmax=3 ymin=-2.5 ymax=2.5 uguale=1 titolo="$f(x, y) = x^2 + y^2$ mal $k = 0, 1, 2, 3, 4$ Runden werden vom Ursprung abgelenkt"}

:::

:::definizione{#superfici-di-livello titolo="Niveaufläche"}
Für eine Funktion von drei Variablen $f : A \subseteq \mathbb{R}^3 \to \mathbb{R}$ ist der Levelsatz $\{ (x, y, z) \in A : f(x, y, z) = k \}$ im Allgemeinen eine Fläche im Raum und wird **Ebenenfläche** genannt. Für $f(x, y, z) = x^2 + y^2 + z^2$ sind die ebenen Flächen $k > 0$ die **sphären** mit Mittelpunkt am Ursprung und Radius $\sqrt{k}$. Da der Graph einer Funktion von drei Variablen nicht gezeichnet werden kann, sind ebene Flächen ihr Hauptwerkzeug der Visualisierung.
:::

## Grenzwerte in zwei Variablen

:::definizione{#limite-due-variabili titolo="Grenzwert in zwei Variablen"}
Sowohl $f : A \subseteq \mathbb{R}^2 \to \mathbb{R}$ als auch $P_0 = (x_0, y_0)$ Ansammlung für $A$. Schreiben
$$
\lim_{(x, y) \to (x_0, y_0)} f(x, y) = L \in \mathbb{R}
$$
wenn für jeden $\varepsilon > 0$ $\delta > 0$ solcher Bestand besteht, für jeden $(x, y) \in A$,
$$
0 < \lVert (x, y) - (x_0, y_0) \rVert < \delta \implies |f(x, y) - L| < \varepsilon .
$$
Der Grenzwert ist $+\infty$, wenn für jedes $M > 0$ gibt es $\delta > 0$, so dass $f(x, y) > M$ an den gleichen Punkten. Die Struktur ist die der Mathematischen Analyse 1 mit der **Norm** anstelle des Betrags; aus diesem Grund die Eindeutigkeit der Grenzwert, die Grenzwerte der Summe, Produkt und Quotient und die Drucksatz halten mit den gleichen Aussagen und die gleichen Beweise, und wir beziehen uns auf das Kapitel über Grenzwerte in Mathematische Analyse 1.
:::

:::osservazione
In einer Variable nähert man sich $x_0$ von nur zwei Seiten, und der Grenzwert existiert, wenn die beiden einseitigen Grenzwerte zusammenfallen. In der Ebene nähert man sich $P_0$ entlang *unendlich vielen*Linien und unendlich vielen Kurven: Die Definition erfordert $f(x, y)$, dass sie nahe an $L$ an*all* Punkten einer durchschnittenen Scheibe um $P_0$ sein muss, egal mit welchem Weg sie erreicht werden. Die Existenz der Grenzwert ist daher eine **restriktivere Bedingung**, und die Überprüfung es erfordert zwei verschiedene Werkzeuge: die Beschränkung Theorem zu beweisen, dass einen Grenzwert nicht existiert, die Drucksatz und Polarkoordinaten zu beweisen, dass es existiert.
:::

::::teorema{#teorema-delle-restrizioni titolo="Grenzwertsatz für Einschränkungen"}
$\displaystyle\lim_{(x, y) \to P_0} f(x, y) = L$ und $\gamma(t)$ eine Kurve mit Werten im Bereich von $f$ mit $\gamma(t) \to P_0$ und $\gamma(t) \neq P_0$ als $t \to t_0$ sein. Dann gilt
$$
\lim_{t \to t_0} f(\gamma(t)) = L .
$$
Der Grenzwert entlang *jeder* Beschränkung fällt mit dem Rand der Funktion zusammen. Das Theorem wird **in kontrapositiver Form**verwendet: Wenn zwei Einschränkungen unterschiedliche Grenzwerte ergeben oder eine Beschränkung einen Grenzwert erzeugt, der nicht existiert, dann existiert der Grenzwert von $f$**nicht**. Es ist das Standardwerkzeug, um das Nichtexistenz eines Grenzwerts in zwei Variablen nachzuweisen.

:::dimostrazione
Fix $\varepsilon > 0$; durch die Definition der Grenzwert gibt es $\delta > 0$, so dass $|f(P) - L| < \varepsilon$ für jede $P$ in der Definitionsmenge mit $0 < \lVert P - P_0 \rVert < \delta$. Da $\gamma(t) \to P_0$ als $t \to t_0$ und $\gamma(t) \neq P_0$, für $t$ *zureichend nahe* zu $t_0$ haben wir $0 < \lVert \gamma(t) - P_0 \rVert < \delta$, also $|f(\gamma(t)) - L| < \varepsilon$. Daher gilt $f(\gamma(t)) \to L$.
:::
::::

:::esempio{titolo="Nichtexistenz des Grenzwerts durch Vergleich entlang der Achsen"}
Für $f(x, y) = \dfrac{2x^2}{x^2 + y^2}$ am Ursprung: entlang der $x$-Achse, das heißt, auf der Beschränkung $y = 0$, haben wir $f(x, 0) = \dfrac{2x^2}{x^2} = 2 \to 2$; entlang der $y$-Achse haben wir $f(0, y) = 0 \to 0$. Da zwei Beschränkungen **verschiedene Grenzwerte**ergeben, existiert der Grenzwert als $(x, y) \to (0, 0)$**nicht**.
:::

:::attenzione
Die Beschränkungen zeigen, dass *Nicht vorhanden* eines Grenzwerts, *nicht* Seine Existenz. Für $f(x, y) = \dfrac{x^2 y}{x^4 + y^2}$ gibt jede Zeile $y = mx$
$$
f(x, mx) = \frac{m x^3}{x^4 + m^2 x^2} = \frac{m x}{x^2 + m^2} \to 0 ,
$$
Die $y$-Achse gibt $0$, entlang der Parabel $y = x^2$, $f(x, x^2) = \dfrac{x^4}{2x^4} = \dfrac{1}{2}$. Der Grenzwert **existiert nicht**, obwohl alle Linien den gleichen Wert erzeugen. Um zu beweisen, dass einen Grenzwert existiert, braucht man einen **oberen gebundenen**, mit dem Drucksatz oder mit Polarkoordinaten.

::grafico{f="x^2" segmenti="-1.5,-1.5,2,2;-2,2,1.5,-1.5;-0.75,-1.5,1.25,2.5;-1.25,2.5,0.75,-1.5" punti="0,0,vuoto" xmin=-2.2 xmax=2.2 ymin=-1.5 ymax=2.5 uguale=1 titolo="Die geraden $y = mx$ (gelesen) und die Parabel $y = x^2$ zum Ursprung: entlang der geraden $f$ liegt es bei $0$, entlang der Parabel gilt $\dfrac{1}{2}$"}

:::

## Grenzwerte durch Vergleich und mit Polarkoordinaten berechnen

:::teorema{#confronto-due-variabili titolo="Einschließungssatz in zwei Variablen"}
Wenn in einer Umgebung von $P_0$ (außer höchstens $P_0$) wir haben
$$
|f(x, y) - L| \leq g(x, y)
\qquad \text{mit} \qquad
\lim_{(x, y) \to P_0} g(x, y) = 0 ,
$$
dann $f(x, y) \to L$ als $(x, y) \to P_0$. Der Beweis ist identisch mit dem in einer Variablen, und wir beziehen uns auf das Kapitel über Grenzwerte in Mathematische Analyse 1. Es ist das Werkzeug, mit dem man beweist, dass ein Limit *exists*: man von oben $|f - L|$ durch eine einfachere Funktion, die auf $0$ neigt beschränkt.
:::

:::proposizione{#maggiorazioni-utili titolo="Nützliche Abschätzungen"}
Für jeden $(x, y) \in \mathbb{R}^2$ die Ungleichungen
$$
|x| \leq \sqrt{x^2 + y^2},
\qquad
x^2 \leq x^2 + y^2,
\qquad
|xy| \leq \frac{x^2 + y^2}{2} ,
$$
halten, zusammen mit den analogen mit $y$ statt $x$. Das dritte ergibt sich aus $(|x| - |y|)^2 \geq 0$ durch die Erweiterung des Platzes. In Grenzwerte mit Nenner $x^2 + y^2$ sind diese Ungleichungen **den Nenner** zu beseitigen: Da $x^2 \leq x^2 + y^2$ liegt das Verhältnis $\dfrac{x^2}{x^2 + y^2}$ zwischen $0$ und $1$, so dass jeder Faktor dieser Art über $1$ beschränkt ist.
:::

:::teorema{#limitata-per-infinitesima titolo="Produkt aus einer beschränkten und einer gegen null strebenden Funktion"}
Wenn $|f(x, y)| \leq C$ in einer Umgebung von $P_0$ und $g(x, y) \to 0$ als $(x, y) \to P_0$, dann $f(x, y)\, g(x, y) \to 0$. Dies ergibt sich aus dem **squeeze Satz**, seit $|f g| \leq C |g| \to 0$. Es wird mit den typischen **bounded Faktoren** verwendet: $\sin$ und $\cos$ jedes Arguments, und die Verhältnisse der Form $\dfrac{x^2}{x^2 + y^2}$, die oben durch $1$ beschränkt sind.
:::

:::esempio{titolo="Grenzwert durch Abschätzung bestimmen"}
$$
\lim_{(x, y) \to (0, 0)} \frac{x y^3}{x^2 + y^2} = 0 .
$$
Da $|xy| \leq \dfrac{x^2 + y^2}{2}$ erhalten wir
$$
\left| \frac{x y^3}{x^2 + y^2} \right|
= \frac{|xy|\, y^2}{x^2 + y^2}
\leq \frac{x^2 + y^2}{2} \cdot \frac{y^2}{x^2 + y^2}
= \frac{y^2}{2} ,
$$
$\dfrac{y^2}{2} \to 0$, so dass durch das **Einschließungskriterium** der Grenzwert ist $0$.
:::

:::proposizione{#coordinate-polari titolo="Berechnung in Polarkoordinaten"}
Die Änderung der Koordinaten zentriert bei $P_0 = (x_0, y_0)$ ist
$$
x = x_0 + \rho \cos\theta,
\qquad
y = y_0 + \rho \sin\theta,
\qquad \rho > 0, \ \theta \in [0, 2\pi) ,
$$
wobei $\rho = \lVert (x, y) - P_0 \rVert$ die Entfernung vom Punkt ist. Wenn es eine Funktion $g(\rho)$, unabhängig von $\theta$, so dass
$$
\begin{cases}
|f(x_0 + \rho \cos\theta,\; y_0 + \rho \sin\theta) - L| \leq g(\rho) \ \text{ für alle } \theta \\[4pt]
g(\rho) \to 0 \ \text{ für } \rho \to 0^+
\end{cases}
$$
dann $\displaystyle\lim_{(x, y) \to P_0} f(x, y) = L$. Die Methode ist praktisch, wenn der **-Nenner** $x^2 + y^2$ ist: mit $P_0$ am Ursprung wird es $\rho^2$ und vereinfacht, seit $\cos^2\theta + \sin^2\theta = 1$. Die gebundene *unabhängige*von $\theta$ garantiert, dass der Ansatz zu $L$ in alle Richtungen**gleichmäßig** ist, wie die Definition von Grenzwert erfordert.

::grafico{curve="1+0.6*cos(t),1+0.6*sin(t),0,0.7" vettori="1,1,2.53,2.288" segmenti="1,1,3.3,1;2.53,1,2.53,2.288" punti="1,1,pieno,P₀;2.53,2.288,pieno,P" etichette="1.5,1.8,ρ;1.7,1.1,θ;1.45,0.78,ρ cos θ;2.62,1.55,ρ sin θ" xmin=-0.5 xmax=4 ymin=-0.5 ymax=3 uguale=1 titolo="Polarkoordinaten in $P_0$: $\rho$ ist der Abstand von $P$ zu $P_0$, $\theta$ der Winkel mit der positiven Richtung der Achse $x$"}

:::

:::esempio{titolo="Grenzwert in Polarkoordinaten"}
$$
\lim_{(x, y) \to (0, 0)} \frac{x^3 + 2y^3}{x^2 + y^2} = 0 .
$$
In Polarkoordinaten ist der Zähler $\rho^3(\cos^3\theta + 2\sin^3\theta)$ und der Nenner $\rho^2$, also
$$
\left| \frac{x^3 + 2y^3}{x^2 + y^2} \right|
= \rho\, |\cos^3\theta + 2 \sin^3\theta|
\leq 3\rho = g(\rho) ,
$$
seit $|\cos\theta| \leq 1$ und $|\sin\theta| \leq 1$. Da $g(\rho) = 3\rho \to 0$ als $\rho \to 0^+$ und $g$ *nicht* von $\theta$ abhängen, ist der Grenzwert $0$.
:::

:::attenzione
Die Berechnung der Grenzwerte für $\rho \to 0^+$ durch die Beibehaltung von $\theta$ entspricht einer **Verengung**entlang einer Halb geraden, so dass*nicht* das Bestehen der Grenzwert beweist. Für $f(x, y) = \dfrac{x^2 y}{x^4 + y^2}$ ist für jedes Fest $\theta$ der Grenzwert $\rho \to 0^+$ $0$, aber der Grenzwert in zwei Variablen existiert nicht, wie die Parabola $y = x^2$ zeigt. Der Schluss ist nur mit einem gebundenen $g(\rho)$ gültig für alle $\theta$ *gleichzeitig* legitim.
:::

## Stetigkeit

:::definizione{#continuita-due-variabili titolo="Stetige Funktion"}
$f : A \subseteq \mathbb{R}^2 \to \mathbb{R}$ und $P_0 \in A$ der Ansammlung für $A$. $f$ ist **continue** in $P_0$ wenn
$$
\lim_{(x, y) \to P_0} f(x, y) = f(P_0) ,
$$
Das heißt, wenn der Grenzwert existiert, ist endlich und fällt mit dem Wert der Funktion zusammen; an isolierten Punkten von $A$ wird die Funktion als stetig betrachtet. $f$ ist stetig auf $A$, wenn sie an jedem Punkt stetig ist. Für eine stetige Funktion wird der Grenzwert **für die Substitution** berechnet, so dass sich die Arbeit der Übungen auf die Punkte konzentriert, an denen die Stetigkeit durch die Form des Ausdrucks nicht gewährleistet ist.
:::

:::teorema{#continuita-elementari-due-variabili titolo="Stetigkeit der elementaren Funktionen"}
Polynome in $x$ und $y$ sind**stetig** auf $\mathbb{R}^2$; Summen, Produkte, Quotienten mit nicht Null-Nennwert und Zusammensetzungen von stetigen Funktionen sind stetig. Insbesondere ergibt das Zusammenstellen einer stetigen Funktion einer Variablen mit einer stetigen Funktion von zwei Variablen eine stetige Funktion: $e^{x^2 + y^2}$, $\sin(xy)$ und $\ln(1 + x^2 + y^2)$ sind stetig auf $\mathbb{R}^2$. Folglich muss die Stetigkeit mit der Definition *nur*an den**-Aufforderungspunkten** der stückweise definierten Funktionen überprüft werden, was der typische Fall in den Prüfungsübungen ist.
:::

:::esempio{titolo="Stetigkeit in einem einzigen Punkt überprüfen"}
$$
f(x, y) =
\begin{cases}
\dfrac{x^3}{x^2 + y^2} & (x, y) \neq (0, 0) \\[8pt]
0 & (x, y) = (0, 0)
\end{cases}
$$
Weg vom Ursprung $f$ ist ein Quotient von Polynomen mit nicht Null-Denominator, so dass es **stetig**. Bei der Ursprungskontinuität entspricht die Bedingung $\displaystyle\lim_{(x,y) \to (0,0)} f(x, y) = f(0, 0) = 0$. Da $\dfrac{x^2}{x^2 + y^2} \leq 1$ haben wir $|f(x, y)| = \dfrac{x^2}{x^2 + y^2}\, |x| \leq |x|$, und $|x| \to 0$; durch das **Einschließungskriterium** ist der Grenzwert $0$, also $f$ ist stetig am Ursprung sowie.
:::

:::definizione{#prolungamento-continuita titolo="Stetige Fortsetzung"}
$f : A \to \mathbb{R}$ und $P_0 \notin A$ ein Häufungspunkt von $A$ sein. Wenn der endliche Grenzwert
$$
\lim_{(x, y) \to P_0} f(x, y) = L ,
$$
Die Funktion $\tilde{f}$, die mit $f$ auf $A$ übereinstimmt und den Wert $L$ bei $P_0$ erhält, ist stetig bei $P_0$ und wird als die **stetige Verlängerung** von $f$ bezeichnet. Wenn der Grenzwert nicht existiert oder unendlich ist, ist eine stetige Verlängerung **nicht möglich**. Die typische Übung gibt eine Funktion, die auf $\mathbb{R}^2 \setminus \{(0,0)\}$ definiert ist, und fragt, ob sie auf den Ursprung ausgedehnt werden kann: die Antwort ist die Berechnung des Limits.
:::

:::esempio{titolo="Fortsetzung im Ursprung"}
$f(x, y) = \dfrac{\ln(1 + x^2 + y^2)}{x^2 + y^2}$ ist definiert als $\mathbb{R}^2 \setminus \{(0,0)\}$. In Polarkoordinaten wird die Menge $x^2 + y^2$ $\rho^2$, also
$$
f = \frac{\ln(1 + \rho^2)}{\rho^2} \to 1 \qquad \text{für } \rho \to 0^+ ,
$$
durch die **bekannter Grenzwert des Logarithmus** mit Argument $\rho^2 \to 0$; der Ausdruck hängt nur von $\rho$ ab, so dass die Konvergenz in $\theta$ gleichmäßig ist. $f$ **extendet daher stetig** durch Einstellung $\tilde{f}(0, 0) = 1$.
:::

## Der Extremwertsatz von Weierstraß

:::teorema{#weierstrass-piu-variabili titolo="Extremwertsatz von Weierstraß in mehreren Variablen"}
Wenn $K \subset \mathbb{R}^n$ kompakt, d.h. geschlossen und beschränkt ist und $f : K \to \mathbb{R}$ stetig ist, dann erreicht $f$ ein **absolutes Maximum und Minimum** auf $K$: es gibt $P_m, P_M \in K$ solche, die
$$
f(P_m) \leq f(P) \leq f(P_M) \qquad \text{für alle } P \in K .
$$
Die Aussage erweitert das Extremwerttheorem der Mathematischen Analyse 1, um den **compact-Satz** $K$ anstelle des Intervalls $[a, b]$. Es garantiert, dass Probleme von absoluter Maximal- und Minimalzahl auf einem kompakten Menge eine Lösung haben; die Punkte, an denen man sie suchen kann, werden mit partiellen Ableitungen und Lagrange Multiplikatoren bestimmt, und wir beziehen uns auf das Kapitel über Maxima und Minima. Der Nachweis erfolgt mit Folgen in $\mathbb{R}^n$ und wird nicht erbracht.
:::

:::esempio{titolo="Voraussetzungen überprüfen"}
$f(x, y) = \dfrac{x + y}{1 + x^2 + y^2}$ auf $K = \{ (x, y) : x^2 + y^2 \leq 4 \}$. Die Funktion ist stetig auf $\mathbb{R}^2$, da es ein Quotient von Polynomen mit einem Nenner ist, der nie verschwindet; der Satz $K$ wird geschlossen, weil er durch eine nicht-strikte Ungleichung definiert wird, und es wird beschränkt, weil er in der Scheibe des Radius $2$ enthalten ist. Beide Voraussetzungen sind erfüllt, so dass der **extreme Wert Satz**gilt und $f$ ein**absolutes Maximum und Minimum** auf $K$ erreicht.
:::

:::attenzione
Ohne **Kompaktität**ist der Schluss*nicht* garantiert. Auf der offenen Scheibe $A = \{ x^2 + y^2 < 1 \}$ ist die Funktion $f(x, y) = x$ stetig und beschränkt, aber sie **hat kein Maximum**: das Supremum ist $1$ und es würde nur an der Stelle $(1, 0)$ erreicht werden, die nicht zu $A$ gehört. Auf $\mathbb{R}^2$ ist geschlossen, aber nicht beschränkt, dieselbe Funktion ist nicht einmal beschränkt.

::grafico{f="NaN" curve="cos(t),sin(t),0,6.29" area="sqrt(abs(1-x^2));-sqrt(abs(1-x^2));-1;1" punti="1,0,vuoto" etichette="1.1,0.15,(1, 0)" xmin=-1.6 xmax=1.8 ymin=-1.4 ymax=1.4 uguale=1 titolo="Auf der offenen Kreisscheibe $x^2 + y^2 < 1$ nähert sich die Funktion $f(x, y) = x$ $1$ zu $(1, 0)$, die nicht zur Kreisscheibe gehört: die maximale existiert nicht"}

:::
