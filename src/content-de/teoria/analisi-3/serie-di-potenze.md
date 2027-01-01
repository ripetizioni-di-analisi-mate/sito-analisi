---
titolo: "Potenzreihen und Taylorreihen"
sommario: "Wo eine Potenzreihe konvergiert, wie man Konvergenzradius und Konvergenzmenge bestimmt, gliedweise differenziert und integriert und wie sich elementare Funktionen durch Taylorreihen darstellen lassen."
---

## Potenzreihen und Konvergenzradius

:::definizione{#serie-di-potenze titolo="Potenzreihen"}
Eine **Powerserie** zentriert in $x_0 \in \mathbb{R}$ ist eine Reihe der Form
$$
\sum_{n=0}^{\infty} a_n (x - x_0)^n = a_0 + a_1 (x - x_0) + a_2 (x - x_0)^2 + \cdots
$$
wobei die Zahlen $a_n$ die **Koeffizienten**und $x_0$ die**Mitte** sind; nach Konvention $(x - x_0)^0 = 1$ auch bei $x = x_0$. Für jeden festen Wert von $x$ ist die Reihe eine numerische Reihe, so ist die Studie einer Potenzreihe die Studie des Satzes von Punkten $x$, an dem diese numerische Reihe konvergiert. Bei $x = x_0$ sind alle Terme mit $n \geq 1$ Null, daher *vergleicht sich jede*Potenzreihe*mindestens* in der eigenen Mitte mit der Summe $a_0$. Die Konvergenztests für numerische Reihen sind im Kapitel über die Reihen in Mathematische Analyse 1.
:::

:::esempio{titolo="Die geometrische Reihe als Potenzreihe"}
Die Reihe $\displaystyle\sum_{n=0}^{\infty} x^n$ ist eine Potenzreihe mit $0$ Potenzspunkten und allen Koeffizienten gleich $1$. Für $|x| < 1$ ist es eine konvergente geometrische Reihe mit Summe $\dfrac{1}{1 - x}$; für $|x| \geq 1$ neigt das allgemeine Glied $x^n$ nicht zu $0$, so dass die Reihe **nicht konvergent**. Die Konvergenz ist das Intervall $(-1, 1)$, symmetrisch in Bezug auf die Mitte. Der **radius des Konvergenzsatzes** zeigt, dass diese Form der Konvergenz allgemein ist.

::grafico{f="1/(1-x);1+x+x^2;(1-x^7)/(1-x)" xmin=-1.6 xmax=1.6 ymin=-3 ymax=8 asintoti="x=1" segmenti="-1,-3,-1,8" titolo="$y = \dfrac{1}{1 - x}$ mit den Partialsummen $1 + x + x^2$ (gestrichelt) und $1 + x + \dots + x^6$ (rot). Innerhalb von $(-1, 1)$ nähern sie sich der Reihensumme an, außerhalb entfernen sie sich von ihr"}
:::

::::teorema{#teorema-del-raggio titolo="Satz über den Konvergenzradius"}
Für jede Potenzreihe $\sum a_n (x - x_0)^n$ existiert ein einzigartiges $R \in [0, +\infty]$, das **radius der Konvergenz** genannt wird, so dass

- wenn $|x - x_0| < R$ die Reihe absolut zusammenläuft;
- wenn $|x - x_0| > R$ die Reihe nicht zusammenpasst.

Im Extremfall: wenn $R = 0$ die Reihe nur bei $x_0$ konvergiert, wenn $R = +\infty$ die Reihe absolut für jeden $x \in \mathbb{R}$ konvergiert. Das Theorem reduziert die Konvergenzstudie auf die Berechnung der Zahl $R$; an den Punkten mit $|x - x_0| = R$ gibt es *nichts*, so dass die Endpunkte eine separate Studie erfordern.

:::dimostrazione
Wir beweisen zunächst folgendes: Wenn die Reihe bei einem Punkt $x_1 \neq x_0$ zusammenläuft, dann konvergiert sie absolut bei jedem $x$ mit $|x - x_0| < |x_1 - x_0|$. Da die numerische Reihe $\sum a_n (x_1 - x_0)^n$ konvergiert, neigt das allgemeine Glied durch die **notwendige Bedingung für die Konvergenz** zu $0$, also ist er beschränkt: Es gibt $M > 0$ solcher, dass $|a_n (x_1 - x_0)^n| \leq M$ für jede $n$. Mit $x$ mit $|x - x_0| < |x_1 - x_0|$ setzen wir $q = \dfrac{|x - x_0|}{|x_1 - x_0|} < 1$ und schätzen:
$$
|a_n (x - x_0)^n|
= |a_n (x_1 - x_0)^n| \cdot q^n
\leq M q^n .
$$
Die geometrische Reihe $\sum M q^n$ konvergiert, weil $0 \leq q < 1$, also durch den **Vergleichstest** die Reihe $\sum |a_n (x - x_0)^n|$ konvergiert.

Jetzt einstellen
$$
R = \sup \{ |x - x_0| : \text{die Reihe konvergiert in } x \} ,
$$
das Supremum einer nicht leeren Menge, da sie $0$ enthält. Wenn $|x - x_0| < R$, durch Definition des Suprems, es gibt einen Punkt der Konvergenz $x_1$ mit $|x - x_0| < |x_1 - x_0|$, so durch die erste Tatsache, dass die Reihe absolut auf $x$ konvergiert. Wenn $|x - x_0| > R$, die Reihe **nicht zusammenpasst** bei $x$, weil sonst die Zahl $|x - x_0|$ zum Menge gehören würde und größer wäre als sein Supremum, was absurd ist.
:::
::::

:::richiamo{titolo="Notwendige Bedingung für Konvergenz"}
Wenn die numerische Reihe $\sum a_n$ zusammenläuft, dann $a_n \to 0$; insbesondere die Folge $a_n$ ist **bounded**.
:::

:::richiamo{titolo="Vergleichskriterium"}
Wenn $0 \leq a_n \leq b_n$ schließlich und $\sum b_n$ konvergiert, dann $\sum a_n$ **konvergiert**.
:::

:::definizione{#insieme-di-convergenza titolo="Konvergenzmenge"}
Die **Konvergenzmenge** $E$ einer Reihe von Potenzen ist die Menge der Punkte $x$ in dem die Reihe konvergiert. Für $0 < R < +\infty$ gibt der Radiussatz
$$
(x_0 - R,\; x_0 + R) \subseteq E \subseteq [x_0 - R,\; x_0 + R] ,
$$
$E$ ist ein Intervall mit $x_0$ zentriert, das das offene Intervall enthält und *jeden* der beiden Endpunkte beinhalten oder ausschließen kann. Die vollständige Untersuchung einer Potenzreihe besteht daher aus zwei Schritten: der Berechnung von $R$ und der Untersuchung der numerischen Reihen an jedem der Punkte $x_0 - R$ und $x_0 + R$.
:::

## Berechnung des Konvergenzradius

:::teorema{#calcolo-raggio-rapporto titolo="Quotientenkriterium für den Konvergenzradius"}
Wenn $a_n \neq 0$ schließlich und der folgende Grenzwert besteht
$$
\lim_{n \to \infty} \frac{|a_{n+1}|}{|a_n|} = \ell \in [0, +\infty] ,
$$
dann $R = \dfrac{1}{\ell}$, mit den Übereinkommen $R = +\infty$ für $\ell = 0$ und $R = 0$ für $\ell = +\infty$. Die folgende Aussage folgt, indem der **Ratio-Test**auf die Beträge der Reihe angewendet wird: für $x \neq x_0$ neigt das Verhältnis zwischen zwei aufeinanderfolgenden Termen zu $\ell \, |x - x_0|$, was weniger als $1$*if und nur wenn* $|x - x_0| < \dfrac{1}{\ell}$ und mehr als $1$ (mit einem allgemeinen Term, der nicht zu $0$) bei $|x - x_0| > \dfrac{1}{\ell}$ neigt. Für die Reihe $\displaystyle\sum_{n=0}^{\infty} \frac{x^n}{n!}$ ist das Verhältnis $\dfrac{n!}{(n+1)!} = \dfrac{1}{n+1} \to 0$, also $R = +\infty$.
:::

:::richiamo{titolo="Quotientenkriterium für Zahlenreihen"}
$\sum b_n$ haben positive Bedingungen mit $\dfrac{b_{n+1}}{b_n} \to L$. Wenn $L < 1$ die Reihe **konvergiert**; wenn $L > 1$ die Reihe **vergiert** und $b_n \to +\infty$.
:::

:::teorema{#calcolo-raggio-radice titolo="Wurzelkriterium für den Konvergenzradius"}
Falls vorhanden
$$
\lim_{n \to \infty} \sqrt[n]{|a_n|} = \ell \in [0, +\infty] ,
$$
dann $R = \dfrac{1}{\ell}$, mit den gleichen Konventionen wie in der Verhältnisprüfung. Die Begründung ist identisch mit dem **Wurzelkriterium** anstelle des Verhältnissestests. Diese Prüfung ist geeignet für den Fall, dass der Koeffizient $a_n$ eine $n$-te Potenz ist: für $\displaystyle\sum_{n=1}^{\infty} \left( \frac{n}{2n+1} \right)^{\! n} x^n$ haben wir $\sqrt[n]{|a_n|} = \dfrac{n}{2n+1} \to \dfrac{1}{2}$, also $R = 2$.
:::

:::osservazione{#serie-lacunari titolo="Lückenreihen"}
Eine Reihe von Potenzswerten ist **Lackieren**, wenn sie * nur* bestimmte Potenzsmerkmale enthält, z. B. nur die gleichen ($x^{2n}$), nur die ungeraden ($x^{2n+1}$) oder nur die Mehrfache von drei ($x^{3n}$). Bei unendlich vielen Nullkoeffizienten gilt die Formel, die auf aufeinander folgenden Verhältnissen basiert **gilt nicht**, und der Grenzwert, die die Wurzelformel benötigt, muss nicht existieren. In diesen Fällen wird die Reihe mit einer Substitution untersucht: für $\displaystyle\sum_{n=0}^{\infty} \frac{x^{2n}}{4^n}$ setzen wir $t = x^2$ und erhalten die geometrische Reihe $\sum \left( \dfrac{t}{4} \right)^{\! n}$, die zusammenläuft, wenn und nur wenn $|t| < 4$, das heißt $x^2 < 4$, das heißt $|x| < 2$. Der Radius beträgt daher $R = 2$ und *nicht* $4$. Alternativ wird das Verhältnis oder der Wurzelkriterium direkt auf die Terme der Reihe angewendet, wobei $x$ als Parameter verwendet wird.
:::

## Verhalten an den Randpunkten

:::osservazione{#comportamento-agli-estremi titolo="Untersuchung der Randpunkte"}
Bei den Punkten $x = x_0 - R$ und $x = x_0 + R$ gibt der Radiussatz keine Informationen, und es gibt *no* allgemeines Kriterium. Jeder der beiden Werte wird in die Reihe ersetzt und die daraus resultierende numerische Reihe wird mit den Tests für die Reihe untersucht: Vergleich und Grenzvergleich, Wechselreihentest, Integraltest. Die beiden Endpunkte können sich unterschiedlich verhalten, und alle Verhaltensweisen treten auf.
:::

:::esempio{titolo="Drei Reihen mit gleichem Konvergenzradius und verschiedenen Konvergenzmengen"}
Die Reihe $\displaystyle\sum_{n=1}^{\infty} x^n$, $\displaystyle\sum_{n=1}^{\infty} \frac{x^n}{n}$, $\displaystyle\sum_{n=1}^{\infty} \frac{x^n}{n^2}$ haben alle einen Radius $R = 1$.

- $\displaystyle\sum x^n$: in $x = \pm 1$ neigt das allgemeine Glied nicht zu $0$, so dass die Reihe **nicht konvergiert** in keinem der beiden Extreme und $E = (-1, 1)$.
- $\displaystyle\sum \frac{x^n}{n}$: Bei $x = 1$ ist es die harmonische Reihe, die auseinander geht; bei $x = -1$ ist es die Reihe $\sum \dfrac{(-1)^n}{n}$, die durch den **alternierenden Reihentest** konvergiert. Also gilt $E = [-1, 1)$.
- $\displaystyle\sum \frac{x^n}{n^2}$: Bei $x = \pm 1$ ist der Betrag des allgemeinen Glieds $\dfrac{1}{n^2}$, der Term einer konvergenten Reihe, also tauscht sich die Reihe **absolut** an beiden Endpunkten und $E = [-1, 1]$ zusammen.
:::

## Normale Konvergenz und Stetigkeit der Summenfunktion

:::richiamo{titolo="Normale Konvergenz"}
Die Funktionenreihe $\sum f_n$ konvergiert normal am Satz $I$, wenn die numerische Reihe $\displaystyle\sum_{n} \, \sup_{x \in I} |f_n(x)|$ konvergiert. Normale Konvergenz bedeutet **gleichmäßige Konvergenz** am $I$. (Kapitel über Folgen und Funktionenreihen.)
:::

::::teorema{#convergenza-totale-compatti titolo="Normale Konvergenz auf kompakten Teilmengen des Inneren"}
$R > 0$ wird der Konvergenzradius der Reihe $\sum a_n (x - x_0)^n$ sein. Für *jede*$r$ mit $0 < r < R$ konvergiert die Reihe**normal** auf dem Intervall $[x_0 - r,\; x_0 + r]$. Die Eigenschaften der Summe folgen aus diesem Satz: Stetigkeit, Term-by-term Differenzierung und Integration.

:::dimostrazione
Für $x \in [x_0 - r, x_0 + r]$ haben wir $|a_n (x - x_0)^n| \leq |a_n| \, r^n$ und der Wert $|a_n| \, r^n$ wird bei $x = x_0 + r$ erreicht, also
$$
\sup_{x \in [x_0 - r,\, x_0 + r]} |a_n (x - x_0)^n| = |a_n| \, r^n .
$$
Da $r < R$, der Punkt $x_0 + r$ ist innen auf das Intervall der Konvergenz, so dass durch die **radius-Theorem** die Reihe konvergiert absolut an diesem Punkt, das heißt, die Reihe $\sum |a_n| \, r^n$ konvergiert. Die Reihe des Suprema konvergiert daher und die Konvergenz ist **normal**.
:::
::::

:::teorema{#continuita-della-somma titolo="Stetigkeit der Summenfunktion"}
Sowohl $R > 0$. Die Summenfunktion
$$
f(x) = \sum_{n=0}^{\infty} a_n (x - x_0)^n
$$
ist **stetig** auf dem offenen Intervall $(x_0 - R,\; x_0 + R)$. Jeder Punkt des offenen Intervalls gehört zu einem kompakten Satz $[x_0 - r, x_0 + r]$ mit $r < R$; auf diesem kompakten Satz ist die Konvergenz **normal**, daher **gleichmäßig**, und die Summe einer gleichmäßig konvergenten Reihe von stetigen Funktionen ist stetig, durch das Theorem auf Stetigkeit der Summe in den Kapiteln über Folgen und Funktionenreihen.
:::

:::richiamo{titolo="Stetigkeit der Summenfunktion einer gleichmäßig konvergenten Reihe"}
Wenn die Funktionen $f_n$ auf $I$ stetig sind und die Reihe $\sum f_n$ auf $I$ gleichmäßig zusammenläuft, dann ist die Summe **stetig** auf $I$. (Kapitel über Folgen und Funktionenreihen.)
:::

:::teorema{#teorema-di-abel titolo="Abelscher Grenzwertsatz"}
Sowohl $0 < R < +\infty$. Wenn die Reihe am Endpunkt $x_0 + R$ zusammenläuft, dann ist die Summe $f$ **stetig** von links *auch* an diesem Punkt:
$$
\lim_{x \to (x_0 + R)^-} f(x) = \sum_{n=0}^{\infty} a_n R^n .
$$
Die analoge Aussage gilt am Endpunkt $x_0 - R$. Der Beweis wird nicht erbracht. Das Theorem ermöglicht es, eine Gleichheit zwischen einer Funktion und einer Potenzreihe bis zu einem Endpunkt zu erweitern, an dem die Reihe zusammenläuft: Dieses Argument rechtfertigt beispielsweise die Gültigkeit der Erweiterung von $\ln(1 + x)$ bei $x = 1$.
:::

## Gliedweise Differentiation und Integration

:::teorema{#derivazione-termine-a-termine titolo="Gliedweise Differentiation"}
$f(x) = \displaystyle\sum_{n=0}^{\infty} a_n (x - x_0)^n$ mit Radius $R > 0$ lassen. Die Reihe der Ableitungen
$$
\sum_{n=1}^{\infty} n \, a_n (x - x_0)^{n-1}
$$
hat den gleichen *gleichen*Konvergenzradius $R$; die Funktion $f$ ist**abgeleitet** von $(x_0 - R, x_0 + R)$ und seine Ableitung ist die Summe der Reihe der Ableitungen. Durch Iteration ist $f$ der Klasse $C^{\infty}$ im offenen Intervall und jedes Ableitung wird durch Differenzierung des Reihenbegriffs nach Term gewonnen. Der Nachweis verwendet normale Konvergenz auf Innenraum-Kompakt-Mengen und das **Differenzierungssatz für die Reihe von Funktionen**, und wir beziehen uns auf das Kapitel über Folgen und Reihe von Funktionen.
:::

:::teorema{#integrazione-termine-a-termine titolo="Gliedweise Integration"}
Unter den gleichen Voraussetzungen haben wir für jeden $x \in (x_0 - R, x_0 + R)$
$$
\int_{x_0}^{x} f(t) \, dt = \sum_{n=0}^{\infty} \frac{a_n}{n+1} (x - x_0)^{n+1} ,
$$
und die integrierte Reihe hat den *gleichen* Radius $R$. Der Austausch von Integral und Reihe ist legitim, da auf dem kompakten Satz mit Endpunkten $x_0$ und $x$ die Konvergenz **normal**ist, daher**gleichmäßig**; das Integrationstheorem für Funktionenreihen ist im entsprechenden Kapitel. Durch die Term-by-term-Unterscheidung und Integration entstehen neue Erweiterungen aus bekannten, wie die Erweiterungen von $\ln(1 + x)$ und $\arctan x$.
:::

:::esempio{titolo="Ableitung der geometrischen Reihe"}
Für $|x| < 1$ ist es $\dfrac{1}{1 - x} = \displaystyle\sum_{n=0}^{\infty} x^n$ wert. **Differenzierung der Laufzeit**, für $|x| < 1$:
$$
\frac{1}{(1 - x)^2} = \sum_{n=1}^{\infty} n \, x^{n-1} ,
\qquad
\sum_{n=1}^{\infty} n \, x^{n} = \frac{x}{(1 - x)^2} .
$$
Die zweite Gleichheit wird durch Multiplikation der ersten mit $x$ erreicht und dient der Summe der Zahlenreihen wie $\displaystyle\sum_{n=1}^{\infty} \frac{n}{2^n}$.
:::

## Taylorreihen

:::definizione{#serie-di-taylor titolo="Taylor- und Maclaurin-Reihen"}
Sowohl $f$ Klasse $C^{\infty}$ in einem Kreis von $x_0$. Die **Taylor** Reihe von $f$ zentriert in $x_0$ ist die Reihe von Potenzen
$$
\sum_{n=0}^{\infty} \frac{f^{(n)}(x_0)}{n!} (x - x_0)^n ,
$$
deren Teilsummen die Taylor Polynome von $f$ bei $x_0$ sind. Für $x_0 = 0$ wird die Reihe als **Maclaurin Reihe** bezeichnet. Die Reihe ist für jede $C^{\infty}$ Funktion definiert; ob und wo ihre Summe mit $f$ übereinstimmt, muss von Fall zu Fall überprüft werden, beispielsweise anhand des Kriteriums für die Taylorreihendarstellung.
:::

::::teorema{#unicita-dello-sviluppo titolo="Eindeutigkeit der Potenzreihenentwicklung"}
Wenn $f(x) = \displaystyle\sum_{n=0}^{\infty} a_n (x - x_0)^n$ für alle $x$ in einem Intervall $(x_0 - \delta, x_0 + \delta)$ mit $\delta > 0$, dann
$$
a_n = \frac{f^{(n)}(x_0)}{n!} \qquad \text{für alle } n .
$$
Die *nur* Potenzreihe mit $x_0$, die $f$ repräsentieren kann, ist daher ihre **Taylorreihe**. Aus diesem Grund ist eine Erweiterung, die durch eine der legitimen Verfahren (Substitution in eine bekannte Erweiterung, Summe, Multiplikation durch eine Macht, Differenzierung, Integration) erhalten wird, automatisch die Taylorreihe der Funktion, ohne die Ableitungen zu berechnen.

:::dimostrazione
Für das **Termined Draft Theorem** ist $f$ Klasse $C^{\infty}$ auf dem Bereich und, abgeleitet $k$ mal,
$$
f^{(k)}(x) = \sum_{n=k}^{\infty} n (n-1) \cdots (n-k+1) \, a_n (x - x_0)^{n-k} .
$$
Bei $x = x_0$ verschwinden alle Terme mit $n > k$, weil sie eine positive Kraft von $x - x_0$ enthalten, also bleibt *nur* der Term mit $n = k$, was $k! \, a_k$ entspricht. Also $f^{(k)}(x_0) = k! \, a_k$, das ist $a_k = \dfrac{f^{(k)}(x_0)}{k!}$.
:::
::::

:::richiamo{titolo="Gliedweise Differentiation"}
Wenn $f$ die Summe einer Potenzreihe mit Radius $R > 0$ ist, dann ist $f$ **differentierbar** auf $(x_0 - R, x_0 + R)$ und $f'$ ist die Summe der Folgereihe, die den gleichen Radius hat.
:::

:::definizione{#funzione-analitica titolo="Analytische Funktion"}
$f$ ist **analytisch**bei $x_0$ (oder**erweiterbar in einer Taylorreihe** bei $x_0$), wenn es eine Umgebung von $x_0$, in der $f$ fällt mit der Summe seiner Taylorreihe zentriert bei $x_0$; es ist analytisch auf einem offenen Satz, wenn es an jedem seiner Punkte analytische ist. Die hier aufgeführten Elementarfunktionen (Exponentiale, Logarithme, Potenzen, trigonometrische Funktionen und deren Inverse) sind in den offenen Intervallen, in denen ihre üblichen Formeln glatt sind, analytischen, so dass für diese Funktionen die bekannte Reihenentwicklungen wirklich die Funktion in den angegebenen Regionen darstellen.
:::

:::attenzione
Klasse sein $C^{\infty}$ *nicht genug* analytisch zu sein. Die Funktion $f(x) = e^{-1/x^2}$ für $x \neq 0$, mit $f(0) = 0$ erweitert, ist $C^{\infty}$ auf $\mathbb{R}$ und alle seine Ableitungen bei $0$ sind Null, so dass seine Maclaurinreihe ist die identische Null-Reihe, die für alle $x$ mit Summe $0$ konvergiert. Die Summe entspricht $f$ nur in $x = 0$, also $f$ **nicht analytische** in $0$.

::grafico{f="exp(-1/(x*x))" legenda="y = e^{-1/x^2}" xmin=-2.5 xmax=2.5 ymin=-0.2 ymax=1.1 punti="0,0,pieno" titolo="$y = e^{-1/x^2}$, im Ursprung durch den Wert $0$ fortgesetzt. Alle Ableitungen an der Stelle $0$ verschwinden"}
:::

:::teorema{#criterio-di-sviluppabilita titolo="Kriterium für die Entwickelbarkeit in eine Taylorreihe"}
$f$ werden von der Klasse $C^{\infty}$ auf dem Intervall $I$ zentriert bei $x_0$ und $T_n$ sein Taylor Polynom von Grad $n$ sein. Dann fällt $f$ mit der Summe seiner Taylorreihe bei $x \in I$ *if zusammen und nur wenn* der Rest $R_n(x) = f(x) - T_n(x)$ auf $0$ als $n \to \infty$ neigt. Eine ausreichende Bedingung: Wenn es Konstanten gibt $M, L > 0$ so dass $|f^{(n)}(x)| \leq M L^n$ für alle $n$ und alle $x \in I$, dann $f$ ist **entwickelt werden kann** nach $I$, da mit dem **Lagrange-Restglied**
$$
|R_n(x)| \leq \frac{M L^{n+1} |x - x_0|^{n+1}}{(n+1)!} \xrightarrow[n \to \infty]{} 0 ,
$$
da $\dfrac{c^{\,n}}{n!} \to 0$ für jede bestimmte $c$. Die Ableitungen von $\sin x$ und $\cos x$ sind beschränkt durch $1$ über alles $\mathbb{R}$, und die $e^x$ sind beschränkt durch $e^K$ über jeden Bereich $[-K, K]$, so dass die Bedingung erfüllt ist und die erheblichen Entwicklungen in der $e^x$, $\sin x$ und $\cos x$ Sie sind auf alles wert $\mathbb{R}$.

::grafico{f="sin(x);x-x^3/6;x-x^3/6+x^5/120-x^7/5040+x^9/362880" xmin=-7 xmax=7 ymin=-2.5 ymax=2.5 titolo="$y = \sin x$ mit den Taylorpolynomen $T_3$ (gestrichelt) und $T_9$ (rot) um den Entwicklungspunkt $0$. Mit steigendem Grad wird die Näherung auf immer größeren Intervallen gut"}
:::

:::richiamo{titolo="Taylorformel mit Lagrange-Restglied"}
Wenn $f$ ist Klasse $C^{n+1}$ über einen Bereich, der $x_0$ und $x$, existiert $c$ zwischen $x_0$ und $x$ so dass $f(x) - T_n(x) = \dfrac{f^{(n+1)}(c)}{(n+1)!} (x - x_0)^{n+1}$. (Kapitel über Ableitungen in Analysis 1.)
:::

## Wichtige Maclaurin-Entwicklungen

:::teorema{#sviluppi-notevoli titolo="Wichtige Reihenentwicklungen"}
$$
\begin{aligned}
e^x &= \sum_{n=0}^{\infty} \frac{x^n}{n!} && x \in \mathbb{R} \\[8pt]
\sin x &= \sum_{n=0}^{\infty} \frac{(-1)^n \, x^{2n+1}}{(2n+1)!} && x \in \mathbb{R} \\[8pt]
\cos x &= \sum_{n=0}^{\infty} \frac{(-1)^n \, x^{2n}}{(2n)!} && x \in \mathbb{R} \\[8pt]
\frac{1}{1 - x} &= \sum_{n=0}^{\infty} x^n && -1 < x < 1 \\[8pt]
\ln(1 + x) &= \sum_{n=1}^{\infty} \frac{(-1)^{n+1} \, x^n}{n} && -1 < x \leq 1 \\[8pt]
(1 + x)^{\alpha} &= \sum_{n=0}^{\infty} \binom{\alpha}{n} x^n && -1 < x < 1
\end{aligned}
$$
Die ersten drei halten an allen $\mathbb{R}$ durch das **Kriterium für Taylor Reihe Darstellung**. Die vierte ist die Summe der geometrischen Reihe. Das fünfte wird durch die Integration von Term für Term die geometrische Reihe mit Verhältnis $-x$ und hält * auch*bei $x = 1$ durch**Abels Satz**, weil an diesem Punkt die Reihe konvergiert durch den Wechselreihentest, insbesondere $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^{n+1}}{n} = \ln 2$. In der sechsten, genannt **binomiale Reihe**, $\alpha \in \mathbb{R}$ und
$$
\binom{\alpha}{n} = \frac{\alpha (\alpha - 1) \cdots (\alpha - n + 1)}{n!} , \qquad \binom{\alpha}{0} = 1 ;
$$
Für $\alpha \in \mathbb{N}$ sind die Koeffizienten mit $n > \alpha$ Null, die Summe ist endlich und die Ausdehnung reduziert sich auf das binomiale Theorem, gültig für alle $x$.
:::

:::esempio{titolo="Binomialreihe mit dem Exponenten ein Halb"}
Für $\alpha = \dfrac{1}{2}$ und $|x| < 1$:
$$
\sqrt{1 + x}
= 1 + \frac{x}{2} - \frac{x^2}{8} + \frac{x^3}{16} + \cdots
$$
Die Koeffizienten sind $\dbinom{\frac{1}{2}}{1} = \dfrac{1}{2}$, $\dbinom{\frac{1}{2}}{2} = \dfrac{\frac{1}{2} \left( \frac{1}{2} - 1 \right)}{2} = -\dfrac{1}{8}$ und so weiter. Die ersten Terme der **binomialen Reihe** liefern die Näherung der Wurzeln, die in Grenzwerte und Integralen verwendet werden.
:::

## Neue Reihenentwicklungen aus bekannten herleiten

:::osservazione{#sviluppi-per-composizione titolo="Reihenentwicklungen durch Einsetzen und Kombinieren"}
Durch Ersetzen von $x$ durch $c x$ oder einer Potenz $x^k$ in einer bekannten Ausdehnung, Multiplikation mit einer Potenz von $x$, Hinzufügen von Erweiterungen oder Zersetzen der Funktion, erhält man Potenzreihen, die durch die **Eindeutigkeit der Erweiterung**, sind die Taylorreihe der Funktionen erhalten. Die Gültigkeitsregion wird entsprechend verändert: Die Bedingung auf $x$ wird abgeleitet, indem verlangt wird, dass die Substitutionausdruck zur Region der ursprünglichen Ausdehnung gehört. Zum Beispiel aus der exponentiellen Reihe mit $x$, ersetzt durch $-x^2$:
$$
e^{-x^2} = \sum_{n=0}^{\infty} \frac{(-1)^n \, x^{2n}}{n!} , \qquad x \in \mathbb{R} ,
$$
eine Erweiterung, die, berechnet aus der Definition, alle Ableitungen von $e^{-x^2}$ erfordern würde.
:::

:::osservazione{#sviluppi-per-derivazione-integrazione titolo="Reihenentwicklungen durch Differentiation und Integration"}
Die Differenzierung oder Integration eines bekannten Expansionsbegriffs nach Term gibt die Erweiterungen der Ableitung und der Stammfunktionen mit dem *gleichen* Radius an. Das Hauptbeispiel ist der arctangent: für $|t| < 1$, aus der geometrischen Reihe mit dem Verhältnis $-t^2$,
$$
\frac{1}{1 + t^2} = \sum_{n=0}^{\infty} (-1)^n \, t^{2n} ,
$$
und Integration von $0$ bis $x$, für $|x| < 1$,
$$
\arctan x = \sum_{n=0}^{\infty} \frac{(-1)^n \, x^{2n+1}}{2n+1} .
$$
Bei $x = \pm 1$ konvergiert die Reihe durch den **alternierenden Reihentest**, so dass durch **Abels Satz** die Gleichheit bis $[-1, 1]$ reicht; insbesondere mit $x = 1$,
$$
\frac{\pi}{4} = 1 - \frac{1}{3} + \frac{1}{5} - \frac{1}{7} + \cdots
$$
Mit dem gleichen Verfahren, die Integration der geometrischen Reihe mit Verhältnis $-t$, erhält man die Erweiterung von $\ln(1 + x)$ in der Liste der bekannte Reihenentwicklungen.

::grafico{f="atan(x);x-x^3/3+x^5/5;x-x^3/3+x^5/5-x^7/7+x^9/9-x^11/11+x^13/13" xmin=-1.8 xmax=1.8 ymin=-2.2 ymax=2.2 asintoti="x=-1;x=1" titolo="$y = \arctan x$ mit den Partialsummen vom Grad $5$ (gestrichelt) und $13$ (rot). Zwischen den Geraden $x = -1$ und $x = 1$ folgen sie dem Funktionsgraphen, außerhalb weichen sie davon ab"}
:::

## Anwendungen

:::osservazione{#somma-di-serie-numeriche titolo="Summation von Zahlenreihen"}
Eine numerische Reihe, deren Terme die Koeffizienten einer bekannten Entwicklung widerspiegeln, ist der Wert der Entwicklung an einem Punkt. Das Verfahren hat drei Schritte: man erkennt die Erweiterung, identifiziert den Punkt $x$, um sie zu ersetzen, und überprüft, ob der Punkt zur **Region der Gültigkeit** gehört. Für $\displaystyle\sum_{n=1}^{\infty} \frac{n}{2^n}$ ist die geeignete Ausdehnung beispielsweise $\displaystyle\sum_{n=1}^{\infty} n \, x^n = \frac{x}{(1-x)^2}$, die durch Differenzierung der geometrischen Reihen erzielt wird, und der Punkt ist $x = \dfrac{1}{2}$, innen bis $(-1, 1)$; daher
$$
\sum_{n=1}^{\infty} \frac{n}{2^n}
= \frac{\dfrac{1}{2}}{\left( 1 - \dfrac{1}{2} \right)^{\! 2}}
= 2 .
$$
:::

:::osservazione{#limiti-con-taylor titolo="Berechnung von Grenzwerten"}
Für einen Grenzwert in unbestimmter Form als $x \to 0$ wird jede Funktion durch ihre Maclaurinentwicklung ersetzt, die bei der erforderlichen Reihenfolge gekürzt wird, wobei der Rest in wenig-o-Notation geschrieben wird. Die Taylorreihe liefert die Bedingungen von *jeder* Reihenfolge, so dass die Erweiterung so weit wie nötig geschoben werden kann. Zum Beispiel seit $\cos x = 1 - \dfrac{x^2}{2} + \dfrac{x^4}{24} + o(x^4)$,
$$
\lim_{x \to 0} \frac{\cos x - 1 + \dfrac{x^2}{2}}{x^4}
= \lim_{x \to 0} \frac{\dfrac{x^4}{24} + o(x^4)}{x^4}
= \frac{1}{24} .
$$
Die ersten beiden Terme stornieren mit denen des Zählers, daher ist die erforderliche Reihenfolge der Erweiterung die **vierte**, die gleiche wie die des Nenners.
:::
