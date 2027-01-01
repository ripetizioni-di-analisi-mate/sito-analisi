---
titolo: "Gleichmäßig beschleunigte geradlinige Bewegung"
sommario: "Beschleunigung, Bewegungsdiagramme, Ort-Zeit-Gesetz, Abbremsen eines Fahrzeugs bis zum Stillstand und senkrechte Bewegung im Schwerefeld."
---

## Die Beschleunigung

:::definizione{#accelerazione titolo="Die Geschwindigkeitsänderung"}
In diesem Kapitel bewegt sich der Körper stets auf einer Geraden. Darauf legen wir eine **Achse** fest, indem wir einen Ursprung und eine positive Richtung wählen. Die **Geschwindigkeit mit Vorzeichen** $v$ ist positiv, wenn sich der Körper in positiver Richtung bewegt, und negativ, wenn er sich in die Gegenrichtung bewegt. Der Wert ohne Vorzeichen heißt **Betrag** der Geschwindigkeit oder **Tempo**. So hat etwa die Geschwindigkeit $-8\,\mathrm{m/s}$ den Betrag $8\,\mathrm{m/s}$.

Die **mittlere Beschleunigung** die Geschwindigkeitsschwankungen, die sich durch die Zeit, in der sie stattfinden, auf der Achse ergeben. $v_i$ sei die Geschwindigkeit am Beginn des Intervalls und $v_f$ die Geschwindigkeit am Ende (die Subskripte $i$ und $f$ stehen für "initial" und "final"). Der griechische Buchstabe $\Delta$, der "delta" lautet, bezeichnet die Differenz zwischen einem Endwert und einem Anfangswert. $\Delta t=t_f-t_i$ ist daher die Dauer des Intervalls, das immer positiv ist.
$$
a_m=\frac{v_f-v_i}{\Delta t}.
$$
Die Einheit im SI (Internationales Einheitensystem, das System des Meters und das zweite) ist der Meter pro Sekunde, geteilt durch den zweiten, $\dfrac{\mathrm{m/s}}{\mathrm s}=\mathrm{m/s^2}$, gelesen "Meter pro Sekunde Quadrat". Ein Wert von $2\,\mathrm{m/s^2}$ bedeutet beispielsweise, dass die Geschwindigkeit jede Sekunde um $2\,\mathrm{m/s}$ steigt, wenn die Beschleunigung konstant bleibt.

Das Vorzeichen der Beschleunigung ist das Vorzeichen der Änderung $v_f-v_i$. Ein Radfahrer kann in die negative Richtung fahren, während sich die Geschwindigkeit von $-8$ auf $-2\,\mathrm{m/s}$ ändert. In diesem Fall ist die Änderung positiv, so dass die mittlere Beschleunigung positiv ist. Der Betrag der Geschwindigkeit sinkt von $8$ auf $2\,\mathrm{m/s}$, so dass der Radfahrer langsamer wird.
:::

:::esempio{titolo="Das Vorzeichen der Beschleunigung an der Steigung ablesen"}
Auf einem Geschwindigkeits-Zeit-Diagramm ist die Zeit auf der horizontalen Achse und die Geschwindigkeit auf der vertikalen Achse. Die **Slope** einer Geraden ist das Verhältnis der vertikalen Änderung zur horizontalen Änderung zwischen zwei ihrer Punkte. Auf diesem Graphen ist die Steigung $\dfrac{v_f-v_i}{\Delta t}$, also die mittlere Beschleunigung.

Die Geschwindigkeit ändert sich von $-8\,\mathrm{m/s}$ auf $-2\,\mathrm{m/s}$ in $3\,\mathrm{s}$. Die Veränderung ist
$$
-2-(-8)=-2+8=6\,\mathrm{m/s},
$$
So $a_m=\dfrac{6}{3}=2\,\mathrm{m/s^2}$. Wenn die Beschleunigung konstant ist, steigt die Geschwindigkeit stetig von $-8$ auf $-2\,\mathrm{m/s}$ und bleibt während dieser Phase negativ. Das Objekt bewegt sich daher in die negative Richtung und verlangsamt sich. In der Abbildung steigt die Gerade von A bis B, weil die Steigung positiv ist und unterhalb der Zeitachse bleibt, weil die Geschwindigkeit negativ ist.

::grafico{f="-8+2*x" xmin=0 xmax=3 ymin=-9 ymax=2 punti="0,-8,pieno,A;3,-2,pieno,B" nomi="t (s),v (m/s)" titolo="Die Steigung ist im gesamten Abschnitt positiv und die Geschwindigkeit negativ."}
:::

:::attenzione
Die mittlere Beschleunigung hängt nur von den beiden Geschwindigkeiten am Ende des Intervalls ab. Es entspricht der Beschleunigung in jedem Augenblick nur, wenn die Beschleunigung konstant ist. Zum Beispiel beginnt ein Auto in der Ruhe, bewegt sich und schließlich kommt wieder zur Ruhe. Dann $v_i=0$ und $v_f=0$, also ist die durchschnittliche Beschleunigung über die gesamte Fahrt gleich Null, obwohl das Auto während der Fahrt beschleunigt und gebremst wurde.
:::

:::esempio{#letture-irregolari titolo="Messintervalle unterschiedlicher Dauer"}
Ein Sensor zeichnet diese Zeiten und Geschwindigkeiten auf. Die Zeiten werden gemessen, sobald der Sensor eingeschaltet ist, was vor der ersten Lesung geschieht; deshalb hat die erste Lesung Zeit $2\,\mathrm s$.

| Zeit (s) | Geschwindigkeit (m/s) |
| ---: | ---: |
| 2 | −2 |
| 3 | 0 |
| 5 | 4 |
| 8 | 10 |

Für jedes Intervall zwischen zwei Messwerten wird die Geschwindigkeitssteigerung durch die Dauer geteilt:

- $2$ bis $3\,\mathrm s$: $\dfrac{0-(-2)}{3-2}=\dfrac{2}{1}=2\,\mathrm{m/s^2}$;
- $3$ bis $5\,\mathrm s$: $\dfrac{4-0}{5-3}=\dfrac{4}{2}=2\,\mathrm{m/s^2}$;
- $5$ bis $8\,\mathrm s$: $\dfrac{10-4}{8-5}=\dfrac{6}{3}=2\,\mathrm{m/s^2}$.

Die drei Verhältnisse sind gleich, so dass die Punkte auf einer Geraden mit Steigung $2\,\mathrm{m/s^2}$ liegen. Die Daten sind daher **konsistent**, d.h. im Einklang mit einem konstanten Slope **Modell**. Ein Modell ist die vereinfachte Beschreibung der Bewegung, die für Berechnungen verwendet wird, hier "beschleunigt immer die gleiche". Der Sensor zeichnet keine Daten zwischen zwei Messwerten auf, und während dieser Intervalle hätte die Geschwindigkeit kurze Veränderungen haben können, die die vier Messwerte nicht zeigen.
:::

:::osservazione{#stessi-estremi titolo="Zwei Verläufe mit derselben mittleren Beschleunigung"}
Zwei Objekte beginnen bei $4\,\mathrm{m/s}$ und erreichen $8\,\mathrm{m/s}$ in $4\,\mathrm s$.

- In der ersten Bewegung steigt die Geschwindigkeit um $1\,\mathrm{m/s}$ jede Sekunde.
- In der zweiten Bewegung bleibt die Geschwindigkeit bei $4\,\mathrm{m/s}$ für $2\,\mathrm s$, dann steigt jede Sekunde um $2\,\mathrm{m/s}$ für weitere $2\,\mathrm s$.

Die Gesamtänderung ist $8-4=4\,\mathrm{m/s}$ und die Gesamtdauer ist $4\,\mathrm s$ in beiden Bewegungen, so dass die mittlere Beschleunigung ist $\dfrac44=1\,\mathrm{m/s^2}$ in jeder. Auf halbem Weg durch das Intervall, bei $t=2\,\mathrm s$, bewegt sich das erste Objekt bei $4+1\cdot2=6\,\mathrm{m/s}$ und das zweite noch bei $4\,\mathrm{m/s}$. Auf dem Graphen ist die erste Bewegung eine einzelne Gerade; die zweite ist ein horizontales Segment, gefolgt von einem steileren Segment.

::grafico{f="4+x+0*sqrt(4-x);4+max(0,2*x-4)+0*sqrt(4-x)" xmin=0 xmax=4.3 ymin=0 ymax=9 punti="0,4,pieno;2,4,pieno;2,6,pieno;4,8,pieno" nomi="t (s),v (m/s)" legenda="\text{Erste Bewegung};\text{Zweite Bewegung}" titolo="Die Endpunkte stimmen überein. Im Inneren unterscheiden sich die Steigungen."}
:::

:::esempio{#conversione-accelerazione titolo="Geschwindigkeit in Kilometern pro Stunde und Zeit in Sekunden"}
Ein Fahrrad fährt von $18$ bis $36\,\mathrm{km/h}$ in $4\,\mathrm s$. Da $1\,\mathrm{km}=1000\,\mathrm m$ und $1\,\mathrm h=3600\,\mathrm s$ Geschwindigkeiten in Stundenkilometern in Metern pro Sekunde durch $3{,}6$ geteilt werden:
$$
18\,\mathrm{km/h}=\frac{18\cdot1000\,\mathrm m}{3600\,\mathrm s}=\frac{18}{3{,}6}\,\mathrm{m/s}=5\,\mathrm{m/s},\qquad 36\,\mathrm{km/h}=\frac{36}{3{,}6}\,\mathrm{m/s}=10\,\mathrm{m/s}.
$$
Der Anstieg ist daher $10-5=5\,\mathrm{m/s}$ und die durchschnittliche Beschleunigung ist $\dfrac54=1{,}25\,\mathrm{m/s^2}$. Die Umrechnung nur der Differenz $36-18=18\,\mathrm{km/h}$, die $5\,\mathrm{m/s}$ wird, ergibt das gleiche Ergebnis. Die Umwandlung teilt beide Geschwindigkeiten durch die gleiche Zahl, so dass Subtraktion zuerst kommen kann.
:::

:::osservazione{#tolleranza-pendenza titolo="Vereinbarkeit eines dritten Messwerts prüfen"}
Die Geschwindigkeiten, die bei $t=0$ und $t=2\,\mathrm s$ gemessen werden, sind $4$ und $8\,\mathrm{m/s}$. Wenn diese beiden Werte exakt sind, wird die Steigung $\dfrac{8-4}{2}=2\,\mathrm{m/s^2}$ fixiert. Das gleiche Modell auf $t=5\,\mathrm s$ zu erweitern, sagt $4+2\cdot5=14\,\mathrm{m/s}$ voraus.

Die dritte Lesung ergibt $13{,}5\,\mathrm{m/s}$ mit **absoluter Unsicherheit** $0{,}6\,\mathrm{m/s}$. Das bedeutet, dass der wahre Wert zwischen $13{,}5-0{,}6=12{,}9$ und $13{,}5+0{,}6=14{,}1\,\mathrm{m/s}$ liegt. Das Intervall enthält die Vorhersage $14\,\mathrm{m/s}$, so dass die Messung mit dem Modell übereinstimmt. Bei Unsicherheit von $0{,}2\,\mathrm{m/s}$ würde der Bereich von $13{,}3$ bis $13{,}7\,\mathrm{m/s}$ reichen. Die Vorhersage würde außerhalb davon liegen und die Messung wäre mit dem Modell unvereinbar. In beiden Fällen ist die Differenz zwischen der Messung und der Prognose $0{,}5\,\mathrm{m/s}$; die Entscheidung hängt vom Umfang des Messintervalls ab.
:::

## Das Geschwindigkeit-Zeit-Gesetz

:::teorema{#velocita titolo="Geschwindigkeit bei konstanter Beschleunigung"}
Die Beschleunigung ist **konstant**, wenn sich die Geschwindigkeit jede Sekunde um den gleichen Betrag ändert. In diesem Fall entspricht die Beschleunigung $a$ der durchschnittlichen Beschleunigung über jedes Intervall. $v_0$ ("v nought") sei die Geschwindigkeit im Moment $t=0$ und $v(t)$ die Geschwindigkeit im Moment $t$. Im Abstand von $0$ bis $t$ ergibt sich die Definition
$$
a=\frac{v(t)-v_0}{t}.
$$
Die Multiplikation beider Seiten um $t$ ergibt $at=v(t)-v_0$. $v_0$ zu beiden Seiten hinzufügen
$$
v(t)=v_0+at.
$$
Der Geschwindigkeits-Zeit-Diagramm ist daher eine Gerade. Die Steigung beträgt $a$ und der Wert bei $t=0$, wo die Gerade die vertikale Achse trifft, beträgt $v_0$. Für $a=0$ ist die Gerade horizontal, die Geschwindigkeit bleibt bei $v_0$ und die gleichmäßige Bewegung wird zurückgewonnen. Wenn $v$ und $a$ dasselbe Vorzeichen haben, steigt der Betrag der Geschwindigkeit. Wenn sie gegenüberliegende Zeichen haben, sinkt die Größe, bis das Objekt möglicherweise $v=0$ erreicht.
:::

:::esempio{titolo="Eine Geschwindigkeit mit Vorzeichenwechsel"}
Bei einem Wagen mit $v_0=6\,\mathrm{m/s}$ und $a=-2\,\mathrm{m/s^2}$ beträgt die Geschwindigkeit $v=6-2t$ in SI-Einheiten, das heißt $t$ in Sekunden und $v$ in Metern pro Sekunde. Die Geschwindigkeit ist Null, wenn $6-2t=0$, das heißt, $2t=6$ und $t=3\,\mathrm s$. Bis zu diesem Moment Geschwindigkeit und Beschleunigung haben entgegengesetzte Vorzeichen, so dass der Wagen verlangsamt. Wenn die Beschleunigung nach diesem Punkt aktiv bleibt, bewegt sich der Wagen in die negative Richtung. A $t=5\,\mathrm{s}$ Geschwindigkeit ist $6-2\cdot5=-4\,\mathrm{m/s}$. In dieser zweiten Stufe steigt die Größe, weil Geschwindigkeit und Beschleunigung negativ sind. In der Abbildung ist Punkt B, wo die Gerade die Zeitachse überquert, die **Umkehr**, das heißt der Moment, zu dem der Wagen die Richtung ändert.

::grafico{f="6-2*x" xmin=0 xmax=5 ymin=-5 ymax=7 punti="0,6,pieno,A;3,0,pieno,B;5,-4,pieno,C" nomi="t (s),v (m/s)" titolo="B ist der Umkehrpunkt. Vor B nimmt der Geschwindigkeitsbetrag ab, nach B nimmt er zu."}
:::

:::esempio{#origine-tempi titolo="Die Zeitdauer ab der ersten Ablesung berechnen"}
Eine Stoppuhr läuft bereits, wenn bei $t_i=2\,\mathrm s$ die Geschwindigkeit $v_i=-6\,\mathrm{m/s}$ gemessen wird. Von da an bleibt die Beschleunigung $3\,\mathrm{m/s^2}$. Die Zeit verstrichen, da die Messung $t-2$ ist, so dass in SI-Einheiten die Gleichung ist
$$
v=-6+3(t-2).
$$
Bei $t=5\,\mathrm s$ ist $5-2=3\,\mathrm s$ seit dem Ablesen vergangen, und die Geschwindigkeit beträgt $-6+3\cdot3=3\,\mathrm{m/s}$. Die Geschwindigkeit ist Null, wenn $3(t-2)=6$, das heißt, $t-2=2$. Dies geschieht $2\,\mathrm s$ nach der Lesung, wenn die Stoppuhr $4\,\mathrm s$ zeigt.

::grafico{f="-6+3*(x-2)" xmin=2 xmax=5.2 ymin=-7 ymax=4 punti="2,-6,pieno,I;4,0,pieno;5,3,pieno,F" nomi="t (s),v (m/s)" legenda="v=-6+3(t-2)" titolo="Das Intervall zwischen I und F dauert 3 s. In F zeigt die Stoppuhr 5 s an."}

Die Gleichung $v=-6+3t$ würde die Geschwindigkeit von $-6\,\mathrm{m/s}$ auf Zeit Null zuweisen. $t=2\,\mathrm s$ in diese Gleichung zu ersetzen würde $-6+6=0$ geben, in Unstimmigkeit mit der Lesung von $-6\,\mathrm{m/s}$.
:::

:::osservazione{#orologio-sfasato titolo="Zwei Uhren können dieselbe Beschleunigung messen"}
Ein Sensor zeichnet $3\,\mathrm{m/s}$ bei $7\,\mathrm s$ und $9\,\mathrm{m/s}$ bei $9\,\mathrm s$ auf. Seine Uhr wird gefunden, um vier Sekunden vor der Laboruhr zu lesen. Die Messwerte gehören daher zu den Laborzeiten $7-4=3$ und $9-4=5\,\mathrm s$. Das Intervall zwischen den beiden Messungen beträgt noch $2\,\mathrm s$, so dass beide Paare eine mittlere Beschleunigung von $\dfrac{9-3}{2}=3\,\mathrm{m/s^2}$ ergeben. Die Korrektur verschiebt alle Punkte auf dem Diagramm horizontal um den gleichen Betrag und lässt die Steigung unverändert. Es ist jedoch erforderlich, bevor man die Geschwindigkeit mit einem Ereignis vergleicht, das auf der Laboruhr aufgezeichnet wurde.
:::

:::osservazione{#area-accelerazione titolo="Wie sich Geschwindigkeitsänderungen addieren"}
Zwei aufeinander folgende Intervalle haben unterschiedliche konstante Beschleunigungen. Die Geschwindigkeitsgleichung ergibt in jedem Intervall $\Delta v=a\,\Delta t$, d. h. die Dauer multipliziert mit der signierten Beschleunigung. Zum Beispiel:

- $a=4\,\mathrm{m/s^2}$ für $1\,\mathrm s$ ergibt $\Delta v=4\cdot1=4\,\mathrm{m/s}$;
- $a=-1\,\mathrm{m/s^2}$ für $3\,\mathrm s$ ergibt $\Delta v=(-1)\cdot3=-3\,\mathrm{m/s}$.

Die Gesamtänderung beträgt $4+(-3)=1\,\mathrm{m/s}$, die Endgeschwindigkeit liegt also $1\,\mathrm{m/s}$ über der Anfangsgeschwindigkeit. Auf einem Beschleunigungs-Zeit-Graph ist jedes Intervall ein Rechteck mit Basis $\Delta t$ und Höhe $a$ und sein Bereich ist $a\,\Delta t$. Die Änderungen sind daher die **signierten Bereiche** der beiden Rechtecke. Ein Bereich unterhalb der Zeitachse zählt als negativ. Die durchschnittliche Beschleunigung über das gesamte Intervall beträgt $\dfrac{1}{1+3}=\dfrac14\,\mathrm{m/s^2}$.
:::

## Das Ort-Zeit-Gesetz

::::teorema{#posizione titolo="Ort bei konstanter Beschleunigung"}
Die **Position** $x$ ist die Zahl, die anzeigt, wo sich das Objekt auf der Achse befindet; $x_0$ ist die Ausgangsposition. Die **positionsgleichung** ist die Formel, die die Position in jedem Augenblick gibt. Während des konstanten Beschleunigungsintervalls ist die Position zum Moment $t$
$$
x(t)=x_0+v_0t+\frac12at^2.
$$
Jeder Begriff ist eine Länge: Im letzten gibt beispielsweise $\mathrm{m/s^2}$ multipliziert mit $\mathrm{s^2}$ Metern. Für $a\neq0$ enthält die Formel $t^2$, so dass der Positions-Zeit-Diagramm eine **Parabola** ist, eine symmetrische bogenförmige Kurve mit einem höchsten oder niedrigsten Punkt. Die Steigung dieses Graphen an jedem Punkt ist die Geschwindigkeit.

:::dimostrazione
Die **Versetzung** ist die Positionsänderung, $\Delta x=x-x_0$. Auf einem Geschwindigkeits-Zeit-Diagramm ist die Verschiebung der Bereich zwischen dem Graphen und der Zeitachse, wie in einer gleichförmigen Bewegung, wo der Bereich des Rechtecks Geschwindigkeit mal Zeit ist. Der Bereich ist signiert: die Teile unterhalb der Achse, wo die Geschwindigkeit negativ ist, zählen als negativ.

Zwischen $0$ und $t$ teilt sich die Region unter der Geraden $v=v_0+at$ in zwei Teile:

- ein Rechteck mit Basis $t$ und Höhe $v_0$, mit Fläche $v_0t$;
- ein Dreieck mit Basis $t$ und Höhe $at$, das die Änderung der Geschwindigkeit ist, mit signiertem Bereich $\dfrac12t(at)=\dfrac12at^2$.

Ihre Summe ist $\Delta x=v_0t+\dfrac12at^2$. Da $x=x_0+\Delta x$ gibt das Hinzufügen von $x_0$ die Gleichung an. Das Argument gilt auch, wenn der Graph die Achse durchquert, weil die Bereiche mit ihren Vorzeichen hinzugefügt werden.
:::
::::

:::esempio{titolo="Start aus der Ruhe"}
Ein Skater beginnt mit der Ruhe, also $v_0=0$ mit $a=2\,\mathrm{m/s^2}$. Nach $2\,\mathrm{s}$ ist die Geschwindigkeit $2\cdot2=4\,\mathrm{m/s}$ und die Verschiebung ist die Fläche des Dreiecks, $\dfrac12\cdot2\cdot4\,\mathrm m=4\,\mathrm m$. Nach $4\,\mathrm{s}$ ist die Geschwindigkeit $8\,\mathrm{m/s}$ und die Verschiebung $\dfrac12\cdot4\cdot8\,\mathrm m=16\,\mathrm m$. Die Verdoppelung der Dauer verdoppelt die Endgeschwindigkeit und vervierfacht die Entfernung von der Ruhe. Der Grund ist, dass auf dem Graphen sowohl die Basis als auch die Höhe des Dreiecks doppelt, und die Fläche wird $2\cdot2=4$ mal größer.

::grafico{f="2*x" area="2*x;0;0;4" xmin=0 xmax=4.5 ymin=0 ymax=9 punti="2,4,pieno,A;4,8,pieno,B" nomi="t (s),v (m/s)" titolo="Die Dreiecksfläche über vier Sekunden entspricht 16 m."}
:::

:::osservazione{#area-velocita titolo="Mittelwert aus Anfangs- und Endgeschwindigkeit"}
Die **mittlere Geschwindigkeit** auf einem Bereich ist die Verschiebung geteilt durch die Dauer. Bei konstanter Beschleunigung beträgt die Durchschnittsgeschwindigkeit $\dfrac{v_0+v_f}{2}$, der Durchschnitt der Endpunktgeschwindigkeiten. Tatsächlich ist die Verschiebung das Gebiet eines Trapezoids mit signierten Basen $v_0$ und $v_f$ und Höhe $t$, das heißt $\dfrac{v_0+v_f}{2}\,t$. Das gleiche Ergebnis folgt durch die Substitution $at=v_f-v_0$ in der Positionsgleichung:
$$
\Delta x=v_0t+\frac12(v_f-v_0)t=\frac{v_0+v_f}{2}\,t.
$$
Wenn das Objekt im Intervall umkehrt, fügt dieser Durchschnitt Beiträge von entgegengesetzten Zeichen hinzu. Die **zurückgelegte Entfernung** ist die Gesamtlänge des Weges und ist immer positiv. Es wird berechnet, indem man den Moment der Umkehr findet, wo $v=0$, und die Größen der beiden Verschiebungen, vor und nach der Umkehr.
:::

:::esempio{#distanza-inversione titolo="Verschiebung und Wegstrecke bei einer Richtungsumkehr"}
Ein Wagen startet am Ort $5\,\mathrm m$ mit $v_0=6\,\mathrm{m/s}$. Die Beschleunigung $a=-2\,\mathrm{m/s^2}$ bleibt bis zum Zeitpunkt $5\,\mathrm s$ konstant. Das Weg-Zeit-Gesetz lautet $x=5+6t+\dfrac12(-2)t^2=5+6t-t^2$. Die Geschwindigkeit $6-2t$ wird bei $3\,\mathrm s$ null. Zu diesem Zeitpunkt ist die Position $5+6\cdot3-3^2=14\,\mathrm m$. Zum Zeitpunkt $5\,\mathrm s$ befindet sich der Wagen am Ort $5+6\cdot5-5^2=10\,\mathrm m$.

::grafico{f="5+6*x-x^2+0*sqrt(5-x)" xmin=0 xmax=5.2 ymin=0 ymax=16 punti="0,5,pieno,I;3,14,pieno,M;5,10,pieno,F" nomi="t (s),x (m)" legenda="x=5+6t-t^2" titolo="Die Steigung des Ort-Zeit-Graphen ist in M null und wird nach M negativ."}

Displacement vergleicht nur die Ausgangs- und Endpositionen und ist $10-5=5\,\mathrm m$. Die Entfernung umfasst $14-5=9\,\mathrm m$ auf dem äußeren Bein und $14-10=4\,\mathrm m$ auf dem Rücklauf, für insgesamt $13\,\mathrm m$. Bei Punkt M, dem höchsten Punkt der Parabel, ist die Steigung Null, weil die Geschwindigkeit Null ist. Die **Tant** zur Kurve in M, d.h. die Gerade, die die Kurve an diesem Punkt berührt, ist daher horizontal. Die Position bleibt positiv auf dem Rücklauf. Die Bewegungsrichtung wird durch die Steigung gegeben, die während dieses Beins negativ ist.
:::

:::esempio{#spostamenti-consecutivi titolo="Beschleunigung aus zwei aufeinanderfolgenden Verschiebungen bestimmen"}
Ein Wagen bewegt $10\,\mathrm m$ in den ersten $2\,\mathrm s$ und $18\,\mathrm m$ in den nächsten $2\,\mathrm s$. Angenommen, seine Beschleunigung ist konstant. $T$ sei die Dauer jedes Intervalls und $v_0$ die Geschwindigkeit am Anfang des ersten. Aus der Positionsgleichung ergeben sich die beiden Verschiebungen:

- Erstes Intervall: $\Delta x_1=v_0T+\dfrac12aT^2$;
- zweites Intervall, das mit Geschwindigkeit $v_0+aT$ beginnt: $\Delta x_2=(v_0+aT)T+\dfrac12aT^2$.

Bei Subtraktion werden die Bedingungen $v_0T$ und $\dfrac12aT^2$ aufgehoben. Die Differenz zwischen den Verschiebungen ist daher $\Delta x_2-\Delta x_1=(aT)T=aT^2$.

In diesem Fall $a=\dfrac{18-10}{2^2}=\dfrac84=2\,\mathrm{m/s^2}$. Die Substitution in die Gleichung des ersten Intervalls ergibt $10=2v_0+\dfrac12\cdot2\cdot2^2=2v_0+4$, also $2v_0=6$ und $v_0=3\,\mathrm{m/s}$. Am Anfang des zweiten Intervalls ist die Geschwindigkeit $3+2\cdot2=7\,\mathrm{m/s}$. Die über dieses Intervall berechnete Verschiebung beträgt $7\cdot2+4=18\,\mathrm m$, was die zweite Lesung bestätigt.
:::

## Eine Beziehung ohne Zeit

:::teorema{#senza-tempo titolo="Geschwindigkeit und Verschiebung"}
Wenn die Verschiebung bekannt ist, aber die Zeit fehlt, werden zwei Formeln, die unter konstanter Beschleunigung gültig sind, kombiniert:

- aus der Geschwindigkeitsgleichung $v_f-v_0=at$;
- Die mittlere Geschwindigkeit beträgt $\Delta x=\dfrac{v_0+v_f}{2}\,t$, das heißt $(v_f+v_0)\,t=2\Delta x$.

Man erhält
$$
v_f^2-v_0^2=(v_f-v_0)(v_f+v_0)=at(v_f+v_0)=2a\Delta x.
$$
Der erste Schritt ist die Differenz von zwei Quadraten, $A^2-B^2=(A-B)(A+B)$; der zweite Ersatz $v_f-v_0=at$, der dritte Ersatz $(v_f+v_0)\,t=2\Delta x$. Die Beziehung ist auch geschrieben $v_f^2=v_0^2+2a\Delta x$. Es gibt das Quadrat der Geschwindigkeit, und die Quadratwurzel gibt ihre Größe. Die Wahl des Zeichens erfordert, dass man die Bewegungsrichtung in diesem Moment kennt. Eine Position kann sowohl auf der Außenseite als auch auf der Rücklaufseite erreicht werden. An den beiden Kreuzungen gibt das Verhältnis das gleiche $v_f^2$, also die gleiche Größe, mit entgegengesetzten Zeichen.
:::

:::esempio{titolo="Bremsung bei bekanntem Bremsweg"}
Ein Fahrzeug fährt bei $12\,\mathrm{m/s}$ in die positive Richtung und verliert jede Sekunde $2\,\mathrm{m/s}$, also $a=-2\,\mathrm{m/s^2}$. Nach dem Verschieben $20\,\mathrm{m}$ während der Bremsung, in SI-Einheiten
$$
v^2=12^2+2\cdot(-2)\cdot20=144-80=64.
$$
Da sich das Fahrzeug noch in die positive Richtung bewegt, beträgt seine Geschwindigkeit $\sqrt{64}=8\,\mathrm{m/s}$. Die Substitution in die Geschwindigkeitsgleichung ergibt $8=12-2t$, das heißt $t=2\,\mathrm{s}$. Die Positionsgleichung reproduziert die gegebene Verschiebung, $12\cdot2-\dfrac12\cdot2\cdot2^2=24-4=20\,\mathrm m$.
:::

:::attenzione{#posizione-accessibile titolo="Mit einem Quadrat prüfen, ob der Punkt erreichbar ist"}
Nehmen Sie $v_0=12\,\mathrm{m/s}$ und $a=-2\,\mathrm{m/s^2}$ noch mal. Bei einer positiven Verschiebung von $40\,\mathrm m$ würde das Verhältnis $v^2=144-4\cdot 40=144-160=-16$ in SI-Einheiten ergeben. Das Quadrat einer Zahl ist immer größer oder gleich Null, also hat keine Geschwindigkeit Quadrat $-16$. Der Punkt bei $40\,\mathrm m$ liegt also während dieser Bewegung jenseits der maximalen Position des Trolleys. Die am weitesten entfernte Position tritt bei $v=0$, d.h. $0=144-4\Delta x$, auf, was $\Delta x=\dfrac{144}{4}=36\,\mathrm m$ ergibt.

::grafico{f="144-4*x+0*sqrt(36-x)" xmin=0 xmax=41 ymin=0 ymax=155 punti="0,144,pieno;20,64,pieno;36,0,pieno" nomi="Δx (m),v² (m²/s²)" legenda="v^2=144-4\Delta x" titolo="In der ursprünglichen Bewegungsrichtung ist der Bereich bis Δx = 36 m physikalisch erreichbar."}

In der Abbildung $v^2$ befindet sich auf der vertikalen und $\Delta x$ auf der horizontalen Achse. Der Graph ist die Gerade $v^2=v_0^2+2a\Delta x$, also ist seine Steigung $2a$. Zwei Punkte auf dem Diagramm können daher geben $a$. Zwischen den Verschiebungen $0$ und $20\,\mathrm m$ fällt das Quadrat beispielsweise von $144$ auf $64$, also um $80\,\mathrm{m^2/s^2}$. $-80$ durch $20\,\mathrm m$ zu teilen gibt $-4\,\mathrm{m/s^2}$ und zwei wiederum zu teilen gibt $a=-2\,\mathrm{m/s^2}$.
:::

## Bremsen und Reaktionszeit

:::osservazione{#frenata titolo="Die Strecke bis zum Stillstand"}
Die Anfangsrichtung des Fahrzeugs wird als positiv gewählt. Die **Verzögerung** ist der Betrag der Beschleunigung während der Bremsung; sie wird durch $b>0$ bezeichnet, und die signierte Beschleunigung ist $a=-b$. Wenn die Bremsung bei konstanter $a=-b$ bis zur Ruhezeit erfolgt, stoppt das Fahrzeug bei $v=0$, d. h. $0=v_0-bt_a$. Die **Stoppzeit** ist daher
$$
t_a=\frac{v_0}{b}.
$$
Auf demselben Bein ergibt das Verhältnis ohne Zeit, mit $v_f=0$ und $a=-b$, $0=v_0^2-2bs_f$. Die **Bremsdistanz** ist daher
$$
s_f=\frac{v_0^2}{2b}.
$$
Das Bremsmodell endet in Ruhe, es sei denn, eine andere Kraft bewirkt dann eine Umkehrung. Die Verlängerung der Geraden $v=v_0-bt$ über $t_a$ hinaus würde die Geschwindigkeit negativ werden, d.h. das Modell würde eine Rückbewegung beschreiben, die die Bremsen nicht erzeugen.

Bevor die Bremsen wirken, geht eine **Reaktionszeit** $t_r$ vor, d.h. die Zeit zwischen dem Moment, in dem der Fahrer die Gefahr sieht und dem Moment, in dem die Bremsen zu handeln beginnen. Das zweistufige Modell ist wie folgt:

- während der Reaktion hält das Fahrzeug die Geschwindigkeit $v_0$ und deckt den **Reaktionsabstand** $s_r=v_0t_r$ ab;
- dann bremst es und deckt den Bremsweg $s_f$ ab.

Die Gesamthaltestrecke beträgt $s_r+s_f$. Die Verdoppelung $v_0$ bei festem $b$ und $t_r$ verdoppelt den Reaktionsabstand, da er proportional zu $v_0$ ist. Der Bremsweg vervierfacht sich, weil er $v_0^2$ und $(2v_0)^2=4v_0^2$ enthält.
:::

:::esempio{titolo="Ein Rechteck und ein Dreieck im Anhalteweg"}
Für $v_0=20\,\mathrm{m/s}$, $t_r=1\,\mathrm{s}$ und $b=5\,\mathrm{m/s^2}$ beträgt der Reaktionsabstand $20\cdot1=20\,\mathrm m$. Bremsen dauert $\dfrac{20}{5}=4\,\mathrm s$ und der Bremsweg ist die Fläche des Dreiecks, $\dfrac12\cdot4\cdot20\,\mathrm m=40\,\mathrm m$. Das Fahrzeug hält $1+4=5\,\mathrm s$ nach der Kenntnis der Gefahr und fährt $20+40=60\,\mathrm m$ insgesamt. In der Abbildung ist die Reaktionsdistanz der Bereich des Rechtecks vor R und der Bremsabstand der Bereich des Dreiecks von R bis F.

::grafico{f="20-5*max(0,x-1)+0*sqrt(5-x)" area="20;0;0;1|25-5*x;0;1;5" xmin=0 xmax=5.5 ymin=0 ymax=23 punti="1,20,pieno,R;5,0,pieno" etichette="4.87,3,F" nomi="t (s),v (m/s)" titolo="Vor R liegt die Reaktionszeit. Von R bis F wird gebremst."}
:::

:::esempio{#reazione-inversa titolo="Aus der Gesamtstrecke die Dauer einer Phase bestimmen"}
Bei einer idealisierten Prüfung fährt ein Fahrzeug mit $16\,\mathrm{m/s}$ und Bremsen mit einer Beschleunigungsbetrag von $4\,\mathrm{m/s^2}$. Alleine Bremsen decken $\dfrac{16^2}{2\cdot4}=\dfrac{256}{8}=32\,\mathrm m$. Wenn der gemessene Abstand von Signal zu Signal $48\,\mathrm m$ beträgt, deckte das Fahrzeug $48-32=16\,\mathrm m$ während der Reaktion ab. Bei einer konstanten Geschwindigkeit von $16\,\mathrm{m/s}$ dauert diese Entfernung $\dfrac{16}{16}=1\,\mathrm s$.

::grafico{f="32+16*x" xmin=0 xmax=2.2 ymin=0 ymax=70 punti="0,32,pieno;1,48,pieno;2,64,pieno" nomi="tᵣ (s),s (m)" legenda="s=32+16t_r" titolo="Der Achsenabschnitt entspricht dem reinen Bremsweg. Die Steigung ist die Geschwindigkeit während der Reaktionszeit."}

Die Abbildung zeigt die Gesamtdistanz $s=32+16t_r$, wenn die Reaktionszeit variiert. Das **Intercept**, d.h. der Wert für $t_r=0$, ist der Bremsweg allein. Eine Gesamtdistanz unter $32\,\mathrm m$ würde eine negative Reaktionszeit geben, die kein echter Test haben kann. Eine der anderen Annahmen des Modells, wie die konstante Größenordnung der Verzögerung, würde dann eine unabhängige Überprüfung benötigen.
:::

## Freier Fall und senkrechter Wurf

:::teorema{#caduta titolo="Vertikale Bewegung nahe der Erdoberfläche"}
Luftwiderstand und die geringe Veränderung der Schwerkraft mit Höhe werden ignoriert. Dann hat ein Objekt, das sich vertikal in der Nähe der Erde bewegt, eine konstante Beschleunigung, die nach unten zeigt. Sein Modul ist die **Erdbeschleunigung** $g$, die für alle Körper unabhängig von ihrer Masse gleich ist. Es wird $g\simeq9{,}81\,\mathrm{m/s^2}$ in der Nähe des Bodens verwendet (das Symbol $\simeq$ wird "etwa gleich" genannt), oder der Wert wird in dem Problem angegeben. Aufwärts als positiv ergibt $a=-g$. Mit $y$ die Höhe, $y_0$ die Anfangshöhe und $v_0$ die signierte Anfangsgeschwindigkeit, ersetzt $a=-g$ in den Gleichungen der Bewegung gibt
$$
v(t)=v_0-gt,\qquad y(t)=y_0+v_0t-\frac12gt^2.
$$
Das Verhältnis ohne Zeit wird $v^2=v_0^2-2g(y-y_0)$.

Für ein Objekt, das in Höhe $h$ über dem Boden aus der Ruhe entlassen wurde, $v_0=0$, $y_0=h$ und $y=0$ am Boden. $0=h-\dfrac12gt^2$, das heißt $t^2=\dfrac{2h}{g}$. Die einzige positive Dauer ist $t=\sqrt{\dfrac{2h}{g}}$; die andere Lösung, $-\sqrt{\dfrac{2h}{g}}$, kommt vor der Freisetzung.

Für einen Aufwärtsstart, $v=0$ am höchsten Punkt, genannt **apex**. Die Beschleunigung in diesem Moment bleibt $-g$, also sofort danach wird die Geschwindigkeit negativ und das Objekt beginnt zu fallen. Die Einstellung $v=0$ in der Geschwindigkeitsgleichung ergibt $0=v_0-gt$, also ist die Zeit bis zum höchsten Punkt $\dfrac{v_0}{g}$. Die Einstellung $v=0$ in der Relation ohne Zeit gibt $0=v_0^2-2g(y-y_0)$ an, so dass die gewonnene Höhe $\dfrac{v_0^2}{2g}$ ist.
:::

:::esempio{titolo="Gleiche Höhen zu verschiedenen Zeiten"}
Ein Ball beginnt bei $y_0=0$ mit $v_0=20\,\mathrm{m/s}$. Mit $g=10\,\mathrm{m/s^2}$, $\dfrac12g=5$, also $y=20t-5t^2$ in Metern. Die Höhe $15\,\mathrm m$ wird durch Lösung $20t-5t^2=15$ erreicht. Alles auf die linke Seite zu bewegen und durch $-5$ zu teilen, ergibt $t^2-4t+3=0$, das heißt $(t-1)(t-3)=0$. Die Lösungen sind $t=1\,\mathrm s$ und $t=3\,\mathrm s$. Die Geschwindigkeit $v=20-10t$ in diesen Momenten ist $+10$ bzw. $-10\,\mathrm{m/s}$. Bei $1\,\mathrm s$ steigt der Ball, bei $3\,\mathrm s$ fällt er mit der gleichen Geschwindigkeit. Der höchste Punkt ist $t=\dfrac{20}{10}=2\,\mathrm s$ und $y=20\cdot2-5\cdot2^2=20\,\mathrm m$.

::grafico{f="20*x-5*x^2+0*sqrt(4-x)" xmin=0 xmax=4.5 ymin=0 ymax=22 punti="1,15,pieno,A;2,20,pieno,M;3,15,pieno,B" nomi="t (s),y (m)" titolo="A und B liegen auf gleicher Höhe. Zwischen den beiden Punkten wechselt die Steigung das Vorzeichen."}
:::

:::attenzione
Die vertikale Bewegungsgleichung gilt bis zum Kontakt mit dem Boden. Nach dem Aufprall stoppt oder springt das Objekt, während die Parabel unter dem Boden verlängert gibt negative Höhen und andere mathematische Lösungen, die nicht beschreiben das Objekt. In Problemen überprüft man daher, dass der gefundene Moment in der **physischen Domäne** der Bewegung liegt, d.h. zwischen Start und Impact, bevor man eine Lösung der Gleichung interpretiert.
:::

:::esempio{#radici-dominio titolo="Die zum beobachteten Bewegungsablauf passende Lösung wählen"}
Ein Objekt wird von $15\,\mathrm m$ Höhe mit einer Geschwindigkeit von $10\,\mathrm{m/s}$ nach oben gestartet. Mit $g=10\,\mathrm{m/s^2}$ und einem vernachlässigbaren Luftwiderstand beträgt seine Höhe in Metern $15+10t-5t^2$. Die Höhe des Bodens ist Null, also $15+10t-5t^2=0$. Die Aufteilung der Gleichung durch $-5$ ergibt $t^2-2t-3=0$. Die beiden Zahlen mit Produkt $-3$ und Summe $-2$ sind $1$ und $-3$, so dass die Gleichung $(t+1)(t-3)=0$ geschrieben werden kann. Die **roots**, also seine Lösungen, sind $t=-1\,\mathrm s$ und $t=3\,\mathrm s$.

Die Wurzel $t=-1\,\mathrm s$ geht dem Start voraus und liegt außerhalb des modellierten Intervalls. Der Aufprall erfolgt nach $3\,\mathrm s$, mit Geschwindigkeit $v=10-10\cdot3=-20\,\mathrm{m/s}$. Das Vorzeichen zeigt nach unten Bewegung und die Geschwindigkeit ist $20\,\mathrm{m/s}$. Der Höhepunkt tritt auf, wo $10-10t=0$, das heißt, bei $1\,\mathrm s$, zwischen Start und Aufprall. Dort ist die Geschwindigkeit Null, aber die Steigung des Geschwindigkeits-Zeit-Diagramms, das heißt die Beschleunigung, bleibt $-g$.

::grafico{f="10-10*x+0*sqrt(3-x)" xmin=0 xmax=3.2 ymin=-24 ymax=12 punti="0,10,pieno;1,0,pieno,M;3,-20,pieno" nomi="t (s),v (m/s)" legenda="v=10-10t" titolo="Die tatsächliche Bewegung beginnt bei t = 0 und endet am Boden bei t = 3 s. M ist der höchste Punkt."}
:::

:::osservazione{#asse-verticale titolo="Die Achsenorientierung ändert die Vorzeichen"}
Ein Objekt wird bei $6\,\mathrm{m/s}$, bei $g=10\,\mathrm{m/s^2}$ nach oben gestartet. Wenn die Achse positiv nach unten ist, ist der Start in der negativen Richtung und die Schwerkraft in der positiven Richtung, so schreiben wir $v_0=-6\,\mathrm{m/s}$ und $a=+10\,\mathrm{m/s^2}$. Die Geschwindigkeit beträgt $v=-6+10t$ und storniert sich für $10t=6$, das heißt $t=0{,}6\,\mathrm s$. Wenn man die Achse nach oben richtet, würde man $v=6-10t$, die für den gleichen $t=0{,}6\,\mathrm s$ abgesagt würde, haben. Die beiden Ausdrücke haben entgegengesetzte Vorzeichen und erreichen im gleichen Moment Null.
:::
