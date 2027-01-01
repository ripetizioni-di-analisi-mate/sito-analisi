---
titolo: "Formelsammlung Physik 1"
sommario: "Formeln der Physik 1 und ihre Gültigkeitsbedingungen für Kinematik, Wurfbewegung, Newtonsche Gesetze, Arbeit und Energie, Schwingungen, Stöße, starre Körper, Gravitation, Fluide sowie den ersten und zweiten Hauptsatz der Thermodynamik."
descrizione: "Formelsammlung Physik 1 als PDF mit Wurfbewegung, Newtonschen Gesetzen, Energie, Stößen, Trägheitsmoment, Gravitation, Bernoulli, idealem Gas, Carnot und Entropie."
---

## Maßeinheiten und Vektoren

Definitionen und Beispiele findest du im Kapitel [Physikalische Größen, Maßeinheiten und Vektoren](/de/fisica-1/grandezze-e-vettori/teoria).

:::formula{#unita-derivate titolo="Abgeleitete SI-Einheiten"}
$$
1\,\mathrm{N} = 1\,\mathrm{kg\cdot m/s^2},
\qquad
1\,\mathrm{J} = 1\,\mathrm{N\cdot m},
\qquad
1\,\mathrm{W} = 1\,\mathrm{J/s},
\qquad
1\,\mathrm{Pa} = 1\,\mathrm{N/m^2}
$$
$$
1\,\frac{\mathrm{km}}{\mathrm{h}} = \frac{1}{3{,}6}\,\frac{\mathrm{m}}{\mathrm{s}},
\qquad
1\,\mathrm{L} = 10^{-3}\,\mathrm{m^3},
\qquad
1\,\frac{\mathrm{g}}{\mathrm{cm^3}} = 10^{3}\,\frac{\mathrm{kg}}{\mathrm{m^3}},
\qquad
1\,\mathrm{kWh} = 3{,}6 \cdot 10^{6}\,\mathrm{J}
$$
Die mechanischen Basiseinheiten sind Meter, Kilogramm und Sekunde. Rechne vor dem Einsetzen alle Größen in SI-Einheiten um.
:::

:::formula{#prefissi titolo="Vorsätze"}
| Vorsatz | Faktor |
| --- | --- |
| Giga $\mathrm{G}$, Mega $\mathrm{M}$, Kilo $\mathrm{k}$ | $10^{9}$, $10^{6}$, $10^{3}$ |
| Zenti $\mathrm{c}$, Milli $\mathrm{m}$ | $10^{-2}$, $10^{-3}$ |
| Mikro $\mu$, Nano $\mathrm{n}$, Piko $\mathrm{p}$ | $10^{-6}$, $10^{-9}$, $10^{-12}$ |

Der Exponent gilt auch für den Vorsatz, daher $1\,\mathrm{cm^2} = 10^{-4}\,\mathrm{m^2}$ und $1\,\mathrm{cm^3} = 10^{-6}\,\mathrm{m^3}$.
:::

:::formula{#analisi-dimensionale titolo="Dimensionsanalyse"}
$$
[v] = [L\,T^{-1}],
\qquad
[a] = [L\,T^{-2}],
\qquad
[F] = [M\,L\,T^{-2}],
\qquad
[E] = [M\,L^{2}\,T^{-2}]
$$
Beide Seiten einer physikalischen Gleichung haben dieselbe Dimension. Nur dimensionsgleiche Terme lassen sich addieren. Die Argumente von $\sin$, $\cos$, $\exp$ und $\ln$ sind dimensionslos. Auch bei korrekten Dimensionen kann ein Zahlenfaktor falsch sein.
:::

:::formula{#cifre-significative titolo="Signifikante Stellen"}
$$
(3{,}0 \cdot 10^{8}) \cdot (2{,}0 \cdot 10^{-3}) = 6{,}0 \cdot 10^{5},
\qquad
12{,}52 + 1{,}3 = 13{,}8
$$
Bei Produkten und Quotienten bestimmt der Wert mit den wenigsten signifikanten Stellen deren Anzahl im Ergebnis. Bei Summen und Differenzen gilt dies für die Nachkommastellen.
:::

:::formula{#componenti-cartesiane-e-polari titolo="Kartesische Komponenten, Polarkoordinaten und Vektoraddition"}
$$
A_x = A\cos\theta,
\qquad
A_y = A\sin\theta
$$
$$
A = \sqrt{A_x^2 + A_y^2 + A_z^2},
\qquad
\tan\theta = \frac{A_y}{A_x}
$$
$$
\vec{A} + \vec{B} = (A_x + B_x,\ A_y + B_y,\ A_z + B_z),
\qquad
k\vec{A} = (kA_x,\ kA_y,\ kA_z)
$$
Den Winkel $\theta$ misst man von der positiven $x$-Halbachse aus gegen den Uhrzeigersinn in der $xy$-Ebene. Der Tangens bestimmt $\theta$ nur modulo $180^\circ$. Die Vorzeichen von $A_x$ und $A_y$ legen den Quadranten fest. Die Formel setzt $A_x \neq 0$ voraus. Kräfte addiert man komponentenweise.
:::

:::formula{#prodotto-scalare titolo="Skalarprodukt"}
$$
\vec{A} \cdot \vec{B} = A B \cos\theta = A_x B_x + A_y B_y + A_z B_z
$$
$$
\cos\theta = \frac{\vec{A} \cdot \vec{B}}{A B}
$$
$\theta \in [0^\circ, 180^\circ]$ ist der Winkel zwischen den Vektoren. Die zweite Formel gilt für zwei von null verschiedene Vektoren. Das Produkt verschwindet *nur dann*, wenn die Vektoren orthogonal sind oder einer null ist. Das Produkt $\vec{A} \cdot \hat{u}$ mit einem Einheitsvektor ergibt die Komponente von $\vec{A}$ in Richtung $\hat{u}$.
:::

:::formula{#prodotto-vettoriale titolo="Kreuzprodukt"}
$$
\vec{A} \times \vec{B} = (A_y B_z - A_z B_y)\,\hat{\imath} + (A_z B_x - A_x B_z)\,\hat{\jmath} + (A_x B_y - A_y B_x)\,\hat{k}
$$
$$
|\vec{A} \times \vec{B}| = A B \sin\theta,
\qquad
\vec{B} \times \vec{A} = -\,\vec{A} \times \vec{B}
$$
Der Vektor steht senkrecht auf der Ebene von $\vec{A}$ und $\vec{B}$. Seine Orientierung folgt der Rechte-Hand-Regel. Es gelten $\hat{\imath} \times \hat{\jmath} = \hat{k}$, $\hat{\jmath} \times \hat{k} = \hat{\imath}$ und $\hat{k} \times \hat{\imath} = \hat{\jmath}$.
:::

:::formula{#derivata-di-un-vettore titolo="Ableitung eines Vektors"}
$$
\frac{d\vec{A}}{dt} = \frac{dA_x}{dt}\,\hat{\imath} + \frac{dA_y}{dt}\,\hat{\jmath} + \frac{dA_z}{dt}\,\hat{k},
\qquad
\frac{d}{dt}\big(\vec{A} \cdot \vec{B}\big) = \frac{d\vec{A}}{dt} \cdot \vec{B} + \vec{A} \cdot \frac{d\vec{B}}{dt}
$$
Da die Einheitsvektoren $\hat{\imath}, \hat{\jmath}, \hat{k}$ konstant sind, leitet man nur die Komponenten ab. Ist $|\vec{A}|$ konstant, gilt $\vec{A} \cdot \dfrac{d\vec{A}}{dt} = 0$. Die Ableitung steht also senkrecht auf dem Vektor.
:::

## Eindimensionale Kinematik

Die Herleitungen stehen im Kapitel [Eindimensionale Kinematik](/de/fisica-1/cinematica-1d/teoria).

:::formula{#velocita-e-accelerazione-1d titolo="Geschwindigkeit und Beschleunigung"}
$$
v_m = \frac{\Delta x}{\Delta t},
\qquad
v(t) = \frac{dx}{dt},
\qquad
a_m = \frac{\Delta v}{\Delta t},
\qquad
a(t) = \frac{dv}{dt} = \frac{d^2 x}{dt^2}
$$
Die Verschiebung $\Delta x = x(t_2) - x(t_1)$ entspricht dem zurückgelegten Weg *nur dann*, wenn die Bewegungsrichtung gleich bleibt. Bei gleichen Vorzeichen von $v$ und $a$ nimmt der Geschwindigkeitsbetrag zu, bei verschiedenen ab.
:::

:::formula{#moto-rettilineo-uniforme titolo="Gleichförmige geradlinige Bewegung"}
$$
x(t) = x_0 + v\,(t - t_0)
$$
Die Geschwindigkeit $v$ ist konstant und $x_0$ die Position zum Zeitpunkt $t_0$. Für Begegnungen stellt man beide Zeit-Ort-Gesetze im selben Bezugssystem auf und löst $x_A(t) = x_B(t)$.
:::

:::formula{#moto-uniformemente-accelerato titolo="Gleichmäßig beschleunigte Bewegung"}
$$
v(t) = v_0 + a\,t,
\qquad
x(t) = x_0 + v_0\,t + \frac{1}{2}\,a\,t^2
$$
$$
v^2 = v_0^2 + 2\,a\,(x - x_0),
\qquad
v_m = \frac{v_0 + v}{2}
$$
Die Beschleunigung $a$ ist konstant. Die Zeit $t$ zählt ab der Position $x_0$ mit Geschwindigkeit $v_0$. Die Beziehung zwischen Geschwindigkeit und Verschiebung benötigt keine Zeitangabe. Beim Abbremsen von $v_0$ bis zum Stillstand beträgt der Bremsweg beispielsweise $\dfrac{v_0^2}{2|a|}$.
:::

:::formula{#caduta-libera-e-lancio-verticale titolo="Freier Fall und senkrechter Wurf"}
$$
v(t) = v_0 - g\,t,
\qquad
y(t) = y_0 + v_0\,t - \frac{1}{2}\,g\,t^2,
\qquad
g = 9{,}81\,\mathrm{m/s^2}
$$
Die $y$-Achse zeigt nach oben. Der Luftwiderstand ist vernachlässigbar. Ein Körper fällt aus der Ruhe aus der Höhe $h$ in der Zeit $\sqrt{\dfrac{2h}{g}}$ zu Boden und erreicht den Geschwindigkeitsbetrag $\sqrt{2gh}$.
:::

:::formula{#altezza-massima-lancio-verticale titolo="Steigzeit und maximale Höhe"}
$$
t_s = \frac{v_0}{g},
\qquad
h_{\mathrm{max}} = y_0 + \frac{v_0^2}{2g}
$$
Für den Wurf nach oben mit $v_0 > 0$ bei vernachlässigbarem Luftwiderstand erreicht der Körper die Ausgangshöhe $y_0$ nach der Zeit $2t_s$ mit der Geschwindigkeit $-v_0$.
:::

:::formula{#area-sotto-il-grafico titolo="Verschiebung und Weg aus dem Geschwindigkeitsdiagramm"}
$$
\Delta x = \int_{t_1}^{t_2} v(t)\,dt,
\qquad
d = \int_{t_1}^{t_2} |v(t)|\,dt
$$
Die Verschiebung entspricht der vorzeichenbehafteten Fläche unter dem Graphen von $v(t)$, der Weg der Summe der Flächenbeträge. Analog ergibt die Fläche unter dem Graphen von $a(t)$ die Geschwindigkeitsänderung.
:::

:::formula{#legge-oraria-da-accelerazione titolo="Zeit-Ort-Gesetz aus der Beschleunigung"}
$$
v(t) = v_0 + \int_{t_0}^{t} a(s)\,ds,
\qquad
x(t) = x_0 + \int_{t_0}^{t} v(s)\,ds
$$
Für stetiges $a(t)$ sind $v_0$ und $x_0$ die Anfangswerte bei $t_0$. Beide sind nötig, weil jede Integration eine Konstante einführt.
:::

:::formula{#accelerazione-funzione-della-posizione titolo="Ortsabhängige Beschleunigung"}
$$
a = v\,\frac{dv}{dx},
\qquad
\frac{1}{2}\,v^2 - \frac{1}{2}\,v_0^2 = \int_{x_0}^{x} a(\xi)\,d\xi
$$
Die Beschleunigung ist als Ortsfunktion $a = a(x)$ gegeben. Dabei ist $v_0$ die Geschwindigkeit am Ort $x_0$.
:::

:::formula{#accelerazione-proporzionale-alla-velocita titolo="Geschwindigkeitsproportionale Beschleunigung"}
$$
a = -k\,v
\quad\Longrightarrow\quad
v(t) = v_0\,e^{-k t},
\qquad
x(t) = x_0 + \frac{v_0}{k}\left(1 - e^{-k t}\right)
$$
Für konstantes $k > 0$ sind $v_0$ und $x_0$ die Werte bei $t = 0$. Der Körper kommt erst für $t \to +\infty$ zur Ruhe und legt insgesamt den Weg $\dfrac{v_0}{k}$ zurück.
:::

:::formula{#velocita-limite titolo="Grenzgeschwindigkeit"}
$$
a = A - k\,v
\quad\Longrightarrow\quad
v(t) = \frac{A}{k}\left(1 - e^{-k t}\right),
\qquad
v_L = \frac{A}{k}
$$
Es gelten konstante Werte für $A > 0$ und $k > 0$ und ein Start aus der Ruhe, etwa beim Fall in einem Fluid mit geschwindigkeitsproportionalem Widerstand. Bei der Grenzgeschwindigkeit verschwindet die Beschleunigung.
:::

## Bewegung in der Ebene und Kreisbewegung

Das Kapitel [Bewegung in der Ebene, Wurf und Kreisbewegung](/de/fisica-1/moto-nel-piano/teoria) enthält Herleitungen und Beispiele.

:::formula{#velocita-e-accelerazione-vettoriali titolo="Ort, Geschwindigkeit und Beschleunigung in der Ebene"}
$$
\vec{r}(t) = x(t)\,\hat{\imath} + y(t)\,\hat{\jmath},
\qquad
\vec{v} = \frac{d\vec{r}}{dt},
\qquad
\vec{a} = \frac{d\vec{v}}{dt} = \frac{d^2\vec{r}}{dt^2}
$$
$$
\vec{v}(t) = \vec{v}_0 + \vec{a}\,t,
\qquad
\vec{r}(t) = \vec{r}_0 + \vec{v}_0\,t + \frac{1}{2}\,\vec{a}\,t^2
$$
Die zweite Zeile gilt für konstantes $\vec{a}$. Die Geschwindigkeit verläuft tangential zur Bahn. Jede Komponente folgt den Gesetzen der geradlinigen Bewegung mit ihrer eigenen Beschleunigung.
:::

:::formula{#leggi-orarie-del-proiettile titolo="Zeit-Ort-Gesetze der Wurfbewegung"}
$$
x(t) = v_0\cos\theta\; t,
\qquad
y(t) = v_0\sin\theta\; t - \frac{1}{2}\,g\,t^2
$$
$$
v_x = v_0\cos\theta,
\qquad
v_y(t) = v_0\sin\theta - g\,t
$$
Der Wurf beginnt im Ursprung mit Geschwindigkeit $v_0$ im Winkel $\theta$ zur Horizontalen. Die $y$-Achse zeigt nach oben. Ohne merklichen Luftwiderstand ist die Bewegung horizontal gleichförmig und vertikal gleichmäßig beschleunigt.
:::

:::formula{#traiettoria-parabolica titolo="Wurfparabel"}
$$
y = \tan\theta\; x - \frac{g}{2\,v_0^2\cos^2\theta}\; x^2
$$
Man bestimmt $t$ aus $x(t)$ und setzt es in $y(t)$ ein. Das setzt $\cos\theta \neq 0$ voraus. So prüft man, ob der Körper ein Hindernis in der horizontalen Entfernung $x$ überfliegt.
:::

:::formula{#altezza-massima-tempo-di-volo-gittata titolo="Maximale Höhe, Flugzeit und Wurfweite"}
$$
H = \frac{v_0^2\sin^2\theta}{2g},
\qquad
T = \frac{2\,v_0\sin\theta}{g},
\qquad
R = \frac{v_0^2\sin 2\theta}{g}
$$
Flugzeit und Wurfweite beziehen sich auf die Rückkehr zur Abwurfhöhe. Bei gleichem $v_0$ ist die Wurfweite für $\theta = 45^\circ$ maximal und beträgt dann $\dfrac{v_0^2}{g}$. Die Komplementärwinkel $\theta$ und $90^\circ - \theta$ ergeben dieselbe Weite.
:::

:::formula{#lancio-orizzontale titolo="Waagerechter Wurf aus gegebener Höhe"}
$$
t_c = \sqrt{\frac{2h}{g}},
\qquad
d = v_0\,\sqrt{\frac{2h}{g}},
\qquad
v_{\mathrm{suolo}} = \sqrt{v_0^2 + 2gh}
$$
Der Körper startet in der Höhe $h$ mit horizontaler Geschwindigkeit $v_0$. Bei vernachlässigbarem Luftwiderstand ist die Fallzeit dieselbe wie beim freien Fall aus der Ruhe aus gleicher Höhe.
:::

:::formula{#velocita-e-quota titolo="Geschwindigkeit in Abhängigkeit von der Höhe"}
$$
v = \sqrt{v_0^2 - 2g\,(y - y_0)}
$$
Bei alleiniger Wirkung der Gewichtskraft und nach oben gerichteter $y$-Achse gilt die Formel für jede Wurfrichtung. Die Zeit bis zur Höhe $y_f$ ergibt sich aus der quadratischen Gleichung $y_0 + v_0\sin\theta\; t - \dfrac{1}{2}\,g\,t^2 = y_f$. Man wählt die zur Bewegung passende positive Lösung.
:::

:::formula{#moto-circolare-uniforme titolo="Gleichförmige Kreisbewegung"}
$$
s = R\,\theta,
\qquad
\omega = \frac{d\theta}{dt},
\qquad
v = \omega R
$$
$$
T = \frac{2\pi}{\omega} = \frac{2\pi R}{v},
\qquad
f = \frac{1}{T} = \frac{\omega}{2\pi},
\qquad
a_n = \frac{v^2}{R} = \omega^2 R
$$
Der Winkel $\theta$ steht im Bogenmaß und $\omega$ ist konstant. Die Zentripetalbeschleunigung $a_n$ zeigt zum Kreismittelpunkt. Liegt dort der Ursprung, gilt vektoriell $\vec{a} = -\omega^2\,\vec{r}$.
:::

:::formula{#moto-circolare-uniformemente-accelerato titolo="Gleichmäßig beschleunigte Kreisbewegung"}
$$
\begin{aligned}
\omega(t) &= \omega_0 + \alpha\,t \\[4pt]
\theta(t) &= \theta_0 + \omega_0\,t + \frac{1}{2}\,\alpha\,t^2 \\[4pt]
\omega^2 &= \omega_0^2 + 2\alpha\,(\theta - \theta_0)
\end{aligned}
$$
Bei konstanter Winkelbeschleunigung $\alpha = \dfrac{d\omega}{dt}$ gelten die Gesetze der gleichmäßig beschleunigten Bewegung mit $\theta$ anstelle von $x$.
:::

:::formula{#accelerazione-tangenziale-e-centripeta titolo="Tangential- und Zentripetalbeschleunigung"}
$$
\vec{a} = a_t\,\hat{u}_t + a_n\,\hat{u}_n,
\qquad
a_t = \frac{dv}{dt} = \alpha R,
\qquad
a_n = \frac{v^2}{R},
\qquad
a = \sqrt{a_t^2 + a_n^2}
$$
Auf einer Kreisbahn mit Radius $R$ zeigt $\hat{u}_t$ tangential in Bewegungsrichtung und $\hat{u}_n$ zum Mittelpunkt. Bei beliebiger Bahn ersetzt man $R$ durch den Krümmungsradius $\rho = \dfrac{v^2}{a_n}$ und es gilt $a_t = \dfrac{\vec{a} \cdot \vec{v}}{v}$.
:::

:::formula{#trasformazioni-di-galileo titolo="Galilei-Transformation und Geschwindigkeitsaddition"}
$$
\vec{r} = \vec{r}\,' + \vec{V}\,t,
\qquad
\vec{v} = \vec{v}\,' + \vec{V},
\qquad
\vec{a} = \vec{a}\,'
$$
Das System $S'$ bewegt sich relativ zu $S$ mit konstanter Geschwindigkeit $\vec{V}$ ohne Drehung. Die Ursprünge fallen bei $t = 0$ zusammen. Alle Geschwindigkeiten sind klein gegenüber der Lichtgeschwindigkeit. Gestrichene Größen misst man in $S'$.
:::

## Newtonsche Gesetze und Kräfte

Die Gesetze und gelöste Aufgaben stehen im Kapitel [Newtonsche Gesetze und Kräfte](/de/fisica-1/leggi-di-newton/teoria).

:::formula{#secondo-principio-dinamica titolo="Zweites Newtonsches Gesetz und Gleichgewicht"}
$$
\vec{R} = m\,\vec{a},
\qquad
\begin{cases}
R_x = m\,a_x \\[4pt]
R_y = m\,a_y
\end{cases}
$$
$\vec{R}$ ist die Resultierende aller Kräfte auf den Massenpunkt in einem Inertialsystem. Beide skalaren Gleichungen gelten gleichzeitig. Ein ruhender Punkt bleibt *genau dann* im Gleichgewicht, wenn $R_x = 0$ und $R_y = 0$ gelten.
:::

:::formula{#peso-e-terzo-principio titolo="Gewichtskraft und drittes Newtonsches Gesetz"}
$$
\vec{P} = m\,\vec{g},
\qquad
\vec{F}_{BA} = -\,\vec{F}_{AB}
$$
Nahe der Erdoberfläche beträgt die Gewichtskraft $mg$. Kraft und Gegenkraft haben dieselbe Wirkungslinie, wirken aber auf verschiedene Körper. In der Bewegungsgleichung eines Körpers steht daher nur eine der beiden.
:::

:::formula{#leggi-dell-attrito titolo="Haft- und Gleitreibung"}
$$
f_s \leq \mu_s\,N,
\qquad
f_d = \mu_d\,N
$$
$N$ ist der Betrag der Normalkraft. Ohne Gleiten stellt sich die für das Gleichgewicht nötige Haftreibung bis zum Höchstwert $\mu_s N$ ein. Beim Gleiten wirkt die Gleitreibung der Relativgeschwindigkeit entgegen.
:::

:::attenzione
$f_s = \mu_s N$ liefert die maximale Haftreibung. Ein Block von $2{,}0\,\mathrm{kg}$ auf einem Boden mit $\mu_s = 0{,}50$ bleibt unter einem horizontalen Schub von $5{,}0\,\mathrm{N}$ in Ruhe. Die Reibung beträgt $5{,}0\,\mathrm{N}$, während $\mu_s N = 9{,}8\,\mathrm{N}$ gilt.
:::

:::formula{#piano-inclinato titolo="Schiefe Ebene"}
$$
N = m g \cos\alpha,
\qquad
a = g \sin\alpha
$$
$$
a_{\mathrm{discesa}} = g\,(\sin\alpha - \mu_d \cos\alpha),
\qquad
a_{\mathrm{salita}} = g\,(\sin\alpha + \mu_d \cos\alpha)
$$
Die erste Zeile gilt bei Neigung $\alpha$ ohne Reibung und ohne zusätzliche Normalkräfte. Bei Gleitreibung ist $a_{\mathrm{discesa}}$ die Beschleunigung beim Abwärtsgleiten und $a_{\mathrm{salita}}$ der Verzögerungsbetrag beim Aufwärtsgleiten. Beide Beschleunigungen zeigen hangabwärts.
:::

:::formula{#angolo-limite titolo="Grenzwinkel der Haftreibung"}
$$
\tan\alpha \leq \mu_s
$$
Bei Neigung $\alpha$ bleibt ein ruhender Körper *genau dann* in Ruhe, wenn die Ungleichung gilt. Der Grenzwinkel $\arctan\mu_s$ ist massenunabhängig.
:::

:::formula{#legge-di-hooke titolo="Hookesches Gesetz, Reihen- und Parallelschaltung von Federn"}
$$
F_x = -k\,x
$$
$$
k_{\mathrm{par}} = k_1 + k_2,
\qquad
\frac{1}{k_{\mathrm{ser}}} = \frac{1}{k_1} + \frac{1}{k_2}
$$
Die ideale Feder hat vernachlässigbare Masse. $x$ ist die Verlängerung gegenüber der Ruhelänge. Parallele Federn haben dieselbe Verlängerung, in Reihe geschaltete Federn übertragen dieselbe Kraft.
:::

:::formula{#forza-centripeta titolo="Zentripetalkraft"}
$$
F_c = m\,\frac{v^2}{r} = m\,\omega^2 r
$$
$F_c$ ist die zum Mittelpunkt der Kreisbahn mit Radius $r$ gerichtete Komponente der Resultierenden. Sie ist die Summe der radialen Komponenten etwa von Seilkraft, Reibung, Normalkraft und Gewichtskraft.
:::

:::formula{#curve-stradali titolo="Ebene und überhöhte Kurve"}
$$
v_{\mathrm{max}} = \sqrt{\mu_s\,g\,r},
\qquad
v = \sqrt{g\,r \tan\alpha}
$$
Die erste Formel liefert die Höchstgeschwindigkeit in einer ebenen Kurve mit Radius $r$, wenn die Haftreibung die Zentripetalkraft liefert. Die zweite ergibt die Geschwindigkeit, bei der eine um $\alpha$ überhöhte Kurve ohne Reibung durchfahren werden kann.
:::

:::formula{#giro-della-morte titolo="Looping"}
$$
v_{\mathrm{alto}} \geq \sqrt{g\,r},
\qquad
N_{\mathrm{alto}} = m\,\frac{v^2}{r} - m g,
\qquad
N_{\mathrm{basso}} = m g + m\,\frac{v^2}{r}
$$
Der Körper bewegt sich innen auf einer vertikalen Kreisbahn mit Radius $r$. Dabei ist $v$ die jeweilige Geschwindigkeit. Die erste Bedingung ist für den Kontakt am höchsten Punkt notwendig und hinreichend. Ohne Reibung folgt aus der Energieerhaltung $v_{\mathrm{basso}}^2 = v_{\mathrm{alto}}^2 + 4gr$, sodass am tiefsten Punkt $v \geq \sqrt{5gr}$ nötig ist.
:::

:::formula{#macchina-di-atwood titolo="Atwoodsche Fallmaschine"}
$$
a = \frac{m_1 - m_2}{m_1 + m_2}\,g,
\qquad
T = \frac{2\,m_1 m_2}{m_1 + m_2}\,g
$$
Das ideale Seil ist undehnbar und praktisch masselos, die ideale Rolle praktisch masselos und reibungsfrei. Die Beschleunigung zählt positiv, wenn $m_1$ abwärts beschleunigt.
:::

:::formula{#corpo-trainato titolo="Körper auf einer Ebene mit hängendem Zuggewicht"}
$$
a = \frac{m_2 - \mu_d\,m_1}{m_1 + m_2}\,g,
\qquad
T = \frac{(1 + \mu_d)\,m_1 m_2}{m_1 + m_2}\,g
$$
Der Körper $m_1$ gleitet auf einer waagerechten Ebene mit Gleitreibungskoeffizient $\mu_d$. Der Körper $m_2$ sinkt an einem idealen Seil über eine ideale Rolle. Das System setzt sich aus der Ruhe *nur dann* in Bewegung, wenn $m_2 > \mu_s\,m_1$ gilt.
:::

:::formula{#sistema-come-unico-corpo titolo="Gesamtsystem und lose Rolle"}
$$
a = \frac{F_{\mathrm{est}}}{m_{\mathrm{tot}}},
\qquad
T = \frac{mg}{2}
$$
Die erste Formel gilt bei gleicher Beschleunigung aller Körper. $F_{\mathrm{est}}$ ist die Resultierende der äußeren Kräfte längs der Bewegung. Innere Kontaktkräfte bestimmt man am Einzelkörper. Die zweite Formel liefert die Seilkraft im Gleichgewicht für die Masse $m$ an einer idealen losen Rolle mit idealem Seil.
:::

:::formula{#forze-apparenti titolo="Scheinkräfte und scheinbares Gewicht"}
$$
\vec{R} + \vec{F}_{\mathrm{app}} = m\,\vec{a}\,',
\qquad
\vec{F}_{\mathrm{app}} = -\,m\,\vec{A}
$$
$$
N = m\,(g + a),
\qquad
F_{\mathrm{cf}} = m\,\omega^2 r
$$
Die erste Zeile gilt bei einer Translation mit Beschleunigung $\vec{A}$ relativ zu einem Inertialsystem. $N$ ist das scheinbare Gewicht im Aufzug mit nach oben positiv gezählter Beschleunigung $a$. Im mit konstanter Winkelgeschwindigkeit $\omega$ rotierenden System wirkt auf einen dort ruhenden Körper im Achsabstand $r$ die Zentrifugalkraft.
:::

## Arbeit, Leistung und Energie

Definitionen und Herleitungen stehen im Kapitel [Arbeit und Energie](/de/fisica-1/lavoro-ed-energia/teoria).

:::formula{#lavoro-forza-costante titolo="Arbeit einer konstanten Kraft"}
$$
L = \vec{F} \cdot \vec{s} = F\, s \cos\theta,
\qquad
L_{\mathrm{tot}} = L_1 + \dots + L_n = \vec{R} \cdot \vec{s}
$$
Die Kraft ist konstant, die Verschiebung $\vec{s}$ geradlinig. $\theta$ ist der Winkel zwischen beiden. Die Arbeit ist positiv für $\theta < 90^\circ$, null bei senkrechter Kraft und negativ für $\theta > 90^\circ$.
:::

:::formula{#lavoro-forza-variabile titolo="Arbeit einer veränderlichen Kraft"}
$$
L = \int_{x_A}^{x_B} F_x(x)\, dx,
\qquad
L = \int_\gamma \vec{F} \cdot d\vec{r}
$$
Bei Bewegung längs der $x$-Achse entspricht die Arbeit der vorzeichenbehafteten Fläche unter dem Graphen von $F_x(x)$. Die zweite Formel gilt längs einer gekrümmten Bahn $\gamma$.
:::

:::formula{#lavori-notevoli titolo="Arbeit der Gewichts-, Feder- und Reibungskraft"}
$$
L_P = mg\,(y_A - y_B),
\qquad
L_{\mathrm{el}} = \frac{1}{2} k x_A^2 - \frac{1}{2} k x_B^2,
\qquad
L_{\mathrm{att}} = -\mu_d\, N\, d
$$
Die $y$-Achse zeigt nach oben, $x$ ist die Federdehnung. Die Arbeit der Gewichts- und Federkraft hängt nur von Anfangs- und Endlage ab. Für die Gleitreibungsarbeit ist $N$ konstant und $d$ der zurückgelegte Weg.
:::

:::formula{#potenza titolo="Leistung und Wirkungsgrad"}
$$
P_m = \frac{L}{\Delta t},
\qquad
P = \frac{dL}{dt} = \vec{F} \cdot \vec{v} = F\,v\cos\theta,
\qquad
\eta = \frac{P_{\mathrm{u}}}{P_{\mathrm{ass}}}
$$
Die Leistung misst man in Watt. Bei konstanter Kraft und konstanter Geschwindigkeit ist die Leistung konstant und beträgt $F v\cos\theta$. Für den Wirkungsgrad eines Motors gilt $0 < \eta < 1$.
:::

:::formula{#teorema-energia-cinetica titolo="Arbeitssatz"}
$$
K = \frac{1}{2} m v^2,
\qquad
L_{\mathrm{tot}} = K_B - K_A
$$
$L_{\mathrm{tot}}$ ist die Arbeit *aller* konservativen und nichtkonservativen Kräfte am Massenpunkt. Auf waagerechter Ebene mit Gleitreibung beträgt der Bremsweg beispielsweise $d = \dfrac{v_0^2}{2\mu_d\, g}$.
:::

:::formula{#energia-potenziale titolo="Potenzielle Energie"}
$$
L_{A \to B} = U(A) - U(B),
\qquad
U = m g y,
\qquad
U = \frac{1}{2} k x^2
$$
Für konservative Kräfte ist die potenzielle Energie bis auf eine Konstante bestimmt. Nahe der Erdoberfläche gilt $U = mgy$ mit nach oben gerichtetem $y$, für ideale Federn gilt $U = \dfrac{1}{2} k x^2$ mit der Dehnung $x$.
:::

:::formula{#forza-da-energia-potenziale titolo="Kraft aus der Ableitung der potenziellen Energie"}
$$
F_x(x) = -\frac{dU}{dx},
\qquad
U(x) = -\int_{x_0}^{x} F_x(s)\,ds
$$
Die konservative Kraft hängt nur vom Ort längs $x$ ab. Am Bezugspunkt $x_0$ setzt man $U = 0$.
:::

:::formula{#conservazione-energia-meccanica titolo="Erhaltung der mechanischen Energie"}
$$
E = K + U,
\qquad
K_A + U_A = K_B + U_B
$$
Die Energie bleibt erhalten, wenn neben konservativen Kräften höchstens Kräfte wirken, die keine Arbeit verrichten, etwa die Normalkraft einer festen glatten Fläche oder die Seilkraft bei festem Aufhängepunkt. Beim reibungsfreien Abstieg aus der Ruhe über die Höhendifferenz $h$ gilt unabhängig vom Bahnverlauf $v = \sqrt{2gh}$.
:::

:::formula{#lavoro-forze-non-conservative titolo="Arbeit nichtkonservativer Kräfte"}
$$
L_{\mathrm{nc}} = E_B - E_A = (K_B + U_B) - (K_A + U_A)
$$
$L_{\mathrm{nc}}$ ist die Arbeit nichtkonservativer Kräfte wie der Reibung. Konservative Kräfte sind in der potenziellen Energie berücksichtigt. Bei reiner Gleitreibung gilt $L_{\mathrm{nc}} = -\mu_d N d$ und die mechanische Energie nimmt ab.
:::

:::formula{#curve-di-energia-potenziale titolo="Potenzialkurven und Gleichgewicht"}
$$
U(x) \leq E,
\qquad
U'(x_0) = 0,
\qquad
U''(x_0) > 0 \implies \text{stabiles Gleichgewicht}
$$
Bei konstanter mechanischer Energie $E$ ist Bewegung nur für $U(x) \leq E$ möglich. Punkte mit $U(x) = E$ sind Umkehrpunkte. Gleichgewichtslagen sind stationäre Punkte von $U$. Bei $U''(x_0) < 0$ ist das Gleichgewicht instabil. Das Kriterium setzt zweimalige Differenzierbarkeit von $U$ und Stetigkeit von $U''$ voraus.
:::

## Schwingungen und harmonische Bewegung

Die Lösungen der Bewegungsgleichungen werden im Kapitel [Schwingungen und harmonische Bewegung](/de/fisica-1/oscillazioni/teoria) hergeleitet.

:::formula{#moto-armonico-semplice titolo="Zeitgesetz der harmonischen Schwingung"}
$$
x(t) = A\cos(\omega t + \varphi),
\qquad
T = \frac{2\pi}{\omega},
\qquad
f = \frac{1}{T} = \frac{\omega}{2\pi}
$$
$$
v(t) = -A\omega\sin(\omega t + \varphi),
\qquad
a(t) = -A\omega^2\cos(\omega t + \varphi) = -\omega^2 x(t)
$$
$A > 0$ ist die Amplitude, $\omega$ die Kreisfrequenz in $\mathrm{rad/s}$ und $\varphi$ die Anfangsphase. Der Geschwindigkeitsbetrag erreicht sein Maximum $A\omega$ in der Gleichgewichtslage, der Beschleunigungsbetrag sein Maximum $A\omega^2$ an den Umkehrpunkten.
:::

:::formula{#velocita-in-funzione-della-posizione titolo="Geschwindigkeit in Abhängigkeit vom Ort"}
$$
|v| = \omega\sqrt{A^2 - x^2}
$$
Die Formel gilt für $|x| \leq A$ ohne Kenntnis der Zeit und folgt aus $\dfrac{x^2}{A^2} + \dfrac{v^2}{A^2\omega^2} = 1$.
:::

:::formula{#equazione-del-moto-armonico titolo="Harmonische Schwingungsgleichung"}
$$
\ddot{x} = -\omega^2 x
\quad\Longrightarrow\quad
x(t) = C_1\cos(\omega t) + C_2\sin(\omega t) = A\cos(\omega t + \varphi)
$$
Jedes System mit dieser Bewegungsgleichung und $\omega > 0$ schwingt harmonisch mit Kreisfrequenz $\omega$. Die Periodendauer ist amplitudenunabhängig.
:::

:::formula{#ampiezza-e-fase titolo="Amplitude und Phase aus den Anfangsbedingungen"}
$$
A = \sqrt{x_0^2 + \frac{v_0^2}{\omega^2}},
\qquad
\begin{cases}
\cos\varphi = \dfrac{x_0}{A} \\[10pt]
\sin\varphi = -\dfrac{v_0}{A\omega}
\end{cases}
$$
$x_0$ und $v_0$ sind Ort und Geschwindigkeit bei $t = 0$. Beide Bedingungen für $\varphi$ müssen gleichzeitig gelten. Der Tangens allein bestimmt die Phase nur modulo $\pi$.
:::

:::formula{#oscillatore-massa-molla titolo="Federpendel"}
$$
\omega = \sqrt{\frac{k}{m}},
\qquad
T = 2\pi\sqrt{\frac{m}{k}},
\qquad
\Delta\ell = \frac{mg}{k}
$$
Die Feder ist ideal, Reibung fehlt. Bei vertikaler Feder ist $\Delta\ell$ die Gleichgewichtsdehnung. Um die neue Gleichgewichtslage schwingt der Körper mit derselben Kreisfrequenz $\omega$. Bei mehreren Federn verwendet man die Ersatzfederkonstante der Reihen- oder Parallelschaltung.
:::

:::formula{#energia-oscillatore titolo="Energie der harmonischen Schwingung"}
$$
K = \frac{1}{2}kA^2\sin^2(\omega t + \varphi),
\qquad
U = \frac{1}{2}kA^2\cos^2(\omega t + \varphi)
$$
$$
E = K + U = \frac{1}{2}kA^2 = \frac{1}{2}m\omega^2 A^2
$$
Für das reibungsfreie Federpendel verschwindet $U$ in der Gleichgewichtslage. Die Gesamtenergie ist konstant und proportional zum Amplitudenquadrat.
:::

:::formula{#piccole-oscillazioni titolo="Kleine Schwingungen um ein Minimum"}
$$
\omega = \sqrt{\frac{U''(x_e)}{m}}
$$
Nahe der Gleichgewichtslage $x_e$ mit $U''(x_e) > 0$ muss die Amplitude klein gegenüber der Längenskala sein, auf der sich $U''$ ändert. Nahe $x_e$ beträgt die Kraft näherungsweise $-U''(x_e)\,(x - x_e)$, wie bei einer Feder.
:::

:::formula{#pendolo-semplice titolo="Mathematisches Pendel"}
$$
\omega = \sqrt{\frac{g}{\ell}},
\qquad
T_0 = 2\pi\sqrt{\frac{\ell}{g}},
\qquad
T = mg\cos\theta + m\,\frac{v^2}{\ell}
$$
Die Periodendauer $T_0$ gilt für kleine Schwingungen bis etwa zehn Grad und einen undehnbaren, praktisch masselosen Faden. Für größere Amplituden $\theta_0$ im Bogenmaß gilt $T_0 \approx 2\pi\sqrt{\dfrac{\ell}{g}}\left(1 + \dfrac{\theta_0^2}{16}\right)$. Die dritte Formel liefert die Fadenspannung beim Winkel $\theta$ zur Vertikalen. Im mit $a$ aufwärts beschleunigten Aufzug ersetzt man $g$ durch $g + a$.
:::

:::formula{#pendolo-fisico-e-di-torsione titolo="Physikalisches Pendel und Drehpendel"}
$$
T = 2\pi\sqrt{\frac{I}{mgd}},
\qquad
T = 2\pi\sqrt{\frac{I}{\kappa}}
$$
Beim physikalischen Pendel mit kleinen Auslenkungen ist $I$ das Trägheitsmoment um die Aufhängeachse und $d$ der Abstand des Schwerpunkts von ihr. Beim Drehpendel ist $\kappa$ die Torsionskonstante des Drahts. Das Rückstellmoment muss proportional zum Winkel sein.
:::

:::formula{#oscillatore-smorzato titolo="Gedämpfter Oszillator"}
$$
m\ddot{x} + b\dot{x} + kx = 0,
\qquad
\ddot{x} + 2\gamma\dot{x} + \omega_0^2 x = 0
$$
$$
\omega_0 = \sqrt{\frac{k}{m}},
\qquad
\gamma = \frac{b}{2m}
$$
Die viskose Reibungskraft beträgt $-b\,\vec{v}$ mit $b > 0$. Dabei ist $\omega_0$ die ungedämpfte Eigenkreisfrequenz und $\gamma$ die Dämpfungskonstante in $\mathrm{s^{-1}}$.
:::

:::formula{#regimi-di-smorzamento titolo="Dämpfungsfälle"}
$$
\begin{aligned}
&\gamma < \omega_0: && x(t) = A_0\,e^{-\gamma t}\cos(\omega_s t + \varphi), \quad \omega_s = \sqrt{\omega_0^2 - \gamma^2} \\[4pt]
&\gamma = \omega_0: && x(t) = (C_1 + C_2 t)\,e^{-\gamma t} \\[4pt]
&\gamma > \omega_0: && x(t) = C_1 e^{r_1 t} + C_2 e^{r_2 t}, \quad r_{1,2} = -\gamma \pm \sqrt{\gamma^2 - \omega_0^2}
\end{aligned}
$$
Nur im ersten Fall schwingt der Körper mit Kreisfrequenz $\omega_s < \omega_0$. Der aperiodische Grenzfall bei $b = 2\sqrt{km}$ liefert die schnellste Rückkehr ins Gleichgewicht ohne Schwingung.
:::

:::formula{#energia-e-fattore-di-qualita titolo="Energie und Gütefaktor"}
$$
E(t) \approx \frac{1}{2}kA_0^2\,e^{-2\gamma t},
\qquad
Q = \frac{\omega_0}{2\gamma},
\qquad
\gamma = \frac{1}{\Delta t}\ln\frac{A_1}{A_2}
$$
Bei schwacher Dämpfung ist $\gamma$ viel kleiner als $\omega_0$. Die dritte Formel liefert $\gamma$ aus zwei Amplituden $A_1$ und $A_2$ im Zeitabstand $\Delta t$.
:::

:::formula{#oscillatore-forzato titolo="Erzwungene Schwingung im stationären Zustand"}
$$
\ddot{x} + 2\gamma\dot{x} + \omega_0^2 x = \frac{F_0}{m}\cos(\Omega t)
$$
$$
x(t) = A(\Omega)\cos(\Omega t - \delta),
\qquad
A(\Omega) = \frac{F_0}{m\sqrt{(\omega_0^2 - \Omega^2)^2 + 4\gamma^2\Omega^2}}
$$
Nach dem Einschwingvorgang stellt sich für $\gamma > 0$ unabhängig von den Anfangsbedingungen der stationäre Zustand ein. Für die Phasenverschiebung $\delta \in (0, \pi)$ gilt $\tan\delta = \dfrac{2\gamma\Omega}{\omega_0^2 - \Omega^2}$.
:::

:::formula{#risonanza titolo="Resonanz"}
$$
\Omega_r = \sqrt{\omega_0^2 - 2\gamma^2},
\qquad
A_{\mathrm{max}} = \frac{F_0}{2m\gamma\sqrt{\omega_0^2 - \gamma^2}} \approx Q\,\frac{F_0}{k}
$$
Die Amplitude hat *nur dann* ein Maximum, wenn $\gamma < \dfrac{\omega_0}{\sqrt{2}}$ gilt. Die Näherung mit dem Gütefaktor gilt bei schwacher Dämpfung mit $\Omega_r \approx \omega_0$.
:::

## Impuls, Schwerpunkt und Stöße

Herleitungen und Beispiele findest du im Kapitel [Systeme von Massenpunkten, Impuls und Stöße](/de/fisica-1/quantita-di-moto/teoria).

:::formula{#quantita-di-moto titolo="Impuls"}
$$
\vec{p} = m\,\vec{v},
\qquad
\vec{F} = \frac{d\vec{p}}{dt}
$$
$\vec{F}$ ist die resultierende Kraft auf den Massenpunkt im Inertialsystem. Bei konstanter Masse entspricht die zweite Formel $\vec{F} = m\,\vec{a}$.
:::

:::formula{#impulso titolo="Kraftstoß und mittlere Kraft"}
$$
\vec{J} = \int_{t_1}^{t_2} \vec{F}(t)\,dt = \vec{p}(t_2) - \vec{p}(t_1),
\qquad
\vec{F}_m = \frac{\Delta\vec{p}}{\Delta t}
$$
$\vec{F}$ ist die resultierende Kraft. Beim Rückprall berechnet man die Änderung $\Delta\vec{p}$ unter Beachtung der Vorzeichen der Geschwindigkeiten. Bei unverändertem Geschwindigkeitsbetrag und umgekehrter Richtung gilt $|\Delta p| = 2mv$.
:::

:::formula{#centro-di-massa titolo="Schwerpunkt"}
$$
\vec{r}_{\mathrm{cm}} = \frac{1}{M} \sum_{i=1}^{N} m_i\,\vec{r}_i,
\qquad
x_{\mathrm{cm}} = \frac{\sum_i m_i x_i}{M},
\qquad
\vec{r}_{\mathrm{cm}} = \frac{1}{M} \int \vec{r}\,dm
$$
$M$ ist die Gesamtmasse. Bei homogenen Körpern liegt der Schwerpunkt im Symmetriezentrum oder auf der Symmetrieachse, sofern vorhanden. Für einen Stab mit Längendichte $\lambda(x)$ gilt $x_{\mathrm{cm}} = \dfrac{\int_0^L x\,\lambda(x)\,dx}{\int_0^L \lambda(x)\,dx}$.
:::

:::formula{#centro-di-massa-composto titolo="Schwerpunkt eines zusammengesetzten Körpers"}
$$
\vec{r}_{\mathrm{cm}} = \frac{M_1\,\vec{r}_1 + M_2\,\vec{r}_2}{M_1 + M_2}
$$
Jeder Teil zählt als Massenpunkt in seinem eigenen Schwerpunkt $\vec{r}_1$, $\vec{r}_2$. Ein Loch im homogenen Körper entspricht einem Teil mit negativer Masse.
:::

:::formula{#moto-del-centro-di-massa titolo="Schwerpunktbewegung"}
$$
\vec{P} = \sum_i m_i\,\vec{v}_i = M\,\vec{v}_{\mathrm{cm}},
\qquad
M\,\vec{a}_{\mathrm{cm}} = \frac{d\vec{P}}{dt} = \vec{F}_{\mathrm{est}}
$$
$\vec{F}_{\mathrm{est}}$ ist die Resultierende der äußeren Kräfte. Innere Kräfte heben sich nach dem dritten Newtonschen Gesetz paarweise auf. Der Schwerpunkt bewegt sich wie ein Massenpunkt der Masse $M$ unter der Kraft $\vec{F}_{\mathrm{est}}$.
:::

:::formula{#conservazione-quantita-di-moto titolo="Impulserhaltung"}
$$
\vec{P} = \sum_i m_i\,\vec{v}_i = \text{konstant},
\qquad
m_1\,\Delta x_1 + m_2\,\Delta x_2 = 0
$$
Bei verschwindender äußerer Gesamtkraft bleibt der Impuls erhalten. Verschwindet nur die Komponente $x$, bleibt nur $P_x$ erhalten. Die zweite Formel gilt für zwei anfangs ruhende Körper in einem längs $x$ isolierten System, etwa für eine Person, die auf einem Boot geht. Der Schwerpunkt bleibt in Ruhe.
:::

:::formula{#urto-completamente-anelastico titolo="Vollständig unelastischer Stoß"}
$$
V = \frac{m_1 v_1 + m_2 v_2}{m_1 + m_2},
\qquad
\Delta K = -\frac{1}{2}\,\frac{m_1 m_2}{m_1 + m_2}\,(v_1 - v_2)^2
$$
Nach dem eindimensionalen Stoß bleiben beide Körper zusammen. Äußere Kräfte sind während des Stoßes vernachlässigbar. Der Impuls bleibt erhalten, die kinetische Energie nimmt um $|\Delta K|$ ab.
:::

:::formula{#pendolo-balistico titolo="Ballistisches Pendel"}
$$
v = \frac{m + M}{m}\,\sqrt{2 g h}
$$
Das Geschoss der Masse $m$ bleibt im ruhenden Block der Masse $M$ stecken. Der Block hängt an undehnbaren Fäden und steigt bis zur Höhe $h$. Beim Stoß bleibt der Impuls erhalten, beim anschließenden Aufstieg die mechanische Energie.
:::

:::formula{#urto-elastico titolo="Eindimensionaler elastischer Stoß"}
$$
v_1' = \frac{(m_1 - m_2)\,v_1 + 2 m_2 v_2}{m_1 + m_2},
\qquad
v_2' = \frac{(m_2 - m_1)\,v_2 + 2 m_1 v_1}{m_1 + m_2}
$$
Impuls und kinetische Energie bleiben erhalten. Die Geschwindigkeiten sind vorzeichenbehaftete Komponenten längs der Stoßgeraden. Daraus folgt $v_1' - v_2' = -(v_1 - v_2)$. Bei $v_2 = 0$ und gleichen Massen tauschen die Körper ihre Geschwindigkeiten.
:::

:::formula{#coefficiente-di-restituzione titolo="Stoßzahl"}
$$
e = -\frac{v_2' - v_1'}{v_2 - v_1},
\qquad
e = \sqrt{\frac{h'}{h}}
$$
Für elastische Stöße gilt $e = 1$, für vollständig unelastische $e = 0$, sonst $0 < e < 1$. Die zweite Formel gilt bei vernachlässigbarem Luftwiderstand für einen Ball, der aus der Höhe $h$ auf einen ruhenden Boden fällt und bis $h'$ zurückspringt.
:::

:::formula{#urti-nel-piano titolo="Stöße in der Ebene"}
$$
\begin{cases}
m_1 v_{1x} + m_2 v_{2x} = m_1 v_{1x}' + m_2 v_{2x}' \\[6pt]
m_1 v_{1y} + m_2 v_{2y} = m_1 v_{1y}' + m_2 v_{2y}'
\end{cases}
$$
Bei vernachlässigbaren äußeren Kräften bleiben beide Impulskomponenten erhalten. Beim elastischen Stoß gleicher Massen mit ruhendem Ziel gilt zudem $\vec{v}_1\,' \cdot \vec{v}_2\,' = 0$. Beim nichtzentralen Stoß bewegen sich die Körper daher rechtwinklig auseinander.
:::

:::formula{#teorema-di-konig titolo="Satz von König"}
$$
K = \frac{1}{2}\,M v_{\mathrm{cm}}^2 + K^{*},
\qquad
K^{*} = \frac{1}{2}\,\mu\,(v_1 - v_2)^2,
\qquad
\mu = \frac{m_1 m_2}{m_1 + m_2}
$$
$K^{*}$ ist die kinetische Energie im Schwerpunktsystem. Die zweite Formel gilt für zwei Körper auf einer Geraden. Bei vernachlässigbaren äußeren Kräften bleibt $\dfrac{1}{2} M v_{\mathrm{cm}}^2$ beim Stoß unverändert. Damit kann höchstens die Energie $K^{*}$ dissipiert werden.
:::

:::formula{#sistemi-a-massa-variabile titolo="Systeme mit veränderlicher Masse und Raketengleichung"}
$$
M\,\frac{d\vec{v}}{dt} = \vec{F}_{\mathrm{est}} + \vec{u}\,\frac{dM}{dt},
\qquad
v_f = v_i + u \ln \frac{M_i}{M_f}
$$
$\vec{u}$ ist die Geschwindigkeit der aufgenommenen oder ausgestoßenen Masse *relativ* zum Körper. Ohne äußere Kräfte gilt die Raketengleichung bei rückwärts ausgestoßenem Gas mit konstantem Relativgeschwindigkeitsbetrag $u$. Beim senkrechten Start addiert man $-g\,t$ mit der Brenndauer $t$.
:::

## Dynamik starrer Körper

Definitionen und Herleitungen findest du im Kapitel [Dynamik starrer Körper](/de/fisica-1/corpo-rigido/teoria).

:::formula{#grandezze-angolari titolo="Geschwindigkeit und Beschleunigung der Körperpunkte"}
$$
v = \omega r,
\qquad
a_t = \alpha r,
\qquad
a_c = \omega^2 r = \frac{v^2}{r}
$$
Bei Drehung eines starren Körpers um eine feste Achse ist $r$ der Achsabstand des Punktes. Alle Punkte haben dieselbe Winkelgeschwindigkeit $\omega$ und Winkelbeschleunigung $\alpha$. Bei konstantem $\alpha$ gelten die Gesetze der gleichmäßig beschleunigten Kreisbewegung.
:::

:::formula{#momento-di-una-forza titolo="Drehmoment einer Kraft"}
$$
\vec{\tau}_O = \vec{r} \times \vec{F},
\qquad
\tau_O = rF\sin\varphi = F b,
\qquad
\tau_z = x F_y - y F_x
$$
$\vec{r} = \overrightarrow{OP}$ zeigt vom Bezugspunkt $O$ zum Angriffspunkt. Der Hebelarm $b$ ist der Abstand von $O$ zur Wirkungslinie. Für Kräfte in einer Ebene senkrecht zur $z$-Achse gilt $\tau_z = \pm F b$. Das Drehmoment ist positiv bei Drehtendenz gegen den Uhrzeigersinn.
:::

:::formula{#momento-angolare titolo="Drehimpuls"}
$$
\vec{L}_O = \vec{r} \times m\vec{v},
\qquad
L_z = I\omega
$$
Die zweite Formel gilt für die Drehung eines starren Körpers um die feste Achse $z$ mit Trägheitsmoment $I$ um diese Achse. Für einen Punkt auf einer Kreisbahn mit Radius $r$ gilt $L_z = m r^2 \omega$.
:::

:::formula{#momento-di-inerzia titolo="Trägheitsmoment"}
$$
I = \sum_i m_i R_i^2,
\qquad
I = \int R^2\,dm
$$
$R_i$ ist der Abstand des Punktes $i$ von der Achse. Das Trägheitsmoment hängt von der Achse ab und ist additiv. Bei einem zusammengesetzten Körper summiert man die Trägheitsmomente der Teile um dieselbe Achse.
:::

:::formula{#momenti-di-inerzia-notevoli titolo="Trägheitsmomente homogener Körper"}
| Körper und Achse | $I$ |
| --- | --- |
| Stab der Länge $L$, Achse durch die Mitte | $\dfrac{1}{12} M L^2$ |
| Stab der Länge $L$, Achse durch ein Ende | $\dfrac{1}{3} M L^2$ |
| Ring oder dünnwandiger Hohlzylinder, Symmetrieachse | $M R^2$ |
| Scheibe oder Vollzylinder, Symmetrieachse | $\dfrac{1}{2} M R^2$ |
| Vollkugel, Achse durch den Mittelpunkt | $\dfrac{2}{5} M R^2$ |

Die Stabachsen stehen senkrecht zum Stab. Für eine andere Achse nutzt man den Satz von Steiner.
:::

:::formula{#teorema-di-steiner titolo="Satz von Steiner"}
$$
I = I_C + M d^2
$$
$I_C$ ist das Trägheitsmoment um eine Schwerpunktachse und $I$ das um eine *parallele* Achse im Abstand $d$. Für den Stab gilt etwa $\dfrac{1}{12} M L^2 + M\left(\dfrac{L}{2}\right)^2 = \dfrac{1}{3} M L^2$.
:::

:::formula{#equazione-rotazione-asse-fisso titolo="Drehimpulssatz und Drehung um eine feste Achse"}
$$
\frac{d\vec{L}_O}{dt} = \vec{\tau}_O^{(e)},
\qquad
\tau_z = I\alpha
$$
$\vec{\tau}_O^{(e)}$ ist das Moment der äußeren Kräfte um den festen oder im Schwerpunkt liegenden Bezugspunkt $O$. In der zweiten Formel bezieht sich $I$ auf die feste Achse und $\tau_z$ ist das äußere Moment um diese Achse. Reibungsfreie Lager tragen dazu nichts bei. Bei massiven Rollen und schlupffreiem Seil gilt zusätzlich $a = \alpha R$.
:::

:::formula{#energia-cinetica-di-rotazione titolo="Energie, Arbeit und Leistung bei Drehungen"}
$$
K = \frac{1}{2} I\omega^2,
\qquad
W = \int_{\theta_1}^{\theta_2} \tau_z\,d\theta = \frac{1}{2} I\omega_2^2 - \frac{1}{2} I\omega_1^2,
\qquad
P = \tau_z\,\omega
$$
Bei Drehung um eine feste Achse bezeichnet $W$ die Arbeit zur Unterscheidung vom Drehimpuls $L$. Damit die Arbeit gleich der Änderung der kinetischen Energie ist, muss die Achse reibungsfrei gelagert sein.
:::

:::formula{#energia-corpo-rigido titolo="Kinetische und potenzielle Energie eines starren Körpers"}
$$
K = \frac{1}{2} M v_C^2 + \frac{1}{2} I_C\,\omega^2,
\qquad
U = M g z_C
$$
$I_C$ bezieht sich auf eine richtungsfeste Achse durch den Schwerpunkt $C$. Dabei ist $z_C$ die Höhe von $C$. Verrichten nur konservative Kräfte Arbeit, bleibt $K + U$ erhalten. Fällt ein an einem Ende gelagerter Stab aus der senkrechten Ruhelage, gilt in waagerechter Lage $\omega = \sqrt{\dfrac{3g}{L}}$.
:::

:::formula{#conservazione-momento-angolare titolo="Drehimpulserhaltung"}
$$
I_1\,\omega_1 = I_2\,\omega_2
$$
Die Formel gilt bei verschwindendem äußerem Achsmoment und in jedem Augenblick starrer Drehung um die Achse, auch bei veränderlichem Trägheitsmoment, etwa wenn eine Eiskunstläuferin die Arme anzieht. Die Rotationsenergie ändert sich im Allgemeinen.
:::

:::formula{#urti-con-asse-fisso titolo="Stoß mit einem drehbar gelagerten Körper"}
$$
m v_0 d = \left( I_O + m d^2 \right) \omega
$$
Das Geschoss der Masse $m$ bleibt im ruhenden, reibungsfrei gelagerten Körper stecken. Seine Geschwindigkeit $v_0$ steht senkrecht zur Achse, seine Bahn hat den Achsabstand $d$. Der Drehimpuls um die Achse bleibt erhalten. Der Impuls ändert sich durch den Kraftstoß des Lagers.
:::

:::formula{#rotolamento-puro titolo="Reines Rollen"}
$$
v_C = \omega R,
\qquad
a_C = \alpha R,
\qquad
K = \frac{1}{2}\left( M + \frac{I_C}{R^2} \right) v_C^2
$$
Der Körper mit Radius $R$ rollt ohne Gleiten. Der Berührungspunkt ruht momentan. Die dort angreifende Haftreibung verrichtet keine Arbeit.
:::

:::formula{#rotolamento-piano-inclinato titolo="Rollen auf einer schiefen Ebene"}
$$
a_C = \frac{g\sin\beta}{1 + k},
\qquad
f = \frac{k}{1 + k}\,M g\sin\beta,
\qquad
v_C = \sqrt{\frac{2 g h}{1 + k}}
$$
Für den Körper gilt $I_C = k M R^2$ mit $k = \dfrac{2}{5}$ für die Vollkugel, $\dfrac{1}{2}$ für den Vollzylinder und $1$ für den Ring. Er startet aus der Ruhe bei Neigung $\beta$. Reines Rollen ist *nur dann* möglich, wenn $\mu_s \geq \dfrac{k}{1 + k}\tan\beta$ gilt. Dabei ist $v_C$ die Geschwindigkeit nach Überwindung der Höhendifferenz $h$.
:::

:::formula{#condizioni-di-equilibrio titolo="Statisches Gleichgewicht des starren Körpers"}
$$
\begin{cases}
\vec{R}^{(e)} = \vec{0} \\[4pt]
\vec{\tau}_O^{(e)} = \vec{0}
\end{cases}
$$
$$
F_1\,b_1 = F_2\,b_2
$$
Beide Bedingungen müssen gleichzeitig gelten. Bei ebenen Kräften lauten sie $R_x = 0$, $R_y = 0$ und $\tau_z = 0$. Verschwindet die resultierende Kraft, ist das Moment unabhängig vom Bezugspunkt. Man kann den Schnittpunkt der unbekannten Wirkungslinien wählen. Die zweite Formel beschreibt das Hebelgleichgewicht mit den Hebelarmen $b_1$ und $b_2$ bezüglich des Drehpunkts.
:::

## Gravitation

Herleitungen und Folgerungen findest du im Kapitel [Gravitation](/de/fisica-1/gravitazione/teoria).

:::formula{#legge-di-gravitazione-universale titolo="Allgemeines Gravitationsgesetz"}
$$
F = G\,\frac{m_1 m_2}{r^2},
\qquad
G = 6{,}67 \cdot 10^{-11}\,\mathrm{N\cdot m^2/kg^2}
$$
Die Formel gilt für Punktmassen und kugelsymmetrische Körper mit Mittelpunktabstand $r$. Die anziehende Kraft wirkt entlang der Verbindungslinie. Bei mehreren Massen addiert man die Kräfte vektoriell.
:::

:::formula{#campo-gravitazionale titolo="Gravitationsfeld"}
$$
\vec{g} = \frac{\vec{F}}{m},
\qquad
g = \frac{GM}{r^2}
$$
Die zweite Formel liefert den Feldbetrag außerhalb einer Punkt- oder Kugelmasse $M$ im Abstand $r$ vom Zentrum. Das Feld zeigt zu $M$. Die Felder mehrerer Massen addieren sich vektoriell.
:::

:::formula{#energia-potenziale-gravitazionale titolo="Potenzielle Energie und Gravitationspotenzial"}
$$
U(r) = -\,\frac{G M m}{r},
\qquad
V(r) = -\,\frac{GM}{r},
\qquad
L_{A \to B} = G M m \left( \frac{1}{r_B} - \frac{1}{r_A} \right)
$$
Der Nullpunkt der potenziellen Energie liegt im Unendlichen, daher gilt $U < 0$ für jedes endliche $r$. Bei mehreren Massen gilt $U = -\displaystyle\sum_{i < j} \frac{G m_i m_j}{r_{ij}}$, wobei jedes Paar genau einmal zählt.
:::

:::formula{#guscio-e-sfera titolo="Kugelschale und homogene Vollkugel"}
$$
g_{\mathrm{guscio}}(r) =
\begin{cases}
\dfrac{GM}{r^2} & \text{falls } r > R \\[10pt]
0 & \text{falls } r < R
\end{cases}
\qquad
g_{\mathrm{sfera}}(r) =
\begin{cases}
\dfrac{GM}{r^2} & \text{falls } r \geq R \\[10pt]
\dfrac{GM}{R^3}\,r & \text{falls } r \leq R
\end{cases}
$$
Schale und Kugel sind homogen mit Masse $M$ und Radius $R$. Außen entspricht ihr Feld dem einer Punktmasse im Mittelpunkt.
:::

:::formula{#variazione-di-g titolo="Fallbeschleunigung an der Oberfläche, in der Höhe und in der Tiefe"}
$$
g_0 = \frac{GM}{R^2},
\qquad
g(h) = g_0\,\frac{R^2}{(R + h)^2} \approx g_0 \left( 1 - \frac{2h}{R} \right),
\qquad
g(d) = g_0 \left( 1 - \frac{d}{R} \right)
$$
Für die Erde gelten $M_T = 5{,}97 \cdot 10^{24}\,\mathrm{kg}$, $R_T = 6{,}37 \cdot 10^6\,\mathrm{m}$ und $g_0 = 9{,}81\,\mathrm{m/s^2}$ sowie $GM = g_0 R^2$. Die Höhennäherung setzt voraus, dass $h$ viel kleiner als $R$ ist. Die Tiefenformel gilt für einen homogenen Planeten.
:::

:::formula{#orbita-circolare titolo="Geschwindigkeit und Umlaufzeit auf einer Kreisbahn"}
$$
v = \sqrt{\frac{GM}{r}},
\qquad
T = 2\pi\,\sqrt{\frac{r^3}{GM}},
\qquad
\frac{T^2}{r^3} = \frac{4\pi^2}{GM}
$$
Der Bahnradius $r$ wird vom Planetenzentrum aus gemessen. Die Zentralmasse $M$ ist viel größer als die Satellitenmasse. Die dritte Formel ist das dritte Keplersche Gesetz. Bei Ellipsen ersetzt die große Halbachse den Radius $r$. Für geostationäre Satelliten gilt $r = 4{,}21 \cdot 10^7\,\mathrm{m}$.
:::

:::formula{#energia-di-un-satellite titolo="Energie eines Satelliten auf einer Kreisbahn"}
$$
K = \frac{GMm}{2r},
\qquad
U = -\,\frac{GMm}{r},
\qquad
E = -\,\frac{GMm}{2r}
$$
Die Formeln gelten für Kreisbahnen mit dem Nullpunkt von $U$ im Unendlichen. Der Übergang von der Bahn $r_1$ zur Bahn $r_2 > r_1$ erfordert die Arbeit $\dfrac{GMm}{2}\left(\dfrac{1}{r_1} - \dfrac{1}{r_2}\right)$.
:::

:::formula{#velocita-di-fuga titolo="Fluchtgeschwindigkeit und gebundene Bewegung"}
$$
v_f = \sqrt{\frac{2GM}{R}} = \sqrt{2 g_0 R},
\qquad
r_{\mathrm{max}} = \frac{GMm}{|E|}
$$
Die Fluchtgeschwindigkeit gilt an der Planetenoberfläche mit Radius $R$ ohne Atmosphäre und Rotation. Für $E = \dfrac{1}{2} m v^2 - \dfrac{GMm}{r} < 0$ ist die Bewegung gebunden und der Zentrumsabstand beträgt höchstens $r_{\mathrm{max}}$. Für $E \geq 0$ erreicht der Körper das Unendliche mit Geschwindigkeit $\sqrt{\dfrac{2E}{m}}$.
:::

:::formula{#seconda-legge-di-keplero titolo="Zweites Keplersches Gesetz"}
$$
\frac{dA}{dt} = \frac{|\vec{L}|}{2m} = \text{konstant},
\qquad
r_p v_p = r_a v_a
$$
Die Flächengeschwindigkeit bleibt konstant, da die Gravitation eine Zentralkraft ist und der Drehimpuls um das Kraftzentrum erhalten bleibt. Die zweite Formel verknüpft Abstände und Geschwindigkeiten im Perihel und Aphel, wo die Geschwindigkeit senkrecht zum Radius steht.
:::

:::attenzione
$U = mgh$ gilt nur für kleine Höhen gegenüber dem Planetenradius. Von der Erdoberfläche bis zur Höhe $h = R_T$ benötigt man $\Delta U = GM_T m\left(\dfrac{1}{R_T} - \dfrac{1}{2R_T}\right) = \dfrac{1}{2}\,m g_0 R_T$, also die Hälfte des Wertes $m g_0 R_T$ aus $mgh$.
:::

## Ruhende Fluide

Die hydrostatischen Gesetze werden im Kapitel [Fluidmechanik](/de/fisica-1/fluidi/teoria) hergeleitet.

:::formula{#densita-e-pressione titolo="Dichte, Druck und Einheiten"}
$$
\rho = \frac{m}{V},
\qquad
p = \frac{F_\perp}{A}
$$
$$
1\,\mathrm{atm} = 1{,}013 \cdot 10^5\,\mathrm{Pa} = 760\,\mathrm{mmHg},
\qquad
1\,\mathrm{bar} = 10^5\,\mathrm{Pa}
$$
$F_\perp$ ist die senkrechte Kraftkomponente auf die Fläche mit Inhalt $A$. Für Wasser gilt $\rho = 1{,}00 \cdot 10^3\,\mathrm{kg/m^3}$, für Quecksilber $13{,}6 \cdot 10^3\,\mathrm{kg/m^3}$.
:::

:::formula{#legge-di-stevino titolo="Hydrostatisches Grundgesetz und Relativdruck"}
$$
p_2 = p_1 + \rho g\,(y_1 - y_2),
\qquad
p = p_0 + \rho g h,
\qquad
p - p_0 = \rho g h
$$
Das Fluid ruht und ist inkompressibel. $y$ zeigt nach oben, $h$ ist die Tiefe unter der freien Oberfläche mit Druck $p_0$. Auf gleicher Höhe herrscht im selben Fluid gleicher Druck. Die Differenz $p - p_0$ ist der vom Manometer gemessene Relativdruck. Bei Luft auf der Gegenseite bestimmt er allein die resultierende Wandkraft.
:::

:::formula{#tubo-a-u-e-barometro titolo="U-Rohr und Barometer"}
$$
\rho_1 h_1 = \rho_2 h_2,
\qquad
p_0 = \rho_{\mathrm{Hg}}\, g h
$$
Im U-Rohr mit zwei nicht mischbaren Flüssigkeiten sind $h_1$ und $h_2$ die Säulenhöhen über der Grenzfläche. Im Torricelli-Barometer ist $h$ die Höhe der Quecksilbersäule über dem Flüssigkeitsspiegel im Gefäß, auf Meereshöhe etwa $760\,\mathrm{mm}$.
:::

:::formula{#forza-su-una-parete titolo="Kraft auf eine senkrechte Wand"}
$$
F = \frac{1}{2}\,\rho g w H^2
$$
Die rechteckige Wand der Breite $w$ ist bis zur Höhe $H$ benetzt. Auf der Gegenseite befindet sich Luft. Man integriert den Relativdruck $\rho g z$ über waagerechte Streifen in der Tiefe $z$.
:::

:::formula{#torchio-idraulico titolo="Pascalsches Prinzip und hydraulische Presse"}
$$
F_2 = \frac{A_2}{A_1}\, F_1,
\qquad
s_2 = \frac{A_1}{A_2}\, s_1
$$
Die Flüssigkeit ist inkompressibel. Die praktisch masselosen Kolben liegen auf gleicher Höhe. Die Kraft wird mit dem Flächenverhältnis multipliziert und der Weg durch dasselbe Verhältnis geteilt. Daher gilt $F_1 s_1 = F_2 s_2$.
:::

:::formula{#principio-di-archimede titolo="Archimedisches Prinzip und scheinbares Gewicht"}
$$
S = \rho_f\, V_{\mathrm{imm}}\, g,
\qquad
P_{\mathrm{app}} = P - S = (\rho_c - \rho_f)\, V g
$$
Die Auftriebskraft $S$ zeigt senkrecht nach oben. Dabei ist $\rho_f$ die Fluiddichte und $V_{\mathrm{imm}}$ das eingetauchte Volumen. Aus dem scheinbaren Gewicht eines vollständig eingetauchten homogenen Körpers der Dichte $\rho_c$ folgt $\dfrac{\rho_c}{\rho_f} = \dfrac{P}{P - P_{\mathrm{app}}}$.
:::

:::formula{#condizione-di-galleggiamento titolo="Schwimmen"}
$$
\frac{V_{\mathrm{imm}}}{V} = \frac{\rho_c}{\rho_f}
$$
Für einen schwimmenden homogenen Körper gilt $\rho_c < \rho_f$. Luftkräfte werden vernachlässigt. Bei $\rho_c = \rho_f$ schwebt der Körper in jeder Tiefe, bei $\rho_c > \rho_f$ sinkt er.
:::

## Strömende Fluide

Das Kapitel [Fluidmechanik](/de/fisica-1/fluidi/teoria) behandelt auch die Strömungsmechanik, die Bernoulli-Gleichung und ihre Anwendungen.

:::formula{#equazione-di-continuita titolo="Volumenstrom und Kontinuitätsgleichung"}
$$
Q = \frac{dV}{dt} = A v,
\qquad
A_1 v_1 = A_2 v_2
$$
Die Geschwindigkeit ist über den Querschnitt $A$ gleichmäßig verteilt. Die Kontinuitätsgleichung gilt für stationäre inkompressible Strömung. Halbiert sich der Durchmesser eines Kreisrohrs, vervierfacht sich die Geschwindigkeit.
:::

:::formula{#teorema-di-bernoulli titolo="Bernoulli-Gleichung"}
$$
p_1 + \frac{1}{2}\rho v_1^2 + \rho g y_1 = p_2 + \frac{1}{2}\rho v_2^2 + \rho g y_2
$$
Die Gleichung gilt bei stationärer Strömung eines **idealen Fluids** ohne Kompressibilität und Viskosität für zwei Querschnitte desselben Rohrs oder zwei Punkte derselben Stromlinie. Mit $v_1 = v_2 = 0$ ergibt sich das hydrostatische Grundgesetz.
:::

:::formula{#teorema-di-torricelli titolo="Ausflussgesetz von Torricelli"}
$$
v = \sqrt{2 g h},
\qquad
Q = a\sqrt{2gh}
$$
Im offenen Behälter ist die Öffnungsfläche $a$ viel kleiner als die freie Oberfläche. Die Öffnung liegt in der Tiefe $h$. Die Flüssigkeit ist ideal. Der austretende Strahl folgt einer Wurfparabel.
:::

:::formula{#tubo-di-venturi titolo="Venturi-Rohr"}
$$
v_1 = \sqrt{\frac{2\,\Delta p}{\rho\left( \dfrac{A_1^2}{A_2^2} - 1 \right)}},
\qquad
\Delta p = \rho g\, \Delta h
$$
Ein ideales Fluid durchströmt ein waagerechtes Rohr mit Querschnitt $A_1$ und Engstelle $A_2 < A_1$. Es gilt $\Delta p = p_1 - p_2$. Die zweite Formel nutzt zwei senkrechte offene Steigrohre mit derselben Flüssigkeit und dem Höhenunterschied $\Delta h$.
:::

:::formula{#viscosita-e-poiseuille titolo="Viskosität, Hagen-Poiseuille-Gesetz und Reynolds-Zahl"}
$$
F = \eta\, A\, \frac{v}{d},
\qquad
Q = \frac{\pi R^4\, \Delta p}{8\, \eta L},
\qquad
\mathrm{Re} = \frac{\rho\, v D}{\eta}
$$
Die Formeln gelten für Newtonsche Fluide mit $\eta$ in $\mathrm{Pa\cdot s}$. Das Hagen-Poiseuille-Gesetz gilt im waagerechten Kreisrohr mit Radius $R$ und Länge $L$ bei stationärer laminarer Strömung, also für $\mathrm{Re}$ unter etwa $2000$.
:::

## Temperatur, Wärme und Kalorimetrie

Definitionen und empirische Gesetze stehen im Kapitel [Temperatur, Wärme und erster Hauptsatz der Thermodynamik](/de/fisica-1/primo-principio/teoria).

:::formula{#scale-termometriche titolo="Temperaturskalen"}
$$
T = t_C + 273{,}15,
\qquad
t_F = \frac{9}{5}\,t_C + 32,
\qquad
\Delta T = \Delta t_C
$$
$T$ steht in Kelvin, $t_C$ in Grad Celsius und $t_F$ in Grad Fahrenheit. In Formeln mit $T$ wie der Gasgleichung verwendet man Kelvin. Für Temperaturdifferenzen $\Delta T$ ergeben Kelvin und Grad Celsius denselben Zahlenwert.
:::

:::formula{#dilatazione-termica titolo="Wärmeausdehnung"}
$$
\Delta L = \alpha\, L_0\, \Delta T,
\qquad
\Delta S = 2\alpha\, S_0\, \Delta T,
\qquad
\Delta V = \beta\, V_0\, \Delta T, \quad \beta = 3\alpha
$$
Die Formeln gelten für kleine Temperaturänderungen und homogene isotrope Festkörper. Ein Loch dehnt sich wie das umgebende Material aus. Erwärmt man ein randvolles Gefäß samt Flüssigkeit, läuft das Volumen $(\beta_{\ell} - 3\alpha_r)\,V_0\,\Delta T$ über.
:::

:::formula{#calore-specifico titolo="Wärmekapazität und spezifische Wärmekapazität"}
$$
C = \frac{Q}{\Delta T},
\qquad
Q = m\,c\,\Delta T,
\qquad
Q = m \int_{T_i}^{T_f} c(T)\, dT
$$
$Q$ ist die aufgenommene Wärme, positiv bei Erwärmung ohne Phasenwechsel. Die zweite Formel setzt konstantes $c$ voraus. Für Wasser gilt $c_a = 4186\,\mathrm{J/(kg\cdot K)}$.
:::

:::formula{#temperatura-di-equilibrio titolo="Gleichgewichtstemperatur"}
$$
\sum_i Q_i = 0,
\qquad
T_e = \frac{m_1 c_1 T_1 + m_2 c_2 T_2}{m_1 c_1 + m_2 c_2}
$$
Das System ist wärmeisoliert. Die Größen $Q_i$ sind die von den einzelnen Körpern aufgenommenen Wärmemengen. Die zweite Formel gilt für zwei Körper ohne Phasenwechsel. Ein reales Kalorimeter berücksichtigt man als Wassermasse entsprechend seinem Wasserwert $m_e$.
:::

:::formula{#calore-latente titolo="Latente Wärme"}
$$
Q = \pm\, m\,\lambda
$$
$$
\lambda_f = 3{,}33 \cdot 10^5\,\mathrm{J/kg},
\qquad
\lambda_v = 2{,}26 \cdot 10^6\,\mathrm{J/kg}
$$
Das Vorzeichen ist positiv beim Schmelzen und Verdampfen, negativ beim Erstarren und Kondensieren. Bei konstantem Druck bleibt die Temperatur während des Phasenwechsels konstant. Die Werte gelten für Wasser bei $1\,\mathrm{atm}$. Prüfe bei Wärmebilanzen zuerst, ob die verfügbare Wärme zum vollständigen Schmelzen ausreicht.
:::

:::formula{#propagazione-del-calore titolo="Wärmeleitung und Wärmestrahlung"}
$$
P = \frac{Q}{\Delta t} = k\,A\,\frac{T_1 - T_2}{d},
\qquad
P = e\,\sigma\,A\,T^4
$$
Das Fouriersche Gesetz gilt stationär für eine ebene Wand mit Dicke $d$ und Fläche $A$. Die Wärmeleitfähigkeit $k$ wird in $\mathrm{W/(m\cdot K)}$ angegeben. Das Stefan-Boltzmann-Gesetz liefert die Strahlungsleistung bei absoluter Temperatur $T$ mit $\sigma = 5{,}67 \cdot 10^{-8}\,\mathrm{W/(m^2\cdot K^4)}$ und Emissionsgrad $0 \leq e \leq 1$.
:::

## Ideales Gas und erster Hauptsatz der Thermodynamik

Der erste Hauptsatz und die Zustandsänderungen idealer Gase stehen im Kapitel [Temperatur, Wärme und erster Hauptsatz der Thermodynamik](/de/fisica-1/primo-principio/teoria).

:::formula{#equazione-di-stato titolo="Zustandsgleichung des idealen Gases"}
$$
pV = nRT,
\qquad
pV = N k_B T,
\qquad
n = \frac{m}{M}
$$
$$
R = 8{,}314\,\mathrm{J/(mol\cdot K)},
\qquad
N_A = 6{,}022 \cdot 10^{23}\,\mathrm{mol^{-1}},
\qquad
k_B = \frac{R}{N_A} = 1{,}38 \cdot 10^{-23}\,\mathrm{J/K}
$$
Die Gleichung gilt im Gleichgewicht mit $p$ in Pascal, $V$ in Kubikmetern und $T$ in Kelvin. $M$ ist die molare Masse. Bei $0\,^\circ\mathrm{C}$ und $1\,\mathrm{atm}$ nimmt ein Mol das Volumen $22{,}4\,\mathrm{L}$ ein.
:::

:::formula{#leggi-dei-gas titolo="Gesetze von Boyle-Mariotte und Gay-Lussac"}
$$
pV = \text{konstant},
\qquad
\frac{V}{T} = \text{konstant},
\qquad
\frac{p}{T} = \text{konstant}
$$
Für eine feste Menge idealen Gases gelten die drei Gesetze jeweils bei konstanter Temperatur, konstantem Druck bzw. konstantem Volumen. Für zwei Zustände schreibt man $\dfrac{p_1 V_1}{T_1} = \dfrac{p_2 V_2}{T_2}$.
:::

:::attenzione
In der Zustandsgleichung und den Gesetzen von Gay-Lussac steht die Temperatur in Kelvin. Eine Erwärmung bei konstantem Volumen von $27\,^\circ\mathrm{C}$ auf $54\,^\circ\mathrm{C}$ entspricht einem Anstieg von $300\,\mathrm{K}$ auf $327\,\mathrm{K}$. Der Druck steigt also um rund $9\%$ und verdoppelt sich keineswegs.
:::

:::formula{#lavoro-termodinamico titolo="Thermodynamische Arbeit"}
$$
L = \int_{V_i}^{V_f} p\, dV,
\qquad
L = p\,(V_f - V_i) \ \text{ bei konstantem Druck}
$$
$L$ ist die vom System bei einer quasistatischen Zustandsänderung verrichtete Arbeit. Bei Expansion ist sie positiv. In der $(V, p)$-Ebene entspricht sie der Fläche unter der Prozesskurve mit dem Vorzeichen von $dV$.
:::

:::formula{#primo-principio titolo="Erster Hauptsatz der Thermodynamik"}
$$
\Delta U = Q - L,
\qquad
dU = \delta Q - \delta L
$$
$Q$ ist die vom System *aufgenommene* Wärme und $L$ die vom System *verrichtete* Arbeit zwischen zwei Gleichgewichtszuständen eines geschlossenen Systems. $U$ ist eine Zustandsgröße, $Q$ und $L$ sind wegabhängig. Adiabatisch gilt $\Delta U = -L$, bei konstantem Volumen $\Delta U = Q$, im Kreisprozess $Q = L$.
:::

:::formula{#energia-interna-e-calori-molari titolo="Innere Energie und molare Wärmekapazitäten des idealen Gases"}
$$
\Delta U = n\,c_V\,(T_f - T_i),
\qquad
c_p - c_V = R,
\qquad
\gamma = \frac{c_p}{c_V}
$$
$$
\text{einatomig: } c_V = \frac{3}{2}R, \ \gamma = \frac{5}{3};
\qquad
\text{zweiatomig: } c_V = \frac{5}{2}R, \ \gamma = \frac{7}{5}
$$
Die innere Energie des idealen Gases hängt nur von der Temperatur ab. Die erste Formel gilt daher für *jede* Zustandsänderung, auch bei veränderlichem Volumen. Die Werte für zweiatomige Gase gelten bei Raumtemperatur.
:::

:::formula{#trasformazione-isocora-isobara titolo="Isochore und isobare Zustandsänderung"}
$$
\text{isochor:} \quad \frac{p}{T} = \text{konstant}, \qquad L = 0, \qquad Q = n\,c_V\,\Delta T
$$
$$
\text{isobar:} \quad \frac{V}{T} = \text{konstant}, \qquad L = p\,\Delta V = nR\,\Delta T, \qquad Q = n\,c_p\,\Delta T
$$
Die Formeln gelten für $n$ Mol eines idealen Gases bei quasistatischen Prozessen. In beiden Fällen gilt $\Delta U = n\,c_V\,\Delta T$.
:::

:::formula{#trasformazione-isoterma titolo="Isotherme Zustandsänderung"}
$$
pV = \text{konstant},
\qquad
\Delta U = 0,
\qquad
Q = L = nRT \ln\frac{V_f}{V_i} = nRT \ln\frac{p_i}{p_f}
$$
Bei quasistatischer isothermer Zustandsänderung eines idealen Gases mit Temperatur $T$ nimmt das Gas bei Expansion Wärme auf und gibt sie bei Kompression ab.
:::

:::formula{#trasformazione-adiabatica titolo="Adiabatische Zustandsänderung"}
$$
pV^{\gamma} = \text{konstant},
\qquad
TV^{\gamma - 1} = \text{konstant},
\qquad
T p^{\frac{1 - \gamma}{\gamma}} = \text{konstant}
$$
$$
Q = 0,
\qquad
L = -\Delta U = n\,c_V\,(T_i - T_f) = \frac{p_i V_i - p_f V_f}{\gamma - 1}
$$
Die erste Zeile gilt für eine quasistatische, reversible Adiabate eines idealen Gases. Auch bei irreversiblen adiabatischen Prozessen gelten $Q = 0$ und $L = n\,c_V\,(T_i - T_f)$. Bei Expansion gegen konstanten Außendruck $p_e$ gilt $L = p_e\,(V_f - V_i)$.
:::

:::formula{#cicli-termodinamici titolo="Thermodynamische Kreisprozesse"}
$$
\Delta U = 0,
\qquad
Q_{\mathrm{tot}} = L_{\mathrm{tot}},
\qquad
L_{\mathrm{rett}} = (p_2 - p_1)(V_2 - V_1)
$$
Im quasistatischen Kreisprozess ist $|L_{\mathrm{tot}}|$ der eingeschlossene Flächeninhalt in der $(V, p)$-Ebene. Dabei ist $L_{\mathrm{tot}}$ im Uhrzeigersinn positiv und gegen den Uhrzeigersinn negativ. Die dritte Formel gilt für einen rechteckigen Zyklus mit zwei Isobaren und zwei Isochoren im Uhrzeigersinn. Die Wärme der einzelnen Abschnitte folgt aus $Q = \Delta U + L$.
:::

## Zweiter Hauptsatz, Wärmekraftmaschinen und Entropie

Aussagen und Beweise findest du im Kapitel [Zweiter Hauptsatz, Wärmekraftmaschinen und Entropie](/de/fisica-1/secondo-principio/teoria).

:::formula{#macchina-termica titolo="Wärmekraftmaschine und Wirkungsgrad"}
$$
L = Q_{\mathrm{ass}} - Q_{\mathrm{ced}},
\qquad
\eta = \frac{L}{Q_{\mathrm{ass}}} = 1 - \frac{Q_{\mathrm{ced}}}{Q_{\mathrm{ass}}}
$$
$$
L = Q_1 + Q_2,
\qquad
\eta = 1 + \frac{Q_2}{Q_1} = 1 - \frac{|Q_2|}{Q_1}
$$
$Q_{\mathrm{ass}}$ und $Q_{\mathrm{ced}}$ sind positiv und beziehen sich auf einen Zyklus. In der zweiten Zeile arbeitet die Maschine zwischen zwei Reservoiren mit $T_1 > T_2$. Die Wärmemengen $Q_1 > 0$ und $Q_2 < 0$ tragen die Vorzeichen gemäß dem ersten Hauptsatz.
:::

:::formula{#frigorifero-e-pompa-di-calore titolo="Kältemaschine und Wärmepumpe"}
$$
|Q_1| = Q_2 + |L|,
\qquad
\varepsilon = \frac{Q_2}{|L|},
\qquad
\varepsilon_{\mathrm{pc}} = \frac{|Q_1|}{|L|} = \varepsilon + 1
$$
Pro Zyklus nimmt die Maschine $Q_2 > 0$ aus dem kalten Reservoir auf, gibt $|Q_1|$ an das warme Reservoir ab und erhält die Arbeit $|L|$. Die Leistungszahlen können größer als $1$ sein.
:::

:::formula{#rendimento-di-carnot titolo="Carnot-Prozess"}
$$
\frac{Q_2}{Q_1} = -\frac{T_2}{T_1},
\qquad
\eta_C = 1 - \frac{T_2}{T_1}
$$
$$
\varepsilon_C = \frac{T_2}{T_1 - T_2},
\qquad
\varepsilon_{\mathrm{pc},C} = \frac{T_1}{T_1 - T_2}
$$
Der reversible Kreisprozess tauscht Wärme mit genau zwei Reservoiren bei Temperaturen $T_1 > T_2$ in Kelvin aus. Für ein ideales Gas betragen die Wärmemengen auf den Isothermen $Q_1 = nRT_1 \ln\dfrac{V_B}{V_A}$ und $Q_2 = -\,nRT_2 \ln\dfrac{V_C}{V_D}$ mit $\dfrac{V_B}{V_A} = \dfrac{V_C}{V_D}$.
:::

:::formula{#teorema-di-carnot titolo="Satz von Carnot und Maschinenbilanz"}
$$
\eta \leq 1 - \frac{T_2}{T_1},
\qquad
\frac{Q_1}{T_1} + \frac{Q_2}{T_2} \leq 0
$$
Die Ungleichungen gelten für jede Maschine zwischen zwei Reservoiren mit $T_1 > T_2$. Gleichheit gilt *nur* bei reversiblen Maschinen. Ein Verstoß widerspricht dem zweiten Hauptsatz und schließt die Existenz einer solchen Maschine aus.
:::

:::attenzione
Für den Carnot-Wirkungsgrad verwendet man Kelvin. Zwischen $500\,^\circ\mathrm{C}$ und $20\,^\circ\mathrm{C}$ gilt $\eta_C = 1 - \dfrac{293{,}15}{773{,}15} \approx 0{,}62$, während das Verhältnis der Celsiuswerte $1 - \dfrac{20}{500} = 0{,}96$ ergäbe.
:::

:::formula{#disuguaglianza-di-clausius titolo="Clausius-Ungleichung"}
$$
\sum_{i=1}^{n} \frac{Q_i}{T_i} \leq 0,
\qquad
\oint \frac{\delta Q}{T} \leq 0
$$
Das System durchläuft einen Zyklus. $Q_i$ ist die aufgenommene Wärme aus dem Reservoir der Temperatur $T_i$. Dabei ist $T$ die Temperatur des Reservoirs, das $\delta Q$ liefert. Für reversible Zyklen gilt Gleichheit.
:::

:::formula{#entropia titolo="Entropie"}
$$
S(B) - S(A) = \int_A^B \left( \frac{\delta Q}{T} \right)_{\mathrm{rev}},
\qquad
S(B) - S(A) \geq \int_A^B \frac{\delta Q}{T}
$$
Das Integral der Definition verläuft auf einem beliebigen reversiblen Weg von $A$ nach $B$. Auch bei irreversiblen Prozessen berechnet man $\Delta S$ entlang eines reversiblen Wegs zwischen denselben Zuständen. Die Ungleichung gilt für beliebige Prozesse mit den Reservoirtemperaturen $T$. Bei reversiblen Prozessen entspricht $Q = \displaystyle\int T\, dS$ der Fläche unter der Kurve in der $(S, T)$-Ebene.
:::

:::formula{#entropia-del-gas-perfetto titolo="Entropieänderung des idealen Gases"}
$$
\Delta S = n c_V \ln\frac{T_B}{T_A} + nR \ln\frac{V_B}{V_A} = n c_p \ln\frac{T_B}{T_A} - nR \ln\frac{p_B}{p_A}
$$
Die Formel gilt zwischen zwei Gleichgewichtszuständen auch für irreversible Prozesse, da $S$ eine Zustandsgröße ist. Bei freier Expansion von $n$ Mol auf das doppelte Volumen gilt $\Delta S = nR\ln 2$, obwohl $Q = 0$.
:::

:::formula{#entropia-casi-particolari titolo="Entropie bei Zustandsänderungen des idealen Gases"}
$$
\begin{aligned}
&\text{isotherm:} && \Delta S = nR \ln\frac{V_B}{V_A} = \frac{Q}{T} \\[4pt]
&\text{isochor:} && \Delta S = n c_V \ln\frac{T_B}{T_A} \\[4pt]
&\text{isobar:} && \Delta S = n c_p \ln\frac{T_B}{T_A} \\[4pt]
&\text{reversibel adiabatisch:} && \Delta S = 0
\end{aligned}
$$
Die Formeln folgen aus der Entropieänderung des idealen Gases. Die isotherme Gleichung $\Delta S = \dfrac{Q}{T}$ setzt einen reversiblen Prozess voraus.
:::

:::formula{#entropia-di-corpi-e-serbatoi titolo="Entropie von Reservoiren und Körpern sowie bei Phasenwechseln"}
$$
\Delta S_{\mathrm{serb}} = \frac{Q}{T},
\qquad
\Delta S_{\mathrm{corpo}} = m c \ln\frac{T_B}{T_A},
\qquad
\Delta S = \pm\,\frac{m \lambda}{T}
$$
$Q$ ist die vom Reservoir bei konstanter Temperatur $T$ aufgenommene Wärme. Die zweite Formel gilt bei konstanter spezifischer Wärmekapazität $c$ für eine Temperaturänderung von $T_A$ auf $T_B$. Die dritte gilt bei einem Phasenwechsel bei $T$ mit positivem Vorzeichen für Schmelzen und Verdampfen.
:::

:::formula{#aumento-dell-entropia titolo="Prinzip der Entropiezunahme"}
$$
\Delta S_{\mathrm{u}} = \sum \Delta S \geq 0
$$
Die Ungleichung gilt für isolierte Systeme, insbesondere für die Gesamtheit aus System und allen beteiligten Reservoiren und Körpern. Gleichheit gilt *nur* für reversible Prozesse. Fließt die Wärme $Q$ von einem Reservoir $T_1$ zu einem Reservoir $T_2 < T_1$, gilt $\Delta S_{\mathrm{u}} = Q\left(\dfrac{1}{T_2} - \dfrac{1}{T_1}\right) > 0$.
:::

:::formula{#lavoro-perso titolo="Entropie und verlorene Arbeit"}
$$
\Delta S_{\mathrm{u}} = -\frac{Q_1}{T_1} - \frac{Q_2}{T_2},
\qquad
L_{\mathrm{rev}} - L = T_2\, \Delta S_{\mathrm{u}}
$$
Pro Zyklus nimmt der Motor $Q_1 > 0$ aus dem Reservoir $T_1$ auf und tauscht $Q_2 < 0$ mit dem Reservoir $T_2$ aus. Die Entropie des Arbeitsfluids bleibt über den Zyklus unverändert. $L_{\mathrm{rev}} = Q_1\left(1 - \dfrac{T_2}{T_1}\right)$ ist die Arbeit einer reversiblen Maschine, die dieselbe Wärmemenge $Q_1$ aufnimmt.
:::
