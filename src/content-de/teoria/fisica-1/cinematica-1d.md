---
titolo: "Eindimensionale Kinematik"
sommario: "Wir beschreiben die Bewegung eines Punktes auf einer Geraden durch Ortsfunktion, Geschwindigkeit und Beschleunigung. Wir behandeln gleichförmige und gleichmäßig beschleunigte Bewegungen sowie den freien Fall und bestimmen den Ort aus Diagrammen und der Beschleunigung."
---

## Bezugssystem und Zeit-Ort-Gesetz

:::definizione{#punto-materiale titolo="Materialpunkt"}
Ein Körper lässt sich als **Massenpunkt** beschreiben, wenn seine Abmessungen im Vergleich zu den zurückgelegten Strecken vernachlässigbar sind. Ein einziger Punkt genügt dann zur Angabe seines Ortes. Ein Auto auf einer $100\,\mathrm{km}$ langen Autobahnfahrt lässt sich als Massenpunkt betrachten. Beim Einparken in eine nur wenige Meter breite Parklücke spielt die Größe desselben Autos eine Rolle. Die **Kinematik** beschreibt die Bewegung eines Massenpunkts anhand von Ort, Geschwindigkeit und Beschleunigung. Die Ursachen der Bewegung untersucht die Dynamik (siehe das Kapitel zu den Newtonschen Gesetzen).
:::

:::definizione{#sistema-di-riferimento titolo="Bezugssystem"}
Eine Bewegung ist **geradlinig**, wenn sich der Punkt auf einer Geraden bewegt. Zur Beschreibung der Bewegung wählen wir ein **Bezugssystem** mit den folgenden Bestandteilen:

- eine $x$-Achse entlang der Bewegungsgeraden mit einem Ursprung $O$, einer positiven Richtung und dem Meter als Längeneinheit,
- eine Uhr, die die Zeit $t$ ab einem gewählten Anfangszeitpunkt in Sekunden misst.

Der Ort des Punktes zum Zeitpunkt $t$ ist seine Koordinate $x$ auf der Achse. Ihr Vorzeichen hängt davon ab, auf welcher Seite von $O$ sich der Punkt befindet. Ursprung, positive Richtung und Anfangszeitpunkt sind frei wählbar. Eine geeignete Wahl vereinfacht die Rechnung. Bei einem fallenden Stein kann die Achse vom Boden aus nach oben oder vom Startpunkt aus nach unten zeigen. Ort, Verschiebung, Geschwindigkeit und Beschleunigung sind Vektoren. Bei einer geradlinigen Bewegung verlaufen sie alle entlang der Achse. Daher genügt jeweils die Komponente entlang dieser Achse, also eine Zahl mit Vorzeichen. Vektoren in der Ebene werden im Kapitel über die Bewegung in der Ebene behandelt.
:::

:::definizione{#legge-oraria titolo="Zeit-Ort-Gesetz"}
Die **positions-Funktion** ist die Funktion $t \mapsto x(t)$, die jedem Moment die Position des Punktes zuweist. Sein Graph in der $(t, x)$-Ebene mit der Zeit auf der horizontalen Achse und der Position auf der vertikalen Achse ist der **-Position-Zeit-Diagramm**. Der Positions-Zeit-Diagramm unterscheidet sich von der Trajektorie, die in der rektilinearen Bewegung ein Segment der $x$-Achse ist; der Graph zeigt zusätzlich *wenn* der Punkt jede Position einnimmt. Zum Beispiel beschreibt das Gesetz $x(t) = 4t - t^2$ mit $x$ in Metern und $t$ in Sekunden einen Punkt, der von der Herkunft ausgeht, bis $x = 4\,\mathrm{m}$ auf den Moment $t = 2\,\mathrm{s}$ und dann zurück geht, um den Ursprung auf den Moment $t = 4\,\mathrm{s}$ zu wiederholen. In einer Positionsfunktion, die nur mit Zahlen geschrieben wird, haben die Koeffizienten die Einheiten, die die Terme homogen machen; hier $4\,\mathrm{m/s}$ und $1\,\mathrm{m/s^2}$.

::grafico{f="4*x-x^2+0*sqrt(x*(5-x))" punti="0,0,pieno;2,4,pieno;5,-5,pieno" segmenti="2,0,2,4;5,0,5,-5" xmin=-1 xmax=6 ymin=-6 ymax=5 nomi="t,x" titolo="$x(t) = 4t - t^2$ Stundendiagramm mit $x$ Metern und $t$ Sekunden: Der Punkt geht bis $x = 4\,\mathrm{m}$ vor, steht $t = 2\,\mathrm{s}$ und geht dann zurück bis $x = -5\,\mathrm{m}$"}

:::

:::definizione{#spostamento titolo="Verschieben und Abfahren"}
Die **Versetzung** des Punktes zwischen den Momenten $t_1$ und $t_2$ ist die Differenz der Positionen
$$
\Delta x = x(t_2) - x(t_1) .
$$
Es ist positiv, wenn die Endposition auf der positiven Seite der Achse im Verhältnis zur Anfangsachse liegt, im entgegengesetzten Fall negativ, und es hängt nur von der Ausgangs- und Endposition ab. Die **zurückgelegte Strecke** ist die Gesamtlänge des Weges, und sie fällt nur dann mit $|\Delta x|$ zusammen, wenn der Punkt nie die Richtung seiner Bewegung zwischen $t_1$ und $t_2$ umkehrt. Für die Positionsfunktion $x(t) = 4t - t^2$ zwischen $0$ und $5\,\mathrm{s}$ beträgt der Verdrängungsabstand $x(5) - x(0) = -5\,\mathrm{m}$, während die zurückgelegte Distanz $4\,\mathrm{m}$ auf dem Weg nach draußen plus $9\,\mathrm{m}$ auf dem Rückweg, d.h. $13\,\mathrm{m}$, beträgt.
:::

## Mittlere Geschwindigkeit und Momentangeschwindigkeit

:::definizione{#velocita-media titolo="Mittlere Geschwindigkeit"}
Die **durchschnittliche Geschwindigkeit** zwischen den Momenten $t_1$ und $t_2 > t_1$ ist das Verhältnis der Verschiebung zum Zeitintervall:
$$
v_m = \frac{\Delta x}{\Delta t} = \frac{x(t_2) - x(t_1)}{t_2 - t_1} .
$$
Es wird in $\mathrm{m/s}$ gemessen; von $\mathrm{km/h}$ bis $\mathrm{m/s}$ zu gehen, teilt man durch $3{,}6$, seit $1\,\mathrm{km/h} = \dfrac{1000\,\mathrm{m}}{3600\,\mathrm{s}}$. Das Vorzeichen $v_m$ zeigt die Richtung der Gesamtverschiebung an, und im Positions-Zeit-Diagramm $v_m$ ist die Steigung der Sekantlinie durch die Punkte $(t_1, x(t_1))$ und $(t_2, x(t_2))$. Das Verhältnis der zurückgelegten Strecke zur Zeit wird als **durchschnittliche Geschwindigkeit** bezeichnet und ist immer positiv. Für die Positionsfunktion $x(t) = 4t - t^2$ zwischen $0$ und $5\,\mathrm{s}$ hat man $v_m = \dfrac{-5\,\mathrm{m}}{5\,\mathrm{s}} = -1\,\mathrm{m/s}$, während die Durchschnittsgeschwindigkeit $\dfrac{13\,\mathrm{m}}{5\,\mathrm{s}} = 2{,}6\,\mathrm{m/s}$ beträgt.
:::

:::richiamo{titolo="Ableitung"}
Eine Funktion $f$ ist in $t_0$ abgeleitet werden, wenn die Grenze des Zusatzverhältnisses beendet ist
$$
f'(t_0) = \lim_{h \to 0} \frac{f(t_0 + h) - f(t_0)}{h} ,
$$
die Steigung der Tangente zum Graphen unter Punkt $(t_0, f(t_0))$ ist. Für die Differenzierungsregeln beziehen wir uns auf das Thema Differentialrechnung in Mathematischer Analyse 1.
:::

:::definizione{#velocita-istantanea titolo="Momentangeschwindigkeit"}
Die **instantane Geschwindigkeit** im Moment $t$ ist die Grenze der durchschnittlichen Geschwindigkeit über kürzere und kürzere Zeitintervalle, beginnend bei $t$:
$$
v(t) = \lim_{\Delta t \to 0} \frac{x(t + \Delta t) - x(t)}{\Delta t} = \frac{dx}{dt} ,
$$
Das heißt, die Ableitung der Positionsfunktion. In der Positionszeit ist Graph $v(t)$ die Steigung der Tangente. Der Punkt bewegt sich daher in die positive Richtung der Achse, wo $x(t)$ ($v > 0$) zunimmt, in die negative Richtung, wo $x(t)$ abnimmt ($v < 0$), und ist momentan in Ruhe, wo die Tangente horizontal ist ($v = 0$). Der Betrag $|v|$ misst, wie schnell sich der Punkt bewegt, und er ist der Wert, der vom Tacho angezeigt wird. Für $x(t) = 4t - t^2$ hat man $v(t) = 4 - 2t$, also $v(0) = 4\,\mathrm{m/s}$, $v(2) = 0$ und $v(5) = -6\,\mathrm{m/s}$; zum Zeitpunkt $t = 2\,\mathrm{s}$ kehrt der Punkt **die Richtung** seiner Bewegung zurück.

::grafico{f="x^2+0*sqrt(x);4*x-4;5*x-6" punti="2,4,pieno;3,9,pieno" etichette="2.12,3.1,P;3.12,8.1,Q" xmin=-1 xmax=4 ymin=-2 ymax=12 nomi="t,x" titolo="Für $x(t) = t^2$ hat die Sektion für $P$ und $Q$ in rot $5$ Steigung, die mittlere Geschwindigkeit zwischen $t = 2$ und $t = 3$, die Tangente in $P$, gestrichelt, $4$ Steigung, die Instantgeschwindigkeit $v(2)$"}

:::

## Beschleunigung

:::definizione{#accelerazione-media titolo="Mittlere Beschleunigung"}
Die **durchschnittliche Beschleunigung** zwischen den Momenten $t_1$ und $t_2 > t_1$ ist das Verhältnis der Geschwindigkeitsänderung zum Zeitintervall:
$$
a_m = \frac{\Delta v}{\Delta t} = \frac{v(t_2) - v(t_1)}{t_2 - t_1} .
$$
Es wird in $\mathrm{m/s^2}$ gemessen, und eine konstante Beschleunigung von $1\,\mathrm{m/s^2}$ entspricht einer Geschwindigkeitsänderung von $1\,\mathrm{m/s}$ jede Sekunde. Ein Auto, das von der Haltestelle zu $100\,\mathrm{km/h}$, das heißt zu $27{,}8\,\mathrm{m/s}$ wechselt, hat in $10\,\mathrm{s}$ eine mittlere Beschleunigung von $2{,}78\,\mathrm{m/s^2}$.
:::

:::definizione{#accelerazione-istantanea titolo="Momentanbeschleunigung"}
Die **instantane Beschleunigung** ist die Ableitung der Geschwindigkeit in Bezug auf die Zeit und somit die zweite Ableitung der Positionsfunktion:
$$
a(t) = \frac{dv}{dt} = \frac{d^2 x}{dt^2} .
$$
Im Diagramm von $v(t)$ ist die Beschleunigung die Neigung der Tangente; im Positions-Zeit-Diagramm gibt das Vorzeichen von $a$ die Konkavität an, nach oben, wo $a > 0$ und nach unten, wo $a < 0$. Für $x(t) = 4t - t^2$ hat man $v(t) = 4 - 2t$ und $a(t) = -2\,\mathrm{m/s^2}$ für jeden $t$, und tatsächlich ist der Positions-Zeit-Diagramm eine Parabelkonkave nach unten.
:::

:::osservazione{#segno-accelerazione titolo="Beschleunigte und verzögerte Bewegung"}
Das Beschleunigungszeichen hängt von der für die Achse gewählten Richtung ab; um festzustellen, ob der Punkt schneller oder langsamer wird, werden die Zeichen $v$ und $a$ verglichen. Da
$$
\frac{d}{dt}\left(v^2\right) = 2\,v\,a ,
$$
Die Geschwindigkeit steigt, wo $v$ und $a$ das gleiche Zeichen haben, und der Punkt soll **verlangsamen**sein, und sinkt, wo sie entgegengesetzte Zeichen haben, und der Punkt soll**verlangsamen** sein. Für $x(t) = 4t - t^2$ hat man im Intervall $0 < t < 2\,\mathrm{s}$ $v > 0$ und $a < 0$, so dass der Punkt langsamer wird, bis er aufhört; für $t > 2\,\mathrm{s}$ sind Geschwindigkeit und Beschleunigung beide negativ, so dass der Punkt immer schneller zurück bewegt.
:::

## Gleichförmige geradlinige Bewegung

:::richiamo{titolo="Funktionen mit abgeleiteten Nullen"}
Wenn $f$ in einem Intervall und $f'(t) = 0$ in jedem $t$ Intervall differenzierbar ist, dann ist $f$ in diesem Intervall konstant.
:::

:::definizione{#moto-rettilineo-uniforme titolo="Gleichförmige geradlinige Bewegung"}
Ein geradlinige Bewegung ist **uniform**, wenn die Geschwindigkeit konstant ist, $v(t) = v$ pro $t$, und dann ist die Beschleunigung nichts. Wenn im Moment $t_0$ der Punkt bei $x_0$ liegt, ist die Positionsfunktion
$$
x(t) = x_0 + v\,(t - t_0) ,
$$
die für $t_0 = 0$ $x(t) = x_0 + v\,t$ wird. Die Formel ergibt sich aus der Tatsache, dass die Funktion $x(t) - v\,t$ Ableitung $v - v = 0$ hat, also konstant ist und ihr konstanter Wert $x_0 - v\,t_0$ ist. Der Positions-Zeit-Diagramm ist eine gerade Steigungslinie $v$ durch den Punkt $(t_0, x_0)$ und eine Verschiebung $\Delta x$ erfordert die Zeit $\Delta t = \dfrac{\Delta x}{v}$. Einheitliche rektilineare Bewegung beschreibt ein Auto mit Reisegeschwindigkeit, ein Förderband, die Ausbreitung von Schall in der Stillluft.
:::

:::osservazione{#problemi-di-incontro titolo="Begegnungsprobleme"}
Wenn zwei Punkte auf derselben Linie bewegen, werden beide im *gleichen* Referenzrahmen beschrieben, mit Positionsfunktionen $x_A(t)$ und $x_B(t)$. Die beiden Punkte treffen sich in den Momenten, in denen sie die gleiche Position einnehmen, das heißt, bei den Lösungen der Gleichung
$$
x_A(t) = x_B(t) ,
$$
und die Position der Sitzung wird durch die Ersetzung des in einer der beiden Positionen gefundenen Augenblicks erreicht. Ein Punkt, der in die negative Richtung der Achse bewegt, hat eine negative Geschwindigkeit, und ein Punkt, der mit einer Verzögerung von $t_0$ beginnt, hat ein Gesetz, das $t - t_0$ enthält und $t \geq t_0$ gilt. Zum Beispiel, mit $x$ in Metern und $t$ in Sekunden, fährt das Auto $A$ von $x = 0$ bis $10\,\mathrm{m/s}$ und gleichzeitig das Auto $B$ von $x = 300\,\mathrm{m}$ zu $A$ bis $5\,\mathrm{m/s}$. Dann $x_A(t) = 10\,t$ und $x_B(t) = 300 - 5\,t$; die Gleichung $10\,t = 300 - 5\,t$ hat die Lösung $t = 20\,\mathrm{s}$, und das Treffen findet bei $x = 200\,\mathrm{m}$ statt.

::grafico{f="10*x+0*sqrt(x);300-5*x+0*sqrt(x)" punti="20,200,pieno" segmenti="20,0,20,200" xmin=-5 xmax=45 ymin=-50 ymax=450 nomi="t,x" titolo="Zeitgesetze $x_A(t) = 10\,t$ und $x_B(t) = 300 - 5\,t$: Die beiden Geraden schneiden sich in Punkt $(20, 200)$, dann findet das Treffen nach $20\,\mathrm{s}$ in Position $x = 200\,\mathrm{m}$ statt"}

:::

## Gleichmäßig beschleunigte Bewegung

:::definizione{#moto-uniformemente-accelerato titolo="Gleichmäßig beschleunigte Bewegung"}
Ein geradlinige Bewegung ist **uniformal beschleunigt**, wenn die Beschleunigung konstant ist, $a(t) = a$ für jeden $t$. In diesem Fall ändert sich die Geschwindigkeit um dieselbe Menge in gleichen Zeitintervallen, und die durchschnittliche Beschleunigung über jedes Intervall fällt mit $a$ zusammen. Gleichmässig beschleunigte Bewegung beschreibt zu einer guten Annäherung den Start und die Bremsung eines Fahrzeugs, den Fall eines Steins, wenn Luftwiderstand vernachlässigbar ist und den Abstieg eines Körpers entlang einer glatten geneigten Ebene; für die Kräfte, die eine konstante Beschleunigung erzeugen, beziehen wir uns auf das Thema Newtons Gesetze.
:::

::::teorema{#leggi-del-moto-uniformemente-accelerato titolo="Gesetze der gleichmäßig beschleunigten Bewegung"}
Sowohl $a$ Konstante und $x_0$ und $v_0$ Position und Geschwindigkeit in Augenblick $t = 0$. Dann für jeden $t$
$$
v(t) = v_0 + a\,t ,
\qquad
x(t) = x_0 + v_0\,t + \frac{1}{2}\,a\,t^2 .
$$
Der Graph der Geschwindigkeit ist eine gerade Linie der Steigung $a$, der Positions-Zeit Graph ist eine Parabel konkav nach oben, wenn $a > 0$ und konkav nach unten, wenn $a < 0$. Mit den beiden Gleichungen beantwortet man jede Frage über die Bewegung, indem man die erforderliche Menge in Funktion von $t$ schreibt und die erforderliche Bedingung aufzwingt. Ein Auto, das mit $v_0 = 20\,\mathrm{m/s}$ fährt und mit $a = -5{,}0\,\mathrm{m/s^2}$ bremst, hält an, wenn $v(t) = 0$, d.h. nach $t = \dfrac{v_0}{|a|} = 4{,}0\,\mathrm{s}$, und in dieser Zeit $v_0\,t + \dfrac{1}{2}\,a\,t^2 = 80\,\mathrm{m} - 40\,\mathrm{m} = 40\,\mathrm{m}$ fährt.

::grafico{f="20*x-2.5*x^2+0*sqrt(x*(4-x))" punti="4,40,pieno" segmenti="0,40,4,40;4,0,4,40" xmin=-1 xmax=6 ymin=-5 ymax=45 nomi="t,x" titolo="Bremsuhrdiagramm $x(t) = 20\,t - 2{,}5\,t^2$: Die Parabel hat die horizontale Tangente in der Bremse $t = 4\,\mathrm{s}$, in der Position $x = 40\,\mathrm{m}$"}

:::dimostrazione
Die Funktion $v(t) - a\,t$ hat die Ableitung $a - a = 0$, also ist sie konstant; da bei $t = 0$ sie $v_0$ gleicht, hat man $v(t) = v_0 + a\,t$. In gleicher Weise die Funktion
$$
x(t) - v_0\,t - \frac{1}{2}\,a\,t^2
$$
hat die Ableitung $v(t) - v_0 - a\,t = 0$, also ist er konstant und gleich seinem Wert bei $t = 0$, nämlich $x_0$. Daher gilt $x(t) = x_0 + v_0\,t + \dfrac{1}{2}\,a\,t^2$.
:::
::::

::::teorema{#relazione-velocita-spazio titolo="Verhältnis zwischen Geschwindigkeit und Bewegung"}
In gleichmäßig beschleunigter Bewegung, mit der Notation der Gesetze der Bewegung, in jedem Augenblick
$$
v^2 = v_0^2 + 2\,a\,(x - x_0) ,
$$
wobei $x$ und $v$ die Position und die Geschwindigkeit im gleichen Moment sind. Außerdem ist die mittlere Geschwindigkeit zwischen dem momentanen $0$ und dem momentanen $t$ das arithmetische Mittel der Anfangs- und Endgeschwindigkeiten, $v_m = \dfrac{v_0 + v}{2}$. Die erste Formel enthält keine Zeit, und es wird verwendet, wenn die Zeit weder ein Datum noch ein Unbekanntes des Problems ist. Zum Beispiel ein Flugzeug, das mit Beschleunigung $2{,}0\,\mathrm{m/s^2}$ von der Ruhe beginnt und bei $80\,\mathrm{m/s}$ startet, benötigt eine Start- und Landebahn mit einer Länge von mindestens
$$
\frac{v^2}{2a} = \frac{(80\,\mathrm{m/s})^2}{2 \cdot 2{,}0\,\mathrm{m/s^2}} = 1600\,\mathrm{m} .
$$

:::dimostrazione
Wenn $a = 0$ die Geschwindigkeit konstant ist und die Formel auf $v^2 = v_0^2$ reduziert. Wenn $a \neq 0$, die Geschwindigkeit Gesetz gibt $t = \dfrac{v - v_0}{a}$ und die Ersetzung in die Position Funktion gibt
$$
\begin{aligned}
x - x_0 &= v_0\,\frac{v - v_0}{a} + \frac{1}{2}\,a\,\frac{(v - v_0)^2}{a^2} \\[6pt]
&= \frac{2 v_0 (v - v_0) + (v - v_0)^2}{2a} \\[6pt]
&= \frac{(v - v_0)(v + v_0)}{2a} = \frac{v^2 - v_0^2}{2a} ;
\end{aligned}
$$
Die Multiplikation mit $2a$ gibt den ersten Anspruch. Für die zweite, die Positionsfunktion ergibt $\dfrac{x - x_0}{t} = v_0 + \dfrac{1}{2}\,a\,t$, und seit $a\,t = v - v_0$ diese durchschnittliche Geschwindigkeit entspricht $v_0 + \dfrac{v - v_0}{2} = \dfrac{v_0 + v}{2}$.
:::
::::

## Freier Fall und senkrechter Wurf

:::teorema{#legge-caduta-dei-gravi titolo="Gesetz über den Sturz der Schweren"}
Es ist ein experimentelles Gesetz, das von Galileo aufgestellt wurde: Nahe der Erdoberfläche und wenn der Luftwiderstand vernachlässigbar ist, fallen alle Körper mit der gleichen konstanten Beschleunigung, gerichtet nach unten, von der Größenordnung
$$
g = 9{,}81\,\mathrm{m/s^2} .
$$
Die vertikale Bewegung eines Körpers, der nach oben geworfen wird, wird daher gleichmäßig beschleunigt, und die kinematischen Gleichungen für eine gleichmäßig beschleunigte Bewegung gelten mit $a = -g$, wenn die Achse nach oben ausgerichtet ist, mit $a = +g$, wenn sie nach unten ausgerichtet ist. Die Beschleunigung ist für jede Masse gleich, daher erreichen ein Stein und eine zusammen fallende Bleikugel zusammen den Boden, solange der Luftwiderstand vernachlässigbar ist. Der Wert von $g$ variiert leicht mit Breite und Höhe, und für seine Herkunft beziehen wir uns auf das Thema Gravitation. Ein Körper, der von einer Höhe von $h = 20\,\mathrm{m}$ still fallen gelassen wird, berührt den Boden nach $t = \sqrt{\dfrac{2h}{g}} = 2{,}0\,\mathrm{s}$, mit Geschwindigkeitsbetrag $\sqrt{2gh} = 19{,}8\,\mathrm{m/s}$.
:::

:::teorema{#lancio-verticale titolo="Bewegungsgesetze des senkrechten Wurfs"}
Orientieren Sie die $y$-Achse entlang der Vertikalen, nach oben. Ein Körper, der sich auf der $t = 0$ Höhe $y_0$ mit Geschwindigkeit $v_0$ befindet, positiv, wenn er nach oben und negativ schießt, wenn er nach unten schießt, bewegt sich mit
$$
v(t) = v_0 - g\,t ,
\qquad
y(t) = y_0 + v_0\,t - \frac{1}{2}\,g\,t^2 ,
$$
bis es sofort auf den Boden trifft. Die beiden Gleichungen sind die kinematischen Gleichungen für gleichmäßig beschleunigte Bewegung mit $a = -g$, und der Fall $v_0 = 0$ ist der Fall von Ruhe. Der Zeitpunkt der Ankunft am Boden ist die positive Lösung der quadratischen Gleichung $y(t) = 0$, und die Anfluggeschwindigkeit kann auch ohne die Zeit aus der Beziehung $v^2 = v_0^2 + 2g\,y_0$ gewonnen werden.
:::

::::teorema{#altezza-massima titolo="Steigzeit und maximale Höhe"}
Ein Körper, der von der Höhe $y_0$ mit einer Geschwindigkeit von $v_0 > 0$ nach oben geschoben wird, mit einer vernachlässigbaren Luftwiderstandsfähigkeit erreicht den höchsten Punkt bei $t_s$ und $h_{\max}$ Daten von
$$
t_s = \frac{v_0}{g} ,
\qquad
h_{\max} = y_0 + \frac{v_0^2}{2g} .
$$
Die Bewegung ist symmetrisch, d.h. der Körper durchläuft die Starthöhe im Moment $2\,t_s$ mit Geschwindigkeit $-v_0$ wieder und er durchläuft jede Zwischenhöhe zweimal, mit entgegengesetzten Geschwindigkeiten. Für $v_0 = 15\,\mathrm{m/s}$ hat man $t_s = 1{,}53\,\mathrm{s}$ und der Körper steigt $\dfrac{v_0^2}{2g} = 11{,}5\,\mathrm{m}$ über dem Startpunkt.

::grafico{f="15*x-4.905*x^2+0*sqrt(x*(3.0581-x))" punti="1.529,11.47,pieno" segmenti="1.529,0,1.529,11.47" xmin=-1 xmax=4 ymin=-2 ymax=14 nomi="t,y" titolo="Start aus dem Boden mit $v_0 = 15\,\mathrm{m/s}$: Die Höhe $y(t) = v_0\,t - \dfrac{1}{2}\,g\,t^2$ ist maximal, $11{,}5\,\mathrm{m}$, sofort $t_s = 1{,}53\,\mathrm{s}$, und die Grafik ist symmetrisch zur Gerade $t = t_s$"}

:::dimostrazione
Am höchsten Punkt geht die Geschwindigkeit von positiv zu negativ, so dass sie verschwindet, und die Gleichung $v_0 - g\,t_s = 0$ gibt $t_s = \dfrac{v_0}{g}$ an. Die Ersetzung in die Positionsfunktion gibt
$$
y(t_s) = y_0 + v_0\,\frac{v_0}{g} - \frac{1}{2}\,g\,\frac{v_0^2}{g^2} = y_0 + \frac{v_0^2}{2g} .
$$
Die Positionsfunktion kann bis zum Quadrat $y(t) = h_{\max} - \dfrac{1}{2}\,g\,(t - t_s)^2$ geschrieben werden, so dass die Höhen zum Zeitpunkt $t_s - \tau$ und $t_s + \tau$ zusammenfallen, während die Geschwindigkeiten $v(t) = -g\,(t - t_s)$ in diesen Augenblicken entgegengesetzt sind. Mit $\tau = t_s$ erhält man die Rückkehr zur Höhe $y_0$ im Moment $2\,t_s$ mit Geschwindigkeit $-g\,t_s = -v_0$.
:::
::::

## Zeitdiagramme und Flächeninhalte

:::osservazione{#grafici-orari titolo="Zeitdiagramme lesen"}
Die Graphen $x(t)$, $v(t)$ und $a(t)$ derselben Bewegung sind durch Ableitungen verwandt. Die Steigung des Graphen von $x(t)$ ist die Geschwindigkeit, und die Steigung des Graphen von $v(t)$ ist die Beschleunigung. In der gleichmäßigen Bewegung ist der Graph von $x(t)$ eine gerade Linie, die von $v(t)$ eine horizontale Linie und die von $a(t)$ fällt mit der Zeitachse zusammen; in der gleichmäßig beschleunigten Bewegung $x(t)$ ist eine Parabel, $v(t)$ eine abfallende Linie und $a(t)$ eine horizontale Linie. Aus dem Geschwindigkeitsdiagramm liest man daher die Momente, in denen der Punkt in Ruhe ist ($v = 0$), die, in denen er seine Bewegung umkehrt ($v$ Änderungszeichen) und die Phasen bei konstanter Geschwindigkeit (horizontale Segmente). Der umgekehrte Schritt, vom Geschwindigkeitsdiagramm bis zur Position, wird mit Flächen durchgeführt.
:::

:::richiamo{titolo="Hauptsatz der Differential- und Integralrechnung"}
Wenn $f$ kontinuierlich auf $[a, b]$ und $F$ ist eines seiner Stammfunktionen, dann $\displaystyle\int_a^b f(t)\,dt = F(b) - F(a)$. Für eine positive Funktion ist das Integral der Bereich der Region zwischen dem Graphen und der horizontalen Achse; für die Berechnung von Integral beziehen wir uns auf das Thema Integralrechnung in Mathematische Analyse 1.
:::

::::teorema{#area-sotto-il-grafico-della-velocita titolo="Verschiebung als Bereich unter dem Geschwindigkeitsdiagramm"}
Lassen Sie $v(t)$ kontinuierlich auf dem Intervall $[t_1, t_2]$ sein, mit einer endlichen Anzahl von Zeichen Änderungen. Dann sind die Verschiebung und die Distanz zwischen $t_1$ und $t_2$
$$
\Delta x = \int_{t_1}^{t_2} v(t)\,dt ,
\qquad
d = \int_{t_1}^{t_2} |v(t)|\,dt .
$$
Im Geschwindigkeitsdiagramm ist die Verschiebung der gezeichnete Bereich zwischen dem Graphen und der Zeitachse, in dem die Teile über der Achse positiv und die unter negativ zählen; die zurückgelegte Strecke ist die Summe der Bereiche, die alle mit positivem Zeichen aufgenommen werden. In gleicher Weise ist die Änderung der Geschwindigkeit der signierte Bereich unter der Beschleunigungsgraph, $\Delta v = \displaystyle\int_{t_1}^{t_2} a(t)\,dt$. Wenn der Graph von $v(t)$ aus geraden Segmenten besteht, sind die Bereiche Dreiecke, Rechtecke und Trapezoide, und sie werden mit elementarer Geometrie berechnet. Für die Positionsfunktion $x(t) = 4t - t^2$, deren Geschwindigkeit $v(t) = 4 - 2t$ beträgt, zwischen $0$ und $3\,\mathrm{s}$ erhält man $\Delta x = 3\,\mathrm{m}$ und $d = 5\,\mathrm{m}$, in Übereinstimmung mit $x(3) - x(0) = 3\,\mathrm{m}$.

::grafico{f="4-2*x+0*sqrt(x*(3-x))" area="4-2*x;0;0;2|0;4-2*x;2;3" xmin=-1 xmax=4 ymin=-3 ymax=5 nomi="t,v" titolo="Für $v(t) = 4 - 2t$ zwischen $0$ und $3\,\mathrm{s}$ hat das Dreieck über der Achse Fläche $4$ und das untere Fläche $1$: die Verschiebung ist $4 - 1 = 3\,\mathrm{m}$, die zurückgelegte Strecke $4 + 1 = 5\,\mathrm{m}$"}

:::dimostrazione
Da $\dfrac{dx}{dt} = v$ ist die Positionsfunktion ein Gegenmittel der Geschwindigkeit und durch das **fundamentale Theorem der Kalküle** $\displaystyle\int_{t_1}^{t_2} v(t)\,dt = x(t_2) - x(t_1) = \Delta x$. Für die Entfernung wird $[t_1, t_2]$ in die Intervalle unterteilt, in denen $v$ das Zeichen nicht ändert. In jedem von ihnen kehrt der Punkt seine Bewegung nicht um, so ist die zurückgelegte Strecke der Betrag der Verschiebung, d.h. $\left|\displaystyle\int v\,dt\right| = \displaystyle\int |v|\,dt$; Summen über die Intervalle geben die zweite Formel. Die Formel für $\Delta v$ ist in der gleichen Weise bewiesen, weil $v$ eine Stammfunktion von $a$ ist.
:::
::::

:::esempio{titolo="Platz von einem Aufzug"}
Ein Aufzug beginnt bei der Ruhe, beschleunigt gleichmäßig für $2{,}0\,\mathrm{s}$ bis $3{,}0\,\mathrm{m/s}$, steigt bei konstanter Geschwindigkeit für $6{,}0\,\mathrm{s}$ und verlangsamt dann gleichmäßig, bis er $2{,}0\,\mathrm{s}$ anhält. Der Geschwindigkeitsgraph grenzt ein Trapez mit der Zeitachse, und die zurückgelegte Strecke ist sein Gebiet: $3{,}0\,\mathrm{m}$ in der ersten Phase (Dreieck), $18\,\mathrm{m}$ im zweiten (Rechteck) und $3{,}0\,\mathrm{m}$ im dritten, $24\,\mathrm{m}$ insgesamt. Die Beschleunigungen der drei Phasen sind die Steigungen der drei Segmente, nämlich $1{,}5\,\mathrm{m/s^2}$, $0$ und $-1{,}5\,\mathrm{m/s^2}$.

::grafico{f="min(1.5*x,3,1.5*(10-x))+0*sqrt(x*(10-x))" area="min(1.5*x,3,1.5*(10-x));0;0;10" xmin=-2 xmax=12 ymin=-1 ymax=4 nomi="t,v" titolo="Geschwindigkeit des Aufzugs in $\mathrm{m/s}$ in Abhängigkeit von der Zeit in Sekunden: die Trapezfläche, $3 + 18 + 3 = 24$, ist der in Metern zurückgelegte Raum"}

:::

## Von der Beschleunigung zum Zeit-Ort-Gesetz

::::teorema{#integrazione-della-legge-oraria titolo="Zeitgesetz von der Beschleunigung an"}
$a(t)$ kontinuierlich sein lassen und $x_0$ und $v_0$ die Position und die Geschwindigkeit im Moment $t_0$ sein lassen. Dann ist die Bewegung einzigartig bestimmt, und für jeden $t$
$$
v(t) = v_0 + \int_{t_0}^{t} a(s)\,ds ,
\qquad
x(t) = x_0 + \int_{t_0}^{t} v(s)\,ds .
$$
Man integriert zweimal, zuerst die Beschleunigung, um die Geschwindigkeit zu erhalten und dann die Geschwindigkeit, um die Positionsfunktion zu erhalten, und bei jeder Integration wird die Konstante durch die entsprechende Ausgangsbedingung fixiert. Zum Beispiel erhält man mit $a(t) = 2t$ ($a$ in $\mathrm{m/s^2}$, $t$ in Sekunden), $v_0 = 1\,\mathrm{m/s}$ und $x_0 = 0$ zum Zeitpunkt $t_0 = 0$,
$$
v(t) = 1 + t^2 ,
\qquad
x(t) = t + \frac{t^3}{3} ,
$$
Der Punkt ist also im Moment $t = 3\,\mathrm{s}$ bei $x = 12\,\mathrm{m}$ mit Geschwindigkeit $10\,\mathrm{m/s}$. Die kinematischen Gleichungen für gleichmäßig beschleunigte Bewegung sind der besondere Fall von Konstante $a$.

:::dimostrazione
Die Funktion $w(t) = v_0 + \displaystyle\int_{t_0}^{t} a(s)\,ds$ hat die Ableitung $a(t)$ durch das **fundamentale Theorem der Kalkül** und entspricht $v_0$ bei $t_0$. Der Unterschied $v(t) - w(t)$ hat daher die Ableitung null und ist bei $t_0$ Null, also gleich Null und $v = w$. Die gleiche Argumentation, die auf die Positionsfunktion, die Ableitung $v$ hat und $x_0$ bei $t_0$ entspricht, angewendet wird, gibt die zweite Formel. Insbesondere zwei Bewegungen mit der gleichen Beschleunigung und den gleichen Ausgangsbedingungen fallen zusammen.
:::
::::

:::osservazione{#condizioni-iniziali titolo="Anfangsbedingungen"}
Zwei Punkte mit der gleichen Beschleunigung können von verschiedenen Positionen mit unterschiedlichen Geschwindigkeiten starten, und dann haben sie unterschiedliche Positionsfunktionen. Um die Positionsfunktion zu bestimmen, müssen daher neben der Beschleunigung zwei Größen angegeben werden: die Position $x_0$ und die Geschwindigkeit $v_0$ im Moment $t_0$, genannt **Ausgangsbedingungen**. In der Dynamik wird die Beschleunigung durch die Kräfte durch Newtons zweites Gesetz bestimmt, und die Bewegung wird durch die Integration mit den ursprünglichen Bedingungen (wir beziehen uns auf das Thema über Newtons Gesetze) erreicht. Wenn die Beschleunigung als Funktion der Zeit bekannt ist, genügen zwei definitive Integrale; wenn sie von der Geschwindigkeit oder von der Position abhängt, werden Differentialgleichungen verwendet.
:::

## Geschwindigkeitsabhängige Beschleunigung

:::richiamo{titolo="Differenzielle Gleichungen für trennbare Variablen"}
Wenn $f$ kontinuierlich und $f(v_0) \neq 0$ ist, erfüllt die Lösung der Gleichung $\dfrac{dv}{dt} = f(v)$ mit $v(t_0) = v_0$, solange $f(v)$ nicht verschwindet, die Gleichheit $\displaystyle\int_{v_0}^{v} \frac{du}{f(u)} = t - t_0$. Für die Theorie beziehen wir uns auf das Thema über Differentialgleichungen in Mathematische Analyse 1.
:::

::::teorema{#accelerazione-proporzionale-alla-velocita titolo="Bewegung mit Geschwindigkeits-proportionaler Beschleunigung"}
$a = -k\,v$ mit $k > 0$ Konstante, $x_0$ und $v_0$ die Position und die Geschwindigkeit im Moment $t = 0$ sein lassen. Dann gilt
$$
v(t) = v_0\,e^{-k t} ,
\qquad
x(t) = x_0 + \frac{v_0}{k}\left(1 - e^{-k t}\right) .
$$
Es ist das Modell eines Körpers, der durch zähflüssigen Zug verlangsamt wird, wie ein Boot mit seinem Motor aus oder eine kleine Kugel, die sich langsam in einer Flüssigkeit bewegt; die Konstante $k$ wird in $\mathrm{s^{-1}}$ gemessen. Die Geschwindigkeit nimmt exponentiell ab und halbiert sich alle $\dfrac{\ln 2}{k}$ Sekunden, während die Position auf $x_0 + \dfrac{v_0}{k}$ neigt; daher bewegt sich der Körper insgesamt die endliche Entfernung $\dfrac{v_0}{k}$. Für ein Boot mit $v_0 = 5{,}0\,\mathrm{m/s}$ und $k = 0{,}50\,\mathrm{s^{-1}}$ halbiert sich die Geschwindigkeit alle $1{,}4\,\mathrm{s}$ und die zurückgelegte Gesamtstrecke beträgt $10\,\mathrm{m}$.

::grafico{f="5*exp(-0.5*x)+0*sqrt(x)" area="5*exp(-0.5*x);0;0;9" xmin=-1 xmax=9 ymin=-1 ymax=6 nomi="t,v" titolo="Geschwindigkeit des Bootes, $v(t) = 5\,e^{-0{,}5\,t}$: die Region unter dem Diagramm, verlängert auf alle positiven Zeiten, hat Fläche $\dfrac{v_0}{k} = 10\,\mathrm{m}$, der gesamte Streckenraum"}

:::dimostrazione
Wenn $v_0 = 0$ die konstante Funktion $v = 0$ die Gleichung $\dfrac{dv}{dt} = -k\,v$ mit der Ausgangsbedingung löst, bleibt der Punkt in Ruhe. Wenn $v_0 \neq 0$ durch die Eindeutigkeit der Lösung des anfänglichen Werteproblems die Geschwindigkeit nie verschwindet und das Zeichen $v_0$ behält, so können die Variablen getrennt werden:
$$
\int_{v_0}^{v} \frac{du}{u} = -\int_0^t k\,ds
\quad\Longrightarrow\quad
\ln\frac{v}{v_0} = -k\,t
\quad\Longrightarrow\quad
v(t) = v_0\,e^{-k t} .
$$
Durch Integration der Geschwindigkeit mit dem Zustand $x(0) = x_0$ erhalten Sie
$$
x(t) = x_0 + \int_0^t v_0\,e^{-k s}\,ds = x_0 + \frac{v_0}{k}\left(1 - e^{-k t}\right) .
$$
:::
::::

:::osservazione{#velocita-limite titolo="Grenzgeschwindigkeit"}
Wird dem zähflüssigen Zug eine konstante Beschleunigung $A > 0$ hinzugefügt, wie bei einem in eine Flüssigkeit fallenden Körper, beträgt die Beschleunigung $a = A - k\,v$. Die Trennung von Variablen ergibt $\displaystyle\int_0^{v} \frac{du}{A - k\,u} = t$, d.h. $-\dfrac{1}{k}\ln\dfrac{A - k\,v}{A} = t$, und damit
$$
v(t) = \frac{A}{k}\left(1 - e^{-k t}\right) .
$$
Die Geschwindigkeit steigt und neigt zur **terminalen Geschwindigkeit** $v_L = \dfrac{A}{k}$, der Wert, bei dem die Beschleunigung verschwindet; nach einer Zeit, die ein paar Mal $\dfrac{1}{k}$ entspricht, ist die Bewegung praktisch gleichförmig. Für $A = 8{,}0\,\mathrm{m/s^2}$ und $k = 2{,}0\,\mathrm{s^{-1}}$ beträgt die Klemmgeschwindigkeit $4{,}0\,\mathrm{m/s}$, und nach $1{,}5\,\mathrm{s}$ hat die Geschwindigkeit $95\%$ von ihr erreicht.

::grafico{f="4*(1-exp(-2*x))+0*sqrt(x)" asintoti="y=4" segmenti="1.5,0,1.5,3.8" xmin=-1 xmax=4 ymin=-1 ymax=5 nomi="t,v" titolo="Mit $a = A - k\,v$ und Abfahrt von Stand Stand die Geschwindigkeit neigt bei der Grenzgeschwindigkeit $v_L = \dfrac{A}{k}$; für $A = 8\,\mathrm{m/s^2}$ und $k = 2\,\mathrm{s^{-1}}$ hat $v_L = 4\,\mathrm{m/s}$"}

:::

:::osservazione{#accelerazione-funzione-della-posizione titolo="Beschleunigung nach Position"}
Wird die Beschleunigung in Abhängigkeit von der Position angegeben, $a = a(x)$ oder die Geschwindigkeit in Abhängigkeit von der Position benötigt, wird die Kettenregel verwendet. Wenn der Punkt seine Bewegung nicht umkehrt, kann die Geschwindigkeit als Funktion von $x$ betrachtet werden, und
$$
a = \frac{dv}{dt} = \frac{dv}{dx}\,\frac{dx}{dt} = v\,\frac{dv}{dx} = \frac{d}{dx}\left(\frac{1}{2}\,v^2\right) .
$$
Die Integration zwischen $x_0$ und $x$ gibt
$$
\frac{1}{2}\,v^2 - \frac{1}{2}\,v_0^2 = \int_{x_0}^{x} a(\xi)\,d\xi ,
$$
die für konstant $a$ das Verhältnis $v^2 = v_0^2 + 2a\,(x - x_0)$ der gleichmäßig beschleunigten Bewegung ist. Die gleiche Gleichheit ist durch die Masse vervielfacht das Arbeitsenergietheorem, für das wir uns auf das Thema Arbeit und Energie beziehen. Mit $a = -c\,v^2$ und $v > 0$ erhält man $v\,\dfrac{dv}{dx} = -c\,v^2$, das heißt $\dfrac{dv}{dx} = -c\,v$ und damit $v = v_0\,e^{-c\,(x - x_0)}$.
:::
