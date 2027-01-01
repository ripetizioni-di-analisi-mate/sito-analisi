---
titolo: "Vektoren, Komponenten und Vektorprodukte"
sommario: "Vektoren darstellen, Komponenten und Resultierende berechnen sowie Skalar- und Kreuzprodukt bei physikalischen Aufgaben anwenden."
---

## Skalare und vektorielle Größen

:::definizione{#scalari titolo="Skalar und Vektor"}
Eine **skalare Größe** wird durch einen Zahlenwert und gegebenenfalls eine Maßeinheit beschrieben. Die Masse eines Körpers kann man zum Beispiel mit $2\,\mathrm{kg}$ angeben. Bei einer **vektoriellen Größe** muss man auch die Richtung und den Richtungssinn angeben. Eine Verschiebung um $2\,\mathrm{m}$ nach Osten unterscheidet sich von einer Verschiebung um $2\,\mathrm{m}$ nach Westen, obwohl beide denselben Betrag haben. Die Richtung legt die Ost-West-Gerade fest. Der Richtungssinn unterscheidet die beiden möglichen Orientierungen auf dieser Geraden.

Einen Vektor stellt man als gerichtete Strecke dar. Der Pfeil beginnt am Anfangspunkt und seine Spitze gibt den Richtungssinn an. Der **Betrag** entspricht der Länge des Pfeils im gewählten Maßstab. Zwei Pfeile mit gleichem Betrag, gleicher Richtung und gleichem Richtungssinn stellen denselben freien Vektor dar, auch wenn sie in verschiedenen Punkten beginnen. Bei einer Kraft, die auf einen starren Körper wirkt, geht der Angriffspunkt hingegen in die Berechnung des Drehmoments ein.
:::

:::esempio{titolo="Verschiebung und zurückgelegte Strecke"}
Eine Person reist von $P$ bis $Q$, bewegt $3\,\mathrm{m}$ östlich, dann von $Q$ bis $R$, bewegt $4\,\mathrm{m}$ nördlich. Die positiven $x$ und $y$ Achsen sind nach Osten bzw. Norden ausgerichtet. Die zurückgelegte Strecke ist $3\,\mathrm{m}+4\,\mathrm{m}=7\,\mathrm{m}$. Die Gesamtverschiebung wird durch den Pfeil von $P$ bis $R$ dargestellt. Die beiden Verschiebungen entlang der Achsen sind $3$ und $4\,\mathrm{m}$, so dass die Größenordnung der gesamten Verschiebung ist
$$
|\vec s|=\sqrt{(3\,\mathrm{m})^2+(4\,\mathrm{m})^2}
=5\,\mathrm{m}.
$$
Die zurückgelegte Strecke hängt vom Weg ab. Displacement hängt nur von der Ausgangs- und Endposition ab. Jemand, der $R$ auf einer Geraden von $P$ erreicht, hat die gleiche Gesamtverschiebung und fährt eine Entfernung von $5\,\mathrm{m}$.

::grafico{uguale=1 xmin=-1.1 xmax=4.8 ymin=-1.3 ymax=5.4 vettori="0,0,3,0;3,0,3,4;0,0,3,4" punti="0,0,pieno;3,0,pieno;3,4,pieno,R" etichette="-0.45,0.35,P;3.2,0.25,Q;1.3,-0.6,3 m;3.24,2,4 m" titolo="Der Weg folgt den Katheten. Der Pfeil von $P$ nach $R$ zeigt die Verschiebung."}
:::

:::osservazione{titolo="Nullvektor"}
Ein Pfad, der endet, wo er begann, hat Verschiebung $\vec 0$. Der Nullvektor hat die Größe Null. Alle seine Komponenten sind Null, so dass seine Richtung nicht definiert ist. Es kann zu anderen Vektoren hinzugefügt werden, da die Zufuhr von Bauteilen aus erfolgt, auch wenn alle Komponenten eines Terms Null sind.
:::

:::esempio{titolo="Koordinaten und Wahl des Bezugssystems"}
Ein Aufzug steigt $4\,\mathrm{m}$. Wenn die vertikale Achse nach oben zeigt, ist die Verschiebungskomponente $+4\,\mathrm{m}$. Wenn die gleiche Achse nach unten zeigt, ist die Komponente $-4\,\mathrm{m}$. In beiden Fällen stellt der Pfeil die gleiche Verschiebung im Raum dar. Nur die Beschreibung hat sich geändert. Der Bezugssystem muss daher vor der Zuordnung von Zeichen gewählt werden. Wenn zwei Beobachtungen Achsen verwenden, die in entgegengesetzte Richtungen zeigen, drücken Sie beide in den gleichen Rahmen, bevor Sie ihre Komponenten vergleichen.
:::

## Koordinaten, Komponenten und Betrag

:::definizione{#componenti titolo="Komponenten entlang kartesischer Achsen"}
Wählt man zwei zueinander senkrechte Achsen mit demselben Maßstab, so kann man den Anfangspunkt eines freien Vektors in den Ursprung verschieben. Die Koordinaten der Spitze sind die **kartesischen Komponenten**. Für $\vec A=(A_x,A_y)$ bezeichnet $A_x$ die gerichtete Verschiebung entlang der Achse $x$ und $A_y$ diejenige entlang der Achse $y$. Eine negative Komponente weist entgegen der positiven Achsenrichtung. Im Raum kommt $A_z$ entlang einer dritten Achse hinzu, die senkrecht zu den beiden anderen steht.

Wenn der Pfeil von $P=(x_P,y_P)$ bis $Q=(x_Q,y_Q)$ verläuft, sind seine Komponenten die Änderungen in den Koordinaten:
$$
\overrightarrow{PQ}=(x_Q-x_P,\;y_Q-y_P).
$$
Vom Punkt $P=(2,1)\,\mathrm{m}$ zum Punkt $Q=(-1,5)\,\mathrm{m}$ ergibt sich beispielsweise $\overrightarrow{PQ}=(-3,4)\,\mathrm{m}$. Ziehe von jeder Koordinate der Pfeilspitze die entsprechende Koordinate des Anfangspunkts ab. Vertauscht man die beiden Punkte, wechseln beide Komponenten ihr Vorzeichen.
:::

:::definizione{#modulo titolo="Betrag aus Komponenten"}
Das **Betrag** eines Vektors im Plan wird mit dem Pythagorastheorem gewonnen. Die Längen der Dreiecksbeine sind die Beträge der Komponenten, also $|\vec A|=\sqrt{A_x^2+A_y^2}$. In drei Dimensionen, den Satz zuerst in der $xy$ Ebene, dann auf das Dreieck, dessen Katheten Längen haben, die der Größe der Projektion auf die Ebene und $|A_z|$ gleich sind. Man erhält
$$
|\vec A|=\sqrt{A_x^2+A_y^2+A_z^2}.
$$
Für $\vec A=(-3,4)\,\mathrm{m}$ ist die Größe $5\,\mathrm{m}$, obwohl die erste Komponente negativ ist. Das Vorzeichen gibt die Richtung entlang der Achse an, während das Quadrat den Beitrag der Komponente zur Größenordnung misst.

::grafico{uguale=1 xmin=-4.7 xmax=2 ymin=-1.3 ymax=5.4 vettori="0,0,-3,4,A" segmenti="-3,0,-3,4;0,4,-3,4" punti="-3,4,pieno" etichette="-3.5,-0.66,−3;0.2,4.2,4" titolo="Die Projektionen auf die Achsen bestimmen die Komponenten $-3$ und $4$. Der Vektorbetrag ist $5$."}
:::

:::esempio{titolo="Von Betrag und Winkel zu den Komponenten"}
Betrachten Sie einen nicht Null-Vektor der Magnitude $A=|\vec A|$. Der Winkel $\theta$ wird von der positiven $x$ Achse gegen den Uhrzeigersinn gemessen. Die Trigonometrie ergibt $A_x=A\cos\theta$ und $A_y=A\sin\theta$. Ein Vektor der Magnitude $6\,\mathrm{N}$ liegt in einem Winkel von $120^\circ$ im zweiten Quadranten, so dass seine Horizontalkomponente negativ und seine vertikale Komponente positiv ist.
$$
\begin{aligned}
A_x&=6\,\mathrm{N}\cdot\left(-\frac12\right)
=-3\,\mathrm{N}\\[6pt]
A_y&=6\,\mathrm{N}\cdot\frac{\sqrt3}{2}
=3\sqrt3\,\mathrm{N}.
\end{aligned}
$$
Die Überprüfung der Größe ergibt $\sqrt{9+27}\,\mathrm{N}=6\,\mathrm{N}$. Wenn die Komponenten bekannt sind und der Winkel erforderlich ist, gibt das Verhältnis $\dfrac{A_y}{A_x}$ die Tangente nur an, wenn $A_x\ne 0$ erreicht wird. Verwenden Sie die Vorzeichen beider Komponenten, um den Quadranten zu identifizieren, da Winkel, die sich um $180^\circ$ unterscheiden, die gleiche Tangente haben.
:::

:::esempio{titolo="Verschiebung im Raum"}
Eine Sonde bewegt sich von Position $(1,2,3)\,\mathrm{m}$ auf Position $(3,1,5)\,\mathrm{m}$. Die Subtraktion der Anfangskoordinaten von den endgültigen Koordinaten gibt die Verschiebung $(2,-1,2)\,\mathrm{m}$. Die Projektion auf die $xy$-Ebene hat den Betrag $\sqrt{2^2+(-1)^2}\,\mathrm{m}=\sqrt5\,\mathrm{m}$. Der Betrag der Gesamtverschiebung ist $\sqrt{5+2^2}\,\mathrm{m}=3\,\mathrm{m}$. Diese Werte unterscheiden sich, weil sich die Höhe ändert. Wenn die dritten Koordinaten der beiden Positionen gleich wären, wäre die vertikale Komponente gleich Null und die Projektion auf die Ebene hätte die gleiche Größe wie die Verschiebung.
:::

## Summe und Differenz

:::osservazione{#somma titolo="Komponentenweise Addition und Aneinanderreihen von Pfeilen"}
Eine Verschiebung $\vec A$ gefolgt von einer Verschiebung $\vec B$ ergibt zwei aufeinanderfolgende Verschiebungen entlang jeder Achse. Die Koordinatenänderungen werden hinzugefügt, also
$$
\vec A+\vec B=(A_x+B_x,\;A_y+B_y)
$$
in der Ebene. Im Raum gilt dieselbe Rechnung auch für die dritte Komponente. In der Zeichnung setzt man den Anfangspunkt von $\vec B$ an die Spitze von $\vec A$. Die Resultierende verläuft vom ersten Anfangspunkt bis zur letzten Pfeilspitze. Da die Addition der Komponenten kommutativ ist, gelangt man bei umgekehrter Reihenfolge der beiden Verschiebungen zum selben Endpunkt.

Es seien $\vec A=(3,1)$ und $\vec B=(-1,2)$ gegeben. Die beiden Komponenten der Summe sind $3-1=2$ und $1+2=3$, also gilt $\vec A+\vec B=(2,3)$. In der Abbildung beginnt der Pfeil für $\vec B$ im Punkt $(3,1)$. Seine Komponenten bleiben dabei $(-1,2)$.

::grafico{uguale=1 xmin=-1.2 xmax=5.2 ymin=-1.1 ymax=4.5 vettori="0,0,3,1,A;3,1,2,3,B;0,0,2,3" punti="3,1;2,3" etichette="0.56,1.68,R" titolo="Die Resultierende $R$ schließt den Streckenzug aus den hintereinandergesetzten Vektoren $A=(3,1)$ und $B=(-1,2)$."}
:::

:::osservazione{titolo="Differenz und Richtung des Gegenvektors"}
Der Vektor $-\vec B$ hat die Komponenten $(-B_x,-B_y)$. Für $\vec B$ ungleich null hat er denselben Betrag und dieselbe Richtung, aber den entgegengesetzten Richtungssinn. Die Differenz $\vec A-\vec B$ ist die Summe $\vec A+(-\vec B)$. Haben beide Vektoren denselben Anfangspunkt, so verläuft die Differenz von der Spitze von $\vec B$ bis zur Spitze von $\vec A$. Der Gegenvektor $\vec B-\vec A$ durchläuft dieselbe Strecke in umgekehrter Richtung.

Mit $\vec A=(3,1)$ und $\vec B=(-1,2)$ hat man $\vec A-\vec B=(4,-1)$. Die erste Komponente steigt, weil ein negativer Wert subtrahiert wird. Die zweite wird negativ, weil die entsprechende Komponente von $\vec B$ die von $\vec A$ übersteigt.
:::

:::esempio{titolo="Resultierende zweier Kräfte"}
Zwei Kräfte mit den Komponenten $(4,2)\,\mathrm{N}$ und $(-1,-6)\,\mathrm{N}$ wirken auf ein Teilchen. Das negative Vorzeichen der zweiten Komponente der zweiten Kraft zeigt ihre Richtung entlang $-y$ an. Hinzufügen der Kräfte gibt
$$
\begin{aligned}
\vec F_{\mathrm{ris}}&=(4-1,\;2-6)\,\mathrm{N}=(3,-4)\,\mathrm{N}\\[6pt]
|\vec F_{\mathrm{ris}}|&=\sqrt{3^2+(-4)^2}\,\mathrm{N}=5\,\mathrm{N}.
\end{aligned}
$$
Berechnen Sie die Größe vom Ergebnis. Die Summe der Kraftbeträge wäre nur dann gleich dem Betrag der resultierenden Kraft, wenn die Kräfte parallel und in die gleiche Richtung gerichtet wären.
:::

:::esempio{titolo="Kraft zum Ausgleich einer Resultierenden"}
Ein Teilchen unterliegt den Kräften $\vec F_1=(2,-3)\,\mathrm{N}$ und $\vec F_2=(1,5)\,\mathrm{N}$. Das Ergebnis ist $(3,2)\,\mathrm{N}$. Damit die Gesamtkraft Null ist, muss eine dritte Kraft beide Komponenten des resultierenden stornieren. Die dritte Kraft hat daher Komponenten $(-3,-2)\,\mathrm{N}$. Um dies zu überprüfen, fügen Sie alle horizontalen und vertikalen Komponenten hinzu. Man erhält $(2+1-3,-3+5-2)\,\mathrm{N}=(0,0)\,\mathrm{N}$. In einer Ebene setzt Null-resultierende Kraft zwei gleichzeitige Bedingungen auf. Wenn nur die Horizontalkomponente verschwindet, bleibt eine vertikale resultierende Kraft bestehen.
:::

## Vielfache und Einheitsvektoren

:::definizione{#versori titolo="Vielfache und Normierung"}
Für eine reelle Zahl $k$ wird das Produkt $k\vec A$ durch Multiplikation jeder Komponente mit $k$ gefunden. Die Größe ist $|k||\vec A|$, weil jede quadratische Komponente den Faktor $k^2$ enthält. Für $\vec A\ne\vec 0$ bleibt die Richtung gleich, wenn $k>0$ und umgekehrt, wenn $k<0$. Bei $k=0$ ist das Ergebnis der Nullvektor.

Eine **Einheitsvektor** ist ein Vektor vom Betrag eins. Bei $\vec A\ne\vec0$ ist der Einheitsvektor $\widehat A$, der in die Richtung von $\vec A$ zeigt,
$$
\widehat A=\frac{\vec A}{|\vec A|}.
$$
Der Divisierer ist positiv, so dass die Division die Richtung des Vektors erhält. Die neue Größe ist $\dfrac{|\vec A|}{|\vec A|}=1$. Wenn die Komponenten von $\vec A$ Einheiten haben, erscheinen die gleichen Einheiten sowohl im Zähler als auch im Nenner. Die Komponenten des Einheitsvektors sind daher dimensionslos.
:::

:::esempio{titolo="Vorgegebene Richtung und vorgegebener Betrag"}
Der Vektor $\vec A=(3,-4)$ hat den Betrag $5$. Der Einheitsvektor in Richtung $\vec A$ ist
$$
\widehat A=\left(\frac35,-\frac45\right).
$$
Um eine Kraft von der Stärke $10\,\mathrm{N}$ in der entgegengesetzten Richtung zu erhalten, multiplizieren Sie den Einheitsvektor mit $-10\,\mathrm{N}$. Wir erhalten
$$
\vec F=(-6,8)\,\mathrm{N}.
$$
Die erste Komponente ist nun negativ und die zweite positiv. Der Betrag beträgt $\sqrt{36+64}\,\mathrm{N}=10\,\mathrm{N}$ wert.

::grafico{uguale=1 xmin=-7.5 xmax=5.1 ymin=-5.5 ymax=9.4 vettori="0,0,3,-4,A;0,0,-6,8,F" punti="3,-4;-6,8" titolo="Die beiden Vektoren liegen auf derselben Geraden und zeigen in entgegengesetzte Richtungen."}
:::

:::osservazione{titolo="Einheitsvektoren der Achsen"}
Die kartesischen Einheitsvektoren $\hat\imath=(1,0,0)$, $\hat\jmath=(0,1,0)$ und $\hat k=(0,0,1)$ Punkt in den drei positiven Achsenrichtungen. Jeder Vektor im Raum kann als $A_x\hat\imath+A_y\hat\jmath+A_z\hat k$ geschrieben werden. In der $xy$-Ebene beträgt der Koeffizient $\hat k$ Null. Diese Notation macht deutlich, welche Achse zu jedem Bauteil gehört. $(2,-3,0)\,\mathrm{m}$ bedeutet zum Beispiel $2\,\mathrm{m}$ entlang $\hat\imath$ und $-3\,\mathrm{m}$ entlang $\hat\jmath$.
:::

:::osservazione{titolo="Zwei parallele Vektoren vergleichen"}
Zwei ungleich Null-Vektoren sind parallel, wenn einer ein Skalar-Multiple des anderen ist. $\vec A=(2,6)$ und $\vec B=(-1,-3)$ erfüllen beispielsweise $\vec B=-\dfrac12\vec A$. Sie weisen in entgegengesetzte Richtungen, weil der Faktor negativ ist. Diese Relation kann auch dann überprüft werden, wenn eine Komponente Null ist. Für $\vec U=(0,4)$ und $\vec V=(0,8)$ funktioniert der Faktor $2$, weil er beide Komponenten von $\vec U$ zu den entsprechenden Komponenten von $\vec V$ nimmt. Auf der Suche nach einem gemeinsamen Faktor vermeidet die Teilung um Null.
:::

## Skalarprodukt und Projektion

:::definizione{#scalare titolo="Skalarprodukt"}
Das **Skalierungsprodukt** wird berechnet, indem die entsprechenden Bestandteile und die Produkte addiert werden. In drei Dimensionen,
$$
\vec A\cdot\vec B=A_xB_x+A_yB_y+A_zB_z.
$$
In der Ebene ist das dritte Glied Null. Das Ergebnis ist ein Skalar, dessen Einheit das Produkt der Einheiten der beiden Vektoren ist. Wenn beide Vektoren ungleich Null sind und $\theta$ den Winkel zwischen ihnen, gemessen zwischen $0$ und $180^\circ$, anzeigt, dann
$$
\vec A\cdot\vec B=|\vec A|\,|\vec B|\cos\theta.
$$
Die beiden Ausdrücke geben die gleiche Zahl an. Tatsächlich ist die Summe der Quadrate der Bestandteile der Differenz $\vec A-\vec B$ $|\vec A|^2+|\vec B|^2-2\vec A\cdot\vec B$. Das Gesetz der Kosinus gibt den gleichen Ausdruck mit dem letzten Term $-2|\vec A||\vec B|\cos\theta$. Die beiden Ausdrücke zu kreuzen, gibt die geometrische Formel an.
:::

:::esempio{titolo="Bedingung für Orthogonalität"}
$\vec A=(1,-2)$ und $\vec B=(4,2)$. Ihr Punkt Produkt ist
$$
\vec A\cdot\vec B=1\cdot4+(-2)\cdot2=0.
$$
Beide Größen sind positiv, so dass die geometrische Formel impliziert $\cos\theta=0$. Im Winkelbereich zwischen zwei Vektoren tritt dies bei $90^\circ$ auf. Das Skalarprodukt prüft daher auf die Rechtsform, ohne den Winkel jedes Vektors relativ zur $x$ Achse zu finden.
:::

:::definizione{#proiezioni titolo="Orientierte skalare Projektion"}
Bei $\vec B\ne\vec 0$ ist die **-Skalarprojektion** von $\vec A$ in Richtung $\vec B$ $\vec A\cdot\widehat B$. Die Vektorprojektion ist $(\vec A\cdot\widehat B)\widehat B$. Die erste ist eine signierte Zahl, während die zweite ein Vektor entlang der Geraden von $\vec B$ ist. Für $\vec B=(4,0)$ ist der Einheitsvektor $(1,0)$. Der Vektor $\vec A=(-2,3)$ hat daher eine skalare Projektion $-2$ und Vektorprojektion $(-2,0)$. Das negative Vorzeichen zeigt eine Richtung gegenüber $\vec B$ an.

::grafico{uguale=1 xmin=-3.7 xmax=5.5 ymin=-1.5 ymax=4.6 vettori="0,0,-2,3,A;0,0,4,0,B;0,-0.32,-2,-0.32" segmenti="-2,0,-2,3" punti="-2,0;-2,3" etichette="-2.95,-0.8,−2" titolo="Die Projektion von $A$ in Richtung $B$ ist negativ, weil der Lotfußpunkt die Abszisse $-2$ hat."}
:::

::::teorema{#scomposizione titolo="Zerlegung bezüglich einer Richtung"}
Lassen Sie $\vec B\ne\vec0$ und $\widehat B$ sein Einheitsvektor sein. Jeder Vektor $\vec A$ kann als Summe $\vec A=\vec A_{\parallel}+\vec A_{\perp}$ mit
$$
\vec A_{\parallel}=(\vec A\cdot\widehat B)\,\widehat B,
\qquad
\vec A_{\perp}=\vec A-\vec A_{\parallel}.
$$
Wir haben $\vec A_{\perp}\cdot\vec B=0$, also $\vec A_{\perp}$, wenn nicht Null, ist senkrecht zu $\vec B$. Diese Zersetzung löst das Gewicht eines Objekts auf einer schiefen Ebene in einen Bestandteil entlang der Ebene und einen senkrechten zu ihr. Für $\vec A=(1,3)$ und $\vec B=(2,0)$, wir haben $\widehat B=(1,0)$, also $\vec A_{\parallel}=(1,0)$ und $\vec A_{\perp}=(0,3)$.

:::dimostrazione
Nehmen Sie das Skalarprodukt von $\vec A_{\perp}$ mit $\widehat B$. Der Einheitsvektor hat die Größe eins, also $\widehat B\cdot\widehat B=1$. Die Verteilungseigenschaft des Punkteprodukts gibt
$$
\begin{aligned}
\vec A_{\perp}\cdot\widehat B
&=\vec A\cdot\widehat B-(\vec A\cdot\widehat B)\,(\widehat B\cdot\widehat B)\\[6pt]
&=\vec A\cdot\widehat B-\vec A\cdot\widehat B=0.
\end{aligned}
$$
Da $\vec B=|\vec B|\,\widehat B$ ist $\vec A_{\perp}\cdot\vec B=|\vec B|\,(\vec A_{\perp}\cdot\widehat B)$ auch gleich Null.
:::
::::

:::esempio{titolo="Winkel aus den Komponenten"}
Die Vektoren $\vec A=(2,0)$ und $\vec B=(1,\sqrt3)$ haben beide den Betrag $2$. Ihr Punkt Produkt ist $2$, so
$$
\cos\theta=\frac{2}{2\cdot2}=\frac12.
$$
Der Winkel zwischen den Vektoren gehört zu dem Bereich von Null bis hundertachtzig Grad, also $\theta=60^\circ$. Es ist akut, weil das Skalarprodukt positiv ist. Bei nicht-kollinearen Vektoren gibt ein negatives Skalarprodukt einen negativen Kosinus und einen stumpfen Winkel. Das Vorzeichen zu überprüfen ist nützlich, wenn man die Antwort eines Rechners in Radianten mit einem in Grad gekennzeichneten Diagramm vergleicht.
:::

::::teorema{#modulo-somma titolo="Betrag der Summe zweier Vektoren"}
Für zwei Vektoren $\vec A$ und $\vec B$,
$$
|\vec A+\vec B|^2=|\vec A|^2+|\vec B|^2+2\,\vec A\cdot\vec B.
$$
Wenn beide Vektoren ungleich Null sind und $\theta$ der Winkel zwischen ihnen ist, ist das Doppelte ihres Skalarprodukts $2|\vec A|\,|\vec B|\cos\theta$. Für $\theta=90^\circ$ verschwindet dieser Term und die Formel reduziert sich auf das Pythagorean Theorem. Die Formel gibt die Größe der resultierenden zwei Kräfte aus ihrer Größe und den Winkel zwischen ihnen, ohne ihre Komponenten berechnen zu müssen. Zum Beispiel haben zwei Kräfte von $3\,\mathrm{N}$ und $5\,\mathrm{N}$ in einem Winkel von $60^\circ$ eine Folge von Magnituden
$$
|\vec F_{\mathrm{ris}}|
=\sqrt{9+25+2\cdot3\cdot5\cdot\frac12}\,\mathrm{N}
=\sqrt{49}\,\mathrm{N}=7\,\mathrm{N}.
$$

:::dimostrazione
Schreiben Sie das Quadrat der Größe als Skalarprodukt eines Vektors mit sich selbst. Für jeden Vektor $\vec V$ haben wir $\vec V\cdot\vec V=V_x^2+V_y^2+V_z^2=|\vec V|^2$. Wenden Sie diese Identität auf $\vec V=\vec A+\vec B$ an und verwenden Sie die Vertriebseigenschaft, die aus der Komponentenformel folgt:
$$
\begin{aligned}
|\vec A+\vec B|^2&=(\vec A+\vec B)\cdot(\vec A+\vec B)\\[6pt]
&=\vec A\cdot\vec A+\vec A\cdot\vec B+\vec B\cdot\vec A+\vec B\cdot\vec B.
\end{aligned}
$$
Das Skalarprodukt ist pendelnd, weil $A_xB_x=B_xA_x$, und das gleiche gilt für die anderen Komponenten. Die beiden mittleren Terme sind also gleich und summieren sich auf $2\,\vec A\cdot\vec B$. Da $\vec A\cdot\vec A=|\vec A|^2$ und $\vec B\cdot\vec B=|\vec B|^2$ folgt das Ergebnis. Der zweite Ausdruck für das Doppelte des Punktes folgt der geometrischen Formel für das Skalarprodukt.
:::
::::

:::esempio{titolo="Komponente entlang einer schrägen Richtung"}
$\vec A=(7,1)$ und $\vec B=(3,4)$. Der Betrag von $\vec B$ beträgt $5$, also ist der Ungleichungsrichtung $\left(\dfrac35,\dfrac45\right)$. Die Skalarprojektion ist
$$
\vec A\cdot\widehat B
=7\cdot\frac35+1\cdot\frac45
=5.
$$
Die Vektorprojektion ist daher $5\widehat B=(3,4)$. Es von $\vec A$ Blätter $(4,-3)$ subtrahieren. Das Skalarprodukt dieses Rests mit $\vec B$ ist $4\cdot3+(-3)\cdot4=0$, also ist der Rest senkrecht zur gewählten Richtung. Jeder Vektor kann auf diese Weise relativ zu einer bestimmten Richtung aufgelöst werden. Eine Komponente ist parallel zur Richtung und die andere senkrecht. Die erste Komponente der Kraft ist die, die zur Arbeit beiträgt, da die zweite Nullpunktprodukt mit der Verschiebung hat.
:::

## Arbeit einer konstanten Kraft

:::osservazione{#lavoro titolo="Kraftkomponente entlang der Verschiebung"}
Für eine konstante Kraft $\vec F$ und eine Verschiebung $\vec s$ ist die Arbeit getan $W=\vec F\cdot\vec s$. Das Skalarprodukt wählt den Bestandteil der Kraft entlang der Verschiebung aus. Wenn Kraft und Verschiebung nicht Null sind, ist diese Komponente $|\vec F|\cos\theta$, wobei $\theta$ der Winkel zwischen den Vektoren ist. Die Arbeit ist positiv für $\theta<90^\circ$, Null für $\theta=90^\circ$ und negativ für $\theta>90^\circ$. Wenn ein Vektor Null ist, ist die Arbeit auch Null. Seine Einheit ist das Joule, gleich einem Newton mal einem Meter.

Das Vorzeichen kann direkt von den Komponenten gelesen werden, wenn die Verschiebung parallel zu einer Achse ist. Wenn $\vec s=(s_x,0)$ mit $s_x>0$, dann $W=F_xs_x$. Das Produkt der vertikalen Komponenten von Kraft und Verschiebung ist Null. Eine vertikale Kraft kann eine erhebliche physikalische Wirkung haben, während sie während einer horizontalen Verschiebung Nullarbeit leistet.
:::

:::esempio{titolo="Positive und negative Arbeit"}
Eine konstante Kraft von der Stärke $10\,\mathrm{N}$ macht einen Winkel von $60^\circ$ mit einer horizontalen Verschiebung von $2\,\mathrm{m}$. Der Kosinus ist eine Hälfte, so dass die Projektion der Kraft entlang der Verschiebung $5\,\mathrm{N}$ ist.
$$
W=10\,\mathrm{N}\cdot 2\,\mathrm{m}\cdot\frac12
=10\,\mathrm{J}.
$$
Wenn eine zweite Kraft die gleiche Größe hat und einen Winkel von $120^\circ$ mit der gleichen Verschiebung macht, ist der Kosinus dieses Winkels $-\dfrac12$. Die Projektion der zweiten Kraft ist $-5\,\mathrm{N}$ und seine Arbeit ist $-10\,\mathrm{J}$. Die Figur unterscheidet die Richtung der Kraft von der ihrer Komponente entlang der Verschiebung.

::grafico{uguale=1 xmin=-6.5 xmax=6.5 ymin=-1.5 ymax=10.5 vettori="0,0,5,8.660254;0,0,-5,8.660254;0,0,2,0,s" etichette="3.08,4.2,F₁;-4.02,4.6,F₂" segmenti="5,0,5,8.660254;-5,0,-5,8.660254" titolo="Die Projektionen in Bewegungsrichtung sind $5\,\mathrm{N}$ und $-5\,\mathrm{N}$. Der Verschiebungspfeil zeigt nur die Richtung."}
:::

:::attenzione
Um Arbeit aus einer konstanten Kraft und einer Verschiebung zu berechnen, verwenden Sie den Winkel zwischen diesen beiden Vektoren. Der Winkel, den die Kraft mit der Horizontalen macht, entspricht dem gewünschten Winkel, wenn sich die Verschiebung in der positiven horizontalen Richtung befindet. Wenn die Verschiebung links ist, macht eine Kraft, die bei $60^\circ$ zur positiven horizontalen Achse geneigt ist, einen Winkel von $120^\circ$ mit der Verschiebung. Diese Änderung des Winkels kehrt das Vorzeichen der Arbeit um.
:::

:::esempio{titolo="Arbeit zweier Kräfte bei derselben Verschiebung"}
Ein Körper bewegt sich um $\vec s=(4,0)\,\mathrm{m}$. Sie wirken eine Kraft von $\vec F_1=(8,2)\,\mathrm{N}$ und eine Kraft von $\vec F_2=(-3,0)\,\mathrm{N}$. Die entsprechenden Arbeiten sind $8\cdot4\,\mathrm{J}=32\,\mathrm{J}$ und $(-3)\cdot4\,\mathrm{J}=-12\,\mathrm{J}$ wert. Die Gesamtarbeit beträgt also $20\,\mathrm{J}$. Der gleiche Wert wird erreicht, indem zuerst das resultierende $(5,2)\,\mathrm{N}$ berechnet und dann das Produkt mit dem Verschieben skaliert wird. Die Gleichheit folgt aus dem Vertrieb des Produkts skalieren im Vergleich zur Summe. Das letzte Zeichen hängt von der Bilanz zwischen den Beiträgen entlang der Richtung des Motorrads.
:::

## Kreuzprodukt und Orientierung

:::definizione{#vettoriale titolo="Kreuzprodukt im Raum"}
Das **Kreuzprodukt** $\vec A\times\vec B$ ist ein Vektor. Für zwei nichtparallele Vektoren ist es senkrecht zur Ebene, die sie enthält. Die Größe des Parallelogramms beträgt $|\vec A||\vec B|\sin\theta$, die Fläche der beiden Vektoren. Um seine Richtung mit der rechten Regel zu finden, locken Sie die Finger Ihrer rechten Hand vom ersten Vektor in Richtung der zweiten durch den kleineren Winkel. Ihr Daumen zeigt in Richtung des Kreuzprodukts. Die Reihenfolge umkehren kehrt die Richtung um und lässt die Größenordnung unverändert. Wenn die Vektoren parallel sind oder entweder Null ist, ist das Ergebnis $\vec0$.

In einem rechtshändigen kartesischen Koordinatensystem sind die Komponenten
$$
\vec A\times\vec B=
\bigl(A_yB_z-A_zB_y,\;
A_zB_x-A_xB_z,\;
A_xB_y-A_yB_x\bigr).
$$
Liegen $\vec A$ und $\vec B$ in der $xy$ Ebene, verschwinden die $x$ und $y$ Komponenten ihres Kreuzprodukts. Nur der Term $A_xB_y-A_yB_x$ entlang $z$ bleibt erhalten. Mit $x$ nach rechts und $y$ nach oben zeigt die positive $z$ Richtung von der Seite.
:::

:::esempio{titolo="Flächeninhalt und Orientierung in der Ebene"}
Für $\vec A=(3,0,0)$ und $\vec B=(1,2,0)$ ist die Komponente entlang $z$ $3\cdot2-0\cdot1=6$. Das Parallelogramm hat Basis $3$ und senkrechte Höhe $2$, so dass seine Fläche $6$ ist. In der Abbildung ist die Rotation von $\vec A$ bis $\vec B$ gegen den Uhrzeigersinn, wenn man sie von der positiven Seite der $z$ Achse betrachtet. Das Produkt ist daher $(0,0,6)$.

::grafico{uguale=1 xmin=-1.1 xmax=5.4 ymin=-1.2 ymax=4.1 vettori="0,0,3,0,A;0,0,1,2,B" poligoni="0,0 3,0 4,2 1,2" linee="3,0 4,2 1,2" segmenti="1,0,1,2" etichette="1.2,1.07,2;2.6,2.7,+z uscente" titolo="Das Parallelogramm hat den Flächeninhalt $6$. Die Reihenfolge von $A$ nach $B$ bestimmt die positive Richtung entlang $z$."}
:::

:::osservazione{titolo="Prüfung mit Skalarprodukten"}
Das Kreuzprodukt ist orthogonal zu beiden Faktoren. Um eine Berechnung in drei Dimensionen zu überprüfen, nehmen Sie zwei Skalarprodukte. Mit $\vec A=(1,2,0)$ und $\vec B=(0,1,1)$ bekommen wir zum Beispiel $\vec A\times\vec B=(2,-1,1)$. Die Skalarprodukte mit $\vec A$ und $\vec B$ sind $2-2=0$ bzw. $-1+1=0$. Das bestätigt die Orthogonalität. Um die Richtung zu überprüfen, verwenden Sie die rechte Regel oder überprüfen Sie das Vorzeichen einer Komponente mit der Kreuzproduktformel.
:::

:::esempio{titolo="Kreuzprodukt zweier Vektoren mit drei Komponenten"}
$\vec A=(2,-1,3)$ und $\vec B=(1,4,-2)$. Da beide vertikalen Komponenten ungleich Null sind, kann das Kreuzprodukt Komponenten entlang aller drei Achsen haben. Berechnung der Bauteile in der Reihenfolge $x$, $y$, $z$
$$
\begin{aligned}
(\vec A\times\vec B)_x&=(-1)(-2)-3\cdot4=-10\\[6pt]
(\vec A\times\vec B)_y&=3\cdot1-2(-2)=7\\[6pt]
(\vec A\times\vec B)_z&=2\cdot4-(-1)\cdot1=9.
\end{aligned}
$$
Zur Überprüfung der Berechnung, überprüfen Sie, dass $2(-10)-7+3\cdot9=0$ und $(-10)+4\cdot7-2\cdot9=0$. Diese Gleichheiten bestätigen, dass das Ergebnis senkrecht zu beiden Vektoren ist. Die Reihenfolge der Faktoren umzukehren gibt $(10,-7,-9)$ an.
:::

## Drehmoment einer Kraft

:::definizione{#momento titolo="Drehmoment bezüglich eines Punkts"}
$O$ sei der Punkt, an dem die Rotation untersucht werden soll, und $P$ sei der Punkt, an dem die Kraft $\vec F$ wirkt. Der Positionsvektor $\vec r$ läuft von $O$ bis $P$. Der **moment** im Vergleich zu $O$ beträgt $\vec M_O=\vec r\times\vec F$. Seine Größe entspricht der Größe der Kraft mal der Momentarm, der senkrechte Abstand von $O$ zur Wirkungslinie der Kraft. Wenn die Wirkungslinie durch $O$ geht, ist der Momentarm gleich Null und die Kraft erzeugt um diesen Punkt Nulldrehmoment.

In der $xy$er-Ebene erhalten wir $M_{O,z}=r_xF_y-r_yF_x$. Ein positives Drehmoment ist im Uhrzeigersinn, wenn man es von der positiven Seite der $z$ Achse betrachtet. Ein negatives Drehmoment ist im Uhrzeigersinn aus der gleichen Sicht. Die Einheit ist das Newtonmeter. Obwohl es die gleichen Dimensionen wie das Joule hat, bezeichnet das Newton-Meter hier die Einheit des Drehmoments, eine Vektorgröße.
:::

:::esempio{titolo="Schräg an einem Hebel angreifende Kraft"}
Eine Kraft von Komponenten $(3,-6,0)\,\mathrm{N}$ wird auf $0{,}40\,\mathrm{m}$ vom Stift entlang der Achse $x$ positiv aufgebracht. Der Vektor Standort ist $\vec r=(0{,}40;\,0;\,0)\,\mathrm{m}$. Die Figur verwendet verschiedene Skalen für Position und Kraft.
$$
\begin{aligned}
M_{O,z}&=r_xF_y-r_yF_x\\[6pt]
&=0{,}40\,\mathrm{m}\cdot(-6\,\mathrm{N})-0\\[6pt]
&=-2{,}4\,\mathrm{N\,m}.
\end{aligned}
$$
Die Horizontalkomponente der Kraft hat eine Gerade der Wirkung durch den Drehpunkt, so dass es kein Drehmoment produziert. Die vertikale Komponente zeigt nach unten und wirkt rechts vom Drehpunkt. In dieser Position neigt es dazu, den Hebel im Uhrzeigersinn zu drehen, in Übereinstimmung mit dem Vorzeichen des berechneten Drehmoments.

::grafico{assi=0 uguale=1 xmin=-1.2 xmax=6.2 ymin=-3.8 ymax=1.7 riferimento="0.45,-2.3,0,1,x,y" linee="0,0 4,0" vettori="4,0,5.5,-3,F;4,0,4,-3;4,0,5.5,0" segmenti="4,-3,5.5,-3;5.5,0,5.5,-3" punti="0,0,pieno;4,0,pieno,P" etichette="-0.4,0.38,O;0.9,0.3,0,40 m;4.2,-2.35,−6 N;4.5,0.6,3 N" titolo="Die senkrechte Komponente trägt zum Drehmoment bei. Die waagerechte Komponente verläuft parallel zum Hebel."}
:::

:::esempio{titolo="Entgegengesetzte Drehmomente bezüglich desselben Punkts"}
Zwei Abwärtskräfte wirken auf einen horizontalen Hebel. Eine Kraft von $12\,\mathrm{N}$ wird $0{,}30\,\mathrm{m}$ links vom Stift aufgebracht. Eine Kraft von $8\,\mathrm{N}$ wird auf $0{,}45\,\mathrm{m}$ rechts aufgebracht. Die erste ist $r_x<0$ und $F_y<0$, also ist ihr Zeitpunkt positiv und beträgt $3{,}6\,\mathrm{N\,m}$. Die zweite ist $r_x>0$ und $F_y<0$, also ist ihr Zeitpunkt negativ und beträgt $-3{,}6\,\mathrm{N\,m}$. Die beiden Drehmomente stornieren um den Drehpunkt. Die Kräfte zeigen jedoch in die gleiche Richtung, so dass die Netto-Vertikalkraft $20\,\mathrm{N}$ nach unten ist. Die Drehmomentbilanz und die Kraftbilanz beschreiben verschiedene Effekte und werden mit separaten Gleichungen überprüft.
:::

:::osservazione{titolo="Den Bezugspunkt für die Berechnung des Drehmoments wählen"}
Die gleiche Kraft kann unterschiedliche Drehmomente an verschiedenen Punkten erzeugen. Eine nach rechts von einem Drehpunkt einwirkende Abwärtskraft erzeugt ein Drehmoment im Uhrzeigersinn um den Drehpunkt. Sein Drehmoment um den Punkt der Anwendung ist Null, weil der Positionsvektor Null ist. Wenn der gewählte Punkt auf der gleichen vertikalen Geraden liegt wie die Kraft, ist der Momentarm wieder Null. Die Wahl des Punktes ist daher Teil des Problems, auch wenn die Kraft und ihr Anwendungsort bereits bekannt sind.
:::
