---
titolo: "Ruhende Fluide"
sommario: "Hydrostatischer Druck, Manometer, hydraulische Presse und Schwimmen von Körpern."
---

## Druck und Dichte

:::definizione{#pressione titolo="Auf eine Fläche verteilte Kraft"}
Ein **Fluid** ist eine Flüssigkeit oder ein Gas, also ein Stoff, der fließen kann und die Form seines Behälters annimmt. Ein ruhendes Fluid übt auf die Flächen, die es berührt, senkrecht zu ihnen gerichtete Kräfte aus. Der **Druck** auf eine kleine Fläche gibt an, welche senkrechte Kraft je Quadratmeter auf sie wirkt. Ist der Druck gleichmäßig verteilt, also an allen Punkten einer ebenen Fläche gleich groß, so gilt
$$
p=\frac{F_\perp}{A},
$$
wobei $A$ die Fläche und $F_\perp$ (es heißt "vertikale Wirkungen") die Komponente der Kraft ist, die senkrecht zur Oberfläche liegt. Wenn die Kraft $F$ einen Winkel $\theta$ mit der senkrechten Seite bildet, ist sie $F_\perp=F\cos\theta$. Die Maßeinheit ist **pascal**, $1\,\mathrm{Pa}=1\,\mathrm{N/m^2}$; außerdem $1\,\mathrm{kPa}=1000\,\mathrm{Pa}$.

Wenn der Druck von Punkt zu Punkt variiert, wird das Verhältnis $\dfrac{F_\perp}{A}$ ist die **mittlerem Druck**, d.h. der einheitliche Druck, der die gleiche Gesamtkraft geben würde. In diesem Fall ist die Gesamtkraft dadurch zu erkennen, dass man die Oberfläche in kleine Teile teilt, die Fläche jedes einzelnen mit dem dort vorhandenen Druck multipliziert und die Ergebnisse addiert. Eine Flüssigkeit ist **gleichförmig**, wenn jeder Kubikmeter der Flüssigkeit die gleiche Masse, d. h. die gleiche Dichte, an jedem Punkt hat. Auf einer senkrechten ebenen Fläche, die in eine homogene Flüssigkeit eingetaucht ist, variiert der Druck linear mit der Höhe, d.h. er wächst um die gleiche Menge pro Zentimeter. Der durchschnittliche Druck ist dann der Druck auf den Anteil des geometrischen Schwerpunkts der Fläche, d.h. der Mitte der Abbildung. Der Punkt der Anwendung des Resultats, d. h. der Gesamtkraft, kann jedoch niedriger liegen (Beispiel der Schotte).

Der Druck ist ein **Skalieren**, d. h. eine Größe, die durch eine Zahl mit ihrer Einheit ohne Richtung oder Richtung beschrieben wird. An einem Punkt der festen Flüssigkeit hat der gleiche Wert, unabhängig davon, ob die Ausrichtung des kleinen Gesichtes oder die Messung, während die Kraft auf diesem Gesicht senkrecht zu ihr ist. Die **Dichte** ist die Masse in jedem Kubikmeter:
$$
\rho=\frac{m}{V},
$$
wobei $\rho$ der griechische Buchstabe *rho* ist; wird in $\mathrm{kg/m^3}$ gemessen. Das Wasser hat eine Dichte von etwa $1000\,\mathrm{kg/m^3}$. Ein Liter beträgt $1\,\mathrm L=10^{-3}\,\mathrm{m^3}$. Der **hydrostatische Gradient** ist der Druckanstieg pro Abstiegsmeter; Stevins Gesetz zeigt, dass er $\rho g$ wert ist. Zwei Flüssigkeiten mit demselben Druck an einem Punkt können unterschiedliche Dichten und damit unterschiedliche hydrostatische Gradienten aufweisen.
:::

:::esempio{titolo="Umrechnung einer Fläche"}
Eine Kraft von $120\,\mathrm N$ wirkt senkrecht und gleichmäßig auf $30\,\mathrm{cm^2}$. Da $1\,\mathrm{cm}=10^{-2}\,\mathrm m$, ein Quadratzentimeter beträgt $10^{-2}\cdot10^{-2}\,\mathrm{m^2}=10^{-4}\,\mathrm{m^2}$. Die Fläche ist daher $30\cdot10^{-4}\,\mathrm{m^2}=0{,}003\,\mathrm{m^2}$ und der Druck ist
$$
p=\frac{120}{0{,}003}\,\mathrm{Pa}=4\cdot10^4\,\mathrm{Pa}.
$$
Bei gleicher Kraft gibt eine Hälfte dieser Fläche doppelten Druck. Bei der Umwandlung der Flächen ist der Faktor von Zentimetern auf Meter zu erhöhen.
:::

:::esempio{#risultante-parete titolo="Resultierende Kraft und Drehmoment an einem Schütz"}
Eine **Parateia** ist eine flache, oft bewegliche Wand, die eine Wanne oder einen Kanal schließt. Eine rechteckige vertikale, $b$ breite Schotta reicht vom freien Wasserspiegel, d. h. von der Oberfläche des Wassers, das mit der Luft in Berührung kommt, bis zur Tiefe $H$. Auf der anderen Seite gibt es Luft bei demselben atmosphärischen Druck, der auf die Oberfläche des Wassers wirkt. Der atmosphärische Druck drückt dann beide Seiten und beide Kräfte werden ungültig. Es bleibt der Druckunterschied durch Wasser, das nach dem Gesetz von Stevin (Abschnitt unten) $\rho gh$ in der Tiefe $h$. Dieser Unterschied ist $0$ am oberen Rand und $\rho gH$ am unteren Rand und wächst linear, so dass sein Diagramm entlang der Schotte ein Dreieck ist. Deshalb ist der Durchschnitt die Halbrunde der beiden Extreme:
$$
\overline{\Delta p}=\frac{0+\rho gH}{2}=\frac{\rho gH}{2}.
$$
Das Ergebnis wird durch Multiplikation des durchschnittlichen Drucks mit dem Bereich $bH$ erreicht:
$$
F=\frac{\rho gH}{2}\cdot bH=\frac{\rho gbH^2}{2}.
$$

Der **moment** einer Kraft im Vergleich zu einem Punkt ist das Ergebnis der Kraft für den Arm, d. h. der Abstand zwischen dem Punkt und der Gerade, auf der die Kraft wirkt. Zur Berechnung des Moments im Vergleich zum oberen Rand dient auch die Tiefe des Applikationspunkts des Ergebniss. Die niedrigeren horizontalen Streifen erhalten größere Kräfte, so dass dieser Punkt liegt unter der Hälfte der Schott. Der Anwendungspunkt liegt im Schwerpunkt des Druckdreiecks, das sich bei $\dfrac{2H}{3}$ am oberen Rand befindet. Der Moment im Vergleich zum oberen Rand ist also
$$
M=F\cdot\frac{2H}{3}=\frac{\rho gbH^3}{3}.
$$
Die beiden Ergebnisse haben unterschiedliche Verwendungsmöglichkeiten: $\dfrac{H}{2}$ ist die Tiefe, bei der der Druck gleich dem Durchschnitt ist, während $\dfrac{2H}{3}$ der Arm des Resultats im Vergleich zum oberen Rand ist.

::grafico{assi=0 linee="0,0 0,-3;0,0 1.8,0" poligoni="0,0 1.8,-3 0,-3" vettori=".36,-.6,0,-.6;.72,-1.2,0,-1.2;1.08,-1.8,0,-1.8;1.44,-2.4,0,-2.4" segmenti="-.57,-1.5,.9,-1.5;-.57,-2,1.2,-2" punti="0,-2,pieno" etichette="-1.05,-1.38,H/2;-1.05,-1.94,2H/3;.54,-3.22,ρgH" xmin=-1.65 xmax=2.1 ymin=-3.55 ymax=.45 titolo="Bei dreieckiger Druckverteilung wächst der Druck mit der Tiefe. Der Punkt zeigt die Angriffshöhe der Resultierenden."}
:::

## Das hydrostatische Grundgesetz

:::teorema{#stevino titolo="Druck und Tiefe"}
Eine feststehende Flüssigkeit hat eine konstante Dichte von $\rho$ und ist in **gleiche Schwerkraft**, d. h. bei derselben Erdbeschleunigung von $g$ an jedem Punkt, zu finden. **Tasso** $z$ ist die Höhe eines Punktes, der von einer gewählten Ebene nach oben gemessen wird. Es gilt als Flüssigkeitssäule, d. h. ein imaginärer vertikaler Zylinder mit horizontalen Flächenbasen von $A$ zwischen $z_1$ und $z_2>z_1$. Die Säule hat drei vertikale Kräfte:
- Druckkraft auf der Basis: $p_1A$, nach oben gerichtet;
- Druckkraft auf dem Gipfel von $p_2A$, nach unten gerichtet;
- das Gewicht der Flüssigkeit, nach unten gerichtet, das $mg=\rho Vg=\rho A(z_2-z_1)g$ wert ist.

Die Säule ist still, also ist die Kraft nach oben gleich der Summe der beiden Kräfte nach unten:
$$
p_1A=p_2A+\rho A(z_2-z_1)g.
$$
Durch Subtrahieren von $p_2A$ und dann durch $A$ geteilt wird, erhält man
$$
(p_1-p_2)A=\rho A(z_2-z_1)g,
\qquad p_1-p_2=\rho g(z_2-z_1).
$$
Es wird mit $p_0$ Druck auf die Oberfläche der Flüssigkeit und $h$ die **Tiefe**, d.h. der Abstand eines Punktes unter der Oberfläche, positiv nach unten. Dann ist das **Gesetz von Stevin** gültig
$$
p=p_0+\rho gh.
$$
**Überdruck**$\Delta p=p-p_0=\rho gh$ ist der zusätzliche Druck zur Oberfläche (der griechische Buchstabe $\Delta$,*delta* bedeutet einen Unterschied). Die Erhöhung pro Abfahrtsmeter beträgt $\rho g$, mit Einheiten $\mathrm{Pa/m}$; für Wasser mit $g=10\,\mathrm{m/s^2}$ beträgt $1000\cdot10\,\mathrm{Pa/m}=10000\,\mathrm{Pa/m}$. Eine Flüssigkeit ist **verbunden**, wenn sie von einem Punkt zum anderen wechselt, ohne aus der Flüssigkeit herauszukommen. Zwei Punkte in derselben Höhe in der gleichen festen und verbundenen Flüssigkeit haben den gleichen Druck. Die Form des Behälters ändert die Menge der Flüssigkeit, während die Differenz zwischen dem Druck zwischen zwei Stufen für die Bilanz der Säule nur von $\rho$, $g$ und dem Höhenunterschied abhängt. Zwei Behälter unterschiedlicher Form, die bis zur gleichen Höhe mit der gleichen Flüssigkeit gefüllt und auf die gleiche Luft geöffnet sind, haben somit den gleichen Druck auf dem Boden.

Zwei Flüssigkeiten sind **unmischbar**, wenn sie sich nicht vermischen, wie Öl und Wasser, und in einem Behälter bilden überlappende Schichten. Die Schichten werden mit einem Index $j$ nummeriert und senkrecht abfallen. Für jede nach unten gebrochene Schicht wird $\rho_j g h_j$ addiert, wobei $\rho_j$ und $h_j$ die Dichte und Dicke der Schicht $j$ sind. An alle**Schnittstelle**, d.h. an der Trennfläche zwischen zwei festen Flüssigkeiten ist der Druck auf der einen und der anderen Seite gleich. Dies gilt auch, wenn man die **Oberflächenspannung**, die Wirkung, die die Oberfläche einer Flüssigkeit ähnlich wie eine angespannte Folie macht. Das Tiefendruckdiagramm besteht dann aus geraden Abschnitten; die **Neigung** jedes Abschnitts, d. h. der Druckanstieg pro Meter, ist $\rho_j g$ und unterscheidet sich von einer Schicht zur anderen.
:::

:::esempio{titolo="Überdruck in zwei Schichten"}
Eine Ölschicht, die $0{,}50\,\mathrm m$ dick ist, mit einer Dichte von $800\,\mathrm{kg/m^3}$, steht über einer Wasserschicht, $1\,\mathrm m$, $1000\,\mathrm{kg/m^3}$ dick. Es wird $g=10\,\mathrm{m/s^2}$ verwendet. Am Ende des Öls ist der Druckdruck wert
$$
800\cdot10\cdot0{,}50\,\mathrm{Pa}=4000\,\mathrm{Pa}.
$$
Das Wasser fügt $1000\cdot10\cdot1\,\mathrm{Pa}=10000\,\mathrm{Pa}$ hinzu, so dass man am Boden $4000\,\mathrm{Pa}+10000\,\mathrm{Pa}=14000\,\mathrm{Pa}$ erreicht. Wasser erhöht sich für jeden Meter Tiefe, weil es eine höhere Dichte hat.

::grafico{linee="0,0 .5,4 1.5,14" punti="0,0,pieno;.5,4,pieno;1.5,14,pieno" xmin=0 xmax=1.8 ymin=0 ymax=16 nomi="h (m),Δp (kPa)" titolo="Beim Übergang von Öl zu Wasser nimmt die Steigung zu"}
:::

:::osservazione{#quota-colonna titolo="Den Druck entlang eines Weges ablesen"}
Zum Vergleich der zwei Punkte Druck folgt man einem Pfad, der sie in den Flüssigkeiten verbindet, mit $h$ zunehmend nach unten. Entlang der Route:
- bei einem Abstieg von $\Delta h$ ergibt sich $\rho g\Delta h$;
- in einem Steigabschnitt von $\Delta h$ wird $\rho g\Delta h$ abgezogen;
- Ein horizontaler Abschnitt innerhalb der gleichen Flüssigkeit gibt Null.

In der Abbildung der linke Zweig enthält Wasser und die rechten Zweig Öl über dem Wasser; die beiden Zweige sind unten verbunden. Der Weg zwischen den Punkten A und B, beide im Wasser, fällt in einem bestimmten Abschnitt, geht in den horizontalen Schlauch und geht in der gleichen Höhe. Die Beiträge von Abstieg und Steigung sind gleich und entgegengesetzt, so dass sie stornieren und A und B Sie haben den gleichen Druck. Die Punkte C und D Sie sind in gleicher Höhe, aber in verschiedenen Flüssigkeiten, C in Öl und D Im Wasser. Zum Vergleich startet man von der Wasser-Öl-Schnittstelle des rechten Zweiges; an seiner Höhe hat das Wasser des linken Zweiges den gleichen Druck, weil das Wasser verbunden ist. Von dieser Höhe aus steigt man in Wasser bis zu D und in Öl bis zu C. Der Druckabfall ist im Wasser größer, da das Wasser dichter ist, so dass C im Öl mehr Druck als D im Wasser hat.

::grafico{assi=0 linee="0,2.8 0,0 3.8,0 3.8,2.8;1.3,2.8 1.3,.6 2.5,.6 2.5,2.8;0,2.4 1.3,2.4;2.5,2.67 3.8,2.67;2.5,1.32 3.8,1.32" segmenti=".62,1.06,.62,.32;.62,.32,3.12,.32;3.12,.32,3.12,1.06" punti=".62,1.06,pieno,A;3.12,1.06,pieno,B;.62,1.69,pieno,D;3.12,1.69,pieno,C" etichette=".3,2.09,acqua;2.78,1.91,olio" xmin=-.3 xmax=4.09 ymin=-.13 ymax=2.92 titolo="A und B liegen im Wasser auf gleicher Höhe. Zum Vergleich von C und D muss man die Grenzfläche zwischen Wasser und Öl überqueren."}
:::

## Absolutdruck und Manometer

:::osservazione{#manometri titolo="Drücke vergleichen"}
Die **Absoluter Druck** $p_{\mathrm{ass}}$ wird aus dem Vakuum gemessen, wo der Druck Null ist; deshalb ist es immer positiv. Die **Relativer Druck**, auch genannt **Manometer**, ist der Unterschied zwischen absolutem und lokaler Luftdruck $p_{\mathrm{atm}}$:
$$
p_{\mathrm{rel}}=p_{\mathrm{ass}}-p_{\mathrm{atm}}.
$$
Eine relative Messwert nichts bedeutet, dass es innerhalb und außerhalb den gleichen Druck gibt. Eine negative Lektüre bedeutet, dass der innere Druck geringer ist als der atmosphärische Druck. Eine Wand mit Flüssigkeit auf beiden Seiten erhält zwei entgegengesetzte Kräfte, jeweils senkrecht zur Wand; die resultierende Kraft wird berechnet, indem die Fläche mit dem Unterschied zwischen den beiden Drücken multipliziert wird.

Ein **U-Manometer** ist ein U-Gebirgerohr, das eine Flüssigkeit enthält, wobei jeder Zweig mit einem Gas verbunden ist. Ist die Flüssigkeit homogen, so haben zwei Punkte in derselben Höhe in derselben verbundenen Flüssigkeit denselben Druck. Das Gasgewicht über den beiden Oberflächen wird vernachlässigt. Wenn der Druck von der höchsten Oberfläche bis zum niedrigsten Bereich um $\Delta h$ absinkt, steigt er um $\rho g\Delta h$. In dieser Höhe hat die Flüssigkeit der beiden Zweige den gleichen Druck, der im unteren Zweig der Druck des Gases ist, der auf der Oberfläche der Äste drückt. Der Druck auf die unterste Oberfläche übersteigt also den Druck auf die höchste Fläche von $\rho g\Delta h$. Der Zweig mit dem niedrigsten Niveau ist also mit dem höchsten Druck verbunden. Bei demselben Druck auf die beiden Zweige sind die Oberflächen in der gleichen Höhe.
:::

:::esempio{titolo="Ein Wassermanometer"}
Im Manometer der Abbildung die Fuße $L$ und $R$ zeigen den linken und rechten Zweig (aus den englischen Initialen) *left* und *right*). Die Ebene des rechten Zweiges ist $0{,}20\,\mathrm m$ höher als die des linken Zweiges. Der Manometer enthält Wasser mit einer Dichte von $1000\,\mathrm{kg/m^3}$ und wird mit $g=10\,\mathrm{m/s^2}$ verwendet. Der Druckunterschied ist
$$
p_L-p_R=\rho g\Delta h=1000\cdot10\cdot0{,}20\,\mathrm{Pa}=2000\,\mathrm{Pa},
$$
Dann ist der Druck des Gases nach links höher als der Druck nach rechts von $2000\,\mathrm{Pa}$. Wenn der rechte Zweig der Atmosphäre geöffnet ist, ist der relative Druck auf der linken Seite $+2\,\mathrm{kPa}$.

::grafico{assi=0 linee="0,.7 0,0 1,0 1,.7;.2,.7 .2,.2 .8,.2 .8,.7;0,.3 .2,.3;.8,.5 1,.5" segmenti=".2,.3,.8,.3" vettori=".1,.65,.1,.34,p_L;.9,.65,.9,.52,p_R" xmin=-.3 xmax=1.4 ymin=-.1 ymax=.85 titolo="Der Flüssigkeitsspiegel liegt im linken Schenkel tiefer"}
:::

:::esempio{#riferimento-pressione titolo="Den Bezug wechseln und die Kraft berechnen"}
Die Atmosphäre ist $100\,\mathrm{kPa}$. Die Summe von $100\,\mathrm{kPa}$ pro Relativlesung ergibt den entsprechenden absoluten Druck.

| Umwelt | Relativ (kPa) | Absolut (kPa) |
| --- | ---: | ---: |
| Atmosphäre | $0$ | $100$ |
| Druckkammer | $+12$ | $112$ |
| Unterdrückte Kammer | $-18$ | $82$ |

Eine Kammer ist **in Depression**, wenn ihr Blutdruck geringer ist als der atmosphärische Druck. Auf dem Deckel dieses Raumes drücken die Außenluft bei $100\,\mathrm{kPa}$ und das innere Gas bei $82\,\mathrm{kPa}$. Es nimmt als positiv die von innen nach außen. Der Unterschied zwischen Innen- und Außendruck ist
$$
p_{\mathrm{int}}-p_{\mathrm{est}}=(82-100)\,\mathrm{kPa}=-18\,\mathrm{kPa},
$$
Das ist die relative Lektüre. Auf einem Deckel von $0{,}20\,\mathrm{m^2}$ ist das Ergebnis $-18000\cdot0{,}20\,\mathrm N=-3600\,\mathrm N$; das Zeichen minus bedeutet, dass die Kraft von $3600\,\mathrm N$ nach innen gerichtet ist. Beide absoluten Druck sind positiv; das negative Vorzeichen kommt aus ihrem Unterschied.

::grafico{assi=0 linee="-.55,-1.2 0,-1.2 0,1.2 -.55,1.2" poligoni="0,-1.2 .21,-1.2 .21,1.2 0,1.2" vettori="-1.21,.38,0,.38;1.68561,.38,.21,.38" etichette="-1.19,.7,82 kPa;.78,.7,100 kPa;-1.15,-.86,interno;.71,-.86,esterno" xmin=-1.71 xmax=2.08 ymin=-1.49 ymax=1.42 titolo="Der Außendruck übt die größere Kraft aus. Die aus beiden Drücken resultierende Kraft zeigt nach innen."}
:::

:::esempio{#manometro-due-liquidi titolo="Ein Manometer mit zwei Flüssigkeiten"}
Im linken Zweig eines U-Rohrs steht eine hohe Ölsäule von $0{,}30\,\mathrm m$ Dichte $800\,\mathrm{kg/m^3}$, über dem Wasser. Der rechte Zweig enthält nur Wasser. Die beiden freien Flächen sind in der Atmosphäre und es wird $g=10\,\mathrm{m/s^2}$ verwendet. Es beginnt mit der Öloberfläche und fällt bis zur Schnittstelle I zwischen Öl und Wasser; der Druck steigt um
$$
800\cdot10\cdot0{,}30\,\mathrm{Pa}=2400\,\mathrm{Pa}=2{,}4\,\mathrm{kPa}.
$$
In der Höhe von I, das Wasser des rechten Zweiges hat den gleichen Druck wie I, weil das Wasser verbunden ist. Über diesem Punkt muss also eine Wassersäule liegen, die die gleichen $2400\,\mathrm{Pa}$ produziert, d.h. hoch
$$
\frac{2400}{1000\cdot10}\,\mathrm m=0{,}24\,\mathrm m.
$$
Die Wasseroberfläche D ist somit $0{,}24\,\mathrm m$ höher als I, das heißt $0{,}30\,\mathrm m-0{,}24\,\mathrm m=0{,}06\,\mathrm m$ tiefer als die freie Öloberfläche. Die beiden freien Flächen sind bei gleichem Druck und unterschiedlichen Größen, da die beiden Flüssigkeiten unterschiedliche Dichten haben.

::grafico{assi=0 linee="0,.76 0,0 1,0 1,.76;.22,.76 .22,.23 .78,.23 .78,.76;0,.40 .22,.40;0,.70 .22,.70;.78,.64 1,.64" segmenti=".11,.40,.89,.40;.89,.4,.89,.64" punti=".11,.40,pieno,I;.89,.64,pieno,D" etichette=".03,.58,olio;.49,.29,acqua" xmin=-.26 xmax=1.25 ymin=-.045 ymax=.87 titolo="Die gestrichelte Linie beginnt an der Grenzfläche I und bleibt auf gleicher Höhe. An beiden freien Oberflächen herrscht Atmosphärendruck."}
:::

## Pascalsches Prinzip

:::teorema{#pascal titolo="Übertragung einer Druckänderung"}
Eine Flüssigkeit ist **grenzt**, wenn sie in einem Behältnis verschlossen ist. Die **Pascal-Prinzip** Es wird behauptet, dass eine Druckänderung an der Kante einer geschlossenen und stillen Flüssigkeit an allen Stellen der Flüssigkeit gleich ist, wenn Dichte und Anteile gleich bleiben. Der absolute Druck an den verschiedenen Punkten kann jedoch anders sein, da die Tiefe, die durch das Gesetz Stevins beschrieben wird, wirkt.

Ein **Hydrauliktor** besteht aus zwei Zylindern mit unterschiedlichem Querschnitt, die mit Flüssigkeit verbunden und gefüllt sind und von zwei **Stickereien**, d. h. Scheiben, die in Zylindern dichte laufen, verschlossen sind. Die Kehre ist ideal, wenn drei Bedingungen gelten:
- Die Kolben sind in derselben Höhe zu halten.
- Kolbenmasse und Reibung sind unerheblich;
- Die Außenluft drückt mit demselben Druck auf beide Kolben.

Unter diesen Bedingungen ist der Druck, der gegenüber der Außenluft, der so genannte **Überdruck**, über dem unter den beiden Kolbenn liegt, der gleiche:
$$
\frac{F_1}{A_1}=\frac{F_2}{A_2}.
$$
Hier $F_j$ mit $j=1$ oder $2$ ist die effektive äußere Kraft, die den Druck der Flüssigkeit auf den Kolben $j$ und $A_j$ ausbalanciert, die Fläche dieses Kolbens. Folgende $F_2=F_1\dfrac{A_2}{A_1}$, dann das Verhältnis $\dfrac{F_2}{F_1}$, Spruch **Stärkegewinn**, ist gleich dem Verhältnis zwischen den Bereichen. Für Kreiskolben ist die Fläche $\pi r^2$, also werden mit einem Dreifachradius die Fläche und die Kraft $3^2=9$ Mal größer.

Die Erhöhung der Kraft auf dem Kolben mit größerem Querschnitt wird mit einem **Lauf**, d. h. einer kürzeren Verschiebung des Kolbens, begleitet. Eine Flüssigkeit ist **unverständlich**, wenn ihr Volumen sich nicht ändert, wenn Sie sie drücken. Für kleine Fahrten $s_1$ und $s_2$ Das Volumen, das aus einem Zylinder herauskommt, kommt in den anderen, also $A_1s_1=A_2s_2$; Die Kolben bewegen sich in entgegengesetzten Versen. Die **Arbeit** einer Kraft parallel zur Bewegung ist das Produkt der Kraft für die Bewegung. Indem mit $p$ Der Überdruck ist häufig,
$$
F_1s_1=pA_1s_1=pA_2s_2=F_2s_2.
$$
Die Ein- und Ausgänge haben also dasselbe Modul, wenn man Verluste (z. B. Reibung der Kolben) und Höhenschwankungen vernachlässigt. Mit Reibung ist die Arbeit am Ausgang kleiner als die bei der Einfahrt.

Wenn die Anteile der Kolben unterschiedlich sind, wird der Zusammenhang zwischen dem Druck der Flüssigkeit durch den Begriff $\rho g\Delta z$ des Stevin-Gesetzes ergänzt, wo $\Delta z$ der Höhenunterschied zwischen den Kolbenn ist. Bei unterschiedlichen äußeren Drücken wird für jeden Kolben der Unterschied zwischen dem inneren Druck $p_{\mathrm{int},j}$ (in der Flüssigkeit, unter dem Kolben) und dem äußeren Druck $p_{\mathrm{ext},j}$ (über dem Kolben) berechnet. Durch Multiplikation mit dem Bereich erhalten Sie die effektive Last
$$
F_j=A_j(p_{\mathrm{int},j}-p_{\mathrm{ext},j}),
$$
mit positivem Zeichen, wenn die Kraft auf die Flüssigkeit gerichtet ist. Das Verhältnis zwischen den Bereichen multipliziert die Stärke und nicht die Energie.

:::

:::esempio{titolo="Verfügbare Kraft und Verschiebung"}
Die große Fläche ist fünfmal so groß wie die kleine Fläche. Ein Schub von $80\,\mathrm N$ auf dem kleinen Kolben ausgleicht $80\cdot5\,\mathrm N=400\,\mathrm N$ auf dem großen. Ein $10\,\mathrm{cm}$ Rennen auf dem Kleinen produziert $\dfrac{10}{5}\,\mathrm{cm}=2\,\mathrm{cm}$ auf dem Großen. Durch die Umwandlung der Rennen in Meter, die beiden Produkte Kraft pro Rennen gelten
$$
80\cdot0{,}10\,\mathrm J=8\,\mathrm J,
\qquad 400\cdot0{,}020\,\mathrm J=8\,\mathrm J.
$$
:::

:::esempio{#pistoni-quote-diverse titolo="Drücken und Abstützen auf verschiedenen Höhen"}
In der Flüssigkeit einer Schlucht ist der große Kolben größer als $\Delta z$. Nach Stevins Gesetz ist unter dem hohen Kolben der innere Druck niedriger als eine Menge $\rho g\Delta z$ im Vergleich zu dem unteren Kolben. Zum Beispiel, mit Öl der Dichte $800\,\mathrm{kg/m^3}$, $g=10\,\mathrm{m/s^2}$ und $\Delta z=1{,}0\,\mathrm m$, Sie haben
$$
\rho g\Delta z=800\cdot10\cdot1{,}0\,\mathrm{Pa}=8000\,\mathrm{Pa}=8\,\mathrm{kPa}.
$$
Ein relativer Druck von $26\,\mathrm{kPa}$ unter dem niedrigen Kolben wird dann $26\,\mathrm{kPa}-8\,\mathrm{kPa}=18\,\mathrm{kPa}$ unter dem oberen Kolben. Über den beiden Kolben ist Luft bei demselben Druck, also ist die Belastung auf dem hohen Kolben mit einer Fläche von $0{,}030\,\mathrm{m^2}$ wert
$$
F_2=18000\cdot0{,}030\,\mathrm N=540\,\mathrm N.
$$
Die Flüssigkeit, die von einem Zweig zum anderen wechselt, verändert Höhe und somit potenzielle Energie; daher schließt der Vergleich der Arbeiten der beiden Kolben auch diese Veränderung ein.

::grafico{assi=0 linee="0,1.1 0,-.65 4,-.65 4,2.05;.7,1.1 .7,-.18 2.12,-.18 2.12,2.05;0,.58 .7,.58;2.12,1.58 4,1.58" segmenti=".7,.58,2.12,.58;1.73,.58,1.73,1.58;1.73,1.58,2.12,1.58" vettori=".35,1.27,.35,.66,F₁;3.06,2.42,3.06,1.66,F₂" etichette="1.22,1.16,Δz;.03,.1,A₁;2.26,.96,A₂" xmin=-.35 xmax=4.3 ymin=-.78 ymax=2.62 titolo="Die höhere Lage des oberen Kolbens bewirkt einen hydrostatischen Druckabfall zwischen A₁ und A₂."}
:::

## Archimedisches Prinzip

:::teorema{#archimede titolo="Auftriebskraft des Fluids"}
**Archimedes-Prinzip** besagt, dass ein Körper, der in eine stille Flüssigkeit eingetaucht ist, eine Kraft nach oben erhält, die als **hydrostatischer Schub** oder Archimedes-Schlag bezeichnet wird, gleich dem Gewicht der bewegten Flüssigkeit. Die bewegte Flüssigkeit ist, was den Raum des eingetauchten Körperteils besetzen würde. Wenn die Flüssigkeitsdichte konstant ist,
$$
F_A=\rho_f gV_{\mathrm{imm}},
$$
wobei $\rho_f$ die Flüssigkeitsdichte und $V_{\mathrm{imm}}$ das Volumen des Körpers eingetaucht ist.

Er ersetzt den Körper für einen Moment durch die Flüssigkeit, die den gleichen Raum besetzen würde. Dieses Volumen bleibt still, so dass der Druck der Flüssigkeit um sie herum ihr Gewicht ausgleichen. Wenn der Körper wieder an seinen Platz gebracht wird, bleiben die Drücke um ihn herum gleich, sodass sie die gleiche Kraft auf den Körper ausüben, die dem Gewicht der nach oben verschobenen und nach oben gerichteten Flüssigkeit entspricht.

Das gleiche Ergebnis wird mit einem eingetauchten Prisma, mit zwei horizontalen Seiten der Fläche $A$ und Höhe $h$ erzielt. Der Druck auf die Seitenflächen gibt horizontale Kräfte, die Paare ablösen. Nach dem Gesetz Stevins ist der Druck auf das untere Gesicht höher als der Druck auf das obere Gesicht von $\rho_f gh$. Die Kraft nach oben auf der unteren Seite übersteigt dann die Kraft nach unten auf der oberen Seite von $\rho_f gh\cdot A=\rho_f gAh$. Da $Ah$ das Volumen des Prismas ist, ist $\rho_f gAh$ das Gewicht der bewegten Flüssigkeit.

Ein **Dynamometer** ist ein Federinstrument, das eine Kraft misst. Wenn der Körper an einem von oben gespannten Faden hängt, fest steht und nur das Gewicht, die Druckkraft und die Spannung $T$ des Fadens auf ihm wirken, gibt das vertikale Gleichgewicht $T+F_A-mg=0$, d.h
$$
T=mg-F_A.
$$
Die vom Leistungsprüfstand abgelesene Spannung wird als **scheinbares Gewicht** bezeichnet. Ein Faden kann nur ziehen, sodass eine negative Spannung zeigt, dass ein von oben gehängter Faden den Körper nicht in der angeblichen Stellung halten kann. Wenn der Schub das Gewicht übersteigt, braucht man eine Kraft nach unten, um den Körper vollständig eingetaucht zu halten, zum Beispiel einen Draht, der unter ihm befestigt ist. Beschleunigt der Körper, so ist nach dem zweiten Newtonschen Gesetz die Summe der vertikalen Kräfte unter Berücksichtigung ihrer Vorzeichen gleich $ma$.
:::

:::esempio{titolo="Scheinbares Gewicht eines Blocks"}
Ein Block von $4\,\mathrm{kg}$ Volumen $10^{-3}\,\mathrm{m^3}$ ist vollständig in Wasser eingetaucht und hängt an einem Leistungsstand. Mit $g=10\,\mathrm{m/s^2}$ ist sein Gewicht $4\cdot10\,\mathrm N=40\,\mathrm N$ wert und die Druckkraft $1000\cdot10\cdot10^{-3}\,\mathrm N=10\,\mathrm N$. Die Spannung, die der Leistungsprüfstand liest, beträgt $40\,\mathrm N-10\,\mathrm N=30\,\mathrm N$. Volumen und Gewicht des Blocks sind vor und nach dem Eintauchen gleich.

::grafico{assi=0 poligoni="-.75,-.6 .75,-.6 .75,.6 -.75,.6" linee="-2,1 2,1;0,.6 0,2.6" vettori="-.35,0,-.35,.5,F_A;0,0,0,-2,P;.37,0,.37,1.5,T" xmin=-2 xmax=2 ymin=-2.5 ymax=2.8 titolo="Auftriebskraft und Seilkraft nach oben gleichen die Gewichtskraft nach unten aus"}
:::

:::osservazione{#spinta-stratificata titolo="Welches Fluid wird verdrängt?"}
Ein Körper auf der Haut zwischen zwei Flüssigkeiten bewegt ein Volumen von jedem. Es wird mit $V_o$ das Volumen in Öl und $V_a$ das in Wasser eingetaucht angezeigt. Die Druckkraft ist die Summe der Gewichte der beiden bewegten Flüssigkeiten:
$$
F_A=g(\rho_oV_o+\rho_aV_a).
$$
Die **Wirksame Dichte** Die bewegte Flüssigkeit ist die durchschnittliche Dichte der beiden Flüssigkeiten, wobei jeder im Verhältnis zum bewegten Volumen zählt:
$$
\rho_{\mathrm{eff}}=\frac{\rho_oV_o+\rho_aV_a}{V_o+V_a}.
$$
Diese Berechnung gilt, wenn die Flüssigkeit auf alle Flächen des Körpers drückt. Ein Körper **beugt sich am Boden**, wenn er sich an ihm festhält, ohne die Flüssigkeit durchlassen zu lassen. In diesem Fall kommt die Flüssigkeit nicht unter der Unterseite, also fehlt die Kraft nach oben auf der Fläche.

::grafico{assi=0 poligoni="-.63,-1.2 .63,-1.2 .63,.82 -.63,.82" linee="-2,1.25 2,1.25;-2,0 -.63,0;.63,0 2,0" segmenti="-.63,0,.63,0" etichette="-1.65,.69,olio;-1.65,-.67,acqua;-.14,.43,Vₒ;-.14,-.62,Vₐ" xmin=-2.22 xmax=2.22 ymin=-1.46 ymax=1.62 titolo="Der Körper verdrängt oberhalb der Grenzfläche Öl und darunter Wasser. Die Auftriebskraft entspricht der Gewichtskraft beider verdrängter Flüssigkeitsmengen."}
:::

:::osservazione{#recipiente-sulla-bilancia titolo="Was zeigt die Waage unter dem Becken an?"}
Ein Wasserbad wird auf einer Waage aufgelegt, und ein Körper, der an einem Leistungsprüfstand mit einem äußeren Träger hängt, wird in das Wasser eingetaucht. Die Flüssigkeit schiebt den Körper mit der Kraft $F_A$ nach oben. Für das dritte Prinzip der Dynamik (jede Aktion entspricht einer gleichnamigen und umgekehrten Reaktion) drückt der Körper mit derselben Kraft auf die Flüssigkeit nach unten. Wenn der Körper nicht über Wasser fließt und die Wanne nicht berührt, wird die Waage um $F_A$ größer. Der Prüfkörper über dem Körper ist dagegen $F_A$ weniger als die Luftablese, wenn der Luftdruck vernachlässigt wird.

::grafico{assi=0 linee="-1.7,1.32 -1.7,-1.06 1.7,-1.06 1.7,1.32;-1.7,.83 1.7,.83;0,.38 0,1.72;-.79,1.72 .79,1.72" poligoni="-.43,-.46 .43,-.46 .43,.38 -.43,.38;-1.32,-1.4 1.32,-1.4 1.32,-1.06 -1.32,-1.06" vettori="-.25,-.27,-.25,.46,F_A;.83,-.2,.83,-.93,F_A" etichette="-1.13,-1.23,bilancia" xmin=-1.9 xmax=1.93 ymin=-1.62 ymax=1.89 titolo="Der Faden hat eine eigene Halterung. Der Pfeil nach unten zeigt die Kraft, die der Körper auf das Wasser ausübt."}
:::

## Schwimmen und Schweben

:::teorema{#galleggiamento titolo="Eingetauchter Volumenanteil"}
Ein freier Körper schwebt im Gleichgewicht und auf ihm wirken nur Gewicht und Schub. Beide Kräfte sind gleich:
$$
\rho_f gV_{\mathrm{imm}}=mg.
$$
Die **mittlere Dichte** des Körpers ist $\rho_c=\dfrac{m}{V_{\mathrm{tot}}}$, wobei $V_{\mathrm{tot}}$ ist das äußere Volumen des Körpers; daher $m=\rho_cV_{\mathrm{tot}}$. Ersetzt man $\rho_f gV_{\mathrm{imm}}=\rho_cV_{\mathrm{tot}}g$ und teilt sich durch $\rho_f gV_{\mathrm{tot}}$,
$$
\frac{V_{\mathrm{imm}}}{V_{\mathrm{tot}}}=\frac{\rho_c}{\rho_f}.
$$
In einer dickeren Flüssigkeit hat der Körper einen kleineren Bruch. Der Wert des Verhältnisses unterscheidet drei Fälle:
- wenn weniger als ein Körperteil aus der Flüssigkeit herausbleibt;
- Wenn es gleich einem ist, ist der Körper vollständig in einem Gleichgewicht, in der idealen Modell;
- Wenn es größer als ein ist, reicht die Flüssigkeit nicht aus, um sie zu stützen, selbst wenn sie den ganzen Körper untertauchen würde, und der Körper geht tief.

Für einen Hohlkörper, wie etwa eine Kiste oder ein Schiff, werden die Gesamtmasse (Wand, Luft und was darin enthalten ist) und das äußere Volumen, das die Flüssigkeit aushält, verwendet. Wenn Sie eine Last hinzufügen, erhöhen Sie die Menge eingetaucht, die Sie zum Schwimmen benötigen. Die Bilanz der vertikalen Kräfte gibt die Tiefen des Eintauchens zum Gleichgewicht. Um zu wissen, ob der Körper nach einer kleinen Neigung gerade zurückkehrt, wird untersucht, wie sich der Punkt der Anwendung des Schubs und die Momente der Kräfte verändern (siehe unten).
:::

:::esempio{titolo="Zusätzlicher Tiefgang unter Last"}
Eine Plattform schwebt im Wasser; ihr horizontaler Abschnitt hat eine konstante Fläche von $0{,}50\,\mathrm{m^2}$. Es wird eine Last von $25\,\mathrm{kg}$ hinzugefügt. Um es zu unterstützen, muss man in mehr als $25\,\mathrm{kg}$ Wasser, d. h. ein Volumen von $\dfrac{25}{1000}\,\mathrm{m^3}=0{,}025\,\mathrm{m^3}$. Die Aufteilung durch den Bereich ist eine Abnahme von
$$
\frac{0{,}025}{0{,}50}\,\mathrm m=0{,}050\,\mathrm m.
$$
Die Berechnung gilt, wenn der obere Rand der Plattform über dem Wasserstand bleibt. Ändert sich die Querschnittsfläche mit der Tiefe, wird das zusätzliche Volumen Schicht für Schicht berechnet, indem Fläche für Dicke jeder Schicht addiert wird.
:::

:::osservazione{#momento-raddrizzante titolo="Auftrieb und Gewichtskraft nach einer kleinen Neigung"}
Das Gewicht wirkt entlang der Senkrechten, die durch die G-Masse des Schiffes geht. In einer homogenen Flüssigkeit wirkt der Schub entlang der vertikalen, die durch den geometrischen Schwerpunkt B des eingetauchten Volumens, genannt **Schubzentrum**, verläuft. Wenn das Boot neigt, ändert sich die Form des eingetauchten Teils und B bewegt sich. Gewicht und Schub haben das gleiche Betrag und entgegengesetzte Verse, aber sie wirken auf unterschiedliche Geraden; sie bilden dann ein **-Paar**, das den Körper dreht. In der Zeichnung ist das Boot in Richtung der Zeit geneigt und der Schub wirkt rechts von G. Das Paar dreht das Boot gegen die Uhr, das heißt gegen die Neigung, und bringt es geradeaus zurück. Es gibt zwei Fälle:
- Wenn das Drehmoment der Neigung entgegensteht, ist das Gleichgewicht stabil.
- Wenn eine Laständerung G so bewegt, dass das Drehmoment die Neigung erhöht, ist das Gleichgewicht instabil.

::grafico{assi=0 uguale=1 poligoni="-1.4,.60 1.36,.03 1.09,-.62 -.54,-.29" linee="-2.03,-.14 -.684944,-.14;1.289385,-.14 1.98,-.14" vettori=".05,.19,.05,-.88,P;.46,-.308593,.46,.761407,F_A" punti=".05,.19,pieno,G;.46,-.308593,pieno,B" xmin=-2.08 xmax=2.13 ymin=-1.02 ymax=1.03 titolo="Gewichtskraft und Auftriebskraft sind gleich groß und wirken auf verschiedenen Senkrechten. Ihre Lage bestimmt den Drehsinn des Kräftepaars."}
:::
