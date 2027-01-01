---
titolo: "Die Grundgesetze der Dynamik"
sommario: "Einen Körper freischneiden, ein Kräftebild zeichnen und die Beschleunigung auf einer Ebene oder in einer Kurve bestimmen."
---

## Kräfte und resultierende Kraft

:::definizione{#risultante titolo="Die Summe der Kräfte"}
Eine **Kraft** ist ein Druck oder Zug, den ein Körper auf einen anderen ausübt. So schiebt eine Hand einen Wagen und die Erde zieht einen Stein an. Jede Kraft entsteht durch eine **Wechselwirkung** zwischen zwei Körpern. Eine Kraft ist ein **Vektor**. Man zeichnet sie als Pfeil mit einem **Betrag** (dem Zahlenwert), einer **Richtung** (der Geraden, auf der er liegt) und einem **Richtungssinn** (angezeigt durch die Spitze). Die Kraft wird in **Newton** mit dem Zeichen $\mathrm N$ gemessen. Das ist die Einheit der Kraft im Internationalen Einheitensystem (SI). Der Buchstabe mit Pfeil, $\vec F$, steht für den Vektor. Der Buchstabe ohne Pfeil, $F$, steht für den Betrag.

Dieses Kapitel untersucht die **Verschiebung** eines Objekts, d.h. Bewegung, in der sich alle seine Teile auf dieselbe Weise bewegen, ohne sich zu drehen. Um es zu studieren, wird das Objekt zuerst ausgewählt. Dann werden nur die Kräfte gezogen, die andere Objekte auf den Auserwählten ausüben. Diese Zeichnung ist das **Freikörper-Diagramm**. Für ein Buch auf einem Tisch enthält es das Gewicht (die Kraft der Erde auf dem Buch) und die Kraft der Tabelle auf dem Buch, während die Kraft des Buches auf dem Tisch gehört zum Diagramm der Tabelle.

Die **resultierende Kraft** $\vec F_R$ (das Subskript $R$ steht für "resultant") ist die Vektorsumme der Pfeile im Diagramm, d.h. die einzelne Kraft, die allen gleich ist. Um dies zu berechnen, werden zwei senkrechte Achsen $x$ und $y$ gewählt, die jeweils einen positiven Sinn haben. Die **Komponente** einer Kraft entlang einer Achse ist ihre Projektion auf die Achse, mit dem Zeichen $+$, wenn die Kraft im positiven Richtungssinn und $-$ im entgegengesetzten Fall zeigt. Komponenten entlang der beiden Achsen können separat hinzugefügt werden.
$$
F_{Rx}=\sum_j F_{jx},\qquad F_{Ry}=\sum_j F_{jy}.
$$
Das Symbol $\sum$ (Kapitalsigma) bezeichnet eine Summe und der Index $j$ nummeriert die Kräfte, also $F_{Rx}=F_{1x}+F_{2x}+\dots$

Das Zeichen jeder Komponente hängt vom für die Achse gewählten Sinn ab. Eine Kraft nach rechts und eine nach links auf der gleichen Linie geben Sie daher die Summe mit entgegengesetzten Zeichen ein. Auf einer horizontalen Tabelle sind das Gewicht und die **Normalkraft**, d. h. die Kraft der Tabelle senkrecht zur Oberfläche, senkrecht und tragen nur entlang der vertikalen Achse bei. Zwei horizontale Schubsen tragen nur entlang der anderen Achse bei. Eine schräge Kraft trägt entlang beider Achsen bei.

Die Stärke der resultierenden Kraft wird mit dem Theorem von Pythagoras gefunden, weil die beiden Komponenten die Beine eines rechten Dreiecks sind, dessen Hypotenuse die resultierende Kraft ist. Mit $F_{Rx}=6\,\mathrm N$ und $F_{Ry}=8\,\mathrm N$ hat man $F_R=\sqrt{6^2+8^2}\,\mathrm N=10\,\mathrm N$.
:::

:::esempio{titolo="Ein von zwei Seiten geschobener Wagen"}
Mit rechts als positiv genommen, sind die Drücke $+9\,\mathrm{N}$ und $-5\,\mathrm{N}$. Die Horizontalkomponente der resultierenden Kraft ist $(9-5)\,\mathrm N=4\,\mathrm{N}$, was positiv ist, so dass sie nach rechts zeigt. Vertikal wirken das Gewicht $P$ und die Normalkraft $N$. Bleibt der Wagen auf der horizontalen Oberfläche und wirkt keine andere vertikale Kraft, so balanciert die Normalkraft das Gewicht. Die Vektorsumme hat daher nur die Horizontalkomponente von $4\,\mathrm{N}$.

::grafico{assi=0 uguale=1 poligoni="-1,-0.5 1,-0.5 1,0.5 -1,0.5" linee="-3,-0.55 3,-0.55" vettori="0,0,2.7,0,F₁;0,0,-1.5,0,F₂;0,0,0,1.2,N;0,0,0,-1.2,P" xmin=-3.2 xmax=3.4 ymin=-1.7 ymax=1.7 titolo="Kräftebild des Wagens. Die beiden Schubkräfte wirken in entgegengesetzte Richtungen, ebenso Gewichtskraft und Normalkraft."}
:::

:::esempio{titolo="Nur eine Komponente ausgleichen"}
Ein horizontaler Eisschlitz empfängt einen Schub von $12\,\mathrm N$ nach Osten. Ein zweites Seil zieht es in eine Richtung zwischen Nord und West, näher an den Norden. In den horizontalen Achsen mit Ost- und Nord-Potential gilt die Schrift $(-3;4)\,\mathrm N$: Die Schrift $(a;b)$ zeigt die Komponente $a$ nach Osten und die Komponente $b$ nach Norden, so dass das Seil $3\,\mathrm N$ nach Westen und $4\,\mathrm N$ nach Norden zieht. Gewicht und Normalgewicht werden auf der vertikalen Achse ausgeglichen. Die Kombination der Komponenten entlang der beiden horizontalen Achsen ergibt

$$
\vec F_R=\bigl(12-3;0+4\bigr)\,\mathrm N=(9;4)\,\mathrm N.
$$

Das Seil reduziert den Ostanteil von $12\,\mathrm N$ auf $9\,\mathrm N$ und führt einen Nordanteil von $4\,\mathrm N$ ein. Für eine resultierende Kraft, die nach Osten zeigt, wird ein $4\,\mathrm N$ Zug nach Süden hinzugefügt, mit Komponenten $(0;-4)\,\mathrm N$, die die Nordkomponente storniert. Das hinterlässt $9\,\mathrm N$ entlang der Ost-West-Achse. Wenn nur der Sinn dieser Achse umgekehrt wäre, würde die Komponente $-9\,\mathrm N$ und die Kraft würde immer noch nach Osten zeigen, weil die Achse sich verändert hat und die Kraft nicht. Aus diesem Grund wird der positive Sinn der Achse zusammen mit jedem Bestandteil einer Kraft oder einer Beschleunigung angegeben.
:::

## Erstes newtonsches Gesetz

:::teorema{#inerzia titolo="Gleichgewicht und konstante Geschwindigkeit"}
In einem **inertialen Referenzrahmen** hält ein Objekt mit Null-resultierende Kraft seinen Geschwindigkeitsvektor. Wenn es sich in Ruhe befindet, bleibt es in Ruhe. Wenn es sich bewegt, geht es mit konstanter Geschwindigkeit in einer geraden Linie weiter, d.h. in **einheitlicher Geradenbewegung**.

Eine **Referenz** ist der Körper mit seinen Achsen, an dem Positionen und Geschwindigkeiten gemessen werden, z. B. der Raumboden; es wird **Trägheit** genannt, wenn dieser Grundsatz darin gilt. Der Geschwindigkeitsvektor zu behalten bedeutet, seine Größe, Richtung und seinen Sinn zu behalten. Die Geschwindigkeit wird als **Geschwindigkeit** bezeichnet.

Ein am Boden befestigtes Labor kann in vielen kurzen Experimenten als Trägheit behandelt werden. Achsen, die an einem Fahrzeug angebracht sind, das Geschwindigkeiten, Bremsen oder Drehungen aufweist, sind nicht in Trägheit. Auf einem glatten Flachbett, das bei $2\,\mathrm{m/s^2}$ nach rechts beschleunigt, beispielsweise, hat ein Puck mit Null-resultierende Kraft eine Beschleunigung von $(0-2)\,\mathrm{m/s^2}=-2\,\mathrm{m/s^2}$ im Verhältnis zum Flachbett. Die Gesetze in diesem Kapitel gelten für den gewählten Trägheitsrahmen, in der Regel für den Boden.
:::

:::esempio{titolo="Ruhe und Translation bei verschwindender Resultierender"}
Ein Buch, das sich auf einem Tisch ruht, erlebt eine Abwärtskraft von der Erde und eine Aufwärtskraft vom Tisch. Wenn ihre Größen übereinstimmen, ist die Summe Null und die Geschwindigkeit bleibt Null. Auf einer horizontalen Schiene mit vernachlässigbarer Reibung hat ein bereits in Bewegung befindlicher Wagen ebenfalls Null-resultierende Kraft, da Gewicht und Normalkraftbilanz und keine Kraft horizontal wirken. Der Wagen geht dann mit der Geschwindigkeit weiter, die er hat. In beiden Fällen ist die resultierende Kraft gleich Null und die Geschwindigkeit ist unterschiedlich, so dass die Null-resultierende Kraft nur feststellt, dass sich die Geschwindigkeit nicht ändert.

Wenn der Wagen einen Sensor bei $2\,\mathrm{m/s}$ passiert und die resultierende Kraft Null bleibt, deckt er in den nächsten $3\,\mathrm s$ $(2)(3)\,\mathrm m=6\,\mathrm m$ ab. Auf dem Diagramm der Geschwindigkeit gegen die Zeit, der Wagen ist die Gerade $v=2\,\mathrm{m/s}$ (Punkt $A$ bei $3\,\mathrm s$) und das Buch die Gerade $v=0$ (Punkt $B$). Die **Slope** einer Geraden ist die Zunahme der vertikalen Menge, geteilt durch die Zunahme der horizontalen, auf diesem Graphen ist es die Beschleunigung, so dass es Null für beide Geraden. Der Graph der Position hingegen hätte Steigung $2\,\mathrm{m/s}$, da dort die Steigung die Geschwindigkeit ist. Um gleichförmige Bewegung zu erkennen, überprüft man daher, welche Menge auf der vertikalen Achse liegt. Die Höhe des Geschwindigkeitsdiagramms zeigt, wie schnell sich der Wagen bewegt, während die Steigung die Beschleunigung anzeigt.

::grafico{f="2;0" punti="3,2,pieno,A;3,0,pieno,B" xmin=0 xmax=4 ymin=-1 ymax=4 nomi="t (s),v (m/s)" legenda="\text{Wagen};\text{Buch}" titolo="Wagen und Buch haben unterschiedliche Geschwindigkeiten. Beide Geraden haben die Steigung null."}
:::

:::attenzione
Eine konstante Kraft in Bewegungsrichtung ändert die Geschwindigkeit, wenn die anderen Kräfte sie nicht ausgleichen. Auf einer echten Straße erlebt ein Fahrrad Widerstände, die der Bewegung entgegentreten, wie Luftwiderstand. Bei konstanter Geschwindigkeit ist die resultierende Kraft gleich Null, so dass der Schub die gleiche Größe hat wie die Widerstände. Im Modell ohne Widerstände geht die gleichmäßige Bewegung auch ohne Druck weiter.
:::

## Zweites newtonsches Gesetz

:::teorema{#newton titolo="Resultierende Kraft, Masse und Beschleunigung"}
Die **Beschleunigung** die Änderung der Geschwindigkeit, geteilt durch die Zeit, in der sie stattfindet: $3\,\mathrm{m/s^2}$ bedeutet, dass die Geschwindigkeit variiert von $3\,\mathrm{m/s}$ Jede Sekunde. In einem Trägheits-Rahmen sind für ein Objekt der konstanten Masse $m$ resultierende Kraft und Beschleunigung durch
$$
\vec F_R=m\vec a,\qquad F_{Rx}=ma_x,\qquad F_{Ry}=ma_y.
$$
Die Beziehung hält jeden Augenblick, und aus ihr erhalten wir $a=\dfrac{F_R}{m}$ und $m=\dfrac{F_R}{a}$. Da $m$ positiv ist, hat $\vec a$ dieselbe Richtung und Sinn wie $\vec F_R$, weil das Multiplizieren eines Vektors mit einer positiven Zahl nur seine Größe ändert. Eine größere Masse benötigt eine größere resultierende Kraft für die gleiche Beschleunigung. Die Gleichung gibt auch die Einheit $1\,\mathrm{N}=1\,\mathrm{kg\,m/s^2}$: ein Newton ist die resultierende Kraft, die einem Kilogramm eine Beschleunigung von einem Meter pro Sekunde Quadrat gibt.
:::

:::esempio{titolo="Beschleunigung aus einer resultierenden Kraft mit Vorzeichen"}
Ein Wagen von $2\,\mathrm{kg}$ wird mit einem horizontalen Ergebnis von $-6\,\mathrm{N}$, mit positivem Recht. Seine Beschleunigung ist
$$
a_x=\frac{-6}{2}\,\mathrm{m/s^2}=-3\,\mathrm{m/s^2},
$$
so zeigt es nach links. Wenn der Wagen zunächst nach rechts bewegt, ist die Geschwindigkeit positiv und die Beschleunigung negativ, so dass der Wagen zunächst langsamer wird. Wenn es sich stattdessen nach links bewegt, haben Geschwindigkeit und Beschleunigung dasselbe Vorzeichen, so dass die Geschwindigkeit steigt. Das Gesetz bestimmt die Beschleunigung. Zu wissen, wie sich die Geschwindigkeit ändert, erfordert auch die Anfangsgeschwindigkeit.

Auf dem Diagramm der resultierenden Kraft gegen Beschleunigung durchläuft die Gerade $F=2a$ den Ursprung mit Steigung gleich der Masse; $A$ ist dieses Beispiel, $B$ eine resultierende Kraft von $4\,\mathrm N$ mit $a=2\,\mathrm{m/s^2}$.

::grafico{f="2*x" punti="-3,-6,pieno,A;2,4,pieno,B" xmin=-4 xmax=4 ymin=-9 ymax=9 nomi="a (m/s²),F (N)" titolo="Bei einer Masse von 2 kg ist das Verhältnis der resultierenden Kraft zur Beschleunigung konstant."}
:::

:::osservazione{titolo="Resultierende Kraft und Kraftanzeige des Sensors"}
Ein Motor zieht einen $2\,\mathrm{kg}$ Wagen und ein Kraftsensor misst nur den Zug des Motors. Bei einem Schuss von $6\,\mathrm N$ wird $a=2\,\mathrm{m/s^2}$ gemessen und bei einem Schuss von $10\,\mathrm N$ wird $a=4\,\mathrm{m/s^2}$ gemessen. Nach dem zweiten Gesetz ist die resultierende Kraft $(2)(2)\,\mathrm N=4\,\mathrm N$ im ersten und $(2)(4)\,\mathrm N=8\,\mathrm N$ im zweiten Verfahren. In beiden übertrifft die gemessene Kraft die resultierende Kraft um $2\,\mathrm N$, so dass ein konstanter $2\,\mathrm N$ Widerstand gegenüber dem Zug auch auf dem Wagen wirkt. Der**Schnitt** einer Gerade ist der Wert, bei dem die Gerade die vertikale Achse trifft. Auf dem Diagramm des Zugs gegen Beschleunigung ist der Abfang $2\,\mathrm N$ und stellt den Widerstand dar. Auf dem Diagramm der resultierenden Kraft gegen Beschleunigung ist der Abfang Null.
:::

:::esempio{titolo="Die Anzeige einer Waage im Aufzug"}
Eine Person mit einer Masse von $60\,\mathrm{kg}$ fährt einen Lift nach oben. In den letzten Augenblicken, bevor der Aufzug stoppt verlangsamt, dann die Beschleunigung, Betrag $0{,}5\,\mathrm{m/s^2}$ ist gegen Geschwindigkeit und zeigt nach unten. Durch die Auswahl der positiven Höhe und mit $g=10\,\mathrm{m/s^2}$, hat das Gewicht Betrag $600\,\mathrm N$. Die Waage übt eine nach oben gerichtete Normalkraft $N$ aus und zeigt ihre Größe, gleich der Kraft, mit der die Person sie drückt (Drittes Gesetz, nächster Abschnitt). Die vertikale Kraftbilanz ist

$$
\begin{aligned}
N-(60)(10)\,\mathrm N&=(60)(-0{,}5)\,\mathrm N,\\[6pt]
N-600\,\mathrm N&=-30\,\mathrm N,\\[6pt]
N&=(600-30)\,\mathrm N=570\,\mathrm N.
\end{aligned}
$$

Die Skala der Messung in Newton ist daher $570\,\mathrm N$. Das Gravitationsgewicht bleibt bei $600\,\mathrm N$. Der Unterschied von $30\,\mathrm N$ ist der Betrag der resultierenden Kraft, die nach unten gerichtet ist, während der Lift langsam wird. Das Steigen bei konstanter Geschwindigkeit würde stattdessen $N=600\,\mathrm N$ geben, wie ein Auftrieb bei Ruhe, denn in beiden Fällen ist die Beschleunigung gleich Null und daher ist die resultierende Kraft gleich Null.

::grafico{assi=0 uguale=1 poligoni="-0.35,-0.22 0.35,-0.22 0.35,0.55 -0.35,0.55" linee="-1,-0.25 1,-0.25" vettori="0,0,0,1.9,N;0,0,0,-2,P" xmin=-1.7 xmax=1.7 ymin=-2.5 ymax=2.5 titolo="Auf die Person wirken eine Normalkraft von 570 N nach oben und eine Gewichtskraft von 600 N nach unten."}
:::

## Drittes newtonsches Gesetz

:::teorema{#azione-reazione titolo="Die zwei Kräfte einer Wechselwirkung"}
Wenn $A$ eine Kraft auf $B$ ausübt, dann übt $B$ eine Kraft auf $A$ gleich große und entgegengesetzte Richtung aus.
$$
\vec F_{A\to B}=-\vec F_{B\to A}.
$$
Das Symbol $\vec F_{A\to B}$ bezeichnet die Kraft von $A$ auf $B$; das Minuszeichen bezeichnet den entgegengesetzten Vektor. Die beiden Kräfte sind vom gleichen Typ (beide Kontaktkräfte, oder beide Gravitationskräfte), sie sind gleichzeitig, das heißt, sie existieren im gleichen Moment, und sie wirken auf verschiedene Objekte. Ein Diagramm für ein Objekt enthält daher nur ein Element des Paares.

Ein **System** ist eine Reihe von Körpern, die zusammen untersucht werden. Die Kräfte **inner** werden zwischen den Körpern des Systems ausgetauscht, die **tern** stammen von Körpern außerhalb des Systems. Wenn das System aus beiden Objekten besteht, sind die beiden Kräfte des Paares intern und Summe auf Null, also ist die resultierende Kraft auf dem System die Summe der äußeren Kräfte allein.
:::

:::esempio{titolo="Zwei Eisläufer stoßen sich voneinander ab"}
Zwei Skater von $40\,\mathrm{kg}$ und $60\,\mathrm{kg}$ schieben sich mit vernachlässigbarer Reibung auf Eis. Wenn die horizontale Kontaktkraft $60\,\mathrm{N}$ ist, erhält jeder Skater durch das dritte Gesetz eine Kraft dieser Größenordnung, in entgegengesetzten Sinnen. Die Beschleunigungen sind entgegengesetzt und ihre Größenordnungen sind
$$
a_{40}=\frac{60}{40}\,\mathrm{m/s^2}=1{,}5\,\mathrm{m/s^2},\qquad a_{60}=\frac{60}{60}\,\mathrm{m/s^2}=1\,\mathrm{m/s^2}.
$$
Die Kraft ist die gleiche und die Massen sind unterschiedlich, so dass der Skater mit der kleineren Masse die größere Beschleunigung hat.

::grafico{assi=0 uguale=1 poligoni="-2,-0.55 -1,-0.55 -1,0.55 -2,0.55;1,-0.55 2,-0.55 2,0.55 1,0.55" vettori="-1.5,0,-3.1,0,F;1.5,0,3.1,0,F" xmin=-3.7 xmax=3.7 ymin=-1.6 ymax=1.6 titolo="Die beiden waagerechten Kraftpfeile gehören zu unterschiedlichen Körpern."}
:::

:::esempio{titolo="Zwei durch einen Faden verbundene Wagen"}
Die Carts $A$ und $B$, der Massen $2\,\mathrm{kg}$ und $4\,\mathrm{kg}$, werden durch eine straffe ideale Schnur verbunden. Eine **ideale Saite** hat eine vernachlässigbare Masse und dehnt sich nicht aus. Die Schnur zieht die beiden Karren mit Kräften der gleichen Größenordnung $T$, die **tension** genannt wird. Cart $B$, vor $A$, wird mit $24\,\mathrm N$ nach rechts gezogen. Horizontaler Widerstand ist vernachlässigbar. Die Karren haben die gleiche Beschleunigung, weil die Zeichenfolge sie den gleichen Abstand voneinander hält.

Betrachtet man beide Wagen mit der Gesamtmasse $6\,\mathrm{kg}$ gemeinsam, so ist die Seilspannung eine innere Kraft. Ihre beiden Beiträge heben sich auf und es bleibt nur die äußere Zugkraft. Auf den Wagen $A$ allein wirkt horizontal nur die Seilkraft nach rechts. Die Kräftebilanzen für das Gesamtsystem und für Wagen $A$ ergeben

$$
\begin{aligned}
a&=\frac{24}{2+4}\,\mathrm{m/s^2}=4\,\mathrm{m/s^2},\\[6pt]
T&=(2)(4)\,\mathrm N=8\,\mathrm N.
\end{aligned}
$$

Zur Kontrolle betrachten wir die nach links gerichtete Seilkraft auf Wagen $B$. Die resultierende Kraft auf $B$ ist daher $24\,\mathrm N-8\,\mathrm N=16\,\mathrm N$. Das ist gleich $(4)(4)\,\mathrm N$, also der Masse von $B$ mal der gemeinsamen Beschleunigung. Die Betrachtung beider Wagen liefert die Beschleunigung, ohne dass man die Seilspannung kennen muss. Anschließend lässt sich aus der Kräftebilanz für Wagen $A$ die Seilspannung bestimmen.

::grafico{assi=0 uguale=1 poligoni="-2.6,-0.45 -1.4,-0.45 -1.4,0.45 -2.6,0.45;0.6,-0.45 1.8,-0.45 1.8,0.45 0.6,0.45" linee="-1.4,0 0.6,0" vettori="-2,0,-1.2,0,T;1.2,0,0.4,0,T;1.2,0,3.6,0,24 N" etichette="-2.2,0.28,A;1,0.28,B" xmin=-3 xmax=4.2 ymin=-1.2 ymax=1.2 titolo="Der Faden zieht die Wagen zueinander. Die Zugkraft von 24 N wirkt nur auf B."}
:::

:::attenzione
Das Gewicht eines Buches und die Normalkraft aus der Tabelle können gleich große und entgegengesetzte Richtungen haben. Sie sind jedoch kein drittes Rechtspaar, weil beide auf das Buch wirken. Der Partner des Gewichts ist die Gravitationskraft, die das Buch auf der Erde ausübt und auf der Erde wirkt. Der Partner der Normalkraft ist die Kontaktkraft, die das Buch auf den Tisch ausübt und auf den Tisch wirkt.

Wenn das Buch zum Beispiel $20\,\mathrm N$ wiegt und eine Hand mit $5\,\mathrm N$ drückt, ist die Normalkraft $25\,\mathrm N$ und nicht mehr gleich dem Gewicht. Die beiden Kräfte eines Paares des dritten Rechts sind im Gegensatz dazu immer gleich groß.
:::

## Gewichtskraft, Feder und Reibung

:::definizione{#forze titolo="Modelle der häufigsten Kräfte"}
**Gewicht** ist die Kraft, mit der die Erde einen Körper anzieht. Nahe der Oberfläche ist seine Größe $P=mg$ und seine Richtung ist vertikal nach unten. Hier ist $g$ die **Erdbeschleunigung**, d. h. die Beschleunigung eines Körpers, der nur dem Gewicht unterliegt; es hängt vom Ort ab und wird der in der Übung angegebene Wert verwendet, oft $9{,}81\,\mathrm{m/s^2}$ in der Nähe des Bodens oder $10\,\mathrm{m/s^2}$ Rundung. Die Masse wird in Kilogramm gemessen und beschreibt die **Innertia** des Objekts, d.h., wie sehr sie sich der Veränderung ihrer Geschwindigkeit widersetzt; sie ist überall gleich. Das Gewicht wird in Newton gemessen und hängt vom $g$ ab. Ein Körper von $2\,\mathrm{kg}$ wiegt $(2)(9{,}81)\,\mathrm N=19{,}62\,\mathrm N$, wo $g=9{,}81\,\mathrm{m/s^2}$ und $(2)(1{,}6)\,\mathrm N=3{,}2\,\mathrm N$, wo $g=1{,}6\,\mathrm{m/s^2}$, wie auf dem Mond. Aus der Gewichtsformel erhalten wir $m=\dfrac{P}{g}$ und $g=\dfrac{P}{m}$.

Eine **ideale Feder** ist eine Feder von vernachlässigbarer Masse. Seine **natürliche Länge** Sie ist diejenige, die sie hat, wenn sie nicht mehr stark ist. Die **Verformung** $x$ ist die aktuelle Länge minus die natürliche Länge, also $x>0$ für eine Verlängerung und $x<0$ für eine Kompression. Eine natürliche Länge Feder $18\,\mathrm{cm}$ Tablette bei $14\,\mathrm{cm}$ hat $x=(0{,}14-0{,}18)\,\mathrm m=-0{,}04\,\mathrm m$. Im **linearen Bereich**, d.h. bei kleinen Deformationen, übt die Feder die Kraft aus, die durch **Hookes Gesetz** gegeben wird
$$
F_e=-kx.
$$
Der Buchstabe $k$ ist der **konstante elastische**oder**Steifigkeit** in $\mathrm{N/m}$: Mit $k=160\,\mathrm{N/m}$ übt die Feder $1{,}6\,\mathrm N$ für jeden Zentimeter der Verformung aus. Die Magnitude $k\lvert x\rvert$ ist direkt proportional zur Verformung, und daraus erhalten wir $k=\dfrac{\lvert F_e\rvert}{\lvert x\rvert}$ und $\lvert x\rvert=\dfrac{\lvert F_e\rvert}{k}$. Auf dem Graphen von $F_e$ gegen $x$ ist das Gesetz eine Gerade durch den Ursprung mit Steigung $-k$.

Das Minuszeichen zeigt, dass die Kraft eine **wiederherstellende** Kraft ist, d.h. im Gegensatz zur Verformung. Mit $x>0$ für eine Verlängerung zieht sich die Feder in Richtung ihrer natürlichen Konfiguration. Mit $x<0$ für eine Kompression schiebt er in die positive Richtung: bei der Druckluftfeder von vor mit $k=160\,\mathrm{N/m}$ ist es $F_e=-160\cdot(-0{,}04)\,\mathrm N=+6{,}4\,\mathrm N$. Wenn mehrere Federn auf dasselbe Objekt wirken, fügen ihre elastischen Kräfte wie die anderen Kräfte im Diagramm hinzu.
:::

:::osservazione{#attrito titolo="Kontakt, Haftreibung und Gleitreibung"}
Die Normalkraft ist die Komponente der Kontaktkraft senkrecht zur Oberfläche und wird $N$ geschrieben (in Kursivschrift, während das Newton $\mathrm N$ aufrecht ist); die parallele oder tangentielle Komponente ist **Reibung**. Auf einer horizontalen Ebene, ohne andere vertikale Kräfte und Null vertikale Beschleunigung, $N-mg=0$, so $N=mg$. Wenn ein Aufwärtszug hinzugefügt wird oder sich die Steigung ändert, muss die Summe der senkrechten Kräfte neu berechnet werden: Mit einem Aufwärtszug $T$ erhalten wir $N=mg-T$, mit einem Abwärtsschub $F$ erhalten wir $N=mg+F$.

Wenn das Objekt **slide**auf der Ebene, d.h. bewegt sich relativ zur Oberfläche,**Gleitreibung** wirkt. Die Größe des Objekts ist $\mu_dN$ und seine Richtung ist dem relativen Gleiten, d.h. der Bewegung des Objekts relativ zur Oberfläche, entgegengesetzt. Die Zahl $\mu_d$ (der griechische Buchstabe $\mu$ wird "mu" gelesen) ist der **Gleitreibungskoeffizient**; er hängt von den Materialien ab und hat keine Einheit, da es das Verhältnis $\dfrac{f_d}{N}$ von zwei Kräften ist.

Wenn das Objekt relativ zur Ebene bleibt, nimmt **Haftreibung** den Wert an, der die Summe der Kräfte parallel zur Ebene Null, bis zur **statischen Grenze** $\mu_sN$ ($\mu_s$ ist der Haftreibungskoeffizient) macht. Wenn ein $5\,\mathrm{N}$ Schub ausgeglichen werden kann und die Grenze $12\,\mathrm{N}$ ist, ist die tatsächliche Reibung $5\,\mathrm{N}$, gegenüber dem Druck. Übersteigt der Push die Grenze, kann der Kontakt das Objekt nicht in Ruhe halten und das Objekt gleitet. Der minimale statische Ruhebeiwert ist die erforderliche Reibung, geteilt durch die Normalkraft. Mit $8\,\mathrm N$ Anfragen und $N=40\,\mathrm N$ haben Sie $\mu_s\ge\dfrac{8}{40}=0{,}20$.
:::

:::esempio{titolo="Eine zunehmende Druckkraft und die Gleitgrenze"}
Ein Block in Ruhe wird horizontal geschoben. Die maximale Haftreibung ist $12\,\mathrm{N}$. Vor dem Schieben ist die Summe der horizontalen Kräfte gleich Null, so dass jede Zunahme des Schubs eine gleiche Zunahme der Betrag der Reibungskraft erfordert (Gerade $f=F$ auf dem Diagramm). Bei Punkt $S$, der **Schiebeschwelle**, ist die Druckkraft $12\,\mathrm N$ und Ruhe ist einfach möglich. Mit einem größeren Schub können die Blockrutschen und Gleitreibung eine andere Größenordnung haben. Der kinetische Koeffizient wird dann benötigt, um die Beschleunigung beim Schieben zu bestimmen.

::grafico{linee="0,0 12,12" punti="12,12,pieno,S" xmin=0 xmax=14 ymin=0 ymax=14 nomi="F (N),f (N)" titolo="Bis zum Grenzwert entspricht der Betrag der Haftreibungskraft dem der Schubkraft."}
:::

:::esempio{titolo="Vom Haften zum Gleiten"}
Ein Block von $5\,\mathrm{kg}$ ist zunächst auf einer horizontalen Ebene still. Eine vertikale Schnur zieht sie mit $10\,\mathrm N$ nach oben. Mit $g=10\,\mathrm{m/s^2}$ und Null vertikaler Beschleunigung liefert der Kontakt $N=(50-10)\,\mathrm N=40\,\mathrm N$. Die Koeffizienten sind $\mu_s=0{,}30$ und $\mu_d=0{,}20$. Die statische Grenze ist $0{,}30\cdot40\,\mathrm N=12\,\mathrm N$. Jeder horizontale Rechtsschub wird mit dieser Schwelle verglichen, vorausgesetzt, der Block beginnt mit der Ruhe.

| Schub | Modular gereizt | Beschleunigung nach rechts |
|---:|---:|---:|
| $8\,\mathrm N$ | $8\,\mathrm N$ | $0\,\mathrm{m/s^2}$ |
| $12\,\mathrm N$ | $12\,\mathrm N$ | $0\,\mathrm{m/s^2}$ |
| $15\,\mathrm N$ | $8\,\mathrm N$ während des Schiebens | $1{,}4\,\mathrm{m/s^2}$ |

Mit $8\,\mathrm N$ und $12\,\mathrm N$ überschreitet der Schub die Schwelle nicht, so dass der Block in Ruhe bleibt und Haftreibung ihn gleicht. Im dritten Fall würde der Rest $15\,\mathrm N$ Reibung, über der Schwelle, so dass der Block gleitet erforderlich. Wenn sich der Block in Bezug auf die Ebene bewegt, ist das Reibungsmodul $0{,}20\cdot40\,\mathrm N=8\,\mathrm N$ nach links. Der Plan wird zu einem $a_x=\dfrac{15-8}{5}\,\mathrm{m/s^2}=1{,}4\,\mathrm{m/s^2}$. Ob die Blockdias daher vor der Wahl des Koeffizienten festgelegt werden.

::grafico{assi=0 uguale=1 poligoni="-0.55,-0.4 0.55,-0.4 0.55,0.42 -0.55,0.42" linee="-1.6,-0.42 1.8,-0.42" vettori="0,0,0,-2,P;0,0,0,1.6,N;0.4,0,0.4,0.4;0,0,0.6,0;0,0,-0.32,0" etichette="0.48,0.54,T 10 N;0.7,0.03,F 15 N;-0.74,0.15,f 8 N" xmin=-2 xmax=2 ymin=-2.4 ymax=2.1 titolo="Bei 15 N Schubkraft verringert der senkrechte Zug die Normalkraft. Die Gleitreibungskraft wirkt nach links."}
:::

## Schiefe Ebene und Kreisbewegung

:::teorema{#applicazioni titolo="Die Achsen an der Bewegung ausrichten"}
Eine **inclined Ebene** ist eine flache Fläche, die einen Winkel $\alpha$ (der griechische Buchstabe "alpha") mit der Horizontalen bildet. Die parallel zur Ebene verlaufende Achse ist zum Schieben geeignet und die andere Achse ist senkrecht zur Oberfläche. Bei dieser Wahl liegt die Normalkraft ganz auf der senkrechten Achse und die Beschleunigung ganz auf der parallelen, weil das Objekt auf der Ebene bleibt.

Das Gewicht wird entlang der beiden Achsen gelöst. In einem rechten Dreieck ist das **Sinus** eines akuten Winkels das gegenüberliegende Bein, geteilt durch die Hypotenuse, und das **Kosinus** ist das angrenzende Bein, geteilt durch die Hypotenuse. Das Gewicht ist die Hypotenuse des Dreiecks, das durch seine beiden Komponenten gebildet wird, und der Winkel zwischen dem Gewicht und der Achse senkrecht zur Ebene gleich $\alpha$. Das Gewicht hat deshalb Bauteil $mg\sin\alpha$ bergab und Bauteil $mg\cos\alpha$ in die Ebene.

Bei keiner anderen senkrechten Kraft und einem aufrechten Kontakt ist die Summe der senkrechten Kräfte Null, d.h. $N-mg\cos\alpha=0$, also $N=mg\cos\alpha$. Die Ebene ist **glatt**, wenn Reibung vernachlässigbar ist. Wenn die Ebene glatt ist, wirkt nur die Gewichtskomponente entlang der Ebene, und die Abfahrtsbeschleunigung ist
$$
a=\frac{mg\sin\alpha}{m}=g\sin\alpha.
$$
Die Masse löscht, weil das Gewicht und die Trägheit zum gleichen Objekt gehören, also haben Objekte unterschiedlicher Masse dieselbe Beschleunigung auf derselben glatten Ebene. Für $\alpha=0$ haben wir $\sin0^\circ=0$, also ist die Beschleunigung Null entlang der horizontalen Ebene. Da der Winkel den Sinus erhöht, nähert sich $1$, so dass die Beschleunigung $g$ in der vertikalen Grenze nähert, während die Gewichtskomponente entlang der Ebene dem vollen Gewicht nähert.
:::

:::esempio{titolo="Glatte Ebene mit dreißig Grad Neigung"}
Ein Block von $4\,\mathrm{kg}$ rutscht auf einer glatten Steigung bei $30^\circ$ und nimmt $g=10\,\mathrm{m/s^2}$. Sein Gewicht ist $(4)(10)\,\mathrm N=40\,\mathrm{N}$. Da $\sin30^\circ=\dfrac12$ ist die Komponente entlang der Steigung $40\sin30^\circ\,\mathrm{N}=20\,\mathrm{N}$. Die normale ausgleicht das senkrecht zur Ebene stehende Bauteil, das $40\cos30^\circ\,\mathrm N\simeq34{,}6\,\mathrm N$ wert ist. Die Anwendung des zweiten Gesetzes in der Abfahrtsrichtung gibt $a=\dfrac{20}{4}\,\mathrm{m/s^2}=5\,\mathrm{m/s^2}$. In der Abbildung ist die Normalkraft $N$ senkrecht zur Ebene und $P_\parallel$ ist die Komponente des Gewichts entlang der Steigung.

::grafico{assi=0 uguale=1 linee="-3,-1.73 3,1.73" punti="0,0,pieno,B" vettori="0,0,0,-2,P;0,0,-0.866025,1.5,N;0,0,-0.866025,-0.5" etichette="-1.35,-0.5,P∥" xmin=-3.7 xmax=3.7 ymin=-2.5 ymax=2.3 titolo="N steht senkrecht auf der Ebene. P∥ ist die Projektion der Gewichtskraft entlang der Rampe."}
:::

:::esempio{titolo="Eine horizontale Druckkraft auf einer glatten Rampe"}
Eine Rampe hat Höhe, Sockel und Abschrägung im Verhältnis $3:4:5$, d.h. die Höhe misst $3$ Teile, die Basis $4$ und die Abschrägung $5$. Die Abschrägung ist die Hypotenuse, also $\sin\alpha=\dfrac35$ und $\cos\alpha=\dfrac45$. Ein Block von $5\,\mathrm{kg}$ wird horizontal nach oben mit einer Kraft von $25\,\mathrm N$ geschoben. Mit $g=10\,\mathrm{m/s^2}$ ist das Gewicht $50\,\mathrm N$. Die Druckkraft ist horizontal und macht mit der Ebene den gleichen Winkel $\alpha$ wie die Basis, so dass seine Komponente parallel zur Ebene mit dem Kosinus gefunden wird. Das Gewicht ist vertikal und seine parallele Komponente wird mit dem Sinus gefunden, wie im vorherigen Block. Die parallelen Komponenten haben die Größen $25\cdot\dfrac45\,\mathrm N=20\,\mathrm N$ bergauf für den Schub und $50\cdot\dfrac35\,\mathrm N=30\,\mathrm N$ bergab für das Gewicht.

Die bergauf als positiv ergibt $a_x=\dfrac{20-30}{5}\,\mathrm{m/s^2}=-2\,\mathrm{m/s^2}$, so dass die Beschleunigung bergab zeigt. Der Schub hat auch eine Komponente senkrecht zur Ebene, in die Ebene gerichtet, von Magnitude $25\cdot\dfrac35\,\mathrm N=15\,\mathrm N$. Das Gewicht drückt auch mit $50\cdot\dfrac45\,\mathrm N=40\,\mathrm N$ gegen die Ebene. Damit der Block auf der Rampe bleibt, muss die Summe der senkrechten Kräfte Null sein, so dass $N=(40+15)\,\mathrm N=55\,\mathrm N$ erforderlich ist. Bei einem Druck gleicher Größenordnung parallel zur Rampe, dagegen wäre der senkrechte Beitrag des Schubs gleich Null und die Normalkraft gleich $40\,\mathrm N$. Die beiden Kräfte haben die gleiche Größe und unterschiedliche Projektionen.

::grafico{assi=0 uguale=1 linee="-3,-2.25 3,2.25" vettori="0,0,0,-2.5,P;0,0,1.25,0,F;0,0,-1.65,2.2,N" punti="0,0,pieno" xmin=-3.5 xmax=3.5 ymin=-3 ymax=2.8 titolo="Die Gewichtskraft wirkt senkrecht und die Schubkraft waagerecht. Keine der beiden verläuft parallel zur Rampenachse."}
:::

:::osservazione{#risultante-radiale titolo="Die resultierende Kraft, die den Körper auf der Kurvenbahn hält"}
Ein Objekt, das sich auf einem Radiuskreis $r$ bei konstanter Geschwindigkeit $v$ bewegt, befindet sich in **einheitlicher Kreisbewegung**. Die Geschwindigkeit hat eine konstante Größe und ändert die Richtung, weil sie an jedem Punkt zum Kreis tangiert. Aus diesem Grund hat das Objekt eine Beschleunigung, die **zentripetale Beschleunigung** genannt wird, gleich $\dfrac{v^2}{r}$ und zeigt auf die Mitte. Nach dem zweiten Gesetz ist die Summe der Kraftkomponenten entlang des Radius, positiv in Richtung Zentrum, daher
$$
F_R=m\frac{v^2}{r}.
$$
Da $v$ quadratisch ist, benötigt bei fester Masse und Radius eine doppelte Geschwindigkeit viermal größere resultierende Kraft. Bei fester Geschwindigkeit benötigt ein kleinerer Radius eine größere resultierende Kraft.

Die radiale resultierende Kraft kann durch Reibung, Zugkraft oder eine Kombination von Kräften entstehen. Ein Diagramm zeigt die tatsächlichen Wechselwirkungen, das heißt die Kräfte, die andere Objekte auf das Objekt ausüben. Das Wort *zentripetal* bedeutet "in Richtung Zentrum gerichtet" und gibt den Sinn der erforderlichen resultierende Kraft an. Wenn die radiale resultierende Kraft verschwindet, zum Beispiel weil die Schnur bricht, setzt sich das Objekt durch das erste Gesetz in einer geraden Linie entlang der Tangente fort.
:::

:::esempio{titolo="Rad auf einer waagerechten Ebene"}
Ein kleines Objekt von $1\,\mathrm{kg}$ bewegt sich auf einem Radiuskreis von $2\,\mathrm{m}$ bei $4\,\mathrm{m/s}$. Gewicht und Normalkraftbalance vertikal. Die erforderliche horizontale Kraft ist $1\cdot\dfrac{4^2}{2}\,\mathrm{N}=8\,\mathrm{N}$, in Richtung Zentrum. Das Objekt ruht auf einer rotierenden Scheibe und bewegt sich **mit der Scheibe**, d.h. es dreht sich mit ihr ohne zu gleiten. Das Objekt ist relativ zur Scheibe ruhig, so dass die Kraft in Richtung Zentrum Haftreibung ist. Wenn die Grenze dieser Reibung unter $8\,\mathrm{N}$ liegt, kann das Objekt nicht in diesem Radius und in dieser Geschwindigkeit auf der Scheibe fixiert bleiben.

Mit $\mu_s=0{,}5$ und $g=10\,\mathrm{m/s^2}$ ist die normale Größe $(1)(10)\,\mathrm N=10\,\mathrm N$ wert und die Grenze für diesen Kontakt ist $0{,}5\cdot10\,\mathrm N=5\,\mathrm N$. Die höchste Geschwindigkeit, bei der sich das Objekt mit der Scheibe bewegt, ist die, bei der die erforderliche Kraft die Grenze gleicht.
$$
\begin{aligned}
1\cdot\frac{v^2}{2}&=5,\\[6pt]
v^2&=10,\\[6pt]
v&=\sqrt{10}\,\mathrm{m/s}\simeq3{,}16\,\mathrm{m/s}.
\end{aligned}
$$
Auf dem Graphen wächst die Kurve der erforderlichen Kraft mit dem Quadrat der Geschwindigkeit. Die Nummer $S$, bei der die horizontale Grenzlinie erreicht wird, trennt die Geschwindigkeiten, die der Kontakt von denen halten kann, bei denen das Objekt zu gleiten beginnt; bei $A$ übersteigt die erforderliche $8\,\mathrm N$ die Grenze.

::grafico{f="x^2/2;5" punti="3.16227766,5,pieno;4,8,pieno" etichette="2.96,5.46,S;4.11,7.83,A" xmin=0 xmax=4.5 ymin=0 ymax=11 nomi="v (m/s),F (N)" legenda="\text{erforderliche Resultierende};\text{Haftgrenze}" titolo="In S erreicht die für die Kurvenfahrt nötige Kraft die Haftgrenze. In A beträgt die Geschwindigkeit 4 m/s und die erforderliche Kraft übersteigt die Grenze."}
:::
