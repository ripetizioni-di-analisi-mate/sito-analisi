---
titolo: "Trigonometrische Gleichungen und Ungleichungen"
sommario: "Sinus, Kosinus und Tangens am Einheitskreis, die Identitäten, die sie miteinander verbinden, und Lösungsverfahren für die verschiedenen Arten trigonometrischer Gleichungen und Ungleichungen."
---

## Der Einheitskreis

:::definizione{#circonferenza-goniometrica titolo="Einheitskreis, Sinus und Kosinus"}
In der kartesischen Ebene wird jeder Punkt durch zwei Koordinaten bestimmt: die **ascissa**, die auf der horizontalen Achse steht, und die **ordiniert**, die auf der vertikalen Achse steht; der Ursprung ist der Punkt der Koordinaten $(0, 0)$. Die **Goniometrische Umgebung** ist der Kreis der Mitte der Herkunft und Radius $1$. Ein Winkel $x$, gemessen in Radianten von der positiven Halbachse der Abszisse gegen den Uhrzeigersinn, zeigt auf dieser Seite einen Punkt $P$ an und stellt sich auf
$$
\cos x = \text{x-Koordinate von } P, \qquad \sin x = \text{y-Koordinate von } P .
$$
Da $P$ zum Radius von $1$ gehört, sind $-1 \leq \sin x \leq 1$ und $-1 \leq \cos x \leq 1$ wert. Wenn man $2\pi$ an die Ecke anfügt, ändert sich der Punkt $P$ nicht, also sind Sinus und Kosinus **periodici** von Periode $2\pi$:
$$
\sin(x + 2\pi) = \sin x, \qquad \cos(x + 2\pi) = \cos x .
$$
Für diese Periodizität hat eine Goniometriegleichung, die eine Lösung hat, **infinite**, und die Lösungen werden als Familien bezeichnet, die von einer Ganzen abhängig sind.

::grafico{curve="cos(t),sin(t),0,6.29;0.25*cos(t),0.25*sin(t),0,1.047" uguale=1 xmin=-1.4 xmax=1.4 ymin=-1.3 ymax=1.3 segmenti="0,0,0.5,0.866" vettori="0,0,0.5,0;0.5,0,0.5,0.866,sin x" punti="0.5,0.866,pieno,P" etichette="0.28,0.2,x;0.1,-0.17,cos x" titolo="Am Einheitskreis bestimmt der Winkel $x$ den Punkt $P$ mit der Abszisse $\cos x$ und der Ordinate $\sin x$"}
:::

:::osservazione
Die Messung in einem Winkelradianten ist die Länge des Bogens, den der Winkel auf dem Einheitskreis erkennt. Die Vollumdrehung misst $2\pi$, dann im Winkel von $180°$ entspricht $\pi$. Wenn $\alpha$ die Gradmessung und $x$ die in Strahlungs mitteln ist, so ist das Verhältnis $\alpha : 180 = x : \pi$, d.h
$$
x = \frac{\pi}{180}\,\alpha .
$$
Zum Beispiel der Winkel von $150°$ misst $\dfrac{150}{180}\,\pi = \dfrac{5\pi}{6}$, und der Winkel von $45°$ misst $\dfrac{\pi}{4}$. Die Lösungen der Goniometriegleichungen sind in Strahlungskörpern wie dem Zeitraum $2\pi$, der in den Lösungenfamilien erscheint, zu finden.
:::

:::definizione{#tangente titolo="Tangens"}
$$
\tan x = \frac{\sin x}{\cos x}, \qquad \text{für } \cos x \neq 0, \ \text{also } x \neq \frac{\pi}{2} + n\pi, \ n \in \mathbb{Z} .
$$
Tangente ist **periodisch**der Periode $\pi$: Hinzufügen von $\pi$ in der Ecke, Sinus und Kosinus ändern sich beide Zeichen, so dass ihr Verhältnis**nicht ändert**. Auf dem Einheitskreis $\tan x$ ist die Reihenfolge des Punktes, an dem die Linie für den Ursprung und für $P$ die gerade Tangente für den Kreis in Punkt $(1, 0)$ schneidet.

::grafico{curve="cos(t),sin(t),0,6.29" uguale=1 xmin=-1.4 xmax=1.6 ymin=-1.3 ymax=1.4 segmenti="1,-1.3,1,1.4;0,0,1,1" vettori="1,0,1,1,tan x" punti="0.7071,0.7071,pieno,P;1,1,pieno,T" titolo="$\tan x$ ist die Ordinate des Punktes $T$, in dem die Gerade $OP$ die Kreistangente im Punkt $(1, 0)$ schneidet. Hier gilt $x = \dfrac{\pi}{4}$ und $\tan x = 1$"}
:::

:::osservazione
Das Vorzeichen der Sinus und Kosinus ist das Vorzeichen der Koordinaten von $P$, also hängt es vom Quadrant ab, in das $P$ fällt; Tangente ist positiv, wenn Sinus und Kosinus das gleiche Vorzeichen haben.

- Erster Quadrant, $0 < x < \dfrac{\pi}{2}$: $\sin x > 0$, $\cos x > 0$, $\tan x > 0$.
- Zweiter Quadrant, $\dfrac{\pi}{2} < x < \pi$: $\sin x > 0$, $\cos x < 0$, $\tan x < 0$.
- Dritter Quadrant, $\pi < x < \dfrac{3\pi}{2}$: $\sin x < 0$, $\cos x < 0$, $\tan x > 0$.
- Vierter Quadrant, $\dfrac{3\pi}{2} < x < 2\pi$: $\sin x < 0$, $\cos x > 0$, $\tan x < 0$.

Zum Beispiel $\dfrac{4\pi}{3} = \pi + \dfrac{\pi}{3}$ steht im dritten Quadranten, also $\sin\dfrac{4\pi}{3} = -\dfrac{\sqrt{3}}{2}$ und $\cos\dfrac{4\pi}{3} = -\dfrac{1}{2}$, während $\tan\dfrac{4\pi}{3} = \sqrt{3}$ positiv ist. Das Zeichen in den Quadranten dient dazu, das richtige Zeichen zu wählen, wenn ein Wert mit der grundlegenden Identität gewonnen wird.
:::

:::definizione{#valori-notevoli titolo="Besondere Werte"}
| $x$ | $0$ | $\dfrac{\pi}{6}$ | $\dfrac{\pi}{4}$ | $\dfrac{\pi}{3}$ | $\dfrac{\pi}{2}$ | $\pi$ | $\dfrac{3\pi}{2}$ |
|---|---|---|---|---|---|---|---|
| $\sin x$ | $0$ | $\dfrac{1}{2}$ | $\dfrac{\sqrt{2}}{2}$ | $\dfrac{\sqrt{3}}{2}$ | $1$ | $0$ | $-1$ |
| $\cos x$ | $1$ | $\dfrac{\sqrt{3}}{2}$ | $\dfrac{\sqrt{2}}{2}$ | $\dfrac{1}{2}$ | $0$ | $-1$ | $0$ |
| $\tan x$ | $0$ | $\dfrac{\sqrt{3}}{3}$ | $1$ | $\sqrt{3}$ | nicht definiert | $0$ | nicht definiert |

Diese Werte, zusammen mit den Symmetrien der verbundenen Winkel, decken *alle* die bemerkenswerten Winkel des Kreises. Die Lösungen der Goniometriegleichungen der Übungen sind fast immer mit Winkeln dieser Tabelle ausgedrückt.
:::

## Trigonometrische Identitäten

::::teorema{#identita-fondamentale titolo="Grundidentität"}
Für jeden $x \in \mathbb{R}$ gilt
$$
\sin^2 x + \cos^2 x = 1 .
$$
Es ist der **Satz des Pythagoras** auf das Katheterdreieck aufgebracht $|\cos x|$ und $|\sin x|$ und den Radius hypotenus $1$. Es dient dazu, von einer Funktion zur anderen zu wechseln: bekannt $\sin x$, der Wert von $\cos x$ wird bestimmt **weniger als das Zeichen**, und das Zeichen wird von der Quadrant, in dem der Winkel steht. In den Gleichungen können Sie $\sin^2 x = 1 - \cos^2 x$ schreiben, und mit dieser Substitution wird eine Gleichung, die beide Funktionen enthält, auf *ein* reduziert.

:::dimostrazione
Die Idee ist, dass Punkt $P$ $1$ vom Ursprung entfernt ist. Punkt $P = (\cos x, \sin x)$ liegt auf dem Kreis von Zentrum $O = (0, 0)$ und Radius $1$, also $\overline{OP} = 1$. Für die Formel des Abstands zwischen zwei Punkten, die sich im Kapitel der analytischen Geometrie befindet,
$$
\overline{OP} = \sqrt{(\cos x - 0)^2 + (\sin x - 0)^2} = \sqrt{\cos^2 x + \sin^2 x} .
$$
Daher gilt $\sqrt{\cos^2 x + \sin^2 x} = 1$. Beide Seiten sind nicht negativ, so dass sie auf das Quadrat zu erhöhen, erhalten Sie die gleiche Gleichheit $\cos^2 x + \sin^2 x = 1$.
:::
::::

:::esempio
Wenn $\sin x = \dfrac{3}{5}$ und $x$ gehört zum zweiten Quadranten, dann $\cos^2 x = 1 - \dfrac{9}{25} = \dfrac{16}{25}$. Im zweiten Quadranten ist der Kosinus **negativ**, also $\cos x = -\dfrac{4}{5}$.
:::

:::osservazione
Die Division der grundlegenden Identität durch $\cos^2 x$, mit $\cos x \neq 0$, erhalten Sie
$$
\frac{\sin^2 x}{\cos^2 x} + 1 = \frac{1}{\cos^2 x},
\qquad\text{also}\qquad
1 + \tan^2 x = \frac{1}{\cos^2 x} .
$$
Diese Form ermöglicht es, der Kosinus zu gewinnen, wenn die Tangente bekannt ist. Wenn $\tan x = 2$ und $x$ gehört zum dritten Quadranten, dann $\cos^2 x = \dfrac{1}{1 + 4} = \dfrac{1}{5}$. Im dritten Quadranten ist der Kosinus negativ, also $\cos x = -\dfrac{1}{\sqrt{5}} = -\dfrac{\sqrt{5}}{5}$ und $\sin x = \tan x \cos x$ folgt $\sin x = -\dfrac{2\sqrt{5}}{5}$.
:::

:::teorema{#angoli-associati titolo="Bezugswinkel"}
Für jeden $x \in \mathbb{R}$:

- $\sin(-x) = -\sin x$ und $\cos(-x) = \cos x$;
- $\sin(\pi - x) = \sin x$ und $\cos(\pi - x) = -\cos x$;
- $\sin(\pi + x) = -\sin x$ und $\cos(\pi + x) = -\cos x$;
- $\sin\left(\dfrac{\pi}{2} - x\right) = \cos x$ und $\cos\left(\dfrac{\pi}{2} - x\right) = \sin x$.

Sie folgen den **symmetrien** des Einheitskreises im Vergleich zu den Achsen und der Bisektorin des ersten Quadranten. Sie ermöglichen es, sie zurückzubringen *alle* Winkel am ersten Quadranten und um ein Kosinus in eine Sinus, zum Beispiel in Gleichungen der Art $\sin A = \cos B$. In der zweiten Zeile folgen $\cos\dfrac{5\pi}{6} = \cos\left(\pi - \dfrac{\pi}{6}\right) = -\cos\dfrac{\pi}{6} = -\dfrac{\sqrt{3}}{2}$.

::grafico{curve="cos(t),sin(t),0,6.29" uguale=1 xmin=-1.7 xmax=1.7 ymin=-1.3 ymax=1.3 segmenti="0,0,0.866,0.5;0,0,-0.866,0.5;0,0,-0.866,-0.5;0,0,0.866,-0.5;-0.866,0.5,0.866,0.5;0.866,0.5,0.866,-0.5" punti="0.866,0.5;-0.866,0.5;-0.866,-0.5;0.866,-0.5" etichette="0.95,0.6,x;-1.35,0.62,π − x;-1.35,-0.72,π + x;0.95,-0.72,−x" titolo="Für $x = \dfrac{\pi}{6}$ erhält man den Punkt zu $\pi - x$ durch Spiegelung an der $y$-Achse, den zu $-x$ durch Spiegelung an der $x$-Achse und den zu $\pi + x$ durch Spiegelung am Ursprung"}
:::

:::teorema{#formule-di-addizione titolo="Additionstheoreme und Doppelwinkelformeln"}
Für jeden $a, b \in \mathbb{R}$:
$$
\begin{gathered}
\sin(a \pm b) = \sin a \cos b \pm \cos a \sin b, \\[4pt]
\cos(a \pm b) = \cos a \cos b \mp \sin a \sin b .
\end{gathered}
$$
Wenn man $b = a$ in Formeln mit dem Zeichen setzt, erhält man **Duplizierungsform**:
$$
\sin 2a = 2 \sin a \cos a, \qquad \cos 2a = \cos^2 a - \sin^2 a = 1 - 2\sin^2 a = 2\cos^2 a - 1 .
$$
Die beiden alternativen Formen von $\cos 2a$ folgen der**grundlegenden Identität** und dienen, wenn eine Gleichung $\cos 2x$ zusammen mit $\sin x$ oder $\cos x$ enthält: Die richtige Form verwandelt sie in eine quadratische Gleichung in eine einzige Funktion.
:::

:::esempio
Mit der **Kosino-Subtraktionsformel**:
$$
\begin{aligned}
\cos\frac{\pi}{12} = \cos\left(\frac{\pi}{3} - \frac{\pi}{4}\right)
&= \cos\frac{\pi}{3}\cos\frac{\pi}{4} + \sin\frac{\pi}{3}\sin\frac{\pi}{4} \\[6pt]
&= \frac{1}{2}\cdot\frac{\sqrt{2}}{2} + \frac{\sqrt{3}}{2}\cdot\frac{\sqrt{2}}{2}
= \frac{\sqrt{2} + \sqrt{6}}{4} .
\end{aligned}
$$
:::

:::esempio
Sowohl $a$ als auch ein Winkel des zweiten Quadranten mit $\sin a = \dfrac{3}{5}$ und $\cos a = -\dfrac{4}{5}$. **Doppelform**:
$$
\begin{aligned}
\sin 2a &= 2 \cdot \frac{3}{5} \cdot \left(-\frac{4}{5}\right) = -\frac{24}{25}, \\[6pt]
\cos 2a &= 1 - 2 \cdot \frac{9}{25} = \frac{25 - 18}{25} = \frac{7}{25} .
\end{aligned}
$$
Der Sinus von $2a$ ist negativ und der Kosinus ist positiv, also ist der Punkt, der mit dem Winkel $2a$ verbunden ist, im vierten Quadranten.
:::

:::attenzione
Der Sinus einer Summe unterscheidet sich im Allgemeinen von der Summe der Sinuswerte. Mit $a = b = \dfrac{\pi}{4}$ gilt
$$
\sin\left(\frac{\pi}{4} + \frac{\pi}{4}\right) = \sin\frac{\pi}{2} = 1,
\qquad
\sin\frac{\pi}{4} + \sin\frac{\pi}{4} = \sqrt{2} .
$$
Ebenso ist $\sin 2x$ anders als $2\sin x$: $x = \dfrac{\pi}{2}$ ist $\sin\pi = 0$ wert, $2\sin\dfrac{\pi}{2} = 2$.
:::

## Die Graphen der Sinus- und der Kosinusfunktion

:::osservazione
Der Sinusgraph ist das **sinusoid**: in einem Zeitraum von $0$, steigt es bis $1$ in $\dfrac{\pi}{2}$ zurück, zurück zu $0$ in $\pi$, sinkt bis $-1$ in $\dfrac{3\pi}{2}$ und geht auf $0$ in $2\pi$ zurück. Der Kosinusgraph hat die gleiche Form, die $\dfrac{\pi}{2}$ nach links gedreht wird, da $\cos x = \sin\left(x + \dfrac{\pi}{2}\right)$.

::grafico{f="sin(x)" xmin=-6.3 xmax=6.3 ymin=-1.5 ymax=1.5 titolo="$y = \sin x$ über zwei Perioden"}

::grafico{f="cos(x)" xmin=-6.3 xmax=6.3 ymin=-1.5 ymax=1.5 titolo="$y = \cos x$ über zwei Perioden"}

Aus der Grafik werden Lösungen der Elementargleichungen gezeichnet: für $|k| < 1$ schneidet die horizontale Linie $y = k$ das Sinusoid in **zwei Punkte** für jeden Zeitraum, so dass die Lösungen **zwei Familien** bilden.
:::

## Elementare Gleichungen

:::teorema{#equazioni-elementari titolo="Elementare Gleichungen"}
Sowohl $k \in \mathbb{R}$ als auch $n \in \mathbb{Z}$.

- $\sin x = k$ mit $|k| \leq 1$: $\alpha$ ein Winkel mit $\sin \alpha = k$, die Lösungen sind
$$
x = \alpha + 2n\pi \quad \text{oder} \quad x = \pi - \alpha + 2n\pi .
$$
- $\cos x = k$ mit $|k| \leq 1$: $\alpha$ ein Winkel mit $\cos \alpha = k$, die Lösungen sind
$$
x = \alpha + 2n\pi \quad \text{oder} \quad x = -\alpha + 2n\pi .
$$
- $\tan x = k$ für jeden $k \in \mathbb{R}$: $\alpha$ ein Winkel mit $\tan \alpha = k$, die Lösungen sind
$$
x = \alpha + n\pi .
$$
- $\sin x = k$ und $\cos x = k$ mit $|k| > 1$ **keine Lösung**, denn Sinus und Kosinus nehmen *nur* Werte zwischen $-1$ und $1$.

Auf dem Einheitskreis: Die $k$-Punkte sind die beiden Punkte der Winkel $\alpha$ und $\pi - \alpha$, symmetrisch zur y-Achse; die $k$-Punkte sind die zwei Punkte der Winkel $\alpha$ und $-\alpha$, symmetrisch zur Achse der Axt. Die Tangente hat $\pi$ Zeit, so dass ihre Lösungen sind **halb um** voneinander.

::grafico{curve="cos(t),sin(t),0,6.29" uguale=1 xmin=-1.4 xmax=1.4 ymin=-1.3 ymax=1.3 segmenti="-1.4,0.866,1.4,0.866;0,0,0.5,0.866;0,0,-0.5,0.866" punti="0.5,0.866,pieno,π/3;-0.5,0.866,pieno,2π/3" titolo="Für $\sin x = \dfrac{\sqrt{3}}{2}$ schneidet die Gerade $y = \dfrac{\sqrt{3}}{2}$ den Kreis in den beiden Punkten zu den Winkeln $\dfrac{\pi}{3}$ und $\dfrac{2\pi}{3}$"}
:::

:::esempio{titolo="Drei elementare Gleichungen"}
- $\sin x = \dfrac{\sqrt{3}}{2}$: Tabelle $\alpha = \dfrac{\pi}{3}$, dann $x = \dfrac{\pi}{3} + 2n\pi$ oder $x = \dfrac{2\pi}{3} + 2n\pi$.
- $\cos x = -\dfrac{1}{2}$: Ein Winkel mit diesem Ding ist $\alpha = \dfrac{2\pi}{3}$, also $x = \pm\dfrac{2\pi}{3} + 2n\pi$.
- $\tan x = 1$: $\alpha = \dfrac{\pi}{4}$, also $x = \dfrac{\pi}{4} + n\pi$.
:::

:::attenzione
Der Winkel $\alpha$ aus der Tabelle gibt *einen* der beiden Lösungsfamilien. Für $\sin x = \dfrac{1}{2}$ enthält die Familie $x = \dfrac{\pi}{6} + 2n\pi$ keine $\dfrac{5\pi}{6}$, die Lösung ist, weil $\sin\dfrac{5\pi}{6} = \sin\left(\pi - \dfrac{\pi}{6}\right) = \dfrac{1}{2}$. Die zweite Familie erhält man aus dem zusätzlichen Winkel $\pi - \alpha$ für den Sinus und aus dem anderen Winkel $-\alpha$ für der Kosinus.
:::

:::osservazione
Für die Werte $0$, $1$ und $-1$ treten die beiden Lösungsfamilien in einer Einheit zusammen:

- $\sin x = 0$ mal $x = n\pi$; $\sin x = 1$ mal $x = \dfrac{\pi}{2} + 2n\pi$; $\sin x = -1$ mal $x = -\dfrac{\pi}{2} + 2n\pi$;
- $\cos x = 0$ mal $x = \dfrac{\pi}{2} + n\pi$; $\cos x = 1$ mal $x = 2n\pi$; $\cos x = -1$ mal $x = \pi + 2n\pi$.

Für $\sin x = 1$ ist es $\alpha = \dfrac{\pi}{2}$ und $\pi - \alpha = \dfrac{\pi}{2}$, also sind die beiden Lösungsfamilien identisch. Für $\sin x = 0$ enthalten die Lösungsfamilien $x = 2n\pi$ und $x = \pi + 2n\pi$ alle ganzen Vielfachen von $\pi$, also schreiben sie sich wie $x = n\pi$.
:::

:::esempio{titolo="Ein Vielfaches der Unbekannten als Argument"}
$\sin 2x = \dfrac{1}{2}$. Die Gleichung ist in der Unbekannten $2x$ elementar, also
$$
2x = \frac{\pi}{6} + 2n\pi \quad \text{oder} \quad 2x = \frac{5\pi}{6} + 2n\pi .
$$
Die Division durch $2$ *alle* die rechte Seite, einschließlich des Wortes $2n\pi$, wird
$$
x = \frac{\pi}{12} + n\pi \quad \text{oder} \quad x = \frac{5\pi}{12} + n\pi .
$$
Die Lösungen wiederholen sich alle $\pi$, also im Bereich von $[0, 2\pi)$, das heißt, $0 \leq x < 2\pi$, es gibt vier: $\dfrac{\pi}{12}$, $\dfrac{5\pi}{12}$, $\dfrac{13\pi}{12}$ und $\dfrac{17\pi}{12}$.

::grafico{f="sin(2*x);0.5" xmin=-0.3 xmax=6.6 ymin=-1.5 ymax=1.5 punti="0.2618,0.5,pieno;1.309,0.5,pieno;3.4034,0.5,pieno;4.4506,0.5,pieno" titolo="Im Intervall $[0, 2\pi)$ schneidet der Graph von $y = \sin 2x$ die Gerade $y = \dfrac{1}{2}$ bei $\dfrac{\pi}{12}$, $\dfrac{5\pi}{12}$, $\dfrac{13\pi}{12}$ und $\dfrac{17\pi}{12}$"}
:::

## Gleichungen auf elementare Gleichungen zurückführen

:::teorema{#riconducibili-a-elementari titolo="Gleichheit zweier Sinus- oder Kosinuswerte"}
Für $n \in \mathbb{Z}$:

- $\sin A = \sin B$ *genau dann, wenn* $A = B + 2n\pi$ oder $A = \pi - B + 2n\pi$;
- $\cos A = \cos B$ *genau dann, wenn* $A = B + 2n\pi$ oder $A = -B + 2n\pi$.

Die Alternativen sind dieselben wie die Grundgleichungen: zwei Winkel haben dieselbe Sinus, wenn sie mit weniger als einer Drehung übereinstimmen oder **supplizieren**, wenn sie weniger als eine Drehung sind, dasselbe Kosinus, wenn sie sich zusammentun oder **supplizieren**, wenn sie weniger als eine Drehung sind. Eine Gleichung des Typs $\sin A = \cos B$ wird in diese Form mit den **verbundenen Winkeln** gebracht, indem $\cos B = \sin\left(\dfrac{\pi}{2} - B\right)$ geschrieben wird.
:::

:::esempio
$\sin 2x = \sin\left(x + \dfrac{\pi}{3}\right)$. Die beiden Alternativen sind:
$$
2x = x + \frac{\pi}{3} + 2n\pi \quad \text{oder} \quad 2x = \pi - x - \frac{\pi}{3} + 2n\pi ,
$$
dann von der ersten $x = \dfrac{\pi}{3} + 2n\pi$ und der zweiten $3x = \dfrac{2\pi}{3} + 2n\pi$, das heißt $x = \dfrac{2\pi}{9} + \dfrac{2n\pi}{3}$.
:::

## Quadratische Gleichungen in Sinus oder Kosinus

:::teorema{#secondo-grado-goniometriche titolo="Quadratische Gleichungen in Sinus oder Kosinus"}
Eine Gleichung der Form $a\sin^2 x + b\sin x + c = 0$ löst sich durch die **Substitution** $t = \sin x$, die sie in das System verwandelt
$$
\begin{cases}
a t^2 + b t + c = 0 \\[4pt]
-1 \leq t \leq 1
\end{cases}
$$
Jede Wurzel $t$ mit $|t| \leq 1$ gibt die elementare Gleichung $\sin x = t$; eine Wurzel mit $|t| > 1$ **verworfen werden**, weil die Bedingung $-1 \leq t \leq 1$ Sie ist nicht erfüllt. Das gleiche Verfahren gilt für $t = \cos x$. Wenn die Gleichung enthält entweder $\sin^2 x$ sei $\cos x$, die Ersetzung $\sin^2 x = 1 - \cos^2 x$, die sich aus dem**trigonometrischer Pythagoras**, die Tür in einer einzigen Funktion.
:::

:::esempio
$2\cos^2 x - \cos x - 1 = 0$. Platz $t = \cos x$, Gleichung $2t^2 - t - 1 = 0$ hat Wurzeln $t = 1$ und $t = -\dfrac{1}{2}$, beide **annehmbar**. Von $\cos x = 1$ folgt $x = 2n\pi$; von $\cos x = -\dfrac{1}{2}$ folgt $x = \pm\dfrac{2\pi}{3} + 2n\pi$.
:::

:::esempio{titolo="Gleichung ohne konstantes Glied"}
$2\sin^2 x - \sin x = 0$. Die Gleichung wird durch die Aufnahme von $\sin x$ zu $\sin x\,(2\sin x - 1) = 0$, und ein Produkt ist null, wenn und nur wenn mindestens ein Faktor null ist. Von $\sin x = 0$ folgt $x = n\pi$; von $\sin x = \dfrac{1}{2}$ folgt $x = \dfrac{\pi}{6} + 2n\pi$ oder $x = \dfrac{5\pi}{6} + 2n\pi$. Die Division für $\sin x$ würde die Familie $x = n\pi$ entfernen, die Lösung ist, weil für $x = n\pi$ beide Bedingungen $0$ wert sind.
:::

## Homogene und lineare Gleichungen

:::teorema{#omogenee-e-lineari titolo="Homogene quadratische Gleichungen"}
Eine Gleichung der Form
$$
a\sin^2 x + b\sin x \cos x + c\cos^2 x = 0
$$
Es heißt **gleiche in des Sinus ** und Kosinus. Wenn $a \neq 0$ Punkte mit $\cos x = 0$ *nicht* Lösungen sind, weil $\sin^2 x = 1$ und die linke Seite $a \neq 0$ wert sind. Man kann dann durch $\cos^2 x$ teilen und erhält die Gleichung der zweiten Stufe
$$
a\tan^2 x + b\tan x + c = 0 ,
$$
deren Wurzeln elementare Gleichungen in der Tangente ergeben. Wenn $a = 0$ $\cos x$ gesammelt wird und die Gleichung **in zwei Faktoren bricht**.
:::

:::esempio{titolo="Fall mit $a = 0$"}
$\sin x \cos x - \sqrt{3}\cos^2 x = 0$. Es fehlt der Term in $\sin^2 x$, so dass die Punkte mit $\cos x = 0$ Lösungen sind und die Teilung für $\cos^2 x$ sie verlieren würde. $\cos x$ wird gesammelt
$$
\cos x\,\left(\sin x - \sqrt{3}\cos x\right) = 0 .
$$
Der erste Faktor gibt $x = \dfrac{\pi}{2} + n\pi$. Im zweiten Faktor werden die Punkte mit $\cos x = 0$ nicht gestrichen, weil sie sich dort $\sin x = \pm 1$; dann teilt sie sich durch $\cos x$ und man erhält $\tan x = \sqrt{3}$, d.h. $x = \dfrac{\pi}{3} + n\pi$.
:::

:::osservazione
Eine Gleichung des Typs $a\sin^2 x + b\sin x \cos x + c\cos^2 x = d$, mit $d \neq 0$, wird auf eine homogene Gleichung zurückgesetzt, indem man $d = d\,(\sin^2 x + \cos^2 x)$, für die grundlegende Identität, schreibt. Zum Beispiel
$$
\begin{aligned}
\sin^2 x + \sin x \cos x &= 1 \\[4pt]
\sin^2 x + \sin x \cos x &= \sin^2 x + \cos^2 x \\[4pt]
\sin x \cos x - \cos^2 x &= 0 \\[4pt]
\cos x\,(\sin x - \cos x) &= 0 .
\end{aligned}
$$
Von $\cos x = 0$ folgt $x = \dfrac{\pi}{2} + n\pi$; von $\sin x = \cos x$, d.h. $\tan x = 1$ folgt $x = \dfrac{\pi}{4} + n\pi$.
:::

::::teorema{#angolo-aggiunto titolo="Hilfswinkelmethode"}
Sia $a, b$ nicht beide null und $R = \sqrt{a^2 + b^2}$. *Es gibt* ein Winkel $\varphi$ so dass
$$
\begin{cases}
\cos\varphi = \dfrac{a}{R} \\[8pt]
\sin\varphi = \dfrac{b}{R}
\end{cases}
$$
und für jeden $x$ gilt
$$
a\sin x + b\cos x = R\sin(x + \varphi) .
$$
Gleichheit tritt auf, indem $R\sin(x + \varphi)$ mit der **Additionsformel für den Sinus** entwickelt wird. Mit diesem Schreiben wird die lineare Gleichung $a\sin x + b\cos x = c$ zur Elementargleichung $\sin(x + \varphi) = \dfrac{c}{R}$, die Lösungen * wenn und nur wenn* $|c| \leq R$ hat.

:::dimostrazione
Es zeigt sich, dass der Punkt der Koordinaten $\left(\dfrac{a}{R}, \dfrac{b}{R}\right)$ liegt auf dem Einheitskreis, dann entwickelt sich $R\sin(x + \varphi)$. Da $a$ und $b$ Sie sind nicht beide nichts, $R > 0$ und Divisionen nach $R$ sind zulässig. Es gilt
$$
\left(\frac{a}{R}\right)^2 + \left(\frac{b}{R}\right)^2 = \frac{a^2 + b^2}{R^2} = 1 ,
$$
Der Punkt gehört zum Einheitskreis, und es gibt einen Winkel von $\varphi$, von dem er der zugehörige Punkt ist, nämlich $\cos\varphi = \dfrac{a}{R}$ und $\sin\varphi = \dfrac{b}{R}$. Für die Formel der Sinusaddition,
$$
\begin{aligned}
R\sin(x + \varphi) &= R\,(\sin x \cos\varphi + \cos x \sin\varphi) \\[6pt]
&= R\left(\sin x \cdot \frac{a}{R} + \cos x \cdot \frac{b}{R}\right) \\[6pt]
&= a\sin x + b\cos x .
\end{aligned}
$$
:::
::::

:::esempio
$\sin x + \sqrt{3}\cos x = 1$. Hier $R = \sqrt{1 + 3} = 2$, und $\cos\varphi = \dfrac{1}{2}$, $\sin\varphi = \dfrac{\sqrt{3}}{2}$ folgt $\varphi = \dfrac{\pi}{3}$. Die Gleichung wird zu $2\sin\left(x + \dfrac{\pi}{3}\right) = 1$, d.h. $\sin\left(x + \dfrac{\pi}{3}\right) = \dfrac{1}{2}$, also
$$
x + \frac{\pi}{3} = \frac{\pi}{6} + 2n\pi \quad \text{oder} \quad x + \frac{\pi}{3} = \frac{5\pi}{6} + 2n\pi ,
$$
davon $x = -\dfrac{\pi}{6} + 2n\pi$ oder $x = \dfrac{\pi}{2} + 2n\pi$.

::grafico{f="sin(x)+sqrt(3)*cos(x);1" xmin=-3.5 xmax=6.5 ymin=-2.5 ymax=2.5 punti="-0.5236,1,pieno;1.5708,1,pieno,π/2;5.7596,1,pieno,11π/6" etichette="-1.75,1.3,−π/6" titolo="Die Funktion $y = \sin x + \sqrt{3}\cos x = 2\sin\left(x + \dfrac{\pi}{3}\right)$ schwankt zwischen $-2$ und $2$. Ihr Graph schneidet die Gerade $y = 1$ bei $-\dfrac{\pi}{6}$ und $\dfrac{\pi}{2}$ modulo $2\pi$"}
:::

:::attenzione
Die Teilung durch einen Faktor, der sich stornieren kann, führt zu **Lösungen verloren**. In der Gleichung $\sin x \cos x = \cos x$ Die Aufnahme gibt $\cos x\,(\sin x - 1) = 0$, mit Familien $x = \dfrac{\pi}{2} + n\pi$ (vom ersten Faktor) und $x = \dfrac{\pi}{2} + 2n\pi$ (von der zweiten, bereits in der ersten enthalten); $\cos x$ würde verlassen *nur* $\sin x = 1$.
:::

## Elementare Ungleichungen

:::teorema{#disequazioni-goniometriche titolo="Elementare Ungleichungen"}
Die Ungleichung $\sin x > k$ mit $|k| < 1$ ist auf den Einheitskreis zu lesen: Lösungen sind die Winkel, deren Punkt mehr als $k$ bestellt hat. Das Verfahren über einen Zeitraum von:

1. Die Gleichung $\sin x = k$ wird auf einer Drehung gelöst, wobei zwei Winkel zu finden sind;
2. Die beiden entsprechenden Punkte teilen den Kreis in zwei Bogen auf.
3. der Bogen, dessen Punkte mehr als $k$ angeordnet haben, gibt den Bereich der Lösungen an;
4. Die Gesamtlösung wird durch Hinzufügen von $2n\pi$ an die Enden des Bereichs erreicht.

Für $\cos x > k$ ist das Verfahren das gleiche mit dem Abszisse statt der Ordentlichen. Wenn $k \geq 1$ die Ungleichung $\sin x > k$ **keine Lösungen hat**, weil den Sinus nicht mehr als $1$; wenn $k = -1$ Lösungen alle $x$ außer $x = \dfrac{3\pi}{2} + 2n\pi$ sind, wo den Sinus $-1$; wenn $k < -1$ *jede* $x \in \mathbb{R}$ Lösung ist.
:::

:::esempio
$\sin x > \dfrac{1}{2}$. Von $[0, 2\pi)$ hat Gleichung $\sin x = \dfrac{1}{2}$ Lösungen $\dfrac{\pi}{6}$ und $\dfrac{5\pi}{6}$; der größere Sortierbogen $\dfrac{1}{2}$ ist der **höher**, so dass die Lösungen über einen Zeitraum $\dfrac{\pi}{6} < x < \dfrac{5\pi}{6}$ sind und die allgemeine Lösung ist
$$
\frac{\pi}{6} + 2n\pi < x < \frac{5\pi}{6} + 2n\pi, \qquad n \in \mathbb{Z} .
$$

::grafico{curve="cos(t),sin(t),0.5236,2.618;cos(t),sin(t),2.618,6.8068" uguale=1 xmin=-1.4 xmax=1.4 ymin=-1.3 ymax=1.3 segmenti="-1.4,0.5,1.4,0.5;0,0,0.866,0.5;0,0,-0.866,0.5" punti="0.866,0.5,vuoto,π/6;-0.866,0.5,vuoto,5π/6" titolo="Für $\sin x > \dfrac{1}{2}$ verläuft der durchgezogene Kreisbogen mit Ordinaten größer als $\dfrac{1}{2}$ von $\dfrac{\pi}{6}$ bis $\dfrac{5\pi}{6}$ ohne die Endpunkte"}
:::

:::esempio
$\cos x > -\dfrac{\sqrt{2}}{2}$. Auf $[0, 2\pi)$ hat Gleichung $\cos x = -\dfrac{\sqrt{2}}{2}$ Lösungen $\dfrac{3\pi}{4}$ und $\dfrac{5\pi}{4}$; der Abszisse-Bogen größer als $-\dfrac{\sqrt{2}}{2}$ ist der, der den Punkt zum Winkel $0$ enthält, so dass die Lösungen auf $[0, 2\pi)$ $\left[0, \dfrac{3\pi}{4}\right) \cup \left(\dfrac{5\pi}{4}, 2\pi\right)$ sind, d.h. $0 \leq x < \dfrac{3\pi}{4}$ oder $\dfrac{5\pi}{4} < x < 2\pi$, und die Gesamtlösung ist
$$
-\frac{3\pi}{4} + 2n\pi < x < \frac{3\pi}{4} + 2n\pi, \qquad n \in \mathbb{Z} .
$$

::grafico{f="cos(x);-0.7071" xmin=-6.5 xmax=6.5 ymin=-1.5 ymax=1.5 area="cos(x);-0.7071;-2.356;2.356|cos(x);-0.7071;3.927;6.5|cos(x);-0.7071;-6.5;-3.927" punti="-2.356,-0.7071,vuoto,−3π/4;2.356,-0.7071,vuoto,3π/4" titolo="Für $\cos x > -\dfrac{\sqrt{2}}{2}$ liegt der Kosinusgraph oberhalb der Geraden $y = -\dfrac{\sqrt{2}}{2}$, wenn $-\dfrac{3\pi}{4} < x < \dfrac{3\pi}{4}$ modulo $2\pi$ gilt"}
:::

:::attenzione
Wenn der Bogen der Lösungen den Punkt zum Winkel $0$ enthält, bilden die Winkel auf $[0, 2\pi)$, die in der Reihenfolge, in der der Bogen sie durchläuft, genommen werden, keinen Bereich. Für $\cos x > -\dfrac{\sqrt{2}}{2}$ beschreibt Schreiben $\dfrac{5\pi}{4} + 2n\pi < x < \dfrac{3\pi}{4} + 2n\pi$ die leere Einheit, weil $\dfrac{5\pi}{4} > \dfrac{3\pi}{4}$. Das äußerste $\dfrac{5\pi}{4}$ ersetzt den Winkel $\dfrac{5\pi}{4} - 2\pi = -\dfrac{3\pi}{4}$, der den gleichen Punkt identifiziert, und es wird $-\dfrac{3\pi}{4} + 2n\pi < x < \dfrac{3\pi}{4} + 2n\pi$ erreicht.
:::

:::esempio{titolo="Ungleichung mit dem Tangens"}
$\tan x > 1$. Die Tangente hat $\pi$ und wächst im Bereich von $\left(-\dfrac{\pi}{2}, \dfrac{\pi}{2}\right)$, wo sie definiert ist. In diesem Bereich $\tan x = 1$ mal $x = \dfrac{\pi}{4}$, so dass die Ungleichung für $\dfrac{\pi}{4} < x < \dfrac{\pi}{2}$ erfüllt ist. Extreme $\dfrac{\pi}{2}$ ist ausgeschlossen, weil die Tangente dort nicht definiert ist. Wenn man $n\pi$ hinzufügt, erhält man die allgemeine Lösung
$$
\frac{\pi}{4} + n\pi < x < \frac{\pi}{2} + n\pi, \qquad n \in \mathbb{Z} .
$$

::grafico{f="tan(x);1" xmin=-1.7 xmax=1.7 ymin=-3.5 ymax=3.5 asintoti="x=-1.5708;x=1.5708" segmenti="0.7854,0,0.7854,1" punti="0.7854,1,vuoto,π/4" titolo="Bei $\tan x > 1$ im Intervall $\left(-\dfrac{\pi}{2}, \dfrac{\pi}{2}\right)$ liegt der Tangensgraph oberhalb der Geraden $y = 1$, wenn $\dfrac{\pi}{4} < x < \dfrac{\pi}{2}$ gilt"}
:::

## Ungleichungen auf elementare Ungleichungen zurückführen

:::teorema{#disequazioni-riconducibili titolo="Quadratische Ungleichungen und Bruchungleichungen"}
Eine Ungleichung zweiten Grades in einer einzigen Goniometriefunktion, z. B. $a\sin^2 x + b\sin x + c > 0$, löst sich durch Einsetzen $t = \sin x$:

1. Die algebraische Ungleichung $a t^2 + b t + c > 0$ wird gelöst, indem ein oder zwei Wertebereiche von $t$ gefunden werden;
2. Diese Intervalle werden mit $[-1, 1]$ durchtrennt, da den Sinus nur $[-1, 1]$-Werte annimmt;
3. jede Bedingung auf $t$ blieb eine elementare Ungleichung in $\sin x$, die auf dem Einheitskreis gelöst wird;
4. Die Lösungen alternativer Bedingungen werden zusammengeführt, die Lösungen für die Bedingungen, die gemeinsam erfüllt werden müssen, werden miteinander in Verbindung gebracht.

In einer Bruchungleichung $\dfrac{N(x)}{D(x)} > 0$ werden die Zeichen $N(x)$ und $D(x)$ über einen Zeitraum getrennt untersucht und mit der Vorzeichenregel verglichen; die Punkte, in denen $D(x) = 0$ in jedem Fall ausgeschlossen sind, da dort der Bruch nicht definiert ist.
:::

:::esempio
$2\sin^2 x - \sin x - 1 < 0$ von $[0, 2\pi)$. Mit $t = \sin x$ hat Trinom $2t^2 - t - 1$ Wurzeln $t = -\dfrac{1}{2}$ und $t = 1$, und da der Koeffizient von $t^2$ positiv ist, ist Trinom unter den Wurzeln negativ. Die Ungleichung entspricht also dem System
$$
\begin{cases}
\sin x > -\dfrac{1}{2} \\[8pt]
\sin x < 1
\end{cases}
$$
Die erste Ungleichung ist bei $\left[0, \dfrac{7\pi}{6}\right) \cup \left(\dfrac{11\pi}{6}, 2\pi\right)$, d.h. $0 \leq x < \dfrac{7\pi}{6}$ oder $\dfrac{11\pi}{6} < x < 2\pi$, zufrieden. Die zweite ist für jeden $x$ mit Ausnahme von $x = \dfrac{\pi}{2}$, wo der Sinus den Wert $1$ hat zufrieden. Die Lösung ist also
$$
0 \leq x < \frac{\pi}{2}, \qquad \frac{\pi}{2} < x < \frac{7\pi}{6}, \qquad \frac{11\pi}{6} < x < 2\pi .
$$

::grafico{f="sin(x);-0.5;1" xmin=-0.3 xmax=6.6 ymin=-1.5 ymax=1.5 area="sin(x);-0.5;0;3.6652|sin(x);-0.5;5.7596;6.2832" punti="1.5708,1,vuoto,π/2;3.6652,-0.5,vuoto,7π/6;5.7596,-0.5,vuoto,11π/6" titolo="Für $-\dfrac{1}{2} < \sin x < 1$ im Intervall $[0, 2\pi)$ liegt der Sinusgraph oberhalb der Geraden $y = -\dfrac{1}{2}$. Die Stelle $x = \dfrac{\pi}{2}$ mit $\sin x = 1$ ist ausgeschlossen"}
:::
