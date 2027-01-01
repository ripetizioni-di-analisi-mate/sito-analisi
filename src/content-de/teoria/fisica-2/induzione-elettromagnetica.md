---
titolo: "Elektromagnetische Induktion"
sommario: "Induktionsspannung durch Änderung des verketteten magnetischen Flusses, Spannung an einem bewegten Stab und einer rotierenden Leiterschleife, Induktivität, RL-Kreis und räumliche Verteilung der magnetischen Feldenergie."
---

## Flussverkettung und Induktionsgesetz von Faraday, Neumann und Lenz

In diesem Kapitel befinden sich die Stromkreise im Vakuum oder in Luft. Die Ströme ändern sich so langsam, dass wir die Gesetze für Gleichstromkreise zu jedem Zeitpunkt anwenden können. Man spricht vom quasistationären Fall.

:::richiamo{titolo="Fluss eines Vektorfeldes"}
Der Fluss eines Feldes $\vec{F}$ durch eine orientierte Oberfläche $S$ mit Einheit normal $\hat{n}$ ist $\displaystyle\iint_S \vec{F} \cdot \hat{n}\,dS$. Wenn das Feld gleichförmig ist und die Fläche mit der Fläche $A$ flach ist, entspricht der Fluss $F A\cos\theta$, wobei $\theta$ der Winkel zwischen $\vec{F}$ und $\hat{n}$ ist. Auf Oberflächen, Flüssen und Theoretikern von Gauss und Stokes von Analyse 2 wird auf das Thema verwiesen.
:::

:::definizione{#flusso-concatenato titolo="Verketteter magnetischer Strom"}
$\gamma$ sei ein orientierter geschlossener Stromkreis und $S$ sei eine Oberfläche, deren Grenze $\gamma$ ist, wobei die normale $\hat{n}$ mit der Orientierung von $\gamma$ durch die rechte Regel in Beziehung steht. Der **magnetische Fluss** mit $\gamma$ ist
$$
\Phi_B = \iint_S \vec{B} \cdot \hat{n}\,dS .
$$
Der Fluss von $\vec{B}$ durch eine geschlossene Fläche ist Null, nach Gauß' Gesetz für Magnetismus (siehe das Thema über Quellen des Magnetfeldes); daher $\Phi_B$ ist die gleiche für alle Oberflächen, deren Grenze $\gamma$ ist und nur von der Schaltung abhängig. Die Maßeinheit ist der **weber**, $1\,\mathrm{Wb} = 1\,\mathrm{T \cdot m^2}$. Bei einer Spule von $N$ gleichen Drehungen beträgt die Flussverkettung $N$ mal den Fluss durch eine Drehung; in einem homogenen Feld mit flachen Drehungen der Fläche $A$ entspricht sie $\Phi_B = N B A\cos\theta$.

::grafico{assi=0 vettori="-0.5,1.2,-0.5,3.2,B;3,2,2.3,3.21" linee="0.6,0 0.6,4.2;1.5,0 1.5,4.2;2.4,0 2.4,4.2;3.6,0 3.6,4.2;4.5,0 4.5,4.2;5.4,0 5.4,4.2;1.79,1.3 4.21,2.7" segmenti="3,2,3,3.4" punti="3,2,pieno" etichette="2.84,2.72,θ;1.95,3.3,n̂" xmin=-1.0 xmax=6.2 ymin=-0.3 ymax=4.5 uguale=1 titolo="Seitenansicht einer ebenen Schleife im homogenen Feld $\vec{B}$. Der verkettete Fluss ist $B A\cos\theta$, wobei $\theta$ der Winkel zwischen $\vec{B}$ und der Normalen $\hat{n}$ ist"}

:::

:::teorema{#legge-faraday titolo="Gesetz von Faraday-Neumann-Lenz"}
Es ist ein experimentelles Gesetz. Wenn der magnetische Fluss, der mit einem Stromkreis verbunden ist, in der Zeit variiert, wird eine **induzierte elektrische Kraft** in der Schaltung erzeugt,
$$
\mathcal{E} = -\frac{d\Phi_B}{dt} ,
$$
bei einer positiven Wirkung von $\mathcal{E}$ in Richtung des Kreises, der mit dem normalen $\hat{n}$ durch die rechte Regel verbunden ist. Das Emf wird durch die Geschwindigkeit bestimmt, mit der sich der Fluss ändert, unabhängig vom Wert des Flusses; das Minuszeichen drückt Lenz' Gesetz über die Richtung des induzierten Stromes aus. Wenn der Fluss während des Intervalls $\Delta t$ gleichmäßig schwankt, entspricht der emf $-\dfrac{\Delta\Phi_B}{\Delta t}$; im Allgemeinen ist dieser Wert der **Durchschnitt emf**.

Wenn beispielsweise das Feld senkrecht zu einer Spule von $100$ Umdrehungen mit Fläche $20\,\mathrm{cm^2}$ gleichmäßig von $0$ auf $0{,}60\,\mathrm{T}$ in $0{,}15\,\mathrm{s}$ zunimmt, steigt die Flussverkettung um $100 \cdot 20 \cdot 10^{-4} \cdot 0{,}60\,\mathrm{Wb} = 0{,}12\,\mathrm{Wb}$ und die Größe des Emf beträgt $\dfrac{0{,}12}{0{,}15}\,\mathrm{V} = 0{,}80\,\mathrm{V}$.
:::

:::osservazione{#modi-di-variare-il-flusso titolo="Möglichkeiten, den Fluss zu verändern"}
Für eine flache Schleife in einem homogenen Feld haben wir $\Phi_B = B A\cos\theta$, so dass der Fluss variiert, wenn mindestens einer der drei Faktoren ändert.

- Der Betrag der Feldstärke variiert, zum Beispiel, weil der Strom, der es erzeugt, variiert oder weil ein Magnet sich nähert; die Schleife ist in Ruhe.
- Die Luftfläche wird verändert, wie wenn ein Gitter auf zwei Leitschienen fließt; dann wird von f.e.m. gesprochen. *motiviell*.
- Der Winkel $\theta$ variiert, wie in einer im Feld rotierenden Schleife; dies ist das Prinzip des Lichtmaschines.

Das Faraday-Neumann-Lenz-Gesetz beschreibt alle drei Fälle mit der gleichen Formel. Im ersten Fall ist die emf auf ein induziertes elektrisches Feld zurückzuführen; in den anderen beiden ist sie auf die Lorentzkraft auf die Ladungen des bewegten Leiters zurückzuführen.
:::

## Induktionsstrom und Lenzsche Regel

:::definizione{#corrente-indotta titolo="Induktionsstrom"}
Wenn der Kreis, in dem die induzierte emf $\mathcal{E}$ erzeugt wird, geschlossen ist und einen Gesamtwiderstand von $R$ aufweist und die Selbstinduktion des Kreises vernachlässigbar ist, ist der **induzierte Strom** in ihm
$$
i = \frac{\mathcal{E}}{R} = -\frac{1}{R}\,\frac{d\Phi_B}{dt} .
$$
Der induzierte Strom existiert nur solange der Fluss variiert. Wenn die Schaltung offen ist, wird eine potentielle Differenz gleich $\mathcal{E}$ über den Spalt gemessen, während der Strom gleich Null ist.
:::

::::teorema{#carica-indotta titolo="Verschleppte Ladung (Gesetz von Felici)"}
Betrachten wir einen Widerstandskreis $R$ mit vernachlässigbarer Selbstinduktion, dessen Flussverkettung sich vom Wert $\Phi_1$ zum Zeitpunkt $t_1$ zum Wert $\Phi_2$ zum Zeitpunkt $t_2$ ändert. Die Ladung, die während des Intervalls $[t_1, t_2]$ durch einen Querschnitt des Stromkreises geht, ist
$$
q = \int_{t_1}^{t_2} i\,dt = -\frac{\Phi_2 - \Phi_1}{R} .
$$
Die Ladung hängt nur von der Veränderung des Flusses ab, unabhängig von der Geschwindigkeit, mit der sie auftritt, und aus diesem Grund ermöglicht eine Messung der Ladung die Messung eines Magnetfeldes. Wenn ein Kreisrad mit Radius $5{,}0\,\mathrm{cm}$ und Widerstand $0{,}20\,\mathrm{\Omega}$ aus einem senkrechten Feld von $0{,}40\,\mathrm{T}$ herausgezogen wird, hat die Ladung, die durch ihn verläuft, Betrag $\dfrac{0{,}40 \cdot \pi \cdot 0{,}050^2}{0{,}20}\,\mathrm{C} \approx 16\,\mathrm{mC}$, ob die Extraktion langsam oder schnell ist.

:::dimostrazione
Durch die Definition des induzierten Stroms $i = -\dfrac{1}{R}\,\dfrac{d\Phi_B}{dt}$ ist $R$ konstant. Die Integration zwischen $t_1$ und $t_2$ durch das grundlegende Theorem der Kalkül erhalten wir
$$
q = -\frac{1}{R} \int_{t_1}^{t_2} \frac{d\Phi_B}{dt}\,dt = -\frac{\Phi_2 - \Phi_1}{R} .
$$
:::
::::

:::osservazione{#legge-di-lenz titolo="Auf dem Weg zum Strom (Längsmannsgesetz)"}
Wegen des Minuszeichens im Faraday-Neumann-Lenz-Gesetz fließt der induzierte Strom in die Richtung, in der das erzeugte Magnetfeld gegen die **Änderung** des Flusses, der es erzeugte, strömt. In der Praxis geht man in drei Schritten vor: festzustellen, ob der Fluss durch den Stromkreis steigt oder abnimmt; die Richtung des induzierten Feldes innerhalb des Stromkreises abzuleiten, gegenüber dem äußeren Feld, wenn der Fluss zunimmt und in die gleiche Richtung, wenn er abnimmt; die Richtung des Stromes mit der rechten Regel zu erhalten.

Das Lenz-Gesetz ist eine Folge der Energieerhaltung. Wenn der induzierte Strom die Veränderung des Flusses verstärkt, würde die Veränderung von selbst wachsen und der Stromkreis würde elektrische Energie produzieren, ohne Arbeit von außen zu empfangen.

::grafico{assi=0 curve="2*cos(t),2*sin(t),0,6.29" vettori="-0.7,2,0.7,2,i;0.7,-2,-0.7,-2" etichette="-1.1,1.0,⊙;1.1,1.0,⊙;-1.1,-1.0,⊙;1.1,-1.0,⊙;-2.9,1.6,⊙;2.9,1.6,⊙;-2.9,-1.6,⊙;2.9,-1.6,⊙;0,-0.05,⊗ B′;2.75,0.3,B ⊙" xmin=-3.4 xmax=3.4 ymin=-2.6 ymax=2.6 uguale=1 titolo="Das äußere Feld $\vec{B}$ aus der Blattebene heraus wächst. Der Induktionsstrom fließt im Uhrzeigersinn und erzeugt innerhalb der Schleife das nach innen gerichtete Feld $\vec{B}\,'$, das der Flusszunahme entgegenwirkt"}

:::

:::attenzione{#lenz-variazione}
Das induzierte Feld ist dem *Veränderung* im Fluss entgegengesetzt, und daher ist es in der gleichen Richtung wie das äußere Feld, wenn das letztere abnimmt. Wenn das äußere Feld in der Abbildung abnimmt, würde der äußere Fluss abnehmen; der induzierte Strom würde gegen den Uhrzeigersinn fließen und ein äußeres Feld erzeugen, in derselben Richtung wie $\vec{B}$, was den Rückgang teilweise ausgleicht.
:::

## Bewegungsinduktion

:::richiamo{titolo="Lorentzkraft"}
Auf einer Ladung $q$, die sich mit $\vec{v}$ Geschwindigkeit in einem Magnetfeld $\vec{B}$ bewegt, wirkt die Kraft $\vec{F} = q\,\vec{v} \times \vec{B}$; auf einen geraden Draht von $\ell$ Länge, der von $I$ in einem homogenen Feld verläuft, wirkt die Kraft $\vec{F} = I\,\vec{\ell} \times \vec{B}$ mit $\vec{\ell}$, der wie der Strom ausgerichtet ist. Siehe das Thema über das Magnetfeld und die Lorentz-Kraft.
:::

::::teorema{#fem-mozionale titolo="F.e.m. eines bewegte Leiterstäbe"}
Ein gerader leitfähiger Stab von $\ell$ Länge zieht mit $\vec{v}$ Geschwindigkeit konstant in ein homogenes Magnetfeld $\vec{B}$, mit $\vec{v}$, $\vec{B}$ und dem senkrechten Gitter zu zwei zu zwei. Die elektrische Kraft, die zwischen den Enden des Stabes erzeugt wird, ist
$$
\mathcal{E} = B \ell v .
$$
Schließt der Stab einen Kreis durch Schieben auf zwei leitenden Schienen, so erhält er denselben emf aus dem Faraday-Neumann-Lenz-Gesetz, weil sich der Bereich des Kreises verändert. Ein langes Gitter $20\,\mathrm{cm}$, das sich bei $3{,}0\,\mathrm{m/s}$ in einem Feld von $0{,}50\,\mathrm{T}$ bewegt, hat die Führer der F.E.M. $0{,}50 \cdot 0{,}20 \cdot 3{,}0\,\mathrm{V} = 0{,}30\,\mathrm{V}$.

::grafico{assi=0 linee="0,2 7,2;0,0 7,0;0,2 0,1.6 0.3,1.5 -0.3,1.3 0.3,1.1 -0.3,0.9 0.3,0.7 -0.3,0.5 0,0.4 0,0" poligoni="4.42,-0.3 4.58,-0.3 4.58,2.3 4.42,2.3" vettori="4.7,1.3,5.9,1.3,v;4.3,0.7,3.1,0.7,F;3.0,2.3,1.8,2.3,i" etichette="-0.75,1.0,R;1.4,1.4,⊗;2.6,1.4,⊗;1.4,0.6,⊗;2.6,0.6,⊗;5.6,0.5,⊗;6.6,1.5,⊗;6.6,0.5,⊗;4.85,-0.35,ℓ;6.8,2.4,B ⊗" xmin=-1.2 xmax=7.2 ymin=-0.7 ymax=2.8 uguale=1 titolo="Ein Stab bewegt sich auf zwei Schienen im in die Blattebene gerichteten Feld $\vec{B}$ nach rechts. Der Induktionsstrom fließt gegen den Uhrzeigersinn und die Magnetkraft $\vec{F}$ auf den Stab hemmt die Bewegung"}

:::dimostrazione
Die freien Ladungen der Stange, die sich mit ihr bewegen, unterliegen der **Lorentz-Kraft** $q\,\vec{v} \times \vec{B}$. Da $\vec{v}$ und $\vec{B}$ senkrecht sind, hat die Kraft eine Stärke von $q v B$ und ist entlang der Stange gerichtet. Die emf ist die Arbeit pro Einheit Ladung durch diese Kraft entlang der Stange durchgeführt, daher
$$
\mathcal{E} = \frac{q v B\,\ell}{q} = B \ell v .
$$
In der Schaltung, die von den Schienen geschlossen wird, lassen $x$ den Abstand der Stange von der festen Seite sein; der Bereich der Schaltung ist $\ell x$ und mit der normalen Parallele zu $\vec{B}$ ist der Fluss $\Phi_B = B \ell x$. Nach dem**Faraday-Neumann-Lenz-Gesetz** ist die Größe des Emf $\left| \dfrac{d\Phi_B}{dt} \right| = B \ell \dfrac{dx}{dt} = B \ell v$, in Übereinstimmung mit der vorherigen Berechnung.
:::
::::

:::osservazione{#fem-mozionale-generale titolo="Fakultativ im Allgemeinen"}
Wenn sich ein Stromkreis oder ein Teil davon in einem statischen Magnetfeld bewegt, ist der Emf der geschlossene Strom der Lorentzkraft pro Ladung:
$$
\mathcal{E} = \oint_\gamma \left( \vec{v} \times \vec{B} \right) \cdot d\vec{\ell} ,
$$
wobei $\vec{v}$ die Geschwindigkeit des Elements $d\vec{\ell}$ ist. Nur die beweglichen Teile tragen dazu bei. Für einen Ständer von $\ell$ Länge, der mit einer Winkelgeschwindigkeit von $\omega$ um ein Extrem dreht, in einer Ebene senkrecht zu einem homogenen Feld, hat der Abschnitt $s$ von der Achse Geschwindigkeit $\omega s$, daher
$$
\mathcal{E} = \int_0^\ell B\,\omega s\,ds = \frac{1}{2} B \omega \ell^2 .
$$
Für $B = 0{,}40\,\mathrm{T}$, $\ell = 0{,}50\,\mathrm{m}$ und $\omega = 20\,\mathrm{rad/s}$ erhalten wir $\mathcal{E} = 1{,}0\,\mathrm{V}$. Das gleiche Ergebnis gilt für die Faraday-Diskette, eine um die eigene Achse rotierende leitfähige Scheibe mit Radius $\ell$, zwischen Zentrum und Rand.
:::

## Kräfte und Energiebilanz eines Leiterstabs auf Schienen

:::richiamo{titolo="Lineare Differentialgleichungen der ersten Ordnung"}
Die Gleichung $y' + a\,y = b$ mit $a \neq 0$ und $b$ Konstanten, mit der Ausgangsbedingung $y(0) = y_0$, hat die einzigartige Lösung
$$
y(t) = \frac{b}{a} + \left( y_0 - \frac{b}{a} \right) e^{-a t} .
$$
Wenn $a > 0$, die Lösung neigt zum Wert $\dfrac{b}{a}$ als $t \to +\infty$. Siehe das Thema über Differentialgleichungen in Mathematische Analyse 1.
:::

::::teorema{#sbarretta-su-binari titolo="Gitter auf Gleisen"}
Zwei parallel verlaufende horizontale Führungsschienen, ein Abstand $\ell$ voneinander, werden durch einen Widerstand $R$ geschlossen und in ein homogenes Feld $\vec{B}$ senkrecht zur Ebene eingetaucht. Eine leitfähige Schranke der Masse $m$ fließt  Reibungslos auf den Gleisen, senkrecht zu ihnen, und im Augenblick $t = 0$ Geschwindigkeit $v_0$. Die Widerstände der Schienen, des Stabes und der Selbstinduktion sind vernachlässigbar. Dann wird der Stab der magnetischen Bremskraft der Größe unterworfen
$$
F = \frac{B^2 \ell^2 v}{R} ,
$$
und die Geschwindigkeit nach dem Gesetz sinkt
$$
v(t) = v_0\,e^{-\frac{t}{\tau}} , \qquad \tau = \frac{m R}{B^2 \ell^2} .
$$
Die Stange hält nur asymptotisch, nachdem sie den Abstand $v_0 \tau$ bedeckt hat. Mit $m = 0{,}10\,\mathrm{kg}$, $R = 0{,}50\,\mathrm{\Omega}$, $B = 0{,}50\,\mathrm{T}$, $\ell = 0{,}40\,\mathrm{m}$ und $v_0 = 2{,}0\,\mathrm{m/s}$ haben wir $\tau = 1{,}25\,\mathrm{s}$, und die zurückgelegte Strecke ist $2{,}5\,\mathrm{m}$.

::grafico{f="exp(-x)+0*sqrt(x)" segmenti="0,1,1,0" punti="0,1,pieno;1,0.368,pieno" xmin=-0.3 xmax=4.6 ymin=-0.2 ymax=1.3 nomi="t,v" legenda="v(t) = v_0\,e^{-\frac{t}{\tau}}" titolo="Stabgeschwindigkeit in Einheiten von $v_0$ mit Zeit in Einheiten von $\tau$. Die Anfangstangente schneidet die Zeitachse bei $t = \tau$, wo $v = \dfrac{v_0}{e} \approx 0{,}37\,v_0$ gilt"}

:::dimostrazione
Durch das Theorem auf dem Emf eines beweglichen Stabes, wirkt das Emf $B \ell v$ in der Schaltung, so dass der Strom $I = \dfrac{B \ell v}{R}$ fließt. Die Stange, die den Strom trägt, unterliegt der Kraft $I\,\vec{\ell} \times \vec{B}$, der Magnitude $I \ell B = \dfrac{B^2 \ell^2 v}{R}$; nach Lenz' Gesetz widersetzt sich die Kraft der Bewegung, weil der induzierte Strom der Zunahme im Bereich des Stromkreises entgegensteht. Das Gewicht und die Normalkraft der Schienen sind senkrecht zur Bewegung, daher **Newtons zweites Gesetz** entlang der Schienen gibt
$$
m\,\frac{dv}{dt} = -\frac{B^2 \ell^2}{R}\,v
\quad\Longrightarrow\quad
\frac{dv}{dt} + \frac{1}{\tau}\,v = 0 .
$$
Dies ist eine lineare Gleichung erster Ordnung mit $a = \dfrac{1}{\tau}$ und $b = 0$, also bei $v(0) = v_0$ ist die Lösung $v(t) = v_0\,e^{-\frac{t}{\tau}}$. Die zurückgelegte Strecke ist $\displaystyle\int_0^{+\infty} v_0\,e^{-\frac{t}{\tau}}\,dt = v_0 \tau$.
:::
::::

:::osservazione{#bilancio-energetico-sbarretta titolo="Energiebilanz"}
Die Kraft der magnetischen Bremskraft beträgt $-F v = -\dfrac{B^2 \ell^2 v^2}{R}$, die Leistung im Widerstand durch Joule-Heizung $R I^2 = \dfrac{B^2 \ell^2 v^2}{R}$. Die beiden Kräfte sind gleich groß, so dass die kinetische Energie, die der Stab verloren hat, vollständig in Wärme im Widerstand umgewandelt wird; für den gestarteten Stab beträgt die Gesamtwärme $\dfrac{1}{2} m v_0^2$. Hält eine externe Kraft den Stab stattdessen bei konstanter Geschwindigkeit, muss er die Bremskraft ausgleichen, und seine Leistung $F v$ entspricht der elektrischen Leistung $\mathcal{E} I$, die an den Stromkreis abgegeben wird.

Auf senkrechten Schienen, mit fallendem Stab, ist das Gewicht $mg$ konstant und die Bremskraft wächst mit der Geschwindigkeit; der Stab erreicht die **terminale Geschwindigkeit**, bei der die beiden Kräfte gleich, $v_{\text{Grenz}} = \dfrac{m g R}{B^2 \ell^2}$.
:::

## Rotierende Leiterschleife und Wechselstromgenerator

::::teorema{#spira-rotante titolo="F.e.m. in einer rotierenden Luft"}
Eine Spule von $N$ flachen Spirie-Bereich $A$ dreht mit konstanter Winkelgeschwindigkeit $\omega$ um eine Achse, die senkrecht zu einem homogenen Magnetfeld $\vec{B}$ verläuft, und in Augenblick $t = 0$ ist die normale zu den Spirie-Bereichen parallel $\vec{B}$. Dann ist das induzierte Emf in der Spule
$$
\mathcal{E}(t) = N B A \omega \sin(\omega t) .
$$
Die emf ist **alternierend**, mit maximalem Wert $\mathcal{E}_{\max} = N B A \omega$ und Frequenz gleich der Rotationsfrequenz $f = \dfrac{\omega}{2\pi}$. Der Maximalwert tritt auf, wenn die Ebene der Drehungen parallel zu $\vec{B}$ ist, d.h. wenn der Fluss Null ist und am schnellsten variiert. Für eine Spule von $100$ Umdrehungen von der Fläche $0{,}010\,\mathrm{m^2}$ rotieren bei $50$ Umdrehungen pro Sekunde in einem Feld von $0{,}20\,\mathrm{T}$ haben wir $\omega = 2\pi \cdot 50\,\mathrm{rad/s}$ und $\mathcal{E}_{\max} \approx 63\,\mathrm{V}$.

::grafico{f="cos(x);sin(x)" xmin=-0.4 xmax=13.2 ymin=-1.5 ymax=1.7 nomi="ωt,y" legenda="\dfrac{\Phi_B}{NBA};\dfrac{\mathcal{E}}{NBA\omega}" titolo="Verketteter Fluss und Induktionsspannung der rotierenden Schleife, jeweils auf den Höchstwert bezogen. Der Spannungsbetrag ist bei verschwindendem Fluss maximal"}

:::dimostrazione
In der Sekunde $t$ ist der Winkel zwischen dem normalen und dem Feld $\theta = \omega t$, also ist der verkettete Strom $\Phi_B(t) = N B A\cos(\omega t)$. Nach dem **Faraday-Neumann-Lenz-Gesetz**
$$
\mathcal{E}(t) = -\frac{d\Phi_B}{dt} = N B A \omega \sin(\omega t) .
$$
:::
::::

:::osservazione{#alternatore titolo="Wechselstromgenerator"}
Ein **Generator** ist eine Spule, die durch eine Turbine oder einen Motor in einem Magnetfeld gedreht wird, wobei die Leiter durch schleichende Kontakte mit dem äußeren Stromkreis verbunden sind. Wenn der externe Stromkreis ein Widerstandswiderstand $R$ ist und der spezifische Widerstand der Spule unerheblich ist, beträgt die momentane Leistung $\dfrac{\mathcal{E}^2}{R} = \dfrac{\mathcal{E}_{\max}^2}{R}\sin^2(\omega t)$; da der Mittelwert $\sin^2(\omega t)$ über einen Zeitraum $\dfrac{1}{2}$ beträgt, ist die mittlere Leistung durchschnittlich
$$
P_m = \frac{\mathcal{E}_{\max}^2}{2 R} .
$$
Nach Lenz' Gesetz sind die magnetischen Kräfte auf der Stromträgerspule gegen die Rotation; der Motor muss daher ein Drehmoment liefern, und die mechanische Leistung, die er verbraucht, entspricht der elektrischen Leistung. Für rms Werte und Wechselstromkreise siehe das Thema elektrische Schwingungen und Wechselstromkreise.
:::

## Induziertes elektrisches Feld

:::richiamo{titolo="Stokes-Zirkulation und Theoretik"}
Die Zirkulation eines Feldes $\vec{F}$ entlang einer geschlossenen Kurve $\gamma$ ist die Linie integral $\displaystyle\oint_\gamma \vec{F} \cdot d\vec{\ell}$. Durch Stokes' Theorem, wenn $S$ ist eine Oberfläche mit Grenze $\gamma$ und konsistente Orientierung, $\displaystyle\oint_\gamma \vec{F} \cdot d\vec{\ell} = \iint_S (\nabla \times \vec{F}) \cdot \hat{n}\,dS$. Siehe die Mathematische Analyse 2 Themen zu Kurven und Linien Integrale und auf Oberflächen, Flüsse und die Theoreme von Gauß und Stokes.
:::

:::teorema{#faraday-forma-integrale titolo="Gesetz von Faraday in voller Form"}
Dies ist ein Postulat des Elektromagnetismus, das das Faraday-Neumann-Lenz-Gesetz auch ohne Leiter auf jede geschlossene Kurve ausdehnt. Für jede stationäre, orientierte geschlossene Kurve $\gamma$, Grenze einer Oberfläche $S$,
$$
\oint_\gamma \vec{E} \cdot d\vec{\ell} = -\frac{d}{dt} \iint_S \vec{B} \cdot \hat{n}\,dS .
$$
Ein variabler Magnetfeld erzeugt somit einen **induzierten elektrischen Feld**, das auch dort existiert, wo es weder Ladungen noch Leiter gibt; ein $\gamma$ langer Leiter zeigt seine Anwesenheit mit einem Strom. Durch Stokes' Theorem ist das Gesetz äquivalent zu der lokalen Form $\nabla \times \vec{E} = -\dfrac{\partial \vec{B}}{\partial t}$, die eine von Maxwells Gleichungen ist; siehe das Thema über Maxwells Gleichungen und elektromagnetische Wellen.
:::

:::attenzione{#campo-indotto-non-conservativo}
Das induzierte elektrische Feld ist *nicht* konservativ, und das elektrische Potential ist nicht dafür definiert. Entlang des Kreisradius $r$ koaxial mit einem Magneten, in dem das Feld variiert, ist die Zirkulation von $\vec{E}$ ungleich Null; daher hängt die Arbeit, die durch das Feld auf einer Ladung durchgeführt wird, die sich von einem Punkt $P$ zu einem Punkt $Q$ des Kreises bewegt, vom Bogen ab, und es gibt keine Funktion $V$ mit $\vec{E} = -\nabla V$. Das elektrostatische Feld, das durch stationäre Ladungen erzeugt wird, hat stattdessen Nullzirkulation, wie im Thema elektrisches Potential zu sehen ist.
:::

::::teorema{#campo-indotto-solenoide titolo="Von einer Zylinderspule induziertes elektrisches Feld"}
Ein unendlich gerades Magnetoid mit Radius $a$ enthält ein homogenes Magnetfeld $B(t)$, parallel zur Achse, das sich in der Zeit ändert; außen ist das Magnetfeld gleich Null. Dann sind die Feldlinien von dem induzierten elektrischen Feld coaxiale Kreise mit dem Magneten und, im Abstand $r$ von der Achse, ist die Größe von dem Feld
$$
E(r) =
\begin{cases}
\dfrac{r}{2} \left| \dfrac{dB}{dt} \right| & \text{falls } r \leq a \\[10pt]
\dfrac{a^2}{2 r} \left| \dfrac{dB}{dt} \right| & \text{falls } r \geq a
\end{cases}
$$
Das Feld wächst linear im Inneren, ist maximal an der Oberfläche des Magnets und sinkt als $\dfrac{1}{r}$ außen, wo das Magnetfeld Null ist. Mit $a = 2{,}0\,\mathrm{cm}$ und $\left| \dfrac{dB}{dt} \right| = 0{,}50\,\mathrm{T/s}$ ergibt das Feld $2{,}5\,\mathrm{mV/m}$ bei $1{,}0\,\mathrm{cm}$ und $4{,}0\,\mathrm{cm}$ bei der Achse und $5{,}0\,\mathrm{mV/m}$ an der Oberfläche.

::grafico{f="min(x,1/x)" segmenti="1,0,1,1" xmin=-0.3 xmax=4.6 ymin=-0.2 ymax=1.3 nomi="r,E" legenda=0 titolo="Betrag des induzierten elektrischen Felds als Funktion des Achsabstands $r$ mit $r$ in Einheiten des Radius $a$ und $E$ in Einheiten von $\dfrac{a}{2} \left| \dfrac{dB}{dt} \right|$"}

:::dimostrazione
Das System ist invariant unter Rotationen um die Achse und Verschiebungen entlang der Achse, so dass die Feldlinien des induzierten Feldes koaxiale Kreise sind und die Größe $E$ nur von $r$ abhängt. Wir wenden **Faradays Gesetz in integraler Form** auf den Kreis des Radius $r$ an, so dass die Normale auf die Scheibe in die gleiche Richtung wie $\vec{B}$ ist. Das Feld $\vec{E}$ ist Tangente und hat eine konstante Größe entlang des Kreises, daher entspricht die Zirkulation $2\pi r\,E$ bis zu Zeichen. Der magnetische Fluss ist $\pi r^2 B$, wenn $r \leq a$, und $\pi a^2 B$, wenn $r \geq a$, da außerhalb des Magneten das Feld Null ist. Die Größen, die wir erhalten, werden gleichgestellt
$$
2\pi r\,E = \pi r^2 \left| \frac{dB}{dt} \right|
\quad \text{oder} \quad
2\pi r\,E = \pi a^2 \left| \frac{dB}{dt} \right| ,
$$
Die beiden Ausdrücke von $E(r)$ folgen.
:::
::::

:::osservazione{#correnti-parassite titolo="Eddy-Ströme"}
In einem leitenden Block, der sich in einem Magnetfeld bewegt, oder der sich in einem unterschiedlichen Feld befindet, treibt das induzierte elektrische Feld geschlossene Ströme innerhalb des Materials, genannt **Wirbelströme** oder Foucault-Ströme. Nach Lenz' Gesetz widersetzen sie sich der Ursache, die sie erzeugt, so dass sie den Leiter verlangsamen, und sie lösen Energie durch Joule Heizung. Der erste Effekt wird in elektromagnetischen Bremsen, der zweite in Induktionskochplatten ausgenutzt. In Transformatorkernen sind Wirbelströme ein Defekt, und sie werden durch den Bau des Kerns aus Kaschierungen voneinander isoliert reduziert.
:::

## Selbstinduktion und Induktivität

:::definizione{#induttanza titolo="Induktivität"}
Ein Stromkreis, der durch den Strom $i$ gefahren wird, erzeugt ein Magnetfeld, das nach dem Biot-Savart-Gesetz an jedem Punkt $i$ proportional ist; daher ist auch der Strom des eigenen mit dem Stromkreis verbundenen Feldes proportional zu $i$. Der **Induktivitäts-** (oder Selbstinduktivitätskoeffizient) des Stromkreises ist die Konstante
$$
L = \frac{\Phi_B}{i} ,
$$
wobei $\Phi_B$ der selbstverkettete Fluss ist. Im Vakuum $L$ hängt nur von der Form und Größe der Schaltung ab. Die Maßeinheit ist die **Henry**, $1\,\mathrm{H} = 1\,\mathrm{Wb/A} = 1\,\mathrm{V \cdot s/A}$. Ein Bauteil, das dazu bestimmt ist, eine bemerkenswerte Inspiration zu haben, gewöhnlich eine Spule, wird als Induktor bezeichnet.
:::

::::teorema{#fem-autoindotta titolo="Selbstinduktionsspannung"}
Wenn der Strom in einem starren Stromkreis der Induktivität $L$ in der Zeit variiert, ist die selbstinduzierte Emf, die in der Schaltung erzeugt wird,
$$
\mathcal{E}_L = -L\,\frac{di}{dt} .
$$
Nach Lenz' Gesetz widersetzt sich das selbstinduzierte Emf der Änderung des Stromes; Induktivität ist daher das elektrische Analog der Masse, das sich der Änderung der Geschwindigkeit widersetzt. Wenn der Strom in einer Spule mit $L = 0{,}20\,\mathrm{H}$ um $50\,\mathrm{A}$ pro Sekunde ansteigt, wird ein Emf von der Stärke $0{,}20 \cdot 50\,\mathrm{V} = 10\,\mathrm{V}$ über sie erzeugt, das gegen den Strom gerichtet ist.

:::dimostrazione
Der selbstvernetzte Fluss ist $\Phi_B = L i$, und $L$ ist konstant, weil der Stromkreis starr ist. Nach dem **Faraday-Neumann-Lenz-Gesetz**
$$
\mathcal{E}_L = -\frac{d\Phi_B}{dt} = -\frac{d(L i)}{dt} = -L\,\frac{di}{dt} .
$$
:::
::::

:::richiamo{titolo="Magnetfeld eines Magnets"}
Innerhalb eines unendlich geraden Magnets mit $n$ Umdrehungen pro Einheitslänge, die den Strom $i$ tragen, ist das Magnetfeld gleichförmig, parallel zur Achse und der Helligkeit $B = \mu_0 n i$; außen ist es gleich Null. Es wird auf das Thema der Quellen des Magnetfeldes verwiesen.
:::

::::teorema{#induttanza-solenoide titolo="Induktivität einer Zylinderspule"}
Ein Solenoid von $\ell$, mit $N$ Spirie von Fläche $A$, entlang des Spiri-Strahls, so dass die Auswirkungen an Bord unerheblich sind, hat Induktenz
$$
L = \frac{\mu_0 N^2 A}{\ell} = \mu_0 n^2 A \ell , \qquad n = \frac{N}{\ell} .
$$
Die Induktivität wächst mit dem Quadrat der Anzahl der Drehungen, weil die Verdoppelung $N$ sowohl das Feld als auch die Anzahl der Drehungen verdoppelt, die durch den Fluss gekreuzt werden. Ein Solenoid mit $N = 400$, $\ell = 20\,\mathrm{cm}$ und $1{,}0\,\mathrm{cm}$-Spirie hat $L = \dfrac{4\pi \cdot 10^{-7} \cdot 400^2 \cdot \pi \cdot 0{,}010^2}{0{,}20}\,\mathrm{H} \approx 0{,}32\,\mathrm{mH}$.

:::dimostrazione
Mit $n = \dfrac{N}{\ell}$ und dem Strom $i$ ist das Feld innen gleichförmig und gleich $B = \mu_0 \dfrac{N}{\ell}\,i$. Der Fluss durch eine Drehung ist $B A$, also ist der Fluss mit den $N$ Drehungen verbunden
$$
\Phi_B = N B A = \frac{\mu_0 N^2 A}{\ell}\,i .
$$
Durch die Definition der Induktivität $L = \dfrac{\Phi_B}{i} = \dfrac{\mu_0 N^2 A}{\ell}$.
:::
::::

## RL-Kreis

:::osservazione{#maglia-con-induttore titolo="Das Gesetz der Maschen mit einem Induktor"}
In einer Schaltung mit idealem Induktivitäts-, ohne Widerstand, wird die Regel der Schleife angewendet, indem man die selbstinduzierte Emf als Quelle behandelt, d.h. indem man die Summe der Emfs um die Schleife in Höhe der Summe der Spannungsabfalle $R i$ setzt. Für eine Schleife mit einer idealen Quelle $\mathcal{E}$, einem Widerstand $R$ und einem Induktor $L$ in Reihe haben wir daher
$$
\mathcal{E} - L\,\frac{di}{dt} = R\,i .
$$
Entsprechend beträgt der potentielle Unterschied zwischen dem Induktor $L\,\dfrac{di}{dt}$, und eine echte Spule wird mit ihrem Widerstand als idealer Induktor in Reihe dargestellt. Für Kirchhoffs Gesetze siehe das Thema Strom und Gleichstrom.

::grafico{assi=0 curve="4+0.35*abs(sin(t)),2.2-0.35*t/pi,0,12.566" linee="0,0 0,1.4;-0.22,1.4 0.22,1.4;-0.45,1.6 0.45,1.6;0,1.6 0,3 1.2,3;1.2,3 1.9,3.4;2.0,3 2.4,3 2.5,3.2 2.7,2.8 2.9,3.2 3.1,2.8 3.3,3.2 3.5,2.8 3.6,3 4,3 4,2.2;4,0.8 4,0 0,0" punti="1.2,3,pieno;2.0,3,pieno" vettori="2.6,-0.3,1.4,-0.3,i" etichette="0.65,1.45,ℰ;-0.75,1.75,+;-0.75,1.2,−;3.0,3.55,R;4.85,1.5,L;1.55,3.7,T" xmin=-1.2 xmax=5.4 ymin=-0.7 ymax=4 uguale=1 titolo="Im RL-Kreis steigt der Strom nach dem Schließen des Schalters $T$ allmählich auf $\dfrac{\mathcal{E}}{R}$"}

:::

::::teorema{#circuito-rl-chiusura titolo="Einschalten eines RL-Kreises"}
In einer Schaltung, die aus einer idealen Quelle für konstante emf $\mathcal{E}$, einem Widerstand $R$ und einem Induktor $L$ in Reihe besteht, wird der Schalter bei Nullstrom zum Zeitpunkt $t = 0$ geschlossen. Dann für $t \geq 0$
$$
i(t) = \frac{\mathcal{E}}{R} \left( 1 - e^{-\frac{t}{\tau}} \right) , \qquad \tau = \frac{L}{R} .
$$
Die Menge $\tau$ ist die **Zeitkonstante** des Kreises. Im Moment, in dem der Schalter den Strom schließt, ist Null und sein Ableitung $\dfrac{\mathcal{E}}{L}$, weil das gesamte Emf der Quelle durch das selbstinduzierte Emf ausgeglichen wird; als $t \to +\infty$ tendiert der Strom zu $\dfrac{\mathcal{E}}{R}$, wie in einem Stromkreis ohne Induktor. Mit $\mathcal{E} = 6{,}0\,\mathrm{V}$, $R = 3{,}0\,\mathrm{\Omega}$ und $L = 0{,}12\,\mathrm{H}$ haben wir $\tau = 40\,\mathrm{ms}$, der Gleichstrom ist $2{,}0\,\mathrm{A}$ und nach einer Zeit $\tau$ entspricht der Strom $2{,}0 \cdot (1 - e^{-1})\,\mathrm{A} \approx 1{,}3\,\mathrm{A}$.

::grafico{f="1-exp(-x)+0*sqrt(x);exp(-x)+0*sqrt(x)" asintoti="y=1" segmenti="1,0,1,0.632;0,0.632,1,0.632" punti="1,0.632,pieno;1,0.368,pieno" xmin=-0.3 xmax=5.2 ymin=-0.2 ymax=1.35 nomi="t,i" legenda="\text{Schließen: } 1 - e^{-\frac{t}{\tau}};\text{Öffnen: } e^{-\frac{t}{\tau}}" titolo="Strom im RL-Kreis bezogen auf den stationären Wert, Zeit in Einheiten von $\tau$. Nach der Zeit $\tau$ erreicht der Strom beim Einschalten $63\,\%$ des Endwerts und sinkt beim Ausschalten auf $37\,\%$"}

:::dimostrazione
Durch die Regel der Schleife mit einem Induktor
$$
\mathcal{E} - L\,\frac{di}{dt} = R\,i
\quad\Longrightarrow\quad
\frac{di}{dt} + \frac{R}{L}\,i = \frac{\mathcal{E}}{L} .
$$
Es ist eine lineare Gleichung der ersten Ordnung mit $a = \dfrac{R}{L}$ und $b = \dfrac{\mathcal{E}}{L}$, also $\dfrac{b}{a} = \dfrac{\mathcal{E}}{R}$. Bei der Ausgangsbedingung $i(0) = 0$ ist die Lösung
$$
i(t) = \frac{\mathcal{E}}{R} + \left( 0 - \frac{\mathcal{E}}{R} \right) e^{-\frac{R}{L} t} = \frac{\mathcal{E}}{R} \left( 1 - e^{-\frac{t}{\tau}} \right) .
$$
:::
::::

::::teorema{#circuito-rl-apertura titolo="Öffnung eines RL-Stromkreises"}
In einem RL-Schalter, der den Gleichstrom $I_0$ trägt, wird die Quelle zum Zeitpunkt $t = 0$ durch einen Umschaltschalter getrennt, während der Induktor mit dem Widerstand $R$ in einem geschlossenen Stromkreis bleibt. Dann für $t \geq 0$
$$
i(t) = I_0\,e^{-\frac{t}{\tau}} , \qquad \tau = \frac{L}{R} .
$$
Der Strom nimmt allmählich ab, weil der Induktor der Änderung des Stroms entgegensteht; die Zeit, in der sich der Strom halbiert, beträgt $\tau \ln 2$. Bei $L = 0{,}12\,\mathrm{H}$ und $R = 3{,}0\,\mathrm{\Omega}$ halbiert sich der Strom innerhalb von $40 \cdot 0{,}693\,\mathrm{ms} \approx 28\,\mathrm{ms}$.

:::dimostrazione
In der Schleife, die durch den Induktor und den Widerstand gebildet wird, ist der einzige Emf der selbstinduzierte, also
$$
-L\,\frac{di}{dt} = R\,i
\quad\Longrightarrow\quad
\frac{di}{dt} + \frac{1}{\tau}\,i = 0 .
$$
Mit der Lösungsformel für lineare Gleichungen erster Ordnung, mit $b = 0$ und $i(0) = I_0$, ist die Lösung $i(t) = I_0\,e^{-\frac{t}{\tau}}$.
:::
::::

:::osservazione{#costante-di-tempo-rl titolo="Bedeutung der Zeitkonstante"}
Die Zeitkonstante $\tau = \dfrac{L}{R}$ wird in Sekunden gemessen, seit $1\,\mathrm{H/\Omega} = 1\,\mathrm{V \cdot s/A} \cdot 1\,\mathrm{A/V} = 1\,\mathrm{s}$. Nach einer Zeit $\tau$ hat der Strom nach dem Schließen des Schalters $63\,\%$ des Steady-State-Wertes erreicht, seit $1 - e^{-1} \approx 0{,}632$, und nach $5\tau$ hat er mehr als $99\,\%$ davon erreicht; daher wird nach einigen Zeitkonstanten der Stromkreis als im Steady-State betrachtet. Wird eine Schaltung mit Induktivität plötzlich geöffnet, ohne dem Strom einen alternativen Weg zu bieten, sinkt der Strom in sehr kurzer Zeit und der selbstinduzierte Emf $-L\,\dfrac{di}{dt}$ wird sehr groß; dieses Phänomen ist der Ursprung des Funkens, der bei den Kontakten eines Schalters beobachtet wird.
:::

## Energie des Magnetfeldes

::::teorema{#energia-induttore titolo="Energie in einem Induktor gespeichert"}
Ein Induktor der Induktivität $L$ mit dem Strom $I$ speichert die Energie
$$
U = \frac{1}{2} L I^2 .
$$
Die Energie ist die Arbeit, die mit $W$ bezeichnet wird, weil $L$ die Induktivität ist, die die Quelle gegen die selbstinduzierte Emf tut, um den Strom von $0$ auf $I$ zu bringen; wenn der Strom auf Null geht, gibt der Induktor dieselbe Energie zurück, die beim Öffnen des RL-Kreises im Widerstand abgeführt wird. Mit $L = 0{,}12\,\mathrm{H}$ und $I = 2{,}0\,\mathrm{A}$ hat man $U = \dfrac{1}{2} \cdot 0{,}12 \cdot 2{,}0^2\,\mathrm{J} = 0{,}24\,\mathrm{J}$.

:::dimostrazione
Multiplikation um $i$ beide Seiten der RL-Schleifegleichung, $\mathcal{E} = R\,i + L\,\dfrac{di}{dt}$, ergibt
$$
\mathcal{E}\,i = R\,i^2 + L\,i\,\frac{di}{dt} = R\,i^2 + \frac{d}{dt} \left( \frac{1}{2} L i^2 \right) .
$$
Die von der Quelle gelieferte Leistung $\mathcal{E}\,i$ ist daher die Summe der durch Joule-Heizung abgeführten Leistung und der Geschwindigkeit, mit der die Menge $\dfrac{1}{2} L i^2$ wächst. Die Arbeit gegen die selbstinduzierte emf während der Strom geht von $0$ bis $I$ ist
$$
W = \int L\,i\,\frac{di}{dt}\,dt = \int_0^I L\,i\,di = \frac{1}{2} L I^2 ,
$$
und diese Arbeit ist die Energie, die im Induktor gespeichert wird.
:::
::::

::::teorema{#densita-energia-magnetica titolo="Energiedichte des Magnetfeldes"}
In einer Region, in der das Magnetfeld den Betrag $B$ hat, ist die magnetische Energie pro Volumeneinheit
$$
u_B = \frac{B^2}{2 \mu_0} .
$$
Die Energie des Induktors liegt daher im Magnetfeld, verteilt im Raum mit Dichte $u_B$; die Formel, abgeleitet für das Magnetoid, hält für jedes Magnetfeld, und die in einem Volumen enthaltene Energie wird durch die Integration $u_B$ gewonnen. Ein Feld von $1{,}0\,\mathrm{T}$ hat Energiedichte $\dfrac{1}{2 \cdot 4\pi \cdot 10^{-7}}\,\mathrm{J/m^3} \approx 4{,}0 \cdot 10^5\,\mathrm{J/m^3}$. Die analoge Formel für das elektrische Feld, $u_E = \dfrac{1}{2} \varepsilon_0 E^2$, findet sich im Thema Leiter, Kondensatoren und Dielektrik.

:::dimostrazione
Betrachten wir ein Magnet von der Länge $\ell$, mit $N$ Umdrehungen von der Fläche $A$, die den Strom $I$ führen. Durch den Satz auf der **Induktivität eines Magneten** ist die Energie gleich
$$
U = \frac{1}{2} \frac{\mu_0 N^2 A}{\ell}\,I^2 = \frac{1}{2 \mu_0} \left( \mu_0 \frac{N}{\ell}\,I \right)^2 A \ell = \frac{B^2}{2 \mu_0}\,A \ell ,
$$
Wo $B = \mu_0 \dfrac{N}{\ell}\,I$ angewendet wurde. Das Feld ist innen einheitlich, im Volumen $A \ell$ und außen Null, also die Energie pro Volumeneinheit beträgt $\dfrac{U}{A \ell} = \dfrac{B^2}{2 \mu_0}$.
:::
::::

## Gegenseitige Induktion

:::definizione{#mutua-induttanza titolo="Gegeninduktivität"}
Betrachten wir zwei starre Schaltungen in Ruhe. Der mit dem zweiten Stromkreis verbundene Fluss $\Phi_{21}$ des Feldes, der durch der Strom $i_1$ des ersten Stromkreises erzeugt wird, ist proportional zu $i_1$, und die Konstante der Proportionalität $M$ ist die **mutuale Induktivität** der beiden Stromkreise:
$$
\Phi_{21} = M\,i_1 , \qquad \mathcal{E}_2 = -M\,\frac{di_1}{dt} .
$$
Die zweite Formel folgt aus dem Faraday-Neumann-Lenz-Gesetz und besagt, dass ein unterschiedlicher Strom in einem Stromkreis einen Emf in den anderen induziert. Die Gegenseitigkeitseigenschaft hält, die hier ohne Nachweis angenommen wird: Der mit der ersten Schaltung verbundene Fluss durch der Strom $i_2$ der zweiten ist $M\,i_2$, mit der *gleichen* Konstante $M$. Die gegenseitige Induktivität wird in Hühnern gemessen und hängt von der Form der Schaltungen und ihrer relativen Position ab. Der Transformator arbeitet an diesem Prinzip; siehe das Thema elektrische Schwingungen und Wechselstromkreise.
:::

::::teorema{#mutua-induttanza-solenoidi titolo="Industrialisierung von zwei koaxialen Solenoiden"}
Ein langes Solenoid mit $n_1$ Spirie pro Längeneinheit enthält in seinem Inneren, weit weg von den Enden, eine Koaxialspule von $N_2$ Spirie Fläche $A_2$. Die gegenseitige Induktivität ist
$$
M = \mu_0\,n_1 N_2 A_2 .
$$
Mit $n_1 = 2000$ Umdrehungen pro Meter, $N_2 = 50$ und inneren Umdrehungen von Radius $1{,}0\,\mathrm{cm}$ haben wir $M = 4\pi \cdot 10^{-7} \cdot 2000 \cdot 50 \cdot \pi \cdot 0{,}010^2\,\mathrm{H} \approx 3{,}9 \cdot 10^{-5}\,\mathrm{H}$; wenn der Strom im äußeren Magneten um $100\,\mathrm{A}$ pro Sekunde variiert, wird ein Emf von etwa $3{,}9\,\mathrm{mV}$ in die innere Spule induziert.

:::dimostrazione
Der Strom $i_1$ erzeugt im äußeren Magneten das gleichmäßige Feld $B_1 = \mu_0 n_1 i_1$, parallel zur Achse. Der Fluss durch jede Drehung der inneren Spule ist $B_1 A_2$, so dass der Fluss mit der Spule verbunden ist
$$
\Phi_{21} = N_2 B_1 A_2 = \mu_0 n_1 N_2 A_2\,i_1 ,
$$
und durch die Definition der gegenseitigen Induktivität $M = \mu_0 n_1 N_2 A_2$.
:::
::::
