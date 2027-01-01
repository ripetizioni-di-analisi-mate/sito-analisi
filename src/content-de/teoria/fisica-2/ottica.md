---
titolo: "Geometrische Optik und Wellenoptik"
sommario: "Reflexion und Brechung des Lichts nach dem Reflexionsgesetz und dem Snelliusschen Brechungsgesetz, Abbildung durch Spiegel und dünne Linsen sowie Interferenz, Beugung und Polarisation als Belege für die Wellennatur des Lichts."
---

## Licht, Strahlen und Brechungsindex

:::richiamo{titolo="Elektromagnetische Wellen"}
Licht ist eine transversale elektromagnetische Welle, die sich im Vakuum mit der Geschwindigkeit $c = 3{,}00 \cdot 10^{8}\,\mathrm{m/s}$ ausbreitet. Die Wellenlänge $\lambda$ und die Frequenz $\nu$ sind durch $c = \lambda\,\nu$ verknüpft. Die Wellenlängen des sichtbaren Lichts reichen von etwa $400\,\mathrm{nm}$ (violett) bis $700\,\mathrm{nm}$ (rot). Siehe dazu das Kapitel über die Maxwell-Gleichungen und elektromagnetische Wellen.
:::

:::definizione{#ottica-geometrica titolo="Lichtstrahl und geometrischer optischer Lichtstrahl"}
Ein **Lichtstrahl** ist eine Linie, die in jeder Richtung senkrecht zu den Wellenfronten, d. h. zu den Flächen einer konstanten Phase, die die Ausbreitungsrichtung anzeigt, ausgerichtet ist; in einem homogenen Medium sind die Strahlen gerade. Die **Geometrische Optik** beschreibt das Licht nur durch die Strahlen, und es ist eine gute Annäherung, wenn Öffnungen und Hindernisse haben viel größere Dimensionen als die Wellenlänge. Wenn die Abmessungen mit $\lambda$ vergleichbar sind, wie bei Schlitzen einige Zehntel Millimeter breit, treten Interferenzen und Beugungen auf, und diese sind Gegenstand von **Wellenoptik**.
:::

:::definizione{#indice-di-rifrazione titolo="Brechungsindex"}
In einem homogenen transparenten Medium verbreitet sich Licht mit einer Geschwindigkeit von $v$ weniger als $c$. Der **Index der Brechung** des Mediums ist die dimensionslose Zahl
$$
n = \frac{c}{v} \geq 1 .
$$
Vakuum hat $n = 1$, Luft $n \approx 1{,}0003$, die in Problemen wird ungefähr durch $1{,}00$, Wasser $n = 1{,}33$, gewöhnliches Glas $n \approx 1{,}5$, Diamant $n = 2{,}42$. Von zwei Medien wird das mit dem größeren Index *optisch dichter* genannt. In Wasser, zum Beispiel, $v = \dfrac{c}{1{,}33} \approx 2{,}26 \cdot 10^{8}\,\mathrm{m/s}$.
:::

:::teorema{#lunghezza-onda-nel-mezzo titolo="Frequenz und Wellenlänge in einem Medium"}
Wenn Licht von einem Medium auf ein anderes übergeht, bleibt die Frequenz $\nu$ gleich, weil sie von der Quelle und den Feldern auf den beiden Seiten der Schnittstelle mit derselben Geschwindigkeit oszilliert. In einem Medium von Index $n$ ist die Wellenlänge daher
$$
\lambda_n = \frac{v}{\nu} = \frac{c}{n\,\nu} = \frac{\lambda}{n} ,
$$
wobei $\lambda$ die Wellenlänge im Vakuum ist. Licht mit Wellenlänge $600\,\mathrm{nm}$ im Vakuum hat, in Wasser, Wellenlänge $\lambda_n = \dfrac{600}{1{,}33}\,\mathrm{nm} \approx 451\,\mathrm{nm}$.
:::

## Reflexion und Brechung

Wenn ein Strahl auf die Schnittstelle zwischen zwei transparenten Medien trifft, kehrt ein Teil des Lichts in das erste Medium zurück und ein Teil tritt in die zweite, wechselnde Richtung ein. Die Winkel werden vom Normalen zur Oberfläche am Einfallspunkt gemessen, und die **Ebene der Einfallsfläche** ist die Ebene, die den Einfallsstrahl und den Normalen enthält.

:::teorema{#legge-della-riflessione titolo="Gesetz der Reflexion"}
Es ist ein experimentelles Gesetz. Der reflektierte Strahl liegt in der Ebene der Inzidenz, auf der gegenüberliegenden Seite des Normalen vom einfallenden Strahl, und der Reflexionswinkel ist gleich dem Einfallswinkel:
$$
\theta_1' = \theta_1 .
$$
Das Gesetz gilt für jede reflektierende Oberfläche, flach oder gebogen, und es ist die Grundlage der Theorie der Spiegel.
:::

:::teorema{#legge-di-snell titolo="Snelliussches Brechungsgesetz"}
Es ist ein experimentelles Gesetz. Ein Strahl, der durch ein Indexmedium geht $n_1$ mit einem Indexmedium $n_2$ wird im Einschlussplan auf der anderen Seite des Normalen und der Einlasswinkel reflektiert $\theta_1$ und den Brechungswinkel $\theta_2$ erfüllen
$$
n_1 \sin\theta_1 = n_2 \sin\theta_2 .
$$
Zusammen mit dem Gesetz der Reflexion bildet es **Snells Gesetze**, und es erlaubt, die Richtung des gebrochenen Strahls zu berechnen. Ein Strahl, der von Luft in Glas mit $n_2 = 1{,}50$ und $\theta_1 = 45^\circ$ ha $\sin\theta_2 = \dfrac{\sin 45^\circ}{1{,}50} \approx 0{,}471$, also $\theta_2 \approx 28{,}1^\circ$.

::grafico{assi=0 uguale=1 poligoni="-4,0 4,0 4,-3 -4,-3" linee="-4,0 4,0" segmenti="0,-3,0,3" vettori="-2.83,2.83,0,0;0,0,2.83,2.83;0,0,1.41,-2.65" etichette="-0.65,1.2,θ₁;0.3,1.2,θ₁;0.12,-1.3,θ₂;-3.7,0.35,n₁;-3.7,-0.65,n₂;-3.4,2.45,incidente;2.15,2.45,riflesso;1.55,-2.1,rifratto" xmin=-4.2 xmax=4.2 ymin=-3.2 ymax=3.3 titolo="Einfallender, reflektierter und gebrochener Strahl. Die Winkel misst man zum gestrichelten Lot. Bei $n_2 > n_1$ wird der Strahl zum Lot hin gebrochen"}

:::

:::osservazione{#verso-della-deviazione titolo="Richtung der Abweichung"}
Snells Gesetz gibt $\sin\theta_2 = \dfrac{n_1}{n_2}\sin\theta_1$, und der Sinus steigt zwischen $0$ und $\dfrac{\pi}{2}$.

- Wenn $n_2 > n_1$, dann $\theta_2 < \theta_1$: der Strahl, der in ein optisch dichteres Medium eintritt, beugt sich **nach vorne** die Normale.
- Wenn $n_2 < n_1$, dann $\theta_2 > \theta_1$: der Strahl biegt sich vom Normalen ab.
- Wenn $\theta_1 = 0$, dann $\theta_2 = 0$: der Strahl senkrecht zur Oberfläche nicht abgewichen ist.

Durch Schichten mit parallelen Flächen wird die Menge $n \sin\theta$ an jeder Oberfläche konserviert, so dass der Winkel im letzten Medium nur von den Indizes des ersten und des letzten abhängig ist.
:::

:::osservazione{#dispersione titolo="Lichtausbreitung"}
Der Brechungsindex hängt von der Wellenlänge ab; im Glas und im Wasser nimmt er mit $\lambda$ zu, so dass das violette Licht mehr als das rote Licht abweicht. Aus diesem Grund **Verstreuung** ein Prisma trennt weißes Licht in Farben. Bei Problemen, bei denen der Index als eine einzige Zahl angegeben wird, wird die Streuung vernachlässigt.
:::

::::teorema{#lamina-a-facce-parallele titolo="Planparallele Platte"}
Betrachten wir eine transparente Platte mit der Dicke $t$ und dem Index $n$ mit zwei flachen parallelen Flächen, die in Luft eingetaucht sind, und einem Strahl, der die erste Seite im Winkel $\theta_1$ trifft. Dann taucht der Strahl **parallel** zum einfallenden Strahl auf, der seitlich durch die Entfernung verschoben wird
$$
d = \frac{t \sin(\theta_1 - \theta_2)}{\cos\theta_2} , \qquad \sin\theta_2 = \frac{\sin\theta_1}{n} .
$$
Aus diesem Grund ändert ein Fensterfenster nicht die Richtung, aus der Objekte gesehen werden. Mit $t = 1{,}0\,\mathrm{cm}$, $n = 1{,}50$ und $\theta_1 = 45^\circ$ hat man $\theta_2 \approx 28{,}1^\circ$ und $d \approx 0{,}33\,\mathrm{cm}$.

:::dimostrazione
Die Normalen der beiden Grenzflächen sind parallel. Der Strahl im Inneren trifft daher unter demselben Winkel $\theta_2$ auf die zweite Grenzfläche, unter dem er an der ersten gebrochen wurde. Aus dem **Snelliusschen Brechungsgesetz** an beiden Grenzflächen folgt $\sin\theta_1 = n \sin\theta_2 = \sin\theta_3$ und damit $\theta_3 = \theta_1$. Der austretende Strahl ist also parallel zum einfallenden Strahl.

$A$ und $B$ sollen die Ein- und Ausgänge sein. Das Segment $AB$ bildet den Winkel $\theta_2$ mit dem Normalen und durchquert die Dicke $t$, also $AB = \dfrac{t}{\cos\theta_2}$. Die Verschiebung $d$ ist der Abstand von $B$ von der Ausdehnung des einfallenden Strahls, der durch $A$ geht und mit $AB$ den Winkel $\theta_1 - \theta_2$ bildet; daher $d = AB \sin(\theta_1 - \theta_2)$.
:::
::::

## Totalreflexion

::::teorema{#angolo-limite titolo="Gesamtüberlegung und Grenzwinkel"}
Betrachten wir einen Strahl, der von einem Medium des Index $n_1$ auf ein *weniger* optisch dichtes Medium des Index $n_2 < n_1$ übergeht. Der **kritische Winkel** ist der Winkel $\theta_c$, so dass
$$
\sin\theta_c = \frac{n_2}{n_1} .
$$
Für $\theta_1 = \theta_c$ grasiert der gebrochene Strahl die Oberfläche; für $\theta_1 > \theta_c$ gibt es keinen gebrochenen Strahl und das ganze Licht wird reflektiert. Dieses Phänomen wird als **gesamte innere Reflexion** bezeichnet und führt Licht in optischen Fasern. Zwischen Wasser und Luft $\theta_c = \arcsin\dfrac{1}{1{,}33} \approx 48{,}8^\circ$, zwischen Glas mit $n = 1{,}50$ und Luft $\theta_c \approx 41{,}8^\circ$; daher wird ein Strahl, der bei $45^\circ$ auf die Innenseite eines Glasprismas trifft, vollständig reflektiert.

::grafico{assi=0 uguale=1 poligoni="-1,0 7,0 7,-2.6 -1,-2.6" linee="-1,0 7,0" segmenti="2.28,-2.4,2.28,1.2;3.76,-2.4,3.76,1.2" vettori="0,-2,0.93,0;0.93,0,2.17,1.82;0,-2,2.28,0;2.28,0,4.6,0.02;0,-2,3.76,0;3.76,0,6.77,-1.6" punti="0,-2,pieno,S" etichette="1.85,-0.75,θc;3.3,-0.75,θ₁;-0.8,0.3,aria;-0.8,-0.5,acqua" xmin=-1.2 xmax=7.2 ymin=-2.8 ymax=2.2 titolo="Strahlen aus der Quelle $S$ im Wasser treten unterhalb des Grenzwinkels gebrochen aus. Bei $\theta_c$ verlaufen sie entlang der Grenzfläche, darüber tritt Totalreflexion ein"}

:::dimostrazione
Für das **Gesetz von Snell** $\sin\theta_2 = \dfrac{n_1}{n_2}\sin\theta_1$, mit $\dfrac{n_1}{n_2} > 1$. Die rechte Seite wächst mit $\theta_1$ und entspricht $1$ für $\theta_1 = \theta_c$, und in diesem Fall $\theta_2 = 90^\circ$. Für $\theta_1 > \theta_c$ ist die rechte Seite $1$ überschritten, so dass kein Winkel $\theta_2$ Snells Gesetz erfüllt und der gebrochene Strahl nicht existiert; es wird experimentell beobachtet, dass alle Lichtenergie dann im reflektierten Strahl gefunden wird. Wenn stattdessen $n_2 > n_1$, die rechte Seite immer weniger als $1$ ist, so tritt eine totale innere Reflexion *nur* auf einem weniger optisch dichten Medium auf.
:::
::::

:::richiamo{titolo="Kleine Ecken"}
Für $\theta$ in Radianten, von den Taylor-Erweiterungen $\sin\theta = \theta + o(\theta^2)$, $\tan\theta = \theta + o(\theta^2)$ und $\cos\theta = 1 + o(\theta)$ folgen, für kleine $\theta$, die Näherungslinien $\sin\theta \approx \tan\theta \approx \theta$ und $\cos\theta \approx 1$. Siehe das Mathematische Analyse 1 Thema über Differentialrechnung und Taylor.
:::

::::teorema{#profondita-apparente titolo="Scheinbare Tiefe"}
Betrachten Sie ein Objekt in der Tiefe $h$ unterhalb der flachen Oberfläche eines Mediums des Index $n_1$, das von einem Medium des Index $n_2$ in einer Richtung fast senkrecht zur Oberfläche beobachtet wird. Dann ist das Bild des Objekts in der Tiefe
$$
h' = \frac{n_2}{n_1}\, h .
$$
Aus der Luft gesehen, erscheint der Boden eines Schwimmbad $2{,}0\,\mathrm{m}$ tief bei $\dfrac{2{,}0}{1{,}33}\,\mathrm{m} \approx 1{,}5\,\mathrm{m}$.

::grafico{assi=0 uguale=1 poligoni="-3,0 3,0 3,-3.4 -3,-3.4" linee="-3,0 3,0" vettori="0,-3,1,0;1,0,1.84,1.81;0,-3,-1,0;-1,0,-1.84,1.81" segmenti="1,0,0,-2.16;-1,0,0,-2.16;0,-3.4,0,1.5" punti="0,-3,pieno,O;0,-2.16,vuoto,O′" etichette="-2.8,0.3,aria;-2.8,-0.5,acqua" xmin=-3.2 xmax=3.2 ymin=-3.6 ymax=2.1 titolo="Die aus dem Wasser austretenden Strahlen scheinen von $O'$ auszugehen, näher an der Oberfläche als der Gegenstand $O$. Für nahezu senkrechte Strahlen gilt $h' = \dfrac{n_2}{n_1}\,h$"}

:::dimostrazione
Ein Strahl, der von Objekt $O$ mit Winkel $\theta_1$ zur Vertikalen beginnt, erreicht die Oberfläche im horizontalen Abstand $x = h\tan\theta_1$ von der Vertikalen $O$ und reflektiert sich mit Winkel $\theta_2$. Seine rückwärts Verlängerung trifft die vertikale bis $O$ in der Tiefe $h'$, so dass $x = h'\tan\theta_2$. Also gilt
$$
h' = h\,\frac{\tan\theta_1}{\tan\theta_2} \approx h\,\frac{\sin\theta_1}{\sin\theta_2} = \frac{n_2}{n_1}\, h ,
$$
wenn die Annäherung für kleine Winkel gilt und die letzte Gleichheit aus **Snells Gesetz** folgt. Der ungefähre Wert hängt nicht von $\theta_1$ ab, daher scheinen die fast vertikalen Strahlen alle vom gleichen Punkt zu kommen, das ist das Bild.
:::
::::

## Ebene und sphärische Spiegel

:::definizione{#oggetto-e-immagine titolo="Objekt und Bild"}
Betrachten Sie ein System von Spiegeln oder Linsen und einen Punkt $P$, von dem Lichtstrahlen gehen. Wenn nach dem System die Strahlen an einem Punkt $P'$ zusammenlaufen, ist der Punkt $P'$ ein **reales Bild** von $P$ und ein Bildschirm, der bei $P'$ platziert wird, fängt es ein. Wenn stattdessen die Strahlen auseinandergehen, als kämen sie von $P'$, das heißt, wenn ihre Erweiterungen durch $P'$ gehen, dann ist $P'$ ein **virtuelles Bild**: das Auge sieht es, aber ein Bildschirm fängt es nicht ein.
:::

:::teorema{#specchio-piano titolo="Bild in einem Flachspiegel"}
Das Bild eines Punkts $P$ in einem ebenen Spiegel ist der Punkt $P'$ symmetrisch zu $P$ in Bezug auf den Spiegel; das Bild ist virtuell, aufrecht und die gleiche Größe wie das Objekt. Tatsächlich ist jeder reflektierte Strahl durch das **Reflexionsrecht** symmetrisch zum einfallenden Strahl in Bezug auf den Normalen, so dass seine Ausdehnung hinter dem Spiegel durch den symmetrischen Punkt von $P$ geht, unabhängig vom Einfallspunkt.
:::

:::definizione{#specchio-sferico titolo="Spiegel"}
Ein **kugelförmiger Spiegel**ist eine kugelförmige Kante im Radius $R$ mit**Krümmungszentrum**$C$,**Vertikum**$V$ an der Mitte der Keile und**optische Achse** $CV$. Der Spiegel ist *konkav*, wenn er auf der Seite von $C$ reflektiert, *konvex*, wenn er auf der gegenüberliegenden Seite reflektiert. Wir arbeiten in der **paraxialen Annäherung**, d.h. mit Strahlen nahe der Achse und leicht geneigt zu ihr, für die die Kleinwinkelannäherungen halten.
:::

::::teorema{#equazione-degli-specchi titolo="Die Messung der kugelförmigen Spiegel"}
Betrachten Sie einen konkaven sphärischen Spiegel mit Radius $R$ in der parameternahen Annäherung und ein Punktobjekt auf der Achse im Abstand $p$ vom Vertex. Dann ist das Bild auf der Achse im Abstand $q$ vom Vertex, mit
$$
\frac{1}{p} + \frac{1}{q} = \frac{2}{R} = \frac{1}{f} , \qquad f = \frac{R}{2} .
$$
Für $p \to \infty$ erhält man $q = f$: Strahlen parallel zur Achse konvergieren bei der **Fokus**$F$, auf halbem Weg zwischen Wirbel und Zentrum, und $f$ ist die**fokale Länge**. Mit der Zeichenkonvention hält die Gleichung auch für den konvexen Spiegel, mit $R$ und $f$ negativ. Für einen konkaven Spiegel mit $R = 40\,\mathrm{cm}$ und einem Objekt bei $60\,\mathrm{cm}$ haben wir $\dfrac{1}{q} = \dfrac{1}{20} - \dfrac{1}{60} = \dfrac{1}{30}$, also $q = 30\,\mathrm{cm}$.

:::dimostrazione
Wir behandeln den Fall, in dem das Objekt $O$ jenseits des Krümmungszentrums liegt; die anderen Fälle sind analog. Ein Radius beginnt bei $O$, beeinflusst den Spiegel in Punkt $A$, $h$ von der Achse entfernt, und nach der Reflexion trifft er die Achse in $I$. $\alpha$, $\beta$ und $\gamma$ seien die Winkel, die die Linien $OA$, $CA$ und $IA$ mit der Achse bilden. Die Linie $CA$ ist ein Radius der Kugel, also ist sie der normale bei $A$ und der Einfallswinkel $\theta$ der Winkel zwischen $OA$ und $CA$.

Im Dreieck $OAC$ ist der Außenwinkel bei $C$ die Summe der zwei nicht-adjazenten Innenwinkel, also $\beta = \alpha + \theta$. Durch das **Reflexionsrecht** ist der Winkel zwischen $CA$ und $AI$ ebenfalls $\theta$, und im Dreieck $CAI$ ergibt der Außenwinkel bei $I$ $\gamma = \beta + \theta$. $\theta$ beseitigen wir erhalten
$$
\alpha + \gamma = 2\beta .
$$
In der Näherungslinie sind die Winkel klein und der Abstand von $A$ zur Tangente bei $V$ ist vernachlässigbar, daher $\alpha \approx \dfrac{h}{p}$, $\beta \approx \dfrac{h}{R}$ und $\gamma \approx \dfrac{h}{q}$. Die Forderung wird durch $h$ ersetzt und geteilt. Das Ergebnis hängt nicht von $h$ ab, also gehen alle paraxialen Strahlen, die $O$ durch $I$ führen, das Bild von $O$.
:::
::::

:::definizione{#convenzione-dei-segni titolo="Zeichen- und Vergrößerungskonvention"}
Für Spiegel und Linsen wird die folgende Konvention verwendet.

- Die Entfernung $p$ ist positiv für ein reales Objekt, das auf der Seite, von der das Licht kommt, platziert ist.
- Die Entfernung $q$ ist positiv für ein reales Bild, vor dem Spiegel oder hinter dem Objektiv, und negativ für ein virtuelles Bild.
- Die Brennweite $f$ ist positiv für den konkaven Spiegel und für die konvergierende Linse, negativ für den konvexen Spiegel und für die divergierende Linse.
- Die Höhen $y$ des Objekts und $y'$ des Bildes sind über der Achse positiv.

Die **lineare Vergrößerung** ist
$$
m = \frac{y'}{y} = -\frac{q}{p} .
$$
Wenn $m < 0$ das Bild invertiert ist, wenn $|m| > 1$ vergrößert wird. Für den Spiegel folgt die Formel aus dem Strahl, der auf den Vertex gerichtet ist, der symmetrisch in Bezug auf die Achse reflektiert wird und zwei ähnliche Dreiecke mit dem Objekt und dem Bild bildet. Am Beispiel des Spiegels mit $R = 40\,\mathrm{cm}$ haben wir $m = -\dfrac{30}{60} = -0{,}5$: das Bild ist real, invertiert und halb so hoch wie das Objekt.
:::

:::osservazione{#costruzione-specchi titolo="Grafiken für Spiegel"}
Das Bild der Spitze eines Objekts ist die Schnittmenge zweier der Hauptstrahlen: der Strahl parallel zur Achse, der durch den Fokus reflektiert wird; der Strahl durch den Fokus, der parallel zur Achse reflektiert wird; der Strahl durch das Zentrum, der seinen Pfad zurückverfolgt; der Strahl, der auf den Vertex gerichtet ist, der symmetrisch in Bezug auf die Achse reflektiert wird.

- Konkaven Spiegel, Objekt jenseits $C$: reales, invertiertes und reduziertes Bild, zwischen $F$ und $C$.
- Konkaven Spiegel, Objekt zwischen $F$ und $C$: reales, invertiertes und vergrößertes Bild, jenseits von $C$.
- Konkaven Spiegel, Objekt zwischen $F$ und dem Spiegel: virtuelles, aufrechtes und vergrößertes Bild.
- Convex Spiegel: Bild immer virtuell, aufrecht und reduziert.

::grafico{assi=0 uguale=1 curve="-6+6*cos(t),6*sin(t),-0.3,0.3" linee="-10,0 0.5,0;-9,1.5 0,1.5 -4.5,-0.75;-9,1.5 -3,0 0,-0.75 -4.5,-0.75;-9,1.5 0,0 -4.5,-0.75" vettori="-9,0,-9,1.5;-4.5,0,-4.5,-0.75" punti="-6,0,pieno,C;-3,0,pieno,F;0,0,pieno,V" etichette="-9.7,1.8,oggetto;-5.3,-1.25,immagine" xmin=-10.2 xmax=1 ymin=-2.2 ymax=2.3 titolo="Hohlspiegel mit Gegenstandsweite $p = 3f$. Die Hauptstrahlen treffen sich bei $q = \dfrac{3}{2}\,f$. Dort entsteht ein reelles, umgekehrtes und verkleinertes Bild mit $m = -\dfrac{1}{2}$"}

:::

## Dünne Linsen

:::definizione{#lente-sottile titolo="Dünne Linse"}
Eine **Linse**ist ein durchsichtiger Körper, der durch zwei sphärische Oberflächen oder eine Kugel und eine Ebene begrenzt ist; sie ist**soft**, wenn ihre Dicke im Vergleich zu den Krümmungsstrahlen und den Entfernungen von Objekt und Bild, die von der Mitte $O$ der Linse gemessen werden, vernachlässigbar ist. Eine dickere Luftlinse in der Mitte ist **konvergierend**: Sie treibt die parallelen Strahlen zur Achse im zweiten $F'$ Feuer zusammen. Eine dünnere Linse in der Mitte ist **divergierend**: Sie lässt die parallelen Strahlen auseinandergehen, als ob sie aus dem Feuer $F$ kommen würden, von dem Teil, von dem das Licht kommt. Die beiden Foci sind symmetrisch in Bezug auf die Linse, im Abstand $|f|$, mit $f > 0$ für konvergierende Linsen und $f < 0$ für divergierende. Die **optische Kraft** ist
$$
P = \frac{1}{f} ,
$$
und es wird in Dioptern, $1\,\mathrm{D} = 1\,\mathrm{m^{-1}}$ gemessen; eine Linse mit $f = 25\,\mathrm{cm}$ hat $P = 4{,}0\,\mathrm{D}$.
:::

:::teorema{#formula-del-costruttore titolo="Formel des Linsenherstellers"}
Betrachten Sie eine dünne Linse mit Index $n$, die in Luft eingetaucht ist, mit Radien der Krümmung $R_1$, der Seitenfläche, auf das das Licht zuerst trifft, und $R_2$; ein Krümmungsradius ist positiv, wenn sich das Zentrum der Krümmung auf der Seite befindet, von der das Licht ausgeht. Dann gilt
$$
\frac{1}{f} = (n - 1)\left( \frac{1}{R_1} - \frac{1}{R_2} \right) .
$$
Die Formel wird abgeleitet, indem Snells Gesetz, in der paraxialen Annäherung, auf die beiden kugelförmigen Oberflächen angewendet wird; der Beweis wird weggelassen. Eine bikonvexe Linse mit $R_1 = 20\,\mathrm{cm}$, $R_2 = -20\,\mathrm{cm}$ und $n = 1{,}50$ hat $\dfrac{1}{f} = 0{,}50 \cdot \dfrac{2}{20\,\mathrm{cm}}$, d.h. $f = 20\,\mathrm{cm}$ und $P = 5{,}0\,\mathrm{D}$.
:::

:::osservazione{#costruzione-lenti titolo="Hauptstrahl einer Linse"}
Um das Bild der Spitze eines Objekts zu konstruieren, genügen zwei der folgenden Strahlen.

- Der parallel zur Achse verlaufende Strahl tritt bei konvergierender Linse durch $F'$; bei auseinanderliegenden Linien verläuft seine nach hinten gerichtete Verlängerung durch $F$.
- Der Strahl durch das Zentrum $O$ wird nicht abgewichen, da sich die Linse in der Nähe des Zentrums wie eine Platte mit parallelen Flächen von vernachlässigbarer Dicke verhält.
- Der Strahl, der in Richtung $F$ in der konvergierenden Linse oder in Richtung $F'$ in der divergierenden Linse gerichtet ist, tritt parallel zur Achse ab.

::grafico{assi=0 uguale=1 poligoni="0.20,0.00 0.19,0.65 0.17,1.25 0.14,1.77 0.10,2.17 0.05,2.41 0.00,2.50 -0.05,2.41 -0.10,2.17 -0.14,1.77 -0.17,1.25 -0.19,0.65 -0.20,0.00 -0.19,-0.65 -0.17,-1.25 -0.14,-1.77 -0.10,-2.17 -0.05,-2.41 0.00,-2.50 0.05,-2.41 0.10,-2.17 0.14,-1.77 0.17,-1.25 0.19,-0.65" linee="-4,0 7,0;-3,1 0,1 6,-2;-3,1 6,-2;-3,1 0,-2 6,-2" vettori="-3,0,-3,1;6,0,6,-2" punti="-2,0,pieno,F;2,0,pieno,F′;0,0,pieno,O" xmin=-4.2 xmax=7.2 ymin=-2.8 ymax=2.8 titolo="Sammellinse mit $f = 10\,\mathrm{cm}$ und Gegenstandsweite $p = 15\,\mathrm{cm}$. Die drei Hauptstrahlen treffen sich bei $q = 30\,\mathrm{cm}$. Das Bild ist reell und umgekehrt mit $m = -2$"}

:::

::::teorema{#equazione-delle-lenti titolo="Gleichung der feinstofflichen Linsen"}
Betrachten Sie eine dünne Linse mit Brennweite $f$ in der Näherungslinie und ein Objekt in Entfernung $p$ von der Linse. Dann ist das Bild in Entfernung $q$ vom Objektiv, mit
$$
\frac{1}{p} + \frac{1}{q} = \frac{1}{f} , \qquad m = -\frac{q}{p} ,
$$
in der Zeichenkonvention für Spiegel und Linsen, sowohl für konvergierende als auch divergierende Linsen. Mit $f = 10\,\mathrm{cm}$ und $p = 15\,\mathrm{cm}$ erhält man $q = 30\,\mathrm{cm}$ und $m = -2$. Mit $p = 5{,}0\,\mathrm{cm}$, also mit dem Objekt zwischen Fokus und Objektiv, erhält man $\dfrac{1}{q} = \dfrac{1}{10} - \dfrac{1}{5} = -\dfrac{1}{10}$, also $q = -10\,\mathrm{cm}$ und $m = 2$: das Bild ist virtuell, aufrecht und vergrößert, und die Linse arbeitet als Lupe.

:::dimostrazione
Wir behandeln den Fall der konvergierenden Linse mit einem realen Bild; die anderen Fälle sind analog zu den Zeichen der Konvention. $B$ sei der Fuß des Objekts auf der Achse und $A$ seine Spitze, in der Höhe $y$; $B'$ und $A'$ sei der Fuß und die Spitze des Bildes, in der Höhe $y' < 0$.

Der Strahl durch das Zentrum ist nicht abgewichen, so dass $A$, $O$ und $A'$ kollinear sind, und die rechten Dreiecke $ABO$ und $A'B'O$ sind ähnlich, weil ihre Winkel bei $O$ senkrechte Winkel sind; daher $\dfrac{-y'}{y} = \dfrac{q}{p}$. Der Strahl, der $A$ parallel zur Achse verläßt, trifft auf die Linse bei Punkt $H$ in Höhe $y$ und geht über $F'$ und $A'$ weiter. Die rechten Dreiecke $HOF'$ und $A'B'F'$ sind ähnlich, mit Beinen $OF' = f$ und $B'F' = q - f$, also $\dfrac{-y'}{y} = \dfrac{q - f}{f}$. Die rechte Seite ergibt $qf = pq - pf$, die durch $pqf$ geteilt wird $\dfrac{1}{f} = \dfrac{1}{p} + \dfrac{1}{q}$. Der erste Anteil ergibt auch $m = \dfrac{y'}{y} = -\dfrac{q}{p}$.
:::
::::

:::esempio{titolo="Zerstreuungslinse"}
Eine divergierende Linse hat $f = -30\,\mathrm{cm}$ und ein Objekt ist $p = 60\,\mathrm{cm}$. Die Linse Gleichung gibt
$$
\frac{1}{q} = -\frac{1}{30\,\mathrm{cm}} - \frac{1}{60\,\mathrm{cm}} = -\frac{1}{20\,\mathrm{cm}}
\quad\Longrightarrow\quad
q = -20\,\mathrm{cm} ,
$$
und $m = \dfrac{20}{60} = \dfrac{1}{3}$. Das Bild ist virtuell, auf der gleichen Seite wie das Objekt, aufrecht und reduziert, wie für jedes reale Objekt vor einer auseinandergehenden Linse.

::grafico{assi=0 uguale=1 poligoni="0.37,2.40 0.24,1.80 0.15,1.20 0.09,0.60 0.07,0.00 0.09,-0.60 0.14,-1.20 0.24,-1.80 0.37,-2.40 -0.37,-2.40 -0.24,-1.80 -0.14,-1.20 -0.09,-0.60 -0.07,0.00 -0.09,0.60 -0.15,1.20 -0.24,1.80 -0.37,2.40" linee="-7,0 3.5,0;-6,1.5 0,1.5 3,3;-6,1.5 3,-0.75" segmenti="0,1.5,-3,0" vettori="-6,0,-6,1.5;-2,0,-2,0.5" punti="-3,0,pieno,F;3,0,pieno,F′" xmin=-7.2 xmax=3.6 ymin=-1.2 ymax=3.2 titolo="Zerstreuungslinse mit $f = -30\,\mathrm{cm}$ und Gegenstandsweite $p = 60\,\mathrm{cm}$. Der Parallelstrahl scheint von $F$ zu kommen. Das virtuelle Bild entsteht im Abstand $20\,\mathrm{cm}$ von der Linse mit $m = \dfrac{1}{3}$"}

:::

:::osservazione{#sistemi-di-due-lenti titolo="Zwei-Linsen-Systeme"}
In einem System von zwei dünnen Linsen auf der gleichen Achse, in Abstand $D$, wirkt das Bild, das durch die erste Linse gebildet wird, als Objekt für die zweite, in Abstand $p_2 = D - q_1$; wenn $p_2 < 0$, das Objekt für die zweite Linse ist virtuell. Die Gesamtvergrößerung ist das Produkt $m = m_1 m_2$. Für zwei Linsen in Kontakt $p_2 = -q_1$ und das Hinzufügen der Gleichungen der beiden Linsen findet man, dass die optischen Kräfte **add**.
:::

## Interferenz und Youngscher Doppelspaltversuch

:::teorema{#principio-di-huygens titolo="Grundsatz von Huygens-Fresnel"}
Es ist ein Postulat der Wellenoptik. Jeder Punkt einer Wellenfront verhält sich als Quelle sekundärer sphärischer Wellen, mit der Frequenz der einfallenden Welle, und die Welle in späteren Augenblicken ist die Überlagerung der sekundären Wellen. Das Prinzip erklärt, warum sich Licht, das durch eine schmale Öffnung hindurchgeht, darüber hinaus ausbreitet.
:::

:::definizione{#interferenza titolo="Überlagerung und Interferenz"}
An einem Punkt, der von zwei Lichtwellen erreicht wird, ist das elektrische Feld die Summe der beiden Felder, weil Maxwells Gleichungen linear sind. Zwei Quellen sind **kohärent**, wenn sie mit derselben Frequenz und mit konstanter Phasendifferenz emittieren. Wenn zwei kohärente In-Phasen-Quellen den Punkt $P$ nach den Pfaden $r_1$ und $r_2$ erreichen, entspricht die **Wegdifferenz** $\delta = r_2 - r_1$ der Phasendifferenz $\varphi = \dfrac{2\pi\,\delta}{\lambda}$, und bei $P$ gibt es

- **Konstruktive Interferenz** wenn $\delta = m\lambda$, mit $m$ einer Ganzzahl, weil die Wellen in Phase ankommen;
- **Zerstörungsstörung** wenn $\delta = \left( m + \dfrac{1}{2} \right) \lambda$, weil die Wellen in entgegengesetzter Phase ankommen und sich mit gleichen Amplitude gegenseitig absagen.
:::

::::teorema{#esperimento-di-young titolo="Interferenz durch zwei Risse"}
Betrachten wir zwei schmale parallele Schlitze, die im Abstand $d$ senkrecht durch eine monochromatische Ebene Welle der Wellenlänge $\lambda$ und einen Bildschirm parallel zu den Schlitzen im Abstand $L \gg d$ beleuchtet werden. In der Richtung, die den Winkel $\theta$ mit dem senkrechten zu den Schlitzen bildet, beobachtet man

- Intensitätsmaxima oder helle Fransen für $d \sin\theta = m\lambda$, mit $m = 0, \pm 1, \pm 2, \dots$;
- Minima oder dunkle Fransen für $d \sin\theta = \left( m + \dfrac{1}{2} \right) \lambda$.

Für kleine Winkel sind die hellen Fransen in den Entfernungen $y_m = \dfrac{m \lambda L}{d}$ von der Mitte des Bildschirms, gleich mit dem **Kreuzabstand**
$$
\Delta y = \frac{\lambda L}{d} .
$$
Das Experiment erlaubt es, die Wellenlänge aus makroskopischen Größen zu messen. Mit $\lambda = 600\,\mathrm{nm}$, $d = 0{,}20\,\mathrm{mm}$ und $L = 1{,}5\,\mathrm{m}$ hat man $\Delta y = \dfrac{6{,}00 \cdot 10^{-7} \cdot 1{,}5}{2{,}0 \cdot 10^{-4}}\,\mathrm{m} = 4{,}5\,\mathrm{mm}$.

::grafico{assi=0 uguale=1 linee="0,3.6 0,0.75;0,0.45 0,-0.45;0,-0.75 0,-3.6;8,-3.6 8,3.6;0,0.6 8,3;0,-0.6 8,3" segmenti="0,0,8,0;0,0,8,3;0,0.6,0.45,-0.4" punti="0,0.6,pieno;0,-0.6,pieno;8,3,pieno,P" etichette="-0.75,0.75,S₁;-0.75,-0.95,S₂;1.3,0.12,θ;0.5,-0.8,δ;8.15,0.1,schermo;3.8,-0.45,L" xmin=-0.8 xmax=9.6 ymin=-3.8 ymax=4 titolo="Die Wellen von $S_1$ und $S_2$ erreichen $P$ mit dem Gangunterschied $\delta = d \sin\theta$. Die Skizze ist nicht maßstäblich, da $d$ im Versuch viel kleiner als $L$ ist"}

:::dimostrazione
Nach dem Prinzip **Huygens-Fresnel** sind die Schlitze, die von der gleichen Wellenfront beleuchtet werden, zwei kohärente In-Phasen-Quellen. $P$ sei ein Punkt des Bildschirms in Richtung $\theta$. Da $L \gg d$ sind die Strahlen $S_1P$ und $S_2P$ fast parallel und bilden beide den Winkel $\theta$ mit dem senkrechten zu den Schlitzen. $H$ sei der Fuß des senkrechten Winkels, der von $S_1$ auf die Linie $S_2P$ fallen gelassen wird; dann $HP \approx S_1P$, und der Pfadunterschied ist der Bein $S_2H$ des rechten Dreiecks $S_1HS_2$, gegenüber dem Winkel $\theta$:
$$
\delta = S_2 H = d \sin\theta .
$$
Die Bedingungen für konstruktive und zerstörerische Störungen geben die Maxima und die Minima. Der Punkt $P$ ist in Abstand $y = L\tan\theta$ von der Mitte des Bildschirms, und für kleine Winkel $\tan\theta \approx \sin\theta$, also $y_m = \dfrac{m\lambda L}{d}$.
:::
::::

:::richiamo{titolo="Summen und Differenzen in Produkte umwandeln"}
Für jedes Paar Winkel $\alpha$ und $\beta$, $\sin\alpha + \sin\beta = 2 \sin\dfrac{\alpha + \beta}{2} \cos\dfrac{\alpha - \beta}{2}$. Siehe das Thema Vorbereitungskurs über trigonometrische Gleichungen und Ungleichungen.
:::

::::teorema{#intensita-young titolo="Intensität der Störgröße"}
Unter den Voraussetzungen von Youngs Experiment, wenn jeder Schlitz allein auf dem Bildschirm die Intensität $I_1$, mit Wellen gleicher Amplitude, die Intensität in der Richtung $\theta$ erzeugt, ist
$$
I(\theta) = I_{\max} \cos^2\left( \frac{\pi\, d \sin\theta}{\lambda} \right) , \qquad I_{\max} = 4 I_1 ,
$$
und für kleine Winkel $I(y) = I_{\max} \cos^2\left( \dfrac{\pi\, d\, y}{\lambda L} \right)$. Der Durchschnitt über einen Rand beträgt $2I_1$, daher verteilt Interferenzen die Energie der beiden Wellen um, ohne irgendwelche zu erzeugen.

::grafico{f="cos(pi*x)^2" nomi="y,I" legenda="I = I_{\max}\cos^2\left(\dfrac{\pi d y}{\lambda L}\right)" xmin=-3.3 xmax=3.3 ymin=-0.3 ymax=1.4 titolo="Relative Intensität $\dfrac{I}{I_{\max}}$ als Funktion der Schirmposition $y$ in Einheiten des Streifenabstands $\dfrac{\lambda L}{d}$. Die hellen Streifen haben gleiche Abstände und Intensitäten"}

:::dimostrazione
Bei $P$ sind die Felder der beiden Wellen $E_1 = E_0 \sin(\omega t)$ und $E_2 = E_0 \sin(\omega t + \varphi)$ mit $\varphi = \dfrac{2\pi\, d \sin\theta}{\lambda}$. Mit den **sum-to-product Formeln**
$$
E_1 + E_2 = 2 E_0 \cos\frac{\varphi}{2}\, \sin\left( \omega t + \frac{\varphi}{2} \right) ,
$$
so oszilliert das resultierende Feld mit Amplitude $2E_0 \left| \cos\dfrac{\varphi}{2} \right|$. Die Intensität ist proportional zum Quadrat der Amplitude und $I_1$ ist proportional zu $E_0^2$, also $I = 4 I_1 \cos^2\dfrac{\varphi}{2}$, das ist der Anspruch.
:::
::::

## Beugung am Einzelspalt

::::teorema{#minimi-di-diffrazione titolo="Beugungsmindestbedingungen durch Zerkleinern"}
Betrachten wir einen Schlitz der Breite $a$, der senkrecht durch eine monochromatische Ebene Welle der Wellenlänge $\lambda$ und einen Bildschirm in der Entfernung $L \gg a$ beleuchtet wird. Die Intensität ist Null in den Richtungen
$$
a \sin\theta = m\lambda , \qquad m = \pm 1, \pm 2, \dots
$$
Das **zentrale Maximum** liegt zwischen den Minima mit $m = \pm 1$ und für kleine Winkel ist es $w = \dfrac{2\lambda L}{a}$ breit auf dem Bildschirm; je schmaler der Schlitz, desto breiter das Muster. Mit $\lambda = 500\,\mathrm{nm}$, $a = 0{,}10\,\mathrm{mm}$ und $L = 2{,}0\,\mathrm{m}$ hat man $w = \dfrac{2 \cdot 5{,}00 \cdot 10^{-7} \cdot 2{,}0}{1{,}0 \cdot 10^{-4}}\,\mathrm{m} = 2{,}0\,\mathrm{cm}$.

:::dimostrazione
Nach dem Prinzip **Huygens-Fresnel** ist jeder Punkt des Schlitzes eine Quelle für sekundäre Wellen in Phase. Den Schlitz in zwei Hälften teilen und jeden Punkt der oberen Hälfte mit dem Punkt $\dfrac{a}{2}$ darunter paaren. In der Richtung $\theta$ haben die Wellen von zwei gepaarten Punkten den Pfadunterschied $\dfrac{a}{2}\sin\theta$, wobei sie die gleiche Argumentation haben wie in Youngs Experiment. Wenn $\dfrac{a}{2}\sin\theta = \dfrac{\lambda}{2}$, die Wellen jedes Paares in entgegengesetzter Phase ankommen und absagen, ist die Intensität Null: dies ist die Bedingung $a \sin\theta = \lambda$. Die Aufteilung des Schlitzes in $2|m|$ Streifen und die Paarung der benachbarten Streifen zwei mal zwei, die gleiche Argumentation ergibt ein Minimum, wenn $\dfrac{a}{2|m|}\sin\theta = \dfrac{\lambda}{2}$, das heißt, $a \sin\theta = |m|\lambda$, und durch Symmetrie auch in Richtung $-\theta$. Für $\theta = 0$ kommen alle Wellen in Phase an, und das ist, wo das zentrale Maximum ist.
:::
::::

:::osservazione{#intensita-diffrazione titolo="Intensität der Beugung"}
Hinzufügen der Beiträge aller Punkte des Schlitzes mit einem integralen erhält, mit einer Berechnung, die weggelassen wird,
$$
I(\theta) = I_0 \left( \frac{\sin\beta}{\beta} \right)^{2} , \qquad \beta = \frac{\pi\, a \sin\theta}{\lambda} .
$$
Die Nullen von $\sin\beta$ mit $\beta \neq 0$ sind die bereits gefundenen Minima. Das erste sekundäre Maximum beträgt $4{,}7\,\%$ von $I_0$, so dass fast das gesamte Licht in das mittlere Maximum fällt, das doppelt so breit ist wie die sekundäre Maxima.

::grafico{f="(sin(pi*x+1e-9)/(pi*x+1e-9))^2" nomi="y,I" legenda="I = I_0\left(\dfrac{\sin\beta}{\beta}\right)^2" xmin=-3.3 xmax=3.3 ymin=-0.3 ymax=1.4 titolo="Relative Beugungsintensität $\dfrac{I}{I_0}$ am Einzelspalt als Funktion der Schirmposition $y$ in Einheiten von $\dfrac{\lambda L}{a}$. Die Minima liegen bei allen ganzzahligen Vielfachen außer null"}

:::

## Beugungsgitter

:::definizione{#reticolo-di-diffrazione titolo="Beugungsgitter"}
Ein **Reflex der Beugung** ist ein Satz von $N$ parallel gleichen und gleich weit entfernten Risse, in sehr großer Zahl. Der Abstand $d$ zwischen den Zentren zweier angrenzender Schlitze ist der **Gitterabstand**, und er wird aus der Anzahl der Linien pro Stücklänge gewonnen: ein Gitter mit $600$ Linien pro Millimeter hat $d = \dfrac{1}{600}\,\mathrm{mm} \approx 1{,}67\,\mu\mathrm{m}$.
:::

::::teorema{#massimi-del-reticolo titolo="Hauptgitter-Maximal"}
Betrachten wir ein Gitter aus Abstand $d$, das senkrecht durch eine monochromatische Ebene Welle der Wellenlänge $\lambda$ und einen entfernten Bildschirm beleuchtet wird. Die **Prinzipalmaxima** werden in den Richtungen beobachtet
$$
d \sin\theta = m\lambda , \qquad m = 0, \pm 1, \pm 2, \dots ,
$$
Die Integer $m$ ist die **Ordnung** des Maximums. Da $|\sin\theta| \leq 1$ sind nur noch die Bestellungen mit $|m| \leq \dfrac{d}{\lambda}$ sichtbar. Mit $600$ Linien pro Millimeter und $\lambda = 500\,\mathrm{nm}$ haben wir $\sin\theta = 0{,}30\,m$: die ersten drei Aufträge sind $17{,}5^\circ$, $36{,}9^\circ$ und $64{,}2^\circ$, und der vierte nicht vorhanden.

:::dimostrazione
Mit der gleichen Begründung wie in Youngs Experiment haben die Wellen aus zwei angrenzenden Schlitzen in Richtung $\theta$ den Pfadunterschied $d \sin\theta$. Wenn $d \sin\theta = m\lambda$, jedes Paar angrenzender Schlitze Wellen in Phase sendet, so kommen alle $N$ Wellen in Phase an; die Amplitude ist $N$ mal so hoch wie ein Schlitz und die Intensität $N^2$ mal.
:::
::::

:::osservazione{#larghezza-dei-massimi titolo="Maximale Breite und Farbtrennung"}
Die Richtungen der Hauptmaxima sind die des Young's Experiments mit der gleichen Entfernung $d$, aber mit $N$ Schlitzen $N - 1$ Minima fallen zwischen zwei aufeinander folgenden Hauptmaxima, und die Maxima sind schmaler, die größer $N$ ist. Aus diesem Grund trennt das Gitter scharf die nahe gelegenen Wellenlängen. In jeder Reihenfolge wird $m \geq 1$ violettes Licht *weniger* als rotes Licht, in umgekehrter Reihenfolge in Bezug auf das Prisma, abgewichen.

::grafico{f="sin(6*pi*x+1e-7)*sin(6*pi*x+1e-7)/(36*sin(pi*x+1e-7)*sin(pi*x+1e-7));cos(pi*x)^2" nomi="u,I" legenda="N = 6;N = 2" xmin=-2.4 xmax=2.4 ymin=-0.3 ymax=1.4 titolo="Relative Intensität als Funktion von $u = \dfrac{d \sin\theta}{\lambda}$ für $N = 6$ Spalte und für $N = 2$. Die Hauptmaxima haben dieselbe Lage und werden mit zunehmender Spaltzahl deutlich schmaler"}

:::

## Polarisation

:::definizione{#luce-polarizzata titolo="Polarisiertes Licht"}
Das Licht ist **linear polarisiert** wenn das elektrische Feld immer in die gleiche Richtung oszilliert, die Richtung der Polarisation genannt. Das Licht der Sonne und der gewöhnlichen Lampen ist *unpolarisiert*: Die Richtung des elektrischen Feldes ändert sich zufällig unter allen, die senkrecht zur Ausbreitung sind. Ein **polator**, wie ein Polaroidfilter, sendet nur die Komponente des elektrischen Feldes parallel zu seiner **Übertragungsachse**, und das Licht wird entlang dieser Achse polarisiert.
:::

:::teorema{#legge-di-malus titolo="Gesetz von Malus"}
Es ist ein experimentelles Gesetz. Wenn linear polarisiertes Licht der Intensität $I_0$ auf einen Polarisator einfällt, dessen Übertragungsachse den Winkel $\theta$ mit der Polarisationsrichtung bildet, ist die übertragene Intensität
$$
I = I_0 \cos^2\theta .
$$
Das Gesetz wird interpretiert, indem man beobachtet, dass der Polarisator die Komponente $E_0 \cos\theta$ des Feldes überträgt, und die Intensität proportional zum Quadrat der Amplitude ist. Bei *un*polarisiertem Licht beträgt der Mittelwert $\cos^2\theta$ über alle Richtungen $\dfrac{1}{2}$, die durchschnittliche Intensität also $\dfrac{I_0}{2}$; zwei Polarisatoren mit senkrechten Achsen lassen kein Licht durch. Nicht polarisiertes Licht von $40\,\mathrm{W/m^2}$ kommt aus einem Polarisator mit $20\,\mathrm{W/m^2}$, und einem zweiten gedrehten Polarisator von $60^\circ$ mit $20 \cdot \cos^2 60^\circ\,\mathrm{W/m^2} = 5{,}0\,\mathrm{W/m^2}$.
:::

:::teorema{#angolo-di-brewster titolo="Polarisierung für Reflexion und Winkel von Brewster"}
Es wird experimentell beobachtet, dass unpolarisiertes Licht, das von einer transparenten Oberfläche reflektiert wird, vollkommen polarisiert ist, senkrecht zur Einfallsebene, wenn der reflektierte Strahl und der gebrochene Strahl senkrecht sind. Dies geschieht bei **Brewster's Winkel** $\theta_B$, die für Licht, das vom Medium des Index $n_1$ zum Medium des Index $n_2$ geht, erfüllt
$$
\tan\theta_B = \frac{n_2}{n_1} .
$$
Tatsächlich entspricht die Rechtsperpendiktion der beiden Strahlen $\theta_B + \theta_2 = 90^\circ$, also $\sin\theta_2 = \cos\theta_B$ und Snells Gesetz wird $n_1 \sin\theta_B = n_2 \cos\theta_B$. Von der Luft aufs Glas mit $n = 1{,}50$ haben wir $\theta_B = \arctan 1{,}50 \approx 56{,}3^\circ$. Aus diesem Grund reduzieren polarisierte Sonnenbrillen mit vertikaler Achse die Blendung von horizontalen Flächen.
:::
