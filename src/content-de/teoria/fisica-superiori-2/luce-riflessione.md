---
titolo: "Licht, Reflexion und Spiegel"
sommario: "Geradlinige Lichtausbreitung, Schatten, Lochkamera, Reflexion und Bildentstehung."
---

## Lichtstrahlen

:::definizione{#raggi titolo="Das Modell der geometrischen Optik"}
Ein **Lichtstrahl** ist eine Linie mit einem Pfeil, der die Ausbreitungsrichtung und den Richtungssinn des Lichts angibt. Die Richtung wird durch die Gerade bestimmt, auf der sich das Licht bewegt. Die Pfeilspitze zeigt, in welchem Sinn das Licht diese Gerade durchläuft. Mehrere Strahlen bilden ein **Strahlenbündel**.

Das **medium** ist das Material, durch das Licht sich bewegt, z.B. Luft, Wasser oder Glas oder ein Vakuum. Ein Medium ist **einheitlich**, wenn es an allen Punkten die gleichen Eigenschaften hat, wie die Luft in einem Raum. In einem gleichmäßigen Medium bewegt sich das Licht in einer geraden Linie, so dass Strahlen als gerade Segmente gezeichnet werden. Die Untersuchung des Lichts mit diesen Strahlen wird **geometrische Optik** genannt.

Licht ist auch eine Welle. Die **Wellenlänge** ist der Abstand zwischen zwei aufeinander folgenden Wellenkämmen, und für sichtbares Licht liegt sie zwischen etwa $4\cdot10^{-7}\,\mathrm m$ und $7\cdot10^{-7}\,\mathrm m$. Das Modell der geraden Strahlen gilt weg von Hindernissen, die in der Größe vergleichbar mit der Wellenlänge. Ein sehr kleines Hindernis oder ein schmaler **slit**, also eine dünne Öffnung, kann den Strahl ausbreiten und auch seitlich Licht senden. Dieser Effekt wird **Diffraction** genannt und beschreibt ihn als ein Wellenmodell, das Licht als Welle behandelt.
:::

:::esempio{#tempo-luce titolo="Entfernung, Zeit und Rückweg"}
In einem Vakuumlicht bewegt sich mit konstanter Geschwindigkeit. Diese Geschwindigkeit wird durch den Buchstaben $c$ angezeigt und ist ungefähr $c=3{,}0\cdot10^8\,\mathrm{m/s}$ wert. Ein **Impuls** ist ein sehr kurzer Lichtblitz. Wenn ein Puls gerade $d=900\,\mathrm m$ bewegt, ist die Zeit genommen die Entfernung geteilt durch die Geschwindigkeit.
$$
t=\frac{d}{c}=\frac{900\,\mathrm m}{3{,}0\cdot10^8\,\mathrm{m/s}}=3{,}0\cdot10^{-6}\,\mathrm s=3{,}0\,\mathrm{\mu s}.
$$
Das Symbol $\mathrm{\mu s}$ wird als "Mikrosekunde" bezeichnet. Der griechische Buchstabe $\mu$, "mu" zu lesen, steht für ein Millionstel, also $1\,\mathrm{\mu s}=10^{-6}\,\mathrm s$.

In einer **echo-Methode**verlässt der Puls die Quelle, schlägt ein Ziel und reist zurück zu einem**detektor**, das ist ein Gerät neben der Quelle, das die Ankunft des Lichts aufzeichnet. Der Puls fährt $900\,\mathrm m$ hinaus und weitere $900\,\mathrm m$ zurück. Sein **Weg**, d.h. die Gesamtlänge des Weges, ist daher $1800\,\mathrm m$. Die Zeitmessung würde doppelt so hoch sein wie die Einwegzeit, also $6{,}0\,\mathrm{\mu s}$. Um die Zieldistanz zu erhalten, wird der gemessene Gesamtpfad durch zwei geteilt, was $\dfrac{1800\,\mathrm m}{2}=900\,\mathrm m$ ergibt.

Die Grafik zeigt die Position $x$ des Pulses, d.h. seinen Abstand zur Quelle, gegenüber der Zeit $t$. Die Position steigt bis zum Ziel und kehrt nach $6\,\mathrm{\mu s}$ auf Null zurück. Die **Verlagerung** ist der Unterschied zwischen der End- und der Ausgangsposition, so dass am Ende ist es Null, während die Länge der Pfade ist $1800\,\mathrm m$.

::grafico{linee="0,0 3,900 6,0" punti="3,900,pieno" xmin=0 xmax=6.7 ymin=0 ymax=1050 nomi="t (μs),x (m)" titolo="Nach 6 μs ist die Position wieder null. Der gesamte Weg beträgt 1800 m."}
:::

:::osservazione{titolo="Laufzeit und Verzögerung des Detektors trennen"}
Ein Detektor an der Quelle zeichnet das Echo nach $8{,}4\,\mathrm{\mu s}$ auf. Sein Kreislauf benutzt $0{,}4\,\mathrm{\mu s}$ die Ankunft melden, d.h. eine **Verzögerung** von $0{,}4\,\mathrm{\mu s}$ die Zeit zwischen Ausgabe und Rücksendung. Die Zeit des Fluges des Lichts wird durch Abziehen der Verzögerung erreicht.
$$
t_{\mathrm{volo}}=8{,}4\,\mathrm{\mu s}-0{,}4\,\mathrm{\mu s}=8{,}0\,\mathrm{\mu s}.
$$
Bei der gleichen Geschwindigkeit wie im vorhergehenden Beispiel ist der Pfad in einem Vakuum
$$
s=c\,t_{\mathrm{volo}}=3{,}0\cdot10^8\,\mathrm{m/s}\cdot8{,}0\cdot10^{-6}\,\mathrm s=2400\,\mathrm m.
$$
Der Weg schließt die Hin- und Rückfahrten ein, so dass ein stationäres Ziel auf der Hin- und Rückstrecke $\dfrac{2400\,\mathrm m}{2}=1200\,\mathrm m$ entfernt ist. Die Länge des Pfades wird halbiert, nachdem die Verzögerung vom Zeitlesen abgezogen wurde.

Wenn zwei Echos mit der gleichen festen Verzögerung aufgezeichnet werden, erscheint die Verzögerung in beiden Lesungen, so dass sie in ihrer Differenz storniert. Zum Beispiel entsprechen zwei Abstandsmesswerte von $2{,}0\,\mathrm{\mu s}$ einem Unterschied zwischen den vollen Gehwegen von
$$
\Delta s=3{,}0\cdot10^8\,\mathrm{m/s}\cdot2{,}0\cdot10^{-6}\,\mathrm s=600\,\mathrm m.
$$
Der griechische Buchstabe $\Delta$ (Kapitaldelta) bezeichnet einen Unterschied. Jeder Pfad ist doppelt so weit wie sein Ziel, so dass die Ziele in der Entfernung von $300\,\mathrm m$.

Auf dem Positionsdiagramm ist die **slope** die durch die Zeit geteilte Positionsänderung. Beim Weg aus der Position steigt die Steigung und die Steigung ist positiv. Bei der Rückkehr zur Quelle nimmt die Position ab und die Steigung ändert sich, während die Lichtgeschwindigkeit die gleiche Größe behält, das ist der gleiche Wert ohne Zeichen.

Wenn die Einweg-Fahrzeit gegen die Entfernung geplottet wird, dauert jeder Meter Weg eine Zeit $\dfrac{1\,\mathrm m}{c}$. Die Steigung beträgt $\dfrac{1}{c}$, die **reziprok** von $c$, also die Zahl $1$ geteilt durch $c$. Die beiden Graphiken beantworten verschiedene Fragen. Die Neigung der Position gegen die Zeit gibt die Geschwindigkeit entlang der Achse. Der Abhang der Zeit gegen die Länge des Pfades gibt an, wie viel Zeit jeder weitere Meter Weg nimmt.
:::

## Schatten und Lochkamera

:::teorema{#ombre titolo="Ähnliche Dreiecke entlang der Lichtstrahlen"}
Eine **Punktquelle** ist eine Lichtquelle, die so klein ist, dass man einen Punkt im Vergleich zu den dabei zur Verfügung stehenden Entfernungen betrachten kann. Der **Schatten** ist der Bereich, in dem das Licht der Quelle nicht ankommt, weil ein Hindernis sie blockiert. Mit einer Punktquelle kommen die geometrischen Kanten des Schattens von den Strahlen, die nur den Rand des Hinderniss berühren. Eine **erweiterte Quelle**, wie die Sonne, hat eine Größe, die nicht vernachlässigt werden kann. Mit ihr erscheint eine Region von **penumbra**, die nur von einem Teil der Quelle Licht empfängt, und die Kante des Schattens ist weniger scharf.

Die **Pinhole Kamera** ist eine geschlossene Box mit einem kleinen Loch in einem Gesicht und einem Schirm auf der gegenüberliegenden Seite. In dem Modell mit einem point-like Loch erreicht von jedem Punkt des Objekts aus ein einzelner Strahl den Schirm, der auf das Loch gerichtet ist, und es geht in einer geraden Linie weiter. Die **Achse** ist die Linie, die durch das Loch verläuft und senkrecht zum Schirm ist. Ein Strahl von einem Punkt über der Achse kommt unterhalb der Achse, so dass der Schirm ein **verwandtes** Bild erhält, das auf dem Kopf steht.

$$
\frac{|h_i|}{h_o}=\frac{q}{p}.
$$

Hier ist $p$ der Gegenstandsweite von der Pinhole, $q$ der Schirmabstand von der Pinhole und $h_o$ die Gegenstandshöhe. Die Bildhöhe $h_i$ hat ein Zeichen, positiv über der Achse und negativ unten. Das Symbol $|h_i|$ bezeichnet die **Magnitude** der Bildhöhe, d.h. ihren Wert ohne Zeichen.

Die Formel stammt aus zwei Dreiecken. Das erste hat seine Eckpunkte am Loch, am Fuß und oben am Objekt, das zweite am Loch, am Fuß und oben am Bild. Die beiden Dreiecke sind rechts angeordnet und haben gleiche Winkel am Loch, da diese senkrecht gegenüberliegenden Winkel sind. Zwei Dreiecke mit den gleichen Winkeln werden **similar** genannt und haben entsprechende Seiten im Verhältnis. Die vertikalen Beine $|h_i|$ und $h_o$ sind daher im gleichen Verhältnis wie die horizontalen Beine $q$ und $p$. Die Oberseite des Objekts über der Achse reicht unterhalb der Achse auf dem Schirm, bei $I$.

In der Abbildung ist das Objekt mit seinem oberen Punkt bei $O$, $48\,\mathrm{cm}$ hoch und $120\,\mathrm{cm}$ aus dem Loch $F$, und der Schirm ist $30\,\mathrm{cm}$ aus dem Loch.
$$
|h_i|=h_o\cdot\frac{q}{p}=48\,\mathrm{cm}\cdot\frac{30}{120}=12\,\mathrm{cm}.
$$

::grafico{assi=0 linee="-120,0 30,0;-120,0 -120,48;30,-24 30,24" vettori="-120,48,30,-12" punti="-120,48,pieno,O;0,0,pieno,F;30,-12,pieno,I" xmin=-128.4 xmax=36 ymin=-24 ymax=52.8 titolo="Die Öffnung F trennt zwei ähnliche Dreiecke. Bei 48 cm Gegenstandshöhe beträgt die Bildgröße 12 cm."}
:::

:::esempio{titolo="Zwei Schirme vergleichen"}
Ein $40\,\mathrm{cm}$ großes Objekt ist $160\,\mathrm{cm}$ vom Loch entfernt. Mit $q=20\,\mathrm{cm}$ hat die Bildhöhe eine Magnitude
$$
|h_i|=40\,\mathrm{cm}\cdot\frac{20}{160}=5\,\mathrm{cm}.
$$
Durch Verschieben des Schirms auf $30\,\mathrm{cm}$ wird der Abstand $q$ mit $\dfrac{30}{20}=1{,}5$ multipliziert und die Höhe multipliziert mit der gleichen Zahl, also wird es $5\,\mathrm{cm}\cdot1{,}5=7{,}5\,\mathrm{cm}$. Die Ray-Geometrie bestimmt die Form des Bildes. Die **Schärfkeit**, also wie klar die Umrisse sind, hängt auch von der Größe des Lochs und den Grenzen des Modells ab.
:::

:::esempio{titolo="Der Schatten einer Scheibe"}
Eine Punktquelle $S$ leuchtet eine **opaque** Scheibe, die nicht durchgelassen wird, mit Durchmesser $4\,\mathrm{cm}$ in einem Abstand von $4\,\mathrm{cm}$. Ein Schirm parallel zur Scheibe ist $10\,\mathrm{cm}$ von $S$. Im Schnitt entlang der Achse der Scheibe, d. h. entlang der Geraden durch $S$ und der Mitte der Scheibe, passieren die Grenzstrahlen die beiden Scheibenränder in den Höhen $+2\,\mathrm{cm}$ und $-2\,\mathrm{cm}$ relativ zur Achse. Die Strahlen würden in geraden Geraden weiterlaufen und den Teil des Schirms markieren, den das Hindernis an der Beleuchtung verhindert.

Der Maßstabfaktor ist das Verhältnis zwischen der Quelle-Schirm- und der Quelle-Distanz, $\dfrac{10}{4}=2{,}5$. Der Schattendurchmesser ist daher
$$
4\,\mathrm{cm}\cdot\frac{10}{4}=10\,\mathrm{cm}.
$$
Beide Entfernungen im Verhältnis beginnen bei $S$. Der $6\,\mathrm{cm}$ von Scheibe zu Schirm beschreibt nur das letzte Segment der Strahlen.

::grafico{assi=0 uguale=1 linee="0,0 10,5;0,0 10,-5;4,-2 4,2;10,-5.5 10,5.5" segmenti="0,0,10,0" punti="0,0,pieno;4,2,pieno;4,-2,pieno;10,5,pieno;10,-5,pieno" etichette="-0.75,0.65,S;3.45,2.45,disco;8.35,5.55,schermo" xmin=-1.3 xmax=11.7 ymin=-6 ymax=6.3 titolo="Die Randstrahlen verlaufen durch die Scheibenränder. Der Schatten liegt auf dem Schirm zwischen den beiden Randstrahlen."}
:::

:::osservazione{titolo="Halbschatten und endliche Öffnung"}
Um festzustellen, ob ein Punkt auf dem Schirm beleuchtet wird, werden die geraden Geraden, die ihn an die verschiedenen Punkte der Quelle verbinden, gezeichnet. Wenn jede Linie das Hindernis durchquert, leuchtet kein Teil der Quelle den Punkt, der in vollem Schatten ist. Wenn nur einige Geraden das Hindernis überqueren, erhält der Punkt Licht von einem Teil der Quelle und ist in der Penumbra. Der Übergang vom Schatten in die beleuchtete Region ist breiter, wenn die Quelle, vom Hindernis gesehen, größer aussieht, d.h. wenn sie einen größeren Winkel unterwirft.

In einer Lochkamera gibt ein breiteres Loch mehr Strahlen vom gleichen Objektpunkt zu. Während sie durch verschiedene Teile der Öffnung passieren, erreichen sie leicht verschiedene Stellen auf dem Schirm. Dadurch entsteht ein kleiner Patch anstelle des idealen Bildpunktes, und das Bild ist weniger scharf. Mit einem sehr schmalen Loch wird Beugung statt spürbar und auch das Pflaster erweitert. Geometrische Optik beschreibt nur den ersten Effekt.
:::

## Reflexionsgesetz

:::teorema{#riflessione titolo="Winkel zum Lot"}
Die **Reflexion** ist das Phänomen, bei dem das Licht, das eine Oberfläche trifft, in die Mitte zurückkehrt, aus der es stammt. Der **-Punkt der Einwirkung** ist der Punkt, der vom Strahl getroffen wird. Die **normal** ist die Gerade, die senkrecht zur Oberfläche an der Einschlagstelle liegt, d. h., sie bildet einen rechten Winkel. Der Strahl, der ankommt, ist der **-Zufallsstrahl**, der, der verlässt, der **-reflektierte Strahl**.

- Der einfallende Strahl, der normale und der reflektierte Strahl sind **coplanar**, das heißt, sie liegen in der gleichen Ebene.
- Das **Einfallswinkel** $\theta_i$ ist der Winkel zwischen dem einfallenden Arm und dem normalen Zeigen in das einfallende Medium. Der griechische Buchstabe $\theta$ wird als "Theta" gelesen.
- Das **Spiegelwinkel** $\theta_r$ wird von der gleichen Normalität gemessen, auf der gegenüberliegenden Seite.

Das Gesetz der Reflexion besagt, dass die beiden Winkel gleich sind.

$$
\theta_r=\theta_i.
$$

Wenn der Winkel $\varphi$ (griechischer Buchstabe "phi") von der Oberfläche gemessen wird, wird der Winkel von der Normalität zuerst gefunden. Die Normale und die Oberfläche bilden einen rechten Winkel, so dass die beiden Winkel **komplementär** sind, das heißt, sie summieren sich auf $90^\circ$. Mit $\varphi=35^\circ$ erhalten Sie
$$
\theta_i=90^\circ-\varphi=90^\circ-35^\circ=55^\circ,
$$
so ist der reflektierte Winkel vom Normalen auch $55^\circ$. Der Winkel zwischen den beiden Strahlarmen im Medium über dem Spiegel ist $55^\circ+55^\circ=110^\circ$.

::grafico{assi=0 uguale=1 linee="-3.6,0 3.6,0;0.671705,0.470333 0.601103,0.557742 0.519214,0.634678 0.427577,0.699699 0.327911,0.751581 0.222089,0.789352 0.112097,0.812302 0.000000,0.820000;0.000000,0.820000 -0.112097,0.812302 -0.222089,0.789352 -0.327911,0.751581 -0.427577,0.699699 -0.519214,0.634678 -0.601103,0.557742 -0.671705,0.470333" segmenti="0,-0.4,0,3.5" vettori="-2.457456,1.720729,0,0;0,0,2.457456,1.720729" xmin=-4 xmax=4 ymin=-0.6 ymax=3.8 etichette="-2.1,3.4,incidente;2.1,3.4,riflesso;-0.822596,1.095205,55°;0.442596,1.095205,55°" titolo="Beide Winkel zum gestrichelt gezeichneten Lot betragen 55°."}
:::

:::osservazione{titolo="Öffnungswinkel zwischen den Strahlen und Ablenkung"}
In einem Diagramm verteilen sich die beiden Arme von $2\theta_i$, wenn beide vom Einfallspunkt aus nach außen verfolgt werden. Der einfallende Pfeil jedoch bewegt sich entlang seines Arms in Richtung zu diesem Punkt. Um die Ausbreitungsrichtungen zu vergleichen, wird einer der Arme umgekehrt. Die **Änderung in Richtung** ist der Winkel zwischen der Ausbreitungsrichtung vor und nach der Reflexion, d.h. zwischen den beiden Pfeilen, die bei einem gemeinsamen Ursprung platziert sind. Ein Arm reversiert die Öffnung durch den Winkel **zusätzlich**, d.h. den Winkel, der ihm zugibt, um $180^\circ$ zu geben, so dass die Richtungsänderung $180^\circ-2\theta_i$ beträgt. Bei $\theta_i=55^\circ$ ist die Öffnung $110^\circ$ und die Richtungsänderung $180^\circ-110^\circ=70^\circ$.

Bei **normaler Inzidenz** kommt der Strahl entlang der Normalen und $\theta_i=0^\circ$. Die Arme liegen entlang der gleichen Linie und die Ausbreitung kehrt sich um. In diesem Fall ist die Öffnung zwischen den Armen Null Grad, während die Änderung in Richtung $180^\circ$.
:::

:::esempio{titolo="Einen Spiegel bei festem einfallendem Strahl drehen"}
Ein Strahl schlägt einen Spiegel entlang der ursprünglichen Normale, so dass zunächst der reflektierte Strahl zurück auf der gleichen Linie reist. Der Spiegel wird in der Ebene der Strahlen um $15^\circ$ um den Einfallspunkt gedreht, und der Normale dreht sich um $15^\circ$. Der einfallende Arm bleibt fixiert, so dass er jetzt einen Winkel von $15^\circ$ mit dem neuen Normal bildet. Durch das Gesetz der Reflexion bildet der reflektierte Arm auch $15^\circ$ mit dem neuen Normalen. Der reflektierte Arm ist daher $15^\circ+15^\circ=30^\circ$ aus der anfänglichen reflektierten Richtung, die mit dem einfallenden Arm zusammenfiel.

Wenn der einfallende Strahl fixiert ist, erzeugt eine Rotation des Spiegels eine Rotation des reflektierten Strahls doppelt so groß, solange der Strahl weiterhin auf das reflektierende Gesicht trifft.

::grafico{assi=0 uguale=1 linee="-2.6,0 2.6,0;-2.5,-0.669873 2.5,0.669873" segmenti="0,0,-0.776457,2.897777" vettori="0,4.1,0,3.15;0,0,0,2.75;0,0,-1.65,2.857884" etichette="0.2,3.7,ingresso;0.15,2.3,prima;-2.55,2.8,nach;-1.02,2.64,n′" xmin=-3.1 xmax=3.2 ymin=-1.1 ymax=4.5 titolo="Das neue Lot n′ ist gestrichelt. Der ausgehende Strahl dreht sich um 30°."}
:::

:::osservazione{#ruggosita titolo="Spiegelnde und diffuse Reflexion"}
Eine Oberfläche ist **glatt**, wenn ihre Unregelmäßigkeiten viel kleiner sind als die Wellenlänge. Über einen kleinen Bereich einer glatten Oberfläche sind die Normale fast parallel. Ein paralleler Strahl, also ein Strahl mit der gleichen Richtung, trifft daher an jedem Punkt denselben Einfallswinkel und bleibt nach der Reflexion parallel. Dies ist **Spekularreflexion**.

Auf einer rauen Oberfläche, wie einem Blatt Papier oder einer Wand, hat jedes kleine Pflaster eine andere Normalität, die **lokale Normalität** genannt wird. Die reflektierten Strahlen verbreiten sich daher in viele Richtungen, und dies wird **diffuse Reflexion** genannt. Das Winkelgesetz gilt immer noch für jede Reflexion auf einem kleinen Patch, mit seiner lokalen Normalität.
:::

## Ebene Spiegel

:::teorema{#piano titolo="Lage des Bildes"}
Ein **Flachspiegel** ist eine flache reflektierende Oberfläche. Der Bildpunkt ist der **Spiegelpunkt** des Objekts in der Spiegelebene, das ist der Punkt auf der anderen Seite der Ebene, auf derselben senkrecht zur Ebene und in derselben Entfernung. Wenn das Objekt in der Entfernung $p$ vor dem Spiegel ist, ist das Bild in der Entfernung $p$ hinter, mit der gleichen Höhe und aufrechter Ausrichtung. Objekt und Bild sind durch $p+p=2p$ getrennt.

Die Symmetrie ändert nur den Abstand zur Ebene. Wenn sich das Objekt um $0{,}3\,\mathrm m$ nach oben bewegt, parallel zum Spiegel, dann bewegt sich auch das Bild um $0{,}3\,\mathrm m$ nach oben.

Die beobachteten Strahlen bleiben vor der Ebene. Wenn sie rückwärts verlängert wird, das über den Spiegel hinaus fortgesetzt wird, scheinen sie vom Bildpunkt zu kommen. Ein Bild, das aus rückwärts liegenden Erweiterungen gewonnen wird, wird **virtual** genannt. Ein Schirm hinter dem Spiegel erhält den dem Bildpunkt entsprechenden physischen Strahl nicht, da das Licht nicht durch den Spiegel geht.

In der Figur verlässt ein Strahl das Objekt $O$, reflektiert und erreicht das Auge $E$.

::grafico{assi=0 linee="-1.3,0 1.7,0;0,-0.4 0,0.6" segmenti="-1,0,-1,0.35;0,0.15,-1,0.35" vettori="1,0,1,0.35;1,0.35,0,0.15;0,0.15,1.48,-0.146" punti="-1,0.35,vuoto,I;1,0.35,pieno,O;1.48,-0.146,pieno,E" xmin=-1.43 xmax=1.86 ymin=-0.51 ymax=0.7 titolo="O und I sind jeweils 1 m von der Ebene entfernt. Die gestrichelte Strecke verlängert den Strahl in Richtung I."}
:::

:::esempio{titolo="Auswirkung einer Verschiebung des Gegenstands"}
Ein Objekt von $0{,}80\,\mathrm m$ aus dem Boden nähert sich $0{,}15\,\mathrm m$. Der neue Abstand von der Ebene ist $0{,}80\,\mathrm m-0{,}15\,\mathrm m=0{,}65\,\mathrm m$. Das Bild bleibt in der gleichen Entfernung von der Ebene des Objekts, dann geht es in Richtung der Ebene auf der anderen Seite von $0{,}15\,\mathrm m$. Die Objekt-Bild-Distanz fällt von $2\cdot0{,}80\,\mathrm m=1{,}60\,\mathrm m$ auf $2\cdot0{,}65\,\mathrm m=1{,}30\,\mathrm m$. Die Änderung ist $1{,}60\,\mathrm m-1{,}30\,\mathrm m=0{,}30\,\mathrm m$, das Doppelte der Objektverschiebung.
:::

:::esempio{titolo="Wie hoch muss der Spiegel sein?"}
Eine hohe Person $1{,}70\,\mathrm m$ steht vor einem vertikalen Spiegel und hat die Augen in Höhe von $1{,}60\,\mathrm m$, das heißt $1{,}60\,\mathrm m$ vom Boden. Ihre Augen, die Kopf- und die Füße sind ebenso weit von der Ebene entfernt. Um zu finden, wo ein Strahl von den Füßen in Richtung des Auges reflektiert, wird das Auge mit dem Bild des Fußes verbunden. Der Teil hinter der Ebene ist die Verlängerung des reflektierten Strahls. Das Auge und das Bild des Fußes sind auf den gegenüberliegenden Seiten der Ebene in gleicher Entfernung, so dass die Linie, die sie verbindet, die Ebene auf halbem Wege zwischen ihren Höhen überquert.
$$
\frac{0\,\mathrm m+1{,}60\,\mathrm m}{2}=0{,}80\,\mathrm m.
$$
An der Spitze des Kopfes, auf $1{,}70\,\mathrm m$, wird man genauso denken.
$$
\frac{1{,}70\,\mathrm m+1{,}60\,\mathrm m}{2}=1{,}65\,\mathrm m.
$$

Ein Reflektierendes Merkmal aus $0{,}80$ zu $1{,}65\,\mathrm m$ Es reicht, um die ganze Figur in dieser Geometrie zu zeigen. Die Mindesthöhe beträgt $1{,}65\,\mathrm m-0{,}80\,\mathrm m=0{,}85\,\mathrm m$, d. h. die Hälfte der Höhe der Person. Das Wegziehen ohne eine veränderte Haltung bewahrt die Höhen der Reflexionspunkte, denn die Ebene liegt noch auf halbem Weg zwischen Auge und Bild. Ein zu hoher Spiegel kann die Füße immer noch aus dem Blick lassen.

::grafico{assi=0 uguale=1 linee="-1.5,0 -1.5,1.7;1.5,0 1.5,1.7;0,0.8 0,1.65" segmenti="-1.5,0,0,0.8;-1.5,1.7,0,1.65" vettori="1.5,0,0,0.8;0,0.8,1.5,1.6;1.5,1.7,0,1.65;0,1.65,1.5,1.6" punti="0,0.8,pieno;0,1.65,pieno;1.5,1.6,pieno" etichette="1.59,1.48,E;-0.66,0.72,0,80 m;-0.67,1.78,1,65 m" xmin=-1.9 xmax=2 ymin=-0.2 ymax=2.1 titolo="E ist das Auge. Die beiden Schnittpunkte auf der Ebene begrenzen den kleinsten erforderlichen Spiegelabschnitt."}
:::

## Sphärische Spiegel

:::definizione{#fuoco titolo="Hauptachse und Brennpunkt"}
Ein **Sphärisches Spiegel** ist ein Teil einer Kugeloberfläche, wie eine Haube eines Balls.

- Das **Zentrum der Krümmung** $C$ ist das Zentrum der Kugel.
- Der **radius der Krümmung** ist der Radius der Kugel. Der Wert $R$ ist seine Größe.
- Der **vertex** ist der Mittelpunkt des Spiegels.
- Die **Hauptachse** ist die Gerade, die den Gipfel und die Warpmitte durchquert.

In einem **Konkave** Spiegel ist die reflektierende Seite die innere, wie die Innenseite eines Löffels ausgehöhlte Seite. Strahlen nahe der Achse und zunächst parallel zu ihr konvergieren nach der Reflexion, das heißt, sie kommen zusammen, bis sie sich treffen, an einem Punkt auf der Achse genannt **fokus** $F$. Dieser Fokus ist **real**, weil das Licht tatsächlich durch ihn hindurchgeht.

In einem **konvex** Spiegel ist die reflektierende Seite die äußere, prallende Seite wie die Rückseite eines Löffels. Nach der Reflexion, Strahlen parallel zur Achse auseinander, das heißt, sie auseinander verteilt. Ihre hinteren Verlängerungen hinter dem Spiegel treffen sich bei einem **virtuellen** Fokus.

Die **fokale Länge** $f$ ist der Abstand des Fokus vom Scheitelpunkt. Das Symbol $\simeq$ wird "etwa gleich" gelesen.

$$
|f|\simeq\frac{R}{2}.
$$

Die Konvention ist $f>0$ für den realen Fokus eines konkaven Spiegels und $f<0$ für den virtuellen Fokus eines konvexen Spiegels. Ein konkaven Spiegel mit $R=30\,\mathrm{cm}$ hat daher $f\simeq15\,\mathrm{cm}$. Der Fokus liegt auf halbem Weg zwischen dem Scheitel und dem Zentrum der Krümmung. Die **fokale Ebene** ist die Ebene senkrecht zur Achse durch den Fokus, und ein dort platzierter Schirm erhält den Treffpunkt eines Strahls parallel zur Achse.

Die Näherung ist **paraxial**, weil sie auf Strahlen innerhalb einer kleinen Öffnung um die Achse, das heißt Strahlen in der Nähe der Achse und nur leicht geneigt zu ihr gilt. Strahle weit von der Achse schlagen Teile des Spiegels mit einer anderen Neigung und können die Achse an anderen Punkten als dem Fokus überqueren.
:::

:::osservazione{titolo="Zwei Strahlen für eine Konstruktion wählen"}
Um das Bild der Oberseite eines Objekts zu lokalisieren, können zwei Strahlen vom gleichen Ausgangspunkt verwendet werden. Für einen konkaven Spiegel sind drei Strahlen leicht zu konstruieren.

- Ein Strahl parallel zur Achse kehrt durch den Fokus zurück.
- Ein Strahl, der auf die Mitte der Krümmung gerichtet ist, kehrt auf derselben Linie zurück. Die Gerade verläuft durch die Mitte der Kugel, also ist sie die lokale Normalität am Punkt, der getroffen wird, und der Einfallswinkel ist Null.
- Ein auf den Vertex gerichteter Strahl reflektiert symmetrisch um die Achse, weil am Vertex der Normale mit der Achse zusammenfällt. Es funktioniert auch, wenn das Zentrum der Krümmung von der Seite liegen würde.

Zwei Strahlen genügen im paraxialen Modell. Ihre Schnittstelle oder die ihrer rückwärts liegenden Erweiterungen verleiht dem Bild eine Höhe. Jeder Teil des Spiegels empfängt Strahlen von allen Punkten des Objekts, so dass die Hälfte des Spiegels das Bild vollständig lässt und nur macht es weniger Licht empfangen.
:::

## Spiegelgleichung und Vergrößerung

::::teorema{#equazione titolo="Das Bild bestimmen"}
Im paraxialen Modell werden signierte Entfernungen verwendet, gemessen vom Scheitelpunkt.

- $p$ ist die Objektdistanz vom Wirbel. Ein echtes Objekt vor dem Spiegel hat $p>0$.
- $q$ ist die vorzeichenbehaftete Bildweite. Es ist positiv für ein **reales** Bild, das sich vor dem Spiegel bildet, wo die Strahlen tatsächlich aufeinandertreffen, und negativ für ein virtuelles Bild hinter dem Spiegel.
- $f$ ist die Brennweite, positiv für einen konkaven Spiegel und negativ für einen konvexen.
- Die **transversale Vergrößerung** $M$ ist das signierte Verhältnis von Bildhöhe zu Gegenstandshöhe, $M=\dfrac{h_i}{h_o}$. Wenn $M<0$ das Bild invertiert ist, wenn $M>0$ es **aufrecht** ist, ist das wie das Objekt orientiert. Wenn die Größe von $M$ größer als $1$ ist, wird das Bild vergrößert, wenn es weniger als $1$ ist, wird es reduziert.

$$
\frac1f=\frac1p+\frac1q,\qquad q=\frac{fp}{p-f},\qquad M=-\frac qp.
$$

Die erste Gleichheit ist die **Spiegelgleichung**. Die zweite wird aus der ersten durch die Isolierung $\dfrac1q$ und mit einem gemeinsamen Nenner erhalten.
$$
\frac1q=\frac1f-\frac1p=\frac{p-f}{fp},\qquad\text{also}\qquad q=\frac{fp}{p-f}.
$$

Für einen konkaven Spiegel mit $p>f$ ist der Nenner $p-f$ positiv und $q>0$, so dass das Bild real ist. Da $p$ und $q$ positiv sind, $M<0$ und das Bild ist invertiert. Wenn $p=f$, der Nenner Null ist und die Formel gibt keinen Wert von $q$. Reflektierte Strahlen lassen parallel und es gibt kein Bild in einer endlichen Entfernung. Wenn $0<p<f$, der Nenner negativ ist, so $q<0$ und $M>0$, und das Bild ist virtuell und aufrecht. Für einen konvexen Spiegel mit einem realen Objekt ist der Zähler $fp$ negativ und der Nenner $p-f=p+|f|$ positiv, also $q<0$ und $M>0$. $|q|=\dfrac{|f|}{p+|f|}\cdot p$ ist außerdem weniger als $p$, also $0<M<1$.

:::dimostrazione
Der Vertex wird am Ursprung platziert, mit der Koordinaten $x$ entlang der Achse, positiv vor dem Spiegel, und der Höhe $y$ senkrecht zur Achse. Der Gipfel des Objekts befindet sich an der $(p;h_o)$-Koordinatenstelle.

Ein Strahl vom Objekt oben trifft den Scheitelpunkt. Am Scheitelpunkt ist die Normale die Achse, so dass der reflektierte Strahl symmetrisch um die Achse ist und seine Gerade mit Steigung $-\dfrac{h_o}{p}$ durch den Ursprung geht. Seine Gleichung ist $y=-\dfrac{h_o}{p}\,x$.

In der paraxialen Darstellung erreicht ein parallel zur Achse verlaufender Radius die Höhenebene in Höhe von $h_o$ und seine gerade Reflexion geht durch das Feuer $(f;0)$. Diese Gerade geht durch $(0;h_o)$ und $(f;0)$, also hat sie Gleichung $y=h_o\left(1-\dfrac{x}{f}\right)$.

Die Oberseite des Bildes ist der Treffpunkt der beiden Geraden, die bei $x=q$ liegt. Die Berechnung der $y$ Werte bei $x=q$ ergibt $-\dfrac{h_o}{p}\,q=h_o\left(1-\dfrac{q}{f}\right)$, und die Verteilung durch $h_o$ ergibt
$$
-\frac{q}{p}=1-\frac{q}{f}.
$$
Die Trennung beider Seiten durch $q$ ergibt $-\dfrac1p=\dfrac1q-\dfrac1f$ und die Zugabe von $\dfrac1f+\dfrac1p$ zu beiden Seiten ergibt die gegenseitige Gleichung $\dfrac1f=\dfrac1p+\dfrac1q$. Die Höhe des Bildoberteils ist $h_i=-\dfrac{h_o}{p}\,q$, also $M=\dfrac{h_i}{h_o}=-\dfrac{q}{p}$. Für ein virtuelles Bild werden die rückwärtsliegenden Erweiterungen der beiden Zeilen gleichgesetzt.
:::
::::

:::esempio{titolo="Ein reelles und ein virtuelles Bild"}
Sowohl $f=8\,\mathrm{cm}$ als auch $p=24\,\mathrm{cm}$.
$$
q=\frac{8\cdot24}{24-8}\,\mathrm{cm}=\frac{192}{16}\,\mathrm{cm}=12\,\mathrm{cm},\qquad M=-\frac{12}{24}=-0{,}50.
$$
Das Vorzeichen $q$ ist positiv, so dass das Bild real ist. Das Vorzeichen von $M$ ist negativ und sein Modul ist $0{,}50$, so dass das Bild umgedreht ist und die Hälfte des Objekts hoch ist.

Mit $f=-8\,\mathrm{cm}$ und demselben Objekt erhält man stattdessen
$$
q=\frac{(-8)\cdot24}{24-(-8)}\,\mathrm{cm}=\frac{-192}{32}\,\mathrm{cm}=-6\,\mathrm{cm},\qquad M=-\frac{-6}{24}=0{,}25.
$$
Das Bild ist hinter dem Spiegel, aufrecht und reduziert.

Die Grafik zeigt den konkaven Fall.

::grafico{assi=0 linee="-1.846154,0 25.846154,0;0,-6.24 0,6.24" vettori="24,0,24,4.8;24,4.8,0,4.8;24,4.8,0,0;0,4.8,12,-2.4;0,0,12,-2.4;12,0,12,-2.4" punti="8,0,pieno,F;12,-2.4,pieno,I;24,4.8,pieno,O" xmin=-3.692308 xmax=27.692308 ymin=-6.864 ymax=6.864 titolo="Beim Hohlspiegel entsteht I am Schnittpunkt der Strahlen vor dem Spiegel. Die senkrechten Strecken stellen die Höhen dar."}
:::

:::esempio{titolo="Ein Hohlspiegel im Nahbereich"}
Ein konkaver Spiegel hat $f=10\,\mathrm{cm}$ und das Objekt ist bei $p=6\,\mathrm{cm}$. Der Nenner ist $p-f=6\,\mathrm{cm}-10\,\mathrm{cm}=-4\,\mathrm{cm}$, also gibt die Gleichung
$$
q=\frac{10\cdot6}{-4}\,\mathrm{cm}=-15\,\mathrm{cm},\qquad M=-\frac{-15}{6}=+2{,}5.
$$
Für ein $2\,\mathrm{cm}$ großes Objekt erscheint das Bild $2{,}5\cdot2\,\mathrm{cm}=5\,\mathrm{cm}$ hoch. Die reflektierten Strahlen gehen auseinander, und nur ihre Erweiterungen hinter der Ebene treffen sich im Diagramm, an der Stelle $I$. Eine positive Brennweite allein bestimmt daher nicht, ob das Bild real ist. Die Position des Objekts im Verhältnis zum Fokus spielt auch eine Rolle.

::grafico{assi=0 linee="-18,0 18,0;0,-4 0,6;6,0 6,2" vettori="6,2,0,2;6,2,0,0;0,2,16,-1.2;0,0,16,-5.333333" segmenti="0,2,-15,5;0,0,-15,5;-15,0,-15,5" punti="6,2,pieno,O;10,0,pieno,F;-15,5,vuoto,I" xmin=-19 xmax=19 ymin=-6 ymax=7 titolo="Liegt der Gegenstand innerhalb der Brennweite, schneiden sich die gestrichelten Verlängerungen in I hinter dem Spiegel."}
:::

:::osservazione{titolo="Lage und Orientierung in den verschiedenen Fällen"}
Die Tabelle nimmt ein reales Objekt mit $p>0$ an. Für einen konkaven Spiegel ist das Zentrum der Krümmung $2f$ vom Scheitel, weil $R\simeq2f$.

| Gegenstand | Bildposition | Höhe und Ausrichtung |
|---|---|---|
| $p>2f$ | Real zwischen Feuer und Zentrum | Umgedreht und verringert |
| $p=2f$ | Real in der Mitte | Drehung und gleich hohe |
| $f<p<2f$ | Real über dem Zentrum | Umgedreht und vergrößert |
| $p=f$ | Parallelstrahl | Keine Bilder fertig |
| $0<p<f$ | Virtuelles Bild hinter dem Spiegel | Gerade und vergrößert |
| Konv., alle $p>0$ | Virtuelles zwischen Gipfel und Feuer | Recht und eingeschränkt |

Für einen konkaven Spiegel kann die Formel für $q$ durch Hinzufügen und Subtrahieren von $f$ im Zähler umgeschrieben werden.
$$
q=\frac{fp}{p-f}=\frac{f(p-f)+f^2}{p-f}=f+\frac{f^2}{p-f}.
$$
Diese Form zeigt, warum sich das Bild schnell bewegt, wenn das Objekt nahe am Fokus liegt. Eine kleine Änderung in $p$ erzeugt eine große Veränderung in der zweiten Amtszeit, weil sein Nenner $p-f$ klein ist. Für ein sehr entferntes Objekt wird dieser Begriff vernachlässigbar und das Bild nähert sich dem Fokus.

Die Grafik verwendet die dimensionslosen Variablen $\dfrac{p}{f}$ und $\dfrac{q}{f}$, so dass sie auf jede positive Brennweite innerhalb des paraxialen Modells zutrifft. Die gestrichelten Geraden sind **asymptotes**, das heißt Geraden, die sich immer näher an die Kurve heranrücken, ohne sie zu berühren. Die vertikale Asymptote $\dfrac{p}{f}=1$ entspricht dem Objekt am Fokus, der horizontale $\dfrac{q}{f}=1$ dem Bild am Fokus. Der Punkt $C$ ist der Fall $p=q=2f$, mit Objekt und Bild in der Mitte der Krümmung.

::grafico{f="1+1/(x-1)" asintoti="x=1;y=1" punti="0.5,-1,pieno;2,2,pieno,C;3,1.5,pieno" xmin=0 xmax=4.35 ymin=-4 ymax=5 nomi="p/f,q/f" titolo="Auf dem Ast mit p/f kleiner als 1 ist q negativ. Bei großer Gegenstandsweite nähert sich das Bild dem Brennpunkt."}
:::

:::osservazione{#controllo-specchi titolo="Vorzeichen anhand der Strahlen überprüfen"}
In einem konvexe Spiegel scheidet die reflektierte Linie eines zunächst parallel verlaufenden Strahls so aus, als ob er aus dem Fokus hinter dem Spiegel käme. Im Diagramm werden die beiden reflektierten Geraden nach hinten zum Bildpunkt $I$ verlängert. In der Abbildung $f=-8\,\mathrm{cm}$ und $p=24\,\mathrm{cm}$ ergibt die Gleichung $q=-6\,\mathrm{cm}$. Das Ergebnis $q<0$ stimmt mit dieser Konstruktion überein, denn $I$ liegt hinter dem Spiegel.

::grafico{assi=0 linee="-10.461538,0 26.461538,0;0,-15.6 0,15.6" vettori="24,0,24,4.8;24,4.8,0,4.8;24,4.8,0,0;0,4.8,12,12;0,0,12,-2.4" segmenti="0,4.8,-6,1.2;0,0,-6,1.2;-6,0,-6,1.2" punti="-8,0,pieno,F;-6,1.2,vuoto,I;24,4.8,pieno,O" xmin=-12.923077 xmax=28.923077 ymin=-17.16 ymax=17.16 titolo="Beim Wölbspiegel schneiden sich die gestrichelten Verlängerungen hinter der Scheitelebene."}
:::
