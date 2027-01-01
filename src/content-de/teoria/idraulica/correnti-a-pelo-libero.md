---
titolo: "Gerinneströmungen: Normalabfluss und spezifische Energiehöhe"
sommario: "Gerinnegeometrie, gleichförmige Strömung nach Chézy und Gauckler-Strickler, Abflusskurve, hydraulisch günstigster Querschnitt, spezifische Energie und Grenztiefe, strömender und schießender Abfluss, Grenzgefälle und Ausbreitungsgeschwindigkeit kleiner Störungen."
---

## Kanäle und Strömungen mit freier Oberfläche

In einer Druckrohrleitung gibt die Rohrwand den vom Fluid eingenommenen Querschnitt vor. In einem offenen Gerinne hat die Strömung eine freie Oberfläche. Die Form des durchströmten Querschnitts hängt daher von der Wassertiefe ab, die selbst eine der Unbekannten der Aufgabe ist.

:::definizione{#corrente-a-pelo-libero titolo="Gerinneströmung"}
Eine **Gerinneströmung** ist ein linearer Strom, dessen obere Oberfläche, genannt *freie Oberfläche*, ist in Kontakt mit der Atmosphäre. Auf dieser Oberfläche ist der relative Druck nichts, also wenn die Verteilung der Drucke im Abschnitt hydrostatisch ist, ist die piezometrische Höhe aller Punkte des Abschnitts gültig
$$
h_{\text{piez}} = z_f + h ,
$$
wo $z_f$ die Sohlenhöhe und $h$ die vertikale Wassertiefe ist. Die freie Oberfläche fällt daher mit der *hydraulischen Linie* zusammen, und die Energielinie liegt über ihr eine Geschwindigkeitshöhe $\dfrac{v^2}{2g}$.

Diese Eigenschaft ist der Grund, warum man in einem Kanal über Wasserhöhen nachdenkt: Geben Sie den Durchfluss, wissen Sie $h$ in einem Abschnitt, gleicht dem Druck in allen Punkten zu wissen.
:::

:::definizione{#elementi-geometrici titolo="Geometrische Größen des Querschnitts"}
In Anbetracht der Querschnittsform eines Kanals und der Wassertiefe $h$, definieren:

- das Wasserquerschnittgebiet **Flussfläche** $A(h)$;
- am **benetzter Umfang** $C(h)$, d. h. die Länge der Kontaktlinie zwischen Wasser und Wand, gemessen in Abschnitt und *ohne* Wasserspiegel;
- der **hydraulische Radius** $R = \dfrac{A}{C}$;
- die **obere Breite** $B(h)$;
- am **mittlere Wassertiefe** $h_m = \dfrac{A}{B}$.

Die mittlere Geschwindigkeit beträgt $v = \dfrac{Q}{A}$ für die Kontinuitätsgleichung. Der hydraulische Strahl tritt in die Formeln der Widerstandsfähigkeit gegen die Strömung ein, da er misst, wie viel Strom von jeder Wand Meter serviert wird; die durchschnittliche Höhe tritt in die Zahl der Froude. Für einen rechteckigen, breiten Querschnitt $b$ ergibt sich $A = b h$, $C = b + 2h$, $B = b$ und $h_m = h$, so dass die durchschnittliche Höhe mit der Wasserhöhe übereinstimmt.

::schema{nodi="S,-2.1,1.4;T,5.1,1.4" nomi=0 acqua="0,0 3,0 5.1,1.4 -2.1,1.4" solidi="-4.5,1.9 -2.85,1.9 0,0 3,0 5.85,1.9 7.5,1.9 7.5,-0.7 -4.5,-0.7" pelo="-2.1,5.1,1.4,p_a = 0" quote="1.5 0,1.5 1.4,1.40 m,0;0 -0.7,3 -0.7,3.00 m,0.5;S,T,B,-0.5" riferimento=0 titolo="Trapezquerschnitt mit $b = 3\,\mathrm{m}$, Wassertiefe $h = 1{,}40\,\mathrm{m}$ und Böschungszahl $m = 1{,}5$. Es gelten $A = 7{,}14\,\mathrm{m^2}$, $C = 8{,}05\,\mathrm{m}$, $R = 0{,}887\,\mathrm{m}$ und $B = 7{,}20\,\mathrm{m}$"}
:::

:::osservazione{#sezioni-usuali titolo="Übliche Querschnitte"}
Für die drei häufigsten Schnittformen können die geometrischen Eigenschaften als Funktionen der Wassertiefe geschrieben werden.

- **Rechteckiger** Abschnitt der Breite $b$:
$$
A = b\,h ,
\qquad
C = b + 2h ,
\qquad
B = b .
$$
- **Trapezförmige** Teilung der unteren Breite $b$ und Böschungsneigung $m$, d.h. die Bänke erstrecken sich horizontal $m$ pro Meter vertikal:
$$
A = (b + m\,h)\,h ,
\qquad
C = b + 2h\sqrt{1 + m^2} ,
\qquad
B = b + 2m\,h .
$$
- Teilweise vollständiger **kreisförmiger** Durchmesser $D$, mit $\theta$ dem von der freien Oberfläche subtendierten Zentralwinkel:
$$
A = \frac{D^2}{8}\,(\theta - \sin\theta) ,
\qquad
C = \frac{D\,\theta}{2} ,
\qquad
B = D\sin\frac{\theta}{2} ,
\qquad
\cos\frac{\theta}{2} = 1 - \frac{2h}{D} .
$$

Im Abschnitt Trapez die nasse Kontur enthält die beiden schrägen Ufer, die jeweils $h\sqrt{1+m^2}$ lang sind, während die Breite des Bodens nur einmal erscheint. Im Kreisteil wird der Winkel $\theta$ aus der Wasserhöhe mit dem oben geschriebenen Bericht abgeleitet und dann in den ersten drei Formeln ersetzt: $D = 1{,}20\,\mathrm{m}$ und $h = 0{,}65\,\mathrm{m}$ ergibt $\theta = 3{,}308\,\mathrm{rad}$, dann $A = 0{,}625\,\mathrm{m^2}$ und $R = 0{,}315\,\mathrm{m}$.

::schema{nodi="P,-0.598,0.05;Q,0.598,0.05" nomi=0 cerchi="0,0,0.6" acqua="-0.598,0.050 -0.593,-0.091 -0.555,-0.228 -0.486,-0.351 -0.391,-0.455 -0.273,-0.534 -0.140,-0.583 0.000,-0.600 0.140,-0.583 0.273,-0.534 0.391,-0.455 0.486,-0.351 0.555,-0.228 0.593,-0.091 0.598,0.050" linee="-0.598,0.05 0.598,0.05" quote="0 -0.6,0 0.05,0.65 m,-0.9;P,Q,B,-0.85" etichette="0.02,-0.2,θ" frecce="0,0,-0.58,0.1,;0,0,0.58,0.1," riferimento=0 titolo="Teilgefülltes Kreisprofil mit Durchmesser $D = 1{,}20\,\mathrm{m}$. Der vom Wasserspiegel aufgespannte Mittelpunktswinkel $\theta$ bestimmt die durchströmte Fläche"}
:::

## Gleichförmige Strömung

In einem geraden Kanal mit konstantem Querschnitt und Steigung wird die Wassertiefe an jedem Abschnitt gleich, wenn der Kanal lang genug ist, um Ein- und Ausstiegseffekte auszusterben.

:::definizione{#moto-uniforme titolo="Gleichförmige Strömung in einem Kanal"}
Ein offener Kanalstrom ist in **gleichmäßiger Strömung**, wenn die Ableitung konstant ist und die Wassertiefe in jedem Abschnitt gleich ist. Die entsprechende Tiefe, die mit $h_0$ bezeichnet wird, ist die *Normalwassertiefe*. Da $A$ und damit $v = \dfrac{Q}{A}$ sich entlang des Kanals nicht ändern, sind die freie Oberfläche, das Bett und die Energiegradlinie drei parallele Geraden.

Die gleichförmige Strömung ist die Bedingung, dass ein Strom in einem langen und regelmäßigen Kanal fließt, so dass die Höhe $h_0$ dient als Referenz für alle Dimensionierungsprobleme: es wird einmal vom Projektbereich berechnet und vergleicht mit der Höhe der Ufer.

::schema{nodi="M,0,1.6;N,10,1.0" nomi=0 acqua="0,0.6 10,0 10,1.0 0,1.6" solidi="0,0.6 10,0 10,-0.8 0,-0.8" linee="0,1.6 10,1.0" piezometrica="0,1.6 10,1.0" energia="0,2.2 10,1.6" quote="5.5 0.27,5.5 1.27,h_0,0.45;7.5 1.15,7.5 1.75,,0.35" etichette="2.4,2.4,linea dei carichi totali;2.1,1.15,pelo libero e piezometrica;8.3,1.25,altezza cinetica;6.6,-0.5,fondo con pendenza i" riferimento=0 titolo="Bei gleichförmiger Strömung sind Sohle, Wasserspiegel und Energielinie parallel. Das Energiegefälle $J$ ist gleich dem Sohlgefälle $i$"}
:::

:::richiamo{titolo="Integraler Impulssatz bei stationärer Strömung"}
für ein Regelvolumen mit konstantem Durchflussratestand $Q$, mit Zufluss bei Abschnitt $1$ und Abfluss bei Abschnitt $2$,
$$
\rho\,Q\,(\vec{v}_2 - \vec{v}_1) = \vec{\Pi}_1 + \vec{\Pi}_2 + \vec{G} + \vec{R} ,
$$
$\vec{\Pi}_i = p_i A_i \hat{n}_i$ sind die Druckkräfte auf die Abschnitte, in das Volumen gerichtet, $\vec{G}$ ist das Gewicht der Flüssigkeit im Volumen, und $\vec{R}$ ist die Kraft, die die Wände auf die Flüssigkeit ausüben. Siehe Kapitel über die Integrale Impulsgleichung.
:::

::::teorema{#cadente-uguale-pendenza titolo="Energieliniengefälle bei gleichförmiger Strömung"}
Betrachten Sie einen gleichmäßigen offenen Kanalfluss in einem Kanal mit Sohlenneigung $i$ und konstantem Querschnitt, Fließquerschnitt $A$, benetzter Umfang $C$ und hydraulischem Radius $R$. Der Energiehang entspricht der Sohlenneigung,
$$
J = i ,
$$
und die mittlere Grenzscherspannung ist
$$
\tau_0 = \gamma\,R\,i .
$$

Die erste Gleichheit macht den Höhenverlust pro Stücklänge zu einer geometrischen Größe, die bekannt ist, sobald die Sohlenneigung bekannt ist. Die zweite bezieht sich auf die Steigung mit der Scherspannung, die durch das Wasser auf dem Futter ausgeübt wird, mit dem das Bett auf Erosion überprüft werden kann. $R = 0{,}75\,\mathrm{m}$ und $i = 0{,}001$ betrug $\tau_0 = 9810 \cdot 0{,}75 \cdot 0{,}001\,\mathrm{Pa} = 7{,}36\,\mathrm{Pa}$.

:::dimostrazione
Die Idee ist, zuerst die Energiebilanz zwischen zwei Abschnitten zu schreiben, die den Fall gibt, dann die Bilanz der Menge der Strömung auf dem gleichen Abschnitt, der die Anstrengung zur Wand gibt.

$1$ und $2$ werden zwei Abschnitte eine Entfernung $L$ auseinander entlang des Kanals, mit $2$ stromabwärts. Die Gesamtenergiehöhe des offenen Kanals ist $H = z_f + h + \dfrac{v^2}{2g}$. Bei gleichmäßigem Durchfluss $h$ und $v$ haben die beiden Abschnitte die gleichen Werte, so dass
$$
H_1 - H_2 = z_{f1} - z_{f2} = i\,L ,
$$
weil $i$ die Sohlenneigung ist. Durch Definition der Energieneigung $H_1 - H_2 = J\,L$, also $J\,L = i\,L$ und damit $J = i$.

Nehmen Sie nun den Stromabschnitt zwischen den beiden Abschnitten als Kontrollvolumen ein und schießen Sie die Gesamtgleichung auf die Richtung des nach Tal ausgerichteten Strömungs. Die Geschwindigkeiten in den beiden Abschnitten sind in Betrag und Richtung gleich, so dass das erste Mitglied null ist. Die beiden Abschnitte haben den gleichen Bereich und die gleiche Druckverteilung, also die Drucke $\vec{\Pi}_1$ und $\vec{\Pi}_2$ Sie haben das gleiche Formular und gegensätzliche Verse, und ihre Summe ist nichts. Das Volumengewicht beträgt $G = \gamma A L$. In den Kanälen ist die Neigung des Bodens klein, so dass der Winkelbrust, der der Boden mit der Horizontalen bildet, mit seiner Tangente verwechselt wird, die $i$ ist, und die Gewichtkomponente in der Richtung der Strömung beträgt $\gamma A L i$. Die Kraft der Wände hat die Komponente $-\tau_0\,C\,L$, weil die Schubspannung gegen die Strömung ist und wirkt auf eine Fläche von $C L$. Die Projektion der globalen Gleichung ist daher
$$
0 = \gamma\,A\,L\,i - \tau_0\,C\,L ,
$$
davon $\tau_0 = \gamma\,\dfrac{A}{C}\,i = \gamma\,R\,i$.

::schema{nodi="A,2,2.0;B,6,1.4" nomi=0 acqua="0,1.0 8,0.2 8,1.4 0,2.2" solidi="0,1.0 8,0.2 8,-0.5 0,-0.5" linee="0,2.2 8,1.4" tratteggi="2,0.8 2,2.0;6,0.2 6,1.4" forze="4 1.25,0,-0.8,G" reazioni="4 0.72,-1.1,0.11,τ_0 C L;2 1.45,0.9,-0.09,Π_1;6 0.85,-0.9,0.09,Π_2" quote="2 -0.5,6 -0.5,L,0.5" riferimento=0 titolo="Kontrollvolumen der Länge $L$ bei gleichförmiger Strömung. Die Druckkräfte an den Querschnitten heben sich auf. Die Gewichtskomponente gleicht die Wandschubkraft aus"}
:::
::::

:::osservazione{#chezy-strickler titolo="Formeln nach Chézy und Gauckler-Strickler"}
Der Kanalstromwiderstand wird durch Kraft-Gesetz Formeln beschrieben, die aus Labor- und Feldmessungen gewonnen werden. Die **Chézy Gleichung** ergibt die mittlere Geschwindigkeit als
$$
v = \chi\sqrt{R\,J} ,
$$
$\chi$ ist der Chézy-Koeffizient von $\mathrm{m^{1/2}/s}$. Die **Gauckler-Strickler-Gleichung** ergibt $\chi = k_s R^{\frac{1}{6}}$ und, für einen gleichmäßigen Fluss, wo $J = i$ ergibt,
$$
v = k_s\,R^{\frac{2}{3}}\,i^{\frac{1}{2}} ,
\qquad
Q = k_s\,A\,R^{\frac{2}{3}}\,i^{\frac{1}{2}} ,
$$
mit $k_s$ in $\mathrm{m^{1/3}/s}$. Der Koeffizient $n = \dfrac{1}{k_s}$ ist Mannings Koeffizient. Typische Werte sind $k_s = 80 \div 90$ für glatten Beton, $70 \div 75$ für gegossenen Beton, $50 \div 60$ für Mauerwerk, $30 \div 40$ für einen Erdkanal und $20 \div 30$ für einen vegetierten natürlichen Kanal.

Die beiden Formeln zeigen sich nicht, weil sie experimentelle Ausdrücke sind, die im Bereich der absolut turbulenten Bewegung gültig sind, in der der Rohrreibungsbeiwert nicht mehr von der Anzahl der Reynolds abhängt. In den Kanälen ist dieser Zustand fast immer erfüllt, weil der hydraulische Radius groß ist und die Geschwindigkeiten in der Größenordnung von Metern pro Sekunde liegen. Die Verbindung zwischen $k_s$ und der Wandstreifigkeit wird in dem Argument über verteilte und lokalisierte Höhenverluste behandelt.
:::

:::esempio{titolo="Durchfluss bei gleichförmiger Strömung"}
Ein rechteckiger Kanal, der $b = 4\,\mathrm{m}$ breit ist, mit Steigung $i = 0{,}001$ und $k_s = 60\,\mathrm{m^{1/3}/s}$, trägt einen hohen Strom $h_0 = 1{,}20\,\mathrm{m}$. Seine geometrischen Eigenschaften sind
$$
A = 4 \cdot 1{,}20 = 4{,}80\,\mathrm{m^2} ,
\qquad
C = 4 + 2 \cdot 1{,}20 = 6{,}40\,\mathrm{m} ,
\qquad
R = \frac{4{,}80}{6{,}40} = 0{,}750\,\mathrm{m} ,
$$
somit
$$
v = 60 \cdot 0{,}750^{\frac{2}{3}} \cdot 0{,}001^{\frac{1}{2}} = 60 \cdot 0{,}825 \cdot 0{,}0316 = 1{,}57\,\mathrm{m/s} ,
\qquad
Q = 4{,}80 \cdot 1{,}57 = 7{,}52\,\mathrm{m^3/s} .
$$
Die Geschwindigkeit beträgt, wie für einen künstlichen Kanal dieser Steigung erwartet, etwa einen Meter pro Sekunde.
:::

## Abflusskurve und Normalwassertiefe

Die Gauckler-Strickler-Gleichung gibt Durchflussrate für eine bekannte Tiefe. Das umgekehrte Problem, das bei der Kanalgestaltung auftrat, besteht darin, Tiefe aus der Durchflussrate zu finden.

:::definizione{#scala-delle-portate titolo="Abflusskurve"}
Für einen bestimmten Querschnitt, Steigung $i$ und Koeffizient $k_s$, die Funktion
$$
Q(h) = k_s\,A(h)\,R(h)^{\frac{2}{3}}\,i^{\frac{1}{2}}
$$
Es heißt **Kanaldurchflussskala**. Es ist stark zu wachsen, weil bei dem Wachstum von $h$ wachsen sowohl die nasse Fläche als auch der hydraulische Radius; daher jeder Strecke entspricht nur eine gleichförmige Bewegungshöhe.

Die Durchflussskala wird ein für alle Mal für einen zugewiesenen Kanal verfolgt und ermöglicht es Ihnen, $h_0$ von $Q$ und umgekehrt zu lesen. In geschlossenen Abschnitten wie z. B. dem Kreisverkehr gilt die Monotonie bis zu dem Füllstand, in dem die nasse Kontur schneller wächst als die Fläche, über die die Strömung nicht mehr wächst.

::grafico{f="60*4*x*(4*x/(4+2*x))^(2/3)*0.0316228" xmin=0 xmax=2 ymin=0 ymax=16 nomi="h,Q" punti="1.2,7.52,pieno" segmenti="1.2,0,1.2,7.52;0,7.52,1.2,7.52" legenda="Q(h) = k_s\,A(h)\,R(h)^{\frac{2}{3}}\,i^{\frac{1}{2}}" titolo="Abflusskurve eines Rechteckgerinnes mit $b = 4\,\mathrm{m}$, $i = 0{,}001$ und $k_s = 60\,\mathrm{m^{1/3}/s}$. Zum Abfluss $Q = 7{,}52\,\mathrm{m^3/s}$ gehört $h_0 = 1{,}20\,\mathrm{m}$"}
:::

:::osservazione{#altezza-di-moto-uniforme titolo="Berechnung der Normalwassertiefe"}
Die Gleichung $Q(h_0) = Q$ hat keine allgemeine geschlossene Formlösung, da $h_0$ sowohl im Strömungsbereich als auch im hydraulischen Radius mit verschiedenen Exponenten erscheint. Wählen Sie die Versuchswerte von $h$, berechnen Sie $Q(h)$ und verengen Sie das Intervall, das die Lösung enthält, bis die berechnete Durchflussrate sich von der angegebenen Durchflussrate um weniger als die gewählte Toleranz unterscheidet.

Für einen rechteckigen Kanal kann die Formel neu angeordnet werden, um eine Iteration zu geben, die in wenigen Schritten zusammenläuft. Von $Q = k_s\,b\,h\left(\dfrac{b\,h}{b + 2h}\right)^{\frac{2}{3}} i^{\frac{1}{2}}$ erhält man
$$
h = \left(\frac{Q}{k_s\,b\,i^{\frac{1}{2}}}\right)^{\frac{3}{5}}\left(\frac{b + 2h}{b}\right)^{\frac{2}{5}} ,
$$
mit der vorherigen Schätzung rechts ersetzt. Eine erste Schätzung ergibt sich aus der sehr breiten Kanalannäherung $R \simeq h$, die $h \simeq \left(\dfrac{Q}{k_s\,b\,i^{\frac{1}{2}}}\right)^{\frac{3}{5}}$ ergibt.
:::

:::esempio{titolo="Iterative Bestimmung der Normalwassertiefe"}
Ein rechteckiger Kanal, der $b = 4\,\mathrm{m}$ breit ist, mit $i = 0{,}0005$ und $k_s = 75\,\mathrm{m^{1/3}/s}$, muss $Q = 6\,\mathrm{m^3/s}$ tragen. Es ist bekannt, dass
$$
\frac{Q}{k_s\,b\,i^{\frac{1}{2}}} = \frac{6}{75 \cdot 4 \cdot 0{,}02236} = 0{,}894 ,
$$
Die erste Schätzung ist also $h = 0{,}894^{\frac{3}{5}} = 0{,}935\,\mathrm{m}$. Die Flugbahn gibt in Ordnung $1{,}090\,\mathrm{m}$, $1{,}113\,\mathrm{m}$, $1{,}116\,\mathrm{m}$ und $1{,}117\,\mathrm{m}$; mit einer Toleranz von einem Millimeter stoppt hier. Die direkte Kontrolle
$$
A = 4{,}47\,\mathrm{m^2} ,
\qquad
R = 0{,}717\,\mathrm{m} ,
\qquad
Q = 75 \cdot 4{,}47 \cdot 0{,}717^{\frac{2}{3}} \cdot 0{,}02236 = 6{,}00\,\mathrm{m^3/s} ,
$$
$h_0 = 1{,}12\,\mathrm{m}$ und die mittlere Geschwindigkeit $v = 1{,}34\,\mathrm{m/s}$.
:::

## Hydraulisch günstigster Querschnitt

Unter den Teilen einer bestimmten Form und Fläche trägt man mehr Durchflussrate als die anderen. Da die Kosten für die Ausgrabung hauptsächlich vom Volumen und damit vom Querschnittsgebiet abhängen, ist diese Form auch hinsichtlich der Ausgrabungen die wirtschaftlichste.

:::richiamo{titolo="Minimalstellen einer differenzierbaren Funktion"}
$f$ kann zweimal unterschiedslos sein, und $x_0$ soll ein Innenpunkt mit $f'(x_0) = 0$ und $f''(x_0) > 0$ sein. Dann ist $x_0$ ein lokales Minimum von $f$. Wenn $f'$ zusätzlich links von $x_0$ negativ und rechts positiv ist, ist das Minimum im Intervall absolut. Siehe das Kapitel über Maxima und Minima in Mathematische Analyse 1.
:::

::::teorema{#massima-efficienza titolo="Hydraulisch günstigster Rechteckquerschnitt"}
Bei Rechteckquerschnitten mit spezifiziertem Fließquerschnitt $A$, Steigung $i$ und Koeffizient $k_s$ ist die gleichmäßige Durchflussrate am größten, wenn
$$
b = 2h ,
\qquad
R = \frac{h}{2} .
$$

Die Bedingung $b = 2h$ ist die Regel für die Dimensionierung der beschichteten rechteckigen Kanäle: die Verteilung des Durchflusses, die Festsetzung der Breite auf die doppelte Höhe des Projektwassers macht die Aushubfläche minimal. Für $Q = 5\,\mathrm{m^3/s}$, $i = 0{,}001$ und $k_s = 70\,\mathrm{m^{1/3}/s}$ hat der höchste Effizienzbereich $h = 1{,}24\,\mathrm{m}$ und $b = 2{,}49\,\mathrm{m}$.

:::dimostrazione
Die Idee ist, dass bei gleicher Fläche der Durchfluss nur von der nassen Kontur abhängt, so dass die Maximierung der Volumenstrom gleichbedeutend ist mit der Minimierung der Kontur.

Aus der Gauckler-Strickler-Gleichung, unter Verwendung von $R = \dfrac{A}{C}$,
$$
Q = k_s\,A\left(\frac{A}{C}\right)^{\frac{2}{3}} i^{\frac{1}{2}} = k_s\,A^{\frac{5}{3}}\,C^{-2/3}\,i^{\frac{1}{2}} .
$$
Da $A$, $k_s$ und $i$ zugeteilt werden, ist $Q$ eine abnehmende Funktion von $C$; daher ist $Q$ die höchste, wenn $C$ minimal ist.

Für einen Rechteckquerschnitt $A = b h$, also $b = \dfrac{A}{h}$ und
$$
C(h) = b + 2h = \frac{A}{h} + 2h ,
\qquad h > 0 .
$$
Die Ableitung ist $C'(h) = -\dfrac{A}{h^2} + 2$, die für $h = \sqrt{\dfrac{A}{2}}$ abgesagt wird, und ist negativ für $h$ niedriger als dieser Wert und positiv für $h$ höher. Die zweite Ableitung ist $C''(h) = \dfrac{2A}{h^3} > 0$, so dass der Punkt absolut minimal ist. Mit $A = 2h^2$ erhalten Sie $b = \dfrac{A}{h} = 2h$ und
$$
R = \frac{A}{C} = \frac{2h^2}{4h} = \frac{h}{2} .
$$
:::
::::

:::osservazione{#sezione-trapezia-ottima titolo="Hydraulisch günstigster Trapezquerschnitt"}
Das gleiche Verfahren für einen trapezförmigen Abschnitt mit vorgegebener Böschungsneigung $m$ ergibt
$$
b = 2h\left(\sqrt{1 + m^2} - m\right) ,
\qquad
R = \frac{h}{2} ,
$$
und der hydraulische Radius ist die Hälfte der Wasserhöhe wert, wie im rechteckigen Fall. Wenn der Schuh auch variieren lässt, ist die nasse Kontur bei $m = \dfrac{1}{\sqrt{3}}$ min., d. h. mit den geneigten Ufern von $60^\circ$ auf der Horizontalen, der entsprechende Abschnitt ist die Hälfte eines regelmäßigen Sechsecks und hat $b = 1{,}155\,h$. In den Kanälen auf der Erde hängt der Schuh vom Reibungswinkel des Bodens ab, so dass die Formel mit dem Wert von $m$ angewendet wird, der durch die Stabilität der Ufer auferlegt wird.
:::

:::attenzione
Der Abschnitt mit maximaler Wassereffizienz macht den nassen Bereich minimal, nicht die Gesamtkosten des Bauwerks. Ein rechteckiger Kanal $2{,}49\,\mathrm{m}$ breit und $1{,}24\,\mathrm{m}$ hoch hat Fläche $3{,}10\,\mathrm{m^2}$ und ring $4{,}98\,\mathrm{m}$; ein großer Abschnitt $4{,}00\,\mathrm{m}$, der den gleichen Umfang trägt, ist breiter zu graben, aber erfordert niedrigere Ufer und weniger dicke Wände. Die endgültige Wahl vergleicht die Kosten der Aushub mit der des Beschichtungsstücks und mit dem verfügbaren Platz.
:::

## Spezifische Energiehöhe

Bei Übergängen wie einem Bett Schritt oder Kontraktion, ist es bequem, Gesamtenergiehöhe relativ zum Kanal Bett zu messen, anstatt eine horizontale Datum.

:::definizione{#energia-specifica titolo="Spezifische Energiehöhe"}
Die **spezifische Energie** des offenen Kanalstroms ist die Gesamtenergiehöhe, der relativ zum Gerinnebett gemessen wird:
$$
E = h + \frac{v^2}{2g} = h + \frac{Q^2}{2\,g\,A(h)^2} .
$$

Die spezifische Energie unterscheidet sich von der Gesamtenergiehöhe für den Anteil des Fonds, d. h. $H = z_f + E$. Bei konstanter Durchflussmenge $E$ ist die Funktion der Wasserhöhe allein, so dass die Verbindung zwischen zwei benachbarten Abschnitten auf einer flachen Kurve liest. Für $Q = 10\,\mathrm{m^3/s}$ in einem rechteckigen Kanal breit $5\,\mathrm{m}$ und mit $h = 1{,}50\,\mathrm{m}$ ergibt $v = 1{,}33\,\mathrm{m/s}$ und $E = 1{,}50 + 0{,}091 = 1{,}59\,\mathrm{m}$.
:::

:::definizione{#numero-di-froude titolo="Froude-Zahl"}
Die **Froude-Nummer** eines offenen Kanals ist die dimensionslose Menge
$$
Fr = \frac{v}{\sqrt{g\,h_m}} ,
\qquad
h_m = \frac{A}{B} .
$$
Ersatz von $v = \dfrac{Q}{A}$ und $h_m = \dfrac{A}{B}$ gibt den entsprechenden Ausdruck
$$
Fr^2 = \frac{Q^2\,B}{g\,A^3} ,
$$
die verwendet wird, wenn der Abschnitt nicht rechteckig ist. Die Zahl der Froude vergleicht die Geschwindigkeit des Stroms mit der Geschwindigkeit, mit der kleine Störungen des freien Wasserspiegels verbreitet werden, und seine Position im Vergleich zu $1$ entscheidet, welches Ende des Kanals den Strom steuert.
:::

:::attenzione
Die Froude-Nummer verwendet die hydraulische Tiefe $h_m = \dfrac{A}{B}$, die in diesem nicht-Rechteckquerschnitt weniger als die Wassertiefe ist. In einem Trapezkanal mit $b = 1{,}00\,\mathrm{m}$, Schuh $m = 2$, $h = 1{,}00\,\mathrm{m}$ und $Q = 8{,}40\,\mathrm{m^3/s}$ ergibt sich $A = 3{,}00\,\mathrm{m^2}$, $B = 5{,}00\,\mathrm{m}$, $h_m = 0{,}600\,\mathrm{m}$ und $v = 2{,}80\,\mathrm{m/s}$
$$
Fr = \frac{2{,}80}{\sqrt{9{,}81 \cdot 0{,}600}} = 1{,}15 ,
$$
Und der Abfluss ist schießend. Die Wasserhöhe anstelle der durchschnittlichen Höhe würde $0{,}894$ erreichen, das heißt, eine falsche Klassifizierung.
:::

::::teorema{#stato-critico titolo="Minimum der spezifischen Energiehöhe und kritischer Zustand"}
Lassen Sie die Durchflussrate $Q$ in einem Kanal beliebigen Querschnitts angegeben werden, mit $A(h)$ differenzierbar und ansteigend und $\dfrac{dA}{dh} = B(h)$. Dann gilt
$$
\frac{dE}{dh} = 1 - \frac{Q^2 B}{g\,A^3} = 1 - Fr^2 ,
$$
und die Funktion $E(h)$ hat ein Minimum an der Tiefe $h_c$, für die $Fr = 1$. Die Tiefe $h_c$ ist die **Grenztiefe**, und der entsprechende Zustand ist *kritischer Fluss*.

Das Theorem sagt, dass das Minimum der spezifischen Energie und der Zustand $Fr = 1$ sind die gleiche Sache, so dass die kritische Höhe wird aus dem Zustand $Q^2 B = g A^3$, ohne die Kurve abgeleitet berechnet. Es ist wichtig, zu wissen, ob ein Übergang möglich ist: In einem Abschnitt, in dem die verfügbare spezifische Energie unter $E(h_c)$ fällt, wird der zugewiesene Durchfluss nicht überschritten.

:::dimostrazione
Differenzierung der spezifischen Energie in Bezug auf die Tiefe, halten die Durchflussrate konstant:
$$
\frac{dE}{dh} = \frac{d}{dh}\left(h + \frac{Q^2}{2\,g\,A^2}\right) = 1 - \frac{Q^2}{g\,A^3}\,\frac{dA}{dh} .
$$
Eine Erhöhung $dh$ in der Tiefe fügt einen Streifen von Breite $B$ und Höhe $dh$ zum Strömungsbereich, also $\dfrac{dA}{dh} = B$ und
$$
\frac{dE}{dh} = 1 - \frac{Q^2 B}{g\,A^3} = 1 - Fr^2 ,
$$
durch den vorhergehenden Ausdruck für die Froude-Nummer. Die Ableitung verschwindet, wenn und nur, wenn $Fr = 1$.

Es ist zu prüfen, dass der Punkt ist minimal. Das Verhältnis $\dfrac{A^3}{B}$ nimmt zu, da $A$ wächst und in den Abschnitten, die in den Kanälen verwendet werden, schneller als $B^{\frac{1}{3}}$; daher ist $Fr^2 = \dfrac{Q^2 B}{g A^3}$ absteigend und $\dfrac{dE}{dh} = 1 - Fr^2$ immer mehr. Dann ist die Ableitung negativ für $h < h_c$ und positiv für $h > h_c$, also ist $h_c$ ein absoluter Punkt. Außerdem $E \to +\infty$ für $h \to 0^+$, weil $A \to 0$ und der Begriff der Kinetik auseinander, und $h \to +\infty$, weil der erste Begriff divergiert; daher ist das Minimum innen.
:::
::::

::::teorema{#altezza-critica-rettangolare titolo="Grenztiefe im Rechteckquerschnitt"}
Betrachten Sie einen rechteckigen Kanal der Breite $b$ tragen Durchflussrate $Q$, und lassen $q = \dfrac{Q}{b}$ die Durchflussrate pro Einheit Breite sein. Dann gilt
$$
h_c = \sqrt[3]{\frac{Q^2}{g\,b^2}} = \sqrt[3]{\frac{q^2}{g}} ,
\qquad
E_{\min} = \frac{3}{2}\,h_c .
$$

Die beiden Formeln lösen die meisten Probleme bei der Prüfung der rechteckigen Kanäle: die erste gibt die kritische Höhe aus der einzigen Angabe der Durchflussmenge pro Breite Einheit, die zweite die minimale spezifische Energie, die für die Durchleitung benötigt wird. Für $b = 3\,\mathrm{m}$ und $Q = 6\,\mathrm{m^3/s}$ ergibt $q = 2\,\mathrm{m^2/s}$, also $h_c = 0{,}742\,\mathrm{m}$ und $E_{\min} = 1{,}11\,\mathrm{m}$.

:::dimostrazione
Für einen Rechteckquerschnitt $A = b h$ und $B = b$, so wird der Zustand $Q^2 B = g A^3$
$$
Q^2 b = g\,b^3 h_c^3 ,
$$
aus dem $h_c^3 = \dfrac{Q^2}{g\,b^2}$, die erste Formel. Der Zähler und Nenner von $b^2$ gibt $h_c^3 = \dfrac{q^2}{g}$ oder $q^2 = g\,h_c^3$ an.

Die spezifische Energie bei kritischem Durchfluss ist
$$
E_{\min} = h_c + \frac{q^2}{2\,g\,h_c^2} = h_c + \frac{g\,h_c^3}{2\,g\,h_c^2} = h_c + \frac{h_c}{2} = \frac{3}{2}\,h_c ,
$$
bei der $q^2 = g h_c^3$ ersetzt wurde. Somit entspricht bei kritischer Strömung die Geschwindigkeitshöhe der Hälfte der Wassertiefe.
:::
::::

## Strömender und schießender Abfluss

Das Zeichen $\dfrac{dE}{dh}$ teilt die Wassertiefen in zwei Bereiche, die sich durch Übergänge unterschiedlich verhalten.

:::definizione{#correnti-lente-e-veloci titolo="Strömender und schießender Abfluss"}
Der offene Kanalfluss wird als:

- **langsam** (oder subkritische) wenn $Fr < 1$, d. h. wenn $h > h_c$;
- **überkritische** (schnell) wenn $Fr > 1$, äquivalent $h < h_c$;
- kritisch, wenn $Fr = 1$, äquivalent $h = h_c$.

Die Gleichwertigkeit zwischen den beiden Schriften folgt von der Monotonie von $Fr$ zur Wasserhöhe, die in des Beweises des Theoremas auf dem Minimum der spezifischen Energie festgelegt wird. In einem langsamen Strom erhöht eine spezifische Energie, das Haar frei, weil $\dfrac{dE}{dh} > 0$; in einem schnellen Strom macht es herunter. Dieser Unterschied erklärt, warum eine Stufe am Boden der freie Wasserspiegel in einem langsamen Strom senkt und in einem schnellen Strom hebt.
:::

:::osservazione{#altezze-alternate titolo="Alternative Wassertiefen"}
Der Durchfluss für jeden Wert ist zuweisen $E > E_{\min}$ Gleichung $E(h) = E$ Es gibt zwei Lösungen: eine weniger als $h_c$, das ist eine schnelle Stromhöhe und eine größere als $h_c$, das ist eine langsame Stromhöhe. Die beiden Höhen werden **alterniert** und sind die beiden Wege, auf denen der gleiche Durchfluss dieselbe spezifische Energie trägt.

Die zwei Lösungen folgen der Entwicklung der Kurve: $E$ ist auf $(0, h_c)$, stark auf $(h_c, +\infty)$ gestiegen und neigt zu $+\infty$ zu beiden Extremen. Für den Rechteckquerschnitt sind die beiden Höhen durch Auflösung
$$
h^3 - E\,h^2 + \frac{q^2}{2g} = 0 ,
$$
die folgende Multiplikation von $E = h + \dfrac{q^2}{2 g h^2}$ mit $h^2$ ergibt. Die Gleichung hat drei echte Wurzeln; die negative Wurzel wird verworfen.

::grafico{curve="t+0.203874/t^2,t,0.25,2.3;t,t,0,2.3" xmin=0 xmax=2.6 ymin=0 ymax=2.3 nomi="E,h" punti="1.1123,0.7415,pieno;1.6,1.5107,pieno;1.6,0.4147,pieno" segmenti="1.6,0.4147,1.6,1.5107;0,0.7415,1.1123,0.7415" etichette="1.72,1.52,corrente lenta;1.72,0.42,corrente veloce;0.1,0.86,altezza critica" legenda="E(h) = h + \dfrac{q^2}{2\,g\,h^2};E = h" titolo="Spezifische Energie für $q = 2\,\mathrm{m^2/s}$. Zu $E = 1{,}60\,\mathrm{m}$ gehören die alternativen Wassertiefen $1{,}51\,\mathrm{m}$ und $0{,}415\,\mathrm{m}$. Das Minimum $E_{\min} = 1{,}11\,\mathrm{m}$ liegt bei $h_c = 0{,}742\,\mathrm{m}$"}
:::

:::esempio{titolo="Alternative Wassertiefe in einem Rechteckgerinne"}
In einem rechteckigen Kanal $b = 4\,\mathrm{m}$ breite fließt $Q = 10\,\mathrm{m^3/s}$ mit $h = 2{,}00\,\mathrm{m}$. $q = 2{,}50\,\mathrm{m^2/s}$, $v = 1{,}25\,\mathrm{m/s}$ und
$$
Fr = \frac{1{,}25}{\sqrt{9{,}81 \cdot 2{,}00}} = 0{,}282 ,
$$
Der Strom ist also **langsam**. Die spezifische Energie ist $E = 2{,}00 + 0{,}0797 = 2{,}08\,\mathrm{m}$ und die Gleichung $h^3 - 2{,}08\,h^2 + 0{,}319 = 0$ hat die zweite positive Wurzel $h' = 0{,}441\,\mathrm{m}$. In diesem Abschnitt wäre die Geschwindigkeit $v' = 5{,}67\,\mathrm{m/s}$ und die Zahl der Froude $2{,}73$, also ist die alternative Wassertiefe eine schnelle Stromhöhe, wie man erwartet, weil sie weniger als $h_c = 0{,}860\,\mathrm{m}$ ist.
:::

:::osservazione{#portata-a-energia-costante titolo="Durchfluss bei konstanter spezifischer Energiehöhe"}
Wenn bestimmte Energie anstelle von Durchflussrate fixiert wird, gibt seine Definition
$$
Q(h) = A(h)\sqrt{2g\,(E - h)} ,
\qquad 0 < h < E .
$$
Die Durchflussmenge ist nichts für $h = 0$, wo die Fläche abbricht, und sie ist nichts für $h = E$, wo die kinetische Höhe abbricht; zwischen den beiden Extremen hat eine maximale. Für den Rechteckquerschnitt $Q = b\,h\sqrt{2g(E-h)}$ und das Maximum fällt in $h = \dfrac{2}{3}E$, das heißt in der Höhe, die für diesen Umfang kritisch ist. Der kritische Zustand ist daher der einzige Zustand, in dem bei der spezifischen Energieversorgung die Durchflussrate nicht erhöht werden kann.
:::

## Grenzgefälle und Gerinnetyp

Die Normalwassertiefe hängt von der Neigung des Bodens und der Aushöhlung ab; die kritische Höhe hängt von der einzigen Durchflussrate und Geometrie ab. Ihr Vergleich rangiert den Kanal.

:::definizione{#pendenza-critica titolo="Grenzgefälle"}
Die **kritische Steigung** $i_c$ ist die Sohlenneigung, bei der Normalwassertiefe Grenztiefe entspricht. Es folgt aus der Gauckler-Strickler-Gleichung, die bei kritischem Durchfluss angewendet wird:
$$
i_c = \frac{Q^2}{k_s^2\,A_c^2\,R_c^{\frac{4}{3}}} = \frac{v_c^2}{k_s^2\,R_c^{\frac{4}{3}}} ,
$$
wobei $A_c$, $R_c$ und $v_c$ der Fließquerschnitt, der hydraulische Radius und die mittlere Geschwindigkeit sind, die in kritischer Tiefe berechnet werden.

Die kritische Steigung hängt von der Durchflussrate ab, da $h_c$ von der Durchflussrate abhängt, und daher kann der gleiche Kanal für einen bestimmten Bereich schwach und für einen anderen stark geneigt sein. Für einen rechteckigen Kanal, der $3\,\mathrm{m}$ breit ist, mit $Q = 6\,\mathrm{m^3/s}$ und $k_s = 70\,\mathrm{m^{1/3}/s}$, ergibt sich $h_c = 0{,}742\,\mathrm{m}$, $R_c = 0{,}496\,\mathrm{m}$, $v_c = 2{,}70\,\mathrm{m/s}$ und $i_c = 0{,}00378$.
:::

:::osservazione{#alvei-debole-forte titolo="Gerinne mit geringem und starkem Gefälle"}
Der Vergleich der Sohlenneigung mit der kritischen Neigung entspricht dem Vergleich der normalen und Grenztiefe:
$$
\begin{cases}
i < i_c & \Longrightarrow \quad h_0 > h_c \\[4pt]
i = i_c & \Longrightarrow \quad h_0 = h_c \\[4pt]
i > i_c & \Longrightarrow \quad h_0 < h_c
\end{cases}
$$
Im ersten Fall wird das Gerinne zu **schwach Neigung** und die gleichförmige Strömung ist ein strömender Abfluss; im dritten wird es zu **starke Hügel** und die gleichförmige Strömung ist ein schießender Abfluss. Die Implikation folgt aus der Tatsache, dass $Q(h)$ steigt: Wenn die Steigung unter $i_c$ fällt, erfordert der zugewiesene Volumenstrom einen größeren nassen Bereich, dann eine Höhe über $h_c$.

Die Unterscheidung regelt die Verfolgung der Profile der ständigen Bewegung und die Position der Kontrollquerschnitte, die im Thema der Profile der ständigen Bewegung und der hydraulischen Wechselsprung behandelt werden.
:::

:::esempio{titolo="Klassifikation eines Kanals"}
Ein rechteckiger Kanal, der $b = 2{,}50\,\mathrm{m}$ breit ist, mit $k_s = 60\,\mathrm{m^{1/3}/s}$ und Steigung $i = 0{,}010$, Tür $Q = 5\,\mathrm{m^3/s}$. Die kritische Höhe beträgt $h_c = 0{,}742\,\mathrm{m}$, von denen $A_c = 1{,}85\,\mathrm{m^2}$, $R_c = 0{,}465\,\mathrm{m}$, $v_c = 2{,}70\,\mathrm{m/s}$ und
$$
i_c = \frac{2{,}70^2}{60^2 \cdot 0{,}465^{\frac{4}{3}}} = 0{,}00560 .
$$
Da $i = 0{,}010 > i_c$, das Gerinne ist bei **starker Steigung**. Die Berechnung der Normalwassertiefe bestätigt die Schlussfolgerung, da sie $h_0 = 0{,}606\,\mathrm{m} < h_c$ und $Fr = 1{,}35$ ergibt, so dass die gleichförmige Strömung ein schießender Abfluss ist.
:::

## Ausbreitungsgeschwindigkeit kleiner Störungen

Die Froude-Zahl wurde als Verhältnis der Strömungsgeschwindigkeit zu einer charakteristischen Geschwindigkeit eingeführt. Diese Geschwindigkeit kann nun berechnet werden.

::::teorema{#celerita-delle-perturbazioni titolo="Ausbreitungsgeschwindigkeit kleiner Störungen"}
In einem rechteckigen Kanal, der Stillwasser der Tiefe $h$ enthält, eine Störung der freien Oberfläche mit einer Amplitude $\delta h$ klein im Vergleich zu $h$ Reisen mit Sellerität
$$
c = \sqrt{g\,h} .
$$
Für einen allgemeinen Abschnitt wird die gleiche Formel mit hydraulischer Tiefe, was $c = \sqrt{g\,h_m}$.

Die Formel gibt die Bedeutung der Zahl der Froude, weil $Fr = \dfrac{v}{c}$ und erklärt den Unterschied zwischen langsamen und schnellen Strömungen: In einem langsamen Strom geht die Störung mit Geschwindigkeit $c - v > 0$, in einem schnellen Strom wird in stromabwärts gezogen. Für $h = 1{,}20\,\mathrm{m}$ bekommen wir $c = 3{,}43\,\mathrm{m/s}$.

:::dimostrazione
Die Idee ist, das Phänomen von einem Verweis zu beobachten, der mit der Störung bewegt, weil in diesem Hinweis die Strömung ist dauerhaft und Sie können die Kontinuität und globale Gleichung anwenden.

Nehmen Sie einen solidarischen Bezug mit der Front der Störung. In ihm kommt das ungestörte Wasser mit Geschwindigkeiten $c$ und Höhe $h$, und kreuzt die Front mit Höhe $h + \delta h$ und Geschwindigkeit $c - \delta v$, wo $\delta v$ die Geschwindigkeit ist, die die Störung in der festen Referenz Wasser einprägt. Sowohl $b$ die Breite des Kanals. Die Kontinuitätsgleichung gibt
$$
c\,h = (c - \delta v)(h + \delta h) = c\,h + c\,\delta h - \delta v\,h - \delta v\,\delta h .
$$
Die Vernachlässigung des Produkts $\delta v\,\delta h$ ergibt $c\,\delta h = h\,\delta v$, also
$$
\delta v = \frac{c\,\delta h}{h} .
$$
Die globale Gleichung wird nun auf das Kontrollvolumen angewandt, das die Front enthält und auf die Richtung der Strömung projiziert wird. Die beiden Abschnitte sind mit einer hydrostatischen Verteilung ($\gamma\,\dfrac{b\,h^2}{2}$ und $\gamma\,\dfrac{b\,(h + \delta h)^2}{2}$) nach innen ausgerichtet; die Gewichtkomponente und die Wandfestigkeit sind auf einem kurzen Abschnitt unerheblich. Der Haushaltsplan ist
$$
\rho\,b\,c\,h\,\big[(c - \delta v) - c\big] = \gamma\,\frac{b\,h^2}{2} - \gamma\,\frac{b\,(h + \delta h)^2}{2} .
$$
Das Quadrat erweitern und $\delta h^2$ vernachlässigen ergibt $(h+\delta h)^2 - h^2 \simeq 2 h\,\delta h$, so
$$
-\rho\,c\,h\,\delta v = -\gamma\,h\,\delta h ,
$$
Das heißt, $\rho\,c\,\delta v = \gamma\,\delta h$ und damit $\delta v = \dfrac{g\,\delta h}{c}$, seit $\gamma = \rho g$. Die beiden Ausdrücke für $\delta v$ zu kreuzen, gibt
$$
\frac{c\,\delta h}{h} = \frac{g\,\delta h}{c} ,
$$
davon $c^2 = g\,h$ und damit $c = \sqrt{g\,h}$.
:::
::::

:::osservazione{#significato-di-froude titolo="Bedeutung der Froude-Zahl"}
Wenn sich das Wasser mit der mittleren Geschwindigkeit $v$ bewegt, haben die beiden an einem Punkt erzeugten Wellen Ausbreitungsgeschwindigkeiten $c - v$ für die stromaufwärts gerichtete Welle und $c + v$ für die stromabwärts gerichtete Welle. Das Zeichen der ersten hängt von der Froude-Nummer ab:

- In einem **langen Strom** ergibt sich $v < c$, dann $Fr < 1$ und die Störung geht zurück auf den Kanal, dann wird eine nach unten auferlegte Änderung, z. B. eine Schütztafel, sich nach oben fühlen.
- In einem Strom **schnell** ergibt $v > c$, dann $Fr > 1$ und beide Störungen gehen ins Tal, so dass der Strom wird durch das, was vorwärts geschieht gesteuert.

Für einen hohen Strom $1{,}30\,\mathrm{m}$ mit mittlerer Höhe $0{,}969\,\mathrm{m}$ und Geschwindigkeit $1{,}82\,\mathrm{m/s}$ beträgt $c = 3{,}08\,\mathrm{m/s}$ und $Fr = 0{,}591$: Die Störung geht mit Geschwindigkeit $1{,}26\,\mathrm{m/s}$ zurück und sinkt mit Geschwindigkeit $4{,}90\,\mathrm{m/s}$.

::schema{nodi="P,5,1.2" nomi=0 acqua="0,0 10,0 10,1.2 0,1.2" solidi="0,-0.7 10,-0.7 10,0 0,0" pelo="0,10,1.2,p_a = 0" frecce="4.2,0.6,5.8,0.6,v;4.4,1.65,2.9,1.65,c − v;5.6,1.65,7.1,1.65,c + v" etichette="5.0,2.2,perturbazione" riferimento=0 titolo="Zwei an einem Punkt erzeugte Störungen breiten sich mit der Geschwindigkeit $c - v$ stromaufwärts und $c + v$ stromabwärts aus"}
:::
