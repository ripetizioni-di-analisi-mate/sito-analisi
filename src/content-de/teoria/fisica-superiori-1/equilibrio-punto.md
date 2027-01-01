---
titolo: "Kräftegleichgewicht am Massenpunkt"
sommario: "Freikörperbilder, Kräftegleichgewicht in Komponenten, schiefe Ebenen, Reibung und Zwangsbedingungen."
---

## Gleichgewichtsbedingungen

:::teorema{#condizioni titolo="Verschwindende Resultierende"}
Eine **Kraft** entsteht, wenn ein Körper einen anderen schiebt oder zieht. Die Maßeinheit der Kraft ist das **Newton** mit dem Einheitenzeichen $\mathrm N$. Ein Gegenstand mit einer Masse von $100$ Gramm hat eine Gewichtskraft von ungefähr $1\,\mathrm N$.

Ein **Materialpunkt** ist ein Körper, der wie ein Punkt behandelt wird. Dieses Modell ist geeignet, wenn die Form und die Rotationen des Körpers für die Frage keine Rolle spielen. Für einen von drei Seilen gezogenen Ring ist nur, ob er sich bewegt, der Ring wird also als Punkt behandelt.

Ein materieller Punkt ist in **statischem Gleichgewicht**, wenn er im Vergleich zu einer **Tumorreferenz**, d. h. zu einer Beobachtungsumgebung, in der ein Körper, auf dem keine Kräfte wirken, still steht oder sich mit konstanter Geschwindigkeit bewegt, steht. In diesem Kapitel ist der Rahmen der Klassenraum, der als Trägheit betrachtet wird.

Der **resultante** ist die Vektorsumme aller äußeren Kräfte, d.h. der Kräfte, die andere Körper auf das Teilchen ausüben. Es wird $\vec R$ geschrieben, wo der Pfeil einen Vektor markiert, d.h. eine Menge mit einer Größe (hier der Betrag der Kraft, in Newton), eine Richtung und ein Sinn. Die Gleichgewichtsbedingung ist, dass das Ergebnis der **zero Vektor** $\vec 0$, das heißt der Vektor der Helligkeit Null.

Zur Berechnung des Ergebnises werden zwei senkrechte Achsen $x$ und $y$ fixiert, jeweils mit positivem Sinn. Die **Komponente** einer Kraft entlang einer Achse ist der Teil der Kraft, der entlang dieser Achse wirkt. Es hat das Zeichen $+$, wenn es im positiven Richtungssinn zeigt und das Zeichen $-$, wenn es den entgegengesetzten Weg zeigt. Mit der $x$ Achse rechts ist eine Kraft von $6\,\mathrm N$ nach links mit Bauteil $F_x=-6\,\mathrm N$ ausgestattet. In einer Ebene entspricht der Zustand $\vec R=\vec 0$ zwei unabhängigen Gleichungen, die zusammen erfüllt werden müssen:
$$
\begin{cases}
R_x=\sum F_x=0,\\
R_y=\sum F_y=0.
\end{cases}
$$
Das Symbol $\sum$ ist das griechische Großbuchstaben-Sigma und wird als "Summe von" gelesen. Der Ausdruck $\sum F_x$ bezeichnet die Summe der Bestandteile entlang $x$ aller Kräfte, jede mit ihrem Zeichen, und $R_x$ ist die Komponente des resultierenden entlang $x$.

Wenn das Teilchen bereits in Ruhe ist und das Ergebnis Null bleibt, bleibt das Teilchen in Ruhe. Wenn er sich bereits bewegt, behält ein Null-Resultant seine Geschwindigkeit.
:::

:::esempio{titolo="Gleichgewicht eines Rings auf einer Führung"}
Ein Ring wird in eine horizontale Führung, d. h. in eine Stange, die fließt, gestopft. Zwei Seile ziehen es entlang der Führung. Die erste übt eine Kraft von $11\,\mathrm N$ nach rechts und die zweite eine Kraft von $6\,\mathrm N$ nach links aus. Rechts wird als positiv betrachtet, so dass die erste Kraft Komponente $+11\,\mathrm N$ und die zweite $-6\,\mathrm N$ hat. Ihre Summe ist
$$
R_x=11\,\mathrm N-6\,\mathrm N=5\,\mathrm N.
$$
Ein drittes Seil bringt die Summe auf Null, wenn seine Komponente $F_{3x}$ $5\,\mathrm N+F_{3x}=0$, d.h. $F_{3x}=-5\,\mathrm N$ erfüllt. Das dritte Seil übt daher $5\,\mathrm N$ nach links aus.

Alle Kräfte wirken entlang der horizontalen Führung, also hat keine von ihnen eine Vertikalkomponente und die Gleichung $R_y=0$ ist bereits erfüllt.
:::

:::osservazione{titolo="Bei ausgeglichenen Kräften sind verschiedene konstante Geschwindigkeiten möglich"}
Ein Wagen befindet sich auf einer horizontalen Führung ohne **Reibung**, d. h. der Kontaktkraft, die den Schieber behindert. Auf dem Wagen wirken eine Kraft von $6\,\mathrm N$ nach rechts und eine Kraft von $6\,\mathrm N$ nach links, also $R_x=6\,\mathrm N-6\,\mathrm N=0$. Vertikal wird das Gewicht durch die Reaktion der Spur ausgeglichen, das heißt, die Kraft, mit der die Spur den Wagen unterstützt. Das Ergebnis ist also Null.

Wenn der Wagen in Ruhe beginnt, bleibt er in seiner Ausgangsposition. Wenn es stattdessen durch diesen Punkt mit einer Geschwindigkeit von $2\,\mathrm{m/s}$ nach rechts geht, hält es diese Geschwindigkeit so lange, wie das Kräftegleichgewicht gleich bleibt. In den nächsten $3\,\mathrm s$ reist es daher
$$
2\,\mathrm{m/s}\cdot3\,\mathrm s=6\,\mathrm m.
$$
Die Bedingung $\vec R=\vec 0$ stellt fest, dass die Geschwindigkeit beibehalten wird. Um zu schließen, dass der Wagen in Ruhe bleibt, ist es daher auch notwendig zu wissen, dass seine Anfangsgeschwindigkeit Null ist.

::grafico{f="2*x;0" nomi="t (s),x (m)" punti="3,6,pieno,A;3,0,pieno,B" legenda="\text{Wagen in Bewegung};\text{Wagen in Ruhe}" xmin=0 xmax=4 ymin=-1 ymax=9 titolo="Bei gleicher Kräftebilanz hängt die Steigung von der Anfangsgeschwindigkeit ab."}
:::

## Kräfte einzeichnen und projizieren

:::osservazione{#componenti titolo="Jeweils einen Körper betrachten"}
Das **Freikörperdiagramm** ist die Zeichnung eines einzelnen Körpers, isoliert von den anderen, mit einem Pfeil für jede äußere Kraft, die darauf wirkt. Für einen Haken, der an einem Seil hängt, gibt es zwei Pfeile. Das erste ist das **Gewicht**, das heißt die Kraft, mit der die Erde den Haken anzieht, senkrecht und nach unten. Die zweite ist die **Anspannung**, d.h. die Kraft, mit der das Tautseil den Haken zieht. Die Kraft, die der Haken auf das Seil ausübt, wirkt auf das Seil, so dass es zum Diagramm des Seils gehört.

Wenn die Achsen ausgewählt sind, wird jede Kraft aufgelöst, d.h. die beiden Komponenten werden berechnet. Die Komponente entlang einer Achse wird auch **Projektion** genannt und ist positiv, wenn sie im positiven Richtungssinn der Achse zeigt. Der Ausdruck $\vec R=(6;8)\,\mathrm N$ bedeutet $R_x=6\,\mathrm N$ und $R_y=8\,\mathrm N$.

Die Kraft, die eine Gruppe von Kräften ausgleicht, wird **Balancekraft** genannt und ist das Gegenteil von ihrem Ergebnis, d.h. sie hat die gleichen Komponenten mit dem veränderten Zeichen. Für $\vec R=(6;8)\,\mathrm N$ beträgt die Ausgleichskraft $\vec F=(-6;-8)\,\mathrm N$. Die beiden Komponenten sind die Beine eines rechts-Winkel Dreiecks und der Pfeil der Kraft ist die Hypotenuse. Durch den Pythagoreen Satz ist die Größe
$$
F=\sqrt{6^2+8^2}\,\mathrm N=\sqrt{36+64}\,\mathrm N=\sqrt{100}\,\mathrm N=10\,\mathrm N.
$$
Das Ergebnis wird überprüft, indem beide Komponenten in die Summe ersetzt werden, die $6\,\mathrm N-6\,\mathrm N=0$ entlang $x$ und $8\,\mathrm N-8\,\mathrm N=0$ entlang $y$ ergibt.
:::

::grafico{assi=0 uguale=1 vettori="0,0,6,0,6 N;0,0,0,8,8 N;0,0,-6,-8" punti="0,0,pieno,O" etichette="-2.1,-5,F" xmin=-8 xmax=8 ymin=-10 ymax=10 titolo="Ausgleichskraft F am Ring O. Die Komponenten des schrägen Pfeils sind den vorgegebenen Kräften entgegengerichtet"}

:::esempio{titolo="Ein Zugstab mit vorgegebener Richtung"}
Die Kräfte, die bereits auf einen Ring wirken, haben $\vec R=(16;-18)\,\mathrm N$, was $16\,\mathrm N$ nach rechts und $18\,\mathrm N$ nach unten bedeutet. Es wird ein Seil nach links und nach oben, das steigt nach oben $3$ Einheiten $4$ Horizontalverstellungseinheit.

Ein Seilzug, der um $4$ in der Horizontalen und $3$ Salz vorrückt, ist $\sqrt{4^2+3^2}=\sqrt{25}=5$, für das Theorem von Pythagora lang. Die Spannung $T$ ist entlang des Seils gerichtet, so dass seine Komponenten bis $T$ wie die Seiten $4$ und $3$ sind auf die Länge $5$. Die Größen der Komponenten sind $\dfrac45 T$ horizontal und $\dfrac35 T$ vertikal.

Die horizontale Balance, mit rechts positiv, ist
$$
16\,\mathrm N-\frac45T=0
\quad\Longrightarrow\quad
T=16\,\mathrm N\cdot\frac54=20\,\mathrm N.
$$
Der Pfeil $\Longrightarrow$ wird daher "daher" gelesen. Bei dieser Spannung ist das vertikale Bauteil des Seils $\dfrac35\cdot20\,\mathrm N=12\,\mathrm N$ nach oben, während das Gleichgewicht $18\,\mathrm N$ nach oben erfordert. Das Defizit ist $18\,\mathrm N-12\,\mathrm N=6\,\mathrm N$. Es wird ein **Trainer** hinzugefügt, das heißt ein zweites Seil, das mit einer senkrechten und $6\,\mathrm N$ nach oben gerichteten Zugkraft arbeitet. Die Summe aller Kräfte ist
$$
\left(16-16;\,-18+12+6\right)\,\mathrm N=(0;0)\,\mathrm N,
$$
so ist der Ring im Gleichgewicht.

In der Zeichnung sind die Kräfte **Spitze an Anfangspunkt** aneinandergesetzt. Jeder Pfeil beginnt an der Spitze des vorherigen. Die Resultierende ist null, wenn die Pfeile einen geschlossenen Streckenzug bilden. Vom Ursprung aus zeichnen wir die vorgegebene Resultierende. Die schräge Seilkraft $T$ mit den Komponenten $(-16;12)\,\mathrm N$ führt zurück zur vertikalen Achse auf die Höhe $-6\,\mathrm N$. Der vertikale Zugstab $T_v$ schließt den Streckenzug im Ursprung. Entfernt man diesen Zugstab, bleibt eine Lücke von $6\,\mathrm N$ und die Resultierende zeigt nach unten.

::grafico{uguale=1 nomi="Fₓ (N),Fᵧ (N)" vettori="0,0,16,-18,R;16,-18,0,-6,T;0,-6,0,0,Tᵥ" punti="16,-18,pieno;0,-6,pieno" xmin=-6 xmax=20 ymin=-21 ymax=7 titolo="Zum Schließen des Kräftepolygons fehlt die senkrechte Strecke von 6 N."}
:::

## Senkrechte Seile

::::teorema{#corde titolo="Eine Last verteilen"}
Eine **ideale Schnur** ist eine Schnur von vernachlässigbarer Masse, die sich nicht dehnt. Wenn er straff ist, zieht er den Körper, an den er gebunden ist, entlang seiner eigenen Richtung, zum Punkt der Aussetzung. Die Stärke dieser Kraft ist die Spannung $T$.

Wird ein Körpergewicht $P$ in Ruhe durch eine einzelne vertikale Schnur gestützt, so beträgt die Spannung $T=P$. Mit zwei senkrechten Kordeln, die es von oben stützen, $T_1+T_2=P$, wo $T_1$ und $T_2$ die Spannungen der beiden Korden sind.

Wenn das Problem die Masse $m$ in Kilogramm ($\mathrm{kg}$) ergibt, wird das Gewicht mit $P=mg$ berechnet. Die Zahl $g$ ist das Gewicht eines Kilogramms und wird in Newton pro Kilogramm ($\mathrm{N/kg}$) gemessen. Auf der Erde sind es etwa $9{,}8\,\mathrm{N/kg}$, auf $10\,\mathrm{N/kg}$ gerundet in vielen Übungen. Mit diesem Wert wiegt ein Körper von $9\,\mathrm{kg}$ Masse $9\,\mathrm{kg}\cdot10\,\mathrm{N/kg}=90\,\mathrm N$.

:::dimostrazione
Oben wird als positiv betrachtet. Die Spannungen haben dann Komponenten $+T_1$ und $+T_2$ und das Gewicht hat Komponente $-P$. Der Gleichgewichtszustand $R_y=0$ wird $T_1+T_2-P=0$, also $T_1+T_2=P$. Bei einer einzigen Schnur ist die gleiche Gleichung $T-P=0$, also $T=P$.
:::
::::

:::esempio{titolo="Von der Summe zur einzelnen Seilkraft"}
Zwei vertikale Schnüre tragen einen Ring mit einem Gewicht von $84\,\mathrm N$. Die Spannung in der ersten Schnur ist $30\,\mathrm N$ gemessen. Das Verhältnis $T_1+T_2=P$ gibt die zweite:
$$
T_2=P-T_1=84\,\mathrm N-30\,\mathrm N=54\,\mathrm N.
$$
Wenn nur das Gewicht bekannt wäre, hätte die Beziehung mehrere Paar Lösungen, wie $40\,\mathrm N$ und $44\,\mathrm N$. Der Wert von $\dfrac{84}{2}\,\mathrm N=42\,\mathrm N$ für jede Schnur wird durch die Annahme, dass die beiden Seilspannungen gleich sind, erreicht.
:::

:::esempio{titolo="Zulässige Last unter zwei Randbedingungen"}
Ein Punkt des Gewichts $90\,\mathrm N$ wird durch zwei vertikale Zugstangen gestützt. Die erste hält einer Spannung von höchstens $35\,\mathrm N$ und die zweite $60\,\mathrm N$ stand. Die beiden Seilspannungen addieren sich zu dem Gewicht, also $T_1+T_2=90\,\mathrm N$ und $T_2=90\,\mathrm N-T_1$.

Das zweite Seil trägt höchstens $60\,\mathrm N$, so dass das erste mindestens $90\,\mathrm N-60\,\mathrm N=30\,\mathrm N$ trägt. Die erste trägt höchstens $35\,\mathrm N$, die zweite mindestens $90\,\mathrm N-35\,\mathrm N=55\,\mathrm N$. Das Symbol $\leq$ wird "weniger als oder gleich" gelesen. Die beiden Seilspannungen erfüllen

$$
30\,\mathrm N\leq T_1\leq35\,\mathrm N,\qquad
55\,\mathrm N\leq T_2=90\,\mathrm N-T_1\leq60\,\mathrm N.
$$

Diese Intervalle enthalten die zulässigen Lastverteilungen, d. h. die innerhalb beider Grenzen. Eine davon wird gewählt, wenn die Einstellung der Seile es erlaubt. Das Paar $T_1=32\,\mathrm N$ und $T_2=58\,\mathrm N$ addiert sich zu $90\,\mathrm N$ und liegt innerhalb beider Grenzen. Ein gleicher Anteil würde $45\,\mathrm N$ zu jedem Seil geben und würde die Grenze des ersten Seils von $35\,\mathrm N$ überschreiten.

::grafico{f="90-x" nomi="T₁ (N),T₂ (N)" punti="30,60,pieno,A;35,55,pieno,B" segmenti="27,60,30,60;35,52,35,55" xmin=27 xmax=39 ymin=50 ymax=64 titolo="Das Gleichgewicht bestimmt die Gerade. Die Belastungsgrenzen der Zugglieder beschränken die Auswahl auf die Strecke von A bis B."}
:::

## Federn im Gleichgewicht

:::teorema{#molla titolo="Für die Last erforderliche Verformung"}
Eine Feder ohne Last hat eine eigene Länge, genannt **Naturlänge**. Die **Ausdehnung** $x$ ist der Unterschied zwischen der Länge der gespannten Feder und der natürlichen Länge. Eine längliche Feder zieht den Körper mit einer Kraft, die als **elastische Kraft** oder als Rückrufkraft bezeichnet wird, an. Im **linearen elastischen Bereich**, d.h. solange die Kraft direkt proportional zur Verlängerung ist (wenn sich die Verlängerung verdoppelt, verdoppelt sich auch die Kraft), ist die Größe der Federkraft $kx$. Die Zahl $k$ ist die **Federkonstante**, auch Steifigkeit genannt. Es wird in Newton pro Meter gemessen ($\mathrm{N/m}$) und gibt die Anzahl der Newtons an, die benötigt werden, um die Feder um einen Meter zu dehnen.

Ein Körper mit einem Gewicht von $P$ hängt an einer vertikalen Feder ist in der Stille, dh fest, wenn die elastische Kraft nach oben das Gewicht nach unten balanciert. Mit $x\ge0$ (das Symbol $\ge$ wird "größer oder gleich" gelesen) ergibt sich
$$
kx=P
\quad\Longrightarrow\quad
x=\frac Pk.
$$
Das Verhältnis $\dfrac{P}{k}$ ist eine Länge, da Newtons durch Newtons pro Meter geteilt werden und Meter bleiben.

Mit $P=16\,\mathrm N$ und $k=200\,\mathrm{N/m}$ bekommt man
$$
x=\frac{16\,\mathrm N}{200\,\mathrm{N/m}}=0{,}08\,\mathrm m=8\,\mathrm{cm}.
$$
Wurde bei dieser Feder die Verhältnismäßigkeit mit den Messungen nur bis zu $0{,}06\,\mathrm m$, d. h. bis zu einer Kraft von $200\,\mathrm{N/m}\cdot0{,}06\,\mathrm m=12\,\mathrm N$, überprüft, so ist das Ergebnis von $8\,\mathrm{cm}$ außerhalb des geprüften Bereichs. Um die tatsächliche Verformung zu kennen, braucht man eine Beschreibung der Feder über dieser Grenze hinaus.

Die gleiche Balance gilt horizontal, wenn die Federkraft die anderen Kräfte entlang der Federachse ausbalanciert. Es hält auch für eine komprimierte Feder, das heißt, eine verkürzte relativ zu seiner natürlichen Länge. In diesem Fall $x$ ist die Verkürzung und die Feder drückt. Zwei vertikale Federn nebeneinander, mit der gleichen natürlichen Länge, die Unterstützung des gleichen Körpers haben die gleiche Verlängerung $x$, und ihre Kräfte hinzufügen. Konstanten $100\,\mathrm{N/m}$ und $300\,\mathrm{N/m}$ und einem Gewicht von $24\,\mathrm N$ es gilt $(100+300)\,\mathrm{N/m}\cdot x=24\,\mathrm N$, also $x=0{,}06\,\mathrm m$.
:::

::grafico{f="16" linee="0,0 6,12" segmenti="6,12,8,16" nomi="x (cm),F (N)" punti="6,12,pieno,B;8,16,vuoto,A" xmin=0 xmax=10 ymin=0 ymax=23 titolo="B begrenzt den überprüften Abschnitt. Die gestrichelte Verlängerung trifft die Last von 16 N bei 8 cm in A."}

:::esempio{titolo="Gleichgewicht einer Feder mit Anschlag"}
Eine vertikale Feder von Steifigkeit $k=250\,\mathrm{N/m}$ stützt ein Gewicht, das um einen Abstand von $x$ ab der natürlichen Länge der Feder fällt. Unter dem Gewicht befindet sich eine Abschaltung, d. h. eine horizontale starre Ebene, die den Abstieg in der Entfernung $x_s=0{,}04\,\mathrm m=4\,\mathrm{cm}$ verhindert. Der Stop drückt nur das Gewicht nach oben. Dieser Druck ist eine **Normalkraft**, d.h. eine Kontaktkraft senkrecht zur Stützfläche. Seine Größe ist $N$ in Kursivschrift geschrieben, während die aufrechte $\mathrm N$ ist das Symbol des Newton.

Ohne den Stop wäre ein Gewicht von $18\,\mathrm N$ im Gleichgewicht mit
$$
x=\frac{18}{250}\,\mathrm m=0{,}072\,\mathrm m=7{,}2\,\mathrm{cm},
$$
die jenseits der Position des Stops liegt. Das Gewicht wird also bei $x_s$ ruhen. In dieser Position übt die Feder $kx_s=250\,\mathrm{N/m}\cdot0{,}04\,\mathrm m=10\,\mathrm N$ nach oben. Die vertikale Balance $10\,\mathrm N+N-18\,\mathrm N=0$ ergibt $N=8\,\mathrm N$.

Kontakt beginnt, wenn das Gewicht $P=kx_s=10\,\mathrm N$ ist. Die beiden Fälle sind wie folgt.

- Bei einem Gewicht kleiner als $10\,\mathrm N$ bleibt der Körper über dem Stop, also $x=\dfrac Pk$ und $N=0$.
- Bei einem Gewicht größer als $10\,\mathrm N$ bleibt die Position bei $x_s$ und die Feder übt immer $10\,\mathrm N$ aus. Nur die Reaktion des Stops nimmt zu, und es ist $N=P-10\,\mathrm N$.

Die Gleichgewichtsgleichung ändert sich, wenn sich das aktive **Belastungsmuster** ändert, das heißt, das Objekt, das die Bewegung des Körpers begrenzt (hier der Stop). Wenn das Gewicht in Berührung ist und seine Masse langsam reduziert wird, kehrt die Reaktion bei $P=10\,\mathrm N$ auf Null zurück. Unterhalb dieser Schwelle hebt das Gewicht den Stop ab.

::grafico{linee="0,0 10,4 24,4" nomi="P (N),x (cm)" punti="10,4,pieno,C;18,4,pieno" xmin=0 xmax=24 ymin=0 ymax=6 titolo="Im Punkt C ist die Normalkraft noch null. Jenseits von C wächst sie, während die Dehnung bei 4 cm bleibt."}
:::

## Schiefe Ebenen

::::teorema{#piano titolo="Achsen parallel und senkrecht zur Ebene"}
Eine **inclined plane** ist eine flache Abschrägung, wie eine Rampe. Die Rampe ist von der Seite gesehen ein rechtwinkliges Dreieck mit der Höhe $h$, der horizontalen Basis $b$ und der abfallenden Seite $\ell$ (der Buchstabe l), das ist die Hypotenuse. Der Winkel zwischen der Ebene und der Horizontalen wird mit dem griechischen Buchstaben $\alpha$ (alpha) mit $0\leq\alpha<90^\circ$ geschrieben.

In einem rechtwinkligen Dreieck ist das **Sinus** eines akuten Winkels, geschrieben $\sin\alpha$, das Verhältnis der Seite gegenüber dem Winkel zur Hypotenuse. Der **Kosinus**, geschrieben $\cos\alpha$, ist das Verhältnis der Seite neben dem Winkel zur Hypotenuse. Im Rampendreieck ist die gegenüberliegende Seite $\alpha$ die Höhe und die angrenzende Seite die Basis, so
$$
\sin\alpha=\frac{h}{\ell},\qquad\cos\alpha=\frac{b}{\ell}.
$$
Für eine Rampe mit $h=3\,\mathrm m$, $b=4\,\mathrm m$ und $\ell=5\,\mathrm m$, $\sin\alpha=\dfrac35$ und $\cos\alpha=\dfrac45$. Für einen Winkel von $30^\circ$, $\sin30^\circ=\dfrac12$. Für einen Winkel von $45^\circ$ sind die beiden Beine gleich, so dass Sinus und Kosinus gleich sind.

Auf einer schiefen Ebene wird eine Achse parallel zur Ebene und eine senkrecht zur Ebene gewählt. Das Gewicht $P$, das senkrecht ist, wird entlang dieser beiden Achsen aufgelöst. Die parallel zur Ebene liegende Komponente wird $P_\parallel$ geschrieben, zeigt die Ebene an und hat den Betrag $P_\parallel=P\sin\alpha$. Die senkrechte Komponente wird $P_\perp$ geschrieben, zeigt in die Ebene und hat den Betrag $P_\perp=P\cos\alpha$.

:::dimostrazione
Die Vertikale wird durch Drehen der Horizontalen durch einen rechten Winkel erreicht. Die Richtung senkrecht zur Ebene wird durch Drehen der Rampe durch einen rechten Winkel, im gleichen Sinne erreicht. Zwei Geraden, die durch denselben Winkel gedreht werden, bilden den gleichen Winkel miteinander wie zuvor. Die Rampe und die Horizontale bilden den Winkel $\alpha$, so dass die senkrechte zur Ebene und die Vertikale auch den Winkel $\alpha$ bilden. Das Gewicht ist vertikal, so dass der Winkel zwischen dem Gewicht und der Richtung in die Ebene $\alpha$ ist.

Die beiden Komponenten und das Gewicht bilden ein rechtwinkliges Dreieck, in dem das Gewicht $P$ die Hypotenuse ist. Die Seite neben $\alpha$ ist $P_\perp$, also $\cos\alpha=\dfrac{P_\perp}{P}$ und $P_\perp=P\cos\alpha$. Die Seite gegenüber $\alpha$ ist $P_\parallel$, also $\sin\alpha=\dfrac{P_\parallel}{P}$ und $P_\parallel=P\sin\alpha$.
:::
::::

:::esempio{titolo="Normalkraft und Seil auf einer glatten Rampe"}
Eine **glatt** Rampe, d. h. ohne Reibung, hat $(h,b,\ell)=(3,4,5)\,\mathrm m$ und hält einen Körper mit einem Gewicht von $P=60\,\mathrm N$. Die Bestandteile des Gewichts sind
$$
P_\parallel=60\,\mathrm N\cdot\frac35=36\,\mathrm N,\qquad
P_\perp=60\,\mathrm N\cdot\frac45=48\,\mathrm N.
$$
Ein Seil parallel zur Rampe hält den Körper fest. Entlang der parallelen Achse nur die Spannung, die Rampe, und $P_\parallel$, die Rampe, handeln, so $T=36\,\mathrm N$. Entlang der senkrechten Achse nur die Normalkraft, die aus der Ebene zeigt, und $P_\perp$ Akt, so $N=48\,\mathrm N$. Mit der Auflösung erscheint jede der beiden unbekannten Kräfte nur in einer Gleichung.
:::

::grafico{assi=0 uguale=1 poligoni="0,0 4,0 4,3" riferimento="2,1.5,36.87,1.5,x,y" vettori="2,1.5,2,-0.5,P" etichette="2.3,-0.3,4 m;4.4,1.5,3 m" xmin=-1 xmax=5.8 ymin=-1 ymax=4.4 titolo="Mit der Rampe gedrehte Achsen. Die schräge Seite ist 5 m lang und der Pfeil der Gewichtskraft bleibt senkrecht"}

:::esempio{titolo="Eine horizontale Druckkraft auf einer glatten Rampe"}
Eine glatte Rampe hat Höhe $3\,\mathrm m$, Basis $4\,\mathrm m$ und geneigte Seite $5\,\mathrm m$. Ein Block mit einem Gewicht von $50\,\mathrm N$ wird mit einer horizontalen Kraft von $20\,\mathrm N$, die auf die obere Seite der Rampe gerichtet ist, gedrückt. Ein Seil parallel zur Rampe hält es in einem Gleichgewicht.

Die Druckkraft ist horizontal und die Steigung bildet den Winkel $\alpha$ mit der Horizontalen, so dass der Winkel zwischen dem Schub und der Steigung $\alpha$ ist. Die Komponenten des Pushs sind
$$
20\,\mathrm N\cdot\frac45=16\,\mathrm N\ \text{bergauf},\qquad
20\,\mathrm N\cdot\frac35=12\,\mathrm N\ \text{zur Ebene hin}.
$$
Die Bestandteile des Gewichts sind
$$
50\,\mathrm N\cdot\frac35=30\,\mathrm N\ \text{bergab},\qquad
50\,\mathrm N\cdot\frac45=40\,\mathrm N\ \text{zur Ebene hin}.
$$
Entlang der Steigung, mit bergauf positiv, ist das Gleichgewicht $T+16\,\mathrm N-30\,\mathrm N=0$, so dass das Seil übt $T=(30-16)\,\mathrm N=14\,\mathrm N$. Entlang der senkrechten Achse, mit dem positiven Sinn, der aus der Steigung zeigt, ist das Gleichgewicht $N-40\,\mathrm N-12\,\mathrm N=0$, also die Normalkraft $N=(40+12)\,\mathrm N=52\,\mathrm N$.

Bei parallelen und senkrecht zur Steigung verlaufenden Achsen erscheint die horizontale Kraft daher in beiden Gleichungen.
:::

## Reibung und mögliche Ruhelagen

:::teorema{#attrito-equilibrio titolo="Zuerst die erforderliche Kraft, dann der Grenzwert"}
Die **Haftreibung** ist die Kraft parallel zur Kontaktfläche, mit der eine raue Oberfläche einen Körper festhält. Seine Größe hat einen maximalen Wert, der das Produkt $\mu_s N$ ist. $N$ ist hier die Größe der Normalkraft und $\mu_s$ (der griechische Buchstabe mu, mit dem $s$ der statischen) ist der **Haftreibungskoeffizient**, eine Zahl ohne Einheiten, die von den beiden Oberflächen abhängt. Mit $\mu_s=0{,}4$ und $N=40\,\mathrm N$ Das Maximum ist $0{,}4\cdot40\,\mathrm N=16\,\mathrm N$.

Für einen Körper, der als Ruhe angenommen wird, wird die erforderliche Reibung mit seiner Richtung zunächst aus den Gleichgewichtsgleichungen gewonnen. Seine Größe, geschrieben $f_{\mathrm{rich}}$ (erforderliche Reibung), wird dann mit $\mu_s N$ verglichen. Ruhe ist zulässig, das heißt, der Körper bleibt wirklich in Ruhe, wenn $f_{\mathrm{rich}}\leq\mu_sN$ und der Körper in Kontakt mit der Oberfläche bleibt. Auf einer Rampe ohne andere Kräfte parallel zur Ebene balanciert die erforderliche Reibung die Abschlagkomponente des Gewichts, so dass sie bergauf wirkt und $P_\parallel$ entspricht.

Zieht ein Seil mit Spannung $T$ bergauf, so ist das Gleichgewicht entlang der Rampe, mit bergauf positiver, $T+f_x-P_\parallel=0$, wobei $f_x$ der Bestandteil der Reibung ist. Das ergibt $f_x=P_\parallel-T$. Das Vorzeichen $f_x$ ändert sich, sobald $T$ $P_\parallel$ übersteigt. Mit $P_\parallel=12\,\mathrm N$ und $T=15\,\mathrm N$ ergibt sich
$$
f_x=12\,\mathrm N-15\,\mathrm N=-3\,\mathrm N.
$$
Das negative Vorzeichen bedeutet, dass die erforderliche Reibung bergab wirkt und seine Größe $3\,\mathrm N$ ist. Ist die Grenze $\mu_sN$ $4\,\mathrm N$, so ist Ruhezeit zulässig, weil $3\,\mathrm N\leq4\,\mathrm N$. Bei gleichen Daten ist Ruhe für alle Spannungen zwischen $12\,\mathrm N-4\,\mathrm N=8\,\mathrm N$ und $12\,\mathrm N+4\,\mathrm N=16\,\mathrm N$ zulässig.
:::

:::osservazione{titolo="Maximale Neigung ohne Seil"}
Auf einer Steigung, wo nur Gewicht, Normalkraft und Reibung wirken, ist die erforderliche Reibung $P\sin\alpha$ bergauf. Das Gewicht drückt den Körper auf die Steigung und die Normalkraft ist $N=P\cos\alpha$, so dass die maximale Reibung $\mu_sP\cos\alpha$ ist. Für $0\leq\alpha<90^\circ$ ist die Zahl $P\cos\alpha$ positiv, so dass beide Seiten durch $P\cos\alpha$ geteilt werden, ohne die Richtung der Ungleichung zu ändern. Das Verhältnis $\dfrac{\sin\alpha}{\cos\alpha}$ wird als **Tangent** des Winkels bezeichnet und wird $\tan\alpha$ geschrieben. Das Symbol $\Longleftrightarrow$ bedeutet, dass die beiden Bedingungen gleichwertig sind.

$$
P\sin\alpha\leq\mu_s P\cos\alpha
\quad\Longleftrightarrow\quad
\tan\alpha\leq\mu_s.
$$

Im Hangdreieck ist die Tangente das Verhältnis von Höhe zu Basis, weil $\tan\alpha=\dfrac{h}{\ell}\cdot\dfrac{\ell}{b}=\dfrac hb$. Mit $\mu_s=0{,}5$ und Basis $4\,\mathrm m$ ist der Zustand $\dfrac{h}{4\,\mathrm m}\leq0{,}5$, also ist die maximale Höhe $0{,}5\cdot4\,\mathrm m=2\,\mathrm m$.

Das Gewicht $P$ erscheint nicht im Endzustand. Zwei Blöcke unterschiedlichen Gewichts, mit dem gleichen Koeffizienten, haben daher die gleiche Begrenzungsneigung, weil das Gewicht sowohl die erforderliche Reibung als auch die maximale Reibung vermehrt. Mit einem zusätzlichen Zug oder schieben die beiden Größen ändern sich anders und die volle Balance wird anstelle von $\tan\alpha\leq\mu_s$ verwendet.

Die gleiche Relation wird für die Messung $\mu_s$ verwendet. Ein Ende der Steigung wird langsam angehoben, bis der Block beginnt zu rutschen. Wenn dies bei $h=1{,}8\,\mathrm m$ geschieht, mit einer horizontalen Basis von $4\,\mathrm m$ in diesem Moment gemessen, ist die Schätzung
$$
\mu_s=\frac{1{,}8\,\mathrm m}{4\,\mathrm m}=0{,}45,
$$
denn beim Moment-Schiebebeginn ist die erforderliche Reibung das Maximum. Ein isolierter Test, bei dem der Block still steht, z. B. bei $h=1{,}6\,\mathrm m$ mit derselben Basis, gibt nur $\mu_s\geq\dfrac{1{,}6}{4}=0{,}40$.

Im Graphen ist die Abschrägung das Verhältnis $\dfrac fN=\dfrac{h}{4\,\mathrm m}$ der erforderlichen Reibung zur Normalkraft.

::grafico{f="x/4;0.5" nomi="h (m),f/N" punti="2,0.5,pieno,C" legenda="\text{gesuchtes Verhältnis};\mu_s" xmin=0 xmax=3 ymin=0 ymax=1 titolo="Bei einer festen Grundseite von 4 m und einem Koeffizienten von 0,5 schneiden sich die Kurven auf 2 m Höhe."}
:::

## Symmetrisch geneigte Seile

::::teorema{#corde-inclinate titolo="Summe der vertikalen Komponenten"}
Ein Ring mit einem Gewicht von $P$ wird an zwei Seilen gehängt, einer nach links und einer nach rechts. Die beiden Schnüre befinden sich im gleichen Winkel $\alpha$ über der Horizontalen, mit $0<\alpha\leq90^\circ$ und ziehen den Ring in gegenüberliegenden horizontalen Sinnen. Wenn die beiden Seilspannungen die gleiche Stärke $T$ haben, ist die vertikale Gleichgewichtsbedingung
$$
2T\sin\alpha=P.
$$
:::dimostrazione
Jede Spannung ist die Hypotenuse eines rechts-gewinkelten Dreiecks, dessen Beine die horizontale und die Vertikalkomponente sind. Die Seite gegenüber dem Winkel $\alpha$ ist die Vertikalkomponente, die also die Stärke $T\sin\alpha$ hat und nach oben zeigt.

Die horizontalen Komponenten der beiden Spannungen sind gleich groß und im Sinne entgegengesetzt, so dass ihre Summe Null ist. Vertikal, mit nach oben positiven, geben die beiden Seilspannungen $T\sin\alpha+T\sin\alpha$ und das Gewicht gibt $-P$. Die Bedingung $R_y=0$ ist $2T\sin\alpha-P=0$.
:::
::::

:::esempio{titolo="Abstützung durch schwach geneigte Seile"}
Für $P=48\,\mathrm N$ und $\sin\alpha=\dfrac{3}{5}$ wird der Zustand $2T\sin\alpha=P$
$$
2T\cdot\frac35=48\,\mathrm N
\quad\Longrightarrow\quad
T=48\,\mathrm N\cdot\frac56=40\,\mathrm N.
$$
Die Vertikalkomponente jeder Schnur ist $40\,\mathrm N\cdot\dfrac35=24\,\mathrm N$.

Wenn der Winkel bei gleichem Gewicht reduziert wird, sinkt $\sin\alpha$, das heißt, der Anteil der vertikal wirkenden Spannung nimmt ab. Die Spannung wächst dann, um die gleiche Vertikalkomponente von $24\,\mathrm N$ zu liefern. Bei den perfekt waagerechten Kabeln $\sin\alpha=0$ ist die Vertikalkomponente für jede Spannung gleich Null und die Gewichte zu tragen ist allein mit dieser Anordnung unmöglich.
:::

::grafico{assi=0 uguale=1 vettori="0,0,-4,3,T;0,0,4,3;0,0,0,-6,P" etichette="2.4,1.25,T" punti="0,0,pieno,O" xmin=-5 xmax=5 ymin=-7 ymax=4 titolo="Die waagerechten Seiten sind entgegengesetzt, die senkrechten gleich gerichtet. Eine Zeichnungseinheit entspricht 8 N"}

:::esempio{titolo="Seile mit verschiedenen Neigungswinkeln"}
Ein Ring mit einem Gewicht von $50\,\mathrm N$ wird von zwei Seilen mit unterschiedlichen Neigungen gestützt. Die Spannungen sind $T_\mathrm s$ für das linke Seil und $T_\mathrm d$ für das rechte. Das linke Seil hat Horizontalkomponente $\dfrac45T_\mathrm s$ und Vertikalkomponente $\dfrac35T_\mathrm s$. Das rechte Seil hat Horizontalkomponente $\dfrac35T_\mathrm d$ und Vertikalkomponente $\dfrac45T_\mathrm d$.

Die beiden Komponenten sind horizontal gegenüberliegend, also gleich groß und $\dfrac45T_\mathrm s=\dfrac35T_\mathrm d$, d.h. $4T_\mathrm s=3T_\mathrm d$ nach der Multiplikation mit $5$. Vertikal zeigen die beiden Komponenten nach oben und ihre Summe ist das Gewicht. Die beiden Gleichungen halten zusammen:

$$
\begin{cases}
4T_\mathrm s=3T_\mathrm d,\\[2pt]
\dfrac35T_\mathrm s+\dfrac45T_\mathrm d=50\,\mathrm N.
\end{cases}
$$

Die erste Gleichung ergibt $T_\mathrm d=\dfrac43 T_\mathrm s$, also ist die rechte Spannung größer als die linke. Ersatz in der zweiten:
$$
\begin{aligned}
\frac35T_\mathrm s+\frac45\cdot\frac43T_\mathrm s&=50\,\mathrm N\\[6pt]
\frac{9}{15}T_\mathrm s+\frac{16}{15}T_\mathrm s&=50\,\mathrm N\\[6pt]
\frac53T_\mathrm s&=50\,\mathrm N\\[6pt]
T_\mathrm s&=50\,\mathrm N\cdot\frac35=30\,\mathrm N.
\end{aligned}
$$
Also gilt $T_\mathrm d=\dfrac43\cdot30\,\mathrm N=40\,\mathrm N$. Die horizontalen Komponenten sind $\dfrac45\cdot30\,\mathrm N=24\,\mathrm N$ und $\dfrac35\cdot40\,\mathrm N=24\,\mathrm N$ gleich groß. Die vertikalen Komponenten sind $\dfrac35\cdot30\,\mathrm N=18\,\mathrm N$ und $\dfrac45\cdot40\,\mathrm N=32\,\mathrm N$ und ihre Summe ist $50\,\mathrm N$, das heißt, das gesamte Gewicht.

::grafico{assi=0 uguale=1 vettori="0,0,-24,18,Tₛ;0,0,24,32;0,0,0,-50,P" etichette="14.5,15.5,Tᵈ" punti="0,0,pieno,O" xmin=-28 xmax=28 ymin=-55 ymax=36 titolo="Die Seilkräfte sind verschieden. Ihre waagerechten Komponenten gleichen sich aus, die senkrechten tragen 50 N."}
:::

## Kontakt mit einer Ebene

:::osservazione{#contatto titolo="Normalkraft und vertikale Kräfte"}
Eine Stütze **ohne Haftung** ist eine Fläche, an der der Körper weder befestigt noch befestigt ist. Eine solche Oberfläche schiebt den Körper und hält ihn nicht zurück. Für eine horizontale, nicht klebende Stütze, wie z.B. eine Tabelle, zeigt die Normalkraft daher nach oben und ihre Größe ist $N\geq0$.

Ein Körper mit einem Gewicht von $P$ wird auf einen Tisch gelegt und ein vertikales Seil an der Decke zieht ihn mit Spannung $T$ nach oben. Bei Aufwärtspositiven ist die Waage $N+T-P=0$, also $N=P-T$. Bei $P=60\,\mathrm N$ und $T=25\,\mathrm N$ beträgt die Normalkraft $35\,\mathrm N$. Die Formel gibt $N\geq0$ nur für $0\leq T\leq P$. Bei $T=P$ wird der Grenzfall $N=0$ gefunden. Für $T>P$ würde die Formel eine negative Normalkraft, das heißt eine Abwärtskraft aus der Tabelle ergeben. Einfache Berührung übt keine solche Kraft aus, so dass der Körper für $T>P$ nicht auf dem Tisch ruht.

Die Normalkraft ist senkrecht zur Oberfläche am Berührungspunkt. Wenn die Oberfläche geneigt ist, wird die Normalkraft von der Vertikalen geneigt. Die Normalkraft hat keine Komponente entlang einer Achse parallel zur Ebene, so dass sie nicht in der Gleichgewichtsgleichung entlang dieser Achse geschrieben erscheint.
:::

:::esempio{titolo="Eine nach unten gerichtete Normalkraft"}
Ein Körper mit einem Gewicht von $P=26\,\mathrm N$ wird gegen eine horizontale Decke mit einem Schub nach oben Betrag $S$ gedrückt. Die Decke ist über dem Körper und schiebt sie von sich weg, so dass die Normalkraft von der Decke nach unten zeigt. Die Bilanz ist $S-P-N=0$, also $N=S-P$. Für $S=40\,\mathrm N$ wird
$$
N=40\,\mathrm N-26\,\mathrm N=14\,\mathrm N,
$$
so übt die Decke $14\,\mathrm N$ nach unten aus. Eine Unterseite unter dem Körper würde normales in die entgegengesetzte Richtung, nach oben ausüben.

Wenn der Druck auf $20\,\mathrm N$ fällt, ergibt die Formel $N=20\,\mathrm N-26\,\mathrm N=-6\,\mathrm N$. Um den Körper in Ruhe zu halten, müsste die Decke mit $6\,\mathrm N$ nach oben ziehen. Ein Kontakt ohne Haftung gibt diese Kraft nicht, so dass der Körper von der Decke abbricht. Für $S=26\,\mathrm N$ liegt der Kontakt an seiner Schwelle und die Reaktion ist Null.

::grafico{f="x-26" nomi="S (N),N (N)" punti="26,0,pieno,C;40,14,pieno,A" xmin=26 xmax=44 ymin=0 ymax=20 titolo="Beim Drücken gegen die Decke beginnt der Gleichgewichtsast mit nichtnegativer Normalkraft in C."}
:::

## Gegen eine Wand gedrückte Körper

:::teorema{#parete titolo="Horizontale Normalkraft und vertikale Reibungskraft"}
Ein Körper des Gewichts $P$ wird gegen eine vertikale Wand durch eine horizontale Kraft des Betrags $S$ wie ein Buch gehalten, das mit der Hand gegen die Wand gedrückt wird. Die Wand ist vertikal, so dass ihre Normalkraft horizontal ist. Wenn keine anderen horizontalen Kräfte wirken, ergibt das horizontale Gleichgewicht $N=S$. Reibung ist parallel zur Wand, so dass es vertikal ist. Ist das Gewicht die einzige andere vertikale Kraft, so sind die erforderlichen Reibungskräfte nach oben und entsprechen $P$. Die maximale Haftreibung beträgt $\mu_sN=\mu_sS$, so dass die Wand den Körper unterstützt
$$
P\leq\mu_s S.
$$
Für $P=15\,\mathrm N$ und $\mu_s=0{,}25$ Die Bedingung ist: $15\,\mathrm N\leq0{,}25\cdot S$, so dass die minimale Schub ist
$$
S=\frac{15\,\mathrm N}{0{,}25}=60\,\mathrm N.
$$
Wenn die Druckkraft auf $72\,\mathrm N$ steigt, steigt der maximale Reibungsgrad auf $0{,}25\cdot72\,\mathrm N=18\,\mathrm N$, während die tatsächliche Reibung $15\,\mathrm N$ bleibt, weil sie durch das Gewicht festgelegt wird. Der horizontale Druck erhöht die Normalkraft, und mit der Normalkraft steigt die maximale vertikale Reibung.
:::

:::esempio{titolo="Nach unten gerichtete Reibungskraft an der Wand"}
Ein Körper wiegt $18\,\mathrm N$ und erhält einen schrägen Schub, mit $S_x=32\,\mathrm N$-Komponente zur Wand und $S_y=24\,\mathrm N$-Komponente nach oben. Horizontal reagiert die Wand mit einer normalen Kraft von $32\,\mathrm N$. Vertikal, ohne Reibung, ist die Summe $24\,\mathrm N-18\,\mathrm N=6\,\mathrm N$ nach oben. Das Halten des Körpers in Ruhe erfordert daher eine Haftreibungskraft von Magnitude $6\,\mathrm N$ nach unten. Mit $\mu_s=0{,}25$ ist der Maximum $0{,}25\cdot32\,\mathrm N=8\,\mathrm N$. Da $6\,\mathrm N\leq8\,\mathrm N$ ist das Setup möglich.

Die Reibungsrichtung wird durch Hinzufügen aller anderen **tangential** Komponenten, also der parallel zur Kontaktfläche verlaufenden, gefunden. Hier sind sie das Gewicht und $S_y$. Allein mit dem Gewicht würde die Reibung nach oben zeigen. Da $S_y$ das Gewicht übersteigt, ist die Reibung nach unten gerichtet.
:::
