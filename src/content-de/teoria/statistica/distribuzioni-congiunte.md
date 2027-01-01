---
titolo: "Gemeinsame Verteilungen, Kovarianz und Transformationen"
sommario: "Aus der gemeinsamen Verteilung zweier Zufallsvariablen lassen sich Randverteilungen, bedingte Verteilungen, Kovarianzen und die Verteilungen von Summen, Extremwerten und anderen Transformationen bestimmen."
---

In den Kapiteln 5 und 6 haben wir jeweils eine einzelne Zufallsvariable untersucht. Bei vielen Erhebungen werden jedoch zwei Größen an derselben Untersuchungseinheit erfasst. So wird ein Bauteil zweimal geprüft, oder man erfasst bei Studierenden die Lernzeit und die Note. Im ersten Abschnitt berechnen wir zum Beispiel die Wahrscheinlichkeit, dass ein Bauteil beide Prüfungen besteht. Sie beträgt $0{,}40$. Außerdem untersuchen wir, ob das Ergebnis der ersten Prüfung die Wahrscheinlichkeit für das Bestehen der zweiten verändert. In diesem Beispiel beträgt die Wahrscheinlichkeit, die zweite Prüfung zu bestehen, $0{,}60$. Sie sinkt auf $\dfrac47\approx0{,}571$, wenn man weiß, dass das Bauteil die erste Prüfung bestanden hat.

Die Beziehung zwischen zwei Variablen wird durch die Kovarianz und durch die Korrelation zusammengefasst, die $\pm1$ ergibt, wenn eine Variable eine lineare Funktion der anderen ist. Das Kapitel leitet dann die Verteilung der Mengen aus dem Paar gebaut: die Summe $X+Y$, wie die Gesamtzeit von zwei Arbeitsschritten, das Maximum von mehreren Male, wie der Moment, wenn die letzten von drei Studenten in einer Prüfung übergeben, und neue Koordinaten durch eine Transformation erhalten. Der letzte Abschnitt teilt die Varianz der Anzahl der in zwei Modi produzierten Teile in ein Teil innerhalb jedes Modus und ein Teil aufgrund der Differenz zwischen den Mitteln.

Das Kapitel schließt den Teil über Wahrscheinlichkeit (Kapitel 3-7) und nutzt die Unabhängigkeit der Ereignisse von Kapitel 4. In Kapitel 8 ist der Stichprobenmittelwert die Summe aus $n$ unabhängigen Variablen, die durch $n$ geteilt sind, und seine Varianz wird mit der Formel für die Varianz einer Summe berechnet, die in diesem Kapitel angegeben ist. In Kapitel 12 werden Kovarianz und Korrelation aus Daten berechnet.

## Gemeinsame Verteilung zweier Zufallsvariablen

:::definizione{#congiunta titolo="Gemeinsame Verteilung und Verteilungsfunktion"}
Wir werfen zwei Würfel. Dabei steht $X$ für die Augenzahl des ersten und $Y$ für die des zweiten Würfels. Die $36$ Ergebnisse sind gleich wahrscheinlich. Zum Ereignis „Der erste Würfel zeigt höchstens $2$ und der zweite höchstens $3$“ gehören $2\cdot3=6$ Ergebnisse. Seine Wahrscheinlichkeit ist daher $\dfrac{6}{36}=\dfrac16$.

Die Zuordnung der Wahrscheinlichkeiten zu allen Ereignissen, die den Punkt $(X,Y)$ der Ebene betreffen, wird als die **gemeinsame Verteilung** von $X$ und $Y$ bezeichnet. Die **gemeinsame Verteilungsfunktion** weist jedem Paar von Schwellenwerten $(x,y)$ die Wahrscheinlichkeit zu, dass $X$ höchstens $x$ und $Y$ höchstens $y$ beträgt:
$$
F_{X,Y}(x,y)=P(X\le x,\ Y\le y).
$$
Im Würfelbeispiel $F_{X,Y}(2,3)=\dfrac16$. Für eine einzelne Variable erhält man die Verteilungsfunktion $F_X(x)=P(X\le x)$ der Kapitel 5 und 6.

Die Verteilung von $X$ allein wird als die Randverteilung von $X$ und $F_X$ seine marginale Verteilungsfunktion bezeichnet. Mit $y$ erhöht, das Ereignis $\{X\le x,\ Y\le y\}$ umfasst mehr und mehr Ergebnisse und neigt zu $\{X\le x\}$. Daher gilt
$$
F_X(x)=\lim_{y\to+\infty}F_{X,Y}(x,y),\qquad
F_Y(y)=\lim_{x\to+\infty}F_{X,Y}(x,y).
$$
Die gemeinsame Verteilungsfunktion gibt die Wahrscheinlichkeit jedes Rechtecks. Für $a<b$ und $c<d$ ist die Wahrscheinlichkeit des Rechtecks $(a,b]\times(c,d]$
$$
\begin{aligned}
P(a<X\le b,\ c<Y\le d)
&=F_{X,Y}(b,d)-F_{X,Y}(a,d)\\[6pt]
&\quad-F_{X,Y}(b,c)+F_{X,Y}(a,c).
\end{aligned}
$$
Der Begriff $F_{X,Y}(b,d)$ enthält alle Punkte mit $X\le b$ und $Y\le d$. Die erste Subtraktion entfernt die Region $\{X\le a,\ Y\le d\}$ links vom Rechteck. Die zweite entfernt die Region $\{X\le b,\ Y\le c\}$, unterhalb des Rechtecks. Die Punkte mit $X\le a$ und $Y\le c$ gehören zu beiden Regionen und wurden zweimal entfernt, so dass $F_{X,Y}(a,c)$ wieder einmal hinzugefügt wird.

Mit den Würfeln, für $a=2$, $b=4$, $c=1$, $d=3$ gibt die Formel $\dfrac{12-6-4+2}{36}=\dfrac19$, und in der Tat das Rechteck enthält die $4$ Ergebnisse mit $X\in\{3,4\}$ und $Y\in\{2,3\}$.

::grafico{assi=0 xmin=-0.45 xmax=4.35 ymin=-0.65 ymax=4.8 poligoni="1,2 3,2 3,4 1,4" segmenti="1,0,1,4;3,0,3,4;0,2,3,2;0,4,3,4" unicolore=1 vettori="-0.12,0,4.2,0;0,-0.35,0,4.65" etichette="4.23,-0.27,x;0.06,4.65,y;0.95,-0.34,a;2.97,-0.34,b;-0.25,1.97,c;-0.25,3.97,d;1.25,3.53,R" titolo="Das hervorgehobene Rechteck R ergibt sich aus den vier Grenzen a, b, c und d der gemeinsamen Verteilungsfunktion."}
:::

:::definizione{#masse-congiunte titolo="Gemeinsame Wahrscheinlichkeitsfunktion und Randwahrscheinlichkeiten"}
Es wird zweimal eine gerechte Münze geworfen; sowohl $X$ die Anzahl der Köpfe beim ersten Start und $Y$ die Anzahl der Köpfe in den beiden Werfen. Die vier Ergebnisse TT, TC, CT, CC (T Kopf, C Kreuz) sind wahrscheinlich $\dfrac14$ und geben Paare $(1,2)$, $(1,1)$, $(0,1)$, $(0,0)$. Die Wahrscheinlichkeiten sind in einer Tabelle mit $X$ auf den Zeilen und $Y$ auf den Spalten geschrieben.

| $X$ | $Y=0$ | $Y=1$ | $Y=2$ | Insgesamt |
| ---: | ---: | ---: | ---: | ---: |
| $0$ | $\dfrac14$ | $\dfrac14$ | $0$ | $\dfrac12$ |
| $1$ | $0$ | $\dfrac14$ | $\dfrac14$ | $\dfrac12$ |
| Insgesamt | $\dfrac14$ | $\dfrac12$ | $\dfrac14$ | $1$ |

Wenn $X$ und $Y$ diskret sind, ist die **gemeinsame Wahrscheinlichkeitsmasse** bei $(x,y)$
$$
p_{X,Y}(x,y)=P(X=x,\ Y=y).
$$
In den Tabellen $p_{X,Y}(0,1)=\dfrac14$ und $p_{X,Y}(0,2)=0$. Die Massen sind nicht negativ und summieren sich auf $1$; die Paare mit positiver Masse bilden die Stütze. Die Wahrscheinlichkeit einer Region ist die Summe der Massen der Paare, die zu ihr gehören, zum Beispiel $P(Y>X)=p_{X,Y}(0,1)+p_{X,Y}(1,2)=\dfrac12$.

Die Wahrscheinlichkeit $P(X=x)$ ist die Summe der Zeile $x$ und $P(Y=y)$ die Summe der Spalte $y$. Diese Verteilungen werden **Randwahrscheinlichkeitsmassen** genannt, weil sie in der Tabelle in den Rändern als Zeilen- und Spaltensummen erscheinen:
$$
p_X(x)=\sum_y p_{X,Y}(x,y),\qquad
p_Y(y)=\sum_x p_{X,Y}(x,y).
$$
Wenn $X$ und $Y$ nur die Werte $0$ und $1$ annehmen, schreibt man kurz $p_{ij}=P(X=i,\ Y=j)$. Zum Beispiel $p_{10}=P(X=1,\ Y=0)$.
:::

:::esempio{titolo="Zwei Kontrollen an derselben Einheit"}
An einer Einheit werden zwei Kontrollen durchgeführt. $X$ soll ein positives Ergebnis bei der ersten Inspektion und $Y$ ein positives Ergebnis bei der zweiten anzeigen. Ein Indikator entspricht $1$, wenn das Ereignis auftritt und $0$ sonst.

| $X$ | $Y=0$ | $Y=1$ | Insgesamt |
| ---: | ---: | ---: | ---: |
| $0$ | $0{,}10$ | $0{,}20$ | $0{,}30$ |
| $1$ | $0{,}30$ | $0{,}40$ | $0{,}70$ |
| Insgesamt | $0{,}40$ | $0{,}60$ | $1$ |

Die Wahrscheinlichkeit für zwei positive Ergebnisse ist $p_{11}=0{,}40$, da das Ereignis nur eine Zelle ist. Die Wahrscheinlichkeit eines positiven Ergebnisses bei der ersten Kontrolle beträgt $0{,}70$, da die beiden Zellen der zweiten Zeile addiert werden. Die Wahrscheinlichkeit eines exakten positiven Ergebnisses beträgt $p_{01}+p_{10}=0{,}20+0{,}30=0{,}50$, da die beiden Zellen, in denen die Indikatoren unterschiedliche Werte haben, addiert werden.
:::

## Gemeinsame Dichten und Integrationsgebiet

:::definizione{#densita-congiunta titolo="Gemeinsame Dichte und Randdichten"}
Sie wählen einen zufälligen Punkt im Quadrat $(0,1)\times(0,1)$, so dass die Wahrscheinlichkeit, in eine Region des Quadrats zu fallen, ist gleich dem Gebiet der Region. $X$ und $Y$ sind die Koordinaten des Punktes. Die Wahrscheinlichkeit, dass der Punkt unter die Gerade $x+y=1$ fällt, ist die Fläche des Dreiecks mit Eckpunkten $(0,0)$, $(1,0)$, $(0,1)$, d.h. $\dfrac12$. Die gleiche Wahrscheinlichkeit ist das Doppelintegral der Funktion gleich $1$ auf dem Quadrat und $0$ außen:
$$
P(X+Y<1)=\iint_{\{x+y<1\}}1\,dx\,dy=\frac12.
$$

Ein Drehmoment hat **die gemeinsame Dichte** $f_{X,Y}$, wenn die Wahrscheinlichkeit für jede Fläche $A$ der Ebene (ein Rechteck, ein Dreieck, eine Platte) durch Integration von $f_{X,Y}$ von $A$ erreicht wird:
$$
P((X,Y)\in A)=\iint_A f_{X,Y}(x,y)\,dx\,dy.
$$
Eine gemeinsame Dichte ist nicht negativ und hat $1$ auf der ganzen Ebene. Da es sich um eine Null außerhalb der Region handelt, in der $(X,Y)$ liegt, wird eine Wahrscheinlichkeit berechnet, indem man über den Schnittpunkt von $A$ mit der Region, in der die Dichte positiv ist, integriert wird. Grenzüberschreitende Kontaktpunkte, wie ein Segment oder ein Wirbel, haben eine Nullfläche und tragen nichts zum Integral bei.

Die Dichte von $X$ allein wird als die **Randdichte** von $X$ bezeichnet. Sie wird durch Fixieren von $x$ und Integration der gemeinsame Dichte entlang der vertikalen Linie durch $x$ gewonnen; bei der Grenzdichte von $Y$ wird die horizontale Linie verwendet:
$$
\begin{aligned}
f_X(x)&=\int_{\mathbb R}f_{X,Y}(x,y)\,dy,\\[6pt]
f_Y(y)&=\int_{\mathbb R}f_{X,Y}(x,y)\,dx.
\end{aligned}
$$
$0<x<1$ hat man auf dem Quadrat $f_X(x)=\displaystyle\int_0^1 1\,dy=1$, $X$ ist also gleichförmig auf $(0,1)$.
:::

:::esempio{titolo="Schnitte durch einen dreieckigen Träger"}
Die Dichte entspricht $2$ auf dem Dreieck $0<y<x<1$ und Null anderswo. Das Dreieck hat eine Fläche von $\dfrac12$, also ist das Integral der Dichte $2\cdot\dfrac12=1$. Für $0<x<1$ verläuft der vertikale Querschnitt des Dreiecks von $y=0$ bis $y=x$. Für $0<y<1$ verläuft der horizontale Querschnitt von $x=y$ bis $x=1$. Die Integration über die Querschnitte ergibt zwei unterschiedliche Grenzdichten, beides Null außerhalb $(0,1)$:
$$
f_X(x)=\int_0^x 2\,dy=2x,\qquad
f_Y(y)=\int_y^1 2\,dx=2(1-y).
$$

::grafico{xmin=-0.13 xmax=1.24 ymin=-0.12 ymax=1.22 poligoni="0,0 1,0 1,1" linee="0,0 1,1 1,0" segmenti="0.55,0,0.55,0.55;0.32,0.32,1,0.32" etichette="0.73,0.16,D;0.31,0.6,y=x" titolo="Dreieckiger Träger D mit einem vertikalen und einem horizontalen Schnitt"}

Eine Wahrscheinlichkeit, die nur $Y$ betrifft, wird mit der marginalen von $Y$ berechnet. Zum Beispiel
$$
P\left(Y>\frac12\right)=\int_{1/2}^1 2(1-y)\,dy=\Big[2y-y^2\Big]_{1/2}^1=1-\frac34=\frac14.
$$
Der Wert ist weniger als $\dfrac12$, weil mit $y$ erhöht, die horizontalen Querschnitte des Dreiecks kürzer werden und die Grenzdichte sinkt.

::grafico{xmin=-0.15 xmax=1.3 ymin=-0.18 ymax=2.3 nomi="y,f" linee="-0.12,0 0,0 0,2 1,0 1.2,0" poligoni="0.5,0 0.5,1 1,0" segmenti="0.5,0,0.5,1" titolo="Randdichte $f_Y(y)=2(1-y)$ auf $(0,1)$. Die farbige Dreiecksfläche hat die Grundseite $\dfrac{1}{2}$, die Höhe $1$ und den Flächeninhalt $P\left(Y>\dfrac{1}{2}\right)=\dfrac{1}{4}$."}
:::

:::attenzione{titolo="Zwei Randverteilungen mit Dichte"}
$X$ auf $(0,1)$ gleich und $Y=X$ gleich. Beide Grenzverteilungen sind am $(0,1)$ einheitlich. Der Punkt $(X,Y)$ liegt mit Wahrscheinlichkeit $1$ auf der Diagonale $y=x$, die eine Nullfläche hat. Eine gemeinsame Dichte würde dieser geraden Wahrscheinlichkeit $0$ geben, weil die Integral auf einem Satz von Null-Bereich wert ist. Daher hat dieses Paar zwei Randverteilungen mit Dichten, aber keine gemeinsame Dichte.
:::

## Bedingte Verteilungen und Unabhängigkeit

:::definizione{#condizionamento titolo="Bedingte Verteilungen"}
Für die beiden Inspektionen, angenommen, die erste Inspektion ist bekannt, positiv, das heißt, $X=1$. Die beiden Zellen der Zeile $X=1$ mit den Massen $0{,}30$ und $0{,}40$ und insgesamt $0{,}70$ sind weiterhin möglich. Die Aufteilung nach der Summe ergibt die Wahrscheinlichkeit $\dfrac37$ für $Y=0$ und $\dfrac47$ für $Y=1$. Diese Berechnung ist die bedingte Wahrscheinlichkeit von Kapitel 4, $P(B\mid A)=\dfrac{P(A\cap B)}{P(A)}$, die auf die Ereignisse $\{X=x\}$ und $\{Y=y\}$ angewendet wird.

In Symbolen, wenn $X$ diskret und $p_X(x)>0$ ist, hat die bedingte Verteilung von $Y$ gegeben $X=x$ Massen
$$
p_{Y\mid X}(y\mid x)=\frac{p_{X,Y}(x,y)}{p_X(x)}.
$$

Für ein Paar mit einer Dichte hat das Ereignis $\{X=x\}$ Wahrscheinlichkeit Null, wie jeder einzelne Wert einer Variable mit einer Dichte (Kapitel 6), so dass man sich nicht durch $P(X=x)$ teilen kann. Die Grenzdichte $f_X(x)$ wird an ihrer Stelle verwendet. Wenn $0<f_X(x)<\infty$, die **Bedingte Dichte** von $Y$ gegeben $X=x$ ist
$$
f_{Y\mid X}(y\mid x)=\frac{f_{X,Y}(x,y)}{f_X(x)}.
$$
Der Zähler ist in Abhängigkeit von $y$ der vertikale Querschnitt der gemeinsame Dichte bei $x$ und $f_X(x)$ der Integralbereich dieses Querschnitts. Das Verhältnis hat also integral $1$ und ist eine Dichte in $y$.

Die **bedingte Erwartung** $E[Y\mid X=x]$ ist das Mittel von $Y$ berechnet mit der bedingten Verteilung von $Y$ gegeben $X=x$:
$$
E[Y\mid X=x]=\sum_y y\,p_{Y\mid X}(y\mid x)
\quad\text{oder}\quad
E[Y\mid X=x]=\int_{\mathbb R} y\,f_{Y\mid X}(y\mid x)\,dy.
$$
Die **bedingte Varianz** $\operatorname{Var}(Y\mid X=x)$ ist die Varianz der gleichen Verteilung, d.h. $E[Y^2\mid X=x]-E[Y\mid X=x]^2$, wobei $E[Y^2\mid X=x]$ das Mittel von $Y^2$ unter dieser Verteilung ist. Bei den beiden Inspektionen ergibt sich bei $X=1$ der Indikator $Y$ aus $1$ mit Wahrscheinlichkeit $\dfrac47$, also $E[Y\mid X=1]=\dfrac47$ und $\operatorname{Var}(Y\mid X=1)=\dfrac47\cdot\dfrac37=\dfrac{12}{49}$. Datiert $X=0$, hat es $E[Y\mid X=0]=\dfrac{0{,}20}{0{,}30}=\dfrac23$.

Die bedingte Erwartung hängt vom Wert $x$ ab. $x$ mit der Variable $X$ zu ersetzen, ergibt die zufällige Variable $E[Y\mid X]$, die $E[Y\mid X=x]$ ergibt, wenn $X=x$. Bei den beiden Kontrollen $E[Y\mid X]$ ist $\dfrac23$ wahrscheinlich $0{,}30$ und $\dfrac47$ wahrscheinlich $0{,}70$. $\operatorname{Var}(Y\mid X)$ entspricht $\operatorname{Var}(Y\mid X=x)$, wenn $X=x$.
:::

:::esempio{titolo="Normierung eines Schnitts"}
Wenn die Dichte $2$ für $0<y<x<1$ beträgt, dann $f_X(x)=2x$ für $0<x<1$. Für feststehende $X=x$ entspricht die bedingte Dichte $\dfrac{2}{2x}=\dfrac1x$ auf $(0,x)$ und Null anderswo. Es ist konstant auf einem Intervall von Länge $x$, so dass es die einheitliche Dichte auf $(0,x)$. Insbesondere $P\left(Y\le\dfrac{x}{2}\ \middle|\ X=x\right)=\dfrac1x\cdot\dfrac x2=\dfrac12$.

Für $x=\dfrac12$ ist die konditionierte Dichte $2$ von $\left(0,\dfrac12\right)$, für $x=1$ $1$ von $(0,1)$ wert. In beiden Fällen hat das Rechteck unter dem Graphen Fläche $1$.

::grafico{xmin=-0.12 xmax=1.3 ymin=-0.18 ymax=2.4 nomi="y,f" linee="-0.1,0 0,0 0,2 0.5,2 0.5,0 1.2,0;0,1 1,1 1,0" poligoni="0,0 0.25,0 0.25,2 0,2" segmenti="0.25,0,0.25,2" etichette="0.55,2.1,X = 0,5;1.04,1.12,X = 1" titolo="Bedingte Dichten von $Y$ unter den Bedingungen $X=\dfrac{1}{2}$ bzw. $X=1$. Die farbige Fläche beträgt $P\left(Y\le\dfrac{1}{4}\ \middle|\ X=\dfrac{1}{2}\right)=\dfrac{1}{2}$."}

Die Verteilung auf $(0,x)$ ist der Mittelpunkt $\dfrac x2$ und seine Varianz $\dfrac{x^2}{12}$ (Kapitel 6). Daher $E[Y\mid X=x]=\dfrac x2$, $\operatorname{Var}(Y\mid X=x)=\dfrac{x^2}{12}$ und $E[Y\mid X]=\dfrac X2$.
:::

::::teorema{#indipendenza-congiunta titolo="Faktorisierung und Unabhängigkeit"}
Mit zwei Würfeln getrennt gerollt, $P(X\le2,\ Y\ge5)=\dfrac{2\cdot2}{36}=\dfrac19$, und die gleiche Zahl ist das Produkt $P(X\le2)\,P(Y\ge5)=\dfrac13\cdot\dfrac13=\dfrac19$. In Kapitel 4 wurden zwei Ereignisse $A$ und $B$ als unabhängig bezeichnet, wenn $P(A\cap B)=P(A)P(B)$; für zwei Variablen ist diese Gleichheit für alle Ereignisse erforderlich, die aus $X$ und $Y$ gebaut wurden.

Die Variablen $X$ und $Y$ sind **unabhängig** wenn
$$
P(X\in A,\ Y\in B)=P(X\in A)\,P(Y\in B)
$$
für alle Sätze von reellen Zahlen $A$ und $B$ (Intervalle, Intervalle, einzelne Punkte).

- Wenn das Paar diskret ist, entspricht die Unabhängigkeit $p_{X,Y}(x,y)=p_X(x)\,p_Y(y)$ für jedes Paar $(x,y)$.
- Wenn das Paar eine gemeinsame Dichte hat, entspricht die Unabhängigkeit fast überall in der Ebene $f_{X,Y}(x,y)=f_X(x)\,f_Y(y)$.

"Fast überall" bedeutet an allen Punkten außer höchstens denen eines Nullbereichs, wie z. B. einer Linie. Eine Dichte auf einem Nullbereich zu ändern, ändert keine Wahrscheinlichkeit, weil das Integral über diesem Satz gleich Null ist.

:::dimostrazione
Diskreter Fall. Wenn $X$ und $Y$ unabhängig sind, ergibt die auf die Sätze $A=\{x\}$ und $B=\{y\}$ angewandte Gleichheit $p_{X,Y}(x,y)=p_X(x)p_Y(y)$. Umgekehrt teilt sich die Summe der Massen über $A\times B$, wenn die Massen einen Faktor bilden, in zwei Summen auf:
$$
P(X\in A,\ Y\in B)=\sum_{x\in A}\sum_{y\in B}p_X(x)p_Y(y)
=\sum_{x\in A}p_X(x)\sum_{y\in B}p_Y(y)=P(X\in A)\,P(Y\in B).
$$

Fall mit einer Dichte. Wenn $f_{X,Y}=f_Xf_Y$, die gleiche Berechnung mit Integral an Stelle der Summen ergibt
$$
P(X\in A,\ Y\in B)=\int_A f_X(x)\,dx\int_B f_Y(y)\,dy=P(X\in A)\,P(Y\in B).
$$
Umgekehrt, wenn $X$ und $Y$ unabhängig sind, für jedes Paar von Schwellenwerten
$$
F_{X,Y}(x,y)=F_X(x)F_Y(y)=\int_{-\infty}^x\!\!\int_{-\infty}^y f_X(s)f_Y(t)\,dt\,ds.
$$
$f_Xf_Y$ und $f_{X,Y}$ geben daher die gleiche gemeinsame Verteilungsfunktion und, durch die Rechteckformel, die gleiche Wahrscheinlichkeit für jedes Rechteck. Jede Region der Ebene wird durch die Vereinigungen von Rechtecken angenähert, so dass die beiden Funktionen die gleiche Wahrscheinlichkeit für jede Region geben und sich höchstens auf einen Nullbereich unterscheiden.
:::
::::

:::attenzione{titolo="Faktoren und Form des Trägers"}
Wenn die gemeinsame Dichte positiv auf einer Region ist, die kein Rechteck mit Seiten parallel zu den Achsen ist, sind $X$ und $Y$ abhängig. Wenn die beiden Grenzdichten in zwei Intervallen positiv sind, ist das Produkt $f_X(x)f_Y(y)$ an allen Punkten mit $f_X(x)>0$ und $f_Y(y)>0$ positiv, die ein Rechteck bilden; dieses Rechteck enthält Punkte außerhalb der Region, wo die gemeinsame Dichte gleich Null ist.

Mit der Dichte $2$ auf dem Dreieck $0<y<x<1$, sind die Randdichten $f_X(x)=2x$ und $f_Y(y)=2(1-y)$, beide positiv auf $(0,1)$. Bei Punkt $\left(\dfrac14,\dfrac34\right)$ entspricht ihr Produkt $2\cdot\dfrac14\cdot2\left(1-\dfrac34\right)=\dfrac12\cdot\dfrac12=\dfrac14$, während die gemeinsame Dichte Null ist, weil der Punkt $y>x$ hat. Das gleiche geschieht auf dem ganzen Dreieck $0<x<y<1$, der Fläche $\dfrac12$, also sind $X$ und $Y$ abhängig.

::grafico{xmin=-0.12 xmax=1.25 ymin=-0.12 ymax=1.2 uguale=1 poligoni="0,0 1,0 1,1" linee="0,1 1,1 1,0" segmenti="0,0,1,1" punti="0.25,0.75,pieno,P" etichette="0.68,0.2,f = 2;0.12,0.9,f = 0" titolo="Die gemeinsame Dichte ist nur im farbigen Dreieck positiv, das Produkt der Randdichten im ganzen Quadrat $(0,1)^2$. Im Punkt $P=\left(\dfrac{1}{4},\dfrac{3}{4}\right)$ unterscheiden sich beide Werte."}
:::

:::osservazione
Bei diskreten Variablen mit endlich vielen Werten kann die Unabhängigkeit auch durch einen Vergleich der bedingten Verteilungen mit der Randgruppe überprüft werden. In der Tabelle der beiden Kontrollen ist die Wahrscheinlichkeit eines positiven Ergebnisses bei der zweiten Kontrolle, da man weiß, dass die erste positiv ist, $\dfrac{0{,}40}{0{,}70}=\dfrac47\approx0{,}571$ wert. Die Randwahrscheinlichkeit eines positiven Ergebnisses bei der zweiten Kontrolle beträgt $0{,}60$. Da die beiden Werte unterschiedlich sind, sind die Variablen abhängig.

In einer Tabelle mit zwei Indikatoren bestimmen die Zelle $p_{11}$ und die beiden Grenzverteilungen die anderen drei Zellen:
$$
p_{10}=p_X(1)-p_{11},\qquad
p_{01}=p_Y(1)-p_{11},\qquad
p_{00}=1-p_X(1)-p_Y(1)+p_{11}.
$$
Wenn $p_{11}=p_X(1)\,p_Y(1)$, die erste Formel gibt $p_{10}=p_X(1)\big(1-p_Y(1)\big)=p_X(1)\,p_Y(0)$, und die anderen beiden Faktor in der gleichen Weise. Daher reicht es für zwei Indikatoren, die Einzelzelle $p_{11}$ zu überprüfen.
:::

## Erwartungswerte von Funktionen und Kovarianz

:::definizione{#attesa-congiunta titolo="Erwartungswert einer Funktion zweier Zufallsvariablen"}
Für die beiden Inspektionen ist die Anzahl der positiven Ergebnisse $X+Y$. Sein Erwartungswert ist die Summe der Werte von $x+y$ in den vier Zellen, jedes Mal die Masse seiner Zelle:
$$
E[X+Y]=0\cdot0{,}10+1\cdot0{,}20+1\cdot0{,}30+2\cdot0{,}40=1{,}30.
$$

$g(x,y)$ sei eine Funktion von zwei Variablen. Der **Erwartungswert** von $g(X,Y)$ ist der Mittelwert der $g$ gewichteten Werte durch die Masse oder durch die Dichte des Paares:
$$
\begin{aligned}
E[g(X,Y)]
&=\sum_{x,y}g(x,y)p_{X,Y}(x,y)
&&\text{im diskreten Fall},\\[6pt]
E[g(X,Y)]
&=\iint_{\mathbb R^2}g(x,y)f_{X,Y}(x,y)\,dx\,dy
&&\text{im Fall einer Dichte}.
\end{aligned}
$$
Die Formeln gelten, wenn $g(X,Y)$ integrierbar ist, d.h. wenn dieselbe Summe oder Integral mit $|g|$ an Stelle von $g$ endlich ist.

Wenn $g$ nur von einer Koordinatenkoordinate abhängt, genügt die Randverteilung; für $g(x,y)=xy$ ist die gemeinsame Verteilung erforderlich.

Wenn $X$ und $Y$ unabhängig sind, ist die gemeinsame Wahrscheinlichkeit das Produkt der Randmassen und die Summe teilt sich:
$$
E[XY]=\sum_{x,y}xy\,p_X(x)p_Y(y)=\sum_x x\,p_X(x)\sum_y y\,p_Y(y)=E[X]\,E[Y].
$$
Bei Dichten gilt dieselbe Berechnung für Integrale.
:::

:::definizione{#covarianza titolo="Kovarianz und affine Transformationen"}
Ein Paar nimmt die Werte $(1,2)$ und $(3,6)$, jeder mit $\dfrac12$ Wahrscheinlichkeit, so dass es Mittel $\mu_X=2$ und $\mu_Y=4$ ($\mu$ lesen Sie Mu). Die Abweichungen von den Mitteln sind $-1$ und $-2$ im ersten Ergebnis, $1$ und $2$ im zweiten. In beiden Ergebnissen liegen die beiden Variablen auf der gleichen Seite ihres jeweiligen Mittels, so dass das Produkt der Abweichungen positiv ist und $2$ entspricht und sein Mittelwert auch $2$ beträgt.

Lassen $X$ und $Y$ endliche zweite Momente haben, das heißt, endliche $E[X^2]$ und $E[Y^2]$, und lassen $\mu_X=E[X]$ und $\mu_Y=E[Y]$. Die **Kovarianz** von $X$ und $Y$ ist der Erwartungswert des Produkts ihrer Abweichungen von ihren jeweiligen Mitteln:
$$
\begin{aligned}
\operatorname{Cov}(X,Y)
&=E[(X-\mu_X)(Y-\mu_Y)]\\[6pt]
&=E[XY]-\mu_X\mu_Y.
\end{aligned}
$$
Die zweite Form folgt durch Erweiterung des Produkts,
$$
(X-\mu_X)(Y-\mu_Y)=XY-\mu_YX-\mu_XY+\mu_X\mu_Y.
$$
Durch Linearität der Erwartung, die zweite und dritte Terme haben Erwartungswert $-\mu_Y\mu_X$ und $-\mu_X\mu_Y$, und die konstante letzte Terme hat den Erwartungswert $\mu_X\mu_Y$. Was also übrig bleibt, ist $E[XY]-\mu_X\mu_Y$. In Beispiel $E[XY]=\dfrac{1\cdot2+3\cdot6}{2}=10$ und $10-2\cdot4=2$.

Die Kovarianz ist positiv, wenn die positiven Produkte im gewichteten Durchschnitt vorherrschen, d.h. die Ergebnisse, in denen die beiden Abweichungen das gleiche Zeichen haben, und negativ, wenn diejenigen mit entgegengesetzten Zeichen vorherrschen. Seine Einheiten sind das Produkt der Einheiten $X$ und $Y$, zum Beispiel Meter mal Kilogramm.

Drei Regeln der Berechnung folgen der Definition.

- Wenn $Y=X$, die beiden Abweichungen übereinstimmen, so $\operatorname{Cov}(X,X)=E[(X-\mu_X)^2]=\operatorname{Var}(X)$.
- $X$ durch $a+bX$ ersetzend, wird der Mittelwert $a+b\mu_X$ und die Abweichung $b(X-\mu_X)$; ähnlich ist die Abweichung $c+dY$ $d(Y-\mu_Y)$. Also gilt $\operatorname{Cov}(a+bX,c+dY)=bd\operatorname{Cov}(X,Y)$.
- Die Kovarianz ist in jeder Variable linear, da die Abweichung einer Linearkombination dieselbe Kombination der Abweichungen ist. Zum Beispiel $\operatorname{Cov}(X,X-2Y)=\operatorname{Cov}(X,X)-2\operatorname{Cov}(X,Y)=\operatorname{Var}(X)-2\operatorname{Cov}(X,Y)$.
:::

:::esempio{titolo="Kovarianz zweier Indikatorvariablen"}
Für die Tabelle der beiden Kontrollen $E[X]=0{,}70$ und $E[Y]=0{,}60$. Das Produkt $XY$ gilt $1$ nur, wenn beide Indikatoren gültig sind $1$, also $E[XY]=p_{11}=0{,}40$ und
$$
\operatorname{Cov}(X,Y)=0{,}40-(0{,}70)(0{,}60)=-0{,}02.
$$
Das Zeichen ist negativ, weil die Wahrscheinlichkeit zweier positiver Ergebnisse, $0{,}40$, etwas geringer ist als der Wert $0{,}42$, die zwei unabhängige Kontrollen mit denselben Grenzwerten hätten.
:::

:::esempio{titolo="Gleiche Randverteilungen und verschiedene Kovarianzen"}
Zwei Indikatoren haben jeweils Erfolg Wahrscheinlichkeit $\dfrac12$, also $E[X]E[Y]=\dfrac14$ und $\operatorname{Cov}(X,Y)=p_{11}-\dfrac14$. Drei Verteilungen des Paares werden verglichen.

- Sind die Inspektionen unabhängig, beträgt $p_{11}=\dfrac12\cdot\dfrac12=\dfrac14$ und die Kovarianz $0$.
- Wenn die beiden Inspektionen immer das gleiche Ergebnis liefern, $p_{11}=P(X=1)=\dfrac12$ und die Kovarianz $\dfrac12-\dfrac14=\dfrac14$.
- Wenn genau eine der beiden Inspektionen ein positives Ergebnis ergibt, sind $p_{11}=0$ und die Kovarianz $-\dfrac14$.

Die Grenzverteilungen sind in den drei Fällen identisch; die Verteilung des Paares ändert sich, also $E[XY]$ und die Kovarianzänderung.
:::

## Lineare Korrelation und Abhängigkeit

:::definizione{#correlazione titolo="Korrelationskoeffizient"}
Die Höhe $X$ und das Gewicht $Y$ der gleichen Personen werden gemessen. Wenn die Höhe von Metern auf Zentimeter erhöht wird, wird die Kovarianz mit der Regel $\operatorname{Cov}(a+bX,c+dY)=bd\operatorname{Cov}(X,Y)$ mit $100$ multipliziert. Die Trennung durch die Standardabweichungen, die sich um denselben Faktor ändern, ergibt eine Zahl, die nicht von den Einheiten abhängt.

$X$ und $Y$ haben endliche zweite Momente und positive Varianzen, und $\sigma_X$ und $\sigma_Y$ werden ihre Standardabweichungen ($\sigma$ wird "Sigma" gelesen; die Standardabweichung ist die Quadratwurzel der Varianz, Kapitel 5). Der **Korrelationskoeffizient** ist
$$
\rho=\operatorname{Corr}(X,Y)
=\frac{\operatorname{Cov}(X,Y)}{\sigma_X\sigma_Y},
$$
wobei $\rho$ mit "rho" gelesen wird. Der Nenner ist positiv, $\rho$ hat also das Zeichen der Kovarianz.

Ein Indikator mit Erfolgswahrscheinlichkeit $p$ hat $p(1-p)$ (Kapitel 5), also $\sigma_X=\sqrt{0{,}21}$ und $\sigma_Y=\sqrt{0{,}24}$, verändert. Daher gilt
$$
\rho=\frac{-0{,}02}{\sqrt{0{,}21\cdot0{,}24}}\approx-0{,}089.
$$
Da $\rho$ immer zwischen $-1$ und $1$ liegt (nächstes Theorem), deutet ein Wert, der nahe Null liegt, auf eine sehr schwache lineare Beziehung hin.
:::

::::teorema{#limiti-correlazione titolo="Extremwerte der Korrelation"}
Wenn $Y=3-2X$, jede Abweichung von $Y$ $-2$ mal die Abweichung von $X$, also $\operatorname{Cov}(X,Y)=-2\operatorname{Var}(X)$, $\sigma_Y=2\sigma_X$ und $\rho=\dfrac{-2\sigma_X^2}{\sigma_X\cdot2\sigma_X}=-1$.

Angenommen, die Annahmen der Definition halten. Dann $|\rho|\le1$. Außerdem $|\rho|=1$ wenn und nur wenn $Y=a+bX$ fast sicher, für einige echte $a$ und $b\neq0$. In diesem Fall hat $\rho$ das Zeichen von $b$.

"Fast sicher" bedeutet "mit Wahrscheinlichkeit $1$".

:::dimostrazione
Verwenden Sie die standardisierten Variablen $U=\dfrac{X-\mu_X}{\sigma_X}$ und $V=\dfrac{Y-\mu_Y}{\sigma_Y}$. Beide haben $0$ und $E[U^2]=E[V^2]=1$, weil $E[(X-\mu_X)^2]=\sigma_X^2$. Außerdem gilt $E[UV]=\dfrac{\operatorname{Cov}(X,Y)}{\sigma_X\sigma_Y}=\rho$. Erweiterung des Quadrats und Verwendung von Linearität der Erwartung gibt
$$
E[(V-\rho U)^2]=E[V^2]-2\rho E[UV]+\rho^2E[U^2]=1-2\rho^2+\rho^2=1-\rho^2.
$$
Die linke Seite ist die Erwartung eines Quadrats, also ist es nicht negativ. Also $1-\rho^2\ge0$, das ist $|\rho|\le1$.

Wenn $|\rho|=1$, dann $E[(V-\rho U)^2]=0$. Eine nicht-negative Variable mit Null-Mittelwert ist Null mit Wahrscheinlichkeit $1$, also $V=\rho U$ fast sicher. Rückkehr zu $X$ und $Y$,
$$
Y=\mu_Y+\rho\frac{\sigma_Y}{\sigma_X}(X-\mu_X),
$$
die die Form $a+bX$ mit $b=\rho\dfrac{\sigma_Y}{\sigma_X}$ hat. Da $\dfrac{\sigma_Y}{\sigma_X}>0$ hat $b$ das Zeichen $\rho$.

Umgekehrt ergibt sich bei $Y=a+bX$ mit $b\neq0$ die Kovarianzregelung aus $\operatorname{Cov}(X,Y)=b\operatorname{Var}(X)=b\,\sigma_X^2$ und $\sigma_Y=|b|\,\sigma_X$. $\rho=\dfrac{b\,\sigma_X^2}{\sigma_X\cdot|b|\,\sigma_X}=\dfrac{b}{|b|}$, was $1$ bei $b>0$ und $-1$ bei $b<0$ entspricht.
:::
::::

:::attenzione{titolo="Korrelation null trotz Abhängigkeit"}
Wenn $X$ und $Y$ unabhängig sind, $E[XY]=E[X]E[Y]$ (Definition der Erwartung einer Funktion eines Paares), so ist die Kovarianz Null. Das Gegenteil ist falsch, wie der folgende Fall zeigt.

$X$ auf $\{-1,0,1\}$ gleich und $Y=X^2$ gleich. Die Werte von $X$ sind symmetrisch um $0$, also $E[X]=0$ und $E[X^3]=\dfrac{-1+0+1}{3}=0$. Außerdem gilt $E[X^2]=\dfrac23$. Da $XY=X^3$, hat es
$$
\operatorname{Cov}(X,Y)=E[X^3]-E[X]\,E[X^2]=0-0\cdot\frac23=0.
$$
$Y$ ist jedoch eine Funktion von $X$. Zum Beispiel $P(Y=0\mid X=0)=1$, während $P(Y=0)=\dfrac13$. Die Variablen sind daher abhängig. Die Abweichungen von $X$ sind $-1$, $0$, $1$ und die von $Y$ sind $\dfrac13$, $-\dfrac23$, $\dfrac13$; die Produkte $-\dfrac13$, $0$, $\dfrac13$ stornieren, weil die drei Punkte auf einem Parabola symmetrisch um die $y$-Achse liegen.

Die Regressionsgerade von $Y$ auf $X$ ist die Gerade $y=a+bx$, die $E[(Y-a-bX)^2]$ minimiert; ihre Steigung ist $b=\dfrac{\operatorname{Cov}(X,Y)}{\operatorname{Var}(X)}$ (Kapitel 12). Hier $b=0$, also ist die Linie horizontal, $y=E[Y]=\dfrac23$, obwohl $Y$ eine Funktion von $X$ ist.

::grafico{f="x^2;2/3" xmin=-1.7 xmax=1.7 ymin=-0.45 ymax=1.75 uguale=1 legenda="y=x^2;y=\dfrac{2}{3}" punti="-1,1,pieno;0,0,pieno;1,1,pieno" titolo="Die drei gleich wahrscheinlichen Werte des Paars $(X,X^2)$ liegen auf der Parabel. Die Regressionsgerade verläuft horizontal, weil die Kovarianz null ist."}
:::

:::osservazione
Für normale Paare reicht die Null-Kovarianz für die Unabhängigkeit. Ein Paar hat ein gemeinsames normales Gesetz, mit Durchschnitt $\mu_X$, $\mu_Y$, Standardabweichungen $\sigma_X$, $\sigma_Y$ und Korrelation $\rho$ mit $|\rho|<1$, wenn es Dichte hat
$$
f_{X,Y}(x,y)=\frac{1}{2\pi\sigma_X\sigma_Y\sqrt{1-\rho^2}}
\exp\left(-\frac{z_x^2-2\rho z_xz_y+z_y^2}{2(1-\rho^2)}\right),
$$
wobei $z_x=\dfrac{x-\mu_X}{\sigma_X}$ und $z_y=\dfrac{y-\mu_Y}{\sigma_Y}$. Die Randverteilungen sind die Normalverteilungen $N(\mu_X,\sigma_X^2)$ und $N(\mu_Y,\sigma_Y^2)$ von Kapitel 6. Mit Null Covarianz $\rho=0$ und die Dichte wird
$$
f_{X,Y}(x,y)=\frac{1}{\sigma_X\sqrt{2\pi}}e^{-\frac{z_x^2}{2}}\cdot\frac{1}{\sigma_Y\sqrt{2\pi}}e^{-\frac{z_y^2}{2}},
$$
Das heißt, das Produkt der beiden Grenzdichten. Durch das Factorisationstheorem $X$ und $Y$ sind unabhängig. Die Schlussfolgerung erfordert, dass die gemeinsame Dichte diese Form hat, nicht nur die Randverteilungen.
:::

## Linearkombinationen und Faltung

::::teorema{#somme titolo="Erwartungswert und Varianz einer Linearkombination"}
Bei den beiden Kontrollen $\operatorname{Var}(X)=0{,}21$, $\operatorname{Var}(Y)=0{,}24$ und $\operatorname{Cov}(X,Y)=-0{,}02$. Die Summe $X+Y$ ist $0$, $1$, $2$ wahrscheinlich $0{,}10$, $0{,}50$, $0{,}40$, also $1{,}30$ und $0{,}50+4\cdot0{,}40-1{,}30^2=0{,}41$, wobei die Summe der beiden Variationen $0{,}45$ beträgt. Der Unterschied $0{,}04$ ist das Doppelte der modifizierten Zeichenkovarianz.

Für Variablen mit endlichen Sekundenmomenten und realen Koeffizienten $a$, $b$,
$$
\begin{aligned}
E[aX+bY]&=aE[X]+bE[Y],\\[6pt]
\operatorname{Var}(aX+bY)
&=a^2\sigma_X^2+b^2\sigma_Y^2\\[6pt]
&\quad+2ab\operatorname{Cov}(X,Y).
\end{aligned}
$$

Zwei Variablen mit Null-Kovarianz werden **unkorreliert** genannt; für sie verschwindet der Kovarianz-Begriff und die Varianz der Kombination ist $a^2\sigma_X^2+b^2\sigma_Y^2$. Zwei unabhängige Variablen sind unkorreliert.

Mit $a=1$ und $b=-1$ ergibt die Formel $\operatorname{Var}(X-Y)=\sigma_X^2+\sigma_Y^2-2\operatorname{Cov}(X,Y)$. Ist die Kovarianz positiv, so ist die Varianz der Differenz kleiner als die Summe der Varianzen.

:::dimostrazione
Die erste Identität ist Linearität der Erwartung. Für den zweiten ist die Abweichung der Kombination von ihrem Mittelwert
$$
aX+bY-(a\mu_X+b\mu_Y)=a(X-\mu_X)+b(Y-\mu_Y).
$$
Auf Quadrat hoch zu bekommen
$$
a^2(X-\mu_X)^2+b^2(Y-\mu_Y)^2+2ab(X-\mu_X)(Y-\mu_Y).
$$
Die ersten beiden Begriffe geben $a^2\sigma_X^2$ und $b^2\sigma_Y^2$ an, die dritten $2ab\operatorname{Cov}(X,Y)$ die Definition der Kovarianz.
:::
::::

:::teorema{#convoluzione titolo="Verteilung der Summe unabhängiger Zufallsvariablen"}
Zwei Würfel werden gerollt und $S=X+Y$ ist die Summe der Ergebnisse. Man hat $S=4$, wenn der erste Würfel $x$ und der zweite $4-x$ zeigt, mit $x=1,2,3$. Durch Unabhängigkeit hat jedes Paar Wahrscheinlichkeit $\dfrac16\cdot\dfrac16$, also
$$
P(S=4)=\sum_{x=1}^{3}p_X(x)\,p_Y(4-x)=3\cdot\frac{1}{36}=\frac{1}{12}.
$$

$X$ und $Y$ unabhängig sein und $S=X+Y$. Für diskrete Variablen
$$
p_S(s)=\sum_x p_X(x)p_Y(s-x).
$$
Für Variablen mit Dichten
$$
f_S(s)=\int_{\mathbb R}f_X(x)f_Y(s-x)\,dx.
$$
Das Integral wird die **Konvolution** der Dichten $f_X$ und $f_Y$ genannt.

Im diskreten Fall verläuft die Summe über die Paare $(x,s-x)$, d.h. die Summe $s$, jeweils mit Masse $p_X(x)p_Y(s-x)$ durch Unabhängigkeit. Bei Dichten beträgt die gemeinsame Dichte $f_X(x)f_Y(y)$ und das Ereignis $\{S\le s\}$ die Region $y\le s-x$, so dass die
$$
F_S(s)=\int_{\mathbb R}f_X(x)\left(\int_{-\infty}^{s-x}f_Y(y)\,dy\right)dx=\int_{\mathbb R}f_X(x)F_Y(s-x)\,dx.
$$
Wenn man unter dem Integralzeichen $s$ vergleicht, wird $F_Y(s-x)$ zu $f_Y(s-x)$ und erhält die Formel. Die gleiche Formel kommt mit dem Theorem über den Variablenwechsel, später, angewendet auf $(x,y)\mapsto(x,x+y)$, dessen Umkehr hat Jacobic $1$ entscheidend, dann ergänzt im Vergleich zu $x$ die Dichte von $(X,S)$.
:::

:::esempio{titolo="Summe zweier gleichverteilter Zufallsvariablen"}
$X$ und $Y$ unabhängig und gleichmäßig auf $(0,1)$ sein. Das Produkt $f_X(x)f_Y(s-x)$ entspricht $1$, wenn $0<x<1$ und $0<s-x<1$, das heißt, wenn $x$ zu $(0,1)\cap(s-1,s)$ gehört und $0$ sonst. Das Konvolutionsintegrale ist daher die Länge dieser Kreuzung.

Für $0<s<1$ ist der Schnitt $(0,s)$, Länge $s$. Für $1\le s<2$ ist es $(s-1,1)$, von der Länge $1-(s-1)=2-s$. Außerhalb $(0,2)$ ist die Kreuzung leer. Man erhält

- $f_S(s)=s$ wenn $0<s<1$;
- $f_S(s)=2-s$ wenn $1\le s<2$;
- $f_S(s)=0$ außerhalb $(0,2)$.

Das Diagramm ist ein Dreieck aus zwei Stücken von Fläche $\dfrac12$, so dass die Dichte hat integrale $1$.

::grafico{xmin=-0.3 xmax=2.32 ymin=-0.15 ymax=1.23 nomi="s,f_S(s)" poligoni="0,0 1,1 2,0" linee="-0.2,0 0,0 1,1 2,0 2.22,0" titolo="Dichte der Summe zweier unabhängiger, auf (0, 1) gleichverteilter Zufallsvariablen"}
:::

## Extremwerte und Transformationen zweier Zufallsvariablen

:::teorema{#estremi titolo="Maximum und Minimum unabhängiger Zufallsvariablen"}
Drei Studenten geben eine Prüfung zu unabhängigen Zeiten ab, jede Uniform zu $(0,1)$ Stunden. Der Raum wird frei, wenn der letzte eingeht, das heißt, zum Zeitpunkt $M$, das Maximum der drei Mal. Der Raum ist innerhalb einer halben Stunde frei, wenn alle drei innerhalb einer halben Stunde abgegeben haben, also $P\left(M\le\dfrac12\right)=\left(\dfrac12\right)^3=\dfrac18$.

$X_1,\ldots,X_n$ unabhängig sein, mit kumulativen Verteilungsfunktionen $F_1,\ldots,F_n$. $M$ bezeichnen das Maximum und $m$ das Minimum der $n$ Variablen. Für jeden Schwellenwert $t$:
$$
F_M(t)=\prod_{i=1}^n F_i(t),\qquad
P(m>t)=\prod_{i=1}^n(1-F_i(t)).
$$
Das Maximum beträgt höchstens $t$, wenn alle Variablen höchstens $t$ sind und das Minimum $t$ übersteigt, wenn alle $t$ überschreiten. Da die Variablen unabhängig sind, ist die Wahrscheinlichkeit, dass alle von ihnen die Bedingung erfüllen, das Produkt ihrer Wahrscheinlichkeiten.

Wenn die Variablen die gleiche Verteilungsfunktion $F$ haben, werden die Produkte $F(t)^n$ und $(1-F(t))^n$. Für die dreimalige Uniform auf $(0,1)$ hat man $F(t)=t$, also $F_M(t)=t^3$ und $P(m>t)=(1-t)^3$. Insbesondere $P\left(m>\dfrac12\right)=\left(1-\dfrac12\right)^3=\dfrac18$. Die beiden Kurven des Diagramms treffen sich an der Stelle $\left(\dfrac12,\dfrac18\right)$, weil bei $t=\dfrac12$ eine $1-t=t$ hat.

::grafico{curve="t,t^3,0,1;t,(1-t)^3,0,1" xmin=-0.12 xmax=1.25 ymin=-0.12 ymax=1.18 nomi="t,p" legenda="F_M(t)=t^3;P(m>t)=(1-t)^3" punti="0.5,0.125,pieno" segmenti="0.5,0,0.5,0.125" titolo="Verteilungsfunktion des Maximums und Wahrscheinlichkeit, dass das Minimum $t$ überschreitet, für drei unabhängige Gleichverteilungen auf $(0,1)$."}
:::

:::teorema{#jacobiano-congiunto titolo="Variablentransformation für eine gemeinsame Dichte"}
$(X,Y)$ auf dem Quadrat $(0,1)\times(0,1)$ gleich und $U=2X$, $V=Y$. Die Transformation verdoppelt die Abszisse, so dass sie die Fläche jeder Region verdoppelt, und $(U,V)$ ist auf dem Rechteck $(0,2)\times(0,1)$ mit der Dichte $\dfrac12$ gleichförmig.

Lassen Sie $(X,Y)$ eine Dichte haben, die Null außerhalb einer offenen Region $G$ (eine Region ohne ihre Grenzpunkte) ist, und lassen Sie $T$ eine Transformation von $G$ zu seinem Bild $T(G)$ mit drei Eigenschaften sein:

- es ist eins zu eins, d. h. jeder Punkt $(u,v)$ von $T(G)$ stammt genau aus einem Punkt $(x,y)$ von $G$;
- das Bild $T(G)$ ist eine offene Region;
- $T$ und seine inverse $T^{-1}$ haben kontinuierliche partielle Ableitungen (sie sind angeblich der Klasse $C^1$).

Einstellung $(U,V)=T(X,Y)$, für $(u,v)\in T(G)$
$$
f_{U,V}(u,v)=f_{X,Y}(T^{-1}(u,v))
\left|\det J_{T^{-1}}(u,v)\right|,
$$
und die Dichte ist Null außerhalb $T(G)$.

Hier ist $J_{T^{-1}}(u,v)$ die **Jakobische Matrix** der Umkehrung: Wenn die Umkehrung $x=x(u,v)$, $y=y(u,v)$ ist, hat die Matrix in der ersten Reihe die Ableitungen $x$ in Bezug auf $u$ und $v$ und in der zweiten Reihe die von $y$. Sein Determinant wird Jacobian Determinant genannt, und sein absoluter Wert ist der Faktor, mit dem sich kleine Flächen beim Übergang von der $(u,v)$er Ebene zur $(x,y)$er Ebene vervielfachen. Im ersten Beispiel ist die inverse $x=\dfrac u2$, $y=v$, ihre Matrix hat die Zeilen $\left(\dfrac12,0\right)$ und $(0,1)$, also die Determinante $\dfrac12$ und $f_{U,V}=1\cdot\dfrac12=\dfrac12$.

Die Jacobian Determinante des Inversen ist das Gegenstück zu dem der direkten Transformation. Für $u=3x+y$, $v=y$ hat die direkte Matrix die Zeilen $(3,1)$ und $(0,1)$ und Determinant $3$, also hat die inverse Determinante $\dfrac13$.
:::

:::esempio{titolo="Summe und Differenz als neue Koordinaten"}
$X$ und $Y$ unabhängig und gleichmäßig auf $(0,1)$ sein, damit mit gemeinsame Dichte $1$ auf dem Quadrat, und $U=X+Y$ und $V=X-Y$. Das Hinzufügen und Subtrahieren der beiden Gleichungen ergibt die inverse $x=\dfrac{u+v}{2}$, $y=\dfrac{u-v}{2}$. Seine Jacobian Matrix hat die Zeilen $\left(\dfrac12,\dfrac12\right)$ und $\left(\dfrac12,-\dfrac12\right)$, also ist die Determinante $\dfrac12\cdot\left(-\dfrac12\right)-\dfrac12\cdot\dfrac12=-\dfrac12$. Die Bedingungen $0<x<1$ und $0<y<1$ werden $0<u+v<2$ und $0<u-v<2$. Die gemeinsame Dichte von $(U,V)$ entspricht $1\cdot\left|-\dfrac12\right|=\dfrac12$ in der Region, in der beide Bedingungen liegen und Null anderswo.

Für $0<u<1$ ist der vertikale Querschnitt der Region $-u<v<u$ Länge $2u$. Die Integration in Bezug auf $v$ ergibt die Grenzdichte von $U$, nämlich $\dfrac12\cdot2u=u$. Sie fällt mit der Dichte der durch die Konvolution erhaltenen Summe zusammen.

::grafico{xmin=-0.18 xmax=2.35 ymin=-1.3 ymax=1.28 nomi="u,v" poligoni="0,0 1,1 2,0 1,-1" segmenti="0.6,-0.6,0.6,0.6" punti="0,0,vuoto;1,1,vuoto;2,0,vuoto;1,-1,vuoto" titolo="Bereich positiver Dichte von (U,V). Links von u=1 verläuft der gestrichelte Schnitt von −u bis u."}
:::

:::osservazione
Einige Transformationen sind erst eins zu eins, nachdem die Region in Teile aufgeteilt ist. Lassen $(X,Y)$ eine Dichte haben, die Null außerhalb $(-1,1)^2$ ist, und $U=X^2$ und $V=Y$ lassen. Ein Punkt $(u,v)$ mit $0<u<1$ stammt aus zwei Punkten, $(\sqrt u,v)$ mit $x>0$ und $(-\sqrt u,v)$ mit $x<0$. Auf jedem der beiden Teile ist die Transformation eins zu eins, und die Jacobian Determinante der inverse $x=\pm\sqrt u$, $y=v$ entspricht $\pm\dfrac{1}{2\sqrt u}$. Die beiden Teile sind voneinander getrennt, so dass die beiden Beiträge hinzufügen:
$$
f_{U,V}(u,v)=\frac{1}{2\sqrt u}\Big(f_{X,Y}(\sqrt u,v)+f_{X,Y}(-\sqrt u,v)\Big).
$$
Die Zeile $x=0$ hat einen Nullbereich, also hat sie Wahrscheinlichkeit Null und kann ignoriert werden.
:::

## Totaler Erwartungswert und totale Varianz

::::teorema{#totale titolo="Sätze vom totalen Erwartungswert und von der totalen Varianz"}
Bei beiden Kontrollen ist die bedingte Wartezeit $E[Y\mid X]$ $\dfrac23$ mit $0{,}30$ und $\dfrac47$ mit $0{,}70$ wahrscheinlich. Sein Mittelwert ist
$$
0{,}30\cdot\frac23+0{,}70\cdot\frac47=0{,}20+0{,}40=0{,}60,
$$
das genau $E[Y]$ ist. Die Werte von $X$ teilen die Einheiten in Gruppen, und $E[Y\mid X]$ ist das Mittel der Gruppe, zu der die Einheit gehört.

$Y$ sei integrierbar, das heißt, mit endlichem $E[|Y|]$. Dann gilt
$$
E[Y]=E\big[E[Y\mid X]\big].
$$
Wenn darüber hinaus $E[Y^2]$ endlich ist,
$$
\begin{aligned}
\operatorname{Var}(Y)
&=E[\operatorname{Var}(Y\mid X)]\\[6pt]
&\quad+\operatorname{Var}(E[Y\mid X]).
\end{aligned}
$$
Der erste Begriff ist das Mittel der Varianzen innerhalb der Gruppen. Die zweite ist die Varianz der Gruppenmittel.

:::dimostrazione
Im diskreten Fall, durch die Definition der bedingten Erwartung,
$$
E\big[E[Y\mid X]\big]=\sum_x E[Y\mid X=x]\,p_X(x)
=\sum_x\sum_y y\,\frac{p_{X,Y}(x,y)}{p_X(x)}\,p_X(x)
=\sum_{x,y}y\,p_{X,Y}(x,y)=E[Y].
$$
Der Nenner $p_X(x)$ löscht mit dem Gewicht $p_X(x)$. Für ein Paar mit einer Dichte ist die Berechnung mit Integral gleich.

Für die Varianz beginnt man mit der Identität $\operatorname{Var}(Y\mid X)=E[Y^2\mid X]-E[Y\mid X]^2$. Erwartungen und Anwendung des ersten Gesetzes auf $Y^2$ gibt
$$
E[\operatorname{Var}(Y\mid X)]=E[Y^2]-E\big[E[Y\mid X]^2\big].
$$
Die Varianz der Variablen $E[Y\mid X]$, die durch das erste Gesetz bedeutet $E[Y]$, ist
$$
\operatorname{Var}(E[Y\mid X])=E\big[E[Y\mid X]^2\big]-E[Y]^2.
$$
Die beiden gleichen Einheiten werden hinzugefügt, die Bezeichnung $E\big[E[Y\mid X]^2\big]$ wird aufgehoben und $E[Y^2]-E[Y]^2=\operatorname{Var}(Y)$ wird verlassen.
:::
::::

:::esempio{titolo="Streuung innerhalb der Gruppen und Unterschiede zwischen Gruppen"}
Eine Anlage verwendet mit gleicher Wahrscheinlichkeit zwei Produktionsmodi. $X$ werden der Modus verwendet und $Y$ die Anzahl der produzierten Teile. Im ersten Modus $Y$ hat $10$ und $4$, im zweiten mittleren $14$ und $8$.

- Der Gesamtdurchschnitt beträgt $E[Y]=\dfrac12\cdot10+\dfrac12\cdot14=12$.
- Die bedingten Varianzen sind $E[\operatorname{Var}(Y\mid X)]=\dfrac12\cdot4+\dfrac12\cdot8=6$.
- Die beiden bedingten Mittel sind beide in Entfernung $2$ vom Gesamtmittel, also $\operatorname{Var}(E[Y\mid X])=\dfrac12\cdot2^2+\dfrac12\cdot2^2=4$.

Durch das Gesetz der totalen Varianz, $\operatorname{Var}(Y)=6+4=10$. Das Teil $6$ stammt aus der Verteilung der Teile um den Mittelwert ihres eigenen Modus, das Teil $4$ aus dem Abstand zwischen den Mitteln $10$ und $14$.
:::
