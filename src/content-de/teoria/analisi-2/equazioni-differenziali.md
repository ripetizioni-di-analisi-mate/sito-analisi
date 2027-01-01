---
titolo: "Differentialgleichungen und lineare Systeme"
sommario: "Was sind Differentialgleichungen und Anfangswertprobleme? Wir lösen Differentialgleichungen erster Ordnung, Differentialgleichungen zweiter Ordnung mit konstanten Koeffizienten und lineare Differentialgleichungssysteme."
---

## Differentialgleichungen und Anfangswertprobleme

:::definizione{#equazione-differenziale titolo="Differentialgleichung, Ordnung und Lösung"}
Eine**Differentialgleichung** ist eine Gleichung, deren Unbekannte eine *Funktion* $y(x)$ und in denen ein oder mehrere Ableitungen von $y$. Die **Ordnung** der Gleichung ist die höchste Ordnung der gegenwärtigen Differenzierung: $y' = 2y$ hat Ordnung $1$, $y'' + y = 0$ hat Ordnung $2$. Eine **Lösung** (oder vollständig) über einen Bereich von $I$ ist eine Funktion $y : I \to \mathbb{R}$, die in $I$ so oft differenziert werden kann, wie sie ihre Bestellung erfordert, die sie in der Gleichung ersetzt, und macht sie zu einer Identität für jeden $x \in I$. Um zu überprüfen, ob eine Funktion gelöst ist, werden ihre Ableitungen berechnet und in der Gleichung ersetzt.
:::

:::esempio{titolo="Eine Lösung überprüfen"}
$y = e^{3x}$ ist $y' = 3y$ von $\mathbb{R}$ Lösung, da $y' = 3e^{3x} = 3y$ Lösung ist. Die Funktion $y = C e^{3x}$ ist auch eine Lösung für *jede* Konstante $C \in \mathbb{R}$, weil $y' = 3Ce^{3x} = 3y$.
:::

:::definizione{#integrale-generale titolo="Allgemeine und partikuläre Lösung"}
Die **allgemeine Lösung**einer Differentialgleichung ist die Familie von*all* seiner Lösungen; für die Gleichungen der Ordnung $n$, die in diesem Kapitel behandelt werden, hängt sie von $n$ beliebigen Konstanten ab. Ein besonderes **Integral** ist die einzige Lösung, die durch die Zuteilung eines Wertes an Konstanten erreicht wird. Die Gesamtintegral von $y' = 3y$ ist $y = Ce^{3x}$ mit $C \in \mathbb{R}$; für $C = 1$ erhält man die besondere Integral $y = e^{3x}$.
:::

:::definizione{#problema-di-cauchy titolo="Anfangswertproblem"}
Ein **Anfangs-Wert-Problem** für eine Gleichung erster Ordnung ist das System
$$
\begin{cases}
y' = f(x, y) \\[4pt]
y(x_0) = y_0
\end{cases}
$$
gebildet durch die Gleichung und eine **ursprünglichen Bedingung**. Die Ausgangssituation dient dazu, aus den unendlichen Lösungen des allgemeinen Ganzen das zu wählen, dessen Diagramm durch Punkt $(x_0, y_0)$ geht: $x_0$ und $y_0$ im Ganzen ersetzt und die Konstante erhält.
:::

:::esempio{titolo="Ein Anfangswertproblem lösen"}
Für Problem $y' = 3y$ mit $y(0) = 2$, die allgemeine Integral ist $y = Ce^{3x}$. Die ursprüngliche Bedingung ergibt $y(0) = C = 2$, also ist die **Lösung** $y = 2e^{3x}$.

::grafico{f="2*exp(3*x);exp(3*x);-exp(3*x)" punti="0,2,pieno" xmin=-2 xmax=1.2 ymin=-4 ymax=6 titolo="Drei Lösungen von $y' = 3y$ mit $y = 2e^{3x}$ in Farbe, $y = e^{3x}$ gestrichelt und $y = -e^{3x}$ in Rot. Die Bedingung $y(0) = 2$ legt die Lösung fest, deren Graph durch $(0, 2)$ verläuft"}

:::

## Lokale Existenz und Eindeutigkeit

:::teorema{#esistenza-unicita titolo="Lokale Existenz und Eindeutigkeit"}
$f(x, y)$ auf einem offenen Rechteck der Ebene mit dem Punkt $(x_0, y_0)$ definiert werden. Wenn $f$ und die partielle Ableitung $\dfrac{\partial f}{\partial y}$ auf dem Rechteck stetig sind, dann hat das Anfangswertproblem $y' = f(x, y)$ mit $y(x_0) = y_0$ **eine und nur eine Lösung**, definiert in einer Umgebung von $x_0$. Das Theorem garantiert, dass das Problem vor jeder Berechnung gut gestellt ist. Das Adjektiv *lokal*zeigt an, dass die Lösung garantiert ist*nur* bei $x_0$: das maximale Intervall, auf dem es definiert ist, kann kleiner sein als das, auf dem $f$ definiert ist, wie die Übungen im Intervall der Existenz zeigen. Der Beweis erfordert die Folge von Funktionen und wird auf die folgenden Kurse verwiesen.
:::

:::attenzione
Ohne die Stetigkeit von $\dfrac{\partial f}{\partial y}$ kann die Eindeutigkeit **nicht gültig sein**. Das Problem von Cauchy $y' = 2\sqrt{|y|}$ mit $y(0) = 0$ hat * mindestens zwei* Lösungen auf $\mathbb{R}$: die Funktion Null $y \equiv 0$ und die Funktion $y = x\,|x|$, für die $y' = 2|x| = 2\sqrt{|y|}$. Die Funktion $f(x, y) = 2\sqrt{|y|}$ ist stetig, aber ihre partielle Ableitung in Bezug auf $y$ ist unbounded nahe $y = 0$, so dass die Voraussetzung des Theorems **nicht erfüllt ist**.

::grafico{f="x*abs(x);0" punti="0,0,pieno" xmin=-2 xmax=2 ymin=-2.5 ymax=2.5 titolo="Zwei Lösungen des Anfangswertproblems $y' = 2\sqrt{|y|}$, $y(0) = 0$. Die Graphen von $y = x|x|$ (farbig) und $y = 0$ (gestrichelt) verlaufen beide durch den Ursprung"}

:::

## Differentialgleichungen mit trennbaren Variablen

:::definizione{#variabili-separabili titolo="Differentialgleichung mit trennbaren Variablen"}
Eine Gleichung der ersten Ordnung ist **a trennbare Variablen** wenn Sie in die Form schreiben
$$
y' = g(x)\, h(y)
$$
mit $g$ stetigen in einem Bereich und $h$ Klasse $C^1$. Die rechte Seite ist das **Produkt**einer Funktion von $x$*alone* und eine Funktion von $y$ allein: Die Gleichung $y' = x y^2$ ist mit $g(x) = x$ und $h(y) = y^2$ trennbar, während $y' = x + y$ nicht ist.
:::

::::teorema{#metodo-di-separazione titolo="Trennung der Variablen"}
Für Gleichung $y' = g(x)\,h(y)$ gelten die folgenden Fakten:

- Wenn $h(\bar{y}) = 0$, die konstante Funktion $y \equiv \bar{y}$ eine **Lösung** ist.
- In Regionen, in denen $h(y) \neq 0$ Lösungen
$$
H(y(x)) = G(x) + C ,
$$
wobei $H$ eine Stammfunktion $\dfrac{1}{h}$ und $G$ ist eine Stammfunktion $g$; aus dieser Gleichheit ergibt sich $y(x)$.

Es wird $\dfrac{dy}{h(y)} = g(x)\,dx$ geschrieben und die beiden Seiten werden in die eigene Variable integriert. Die **konstanten Lösungen**müssen*separat* gesucht werden, da die Aufteilung durch $h(y)$ sie ausschließt.

:::dimostrazione
Die konstante Funktion $y \equiv \bar{y}$ hat nichts abgeleitet, und da $h(\bar{y}) = 0$ auch die rechte Seite null ist, ist die Gleichung erfüllt. Jetzt ist $y$ eine Lösung mit $h(y(x)) \neq 0$ auf einem Bereich. Die Division der Gleichung durch $h(y(x))$ ergibt sich
$$
\frac{y'(x)}{h(y(x))} = g(x) .
$$
Nach der **Kettenregel** ist die linke Seite die Ableitung von $H(y(x))$, seit $\dfrac{d}{dx} H(y(x)) = H'(y(x))\, y'(x) = \dfrac{y'(x)}{h(y(x))}$. Also gilt $H(y(x))$ und $G(x)$ Sie haben die gleiche Ableitung auf dem Bereich, also **unterscheiden sich durch eine Konstante**.
:::
::::

:::esempio{titolo="Trennung der Variablen bei einer konstanten Lösung"}
$y' = -2xy$. Die Nullfunktion $y \equiv 0$ ist eine **Lösung**. Für $y \neq 0$ wird getrennt:
$$
\int \frac{dy}{y} = \int (-2x)\, dx
\quad\implies\quad
\ln |y| = -x^2 + c
\quad\implies\quad
y = C e^{-x^2}
$$
mit $C = \pm e^{c} \neq 0$. Der Wert $C = 0$ gibt die Nulllösung zurück, so dass die **allgemeine Lösung** $y = Ce^{-x^2}$ mit $C \in \mathbb{R}$ ist.

::grafico{f="exp(-x*x)" xmin=-3 xmax=3 ymin=-0.3 ymax=1.3 titolo="Die Lösung für $C = 1$ lautet $y = e^{-x^2}$"}

:::

:::osservazione
Das **Interval der Existenz** der Lösung eines anfänglichen Werteproblems ist das größte Intervall, das $x_0$ enthält, auf dem die gefundene Funktion differenzierbar ist und die Gleichung erfüllt. Es kann *even* beschränkt werden, wenn $f$ auf der gesamten Ebene definiert ist. Das Problem $y' = 1 + y^2$ bei $y(0) = 0$ hat Lösung $y = \tan x$: die Lösung ist auf $\left(-\dfrac{\pi}{2}, \dfrac{\pi}{2}\right)$ definiert, das Intervall, das $0$ enthält, auf dem die Tangente differenzierbar ist, und es neigt zu Unendlichkeit an den Endpunkten.

::grafico{f="tan(x)+0*sqrt(2.4674-x*x)" asintoti="x=-1.5708;x=1.5708" punti="0,0,pieno" xmin=-3 xmax=3 ymin=-5 ymax=5 titolo="Die Lösung $y = \tan x$ des Anfangswertproblems $y' = 1 + y^2$, $y(0) = 0$ ist nur auf $\left(-\dfrac{\pi}{2}, \dfrac{\pi}{2}\right)$ definiert, obwohl die Gleichung in der gesamten Ebene definiert ist"}

:::

## Lineare Differentialgleichungen erster Ordnung

:::definizione{#lineari-primo-ordine titolo="Lineare Differentialgleichung erster Ordnung"}
Eine Gleichung der ersten Ordnung ist **linear**, wenn man in die Form schreibt
$$
y' + a(x)\, y = b(x)
$$
mit $a$ und $b$ Stetig über einen Bereich von $I$. Wenn $b \equiv 0$ die Gleichung **homogen**genannt wird, ist die Gleichung $y' + a(x)\,y = 0$ die**assoziierte homogene Gleichung**. Das Unbekannte und seine Ableitung erscheinen im *ersten Grad*: $y' + x y = e^x$ ist linear, $y' = y^2$ ist nicht.
:::

::::teorema{#fattore-integrante titolo="Lösungsformel mit dem integrierenden Faktor"}
Sowohl $A(x)$ als auch eine Stammfunktion $a(x)$ von $I$. Die Gesamtintegral der Gleichung $y' + a(x)\,y = b(x)$ ist
$$
y(x) = e^{-A(x)} \left( C + \int b(x)\, e^{A(x)}\, dx \right), \qquad C \in \mathbb{R},
$$
wo das Integral eine Stammfunktion $b(x)\,e^{A(x)}$ zeigt. Alle Lösungen sind auf *alle* von $I$ definiert. In der Praxis multipliziert man die Gleichung mit dem **Integrierungsfaktor** $e^{A(x)}$, erkennt die linke Seite als die Ableitung von $e^{A(x)} y$ und integriert.

:::dimostrazione
Der integrierende Faktor $e^{A(x)}$ verschwindet nie, so dass das Multiplizieren mit ihm eine **gleichwertige Gleichung** ergibt. Nach der **Produktregel**,
$$
\left( e^{A(x)}\, y \right)' = e^{A(x)} y' + a(x)\, e^{A(x)} y = e^{A(x)} \bigl( y' + a(x)\, y \bigr),
$$
Die Gleichung ist also gleich
$$
\left( e^{A(x)}\, y \right)' = e^{A(x)}\, b(x) .
$$
Zwei Stammfunktionen der gleichen Funktion auf einem Bereich unterscheiden sich durch eine Konstante, so $e^{A(x)} y = \displaystyle\int b(x)\, e^{A(x)}\, dx + C$; Division durch $e^{A(x)}$ erhalten Sie die Formel. Alle Schritte sind Äquivalenzen, daher liefert die Formel **alle und nur** die Lösungen.
:::
::::

:::teorema{#struttura-primo-ordine titolo="Aufbau der allgemeinen Lösung"}
Die Gesamt-Integral von $y' + a(x)\,y = b(x)$ ist
$$
y = C e^{-A(x)} + y_p(x) ,
$$
wobei $Ce^{-A(x)}$ die **allgemeine Lösung der zugehörigen homogenen Gleichung**und $y_p$ die*jede* **Partikuläre Lösung** der nichthomogenen Gleichung ist. Die Struktur wird in der Lösung Formel, die Trennung des Terms mit der konstanten $C$ von der Bezeichnung mit der Stammfunktion. Die gleiche Struktur gilt für jede lineare Gleichung, egal in welcher Reihenfolge, und wird für die zweite Reihenfolge wieder aufgenommen.
:::

:::esempio
$y' + y = x$. Hier $a(x) = 1$, dann $A(x) = x$ und der Faktor $e^{x}$:
$$
\left( e^{x} y \right)' = x e^{x}
\quad\implies\quad
e^{x} y = (x - 1)e^{x} + C
\quad\implies\quad
y = x - 1 + Ce^{-x} ,
$$
wobei die Stammfunktion von $xe^{x}$ berechnet wird **durch Teile**. Der Term $Ce^{-x}$ löst die zugehörige homogene Gleichung, der Term $x - 1$ ist eine **Partikuläre Lösung** der nichthomogenen Gleichung.

::grafico{f="x-1;x-1+3*exp(-x);x-1-3*exp(-x)" xmin=-1.5 xmax=6 ymin=-5 ymax=6 titolo="Lösungen von $y' + y = x$. Die partikuläre Lösung $y = x - 1$ ist farbig dargestellt, die Lösungen für $C = 3$ und $C = -3$ sind gestrichelt bzw. rot. Für $x \to +\infty$ strebt der Term $Ce^{-x}$ gegen $0$ und die Graphen nähern sich der Geraden"}

:::

## Bernoulli-Differentialgleichungen

:::teorema{#bernoulli titolo="Bernoulli-Differentialgleichung"}
Eine **Bernoulli-Gleichung** hat die Form
$$
y' + a(x)\, y = b(x)\, y^{\alpha}
$$
mit $a$, $b$ Stetig und $\alpha \in \mathbb{R}$, $\alpha \neq 0$, $\alpha \neq 1$ (für $\alpha = 0$ ist die Gleichung linear, für $\alpha = 1$ ist sie linear homogen). Wenn $\alpha > 0$, die Nullfunktion $y \equiv 0$ eine **Lösung** ist. In Regionen, in denen $y \neq 0$ (mit $y > 0$ wenn $\alpha$ nicht vollständig)
$$
z = y^{1 - \alpha}
$$
transformiert die Gleichung in die **lineare Gleichung**
$$
z' + (1 - \alpha)\, a(x)\, z = (1 - \alpha)\, b(x) .
$$
Die Division der Ausgangsgleichung durch $y^{\alpha}$ ergibt $y^{-\alpha} y' + a(x)\, y^{1-\alpha} = b(x)$, und da $z' = (1 - \alpha)\, y^{-\alpha} y'$, multipliziert mit $1 - \alpha$, ergibt sich die oben beschriebene lineare Gleichung. Die Linearlösung wird mit dem integralen Faktor gelöst und aus der Substitution $y$ gewonnen.
:::

:::esempio
$y' - y = -y^2$ Bernoulli Gleichung mit $\alpha = 2$. Die Konstanten $y \equiv 0$ und $y \equiv 1$ sind **Auflösungen**. Für $y \neq 0$ gibt die Substitution $z = y^{-1}$ $z' + z = 1$, lineare Gleichung mit Gesamtintegral $z = 1 + Ce^{-x}$, dann
$$
y = \frac{1}{1 + Ce^{-x}} .
$$
Für $C = 0$ gewinnt man die **konstante Lösung** $y \equiv 1$.

::grafico{f="1/(1+exp(-x));1;1/(1-0.5*exp(-x))+0*sqrt(x+0.6931)" xmin=-5 xmax=5 ymin=-0.5 ymax=3 titolo="Lösungen von $y' - y = -y^2$ für $C = 1$ (farbig) und $C = -\dfrac{1}{2}$ (rot). Für $x \to +\infty$ nähern sich beide der gestrichelten konstanten Lösung $y = 1$, die eine von unten und die andere von oben"}

:::

## Homogene Differentialgleichungen zweiter Ordnung mit konstanten Koeffizienten

:::definizione{#secondo-ordine-omogenea titolo="Differentialgleichung zweiter Ordnung mit konstanten Koeffizienten"}
Eine **lineare Gleichung der zweiten Ordnung zu konstanten Koeffizienten** hat die Form
$$
y'' + a\, y' + b\, y = f(x)
$$
mit $a, b \in \mathbb{R}$ und $f$ über einen Bereich von $I$. Wenn $f \equiv 0$ die Gleichung **homogen** genannt wird, ist die Gleichung $y'' + a\, y' + b\, y = 0$ die zugehörige homogene Gleichung. Diese Gleichungen beschreiben die Schwingungs-Systeme der Physik, wie Feder mit Reibung und elektrische Schaltung, in denen $f$ die äußere Kraft darstellt.
:::

::::teorema{#equazione-caratteristica titolo="Charakteristische Gleichung"}
Mit der homogenen Gleichung $y'' + a y' + b y = 0$ assoziiert man die **-Charakteristikgleichung**
$$
r^2 + a r + b = 0 ,
$$
durch Suche nach Lösungen der Form $y = e^{rx}$ gewonnen. Die Einstellung $\Delta = a^2 - 4b$, die allgemeine Lösung hängt von der *Art der Wurzeln ab*:

- wenn $\Delta > 0$, die Wurzeln $r_1 \neq r_2$ sind reell getrennt und $y = C_1 e^{r_1 x} + C_2 e^{r_2 x}$;
- wenn $\Delta = 0$, die Wurzel $r$ ist reell doppelt und $y = (C_1 + C_2\, x)\, e^{r x}$;
- wenn $\Delta < 0$, die Wurzeln komplex sind, $\lambda \pm i\mu$ mit $\mu > 0$ und $y = e^{\lambda x} \bigl( C_1 \cos(\mu x) + C_2 \sin(\mu x) \bigr)$ Konjugate;

In allen Fällen sind $C_1, C_2 \in \mathbb{R}$ willkürliche Konstanten.

:::dimostrazione
Ersetzen $y = e^{rx}$ In der Gleichung wird das $(r^2 + ar + b)\, e^{rx} = 0$ und, da $e^{rx} > 0$, die Funktion $e^{rx}$ ist Lösung *genau dann, wenn* $r$ ist **Wurzel der Kenngleichung**. Für $\Delta > 0$ bietet dies die beiden nicht proportionalen Lösungen $e^{r_1 x}$ und $e^{r_2 x}$. Für $\Delta = 0$ ist die doppelte Wurzel $r = -\dfrac{a}{2}$ und auch $x e^{rx}$ ist Lösung: ersetzt wird $(r^2 + ar + b)\, x e^{rx} + (2r + a)\, e^{rx} = 0$, wobei $r^2 + ar + b = 0$, weil $r$ Wurzel ist und $2r + a = 0$ für die Wahl von $r$. Für $\Delta < 0$ sind die Wurzeln $\lambda \pm i\mu$ und durch **Euler Formel**
$$
e^{(\lambda + i\mu)x} = e^{\lambda x} \bigl( \cos(\mu x) + i \sin(\mu x) \bigr) ;
$$
Der Realteil $e^{\lambda x}\cos(\mu x)$ und der Imaginärteil $e^{\lambda x}\sin(\mu x)$ sind reelle Lösungen, weil die Gleichung echte Koeffizienten hat. In jedem Fall sind die Kombinationen $C_1 y_1 + C_2 y_2$ Lösungen durch Linearität, und durch das **Theorem auf der Struktur des Lösungsraumes** gibt es *no* andere.
:::
::::

:::teorema{#spazio-delle-soluzioni titolo="Struktur des Lösungsraums"}
Die Lösungen der homogenen Gleichung $y'' + ay' + by = 0$ bilden einen **Vektorraum der Dimension**$2$: Wenn $y_1$ und $y_2$*linear unabhängige* Lösungen sind, kann jede Lösung auf eine und nur eine Weise als $C_1 y_1 + C_2 y_2$ geschrieben werden. Die Gesamt-Integral der vollständigen Gleichung $y'' + ay' + by = f(x)$ ist
$$
y = C_1 y_1 + C_2 y_2 + y_p ,
$$
wobei $y_p$ eine bestimmte Lösung der Komplettlösung ist. Die Lösung geht also in **zwei Schritten** vor: die allgemeine Lösung der homogenen Gleichung über die charakteristische Gleichung, dann eine bestimmte Lösung über die Methode der unbestimmten Koeffizienten oder durch Variation der Parameter. Der Beweis basiert auf dem Theorem der Existenz und Eindeutigkeit für die zweite Ordnung und verweist auf die folgenden Kurse.
:::

:::esempio
$y'' - y = 0$: Die charakteristische Gleichung $r^2 - 1 = 0$ hat Wurzeln $\pm 1$, also $y = C_1 e^{x} + C_2 e^{-x}$. $y'' + 4y = 0$: Die charakteristische Gleichung $r^2 + 4 = 0$ hat Wurzeln $\pm 2i$, also $y = C_1 \cos(2x) + C_2 \sin(2x)$. $y'' + 2y' + 5y = 0$: die charakteristische Gleichung $r^2 + 2r + 5 = 0$ hat Wurzeln $-1 \pm 2i$, dann $y = e^{-x} \bigl( C_1 \cos(2x) + C_2 \sin(2x) \bigr)$.

::grafico{f="exp(-x)*cos(2*x);exp(-x);-exp(-x)" xmin=-0.5 xmax=5 ymin=-1.2 ymax=1.2 titolo="Für $y'' + 2y' + 5y = 0$ lauten die Nullstellen $-1 \pm 2i$. Die Lösung $y = e^{-x}\cos(2x)$ schwingt zwischen $y = e^{-x}$ (gestrichelt) und $y = -e^{-x}$ (rot) mit einer Amplitude, die gegen $0$ strebt"}

:::

## Inhomogene Differentialgleichungen und die Methode der unbestimmten Koeffizienten

:::teorema{#somiglianza titolo="Methode der unbestimmten Koeffizienten"}
Wenn der forcing term $f(x)$ von $y'' + ay' + by = f(x)$ eine der Formen in der Tabelle hat, gibt die Gleichung eine **speziculare Lösung der angegebenen Form** zu; die Koeffizienten der Testfunktion werden durch *substituieren* in die Gleichung und Gleichsetzung der Koeffizienten der entsprechenden Terme bestimmt.

| $f(x)$ | Versuch $y_p$ |
| --- | --- |
| Polynom $p_n(x)$ Grad $n$ | Polynom $q_n(x)$ Grad $n$ |
| $A\, e^{\gamma x}$ | $a_0\, e^{\gamma x}$ |
| $A \cos(\omega x) + B \sin(\omega x)$ | $a_0 \cos(\omega x) + b_0 \sin(\omega x)$ |
| $p_n(x)\, e^{\gamma x}$ | $q_n(x)\, e^{\gamma x}$ |
| $e^{\gamma x} \bigl( A\cos(\omega x) + B\sin(\omega x) \bigr)$ | $e^{\gamma x} \bigl( a_0\cos(\omega x) + b_0\sin(\omega x) \bigr)$ |

**Resonanzregel**: Jede Zeile ist mit einer Zahl assoziiert, nämlich $0$ für Polynome, $\gamma$ für das Exponential, $\pm i\omega$ für Sinus und Kosinus, $\gamma \pm i\omega$ für die Produkte. Wenn diese Zahl eine Wurzel der charakteristischen Gleichung ist, muss die Testfunktion in der Tabelle **mit**$x$ multipliziert werden; wenn es sich um eine*doppelte* Wurzel handelt, mit $x^2$. Wenn $f$ eine Summe von Termen aus verschiedenen Zeilen ist, sucht man für jeden Term nach einer bestimmten Lösung und fügt die Ergebnisse, durch die **Linearität** der Gleichung hinzu.
:::

:::esempio{titolo="Ein Resonanzfall"}
$y'' + y = \cos x$. Die charakteristische Gleichung $r^2 + 1 = 0$ hat Wurzeln $\pm i$, die mit der Zahl zusammenfallen, die mit $\cos x$ verbunden ist, so dass die Testfunktion $a_0 \cos x + b_0 \sin x$ **mit** $x$ multipliziert werden muss. $y_p = x\,(a_0 \cos x + b_0 \sin x)$ ergibt $a_0 = 0$ und $b_0 = \dfrac{1}{2}$, also $y_p = \dfrac{x \sin x}{2}$ und die **allgemeine Lösung** ist
$$
y = C_1 \cos x + C_2 \sin x + \frac{x \sin x}{2} .
$$

::grafico{f="x*sin(x)/2" xmin=-25 xmax=25 ymin=-13 ymax=13 titolo="Bei $y = \dfrac{x \sin x}{2}$ wächst die Schwingungsamplitude mit zunehmendem $|x|$ (Resonanz)"}

:::

:::teorema{#variazione-delle-costanti titolo="Variation der Konstanten"}
$y_1$ und $y_2$ linear unabhängige Lösungen der zugehörigen homogenen Gleichung sein und
$$
W(x) = y_1(x)\, y_2'(x) - y_1'(x)\, y_2(x)
$$
ihre **Wronskian**, *nicht* Sie storniert nie. Eine besondere Lösung von $y'' + ay' + by = f(x)$ ist
$$
y_p(x) = -\,y_1(x) \int \frac{y_2(x)\, f(x)}{W(x)}\, dx \;+\; y_2(x) \int \frac{y_1(x)\, f(x)}{W(x)}\, dx .
$$
Die Methode gilt für *jedes* $f$ stetig, auch außerhalb der Ähnlichkeitstabelle, z. B. bei $y'' + y = \dfrac{1}{\cos x}$. Der Name stammt aus der Form der Versuchsfunktion $y_p = c_1(x)\, y_1 + c_2(x)\, y_2$, in der die Konstanten der allgemeinen Lösung der homogenen Gleichung **durch Funktionen** ersetzt werden; die Formel wird durch direkte Substitution in die Gleichung überprüft.
:::

## Anfangswertprobleme zweiter Ordnung und Differentialgleichungen n-ter Ordnung

:::teorema{#cauchy-secondo-ordine titolo="Anfangswertproblem zweiter Ordnung"}
Die Fragestellung
$$
\begin{cases}
y'' + a\, y' + b\, y = f(x) \\[4pt]
y(x_0) = y_0 \\[4pt]
y'(x_0) = v_0
\end{cases}
$$
mit $f$ stetig auf $I$ und $x_0 \in I$, hat **eine und nur eine Lösung**, definiert auf *alle* von $I$. Es gibt zwei Anfangsbedingungen, weil die allgemeine Lösung **zwei Konstanten** enthält: Sie weisen an derselben Stelle den Wert der Funktion und den Wert ihrer Ableitung, d.h. Position und Geschwindigkeit in mechanischen Modellen zu. Die Gesamtintegraldatei wird operativ geschrieben, die Ableitung wird berechnet, die beiden Bedingungen werden erfüllt und das lineare System in den Konstanten $C_1$ und $C_2$ gelöst.
:::

:::esempio
Für das Problem $y'' + y = 0$ mit $y(0) = 0$ und $y'(0) = 1$, die allgemeine Ergänzung ist $y = C_1 \cos x + C_2 \sin x$. Von der ersten Bedingung $y(0) = C_1 = 0$; da $y' = C_2 \cos x$, von der zweiten Bedingung $y'(0) = C_2 = 1$. Die **Lösung** ist $y = \sin x$.

::grafico{f="sin(x);x;2*sin(x)" punti="0,0,pieno" xmin=-1 xmax=7 ymin=-2.5 ymax=2.5 titolo="Die farbig dargestellte Lösung $y = \sin x$ beginnt bei $y(0) = 0$ mit der Steigung $y'(0) = 1$ der gestrichelten Geraden $y = x$. Für $y'(0) = 2$ erhält man die rote Lösung $y = 2\sin x$"}

:::

:::teorema{#ordine-n titolo="Lineare Differentialgleichungen n-ter Ordnung mit konstanten Koeffizienten"}
Für die Gleichung $y^{(n)} + a_{n-1}\, y^{(n-1)} + \cdots + a_1\, y' + a_0\, y = 0$ ist *dasselbe Schema* zweiter Ordnung. Die charakteristische Gleichung ist $r^n + a_{n-1} r^{n-1} + \cdots + a_1 r + a_0 = 0$ und die Lösungen bilden einen **Vektorraum der Dimension** $n$. Jede reelle Wurzel $r$ von **Vielfachheit** $m$ bietet die Lösungen $e^{rx},\, x e^{rx},\, \dots,\, x^{m-1} e^{rx}$; jedes Paar von komplexen Wurzeln $\lambda \pm i\mu$ von multiplicity $m$ bietet $x^{k} e^{\lambda x} \cos(\mu x)$ und $x^{k} e^{\lambda x} \sin(\mu x)$ für $k = 0, \dots, m-1$. Das allgemeine Integral ist die lineare Kombination der $n$ Lösungen, die man so erhält: $y''' - y'' = 0$ hat die charakteristische Gleichung $r^3 - r^2 = 0$ die doppelte Wurzel $0$ und $1$ die einfache Wurzel, also $y = C_1 + C_2\, x + C_3\, e^{x}$.
:::

## Lineare Differentialgleichungssysteme

:::definizione{#sistema-lineare-costante titolo="Homogenes lineares System mit konstanten Koeffizienten"}
Im System $Y'=AY$, $Y(x)$ ist der Träger der unbekannten Funktionen und $A$ ist die konstante Matrix der Koeffizienten. Das Anfangswertproblem gibt den ursprünglichen Vektor $Y(x_0)=Y_0$ an. Wenn $Av=\lambda v$, mit $v\neq 0$, dann ist $Y(x)=e^{\lambda(x-x_0)}v$ eine Lösung, weil die Differentiation des exponentiellen Faktors entspricht der Multiplikation des Vektors $v$ mit $A$.
:::

:::teorema{#sistema-per-diagonalizzazione titolo="Ein lineares System durch Diagonalisierung lösen"}
Wenn $A=PDP^{-1}$ mit $D=\operatorname{diag}(\lambda_1,\dots,\lambda_n)$ die Spalten von $P$ eine Grundlage von Eigenvektoren bilden. Die Einstellung $Z=P^{-1}Y$ gibt $Z'=DZ$ an, so dass jede Koordinaten $z_i'=\lambda_i z_i$ zufrieden stellen. Mit $Z_0=P^{-1}Y_0$ wird die Lösung aus $z_i(x)=e^{\lambda_i(x-x_0)}(Z_0)_i$ und $Y(x)=PZ(x)$ gewonnen. Die ursprünglichen Koordinaten müssen vor der Anwendung der Exponentiale in der Eigenvektorbasis angegeben werden.
:::

:::esempio{titolo="Beliebige Anfangsbedingungen in zwei Dimensionen"}
Für $A=\begin{pmatrix}3&1\\1&3\end{pmatrix}$ haben die Eigenvektoren $(1,1)$ und $(1,-1)$ Eigenwerte $4$ und $2$. Wenn $Y(0)=(a,b)$, schreiben
$$
(a,b)=\frac{a+b}{2}(1,1)+\frac{a-b}{2}(1,-1).
$$
Die Multiplikation der beiden Komponenten durch ihre entsprechenden Exponentiale ergibt
$$
Y(x)=\frac{a+b}{2}e^{4x}(1,1)+\frac{a-b}{2}e^{2x}(1,-1).
$$
:::

## Matrixexponential

:::definizione{#esponenziale-di-matrice titolo="Matrixexponential"}
Für eine quadratische Matrix $A$ definieren
$$
e^{tA}=I+tA+\frac{t^2A^2}{2!}+\cdots.
$$
Die Reihe konvergiert für jeden $t\in\mathbb R$. Die Differentiation von Term nach Term ergibt $(e^{tA})'=Ae^{tA}$, mit $e^{0A}=I$. Daher ist die Lösung für das Anfangswertproblem $Y(x)=e^{(x-x_0)A}Y_0$. Die Spalten von $e^{tA}$ werden durch Lösung des Systems mit den Standard-Basisvektoren als Anfangsbedingungen erhalten.
:::

:::teorema{#calcolo-esponenziale-matrice titolo="Berechnung des Matrixexponentials"}
Wenn $A=PDP^{-1}$ mit $D$ Diagonale, dann haben wir für jeden $k\ge 0$ $A^k=PD^kP^{-1}$. Die Substitution in die Reihe gibt
$$
e^{tA}=P\,\operatorname{diag}(e^{t\lambda_1},\dots,e^{t\lambda_n})\,P^{-1}.
$$
Wenn $A=\lambda I+N$ und $N^2=0$ pendeln, stoppt die Reihe für $e^{tN}$ bei $I+tN$. Somit $e^{tA}=e^{t\lambda}(I+tN)$, auch wenn es keine Eigenvektor-Basis.
:::
