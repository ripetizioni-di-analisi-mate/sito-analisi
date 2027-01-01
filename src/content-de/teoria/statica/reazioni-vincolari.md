---
titolo: "Gleichgewichtsbedingungen und Lagerreaktionen"
sommario: "Gleichgewichtsbedingungen für starre Scheiben, Wahl der Gleichungen und Bezugspunkte, Freikörperbild und Lagerkräfte bei einfach gelagerten Balken, Kragträgern, Balken mit Kragarmen, geneigten Lagern und geknickten Balken."
---

## Gleichgewichtsbedingungen der Statik

Auf ein Tragwerk wirken die vorgegebenen Lasten und die zunächst unbekannten Auflagerreaktionen. Die Gleichgewichtsbedingungen der Statik verknüpfen beide und ermöglichen es, die Auflagerreaktionen zu berechnen.

:::richiamo{titolo="Wechsel des Bezugspunkts"}
Betrachten Sie ein Kräftesystem $\vec{F}_i$, das bei den Punkten $P_i$ mit dem Ergebnis $\vec{R} = \sum_i \vec{F}_i$ wirkt. Die daraus resultierenden Momente um zwei Punkte $O$ und $O'$ sind durch
$$
\vec{M}_{O'} = \vec{M}_O + (O - O') \times \vec{R} .
$$
Siehe Kapitel über angewandte Vektoren, Momente und gleichwertige Kräftesysteme.
:::

:::richiamo{titolo="Gleichgewichtsbedingungen der Dynamik"}
Für ein System von Teilchen mit Gesamtmasse $m$ und Schwerpunkt $G$, deren innere Kräfte paarweise entlang der Linien wirken, die die Partikel verbinden,
$$
m\,\vec{a}_G = \vec{R}^{(e)} ,
\qquad
\frac{d\vec{L}_G}{dt} = \vec{M}_G^{(e)} ,
$$
wobei $\vec{L}_G$ der Drehimpuls um $G$ ist und der Superskript $(e)$ nur äußere Kräfte bezeichnet. Für einen starren Körper in planerer Bewegung, $\vec{L}_G = I_G\,\vec{\omega}$, wobei $I_G > 0$ sein Massenmoment der Trägheit um die Achse durch $G$ senkrecht zur Ebene ist. Siehe das Kapitel über die starre Körperdynamik in der Physik 1.
:::

::::teorema{#equazioni-cardinali titolo="Gleichgewichtsbedingungen der Statik"}
Sowohl ein steifer Körper zunächst in der Stille, unterliegt äußeren Kräften (Aufgaben und Reaktionen der Bindungen) aus $\vec{R}$ und resultierenden Moment $\vec{M}_O$ im Vergleich zu einem Pol $O$. Der Körper bleibt im Gleichgewicht, wenn und nur wenn
$$
\begin{cases}
\vec{R} = \vec{0} \\[4pt]
\vec{M}_O = \vec{0}
\end{cases}
$$
Für einen in der eigenen Ebene $xy$ belasteten Plankörper hat die resultierende Kraft nur die Komponenten $R_x$ und $R_y$, und der Moment hat nur einen Bestandteil entlang $z$, positiv gegen den Uhrzeigersinn. Das System reduziert daher auf drei **skalare Gleichgewichtsgleichungen**:
$$
\begin{cases}
\sum F_x = 0 \\[4pt]
\sum F_y = 0 \\[4pt]
\sum M_O = 0
\end{cases}
$$
Das heißt horizontale Übertragung, vertikale Übertragung und Rotation um $O$. Die Gleichungen sind in den Kräften linear, daher bilden drei unbekannte Reaktionen ein lineares System von drei Gleichungen in drei Unbekannten. Für einen $L$ langen Balken, der auf den Extremen $A$ und $B$ ruht und von einer vertikalen Kraft $F$ in eine Feldmitte geladen wird, gibt die Drehung um $A$ $V_B\,L - F\,\dfrac{L}{2} = 0$, dann $V_B = \dfrac{F}{2}$ und die vertikale Übertragung gibt $V_A = F - V_B = \dfrac{F}{2}$.

:::dimostrazione
Die inneren Kräfte brechen paarweise ab, also hängt das Gleichgewicht nur von den äußeren Kräften ab.

Seien Sie der Körper ruhig. Dann gilt $\vec{a}_G = \vec{0}$ und $\vec{L}_G = \vec{0}$ zu jeder Zeit, also auch $\dfrac{d\vec{L}_G}{dt} = \vec{0}$, und für die Gleichgewichtsbedingungen der Dynamik $\vec{R} = \vec{0}$ und $\vec{M}_G = \vec{0}$. Für die Änderung von Pol $\vec{M}_O = \vec{M}_G + (G - O) \times \vec{R} = \vec{0}$.

Umgekehrt sind es $\vec{R} = \vec{0}$ und $\vec{M}_O = \vec{0}$. Für die Änderung von Pol $\vec{M}_G = \vec{M}_O + (O - G) \times \vec{R} = \vec{0}$. Von der ersten Kardinalgleichung $\vec{a}_G = \vec{0}$; da $G$ zunächst still steht, bleibt er still. Nach dem zweiten $\vec{L}_G$ ist es konstant, und im ersten Moment ist es null, weil der Körper in Ruhe ist; so $I_G\,\vec{\omega} = \vec{0}$ zu jeder Zeit und, da $I_G > 0$, $\vec{\omega} = \vec{0}$. Die Geschwindigkeit eines Punkts $P$ des starren Körpers ist $\vec{v}_P = \vec{v}_G + \vec{\omega} \times (P - G)$, also haben alle Punkte nichts Geschwindigkeit und der Körper bleibt ruhig.
:::
::::

:::osservazione{#indipendenza-dal-polo titolo="Freie Polwahl"}
Wenn $\vec{R} = \vec{0}$, die Änderung des Referenzpunkts Formel ergibt $\vec{M}_{O'} = \vec{M}_O$ für jeden Punkt $O'$. Die Momentbalance kann daher über jeden Punkt in der Ebene geschrieben werden, auch außerhalb des Körpers. Die Lösung ist die gleiche, aber die Wahl bestimmt, wie viele Unbekannte in der Gleichung erscheinen. Für den einfach gestützten Balken wirken die Reaktionen $H_A$ und $V_A$ durch $A$ und fallen somit aus der Momentenbalance etwa $A$.
:::

## Äquivalente Formen der Gleichgewichtsbedingungen

Die beiden Kraft-Gleichungen können durch Moment-Gleichungen über verschiedene Punkte ersetzt werden.

::::teorema{#forme-equivalenti titolo="Äquivalente Formen der Gleichgewichtsbedingungen"}
Ein flaches Kräftesystem hat zu Null geführt und ist nur dann erfüllt, wenn eines der drei folgenden Systeme erfüllt ist:

- zwei Kraft-Gleichungen entlang nichtparalleler Richtungen und ein Moment-Gleichgewicht um einen beliebigen Punkt;
- Kraftausgleich in Richtung $r$ und zwei Momentausgleiche in Richtung $A$ und $B$, wobei die Linie $AB$ nicht senkrecht zu $r$ liegt;
- Drei-Moment-Gleichungen von etwa drei nicht-kollinearen Punkten $A$, $B$ und $C$:
$$
\begin{cases}
\sum M_A = 0 \\[4pt]
\sum M_B = 0 \\[4pt]
\sum M_C = 0
\end{cases}
$$

Mit mehr als einem Moment Gleichgewicht macht es möglich, die Moment-Zentren so wählen, dass jede Gleichung enthält eine einzige unbekannte. Für den einfach gestützten Balken mit vertikaler Mittelspannung $F$ enthält die Momentenwaage etwa $A$ nur $V_B$ und die Momentenwaage etwa $B$ nur $V_A$.

:::dimostrazione
Zwei Moment-Balancen, zusammen mit der Änderung-der-Referenz-Punkt-Formel, erfordern die resultierende Kraft parallel zur Linie, die die Moment-Zentren verbindet.

Die Bedingungen sind notwendig, weil, wenn $\vec{R} = \vec{0}$ und $\vec{M}_O = \vec{0}$, alle Komponenten von $\vec{R}$ verschwinden und durch die freie Wahl des Bezugspunkts, so tun die Momente über jeden Punkt.

Im ersten Fall sind die Komponenten von $\vec{R}$ in zwei nichtparallelen Richtungen Null, was $\vec{R} = \vec{0}$ ergibt, und der Moment um den gewählten Punkt ist Null.

Im zweiten Fall gibt der Polwechsel $\vec{M}_B = \vec{M}_A + (A - B) \times \vec{R}$. Da $\vec{M}_A = \vec{M}_B = \vec{0}$ $(A - B) \times \vec{R} = \vec{0}$ ergibt, ist $\vec{R}$ nichts oder parallel zur Linie $AB$. Die Komponente von $\vec{R}$ Länge $r$ ist nichts, d.h. $\vec{R}$ ist nichts oder senkrecht zu $r$. Ein Ergebnis wäre dann parallel zu $AB$ und senkrecht zu $r$, gegen die Voraussetzung, daher $\vec{R} = \vec{0}$, und $\vec{M}_A = \vec{0}$.

Im dritten Fall, wie im zweiten, benötigt $\vec{M}_A = \vec{M}_B = \vec{0}$ $\vec{R}$ Null oder parallel zu $AB$, und $\vec{M}_A = \vec{M}_C = \vec{0}$ verlangt, dass es Null oder parallel zu $AC$ ist. Da die drei Punkte nicht kollinear sind, sind die Linien $AB$ und $AC$ nicht parallel, also $\vec{R} = \vec{0}$.
:::
::::

## Lagerreaktionen und Freikörperbild

:::definizione{#reazione-vincolare titolo="Lagerreaktion"}
Eine Bindung verhindert bestimmte Bewegungen des Körpers, auf den sie angewendet wird; um sie zu verhindern, übt sie eine Kraft oder ein Paar auf den Körper aus, das als "Privat" bezeichnet wird **Lagerreaktion**. Es wird angenommen, dass die Bindungen *rein*, d.h. frei von Reibung, und *bilaterale* sind, d.h. sie können die Bewegung in beiden Versen verhindern; die Körper sind starr und die unendlichen Bewegungen. Bei diesen Annahmen übt eine Bindung eine Kraftkomponente entlang jeder Übertragungsrichtung aus, die sie verhindert, und ein Drehmoment, wenn es die Rotation verhindert. Die Anzahl der unbekannten Komponenten ist die *Multiplikarität* der Bindung. Ein Loslager auf einer horizontalen Ebene verhindert nur die vertikale Verschiebung des gebundenen Punktes, also übt er nur eine vertikale Kraft aus.
:::

:::richiamo{#reazioni-dei-vincoli titolo="Reaktionen externer Zwänge"}
- **Loslager** (Schwingungsstütze): normale Kraft auf der Gleitebene, die durch den gebundenen Punkt hindurchgeht; eine Unbekannte, $R_B$ oder $V_B$ wenn die Ebene horizontal ist.
- **Pendolo** (Knie an den Extremen): direkte Kraft entlang der Achse der Pendelstab; eine Unbekannte.
- **Pin**: eine Kraft in beliebiger Richtung durch den Stützpunkt, mit zwei unbekannten Komponenten $H_A$ und $V_A$.
- **Doppelpendel** (zwei parallele Bielle): Kraft parallel zu den Bielle, mit beliebiger Handlungsgeraden, gleich einer Kraft an der gebundenen Stelle plus einem Paar; zwei Unbekannte.
- **Incastro**: Richtungs- und Wirkrichtungsstärke, gleich einer Kraft an der gebundenen Stelle plus einem Drehmoment; drei Unbekannte, $H_A$, $V_A$ und $M_A$.

Die Unterstützungen sind im Kapitel über Bindungen und kinematische Analyse eingeordnet.

:::

:::definizione{#diagramma-di-corpo-libero titolo="Freikörperdiagramm"}
Das **Freikörperdiagramm** ist das Körperdesign, in dem jede Bindung durch ihre Reaktionen ersetzt wird und alle Lasten erscheinen. Zeichne die Reaktionen in die angenommen positive Richtung: $H$ nach rechts, $V$ nach oben, $M_A$ gegen den Uhrzeigersinn und $R_B$ in die gewählte Richtung entlang seiner Wirkungslinie. Der Körper ist jetzt frei von Stützen, so dass die Gleichgewichtsgleichungen gelten für die Kräfte gezeigt. Verteilte Lasten können durch ihre resultierenden Stoffe ersetzt werden.

::struttura{nodi="A,0,0;B,6,0" aste="A-B" reazioni="A,1.3,0,H_A;A,0,1.3,V_A;B,0,1.3,V_B" forze="3 0,0,-1.5,qL" quote="A,3 0,3 m;3 0,B,3 m" titolo="Freikörperbild eines einfach gelagerten Balkens der Länge $6\,\mathrm{m}$ mit Gleichlast $q$. Ihre Resultierende $qL$ greift in der Mitte an"}
:::

## Wahl der Gleichungen und Bezugspunkte

:::osservazione{#scelta-dei-poli titolo="Eine Unwissenheit für Gleichung"}
Die drei Gleichungen können als ein beliebiges System gelöst werden, aber mit einer geeigneten Wahl der Gleichungen und der Pole enthält jede eine einzige Unbekannte.

- Nur die dritte unbekannte Reaktion erscheint in einem Moment Gleichgewicht um die Schnittmenge der Wirkungslinien der anderen beiden. Beide Komponenten einer Pin-Reaktion passieren den Pin, also nehmen Sie Momente über diesen Punkt.
- Nur die dritte unbekannte Reaktion tritt in einem Kräftegleichgewicht senkrecht zu zwei parallelen unbekannten Reaktionen auf. Bei zwei vertikalen Reaktionen waagerecht Kraftbalance verwenden.

Lösen Sie zunächst eine Gleichung, die eine unbekannte enthält, und ersetzen Sie dann das Ergebnis in die restlichen Gleichungen.
:::

:::esempio{titolo="Träger mit geneigter Kraft"}
Der Balken $AB$ der Länge $5\,\mathrm{m}$ hat ein Gelenk bei $A$ und ein Loslager auf einer horizontalen Ebene bei $B$. A Abstand $2\,\mathrm{m}$ von $A$, eine Kraft $F = 20\,\mathrm{kN}$ wirkt nach unten und nach rechts, mit horizontaler Komponente $12\,\mathrm{kN}$ und vertikaler Komponente $16\,\mathrm{kN}$.

::struttura{nodi="A,0,0;B,5,0" aste="A-B" vincoli="A,cerniera;B,carrello" forze="2 0,0.9,-1.2,F" quote="A,2 0,2 m;2 0,B,3 m" titolo="Einfach gelagerter Balken mit schräger Kraft $F = 20\,\mathrm{kN}$"}

::struttura{nodi="A,0,0;B,5,0" aste="A-B" reazioni="A,1.1,0,H_A;A,0,1.1,V_A;B,0,1.1,V_B" forze="2 0,1.2,0,12 kN;2 0,0,-1.6,16 kN" quote="A,2 0,2 m;2 0,B,3 m" titolo="Freikörperbild mit der in ihre Komponenten zerlegten Kraft"}

Das Loslager in $B$ übt nur die vertikale Reaktion $V_B$ aus, so dass die horizontale Übertragung nur $H_A$; die Drehung um $A$ nur $V_B$ enthält:
$$
\begin{cases}
H_A + 12 = 0 \\[4pt]
V_A + V_B - 16 = 0 \\[4pt]
5\,V_B - 16 \cdot 2 = 0
\end{cases}
$$
Von der dritten Gleichung $V_B = \dfrac{32}{5} = 6{,}4\,\mathrm{kN}$, der zweiten Gleichung $V_A = 16 - 6{,}4 = 9{,}6\,\mathrm{kN}$, der ersten Gleichung $H_A = -12\,\mathrm{kN}$. Die vertikalen Reaktionen sind nach oben gerichtet; $H_A$ ist $12\,\mathrm{kN}$ wert und nach links gerichtet, gegenüber dem horizontalen Teil der Last.
:::

## Streckenlasten und Einzelmomente

:::richiamo{#risultante-carico-distribuito titolo="Ergebnis einer verteilten Last"}
Eine Last $q(x)$ verteilt auf den Abschnitt $a \leq x \leq b$ die gleiche Wirkung wie die Fläche des Lastdiagramms mit einer Aktionsgeraden für den Schwerpunkt des Diagramms hat:
$$
Q = \int_a^b q(x)\,dx ,
\qquad
x_Q = \frac{1}{Q}\int_a^b x\,q(x)\,dx .
$$
Die gleichmäßige Belastung $q$ auf einer Länge $\ell$ hat $q\ell$ am mittleren Punkt zur Folge; die dreieckige Last mit einem Höchstwert $q_0$ ergibt $\dfrac{q_0\ell}{2}$ bis $\dfrac{\ell}{3}$ vom äußersten Punkt, in dem die Last $q_0$; die trapezförmige Last in ein Rechteck und ein Dreieck zerfällt. Die Last und ihre Folge sind gleichwertige Systeme, so dass die Gleichungen des Körpers, auf denen die Last wirkt, durch das Ergebnis ersetzt werden können. Siehe Kapitel über angewandte Vektoren, Momente und gleichwertige Kräftesysteme.
:::

:::attenzione
Das Ergebnis auf den Schwerpunkt des Lastdiagramms über das *loaded Segment* anwenden. Für einen einfach gestützten Balken der Länge $6\,\mathrm{m}$ mit $q = 3\,\mathrm{kN/m}$ über dem ersten $4\,\mathrm{m}$ ist das Ergebnis $Q = 12\,\mathrm{kN}$ im Abstand $2\,\mathrm{m}$ von $A$. Momente etwa $A$ zu nehmen gibt $6\,V_B - 12 \cdot 2 = 0$, also $V_B = 4\,\mathrm{kN}$ und $V_A = 8\,\mathrm{kN}$. Das Setzen des Ergebnismittels auf Feldmitte würde $V_A = V_B = 6\,\mathrm{kN}$ ergeben, was einer anderen Belastung entspricht.

::struttura{nodi="A,0,0;B,6,0" aste="A-B" vincoli="A,cerniera;B,carrello" carichi="A,4 0,0.6,0.6,q" forze="2 0,0,-1.5,Q" quote="A,2 0,2 m;2 0,4 0,2 m;4 0,B,2 m" titolo="Die Resultierende $Q = 12\,\mathrm{kN}$ der Last auf den ersten $4\,\mathrm{m}$ verläuft durch die Mitte des belasteten Abschnitts"}
:::

:::osservazione{#coppie-concentrate titolo="Konzentrierte Paare"}
Ein konzentriertes Paar $\mathcal{M}$ hat nichts ergeben, also erscheint es nicht in den Translationsgleichungen. Sein Moment ist der gleiche wie bei jedem Pol, also tritt er in jede Rotationsgleichung mit dem Wert $\mathcal{M}$ ein, positiv, wenn es gegen den Uhrzeigersinn ist, unabhängig davon, wo er angewendet wird. Für einen $6\,\mathrm{m}$ langen Träger mit einem Drehmoment von $\mathcal{M} = 12\,\mathrm{kN\,m}$, die Drehung um $A$ gibt $6\,V_B - 12 = 0$, dann $V_B = 2\,\mathrm{kN}$ nach oben, und die vertikale Übertragung gibt $V_A = -2\,\mathrm{kN}$, dh $2\,\mathrm{kN}$ nach unten. Die beiden Reaktionen bilden ein Antihronpaar aus Arm $6\,\mathrm{m}$ und Moment $12\,\mathrm{kN\,m}$, das das angewendete Drehmoment ausgleicht; ihre Werte sind nicht abhängig von der Position von $\mathcal{M}$ auf dem Balken.

::struttura{nodi="A,0,0;B,6,0" aste="A-B" vincoli="A,cerniera;B,carrello" coppie="2 0,-1,ℳ" reazioni="A,0,-1.2,V_A;B,0,1.2,V_B" quote="A,2 0,2 m;2 0,B,4 m" titolo="Das Kräftepaar $\mathcal{M}$ im Uhrzeigersinn wird durch das Kräftepaar der Reaktionen $V_A$ und $V_B$ ausgeglichen. Die Pfeile zeigen die tatsächlichen Richtungen"}
:::

## Kragträger und Träger mit Überhang

:::esempio{titolo="Kragträger mit gleichmäßiger Last und Drehmoment"}
Der Ausleger $AB$ der Länge $3\,\mathrm{m}$ ist auf $A$ fixiert und trägt eine gleichmäßige Last $q = 4\,\mathrm{kN/m}$ und ein Kräftepaar gegen den Uhrzeigersinn $\mathcal{M} = 6\,\mathrm{kN\,m}$ an seinem freien Ende $B$.

::struttura{nodi="A,0,0;B,3,0" aste="A-B" vincoli="A,incastro,180" carichi="A,B,0.3,0.3,q" coppie="B,1,ℳ" quote="A,B,3 m" titolo="Kragträger mit Gleichlast $q$ und Moment $\mathcal{M}$ am freien Ende"}

Das Inkastro nimmt $H_A$, $V_A$ und $M_A$; die Resultierende der Last ist $q \cdot 3 = 12\,\mathrm{kN}$ bis $1{,}5\,\mathrm{m}$ von $A$. Alle Reaktionen werden in $A$ angewendet, so dass die Drehung um $A$ nur $M_A$ enthält:
$$
\begin{cases}
H_A = 0 \\[4pt]
V_A - 12 = 0 \\[4pt]
M_A - 12 \cdot 1{,}5 + 6 = 0
\end{cases}
$$
Die Ergebnisse sind $V_A = 12\,\mathrm{kN}$ nach oben und $M_A = 12\,\mathrm{kN\,m}$ gegen den Uhrzeigersinn. Das angewandte Paar reduziert den Moment, in dem die Einspannung liefern muss, um die Last auszugleichen.
:::

:::osservazione{#segno-delle-reazioni titolo="Zeichen der Reaktionen"}
In den Gleichungen werden die Reaktionen nach den Achsen positiv aufgenommen, so dass ihre tatsächliche Richtung vom Ergebniszeichen aus gesehen wird. Ein negativer Wert bedeutet den umgekehrten Wert, und die Gleichungen werden nicht umgeschrieben. Im Schlußwort wird der Vers mit Worten gesprochen. Ein negatives Ergebnis ist häufig bei **Bogen mit Überspannung** zu verzeichnen, bei denen eine über eine Stütze hinaus aufgebrachte Last tendenziell die entgegengesetzte Stütze anhebt; mit bilateralen Bindungen ist eine Reaktion nach unten möglich und hält den Balken aufrecht.
:::

:::esempio{titolo="Träger mit Überhang"}
Der Balken $AC$ hat ein Gelenk in $A$, ein Loslager in $B$ bis $4\,\mathrm{m}$ von $A$ und ein $BC$ langer Überhang $2\,\mathrm{m}$ mit einer vertikalen Kraft $F = 12\,\mathrm{kN}$ in $C$.

::struttura{nodi="A,0,0;B,4,0;C,6,0" aste="A-C" vincoli="A,cerniera;B,carrello" forze="C,0,-1.5,F" quote="A,B,4 m;B,C,2 m" titolo="Balken mit am freien Ende $C$ belastetem Kragarm"}

Die Drehung um $A$ gibt $4\,V_B - 12 \cdot 6 = 0$, dann $V_B = 18\,\mathrm{kN}$ nach oben; die vertikale Übertragung gibt $V_A = 12 - 18 = -6\,\mathrm{kN}$, d.h. $6\,\mathrm{kN}$ nach unten. Die Last auf dem Überhang dreht den Balken um $B$ und neigt dazu, ihn in $A$ zu heben, so dass das Gelenk ihn mit einer direkten Kraft nach unten hält. Die Reaktion in $B$ übersteigt die Last, weil sie sogar $V_A$ ausbalanciert.
:::

## Geneigte Lager und geknickte Träger

:::osservazione{#appoggio-inclinato titolo="Loslager auf einer geneigten Ebene"}
Ein Loslager, das auf einer geneigten Ebene des Winkels $\alpha$ auf der Horizontalen fließt, hat eine normale $R_B$-Reaktion auf die Ebene, die dann um $\alpha$ auf der Vertikalen schräg ist, mit den Komponenten $R_B\sin\alpha$ horizontal und $R_B\cos\alpha$ vertikal. Die Unbekannte bleibt nur eine. Mit einem Gelenk im anderen Extrem enthält die Drehung um das Gelenk nur $R_B$, und die Horizontalkomponente von $R_B$ erzeugt eine horizontale Reaktion im Gelenk, selbst wenn alle Lasten vertikal sind.
:::

:::esempio{titolo="Balken mit geneigtem Loslager"}
Der Balken $AB$, lang $4\,\mathrm{m}$, hat ein Gelenk in $A$ und $B$ einem Loslager auf einer geneigten Ebene mit $\tan\alpha = \dfrac{3}{4}$, d.h $\sin\alpha = 0{,}6$ und $\cos\alpha = 0{,}8$; in der Mitte wirkt eine vertikale Kraft $F = 10\,\mathrm{kN}$. Die Reaktion $R_B$ ist normal auf der Ebene und nach oben und nach links gerichtet.

::struttura{nodi="A,0,0;B,4,0" aste="A-B" vincoli="A,cerniera;B,carrello,306.87" forze="2 0,0,-1,F" reazioni="B,-0.6,0.8,R_B" quote="A,2 0,2 m;2 0,B,2 m" titolo="Loslager auf geneigter Ebene. Die Kraft $R_B$ bildet den Winkel $\alpha$ mit der Vertikalen"}

$$
\begin{cases}
H_A - 0{,}6\,R_B = 0 \\[4pt]
V_A + 0{,}8\,R_B - 10 = 0 \\[4pt]
0{,}8\,R_B \cdot 4 - 10 \cdot 2 = 0
\end{cases}
$$
Die dritte Gleichung gibt $R_B = \dfrac{20}{3{,}2} = 6{,}25\,\mathrm{kN}$; dann $H_A = 3{,}75\,\mathrm{kN}$ nach rechts und $V_A = 10 - 5 = 5\,\mathrm{kN}$ nach oben. Im Moment Gleichgewicht um $A$ fällt die Horizontalkomponente von $R_B$ heraus, weil seine Wirkungslinie durch $A$ geht.
:::

:::osservazione{#trave-ad-asse-spezzato titolo="Balken mit Knien und gebrochenen Brettern"}
Ein gebrochener Balken, z. B. L (Winkelträger) oder Portalbalken, bestehend aus zwischen ihnen geschweißten Teilen, ist nur ein starrer Körper, so dass die Balancegleichungen die gleichen sind wie der gerade Balken. Der Moment jeder Kraft wird mit dem Arm berechnet, d. h. der Abstand des Pols zur Handlungsgeraden. Für eine horizontale Kraft ist der Arm der Höhenunterschied zwischen Pol und Applikationspunkt.
:::

:::esempio{titolo="Winkelträger mit horizontaler Kraft"}
Der Balken $ACB$ besteht aus dem Recht $AC$, hoch $3\,\mathrm{m}$, und dem Querweg $CB$, lang $4\,\mathrm{m}$; hat ein Gelenk am Fuß $A$ und ein Loslager horizontal in $B$. In $C$ wirkt eine horizontale Kraft $F = 6\,\mathrm{kN}$ nach rechts.

::struttura{nodi="A,0,0;C,0,3;B,4,3" aste="A-C;C-B" vincoli="A,cerniera;B,carrello" forze="C,1.2,0,F" quote="A,C,3 m,0.8;C,B,4 m,-0.8" titolo="Geknickter Balken mit Horizontalkraft $F$ im Knoten $C$"}

Die Kraft $F$ hat horizontales Handlungsziel in Höhe von $3\,\mathrm{m}$, also ist ihr Arm im Vergleich zu $A$ $3\,\mathrm{m}$ und ihre Zeit ist stündlich:
$$
\begin{cases}
H_A + 6 = 0 \\[4pt]
V_A + V_B = 0 \\[4pt]
4\,V_B - 6 \cdot 3 = 0
\end{cases}
$$
Es zeigt sich $V_B = 4{,}5\,\mathrm{kN}$ nach oben, $V_A = -4{,}5\,\mathrm{kN}$, d.h. $4{,}5\,\mathrm{kN}$ nach unten, und $H_A = -6\,\mathrm{kN}$ nach links, d.h. $6\,\mathrm{kN}$ nach oben. Eine horizontale Last erzeugt dann vertikale Reaktionen, die das Paar bilden, das benötigt wird, um die Zeit von $F$ auszugleichen.
:::

:::osservazione{#carichi-su-aste-inclinate titolo="Auf einer geneigten Stab verteilte Lasten"}
Bei einer Länge von $\ell$ Winkelwinkeln $\alpha$ auf der Horizontalen sind drei gleichmäßige Lasten zu unterscheiden.

- Das Eigengewicht $g$, spezifiziert pro Stück Stablänge, ist vertikal und hat eine resultierende $g\,\ell$.
- Eine Last $q$ pro horizontale Projektionseinheit, wie Schnee auf einer Schicht: sie ist vertikal und hat zu $q\,\ell\cos\alpha$ geführt, weil die horizontale Projektion des Stabs $\ell\cos\alpha$ lang ist.
- Eine Last $p$ senkrecht zur Stange, je Längeneinheit, wie Wind: hat zu $p\,\ell$ senkrecht zur Stange geführt.

In jedem Fall geht der Ergebnisträger durch den Mittelpunkt des Stabs. Für eine Stange von $(0, 0)$ bis $(4, 3)$, $5\,\mathrm{m}$ lang mit $\cos\alpha = 0{,}8$, ein eigenes Gewicht von $2\,\mathrm{kN/m}$ gibt $10\,\mathrm{kN}$ und eine Last von $2\,\mathrm{kN/m}$ auf der horizontalen Projektion gibt $8\,\mathrm{kN}$.
:::

## Überprüfung des Gleichgewichts

:::osservazione{#verifica-equilibrio titolo="Prüfgleichung"}
Die Reaktion auf drei unabhängige Gleichungen, eine vierte Gleichung, z. B. die Rotation um einen anderen Punkt, ist die Folge der ersten drei für die gleichwertigen Formen der Balancegleichungen. Mit den korrigierten Werten gibt es also $0$, während ein anderes Ergebnis als Null auf einen Rechenfehler, einen Armfehler oder einen Zeichenfehler hinweist. Für den Träger mit geneigter Kraft um $B$ gibt
$$
-5\,V_A + 16 \cdot 3 = -5 \cdot 9{,}6 + 48 = 0 ,
$$
wo $H_A$ und der horizontale Teil der Last fallen, weil ihre Wirkungslinien mit der Balkenachse bis $B$ übereinstimmen. Für den überhängenden Balken gibt die Momente etwa $C$ $-6\,V_A - 2\,V_B = -6 \cdot (-6) - 2 \cdot 18 = 0$ an.
:::

## Verschiebliche und statisch unbestimmte Tragwerke

Die bisher betrachteten Strukturen haben drei skalare Bindungen angeordnet, so dass drei Gleichungen die Reaktionen bestimmen. Unzureichende, unzumutbare oder redundante Bindungen verändern dieses Ergebnis.

:::richiamo{titolo="Rouché-Kapelle"}
Das lineare System $A\,\mathbf{r} = \mathbf{b}$, mit $A$ Matrix $3 \times s$, hat Lösungen, wenn und nur wenn $\operatorname{rango} A = \operatorname{rango}\,(A \mid \mathbf{b})$; in diesem Fall sind die Lösungen von $s - \operatorname{rango} A$ Parametern abhängig. Es wird auf das Thema der linearen Systeme und der Rang von linearen Algebra verwiesen.
:::

::::teorema{#reazioni-determinate titolo="Bestimmung der Reaktionen"}
Betrachten Sie einen planaren starren Körper mit $s$ skalaren Reaktionskomponenten $r_1, \dots, r_s$. Die drei Gleichgewichtsgleichungen bilden das lineare System $A\,\mathbf{r} = \mathbf{b}$, wo die Matrix $A$ der Größe $3 \times s$ ist und nur von den Stellen und Richtungen der Stützen abhängt und der Vektor $\mathbf{b}$ nur von den Lasten abhängt.

- Wenn $s = 3$ und $\det A \neq 0$ für jede Last die Reaktionen existieren und einzigartig sind, und die Struktur wird **statisch bestimmte** genannt.
- Wenn $\operatorname{rango} A < 3$, es gibt Lasten, für die das System keine Lösung hat; die Struktur wird als **label** und ist nur für bestimmte Lasten im Gleichgewicht.
- Wenn $s > 3$ und $\operatorname{rango} A = 3$, für jede Last gibt es Reaktionen und hängt von $s - 3$ Parameter; die Struktur wird gesagt *statisch unbestimmt*, und die Gleichungen der statischen nicht genug, um sie zu bestimmen.

:::dimostrazione
Es gilt das Rouché-Capelli Theorem. Wenn $s = 3$ und $\det A \neq 0$, $\operatorname{rango} A = 3 = \operatorname{rango}\,(A \mid \mathbf{b})$ für alle $\mathbf{b}$, so gibt es nur eine Lösung, da es hängt von $3 - 3 = 0$ Parameter. Wenn $\operatorname{rango} A < 3$Die Spalten für die $A$ einen eigenen Subraum von $\mathbb{R}^3$; für eine Last mit $\mathbf{b}$ aus diesem Unterraum Sie haben $\operatorname{rango}\,(A \mid \mathbf{b}) > \operatorname{rango} A$, und das System hat keine Lösung. Wenn $\operatorname{rango} A = 3$, auch die komplette Matrix, die drei Zeilen hat, hat den Rang $3$; daher hat das System Lösungen für jede $\mathbf{b}$, abhängig von $s - 3$ Parametern.
:::
::::

:::osservazione{#caso-labile titolo="Verschiebliches Tragwerk"}
Der Balken $AB$, der auf zwei Drehgestellen mit horizontaler Ebene ruht, hat zwei vertikale Reaktionen, $V_A$ und $V_B$. Die horizontale Übertragung enthält keine Unbekannten und reduziert sich auf die Bedingung $\sum F_x = 0$ auf nur Lasten, so dass das Gleichgewicht nur dann existiert, wenn die Folge der Lasten vertikal ist. Eine horizontale Kraft $H$ auf den Balken angewendet wird nicht durch eine Reaktion ausgeglichen, und der Balken trasla. Im System $A\,\mathbf{r} = \mathbf{b}$ ist die horizontale Übertragungszeile von $A$ null, also $\operatorname{rango} A < 3$.

::struttura{nodi="A,0,0;B,6,0" aste="A-B" vincoli="A,carrello;B,carrello" forze="2 0,0,-1.5,F;B,1.5,0,H" quote="A,2 0,2 m;2 0,B,4 m" titolo="Balken auf zwei Loslagern. Keine Lagerreaktion gleicht die Horizontalkraft $H$ aus"}
:::

:::osservazione{#caso-iperstatico titolo="Statisch unbestimmte Struktur"}
Der Träger $AB$ der Länge $4\,\mathrm{m}$, der bei $A$ fixiert und auf eines Loslagers bei $B$ gestützt wird, trägt eine vertikale Mittelspannkraft $F = 10\,\mathrm{kN}$ und hat vier unbekannte Reaktionen. Die Gleichgewichtsgleichungen sind
$$
\begin{cases}
H_A = 0 \\[4pt]
V_A + V_B - 10 = 0 \\[4pt]
M_A + 4\,V_B - 10 \cdot 2 = 0
\end{cases}
$$
und für alle gewählten $V_B$ geben sie $V_A = 10 - V_B$ und $M_A = 20 - 4\,V_B$. Der tatsächliche Wert von $V_B$ hängt von der Verformung des Balkens ab und wird in der Mechanik der Materialien berechnet. Das Verhältnis zwischen der Anzahl und Anordnung von Zwängen und struktureller Verschieblichkeit wird im Kapitel über Bindungen und kinematische Analyse erörtert.
:::
