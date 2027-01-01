---
titolo: "Magnetfeld und Lorentzkraft"
sommario: "Magnetische Kräfte auf bewegte Ladungen und Ströme, Lorentzkraft, Kreis- und Schraubenbahnen, Geschwindigkeitsfilter, Massenspektrometer, Hall-Effekt, Kraft auf einen Leiter und Drehmoment einer Leiterschleife in Abhängigkeit von ihrem magnetischen Moment."
---

## Magnetfeld und Feldlinien

In diesem Kapitel ist das Magnetfeld vorgegeben und zeitlich konstant. Wir arbeiten in einem Inertialsystem und betrachten Teilchen, deren Geschwindigkeiten klein gegenüber der Lichtgeschwindigkeit sind. Die Ströme, die das Feld erzeugen, werden im Kapitel über die Quellen des Magnetfelds behandelt.

:::definizione{#campo-magnetico titolo="Magnetfeld"}
Es gibt ein **magnetisches Feld** in einer Raumregion, wenn eine bewegliche Ladung darin zusätzlich zu jeder elektrischen Kraft eine Kraft erfährt, die von ihrer Geschwindigkeit abhängt. Experimentell gibt es an jedem Punkt eine Richtung, in der eine bewegte Ladung diese Kraft nicht erfährt; für eine Geschwindigkeit, die senkrecht zu dieser Richtung liegt, hat die Kraft ihre maximale Stärke $F_{\max}$, proportional zur Ladung $q$ und zur Geschwindigkeit $v$. Das Magnetfeld $\vec{B}$ ist der Vektor, der diese Richtung und Größenordnung hat
$$
B = \frac{F_{\max}}{|q|\,v} ,
$$
Während seine Richtung durch das Lorentzer Kraftgesetz festgelegt wird. Im Internationalen System wird das Magnetfeld in **teslas**, $1\,\mathrm{T} = 1\,\mathrm{N \cdot s/(C \cdot m)} = 1\,\mathrm{N/(A \cdot m)}$ gemessen; der Gauß wird auch verwendet, $1\,\mathrm{G} = 10^{-4}\,\mathrm{T}$. Das Magnetfeld der Erde hat eine Größenordnung von $5 \cdot 10^{-5}\,\mathrm{T}$, ein Labormagnet erzeugt Felder der Größenordnung von $0{,}1\,\mathrm{T}$ in der Nähe seiner Pole, und Magnete für die Magnetresonanztomographie erreichen einige Teslas.
:::

:::definizione{#linee-di-campo-magnetico titolo="Magnetfeldlinien"}
Die **magnetischen Feldlinien** sind orientierte Kurven, die an jedem Punkt bis $\vec{B}$ tangent und mit der gleichen Richtung sind; wo die Linien dichter sind, ist das Feld stärker. Eine kleine magnetische Nadel, die frei zu drehen ist, setzt sich entlang der Feldlinie, und sein Nordpol zeigt die Richtung. Außerhalb eines Magneten verlassen die Linien den Nordpol und gelangen in den Südpol, und innen gehen sie vom Südpol zum Nordpol weiter; die Magnetfeldlinien sind daher **geschlossen**.

Das elektrostatische Feld hat Linien, die auf positive Ladungen beginnen und auf negative enden. Die geschlossenen Linien des Magnetfeldes entsprechen stattdessen dem Fehlen isolierter magnetischer Ladungen; tatsächlich ergibt das Brechen eines Magneten zwei Magnete, jeweils mit einem Nordpol und einem Südpol. Die quantitative Form dieser Eigenschaft, Gauß' Gesetz für das Magnetfeld, wird im Thema über die Quellen des Magnetfeldes behandelt.

::grafico{assi=0 uguale=1 unicolore=1 poligoni="-0.45,-1.3 0.45,-1.3 0.45,1.3 -0.45,1.3" linee="0.461,0.625 0.586,0.697 0.724,0.758 0.871,0.805 1.026,0.835 1.185,0.847 1.344,0.838 1.5,0.809 1.648,0.76 1.785,0.69 1.907,0.603 2.011,0.5 2.094,0.382 2.155,0.255 2.19,0.121 2.2,-0.017 2.184,-0.155 2.142,-0.288 2.076,-0.413 1.987,-0.527 1.878,-0.627 1.752,-0.71 1.612,-0.774 1.461,-0.818 1.304,-0.842 1.145,-0.846 0.987,-0.829 0.833,-0.795 0.688,-0.744 0.554,-0.68 0.461,-0.625;-0.461,0.625 -0.586,0.697 -0.724,0.758 -0.871,0.805 -1.026,0.835 -1.185,0.847 -1.344,0.838 -1.5,0.809 -1.648,0.76 -1.785,0.69 -1.907,0.603 -2.011,0.5 -2.094,0.382 -2.155,0.255 -2.19,0.121 -2.2,-0.017 -2.184,-0.155 -2.142,-0.288 -2.076,-0.413 -1.987,-0.527 -1.878,-0.627 -1.752,-0.71 -1.612,-0.774 -1.461,-0.818 -1.304,-0.842 -1.145,-0.846 -0.987,-0.829 -0.833,-0.795 -0.688,-0.744 -0.554,-0.68 -0.461,-0.625;0.467,0.775 0.625,0.904 0.807,1.023 1.01,1.127 1.231,1.211 1.465,1.271 1.708,1.304 1.954,1.306 2.198,1.277 2.434,1.216 2.655,1.124 2.856,1.003 3.031,0.855 3.177,0.684 3.288,0.494 3.362,0.291 3.397,0.08 3.392,-0.133 3.347,-0.343 3.263,-0.543 3.143,-0.729 2.99,-0.894 2.808,-1.036 2.601,-1.15 2.376,-1.234 2.138,-1.287 1.893,-1.308 1.647,-1.298 1.405,-1.259 1.174,-1.192 0.957,-1.103 0.759,-0.995 0.583,-0.873 0.467,-0.775;-0.467,0.775 -0.625,0.904 -0.807,1.023 -1.01,1.127 -1.231,1.211 -1.465,1.271 -1.708,1.304 -1.954,1.306 -2.198,1.277 -2.434,1.216 -2.655,1.124 -2.856,1.003 -3.031,0.855 -3.177,0.684 -3.288,0.494 -3.362,0.291 -3.397,0.08 -3.392,-0.133 -3.347,-0.343 -3.263,-0.543 -3.143,-0.729 -2.99,-0.894 -2.808,-1.036 -2.601,-1.15 -2.376,-1.234 -2.138,-1.287 -1.893,-1.308 -1.647,-1.298 -1.405,-1.259 -1.174,-1.192 -0.957,-1.103 -0.759,-0.995 -0.583,-0.873 -0.467,-0.775;0.468,0.918 0.66,1.115 0.888,1.307 1.151,1.484 1.446,1.64 1.768,1.768 2.11,1.86 2.467,1.913 2.829,1.923 3.189,1.886 3.537,1.802 3.865,1.673 4.165,1.499 4.428,1.286 4.647,1.039 4.818,0.763 4.934,0.466 4.993,0.157 4.993,-0.157 4.934,-0.466 4.818,-0.763 4.647,-1.039 4.428,-1.286 4.165,-1.499 3.865,-1.673 3.537,-1.802 3.189,-1.886 2.829,-1.923 2.467,-1.913 2.11,-1.86 1.768,-1.768 1.446,-1.64 1.151,-1.484 0.888,-1.307 0.66,-1.115 0.468,-0.918 0.468,-0.918;-0.468,0.918 -0.66,1.115 -0.888,1.307 -1.151,1.484 -1.446,1.64 -1.768,1.768 -2.11,1.86 -2.467,1.913 -2.829,1.923 -3.189,1.886 -3.537,1.802 -3.865,1.673 -4.165,1.499 -4.428,1.286 -4.647,1.039 -4.818,0.763 -4.934,0.466 -4.993,0.157 -4.993,-0.157 -4.934,-0.466 -4.818,-0.763 -4.647,-1.039 -4.428,-1.286 -4.165,-1.499 -3.865,-1.673 -3.537,-1.802 -3.189,-1.886 -2.829,-1.923 -2.467,-1.913 -2.11,-1.86 -1.768,-1.768 -1.446,-1.64 -1.151,-1.484 -0.888,-1.307 -0.66,-1.115 -0.468,-0.918 -0.468,-0.918;0,1.3 0,3;0,-3 0,-1.3" vettori="2.2,0.35,2.2,-0.35;-2.2,0.35,-2.2,-0.35;3.4,0.35,3.4,-0.35;-3.4,0.35,-3.4,-0.35;5,0.35,5,-0.35;-5,0.35,-5,-0.35;0,2.0,0,2.6;0,-2.6,0,-2.0" etichette="-0.17,0.55,N;-0.15,-0.85,S" xmin=-5.6 xmax=5.6 ymin=-3.1 ymax=3.1 titolo="Die magnetischen Feldlinien eines Stabmagneten treten am Nordpol aus, am Südpol ein und schließen sich im Inneren des Magneten"}

:::

:::osservazione{#campo-perpendicolare-al-foglio titolo="Feld senkrecht zum Blatt"}
In einer ebenen Zeichnung kennzeichnen wir Vektoren senkrecht zur Zeichenebene mit Symbolen. $\otimes$ steht für einen Vektor, der **in die Ebene hinein** zeigt, wie das hintere Ende eines sich entfernenden Pfeils. $\odot$ steht für einen Vektor, der **aus der Ebene heraus** zeigt, wie die Spitze eines auf uns zufliegenden Pfeils. Ein homogenes, in die Ebene gerichtetes Feld stellen wir durch ein regelmäßiges Gitter aus $\otimes$ dar. Liegt das Blatt in der $xy$-Ebene und zeigt die $z$-Achse zum Betrachter, so gilt für ein nach innen gerichtetes Feld $\vec{B} = -B\,\hat{k}$ und für ein nach außen gerichtetes Feld $\vec{B} = B\,\hat{k}$.
:::

## Lorentzkraft

:::richiamo{titolo="Kreuzprodukt"}
Bei zwei Vektoren $\vec{a}$ und $\vec{b}$, die den Winkel $\varphi \in [0, \pi]$ bilden, ist das Kreuzprodukt $\vec{a} \times \vec{b}$ senkrecht zu beiden, hat die Stärke $a\,b\sin\varphi$ und die Richtung, die durch die rechte Regel gegeben wird: mit dem Daumen entlang $\vec{a}$ und dem Zeigefinger entlang $\vec{b}$, der Mittelfinger zeigt entlang $\vec{a} \times \vec{b}$. Wir haben $\hat{\imath} \times \hat{\jmath} = \hat{k}$, $\hat{\jmath} \times \hat{k} = \hat{\imath}$, $\hat{k} \times \hat{\imath} = \hat{\jmath}$ und $\vec{b} \times \vec{a} = -\,\vec{a} \times \vec{b}$. Siehe das Thema physikalische Größen und Vektoren in der Physik 1 und das Thema Vektoren in Linear Algebra.
:::

:::teorema{#forza-di-lorentz titolo="Lorentzkraft"}
Eine Punktladung von $q$, die sich mit $\vec{v}$ Geschwindigkeit in einem Magnetfeld $\vec{B}$ bewegt, erleidet Kraft
$$
\vec{F} = q\,\vec{v} \times \vec{B} ,
\qquad
F = |q|\,v B \sin\varphi ,
$$
wobei $\varphi$ der Winkel zwischen $\vec{v}$ und $\vec{B}$ ist. Es ist ein experimentelles Gesetz, das die Definition des Magnetfeldes durch die Festlegung der Richtung von $\vec{B}$ vervollständigt. Die Kraft ist senkrecht zur Geschwindigkeit und zum Feld; sie ist Null für eine Ladung in Ruhe oder parallel zu $\vec{B}$, und sie ist maximal, $|q|\,vB$, für eine Geschwindigkeit senkrecht zum Feld. Die Richtung wird mit der rechten Regel gefunden, die auf $\vec{v} \times \vec{B}$ angewendet wird, und sie wird für eine negative Ladung umgekehrt.

Ein Proton mit Geschwindigkeit $\vec{v} = 2{,}0 \cdot 10^6\,\hat{\imath}\,\mathrm{m/s}$ in einem Feld $\vec{B} = 0{,}50\,\hat{\jmath}\,\mathrm{T}$ erlebt beispielsweise die Kraft $\vec{F} = e v B\,(\hat{\imath} \times \hat{\jmath}) = 1{,}6 \cdot 10^{-13}\,\hat{k}\,\mathrm{N}$, während ein Elektron mit derselben Geschwindigkeit die entgegengesetzte Kraft erfährt.

::grafico{assi=0 uguale=1 poligoni="0,0 2.6,0 3.986,0.8 1.386,0.8" vettori="0,0,2.6,0,v;0,0,1.386,0.8,B;0,0,0,2.4,F" punti="0,0,pieno" etichette="0.6,0.13,φ;-0.5,0.12,+q" xmin=-0.8 xmax=4.4 ymin=-0.6 ymax=2.8 titolo="Die Kraft $\vec{F} = q\,\vec{v} \times \vec{B}$ auf eine positive Ladung steht senkrecht auf der Ebene von $\vec{v}$ und $\vec{B}$. Ihre Richtung folgt der Rechte-Hand-Regel"}

:::

:::osservazione{#forza-elettrica-e-magnetica titolo="Elektrische Kraft und magnetische Kraft zusammen"}
Wenn es in der Region ein elektrisches Feld $\vec{E}$ und ein magnetisches Feld $\vec{B}$ gibt, ist die Kraft auf einer Punktladung die Summe der elektrischen Kraft und der magnetischen Kraft,
$$
\vec{F} = q\,\left( \vec{E} + \vec{v} \times \vec{B} \right) ,
$$
und in vielen Texten ist es diese Summe, die Lorentz-Kraft genannt wird. Das elektrische Teil wirkt auch auf eine Ladung in Ruhe, während das magnetische Teil nur auf bewegte Ladungen wirkt und von der Geschwindigkeit abhängt. Der Vergleich der beiden Terme ermöglicht es, Partikel nach ihrer Geschwindigkeit zu trennen, wie im *velocity selektor*.
:::

:::richiamo{titolo="Arbeitssatz"}
Für ein Punktteilchen der Masse $m$, das sich in einem Trägheitsrahmen von $A$ auf $B$ bewegt, entspricht die Gesamtarbeit der darauf wirkenden Kräfte der Veränderung der kinetischen Energie $K = \dfrac{1}{2} m v^2$. Siehe das Thema Arbeit und Energie in der Physik 1.
:::

::::teorema{#lavoro-forza-magnetica titolo="Arbeiten der Magnetkraft"}
Die magnetische Kraft $q\,\vec{v} \times \vec{B}$ auf einer beweglichen Ladung arbeitet an jeder Flugbahn Null. Wenn also nur die magnetische Kraft auf die Ladung wirkt, bleiben die kinetische Energie und die Geschwindigkeit konstant, und nur die Richtung der Geschwindigkeit ändert sich. Um die Energie eines geladenen Teilchens zu verändern, ist ein elektrisches Feld erforderlich, wie im Beschleuniger, der einem Massenspektrometer vorausgeht. In diesem Thema Arbeit wird durch $W$, weil der Buchstabe $L$ bedeutet Induktivität.

:::dimostrazione
Die durch die magnetische Kraft erzeugte Kraft ist
$$
P = \vec{F} \cdot \vec{v} = q\,(\vec{v} \times \vec{B}) \cdot \vec{v} = 0 ,
$$
weil das Kreuzprodukt $\vec{v} \times \vec{B}$ senkrecht zu $\vec{v}$ liegt. Die Arbeit in einem Zeitintervall $[t_1, t_2]$ ist also $W = \displaystyle\int_{t_1}^{t_2} P\,dt = 0$. Wenn die magnetische Kraft die einzige Kraft ist, haben wir durch das **Arbeitsenergie-Theorem** $K_2 - K_1 = W = 0$, also $\dfrac{1}{2} m v^2$ konstant und damit die Geschwindigkeit $v$.
:::
::::

## Bewegung einer Ladung im homogenen Magnetfeld

:::richiamo{titolo="Gleichförmige Kreisbewegung"}
Ein Punkt, der einen Radius von $r$ mit konstanter Geschwindigkeitsbetrag von $v$ erreicht, hat eine direkte Beschleunigung in Richtung Zentrum, Betrag $\dfrac{v^2}{r}$ und Periode $T = \dfrac{2\pi r}{v}$. Ein Materialpunkt mit einer Masse von $m$, der sich in einer Ebene bewegt, die einer in der Ebene enthaltenen Kraft unterliegt, mit einem konstanten Betrag $F$, das immer senkrecht zur Geschwindigkeit ist, verläuft mit konstanter Geschwindigkeitsbetrag einen Radius von $r = \dfrac{m v^2}{F}$. Siehe das Thema Bewegung in der Ebene in Physik 1.
:::

::::teorema{#moto-circolare-campo-magnetico titolo="Kreismotor in einem homogenen Magnetfeld"}
Betrachten Sie ein Teilchen der Masse $m$ und laden $q$ in einem homogenen Magnetfeld $\vec{B}$, nur der magnetischen Kraft unterworfen, mit der Anfangsgeschwindigkeit $\vec{v}$ senkrecht zu $\vec{B}$. Dann bewegt sich das Teilchen mit konstanter Geschwindigkeit entlang eines Kreises, in einer Ebene senkrecht zu $\vec{B}$, mit Radius und Periode
$$
r = \frac{m v}{|q|\,B} ,
\qquad
T = \frac{2\pi m}{|q|\,B} .
$$
Die Kreisfrequenz $\omega = \dfrac{|q|\,B}{m}$ wird als **-Cyclotron-Kreisfrequenz** und $f = \dfrac{1}{T}$ als Cyclotron-Frequenz bezeichnet. Der Radius ist proportional zum Momentum $mv$, während die Periode *nicht* von der Geschwindigkeit abhängt; identische Teilchen, die schneller sind, beschreiben größere Kreise in der gleichen Zeit. In einem Feld in die Seite zirkuliert eine positive Ladung gegen den Uhrzeigersinn und eine negative Ladung im Uhrzeigersinn, wie man durch die Anwendung der rechten Regel an einem Punkt der Flugbahn überprüft.

Für ein Elektron mit $v = 1{,}0 \cdot 10^7\,\mathrm{m/s}$ in einem Feld von $1{,}0 \cdot 10^{-3}\,\mathrm{T}$ haben wir $r = \dfrac{9{,}11 \cdot 10^{-31} \cdot 1{,}0 \cdot 10^7}{1{,}60 \cdot 10^{-19} \cdot 1{,}0 \cdot 10^{-3}}\,\mathrm{m} \approx 5{,}7\,\mathrm{cm}$ und $T \approx 3{,}6 \cdot 10^{-8}\,\mathrm{s}$.

::grafico{assi=0 uguale=1 curve="2*cos(t),2*sin(t),0,6.29" vettori="0,-2,1.6,-2,v;0,-2,0,-0.8,F;1.73,1,1.23,1.87" segmenti="0,0,-1.414,1.414" punti="0,-2,pieno;0,0,pieno,C" etichette="-0.6,-2.35,+q;-0.95,0.45,r;-3.17,-2.67,⊗;-3.17,-1.17,⊗;-3.17,0.33,⊗;-3.17,1.83,⊗;-1.67,-2.67,⊗;-1.67,-1.17,⊗;-1.67,0.33,⊗;-1.67,1.83,⊗;1.33,-2.67,⊗;1.33,-1.17,⊗;1.33,0.33,⊗;1.33,1.83,⊗;2.83,-2.67,⊗;2.83,-1.17,⊗;2.83,0.33,⊗;2.83,1.83,⊗;-0.17,2.43,⊗;-0.17,-3.27,⊗;-0.17,0.73,⊗" xmin=-3.6 xmax=3.6 ymin=-3.4 ymax=3 titolo="In einem homogenen Feld in die Blattebene hinein durchläuft eine positive Ladung einen Kreis mit Radius $r = \dfrac{mv}{|q|\,B}$ gegen den Uhrzeigersinn. Die Kraft zeigt stets zum Mittelpunkt $C$"}

:::dimostrazione
Durch den Satz auf dem **-Werk, das durch die magnetische Kraft** durchgeführt wird, bleibt die Geschwindigkeit $v$ konstant. Die Kraft $q\,\vec{v} \times \vec{B}$ ist senkrecht zu $\vec{B}$, so dass die Komponente der Geschwindigkeit parallel zum Feld, zunächst Null, Null bleibt; daher findet die Bewegung in der Ebene senkrecht zu $\vec{B}$, die die Ausgangsposition enthält, statt. In dieser Ebene $\vec{v}$ ist senkrecht zu $\vec{B}$, so dass die Kraft konstante Helligkeit $|q|\,vB$ hat, liegt in der Ebene und ist immer senkrecht zur Geschwindigkeit. Durch gleichmäßige kreisförmige Bewegung ist die Bahn ein Kreis, und die Kraft gleicht dem Produkt der Masse und der Zentripetalbeschleunigung, die wir erhalten
$$
|q|\,v B = m\,\frac{v^2}{r}
\quad\Longrightarrow\quad
r = \frac{m v}{|q|\,B} .
$$
Die Zeit ist die Zeit, die man braucht, um den Kreis zu umrunden, $T = \dfrac{2\pi r}{v} = \dfrac{2\pi m}{|q|\,B}$.
:::
::::

:::osservazione{#raggio-ed-energia titolo="Radius, Impuls und Energie"}
Da $r = \dfrac{m v}{|q|\,B}$ gibt die Messung des Radius der Flugbahn in einem bekannten Feld den Impuls des Teilchens; Partikeldetektoren verwenden dieses Prinzip. Wenn das Teilchen kinetische Energie $K = \dfrac{1}{2} m v^2$ hat, dann $m v = \sqrt{2 m K}$ und
$$
r = \frac{\sqrt{2 m K}}{|q|\,B} .
$$
Für ein Teilchen, das durch den möglichen Unterschied $\Delta V$ aus der Ruhe beschleunigt wird, haben wir $K = |q|\,\Delta V$; siehe das Thema elektrisches Potential und elektrostatische Energie. Die Energien der Teilchen werden oft in Elektronenvolt ausgedrückt, $1\,\mathrm{eV} = 1{,}60 \cdot 10^{-19}\,\mathrm{J}$.
:::

::::teorema{#moto-elicoidale titolo="Hubschraubermotorrad"}
Betrachten Sie ein Teilchen der Masse $m$ und Ladung $q$ nur der magnetischen Kraft in einem homogenen Feld $\vec{B}$ ausgesetzt, mit der Anfangsgeschwindigkeit $\vec{v}$ bilden mit $\vec{B}$ einen Winkel $\varphi$ von $0$ und von $\pi$, und lassen
$$
v_\parallel = v\cos\varphi ,
\qquad
v_\perp = v\sin\varphi
$$
die Komponenten der Geschwindigkeit parallel und senkrecht zum Feld sein. Dann folgt das Teilchen einem **Helix** mit seiner Achse parallel zu $\vec{B}$, mit Periode $T = \dfrac{2\pi m}{|q|\,B}$, Radius und Ganghöhe
$$
r = \frac{m v_\perp}{|q|\,B} ,
\qquad
p = v_\parallel\,T = \frac{2\pi m\, v_\parallel}{|q|\,B} ,
$$
wobei der **pitch** $p$ die Verschiebung entlang der Achse während einer Drehung ist. Aufgeladene Teilchen, die aus dem Raum kommen und so den Magnetfeldwind der Erde um die Feldlinien erreichen, und in der Nähe der Pole produzieren sie die Auroras. Ein Proton mit einer Masse von $m_p = 1{,}67 \cdot 10^{-27}\,\mathrm{kg}$, mit $v = 1{,}0 \cdot 10^6\,\mathrm{m/s}$ bis $30^\circ$ aus einem $0{,}20\,\mathrm{T}$-Feld, beschreibt einen Propeller mit $r \approx 2{,}6\,\mathrm{cm}$, $T \approx 3{,}3 \cdot 10^{-7}\,\mathrm{s}$ und $p \approx 28\,\mathrm{cm}$.

::grafico{assi=0 uguale=1 linee="0,1 0.126,0.986 0.249,0.944 0.369,0.876 0.482,0.784 0.588,0.669 0.684,0.536 0.77,0.388 0.843,0.228 0.905,0.063 0.954,-0.105 0.991,-0.269 1.015,-0.426 1.028,-0.571 1.031,-0.7 1.025,-0.809 1.011,-0.896 0.991,-0.957 0.968,-0.992 0.944,-0.999 0.92,-0.978 0.898,-0.93 0.882,-0.855 0.871,-0.757 0.869,-0.637 0.877,-0.5 0.896,-0.349 0.926,-0.187 0.969,-0.021 1.024,0.146 1.092,0.309 1.172,0.463 1.263,0.605 1.364,0.729 1.474,0.833 1.59,0.914 1.712,0.969 1.837,0.996 1.963,0.996 2.088,0.969 2.21,0.914 2.326,0.833 2.436,0.729 2.537,0.605 2.628,0.463 2.708,0.309 2.776,0.146 2.831,-0.021 2.874,-0.187 2.904,-0.349 2.923,-0.5 2.931,-0.637 2.929,-0.757 2.918,-0.855 2.902,-0.93 2.88,-0.978 2.856,-0.999 2.832,-0.992 2.809,-0.957 2.789,-0.896 2.775,-0.809 2.769,-0.7 2.772,-0.571 2.785,-0.426 2.809,-0.269 2.846,-0.105 2.895,0.063 2.957,0.228 3.03,0.388 3.116,0.536 3.212,0.669 3.318,0.784 3.431,0.876 3.551,0.944 3.674,0.986 3.8,1 3.926,0.986 4.049,0.944 4.169,0.876 4.282,0.784 4.388,0.669 4.484,0.536 4.57,0.388 4.643,0.228 4.705,0.063 4.754,-0.105 4.791,-0.269 4.815,-0.426 4.828,-0.571 4.831,-0.7 4.825,-0.809 4.811,-0.896 4.791,-0.957 4.768,-0.992 4.744,-0.999 4.72,-0.978 4.698,-0.93 4.682,-0.855 4.671,-0.757 4.669,-0.637 4.677,-0.5 4.696,-0.349 4.726,-0.187 4.769,-0.021 4.824,0.146 4.892,0.309 4.972,0.463 5.063,0.605 5.164,0.729 5.274,0.833 5.39,0.914 5.512,0.969 5.637,0.996 5.763,0.996 5.888,0.969 6.01,0.914 6.126,0.833 6.236,0.729 6.337,0.605 6.428,0.463 6.508,0.309 6.508,0.309" segmenti="-0.4,0,6.8,0;0,1.25,1.9,1.25;0.95,0,0.95,-1" vettori="4.4,2.3,6.4,2.3,B" etichette="0.8,1.45,p;1.07,-0.6,r" xmin=-0.8 xmax=7 ymin=-1.6 ymax=2.8 titolo="Bei schräger Geschwindigkeit zu $\vec{B}$ beschreibt die Ladung eine Schraubenlinie mit Radius $r = \dfrac{m v_\perp}{|q|\,B}$ und Ganghöhe $p = v_\parallel T$ um eine feldparallele Achse"}

:::dimostrazione
Wir wählen die $z$ Achse parallel zum Feld, $\vec{B} = B\,\hat{k}$. Die Kraft $q\,\vec{v} \times \vec{B}$ ist senkrecht zu $\hat{k}$, also ist die Beschleunigung entlang $z$ gleich Null und $v_z = v_\parallel$ bleibt konstant, daher ist die Bewegung entlang der Achse gleichmässige rektilineare Bewegung. Im Kreuzprodukt gibt die Komponente $v_z\,\hat{k}$ einen Nullanteil, weil $\hat{k} \times \hat{k} = \vec{0}$; daher hängt die Kraft nur von der Komponente der Geschwindigkeit in der $xy$ Ebene ab, die konstante Helligkeit $v_\perp$ hat, da sowohl $v$ als auch $v_z$ konstant sind. Die auf die $xy$ Ebene projizierte Bewegung ist also die eines Teilchens mit Geschwindigkeit $v_\perp$ senkrecht zum Feld und durch **kreisförmige Bewegung in einem homogenen Magnetfeld** eine gleichmäßige kreisförmige Bewegung von Radius $\dfrac{m v_\perp}{|q|\,B}$ und Periode $T$. Die Zusammensetzung einer einheitlichen kreisförmigen Bewegung in der $xy$-Ebene und einer gleichmäßigen rektilinearen Bewegung entlang $z$ ist eine Helix, und in einer Periode rückt das Teilchen um $v_\parallel\,T$ entlang der Achse vor.
:::
::::

## Geschwindigkeitsfilter und Massenspektrometer

::::teorema{#selettore-di-velocita titolo="Geschwindigkeitsfilter"}
In einer Region gibt es ein homogenes elektrisches Feld $\vec{E}$ und ein homogenes Magnetfeld $\vec{B}$ senkrecht zueinander. Ein geladenes Teilchen wird mit einer Geschwindigkeit von $\vec{v}$ senkrecht zu beiden Feldern in die Richtung geleitet, wo die elektrische Kraft und die magnetische Kraft entgegengesetzt sind, und das Gewicht des Teilchens ist vernachlässigbar. Dann durchquert das Teilchen die Region in einer geraden Linie, wenn und nur wenn
$$
v = \frac{E}{B} .
$$
Schnellere Partikel werden in Richtung der magnetischen Kraft abgelenkt, langsamere in Richtung der elektrischen Kraft, und ein Schlitz am Ausgang lässt nur die Partikel mit Geschwindigkeit $\dfrac{E}{B}$ durch, unabhängig von ihrer Masse und ihrer Ladung. Das elektrische Feld wird in der Regel mit zwei parallelen Ebenenplatten im Abstand $d$ mit dem möglichen Unterschied $\Delta V$ zwischen ihnen, so dass $E = \dfrac{\Delta V}{d}$. Mit $E = 2{,}0 \cdot 10^4\,\mathrm{V/m}$ und $B = 0{,}10\,\mathrm{T}$ passieren die Partikel mit $v = 2{,}0 \cdot 10^5\,\mathrm{m/s}$.

::grafico{assi=0 uguale=1 linee="0,1.2 6,1.2;0,-1.2 6,-1.2" segmenti="-1.4,0,7.4,0" vettori="2.6,0,4.1,0,v;2.6,0,2.6,0.95,qvB;2.6,0,2.6,-0.95,qE" punti="2.6,0,pieno" etichette="0.6,1.45,+;1.8,1.45,+;3,1.45,+;4.2,1.45,+;5.4,1.45,+;0.6,-1.75,−;1.8,-1.75,−;3,-1.75,−;4.2,-1.75,−;5.4,-1.75,−;0.63,0.38,⊗;0.63,-0.77,⊗;3.43,0.38,⊗;3.43,-0.77,⊗;4.83,0.38,⊗;4.83,-0.77,⊗" xmin=-1.5 xmax=7.5 ymin=-2.1 ymax=1.9 titolo="Im Geschwindigkeitsfilter sind die elektrische Kraft $q\vec{E}$ und die magnetische Kraft $q\vec{v} \times \vec{B}$ entgegengesetzt. Nur ein Teilchen mit $v = \dfrac{E}{B}$ fliegt geradeaus"}

:::dimostrazione
Die Kraft $\vec{F} = q\,(\vec{E} + \vec{v} \times \vec{B})$ wirkt auf das Teilchen. Die Vektoren $\vec{v}$, $\vec{E}$ und $\vec{B}$ sind zweiwinklig senkrecht, so dass $\vec{v} \times \vec{B}$, senkrecht zu $\vec{v}$ und zu $\vec{B}$, parallel zu $\vec{E}$ ist und die magnetische Kraft die Stärke $|q|\,vB$ hat; durch die Wahl der Richtung $\vec{v}$ ist sie der elektrischen Kraft, der Helligkeit $|q|\,E$ gegenübergestellt. Das Teilchen geht in einer geraden Linie mit konstanter Geschwindigkeit weiter, wenn und nur wenn die Gesamtkraft Null ist, das heißt
$$
|q|\,E = |q|\,v B
\quad\Longleftrightarrow\quad
v = \frac{E}{B} .
$$
Wenn $v > \dfrac{E}{B}$ die magnetische Kraft vorherrscht, wenn $v < \dfrac{E}{B}$ die elektrische Kraft vorherrscht, und in beiden Fällen die Bahnbiegung.
:::
::::

::::teorema{#spettrometro-di-massa titolo="Massenspektrometer"}
Ionen mit Ladung $q$ und Masse $m$, beginnend mit vernachlässigbarer Geschwindigkeit, werden durch die potentielle Differenz $\Delta V$ beschleunigt und gelangen durch einen Schlitz in eine Region mit gleichmäßigem Magnetfeld $\vec{B}$ senkrecht zu ihrer Geschwindigkeit. Nach einer halben Drehung schlugen sie auf eine Detektorplatte in der Ebene des Schlitzes, in Abstand $2r$ vom Schlitz, mit
$$
r = \frac{1}{B}\sqrt{\frac{2 m\,\Delta V}{|q|}} ,
\qquad
m = \frac{|q|\,B^2 r^2}{2\,\Delta V} .
$$
Bei gleicher Ladung beschreiben die schwersten Ionen größere Halbkreisen; so trennt das Spektrometer die **Isotope** eines Elements, die dieselbe Ladung und unterschiedliche Massen aufweisen. Atommassen werden in Atommasseneinheiten ausgedrückt, $1\,\mathrm{u} = 1{,}66 \cdot 10^{-27}\,\mathrm{kg}$. Ionen $^{12}\mathrm{C}^+$ und $^{14}\mathrm{C}^+$ durch $\Delta V = 2{,}0\,\mathrm{kV}$ in einem Feld von $0{,}50\,\mathrm{T}$ beschreiben Halbkreis von Strahlen $4{,}46\,\mathrm{cm}$ und $4{,}82\,\mathrm{cm}$, und ihre Auswirkungen sind etwa $7{,}2\,\mathrm{mm}$.

::grafico{assi=0 uguale=1 curve="-2.0+2.0*cos(t),2.0*sin(t),0,3.1416;-2.3+2.3*cos(t),2.3*sin(t),0,3.1416" linee="-5.6,0 -0.15,0;0.15,0 1.2,0" vettori="0,-1.6,0,-0.2,v" punti="-4.0,0,pieno,m₁;-4.6,0,pieno,m₂;0,0,vuoto,O" segmenti="-2.0,0,-2.0,2.0" etichette="-1.85,0.9,r₁;-5.57,0.53,⊗;-5.57,2.43,⊗;-3.57,0.53,⊗;-3.57,2.43,⊗;-1.37,0.53,⊗;-1.37,2.43,⊗;0.63,0.53,⊗;0.63,2.43,⊗;-2.47,0.93,⊗;0.3,-1.0,ioni" xmin=-5.8 xmax=1.6 ymin=-1.8 ymax=3.0 titolo="Im Massenspektrometer treten die Ionen bei $O$ durch einen Spalt und treffen nach einer halben Umdrehung im Abstand $2r$ auf die Platte. Das schwerere Ion $m_2 > m_1$ beschreibt den größeren Halbkreis"}

:::dimostrazione
Während der Beschleunigung macht das elektrische Feld die Arbeit $|q|\,\Delta V$ auf dem Ionen, also durch das **Arbeitsenergie-Theorem**, mit Null-Anfangsgeschwindigkeit,
$$
|q|\,\Delta V = \frac{1}{2} m v^2
\quad\Longrightarrow\quad
v = \sqrt{\frac{2\,|q|\,\Delta V}{m}} .
$$
Im Magnetfeld ist die Geschwindigkeit senkrecht zu $\vec{B}$, also durch **kreisförmige Bewegung in einem homogenen Magnetfeld** bewegt sich das Ionen entlang eines Radius von $r = \dfrac{m v}{|q|\,B}$. Die Geschwindigkeit ersetzen, die wir erhalten
$$
r = \frac{m}{|q|\,B}\sqrt{\frac{2\,|q|\,\Delta V}{m}} = \frac{1}{B}\sqrt{\frac{2 m\,\Delta V}{|q|}} .
$$
Nach einer halben Drehung kehrt das Ionen in der Entfernung $2r$ zur Ebene des Schlitzes am diametral entgegengesetzten Punkt zurück. Für $m$ erhalten wir die zweite Formel.
:::
::::

## Hall-Effekt

:::richiamo{titolo="Strom und Driftgeschwindigkeit"}
In einem Leiter mit $n$ Ladungsträgern $q$ pro Volumeneinheit, bewegt sich mit Driftgeschwindigkeit $\vec{v}_d$, die Stromdichte ist $\vec{J} = n q\,\vec{v}_d$, und der Strom durch einen Querschnitt des Bereichs $A$ senkrecht zur Bewegung ist $I = n\,|q|\,v_d A$. Siehe das Thema Strom und Gleichstrom.
:::

::::teorema{#effetto-hall titolo="Hall-Effekt"}
Betrachten wir einen leitenden Streifen mit Breite $w$ und Dicke $s$, mit $n$ Ladungsträgern $q$ pro Volumeneinheit, der die Strom $I$ entlang seiner Länge trägt und in einem homogenen Magnetfeld $\vec{B}$ senkrecht zu seinen breiten Seitenflächen platziert wird. Im steady Zustand befindet sich zwischen den beiden Kanten des Streifens die **Hall Spannung**
$$
\Delta V_H = \frac{I B}{n\,|q|\,s} .
$$
Die Spannung ist größer, je kleiner die Trägerdichte, daher ist sie in Metallen klein und in Halbleitern viel größer. Der Effekt wird auf zwei Arten verwendet: mit einem bekannten Material gibt die Messung $\Delta V_H$ das Feld $B$, und dies ist das Prinzip der *Hall-Sonden*; mit einem bekannten Feld gibt die Messung die Dichte und das Vorzeichen der Träger. Eine Kupferplatte, mit $n = 8{,}5 \cdot 10^{28}\,\mathrm{m^{-3}}$ und $s = 0{,}10\,\mathrm{mm}$, durch $5{,}0\,\mathrm{A}$ in einem Feld von $1{,}0\,\mathrm{T}$ geflogen, hat $\Delta V_H \approx 3{,}7\,\mu\mathrm{V}$.

::grafico{assi=0 uguale=1 poligoni="0,-1.1 6.4,-1.1 6.4,1.1 0,1.1" linee="-1.4,0 0,0;6.4,0 7.6,0" vettori="-1.3,0.25,-0.2,0.25,I;3,0,4.2,0,v;3,0,3,-0.75,F;5,-0.55,5,0.4,E" punti="3,0,pieno" etichette="0.6,-0.95,+;1.6,-0.95,+;2.6,-0.95,+;3.6,-0.95,+;4.6,-0.95,+;5.6,-0.95,+;0.6,0.65,−;1.6,0.65,−;2.6,0.65,−;3.6,0.65,−;4.6,0.65,−;5.6,0.65,−;0.33,1.53,⊙;0.33,-1.87,⊙;1.83,1.53,⊙;1.83,-1.87,⊙;3.33,1.53,⊙;3.33,-1.87,⊙;4.83,1.53,⊙;4.83,-1.87,⊙;6.7,-1.0,w" xmin=-1.6 xmax=7.8 ymin=-2.1 ymax=2.1 titolo="Beim Hall-Effekt mit positiven Ladungsträgern und einem aus der Blattebene austretenden Feld drückt die magnetische Kraft die Ladungsträger zum unteren Rand. Das Hall-Feld $\vec{E}_H$ entsteht"}

:::dimostrazione
Die Träger bewegen sich mit der Driftgeschwindigkeit $\vec{v}_d$ senkrecht zu $\vec{B}$ entlang des Streifens, so dass sie die magnetische Kraft $q\,\vec{v}_d \times \vec{B}$ von der Magnitude $|q|\,v_d B$ erfahren und entlang der Breite des Streifens gerichtet sind. Die Träger sammeln sich an einer Kante und lassen auf der gegenüberliegenden Kante eine Ladung von entgegengesetztem Vorzeichen; diese Ladungen erzeugen ein elektrisches Feld $\vec{E}_H$ entlang der Breite, dessen Kraft der magnetischen Kraft entgegengesetzt ist. Die Akkumulation geht weiter, bis die beiden Kräfte im Gleichgewicht sind, also im steady state
$$
|q|\,E_H = |q|\,v_d B
\quad\Longrightarrow\quad
E_H = v_d B .
$$
Unter dem Feld $E_H$ als Uniform über die Breite $w$ haben wir $\Delta V_H = E_H\, w = v_d B w$. Der Querschnitt des Streifens ist $A = w s$, also durch die Beziehung zwischen Strom- und Driftgeschwindigkeit $v_d = \dfrac{I}{n\,|q|\,w s}$ und substituierend
$$
\Delta V_H = \frac{I}{n\,|q|\,w s}\, B\, w = \frac{I B}{n\,|q|\,s} .
$$
:::
::::

:::osservazione{#segno-dei-portatori titolo="Zeichen der Ladeträger"}
Bei fest angebrachtem Strom bewegen sich die positiven Träger in die Richtung des Stroms und die negativen in die entgegengesetzte Richtung. In beiden Fällen die magnetische Kraft $q\,\vec{v}_d \times \vec{B}$ hat *selbst* Vers, warum ändern Zeichen entweder $q$ sei $\vec{v}_d$, dann häufen sich die Träger auf der gleichen Kante. Das Vorzeichen der Ladung, die sich an diesem Rand ansammelt, fällt mit dem Vorzeichen der Träger zusammen, und es bestimmt, welcher Rand am höheren Potential liegt. Bei den meisten Metallen zeigt die Messung negative Träger, die Elektronen; bei $p$ Halbleitern zeigt sie positive Träger, die Löcher an.
:::

## Magnetische Kraft auf einen stromdurchflossenen Leiter

::::teorema{#forza-su-un-filo titolo="Kraft auf einem geraden Faden"}
Ein gerader Draht von $\ell$, der durch den Strom $I$ getrieben und in ein homogenes Magnetfeld $\vec{B}$ eingetaucht wird, erleidet Kraft
$$
\vec{F} = I\,\vec{\ell} \times \vec{B} ,
\qquad
F = I \ell B \sin\varphi ,
$$
wobei $\vec{\ell}$ der Vektor der Helligkeit $\ell$ ist, der entlang des Drahtes in Richtung des Stroms gerichtet ist und $\varphi$ der Winkel zwischen dem Draht und dem Feld ist. Die Kraft ist senkrecht zum Draht und zum Feld, sie ist Null für einen Draht parallel zu $\vec{B}$ und sie ist maximal, $I \ell B$, für einen senkrechten Draht. Elektromotoren und Lautsprecher basieren auf dieser Kraft; die Kraft zwischen zwei Stromträgerdrähten, die zur Definition des Ampere verwendet wird, wird im Thema auf den Quellen des Magnetfeldes behandelt. Ein $0{,}50\,\mathrm{m}$ langer Draht, der $3{,}0\,\mathrm{A}$ verläuft und senkrecht zu einem Feld von $0{,}40\,\mathrm{T}$ verläuft, erleidet die Kraft $F = 3{,}0 \cdot 0{,}50 \cdot 0{,}40\,\mathrm{N} = 0{,}60\,\mathrm{N}$.

:::dimostrazione
$A$ sei der Querschnitt des Drahtes, $n$ die Trägerdichte, $q$ ihre Ladung und $\vec{v}_d$ die Driftgeschwindigkeit. Jeder Träger erfährt die Kraft $q\,\vec{v}_d \times \vec{B}$, und es gibt $n A \ell$ Träger im Draht; die Kraft, die sie empfangen, wird auf das Gitter des Leiters übertragen, also auf den Draht. Die Gesamtkraft ist daher
$$
\vec{F} = n A \ell\; q\,\vec{v}_d \times \vec{B} .
$$
Der Vektor $q\,\vec{v}_d$ hat die Richtung des Stroms, sowohl für positive Träger als auch für negative Träger, und den Betrag $|q|\,v_d$, also $n A \ell\, q\,\vec{v}_d = n\,|q|\,v_d A\;\vec{\ell} = I\,\vec{\ell}$, wo die letzte Gleichheit aus dem Verhältnis zwischen Strom und Driftgeschwindigkeit folgt. Ersetzen Sie $\vec{F} = I\,\vec{\ell} \times \vec{B}$.
:::
::::

:::richiamo{titolo="Eingehende Linienführung einer Bewegung"}
Wenn eine normale Kurve $\gamma$ durch $\vec{r}(t)$ parametrisiert wird, mit $t \in [t_1, t_2]$, wird das Integral der unendlichen Verschiebungen $d\vec{\ell} = \vec{r}\,'(t)\,dt$ durch Komponente und durch das fundamentale Theorem des Kalküls $\displaystyle\int_\gamma d\vec{\ell} = \vec{r}(t_2) - \vec{r}(t_1)$ berechnet. Für Linienintegratoren siehe das Thema Kurven und Linienintegratoren in Mathematischer Analyse 2.
:::

::::teorema{#forza-su-un-filo-curvo titolo="Kraft auf einem Draht von beliebiger Form"}
Ein Draht, der vom Strom $I$ in ein Magnetfeld $\vec{B}$ fließt, wird in jedem seiner unendlichen Abschnitte $d\vec{\ell}$ in Richtung des Stroms durch die Kraft $d\vec{F} = I\,d\vec{\ell} \times \vec{B}$ geleitet, und die Gesamtkraft ist die Integralkraft entlang des Drahts $\gamma$.
$$
\vec{F} = I \int_\gamma d\vec{\ell} \times \vec{B} .
$$
Wenn das Feld **einheitlich** ist und der Draht von der Nummer $P$ auf die Nummer $Q$ geht, dann
$$
\vec{F} = I\,\overrightarrow{PQ} \times \vec{B} ,
$$
Das heißt, die Kraft fällt mit der Kraft auf einem geraden Draht von $P$ bis $Q$ zusammen, die denselben Strom trägt. Insbesondere eine geschlossene Schleife in einem homogenen Feld erfährt **null** Gesamtkraft, weil $P = Q$. Eine Halbrundung des Radius $R$, senkrecht zum Feld, erhält die Kraft des Betrags $2 I R B$, der gleiche Durchmesser, der die Extreme verbindet.

::grafico{assi=0 uguale=1 curve="4*t,-1.4*sin(pi*t)+0.4*sin(3*pi*t),0,1" segmenti="0,0,4,0" vettori="1.6,-1.8,2.4,-1.8,I;2,0.15,2,1.6,F" punti="0,0,pieno,P;4,0,pieno,Q" etichette="-0.97,-2.77,⊗;-0.97,-1.17,⊗;-0.97,0.73,⊗;-0.97,2.03,⊗;0.43,-2.77,⊗;0.43,-1.17,⊗;0.43,0.73,⊗;0.43,2.03,⊗;1.23,-2.77,⊗;1.23,-1.17,⊗;1.23,0.73,⊗;1.23,2.03,⊗;2.43,-2.77,⊗;2.43,-1.17,⊗;2.43,0.73,⊗;2.43,2.03,⊗;3.23,-2.77,⊗;3.23,-1.17,⊗;3.23,0.73,⊗;3.23,2.03,⊗;4.63,-2.77,⊗;4.63,-1.17,⊗;4.63,0.73,⊗;4.63,2.03,⊗" xmin=-1.2 xmax=5.2 ymin=-2.8 ymax=2.6 titolo="Im homogenen Feld wirkt auf den gekrümmten Draht von $P$ nach $Q$ dieselbe Kraft $\vec{F} = I\,\overrightarrow{PQ} \times \vec{B}$ wie auf das gestrichelte gerade Stück"}

:::dimostrazione
Das Segment $d\vec{\ell}$ ist ungefähr gerade, so dass es durch die Formel für die Kraft auf einem geraden Draht $d\vec{F} = I\,d\vec{\ell} \times \vec{B}$ erfährt und die Summe der Beiträge das Integral ist. Wenn $\vec{B}$ konstant ist, kann es durch die Linearität des Kreuzprodukts aus dem Integral herausgenommen werden:
$$
\vec{F} = I \left( \int_\gamma d\vec{\ell} \right) \times \vec{B} = I\,\overrightarrow{PQ} \times \vec{B} ,
$$
weil das Integral der unendlichen Verschiebungen entlang einer Kurve von $P$ bis $Q$ die Gesamtverschiebung $\overrightarrow{PQ}$ ist. Bei einer geschlossenen Kurve ist die Gesamtverschiebung gleich Null, also ist die Kraft gleich Null.
:::
::::

## Drehmoment auf eine Leiterschleife

::::teorema{#momento-su-una-spira titolo="Moment der Kräfte auf einer rechteckigen Spirale"}
Betrachten Sie eine starre rechteckige Leiterschleife mit Seiten $a$ und $b$ und Bereich $A = ab$, die der Strom $I$ und in einem homogenen Magnetfeld $\vec{B}$ senkrecht zu den Seiten der Länge $a$ platziert. $\hat{n}$ sei der Einheitsvektor, der sich normal an der Ebene der Schleife orientiert, die durch die rechte Regel, d.h. mit den in die Richtung des Stroms gelockten Fingern und dem Daumen entlang $\hat{n}$, ausgerichtet ist, und $\theta$ sei der Winkel zwischen $\hat{n}$ und $\vec{B}$. Dann ist die Gesamtkraft auf der Schleife Null und das Drehmoment ist
$$
\vec{\tau} = I A\,\hat{n} \times \vec{B} ,
\qquad
\tau = I A B \sin\theta .
$$
Das Drehmoment neigt dazu, die Schleife in Richtung der Position zu drehen, in der $\hat{n}$ parallel zu $\vec{B}$ ist und in die gleiche Richtung zeigt; es ist maximal, wenn das Feld in der Ebene der Schleife liegt und Null, wenn das Feld senkrecht zur Schleife ist. Eine quadratische Spirale von Seite $10\,\mathrm{cm}$, die von $2{,}0\,\mathrm{A}$ in einem $0{,}50\,\mathrm{T}$-Feld parallel zu seiner Ebene geflogen ist, erleidet den Moment $\tau = 2{,}0 \cdot 0{,}010 \cdot 0{,}50\,\mathrm{N\cdot m} = 1{,}0 \cdot 10^{-2}\,\mathrm{N\cdot m}$.

::grafico{assi=0 uguale=1 unicolore=1 linee="1.149,-0.964 -1.149,0.964;-3.2,-2.6 3.2,-2.6;-3.2,2.6 3.2,2.6" vettori="-1.149,0.964,-1.149,2.264,F;1.149,-0.964,1.149,-2.264,−F;0,0,0.9,1.072,n̂;1.4,-2.6,3.1,-2.6,B;1.4,2.6,3.1,2.6" segmenti="0,0,2,0" punti="0,0,pieno" etichette="-1.769,0.814,⊙;1.399,-1.114,⊗;0.55,0.18,θ;-0.6,-0.45,O" xmin=-3.4 xmax=3.4 ymin=-2.9 ymax=2.9 titolo="Rechteckschleife in Blickrichtung der Seiten der Länge $a$. Die Kräfte $\vec{F}$ und $-\vec{F}$ bilden ein Kräftepaar mit Hebelarm $b\sin\theta$, das $\hat{n}$ in Richtung $\vec{B}$ dreht"}

:::dimostrazione
Wir wählen den Rahmen mit $\vec{B} = B\,\hat{\imath}$ und $z$ Achse parallel zu den Seiten der Länge $a$, mit dem Ursprung $O$ in der Mitte der Schleife; der Unit Vektor $\hat{n}$ liegt dann in der $xy$ Ebene und bildet den Winkel $\theta$ mit der $x$ Achse. Nach der Formel für die Kraft auf einem Draht beliebiger Form ist die Gesamtkraft auf der geschlossenen Schleife gleich Null, so dass das Drehmoment nicht vom Bezugspunkt abhängt, und wir berechnen es ungefähr $O$.

- Die Seiten der Länge $b$ sind senkrecht zur $z$ Achse und tragen entgegengesetzte Ströme. Die Kräfte auf ihnen sind parallel zur $z$ Achse, gegenüber, und an den Mittelpunkten der beiden Seiten, die beide auf der $z$ Achse liegen, angewendet, so dass sie entlang der gleichen Linie und ihr Gesamtdrehmoment ist Null.
- Die Seiten der Länge $a$ sind parallel zur $z$ Achse und tragen entgegengesetzte Ströme, so dass sie nach der Formel für die Kraft auf einem geraden Draht die Kräfte $I a B\,\hat{\jmath}$ und $-I a B\,\hat{\jmath}$ erleben, die ein Paar bilden. Der Hebelarm des Paares ist der Abstand zwischen den beiden Handlungslinien, d.h. die Projektion auf die $x$ Achse der Seite der Länge $b$; diese Seite ist senkrecht zu $\hat{n}$, daher entspricht die Projektion $b\sin\theta$.

Das Drehmoment des Paares hat somit die Stärke $I a B \cdot b\sin\theta = I A B \sin\theta$ und ist entlang der $z$ Achse gerichtet. Wenn man die rechte Regel auf das Paar anwendet, überprüft man, dass es $\hat{n}$ in Richtung $\vec{B}$ dreht, d.h. dass $\vec{\tau}$ die Richtung $\hat{n} \times \vec{B}$ hat.
:::
::::

## Magnetisches Moment und Energie einer Leiterschleife

:::definizione{#momento-magnetico titolo="Magnetisches Moment"}
Eine ebene Luft von $A$ durch den Strom $I$ hat **magnetischer Moment**
$$
\vec{\mu} = I A\,\hat{n} ,
$$
wobei $\hat{n}$ der Einheitsvektor ist, der sich an der nach rechts gerichteten Schleife in Richtung des Stroms orientiert; eine Spule von $N$ identischen, eng gewundenen Drehungen hat $\vec{\mu} = N I A\,\hat{n}$. Das magnetische Moment wird im $\mathrm{A \cdot m^2}$ gemessen. Mit dieser Menge wird das Drehmoment in einem homogenen Feld geschrieben
$$
\vec{\tau} = \vec{\mu} \times \vec{B} ,
\qquad
\tau = \mu B \sin\theta ,
$$
und die Formel hält für planare Schlaufen beliebiger Form, weil eine Schlaufe durch viele dünne rechteckige Schlaufen nebeneinander angenähert werden kann, deren Ströme auf den geteilten Seiten absagen. Eine $50$ spire Spule von $10\,\mathrm{cm} \times 5{,}0\,\mathrm{cm}$ von $2{,}0\,\mathrm{A}$ ha $\mu = 50 \cdot 2{,}0 \cdot 5{,}0 \cdot 10^{-3}\,\mathrm{A\cdot m^2} = 0{,}50\,\mathrm{A\cdot m^2}$, und in einem $0{,}30\,\mathrm{T}$ Feld erleidet er höchstens $0{,}15\,\mathrm{N\cdot m}$ Moment. Eine magnetische Nadel hat auch einen magnetischen Moment, der vom Südpol zum Nordpol führt und sich in einem äußeren Feld mit $\vec{\mu}$ parallel und $\vec{B}$ zusammenführt.
:::

::::teorema{#energia-momento-magnetico titolo="Energie eines magnetischen Moments in einem homogenen Feld"}
Eine starre Luft mit magnetischem Moment $\vec{\mu}$, frei zu drehen in einem einheitlichen magnetischen Feld $\vec{B}$, hat die potentielle Energie
$$
U = -\vec{\mu} \cdot \vec{B} = -\mu B \cos\theta ,
$$
mit der Null an der Position $\theta = \dfrac{\pi}{2}$. Die Energie ist mindestens, $-\mu B$, für $\theta = 0$, die eine Position von **stabilem Gleichgewicht** ist, und es ist maximal, $\mu B$, für $\theta = \pi$, die eine Position von instabilem Gleichgewicht ist. Die Arbeit, die ein externer Agent tut, um die Schleife langsam von $\theta_1$ bis $\theta_2$ zu drehen, ist $W = U(\theta_2) - U(\theta_1)$. Um die Spule mit $\mu = 0{,}50\,\mathrm{A\cdot m^2}$ von $\theta = 0$ auf $\theta = \pi$ in einem Feld von $0{,}30\,\mathrm{T}$ umzudrehen, wird die Arbeit $W = 2\mu B = 0{,}30\,\mathrm{J}$ benötigt.

::grafico{f="-cos(x)" xmin=-0.4 xmax=6.8 ymin=-1.6 ymax=1.6 nomi="θ,U" legenda="U = -\mu B \cos\theta" punti="0,-1,pieno;3.1416,1,pieno;6.2832,-1,pieno" etichette="3.0,1.25,π;5.4,-1.4,stabile;3.5,1.2,instabile;6.1,-0.75,2π" titolo="Die Energie $U = -\mu B\cos\theta$ der Schleife in Einheiten von $\mu B$ hat ein Minimum bei $\theta = 0$ (stabiles Gleichgewicht) und ein Maximum bei $\theta = \pi$ (instabiles Gleichgewicht)"}

:::dimostrazione
Das Drehmoment der magnetischen Kräfte ist senkrecht zur Ebene von $\hat{n}$ und $\vec{B}$, also entlang der Drehachse gerichtet, und sein Bestandteil entlang der Achse, positiv in die Richtung, in die $\theta$ steigt, ist $\tau_\theta = -\mu B \sin\theta$, weil das Drehmoment $\hat{n}$ in Richtung $\vec{B}$ dreht. In einer unendlichen Rotation $d\theta$ macht das Drehmoment die Arbeit $\tau_\theta\,d\theta$, wie im Thema über starre Körperdynamik gezeigt, so von $\theta_1$ bis $\theta_2$
$$
W_{\text{mag}} = \int_{\theta_1}^{\theta_2} (-\mu B \sin\theta)\,d\theta = \mu B \cos\theta_2 - \mu B \cos\theta_1 .
$$
Die Arbeit hängt nur vom Anfangs- und Endwinkel ab, daher ist eine potentielle Energie $U$ mit $W_{\text{mag}} = U(\theta_1) - U(\theta_2)$ mit dem magnetischen Moment verbunden; die Funktion $U(\theta) = -\mu B\cos\theta$ erfüllt diese Gleichheit und verschwindet bei $\theta = \dfrac{\pi}{2}$. Wir haben $U'(\theta) = \mu B \sin\theta$, Null für $\theta = 0$ und $\theta = \pi$ und $U''(\theta) = \mu B\cos\theta$, positiv bei $0$ und negativ bei $\pi$; durch das Kriterium für die Stabilität des Gleichgewichts, wie im Thema Arbeit und Energie in der Physik 1, ist die erste Position stabil und die zweite instabil. Schließlich ändert sich in einer langsamen Rotation die kinetische Energie nicht, so dass die Arbeit des äußeren Arbeitsmittels das Gegenteil der magnetischen Arbeit ist, $W = -W_{\text{mag}} = U(\theta_2) - U(\theta_1)$.
:::
::::

:::esempio{titolo="Orbitalmagnetischer Moment des Elektrons"}
Im Bohr-Modell des Wasserstoffatoms bewegt sich das Elektron entlang eines Radius von $r = 5{,}29 \cdot 10^{-11}\,\mathrm{m}$ mit Geschwindigkeit $v = 2{,}19 \cdot 10^6\,\mathrm{m/s}$. Die Bewegung entspricht einer Schleife, die den Strom $I = \dfrac{e}{T} = \dfrac{e v}{2\pi r}$ trägt, da in jeder Periode die Ladung $e$ einmal durch jeden Punkt der Umlaufbahn geht. Der Bereich der Schleife ist $\pi r^2$, also
$$
\mu = I\,\pi r^2 = \frac{e v r}{2} = \frac{1{,}60 \cdot 10^{-19} \cdot 2{,}19 \cdot 10^6 \cdot 5{,}29 \cdot 10^{-11}}{2}\,\mathrm{A\cdot m^2} \approx 9{,}27 \cdot 10^{-24}\,\mathrm{A\cdot m^2} .
$$
Dieser Wert ist das **Bohr-Magneton**, die natürliche Einheit von atomaren magnetischen Momenten. Da die Elektronenladung negativ ist, zirkuliert der Strom in der Richtung, die der Bewegung gegenüber steht, und das magnetische Moment ist dem kreisförmigen Impuls der Umlaufbahn entgegengesetzt. Atommagnetische Momente sind am Ursprung der magnetischen Eigenschaften von Materialien, für die das Thema auf den Quellen des Magnetfeldes zu sehen.
:::

:::osservazione{#motore-e-galvanometro titolo="Elektromotor und Galvanometer"}
In einem Gleichstrom-Elektromotor rotiert eine Spule in einem Magnetfeld unter der Wirkung des Drehmoments $\vec{\mu} \times \vec{B}$. Bei dem Strom immer in der gleichen Richtung schwingt die Spule um die Position des stabilen Gleichgewichts; ein Pendler kehrt den Strom jeden halben Dreh um, wenn $\vec{\mu}$ durch die Richtung $\vec{B}$ geht, und so hält das Drehmoment die gleiche Drehrichtung.

In der beweglichen Spule **galvanometer** ist das Feld radial, so dass die Ebene der Spule immer die Richtung des Feldes enthält und das Drehmoment der magnetischen Kräfte $N I A B$ in jeder Position entspricht. Eine Spiralfeder übt einen Moment des Rückrufs $\kappa\,\phi$ aus, der proportional zum Drehwinkel $\phi$; zum Gleichgewicht $N I A B = \kappa\,\phi$ ist der Winkel $\phi = \dfrac{N A B}{\kappa}\, I$ also proportional zum Strom.
:::
