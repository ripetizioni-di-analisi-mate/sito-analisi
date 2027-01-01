---
titolo: "Uneigentliche Integrale"
sommario: "Wie erweitert man den Integralbegriff auf unbeschränkte Intervalle und unbeschränkte Funktionen? Welche Vergleichsintegrale sind nützlich und wie lässt sich mit Vergleichskriterien die Konvergenz nachweisen, ohne eine Stammfunktion zu bestimmen?"
---

## Integral über ein unbeschränktes Intervall

:::definizione{#integrale-su-intervallo-illimitato titolo="Integral über ein unbeschränktes Intervall"}
Sowohl $f : [a, +\infty) \to \mathbb{R}$ in $[a, t]$ für alle $t > a$. Das **improper integral** von $f$ über $[a, +\infty)$ ist
$$
\int_a^{+\infty} f(x)\,dx = \lim_{t \to +\infty} \int_a^{t} f(x)\,dx .
$$
Das Integral heißt

- **konvergent**, wenn der Grenzwert existiert und endlich ist;
- **divergent**, wenn der Grenzwert $+\infty$ oder $-\infty$ beträgt;
- **oszillatorische**, wenn der Grenzwert nicht existiert.

In $(-\infty, b]$ wird der Grenzwert als $t \to -\infty$ des Integrals über $[t, b]$ verwendet. Zu bestimmen, welcher der drei Fälle für ein Integral vorliegt, also sein **Konvergenzverhalten** Das ist das Problem des Kapitels.

::grafico{f="1/x^2" area="1/x^2;0;1;4" punti="4,0,pieno,t" xmin=-0.5 xmax=9 ymin=-0.15 ymax=1.25 titolo="Das Integral über $[1, t]$ entspricht dem farbig markierten Flächeninhalt unter dem Graphen von $y = \dfrac{1}{x^2}$ und beträgt $1 - \dfrac{1}{t}$. Das uneigentliche Integral ist der Grenzwert dieses Flächeninhalts für $t \to +\infty$, also $1$"}

:::

:::esempio{titolo="Konvergenz, bestimmte Divergenz und unbestimmte Divergenz"}
$$
\int_1^{t} \frac{dx}{x^2} = 1 - \frac{1}{t} \to 1, \qquad
\int_1^{t} \frac{dx}{x} = \ln t \to +\infty, \qquad
\int_0^{t} \cos x \,dx = \sin t .
$$
Das erste Integral **verspricht sich**und entspricht $1$; das zweite**verschieden**; das dritte ist **oszillatorische**, weil $\sin t$ als $t \to +\infty$ zwischen $-1$ und $1$ oszilliert, ohne einen Grenzwert zu haben.
:::

:::osservazione
Das Vorzeichen hängt von der *nur* durch das Verhalten nahe dem kritischen Punkt. Für $a < b$ Gesamt $[a, +\infty)$ und auf $[b, +\infty)$ unterscheiden sich für gewöhnliche Integral auf $[a, b]$, so dass sie es **gleiche Schriftart**. Aus diesem Grund erfordern die Tests in diesem Kapitel ihre Voraussetzungn nur **eventuell**, das heißt von einem bestimmten Punkt an.
:::

## Integral einer unbeschränkten Funktion

:::definizione{#integrale-di-funzione-illimitata titolo="Integral einer am Intervallrand unbeschränkten Funktion"}
Sowohl $f : (a, b] \to \mathbb{R}$ integriert auf $[t, b]$ für jede $t \in (a, b]$ und unbeschränkt in der Nähe $a$. Es stellt sich
$$
\int_a^{b} f(x)\,dx = \lim_{t \to a^{+}} \int_t^{b} f(x)\,dx ,
$$
mit der gleichen Terminologie: konvergierend, divergierend, unbestimmt. Ist $f$ unlimitiert nahe $b$, so wird der Grenzwert für $t \to b^{-}$ des Integrals auf $[a, t]$ verwendet. Ein Endpunkt, bei dem die Funktion nicht beschränkt ist, sowie ein unendlicher Endpunkt, wird als **singulärer Punkt** des Integrals bezeichnet.
:::

:::esempio
$$
\int_t^{1} \frac{dx}{x} = -\ln t \to +\infty \quad (t \to 0^{+}),
\qquad
\int_t^{1} \frac{dx}{\sqrt{x}} = 2 - 2\sqrt{t} \to 2 .
$$
Die $\dfrac{1}{x}$ nach $(0, 1]$ **auseinander**, während die $\dfrac{1}{\sqrt{x}}$ **konvergieren** und gilt $2$, auch wenn *beide* Die Integrationen neigen dazu, $+\infty$ für $x \to 0^{+}$.

::grafico{f="1/sqrt(x);1/x" area="1/sqrt(x);0;0.0001;1" segmenti="1,0,1,1" xmin=-0.3 xmax=3 ymin=-0.3 ymax=6 titolo="Auf $(0, 1]$ ist der farbig markierte Flächeninhalt unter dem Graphen von $y = \dfrac{1}{\sqrt{x}}$ endlich und beträgt $2$. Unter dem gestrichelten Graphen von $y = \dfrac{1}{x}$ ist die Fläche unendlich groß, da diese Funktion in der Nähe von $0$ schneller wächst"}

:::

## Mehrere kritische Stellen

:::definizione{#piu-punti-critici titolo="Integral mit mehreren kritischen Stellen"}
Sind die kritischen Punkte mehr als eins (beide Extreme oder inneren Punkte, bei denen die Funktion unbeschränkt ist), so werden Zwischenpunkte und die Integral-Stempel festgelegt **bricht** in einer Summe von Integral mit jeweils einem kritischen Punkt. Die Einheit konvergiert, wenn sie sich zusammenfügen *alle* die Teile und der Wert die Summe der Werte; *mindestens einem* Stück nicht konvergieren, die Integral **nicht konvergieren**. Für die Summanden des Integrals, Charakter und Wert sind nicht abhängig von der Wahl der Zwischenpunkte.
$$
\int_0^{+\infty} \frac{dx}{\sqrt{x}\,(1 + x)}
= \int_0^{1} \frac{dx}{\sqrt{x}\,(1 + x)} + \int_1^{+\infty} \frac{dx}{\sqrt{x}\,(1 + x)}
$$
Das erste Stück hat einen singulären Punkt $0$, wo der Integrand ungebunden ist; das zweite hat einen singulären Punkt $+\infty$.
:::

:::attenzione
Die **Grundformel der vollständigen Berechnung** gilt, wenn die Integrande auf fortgesetzt wird *alles* die geschlossene Pause. Für $\displaystyle\int_{-1}^{1} \frac{dx}{x^2}$ würde die direkte Berechnung mit der Stammfunktion $-\dfrac{1}{x}$ $-2$, einen negativen Wert für eine positive Funktion geben; der einzelne Punkt $x = 0$ ist innen, und jeder der beiden Integrale über $[-1, 0)$ und über $(0, 1]$ **diverges**.

::grafico{f="1/x^2" area="1/x^2;0;-1;-0.001|1/x^2;0;0.001;1" asintoti="x=0" xmin=-2 xmax=2 ymin=-0.5 ymax=8 titolo="Die Funktion $y = \dfrac{1}{x^2}$ ist auf $[-1, 0)$ und $(0, 1]$ positiv und in der Nähe von $0$ unbeschränkt. Beide farbig markierten Bereiche haben einen unendlichen Flächeninhalt"}

:::

## Vergleichsintegrale

Die Vergleichstests reduzieren jedes Integral auf einige **Referenz-Integral**, ein für alle Mal berechnet.

::::teorema{#integrali-campione titolo="Vergleichsintegrale von Potenzfunktionen"}
Für $\alpha \in \mathbb{R}$:
$$
\int_1^{+\infty} \frac{dx}{x^{\alpha}}
\ \text{konvergiert genau dann, wenn } \alpha > 1,
\qquad
\int_0^{1} \frac{dx}{x^{\alpha}}
\ \text{konvergiert genau dann, wenn } \alpha < 1 .
$$
Im Falle einer Konvergenz sind es $\dfrac{1}{\alpha - 1}$ und $\dfrac{1}{1 - \alpha}$. In der Unendlichkeit sind die Potenzen, die zusammenlaufen, jene, die zu $0$ *schneller*als $\dfrac{1}{x}$ neigen; in der Nähe von $0$ sind die Potenzen, die zusammenlaufen, jene, die zur Unendlichkeit neigen* langsamer* als $\dfrac{1}{x}$. Die beiden Bedingungen sind unvereinbar, daher $\displaystyle\int_0^{+\infty} \frac{dx}{x^{\alpha}}$ **vergleicht sich** nicht für einen Wert von $\alpha$. Diese Vollständigkeiten sind die Vergleichsbedingungen der Vergleichskriterien.

::grafico{f="1/sqrt(x);1/x;1/x^2" segmenti="1,0,1,1" punti="1,1,pieno" xmin=-0.3 xmax=5 ymin=-0.3 ymax=4 titolo="Vergleich von $y = \dfrac{1}{\sqrt{x}}$ (farbig), $y = \dfrac{1}{x}$ (gestrichelt) und $y = \dfrac{1}{x^2}$ (rot). Für $x > 1$ liegt der Graph von $\dfrac{1}{x^2}$ am tiefsten, für $0 < x < 1$ der von $\dfrac{1}{\sqrt{x}}$"}

:::dimostrazione
Für $\alpha \neq 1$ ist eine Stammfunktion $x^{-\alpha}$ $\dfrac{x^{1 - \alpha}}{1 - \alpha}$, also
$$
\int_1^{t} \frac{dx}{x^{\alpha}} = \frac{t^{1 - \alpha} - 1}{1 - \alpha} .
$$
Wenn $\alpha > 1$ der Exponent $1 - \alpha$ negativ ist, so ist $t^{1 - \alpha} \to 0$ und der Integral **konverges** zum Wert $\dfrac{1}{\alpha - 1}$. Wenn $\alpha < 1$ der Exponent positiv ist, so $t^{1 - \alpha} \to +\infty$ und das Integral **diverges**. Für $\alpha = 1$ gilt $\displaystyle\int_1^{t} \frac{dx}{x} = \ln t \to +\infty$. In der Nähe von $0$, für $\alpha \neq 1$,
$$
\int_t^{1} \frac{dx}{x^{\alpha}} = \frac{1 - t^{1 - \alpha}}{1 - \alpha} ;
$$
für $t \to 0^{+}$ liegt die Potenz $t^{1 - \alpha}$ bei $0$, wenn $\alpha < 1$, bei einer Konvergenz von $\dfrac{1}{1 - \alpha}$, und bei $+\infty$, wenn $\alpha > 1$, mit einer Abweichung. Für $\alpha = 1$ gilt $\displaystyle\int_t^{1} \frac{dx}{x} = -\ln t \to +\infty$.
:::
::::

:::esempio{titolo="Ein endlicher und ein unendlicher Flächeninhalt"}
Die Fläche unter $y = \dfrac{1}{x^{2}}$ über $[1, +\infty)$ ist **finite**und entspricht $1$, während die Fläche unter $y = \dfrac{1}{x}$**unendlich** ist, obwohl beide Funktionen auf $0$ neigen. Das Verhalten des Integralen misst die *Rate*, bei der der Integrand auf $0$ neigt.

::grafico{f="1/x" area="1/x;0;1;10" punti="1,1,pieno" xmin=-0.5 xmax=10 ymin=-0.15 ymax=1.25 titolo="Beim Integral von $y = \dfrac{1}{x}$ über $[1, +\infty)$ liegt Divergenz vor"}

::grafico{f="1/x^2" area="1/x^2;0;1;10" punti="1,1,pieno" xmin=-0.5 xmax=10 ymin=-0.15 ymax=1.25 titolo="Das Integral von $y = \dfrac{1}{x^2}$ über $[1, +\infty)$ konvergiert und hat den Wert $1$"}

:::

::::teorema{#campione-logaritmico titolo="Vergleichsintegral mit Logarithmus"}
Für $\beta \in \mathbb{R}$:
$$
\int_2^{+\infty} \frac{dx}{x\,(\ln x)^{\beta}} \ \text{konvergiert genau dann, wenn } \beta > 1 .
$$
Für $\beta > 0$ neigt der Integrand zu $0$ schneller als $\dfrac{1}{x}$ und langsamer als bei $\dfrac{1}{x^{\alpha}}$ mit $\alpha > 1$, daher lässt der Vergleich mit den Potenzen das Verhalten *unbestimmt*; dieser Benchmark deckt die **Zwischenfälle** ab.

:::dimostrazione
Durch Substitution $u = \ln x$, $du = \dfrac{dx}{x}$,
$$
\int_2^{t} \frac{dx}{x\,(\ln x)^{\beta}} = \int_{\ln 2}^{\ln t} \frac{du}{u^{\beta}} ,
$$
und $\ln t \to +\infty$ mal $t \to +\infty$, so dass das Integral hat den gleichen Charakter wie $\displaystyle\int_{\ln 2}^{+\infty} \frac{du}{u^{\beta}}$. Die Verschiebung des Infimums von $1$ zu $\ln 2$ nicht ändert das Konvergenzverhalten, also folgt aus dem Champion der Potenzen die **Konvergenz** *genau dann, wenn* $\beta > 1$.
:::
::::

## Vergleichskriterium

::::teorema{#criterio-del-confronto titolo="Vergleichskriterium"}
$f, g : [a, +\infty) \to \mathbb{R}$ kann man auf $[a, t]$ für jeden $t > a$ integrieren, mit $0 \leq f(x) \leq g(x)$ für jeden $x \geq a$.

- Wenn $\displaystyle\int_a^{+\infty} g(x)\,dx$ sich zusammentun, dann $\displaystyle\int_a^{+\infty} f(x)\,dx$.
- Wenn $\displaystyle\int_a^{+\infty} f(x)\,dx$ auseinander geht, dann $\displaystyle\int_a^{+\infty} g(x)\,dx$ auseinander.

Die Erklärung gilt auch für einen kritischen Punkt am Ende, mit den Ungleichungen, die in der Nähe des kritischen Punkts gefordert werden. Das Kriterium bestimmt das Konvergenzverhalten des Vergleichs der Integranden mit einer Probe. *ohne* Suchen Sie nach einer Stammfunktion.

:::dimostrazione
Die Funktion $F(t) = \displaystyle\int_a^{t} f(x)\,dx$ nimmt zu, da $t_1 < t_2$ die Differenz $F(t_2) - F(t_1) = \displaystyle\int_{t_1}^{t_2} f(x)\,dx$ nicht negativ ist, da $f \geq 0$. Angenommen, das Integral von $g$ wird mit $S$ umgerechnet. Auch $G(t) = \displaystyle\int_a^{t} g(x)\,dx$ ist immer größer, weil $g \geq f \geq 0$; da $G$ wächst und $S$, ist $G(t) \leq S$ pro $t$. Von der Monotonie des Integrals zur Integraanda folgt dann
$$
F(t) \leq G(t) \leq S \qquad \text{für alle } t > a ,
$$
$F$ ist daher **vergrößert und darüber beschränkt**. Platz $\Lambda = \sup F \in \mathbb{R}$, für jeden $\varepsilon > 0$ existiert $t_0$ mit $F(t_0) > \Lambda - \varepsilon$, und für jeden $t > t_0$ gibt die Monotonie
$$
\Lambda - \varepsilon < F(t_0) \leq F(t) \leq \Lambda ,
$$
daher $F(t) \to \Lambda$ für $t \to +\infty$ und die $f$ **konvergieren**. Der zweite Teil ist das **Kontrapositiv** des ersten, da, wenn das Integral von $g$ konvergiert, dann durch das, was gerade bewiesen wurde, das Integral von $f$ auch konvergieren würde.
:::
::::

:::osservazione
Für eine nicht negative Funktion ist die Funktion voll, also ihr Grenzwert **existiert immer**, endlich oder gleich $+\infty$, mit dem Argument der Monotonie der vorherigen Beweis. Das Integral einer nichtnegativen Funktion konvergiert also oder divergiert zu $+\infty$; Unbestimmtes kann erscheinen *nur* mit Integranden, die Vorzeichen ändern, wie $\cos x$.
:::

:::esempio
$$
\int_1^{+\infty} \frac{2 + \sin x}{x^3}\,dx
$$
Für jeden $x$ ist es $1 \leq 2 + \sin x \leq 3$, also $0 \leq \dfrac{2 + \sin x}{x^{3}} \leq \dfrac{3}{x^{3}}$ wert. Das Integral von $\dfrac{3}{x^{3}}$ über $[1, +\infty)$ konvergiert, weil es der Benchmark mit $\alpha = 3$ ist, multipliziert mit der Konstante $3$, daher das gegebene Integral **konvergiert** mit dem **Vergleichstest**.
:::

## Asymptotischer Vergleich

::::teorema{#confronto-asintotico titolo="Asymptotisches Vergleichskriterium"}
Sian $f$ und $g$ positive Nähe zum kritischen Punkt $c$ (ein extremer unendlicher oder ein Punkt am Ende) und in die geschlossenen und beschränkten Bereiche integriert werden können, die nicht berühren $c$. Wenn $f(x) \sim g(x)$ für $x \to c$, dann die Vollständig $f$ und $g$ in der Nähe von $c$ haben **gleiche Schriftart**. In der Praxis ist $g$ ein Benchmark, der durch die asymptotischen Äquivalenzen der Standardgrenzen oder durch Taylor-Erweiterungen gefunden wird.

:::dimostrazione
Seit $\dfrac{f(x)}{g(x)} \to 1$, die Definition der Grenzwert mit $\varepsilon = \dfrac{1}{2}$ gibt eine Nachbarschaft von $c$, in denen $\dfrac{1}{2} < \dfrac{f(x)}{g(x)} < \dfrac{3}{2}$, das heißt,
$$
\frac{1}{2}\,g(x) < f(x) < \frac{3}{2}\,g(x) .
$$
Wenn das Integral von $g$ konvergiert, so konvergiert auch das Integral von $\dfrac{3}{2}\,g$, daher konvergiert das Integral von $f$ durch den **Vergleichstest**. Wenn das Integral von $g$ auseinander geht, dann ist es auch das von $\dfrac{1}{2}\,g$ und, da $f > \dfrac{1}{2}\,g$, immer für Vergleich das von $f$ unterscheidet. Um positive Vorzeichen zu integrieren, sind möglich *nur* Konvergenz und Divergenz aufgrund der Monotonie der Integralfunktion. In beiden Fällen sind daher die Integrale von $f$ und $g$ Sie haben den gleichen Charakter.
:::
::::

:::richiamo{titolo="Vergleichskriterium"}
Wenn $0 \leq f(x) \leq g(x)$ nahe dem kritischen Punkt, von der Konvergenz des Integralen von $g$ der Konvergenz des Integralen von $f$ folgt und von der Abweichung des Integralen von $f$ folgt, folgt die Abweichung des Integralen von $g$.
:::

:::osservazione
Wenn $f$ und $g$ positiv und $\dfrac{f(x)}{g(x)} \to L$ für $x \to c$, der Vergleich passt zu den drei Fällen.

- $L \in (0, +\infty)$. Dann gilt $f \sim L\,g$ und beide Integrale haben dasselbe Konvergenzverhalten, da der konstante Faktor $L$ daran *nichts* ändert.
- $L = 0$. Definitiv $f(x) < g(x)$, also wenn das Integral von $g$ konvergiert, das von $f$ konvergiert.
- $L = +\infty$. Definitiv $f(x) > g(x)$, also wenn das Integral von $g$ unterscheidet, das von $f$ unterscheidet sich.
:::

:::esempio
$$
\int_0^{1} \frac{dx}{\sin x}
$$
Als $x \to 0^{+}$ hat man $\sin x \sim x$ (Standardgrenze), also $\dfrac{1}{\sin x} \sim \dfrac{1}{x}$. Der Benchmark mit $\alpha = 1$ auf $(0, 1]$ diverges, also der integrale **diverges** durch **limit vergleich**.

::grafico{f="1/sin(x);1/x" xmin=-0.2 xmax=2 ymin=-0.5 ymax=6 titolo="In der Nähe von $0$ stimmen die Graphen von $y = \dfrac{1}{\sin x}$ und $y = \dfrac{1}{x}$ (gestrichelt) fast überein, denn es gilt $\sin x \sim x$"}

:::

## Abkling- und Wachstumsordnung des Integranden

:::definizione{#ordine-di-infinitesimo titolo="Abkling- und Wachstumsordnung"}
Eine positive Funktion $f$ ist **Unendliche Ordnungszahl**$p > 0$ für $x \to +\infty$ wenn $f(x) \sim \dfrac{c}{x^{p}}$ mit $c > 0$;**Unendliche Ordnung** $p > 0$ für $x \to x_0$ wenn $f(x) \sim \dfrac{c}{|x - x_0|^{p}}$. Vom asymptotischen Vergleich mit den Proben folgt das vollständige Bild.

- Für $x \to +\infty$ Integral **konvergieren** wenn $p > 1$ und **auseinander** wenn $p \leq 1$.
- Im kritischen Punkt am Ende das Integral **konvergieren** wenn $p < 1$ und **auseinander** wenn $p \geq 1$.

Die Reihenfolge wird bestimmt, indem die Faktoren des Integrand durch einfachere asymptotisch gleichwertige Funktionen ersetzt werden, die aus den Standardgrenzen und von Taylor-Erweiterungen gewonnen werden; für diese Werkzeuge siehe das Kapitel über Grenzwerte und das Kapitel über Differentialrechnung.
:::

:::esempio{titolo="Die Ordnung mithilfe einer Taylorentwicklung bestimmen"}
$$
\int_0^{1} \frac{x - \sin x}{x^{\frac{7}{2}}}\,dx
$$
Die Erweiterung $\sin x = x - \dfrac{x^{3}}{6} + o(x^{3})$ gibt $x - \sin x \sim \dfrac{x^{3}}{6}$ als $x \to 0^{+}$, daher ist der integrand asymptotisch zu $\dfrac{x^{3}}{6\,x^{\frac{7}{2}}} = \dfrac{1}{6\sqrt{x}}$. Die **blow-up-Reihe**an der singulären Stelle $0$ ist $\dfrac{1}{2} < 1$, daher ist die integrale**converges**.
:::

:::esempio{titolo="Die Ordnung mithilfe eines bekannten Grenzwerts bestimmen"}
$$
\int_1^{+\infty} \ln\!\left(1 + \frac{1}{x^{2}}\right) dx
$$
Als $x \to +\infty$ hat man $\dfrac{1}{x^{2}} \to 0$, und $\ln(1 + t) \sim t$ als $t \to 0$, daher ist der Integral asymptotisch zu $\dfrac{1}{x^{2}}$. Die**Unendlichkeitsauftrag** ist $2 > 1$, also die Integral **konvergieren**.
:::

## Absolute Konvergenz

:::teorema{#convergenza-assoluta titolo="Aus absoluter Konvergenz folgt Konvergenz"}
Das Integral von $f$ **konvergt absolut**, wenn das Integral von $|f|$ konvergiert. Wenn $\displaystyle\int_a^{+\infty} |f(x)|\,dx$ sich zusammentun, dann $\displaystyle\int_a^{+\infty} f(x)\,dx$ konvergieren und die Ungleichung wert
$$
\left| \int_a^{+\infty} f(x)\,dx \right| \leq \int_a^{+\infty} |f(x)|\,dx .
$$
Der Beweis wendet das Vergleichskriterium auf die nicht-negative Funktion $f + |f| \leq 2\,|f|$ an und schreibt $f = (f + |f|) - |f|$; dasselbe gilt für die kritischen Punkte am Ende. Die Vergleichstests erfordern *nonnegative* integrands, daher geht man bei Integrands mit unterschiedlichem Vorzeichen auf den Betrag über und wendet diesen Satz an.
:::

:::esempio
$$
\int_1^{+\infty} \frac{\cos x}{x^{2}}\,dx
$$
Man hat $\left| \dfrac{\cos x}{x^{2}} \right| \leq \dfrac{1}{x^{2}}$ und der Benchmark mit $\alpha = 2$ konvergiert, daher das integrale **konvergiert absolut** und somit **konvergiert**.
:::

:::attenzione
Die umgekehrte Implikation *nicht* gilt: $\displaystyle\int_1^{+\infty} \frac{\sin x}{x}\,dx$ konvergiert, aber $\displaystyle\int_1^{+\infty} \frac{|\sin x|}{x}\,dx$ unterschiedlich, so Konvergenz **nicht bedeutet** absolute Konvergenz.

::grafico{f="sin(x)/x;abs(sin(x))/x" area="sin(x)/x;0;1;20" xmin=-0.5 xmax=20.5 ymin=-0.4 ymax=1.1 titolo="Die durch $y = \dfrac{\sin x}{x}$ begrenzten farbigen Flächen oberhalb und unterhalb der Achse gleichen sich teilweise aus, sodass das Integral konvergiert. Beim gestrichelten Graphen von $y = \dfrac{|\sin x|}{x}$ sind die negativen Bögen nach oben gespiegelt und der Flächeninhalt ist unendlich"}

:::

## Wichtige Integrale

:::teorema{#integrali-notevoli titolo="Drei wichtige Integrale"}
$$
\int_0^{+\infty} e^{-x}\,dx = 1, \qquad
\int_{-\infty}^{+\infty} e^{-x^{2}}\,dx = \sqrt{\pi}, \qquad
\int_0^{+\infty} \frac{\sin x}{x}\,dx = \frac{\pi}{2} .
$$
Der erste wird mit der Definition berechnet, da $\displaystyle\int_0^{t} e^{-x}\,dx = 1 - e^{-t} \to 1$. Das zweite ist das**ganz Gaußian**, die sich auf die Wahrscheinlichkeitsberechnung stützt; sie konvergiert durch Vergleich, da $x \geq 1$ gilt $x^{2} \geq x$ und damit für das Wachstum der Exponential, $e^{-x^{2}} \leq e^{-x}$; die kritischen Punkte sind zwei, die Integranden sind gleich und auf $[0, 1]$ Die gesamte ist normal, also reicht die Konvergenz auf $[1, +\infty)$. Der Wert $\sqrt{\pi}$ wird mit Doppel-Integral berechnet und auf den Analysekurs 2 verwiesen. Der dritte konvergiert, wie durch die Integration durch Teile bewiesen wird, aber **konvergiert nicht absolut**; der Wert $\dfrac{\pi}{2}$ erfordert fortgeschrittenere Werkzeuge und wird angenommen. Bei $0$ erstreckt sich der integrand $\dfrac{\sin x}{x}$ stetig, weil er auf $1$ neigt, daher ist $0$ *nicht* ein singulärer Punkt.

::grafico{f="exp(-x^2);exp(-x)" area="exp(-x^2);0;-3.2;3.2" xmin=-3.3 xmax=3.3 ymin=-0.2 ymax=1.3 titolo="Die farbig markierte Fläche unter der Gaußfunktion $y = e^{-x^2}$ hat den Inhalt $\sqrt{\pi}$. Für $x \geq 1$ liegt der Graph unter dem gestrichelten Graphen von $y = e^{-x}$"}

:::
