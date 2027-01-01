---
titolo: "Integralrechnung"
sommario: "Stammfunktionen und Integrationstechniken, das bestimmte Integral nach Riemann, der Hauptsatz der Differential- und Integralrechnung und die Berechnung von Flächeninhalten."
---

## Stammfunktionen und unbestimmtes Integral

:::definizione{#primitiva titolo="Stammfunktion und unbestimmtes Integral"}
Sowohl $f : I \to \mathbb{R}$ mit $I$ Bereich. Eine Funktion $F : I \to \mathbb{R}$ ist eine **Stammfunktion** von $f$ zu $I$, wenn $F$ differenzierbar ist und $F'(x) = f(x)$ für $x \in I$. Die**unbestimmtes Integral** von $f$ ist die Menge aller Stammfunktionen $f$ und wird mit $\displaystyle\int f(x)\, dx$. Zum Beispiel ist $\dfrac{x^3}{3}$ eine Stammfunktion $x^2$, weil seine Ableitung $x^2$. Die Suche nach den Stammfunktionen ist die*umgekehrter Vorgang* Die Berechnung der Summen, die auf der Suche nach einer Stammfunktion Formel definiert werden, wird durch die grundlegende Formel der Berechnung verringert.
:::

::::teorema{#due-primitive titolo="Zwei Stammfunktionen unterscheiden sich um eine Konstante"}
Wenn $F$ und $G$ sind primitiv $f$ zum*Intervall* $I$, existiert $c \in \mathbb{R}$ so dass $G(x) = F(x) + c$ für alle $x \in I$. Eine Stammfunktion $F$ gefunden, dann wird das undefinierte Integral durch Schreiben beschrieben
$$
\int f(x)\, dx = F(x) + c, \qquad c \in \mathbb{R} .
$$

::grafico{f="x^3/3;x^3/3+1;x^3/3-1" xmin=-2.6 xmax=2.6 ymin=-4 ymax=4 titolo="Drei Stammfunktionen von $x^2$ mit $\dfrac{x^3}{3}$ in Farbe, $\dfrac{x^3}{3} + 1$ gestrichelt und $\dfrac{x^3}{3} - 1$ in Rot. Jeder Graph entsteht durch vertikale Verschiebung eines anderen"}

:::dimostrazione
Sowohl $H = G - F$. Die Funktion $H$ ist auf $I$ und $H'(x) = G'(x) - F'(x) = f(x) - f(x) = 0$ pro $x \in I$ abgeleitet. Es sind $x_1 < x_2$ zwei Punkte von $I$. Da $I$ ein Intervall ist, ist $[x_1, x_2] \subseteq I$, also $H$ stetig auf $[x_1, x_2]$ und differenzierbar auf $(x_1, x_2)$ und der **Mittelwertsatz** gilt: es gibt $\xi \in (x_1, x_2)$ solche, die
$$
H(x_2) - H(x_1) = H'(\xi)\,(x_2 - x_1) = 0 .
$$
$H$ nimmt also bei jedem Punktepaar von $I$ den gleichen Wert an, d.h., es ist **konstant**: $H(x) = c$ für jeden $x \in I$, von dem $G(x) = F(x) + c$ abstammt.
:::
::::

:::richiamo{titolo="Mittelwertsatz von Lagrange"}
Wenn $f$ auf $[a, b]$ stetig ist und auf $(a, b)$ differenziert werden kann, gibt es $\xi \in (a, b)$ so, dass $f(b) - f(a) = f'(\xi)\,(b - a)$.
:::

:::osservazione
Die Annahme, dass die Definitionsmenge ein Intervall * nicht* ist, kann entfernt werden. Die Funktion $\dfrac{1}{x}$ hat Definitionsmenge $(-\infty, 0) \cup (0, +\infty)$ und ihre Stammfunktionen sind $\ln|x| + c_1$ für $x > 0$ und $\ln|x| + c_2$ für $x < 0$, mit **zwei unabhängigen Konstanten**. Schreiben $\displaystyle\int \frac{1}{x}\, dx = \ln|x| + c$ bedeutet, dass Sie an einem der beiden Intervalle arbeiten.

::grafico{f="log(abs(x))+sign(x);log(abs(x))" xmin=-4 xmax=4 ymin=-3.5 ymax=3 asintoti="x=0" titolo="Die farbig dargestellte Stammfunktion von $\dfrac{1}{x}$ hat den Wert $\ln|x| + 1$ für $x > 0$ und $\ln|x| - 1$ für $x < 0$. Gestrichelt ist der Graph von $\ln|x|$ dargestellt"}

:::

## Tabelle der elementaren Integrale

:::teorema{#integrali-elementari titolo="Elementare Integrale"}
Aus der **Tabelle der Ableitungen**, rückwärts lesen:
$$
\begin{gathered}
\int x^{\alpha}\, dx = \frac{x^{\alpha+1}}{\alpha+1} + c \ \ (\alpha \neq -1), \qquad
\int \frac{1}{x}\, dx = \ln|x| + c, \\[6pt]
\int e^{x}\, dx = e^{x} + c, \qquad
\int a^{x}\, dx = \frac{a^{x}}{\ln a} + c \ \ (a > 0,\ a \neq 1), \\[6pt]
\int \sin x\, dx = -\cos x + c, \qquad
\int \cos x\, dx = \sin x + c, \\[6pt]
\int \frac{1}{\cos^2 x}\, dx = \tan x + c, \qquad
\int \frac{1}{1+x^2}\, dx = \arctan x + c, \\[6pt]
\int \frac{1}{\sqrt{1-x^2}}\, dx = \arcsin x + c .
\end{gathered}
$$
*Jede* die Formel tritt auf, indem die rechte Seite.
:::

:::teorema{#integrali-quasi-immediati titolo="Elementare Integrale mit verketteten Funktionen"}
Wenn anstelle von $x$ eine Funktion $f(x)$ und der Faktor $f'(x)$ im Integrand erscheint, ergibt die **chain Regel**, rückwärts gelesen,
$$
\begin{gathered}
\int f'(x)\, [f(x)]^{\alpha}\, dx = \frac{[f(x)]^{\alpha+1}}{\alpha+1} + c \ \ (\alpha \neq -1), \qquad
\int \frac{f'(x)}{f(x)}\, dx = \ln|f(x)| + c, \\[6pt]
\int f'(x)\, e^{f(x)}\, dx = e^{f(x)} + c, \qquad
\int f'(x) \cos f(x)\, dx = \sin f(x) + c, \\[6pt]
\int \frac{f'(x)}{1 + [f(x)]^2}\, dx = \arctan f(x) + c .
\end{gathered}
$$
Diese Integrale werden **anerkannt durch die Kettenregel**: man erkennt im Integrand die Ableitung $f'(x)$, möglicherweise bis zu einer multiplikativen Konstante.
:::

:::esempio
$$
\int \tan x\, dx = -\int \frac{-\sin x}{\cos x}\, dx = -\ln|\cos x| + c, \qquad
\int \cos x \, \sin^2 x\, dx = \frac{\sin^3 x}{3} + c
$$
Im ersten Ganzen der Zähler $-\sin x$ ist die Ableitung des Nenners $\cos x$, so gilt die **Formel für** $\dfrac{f'}{f}$. Im zweiten Faktor ist der Faktor $\cos x$ der Ableitung von $\sin x$, so dass die Formel für $f' f^{\alpha}$ mit $\alpha = 2$ angewendet wird.
:::

## Partielle Integration

::::teorema{#per-parti titolo="Partielle Integration"}
Sia $f$ und $g$ differenziert werden können, mit stetiger Ableitung über einen Bereich. Dann gilt
$$
\int f(x)\, g'(x)\, dx = f(x)\, g(x) - \int f'(x)\, g(x)\, dx ,
$$
und für das festgelegte Integral
$$
\int_a^b f(x)\, g'(x)\, dx = \bigl[ f(x)\, g(x) \bigr]_a^b - \int_a^b f'(x)\, g(x)\, dx .
$$
Die Formel tauscht das Integral von $f g'$ mit dem $f' g$: Es ist sinnvoll, wenn die neue Integral ist **einfacher** als das ursprüngliche Integral, wenn also der zur Ableitung gewählte Faktor beim Ableiten einfacher wird.

:::dimostrazione
Für die **Produkt-Ableitungsregel**, $(f g)' = f' g + f g'$, ist $f g$ eine Stammfunktion von $f' g + f g'$. Beide Seiten integrieren
$$
\int f'(x)\, g(x)\, dx + \int f(x)\, g'(x)\, dx = f(x)\, g(x) + c ,
$$
und das erste Vollmitglied zur rechten Seite zu bringen, erhält man die Formel. Die Version für das definierte Integral folgt der **Grundformel der Berechnung** der Stammfunktion $f g$.
:::
::::

:::osservazione
Typische Fälle, bei denen der zu bestimmende Faktor gewählt wird:

- Polynom pro Exponentiell, oder Sinus oder Kosinus, wie $\displaystyle\int x e^x\, dx$: Ja **Polynom leitet**, weil bei jedem Schritt die Stufe sinkt; mit einem Polynom von Grad $n$ in Teile integriert $n$ Zeitintervalle,
- Logarithmus und Arkustangens, wie $\displaystyle\int \ln x\, dx$ und $\displaystyle\int \arctan x\, dx$: Logarithmus oder Arkustangens und $g'(x) = 1$;
- Exponentiale Zeiten sine oder cosine, wie in $\displaystyle\int e^x \sin x\, dx$: man integriert durch Teile zweimal und **das ursprüngliche Integral wieder erscheint**; die daraus resultierende Gleichheit wird für das Integral gelöst.
:::

:::esempio{titolo="Der Logarithmus mit dem Faktor 1"}
$$
\int \ln x\, dx = \int 1 \cdot \ln x\, dx = x \ln x - \int x \cdot \frac{1}{x}\, dx = x \ln x - x + c
$$
Es setzt sich $f(x) = \ln x$ und $g'(x) = 1$, dann $f'(x) = \dfrac{1}{x}$ und $g(x) = x$. Das Produkt $x \cdot \dfrac{1}{x}$ gilt $1$, so dass die neue Integral ist **sofort**.
:::

## Integration durch Substitution

:::teorema{#per-sostituzione titolo="Integration durch Substitution"}
Siano $f$ continue und $g$ abgeleitet mit stetiger Ableitung. Wenn $F$ eine Stammfunktion $f$, dann
$$
\int f(g(x))\, g'(x)\, dx = F(g(x)) + c ,
$$
weil für die Ableitungsregel der zusammengesetzten Funktion die Ableitung von $F(g(x))$ $f(g(x))\, g'(x)$ ist. Die Formel wird in *beide Richtungen* verwendet:

- **Direkter Substitution**, $t = g(x)$: Schreiben $dt = g'(x)\, dx$ und das Integral wird $\displaystyle\int f(t)\, dt$; berechnet eine Stammfunktion in der Variablen $t$, Sie kehren zurück zur Variablen $x$ mit $t = g(x)$;
- **inverse Substitution**, $x = \varphi(t)$ mit $\varphi$ differenzierbar und invertiert: Sie schreiben $dx = \varphi'(t)\, dt$ und die Integral $\displaystyle\int f(x)\, dx$ wird $\displaystyle\int f(\varphi(t))\, \varphi'(t)\, dt$; am Ende kehrt man zurück zur Variablen $x$ mit $t = \varphi^{-1}(x)$.

Im definitiven Integral transformiert die Substitution $t = g(x)$ auch *der Grenzwertn*:
$$
\int_a^b f(g(x))\, g'(x)\, dx = \int_{g(a)}^{g(b)} f(t)\, dt ,
$$
und die Berechnung wird in der Variable $t$, *ohne* abgeschlossen, die zur Variable $x$ zurückkehrt.
:::

:::esempio{titolo="Typische Substitutionen"}
- $t = e^x$ wenn der Integrand eine Funktion von $e^x$ hat; von $t = e^x$ folgt daraus jener $dt = e^x\, dx$, das heißt $dx = \dfrac{dt}{t}$;
- $t = \ln x$, wenn $\ln x$ und Faktor $\dfrac{1}{x}$ auftreten;
- $t = \sqrt{x}$, das heißt $x = t^2$, um die Wurzel zu beseitigen; im Allgemeinen $t = \sqrt[n]{ax+b}$;
- $x = \sin t$ mit $t \in \left[ -\dfrac{\pi}{2},\ \dfrac{\pi}{2} \right]$ für Ergänzungsstücke mit $\sqrt{1 - x^2}$.

Zum Beispiel durch Substitution $t = \ln x$,
$$
\int \frac{1}{x \ln x}\, dx = \int \frac{1}{t}\, dt = \ln|t| + c = \ln\bigl|\ln x\bigr| + c .
$$
:::

## Integrale rationaler Funktionen

:::teorema{#funzioni-razionali titolo="Partialbruchzerlegung"}
$\dfrac{P(x)}{Q(x)}$ mit $P$ und $Q$ Polynomen:

- wenn der Grad $P$ größer oder gleich dem Grad $Q$ ist, führt man die **Division mit Rest**, $\dfrac{P(x)}{Q(x)} = S(x) + \dfrac{R(x)}{Q(x)}$ mit dem Grad $R$ weniger als der Grad $Q$ durch; das Polynom $S$ ist in die Tabelle integriert;
- eine Faktor $Q$ und zersetzt $\dfrac{R(x)}{Q(x)}$ in **partiale Brüche**;
- jeder einfachen reellen Wurzel $x_0$ entspricht ein addando $\dfrac{A}{x - x_0}$, deren Ganzzahl $A \ln|x - x_0|$ ist;
- bei jeder reellen Wurzel $x_0$ der Vielfachheit $m$ entsprechen die Addenden $\dfrac{A_1}{x - x_0} + \dots + \dfrac{A_m}{(x - x_0)^m}$; bei $k \geq 2$ ist das Integral $\dfrac{A_k}{(x - x_0)^k}$ $-\dfrac{A_k}{(k-1)\,(x - x_0)^{k-1}}$;
- zu jedem zweiten Gradfaktor mit negativem Diskriminant (komplexe Konjugatwurzeln) entspricht einem Term $\dfrac{Ax + B}{x^2 + px + q}$: man isoliert im Zähler die Ableitung des Nenners, die einen Logarithmus gibt, und der Rest wird durch **Vervollständigung des Quadrats** auf die Form $\dfrac{1}{u^2 + k^2}$ gebracht, deren Integral $\dfrac{1}{k} \arctan \dfrac{u}{k}$ ist.

Die Konstanten der Zersetzung werden mit dem **polynomialen Identitätsprinzip** oder durch Ersetzen der Wurzeln des Nenners bestimmt.
:::

:::esempio{titolo="Einfache reelle Nullstellen"}
$$
\frac{3x}{(x-1)(x+2)} = \frac{A}{x-1} + \frac{B}{x+2}, \qquad 3x = A(x+2) + B(x-1)
$$
Für $x = 1$ wird $3 = 3A$, also $A = 1$, für $x = -2$ wird $-6 = -3B$, dann $B = 2$. Daher gilt
$$
\int \frac{3x}{(x-1)(x+2)}\, dx = \ln|x-1| + 2 \ln|x+2| + c .
$$
:::

:::esempio{titolo="Die Arkustangensform"}
$$
\int \frac{1}{x^2 + 2x + 2}\, dx = \int \frac{1}{(x+1)^2 + 1}\, dx = \arctan(x+1) + c
$$
Das Trinom $x^2 + 2x + 2$ hat negative Diskriminierung, also *nicht* Sie hat reelle Wurzeln und ja **führt eine quadratische Ergänzung durch**.
:::

## Das bestimmte Integral nach Riemann

:::definizione{#integrale-di-riemann titolo="Bestimmtes Integral nach Riemann"}
Sowohl $f$ beschränkt auf $[a, b]$. Eine **partition** $P$ von $[a, b]$ ist eine Wahl von $a = x_0 < x_1 < \dots < x_n = b$ Punkten. $m_i = \inf f$ und $M_i = \sup f$ von $[x_{i-1}, x_i]$ Stellen, die unteren und die oberen $f$ auf $P$ sind
$$
s(P) = \sum_{i=1}^{n} m_i\, (x_i - x_{i-1}), \qquad
S(P) = \sum_{i=1}^{n} M_i\, (x_i - x_{i-1}) .
$$
Die Funktion $f$ ist **Riemann Integrierbar** auf $[a, b]$ wenn
$$
\sup_{P} s(P) = \inf_{P} S(P) ,
$$
und der gemeinsame Wert wird als das **definite integral** von $f$ auf $[a, b]$ bezeichnet, das durch $\displaystyle\int_a^b f(x)\, dx$ bezeichnet wird. Für $f \geq 0$ ist das Integral das Gebiet der Region zwischen dem Graphen und der $x$-Achse; im Allgemeinen ist es ein *signierter Bereich*, weil die Strecken, wo $f < 0$ einen negativen Beitrag liefern.

::cursore{tipo="riemann" titolo="Das Intervall für $y = x^2$ ist $[0, 2]$ und wird in $n$ gleich große Teile zerlegt. Die farbigen Rechtecke ergeben die Untersumme $s(P)$, die gestrichelt umrandeten die Obersumme $S(P)$. Mit wachsendem $n$ nähern sich beide Summen dem Integral $\dfrac{8}{3}$"}

:::

:::teorema{#funzioni-integrabili titolo="Klassen integrierbarer Funktionen"}
Wenn $f$ ist stetig auf $[a, b]$, oder monoton auf $[a, b]$, dann $f$ ist **integrierbar** nach $[a, b]$. Der Beweisen gehen aus. * Nicht*jede geschränkte Funktion ist integrierbar: Die**Dirichlet-Funktion**, die $1$ auf den Rationalen und $0$ auf den Irrationalen entspricht, hat jede niedrigere Summe gleich $0$ und jede obere Summe gleich $b - a$, daher ist sie nicht integrierbar.
:::

## Eigenschaften des Integrals und Mittelwertsatz der Integralrechnung

:::teorema{#proprieta-integrale titolo="Eigenschaften des bestimmten Integrals"}
Sia $f$ und $g$ können auf $[a, b]$ und $\alpha, \beta \in \mathbb{R}$ integriert werden.

- **Linearität**: $\displaystyle\int_a^b \bigl( \alpha f(x) + \beta g(x) \bigr)\, dx = \alpha \int_a^b f(x)\, dx + \beta \int_a^b g(x)\, dx$.
- **Hinzufügung in Bezug auf das Intervall**: für alle $c \in [a, b]$, $\displaystyle\int_a^b f(x)\, dx = \int_a^c f(x)\, dx + \int_c^b f(x)\, dx$; mit dem Übereinkommen $\displaystyle\int_b^a f(x)\, dx = -\int_a^b f(x)\, dx$ hält die Formel jedoch die drei Punkte sind geordnet.
- **Monotonie**: wenn $f(x) \leq g(x)$ pro $x \in [a, b]$, dann $\displaystyle\int_a^b f(x)\, dx \leq \int_a^b g(x)\, dx$.
- **Ungleichung des Absolutwerts**: $\displaystyle\left| \int_a^b f(x)\, dx \right| \leq \int_a^b |f(x)|\, dx$, gefolgt von der Monotonie bei $-|f| \leq f \leq |f|$.

Die Additivität dient dazu, die Funktionen zu ergänzen, die abschnittweise definiert sind, und die Funktionen mit dem Betrag: Das Intervall bricht an den Stellen, an denen sich der Ausdruck ändert.
:::

::::teorema{#teorema-della-media titolo="Mittelwertsatz der Integralrechnung"}
Wenn $f$ auf $[a, b]$ stetig ist, gibt es $c \in [a, b]$ solche
$$
\int_a^b f(x)\, dx = f(c)\,(b - a) .
$$
Die Zahl $\dfrac{1}{b-a} \displaystyle\int_a^b f(x)\, dx$ ist die **Gesamtmittel** von $f$ nach $[a, b]$, dann sagt das Theorem, dass eine Funktion weiter **nimmt seinen eigenen Durchschnitt**. Es wird verwendet, um das grundlegende Theorem der Berechnung zu demonstrieren.

::grafico{f="x^2" area="x^2;0;0;2" segmenti="0,1.3333,2,1.3333;2,0,2,1.3333;1.1547,0,1.1547,1.3333" punti="1.1547,1.3333,pieno;1.1547,0,pieno,c" xmin=-0.4 xmax=2.6 ymin=-0.4 ymax=4.6 titolo="Für $f(x) = x^2$ auf $[0, 2]$ beträgt der Integralmittelwert $\dfrac{4}{3}$. Das gestrichelte Rechteck mit der Grundseite $[0, 2]$ und der Höhe $\dfrac{4}{3}$ hat denselben Flächeninhalt wie der farbige Bereich. Es gilt $f(c) = \dfrac{4}{3}$ für $c = \dfrac{2}{\sqrt{3}}$"}

:::dimostrazione
Mit dem **extrem Wert Theorem** $f$ hat eine mindestens $m$ und eine maximal $M$ auf $[a, b]$. Da $m \leq f(x) \leq M$ für jeden $x \in [a, b]$ Ganzkörper-Monotonie
$$
m\,(b - a) \leq \int_a^b f(x)\, dx \leq M\,(b - a) ,
$$
Die Nummer $\mu = \dfrac{1}{b-a} \displaystyle\int_a^b f(x)\, dx$ gehört also $[m, M]$. Mit dem **Zwischenwertsatz**$f$ nimmt*alle* Werte zwischen $m$ und $M$, also gibt es $c \in [a, b]$ mit $f(c) = \mu$, das ist der Anspruch.
:::
::::

:::richiamo{titolo="Extremwertsatz von Weierstraß"}
Wenn $f$ auf $[a, b]$ stetig ist, gibt es maximal und minimal: Es gibt $x_m, x_M \in [a, b]$ mit $f(x_m) \leq f(x) \leq f(x_M)$ für $x \in [a, b]$.
:::

:::richiamo{titolo="Zwischenwertsatz"}
Wenn $f$ ist stetig auf $[a, b]$ mit einem Mindestgewicht von $m$ und höchstens $M$, für jedes $y \in [m, M]$ es gibt $x \in [a, b]$ mit $f(x) = y$.
:::

## Integralfunktion und Hauptsatz der Differential- und Integralrechnung

:::definizione{#funzione-integrale titolo="Integralfunktion"}
Sowohl $f$ als auch $[a, b]$. Die **Integrale Funktion** mit Anfangspunkt $a$ ist
$$
F(x) = \int_a^x f(t)\, dt, \qquad x \in [a, b] .
$$
Die Variable $x$ ist die obere Grenzwert der Integration; die Integrationsvariable $t$ ist eine *Dummy*-Variable und wird durch einen Buchstaben gekennzeichnet, der sich von $x$ unterscheidet. Die Funktion voll integriert baut eine neue Funktion ab $f$, auch wenn die Stammfunktionen Funktionen nicht mit elementaren Funktionen wie $f(t) = e^{-t^2}$ geschrieben werden.

::grafico{f="exp(-x^2)" area="exp(-x^2);0;0;1.2" punti="1.2,0,pieno,x" nomi="t,y" xmin=-2.5 xmax=2.5 ymin=-0.2 ymax=1.3 titolo="Für $x > 0$ ist $F(x) = \int_0^x e^{-t^2} dt$ der farbig markierte Flächeninhalt unter dem Graphen von $y = e^{-t^2}$ zwischen $0$ und $x$. Verschiebt man $x$, so ändert sich der Flächeninhalt"}

:::

::::teorema{#teorema-fondamentale titolo="Hauptsatz der Differential- und Integralrechnung"}
Sowohl $f$ stetig auf $[a, b]$. Dann ist die Vollfunktion $F(x) = \displaystyle\int_a^x f(t)\, dt$ auf $[a, b]$ abgeleitet und
$$
F'(x) = f(x) \qquad \text{für alle } x \in [a, b] ,
$$
wobei in Extremen $a$ und $b$ ist die rechte und die linke Ableitung. Also gilt *alle* Dauerfunktion über einen Bereich **Stammfunktions**, und die volle Funktion ist eine von ihnen. Das Theorem verbindet Differenzierung und Integration, und die Newton-Leibniz Formel folgt daraus.

::grafico{f="2+sin(x)" area="2+sin(x);0;1;2" punti="1,0,pieno,x;2,0,pieno,x + h" nomi="t,y" xmin=-0.4 xmax=3.6 ymin=-0.4 ymax=3.6 titolo="Die Differenz $F(x + h) - F(x)$ ist der Flächeninhalt des farbigen Streifens zwischen $x$ und $x + h$ unter dem Graphen von $f$. Nach dem Mittelwertsatz der Integralrechnung beträgt er $f(c_h) \cdot h$"}

:::dimostrazione
Sia $x \in [a, b]$ und $h \neq 0$ mit $x + h \in [a, b]$. Durch die **Additivität** des Integral in Bezug auf das Intervall
$$
F(x + h) - F(x) = \int_x^{x+h} f(t)\, dt .
$$
Mit dem **-Mittelwertsatz für Integrale**, der auf das Intervall mit den Endpunkten $x$ und $x + h$ angewendet wird, gibt es $c_h$, zwischen $x$ und $x + h$, so dass $\displaystyle\int_x^{x+h} f(t)\, dt = f(c_h)\, h$; für $h < 0$ wird das Theorem auf $[x + h,\ x]$ angewendet und die Konvention über den Austausch der Grenzwerte gibt die gleiche Gleichheit. Also gilt
$$
\frac{F(x + h) - F(x)}{h} = f(c_h) .
$$
Für $h \to 0$ liegt der Punkt $c_h$, zwischen $x$ und $x + h$, bei $x$; da $f$ in $x$ weitergeht, liegt er bei $f(c_h) \to f(x)$. $F$ ist daher **differentierbar** bei $x$ und $F'(x) = f(x)$.
:::
::::

:::richiamo{titolo="Mittelwertsatz der Integralrechnung"}
Wenn $f$ auf $[a, b]$ stetig ist, gibt es $c \in [a, b]$ so, dass $\displaystyle\int_a^b f(x)\, dx = f(c)\,(b - a)$.
:::

:::teorema{#formula-fondamentale titolo="Newton-Leibniz-Formel"}
Wenn $f$ ist stetig auf $[a, b]$ und $G$ ist eine Stammfunktion $f$, dann
$$
\int_a^b f(x)\, dx = G(b) - G(a) = \bigl[ G(x) \bigr]_a^b .
$$
Folge von **Hauptsatz der Differential- und Integralrechnung**: die vollständige Funktion $F$ und $G$ sind eine Stammfunktion in der *selbst* Funktion auf Bereich $[a, b]$, also $G = F + c$, also $G(b) - G(a) = F(b) - F(a) = \displaystyle\int_a^b f(x)\, dx$, da $F(a) = 0$.
:::

:::esempio
$$
\int_0^{\pi} \sin x\, dx = \bigl[ -\cos x \bigr]_0^{\pi} = -\cos \pi + \cos 0 = 2
$$
Eine Stammfunktion von $\sin x$ ist $-\cos x$, also **Bewerten Sie die Stammfunktion zu den Extremen** und subtrahieren Sie.
:::

:::teorema{#estremi-variabili titolo="Ableitung einer Integralfunktion mit variablen Grenzen"}
Siano $f$ continue und $\alpha$, $\beta$ differenziert werden können. Dann die Funktion
$$
H(x) = \int_{\alpha(x)}^{\beta(x)} f(t)\, dt
$$
ist differenzierbar und
$$
H'(x) = f(\beta(x))\, \beta'(x) - f(\alpha(x))\, \alpha'(x) .
$$
Die Formel folgt durch Schreiben $H(x) = F(\beta(x)) - F(\alpha(x))$, mit $F$ Primäre $f$, und die **zusammengesetzte Funktionen**, da $F' = f$ für den **Hauptsatz der Differential- und Integralrechnung**. Zum Beispiel
$$
\frac{d}{dx} \int_0^{x^3} \cos(t^2)\, dt = 3x^2 \cos(x^6) .
$$
:::

## Flächen zwischen Kurven

:::teorema{#aree titolo="Fläche zwischen zwei Kurven"}
Siano $f$ und $g$ continue auf $[a, b]$ mit $f(x) \geq g(x)$ pro $x \in [a, b]$. Das Gebiet der Region zwischen den beiden Diagrammen ist
$$
\mathcal{A} = \int_a^b \bigl( f(x) - g(x) \bigr)\, dx .
$$
Die Formel enthält *auch*, wenn die beiden Funktionen negative Werte annehmen, da das Integral die Differenz $f - g$ enthält, die nicht negativ ist. Wenn sich die Diagramme schneiden, löst sich das $f(x) = g(x)$, bricht man die Lücke an den Schnittpunkten mit der Additivität und in jedem Abschnitt wird die **Unterschied zwischen der Hauptfunktion und der Minderjährigen**. Für $g = 0$ wird der Bereich zwischen dem Diagramm $f$ und der Achse $x$ ermittelt.

::grafico{f="1-x^2;-x-1" area="1-x^2;-x-1;-1;2" punti="-1,0,pieno;2,-3,pieno" xmin=-2 xmax=3 ymin=-4 ymax=2 titolo="Die Fläche zwischen den Graphen von $y = 1 - x^2$ und $y = -x - 1$ (gestrichelt) auf $[-1, 2]$ liegt größtenteils unterhalb der $x$-Achse. Ihr Inhalt beträgt $\int_{-1}^{2} (2 + x - x^2) dx = \dfrac{9}{2}$"}

:::

:::attenzione
Wenn $f$ Vorzeichen ändert, sind das Integral und der Bereich **verschiedene Zahlen**. Wir haben $\displaystyle\int_0^{2\pi} \sin x\, dx = 0$, während die Fläche zwischen dem Graphen und der $x$-Achse auf $[0, 2\pi]$ gleich $\displaystyle\int_0^{\pi} \sin x\, dx - \int_{\pi}^{2\pi} \sin x\, dx = 4$ ist: die beiden Bögen haben *gleiche*Bereiche und*gegensätzliche* Beiträge zum Integral.

::grafico{f="sin(x)" area="sin(x);0;0;6.2832" etichette="1.45,0.4,+;4.55,-0.55,−" xmin=-0.5 xmax=7 ymin=-1.5 ymax=1.5 titolo="Auf $[0, 2\pi]$ begrenzen die beiden Bögen von $y = \sin x$ jeweils eine Fläche mit dem Inhalt $2$. Ihre Beiträge zum Integral betragen $+2$ und $-2$"}

:::

:::esempio
Fläche der Region zwischen der Parabel $y = x^2$ und der Linie $y = x$. Von $x^2 = x$ Zwischenschnitte erhalten $x = 0$ und $x = 1$; $[0, 1]$ Die Gerade ist **oben** die Parabel, also
$$
\mathcal{A} = \int_0^1 (x - x^2)\, dx = \left[ \frac{x^2}{2} - \frac{x^3}{3} \right]_0^1 = \frac{1}{2} - \frac{1}{3} = \frac{1}{6} .
$$

::grafico{f="x;x^2" area="x;x^2;0;1" punti="0,0,pieno;1,1,pieno" xmin=-0.5 xmax=1.6 ymin=-0.4 ymax=1.6 titolo="Die Fläche zwischen der Geraden $y = x$ und der gestrichelten Parabel $y = x^2$ für $0 \leq x \leq 1$ hat den Inhalt $\dfrac{1}{6}$"}

:::
