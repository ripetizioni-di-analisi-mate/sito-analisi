---
titolo: "Potenzen und Exponentialfunktionen"
sommario: "Exponenten, Graphen, Exponentialgleichungen und -ungleichungen mit Anwendungen auf Wachstum und Zerfall."
---

## Potenzen mit positiver Basis

:::teorema{#potenze titolo="Ganze, rationale und reelle Exponenten"}
Für die Basis $a>0$ ist die Potenz $a^n$ mit einer positiven ganzen Zahl $n$ als Exponenten das Produkt aus $n$ gleichen Faktoren mit dem Wert $a$. Man setzt $a^0=1$. Bei einem negativen Exponenten bildet man den Kehrwert der Potenz mit dem entgegengesetzten Exponenten. Einen Bruch als Exponenten kann man mithilfe einer Wurzel ausdrücken.
$$
a^{-u}=\frac1{a^u},
\qquad
a^{\frac mn}=\sqrt[n]{a^m}
\quad (m,n\in\mathbb Z,\; n>0).
$$
Die Ausdehnung der Befugnisse auf echte Exponenten bewahrt die Exponentengesetze. Für $u,v\in\mathbb R$ haben wir
$$
\begin{aligned}
a^u\cdot a^v&=a^{u+v},\\[4pt]
\frac{a^u}{a^v}&=a^{u-v},\\[4pt]
(a^u)^v&=a^{uv}.
\end{aligned}
$$
Der Quotient wird immer definiert, weil $a^v>0$. Diese Gesetze helfen, verschiedene Potenzen mit einer gemeinsamen Basis neu zu schreiben.
:::

:::esempio{titolo="Wurzel, Potenz und Kehrwert"}
Um $16^{\frac34}$ zu bewerten, nehmen Sie die vierte Wurzel von $16$ und dann würfeln Sie sie. Um $16^{-\frac34}$ zu bewerten, nehmen Sie das Gegenstück des Ergebnisses.
$$
\begin{aligned}
16^{\frac34}&=\left(\sqrt[4]{16}\right)^3=2^3=8,\\[4pt]
16^{-\frac34}&=\frac1{16^{\frac34}}=\frac18.
\end{aligned}
$$
Das Schreiben $16=2^4$ gibt das gleiche Ergebnis aus $16^{-\frac34}=\left(2^4\right)^{-\frac34}=2^{-3}$. Die Wahl hängt davon ab, welche Basis leichter zu erkennen ist.
:::

:::osservazione{titolo="Warum der Exponent vollständig gekürzt werden darf"}
Die Definition von $a^{\frac mn}$ muss denselben Wert angeben, wenn der Bruch in einer gleichwertigen Form geschrieben wird. Lassen Sie $u=\sqrt[n]{a^m}$, was positiv ist seit $a>0$. Für jede ganze Zahl $k>0$,
$$
u^{kn}=(u^n)^k=(a^m)^k=a^{km}.
$$
Da $u$ positiv ist, ist es die $kn$. Wurzel von $a^{km}$. Das rechtfertigt die Identität $a^{\frac mn}=a^{\frac{km}{kn}}$. $64^{\frac26}$ kann zum Beispiel als $\sqrt[6]{64^2}$ oder als $64^{\frac13}=\sqrt[3]{64}=4$ gelesen werden.
:::

:::attenzione{titolo="Eine Summe von Potenzen"}
Exponenten addieren, wenn Potenzen mit der gleichen Basis multipliziert werden. In einer Summe kann eine gemeinsame Macht ausgerechnet werden. Zum Beispiel $2^x+2^{x+1}=2^x(1+2)=3\cdot2^x$. Bei $x=1$ beträgt die Summe $6$, während $2^{x+x+1}$ $8$ geben würde.
:::

::::teorema{titolo="Kehrwert der Basis und Vorzeichen des Exponenten"}
Wenn $a>0$ und $u\in\mathbb R$, dann $\left(\dfrac1a\right)^u=a^{-u}$. Dies ermöglicht es, eine Potenz mit einer fraktionalen Basis mit ihrer reziproken Basis neu zu schreiben. Wenn zum Beispiel $a=3$, können wir $\left(\dfrac13\right)^{2-x}$ durch die zunehmende Funktion $3^v$ untersuchen, sobald wir den neuen Exponent $x-2$ gefunden haben.

:::dimostrazione
Schreiben Sie $\dfrac1a=a^{-1}$ und verwenden Sie das Machtgesetz. Das Produkt der Exponenten ist $(-1)u=-u$, also das Ergebnis ist $a^{-u}$.
:::
::::

:::esempio{titolo="Eine Potenz in der x- und eine in der y-Koordinate"}
In Funktion $y=2^x$ nimmt die Unbekannte den Platz des Exponents ein. In Funktion $y=x^2$ nimmt er den Platz der Basis ein. Beide gehen durch $(2,4)$ und $(4,16)$, aber ihre Entwicklung ist anders. A $x=3$, unter den Askese, ist es $2^3=8<9=3^2$. A $x=5$ hat $2^5=32>25=5^2$. Die angegebenen Schnitte sind Punkte, in denen die beiden Anteile übereinstimmen und nicht bedeuten, dass die Gesetze der beiden Funktionen gleich sind.

::grafico{f="2^x;x^2" xmin=-0.15 xmax=5.3 ymin=-1 ymax=35 punti="2,4,pieno,A;4,16,pieno,B" legenda="2^x;x^2" titolo="Das Wachstum von $2^x$ und $x^2$ wird bei denselben Abszissen verglichen"}

:::

## Exponentialfunktion und Graph

:::definizione{#funzione titolo="Positive Basis ungleich eins"}
Die **Exponentialfunktion** mit Basis $a>0$, $a\ne1$, ist $f(x)=a^x$. Der Exponent $x$ kann jede reelle Zahl sein, also ist die Domäne $\mathbb R$. Die Funktionswerte bilden das Intervall $(0,+\infty)$. Der Graph geht durch $(0,1)$, weil $a^0=1$ und $(1,a)$, weil $a^1=a$. Der zweite Punkt bestimmt die Basis, wenn der Graph bekannt ist.
:::

::::teorema{#monotonia titolo="Monotonie der Exponentialfunktion"}
Wenn $a>1$, die Funktion ist streng erhöht. Wenn $0<a<1$, ist es streng rückläufig. In beiden Fällen ist es **eins-zu-eins**, also entspricht jeder Wert, den es nimmt, nur einem Exponenten.

:::dimostrazione
$x_2>x_1$ werden. Das Verhältnis der Funktionswerte ist $a^{x_2-x_1}$. Der Exponent in diesem Verhältnis ist positiv, so dass das Verhältnis $1$ bei $a>1$ übersteigt und weniger als $1$ bei $0<a<1$ ist. Da $a^{x_1}>0$ bedeutet dies $a^{x_2}>a^{x_1}$ im ersten und $a^{x_2}<a^{x_1}$ im zweiten Fall.
:::
::::

:::esempio{titolo="Graphen mit zueinander reziproken Basen"}
Da $\left(\dfrac12\right)^x=2^{-x}$ das Basisdiagramm $\dfrac12$ ergibt, ergibt sich das Basisdiagramm $2$ im Vergleich zur Achse $y$. Der Punkt $(2,4)$ der zunehmenden Funktion entspricht $(-2,4)$ der abnehmenden Funktion. Beide Kurven haben die $x$-Achse als **horizontale Asymptote**, jeweils auf der Seite, wo die Funktionswerte willkürlich klein werden. Beide Werte sind für jeden $x$ positiv.

::grafico{f="2^x;0.5^x" xmin=-4 xmax=4 ymin=-0.7 ymax=6.2 punti="-2,4;0,1;2,4" legenda="2^x;\left(\frac12\right)^x" titolo="Beim Übergang von $x$ zu $-x$ wird der Graph an der $y$-Achse gespiegelt"}

:::

:::osservazione{titolo="Die Basis eins"}
Die Formel $f(x)=1^x=1$ ist für jeden $x$ definiert, gibt aber eine konstante Funktion. $1^x=1$ ist beispielsweise für jeden $x$ gültig, $1^x=2$ hat keine Lösung. Wenn die Potenzen gleichgestellt werden, lässt uns die Bedingung $a\ne1$ schlussfolgern, dass die Exponenten zustimmen.
:::

:::esempio{titolo="Wachstumsfaktor aus zwei Punkten ablesen"}
Eine Kurve der Form $y=C a^x$ mit $C>0$ und $a>0$ geht durch $(1,6)$ und $(3,54)$. Die Verteilung der Koordinaten eliminiert den Faktor $C$ und lässt die Potenz entsprechend der Differenz zwischen den horizontalen Koordinaten.
$$
\begin{aligned}
\frac{54}{6}&=\frac{Ca^3}{Ca^1}=a^2,\\[4pt]
a&=3,\\[4pt]
6&=C\cdot3,\qquad C=2.
\end{aligned}
$$
Die horizontalen Koordinaten sind zwei Einheiten voneinander entfernt. Das Verhältnis $9$ zwischen den Koordinaten ist somit der Gesamtfaktor über zwei Stufen. Der Faktor für einen Schritt ist die positive Quadratwurzel $3$. Die benötigte Funktion ist $y=2\cdot3^x$.
:::

::::teorema{titolo="Vergleich zweier positiver Grundlagen"}
$a>b>0$ werden. Für $x>0$ haben wir $a^x>b^x$, für $x<0$ $a^x<b^x$. Für $x=0$ wird $a^0=b^0=1$ erreicht. Das vergleicht die Potenzen mit dem gleichen Exponenten und verschiedenen Basen.

:::dimostrazione
Da $b^x>0$ vergleichen Sie die Potenzen durch Vergleich ihres Verhältnisses mit $1$. Wir haben $\dfrac{a^x}{b^x}=\left(\dfrac ab\right)^x$, und die Basis des Verhältnisses ist größer als $1$. Es ergibt sich also ein Verhältnis von $1$ wenn $x>0$, weniger als $x<0$ und gleich $1$ wenn $x=0$. Die Multiplikation durch den positiven Nenner gibt die erforderlichen Vergleiche.
:::
::::

:::esempio{titolo="Zwei- und Dreikräfte"}
Bei $x=1$ sind die Höhen $2$ und $3$. Bei $x=-1$ sind die Gegensätze $\dfrac12$ und $\dfrac13$ in der entgegengesetzten Reihenfolge. Der einzige gemeinsame Punkt ist $(0,1)$, da bei demselben nicht-Null-Eingang das Verhältnis $\left(\dfrac32\right)^x$ von $1$ abweicht.

::grafico{f="2^x;3^x" xmin=-2.5 xmax=1.9 ymin=-0.35 ymax=7.8 punti="0,1,pieno,P;1,2;1,3" legenda="2^x;3^x" titolo="Der Graph von $3^x$ liegt über dem von $2^x$, wenn man sich rechts von $P$ befindet, und links davon darunter"}

:::

## Gleichungen mit gemeinsamer Basis

:::teorema{#equazioni titolo="Gleichheit der Exponenten"}
$a>0$ und $a\ne1$. Bei jedem Wert von $x$, für den beide Exponenten definiert sind,
$$
a^{f(x)}=a^{g(x)} \quad\Longleftrightarrow\quad f(x)=g(x).
$$
Injektivität rechtfertigt die Überführung von gleichen Potenzen zu gleichen Exponenten. Wenn die Grundlagen unterscheiden, aber in Bezug auf eine gemeinsame Basis geschrieben werden können, zuerst die Befugnisse mit den Exponentengesetzen umschreiben.
:::

:::esempio{titolo="Eine Grundlage, die als Potenz der anderen geschrieben wurde"}
Um $4^{x-1}=8$ zu lösen, schreiben Sie $4=2^2$ und $8=2^3$. Das Macht-von-a-Power-Gesetz vervielfacht den Exponenten $x-1$ durch $2$.
$$
\begin{aligned}
\left(2^2\right)^{x-1}&=2^3,\\[4pt]
2^{2(x-1)}&=2^3,\\[4pt]
2x-2&=3,\\[4pt]
x&=\frac52.
\end{aligned}
$$
Dies stimmt mit der ursprünglichen Gleichung überein, seit $4^{\frac52-1}=4^{\frac32}=8$.
:::

:::esempio{titolo="Ein exponentieller Faktor"}
Um $3^{x+1}-3^x=18$ zu lösen, schreiben Sie $3^{x+1}=3\cdot3^x$. Die beiden Terme sind dann ein gemeinsamer Faktor.
$$
\begin{aligned}
3\cdot3^x-3^x&=18,\\[4pt]
(3-1)3^x&=18,\\[4pt]
3^x&=9=3^2.
\end{aligned}
$$
Vergleichbare Exponenten geben $x=2$ an. In einer Gleichung wie $3^x=5$, wo die rechte Seite keine offensichtliche Kraft ist, wird die Lösung $x=\log_3 5$ geschrieben.
:::

:::attenzione{titolo="Ein Logarithmus erfordert ein zweites positives Mitglied"}
Die Gleichung $2^x=k$ macht für jede reelle Zahl $k$ Sinn. Um es zu lösen, überprüfen Sie zuerst, ob $k$ im Bereich des Exponentials liegt. Wenn $k>0$, gibt es eine Lösung, nämlich $\log_2 k$. Wenn $k\leq0$, ist die Lösungsmenge leer. $2^x+3=1$ würde zum Beispiel $2^x=-2$ geben, unmöglich für echte $x$. Um diesen Fall zu erkennen, ist kein Logarithmus-Button erforderlich.
:::

:::esempio{titolo="Ein Exponent mit einem Nenner"}
Um $2^{\frac1{x-2}}=\dfrac12$ zu lösen, schließen Sie zunächst $x=2$ aus, wo der Exponent nicht definiert ist. Die Schwelle beträgt $2^{-1}$. Injektivität von $2^u$ ergibt
$$
\frac1{x-2}=-1
\quad\Longleftrightarrow\quad
1=-(x-2)
\quad\Longleftrightarrow\quad
x=1.
$$
Der Schritt ist reversibel, weil $x-2\ne0$ auf der Domain. $x=1$ ersetzt, gibt Exponent $-1$, die Lösung zu überprüfen. Für $x>2$ ist der Exponent positiv, so dass der Ast über der Höhe $1$ liegt und die Gerade bei $\dfrac12$ nicht erreichen kann. Die Positionen der beiden Zweige geben somit eine grafische Überprüfung.

::grafico{f="2^(1/(x-2));0.5" xmin=-0.5 xmax=4.5 ymin=-0.2 ymax=4.2 asintoti="x=2" punti="1,0.5,pieno,P;3,2" legenda="2^{\frac1{x-2}};\frac12" titolo="Der Schnittpunkt $P$ liegt auf dem Ast links von der ausgeschlossenen Abszisse $2$"}

:::

## Ungleichungen mit einer Basis größer als eins

:::teorema{#crescenti titolo="Erhaltung der Vers"}
Für $a>1$ und $x$ im gemeinsamen Gebiet, $a^{f(x)}>a^{g(x)}$ entspricht $f(x)>g(x)$. Die gleiche Äquivalenz gilt für $\geq$, $<$ oder $\leq$. Wenn ein Exponent einen Quotient oder eine Wurzel enthält, bleibt die Domäne dieses Ausdrucks ein Hindernis für die Ungleichung.
:::

:::esempio{titolo="Eine Wurzel im Exponent"}
Für $3^{\sqrt{x-1}}\leq27$ brauchen wir $x-1\geq0$. Da $27=3^3$ und die Basis $1$ übersteigt, bleibt die Richtung beim Vergleich der Exponenten erhalten.
$$
\begin{aligned}
3^{\sqrt{x-1}}\leq3^3
 &\quad\Longleftrightarrow\quad \sqrt{x-1}\leq3\\[4pt]
 &\quad\Longleftrightarrow\quad x-1\leq9
 \quad (x\geq1).
\end{aligned}
$$
Das Quadrat behält den Vergleich, weil beide Seiten nicht negativ sind. Die Intersecting $x\leq10$ mit der Domain ergibt $[1,10]$. Bei $x=1$ ist der Exponent gleich Null und die Potenz beträgt $1$, also gehört der linke Endpunkt zur Lösung.
:::

:::esempio{titolo="Eine Ungleichung mit zwei verschiedenen Grundlagen"}
Um $4^x\leq 2^{3-x}$ zu vergleichen, schreiben Sie $4^x$ in Basis $2$ um. Da die beiden resultierenden Potenzen eine Basis haben, die größer als $1$ ist, stimmt die Ordnung der Exponenten mit der Ordnung der Potenzen überein.
$$
2^{2x}\leq2^{3-x}
\quad\Longleftrightarrow\quad
2x\leq3-x
\quad\Longleftrightarrow\quad
x\leq1.
$$
Bei $x=1$ sind beide Seiten $4$. Bei $x=0$ sind es $1$ bzw. $8$. Hier sinkt die rechte Seite $2^{3-x}$ mit $x$, weil sein Exponent abnimmt. Der Vergleich der Exponenten direkt macht auch diesen Unterschied aus.
:::

## Ungleichungen mit einer Basis zwischen null und eins

:::teorema{#decrescenti titolo="Umkehrung des Ungleichheitszeichens"}
Für $0<a<1$ und $x$ im gemeinsamen Gebiet, $a^{f(x)}>a^{g(x)}$ entspricht $f(x)<g(x)$. Die Funktion sinkt, weil ein größerer Exponent einen kleineren Wert der Potenz gibt. Gleichheit bleibt zulässig, wenn die ursprüngliche Ungleichung nicht begrenzt ist.
:::

:::esempio{titolo="Eine Schwelle mit abnehmender Basis"}
Betrachten Sie $\left(\dfrac12\right)^x\geq\dfrac18$. Da $\dfrac18=\left(\dfrac12\right)^3$ kann der Vergleich zwischen den Potenzen mit der gleichen Basis vorgenommen werden.
$$
\left(\frac12\right)^x\geq
\left(\frac12\right)^3
\quad\Longleftrightarrow\quad x\leq3.
$$
Die Gleichstellung ist bei $x=3$. Bei $x=2$ liegt der Wert bei $\dfrac14$, der die Schwelle überschreitet, während $x=4$ $\dfrac1{16}$ ergibt, die unterhalb der Schwelle liegt. Das Diagramm zeigt, auf welcher Seite der Schnitt die Kurve über der Geraden liegt.

::grafico{f="0.5^x;0.125" xmin=-0.4 xmax=5.5 ymin=-0.2 ymax=1.2 punti="3,0.125,pieno,P" segmenti="3,0,3,0.125" legenda="\left(\frac12\right)^x;\frac18" titolo="Die Kurve liegt oberhalb der Höhe $y=\dfrac18$, wenn man sich links von $P$ befindet"}

:::

:::esempio{titolo="Eine Ungleichung mit zwei Versen-Wechseln"}
In $\left(\dfrac12\right)^{4-2x}\geq\dfrac14$ beträgt die Schwelle $\left(\dfrac12\right)^2$. Die fraktionale Basis kehrt die Ungleichung beim Vergleich von Exponenten um. Wenn $x$ isoliert wird, wird die Richtung durch den negativen Koeffizienten ein zweites Mal umgekehrt.
$$
\begin{aligned}
4-2x&\leq 2,\\
-2x&\leq -2,\\
x&\geq 1.
\end{aligned}
$$
Das Ergebnis stimmt mit dem Diagramm überein. Mit $x$ nimmt der Exponent $4-2x$ ab. Eine Basis von weniger als $1$ verbindet einen höheren Wert mit einem kleineren Exponent, so dass die zusammengesetzte Funktion wächst. Bei $x=0$ ist die Höhe $\dfrac1{16}$ und bei $x=2$ $1$. Der Schnittpunkt ist bei $x=1$, die durch die Ungleichung.

::grafico{f="0.5^(4-2*x);0.25" xmin=-0.5 xmax=2.7 ymin=-0.1 ymax=1.9 punti="0,0.0625;1,0.25,pieno,P;2,1" legenda="\left(\frac12\right)^{4-2x};\frac14" titolo="Die Funktion wächst und erreicht die Schwelle $\dfrac14$ bei $P$"}

:::

## Substitution durch eine positive Potenz

:::teorema{#sostituzione titolo="Quadratisch im Expendential"}
Da $a^{2x}=(a^x)^2$, wenn $a>0$ und $a\ne1$ eine Gleichung der Form $a^{2x}-sa^x+p=0$ reduziert sich auf $u^2-su+p=0$ durch $u=a^x$. Die Beschränkung $u>0$ kommt aus dem Bereich des Exponentials. Behalten Sie jede positive Wurzel, von denen jede genau einem $x$ entspricht. Für eine Ungleichung derselben Form, kreuzen Sie zuerst die Intervalle für $u$ mit $(0,+\infty)$ und dann zurück zu $x$ mit Monotonie.
:::

:::esempio{titolo="Eine Wurzel, die verworfen werden muss"}
$4^x-2^x-2=0$ ersetzen $u=2^x$ und Faktor der quadratischen.
$$
\begin{aligned}
u^2-u-2&=(u-2)(u+1)=0,\\[4pt]
u=2 &\Longrightarrow x=1.
\end{aligned}
$$
Die andere Wurzel ist $u=-1$. Es wird verworfen, weil $2^x$ für jeden $x$ positiv ist. Aus demselben Grund wird in einer Gleichung wie $4^x-8\cdot2^x=0$ die Wurzel $u=0$ verworfen und bleibt $u=8$, d. h. $x=3$.
:::

:::esempio{titolo="Vom Austauschbereich in den Bereich von x"}
Es löst $9^x-4\cdot3^x+3<0$. Mit $u=3^x>0$ erhalten Sie $(u-1)(u-3)<0$. Das Produkt ist negativ für $1<u<3$, weil der erste Faktor positiv ist und der zweite negativ für dieses Intervall.
$$
1<3^x<3
\quad\Longleftrightarrow\quad
3^0<3^x<3^1
\quad\Longleftrightarrow\quad
0<x<1.
$$
Im letzten Schritt wird die Tatsache verwendet, dass das Exponential steigt. Die Werte $1$ und $3$ sind Höhen auf $3^x$, so dass wir die horizontalen Koordinaten finden, die diese Höhen erzeugen. Beide Endpunkte sind ausgeschlossen, weil sie die quadratische Null bilden.
:::

:::osservazione{titolo="Koeffizient und Anzahl der Lösungen"}
Für $4^x-c\cdot2^x+1=0$ zählen die *positiven* Wurzeln von $u^2-cu+1=0$. Die Diskriminante ist $c^2-4$ und das Produkt der Wurzeln, wenn real, ist $1$. Für $c>2$ sind sie unterschiedlich, haben das gleiche Vorzeichen und Summe zu $c>0$, also sind beide positiv. Für $c=2$ entspricht die wiederholte Wurzel $u=1$ nur einem $x$. Wenn $|c|<2$, die Wurzeln sind nicht real. Wenn $c\leq-2$, ihre Summe ist negativ und ihr Produkt positiv, so sind beide negativ, einschließlich der Fall der wiederholten Wurzel $u=-1$.
:::

:::esempio{titolo="Zurück zu x mit einem abnehmenden Ersatz"}
Betrachten Sie $4^{-x}-5\cdot2^{-x}+4\leq0$. Mit $u=2^{-x}=\left(\dfrac12\right)^x$ erhalten Sie das Produkt $(u-1)(u-4)\leq0$. Daher gilt $1\leq u\leq4$. Beide Endpunkte sind positiv, so dass sie zum Bereich der Substitutionsfunktion gehören.
$$
2^0\leq2^{-x}\leq2^2
\quad\Longleftrightarrow\quad
0\leq-x\leq2
\quad\Longleftrightarrow\quad
-2\leq x\leq0.
$$
Höhe $1$ entspricht Eingang $0$, Höhe $4$ $-2$. Die Endpunkt-Reihenfolge ändert sich, weil die Substitution abnimmt. Bei $x=-1$ erhalten wir zum Beispiel $u=2$ und $(2-1)(2-4)=-2$. Bei $x=1$ bekommen wir $u=\dfrac12$ und das Produkt ist positiv.

::grafico{f="4^(-x)-5*2^(-x)+4" xmin=-2.4 xmax=1.4 ymin=-3 ymax=8 punti="-2,0,pieno,A;0,0,pieno,B;-1,-2" legenda="4^{-x}-5\cdot2^{-x}+4" titolo="Die linke Seite ist zwischen den Abszissen von $A$ und $B$ einschließlich der Randpunkte nichtpositiv"}

:::

## Verschobene und skalierte Graphen

:::teorema{#trasformazioni titolo="Übertragung des Exponentials"}
Sia $a>0$, $a\ne1$ und $h,k\in\mathbb R$. Das Diagramm von $f(x)=a^{x-h}+k$ ergibt sich aus der Verschiebung von $y=a^x$ um $h$ Einheiten horizontal und $k$ Einheiten vertikal. Die Verschiebung sendet $(0,1)$ bis $(h,1+k)$ und die Asymptote $y=0$ bis $y=k$. Die Reichweite beträgt $(k,+\infty)$, weil $a^{x-h}$ jeden positiven Wert einnimmt.
:::

:::esempio{titolo="Assinthot und Achsenabschnitt einer Translation"}
Für $f(x)=2^{x-1}-3$ beträgt der Bezugspunkt $(1,-2)$ und das Asymptote $y=-3$. Stellen Sie $x=0$ und $y=0$ ein, um die beiden Achsenabschnittabschnitte zu finden.
$$
\begin{aligned}
f(0)&=2^{-1}-3=-\frac52,\\[4pt]
f(x)=0&\quad\Longleftrightarrow\quad 2^{x-1}=3\\[4pt]
 &\quad\Longleftrightarrow\quad x=1+\log_2 3.
\end{aligned}
$$
Der Bereich ist $(-3,+\infty)$, der Null enthält, so dass der Graph die $x$-Achse kreuzt. Da $2<3<4$ der horizontale Achsenabschnittabschnitt zwischen $2$ und $3$ shitzte, wurde der horizontale Achsenabschnittabschnitt durch die beiden Seiten des Abspanns ersetzt.

::grafico{f="2^(x-1)-3" xmin=-2 xmax=4 ymin=-4 ymax=4 asintoti="y=-3" punti="0,-2.5;1,-2;2.5849625,0" titolo="Der Graph von $f(x)=2^{x-1}-3$ bleibt oberhalb von $y=-3$"}

:::

:::osservazione{titolo="Ein negativer Faktor vor der Potenz"}
$f(x)=C a^{x-h}+k$ mit $C<0$ nimmt der Term $C a^{x-h}$ jeden negativen Wert ein. Der Bereich wird $(-\infty,k)$ und die Asymptote ist noch $y=k$. Das Vorzeichen $C$ kehrt auch die Richtung der Änderung der ursprünglichen Kurve um. $3-2^x$ beispielsweise nimmt ab, hat einen Bereich $(-\infty,3)$ und geht durch $(0,2)$.
:::

:::esempio{titolo="Eine Ebene, die das Diagramm nicht erreicht"}
Betrachten Sie $f(x)=5-3^x$. Um herauszufinden, ob es einen Punkt in Höhe von $L$ gibt, stellt sich $5-3^x=L$. Daraus folgt, dass $3^x=5-L$. Da eine Potenz von $3$ für jeden $x$ positiv ist, wird die Quote $L$ genau erreicht, wenn $L<5$.
$$
\begin{aligned}
L=4 &\quad\Longrightarrow\quad 3^x=1\quad\Longrightarrow\quad x=0,\\[4pt]
L=5 &\quad\Longrightarrow\quad 3^x=0.
\end{aligned}
$$
Im ersten Fall ist der Punkt $(0,4)$ zu nennen. In der zweiten, keine echte horizontale Koordinaten erfüllt die Gleichung. Die Annäherung an das Asymptote setzt seine Höhe nicht in den Bereich.
:::

::::teorema{titolo="Bild nach Spiegelung und Translation"}
Wir müssen $a>0$, $a\ne1$, $C\ne0$ und $h,k\in\mathbb R$. Der Bereich von $G(x)=C a^{x-h}+k$ ist $(k,+\infty)$, wenn $C>0$ und $(-\infty,k)$, wenn $C<0$. Die Höhe $k$ liegt in beiden Fällen außerhalb des Bereichs.

:::dimostrazione
Um festzustellen, ob die Höhe $y$ erreicht ist, lösen Sie $a^{x-h}=\dfrac{y-k}{C}$. Da $a^u$ einen Bereich $(0,+\infty)$ hat, existiert ein Eingang genau dann, wenn das Verhältnis positiv ist. Mit $C>0$ benötigt dies $y>k$ und mit $C<0$ $y<k$. Bei $y=k$ ist das Verhältnis gleich Null, außerhalb des Bereichs des Exponentials.
:::
::::

:::esempio{titolo="Er beugte sich auf beiden Seiten des gleichen Asymptotos"}
Die Funktionen $2+2^x$ und $2-2^x$ haben die gleiche Asymptote $y=2$. Bei der gleichen Eingabe sind beide eine Entfernung $2^x$ von der Geraden, eine über und eine unter. Die zweite Grafik ist daher die Spiegelung des ersten über $y=2$. Bei $x=0$ sind die Höhen $3$ und $1$, bei $x=1$ $4$ und $0$.

::grafico{f="2+2^x;2-2^x" xmin=-3.5 xmax=2 ymin=-2.4 ymax=6.7 asintoti="y=2" punti="0,3;0,1;1,4;1,0" segmenti="1,0,1,4" legenda="2+2^x;2-2^x" titolo="Die beiden Kurven liegen symmetrisch zu $y=2$"}

:::

## Wachstum und Zerfall

:::definizione{#modelli titolo="Konstanter Multiplikationsfaktor"}
Das Modell $N(t)=N_0q^t$ beschreibt eine Menge mit Anfangswert $N_0>0$ und Faktor $q>0$ pro Zeiteinheit. Tatsächlich sind es $N(0)=N_0$ und $N(t+1)=qN(t)$. Wenn die Menge um $10\%$ pro Einheit wächst, ist der neue Wert der vorherige Wert plus $10\%$ davon, also $q=1{,}10$. Wenn es um $20\%$ fällt, bleibt $80\%$, also $q=0{,}80$. Jeder Prozentsatz wird vom Wert zu Beginn dieses Schritts genommen.
:::

:::esempio{titolo="Zwei aufeinander folgende prozentuale Kürzungen"}
Eine erste Menge von $200$ fällt an zwei aufeinander folgenden Tagen um $20\%$. Nach dem ersten Tag ist es $200\cdot0{,}80=160$. Nach der zweiten ist es $160\cdot0{,}80=128$. Das Verhältnis zwischen Endergebnis und Anfang ist
$$
\frac{128}{200}=(0{,}80)^2=0{,}64.
$$
Damit bleibt $64\%$ der ursprünglichen Menge, für eine Gesamtreduktion von $36\%$. Die zweite Abnahme beträgt $32$ Einheiten, da der neue Referenzwert $160$ beträgt.
:::

:::esempio{titolo="Halbierung und Verdoppelung"}
Wenn eine Menge verdoppelt jede $T>0$ Einheiten Zeit, nach $t$ Einheiten sind $\dfrac tT$ Perioden vergangen, dann $N(t)=N_0\cdot2^{\frac tT}$. Für eine Halbierung über das gleiche Intervall verwenden $N(t)=N_0\left(\dfrac12\right)^{\frac tT}$. Zum Beispiel, von $80$ Einheiten mit einer Verdopplung alle $3$ Stunden erreichen Sie nach $6$ Stunden bis $80\cdot 2^{\frac63}=320$.
:::

:::esempio{titolo="Vergleich von linearem und exponentiellem Wachstum"}
Zwei Mengen beginnen beide bei $100$. Die erste wächst um $20$ Einheiten pro Tag. Die zweite wächst um $20\%$ jeden Tag. Mit $t$ Nennung der Anzahl der Tage, die Modelle sind $A(t)=100+20t$ bzw. $B(t)=100(1{,}20)^t$.

| $t$ | $A(t)$ | $B(t)$ |
|---|---|---|
| $0$ | $100$ | $100$ |
| $1$ | $120$ | $120$ |
| $2$ | $140$ | $144$ |
| $3$ | $160$ | $172{,}8$ |

Am ersten Tag stimmen die Erhöhungen überein. Später gilt der Prozentsatz für eine Menge größer als $100$, so dass die Zunahme wächst. Im ersten Modell bleibt der Unterschied $A(t+1)-A(t)$ bei $20$. In der zweiten, das Verhältnis von $B(t+1)$ zu $B(t)$ bleibt bei $1{,}20$. Diese Eigenschaften helfen, ein Modell auszuwählen, indem sie Messungen zu gleichen Abständen vergleichen.
:::

:::osservazione{titolo="Die Kosten für einen kürzeren Zeitraum"}
Ein Modell mit konstantem monatlichen Faktor wechselt von $100$ zu $121$ in zwei Monaten. Um den Faktor für einen Monat zu finden, lösen $q^2=\dfrac{121}{100}$ und nehmen Sie die positive Wurzel, $q=\dfrac{11}{10}$. Die monatliche Zunahme ist daher $10\%$. Bei einer Änderung von $100$ auf $81$ über zwei Monate ergibt die gleiche Methode $q=\dfrac9{10}$, so dass die Menge um $10\%$ pro Monat sinkt. In diesem zweiten Fall werden $19$ Einheiten im ersten Monat in $10$ Einheiten und im zweiten Monat in $9$ Einheiten abgebaut.
:::

:::esempio{titolo="Kühlen auf Raumtemperatur"}
Ein Getränk hat zunächst Temperatur $80\,\mathrm{^\circ C}$ und befindet sich in einem Raum $20\,\mathrm{^\circ C}$. Im Modell halbiert sich der Unterschied zwischen der Temperatur des Getränks und der Raumtemperatur alle $5$ Minuten. Der anfängliche Unterschied ist $60\,\mathrm{^\circ C}$, so dass nach $t$ Minuten das Modell gibt
$$
T(t)-20=60\left(\frac12\right)^{\frac t5}.
$$
Nach $5$ Minuten beträgt der Unterschied $30$ und die Temperatur $50\,\mathrm{^\circ C}$. Nach $10$ Minuten beträgt der Unterschied $15$ und die Temperatur $35\,\mathrm{^\circ C}$. Das Verhältnis zwischen den beiden Volltemperaturen ist nicht $\dfrac12$. Die Halbierung gilt nur für ihre Unterschiede von der Umgebungstemperatur. Der Wert von $T$ bleibt über $20\,\mathrm{^\circ C}$ und nähert sich ihm, was dem Modell Asymptote.

::grafico{f="20+60*0.5^(x/5)" xmin=-0.5 xmax=22 ymin=0 ymax=86 asintoti="y=20" nomi="t,T" punti="0,80;5,50,pieno,A;10,35,pieno,B" segmenti="5,20,5,50;10,20,10,35" legenda="20+60\left(\frac12\right)^{\frac{t}{5}}" titolo="Die Abstände von $20$ in den Punkten $A$ und $B$ betragen $30$ und $15$. Einer ist halb so groß wie der andere"}

:::

:::esempio{titolo="Wählen Sie das Modell aus den Berichten"}
Eine Messung wird in zweistündigen Abständen von $24$, $36$ und $54$ durchgeführt. Die beiden aufeinander folgenden Verhältnisse entsprechen jeweils $\dfrac32$, die Unterschiede sind $12$ und $18$. Ein exponentielles Modell mit einer zweistündigen Periode, die die Daten reproduziert, ist
$$
M(t)=24\left(\frac32\right)^{\frac t2}.
$$
Die Auswertung von $M(1)$ bedeutet, eine halbe Periode zu verwenden. Der Stundenfaktor ist $\sqrt{\dfrac32}$ und das Modell sagt $M(1)=24\sqrt{\dfrac32}$ voraus. Die Gerade durch die ersten beiden Punkte würde $30$ auf eine Stunde geben und unter dem dritten Punkt liegen. Die Lesungen in gleichen Abständen zeigen den exponentiellen Faktor. Der Wert zwischen den Messwerten ist eine Vorhersage des Modells und hängt von der Anwendung des Gesetzes zwischen den Beispielzeiten ab.

::grafico{f="24*1.5^(x/2);24+6*x" xmin=-0.35 xmax=5.3 ymin=0 ymax=73 nomi="t,M" punti="0,24;2,36;4,54,pieno,P;4,48" legenda="24\left(\frac32\right)^{\frac{t}{2}};24+6t" titolo="Nach vier Stunden liefert das exponentielle Modell den Messwert $54$, die Gerade hingegen $48$"}

:::
