---
titolo: "Kraftvektoren, Momente und äquivalente Kräftesysteme"
sommario: "Kräfte am starren Körper, Berechnung ihres Moments um einen Bezugspunkt und Reduktion von Kräften, Kräftepaaren und Streckenlasten auf ein einfacheres äquivalentes System."
---

## Kräfte und gebundene Vektoren

:::definizione{#vettore-applicato titolo="Angewandter Vektor und Handlungsgeraden"}
Eine auf einen Körper wirkende Kraft ist durch ihren Betrag, ihre Richtung, ihren Richtungssinn und ihren Angriffspunkt bestimmt. Wir stellen sie als **gebundenen Vektor** $(P, \vec{F})$ dar. Dabei ist der Vektor $\vec{F}$ dem Punkt $P$ zugeordnet, dem sogenannten Angriffspunkt. Die **Wirkungslinie** der Kraft verläuft durch $P$ und ist parallel zu $\vec{F}$.

Die Strukturen der Statische sind eben, und es wird der Bezug mit der horizontalen Achse $x$ nach rechts, der vertikalen Achse $y$ nach oben und der Achse $z$ aus dem Blatt verwendet. Eine Kraft von $F$, die den Winkel $\alpha$ mit der Achse $x$ bildet, gegen den Uhrzeigersinn gemessen, hat Komponenten
$$
F_x = F\cos\alpha ,
\qquad
F_y = F\sin\alpha .
$$
Die Kräfte werden in $\mathrm{kN}$ und die Längen in $\mathrm{m}$ gemessen. Eine Kraft von $10\,\mathrm{kN}$ nach rechts gerichtet und geneigt von $30^\circ$ unter der Horizontalen hat $\alpha = -30^\circ$, dann $F_x = 8{,}66\,\mathrm{kN}$ und $F_y = -5\,\mathrm{kN}$.
:::

:::osservazione{#forze-su-un-corpo-rigido titolo="Kräfte auf einem starren Körper"}
Die Körper sind im gesamten Stato skandinavischen Raum starr, d.h. die Entfernungen zwischen ihren Punkten bleiben konstant, und ihre Verschiebungen sind im Vergleich zur Größe der Struktur unerheblich; die Kräfte gelten daher als auf die ursprüngliche Konfiguration angewandt. Zwei gleiche Kräfte wie Vektoren, aber mit unterschiedlichen Wirkungslinien haben unterschiedliche Auswirkungen auf den Körper: Eine vertikale Belastung am äußersten freien Rand eines Kragträgers neigt dazu, sie um die Inkastrophen zu drehen, die mehr als die gleiche Last, die in der Nähe des Inkastros aufgetragen wird. Das Werkzeug, das diesen Unterschied misst, ist das Moment der Kraft, und Sie werden mit dem Theorem auf dem Lauf sehen, dass für einen starren Körper der Punkt der Anwendung zählt nur durch die Handlungsgeraden.
:::

## Moment einer Kraft um einen Bezugspunkt

:::richiamo{titolo="Kreuzprodukt"}
Das Kreuzprodukt $\vec{a} \times \vec{b}$ von zwei Vektoren, die den Winkel $\varphi$ bilden, ist orthogonal zu beiden, hat den Betrag $ab\sin\varphi$ und in Richtung von der rechten Handregel gegeben; es ist null, wenn die Vektoren parallel sind, ist $\vec{b} \times \vec{a} = -\,\vec{a} \times \vec{b}$ wert und ist verteilt in Bezug auf die Summe. Für zwei Luftfahrtunternehmen des Plans $xy$
$$
(a_x\,\hat{\imath} + a_y\,\hat{\jmath}) \times (b_x\,\hat{\imath} + b_y\,\hat{\jmath}) = (a_x b_y - a_y b_x)\,\hat{k} .
$$
Wir beziehen uns auf das Thema Vektoren in der Ebene und im Raum in Linear Algebra.
:::

:::definizione{#momento-di-una-forza titolo="Moment einer Kraft um einen Bezugspunkt"}
Der Moment misst die Tendenz einer Kraft, einen Körper um einen Punkt zu drehen. $(P, \vec{F})$ sei eine Kraft und $O$ sei ein Punkt, das **Bezugspunkt** genannt. Die **Moment** der Kraft ist etwa $O$ der Vektor
$$
\vec{M}_O = \overrightarrow{OP} \times \vec{F} .
$$
Für eine Kraft der Ebene $xy$ ist der Moment senkrecht zur Ebene, $\vec{M}_O = M_O\,\hat{k}$, und aus dem Kreuzprodukt in Komponenten wird es
$$
M_O = (x_P - x_O)\,F_y - (y_P - y_O)\,F_x .
$$
Die Zahl $M_O$ ist positiv, wenn die Kraft dazu neigt, den Körper um $O$ gegen den Uhrzeigersinn und um den negativen zu drehen, wenn sie ihn in Richtung der Uhr drehen will; sie wird in $\mathrm{kN\,m}$ gemessen. Mit $O$ in der Herkunft und Koordinaten in Metern, die Kraft mit $F_x = 6\,\mathrm{kN}$ und $F_y = -8\,\mathrm{kN}$ in $P = (4, 2)$ ist jetzt
$$
M_O = 4 \cdot (-8) - 2 \cdot 6 = -44\,\mathrm{kN\,m} ,
$$
so neigt es dazu, den Körper im Uhrzeigersinn um $O$ zu drehen.
:::

::::teorema{#momento-e-braccio titolo="Moment und Arm"}
$(P, \vec{F})$ sei eine Kraft von der Stärke $F$, und $b$ sei der senkrechte Abstand vom Bezugspunkt $O$ zu seiner Wirkungslinie, den **Hebelarm** genannt. Dann gilt
$$
|M_O| = F\,b ,
$$
und der Moment bleibt derselbe, wenn sich der Anwendungspunkt an einen anderen Punkt der Handlungsgeraden bewegt. Insbesondere für $\vec{F} \neq \vec{0}$ ist der Moment null, wenn und nur, wenn die Handlungsgeraden durch $O$ geht. Das Zeichen wird auf dem Muster gelesen, indem man darauf schaut, dass es in Richtung der Kraft dazu neigt, den Körper um $O$ zu drehen. Die Stärke der Definition des Moments hat eine Intensität von $\sqrt{6^2 + 8^2} = 10\,\mathrm{kN}$, so dass seine Handlungsgeraden $b = \dfrac{44}{10} = 4{,}4\,\mathrm{m}$ von der Herkunft entfernt ist. Für eine vertikale Kraft ist der Arm der horizontale Abstand zwischen dem Pol und der Handlungsgeraden: eine Last von $15\,\mathrm{kN}$ nach unten, bei $3\,\mathrm{m}$ rechts von $O$, ist $-15 \cdot 3 = -45\,\mathrm{kN\,m}$.

::struttura{nodi="O,0,0;P,4,2;H,3.52,2.64" forze="4.9 0.8,0.9,-1.2,F" tratteggi="2.8,3.6 5.5,0;0,0 3.52,2.64" etichette="1.55,1.6,b" punti="0,0;4,2;3.52,2.64" titolo="Der Hebelarm $b$ ist der Abstand des Bezugspunkts $O$ von der Wirkungslinie von $\vec{F}$, gemessen entlang der Senkrechten $OH$"}

:::dimostrazione
$H$ sei der Fuß des Senkrechten von $O$ zur Wirkungslinie, so $|\overrightarrow{OH}| = b$. Der Vektor $\overrightarrow{HP}$ ist parallel zu $\vec{F}$, also $\overrightarrow{HP} \times \vec{F} = \vec{0}$ und
$$
\vec{M}_O = \big( \overrightarrow{OH} + \overrightarrow{HP} \big) \times \vec{F} = \overrightarrow{OH} \times \vec{F} .
$$
Der Vektor $\overrightarrow{OH}$ ist senkrecht zu $\vec{F}$, also ist der Betrag des Produkts $bF$. Der letzte Ausdruck hängt vom Anwendungspunkt nur durch die Aktionsgeraden ab, die $H$; daher ist der Moment für jeden Punkt der Gerade derselbe. Schließlich, wenn $\vec{F} \neq \vec{0}$, das Produkt $bF$ ist null, wenn und nur, wenn $b = 0$, das heißt, wenn $O$ liegt auf der Handlungsgeraden.
:::
::::

## Resultierende, resultierendes Moment und Wechsel des Bezugspunkts

:::definizione{#risultante-e-momento-risultante titolo="Ergebnis und resultierendes Moment"}
Ein **Kräftesystem** ist ein fertiges Kräftesystem von $(P_1, \vec{F}_1), \dots, (P_n, \vec{F}_n)$, das auf den gleichen Körper angewendet wird. Die **resultante Kraft**ist ihre Vektorsumme, und der**resultante Moment** über den Referenzpunkt $O$ ist die Summe ihrer Momente:
$$
\vec{R} = \sum_{i=1}^{n} \vec{F}_i ,
\qquad
\vec{M}_O = \sum_{i=1}^{n} \overrightarrow{OP_i} \times \vec{F}_i .
$$
Das Ergebnis ist ein freier Vektor, da er nur von den Vektoren $\vec{F}_i$ abhängt und nicht von den Anwendungspunkten, sondern vom Pol abhängt. Im Plan werden die drei Skalierungsgrößen $R_x = \sum_i F_{x,i}$, $R_y = \sum_i F_{y,i}$ und $M_O$, die in den Gleichgewichtsbedingungen der Statische erscheinen, berechnet, die im Thema der Lagerreaktionen behandelt werden. Auf einem horizontalen Balken, mit dem Pol im linken äußersten Teil $A$, eine Last von $8\,\mathrm{kN}$ nach unten bei $2\,\mathrm{m}$ von $A$ und eine Kraft von $4\,\mathrm{kN}$ nach oben bei $6\,\mathrm{m}$ von $A$ Schäden
$$
R_y = -8 + 4 = -4\,\mathrm{kN} ,
\qquad
M_A = 2 \cdot (-8) + 6 \cdot 4 = 8\,\mathrm{kN\,m} .
$$
:::

::::teorema{#cambiamento-di-polo titolo="Formel für Polwechsel"}
$O$ und $O'$ seien zwei Bezugspunkte. Für ein Kräftesystem mit resultierendem $\vec{R}$ erfüllt der resultierende Moment
$$
\vec{M}_{O'} = \vec{M}_O + \overrightarrow{O'O} \times \vec{R} ,
$$
die in der Ebene wird
$$
M_{O'} = M_O + (x_O - x_{O'})\,R_y - (y_O - y_{O'})\,R_x .
$$
Note $\vec{R}$ und das Moment im Vergleich zu einem Pol, das Moment im Vergleich zu jedem anderen Pol wird dann ohne Wiederholung der Summe auf alle Kräfte. Wenn $\vec{R} = \vec{0}$, der resultierende Moment ist der gleiche für alle Pole. Für die beiden Lasten auf dem Balken der Definition des Ergebniss, mit $R_y = -4\,\mathrm{kN}$ und $M_A = 8\,\mathrm{kN\,m}$, das Moment im Vergleich zu dem extremen $B$, bei $6\,\mathrm{m}$ von $A$, ist $M_B = 8 + (0 - 6) \cdot (-4) = 32\,\mathrm{kN\,m}$; die direkte Berechnung gibt den gleichen Wert, $(2 - 6) \cdot (-8) = 32\,\mathrm{kN\,m}$, weil die Kraft in $B$ hat keine Zeit.

:::dimostrazione
Für jede Kraft, $\overrightarrow{O'P_i} = \overrightarrow{O'O} + \overrightarrow{OP_i}$. Durch die Verteilungseigenschaft des kreuzseitigen Produkts,
$$
\begin{aligned}
\vec{M}_{O'} &= \sum_i \big( \overrightarrow{O'O} + \overrightarrow{OP_i} \big) \times \vec{F}_i \\[6pt]
&= \overrightarrow{O'O} \times \sum_i \vec{F}_i + \sum_i \overrightarrow{OP_i} \times \vec{F}_i \\[6pt]
&= \overrightarrow{O'O} \times \vec{R} + \vec{M}_O .
\end{aligned}
$$
Die Planarform folgt durch Bewertung des cross product in Komponenten, mit $\overrightarrow{O'O} = (x_O - x_{O'},\; y_O - y_{O'})$.
:::
::::

## Kräftepaare

:::definizione{#coppia titolo="Kräftepaar"}
Ein **Paar**ist ein System mit zwei Kräften $(A, \vec{F})$ und $(B, -\vec{F})$ mit parallelen und getrennten Wirkrechten; der Abstand $d$ zwischen den beiden Geraden ist der**Arm des Drehmoments**. Das Ergebnis eines Paares ist nichts, so dass das Paar neigt dazu, den Körper drehen, ohne es zu rollen. Zwei Kräfte von $5\,\mathrm{kN}$, eine nach unten und eine nach oben, die auf zwei senkrechten, $2\,\mathrm{m}$ entfernten, aufgebracht sind, bilden ein Armpaar $2\,\mathrm{m}$.
:::

::::teorema{#momento-di-una-coppia titolo="Moment eines Paares"}
Der Moment eines Paares ist bei jedem Bezugspunkt gleich und wird von
$$
\vec{M} = \overrightarrow{BA} \times \vec{F} ,
$$
mit Betrag $F d$; in der Ebene ist positiv, wenn das Paar dazu neigt, den Körper gegen den Uhrzeigersinn zu drehen. Ein Paar wird dann vollständig von seinem Moment beschrieben, und in den Zeichnungen wird es mit einem gebogenen Pfeil dargestellt. In den Strukturen wird ein **-Konzentrat** mit $\mathcal{M}$ angegeben, um es von dem Biegemoment $M$ des Arguments über die Eigenschaften der Belastung zu unterscheiden. In einem System von Kräften und Paaren trägt jedes konzentrierte Paar zum Moment der Entstehung mit seinem $\mathcal{M}$ unabhängig vom Pol bei und trägt mit Null zum Ergebnis bei. Die beiden Kräfte von $5\,\mathrm{kN}$ der Definition, mit der Kraft nach unten links und nach oben rechts, bilden ein Zeitpaar von $\mathcal{M} = 5 \cdot 2 = 10\,\mathrm{kN\,m}$, gegen den Uhrzeigersinn.

::struttura{nodi="A,0,0;B,2,0" forze="A,0,-1,F;B,0,1,F" coppie="1 0.6,1,ℳ" quote="A,B,d = 2 m,1.4" tratteggi="0,-1.2 0,1.4;2,-1.2 2,1.4" punti="0,0;2,0" titolo="Kräftepaar mit Hebelarm $d$. Die Resultierende verschwindet und das Moment beträgt bezüglich jedes Punkts $\mathcal{M} = F d$"}

:::dimostrazione
Die resultierende Kraft des Paares ist $\vec{F} - \vec{F} = \vec{0}$, so dass die Änderung-der-Referenz-Punkt-Formel gibt den gleichen Moment über jeden Punkt. Wir nehmen also Momente um $B$. Die Kraft $-\vec{F}$ bei $B$ hat Nullmoment, und die Kraft $\vec{F}$ hat Moment $\overrightarrow{BA} \times \vec{F}$. Mit der Moment-Arm-Formel ist die Größe dieses Moments $F$ mal so weit wie $B$ bis $\vec{F}$, was $F d$ gibt.
:::
::::

## Äquivalente Systeme und Verschieben von Kräften

:::definizione{#sistemi-equivalenti titolo="Systeme für gleichwertige Kräfte"}
Zwei auf den gleichen starren Körper wirkende Kräfte- und Paarsysteme sind **gleichwertig**, wenn sie dieselbe resultierende Kraft und denselben resultierenden Moment um einen Punkt $O$ haben:
$$
\begin{cases}
\vec{R}' = \vec{R} \\[4pt]
\vec{M}'_O = \vec{M}_O
\end{cases}
$$
Im Plan sind die drei gleichen Kletterbilder $R'_x = R_x$, $R'_y = R_y$ und $M'_O = M_O$. Die Gleichungen des Gleichgewichts eines starren Körpers enthalten Kräfte nur durch $\vec{R}$ und $\vec{M}_O$, wie man in dem Argument der Gleichgewichtsbedingungen der statischen Darstellung sieht; deshalb geben zwei gleichwertige Systeme die gleichen Lagerreaktionen, und ein kompliziertes System kann durch ein einfacheres gleichwertiges System ersetzt werden. Zwei Last von $10\,\mathrm{kN}$ nach unten, bei $1\,\mathrm{m}$ und $5\,\mathrm{m}$ nach dem äußersten $A$ eines Balkens, sind gleich einer Last von $20\,\mathrm{kN}$ nach unten bei $3\,\mathrm{m}$ von $A$, da in beiden Fällen $R_y = -20\,\mathrm{kN}$ und $M_A = -60\,\mathrm{kN\,m}$.
:::

::::teorema{#equivalenza-rispetto-a-ogni-polo titolo="Gleichwertigkeit mit jedem Pol"}
Wenn zwei Systeme das gleiche Ergebnis und die gleiche Zeit haben, als sie es mit einem Pol $O$ hatten, dann haben sie denselben Moment als jeder Pol $O'$. Die Gleichwertigkeit hängt also nicht vom Pol ab, mit dem sie auftritt, und der Pol wird so gewählt, dass er die Konten vereinfacht, zum Beispiel an der Stelle, wo eine der Kräften angewendet wird.

:::dimostrazione
Die Anwendung der Formel zur Änderung des Referenzpunkts auf beide Systeme und unter Verwendung von $\vec{R}' = \vec{R}$ und $\vec{M}'_O = \vec{M}_O$ ergibt:
$$
\vec{M}'_{O'} = \vec{M}'_O + \overrightarrow{O'O} \times \vec{R}' = \vec{M}_O + \overrightarrow{O'O} \times \vec{R} = \vec{M}_{O'} .
$$
:::
::::

::::teorema{#scorrimento-e-trasporto titolo="Parallele Kraftführung und -transport"}
$(P, \vec{F})$ sei eine Kraft, die auf einen starren Körper einwirkt.

- **Durchlauf**: Bei jedem Punkt $P'$ der Handlungsgeraden ist die Kraft $(P', \vec{F})$ $(P, \vec{F})$ gleich.
- **Verschieben einer Kraft auf eine parallele Linie**: für jeden Punkt $Q$ entspricht die Kraft $(P, \vec{F})$ einem System, das aus der Kraft $(Q, \vec{F})$ und einem Paar mit Moment besteht
$$
\mathcal{M}_t = \overrightarrow{QP} \times \vec{F} ,
$$
"**Transportpaar**, das das Moment der ursprünglichen Kraft im Vergleich zum Ankunftspunkt $Q$ ist.

Diese Operation bewegt Kräfte an einen ausgewählten Punkt, wie z.B. ein Rahmengelenk oder die Einspannung eines Freischwingers. Eine Kraft von $6\,\mathrm{kN}$ nach unten, die in $P$ bei $2\,\mathrm{m}$ rechts von $Q$ aufgebracht wird, entspricht der gleichen Kraft, die in $Q$ mit dem Drehmoment $\mathcal{M}_t = 2 \cdot (-6) = -12\,\mathrm{kN\,m}$ Stunden angewendet wird.

::struttura{nodi="Q,0,0;P,2,0" aste="Q-P" forze="P,0,-1,F" quote="Q,P,2 m" titolo="Kraft $F = 6\,\mathrm{kN}$ mit Angriffspunkt $P$"}

::struttura{nodi="Q,0,0;P,2,0" aste="Q-P" forze="Q,0,-1,F" coppie="Q,-1,ℳ_t" quote="Q,P,2 m" titolo="Das äquivalente System in $Q$ besteht aus derselben Kraft und dem Versetzungsmoment $\mathcal{M}_t = -12\,\mathrm{kN\,m}$"}

:::dimostrazione
In beiden Fällen beträgt das Ergebnis $\vec{F}$. Im Laufen bleibt der Moment im Vergleich zu jedem Pol für das Theorem auf dem Moment und Arm gleich. Im Transport vergleichen sich die Momente im Vergleich zu $Q$. Die ursprüngliche Kraft hat jetzt $\overrightarrow{QP} \times \vec{F}$; im neuen System hat die in $Q$ aufgebrachte Kraft null und das Drehmoment $\mathcal{M}_t = \overrightarrow{QP} \times \vec{F}$. Die beiden Systeme haben somit das gleiche Ergebnis und sind zum gleichen Moment wie $Q$, also gleichwertig.
:::
::::

:::osservazione{#da-forza-e-coppia-a-una-forza titolo="Von einer Kraft und einem Paar zu einer Kraft"}
Die parallele Verschiebung kann auch umgekehrt werden. Eine Kraft $(Q, \vec{F})$ mit $\vec{F} \neq \vec{0}$ und ein paar Momente $\mathcal{M}$ nur Kraftäquivalent $\vec{F}$ parallel zu sich selbst bewegt $d = \dfrac{|\mathcal{M}|}{F}$, auf der Seite, wenn die Zeit von $\vec{F}$ zu $Q$ hat ein Zeichen von $\mathcal{M}$. Die Stärke der $6\,\mathrm{kN}$ nach unten aufgetragen in $Q$ und das Paar von $-12\,\mathrm{kN\,m}$ sind daher der Kraft von $6\,\mathrm{kN}$ angewendet auf $2\,\mathrm{m}$ rechts von $Q$, wo eine Last nach unten hat Zeit im Vergleich zu $Q$.
:::

## Reduktion eines ebenen Kräftesystems

Durch die Verschieben einer Kraft entlang ihrer Wirkungslinie und die Verschieben auf eine parallele Linie kann jedes planare System durch ein gleichwertiges System ersetzt werden, das höchstens aus einer einzigen Kraft oder einem einzelnen Paar besteht.

::::teorema{#riduzione-sistema-piano titolo="Reduktion eines ebenen Kräftesystems"}
Betrachten Sie ein planares System von Kräften und Paaren mit resultierender Kraft $\vec{R} = (R_x, R_y)$ und Moment $M_O$ über den Ursprung $O$.

- Wenn $\vec{R} \neq \vec{0}$, das System entspricht der einzelnen Kraft $\vec{R}$ an jedem beliebigen Punkt auf der Linie mit Gleichung angewendet
$$
x\,R_y - y\,R_x = M_O ,
$$
das parallel zu $\vec{R}$ Und es heißt: **Wirkungslinie der Resultierenden**; seine Entfernung von $O$ ist $\dfrac{|M_O|}{R}$.
- Wenn $\vec{R} = \vec{0}$ und $M_O \neq 0$, entspricht das System ein paar Momenten $M_O$.
- Wenn $\vec{R} = \vec{0}$ und $M_O = 0$, entspricht das System dem Nullsystem.

Für vertikale Lasten auf einem horizontalen Balken ist $R_x = 0$ zu verwenden, und wenn $R_y \neq 0$ die Wirkgerade des Ergebnises die vertikale Assisse $x = \dfrac{M_O}{R_y}$ ist.

:::dimostrazione
Im ersten Fall wird nach einem Punkt $(x, y)$ gesucht, bei dem die Kraft $\vec{R}$ $M_O$ gegenüber $O$ beträgt. Die Zeit für $\vec{R}$ angewendet in $(x, y)$ ist $x R_y - y R_x$, so sind die gesuchten Punkte die Lösungen der Gleichung $x R_y - y R_x = M_O$. Da $\vec{R} \neq \vec{0}$, die Koeffizienten $R_y$ und $-R_x$ sind nicht beide null, und die Gleichung stellt eine Gerade dar. Der Vektor $(R_x, R_y)$ erfüllt die homogene Gleichung $x R_y - y R_x = 0$, also ist es parallel zur Gerade. Die auf diese Gerade aufgebrachte Kraft $\vec{R}$ hat die gleiche Folge und die gleiche Zeit wie bei $O$ des Systems, also ist sie dem System gleichwertig; für das Theorem auf dem Moment und der Arm $O$ Abstand von der Gerade ist $\dfrac{|M_O|}{R}$. Im zweiten Fall hat ein Momentpaar $M_O$ nichts ergeben und, für das Theorem über den Moment eines Paares, $M_O$ Zeit im Vergleich zu jedem Pol, so ist es dem System gleichwertig. Im dritten Fall hat das System zu einer Null geführt und jetzt nichts mehr.
:::
::::

::::teorema{#teorema-di-varignon titolo="Varignon-Theorie"}
$(P_1, \vec{F}_1), \dots, (P_n, \vec{F}_n)$ seien Kräfte, deren Wirkungslinien alle durch einen Punkt $K$ gehen und $\vec{R}$ ihre Folge sein lassen. Dann für jeden Bezugspunkt $O$,
$$
\overrightarrow{OK} \times \vec{R} = \sum_{i=1}^{n} \overrightarrow{OP_i} \times \vec{F}_i ,
$$
Das in $K$ angewandte Ergebnis ist die Summe der einzelnen Kräftemomente, und das System entspricht dem in $K$ angewendeten Ergebnis. Der am häufigsten verwendete Fall ist eine Kraft, die in die Komponenten $F_x$ und $F_y$ zerlegt wird, die an ihrem Anwendungspunkt angewendet wird; dann ist das Moment der Kraft die Summe der Momente der beiden Komponenten, die jeweils mit ihrem Arm berechnet werden. Für die Kraft mit $F_x = 6\,\mathrm{kN}$ und $F_y = -8\,\mathrm{kN}$ in $P = (4, 2)$ angewendet, hat die Vertikalkomponente Arm $4\,\mathrm{m}$ und $-32\,\mathrm{kN\,m}$, die Horizontalkomponente hat Arm $2\,\mathrm{m}$ und $-12\,\mathrm{kN\,m}$, und die Summe ist der Moment $-44\,\mathrm{kN\,m}$ bereits mit dem Kreuzprodukt berechnet.

:::dimostrazione
Jede Kraft $\vec{F}_i$ kann auf den Punkt $K$ auf ihrer Wirkungslinie rutschen, ohne ihren Moment zu ändern, also $\overrightarrow{OP_i} \times \vec{F}_i = \overrightarrow{OK} \times \vec{F}_i$. Summing über $i$ und mit Verteilungswirkung ergibt $\sum_i \overrightarrow{OK} \times \vec{F}_i = \overrightarrow{OK} \times \vec{R}$.
:::
::::

:::esempio{titolo="Zwei Kräfte und ein Paar auf einer Platte"}
Auf einer Platte wirken die Kraft $F_1 = 10\,\mathrm{kN}$ nach unten, die in $(2, 0)$, die Kraft $F_2 = 6\,\mathrm{kN}$ nach rechts, in $(0, 3)$, und das Gegen-Uhr-Paar $\mathcal{M} = 8\,\mathrm{kN\,m}$ mit Koordinaten in Metern. Die Folge und das Moment der Herkunft sind
$$
R_x = 6\,\mathrm{kN} ,
\qquad
R_y = -10\,\mathrm{kN} ,
\qquad
M_O = 2 \cdot (-10) - 3 \cdot 6 + 8 = -30\,\mathrm{kN\,m} .
$$
Die Wirkungslinie des Ergebnismittels hat die Gleichung $-10x - 6y = -30$ oder $5x + 3y = 15$ und durchschneidet die Achsen bei $(3, 0)$ und $(0, 5)$. Ohne das Paar wäre der Moment $-38\,\mathrm{kN\,m}$ und die Wirkungslinie wäre $5x + 3y = 19$, die durch $K = (2, 3)$ geht, wo die Wirkungslinien $F_1$ und $F_2$ aufeinandertreffen, wie es von **Varignons Satz** gefordert wird. Mit dem Drehmoment bewegt sich die Gerade parallel zu sich selbst von der Entfernung $\dfrac{8}{\sqrt{6^2 + 10^2}} = 0{,}69\,\mathrm{m}$.

::struttura{poligoni="0,0 4,0 4,3 0,3" nodi="O,0,0;K,2,3" forze="2 -1.25,0,-1.25,F_1;0 3,1.2,0,F_2" coppie="3 1.5,1,ℳ" tratteggi="2,-1.4 2,4.2;-1.4,3 4.6,3;-0.6,6 4.2,-2" reazioni="3 0,0.75,-1.25,R" punti="2,3;3,0" titolo="Kräfte $F_1$ und $F_2$, Moment $\mathcal{M}$ und in der zweiten Farbe die Resultierende auf der Geraden $5x + 3y = 15$"}

:::

## Parallele Kräfte

::::teorema{#centro-forze-parallele titolo="Mittelpunkt paralleler Kräfte"}
Betrachten Sie die parallelen Kräfte $\vec{F}_i = F_i\,\hat{u}$, die an den Punkten $P_i = (x_i, y_i)$ angewendet werden, wobei $\hat{u}$ ein gemeinsamer Einheitsvektor ist und $F_i$ ein signierter Skalar ist, positiv, wenn die Kraft in Richtung $\hat{u}$ zeigt. Wenn $\sum_i F_i \neq 0$, das System entspricht seinem Ergebnis $\big( \sum_i F_i \big)\,\hat{u}$, die im **Zentrum der parallelen Kräfte** $C$, deren Koordinaten sind
$$
x_C = \frac{\sum_i F_i\,x_i}{\sum_i F_i} ,
\qquad
y_C = \frac{\sum_i F_i\,y_i}{\sum_i F_i} .
$$
Absatz $C$ hängt von der Intensität und den Anwendungspunkten ab und hängt nicht von der Richtung $\hat{u}$ ab: Wenn alle Kräfte im gleichen Winkel um ihre Anwendungspunkte drehen, dreht sich die Wirkrichtung der resultierenden Kraft um $C$. Drei vertikale Lasten von $10$, $20$ und $30\,\mathrm{kN}$ nach unten, die bei $1$, $4$ und $6\,\mathrm{m}$ vom äußersten $A$ eines Balkens aufgebracht wurden, führten zu $60\,\mathrm{kN}$ nach unten, wobei die Achsgerade für
$$
x_C = \frac{10 \cdot 1 + 20 \cdot 4 + 30 \cdot 6}{60} = 4{,}5\,\mathrm{m} .
$$
Bei derselben Berechnung sind der Schwerpunkt eines Körpers als Gewichtszentrum seiner Teile und die Wirkgeraden des Ergebniss einer verteilten Last zu finden; für den Schwerpunkt wird auf die Geometrie der Massen verwiesen.

::struttura{nodi="A,0,0;B,7,0;C,4.5,0" aste="A-B" forze="1 0,0,-0.6,10 kN;4 0,0,-1.2,20 kN;6 0,0,-1.8,30 kN" reazioni="4.5 -1.9,0,-1.6,60 kN" quote="A,4.5 0,4.5 m,2.4" punti="4.5,0" titolo="Drei parallele Lasten und in der zweiten Farbe ihre Resultierende im Kraftmittelpunkt $C$"}

:::dimostrazione
Das Ergebnis ist $\sum_i F_i\,\hat{u}$. Setze $R = \sum_i F_i$ und lass $C$ der Punkt sein, der $\overrightarrow{OC} = \dfrac{1}{R}\sum_i F_i\,\overrightarrow{OP_i}$ zufriedenstellt, mit den Koordinaten, die in der Aussage angegeben sind. Durch die Verteilung des kreuzseitigen Produkts ist der Moment um den Ursprung $O$
$$
\begin{aligned}
\vec{M}_O &= \sum_i \overrightarrow{OP_i} \times F_i\,\hat{u} = \Big( \sum_i F_i\,\overrightarrow{OP_i} \Big) \times \hat{u} \\[6pt]
&= R\,\overrightarrow{OC} \times \hat{u} = \overrightarrow{OC} \times R\,\hat{u} .
\end{aligned}
$$
Der sich daraus ergebende Effekt bei $C$ hat also den gleichen Moment etwa $O$ wie das System und ist ihm gleichgestellt. Die Definition von $C$ beinhaltet nicht $\hat{u}$, also ist der Punkt unabhängig von der Richtung der Kräfte.
:::
::::

:::osservazione{#forze-parallele-a-risultante-nulla titolo="Parallele Kräfte mit resultierenden Null"}
Wenn $\sum_i F_i = 0$, die Formeln für das Zentrum sind undefiniert, weil der Nenner verschwindet. Die resultierende Kraft ist dann Null und durch den Reduktionssatz für planare Systeme ist das System entweder einem Paar oder dem Nullsystem gleichgestellt. Das einfachste Beispiel ist ein Paar, das aus zwei parallelen Gegenkräften besteht, die auf verschiedene Linien wirken.
:::

## Kräftesysteme im Gleichgewicht

:::definizione{#sistema-equilibrato titolo="System im Gleichgewicht"}
Ein Kraft- und Drehmomentsystem ist **ausgewogen**, wenn es dem Nullsystem gleichwertig ist, d. h. wenn
$$
\begin{cases}
\vec{R} = \vec{0} \\[4pt]
\vec{M}_O = \vec{0}
\end{cases}
$$
für einen Pol $O$ und damit für die Formel der Poländerung, für jeden Pol. Die Bedingungen in der Ebene sind die drei Skalierungsgleichungen $R_x = 0$, $R_y = 0$ und $M_O = 0$. Ein fester, starrer Körper bleibt im Gleichgewicht, wenn und nur wenn das System aller Kräfte, die auf ihn wirken, einschließlich der Reaktionen der Bindungen, ausgewogen ist; es ist der Inhalt der Gleichgewichtsbedingungen der statischen, im Thema über die Lagerreaktionen behandelten. Zwei Kräfte bilden ein ausgewogenes System, wenn und nur, wenn sie entgegengesetzt sind und dieselbe Wirkungslinie haben. Tatsächlich sagt die Bedingung $\vec{R} = \vec{0}$, dass sie entgegengesetzt sind, und dann bilden sie ein Paar oder stehen auf der gleichen Geraden, und das Moment ist nur im zweiten Fall null.
:::

::::teorema{#tre-forze-in-equilibrio titolo="Drei Kräfte im Gleichgewicht"}
Ein System von drei nicht-null-Kraften des Plans sei ausgewogen, und die Wirkungslinien zweierer sind in Ziffer $K$ zu finden. Dann geht auch die Handlungsgeraden der dritten Kraft durch $K$. Das Theorem gibt die Richtung einer unbekannten Kraft, die an einem bekannten Punkt angewendet wird, wenn die Wirkungslinien der beiden anderen bekannt sind. Zum Beispiel, eine Last von $12\,\mathrm{kN}$ nach unten in $(2, 0)$ angewendet, eine Kraft in $B = (6, 0)$ mit geneigter Wirkgerade von $45^\circ$, $y = 6 - x$ angewendet und eine Kraft in $A = (0, 0)$ angewendet werden, sind nur im Gleichgewicht, wenn die Kraft in $A$ ist auf der Gerade, die $A$ mit $K = (2, 4)$; die Gleichungen $R_x = 0$ und $R_y = 0$ dann geben $8{,}94\,\mathrm{kN}$ für Kraft in $A$ und $5{,}66\,\mathrm{kN}$ für Kraft in $B$ gerichtet.

:::dimostrazione
Das System ist ausgewogen, also ist sein Moment im Vergleich zu $K$ null. Die ersten beiden Kräfte sind jetzt null gegenüber $K$, weil ihre Wirkungslinien $K$ betragen, also ist auch die dritte Kraft null gegenüber $K$. Die dritte Kraft ist nichts, also für das Theorem über den Moment und der Arm seine Handlungsgerade geht durch $K$.
:::
::::

## Streckenlasten

:::definizione{#carico-distribuito titolo="Streckenlast"}
Eine **verteilte Last** ist eine Kraft, die kontinuierlich über einen Balkenabschnitt verteilt wird. Es wird mit seiner Stärke $q(x)$ beschrieben, Kraft pro Längeneinheit, gemessen in $\mathrm{kN/m}$ und positiv nach unten; auf dem Längenabschnitt $dx$ in der Assisse $x$ wirkt die vertikale Kraft $q(x)\,dx$. Das **Ladediagramm** ist die Region zwischen der Achse des Balkens und dem Diagramm von $q$. Das Gewicht eines homogenen Balkens ist eine gleichmäßige Belastung, während der Wasserschub auf eine Wand linear mit der Tiefe wächst und eine dreieckige Belastung erzeugt. Eine verteilte Last ist ein System unendlicher paralleler Kräfte, und ihre Folge ist die Mitte der parallelen Kräfte, indem sie die Summen durch Vollkorn ersetzt.
:::

:::richiamo{titolo="Begriffsbestimmung für ’Integral’"}
Für eine $f$ laufende Funktion auf $[a, b]$ ist die Integral $\displaystyle\int_a^b f(x)\,dx$ die Obergrenze der Summen $\sum_k f(x_k)\,\Delta x_k$, wenn die maximale Breite der $\Delta x_k$-Bereiche auf Null liegt; für $f \geq 0$ ist die Fläche der Region zwischen dem Diagramm und der Achse $x$. Wenn $F$ eine primitive $f$, ist es $\displaystyle\int_a^b f(x)\,dx = F(b) - F(a)$. Siehe auch das Argument zur vollständigen Berechnung der Analyse 1.
:::

::::teorema{#risultante-carico-distribuito titolo="Ergebnis einer verteilten Last"}
$q(x) \geq 0$ eine kontinuierliche oder stückweise kontinuierliche Belastung auf das Intervall $a \leq x \leq b$ eines horizontalen Balkens sein. Es entspricht einer vertikalen Abwärtskraft von
$$
Q = \int_a^b q(x)\,dx ,
$$
gleich dem Bereich des Lastdiagramms, mit einer vertikalen Wirkungslinie bei horizontaler Koordinaten
$$
x_Q = \frac{1}{Q}\int_a^b x\,q(x)\,dx ,
$$
die horizontale Koordinaten des Schwerpunkts des Lastdiagramms ist. Verteilte Lasten können daher durch ihre resultierenden Kräfte in die Gleichgewichtsgleichungen als konzentrierte Kräfte eintreten.

:::dimostrazione
Die Kraft $[a, b]$ wird in Intervalle der Breite $\Delta x_k$ geteilt und die Last in jedem Intervall durch eine Kraft $q(x_k)\,\Delta x_k$ ersetzt, die in diesem Intervall an einem Punkt $x_k$ wirkt. Die Kräfte sind vertikal, so dass die Formel der Parallelkräfte eine Folge von $\sum_k q(x_k)\,\Delta x_k$ mit seiner Wirkungslinie an der horizontalen Koordinaten
$$
\frac{\sum_k x_k\,q(x_k)\,\Delta x_k}{\sum_k q(x_k)\,\Delta x_k} .
$$
Wenn die Bandbreite der Intervalle auf Null ansteigt, neigen die beiden Beträge zu den vollen Beträgen des gemeldeten Betrags. Im Lastdiagramm hat der Grundstreifen $dx$ und die Höhe $q(x)$ eine Fläche von $q(x)\,dx$ und einen Schwerpunkt von $x$; daher ist $\displaystyle\int_a^b x\,q(x)\,dx$ der statische Moment des Diagramms im Vergleich zur Achse $y$ und $x_Q$ die Abszisse ihres Schwerpunkts, wie man in der Geometrie der Massen sieht.
:::
::::

::::teorema{#carichi-notevoli titolo="Uniforme, dreieckige und trapezförmige Lasten"}
$L$ sei die Länge des belasteten Segments und $x$ werde vom linken Ende gemessen.

- Last **uniform** $q$: $Q = qL$, mit $x_Q = \dfrac{L}{2}$.
- **Dreieckige** Last, Null am linken Ende und $q_0$ am rechten Ende: $Q = \dfrac{q_0 L}{2}$, mit $x_Q = \dfrac{2L}{3}$, ein Drittel der Segmentlänge vom Ende der maximalen Last.
- **Trapezförmige** Last, gleich $q_1$ am linken und $q_2$ am rechten Ende:
$$
Q = \frac{(q_1 + q_2)\,L}{2} ,
\qquad
x_Q = \frac{(q_1 + 2q_2)\,L}{3\,(q_1 + q_2)} .
$$

Die Trapezlast kann auch in einer gleichmäßigen Last von $q_1$ und einer Dreieckslast von $0$ bis $q_2 - q_1$ zerlegt werden und die beiden resultierenden Laststücke separat verwenden. Mit $q_1 = 2\,\mathrm{kN/m}$, $q_2 = 8\,\mathrm{kN/m}$ und $L = 6\,\mathrm{m}$ gibt der einheitliche Teil $12\,\mathrm{kN}$ zu $3\,\mathrm{m}$ und der dreieckige Teil $18\,\mathrm{kN}$ zu $4\,\mathrm{m}$; die Formel gibt $Q = 30\,\mathrm{kN}$ mit
$$
x_Q = \frac{(2 + 16) \cdot 6}{3 \cdot 10} = 3{,}6\,\mathrm{m} ,
$$
Das ist der Mittelpunkt der beiden Kräfte, $\dfrac{12 \cdot 3 + 18 \cdot 4}{30} = 3{,}6\,\mathrm{m}$.

::struttura{nodi="A,0,0;B,6,0" aste="A-B" carichi="A,B,0,1.2,q_0" reazioni="4 1.35,0,-1.3,Q" quote="A,4 0,4 m,0.9;4 0,B,2 m,0.9" riferimento=0 titolo="Dreieckslast auf $L = 6\,\mathrm{m}$. Die Resultierende $Q = \dfrac{q_0 L}{2}$ verläuft im Abstand $4\,\mathrm{m}$ vom unbelasteten Ende"}

::struttura{nodi="A,0,0;B,6,0" aste="A-B" carichi="A,B,0.3,1.2,q" reazioni="3.6 1.35,0,-1.3,Q" quote="A,3.6 0,3.6 m,0.9" riferimento=0 titolo="Trapezlast von $2$ bis $8\,\mathrm{kN/m}$ auf $6\,\mathrm{m}$. Die Resultierende $Q = 30\,\mathrm{kN}$ hat den Abstand $3{,}6\,\mathrm{m}$ von $A$"}

:::dimostrazione
Die Trapezlast beträgt $q(x) = q_1 + (q_2 - q_1)\,\dfrac{x}{L}$ und enthält die beiden anderen als Sonderfälle, $q_1 = q_2 = q$ und $q_1 = 0$, $q_2 = q_0$. Für das Ergebnis einer verteilten Last
$$
Q = \int_0^L \Big( q_1 + (q_2 - q_1)\,\frac{x}{L} \Big)\,dx = q_1 L + (q_2 - q_1)\,\frac{L}{2} = \frac{(q_1 + q_2)\,L}{2} ,
$$
$$
\int_0^L x\,q(x)\,dx = q_1\,\frac{L^2}{2} + (q_2 - q_1)\,\frac{L^2}{3} = \frac{(q_1 + 2q_2)\,L^2}{6} ,
$$
und die Division der zweiten Vollkorn durch $Q$ ergibt $x_Q$. Mit $q_1 = q_2$ befindet sich $x_Q = \dfrac{L}{2}$; mit $q_1 = 0$ befinden sich $Q = \dfrac{q_2 L}{2}$ und $x_Q = \dfrac{2L}{3}$.
:::
::::

:::osservazione{#carichi-su-asta-inclinata titolo="Auf eine geneigte Stange laden"}
Für ein geneigtes Glied der Länge $\ell$ und der horizontalen Projektion $a$ kann eine gleichmäßige vertikale Last auf zwei Arten angegeben werden. Das Eigengewicht wird pro Stück Stablänge, $q_s$, angegeben und hat das Ergebnis $q_s\,\ell$. Die Schneelast wird pro Längeneinheit der horizontalen Projektion, $q$, angegeben und hat zu $q\,a$ geführt. In beiden Fällen ist das Ergebnis vertikal und geht durch den Mittelpunkt des Stabs. Für eine $5\,\mathrm{m}$-lange Stange mit einer horizontalen Projektion von $4\,\mathrm{m}$, hat ein Eigengewicht von $2\,\mathrm{kN/m}$ zu $10\,\mathrm{kN}$ geführt, während eine Schneelast von $2\,\mathrm{kN/m}$ zu $8\,\mathrm{kN}$ führte. Eine gleichmäßige Belastung $p$ senkrecht zur Stange, wie der Winddruck, führte zu $p\,\ell$ senkrecht zur Stange, die am Mittelpunkt aufgebracht wurde.

::struttura{nodi="A,0,0;B,4,3" aste="A-B" carichi="A,B,0.6,0.6,q_s" reazioni="2 1.5,0,-1.3,q_s ℓ" quote="A,4 0,a = 4 m,0.5;A,B,ℓ = 5 m,-0.9" titolo="Eigengewicht $q_s$ entlang eines geneigten Stabs. Die Resultierende $q_s\,\ell$ wirkt vertikal durch den Mittelpunkt"}

:::

:::attenzione
Die Ersetzung einer Last durch ihre Folge bleibt die Lagerreaktionen unverändert und verändert die Bemühungen innerhalb des Balkens. Ein leuchtender Träger $4\,\mathrm{m}$, der mit $q = 5\,\mathrm{kN/m}$ auf das gesamte Licht oder mit dem Ergebnis von $20\,\mathrm{kN}$ in der Mitte geladen wird, hat in beiden Fällen Reaktionen von $10\,\mathrm{kN}$ in den Halterungen; das Biegemoment in der Mitte ist $10\,\mathrm{kN\,m}$ mit verteilter Last und $20\,\mathrm{kN\,m}$ mit konzentrierter Kraft. Die Last ersetzt sich dann durch ihre Folge in den Gleichungen des Gleichgewichts eines Körpers oder eines Körperteils, der den gesamten geladenen Abschnitt enthält; für einen Teil, der nur einen Teil davon enthält, wird das Ergebnis dieses Abschnitts verwendet, wie im Argument über die Eigenschaften der Belastung zu sehen ist.
:::
