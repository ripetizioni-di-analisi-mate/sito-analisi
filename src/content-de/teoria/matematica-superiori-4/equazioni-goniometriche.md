---
titolo: "Trigonometrische Gleichungen"
sommario: "Gleichungen mit Sinus, Kosinus und Tangens lösen. Von elementaren Gleichungen am Einheitskreis geht es zu rückführbaren, linearen und homogenen Gleichungen. Die Lösungen werden auf der ganzen reellen Achse oder in einem vorgegebenen Intervall angegeben."
---

## Trigonometrische Gleichungen und ihre Lösungen

:::definizione{#equazione-goniometrica titolo="Trigonometrische Gleichung"}
In einer **trigonometrischen Gleichung** steht die Unbekannte $x$ im Argument mindestens einer trigonometrischen Funktion, also in einem Sinus, Kosinus, Tangens oder Kotangens. Beispiele dafür sind die Gleichungen
$$
2\sin x = 1 ,
\qquad
\cos (2x) = \cos x ,
\qquad
\tan^2 x - 3 = 0 .
$$
Eine **Lösung** ist eine reelle Zahl, die zur Domäne aller Gleichungsausdrücke gehört und die, ersetzt durch $x$, die beiden Mitglieder gleich macht. Der Punkt $\dfrac{\pi}{6}$ ist eine Lösung von $2\sin x = 1$, weil $2 \sin \dfrac{\pi}{6} = 2 \cdot \dfrac{1}{2} = 1$. Die Zahl $\dfrac{\pi}{3}$ ist dagegen keine Lösung, weil $2\sin\dfrac{\pi}{3} = \sqrt{3}$ und $\sqrt{3} \neq 1$.

Wenn eine Gleichung eine Tangente oder einen Bruch enthält, schreiben Sie zuerst die **domain Einschränkungen** auf. Die Gleichung $\tan x = 2\sin x$ erfordert $\cos x \neq 0$, das heißt $x \neq \dfrac{\pi}{2} + k\pi$, weil die Tangente an diesen Punkten nicht definiert ist.
:::

:::osservazione{#soluzioni-periodiche titolo="Unendlich viele Lösungen und Periodizität"}
Die Sinus- und Kosinuszeit beträgt $2\pi$, die Tangente $\pi$. Wenn $x_0$ $2\sin x = 1$ löst, dann $x_0 + 2\pi$, $x_0 + 4\pi$ und $x_0 - 2\pi$ lösen es auch, da Sinus an allen diesen Punkten den gleichen Wert nimmt. Eine Trigonometriegleichung, die eine Lösung hat, hat daher unendlich viele.

Um sie alle zusammen zu schreiben, verwenden Sie eine ganze Zahl $k$, die positiv, negativ oder Null sein kann, und schreiben Sie $k \in \mathbb{Z}$. Die Lösungen von $2\sin x = 1$ erhalten aus $\dfrac{\pi}{6}$ sind
$$
x = \frac{\pi}{6} + 2k\pi , \qquad k \in \mathbb{Z} .
$$
Das Einstellen $k = 0$ gibt $\dfrac{\pi}{6}$, das Einstellen $k = 1$ gibt $\dfrac{13\pi}{6}$, und das Einstellen $k = -1$ gibt $-\dfrac{11\pi}{6}$. Ein Ausdruck dieser Art wird als **Familie der Lösungen**bezeichnet, und alle Familien zusammen geben die**allgemeine Lösung** der Gleichung. In diesem Thema bezeichnet $k$ eine beliebige Ganzzahl.
:::

:::richiamo{titolo="Umkehrfunktionen der trigonometrischen Funktionen"}
Für $-1 \leq m \leq 1$:
$$
\arcsin m \in \left[ -\frac{\pi}{2}, \frac{\pi}{2} \right] \text{ und } \sin(\arcsin m) = m ,
\qquad
\arccos m \in [0, \pi] \text{ und } \cos(\arccos m) = m .
$$
Für jeden echten $m$:
$$
\arctan m \in \left( -\frac{\pi}{2}, \frac{\pi}{2} \right) \text{ und } \tan(\arctan m) = m .
$$
:::

## Elementare Sinusgleichungen

::::teorema{#equazione-seno titolo="Elementare Gleichung sin x = m"}
$m$ ist eine reelle Zahl.
- Wenn $m < -1$ oder $m > 1$, die Gleichung $\sin x = m$ **keine Lösungen** hat.
- Wenn $-1 \leq m \leq 1$, Platz $\alpha = \arcsin m$, Lösungen sind
$$
x = \alpha + 2k\pi
\qquad \text{oder} \qquad
x = \pi - \alpha + 2k\pi ,
\qquad k \in \mathbb{Z} .
$$

Das Theorem gibt eine zweistufige Lösung. Finden Sie einen Winkel $\alpha$, dessen Sinus $m$ ist, dann schreiben Sie die beiden Lösungsfamilien auf. Für $\sin x = \dfrac{1}{2}$ haben wir $\alpha = \dfrac{\pi}{6}$, also sind die Lösungen $x = \dfrac{\pi}{6} + 2k\pi$ oder $x = \dfrac{5\pi}{6} + 2k\pi$, seit $\pi - \dfrac{\pi}{6} = \dfrac{5\pi}{6}$.

::grafico{curve="cos(t),sin(t),0,6.29" vettori="0,0,0.866,0.5,P₁;0,0,-0.866,0.5,P₂" segmenti="-1.4,0.5,1.4,0.5;0.866,0,0.866,0.5;-0.866,0,-0.866,0.5" punti="0.866,0.5,pieno;-0.866,0.5,pieno" xmin=-1.5 xmax=1.5 ymin=-1.5 ymax=1.5 uguale=1 legenda=0 titolo="Die Gerade $y = \dfrac{1}{2}$ schneidet den Einheitskreis in $P_1$ beim Winkel $\dfrac{\pi}{6}$ und in $P_2$ beim Winkel $\dfrac{5\pi}{6}$. Das sind die beiden Punkte mit dem Sinuswert $\dfrac{1}{2}$"}

:::dimostrazione
Die Idee ist, die Gleichung auf dem Einheitskreis zu interpretieren, wo der Sinus eines Winkels die vertikalen Koordinaten des entsprechenden Punktes ist. $\sin x = m$ zu lösen bedeutet also, die Punkte auf dem Kreis zu finden, dessen vertikale Koordinaten $m$ sind, d.h. die Schnittpunkte des Kreises $X^2 + Y^2 = 1$ und die horizontale Gerade $Y = m$.

Wenn $|m| > 1$, die Gerade $Y = m$ außerhalb des Streifens $-1 \leq Y \leq 1$ liegt, der den Kreis enthält, so hat sie keine Punkte im gleichen mit dem Kreis und die Gleichung hat keine Lösungen.

Wenn $|m| \leq 1$, der Winkel $\alpha = \arcsin m$ hat Sinus $m$, so liegt der Punkt $P_1 = (\cos\alpha, \sin\alpha)$ auf der Geraden. Der Punkt $P_2$, die Reflexion von $P_1$ über die $y$-Achse, hat die gleiche vertikale Koordinaten und entspricht dem Winkel $\pi - \alpha$, seit $\sin(\pi - \alpha) = \sin\alpha$ durch die Identität für zusätzliche Winkel. Eine horizontale Gerade schneidet den Umfang in die zwei Punkte, so $P_1$ und $P_2$ sind die einzigen Punkte mit $m$ bestellt. Jeder Winkel, dessen Klemmpunkt $P_1$ ist, unterscheidet sich von $\alpha$ durch ein Vielfaches von $2\pi$, und jeder Winkel, dessen Klemmpunkt $P_2$ ist, unterscheidet sich von $\pi - \alpha$ durch ein Vielfaches von $2\pi$. Das gibt den beiden Lösungsfamilien in der Erklärung.
:::
::::

:::esempio{titolo="Eine Gleichung mit einem besonderen Wert"}
Die Ungleichung ist $2\sin x + \sqrt{2} = 0$. Die Isolierung des Sinus ergibt $\sin x = -\dfrac{\sqrt{2}}{2}$, das ist zwischen $-1$ und $1$. Es ist $\alpha = \arcsin\left(-\dfrac{\sqrt{2}}{2}\right) = -\dfrac{\pi}{4}$, also
$$
x = -\frac{\pi}{4} + 2k\pi
\qquad \text{oder} \qquad
x = \pi + \frac{\pi}{4} + 2k\pi = \frac{5\pi}{4} + 2k\pi .
$$
Die erste Familie kann auch als $x = \dfrac{7\pi}{4} + 2k\pi$ geschrieben werden, da $-\dfrac{\pi}{4}$ und $\dfrac{7\pi}{4}$ sich durch $2\pi$ unterscheiden. Im Jahr $[0, 2\pi)$ sind die Lösungen $\dfrac{5\pi}{4}$ und $\dfrac{7\pi}{4}$, der erste im dritten Quadranten und der zweite im vierten, wo Sinus negativ ist.
:::

:::esempio{titolo="Eine Gleichung mit einem weniger geläufigen Wert"}
Die Gleichung $3\sin x = 1$ entspricht $\sin x = \dfrac{1}{3}$. Die Zahl $\dfrac{1}{3}$ liegt zwischen $-1$ und $1$, aber sie ist nicht der Sinus eines speziellen Winkels. Die Lösungen können mit dem inversen Sinus geschrieben werden:
$$
x = \arcsin\frac{1}{3} + 2k\pi
\qquad \text{oder} \qquad
x = \pi - \arcsin\frac{1}{3} + 2k\pi .
$$
Mit dem Heizkörper-Rechner befindet sich $\arcsin\dfrac{1}{3} \approx 0{,}340$, so dass in $[0, 2\pi)$ die Lösungen etwa $0{,}340$ und $2{,}802$ sind. Die Gleichung $3\sin x = 4$ dagegen hat **keine Lösungen**, da sie $\sin x = \dfrac{4}{3}$ und $\dfrac{4}{3} > 1$ entspricht.
:::

:::osservazione{titolo="Ablesen am Graphen"}
Die Lösungen von $\sin x = m$ sind auch die horizontalen Koordinaten der Punkte, wo der Graph von $y = \sin x$ die horizontale Gerade $y = m$ durchschneidet. Die Grafik zeigt die unendlich vielen Lösungen zusammen. Für $m = \dfrac{1}{2}$, aufeinanderfolgende Punkte in jeder Familie sind $2\pi$ auseinander, und die Punkte der beiden Lösungsfamilien wechseln.

::grafico{f="sin(x);0.5" punti="-5.7596,0.5,pieno;-3.6652,0.5,pieno;0.5236,0.5,pieno;2.6180,0.5,pieno;6.8068,0.5,pieno;8.9012,0.5,pieno" xmin=-7 xmax=10 ymin=-1.5 ymax=1.5 legenda="y = \sin x;y = \dfrac{1}{2}" titolo="Der Graph von $\sin x$ schneidet die Gerade $y = \dfrac{1}{2}$ in den Punkten $\dfrac{\pi}{6} + 2k\pi$ und $\dfrac{5\pi}{6} + 2k\pi$. Hier sind diejenigen mit $k = -1, 0, 1$ zu sehen"}

:::

:::teorema{#casi-particolari titolo="Sonderfälle der Sinus- und Kosinusgleichungen"}
Für $m = 0$ und $m = \pm 1$ können die beiden Lösungsfamilien zu einer zusammengefasst werden:
$$
\begin{aligned}
\sin x = 0 &\iff x = k\pi , \\[4pt]
\sin x = 1 &\iff x = \frac{\pi}{2} + 2k\pi , \\[4pt]
\sin x = -1 &\iff x = -\frac{\pi}{2} + 2k\pi , \\[4pt]
\cos x = 0 &\iff x = \frac{\pi}{2} + k\pi , \\[4pt]
\cos x = 1 &\iff x = 2k\pi , \\[4pt]
\cos x = -1 &\iff x = \pi + 2k\pi .
\end{aligned}
$$
Die Formeln folgen dem Theorem auf der elementaren Gleichung. Bei $\sin x = 1$ ist es $\alpha = \dfrac{\pi}{2}$ und $\pi - \alpha = \dfrac{\pi}{2}$, also sind die beiden Lösungsfamilien identisch; auf dem Umfang ist die Gerade $Y = 1$ in Punkt $(0, 1)$ tangent. Für $\sin x = 0$ sind die Lösungsfamilien $2k\pi$ und $\pi + 2k\pi$, d.h. alle gleich und ungerade Vielfachen von $\pi$, die zusammen $k\pi$ bilden. Zum Beispiel gibt es $\sin (3x) = 0$ $3x = k\pi$, also $x = \dfrac{k\pi}{3}$.
:::

## Elementare Kosinus- und Tangensgleichungen

::::teorema{#equazione-coseno titolo="Elementare Gleichung cos x = m"}
$m$ ist eine reelle Zahl.
- Wenn $m < -1$ oder $m > 1$, die Gleichung $\cos x = m$ **keine Lösungen** hat.
- Wenn $-1 \leq m \leq 1$, Platz $\beta = \arccos m$, Lösungen sind
$$
x = \beta + 2k\pi
\qquad \text{oder} \qquad
x = -\beta + 2k\pi ,
\qquad k \in \mathbb{Z} ,
$$
die kurz gesagt als $x = \pm \beta + 2k\pi$ geschrieben werden kann.

Für $\cos x = -\dfrac{1}{2}$ haben wir $\beta = \arccos\left(-\dfrac{1}{2}\right) = \dfrac{2\pi}{3}$, also sind die Lösungen $x = \pm\dfrac{2\pi}{3} + 2k\pi$. Bei $[0, 2\pi)$ ergibt dies $\dfrac{2\pi}{3}$ und $-\dfrac{2\pi}{3} + 2\pi = \dfrac{4\pi}{3}$.

::grafico{curve="cos(t),sin(t),0,6.29" vettori="0,0,-0.5,0.866,P₁;0,0,-0.5,-0.866,P₂" segmenti="-0.5,-1.4,-0.5,1.4" punti="-0.5,0.866,pieno;-0.5,-0.866,pieno" xmin=-1.5 xmax=1.5 ymin=-1.5 ymax=1.5 uguale=1 legenda=0 titolo="Die Gerade $x = -\dfrac{1}{2}$ schneidet den Einheitskreis in $P_1$ beim Winkel $\dfrac{2\pi}{3}$ und in $P_2$ beim Winkel $-\dfrac{2\pi}{3}$. Die Punkte liegen symmetrisch zur $x$-Achse"}

:::dimostrazione
Die Idee ist die gleiche wie für die Sinusgleichung, mit horizontalen Koordinaten anstelle von vertikalen Koordinaten. Der Kosinus eines Winkels ist die horizontalen Koordinaten des entsprechenden Punktes auf dem Einheitskreis, so dass wir die Schnittpunkte des Kreises und die vertikale Gerade $X = m$ suchen.

Wenn $|m| > 1$, die Gerade außerhalb des Kreises liegt und es keine Lösungen gibt. Wenn $|m| \leq 1$, der Winkel $\beta = \arccos m$ hat Kosinus $m$, so liegt der Punkt $P_1 = (\cos\beta, \sin\beta)$ auf der Geraden. Seine Reflexion $P_2$ über die $x$-Achse hat die gleiche horizontale Koordinaten und entspricht dem Winkel $-\beta$, seit $\cos(-\beta) = \cos\beta$ durch die negative Winkelidentität. Die vertikale Gerade schneidet den Kreis höchstens in zwei Punkten, so dass die Lösungen die Winkel sind, deren Klemmpunkte $P_1$ oder $P_2$ sind, das heißt $\beta + 2k\pi$ und $-\beta + 2k\pi$.
:::
::::

:::attenzione
Die zweite Familie für die Kosinusgleichung ist $-\beta + 2k\pi$, während die zweite Familie für die Sinusgleichung $\pi - \alpha + 2k\pi$ ist. Die Vertauschung der beiden Formeln gibt falsche Werte an. Für $\cos x = \dfrac{1}{2}$ würde die Sinusformel $x = \pi - \dfrac{\pi}{3} = \dfrac{2\pi}{3}$ geben, aber $\cos\dfrac{2\pi}{3} = -\dfrac{1}{2}$. Der richtige Wert der zweiten Familie ist $x = -\dfrac{\pi}{3}$, deren Kosinus $\dfrac{1}{2}$ beträgt.
:::

::::teorema{#equazione-tangente titolo="Elementare Gleichung tan x = m"}
Für jede reelle Zahl $m$ sind die Lösungen der Gleichung $\tan x = m$
$$
x = \arctan m + k\pi , \qquad k \in \mathbb{Z} .
$$

Im Gegensatz zu Sinuswerte und Kosinus nimmt Tangente alle reellen Werte an, so gibt es keine Bedingung zu $m$, und nur eine Familie mit $\pi$. Für $\tan x = \sqrt{3}$ gilt $\arctan\sqrt{3} = \dfrac{\pi}{3}$, daher $x = \dfrac{\pi}{3} + k\pi$. $[0, 2\pi)$ sind die Lösungen $\dfrac{\pi}{3}$ und $\dfrac{4\pi}{3}$.

::grafico{curve="cos(t),sin(t),0,6.29" linee="1,-2 1,2" segmenti="-1.155,-2,1.155,2" punti="0.5,0.866,pieno,P₁;-0.5,-0.866,pieno,P₂;1,1.732,pieno,T" xmin=-2 xmax=2 ymin=-2 ymax=2 uguale=1 legenda=0 titolo="Der Punkt $T(1, \sqrt{3})$ liegt auf der Geraden $x = 1$. Die Gerade $OT$ schneidet den Kreis in $P_1$ beim Winkel $\dfrac{\pi}{3}$ und in $P_2$ beim Winkel $\dfrac{4\pi}{3}$. Beide Winkel haben den Tangenswert $\sqrt{3}$"}

:::dimostrazione
Die Idee ist, die Tangente zum Einheitskreis an der Stelle $(1, 0)$, d.h. der Geraden $X = 1$, zu verwenden. Wenn der Punkt $P$, der dem Winkel $x$ entspricht, nicht auf der $y$-Achse liegt, entspricht die Gerade $OP$ der Geraden $X = 1$ bei $T(1, \tan x)$, da die Steigung der Geraden $OP$ $\dfrac{\sin x}{\cos x} = \tan x$ beträgt. $\tan x = m$ zu lösen bedeutet also, die Winkel zu finden, deren Klemmenseiten auf der Geraden durch $O$ und $T(1, m)$ liegen.

Diese Gerade schneidet den Umfang in zwei diametral entgegengesetzte Punkte. Einer der beiden ist der Winkel $\arctan m$, der $m$; der andere ist der Winkel $\arctan m + \pi$. Die Lösungen sind die Winkel, die an einem der beiden Punkte enden, nämlich $\arctan m + 2k\pi$ oder $\arctan m + \pi + 2k\pi$. Die Zahlen der Form $2k\pi$ und $\pi + 2k\pi$ sind zusammen alle ganzen Vielfachen von $\pi$, dann die beiden Lösungsfamilien sammeln sich in $x = \arctan m + k\pi$.
:::
::::

:::osservazione{titolo="Kotangensgleichungen"}
Der Kotangens ist definiert als $\cot x = \dfrac{\cos x}{\sin x}$ für $x \neq k\pi$. Für $m \neq 0$ ist die Gleichung $\cot x = m$ gleich $\tan x = \dfrac{1}{m}$, da wo immer beide Funktionen definiert sind, der Kotangens der Gegenwert der Tangente ist. $\cot x = -1$ entspricht beispielsweise $\tan x = -1$, was $x = -\dfrac{\pi}{4} + k\pi$ ergibt. Für $m = 0$ entspricht die Gleichung $\cot x = 0$ $\cos x = 0$ mit $\sin x \neq 0$, so dass die Lösungen $x = \dfrac{\pi}{2} + k\pi$ sind.
:::

## Gleichungen mit gleichem Sinus, Kosinus oder Tangens

:::teorema{#stesso-seno titolo="Gleichungen der Form sin f(x) = sin g(x)"}
$f(x)$ und $g(x)$ sollen zwei Ausdrücke in der unbekannten $x$ sein, die für die gleichen Werte definiert sind. Die folgenden Äquivalenzen sind vorhanden:
$$
\begin{aligned}
\sin f(x) = \sin g(x) &\iff f(x) = g(x) + 2k\pi \ \text{ oder } \ f(x) = \pi - g(x) + 2k\pi , \\[6pt]
\cos f(x) = \cos g(x) &\iff f(x) = g(x) + 2k\pi \ \text{ oder } \ f(x) = -g(x) + 2k\pi , \\[6pt]
\tan f(x) = \tan g(x) &\iff f(x) = g(x) + k\pi ,
\end{aligned}
$$
wobei beide Tangenswerte in der letzten Zeile definiert werden müssen. Die Äquivalenzen folgen aus den Theoremen auf Grundgleichungen. Für einen festen $x$ ist die Zahl $m = \sin g(x)$ der Sinus des Winkels $g(x)$, und die Winkel mit diesem Sinus sind $g(x) + 2k\pi$ und $\pi - g(x) + 2k\pi$.

$\sin (3x) = \sin x$ gibt zum Beispiel zwei lineare Gleichungen in $x$ an:
$$
\begin{aligned}
3x = x + 2k\pi &\implies 2x = 2k\pi \implies x = k\pi , \\[6pt]
3x = \pi - x + 2k\pi &\implies 4x = \pi + 2k\pi \implies x = \frac{\pi}{4} + \frac{k\pi}{2} .
\end{aligned}
$$
Wenn wir durch $2$ und $4$ dividieren, müssen wir auch den Term $2k\pi$ teilen, so dass sich die Periode jeder Familie ändert.

::grafico{f="sin(3*x);sin(x)" punti="0,0,pieno;0.7854,0.7071,pieno;2.3562,0.7071,pieno;3.1416,0,pieno;3.9270,-0.7071,pieno;5.4978,-0.7071,pieno;6.2832,0,pieno" xmin=0 xmax=7 ymin=-1.5 ymax=1.5 legenda="y = \sin 3x;y = \sin x" titolo="In $[0, 2\pi]$ schneiden sich die Graphen von $\sin 3x$ und $\sin x$ bei $0$, $\pi$, $2\pi$ sowie bei $\dfrac{\pi}{4}$, $\dfrac{3\pi}{4}$, $\dfrac{5\pi}{4}$, $\dfrac{7\pi}{4}$"}

:::

:::esempio{titolo="Eine Gleichung der Form cos f(x) = cos g(x)"}
Die Ungleichung ist $\cos (2x) = \cos\left(x + \dfrac{\pi}{3}\right)$. Bei dem vorhergehenden Satz
$$
\begin{aligned}
2x = x + \frac{\pi}{3} + 2k\pi &\implies x = \frac{\pi}{3} + 2k\pi , \\[6pt]
2x = -x - \frac{\pi}{3} + 2k\pi &\implies 3x = -\frac{\pi}{3} + 2k\pi \implies x = -\frac{\pi}{9} + \frac{2k\pi}{3} .
\end{aligned}
$$
In der zweiten Familie wird das Vorzeichen des gesamten Ausdrucks $x + \dfrac{\pi}{3}$ umgekehrt. Für $x = \dfrac{\pi}{3}$, die zur ersten Familie gehört, sind beide Seiten gleich $\cos\dfrac{2\pi}{3} = -\dfrac{1}{2}$.
:::

:::teorema{#seno-uguale-coseno titolo="Gleichungen auf gleichen Sinus oder Kosinus zurückführen"}
Die Kennwerte für verwandte Winkel verringern eine Gleichung, die verschiedene Funktionen oder ein Minuszeichen auf eine der vorhergehenden Äquivalenzen einbezieht:
$$
\begin{aligned}
\sin f(x) = \cos g(x) &\iff \sin f(x) = \sin\left( \frac{\pi}{2} - g(x) \right) , \\[6pt]
\sin f(x) = -\sin g(x) &\iff \sin f(x) = \sin\big( -g(x) \big) , \\[6pt]
\cos f(x) = -\cos g(x) &\iff \cos f(x) = \cos\big( \pi - g(x) \big) .
\end{aligned}
$$
Die erste Linie benutzt $\cos\alpha = \sin\left(\dfrac{\pi}{2} - \alpha\right)$, die zweite $-\sin\alpha = \sin(-\alpha)$ und die dritte $-\cos\alpha = \cos(\pi - \alpha)$. $\sin x = \cos x$ wird zum Beispiel $\sin x = \sin\left(\dfrac{\pi}{2} - x\right)$. Die erste Familie gibt $2x = \dfrac{\pi}{2} + 2k\pi$, das heißt $x = \dfrac{\pi}{4} + k\pi$. Die zweite gibt $x = \pi - \dfrac{\pi}{2} + x + 2k\pi$, das heißt $0 = \dfrac{\pi}{2} + 2k\pi$, was für jede ganze Zahl $k$ falsch ist, also liefert sie keine Lösungen. Die Lösungen sind daher $x = \dfrac{\pi}{4} + k\pi$.
:::

:::osservazione{#argomento-lineare titolo="Gleichungen mit dem Argument ax + b"}
Wenn das Argument ein linearer Ausdruck $ax + b$ ist, lösen Sie mit $a \neq 0$ zunächst die Grundgleichung für den Winkel $t = ax + b$, dann lösen Sie für $x$ in jeder Familie. Die Dauer der Lösungen in $x$ wird $\dfrac{2\pi}{|a|}$ für Sinus und Kosinus und $\dfrac{\pi}{|a|}$ für Tangente.

Für $\tan\left(2x - \dfrac{\pi}{4}\right) = 1$ ist es $2x - \dfrac{\pi}{4} = \dfrac{\pi}{4} + k\pi$, also $2x = \dfrac{\pi}{2} + k\pi$ und $x = \dfrac{\pi}{4} + \dfrac{k\pi}{2}$. Die Domainbeschränkungen erfordern $2x - \dfrac{\pi}{4} \neq \dfrac{\pi}{2} + k\pi$, die alle gefundenen Lösungen erfüllen, da die Tangente an diesen Stellen $1$ entspricht.
:::

## Auf elementare Gleichungen zurückführbare Gleichungen

:::teorema{#sostituzione titolo="Gleichungen durch Substitution lösen"}
Wenn die Gleichung nur eine Trigonometrie der Unbekannte enthält, z. B. nur $\sin x$, wird $t = \sin x$ gesetzt und die algebraische Gleichung in $t$ gelöst. Für jede Lösung $t_0$ dann löst sich die elementare Gleichung $\sin x = t_0$. Mit $t = \sin x$ oder $t = \cos x$ nur Lösungen benötigen, die die Bedingung erfüllen $-1 \leq t \leq 1$; mit $t = \tan x$ alle wirklichen Lösungen akzeptabel sind.

Zum Beispiel
$$
2\sin^2 x - \sin x - 1 = 0
\qquad \xrightarrow{\ t \, = \, \sin x \ } \qquad
2t^2 - t - 1 = 0 .
$$
Die Diskriminante ist $\Delta = 1 + 8 = 9$, also $t = \dfrac{1 \pm 3}{4}$, d.h. $t = 1$ oder $t = -\dfrac{1}{2}$. Beide Werte liegen zwischen $-1$ und $1$. Die Gleichung $\sin x = 1$ ergibt $x = \dfrac{\pi}{2} + 2k\pi$, und die Gleichung $\sin x = -\dfrac{1}{2}$ ergibt $x = -\dfrac{\pi}{6} + 2k\pi$ oder $x = \dfrac{7\pi}{6} + 2k\pi$.
:::

:::esempio{titolo="Eine Substitution mit einem unzulässigen Wert"}
Die Gleichung $2\cos^2 x + 3\sin x - 3 = 0$ enthält zwei verschiedene Funktionen. Mit der Pythagoreen Identität $\cos^2 x = 1 - \sin^2 x$ wird es
$$
2 - 2\sin^2 x + 3\sin x - 3 = 0
\iff
2\sin^2 x - 3\sin x + 1 = 0 .
$$
Die Einstellung $t = \sin x$ gibt $2t^2 - 3t + 1 = 0$, die $\Delta = 9 - 8 = 1$ und Lösungen $t = 1$ und $t = \dfrac{1}{2}$ hat. Daher $x = \dfrac{\pi}{2} + 2k\pi$, oder $x = \dfrac{\pi}{6} + 2k\pi$, oder $x = \dfrac{5\pi}{6} + 2k\pi$. Wenn wir $\sin^2 x - 3\sin x + 2 = 0$ lösen, erhalten wir $t = 1$ und $t = 2$. Der Wert $t = 2$ ist unzulässig, weil der Sinus $1$ nicht überschreiten kann, so dass nur die Lösungen von $\sin x = 1$ bleiben.
:::

:::teorema{#annullamento-prodotto titolo="Gleichungen durch Faktorisieren lösen"}
Mit der Eigenschaft **null-product** ist ein Produkt von Faktoren Null, wenn und nur, wenn mindestens ein Faktor Null ist. Eine Gleichung in Form $A(x) \cdot B(x) = 0$ spaltet sich daher in die Gleichungen $A(x) = 0$ und $B(x) = 0$, und ihre Lösungen sind die Vereinigung ihrer Lösungsmengen.

$2\sin x \cos x - \sin x = 0$ kann beispielsweise durch die Ausschaltung von $\sin x$ berücksichtigt werden:
$$
\sin x \, (2\cos x - 1) = 0 .
$$
Der erste Faktor ist Null für $x = k\pi$, der zweite für $\cos x = \dfrac{1}{2}$, also für $x = \pm\dfrac{\pi}{3} + 2k\pi$. Die Lösungen bestehen aus allen drei Familien.
:::

:::attenzione
Beide Seiten durch einen Ausdruck zu dividieren, der die unbekannten Lösungen enthält, kann Lösungen abwerfen. In der Gleichung $\sin x \cos x = \sin x$, dividiert durch $\sin x$ ergibt $\cos x = 1$, das heißt $x = 2k\pi$. Die Werte $x = \pi + 2k\pi$ lösen jedoch die ursprüngliche Gleichung, weil $\sin\pi \cos\pi = 0 = \sin\pi$ und teilen sie abwirft. Factoring $\sin x\,(\cos x - 1) = 0$ gibt allen Lösungen $x = k\pi$.
:::

:::teorema{#uso-formule titolo="Gleichungen mit trigonometrischen Formeln lösen"}
Wenn eine Gleichung verschiedene Winkel enthält, wie $x$ und $2x$, oder Summen von Sinus und Kosinus, verwandeln trigonometrische Identitäten sie in eine Gleichung mit einem einzigen Winkel oder in ein Produkt. Die am häufigsten verwendeten sind die Doppel-Winkel- und Summ-to-Product-Identitäten, die im Thema trigonometrische Identitäten behandelt werden.

$\cos (2x) + \cos x = 0$ enthält zum Beispiel die Winkel $2x$ und $x$. Mit $\cos (2x) = 2\cos^2 x - 1$ erhalten Sie
$$
2\cos^2 x + \cos x - 1 = 0
\iff
(2\cos x - 1)(\cos x + 1) = 0 ,
$$
$\cos x = \dfrac{1}{2}$ oder $\cos x = -1$ und die Lösungen sind $x = \pm\dfrac{\pi}{3} + 2k\pi$ oder $x = \pi + 2k\pi$.
:::

:::richiamo{titolo="Doppelwinkel- und Summen-Produkt-Formeln"}
Für alle echten $\alpha$, $p$ und $q$:
$$
\sin (2\alpha) = 2\sin\alpha\cos\alpha ,
\qquad
\cos (2\alpha) = 2\cos^2\alpha - 1 = 1 - 2\sin^2\alpha ,
$$
$$
\sin p - \sin q = 2\cos\frac{p + q}{2}\sin\frac{p - q}{2} ,
\qquad
\sin p + \sin q = 2\sin\frac{p + q}{2}\cos\frac{p - q}{2} .
$$
:::

:::esempio{titolo="Eine Gleichung durch Umwandlung einer Summe in ein Produkt lösen"}
Die Ungleichung ist $\sin (3x) - \sin x = 0$. Die Identität für den Unterschied von zwei Sinus, mit $p = 3x$ und $q = x$, gibt $\dfrac{p + q}{2} = 2x$ und $\dfrac{p - q}{2} = x$, so
$$
2\cos (2x) \sin x = 0 .
$$
Der Faktor $\sin x$ ist für $x = k\pi$ gleich Null. Der Faktor $\cos (2x)$ ist Null für $2x = \dfrac{\pi}{2} + k\pi$, also für $x = \dfrac{\pi}{4} + \dfrac{k\pi}{2}$. Dies gibt die gleichen Lösungen von $\sin (3x) = \sin x$ wie der Satz für Winkel mit gleichen Sinus.
:::

:::esempio{titolo="Eine Gleichung mit Definitionsbedingungen"}
In der Gleichung $\tan x = 2\sin x$ ist die Tangente für $\cos x \neq 0$ definiert. Unter dieser Bedingung, schreiben Sie $\tan x = \dfrac{\sin x}{\cos x}$ und multiplizieren Sie beide Seiten mit $\cos x$:
$$
\sin x = 2\sin x\cos x
\iff
\sin x\,(1 - 2\cos x) = 0 .
$$
Das ergibt $\sin x = 0$, das heißt $x = k\pi$, und $\cos x = \dfrac{1}{2}$, das heißt $x = \pm\dfrac{\pi}{3} + 2k\pi$. An jedem dieser Punkte entspricht der Kosinus $\pm 1$ oder $\dfrac{1}{2}$, so dass die Domain-Reflationen erfüllt sind und alle Lösungen zulässig sind.
:::

## Lineare Gleichungen in Sinus und Kosinus

:::definizione{#equazioni-lineari titolo="Lineare Gleichung in Sinus und Kosinus"}
Eine **lineare Gleichung** im Sinus und Kosinus hat die Form
$$
a\sin x + b\cos x = c ,
$$
$a$, $b$ und $c$ sind reelle Zahlen und $a$ und $b$ unterscheiden sich von $0$. Wenn $c = 0$, die Gleichung wird als **erster Grad homogene Gleichung** und kann durch Division durch $\cos x$ gelöst werden. Diese Division ist gültig, weil Punkte mit $\cos x = 0$ keine Lösungen sind. In der Tat, zu diesen Punkten $\sin x = \pm 1$, so $a\sin x \neq 0$. $\sin x - \sqrt{3}\cos x = 0$ wird zum Beispiel $\tan x = \sqrt{3}$, und die Lösungen sind $x = \dfrac{\pi}{3} + k\pi$.

Wenn $c \neq 0$, Division nicht reduziert die Gleichung auf eine einzige Funktion. Es stehen drei Methoden zur Verfügung, die hier für dieselbe Gleichung $\sin x + \cos x = 1$ dargestellt werden.
:::

:::richiamo{titolo="Hilfswinkel"}
$a$ und $b$ seien Zahlen, die nicht beide Null sind, und $r = \sqrt{a^2 + b^2}$. Es gibt einen Winkel $\varphi$ mit $\cos\varphi = \dfrac{a}{r}$ und $\sin\varphi = \dfrac{b}{r}$, und für jeden echten $x$,
$$
a\sin x + b\cos x = r\sin(x + \varphi) .
$$
:::

:::teorema{#angolo-aggiunto titolo="Hilfswinkelmethode"}
Mit Hilfe des Hilfswinkels wird die Gleichung $a\sin x + b\cos x = c$
$$
r\sin(x + \varphi) = c
\iff
\sin(x + \varphi) = \frac{c}{r} ,
$$
die eine grundlegende Gleichung mit Argument $x + \varphi$ ist. Daraus folgt, dass die lineare Gleichung Lösungen hat, wenn und nur, wenn $|c| \leq r$, das heißt, wenn und nur, wenn $c^2 \leq a^2 + b^2$.

Für $\sin x + \cos x = 1$ haben wir $a = b = 1$ und $r = \sqrt{2}$, also $\cos\varphi = \sin\varphi = \dfrac{1}{\sqrt{2}}$ und $\varphi = \dfrac{\pi}{4}$. Die Gleichung wird $\sin\left(x + \dfrac{\pi}{4}\right) = \dfrac{1}{\sqrt{2}} = \dfrac{\sqrt{2}}{2}$, daher
$$
x + \frac{\pi}{4} = \frac{\pi}{4} + 2k\pi
\qquad \text{oder} \qquad
x + \frac{\pi}{4} = \frac{3\pi}{4} + 2k\pi ,
$$
$x = 2k\pi$ oder $x = \dfrac{\pi}{2} + 2k\pi$. Die Gleichung $\sin x + \cos x = 2$ hat dagegen keine Lösungen, seit $2 > \sqrt{2}$.
:::

:::richiamo{titolo="Formeln mit dem Tangens des halben Winkels"}
Wenn $x \neq \pi + 2k\pi$ und $t = \tan\dfrac{x}{2}$ dann
$$
\sin x = \frac{2t}{1 + t^2} ,
\qquad
\cos x = \frac{1 - t^2}{1 + t^2} .
$$
:::

::::teorema{#metodo-parametriche titolo="Verfahren mit Parameterformeln"}
Um $a\sin x + b\cos x = c$ zu lösen, gehen Sie in zwei Schritten.
- Überprüfen Sie separat, ob die Werte $x = \pi + 2k\pi$ Lösungen sind, indem Sie $\sin x = 0$ und $\cos x = -1$ ersetzen. Diese Werte sind Lösungen, wenn und nur wenn $-b = c$.
- Für $x \neq \pi + 2k\pi$, ersetzen Sie die Tangente Halbwinkel Formeln mit $t = \tan\dfrac{x}{2}$, lösen Sie die Gleichung in $t$, und finden $x$ von $\tan\dfrac{x}{2} = t$.

Für $\sin x + \cos x = 1$ ergibt die separate Prüfung $0 + (-1) = -1 \neq 1$, also ist $x = \pi + 2k\pi$ keine Lösung. Die Verwendung der Tangenten Halbwinkel Formeln und Multiplikation mit $1 + t^2 > 0$ gibt
$$
2t + 1 - t^2 = 1 + t^2
\iff
2t^2 - 2t = 0
\iff
2t\,(t - 1) = 0 .
$$
Von $t = 0$ folgt $\dfrac{x}{2} = k\pi$, d.h. $x = 2k\pi$; von $t = 1$ folgt $\dfrac{x}{2} = \dfrac{\pi}{4} + k\pi$, d.h. $x = \dfrac{\pi}{2} + 2k\pi$.

:::dimostrazione
Die separate Prüfung ist erforderlich, weil die Tangenten-Halbwinkelformeln nur dort enthalten, wo $\tan\dfrac{x}{2}$ definiert ist, das heißt, für $\dfrac{x}{2} \neq \dfrac{\pi}{2} + k\pi$. Die Multiplikation um $2$ gibt die Bedingung $x \neq \pi + 2k\pi$. Die Substitution schließt daher die Werte $x = \pi + 2k\pi$ aus, und die Gleichung in $t$ kann sie nicht geben, auch wenn sie Lösungen sind. An diesen Punkten $\sin x = 0$ und $\cos x = -1$, also ist die linke Seite $-b$, und die Punkte sind Lösungen, wenn und nur, wenn $-b = c$. Für alle anderen Werte von $x$ ersetzt die Substitution jeden Ausdruck durch einen gleichen, und die Gleichung in $t$ entspricht dem ursprünglichen.
:::
::::

:::esempio{titolo="Ein Fall mit der Lösung x = π + 2kπ"}
In der Gleichung $\sin x - \cos x = 1$ haben wir $b = -1$ und $c = 1$, also $-b = c$ und die Werte $x = \pi + 2k\pi$ sind Lösungen, seit $\sin\pi - \cos\pi = 0 + 1 = 1$. Mit der Tangenten Halbwinkel Formeln ergibt $2t - 1 + t^2 = 1 + t^2$, das heißt, $t = 1$, von denen $x = \dfrac{\pi}{2} + 2k\pi$ folgt. Ohne die separate Kontrolle wäre die Familie $x = \pi + 2k\pi$ verloren. Die Lösungen sind daher $x = \dfrac{\pi}{2} + 2k\pi$ oder $x = \pi + 2k\pi$.
:::

:::teorema{#metodo-grafico titolo="Grafische Methode"}
$X = \cos x$ und $Y = \sin x$. Der Punkt $(X, Y)$ liegt auf dem Einheitskreis, so dass die Gleichung $a\sin x + b\cos x = c$ dem System entspricht
$$
\begin{cases}
bX + aY = c \\[4pt]
X^2 + Y^2 = 1
\end{cases}
$$
Die Lösungen des Systems sind die Punkte, wo die Gerade $bX + aY = c$ den Kreis durchschneidet. Für jeden Schnittpunkt den Winkel $x$, für den $\cos x = X$ und $\sin x = Y$. Die Gerade kann den Kreis zweimal überqueren, tangentisch sein oder ihn insgesamt verpassen, indem sie zwei Familien von Lösungen, eine Familie oder keine Lösungen, bzw..

Für $\sin x + \cos x = 1$ besteht das System aus $X + Y = 1$ und $X^2 + Y^2 = 1$. Die Substitution von $Y = 1 - X$ ergibt $X^2 + 1 - 2X + X^2 = 1$, das heißt $2X\,(X - 1) = 0$. Die Lösungen sind $A(1, 0)$ und $B(0, 1)$, entsprechend den Winkeln $x = 2k\pi$ und $x = \dfrac{\pi}{2} + 2k\pi$.

::grafico{curve="cos(t),sin(t),0,6.29" segmenti="-0.4,1.4,1.4,-0.4" punti="1,0,pieno,A;0,1,pieno,B" xmin=-1.5 xmax=1.5 ymin=-1.5 ymax=1.5 uguale=1 nomi="X,Y" legenda=0 titolo="Die Gerade $X + Y = 1$ schneidet den Einheitskreis in $A(1, 0)$ und $B(0, 1)$. Daher gilt $\sin x + \cos x = 1$ für $x = 2k\pi$ und für $x = \dfrac{\pi}{2} + 2k\pi$"}

:::

:::osservazione{titolo="Vergleich der drei Verfahren"}
Die drei Methoden geben die gleichen Lösungen. Die Methode des hinzugefügten Winkels erzeugt eine elementare Gleichung und sagt sofort, ob es Lösungen gibt, mit der Bedingung $c^2 \leq a^2 + b^2$; es ist die schnellste, wenn $\dfrac{b}{a}$ die Tangente eines bemerkenswerten Winkels ist, wie in den Fällen $\dfrac{b}{a} = 1$, $\sqrt{3}$, $\dfrac{1}{\sqrt{3}}$. Die Methode der Parameterformeln führt immer zu einer Gleichung zweiter Grades in $t$, selbst wenn der Winkel $\varphi$ nicht signifikant ist, aber die Kontrolle von $x = \pi + 2k\pi$ erfordert. In der grafischen Methode wird die Anzahl der Lösungen aus der Position der Geraden im Vergleich zum Umfang gezeichnet.
:::

## Homogene quadratische Gleichungen

:::definizione{#equazioni-omogenee titolo="Homogene quadratische Gleichung"}
Eine **gleichartige Gleichung zweiten Grades** im Sinus und Kosinus hat die Form
$$
a\sin^2 x + b\sin x\cos x + c\cos^2 x = 0 ,
$$
wobei $a$, $b$ und $c$ reelle Zahlen sind, die nicht alle Null sind. Der Name zeigt an, dass jeder Term einen Gesamtgrad von $2$ in $\sin x$ und $\cos x$ hat.

Wenn $a \neq 0$ Punkte mit $\cos x = 0$ keine Lösungen sind, da an diesen Punkten $\sin^2 x = 1$ und die linke Seite $a \neq 0$ entspricht. Wir können also durch $\cos^2 x$ teilen, um eine quadratische Gleichung in der Tangente zu erhalten:
$$
a\tan^2 x + b\tan x + c = 0 .
$$
$\sin^2 x - (1 + \sqrt{3})\sin x\cos x + \sqrt{3}\cos^2 x = 0$ wird zum Beispiel $\tan^2 x - (1 + \sqrt{3})\tan x + \sqrt{3} = 0$. Die Wurzeln haben Summe $1 + \sqrt{3}$ und Produkt $\sqrt{3}$, also $\tan x = 1$ und $\tan x = \sqrt{3}$, und die Lösungen sind $x = \dfrac{\pi}{4} + k\pi$ oder $x = \dfrac{\pi}{3} + k\pi$.
:::

:::attenzione
Wenn $a = 0$ Punkte mit $\cos x = 0$ Lösungen sind, und sie durch $\cos^2 x$ dividiert, werden sie verworfen. In der Gleichung $\sin x\cos x - \sqrt{3}\cos^2 x = 0$ ist der Koeffizient $\sin^2 x$ $a = 0$. Für $x = \dfrac{\pi}{2}$ ist die linke Seite $1 \cdot 0 - \sqrt{3} \cdot 0 = 0$, also $\dfrac{\pi}{2}$ eine Lösung. In diesem Fall ist Faktor $\cos x$:
$$
\cos x\,(\sin x - \sqrt{3}\cos x) = 0 ,
$$
Dies ergibt $x = \dfrac{\pi}{2} + k\pi$ vom ersten Faktor und $x = \dfrac{\pi}{3} + k\pi$ vom zweiten, der gleichmässig ist.
:::

:::teorema{#riconducibili-omogenee titolo="Auf homogene Form zurückführbare Gleichungen"}
Die Gleichung
$$
a\sin^2 x + b\sin x\cos x + c\cos^2 x = d ,
$$
mit $d \neq 0$ kann man durch das Schreiben des konstanten Terms als $d = d\,(\sin^2 x + \cos^2 x)$ in eine homogene Gleichung transformieren. Dies gilt, weil $\sin^2 x + \cos^2 x = 1$ für jeden $x$. Alle Terme auf die linke Seite zu verschieben gibt
$$
(a - d)\sin^2 x + b\sin x\cos x + (c - d)\cos^2 x = 0 .
$$
Zum Beispiel wird $2\sin^2 x - \sqrt{3}\sin x\cos x + \cos^2 x = 1$
$$
2\sin^2 x - \sqrt{3}\sin x\cos x + \cos^2 x = \sin^2 x + \cos^2 x
\iff
\sin^2 x - \sqrt{3}\sin x\cos x = 0 .
$$
Der Koeffizient $\sin^2 x$ ist $1 \neq 0$, also ergibt die Division durch $\cos^2 x$ $\tan^2 x - \sqrt{3}\tan x = 0$, d.h. $\tan x\,(\tan x - \sqrt{3}) = 0$. Die Lösungen sind entweder $x = k\pi$ oder $x = \dfrac{\pi}{3} + k\pi$. Für $x = 0$ entspricht die originale linke Seite $0 - 0 + 1 = 1$ in Übereinstimmung mit dem Ergebnis.
:::

:::osservazione{titolo="Gleichungen mit dem Produkt sin x cos x"}
Eine Gleichung, die $\sin x\cos x$ und einen konstanten Term wie $\sin x\cos x = \dfrac{1}{4}$ enthält, kann auch auf zweierlei Weise gelöst werden. Mit der Doppelwinkel-Identität $\sin x\cos x = \dfrac{1}{2}\sin(2x)$ wird es $\sin(2x) = \dfrac{1}{2}$, eine Grundgleichung. Mit der Methode für homogene Gleichungen schreiben Sie $4\sin x\cos x = \sin^2 x + \cos^2 x$, das heißt $\tan^2 x - 4\tan x + 1 = 0$. Die Doppelwinkel-Identität gibt $2x = \dfrac{\pi}{6} + 2k\pi$ oder $2x = \dfrac{5\pi}{6} + 2k\pi$ sofort, also $x = \dfrac{\pi}{12} + k\pi$ oder $x = \dfrac{5\pi}{12} + k\pi$.
:::

## Lösungen in einem Intervall und Parameter

:::teorema{#soluzioni-intervallo titolo="Lösungen in einem vorgegebenen Intervall"}
Um die Lösungen zu finden, die in einem Intervall $[p, q]$ liegen, schreiben Sie die allgemeine Lösung und finden für jede Familie die ganzen $k$, für die die Lösung im Intervall liegt. Für die Familie $x = x_0 + kT$, mit Zeitraum $T > 0$, ist die Bedingung die doppelte Ungleichung
$$
p \leq x_0 + kT \leq q ,
$$
die für $k$ gelöst wird, wobei die Ganzzahlwerte beibehalten werden.

$\cos(2x) = \dfrac{1}{2}$ gibt zum Beispiel $2x = \pm\dfrac{\pi}{3} + 2k\pi$ an, das heißt $x = \pm\dfrac{\pi}{6} + k\pi$. Im Intervall $[0, 2\pi]$ gibt die Familie $\dfrac{\pi}{6} + k\pi$ die Werte $\dfrac{\pi}{6}$ und $\dfrac{7\pi}{6}$ für $k = 0$ und $k = 1$ an. Die Familie $-\dfrac{\pi}{6} + k\pi$ gibt $\dfrac{5\pi}{6}$ und $\dfrac{11\pi}{6}$ für $k = 1$ und $k = 2$. Es gibt also vier Lösungen, die horizontalen Koordinaten der Schnittpunkte des Graphen von $\cos(2x)$ und der Geraden $y = \dfrac{1}{2}$.

::grafico{f="cos(2*x);0.5" punti="0.5236,0.5,pieno;2.6180,0.5,pieno;3.6652,0.5,pieno;5.7596,0.5,pieno" segmenti="6.2832,-1.5,6.2832,1.5" xmin=0 xmax=7 ymin=-1.5 ymax=1.5 legenda="y = \cos 2x;y = \dfrac{1}{2}" titolo="In $[0, 2\pi]$ hat die Gleichung $\cos 2x = \dfrac{1}{2}$ die vier Lösungen $\dfrac{\pi}{6}$, $\dfrac{5\pi}{6}$, $\dfrac{7\pi}{6}$, $\dfrac{11\pi}{6}$. Die Funktion $\cos 2x$ hat die Periode $\pi$, sodass in $[0, 2\pi]$ zwei Perioden zu sehen sind"}

:::

:::esempio{titolo="Wahl von k anhand einer doppelten Ungleichung"}
Bestimmen Sie die Lösungen von $\sin\left(3x\right) = 1$ im Intervall $[0, \pi]$. Die allgemeinen Lösungen sind $3x = \dfrac{\pi}{2} + 2k\pi$, das heißt $x = \dfrac{\pi}{6} + \dfrac{2k\pi}{3}$. Die Bedingung ist:
$$
0 \leq \frac{\pi}{6} + \frac{2k\pi}{3} \leq \pi
\iff
-\frac{\pi}{6} \leq \frac{2k\pi}{3} \leq \frac{5\pi}{6}
\iff
-\frac{1}{4} \leq k \leq \frac{5}{4} .
$$
Der letzte Schritt vervielfacht sich um $\dfrac{3}{2\pi} > 0$. Die Ganzzahl zwischen $-\dfrac{1}{4}$ und $\dfrac{5}{4}$ sind $k = 0$ und $k = 1$, so dass die Lösungen im Intervall $\dfrac{\pi}{6}$ und $\dfrac{5\pi}{6}$ sind.
:::

:::teorema{#discussione-parametro titolo="Anzahl der Lösungen in Abhängigkeit von einem Parameter"}
In einer Gleichung der Form $\sin x = h(m)$, wo $h(m)$ von einem reellen Parameter $m$ abhängt, ist die Anzahl der Lösungen in einem Intervall aus dem Graphen $y = \sin x$ auf diesem Intervall und der horizontalen Geraden $y = h(m)$ zu finden, da jeder Schnitt einer Lösung entspricht. Das gleiche gilt für Kosinus und Tangens.

Zum Beispiel entspricht die Gleichung $2\sin x = m$ im Intervall $[0, 2\pi)$ $\sin x = \dfrac{m}{2}$. Die Grafik von $y = 2\sin x$ auf $[0, 2\pi)$ und die Zeile $y = m$ zeigen, daß
- für $m < -2$ oder $m > 2$ gibt es keine Lösungen;
- für $m = 2$ die einzige Lösung $\dfrac{\pi}{2}$ und für $m = -2$ die einzige Lösung $\dfrac{3\pi}{2}$;
- für $-2 < m < 2$ gibt es zwei Lösungen.

Für $m = 0$ sind die beiden Lösungen $0$ und $\pi$. Der Punkt $2\pi$ gehört nicht zum Intervall, da der rechte Endpunkt ausgeschlossen ist, so dass keine dritte Lösung vorliegt.

::grafico{f="2*sin(x)" segmenti="0,1,6.2832,1;0,2,6.2832,2" punti="0.5236,1,pieno;2.6180,1,pieno;1.5708,2,pieno;6.2832,0,vuoto" xmin=0 xmax=7 ymin=-3 ymax=3 legenda="y = 2\sin x" titolo="Graph von $2\sin x$ in $[0, 2\pi)$. Die Gerade $y = 1$ trifft ihn in zwei Punkten, die Gerade $y = 2$ in nur einem"}

:::

## Trigonometrische Gleichungssysteme

:::definizione{#sistemi-goniometrici titolo="Trigonometrisches Gleichungssystem"}
Ein **System Trigonometrischer Gleichungen** besteht aus zwei oder mehr Gleichungen, die in zwei oder mehr Unbekannten bestehen, von denen mindestens eine Trigonometrie ist. Eine Lösung ist ein Paar $(x, y)$, das alle Gleichungen zusammen erfüllt. Ein solches System wird mit den Methoden für algebraische Systeme gelöst, d.h. durch Ersatz für eine unbekannte oder durch Kombination der Gleichungen.

Im System
$$
\begin{cases}
\sin x + \cos y = 1 \\[4pt]
\sin x - \cos y = 0
\end{cases}
$$
Die Unbekannten erscheinen nur in $\sin x$ und $\cos y$. Die beiden Gleichungen hinzuzufügen gibt $2\sin x = 1$, und subtrahiert sie gibt $2\cos y = 1$. $\sin x = \dfrac{1}{2}$ und $\cos y = \dfrac{1}{2}$, also $x = \dfrac{\pi}{6} + 2k\pi$ oder $x = \dfrac{5\pi}{6} + 2k\pi$, und $y = \pm\dfrac{\pi}{3} + 2h\pi$, mit $h$ und $k$ unabhängigen Ganzzahlen. Jede Wahl von $x$ kann mit jeder Wahl von $y$ kombiniert werden.
:::

:::esempio{titolo="Ein Gleichungssystem mit der Summe der Unbekannten"}
Mit $x$ und $y$ im Intervall $[0, \pi]$ lösen Sie das System
$$
\begin{cases}
\sin x + \sin y = \sqrt{3} \\[4pt]
x + y = \pi
\end{cases}
$$
Die zweite Gleichung ergibt $y = \pi - x$, und die Identität für zusätzliche Winkel ergibt $\sin y = \sin(\pi - x) = \sin x$. Die erste Gleichung wird $2\sin x = \sqrt{3}$, das heißt $\sin x = \dfrac{\sqrt{3}}{2}$. $[0, \pi]$ ergibt $x = \dfrac{\pi}{3}$ und $x = \dfrac{2\pi}{3}$, und die entsprechenden Werte $y = \pi - x$ liegen auch in $[0, \pi]$. Die Lösungen sind die Paare $\left(\dfrac{\pi}{3}, \dfrac{2\pi}{3}\right)$ und $\left(\dfrac{2\pi}{3}, \dfrac{\pi}{3}\right)$.
:::
