---
titolo: "Das Problem von Saint-Venant"
sommario: "Spannungen in prismatischen Balken infolge von Normalkraft, Biegung, Querkraft und Torsion bei Voll-, Hohl- und dünnwandigen Querschnitten."
---

## Von den Schnittgrößen zu den Spannungen

:::definizione{#sezione-prismatica titolo="Prismatischer Balken und Schnittgrößen"}
Ein prismatischer Balken hat entlang seiner Achse überall den gleichen Querschnitt mit derselben Orientierung. Die Längskoordinate wird mit $x$ bezeichnet. In der Querschnittsebene zeigt $y$ nach oben und $z$ aus der Zeichenebene heraus. Der Ursprung liegt im Schwerpunkt $G$. Die drei Achsen bilden ein Rechtssystem. In den Querschnittsskizzen geben die Pfeile unmittelbar die Koordinatenrichtungen im Querschnitt an.

Auf der Strebfläche mit positivem Normal $x$ hat der Traktionsvektor eine normale Komponente $\sigma_x$ und zwei Schubkomponenten $\tau_{xy}$ und $\tau_{xz}$, die entlang $y$ bzw. $z$ gerichtet sind. Die Integration jeder Komponente über den Bereich $A$ gibt die resultierende Kraft. Da der Positionsvektor jeder Elementarkraft bei $G$ beginnt, ist das resultierende Moment das Integral des Kreuzprodukts dieses Positionsvektors mit der Kraft.

$$
\begin{aligned}
N &= \int_A \sigma_x\,\mathrm dA,\\[4pt]
M_z &= -\int_A y\,\sigma_x\,\mathrm dA,\\[4pt]
M_y &= \int_A z\,\sigma_x\,\mathrm dA,\\[4pt]
M_t &= \int_A(y\tau_{xz}-z\tau_{xy})\,\mathrm dA.
\end{aligned}
$$

Die Normalkraft $N$ ist in der Spannung positiv. Das Biegemoment $M_z$ ist positiv, wenn er die unteren Fasern unter Zug setzt. Das Drehmoment $M_t$ ist durch die rechte Regel um $x$ positiv. Diese Beziehungen können auch verwendet werden, um ein Stressfeld zu überprüfen. Wenn das Feld korrekt ist, gewinnt die Integration seiner Spannungen die angegebenen Kräfte und Momente.
:::

:::osservazione{#principio-saint-venant titolo="Prinzip von Saint-Venant"}
Betrachten Sie ein homogenes, linear elastisches Prisma mit einer kraftfreien Seitenfläche und Lasten, die an seinen Enden aufgebracht werden. Zwei Lastverteilungen am gleichen Ende sind statisch äquivalent, wenn sie die gleiche resultierende Kraft und den gleichen resultierenden Moment um einen Punkt haben. Ihr Unterschied ist daher eine selbst-ausgeglichene Last. Das Stressfeld, das durch diesen Unterschied verursacht wird, zerfällt mit Abstand vom belasteten Bereich. Der benötigte Abstand hängt von der Geometrie und der Übertragung der Last ab.

::struttura{nodi="A,0,0,-;B,7,0,-" poligoni="0,-0.65 7,-0.65 7,0.65 0,0.65" tratteggi="1.2,-0.65 1.2,0.65;5.8,-0.65 5.8,0.65" forze="0 0.35,-0.45,0;0 0,-0.45,0;0 -0.35,-0.45,0;7 0,1.35,0,N" etichette="3.5,1.05,tratto lontano dalle basi" titolo="Lasten an den Stirnflächen und Bereich der untersuchten Spannungsverteilung"}

Ein Zug, der von einer Backe ergriffen wird, überträgt Kraft durch konzentrierte Kontaktbereiche. Eine identische Verbindung mit einer über das gesamte Ende verteilten Zug erhält den gleichen Ergebnis auf eine andere Weise. Die Spannungen in den beiden Modellen unterscheiden sich in der Nähe des Griffs. Weit vom Ende entfernt, stellt eine gleichmäßige Verteilung die Verbindung in konzentrischer Spannung dar.

Löcher, Kerben und abrupte Veränderungen im Querschnitt verursachen auch lokale Störungen. Die Nennlichtspannung liefert die Referenz für die Beurteilung der Wirkung eines Details. Im Detail selbst ist ein Modell erforderlich, das seine Geometrie darstellt.
:::

:::esempio{titolo="Querschnitt eines Stahlprofils"}
Bei diesem Querschnittstyp haben Flansche und Bahnen unterschiedliche Breiten, wenn sie auf derselben Skala dargestellt werden. In der Jourawski Scherformel ist die lokale Breite die Breite des durch den Schnitt durchschnittenen Elements. Der statische Moment wird für den durch diesen Schnitt getrennten Teil des Querschnitts berechnet.

<figure class="grafico foto-tecnica"><img src="/immagini/scienza-delle-costruzioni/profilo-h.webp" alt="Estremità di un profilo d’acciaio con ali e anima" width="1211" height="1024" loading="lazy" decoding="async"><figcaption>Sezione di un profilo d’acciaio. Foto ridimensionata di <a href="https://commons.wikimedia.org/wiki/File:Balk6.jpg">Anders Lagerås</a>, <a href="https://creativecommons.org/licenses/by-sa/2.5/">CC BY-SA 2.5</a>.</figcaption></figure>
:::

## Zentrischer Zug und Druck

::::teorema{#sforzo-normale-centrato titolo="Axiale Spannung und Dehnung"}
Für ein homogenes, isotropes, linear elastisches Prisma mit freier Seitenfläche, das nur einer konzentrischen Normalkraft $N$ ausgesetzt ist, beträgt die Normalspannung abseits der Enden $\sigma_x=\dfrac{N}{A}$. Wenn $E$ Young's Modul und $L$ die Länge des Segments ist, ist die Längsspannung $\varepsilon_x=\dfrac{N}{EA}$ und die Änderung der Länge $\Delta L=\dfrac{NL}{EA}$, vorausgesetzt $N$, $E$, und $A$ konstant.

:::dimostrazione
Die einheitliche Verteilung erfüllt das lokale Gleichgewicht, weil alle ihre Ableitungen verschwinden. Die seitliche Oberfläche ist kraftfrei, da sowohl Scher- als auch Quer-Normalspannungen verschwinden. Die resultierende Kraft ist $\sigma_x A$. Die resultierenden Momente verschwinden, weil die ersten Momente der Fläche um die Schwerachsen Null sind. Hooke's Gesetz gibt dann $\varepsilon_x=\dfrac{\sigma_x}{E}$. Die Integration der konstanten Dehnung entlang des Segments ergibt $\Delta L$.
:::
::::

:::esempio{titolo="Verlängerung und Querkontraktion"}
Ein rechteckiger Zugzug von Seiten $30\,\mathrm{mm}$ und $40\,\mathrm{mm}$, lang $1\,200\,\mathrm{mm}$, ist für $48\,\mathrm{kN}$ Zug. Das Elastizitätsmodul ist $200\,000\,\mathrm{MPa}$ und der Poisson-Koeffizient ist $\nu=0{,}30$. Die Spannung beträgt $\dfrac{48\,000}{1\,200}\,\mathrm{MPa}=40\,\mathrm{MPa}$ und die Axialspannung $2\cdot10^{-4}$. Die Längenabweichung beträgt also $0{,}24\,\mathrm{mm}$.

::struttura{nodi="A,0,0,-;B,8,0,-" poligoni="0,-0.5 8,-0.5 8,0.5 0,0.5" forze="A,-1.45,0,N;B,1.45,0,N" quote="A,B,1 200 mm,0.95" titolo="Prismatischer Zugstab unter zentrischer Zugkraft"}

Da die Querspannungen Null sind, gibt das Gesetz der isotropen Hooke $\varepsilon_y=\varepsilon_z=-\nu\varepsilon_x$ an. Die Anfangsseite von $40\,\mathrm{mm}$ verkürzt sich um $0{,}0024\,\mathrm{mm}$. Die seitliche Veränderung ist daher im Vergleich zur axialen Dehnung gering, obwohl sie Teil des dreidimensionalen Dehnungszustandes ist.

Gleiche Berechnung gilt für die konzentrische Druck mit $N<0$. Ist der Stab schlank, wird seine gerade Konfiguration bei einer Last, die von seiner Biegesteifigkeit und den Endstützen abhängt, instabil. Diese Bedingung wird in der elastischen Stabilitätsanalyse adressiert.
:::

## Gerade Biegung und Navier’sche Formel

::::teorema{#navier titolo="Navier’sche Formel"}
Betrachten Sie einen homogenen, linear elastischen Prismenstrahl. Die Achsen $y$ und $z$ sind Hauptachsen der Schwerpunkten. Wenn nur $N$ und $M_z$ handeln, ist der Stress

$$
\sigma_x(y)=\frac{N}{A}-\frac{M_z y}{I_z},
\qquad
I_z=\int_A y^2\,\mathrm dA.
$$

:::dimostrazione
Die Idee ist, die Längsverformung der Fasern zu beginnen. Bei der reinen Biegung können die Abschnitte flach bleiben und die axiale Verformung variiert linear mit $y$. In dem angenommenen Übereinkommen werden die positiven Fasern zum gegenwärtigen Moment verkürzt. Indem mit $\varepsilon_0$ die axiale Verformung im Schwerpunkt und mit $\kappa$ der Koeffizient, der den Verformungsgradienten misst, wird erreicht $\varepsilon_x=\varepsilon_0-\kappa y$. Da das Material homogene lineare elastische Materialien ist, ist die Spannung $E(\varepsilon_0-\kappa y)$ wert.

Das Integral des Begriffs linear in $y$ verschwindet, weil die Achse zentroidal ist. Daher $N=EA\varepsilon_0$. Im Moment um $z$, der konstante Begriff leistet keinen Beitrag und der lineare Begriff gibt $M_z=EI_z\kappa$. Die Formel ist die Substitution dieser beiden Ausdrücke.
:::

Wenn $N=0$ und $M_z\ne0$, die neutrale Achse $y=0$ ist. Für $M_z>0$ ist die Oberfaser unter Druck und die untere Faser unter Zug. In einem Querschnitt ohne Symmetrie können etwa $z$ Spannungsgrößen an den beiden Extremfasern abweichen, weil ihre Entfernungen von $z$ sich unterscheiden.
::::

:::esempio{titolo="Randspannungen eines Rechteckquerschnitts"}
Ein großer Abschnitt $60\,\mathrm{mm}$ und $100\,\mathrm{mm}$ hoch hat $I_z=\dfrac{60\cdot100^3}{12}\,\mathrm{mm^4}=5\cdot10^6\,\mathrm{mm^4}$. Das Widerstandsmoment entspricht $I_z$ geteilt durch den Abstand zur extremen Faser, hier $W_z=100\,000\,\mathrm{mm^3}$. Bei $M_z=2\,\mathrm{kN\,m}$ ist die Oberspannung $-20\,\mathrm{MPa}$ und die Unterspannung $20\,\mathrm{MPa}$.

::grafico{curve="t,-0.4*t,-50,50" xmin=-55 xmax=55 ymin=-25 ymax=25 nomi="y,σ" legenda="\sigma_x=-0{,}4y\quad(y\ \text{in mm},\ \sigma_x\ \text{in MPa})" punti="-50,20;0,0;50,-20" titolo="Normalspannungsverteilung im Rechteckquerschnitt"}

Die Zugabe einer konzentrischen Druckkraft von $30\,\mathrm{kN}$ zum gleichen Abschnitt gibt einen Beitrag $\dfrac{N}{A}$ gleich $-5\,\mathrm{MPa}$. Die Steigung des Spannungsdiagramms ist unverändert, aber jede Koordinatenverkleinerung um $5\,\mathrm{MPa}$. Die neutrale Quote bewegt sich auf $-12{,}5\,\mathrm{mm}$. Mehr als die Hälfte der Schnitttiefe ist jetzt unter Druck.
:::

## Schiefe Biegung und Biegung mit Druck

:::teorema{#flessione-deviata titolo="Biegung um zwei Hauptachsen"}
Bei der Überlagerung der beiden Hauptachsen $y$ und $z$ ist die Normalspannung eine affine Funktion der Querschnittskoordinaten:

$$
\sigma_x(y,z)=\frac{N}{A}-\frac{M_z y}{I_z}+\frac{M_y z}{I_y},
\qquad
I_y=\int_A z^2\,\mathrm dA.
$$

Das Vorzeichen des Begriffs in $z$ folgt der Definition $M_y=\int_A z\sigma_x\,\mathrm dA$. Da die Achsen sind principal, $\int_A yz\,\mathrm dA=0$. Jeder Biegebegriff erzeugt daher nur seinen eigenen Moment. Stellen Sie $\sigma_x=0$ auf die neutrale Achse. Diese Linie kann außerhalb des Querschnitts liegen, wenn der einheitliche Beitrag ausreichend groß ist, dass alle Belastungen dasselbe Zeichen haben.

::struttura{poligoni="-20,-30 20,-30 20,30 -20,30" tratteggi="-20,-20 20,20" frecce="-25,0,25,0,z;0,-35,0,35,y" punti="20,15,P" quote="-20 -30,20 -30,40 mm,5;20 -30,20 30,60 mm,13" riferimento=0 titolo="Geneigte neutrale Achse und Punkt P im Querschnitt"}

Mit $N=0$, $I_z=720\,000\,\mathrm{mm^4}$, $I_y=320\,000\,\mathrm{mm^4}$, $M_z=1{,}44\,\mathrm{kN\,m}$ und $M_y=0{,}64\,\mathrm{kN\,m}$ zum Beispiel haben die beiden Koeffizienten das gleiche Formular. Die neutrale Achse ist daher $y=z$. Bei Punkt $P$ mit $y=15\,\mathrm{mm}$ und $z=20\,\mathrm{mm}$ ist die Belastung $-30\,\mathrm{MPa}+40\,\mathrm{MPa}=10\,\mathrm{MPa}$. Für einen polygonalen Abschnitt tritt die Extrema dieser affinen Funktion an den Eckpunkten auf, da die Spannung linear auf jedem Liniensegment, das zwei Punkte verbindet, variiert.
:::

:::osservazione{titolo="Berechnung mit Schwerpunktachsen, die keine Hauptachsen sind"}
Für einen Winkelabschnitt haben die parallel zu den Beinen verlaufenden Schwerachsen im Allgemeinen ein nicht Nullprodukt der Trägheit. Ein Ansatz ist, auf die Hauptachsen zu drehen und den Moment in diesem Koordinatensystem zu lösen. Alternativ schreiben Sie $\sigma_x=\dfrac{N}{A}+a y+b z$ direkt und bestimmen die Koeffizienten $a$ und $b$ zusammen. Wenn $I_{yz}=\int_A yz\,\mathrm dA$, die Momentbedingungen werden

$$
\begin{cases}
a I_z+b I_{yz}=-M_z,\\
a I_{yz}+b I_y=M_y.
\end{cases}
$$

Der Begriff $I_{yz}$ paart die beiden Gleichungen. Für einen Querschnitt von positivem Gebiet, das sich in zwei Richtungen erstreckt, ergibt die Cauchy-Schwarz-Ungleichung $I_y I_z>I_{yz}^2$. Das System hat daher eine einzigartige Lösung. Für Hauptachsen, $I_{yz}=0$, so dass die Koeffizienten getrennt gefunden werden können und die unsymmetrische Biegeformel wieder gewonnen wird. Die Koordinaten, bei denen die Belastung bewertet wird, müssen sich auf die gleichen Achsen beziehen wie die Momente und die zweiten Momente der Fläche.
:::

:::esempio{#nocciolo titolo="Exzentrischer Druck und Querschnittskern"}
Eine Druckkraft des Moduls $P$ hat eine durch $y=e_y$, $z=e_z$ hindurchgehende Handlungsgerade. Das axiale Ergebnis ist $N=-P$. Die Kraftübertragung auf den Schwerpunkten bewahrt die Momente $M_z=Pe_y$ und $M_y=-Pe_z$. Für ein Rechteck mit Tiefe $h$ entlang $y$ und Breite $b$ entlang $z$ tritt die maximale Spannung an der Ecke gegenüber dem Punkt der Anwendung auf. $I_z=\dfrac{Ah^2}{12}$ und $I_y=\dfrac{Ab^2}{12}$

$$
\sigma_{\max}=\frac{P}{A}
\left(-1+\frac{6|e_y|}{h}+\frac{6|e_z|}{b}\right).
$$

::struttura{poligoni="-60,-90 60,-90 60,90 -60,90" linee="0,30 20,0 0,-30 -20,0 0,30" frecce="-75,0,75,0,z;0,-103,0,103,y" punti="10,15,P" riferimento=0 titolo="Kernfläche eines Rechtecks mit Seitenlängen 120 mm und 180 mm"}

Die **kern** ist die Anzahl der Punkte, an denen eine Druckkraft angewendet werden kann, während die Druck im gesamten Abschnitt beibehalten wird. Für ein Rechteck ist es der durch $\dfrac{6|e_y|}{h}+\dfrac{6|e_z|}{b}\le1$ definierte Rhombus. Ist die Exzentrizität rein vertikal, reduziert sich der Zustand auf $|e_y|\le\dfrac{h}{6}$. Wenn die Last durch eine Kante des Rhombus geht, hat mindestens eine Ecke Nullspannung. Ein nicht strapaziertes Zugteil kann ein Teilkontaktmodell erfordern, wenn die Wirkgeraden aus dem Kern herauskommt.
:::

## Querkraft und Schubspannungsformel nach Jourawski

::::teorema{#jourawski titolo="Schubfluss und mittlere Schubspannung"}
Betrachten Sie eine schlanke prismatische Balken symmetrisch um $y$ und unterliegen der vertikalen Querkraft. $V_y$ bezeichnen die Scherresultante auf der Strebfläche mit positivem Normal $x$. Mit der Zeichenkonvention, die in diesem Kurs für das Querkraftdiagramm verwendet wird, $V_y=-T$. In der Höhe $y$, lassen $b(y)$ die Breite des Materials entlang einer horizontalen Streifen und $S_z(y)$ der erste Moment sein, etwa $z$, der Bereich über dem Streifen. Die durchschnittliche Schubspannung über den Streifen beträgt

$$
\overline{\tau}_{xy}(y)=\frac{V_y S_z(y)}{I_z b(y)}.
$$

:::dimostrazione
Im Bereich über dem Band erzeugt die Biegespannung einen axialen Ergebniswert $-\dfrac{M_z S_z}{I_z}$. Zwischen zwei Abschnitten eine Entfernung $\mathrm dx$ auseinander, ändert sich dieses Ergebnis um $-\dfrac{T S_z}{I_z}\,\mathrm dx$, seit $M_z'=T$. Damit das obere Element im Gleichgewicht ist, muss seine untere Seite eine Längskraft tragen, die dieser Veränderung entgegengesetzt ist. Die untere Seite hat normale $-y$. Durch Symmetrie der Schubspannungen hat die Längsbeanspruchung auf dieser Seite das gegenüber dem $\tau_{xy}$ liegende Zeichen. Die Verteilung der Kraft durch $b\,\mathrm dx$ und mit $V_y=-T$ gibt die Formel.
:::

Das Produkt $q_V=b\overline{\tau}_{xy}$ ist der **Querkraftfluss**, gemessen in $\mathrm{N/mm}$. Die Trennung von der lokalen Breite ergibt im Jahre $\mathrm{MPa}$ eine durchschnittliche Belastung. Die Formel bestimmt, wie viel Längskraft eine Verbindung entlang des Balkens übertragen muss.
::::

:::esempio{titolo="Schubspannung in einem Rechteckquerschnitt"}
In einem Rechteck der Breite $b$ und Tiefe $h$ ist die Fläche über Höhe $y$ ein Rechteck der Höhe $\dfrac h2-y$. Sein Schwerpunkt liegt auf $\dfrac{\frac h2+y}{2}$, also $S_z(y)=\dfrac b2(\dfrac{h^2}{4}-y^2)$. $I_z=\dfrac{bh^3}{12}$ erhält man

$$
\overline{\tau}_{xy}(y)=\frac{3V_y}{2A}
\left(1-\frac{4y^2}{h^2}\right).
$$

::grafico{curve="t,1.875*(1-t^2/120^2),-120,120" xmin=-130 xmax=130 ymin=-0.15 ymax=2.3 nomi="y,τ" legenda="|\tau_{xy}|=1{,}875\left(1-\dfrac{y^2}{120^2}\right)\quad(y\ \text{in mm},\ \tau_{xy}\ \text{in MPa})" punti="-120,0;0,1.875;60,1.40625;120,0" titolo="Mittlere Schubspannung bei einem Querschnitt von 120 × 240 mm und einer Kraft von 36 kN"}

Die Parabel ist bei beiden extremen Fasern gleich Null und erreicht ihr Maximum bei der Mitte. Der Durchschnitt über den gesamten Querschnitt beträgt $\dfrac{V_y}{A}$, während der Wert am Schwerpunkt eineinhalbmal so hoch ist. Für $b=120\,\mathrm{mm}$, $h=240\,\mathrm{mm}$ und $|V_y|=36\,\mathrm{kN}$ sind die Module im Schwerpunktbereich $60\,\mathrm{mm}$ für $1{,}875\,\mathrm{MPa}$ bzw. $1{,}40625\,\mathrm{MPa}$.
:::

:::osservazione{titolo="Schubspannung in Flansch und Steg"}
In einem I-Querschnitt nähert sich der erste Moment des Bereichs von beiden Seiten des oberen Flansch-Web-Knotenpunkts dem gleichen Wert. Die Breite ändert sich von der Flanschbreite zur Bahndicke, so dass der Schubfluss im Modell kontinuierlich bleibt, während sich die durchschnittliche Schubspannung ändert. Zum Beispiel, wenn der Flansch $100\,\mathrm{mm}$ breit ist und der Steg $8\,\mathrm{mm}$ dick ist, ist das Verhältnis zwischen den beiden mittleren Spannungen in Form $12{,}5$, mit dem höheren Wert in des Stegs.

::struttura{poligoni="-50,-50 50,-50 50,-38 4,-38 4,38 50,38 50,50 -50,50 -50,38 -4,38 -4,-38 -50,-38" tratteggi="-50,38 50,38" frecce="-61,0,61,0,z;0,-58,0,58,y" etichette="37,24,attacco superiore" riferimento=0 titolo="Änderung der lokalen Breite am Übergang vom Flansch zum Steg"}

Das Modell gibt Durchschnitte über zwei verschiedene Streifen. In einem echten Abschnitt hat das Filet seine eigene Geometrie und das lokale Feld ist dreidimensional. Das Verhältnis der Durchschnittswerte vergleicht daher Flansch und Bahn, während die Spannung an einem einzelnen Punkt im Filet ein lokales Modell erfordert.
:::

## Torsion des Kreisquerschnitts

::::teorema{#torsione-circolare titolo="Torsion eines Kreisquerschnitts"}
In einem homogenen, isotropen Schaft aus festem oder ringförmigem Kreisschnitt drehen sich die Querschnitte als starre Körper unter reinem Torsionskörper. $R$ der Außenradius, $r$ der Innenradius, $\rho$ der Abstand zur Achse, $G$ der Schubmodul und $\vartheta(x)$ der Drehwinkel des Querschnitts um $x$. für ein Segment mit konstanter Torsionssteifigkeit,

$$
\begin{aligned}
J&=\frac{\pi}{2}(R^4-r^4),\\[4pt]
|\tau(\rho)|&=\frac{|M_t|\rho}{J},\\[4pt]
\vartheta'(x)&=\frac{M_t}{GJ}.
\end{aligned}
$$

:::dimostrazione
Ein Punkt im Abstand von $\rho$ bewegt sich um $\rho\,\mathrm d\vartheta$ zwischen zwei benachbarten Abschnitten. Die Trennung von $\mathrm dx$ ergibt die Querkraft $\gamma=\rho\vartheta'$. Das elastische Gesetz gibt $\tau=G\rho\vartheta'$. Jede Schubspannung wirkt tangential zu einem Kreis und hat daher einen Hebelarm $\rho$ um die Achse. Integration gibt $M_t=G\vartheta'\int_A\rho^2\,\mathrm dA$. Für einen Annulus ist das um den Umfang integrierte Flächenelement $2\pi\rho\,\mathrm d\rho$. Daher $J=\int_r^R2\pi\rho^3\,\mathrm d\rho=\dfrac{\pi}{2}(R^4-r^4)$.
:::

Die Spannung im Material steigt linear mit dem Radius. In einem festen Schacht verschwindet er an der Achse, während die Innenwand einer Hohlwelle bereits im Radius $r$ liegt. Das Maximum liegt an der Außenfläche. Die relative Verdrehung der Enden eines Segments der Länge $L$ ist $\varphi=\dfrac{M_t L}{GJ}$, das Produkt von Drehmoment und Länge durch Torsionssteifigkeit geteilt.
::::

:::esempio{titolo="Rohr unter Torsionsmoment"}
Ein $30\,\mathrm{mm}$ und $20\,\mathrm{mm}$ Balkenrohr hat $J=325\,000\pi\,\mathrm{mm^4}$. Unter $M_t=260\,\mathrm{N\,m}$ hat die Schubspannung an der Außenfläche eine Stärke $\dfrac{24}{\pi}\,\mathrm{MPa}$. Auf einer Länge von $400\,\mathrm{mm}$ und $G=80\,000\,\mathrm{MPa}$, ist der relative Winkel $\dfrac{0{,}004}{\pi}\,\mathrm{rad}$ wert.

::struttura{cerchi="0,0,30;0,0,20,foro" frecce="-38,0,43,0,z;0,-38,0,38,y" punti="20,0,P_i;30,0,P_e" riferimento=0 titolo="Punkte auf der Innen- und Außenfläche des Kreisrohrs"}

An der inneren Oberfläche beträgt die Größe zwei Drittel des äußeren Wertes, weil der innere Radius zwei Drittel des äußeren Radius beträgt. Das Loch reduziert die Torsionssteifigkeit im Vergleich zu einer soliden Welle. Die Reduktion wird durch Subtraktion des vierten Leistungsanteils des Innenradius erreicht, da Material weiter von der Achse entfernt mehr zur Übertragung des Drehmoments beiträgt.
:::

## Geschlossene dünnwandige Profile

::::teorema{#bredt titolo="Bredt’sche Formel für eine geschlossene Zelle"}
Eine dünne Wand hat eine geringe Dicke von $t(s)$ im Vergleich zu den Größe des Querschnitts. Die Koordinaten $s$ misst die Distanz entlang der Mittellinie der Wand, und $A_m$ ist der Bereich, der von dieser Linie umgeben ist. Für die reine Torsion einer einzigen geschlossenen Zelle aus homogenem Material sind der Schubfluss $q_t$ und die Torsionskonstante $J_t$

$$
q_t=\frac{M_t}{2A_m},
\qquad
\overline{\tau}_t(s)=\frac{q_t}{t(s)},
\qquad
J_t=\frac{4A_m^2}{\displaystyle\oint\frac{\mathrm ds}{t(s)}}.
$$

:::dimostrazione
Das Längsgleichgewicht des Wandelements ohne äußere Querkräfte erfordert die Strömungen auf den angrenzenden Abschnitten der Kontur gleich zu sein. $q_t$ ist also konstant. Die elementare Kraft der Magnitude $q_t\,\mathrm ds$ tangiert zur Mittellinie der Wand. Ihr Moment im Vergleich zu $x$ ist $q_t(y\,\mathrm dz-z\,\mathrm dy)$. Die Integration um die orientierte Kontur gibt ein geometrisches Integral gleich $2A_m$. Daraus folgt, dass $M_t=2A_m q_t$.

Die elastische Energie pro Stücklänge beträgt $\oint\dfrac{q_t^2}{2Gt(s)}\,\mathrm ds$, da die durchschnittliche Schubspannung $\dfrac{q_t}{t(s)}$ beträgt und das Flächenelement $t(s)\,\mathrm ds$ beträgt. Die Ersatzierung des gerade gefundenen Schubflusss und der Vergleich mit $\dfrac{M_t^2}{2GJ_t}$ ergibt die Torsionskonstante.
:::
::::

:::esempio{titolo="Wände unterschiedlicher Dicke"}
Für eine Zelle mit einer rechteckigen Mittellinie der Seiten $80\,\mathrm{mm}$ und $60\,\mathrm{mm}$ ist die umschlossene Fläche $4\,800\,\mathrm{mm^2}$. Bei einem Drehmoment von $480\,\mathrm{N\,m}$ ist der Schubfluss $50\,\mathrm{N/mm}$. Die vertikalen Wände der Dicke $2\,\mathrm{mm}$ haben durchschnittliche Schubspannung $25\,\mathrm{MPa}$. In den horizontalen Wänden mit einer Dicke von $4\,\mathrm{mm}$ ist es $12{,}5\,\mathrm{MPa}$ wert. Der Unterschied ergibt sich aus der lokalen Dicke, während der Schubfluss gleich ist.

::struttura{poligoni="-41,-32 41,-32 41,32 -41,32" fori="-39,-28 39,-28 39,28 -39,28" tratteggi="-40,-30 40,-30 40,30 -40,30 -40,-30" frecce="-52,0,52,0,z;0,-40,0,40,y" quote="-40 -30,40 -30,80 mm,7;40 -30,40 30,60 mm,23" riferimento=0 titolo="Geschlossene Zelle mit Maßen bezogen auf die gestrichelte Mittellinie"}

Bewertet die Integral $\oint\dfrac{\mathrm ds}{t(s)}$ durch Summen der Länge jeder Wand geteilt durch ihre Dicke. Im Beispiel gibt dies $\dfrac{2\cdot80}{4}+\dfrac{2\cdot60}{2}=100$, also $J_t=921\,600\,\mathrm{mm^4}$. Für einen Mehrzellabschnitt wird in jeder Zelle ein zirkulierender Schubfluss eingeführt und es wird eine gleiche Drehung pro Stücklänge benötigt.
:::

## Offene dünnwandige Profile

:::teorema{#torsione-aperta titolo="Torsionsträgheitsmoment eines offenen Profils"}
Ein offener dünnwandiger Abschnitt kann durch Streifen der Mittellinie Länge $b_i$ und Dicke $t_i$ mit $t_i$ kleinen relativ zu $b_i$ angenähert werden. Für eine gleichmäßige Torsion mit freiem Verzug ist die Torsionskonstante des Querschnitts

$$
J_t\simeq\sum_i\frac{b_i t_i^3}{3}.
$$

Die **Blenden** ist die Längsverstellung, die den Querschnitt über die Ebene verformt. In einem dünnen Streifen, abseits der kurzen Kanten und Kreuzungen, steigt die Größe der Schubspannung mit dem Abstand $|n|$ von der Mittellinie der Wand. Das Modell gibt $|\tau(n)|\simeq2G|\vartheta'||n|$. An den beiden Wandseiten zeigen die Schubspannungen in entgegengesetzte Richtungen, und die maximale Größe ist $G|\vartheta'|t_i=\dfrac{|M_t|t_i}{J_t}$.

Um $J_t$ zu erhalten, integrieren Sie die elastische Energiedichte $\dfrac{\tau^2}{2G}$ durch die Dicke. Der Streifen trägt $\dfrac{G\vartheta'^2 b_i t_i^3}{6}$ pro Stück Länge bei. Zusammenfassung der Beiträge gibt $\dfrac{GJ_t\vartheta'^2}{2}$. Die Torsionssteifigkeit wächst daher mit dem Würfel der Dicke. Eine sehr dünne Wand gibt einen kleinen Beitrag, obwohl seine mittlere Linie lang ist.
:::

:::esempio{titolo="Vergleich einer geschlossenen Zelle mit demselben aufgeschnittenen Profil"}
Betrachten Sie ein geschlossenes Rechteck mit Mittellinie Seiten $80\,\mathrm{mm}$ und $60\,\mathrm{mm}$ und gleichmäßige Dicke $2\,\mathrm{mm}$. Der Mittellinie-Perimeter ist $280\,\mathrm{mm}$, und Bredts Formel gibt $J_t\simeq658\,286\,\mathrm{mm^4}$. Nun führen Sie einen schmalen Längsschlitz ein, der die Kontinuität einer Wand bricht. Die Gesamtstreifenlänge bleibt etwa $280\,\mathrm{mm}$, und die offene Formel ergibt $J_t\simeq747\,\mathrm{mm^4}$.

::struttura{linee="-40,-30 40,-30 40,30 5,30;-5,30 -40,30 -40,-30" frecce="-49,0,49,0,z;0,-39,0,39,y" etichette="28,42,taglio longitudinale" riferimento=0 titolo="Mittellinie des durch einen Längsschlitz geöffneten Profils"}

Das Verhältnis der beiden Konstanten beträgt etwa $882$. Bei gleicher Zeit und gleichem Material ist die Rotation pro Längeneinheit umgekehrt proportional zu $J_t$, so dass sie im Modell um den gleichen Faktor wächst. Dieser Vergleich erklärt, warum sich die Abschnitte mit ähnlichem Gewicht in der Verdrehsteifigkeit stark unterscheiden können. Zusätzliche Längsspannungen können sich in der Nähe eines festen Endes entwickeln, das das Verdrehen verhindert. Die einheitlichen Torsionsformeln gelten für Regionen, in denen dieser Effekt vernachlässigbar ist.
:::

## Überlagerung von Spannungen in einem Punkt

:::teorema{#von-mises-flessione-torsione titolo="Vergleichsspannung nach von Mises bei einer Normal- und zwei Schubspannungen"}
Da das elastische Problem linear ist, fügen Spannungen durch individuelle innere Kräfte und Momente Komponenten nach Bauteilen hinzu. Bei einem Zustand mit nur $\sigma_x$, $\tau_{xy}$ und $\tau_{xz}$ ungleich Null ist der von Mises äquivalente Stress

$$
\sigma_{\mathrm{eq}}=
\sqrt{\sigma_x^2+3(\tau_{xy}^2+\tau_{xz}^2)}.
$$

Die beiden Schubkomponenten bilden einen Vektor in der Ebene des Querschnitts. Die Drehung der Achsen um $x$ kann eine Achse mit diesem Vektor ausrichten und die andere Komponente auf Null reduzieren. Die Vektorgröße beträgt $\sqrt{\tau_{xy}^2+\tau_{xz}^2}$, und das von-Mises-Kriterium ist invariant unter Achse Rotation. Dies gibt der Ebene Spannung Formel mit einer einzigen gleichwertigen Schubkomponente.

Die Spannungen **werden zum gleichen Punkt** hinzugefügt. Wenn ein Balken sowohl vertikale Querkraft als auch Drehmoment trägt, kann der Torsionsbeitrag mit oder gegen den Beitrag der Querkraft, je nach Punkt, wirken. Fügen Sie zuerst die signierten Komponenten hinzu, dann berechnen Sie die Vergleichsspannung.
:::

:::esempio{titolo="Biegung und Schub in einem Rechteckquerschnitt"}
In einem Rechteck unter Biegen und nur vertikale Querkraft, hat die Biegespannung seine größte Größe an den extremen Fasern, wo die Jourawski Schubspannung verschwindet. Am Schwerpunkt verschwindet die Normalspannung und die Schubspannung erreicht ihr Maximum. Angenommen, die extremen Faserspannungen sind $\pm30\,\mathrm{MPa}$ und die maximale Schubspannung $12\,\mathrm{MPa}$. Bei den extremen Fasern ist die Vergleichsspannung $30\,\mathrm{MPa}$. Am Schwerpunkt ist es $12\sqrt3\,\mathrm{MPa}$.

Die Einstellung $\eta=\dfrac{2y}{h}$ gibt die äquivalente quadrierte Spannung als $900\eta^2+432(1-\eta^2)^2$ in $\mathrm{MPa^2}$ an. Die Expansionsrenditen $432+36\eta^2+432\eta^4$. Da alle nicht konstanten Koeffizienten positiv sind, steigt der Ausdruck mit $|\eta|$ und erreicht sein Maximum an den extremen Fasern. Die Kombination der maximalen Normalspannung und der maximalen Schubspannung an einem Punkt würde stattdessen $\sqrt{1\,332}\,\mathrm{MPa}$ ergeben, einen Wert, der in diesem Querschnitt nie erreicht wurde.
:::
