---
titolo: "Schnittgrößen und Verläufe von Normalkraft, Querkraft und Biegemoment"
sommario: "Definition von Normalkraft, Querkraft und Biegemoment im Balkenquerschnitt, Berechnung aus dem Gleichgewicht eines Teilkörpers und Schnittgrößenverläufe bei Balken, Gerberträgern, Rahmen und Dreigelenkbögen."
---

## Innere Kräfte und Momente im Balken

Die mit den Gleichgewichtsbedingungen der Statik berechneten Auflagerreaktionen zeigen, wie ein Tragwerk seine Lasten auf die Auflager überträgt. Für die Bemessung eines Balkens müssen wir außerdem wissen, welche Kräfte seine Teile in jedem einzelnen Querschnitt aufeinander ausüben.

:::definizione{#trave-e-sezione titolo="Balken, Achse und Abschnitt"}
Ein **trave** ist ein Körper, in dem eine Größe, die Länge, die anderen zwei vorherrscht. Es beschreibt sich mit seinem **Achse**, die Verbindungslinie zwischen den Barizentern der Abschnitte und mit den **gerade Abschnitte**, die flachen orthogonalen Abbildungen an der Achse; für den Schwerpunkt und die Eigenschaften der Abschnitte wird auf das Thema der Geometrie der Massen verwiesen. In den flachen Strukturen liegt die Achse in Plan $xy$ und die Lasten wirken in diesem Plan. Ein gerader horizontaler Balken ist mit der Assisse $x$ des Querschnitts zu beschreiben; eine geneigte oder vertikale Stange mit der entlang der Achse gemessenen Assisse $s$.

Das kurze Segment zwischen zwei nahe gelegenen Abschnitten wird als **beam Element** bezeichnet. Es bietet eine Möglichkeit, die positiven Richtungen der inneren Kräfte und Momente zu definieren.
:::

:::definizione{#caratteristiche-della-sollecitazione titolo="Merkmale der Belastung"}
Betrachten Sie eine Balance Struktur und einen Abschnitt $S$, die den Balken in einen Teil links und einen Teil rechts teilt. Die beiden Parteien tauschen sich über $S$ Kräfte aus, die auf dem Abschnitt verteilt sind. Das System dieser Kräfte, reduziert auf den Schwerpunkt des Abschnitts, entspricht einer Kraft und einem Drehmoment, und ihre Komponenten sind die **Beanspruchungsmerkmale** in $S$:

- die **Normalkraft** $N$, die Kraftkomponente entlang der Balkenachse;
- die **Scharkraft** $T$, die Kraftkomponente senkrecht zur Achse in der Strukturebene;
- Der **biegende Moment** $M$, der Moment des Paares um eine Achse senkrecht zu dieser Ebene.

Nach dem Prinzip der Handlung und Reaktion übt der rechte Teil Kräfte aus und die Momente auf dem linken Teil sind gleich und stehen im Gegensatz zu denen, die von dem linken Teil auf dem rechten ausgeübt werden. So hat jeder innere Resultant einen einzigen Wert am Schnitt und wirkt in entgegengesetzter Richtung auf die beiden Streben. $N$ und $T$ werden in $\mathrm{kN}$, $M$ in $\mathrm{kN\,m}$ gemessen.

::struttura{nodi="A,0,0;B,8,0" aste="A-3 0;5 0-B" vincoli="A,cerniera;B,carrello" forze="3.7 0,0.7,0,N;4.3 0,-0.7,0,N;3.05 -0.9,0,-0.8,T;4.95 -0.1,0,0.8,T" coppie="3 0,1,M;5 0,-1,M" etichette="1.5,-0.9,linker Teil;6.5,-0.9,rechter Teil;4,0.9,S" titolo="Beide am Schnitt $S$ getrennten Balkenteile mit ihren betragsgleichen, entgegengesetzten Schnittgrößen"}

Diese Ergebnisstoffe werden zur Beurteilung der Belastungen im Material verwendet: $N$ verlängert oder verkürzt den Balken, $T$ neigt dazu, einen Abschnitt über den nächsten zu gleiten, und $M$ biegt den Balken. Die in der Strukturmechanik erfassten Festigkeitskontrollen beginnen mit den Höchstwerten dieser resultierenden Stoffe.
:::

## Vorzeichenkonvention

Die Richtungen $N$, $T$ und $M$ auf der linken Seite sind gegenüber denen auf der rechten Seite. Ihre Zeichen werden daher durch ihre Wirkung auf das Balkenelement definiert, was für beide Gesichter gleich ist.

:::definizione{#convenzione-di-segno titolo="Vorzeichenkonvention"}
Für einen horizontalen Balken, der von links nach rechts ausgerichtet ist, mit den Referenzfasern entlang des Bodens, verwenden Sie die folgenden Zeichen:

- $N$ ist positiv in **tension**, wenn es dazu neigt, das Element zu verlängern;
- $T$ ist positiv, wenn es dazu neigt, das Element *im Uhrzeigersinn* zu drehen;
- $M$ ist positiv, wenn es die *niedrigeren* Fasern unter Zug bringt und das Element konkav nach oben biegt.

Auf der rechten Seite des Konzils, das die normale Ausgestoßene in Richtung der $x$ wächst, sind positive Aktionen $N$ nach rechts, $T$ nach unten und $M$ nach dem Uhrzeigersinn; auf der linken Seite sind $N$ nach links, $T$ nach oben und $M$ nach Stunden.

::struttura{poligoni="0,0 1.2,0 1.2,0.8 0,0.8;3.2,0 4.4,0 4.4,0.8 3.2,0.8;6.4,0 7.6,0 7.6,0.8 6.4,0.8" tratteggi="0,0.12 1.2,0.12;3.2,0.12 4.4,0.12;6.4,0.12 7.6,0.12" forze="1.9 0.4,0.7,0,N;-0.7 0.4,-0.7,0,N;4.55 0.05,0,-0.7,T;3.05 0.75,0,0.7,T" coppie="7.75 0.4,1,M;6.25 0.4,-1,M" etichette="0.6,-0.6,N > 0;3.8,-0.6,T > 0;7,-0.6,M > 0" riferimento=0 titolo="Positive Richtungen von $N$, $T$ und $M$ an beiden Schnittufern. Die Schraffur kennzeichnet die unteren Fasern, die bei positivem $M$ auf Zug beansprucht werden"}

Mit dieser Vereinbarung gelten in einem Abschnitt mit verteilter Last $q$ (nach unten positiv) die Berichte $\dfrac{dT}{dx} = -q$ und $\dfrac{dM}{dx} = T$, die sich im Zusammenhang mit den undefinierten Balkengleichungen zeigen. Ein positiver Moment zeigt einen steifen Balken nach unten, wie ein von oben geladener Träger; ein negativer Moment zeigt ausgestreckte Oberfasern, wie in der Einfassungsabschnitt eines Kragträgers.
:::

:::definizione{#diagrammi-delle-sollecitazioni titolo="Diagramme von N, T und M"}
Das **Diagramm** einer Belastungskennzahl ist das Diagramm seines Wertes, abhängig von der Assisse, das auf der Achse des Balkens gezeichnet wird. Verwenden Sie die folgenden Konventionen:

- das Diagramm $M$ auf der Seite der **Faser unter Zug**, unterhalb der Achse, wo $M > 0$ und darüber, wo $M < 0$, ohne Schilder;
- die Diagramme $N$ und $T$ mit positiven Werten über der Achse zeichnen und mit $+$ und $-$ Zeichen versehen;
- die Werte an den Enden jedes Segments und bei Maxima und Minima markieren.

Die Diagramme zeigen, wo der Balken am meisten belastet ist und welche Seite er angespannt ist; von dieser Information hängt zum Beispiel die Position der Rüstungen in einem Betonbalken ab.
:::

## Berechnung mit dem Schnittverfahren

Sobald die Lagerreaktionen bekannt sind, können die inneren Kräfte und Momente durch die Aufnahme eines Teils der Struktur im Gleichgewicht gefunden werden.

::::teorema{#calcolo-per-sezioni titolo="Berechnung der Merkmale nach Abschnitten"}
Betrachten Sie eine Struktur im Gleichgewicht unter ihren Lasten und unterstützen Reaktionen, und lassen $S$ ein Abschnitt durch sie sein. Dann sind $N$, $T$ und $M$ bei $S$ die inneren Resultate, die, auf die Schnittfläche des linken Teils aufgetragen, alle äußeren Kräfte (Lasten und Reaktionen) auf diesem Teil ausgleichen. Die rechte Seite im Gleichgewicht zu nehmen, gibt die gleichen Werte.

Das Theorem reduziert die Berechnung von $N$, $T$ und $M$ in einem dreigleichen Balance-Abschnitt mit drei Unbekannten, einer für Gleichung. Es ist der Teil, auf dem sie weniger Kraft ausüben; für ein Kragträger ist es der Teil, der das äußerste freie, weil sie nicht reagieren.

:::dimostrazione
Jeder Teil eines Körpers im Gleichgewicht ist selbst im Gleichgewicht, wenn die Kräfte, die durch den Rest des Körpers übertragen werden, enthalten sind. Es wird empfohlen, $R^{\mathrm{sx}}_x$ und $R^{\mathrm{sx}}_y$ die Komponenten der Außenkraft, die auf der linken Seite aufgebracht werden und $M^{\mathrm{sx}}_S$ Der Moment, zu dem die $S$, gegen die Uhr positiv. Auf der rechten Seite des linken Teils wirkt positiv $N$ nach rechts, $T$ nach unten und $M$ gegen den Uhrzeigersinn. Momente über den Schwerpunkt von $S$ geben folgende Gleichgewichtsgleichungen für den linken Teil:
$$
\begin{cases}
R^{\mathrm{sx}}_x + N = 0 \\[4pt]
R^{\mathrm{sx}}_y - T = 0 \\[4pt]
M^{\mathrm{sx}}_S + M = 0
\end{cases}
$$
und die Momente von $N$ und $T$ um diesen Punkt verschwinden, weil beide Wirkungslinien durch ihn hindurchgehen. Das System hat eine einzigartige Lösung, so dass $N$, $T$ und $M$ ermittelt werden.

Für die rechte Seite sind die positiven internen Aktien $N$ nach links, $T$ nach oben und $M$ Stunden, und die gleichen Gleichungen geben $N = R^{\mathrm{dx}}_x$, $T = -R^{\mathrm{dx}}_y$, $M = M^{\mathrm{dx}}_S$. Die äußeren Kräfte auf beiden Seiten bilden zusammen das System aller Kräfte, die auf die Struktur angewandt werden, die ausgewogen ist; daher $R^{\mathrm{dx}}_x = -R^{\mathrm{sx}}_x$, $R^{\mathrm{dx}}_y = -R^{\mathrm{sx}}_y$ und $M^{\mathrm{dx}}_S = -M^{\mathrm{sx}}_S$. Daraus folgt, dass beide Seiten dieselben Werte haben.
:::
::::

:::osservazione{#regole-pratiche titolo="Praktische Regeln für einen horizontalen Balken"}
Der Beweis gibt die Formeln in den Übungen verwendet. Die Verwendung der nach links wirkenden äußeren Kräfte von Abschnitt $S$ gibt:
$$
N = -R^{\mathrm{sx}}_x ,
\qquad
T = R^{\mathrm{sx}}_y ,
\qquad
M = -M^{\mathrm{sx}}_S ;
$$
und die Nutzung der äußeren Kräfte nach rechts gibt:
$$
N = R^{\mathrm{dx}}_x ,
\qquad
T = -R^{\mathrm{dx}}_y ,
\qquad
M = M^{\mathrm{dx}}_S .
$$
Mit den linken Teilen ist der Schnitt die Summe der vertikalen Kräftekomponenten, positive Griffe nach oben, und das Biegemoment ist die Summe ihrer Momente im Vergleich zu $S$, positives Abfangen nach *hÄhnlich*. Zum Beispiel ein Träger mit der Reaktion $V_A = 8\,\mathrm{kN}$ nach oben in $A$ und keine Last in den ersten $2\,\mathrm{m}$ ha, bei $1{,}5\,\mathrm{m}$ von $A$, $T = 8\,\mathrm{kN}$ und $M = 8 \cdot 1{,}5 = 12\,\mathrm{kN\,m}$, weil $V_A$ Zeit hat im Vergleich zum Abschnitt.
:::

## Einzelkräfte

Zwischen zwei Punkten, an denen sich die Belastung ändert, wird jede innere Kraft oder jeder Moment durch einen einzigen Ausdruck beschrieben. Diese Intervalle werden **segmente** genannt, und die Diagramme werden jeweils ein Segment nacheinander konstruiert.

::::teorema{#andamento-nei-campi titolo="Entwicklung in einem Feld mit gleichmäßiger Last"}
Sowohl $(a, b)$ als auch ein Feld eines horizontalen Balkens, auf dem nur eine gleichmäßige, möglicherweise Nulllast von $q$ ausgeübt wird, und $N_a$, $T_a$, $M_a$ Werte im rechten Abschnitt von $a$. Dann für $a < x < b$
$$
N(x) = N_a ,
\qquad
T(x) = T_a - q\,(x - a) ,
\qquad
M(x) = M_a + T_a\,(x - a) - \frac{q\,(x - a)^2}{2} .
$$
In den Abwasserfeldern ist $T$ konstant und $M$ linear; in den Feldern mit gleichmäßiger Belastung $T$ linear und $M$ ist eine Parabel. Außerdem ist die Ableitung von $M$ $T$, also ist die Steigung des Diagramms von $M$ an jedem Punkt der Wert des Schnittes.

:::dimostrazione
Die links liegenden Kräfte des Abszisseabschnitts $x$ sind die links gelegenen Kräfte von $a$ plus die Last auf dem Abschnitt $a$ bis $x$, dessen Ergebnis $q\,(x - a)$ wert ist, ist nach unten gerichtet und geht durch den mittleren Punkt des Abschnitts. Das horizontale Ergebnis ändert sich nicht, so dass für die praktischen Regeln $N$ $N_a$ bleibt. Das vertikale Ergebnis sinkt um $q\,(x - a)$, also $T(x) = T_a - q\,(x - a)$. Die Formel der Poländerung (Thema über Kräftesysteme) gibt den Moment im Vergleich zu $x$ der Kräfte links von $a$, die $M^{\mathrm{sx}}_a - (x - a)\,T_a$ wert ist; die Last des Abschnitts hat Arm $\dfrac{x - a}{2}$ und Zeit gegen $\dfrac{q\,(x - a)^2}{2}$. Wenn Sie das Zeichen nach Regel $M = -M^{\mathrm{sx}}_S$ ändern, erhalten Sie den Ausdruck von $M(x)$ und abgeleitet $T(x)$.
:::
::::

::::teorema{#salto-del-taglio titolo="Sprung des Schnittes unter konzentrierter Kraft"}
Bei der Koordinaten $x_0$ wird angenommen, dass eine konzentrierte Kraft mit den Komponenten $F_x$ und $F_y$ wirkt. Von links nach rechts über $x_0$,
$$
N(x_0^+) - N(x_0^-) = -F_x ,
\qquad
T(x_0^+) - T(x_0^-) = F_y ,
$$
$M$ ist ständig. Eine vertikale Kraft $F$ nach unten führt dann zum Abwärtstrend des Querkraftverlaufs von $F$ und das $M$-Diagramm hat $x_0$ einen **winkeligen Punkt**, da die Steigungen links und rechts die beiden verschiedenen Schnittwerte sind.

:::dimostrazione
Die Kräfte links eines gerade rechts von $x_0$ sind die Kräfte links von einem gerade links, plus die Kraft in $x_0$ angewendet. Für die praktischen Regeln $N$ variiert von $-F_x$ und $T$ variiert von $F_y$. Das Moment der Kraft in Bezug auf einen Abschnitt, der sich $x_0$ nähert, neigt zu Null, weil der Arm zu Null neigt; daher hat $M$ keine Sprünge.
:::
::::

:::esempio{titolo="Balken mit einer Kraft gestützt"}
Der Balken $AB$, lang $6\,\mathrm{m}$, hat ein Gelenk in $A$ und ein Loslager in $B$ und bringt nach $C$, a $2\,\mathrm{m}$ von $A$, die Stärke $F = 12\,\mathrm{kN}$ Nach unten. Die Reaktionen sind $H_A = 0$, $V_A = 8\,\mathrm{kN}$ und $V_B = 4\,\mathrm{kN}$, beide nach oben. Im Feld $AC$ ist die einzige Kraft nach links $V_A$, also $T = 8\,\mathrm{kN}$ und $M = 8x$. Im Feld $CB$ ist die rechte Seite, die nur $V_B$ enthält, und gibt $T = -4\,\mathrm{kN}$ und $M = 4\,(6 - x)$. In $C$ fällt der Schnitt um $12\,\mathrm{kN}$, d.h. um $F$, und der Moment erreicht $M_C = 16\,\mathrm{kN\,m}$, das ist $\dfrac{F a b}{L}$ mit $a = 2\,\mathrm{m}$, $b = 4\,\mathrm{m}$ und $L = 6\,\mathrm{m}$.

::struttura{nodi="A,0,0;C,2,0;B,6,0" aste="A-B" vincoli="A,cerniera;B,carrello" diagramma="0,0,2,0,8;2,0,6,0,-4" segni=1 titolo="Querkraftverlauf $T$ ($\mathrm{kN}$)"}

::struttura{nodi="A,0,0;C,2,0;B,6,0" aste="A-B" vincoli="A,cerniera;B,carrello" diagramma="0,0,2,0,8*s;2,0,6,0,-4*s+16" verso=-1 forze="C,0,-1.5,F" titolo="Biegemomentenverlauf $M$ ($\mathrm{kN\,m}$)"}
:::

## Streckenlasten

Unter einer verteilten Last ist das Biegemomentenverlauf gebogen, und sein Maximum liegt im Allgemeinen in einem Segment.

:::esempio{titolo="Frei aufliegender Balken mit Gleichlast"}
Der Balken $AB$ der Länge $L = 6\,\mathrm{m}$ wird einfach an beiden Enden getragen und trägt die gleichmäßige Last $q = 4\,\mathrm{kN/m}$ über die gesamte Spannweite. Für $V_A = V_B = \dfrac{qL}{2} = 12\,\mathrm{kN}$ Symmetrie. Das Teil links von einem Abschnitt bei der Koordinaten $x$ trägt Reaktion $V_A$ und Last $q x$ mit Hebelarm $\dfrac{x}{2}$, geben
$$
T(x) = 12 - 4x ,
\qquad
M(x) = 12x - 4x \cdot \frac{x}{2} = 12x - 2x^2 .
$$
Die Querkraft verschwindet in der Mitte der Spannweite, wo der Biegemoment $M(3) = 18\,\mathrm{kN\,m}$ oder $\dfrac{qL^2}{8}$ beträgt.

::struttura{nodi="A,0,0;B,6,0" aste="A-B" vincoli="A,cerniera;B,carrello" diagramma="0,0,6,0,-2*s^2+12*s" verso=-1 carichi="A,B,0.6,0.6,q" titolo="Biegemomentenverlauf $M$ ($\mathrm{kN\,m}$)"}
:::

:::osservazione{#momento-massimo titolo="Maximaler Moment, in dem der Schnitt rückgängig gemacht wird"}
Für das Theorem über den Verlauf in einem Feld ist die Ableitung von $M$ $T$. Der glättende Moment ist also maximal oder minimal, innerhalb eines Feldes, in dem Abschnitt, in dem der Schnitt abbricht, und in den Extremen der Felder, in denen der Schnitt Zeichen mit einem Sprung ändert. Um den maximalen Moment zu finden, löst sich $T(x) = 0$ und ersetzt den Wert in $M(x)$ gefunden. Der Bericht $\dfrac{dM}{dx} = T$ gilt für jede verteilte Last, wie es in dem Thema über die undefinierten Balancegleichungen des Balkens gezeigt wird.
:::

:::esempio{titolo="Kragträger mit dreieckiger Last"}
Das $AB$, $L = 3\,\mathrm{m}$ lange Kragträger ist in $A$ eingeklemmt und trägt eine dreieckige Last, die $q_0 = 6\,\mathrm{kN/m}$ in $A$ wert ist und im freien Extrem $B$ abbricht. Die rechte Seite des Abszisse-Abschnitts $x$ ist ohne Reaktion zu verwenden: Die Last auf ihr ist ein Grunddreieck $3 - x$ und Höhe $2\,(3 - x)$, wobei die Last $(3 - x)^2$ nach unten gerichtet ist und auf ein Drittel der Basis aus dem Abschnitt aufgetragen wird. Nach den praktischen Regeln
$$
T(x) = (3 - x)^2 ,
\qquad
M(x) = -(3 - x)^2 \cdot \frac{3 - x}{3} = -\frac{(3 - x)^3}{3} .
$$
Der Schnitt ist von zweiter Klasse und der Moment von dritter Klasse; bei der Inkastra $T = 9\,\mathrm{kN}$ und $M = -9\,\mathrm{kN\,m}$, mit den oberen Fasern ausgestreckt. Die gleichen Werte sind die Reaktionen $V_A = 9\,\mathrm{kN}$ nach oben und $M_A = 9\,\mathrm{kN\,m}$ nach dem gegen den Uhrzeigersinn.
:::

## Einzelmomente und Überhänge

::::teorema{#salto-del-momento titolo="Momentsprung unter einem konzentrierten Paar"}
An der Sektion mit Koordinaten $x_0$, nehmen Sie an, ein konzentriertes Paar $\mathcal{M}$ wirkt, positiv gegen den Uhrzeigersinn. Dann gilt
$$
M(x_0^+) - M(x_0^-) = -\mathcal{M} ,
$$
während $N$ und $T$ Sie sind ständig. Ein Antihistorisches Paar läßt das Diagramm von $M$ von $\mathcal{M}$ herabsteigen, ein Kräftepaar im Uhrzeigersinn läßt es steigen; die Steigungen nach links und rechts sind gleich, weil der Schnitt nicht verändert wird.

:::dimostrazione
Die Kräfte links in einem Abschnitt rechts von $x_0$ sind die Kräfte links in einem Abschnitt links, plus Paar $\mathcal{M}$. Das Drehmoment hat sich nicht verändert, so dass sich $N$ und $T$ nicht ändern; seine Zeit ist $\mathcal{M}$ im Vergleich zu jedem Pol, so dass für Regel $M = -M^{\mathrm{sx}}_S$ das Biegemoment variiert von $-\mathcal{M}$.
:::
::::

:::esempio{titolo="Balken mit einem Paar"}
Der Balken $AB$, lang $6\,\mathrm{m}$, unterstützt von extremen, führt zu $C$, a $2\,\mathrm{m}$ von $A$, das Paar gegen die Uhr $\mathcal{M} = 12\,\mathrm{kN\,m}$. Das Gleichgewicht bei der Drehung um $B$ gibt $V_A = \dfrac{\mathcal{M}}{L} = 2\,\mathrm{kN}$ nach oben, und die vertikale Übertragung gibt $V_B = -2\,\mathrm{kN}$, d.h. $2\,\mathrm{kN}$ nach unten. Der Schnitt ist $2\,\mathrm{kN}$ auf dem gesamten Balken wert. Das Moment ist $M = 2x$ in Feld $AC$ und $M = 2x - 12$ in Feld $CB$: $C$ fällt von $4\,\mathrm{kN\,m}$ auf $-8\,\mathrm{kN\,m}$, und die beiden Abschnitte sind parallel.

::struttura{nodi="A,0,0;C,2,0;B,6,0" aste="A-B" vincoli="A,cerniera;B,carrello" diagramma="0,0,2,0,2*s;2,0,6,0,2*s-8" verso=-1 coppie="C,1,ℳ" titolo="Biegemomentenverlauf $M$ ($\mathrm{kN\,m}$)"}
:::

:::esempio{titolo="Träger mit Überhang"}
Der Balken $AC$, lang $6\,\mathrm{m}$, hat ein Gelenk in $A$ und ein Loslager in $B$, a $4\,\mathrm{m}$ von $A$; der Abschnitt $BC$ ist eins **Überhang**. Die einheitliche Last $q = 3\,\mathrm{kN/m}$ wirkt auf $AB$ und die Kraft $F = 4\,\mathrm{kN}$ nach unten wirkt im freien Extrem $C$. Die Drehung um $A$ gibt $4\,V_B - 12 \cdot 2 - 4 \cdot 6 = 0$, dann $V_B = 12\,\mathrm{kN}$, und die vertikale Übertragung gibt $V_A = 4\,\mathrm{kN}$, beide nach oben. In Feld $AB$
$$
T(x) = 4 - 3x ,
\qquad
M(x) = 4x - \frac{3x^2}{2} ;
$$
während auf dem Überhang, mit der rechten Hand Teil gibt $T = 4\,\mathrm{kN}$ und $M = -4\,(6 - x)$. Bei $B$ steigt die Querkraft um $12\,\mathrm{kN}$, oder $V_B$, und der Moment gleich $-8\,\mathrm{kN\,m}$. Der Schnitt wird in $x = \dfrac{4}{3}\,\mathrm{m}$ storniert, wo der Moment hat die maximale positive $\dfrac{8}{3}\,\mathrm{kN\,m} \approx 2{,}67\,\mathrm{kN\,m}$. Der Überhang macht den Moment über die Stütze negativ und setzt die oberen Fasern unter Zug.

::struttura{nodi="A,0,0;B,4,0;C,6,0" aste="A-C" vincoli="A,cerniera;B,carrello" diagramma="0,0,4,0,-1.5*s^2+4*s;4,0,6,0,4*s-8" verso=-1 titolo="Biegemomentenverlauf $M$ ($\mathrm{kN\,m}$)"}
:::

## Gerberträger

In einem Gerberstrahl können die Reaktionen und inneren Gelenkkräfte durch Trennen des Balkens in Segmente gefunden werden, wie im Kapitel über zusammengesetzte Strukturen. Sobald die Reaktionen bekannt sind, wird der Balken als ein einziger Balken betrachtet.

:::osservazione{#cerniera-interna titolo="Nullpunkt im inneren Gelenk"}
Ein inneres Gelenk überträgt Kräfte $X_C$ und $Y_C$ zwischen den beiden Segmenten, aber kein Paar. Das Biegemoment am Gelenk ist das zwischen den Segmenten übertragene Moment, also ist es Null, $M_C = 0$. Wenn keine konzentrierten Kräfte am Gelenk wirken, sind $N$ und $T$ kontinuierlich, und das Momentenverlauf durchläuft das Gelenk ohne Sprung oder Ecke. Die Bedingung $M_C = 0$ bietet auch eine numerische Überprüfung.
:::

:::esempio{titolo="Gerberträger mit gleichmäßiger Last"}
Der Balken $AB$, lang $6\,\mathrm{m}$, ist in $A$, hat ein inneres Gelenk in $C$, a $2\,\mathrm{m}$ von $A$, und ein Loslager in $B$; die gleichmäßig verteilte Last $q = 2\,\mathrm{kN/m}$ wirkt auf den gesamten Balken. Der Stamm $CB$, der in $C$ und $B$ positioniert ist, trägt $8\,\mathrm{kN}$, dann $V_B = 4\,\mathrm{kN}$ und der Rumpf $CB$ positioniert sich auf den Rumpf $AC$ mit $4\,\mathrm{kN}$. Das Gleichgewicht des gesamten Balkens gibt $V_A = 8\,\mathrm{kN}$ nach oben und $M_A = 12\,\mathrm{kN\,m}$ nach oben gegen den Uhrzeigersinn. Mit der linken Seite eines Abszisseabschnitts $x$
$$
T(x) = 8 - 2x ,
\qquad
M(x) = -12 + 8x - x^2 ,
$$
einen einzigen Ausdruck über den gesamten Balken, da die verteilte Last im gesamten Verlauf gleich ist. Der Moment verschwindet am Gelenk $C$ und erreicht sein positives Maximum $4\,\mathrm{kN\,m}$ bei $x = 4\,\mathrm{m}$, wobei $T = 0$.

::struttura{nodi="A,0,0;C,2,0;B,6,0" aste="A-B" vincoli="A,incastro,180;B,carrello" cerniere="C" diagramma="0,0,2,0,-s^2+8*s-12;2,0,6,0,-s^2+4*s" verso=-1 titolo="Biegemomentenverlauf $M$ ($\mathrm{kN\,m}$)"}
:::

## Rahmen mit senkrechten und geneigten Stäben

Die Elemente eines Rahmens laufen in verschiedene Richtungen, so dass *links*, *rechts*, *oben* und *unten* relativ zum einzelnen Element interpretiert werden müssen.

:::definizione{#fibre-di-riferimento titolo="Wege und Referenzfasern"}
Für jede Stange eines Fahrgestells wird ein **Gehweg**gewählt, der die Abszisse $s$ entlang der Achse befestigt und die**Referenzfasern** auf der rechten Seite des Stabsführers gezeichnet. Wenn die Zeichnung so lange gedreht wird, wie der Stab horizontal und von links nach rechts verläuft, stehen die gestrichelten Fasern unten und gelten als Zeichenkonvent und die praktischen Regeln des horizontalen Balkens: $M > 0$ Vorhänge der gestrichelten Fasern und $T > 0$ Drehung des Konsoles in Richtung der Zeit. Die normale Belastung hängt nicht von der Wahl ab: $N > 0$ ist Zug.

In einem Portal geht man gewöhnlich von einem Fuß zum anderen, steigt auf die linke Säule, durch den Querweg und steigt auf die rechte Säule; die gestrichelten Fasern sind dann alle innerhalb des Portals. Das Diagramm von $M$ zeichnet sich wie bei den Balken durch die ausgestreckten Fasern.
:::

:::osservazione{#aste-inclinate titolo="Teile entlang der Achse und Orthogonal an der Achse"}
Für eine Stange, die den Winkel $\alpha$ mit der Achse $x$, die in Richtung der Richtung $\hat{t} = (\cos\alpha, \sin\alpha)$ gelaufen ist, bildet, ist $\hat{n} = (-\sin\alpha, \cos\alpha)$ die orthogonale Richtung, die um $90^\circ$ gegen den Uhrzeigersinn gedreht wird. Die praktischen Regeln werden
$$
N = -\big( R^{\mathrm{sx}}_x \cos\alpha + R^{\mathrm{sx}}_y \sin\alpha \big) ,
\qquad
T = -R^{\mathrm{sx}}_x \sin\alpha + R^{\mathrm{sx}}_y \cos\alpha ,
\qquad
M = -M^{\mathrm{sx}}_S ,
$$
wobei *links* die Stelle, die dem Abschnitt auf dem Weg vorangeht. Für $\alpha = 0$ sind die Formeln des horizontalen Balkens wieder zu finden; für eine Säule von unten nach oben, mit $\alpha = 90^\circ$, $N = -R^{\mathrm{sx}}_y$ und $T = -R^{\mathrm{sx}}_x$. Eine vertikale Kraft auf einer geneigten Stange trägt somit sowohl zur normalen Belastung als auch zum Schneiden bei.
:::

::::teorema{#nodo-rigido titolo="Kontinuität des Moments in einem starren Knoten"}
Es ist ein starrer Knoten, in dem zwei Stäbe aufeinander treffen, eine nach der anderen, mit den Fasern auf beiden Seiten der Pfade auf der rechten Seite gestrichelt, und es wird in den Knoten auf die meisten konzentriert Kraft. Dann ist das Biegemoment am Ende der ersten Stab gleich dem glitzernden Moment am Anfang der zweiten. Wenn im Knoten auch ein Paar $\mathcal{M}$ Antihistorie wirkt, variiert der Moment von $-\mathcal{M}$, wie in einem geraden Balken.

In einem Portal, das von einem Fuß zum anderen fährt, bleibt das Diagramm von $M$ also auf der gleichen Seite beim Übergang von der Säule zum anderen: Wenn die inneren Fasern in der Säule ausgestreckt sind, dann auch im Querbalken.

:::dimostrazione
Der Aufbauabschnitt zwischen einem Abschnitt der ersten Stab und einem Abschnitt der zweiten Stab wird im Abstand von $\varepsilon$ vom Knoten isoliert. Auf dem ersten Abschnitt, der eine linke Seite gegenüber der Fahrstrecke ist, wirkt der Moment $M_1$; auf dem zweiten, das eine rechte Seite ist, wirkt der Zeitunterschied $M_2$. Das Gleichgewicht der Drehung um den Knoten gibt $M_2 - M_1$ plus Momente der Kräfte auf beiden Seiten und der möglichen Kraft im Knoten, gleich Null. Die Arme dieser Kräfte sind bei Plus $\varepsilon$, also für $\varepsilon \to 0$ erhalten Sie $M_2 = M_1$. Mit einem Paar $\mathcal{M}$ im Knoten wird die Gleichung $M_2 - M_1 + \mathcal{M} = 0$.
:::
::::

:::esempio{titolo="Horizontale Tür"}
Das Portal $ABCD$ hat die Säulen $AB$ und $DC$ hoch $4\,\mathrm{m}$ und die Querstraße $BC$ lang $4\,\mathrm{m}$; ist mit einem Gelenk in $A$ und einem Loslager in $D$ gebunden und führt in $B$ die horizontale Kraft $F = 6\,\mathrm{kN}$ nach rechts. Die Reaktionen sind $H_A = -6\,\mathrm{kN}$, d. h. $6\,\mathrm{kN}$ nach links, $V_A = -6\,\mathrm{kN}$, d. h. $6\,\mathrm{kN}$ nach unten und $V_D = 6\,\mathrm{kN}$ nach oben. Die Struktur wird von $A$ bis $D$ mit gestrichelten Fasern im Inneren durchquert.

- Säule $AB$, mit $s$ gemessen von $A$: Der vor dem Abschnitt stehende Teil enthält $H_A$, der Arm $s$, dann $M = 6s$, positiv, mit den inneren Fasern ausgestreckt, $N = 6\,\mathrm{kN}$ und $T = 6\,\mathrm{kN}$.
- Quer $BC$, mit $s$ gemessen von $B$: mit dem Teil, der dem Abschnitt folgt, der nur $V_D$, $M = 6\,(4 - s)$ enthält, von $24\,\mathrm{kN\,m}$ in $B$ bis Null in $C$, $T = -6\,\mathrm{kN}$ und $N = 0$.
- Säule $CD$: $V_D$ wirkt entlang der Achse, dann $M = 0$, $T = 0$ und $N = -6\,\mathrm{kN}$ Druck.

In $B$ ist der Moment $24\,\mathrm{kN\,m}$ sowohl am Scheitelpunkt der Säule als auch am Anfang des Querwegs, mit den inneren Fasern in beide, wie das Theorem auf dem starren Knoten bestimmt.

::struttura{nodi="A,0,0;B,0,4;C,4,4;D,4,0" aste="A-B;B-C;C-D" vincoli="A,cerniera;D,carrello" diagramma="0,0,0,4,6*s;0,4,4,4,-6*s+24;4,4,4,0,0" verso=-1 scala=0.025 numeri=0 etichette="-0.35,3.7,24" titolo="Biegemomentenverlauf $M$ ($\mathrm{kN\,m}$)"}
:::

## Dreigelenkbogen

Ein dreischarnieriger Bogen mit geraden Strichen wird wie ein Rahmen studiert. Der horizontale Schub im Kapitel über die zusammengesetzten Strukturen komprimiert den Querbalken und erzeugt Momente, die im Zeichen denen eines einfach gestützten Balkens gegenüberstehen.

:::osservazione{#asta-tra-due-cerniere titolo="Stab zwischen zwei Gelenken"}
Seien Sie eine gerade Stange, die mit dem Rest der Struktur durch zwei Gelenke an seine Extreme verbunden ist und keine Last entlang der Achse. Die Stange ist unter den nur zwei Kräften, die von den Gelenken übertragen werden, ausgeglichen, so dass diese Kräfte entgegengesetzt und direkt entlang der Linie, die die Gelenke verbindet, d.h. entlang der Achse der Stange. Daher ist in jedem Abschnitt des Stabs $T = 0$, $M = 0$ und $N$ konstant, und der Stab verhält sich wie ein Pendel. In einem Drei-Gelenk-Bogen mit einer einzigen Kraft in der Schlinge angewendet, sind beide Stäbe in dieser Situation und sind nur Tabletten.
:::

:::esempio{titolo="Dreischarnier-Portal mit gleichmäßiger Last"}
Das Portal hat die Füße $A$ und $B$ gefeilte, die Säulen $AD$ und $BE$ hoch $4\,\mathrm{m}$, die Querstraße $DE$ lang $6\,\mathrm{m}$ mit dem inneren Gelenk $C$ in der Mitte, und bringt die einheitliche Last $q = 4\,\mathrm{kN/m}$ auf dem Querweg. Für Symmetrie $V_A = V_B = 12\,\mathrm{kN}$; der Nullmomentzustand in $C$ für die linke Seite gibt den Schub $H_A = \dfrac{9}{2}\,\mathrm{kN}$ nach rechts und, für die horizontale Translation, $H_B = -\dfrac{9}{2}\,\mathrm{kN}$, d.h. nach links. Das Portal von $A$ zu $B$ mit gestrichelten Innenfasern.

- Säule $AD$: $M = -\dfrac{9}{2}\,s$, so sind die äußeren Fasern ausgestreckt und in $D$ hat es $M = -18\,\mathrm{kN\,m}$; $N = -12\,\mathrm{kN}$.
- Quer $DE$, mit $s$ gemessen von $D$: $M = -18 + 12s - 2s^2$, die in $C$ abschwenkt, für $s = 3\,\mathrm{m}$, und zurück zu $-18\,\mathrm{kN\,m}$ in $E$; $N = -\dfrac{9}{2}\,\mathrm{kN}$, das heißt, der Querschnitt wird durch Schub komprimiert.
- Spalte $EB$: Durch Symmetrie variiert $M$ von $-18\,\mathrm{kN\,m}$ bei $E$ bis Null bei $B$.

Ohne Schub würde der Querbalken wie ein Träger aussehen, der mit maximaler Zeit $\dfrac{qL^2}{8} = 18\,\mathrm{kN\,m}$ in der Mitte liegt; der Schub bewegt das Diagramm in Richtung der äußeren Fasern und löscht den Moment im Gelenk $C$.

::struttura{nodi="A,0,0;D,0,4;C,3,4;E,6,4;B,6,0" aste="A-D;D-E;E-B" vincoli="A,cerniera;B,cerniera" cerniere="C" diagramma="0,0,0,4,-4.5*s;0,4,3,4,-2*s^2+12*s-18;3,4,6,4,-2*s^2;6,4,6,0,4.5*s-18" verso=-1 titolo="Biegemomentenverlauf $M$ ($\mathrm{kN\,m}$)"}
:::
