---
titolo: "Trigonometrie im rechtwinkligen Dreieck"
sommario: "Rechtwinklige Dreiecke, Winkel, trigonometrische Funktionen und Projektionen zur Berechnung von Abständen, Richtungen und Komponenten."
---

## Seiten eines rechtwinkligen Dreiecks

:::definizione{titolo="Katheten und Hypotenuse"}
Ein Dreieck heißt **rechtwinklig**, wenn es einen rechten Winkel hat. Die beiden Seiten, die diesen Winkel einschließen, heißen Katheten. Die gegenüberliegende Seite heißt Hypotenuse. In Bezug auf einen der beiden spitzen Winkel heißt die ihm gegenüberliegende Kathete *Gegenkathete* und die andere *Ankathete*. Wechselt man den Bezugswinkel, bleibt die Hypotenuse dieselbe, während die beiden Katheten ihre Rollen tauschen.

Die Unterscheidung erscheint in den Problemen mit zwei senkrechten Distanzen. Wenn man zum Beispiel einen Punkt erreicht, indem man zuerst vier Zentimeter horizontal und dann drei senkrecht verläuft, sind die beiden Abschnitte Katheten. Der direkte Abstand vom Anfangspunkt zum Ende ist der Hypotenuse.
:::

::::teorema{#pitagora titolo="Satz des Pythagoras"}
In einem rechtwinkligen Dreieck mit Katheten der Längen $a$ und $b$ und Hypotenuse der Länge $c$,
$$
c^2=a^2+b^2.
$$
Da Längen positiv sind, gibt die Identität $c=\sqrt{a^2+b^2}$. Wenn die Hypotenuse und die Kathete $a$ bekannt sind, hat die andere Kathete Länge $b=\sqrt{c^2-a^2}$.

:::dimostrazione
Legen Sie eine Kopie des Dreiecks in jeder Ecke eines Quadrats der Seite $a+b$. Auf jeder Seite des äußeren Quadrats befinden sich die beiden angrenzenden Dreiecke in einem Strecke von Länge $a$ und einer Länge $b$. Ihre vier Hypotenusen bilden die Seiten der inneren Figur. Jeder Innenwinkel ist ein rechter Winkel, weil er zusammen mit den beiden spitzen Winkeln des Dreiecks einen geraden Winkel bildet. Die innere Figur ist also ein Quadrat von Seite $c$.

Die Fläche des äußeren Quadrats ist $(a+b)^2$. Viermal so viel wie der Bereich eines Dreiecks abziehen
$$
c^2=(a+b)^2-4\cdot\frac{ab}{2}=a^2+b^2.
$$
:::
::::

:::esempio{titolo="Direkte Entfernung und rechtwinkliger Weg"}
Ein Punkt bewegt sich $4\,\mathrm{cm}$ nach rechts von $A$ auf $B$, dann $3\,\mathrm{cm}$ nach oben von $B$ auf $C$. Der Winkel bei $B$ ist ein rechter Winkel. Die Entfernung von $A$ bis $C$ ist
$$
c=\sqrt{4^2+3^2}\,\mathrm{cm}
=\sqrt{25}\,\mathrm{cm}
=5\,\mathrm{cm}.
$$
Die Länge des Weges entlang der Katheten ist $7\,\mathrm{cm}$. Bei einem Verschiebungsproblem gibt die Hypotenuse den Abstand zwischen der Ausgangs- und Endposition an, während die Länge des Pfades von den tatsächlich zurückgelegten Strecken abhängt.

::grafico{assi=0 uguale=1 xmin=-0.55 xmax=4.95 ymin=-0.52 ymax=3.55 linee="0,0 4,0 4,3 0,0;3.72,0 3.72,0.28 4,0.28" etichette="-0.15,-0.19,A;4.08,-0.19,B;4.08,3.05,C;1.79,-0.23,4 cm;4.18,1.38,3 cm;1.54,1.67,5 cm" titolo="Die Katheten zeigen die waagerechte und die senkrechte Verschiebung. Die Hypotenuse gibt den direkten Abstand an."}
:::

:::osservazione{titolo="Prüfen, ob ein Dreieck einen rechten Winkel hat"}
Die Pythagoreische Beziehung kann auch verwendet werden, um ein rechtwinkliges Dreieck zu identifizieren. Angenommen, ein Dreieck hat Seitenlängen $a,b,c$, mit $c$ die längste, und das $c^2=a^2+b^2$. Konstruieren Sie ein rechtwinkliges Dreieck mit Katheten von Längen $a$ und $b$. Durch das Pythagorean Theorem hat seine Hypotenuse Länge $c$. Alle drei Paare der entsprechenden Seiten sind also gleich, so dass die beiden Dreiecke kongruent sind. Somit ist der Winkel gegenüber $c$ im ursprünglichen Dreieck auch ein rechter Winkel.

Zum Beispiel geben Seitenlängen von $8\,\mathrm{cm}$, $15\,\mathrm{cm}$ und $17\,\mathrm{cm}$ $8^2+15^2=64+225=289=17^2$. Wir können also die $17\,\mathrm{cm}$ Seite als Hypotenuse nehmen und die trigonometrischen Verhältnisse auf die akuten Winkel anwenden.
:::

## Gradmaß, Bogenmaß und Bogenlänge

:::definizione{#radianti titolo="Bogenmaß"}
Eine volle Wende misst $360^\circ$. In einem Radiuskreis $r>0$ subtendiert ein Zentralwinkel einen Bogen. Wenn der Bogen die Länge $s$ hat, ist das positive Radiantmaß des Winkels das Verhältnis $\theta=\dfrac{s}{r}$. Ein **Strahler** ist der Winkel, der einen Bogen so lang wie der Radius erkennt.

Der Umfang beträgt $2\pi r$, also misst eine volle Wende $2\pi\,\mathrm{rad}$. Ein gerader Winkel misst daher $180^\circ=\pi\,\mathrm{rad}$. Die beiden Messungen beschreiben den gleichen Winkel. Das Verhältnis des Radiantenmaßes zum Gradmaß ist daher konstant.
$$
\begin{aligned}
\theta_{\mathrm{rad}}&=\theta_{\mathrm{gradi}}\frac{\pi}{180},\\[6pt]
\theta_{\mathrm{gradi}}&=\theta_{\mathrm{rad}}\frac{180}{\pi}.
\end{aligned}
$$
:::

:::esempio{titolo="Ein Bogen von der Länge des Radius"}
Bei einem Kreis mit Radius $2\,\mathrm{cm}$ hat ein Bogen die Länge $2\,\mathrm{cm}$, wenn der Zentralwinkel $1\,\mathrm{rad}$ ist. Auf einem Kreis mit dem doppelten Radius unterwirft derselbe Winkel einen Bogen doppelt so lang. Das ist darauf zurückzuführen, dass das Verhältnis von Bogenlänge zu Radius unverändert ist.

::grafico{assi=0 uguale=1 xmin=-2.35 xmax=2.8 ymin=-2.26 ymax=2.3 curve="2*cos(t),2*sin(t),0,1;2*cos(t),2*sin(t),1,6.283185307179586;0.65*cos(t),0.65*sin(t),0,1" linee="2,0 0,0 1.080604612,1.682941970" etichette="0.73,0.19,1 rad;1.14,-0.22,r = 2 cm;1.72,1.27,Arco di 2 cm" legenda=0 titolo="Das Verhältnis von Bogenlänge zu Radius ist eins. Der Winkel beträgt daher ein Radiant."}
:::

:::esempio{titolo="Vom Gradmaß zur Bogenlänge und zurück"}
Ein Rad mit Radius $24\,\mathrm{cm}$ dreht sich um $150^\circ$. Um die Länge des Bogens zu berechnen, der von einem Punkt auf dem Rand verfolgt wird, drücken Sie zunächst den Winkel in Radianten aus.
$$
\begin{aligned}
\theta&=150\cdot\frac{\pi}{180}\,\mathrm{rad}
=\frac{5\pi}{6}\,\mathrm{rad},\\[6pt]
s&=24\,\mathrm{cm}\cdot\frac{5\pi}{6}
=20\pi\,\mathrm{cm}.
\end{aligned}
$$
Zur Kontrolle, beobachten Sie, dass $150^\circ$ fünf Zwölftel einer Kurve. Fünf Zwölftel des Umfangs, das ist $48\pi\,\mathrm{cm}$, gibt tatsächlich $20\pi\,\mathrm{cm}$. Für die inverse Berechnung teilen Sie die Bogenlänge durch den Radius, um den Winkel in Radianten zu erhalten. Zum Beispiel entspricht ein Bogen der Länge $7\pi\,\mathrm{m}$ auf einem Kreis von Radius $9\,\mathrm{m}$ $\dfrac{7\pi}{9}\,\mathrm{rad}$ oder $140^\circ$.
:::

:::attenzione{titolo="Einheiten in der Formel für die Bogenlänge"}
Die Formel $s=r\theta$ verwendet den numerischen Wert des Winkels in Radianten. Wenn ein Winkel $90^\circ$ misst und der Radius $4\,\mathrm{m}$ beträgt, ist der Bogen ein Viertel des Umfangs. Die Umwandlung gibt $\theta=\dfrac{\pi}{2}\,\mathrm{rad}$, dann $s=2\pi\,\mathrm{m}$. Mit der Zahl $90$ in der Formel würde geben $360\,\mathrm{m}$, mehr als der gesamte Umfang.

Für die Bewegung entlang der Felge wird der zurückgelegte Abstand von der Größe des ausgewehten Winkels berechnet. Zum Beispiel hat eine Drehung im Uhrzeigersinn von $90^\circ$ einen signierten Winkel von $-\dfrac{\pi}{2}\,\mathrm{rad}$, aber die Strecke, die entlang der Felge zurückgelegt wird, ist positiv, $2\pi\,\mathrm{m}$.
:::

## Sinus, Kosinus und Tangens im Dreieck

:::definizione{#rapporti titolo="Trigonometrische Verhältnisse eines spitzen Winkels"}
$\theta$ sei ein spitzer Winkel in einem rechtwinkligen Dreieck. $a$ bezeichnen die Kathete gegenüber $\theta$, $b$ die Ankathete, und $c$ die Hypotenuse. Die drei
$$
\begin{aligned}
\sin\theta&=\frac{a}{c},\\[6pt]
\cos\theta&=\frac{b}{c},\\[6pt]
\tan\theta&=\frac{a}{b}.
\end{aligned}
$$
Die Seiten werden in derselben Einheit gemessen, so dass die Verhältnisse dimensionslos sind. Rechte Dreiecke mit dem gleichen Akutwinkel sind ähnlich, so dass ihre entsprechenden Seitenlängen proportional sind. Die drei Verhältnisse hängen also nur vom Winkel ab, auch wenn das Dreieck vergrößert ist. Die Trennung von Sinus durch Kosinus ergibt $\dfrac{\frac{a}{c}}{\frac{b}{c}}=\dfrac{a}{b}$, den Tangens.
:::

:::esempio{titolo="Ähnliche Dreiecke und Kathetenverhältnis"}
In einem rechtwinkligen Dreieck hat die Kathete gegenüber $\theta$ Länge $1\,\mathrm{m}$ und die Ankathete hat Länge $2\,\mathrm{m}$. In einem zweiten Dreieck messen die entsprechenden Katheten $2\,\mathrm{m}$ und $4\,\mathrm{m}$. Jede Seite des zweiten Dreiecks ist doppelt so lang. Die Tangenten sind daher beide $\dfrac{1}{2}$. Der gleiche Skalierungsfaktor löscht die Verhältnisse für Sinus und Kosinus ab.

::grafico{assi=0 uguale=1 xmin=-0.4 xmax=7.85 ymin=-0.6 ymax=2.55 curve="0.59*cos(t),0.59*sin(t),0,0.463647609;3+0.59*cos(t),0.59*sin(t),0,0.463647609" legenda=0 linee="0,0 2,0 2,1 0,0;1.8,0 1.8,0.2 2,0.2;3,0 7,0 7,2 3,0;6.77,0 6.77,0.23 7,0.23" etichette="0.72,-0.29,2 m;2.12,0.44,1 m;4.64,-0.29,4 m;7.14,0.92,2 m;0.67,0.12,θ;3.69,0.12,θ" titolo="Im zweiten Dreieck sind die Seiten doppelt so lang wie im ersten. Das Verhältnis von Gegenkathete zu Ankathete bleibt gleich."}
:::

:::esempio{titolo="Höhenunterschied aus der horizontalen Entfernung"}
Ein Punkt wird bei einem Höhenwinkel von $30^\circ$ beobachtet. Der horizontale Abstand vom Beobachter zur vertikalen Geraden durch den Punkt ist $9\,\mathrm{m}$. Der Aufstieg $h$ ist die Gegenkathete, während die neun Meter die Ankathete messen. Das Verhältnis der beiden ist also den Tangens.
$$
\begin{aligned}
\frac{h}{9\,\mathrm{m}}&=\tan 30^\circ=\frac{1}{\sqrt{3}},\\[6pt]
h&=\frac{9}{\sqrt{3}}\,\mathrm{m}=3\sqrt{3}\,\mathrm{m}.
\end{aligned}
$$
Die Sichtlinie ist die Hypotenuse. Um es aus den gleichen Informationen zu finden, verwenden Sie Cosin, das das horizontale Kathete auf die Hypotenuse bezieht. Die Wahl der Funktion hängt daher davon ab, welche zwei Seiten in die Berechnung einfließen.
:::

:::osservazione{titolo="Steigung, Winkel und Einheit"}
Der Hang eines geraden, bergauf verlaufenden Abschnitts ist sein Aufstieg, geteilt durch seinen horizontalen Abstand. Bei $3\,\mathrm{m}$ und $12\,\mathrm{m}$ sind es $\dfrac{1}{4}$, $25\%$. Bei einem Winkel $\theta$, der von der Horizontalen gemessen wird, entspricht dieses Verhältnis $\tan\theta$. Folglich misst der Winkel $\arctan\left(\dfrac{1}{4}\right)$, etwa $14{,}0^\circ$.

Die Zahl $25$ gibt den Anstieg in Meter pro hundert horizontale Meter. Der Winkel in Grad beschreibt die Neigung der Dehnung zur Horizontalen. Ein Grad von $100\%$ entspricht einem Winkel von $45^\circ$, da der Anstieg und der horizontale Abstand dann gleich sind.
:::

## Exakte Funktionswerte für besondere Winkel

:::osservazione{titolo="Dreieck mit einem Winkel von fünfundvierzig Grad"}
In einem rechtwinkligen Dreieck mit gleichen Katheten sind die akuten Winkel gleich. Sie belaufen sich auf $90^\circ$, also beide Messung $45^\circ$. Wenn jede Kathete die Länge $1$ hat, hat die Hypotenuse die Länge $\sqrt{2}$ durch den Pythagoreensatz. Daher
$$
\sin45^\circ=\cos45^\circ=\frac{1}{\sqrt{2}}
=\frac{\sqrt{2}}{2},
\qquad \tan45^\circ=1.
$$
Die Wahl der Katheten der Länge der Einheit vereinfacht die Berechnung. In einem Dreieck mit einer anderen Größe haben die Verhältnisse die gleichen Werte, weil die Winkel gleich sind.
:::

:::osservazione{titolo="Dreieck mit Winkeln von dreißig und sechzig Grad"}
Ein gleichseitiges Dreieck der Seite $4$ hat drei Winkel von $60^\circ$. Seine Höhe teilt die Basis in zwei Strecken der Länge $2$ und der Winkel an der Spitze in zwei Winkel von $30^\circ$. Dies gibt zwei rechtwinklige Dreiecke mit Hypotenuse $4$. Die Höhe hat eine Länge von $\sqrt{4^2-2^2}=2\sqrt{3}$.

Für den Winkel von $30^\circ$ ist der andere Kathete die Hälfte der Basis und der angrenzende ist die Höhe. Der Sinus beträgt also $\dfrac{2}{4}=\dfrac{1}{2}$ und die Kosinus $\dfrac{2\sqrt{3}}{4}=\dfrac{\sqrt{3}}{2}$ wert. Für den Winkel von $60^\circ$ tauschen die beiden Katheten die Rolle aus. Die Werte des Sinus und des Kosinus werden daher ausgetauscht.

::grafico{assi=0 uguale=1 xmin=-0.55 xmax=4.6 ymin=-0.45 ymax=3.85 linee="0,0 4,0 2,3.464101615 0,0;2,0 2,3.464101615;1.78,0 1.78,0.22 2,0.22" etichette="0.48,0.28,60°;1.65,2.22,30°;0.75,-0.23,2;2.82,-0.23,2;2.23,1.50,2√3;0.55,1.65,4" titolo="Die Höhe halbiert den Spitzenwinkel und teilt die Basis in zwei gleich lange Abschnitte."}
:::

:::esempio{titolo="Eine Länge unter Beibehaltung der Wurzel berechnen"}
Eine Rampe der Länge $8\,\mathrm{m}$ macht einen Winkel von $30^\circ$ mit der Horizontalen. Die horizontale Projektion beträgt $8\cos30^\circ\,\mathrm{m}=4\sqrt{3}\,\mathrm{m}$ und der Anstieg beträgt $8\sin30^\circ\,\mathrm{m}=4\,\mathrm{m}$. Die genauen Werte können mit dem Pythagoreen-Theorem überprüft werden. Die Quadrate der beiden Zahlenwerte sind $48$ und $16$. Ihre Summe ist $64$, was bestätigt, dass die Hypotenuse acht Meter lang ist.
:::

:::osservazione{titolo="Sinus und Kosinus von Komplementärwinkeln"}
In einem rechtwinkligen Dreieck ergänzen sich die beiden akuten Winkel. Die Kathete gegenüber einem Winkel ist daher neben dem anderen. Sein Verhältnis zur Hypotenuse ist gleich, also $\sin\theta=\cos(90^\circ-\theta)$ für einen akuten Winkel $\theta$. In ähnlicher Weise, $\cos\theta=\sin(90^\circ-\theta)$.

Die Identität hilft uns, eine Projektion zu berechnen, wenn das Diagramm den Winkel von der anderen Achse gibt. Zum Beispiel hat eine Strecke der Länge $8\,\mathrm{m}$ bei $60^\circ$ bis zur Horizontalen eine vertikale Projektion $8\sin60^\circ\,\mathrm{m}=4\sqrt{3}\,\mathrm{m}$. Die Messung des Winkels von der Vertikalen ergibt den gleichen Wert, indem sie $8\cos30^\circ\,\mathrm{m}$ berechnet.
:::

:::osservazione{titolo="Exakte Ergebnisse und Näherungswerte"}
Wenn eine Übung eine Annäherung erfordert, kann der Dezimalwert nach dem Finden des radikalen Ausdrucks berechnet werden. Im Beispiel der Rampe sind $4\sqrt{3}\,\mathrm{m}$ ca. $6{,}93\,\mathrm{m}$. Das genaue Ergebnis behält die Informationen, die für die Überprüfung der Pythagorea-Beziehung benötigt werden. Durch das Einbiegen des abgerundeten Wertes wird die Prüfung ebenfalls annähernd.
:::

## Einheitskreis und Quadranten

:::definizione{#quadranti titolo="Koordinaten auf dem Einheitskreis"}
Betrachten Sie den Kreis zentriert am Ursprung $O$ mit Radius $1$. Ein gerichteter Winkel $\theta$ wird von der positiven $x$-Achse gemessen, gegen den Uhrzeigersinn für positive Winkel. Seine Endseite trifft den Kreis an einem Punkt $P$. Definieren Sie $\cos\theta$ bzw. $\sin\theta$ als horizontale und vertikale Koordinaten von $P$. Für einen akuten Winkel hat das Dreieck, das mit der $x$-Achse gebildet wurde, eine Hypotenuse der Einheitslänge, so dass diese Definition mit der Definition auf der Grundlage von Seitenverhältnissen übereinstimmt.

Die Koordinaten bestimmen die Zeichen in jedem Quadranten. Beide Koordinaten sind im ersten Quadranten positiv. In der zweiten ist die horizontale Koordinate negativ und die vertikale Koordinate positiv. Beide sind im dritten Quadranten negativ. In der vierten ist die horizontale Koordinate positiv und die vertikale Koordinate negativ. Wenn der Punkt auf einer Achse liegt, ist eine Koordinate Null. Eine volle Drehung gibt den Punkt an die gleiche Position zurück, so dass Sinus und Kosinus wiederholen, wenn ganze Vielfache von $360^\circ$ hinzugefügt oder subtrahiert werden.
:::

:::esempio{titolo="Bezugswinkel im zweiten Quadranten"}
Der Winkel $150^\circ$ liegt im zweiten Quadranten. Der Winkel zwischen Radius und negativer $x$-Achse beträgt $180^\circ-150^\circ=30^\circ$. Die Größenordnungen seiner Koordinaten sind daher die des Punktes, der $30^\circ$ im ersten Quadranten entspricht. Im zweiten Quadranten ändert sich das Vorzeichen der horizontalen Koordinaten und die vertikale Koordinate bleibt positiv.
$$
\cos150^\circ=-\frac{\sqrt{3}}{2},
\qquad
\sin150^\circ=\frac{1}{2}.
$$

::grafico{uguale=1 xmin=-1.45 xmax=1.45 ymin=-1.35 ymax=1.35 curve="cos(t),sin(t),0,6.283185307179586;0.35*cos(t),0.35*sin(t),0,2.617993877991494" legenda=0 punti="-0.866025403784,0.5,pieno,P" linee="0,0 -0.866025403784,0.5" segmenti="-0.866025403784,0,-0.866025403784,0.5;-0.866025403784,0.5,0,0.5" etichette="0.12,0.39,150°" titolo="Der Punkt P zum Winkel 150° hat eine negative Abszisse und eine positive Ordinate."}
:::

::::teorema{#angoli-supplementari titolo="Sinus und Kosinus von Supplementärwinkeln"}
Für jeden Winkel $\theta$,
$$
\begin{aligned}
\sin(180^\circ-\theta)&=\sin\theta,\\[6pt]
\cos(180^\circ-\theta)&=-\cos\theta.
\end{aligned}
$$
Die beiden Identitäten drücken die Funktionen eines zweiten Quadrantenwinkels in einem akuten Winkel aus. Zum Beispiel, mit $\theta=60^\circ$ erhalten Sie $\sin120^\circ=\sin60^\circ=\dfrac{\sqrt{3}}{2}$ und $\cos120^\circ=-\cos60^\circ=-\dfrac{1}{2}$.

:::dimostrazione
Die Punkte auf dem Einheitskreis, die $\theta$ und $180^\circ-\theta$ entsprechen, sind Reflexionen über die $y$-Achse hinweg. Die Reflexion über die $y$-Achse nimmt die positive $x$-Achse auf die negative $x$-Achse und kehrt die Drehrichtung um. Der Radius bei Winkel $\theta$, der von der positiven $x$-Achse gegen den Uhrzeigersinn gemessen wird, wird daher im Winkel $\theta$, gemessen im Uhrzeigersinn, aus der negativen $x$-Achse zum Radius reflektiert. Der letztere Radius entspricht dem Winkel $180^\circ-\theta$.

So ist der Punkt $(\cos\theta,\sin\theta)$ Karten zu $(\cos(180^\circ-\theta),\sin(180^\circ-\theta))$. Die Reflexion über die $y$-Achse kehrt das Vorzeichen der horizontalen Koordinaten um und lässt die vertikale Koordinaten unverändert, also $\cos(180^\circ-\theta)=-\cos\theta$ und $\sin(180^\circ-\theta)=\sin\theta$.
:::
::::

:::osservazione{titolo="Negative Winkel und Winkel mit demselben Endschenkel"}
Der Winkel $-60^\circ$ wird im Uhrzeigersinn von der positiven $x$-Achse gemessen. Seine Endseite fällt mit der von $300^\circ$ zusammen, weil die beiden Messungen um eine volle Umdrehung voneinander abweichen. Also $\cos(-60^\circ)=\dfrac{1}{2}$ und $\sin(-60^\circ)=-\dfrac{\sqrt{3}}{2}$. Die gleiche Richtung in der Ebene kann durch verschiedene gerichtete Winkelmaße dargestellt werden. Wenn das Problem nach einem Wert in $[0^\circ,360^\circ)$ fragt, ist die Antwort in diesem Beispiel $300^\circ$.
:::

## Trigonometrische Identitäten und Tangens

::::teorema{#identita titolo="Identität für Sinus und Kosinus"}
Für jeden realen Winkel $\theta$,
$$
\sin^2\theta+\cos^2\theta=1.
$$
Die Identität gibt die Größe einer trigonometrischen Funktion an, wenn der Wert der anderen bekannt ist. Der Quadrant bestimmt dann das Vorzeichen.

:::dimostrazione
Der Punkt, der den Winkel auf dem Einheitskreis darstellt, hat Koordinaten $(\cos\theta,\sin\theta)$. Da seine Entfernung vom Ursprung $1$ ist, entspricht die Summe der Quadrate der Koordinaten dem Quadrat dieser Entfernung. Das gibt die Identität.
:::
::::

:::esempio{titolo="Sinus aus Kosinus und Quadrant bestimmen"}
Angenommen $\cos\theta=-\dfrac{5}{13}$ im dritten Quadranten. Durch die Pythagorean Identität ist das Quadrat der Sinus
$$
\begin{aligned}
\sin^2\theta
&=1-\frac{25}{169}\\[6pt]
&=\frac{144}{169}.
\end{aligned}
$$
Der Sinus ist im dritten Quadranten negativ, also $\sin\theta=-\dfrac{12}{13}$. Die Tangente ist dann $\dfrac{-12}{-5}=\dfrac{12}{5}$. Beide Koordinaten haben das gleiche Vorzeichen, so dass ihr Verhältnis positiv ist.
:::

:::attenzione{titolo="Wann ist der Tangens definiert?"}
Der Tangens von $\theta$ ist das Verhältnis $\dfrac{\sin\theta}{\cos\theta}$ für $\cos\theta\ne0$. A $90^\circ$ und $270^\circ$ ist der Punkt der vertikalen Achse, so dass der Nenner des Verhältnisses Null ist und die Tangente nicht definiert ist. A $0^\circ$ hat $(1,0)$ koordiniert, also ist Tangente null wert. Ist die horizontale Projektion gleich Null, so bestimmt die Strecke seinen Winkel direkt, bevor ein Verhältnis benötigt wird.
:::

::::teorema{#tangente-coseno titolo="Zusammenhang zwischen Tangens und Kosinus"}
Für jeden Winkel $\theta$ mit $\cos\theta\ne0$,
$$
1+\tan^2\theta=\frac{1}{\cos^2\theta}.
$$
Diese Beziehung gibt den Kosinus, wenn die Tangente bekannt ist, ohne den Winkel zu berechnen. Wenn zum Beispiel $\tan\theta=\dfrac{3}{4}$ und $\theta$ akut sind, dann $\dfrac{1}{\cos^2\theta}=1+\dfrac{9}{16}=\dfrac{25}{16}$, also $\cos^2\theta=\dfrac{16}{25}$. Der Kosinus eines akuten Winkels ist positiv, also $\cos\theta=\dfrac{4}{5}$ und $\sin\theta=\tan\theta\cos\theta=\dfrac{3}{5}$.

:::dimostrazione
Starten Sie aus der Identität $\sin^2\theta+\cos^2\theta=1$. Da $\cos\theta\ne0$ haben wir auch $\cos^2\theta\ne0$, so dass beide Seiten durch $\cos^2\theta$ geteilt werden können:
$$
\frac{\sin^2\theta}{\cos^2\theta}+\frac{\cos^2\theta}{\cos^2\theta}=\frac{1}{\cos^2\theta}.
$$
Das erste Glied ist das Quadrat von $\dfrac{\sin\theta}{\cos\theta}=\tan\theta$ und der zweite ist $1$. Das ergibt $\tan^2\theta+1=\dfrac{1}{\cos^2\theta}$.
:::
::::

:::osservazione{titolo="Periode des Tangens und Vorzeichenprüfung"}
Das Hinzufügen eines geraden Winkels nimmt den Punkt auf dem Einheitskreis zum anderen Ende eines Durchmessers. Beide Koordinaten ändern das Vorzeichen. So bleibt das Verhältnis der beiden Koordinaten, wenn der Kosinus ungleich Null ist, unverändert. Die Tangente wiederholt sich daher alle $180^\circ$.

Zum Beispiel $\tan 45^\circ=1$ und $\tan225^\circ=1$. Für einen Zweitquadrantenwinkel ist der Zähler jedoch positiv und der Nenner negativ. Folglich $\tan135^\circ=-1$. Die Überprüfung der Zeichen kann einen Fehler zeigen, noch bevor wir die Größen der Koordinaten berechnen.
:::

## Orthogonale Projektionen und Komponenten

:::definizione{#proiezioni titolo="Komponenten entlang der kartesischen Achsen"}
Ein gerichtetes Strecke der Magnitude $A>0$ macht einen Winkel $\theta$ mit der positiven $x$-Achse. Die Horizontalkomponente ist $A_x=A\cos\theta$ und die vertikale $A_y=A\sin\theta$. Die Komponenten einer Strecke der Magnitude $1$ sind die Koordinaten des Punktes auf dem Einheitskreis. Die Vervielfachung der Länge um $A$ multipliziert auch jede Komponente um $A$.

Komponenten sind signierte Mengen. Zeigt eine Strecke beispielsweise nach links und nach oben, ist seine Horizontalkomponente negativ und seine vertikale Komponente positiv. Die Längen der beiden Projektionen sind die Beträge der Komponenten.
:::

:::esempio{titolo="Projektion bei einem zur Vertikalen gemessenen Winkel"}
Eine Strecke von $6\,\mathrm{m}$ Länge ist im ersten Quadranten und bildet einen Winkel von $30^\circ$ mit der vertikalen. Der Winkel, der von der positiven Halbachse $x$ gemessen wird, ist $60^\circ$, da die beiden Achsen senkrecht sind. Die horizontale Projektion hat eine Länge von $6\cos60^\circ\,\mathrm{m}=3\,\mathrm{m}$. Die vertikale Projektion hat eine Länge von $6\sin60^\circ\,\mathrm{m}=3\sqrt{3}\,\mathrm{m}$.

Mit dem Winkel von der Vertikalen direkt ergibt sich das gleiche Ergebnis. In diesem Fall ist die horizontale Projektion die Gegenkathete und die vertikale Projektion die Ankathete. Die Wahl zwischen Sinus und Kosinus hängt daher von der Achse ab, von der aus der Winkel gemessen wird.

::grafico{uguale=1 xmin=-0.65 xmax=4.45 ymin=-0.5 ymax=5.9 nomi="x,y" curve="1.17*cos(t),1.17*sin(t),1.047197551196598,1.570796326794897" legenda=0 vettori="0,0,3,5.196152423" segmenti="3,0,3,5.196152423;0,5.196152423,3,5.196152423" etichette="0.2,1.55,30°;2.12,3.08,6 m;0.72,-0.37,Proiezione orizzontale" titolo="Die Strecke bildet mit der Senkrechten einen Winkel von 30° und mit der Waagerechten einen Winkel von 60°."}
:::

:::esempio{titolo="Zwei negative Komponenten"}
Bei einer Verschiebung der Länge $12\,\mathrm{m}$ wird ein Winkel von $210^\circ$ gegen den Uhrzeigersinn von der positiven $x$-Achse gemessen. Der Winkel liegt im dritten Quadranten und sein Bezugswinkel ist $30^\circ$. Der Kosinus ist $-\dfrac{\sqrt{3}}{2}$ und der Sinus $-\dfrac{1}{2}$. Die Horizontalkomponente ist $-6\sqrt{3}\,\mathrm{m}$ und die vertikale Komponente $-6\,\mathrm{m}$.

Die Verschiebung zeigt daher nach links und nach unten vom Ausgangspunkt. Die Projektionen haben Längen $6\sqrt{3}\,\mathrm{m}$ und $6\,\mathrm{m}$. Ihre Quadrate sind $108\,\mathrm{m^2}$ und $36\,\mathrm{m^2}$. Ihre Summe ist das Quadrat von $12\,\mathrm{m}$, das die Größe der Verschiebung bestätigt. Die Pythagoreische Berechnung überprüft die Längen. Der Quadrant bestimmt separat die Vorzeichen der Komponenten.
:::

## Den Winkel aus Seiten oder Komponenten bestimmen

:::definizione{#inverse titolo="Umkehrfunktionen der trigonometrischen Funktionen"}
Trigonometrische Funktionen haben den gleichen Wert in mehr als einem Winkel. Um einen Winkel aus einem Verhältnis zu finden, bestimmen Sie zunächst das Intervall, in dem Sie danach suchen. In einem rechtwinkligen Dreieck ist der gesuchte Winkel akut. In diesem Intervall bestimmt jedes der drei Verhältnisse, Sinus, Kosinus und Tangens, einen einzigartigen Winkel.

Wenn das Verhältnis der Gegenkathete zur Hypotenuse $r$ beträgt, beträgt der akute Winkel $\arcsin r$. Wenn das Verhältnis der Ankathete zur Hypotenuse bekannt ist, verwenden Sie $\arccos r$. Wenn das Verhältnis der beiden Katheten gegeben ist, verwenden Sie $\arctan r$. Zum Beispiel haben zwei gleiche Katheten ein Verhältnis von einem, so dass der akute Winkel $\arctan 1=45^\circ$ ist. Der Ausdruck $\arctan r$ bezeichnet einen Winkel, während $\dfrac{1}{\tan\theta}$ den Gegenwert eines Verhältnisses bezeichnet.
:::

:::esempio{titolo="Richtungen mit gleichem Tangens"}
Zwei Strecken haben Komponenten $(1,1)$ und $(-1,-1)$. Für jede ist das Verhältnis der vertikalen zur horizontalen Komponente $1$. Im ersten Fall sind beide Komponenten positiv, so dass die Strecke im ersten Quadranten liegt und seine Richtung $45^\circ$ ist. Im zweiten Fall sind beide negativ, so dass die Strecke im dritten Quadranten liegt. Seine Richtung ist daher $180^\circ+45^\circ=225^\circ$.

Die Tangenten der beiden Winkel sind gleich, weil sowohl der Zähler als auch der Nenner Änderungszeichen. Bei zwei Komponenten können wir den akuten Winkel zunächst anhand des Verhältnisses ihrer Größen finden. Dann bestimmen wir den gerichteten Winkel vom Quadranten. Ist eine Komponente gleich Null, genügt es, die positive oder negative Koordinatenachse zu identifizieren, auf der die Strecke zeigt.

::grafico{assi=0 uguale=1 xmin=-1.55 xmax=1.6 ymin=-1.43 ymax=1.55 riferimento="0,0,0,1.42,x,y" vettori="0,0,1,1;0,0,-1,-1" linee="-1.42,0 0,0;0,-1.38 0,0" segmenti="1,0,1,1;-1,0,-1,-1" etichette="0.70,1.22,45°;-1.49,-1.20,225°;-0.17,0.10,O;0.97,-0.14,1;-1.08,0.08,−1" titolo="Entgegengesetzt gerichtete Strecken haben dasselbe Komponentenverhältnis. Ihre Richtungswinkel unterscheiden sich um 180°."}
:::

:::esempio{titolo="Orientiertes Winkelmaß im vierten Quadranten"}
Ein gerichtetes Strecke hat Horizontalkomponente $3\,\mathrm{m}$ und vertikale Komponente $-3\,\mathrm{m}$. Das Verhältnis ihrer Größen beträgt $1$, der akute Bezugswinkel also $45^\circ$. Die Zeichen setzen die Strecke im vierten Quadranten. Sein gerichteter Winkel kann als $-45^\circ$ geschrieben werden. Um es im Intervall $[0^\circ,360^\circ)$ auszudrücken, fügen Sie eine volle Umdrehung hinzu, um $315^\circ$ zu erhalten.

Für eine Strecke entlang der vertikalen Achse hätte das Verhältnis von vertikaler zu horizontaler Komponente einen Null-Nennwert. Ist die vertikale Komponente positiv, ist die Richtung $90^\circ$. Wenn es negativ ist, ist die Richtung $270^\circ$. Eine Strecke mit Nulllänge hat zwei Nullkomponenten und bestimmt keinen Winkel.
:::

## Komponenten der Gewichtskraft auf einer schiefen Ebene

:::osservazione{#piano-inclinato titolo="Achsen parallel und senkrecht zur Ebene"}
Betrachten Sie eine Ebene, die von links nach rechts steigt und einen akuten Winkel $\alpha$ mit der Horizontalen bildet. Wählen Sie die positive $x'$-Achse, die bergauf zeigt, und die positive $y'$-Achse senkrecht zur Ebene und weisen Sie von ihr weg. Das Gewicht wirkt vertikal nach unten und hat eine Stärke von $P=mg$, wobei $m$ die Masse und $g$ der Betrag der Beschleunigung durch die Schwerkraft ist.

Die negative $y'$-Achse macht den gleichen Winkel $\alpha$ mit dem nach unten senkrechten wie die Ebene mit der horizontalen. Tatsächlich gibt das Drehen jeder Richtung um neunzig Grad dem anderen Paar der Richtungen und bewahrt den Winkel. Im rechtwinkligen Dreieck, das durch die Projektionen gebildet wird, ist die Kathete gegenüber $\alpha$ parallel zur Ebene. Die Länge der Projektion beträgt $P\sin\alpha$, die Länge der senkrechten Projektion $P\cos\alpha$.

Beide Komponenten sind im gewählten Koordinatensystem negativ, da das Gewicht bergab und in die Ebene weist.
$$
P_{x'}=-mg\sin\alpha,\qquad
P_{y'}=-mg\cos\alpha.
$$

::grafico{assi=0 uguale=1 xmin=-0.5 xmax=6.4 ymin=-0.3 ymax=3.95 linee="0,0 5.75,0 5.75,3.319764048 0,0" riferimento="3.48,2.009178936,30,1.2,x′,y′" vettori="3.48,2.009178936,3.48,0.309178936;3.48,2.009178936,2.743878407,1.584178936;3.48,2.009178936,4.216121593,0.734178936" segmenti="2.743878407,1.584178936,3.48,0.309178936;4.216121593,0.734178936,3.48,0.309178936" etichette="0.83,0.19,α;3.09,0.25,P;1.87,0.70,P lungo x′;4.36,0.70,P lungo y′" titolo="Die Projektionen der Gewichtskraft zeigen hangabwärts und in die Ebene hinein."}
:::

:::esempio{titolo="Die beiden Komponenten der Gewichtskraft berechnen"}
Ein Objekt der Masse $6\,\mathrm{kg}$ befindet sich auf einer Steigung bei $30^\circ$. Nehmen Sie $g=10\,\mathrm{m/s^2}$ für die Berechnung. Das Gewicht hat $60\,\mathrm{N}$. Mit positivem $x'$ zeigt bergauf und positivem $y'$ zeigt weg von der Ebene, erhalten wir
$$
\begin{aligned}
P_{x'}&=-60\sin30^\circ\,\mathrm{N}
=-30\,\mathrm{N},\\[6pt]
P_{y'}&=-60\cos30^\circ\,\mathrm{N}
=-30\sqrt{3}\,\mathrm{N}.
\end{aligned}
$$
Die Komponenten sind senkrecht, so dass die Summe ihrer Quadrate $P^2$ entsprechen muss. Die gefundenen Werte geben $900+2700=3600$ in Newtons Quadrat, entsprechend einem Gewicht von $60\,\mathrm{N}$. Mit abnehmender Neigung nimmt die Größe der parallelen Komponente ab, weil der Sinus eines akuten Winkels mit zunehmender Verkleinerung abnimmt. Auf einer horizontalen Ebene ist diese Komponente gleich Null und das gesamte Gewicht ist senkrecht zur Ebene.
:::
