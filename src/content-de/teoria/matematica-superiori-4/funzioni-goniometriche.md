---
titolo: "Winkel und trigonometrische Funktionen"
sommario: "Winkel im Grad- und Bogenmaß, Definition von Sinus, Kosinus, Tangens und Kotangens am Einheitskreis, ihre Beziehungen und Werte für besondere und verwandte Winkel. Wir betrachten die Graphen von Sinus, Kosinus und Tangens sowie allgemeine Sinuskurven, beschreiben harmonische Schwingungen und definieren Arkussinus, Arkuskosinus und Arkustangens."
---

## Orientierte Winkel, Grad- und Bogenmaß

:::definizione{#angolo-orientato titolo="Zielwinkel"}
Einen Winkel kannst du dir als Drehung vorstellen, die einen Strahl um den gemeinsamen Anfangspunkt $O$ in einen anderen Strahl überführt. Der erste Strahl heißt **Anfangsschenkel**, der zweite **Endschenkel**. Legt man auch den Drehsinn fest, heißt der Winkel **gerichtet**. Vereinbarungsgemäß zählt eine Drehung *gegen den Uhrzeigersinn* positiv und eine Drehung im Uhrzeigersinn negativ.

Gezielte Winkel können auch Drehungen von mehr als einer Drehung beschreiben. Eine Drehung von eineinhalb gegen den Uhrzeigersinn misst $360^\circ + 180^\circ = 540^\circ$ und eine Drehung von einem Viertel gegen den Uhrzeigersinn misst $-90^\circ$. Zwei Winkel, die sich durch eine ganze Anzahl von Drehungen unterscheiden, haben die gleiche Klemmseite. Zum Beispiel drehen $30^\circ$, $390^\circ$, und $-330^\circ$ die Anfangsseite in dieselbe Position, seit $390^\circ = 30^\circ + 360^\circ$ und $-330^\circ = 30^\circ - 360^\circ$.
:::

:::definizione{#radiante titolo="Radiant"}
Die Messung in Grad teilt die Runde in $360$ gleiche Teile, und die Zahl $360$ ist eine konventionelle Wahl. Die Messung in Strahlungskörpern verwendet die Länge des Bogens. Der Radius $r > 0$ ist mitten im Knickpunkt zu zeichnen; der Winkel in der Mitte trennt einen Bogen von $s$ Länge. Die **Messung in Radiants** des Winkels ist das Verhältnis
$$
\alpha = \frac{s}{r} .
$$
Das Verhältnis hängt nicht vom gewählten Radius ab, da die Verdoppelung des Radius auch die Bogenlänge verdoppelt. Ein Winkel, der einen Bogen abschneidet, solange der Radius $1$ Radiant misst.

Der Umfang beträgt $2\pi r$, also misst eine volle Drehung $\dfrac{2\pi r}{r} = 2\pi$ Radiante. Ein gerader Winkel misst $\pi$ und ein rechter Winkel $\dfrac{\pi}{2}$. Ein Strahlungsradar entspricht etwa $57{,}3^\circ$. Ein Winkelmaß, das ohne das Gradsymbol geschrieben wurde, wird als in Radianten verstanden.

::grafico{curve="2*cos(t),2*sin(t),0,6.29;2*cos(t),2*sin(t),0,1" vettori="0,0,2,0;0,0,1.081,1.683" etichette="0.9,-0.35,r;1.85,1.25,s = r;0.35,0.15,1 rad" xmin=-3 xmax=3 ymin=-3 ymax=3 uguale=1 legenda=0 titolo="Ein Winkel von $1$ Radiant schneidet auf einem Kreis vom Radius $r$ einen Bogen der Länge $s = r$ aus"}

:::

:::teorema{#conversione-gradi-radianti titolo="Umwandlung zwischen Grad und Radiant"}
$\alpha^\circ$ sei das Maß eines Winkels in Grad und $\alpha$ sein Maß in Radianten. Die beiden Maße sind proportional, und ein gerader Winkel misst $180^\circ$ oder $\pi$ Radiante, so dass der Anteil $\alpha^\circ : 180 = \alpha : \pi$ hält. Dies gibt die Formeln
$$
\alpha = \frac{\pi}{180}\,\alpha^\circ ,
\qquad
\alpha^\circ = \frac{180}{\pi}\,\alpha .
$$
$45^\circ$ entspricht beispielsweise $\dfrac{\pi}{180} \cdot 45 = \dfrac{\pi}{4}$, $\dfrac{5\pi}{6}$ Radianten $\dfrac{180}{\pi} \cdot \dfrac{5\pi}{6} = 150^\circ$. Die Variable in den hier untersuchten trigonometrischen Funktionen ist eine reelle Zahl, so dass von diesem Punkt an Winkel in Radianten gemessen werden.
:::

:::esempio{titolo="Am häufigsten verwendete Winkel in Grad und Radiant"}
Die Umrechnungsformel gibt die folgende Tabelle an.

| Grad | $30^\circ$ | $45^\circ$ | $60^\circ$ | $90^\circ$ | $120^\circ$ | $135^\circ$ | $150^\circ$ | $180^\circ$ | $270^\circ$ | $360^\circ$ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Bogenmaß | $\dfrac{\pi}{6}$ | $\dfrac{\pi}{4}$ | $\dfrac{\pi}{3}$ | $\dfrac{\pi}{2}$ | $\dfrac{2\pi}{3}$ | $\dfrac{3\pi}{4}$ | $\dfrac{5\pi}{6}$ | $\pi$ | $\dfrac{3\pi}{2}$ | $2\pi$ |

Jeder Wert kann aus den ersten drei erhalten werden. Zum Beispiel, $120^\circ = 4 \cdot 30^\circ$, also $120^\circ$ entspricht $4 \cdot \dfrac{\pi}{6} = \dfrac{2\pi}{3}$.
:::

:::teorema{#arco-settore titolo="Bogenlänge und Kreisverkehrsbereich"}
$\alpha$ sei das radiale Maß eines Zentralwinkels in einem Radiuskreis $r$ mit $0 < \alpha \leq 2\pi$. Die Länge des abgefangenen Bogens und die Fläche des entsprechenden Sektors sind
$$
s = r\,\alpha ,
\qquad
A = \frac{1}{2}\,r^2 \alpha .
$$
Die erste Formel ergibt sich aus der Definition von Strahlungsradian, multipliziert mit $r$ die beiden Mitglieder $\alpha = \dfrac{s}{r}$. Für die zweite ist der Bereich des Sektors proportional zum Winkel, und der Winkel um $2\pi$ entspricht dem ganzen Kreis von Fläche $\pi r^2$; dann $A = \pi r^2 \cdot \dfrac{\alpha}{2\pi} = \dfrac{1}{2}\,r^2 \alpha$.

Zum Beispiel, in einem Kreis von Radius $6\ \text{cm}$ der Winkel $\dfrac{\pi}{3}$ einen Bogen der Länge $6 \cdot \dfrac{\pi}{3} = 2\pi\ \text{cm}$ abschneidet und der Sektor hat Fläche $\dfrac{1}{2} \cdot 36 \cdot \dfrac{\pi}{3} = 6\pi\ \text{cm}^2$.
:::

## Einheitskreis, Sinus und Kosinus

:::definizione{#circonferenza-goniometrica titolo="Einheitskreis"}
In der kartesischen Ebene ist der **Einheitskreis** der Kreis mit dem Ursprung $O$ mit Radius $1$ und Gleichung $x^2 + y^2 = 1$. Nehmen Sie die positive $x$-Achse als die erste Seite jedes Winkels, so dass der Ausgangspunkt $A(1, 0)$ ist.

Mit jeder reellen Zahl $\alpha$ wird der Punkt $P$ kombiniert, in dem die Endeseite des orientierten Messwinkels $\alpha$ den Umfang trifft. Da der Radius $1$ beträgt, entspricht das radiale Maß des Winkels der Länge des Bogens $AP$. Der Winkel $\dfrac{\pi}{2}$ entspricht beispielsweise dem Punkt $B(0, 1)$, der Winkel $\pi$ bis zum Punkt $(-1, 0)$ und der Winkel $-\dfrac{\pi}{2}$ bis zum Punkt $(0, -1)$.
:::

:::definizione{#seno-coseno titolo="Sinus und Kosinus"}
$\alpha$ eine reelle Zahl und $P$ der Punkt auf dem Einheitskreis entsprechend dem Winkel $\alpha$ sein. Der **Kosinus**von $\alpha$ ist die horizontale Koordinate von $P$ und der**Sinus** von $\alpha$ die vertikale Koordinate von $P$:
$$
P = (\cos\alpha, \sin\alpha) .
$$
Mit anderen Worten, der Kosinus misst die horizontale Verschiebung des Punktes $P$ von $O$ und der Sinus misst seine vertikale Verschiebung. Der Punkt $P$ liegt auf dem Radiuskreis $1$, also liegen seine Koordinaten zwischen $-1$ und $1$:
$$
-1 \leq \sin\alpha \leq 1 ,
\qquad
-1 \leq \cos\alpha \leq 1 .
$$
Die Punkte, die bereits berücksichtigt wurden, geben die Werte $\cos 0 = 1$, $\sin 0 = 0$, $\cos\dfrac{\pi}{2} = 0$, $\sin\dfrac{\pi}{2} = 1$, $\cos\pi = -1$ und $\sin\pi = 0$ an. Die Funktionen $\alpha \mapsto \sin\alpha$ und $\alpha \mapsto \cos\alpha$ werden **trigonometrische Funktionen** genannt und für jede reelle Zahl definiert.

::grafico{curve="cos(t),sin(t),0,6.29;0.3*cos(t),0.3*sin(t),0,0.927" vettori="0,0,0.6,0.8" segmenti="0.6,0,0.6,0.8;0,0.8,0.6,0.8" punti="0.6,0.8,pieno,P;1,0,pieno,A" etichette="0.32,-0.15,cos α;-0.55,0.85,sin α;0.33,0.22,α" xmin=-1.5 xmax=1.5 ymin=-1.5 ymax=1.5 uguale=1 legenda=0 titolo="Der Punkt $P$ zum Winkel $\alpha$ hat die Abszisse $\cos\alpha$ und die Ordinate $\sin\alpha$. Hier gilt $\cos\alpha = \dfrac{3}{5}$ und $\sin\alpha = \dfrac{4}{5}$"}

:::

:::osservazione{#segni-quadranti titolo="Sinus- und Kosinuszeichen in den vier Quadranten"}
Die Zeichen von Sinus und Kosinus sind die Vorzeichen der Koordinaten von $P$, so dass sie vom Quadranten, in dem $P$ liegt, abhängen.

| Quadrant | Winkel | $\sin\alpha$ | $\cos\alpha$ |
| --- | --- | --- | --- |
| Erste | $0 < \alpha < \dfrac{\pi}{2}$ | $+$ | $+$ |
| Zweitens | $\dfrac{\pi}{2} < \alpha < \pi$ | $+$ | $-$ |
| Dritter | $\pi < \alpha < \dfrac{3\pi}{2}$ | $-$ | $-$ |
| vierte | $\dfrac{3\pi}{2} < \alpha < 2\pi$ | $-$ | $+$ |

Zum Beispiel liegt $\alpha = \dfrac{4\pi}{3}$ zwischen $\pi$ und $\dfrac{3\pi}{2}$, weil $\dfrac{4\pi}{3} \approx 4{,}19$; dann $P$ liegt im dritten Quadranten und $\sin\dfrac{4\pi}{3}$ und $\cos\dfrac{4\pi}{3}$ sind beide negativ.
:::

:::teorema{#periodicita-seno-coseno titolo="Winkel, die sich von einem Vielfachen von 2π unterscheiden"}
Für jede reelle Zahl $\alpha$ und jede ganze Zahl $k$ halten sich folgende Identitäten:
$$
\sin(\alpha + 2k\pi) = \sin\alpha ,
\qquad
\cos(\alpha + 2k\pi) = \cos\alpha .
$$
Tatsächlich unterscheiden sich die Winkel $\alpha$ und $\alpha + 2k\pi$ um $k$ volle Umdrehungen, so dass sie die gleiche Klemmseite haben und den gleichen Punkt $P$ auf dem Kreis bestimmen. Diese Identitäten reduzieren jeden Winkel auf einen Winkel zwischen $0$ und $2\pi$. Zum Beispiel, $\dfrac{13\pi}{2} = \dfrac{\pi}{2} + 3 \cdot 2\pi$, so $\sin\dfrac{13\pi}{2} = \sin\dfrac{\pi}{2} = 1$.
:::

## Tangens und Kotangens

:::definizione{#tangente titolo="Tangens"}
$\alpha$ sei eine reelle Zahl mit $\cos\alpha \neq 0$. Der **Tangent** von $\alpha$ ist das Verhältnis von Sinus zu Kosin:
$$
\tan\alpha = \frac{\sin\alpha}{\cos\alpha} .
$$
Der Kosinus ist Null, wenn $P$ an der Spitze $(0, 1)$ oder $(0, -1)$ liegt, d. h. $\alpha = \dfrac{\pi}{2} + k\pi$ an der Spitze $k \in \mathbb{Z}$. Der Tangens ist daher definiert für
$$
\alpha \neq \frac{\pi}{2} + k\pi , \qquad k \in \mathbb{Z} .
$$
Tangente ist positiv, wenn Sinus und Kosinus das gleiche Vorzeichen haben, das heißt im ersten und dritten Quadranten, und es ist negativ im zweiten und vierten. Zum Beispiel, wenn $P = \left( \dfrac{3}{5}, \dfrac{4}{5} \right)$, dann $\tan\alpha = \dfrac{4}{5} \cdot \dfrac{5}{3} = \dfrac{4}{3}$.
:::

::::teorema{#significato-tangente titolo="Geometrische Bedeutung der Tangenten"}
$\alpha$ sei ein Winkel mit $\cos\alpha \neq 0$ und $T$ sei der Punkt, an dem die Gerade $OP$ die Gerade $x = 1$ trifft, die bei $A(1, 0)$ zum Einheitskreis tangent ist. Dann gilt
$$
T = (1, \tan\alpha) ,
$$
$\tan\alpha$ ist also die vertikale Koordinate des Punkts $T$. $\tan\alpha$ ist außerdem die Steigung der Geraden $OP$, deren Gleichung $y = x\tan\alpha$ ist.

Diese Interpretation erklärt den Namen der Funktion und gibt das Zeichen und die Größe der Tangente direkt. Zum Beispiel für eine Ecke in der Nähe von $\dfrac{\pi}{2}$ die Gerade $OP$ ist fast vertikal und trifft die Gerade $x = 1$ Das ist sehr hoch, also nimmt Tangente sehr große Werte an.

::grafico{curve="cos(t),sin(t),0,6.29" linee="1,-2 1,2;0,0 1,1.5" segmenti="0.555,0,0.555,0.832" punti="0.555,0.832,pieno,P;1,1.5,pieno,T;1,0,pieno,A" etichette="1.1,0.7,tan α;0.3,-0.2,cos α" xmin=-1.5 xmax=2 ymin=-1.5 ymax=2 uguale=1 legenda=0 titolo="Die Gerade $OP$ trifft die Tangente $x = 1$ im Punkt $T$ mit der Ordinate $\tan\alpha$. Hier gilt $\tan\alpha = \dfrac{3}{2}$"}

:::dimostrazione
Die Idee ist, dass die Gerade $OP$ durch den Ursprung geht, so dass ihre Steigung bestimmt seine Gleichung. Die Strecke führt durch $O(0, 0)$ und $P(\cos\alpha, \sin\alpha)$, mit $\cos\alpha \neq 0$, so dass seine Steigung ist
$$
m = \frac{\sin\alpha - 0}{\cos\alpha - 0} = \tan\alpha
$$
und Gleichung $y = x\tan\alpha$. Der Punkt $T$ liegt auf der Geraden $x = 1$, so dass er durch die Substitution von $x = 1$ in die Gleichung der Geraden $OP$ gefunden werden kann. Man erhält $y = \tan\alpha$, also $T = (1, \tan\alpha)$.
:::
::::

:::definizione{#cotangente titolo="Kotangens"}
$\alpha$ sei eine reelle Zahl mit $\sin\alpha \neq 0$. Der **kotangent** von $\alpha$ ist das Verhältnis
$$
\cot\alpha = \frac{\cos\alpha}{\sin\alpha} .
$$
Der Sinus ist bei $\alpha = k\pi$ gleich Null, so dass der Kotangens für $\alpha \neq k\pi$ mit $k \in \mathbb{Z}$ definiert ist. Wenn sowohl die Tangente als auch die Kotangens definiert werden, d.h. für $\alpha \neq k\,\dfrac{\pi}{2}$ ist jeder der Gegenwert des anderen:
$$
\cot\alpha = \frac{1}{\tan\alpha} .
$$
Der Kotangens hat das gleiche Vorzeichen wie der Tangente in jedem Quadranten und, wie der Tangente, hat die Periode $\pi$. Zum Beispiel, wenn $\tan\alpha = \dfrac{4}{3}$, dann $\cot\alpha = \dfrac{3}{4}$. Bei $\alpha = \dfrac{\pi}{2}$ ist der Tangens nicht definiert, während die Kotangens $\dfrac{\cos\frac{\pi}{2}}{\sin\frac{\pi}{2}} = \dfrac{0}{1} = 0$ entspricht.
:::

## Grundlegende Beziehungen

::::teorema{#relazione-fondamentale titolo="Erster wichtiger Bericht"}
Für jede reelle Zahl $\alpha$
$$
\sin^2\alpha + \cos^2\alpha = 1 .
$$
Die Notation $\sin^2\alpha$ bezeichnet das Quadrat des Sinus, $(\sin\alpha)^2$. Diese Identität gibt dem Kosinus, wenn der Sinus bekannt ist, und umgekehrt, bis zu einem Zeichen:
$$
\cos\alpha = \pm\sqrt{1 - \sin^2\alpha} ,
\qquad
\sin\alpha = \pm\sqrt{1 - \cos^2\alpha} .
$$
Das Zeichen wird nach dem Quadrant gewählt, in das die Ecke fällt. Wenn Sie zum Beispiel $\sin\alpha = \dfrac{5}{13}$ und $\alpha$ Es ist im zweiten Quadranten $\cos^2\alpha = 1 - \dfrac{25}{169} = \dfrac{144}{169}$; Kosinus ist negativ im zweiten Quadranten, also $\cos\alpha = -\dfrac{12}{13}$.

:::dimostrazione
Die Idee ist, das Pythagoreen-Theorem auf das Dreieck anzuwenden, dessen Hypotenuse der Radius $OP$ ist. $P = (\cos\alpha, \sin\alpha)$ sei der Punkt, der $\alpha$ und $H = (\cos\alpha, 0)$ seiner Projektion auf die $x$-Achse entspricht. Wenn $P$ nicht auf einer Achse liegt, ist das Dreieck $OHP$ bei $H$ rechtwinklig, seine Katheten haben Längen $|\cos\alpha|$ und $|\sin\alpha|$, und seine Hypotenuse $OP$ hat Länge $1$, weil es ein Radius des Einheitskreises ist. Bei dem Satz des Pythagoras
$$
|\cos\alpha|^2 + |\sin\alpha|^2 = 1 ,
$$
und da das Quadrat einer Zahl gleich dem Quadrat seines Betrags ist, ergibt dies $\cos^2\alpha + \sin^2\alpha = 1$.

Wenn $P$ auf einer Achse liegt, ist eine Koordinate $0$ und die andere $1$ oder $-1$, also ist die Summe der Quadrate immer noch $1$. Die Identität besagt, dass die Koordinaten von $P$ die Gleichung $x^2 + y^2 = 1$ des Einheitskreises erfüllen.
:::
::::

::::teorema{#seconda-relazione titolo="Zweite Grundbeziehung"}
Für jede reelle Zahl $\alpha$ mit $\cos\alpha \neq 0$, das heißt $\alpha \neq \dfrac{\pi}{2} + k\pi$,
$$
1 + \tan^2\alpha = \frac{1}{\cos^2\alpha} .
$$
Die Identität gibt dem Kosinus, wenn der Tangente bekannt ist, wieder bis zu einem Zeichen:
$$
\cos\alpha = \pm\frac{1}{\sqrt{1 + \tan^2\alpha}} .
$$
Wenn Sie zum Beispiel $\tan\alpha = 2$ und $\alpha$ Es ist im ersten Quadranten, dann $\cos^2\alpha = \dfrac{1}{1 + 4} = \dfrac{1}{5}$, also $\cos\alpha = \dfrac{1}{\sqrt{5}} = \dfrac{\sqrt{5}}{5}$; $\sin\alpha = \tan\alpha \cdot \cos\alpha = \dfrac{2\sqrt{5}}{5}$.

:::dimostrazione
Die Idee ist, die erste Pythagorean Identität durch $\cos^2\alpha$ zu teilen. Unter Annahme $\cos\alpha \neq 0$, so dass wir durch $\cos^2\alpha$ auf beiden Seiten von $\sin^2\alpha + \cos^2\alpha = 1$ teilen können:
$$
\frac{\sin^2\alpha}{\cos^2\alpha} + \frac{\cos^2\alpha}{\cos^2\alpha} = \frac{1}{\cos^2\alpha} .
$$
Das erste Glied ist das Quadrat von $\dfrac{\sin\alpha}{\cos\alpha} = \tan\alpha$ und der zweite gleich $1$, also $\tan^2\alpha + 1 = \dfrac{1}{\cos^2\alpha}$.
:::
::::

:::esempio{titolo="Alle Trigonometriefunktionen ab einer"}
Angenommen $\cos\alpha = -\dfrac{3}{5}$ und $\pi < \alpha < \dfrac{3\pi}{2}$. Bei der ersten Pythagoreen-Identität,
$$
\sin^2\alpha = 1 - \frac{9}{25} = \frac{16}{25} .
$$
Der Winkel ist im dritten Quadranten, wo Sinus negativ ist, also $\sin\alpha = -\dfrac{4}{5}$. Die Definitionen geben dann
$$
\tan\alpha = \frac{-\frac{4}{5}}{-\frac{3}{5}} = \frac{4}{3} ,
\qquad
\cot\alpha = \frac{3}{4} .
$$
Der Tangens ist positiv, wie für den dritten Quadranten erwartet. Zur Kontrolle, $1 + \tan^2\alpha = 1 + \dfrac{16}{9} = \dfrac{25}{9}$, das ist genau $\dfrac{1}{\cos^2\alpha}$.
:::

:::attenzione
Die Ausdrücke $\sin^2\alpha$ und $\sin\left( \alpha^2 \right)$ stellen verschiedene Zahlen dar. Das erste ist das Quadrat des Sinus, und das zweite ist das Sinus des Quadrats des Winkels. Für $\alpha = \dfrac{\pi}{2}$ ist es $\sin^2\dfrac{\pi}{2} = 1$, während $\sin\left( \dfrac{\pi^2}{4} \right) \approx \sin 2{,}47 \approx 0{,}62$.
:::

## Werte für besondere Winkel

::::teorema{#valori-pi-quarti titolo="Sinus und Kosinus von π/4"}
Valgono
$$
\sin\frac{\pi}{4} = \cos\frac{\pi}{4} = \frac{\sqrt{2}}{2} ,
\qquad
\tan\frac{\pi}{4} = 1 .
$$
Der Winkel $\dfrac{\pi}{4}$ entspricht $45^\circ$, und der entsprechende Punkt $P$ liegt auf dem Winkelhalbierende $y = x$ des ersten Quadranten. Diese Werte können verwendet werden, um Ausdrücke wie $\sin\dfrac{\pi}{4} \cdot \cos\dfrac{\pi}{4} = \dfrac{2}{4} = \dfrac{1}{2}$ zu bewerten.

::grafico{linee="0,0 2,0 2,2 0,2 0,0;0,0 2,2" segmenti="0,0,2,2" etichette="1,-0.3,1;2.15,1,1;0.7,1.2,√2;0.5,0.15,45°" assi=0 xmin=-0.5 xmax=2.8 ymin=-0.6 ymax=2.4 uguale=1 titolo="Die Diagonale eines Quadrats der Seitenlänge $1$ hat die Länge $\sqrt{2}$ und bildet mit der Seite einen Winkel von $\dfrac{\pi}{4}$"}

:::dimostrazione
Die Idee ist, Sinuswerte und Kosinus in einem Dreieck zu lesen, das gleichschön ist. Punkt $P = (\cos\dfrac{\pi}{4}, \sin\dfrac{\pi}{4})$ steht auf der Bisesteller $y = x$, weil der Winkel $\dfrac{\pi}{4}$ die Hälfte des rechten Winkels ist; also $\sin\dfrac{\pi}{4} = \cos\dfrac{\pi}{4}$. Mit $c$ dieses gemeinsamen Wert, der positiv ist, weil $P$ liegt in der ersten Quadranten, der erste grundlegende Bericht gibt
$$
c^2 + c^2 = 1
\quad \Longrightarrow \quad
c^2 = \frac{1}{2}
\quad \Longrightarrow \quad
c = \frac{1}{\sqrt{2}} = \frac{\sqrt{2}}{2} .
$$
Die Tangente ist das Verhältnis von zwei gleichen Zahlen, die von $0$ abweichen, also entspricht sie $1$. Das Quadrat der Seitenlänge $1$ in der Abbildung ergibt das gleiche Ergebnis, da seine Diagonale hat die Länge $\sqrt{2}$ durch den Pythagoreen Satz und das Verhältnis von Seite zu Diagonale ist $\dfrac{1}{\sqrt{2}}$.
:::
::::

::::teorema{#valori-pi-sesti-terzi titolo="Sinus und Knospen von π/6 und π/3"}
Valgono
$$
\sin\frac{\pi}{6} = \frac{1}{2} , \quad \cos\frac{\pi}{6} = \frac{\sqrt{3}}{2} ,
\qquad
\sin\frac{\pi}{3} = \frac{\sqrt{3}}{2} , \quad \cos\frac{\pi}{3} = \frac{1}{2} .
$$
Daraus folgen $\tan\dfrac{\pi}{6} = \dfrac{1}{\sqrt{3}} = \dfrac{\sqrt{3}}{3}$ und $\tan\dfrac{\pi}{3} = \sqrt{3}$. Die Winkel $\dfrac{\pi}{6}$ und $\dfrac{\pi}{3}$ entsprechen $30^\circ$ bzw. $60^\circ$. Der Sinus des einen Winkels ist gleich dem Kosinus des anderen, weil die Winkel komplementär sind.

::grafico{linee="0,0 2,0 1,1.732 0,0" segmenti="1,0,1,1.732" etichette="0.45,-0.3,1;1.45,-0.3,1;0.1,1,2;1.1,0.8,√3;0.35,0.12,60°;0.82,1.2,30°" assi=0 xmin=-0.5 xmax=2.5 ymin=-0.6 ymax=2.1 uguale=1 titolo="Die Höhe eines gleichseitigen Dreiecks der Seitenlänge $2$ beträgt $\sqrt{3}$ und zerlegt es in zwei rechtwinklige Dreiecke mit den Winkeln $\dfrac{\pi}{3}$ und $\dfrac{\pi}{6}$"}

:::dimostrazione
Die Idee ist, ein gleichseitiges Dreieck in der Mitte zu teilen. Es gilt als gleichseitiges Dreieck von Seite $2$; seine Winkel messen $\dfrac{\pi}{3}$. Die Höhe einer Seite ist auch mittel- und biektant, so dass das Dreieck in zwei gleiche rechtwinklige Dreiecke aufgeteilt ist. Jeder hat eine Hypotenuse $2$, einen Katheten $1$ (halbe Seite) und akute Ecken $\dfrac{\pi}{3}$ und $\dfrac{\pi}{6}$. Für der Satz von Pythagoras, der andere Kathet, dh die Höhe, maß
$$
h = \sqrt{2^2 - 1^2} = \sqrt{3} .
$$
In einem rechtwinkligen Dreieck mit Hypotenuse $1$ ist die Länge des Beins gegenüber einem akuten Winkel der Sinus des Winkels, und die Länge des angrenzenden Beins ist sein Kosinus, weil das Dreieck in der gleichen Position wie Dreieck $OHP$ auf dem Einheitskreis platziert werden kann. Das Dreieck, das wir gefunden haben, hat Hypotenuse $2$, also teilen Sie seine Seitenlängen durch $2$. Die Kathete gegenüber dem Winkel $\dfrac{\pi}{6}$ ist die Kathete der Länge $1$, also
$$
\sin\frac{\pi}{6} = \frac{1}{2} ,
\qquad
\cos\frac{\pi}{6} = \frac{\sqrt{3}}{2} .
$$
Für den Winkel $\dfrac{\pi}{3}$ wechseln die Katheten die Rollen, was $\sin\dfrac{\pi}{3} = \dfrac{\sqrt{3}}{2}$ und $\cos\dfrac{\pi}{3} = \dfrac{1}{2}$ ergibt.
:::
::::

:::teorema{#tabella-angoli-notevoli titolo="Tabelle der bemerkenswerten Winkel"}
Die beiden vorhergehenden Theoreme und die Punkte, an denen der Kreis den Achsen entspricht, geben die folgende Tabelle an:

| $\alpha$ | $0$ | $\dfrac{\pi}{6}$ | $\dfrac{\pi}{4}$ | $\dfrac{\pi}{3}$ | $\dfrac{\pi}{2}$ |
| --- | --- | --- | --- | --- | --- |
| $\sin\alpha$ | $0$ | $\dfrac{1}{2}$ | $\dfrac{\sqrt{2}}{2}$ | $\dfrac{\sqrt{3}}{2}$ | $1$ |
| $\cos\alpha$ | $1$ | $\dfrac{\sqrt{3}}{2}$ | $\dfrac{\sqrt{2}}{2}$ | $\dfrac{1}{2}$ | $0$ |
| $\tan\alpha$ | $0$ | $\dfrac{\sqrt{3}}{3}$ | $1$ | $\sqrt{3}$ | nicht definiert |

Im ersten Quadranten, wenn der Winkel steigt, steigt der Sinus von $0$ auf $1$ und der Kosinus sinkt von $1$ auf $0$, wie die Positionen der drei Punkte in der Abbildung zeigen. Die Tabelle gibt genaue Werte für Ausdrücke wie
$$
2\sin\frac{\pi}{6} + \tan^2\frac{\pi}{3} - 4\cos^2\frac{\pi}{4} = 2 \cdot \frac{1}{2} + 3 - 4 \cdot \frac{1}{2} = 2 .
$$

::grafico{curve="cos(t),sin(t),0,6.29" vettori="0,0,0.866,0.5;0,0,0.707,0.707;0,0,0.5,0.866" segmenti="0.866,0,0.866,0.5;0.707,0,0.707,0.707;0.5,0,0.5,0.866" punti="0.866,0.5,pieno;0.707,0.707,pieno;0.5,0.866,pieno" etichette="0.95,0.5,π/6;0.78,0.78,π/4;0.5,0.98,π/3" xmin=-1.5 xmax=1.5 ymin=-1.5 ymax=1.5 uguale=1 legenda=0 titolo="Punkte zu $\dfrac{\pi}{6}$, $\dfrac{\pi}{4}$ und $\dfrac{\pi}{3}$. Mit wachsendem Winkel nimmt die Ordinate zu und die Abszisse ab"}

:::

## Verwandte Winkel

:::teorema{#angoli-opposti titolo="Gegenüberliegende Winkel"}
Für jede reelle Zahl $\alpha$ gelten
$$
\sin(-\alpha) = -\sin\alpha ,
\qquad
\cos(-\alpha) = \cos\alpha ,
\qquad
\tan(-\alpha) = -\tan\alpha ,
$$
Die letzte für $\alpha \neq \dfrac{\pi}{2} + k\pi$. Der Winkel $-\alpha$ ist nämlich dieselbe Rotation wie $\alpha$ in entgegengesetzter Richtung, so dass sein Punkt $P''$ die Reflexion von $P$ über die $x$-Achse ist. Die Reflexion über die $x$-Achse bewahrt die horizontalen Koordinaten und kehrt das Vorzeichen der vertikalen Koordinaten um. Der Tangens wechselt das Vorzeichen, weil sein Zähler das Zeichen ändert und sein Nenner gleich bleibt. Zum Beispiel $\sin\left( -\dfrac{\pi}{6} \right) = -\dfrac{1}{2}$ und $\cos\left( -\dfrac{\pi}{6} \right) = \dfrac{\sqrt{3}}{2}$.
:::

:::teorema{#angoli-supplementari titolo="Supplementärwinkel"}
Zwei Winkel sind **zusätzlich**, wenn ihre Summe $\pi$ ist. Für jede reelle Zahl $\alpha$ gelten
$$
\sin(\pi - \alpha) = \sin\alpha ,
\qquad
\cos(\pi - \alpha) = -\cos\alpha ,
\qquad
\tan(\pi - \alpha) = -\tan\alpha ,
$$
Die letzte für $\alpha \neq \dfrac{\pi}{2} + k\pi$. Der im Uhrzeigersinn von $(-1, 0)$ bis $P'$ entsprechend $\pi - \alpha$ zurückgeführte Bogen hat Maß $\alpha$, ebenso der Bogen, der von $(1, 0)$ bis $P$ gegen den Uhrzeigersinn zurückverfolgt wird. Die beiden Bögen sind Reflexionen voneinander über die $y$-Achse, also $P'$ ist die Reflexion von $P$ über die $y$-Achse. Die Reflexion über die $y$-Achse kehrt das Vorzeichen der horizontalen Koordinaten um und bewahrt die vertikalen Koordinaten. Zum Beispiel
$$
\sin\frac{5\pi}{6} = \sin\left( \pi - \frac{\pi}{6} \right) = \frac{1}{2} ,
\qquad
\cos\frac{5\pi}{6} = -\cos\frac{\pi}{6} = -\frac{\sqrt{3}}{2} .
$$
:::

:::teorema{#angoli-differenza-pi titolo="Winkel, die sich von π unterscheiden"}
Für jede reelle Zahl $\alpha$ gelten
$$
\sin(\pi + \alpha) = -\sin\alpha ,
\qquad
\cos(\pi + \alpha) = -\cos\alpha ,
\qquad
\tan(\pi + \alpha) = \tan\alpha ,
$$
Die letzte für $\alpha \neq \dfrac{\pi}{2} + k\pi$. Eine zusätzliche Rotation von $\pi$ nimmt $P$ auf seinen diametral entgegengesetzten Punkt $P'''$, die Reflexion von $P$ über den Ursprung, so dass beide Koordinaten das Zeichen ändern. Das Verhältnis von zwei Zahlen, die beide Zeichen ändern, bleibt gleich, so dass sich die Tangente nicht ändert. Zum Beispiel $\cos\dfrac{4\pi}{3} = \cos\left( \pi + \dfrac{\pi}{3} \right) = -\dfrac{1}{2}$ und $\tan\dfrac{5\pi}{4} = \tan\dfrac{\pi}{4} = 1$.

::grafico{curve="cos(t),sin(t),0,6.29" vettori="0,0,0.866,0.5;0,0,-0.866,0.5;0,0,0.866,-0.5;0,0,-0.866,-0.5" punti="0.866,0.5,pieno,P;-0.866,0.5,pieno,P′;0.866,-0.5,pieno,P″;-0.866,-0.5,pieno,P‴" segmenti="-0.866,0.5,0.866,0.5;-0.866,-0.5,0.866,-0.5;0.866,-0.5,0.866,0.5;-0.866,-0.5,-0.866,0.5" xmin=-1.5 xmax=1.5 ymin=-1.5 ymax=1.5 uguale=1 legenda=0 titolo="Die Punkte zu $\alpha$, $\pi - \alpha$, $-\alpha$ und $\pi + \alpha$ liegen symmetrisch zu den Achsen und zum Ursprung. Hier gilt $\alpha = \dfrac{\pi}{6}$"}

:::

:::teorema{#angoli-complementari titolo="Komplementärwinkel"}
Zwei Winkel sind **komplementär**, wenn ihre Summe $\dfrac{\pi}{2}$ ist. Für jede reelle Zahl $\alpha$ gelten
$$
\sin\left( \frac{\pi}{2} - \alpha \right) = \cos\alpha ,
\qquad
\cos\left( \frac{\pi}{2} - \alpha \right) = \sin\alpha ,
$$
und, wo die Funktionen definiert sind, $\tan\left( \dfrac{\pi}{2} - \alpha \right) = \cot\alpha$. Der Punkt, der $\dfrac{\pi}{2} - \alpha$ entspricht, ist die Reflexion von $P$ über den Winkelhalbierende $y = x$, und diese Reflexion tauscht die beiden Koordinaten. Zum Beispiel, $\cos\dfrac{\pi}{3} = \sin\left( \dfrac{\pi}{2} - \dfrac{\pi}{3} \right) = \sin\dfrac{\pi}{6} = \dfrac{1}{2}$, was die Beziehung zwischen $\dfrac{\pi}{6}$ und $\dfrac{\pi}{3}$ in der Spezial-Winkel-Tabelle.

$-\alpha$ für $\alpha$ ersetzen und mit den negativen Winkelformeln auch geben
$$
\sin\left( \frac{\pi}{2} + \alpha \right) = \cos\alpha ,
\qquad
\cos\left( \frac{\pi}{2} + \alpha \right) = -\sin\alpha .
$$

::grafico{curve="cos(t),sin(t),0,6.29" vettori="0,0,0.866,0.5;0,0,0.5,0.866" punti="0.866,0.5,pieno,P;0.5,0.866,pieno,Q" segmenti="-1.3,-1.3,1.3,1.3;0.866,0.5,0.5,0.866" etichette="1,1.25,y = x" xmin=-1.5 xmax=1.5 ymin=-1.5 ymax=1.5 uguale=1 legenda=0 titolo="Der Punkt $Q$ zu $\dfrac{\pi}{2} - \alpha$ ist das Spiegelbild von $P$ an der Geraden $y = x$. Die Koordinaten werden also vertauscht"}

:::

:::esempio{titolo="Rückführung auf den ersten Quadranten"}
Verwandte Winkelidentitäten und Periodizität geben die genauen trigonometrischen Werte für jeden Winkel, der sich von einem speziellen Winkel durch ein Vielfaches von $\dfrac{\pi}{2}$ unterscheidet.

- $\sin\dfrac{7\pi}{6} = \sin\left( \pi + \dfrac{\pi}{6} \right) = -\sin\dfrac{\pi}{6} = -\dfrac{1}{2}$.
- $\cos\dfrac{5\pi}{3} = \cos\left( 2\pi - \dfrac{\pi}{3} \right) = \cos\left( -\dfrac{\pi}{3} \right) = \dfrac{1}{2}$, wobei Periodizität zuerst und dann die negative-Winkel-Identität.
- $\tan\dfrac{3\pi}{4} = \tan\left( \pi - \dfrac{\pi}{4} \right) = -\tan\dfrac{\pi}{4} = -1$.
- $\cos\dfrac{17\pi}{4} = \cos\left( \dfrac{\pi}{4} + 2 \cdot 2\pi \right) = \cos\dfrac{\pi}{4} = \dfrac{\sqrt{2}}{2}$.

In jedem Fall das Vorzeichen des Ergebnisses entspricht, die durch den Quadranten des ursprünglichen Winkels vorhergesagt. Zum Beispiel ist $\dfrac{7\pi}{6}$ im dritten Quadranten, wo Sinus negativ ist.
:::

## Graphen von Sinus, Kosinus und Tangens

:::definizione{#funzione-periodica titolo="Periodische Funktion"}
Eine Funktion $f$ mit Domäne $D$ wird **periodisch** genannt, wenn es eine $T > 0$-Nummer gibt, die für $x$ von $D$ $x + T$ auch $D$ und
$$
f(x + T) = f(x) .
$$
Die kleinste Zahl $T > 0$ mit dieser Eigenschaft wird **Zeit** der Funktion genannt. Das Diagramm einer periodischen Funktion besteht aus einem Abschnitt mit einer Breite von $T$, der sich nach rechts und nach links wiederholt. Um es zu zeichnen, muss man die Funktion in einem Bereich von $T$ Länge studieren. Zum Beispiel hat die Funktion $\sin x$ $2\pi$ Periode, wie folgt aus dem Theorem auf den Ecken, die sich von einem Vielfachen von $2\pi$ unterscheiden, und keine positive Zahl von weniger als $2\pi$ hat die gleiche Eigenschaft, weil der Wert $1$ in $\left[ 0, 2\pi \right)$ nur für $x = \dfrac{\pi}{2}$ angenommen wird.
:::

:::teorema{#grafico-seno titolo="Sinusfunktionsdiagramm"}
indiziert mit $x$ die Messung des Winkels in Radiants, die Funktion $y = \sin x$ hat folgende Eigenschaften:

- Die Domain ist $\mathbb{R}$ und die Range ist $[-1, 1]$.
- Die Funktion ist periodisch mit Periode $2\pi$.
- Die Funktion ist **ungerade**, d.h. $\sin(-x) = -\sin x$, also ist sein Graph symmetrisch über den Ursprung.
- Die Nullstellen sind $x = k\pi$; die maximale $1$ wird für $x = \dfrac{\pi}{2} + 2k\pi$ und die Mindest-$-1$ für $x = \dfrac{3\pi}{2} + 2k\pi$, mit $k \in \mathbb{Z}$.
- Die Funktion steigt auf $\left[ -\dfrac{\pi}{2}, \dfrac{\pi}{2} \right]$ und sinkt auf $\left[ \dfrac{\pi}{2}, \dfrac{3\pi}{2} \right]$.

Diese Eigenschaften können aus dem Einheitskreis gelesen werden, indem man der vertikalen Koordinaten von $P$ folgt, wenn der Winkel zunimmt. So bewegt sich beispielsweise $x$ von $0$ auf $\dfrac{\pi}{2}$, der Punkt $P$ von $(1, 0)$ auf $(0, 1)$ und seine vertikale Koordinate von $0$ auf $1$. Die Grafik wird als **Sinuswelle** bezeichnet.

::grafico{f="sin(x)" punti="1.571,1,pieno;4.712,-1,pieno;3.1416,0,pieno;6.283,0,pieno" etichette="3.2,0.35,π;6.3,0.35,2π" xmin=-7 xmax=7 ymin=-2 ymax=2 legenda="y = \sin x" titolo="Die Sinuskurve $y = \sin x$ hat Nullstellen bei $k\pi$, ein Maximum $1$ bei $\dfrac{\pi}{2}$ und ein Minimum $-1$ bei $\dfrac{3\pi}{2}$. Diese wiederholen sich mit der Periode $2\pi$"}

:::

:::teorema{#grafico-coseno titolo="Kosinusfunktionsdiagramm"}
Die Funktion $y = \cos x$ hat Domäne $\mathbb{R}$, Bild-Set $[-1, 1]$ und Periode $2\pi$. Es ist **pari**, also $\cos(-x) = \cos x$, also ist das Diagramm symmetrisch zur Achse $y$. Die Nullstellen sind $x = \dfrac{\pi}{2} + k\pi$; die maximale $1$ wird für $x = 2k\pi$ und die Mindest-$-1$ für $x = \pi + 2k\pi$, mit $k \in \mathbb{Z}$. Im Bereich von $[0, \pi]$ ist die Funktion abnimmt und im Bereich von $[\pi, 2\pi]$ steigt sie.

Für die Formel der zusätzlichen Ecken ist $\cos x = \sin\left( x + \dfrac{\pi}{2} \right)$ für jeden $x$. Der Kosinusgraph ist daher das kreuzförmige Sinusdiagramm von $\dfrac{\pi}{2}$ nach links, und deshalb wird es **cosinusoid** oder, ebenfalls, Sinuskurve genannt. So entspricht beispielsweise das Maximum des Sinus bei $\dfrac{\pi}{2}$ dem Maximum des Cosins bei $0$.

::grafico{f="cos(x);sin(x)" punti="0,1,pieno;1.571,1,pieno;3.1416,-1,pieno" etichette="3.1,-1.4,π" xmin=-7 xmax=7 ymin=-2 ymax=2 legenda="y = \cos x;y = \sin x" titolo="Der Graph von $y = \cos x$ entsteht aus dem von $y = \sin x$ durch Verschiebung um $\dfrac{\pi}{2}$ nach links"}

:::

:::teorema{#grafico-tangente titolo="Darstellung der Tangente-Funktion"}
Die Funktion $y = \tan x$ hat folgende Eigenschaften.

- Die Domain ist $\mathbb{R} \setminus \left\{ \dfrac{\pi}{2} + k\pi \mid k \in \mathbb{Z} \right\}$ und die Range ist $\mathbb{R}$.
- Die Funktion ist periodisch mit Periode $\pi$ durch die Identität für Winkel, die sich um $\pi$ unterscheiden.
- Die Funktion ist ungerade und ihre Nullen sind $x = k\pi$.
- Die Funktion steigt in jedem Intervall $\left( -\dfrac{\pi}{2} + k\pi, \dfrac{\pi}{2} + k\pi \right)$.
- Die Geraden $x = \dfrac{\pi}{2} + k\pi$ sind **vertikale Asymptoten**. Wenn $x$ von links nach links auf $\dfrac{\pi}{2}$ fährt, nimmt die Tangente immer größere positive Werte an, und wenn $x$ von rechts auf $\dfrac{\pi}{2}$ ankommt, nimmt sie immer größere negative Werte in Beträgen an.

Dieses Verhalten folgt aus der geometrischen Interpretation des Tangenten, weil für $\alpha$ weniger als $\dfrac{\pi}{2}$ und nahe $\dfrac{\pi}{2}$ der Punkt $T$ sehr hoch auf der Geraden $x = 1$ liegt. Zum Beispiel $\tan 1{,}5 \approx 14{,}1$ und $\tan 1{,}56 \approx 92{,}6$.

::grafico{f="tan(x)" asintoti="x=-4.712;x=-1.571;x=1.571;x=4.712" punti="0.785,1,pieno;-0.785,-1,pieno;3.1416,0,pieno" xmin=-6 xmax=6 ymin=-4 ymax=4 legenda="y = \tan x" titolo="Die Funktion $y = \tan x$ hat die Periode $\pi$ und senkrechte Asymptoten $x = \dfrac{\pi}{2} + k\pi$. Sie hat den Wert $1$ bei $\dfrac{\pi}{4}$"}

:::

## Sinuskurven y = A sin(ωx + φ) + b

:::definizione{#sinusoide titolo="Sinusfunktion"}
Viele periodische Phänomene können durch Funktionen beschrieben werden, deren Graphen die Form des Sinusgraphen haben, mit unterschiedlichen Höhen, Breiten und Positionen. Es wird **sinusoidale Funktion** genannt, eine Funktion
$$
y = A\sin(\omega x + \varphi) + b ,
$$
mit $A > 0$, $\omega > 0$, und reellen Parametern $\varphi$ und $b$. Die Parameter haben die folgenden Namen.

- $A$ ist die **Amplitude** und gibt den Abstand an, den das Diagramm über und unter der Geraden $y = b$ erhebt.
- $\omega$ ist die **eckige Häufigkeit** und gibt an, wie viele vollständige Schwingungen in einem Intervall von Länge $2\pi$ auftreten.
- $\varphi$ ist die **initiale Phase** und bestimmt, wo in der Schwingung die Funktion bei $x = 0$ beginnt.
- $b$ ist die vertikale Verschiebung, und die Gerade $y = b$ ist die Linie, über die der Graph oszilliert.

Die Funktion $y = 3\sin(2x)$ hat beispielsweise eine Amplitude $3$, Winkelfrequenz $2$, Phase $0$ und $b = 0$. Kosinus gibt die gleiche Form, weil $A\cos(\omega x + \varphi) + b = A\sin\left( \omega x + \varphi + \dfrac{\pi}{2} \right) + b$.
:::

::::teorema{#periodo-sinusoide titolo="Zeitraum, Bild und Verwerfung eines Sinuskurves"}
$y = A\sin(\omega x + \varphi) + b$ mit $A > 0$ und $\omega > 0$. Dann gilt

- die Periode $T = \dfrac{2\pi}{\omega}$ beträgt;
- der Bereich $[b - A, b + A]$ beträgt;
- Das Diagramm wird aus dem von $y = A\sin(\omega x) + b$ durch eine horizontale Verschiebung von $-\dfrac{\varphi}{\omega}$ nach rechts, wenn $\varphi < 0$ und nach links, wenn $\varphi > 0$. Die Zahl $-\dfrac{\varphi}{\omega}$ wird als **Phasenverschiebung** bezeichnet.

$y = 5\sin\left( \dfrac{x}{2} \right)$ hat beispielsweise Periode $\dfrac{2\pi}{\frac{1}{2}} = 4\pi$ und Bereich $[-5, 5]$. Die Funktion $y = \sin(3x) - 2$ hat die Periode $\dfrac{2\pi}{3}$ und Bereich $[-3, -1]$.

:::dimostrazione
Die Idee ist, dass das Argument $\omega x + \varphi$ um $2\pi$ erhöhen muss, damit der Sinus seine Werte wiederholt. Es stellt sich $f(x) = A\sin(\omega x + \varphi) + b$. Für jede $x$
$$
f\left( x + \frac{2\pi}{\omega} \right) = A\sin\left( \omega x + 2\pi + \varphi \right) + b = A\sin(\omega x + \varphi) + b = f(x) ,
$$
weil Sinus hat die Periode $2\pi$. Die Zahl $\dfrac{2\pi}{\omega}$ ist mit dieser Eigenschaft die kleinste, da das Argument $\omega x + \varphi$ durch ein Intervall von Länge $\omega \cdot T$ verläuft, da $x$ durch ein Intervall von Länge $T$ verläuft und Sinus seine Werte erst nach einem Intervall von Länge mindestens $2\pi$ wiederholt.

Der Wertebereich des Sinus nimmt alle Werte von $[-1, 1]$, so $A\sin(\omega x + \varphi)$ nimmt alle Werte von $[-A, A]$, weil $A > 0$, und Hinzufügen $b$ ergibt das Bereich $[b - A, b + A]$.

Schließlich $\omega x + \varphi = \omega\left( x + \dfrac{\varphi}{\omega} \right)$, also $f(x) = g\left( x + \dfrac{\varphi}{\omega} \right)$ mit $g(x) = A\sin(\omega x) + b$. Der Graph von $g\left( x - c \right)$ ist der Graph von $g$ horizontal um $c$ verschoben und hier $c = -\dfrac{\varphi}{\omega}$.
:::
::::

:::esempio{titolo="Studie eines Sinuskurves"}
Betrachten Sie die Funktion
$$
y = 2\sin\left( 2x - \frac{\pi}{3} \right) + 1 .
$$
Die Amplitude ist $A = 2$ und die Winkelfrequenz $\omega = 2$, also die Periode $T = \dfrac{2\pi}{2} = \pi$. Der Bereich ist $[1 - 2, 1 + 2] = [-1, 3]$. Die Phasenverschiebung ist $-\dfrac{\varphi}{\omega} = \dfrac{\pi}{6}$, also ist der Graph der von $y = 2\sin(2x) + 1$ verschobenen $\dfrac{\pi}{6}$ nach rechts.

Die Funktion erreicht ihr Maximum $3$, wenn das Argument des Sinus $\dfrac{\pi}{2} + 2k\pi$ entspricht:
$$
2x - \frac{\pi}{3} = \frac{\pi}{2} + 2k\pi
\quad \Longrightarrow \quad
2x = \frac{5\pi}{6} + 2k\pi
\quad \Longrightarrow \quad
x = \frac{5\pi}{12} + k\pi .
$$
Der Graph kreuzt die Zeile $y = 1$, wenn das Argument ein Vielfaches von $\pi$ ist, das heißt bei $x = \dfrac{\pi}{6} + k\,\dfrac{\pi}{2}$. Der erste dieser Punkte mit $x \geq 0$ ist $\left( \dfrac{\pi}{6}, 1 \right)$, und von dort steigt der Graph auf das Maximum in $x = \dfrac{5\pi}{12} \approx 1{,}31$.

::grafico{f="2*sin(2*x-pi/3)+1;2*sin(2*x)+1" segmenti="-4,1,4,1" punti="1.309,3,pieno;0.524,1,pieno" xmin=-4 xmax=4 ymin=-2 ymax=4 legenda="y = 2\sin\left(2x - \frac{\pi}{3}\right) + 1;y = 2\sin(2x) + 1" titolo="Die Sinuskurve $y = 2\sin\left( 2x - \dfrac{\pi}{3} \right) + 1$ hat die Periode $\pi$, schwingt zwischen $-1$ und $3$ um die Gerade $y = 1$ und ist um $\dfrac{\pi}{6}$ nach rechts verschoben"}

:::

:::attenzione
Die Funktionen $\sin(2x)$ und $2\sin x$ sind unterschiedlich. Der Koeffizient von $x$ ändert die Periode, während der Koeffizient des Sinus die Amplitude ändert. Für $x = \dfrac{\pi}{2}$ ist es $\sin(2x) = \sin\pi = 0$, während $2\sin\dfrac{\pi}{2} = 2$. Die erste Funktion hat die Periode $\pi$ und Bereich $[-1, 1]$, und die zweite hat die Periode $2\pi$ und Bereich $[-2, 2]$.

::grafico{f="sin(2*x);2*sin(x)" punti="1.571,0,pieno;1.571,2,pieno" xmin=-4 xmax=4 ymin=-3 ymax=3 legenda="y = \sin(2x);y = 2\sin x" titolo="Bei $x = \dfrac{\pi}{2}$ hat die Funktion $\sin(2x)$ den Wert $0$ und die Funktion $2\sin x$ den Wert $2$"}

:::

:::esempio{titolo="Von der Grafik zur Formel"}
Ein Sinuskurve des Typs $y = A\sin(\omega x) + b$ mit $A > 0$ und $\omega > 0$ ist maximal $4$, mindestens $-2$ und zwei aufeinanderfolgenden Maximums $\dfrac{2\pi}{3}$. Seine Mittellinie liegt auf halbem Weg zwischen seinem Maximum und Minimum, so
$$
b = \frac{4 + (-2)}{2} = 1 ,
\qquad
A = \frac{4 - (-2)}{2} = 3 .
$$
Der Abstand zwischen den aufeinander folgenden Gipfeln ist der Zeitraum, also $\dfrac{2\pi}{\omega} = \dfrac{2\pi}{3}$ und $\omega = 3$. Die Funktion ist $y = 3\sin(3x) + 1$.
:::

## Harmonische Schwingung

:::definizione{#moto-armonico titolo="Harmonische Schwingung"}
Ein Punkt, der sich entlang einer Geraden bewegt, wird in **Moto harmonisch** gesagt, wenn seine Position $x$ zur Zeit $t$ gegeben wird durch
$$
x(t) = A\cos(\omega t + \varphi) ,
$$
mit $A > 0$ und $\omega > 0$. Der Punkt oszilliert zwischen den Positionen $-A$ und $A$ um das Zentrum der Schwingung $x = 0$. Die Mengen, die den Antrag beschreiben, sind wie folgt.

- $A$ ist die Amplitude, gemessen in Metern.
- $\omega$ ist die Winkelfrequenz, gemessen in Radianten pro Sekunde.
- Die **Periode** $T = \dfrac{2\pi}{\omega}$ ist die Zeit für eine vollständige Schwingung, in Sekunden.
- Die **Häufigkeit** $f = \dfrac{1}{T} = \dfrac{\omega}{2\pi}$ ist die Anzahl der Schwingungen pro Sekunde, in Hertz ($\text{Hz}$).
- $\varphi$ ist die erste Phase und bestimmt die Position zum Zeitpunkt $t = 0$, das ist $x(0) = A\cos\varphi$.

Einfache harmonische Bewegung beschreibt zum Beispiel eine Masse, die ohne Reibung an einer Feder oszilliert, oder ein Pendel, das kleine Schwingungen durchläuft. Die Periode eines Frühlings wird in der Physik studiert.
:::

:::teorema{#moto-armonico-circolare titolo="Harmonisches Motorrad und gleichmäßige kreisförmige Bewegung"}
$Q$ sei ein Punkt, der sich auf einem Kreis mit Mitte $O$ und Radius $A$ bei konstanter Winkelgeschwindigkeit $\omega$ bewegt, beginnend mit der Position, die der Winkel $\varphi$ gibt. Dann wird die Projektion von $Q$ auf die $x$-Achse durch einfache harmonische Bewegung beschrieben durch $x(t) = A\cos(\omega t + \varphi)$.

In der Tat, zur Zeit $t$ hat der Radius $OQ$ den Winkel $\omega t$ beschrieben, dann bildet er mit der positiven Halbachse von $x$ den Winkel $\omega t + \varphi$. Die Koordinaten von $Q$ sind daher die des Punktes auf dem Einheitskreis, der $\omega t + \varphi$ mit dem Radius $A$ multipliziert wird, und seine horizontale Koordinaten sind $A\cos(\omega t + \varphi)$. Deshalb wird die Winkelfrequenz der einfachen harmonischen Bewegung in Radianten pro Sekunde gemessen, wie die Winkelgeschwindigkeit von $Q$.
:::

:::esempio{titolo="Eine Masse an einer Feder befestigt"}
Eine Masse schwingt an einer Feder mit einer Breite von $A = 10\ \text{cm}$ und $T = 2\ \text{s}$; zur Zeit $t = 0$ befindet sich die Masse in der Position $x = 10\ \text{cm}$. Die Winkelfrequenz ist
$$
\omega = \frac{2\pi}{T} = \frac{2\pi}{2} = \pi\ \text{rad/s} ,
$$
und die Häufigkeit beträgt $f = \dfrac{1}{2}\ \text{Hz} = 0{,}5\ \text{Hz}$. Da $x(0) = A\cos\varphi = A$ haben wir $\cos\varphi = 1$ und können $\varphi = 0$ wählen. Die Gleichung der Bewegung, mit $x$ in Zentimetern und $t$ in Sekunden, ist daher
$$
x(t) = 10\cos(\pi t) .
$$
Zur Zeit $t = 0{,}5\ \text{s}$ geht die Masse durch das Zentrum, weil $x(0{,}5) = 10\cos\dfrac{\pi}{2} = 0$, und zur Zeit $t = 1\ \text{s}$ ist am anderen Extrem, weil $x(1) = 10\cos\pi = -10$. $t = \dfrac{1}{3}\ \text{s}$ ist seine Position $x = 10\cos\dfrac{\pi}{3} = 5\ \text{cm}$.

::grafico{f="10*cos(pi*x)" punti="0,10,pieno;0.5,0,pieno;1,-10,pieno;2,10,pieno" nomi="t,x" xmin=0 xmax=4 ymin=-12 ymax=12 legenda="x(t) = 10\cos(\pi t)" titolo="Position $x(t) = 10\cos(\pi t)$ in Zentimetern einer Masse, die mit der Amplitude $10\ \text{cm}$ und der Periode $2\ \text{s}$ schwingt"}

:::

## Umkehrfunktionen der trigonometrischen Funktionen

:::definizione{#arcoseno titolo="Arkussinus"}
Die Sinusfunktion ist auf $\mathbb{R}$ nicht eins zu eins, da zum Beispiel $\sin\dfrac{\pi}{6} = \sin\dfrac{5\pi}{6} = \dfrac{1}{2}$. Um seine Inverse zu definieren, beschränken Sie die Sinusfunktion auf das Intervall $\left[ -\dfrac{\pi}{2}, \dfrac{\pi}{2} \right]$. In diesem Intervall Sinus steigt, daher eins-zu-eins, und nimmt jeden Wert in $[-1, 1]$.

Für jeden $x \in [-1, 1]$ ist der **arcsine** von $x$, der durch $\arcsin x$ bezeichnet wird, der einzigartige Winkel $y$, so dass
$$
\begin{cases}
\sin y = x \\[4pt]
-\dfrac{\pi}{2} \leq y \leq \dfrac{\pi}{2} .
\end{cases}
$$
Die Funktion $y = \arcsin x$ hat somit Domäne $[-1, 1]$ und Bild $\left[ -\dfrac{\pi}{2}, \dfrac{\pi}{2} \right]$ zusammen, ist immer größer und ungerade. Zum Beispiel $\arcsin\dfrac{1}{2} = \dfrac{\pi}{6}$, weil $\sin\dfrac{\pi}{6} = \dfrac{1}{2}$ und $\dfrac{\pi}{6}$ zum Bereich gehören; $\dfrac{5\pi}{6}$ ist nicht der Bogen von $\dfrac{1}{2}$, weil es außerhalb des Bereichs ist. Genauso wie $\arcsin(-1) = -\dfrac{\pi}{2}$.

Der Graph von arcsine ist die Reflexion über die Gerade $y = x$ des Graphen von sinus beschränkt auf $\left[ -\dfrac{\pi}{2}, \dfrac{\pi}{2} \right]$, wie für jede inverse Funktion.

::grafico{f="asin(x)" curve="t,sin(t),-1.5708,1.5708" segmenti="-2,-2,2,2" punti="1,1.571,pieno;-1,-1.571,pieno;0.5,0.524,pieno" xmin=-2 xmax=2 ymin=-2 ymax=2 uguale=1 legenda="y = \arcsin x;y = \sin x \text{ in } \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]" titolo="Der Graph von $y = \arcsin x$ ist die Spiegelung an der Geraden $y = x$ des auf $\left[ -\dfrac{\pi}{2}, \dfrac{\pi}{2} \right]$ eingeschränkten Sinusgraphen"}

:::

:::definizione{#arcocoseno titolo="Arkuskosinus"}
Kosinus nimmt im Intervall $[0, \pi]$ ab und nimmt dort jeden Wert in $[-1, 1]$ ein. Für jeden $x \in [-1, 1]$ ist der **arcosine** von $x$, der durch $\arccos x$ bezeichnet wird, der einzigartige Winkel $y$, so dass
$$
\begin{cases}
\cos y = x \\[4pt]
0 \leq y \leq \pi .
\end{cases}
$$
Die Funktion $y = \arccos x$ hat Domäne $[-1, 1]$ und Bereich $[0, \pi]$ und nimmt ab. Zum Beispiel $\arccos 0 = \dfrac{\pi}{2}$ und $\arccos\left( -\dfrac{1}{2} \right) = \dfrac{2\pi}{3}$, weil $\cos\dfrac{2\pi}{3} = -\dfrac{1}{2}$ und $\dfrac{2\pi}{3}$ zu $[0, \pi]$ gehören. Arkuskosinus ist nicht seltsam. Die zusätzliche Winkelidentität gibt $\arccos(-x) = \pi - \arccos x$ und $\arccos\left( -\dfrac{1}{2} \right) = \pi - \dfrac{\pi}{3}$.

::grafico{f="acos(x)" punti="-1,3.1416,pieno;0,1.571,pieno;1,0,pieno;-0.5,2.094,pieno" xmin=-2 xmax=2 ymin=-1 ymax=4 uguale=1 legenda="y = \arccos x" titolo="Die Funktion $y = \arccos x$ fällt. Sie hat den Wert $\pi$ bei $-1$, $\dfrac{\pi}{2}$ bei $0$ und $0$ bei $1$"}

:::

:::definizione{#arcotangente titolo="Arkustangens"}
Tangens nimmt auf dem Intervall $\left( -\dfrac{\pi}{2}, \dfrac{\pi}{2} \right)$ zu und nimmt dort jeden realen Wert ein. Für jeden $x \in \mathbb{R}$, der **arctangent** von $x$, mit $\arctan x$ bezeichnet, ist der einzigartige Winkel $y$ so, dass
$$
\begin{cases}
\tan y = x \\[4pt]
-\dfrac{\pi}{2} < y < \dfrac{\pi}{2} .
\end{cases}
$$
Die Funktion $y = \arctan x$ hat Domäne $\mathbb{R}$ und $\left( -\dfrac{\pi}{2}, \dfrac{\pi}{2} \right)$ Bild zusammen, ist immer größer und ungerade. Die Geraden $y = \dfrac{\pi}{2}$ und $y = -\dfrac{\pi}{2}$ sind **Horizontale Asymptome**, weil $x$ positiv und sehr groß ist der Arkustangens nahe bei $\dfrac{\pi}{2}$ und $x$ negativ und sehr groß in Betrag ist nahe bei $-\dfrac{\pi}{2}$. Zum Beispiel $\arctan 1 = \dfrac{\pi}{4}$ und $\arctan\left( -\sqrt{3} \right) = -\dfrac{\pi}{3}$.

::grafico{f="atan(x)" asintoti="y=1.571;y=-1.571" punti="1,0.785,pieno;-1,-0.785,pieno" xmin=-6 xmax=6 ymin=-2 ymax=2 legenda="y = \arctan x" titolo="Die Funktion $y = \arctan x$ steigt auf $\mathbb{R}$ und hat die waagerechten Asymptoten $y = \dfrac{\pi}{2}$ und $y = -\dfrac{\pi}{2}$"}

:::

:::teorema{#composizione-inverse titolo="Zusammensetzung mit Umkehrfunktionen"}
Gleichgestellte
$$
\sin(\arcsin x) = x \quad \text{für } x \in [-1, 1] ,
\qquad
\arcsin(\sin x) = x \quad \text{für } x \in \left[ -\frac{\pi}{2}, \frac{\pi}{2} \right] ,
$$
mit analogen Identitäten für Kosinus, wo $x \in [0, \pi]$ in der zweiten, und für Tangenten, wo $x \in \left( -\dfrac{\pi}{2}, \dfrac{\pi}{2} \right)$. Die erste Identität folgt aus der Definition, weil $\arcsin x$ ein Winkel ist, dessen Sinus $x$ ist. Die zweite erfordert $x$ gehören zu dem Intervall, in dem Sinus invertiert wurde.

Mit dem ersten grundlegenden Bericht werden auch die anderen Trigonometriefunktionen eines Bogens berechnet. Zum Beispiel, Platz $y = \arcsin\dfrac{3}{5}$, es ist $\sin y = \dfrac{3}{5}$ und $y \in \left[ -\dfrac{\pi}{2}, \dfrac{\pi}{2} \right]$, wo Kosinus ist nicht negativ; dann $\cos\left( \arcsin\dfrac{3}{5} \right) = \sqrt{1 - \dfrac{9}{25}} = \dfrac{4}{5}$.
:::

:::attenzione
Für einen Winkel außerhalb des Intervalls $\left[ -\dfrac{\pi}{2}, \dfrac{\pi}{2} \right]$ unterscheidet sich der Bogensinus seines Sinus vom ursprünglichen Winkel. Für $x = \dfrac{5\pi}{6}$ ist es $\sin\dfrac{5\pi}{6} = \dfrac{1}{2}$, also
$$
\arcsin\left( \sin\frac{5\pi}{6} \right) = \arcsin\frac{1}{2} = \frac{\pi}{6} \neq \frac{5\pi}{6} .
$$
Ähnlich hat die Gleichung $\sin x = \dfrac{1}{2}$ unendlich viele Lösungen, und $\arcsin\dfrac{1}{2}$ gibt nur eine von ihnen. Alle Lösungen finden sich im Kapitel über trigonometrische Gleichungen.
:::
