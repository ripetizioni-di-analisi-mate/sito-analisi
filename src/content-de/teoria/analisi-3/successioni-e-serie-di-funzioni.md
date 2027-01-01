---
titolo: "Funktionenfolgen und Funktionenreihen"
sommario: "Punktweise und gleichmäßige Konvergenz von Funktionenfolgen, Stetigkeit der Grenzfunktion, Vertauschen von Grenzwert und Integral oder Ableitung sowie normale Konvergenz von Funktionenreihen."
---

## Funktionenfolgen und punktweise Konvergenz

:::definizione{#successione-di-funzioni titolo="Funktionenfolge"}
Eine **Folge von Funktionen** ist eine $(f_n)_{n \in \mathbb{N}}$ Funktionsfamilie von $f_n : A \to \mathbb{R}$, die alle auf derselben Einheit $A \subseteq \mathbb{R}$ definiert ist. Für jedes feste $x \in A$ bilden die Werte $f_1(x), f_2(x), f_3(x), \dots$ eine numerische Folge. Beispiele: $f_n(x) = x^n$ auf $[0, 1]$, $f_n(x) = \dfrac{\sin(n x)}{n}$ auf $\mathbb{R}$. Das Kapitel beantwortet zwei Fragen: in welchem Sinne $f_n$ zu einer Grenzfunktion $f$ neigen kann und welche Eigenschaften von $f_n$ (Stetigkeit, Integral, Ableitung) auf die Funktion $f$ übergehen.
:::

:::definizione{#convergenza-puntuale titolo="Punktweise Konvergenz"}
Die Folge $(f_n)$ **konvergt punktweise** bis $f$ auf $A$, wenn für jedes $x \in A$ die numerische Folge $f_n(x)$ auf $f(x)$ zusammenläuft, d.h. wenn
$$
\lim_{n \to +\infty} f_n(x) = f(x) \qquad \text{für alle } x \in A .
$$
In der $\varepsilon$ Definition: für jeden $x \in A$ und jeden $\varepsilon > 0$ gibt es $N$ solchermassen $|f_n(x) - f(x)| < \varepsilon$ für jeden $n \geq N$; der Index $N$ hängt von $\varepsilon$ und * auch* von des Punkts $x$ ab. Punktweise Konvergenz wird mit den Methoden für die Grenzwerte der Folgen aus Mathematische Analyse 1, ein Punkt auf einmal, und es bestimmt die Kandidatengrenze $f$: jeder andere Term der Konvergenz im Kapitel vergleicht $f_n$ mit dieser Funktion.
:::

:::esempio{titolo="Die Folge xⁿ auf [0, 1]"}
$f_n(x) = x^n$ von $[0, 1]$. Für $0 \leq x < 1$ neigt die geometrische Folge $x^n$ zu $0$; für $x = 1$ haben wir $f_n(1) = 1$ für jeden $n$. Der punktweise Grenzwert ist daher
$$
f(x) =
\begin{cases}
0 & \text{falls } 0 \leq x < 1 \\[4pt]
1 & \text{falls } x = 1
\end{cases}
$$
Mit $n$ erhöht sich der Graph auf die $x$-Achse auf dem gesamten Intervall $[0, 1)$, aber *jede* Kurve steigt wieder bis zum Punkt $(1, 1)$.

::grafico{f="x^3" xmin=0 xmax=1.15 ymin=0 ymax=1.15 punti="1,1" titolo="$y = x^3$ liegt bereits auf der Hälfte des Intervalls nahe bei $0$, erreicht aber dennoch den Punkt $(1, 1)$"}

::grafico{f="x^15" xmin=0 xmax=1.15 ymin=0 ymax=1.15 punti="1,1" titolo="Bei $y = x^{15}$ liegt der Graph fast überall dicht an der $x$-Achse und steigt dann abrupt zum Punkt $(1, 1)$ an"}
:::

:::attenzione
Der punktweise Grenzwert der stetigen Funktionen muss nicht stetig sein. Jede $f_n(x) = x^n$ ist stetig auf $[0, 1]$, aber die Punktweiser Grenzwert entspricht $0$ auf $[0, 1)$ und $1$ auf der Stelle $1$, so dass sie unstetig ist. Punktweise Konvergenz **bewahrt Stetigkeit** nicht; sie zu bewahren erfordert eine stärkere Vorstellung, gleichmäßige Konvergenz.

::grafico{f="0*sqrt(1-x);x^2;x^12" xmin=0 xmax=1.2 ymin=-0.15 ymax=1.2 punti="1,0,vuoto;1,1,pieno" etichette="0.62,0.5,y = x²;0.86,0.12,y = x¹²" titolo="$y = x^2$ und $y = x^{12}$ mit der farbig dargestellten punktweisen Grenzfunktion. Sie hat den Wert $0$ auf $[0, 1)$, liegt dort also auf der $x$-Achse, und nimmt den Wert $1$ an der Stelle $x = 1$ an"}
:::

## Gleichmäßige Konvergenz

:::definizione{#convergenza-uniforme titolo="Gleichmäßige Konvergenz"}
Die Folge $(f_n)$ **konvergiert gleichmäßig** bis $f$ auf $A$, wenn für jedes $\varepsilon > 0$ $N$ vorhanden ist, sodass
$$
|f_n(x) - f(x)| < \varepsilon \qquad \text{für alle } n \geq N \text{ und für alle } x \in A .
$$
Der Unterschied zur Punktkonvergenz liegt in der Reihenfolge der Anforderungen: Der *gleiche*Index $N$ arbeitet für*alle* Punkte $x \in A$ gleichzeitig. Geometrisch ist für $n \geq N$ das Diagramm von $f_n$ in der Röhre des Radius $\varepsilon$ um den Graphen von $f$, d.h. im Streifen zwischen $f - \varepsilon$ und $f + \varepsilon$ enthalten. Gleichmäßige Konvergenz impliziert eine punktweise Konvergenz; das Gegenteil hält nicht, wie die Folge $x^n$ auf $[0, 1)$ zeigt.

::grafico{f="sin(x)+0.2*sin(5*x);sin(x)" area="sin(x)+0.3;sin(x)-0.3;0;6.6" xmin=0 xmax=6.6 ymin=-1.6 ymax=1.6 titolo="Streifen zwischen $f - \varepsilon$ und $f + \varepsilon$ mit $f(x) = \sin x$ (gestrichelt) und $\varepsilon = \dfrac{3}{10}$. Der Graph von $f_5(x) = \sin x + \dfrac{\sin(5x)}{5}$ liegt vollständig im Streifen, denn es gilt $|f_5(x) - f(x)| \leq \dfrac{1}{5}$ für jedes $x$"}
:::

:::teorema{#criterio-del-sup titolo="Supremumskriterium"}
$(f_n)$ konvergiert gleichmäßig auf $f$ auf $A$ *wenn und nur wenn*
$$
M_n = \sup_{x \in A} \, |f_n(x) - f(x)| \xrightarrow[n \to +\infty]{} 0 .
$$
Die Gleichwertigkeit ergibt sich aus der Definition, da die Bedingung $|f_n(x) - f(x)| < \varepsilon$ für jeden $x \in A$ $M_n \leq \varepsilon$ und umgekehrt die Bedingung $M_n < \varepsilon$ $|f_n(x) - f(x)| < \varepsilon$ für jeden $x \in A$ impliziert. Das Kriterium macht die Studie der gleichmäßigen Konvergenz in ein mathematisches Analyse 1 Problem: für jeden $n$ sucht man nach dem Maximum von $|f_n - f|$ auf $A$, in der Regel durch das Studium der Ableitung, und berechnet dann der Grenzwert der numerischen Folge $M_n$.
:::

:::esempio{titolo="Supremumskriterium mithilfe der Ableitung anwenden"}
$f_n(x) = x\,e^{-n x}$ von $[0, +\infty)$. Für jeden festen $x \geq 0$, $e^{-n x} \to 0$ bei $x > 0$ und $f_n(0) = 0$ ist der punktweise Grenzwert $f = 0$. Da $f_n \geq 0$ studieren wir $f_n$ selbst:
$$
f_n'(x) = e^{-n x} (1 - n x),
$$
$f_n$ erhöht sich auf $\left[0, \dfrac{1}{n}\right]$ und sinkt danach, und das Maximum ist
$$
M_n = f_n\!\left(\frac{1}{n}\right) = \frac{1}{n e} \xrightarrow[n \to +\infty]{} 0 .
$$
Daher ist die Konvergenz **gleichmäßig** am $[0, +\infty)$.

::grafico{f="x*exp(-x);x*exp(-3*x);x*exp(-8*x)" xmin=0 xmax=4 ymin=-0.04 ymax=0.45 punti="1,0.3679,pieno;0.3333,0.1226,pieno;0.125,0.046,pieno" etichette="1.1,0.39,n = 1;0.42,0.15,n = 3;0.2,0.075,n = 8" titolo="$y = x\,e^{-nx}$ für $n = 1, 3, 8$. Das Maximum liegt bei $x = \dfrac{1}{n}$, hat den Wert $\dfrac{1}{ne}$ und strebt gegen $0$"}
:::

:::attenzione
Die gleiche Folge kann auf einem Satz und nicht auf einem anderen gleichmäßig konvergieren. $f_n(x) = x^n$ konvergiert punktweise auf $0$ auf $[0, 1)$, aber $\sup_{x \in [0,1)} x^n = 1$ für alle $n$, so dass die Konvergenz **nicht gleichmäßig** auf $[0, 1)$. Bei $[0, a]$ mit $0 < a < 1$ erhalten wir $M_n = a^n \to 0$, also ist die Konvergenz **gleichmäßig**auf*jedem* Intervall $[0, a]$. Die Menge, an dem man arbeitet, ist Teil der Antwort.

::grafico{f="x^8" xmin=0 xmax=1.2 ymin=-0.1 ymax=1.2 punti="0.8,0.1678,pieno;1,1,vuoto" segmenti="0.8,0,0.8,0.1678;0,0.1678,0.8,0.1678" etichette="0.78,-0.08,a" titolo="$y = x^8$ mit $a = \dfrac{4}{5}$. Auf $[0, a]$ ist das Maximum $a^8 \approx 0{,}17$, während sich die Werte auf $[0, 1)$ dem Wert $1$ nähern, wenn $x \to 1^-$"}
:::

:::osservazione
Die Untersuchung einer Funktionsfolge folgt einem zweistufigen Schema. Zuerst berechnet man der punktweise Grenzwert $f$, Punkt für Punkt, wobei Fälle unterschieden werden, wenn der Ausdruck es erfordert. Dann untersucht man $M_n = \sup |f_n - f|$ auf dem gegebenen Satz und auf allen Teilmengen, auf denen die Konvergenz verbessert, wie in den Beispielen $[0, a] \subset [0, 1)$ oder $[\delta, +\infty) \subset (0, +\infty)$.
:::

::::teorema{#condizione-di-cauchy-uniforme titolo="Cauchy-Bedingung für gleichmäßige Konvergenz"}
Die Folge $(f_n)$ konvergiert gleichmäßig auf $A$ * wenn und nur wenn* für jede $\varepsilon > 0$ existiert $N$ so, dass
$$
|f_n(x) - f_m(x)| < \varepsilon \qquad \text{für alle } n, m \geq N \text{ und für alle } x \in A .
$$
Diese Bedingung beinhaltet nur die Bedingungen der Reihenfolge, so dass wir sie verwenden können, um eine gleichmäßige Konvergenz zu beweisen, auch wenn die Grenzfunktion unbekannt ist.

:::dimostrazione
Wenn $(f_n)$ konvergiert gleichmäßig zu $f$, festgelegt $\varepsilon > 0$ es gibt $N$ so dass $|f_n(x) - f(x)| < \dfrac{\varepsilon}{2}$ für alle $n \geq N$ und alle $x \in A$. Für $n, m \geq N$ gibt die Dreiecksungleichung
$$
|f_n(x) - f_m(x)| \leq |f_n(x) - f(x)| + |f(x) - f_m(x)| < \varepsilon .
$$
Gelte umgekehrt die angegebene Bedingung. Für jedes feste $x \in A$ erfüllt die Zahlenfolge $\bigl(f_n(x)\bigr)$ das Cauchy-Kriterium und konvergiert daher. Ihren Grenzwert bezeichnen wir mit $f(x)$. Wir wählen ein festes $\varepsilon > 0$ und das zugehörige $N$. In der Ungleichung $|f_n(x) - f_m(x)| < \varepsilon$ halten wir $n \geq N$ fest und lassen $m$ gegen $+\infty$ gehen. Wir erhalten
$$
|f_n(x) - f(x)| \leq \varepsilon \qquad \text{für alle } n \geq N \text{ und für alle } x \in A ,
$$
mit dem gleichen $N$ für alle Punkte, also gleichmäßige Konvergenz.
:::
::::

:::richiamo{titolo="Cauchy-Kriterium für Zahlenfolgen"}
Eine Folge von reellen Zahlen $(a_n)$ ist konvergierend, wenn und nur wenn für jede $\varepsilon > 0$ existiert $N$ so, dass $|a_n - a_m| < \varepsilon$ für alle $n, m \geq N$.
:::

## Stetigkeit der Grenzfunktion bei gleichmäßiger Konvergenz

::::teorema{#continuita-del-limite-uniforme titolo="Stetigkeit der Grenzfunktion bei gleichmäßiger Konvergenz"}
Wenn die $f_n$ auf $A$ und $f_n \to f$ gleichmäßig auf $A$ bleiben, dann ist $f$ **continue** von $A$. Das Theorem wird auch * durch Kontraposition*verwendet, wenn der punktweise Grenzwert der stetigen Funktionen unstetig ist, wie bei $x^n$ auf $[0, 1]$, kann die Konvergenz**nicht gleichmäßig sein**.

:::dimostrazione
Fix $x_0 \in A$ und $\varepsilon > 0$. Durch gleichmäßige Konvergenz gibt es einen Index $n$, sodass
$$
|f_n(x) - f(x)| < \frac{\varepsilon}{3} \qquad \text{für alle } x \in A .
$$
Da $f_n$ bei $x_0$ stetig ist, gibt es $\delta > 0$ solcher, dass $|f_n(x) - f_n(x_0)| < \dfrac{\varepsilon}{3}$ für jede $x \in A$ mit $|x - x_0| < \delta$. Für solche $x$ gibt die **Dreiecksungleichung**
$$
\begin{aligned}
|f(x) - f(x_0)|
&\leq |f(x) - f_n(x)| + |f_n(x) - f_n(x_0)| + |f_n(x_0) - f(x_0)| \\[4pt]
&< \frac{\varepsilon}{3} + \frac{\varepsilon}{3} + \frac{\varepsilon}{3} = \varepsilon ,
\end{aligned}
$$
$f$ ist also bei $x_0$ stetig. $x_0$ ist ein willkürlicher Punkt von $A$, $f$ ist**stetig** auf $A$.
:::
::::

:::attenzione
Die Umkehrung des Satzes gilt *nicht*. Auch wenn die Konvergenz nicht gleichmäßig ist, kann die punktweise Grenzfunktion stetig sein. $f_n(x) = n x (1 - x)^n$ von $[0, 1]$ konvergiert punktweise gegen $0$, also gegen eine stetige Funktion. Das Maximum liegt bei $x = \dfrac{1}{n+1}$ und $\left(\dfrac{n}{n+1}\right)^{n+1} \to \dfrac{1}{e} \neq 0$, sodass die Konvergenz **nicht gleichmäßig** ist.

::grafico{f="3*x*(1-x)^3;10*x*(1-x)^10;40*x*(1-x)^40" xmin=0 xmax=1.05 ymin=-0.04 ymax=0.45 asintoti="y=0.3679" etichette="0.42,0.3,n = 3;0.17,0.39,n = 10;0.04,0.41,n = 40" titolo="$y = nx(1 - x)^n$ für $n = 3, 10, 40$. Die Spitze wandert in Richtung $0$, ihre Höhe strebt jedoch gegen $\dfrac{1}{e}$ (gestrichelte Gerade)"}
:::

## Grenzübergang unter dem Integralzeichen

:::teorema{#scambio-limite-integrale titolo="Grenzübergang unter dem Integralzeichen"}
Wenn die $f_n$ auf $[a, b]$ und $f_n \to f$ gleichmäßig auf $[a, b]$ stetig sind, dann ist $f$ stetig, also integrierbar, und
$$
\lim_{n \to +\infty} \int_a^b f_n(x)\,dx = \int_a^b f(x)\,dx .
$$
Die Schlussfolgerung ergibt sich aus der Schätzung
$$
\left| \int_a^b f_n(x)\,dx - \int_a^b f(x)\,dx \right|
\leq \int_a^b |f_n(x) - f(x)|\,dx
\leq (b - a) \, M_n ,
$$
seit $M_n = \sup_{[a,b]} |f_n - f| \to 0$ durch gleichmäßige Konvergenz. Das Theorem ermöglicht es, der Rand einer Folge von Integralen zu berechnen, ohne die *individuellen* Integralen zu berechnen: man integriert die Grenzfunktion direkt.
:::

:::attenzione
Bei punktueller Konvergenz *allein* kann der Austausch von Grenzwert und Integral **fehlschlagen**. $f_n(x) = 2 n^2 x \, e^{-n^2 x^2}$ auf $[0, 1]$ konvergiert punktweise auf $0$, aber
$$
\int_0^1 2 n^2 x \, e^{-n^2 x^2} dx
= \Bigl[ -e^{-n^2 x^2} \Bigr]_0^1
= 1 - e^{-n^2} \xrightarrow[n \to +\infty]{} 1 \neq 0 .
$$
Die Fläche unter dem Graphen konzentriert sich in einem immer größeren und schmaleren Peak nahe $0$, die punktweise Konvergenz nicht kontrolliert.

::grafico{f="2*x*exp(-x*x);8*x*exp(-4*x*x);32*x*exp(-16*x*x)" area="32*x*exp(-16*x*x);0;0;1" xmin=0 xmax=1.15 ymin=-0.2 ymax=3.8 etichette="0.75,1,n = 1;0.42,1.85,n = 2;0.22,3.55,n = 4" titolo="$y = 2n^2 x\,e^{-n^2 x^2}$ für $n = 1, 2, 4$. Nahe $0$ wird die Spitze höher und schmaler. Die Fläche über $[0, 1]$, für $n = 4$ farbig dargestellt, hat den Inhalt $1 - e^{-n^2}$"}
:::

## Vertauschung von Grenzwert und Ableitung bei Funktionenfolgen

:::teorema{#derivazione-per-successioni titolo="Satz über die Differentiation von Funktionenfolgen"}
$f_n \in C^1([a, b])$ so sein, dass
$$
\begin{cases}
f_n(x_0) \text{ konvergiert für mindestens einen Punkt } x_0 \in [a, b] \\[4pt]
f_n' \to g \text{ gleichmäßig auf } [a, b]
\end{cases}
$$
$f_n$ konvergiert dann gleichmäßig auf $[a, b]$ zu einer Funktion $f \in C^1([a, b])$ und $f' = g$, das heißt,
$$
\left( \lim_{n \to +\infty} f_n \right)' = \lim_{n \to +\infty} f_n' .
$$
Die gleichmäßige Konvergenzhypothese betrifft die Ableitungen $f_n'$, *nicht* die $f_n$: Eine gleichmäßige Konvergenz der $f_n$ allein gibt keine Informationen über die Ableitungen, wie das nachfolgende Gegenbeispiel zeigt. Der Beweis schreibt $f_n(x) = f_n(x_0) + \displaystyle\int_{x_0}^{x} f_n'(t)\,dt$ und gilt **überschreitend auf der Grenzwert unter dem integralen Vorzeichen** auf die Ableitungen.
:::

:::attenzione
$f_n(x) = \dfrac{\sin(n^2 x)}{n}$ konvergiert gleichmäßig auf $0$ auf $\mathbb{R}$, weil $\sup_{\mathbb{R}} |f_n| = \dfrac{1}{n} \to 0$. Die Ableitungen sind $f_n'(x) = n \cos(n^2 x)$, und bei $x = 0$ haben wir $f_n'(0) = n \to +\infty$, während die Ableitung des Limits $0$ ist. Aus der gleichmäßigen Konvergenz der $f_n$ **nicht folgen** Konvergenz der Ableitungen.

::grafico{f="sin(9*x)/3;3*x" xmin=-1.5 xmax=1.5 ymin=-1.1 ymax=1.1 uguale=1 titolo="$y = \dfrac{\sin(9x)}{3}$, also $n = 3$. Die Werte liegen zwischen $-\dfrac{1}{3}$ und $\dfrac{1}{3}$, doch die Tangente im Ursprung (gestrichelt) hat die Steigung $3 = n$"}
:::

## Funktionenreihen

:::definizione{#serie-di-funzioni titolo="Funktionenreihen und punktweise Konvergenz"}
Bei einer Folge von Funktionen $f_n : A \to \mathbb{R}$ ist die **Reihe von Funktionen**$\displaystyle\sum_{n=1}^{\infty} f_n$ die Folge von**partialen Summen**
$$
s_N(x) = \sum_{n=1}^{N} f_n(x) .
$$
Die Reihe **konvergiert punktweise** bei $x \in A$, wenn die numerische Reihe $\displaystyle\sum_{n=1}^{\infty} f_n(x)$ zusammenläuft; die Summe ist die Funktion $f(x) = \displaystyle\lim_{N \to +\infty} s_N(x)$, die auf dem Satz der Konvergenz definiert ist. Für jedes feste $x$ wird die Prüfung für numerische Reihen (Vergleich, Verhältnis, Wurzel, Wechselreihe) durchgeführt, für die wir uns auf das Kapitel über Reihen in Mathematischer Analyse 1 beziehen.
:::

:::definizione{#convergenza-uniforme-serie titolo="Gleichmäßige Konvergenz einer Reihe"}
Die Reihe $\sum f_n$ **konvergiert gleichmäßig** auf $A$, wenn die Reihenfolge der Teilsummen $s_N$ auf $A$ gleichmäßig zur Summe $f$ zusammenläuft, d.h. wenn
$$
\sup_{x \in A} \, \bigl| f(x) - s_N(x) \bigr|
= \sup_{x \in A} \, \left| \sum_{n = N+1}^{\infty} f_n(x) \right|
\xrightarrow[N \to +\infty]{} 0 .
$$
Die zu kontrollierende Menge ist der $N$-te **reminder** der Reihe. Da die Summe $f$ im Allgemeinen nicht explizit bekannt ist, wird diese Bedingung selten direkt überprüft; der normale Konvergenztest ersetzt sie durch eine Bedingung, die allein auf den Termen $f_n$ beruht.
:::

:::definizione{#convergenza-totale titolo="Normale Konvergenz"}
Die Reihe $\sum f_n$ **konvergt normalerweise** auf $A$, wenn es eine numerische Folge $(M_n)$, so dass
$$
\begin{cases}
|f_n(x)| \leq M_n \ \text{ für alle } x \in A \\[4pt]
\displaystyle\sum_{n=1}^{\infty} M_n \ \text{ konvergiert}
\end{cases}
$$
Die schärfste Wahl ist $M_n = \sup_{A} |f_n|$: Normale Konvergenz entspricht der Konvergenz der numerischen Reihe $\sum_n \sup_A |f_n|$. Die Bedingung wird durch Grenzwert jedes Terms, *ohne* die Summe der Reihe kennend, überprüft, und aus diesem Grund ist es das Standard-Arbeitswerkzeug in Übungen.
:::

::::teorema{#totale-implica-uniforme titolo="Weierstraßsches Majorantenkriterium und der Schluss von normaler auf gleichmäßige Konvergenz"}
Wenn $\sum f_n$ normal auf $A$ konvergiert, dann konvergiert er **absolut**an jedem Punkt von $A$ und**gleichmäßig** auf $A$. Die Kette zwischen den Termen der Konvergenz ist
$$
\text{normal} \implies \text{gleichmäßig} \implies \text{punktweise},
$$
und *weder* der beiden Implikationen kann umgekehrt werden.

:::dimostrazione
$(M_n)$ sei wie in der Definition der normalen Konvergenz. Für jeden festen $x \in A$ haben wir $0 \leq |f_n(x)| \leq M_n$ und die Reihe $\sum M_n$ konvergiert, so dass durch den **Vergleichstest** die Reihe $\sum |f_n(x)|$ konvergiert. Daher konvergiert die Reihe absolut, also punktweise, und hat eine Summe $f(x)$ an jedem Punkt von $A$. Für die $N$-te Rest, für alle $x \in A$ haben wir
$$
\bigl| f(x) - s_N(x) \bigr|
= \left| \sum_{n=N+1}^{\infty} f_n(x) \right|
\leq \sum_{n=N+1}^{\infty} |f_n(x)|
\leq \sum_{n=N+1}^{\infty} M_n ,
$$
$\sup_{A} |f - s_N| \leq \displaystyle\sum_{n=N+1}^{\infty} M_n$. Da die Reihe $\sum M_n$ konvergiert, neigt ihr Rest zu $0$ als $N \to +\infty$, daher ist die Konvergenz **uniform** am $A$.
:::
::::

:::richiamo{titolo="Vergleichskriterium"}
Wenn $0 \leq a_n \leq b_n$ schließlich und $\sum b_n$ konvergiert, dann $\sum a_n$ **konvergiert**.
:::

:::esempio{titolo="Normale Konvergenz auf ℝ"}
$\displaystyle\sum_{n=1}^{\infty} \frac{\cos(n x)}{2^n}$ von $\mathbb{R}$. Da $|\cos(n x)| \leq 1$ für jeden $x$ haben wir
$$
\left| \frac{\cos(n x)}{2^n} \right| \leq \frac{1}{2^n} = M_n ,
$$
und die geometrische Reihe $\sum \dfrac{1}{2^n}$ konvergiert. Daher ordnet sich die Reihe **normal** auf $\mathbb{R}$, also auch gleichmäßig und punktweise an jedem Punkt.

::grafico{f="(0.5*cos(x)-0.25)/(1.25-cos(x));cos(x)/2;cos(x)/2+cos(2*x)/4" legenda="y = f(x);y = s_1(x);y = s_2(x)" xmin=-3.5 xmax=3.5 ymin=-0.8 ymax=1.2 titolo="Reihensumme (farbig) und Partialsummen $s_1$ (gestrichelt) und $s_2$ (rot). Auf ganz $\mathbb{R}$ beträgt die Abweichung zwischen $s_N$ und der Summe höchstens $\dfrac{1}{2^N}$"}
:::

:::attenzione
Normale Konvergenz ist eine *ausreichende*, aber *nicht notwendige* Voraussetzung für eine gleichmäßige Konvergenz. Die Reihe $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^n}{n + x^2}$ konvergiert punktweise auf $\mathbb{R}$ durch den **alternierenden Reihentest**und der Rest erfüllt $|f(x) - s_N(x)| \leq \dfrac{1}{N + 1 + x^2} \leq \dfrac{1}{N+1} \to 0$, so dass die Konvergenz**uniform** auf $\mathbb{R}$ ist. $\sup_{\mathbb{R}} \left| \dfrac{(-1)^n}{n + x^2} \right| = \dfrac{1}{n}$ und die harmonische Reihe unterscheiden sich jedoch, so dass die Konvergenz **nicht normal ist**.
:::

:::richiamo{titolo="Leibniz-Kriterium"}
Wenn $(a_n)$ abnimmt und $a_n \to 0$, die Reihe $\sum (-1)^n a_n$ **konverges** und der Rest $|s - s_N| \leq a_{N+1}$ erfüllt.
:::

## Stetigkeit, gliedweise Integration und Differentiation

Die auf die Partialsummen $s_N$ angewandten Limitsätze für Folgen geben die folgenden drei Ergebnisse.

:::teorema{#continuita-della-somma titolo="Stetigkeit der Summenfunktion"}
Wenn die $f_n$ auf $A$ stetig sind und die Reihe $\sum f_n$ gleichmäßig auf $A$ konvergiert (insbesondere wenn sie vollständig konvergiert), ist die Summe $f$ **continuity** von $A$. Die Erklärung folgt der **Stetigkeit der gleichmäßigen Grenzwert**, da die Partialsummen $s_N$ als Endbeträge für laufende Funktionen weiterlaufen. Stetigkeit ist ein lokales Eigentum, so dass sie zu dem Schluss, dass $f$ ist stetig auf $A$ Die Gesamtkonvergenz auf *alle* Intervall geschlossen und limitiert Inhalt in $A$; Diese Beobachtung wird verwendet, wenn die Gesamtkonvergenz auf allen $A$ Das gibt es nicht.
:::

:::teorema{#integrazione-termine-a-termine titolo="Gliedweise Integration"}
Wenn die $f_n$ auf $[a, b]$ stetig sind und die Reihe $\sum f_n$ auf $[a, b]$ mit Summe $f$ gleichmäßig zusammenläuft, dann
$$
\int_a^b f(x)\,dx = \sum_{n=1}^{\infty} \int_a^b f_n(x)\,dx .
$$
Die Aussage folgt von **überschreiten bis zum Rand unter dem integralen Vorzeichen**, die auf den $s_N$ angewendet wird, da das integrale von $s_N$ die Teilsumme der Integralen-Reihe ist. Das Theorem verwandelt das Integral einer unendlichen Summe, im Allgemeinen nicht direkt berechenbar, in die numerische Reihe der Integrale der einzelnen Terme.
:::

:::teorema{#derivazione-termine-a-termine titolo="Gliedweise Differentiation"}
$f_n \in C^1([a, b])$ so sein, dass
$$
\begin{cases}
\displaystyle\sum f_n(x_0) \ \text{ konvergiert für mindestens einen Punkt } x_0 \in [a, b] \\[4pt]
\displaystyle\sum f_n' \ \text{ konvergiert gleichmäßig auf } [a, b]
\end{cases}
$$
Dann konvergiert die Reihe $\sum f_n$ gleichmäßig auf $[a, b]$, die Summe $f$ ist der Klasse $C^1$ und
$$
f'(x) = \sum_{n=1}^{\infty} f_n'(x) .
$$
Die Aussage ist das **Differenzierungssatz für Folgen**, die auf die Teilsummen angewendet werden. In Übungen wird die Voraussetzung über die Reihe der Ableitungen fast immer durch die **normale Konvergenz** von $\sum f_n'$ verifiziert.
:::

:::esempio{titolo="Gliedweise Differentiation"}
$f(x) = \displaystyle\sum_{n=1}^{\infty} \frac{\sin(n x)}{n^3}$ von $\mathbb{R}$. Die Reihe **konvergiert normal**auf $\mathbb{R}$, weil $\left| \dfrac{\sin(n x)}{n^3} \right| \leq \dfrac{1}{n^3}$ und $\sum \dfrac{1}{n^3}$ konvergieren, so dass $f$ definiert und**stetig** auf $\mathbb{R}$. Die Reihe der Ableitungen ist
$$
\sum_{n=1}^{\infty} \frac{\cos(n x)}{n^2},
$$
die normal auf $\mathbb{R}$ mit $M_n = \dfrac{1}{n^2}$ konvergiert. *Beide* Theorien des Theorem werden auf jedem Bereich von $[-a, a]$, dann $f \in C^1(\mathbb{R})$ und $f'(x) = \displaystyle\sum_{n=1}^{\infty} \frac{\cos(n x)}{n^2}$ überprüft.
:::
