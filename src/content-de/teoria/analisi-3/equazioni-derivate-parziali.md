---
titolo: "Partielle Differentialgleichungen"
sommario: "Klassifikation, Charakteristiken, Trennung der Variablen, Wärmeleitungs-, Wellen- und Laplace-Gleichung sowie schwache Formulierung."
---

## Gleichungen und Anfangs- und Randdaten

:::definizione{#classificazione titolo="Partielle Differentialgleichung"}
Eine Gleichung für partielle Ableitungen bindet eine Funktion mehrerer Variablen und ihre Ableitungen. Es ist linear, wenn die Seite, die das Unbekannte enthält, eine lineare Kombination der Funktion und ihrer Ableitungen ist, mit angegebenen Koeffizienten, abhängig von den unabhängigen Variablen. In zwei Variablen ist der Hauptteil
$$
A u_{xx}+2B u_{xy}+C u_{yy}
$$
ist elliptisch, wenn $B^2-AC<0$, parabolica, wenn es Null ist und die Hauptmatrix hat Rang ein, und hyperbolica, wenn es positiv ist. Die Einstufung erfolgt nach Punkten. Wo $A=B=C=0$ alle Bedingungen der zweiten Ordnung versagen. Laplace ist elliptisch, die Hitze ist parabolic und die Wellen sind hyperbolic.

Der Typ wird durch den Hauptteil, d. h. durch die Koeffizienten der Ableitungen mit der höchsten Ordnung bestimmt. Um ein Problem zu formulieren, muss man auch die Definitionsmenge und die Bedingungen angeben. In einem Intervall erfordert die Wellengleichung mit festen Endpunkten sowohl eine anfängliche Verschiebung als auch eine initiale Geschwindigkeit. Die Wärmegleichung mit vorgeschriebenen Endpunkttemperaturen erfordert eine anfängliche Temperaturverteilung. Die beiden Gleichungen haben unterschiedliche Reihenfolgen in der Zeit.
:::

:::esempio{titolo="Klassifikation bei einer gemischten Ableitung"}
Für $u_{xx}+4u_{xy}+u_{yy}=0$ beträgt der Koeffizient des gemischten Ableitung $2B$, also $B=2$. Daraus folgt, dass $B^2-AC=4-1=3>0$ und die Gleichung ist hyperbolisch. Die symmetrische Matrix des Hauptteils ist
$$
M=\begin{pmatrix}1&2\\2&1\end{pmatrix}.
$$
Die Vektoren $(1,1)$ und $(1,-1)$ sind Eigenvektoren mit Eigenwerten $3$ und $-1$. Jeder Eigenvektor gibt die Richtung einer neuen Achse an. Die Änderung der Achsen ist orthogonal und bewahrt Längen. Stellen Sie die neuen Koordinaten $\xi=\dfrac{x+y}{\sqrt2}$ und $\eta=\dfrac{x-y}{\sqrt2}$ vor und schreiben Sie $v$ für die Funktion in diesen Koordinaten. Die Anwendung der Kette Regel wird erreicht
$$
u_{xx}+4u_{xy}+u_{yy}=3v_{\xi\xi}-v_{\eta\eta}.
$$
Die transformierte Gleichung hat eine zweite Ableitung mit einem positiven und eine mit einem negativen Koeffizienten. Das Unterscheidungskriterium erkennt den gleichen Unterschied in den Vorzeichen, da $\det M=AC-B^2$ das Produkt der Eigenwerte ist.

::grafico{uguale=1 nomi="x,y" xmin=-2.4 xmax=2.4 ymin=-2.4 ymax=2.4 vettori="0,0,1.6,1.6,λ=3;0,0,1.6,-1.6,λ=−1" titolo="Im Beispiel mit gemischter Ableitung sind die Diagonalen die Hauptachsen. Entlang der ersten Diagonalen ist die quadratische Form positiv, entlang der zweiten negativ."}

:::

:::osservazione
Die Klassifizierung ist lokal, wenn die Koeffizienten von der Position abhängen. Für $u_{xx}+x u_{yy}=0$ beträgt der Diskriminant $-x$. Die Gleichung ist elliptisch für $x>0$, hyperbolisch für $x<0$ und parabolisch im lokalen Sinne auf der Linie $x=0$, wo der Hauptteil Rang eins hat und die Gleichung den Typ ändert. In der Wärmegleichung ist das erste Mal Ableitung notwendig, auch wenn es nicht in der Matrix der zweiten Ableitungen vorkommt. Sie bestimmt die Entwicklung aus den ursprünglichen Daten.
:::

:::esempio{titolo="Ein Operator in Evolutionsform"}
Für die Wärmegleichung in den Variablen $x$ und $t$ enthält der Hauptteil von $u_t-\kappa u_{xx}=0$ nur das zweite räumliche Ableitung. Sein Diskriminant ist Null und sein Rang ist eins. Der Term $u_t$ bestimmt, wie sich die Funktion in der Zeit verändert. Zum Beispiel, auf dem Segment $(0,\pi)$ Profil $\sin x$ abgeleitete zweite gleich $-\sin x$. Ist die Lösung das Produkt dieses Profils und eine Funktion der Zeit, so ist die Ableitung dieser zeitabhängigen Funktion proportional zu ihrem Wert. Die ersten Daten bestimmen die Konstante der Integration in die resultierende First-Order-Gleichung. Für die Wellengleichung gibt dieselbe Prozedur eine Gleichung zweiter Ordnung an, so dass die beiden Anfangsbedingungen zwei Konstanten bestimmen.
:::

## Charakteristiken und Transport

::::teorema{#trasporto titolo="Transportgleichung"}
Auf der reellen Linie, für $u_t+c u_x=0$ mit konstanter Geschwindigkeit $c\in\mathbb R$ und Ausgangszustand $u(0,x)=f(x)$, mit $f\in C^1(\mathbb R)$, ist die Lösung
$$
u(t,x)=f(x-ct).
$$
Entlang der Linie, die $(0,x-ct)$ bis $(t,x)$ verbindet, kann der Endwert aus den ursprünglichen Daten berechnet werden.

::grafico{nomi="x,t" xmin=-3 xmax=6 ymin=0 ymax=3.2 linee="-2,0 4,3;0,0 6,3;2,0 6,2" punti="0,0,pieno;4,2,pieno" segmenti="4,0,4,2" titolo="Die Charakteristiken für $c=2$ sind parallele Geraden. Um $u(2,4)$ zu bestimmen, folgt man der Geraden bis $t=0$ und liest dort den Anfangswert bei $x_0=0$ ab."}

Wenn die Quelle $g$ und ihre Ableitung $\partial_x g$ stetig sind, hat die Gleichung $u_t+cu_x=g(t,x)$ die klassische Lösung
$$
u(t,x)=f(x-ct)+\int_0^t g(s,x-c(t-s))\,ds.
$$
Um beide Formeln zu beweisen, integrieren Sie die Gleichung entlang der gleichen Linie, die für die Quelle an jedem Punkt.

:::dimostrazione
Fixieren Sie den Endpunkt $(t,x)$ und schreiben Sie $s$ für die Zeitvariable entlang des Pfades. Die räumliche Koordinaten des Pfades sind $x(s)=x-c(t-s)$, also $x'(s)=c$. Die Kettenregel identifiziert die Ableitung von $s\mapsto u(s,x(s))$ mit der linken Seite der Gleichung. Wenn es keine Quelle gibt, ist die Ableitung gleich Null und der Wert konstant. Mit einer Quelle entspricht die Ableitung $g(s,x(s))$. Die Integration zwischen $0$ und $t$ gibt die Formel an, wobei der Anfangswert an der Stelle mit räumlicher Koordinaten $x-ct$ bewertet wird.

Jede klassische Lösung erfüllt diese Formel, so dass sie auch Eindeutigkeit beweist. Die Annahmen auf $g$ und $\partial_x g$ stellen für die Existenz sicher, dass das Integral über stetige erste Ableitungen verfügt. Die Zeit-Ableitung gibt den oberen Endpunkt Term $g(t,x)$ und ein Integral, in dem $-c$ multipliziert $\partial_x g$. Der Term $cu_x$ enthält das gleiche Integral mit dem gegenüberliegenden Vorzeichen. Ihre Summe gibt die Quelle, und der Wert bei $t=0$ stimmt mit $f$ überein.
:::
::::

:::esempio{titolo="Beitrag des Quellterms entlang einer Charakteristik"}
Sowohl $u_t+2u_x=x$ als auch $u(0,x)=0$. Um $u(t,x)$ zu berechnen, folgen Sie der charakteristischen Endung an dem angegebenen Punkt rückwärts. Zur Zeit $s$ beträgt seine Abszisseziierung $x-2(t-s)$, also nimmt die Quelle den Wert $x-2t+2s$ entlang des Pfads an. Integration gibt
$$
u(t,x)=\int_0^t(x-2t+2s)\,ds=tx-t^2.
$$
Tatsächlich $u_t=x-2t$ und $2u_x=2t$, also ist ihre Summe $x$. Nur den Endwert der Quelle im gesamten Integral zu verwenden, würde $tx$ geben, was die Gleichung nicht erfüllt.
:::

:::esempio{titolo="Verschiebung des gaußförmigen Anfangsprofils"}
Für Geschwindigkeit $c=2$ und Ausgangsdaten $f(x)=e^{-x^2}$ beträgt die Lösung ohne Quelle $e^{-(x-2t)^2}$. Das Profil hat immer den maximalen Wert eins, wo $x-2t=0$ erreicht. Bei den Punkten $x=2t\pm d$ einen Abstand $d$ vom Maximum, sein Wert ist $e^{-d^2}$ zu jeder Zeit. So ändert das Profil die Position und behält dabei seine Höhe und Breite.

::grafico{f="exp(-x^2);exp(-(x-2)^2);exp(-(x-4)^2)" nomi="x,u" xmin=-2 xmax=6 ymin=0 ymax=1.17 punti="0,1,pieno;2,1,pieno;4,1,pieno" legenda="u(0,x);u(1,x);u(2,x)" titolo="Beim Transport ohne Quellterm mit Geschwindigkeit $2$ liegt das Maximum des gaußförmigen Anfangsprofils bei $x=0$, $x=2$ und $x=4$ zu den Zeiten $0$, $1$ bzw. $2$. Die Form des Profils bleibt erhalten."}

:::

:::osservazione
Auf der Halbgerade $x>0$ mit Geschwindigkeit $c>0$ erreicht eine nach hinten zurückgeführte Kennlinie $t=0$ erst, wenn $x\ge ct$ erreicht ist. Ansonsten erreicht sie $x=0$ zum Zeitpunkt $t-\dfrac xc$. In letzterem Fall wird sein Wert aus den vorgeschriebenen Zuflussgrenzendaten abgelesen. Wenn die Anfangsdaten $f$ und die Zulaufdaten $h$ sind, sind die beiden Zweige der Lösung $f(x-ct)$ bzw. $h(t-\dfrac xc)$. Die Stetigkeit über die Linie $x=ct$ erfordert $f(0)=h(0)$. Stetige erste Ableitungen über die Linie erfordern auch $h'(0)=-c f'(0)$, da die Zeit Ableitungen der beiden Zweige gibt es $-c f'(0)$ und $h'(0)$. Erste und wertekonforme Grenzdaten können daher eine stetige Lösung mit unstetigen Ableitungen erzeugen. Die Richtung der Merkmale bestimmt, wo Daten angegeben werden müssen.
:::

:::attenzione
Die an einer Abflussgrenze vorgeschriebenen Daten würden eine zusätzliche Bedingung für die Werte, die aus dem Innenraum kommen, darstellen. Auf der positiven Halbgerade, bei Geschwindigkeit $c=-1$, kommt die charakteristische Endung bei $(t,x)$ vom Punkt mit räumlicher Koordinaten $x+t$. Die ersten Daten bestimmen daher $u(t,x)=f(x+t)$ bis zum Rand. Die Spur bei $x=0$ ist $f(t)$ und jeder vorgeschriebene Grenzwert muss mit ihm übereinstimmen. Bei den ersten Daten $f(x)=x$ ist die Spur $t$, obwohl das Anfangsprofil am Rand verschwindet.
:::

## Trennung der Variablen

:::definizione{#separazione titolo="Eigenfunktionen und Randbedingungen"}
Um Lösungen für eine homogene lineare Gleichung zu suchen, Satz $u(t,x)=T(t)X(x)$. Im Intervall $(0,L)$ mit homogenen Dirichlet-Bedingungen ist das räumliche Problem
$$
-X''=\lambda X,\qquad X(0)=X(L)=0.
$$
Die Lösungen nicht Null entsprechen $\lambda_n=\left(\dfrac{n\pi}L\right)^2$ und $X_n(x)=\sin\left(\dfrac{n\pi x}L\right)$, mit $n\ge1$. Für $\lambda\le0$ erzwingen die Bedingungen die Nulllösung, für $\lambda>0$ setzen sie $\sqrt\lambda L=n\pi$ auf.

Erweitern Sie die ursprünglichen Daten auf dieser Grundlage, mit Koeffizienten $b_n=\dfrac2L\int_0^L f(x)\sin\left(\dfrac{n\pi x}L\right)\,dx$. Für Daten in $L^2$ konvergiert die Erweiterung in dieser Norm. Die terminologische Differenzierung erfordert weitere Grenzwerte der Koeffizienten.
:::

:::osservazione
Multiplikation $-X''=\lambda X$ für $\overline X$ und durch $0$ zu $L$, der Term an der Kante verschwindet, weil $X$ Sie ist extrem null. Bleib hier
$$
\int_0^L |X'|^2\,dx=\lambda\int_0^L |X|^2\,dx.
$$
Wenn $X$ nicht Null ist, ist das Integral von $|X'|^2$ positiv, weil eine konstante Lösung, die beide Randbedingungen erfüllt, verschwinden müsste. Also gilt $\lambda>0$. Wir können daher die Gleichung mit Sinus und Kosinus lösen. Der Zustand bei Null beseitigt den Kosinus. Der Zustand bei $L$ wählt die Frequenzen, für die der Sinus dort auch verschwindet.

::grafico{f="sin(pi*x)+0*sqrt(x*(1-x));sin(2*pi*x)+0*sqrt(x*(1-x));sin(3*pi*x)+0*sqrt(x*(1-x))" nomi="x,X" xmin=0 xmax=1 ymin=-1.22 ymax=1.22 punti="0,0,pieno;1,0,pieno" legenda="\sin(\pi x);\sin(2\pi x);\sin(3\pi x)" titolo="Auf $[0,1]$ verschwinden die ersten drei Dirichlet-Eigenfunktionen an beiden Randpunkten. Sie haben der Reihe nach null, einen und zwei innere Knotenpunkte."}

:::

:::esempio{titolo="Inhomogene Randbedingungen"}
Für die Wärmegleichung $(0,L)$ mit festen Temperaturen $A$ links und $B$ rechts, $w=u-p$, wo $p(x)=A+(B-A)\dfrac{x}{L}$. Das Profil $p$ hat eine verschwindende zweite Ableitung und erfüllt beide Randbedingungen. $w$ erfüllt somit dieselbe Gleichung mit homogenen Randbedingungen und Ausgangsdaten $f-p$. Nach der Erweiterung $f-p$ in einer Sinus-Reihe, fügen Sie $p$ zurück. Die Trennung von Variablen muss auf die angepassten Daten angewendet werden, da jeder Sinus an den Endpunkten verschwindet und eine Summe regulärer Wärmemodi diesen Wert behält.
:::

:::esempio{titolo="Eigenfunktionen mit verschwindender Ableitung an den Rändern"}
Sind die Extreme des Segments isoliert, sind $X'(0)=X'(L)=0$ homogene Bedingungen. Für $\lambda>0$, indem $X$ als Summe von Sinus und Kosinus, der Zustand in Null beseitigt den Sinus. Die Kosino-Ableitung muss dann in $L$ abgesagt werden, so dass die positiven Frequenzen $\dfrac{n\pi}{L}$ mit $n\ge1$ bleiben. Es ist auch $\lambda=0$. In diesem Fall $X''=0$ und die Einschränkungen zwingen nichts, die Funktionen bleiben. Für $\lambda<0$ schließt die vollständige Identität, die durch Integration von Teilen mit dem Ende an der Nullkante von $X'=0$, ohne Nulllösungen erzielt wird. Die konstante Art hat konstanten zeitlichen Faktor in der Wärmegleichung. Dieser Weg stellt den ursprünglichen Durchschnitt dar, der erhalten bleibt, weil der Fluss durch beide Extreme null ist.
:::

## Wärmeleitungsgleichung

::::teorema{#calore titolo="Wärmeleitung auf einer Strecke"}
Für $u_t=\kappa u_{xx}$ mit $\kappa>0$, $0<x<L$, $u(t,0)=u(t,L)=0$ und $u(0,x)=f(x)$ ist die Lösung für $f\in L^2(0,L)$
$$
u(t,x)=\sum_{n=1}^{\infty}b_n
e^{-\kappa\left(\frac{n\pi}L\right)^2t}
\sin\left(\frac{n\pi x}L\right).
$$
Die Reihe konvergiert mit den Ausgangsdaten in $L^2$ als $t\downarrow0$ und ist glatt für $t>0$. Jeder Modus erfüllt $T_n'=-\kappa\lambda_nT_n$ und zerfällt daher exponentiell. Für $L=\pi$ und $f=\sin(2x)$ erhalten wir $e^{-4\kappa t}\sin(2x)$.

Für eine echte klassische Lösung ausreichend regulär bis zu den Endpunkten, Integration durch Teile gibt
$$
\frac d{dt}\frac12\int_0^L u^2\,dx
=-\kappa\int_0^L u_x^2\,dx.
$$
Die Energie steigt nicht. Die Anwendung der Identität auf die Differenz zweier Lösungen mit den gleichen Daten gibt Eindeutigkeit in der Klasse der Lösungen, für die die Energieidentität hält und die ursprünglichen Daten in der Norm erreicht werden.

:::dimostrazione
Die Trennung von Variablen verwandelt die Gleichung in eine Folge von skalaren Problemen. Die Orthogonalität der Sinuse bestimmt den anfänglichen Koeffizienten für jedes Problem. Zu jeder streng positiven Zeit multipliziert das Exponential die Fourier-Koeffizienten um einen Faktor, der schneller zerfällt als jede inverse Kraft des Index. Die Koeffizienten der ursprünglichen Daten sind beschränkt, weil ihre Quadrate summierbar sind. Jedes räumliche oder zeitliche Ableitung führt höchstens eine Macht des Index ein. Somit konvergiert sich die resultierende Reihe für die unten durch eine positive Konstante beschränkten Zeiten gleichmäßig und die Gleichung kann per Term überprüft werden.

Zur Überprüfung der Anfangsbedingung ist die Quadratnorm der Differenz zwischen Lösung und Daten die Summe der Quadratgrößen der Differenzkoeffizienten, multipliziert mit $\dfrac L2$. Jeder Koeffizient neigt zu Null, und seine Größe wird durch die des entsprechenden ursprünglichen Koeffizienten beschränkt. Die Quadratgrößen der ursprünglichen Koeffizienten sind summierbar, so dass die Norm der Differenz auf Null neigt. Für die Energieidentität multiplizieren Sie die Gleichung mit $u$ und integrieren Sie durch Teile im Raum. Der Randterm verschwindet, weil $u$ an beiden Endpunkten Null ist.
:::
::::

:::esempio{titolo="Zwei Eigenmoden und Auswahl der Frequenzen"}
Nach oben $(0,\pi)$ mit $\kappa=1$ und Datum $f(x)=\sin x+\sin(3x)$Die Koeffizienten sind: $b_1=b_3=1$. Die Lösung ist $e^{-t}\sin x+e^{-9t}\sin(3x)$. Nach einer Zeit von $t=\dfrac14$ ist der erste Koeffizient $e^{-\dfrac14}$ und der dritte $e^{-\dfrac94}$. Das Verhältnis zwischen den beiden Breiten beträgt $e^{-2}$. Dieser Unterschied erklärt, warum die dichteren Raumschwankungen früher abnimmt. In Ziffer $x=\dfrac\pi2$ haben die beiden Modi einen entgegengesetzten Ausgangswert. Die Summe an dieser Stelle zur Nullzeit ist also null. Für $t>0$ gilt $e^{-t}-e^{-9t}>0$ Denn die dritte Möglichkeit ist kleiner als die erste. Der Wert in der Mitte ändert sich durch den unterschiedlichen Verfall. Die Nullstellen jeder einzelnen Komponente bleiben fest.

::grafico{f="sin(x)+sin(3*x);exp(-0.25)*sin(x)+exp(-2.25)*sin(3*x);exp(-1)*sin(x)+exp(-9)*sin(3*x)" xmin=0 xmax=3.14159265 ymin=-0.45 ymax=2 nomi="x,u" legenda="u(0,x);u(\frac14,x);u(1,x)" titolo="Für das Anfangsprofil $\sin x+\sin(3x)$ zeigen die Kurven zu den Zeiten $0$, $\dfrac14$ und $1$, wie rasch die dritte Mode abklingt."}

:::

:::osservazione
Die Energie in der Schätzung ist die Hälfte der Quadratnorm der Lösung. Der Grenzfluss trägt nicht zum Ableitung der Energie bei, weil $u$ an den Endpunkten verschwindet. Für die einzelne Frequenz $n$ entspricht die Energie $\dfrac L4 b_n^2 e^{-2\kappa\lambda_n t}$. Die Energiezerfallrate ist doppelt so hoch wie die Zerfallsrate des Moduskoeffizienten.
:::

:::osservazione
Der Zerfall der gesamten Lösung mit Null-Endpunktwerten kann nur mit dem kleinsten Eigenwert geschätzt werden. Jeder Modus erfüllt $e^{-\kappa\lambda_nt}\le e^{-\kappa\lambda_1t}$. Parsevals Identität gibt dann
$$
\|u(t,\cdot)\|_{L^2(0,L)}\le e^{-\kappa\lambda_1t}\|f\|_{L^2(0,L)}.
$$
Ist der erste Koeffizient gleich Null, kann stattdessen der Eigenwert des eigentlich niedrigsten Modus verwendet werden. So beträgt die Rate bei den ersten Daten $\sin(2x)$ zu $(0,\pi)$ in der Schätzung $4\kappa$. Bei isolierten Endpunkten hat der Konstantenmodus Eigenwert Null, so dass die exponentielle Zerfallsschätzung auf den Unterschied zwischen der Lösung und ihrem Mittelwert zutrifft.
:::

## Wellengleichung

::::teorema{#onde titolo="Formel von d’Alembert und Eigenmoden auf einer Strecke"}
Auf der reellen Linie, für $u_{tt}=c^2u_{xx}$ mit $c>0$, $u(0,x)=f(x)$ und $u_t(0,x)=g(x)$, wo $f\in C^2$ und $g\in C^1$,
$$
u(t,x)=\frac{f(x-ct)+f(x+ct)}2+
\frac1{2c}\int_{x-ct}^{x+ct}g(s)\,ds.
$$
Die Formel verwendet die anfängliche Verschiebung, die an zwei Punkten ausgewertet wird und die erste Geschwindigkeit, die zwischen ihnen integriert ist.

::grafico{nomi="x,t" uguale=1 xmin=-4 xmax=4 ymin=0 ymax=3.6 poligoni="-3,0 3,0 0,3" linee="-3,0 0,3 3,0" punti="-3,0,pieno;3,0,pieno;0,3,pieno" titolo="Für $c=1$ hängt die Lösung im Punkt $(x,t)=(0,3)$ von den Werten von $f$ an den beiden Randpunkten $-3$ und $3$ sowie von $g$ auf dem gesamten Intervall $[-3,3]$ ab."}

In einem Intervall mit festen Endpunkten,
$$
u(t,x)=\sum_{n=1}^{\infty}
\left[a_n\cos(\omega_nt)+\frac{g_n}{\omega_n}\sin(\omega_nt)\right]
\sin\left(\frac{n\pi x}L\right),
\quad \omega_n=\frac{cn\pi}L,
$$
wobei $a_n,g_n$ die Fourier-Koeffizienten der Anfangsverlagerung und -geschwindigkeit sind. Für endliche Summen gibt die Formel eine klassische Lösung. Wenn die Ausgangsverlagerung zu $H_0^1(0,L)$ und die Geschwindigkeit zu $L^2(0,L)$ gehört, gibt die Reihe eine Energielösung. Ihre Teilsummen konvergieren in $H_0^1$ und ihre Zeitableitungen konvergieren in $L^2$ gleichmäßig auf jedem kompakten Zeitintervall. Tatsächlich wird die Energie eines Restes der Ausdehnung durch die Summe der ursprünglichen Energien seiner Modi beschränkt, die zu Null durch Parsevals Identität neigt. Die Gleichung hält im schwachen Sinne als Rand der Gleichungen für die Teilsummen.

Die Energie $\dfrac12\int_0^L(u_t^2+c^2u_x^2)\,dx$ ist konstant für echte klassische Lösungen mit festen Endpunkten.

:::dimostrazione
Auf der Linie die charakteristischen Koordinaten $\xi=x-ct$ und $\eta=x+ct$ verwenden. Die Kettenregel gibt $u_{tt}-c^2u_{xx}=-4c^2v_{\xi\eta}$ an, wobei $v$ die Lösung ist, die in den neuen Koordinaten ausgedrückt wird. Da $v_{\xi\eta}=0$ ist die Ableitung in Bezug auf $\xi$ nur von $\xi$ abhängig. Integration ergibt die Summe $F(\xi)+G(\eta)$. Die anfängliche Verschiebung setzt $F+G=f$ voraus. Die Anfangsgeschwindigkeit setzt $-cF'+cG'=g$ voraus. Die beiden Beziehungen für die Ableitungen addieren und subtrahieren ergibt $F'=\dfrac12 f'-\dfrac1{2c}g$ und $G'=\dfrac12 f'+\dfrac1{2c}g$. Wählen Sie den gleichen Ausgangspunkt für die beiden Stammfunktionen von $g$. Die restlichen Konstanten summieren sich auf Null, weil $F+G=f$. Damit bleibt das Integral von $g$ zwischen den beiden charakteristischen Endpunkten.

In einem Intervall erfüllt der Zeitkoeffizient für jeden räumlichen Modus des Eigenwerts $\lambda_n$ die Oszillatorgleichung mit Winkelfrequenz $c\sqrt{\lambda_n}$. Sein Wert und seine Ableitung bei Null bestimmen die Cosin- und Sinusfaktoren. Um die Energiebilanz auf dem Intervall zu erhalten, verwenden Sie die Gleichung und integrieren Sie durch Teile im Raum.
:::
::::

:::esempio{titolo="Beitrag einer Anfangsgeschwindigkeit ungleich null"}
Mit $f=0$, $g(x)=x$ und Ausbreitungsgeschwindigkeit $c>0$, d'Alembert Formel gibt
$$
u(t,x)=\frac{(x+ct)^2-(x-ct)^2}{4c}=xt.
$$
Dieses Ergebnis erfüllt $u_{tt}=c^2u_{xx}$, weil beide zweiten Ableitungen verschwinden. Außerdem $u(0,x)=0$ und $u_t(0,x)=x$. Im Original-Ausdruck ist der Divisor $2c$ für die Breite $2ct$ des Intervalls verantwortlich. Genauer gesagt ist das Integral der Anfangsgeschwindigkeit die Intervallbreite mal ihr Mittelwert, der hier $x$ ist.
:::

:::esempio{titolo="Zwei Profile, die sich in entgegengesetzte Richtungen ausbreiten"}
Für $c=1$, die anfängliche Verschiebung $f(x)=e^{-x^2}$ und die Null-Anfangsgeschwindigkeit ergibt die Formel von d'Alembert den Durchschnitt von $e^{-(x-t)^2}$ und $e^{-(x+t)^2}$. Der erste Gaussian ist mit $t$ und der zweite mit $-t$ zentriert. Mit zunehmendem Zeitverlauf bewegen sich ihre Zentren weiter auseinander und jede Komponente behält ihre Form. Beim Ursprung ergibt sich eine gewichtete Summe von $e^{-t^2}$ und eine Abnahme von $t>0$.

::grafico{f="exp(-x^2);0.5*(exp(-(x-2)^2)+exp(-(x+2)^2))" xmin=-5 xmax=5 ymin=0 ymax=1.16 nomi="x,u" legenda="u(0,x);u(2,x)" titolo="Bei einer Welle mit $c=1$, gaußförmiger Anfangsauslenkung und Anfangsgeschwindigkeit null ist das Profil zur Zeit $2$ der Mittelwert zweier in entgegengesetzte Richtungen verschobener Gaußkurven."}

:::

:::osservazione
Um die Energieerhaltung auf einem Intervall mit festen Endpunkten zu zeigen, leite nach der Zeit ab und integriere $c^2\int u_xu_{xt}\,dx$ partiell nach $x$. Der Randterm verschwindet, denn es gilt $u_t=0$ an den Stellen, an denen $u$ für alle Zeiten null ist. Nach der Wellengleichung hebt das verbleibende Integral den Term $\int u_tu_{tt}\,dx$ auf. Auch beim Durchgang durch die Lage $u=0$ bleibt die Energie erhalten. In diesem Moment steckt die gesamte Energie im Term mit $u_t$.
:::

:::esempio{titolo="Ausbreitung von einem beschränkten Intervall aus"}
Wenn die anfängliche Verschiebung und Geschwindigkeit außerhalb $[-a,a]$ verschwindet, verschwindet die Lösung für $|x|>a+ct$ zum Zeitpunkt $t\ge0$. Tatsächlich liegt das gesamte Intervall $[x-ct,x+ct]$ rechts von $a$, wenn $x>a+ct$, und links von $-a$, wenn $x<-a-ct$. In beiden Regionen verschwinden daher die Verdrängungswerte an den Endpunkten und der Geschwindigkeitsbeitrag. Wenn das Intervall der Träger von $g$ durchschneidet, während kein Endpunkt in des Trägers von $f$ liegt, kann die Anfangsgeschwindigkeit eine nicht Nulllösung erzeugen, obwohl der direkte Beitrag aus der Verschiebung verschwindet.
:::

## Laplace-Gleichung und Dirichlet-Probleme

::::teorema{#laplace-edp titolo="Laplace-Gleichung und Eindeutigkeit"}
Eine Funktion $C^2$ ist harmonisch, wenn $\Delta u=0$. Auf einem beschränkten Bereich hat eine echte harmonische Funktion, die bis zum Rand stetig ist, maximal und minimal über dem Verschluss, der seinem Maximum und Minimum am Rand entspricht. Dieses Prinzip gibt Eindeutigkeit für das Dirichlet-Problem in dieser Funktionsklasse.

Im Rechteck $0<x<\pi$, $0<y<H$, mit dem Grenzwert $\sin(nx)$ an der oberen Kante und Null an den restlichen Kanten, fixieren Sie eine ganze Zahl $n\ge1$. Die Lösung ist:
$$
u(x,y)=\frac{\sinh(ny)}{\sinh(nH)}\sin(nx).
$$
$u_{xx}=-n^2u$, $u_{yy}=n^2u$ und die Grenzwerte stimmen mit den vorgeschriebenen Daten überein. In der Einheitskreisscheibe geben die Grenzdaten $\cos(n\theta)$, mit $n$ einer positiven Ganzzahl, $u(r,\theta)=r^n\cos(n\theta)$ an.

:::dimostrazione
Um das maximale Prinzip zu beweisen, fügen Sie zu $u$ eine kleine quadratische Funktion, die den Laplace-Operator streng positiv macht. In der Dimension $d$ entspricht der Laplace-Operator $u(x)+\varepsilon|x|^2$ $2d\varepsilon$. Bei einem Innenmaximum wären alle reinen Second-Ableitungen nicht positiv, so dass ihre Summe auch nicht positiv wäre. Die gestörte Funktion muss daher ihr Maximum am Rand erreichen. Da die Definitionsmenge beschränkt ist, neigt die Störung gleichmäßig zu Null als $\varepsilon\downarrow0$. Das gibt das maximale Prinzip. Wenden Sie es auf $-u$ an, um das Mindestprinzip zu erhalten. Der Unterschied zwischen zwei Lösungen mit den gleichen Daten verschwindet am Rand, so dass sowohl sein Maximum und sein Minimum Null und die Lösungen zusammenfallen.
:::
::::

:::esempio{titolo="Ausbreitung sinusförmiger Randdaten"}
Im Rechteck wählen homogene Bedingungen an den Seiten die Sinus-Modi aus. Die Daten am oberen Rand wählen den Modus $X(x)=\sin(nx)$. Die elliptische Gleichung ergibt $Y''=n^2Y$. Der Nullwert am unteren Rand wählt $\sinh(ny)$ aus, und der vorgeschriebene Wert an der Spitze bestimmt den Faktor $\dfrac1{\sinh(nH)}$. Wenn zwei Modi an der oberen Kante vorgeschrieben werden, jeder erwirbt seinen eigenen Faktor und ihre Lösungen durch Linearität hinzufügen. Bei festem $0<y<H$ zerfällt das Verhältnis $\dfrac{\sinh(ny)}{\sinh(nH)}$ exponentiell in $n$. Somit beeinflussen hochfrequente Schwingungen, die auf die Oberkante aufgetragen werden, vor allem Punkte in der Nähe dieser Kante.

::grafico{f="sinh(x)/sinh(1);sinh(3*x)/sinh(3)" xmin=0 xmax=1 ymin=0 ymax=1.15 nomi="y,Y" punti="0,0,pieno;1,1,pieno" legenda="\dfrac{\sinh y}{\sinh 1};\dfrac{\sinh(3y)}{\sinh 3}" titolo="Im Rechteck der Höhe $1$ haben die vertikalen Faktoren der ersten und der dritten Mode am oberen Rand beide den Wert $1$. Der Faktor der dritten Mode klingt zum Inneren hin schneller ab."}

:::

:::esempio{titolo="Randwerte mit zwei Frequenzen auf dem Rand einer Kreisscheibe"}
Verschreiben Sie $1+2\cos\theta-\sin(3\theta)$ auf den Kreis. Der konstante Term erstreckt sich als konstante Funktion. In Polarkoordinaten enthält der Laplace-Operator für einen nichtkonstanten Modus die zweite radiale Ableitung, die durch den Radius geteilte erste radiale Ableitung und die durch das Quadrat des Radius geteilte zweite Ableitung nach dem Winkel. Für eine Ordnungsart $n$, die drei Terme mit radialen Faktor $r^n$ stornieren. Für die angegebenen Daten ergibt sich daraus
$$
u(r,\theta)=1+2r\cos\theta-r^3\sin(3\theta).
$$
Der dritte Modus ist auch beim Ursprung regulär, weil $r^3\sin(3\theta)$ der Imaginärteil von $(x+iy)^3$ ist, nämlich $3x^2y-y^3$. Die resultierende Funktion ist harmonisch auf der gesamten Scheibe und nimmt die vorgeschriebenen Werte auf dem Kreis.
:::

## Poisson-Gleichung und schwache Lösungen

:::definizione{#debole titolo="Schwache Ableitung und der Raum H¹"}
$\Omega$ eine offene Teilmenge von $\mathbb R^d$ und $u\in L^1_{\mathrm{loc}}(\Omega)$ sein. Eine Funktion $v\in L^1_{\mathrm{loc}}(\Omega)$ ist die schwache Ableitung $\partial_j u$, wenn
$$
\int_\Omega u\,\partial_j\varphi\,dx=-\int_\Omega v\varphi\,dx
\qquad\text{für alle }\varphi\in C_c^\infty(\Omega).
$$
Raum $H^1(\Omega)$ enthält $L^2$ Funktionen mit allen schwachen ersten Ableitungen in $L^2$; die Standardquadrat ist $\int(|u|^2+|\nabla u|^2)$. Der Raum $H_0^1$ ist die Schließung der glatten Funktionen mit kompaktem Träger in dieser Norm. Für $-\,\Delta u=f$ mit $f\in L^2(\Omega)$ und gegeben null zum Rand, sucht die schwache Formulierung $u\in H_0^1(\Omega)$ so dass
$$
\int_\Omega\nabla u\cdot\nabla v\,dx=\int_\Omega fv\,dx
\qquad \text{für alle }v\in H_0^1(\Omega).
$$
Dies folgt durch Multiplikation der Gleichung mit einer Prüffunktion und Integration durch Teile. Nur erste Ableitungen von $u$ und der Prüffunktion geben die Formulierung ein.
:::

:::esempio{titolo="Eine Funktion mit Knick und schwacher Ableitung"}
Für $u(x)=|x|$ nach $(-1,1)$ Die Integration wird in zwei Abschnitte getrennt und in jeder einzelnen Teilabschnitte integriert. Externe Terme sind für der Träger der Testfunktion ungültig. Die Null-Bedingungen werden aufgehoben, weil die Seitenwerte von $u$ übereinstimmen. Die schwache Ableitung ist $-1$ nach links und $1$ nach rechts und gehört $L^2(-1,1)$. Die Funktion ist also $H^1(-1,1)$. Wiederholt man das Verfahren auf der Ableitung, erhält man einen Beitrag, der auf Null konzentriert ist, das Doppelte der Bewertung der Funktion Nulltest, die nicht durch eine Funktion $L^2$ dargestellt werden kann. Folglich ist $u$ nicht in $H^2(-1,1)$.

::grafico{f="abs(x)" nomi="x,u" xmin=-1 xmax=1 ymin=0 ymax=1.16 punti="0,0,pieno" vettori="-0.85,0.85,-0.45,0.45,−1;0.45,0.45,0.85,0.85,+1" titolo="Die schwache Ableitung von $|x|$ ist links $-1$ und rechts $1$. Da die klassische Ableitung nur in einem einzigen Punkt fehlt, kann die Funktion dennoch zu $H^1$ gehören."}

:::

:::attenzione
Ein Sprung der Seitenwerte erzeugt einen zusätzlichen Term, wenn es in Teile integriert wird. Betrachten Sie auf $(-1,1)$ die Indikatorfunktion des Intervalls $(0,1)$. Sein klassischer Ableitung ist Null auf beiden offenen Intervallen, die durch Null getrennt sind. Für eine Testfunktion erhält man jedoch
$$
-\int_{-1}^{1}\mathbf1_{(0,1)}(x)\varphi'(x)\,dx=\varphi(0).
$$
Diese Bewertung kann nicht das Integral des Produkts von $\varphi$ mit einer Funktion in $L^2(-1,1)$ sein. Wählen Sie Testfunktionen gleich einer bei Null, die in Beträgen von einer beschränkt sind, wobei die Stützen auf Null schrumpfen. Ihre $L^2$ Normen neigen zu Null, so dass ihre Integrale gegen jede Funktion in $L^2$ würde dazu neigen, Null von Cauchy-Schwarz. Dennoch bleibt die Bewertung bei Null eine. Der Indikator gehört zu $L^2$. Der Bewertungstermin schließt die Seitechaft im Jahr $H^1$ aus. Das gleiche Argument schließt ein zweites Ableitung in $L^2$ für die Betragfunktion aus, da seine erste Ableitungprunge um zwei springt.
:::

## Existenz und Energiemethode

::::teorema{#lax-milgram titolo="Satz von Lax-Milgram für die Poisson-Gleichung"}
Auf einem königlichen Hilbert $H$, wenn eine zweilineige Form $a$ stetig und zwanghaft ist, d.h. $|a(u,v)|\le C\|u\|\|v\|$ und $a(u,u)\ge\alpha\|u\|^2$ mit $C,\alpha>0$ und für jeden $u,v\in H$, dann gibt es für jeden linearen stetigen Funktionskreis $\ell$ zu $H$ nur eine $u\in H$ mit $a(u,v)=\ell(v)$ für jeden $v\in H$.

Auf einem beschränkten Lipschitz-Bereich macht die Poincaré-Ungleichung $\|\nabla u\|_2$ zu einer Norm, die $H^1$ auf $H_0^1$ entspricht. Für $f\in L^2$ erfüllen die Form $a(u,v)=\int\nabla u\cdot\nabla v$ und die funktionale $\ell(v)=\int fv$ die Voraussetzungen. Das schwache Poisson-Problem hat daher eine einzigartige Lösung, die die Energie $\dfrac{1}{2}\int|\nabla u|^2-\int fu$ minimiert.

:::dimostrazione
Das Riesz-Darstellungssatz macht die bilineare Form zu einem Operator am $H$. Für jeden $w\in H$ ist der funktionale $v\mapsto a(w,v)$ stetig, so dass es eine einzigartige $Tw\in H$, so dass $(Tw,v)_H=a(w,v)$ für jeden $v$. Die Eindeutigkeit des repräsentativen Vektors macht $T$ linear. Stetigkeit der Form ergibt $\|Tw\|\le C\|w\|$, während die Koerzitivität und Cauchy-Schwarz geben
$$
\alpha\|w\|^2\le (Tw,w)_H\le\|Tw\|\|w\|.
$$
Folglich $\|Tw\|\ge\alpha\|w\|$. Diese Schätzung impliziert, dass $T$ injektive und einen geschlossenen Bereich aufweist. Wenn $Tw_n$ zusammenläuft, dann ist $w_n$ Cauchy und trifft $H$ zu. Durch Stetigkeit von $T$ gehört der Grenzwert von $Tw_n$ zum Bereich.

Wenn $z$ orthogonal zum Bereich ist, dann $(Tw,z)_H=0$ für jeden $w$. $w=z$ gibt $a(z,z)=0$, also $z=0$ durch die Erzwungenheit. Der Bereich ist geschlossen und seine orthogonale Ergänzung ist Null, so dass der Bereich gleich $H$. $g$ sei der Riesz-Vertreter von $\ell$. Surjektivität und Injektivität von $T$ geben eine einzigartige $u$ mit $Tu=g$, das heißt $a(u,v)=\ell(v)$ für jeden $v\in H$.

Für Poissons Gleichung, das Ergebnis auf den gesamten Raum $H_0^1$ mit der symmetrischen bilinearen Form, die durch das Skalarprodukt der Gradienten definiert. Cauchy-Schwarz und die Poincaré-Ungleichung geben Stetigkeit von $a$ und $\ell$ und die Koerzitivität von $a$. Für jeden $w\in H_0^1$, expandierende $J(u+w)-J(u)$ gibt
$$
\begin{aligned}
J(u+w)-J(u)&=a(u,w)-\ell(w)+\frac{1}{2}a(w,w), \\
&=\frac{1}{2}a(w,w).
\end{aligned}
$$
Diese Gleichheit verwendet die schwache Gleichung mit der Testfunktion $w$. Die rechte Seite ist positiv für $w\ne0$, also $u$ ist der einzigartige Minimierer.
:::
::::

:::esempio{titolo="Eindeutigkeit und Bedeutung des Energieminimums"}
Wenn $u_1$ und $u_2$ das gleiche schwache Problem lösen, erfüllt ihr Unterschied $w$ $\int_\Omega \nabla w\cdot\nabla v=0$ für jeden $v\in H_0^1(\Omega)$. $v=w$ gibt $\|\nabla w\|_2=0$ an. Die Ungleichung von Poincaré ergibt daher $\|w\|_2=0$, was bedeutet, dass die beiden Lösungen fast überall übereinstimmen. Um das Energieminimum zu verstehen, bezeichnen Sie die Funktion durch $J$ und vergleichen Sie $u$ mit $u+w$. Das Quadrat erweitern gibt
$$
J(u+w)-J(u)=\frac12\int_\Omega|\nabla w|^2\,dx,
$$
weil der lineare Term durch die schwache Gleichung mit $v=w$ verschwindet. Das Minimum ist für jede Störung von nicht Null im Jahr $H_0^1$ streng. In einer Dimension, bei $f=2$ auf $(0,1)$, verschwindet die Lösung $u=x(1-x)$ an den Endpunkten und erfüllt $-u''=2$. Für das Testprofil $\alpha u$ beträgt die Energie $\dfrac{\alpha^2}{6}-\dfrac\alpha3$. Das Minimum ist bei $\alpha=1$, in Übereinstimmung mit der allgemeinen Berechnung.

::grafico{f="x^2/6-x/3" nomi="α,J" xmin=-0.55 xmax=2.55 ymin=-0.23 ymax=0.28 punti="1,-0.166667,pieno" segmenti="1,-0.166667,1,0" titolo="Unter den Profilen $\alpha x(1-x)$ für die Poisson-Gleichung mit Quellterm $2$ minimiert das Profil mit $\alpha=1$ das Funktional. Der Minimalwert beträgt $-\dfrac16$."}

:::

:::osservazione
Auf $(0,1)$ kann die Koerzitivität direkt überprüft werden. Für eine glatte Funktion mit Nullspur gibt das fundamentale Theorem der Kalkül $v(x)=\int_0^x v'(s)\,ds$. Von Cauchy-Schwarz, $|v(x)|^2\le x\int_0^1|v'|^2$. Die Integration in Bezug auf $x$ ergibt $\|v\|_2^2\le\dfrac12\|v'\|_2^2$. Die Ungleichungen reichen durch die Dichte bis zu $H_0^1(0,1)$. Daraus folgt, dass die Form $\int u'v'$ die volle Norm steuert, einschließlich des Terms, der die Funktionswerte misst. Ohne die Nullspurbedingung hätten nichtzero Konstanten die Ableitung Null. So ist es die Randbedingung, die die Ableitungsnorm allein in diesem Problem verwendet werden kann.
:::

:::esempio{titolo="Affine Randdaten und schwache Formulierung"}
Auf $(0,1)$, betrachten $-u''=1$ mit $u(0)=1$ und $u(1)=2$. Subtrahieren Sie die affine Funktion $p(x)=1+x$, die die beiden vorgeschriebenen Werte nimmt. Der Unterschied $w=u-p$ hat Nullspur und erfüllt die gleiche Gleichung, weil $p''=0$. In der schwachen Formulierung entspricht der Term $\int_0^1p'v'\,dx$ $v(1)-v(0)=0$ für Prüffunktionen in $H_0^1(0,1)$. Wir können daher das Existenz- und Eindeutigkeitsergebnis auf den Unterschied $w$ anwenden. Die Lösung der Gleichung zweiter Ordnung ergibt $w=\dfrac12x(1-x)$, und die Zugabe von $p$ erholt sich $u$. Die affine Funktion reduziert das Problem auf den Raum der Funktionen mit Nullspur, ein linearer Raum, der für die Variationsformulierung geeignet ist.
:::

:::esempio{titolo="Sprung des Quellterms und Übergangsbedingungen für die Lösung"}
Betrachten Sie eine stückweise konstante Quelle $f$ mit einem Sprung bei $x=a$. Eine schwache Lösung von $-u''=f$ kann durch die Integration von zwei Teilen pro Bereich gesucht werden. Passend zu $u$ verhindert ein Sprung in die Funktion, während Matching $u'$ die Innenausdrücke in der Integration durch Teile eliminiert. Die Endpunkte aus den beiden Intervallen weisen nämlich entgegengesetzte Vorzeichen auf und geben einen Koeffizienten an, der proportional zur Differenz zwischen den einseitigen Werten von $u'$ ist. Wäre dieser Unterschied ungleich Null, würde zusätzlich zur vorgeschriebenen stückweise Funktion eine Quelle bei $a$ konzentriert sein. So erlaubt ein Sprung in $f$ einen Sprung in die Krümmung, während das Profil und seine Tangente stetig bleiben.
:::
