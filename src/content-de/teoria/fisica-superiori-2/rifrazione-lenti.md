---
titolo: "Brechung und Linsen"
sommario: "Brechungsindex, Snelliussches Brechungsgesetz, Totalreflexion, Abbildung durch dünne Linsen und Brechkraft."
---

## Brechungsindex

:::definizione{#indice titolo="Lichtgeschwindigkeit in einem Medium"}
Ein **Medium** ist ein Stoff, in dem sich Licht ausbreitet, zum Beispiel Luft, Wasser oder Glas. Ist das Medium **durchsichtig**, kann das Licht es durchqueren. Im Vakuum beträgt die Lichtgeschwindigkeit $c=3{,}0\cdot10^8\,\mathrm{m/s}$, also dreihundert Millionen Meter pro Sekunde. In einem durchsichtigen Medium breitet sich Licht mit einer geringeren Geschwindigkeit $v$ aus.

Der **refraktive Index** $n$ eines Mediums ist das Verhältnis der Lichtgeschwindigkeit im Vakuum $c$ zur Geschwindigkeit $v$, bei der Licht im Medium voranschreitet (auch Phasengeschwindigkeit genannt). Das Verhältnis wird für Licht einer festen Frequenz berechnet.

$$
n=\frac{c}{v},\qquad v=\frac{c}{n}.
$$

Die zweite Formel folgt aus der ersten, indem beide Seiten mit $v$ multipliziert und durch $n$ geteilt werden. Der Index ist **dimensionslos**, das heißt eine reine Zahl, weil $c$ und $v$ in Metern pro Sekunde liegen und die Einheit im Verhältnis absagt. Die hier behandelten gewöhnlichen transparenten Materialien haben $n>1$, so dass Licht in ihnen langsamer als im Vakuum reist. $n=2$ bedeutet zum Beispiel, dass das Licht im Medium mit der Hälfte der Geschwindigkeit im Vakuum geht.

Die **Frequenz**$\nu$ (griechischer Buchstabe*nu*) ist die Anzahl der Schwingungen der Welle in einer Sekunde und wird in Hertz gemessen ($1\,\mathrm{Hz}$ ist eine Schwingung pro Sekunde). Die **Wellenlänge**$\lambda$ (griechischer Buchstabe*lambda*) ist die Entfernung, die die Welle während einer einzigen Schwingung bewegt, also $\lambda=\dfrac{v}{\nu}$. Für das Licht wird es in Nanometern gemessen: $1\,\mathrm{nm}=10^{-9}\,\mathrm m$, ein Milliardstel Meter.

Wenn Licht eine stationäre Oberfläche durchquert, die zwei Medien trennt, bleibt die Frequenz $\nu$ gleich. Der Grund ist, dass die ankommende Welle und die anhaltende Welle an den Punkten der Oberfläche zusammen schwingen, so dass sie die gleiche Anzahl von Schwingungen pro Sekunde vervollständigen. Die Wellenlänge dagegen ändert sich. Wenn es $\lambda_0=\dfrac{c}{\nu}$ im Vakuum ist (das Subskript $0$ bezeichnet Vakuum), ist es im Medium

$$
\lambda=\frac{v}{\nu}=\frac{c}{n\,\nu}=\frac{\lambda_0}{n}.
$$

Das Licht einer einzigen Frequenz, also einer einzigen Farbe, wird **monochromatisch** genannt. Der Index eines Materials kann von der Frequenz abhängen: z.B. hat ein Glas einen Index für rotes Licht und ein anderes, etwas größer, für violettes Licht. Ein Material mit dieser Eigenschaft wird **dispersiv** genannt. Aus diesem Grund gilt ein angegebener Index für das im Text angegebene Licht. Wenn eine Übung keinen Wert für Luft gibt, wird $n=1$ verwendet, weil Licht in der Luft langsamer ist als im Vakuum nur drei Teile in zehntausend.
:::

:::esempio{titolo="Von der Geschwindigkeit zur Wellenlänge"}
In einem Glas mit $n=1{,}50$ und mit $c=3{,}0\cdot10^8\,\mathrm{m/s}$

$$
v=\frac{3{,}0\cdot10^8}{1{,}50}\,\mathrm{m/s}=2{,}0\cdot10^8\,\mathrm{m/s}.
$$

Eine Wellenlänge im Vakuum von $600\,\mathrm{nm}$ wird zu $\dfrac{600}{1{,}50}\,\mathrm{nm}=400\,\mathrm{nm}$. Das Wellenlängenverhältnis ist das gleiche wie das Geschwindigkeitsverhältnis, da die Anzahl der Schwingungen pro Sekunde unverändert ist. Die Grafik zeigt $\lambda=\dfrac{600}{n}$ in Nanometern: für $n=1$ (das Vakuum) ist $600$ zu $n=1{,}5$ ist $400$, für $n=2$ ist $300$.

::grafico{f="600/x" punti="1,600,pieno;1.5,400,pieno;2,300,pieno" xmin=0.9 xmax=2.35 ymin=0 ymax=695 nomi="n,λ (nm)" titolo="Bei gegebener Frequenz entspricht ein größerer Brechungsindex einer kleineren Wellenlänge."}
:::

:::esempio{#tempo-in-piu-mezzi titolo="Licht in zwei aufeinanderfolgenden Materialien"}
Betrachten Sie dasselbe Licht mit einer Vakuum-Wellenlänge von $600\,\mathrm{nm}$. In jedem Medium wird die Geschwindigkeit im Vakuum durch $n$ geteilt, um die Geschwindigkeit im Medium zu erhalten. Die Frequenz bleibt gleich, die Wellenlänge wird durch die gleiche Zahl geteilt. Die beiden Größen folgen daher der gleichen Reihenfolge, und in dem Medium, in dem die Geschwindigkeit niedriger ist, ist die Wellenlänge auch kürzer.

| Mittel | Geschwindigkeit ($10^8\,\mathrm{m/s}$) | Wellenlänge (nm) |
| --- | --- | --- |
| Leer | $3{,}0$ | $600$ |
| A, $n=1{,}20$ | $2{,}5$ | $500$ |
| B, $n=1{,}50$ | $2{,}0$ | $400$ |

Ein **Impuls** ist ein kurzer Lichtblitz. Ein Puls bewegt sich durch $30\,\mathrm{cm}$ Material A und dann $30\,\mathrm{cm}$ Material B, wobei er bei **normaler Einwirkung**, das ist senkrecht zu den Oberflächen, eintritt. Wenn die Medien schwach dispergieren, wird $\dfrac{c}{n}$ auch als Pulsgeschwindigkeit verwendet. Die Zeit für jedes Segment ist die Länge geteilt durch die Geschwindigkeit:

$$
t_A=\frac{0{,}30\,\mathrm m}{2{,}5\cdot10^8\,\mathrm{m/s}}=1{,}2\cdot10^{-9}\,\mathrm s=1{,}2\,\mathrm{ns},\qquad
t_B=\frac{0{,}30\,\mathrm m}{2{,}0\cdot10^8\,\mathrm{m/s}}=1{,}5\,\mathrm{ns}.
$$

Eine Nanosekunde ($\mathrm{ns}$) ist eine Milliardstelsekunde. Die Gesamtzeit beträgt also $1{,}2+1{,}5=2{,}7\,\mathrm{ns}$. Im Vakuum würden für die gleiche Gesamtlänge wie $0{,}60\,\mathrm m$ $\dfrac{0{,}60}{3{,}0\cdot10^8}\,\mathrm s=2{,}0\,\mathrm{ns}$ benötigt. Die Verzögerung von $0{,}7\,\mathrm{ns}$ ist die Summe der Verspätungen der beiden Strecken, $0{,}2\,\mathrm{ns}$ in A und $0{,}5\,\mathrm{ns}$ in B. Die mittlere Geschwindigkeit wird erreicht, indem man den gesamten Weg durch die Gesamtzeit, d. h. $\dfrac{0{,}60\,\mathrm m}{2{,}7\cdot10^{-9}\,\mathrm s}\simeq2{,}2\cdot10^8\,\mathrm{m/s}$, teilt. Das Ergebnis unterscheidet sich vom Mittelwert der beiden Geschwindigkeiten, da Licht mehr Zeit im langsameren Segment verbringt.

::grafico{linee="0,0 30,1.2 60,2.7" segmenti="0,0,60,2" punti="30,1.2,pieno,A;60,2.7,pieno,B" xmin=0 xmax=65 ymin=0 ymax=3.6 nomi="cammino (cm),tempo (ns)" titolo="Der Abschnitt im Medium B ist steiler. Die gestrichelte Linie zeigt die Zeit für denselben Weg im Vakuum."}
:::

## Snelliussches Brechungsgesetz

:::teorema{#snell titolo="Die Winkel bei der Brechung"}
Die **Reflexion** ist der Richtungswechsel eines Lichtstrahls, wenn er von einem Medium in das andere wechselt. Ein Medium ist **einheitlich**, wenn es an jedem Punkt die gleichen Eigenschaften hat. Die Oberfläche, die zwei Medien trennt, wird **Schnittstelle** genannt. Die **normale** ist die senkrecht zur Schnittstelle verlaufende Linie an der Stelle, an der der Strahl eintrifft.

Winkel werden vom Normalen gemessen. $\theta_1$ (griechischer Buchstabe *theta*) sei der Winkel zwischen dem ankommenden Strahl, den einfallenden Strahl genannt, und dem normalen im ersten Medium, und $\theta_2$ der Winkel zwischen dem fortdauernden Strahl, den gebrochenen oder übertragenen Strahl, und dem normalen im zweiten Medium. Wenn sich ein übertragener Strahl im zweiten Medium vermehrt, gilt **Snells Gesetz**:

$$
n_1\sin\theta_1=n_2\sin\theta_2.
$$

Um $\theta_2$ zu finden, sind beide Seiten durch $n_2$ geteilt, also $\sin\theta_2=\dfrac{n_1}{n_2}\sin\theta_1$. Dann sucht man mit diesem Sinus nach dem Winkel zwischen $0^\circ$ und $90^\circ$. Dieser Winkel wird als **inverse Sinus** (Arcsine) der Zahl bezeichnet, und auf einem auf Grad eingestellten Rechner wird er mit der $\sin^{-1}$ Taste erreicht.

Zwischen $0^\circ$ und $90^\circ$ steigt der Sinus mit dem Winkel. Wenn $n_2>n_1$, der Bruch $\dfrac{n_1}{n_2}$ kleiner als eins ist, so $\sin\theta_2<\sin\theta_1$ und $\theta_2<\theta_1$, das heißt, der Strahl biegt sich in Richtung zur Normalität. Bei normaler Inzidenz, das heißt $\theta_1=0^\circ$, $\sin\theta_2=0$ und $\theta_2=0^\circ$. Der Strahl geht also weiter entlang der Normale, obwohl Geschwindigkeit und Wellenlänge sich ändern.
:::

:::esempio{titolo="Von Luft in Glas"}
Für $n_1=1{,}00$, $n_2=1{,}50$ und $\theta_1=30^\circ$ ist es $\sin30^\circ=0{,}50$, also

$$
\sin\theta_2=\frac{1{,}00}{1{,}50}\cdot0{,}50=\frac{1}{3}.
$$

Der Bogen von $\dfrac{1}{3}$ ist etwa $19{,}5^\circ$ wert. Der Winkel liegt wie erwartet unter $30^\circ$, da Glas einen höheren Index als Luft hat. Der Radius von $30^\circ-19{,}5^\circ=10{,}5^\circ$ ist von der Richtung ab, in die er einstieg. Wenn die beiden Medien ausgetauscht und der Strahl umgekehrt würde, würde dieselbe Gleichheit von rechts nach links gelesen $30^\circ$ wieder geben, so dass der ursprüngliche Strahl wiedergefunden würde. In der Abbildung ist die horizontale Linie die Schnittstelle, die vertikale Linie die normale, Luft ($n_1$) ist über und Glas ($n_2$) unten.

::grafico{assi=0 uguale=1 linee="-3.4,0 3.4,0" segmenti="0,-3.05,0,3.05" vettori="-1.4,2.424871,0,0;0,0,0.933333,-2.639865" xmin=-3.8 xmax=3.8 ymin=-3.2 ymax=3.2 etichette="-2.4,2.6,n₁;2.4,-2.6,n₂" titolo="In Luft bildet der Strahl mit dem Lot einen Winkel von 30°, in Glas etwa 19,5°."}
:::

:::esempio{#angolo-dalla-superficie titolo="Welcher Winkel geht in das Gesetz ein?"}
Das **gongionometer** ist das Instrument, das die Winkel misst. Auf einer optischen Bank kann ein Protraktor entlang der Oberfläche verlegt werden. Seine Ablesung ist dann der Winkel $\varphi$ (griechischer Buchstabe *phi*) zwischen dem Strahl und der Oberfläche. Da die Normale senkrecht zur Oberfläche ist, bilden die beiden Winkel zusammen $90^\circ$, also wird $\theta_1=90^\circ-\varphi$ vor der Anwendung des Snell-Gesetzes berechnet. Wenn $\varphi=30^\circ$, der Winkel in der Gesetzgebung zu verwenden ist $60^\circ$.

Es wird für Luft $n_1=1{,}00$ und für Glas $n_2=1{,}50$. Da $\sin60^\circ=\dfrac{\sqrt3}{2}$, das Gesetz gibt

$$
\sin\theta_2=\frac{1{,}00}{1{,}50}\cdot\frac{\sqrt3}{2}=\frac{\sqrt3}{3}\simeq0{,}577,
$$

$\theta_2\simeq35{,}3^\circ$.

Durch die Verwendung der $30^\circ$ Betten auf dem Gonionometer würden Sie etwa $19{,}5^\circ$ verdienen. Beide Ergebnisse sind kleiner als der in das Gesetz gesetzte Winkel, so dass die Prüfung "in Glas geht der Strahl sich in Richtung der Normalität" nicht den Fehler zeigt. Der Fehler wird vermieden, indem vor der Berechnung festgestellt wird, ob der gelesene Winkel von der Oberfläche oder vom Normalen gemessen wird. In der Abbildung wird der $60^\circ$ Bogen vom Normalen und der $30^\circ$ Bogen von der Oberfläche gemessen.

::grafico{assi=0 uguale=1 linee="-3.5,0 3.5,0" segmenti="0,-3.05,0,3.05" curve="0.85*cos(t),0.85*sin(t),1.5707963,2.6179939;1.25*cos(t),1.25*sin(t),2.6179939,3.1415927" vettori="-2.424871,1.4,0,0;0,0,1.616581,-2.28619" etichette="-0.93,1.14,60°;-1.76,0.32,30°;1.86,-1.18,35,3°" xmin=-3.8 xmax=3.8 ymin=-3.2 ymax=3.2 titolo="Der einfallende Strahl bildet mit dem Lot einen Winkel von 60° und mit der Oberfläche 30°. Im Glas beträgt der Brechungswinkel zum Lot etwa 35,3°."}
:::

:::osservazione{#lastra titolo="Eintritt in eine Platte und Austritt aus ihr"}
Eine **parallele Schicht** ist ein durchsichtiger Block, z. B. aus Glas, mit den beiden parallelen Seiten. Die beiden Flächen haben daher parallele Normale, und der Winkel des inneren Strahls mit dem Normalen ist bei beiden Flächen gleich. Wenn das gleiche Medium außerhalb beider Seiten liegt, z. B. Luft mit dem Index $n$, und die Brammen hat den Index $n_L$, Snell's Gesetz geschrieben auf den beiden Seiten gibt

$$
n\sin\theta_1=n_L\sin\theta_2,\qquad n_L\sin\theta_2=n\sin\theta_3.
$$

$n\sin\theta_1=n\sin\theta_3$, also der Ausgangswinkel $\theta_3$ entspricht dem Eingangswinkel $\theta_1$. Der neu entstehende Strahl ist parallel zum einfallenden Strahl. Es kann jedoch seitlich verschoben werden, weil es innerhalb der Bramme einer anderen Richtung folgte.
:::

:::esempio{#scarto-lastra titolo="Der seitliche Versatz in der Platte"}
Eine $e$ dicke Platte ist von Luft umgeben. Der Strahl tritt im Winkel $\theta_1$ zur Normalen ein und innerhalb der Bramme macht den Winkel $\theta_2$ mit dem Normalen. Das innere Segment, das $L$ lang ist, ist die Hypotenuse eines Rechteckdreiecks, das die Dicke $e$ als Katheter neben dem Winkel $\theta_2$ hat, dann $e=L\cos\theta_2$ und

$$
L=\frac{e}{\cos\theta_2}.
$$

In der zweiten Seite der Strahl Blätter in seinem Anfangswinkel, weil er von der Platte Index zu dem der Luft zurück. **Scarto** ist der senkrecht gemessene Abstand zwischen dem aufsteigenden Radius und der Verlängerung des ursprünglichen Radius. Das innere Segment macht den Winkel $\theta_1-\theta_2$ mit der ursprünglichen Richtung, und die Verschiebung ist die Seite gegenüber diesem Winkel im rechten Dreieck mit Hypotenuse $L$. Wenn also $\theta_1>\theta_2$, ist der Abstand $L\sin(\theta_1-\theta_2)$ wert.

Für $e=4{,}0\,\mathrm{cm}$, Index der Platte $\sqrt2$ und $\theta_1=45^\circ$, das Gesetz von Snell gibt $\sin\theta_2=\dfrac{\sin45^\circ}{\sqrt2}=\dfrac{1}{2}$, dann $\theta_2=30^\circ$. Die Verschiebung ist dann

$$
\frac{4{,}0\cdot\sin(45^\circ-30^\circ)}{\cos30^\circ}\,\mathrm{cm}=\frac{4{,}0\cdot\sin15^\circ}{\cos30^\circ}\,\mathrm{cm}\simeq\frac{4{,}0\cdot0{,}259}{0{,}866}\,\mathrm{cm}\simeq1{,}2\,\mathrm{cm}.
$$

Die Verdoppelung der Dicke verdoppelt die Verschiebung, während der Ausgangswinkel gleich bleibt. Bei normaler Inzidenz ist die Winkeldifferenz gleich Null, also ist die Verschiebung gleich Null und die beiden Geraden stimmen überein.

::grafico{assi=0 uguale=1 linee="-3.6,0 7,0;-3.6,-4 7,-4" segmenti="0,0,0,2.4;2.309401,-6.4,2.309401,-2.5;0,0,5.9,-5.9;2.309401,-4,3.154701,-3.154701" vettori="-2.3,2.3,0,0;0,0,2.309401,-4;2.309401,-4,4.509401,-6.2" etichette="4.1,-2.8,lastra;2.65,-3.35,scarto" xmin=-4 xmax=7.4 ymin=-7 ymax=2.8 titolo="Vor und hinter der Platte sind die Strahlrichtungen parallel. Der Versatz wird senkrecht zur gestrichelten Geraden gemessen."}
:::

## Totalreflexion

:::teorema{#totale titolo="Der Grenzwinkel"}
Wenn ein Strahl an eine Schnittstelle gelangt, wird ein Teil des Lichts immer **reflektiert**, das heißt, zurück in das erste Medium gesendet. Der reflektierte Strahl bildet den gleichen Winkel mit dem normalen wie der einfallende Strahl, auf der anderen Seite des Normalen. Es ist **Gesamtreflexion**, wenn kein übertragener Strahl vorhanden ist und das gesamte Licht reflektiert wird.

Die gesamte innere Reflexion kann nur dann erfolgen, wenn der Strahl im Medium mit dem höheren Index beginnt, d.h. $n_1>n_2$. In diesem Fall $\dfrac{n_1}{n_2}>1$, so $\sin\theta_2>\sin\theta_1$ und der übertragene Strahl biegt sich von der Normalität ab. Der **kritische Winkel** $\theta_c$ ist der Wert von $\theta_1$, für den Snells Gesetz $\theta_2=90^\circ$ gibt. $\sin90^\circ=1$ gibt $n_1\sin\theta_c=n_2$ an, also

$$
\theta_c=\arcsin\frac{n_2}{n_1}.
$$

Für $\theta_1<\theta_c$ existiert ein übertragener Strahl im zweiten Medium. Am Limit, $\theta_1=\theta_c$, ist der übertragene Strahl **grazing**, das heißt, parallel zur Oberfläche. Für $\theta_1>\theta_c$ würde das Gesetz eine Sinus größer als eine erfordern. Da der Sinus eines Winkels nie einen übertrifft, gibt es im zweiten Medium keinen übertragenen Strahl, der sich vermehrt. An einer idealen Schnittstelle, die kein Licht absorbiert, wird das ganze Licht dann wieder in das erste Medium reflektiert.
:::

:::esempio{titolo="Oberhalb des Grenzwinkels"}
Von Indexglas $1{,}50$ bis Indexluft $1{,}00$

$$
\theta_c=\arcsin\frac{1{,}00}{1{,}50}=\arcsin\frac{2}{3}\simeq41{,}8^\circ.
$$

Ein Strahl, der mit $55^\circ$ Einfallszahlen aus dem Glas kommt, übersteigt den kritischen Winkel, so dass er vollständig reflektiert wird. Der reflektierte Strahl macht $55^\circ$ auch mit dem normalen, im Glas. Wenn das Licht stattdessen von Luft zu Glas ginge, gäbe es keine vollständige innere Reflexion, weil der Startindex der kleinere ist. In der Abbildung ist das Glas ($n_1$) oben, die Luft ($n_2$) unten, und der reflektierte Strahl geht zurück nach oben.

::grafico{assi=0 uguale=1 linee="-3.4,0 3.4,0" segmenti="0,-3.05,0,3.05" vettori="-2.293626,1.606014,0,0;0,0,2.293626,1.606014" xmin=-3.8 xmax=3.8 ymin=-3.2 ymax=3.2 etichette="-2.4,2.6,n₁;2.4,-2.6,n₂" titolo="Beim Übergang von Glas zu Luft bleibt bei einem Einfallswinkel von 55° nur der im Glas reflektierte Strahl."}
:::

:::osservazione{#soglia-snell titolo="Zuerst prüfen, ob ein gebrochener Strahl existiert"}
Bei der Umstellung von Glas in die Luft wird der Wert $\dfrac{n_1}{n_2}\sin\theta_1$ für $\sin\theta_2$ vor dem Bogen berechnet. mit einem Glasindex $1{,}50$:

- Bei einer Inzidenz von $30^\circ$ wird $1{,}50\cdot0{,}50=0{,}75$, weniger als eins, dann kommt ein Radius heraus;
- Bei einem Einfallswinkel von $60^\circ$ ergibt sich $1{,}50\cdot0{,}866\simeq1{,}30$. Dieser Wert überschreitet den größtmöglichen Sinuswert eins. Es gibt daher keinen reellen Brechungswinkel.

Der Punkt, an dem der Wert einen erreicht, trennt die beiden Fälle. Wird Luft durch Wasser mit einem Index von $1{,}33$ ersetzt, so wird die Formel durch $1{,}33$ statt durch $1$ geteilt. Der kritische Winkel wird

$$
\theta_c=\arcsin\frac{1{,}33}{1{,}50}\simeq62{,}5^\circ.
$$

Daher lässt die gleiche $60^\circ$ Inzidenz, die eine totale innere Reflexion in die Luft gibt, einen Strahl ins Wasser übergehen. Das Diagramm zeigt den Einschlagwinkel horizontal und in vertikaler Richtung den Wert $1{,}50\sin\theta_1$; Punkt C, bei $41{,}8^\circ$ ist derjenige, in dem die Kurve die Gerade des Wertes $1$ trifft.

::grafico{f="1.5*sin(x*pi/180);1" punti="30,0.75,pieno;41.810315,1,pieno,C;60,1.299038,pieno" xmin=0 xmax=85 ymin=0 ymax=1.65 nomi="incidenza (°),seno richiesto" legenda="1{,}50\sin\theta_1;1" titolo="Die Grenze C liegt bei 41,8°. Rechts von C übersteigt der erforderliche Wert eins."}
:::

## Sammel- und Zerstreuungslinsen

:::definizione{#lenti titolo="Die Brennpunkte einer dünnen Linse"}
Ein **Lente** ist ein Stück Glas oder durchsichtigem Kunststoff mit gebogenen Flächen, das die Lichtstrahlen umleitet. Die **optische Achse** ist die senkrecht zur Linse verlaufende Linie durch ihre Mitte, die **optische Mitte** genannt wird. Eine **Dünnlinse** ist eine Linse, deren Dicke vernachlässigbar ist, d. h. sehr klein im Vergleich zu den Entfernungen von Objekt, Bild und Feuer; in den Zeichnungen ist sie mit einem Segment dargestellt.

Die Strahlen **paraxial** sind die Strahlen nahe der Achse und sind wenig geneigt. Für diese Strahlen gelten drei Regeln:

- der Strahl durch das optische Zentrum ohne Abweichen weiterfährt;
- bei einer **konvergierenden** Linse verläuft ein parallel zur Achse ankommender Strahl nach der Linse durch den **fokalen Punkt** (Fokus) auf der Ausgangsseite, einen Punkt auf der Achse;
- Für eine **diverging**-Objektive bewegt sich ein parallel zur Achse ankommender Strahl von der Achse nach der Linse weg; er scheint nach hinten aus dem Brennpunkt auf der Objektseite zu kommen.

Die **Fokallänge** $f$ ist der Abstand des Brennpunktes zur Mitte der Linse. Das Schild $f>0$ wird für eine Sammellinse und $f<0$ für eine Zerstreuungslinse verwendet. Die Ebene senkrecht zur Achse durch einen Brennpunkt wird **fokale Ebene** genannt. Die Konstruktion nimmt das gleiche Medium, in der Regel Luft, auf beiden Seiten der Linse. Bei sehr dicken Linsen oder bei Strahlen weit von der Achse entfernt beschreiben diese Regeln den Lichtweg nicht gut.
:::

:::osservazione{#controllo-raggi titolo="Die Konstruktion mit einem dritten Strahl überprüfen"}
Zwei nicht-parallele Geraden treffen sich an einer Stelle. Um das Bild eines Objekts von der Achse zu finden, reichen zwei Strahlen in unterschiedliche Richtungen. Für eine Sammellinse werden meist der Strahl durch die Mitte und der parallel zur Achse ankommende Strahl gezeichnet. Ein dritter Strahl dient als Kontrolle: Ein Strahl, der durch den Brennpunkt auf der Objektseite verläuft, verlässt die Linse parallel zur Achse. Diese Regel folgt, indem der Pfad eines parallelen Strahls, den die Linse an den Brennpunkt sendet, umgekehrt wird.

Nachdem man festgestellt hat, wo die ersten beiden Strahlen aufeinandertreffen, überprüft man, ob der dritte Strahl oder seine Ausdehnung auch durch denselben Punkt geht. Ein Bild ist **real**, wenn die Strahlen, die das Objektiv verlassen, tatsächlich aufeinandertreffen; ein Bild ist **virtual**, wenn nur die **Erweiterungen** der ausgehenden Strahlen aufeinandertreffen, d.h. ihre Geraden nach hinten zur Objektseite weiterlaufen. In der Zeichnung werden Erweiterungen gestrichelt. Die Striche unterscheiden die Geraden, die verwendet werden, um das Bild von den Pfaden zu finden, die tatsächlich von Licht genommen werden.
:::

## Gleichung für dünne Linsen

::::teorema{#equazione titolo="Lage und Größe des Bildes"}
$p$ sei der Abstand des Objekts vom Objektiv und $q$ der Abstand des Bildes vom Objektiv, mit diesen Zeichenregeln:

- ein reales Objekt, das vor der Linse platziert ist, $p>0$ hat;
- ein echtes Bild, nachdem das Objektiv auf der Ausgangsseite $q>0$ hat;
- ein virtuelles Bild, in dem nur die Erweiterungen zur Objektseite aufeinandertreffen, hat $q<0$.

$h_o$ sei die Höhe des Objekts und $h_i$ die Höhe des Bildes, positiv, wenn das Bild über der Achse und negativ ist, wenn es unten ist. Für paraxiale Strahlen,

$$
\frac1f=\frac1p+\frac1q,\qquad q=\frac{fp}{p-f},\qquad M=\frac{h_i}{h_o}=-\frac qp.
$$

Die zweite Formel folgt aus der ersten: $\dfrac1q=\dfrac1f-\dfrac1p=\dfrac{p-f}{fp}$, und man nimmt die gegenseitige.

Die **Quervergrößerung** $M$ ist das Verhältnis zwischen den Höhen. Es ist negativ für ein **invertiertes**Bild und positiv für ein**upright** Bild. Die **Magnitude**, also der Wert ohne Zeichen, sagt, wie oft das Bild größer oder kürzer ist als das Objekt. Wenn $p=f>0$, der Nenner $p-f$ Null ist. In diesem Fall lassen Strahlen, die vom gleichen Objektpunkt ausgehen, parallel zueinander, so dass es kein Bild in einer endlichen Entfernung gibt.

:::dimostrazione
Die Linse wird in $x=0$ auf der Achse $x$, die mit der optischen Achse übereinstimmt, und das Objekt $h_o$ in $x=-p$ hoch gelegt. Das Oberseitenstück ist Punkt $(-p;\,h_o)$.

1. Der Strahl durch das Zentrum geht von der Spitze des Objekts zum Ursprung, ohne abzuweichen. Seine Geraden gehen durch $(0;\,0)$ und $(-p;\,h_o)$, also ist es $y=-\dfrac{h_o}{p}\,x$.
2. Der Strahl, der parallel zur Achse kommt, trifft die Linse in der Höhe von $h_o$ und geht dann durch das Feuer $(f;\,0)$. Die Gerade nach dem Objektiv ist $y=h_o\left(1-\dfrac{x}{f}\right)$, das ist $h_o$ bei $x=0$ und $0$ bei $x=f$.
3. Das Bild der Spitze ist der Punkt, an dem die beiden Geraden treffen, bei $x=q$. Die beiden Höhen zu quantifizieren und durch $h_o$ zu dividieren, gibt
$$
-\frac{q}{p}=1-\frac{q}{f}.
$$
4. Beide Seiten durch $q$ zu teilen gibt $-\dfrac{1}{p}=\dfrac{1}{q}-\dfrac{1}{f}$, das ist $\dfrac1f=\dfrac1p+\dfrac1q$.
5. Die Höhe des Bildes ist die Höhe des ersten Strahls bei $x=q$, das heißt $h_i=-\dfrac{h_o}{p}\,q$. Teilen durch $h_o$ befindet sich $M=\dfrac{h_i}{h_o}=-\dfrac{q}{p}$.

Für ein virtuelles Bild werden die Erweiterungen der gleichen Zeilen verwendet und die Berechnung ist identisch.
:::
::::

:::esempio{titolo="Wann lässt sich ein Schirm verwenden?"}
Ein **Schirm** ist ein weißes Blatt, auf dem das Bild aufgenommen wird. Mit $f=10\,\mathrm{cm}$ und $p=30\,\mathrm{cm}$,

$$
q=\frac{10\cdot30}{30-10}\,\mathrm{cm}=15\,\mathrm{cm},\qquad M=-\frac{15}{30}=-0{,}50.
$$

Da $q$ positiv ist, erzeugt die Linse ein reelles Bild auf der gegenüberliegenden Seite vom Objekt. Da $M$ negativ ist und Betrag $0{,}50$ hat, ist das Bild umgedreht und die Hälfte des Objekts hoch. Nur die Linse wechseln, auf eine mit $f=-10\,\mathrm{cm}$, gibt

$$
q=\frac{(-10)\cdot30}{30-(-10)}\,\mathrm{cm}=-7{,}5\,\mathrm{cm},\qquad M=-\frac{-7{,}5}{30}=0{,}25.
$$

Ein an diesem Punkt platzierter Schirm sammelt das Bild nicht, da dort nur die Verlängerungen der Strahlen aufeinandertreffen. In der Abbildung O ist die Oberseite des Objekts, F und F′ sind die Brennpunkte und ich ist das reelle Bild, das durch die Sammellinse erzeugt wird.

::grafico{assi=0 linee="-33.461538,0 18.461538,0;0,-5.2 0,5.2" vettori="-30,0,-30,4;-30,4,0,4;-30,4,0,0;0,4,15,-2;0,0,15,-2;15,0,15,-2" punti="10,0,pieno,F;-10,0,pieno,F′;15,-2,pieno,I;-30,4,pieno,O" xmin=-36.923077 xmax=21.923077 ymin=-5.72 ymax=5.72 titolo="Die Sammellinse erzeugt das reelle Bild I in 15 cm Abstand vom Mittelpunkt."}
:::

:::osservazione{#regimi titolo="Vorzeichen und Betrag ablesen"}
Für eine Sammellinse mit einem realen Objekt gibt es folgende Fälle:

- $p>2f$: reales, invertiertes und reduziertes Bild;
- $p=2f$: reales, umgekehrtes Bild derselben Größe in der Größenordnung ($q=2f$, $M=-1$);
- $f<p<2f$: reales, invertiertes und vergrößertes Bild;
- $0<p<f$: virtuelles, aufrechtes und vergrößertes Bild.

Für ein divergierendes Objektiv mit einem realen Objekt, immer $q<0$ und $0<M<1$, so dass das Bild virtuell, aufrecht und reduziert ist. Der Grund ist, dass mit $f<0$ man $q=\dfrac{fp}{p-f}=-\dfrac{|f|\,p}{p+|f|}$ hat, wo $|f|$ ist die Größe von $f$; dieser Bruchteil ist negativ und, seit $|f|<p+|f|$, ist seine Größe weniger als $p$. $M=-\dfrac{q}{p}$ ist daher positiv und weniger als $1$. In der Abbildung, für die Zerstreuungslinse, kreuzen sich die gestrichelten Verlängerungen bei I, auf der gleichen Seite wie O.

::grafico{assi=0 linee="-33.461538,0 18.461538,0;0,-13 0,13" vettori="-30,0,-30,4;-30,4,0,4;-30,4,0,0;0,4,15,10;0,0,15,-2" segmenti="0,4,-7.5,1;0,0,-7.5,1;-7.5,0,-7.5,1" punti="-10,0,pieno,F;10,0,pieno,F′;-7.5,1,vuoto,I;-30,4,pieno,O" xmin=-36.923077 xmax=21.923077 ymin=-14.3 ymax=14.3 titolo="Bei einer Zerstreuungslinse liegt I auf derselben Seite wie O am Schnittpunkt der Verlängerungen."}
:::

:::esempio{#ingrandimento-virtuale titolo="Eine Sammellinse als Lupe"}
Ein konvergierendes Objektiv mit Brennweite $12\,\mathrm{cm}$ wird verwendet, um ein echtes Objekt $6\,\mathrm{cm}$ entfernt zu sehen. Der Nenner $p-f=6-12=-6\,\mathrm{cm}$ ist negativ, also

$$
q=\frac{12\cdot6}{-6}\,\mathrm{cm}=-12\,\mathrm{cm}.
$$

Das Minuszeichen zeigt an, dass sich das Bild auf der Objektseite befindet. Da $M=-\dfrac{-12}{6}=+2$ ist das Bild aufrecht und doppelt so hoch wie das Objekt. Die Strahlen, die das Objektiv verlassen, bewegen sich auseinander und ihre Erweiterungen treffen sich am Punkt des virtuellen Bildes. So funktioniert eine Lupe.

Die Bildaufrechte eines realen Objekts sind daher von zwei Arten. Für eine Sammellinse mit dem Objekt, das näher als der Brennpunkt ist, hat das virtuelle Bild eine Vergrößerung von mehr als einer Größe. Für ein divergierendes Objektiv ist das virtuelle Bild kleiner als das Objekt. Das Vorzeichen $q$ bestimmt, auf welcher Seite der Linse das Bild gezeichnet wird. Um zu sagen, ob es reduziert oder vergrößert wird, ist auch die Größe von $M$ erforderlich.

::grafico{assi=0 uguale=1 linee="-16,0 19,0;0,-7 0,7" vettori="-6,0,-6,2;-6,2,0,2;-6,2,0,0;0,2,18,-1;0,0,18,-6" segmenti="0,2,-12,4;0,0,-12,4;-12,0,-12,4" punti="-12,0,pieno,F′;12,0,pieno,F;-12,4,vuoto,I;-6,2,pieno,O" xmin=-17.5 xmax=20 ymin=-7.5 ymax=7.5 titolo="Der Gegenstand liegt innerhalb der Brennweite. Die Verlängerungen nach links schneiden sich im virtuellen Bild I."}
:::

:::osservazione{#grafico-distanza-immagine titolo="Die Verschiebung der Bildebene erkennen"}
Für ein konvergierendes Objektiv mit Brennweite $10\,\mathrm{cm}$, $q=\dfrac{10\,p}{p-10}$, mit $p$ und $q$ in Zentimetern. Der Graph von $q$ gegen $p$ hat zwei Äste, getrennt durch die vertikale Gerade $p=10\,\mathrm{cm}$, wo der Nenner Null ist.

| $p$ (cm) | $5$ | $11$ | $12$ | $15$ |
| --- | --- | --- | --- | --- |
| $q$ (cm) | $-10$ | $110$ | $60$ | $30$ |

Mit dem Objekt bei $5\,\mathrm{cm}$, $q=\dfrac{50}{-5}\,\mathrm{cm}=-10\,\mathrm{cm}$, ein virtuelles Bild. Mit dem Objekt bei $15\,\mathrm{cm}$, $q=\dfrac{150}{5}\,\mathrm{cm}=30\,\mathrm{cm}$ und dem Bild kann auf einem Schirm gesammelt werden. Das Objekt von außen in Richtung Brennpunkt zu bewegen, erfordert eine Bewegung des Schirms: mit $p=12\,\mathrm{cm}$ wird $q=60\,\mathrm{cm}$ benötigt und mit $p=11\,\mathrm{cm}$, $q=110\,\mathrm{cm}$ wird benötigt. Nahe am Brennpunkt kann es daher erforderlich sein, den Schirm um zehn Zentimeter zu bewegen, um wieder ein scharfes Bild zu erhalten.

Wenn $p$ sehr groß wird, wird $\dfrac1p$ fast Null, so dass $\dfrac1q$ $\dfrac1f$ und $q$ $f$ auf der Ausgangsseite nähert. Bei $p=f$ hat der Graph dagegen keinen endlichen Wert. Der linke Zweig hat $q<0$ und repräsentiert virtuelle Bilder, so dass seine negativen Werte keine Positionen sind, an denen ein Schirm ein Bild sammeln kann.

::grafico{f="10*x/(x-10)" asintoti="x=10;y=10" punti="5,-10,pieno;15,30,pieno;20,20,pieno;30,15,pieno" xmin=0 xmax=36 ymin=-34 ymax=41 nomi="p (cm),q (cm)" titolo="Die Senkrechte bei p = 10 cm trennt die Äste. Die Waagerechte zeigt den Grenzwert q = 10 cm für weit entfernte Gegenstände."}
:::

## Brechkraft und Anwendungen

:::definizione{#diottrie titolo="Der Kehrwert der Brennweite"}
Die **Brechkraft** $D$ einer dünnen Linse ist die Gegenlinie der Brennweite, die mit ihrem Zeichen aufgenommen und in Metern ausgedrückt wird. Es wird in **Dioptres** gemessen: ein Dioptre entspricht $1\,\mathrm{m^{-1}}$, liest "meßlich zum Minus" und bedeutet $\dfrac{1}{\mathrm m}$. Vor der Berechnung von $D$ wird eine Brennweite in Zentimetern auf Meter umgerechnet.

$$
D=\frac{1}{f}.
$$

Für eine Sammellinse mit $f=25\,\mathrm{cm}=0{,}25\,\mathrm m$ ist es $D=\dfrac{1}{0{,}25\,\mathrm m}=+4\,\mathrm{m^{-1}}$. Für eine divergierende mit $f=-0{,}50\,\mathrm m$ ist es $D=\dfrac{1}{-0{,}50\,\mathrm m}=-2\,\mathrm{m^{-1}}$. Je kürzer der Fokus, desto größer ist die Leistung im Modul, desto mehr weichen die Strahlen von der Linse ab. Das Vorzeichen von $D$ ist das gleiche wie $f$: positiv für Konvergenten, negativ für Divergenten.

Für dünne Linsen **in Kontakt** (beim Gegeneinander) in Luft, zu einer guten Annäherung die Kräfte mit ihren Vorzeichen hinzufügen: $D=D_1+D_2$. Für Linsen, die durch einen nicht vernachlässigbaren Abstand getrennt werden, ist stattdessen eine Berechnung erforderlich, die diese Distanz berücksichtigt.
:::

:::esempio{#banco-ottico titolo="Von der Brennweite zur Lage auf der optischen Bank"}
Eine **optische Bank** ist eine Schiene mit einem Lineal, auf dem Objekt, Objektiv und Schirm montiert sind. Auf dieser Bank Licht reist von links nach rechts. Das Objekt ist an der $20\,\mathrm{cm}$ Marke und die Linse an der $50\,\mathrm{cm}$ Marke, so dass der Gegenstandsweite im Gesetz $p=(50-20)\,\mathrm{cm}=30\,\mathrm{cm}$ ist. Die Linse besteht aus zwei dünnen Linsen in Kontakt mit den Kräften $+8$ und $-3\,\mathrm{m^{-1}}$. Die Gesamtenergie beträgt $(8-3)\,\mathrm{m^{-1}}=+5\,\mathrm{m^{-1}}$, also ist der entsprechende Fokus $\dfrac{1}{5}\,\mathrm m=0{,}20\,\mathrm m=20\,\mathrm{cm}$ wert.

Berechnung mit $f=20\,\mathrm{cm}$ und $p=30\,\mathrm{cm}$ ergibt

$$
q=\frac{20\cdot30}{30-20}\,\mathrm{cm}=60\,\mathrm{cm}.
$$

Der Abstand $q$ wird vom Objektiv zur Ausgangsseite gemessen, so dass der Schirm auf die $(50+60)\,\mathrm{cm}=110\,\mathrm{cm}$ Marke gelangt. Wenn die Bank bei $100\,\mathrm{cm}$ endet, fällt bei diesem Setup das scharfe Bild von der Bank. Um es wieder auf die Bank zu bringen, wird die Objektposition oder die Brennweite geändert.
:::

:::osservazione{#due-posizioni-lente titolo="Zwei scharfe Abbildungen bei festem Gegenstand und Schirm"}
Objekt und Schirm sind einen Abstand von $L$ voneinander festgelegt und die Sammellinse bewegt sich zwischen ihnen. Da die Linse zwischen den beiden liegt, $p+q=L$. Die Summe der Gegenstücke über einen gemeinsamen Nenner schreibend, wird die Linsegleichung

$$
\frac{1}{f}=\frac{1}{p}+\frac{1}{q}=\frac{p+q}{pq}=\frac{L}{pq},
$$

$pq=fL$. Die beiden Bedingungen $p+q=L$ und $pq=fL$ ändern sich nicht, wenn $p$ und $q$ ausgetauscht werden. Wenn also ein Paar $(p;\,q)$ eine Lösung ist, dann ist das Paar $(q;\,p)$ auch eine Lösung, und die Linse hat zwei Positionen, die ein klares Bild geben.

Mit einer Brennweite $10\,\mathrm{cm}$ und einem Objekt-zu-Schirm-Abstand von $45\,\mathrm{cm}$, werden zwei Zahlen mit Summe $45$ und Produkt $10\cdot45=450$ benötigt: Sie sind $15$ und $30$, weil $15+30=45$ und $15\cdot30=450$.

- Objektiv $15\,\mathrm{cm}$ vom Objekt: $p=15\,\mathrm{cm}$, $q=30\,\mathrm{cm}$, $M=-\dfrac{30}{15}=-2$. Das Bild ist umgekehrt und doppelt so groß wie das Objekt.
- Objektiv $30\,\mathrm{cm}$ vom Objekt: $p=30\,\mathrm{cm}$, $q=15\,\mathrm{cm}$, $M=-\dfrac{15}{30}=-0{,}5$. Das Bild ist umgekehrt und halb so hoch wie das Objekt.

Bei allen Paaren positiver Entfernungen mit Summe $L$ tritt das größte Produkt auf, wenn die beiden Entfernungen gleich sind und es $\dfrac{L}{2}\cdot\dfrac{L}{2}=\dfrac{L^2}{4}$ ist. Zum Beispiel, mit der Summe $45$ hat es $20\cdot25=500$ und $22{,}5\cdot22{,}5=506{,}25$. Das Produkt $pq=fL$ darf daher $\dfrac{L^2}{4}$, d. h. $fL\leq\dfrac{L^2}{4}$, nicht überschreiten. Die Trennung durch $\dfrac{L}{4}$ zeigt, dass $L\geq4f$ für mindestens eine scharfe Position erforderlich ist. Wenn $L=4f$ eine einzelne Position, halb zwischen Objekt und Schirm, mit $p=q=2f$ ist.
:::
