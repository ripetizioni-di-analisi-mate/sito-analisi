---
titolo: "Trigonometrie, Statistik und Kombinatorik"
sommario: "Winkel und Dreiecke, trigonometrische Identitäten und Gleichungen, Häufigkeiten und statistische Kennzahlen, Abzählen mit und ohne Berücksichtigung der Reihenfolge."
---

## Winkel, Bogenmaß und Kreis

:::definizione{#radianti titolo="Winkelmaß im Bogenmaß"}
Der **Radiant** ist wie das Grad eine Maßeinheit für Winkel. Ein **Mittelpunktswinkel** hat seinen Scheitel im Mittelpunkt eines Kreises. Seine Schenkel begrenzen auf dem Kreis einen Bogen. Das Bogenmaß des Winkels erhält man, indem man die Bogenlänge durch den Radius teilt. In einem Kreis mit Radius $5\,\mathrm{cm}$ misst ein Winkel, der einen Bogen der Länge $10\,\mathrm{cm}$ einschließt, $\dfrac{10}{5}=2$ Radiant.

Wenn der Bogen Länge $s$ hat und der Radius $r>0$ ist, ist das Maß des Winkels, der durch den griechischen Buchstaben $\theta$ (theta) gekennzeichnet ist, $\theta=\dfrac sr$, mit beiden Längen in der gleichen Einheit.

Die Zahl $\pi$ (griechisch, ca. $3{,}14$) ist das Verhältnis zwischen der Länge eines Umfangs und seinem Durchmesser, so dass ein Radius von $r$ Länge $2\pi r$. Eine volle Drehung schneidet den ganzen Kreis ab, daher misst sie $\dfrac{2\pi r}{r}=2\pi$ Radiante. Ein gerader Winkel ist eine halbe Kurve und misst $\pi$ Radiante.

Ein gerader Winkel misst auch $180^\circ$, also $180^\circ=\pi$ Radiante. Ein Maß in Grad wird daher in Radiant umgewandelt, indem man es mit $\dfrac{\pi}{180}$ multipliziert, und eins in Radiant wird in Grad umgewandelt, indem man es mit $\dfrac{180}{\pi}$ multipliziert:
$$
150^\circ=150\cdot\frac{\pi}{180}=\frac{5\pi}{6}\ \text{Radiant},\qquad \frac\pi3\ \text{Radiant}=\frac\pi3\cdot\frac{180^\circ}{\pi}=60^\circ.
$$
Ein Strahlungsradar entspricht somit $\dfrac{180^\circ}{\pi}$, etwa $57{,}3^\circ$. Radianten und Grade sind unterschiedliche Einheiten für die gleiche Öffnung.
:::

:::esempio{titolo="Bogen und Drehung"}
Multiplikation mit $r$ die beiden Seiten $\theta=\dfrac sr$ die Bogenlänge ermittelt wird, $s=r\theta$. Auf einem Kreis von Radius $6\,\mathrm{cm}$ hat der Bogen durch einen Winkel von $\dfrac{2\pi}{3}$ Radianten die Länge abgeschnitten
$$
s=6\cdot\frac{2\pi}{3}=4\pi\,\mathrm{cm}\approx12{,}6\,\mathrm{cm}.
$$
Das Symbol $\approx$ wird "etwa gleich".

Der **Rundkreis** ist der Kreisteil zwischen zwei Strahlen und dem Bogen. Ein Winkel $\theta$, mit $0\le\theta\le2\pi$, ist der Bruch $\dfrac{\theta}{2\pi}$ einer vollen Drehung, so dass der Sektor den gleichen Bruchteil des Bereichs $\pi r^2$ der Scheibe aufnimmt: $\mathcal A=\dfrac{\theta}{2\pi}\cdot\pi r^2=\dfrac12r^2\theta$. Mit den vorherigen Daten, $\mathcal A=\dfrac12\cdot36\cdot\dfrac{2\pi}{3}=12\pi\,\mathrm{cm^2}$. Die Fläche hat quadratische Einheiten, im Gegensatz zur Bogenlänge.

Ein **orientierter Winkel** ist positiv, wenn die Drehung gegen die Uhr ist, negativ, wenn sie stündlich ist. Zwei Winkel, die sich durch eine ganze Anzahl von Drehungen unterscheiden, d.h. durch ein Vielfaches von $2\pi$, führen zur gleichen Endposition. Dies ist der Fall für $-\dfrac{5\pi}{4}$ und $\dfrac{3\pi}{4}$, weil $-\dfrac{5\pi}{4}+2\pi=\dfrac{3\pi}{4}$. Die Ausführung der Rotation ist anders: im ersten Fall im Uhrzeigersinn, im zweiten gegen den Uhrzeigersinn.
:::

:::attenzione
Die Formeln $s=r\theta$ und $\mathcal A=\dfrac12r^2\theta$ halten mit dem Winkel, der in Radianten gemessen wird. Im Beispiel ist der Winkel von $\dfrac{2\pi}{3}$ Radianten $120^\circ$. Mit der Zahl $120$ würde man $6\cdot120=720\,\mathrm{cm}$ erhalten, während der gesamte Umfang $12\pi\approx37{,}7\,\mathrm{cm}$ lang ist.
:::

:::definizione{#circonferenza-goniometrica titolo="Koordinaten auf dem Einheitskreis"}
Der **Einheitskreis** hat seine Mitte am Ursprung $O$ der Koordinatenachsen und Radius $1$. Auf sie wird ein Winkel $\theta$ gesetzt, beginnend mit dem Radius, der am Punkt $(1,0)$ auf der positiven horizontalen Halbachse endet. Der Radius von $\theta$ um $O$, in Richtung gegen den Uhrzeigersinn, wenn $\theta$ ist positiv und in puncto Zeit, wenn es negativ ist, und endet an einem Punkt $P$ Der Umfang. Der **Kosinus** von $\theta$, geschrieben $\cos\theta$, ist die horizontale Koordinaten von $P$. Der **Sinus** von $\theta$, geschrieben $\sin\theta$, ist die Ordnung von $P$, das heißt seine vertikale Koordination. In Symbolen, $P=(\cos\theta,\sin\theta)$.

In der Abbildung ist der Winkel von $60^\circ$ und Strecken, die von $P$ Die beiden Achsen kommen zur Abszisse $0{,}5$ und nach dem Auftrag $0{,}87$ etwa, dann $\cos60^\circ=0{,}5$ und $\sin60^\circ\approx0{,}87$. Sine und Kosinus liegen immer zwischen $-1$ und $1$, weil $P$ in der Entfernung $1$ vom Ursprung ist.

Bei einem akuten Winkel bilden der Radius $OP$ und das vertikale Strecke von $P$ zur horizontalen Achse ein rechtwinkliges Dreieck mit dieser Achse. Die Hypotenuse, d.h. die Seite gegenüber dem rechten Winkel, ist der Radius und hat eine Länge von $1$. Die anderen beiden Seiten sind die Katheten: die horizontale hat eine Länge $\cos\theta$ und die vertikale, gegenüber dem Winkel $\theta$, hat eine Länge $\sin\theta$. Die Definition auf dem Kreis gilt für jeden Winkel, einschließlich Winkel größer als $90^\circ$ und negative Winkel.

::grafico{curve="cos(t),sin(t),0,6.2831853072" legenda=0 uguale=1 xmin=-1.5 xmax=1.5 ymin=-1.5 ymax=1.5 punti="0.5,0.8660254038,pieno,P" segmenti="0,0,0.5,0.8660254038;0.5,0,0.5,0.8660254038;0,0.8660254038,0.5,0.8660254038" titolo="Die Projektionen des Punkts P liefern Kosinus und Sinus des Winkels."}
:::

## Besondere Funktionswerte, Vorzeichen und Symmetrien

:::teorema{#valori-notevoli titolo="Funktionswerte besonderer Winkel"}
Für die Winkel $30^\circ$, $45^\circ$ und $60^\circ$ haben Sinus und Kosinus exakte Werte, die aus zwei rechtwinkligen Dreiecken gewonnen werden. Die Werte bei $0$ und bei $\dfrac\pi2$ werden auf dem Einheitskreis, bei den Punkten $(1,0)$ und $(0,1)$, abgelesen. Die letzte Spalte gibt den **Tangenten** an, das heißt das Verhältnis von Sinus zu Kosinus; bei $\dfrac\pi2$ ist der Kosinus $0$ und das Verhältnis ist nicht definiert.

| Winkel | Sinuswerte | Kosen | Tangens |
| --- | --- | --- | --- |
| $0$ | $0$ | $1$ | $0$ |
| $\dfrac\pi6=30^\circ$ | $\dfrac12$ | $\dfrac{\sqrt3}{2}$ | $\dfrac{\sqrt3}{3}$ |
| $\dfrac\pi4=45^\circ$ | $\dfrac{\sqrt2}{2}$ | $\dfrac{\sqrt2}{2}$ | $1$ |
| $\dfrac\pi3=60^\circ$ | $\dfrac{\sqrt3}{2}$ | $\dfrac12$ | $\sqrt3$ |
| $\dfrac\pi2=90^\circ$ | $1$ | $0$ | nicht definiert |

*Der Winkel $45^\circ$.* Ein Isoskelen-Rechtsdreieck, das heißt eins mit gleich langen Katheten, hat zwei Winkel von $45^\circ$. Wenn die Katheten die Länge $1$ haben, durch das Pythagoreen-Theorem (das Quadrat der Hypotenuse ist die Summe der Quadrate der Katheten), hat die Hypotenuse die Länge $\sqrt{1^2+1^2}=\sqrt2$. Die Seiten durch $\sqrt2$ zu teilen gibt ein Dreieck mit den gleichen Winkeln und Hypotenuse $1$, wie das auf dem Einheitskreis. Seine Katheten messen $\dfrac1{\sqrt2}$, das heißt $\dfrac{\sqrt2}{2}\approx0{,}71$ nach Multiplikation des Zählers und Nenners mit $\sqrt2$. Daher gilt $\sin45^\circ=\cos45^\circ=\dfrac{\sqrt2}{2}$.

*Die Winkel $30^\circ$ und $60^\circ$.* Ein gleichseitiges Dreieck hat drei Winkel von $60^\circ$. Seine Höhe zweigt einen Winkel und die gegenüberliegende Seite, so bildet sie zwei rechtwinklige Dreiecke mit akuten Winkeln von $30^\circ$ und $60^\circ$. Wenn die Seite Länge $2$ hat, hat die Hypotenuse Länge $2$, eine Kathete ist eine halbe Seite und hat die Länge $1$, die andere ist die Höhe und hat die Länge $\sqrt{2^2-1^2}=\sqrt3$. Die Hälfte der Seiten durch $2$ geteilt, wird die Hypotenuse $1$ und die Kathete werden $\dfrac12$ und $\dfrac{\sqrt3}{2}\approx0{,}87$. Das kurze Bein ist gegenüber dem $30^\circ$ Winkel, also $\sin30^\circ=\dfrac12$ und $\cos30^\circ=\dfrac{\sqrt3}{2}$. Für den $60^\circ$ Winkel werden die beiden Werte ausgetauscht.
:::

:::definizione{#tangente titolo="Tangens und Quadranten"}
Der **Tangent** eines Winkels $\theta$ ist das Verhältnis seines Sinus zu seinem Kosinus, $\tan\theta=\dfrac{\sin\theta}{\cos\theta}$. Mit $\dfrac12$ teilen ist gleichbedeutend mit $2$, also $\tan60^\circ=\dfrac{\sqrt3}{2}\cdot2=\sqrt3\approx1{,}73$. Genauso wie $\tan30^\circ=\dfrac12\cdot\dfrac2{\sqrt3}=\dfrac1{\sqrt3}=\dfrac{\sqrt3}{3}$.

Das Verhältnis besteht, wenn $\cos\theta\ne0$. Der Kosinus ist $0$, wenn $P$ auf der vertikalen Achse liegt, das heißt für $\theta=\dfrac\pi2+k\pi$ mit $k\in\mathbb Z$. Die Notation $k\in\mathbb Z$ wird mit "$k$ gehört zum Satz der Ganzzahl" gelesen: $k$ nimmt die Werte $0,1,-1,2,-2$ und so weiter.

Die Achsen teilen die Ebene in vier **Quadranten**, nummeriert gegen den Uhrzeigersinn, beginnend mit der, in der beide Koordinaten positiv sind. Der Kosinus hat das Zeichen der horizontalen Koordinaten von $P$ und der Sinus, der von der vertikalen Koordinaten. Der Tangens ist positiv, wo die beiden Zeichen gleich sind.

| Zifferblatt | Kosen | Sinuswerte | Tangens |
| --- | --- | --- | --- |
| Erste ($0^\circ$-$90^\circ$) | $+$ | $+$ | $+$ |
| nach ($90^\circ$-$180^\circ$) | $-$ | $+$ | $-$ |
| Dritter ($180^\circ$-$270^\circ$) | $-$ | $-$ | $+$ |
| Viertel ($270^\circ$-$360^\circ$) | $+$ | $-$ | $-$ |

Der **Referenzwinkel** eines Winkels ist der akute Winkel zwischen dem Radius $OP$ und der horizontalen Achse. Der Sinus und der Kosinus eines Winkels haben den Betrag (die Zahl ohne sein Zeichen) des Bezugswinkels und das Zeichen, das der Quadrant gibt. Der Winkel $\dfrac{5\pi}{6}=150^\circ$ liegt im zweiten Quadranten und hat Bezugswinkel $180^\circ-150^\circ=30^\circ$, also $\sin\dfrac{5\pi}{6}=\dfrac12$ und $\cos\dfrac{5\pi}{6}=-\dfrac{\sqrt3}{2}$.
:::

:::teorema{#simmetrie titolo="Bezugswinkel"}
Die **-betreffenden Winkel** eines Winkels $x$ umfassen $-x$, $\pi-x$ und $\dfrac\pi2-x$. Ihre Punkte auf dem Einheitskreis sind symmetrisch bis zum Punkt $x$, so dass ihre Sinus- und Kosinusse aus denen von $x$ gewonnen werden. Jede Gleichheit ist eine **Identität**, d.h. sie gilt für alle $x$ und wird hier mit $x=\dfrac\pi6$ überprüft.

- Gegenüberliegende Winkel, $x$ und $-x$. Die beiden Punkte haben die gleiche horizontale und gegenüberliegende vertikale Koordinaten, daher $\cos(-x)=\cos x$ und $\sin(-x)=-\sin x$. Überprüfung: $\sin\left(-\dfrac\pi6\right)=-\dfrac12$.
- Zusätzliche Winkel, $x$ und $\pi-x$ (Summe $\pi$). Die beiden Punkte haben die gleiche vertikale und gegenüberliegende horizontale Koordinaten, daher $\sin(\pi-x)=\sin x$ und $\cos(\pi-x)=-\cos x$. Überprüfung: $\cos\dfrac{5\pi}{6}=-\dfrac{\sqrt3}{2}=-\cos\dfrac\pi6$.
- Ergänzende Winkel, $x$ und $\dfrac\pi2-x$ (Summe $\dfrac\pi2$). In den beiden Punkten werden die Koordinaten getauscht, daher $\sin x=\cos\left(\dfrac\pi2-x\right)$. Überprüfung: $\sin\dfrac\pi6=\dfrac12=\cos\dfrac\pi3$.

Mit diesen Identitäten wird ein Winkel auf einen speziellen Winkel reduziert: $\cos\dfrac{2\pi}{3}=\cos\left(\pi-\dfrac\pi3\right)=-\cos\dfrac\pi3=-\dfrac12$.
:::

## Identitäten und Additionstheoreme

::::teorema{#identita-fondamentale titolo="Grundidentität"}
Für jede reelle Zahl $x$
$$
\sin^2x+\cos^2x=1,
$$
wobei $\sin^2x$ $(\sin x)^2$ bedeutet. Für $x=\dfrac\pi6$ gilt $\left(\dfrac12\right)^2+\left(\dfrac{\sqrt3}{2}\right)^2=\dfrac14+\dfrac34=1$.
:::dimostrazione
Der Punkt $P=(\cos x,\sin x)$ liegt auf dem Einheitskreis, also ist er in Abstand $1$ vom Ursprung. Durch das Pythagoreen-Theorem ist das Quadrat des Abstandes eines Punktes vom Ursprung die Summe der Quadrate seiner Koordinaten. Daher gilt $\cos^2x+\sin^2x=1$.
:::
::::

:::esempio{titolo="Den Kosinus mit dem passenden Vorzeichen bestimmen"}
$\alpha$ (alpha) sei ein Winkel mit $\sin\alpha=\dfrac35$. Die grundlegende Identität gibt
$$
\cos^2\alpha=1-\left(\frac35\right)^2=1-\frac9{25}=\frac{16}{25}.
$$
Zwei Zahlen haben Quadrat $\dfrac{16}{25}$, nämlich $\dfrac45$ und $-\dfrac45$. Wir schreiben $\cos\alpha=\pm\dfrac45$, wo $\pm$ "plus oder minus" steht. Kosinus ist im zweiten Quadranten negativ, also $\cos\alpha=-\dfrac45$. Im ersten Quadranten $\cos\alpha=\dfrac45$. Ohne Informationen über den Quadranten bleibt das Zeichen unbestimmt.

Die Trennung beider Seiten der grundlegenden Identität durch $\cos^2x$, mit $\cos x\ne0$, gibt
$$
\frac{\sin^2x}{\cos^2x}+1=\frac1{\cos^2x},\quad\text{also}\quad1+\tan^2x=\frac1{\cos^2x}.
$$
Für $x=\dfrac\pi3$ ergibt die linke Seite $1+\left(\sqrt3\right)^2=4$ und die rechte Seite $\dfrac1{\left(\frac12\right)^2}=4$.
:::

:::attenzione
Die Bedingung $\cos x\ne0$ bleibt nach einer Vereinfachung. Die Gleichheit $\tan x\cos x=\sin x$ gilt nur dort, wo der Tangens definiert ist: für $x=\dfrac\pi2$ entspricht die rechte Seite $1$, während die linke Seite keinen Wert hat, weil $\tan\dfrac\pi2$ nicht existiert.
:::

:::teorema{#addizione-duplicazione titolo="Addition, Differenz und Verdopplung von Winkeln"}
Die **Additionstheoreme** drücken den Sinus und den Kosinus der Summe von zwei Winkeln durch den Sinus und den Kosinus der beiden Winkel aus. Für jedes Paar Winkel $a$ und $b$,
$$
\sin(a+b)=\sin a\cos b+\cos a\sin b,
$$
$$
\cos(a+b)=\cos a\cos b-\sin a\sin b.
$$
Die beiden Formeln folgen aus dem Zusammenstellen zwei Rotationen des Einheitskreises, durch die Winkel $a$ und $b$. Mit $a=\dfrac\pi6$ und $b=\dfrac\pi3$, dessen Summe $\dfrac\pi2$ ist, ergibt die erste Formel $\dfrac12\cdot\dfrac12+\dfrac{\sqrt3}{2}\cdot\dfrac{\sqrt3}{2}=\dfrac14+\dfrac34=1$, das ist $\sin\dfrac\pi2$.

Ersetzen $-b$ zu $b$ und mit $\sin(-b)=-\sin b$ und $\cos(-b)=\cos b$ Die **Differenzformeln**, $\sin(a-b)=\sin a\cos b-\cos a\sin b$ und $\cos(a-b)=\cos a\cos b+\sin a\sin b$. Da $15^\circ=45^\circ-30^\circ$, berechnen wir
$$
\cos15^\circ=\frac{\sqrt2}{2}\cdot\frac{\sqrt3}{2}+\frac{\sqrt2}{2}\cdot\frac12=\frac{\sqrt6+\sqrt2}{4}\approx0{,}97.
$$

Die Einstellung $a=b=x$ in den Additionstheoreme gibt die **Doppelwinkelformeln** an:
$$
\sin(2x)=2\sin x\cos x,
$$
$$
\cos(2x)=\cos^2x-\sin^2x=1-2\sin^2x=2\cos^2x-1.
$$
Die beiden letzten Formen des Kosinus werden durch Ersatz von $\cos^2x=1-\sin^2x$ oder $\sin^2x=1-\cos^2x$ gewonnen. Für $x=\dfrac\pi6$ werden die Werte bei $\dfrac\pi3$ zurückerstattet: der Sinus ist $2\cdot\dfrac12\cdot\dfrac{\sqrt3}{2}=\dfrac{\sqrt3}{2}$ und der Kosinus $\dfrac34-\dfrac14=\dfrac12$.

Die letzten beiden Formen geben $\sin^2x=\dfrac{1-\cos2x}{2}$ und $\cos^2x=\dfrac{1+\cos2x}{2}$. Für $x=\dfrac\pi6$ ergibt die erste $\dfrac12\left(1-\dfrac12\right)=\dfrac14$, das ist das Quadrat von $\sin\dfrac\pi6$. Das Zeichen von Sinus und Kosinus wird dann vom Quadranten bestimmt.
:::

:::attenzione
Der Sinus einer Summe unterscheidet sich von der Summe der Sinus. Mit $a=\dfrac\pi6$ und $b=\dfrac\pi3$ es gilt $\sin(a+b)=1$, während $\sin a+\sin b=\dfrac12+\dfrac{\sqrt3}{2}\approx1{,}37$, eine größere Zahl von $1$.
:::

## Graphen, Periodizität und Gleichungen

:::definizione{#periodicita titolo="Periode und Amplitude"}
Eine Funktion $f$ ist **periodisch**, wenn ihre Werte in gleichen Abständen wiederholen, d.h. wenn es eine Zahl $T>0$ gibt, so dass $f(x+T)=f(x)$ für jeden $x$ in der Definitionsmenge, mit $x+T$ noch in der Definitionsmenge. Die Definitionsmenge ist die Zahl, mit der $f$ definiert ist. Die kleinste $T$ mit dieser Eigenschaft, wenn es sie gibt, ist die **fundamentale Periode**, oder einfach die Periode.

$2\pi$ zu einem Winkel hinzufügen bedeutet, eine weitere volle Drehung zu machen, was zu demselben Punkt $P$ führt. Sinus und Kosinus haben also den Zeitraum $2\pi$: zum Beispiel $\sin\dfrac{13\pi}{6}=\sin\left(\dfrac\pi6+2\pi\right)=\dfrac12$. Der Tangens hat die Periode $\pi$, weil eine halbe Kurve das Zeichen beider Koordinaten von $P$ ändert und ihr Verhältnis unverändert lässt: $\tan\dfrac{5\pi}{4}=\tan\dfrac\pi4=1$.

Für die Funktion $A\sin(bx)+c$, mit $A\ne0$ und $b\ne0$, lassen $|A|$ und $|b|$ die Beträge von $A$ und $b$ bezeichnen.

- Der Zeitraum beträgt $\dfrac{2\pi}{|b|}$, weil sich die Menge $bx$ um $2\pi$ ändert, wenn $x$ um $\dfrac{2\pi}{|b|}$ zunimmt.
- Die **Amplitude** ist $|A|$, weil den Sinus variiert zwischen $-1$ und $1$ und somit $A\sin(bx)$ variable zwischen $-|A|$ und $|A|$.
- Die Zahl $c$ verschiebt den Graphen vertikal, ohne die Periode zu ändern. Die Funktion oszilliert um das Niveau $c$ und ihre Werte bilden das Intervall $[c-|A|,\,c+|A|]$, d.h. sie reichen von $c-|A|$ bis $c+|A|$ Endpunkte enthalten.

Für $3\sin(2x)+1$ beträgt die Periode $\dfrac{2\pi}{2}=\pi$, die Amplitude $3$ und die Werte reichen von $1-3=-2$ bis $1+3=4$.

In der Grafik ist den Sinus $0$ in $x=0$ wert, steigt bis $1$ in $\dfrac\pi2\approx1{,}57$, sinkt auf $-1$ in $\dfrac{3\pi}{2}\approx4{,}71$ und kehrt zu $0$ in $2\pi\approx6{,}28$ zurück. Kosinus ist $1$ in $x=0$ wert, sinkt auf $-1$ in $\pi\approx3{,}14$ und kehrt zu $1$ in $2\pi$ zurück.

::grafico{f="sin(x);cos(x)" xmin=-1 xmax=7 ymin=-1.5 ymax=1.5 titolo="Sinus und Kosinus schwanken zwischen −1 und 1. Nach einer vollen Drehung wiederholen sich die Werte."}
:::

:::esempio{#equazioni-goniometriche titolo="Gleichungen auf einem Intervall"}
$\sin x=\dfrac12$ zu lösen bedeutet, die Winkel zu finden, deren Punkt $P$ senkrechte Koordinaten $\dfrac12$ hat. Innerhalb einer Drehung gibt es zwei solche Punkte: die des Winkels $\dfrac\pi6$ und seines Spiegelbildes in der vertikalen Achse, die dem Winkel $\pi-\dfrac\pi6=\dfrac{5\pi}{6}$ entspricht. Die Sinus hat die Periode $2\pi$, also sind alle reellen Lösungen
$$
x=\frac\pi6+2k\pi\quad\text{oder}\quad x=\frac{5\pi}{6}+2k\pi,\qquad k\in\mathbb Z.
$$
Wenn die Frage ein Intervall vorgibt, werden die Lösungen, die zu ihr gehören, beibehalten: in $[2\pi,4\pi]$ sind sie $\dfrac{13\pi}{6}$ und $\dfrac{17\pi}{6}$, erhalten mit $k=1$.

Das Intervall $[0,\pi)$ enthält die Zahlen $x$ mit $0\le x<\pi$: der Endpunkt $0$ ist enthalten, der Endpunkt $\pi$ ist ausgeschlossen. Um $\sin(2x)=0$ auf $[0,\pi)$ zu lösen, setzen Sie $t=2x$. Aus $0\le x<\pi$ folgt $0\le t<2\pi$. In diesem Intervall $\sin t=0$ für $t=0$ und $t=\pi$. Die durch $2$ geteilte Zahl ergibt $x=0$ oder $x=\dfrac\pi2$. Der Wert $x=\pi$ macht $\sin(2x)$ Null, wird aber vom Intervall ausgeschlossen.
:::

:::esempio{#disequazioni-goniometriche titolo="Vergleiche mithilfe des Einheitskreises"}
Die $x$ von $[0,\pi]$ sind so zu suchen, dass $\sin x\ge\dfrac{\sqrt2}{2}$ Winkel, deren Punkt $P$ mindestens $\dfrac{\sqrt2}{2}\approx0{,}71$ bestellt hat, umgeben sind. Die Gleichheit $\sin x=\dfrac{\sqrt2}{2}$ ist bei $\dfrac\pi4$ und bei $\pi-\dfrac\pi4=\dfrac{3\pi}{4}$. Zwischen diesen beiden Winkeln ist der Punkt $P$ höher, so dass die Ungleichung erfüllt ist; zum Beispiel bei $\dfrac\pi2$ ist der Sinus $1$. An anderen Orten liegt der Punkt niedriger; zum Beispiel in $\dfrac\pi6$ ist den Sinus $0{,}5$ wert. Die Lösungen bilden das Intervall $\left[\dfrac\pi4,\dfrac{3\pi}{4}\right]$. Mit dem Zeichen $>$ statt $\ge$ wären die beiden Endpunkte ausgeschlossen.
:::

## Dreiecke und indirekte Messungen

:::definizione{#triangolo-rettangolo titolo="Verhältnisse im rechtwinkligen Dreieck"}
In einem rechtwinkligen Dreieck ist die **hypotenuse** die Seite gegenüber dem rechten Winkel und die **beine** die anderen beiden Seiten. Bei einem akuten Winkel $\alpha$ ist die Gegenkathete die Gegenkathete das $\alpha$ und die Ankathete das, das $\alpha$ zusammen mit der Hypotenuse bildet. Die Sinus-, Kosinus- und Tangente von $\alpha$ sind Seitenverhältnisse.

- $\sin\alpha=\dfrac{\text{Gegenkathete}}{\text{Hypotenuse}}$
- $\cos\alpha=\dfrac{\text{Ankathete}}{\text{Hypotenuse}}$
- $\tan\alpha=\dfrac{\text{Gegenkathete}}{\text{Ankathete}}$

Im Dreieck mit Katheten $3$ und $4$ und hypotenusa $5$ ist der Winkel $\alpha$ gegenüber dem Katheten $3$ $\sin\alpha=\dfrac35=0{,}6$, $\cos\alpha=\dfrac45=0{,}8$ und $\tan\alpha=\dfrac34=0{,}75$. Für den anderen Akutwinkel tauschen die beiden Katheten Namen, so dass sein Sinus $\dfrac45$ ist. Die drei Seiten durch die Hypotenuse zu teilen, gibt ein Dreieck mit den gleichen Winkeln und Hypotenuse $1$, das heißt, die eine der Einheit Kreis, so dass die beiden Definitionen übereinstimmen.

Eine Rampe $8\,\mathrm m$ lang, geneigt bei $30^\circ$ zur Horizontalen, ist die Hypotenuse eines rechtwinkligen Dreiecks. Der vertikale Aufstieg ist die Kathete gegenüber dem $30^\circ$ Winkel und misst $8\sin30^\circ=8\cdot\dfrac12=4\,\mathrm m$. Die horizontale Entfernung ist der angrenzende Kathete und misst $8\cos30^\circ=8\cdot\dfrac{\sqrt3}{2}=4\sqrt3\,\mathrm m\approx6{,}93\,\mathrm m$.

::grafico{linee="0,0 6.9282032303,0 6.9282032303,4 0,0" assi=0 uguale=1 xmin=-1 xmax=8 ymin=-1 ymax=5 etichette="3.2,-0.5,orizzontale;7.3,2,4 m;2.9,2.7,8 m;1.2,0.35,30°" titolo="Rampe, waagerechter Abstand und Höhenunterschied bilden ein rechtwinkliges Dreieck."}
:::

:::teorema{#teoremi-triangoli titolo="Sinussatz und Kosinussatz"}
In jedem Dreieck, lassen $a$, $b$, $c$ die Seiten und $\alpha$, $\beta$, $\gamma$ (alpha, beta, gamma) die jeweils entgegengesetzten Winkel. Die **Sinussatz** besagt, dass das Verhältnis einer Seite zum Sinus des gegenüberliegenden Winkels für die drei Seiten gleich ist. Die **-Kosinussatz** gibt eine Seite von den anderen beiden und den Winkel *included* zwischen ihnen.
$$
\frac a{\sin\alpha}=\frac b{\sin\beta}=\frac c{\sin\gamma},
\qquad c^2=a^2+b^2-2ab\cos\gamma.
$$
Beide werden durch Ziehen einer Höhe und Anwendung der Seitenverhältnisse und der Pythagoreen Satz auf die beiden rechtwinkligen Dreiecke erhalten.

- Eine Hautregel. Wenn $\alpha=30^\circ$, $\beta=45^\circ$ und $a=4$ von $\dfrac b{\sin\beta}=\dfrac a{\sin\alpha}$ gewonnen wird, wird $b=\dfrac{a\sin\beta}{\sin\alpha}=4\cdot\dfrac{\sqrt2}{2}\cdot2=4\sqrt2\approx5{,}66$ gewonnen.
- Kosinussatz. Wenn $a=5$, $b=8$ und $\gamma=60^\circ$, dann $c^2=25+64-2\cdot5\cdot8\cdot\dfrac12=49$, also $c=7$. Für $\gamma=90^\circ$ ist der Kosinus $0$ und die Formel wird zum Pythagoreen-Theorem, $c^2=a^2+b^2$.

Mit zwei Seiten und einem Winkel, der nicht zwischen ihnen enthalten ist, gibt die Sinussatz den Sinus eines zweiten Winkels an, und zwei zusätzliche Winkel haben denselben Sinuswert. Mit $\alpha=30^\circ$, $a=2$ und $b=2\sqrt2$ finden wir $\sin\beta=\dfrac{b\sin\alpha}{a}=\dfrac{\sqrt2}{2}$, also $\beta=45^\circ$ oder $\beta=135^\circ$. Die Winkel eines Dreiecks addieren sich zu $180^\circ$, also wird ein Wert von $\beta$ akzeptiert, wenn er einen positiven dritten Winkel hinterlässt, das heißt, wenn $\alpha+\beta<180^\circ$. Die Summen sind $75^\circ$ und $165^\circ$, daher gibt es zwei Dreiecke mit diesen Daten.

Die Fläche des Dreiecks beträgt $\dfrac12ab\sin\gamma$, da die Höhe relativ zur Seite $a$ $b\sin\gamma$ misst. Mit $a=6\,\mathrm{cm}$, $b=8\,\mathrm{cm}$ und $\gamma=30^\circ$ ist die Höhe $8\cdot\dfrac12=4\,\mathrm{cm}$ und die Fläche $\dfrac12\cdot6\cdot4=12\,\mathrm{cm^2}$.
:::

## Daten, Häufigkeiten und Darstellungen

:::definizione{#frequenze titolo="Variablen und Häufigkeiten"}
Eine statistische Erhebung erfasst eine **variable**, also eine Eigenschaft, auf einer Gruppe von Personen oder Objekten. Jeder aufgezeichnete Wert ist eine Beobachtung; die verschiedenen Werte der Variablen werden **Kategorien** genannt, wenn sie Etiketten sind und einfach Werte, wenn sie Zahlen sind. Eine Variable ist *qualitativ*, wenn sie Kategorien wie das verwendete Transportmittel benötigt, und *quantitativ*, wenn sie Zahlen benötigt. Eine quantitative Variable ist diskret, wenn sie von einer Zählung kommt, wie die Anzahl der Abwesenheiten, und kontinuierlich, wenn sie von einer Messung kommt, wie eine Dauer.

Die **absolute Frequenz** $n_i$ des Wertes $i$ ist die Anzahl der Beobachtungen, die diesem Wert entsprechen. Die Gesamtanzahl der Beobachtungen ist $N$, die **relative Häufigkeit** $f_i=\dfrac{n_i}{N}$ und die prozentuale Häufigkeit $100\cdot f_i$. Es wird angenommen, dass zwischen $80$ kontrollierten Teilen $12$ defekt und $68$ nicht. Die relative Häufigkeit der Fehler ist $\dfrac{12}{80}=0{,}15$ und der Prozentsatz $15\%$. Für die Nicht-Defekte gibt es $\dfrac{68}{80}=0{,}85$, das heißt $85\%$. Jedes Element gehört zu genau einer der beiden Kategorien, so dass die absoluten Frequenzen bis zu $N=80$ und die relativen Frequenzen bis zu $1$ addieren.

Der Nenner ist die Größe der betrachteten Gruppe. Wenn $3$ der $12$ defekten Teile einen Farbfehler haben, dann sind das $\dfrac3{12}=0{,}25$, das heißt $25\%$ der defekten Teile, und $\dfrac3{80}=0{,}0375$, das heißt $3{,}75\%$ aller Teile.
:::

:::definizione{#frequenze-cumulative titolo="Kumulierte Häufigkeiten"}
Die **kumulative Häufigkeit** eines Wertes ist die Anzahl der Beobachtungen, die kleiner oder gleich diesem Wert sind. Es erfordert Werte, die geordnet werden können und berechnet werden, indem die absoluten Frequenzen vom ersten Wert bis zum betrachteten hinzugefügt werden. Angenommen, die Abwesenheiten von $19$ Studenten in einem Monat werden wie in der Tabelle verteilt.

| Abwesenheit | Absolute Häufigkeit | Kumulative Häufigkeit |
| --- | --- | --- |
| $0$ | $4$ | $4$ |
| $1$ | $7$ | $4+7=11$ |
| $2$ | $5$ | $11+5=16$ |
| $3$ | $3$ | $16+3=19$ |

Die Zeile des Wertes $2$ zeigt, dass $16$ Schüler höchstens $2$ Abwesenheiten haben. Kumulative Frequenzen erhöhen oder bleiben gleich von einer Reihe zur nächsten, weil jede Zeile Beobachtungen hinzufügt und entfernt keine; die letzte ist die Summe $N$.

Der Unterschied zwischen zwei aufeinander folgenden kumulativen Frequenzen ist eine absolute Frequenz. Wenn die kumulativen Frequenzen bis $2$ und bis $3$ $13$ und $18$ betragen, sind die Beobachtungen gleich $3$ $18-13=5$; in der Tabelle der Abwesenheiten sind sie $19-16=3$.
:::

:::definizione{#istogrammi titolo="Diagramme und Histogramme"}
- In einem **pie Chart** ist jede Kategorie ein Sektor mit Winkel $360^\circ\cdot f$, wobei $f$ die relative Frequenz ist. Der "defekte" Modus mit $f=0{,}15$ entspricht einem Winkel von $360^\circ\cdot0{,}15=54^\circ$.
- In einem **bar-Diagramm** hat jede Kategorie einen Balken, dessen Höhe der Frequenz entspricht.
- Das**Histogramm**ist eine quantitative Variable, deren Werte in **Klassen**, d. h. in Abständen, zusammengefasst sind. Jede Klasse hat ein Rechteck, dessen *Bereich* die Frequenz ist. Die Basis ist die Klassenbreite und die Höhe die **Densität**, das heißt die Frequenz, die durch die Breite geteilt wird.

Bei den Klassen $[0,10)$ und $[10,20)$ gehört jede Beobachtung genau zu einer Klasse: der Wert $10$ ist von der ersten ausgeschlossen und liegt in der zweiten.

In der Abbildung zeigt die vertikale Achse die Dichte $d$. Das erste Rechteck hat Basis $2$ und Höhe $8$, so dass seine Klasse enthält $2\cdot8=16$ Beobachtungen. Die zweite hat Basis $5$ und Höhe $4$ und enthält $5\cdot4=20$ Beobachtungen; die dritte hat Basis $4$ und Höhe $3$ und enthält $12$. Das erste Rechteck ist das höchste und enthält weniger Beobachtungen als das zweite, weil es schmaler ist.

::grafico{poligoni="0,0 2,0 2,8 0,8;2,0 7,0 7,4 2,4;7,0 11,0 11,3 7,3" xmin=-1 xmax=12 ymin=-1 ymax=9 nomi="x,d" titolo="Die Flächeninhalte der Rechtecke betragen 16, 20 und 12. Die Höhen sind Häufigkeitsdichten."}
:::

:::esempio{titolo="Genaue Angaben und gruppierte Daten"}
Eine Tabelle listet die Klassen $[0,10)$ und $[10,20)$ mit Frequenzen $4$ und $6$ auf. Die Tabelle zeigt, dass $4$ Beobachtungen unter $10$ liegen. Die Anzahl der Beobachtungen unter $5$ bleibt unbekannt, da die einzelnen Werte nicht aufgeführt sind: alle vier, keine oder nur einige davon könnten sein.

Aus dem gleichen Grund kann der Mittelwert, d.h. die Summe der Beobachtungen, geteilt durch ihre Zahl, nur annähernd berechnet werden. Jede Beobachtung wird der Mittelpunkt ihrer Klasse zugewiesen, $5$ für die erste und $15$ für die zweite, die $\dfrac{4\cdot5+6\cdot15}{10}=11$ ergibt. Die Zahl $11$ ist eine Schätzung, denn mit vier Daten von $1$ und sechs von $12$ wäre die Tabelle die gleiche und der Durchschnitt $\dfrac{4\cdot1+6\cdot12}{10}=7{,}6$.
:::

## Mittelwert, Median und Modalwert

:::definizione{#media titolo="Arithmetisches und gewichtetes Mittel"}
Das **arithmetische Mittel** der $N$ Beobachtungen $x_1,\dots,x_N$ ist ihre Summe geteilt durch $N$. Es wird durch $\bar x$, gelesen "x bar": $\bar x=\dfrac{x_1+\cdots+x_N}{N}$ bezeichnet. Angenommen, drei Schüler lösten $2$, $4$ und $6$ Übungen in einer Woche. Die Summe ist $12$, also $\bar x=\dfrac{12}{3}=4$ Übungen. Im Allgemeinen ist die Summe der Beobachtungen $N\bar x$; hier $3\cdot4=12$.

Wenn die Daten in einer Frequenztabelle erhoben werden, wird jeder Wert $v_i$ $n_i$ mal gezählt. Das Mittel ist dann
$$
\bar x=\frac{\sum_i n_iv_i}{\sum_i n_i},
$$
wobei das Symbol $\sum_i$, das Summenzeichen genannt wird, die Summe der Begriffe rechts von der Tabelle bezeichnet, eine für jede Zeile $i$ der Tabelle. Der Mittelwert wird **gewichtet** genannt, weil die Frequenzen als Gewichte wirken. Für die Tabelle der Abwesenheiten mit Werten $0,1,2,3$ und Frequenzen $4,7,5,3$,
$$
\bar x=\frac{4\cdot0+7\cdot1+5\cdot2+3\cdot3}{4+7+5+3}=\frac{26}{19}\approx1{,}37.
$$

Die gleiche Berechnung kombiniert zwei Gruppen, deren Mittel bekannt sind. Eine Gruppe von $20$ Personen mit mittlerem $24$ hat Summe $20\cdot24=480$; eine Gruppe von $10$ Personen mit mittlerem $27$ hat Summe $10\cdot27=270$. Die $30$ Menschen haben zusammen $750$ Summe und bedeuten $\dfrac{750}{30}=25$.
:::

:::attenzione
Das Mittel zweier kombinierter Gruppen unterscheidet sich vom Mittel der beiden Mittel, wenn die Gruppen unterschiedliche Größen und unterschiedliche Mittel haben. Im Beispiel $\dfrac{24+27}{2}=25{,}5$, während der Durchschnitt der $30$ Menschen ist $25$. Die erste Gruppe hat doppelt so viel Gewicht, weil sie doppelt so viele Menschen enthält.
:::

:::definizione{#mediana-moda titolo="Median und Modus"}
Der **median** ist der Wert in der zentralen Position, wenn die Beobachtungen in zunehmender Reihenfolge geschrieben werden.

- Mit einer ungeraden Anzahl von Beobachtungen ist es das zentrale: in $2,4,5,7,8$ ist es das dritte, nämlich $5$.
- Mit einer geraden Zahl ist es das Mittel der beiden zentralen Beobachtungen. Die Beobachtungen $4,7,2,13,6,8$, in Ordnung, sind $2,4,6,7,8,13$. Die beiden Kraftwerke sind die dritte und die vierte, also ist der Median $\dfrac{6+7}{2}=6{,}5$.

Die zentrale Position ist in der bestellten Liste zu finden. In der Ausgangsliste sind die beiden Daten $2$ und $13$, die im Durchschnitt $7{,}5$ sind.

Der **mode** ist der Wert mit der höchsten Frequenz. In der Tabelle der Abwesenheiten ist der Modus $1$, die Frequenz $7$ hat. Der Datensatz $2,2,5,9,9$ hat zwei Modi, $2$ und $9$.

In einer Frequenztabelle wird der Median mit den kumulativen Frequenzen gefunden. Die Tabelle der Abwesenheiten hat $19$ Beobachtungen, so dass die zentrale ist die zehnte. Die kumulative Frequenz geht von $4$ auf $11$ in der Zeile des Wertes $1$, so dass die zehnte Beobachtung $1$ und der Median $1$ entspricht.

Der Mittelwert hängt von allen Beobachtungen, dem Median von ihrer Reihenfolge und von den zentralen ab, vom Modus auf den Frequenzen. Wenn in den Daten $2,4,6,7,8,13$ der Wert $13$ $73$ wird, steigt der Wert um $60$ und der Durchschnitt um $\dfrac{60}{6}=10$, während die mittleren Daten $6$ und $7$ bleiben und der Median $6{,}5$ bleibt.
:::

:::esempio{titolo="Ein fehlender oder entfernter Wert"}
Fünf Messungen haben einen Mittelwert von $18$, also ist ihre Summe $5\cdot18=90$.

- Fehlende Beobachtung. Wenn vier der Messungen $15$, $17$, $20$ und $22$ sind, beträgt ihre Summe $74$ und die fünfte Messung $90-74=16$.
- Beobachtung entfernt. Wird eine Messung in Höhe von $26$ entfernt, bleiben vier Messungen mit Summe $90-26=64$ und Mittelwert $\dfrac{64}{4}=16$ bestehen.
- Zusätzliche Beobachtung. Die Zugabe einer Messung gleich $30$ ergibt sechs Messungen, mit Summe $90+30=120$ und Mittelwert $\dfrac{120}{6}=20$.

Wenn eine Beobachtung entfernt oder hinzugefügt wird, ändern sich sowohl die Summe als auch der Divisierer.
:::

## Streuung und Datentransformation

:::definizione{#varianza titolo="Deskriptive Varianz und Standardabweichung"}
Die Varianz misst, wie weit die Beobachtungen von ihrem Mittelwert entfernt sind. Die Datensätze $2,4,6$ und $0,4,8$ haben den gleichen Mittelwert $4$, und in der Sekunde sind die Beobachtungen weiter von $4$ entfernt.

Ich **Abfall** von einer Zahl ist der Unterschied $x_i-\bar x$ zwischen Daten und Durchschnitt. Die **deskriptive Varianz** ist das Mittel der Quadratabweichungen:
$$
\sigma^2=\frac1N\sum_{i=1}^N(x_i-\bar x)^2.
$$
Das Symbol $\sigma$ ist das griechische Buchstabensigma; die Summe $\sum_{i=1}^N$ hat für jede Beobachtung einen Begriff, vom ersten bis zum $N$-ten. Die Quadratwurzel der Varianz, $\sigma=\sqrt{\sigma^2}$, ist die **Standardabweichung**, auch Wurzel-Mittel-Quadrat-Abweichung genannt.

Für die Daten $2,4,6$, die $4$ bedeuten, betragen die Abweichungen $-2$, $0$ und $2$, mit Summe $0$. Ihre Quadrate sind $4$, $0$ und $4$, mit Summe $8$. Die Varianz beträgt $\sigma^2=\dfrac83\approx2{,}67$ und die Standardabweichung ist $\sigma=\sqrt{\dfrac83}\approx1{,}63$ Übungen.

Die Summe der Abweichungen ist $0$ für jede Reihe, weil die Summe der Daten, die $N\bar x$ ist, $N$ mal den Durchschnitt subtrahiert. Deshalb werden die Quadrate, die positiv oder null sind, hinzugefügt, und die Varianz ist immer positiv oder Null. Die Standardabweichung hat die Einheit der Daten, die Varianz die Quadrateinheit.

Die Erweiterung der Quadrate und die Verwendung von $\sum_i x_i=N\bar x$ gibt eine zweite Formel: die Varianz ist das Mittel der Quadrate der Beobachtungen abzüglich des Quadrats des Mittelwerts, $\sigma^2=\dfrac{\sum_i x_i^2}{N}-\bar x^2$. Mit den Daten $2,4,6$ erhalten wir $\dfrac{4+16+36}{3}-4^2=\dfrac{56}{3}-\dfrac{48}{3}=\dfrac83$.

Für $N>1$ gibt es auch eine Varianz mit dem Divisor $N-1$, die für die Daten $2,4,6$ $\dfrac82=4$ entspricht; die Frage gibt an, welche der beiden benötigt wird. Der **Bereich** ist der Unterschied zwischen der größten und der kleinsten Beobachtung, hier $6-2=4$, und verwendet nur die beiden extremen Beobachtungen.
:::

:::teorema{#trasformazioni-dati titolo="Wirkung einer affinen Transformation"}
Eine **-affine Transformation** der Daten ersetzt jede Beobachtung $x_i$ durch $y_i=ax_i+b$, wobei $a$ und $b$ zwei feste Zahlen sind. Die mittlere, Varianz und Standardabweichung der neuen Daten sind
$$
\bar y=a\bar x+b,\qquad \sigma_y^2=a^2\sigma_x^2,\qquad \sigma_y=|a|\,\sigma_x.
$$
Tatsächlich ist die Abweichung einer neuen Beobachtung $y_i-\bar y=(ax_i+b)-(a\bar x+b)=a(x_i-\bar x)$. Die Zahl $b$ storniert und jede Abweichung wird mit $a$ multipliziert, so dass ihr Quadrat mit $a^2$ multipliziert wird.

Mit $a=2$ und $b=1$ werden die Daten $2,4,6$ $5,9,13$. Ihr Mittelwert ist $\dfrac{27}{3}=9$, das ist $2\cdot4+1$. Die Abweichungen sind $-4,0,4$ und ihre Quadrate addieren sich zu $32$, also ist die Varianz $\dfrac{32}{3}$, das ist $2^2\cdot\dfrac83$, und die Standardabweichung $\sqrt{\dfrac{32}{3}}=2\sqrt{\dfrac83}$.

- Mit der Hinzufügung von $3$ zu allen Beobachtungen ($a=1$, $b=3$) erhöht sich der Mittelwert um $3$ und lässt die Varianz und die Standardabweichung unverändert.
- Die Verdoppelung aller Beobachtungen ($a=2$, $b=0$) verdoppelt den Mittelwert und die Standardabweichung und multipliziert die Varianz um $4$.
- Bei $a=-2$ verdoppelt sich die Standardabweichung, weil sie eine Quadratwurzel ist und positiv bleibt; deshalb erscheint $|a|$ in der Formel.
- Wiederholen jeder Beobachtung die gleiche Anzahl von Zeiten lässt den Mittelwert und die beschreibende Varianz unverändert, da die Summen und die Anzahl der Beobachtungen mit dem gleichen Faktor multipliziert werden. Die Daten $2,4,6$ zweimal schreiben, der Mittelwert ist $\dfrac{24}{6}=4$ und die Varianz ist $\dfrac{16}{6}=\dfrac83$ wie zuvor.
- Eine Nullvarianz bedeutet, dass alle quadrierten Abweichungen Null sind, d.h. alle Beobachtungen gleich dem Mittelwert. Die Gruppen $3,3,3$ und $7,7,7$ haben beide eine Varianz $0$. Zusammen haben sie $5$ und Abweichungen $-2$ oder $2$, also Varianz $4$. Die Verteilung wird aus dem Mittelwert der kombinierten Daten gemessen.
:::

## Zählverfahren, Reihenfolge und Wiederholungen

:::definizione{#principi-conteggio titolo="Produktregel und Fallauswahl"}
Kombinatorik zählt, wie viele Möglichkeiten eine Wahl getroffen werden kann, ohne sie aufzulisten.

Die **Produktregel** betrifft eine Entscheidung, die in aufeinander folgenden Stufen getroffen wird: Wenn die Anzahl der Möglichkeiten auf jeder Stufe gleich ist, wie auch immer das Ergebnis der vorhergehenden Stufen ist, ist die Gesamtzahl das Produkt dieser Zahlen. Eine Speisekarte bietet $3$ Vorspeisen, $5$ Hauptgerichte und $2$ Desserts. Für jeden Starter gibt es $5$ Hauptkurse, so dass es $3\cdot5=15$ Starter-Hauptpaare gibt. Für jedes Paar gibt es $2$ Desserts, so dass es $15\cdot2=30$ komplette Mahlzeiten.

Die **Summeregel** betrifft die Wahl zwischen alternativen Fällen ohne gemeinsame Elemente: Die Möglichkeiten der Fälle werden hinzugefügt. Jemand, der ein einzelnes Gericht bestellt, das unter den Hauptgerichten und Desserts ausgewählt wurde, hat $5+2=7$ Möglichkeiten.

Wenn zwei Fälle gemeinsame Elemente haben, zählt die Summe sie zweimal, so dass ihre Zahl einmal subtrahiert wird. Unter den ganzen $1$ zu $20$ Mehrfach- $2$ sind $10$ und Mehrfach- $5$ sind $4$, d.h $5,10,15,20$. Die Zahlen $10$ und $20$ sind Vielfache von beiden, so dass die Vielfache von $2$ oder $5$ $10+4-2=12$ sind.
:::

:::definizione{#permutazioni-combinazioni titolo="Variationen, Permutationen und Kombinationen"}
Das **faktorielle** einer Ganzzahl $n\ge1$, geschrieben $n!$, ist das Produkt der Ganzzahl von $n$ bis $1$, d.h. $n!=n(n-1)\cdots1$. Zum Beispiel $3!=6$, $4!=24$ und $5!=120$. Nach Vereinbarung, $0!=1$. In den folgenden Zahlen $n$ und $k$ sind ganze Zahlen mit $0\le k\le n$.

- **Permutationen.** Die Ordnungen von $n$ verschiedenen Objekten sind $n!$, weil der erste Platz in $n$ Weisen, der zweite in $n-1$ und so weiter ausgefüllt werden kann. Die Buchstaben $\mathrm A$, $\mathrm B$, $\mathrm C$ haben $3!=6$ Bestellungen: $\mathrm{ABC}$, $\mathrm{ACB}$, $\mathrm{BAC}$, $\mathrm{BCA}$, $\mathrm{CAB}$, $\mathrm{CBA}$.
- **Vorgaben.** Die Wahl von $k$ Objekten zwischen $n$, indem jeder einen anderen Platz oder eine andere Rolle, ohne Wiederholungen, sind $n(n-1)\cdots(n-k+1)$, ein Produkt von $k$ Faktoren. Ein Präsident und ein Sekretär unter $5$ Menschen können auf $5\cdot4=20$ Weisen gewählt werden.
- **Kombinationen.** Wenn die Ordnung nicht wichtig ist, erscheint jede Gruppe von $k$ Objekten $k!$ mal unter den Arrangements, einmal für jede ihrer Bestellungen. Die Zahl der Gruppen ist daher die Anzahl der durch $k!$ geteilten Regelungen. Es ist der binomiale Koeffizient $\binom nk$, gelesen "$n$ wählen $k$", der $\binom nk=\dfrac{n!}{k!\,(n-k)!}$ entspricht. Ein Paar unter $5$ Personen kann auf $\dfrac{20}{2}=10$ Arten gewählt werden; mit der Formel, $\dfrac{5!}{2!\,3!}=\dfrac{120}{2\cdot6}=10$.
- Sequenzen mit Wiederholung. Wenn jeder Platz mit $n$ Symbolen gefüllt werden kann, geben $k$ Stellen $n^k$ Sequenzen an. Die Codes von $3$ Ziffern, jeweils von $0$ bis $9$, sind $10^3=1000$.
- Anagramme mit wiederholten Buchstaben. Die Faktorialzahl der Buchstaben wird durch die Faktorialzahl der Wiederholungen jedes Buchstabens geteilt. Das Wort "Mamma" hat $5$ Buchstaben, mit m $3$ Mal wiederholt und $2$ Mal wiederholt, so dass es $\dfrac{5!}{3!\,2!}=\dfrac{120}{12}=10$ verschiedene Anagramme hat.

Ein Antrag des Typs "mindestens eins" wird gezählt, indem die entgegengesetzten Fälle von der Gesamtzahl abgezogen werden. Die Codes von $3$ Ziffern ohne $7$ verwenden $9$ Ziffern pro Ort und sind $9^3=729$, also sind die Codes mit mindestens einem $7$ $1000-729=271$.

Eine Zählung beschreibt Möglichkeiten. Es wird zu einer Wahrscheinlichkeit, als das Verhältnis von günstigen zu möglichen Fällen, nur unter der Annahme, dass die gezählten Fälle sind gleichermaßen wahrscheinlich.
:::

:::esempio{titolo="Bedingungen für den ersten Platz und benachbarte Positionen"}
Mit den Punkten $0,1,2,3,4$ zählen wir die dreistelligen Zahlen mit allen verschiedenen Ziffern. Die erste Ziffer hat $4$ Möglichkeiten, da eine dreistellige Zahl nicht mit $0$ beginnt. Die zweite hat $4$, weil sie die erste ausschließt und $0$ erlaubt. Die dritte hat $3$, weil sie die ersten beiden ausschließt. Durch die Produktregel gibt es $4\cdot4\cdot3=48$ Zahlen.

Fünf Leute stehen in einer Reihe und zwei von ihnen, Anna und Bruno, stehen nebeneinander. Die beiden Personen werden als ein einziger Block behandelt, so dass $4$ Objekte zu bestellen sind, der Block und die anderen drei Personen, mit $4!=24$ Bestellungen. Im Block gibt es $2$ Bestellungen, Anna-Bruno und Bruno-Anna. Es gibt also $2\cdot24=48$ Reihen, das Doppelte der $4!$ Bestellungen, denn auch die Ordnung im Block zählt.
:::
