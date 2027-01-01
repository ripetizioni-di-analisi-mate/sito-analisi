---
titolo: "Drehbewegungen, Drehimpuls und Rollen"
sommario: "Kinematik und Dynamik der Drehbewegung, Arbeit, Drehimpulserhaltung und Rollen ohne Gleiten."
---

## Kinematik der Drehbewegung

:::definizione{#cinematica-angolare titolo="Winkelgeschwindigkeit und Winkelbeschleunigung"}
Ein Körper dreht sich um eine feste Gerade, die **Drehachse**, wie ein Rad um seine Achse. Blickt man von einem Ende der Achse auf den Körper, legt man fest, welcher der beiden Drehsinne positiv ist. Meist wählt man die Drehung gegen den Uhrzeigersinn als positiv. Ein in positiver Richtung durchlaufener Winkel hat das Vorzeichen $+$, ein in der Gegenrichtung durchlaufener Winkel das Vorzeichen $-$.

Der Winkel $\theta$ (s. "Theta") wird in **radians** gemessen. Ein Winkel von $1\,\mathrm{rad}$ unterlässt einen Bogen so lang wie der Radius, und eine komplette Drehung beträgt $2\pi\simeq6{,}28\,\mathrm{rad}$. Auf einem Kreis mit Radius $R$ subtendiert der Winkel $\Delta\theta$ einen Bogen von der Länge $R\Delta\theta$ (der Buchstabe $\Delta$, delta, bezeichnet eine Änderung). Der Bogen hat das Vorzeichen des Winkels, so dass er eine signierte Länge genannt wird. Um mehrere Umdrehungen zu zählen, kann $\theta$ über $2\pi$ hinaus wachsen, so dass nach drei Umdrehungen $\theta$ $6\pi$ ist. Eine Geschwindigkeit in Umdrehungen pro Minute wird in Radiant pro Sekunde umgewandelt, indem sie mit $2\pi$ multipliziert und durch $60$ geteilt wird: Zum Beispiel sind $120$ Umdrehungen pro Minute $2$ Umdrehungen pro Sekunde, das heißt $4\pi\,\mathrm{rad/s}$.

Die **Winkelgeschwindigkeit** $\omega$ (Omega) ist der Winkel, der durch die Zeit geteilt wird, $\omega=\dfrac{\Delta\theta}{\Delta t}$, und wird in $\mathrm{rad/s}$ gemessen. Die **Winkelbeschleunigung** $\alpha$ (alpha) ist die Änderung der Winkelgeschwindigkeit geteilt durch die Zeit, $\alpha=\dfrac{\Delta\omega}{\Delta t}$, und wird in $\mathrm{rad/s^2}$ gemessen. Beide haben ein Zeichen, und $\omega>0$ zeigt eine Rotation im positiven Richtungssinn an. Wenn $\alpha$ über ein Intervall von $t$ konstant ist, mit anfänglicher Winkelgeschwindigkeit $\omega_0$ und Anfangswinkel $\theta_0$,
$$
\omega=\omega_0+\alpha t,\qquad
\theta-\theta_0=\omega_0t+\frac12\alpha t^2.
$$
Dies sind die Gesetze der gleichmäßig beschleunigten Geradenbewegung, mit $\theta$ an Stelle der Position, $\omega$ an Stelle der Geschwindigkeit und $\alpha$ an Stelle der Beschleunigung.

In der zweiten Formel ist der Begriff $\omega_0t$ der Winkel, den der Körper fegen würde, wenn er immer bei $\omega_0$ gedreht würde, und der Begriff $\dfrac12\alpha t^2$ der zusätzliche Winkel aufgrund der Beschleunigung. Das gleiche Ergebnis ist die Fläche unter dem $\omega$-$t$ Graphen. Das Diagramm ist ein Segment, so dass die Region darunter ein Trapez mit parallelen Seiten $\omega_0$ und $\omega$ und Höhe $t$ ist, mit Fläche $\dfrac{\omega_0+\omega}{2}\,t$. Der Bereich ist signiert, d.h. die Teile über der Zeitachse zählen mit Zeichen $+$ und die unteren mit Zeichen $-$. Wenn $\omega$ Null kreuzt, gibt die signierte Summe der beiden Teile den Nettowinkel an, das heißt die endgültige Position relativ zum Anfangswinkel. Um den gesamten gefegten Winkel zu berechnen, werden stattdessen die Größen (nicht signierte Werte) der Bereiche hinzugefügt.

Ein **steifer Körper** ist ein Körper, der sich nicht verformt, also dreht sich alle seine Punkte gleichzeitig um den gleichen Winkel und haben die gleichen $\omega$ und $\alpha$. Ein Punkt im Abstand $R$ von der Achse bewegt sich jedoch auf einem Kreis mit Radius $R$, so dass Punkte in verschiedenen Entfernungen von der Achse Geschwindigkeiten unterschiedlicher Größe haben. Die Geschwindigkeit des Punktes ist tangential zum Kreis (Tangentialgeschwindigkeit) und hat eine Helligkeit $v=|\omega|R$. Die Beschleunigung des Punktes hat zwei Komponenten.

- Die tangentiale Komponente hat den Betrag $a_t=|\alpha|R$ und ändert die Geschwindigkeit.
- Die radiale Komponente weist auf das Zentrum hin, hat den Betrag $\omega^2R$ und ändert die Geschwindigkeitsrichtung. Es ist die Zentripetalbeschleunigung der Kreisbewegung.

Selbst wenn $\omega$ konstant ist und somit $a_t=0$ ist, hat der Punkt eine radiale Beschleunigung, weil sich die Richtung seiner Geschwindigkeit kontinuierlich ändert.
:::

:::esempio{titolo="Beschleunigungen an einem Punkt der Scheibe"}
Betrachtet man die Scheibe von einem Ende der Achse, wird anticlockwise als positiv gewählt. Der Punkt am rechten Rand, $R=0{,}35\,\mathrm m$ vom Zentrum entfernt, gilt als Punkt, wenn $\omega=-6\,\mathrm{rad/s}$. Das Minuszeichen zeigt eine Drehung im Uhrzeigersinn an, so dass der Punkt auf der rechten Kante mit Geschwindigkeit nach unten bewegt
$$
v=|\omega|R=6\cdot0{,}35=2{,}1\,\mathrm{m/s}.
$$
Im gleichen Augenblick $\alpha=+4\,\mathrm{rad/s^2}$. Die Tangentialbeschleunigung beträgt $a_t=4\cdot0{,}35=1{,}4\,\mathrm{m/s^2}$ und da $\alpha$ antihistorisch ist, ist sie auf der rechten Seite nach oben gerichtet. In diesem Moment sinkt die Geschwindigkeit, weil die tangentiale Komponente der Geschwindigkeit entgegengesetzt ist. Die Radialbeschleunigung beträgt $\omega^2R=36\cdot0{,}35=12{,}6\,\mathrm{m/s^2}$ und ist in Richtung Zentrum $O$ gerichtet.

::grafico{assi=0 uguale=1 curve="2*cos(t),2*sin(t),0,6.283185" linee="0,0 2,0" vettori="2,0,2,-1.45,v;2,0,2,1.05,a_t;2,0,.48,0,a_r" punti="0,0,pieno,O;2,0,pieno" xmin=-2.35 xmax=2.85 ymin=-2.35 ymax=2.35 titolo="Am rechten Rand sind Geschwindigkeit und Tangentialbeschleunigung entgegengesetzt gerichtet. Die Pfeile zeigen die Richtungen."}
:::

:::esempio{titolo="Stillstand und Richtungsumkehr"}
Eine Scheibe hat $\omega_0=4\,\mathrm{rad/s}$ und $\alpha=-2\,\mathrm{rad/s^2}$. Nach $3\,\mathrm s$ ist die Winkelgeschwindigkeit
$$
\omega=4+(-2)\cdot3=-2\,\mathrm{rad/s}.
$$
Die Scheibe stoppt, wenn $4-2t=0$, das heißt bei $t=2\,\mathrm s$, und dreht sich dann in entgegengesetzter Richtung. Der Graph kreuzt die Zeitachse bei $2\,\mathrm s$ und bildet zwei Dreiecke.

- Von $0$ bis $2\,\mathrm s$ liegt das Dreieck über der Achse und beträgt $\dfrac12\cdot2\cdot4=4\,\mathrm{rad}$.
- Von $2$ bis $3\,\mathrm s$ liegt das Dreieck unterhalb der Achse und beträgt $-\dfrac12\cdot1\cdot2=-1\,\mathrm{rad}$.

Der Nettowinkel ist $4-1=3\,\mathrm{rad}$, während die Größe des gefegten Winkels $4+1=5\,\mathrm{rad}$ beträgt.

::grafico{linee="0,4 3,-2" area="4-2*x;0;0;2|4-2*x;0;2;3" punti="2,0,pieno" xmin=0 xmax=3.6 ymin=-3 ymax=5 nomi="t (s),ω (rad/s)" titolo="Die Flächen oberhalb und unterhalb der Achse haben entgegengesetzte Vorzeichen"}
:::

:::esempio{titolo="Von Sensordaten zur Beschleunigung"}
Ein Sensor erkennt die Winkel $0{,}20$, $0{,}68$ und $1{,}28\,\mathrm{rad}$ bei $0$, $0{,}20$ und $0{,}40\,\mathrm s$. In beiden Intervallen wächst der Winkel um $0{,}68-0{,}20=0{,}48\,\mathrm{rad}$ und $1{,}28-0{,}68=0{,}60\,\mathrm{rad}$. Die durchschnittlichen Geschwindigkeiten sind daher
$$
\frac{0{,}48}{0{,}20}=2{,}40\,\mathrm{rad/s},\qquad \frac{0{,}60}{0{,}20}=3{,}00\,\mathrm{rad/s}.
$$
Bei konstanter Winkelbeschleunigung von $\omega$ wächst sie gleichmäßig, so dass jeder Mittelwert die mittlere Geschwindigkeit des eigenen Bereichs, d. h. $0{,}10\,\mathrm s$ und $0{,}30\,\mathrm s$, ist.

Die beiden Zentralen sind durch $0{,}20\,\mathrm s$ getrennt, also $\alpha=\dfrac{3{,}00-2{,}40}{0{,}20}=3{,}0\,\mathrm{rad/s^2}$. Wenn man den ersten Durchschnitt zurück auf $0{,}10\,\mathrm s$ zurückbringt, bis zum Moment $0$, erhält man $\omega_0=2{,}40-3{,}0\cdot0{,}10=2{,}10\,\mathrm{rad/s}$. Eine vierte Messwert würde zeigen, ob die Beschleunigung wirklich konstant ist. Einige Sensoren melden den Winkel immer innerhalb einer Drehung, d.h. sie starten nach $2\pi$ von Null neu. In diesem Fall, bevor die Unterschiede, $2\pi$ wird für jede abgeschlossene Umdrehung hinzugefügt.
:::

## Massenträgheitsmoment

:::definizione{#inerzia-rotazione titolo="Abstand der Masse von der Achse"}
Die **Trägheitsmoment** einer Menge von Punktmassen um eine Achse ist die Summe der Produkte jeder Masse und das Quadrat seines Abstands von der Achse,
$$
I=\sum_i m_ir_i^2=m_1r_1^2+m_2r_2^2+\ldots
$$
Das Symbol $\sum$ (Hauptsigma) bezeichnet die Summe über alle Massen, nummeriert durch den Index $i$. Der Abstand $r_i$ wird entlang des senkrechten Winkels vom Punkt zur Achse gemessen. Das Trägheitsmoment wird in $\mathrm{kg\cdot m^2}$ gemessen. Eine Masse auf der Achse hat $r_i=0$ und trägt zu Null bei. Da die Entfernung quadratisch erscheint, bewegt sich eine Masse auf das Doppelte der Entfernung vervierfacht seinen Beitrag. Ein verlängerter Körper wird in immer kleinere Masseteile unterteilt, jede fast point-like, und die gleiche Summe wird auf sie angewendet.

Ein **gleichartiger Körper** hat die gleichmäßig verteilte Masse. Für die Masse $m$ und den Radius $R$ ergibt sich aus der Berechnung folgende Werte:

- Ein dünner Ring, um die Mittelachse senkrecht zu seiner Ebene, hat $I=mR^2$.
- Eine einheitliche Kreisscheibe, etwa die gleiche Achse, hat $I=\dfrac12mR^2$.
- Eine einheitliche feste Kugel, etwa einen Durchmesser, hat $I=\dfrac25mR^2$.

Die Formeln beschreiben verschiedene Massenverteilungen. Im Ring liegt die ganze Masse in der Entfernung $R$, während in der Scheibe und in der Kugel ein Teil der Masse näher an der Achse liegt. Für eine Einrichtung aus mehreren Teilen werden die Trägheitsmomente der Teile um dieselbe Achse hinzugefügt.

Das **Schwerpunkt** (CM) ist der Punkt, dessen Koordinaten das Mittel der Koordinaten der Massen sind, jede gewichtet durch seine eigene Masse; in einem einheitlichen, symmetrischen Körper fällt es mit dem geometrischen Zentrum zusammen. Wenn $I_{CM}$ das Trägheitsmoment um eine Achse durch den Mittelpunkt der Masse ist, dann gibt etwa eine Achse parallel zu ihr im Abstand $d$ das **parallel-Achsen-Theorem** $I=I_{CM}+md^2$ an.
:::

:::osservazione{titolo="Achsenwahl und Massenverteilung"}
Das Verhältnis $b=\dfrac{I_{CM}}{mR^2}$ ist dimensionslos, das ist eine reine Zahl, denn Zähler und Nenner werden beide in $\mathrm{kg\cdot m^2}$ gemessen. Für die in der Tabelle aufgeführten Körper ist $R$ der äußere Radius und $I_{CM}$ bezieht sich auf die angegebene Achse. Der Koeffizient $b$ sagt, welcher Bruchteil von $mR^2$ das Trägheitsmoment ist, also vergleicht er Körper gleicher Masse und Radius durch ihre Massenverteilung. Eine größere $b$ entspricht der Masse weiter von der Achse entfernt.

| Körper | Achse | $b$ |
| --- | --- | ---: |
| Dünner Ring | Zentrale, senkrecht zur Ebene | $1$ |
| Volle homogene Platte | Zentrale, senkrecht zur Ebene | $\dfrac{1}{2}$ |
| Vollkugel homogen | Durchmesser | $\dfrac{2}{5}$ |

Das parallel-Achsen-Theorem wird wie folgt abgeleitet. Die $x$ und $y$ Achsen sind in der Mitte der Masse angeordnet; die $m_i$ haben Koordinaten $(x_i,y_i)$ und das Quadrat seines Abstands zur Zentralachse $x_i^2+y_i^2$. Die Achse wird um $d$ entlang der $x$ Richtung verschoben, und der Quadratabstand wird
$$
(x_i-d)^2+y_i^2=x_i^2+y_i^2-2dx_i+d^2.
$$
Die Multiplikation um $m_i$ und die Zusammenfassung aller Massen gibt drei Bedingungen.

- Der Begriff $\sum_i m_i\left(x_i^2+y_i^2\right)$ ist $I_{CM}$.
- Die Kreuzbegriffe summieren sich auf $-2d\sum_i m_ix_i=0$, weil der Ursprung der Masse ist und der gewichtete Durchschnitt des $x_i$ Null ist.
- Die verbleibende Amtszeit ist $d^2\sum_i m_i=md^2$.

Dieser Schritt erfordert parallele Achsen.

::grafico{f="x^2/100" punti="20,4,pieno;40,16,pieno" etichette="21.2,3.4,4;40.8,15.1,16" xmin=0 xmax=50 ymin=0 ymax=25 nomi="r (cm),I (10⁻² kg·m²)" titolo="Bei einer Punktmasse von 1 kg vervierfacht sich der Beitrag beim Übergang von 0,20 auf 0,40 m"}
:::

:::esempio{titolo="Eine Scheibe bezüglich zweier Achsen"}
Eine homogene Scheibe mit $4\,\mathrm{kg}$ und Radius $0{,}50\,\mathrm m$, im Vergleich zur Achse, die durch die Mitte $C$ geht, ist jetzt
$$
I_{CM}=\frac12\cdot4\cdot0{,}50^2=0{,}50\,\mathrm{kg\cdot m^2}.
$$
Wenn die Achse parallel zu Punkt $B$ der Kante verschoben wird, beträgt der Abstand zwischen den beiden Achsen $d=R=0{,}50\,\mathrm m$, dann wird $4\cdot0{,}50^2\,\mathrm{kg\cdot m^2}=1\,\mathrm{kg\cdot m^2}$ hinzugefügt. Die Summe ergibt $1{,}50\,\mathrm{kg\cdot m^2}$. Der hinzugefügte Begriff ist positiv, weil im Vergleich zur neuen Achse die Quadratabstände der Massen im Durchschnitt zunehmen.

::grafico{uguale=1 assi=0 curve=".5*cos(t),.5*sin(t),0,6.283185" linee="0,0.5,0" punti="0,0,pieno,C;.5,0,pieno,B" xmin=-.7 xmax=.8 ymin=-.7 ymax=.7 titolo="Die Achsen stehen senkrecht zur Zeichenebene und verlaufen durch C und B"}
:::

## Bewegungsgleichung der Rotation

:::teorema{#dinamica-rotazione titolo="Resultierendes Drehmoment und Winkelbeschleunigung"}
Der **-Torque** $M$ einer Kraft um eine Achse ist das Produkt der Kraft und der Abstand zwischen der Achse und der Linie, entlang der die Kraft wirkt, mit einem Zeichen, das das Gefühl der erzeugten Rotation anzeigt. Bei einer Kraft $F$, die im Abstand $r$ von der Achse in der Ebene senkrecht zur Achse aufgetragen wird, kann die Größe des Drehmoments auf drei gleichwertige Weisen berechnet werden.

- $M=rF\sin\phi$, wobei $\phi$ (phi) der Winkel zwischen dem Radius, d. h. dem Segment von der Achse zum Wendepunkt, und der Kraft ist.
- $M=rF_t$, wobei $F_t=F\sin\phi$ die tangentiale Komponente der Kraft ist, senkrecht zum Radius.
- $M=F d_\perp$, wobei der **Hebelarm** $d_\perp=r\sin\phi$ der senkrechte Abstand von der Achse zur Wirkungslinie ist, d.h. zur Linie, die die Kraft enthält.

Das Drehmoment wird in $\mathrm{N\cdot m}$ gemessen. Das Vorzeichen $+$ wird dann zugewiesen, wenn die Kraft dazu neigt, den Körper im positiven Richtungssinn zu drehen, und das Zeichen $-$ sonst. Eine Kraft entlang einer Geraden durch die Achse, z. B. eine Radialkraft, hat einen verschwindenden Hebelarm und somit ein Null-Drehmoment, auch wenn sie weit von der Achse entfernt aufgetragen wird.

Für einen starren Körper, der sich um eine feste Achse mit konstanten $I$ dreht, ist die algebraische Summe der Drehmomente der Kräfte um die Achse, d. h. die Summe mit ihren Vorzeichen,
$$
\sum_jM_j=I\alpha.
$$
Es ist das Analoge von Newtons zweitem Gesetz $F=ma$, mit Drehmoment anstelle von Kraft und Trägheitsmoment anstelle von Masse.

Zwei gegensätzliche Drehmomente subtrahieren. Ein Null-resultierende Drehmoment impliziert $\alpha=0$, so dass die Winkelgeschwindigkeit konstant bleibt und ein bereits rotierender Körper sich immer wieder dreht. In einer Riemenscheibe mit Trägheit ziehen die beiden Saiten mit Spannungen $T_1$ und $T_2$ Tangente an den Rand, so dass beide Hebelarm $R$ haben. Wenn man die Verse $T_1$ positiv wählt, ist der Moment der Spannungen $(T_1-T_2)R$. Wenn die Beschleunigung nicht Null ist, ist $(T_1-T_2)R=I\alpha$ nicht Null, so dass die beiden Seilspannungen unterschiedlich sind und ihre Differenz das erforderliche Drehmoment liefert. Ist die Trägheit der Riemenscheibe hingegen vernachlässigbar, so ist $I\alpha$ ebenfalls vernachlässigbar und die beiden Seilspannungen sind fast gleich.
:::

:::esempio{titolo="Drehmoment mit Vorzeichen und senkrechter Hebelarm"}
Die $x$ Achse wird nach rechts, die $y$ Achse nach oben und die $z$ Achse nach oben zum Betrachter genommen, so dass das gegen den Uhrzeigersinn gerichtete Drehmoment positiv ist. Für eine Kraft mit den Bauteilen $(F_x,F_y)$, die an der Stelle $(x,y)$ aufgebracht wird, ist der $z$ Bestandteil des kreuzseitigen Erzeugnisses $\vec r\times\vec F$
$$
M_z=xF_y-yF_x.
$$
Die Kraft $\vec F=(3,-4)\,\mathrm N$, d. h. $3\,\mathrm N$ nach rechts und $4\,\mathrm N$ nach unten, wird in $A=(0{,}40,0)\,\mathrm m$ aufgebracht. Die Horizontalkomponente hat ihre Wirkungslinie entlang der $x$ Achse, die $O$ durchläuft, so dass sie Nulldrehmoment hat, während die Vertikalkomponente
$$
M_z=0{,}40\cdot(-4)-0\cdot3=-1{,}6\,\mathrm{N\cdot m}.
$$
Das Minuszeichen zeigt ein Drehmoment im Uhrzeigersinn an. Das Kraftmodul ist $\sqrt{3^2+4^2}=5\,\mathrm N$ und die Wirkgeraden ist $d_\perp=r\sin\phi=0{,}40\cdot\dfrac45=0{,}32\,\mathrm m$ von $O$, mit $\sin\phi=\dfrac45$, weil die senkrechte Komponente zum Radius $4\,\mathrm N$ von $5\,\mathrm N$ beträgt, also gibt Produkt $F d_\perp$ der Betrag $5\cdot0{,}32=1{,}6\,\mathrm{N\cdot m}$ zurück.

::grafico{assi=0 uguale=1 linee="0,0.4,0" segmenti=".12,.373333,.64,-.32;0,0,.256,.192" vettori=".4,0,.58,-.24,F" punti="0,0,pieno,O;.4,0,pieno,A;.256,.192,pieno" etichette=".092,.14,d_⊥" xmin=-.07 xmax=.73 ymin=-.36 ymax=.45 titolo="Der eingezeichnete Hebelarm steht senkrecht auf der Wirkungslinie. Das Drehmoment wirkt im Uhrzeigersinn."}
:::

:::esempio{titolo="Drehmomente mit entgegengesetzten Vorzeichen"}
Ein Rad mit $I=2\,\mathrm{kg\cdot m^2}$ erhält zwei Drehmomente, $+6\,\mathrm{N\cdot m}$ und $-2\,\mathrm{N\cdot m}$. Die Summe und die Beschleunigung sind
$$
\sum M=6-2=+4\,\mathrm{N\cdot m},\qquad \alpha=\frac{4}{2}=+2\,\mathrm{rad/s^2}.
$$
Wenn das Rad sich zunächst im negativen Richtungssinn dreht, hat $\alpha$ das entgegengesetzte Vorzeichen auf $\omega$, so dass diese Beschleunigung es verlangsamt, bis es aufhört. Nach dem Stoppen wächst die Winkelgeschwindigkeit im positiven Richtungssinn, solange dieselben Drehmomente wirken.
:::

:::osservazione{titolo="Die beiden Seilkräfte an einer Rolle"}
Ein Wagen mit Radius $0{,}20\,\mathrm m$ erhält eine Zugkraft von $30\,\mathrm N$ nach unten auf der linken Seite und von $10\,\mathrm N$ nach unten auf der rechten Seite. Die Spannungen sind bis zum Rand tangent, so dass ihr Hebelarm der Radius ist. Mit dem Gegenuhrzeigersinn als positiv dreht die linke Schnur die Riemenscheibe gegen den Uhrzeigersinn und die rechte Saite im Uhrzeigersinn, so dass um den Pivot $O$ die Spannungen die Drehmomente geben
$$
+30\cdot0{,}20=+6\,\mathrm{N\cdot m},\qquad -10\cdot0{,}20=-2\,\mathrm{N\cdot m}.
$$
Der Drehpunkt übt eine Reaktion aus, deren Wirkungslinie durch die Achse verläuft, so dass sein Drehmoment gleich Null ist. Ist die Reibung am Drehpunkt ebenfalls vernachlässigbar, so beträgt das resultierende Drehmoment $+4\,\mathrm{N\cdot m}$, wie im Radbeispiel.

::grafico{assi=0 uguale=1 curve=".2*cos(t),.2*sin(t),0,6.283185" linee="-.2,0.2,0" vettori="-.2,0,-.2,-.3,T_1;.2,0,.2,-.1,T_2" punti="0,0,pieno,O" xmin=-.36 xmax=.43 ymin=-.37 ymax=.27 titolo="T1 und T2 zeigen beide nach unten und erzeugen um O entgegengesetzte Drehmomente"}
:::

## Energie und Arbeit bei der Drehbewegung

:::teorema{#energia-rotazione titolo="Rotationsenergie"}
Bei der Rotation um eine feste Achse hat die Masse $m_i$ im Abstand $r_i$ von der Achse Geschwindigkeit $|\omega|r_i$ und damit kinetische Energie $\dfrac12m_i\omega^2r_i^2$. Das Zusammensammeln über alle Massen und das Herausnehmen des gemeinsamen Faktors $\dfrac12\omega^2$ gibt die **rotationale kinetische Energie**
$$
K_{\mathrm{rot}}=\frac12\omega^2\sum_i m_ir_i^2=\frac12I\omega^2.
$$
Für das gleiche $I$ verdoppelt die Winkelgeschwindigkeit die Energie. Da $\omega$ quadratisch erscheint, lässt das Umkehren des Drehsinns die Energie unverändert.

Ein konstantes Drehmoment um die Achse, während der Körper durch den Winkel $\Delta\theta$ dreht, arbeitet $W=M\Delta\theta$ mit dem Winkel in Radianten und mit seinem Zeichen. Es ist das Analogon der Arbeit $Fs$ einer konstanten Kraft. Die Arbeit ist positiv, wenn Drehmoment und Rotation den gleichen Sinn und negativ haben, wenn sie entgegengesetzte Richtungssinne haben, wie für eine Bremse. Ein unterschiedliches Drehmoment erfordert stattdessen die signierte Fläche unter dem Drehmoment-Winkel-Diagramm. Die Arbeit aller Drehmomente, die wirken, entspricht der Veränderung der Rotationsenergie. Die momentane mechanische Leistung, d.h. die Arbeit pro Stückzeit, beträgt $P=M\omega$ und wird in Watt ($1\,\mathrm W=1\,\mathrm{J/s}$) gemessen; bei konstanter Leistung beträgt die Arbeit in einer Zeit $t$ $Pt$. Der Drehmomentbereich wird in Newtonmetern gemessen, wie der Joule ($1\,\mathrm J=1\,\mathrm{N\cdot m}$), aber es ist das Produkt des Drehmoments und des geschwungenen Winkels, der die Arbeit in Joule darstellt.

Die ebene Bewegung eines starren Körpers, wie ein Rollrad, trennt sich in zwei Teile: die Verschiebung des Schwerpunkts, mit Geschwindigkeit $v_{CM}$, und die Rotation um den Schwerpunkt, mit Winkelgeschwindigkeit $\omega$. Die Gesamtenergie ist
$$
K=\frac12mv_{CM}^2+\frac12I_{CM}\omega^2.
$$
Die Berechnung erzeugt auch Querbegriffe, die das Produkt der beiden Geschwindigkeiten enthalten. Diese Bedingungen stornieren, weil, bezogen auf den Mittelpunkt der Masse, die gewichtete Summe der Positionen der Punkte ist Null.
:::

:::esempio{titolo="Arbeit zur Änderung des Betrags der Winkelgeschwindigkeit"}
Ein Flug mit $I=0{,}50\,\mathrm{kg\cdot m^2}$ wird von $4$ auf $8\,\mathrm{rad/s}$. Die Energie geht von
$$
K_i=\frac12\cdot0{,}50\cdot4^2=4\,\mathrm J\qquad\text{bis}\qquad K_f=\frac12\cdot0{,}50\cdot8^2=16\,\mathrm J,
$$
so ist das Netz Arbeit $16-4=12\,\mathrm J$. Ist das Drehmoment entlang der Achse konstant und gleich $3\,\mathrm{N\cdot m}$, wird ein Winkelverstell $\Delta\theta=\dfrac{12}{3}=4\,\mathrm{rad}$ benötigt.
:::

:::esempio{titolo="Arbeit aus einem Drehmoment-Winkel-Diagramm"}
Ein Motor hat ein resultierendes Drehmoment von $4\,\mathrm{N\cdot m}$, während sich eine Welle im positiven Richtungssinn durch seine ersten $3\,\mathrm{rad}$ dreht. Im nächsten $2\,\mathrm{rad}$ wechselt das Drehmoment auf $-2\,\mathrm{N\cdot m}$. Die Arbeit ist die Summe der Bereiche der beiden Rechtecke,
$$
W=4\cdot3+(-2)\cdot2=12-4=8\,\mathrm J.
$$
Mit einer anfänglichen kinetischen Energie von $10\,\mathrm J$ steigt die Energie auf $10+12=22\,\mathrm J$ und sinkt dann auf $22-4=18\,\mathrm J$. Während der zweiten Dehnung ist die Leistung $P=M\omega$ des Drehmoments negativ, da das Drehmoment negativ und die Geschwindigkeit positiv ist. Die Geschwindigkeit bleibt positiv, weil die Energie nur auf $18\,\mathrm J$ fällt, nicht auf Null.

::grafico{linee="0,4 3,4;3,-2 5,-2" segmenti="3,4,3,-2" area="4;0;0;3|-2;0;3;5" xmin=0 xmax=5.65 ymin=-3 ymax=5 nomi="θ (rad),M (N·m)" titolo="Das erste Rechteck entspricht 12 J, das zweite −4 J"}
:::

:::esempio{titolo="Zwei Wege zur Berechnung derselben Energie"}
Die Massescheibe $4\,\mathrm{kg}$ und der Radius $0{,}50\,\mathrm m$ dreht sich um einen festen Drehpunkt am Rand mit $\omega=4\,\mathrm{rad/s}$. Wenn man das ganze Bewegung als Drehung um den Drehpunkt beschreibt, ist die Trägheit, die auf den Rand bezogen ist, $1{,}50\,\mathrm{kg\cdot m^2}$ wert, also
$$
K=\frac12\cdot1{,}50\cdot4^2=12\,\mathrm J.
$$
Durch die Trennung von Übertragung und Rotation fährt das Zentrum durch einen Radius $0{,}50\,\mathrm m$ um den Drehpunkt, mit Geschwindigkeitsbetrag $4\cdot0{,}50=2\,\mathrm{m/s}$. Seine Translation trägt mit $\dfrac12\cdot4\cdot2^2=8\,\mathrm J$ und Drehung im Vergleich zum Zentrum mit $\dfrac12\cdot0{,}50\cdot4^2=4\,\mathrm J$, insgesamt $12\,\mathrm J$. Im Parallelachsensatz ergibt der Begriff $mR^2=1\,\mathrm{kg\cdot m^2}$, multipliziert mit $\dfrac12\omega^2=8\,\mathrm{rad^2/s^2}$, genau das $8\,\mathrm J$ der Verschiebung. Die Energie, die bereits über den Drehpunkt berechnet wurde, würde sie zweimal zählen.
:::

## Drehimpuls

:::teorema{#momento-angolare titolo="Bilanz bezüglich einer Achse"}
Das **Drehimpuls** eines Teilchens um einen Punkt $O$ ist $\vec L=\vec r\times\vec p$, das Kreuzprodukt des Positionsvektors $\vec r$, der von $O$ zum Teilchen geht, und das Impuls $\vec p=m\vec v$. Die Stärke beträgt $L=rp\sin\phi$, mit $\phi$ Winkeln zwischen $\vec r$ und $\vec p$; sie entspricht $rp$, wenn der Impuls senkrecht zum Radius und Null ist, wenn er entlang der Geraden durch $O$ zeigt. Es wird im $\mathrm{kg\cdot m^2/s}$ gemessen. Für die Rotation um eine feste Achse wird das Bauteil entlang dieser Achse verwendet, $L=I\omega$, das das Zeichen $\omega$ hat.

Ein externes Drehmoment ist das Drehmoment einer Kraft, die von einem Körper ausgeübt wird, der nicht Teil des Systems ist. Der **Drehimpulsausgleich** besagt, dass die Änderung von $L$ dem Drehimpuls des äußeren Drehmoments um die gleiche Achse entspricht. Der Impuls eines konstanten Drehmoments $M$, das für eine Zeit $\Delta t$ wirkt, ist $M\Delta t$, also $\Delta L=M\Delta t$; für ein unterschiedliches Drehmoment ist der Impuls der gezeichnete Bereich des $M$-$t$ Graphen. Bei Null-Netto-Außendrehmoment $L$ ändert sich nicht, so
$$
I_i\omega_i=I_f\omega_f.
$$
In dieser Beziehung kann $I$ sich ändern, weil sich die Positionen der Massen relativ zur Achse ändern, auch wenn die Gesamtmasse gleich bleibt. Während der Umlagerung kann $L=I\omega$ verwendet werden, wenn alle Massen die gleiche Winkelgeschwindigkeit haben. In diesem Fall hängt die Änderung von $L$ sowohl von der Änderung von $\omega$ als auch von der Änderung von $I$ ab. Wenn die Trägheit konstant ist, $\Delta L=I\Delta\omega$; dividiert durch $\Delta t$ wird das Gleichgewicht $\sum M=I\alpha$, und die Gleichung der Rotation wird zurückgewonnen.

Ein Skater, der sich auf der Stelle dreht und die Arme in Richtung Achse zieht, reduziert $I$. Das externe Drehmoment entlang der Achse ist vernachlässigbar, $L$ bleibt also gleich und die Größe von $\omega$ steigt. $\omega=\dfrac LI$ in $K_{\mathrm{rot}}=\dfrac12I\omega^2$ ersetzen
$$
K_{\mathrm{rot}}=\frac{L^2}{2I}.
$$
Bei festem Drehimpuls steigt die Energie, wenn $I$ sinkt. Die zusätzliche Energie kommt aus der Arbeit der Skatermuskeln, die die Arme in Richtung Achse ziehen. Diese Kräfte sind im System intern, so dass ihre Arbeit erhöht die kinetische Energie, ohne dass ein externes Drehmoment.
:::

:::esempio{titolo="Die beiden Größen getrennt prüfen"}
Für $I_i=3\,\mathrm{kg\cdot m^2}$, $\omega_i=2\,\mathrm{rad/s}$ und $I_f=1{,}5\,\mathrm{kg\cdot m^2}$, ist der Drehimpuls $L=3\cdot2=6\,\mathrm{kg\cdot m^2/s}$. Da $L$ konserviert wird, folgt daraus, dass
$$
\omega_f=\frac{6}{1{,}5}=4\,\mathrm{rad/s}.
$$
Die Energie verändert sich von $\dfrac12\cdot3\cdot2^2=6\,\mathrm J$ auf $\dfrac12\cdot1{,}5\cdot4^2=12\,\mathrm J$. Der Drehimpuls bleibt konstant, während die Energie um $6\,\mathrm J$ steigt. In der Grafik enthält die Kurve $\omega=\dfrac6I$ alle Zustände mit $L=6\,\mathrm{kg\cdot m^2/s}$ und das System bewegt sich von $A$ auf $B$.

::grafico{f="6/x" punti="3,2,pieno,A;1.5,4,pieno,B" xmin=1 xmax=4 ymin=0 ymax=7 nomi="I (kg·m²),ω (rad/s)" titolo="Bei kleinerem I bewegt man sich auf der Kurve konstanten Drehimpulses nach oben"}
:::

:::esempio{titolo="Drehimpulsänderung in zwei Intervallen"}
Der signierte Bereich des $M$-$t$ Graphen ist der Drehimpuls. Ein Rotor hat $L_i=-2\,\mathrm{kg\cdot m^2/s}$. Drehmoment von $+3\,\mathrm{N\cdot m}$ für $2\,\mathrm s$ und dann eines von $-1\,\mathrm{N\cdot m}$ für die folgende $3\,\mathrm s$ Änderung $L$ wie folgt:
$$
\begin{aligned}
L_1&=-2+3\cdot2=+4\,\mathrm{kg\cdot m^2/s},\\[6pt]
L_f&=4+(-1)\cdot3=+1\,\mathrm{kg\cdot m^2/s}.
\end{aligned}
$$
Der Impuls ist über das gesamte Intervall $6-3=+3\,\mathrm{N\cdot m\cdot s}$, eine Einheit, die $\mathrm{kg\cdot m^2/s}$ entspricht, weil $1\,\mathrm N=1\,\mathrm{kg\cdot m/s^2}$. Wenn zwei Impulse absagen, entspricht der Endwert dem Anfangswert, auch wenn es Veränderungen zwischen den beiden gibt.

::grafico{linee="0,3 2,3;2,-1 5,-1" segmenti="2,3,2,-1" area="3;0;0;2|-1;0;2;5" xmin=0 xmax=5.65 ymin=-2 ymax=4 nomi="t (s),M (N·m)" titolo="Die beiden Flächen ergeben Drehstöße von +6 und −3 N·m·s"}
:::

:::esempio{titolo="Zwei durch eine Reibungskupplung verbundene Schwungräder"}
Zwei Koaxialräder, die auf der gleichen Achse montiert sind, haben jeweils $0{,}80\,\mathrm{kg\cdot m^2}$ Trägheit; die erste dreht sich bei $10\,\mathrm{rad/s}$ und die zweite ist im Ruhezustand. Eine interne Kupplung, eine Vorrichtung, die sie durch Reibung verbindet, paart sie und der Impuls der externen Drehmomente entlang der Achse ist vernachlässigbar. Der Drehimpuls ist ursprünglich $0{,}80\cdot10=8\,\mathrm{kg\cdot m^2/s}$. Wenn die Schwungräder zusammen drehen, wird dieser Wert durch die Gesamtträgheit geteilt, die
$$
\omega_f=\frac{8}{0{,}80+0{,}80}=5\,\mathrm{rad/s}.
$$
Die anfängliche Kinetik beträgt $\dfrac12\cdot0{,}80\cdot10^2=40\,\mathrm J$ und die letzte $\dfrac12\cdot1{,}60\cdot5^2=20\,\mathrm J$. Während die Kupplung rutscht, übt sie auf den beiden Schwungrädern gegenüberliegende Drehmomente aus, aber die Schwungräder haben unterschiedliche Geschwindigkeiten. Das Drehmoment des schnelleren Schwungrads ist gegen seine Rotation, und seine negative Arbeit ist größer als die positive Arbeit am langsameren Schwungrad, so dass die Gesamtarbeit der Kupplung negativ ist. Die verlorene kinetische Energie wird zur inneren Energie der Kupplung und der Schwungräder, während der gesamte Drehimpuls konstant bleibt.
:::

## Rollen ohne Gleiten

:::teorema{#rotolamento titolo="Kopplung von Translation und Rotation"}
Ein Rad mit Radius $R$ Rollen ohne Rutschen auf einer stationären Oberfläche, wenn sein Kontaktpunkt hat null momentane Geschwindigkeit im Vergleich zur Oberfläche. Die Geschwindigkeit jedes Radpunktes ist die Summe der Geschwindigkeit des Zentrums, die gleiche für alle Punkte, und die Geschwindigkeit aufgrund der Rotation um das Zentrum, Tangente auf die Felge und der Stärke $|\omega|R$. An der Kontaktstelle sind die beiden Beiträge entgegengesetzt und haben, da ihre Summe Null ist, gleiche Größenordnung. Für die Größen ergibt sich, dass
$$
v_{CM}=|\omega|R.
$$
Am oberen Punkt haben die beiden Beiträge die gleiche Richtung, und die Geschwindigkeit ist $v_{CM}+|\omega|R=2v_{CM}$. Während das Rad durch den Winkel $\Delta\theta$ dreht, geht das Zentrum um $R|\Delta\theta|$ vor, so dass es in einer Umdrehung um einen Umfang, $2\pi R$, vorrückt. Die Bedingung betrifft die Geschwindigkeit des Kontaktpunktes, der sich von sofort zum sofortigen ändert. Ein Materialpunkt der Felge bewegt sich dann vom Boden weg. Wenn sich die Oberfläche wie ein Förderband bewegt, muss der Kontaktpunkt die gleiche Geschwindigkeit wie die Oberfläche haben, ohne zu rutschen.

**Haftreibung** ist die Reibungskraft zwischen zwei Oberflächen, die nicht übereinander gleiten. Wenn das Walzen rein ist und ohne Abführen (keine Energie wird auf einer festen Oberfläche in Wärme umgewandelt), kann Haftreibung ein Drehmoment um die Mitte erzeugen, ohne Arbeit, weil es auf die Kontaktstelle wirkt, die in Ruhe ist. Wenn der Körper von der Ruhe beginnt und durch eine Höhe $h$ absteigt, wird die potentielle Energie $mgh$ zu kinetischer Energie der Verschiebung und Rotation; mit $\omega=\dfrac{v_{CM}}{R}$ wird
$$
mgh=\frac12 m v_{CM}^2+\frac12 I_{CM}\frac{v_{CM}^2}{R^2}.
$$
Die Einstellung $b=\dfrac{I_{CM}}{mR^2}$, d.h. $I_{CM}=bmR^2$, wird zum zweiten Begriff $\dfrac12bmv_{CM}^2$. $m$ gibt $gh=\dfrac12(1+b)v_{CM}^2$, so
$$
v_{CM}=\sqrt{\frac{2gh}{1+b}}.
$$
Für die einheitliche Kreisscheibe $b=\dfrac12$, für den Ring $b=1$. Die Scheibe kommt schneller an, weil sie für gleiche Masse, Radius und Geschwindigkeit weniger Energie in Rotation speichern würde, wodurch mehr für die Verschiebung übrig bliebe. Das Kriterium gilt, wenn Haftreibung verhindert, dass entlang des gesamten Pfades rutscht.
:::

:::esempio{titolo="Geschwindigkeiten der Punkte eines Rads"}
Mit $R=0{,}40\,\mathrm m$ und $|\omega|=5\,\mathrm{rad/s}$, das Zentrum steigt auf $v_{CM}=5\cdot0{,}40=2\,\mathrm{m/s}$. Am oberen Punkt fügt die Rotation weitere $2\,\mathrm{m/s}$ in die gleiche Richtung, für insgesamt $4\,\mathrm{m/s}$. Der untere Punkt $C$ hat stattdessen einen Rotationsbeitrag von $2\,\mathrm{m/s}$ rückwärts und ist sofort in Ruhe, weil $2-2=0$.

::grafico{uguale=1 assi=0 curve="0.4*cos(t),0.4+0.4*sin(t),0,6.283185" linee="-.6,0 1.05,0" vettori="0,.4,.3,.4,v_CM;0,.8,.6,.8,v" punti="0,0,pieno,C" xmin=-.65 xmax=1.1 ymin=-.2 ymax=1.05 titolo="Der obere Geschwindigkeitsvektor ist doppelt so lang wie der im Mittelpunkt"}
:::

:::esempio{titolo="Wie viel Reibung ist auf einer Rampe nötig?"}
Ein Körper steigt mit seinem Schwerpunkt auf der geometrischen Achse einen festen Neigungswinkel $\beta$ (beta) ab. Das Gewicht und die **Normalkraft**, also die Kraft, die die Oberfläche senkrecht zu sich ausübt, haben Wirkungslinien durch die Mitte, so dass die einzige Kraft mit einem Drehmoment um die Mitte ist Haftreibung $F_s$, die die Steigung nach oben gerichtet und im Abstand $R$ angewendet. Wenn die Rollbeschränkung erfüllt ist, hält $v_{CM}=\omega R$ jeden Augenblick, so dass die Beschleunigung der Mitte $a=\alpha R$ und
$$
F_sR=I_{CM}\frac aR.
$$
Mit $I_{CM}=bmR^2$ ergibt diese Gleichung $F_s=bma$. Entlang der Ebene gilt $ma=mg\sin\beta-F_s$. $F_s=bma$ ergibt $(1+b)ma=mg\sin\beta$, und die Ergebnisse sind
$$
a=\frac{g\sin\beta}{1+b},\qquad
F_s=\frac{bmg\sin\beta}{1+b}.
$$
Die Normalkraft ist $mg\cos\beta$. Die Haftreibung überschreitet nicht $\mu_s mg\cos\beta$, wobei $\mu_s$ der Haftreibungskoeffizient der beiden Oberflächen ist. Die verfügbare Reibung ist also ausreichend, wenn $F_s\leq\mu_s mg\cos\beta$; dividiert durch $mg\cos\beta$ und mit $\tan\beta=\dfrac{\sin\beta}{\cos\beta}$ wird der Zustand $\mu_s\geq\dfrac{b}{1+b}\tan\beta$. Für $\beta=30^\circ$, mit $\tan30^\circ\simeq0{,}577$, ist die Grenze ca. $\dfrac13\cdot0{,}577\simeq0{,}192$ für die Disc und $\dfrac12\cdot0{,}577\simeq0{,}289$ für den Ring. Wenn $\mu_s=0{,}22$, kann die Platte das Rollen rein halten, weil $0{,}22>0{,}192$, und der Ring beginnt zu rutschen, weil $0{,}22<0{,}289$. Die Energiebilanz ohne Abfluss gilt daher für die Scheibe auf dieser Rampe. Die Abbildung zeigt die erforderliche Reibung in Prozent des Gewichts, $\dfrac{100F_s}{mg}=\dfrac{50b}{1+b}$ bei $30^\circ$, die mit $b$ steigt.

::grafico{f="50*x/(1+x)" punti=".5,16.66667,pieno,D;1,25,pieno,A" xmin=0 xmax=1.2 ymin=0 ymax=31 nomi="b,100 F_s/(mg)" titolo="Bei 30° wächst die erforderliche Reibungskraft in Prozent der Gewichtskraft mit b. D steht für die Scheibe und A für den Ring."}
:::
