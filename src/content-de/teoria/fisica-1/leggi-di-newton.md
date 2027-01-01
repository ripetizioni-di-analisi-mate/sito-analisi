---
titolo: "Newton’sche Gesetze und Kräfte"
sommario: "Die drei Newtonschen Gesetze und typische Kräfte in der Mechanik, darunter Gewichtskraft, Zwangskraft, Seilkraft, Reibung und Federkraft. Wir stellen Bewegungsgleichungen für einzelne und gekoppelte Körper auf und lösen sie auch bei Kreisbewegungen und in beschleunigten Bezugssystemen."
---

## Kräfte und erstes Newtonsches Gesetz

:::definizione{#forza titolo="Kraft"}
Eine **Kraft** ist eine vektorielle Größe. Sie beschreibt die Einwirkung eines Körpers auf einen anderen und kann dessen Bewegungszustand ändern oder ihn verformen. Eine Kraft ist durch Betrag, Richtung, Richtungssinn und Angriffspunkt bestimmt. Im Internationalen Einheitensystem wird ihr Betrag in Newton gemessen. Dabei gilt $1\,\mathrm{N} = 1\,\mathrm{kg\cdot m/s^2}$.

In diesem Thema werden Körper als **Punktteilchen** behandelt, d.h. ihre Größe und Rotationen werden vernachlässigt und alle Kräfte werden am gleichen Punkt angewendet; der Fall, in dem die Anwendungsstelle im Thema der starren Körperdynamik behandelt wird.
:::

:::teorema{#principio-di-sovrapposizione titolo="Grundsatz der Überlagerung von Kräften"}
Wenn die Kräfte $\vec{F}_1, \vec{F}_2, \dots, \vec{F}_n$ gleichzeitig auf ein Punktteilchen wirken, ist der Effekt auf die Bewegung derselbe wie der, den die einzelne Kraft
$$
\vec{R} = \vec{F}_1 + \vec{F}_2 + \dots + \vec{F}_n ,
$$
**Ergebnis**. Es ist ein experimentelles Prinzip, und es besagt, dass Kräfte sich als Vektoren verhalten und durch die Parallelogrammregel hinzufügen. In den Komponenten $R_x = \sum_i F_{ix}$ und $R_y = \sum_i F_{iy}$. So hat beispielsweise eine Kraft von $3{,}0\,\mathrm{N}$ entlang $x$ und eine von $4{,}0\,\mathrm{N}$ entlang $y$ eine resultierende Kraft von $\sqrt{3{,}0^2 + 4{,}0^2}\,\mathrm{N} = 5{,}0\,\mathrm{N}$, die mit der $x$ Achse den Winkel $\arctan \dfrac{4}{3} \approx 53^\circ$ bildet.

::grafico{vettori="0,0,3,0,F₁;0,0,0,4,F₂;0,0,3,4,R" segmenti="3,0,3,4;0,4,3,4" xmin=-0.8 xmax=4.6 ymin=-0.6 ymax=4.6 uguale=1 titolo="Die Kräfte $\vec{F}_1$ von $3\,\mathrm{N}$ und $\vec{F}_2$ von $4\,\mathrm{N}$ haben zu $\vec{R}$ Betrag $5\,\mathrm{N}$ Diagonale des Parallelogramms geführt"}

:::

:::definizione{#sistema-inerziale titolo="Trägheitsreferenzsystem"}
Ein materieller Punkt wird als **isoliert** bezeichnet, wenn das Ergebnis der Kräfte, die auf sie wirken, nichts ist. Ein Referenzsystem wird als **Trägheit** bezeichnet, wenn jeder isolierte Werkstoffpunkt konstante Geschwindigkeit hat, d.h. er bleibt ruhig oder bewegt sich gleichmäßig gerade Bewegung.

Ein System, das mit konstanter Geschwindigkeit über ein Trägheitssystem fließt, ist ebenfalls Trägheit, da sich die Beschleunigungen bei den Galileo-Umwandlungen in den beiden Systemen aufeinander abstimmen. Ein Boden-Solidarium ist in der Nähe des Bodens, da die Beschleunigung durch Erdumdrehungen auf maximal $0{,}034\,\mathrm{m/s^2}$, etwa $0{,}34\%$ von $g$ beträgt.
:::

:::teorema{#primo-principio titolo="Erstes Prinzip der Dynamik"}
Es gibt inertielle Referenzrahmen. In einem Trägheits-Rahmen bleibt ein Punktteilchen, das der Null-resultierende Kraft unterliegt, in Ruhe, wenn es in Ruhe war, oder bewegt sich in gleichmäßiger Geradenbewegung.

Das ist das **Gesetz der Trägheit**, ein Prinzip der Mechanik, das heißt, eine Aussage, die angenommen wird, dass sie wahr ist, weil alle ihre Folgen durch Experimente bestätigt werden. Er behauptet, dass eine Kraft dazu dient, *ändern* Die Geschwindigkeit eines Körpers, während die Geschwindigkeit des Körpers konstant zu halten, reicht aus, dass das Ergebnis nichts ist; denn eine Eishockeyscheibe verlangsamt um so weniger, je kleiner die Reibung ist. Das erste Gesetz identifiziert auch die Rahmen, in denen die zweite und dritte Gesetze.
:::

## Zweites Newtonsches Gesetz, Masse und Gewichtskraft

:::teorema{#secondo-principio titolo="Zweites Prinzip der Dynamik"}
In einem Trägheits-Referenzrahmen hat ein Punktteilchen der Masse $m$, das der resultierenden Kraft $\vec{R}$ unterliegt, eine Beschleunigung $\vec{a}$, so dass
$$
\vec{R} = m\,\vec{a} .
$$
Es ist ein Prinzip der Mechanik, bestätigt durch Experimente. Die in Kilogramm gemessene **inertielle Masse** $m$ drückt den Widerstand des Körpers gegen eine Änderung seiner Geschwindigkeit aus, und für dieselbe Kraft ist die Beschleunigung umgekehrt proportional zur Masse. Die Vektorgleichung entspricht einer Gleichung für jede Komponente, die gleichzeitig erfüllt werden soll:
$$
\begin{cases}
R_x = m\,a_x \\[4pt]
R_y = m\,a_y
\end{cases}
$$
Zum Beispiel hat eine $3{,}0\,\mathrm{kg}$ Kiste auf einem glatten Boden, geschoben von einer horizontalen Kraft von $12\,\mathrm{N}$, Beschleunigung $a = \dfrac{12\,\mathrm{N}}{3{,}0\,\mathrm{kg}} = 4{,}0\,\mathrm{m/s^2}$ parallel zu und zeigt in die gleiche Richtung wie die Kraft.
:::

:::richiamo{titolo="Ableitung und Integral in der Kinematik"}
Beschleunigung ist die Ableitung von Geschwindigkeit und Geschwindigkeit ist die Ableitung von Position: $\vec{a} = \dfrac{d\vec{v}}{dt}$, $\vec{v} = \dfrac{d\vec{r}}{dt}$. Das zweite Gesetz ist daher eine Differentialgleichung für die Positionsfunktion. Wenn die Kraft konstant ist, dann erhält man doppelt so viel Zeit wie eine gleichmäßig beschleunigte Bewegung, $x(t) = x_0 + v_0 t + \dfrac{1}{2} a t^2$. Für Ableitungen und Integrale siehe die Mathematische Analyse 1 Themen zu Ableitungen und Integrale, und für gleichmäßig beschleunigte Bewegung siehe das Thema Kinematik in einer Dimension.
:::

:::definizione{#peso titolo="Gewichtskraft"}
Nahe der Erdoberfläche ist jeder Massekörper $m$ dem **Gewicht** unterworfen
$$
\vec{P} = m\,\vec{g} ,
$$
vertikal nach unten gerichtet, mit $g = 9{,}81\,\mathrm{m/s^2}$. Masse ist ein Skalar und hängt nicht vom Standort ab; Gewicht ist ein Vektor und hängt vom lokalen Wert von $g$ ab. Eine Person von $70\,\mathrm{kg}$ wiegt $687\,\mathrm{N}$ auf der Erde und $113\,\mathrm{N}$ auf dem Mond, wo $g = 1{,}62\,\mathrm{m/s^2}$. Da das Gewicht proportional zur Masse ist, fallen in Abwesenheit von Luftwiderstand *alle* Körper mit der gleichen Beschleunigung $\vec{g}$; der Ursprung des Gewichts ist Thema des Themas Gravitation.
:::

:::teorema{#equilibrio-del-punto titolo="Ausgeglichenheit des materiellen Punktes"}
Ein stiller Punkt in einem Trägheitssystem beschleunigt nichts, also ist für das zweite Prinzip das Ergebnis der Kräfte nichts. In den Komponenten ist die Gleichgewichtsbedingung
$$
\begin{cases}
R_x = 0 \\[4pt]
R_y = 0
\end{cases}
$$
Die beiden Gleichungen ermöglichen es, unbekannte Kräfte wie Spannungen und Zwangskräfte zu finden. Ein Körper von $2{,}0\,\mathrm{kg}$, der in Stille an einem vertikalen Faden hängt, unterliegt dem Gewicht und der Spannung $T$ des Fadens, so dass das Gleichgewicht entlang der vertikalen gibt $T - mg = 0$, d.h. $T = 19{,}6\,\mathrm{N}$.
:::

## Drittes Newtonsches Gesetz und Zwangskräfte

:::teorema{#terzo-principio titolo="Drittes Prinzip der Dynamik"}
Wenn ein Körper $A$ auf einen Körper $B$ ausübt, übt die Kraft $\vec{F}_{AB}$, dann $B$ auf $A$ die Kraft aus
$$
\vec{F}_{BA} = -\,\vec{F}_{AB} ,
$$
mit der gleichen Handlungsweise. Dies ist das **Gesetz der Aktion und Reaktion**, ein Prinzip der Mechanik, das durch Experimente bestätigt wird. Die beiden Kräfte des Paares wirken auf *unterschiedliche* Körper, so dass nur eine von ihnen in der Bewegungsgleichung eines einzelnen Körpers erscheint. Ein Apfel von $0{,}10\,\mathrm{kg}$ zieht die Erde mit einer Kraft von $0{,}98\,\mathrm{N}$, gleich und entgegengesetzt zu seinem Gewicht; angesichts der Masse der Erde, $5{,}97 \cdot 10^{24}\,\mathrm{kg}$, die Beschleunigung, die sich für die Erde ergibt, beträgt $10^{-25}\,\mathrm{m/s^2}$.
:::

:::definizione{#reazione-vincolare titolo="Bindungsreaktion"}
Ein **Klammer** ist ein Körper, der die möglichen Bewegungen eines anderen Körpers wie ein Stützplan oder ein Führer begrenzt. Die Kraft, die die Beschränkung ausübt, ist die **beschränkte Kraft**; ihre Größe ist die, die benötigt wird, um die verbotenen Bewegungen zu verhindern und wird aus den Bewegungsgleichungen gewonnen.

Eine **glatte Ebene** übt eine senkrechte Reaktion auf die Oberfläche aus, die als normale Reaktion bezeichnet wird und mit $\vec{N}$ angegeben wird. Ein Träger kann nur schieben, so $N \geq 0$; Bedingung $N = 0$ bedeutet die Ablösung des Körpers von der Oberfläche. Für ein Buch, das auf einem horizontalen Tisch das Gleichgewicht ruht, gibt $N = mg$.
:::

:::attenzione
Das Gewicht eines auf dem Tisch ruhenden Buches und die Normalkraft der Tabelle bilden *nicht* ein Aktions-Reaktionspaar, weil sie auf den gleichen Körper wirken. Die Reaktion auf das Gewicht des Buches ist die Kraft, mit der das Buch die Erde anzieht; die Reaktion auf $\vec{N}$ ist die Kraft, mit der das Buch auf den Tisch drückt. In einem Auftrieb, der sich nach oben beschleunigt, übersteigt die Normalkraft das Gewicht, während die beiden Kräfte eines Paares mit dem dritten Recht immer die gleiche Größe haben.
:::

:::definizione{#diagramma-di-corpo-libero titolo="Freikörperdiagramm"}
Das **Freikörperdiagramm** ist das Design eines einzigen Körpers, dargestellt als Punkt, mit allen Kräften, die auf ihn *reagieren*. Die Kräfte, die der Körper auf andere Körper ausübt, erscheinen nicht.

Ein Wagen von $2{,}0\,\mathrm{kg}$ auf einem glatten horizontalen Boden wird mit einer $10\,\mathrm{N}$-Kippkraft von $30^\circ$ nach unten geschoben. Entlang der Vertikalen ist die Beschleunigung Null, also $N - mg - F \sin 30^\circ = 0$ und $N = 19{,}6\,\mathrm{N} + 5{,}0\,\mathrm{N} = 24{,}6\,\mathrm{N}$; entlang der Horizontalen $F \cos 30^\circ = m a$, von der $a = 4{,}33\,\mathrm{m/s^2}$.

::grafico{assi=0 uguale=1 punti="0,0,pieno" vettori="0,0,0,-1.962,P;-0.866,0.5,0,0,F;0,0,0,2.462,N" segmenti="-1.4,0.808,-0.866,0.5;-1.5,0,0,0" etichette="-1.25,0.13,30°" riferimento="1.6,-1.6,0,0.9,x,y" xmin=-2.6 xmax=2.8 ymin=-2.3 ymax=2.8 titolo="Freie Körperdiagramm des Wagens, mit Pfeilen im Maßstab: $N = mg + F \sin 30^\circ$, dann die normale Reaktion übertrifft das Gewicht"}

:::

:::osservazione{#metodo-equazione-del-moto titolo="Wie Sie ein Problem der Dynamik"}
Die Lösung eines Dynamikproblems folgt immer denselben Schritten.

1. Es wird der zu untersuchende Körper und ein Trägheitsbezugsrahmen gewählt.
2. Das Freikörperdiagramm wird mit allen Kräften gezeichnet, die auf den Körper wirken.
3. Die Achsen werden gewählt, wobei eine Achse entlang der Beschleunigungsrichtung, wenn dies bekannt ist (entlang der Stützfläche, in Richtung der Mitte einer kreisförmigen Bahn).
4. Das zweite Gesetz ist in Komponenten geschrieben, mit einer Gleichung für jede Achse.
5. Das System wird für die Unbekannten gelöst, zuerst in symbolischer Form und dann mit den numerischen Werten.

Bei diesen Achsen ist ein Teil der Beschleunigung gleich Null, und die entsprechende Gleichung gibt die Kraft der Einschränkung.
:::

## Ideale Seile und Rollen

:::definizione{#tensione titolo="Drahtspannung"}
Ein gestreckter Faden übt auf jedem der Körper, an dem eine direkte Kraft entlang des Fadens befestigt ist, mit einem Vers, der vom Körper zum Faden führt, weil ein Faden nur ziehen kann. Die Größe dieser Kraft ist die **Anspannung** $T$. Eine **ideale Schnur** ist unausdehnbar und vernachlässigbar. Da es unerweiterbar ist, bewegen zwei Körper, die durch eine straffe Schnur verbunden sind, gleiche Entfernungen entlang der Schnur, daher haben sie Geschwindigkeiten und Beschleunigungen gleicher Größe.
:::

::::teorema{#tensione-filo-ideale titolo="Spannung an einem idealen Faden"}
In einer straffen idealen Schnur hat die Spannung an jedem Punkt den gleichen Wert. Insbesondere die beiden Enden der Schnur üben Kräfte gleicher Größenordnung auf die angeschlossenen Körper aus, auch wenn das System beschleunigt.

Dank dieses Ergebnisses erscheint bei einem Problem mit einer idealen Saite eine einzelne unbekannte $T$ für die ganze Saite.

:::dimostrazione
Betrachten Sie ein gerades Segment der Masse $m_f$, das mit Beschleunigung $a$ entlang der Saite beschleunigt wird. Die Kräfte, die vom Rest des Systems an den beiden Enden ausgeübt werden, wirken auf das Segment; ihre Größen sind $T_1$ und $T_2$ und ihre Richtungen sind entgegengesetzt, so dass das zweite Gesetz entlang der Schnur gibt
$$
T_2 - T_1 = m_f\,a .
$$
Für eine ideale Saite $m_f = 0$, also $T_2 - T_1 = 0$ was auch immer $a$ ist. Da der Abschnitt willkürlich ist, ist die Spannung die **selbe** an jedem Punkt des Drahtes.
:::
::::

:::definizione{#carrucola-ideale titolo="Idealer Wagen"}
Eine **ideale Riemenscheibe** hat eine vernachlässigbare Masse und dreht sich ohne Reibung um ihre eigene Achse. Eine ideale Schnur, die eine ideale Riemenscheibe übergibt, ändert die Richtung und hält die Spannung aufrecht; die Rechtfertigung verwendet eckige Momentumsbalance, für die das Thema starre Körperdynamiken zu sehen ist.

Eine feste Laufrolle verändert dann die Richtung der Kraft und lässt der Betrag unverändert. Bei einer beweglichen Riemenscheibe, an der der Körper hängt, wird die Riemenscheibe durch *zwei* Segmente derselben Schnur gestützt, also bei Gleichgewicht $2T = mg$ und die erforderliche Kraft halbiert, $T = \dfrac{mg}{2}$.
:::

:::esempio{titolo="Zwei-Stein-Körper"}
Ein Körper von $4{,}0\,\mathrm{kg}$ wird in der Stille an zwei idealen Drähten hing, die beide einen Winkel von $30^\circ$ mit der Horizontale bilden. Durch Symmetrie haben die beiden Saiten die gleiche Spannung $T$, die horizontalen Komponenten stornieren und entlang des vertikalen Gleichgewichts gibt
$$
2\,T \sin 30^\circ - mg = 0
\quad\Longrightarrow\quad
T = \frac{mg}{2 \sin 30^\circ} = mg = 39{,}2\,\mathrm{N} .
$$
Je näher die Saiten an der Horizontalen sind, desto kleiner ist der Sinus des Winkels, den sie mit der Horizontalen bilden und desto größer die Spannung.

::grafico{assi=0 uguale=1 linee="-4.83,2.5 4.83,2.5;0,0 -4.33,2.5;0,0 4.33,2.5" punti="0,0,pieno" vettori="0,0,-3.398,1.962,T;0,0,3.398,1.962,T;0,0,0,-3.924,P" segmenti="-1.8,0,1.8,0" etichette="-1.6,0.25,30°;1.1,0.25,30°" riferimento="3.2,-3.4,0,0.9,x,y" xmin=-5.0 xmax=5.0 ymin=-4.3 ymax=2.9 titolo="Die beiden Spannungen haben Vertikalkomponenten $T \sin 30^\circ$, die zusammen das Gewicht ausgleichen"}

:::

## Haft- und Gleitreibung

:::definizione{#attrito-radente titolo="Radierende Reibkraft"}
Bei Kontakt zweier rauer Oberflächen übt jede neben der Normalkraft $\vec{N}$ eine parallel zur Kontaktfläche verlaufende Kraft auf die andere aus: die **trockene Reibungskraft**. Zwei Situationen sind unterschieden.

- **Statische Reibung**: Die Oberflächen gleiten nicht übereinander. Die Reibungskraft $\vec{f}_s$ steht dem Gleiten entgegen, das die anderen Kräfte erzeugen würden, und ihre Größe nimmt den Wert an, der benötigt wird, um den Körper im Verhältnis zur Oberfläche in Ruhe zu halten.
- **Dynamische Reibung**: Die Oberflächen fließen. Die Reibungskraft $\vec{f}_d$ zeigt gegenüber der Körpergeschwindigkeit relativ zur Oberfläche.
:::

:::teorema{#leggi-dell-attrito titolo="Lesen Sie die rasierende Reibung"}
Die Größe der Reibungskraft erfüllt die Beziehungen
$$
f_s \leq \mu_s\,N ,
\qquad
f_d = \mu_d\,N ,
$$
wobei $\mu_s$ und $\mu_d$ die **Koeffizienten der statischen und kinetischen Reibung** sind, dimensionslose Zahlen, die vom Material und vom Zustand der Oberflächen abhängen, mit im Allgemeinen $\mu_d < \mu_s$. Sie sind ungefähre experimentelle Gesetze; zu guter Präzisionsreibung hängt weder vom Kontaktbereich noch, für kinetische Reibung, von der Geschwindigkeit ab.

Die Gesetze ermöglichen es, festzustellen, ob sich ein Körper bewegt. Wenn die für das Gleichgewicht erforderliche Haftreibung $\mu_s N$ nicht überschreitet, bleibt der Körper in Ruhe, sonst gleitet er und die Reibung gleich $\mu_d N$. Ein Gehäuse von $5{,}0\,\mathrm{kg}$ auf einem horizontalen Boden mit $\mu_s = 0{,}40$ und $\mu_d = 0{,}30$ hat $N = mg = 49{,}1\,\mathrm{N}$, so dass die Haftreibung bis $\mu_s N = 19{,}6\,\mathrm{N}$. Ein horizontaler Schub von $15\,\mathrm{N}$ bewegt ihn nicht, und die Haftreibung ist $15\,\mathrm{N}$; ein Schub von $25\,\mathrm{N}$ treibt ihn in Bewegung, die Reibung wird $\mu_d N = 14{,}7\,\mathrm{N}$ und die Beschleunigung ist $\dfrac{25\,\mathrm{N} - 14{,}7\,\mathrm{N}}{5{,}0\,\mathrm{kg}} = 2{,}06\,\mathrm{m/s^2}$.

::grafico{f="x<=19.62?x:(x>19.7?14.715:NaN)" punti="19.62,19.62,pieno;19.62,14.715,vuoto" segmenti="19.62,0,19.62,14.715" etichette="20.2,20.6,μs·N;23,16.4,μd·N" nomi="F,f" xmin=0 xmax=30 ymin=0 ymax=24 titolo="Reibkraft $f$ in Abhängigkeit von der horizontalen Schubkraft $F$ in Newton, für das Gehäuse mit $\mu_s N = 19{,}6\,\mathrm{N}$ und $\mu_d N = 14{,}7\,\mathrm{N}$"}

:::

:::osservazione{#attrito-come-forza-motrice titolo="Statische Reibung als Antriebskraft"}
Reibung widersetzt sich dem *relativen* Gleiten der Oberflächen, und aus diesem Grund kann es in Bewegungrichtung zeigen. Ein Gehäuse, das auf dem Boden eines sich beschleunigenden LKWs ruht, wird durch die Haftreibung des Bodens nach vorne gezogen; ein Auto beschleunigt, weil der Boden auf Reifen, die nach hinten auf den Asphalt drücken, eine Haftreibungskraft nach vorn ausübt.
:::

## Schiefe Ebene

::::teorema{#piano-inclinato titolo="Körper auf glatter Neigung"}
Ein Materialpunkt $m$, der auf einer glatten Neigungsebene, die $\alpha$ zur Horizontalen verläuft, ruht, unterliegt nur dem Gewicht und der normalen Reaktion. Dann gilt
$$
N = m g \cos\alpha ,
\qquad
a = g \sin\alpha ,
$$
mit der Beschleunigung entlang der Ebene gerichtet. Die Beschleunigung hängt nicht von der Masse ab und variiert zwischen $0$ (horizontale Ebene) und $g$ (vertikale Ebene, freier Fall). Auf einer glatten Ebene, die bei $30^\circ$ geneigt ist, rutscht jeder Körper mit $a = 9{,}81 \cdot \dfrac{1}{2}\,\mathrm{m/s^2} = 4{,}91\,\mathrm{m/s^2}$ nach unten.

::grafico{assi=0 uguale=1 poligoni="0,0 6,0 0,3.464;1.949,2.339 2.555,1.989 2.905,2.595 2.299,2.945" vettori="2.427,2.467,2.427,0.467,P;2.427,2.467,3.293,3.967,N" segmenti="2.427,2.467,3.293,1.967;2.427,2.467,1.561,0.967;2.427,0.467,3.293,1.967;2.427,0.467,1.561,0.967" riferimento="4.1,3.3,-30,1.1,x,y" etichette="3.45,1.75,mg sin α;0.3,1.0,mg cos α;5.0,0.12,α" xmin=-0.4 xmax=6.4 ymin=-0.4 ymax=4.4 titolo="Mit der Achse $x$ entlang der Ebene und der Achse $y$ senkrecht, das Gewicht zerfällt in $mg\sin\alpha$ entlang der Ebene und $mg\cos\alpha$ senkrecht zur Ebene, die normale Reaktion ausgeglichen"}

:::dimostrazione
Die $x$-Achse wird entlang der Ebene gewählt, wobei die positive Richtung nach unten und die $y$-Achse senkrecht zur Ebene nach außen gerichtet ist. Der Winkel zwischen dem Gewicht und der Richtung senkrecht zur Ebene ist gleich $\alpha$, da die entsprechenden Seiten der beiden Winkel senkrecht sind; so sind die Bestandteile des Gewichts $P_x = mg\sin\alpha$ und $P_y = -mg\cos\alpha$. Die Normalkraft hat nur die Komponente $N_y = N$. Der Körper bleibt auf der Ebene, also $a_y = 0$, und das zweite Gesetz in Komponenten gibt
$$
\begin{cases}
m g \sin\alpha = m\,a \\[4pt]
N - m g \cos\alpha = 0
\end{cases}
$$
Aus welchen die beiden Formeln folgen.
:::
::::

::::teorema{#piano-inclinato-con-attrito titolo="Neigungsfläche mit Reibung"}
Ein Materialpunkt rutscht über eine geneigte Ebene von $\alpha$ mit dynamischem Reibungskoeffizienten $\mu_d$. Dann hat die Beschleunigung entlang der Ebene eine Größenordnung
$$
a_{\text{Abstieg}} = g\,(\sin\alpha - \mu_d \cos\alpha)
$$
wenn der Körper nach unten gleitet und nach unten gerichtet ist; es hat eine Größe
$$
a_{\text{Aufstieg}} = g\,(\sin\alpha + \mu_d \cos\alpha)
$$
wenn der Körper sich nach oben bewegt, und in diesem Fall auch nach unten gerichtet ist, verlangsamt sich der Körper. Auf einem $30^\circ$ Flugzeug mit $\mu_d = 0{,}20$ gleitet ein Körper mit $a = 9{,}81\,(0{,}500 - 0{,}173)\,\mathrm{m/s^2} = 3{,}21\,\mathrm{m/s^2}$ nach unten.

:::dimostrazione
Bei den Achsen der glatt geneigten Ebene ist die Gleichung entlang $y$ gleich und ergibt $N = mg\cos\alpha$, daher hat die kinetische Reibung die Stärke $f_d = \mu_d N = \mu_d m g \cos\alpha$ und ist entlang der Ebene gerichtet, gegenüber der Geschwindigkeit. Wenn der Körper nach unten gleitet, zeigt die Reibung nach oben und die Gleichung entlang der $x$ Achse, nach unten gerichtet, ist $mg\sin\alpha - \mu_d mg\cos\alpha = m a$. Bewegt sich der Körper nach oben, zeigt die Reibung wie die Komponente des Gewichts, und der nach unten gerichtete Teil der Beschleunigung erfüllt $mg\sin\alpha + \mu_d mg\cos\alpha = m a$. Durch Division durch $m$ erhält man die beiden Formeln.
:::
::::

::::teorema{#angolo-limite titolo="Reibungsgrenzenwinkel"}
Ein Körper, der auf einer geneigten Ebene von $\alpha$ steht, mit statischem Reibungskoeffizienten $\mu_s$ bleibt ruhig, wenn und nur wenn
$$
\tan\alpha \leq \mu_s .
$$
Der Winkel $\alpha_{\lim} = \arctan \mu_s$ hängt nicht von der Masse ab und ermöglicht es, $\mu_s$ zu messen, indem die Ebene allmählich geneigt wird, bis der Körper sich bewegt. Wenn das Schieben bei $22^\circ$ beginnt, dann $\mu_s = \tan 22^\circ = 0{,}40$.

:::dimostrazione
Im Gleichgewicht ist die Beschleunigung Null. Entlang der senkrecht zur Ebene verlaufenden Seite hat man $N = mg\cos\alpha$; entlang der Ebene muss die Haftreibung die Komponente des Gewichts ausgleichen, also $f_s = mg\sin\alpha$. Nach dem Gesetz des Haftreibungsgleichgewichts ist möglich, wenn und nur, wenn $f_s \leq \mu_s N$, das heißt, $mg\sin\alpha \leq \mu_s\,mg\cos\alpha$. Da $\cos\alpha > 0$ für $0 \leq \alpha < 90^\circ$, dividiert durch $mg\cos\alpha$ erhält man $\tan\alpha \leq \mu_s$.
:::
::::

## Federkraft

:::teorema{#legge-di-hooke titolo="Hookesches Gesetz"}
Eine ideale Feder, von vernachlässigbarer Masse, gestreckt oder um $x$ verdichtet, relativ zu seiner Ruhelänge, übt auf den Körper, der an seinem Ende befestigt ist, die Kraft aus
$$
F_x = -k\,x ,
$$
wenn die $x$ Achse entlang der Feder liegt, wobei der Ursprung an der Position des Endes an der Ruhe liegt. Die Konstante $k > 0$ ist die **Federkonstante** und wird in $\mathrm{N/m}$ gemessen. Es ist ein experimentelles Gesetz, das gilt, solange die Verformung innerhalb der elastischen Grenze des Materials bleibt.

Das Minuszeichen zeigt an, dass die Kraft eine Wiederherstellungskraft ist, weil die gespannte Feder in die Ruheposition zieht und die komprimierte auf sie zudrückt. Das Gesetz ist die Grundlage der **Frühjahrsskala** und der harmonischen Bewegung, für die das Thema Oszillationen zu sehen. Ein Körper von $0{,}50\,\mathrm{kg}$ hängt an einer Feder mit $k = 200\,\mathrm{N/m}$ ist im Gleichgewicht, wenn $kx = mg$, d.h. mit einer Verlängerung $x = \dfrac{mg}{k} = 2{,}45\,\mathrm{cm}$.

::grafico{f="-2*x" nomi="x,F" etichette="0.15,-4.4,molla allungata: F < 0;-2.45,1.2,molla compressa: F > 0" xmin=-2.5 xmax=2.5 ymin=-5.2 ymax=5.2 titolo="Die elastische Kraft $F_x = -kx$ ist proportional zur Verformung und umgekehrt"}

:::

::::teorema{#molle-in-serie-e-parallelo titolo="Federn in Serie und parallel"}
Zwei ideale Federn mit Konstanten $k_1$ und $k_2$ entsprechen einer einzigen Feder mit konstanter
$$
k_{\text{par}} = k_1 + k_2
$$
wenn sie parallel verbunden sind, d.h. nebeneinander und mit derselben Verlängerung, und mit konstanter $k_{\text{Reihe}}$ solcher
$$
\frac{1}{k_{\text{Reihe}}} = \frac{1}{k_1} + \frac{1}{k_2}
$$
wenn sie in Reihe verbunden sind, das heißt, eine nach der anderen. Zwei gleiche Federn mit konstantem $k$ parallel sind äquivalent zu einer Feder mit konstantem $2k$ in Reihe zu einer Feder mit konstantem $\dfrac{k}{2}$.

:::dimostrazione
Parallel dazu haben die beiden Federn die gleiche Verlängerung $x$ und die Gesamtkraft auf den Körper ist die Summe der beiden elastischen Kräfte, $k_1 x + k_2 x = (k_1 + k_2)\,x$. In der Reihe, da die Federn eine vernachlässigbare Masse haben, zeigt das Argument für die Spannung entlang einer idealen Schnur, dass beide mit derselben Kraft $F$ gestreckt werden; daher sind die Verlängerungen $x_1 = \dfrac{F}{k_1}$ und $x_2 = \dfrac{F}{k_2}$, und die Gesamterweiterung ist
$$
x = x_1 + x_2 = F \left( \frac{1}{k_1} + \frac{1}{k_2} \right) ,
$$
das ist die einer Feder mit konstanten $k_{\text{Reihe}}$.
:::
::::

## Dynamik der Kreisbewegung

::::teorema{#forza-centripeta titolo="Zentripetalkraft"}
Ein Materialpunkt mit einer gleichmäßigen kreisförmigen Bewegung von $m$ auf einem Radius von $r$ mit Geschwindigkeitsbetrag $v$ und Winkelgeschwindigkeit $\omega$ unterliegt einem direkten Ergebnis in Richtung Zentrum, von Modul
$$
F_c = m\,\frac{v^2}{r} = m\,\omega^2 r .
$$
In nichtuniformer Kreisbewegung hat der radiale Bestandteil der resultierenden Kraft noch die Stärke $m\dfrac{v^2}{r}$, und zusätzlich entspricht der tangentielle Bestandteil $m\,a_t$.

Der Name **zentripetale Kraft** bezeichnet den radialen Bestandteil der resultierenden Kraft, der immer durch Kräfte bereitgestellt wird, die bereits bekannt sind: die Spannung einer Schnur, Reibung, die Zwangskraft, das Gewicht. Ein Stein aus $0{,}20\,\mathrm{kg}$, der auf einem glatten Tisch kreist, an einen $0{,}80\,\mathrm{m}$ Draht gebunden, mit einer Geschwindigkeit von $10\,\mathrm{m/s}$, erfordert eine Spannung von $T = 0{,}20 \cdot \dfrac{10^2}{0{,}80}\,\mathrm{N} = 25\,\mathrm{N}$.

:::dimostrazione
Durch die Kinematik der gleichmäßigen kreisförmigen Bewegung wird die Beschleunigung in Richtung Zentrum gerichtet und hat die Magnitude $a_c = \dfrac{v^2}{r} = \omega^2 r$. Das zweite Gesetz $\vec{R} = m\,\vec{a}$ besagt, dass die resultierende Kraft parallel zur Beschleunigung ist und in die gleiche Richtung wie die Beschleunigung zeigt, daher zeigt sie in Richtung Zentrum, und sie hat den Betrag $m\,a_c$. In nicht gleichförmiger Bewegung gilt dasselbe Argument für Komponente für Komponente.
:::
::::

:::richiamo{titolo="Zentripetalbeschleunigung"}
In der gleichmäßigen Kreisbewegung des Radius $r$ ist die Beschleunigung in Richtung Zentrum gerichtet und hat den Betrag $a_c = \dfrac{v^2}{r} = \omega^2 r$, mit $v = \omega r$. Der Beweis steht im Kapitel zur Bewegung in der Ebene.
:::

::::teorema{#curva-piana titolo="Horizontale Straßenkurve"}
Ein Fahrzeug fährt mit konstanter Geschwindigkeit eine runde Kurve im Radius von $r$ auf einer horizontalen Straße mit einem Haftreibungskoeffizienten von $\mu_s$ zwischen Reifen und Asphalt. Die Kurve wird ohne Auslaufen zurückgelegt, wenn und nur, wenn
$$
v \leq v_{\max} = \sqrt{\mu_s\,g\,r} .
$$
Die maximale Geschwindigkeit hängt nicht von der Masse des Autos ab und wächst mit dem Radius und mit dem Griff. Mit $r = 50\,\mathrm{m}$ und $\mu_s = 0{,}80$ (trockenem Asphalt) erhält man $v_{\max} = \sqrt{0{,}80 \cdot 9{,}81 \cdot 50}\,\mathrm{m/s} = 19{,}8\,\mathrm{m/s}$, etwa $71\,\mathrm{km/h}$.

:::dimostrazione
Die Kräfte auf dem Auto sind sein Gewicht, die Normalkraft und Haftreibung. Die Reifen rutschen nicht seitlich, deshalb ist Reibung statisch; da es die einzige horizontale Kraft ist, ist es Reibung, die die Zentripetalkraft liefert. Das zweite Gesetz entlang der vertikalen und entlang der radialen Richtung gibt
$$
\begin{cases}
N - m g = 0 \\[4pt]
f_s = m\,\dfrac{v^2}{r}
\end{cases}
$$
Das Gesetz der Haftreibung erfordert $f_s \leq \mu_s N$, das heißt $m\dfrac{v^2}{r} \leq \mu_s m g$, was $v^2 \leq \mu_s g r$ entspricht.
:::
::::

::::teorema{#curva-sopraelevata titolo="Überhöhte Kurve"}
Eine Kreiskurve von $r$ hat die Neigung einer Ecke $\alpha$ in Richtung Mitte. Bei fehlender Reibung fährt ein Fahrzeug um ihn herum, ohne nach innen oder nach außen zu gleiten, wenn und nur, wenn seine Geschwindigkeit
$$
v = \sqrt{g\,r \tan\alpha} .
$$
Dies ist die Konstruktionsgeschwindigkeit der Kurve; bei anderen Geschwindigkeiten liefert Reibung den Unterschied. Mit $r = 100\,\mathrm{m}$ und einer Designgeschwindigkeit von $20\,\mathrm{m/s}$ benötigt man $\tan\alpha = \dfrac{v^2}{g r} = 0{,}408$, das heißt $\alpha = 22^\circ$.

::grafico{assi=0 uguale=1 poligoni="-2.6,-1.501 2,1.155 2,-2.4 -2.6,-2.4" vettori="0,0,0,-2,P;0,0,-1.155,2,N;0,0,-1.155,0,R" segmenti="-1.155,2,-1.155,0;0,0,1.6,0" punti="0,0,pieno" etichette="-3.3,-0.45,verso il centro;1.05,0.18,α" xmin=-3.4 xmax=2.4 ymin=-2.6 ymax=2.6 titolo="Auf der oberen Kurve ist das Ergebnis $\vec{R}$ von $\vec{P}$ und $\vec{N}$ horizontal und in Richtung Zentrum gerichtet"}

:::dimostrazione
Die einzigen Kräfte sind das Gewicht und die Normalkraft, die senkrecht zur Fahrbahn ist und somit den Winkel $\alpha$ mit der Vertikalen bildet. Die Beschleunigung ist zentripetal und horizontal, daher ist entlang der Vertikale die resultierende Kraft Null und entlang der Horizontalen gleich $m\dfrac{v^2}{r}$:
$$
\begin{cases}
N \cos\alpha = m g \\[4pt]
N \sin\alpha = m\,\dfrac{v^2}{r}
\end{cases}
$$
Die zweite Gleichung durch die erste zu dividieren erhält $\tan\alpha = \dfrac{v^2}{g r}$, von dem die Formel folgt.
:::
::::

::::teorema{#giro-della-morte titolo="Looping"}
Ein Materialpunkt geht durch das Innere einer vertikalen Kreisführung im Radius $r$. Am höchsten Punkt der Spur bleibt der Körper mit der Spur in Kontakt, wenn und nur wenn
$$
v \geq \sqrt{g\,r} .
$$
Am niedrigsten Punkt ist die Kraft der Strecke $N = m g + m\dfrac{v^2}{r}$, größer als das Gewicht. Das gleiche Ergebnis gilt für einen Körper, der sich in einer vertikalen Ebene dreht, die an eine Schnur gebunden ist, und die Spannung anstelle der Normalkraft. In einer Schleife des Radius $4{,}0\,\mathrm{m}$ muss die Geschwindigkeit am höchsten Punkt mindestens $\sqrt{9{,}81 \cdot 4{,}0}\,\mathrm{m/s} = 6{,}26\,\mathrm{m/s}$ betragen. Das Verhältnis zwischen den Geschwindigkeiten am Boden und am oberen Rand wird im Thema Arbeit und Energie abgeleitet.

::grafico{assi=0 uguale=1 curve="2*cos(t),2*sin(t),0,6.29" vettori="-0.3,2,-0.3,1,P;0.3,2,0.3,1.2,N;-0.3,-2,-0.3,-3,P;0.3,-2,0.3,-0.2,N" punti="0,0,pieno,C;0,2,pieno;0,-2,pieno" xmin=-3.2 xmax=3.2 ymin=-3.3 ymax=2.6 titolo="Am höchsten Punkt $\vec{P}$ und $\vec{N}$ zeigen beide in Richtung Mitte $C$; am niedrigsten Punkt $\vec{N}$ übertrifft sie das Gewicht"}

:::dimostrazione
Am höchsten Punkt sind das Gewicht und die Kraft der Bahn beide nach unten gerichtet, das heißt, in Richtung Zentrum. Ihre Summe liefert die Zentripetale Kraft:
$$
N + m g = m\,\frac{v^2}{r}
\quad\Longrightarrow\quad
N = m\,\frac{v^2}{r} - m g .
$$
Die Strecke kann nur schieben, daher gibt es Kontakt, wenn und nur, wenn $N \geq 0$, das heißt, $v^2 \geq g r$. Am niedrigsten Punkt ist das Zentrum über, daher ist die Komponente der resultierenden Kraft in Richtung Zentrum $N - mg = m\dfrac{v^2}{r}$.
:::
::::

## Systeme gekoppelter Körper

:::osservazione{#corpi-collegati titolo="Kordeln, die durch einen Faden verbunden sind"}
Wenn mehrere Körper durch ideale Saiten verbunden sind, wird das zweite Gesetz für *jeden* Körper separat geschrieben, jeder entlang seiner eigenen Bewegungsrichtung. Die Gleichungen sind durch zwei Bedingungen miteinander verknüpft.

- Die Schnur ist unausdehnbar, daher haben alle Körper eine Beschleunigung von gleicher Größenordnung $a$; es ist praktisch, für jeden Körper die positive Richtung zu wählen, um mit der Richtung in die sich die Schnur bewegt.
- Die Schnur und die Riemenscheiben sind ideal, daher ist die Spannung $T$ die gleiche entlang der ganzen Saite.

Man erhält ein System mit so vielen Gleichungen wie es Unbekannte gibt, in der Regel $a$ und $T$. Wenn es Reibung gibt, muss die Richtung der Bewegung vor dem Schreiben der Gleichungen bestimmt werden, da die Richtung der Reibung davon abhängt.
:::

:::osservazione{#blocchi-a-contatto titolo="System behandelt als ein Körper"}
Wenn sich mehrere Körper mit derselben Beschleunigung zusammen bewegen, sind die Kräfte, die sie austauschen, interne Kräfte und durch das dritte Gesetz stornieren sie paarweise in der Summe. Die gemeinsame Beschleunigung ist dann
$$
a = \frac{F_{\text{ext}}}{m_{\text{ges}}} ,
$$
wo $F_{\text{ext}}$ die resultierende Kraft der äußeren Kräfte allein entlang der Bewegungsrichtung ist. Die inneren Kräfte werden dann durch die Anwendung des zweiten Gesetzes auf eine einzige Stelle gefunden. Zwei Blöcke in Berührung auf einer glatten Oberfläche, von $2{,}0\,\mathrm{kg}$ und $1{,}0\,\mathrm{kg}$, geschoben von einer Kraft von $12\,\mathrm{N}$ auf die erste, beschleunigen mit $a = 4{,}0\,\mathrm{m/s^2}$; der zweite Block wird nur durch den Schub des ersten beschleunigt, was somit $1{,}0\,\mathrm{kg} \cdot 4{,}0\,\mathrm{m/s^2} = 4{,}0\,\mathrm{N}$ entspricht.
:::

::::teorema{#macchina-di-atwood titolo="Atwoodsche Fallmaschine"}
Zwei Körper der Masse $m_1 > m_2$ hängen an den beiden Enden einer idealen Schnur, die über eine feste ideale Riemenscheibe geht. Dann steigt der Körper der Masse $m_1$ ab und das System bewegt sich mit
$$
a = \frac{m_1 - m_2}{m_1 + m_2}\,g ,
\qquad
T = \frac{2\,m_1 m_2}{m_1 + m_2}\,g .
$$
Die Begrenzungsfälle bestätigen die Formeln: mit $m_1 = m_2$ hat man $a = 0$ und $T = m g$, also Gleichgewicht; mit $m_2 = 0$ hat man $a = g$ und $T = 0$, das heißt freier Fall. Mit $m_1 = 3{,}0\,\mathrm{kg}$ und $m_2 = 2{,}0\,\mathrm{kg}$ erhält man $a = \dfrac{1}{5}\,g = 1{,}96\,\mathrm{m/s^2}$ und $T = 23{,}5\,\mathrm{N}$, einen Wert zwischen den beiden Gewichten $19{,}6\,\mathrm{N}$ und $29{,}4\,\mathrm{N}$.

:::dimostrazione
Die Bewegung ist in die Richtung ausgerichtet, in die $m_1$ absteigt und $m_2$ steigt. Sein Gewicht und die Spannung wirken auf jeden Körper, daher
$$
\begin{cases}
m_1 g - T = m_1 a \\[4pt]
T - m_2 g = m_2 a
\end{cases}
$$
Die Spannung wird durch die beiden Gleichungen eliminiert und man erhält $(m_1 - m_2)\,g = (m_1 + m_2)\,a$, von denen $a$ folgt. Ersetzt in die zweite Gleichung,
$$
T = m_2\,(g + a) = m_2\,g\,\frac{(m_1 + m_2) + (m_1 - m_2)}{m_1 + m_2} = \frac{2\,m_1 m_2}{m_1 + m_2}\,g .
$$
:::
::::

::::teorema{#corpo-trainato-da-massa-appesa titolo="Körper auf einem Stockwerk, das von einem gehängten Körper gezogen wird"}
Ein $m_1$-Massenkörper auf einer horizontalen Ebene mit dynamischem Reibungskoeffizienten $\mu_d$, ist durch einen idealen Faden verbunden, der auf einem idealen Laufband an der Kante der Ebene, einem $m_2$-Massenkörper, hing. Wenn das System in Bewegung ist, mit $m_2$ absteigend, dann
$$
a = \frac{m_2 - \mu_d\,m_1}{m_1 + m_2}\,g ,
\qquad
T = \frac{(1 + \mu_d)\,m_1 m_2}{m_1 + m_2}\,g .
$$
Ausgehend von der Ruhephase beginnt sich das System zu bewegen, wenn und nur wenn das Aufhänggewicht die maximale Haftreibung übersteigt, d.h. $m_2 > \mu_s m_1$. Mit $m_1 = 4{,}0\,\mathrm{kg}$, $m_2 = 1{,}0\,\mathrm{kg}$ und $\mu_d = 0{,}10$ hat man $a = \dfrac{1{,}0 - 0{,}40}{5{,}0} \cdot 9{,}81\,\mathrm{m/s^2} = 1{,}18\,\mathrm{m/s^2}$ und $T = 8{,}63\,\mathrm{N}$.

::grafico{assi=0 uguale=1 poligoni="-1.2,3.1 4.8,3.1 4.8,3.6 -1.2,3.6;1.25,3.6 1.95,3.6 1.95,4.3 1.25,4.3;5.1,1.6 5.7,1.6 5.7,2.2 5.1,2.2" curve="5.1+0.3*cos(t),3.65+0.3*sin(t),0,6.29" linee="1.95,3.95 5.1,3.95;5.4,3.65 5.4,2.2;4.8,3.65 5.1,3.65" punti="5.1,3.65,pieno" vettori="1.95,3.95,2.641,3.95,T;1.6,3.6,1.286,3.6,f;1.6,3.95,1.6,7.089,N₁;1.6,3.95,1.6,0.811,P₁;5.4,2.2,5.4,2.891,T;5.4,1.6,5.4,0.815,P₂" etichette="0.75,4.45,m₁;4.65,1.85,m₂" xmin=-1.4 xmax=6.6 ymin=0.5 ymax=7.6 titolo="Kräfte auf den beiden Körpern mit $m_1 = 4{,}0\,\mathrm{kg}$, $m_2 = 1{,}0\,\mathrm{kg}$ und $\mu_d = 0{,}10$ skaliert: auf dem Körper $\vec{N}_1$ und Balance $\vec{P}_1$, entlang des Fadens wirken Spannung und Reibung"}

:::dimostrazione
Entlang der Vertikale hat der Körper auf der Oberfläche eine Nullbeschleunigung, daher $N_1 = m_1 g$ und kinetische Reibung gleich $\mu_d m_1 g$, die gegen die Bewegung gerichtet ist. Die Bewegung ist in die Richtung ausgerichtet, in die $m_2$ herabsteigt; das zweite Gesetz entlang der Schnur für die beiden Körper gibt
$$
\begin{cases}
T - \mu_d\,m_1 g = m_1 a \\[4pt]
m_2 g - T = m_2 a
\end{cases}
$$
Man erhält $(m_2 - \mu_d m_1)\,g = (m_1 + m_2)\,a$, aus dem $a$ folgt; aus der zweiten Gleichung $T = m_2\,(g - a)$, die nach der Vereinfachung die Formel für die Spannung gibt.
:::
::::

## Beschleunigte Bezugssysteme und Scheinkräfte

:::definizione{#forze-apparenti titolo="Scheinkräfte"}
In einem Referenzrahmen, der sich relativ zu einem Trägheitsrahmen beschleunigt, ist das zweite Gesetz, das nur mit den Kräften durch andere Körper geschrieben wird, nicht erfüllt. Für einen Rahmen, der mit Beschleunigung $\vec{A}$ relativ zu einem Trägheitsrahmen übersetzt, erfüllt die im beschleunigten Rahmen gemessene Beschleunigung $\vec{a}'$
$$
\vec{R} + \vec{F}_{\text{schein}} = m\,\vec{a}' ,
\qquad
\vec{F}_{\text{schein}} = -\,m\,\vec{A} .
$$
Die **fiktive Kraft** $\vec{F}_{\text{schein}}$ wird von keinem Körper ausgeübt und hat daher keine Reaktion nach dem dritten Gesetz. Das Verhältnis ergibt sich aus den Galiläischen Transformationen, $\vec{a} = \vec{a}' + \vec{A}$, ersetzt in das zweite Gesetz $\vec{R} = m\,\vec{a}$.

Ein Pendel, das an der Decke eines Wagens hängt, der mit $A = 2{,}0\,\mathrm{m/s^2}$ beschleunigt, bleibt im Vergleich zum rückwärts geneigten Waggon ruhig. Im Auto gleicht die Spannung das Gewicht und die fiktive Kraft $mA$ aus, so dass die Schnur mit der Vertikalen den Winkel $\theta$ mit $\tan\theta = \dfrac{A}{g} = 0{,}204$ bildet, d.h. $\theta = 11{,}5^\circ$.
:::

::::teorema{#peso-apparente titolo="Fassungsvermögen des Aufzugs"}
Eine Person der Masse $m$ steht auf einer Waage in einem Aufzug, der vertikale Beschleunigung $a$, positiv nach oben hat. Dann liest sich die Skala
$$
N = m\,(g + a) .
$$
Die Skala ist das **scheinliche Gewicht**. Die möglichen Fälle sind die folgenden.

- $a > 0$ (Aufwärts- oder Bremszug): das scheinbare Gewicht übersteigt das Gewicht.
- $a = 0$ (Aufzug in Ruhe oder in gleichmäßiger Bewegung): das scheinbare Gewicht fällt mit dem Gewicht zusammen.
- $a < 0$ (Achszug startet nach unten oder Bremsen auf dem Weg nach oben): das scheinbare Gewicht ist kleiner als das Gewicht, und für $a = -g$ verschwindet es im freien Fall.

Eine Person von $60\,\mathrm{kg}$ in einem Aufzug, der mit $a = 1{,}5\,\mathrm{m/s^2}$ Gesetz $N = 60 \cdot 11{,}31\,\mathrm{N} = 679\,\mathrm{N}$ nach oben beschleunigt; eine in Kilogramm kalibierte Waage würde $69\,\mathrm{kg}$ zeigen.

:::dimostrazione
Im Trägheitsgefüge des Gebäudes sind die Kräfte auf die Person das Gewicht und die Kraft $N$ der Skala, die nach dem dritten Gesetz gleich groß ist der Kraft, mit der die Person auf die Skala drückt, d.h. auf die Lesart. Das zweite Gesetz entlang der Vertikale gibt $N - m g = m a$, von dem der Anspruch folgt. Im Rahmen des Aufzugs ist die Person in Ruhe, und das Gleichgewicht zwischen $\vec{N}$, das Gewicht und die fiktive Kraft, der vertikalen Komponente $-m\,a$, führt zu der gleichen Gleichung $N - mg - ma = 0$.
:::
::::

:::definizione{#forza-centrifuga titolo="Zentrifugalkraft"}
In einem Bezugsrahmen, der sich mit konstanter Winkelgeschwindigkeit $\omega$ im Verhältnis zu einem Trägheitsrahmen dreht, unterliegt ein Körper der Masse $m$ im Ruhezustand im Verhältnis zum rotierenden Rahmen, im Abstand $r$ von der Achse, der fiktiven Kraft
$$
F_{\text{Zf}} = m\,\omega^2 r ,
$$
radial nach außen gerichtet, die **Zentrifugalkraft** genannt. Für einen Körper, der sich relativ zum rotierenden Rahmen bewegt, erscheint eine weitere fiktive Kraft, die Coriolis-Kraft, die hier weggelassen wird.

Ein mit $\omega = 2{,}0\,\mathrm{rad/s}$ rotierendes Objekt auf einer Plattform mit $\mu_s = 0{,}50$ bleibt relativ zur Plattform ruhen, solange die Haftreibung die Fliehkraft, also $m\,\omega^2 r \leq \mu_s m g$, also $r \leq \dfrac{\mu_s g}{\omega^2} = 1{,}23\,\mathrm{m}$, ausgleicht.
:::
