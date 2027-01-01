---
titolo: "Zahlenreihen"
sommario: "Was bedeutet es, unendlich viele Glieder zu addieren? Mit welchen Kriterien bestimmt man das Konvergenzverhalten einer Reihe und wie untersucht man eine Potenzreihe?"
---

## Wiederholung zu Folgen

Zwei Ergebnisse auf Sequenzen, die im gesamten Kapitel verwendet werden.

:::definizione{#successione titolo="Grenzwert einer Folge"}
Eine **Nachfolge** ist eine Funktion $a : \mathbb{N} \to \mathbb{R}$; der Wert in $n$ wird $a_n$ geschrieben. Schreiben $\displaystyle\lim_{n \to +\infty} a_n = L$, mit $L \in \mathbb{R}$, wenn für jede $\varepsilon > 0$ es gibt $N$ so dass $|a_n - L| < \varepsilon$ für alle $n > N$; Schreiben $\displaystyle\lim_{n \to +\infty} a_n = +\infty$ wenn für jede $M > 0$ es gibt $N$ so dass $a_n > M$ für alle $n > N$, und in ähnlicher Weise für $-\infty$. Eine Folge mit Endlimit heißt **konvergierend**, eine mit unendlicher Grenzwert **Divergierend**, eine ohne Grenzwert **Unbestimmt**. Die Theoreme des Kapitels über Grenzwerte halten Grenzwerte der Sequenzen: Eindeutigkeit, Erhaltung des Vorzeichens, Vergleich, Algebra der Grenzwerte, Standardgrenzen und die Hierarchie der Wachstumsraten.

- $a_n = \dfrac{1}{n}$ konvergiert auf $0$.
- $a_n = n^2$ unterscheidet sich bei $+\infty$.
- $a_n = (-1)^n$ ist unbestimmt, da die Werte zwischen $-1$ und $1$ liegen.
:::

:::teorema{#successioni-monotone titolo="Beschränkte monotone Folgen"}
Eine zunehmende Sequenz, die oberhalb von **konverges** beschränkt wird, und ihr Grenzwert ist das **supremum** seiner Werte; eine zunehmende Sequenz, die über den Unterschieden zu $+\infty$ ungebunden ist. Die symmetrischen Aussagen halten für abnehmende Sequenzen. Daher hat eine monotone Sequenz **immer einen Grenzwert**, endlich oder unendlich. Der Nachweis verwendet die Eigenschaften des Supremums und wird nicht verwendet. Das Theorem hält den gesamten Abschnitt über die Reihen mit nicht-negativen Bedingungen, weil ihre Partialsummen steigen.
:::

## Reihen, Partialsummen und Konvergenzverhalten

:::definizione{#serie titolo="Reihe, Konvergenz und Summe"}
Bei einer Sequenz $(a_n)$ ist die **Reihe**mit dem allgemeinen Term $a_n$ die Sequenz von**partialen Summen**
$$
s_N = \sum_{n=1}^{N} a_n = a_1 + a_2 + \cdots + a_N .
$$
Die Reihe $\displaystyle\sum_{n=1}^{\infty} a_n$ wird nach Maßgabe des Grenzwerts für Partialsummen

- **konvergieren**, mit Summe $s \in \mathbb{R}$, wenn $s_N \to s$; in diesem Fall schreiben Sie $\displaystyle\sum_{n=1}^{\infty} a_n = s$;
- **vergibt** bis $+\infty$ oder bis $-\infty$, wenn $s_N \to +\infty$ oder $s_N \to -\infty$;
- ist **oszillatorisch**, wenn $s_N$ keinen Grenzwert hat.

Eine Reihe von Studien bedeutet, festzustellen, in welchem der drei Fälle sie sich befindet. Zum Beispiel $\displaystyle\sum_{n=1}^{\infty} (-1)^n$ hat Teilsummen $-1, 0, -1, 0, \dots$, die keinen Grenzwert haben, daher ist die Reihe oszillatorisch.
:::

:::osservazione
Das Konvergenzverhalten einer Reihe **hängt nicht von den ersten Bedingungen ab**: Wenn eine Endzahl von Termen geändert wird, ändern sich die Partialsummen von einem bestimmten Index an von einer konstanten, dann Konvergenz, Divergenz und Unbestimmtheit, während die *Summe* Im Allgemeinen ändert sich das. Aus diesem Grund sind die Voraussetzungn der Tests erforderlich **eventual**, d.h. ab einem gewissen Index, und der Anfangsindex der Reihe wird dort gewählt, wo das allgemeine Glied definiert wird.
:::

## Vergleichsreihen

Drei Reihen, von denen man weiß, dass sie sich in den ersten beiden Fällen als charaktervoll erweisen, und in den ersten beiden Fällen als Summe.

::::teorema{#serie-geometrica titolo="Geometrische Reihe"}
Für $q \in \mathbb{R}$, die Reihe $\displaystyle\sum_{n=0}^{\infty} q^n$

- **konvergiert** wenn $|q| < 1$, mit Summe $\dfrac{1}{1 - q}$;
- **vergibt** bis $+\infty$, wenn $q \geq 1$;
- ist **oszillatorisch** wenn $q \leq -1$.

Für $|q| < 1$ und Index gleich welcher Art $\displaystyle\sum_{n=n_0}^{\infty} q^n = \dfrac{q^{n_0}}{1 - q}$: die Summe ist der *erstes Glied* geteilt $1 - q$. Es ist eine der wenigen Reihen, deren Summe bekannt ist, und dient als Vergleich in den Kriterien des Verhältnisses und der Wurzel.

:::dimostrazione
Für $q \neq 1$, von Identität $(1 - q)(1 + q + \cdots + q^N) = 1 - q^{N+1}$ folgt
$$
s_N = \sum_{n=0}^{N} q^n = \frac{1 - q^{N+1}}{1 - q} .
$$
Wenn $|q| < 1$, dann $q^{N+1} \to 0$, dann $s_N \to \dfrac{1}{1 - q}$. Wenn $q > 1$, dann $q^{N+1} \to +\infty$, dann $s_N = \dfrac{q^{N+1} - 1}{q - 1} \to +\infty$. Wenn $q = 1$, dann $s_N = N + 1 \to +\infty$. Wenn $q \leq -1$, die Sequenz $q^{N+1}$ Vorzeichen bei jedem Schritt ohne Tendenz zu $0$, also hat es keinen Grenzwert, und damit $s_N$ hat auch keinen Grenzwert: die Reihe ist **oszillatory**.
:::
::::

:::esempio{titolo="Summe einer geometrischen Reihe"}
$$
\sum_{n=1}^{\infty} \frac{1}{2^n} = \frac{\dfrac{1}{2}}{1 - \dfrac{1}{2}} = 1
$$
Das Verhältnis ist $q = \dfrac{1}{2}$, mit $|q| < 1$ und der erste Term ist $\dfrac{1}{2}$, daher ist die **sum** der erste Term geteilt durch $1 - q$.

::cursore{tipo="somme-parziali" titolo="Die Partialsummen $s_1, \dots, s_N$ der Reihe $\sum \dfrac{1}{2^n}$ wachsen und nähern sich der Summe $1$ (gestrichelte Gerade)"}

:::

:::definizione{#serie-telescopica titolo="Teleskopreihe"}
Eine Reihe ist **Teleskop** wenn das allgemeine Glied geschrieben wird $a_n = b_n - b_{n+1}$ für eine Folge $(b_n)$. In diesem Fall werden die Zwischenab stimmungen gestrichen und
$$
s_N = \sum_{n=1}^{N} (b_n - b_{n+1}) = b_1 - b_{N+1} ,
$$
Die Reihe ist also *wenn und nur wenn* $(b_n)$ konvergiert, und die Summe ist $b_1 - \displaystyle\lim_{n \to +\infty} b_n$. Dies ist der zweite Fall, in dem die Summe genau berechnet wird; der Ausdruck $a_n = b_n - b_{n+1}$ wird im Allgemeinen mit **partialer Fraktionszersetzung** ermittelt.
:::

:::esempio{titolo="Mengoli-Reihe"}
$$
\sum_{n=1}^{\infty} \frac{1}{n(n+1)} = 1
$$
Seit $\dfrac{1}{n(n+1)} = \dfrac{1}{n} - \dfrac{1}{n+1}$ ist die Reihe **telescoping** mit $b_n = \dfrac{1}{n}$, also $s_N = 1 - \dfrac{1}{N+1} \to 1$.
:::

::::teorema{#serie-armonica titolo="Harmonische Reihe"}
Die harmonische Reihe
$$
\sum_{n=1}^{\infty} \frac{1}{n}
$$
**auseinander** zu $+\infty$, *auch wenn* Das allgemeine Glied neigt dazu, $0$. Es ist der Term des Vergleichs für viele unterschiedliche Reihen und das Gegenbeispiel, das zeigt, dass ein allgemeiner Term unendlich nicht ausreicht, um Konvergenz zu erreichen.

:::dimostrazione
Die Terme in Blocks werden zusammengefasst: für jeden $k \geq 1$ enthält der Block der Indexwörter $2^{k-1} + 1$ bis $2^k$ $2^{k-1}$ Terme, jeder größer oder gleich $\dfrac{1}{2^k}$, und
$$
\frac{1}{2^{k-1} + 1} + \cdots + \frac{1}{2^k} \geq 2^{k-1} \cdot \frac{1}{2^k} = \frac{1}{2} .
$$
Die ersten $K$ Blöcke werden $s_{2^K} \geq 1 + \dfrac{K}{2}$ zusammengefügt, so dass die Teilfolge $s_{2^K}$ bei $+\infty$ liegt. Die Partialsummen sind **gestiegen**, weil die Terme positiv sind, also auch $s_N \to +\infty$.
:::
::::

:::teorema{#serie-armonica-generalizzata titolo="Verallgemeinerte harmonische Reihe"}
Für $\alpha \in \mathbb{R}$, die Reihe $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^{\alpha}}$

- **Konverges** wenn $\alpha > 1$;
- **divergiert** zu $+\infty$ wenn $\alpha \leq 1$.

Es ist die Referenzskala des asymptotischen Vergleichs: Das Konvergenzverhalten vieler Reihen wird durch den Vergleich des allgemeinen Glieds mit $\dfrac{1}{n^{\alpha}}$ bestimmt. Der Nachweis ergibt sich aus dem **Integraltest** mit $f(x) = \dfrac{1}{x^{\alpha}}$ und wird auf das Kapitel über unsachgemäße Integrale verschoben.
:::

## Die notwendige Konvergenzbedingung

::::teorema{#condizione-necessaria titolo="Notwendige Bedingung für Konvergenz"}
Wenn $\displaystyle\sum_{n=1}^{\infty} a_n$ zusammenpasst, dann $a_n \to 0$. In gleicher Form: wenn das allgemeine Glied *nicht* Vorhang zu $0$, die Reihe **nicht konvergieren**. Es ist die erste Kontrolle, die über jede Reihe durchgeführt werden muss, weil sie Konvergenz sofort ausschließt, wenn das allgemeine Glied nicht unendlich ist.
$$
\sum_{n=1}^{\infty} \frac{n}{n+1} \quad\text{konvergiert nicht, denn } \frac{n}{n+1} \to 1 \neq 0 ;
$$
Die Terme sind positiv, daher steigen die Teilsummen und die Reihe **diverges** bis $+\infty$.

:::dimostrazione
Sowohl $s$ die Summe der Reihe. Da $a_N = s_N - s_{N-1}$ und die beiden Folgen $s_N$ und $s_{N-1}$ beide $s$, für die**Grenzwertregeln** $a_N \to s - s = 0$.
:::
::::

:::attenzione
Die Bedingung ist *notwendig*und*nicht ausreichend*: $a_n \to 0$ **bedeutet keine Konvergenz**. Die harmonische Reihe $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n}$ hat einen allgemeinen Term unendlich und unterscheidet sich bei $+\infty$.
:::

## Reihen mit nichtnegativen Gliedern

:::teorema{#termini-non-negativi titolo="Konvergenzverhalten von Reihen mit nichtnegativen Gliedern"}
Wenn $a_n \geq 0$ schließlich, die Reihe **entweder konvergiert oder divergiert**zu $+\infty$: der oszillatorische Fall nicht* * auftreten. Die Partialsummen sind endgültig gestiegen, sodass für das Theorem über monotone Folgen Grenzwerte gesetzt, endlich oder $+\infty$; die Reihe konvergiert *genau dann, wenn* Die Partialsummen sind **beschränkt**. Auf dieser Tatsache basieren alle Kriterien dieses Abschnitts.
:::

::::teorema{#criterio-del-confronto titolo="Vergleichskriterium"}
Wenn $0 \leq a_n \leq b_n$ endgültig, dann

- Wenn $\displaystyle\sum_{n=1}^{\infty} b_n$ konvergiert, auch $\displaystyle\sum_{n=1}^{\infty} a_n$ konvergiert;
- Wenn $\displaystyle\sum_{n=1}^{\infty} a_n$ auseinander geht, dann auch $\displaystyle\sum_{n=1}^{\infty} b_n$.

Es wird verwendet, indem man die angegebene Reihe mit einer **geometrischen Reihe** oder mit einer **generalisierten harmonischen Reihe** vergleicht, deren Verhalten bekannt ist.

:::dimostrazione
Sowohl $0 \leq a_n \leq b_n$ für jeden $n$; der Fall, dass Ungleichung nur endgültig ist, folgt, weil das Konvergenzverhalten nicht von den ersten Bedingungen abhängt. Diese $s_N$ und $t_N$ die Partialsummen der beiden Reihen, die Addition der langfristigen Ungleichungen erhalten Sie $s_N \leq t_N$ für alle $N$, und beide Folgen sind gewachsen. Wenn $\sum b_n$ zusammenläuft, dann wird $t_N$ beschränkt, also $s_N$ wird auch beschränkt, und da es sich vermehrt **verringert**. Wenn $\sum a_n$ auseinander geht, dann $s_N \to +\infty$, dann für den Vergleich der Grenzwerte $t_N \to +\infty$.
:::
::::

:::esempio
$\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^2 + n + 1}$ **konvergiert**, weil $\dfrac{1}{n^2 + n + 1} \leq \dfrac{1}{n^2}$ für alle $n \geq 1$ und $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^2}$ konvergiert (allgemeine Harmonische Reihe mit $\alpha = 2$).
:::

::::teorema{#confronto-asintotico titolo="Asymptotisches Vergleichskriterium"}
Sian $a_n \geq 0$ und $b_n > 0$ endgültig mit
$$
\lim_{n \to +\infty} \frac{a_n}{b_n} = \ell .
$$

- Wenn $\ell \in (0, +\infty)$, die beiden Reihen haben die **gleiche Schriftart**; insbesondere wenn dies geschieht, $a_n \sim b_n$.
- Wenn $\ell = 0$ und $\sum b_n$ konvergiert dann $\sum a_n$ Ja, das stimmt.
- Wenn $\ell = +\infty$ und $\sum b_n$ Divergiere, dann $\sum a_n$ divergiert.

Das Kriterium führt zu wichtigen Grenzwerte innerhalb der Reihen: das allgemeine Glied ersetzt sich durch ein **asymptotischer Term** einfacher, in der Regel in der Form $\dfrac{1}{n^{\alpha}}$.

:::dimostrazione
Sowohl $\ell \in (0, +\infty)$. Für die Definition der Grenzwerte mit $\varepsilon = \dfrac{\ell}{2}$ ist sie definitiv $\dfrac{\ell}{2} < \dfrac{a_n}{b_n} < \dfrac{3\ell}{2}$, d.h
$$
\frac{\ell}{2}\, b_n < a_n < \frac{3\ell}{2}\, b_n .
$$
Wenn $\sum b_n$ konvergiert, konvergiert auch $\sum \dfrac{3\ell}{2} b_n$, dann für die **Vergleichskriterium** konvergieren $\sum a_n$; wenn $\sum b_n$ divergiert, divergiert auch $\sum \dfrac{\ell}{2} b_n$, also für das Vergleichskriterium unterschiedlich $\sum a_n$. Wenn $\ell = 0$ endgültig $a_n < b_n$ (Grenzwert mit $\varepsilon = 1$) und der Vergleich gilt; wenn $\ell = +\infty$ endgültig $a_n > b_n$ und der Vergleich erneut anwendbar ist.
:::
::::

:::richiamo{titolo="Vergleichskriterium"}
Wenn $0 \leq a_n \leq b_n$ endgültig: $\sum b_n$ Konvergenz bedeutet $\sum a_n$; $\sum a_n$ Divergenz bedeutet $\sum b_n$.
:::

:::esempio{titolo="Wichtige Grenzwerte beim asymptotischen Vergleich"}
$\displaystyle\sum_{n=1}^{\infty} \sin \frac{1}{n}$ **verschiedene**. Da $\dfrac{1}{n} \to 0$, für den **signifikante Grenzwert des Sinus** $\sin \dfrac{1}{n} \sim \dfrac{1}{n}$, und die harmonische Reihe unterscheidet sich. $\displaystyle\sum_{n=1}^{\infty} \left( 1 - \cos \frac{1}{n} \right)$ **konvergieren**, weil $1 - \cos \dfrac{1}{n} \sim \dfrac{1}{2n^2}$ und $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^2}$ Ja, das stimmt.
:::

:::teorema{#criterio-del-rapporto titolo="Quotientenkriterium"}
Sowohl $a_n > 0$ endgültig und existiert $\displaystyle\lim_{n \to +\infty} \frac{a_{n+1}}{a_n} = \ell$, endlich oder $+\infty$.

- Wenn $\ell < 1$, die Reihe **konvergiert**.
- Wenn $\ell > 1$ (einschließlich $\ell = +\infty$), die Reihe **diverges** bis $+\infty$.
- Wenn $\ell = 1$, der Test *no* Informationen gibt: für $\sum \dfrac{1}{n}$ und für $\sum \dfrac{1}{n^2}$ entspricht der Grenzwert $1$, der erste divergiert und der zweite konvergiert.

Es ist der Test geeignet, um mit **faktorials** und $n$-th Potenzen, weil diese Faktoren im Verhältnis zu vereinfachen. Zum Beispiel $\displaystyle\sum_{n=1}^{\infty} \frac{2^n}{n!}$ konvergiert, weil $\dfrac{a_{n+1}}{a_n} = \dfrac{2}{n+1} \to 0 < 1$. Der Beweis vergleicht die Reihe mit einer Vernunftgeometrie zwischen $\ell$ und $1$ und lässt sich auslassen.
:::

:::teorema{#criterio-della-radice titolo="Wurzelkriterium"}
Sowohl $a_n \geq 0$ endgültig und existiert $\displaystyle\lim_{n \to +\infty} \sqrt[n]{a_n} = \ell$, endlich oder $+\infty$.

- Wenn $\ell < 1$, die Reihe **konvergiert**.
- Wenn $\ell > 1$ (einschließlich $\ell = +\infty$), die Reihe **diverges** bis $+\infty$.
- Wenn $\ell = 1$, der Test *no* Informationen gibt, mit den gleichen Beispielen wie für das Verhältnis-Test: für $\sum \dfrac{1}{n}$ und $\sum \dfrac{1}{n^2}$ hat man $\sqrt[n]{a_n} \to 1$.

Es ist der Test geeignet für den Fall, dass das allgemeine Glied ist eine $n$-th **power**. Zum Beispiel $\displaystyle\sum_{n=1}^{\infty} \left( \frac{n}{3n+1} \right)^{\! n}$ konvergiert, weil $\sqrt[n]{a_n} = \dfrac{n}{3n+1} \to \dfrac{1}{3} < 1$. Der Beweis vergleicht die Reihe mit einer geometrischen, wie für das Verhältnis, und es wird ausgelassen.
:::

:::teorema{#criterio-dell-integrale titolo="Integralkriterium"}
$f : [n_0, +\infty) \to \mathbb{R}$ mit $a_n = f(n)$ *nonnegativ* und *verringern* sein. Dann gilt
$$
\sum_{n=n_0}^{\infty} a_n \ \text{konvergiert} \iff \int_{n_0}^{+\infty} f(x)\, dx \ \text{konvergiert} .
$$
Das Kriterium verbindet die Reihen mit den **Unzutreffendes vollständig**, für die das entsprechende Kapitel zu entnehmen ist; $f(x) = \dfrac{1}{x^{\alpha}}$ liefert die allgemeine harmonische Reihe. Zum Beispiel $\displaystyle\sum_{n=2}^{\infty} \frac{1}{n \ln n}$ **diverges**, weil das Integral von $\dfrac{1}{x \ln x}$ über $[2, +\infty)$ $\displaystyle\lim_{t \to +\infty} \bigl( \ln \ln t - \ln \ln 2 \bigr) = +\infty$ entspricht.

::grafico{f="1/x;1/ceil(x)+0*sqrt((x-1)*(8-x))" area="1/floor(x);0;1;7.999" segmenti="2,0,2,1.0000;3,0,3,0.5000;4,0,4,0.3333;5,0,5,0.2500;6,0,6,0.2000;7,0,7,0.1667;8,0,8,0.1429" xmin=-0.4 xmax=8.6 ymin=-0.1 ymax=1.25 titolo="Bei $f(x) = \dfrac{1}{x}$ liegen die farbigen Rechtecke mit Grundseite $[n, n + 1]$ und Höhe $a_n = \dfrac{1}{n}$ über dem Graphen, daher gilt $s_N \geq \int_1^{N+1} \dfrac{dx}{x}$. Die Rechtecke mit Höhe $a_{n+1}$ unter der gestrichelten Linie liegen unter dem Graphen"}

:::

## Reihen mit Gliedern unterschiedlichen Vorzeichens

:::teorema{#convergenza-assoluta titolo="Absolute Konvergenz"}
Die Reihe $\sum a_n$ **konvergiert absolut**, wenn die Reihe der Absolutwerte $\sum |a_n|$ zusammenläuft. Absolute Konvergenz *bedeutet* Konvergenz, und Ungleichung ist wichtig
$$
\left| \sum_{n=1}^{\infty} a_n \right| \leq \sum_{n=1}^{\infty} |a_n| .
$$
Eine konvergente, aber absolut nicht konvergente Reihe wird **einfach konvergent** gesagt. Das Theorem führt eine Reihe von Vorzeichen auf eine Reihe von nicht-negativen Gliedern zurück, auf die die Kriterien des vorherigen Abschnitts Anwendung finden. Der Beweis wird auf die Ungleichungen $0 \leq a_n + |a_n| \leq 2|a_n|$ angewandt und wird nicht durchgeführt.
:::

:::teorema{#criterio-di-leibniz titolo="Leibniz-Kriterium"}
Sowohl $(b_n)$ eine Folge mit

$$
\begin{cases}
b_n \geq 0 \ \text{für alle } n \\[4pt]
b_{n+1} \leq b_n \ \text{für alle } n \\[4pt]
b_n \to 0
\end{cases}
$$

Dann wird die abwechselnde Reihe $\displaystyle\sum_{n=1}^{\infty} (-1)^n\, b_n$ **konverges**und, um $s$ seine Summe zu nennen, für jedes $N$ die folgende**Fehlerschätzung** hält
$$
|s - s_N| \leq b_{N+1} :
$$
Fehler, indem die Partialsumme aufgehalten wird $s_N$ nicht mehr als *Erster nicht berücksichtigter Term*. Das Kriterium bestimmt die Konvergenz der Reihen mit zwei Vorzeichen, wenn keine absolute Konvergenz besteht. Zum Beispiel $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^n}{n}$ konvergiert, weil $\dfrac{1}{n}$ abnimmt und unendlich ist; die Konvergenz ist **bedingt**, da die Reihe der Betrage die harmonische Reihe ist, die auseinander geht. Der Beweis verwendet die Monotonie der Teilsummen des geraden und ungeraden Index und verfällt.

::grafico{punti="1,-1.0000,pieno;2,-0.5000,pieno;3,-0.8333,pieno;4,-0.5833,pieno;5,-0.7833,pieno;6,-0.6167,pieno;7,-0.7595,pieno;8,-0.6345,pieno;9,-0.7456,pieno;10,-0.6456,pieno;11,-0.7365,pieno;12,-0.6532,pieno" segmenti="1,-1.0000,2,-0.5000;2,-0.5000,3,-0.8333;3,-0.8333,4,-0.5833;4,-0.5833,5,-0.7833;5,-0.7833,6,-0.6167;6,-0.6167,7,-0.7595;7,-0.7595,8,-0.6345;8,-0.6345,9,-0.7456;9,-0.7456,10,-0.6456;10,-0.6456,11,-0.7365;11,-0.7365,12,-0.6532" asintoti="y=-0.6931" nomi="N,s" xmin=-0.5 xmax=13 ymin=-1.15 ymax=0.15 titolo="Die Partialsummen $s_N$ der Reihe $\sum \dfrac{(-1)^n}{n}$ liegen abwechselnd oberhalb und unterhalb der Summe $s = -\ln 2$ (gestrichelte Gerade). Für ihren Abstand gilt $|s - s_N| \leq \dfrac{1}{N + 1}$"}

:::

## Rechenoperationen mit Reihen

:::teorema{#operazioni-sulle-serie titolo="Linearität der Summation"}
Wenn $\sum a_n$ und $\sum b_n$ konvergieren mit Summen $s$ und $t$, dann für jede $c \in \mathbb{R}$
$$
\sum_{n=1}^{\infty} (a_n + b_n) = s + t, \qquad
\sum_{n=1}^{\infty} c\, a_n = c\, s .
$$
Wenn $\sum a_n$ konvergiert und $\sum b_n$ nicht konvergieren, die Reihe $\sum (a_n + b_n)$ **nicht konvergieren**; wenn *keine* der beiden Stimmen, die sich auf die Art der Summe **Nichts kann abgeschlossen werden**, wie sie zeigen $a_n = \dfrac{1}{n}$ und $b_n = -\dfrac{1}{n}$. Die Linearität ermöglicht es, eine Reihe von bekannten Summen zu brechen:
$$
\sum_{n=1}^{\infty} \left( \frac{1}{2^n} + \frac{1}{3^n} \right)
= 1 + \frac{1}{2} = \frac{3}{2} ,
$$
Da die beiden geometrischen Reihen $1$ und $\dfrac{1}{2}$ betragen.
:::

## Potenzreihen

:::definizione{#serie-di-potenze titolo="Potenzreihen"}
Eine **Potenzreihe** von Zentrum $x_0$ und Koeffizienten $c_n$ ist
$$
\sum_{n=0}^{\infty} c_n (x - x_0)^n ,
$$
mit dem Übereinkommen $(x - x_0)^0 = 1$ auch für $x = x_0$. Für jedes feste $x$ ist es eine numerische Reihe; die **Satz der Konvergenz** ist der Satz von $x$, für den die Reihe konvergiert. Bei $x = x_0$ konvergiert die Reihe *immer* mit Summe $c_0$. Die Potenzreihen stellen Funktionen als Summen unendlicher Monomen dar; die Partialsummen sind Polynome.
:::

:::teorema{#raggio-di-convergenza titolo="Konvergenzradius"}
Für jede Reihe von Potenzen existiert $R \in [0, +\infty]$, Spruch **Konvergenzradius**, so dass die Reihe

- **konvergiert absolut** für alle $x$ mit $|x - x_0| < R$;
- **vergleicht sich nicht** für $x$ mit $|x - x_0| > R$.

In den beiden Extremen $x = x_0 - R$ und $x = x_0 + R$ Verhalten hängt von der Reihe ab und wird untersucht *den Wert ersetzen*, mit den Kriterien der numerischen Reihen. Die Konvergenzgruppe ist somit ein Zentrumbereich von $x_0$, wobei die Extreme nach der Studie eingeschlossen oder ausgeschlossen sind. Der Beweis verwendet den Vergleich mit geometrischen Reihen und wird ausgelassen.
:::

:::teorema{#calcolo-del-raggio titolo="Konvergenzradius mit Quotienten- und Wurzelkriterium bestimmen"}
Wenn die Koeffizienten endgültig sind, sind sie nicht null und bestehen
$$
\lim_{n \to +\infty} \frac{|c_{n+1}|}{|c_n|} = \ell
\qquad\text{oder}\qquad
\lim_{n \to +\infty} \sqrt[n]{|c_n|} = \ell ,
$$
$+\infty$, dann $R = \dfrac{1}{\ell}$, mit den Übereinkommen $R = +\infty$ für $\ell = 0$ und $R = 0$ für $\ell = +\infty$. Die Anweisung folgt, indem der **ratio-Test**oder der**root-Test** auf die Reihe der Betrage angewendet wird. $\displaystyle\sum_{n=0}^{\infty} \frac{x^n}{n!}$ hat $\dfrac{|c_{n+1}|}{|c_n|} = \dfrac{1}{n+1} \to 0$, also $R = +\infty$: die Reihe **konverges**für*jede* $x \in \mathbb{R}$.
:::

:::esempio{titolo="Untersuchung der Randpunkte"}
$\displaystyle\sum_{n=1}^{\infty} \frac{x^n}{n}$: Da $\dfrac{|c_{n+1}|}{|c_n|} = \dfrac{n}{n+1} \to 1$, der Radius $R = 1$ ist und die Reihe absolut in $(-1, 1)$ konvergiert. In $x = 1$ ist die Reihe Harmonie, die **divergiert**; in $x = -1$ ist die Reihe $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^n}{n}$, die **konvergiert**für**Leibniz Kriterium**. Die Konvergenz insgesamt beträgt $[-1, 1)$.

::grafico{f="-log(1-x)+0*sqrt(x+1);x+x^2/2+x^3/3+x^4/4+x^5/5" asintoti="x=1" punti="-1,-0.6931,pieno" xmin=-1.8 xmax=1.6 ymin=-1.5 ymax=4 titolo="Setzt man in der Reihe für $\ln(1 + x)$ den Ausdruck $-x$ anstelle von $x$ ein, erhält man für die Reihe $\sum \dfrac{x^n}{n}$ die Summe $-\ln(1 - x)$ (farbig), definiert auf der Konvergenzmenge $[-1, 1)$. Gestrichelt ist die Partialsumme bis zum Glied $\dfrac{x^5}{5}$ dargestellt"}

:::

:::teorema{#serie-di-taylor titolo="Taylorreihen elementarer Funktionen"}
Für jeden $x \in \mathbb{R}$:
$$
e^x = \sum_{n=0}^{\infty} \frac{x^n}{n!}, \qquad
\sin x = \sum_{n=0}^{\infty} \frac{(-1)^n\, x^{2n+1}}{(2n+1)!}, \qquad
\cos x = \sum_{n=0}^{\infty} \frac{(-1)^n\, x^{2n}}{(2n)!} .
$$
Für $|x| < 1$:
$$
\frac{1}{1 - x} = \sum_{n=0}^{\infty} x^n , \qquad
\ln(1 + x) = \sum_{n=1}^{\infty} \frac{(-1)^{n+1}\, x^n}{n} \quad (\text{gilt auch für } x = 1).
$$
Diese Ähnlichkeiten folgen der **Taylorformel mit Rest**, behandelt in Kapitel über Ableitungen, und hier nehmen sie an. Sie ermöglichen es, **genaue Summen** der numerischen Reihen durch Substitution zu berechnen: $x = 1$ im ersten erhält $\displaystyle\sum_{n=0}^{\infty} \frac{1}{n!} = e$; $x = 1$ im letzten $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^{n+1}}{n} = \ln 2$.

::grafico{f="sin(x);x-x^3/6;x-x^3/6+x^5/120-x^7/5040" xmin=-6.5 xmax=6.5 ymin=-2 ymax=2 titolo="Die Funktion $y = \sin x$ (farbig) und die Partialsummen ihrer Reihe bis zum Glied $x^3$ (gestrichelt) und bis zum Glied $x^7$ (rot). Mit mehr Gliedern bleibt der Graph der Partialsumme auf einem größeren Intervall nahe am Sinusgraphen"}

:::
