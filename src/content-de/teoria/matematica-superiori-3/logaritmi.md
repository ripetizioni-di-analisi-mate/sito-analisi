---
titolo: "Logarithmen, logarithmische Gleichungen und Ungleichungen"
sommario: "Von der Definition des Logarithmus bis zur Lösung von Gleichungen, Ungleichungen und Aufgaben zu Schwellenwerten."
---

## Definition und exakte Werte

:::definizione{#definizione titolo="Der Antragsteller"}
Beim Potenzieren berechnest du aus der Basis und dem Exponenten den Wert der Potenz. Kennst du die Basis und den Wert der Potenz, liefert dir der **Logarithmus** den Exponenten. Es gelten $a>0$, $a\ne1$ und $b>0$. Der Ausdruck $\log_a b$ bezeichnet die eindeutig bestimmte reelle Zahl $x$, für die gilt
$$
\log_a b=x \quad\Longleftrightarrow\quad a^x=b.
$$
$a$ ist hier die **Basis**und $b$ das**Argument** des Logarithmus. Die Exponentialfunktion mit Basis $a$ nimmt jeden streng positiven Wert genau einmal ein, so dass der erforderliche Exponent existiert und einzigartig ist. Zum Beispiel, $2^3=8$, so $\log_2 8=3$.
:::

:::esempio{titolo="Gegenseitigkeit und Wurzeln"}
Wir suchen nach dem Exponenten von $3$, der $\dfrac{1}{9}$ gibt. Da $9=3^2$ kehrt das Vorzeichen des Exponenten durch die gegenseitige Annahme um. Mit einer Wurzel wird stattdessen ein fraktionierter Exponent verwendet.
$$
\begin{aligned}
3^{-2}&=\frac{1}{9} &
&\Longrightarrow \log_3\dfrac{1}{9}=-2,\\[6pt]
16^{\frac34}&=\left(\sqrt[4]{16}\right)^3=8 &
&\Longrightarrow \log_{16}8=\frac34.
\end{aligned}
$$
Bei einer Basis unter $1$ kann eine Potenz mit einem positiven Exponenten ein Argument unter $1$ anführen. Zum Beispiel, $\left(\dfrac13\right)^{2}=\dfrac19$, so $\log_{\frac13}\dfrac19=2$.
:::

:::osservazione{titolo="Besondere Werte"}
Aus $a^0=1$ und $a^1=a$ folgt daraus $\log_a1=0$ und $\log_a a=1$. Für Basis $e$ schreiben wir $\ln$, für Basis zehn können wir $\log_{10}$ schreiben. In Basis zehn, $0{,}001=10^{-3}$, also $\log_{10}(0{,}001)=-3$.
:::

:::esempio{titolo="Ein Wert zwischen zwei ganzen Exponenten"}
Um $\log_3 20$ zu finden, finden Sie zwei aufeinander folgende Potenzen von $3$ auf beiden Seiten des Arguments. Es ist $3^2=9$ und $3^3=27$, also
$$
3^2<20<3^3
\quad\Longleftrightarrow\quad
2<\log_3 20<3.
$$
Die Richtung bleibt erhalten, weil die Basis $1$ übersteigt. Wenn die Basis $\dfrac13$ ist, wird der gesuchte Wert $-\log_3 20$ und liegt zwischen $-3$ und $-2$. Tatsächlich sind es $\left(\dfrac13\right)^{-3}=27$ und $\left(\dfrac13\right)^{-2}=9$. Dieser Vergleich lokalisiert das Ergebnis, auch wenn kein Integer Exponent das Argument genau angibt.

::grafico{f="3^x;20" xmin=0 xmax=3.3 ymin=-1 ymax=33 punti="2,9;2.72683303,20,pieno,P;3,27" segmenti="2,0,2,9;3,0,3,27" legenda="3^x;20" titolo="Die Abszisse von $P$ liegt zwischen $2$ und $3$, weil $20$ zwischen den Höhen $9$ und $27$ liegt"}

:::

## Rechengesetze

::::teorema{#proprieta titolo="Produkt, Quotient und Potenz"}
Siano $a>0$, $a\ne1$, $u>0$, $v>0$ und $r\in\mathbb R$. Die Berichte sind wertvoll
$$
\begin{aligned}
\log_a(uv)&=\log_a u+\log_a v,\\[4pt]
\log_a\dfrac uv&=\log_a u-\log_a v,\\[4pt]
\log_a(u^r)&=r\log_a u.
\end{aligned}
$$
Diese Gesetze lassen uns Summen und Unterschiede der Logarithmen mit der gleichen Basis zu einem einzigen Logarithmus kombinieren.

:::dimostrazione
Schreiben $u=a^s$ und $v=a^t$, mit $s=\log_a u$ und $t=\log_a v$. Um jeden Logarithmus zu finden, identifizieren wir den Exponenten von base $a$ im entsprechenden Ausdruck.
$$
uv=a^{s+t},\qquad
\frac{u}{v}=a^{s-t},\qquad
u^r=(a^s)^r=a^{sr}.
$$
Die Definition gibt $s+t$, $s-t$ bzw. $sr$ an.
:::
::::

:::esempio{titolo="Wählen Sie, wie die Terme gruppiert werden"}
In $\log_2 6+\log_2 12-\log_2 9$ sind alle Argumente positiv und die Basis ist die gleiche. Wir können also die ersten beiden Terme kombinieren und dann die dritte subtrahieren.
$$
\begin{aligned}
\log_2 6+\log_2 12-\log_2 9
&=\log_2(6\cdot12)-\log_2 9\\[4pt]
&=\log_2\frac{72}{9}\\[4pt]
&=\log_2(2^3)=3.
\end{aligned}
$$
Die Bewertung jedes Logarithmus erfordert zunächst Annäherungen, während der Quotient als exakte Kraft erkennbar ist.
:::

:::attenzione{titolo="Die Summe der Argumente"}
Das Produktgesetz verlangt ein Produkt im Logarithmus. Zum Beispiel $\log_2(2+6)=\log_2 8=3$, während $\log_2 2+\log_2 6=\log_2 12$. Die Werte unterscheiden sich, weil $8$ und $12$ voneinander unterscheiden und die Funktion eins zu eins ist.
:::

:::esempio{titolo="Die Trennung der Faktoren durch Beibehaltung der Domain"}
Betrachten wir $\ln\bigl((x-2)^2\bigr)$ für $x\ne2$. Das Quadrat ist auch bei $x-2<0$ positiv. Um das Machtgesetz auf der gesamten Domäne zu verwenden, schreiben Sie $(x-2)^2=|x-2|^2$.
$$
\ln\bigl((x-2)^2\bigr)=\ln\bigl(|x-2|^2\bigr)=2\ln|x-2|.
$$
Der Betrag macht die Basis der Potenz im Logarithmus positiv. A $x=1$ wird $2\ln1=0$ erreicht. Der Ausdruck $\ln(x-2)$ allein wäre an diesem Punkt nicht definiert.
:::

:::esempio{titolo="Eine vertikale Verschiebung, die durch einen Faktor erzeugt wird"}
Für $x>0$, das Argument $x$ durch $4x$ zu ersetzen, wird die gleiche Menge zum Logarithmus Basis-$2$ für jeden $x$ hinzugefügt. Dies folgt, weil $4$ eine Potenz der Basis ist:
$$
\log_2(4x)=\log_2 4+\log_2 x=2+\log_2 x.
$$
Der zweite Graph durchläuft $(1,2)$, weil der ursprüngliche Graph durch $(1,0)$ geht. A $x=2$ bestellt sind $1$ und $3$. Der vertikale Abstand beträgt immer $2$. Mit Argument $x+4$ ist die Erhöhung $\log_2\left(1+\dfrac4x\right)$ und hängt vom Eingang ab. Der konstante Faktor ist die Bedingung, die die Zunahme konstant macht.

::grafico{f="log(x)/log(2);log(4*x)/log(2)" xmin=-0.35 xmax=5 ymin=-3.2 ymax=4.5 punti="1,0;1,2;2,1;2,3" segmenti="1,0,1,2;2,1,2,3" legenda="\log_2x;\log_2(4x)" titolo="Die Strecken an den Stellen $1$ und $2$ haben beide die Höhe $2$"}

:::

## Basiswechsel

::::teorema{#base titolo="Logarithmusverhältnis auf derselben Basis"}
Wir müssen $a,c>0$, $a\ne1$, $c\ne1$ und $b>0$. Die **Änderung der Basisformel** drückt einen Logarithmus durch zwei Logarithmen in Basis $c$ aus.
$$
\log_a b = \frac{\log_c b}{\log_c a}.
$$

:::dimostrazione
Setze $x=\log_a b$, also $a^x=b$. Beide Seiten sind positiv, so können wir ihre Logarithmen in Basis $c$ nehmen. Das Machtgesetz gibt $x\log_c a=\log_c b$. Da $a\ne1$ ist der Faktor $\log_c a$ ungleich Null und wir können uns dadurch teilen.
:::
::::

:::esempio{titolo="Basis ohne Rechner ändern"}
Da $4$ und $8$ sind Potenzen von $2$, die Wahl $c=2$ macht sowohl den Zähler und Nenner Ganzzahl.
$$
\log_4 8=\frac{\log_2 8}{\log_2 4}=\frac32.
$$
Die Definition bietet eine Überprüfung. Tatsächlich gilt $4^{\frac32}=(\sqrt4)^3=8$. Wenn es keine offensichtliche gemeinsame Basis gibt, gibt das Verhältnis $\dfrac{\ln b}{\ln a}$ eine Annäherung mit einem Rechner.
:::

:::esempio{titolo="Vergleich der verschiedenen Grundlagen"}
Bei gleichem Thema ändert die Basis den Nenner in der Formel des Basiswechsels. Zum Beispiel, um $\log_2 7$ und $\log_3 7$ zu vergleichen, schreiben Sie die beiden Verhältnisse
$$
\frac{\ln7}{\ln2}
\qquad\text{und}\qquad
\frac{\ln7}{\ln3}.
$$
Da $0<\ln2<\ln3$ und der Zähler positiv sind, ist das erste Verhältnis größer. Die Beibehaltung der gleichen Basen und die Auswahl eines Arguments zwischen $0$ und $1$ macht den Zähler negativ und kehrt die Reihenfolge um. Dies erklärt, warum die Ordnung der Basen allein die Ordnung der Logarithmen nicht bestimmt.
:::

## Definitionsbereich

:::teorema{#dominio titolo="Positiv"}
Für eine feste Basis $a>0$ mit $a\ne1$ wird der Ausdruck $\log_a f(x)$ an den Punkten definiert, an denen $f(x)$ existiert und $f(x)>0$. Bei mehr als einem Logarithmus müssen die Bedingungen gleichzeitig eingehalten werden. Wenn die Basis $a(x)$ auch von $x$ abhängt, fügen Sie die Einschränkungen $a(x)>0$ und $a(x)\ne1$ hinzu. Die Positivitätsbedingung gilt für das Argument des Logarithmus, auch wenn dieses Argument ein Quotient oder Produkt ist.
:::

:::esempio{titolo="Dominion mit einem zerbrochenen Argument"}
Für $\ln\dfrac{x-1}{x+2}$ untersuchen wir das Vorzeichen des Quotients. Der Zähler ist Null bei $1$ und der Nenner bei $-2$, so dass ihre Zeichen konstant auf den drei Intervallen in der Tabelle sind.

| Bereich | $(-\infty,-2)$ | $(-2,1)$ | $(1,+\infty)$ |
|---|---|---|---|
| $x-1$ | $-$ | $-$ | $+$ |
| $x+2$ | $-$ | $+$ | $+$ |
| $\dfrac{x-1}{x+2}$ | $+$ | $-$ | $+$ |

Die beiden Intervalle mit einem positiven Zeichen bilden die Domäne. Wir schließen $-2$ aus, weil der Quotient dort nicht definiert ist, und $1$, weil das Argument dort Null ist. Die Domain ist daher $(-\infty,-2)\cup(1,+\infty)$.
:::

:::attenzione{titolo="Die Domain vor der Sammlung von Logarithmen"}
In $\ln(x-1)+\ln(x+1)$, die beiden Bedingungen erfordern $x>1$. Der Ausdruck $\ln(x^2-1)$ ist auch für $x<-1$ definiert, weil zwei negative Faktoren ein positives Produkt ergeben. Die Identität gilt für $x>1$, wobei jeder Logarithmus im ursprünglichen Ausdruck definiert ist.
:::

:::esempio{titolo="Logaritmo am Nenner"}
Der Bereich von $g(x)=\dfrac1{\log_2(x-3)}$ setzt zwei Bedingungen. Damit der Logarithmus existiert, muss $x-3$ positiv sein. Da der Logarithmus auch der Nenner ist, muss er ungleich Null sein.
$$
\begin{cases}
x-3>0,\\
\log_2(x-3)\ne0
\end{cases}
\Longleftrightarrow
\begin{cases}
x>3,\\
x-3\ne1.
\end{cases}
$$
Man erhält $(3,4)\cup(4,+\infty)$. Die beiden Punkte sind aus verschiedenen Gründen ausgeschlossen. Bei $x=3$ ist das Argument Null. Bei $x=4$ ist der Logarithmus definiert und gleich Null, so dass der Quotient nicht definiert ist.
:::

:::esempio{titolo="Zusammensetzung von zwei Logarithmen"}
In $\log_2(\log_3 x)$ ist das Argument des äußeren Logarithmus der Wert des inneren. Beginnen Sie mit $x>0$, wo $\log_3 x$ existiert. Der äußere Logarithmus benötigt auch $\log_3 x>0$. Da der innere Logarithmus steigt und bei $1$ Null ist, beträgt die Domäne $(1,+\infty)$. Um es zu überprüfen, vergleichen Sie zwei Werte. Bei $x=\dfrac13$ ist der innere Logarithmus $-1$ und der äußere Logarithmus undefiniert. Bei $x=9$ ist der innere Logarithmus $2$ und die Zusammensetzung $\log_2 2=1$.
:::

:::esempio{titolo="Die Basis überquert Wert eins"}
Für $\log_{x-1}(4-x)$ ist separat zu prüfen, ob $x-1$ positiv ist, dass es sich von $1$ unterscheidet und $4-x$ positiv ist. Der resultierende Satz ist $(1,2)\cup(2,4)$. Die äußeren Grenzen stammen von den Nullstellen der beiden linearen Ausdrücke. Der Innenpunkt $2$ ist ausgeschlossen, obwohl beide positiv sind.
$$
\left.
\begin{aligned}
x-1=1\\
4-x=2
\end{aligned}
\right\}
\quad (x=2).
$$
Der Ausschluss folgt, weil jede Potenz der Basis $1$ $1$ gibt, während das Argument hier $2$ ist. Bei $x=3$ sind die Bedingungen erfüllt und der Wert ist $\log_2 1=0$. Das Argument muss positiv sein, während der Logarithmus selbst Null sein kann.

::grafico{f="x-1;4-x;1" xmin=0 xmax=4.5 ymin=-0.6 ymax=4.2 punti="1,0;2,1,vuoto;4,0" segmenti="2,0,2,1" legenda="x-1;4-x;1" titolo="Bei der Basis $x-1$ wird die ausgeschlossene Höhe $1$ an der Stelle $x=2$ erreicht"}

:::

## Graph und Umkehrfunktion

:::definizione{#funzione titolo="Inverse Extential"}
Für $a>0$ und $a\ne1$ hat die Funktion $y=\log_a x$ Domäne $(0,+\infty)$ und $\mathbb R$ Bild. Wenn man den Bericht $a^u=v$ umkehrt, ergibt man $\log_a v=u$, so dass man die Koordinaten der $y=a^x$-Punkte austauschen kann. Dieser Austausch ist eine Symmetrie gegenüber der Geraden $y=x$. Für Basis $2$ entspricht $(1,2)$ auf dem Exponentialdiagramm $(2,1)$ auf dem Logarithmusdiagramm.

::grafico{f="2^x;log(x)/log(2);x" xmin=-2 xmax=4 ymin=-2 ymax=4 uguale=1 punti="1,2,pieno,P;2,1,pieno,Q" legenda="2^x;\log_2 x;x" titolo="Die Punkte $P(1,2)$ und $Q(2,1)$ liegen symmetrisch zu $y=x$"}

:::

:::osservazione{titolo="Monotonie, Zeichen und Asymptote"}
Der Logarithmus nimmt zu, wenn $a>1$ und wenn $0<a<1$ abnimmt. Zur Bestimmung seines Zeichens vergleichen Sie das Argument mit $1$ seit $\log_a1=0$. Das gibt die Zeichen in der Tabelle.

| Basis | $0<x<1$ | $x=1$ | $x>1$ |
|---|---|---|---|
| $a>1$ | $-$ | $0$ | $+$ |
| $0<a<1$ | $+$ | $0$ | $-$ |

Die $y$-Achse ist eine**vertikale Asymptote**. Da $x$ von rechts Null annähert, sinkt $\log_a x$ ohne gebunden für $a>1$ und steigt ohne gebunden für $0<a<1$. Für die Basis $2$ geben die Argumente $\dfrac12,\dfrac14,\dfrac18,\ldots$ die Werte $-1,-2,-3,\ldots$ an.

::grafico{f="log(x)/log(2);log(x)/log(0.5)" xmin=-0.5 xmax=5 ymin=-3.5 ymax=3.5 punti="1,0" legenda="\log_2 x;\log_{\frac12}x" titolo="Beide Graphen verlaufen durch $(1,0)$ und haben entgegengesetztes Monotonieverhalten"}

:::

:::osservazione{titolo="Spiegelung an die Achse der Axt"}
Die Basen $a$ und $\dfrac1a$ haben dieselbe Domäne. Die Basisänderungsformel zeigt, dass ihre Werte Gegensätze sind, weil $\ln(\frac1a)=-\ln a$.
$$
\log_{\frac1a}x=\frac{\ln x}{-\ln a}=-\log_a x .
$$
Um den Graphen mit der reziproken Basis zu erhalten, wenden Sie die Vorzeichen der vertikalen Koordinaten um. Die Diagramme teilen nur $(1,0)$, wo der Wert sein eigenes Gegenteil ist. Für $x>1$ der beiden Basen $2$ und $\dfrac12$ liegt der zunehmende Logarithmus oberhalb der horizontalen Achse. Für $0<x<1$, der abnehmende tut.
:::

:::esempio{titolo="Translation und Achsenabschnitt"}
In $y=\log_2(x-2)-1$ ist das Argument positiv für $x>2$, so dass die vertikale Asymptote von $x=0$ auf $x=2$ bewegt. Der Punkt $(1,0)$ verschiebt zwei Einheiten rechts und eine Einheit nach unten, auf $(3,-1)$. Um den Schnittpunkt mit der $x$-Achse zu finden, setzen Sie die $y=0$.
$$
\log_2(x-2)=1 \quad\Longleftrightarrow\quad x-2=2^1 \quad\Longleftrightarrow\quad x=4.
$$

::grafico{f="log(x-2)/log(2)-1" xmin=0 xmax=8 ymin=-4 ymax=2.5 asintoti="x=2" punti="3,-1;4,0" titolo="Die Asymptote ist $x=2$, der Schnittpunkt mit der waagerechten Achse ist $(4,0)$"}

:::

::::teorema{titolo="Warum Logarithmus die Monotonie des Expentials bewahrt"}
Sia $0<u<v$ und $a>0$ mit $a\ne1$. Wenn $a>1$, dann $\log_a u<\log_a v$. Wenn $0<a<1$, dann $\log_a u>\log_a v$.

:::dimostrazione
Schreiben Sie $u=a^p$ und $v=a^q$. Wenn $a>1$, die Bedingung $p\geq q$ würde geben $a^p\geq a^q$, im Widerspruch zu $u<v$, so $p<q$. Wenn $0<a<1$, die Bedingung $p\leq q$ würde $a^p\geq a^q$ geben, weil die exponentielle ist abnehmend. Daher $p>q$. Die Zahlen $p$ und $q$ sind genau $\log_a u$ und $\log_a v$.
:::
::::

:::esempio{titolo="Veränderungskurs mit abnehmendem Thema"}
Betrachten wir $g(x)=\log_{\frac12}(4-x)$ für $x<4$. Sowohl $x_1<x_2<4$. Die Subtraktion der Eingänge von $4$ ergibt $4-x_1>4-x_2>0$. Der Logarithmus Basis-$\dfrac12$ kehrt den Vergleich wieder um, so
$$
\log_{\frac12}(4-x_1)<\log_{\frac12}(4-x_2).
$$
Die Zusammensetzung nimmt daher zu. Die Null liegt bei $x=3$, seit $4-3=1$. Da $x$ von links $4$ nähert, nähert sich das Argument Null durch positive Werte und der Logarithmus steigt ohne Bindung. Die Asymptote befindet sich somit auf der rechten Seite der Domain, bei $x=4$.

::grafico{f="log(4-x)/log(0.5)" xmin=-0.5 xmax=4.8 ymin=-3 ymax=3.8 asintoti="x=4" punti="2,-1;3,0,pieno,P;3.5,1" legenda="\log_{\frac12}(4-x)" titolo="Die Kurve steigt im gesamten Definitionsbereich und nähert sich der Geraden $x=4$ von links"}

:::

## Gleichungen

:::teorema{#equazioni titolo="Gleichheit in der gemeinsamen Domain"}
Sowohl $a>0$ mit $a\ne1$. Da der Logarithmus **eins zu eins** ist, ist an jedem Punkt, an dem $f(x)$ und $g(x)$ positiv sind, $\log_a f(x)=\log_a g(x)$ gleich $f(x)=g(x)$. Wenn die rechte Seite eine reelle Zahl $k$ ist, können wir sie als $k=\log_a(a^k)$ schreiben oder die Definition direkt anwenden. In jedem Fall erhalten wir $f(x)=a^k$ und das Argument muss in der Domäne liegen.
:::

:::esempio{titolo="Zwei Kandidaten, eine Lösung"}
Betrachten Sie $\ln(x-1)+\ln(x+1)=\ln8$. Die Bedingungen $x-1>0$ und $x+1>0$ geben $x>1$. In diesem Intervall gilt das Produktrecht.
$$
\begin{aligned}
\ln\bigl((x-1)(x+1)\bigr)&=\ln8\\[4pt]
(x-1)(x+1)&=8\\[4pt]
x^2&=9.
\end{aligned}
$$
Die Wurzeln der letzten Gleichung sind $-3$ und $3$. Die erste liegt außerhalb der Domäne, weil es beide Argumente negativ macht. Bei $x=3$ sind die Argumente $2$ und $4$, mit Produkt $8$, also ist die Lösung $3$.
:::

:::esempio{titolo="Eine quadratische Gleichung im Logarithmus"}
In $(\log_2 x)^2-\log_2 x-2=0$ erscheint das Unbekannte durch denselben Ausdruck $\log_2 x$. Für $x>0$ steht es $u=\log_2 x$. Da der Bereich des Logarithmus $\mathbb R$ beträgt, entspricht jede für $u$ gefundene Wurzel einem zulässigen Wert von $x$.
$$
\begin{aligned}
u^2-u-2&=(u-2)(u+1)=0,\\[4pt]
u=2 &\Longrightarrow x=2^2=4,\\[4pt]
u=-1 &\Longrightarrow x=2^{-1}=\frac12.
\end{aligned}
$$
Beide Werte von $x$ sind positiv. Bei Basis $2$ entsprechen negative Wurzeln für $u$ Argumenten zwischen $0$ und $1$.
:::

:::esempio{titolo="Gleichung mit verschiedenen Basen"}
In Gleichung $\log_9x+\log_3x=3$ ist die Domäne $x>0$. Da $9=3^2$ ist es praktisch, den ersten Logarithmus zur Basis der Sekunde auszudrücken.
$$
\begin{aligned}
\log_9 x&=\frac{\log_3 x}{\log_3 9}=\frac12\log_3x,\\[4pt]
\frac12\log_3x+\log_3x&=\frac32\log_3x=3,\\[4pt]
\log_3x&=2,\qquad x=9 .
\end{aligned}
$$
Die beiden Anfangs-Sachen sind $\log_9 9=1$ und $\log_3 9=2$ wert. Also überprüft ihre Summe die Gleichung. Die Produktformel der Logarithmen gilt erst, nachdem die Addenden auf derselben Basis geschrieben wurden.
:::

:::esempio{titolo="Ein Parameter bestimmt die Anzahl der Lösungen"}
In $\ln(x^2+1)=k$ ist das Argument für jede $x$ positiv. Die rechte Seite gibt die Höhe der horizontalen Geraden zum Vergleich mit dem Graphen an. in exponentieller Form,
$$
x^2+1=e^k
\quad\Longleftrightarrow\quad
x^2=e^k-1 .
$$
- Wenn $k<0$, das zweite Mitglied negativ ist, dann ist die Gerade unterhalb des Diagramms und die Gleichung ist unmöglich.
- Wenn $k=0$, die rechte Seite Null und die einzige Lösung $x=0$ ist.
- Wenn $k>0$, die beiden Lösungen sind $-\sqrt{e^k-1}$ und $\sqrt{e^k-1}$.

Bei $k=\ln 2$ beispielsweise ist die rechte Seite $1$ und die erforderliche Höhe bei $-1$ und $1$. Die Symmetrie ergibt sich aus $( -x)^2=x^2$.

::grafico{f="log(x^2+1);log(2)" xmin=-3 xmax=3 ymin=-0.45 ymax=2.6 punti="-1,0.69314718;0,0;1,0.69314718" legenda="\ln(x^2+1);\ln 2" titolo="Die Gerade auf Höhe $\ln 2$ schneidet die Kurve bei den entgegengesetzten Abszissen $-1$ und $1$"}

:::

## Ungleichungen

:::teorema{#disequazioni titolo="Die Ungleichungsrichtung hängt von der Basis ab"}
Vergleichen Sie auf der **common domain** die Argumente mit der Monotonizität des Logarithmus.

- Wenn $a>1$, dann $\log_a f(x)<\log_a g(x)$ impliziert $f(x)<g(x)$ und die umgekehrte hält.
- Wenn $0<a<1$, dann $\log_a f(x)<\log_a g(x)$ impliziert $f(x)>g(x)$ und die umgekehrte hält.

Die gleiche Argumentation gilt für $\leq$, $\geq$ und $>$. Mit einer konstanten rechten Seite $k$ vergleichen Sie das Argument mit $a^k$.
:::

:::esempio{titolo="Wachsende Basis und Domäne"}
In $\log_2(x-1)\leq3$, schreiben Sie $3=\log_2 8$. Da der Logarithmus zur Basis $2$ steigt, muss $x-1$ maximal $8$ betragen. Kombinieren Sie diese Bedingung mit der Positivität des Arguments.
$$
\begin{cases}
x-1>0,\\
x-1\leq8
\end{cases}
\Longleftrightarrow
1<x\leq9.
$$
Der Endpunkt $9$ ist enthalten, da Gleichheit erlaubt ist. A $x=1$ wird das Argument aufgehoben, so dass der linke Extrem ist ausgeschlossen.
:::

:::esempio{titolo="Absteigende Grundlage und Vergleich von zwei Argumenten"}
Sowohl $\log_{\frac12}(x+1)<\log_{\frac12}(2x-1)$. Die gemeinsame Domäne gibt $x>\dfrac12$. Die Basis liegt zwischen $0$ und $1$, so dass der kleinere Logarithmuswert dem größeren Argument entspricht.
$$
\begin{aligned}
x+1 &> 2x-1\\
x &<2.
\end{aligned}
$$
Das ergibt $\dfrac12<x<2$. Die Grafik bestätigt, dass die erste Kurve unterhalb der zweiten bis zu ihrem Schnittpunkt $(2,\log_{\frac12}3)$ liegt.

::grafico{f="log(x+1)/log(0.5);log(2*x-1)/log(0.5)" xmin=0 xmax=4 ymin=-3.5 ymax=3 asintoti="x=0.5" punti="2,-1.5849625,pieno,P" legenda="\log_{\frac12}(x+1);\log_{\frac12}(2x-1)" titolo="Links von $P$ liegt die Kurve von $\log_{\frac12}(x+1)$ im gemeinsamen Definitionsbereich tiefer"}

:::

:::esempio{titolo="Die Ungleichungsrichtung ändert sich an den beiden Seiten der Basis eins"}
In der Ungleichung $\log_{x+1}4\geq2$ hängt die Basis von $x$ ab. Sie muß $x+1>0$ und $x+1\ne1$, also $x>-1$ und $x\ne0$ erfüllen. In diesen Intervallen $2=\log_{x+1}\bigl((x+1)^2\bigr)$. Die Richtung des Vergleichs zwischen $4$ und $(x+1)^2$ hängt von der Basis ab.

- Für $x>0$ übersteigt die Basis $1$ und der Vergleich ergibt $4\geq(x+1)^2$. Da $x+1>0$ ergibt sich daraus $x+1\leq2$ und damit $0<x\leq1$.
- Für $-1<x<0$ ist die Basis weniger als $1$ und der Vergleich ergibt $4\leq(x+1)^2$. Während dieses Intervalls $(x+1)^2<1$ gibt es keine Lösungen.

Die Lösungsmenge ist $(0,1]$. Bei $x=1$ ist die Basis $2$ und $\log_2 4=2$, also ist der letzte Endpunkt enthalten.
:::

:::esempio{titolo="Eine Disgleichung mit zwei Ebenengrenzen lösen"}
Um wo zu finden $-1\leq\log_2(x+2)<2$, schreiben Sie die beiden Ebenen als $\log_2(\frac12)$ und $\log_2 4$. Da der Logarithmus zunimmt, bleiben die Vergleiche zwischen den Argumenten in derselben Richtung.
$$
\frac12\leq x+2<4
\quad\Longleftrightarrow\quad
-\frac32\leq x<2.
$$
Das Argument ist während des gesamten resultierenden Intervalls positiv, da es mindestens $\dfrac12$ ist. Der linke Endpunkt gibt Gleichheit an der unteren Grenze. Der rechte Endpunkt hat die Höhe $2$ und bleibt ausgeschlossen. Wenn das Thema eine positive Untergrenze aufweist, kann der Domainzustand daher bereits durch das Ergebnis erfüllt werden.

::grafico{f="log(x+2)/log(2);-1;2" xmin=-2.5 xmax=4 ymin=-3 ymax=3 punti="-1.5,-1,pieno,A;2,2,vuoto,B" segmenti="-1.5,-1,-1.5,0;2,0,2,2" asintoti="x=-2" legenda="\log_2(x+2);-1;2" titolo="Auf dem Abschnitt von $A$ einschließlich bis $B$ ausschließlich liegt die Höhe zwischen den beiden vorgegebenen Werten"}

:::

## Schwellenwerte und logarithmische Skalen

:::esempio{#modelli titolo="Echtzeit und erste Beobachtung"}
Eine Population wird von $N(t)=100\cdot2^t$ mal $t\ge0$ beschrieben, wo $t$ Zeit in Stunden ist. Um die genaue Zeit zu finden, zu der sie $500$ erreicht, dividieren Sie durch den Anfangswert $100$.
$$
\begin{aligned}
2^t&=5,\\[4pt]
t&=\log_2 5=\frac{\ln 5}{\ln 2}\approx 2{,}322.
\end{aligned}
$$
Wenn Beobachtungen nur zu ganzen Stunden auftreten, suchen wir nach der kleinsten ganzen Zahl befriedigend $100\cdot2^t\ge500$. Da $N(2)=400$ und $N(3)=800$ erfolgt die erste Beobachtung am oder über dem Schwellenwert nach $3$ Stunden. Der Vergleich kann auch ohne Annäherung des Logarithmus erfolgen, da $2^2<5<2^3$.
:::

:::esempio{titolo="Ein Unterschied auf einer logarithmischen Skala"}
Auf einer Skala, die von $L=10\log_{10}\dfrac{I}{I_0}$ beschrieben wird, ist der Wert $I>0$ die gemessene Intensität und $I_0>0$ die übliche Bezugsintensität für alle Messungen. Wenn die Intensitäten $I_1$ und $I_2$ sind, hängt der Unterschied zwischen den Ebenen von ihrem Verhältnis ab.
$$
\begin{aligned}
L_2-L_1
 &=10\left(\log_{10}\frac{I_2}{I_0}
           -\log_{10}\frac{I_1}{I_0}\right)\\[6pt]
 &=10\log_{10}\frac{I_2}{I_1}.
\end{aligned}
$$
Wenn die Intensität mit $100$ multipliziert wird, steigt das Niveau um $10\log_{10}100=20$. Um die Argumentation zu ändern, entspricht ein Rückgang um $10$ Einheiten in der Ebene einem Faktor von $10^{-1}=\dfrac1{10}$ in der Intensität.
:::

:::osservazione{titolo="Eine Schwelle in einem abnehmenden Modell"}
Für eine Menge, die sich jede Stunde halbiert, entspricht das Modell $Q(t)=80\left(\dfrac12\right)^t$ $10$ genau bei $t=3$. Die Bedingung $Q(t)<10$ erfordert stattdessen $t>3$. Da die Basis weniger als $1$ ist, treten zu späteren Zeiten Werte unterhalb der Schwelle auf. Wenn Beobachtungen zu ganzen Stunden stattfinden, gibt Stunde $3$ immer noch $10$ und die erste Qualifying-Beobachtung ist in Stunde vier.
:::

:::esempio{titolo="Wartezeit mit Hintergrundwert"}
Ein Display beginnt mit einer Helligkeit von $50$ Einheiten. Das Modell $L(t)=2+48\left(\dfrac12\right)^{\frac t4}$ mit $t$ in Stunden beschreibt einen variablen Beitrag, der alle vier Stunden halbiert und eine Hintergrundhelligkeit von $2$ aufweist. Wir suchen den ersten Moment, wenn der Wert höchstens $8$ ist. Subtrahieren Sie den Hintergrund, bevor Sie durch die ursprüngliche Variable Beitrag teilen.
$$
\begin{aligned}
L(t)\leq 8
 &\quad\Longleftrightarrow\quad
 \left(\frac12\right)^{\frac t4}\leq \frac{8-2}{48} \\[4pt]
 &\quad\Longleftrightarrow\quad
 \left(\frac12\right)^{\frac t4}\leq \left(\frac12\right)^3\\[4pt]
 &\quad\Longleftrightarrow\quad t\geq 12.
\end{aligned}
$$
Der letzte Vergleich kehrt die Richtung um, da die Basis weniger als $1$ ist. Bei $t=12$ ist der Wert $2+48\cdot\dfrac18=8$, also ist der erste Qualifying-Instant die zwölfte Stunde. Eine Schwelle, die dem Fonds $2$ entspricht, würde bedeuten, dass die Exponentialquote Null wäre. Das Modell nähert sich dieser Ebene und bleibt zu jeder endlichen Zeit über ihr.

::grafico{f="2+48*0.5^(x/4);8" xmin=-0.5 xmax=22 ymin=-1 ymax=53 nomi="t,L" asintoti="y=2" punti="0,50;8,14;12,8,pieno,P;16,5" segmenti="12,0,12,8" legenda="2+48\left(\frac12\right)^{\frac{t}{4}};8" titolo="Der Wert erreicht die Schwelle $8$ bei $P$ und nähert sich dem Grundwert $2$"}

:::

::::teorema{titolo="Erste vollständige Beobachtung einer steigenden Schwelle"}
Sia $N_0>0$, $a>1$ und $S>N_0$. Im Modell $N(t)=N_0a^t$ mit $t\geq0$ ist die genaue Zeit bis $S$ zu erreichen $\tau=\log_a\dfrac{S}{N_0}$. Wenn Beobachtungen nur zu ganzzahligen Zeiten auftreten, ist die erste mit $N(t)\geq S$ $\lceil\tau\rceil$, die kleinste ganze Zahl größer oder gleich $\tau$. Die erste mit $N(t)>S$ ist $\lfloor\tau\rfloor+1$, wo $\lfloor\tau\rfloor$ die größte ganze Zahl kleiner oder gleich $\tau$ ist.

:::dimostrazione
Da $a$ $1$ übersteigt, wird unter der Annahme des Logarithmus des Verhältnisses $N_0a^t\geq S$ in $t\geq\tau$ verwandelt. Mit einem strengen Vergleich wird dies $t>\tau$. Wählen Sie in jedem Fall die erste erlaubte Ganzzahl. Wenn $\tau$ eine Ganzzahl ist, erlaubt die erste Ungleichung $\tau$ selbst, während die zweite die nächste Ganzzahl benötigt. Wenn $\tau$ keine Ganzzahl ist, geben beide die gleiche erste Beobachtung an.
:::
::::
