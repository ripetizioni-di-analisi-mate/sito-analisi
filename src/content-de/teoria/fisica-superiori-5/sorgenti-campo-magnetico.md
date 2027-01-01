---
titolo: "Quellen des Magnetfelds und Ampère’sches Gesetz"
sommario: "Magnetfelder von geradem Leiter, Leiterschleife und Spule, Kraft zwischen parallelen Drähten und Definition des Ampere. Wir behandeln den magnetischen Fluss, das Gaußsche Gesetz für Magnetfelder, die Zirkulation und das Ampèresche Gesetz mit Anwendungen sowie die magnetischen Eigenschaften von Materialien."
---

## Magnetfeld eines geraden Drahtes

:::osservazione{#esperienza-biot-savart titolo="Die Maße von Biot und Savart"}
Der Versuch von Ørsted zeigt, dass ein stromdurchflossener Draht eine Magnetnadel in seiner Nähe ausrichtet und somit ein Magnetfeld erzeugt. Im Jahr 1820 untersuchten Biot und Savart dieses Feld um einen langen, geraden Draht. Bei verschiedenen Abständen vom Draht und unterschiedlichen Stromstärken zählten sie die Schwingungen einer Magnetnadel. Aus den Messungen schlossen sie, dass das Feld sowohl auf dem Draht als auch auf der radialen Verbindungslinie zum Draht senkrecht steht. Der Feldbetrag ist *direkt* proportional zur Stromstärke und *umgekehrt* proportional zum Abstand.
:::

:::teorema{#legge-biot-savart titolo="Biot-Savart-Gesetz"}
Betrachten wir einen sehr langen geraden Draht, der als ein **unendlich langer Draht** modelliert ist, der Strom $I$ trägt. An einem Punkt, der $r$ vom Draht entfernt ist, ist die Größe des Magnetfeldes
$$
B = \frac{\mu_0 I}{2\pi r} ,
$$
wobei $\mu_0 = 4\pi \cdot 10^{-7}\,\mathrm{T\cdot m/A}$ die **Durchlässigkeit des freien Raumes** ist. Dies ist ein experimentelles Gesetz, das Biot und Savarts Messungen zusammenfasst.

Die Feldlinien sind auf den Draht in Ebenen senkrecht zum Draht zentriert. Die Versen sind mit der **Regel der rechten Hand**: Mit dem Daumen in der Richtung des Stroms zeigen die gebogenen Finger den Weg, in den die Geraden um den Draht drehen. Das Gesetz dient dazu, das Feld in der Nähe von Drähten und Kabeln zu berechnen. Zum Beispiel produziert ein $5{,}0\,\mathrm{A}$-Wegdraht bis zu $2{,}0\,\mathrm{cm}$ das Feld
$$
B = \frac{4\pi \cdot 10^{-7} \cdot 5{,}0}{2\pi \cdot 0{,}020}\,\mathrm{T} = 5{,}0 \cdot 10^{-5}\,\mathrm{T} ,
$$
die in der gleichen Größenordnung wie das Magnetfeld der Erde ist.

::grafico{assi=0 uguale=1 unicolore=1 punti="0,0,pieno" linee="0.160,0.000 0.148,0.061 0.113,0.113 0.061,0.148 0.000,0.160 -0.061,0.148 -0.113,0.113 -0.148,0.061 -0.160,0.000 -0.148,-0.061 -0.113,-0.113 -0.061,-0.148 -0.000,-0.160 0.061,-0.148 0.113,-0.113 0.148,-0.061 0.160,-0.000;1.000,0.000 0.991,0.131 0.966,0.259 0.924,0.383 0.866,0.500 0.793,0.609 0.707,0.707 0.609,0.793 0.500,0.866 0.383,0.924 0.259,0.966 0.131,0.991 0.000,1.000 -0.131,0.991 -0.259,0.966 -0.383,0.924 -0.500,0.866 -0.609,0.793 -0.707,0.707 -0.793,0.609 -0.866,0.500 -0.924,0.383 -0.966,0.259 -0.991,0.131 -1.000,0.000 -0.991,-0.131 -0.966,-0.259 -0.924,-0.383 -0.866,-0.500 -0.793,-0.609 -0.707,-0.707 -0.609,-0.793 -0.500,-0.866 -0.383,-0.924 -0.259,-0.966 -0.131,-0.991 -0.000,-1.000 0.131,-0.991 0.259,-0.966 0.383,-0.924 0.500,-0.866 0.609,-0.793 0.707,-0.707 0.793,-0.609 0.866,-0.500 0.924,-0.383 0.966,-0.259 0.991,-0.131 1.000,-0.000;2.000,0.000 1.983,0.261 1.932,0.518 1.848,0.765 1.732,1.000 1.587,1.218 1.414,1.414 1.218,1.587 1.000,1.732 0.765,1.848 0.518,1.932 0.261,1.983 0.000,2.000 -0.261,1.983 -0.518,1.932 -0.765,1.848 -1.000,1.732 -1.218,1.587 -1.414,1.414 -1.587,1.218 -1.732,1.000 -1.848,0.765 -1.932,0.518 -1.983,0.261 -2.000,0.000 -1.983,-0.261 -1.932,-0.518 -1.848,-0.765 -1.732,-1.000 -1.587,-1.218 -1.414,-1.414 -1.218,-1.587 -1.000,-1.732 -0.765,-1.848 -0.518,-1.932 -0.261,-1.983 -0.000,-2.000 0.261,-1.983 0.518,-1.932 0.765,-1.848 1.000,-1.732 1.218,-1.587 1.414,-1.414 1.587,-1.218 1.732,-1.000 1.848,-0.765 1.932,-0.518 1.983,-0.261 2.000,-0.000;3.000,0.000 2.974,0.392 2.898,0.776 2.772,1.148 2.598,1.500 2.380,1.826 2.121,2.121 1.826,2.380 1.500,2.598 1.148,2.772 0.776,2.898 0.392,2.974 0.000,3.000 -0.392,2.974 -0.776,2.898 -1.148,2.772 -1.500,2.598 -1.826,2.380 -2.121,2.121 -2.380,1.826 -2.598,1.500 -2.772,1.148 -2.898,0.776 -2.974,0.392 -3.000,0.000 -2.974,-0.392 -2.898,-0.776 -2.772,-1.148 -2.598,-1.500 -2.380,-1.826 -2.121,-2.121 -1.826,-2.380 -1.500,-2.598 -1.148,-2.772 -0.776,-2.898 -0.392,-2.974 -0.000,-3.000 0.392,-2.974 0.776,-2.898 1.148,-2.772 1.500,-2.598 1.826,-2.380 2.121,-2.121 2.380,-1.826 2.598,-1.500 2.772,-1.148 2.898,-0.776 2.974,-0.392 3.000,-0.000" vettori="1,0,1,0.8,B;0,2,-0.9,2;-3,0,-3,-0.9;0,-3,0.9,-3" segmenti="0,0,-1.414,1.414" etichette="0.25,0.3,I;-0.95,0.55,r" xmin=-3.6 xmax=3.6 ymin=-3.5 ymax=3.5 titolo="Feldlinien eines geraden Drahts mit dem Strom $I$ aus der Zeichenebene heraus ($\odot$). Sie sind gegen den Uhrzeigersinn gerichtete Kreise um den Draht. Die Feldstärke beträgt $B = \dfrac{\mu_0 I}{2\pi r}$"}

:::

:::osservazione{#simboli-entrante-uscente titolo="Unterlegscheiben senkrecht zur Folie"}
In den Abbildungen ist das Symbol $\odot$ ein Vektor oder Strom, der aus dem Blatt zu dem, der sieht, und das Symbol $\otimes$ ein Vektor oder Strom, der in das Blatt kommt. Das erste Symbol stellt die Spitze eines Pfeils dar, das zweite sein Schaftende. Wenn der Strom aus dem Blatt herauskommt, gibt die rechte Handregel Feldlinien, die gegen den Uhrzeigersinn zurückgelegt wurden; wenn der Strom in das Blatt eindringt, werden die Geraden in Richtung der Zeit gefahren.
:::

:::esempio{#sovrapposizione-fili titolo="Feld aus zwei parallelen Drähten"}
Wenn mehrere Ströme magnetische Felder am gleichen Punkt erzeugen, ist das Gesamtfeld die Vektorsumme der Felder aufgrund der einzelnen Ströme. Diese Eigenschaft wird als das **Überlagerungsprinzip** bezeichnet.

Zwei parallele Drähte sind $10\,\mathrm{cm}$ und von den Ströme $I_1 = 4{,}0\,\mathrm{A}$ und $I_2 = 6{,}0\,\mathrm{A}$ in die gleiche Richtung gefahren. Im Durchschnitt $M$ ist jeder Draht $r = 5{,}0\,\mathrm{cm}$, dann
$$
B_1 = \frac{\mu_0 I_1}{2\pi r} = \frac{2 \cdot 10^{-7} \cdot 4{,}0}{0{,}050}\,\mathrm{T} = 1{,}6 \cdot 10^{-5}\,\mathrm{T} ,
\qquad
B_2 = \frac{2 \cdot 10^{-7} \cdot 6{,}0}{0{,}050}\,\mathrm{T} = 2{,}4 \cdot 10^{-5}\,\mathrm{T} .
$$
Die Ströme sind übereinstimmend und $M$ steht zwischen den beiden Drähten, so dass für die rechte Handregel die beiden Felder in $M$ entgegengesetzte Versen haben. Das Gesamtfeld hat dann Betrag $B_2 - B_1 = 8{,}0 \cdot 10^{-6}\,\mathrm{T}$ und hat die Richtung des Feldes $2$.
:::

## Feld einer Leiterschleife und einer langen Spule

:::teorema{#campo-spira titolo="Feld in der Mitte eines Kreisspirale"}
Eine kreisförmige Leiterschleife mit Radius $R$, die Strom $I$ trägt, erzeugt ein Feld in seiner Mitte senkrecht zur Ebene der Schleife, mit einer Größenordnung
$$
B = \frac{\mu_0 I}{2R} .
$$
Die Verse sind mit der rechten Handregel zu finden: mit den Zehen in des Stromssrichtung in der Luft, der Daumen zeigt die Richtung des Feldes in der Mitte. Eine **Flachspule** von $N$ Überlappende Spirie produziert ein Feld $N$ wenn größer, $B = \dfrac{\mu_0 N I}{2R}$. Die Formel ergibt sich aus der Addition der Beiträge der Merkmale der Atem, mit einer Berechnung, die an der Universität studiert wird; hier wird ohne Demonstration verwendet.

Für eine $5{,}0\,\mathrm{cm}$-Radius-Apertur, die von $4{,}0\,\mathrm{A}$ durchläuft, ist das Feld in der Mitte
$$
B = \frac{4\pi \cdot 10^{-7} \cdot 4{,}0}{2 \cdot 0{,}050}\,\mathrm{T} \approx 5{,}0 \cdot 10^{-5}\,\mathrm{T} ,
$$
und eine Spule von $50$ Spirie mit denselben Dimensionen produziert $2{,}5 \cdot 10^{-3}\,\mathrm{T}$.

::grafico{assi=0 uguale=1 punti="0,1.2,pieno;0,0,pieno,O" curve="0.45*cos(t),1.2*sin(t),0,6.29" legenda=0 linee="0.160,1.200 0.148,1.261 0.113,1.313 0.061,1.348 0.000,1.360 -0.061,1.348 -0.113,1.313 -0.148,1.261 -0.160,1.200 -0.148,1.139 -0.113,1.087 -0.061,1.052 -0.000,1.040 0.061,1.052 0.113,1.087 0.148,1.139 0.160,1.200;0.160,-1.200 0.148,-1.139 0.113,-1.087 0.061,-1.052 0.000,-1.040 -0.061,-1.052 -0.113,-1.087 -0.148,-1.139 -0.160,-1.200 -0.148,-1.261 -0.113,-1.313 -0.061,-1.348 -0.000,-1.360 0.061,-1.348 0.113,-1.313 0.148,-1.261 0.160,-1.200;-0.113,-1.313 0.113,-1.087;-0.113,-1.087 0.113,-1.313" segmenti="-2.2,0,2.6,0" vettori="0,0,1.6,0,B" etichette="0.3,1.55,I;0.3,-1.6,I;2.4,-0.3,asse" xmin=-2.4 xmax=3 ymin=-1.8 ymax=1.8 titolo="Leiterschleife von der Seite. Oben tritt der Strom aus der Zeichenebene aus ($\odot$), unten ein ($\otimes$). Im Mittelpunkt $O$ steht das Feld senkrecht auf der Schleifenebene und hat den Betrag $B = \dfrac{\mu_0 I}{2R}$"}

:::

:::osservazione{#spira-come-magnete titolo="Die Luft atmet wie ein kleiner Magnet"}
Die Feldlinien einer Stromschleife treten in eine Seitenfläche ein und verlassen das andere, wie sie es für einen scheibenförmigen Magneten tun. Die Fläche, in dem die Geraden entstehen, wirkt als Nordpol, und das andere wirkt als Südpol. Zwei koaxiale Schlaufen, die Ströme in die gleiche Richtung tragen, ziehen daher an, ebenso wie zwei Magnete auf derselben Achse anziehen, wenn der Nordpol eines der einen dem Südpol des anderen gegenübersteht. Das magnetische Moment der Schleife, $\vec{\mu} = I S\,\hat{n}$, das im Kapitel über Magnetfelder und die Lorentzkraft eingeführt wurde, zeigt in die gleiche Richtung wie das Feld in der Mitte.
:::

:::definizione{#solenoide titolo="Zylinderspule"}
Ein **solenoid** ist ein mit Propeller gewickelter Draht auf einem Zylinder mit dichten, nebeneinander liegenden Späne. Wenn die Länge $\ell$ des Magneten viel größer ist als der Radius seiner Drehungen, ist das Feld innen **uniform** und parallel zur Achse, während das Feld außen vernachlässigbar ist. Für $N$ Umdrehungen, die Strom $I$ tragen, ist das Feld innen
$$
B = \mu_0\,\frac{N}{\ell}\,I = \mu_0\, n I ,
$$
wobei $n = \dfrac{N}{\ell}$ die Anzahl der Spule pro Längeneinheit ist. Die Formel wird mit dem Ampere Theorem gewonnen. Der innere Feldweg ist wie der Sprudel, und der Magnet hat einen Nordpol und einen Südpol an beiden Enden, wie ein Stabmagnet.

Das Magnetoid dient dazu, im Labor ein homogenes Magnetfeld von bekannter Bedeutung zu erzeugen. Zum Beispiel, $400$ Spirie auf $20\,\mathrm{cm}$ eingewickelt geben $n = 2{,}0 \cdot 10^{3}$ spirie pro Meter; mit $I = 2{,}5\,\mathrm{A}$ ist das innere Feld $B = 4\pi \cdot 10^{-7} \cdot 2{,}0 \cdot 10^{3} \cdot 2{,}5\,\mathrm{T} \approx 6{,}3 \cdot 10^{-3}\,\mathrm{T}$.
:::

## Kraft zwischen zwei parallelen Drähten und Definition des Ampere

:::richiamo{titolo="Magnetkraft auf einem geraden Draht"}
Ein gerader Draht der Länge $\ell$, der Strom $I$ in einem homogenen Magnetfeld $\vec{B}$ trägt, erfährt die Kraft $\vec{F} = I\,\vec{\ell} \times \vec{B}$, wo $\vec{\ell}$ eine Stärke $\ell$ hat und in die Richtung des Stroms zeigt. Wenn der Draht senkrecht zum Feld ist, hat die Kraft eine Stärke $F = I \ell B$.
:::

::::teorema{#forza-tra-fili titolo="Kraft zwischen zwei parallelen Drähten"}
Zwei unendlich lange, gerade, parallele Drähte einen Abstand $d$ auseinander in einem Vakuum tragen Ströme $I_1$ und $I_2$. Ein Abschnitt der Länge $\ell$ der beiden Draht Erfahrungen eine Kraft senkrecht zu den Drähten, der Größenordnung
$$
F = \frac{\mu_0 I_1 I_2\,\ell}{2\pi d} .
$$
Die Kraft ist **attraktiv**, wenn die Ströme in die gleiche Richtung und **repulsiv** sind, wenn sie sich in entgegengesetzte Richtungen befinden. Die Kräfte auf den beiden Drähten haben gleiche Größen und entgegengesetzte Richtungen, wie es Newtons drittes Gesetz verlangt.

Zum Beispiel tauschen zwei $5{,}0\,\mathrm{cm}$ Kabel, die $10\,\mathrm{A}$ und $20\,\mathrm{A}$ Strecken entfernt sind, auf einem $2{,}0\,\mathrm{m}$-Streckenabschnitt die Kraft aus
$$
F = \frac{4\pi \cdot 10^{-7} \cdot 10 \cdot 20 \cdot 2{,}0}{2\pi \cdot 0{,}050}\,\mathrm{N} = 1{,}6 \cdot 10^{-3}\,\mathrm{N} .
$$

::grafico{assi=0 uguale=1 linee="3.680,3.000 3.670,3.050 3.642,3.092 3.600,3.120 3.550,3.130 3.500,3.120 3.458,3.092 3.430,3.050 3.420,3.000 3.430,2.950 3.458,2.908 3.500,2.880 3.550,2.870 3.600,2.880 3.642,2.908 3.670,2.950 3.680,3.000;3.458,2.908 3.642,3.092;3.458,3.092 3.642,2.908;0,0 0,4;3,0 3,4" vettori="0,0.4,0,1.4,I₁;3,0.4,3,1.4,I₂;0,2.2,0.9,2.2,F;3,2.2,2.1,2.2,F" segmenti="0,3.7,3,3.7" punti="0,2.2,pieno;3,2.2,pieno" etichette="1.42,3.85,d;3.8,3.25,B₁" xmin=-1 xmax=4.4 ymin=-0.3 ymax=4.2 titolo="Zwei parallele Drähte mit gleichgerichteten Strömen. Am zweiten Draht zeigt das Feld $\vec{B}_1$ des ersten in die Zeichenebene hinein ($\otimes$). Beide Kräfte wirken anziehend"}

:::dimostrazione
Die Idee ist, das Feld des ersten Drahtes in der Position des zweiten zu berechnen und dann auf den zweiten Draht die Formel der Kraft auf einen geraden Draht anzuwenden.

Nach dem Gesetz von Biot-Savart, an jedem Punkt des Drahtes $2$ das Feld produziert durch Draht $1$ hat den Betrag
$$
B_1 = \frac{\mu_0 I_1}{2\pi d} .
$$
Alle Punkte des Drahts $2$ haben den gleichen Abstand von $d$ zum Draht $1$, so dass Feld $B_1$ das gleiche Modul entlang des gesamten Drahts $2$ hat. Die Feldlinien des Drahts $1$ sind umgebend auf dem Draht $1$, daher ist $\vec{B}_1$ senkrecht zum Draht $2$ und hat die gleiche Richtung in allen Punkten. Der Draht $2$ befindet sich dann in einem homogenen Feld senkrecht zu ihm, und die Kraft auf einem Abschnitt von $\ell$ Länge hat den Betrag
$$
F = I_2\,\ell\,B_1 = I_2\,\ell\,\frac{\mu_0 I_1}{2\pi d} = \frac{\mu_0 I_1 I_2\,\ell}{2\pi d} .
$$
Um die Richtung zu finden, betrachten Sie die Figur, mit beiden Strömen nach oben fließen. Durch die rechte Regel, das Feld der Draht $1$ bei Draht $2$ Punkte in die Seite. Das Kreuzprodukt $\vec{\ell} \times \vec{B}_1$, mit $\vec{\ell}$ nach oben und $\vec{B}_1$ in die Seite, zeigt nach links, in Richtung Draht $1$, so dass die Kraft attraktiv ist. Wenn $I_2$ in die entgegengesetzte Richtung fließt, kehrt Vektor $\vec{\ell}$ um, und so auch die Kraft, die abstoßend wird.
:::
::::

:::definizione{#definizione-ampere titolo="Definition des Ampere"}
Bis 2019 wurde das **ampere** als Kraft zwischen zwei parallelen Drähten definiert. Nach dieser Definition ist ein Ampere der konstante Strom, der, wenn er in zwei unendlich langen, geraden parallelen Drähten mit vernachlässigbarem Querschnitt gehalten wird, der $1\,\mathrm{m}$ auseinander in einem Vakuum platziert wird, eine Kraft von $2 \cdot 10^{-7}\,\mathrm{N}$ zwischen den Drähten für jeden Meter Länge erzeugt. Der Wert kann mit der Formel für die Kraft zwischen den Drähten überprüft werden:
$$
\frac{F}{\ell} = \frac{4\pi \cdot 10^{-7} \cdot 1 \cdot 1}{2\pi \cdot 1}\,\mathrm{N/m} = 2 \cdot 10^{-7}\,\mathrm{N/m} .
$$
Diese Definition bezog sich auf die Stromeinheit mit mechanischen Kraft- und Längenmessungen, und die Coulomb wurde entsprechend als $1\,\mathrm{A\cdot s}$ definiert. Nach dem 2019 setzt das Internationale System den genauen Wert der Grundlast $e$, und das Ampere entspricht dem Übergang von etwa $6{,}24 \cdot 10^{18}$ Grundladungen pro Sekunde. Der Wert von $\mu_0$ bleibt $4\pi \cdot 10^{-7}\,\mathrm{T\cdot m/A}$ bis innerhalb eines Teils pro Milliarde.
:::

## Magnetischer Fluss und gaußsches Gesetz

:::definizione{#flusso-campo-magnetico titolo="Magnetischer Fluss"}
Betrachten Sie eine Oberfläche $S$ und wählen Sie eine der beiden Richtungen normal zu ihm. Die Oberfläche so klein teilen, dass jeder als flach und das Feld als konstant behandelt werden kann. Definieren Sie für jedes Stück des Bereichs $\Delta S$ den Vektor $\Delta\vec{S} = \Delta S\,\hat{n}$, wobei $\hat{n}$ der Einheitsvektor senkrecht zum Stück ist und in die gewählte Richtung zeigt. Der **magnetische Fluss** bis $S$ ist die Summe der Skalarprodukte
$$
\Phi(\vec{B}) = \sum \vec{B} \cdot \Delta\vec{S} = \sum B\,\Delta S \cos\theta ,
$$
wobei $\theta$ der Winkel zwischen $\vec{B}$ und $\hat{n}$ auf jedem Stück ist. Die Maßeinheit ist der **weber**, $1\,\mathrm{Wb} = 1\,\mathrm{T\cdot m^2}$.

Wenn die Fläche flach ist, mit Fläche $S$, und das Feld ist gleich, haben alle Terme in der Summe die gleichen $\theta$, so
$$
\Phi(\vec{B}) = B S \cos\theta .
$$
Der Fluss ist am größten, wenn das Feld senkrecht zur Oberfläche ist ($\theta = 0^\circ$), Null, wenn das Feld parallel zur Oberfläche ist ($\theta = 90^\circ$) und negativ, wenn das Feld durch die Oberfläche in der Richtung gegen die Normale geht. Für ein Quadrat der Seite $10\,\mathrm{cm}$ in einem homogenen Feld von $0{,}20\,\mathrm{T}$, mit $\theta = 60^\circ$, hat es $\Phi(\vec{B}) = 0{,}20 \cdot 0{,}010 \cdot \cos 60^\circ\,\mathrm{Wb} = 1{,}0 \cdot 10^{-3}\,\mathrm{Wb}$. Veränderungen im Fluss führen zu induzierten Strömen, die im Kapitel über elektromagnetische Induktion untersucht werden.

::grafico{assi=0 uguale=1 unicolore=1 linee="2.5,0.6 3.7,3.4" vettori="-0.5,0.6,1.3,0.6;-0.5,1.6,1.3,1.6,B;-0.5,2.6,1.3,2.6;-0.5,3.6,1.3,3.6;3.100,2.000,4.295,1.488,n̂" segmenti="3.100,2.000,4.7,2.000" punti="3.100,2.000,pieno" etichette="4.25,1.82,θ;2.2,3.2,S" xmin=-0.8 xmax=5 ymin=0.2 ymax=4 titolo="Ebene Fläche $S$ von der Seite in einem homogenen Feld $\vec{B}$. Der Fluss beträgt $\Phi(\vec{B}) = B S \cos\theta$, wobei $\theta$ der Winkel zwischen $\vec{B}$ und dem Einheitsnormalenvektor $\hat{n}$ ist"}

:::

:::attenzione
Der Fluss und das Feld sind unterschiedliche Größen. Das Feld ist ein Vektor, der an jedem Punkt definiert ist und in Tesla gemessen wird; der Fluss ist eine mit einer Oberfläche verbundene Zahl und wird im Weber gemessen. Zwei Späne im gleichen gleichmäßigen Bereich wie $0{,}20\,\mathrm{T}$, senkrecht zum Feld, mit $0{,}010\,\mathrm{m^2}$ und $0{,}040\,\mathrm{m^2}$ Flächen, werden durch verschiedene Ströme, $2{,}0 \cdot 10^{-3}\,\mathrm{Wb}$ und $8{,}0 \cdot 10^{-3}\,\mathrm{Wb}$ durchquert. Ein parallel zum gleichen Feld atmender Luftstrom ist null, obwohl das Feld an seinen Punkten $0{,}20\,\mathrm{T}$ wert ist.
:::

:::teorema{#teorema-gauss-magnetismo titolo="Gauß-Theorie für Magnetfeld"}
Für eine geschlossene Oberfläche wird die Normale gewählt, um nach außen zu zeigen. Der Fluss des Magnetfeldes durch *jede* geschlossene Fläche ist Null:
$$
\Phi_{S}(\vec{B}) = 0 .
$$
Es ist ein experimentelles Gesetz, eines der Prinzipien des Elektromagnetismus. Für das elektrische Feld gibt Gauß Theorem $\Phi(\vec{E}) = \dfrac{Q}{\varepsilon_0}$, wo $Q$ die von der Oberfläche umgebene Ladung ist; das Gesetz für das Magnetfeld hat die gleiche Form mit $0$ pro zweitem Mitglied, so dass keine geschlossene Oberfläche schließt magnetische Feldquellen ähnlich wie elektrische Ladungen.

Das Theorem dient dazu festzustellen, welche Magnetfelder möglich sind. Zum Beispiel ist ein Würfel der Seite $5{,}0\,\mathrm{cm}$ in einem gleichmäßigen Bereich von $0{,}30\,\mathrm{T}$ senkrecht zu zwei Seiten eingetaucht. Durch die Seitenfläche, durch das das Feld eindringt, ist der Fluss $-0{,}30 \cdot 0{,}050^2\,\mathrm{Wb} = -7{,}5 \cdot 10^{-4}\,\mathrm{Wb}$ durch das gegenüberliegende Seitenfläche $+7{,}5 \cdot 10^{-4}\,\mathrm{Wb}$, und durch die anderen vier Seiten parallel zum Feld ist null; die Summe ist also null, wie das Theorem vorhersagt.
:::

:::osservazione{#assenza-monopoli titolo="Keine magnetischen Monopole"}
Die elektrischen Feldlinien beginnen bei den positiven Ladungen und enden auf den negativen Ladungen. Eine isolierte Magnetlast, d. h. ein Nordpol oder ein Südpol allein, würde als **magnetisches Monopol** bezeichnet, und eine geschlossene Oberfläche, die ihn umschließt, würde durch einen anderen Strom als Null hindurchgehen. Gauß's Theorie für Magnetismus drückt die experimentelle Tatsache aus, dass die magnetischen Monopole nie beobachtet wurden. Die Magnetfeldlinien sind somit **geschlossene Geraden**: Jede Linie, die aus einer geschlossenen Fläche herauskommt, ist an einem anderen Punkt zu sehen. Wenn man einen Balkenmagneten in zwei Teile bricht, erhält man zwei Magnete, die jeweils mit seinem Nordpol und seinem Südpol versehen sind.
:::

## Zirkulation des Magnetfelds und ampèresches Gesetz

:::definizione{#circuitazione-campo-magnetico titolo="Zirkulation des Magnetfelds"}
Betrachten Sie einen geschlossenen Pfad $\gamma$ und wählen Sie eine Richtung um ihn herum. Teilen Sie den Pfad in Segmente so klein, dass jeder als gerade und das Feld entlang als konstant behandelt werden kann. Verbinden Sie mit jedem Segment einen Verschiebungsvektor $\Delta\vec{\ell}$ Tangente auf den Pfad und zeigt in die gewählte Richtung. Die **Zirkulation** des Magnetfeldes um $\gamma$ ist die Summe der Skalarprodukte
$$
\Gamma_\gamma(\vec{B}) = \sum \vec{B} \cdot \Delta\vec{\ell} = \sum B\,\Delta\ell \cos\alpha ,
$$
wobei $\alpha$ der Winkel zwischen $\vec{B}$ und $\Delta\vec{\ell}$ auf jedem Segment ist. Die Einheit ist $\mathrm{T\cdot m}$.

Zwei einfache Fälle ermöglichen es, sie zu berechnen. Auf Streckenabschnitten, bei denen $\vec{B}$ senkrecht zur Linie ist, ist der Beitrag null, da $\cos 90^\circ = 0$. Bei Streckenabschnitten, bei denen $\vec{B}$ an der Strecke tangential ist, die mit der Strecke und dem konstanten Modul übereinstimmen, beträgt der Beitrag $B$ für die Länge des Streckenabschnitts. In einem homogenen Feld von $0{,}050\,\mathrm{T}$ wird beispielsweise ein Quadrat von Seite $20\,\mathrm{cm}$ mit zwei Seiten parallel zum Feld betrachtet. Die Seite in Richtung des Feldes führt $0{,}050 \cdot 0{,}20\,\mathrm{T\cdot m} = 1{,}0 \cdot 10^{-2}\,\mathrm{T\cdot m}$, die andere Seite gibt $-1{,}0 \cdot 10^{-2}\,\mathrm{T\cdot m}$ und die anderen beiden Seiten geben Null, so dass die Kreisläufe ist nichts.
:::

:::definizione{#correnti-concatenate titolo="Umschlossene Ströme"}
Ein Strom wird **mit geschlossener Gerade $\gamma$ verkettet** genannt, wenn er eine Fläche durchquert, die $\gamma$ als Rand hat; die Ströme, die von der Geraden ausgehen, werden nicht verkettet. Das Vorzeichen der verketteten Ströme wird mit der rechten Handregel festgelegt: mit den Zehen in der Pfadrichtung von $\gamma$ gefaltet, zeigt der Daumen die Richtung der positiven Ströme an. Für eine Gerade in der Ebene des Blattes, das gegen den Uhrzeigersinn gelaufen ist, sind die Ströme aus dem Blatt positiv und die kommenden sind negativ.

In der Abbildung, mit $I_1 = 3{,}0\,\mathrm{A}$, $I_2 = 5{,}0\,\mathrm{A}$ und $I_3$ aus der Linie, ist die Summe der verketteten Ströme $I_1 - I_2 = -2{,}0\,\mathrm{A}$.

::grafico{assi=0 uguale=1 punti="-1.2,0.4,pieno;4.4,1.5,pieno" curve="3*cos(t)+0.3*cos(2*t),2*sin(t)+0.2*sin(3*t),0,6.29" legenda=0 linee="-1.050,0.400 -1.061,0.457 -1.094,0.506 -1.143,0.539 -1.200,0.550 -1.257,0.539 -1.306,0.506 -1.339,0.457 -1.350,0.400 -1.339,0.343 -1.306,0.294 -1.257,0.261 -1.200,0.250 -1.143,0.261 -1.094,0.294 -1.061,0.343 -1.050,0.400;1.150,-0.500 1.139,-0.443 1.106,-0.394 1.057,-0.361 1.000,-0.350 0.943,-0.361 0.894,-0.394 0.861,-0.443 0.850,-0.500 0.861,-0.557 0.894,-0.606 0.943,-0.639 1.000,-0.650 1.057,-0.639 1.106,-0.606 1.139,-0.557 1.150,-0.500;0.894,-0.606 1.106,-0.394;0.894,-0.394 1.106,-0.606;4.550,1.500 4.539,1.557 4.506,1.606 4.457,1.639 4.400,1.650 4.343,1.639 4.294,1.606 4.261,1.557 4.250,1.500 4.261,1.443 4.294,1.394 4.343,1.361 4.400,1.350 4.457,1.361 4.506,1.394 4.539,1.443 4.550,1.500" vettori="0.4,1.82,-0.5,1.82" etichette="-0.95,0.62,I₁;1.25,-0.3,I₂;4.65,1.7,I₃;2.55,2.0,γ" xmin=-3.6 xmax=5.4 ymin=-2.5 ymax=2.5 titolo="Die Kurve $\gamma$ wird gegen den Uhrzeigersinn durchlaufen. Daher zählen herausfließende Ströme ($\odot$) positiv. Die umschlossenen Ströme ergeben $I_1 - I_2$. Der Strom $I_3$ liegt außerhalb"}

:::

:::teorema{#teorema-di-ampere titolo="Ampèresches Gesetz"}
Bei Strömen, die in der Zeit konstant sind, entspricht die Zirkulation des Magnetfeldes um einen geschlossenen Pfad $\gamma$ $\mu_0$ mal der Summe der Ströme, die von $\gamma$ eingeschlossen sind:
$$
\Gamma_\gamma(\vec{B}) = \mu_0 \sum I_{\text{umschl}} .
$$
Das Theorem wird im Allgemeinen aus dem Biot-Savart-Gesetz mit Instrumenten abgeleitet, die an der Universität studiert werden; bei einem geraden Draht ist die Prüfung eine direkte Berechnung.

Das Gesetz gibt die Zirkulation, ohne das Feld an jeder Stelle zu verlangen. Für eine Gerade, die die Ströme $I_1 = 3{,}0\,\mathrm{A}$ und $I_2 = 5{,}0\,\mathrm{A}$ fließt, wird
$$
\Gamma_\gamma(\vec{B}) = 4\pi \cdot 10^{-7} \cdot (3{,}0 - 5{,}0)\,\mathrm{T\cdot m} \approx -2{,}5 \cdot 10^{-6}\,\mathrm{T\cdot m} ,
$$
und dem Strom $I_3$ erscheint nicht, obwohl sein Feld an Punkten auf $\gamma$ nicht Null ist. Wenn es genügend Symmetrie gibt, gibt das Gesetz auch das Feld selbst, wie in einem Magnetoid, einem dicken Draht oder einem Toroid.
:::

::::teorema{#verifica-ampere-filo titolo="Schaltung um einen geraden Draht"}
Sowohl $\gamma$ als auch ein Radius von $r$, in einer Ebene senkrecht zu einem undefinierten geraden Draht, der durch den Strom $I$ gefahren wird, mit der Mitte auf dem Draht und in Richtung der rechten Handregel gefahren. Dann gilt
$$
\Gamma_\gamma(\vec{B}) = \mu_0 I ,
$$
unabhängig vom Radius $r$. Dies ist das Ergebnis, das durch Ampères Gesetz vorhergesagt wird, weil der Kreis nur aktuelle $I$ umfasst, die als positiv gezählt werden. Mit $I = 10\,\mathrm{A}$ ist die Zirkulation $4\pi \cdot 10^{-7} \cdot 10\,\mathrm{T\cdot m} \approx 1{,}3 \cdot 10^{-5}\,\mathrm{T\cdot m}$ wert, sowohl für einen Umfang von $1\,\mathrm{cm}$ als auch für einen Umfang von $1\,\mathrm{m}$.

::grafico{assi=0 uguale=1 punti="0,0,pieno" linee="0.150,0.000 0.139,0.057 0.106,0.106 0.057,0.139 0.000,0.150 -0.057,0.139 -0.106,0.106 -0.139,0.057 -0.150,0.000 -0.139,-0.057 -0.106,-0.106 -0.057,-0.139 -0.000,-0.150 0.057,-0.139 0.106,-0.106 0.139,-0.057 0.150,-0.000;2.000,0.000 1.983,0.261 1.932,0.518 1.848,0.765 1.732,1.000 1.587,1.218 1.414,1.414 1.218,1.587 1.000,1.732 0.765,1.848 0.518,1.932 0.261,1.983 0.000,2.000 -0.261,1.983 -0.518,1.932 -0.765,1.848 -1.000,1.732 -1.218,1.587 -1.414,1.414 -1.587,1.218 -1.732,1.000 -1.848,0.765 -1.932,0.518 -1.983,0.261 -2.000,0.000 -1.983,-0.261 -1.932,-0.518 -1.848,-0.765 -1.732,-1.000 -1.587,-1.218 -1.414,-1.414 -1.218,-1.587 -1.000,-1.732 -0.765,-1.848 -0.518,-1.932 -0.261,-1.983 -0.000,-2.000 0.261,-1.983 0.518,-1.932 0.765,-1.848 1.000,-1.732 1.218,-1.587 1.414,-1.414 1.587,-1.218 1.732,-1.000 1.848,-0.765 1.932,-0.518 1.983,-0.261 2.000,-0.000" segmenti="0,0,1.414,1.414" vettori="0,2,-1.1,2,B;-1.414,-1.414,-0.85,-1.98,Δℓ" etichette="0.25,-0.35,I;0.55,0.95,r" xmin=-2.8 xmax=2.8 ymin=-2.6 ymax=2.6 titolo="Kreis mit Radius $r$ um den Draht gegen den Uhrzeigersinn durchlaufen. Überall verläuft $\vec{B}$ tangential und gleichgerichtet mit $\Delta\vec{\ell}$. Daher gilt $\Gamma(\vec{B}) = B \cdot 2\pi r$"}

:::dimostrazione
Die Idee ist, dass das Feld im Umfang immer tangential ist und immer dasselbe Modul hat, so dass die Summe, die die Zirkulation definiert, auf ein Produkt reduziert wird.

Nach dem Biot-Savart-Gesetz sind die Geraden des Drahtfeldes auf den Draht zentriert, so dass das Feld an jedem Punkt von $\gamma$ tangential bei $\gamma$ ist. Der Umfang ist in Richtung der Feldlinien gelaufen, so dass jeder $\Delta\vec{\ell}$ mit $\vec{B}$ und $\cos\alpha = 1$ übereinstimmt. Alle Punkte von $\gamma$ sind $r$ vom Draht entfernt, so dass das Feld in allen das gleiche Betrag $B = \dfrac{\mu_0 I}{2\pi r}$, das Sie in der Summe sammeln können:
$$
\Gamma_\gamma(\vec{B}) = \sum B\,\Delta\ell = B \sum \Delta\ell = B \cdot 2\pi r .
$$
Die Längen der Segmente addieren sich zum Umfang, $2\pi r$. Der Wert von $B$ wird ersetzt
$$
\Gamma_\gamma(\vec{B}) = \frac{\mu_0 I}{2\pi r} \cdot 2\pi r = \mu_0 I .
$$
Der Radius $r$ löscht, so dass die Zirkulation unabhängig von dem Kreis gewählt wird.
:::
::::

:::osservazione{#campo-non-conservativo titolo="Magnetfeld ist nicht vorbeugend"}
Das elektrostatische Feld hat nichts entlang jeder geschlossenen Linie, und deshalb ist es konservative und erlaubt ein Potential. Das Magnetfeld hat hingegen eine andere Kreisung als Null an den Geraden, die einen Strom verketten, wie die Überprüfung für geraden Draht zeigt. Das Magnetfeld also **ist nicht vorläufig**, und für sie wird keine potentielle Energie definiert als für das elektrostatische Feld.
:::

## Anwendungen des ampèreschen Gesetzes

::::teorema{#campo-solenoide titolo="Feld im Inneren einer Zylinderspule"}
Betrachten Sie ein sehr langes Magnet mit $n$ Umdrehungen pro Einheit Länge, die Strom $I$ tragen. Wie Messungen zeigen, kann das Feld im Inneren weit von den Enden als gleichförmig und parallel zur Achse und das Feld außen als vernachlässigbar genommen werden. Die Größe des internen Feldes ist dann
$$
B = \mu_0\, n I .
$$
Das Feld ist unabhängig vom Radius des Magnets und von der Position in ihm.

::grafico{assi=0 uguale=1 punti="0.250,1.000,pieno;0.750,1.000,pieno;1.250,1.000,pieno;1.750,1.000,pieno;2.250,1.000,pieno;2.750,1.000,pieno;3.250,1.000,pieno;3.750,1.000,pieno" linee="0.380,1.000 0.370,1.050 0.342,1.092 0.300,1.120 0.250,1.130 0.200,1.120 0.158,1.092 0.130,1.050 0.120,1.000 0.130,0.950 0.158,0.908 0.200,0.880 0.250,0.870 0.300,0.880 0.342,0.908 0.370,0.950 0.380,1.000;0.380,-1.000 0.370,-0.950 0.342,-0.908 0.300,-0.880 0.250,-0.870 0.200,-0.880 0.158,-0.908 0.130,-0.950 0.120,-1.000 0.130,-1.050 0.158,-1.092 0.200,-1.120 0.250,-1.130 0.300,-1.120 0.342,-1.092 0.370,-1.050 0.380,-1.000;0.158,-1.092 0.342,-0.908;0.158,-0.908 0.342,-1.092;0.880,1.000 0.870,1.050 0.842,1.092 0.800,1.120 0.750,1.130 0.700,1.120 0.658,1.092 0.630,1.050 0.620,1.000 0.630,0.950 0.658,0.908 0.700,0.880 0.750,0.870 0.800,0.880 0.842,0.908 0.870,0.950 0.880,1.000;0.880,-1.000 0.870,-0.950 0.842,-0.908 0.800,-0.880 0.750,-0.870 0.700,-0.880 0.658,-0.908 0.630,-0.950 0.620,-1.000 0.630,-1.050 0.658,-1.092 0.700,-1.120 0.750,-1.130 0.800,-1.120 0.842,-1.092 0.870,-1.050 0.880,-1.000;0.658,-1.092 0.842,-0.908;0.658,-0.908 0.842,-1.092;1.380,1.000 1.370,1.050 1.342,1.092 1.300,1.120 1.250,1.130 1.200,1.120 1.158,1.092 1.130,1.050 1.120,1.000 1.130,0.950 1.158,0.908 1.200,0.880 1.250,0.870 1.300,0.880 1.342,0.908 1.370,0.950 1.380,1.000;1.380,-1.000 1.370,-0.950 1.342,-0.908 1.300,-0.880 1.250,-0.870 1.200,-0.880 1.158,-0.908 1.130,-0.950 1.120,-1.000 1.130,-1.050 1.158,-1.092 1.200,-1.120 1.250,-1.130 1.300,-1.120 1.342,-1.092 1.370,-1.050 1.380,-1.000;1.158,-1.092 1.342,-0.908;1.158,-0.908 1.342,-1.092;1.880,1.000 1.870,1.050 1.842,1.092 1.800,1.120 1.750,1.130 1.700,1.120 1.658,1.092 1.630,1.050 1.620,1.000 1.630,0.950 1.658,0.908 1.700,0.880 1.750,0.870 1.800,0.880 1.842,0.908 1.870,0.950 1.880,1.000;1.880,-1.000 1.870,-0.950 1.842,-0.908 1.800,-0.880 1.750,-0.870 1.700,-0.880 1.658,-0.908 1.630,-0.950 1.620,-1.000 1.630,-1.050 1.658,-1.092 1.700,-1.120 1.750,-1.130 1.800,-1.120 1.842,-1.092 1.870,-1.050 1.880,-1.000;1.658,-1.092 1.842,-0.908;1.658,-0.908 1.842,-1.092;2.380,1.000 2.370,1.050 2.342,1.092 2.300,1.120 2.250,1.130 2.200,1.120 2.158,1.092 2.130,1.050 2.120,1.000 2.130,0.950 2.158,0.908 2.200,0.880 2.250,0.870 2.300,0.880 2.342,0.908 2.370,0.950 2.380,1.000;2.380,-1.000 2.370,-0.950 2.342,-0.908 2.300,-0.880 2.250,-0.870 2.200,-0.880 2.158,-0.908 2.130,-0.950 2.120,-1.000 2.130,-1.050 2.158,-1.092 2.200,-1.120 2.250,-1.130 2.300,-1.120 2.342,-1.092 2.370,-1.050 2.380,-1.000;2.158,-1.092 2.342,-0.908;2.158,-0.908 2.342,-1.092;2.880,1.000 2.870,1.050 2.842,1.092 2.800,1.120 2.750,1.130 2.700,1.120 2.658,1.092 2.630,1.050 2.620,1.000 2.630,0.950 2.658,0.908 2.700,0.880 2.750,0.870 2.800,0.880 2.842,0.908 2.870,0.950 2.880,1.000;2.880,-1.000 2.870,-0.950 2.842,-0.908 2.800,-0.880 2.750,-0.870 2.700,-0.880 2.658,-0.908 2.630,-0.950 2.620,-1.000 2.630,-1.050 2.658,-1.092 2.700,-1.120 2.750,-1.130 2.800,-1.120 2.842,-1.092 2.870,-1.050 2.880,-1.000;2.658,-1.092 2.842,-0.908;2.658,-0.908 2.842,-1.092;3.380,1.000 3.370,1.050 3.342,1.092 3.300,1.120 3.250,1.130 3.200,1.120 3.158,1.092 3.130,1.050 3.120,1.000 3.130,0.950 3.158,0.908 3.200,0.880 3.250,0.870 3.300,0.880 3.342,0.908 3.370,0.950 3.380,1.000;3.380,-1.000 3.370,-0.950 3.342,-0.908 3.300,-0.880 3.250,-0.870 3.200,-0.880 3.158,-0.908 3.130,-0.950 3.120,-1.000 3.130,-1.050 3.158,-1.092 3.200,-1.120 3.250,-1.130 3.300,-1.120 3.342,-1.092 3.370,-1.050 3.380,-1.000;3.158,-1.092 3.342,-0.908;3.158,-0.908 3.342,-1.092;3.880,1.000 3.870,1.050 3.842,1.092 3.800,1.120 3.750,1.130 3.700,1.120 3.658,1.092 3.630,1.050 3.620,1.000 3.630,0.950 3.658,0.908 3.700,0.880 3.750,0.870 3.800,0.880 3.842,0.908 3.870,0.950 3.880,1.000;3.880,-1.000 3.870,-0.950 3.842,-0.908 3.800,-0.880 3.750,-0.870 3.700,-0.880 3.658,-0.908 3.630,-0.950 3.620,-1.000 3.630,-1.050 3.658,-1.092 3.700,-1.120 3.750,-1.130 3.800,-1.120 3.842,-1.092 3.870,-1.050 3.880,-1.000;3.658,-1.092 3.842,-0.908;3.658,-0.908 3.842,-1.092" segmenti="1,0.35,3,0.35;3,0.35,3,1.9;3,1.9,1,1.9;1,1.9,1,0.35" vettori="0.4,-0.45,3.6,-0.45,B" etichette="0.85,0.15,a;3.15,0.15,b;3.15,2.1,c;0.85,2.1,d;2.0,0.55,h" xmin=-0.3 xmax=4.3 ymin=-1.5 ymax=2.4 titolo="Spulenquerschnitt. Oben fließt der Strom aus der Zeichenebene heraus ($\odot$), unten hinein ($\otimes$). Entlang des Rechtecks $abcd$ trägt nur die innere Seite $ab$ zur Zirkulation bei"}

:::dimostrazione
Wenden Sie Ampères Gesetz auf ein Rechteck an, so dass nur eine Seite zur Zirkulation beiträgt.

Das Rechteck gilt als Rechteck $abcd$ der Abbildung mit der Seite $ab$ mit einer Länge von $h$ innerhalb der Magnetonoid und parallel zur Achse, die Seite $cd$ außen und die Seiten $bc$ und $da$ senkrecht zur Achse. Das Rechteck verläuft in Richtung $a \to b \to c \to d$, das mit dem Feld auf Seite $ab$ übereinstimmt. Die vier Beiträge werden berechnet.

- Auf der Seite $ab$ ist das Feld gleichförmig und weist in die gleiche Richtung wie $\Delta\vec{\ell}$, so dass der Beitrag $B h$ ist.
- An den Seiten $bc$ und $da$ ist das Feld senkrecht zu $\Delta\vec{\ell}$ entlang der Portionen im Inneren des Magneten und Null entlang der Portionen außen, so dass der Beitrag Null ist.
- Auf der Seite $cd$ ist das Feld Null, also der Beitrag Null.

Die Kreisläufe sind daher $B h$ wert. Das Rechteck wird durch die Spiren des Längenabschnitts $h$, d. h. $n h$ Spire, durchquert, die jeweils von der aus dem Blatt stammenden Strömung $I$ durchzogen werden. Der Ausgangsstrom ist für die gewählte Strecke positiv, so dass die Summe der verketteten Ströme $n h I$ beträgt. Für das Ampere-Theorem
$$
B h = \mu_0\, n h I ,
$$
Durch $h$ zu teilen gibt $B = \mu_0\, n I$.
:::
::::

::::teorema{#campo-filo-spesso titolo="Feld innerhalb und außerhalb eines dicken Drahtes"}
Ein unendlich langer gerader Draht mit einem kreisförmigen Querschnitt von Radius $R$ trägt einen gleichmäßig über den Querschnitt verteilten Strom $I$. In einem Abstand von $r$ von der Achse ist das Feld tangent zu den Kreisen zentriert auf der Achse und hat eine Größe
$$
B(r) =
\begin{cases}
\dfrac{\mu_0 I\, r}{2\pi R^2} & 0 \leq r \leq R \\[10pt]
\dfrac{\mu_0 I}{2\pi r} & r \geq R
\end{cases}
$$
Das Feld ist außerhalb des Drahtes gleich dem eines dünnen Drahtes entlang der Achse. Innerhalb des Drahtes ist das Feld proportional zur Entfernung zur Achse, so ist es auf der Achse null und ist maximal auf der Oberfläche. Für einen $2{,}0\,\mathrm{mm}$-Radius-Radius-Schnur von $10\,\mathrm{A}$ beträgt der Feldbereich auf der Oberfläche $\dfrac{2 \cdot 10^{-7} \cdot 10}{2{,}0 \cdot 10^{-3}}\,\mathrm{T} = 1{,}0 \cdot 10^{-3}\,\mathrm{T}$, während $1{,}0\,\mathrm{mm}$ und $4{,}0\,\mathrm{mm}$ von der Achse aus in beiden Fällen $5{,}0 \cdot 10^{-4}\,\mathrm{T}$ Feld sind.

::grafico{f="min(x,1/x)" segmenti="1,0,1,1" punti="1,1,pieno" legenda="B(r)" nomi="r,B" xmin=0 xmax=4 ymin=0 ymax=1.3 titolo="Feld eines dicken Drahts als Funktion des Achsenabstands mit $r$ in Einheiten von $R$ und $B$ in Einheiten von $\dfrac{\mu_0 I}{2\pi R}$. Im Draht wächst es linear, außerhalb fällt es wie $\dfrac{1}{r}$ ab"}

:::dimostrazione
Für die Symmetrie des Drahts ist das Feld tangential zu den Kreisläufen auf der Achse und hat das gleiche Modul an allen Stellen eines dieser Kreise. Das Ampere-Theorem gilt für den Radius von $r$, der in Richtung der Feldlinien gelaufen ist; wie bei der Überprüfung des geraden Drahtes gilt die Zirkulation $B \cdot 2\pi r$.

Wenn $r \geq R$, der Kreis umschließt der gesamte Strom $I$, also $B \cdot 2\pi r = \mu_0 I$ und $B = \dfrac{\mu_0 I}{2\pi r}$.

Wenn $r < R$, der Kreis umschließt nur den Strom durch die Scheibe von Radius $r$. Der Strom wird gleichmäßig verteilt, so dass das Verhältnis des beiliegenden Stroms zum Gesamtstrom dem Verhältnis von Fläche $\pi r^2$ zu Fläche $\pi R^2$ entspricht:
$$
I_{\text{umschl}} = I\,\frac{\pi r^2}{\pi R^2} = I\,\frac{r^2}{R^2} .
$$
Ampere's Gesetz gibt dann
$$
B \cdot 2\pi r = \mu_0 I\,\frac{r^2}{R^2} ,
$$
Durch $2\pi r$ zu teilen gibt $B = \dfrac{\mu_0 I\, r}{2\pi R^2}$. Für $r = R$ geben die beiden Ausdrücke den gleichen Wert an, $\dfrac{\mu_0 I}{2\pi R}$.
:::
::::

::::teorema{#campo-toroide titolo="Toroidfeld"}
Ein **toroid** ist ein ringverschlossenes Solenoid: $N$ Spire, durch Strom $I$ gehüllt, auf einem Ring. Im Inneren des Rings sind die Geraden des Feldes umgeben mit dem Zentrum auf der Achse des Toroids, und in der Entfernung von $r$ von der Achse hat das Feld Modul
$$
B = \frac{\mu_0 N I}{2\pi r} ;
$$
außerhalb des Rings ist das Feld Null. Das innere Feld ist nicht einheitlich, weil es vom inneren Rand zum äußeren Rand abnimmt. Für einen Toroiden von $500$ Spire, der von $3{,}0\,\mathrm{A}$ gespickt wurde, gilt das Feld $3{,}0 \cdot 10^{-3}\,\mathrm{T}$ bis $10\,\mathrm{cm}$ von der Achse und $2{,}5 \cdot 10^{-3}\,\mathrm{T}$ bis $12\,\mathrm{cm}$. Ein Toroid begrenzt das Feld auf einen geschlossenen Bereich, ohne Pole und kein Feld draußen.

::grafico{assi=0 uguale=1 punti="1.848,0.765,pieno;0.765,1.848,pieno;-0.765,1.848,pieno;-1.848,0.765,pieno;-1.848,-0.765,pieno;-0.765,-1.848,pieno;0.765,-1.848,pieno;1.848,-0.765,pieno" linee="1.750,0.000 1.742,0.172 1.716,0.341 1.675,0.508 1.617,0.670 1.543,0.825 1.455,0.972 1.353,1.110 1.237,1.237 1.110,1.353 0.972,1.455 0.825,1.543 0.670,1.617 0.508,1.675 0.341,1.716 0.172,1.742 0.000,1.750 -0.172,1.742 -0.341,1.716 -0.508,1.675 -0.670,1.617 -0.825,1.543 -0.972,1.455 -1.110,1.353 -1.237,1.237 -1.353,1.110 -1.455,0.972 -1.543,0.825 -1.617,0.670 -1.675,0.508 -1.716,0.341 -1.742,0.172 -1.750,0.000 -1.742,-0.172 -1.716,-0.341 -1.675,-0.508 -1.617,-0.670 -1.543,-0.825 -1.455,-0.972 -1.353,-1.110 -1.237,-1.237 -1.110,-1.353 -0.972,-1.455 -0.825,-1.543 -0.670,-1.617 -0.508,-1.675 -0.341,-1.716 -0.172,-1.742 -0.000,-1.750 0.172,-1.742 0.341,-1.716 0.508,-1.675 0.670,-1.617 0.825,-1.543 0.972,-1.455 1.110,-1.353 1.237,-1.237 1.353,-1.110 1.455,-0.972 1.543,-0.825 1.617,-0.670 1.675,-0.508 1.716,-0.341 1.742,-0.172 1.750,-0.000;3.250,0.000 3.234,0.319 3.188,0.634 3.110,0.943 3.003,1.244 2.866,1.532 2.702,1.806 2.512,2.062 2.298,2.298 2.062,2.512 1.806,2.702 1.532,2.866 1.244,3.003 0.943,3.110 0.634,3.188 0.319,3.234 0.000,3.250 -0.319,3.234 -0.634,3.188 -0.943,3.110 -1.244,3.003 -1.532,2.866 -1.806,2.702 -2.062,2.512 -2.298,2.298 -2.512,2.062 -2.702,1.806 -2.866,1.532 -3.003,1.244 -3.110,0.943 -3.188,0.634 -3.234,0.319 -3.250,0.000 -3.234,-0.319 -3.188,-0.634 -3.110,-0.943 -3.003,-1.244 -2.866,-1.532 -2.702,-1.806 -2.512,-2.062 -2.298,-2.298 -2.062,-2.512 -1.806,-2.702 -1.532,-2.866 -1.244,-3.003 -0.943,-3.110 -0.634,-3.188 -0.319,-3.234 -0.000,-3.250 0.319,-3.234 0.634,-3.188 0.943,-3.110 1.244,-3.003 1.532,-2.866 1.806,-2.702 2.062,-2.512 2.298,-2.298 2.512,-2.062 2.702,-1.806 2.866,-1.532 3.003,-1.244 3.110,-0.943 3.188,-0.634 3.234,-0.319 3.250,-0.000;1.968,0.765 1.959,0.811 1.933,0.850 1.894,0.876 1.848,0.885 1.802,0.876 1.763,0.850 1.737,0.811 1.728,0.765 1.737,0.719 1.763,0.681 1.802,0.655 1.848,0.645 1.894,0.655 1.933,0.681 1.959,0.719 1.968,0.765;2.892,1.148 2.883,1.194 2.856,1.233 2.818,1.259 2.772,1.268 2.726,1.259 2.687,1.233 2.661,1.194 2.652,1.148 2.661,1.102 2.687,1.063 2.726,1.037 2.772,1.028 2.818,1.037 2.856,1.063 2.883,1.102 2.892,1.148;2.687,1.063 2.856,1.233;2.687,1.233 2.856,1.063;0.885,1.848 0.876,1.894 0.850,1.933 0.811,1.959 0.765,1.968 0.719,1.959 0.681,1.933 0.655,1.894 0.645,1.848 0.655,1.802 0.681,1.763 0.719,1.737 0.765,1.728 0.811,1.737 0.850,1.763 0.876,1.802 0.885,1.848;1.268,2.772 1.259,2.818 1.233,2.856 1.194,2.883 1.148,2.892 1.102,2.883 1.063,2.856 1.037,2.818 1.028,2.772 1.037,2.726 1.063,2.687 1.102,2.661 1.148,2.652 1.194,2.661 1.233,2.687 1.259,2.726 1.268,2.772;1.063,2.687 1.233,2.856;1.063,2.856 1.233,2.687;-0.645,1.848 -0.655,1.894 -0.681,1.933 -0.719,1.959 -0.765,1.968 -0.811,1.959 -0.850,1.933 -0.876,1.894 -0.885,1.848 -0.876,1.802 -0.850,1.763 -0.811,1.737 -0.765,1.728 -0.719,1.737 -0.681,1.763 -0.655,1.802 -0.645,1.848;-1.028,2.772 -1.037,2.818 -1.063,2.856 -1.102,2.883 -1.148,2.892 -1.194,2.883 -1.233,2.856 -1.259,2.818 -1.268,2.772 -1.259,2.726 -1.233,2.687 -1.194,2.661 -1.148,2.652 -1.102,2.661 -1.063,2.687 -1.037,2.726 -1.028,2.772;-1.233,2.687 -1.063,2.856;-1.233,2.856 -1.063,2.687;-1.728,0.765 -1.737,0.811 -1.763,0.850 -1.802,0.876 -1.848,0.885 -1.894,0.876 -1.933,0.850 -1.959,0.811 -1.968,0.765 -1.959,0.719 -1.933,0.681 -1.894,0.655 -1.848,0.645 -1.802,0.655 -1.763,0.681 -1.737,0.719 -1.728,0.765;-2.652,1.148 -2.661,1.194 -2.687,1.233 -2.726,1.259 -2.772,1.268 -2.818,1.259 -2.856,1.233 -2.883,1.194 -2.892,1.148 -2.883,1.102 -2.856,1.063 -2.818,1.037 -2.772,1.028 -2.726,1.037 -2.687,1.063 -2.661,1.102 -2.652,1.148;-2.856,1.063 -2.687,1.233;-2.856,1.233 -2.687,1.063;-1.728,-0.765 -1.737,-0.719 -1.763,-0.681 -1.802,-0.655 -1.848,-0.645 -1.894,-0.655 -1.933,-0.681 -1.959,-0.719 -1.968,-0.765 -1.959,-0.811 -1.933,-0.850 -1.894,-0.876 -1.848,-0.885 -1.802,-0.876 -1.763,-0.850 -1.737,-0.811 -1.728,-0.765;-2.652,-1.148 -2.661,-1.102 -2.687,-1.063 -2.726,-1.037 -2.772,-1.028 -2.818,-1.037 -2.856,-1.063 -2.883,-1.102 -2.892,-1.148 -2.883,-1.194 -2.856,-1.233 -2.818,-1.259 -2.772,-1.268 -2.726,-1.259 -2.687,-1.233 -2.661,-1.194 -2.652,-1.148;-2.856,-1.233 -2.687,-1.063;-2.856,-1.063 -2.687,-1.233;-0.645,-1.848 -0.655,-1.802 -0.681,-1.763 -0.719,-1.737 -0.765,-1.728 -0.811,-1.737 -0.850,-1.763 -0.876,-1.802 -0.885,-1.848 -0.876,-1.894 -0.850,-1.933 -0.811,-1.959 -0.765,-1.968 -0.719,-1.959 -0.681,-1.933 -0.655,-1.894 -0.645,-1.848;-1.028,-2.772 -1.037,-2.726 -1.063,-2.687 -1.102,-2.661 -1.148,-2.652 -1.194,-2.661 -1.233,-2.687 -1.259,-2.726 -1.268,-2.772 -1.259,-2.818 -1.233,-2.856 -1.194,-2.883 -1.148,-2.892 -1.102,-2.883 -1.063,-2.856 -1.037,-2.818 -1.028,-2.772;-1.233,-2.856 -1.063,-2.687;-1.233,-2.687 -1.063,-2.856;0.885,-1.848 0.876,-1.802 0.850,-1.763 0.811,-1.737 0.765,-1.728 0.719,-1.737 0.681,-1.763 0.655,-1.802 0.645,-1.848 0.655,-1.894 0.681,-1.933 0.719,-1.959 0.765,-1.968 0.811,-1.959 0.850,-1.933 0.876,-1.894 0.885,-1.848;1.268,-2.772 1.259,-2.726 1.233,-2.687 1.194,-2.661 1.148,-2.652 1.102,-2.661 1.063,-2.687 1.037,-2.726 1.028,-2.772 1.037,-2.818 1.063,-2.856 1.102,-2.883 1.148,-2.892 1.194,-2.883 1.233,-2.856 1.259,-2.818 1.268,-2.772;1.063,-2.856 1.233,-2.687;1.063,-2.687 1.233,-2.856;1.968,-0.765 1.959,-0.719 1.933,-0.681 1.894,-0.655 1.848,-0.645 1.802,-0.655 1.763,-0.681 1.737,-0.719 1.728,-0.765 1.737,-0.811 1.763,-0.850 1.802,-0.876 1.848,-0.885 1.894,-0.876 1.933,-0.850 1.959,-0.811 1.968,-0.765;2.892,-1.148 2.883,-1.102 2.856,-1.063 2.818,-1.037 2.772,-1.028 2.726,-1.037 2.687,-1.063 2.661,-1.102 2.652,-1.148 2.661,-1.194 2.687,-1.233 2.726,-1.259 2.772,-1.268 2.818,-1.259 2.856,-1.233 2.883,-1.194 2.892,-1.148;2.687,-1.233 2.856,-1.063;2.687,-1.063 2.856,-1.233" curve="2.5*cos(t),2.5*sin(t),0,6.29" legenda=0 vettori="-2.5,0,-2.5,-1.1,B" segmenti="0,0,1.768,1.768" etichette="0.7,1.15,r" xmin=-3.6 xmax=3.6 ymin=-3.5 ymax=3.5 titolo="Ringspule von oben. Am Innenrand tritt der Strom aus der Zeichenebene aus ($\odot$), am Außenrand ein ($\otimes$). Jede Windung durchsetzt die farbige Kreisfläche mit Radius $r$ einmal"}

:::dimostrazione
Für die Symmetrie des Toroids hat das Feld das gleiche Modul an allen Punkten eines Umfanges mit der Mitte auf der Achse. Es gilt das Ampere-Theorem auf den Radius von $r$ in Richtung der Feldlinien gefahren, und die Zirkulation ist $B \cdot 2\pi r$.

- Wenn der Umfang innerhalb des Rings liegt, atmet jeder durch den Ring, an der inneren Kante, immer in der gleichen Richtung; der verkettete Strom ist $N I$, dann $B \cdot 2\pi r = \mu_0 N I$ und $B = \dfrac{\mu_0 N I}{2\pi r}$.
- Wenn der Kreis im zentralen Loch liegt, geht keine Drehung durch die Scheibe, die er begrenzt, so dass der beiliegende Strom und das Feld sind beide Null.
- Wenn der Umfang außerhalb des Rings liegt, fließt jede Leiterschleife zweimal in entgegengesetzten Versen an der inneren und äußeren Kante durch den Kreis; der verkettete Strom ist $N I - N I = 0$ und das Feld ist null.
:::
::::

## Magnetische Eigenschaften von Materialien

:::osservazione{#correnti-microscopiche titolo="Ampere-Voraussetzung auf mikroskopische Ströme"}
Ampere schlug vor, dass der Magnetismus der Materialien durch winzige Kreisläufe innerhalb der Materie erzeugt werden sollte. Heute identifizieren sich diese Ströme mit der Bewegung der Elektronen in den Atomen, die jedes Atom zu einem kleinen magnetischen Dipol macht, wie eine Luft. Wenn die Dipole zufällig ausgerichtet sind, werden ihre Felder ausgeglichen und das Material produziert kein Feld; wenn ein äußeres Feld sie ausrichtet, werden ihre Felder addiert und das Material wird **magnetisiert** genannt.
:::

:::definizione{#permeabilita-relativa titolo="Relative magnetische Permeabilität"}
Füllen Sie ein Magnet mit einem Material. $B_0$ sei das Feld, dessen Drehungen in einem Vakuum entstehen, und $B$ sei das Feld, das mit dem Material im Inneren gemessen werde. Die **relative magnetische Permeabilität** des Materials ist das Verhältnis
$$
\mu_r = \frac{B}{B_0} .
$$
Es ist dimensionslos und entspricht $1$ in einem Vakuum. Das Produkt $\mu = \mu_r \mu_0$ wird die absolute magnetische Durchlässigkeit des Materials genannt, und das Feld im gefüllten Magneten kann als $B = \mu_r \mu_0\, n I$ geschrieben werden.

Relative Durchlässigkeit berechnet, wie viel Material das Strömungsfeld erhöht oder verringert. Zum Beispiel erzeugt ein Solenoid mit $1000$ Metern-Spire von $0{,}40\,\mathrm{A}$ im Vakuum $B_0 = 4\pi \cdot 10^{-7} \cdot 1000 \cdot 0{,}40\,\mathrm{T} \approx 5{,}0 \cdot 10^{-4}\,\mathrm{T}$. Mit einem Eisenkern, der unter diesen Bedingungen hat $\mu_r = 1000$ das Feld wird etwa $0{,}50\,\mathrm{T}$. Auf diesem Prinzip funktionieren Elektromagnete.
:::

:::definizione{#classi-materiali titolo="Diamagnetische, paramagnetische und ferromagnetische Stoffe"}
Die Werkstoffe fallen in drei Klassen nach dem Wert $\mu_r$.

- Für **diamagnetische** Materialien ist $\mu_r$ etwas weniger als $1$. Das Feld im Inneren ist etwas schwächer als $B_0$ und ein naher Magnet weist das Material schwach ab. Kupfer ist diamagnetisch, mit $\mu_r \approx 0{,}99999$ Wasser und Bismut.
- Die **paramagnetischen Substanzen** haben $\mu_r$ etwas mehr als $1$. Ihre Atomdipole richten sich teilweise in Richtung des Feldes, die durch Wärmebeben behindert werden, und nahe einem Magneten sind schwach angezogen. Aluminium mit $\mu_r \approx 1{,}00002$ und Sauerstoff sind paramagnetisch.
- Die **ferromagnetischen Substanzen** haben $\mu_r$ weit über $1$, mit Werten von ein paar hundert bis ein paar zehntausend, und werden von einem Magneten angezogen. Eisen, Nickel, Kobalt und viele der dazugehörigen Legierungen sind ferromagnetische Elemente.

$\mu_r$ ist in diametischen und paramagnetischen Materialien so nahe an $1$, dass die Berechnungen $\mu_0$ verwenden, wie in einem Vakuum. Zum Beispiel bringt ein Aluminiumkern in einem Solenoid mit $B_0 = 5{,}0 \cdot 10^{-4}\,\mathrm{T}$ das Feld auf $5{,}0001 \cdot 10^{-4}\,\mathrm{T}$, ein Unterschied, der mit zwei signifikanten Ziffern nicht geschätzt wird.
:::

:::osservazione{#domini-temperatura-curie titolo="Magnetische Dominanz und Curie-Temperatur"}
In einem ferromagnetischen Material werden Atomdipolis spontan in kleinen Regionen, **magnetische Domänen**, ausgerichtet. Ohne Außenfeld werden die Domains zufällig ausgerichtet und das Material ist nicht magnetisiert; ein Außenfeld lässt die Domains wachsen, die wie das Feld ausgerichtet sind, und das Material magnetisiert sich viel mehr als eine paramagnetische Substanz.

Über einer charakteristischen Temperatur, der **Curie Temperatur**, zerstört thermische Bewegung die spontane Ausrichtung von Dipolen innerhalb der Domänen und das Material wird paramagnetisch. Die Curie Temperatur beträgt etwa $770\,^\circ\mathrm{C}$ für Eisen und etwa $360\,^\circ\mathrm{C}$ für Nickel. Ein über $770\,^\circ\mathrm{C}$ erhitzter Eisenmagnet verliert daher seine Magnetisierung.
:::

:::osservazione{#ciclo-isteresi titolo="Hysterese-Zyklus"}
In den ferromagnetischen Materialien $\mu_r$ ist es nicht konstant, weil das Feld $B$ im Material von $B_0$ und auch von der Geschichte des Materials abhängt. Wenn man $B_0$ wachsen lässt und dann auf Null zurückkommt, geht das Feld im Material nicht zurück und bleibt ein **Restfeld** $B_r$. Um es zu stornieren, braucht man ein Außenfeld gegeneinander. Unterschiedlich $B_0$ Vor und zurück, die Grafik von $B$ in Abhängigkeit von $B_0$ beschreibt eine geschlossene Kurve, den Hysterese-Zyklus.

Materialien mit einem breiten Zyklus und einem großen Restfeld, wie Stahl, dienen für Dauermagnete. Die Materialien mit einem schmalen Zyklus, wie z.B. das Weicheisen, werden leicht magnetisiert und entmagnetisiert und dienen für die Kerne der Elektromagnete und Transformatoren, die im Wechselstrom-Themenkreis untersucht werden.

::grafico{f="tanh(1.4*(x-1));tanh(1.4*(x+1))" punti="0,0.885,pieno,Bᵣ;-1,0,pieno" nomi="B₀,B" legenda="B_0 \text{ monoton wachsend};B_0 \text{ monoton fallend}" xmin=-4 xmax=4 ymin=-2 ymax=2 titolo="Hystereseschleife eines ferromagnetischen Materials in willkürlichen Einheiten. Geht $B_0$ auf null zurück, bleibt das Restfeld $B_r$ bestehen. Es verschwindet erst bei einem entgegengesetzten äußeren Feld"}

:::
