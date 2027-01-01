---
titolo: "Normalkraft, Querkraft und Biegemoment"
sommario: "Schnittgrößen aus den Gleichgewichtsbedingungen am freigeschnittenen Teil und Bestimmung von Steigungen, Sprüngen, Extremwerten und Vorzeichenwechseln bei Balken und Rahmen."
---

## Schnittgrößen und positive Richtungen

:::definizione{#convenzione-ntm titolo="Vorzeichenkonvention für einen horizontalen Balken"}
Um die Beanspruchung eines Balkens an einer bestimmten Stelle zu untersuchen, führen wir dort einen gedachten Schnitt. Der entfernte Teil des Balkens hat über die Schnittfläche Kräfte auf den verbleibenden Teil ausgeübt. Aus dem Gleichgewicht des freigeschnittenen Abschnitts lassen sich die Resultierende dieser Kräfte und ihr Moment bezüglich des Schnittpunkts der Balkenachse mit der Schnittfläche bestimmen.

Betrachten Sie einen horizontalen Balken mit der $x$ Achse nach rechts und der $y$ Achse nach oben. Auf der Schnittfläche des linken Segments verwenden Sie die folgenden positiven Richtungen.

- Die **Normalkraft** $N$ ist rechts positiv. Auf den beiden Segmenten ziehen die positiven Durchbiegungen die Gesichter auseinander, so dass $N>0$ Spannung bedeutet.
- Die **Scharkraft** $T$ ist nach unten positiv. Auf den gegenüberliegenden Seiten eines Balkenelements neigen die beiden positiven Durchbiegungen dazu, das Element im Uhrzeigersinn zu drehen.
- Der **biegende Moment** $M$ ist gegen den Uhrzeigersinn positiv. Für die Biegung des horizontalen Balkens um eine Hauptachse setzt $M>0$ die unteren Fasern unter Zug.

Alle Durchbiegungen auf dem rechten Segment umkehren. Die gleiche innere Kraft oder der gleiche Moment hat daher das gleiche Vorzeichen, welches Segment isoliert ist, sofern die Richtungen verwendet werden, die dem gewählten Gesicht entsprechen. Die Kräfte werden in Kilonewton und Momente in Kilonewton-Metern ausgedrückt.

::struttura{nodi="A,0,0;B,3,0;C,4,0;D,7,0" aste="A-B;C-D" nomi=0 reazioni="B,0.8,0,N;B,0,-0.8,T;C,-0.8,0,N;C,0,0.8,T" coppie="B,1,M;C,-1,M" titolo="Positive Richtungen an den beiden getrennt gezeichneten Schnittufern"}
:::

:::esempio{titolo="Zug und Druck am rechten Schnittufer"}
Betrachten Sie ein gerades Glied unter zwei entgegengesetzten Kräften entlang seiner Achse. Wenn das rechte Ende eine Rechtskraft von $8\,\mathrm{kN}$ trägt, benötigt das rechte Segment eine Linkskraft von $8\,\mathrm{kN}$ auf der Schnittfläche. Dies ist die positive Richtung auf der linken Seite des rechten Segments, also $N=8\,\mathrm{kN}$. Wenn die äußere Kraft am rechten Ende statt zeigt links, die Schnittfläche benötigt eine rechte Kraft und $N=-8\,\mathrm{kN}$. In beiden Fällen ergibt die Trennung des linken Segments den gleichen Wert. Da die Kräfte entlang der Achse liegen, sind Scher- und Biegemomente gleich Null.
:::

:::esempio{titolo="Längsträger unter einer Fahrbahnplatte"}
Die Seitenansicht zeigt die Stahlglieder unterhalb der Fahrbahn. Das Strukturmodell unterscheidet die Längsträger, die entlang der Brücke laufen, von den Querträgern, die sie verbinden. Um die Diagramme für einen Balken zu zeichnen, isolieren Sie das Element, seine Stützen und die von benachbarten Elementen übertragenen Lasten. Die Querschnittsscherkraft wird in diesem idealisierten Strukturmodell hergestellt.

<figure class="grafico foto-tecnica"><img src="/immagini/scienza-delle-costruzioni/travi-da-sotto.webp" alt="Vista laterale di un ponte metallico con elementi strutturali sotto il piano viabile" width="1280" height="720" loading="lazy" decoding="async"><figcaption>Elementi longitudinali sotto un impalcato. Foto ridimensionata di <a href="https://commons.wikimedia.org/wiki/File:Steel_Bridge_Inspection_-_Going_underneath_the_bridge_to_take_a_look.jpg">Oregon Department of Transportation</a>, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.</figcaption></figure>
:::

## Schnittverfahren

::::teorema{#metodo-sezione titolo="Gleichgewicht eines Balkenabschnitts"}
Angenommen, die Lagerreaktionen sind für eine planare Struktur im Gleichgewicht bekannt. Schneiden Sie den Balken an einem Innenteil und isolieren Sie den Teil nach links. • $F_{x,\mathrm{sx}}$ und $F_{y,\mathrm{sx}}$ die externen, positiven Ergebnisse entlang der Achsen und mit $M_{\mathrm{sx}}$ die Summe der externen Momente im Vergleich zum Abschnitt, positiv gegen den Uhrzeigersinn. Dann gilt
$$
N=-F_{x,\mathrm{sx}},
\qquad
T=F_{y,\mathrm{sx}},
\qquad
M=-M_{\mathrm{sx}}.
$$
Auf der rechten Strecke sind die Schnittverse entgegengesetzt, so dass mit den entsprechenden externen Summen, befindet sich $N=F_{x,\mathrm{dx}}$, $T=-F_{y,\mathrm{dx}}$ und $M=M_{\mathrm{dx}}$. Momente über den Schnitt zu nehmen eliminiert die beiden unbekannten Kräfte $N$ und $T$. Das innere Paar am Schnitt erscheint direkt in der Momentengleichung.

:::dimostrazione
Das isolierte Segment muss im Gleichgewicht bleiben, wenn der entfernte Teil durch die drei resultierenden Abschnitte ersetzt wird. Auf dem linken Abschnitt ist das axiale Ergebnis $F_{x,\mathrm{sx}}+N$ und das vertikale Ergebnis $F_{y,\mathrm{sx}}-T$ wert. Der sich daraus ergebende Schnittzeitwert ist $M_{\mathrm{sx}}+M$. Jede Summe ist Null, wobei die angegebenen Ausdrücke angegeben werden. Da der Balken als Ganzes im Gleichgewicht ist, sind die äußeren Summen für die beiden Segmente gleich und gegenüber, wenn sie ungefähr den gleichen Punkt genommen werden. Die Berechnung von rechts ergibt also dieselben drei Werte.
:::
::::

:::esempio{titolo="Querkraft am von rechts freigeschnittenen Kragträger"}
Ein $5\,\mathrm{m}$ langer Kragträger bringt eine $P=8\,\mathrm{kN}$ Kraft nach unten. Schneiden Sie den Balken in einem Abstand $3\,\mathrm{m}$ vom festen Ende und isolieren Sie die Spitze Segment. In diesem Abschnitt ist die einzige äußere Kraft die Spitze, also $F_{y,\mathrm{dx}}=-8\,\mathrm{kN}$ und $T=8\,\mathrm{kN}$. Sein Hebelarm um den Abschnitt ist $2\,\mathrm{m}$, was ein äußeres Moment im Uhrzeigersinn von $-16\,\mathrm{kN\,m}$ gibt. Auf der Schnittfläche des rechten Segments ist ein positives Moment im Uhrzeigersinn, so dass das Gleichgewicht einen negativen Wert von $M$ erfordert. Man erhält $M=-16\,\mathrm{kN\,m}$.

::struttura{nodi="A,0,0;S,3,0;B,5,0" aste="A-B" vincoli="A,incastro,180" forze="B,0,-0.9,P" quote="A,S,3 m;S,B,2 m" titolo="Kragträger mit Schnitt S und Vertikalkraft am freien Ende"}
:::

:::osservazione{titolo="Wahl des freigeschnittenen Abschnitts"}
Liegt der Schnitt nahe der freien Spitze, kann das rechte Segment nur wenige bekannte Lasten enthalten, was es unnötig macht, die Lagerreaktionen zu finden. Wenn nur eine bekannte Reaktion links wirkt, gibt das linke Segment einen kürzeren Ausdruck. Für ein ganzes Intervall die Schnittkoordinate als Variable beibehalten. Starten Sie einen neuen Ausdruck, wenn der isolierte Teil eine Punktkraft oder ein Paar aufnimmt oder wenn der Schnitt eine Region mit einer anderen Lastverteilung erreicht.
:::

## Lokale Gleichungen und vorzeichenbehaftete Flächen

::::teorema{#relazioni-diagrammi titolo="Beziehungen zwischen Last, Querkraft und Moment"}
$q(x)$ sei die verteilte Querlastintensität, positiv nach unten. $p(x)$ die axiale Last pro Stücklänge, rechts positiv. In einem Intervall, in dem diese Lasten kontinuierlich sind und es keine konzentrierten Kräfte oder Paare gibt,
$$
N'(x)=-p(x),
\qquad
T'(x)=-q(x),
\qquad
M'(x)=T(x).
$$
Die Steigung des $M$-Diagramms wird daher durch die Werte von $T$ über das gleiche Intervall angegeben. Wenn $q$ gleich und ungleich Null ist, ist $T$ linear und $M$ ein quadratisches Polynom.

:::dimostrazione
Vergleichen Sie zwei Abschnitte eine Entfernung $h>0$ auseinander. Die Verschiebeung des Schnittes von $x$ auf $x+h$ fügt die verteilte axiale Belastung der Intensität $p$ und die Querlast der Intensität $q$ in das linke Segment hinzu. Die Unterschiede in den internen Kräften erfüllen
$$
\begin{aligned}
N(x+h)-N(x)&=-\int_x^{x+h}p(u)\,\mathrm du,\\[6pt]
T(x+h)-T(x)&=-\int_x^{x+h}q(u)\,\mathrm du.
\end{aligned}
$$
In der Momentengleichung erhalten die auf das ursprüngliche Segment bereits wirkenden vertikalen Kräfte jeweils einen zusätzlichen Hebelarm $h$. Deren Beitrag zur Veränderung in $M$ ist $hT(x)$. Die neu enthaltene Verteilungslast hat einen Hebelarm von $x+h-u$ an Position $u$, was
$$
M(x+h)-M(x)=hT(x)-\int_x^{x+h}(x+h-u)q(u)\,\mathrm du.
$$
Der zweite Begriff ist von Ordnung $h^2$, weil $q$ ist begrenzt in der Nähe von $x$, das Intervall hat Länge $h$, und der Hebelarm ist höchstens $h$. Die drei Unterschiede durch $h$ teilen und die Grenze nehmen. Die ersten beiden Durchschnittswerte nähern sich ihrer jeweiligen Lastintensität, während die dritte Bilanz $T(x)$ verlässt.
:::
::::

:::osservazione{#aree-ntm titolo="Änderungen in regulären Abschnitten"}
Zwischen zwei Abschnitten mit Koordinaten $a$ und $b$, die durch ein regelmäßiges Intervall verbunden sind, ist die Änderung der Querkraft die negative der unterzeichneten Fläche unter $q$. Die Änderung im Moment ist der signierte Bereich unter $T$. Zum Beispiel, wenn $T$ variiert linear von $6\,\mathrm{kN}$ bis $-2\,\mathrm{kN}$ über eine Länge $4\,\mathrm{m}$, seine algebraische Mittelwert ist $2\,\mathrm{kN}$. Die Änderung des Moments ist daher $8\,\mathrm{kN\,m}$, obwohl der Moment über einen Teil des Intervalls abnimmt. Die Flächenverhältnisse stellen eine Überprüfung der Werte an jeder Intervallgrenze dar.
:::

:::esempio{titolo="Resultierende einer Dreieckslast auf einem Teilabschnitt"}
Über eine Länge von $6\,\mathrm{m}$ steigt die Intensität linear von Null auf $6\,\mathrm{kN/m}$. Bei einem inneren Querschnitt von $x$ hat nur der linke Teil des Schnitts eine maximale Intensität von $x$ in Kilonewton pro Meter. Sein Ergebnis ist $\dfrac{x^2}{2}$ in Kilonewton und wirkt im Abstand $\dfrac{2x}{3}$ vom Beginn der Last. Sein Hebelarm um die Querkraft ist daher $\dfrac{x}{3}$. Wenn $V_A$ die vertikale Reaktion am Ursprung ist, dann $T(x)=V_A-\dfrac{x^2}{2}$ und $M(x)=V_Ax-\dfrac{x^3}{6}$, mit Koordinaten in Metern und Moment in Kilonewton-Metern. Eine lineare Last erzeugt dann einen quadratischen Schnitt und einen kubischen Moment.

::struttura{nodi="A,0,0;S,3,0;B,6,0" aste="A-B" vincoli="A,cerniera;B,carrello" carichi="A,B,0,1,6 kN/m" quote="A,S,3 m;S,B,3 m" titolo="Dreieckslast und innerer Schnitt S"}
:::

## Sprünge und einseitige Grenzwerte

::::teorema{#salti-diagrammi titolo="Sprünge in den Diagrammen"}
Betrachten Sie einen inneren Punkt der Koordinaten $a$ mit einer Normalkraft $F_x$ positiv nach rechts, eine Querkraft $P$ positiv nach unten und ein Paar $\mathcal M$ positiv gegen den Uhrzeigersinn. Die Änderung in jedem Querschnitt ergibt sich von links nach rechts
$$
\begin{aligned}
N(a^+)-N(a^-)&=-F_x,\\[6pt]
T(a^+)-T(a^-)&=-P,\\[6pt]
M(a^+)-M(a^-)&=-\mathcal M.
\end{aligned}
$$
Die Symbole $a^-$ und $a^+$ bezeichnen Abschnitte unmittelbar vor und nach dem Last-Anwendungspunkt. Eine Aufwärts-Stütze-Reaktion tritt mit $P<0$ in die zweite Formel ein und erzeugt daher einen Aufwärtssprung in $T$.

:::dimostrazione
Isolieren Sie ein kurzes Element, das Abschnitt $a$ enthält, und betrachten Sie das Kräftegleichgewicht. Seine linke Seite trägt $-N(a^-)$ in axialer und $T(a^-)$ in positiver Querrichtung. Seine rechte Seite trägt $N(a^+)$ und $-T(a^+)$. Da die Länge des Elements auf Null neigt, haben begrenzt verteilte Lasten Null Ergebnis. Nur die konzentrierten Kräfte bleiben erhalten, was den ersten beiden Gleichheiten. Für Momente um Abschnitt $a$ neigen die Kraftmomentarme zu Null. Die drei erhaltenen Terme sind $-M(a^-)$, $M(a^+)$ und $\mathcal M$. Das Moment-Gleichgewicht gibt also die endgültige Gleichheit.
:::
::::

:::esempio{titolo="Kraft und Moment im selben Querschnitt"}
Nehmen wir an, dass links von einer Sektion $T=7\,\mathrm{kN}$ und $M=15\,\mathrm{kN\,m}$. Wenn eine Abwärtskraft von $10\,\mathrm{kN}$ und ein Kräftepaar gegen den Uhrzeigersinn von $6\,\mathrm{kN\,m}$ am Schnitt wirken, wechselt die Querkraft auf $-3\,\mathrm{kN}$ und Moment auf $9\,\mathrm{kN\,m}$. Ohne das Paar würden die beiden einseitigen Grenzen von $M$ $15\,\mathrm{kN\,m}$ gleich sein, obwohl die Hänge auf beiden Seiten entgegengesetzte Vorzeichen haben. Die Punktkraft erzeugt eine Ecke im Momentenverlauf, während das Paar eine Diskontinuität erzeugt.
:::

## Zusammenhänge zwischen den Schnittgrößenverläufen

:::esempio{titolo="Frei aufliegender Balken mit Kraft im Feld"}
Ein $5\,\mathrm{m}$ langer Balken ist an den beiden Enden angebracht und bringt eine Kraft nach unten von $10\,\mathrm{kN}$ zu $2\,\mathrm{m}$ von der linken Stütze. Momente über die erste Auflager zu nehmen, gibt $V_B=4\,\mathrm{kN}$, und vertikales Gleichgewicht gibt $V_A=6\,\mathrm{kN}$. Schneide vor der Punktbelastung. Nur die Reaktion $V_A$ wirkt auf das linke Segment, also $T=6\,\mathrm{kN}$ und $M(x)=6x$, mit $x$ in Metern und Moment in Kilonewtonmetern. Über die Punktlast hinaus ist die Querkraft $-4\,\mathrm{kN}$ und der Moment wird $M(x)=6x-10(x-2)$.

::struttura{nodi="A,0,0;C,2,0;B,5,0" aste="A-B" vincoli="A,cerniera;B,carrello" forze="C,0,-0.95,10 kN" quote="A,C,2 m;C,B,3 m" titolo="Angaben zum einfach gelagerten Balken mit Einzelkraft in C"}

::struttura{nodi="A,0,0;C,2,0;B,5,0" aste="A-B" diagramma="0,0,2,0,6;2,0,5,0,-4" segni=1 titolo="Querkraft in Kilonewton mit einem Sprung um minus 10 in C"}

::struttura{nodi="A,0,0;C,2,0;B,5,0" aste="A-B" diagramma="0,0,2,0,6*s;2,0,5,0,12-4*s" verso=-1 titolo="Biegemoment in Kilonewtonmetern auf der Seite der Zugfasern"}

Im ersten Feld ist die Veränderung des Moments $6\cdot2=12\,\mathrm{kN\,m}$ wert. Im zweiten ist es $-4\cdot3=-12\,\mathrm{kN\,m}$ wert. Von Null bis zur linken Stütze erreicht das Diagramm $12\,\mathrm{kN\,m}$ unter der Last und kehrt zur rechten Stütze zurück. Das positive Moment wird unterhalb der Balkenachse aufgezeichnet, weil die unteren Fasern unter Zug sind. Die Position unterhalb der Achse spiegelt die Plotting-Konvention wider. Die Position unter der Achse ist die grafische Konkordanz des Moments, so dass das Zeichen aus der ausgestreckten Seite und der in der Abbildung gezeigten Skala abgeleitet wird.
:::

:::osservazione{titolo="Globale Koordinate und Feldkoordinate"}
Ein Ausdruck kann die globale Koordinaten $x$ oder eine lokale Koordinaten $s$ verwenden, die von Beginn des Intervalls gemessen werden. Am ersten Punkt des zweiten Intervalls im Beispiel, $x=2\,\mathrm{m}$ und $s=0$. So $M=12-4s$, wenn Meter und Kilonewton-Meter verwendet werden. Der Koeffizient von $s$ entspricht immer noch $T$, während der konstante Term den Moment zu Beginn des Intervalls gibt. Ein Ursprung lokal zu jedem Intervall ist bequem, wenn ein stückweise Diagramm aus bekannten Grenzwerten erstellt wird.
:::

## Extremwerte, Gelenke und Ränder

:::osservazione{#valori-ai-vincoli titolo="Randbedingungen"}
In Abwesenheit eines angewendeten Paares ist der Moment Null am angehefteten oder einfach gelagerten Ende eines Balkens. An einem freien Ende ohne Kraft oder Paar nähern sich alle drei Sektions-Resultanten Null von innen des Balkens. Am festen Ende ist der Moment im Allgemeinen ungleich Null, weil das Auflager ein Paar ausüben kann. Ein ideales inneres Gelenk ermöglicht eine relative Rotation und überträgt eine Kraft mit zwei Komponenten. Wenn kein Paar direkt am Ende eines Stabs, das das Gelenk trifft, handelt, hat dieses Stab null Moment am Gelenk.
:::

:::attenzione{titolo="Zwischenauflager an einem Durchlaufträger"}
Ein Träger in $A$ und $B$ gedrückt weiter über $B$ mit einem Überhang von $2\,\mathrm{m}$. An der Spitze $C$ wirkt eine Kraft $P=10\,\mathrm{kN}$ nach unten. Für einen Schnitt rechts von $B$ neigt der Moment der äußeren Belastungen auf dem Spitzensegment um den Schnitt zu $-20\,\mathrm{kN\,m}$. Da die vertikale Reaktion bei $B$ von einem konzentrierten Paar nicht begleitet wird, hat der Moment von links die gleiche Grenze. Das Loslager bei $B$ ermöglicht eine Rotation relativ zum Boden. Der Balkenquerschnitt ist kontinuierlich und kann somit Moment durch die Stütze übertragen.

::struttura{nodi="A,0,0;B,5,0;C,7,0" aste="A-C" vincoli="A,cerniera;B,carrello" forze="C,0,-1.25,P" quote="A,B,5 m;B,C,2 m" titolo="Durchlaufträger mit mittlerem Loslager und Kraft am Ende des Kragarms"}

::struttura{nodi="A,0,0;B,5,0;C,7,0" aste="A-C" diagramma="0,0,5,0,-4*s;5,0,7,0,-20+10*s" verso=-1 titolo="Biegemoment in Kilonewtonmetern. In B beträgt es minus 20"}
:::

:::osservazione{#estremi-momento titolo="Bestimmung der am stärksten beanspruchten Querschnitte"}
Innerhalb eines regelmäßigen Intervalls kann ein Moment Extremum auftreten, wo $T=0$. Die Scherzeichen auf beiden Seiten unterscheiden ein Maximum, ein Minimum und einen stationären Punkt ohne Extrem. Eine konzentrierte Kraft kann $T$ von positiv auf negativ umschalten, ohne dass der Schnitt im Querschnitt null wert ist. Wenn $M$ dort kontinuierlich ist, hat es immer noch ein lokales Maximum. Bei einem angewendeten Paar berechnen Sie die beiden einseitigen Grenzwerte des Moments separat. Um das Maximum von $\lvert M\rvert$ zu finden, vergleichen Sie die Größen der einseitigen Werte an Intervallgrenzen und die inneren Werte, bei denen sich die Monotonizität ändert.
:::

## Lokale Achsen in Rahmen

:::definizione{#assi-locali titolo="Bezugssystem eines einzelnen Stabs"}
In einem Rahmen können die Stäbe in verschiedene Richtungen zeigen. Nehmen Sie für jedes Stab die lokale Koordinaten $s$ von seinem Startgelenk bis zu seinem Endgelenk. Drehen Sie den Längseinheitsvektor gegen den Uhrzeigersinn um eine Vierteldrehung, um den positiven Quereinheitsvektor zu erhalten. Auf dem Segment, das dem Schnitt vorangeht, wirkt positive $N$ entlang $s$, positive $T$ wirkt gegenüber dem Quereinheitsvektor, und positive $M$ ist gegen den Uhrzeigersinn. Für eine nach oben gerichtete Spalte sind die positiven Quereinheitsvektorpunkte links. Die gleiche vertikale Kraft, die auf einem horizontalen Balken zum Schneiden beiträgt, kann zur Normalspannung im Klemmbrett beitragen.

::struttura{nodi="A,0,0;B,0,3;C,4,3" aste="A-B;B-C" vincoli="A,incastro" forze="C,0,-0.8,P" frecce="0,1,0,2,s_AB;0,1,-0.85,1,y_AB;2,3,3.1,3,s_BC;2,3,2,3.8,y_BC" quote="A,B,3 m;B,C,4 m,-1.25" titolo="Lokale Achsen von Stiel und Riegel eines Kragrahmens"}
:::

:::esempio{titolo="Vertikalkraft in einem Kragrahmen"}
Die Säule $AB$ ist $3\,\mathrm{m}$ hoch und der Balken $BC$ ist $4\,\mathrm{m}$ lang. Bei $C$ wirkt eine Kraft $P=12\,\mathrm{kN}$ nach unten. Orientieren Sie die Stäbe von $A$ bis $B$ und von $B$ bis $C$ und isolieren Sie den Teil über jeden Schnitt hinaus. Im Balken ist die gesamte Kraft quer, also $T=12\,\mathrm{kN}$ und $N=0$. Sein Hebelarm um die Querkraft ist $4-s$, mit $s$ in Metern von $B$. Das Moment ist also $M(s)=-12(4-s)$ in Kilonewton-Metern. In der Säule ist die Kraft völlig axial und wirkt gegen die lokale Richtung, also $N=-12\,\mathrm{kN}$ und $T=0$. Seine Wirkungslinie bleibt ein konstanter horizontaler Abstand von $4\,\mathrm{m}$ von jedem Spaltenabschnitt. So $M=-48\,\mathrm{kN\,m}$ durch dieses Stab.

::struttura{nodi="A,0,0;B,0,3;C,4,3" aste="A-B;B-C" diagramma="0,0,0,3,-48;0,3,4,3,-48+12*s" verso=-1 etichette="0,-0.5," titolo="Biegemoment des Rahmens in Kilonewtonmetern auf den Zugseiten"}

Bei starrem Gelenk $B$ entspricht der Moment am Ende von $AB$ dem Moment am Anfang von $BC$. Die tatsächlichen Momente, die von den beiden Stäben auf dem Gelenk ausgeübt werden, sind entgegengesetzt, weil sie sich auf Endgesichter mit entgegengesetzten Orientierungen beziehen. Die axialen und Schubkomponenten können sich zwischen den Stäben unterscheiden, weil sich ihre lokale Richtung ändert.
:::

## Charakteristische Schnitte in den Diagrammen

:::esempio{titolo="Querschnitt mit größtem Moment bei Teilstreckenlast"}
Betrachten Sie einen einfach gestützten Balken von Länge $8\,\mathrm{m}$. Eine gleichmäßige Belastung von $6\,\mathrm{kN/m}$ wirkt zwischen den Axt $2\,\mathrm{m}$ und $6\,\mathrm{m}$. Sein Ergebnis ist $24\,\mathrm{kN}$ und durch Symmetrie wirkt in der Feldmitte. Das Auflagersreaktionen betragen daher jeweils $12\,\mathrm{kN}$. Vor dem Beginn der Last beträgt die Querkraft $12\,\mathrm{kN}$ und der Moment bei $x=2\,\mathrm{m}$ $24\,\mathrm{kN\,m}$. Unter der Last, lassen $s=x-2$ der Abstand in Metern vom Beginn des belasteten Segments sein. Querkraft und Biegemoment betragen
$$
T(s)=12-6s,
\qquad
M(s)=24+12s-3s^2,
$$
in Kilonewton und Kilonewton-Metern. Die Querkraft geht bei $s=2$ bei der Koordinaten $4\,\mathrm{m}$ durch Null. Es ist positiv vor diesem Abschnitt und negativ nach ihm. Das Moment erreicht somit seinen maximalen Wert von $36\,\mathrm{kN\,m}$. Bei $s=4$ kehrt der Moment auf $M=24\,\mathrm{kN\,m}$ zurück, weil die positiven und negativen Bereiche unter dem Querkraftdiagramm absagen. Es verringert sich dann linear auf die richtige Auflager. An den Grenzen des geladenen Intervalls ändert sich die Belastung und die Querkraft wird kontinuierlich mit einer Steigungsänderung. Der Moment und seine Ableitung bleiben daher an beiden Grenzen kontinuierlich.
:::

:::esempio{titolo="Konstantes Moment bei zwei entgegengesetzten Kräftepaaren"}
Ein $7\,\mathrm{m}$ langer Träger trägt ein Kräftepaar im Uhrzeigersinn von $9\,\mathrm{kN\,m}$ bis $2\,\mathrm{m}$ von der Herkunft und ein Antihistorisches Paar des gleichen Moduls $5\,\mathrm{m}$ von der Herkunft. Die Paare summieren sich auf Null und die Belastung beinhaltet keine resultierende Kraft. Da die beiden Stützen voneinander unterscheiden, sind beide vertikale Reaktionen gleich Null. Die Querkraft verschwindet daher überall. Das Moment ist auf jedem der drei Intervalle konstant, aber sein Wert ändert sich bei jedem Paar. Ab Null am linken Stützpunkt steigt er auf $9\,\mathrm{kN\,m}$ im Uhrzeigersinn und kehrt gegen den Uhrzeigersinn auf Null zurück. Jeder Abschnitt zwischen den Paaren hat den gleichen maximalen Wert von $M$. Das Beispiel zeigt, dass eine Region in jedem Querschnitt mit Nullschere in Biegen sein kann.
:::

## Gleichgewichtskontrollen der Schnittgrößenverläufe

:::osservazione{#controllo-diagrammi titolo="Gleichgewicht des gegenüberliegenden Teils"}
Um einen internen Wert zu überprüfen, berechnen Sie die gleiche Menge, indem Sie das gegenüberliegende Segment isolieren. Betrachten Sie den einfach gestützten Balken der Länge $5\,\mathrm{m}$ mit einer Kraft von $10\,\mathrm{kN}$ im Abstand $2\,\mathrm{m}$ von links. Im Abschnitt bei $3\,\mathrm{m}$ ergibt die Analyse von links $T=6-10=-4\,\mathrm{kN}$ und $M=6\cdot3-10\cdot1=8\,\mathrm{kN\,m}$. Auf der rechten Seite des Querschnitts wirkt nur die Reaktion von $4\,\mathrm{kN}$ nach oben. Die Querkraft ist die negative dieser Kraft, was $-4\,\mathrm{kN}$. Das Biegemoment entspricht dem äußeren Moment des rechten Segments um den Schnitt, der $4\cdot2=8\,\mathrm{kN\,m}$ ist. Diese Prüfung verwendet ein Gleichgewicht mit verschiedenen Kräften und kann Zeichenfehler erkennen verpasst, indem sie Formeln aus der gleichen Gleichung abgeleitet.
:::

:::osservazione{titolo="Kontrolle an einem Innengelenk"}
Für einen Balken mit einem inneren Gelenk kann sein Nullmoment verwendet werden, bevor alle Lagerreaktionen bekannt sind. Wenn das Segment rechts auch eine Stütze am rechten Ende hat, werden bei Momenten über das Gelenk beide übertragenen Kraftkomponenten ausgeschaltet. Dies gibt die richtige Auflager Reaktion. Das vertikale Gleichgewicht gibt dann die vertikale Gelenkkraft, die auf den linken Teil in der entgegengesetzten Richtung wirkt. Danach muss der Moment, der beim Schneiden in der Nähe des Gelenks gefunden wird, auf beiden Seiten auf Null ansteigen. Die Querkraft kann ungleich Null sein, weil das Gelenk vertikale Kraft überträgt. Wenn keine äußere Querkraft am Gelenk wirkt, hat die Querkraft von beiden Seiten dieselbe Grenze. Die übertragene Kraft ist intern, so dass sie im Gleichgewicht eines Segments erscheinen kann, ohne dass ein Sprung in das Gesamtdiagramm entsteht.
:::

:::osservazione{titolo="Lokale Kontrollen und Abschluss des Diagramms"}
Überprüfen Sie in jedem Intervall, ob die Pisten mit der Belastung übereinstimmen. Unter einer positiven Abwärtsbelastung muss die Querkraft abnehmen, und die konstante Querkraft muss einen linearen Moment geben. Bei jeder konzentrierten Last vergleichen Sie die beiden einseitigen Grenzwerte mit der angewendeten Kraft oder dem Paar. Schließlich kann die End-to-End-Änderung des Biegemoments durch Hinzufügen der signierten Bereiche unter $T$ und der Sprünge in $M$ erreicht werden. Dadurch wird das gesamte Diagramm unabhängig von der Überprüfung eines einzelnen Wertes überprüft. Die resultierenden Diagramme liefern die Schnittergebnisse für Spannungsberechnungen und durch Biegemomente für die Suche nach der elastischen Kurve.
:::
