---
titolo: "Mechanik von Massenpunkten und Systemen"
sommario: "Ort und Bewegung, Kräfte und Zwangsbedingungen, Arbeit und Energie, Kraftstöße und Zusammenstöße, Massenmittelpunkt und Hebel. Modelle, Annahmen und Überprüfung der Ergebnisse."
---

:::osservazione
Die Mechanik untersucht die Bewegung von Körpern und ihre Ursachen. Wo befindet sich ein Körper zu einem bestimmten Zeitpunkt? Welche Kräfte ändern seine Bewegung? Welche Größen, etwa die Energie, bleiben während der Bewegung erhalten? Zu Beginn jeder Aufgabe legt man das **System** fest, also den Körper oder die Gruppe von Körpern, die man untersucht. Eine innere Kraft übt ein Körper des Systems auf einen anderen Körper desselben Systems aus. Eine äußere Kraft wirkt von außen auf das System. Anschließend wählt man das Bezugssystem mit Ursprung und Achsen und legt vereinfachende Annahmen fest, etwa dass keine Reibung auftritt.
:::

## Ort, Geschwindigkeit und Beschleunigung

:::definizione{#cinematica titolo="Die Bewegung beschreiben"}
Ein **Punkt Material** ist ein Körper, der als Punkt behandelt wird, weil seine Größe und Drehung nicht für das Problem zählt. Ein Auto, das hundert Kilometer zurücklegt, kann man als Massenpunkt behandeln.

Die **Position** des Punktes ist der Vektor $\vec r$, der von der Herkunft bis zur Nummer reicht. Die **Gleichung der Bewegung** $\vec r(t)$ gibt die Position in jedem Augenblick $t$. Die **Trajektorie** ist die Linie, die durch alle besetzten Positionen gebildet wird.

Die **Versetzung** ist der Unterschied zwischen End- und Ausgangsposition, $\Delta\vec r=\vec r_f-\vec r_i$. Es ist ein Vektor und hängt nur von den beiden Endpunkten ab. Die **zurückgelegte Strecke** $s$ ist die Länge des eigentlichen Weges und ist immer positiv. Nach einer vollen Runde einer Strecke ist beispielsweise die Verschiebung gleich Null und die zurückgelegte Strecke die Länge der Strecke.

**Velocity** zeigt an, wie sich die schnelle Position ändert und **Beschleunigung** wie sich die schnelle Geschwindigkeit ändert. Jeder hat einen Mittelwert, der über ein Zeitintervall $\Delta t$ berechnet wird, und einen momentanen Wert, der die Grenze des Durchschnittswerts ist, da das Intervall sehr klein wird, das heißt der Ableitung.

$$
\vec v_{\mathrm m}=\dfrac{\Delta\vec r}{\Delta t},\qquad
\vec v=\dfrac{d\vec r}{dt},\qquad
\vec a_{\mathrm m}=\dfrac{\Delta\vec v}{\Delta t},\qquad
\vec a=\dfrac{d\vec v}{dt}.
$$

Die Geschwindigkeit wird in $\mathrm{m/s}$ und die Beschleunigung in $\mathrm{m/s^2}$ gemessen. Der Betrag der Geschwindigkeit, $|\vec v|$, wird **Geschwindigkeit** genannt. Durchschnittliche Geschwindigkeit ist die zurückgelegte Strecke, geteilt durch die Zeit, $\dfrac{s}{\Delta t}$.

In Bewegung entlang einer Geraden zeigt das Vorzeichen der Geschwindigkeit $v_x$ den Bewegungssinn an. Allein das Vorzeichen der Beschleunigung $a_x$ sagt nicht aus, ob der Körper sich beschleunigt oder bremst. Wichtig ist der Vergleich der beiden Zeichen.

- Wenn $v_x$ und $a_x$ dasselbe Vorzeichen haben, steigt die Geschwindigkeit.
- Wenn sie entgegengesetzte Vorzeichen haben, sinkt die Geschwindigkeit.

Ein Körper mit $v_x=-5\,\mathrm{m/s}$ und $a_x=-2\,\mathrm{m/s^2}$ bewegt sich beispielsweise im negativen Richtungssinn schneller und schneller. In der gekrümmten Bewegung gibt es Beschleunigung auch wenn die Geschwindigkeit konstant ist, weil die Richtung der Geschwindigkeit ändert.
:::

:::osservazione
Bewegung entlang einer Geraden wird aus drei Graphen gelesen.

- Im Graphen **positionszeit** ist die Steigung die Geschwindigkeit. Die Steigung der Linie, die zwei Punkte des Graphen verbindet, ist die mittlere Geschwindigkeit, und die Steigung der Tangente an einem Punkt ist die momentane Geschwindigkeit.
- Im Graphen **Velocity-time** ist die Steigung die Beschleunigung und die Fläche zwischen Graph und Zeitachse die Verschiebung. Bereiche unterhalb der Achse zählen als negativ. Die Zugabe der Bereiche als positiv gibt die zurückgelegte Strecke.
- Im **Beschleunigungszeit-**-Diagramm ist die Fläche die Änderung der Geschwindigkeit $\Delta v$.

![Gerade Geschwindigkeit-Zeit von 4 bis -2 m/s: Flächen +4 m und -1 m.](/figure/fisica-semestre-filtro/meccanica/grafici-moto-it.svg)

*In der Abbildung $v_x=4-2t$ in SI Einheiten. Die Geschwindigkeit ist bei $t=2\,\mathrm{s}$ gleich Null, wo der Körper seinen Sinn umkehrt. Die Fläche des ersten Dreiecks ist $\dfrac{2\cdot4}{2}=4\,\mathrm{m}$ und die des zweiten ist $\dfrac{1\cdot2}{2}=1\,\mathrm{m}$ unterhalb der Achse. Zwischen $0$ und $3\,\mathrm{s}$ beträgt die Verschiebung $4-1=3\,\mathrm{m}$ und die zurückgelegte Strecke $4+1=5\,\mathrm{m}$.*
:::

## Geradlinige Bewegungen und freier Fall

:::teorema{#moti-rettilinei titolo="Konstante Beschleunigung und Gültigkeitsbereich des Modells"}
Die zwei einfachsten Bewegungen entlang einer Geraden sind die folgenden.

In **uniforme Bewegung** ist die Geschwindigkeit konstant und die Beschleunigung gleich Null. Die Position wächst im Verhältnis zur Zeit: $x=x_0+v_0t$, wobei $x_0$ die Position zum Zeitpunkt $t=0$ ist.

In **uniform beschleunigter Bewegung** ist die Beschleunigung $a$ konstant. Die Geschwindigkeit ändert sich jede Sekunde um dieselbe Menge, und die Position wird aus dem Bereich unter dem Geschwindigkeits-Zeit-Diagramm gewonnen. Die vier Formeln sind:

$$
v=v_0+at,\qquad
x=x_0+v_0t+\dfrac12at^2.
$$
$$
x-x_0=\dfrac{v_0+v}{2}\,t,\qquad
v^2=v_0^2+2a(x-x_0).
$$

Die ersten beiden geben Geschwindigkeit und Position als Funktionen der Zeit. Der dritte sagt, dass die Verschiebung die mittlere Geschwindigkeit $\dfrac{v_0+v}{2}$ ist, multipliziert mit der Zeit. Es hält nur mit konstanter Beschleunigung. Die vierte Verbindung verbindet Geschwindigkeit und Position ohne Zeit und wird verwendet, wenn die Zeit weder angegeben noch gefragt wird. Es gibt $v^2$, so dass das Vorzeichen von $v$ muss aus dem Sinn der Bewegung etabliert werden.
:::

:::osservazione
Ein Auto fährt bei $v_0=12\,\mathrm{m/s}$ und bremst mit konstanter Beschleunigung $a=-3\,\mathrm{m/s^2}$. Es stoppt, wenn $v=0$, das heißt, wenn $12-3t=0$, also nach $t=4\,\mathrm{s}$. Der Bremsweg beträgt $\dfrac{v_0+v}{2}\,t=\dfrac{12+0}{2}\cdot4=24\,\mathrm{m}$. Die Formeln halten, bis das Auto anhält. Für $t>4\,\mathrm{s}$ würden sie eine negative Geschwindigkeit, das heißt, ein Auto rückwärts abfahren. Wenn der Fahrer eine Reaktionszeit $t_r=1\,\mathrm{s}$ vor dem Bremsen nimmt, deckt das Auto in dieser Zeit $v_0t_r=12\,\mathrm{m}$ bei konstanter Geschwindigkeit ab, die dem $24\,\mathrm{m}$ hinzugefügt werden.

Die **Freifall** ist die Bewegung eines Körpers, der nur der Schwerkraft unterliegt, ohne Luftwiderstand. In der Nähe der Erdoberfläche haben alle Körper im freien Fall die gleiche Beschleunigung, nach unten gerichtet, als Betrag $g\simeq9{,}81\,\mathrm{m/s^2}$. Es hängt nicht von der Masse ab. Mit der $y$ Achse nach oben zeigt man $a_y=-g$ und verwendet die Formeln der gleichmäßig beschleunigten Bewegung. Die Beschleunigung ist $-g$ in jedem Augenblick: während der Körper steigt, am höchsten Punkt und während es fällt. Am höchsten Punkt ist die Geschwindigkeit für einen Augenblick gleich Null und die Beschleunigung ist immer noch $-g$. In der Luft fällt eine Feder langsamer als ein Stein wegen des Luftwiderstandes, den das Modell vernachlässigt.
:::

## Bewegungen in der Ebene und Kreisbewegung

:::teorema{#moti-nel-piano titolo="Unabhängige Komponenten und gemeinsame Zeit"}
Ein Körper, der mit der Anfangsgeschwindigkeit $v_0$ in die Luft geworfen wird, schräg in einem Winkel $\theta$ über der Horizontalen, führt **Projektilbewegung** durch. Luftwiderstand wird vernachlässigt. Die Bewegung wird untersucht, indem die beiden Richtungen getrennt werden, mit $x$ horizontal und $y$ nach oben.

- In horizontaler Richtung wirkt keine Kraft, so dass die Bewegung mit Geschwindigkeit $v_0\cos\theta$ gleich ist.
- In der vertikalen Richtung wirkt die Schwerkraft, so dass die Bewegung mit Beschleunigung $-g$ und Anfangsgeschwindigkeit $v_0\sin\theta$ gleichmäßig beschleunigt wird.

Die beiden Bewegungen sind unabhängig und teilen die Zeit $t$.

$$
\begin{cases}
x=x_0+v_0\cos\theta\,t,\\
y=y_0+v_0\sin\theta\,t-\dfrac12gt^2,
\end{cases}
\qquad
\begin{cases}
v_x=v_0\cos\theta,\\
v_y=v_0\sin\theta-gt.
\end{cases}
$$

Die Flugbahn ist eine Parabel. Am höchsten Punkt, dem Vertex, ist die Vertikalkomponente der Geschwindigkeit Null und die Geschwindigkeit horizontal, gleich $v_0\cos\theta$. Wenn der Körper in der gleichen Höhe landet, von der er begann, sind die **Flugzeit**$T$ und die**Bereich** $R$, d. h. die horizontale Strecke, die überdeckt ist:

$$
T=\dfrac{2v_0\sin\theta}{g},\qquad
R=\dfrac{v_0^2\sin(2\theta)}{g}.
$$

Die Flugzeit wird durch die Einstellung $y=y_0$ in der vertikalen Gleichung und der Bereich durch Multiplikation der horizontalen Geschwindigkeit mit der Zeit des Fluges erreicht. Die Wurfweite ist am größten für $\theta=45^\circ$, weil $\sin(2\theta)$ ist höchstens 1. Zwei Winkel, die bis zu $90^\circ$ addieren, wie $30^\circ$ und $60^\circ$, geben den gleichen Bereich. Diese beiden Formeln halten nur mit gleicher Start- und Landehöhe. Wird der Körper von einem Balkon geworfen, wird die vertikale Gleichung mit der Landehöhe gelöst, die Lösung mit $t>0$ gewählt und in die horizontale Gleichung ersetzt.
:::

:::osservazione
In **uniforme kreisförmige Bewegung** bewegt sich ein Körper mit konstanter Geschwindigkeit um einen Kreis von Radius $r$. Die Geschwindigkeit tangiert an jedem Punkt zum Kreis, so dass sie ständig die Richtung ändert. Die **Periode** $T$ Das ist die Zeit, die für eine Fahrt benötigt wird. Die **Winkelgeschwindigkeit** $\omega=\dfrac{2\pi}{T}$ ist der Winkel, der in einer Sekunde zurückgelegt wird und in Radianti pro Sekunde gemessen wird.

$$
v=\dfrac{2\pi r}{T}=\omega r,\qquad
a_c=\dfrac{v^2}{r}=\omega^2r.
$$

Da sich die Geschwindigkeitsrichtung ändert, hat der Körper eine Beschleunigung, obwohl die Geschwindigkeit konstant ist. Es heißt **Zentripete Beschleunigung**, $a_c$ und ist in Richtung der Mitte des Umfangs gerichtet. Es hängt vom Quadrat der Geschwindigkeit ab, so dass bei festem Radius doppelt die Geschwindigkeit viermal die Beschleunigung ergibt.

Nach Newtons zweitem Gesetz weist die Summe der Kräfte auf dem Körper in Richtung Zentrum und hat eine Stärke $\dfrac{mv^2}{r}$. Diese Summe wird als **zentripetale Kraft** bezeichnet. Es ist der Name, der dem Ergebnis der vorhandenen Kräfte gegeben wird, wie die Spannung einer Schnur, die Reibung der Reifen oder die Schwerkraft, und es ist keine zusätzliche Kraft, um die Zeichnung hinzuzufügen.

![Die Startseite ist bei 20 m/s und 30 Grad, der Gipfel bei 5,10 m und der Punkt bei 35,31 m.](/figure/fisica-semestre-filtro/meccanica/proiettile-it.svg)

*Die Abbildung verwendet $g=9{,}81\,\mathrm{m/s^2}$ und gleich große Anfangs- und Endquoten. Am Apex $v_x$ bleibt nicht Null.*

![Tangentialgeschwindigkeit und Radialbeschleunigung auf einem Kreis im Radius von 0,80 m.](/figure/fisica-semestre-filtro/meccanica/circolare-it.svg)

*Mit $v=4\,\mathrm{m/s}$ und $r=0{,}80\,\mathrm{m}$, $a_c=20\,\mathrm{m/s^2}$. Geschwindigkeit und Beschleunigung Pfeile haben unterschiedliche Einheiten: ihre Längen können nicht numerisch verglichen werden.*
:::

## Die Grundgesetze der Dynamik

:::teorema{#newton titolo="Newtonsche Gesetze und Wahl des Körpers"}
Newtons drei Gesetze verbinden Kräfte mit Bewegung. Sie halten in einem **inertialen Bezugssystem**, d.h. einem Rahmen, in dem ein Körper, der keiner Kraft unterworfen ist, in Ruhe bleibt oder sich in gleichmäßiger Bewegung entlang einer Geraden bewegt. Ein Labor auf der Erde ist in Trägheit zu einer guten Annäherung. Ein schnellerer Lift ist es nicht.

**Erstes Gesetz (Prinzip der Trägheit).** Wenn die Summe der Kräfte auf einem Körper Null ist, bleibt seine Geschwindigkeit konstant. Der Körper bleibt in Ruhe, wenn er in Ruhe war und geht in gleichmäßiger gerader Bewegung weiter, wenn er sich bewegte. Eine Kraft dient daher dazu, die Geschwindigkeit zu ändern und sie nicht zu erhalten.

**Zweites Gesetz.** Die Summe der Kräfte, genannt **Ergebnis**, ist gleich der Masse für die Beschleunigung. Es ist eine Gleichung zwischen Vektoren, so dass sie getrennt entlang jeder Achse hält.

$$
\sum\vec F=m\vec a,\qquad
\sum F_x=ma_x,\qquad \sum F_y=ma_y.
$$

Bei einer Kraft von $1\,\mathrm{N}$ ergibt sich eine Masse von $1\,\mathrm{kg}$ eine Beschleunigung von $1\,\mathrm{m/s^2}$.

**Drittes Gesetz (Aktion und Reaktion).** Wenn ein Körper A eine Kraft auf einen Körper B ausübt, dann übt B auf A eine Kraft in der Größenordnung und Richtung und im Sinne entgegengesetzt aus. Die beiden Kräfte wirken auf unterschiedliche Körper, so dass sie sich nicht gegenseitig absagen, wenn nur einer der beiden Körper untersucht wird. Ein Buch, das zum Beispiel auf einem Tisch ruht, unterliegt zwei Kräften: seinem Gewicht, das von der Erde ausgeübt wird, und der Normalkraft, die vom Tisch ausgeübt wird. Sie balancieren, aber sie sind kein Action-Reaktions-Paar, weil beide auf das Buch wirken. Die Reaktion auf das Gewicht ist die Kraft, mit der das Buch die Erde anzieht. Die Reaktion auf die Normalkraft ist die Kraft, mit der das Buch auf den Tisch drückt.
:::

:::osservazione
Um das zweite Gesetz anzuwenden, zeichnet man das **Freikörper-Diagramm**: den untersuchten Körper allein, mit allen Kräften, die andere Körper darauf ausüben. Dann werden die Achsen gewählt, jede Kraft wird in ihre Komponenten aufgelöst und $\sum F=ma$ wird für jede Achse geschrieben. Die Komponenten ersetzen die Kraft und werden nicht hinzugefügt. Auf der schiefen Ebene ist es bequem, eine Achse entlang der Ebene und eine senkrecht zu ihr zu wählen.

Ein Körper mit Null-Resultant ist in **Equilibrium**, das heißt, es hat eine Null-Beschleunigung. Nullgeschwindigkeit in einem Augenblick zu haben ist eine andere Bedingung. Ein Kugel, der nach oben geworfen wird, hat an seinem höchsten Punkt eine Nullgeschwindigkeit und ist nicht im Gleichgewicht, weil sein Gewicht darauf wirkt. In einem Problem mit mehreren verbundenen Einrichtungen ist das zweite Gesetz für jede Stelle geschrieben. Die Kräfte, die die Körper austauschen, wie die Spannung einer Schnur, erscheinen in den Gleichungen der einzelnen Körper und werden durch Hinzufügen beseitigt.

![Kraft auf einem Block, der bei 30 Grad gezogen wird: Zugkraft 24 N, Gewicht 39,24 N, Normalkraft 27,24 N.](/figure/fisica-semestre-filtro/meccanica/corpo-libero-it.svg)

*Ein Block von $4\,\mathrm{kg}$ wird von einer $24\,\mathrm{N}$-Kippkraft von $30^\circ$ auf einem rauen Boden gezogen. Vertikal beschleunigt der Block nicht, also $N+F\sin30^\circ-mg=0$ und $N=39{,}24-12=27{,}24\,\mathrm{N}$. Die Normalkraft ist weniger als das Gewicht, da die angewandte Kraft den Block teilweise hebt.*
:::

## Häufig auftretende Kräfte

:::definizione{#forze titolo="Wechselwirkungen bestimmen"}
Die Kräfte, die am häufigsten in Problemen erscheinen, sind sechs.

Die **Kraft der Schwerkraft** ist die Anziehung zwischen zwei Massen. Zwischen zwei Massen $m_1$ und $m_2$ im Abstand $r$ beträgt $F=\dfrac{Gm_1m_2}{r^2}$, mit $G\simeq6{,}67\cdot10^{-11}\,\mathrm{N\,m^2/kg^2}$. Für zwei Kugeln $r$ ist der Abstand zwischen den Zentren. Die Kraft nimmt mit dem Quadrat des Abstandes ab, also bei doppelter Entfernung ist sie ein Viertel.

**Gewicht** ist die Schwerkraft, die die Erde auf einem Körper in der Nähe ihrer Oberfläche ausübt. Es entspricht $\vec P=m\vec g$ und zeigt nach unten. Ein Körper von $70\,\mathrm{kg}$ wiegt $70\cdot9{,}81\simeq687\,\mathrm{N}$. Auf dem Mond hat der gleiche Körper noch eine Masse von $70\,\mathrm{kg}$ und wiegt etwa ein Sechstel.

Die **Normalkraft** $N$ ist die Kraft, mit der eine Oberfläche einen darauf ruhenden Körper drückt. Sie ist senkrecht zur Oberfläche. Eine Oberfläche drückt und zieht nicht, also $N\ge0$. Wenn die Berechnung ergibt $N<0$, hat der Körper die Oberfläche verlassen.

Die **Spannung** $T$ ist die Kraft, mit der ein ausgezogener Faden die Körper an seine Extreme zieht. Es zeigt entlang der Schnur. Wenn die Schnur eine vernachlässigbare Masse hat, ist die Spannung an beiden Enden gleich, auch wenn die Schnur über eine ideale Riemenscheibe, das heißt eine ohne Masse oder Reibung, geht.

Die letzten beiden Kräfte, Reibung und die elastische Kraft, werden durch die folgenden Formeln beschrieben.

$$
|F_s|\le\mu_sN,\qquad |F_d|=\mu_dN,\qquad F_{\mathrm{el},x}=-kx.
$$

Die **Reibung** ist die Kraft parallel zur Kontaktfläche, die sich gegen die Strömung zwischen zwei Körpern richtet. Es ist von zwei Arten.

- Die **Haftreibung** $F_s$ wirkt, wenn der Körper im Vergleich zur Oberfläche fest steht. Es hat keinen festen Wert: es ist gleich und im Gegensatz zu der Kraft, die dazu neigt, den Körper zu schieben, bis zu einem maximalen Wert $\mu_sN$. Ein Körper mit einer maximalen Haftreibung von $12\,\mathrm{N}$, geschoben mit $5\,\mathrm{N}$, bleibt im Ruhezustand und die Reibung beträgt $5\,\mathrm{N}$. Wenn der Druck $12\,\mathrm{N}$ übersteigt, bewegt sich der Körper.
- Die **Gleitreibung** $F_d$ wirkt, wenn der Körper fließt. Sie hat eine konstante Helligkeit von $\mu_dN$ und ein Gefühl, das der Geschwindigkeit des Körpers gegenüber der Oberfläche entgegengesetzt ist.

Die Zahlen $\mu_s$ und $\mu_d$ werden Reibkoeffizienten genannt. Sie sind reine Zahlen, hängen von den beiden Oberflächen ab und sind normalerweise $\mu_d<\mu_s$.

Die **elastische Kraft** ist die Kraft, die von einer deformierten Feder ausgeübt wird. Für das **Hooke-Gesetz** ist es proportional zur Verformung $x$, d.h. wie viel die Feder länger oder kürzer ist als die Länge der Feder im Ruhezustand. Das Minuszeichen zeigt an, dass die Kraft gegenüber der Verformung zeigt, so dass die Feder wieder in Richtung ihrer Ruhelänge zurückführt. Die Federkonstante $k$ wird in $\mathrm{N/m}$ gemessen und ist für steifere Federn größer. Zwei nacheinander verbundene Federn (in Reihe) entsprechen einer weicheren Feder, mit $\dfrac{1}{k_{\mathrm{eq}}}=\dfrac1{k_1}+\dfrac1{k_2}$. Zwei Federn nebeneinander (in parallel) sind gleich einer steiferen Feder, mit $k_{\mathrm{eq}}=k_1+k_2$.
:::

:::osservazione
Die **innige Ebene** bringt diese Kräfte zusammen. Ein Block der Masse $m$ ruht auf einer Ebene, die unter dem Winkel $\theta$ geneigt ist. Das Gewicht wird in zwei Komponenten gelöst: $mg\sin\theta$ entlang der Ebene, nach unten und $mg\cos\theta$ senkrecht zur Ebene. In senkrechter Richtung beschleunigt sich der Block nicht, also $N=mg\cos\theta$.

Der Block bleibt ruhen, wenn der Teil des Gewichts entlang der Ebene die maximale Haftreibung nicht überschreitet, d. h. wenn $mg\sin\theta\le\mu_smg\cos\theta$. Durch $mg\cos\theta$ geteilt wird der Zustand $\tan\theta\le\mu_s$. Wenn der Block nach unten gleitet, wirkt entlang der Ebene $mg\sin\theta$ nach unten und die Gleitreibung $\mu_dmg\cos\theta$ nach oben, so dass die Beschleunigung $a=g(\sin\theta-\mu_d\cos\theta)$ ist.

![Block auf geneigter Ebene mit vertikalem, normalem senkrechtem Gewicht und Reibung nach oben.](/figure/fisica-semestre-filtro/meccanica/piano-inclinato-it.svg)

*Die gezeigte Reibung ist gegen Abrutschen oder die Tendenz nach unten zu rutschen. Wenn das Gleiten bergauf wäre, würde sich die Gleitreibung umkehren. Das Diagramm zeigt Richtungen, nicht Größen.*
:::

## Arbeit, Leistung und kinetische Energie

:::teorema{#lavoro-energia titolo="Von den Kräften zur Änderung der kinetischen Energie"}
Die **Arbeit** $W$ ist die Energie, die eine Kraft auf einen Körper überträgt, während dieser sich bewegt. Bei einer konstanten Kraft $F$ und einer Verschiebung $\Delta r$ ergibt sie $W=F\,\Delta r\cos\theta$, wobei $\theta$ der Winkel zwischen Kraft und Verschiebung ist. Es wird in Joule, $1\,\mathrm{J}=1\,\mathrm{N\,m}$ gemessen. Das Vorzeichen hängt vom Winkel ab.

- Die Arbeit ist positiv, wenn die Kraft eine Komponente im Sinne der Verschiebung hat. Die Kraft gibt dem Körper Energie.
- Die Arbeit ist negativ, wenn die Kraft eine Komponente hat, die der Verschiebung entgegensteht, wie Reibung. Die Kraft nimmt Energie aus dem Körper.
- Die Arbeit ist Null, wenn die Kraft senkrecht zur Verschiebung ist, wie die Normalkraft auf einer Ebene.

Wenn sich die Kraft entlang des Pfades ändert, ist die Arbeit das Integral der Kraft entlang der Verschiebung, d.h. der Bereich unter dem Diagramm der Kraft gegen Position. Die **kinetische Energie** $K$ Es ist die Energie, die ein Körper besitzt, weil er sich bewegt.

$$
W=\int_i^f\vec F\cdot d\vec r,\qquad
K=\dfrac12mv^2,\qquad W_{\mathrm{tot}}=K_f-K_i.
$$

Die dritte Formel ist das **Arbeitssatz**: Die Gesamtarbeit aller auf einen Körper wirkenden Kräfte entspricht der Veränderung seiner kinetischen Energie. Wenn die Gesamtarbeit positiv ist, beschleunigt der Körper, wenn sie negativ ist, verlangsamt sie sich. Ein Körper von $2\,\mathrm{kg}$ fest, der eine Gesamtarbeit von $16\,\mathrm{J}$ erhält, zum Beispiel, erreicht eine kinetische Energie von $16\,\mathrm{J}$, dann $v=\sqrt{\dfrac{2K}{m}}=\sqrt{16}=4\,\mathrm{m/s}$. Kinetische Energie ist ein Skalar und ist immer positiv oder null.
:::

:::osservazione
Eine Kraft wächst mit der Position nach $F_x=(4\,\mathrm{N/m})\,x$. Zwischen $x=0$ und $x=3\,\mathrm{m}$ geht es von $0$ auf $12\,\mathrm{N}$. Die Arbeit ist der Bereich des Dreiecks unter dem Graphen, $\dfrac{3\cdot12}{2}=18\,\mathrm{J}$. Es ist die Arbeit eine konstante Kraft, die dem Durchschnittswert entspricht, $6\,\mathrm{N}$, würde tun.

**Power** $P$ ist die Arbeit, die in einer Sekunde erledigt wird. Es wird in Watt gemessen.

$$
P_{\mathrm m}=\dfrac{W}{\Delta t},\qquad P=\vec F\cdot\vec v,\qquad
1\,\mathrm{W}=1\,\mathrm{J/s}.
$$

Die erste Formel gibt die durchschnittliche Leistung über einen Zeitabschnitt. Die zweite gibt die Kraft in einem Augenblick, als das Produkt von Kraft und Geschwindigkeit. Ein Motor, der $600\,\mathrm{J}$ der Arbeit in $20\,\mathrm{s}$ hat eine durchschnittliche Leistung von $30\,\mathrm{W}$.

Jemand, der mit seinem Arm ein Gewicht hält, arbeitet nicht an dem Gewicht, weil die Verschiebung Null ist. Die Muskeln verbrauchen jedoch Energie, um kontrahiert zu bleiben. **Rendition** $\eta=\dfrac{E_{\mathrm{utile}}}{E_{\mathrm{in}}}$ ist der Teil der gelieferten Energie, der in nützliche Energie umgewandelt wird. Es ist eine Zahl zwischen 0 und 1. Ein Muskel mit Leistung $0{,}25$ verbraucht $400\,\mathrm{J}$ zu $100\,\mathrm{J}$ Arbeit, und der Rest wird Wärme.

![Graph Kraft-Position von Null auf 12 N auf 3 m; Dreiecksfläche 18 J.](/figure/fisica-semestre-filtro/meccanica/lavoro-it.svg)

*Verwenden Sie die Kraftkomponente entlang der Verschiebung, um den Bereich zu berechnen. Hier wächst die Kraft linear, so dass ihr räumlicher Mittelwert $6\,\mathrm{N}$ ist*
:::

## Potenzielle Energie und Energieerhaltung

:::teorema{#energia-meccanica titolo="Arbeit konservativer Kräfte und Systembilanz"}
Eine Kraft ist **konservativ**, wenn die Arbeit, die sie zwischen zwei Punkten tut, nur von den beiden Punkten abhängt und nicht von dem Pfad gefolgt. Gewicht und die elastische Kraft sind konservativ. Reibung ist nicht, weil es mehr Arbeit über einen längeren Weg.

Jede konservative Kraft hat eine damit verbundene **potentielle Energie** $U$, die von der Position des Körpers abhängt. Es ist so definiert, dass die Arbeit der Kraft gleich der Abnahme der potenziellen Energie, $W_c=-\Delta U$. Wenn ein Körper zum Beispiel absteigt, wirkt sein Gewicht positiv und die potentielle Energie sinkt. Nur die Veränderung in $U$ zählt, so dass das Niveau, auf dem $U=0$ frei gewählt wird.

$$
U_g=mgy,\qquad U_e=\dfrac12kx^2,\qquad
E_{\mathrm{mecc}}=K+U.
$$
$$
\Delta(K+U)=W_{\mathrm{non\,cons}}.
$$

Die ersten beiden Formeln geben die potentielle Gewichtsenergie, mit $y$ die Höhe über dem gewählten Niveau, und die elastische potentielle Energie einer Feder verformt durch $x$. Die Feder speichert dieselbe Energie, ob sie um dieselbe Menge gestreckt oder komprimiert wird, weil $x$ Quadrat ist.

Die **mechanische Energie** die Summe aus kinetischer Energie und potentieller Energie. Die letzte Formel ist die Energiebilanz: Die Veränderung der mechanischen Energie entspricht der Arbeit nicht konservativer Kräfte, wie Reibung. Das **Prinzip der Erhaltung der mechanischen Energie** folgt daraus. Wenn nicht konservative Kräfte keine Arbeit leisten, bleibt die mechanische Energie konstant, das heißt $K_i+U_i=K_f+U_f$. Während der Bewegung geht Energie von Potential zu kinetischen und zurück.

Ein Körper, der aus der Ruhe von einer Höhe $h$ fällt, hat zum Beispiel Energie $mgh$ am Anfang und Energie $\dfrac12mv^2$ am Ende. Sie zu quantifizieren gibt $v=\sqrt{2gh}$. Von $h=5\,\mathrm{m}$ ist die Endgeschwindigkeit $\sqrt{2\cdot9{,}81\cdot5}\simeq9{,}9\,\mathrm{m/s}$. Das Ergebnis ist das gleiche auf einem drehungslosen Dia jeder Form, weil die Normalkraft senkrecht zur Bewegung ist und keine Arbeit leistet.
:::

:::osservazione
Wenn Reibung mechanische Energie sinkt. Die Arbeit der Gleitreibung auf dem Körper, der eine Länge $s$ auf der stationären Oberfläche bedeckt, ist $W_d=-\mu_dNs$. Es ist negativ, weil Reibung der Verschiebung entgegengesetzt ist.

Ein Körper beginnt mit der Ruhe am oberen Ende einer Steigung mit einer potentiellen Energie von $30\,\mathrm{J}$ relativ zum Boden. Entlang der Steigung Reibung macht eine Arbeit von $-10\,\mathrm{J}$. Aus der Balance ist die kinetische Energie am unteren Rand $30-10=20\,\mathrm{J}$. Die fehlenden $10\,\mathrm{J}$ sind nicht verschwunden: sie sind zu innerer Energie des Körpers und der Ebene geworden, die sich aufgeheizt haben. Die gesamte Energie wird immer gespart.

Die Energiemethode gibt die Geschwindigkeit an einem Punkt, ohne die Bewegung sofort zu studieren. Es gibt nicht die Zeit genommen oder die Richtung der Geschwindigkeit, für die die Gesetze der Bewegung benötigt werden.

![Bilanz von 30 J: Anfangsenergie in 20 J und 10 J inneren verwandelt.](/figure/fisica-semestre-filtro/meccanica/energie-it.svg)

*Wählen Sie $U_g=0$ unten. Die Balkenhöhen sind proportional zu den Energien; das komplette System umfasst Körper, Erde und Ebene.*
:::

## Kraftstoß und Impuls

:::teorema{#quantita-di-moto titolo="Zeitlicher Kraftverlauf und Stöße"}
Das **Impuls** eines Körpers ist das Produkt von Masse und Geschwindigkeit, $\vec p=m\vec v$. Es ist ein Vektor mit der Richtung und dem Sinn der Geschwindigkeit und wird im $\mathrm{kg\,m/s}$ gemessen. Der **Impuls** $\vec J$ einer Kraft ist das Produkt der Kraft und der Zeit, in der sie wirkt. Wenn die Kraft variiert, ist sie das Integral der Kraft im Laufe der Zeit, das heißt, der Bereich unter dem Kraft-Zeit-Diagramm. Das **Impuls-Impuls-Theorem** besagt, dass der Impuls des resultierenden gleich der Änderung des Impulses ist.

$$
\vec J_{\mathrm{ext}}=\int_{t_i}^{t_f}\vec F_{\mathrm{ext}}\,dt
=\Delta\vec p,\qquad
\vec F_{\mathrm m}=\dfrac{\vec J}{\Delta t}.
$$

Die zweite Formel definiert die durchschnittliche Kraft, d.h. die konstante Kraft, die in der gleichen Zeit denselben Impuls geben würde. Der Satz erklärt, warum eine längere Kollision weniger gewalttätig ist. Um einen Körper zu stoppen, wird die Änderung des Impulses fixiert, wenn also die Kollisionszeit die durchschnittliche Kraft erhöht. Ein Airbag beispielsweise verlängert die Zeit, in der der Kopf stoppt. Ein $0{,}5\,\mathrm{kg}$ Ball, der bei $10\,\mathrm{m/s}$ anhält und $\Delta p=-5\,\mathrm{kg\,m/s}$ hat. Wenn Sie in $0{,}01\,\mathrm{s}$ stoppen, hat die durchschnittliche Kraft Betrag $500\,\mathrm{N}$, wenn Sie in $0{,}1\,\mathrm{s}$ stoppen haben Betrag $50\,\mathrm{N}$.

In einem System mehrerer Körper sind die inneren Kräfte Aktionsreaktionspaare, gleich und entgegengesetzt, so dass ihre Impulse absagen. Das **Prinzip der Erhaltung des Impulses** folgt: Wenn das Ergebnis der äußeren Kräfte Null ist, bleibt der Gesamtimpuls des Systems konstant. Es hält auch für eine einzige Richtung, wenn keine äußeren Kräfte in diese Richtung wirken. Während eines Zusammenstoßes sind die Kräfte zwischen den Körpern viel stärker als die äußeren, so dass der Gesamtimpuls kurz vor und kurz nach dem Zusammenstoß gleich ist.
:::

:::osservazione
Die **urti** werden nach dem kinetischen Energie-Erfolg eingestuft. In allen drei Fällen wird der Gesamtimpuls eingespart.

- In einer **elastischen** Kollision wird auch die gesamte kinetische Energie konserviert. Die Körper prallen ohne permanente Verformung.
- In einem **inelastischen** Kollisionsteil der kinetischen Energie wird Wärme oder Verformung.
- In einer **perfekt inelastischen** Kollision bleiben die beiden Körper nach dem Stoß zusammen und bewegen sich mit derselben Geschwindigkeit $v_f$. Dies ist der Fall, in dem die meisten kinetischen Energie verloren geht.

Für die perfekt inelastische Kollision, die Erhaltung des Impulses, $m_1v_1+m_2v_2=(m_1+m_2)v_f$, gibt:

$$
v_f=\dfrac{m_1v_1+m_2v_2}{m_1+m_2}.
$$

Ein Wagen $2\,\mathrm{kg}$ zu $3\,\mathrm{m/s}$ stoßt einen stehengebliebenen Wagen $1\,\mathrm{kg}$ Und er bleibt fest. Die Endgeschwindigkeit ist $\dfrac{2\cdot3+1\cdot0}{2+1}=2\,\mathrm{m/s}$. Die kinetische Energie war $9\,\mathrm{J}$ vor dem Zusammenstoß und ist $6\,\mathrm{J}$ nach, so $3\,\mathrm{J}$ haben Wärme und Verformung geworden.

Einige Probleme werden in zwei Phasen gelöst, mit zwei unterschiedlichen Prinzipien. Im **ballistischen Pendel** steckt sich eine Kugel in einen hängenden Block, der dann aufsteigt. Während der Kollision wird der Impuls eingespart und mechanische Energie nicht, weil der Stoß ist perfekt unelastisch. Während des Anstiegs wird mechanische Energie konserviert. Die erste Phase gibt die Geschwindigkeit des Blocks kurz nach dem Zusammenstoß, die zweite gibt die erreichte Höhe an.

![Dreieckiger Kraftimpuls: Basis 0,10 s, Höhe 100 N und Fläche 5 N s.](/figure/fisica-semestre-filtro/meccanica/impulso-it.svg)

*Die Fläche des Dreiecks ist $\dfrac{0{,}10\cdot100}{2}=5\,\mathrm{N\,s}$ und ist der Impuls, gleich $\Delta p$. Die mittlere Kraft beträgt $\dfrac{5}{0{,}10}=50\,\mathrm{N}$, die Hälfte des Höchstwerts. $\Delta v$ zu erhalten, wird $\Delta p$ durch die Masse geteilt.*
:::

## Schwerpunkt und Systeme von Körpern

:::definizione{#centro-di-massa titolo="Ein gewichteter mittlerer Ort zur Beschreibung des Systems"}
Das **Schwerpunkt** eines Körpersystems ist der Punkt, der seine durchschnittliche Position darstellt, berechnet durch das Geben eines Gewichts proportional zu seiner Masse. Sie ist daher näher an den Körpern größerer Masse. In einem homogenen symmetrischen Körper fällt es mit dem geometrischen Zentrum zusammen. Es kann an einem Punkt liegen, an dem es egal ist, wie zum Beispiel die Mitte eines Ringes.

$$
\vec r_{\mathrm{CM}}=\dfrac{\sum_i m_i\vec r_i}{M},\qquad
M=\sum_i m_i.
$$
$$
\vec p_{\mathrm{tot}}=M\vec v_{\mathrm{CM}},\qquad
M\vec a_{\mathrm{CM}}=\sum\vec F_{\mathrm{ext}}.
$$

Die ersten beiden Formeln definieren der Schwerpunkt, mit $M$ die Gesamtmasse. Die anderen beiden beschreiben ihren Antrag. Der Gesamtimpuls des Systems entspricht der Gesamtmasse mal die Geschwindigkeit des Mittelpunktes der Masse. Außerdem bewegt sich der Schwerpunkt wie ein Punkt der Masse $M$, der allein von den resultierenden äußeren Kräften einwirkte. Die inneren Kräfte verändern die Bewegung der einzelnen Teile und nicht die des Schwerpunkts. Ein Taucher, der sich dreht und z.B. durch innere Kräfte die Form verändert, und der Schwerpunkt des Tauchers folgt immer noch einem Parabel.
:::

:::osservazione
Eine Masse von $2\,\mathrm{kg}$ befindet sich in $x=0$ und einer von $1\,\mathrm{kg}$ in $x=3\,\mathrm{m}$. Der Schwerpunkt ist bei $x_{\mathrm{CM}}=\dfrac{2\cdot0+1\cdot3}{2+1}=1\,\mathrm{m}$. Sie ist näher an der größeren Masse und liegt immer zwischen den beiden Massen. Der Durchschnitt, $1{,}5\,\mathrm{m}$, wäre die Masse nur, wenn die Massen gleich waren.

Wenn das Ergebnis der äußeren Kräfte Null ist, hat der Mittelpunkt der Masse konstante Geschwindigkeit. Wenn das System zusätzlich von der Ruhe beginnt, bleibt der Schwerpunkt der Masse in Ruhe. Eine Person, die auf einem stationären Wagen steht, frei zu rollen, beginnt nach rechts zu gehen. Horizontal wirken keine äußeren Kräfte, so dass sich der Schwerpunkt von Person und Wagen nicht bewegt und der Wagen nach links rollt.

Die Erhaltung des Impulses bedeutet nicht die Erhaltung der kinetischen Energie. Zwei stationäre Wagen, die zusammen mit einer komprimierten Feder zwischen ihnen gehalten werden, werden freigegeben. Sie bewegen sich in entgegengesetzten Sinnen mit gleichem und entgegengesetztem Momenta ab, und der Gesamtimpuls bleibt Null. Die gesamte kinetische Energie geht dagegen von Null auf einen positiven Wert zu Lasten der elastischen Energie der Feder.

![Zwei Massen von 2 kg und 1 kg bei 0 und 3 m; Masse Zentrum bei 1 m.](/figure/fisica-semestre-filtro/meccanica/centro-massa-it.svg)

*Die Entfernungen vom Schwerpunkt sind $1\,\mathrm{m}$ und $2\,\mathrm{m}$: Die Massenzeiten sind auf beiden Seiten gleich.*
:::

## Drehmomentgleichgewicht und Hebel

:::teorema{#leve titolo="Kräfte, Drehmomente und starrer Körper"}
Ein **steifer Körper** ist ein Körper, der sich nicht verformt: Die Entfernungen zwischen seinen Punkten bleiben konstant. Anders als ein Punktteilchen kann es sich drehen, so dass der Punkt, an dem jede Kraft angewendet wird, auch zählt.

Der Dreheffekt einer Kraft wird durch seine **Moment** (Drehmoment) um einen Punkt $O$ gemessen, der Drehpunkt genannt wird, um den sich der Körper drehen kann. Der Betrag des Drehmoments ist $\tau=Fb$, wobei $b$ der **-lever-Arm** ist, d.h. der Abstand zwischen dem Drehpunkt und der Linie, entlang der die Kraft wirkt. Das Drehmoment wird in $\mathrm{N\,m}$ gemessen. Eine Kraft, deren Linie durch den Drehpunkt geht, hat einen Nullhebelarm, also Nullmoment, und lässt den Körper nicht rotieren. In der Ebene wird ein Zeichen auf den Moment gegeben: positiv, wenn die Kraft neigt, den Körper gegen den Uhrzeigersinn zu drehen, negativ, wenn im Uhrzeigersinn.

Ein starrer Körper in Ruhe bleibt im **Equilibrium**, wenn zwei Bedingungen zusammen erfüllt sind. Die Summe der Kräfte ist Null, und dann übersetzt der Körper nicht. Die Summe der Momente um einen Drehpunkt ist Null, und dann dreht sich der Körper nicht.

$$
\sum\vec F=0,\qquad \sum\vec\tau_O=0.
$$

Die beiden Bedingungen sind unabhängig. Zwei gleiche und entgegengesetzte Kräfte, die an verschiedenen Punkten, auf parallelen Geraden, angewendet werden, haben Nullsumme und ein nicht-Null-Gesamtmoment. Sie bilden ein **Paar** und lassen den Körper rotieren, wie Hände am Lenkrad. Bei Problemen wird der Pivot frei gewählt. Es ist praktisch, es an den Punkt zu setzen, wo eine unbekannte Kraft wirkt, zum Beispiel an einem Scharnier. Diese Kraft hat einen Nullhebelarm und erscheint nicht in der Momentengleichung. Es erscheint immer noch in der Kraftgleichung.
:::

:::osservazione
Eine **Hebel** ist eine starre Stange, die um einen festen Punkt, das Herzstück dreht. Es ist im Gleichgewicht, wenn die Momente der beiden Kräfte um das Fulcrum gleich und gegenüber sind, das heißt, $F_1b_1=F_2b_2$. Die Kraft mit dem kürzeren Hebelarm ist daher die Stärkere.

Der Unterarm ist ein Hebel mit seinem Fulcrum am Ellenbogen. Eine Last von $40\,\mathrm{N}$ ist in der Hand, $0{,}30\,\mathrm{m}$ vom Ellbogen, mit dem horizontalen Unterarm. Der Bizepsmuskel zieht $0{,}05\,\mathrm{m}$ vom Ellbogen nach oben. Das Gewicht des Unterarms wird vernachlässigt. Vom Gleichgewicht der Momente im Vergleich zum Ellbogen, $F_m\cdot0{,}05=40\cdot0{,}30$, dann $F_m=\dfrac{12}{0{,}05}=240\,\mathrm{N}$. Der Muskel übt eine Kraft sechsmal so stark aus, weil sein Hebelarm sechsmal kürzer ist.

Aus dem Gleichgewicht der Kräfte senkrecht findet man die Kraft $R_y$, die das Gelenk auf den Unterarm ausübt: $R_y+240-40=0$, also $R_y=-200\,\mathrm{N}$. Das Minuszeichen zeigt an, dass es nach unten zeigt. Zieht der Muskel in eine geneigte Richtung, tritt nur der Teil der Kraft senkrecht zum Unterarm in den Moment ein. Wird das Gewicht des Unterarms berücksichtigt, so wird es in seinem Mittelpunkt der Masse aufgetragen und sein Moment hinzugefügt.

![Horizontale Hebel: Null Ellbogen, 5 cm Muskel und 30 cm Last; Gelenkreaktion nach unten.](/figure/fisica-semestre-filtro/meccanica/leva-it.svg)

*Die Positionen sollen entlang des Unterarms skalieren; Pfeile sind schematisch. Muskel und Last erzeugen gegenüberliegende Drehmomente um den Ellbogen*
:::
