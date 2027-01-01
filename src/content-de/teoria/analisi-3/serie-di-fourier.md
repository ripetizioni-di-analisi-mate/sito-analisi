---
titolo: "Fourierreihen"
sommario: "Wie man eine periodische Funktion in eine Sinus- und Kosinusreihe entwickelt, die Koeffizienten berechnet und die Konvergenzstellen und die Art der Konvergenz bestimmt. Die Parsevalsche Gleichung verknüpft die Funktion mit ihren Koeffizienten."
---

## Periodische Funktionen und trigonometrische Polynome

:::definizione{#funzione-periodica titolo="Periodische Funktion"}
Eine Funktion $f : \mathbb{R} \to \mathbb{R}$ heißt **periodisch** mit der Periode $T > 0$, wenn $f(x + T) = f(x)$ für alle $x \in \mathbb{R}$ gilt. Eine zunächst nur auf $[-\pi, \pi)$ definierte Funktion lässt sich eindeutig zu einer $2\pi$-periodischen Funktion auf $\mathbb{R}$ fortsetzen. Diese **periodische Fortsetzung** erhält man, indem man die Funktionswerte auf den Intervallen $[\pi, 3\pi)$, $[-3\pi, -\pi)$ und so weiter wiederholt. Bei einer integrierbaren $T$-periodischen Funktion hängt das Integral über eine volle Periode *nicht* vom Anfangspunkt ab.
$$
\int_{a}^{a + T} f(x)\, dx = \int_{0}^{T} f(x)\, dx
\qquad \text{für alle } a \in \mathbb{R} .
$$
Periodische Funktionen beschreiben Phänomene, die sich wiederholen, wie Schwingungen, Wellen und Signale. Die Theorie wird für den Zeitraum $2\pi$ entwickelt, die gemeinsame Periode von $\sin x$ und $\cos x$ und wird durch eine Änderung der Variablen auf eine beliebige Periode übertragen.

::grafico{f="(x-2*pi*floor((x+pi)/(2*pi)))" xmin=-10 xmax=10 ymin=-4.5 ymax=4.5 punti="-9.4248,-3.1416,pieno;-9.4248,3.1416,vuoto;-3.1416,-3.1416,pieno;-3.1416,3.1416,vuoto;3.1416,-3.1416,pieno;3.1416,3.1416,vuoto;9.4248,-3.1416,pieno;9.4248,3.1416,vuoto" titolo="$2\pi$-periodische Fortsetzung von $f(x) = x$ für $x \in [-\pi, \pi)$. Der Abschnitt auf $[-\pi, \pi)$ wiederholt sich in jeder Periode mit einem Sprung an den Stellen $\pi + 2k\pi$"}
:::

:::definizione{#polinomio-trigonometrico titolo="Trigonometrisches Polynom"}
Eine **trigonometrische Polynom** der Klasse $N$ ist eine Formfunktion
$$
s_N(x) = \frac{a_0}{2} + \sum_{n=1}^{N} \bigl( a_n \cos(nx) + b_n \sin(nx) \bigr),
$$
mit $a_0, a_1, \dots, a_N, b_1, \dots, b_N \in \mathbb{R}$. Jedes trigonometrische Polynom ist $2\pi$-periodisch und **unendlich differenzierbar**, da es eine endliche Summe von Sinus und Kosinus ist. Trigonometrische Polynome sind die Bausteine der Theorie: Die Fourierreihe stellt eine periodische Funktion als Rand der trigonometrischen Polynome dar, ebenso wie die Taylorreihe einer analytischen Funktion sie lokal als Rand der algebraischen Polynome darstellt.
:::

## Orthogonalität des trigonometrischen Systems

::::teorema{#ortogonalita titolo="Orthogonalität des trigonometrischen Systems"}
Für jedes Paar von Ganzzahl $n, m \geq 1$ halten sich folgende Relationen:
$$
\begin{gathered}
\int_{-\pi}^{\pi} \cos(nx) \cos(mx)\, dx =
\begin{cases}
0 & \text{falls } n \neq m \\
\pi & \text{falls } n = m
\end{cases}
\\[8pt]
\int_{-\pi}^{\pi} \sin(nx) \sin(mx)\, dx =
\begin{cases}
0 & \text{falls } n \neq m \\
\pi & \text{falls } n = m
\end{cases}
\\[8pt]
\int_{-\pi}^{\pi} \sin(nx) \cos(mx)\, dx = 0,
\qquad
\int_{-\pi}^{\pi} \cos(nx)\, dx = \int_{-\pi}^{\pi} \sin(nx)\, dx = 0 .
\end{gathered}
$$
Auf $[-\pi, \pi]$ hat das Produkt aus zwei verschiedenen Funktionen des Systems $1, \cos x, \sin x, \cos(2x), \sin(2x), \dots$ **null Integral**. Diese Eigenschaft ermöglicht es, den *einen* Koeffizienten in einer Zeit bei der Erweiterung einer Funktion zu isolieren, und es ist die Grundlage der Formeln für die Fourier Koeffizienten.

::grafico{f="sin(x)*sin(2*x)" area="sin(x)*sin(2*x);0;-3.1416;3.1416" xmin=-3.8 xmax=3.8 ymin=-1.1 ymax=1.1 asintoti="x=-3.1416;x=3.1416" titolo="$y = \sin x \sin(2x)$ auf $[-\pi, \pi]$. Die Flächen oberhalb und unterhalb der $x$-Achse sind gleich groß, daher ist das Integral null"}

:::dimostrazione
Für jede ganze Zahl $k \neq 0$ haben wir $\displaystyle\int_{-\pi}^{\pi} \cos(kx)\, dx = \left[ \frac{\sin(kx)}{k} \right]_{-\pi}^{\pi} = 0$, seit $\sin(k\pi) = 0$; das Integral von $\sin(kx)$ ist Null, weil die Funktion auf dem symmetrischen Intervall seltsam ist. Für die Produkte wenden wir die **product-to-sum Formeln** an:
$$
\cos(nx)\cos(mx) = \frac{\cos\bigl((n-m)x\bigr) + \cos\bigl((n+m)x\bigr)}{2} .
$$
Wenn $n \neq m$ beide Terme cosines von nichtzero integer multiples von $x$ sind, sind ihre Integrale Null. Wenn $n = m$ die erste Term $\cos 0 = 1$ ist, ist daher
$$
\int_{-\pi}^{\pi} \cos^2(nx)\, dx = \int_{-\pi}^{\pi} \frac{1 + \cos(2nx)}{2}\, dx = \pi .
$$
Für die Sinus benutzen wir $\sin(nx)\sin(mx) = \dfrac{\cos\bigl((n-m)x\bigr) - \cos\bigl((n+m)x\bigr)}{2}$ und argumentieren auf die gleiche Weise. Schließlich ist $\sin(nx)\cos(mx)$ eine ungerade Funktion, da sie das Produkt einer ungeraden und einer ebenen Funktion ist, daher ist ihr Integral über $[-\pi, \pi]$ **null**.
:::
::::

## Fourierkoeffizienten und Fourierreihen

::::proposizione{#coefficienti-di-un-polinomio titolo="Koeffizienten eines trigonometrischen Polynoms"}
Wenn $f$ das trigonometrische Polynom $\dfrac{a_0}{2} + \displaystyle\sum_{n=1}^{N} \bigl( a_n \cos(nx) + b_n \sin(nx) \bigr)$ ist, dann für alle $n = 0, 1, \dots, N$ und $m = 1, \dots, N$
$$
a_n = \frac{1}{\pi} \int_{-\pi}^{\pi} f(x) \cos(nx)\, dx,
\qquad
b_m = \frac{1}{\pi} \int_{-\pi}^{\pi} f(x) \sin(mx)\, dx .
$$
Die Koeffizienten eines trigonometrischen Polynoms werden von der Funktion durch ein Integral wiedergefunden. Die gleichen Formeln sind für *jede* integrable Funktion sinnvoll, und dies schlägt vor, sie als die Definition der Koeffizienten für eine beliebige periodische Funktion anzunehmen.

:::dimostrazione
Multiplizieren $f$ durch $\cos(mx)$ und integrieren über $[-\pi, \pi]$; da die Summe endlich ist, verteilt sich das Integral über die Terme. Mit der **orthogonalität des trigonometrischen Systems**hat jeder Term Null integral,*außer* der mit $\cos(mx) \cos(mx)$, was $a_m \pi$ entspricht. Daher ist $\displaystyle\int_{-\pi}^{\pi} f(x)\cos(mx)\, dx = a_m \pi$, das heißt die Formel für $a_m$. Für $m = 0$ integrieren wir $f$ direkt: jeder Sinus und jeder Kosinus hat Null integral und was bleibt ist $\dfrac{a_0}{2} \cdot 2\pi = a_0 \pi$. Die Multiplikation um $\sin(mx)$ gibt die Formel für $b_m$ auf die gleiche Weise.
:::
::::

:::richiamo{titolo="Orthogonalität des trigonometrischen Systems"}
Für Ganzzahl $n, m \geq 1$: $\displaystyle\int_{-\pi}^{\pi} \cos(nx)\cos(mx)\, dx$ und $\displaystyle\int_{-\pi}^{\pi} \sin(nx)\sin(mx)\, dx$ gleich $0$ für $n \neq m$ und $\pi$ für $n = m$; $\displaystyle\int_{-\pi}^{\pi} \sin(nx)\cos(mx)\, dx = 0$ immer.
:::

:::definizione{#coefficienti-di-fourier titolo="Fourierkoeffizienten"}
$f$ sei eine $2\pi$-periodische Funktion, die auf $[-\pi, \pi]$ integriert sei. Die **Fourier-Kohärenz** von $f$ sind
$$
a_n = \frac{1}{\pi} \int_{-\pi}^{\pi} f(x) \cos(nx)\, dx \quad (n \geq 0),
\qquad
b_n = \frac{1}{\pi} \int_{-\pi}^{\pi} f(x) \sin(nx)\, dx \quad (n \geq 1).
$$
Die konstante Laufzeit der Erweiterung beträgt $\dfrac{a_0}{2}$, und die Division von $2$ macht die Formel für $a_n$ halten auch für $n = 0$ ohne Ausnahmen. Der Wert $\dfrac{a_0}{2} = \dfrac{1}{2\pi} \displaystyle\int_{-\pi}^{\pi} f(x)\, dx$ ist das **Mittel** von $f$ über eine Periode.
:::

:::definizione{#serie-di-fourier titolo="Fourierreihen"}
Die **Fourier Reihe** von $f$ ist die Funktionenreihe
$$
f(x) \sim \frac{a_0}{2} + \sum_{n=1}^{\infty} \bigl( a_n \cos(nx) + b_n \sin(nx) \bigr),
$$
$a_n$ und $b_n$ sind die Fourier-Koeffizienten von $f$. Das Symbol $\sim$ zeigt an, dass die Reihe zu $f$ gehört. Es bedeutet *nicht*, dass die Summe gleich $f(x)$ ist. Die Konvergenz der Reihe und der Wert der Summe sind getrennte Fragen, die mithilfe der Sätze über punktweise und gleichmäßige Konvergenz gelöst werden.
:::

:::esempio{titolo="Fourierreihe der Sägezahnfunktion"}
$f$ sei die $2\pi$-periodische Fortsetzung von $f(x) = x$, $x \in [-\pi, \pi)$. Die Funktion $x \cos(nx)$ ist **ungerade**, also $a_n = 0$ für jeden $n \geq 0$. Für $b_n$ ist **Einbauteil**:
$$
\begin{aligned}
b_n &= \frac{1}{\pi} \int_{-\pi}^{\pi} x \sin(nx)\, dx \\[6pt]
&= \frac{1}{\pi} \left[ -\frac{x \cos(nx)}{n} \right]_{-\pi}^{\pi} + \frac{1}{\pi} \int_{-\pi}^{\pi} \frac{\cos(nx)}{n}\, dx \\[6pt]
&= \frac{1}{\pi} \cdot \left( -\frac{2\pi \cos(n\pi)}{n} \right) + 0
= \frac{2\,(-1)^{n+1}}{n} ,
\end{aligned}
$$
seit $\cos(n\pi) = (-1)^n$. Die Fourierreihe ist
$$
x \sim \sum_{n=1}^{\infty} \frac{2\,(-1)^{n+1}}{n} \sin(nx)
= 2 \sin x - \sin(2x) + \frac{2}{3} \sin(3x) - \cdots
$$

::grafico{f="(x-2*pi*floor((x+pi)/(2*pi)));2*sin(x)-sin(2*x)+2*sin(3*x)/3;2*(sin(x)-sin(2*x)/2+sin(3*x)/3-sin(4*x)/4+sin(5*x)/5-sin(6*x)/6+sin(7*x)/7-sin(8*x)/8+sin(9*x)/9-sin(10*x)/10)" legenda="y = f(x);y = s_3(x);y = s_{10}(x)" xmin=-7 xmax=7.3 ymin=-4.5 ymax=4.5 punti="-3.1416,0,pieno;3.1416,0,pieno" titolo="Sägezahnfunktion mit den Partialsummen $s_3$ (gestrichelt) und $s_{10}$ (rot). An den Sprungstellen $\pm\pi$ hat jede Partialsumme den Wert $0$"}
:::

## Gerade und ungerade Funktionen

:::proposizione{#serie-di-coseni-e-di-seni titolo="Reine Kosinus- und Sinusreihen"}
$f$ sei eine $2\pi$-periodische Funktion, die auf $[-\pi, \pi]$ integriert sei.

- Wenn $f$ gleich ist, dann $b_n = 0$ für alle $n \geq 1$ und $a_n = \dfrac{2}{\pi} \displaystyle\int_{0}^{\pi} f(x) \cos(nx)\, dx$: Die Reihe enthält **nur Kosinen**.
- Wenn $f$ seltsam ist, dann $a_n = 0$ für alle $n \geq 0$ und $b_n = \dfrac{2}{\pi} \displaystyle\int_{0}^{\pi} f(x) \sin(nx)\, dx$: Die Reihe enthält **nur Sinus**.

Der Satz folgt aus der Parität der Produkte: wenn $f$ ist gleich, $f(x)\sin(nx)$ ist seltsam und sein integraler über das symmetrische Intervall $[-\pi, \pi]$ ist Null, während $f(x)\cos(nx)$ ist gleich und sein integraler ist doppelt so integraler über $[0, \pi]$; für ungerade $f$ werden die Rollen ausgetauscht. Die Symmetrie erkennen, bevor sie die Arbeit halbiert, ist daher der **parity check** der erste Schritt der *jeden* Fourierreihenerweiterung.
:::

:::esempio{titolo="Fourierreihe von x²"}
$f$ sei die $2\pi$-periodische Fortsetzung von $f(x) = x^2$, $x \in [-\pi, \pi]$. Die Funktion ist **gerade**, daher werden $b_n = 0$ und nur die $a_n$ benötigt. Der Koeffizient $a_0$ entspricht
$$
a_0 = \frac{2}{\pi} \int_{0}^{\pi} x^2\, dx = \frac{2}{\pi} \cdot \frac{\pi^3}{3} = \frac{2\pi^2}{3} .
$$
Für $n \geq 1$ Ja **Teile** zwei Mal; die Terme mit $\sin(n\pi)$ Sie sind nichts, also
$$
\begin{aligned}
a_n &= \frac{2}{\pi} \int_{0}^{\pi} x^2 \cos(nx)\, dx
= \frac{2}{\pi} \left( \left[ \frac{x^2 \sin(nx)}{n} \right]_0^{\pi} - \frac{2}{n} \int_0^{\pi} x \sin(nx)\, dx \right) \\[6pt]
&= -\frac{4}{n\pi} \left( \left[ -\frac{x \cos(nx)}{n} \right]_0^{\pi} + \frac{1}{n} \int_0^{\pi} \cos(nx)\, dx \right)
= \frac{4 \cos(n\pi)}{n^2}
= \frac{4\,(-1)^{n}}{n^2} .
\end{aligned}
$$
Die Fourierreihe ist
$$
x^2 \sim \frac{\pi^2}{3} + \sum_{n=1}^{\infty} \frac{4\,(-1)^{n}}{n^2} \cos(nx) .
$$

::grafico{f="(x-2*pi*floor((x+pi)/(2*pi)))*(x-2*pi*floor((x+pi)/(2*pi)));pi^2/3-4*cos(x);pi^2/3-4*cos(x)+cos(2*x)" xmin=-10 xmax=10 ymin=-1.5 ymax=11 titolo="Periodische Fortsetzung von $x^2$ mit den Partialsummen $s_1 = \dfrac{\pi^2}{3} - 4\cos x$ (gestrichelt) und $s_2 = \dfrac{\pi^2}{3} - 4\cos x + \cos(2x)$ (rot)"}
:::

## Punktweise Konvergenz

Die Terme der punktweisen, gleichmäßigen und normalen Konvergenz für Funktionenreihen werden im Kapitel über Folgen und Funktionenreihen behandelt.

:::richiamo{titolo="Punktweise Konvergenz einer Funktionenreihe"}
Die Funktionenreihe $\sum f_n$ **konvergiert punktweise** bei $x$, wenn die numerische Reihe $\sum f_n(x)$ zusammenläuft; sie konvergiert punktweise auf einem Satz $I$, wenn sie an jedem Punkt von $I$ zusammenläuft.
:::

:::definizione{#regolare-a-tratti titolo="Stückweise glatte Funktion"}
$f : \mathbb{R} \to \mathbb{R}$, eine $2\pi$-periodische Funktion, ist **stückweise glatt**, wenn es eine Partition $-\pi = x_0 < x_1 < \dots < x_k = \pi$ gibt, so dass $f$ mit einem stetigen Ableitung auf jedem offenen Intervall $(x_{i-1}, x_i)$ differenzierbar ist, und an jedem Punkt $x_i$ die einseitigen Grenzwerte von $f$ und $f'$ existieren und endlich sind. Eine reguläre Funktion kann eine Zahl haben *Fertig* Überspringen zu einem Zeitpunkt; an den Sprungpunkten sind mit $f(x^+)$ und $f(x^-)$ die rechte und der linksseitige Grenzwert. Die Klasse umfasst die Funktionen, die in den Übungen erfüllt werden, wie z.B. Schrittfunktionen, die Sägezahnwelle und die periodischen Erweiterungen von Polynomen, und in dieser Klasse haben die Konvergenztheorien eine einfache Aussage.
:::

:::teorema{#convergenza-puntuale titolo="Satz über punktweise Konvergenz"}
$f$ eine $2\pi$-periodische, stückweise glatte Funktion sein. Dann ist die Fourier-Reihe von $f$ **konverges**bei*jeden* Punkt $x \in \mathbb{R}$ und ihre Summe gleich
$$
\frac{a_0}{2} + \sum_{n=1}^{\infty} \bigl( a_n \cos(nx) + b_n \sin(nx) \bigr)
= \frac{f(x^+) + f(x^-)}{2} .
$$
An den Punkten, an denen $f$ stetig ist, fallen die beiden einseitigen Grenzwerte mit $f(x)$ zusammen, daher beträgt die Summe der Reihe $f(x)$; an den Sprungpunkten ist die Summe das **Mittel der beiden einseitigen Werte**, egal welcher Wert $f$ an diesem Punkt zugeordnet wird. Der Nachweis erfordert die Untersuchung des Dirichlet-Kerns und bleibt den Referenztexten überlassen. Das Theorem verwandelt das Symbol $\sim$ in eine Gleichheit, die Punkt für Punkt hält, und die Bewertung der Gleichheit an ausgewählten Punkten ist die Methode, mit der Summen der numerischen Reihen aus Fourier-Reihe erhalten werden.

::grafico{f="sign(sin(x));4/pi*(sin(x)+sin(3*x)/3);4/pi*(sin(x)+sin(3*x)/3+sin(5*x)/5+sin(7*x)/7+sin(9*x)/9+sin(11*x)/11+sin(13*x)/13+sin(15*x)/15)" legenda="y = f(x);y = s_3(x);y = s_{15}(x)" xmin=-7 xmax=7.3 ymin=-1.6 ymax=1.6 punti="-3.1416,0,pieno;0,0,pieno;3.1416,0,pieno" titolo="Rechteckwelle ($-1$ auf $(-\pi, 0)$ und $1$ auf $(0, \pi)$) mit den Partialsummen bis $\sin(3x)$ (gestrichelt) und bis $\sin(15x)$ (rot). An den Sprungstellen hat jede Partialsumme den Wert $0$, den Mittelwert der einseitigen Grenzwerte"}
:::

:::esempio{titolo="Summe der Reihe Σ 1/n²"}
Die $2\pi$-periodische Fortsetzung von $x^2$ von $[-\pi, \pi]$ ist stetig *auch* an den Punkten $\pm\pi$, weil die Werte an den Endpunkten übereinstimmen: $(-\pi)^2 = \pi^2$. Die Funktion ist stückweise glatt, daher gilt das **punktweise Konvergenztheorem** und bei $x = \pi$ konvergiert die Reihe auf $f(\pi) = \pi^2$. Da $\cos(n\pi) = (-1)^n$ wird die Gleichheit
$$
\pi^2 = \frac{\pi^2}{3} + \sum_{n=1}^{\infty} \frac{4\,(-1)^{n}}{n^2} \, (-1)^n
= \frac{\pi^2}{3} + 4 \sum_{n=1}^{\infty} \frac{1}{n^2} ,
$$
und Lösung für die Reihe erhalten wir
$$
\sum_{n=1}^{\infty} \frac{1}{n^2} = \frac{1}{4} \left( \pi^2 - \frac{\pi^2}{3} \right) = \frac{\pi^2}{6} .
$$
:::

:::esempio{titolo="Mittelwert an einer Sprungstelle"}
Die periodische Fortsetzung der Sägezahnwelle $f(x) = x$, $x \in [-\pi, \pi)$, hat einen Sprung bei $x = \pi$: der linksseitige Grenzwert ist $\pi$ und der rechtsseitige Grenzwert, durch Periodizität, ist $-\pi$. Mit dem **punktweise convergence theorem**konvergiert die Reihe mit $\pi$ zum**mean** $\dfrac{\pi + (-\pi)}{2} = 0$. Das Ergebnis ist mit der direkten Berechnung vereinbar, da jeder Term $\dfrac{2(-1)^{n+1}}{n} \sin(n\pi)$ Null ist.
:::

## Gleichmäßige Konvergenz

:::richiamo{titolo="Normale Konvergenz nach dem Weierstraßschen Majorantenkriterium"}
Wenn $|f_n(x)| \leq M_n$ für alle $x \in I$ und die numerische Reihe $\sum M_n$ zusammenlaufen, dann konvergiert die Reihe der Funktionen $\sum f_n$ **normalerweise**, also **gleichmäßig**, auf $I$.
:::

:::teorema{#convergenza-uniforme titolo="Gleichmäßige Konvergenz bei stetigen, stückweise glatten Funktionen"}
$f$ eine $2\pi$-periodische Funktion, stetig auf $\mathbb{R}$ und stückweise glatt sein. Die Reihen der Beträge der Koeffizienten $\displaystyle\sum_{n=1}^{\infty} \bigl( |a_n| + |b_n| \bigr)$ konvergieren, daher konvergiert die Fourier-Reihe **normalerweise**und damit**gleichmäßig** auf $f$ auf alle $\mathbb{R}$. Die Normalkonvergenz ergibt sich aus dem **Weierstraß M-Test**, seit $|a_n \cos(nx) + b_n \sin(nx)| \leq |a_n| + |b_n|$; die Konvergenz der Koeffizientenreihe wird mit Parsevals Identität auf die Ableitung angewandt und den Referenztexten überlassen. Um die Stetigkeitsvoraussetzung für eine Funktion zu überprüfen, die auf $[-\pi, \pi]$ angegeben ist, muss man * auch* die Knotenpunkte $\pm\pi$ überprüfen, d.h., dass die Werte an den Endpunkten übereinstimmen: die Verlängerung von $x^2$ ist stetig, die von $x$ nicht.
:::

:::richiamo{titolo="Stetigkeit der Grenzfunktion bei gleichmäßiger Konvergenz"}
Wenn eine Folge von stetigen Funktionen auf $I$ gleichförmig zusammenläuft, dann ist die Grenzfunktion **stetig** auf $I$.
:::

:::attenzione
Wenn $f$ ha *mindestens einem* Sprungpunkt, gleichmäßige Konvergenz auf $\mathbb{R}$ ist **unlösbar**: Partialsummen sind trigonometrische Polynome, also stetige Funktionen, und einen gleichmäßigen Grenzwert für stetige Funktionen ist stetig. Für die Sägezahnwelle $f(x) = x$, $x \in [-\pi, \pi)$ konvergiert die Fourierreihe **punktweise**überall, aber**nicht gleichmäßig** auf $\mathbb{R}$.
:::

## Die Parsevalsche Gleichung

:::teorema{#uguaglianza-di-parseval titolo="Parsevalsche Gleichung"}
$f$ sei eine $2\pi$-periodische Funktion, quadratintegrierbar auf $[-\pi, \pi]$, und $a_n$, $b_n$ sei seine Fourier-Koeffizienten. Dann gilt
$$
\frac{1}{\pi} \int_{-\pi}^{\pi} f(x)^2\, dx
= \frac{a_0^2}{2} + \sum_{n=1}^{\infty} \bigl( a_n^2 + b_n^2 \bigr) .
$$
Das Integral des Quadrats der Funktion, das in der Physik die Energie des Signals repräsentiert, entspricht der **Summe der Quadrate der Koeffizienten**: Die Energie wird über die Oberwellen verteilt. Der Nachweis nutzt die Vollständigkeit des trigonometrischen Systems und bleibt den Referenztexten überlassen. In der Praxis ergibt die Identität Zahlenreihen, die die *Quadrate* der Koeffizienten enthalten, während die punktuelle Konvergenz die Summen mit den Koeffizienten zur ersten Potenz ergibt.
:::

:::esempio{titolo="Summe der Reihe Σ 1/n⁴"}
Für die periodische Fortsetzung von $f(x) = x^2$ auf $[-\pi, \pi]$ sind die Koeffizienten $a_0 = \dfrac{2\pi^2}{3}$, $a_n = \dfrac{4(-1)^n}{n^2}$, $b_n = 0$. Die linke Seite von **Parsevals Identität** ist gleich
$$
\frac{1}{\pi} \int_{-\pi}^{\pi} x^4\, dx = \frac{1}{\pi} \cdot \frac{2\pi^5}{5} = \frac{2\pi^4}{5} ,
$$
wird die Identität
$$
\frac{2\pi^4}{5} = \frac{1}{2} \cdot \frac{4\pi^4}{9} + \sum_{n=1}^{\infty} \frac{16}{n^4}
= \frac{2\pi^4}{9} + 16 \sum_{n=1}^{\infty} \frac{1}{n^4} .
$$
Lösen für die Reihe erhalten wir
$$
\sum_{n=1}^{\infty} \frac{1}{n^4}
= \frac{1}{16} \left( \frac{2\pi^4}{5} - \frac{2\pi^4}{9} \right)
= \frac{1}{16} \cdot \frac{8\pi^4}{45}
= \frac{\pi^4}{90} .
$$
:::

## Beliebige Periodenlänge

:::definizione{#periodo-generico titolo="Fourierreihe mit Periode 2L"}
$f$ sei eine $2L$-periodische Funktion, die auf $[-L, L]$ mit $L > 0$ integriert sei. Die vier größten Koeffizienten sind
$$
a_n = \frac{1}{L} \int_{-L}^{L} f(x) \cos\!\left( \frac{n\pi x}{L} \right) dx,
\qquad
b_n = \frac{1}{L} \int_{-L}^{L} f(x) \sin\!\left( \frac{n\pi x}{L} \right) dx,
$$
und die Fourier Reihe ist
$$
f(x) \sim \frac{a_0}{2} + \sum_{n=1}^{\infty} \left( a_n \cos\!\left( \frac{n\pi x}{L} \right) + b_n \sin\!\left( \frac{n\pi x}{L} \right) \right).
$$
Die Formeln werden von denen für den Zeitraum $2\pi$ durch die **Substitution** $t = \dfrac{\pi x}{L}$ erhalten, die eine $2L$-periodische Funktion von $x$ in eine $2\pi$-periodische Funktion von $t$ verwandelt. Aus diesem Grund bleiben die punktweise und gleichmäßige Konvergenztheorie, die Vereinfachungen für gerade und ungerade Funktionen und Parsevals Identität, mit $\dfrac{1}{L} \displaystyle\int_{-L}^{L} f(x)^2 dx$ links, **valid ohne Änderungen**.
:::

:::esempio{titolo="Eine Funktion mit Periode 2"}
$f$ sei die $2$-periodische Fortsetzung von $f(x) = 1 - x^2$, $x \in [-1, 1]$, also $L = 1$. Die Funktion ist **gerade**, daher $b_n = 0$. Die Koeffizienten sind
$$
a_0 = \int_{-1}^{1} (1 - x^2)\, dx = \frac{4}{3},
\qquad
a_n = \int_{-1}^{1} (1 - x^2) \cos(n\pi x)\, dx = \frac{4\,(-1)^{n+1}}{n^2 \pi^2} ,
$$
wobei $a_n$ mit zwei Integrationen nach Teilen wie für $x^2$ berechnet wird. Da $f(-1) = f(1) = 0$ ist die periodische Fortsetzung stetig und stückweise glatt, daher bündelt sich die Reihe **gleichmäßig** und für alle $x \in \mathbb{R}$
$$
f(x) = \frac{2}{3} + \sum_{n=1}^{\infty} \frac{4\,(-1)^{n+1}}{n^2 \pi^2} \cos(n\pi x) .
$$

::grafico{f="1-(x-2*floor((x+1)/2))*(x-2*floor((x+1)/2));2/3+4/(pi*pi)*cos(pi*x)" legenda="y = f(x);y = s_1(x)" xmin=-4.3 xmax=4.3 ymin=-0.4 ymax=1.4 titolo="$2$-periodische Fortsetzung von $1 - x^2$ und die Partialsumme $s_1 = \dfrac{2}{3} + \dfrac{4}{\pi^2}\cos(\pi x)$ (gestrichelt), die der Funktion bereits auf ganz $\mathbb{R}$ nahekommt"}
:::
