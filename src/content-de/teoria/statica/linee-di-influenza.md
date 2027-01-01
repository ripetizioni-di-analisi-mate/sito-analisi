---
titolo: "Einflusslinien"
sommario: "Wie sich Lagerkraft, Querkraft und Biegemoment bei wandernder Last ändern, wie man Einflusslinien mit den Gleichgewichtsbedingungen oder dem Satz von Müller-Breslau ermittelt und daraus Höchst- und Tiefstwerte für bewegliche Lasten bestimmt."
---

## Wandernde Einheitslast und Einflusslinie

Bisher hatten die Lasten einen festen Angriffspunkt. Jetzt wandert die Last. Wir untersuchen, wie sich eine ausgewählte Größe mit der Laststellung ändert.

:::definizione{#carico-unitario-viaggiante titolo="Wandernde Einheitslast"}
Betrachten Sie eine nach unten senkrechte Kraft von der Stärke $1$ bei der Koordinaten $\xi$ auf einem horizontalen Balken. Die Koordinaten $\xi$ werden entlang der $x$ Achse des Balkens gemessen und können zwischen den Enden beliebig viel Wert annehmen, daher der Name **bewegte Einheitslast**. Es stellt eine Last dar, die die Position ändert, wie ein Fahrzeug auf einer Brücke, ein Kranwagen, der sich entlang seiner Start- und Landebahn bewegt, oder eine Menge auf einer Fußgängerbrücke.

Die Einheitslast wird als dimensionslos behandelt. Seine Reaktion ist dann dimensionslos für Kräfte (Reaktionen und Querkraft) und hat Längenmaße, in $\mathrm{m}$ für Momente. Die Multiplikation um eine tatsächliche Lastgröße in $\mathrm{kN}$ ergibt $\mathrm{kN}$ bzw. $\mathrm{kN\,m}$.

::struttura{nodi="A,0,0;B,6,0" aste="A-B" vincoli="A,cerniera;B,carrello" forze="2.5 0,0,-1.5,1" quote="A,2.5 0,ξ,1;A,B,L,1.6" titolo="Einfach gelagerter Balken der Spannweite $L$ mit wandernder Einheitslast an der Stelle $\xi$"}
:::

:::definizione{#linea-di-influenza titolo="Einflusslinie"}
$X$ sei eine Reaktion einer statisch bestimmten Struktur, wie z.B. eine Lagerreaktion, Querkraft $T$ oder Biegemoment $M$ in einem festen Abschnitt $S$. Die **Einflusslinie** für $X$ ist die Funktion
$$
\eta_X(\xi) = \text{Wert von } X \text{ wenn nur die Einheitslast wirkt in } \xi .
$$
Sein Diagramm zeichnet sich entlang der Achse des Balkens, mit den positiven Ordnungen über der Achse und negativ unten, und es wird auch als eine Linie der Einfluss. Die bestellte $\eta_X(\xi)$ sagt, was $X$ wert ist, wenn die Einheitslast in $\xi$ liegt; daher erzeugt eine konzentrierte Belastung $P$ in $\xi$ den Wert $P\,\eta_X(\xi)$, wie das Theorem auf dem Wert einer Größe mit der Einflusslinie gewährleistet.

Für den einfach abgestützten Balken, mit einem Gelenk bei $A$ und eines Loslagers bei $B$, in Momenten etwa $A$ mit der Last bei $\xi$ ergibt $V_B\,L - 1 \cdot \xi = 0$, so
$$
\eta_{V_B}(\xi) = \frac{\xi}{L} .
$$
Die Reaktion des Loslagers ist nichts mit der Last über dem Gelenk, wächst linear und ist $1$ mit der Last über dem Loslager wert.
:::

:::attenzione
Die Einflusslinie und das Diagramm einer Belastungskennzahl sind zwei verschiedene Funktionen. Im Diagramm ist die Last still und variiert den Abschnitt; in der Einflusslinie ist der Abschnitt fest und ändert die Position der Last. Für den Träger mit $L = 6\,\mathrm{m}$ und Abschnitt $S$ in $x = 2\,\mathrm{m}$, gilt die Einflusslinie des Schnittes in $S$ in $\xi = 4\,\mathrm{m}$
$$
\eta_{T}(4) = \frac{1}{3} ,
$$
Während das Scherschema, das durch eine an $x = 2\,\mathrm{m}$ befestigte Einheitslast erzeugt wird, nach Abschnitt $x = 4\,\mathrm{m}$ ermittelt wird, ergibt $-\dfrac{1}{3}$.
:::

## Statische Methode

Die direkteste Möglichkeit, eine Einflusslinie zu erhalten, besteht darin, das Gleichgewicht mit der Last an einer allgemeinen Position anzuwenden, wobei $\xi$ als Parameter übrigbleibt.

::::teorema{#linee-lineari-a-tratti titolo="Einflusslinien der statisch bestimmten Balken"}
Es wird ein statisch bestimmter horizontaler Balken gegeben, der aus einem oder mehreren starren, durch Gelenke verbundenen Körpern mit glatten und bilateralen Bindungen besteht, und es wird eine $X$-Reaktion gebunden oder $M$ oder $T$ in einem $S$-Schnittabschnitt $s$. Dann:

- $\eta_X$ ist linear auf jedem Intervall, über das die Last am gleichen Körper und auf derselben Seite von $S$ bleibt;
- $\eta_X$ ist kontinuierlich, außer $\eta_T$, die einen Sprung bei $\xi = s$ Magnituden $1$ hat:
$$
\lim_{\xi \to s^+} \eta_T(\xi) - \lim_{\xi \to s^-} \eta_T(\xi) = 1 .
$$

Das Diagramm einer Einflusslinie ist daher ein Bruch, und um es zu zeichnen, reichen die Reihenfolgen an den Stellen, wo sich die Steigung ändert: Extreme, Stützen, innere Gelenke und Abschnitt $S$.

:::dimostrazione
Die Lastposition tritt nur als linearer Begriff in die Gleichgewichtsgleichungen ein.

Die Gleichgewichtsbedingungen jedes Körpers werden mit der Einheitslast in $\xi$ auf den Körper $k$ geschrieben. Die Unbekannten sind Reaktionen und Kräfte in den inneren Gelenken; ihre Koeffizienten hängen nur von der Geometrie ab, und die Systemmatrix ist umkehrbar, weil die Struktur statisch bestimmt ist. Die bekannten Terme sind null, außer die des Körpers $k$: $-1$ in der vertikalen Translation Gleichung und $-(\xi - x_k)$ in der Rotationsgleichung um einen Punkt $x_k$ des Körpers. Der Vektor der bekannten Terme ist daher eine nahe Funktion von $\xi$, bis die Last auf dem Körper $k$ bleibt, und daher auch die Lösung.

Bei der Belastung in einem inneren Gelenk ist das System der äußeren Kräfte, die auf des gesamten Tragwerks wirken, gleich, ob die Last auf den linken oder den rechten Körper aufgebracht wird; die Lagerreaktionen stimmen überein, so dass die Einflusslinien der Reaktionen auch in den Gelenken kontinuierlich sind.

Finden Sie den Moment und Querkraft bei $S$ aus dem Gleichgewicht des Teils links von $S$. Sie umfassen die Reaktionen auf diesen Teil, die affine Funktionen von $\xi$ sind, und einen Lastbeitrag nur für $\xi < s$: $-(s - \xi)$ zum Moment und $-1$ zur Querkraft. $-(s - \xi)$ verschwindet für $\xi = s$, also ist $\eta_M$ kontinuierlich. $-1$ ist für $\xi < s$ vorhanden und fehlt für $\xi > s$, also hat $\eta_T$ einen Aufwärtssprung bei $S$ von der Magnitude $1$.
:::
::::

:::esempio{titolo="Reaktionen des Trägers"}
Für einen einfach gestützten Spannbalken $L$ mit einem Gelenk bei $A$ und eines Loslagers bei $B$ wirkt die Einheitslast bei $\xi$ vertikal, also $H_A = 0$. Die Gleichungen für vertikale Kräftegleichgewicht und Momentengleichgewicht sind etwa $A$
$$
\begin{cases}
V_A + V_B - 1 = 0 \\
V_B\,L - 1 \cdot \xi = 0
\end{cases}
$$
und geben
$$
\eta_{V_A}(\xi) = \frac{L - \xi}{L} ,
\qquad
\eta_{V_B}(\xi) = \frac{\xi}{L} .
$$
Die beiden Linien sind Segmente: $\eta_{V_A}$ fällt von $1$ unter $A$ auf $0$ unter $B$, $\eta_{V_B}$ Salz von $0$ auf $1$. An jeder Lastposition beträgt ihre Summe $1$, wie durch vertikale Kräftegleichgewicht erforderlich.

::struttura{nodi="A,0,0;B,6,0" aste="A-B" vincoli="A,cerniera;B,carrello" diagramma="0,0,6,0,(1/6)*s" segni=1 titolo="Einflusslinie von $V_B$ für den einfach gelagerten Balken mit $L = 6\,\mathrm{m}$ und $\eta_{V_B}(\xi) = \dfrac{\xi}{6}$"}
:::

## Moment und Querkraft im Querschnitt eines einfach gelagerten Balkens

Verwenden Sie die Zeichenkonvention aus dem Kapitel über innere Kräfte und Momente: $M > 0$, wenn die unteren Fasern unter Zug sind, und $T > 0$, wenn die Querkraft neigt, das Balkenelement im Uhrzeigersinn zu drehen.

::::teorema{#linee-trave-appoggiata titolo="Einflusslinien von M und T im Träger"}
Sowohl ein Träger mit $L$ Licht, mit Gelenk in $A$ ($x = 0$) und das Loslager in $B$ ($x = L$) gegeben und $S$ der Abschnitt von Assisse $a$, mit $0 < a < L$ und $b = L - a$. Dann gilt
$$
\eta_M(\xi) =
\begin{cases}
\dfrac{b}{L}\,\xi & \text{falls } 0 \le \xi \le a \\[8pt]
\dfrac{a}{L}\,(L - \xi) & \text{falls } a \le \xi \le L
\end{cases}
\qquad
\eta_T(\xi) =
\begin{cases}
-\dfrac{\xi}{L} & \text{falls } 0 \le \xi < a \\[8pt]
\dfrac{L - \xi}{L} & \text{falls } a < \xi \le L
\end{cases}
$$
Die Einflusslinie des Moments ist ein Dreieck mit dem Scheitelpunkt unter dem Abschnitt, mit der höchsten Ordnung $\eta_M(a) = \dfrac{ab}{L}$; die Schnittlinie besteht aus zwei parallelen Segmenten, Steigung $-\dfrac{1}{L}$, die von $-\dfrac{a}{L}$ auf $\dfrac{b}{L}$ mit einem Sprung von $1$ in $S$. Für $L = 6\,\mathrm{m}$ und $a = 2\,\mathrm{m}$ die maximale Sortierung von $\eta_M$ ist $\dfrac{2 \cdot 4}{6} = \dfrac{4}{3}\,\mathrm{m}$, und $\eta_T$ springen von $-\dfrac{1}{3}$ zu $\dfrac{2}{3}$.

:::dimostrazione
Nehmen Sie die Portion, die *nicht* enthält die Last im Gleichgewicht, da es nur eine Stütze Reaktion trägt.

Wenn die Last rechts von $S$ ($\xi > a$) liegt, sind die einzigen Kräfte und Momente auf Teil $AS$ die Reaktion $V_A = \dfrac{L - \xi}{L}$ und die inneren Ergebnisstoffe bei $S$. Momente etwa $S$ nehmen und vertikale Kräfte summieren
$$
M = V_A\,a = \frac{a}{L}\,(L - \xi) ,
\qquad
T = V_A = \frac{L - \xi}{L} ,
$$
da die positive Querkraft auf den linken Teil abwärts wirkt. Wenn die Last links von $S$ ($\xi < a$) ist, betrachten Sie Teil $SB$, die nur $V_B = \dfrac{\xi}{L}$ und die internen Ergebnisstoffe bei $S$. Auf der rechten Seite wirkt die positive Querkraft nach oben, so
$$
M = V_B\,b = \frac{b}{L}\,\xi ,
\qquad
T + V_B = 0 \;\Longrightarrow\; T = -\frac{\xi}{L} .
$$
Bei $\xi = a$ geben beide Ausdrücke für den Moment $\dfrac{ab}{L}$ an, während die Scherausdrücke sich um $\dfrac{L - a}{L} + \dfrac{a}{L} = 1$ unterscheiden.
:::
::::

::struttura{nodi="A,0,0;S,2,0;B,6,0" aste="A-B" vincoli="A,cerniera;B,carrello" diagramma="0,0,2,0,(2/3)*s;2,0,6,0,4/3+(-1/3)*s" segni=1 titolo="Einflusslinie des Moments in $S$ ($\mathrm{m}$) mit $L = 6\,\mathrm{m}$ und $a = 2\,\mathrm{m}$ sowie Scheitel $\dfrac{ab}{L} = \dfrac{4}{3}$"}

::struttura{nodi="A,0,0;S,2,0;B,6,0" aste="A-B" vincoli="A,cerniera;B,carrello" diagramma="0,0,2,0,(-1/6)*s;2,0,6,0,2/3+(-1/6)*s" segni=1 titolo="Einflusslinie der Querkraft in $S$ mit $L = 6\,\mathrm{m}$ und $a = 2\,\mathrm{m}$ und einem Sprung um $1$ von $-\dfrac{1}{3}$ auf $\dfrac{2}{3}$"}

:::osservazione{#costruzione-grafica titolo="Grafische Konstruktion der M- und T-Linien"}
Die rechte Zweig von $\eta_M$, bis zur vertikalen $A$, trifft die Ordinierte $a$; der linke Zweig, verlängert bis zur vertikalen für $B$, trifft die Ordinierte $b$. Daher zeichnet sich die Einflusslinie des Moments durch die Angabe der bestellten $a$ auf die Vertikale für $A$ und der bestellten $b$ auf die Vertikale für $B$, indem man jeweils die beiden Punkte mit der entgegengesetzten Stütze zusammenführt und von jedem Segment den Abschnitt behält, der zu der Vertikalen für $S$ gelangt; die beiden Abschnitte treffen sich im Höhepunkt der Ordnung $\dfrac{ab}{L}$. Ebenso sind die beiden Zweige von $\eta_T$ gerade $\eta = -\dfrac{\xi}{L}$ und $\eta = \dfrac{L - \xi}{L}$, die durch die Stützen gehen und $-1$ unter $B$ und $1$ unter $A$ bestellt haben.
:::

## Träger mit Überhang und Kragträger

:::osservazione{#travi-con-sbalzi titolo="Balken mit Überhängen"}
In einem Balken mit einem oder zwei Überhängen befindet sich die Last auf dem Überhang auf dem gleichen starren Körper wie die Last in der Gänge. Für das Theorem auf den Einflusslinien der statisch bestimmten Balken gelten die Ausdrücke, die für $\xi$ zwischen den Stützen gefunden werden, auch für die Überspannungen: Die Einflusslinien der Reaktionen und die von $M$ und $T$ in einem Abschnitt der Kampanie verlängern sich gerade über die Stützen hinaus.

Betrachten Sie den Gelenkbalken in $A$ ($x = 0$), den Loslager in $B$ ($x = 6\,\mathrm{m}$) und den $BC$ langen Überhang $2\,\mathrm{m}$. Dann gilt $\eta_{V_A} = \dfrac{6 - \xi}{6}$ gilt $-\dfrac{1}{3}$ mit der Last in $C$, und $\eta_{V_B} = \dfrac{\xi}{6}$ gilt $\dfrac{4}{3}$. Eine Last auf dem Überhang neigt dazu, den Balken in $A$ zu heben, die daher auch die Verschiebung nach oben verhindern soll: aus diesem Grund werden bilaterale Bindungen übernommen.

::struttura{nodi="A,0,0;B,6,0;C,8,0" aste="A-C" vincoli="A,cerniera;B,carrello" diagramma="0,0,6,0,1+(-1/6)*s;6,0,8,0,(-1/6)*s" segni=1 titolo="Einflusslinie von $V_A$ für den Balken mit Kragarm. Die Ordinate ist negativ mit dem Wert $-\dfrac{1}{3}$ bei Last in $C$"}
:::

:::teorema{#sezione-sullo-sbalzo titolo="Abschnitt über einen Überhang oder ein Kragträger"}
$S$ sei ein Abschnitt bei der Koordinaten $s$ auf einem rechten Überhang oder ein Freischwinger links, mit dem rechten Ende frei. Dann gilt
$$
\eta_M(\xi) =
\begin{cases}
0 & \text{falls } \xi < s \\
-(\xi - s) & \text{falls } \xi > s
\end{cases}
\qquad
\eta_T(\xi) =
\begin{cases}
0 & \text{falls } \xi < s \\
1 & \text{falls } \xi > s
\end{cases}
$$
Es folgt vom Gleichgewicht des Stammes rechts von $S$, das frei ist: wenn die Last nicht auf diesem Stamm liegt, sind die inneren Aktionen in $S$ nichtig; wenn die Last in $\xi > s$ liegt, gibt das Gleichgewicht bei der Drehung um $S$ $M = -1 \cdot (\xi - s)$ und das bei der vertikalen Übertragung gibt $T - 1 = 0$. Im Balken mit gerade gesehenem Überhang wird für den Abschnitt $D$ in $x = 7\,\mathrm{m}$ $\eta_M = -1\,\mathrm{m}$ mit der Last in $C$ erreicht. Die Lasten in der $AB$-Kampffläche beeinflussen nicht die internen Wirkungen des Überhangs.
:::

:::esempio{titolo="Kragträger"}
Für ein $L$, langes Kragträger in $A$ ($x = 0$) eingeklemmt und rechts frei, gibt das Gleichgewicht mit der Last in $\xi$
$$
\begin{cases}
V_A - 1 = 0 \\
M_A - 1 \cdot \xi = 0
\end{cases}
$$
$\eta_{V_A}(\xi) = 1$ und $\eta_{M_A}(\xi) = \xi$, mit $M_A$ gegen den Uhrzeigersinn. Das fixe Reaktionsmoment steigt linear mit Abstand von der Last zur Stütze. Für Abschnitt $S$ in $x = 1{,}5\,\mathrm{m}$ eines langen Kragträgers $4\,\mathrm{m}$ gibt Theorem auf dem Abschnitt über dem Überhang die Linie in der Abbildung, mit bestellt $-2{,}5\,\mathrm{m}$ zum freien Extrem.

::struttura{nodi="A,0,0;S,1.5,0;B,4,0" aste="A-B" vincoli="A,incastro,180" diagramma="0,0,1.5,0,0;1.5,0,4,0,(-1)*s" segni=1 titolo="Einflusslinie des Moments in $S$ für einen Kragträger der Länge $4\,\mathrm{m}$ mit $S$ im Abstand $1{,}5\,\mathrm{m}$ von der Einspannung ($\mathrm{m}$)"}
:::

## Kinematische Methode nach Müller-Breslau

Die Gleichgewichtsmethode erfordert eine Gleichung für jedes Segment. Das Prinzip der virtuellen Arbeit gibt die Form der gesamten Einflusslinie in einer einzigen Konstruktion.

:::richiamo{titolo="Prinzip der virtuellen Arbeit"}
Annahmen: ein System starrer Körper mit reibungsfreien bilateralen Bindungen und unendlichen virtuellen Verschiebungen, die mit den Bindungen kompatibel sind.

Statement: Das System ist im Gleichgewicht, wenn und nur, wenn die angewandten Kräfte für jede kompatible virtuelle Verschiebung Null virtuelle Arbeit tun. Siehe Kapitel über das Prinzip der virtuellen Arbeit.
:::

:::definizione{#sconnessione-e-spostamento-coniugato titolo="Auflösung und Versetzung"}
Um $X$ durch virtuelle Arbeit zu bestimmen, geben Sie die Zurückhaltung, die $X$ bietet, und behandeln $X$ als angewandte generalisierte Kraft. **Konjugierte Bewegung** $\delta_X$ ist die kinematische Größe, die die virtuelle Arbeit von $X$ $X\,\delta_X$ wert ist.

- Vertikale Reaktion $V$ einer Halterung: Die vertikale Bindung wird entfernt; $\delta_X$ ist die vertikale Verschiebung des Punktes, positiv nach oben.
- Reaktives Moment $M_A$ einer Klemme: ersetzt die Grube durch ein Gelenk; $\delta_X$ ist die Drehung $\varphi$ des Körpers in $A$, positiv gegen den Uhrzeigersinn.
- Biegemoment $M$ in $S$: Ein Gelenk wird in $S$; $\delta_X = \Delta\varphi = \varphi_s - \varphi_d$ eingefügt, der linke Rumpf wird weniger rotiert als der rechte Rumpf.
- Stückelung $T$ in $S$: wird in $S$ ein Doppelpendel mit den Beilen parallel zur Balkenachse, das nur den relativen vertikalen Verlauf freilässt; $\delta_X = \Delta v = v_d - v_s$, vertikale Verschiebung des rechten Rumpfes minus der des linken Rumpfes.

Die Zeichen folgen den Konventionen für $M$ und $T$. Der positive Moment wirkt gegen den Uhrzeigersinn auf den linken Rumpf und den rechten Rumpf auf den Uhrzeigersinn, also ist seine Arbeit $M\,\varphi_s - M\,\varphi_d$. Positive Querkraft wirkt nach unten auf dem linken Segment und nach oben auf der rechten Seite, so dass seine Arbeit ist $-T\,v_s + T\,v_d$.
:::

::::teorema{#teorema-di-muller-breslau titolo="Satz von Müller-Breslau"}
$X$ sei eine Lagerreaktion oder der Wert $M$ oder $T$ in einem Abschnitt $S$ eines statisch bestimmten Balkens, der aus starren Körpern mit reibungsfreien bilateralen Bindungen besteht. Die Freigabe entsprechend $X$ und betrachten die unendliche Bewegung des resultierenden Mechanismus, für den die Konjugatverlagerung $\delta_X = 1$ beträgt. Dann gilt
$$
\eta_X(\xi) = v(\xi) ,
$$
wobei $v(\xi)$ die vertikale Verschiebung, nach oben, des Punktes auf dem Balken bei der Koordinaten $\xi$ ist. Mit anderen Worten, die Einflusslinie für $X$ ist das vertikale Verschiebungsdiagramm des Mechanismus unter einer Einheitskonjugatverschiebung.

:::dimostrazione
Wenden Sie das Prinzip der virtuellen Arbeit auf die freigegebene Struktur an, indem Sie die unendliche Bewegung des Mechanismus als seine virtuelle Verschiebung nehmen.

Das Tragwerk ist statisch bestimmt, also die einfache Bindung, die $X$ ausstreckt, wird ein Mechanismus mit einem einzigen Grad an Freiheit, und seine Bewegungshandlungen sind alle proportional zu einem einzigen; Sie wählen das mit $\delta_X = 1$. Mit der Einheitslast in $\xi$ ist die ursprüngliche Struktur im Gleichgewicht. Die ungebundene Struktur, die der Last und Kraft $X$ unterliegt, die als aktiv betrachtet wird, steht im Gleichgewicht mit den gleichen Reaktionen wie die verbleibenden Bindungen. Die Bewegung des Mechanismus ist mit den verbleibenden Bindungen kompatibel, die glatt sind, so dass ihre Reaktionen keine Arbeit tun. Die Einheitslast ist nach unten gerichtet, also ist ihre Arbeit $-1 \cdot v(\xi)$. Für das Prinzip virtueller Arbeiten
$$
X \cdot 1 - 1 \cdot v(\xi) = 0 ,
$$
$X = v(\xi)$. Der Wert $X$ bei der Einheitslast bei $\xi$ beträgt per Definition $\eta_X(\xi)$, also $\eta_X(\xi) = v(\xi)$.
:::
::::

:::osservazione{#forma-della-linea-di-influenza titolo="Form der Einflusslinie durch den Mechanismus"}
Jeder Körper des Mechanismus dreht sich um sein momentanes Zentrum relativ zum Boden, so dass seine vertikale Verschiebung $v = \varphi\,(x - x_C)$ ist, wo $x_C$ die horizontale Koordinaten dieses Zentrums ist. Die folgenden Eigenschaften erlauben es, die Einflusslinie direkt zu zeichnen:

- auf jedem starren Körper ist die Linie gerade, mit einer Steigung gleich seiner Rotation $\varphi$;
- die Linie ist an den verbleibenden festen Stiften und Loslager, die als Drehzentren dienen, Null und hat eine Nullneigung entlang des festen Segments;
- an der Strecke, an der $M$ gesucht wird, hat die Linie eine Ecke mit einer Neigungsdifferenz von $1$;
- an der Sektion, wo $T$ gesucht wird, sind die beiden Zweige parallel, weil die Parallelverbindung relative Rotation verhindert und die Linie um $1$ springt.

Die Koordinaten können aus den Rotationen der Körper oder durch Anwendung der Gleichgewichtsmethode an einem Punkt auf jedem Segment gefunden werden.
:::

:::esempio{titolo="Moment in einem Schnitt des frei aufliegenden Balkens"}
Für den Moment in $S$ ($x = a$) des Trägers unterstützt wird ein Gelenk in $S$. Der Rumpf $AS$ dreht sich um $A$ von $\varphi_1$, der Rumpf $SB$ um $B$ von $\varphi_2$, und die beiden Stämme müssen in $S$ um die gleiche Verschiebung gedreht werden. Die Bedingungen, die gemeinsam erfüllt werden müssen, sind
$$
\begin{cases}
\varphi_1\,a = \varphi_2\,(a - L) \\
\varphi_1 - \varphi_2 = 1
\end{cases}
$$
Und sie geben $\varphi_1 = \dfrac{b}{L}$, $\varphi_2 = -\dfrac{a}{L}$. Die Verschiebung von $S$ ist $v(a) = \varphi_1\,a = \dfrac{ab}{L}$, die gleiche Ordnung, die durch die statische Methode gefunden wird. Die Abbildung zeigt den Mechanismus für $L = 6\,\mathrm{m}$ und $a = 2\,\mathrm{m}$: die verschobene, gestrichelte Konfiguration entspricht der Einflusslinie des Moments in $S$.

::struttura{nodi="A,0,0;S,2,0;B,6,0" aste="A-S;S-B" cerniere="S" vincoli="A,cerniera;B,carrello" tratteggi="0,0 2,1.3333 6,0" punti="2,1.3333,S',pieno" etichette="0.9,1.05,φ_1;4.3,1.05,φ_2" titolo="Mechanismus mit Gelenk in $S$ und Relativdrehung $\varphi_1 - \varphi_2 = 1$. Die Verschiebung von $S$ beträgt $\dfrac{ab}{L} = \dfrac{4}{3}\,\mathrm{m}$"}
:::

## Gerberträger

In einem Gerber Balken sind die Körper in der Reihenfolge angeordnet: der Trägerbalken ist an den Boden in einer statisch bestimmten Weise gebunden, der Träger wird auf ihn im inneren Gelenk gestützt. Das Müller-Breslau-Theorem macht die Form der Einflusslinien sofort.

:::teorema{#linee-trave-gerber titolo="Einflusslinien von Gerberträgern"}
Betrachten wir einen Gerberstrahl, der aus einer Stützspanne und einer an der Innenscharnier $C$ zusammengefügten Spannspanne besteht. Dann:

- die Einflusslinie für eine Ansprechrate der Schwebespanne (eine ihrer Reaktionen oder $M$ oder $T$ an einem ihrer Abschnitte) ist während der gesamten Stützspanne gleich Null;
- über die Schwebespanne ist die Einflusslinie für eine Ansprechwirkung der Stützspanne das gerade Segment von der Ordinate bei $C$ bis Null am Bodenträger der Schwebespanne.

Es folgt aus dem Müller-Breslau-Theorem. Eine Trennung im Trägerstrom lässt den Träger an der Oberfläche statisch bestimmt gebunden, also still, und die Linie ist nichts auf dem Träger. Eine Trennung im Trägerbalken hinterlässt die gekreiste Reichweite in $C$ und auf dem Boden, so dass die Reichweite dreht sich um seine Unterstützung, und die Linie gibt es ein Segment, das unter der Unterstützung abgesagt wird.
:::

:::esempio{titolo="Gerberträger mit einem Träger"}
Im Balken in der Abbildung hat der Trägerträger $AC$ das Gelenk in $A$, das Loslager in $B$ und der Überhang $BC$; der Träger der Tragkraft $CD$ ist in $C$ verbunden und mit einem Loslager in $D$ gestützt.

::struttura{nodi="A,0,0;B,6,0;C,8,0;D,12,0" aste="A-C;C-D" cerniere="C" vincoli="A,cerniera;B,carrello;D,carrello" quote="A,B,6 m;B,C,2 m;C,D,4 m" titolo="Gerberträger mit Hauptträger $AC$ samt Kragarm und Einhängeträger $CD$"}

Die Reaktion $V_D$ gehört zum Träger. Durch das Entfernen des Loslagers in $D$ bleibt der Balken $AC$ still und $CD$ dreht sich um $C$; mit $v(D) = 1$ erhalten Sie $\eta_{V_D} = 0$ von $AC$ und $\eta_{V_D} = \dfrac{\xi - 8}{4}$ von $CD$.

Der Moment in $B$ gehört zum Trägerbalken. Einen Gelenk in $B$ einfügend, bleibt der Rumpf $AB$ still, weil er das Gelenk in $A$ und den Loslager in $B$ hat; der Rumpf $BC$ dreht sich um $B$ mit $\varphi_d = -1$, weil $\varphi_s - \varphi_d = 1$ und $\varphi_s = 0$ der Balken $CD$ um $D$ dreht. Die Verschiebung von $C$ ist $v(C) = -1 \cdot 2 = -2\,\mathrm{m}$, also
$$
\eta_{M_B}(\xi) =
\begin{cases}
0 & \text{falls } 0 \le \xi \le 6 \\
-(\xi - 6) & \text{falls } 6 \le \xi \le 8 \\
-\dfrac{12 - \xi}{2} & \text{falls } 8 \le \xi \le 12
\end{cases}
$$
Die statische Kontrolle mit der Last in $C$ ist sofort: die Last belastet den Überhang bei $2\,\mathrm{m}$ von $B$, dann $M_B = -2\,\mathrm{m}$.

::struttura{nodi="A,0,0;B,6,0;C,8,0;D,12,0" aste="A-C;C-D" cerniere="C" vincoli="A,cerniera;B,carrello;D,carrello" diagramma="0,0,6,0,0;6,0,8,0,(-1)*s;8,0,12,0,-2+(1/2)*s" segni=1 titolo="Einflusslinie des Moments in $B$ ($\mathrm{m}$). Sie verschwindet auf $AB$ und erreicht ihr Minimum in $C$ mit $-2$"}
:::

## Einflusslinien für vorgegebene Lasten auswerten

:::richiamo{titolo="Begriffsbestimmung für ’Integral’"}
Annahme: $f$ ist stückweise kontinuierlich auf $[c, d]$.

Aussage: der integrale $\displaystyle\int_c^d f(\xi)\,d\xi$ entspricht dem signierten Bereich zwischen dem Graphen von $f$ und der Achse, wobei $f > 0$ und $f < 0$ positiv sind. Siehe das Kapitel über bestimmte Integrale in Mathematische Analyse 1.
:::

::::teorema{#valore-con-la-linea-di-influenza titolo="Wert einer Größe mit der Einflusslinie"}
Lassen Sie $\eta_X$ die Einflusslinie für eine Antwort $X$ eines statisch bestimmten Balkens sein. Wenn Abwärtspunktlasten $P_1, \dots, P_n$ bei Koordinaten $\xi_1, \dots, \xi_n$ und eine nach unten verteilte Last $q(\xi)$ über das Intervall $[c, d]$ wirken, dann
$$
X = \sum_{i=1}^{n} P_i\,\eta_X(\xi_i) + \int_c^d q(\xi)\,\eta_X(\xi)\,d\xi .
$$
Bei einer gleichmäßigen Last $q$ ist das Integral $q\,\mathcal{A}$, wobei $\mathcal{A}$ der signierte Bereich unter der Einflusslinie über das geladene Intervall ist. Ein Paar $\mathcal{M}$ Antihistorie in $\xi_0$ angewendet trägt mit $-\mathcal{M}\,\eta_X'(\xi_0)$, wo $\eta_X'$ die Steigung der Linie in $\xi_0$ ist.

:::dimostrazione
Virtuelle Arbeit auf den Mechanismus im Müller-Breslau-Prinzip anwenden, mit $\delta_X = 1$ und Verschiebungen $v(\xi) = \eta_X(\xi)$. Die Abwärtskraft $P_i$ arbeitet $-P_i\,\eta_X(\xi_i)$. Die verteilte Last besteht aus Elementarkräften $q(\xi)\,d\xi$, deren Gesamtarbeit $-\displaystyle\int_c^d q(\xi)\,\eta_X(\xi)\,d\xi$ beträgt. Das Paar arbeitet $\mathcal{M}\,\varphi(\xi_0)$, wo die Rotation des Körpers, auf dem es wirkt, ist die Steigung $\varphi(\xi_0) = \eta_X'(\xi_0)$. Die Gesamtarbeit ist Null, also
$$
X - \sum_{i=1}^{n} P_i\,\eta_X(\xi_i) - \int_c^d q(\xi)\,\eta_X(\xi)\,d\xi + \mathcal{M}\,\eta_X'(\xi_0) = 0 ,
$$
die Forderung.
:::
::::

:::esempio{titolo="Moment in einem Abschnitt für gleichmäßige Kraft und Last"}
Auf dem Träger mit $L = 6\,\mathrm{m}$ wirken die Kraft $P = 12\,\mathrm{kN}$ in $\xi = 4\,\mathrm{m}$ und die gleichmäßige Last $q = 3\,\mathrm{kN/m}$ auf die gesamte Leuchte. Für Abschnitt $S$ bei $x = 2\,\mathrm{m}$, hat die Momenteinflußlinie einen Spitzen $\dfrac{4}{3}\,\mathrm{m}$, eine Koordinaten $\eta_M(4) = \dfrac{2}{6}\,(6 - 4) = \dfrac{2}{3}\,\mathrm{m}$ und eine Fläche $\mathcal{A} = \dfrac{1}{2} \cdot 6 \cdot \dfrac{4}{3} = 4\,\mathrm{m^2}$. Also gilt
$$
M_S = 12 \cdot \frac{2}{3} + 3 \cdot 4 = 8 + 12 = 20\,\mathrm{kN\,m} .
$$
Das direkte Gleichgewicht ergibt $V_A = 12 \cdot \dfrac{2}{6} + 3 \cdot 3 = 13\,\mathrm{kN}$ und $M_S = 13 \cdot 2 - 3 \cdot 2 \cdot 1 = 20\,\mathrm{kN\,m}$, das gleiche Ergebnis.
:::

## Ungünstigste Stellung beweglicher Lasten

Die Konstruktion einer Brücke oder eines Kranbahnstrahls erfordert die größten und geringsten Werte einer Reaktion, wenn sich die Lasten bewegen. Einflusslinien bestimmen sie, ohne jede mögliche Lastposition zu prüfen.

:::teorema{#posizione-piu-sfavorevole titolo="Konzentrierte und verteilte Last unterschiedlicher Länge"}
$\eta_X$ sei die Einflusslinie für $X$, mit maximal $\eta_{\max}$ und mindestens $\eta_{\min}$.

- Eine bewegliche Kraft $P$ erzeugt den Höchstwert $P\,\eta_{\max}$, wenn sie sich am maximalen Punkt der Linie befindet, und den Mindestwert $P\,\eta_{\min}$, wenn sie am niedrigsten Punkt liegt.
- Eine einheitliche Last von $q$ unterschiedlicher Länge, die jede Reihe von Balkenabschnitten besetzen kann, ergibt den Höchstwert $q\,\mathcal{A}^+$, wenn sie alle Abschnitte erfasst, in denen $\eta_X > 0$, und der Mindestwert $q\,\mathcal{A}^-$, wenn sie alle Abschnitte besetzen, in denen $\eta_X < 0$; $\mathcal{A}^+$ und $\mathcal{A}^-$ die positive und die negative Fläche der Linie sind.

Es folgt aus dem Theorem auf dem Wert einer Größe mit der Einflusslinie: jeder geladene Abschnitt fügt zu $X$ den Beitrag $q\displaystyle\int \eta_X\,d\xi$, die positiv ist, wo $\eta_X > 0$ und negativ, wo $\eta_X < 0$. Die Last von unterschiedlicher Länge ist das Modell der Masse oder des Schnees, die auf einem beliebigen Teil der Struktur vorhanden sein können. Für den Balken mit Überhang und Abschnitt $S$ im Lager ist das Maximum des Moments mit der Last auf dem einzigen Kamp, das Minimum mit der Last auf dem einzigen Überhang.
:::

:::richiamo{titolo="Grundkonzept der vollständigen Berechnung"}
Annahmen: $f$ ist kontinuierlich auf einem Intervall $I$, und $c \in I$.

Statement: Die Funktion $F(z) = \displaystyle\int_c^z f(\xi)\,d\xi$ ist auf $I$ und $F'(z) = f(z)$ differenzierbar. Siehe das Kapitel über bestimmte Integrale in Mathematische Analyse 1.
:::

::::teorema{#carico-di-lunghezza-assegnata titolo="Streckenlast vorgegebener Länge"}
Sowohl $\eta_X$ kontinuierlich und wird eine gleichmäßige Belastung $q$ Länge zugewiesen $c$, die den Abschnitt $[z, z + c]$ besetzt und bewegt sich entlang des Balkens zu verschiedenen $z$. Dann ist der Wert
$$
X(z) = q \int_z^{z + c} \eta_X(\xi)\,d\xi
$$
ist stationär, wenn die Einflusslinien-ordinaten an den beiden Enden der Last gleich sind, $\eta_X(z) = \eta_X(z + c)$. Wenn die Einflusslinie dreieckig ist und $c$ weniger als die Länge ihrer Basis ist, tritt das Maximum an der einzigartigen Position auf, die gleiche Endordinaten gibt, wobei das geladene Intervall den Peak straddling.

:::dimostrazione
Schreiben Sie $X(z) = q\,\big(F(z + c) - F(z)\big)$, wo $F$ eine Stammfunktion von $\eta_X$ ist. Durch das grundlegende Theorem der Kalkül,
$$
X'(z) = q\,\big(\eta_X(z + c) - \eta_X(z)\big) ,
$$
Dass sie abgesagt wird, wenn und nur wenn sie an den Extremen gleich sind. Für die Dreieckslinie, bis die Last auf dem wachsenden Zweig $\eta_X(z + c) > \eta_X(z)$ und $X$ wächst; wenn alles auf dem absteigenden Zweig $X$ liegt, sinkt sie. Mit der Last auf dem Scheitelpunkt $\eta_X(z)$ wächst sie und $\eta_X(z + c)$ nimmt mit dem Wachstum um $z$, dann $X'$ ändert sich nur einmal, von positiv zu negativ, und der Steady-point ist der maximale Punkt.
:::
::::

:::esempio{titolo="Längenlast auf einem Träger"}
Ein Träger mit $L = 10\,\mathrm{m}$ trägt eine $q = 8\,\mathrm{kN/m}$ lange Last $c = 5\,\mathrm{m}$. Für Abschnitt $S$ in $x = 4\,\mathrm{m}$ hat die aktuelle Einflusslinie die Zweige $\eta = 0{,}6\,\xi$ und $\eta = 0{,}4\,(10 - \xi)$ und den Scheitelpunkt $2{,}4\,\mathrm{m}$. Die Endordinaten zu quantifizieren, gibt
$$
0{,}6\,z = 0{,}4\,(10 - z - 5) \quad\Longrightarrow\quad z = 2\,\mathrm{m} ,
$$
Die Last nimmt dann den Abschnitt von $2\,\mathrm{m}$ bis $7\,\mathrm{m}$, mit extremen Sortierungen $1{,}2\,\mathrm{m}$. Die Strecke auf dem Streckenabschnitt ist ein durch die vertikale durch $S$ geteilter Trapez:
$$
\mathcal{A} = \frac{1{,}2 + 2{,}4}{2} \cdot 2 + \frac{2{,}4 + 1{,}2}{2} \cdot 3 = 3{,}6 + 5{,}4 = 9\,\mathrm{m^2} ,
$$
$M_{S,\max} = 8 \cdot 9 = 72\,\mathrm{kN\,m}$. Die auf dem Abschnitt zentrierte Last von $1{,}5\,\mathrm{m}$ bis $6{,}5\,\mathrm{m}$ würde $71\,\mathrm{kN\,m}$ betragen.

::grafico{f="min(0.6*x,0.4*(10-x))+0*sqrt(x*(10-x))" xmin=-0.5 xmax=10.8 ymin=-0.4 ymax=3 area="min(0.6*x,0.4*(10-x));0;2;7" segmenti="2,0,2,1.2;7,0,7,1.2;4,0,4,2.4" punti="4,2.4,pieno" etichette="4,2.7,2,4;2,1.5,1,2;7,1.5,1,2" nomi="ξ,η" titolo="Einflusslinie des Moments in $S$ und Lage der Last der Länge $5\,\mathrm{m}$ für maximales $M_S$. Die Ordinaten an beiden Enden sind gleich"}
:::

:::osservazione{#convoglio-di-carichi titolo="Lastenzug"}
Ein **Konvoi** ist eine Gruppe von Kräften, die sich auf $P_1, \dots, P_n$ in festen gegenseitigen Entfernungen, wie die Achsen eines Fahrzeugs, konzentrieren. Wenn $z$ die Position der ersten Kraft und $d_i$ der Abstand von der ersten zur $i$. Kraft ist, ist die Reaktion
$$
X(z) = \sum_{i=1}^{n} P_i\,\eta_X(z + d_i) .
$$
Jeder Addierende ist in $z$ Linien linear, so dass auch $X(z)$ ist, und sein Maximum ist in einem Extrem eines linearen Strichs: wenn eine der Kräfte auf einem Einflusslinie-Scheitelpunkt liegt, oder geht oder geht aus dem Balken. Für eine Dreieckslinie werden dann die Positionen mit jeder Kraft auf dem Scheitelpunkt geprüft. Zwei Kräfte von $10\,\mathrm{kN}$ zu $3\,\mathrm{m}$ Abstand auf dem Träger gestützt auf das frühere Beispiel Schaden $10 \cdot 2{,}4 + 10 \cdot 1{,}2 = 36\,\mathrm{kN\,m}$ mit der ersten Kraft auf $S$ und die zweite $x = 7\,\mathrm{m}$, und $10 \cdot 0{,}6 + 10 \cdot 2{,}4 = 30\,\mathrm{kN\,m}$ mit der zweiten Kraft auf $S$ und die erste in $x = 1\,\mathrm{m}$, so dass das Maximum ist $36\,\mathrm{kN\,m}$.
:::
