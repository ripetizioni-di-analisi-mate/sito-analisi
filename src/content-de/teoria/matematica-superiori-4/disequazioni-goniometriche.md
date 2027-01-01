---
titolo: "Trigonometrische Ungleichungen"
sommario: "Elementare trigonometrische Ungleichungen am Einheitskreis und am Graphen lösen und die Lösungen für eine Periode oder die ganze reelle Achse angeben. Weitere Themen sind rückführbare, lineare, homogene und gebrochenrationale Ungleichungen, Ungleichungssysteme und Definitionsbereiche trigonometrischer Funktionen."
---

## Trigonometrische Ungleichungen und Periodizität

:::definizione{#disequazione-goniometrica titolo="Trigonometrische Ungleichung"}
In einer **trigonometrischen Ungleichung** steht die Unbekannte $x$ im Argument mindestens einer trigonometrischen Funktion, zum Beispiel
$$
2\sin x - 1 > 0 ,
\qquad
\cos^2 x \leq \frac{1}{4} ,
\qquad
\frac{\tan x - 1}{\cos x} \geq 0 .
$$
Es zu lösen bedeutet, alle reellen Zahlen $x$ zu finden, d.h. alle Winkel, die in Radianten gemessen werden, die die Ungleichung wahr machen. Der Satz dieser Zahlen wird **Lösungsmenge** genannt. $x = \dfrac{\pi}{2}$ löst zum Beispiel die erste Ungleichung, weil $2\sin\dfrac{\pi}{2} - 1 = 1 > 0$, $x = 0$ nicht $2\sin 0 - 1 = -1 < 0$.
:::

:::richiamo{titolo="Elementare trigonometrische Gleichungen"}
Sowohl $-1 \leq m \leq 1$. Dann, mit $k \in \mathbb{Z}$,
$$
\sin x = m \iff x = \arcsin m + 2k\pi \quad \text{oder} \quad x = \pi - \arcsin m + 2k\pi ,
$$
$$
\cos x = m \iff x = \pm \arccos m + 2k\pi .
$$
Für jede $m$ Real hat man $\tan x = m \iff x = \arctan m + k\pi$.
:::

::::teorema{#periodicita-soluzioni titolo="Periodizität der Lösungsmenge"}
Wenn alle Funktionen in einer Ungleichung periodisch mit Periode $T$ sind, dann ist eine Zahl $x$ eine Lösung, wenn und nur, wenn $x + T$ eine Lösung ist. Es genügt daher, die Ungleichung in einem Intervall von Länge $T$ zu lösen und dann $kT$ mit $k \in \mathbb{Z}$ zu den Endpunkten der resultierenden Intervalle hinzuzufügen.

$\sin x$ ist beispielsweise für $0 < x < \pi$ im Intervall $[0, 2\pi)$ positiv. Der Sinus hat die Periode $2\pi$, also ist die Lösungsmenge von $\sin x > 0$ auf $\mathbb{R}$
$$
2k\pi < x < \pi + 2k\pi , \qquad k \in \mathbb{Z} .
$$
Die Einstellung $k = 1$ gibt das Intervall $(2\pi, 3\pi)$ an, und die Einstellung $k = -1$ gibt das Intervall $(-2\pi, -\pi)$ an.

:::dimostrazione
Die Idee ist, dass jede Seite der Ungleichung den gleichen Wert bei $x$ wie bei $x + T$ hat. $f(x) > 0$ sei die Ungleichung, wo $f$ aus Funktionen des Periode $T$ gebildet wird. Dann $f(x + T) = f(x)$ für alle $x$, bei denen $f$ definiert ist. Wenn $x$ eine Lösung ist, dann $f(x) > 0$, also $f(x + T) > 0$ sowie $x + T$ eine Lösung. Das Wiederholen des Arguments mit $x - T$ statt $x$ gibt das Gegenteil.
:::
::::

:::osservazione{#intervallo-base titolo="Wahl der Ausgangsperiode"}
Das Intervall, über das die Ungleichung zuerst gelöst wird, kann frei gewählt werden, vorausgesetzt, seine Länge beträgt $T$. Die übliche Wahl ist $[0, 2\pi)$, aber wenn die Lösungen sind in der Nähe $x = 0$, das Intervall $[-\pi, \pi)$ gibt einen kompakteren Ausdruck. So hat beispielsweise die Ungleichung $\cos x > \dfrac{1}{2}$ in $[0, 2\pi)$ Lösungen
$$
0 \leq x < \frac{\pi}{3} \quad \text{oder} \quad \frac{5\pi}{3} < x < 2\pi ,
$$
Das heißt, zwei Intervalle. In $[-\pi, \pi)$, die gleichen Lösungen bilden ein einziges Intervall, $-\dfrac{\pi}{3} < x < \dfrac{\pi}{3}$, und auf $\mathbb{R}$ sind sie als $-\dfrac{\pi}{3} + 2k\pi < x < \dfrac{\pi}{3} + 2k\pi$ geschrieben.
:::

## Elementare Sinusungleichungen

:::teorema{#disequazioni-seno titolo="Elementare Sinusungleichungen"}
Auf dem Einheitskreis ist der Sinus $x$ die vertikalen Koordinaten des Punktes, der dem Winkel $x$ entspricht. Die Ungleichung $\sin x > m$ fragt dann die Winkel, deren Punkte sind *oben* Horizontale Gerade $y = m$. $-1 < m < 1$ und $\alpha = \arcsin m$ mit $-\dfrac{\pi}{2} < \alpha < \dfrac{\pi}{2}$. Die Gerade $y = m$ durchschneidet den Kreis an den Punkten entsprechend $\alpha$ und $\pi - \alpha$, und für $k \in \mathbb{Z}$ haben wir
$$
\sin x > m \iff \alpha + 2k\pi < x < \pi - \alpha + 2k\pi ,
$$
$$
\sin x < m \iff \pi - \alpha + 2k\pi < x < 2\pi + \alpha + 2k\pi .
$$
Bei $\geq$ oder $\leq$ sind die Endpunkte enthalten. Wenn $m$ außerhalb des Intervalls $(-1, 1)$ liegt, vergleichen Sie $m$ mit dem Bereich $[-1, 1]$ des Sinus.

- Wenn $m \geq 1$, die Ungleichung $\sin x > m$ keine Lösungen hat, hat $\sin x \geq 1$ die Lösungen $x = \dfrac{\pi}{2} + 2k\pi$ und $\sin x < m$ hält für jede echte $x$ wenn $m > 1$.
- Wenn $m \leq -1$, die Ungleichung $\sin x < m$ keine Lösungen hat, und $\sin x > -1$ hält für alle $x \neq \dfrac{3\pi}{2} + 2k\pi$.

Für $m = \dfrac{1}{2}$ hat man $\alpha = \dfrac{\pi}{6}$ und $\pi - \alpha = \dfrac{5\pi}{6}$, also
$$
\sin x > \frac{1}{2} \iff \frac{\pi}{6} + 2k\pi < x < \frac{5\pi}{6} + 2k\pi .
$$

::grafico{curve="cos(t),sin(t),0.5236,2.618;cos(t),sin(t),2.618,6.8068;t,0.5,-1.4,1.4" vettori="0,0,0.866,0.5;0,0,-0.866,0.5" unicolore=1 punti="0.866,0.5,vuoto,π/6;-0.866,0.5,vuoto,5π/6" etichette="1.2,0.35,y = 1/2" xmin=-1.6 xmax=1.6 ymin=-1.4 ymax=1.4 uguale=1 legenda=0 titolo="Die Kreispunkte mit einer Ordinate größer als $\dfrac{1}{2}$ bilden den durchgezogenen Bogen von $\dfrac{\pi}{6}$ bis $\dfrac{5\pi}{6}$. Sie liefern die Lösungen von $\sin x > \dfrac{1}{2}$"}

:::

:::esempio{titolo="Eine Sinusungleichung am Graphen ablesen"}
Die Ungleichung ist $\sin x \leq -\dfrac{\sqrt{2}}{2}$. Im Intervall $[0, 2\pi)$ hat die Gleichung $\sin x = -\dfrac{\sqrt{2}}{2}$ Lösungen $\dfrac{5\pi}{4}$ und $\dfrac{7\pi}{4}$, da die entsprechenden Winkel im dritten und vierten Quadranten liegen und Referenzwinkel $\dfrac{\pi}{4}$ haben. Der Graph von $y = \sin x$ liegt unterhalb der Geraden $y = -\dfrac{\sqrt{2}}{2}$ zwischen diesen Werten und erfüllt ihn an den Endpunkten. Also gilt
$$
\frac{5\pi}{4} + 2k\pi \leq x \leq \frac{7\pi}{4} + 2k\pi , \qquad k \in \mathbb{Z} .
$$

::grafico{f="sin(x);-0.7071" area="-0.7071;sin(x);3.927;5.4978" punti="3.927,-0.7071,pieno;5.4978,-0.7071,pieno" xmin=-0.5 xmax=7 ymin=-1.5 ymax=1.5 legenda="y = \sin x;y = -\dfrac{\sqrt{2}}{2}" titolo="Im Intervall $[0, 2\pi)$ liegt der Sinusgraph unter der Geraden $y = -\dfrac{\sqrt{2}}{2}$, wenn $\dfrac{5\pi}{4} \leq x \leq \dfrac{7\pi}{4}$ gilt"}

:::

:::attenzione
Im Ausdruck $a + 2k\pi < x < b + 2k\pi$ muss der linke Endpunkt $a$ kleiner sein als der rechte Endpunkt $b$. Für $\sin x < \dfrac{1}{2}$ bewegen sich die Punkte um den Kreis von $\dfrac{5\pi}{6}$ bis $\dfrac{\pi}{6}$ bis $\dfrac{3\pi}{2}$, und der Ausdruck $\dfrac{5\pi}{6} + 2k\pi < x < \dfrac{\pi}{6} + 2k\pi$ beschreibt die leere Menge, weil $\dfrac{5\pi}{6} > \dfrac{\pi}{6}$. Fügen Sie daher eine volle Umdrehung zum rechten Endpunkt hinzu:
$$
\frac{5\pi}{6} + 2k\pi < x < \frac{13\pi}{6} + 2k\pi .
$$
In $[0, 2\pi)$ können die gleichen Lösungen als $0 \leq x < \dfrac{\pi}{6}$ oder $\dfrac{5\pi}{6} < x < 2\pi$ geschrieben werden.
:::

## Elementare Kosinus- und Tangensungleichungen

:::teorema{#disequazioni-coseno titolo="Elementare Kosinusungleichungen"}
Der Kosinus von $x$ ist die horizontalen Koordinaten des Punktes, der $x$ auf dem Einheitskreis entspricht, so dass $\cos x > m$ nach den Punkten *nach rechts* der vertikalen Geraden $x = m$ fragt. $-1 < m < 1$ und $\beta = \arccos m$ mit $0 < \beta < \pi$. Für $k \in \mathbb{Z}$ gilt
$$
\cos x > m \iff -\beta + 2k\pi < x < \beta + 2k\pi ,
$$
$$
\cos x < m \iff \beta + 2k\pi < x < 2\pi - \beta + 2k\pi .
$$
Bei $\geq$ oder $\leq$ sind die Endpunkte enthalten. Fälle $m \geq 1$ und $m \leq -1$ behandelt werden wie für den Sinus; zum Beispiel $\cos x \geq 1$ hat die einzigen Lösungen $x = 2k\pi$.

Für $m = -\dfrac{1}{2}$ haben wir $\beta = \dfrac{2\pi}{3}$ und $2\pi - \beta = \dfrac{4\pi}{3}$, daher
$$
\cos x < -\frac{1}{2} \iff \frac{2\pi}{3} + 2k\pi < x < \frac{4\pi}{3} + 2k\pi .
$$

::grafico{curve="cos(t),sin(t),2.0944,4.1888;cos(t),sin(t),4.1888,8.3776;-0.5,t,-1.35,1.35" vettori="0,0,-0.5,0.866;0,0,-0.5,-0.866" unicolore=1 punti="-0.5,0.866,vuoto,2π/3;-0.5,-0.866,vuoto,4π/3" etichette="-0.45,1.3,x = −1/2" xmin=-1.6 xmax=1.6 ymin=-1.4 ymax=1.4 uguale=1 legenda=0 titolo="Die Punkte mit einer Abszisse kleiner als $-\dfrac{1}{2}$ bilden den durchgezogenen Bogen von $\dfrac{2\pi}{3}$ bis $\dfrac{4\pi}{3}$. Sie liefern die Lösungen von $\cos x < -\dfrac{1}{2}$"}

:::

:::esempio{titolo="Kosinusungleichung mit Lösungen um null"}
Löse $2\cos x - \sqrt{3} \geq 0$, das heißt $\cos x \geq \dfrac{\sqrt{3}}{2}$. Da $\arccos \dfrac{\sqrt{3}}{2} = \dfrac{\pi}{6}$ bilden die Punkte mit horizontaler Koordinate größer oder gleich $\dfrac{\sqrt{3}}{2}$ den Bogen von $-\dfrac{\pi}{6}$ bis $\dfrac{\pi}{6}$ bis $(1, 0)$. Also gilt
$$
-\frac{\pi}{6} + 2k\pi \leq x \leq \frac{\pi}{6} + 2k\pi , \qquad k \in \mathbb{Z} .
$$
Im Bereich von $[0, 2\pi]$ nehmen Sie $k = 0$ und $k = 1$, und die Lösungen sind $0 \leq x \leq \dfrac{\pi}{6}$ oder $\dfrac{11\pi}{6} \leq x \leq 2\pi$.
:::

:::teorema{#disequazioni-tangente titolo="Elementare Tangensungleichungen"}
Der Tangens hat die Periode $\pi$, ist für $x \neq \dfrac{\pi}{2} + k\pi$ definiert und ist **vergrößert** auf jedem Intervall $\left( -\dfrac{\pi}{2} + k\pi, \dfrac{\pi}{2} + k\pi \right)$, wo es jeden realen Wert genau einmal nimmt. Daher für jeden echten $m$ und für $k \in \mathbb{Z}$,
$$
\tan x > m \iff \arctan m + k\pi < x < \frac{\pi}{2} + k\pi ,
$$
$$
\tan x < m \iff -\frac{\pi}{2} + k\pi < x < \arctan m + k\pi .
$$
Extreme $\pm\dfrac{\pi}{2} + k\pi$ ist immer ausgeschlossen, da Tangente nicht definiert ist; Extrem $\arctan m + k\pi$ ist mit $\geq$ oder $\leq$ enthalten. Zum Beispiel seit $\arctan 1 = \dfrac{\pi}{4}$,
$$
\tan x \geq 1 \iff \frac{\pi}{4} + k\pi \leq x < \frac{\pi}{2} + k\pi .
$$

::grafico{f="tan(x);1" punti="0.7854,1,pieno;3.927,1,pieno" asintoti="x=1.5708;x=4.7124" xmin=-1.6 xmax=4.8 ymin=-4 ymax=4 legenda="y = \tan x;y = 1" titolo="Der Tangensgraph liegt über der Geraden $y = 1$ von $\dfrac{\pi}{4}$ bis zur Asymptote $x = \dfrac{\pi}{2}$. Dies wiederholt sich nach jeder Periode $\pi$"}

:::

:::osservazione{#disequazioni-cotangente titolo="Kotangensungleichungen"}
Kotangens hat einen Zeitraum von $\pi$, ist für $x \neq k\pi$ definiert und ist **verringert** auf jedem Intervall von $(k\pi, \pi + k\pi)$. $\gamma$ der Winkel in $(0, \pi)$ sein, für die $\cot \gamma = m$. $\cot x > m$ hält für $k\pi < x < \gamma + k\pi$, $\cot x < m$ für $\gamma + k\pi < x < \pi + k\pi$. Zum Beispiel $\cot \dfrac{\pi}{4} = 1$, so dass die Lösungen von $\cot x > 1$ $k\pi < x < \dfrac{\pi}{4} + k\pi$ sind.
:::

## Transformiertes Argument und Lösungen in einem Intervall

:::teorema{#argomento-trasformato titolo="Ungleichungen mit transformiertem Argument"}
Eine Ungleichung wie $\sin(ax + b) > m$, mit $a \neq 0$, löst sich in zwei Schritten. Es stellt sich $t = ax + b$ und löst die elementare Ungleichung $\sin t > m$; dann ersetzt es $ax + b$ anstelle von $t$ und erhält $x$ aus den Ungleichungen, die es erreicht. Die Zeit im Vergleich zu $x$ wird $\dfrac{2\pi}{|a|}$ für Sinus und Kosinus und $\dfrac{\pi}{|a|}$ für Tangente.

Zum Beispiel, um $\cos\left( 2x - \dfrac{\pi}{3} \right) \leq \dfrac{1}{2}$ zu lösen, setzen Sie $t = 2x - \dfrac{\pi}{3}$. Die Ungleichung $\cos t \leq \dfrac{1}{2}$ hat Lösungen $\dfrac{\pi}{3} + 2k\pi \leq t \leq \dfrac{5\pi}{3} + 2k\pi$, so
$$
\begin{aligned}
\frac{\pi}{3} + 2k\pi \leq 2x - \frac{\pi}{3} \leq \frac{5\pi}{3} + 2k\pi
&\iff \frac{2\pi}{3} + 2k\pi \leq 2x \leq 2\pi + 2k\pi \\[6pt]
&\iff \frac{\pi}{3} + k\pi \leq x \leq \pi + k\pi .
\end{aligned}
$$
Der erste Schritt fügt $\dfrac{\pi}{3}$ zu allen drei Teilen hinzu, der zweite Teil wird durch $2$ geteilt. Der Zeitraum $2k\pi$ ist auch durch $2$ geteilt, und $k\pi$ wird.
:::

:::attenzione
Wenn der Koeffizient $x$ negativ ist, wird die Ungleichung umgekehrt, wenn wir mit einer negativen Zahl multiplizieren. Für $\sin\left( \dfrac{\pi}{3} - x \right) \geq 0$ gilt
$$
\begin{aligned}
2k\pi \leq \frac{\pi}{3} - x \leq \pi + 2k\pi
&\iff -\frac{\pi}{3} + 2k\pi \leq -x \leq \frac{2\pi}{3} + 2k\pi \\[6pt]
&\iff -\frac{2\pi}{3} - 2k\pi \leq x \leq \frac{\pi}{3} - 2k\pi .
\end{aligned}
$$
Da $k$ Bereiche über alle $\mathbb{Z}$ liegen, reicht die ganze Zahl $-k$ auch über alle $\mathbb{Z}$ und die Lösungen können als $-\dfrac{2\pi}{3} + 2k\pi \leq x \leq \dfrac{\pi}{3} + 2k\pi$ geschrieben werden. Für $x = 0$ wird $\sin\dfrac{\pi}{3} > 0$ erreicht, und $0$ gehört zum Bereich mit $k = 0$.
:::

:::teorema{#soluzioni-intervallo titolo="Lösungen in einem vorgegebenen Intervall"}
Wenn Lösungen in einem Intervall $[p, q]$ benötigt werden, schreiben Sie die Lösungen zunächst auf $\mathbb{R}$ und geben dann $k$ die Integerwerte an, für die die resultierenden Intervalle $[p, q]$ überlappen. Die Lösungen sind die Schnittpunkte dieser Intervalle mit $[p, q]$.

Für die Ungleichung $\cos\left( 2x - \dfrac{\pi}{3} \right) \leq \dfrac{1}{2}$ auf dem Intervall $[0, 2\pi]$ sind drei Werte von $k$ erforderlich:

- für $k = -1$ erhalten wir $\left[ -\dfrac{2\pi}{3}, 0 \right]$, dessen einziger Punkt mit $[0, 2\pi]$ $0$ gemeinsam ist;
- für $k = 0$ erhalten wir $\left[ \dfrac{\pi}{3}, \pi \right]$;
- für $k = 1$ erhalten wir $\left[ \dfrac{4\pi}{3}, 2\pi \right]$.

Die Lösungen in $[0, 2\pi]$ sind daher $x = 0$, $\dfrac{\pi}{3} \leq x \leq \pi$ und $\dfrac{4\pi}{3} \leq x \leq 2\pi$. Der Punkt $x = 0$ ist eine Lösung, weil $\cos\left( -\dfrac{\pi}{3} \right) = \dfrac{1}{2}$.

::grafico{f="cos(2*x-pi/3);0.5" area="0.5;cos(2*x-pi/3);1.0472;3.1416|0.5;cos(2*x-pi/3);4.1888;6.2832" punti="0,0.5,pieno;1.0472,0.5,pieno;3.1416,0.5,pieno;4.1888,0.5,pieno;6.2832,0.5,pieno" xmin=-0.5 xmax=7 ymin=-1.5 ymax=1.5 legenda="y = \cos\left( 2x - \dfrac{\pi}{3} \right);y = \dfrac{1}{2}" titolo="Im Intervall $[0, 2\pi]$ liegt der Graph von $\cos\left( 2x - \dfrac{\pi}{3} \right)$ unter der Geraden $y = \dfrac{1}{2}$ oder berührt sie bei $x = 0$, für $\dfrac{\pi}{3} \leq x \leq \pi$ und für $\dfrac{4\pi}{3} \leq x \leq 2\pi$"}

:::

## Ungleichungen auf elementare Ungleichungen zurückführen

:::teorema{#disequazioni-sostituzione titolo="Ungleichungen mit einer einzigen trigonometrischen Funktion"}
Wenn in einer Ungleichung nur eine trigonometrische Funktion des gleichen Arguments erscheint, z. B. nur $\sin x$, dann wird $t = \sin x$ gesetzt und eine algebraische Ungleichung in der Variable $t$ erzielt. Diese Ungleichung löst sich, dann kehrt man mit den elementaren Ungleichungen zur Variable $x$ zurück und verbindet die gefundenen Lösungen. Mit $t = \sin x$ oder $t = \cos x$ die nützlichen Werte von $t$ Nur die von $[-1, 1]$; mit $t = \tan x$ Alle reellen Werte sind möglich.

$2\cos^2 x - \cos x - 1 \leq 0$ wird zum Beispiel mit $t = \cos x$,
$$
2t^2 - t - 1 \leq 0 \iff (2t + 1)(t - 1) \leq 0 \iff -\frac{1}{2} \leq t \leq 1 .
$$
Die Bedingung $\cos x \leq 1$ hält für jeden $x$, also bleibt das $\cos x \geq -\dfrac{1}{2}$, das heißt,
$$
-\frac{2\pi}{3} + 2k\pi \leq x \leq \frac{2\pi}{3} + 2k\pi .
$$

::grafico{curve="cos(t),sin(t),-2.0944,2.0944;cos(t),sin(t),2.0944,4.1888;-0.5,t,-1.35,1.35" punti="-0.5,0.866,pieno,2π/3;-0.5,-0.866,pieno,−2π/3" etichette="-0.45,1.3,x = −1/2" xmin=-1.6 xmax=1.6 ymin=-1.4 ymax=1.4 uguale=1 legenda=0 titolo="Die Lösungen von $2\cos^2 x - \cos x - 1 \leq 0$ entsprechen den Punkten mit der Abszissenbedingung $\cos x \geq -\dfrac{1}{2}$, also dem durchgezogenen Bogen von $-\dfrac{2\pi}{3}$ bis $\dfrac{2\pi}{3}$"}

:::

:::esempio{titolo="Eine Ungleichung mit Doppelwinkelformeln umformen"}
Die Ungleichung ist $\cos 2x + 3\cos x + 2 \geq 0$. Die Ungleichung enthält zwei verschiedene Argumente, $2x$ und $x$. Die im Thema trigonometrische Identitäten abgeleitete Doppelwinkel-Identität $\cos 2x = 2\cos^2 x - 1$ gibt eine Ungleichung, die nur $\cos x$ umfasst:
$$
2\cos^2 x + 3\cos x + 1 \geq 0 .
$$
Mit $t = \cos x$ hat das Trinom $2t^2 + 3t + 1 = (2t + 1)(t + 1)$ Wurzeln $-1$ und $-\dfrac{1}{2}$ und sein Graph öffnet sich nach oben, so dass es größer oder gleich $0$ für $t \leq -1$ oder $t \geq -\dfrac{1}{2}$ ist. Da $\cos x \geq -1$ für jeden $x$ entspricht die Bedingung $\cos x \leq -1$ $\cos x = -1$, d.h. $x = \pi + 2k\pi$. Die Bedingung $\cos x \geq -\dfrac{1}{2}$ gibt $-\dfrac{2\pi}{3} + 2k\pi \leq x \leq \dfrac{2\pi}{3} + 2k\pi$. Die Lösung ist daher
$$
-\frac{2\pi}{3} + 2k\pi \leq x \leq \frac{2\pi}{3} + 2k\pi \quad \text{oder} \quad x = \pi + 2k\pi .
$$
Für $x = \pi$ ist die linke Seite $1 - 3 + 2 = 0$, also sind die Punkte $x = \pi + 2k\pi$ Lösungen. Da es keine anderen Lösungen in dieser Nähe gibt, werden sie **isolierte Lösungen** genannt.
:::

:::attenzione
Die Trennung beider Seiten durch einen Ausdruck mit $x$ ändert die Lösung, wenn dieser Ausdruck negativ oder Null sein kann. So würde beispielsweise die Division von $\sin^2 x > \sin x$ durch $\sin x$ $\sin x > 1$ ergeben, die keine Lösungen hat. Doch die ursprüngliche Ungleichung hat Lösungen, denn für $x = \dfrac{3\pi}{2}$ haben wir $\sin^2 x = 1 > -1 = \sin x$. Alle Terme auf die linke Seite und den Faktor verschieben:
$$
\sin x\,(\sin x - 1) > 0 .
$$
Der Faktor $\sin x - 1$ ist negativ für $x \neq \dfrac{\pi}{2} + 2k\pi$, also ist das Produkt positiv, wenn $\sin x < 0$, das heißt für $\pi + 2k\pi < x < 2\pi + 2k\pi$.
:::

## Lineare Ungleichungen in Sinus und Kosinus

:::definizione{#disequazioni-lineari titolo="Lineare Ungleichung in Sinus und Kosinus"}
Eine **Lineargleichung** in Sinus und Kosinus hat die Form
$$
a\sin x + b\cos x + c > 0 ,
$$
oder die gleiche Form mit $<$, $\geq$ oder $\leq$, wobei $a$, $b$, $c$ reelle Zahlen mit $a \neq 0$ und $b \neq 0$ sind. Der Name spiegelt die Tatsache wider, dass $\sin x$ und $\cos x$ der ersten Macht erscheinen. $\sin x + \sqrt{3}\cos x > 1$ ist zum Beispiel linear mit $a = 1$, $b = \sqrt{3}$ und $c = -1$. Lineare Ungleichungen können mit Hilfe der Hilfs-Winkel-Methode, der grafischen Methode oder der Tangenten-Halbwinkel-Formeln gelöst werden.
:::

:::richiamo{titolo="Hilfswinkelformel"}
$a$ und $b$ sind reelle Zahlen, die nicht beide Null sind, und $r = \sqrt{a^2 + b^2}$. Dann gibt es einen Winkel $\varphi$ mit $\cos\varphi = \dfrac{a}{r}$ und $\sin\varphi = \dfrac{b}{r}$, und für jeden echten $x$,
$$
a\sin x + b\cos x = r\sin(x + \varphi) .
$$
:::

:::teorema{#metodo-angolo-aggiunto titolo="Hilfswinkelmethode"}
Durch die Hilfs-Winkel-Identität wird die Ungleichung $a\sin x + b\cos x + c > 0$ $r\sin(x + \varphi) > -c$. Da $r > 0$, Teilung durch $r$ erhält die Richtung der Ungleichung, und wir erhalten die grundlegende Ungleichung mit einem transformierten Argument
$$
\sin(x + \varphi) > -\frac{c}{r} .
$$
Für $\sin x + \sqrt{3}\cos x > 1$ haben wir $r = \sqrt{1 + 3} = 2$, $\cos\varphi = \dfrac{1}{2}$ und $\sin\varphi = \dfrac{\sqrt{3}}{2}$, also $\varphi = \dfrac{\pi}{3}$ und
$$
2\sin\left( x + \frac{\pi}{3} \right) > 1 \iff \sin\left( x + \frac{\pi}{3} \right) > \frac{1}{2} .
$$
Das Argument $x + \dfrac{\pi}{3}$ muss zwischen $\dfrac{\pi}{6} + 2k\pi$ und $\dfrac{5\pi}{6} + 2k\pi$ liegen, wobei $\dfrac{\pi}{3}$ von der
$$
-\frac{\pi}{6} + 2k\pi < x < \frac{\pi}{2} + 2k\pi .
$$
:::

:::teorema{#metodo-grafico-lineari titolo="Grafische Methode"}
$X = \cos x$ und $Y = \sin x$. Der Punkt $(X, Y)$ ist der Punkt auf dem Einheitskreis entsprechend dem Winkel $x$, so dass er $X^2 + Y^2 = 1$ erfüllt. Die Ungleichung $a\sin x + b\cos x + c > 0$ wird $aY + bX + c > 0$, die in der $XY$er-Ebene eine Halbebene beschreibt, die von der Geraden $aY + bX + c = 0$ begrenzt wird. Die Lösungen sind die Winkel, deren Punkte auf dem Kreis *und* in der Halbebene liegen:
$$
\begin{cases}
aY + bX + c > 0 \\[4pt]
X^2 + Y^2 = 1
\end{cases}
$$
Für $\sin x + \sqrt{3}\cos x > 1$ ist die Gerade $Y = 1 - \sqrt{3}X$. Die Substitution der Umfänggleichung ergibt $X^2 + \left( 1 - \sqrt{3}X \right)^2 = 1$, das heißt $4X^2 - 2\sqrt{3}X = 0$, das die Lösungen $X = 0$ und $X = \dfrac{\sqrt{3}}{2}$ hat. Die Gerade schneidet dann den Umfang in den Punkten $(0, 1)$ und $\left( \dfrac{\sqrt{3}}{2}, -\dfrac{1}{2} \right)$ zusammen mit den Winkeln $\dfrac{\pi}{2}$ und $-\dfrac{\pi}{6}$. Der Ursprung erfüllt nicht $Y + \sqrt{3}X > 1$, so dass die Halbebene ist, was *nicht* enthält den Ursprung, und der Bogen Lösung ist $-\dfrac{\pi}{6}$ bis $\dfrac{\pi}{2}$, die $(1, 0)$. Das Ergebnis entspricht dem der Methode des hinzugefügten Winkels.

::grafico{curve="cos(t),sin(t),-0.5236,1.5708;cos(t),sin(t),1.5708,5.7596;t,1-1.7321*t,-0.25,1.3" punti="0,1,vuoto,π/2;0.866,-0.5,vuoto,−π/6" etichette="0.75,0.35,Y = 1 − √3 X" nomi="X,Y" xmin=-1.6 xmax=1.6 ymin=-1.4 ymax=1.5 uguale=1 legenda=0 titolo="Die Gerade $Y = 1 - \sqrt{3}X$ schneidet den Kreis bei den Winkeln $-\dfrac{\pi}{6}$ und $\dfrac{\pi}{2}$. Der durchgezogene Bogen liegt in der Halbebene $Y + \sqrt{3}X > 1$"}

:::

:::osservazione{#metodo-parametriche titolo="Verfahren mit Parameterformeln"}
Für $x \neq \pi + 2k\pi$ können wir $t = \tan\dfrac{x}{2}$ einstellen und die Tangenten Halbwinkelformeln verwenden
$$
\sin x = \frac{2t}{1 + t^2} ,
\qquad
\cos x = \frac{1 - t^2}{1 + t^2} .
$$
Die Ungleichung wird im Jahre $t$ zu einer rationalen Ungleichung. Die Werte $x = \pi + 2k\pi$, die durch die Substitution ausgeschlossen sind, müssen in der ursprünglichen Ungleichung gesondert überprüft werden. Für $\sin x + \cos x > 1$ multiplizieren Sie beide Seiten mit $1 + t^2$, was positiv ist, um
$$
2t + 1 - t^2 > 1 + t^2 \iff 2t\,(1 - t) > 0 \iff 0 < t < 1 .
$$
Die Bedingung $0 < \tan\dfrac{x}{2} < 1$ gibt $k\pi < \dfrac{x}{2} < \dfrac{\pi}{4} + k\pi$, das heißt $2k\pi < x < \dfrac{\pi}{2} + 2k\pi$. Für $x = \pi$ haben wir $\sin\pi + \cos\pi = -1$, das nicht größer als $1$ ist, also sind die ausgeschlossenen Werte keine Lösungen.
:::

## Homogene Ungleichungen

:::definizione{#disequazioni-omogenee titolo="Homogene quadratische Ungleichung"}
Eine **gleichende Ungleichung zweiten Grades** in Sinus und Kosinus hat die Form
$$
a\sin^2 x + b\sin x\cos x + c\cos^2 x > 0 ,
$$
oder die gleiche Form mit $<$, $\geq$, oder $\leq$. Jeder Semester hat insgesamt $2$ Grad in $\sin x$ und $\cos x$. $\sin^2 x - (1 + \sqrt{3})\sin x\cos x + \sqrt{3}\cos^2 x < 0$ ist beispielsweise mit $a = 1$, $b = -(1 + \sqrt{3})$ und $c = \sqrt{3}$ homogen.
:::

::::teorema{#risoluzione-omogenee titolo="Lösung homogener Ungleichungen"}
Für Werte von $x$ mit $\cos x \neq 0$ entspricht die Ungleichung $a\sin^2 x + b\sin x\cos x + c\cos^2 x > 0$
$$
a\tan^2 x + b\tan x + c > 0 .
$$
Für Werte von $x$ mit $\cos x = 0$, d.h. für $x = \dfrac{\pi}{2} + k\pi$, entspricht die linke Seite $a$, also sind diese Werte Lösungen, wenn und nur wenn $a > 0$.

Im Beispiel $\sin^2 x - (1 + \sqrt{3})\sin x\cos x + \sqrt{3}\cos^2 x < 0$ erhalten wir mit $t = \tan x$,
$$
t^2 - (1 + \sqrt{3})\,t + \sqrt{3} < 0 \iff (t - 1)(t - \sqrt{3}) < 0 \iff 1 < t < \sqrt{3} .
$$
Also gilt $\dfrac{\pi}{4} + k\pi < x < \dfrac{\pi}{3} + k\pi$. Für $x = \dfrac{\pi}{2} + k\pi$ ergibt die linke Seite $a = 1$, was nicht negativ ist, so dass diese Werte nicht hinzugefügt werden.

:::dimostrazione
Die Idee ist, durch $\cos^2 x$ zu teilen, was positiv ist, wenn $\cos x \neq 0$. Sowohl $\cos x \neq 0$. Dann bleibt $\cos^2 x > 0$, und die Division beider Seiten durch eine positive Zahl, die Richtung der Ungleichung erhalten. Da $\dfrac{\sin^2 x}{\cos^2 x} = \tan^2 x$ und $\dfrac{\sin x\cos x}{\cos^2 x} = \tan x$ erreicht man $a\tan^2 x + b\tan x + c > 0$. Jetzt angenommen $\cos x = 0$. Dann $\sin^2 x = 1 - \cos^2 x = 1$, und die linke Seite reduziert sich auf $a \cdot 1 + b \cdot 0 + c \cdot 0 = a$.
:::
::::

:::esempio{titolo="Homogene Ungleichung mit einem verschwindenden Koeffizienten"}
Lösen $\sin x\cos x + \cos^2 x \leq 0$, die mit $a = 0$ homogen ist. Für $\cos x \neq 0$, dividieren Sie durch $\cos^2 x > 0$, um $\tan x + 1 \leq 0$ zu erhalten, das heißt, $\tan x \leq -1$, was $-\dfrac{\pi}{2} + k\pi < x \leq -\dfrac{\pi}{4} + k\pi$ ergibt. Für $\cos x = 0$ ist die linke Seite $a = 0$ und $0 \leq 0$ wahr, so dass die Werte $x = -\dfrac{\pi}{2} + k\pi$ auch Lösungen sind. Die Vereinigung der beiden Teile gibt
$$
-\frac{\pi}{2} + k\pi \leq x \leq -\frac{\pi}{4} + k\pi .
$$
Das gleiche Ergebnis ergibt sich aus der Faktorisierung $\cos x\,(\sin x + \cos x) \leq 0$.
:::

:::teorema{#riconducibili-omogenee titolo="Ungleichungen, die sich auf homogene Ungleichungen zurückführen lassen"}
Eine Ungleichung der Form $a\sin^2 x + b\sin x\cos x + c\cos^2 x > d$, mit $d \neq 0$, wird homogen, wenn das konstante Glied als $d = d\,(\sin^2 x + \cos^2 x)$ von der Pythagorean Identität geschrieben wird. Zum Beispiel
$$
\sin^2 x + 2\sin x\cos x + 3\cos^2 x > 2
$$
wird $\sin^2 x + 2\sin x\cos x + 3\cos^2 x - 2\sin^2 x - 2\cos^2 x > 0$, das heißt,
$$
-\sin^2 x + 2\sin x\cos x + \cos^2 x > 0 .
$$
Für $\cos x \neq 0$ ergibt sich $-t^2 + 2t + 1 > 0$ mit $t = \tan x$, das heißt $t^2 - 2t - 1 < 0$, das für $1 - \sqrt{2} < t < 1 + \sqrt{2}$ gilt. Da $\tan\dfrac{\pi}{8} = \sqrt{2} - 1$ und $\tan\dfrac{3\pi}{8} = \sqrt{2} + 1$, Werte, die mit den Halbwinkel-Identitäten erhalten, haben wir
$$
-\frac{\pi}{8} + k\pi < x < \frac{3\pi}{8} + k\pi .
$$
Für $\cos x = 0$ ergibt die linke Seite der homogenen Form $a = -1$, was nicht positiv ist, so dass es keine weiteren Lösungen zu hinzufügen gibt.
:::

:::osservazione
Eine homogene Ungleichung kann auch mit den Doppelformeln gelöst werden, die sie in eine lineare Ungleichung im Winkel $2x$ verwandeln. Da $\cos^2 x - \sin^2 x = \cos 2x$ und $2\sin x\cos x = \sin 2x$, wird die Ungleichung im vorhergehenden Beispiel $\cos 2x + \sin 2x > 0$, d.h. $\sqrt{2}\sin\left( 2x + \dfrac{\pi}{4} \right) > 0$ durch die Hilfs-Winkel-Methode. Die Lösungen $0 + 2k\pi < 2x + \dfrac{\pi}{4} < \pi + 2k\pi$ geben wieder $-\dfrac{\pi}{8} + k\pi < x < \dfrac{3\pi}{8} + k\pi$.
:::

## Produkt- und Bruchungleichungen

:::teorema{#segno-prodotto-quoziente titolo="Vorzeichen eines Produkts oder Quotienten untersuchen"}
Eine Ungleichung **Produkt**hat die Form $f_1(x) \cdot f_2(x) \cdots f_n(x) > 0$, eine Ungleichung**Bruch** hat die Form $\dfrac{N(x)}{D(x)} > 0$ oder die gleichen Formen mit $<$, $\geq$ oder $\leq$. Durch die Zeichenregeln hängt das Zeichen eines Produkts oder Quotients von den Zeichen seiner Faktoren ab. Die Methode ist wie folgt.

- Wählen Sie ein Intervall, dessen Länge eine gemeinsame Periode aller Faktoren, in der Regel $[0, 2\pi)$ entspricht.
- Bestimmen Sie das Vorzeichen jedes Faktors in diesem Intervall, indem Sie die grundlegende Ungleichung $f_i(x) > 0$ lösen und ihre Nullen markieren.
- Die Zeichen in einem **Zeichendiagramm** aufzeichnen und das Vorzeichen des Produkts oder Quotient auf jedem Intervall bestimmen.
- Wählen Sie die benötigten Intervalle und fügen Sie ganze Vielfache des Zeitraums hinzu. Nullen des Nenners sind immer ausgeschlossen.

Für $\cos x\,\big( 2\sin x - \sqrt{3} \big) > 0$ beträgt die übliche Periode $2\pi$. Der Faktor $2\sin x - \sqrt{3}$ ist positiv für $\dfrac{\pi}{3} < x < \dfrac{2\pi}{3}$ und der Faktor $\cos x$ für $0 \leq x < \dfrac{\pi}{2}$ und $\dfrac{3\pi}{2} < x < 2\pi$. Das Zeichendiagramm in $[0, 2\pi)$ ist

| | $\left( 0, \dfrac{\pi}{3} \right)$ | $\left( \dfrac{\pi}{3}, \dfrac{\pi}{2} \right)$ | $\left( \dfrac{\pi}{2}, \dfrac{2\pi}{3} \right)$ | $\left( \dfrac{2\pi}{3}, \dfrac{3\pi}{2} \right)$ | $\left( \dfrac{3\pi}{2}, 2\pi \right)$ |
| --- | --- | --- | --- | --- | --- |
| $2\sin x - \sqrt{3}$ | $-$ | $+$ | $+$ | $-$ | $-$ |
| $\cos x$ | $+$ | $+$ | $-$ | $-$ | $+$ |
| Produkt | $-$ | $+$ | $-$ | $+$ | $-$ |

Das Produkt ist positiv auf die zweite und vierte Intervalle, so dass die Lösungen sind
$$
\frac{\pi}{3} + 2k\pi < x < \frac{\pi}{2} + 2k\pi \quad \text{oder} \quad \frac{2\pi}{3} + 2k\pi < x < \frac{3\pi}{2} + 2k\pi .
$$

::grafico{assi=0 uguale=1 linee="1.0472,2 2.0944,2;0,1 1.5708,1;4.7124,1 6.2832,1;1.0472,0 1.5708,0;2.0944,0 4.7124,0" segmenti="0,2,1.0472,2;2.0944,2,6.2832,2;1.5708,1,4.7124,1;0,0,1.0472,0;1.5708,0,2.0944,0;4.7124,0,6.2832,0" punti="1.0472,2,pieno;2.0944,2,pieno;1.5708,1,pieno;4.7124,1,pieno;1.0472,0,vuoto;1.5708,0,vuoto;2.0944,0,vuoto;4.7124,0,vuoto" etichette="-1.6,2,2 sin x − √3;-1.6,1,cos x;-1.6,0,prodotto;0,2.6,0;1.0472,2.6,π/3;1.5708,2.6,π/2;2.0944,2.6,2π/3;4.7124,2.6,3π/2;6.2832,2.6,2π;1.5708,2.25,+;0.52,0.25,−;1.31,0.25,+;1.83,0.25,−;3.4,0.25,+;5.5,0.25,−" xmin=-3 xmax=6.6 ymin=-0.5 ymax=2.9 titolo="Vorzeichentabelle von $\cos x\,\big( 2\sin x - \sqrt{3} \big)$ in $[0, 2\pi)$. Die durchgezogene Linie steht für positive, die gestrichelte für negative Werte"}

:::

:::esempio{titolo="Eine Bruchungleichung"}
$\dfrac{1 - 2\sin x}{\sin x} \geq 0$ im Jahre $[0, 2\pi)$ lösen. Der Zähler ist positiv für $\sin x < \dfrac{1}{2}$, d.h. für $0 \leq x < \dfrac{\pi}{6}$ und für $\dfrac{5\pi}{6} < x < 2\pi$ und verschwindet bei $\dfrac{\pi}{6}$ und $\dfrac{5\pi}{6}$. Der Nenner ist positiv für $0 < x < \pi$ und verschwindet bei $0$ und $\pi$, die daher ausgeschlossen sind. Der Quotient ist

- positiv auf $\left( 0, \dfrac{\pi}{6} \right)$ und $\left( \dfrac{5\pi}{6}, \pi \right)$, wobei sowohl Zähler als auch Nenner positiv sind;
- negativ auf $\left( \dfrac{\pi}{6}, \dfrac{5\pi}{6} \right)$, wenn der Zähler negativ und der Nenner positiv ist;
- negativ auf $(\pi, 2\pi)$, wo der Zähler positiv und der Nenner negativ ist.

Die Nullstellen des Zählers, $\dfrac{\pi}{6}$ und $\dfrac{5\pi}{6}$, machen den Quotient gleich $0$ und sind enthalten. Die Lösungen sind daher $0 < x \leq \dfrac{\pi}{6}$ oder $\dfrac{5\pi}{6} \leq x < \pi$, und auf $\mathbb{R}$ fügen wir $2k\pi$ hinzu.
:::

:::attenzione
Die Multiplikation einer rationalen Ungleichung durch den Nenner ändert die Lösung, die gesetzt wird, wenn der Nenner negativ sein kann. Zum Beispiel würde $\dfrac{1 - 2\sin x}{\sin x} \geq 0$ mit $\sin x$ multiplizieren, was $1 - 2\sin x \geq 0$ für $x = \dfrac{3\pi}{2}$ hält. Der Quotient ist für $x = \dfrac{3\pi}{2}$ $\dfrac{1 + 2}{-1} = -3$, also $\dfrac{3\pi}{2}$ *nicht* ist die Lösung.
:::

:::osservazione{#fattori-segno-costante titolo="Faktoren mit konstantem Vorzeichen"}
Ein Faktor, der immer das gleiche Vorzeichen hat, kann aus der Untersuchung des Zeichens entfernt werden, indem die Bedingungen, die es auferlegt. $2 + \cos x \geq 1$ für jeden $x$, also entspricht $\dfrac{\sin x}{2 + \cos x} > 0$ $\sin x > 0$. Der Faktor $1 - \sin x$ ist positiv für $x \neq \dfrac{\pi}{2} + 2k\pi$ und Null für $x = \dfrac{\pi}{2} + 2k\pi$, also $\dfrac{2\cos x + 1}{1 - \sin x} \geq 0$ ist dem System gleichwertig
$$
\begin{cases}
2\cos x + 1 \geq 0 \\[4pt]
x \neq \dfrac{\pi}{2} + 2k\pi
\end{cases}
$$
deren Lösungen $-\dfrac{2\pi}{3} + 2k\pi \leq x \leq \dfrac{2\pi}{3} + 2k\pi$ mit $x \neq \dfrac{\pi}{2} + 2k\pi$ sind.
:::

## Systeme trigonometrischer Ungleichungen

:::definizione{#sistemi-disequazioni titolo="System trigonometrischer Ungleichungen"}
Ein **System** Trigonometrie-Differenzen erfordert $x$, die *alle* Disegutionen zusammen erfüllen. Die Lösungsmenge ist daher der **-Intersektion** der Lösungsmengen der individuellen Ungleichungen. Lösen Sie jede Ungleichung im gleichen Intervall, dessen Länge einer gemeinsamen Periode entspricht, kreuzen Sie die Intervalle und fügen Sie schließlich ganze Vielfache der Periode hinzu.

Betrachten wir zum Beispiel das System
$$
\begin{cases}
2\sin x - 1 > 0 \\[4pt]
\tan x < 1
\end{cases}
$$
Sinus hat die Periode $2\pi$ und Tangente hat die Periode $\pi$, also ist eine gemeinsame Periode $2\pi$, und wir arbeiten in $[0, 2\pi)$. Die erste Ungleichung hat Lösungen $\dfrac{\pi}{6} < x < \dfrac{5\pi}{6}$. Die zweite, wiederholt auf den beiden Zweigen der Tangente in $[0, 2\pi)$, hat Lösungen
$$
0 \leq x < \frac{\pi}{4} , \qquad \frac{\pi}{2} < x < \frac{5\pi}{4} , \qquad \frac{3\pi}{2} < x < 2\pi .
$$
Die gemeinsamen Punkte sind die von $\left( \dfrac{\pi}{6}, \dfrac{\pi}{4} \right)$ und $\left( \dfrac{\pi}{2}, \dfrac{5\pi}{6} \right)$. Die Lösungen des Systems sind daher
$$
\frac{\pi}{6} + 2k\pi < x < \frac{\pi}{4} + 2k\pi \quad \text{oder} \quad \frac{\pi}{2} + 2k\pi < x < \frac{5\pi}{6} + 2k\pi .
$$

::grafico{curve="cos(t),sin(t),0.5236,0.7854;cos(t),sin(t),0.7854,1.5708;t,0.5,-1.4,1.4;cos(t),sin(t),1.5708,2.618;cos(t),sin(t),2.618,6.8068;t,t,-1.1,1.1" punti="0.866,0.5,vuoto,π/6;0.7071,0.7071,vuoto,π/4;0,1,vuoto,π/2;-0.866,0.5,vuoto,5π/6" xmin=-1.6 xmax=1.6 ymin=-1.4 ymax=1.4 uguale=1 legenda=0 titolo="Die Gerade $y = \dfrac{1}{2}$ grenzt die Punkte mit $\sin x > \dfrac{1}{2}$ ab. Die Gerade $y = x$ verläuft durch die Punkte mit $\tan x = 1$. Die durchgezogenen Bögen von $\dfrac{\pi}{6}$ bis $\dfrac{\pi}{4}$ und von $\dfrac{\pi}{2}$ bis $\dfrac{5\pi}{6}$ ergeben die Lösungen des Systems"}

:::

:::osservazione
Um die Lösungen eines Systems zu überprüfen, ersetzen Sie einen Innenwert aus jedem resultierenden Intervall. $x = \dfrac{2\pi}{3}$ gibt im vorhergehenden System $2\sin x - 1 = \sqrt{3} - 1 > 0$ und $\tan x = -\sqrt{3} < 1$ an, so dass es eine Lösung ist. Der Wert $x = \dfrac{\pi}{3}$ gibt $\tan x = \sqrt{3}$, was nicht weniger als $1$ ist, also ist er keine Lösung, obwohl er die erste Ungleichung erfüllt.
:::

## Definitionsbereich trigonometrischer Funktionen

:::teorema{#dominio-funzioni-goniometriche titolo="Definitionsbereich einer trigonometrischen Funktion"}
Die **domain** einer Funktion $y = f(x)$ ist der Wertsatz von $x$, für den der Ausdruck $f(x)$ definiert ist. Für Funktionen, die aus trigonometrischen Funktionen gebildet werden, sind die folgenden Bedingungen gegeben.

- Ein Nenner muss sich von $0$ unterscheiden.
- Der Radikand einer Wurzel des Gleichwertigkeitsindex muss größer oder gleich $0$ sein.
- Das Argument eines Logarithmus muss größer als $0$ sein.
- Das Argument der Tangente muss von $\dfrac{\pi}{2} + k\pi$ abweichen, und das Argument der Kotangens muss von $k\pi$ abweichen.
- Die Argumente von $\arcsin$ und $\arccos$ müssen in $[-1, 1]$ liegen.

Die Bedingungen müssen alle zusammen erfüllt werden, so dass sie in ein System und Domain ist die Menge der Lösungen des Systems. Zum Beispiel existiert die Funktion $f(x) = \sqrt{2\sin x - 1}$, wenn $2\sin x - 1 \geq 0$, d.h. $\sin x \geq \dfrac{1}{2}$, dann ist ihre Domain
$$
\frac{\pi}{6} + 2k\pi \leq x \leq \frac{5\pi}{6} + 2k\pi .
$$

::grafico{f="sqrt(2*sin(x)-1);sin(x)" punti="0.5236,0,pieno;2.618,0,pieno" segmenti="0.5236,0,0.5236,0.5;2.618,0,2.618,0.5" xmin=-0.5 xmax=6.6 ymin=-1.5 ymax=1.5 legenda="y = \sqrt{2\sin x - 1};y = \sin x" titolo="In $[0, 2\pi]$ ist die Funktion $\sqrt{2\sin x - 1}$ nur dort definiert, wo $\sin x \geq \dfrac{1}{2}$ gilt, also für $\dfrac{\pi}{6} \leq x \leq \dfrac{5\pi}{6}$"}

:::

:::esempio{titolo="Definitionsbereiche mit Logarithmen und Brüchen"}
Die Funktion $g(x) = \ln(\tan x)$ wird definiert, wenn der Tangens definiert und positiv ist. Das System
$$
\begin{cases}
x \neq \dfrac{\pi}{2} + k\pi \\[4pt]
\tan x > 0
\end{cases}
$$
hat Lösungen $k\pi < x < \dfrac{\pi}{2} + k\pi$, weil auf jedem Zweig die Tangente zwischen seinem Null $k\pi$ und der Asymptote $\dfrac{\pi}{2} + k\pi$ positiv ist.

Die Funktion $h(x) = \dfrac{\sqrt{\cos x}}{2\sin x - 1}$ erfordert einen nicht negativen Radikand und einen Nenner von nicht Null:
$$
\begin{cases}
\cos x \geq 0 \\[4pt]
2\sin x - 1 \neq 0
\end{cases}
$$
Im Intervall $\left[ -\dfrac{\pi}{2}, \dfrac{3\pi}{2} \right)$ ergibt die erste Bedingung $-\dfrac{\pi}{2} \leq x \leq \dfrac{\pi}{2}$. Der zweite schließt $\dfrac{\pi}{6}$ und $\dfrac{5\pi}{6}$ aus, und von diesen beiden Werten liegt nur $\dfrac{\pi}{6}$ im erhaltenen Intervall. Der Bereich ist daher
$$
-\frac{\pi}{2} + 2k\pi \leq x < \frac{\pi}{6} + 2k\pi \quad \text{oder} \quad \frac{\pi}{6} + 2k\pi < x \leq \frac{\pi}{2} + 2k\pi .
$$
:::
