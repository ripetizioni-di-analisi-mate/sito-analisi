---
titolo: "Ebene Scheiben und Plattenbiegung"
sommario: "Anhand der Mittelfläche einer Platte lassen sich Membran- und Biegewirkungen unterscheiden und mit dem Modell von Kirchhoff–Love Verschiebungen, Momente und Querkräfte berechnen."
---

## Mittelebene und Membrankräfte

:::definizione{#piano-medio titolo="Mittelebene und Dicke"}
Ein ebenes Flächentragwerk hat in seiner Ebene die beiden Abmessungen $a$ und $b$ sowie die Dicke $h$. Wir beschreiben die Mittelebene mit den Koordinaten $x$ und $y$ und messen die Koordinate $z$ von dieser Ebene aus. Bei einer horizontalen Platte wählen wir die positive Richtung von $z$ nach unten. Die beiden Plattenoberflächen liegen somit bei $-\dfrac h2$ und $\dfrac h2$. Mithilfe der Mittelebene lassen sich die von allen Fasern eines Querschnitts übertragenen Kräfte und Momente auf dieselbe Fläche beziehen.

::struttura{poligoni="0,0 6,0 6,3.6 0,3.6" frecce="0,0,2.1,0,x;0,0,0,1.8,y" quote="0 0,6 0,a;6 3.6,6 0,b" riferimento=0 titolo="Draufsicht auf die Mittelfläche mit den Abmessungen a und b"}

::struttura{poligoni="0,-0.55 6,-0.55 6,0.55 0,0.55" tratteggi="0,0 6,0" quote="6 -0.55,6 0.55,h" frecce="0,0,2.4,0,x;0,0,0,-1.25,z" riferimento=0 titolo="Schnitt in x-Richtung mit gestrichelter Mittelfläche und nach unten positiver z-Achse"}
:::

:::definizione{#risultanti-membranali titolo="Resultierende Membrankräfte"}
Wenn die Lasten in der Mittelebene wirken, kann eine zweidimensionale Beschreibung auf den **Membrankraft-Ergebnis** basieren. $N_x$ und $N_y$ die normalen Ergebnisstoffe und $N_{xy}$ die Querkraft Ergebnis pro Stück Länge des Schnitts. $\sigma_x$ ist beispielsweise die Normalspannung in $x$ Richtung, $\tau_{xy}$ die Schubspannung auf den Streben normal bis $x$ und $y$. Die daraus resultierenden Stoffe werden durch die Integration durch die Dicke gewonnen.
$$
N_x=\int_{-\frac{h}{2}}^{\frac{h}{2}}\sigma_x\,\mathrm dz,
\qquad
N_{xy}=\int_{-\frac{h}{2}}^{\frac{h}{2}}\tau_{xy}\,\mathrm dz.
$$
Das entsprechende Integral von $\sigma_y$ ergibt $N_y$. Die Einheiten sind Kraft pro Einheitslänge. Eine konstante Spannung von $25\,\mathrm{MPa}$ in einer dicken Platte $8\,\mathrm{mm}$ gibt $N_x=200\,\mathrm{N/mm}$, d.h. $200\,\mathrm{kN/m}$. Ein halbes Meter langer Schnitt überträgt dann eine normale Gesamtkraft von $100\,\mathrm{kN}$, wenn die Spannung diesen Wert über die gesamte Länge des Schnittes hält.

::struttura{poligoni="0,0 6,0 6,3.4 0,3.4" frecce="0,0,2,0,x;0,0,0,1.7,y;0,1.7,-1.1,1.7,N_x;6,1.7,7.1,1.7,N_x" riferimento=0 titolo="Zug in der Mittelfläche mit resultierender Normalkraft je Längeneinheit"}
:::

:::osservazione{titolo="Unterschied zwischen Membrankraft und Moment"}
Eine gleichmäßige Normalspannung in der Dicke erzeugt eine Membrankraft. Sein Moment um den Mitteldecker verschwindet, weil der integrand $z\sigma_x$ in $z$ seltsam ist. Eine $z$-abhängige Spannungsverteilung hat jedoch nichts bewirkt, weil $\sigma_x$ ungerade ist. Es erzeugt jedoch einen Moment, weil $z\sigma_x$ proportional zu $z^2$ ist. Für ein homogenes, linear elastisches Material mit einer Dicke symmetrisch um die Mittelebene können die beiden Verteilungen überlagert werden. Die erste stellt die in-plane Antwort und die zweite die Biegereaktion dar.
:::

:::osservazione{titolo="Gleichgewicht in der Scheibenebene"}
In einer nur in der Ebene belasteten Platte überträgt ein rechteckiges Element sowohl normale als auch tangentiale Kräfte an seinen Kanten. $f_x$ und $f_y$ die angewandten Kräfte in Richtung $x$ und $y$ pro Einheitsfläche des Mittelflugzeugs bezeichnen. Kräftegleichgewicht in jeder Richtung gibt
$$
\begin{aligned}
\partial_xN_x+\partial_yN_{xy}+f_x&=0,\\[6pt]
\partial_xN_{xy}+\partial_yN_y+f_y&=0.
\end{aligned}
$$
Die erste Gleichung beinhaltet die Variation $N_{xy}$ in Richtung $y$, da ein Abschnitt normal bis $y$ eine Kraft entlang $x$ übertragen kann. Wenn das Panel in gleichmäßiger Spannung ist, ist $N_x$ konstant und die anderen resultierenden Stoffe können Null sein. Ohne verteilte Kräfte verschwinden die Ableitungen, die das lokale Gleichgewicht befriedigen. Die vorgeschriebenen Kräfte müssen noch an den belasteten Kanten aufgetragen werden. An Kanten parallel zu $x$ erzeugt das daraus resultierende $N_x$ allein wirkende keine normale Zug. Dieses Spannungsfeld kann daher ein Panel mit freien Längskanten darstellen. Das Gleichgewicht der Mittelebene allein bestimmt die Belastung nicht. Die Belastungen ergeben sich aus dem elastischen konstitutiven Gesetz zusammen mit den Bindungen der in-plane Verschiebung.
:::

:::esempio{titolo="Unterseite einer Betonfahrbahnplatte"}
Die Unterseite zeigt eine in zwei in-plane Richtungen ausdehnende Fläche. Wenn beide Richtungen an der Biegung teilnehmen, verwendet das Plattenmodell eine Querverlagerung, die von zwei Koordinaten abhängt. Das Auflagersanordnung bestimmt die Randbedingungen.

<figure class="grafico foto-tecnica"><img src="/immagini/scienza-delle-costruzioni/sottoponte-tolosa.webp" alt="Sottoponte del Pont Saint-Pierre a Tolosa con vista del piano inferiore dell’impalcato" width="1280" height="988" loading="lazy" decoding="async"><figcaption>Superficie inferiore di un impalcato in calcestruzzo. Foto ridimensionata di <a href="https://commons.wikimedia.org/wiki/File:Pont-Saint-Pierre_-_Toulouse_-Sous-face_du_tablier_en_b%C3%A9ton.jpg">Archaeodontosaurus</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>.</figcaption></figure>
:::

## Annahmen nach Kirchhoff–Love

:::definizione{#kirchhoff-love titolo="Kinematik der dünnen Platte"}
Die Theorie von **Kirchhoff-Love** beschreibt die Biegung einer dünnen Platte mit kleinen Neigungen. Die Linien, die zunächst normal zum Mitteldeck sind, bleiben gerade und normal zum verformten Mittelfeld. Die Querverdrängung $w(x,y)$ ist nach unten positiv und wird entlang jeder dieser Linien konstant angenommen. $u_0(x,y)$ und $v_0(x,y)$ bezeichnen die Verschiebungen des Mittelflugzeugs in Richtung $x$ und $y$. Das linearisierte Modell gibt
$$
u(x,y,z)=u_0(x,y)-z\,w_{,x}(x,y),
\qquad
v(x,y,z)=v_0(x,y)-z\,w_{,y}(x,y).
$$
Die Notation $w_{,x}$ bezeichnet die Differenzierung in Bezug auf $x$. Bei Höhe $z$ ergibt sich bei der Drehung der Normalebene eine Verschiebung in der Ebene, die proportional zur Entfernung zur Mittelebene ist. Ein konstanter Steigungsabschnitt dreht sich ohne die Entwicklung von Flexion. Wo die Steigung von Punkt zu Punkt variiert, verlängern sich einige Fasern und andere verkürzen sich.

::struttura{tratteggi="1.5,-0.4 1.5,0.4;4.5,-0.4 4.5,0.4" frecce="0,0,2,0,x;0,0,0,-1.2,z" linee="0,0 6,0;0,-0.7 1,-0.76 2,-0.93 3,-1.05 4,-0.93 5,-0.76 6,-0.7;1.42,-1.29 1.58,-0.39;4.58,-1.29 4.42,-0.39" etichette="3,0.15,piano medio;3,-1.45,superficie deformata" riferimento=0 titolo="Normalen zur Mittelfläche vor und nach der Verdrehung im Schnitt"}
:::

:::osservazione{titolo="Zur Höhenkoordinate proportionale Dehnungen"}
Betrachten wir das Biegen allein, mit $u_0=v_0=0$. Die Normalspannung in $x$ Richtung ist $\varepsilon_x=\partial_x u=-z\,w_{,xx}$. In ähnlicher Weise, $\varepsilon_y=-z\,w_{,yy}$. Die in-plane Engineering Querkraftnspannung ist die Summe aus zwei Ableitungen und entspricht somit $\gamma_{xy}=\partial_y u+\partial_x v=-2z\,w_{,xy}$. Der gemischte Ableitung misst die Veränderung der Steigung entlang $x$, wenn sich der Beobachtungspunkt in Richtung $y$ bewegt. Es erscheint daher zweimal in der technischen Querkraft, einmal aus jeder Richtung.

Die Annahme auf die Normalen impliziert Null Querkraft Belastung in der angenommenen Kinematik. Die Querkraftnresultate $Q_x$ und $Q_y$ sind dennoch aus dem Momentengleichgewicht zu finden. Das Modell vernachlässigt ihren Beitrag zur Durchbiegung. Eine relativ dicke Platte oder ein Bereich, der einer konzentrierten Belastung sehr nahe ist, kann eine Beschreibung erfordern, die auch die Verformung darstellt.
:::

## Plattensteifigkeit und Plattenmomente

::::teorema{#rigidezza-flessionale titolo="Biegesteifigkeit der isotropen Platte"}
Betrachten Sie eine homogene, isotrope, linear elastische Platte mit konstanter Dicke. $E$ ist Elastizitätsmodul und $\nu$ Poissons Verhältnis. Nach dem plane-stress konstitutiven Gesetz ist die **flexuelle Steifigkeit**
$$
D=\frac{Eh^3}{12(1-\nu^2)}.
$$
Da $E$ in Pascals und $h^3$ in Kubikmetern gemessen wird, wird $D$ in Newtonmetern gemessen. Bei gleichem Material verdoppelt sich $h$ multipliziert $D$ mit acht. Ein Fehler bei der Umwandlung der Dicke kommt dann in den Würfel in die Berechnung.

:::dimostrazione
Im ebenen Spannungszustand, $\sigma_x=\dfrac{E}{1-\nu^2}(\varepsilon_x+\nu\varepsilon_y)$. Die Substitution der reinen Biegestämme gibt eine Spannung, die linear mit $z$ variiert. Um den Moment der Belastung um die Mittelebene zu erhalten, multiplizieren Sie mit $z$ und integrieren.
$$
\begin{aligned}
\int_{-\frac{h}{2}}^{\frac{h}{2}} z\sigma_x\,\mathrm dz
&=-\frac{E}{1-\nu^2}
   \bigl(w_{,xx}+\nu w_{,yy}\bigr)
   \int_{-\frac{h}{2}}^{\frac{h}{2}}z^2\,\mathrm dz\\[6pt]
&=-\frac{Eh^3}{12(1-\nu^2)}
   \bigl(w_{,xx}+\nu w_{,yy}\bigr).
\end{aligned}
$$
Der gemeinsame Faktor, der die Krümmungen multipliziert, ist $D$. Der Begriff in $\nu w_{,yy}$ bleibt, weil die Normalspannung in Richtung $y$ auch zur Belastung in Richtung $x$ beiträgt.
:::
::::

:::definizione{#momenti-piastra titolo="Momente je Längeneinheit"}
$M_x$ und $M_y$ bezeichnen die Momente, die durch die Integration von $z\sigma_x$ und $z\sigma_y$ durch die Dicke erreicht werden. $M_{xy}$ bezeichnen den Moment, der durch die Integration von $z\tau_{xy}$ erreicht wird. Mit $z$ positiven Abwärtstrends ist das Moment-Kurvatur-Gesetz
$$
\begin{aligned}
M_x&=-D(w_{,xx}+\nu w_{,yy}),\\[6pt]
M_y&=-D(w_{,yy}+\nu w_{,xx}),\\[6pt]
M_{xy}&=-D(1-\nu)w_{,xy}.
\end{aligned}
$$
Das dritte Verhältnis verwendet Schubmodul $G=\dfrac{E}{2(1+\nu)}$ und die technische Schubverzerrung $-2z\,w_{,xy}$. Die Multiplikation um $G$ absorbiert den Faktor zwei. Die Ergebniswerte des Plattenmoments werden in Newton oder Newtonmetern pro Meter Rand gemessen. Wenn ein Schnitt der Länge $2\,\mathrm{m}$ einen gleichmäßigen $M_x=6\,\mathrm{kN}$ trägt, ist der Gesamtmoment, der über ihn übertragen wird, $12\,\mathrm{kN\,m}$.

::struttura{poligoni="0,0 6,0 6,3.4 0,3.4" tratteggi="3,0 3,3.4" frecce="0,0,1.8,0,x;0,0,0,1.6,y;3,1.7,4.2,1.7,n" etichette="3,3.75,taglio normale a x" riferimento=0 titolo="Schnitt durch die Mittelfläche senkrecht zu x zur Definition von M_x und M_xy"}
:::

:::esempio{titolo="Moment auch in krümmungsfreier Richtung"}
Eine Platte, die an eine zylinderförmige Verformung gebunden ist, hat $w_{,yy}=w_{,xy}=0$. Wenn in der Prüfstelle $w_{,xx}=-0{,}003\,\mathrm{m^{-1}}$, $D=5\,\mathrm{MN\,m}$ und $\nu=0{,}2$ $M_x=15\,\mathrm{kN}$ erreicht wird. Außerdem gilt $M_y=\nu M_x=3\,\mathrm{kN}$. Der zweite Moment ist die konstitutive Reaktion, die benötigt wird, um die Nullkrümmung entlang des $y$ zu halten. Wäre die Längskante frei, könnte dieses zylindrische Biegefeld mit dem an dieser Kante erforderlichen Nullmoment unvereinbar sein.
:::

:::esempio{titolo="Biegung mit entgegengesetzt gerichteter Querkrümmung"}
Angenommen, die Platte ist frei, sich entlang $y$ zu kurven und der Moment $M_y$ verschwindet über einer Region. Wenn der normale Moment $x$ eine Krümmung $w_{,xx}=-0{,}004\,\mathrm{m^{-1}}$ und $\nu=\dfrac14$ ergibt, bedeutet der Zustand $M_y=0$ $w_{,yy}=-\nu w_{,xx}=0{,}001\,\mathrm{m^{-1}}$. Die beiden Krümmungen haben entgegengesetzte Vorzeichen. Für $D=6\,\mathrm{MN\,m}$ ergibt sich daraus $M_x=22{,}5\,\mathrm{kN}$. Wenn die Querkrümmung an der gleichen Stelle zurückgehalten würde, wäre das Ergebnis $M_x=24\,\mathrm{kN}$ und ein Moment $M_y=6\,\mathrm{kN}$ würde sich entwickeln. Die beiden Werte entsprechen unterschiedlichen kinematischen Bedingungen. Die zylindrische Biegung ist daher eine Modellierungsannahme, die mit den Beschränkungen übereinstimmen muss.
:::

:::osservazione{titolo="Ermittlung der Spannungen in den Randfasern"}
Bei reiner Biegeung, wenn die Normalspannung linear durch die Dicke variiert, schreiben Sie $\sigma_x(z)=k_x z$. Die Definition des Moments gibt $k_x=\dfrac{12M_x}{h^3}$. Im Gesicht mit positiver Durchdickeskoordinate ist der Stress daher $\sigma_x(\dfrac h2)=\dfrac{6M_x}{h^2}$. Auf der gegenüberliegenden Seite hat es das entgegengesetzte Vorzeichen. Für $h=0{,}12\,\mathrm m$ und $M_x=12\,\mathrm{kN}$ Die untere Seite ist im Zug mit $\sigma_x=5\,\mathrm{MPa}$. Wenn auch eine gleichmäßige Membranresultante entlang dieses Schnittes vorhanden ist, fügt sie $\dfrac{N_x}{h}$ der Belastung an jedem Gesicht hinzu. Ein Mittelwert kann dann die Druckfestigkeit auf der Oberseite verringern oder in Zugkraft verwandeln. Dies unterscheidet den Beitrag der mittleren Belastung von der durch die Dicke der Belastung Gradient.
:::

## Gleichgewicht in Querrichtung und Querkräfte

::::teorema{#tagli-equilibrio titolo="Momenten- und Kräftegleichgewicht"}
$q(x,y)$ die Querlast pro Flächeneinheit, positiv nach unten. $Q_x$ und $Q_y$ sind die Scherresultanten pro Stücklänge auf den Abschnitten normal bis $x$ bzw. $y$. In einer Region mit unterschiedlichen Feldern und ohne verteilte Paare,
$$
\begin{aligned}
Q_x&=\partial_x M_x+\partial_y M_{xy},\\[6pt]
Q_y&=\partial_x M_{xy}+\partial_y M_y,\\[6pt]
\partial_x Q_x+\partial_y Q_y+q&=0.
\end{aligned}
$$
Die Querkraft in der $x$ Richtung hängt daher sowohl davon ab, wie $M_x$ in Richtung $x$ variiert, als auch davon, wie der Drehmoment $M_{xy}$ in Richtung $y$ variiert. Im Allgemeinen ist die Neigung eines beliebigen Momentenverlaufs nur ein Teil der Gleichgewichtsbedingung.

:::dimostrazione
Isolieren Sie ein unendliches Rechteck mit Seiten $\mathrm dx$ und $\mathrm dy$. Der Unterschied zwischen den auf den Gesichtern übertragenen Momenten normal bis $x$, geteilt durch die Fläche, neigt zu $\partial_x M_x$. Die Variation der Drehmomente auf den Gesichtern normal bis $y$ gibt den zweiten Beitrag. Moment-Gleichgewicht gibt den ersten Scherausdruck, und Momente in der orthogonalen Richtung gibt die zweite. Das Querkraftgleichgewicht fügt die Scherdifferenzen auf den beiden Flächenpaaren der Kraft $q\,\mathrm dx\,\mathrm dy$ hinzu. Die Trennung durch den Bereich und die Übernahme der Grenze gibt die letzte Gleichung.
:::
::::

:::teorema{#equazione-piastra titolo="Biharmonische Plattengleichung"}
$D$ konstant und $w$ viermal unterschiedsfähig gegenüber der betrachteten Region. Die Ersetzung der Moment-Kurvatur-Beziehungen in die Gleichgewichtsgleichung ergibt
$$
D\bigl(w_{,xxxx}+2w_{,xxyy}+w_{,yyyy}\bigr)=q.
$$
Die beiden gemischten Ableitungen-Bedingungen entstehen, wenn die Beiträge aus $M_{xy}$ zu den Ableitungen der anderen Momente hinzugefügt werden. Wenn $\Delta w=w_{,xx}+w_{,yy}$ den Laplacian bezeichnet, wird die Gleichung $D\Delta^2 w=q$. Diese Form zeigt, dass das Biegen in die beiden Richtungen auch dann gekoppelt wird, wenn das Material identische Eigenschaften in alle Richtungen hat.

::struttura{poligoni="0,0 5,0 5,3.5 0,3.5" frecce="0,0,1.6,0,x;0,0,0,1.4,y;0,1.75,-0.95,1.75,n;5,1.75,5.95,1.75,n;2.5,0,2.5,-0.95,n;2.5,3.5,2.5,4.45,n" etichette="2.5,1.75,q" riferimento=0 titolo="Element der Mittelfläche mit äußeren Normalen an den vier Seiten und Querlast q"}
:::

## Zylindrische Biegung

:::definizione{#flessione-cilindrica titolo="Reduktion auf einen Plattenstreifen"}
Wenn Geometrie, Lasten und Rückhalteeinrichtungen ein von $y$ unabhängiges Auslenkfeld ermöglichen, reduziert sich das Modell auf zylindrische Biegen und $w=w(x)$. Dann $M_x=-D w''$, $M_y=-D\nu w''$ und $M_{xy}=0$. Das Gleichgewicht reduziert sich auf $D w''''=q(x)$. Die Gleichung hat dieselbe Form wie die Balkengleichung, wobei die internen Aktionen pro Einheitsbreite der Platte ausgedrückt werden. Diese Reduktion gilt, wenn die Reaktion unabhängig von $y$ sein kann, z.B. in einem Streifen, der sehr lang in diese Richtung ist, weg von seinen Querenden.

::struttura{nodi="A,0,0;B,6,0" aste="A-B" vincoli="A,cerniera;B,carrello" carichi="A,B,0.65,0.65,q" riferimento=0 frecce="-0.45,-0.85,0.05,-0.85,x;-0.45,-0.85,-0.45,-1.25,z" quote="A,B,L" titolo="Schnitt durch einen einfach gelagerten Streifen unter Gleichlast"}
:::

:::esempio{titolo="Gelenkig gelagerter Plattenstreifen mit Gleichlast"}
$L$ sei der Abstand zwischen zwei Stützlinien und $q$ eine gleichmäßig verteilte Last. Das Gleichgewicht pro Einheitsbreite gibt eine Reaktion $\dfrac{qL}{2}$ entlang jeder Linie. Beim Schneiden von Assisse $x$ ergab die Last zwischen Null und $x$ $qx$ mit Arm $\dfrac x2$. Daraus folgt, dass
$$
M_x(x)=\frac{qLx}{2}-\frac{qx^2}{2}.
$$
Da $M_x=-Dw''$, integrieren Sie zweimal und setzen $w(0)=w(L)=0$. Die Lösung in Form
$$
w(x)=\frac{q}{24D}\bigl(L^3x-2Lx^3+x^4\bigr).
$$
Die Steigung ist in der Symmetrie gleich Null. In diesem Abschnitt ist der Moment $\dfrac{qL^2}{8}$ und die Durchbiegung $\dfrac{5qL^4}{384D}$. Für die gleiche Lastintensität, Steifigkeit und Stützen, erhöht sich das Moment mit dem Quadrat der Spannweite und die Durchbiegung mit seiner vierten Kraft.
:::

## Bedingungen an Rändern und Ecken

:::definizione{#condizioni-bordo titolo="Eingespannte, gelenkig gelagerte und freie Ränder"}
Entlang einer geraden Kante ist $n$ die nach außen normale Richtung und $t$ die Tangente Richtung. $M_{nn}$ das Biegemoment normal zur Kante, $M_{nt}$ den Kantendrehmoment und $Q_n$ die Querkraft über die Kante bezeichnen. Die homogenen Kirchhoff-Love Randbedingungen nehmen unterschiedliche Formen an.

- An einem geklemmten Rand verschwinden die Durchbiegung $w$ und der normale Ableitung $\partial_n w$.
- An einer einfach gestützten Kante verschwinden $w$ und $M_{nn}$ beide.
- Entlang einer freien Kante ohne aufgetragene Belastung verschwinden $M_{nn}$ und die **effektive Querkraft** $V_n=Q_n+\partial_t M_{nt}$ beide von den Ecken weg.

Der Drehmoment ist mit der Variation $w$ entlang der Kante verbunden. Die Integration seiner Arbeit entlang der Kante überträgt eine tangentielle Ableitung vom Verschiebungsfeld auf das Momentfeld. Dadurch entsteht der Begriff $\partial_t M_{nt}$ in der effektiven Querkraft. Am Ende der Kante erscheint auch ein konzentrierter Beitrag. An einer freien Ecke müssen daher die Eckaktionen mit den Orientierungen beider anliegenden Kanten ausgewertet werden. Eine Eckreaktion kann in einer Platte vorhanden sein, die auch im Scheitelpunkt gehalten wird.

::struttura{poligoni="0,0 5,0 5,3.4 0,3.4" tratteggi="5,0 5,3.4" frecce="0,0,1.7,0,x;0,0,0,1.6,y;5,1.3,6,1.3,n;5,1.3,5,2.7,t" riferimento=0 titolo="Außennormale und Tangente an einem geraden Rand"}
:::

:::esempio{titolo="Effektive Querkraft am Rand x gleich a"}
Am rechten Rand einer rechteckigen Platte, $\boldsymbol n$ entlang $+x$ und $\boldsymbol t$ entlang $+y$ nehmen. Dann $Q_n=Q_x$ und $M_{nt}=M_{xy}$. Wenn $Q_x=-5\,\mathrm{kN/m}$ und $\partial_y M_{xy}=2\,\mathrm{kN/m}$, die effektive Querkraft ist $-3\,\mathrm{kN/m}$. Dieser Wert kann eine vorgeschriebene Last darstellen, während eine lastfreie Kante die Summe zum Verschwinden benötigt. Nur $Q_x$ zu überprüfen würde den Drehmomentbeitrag weglassen.
:::

:::esempio{titolo="Kontrolle der Randwerte anhand der Verformung"}
Betrachten Sie das Durchbiegungsfeld $w(x,y)=A x^2$ bei $x=0$, mit $A$ Konstante und nicht Null. Am Rand $w=0$ und $\partial_n w=0$ weil $\partial_x w=2Ax$ und die nach außen normal auf den linken Punkten entlang $-x$. Das Feld erfüllt somit die kinematischen Bedingungen für eine geklemmte Kante auf diesem Segment. Das normale Biegemoment ist jedoch $M_{nn}=-2DA$. Für eine einfach gelagerte Kante ohne angewendetes Paar, würde dieses gleiche Momentfeld einen Rest von nicht Null hinterlassen. Die Kontrolle nur der Durchbiegung würde die beiden Stützen nicht unterscheiden.
:::

## Rechteckplatte und Navier’sche Lösung

::::teorema{#navier titolo="Verhalten unter sinusförmiger Last"}
Betrachten Sie eine rechteckige Platte mit Seiten $a$ und $b$, idealerweise einfach an allen vier Kanten unterstützt. $m$ und $n$ sind positive Ganzzahlen, mit $\alpha_m=\dfrac{m\pi}{a}$ und $\beta_n=\dfrac{n\pi}{b}$. Für eine Last
$$
q(x,y)=q_{mn}\sin(\alpha_m x)\sin(\beta_n y)
$$
seine lineare elastische Reaktion hat die gleiche Form und Amplitude
$$
W_{mn}=\frac{q_{mn}}{D(\alpha_m^2+\beta_n^2)^2}.
$$

::struttura{poligoni="0,0 5,0 5,3.4 0,3.4" tratteggi="-0.2,0 -0.2,3.4;5.2,0 5.2,3.4;0,-0.2 5,-0.2;0,3.6 5,3.6" quote="0 0,5 0,a;5 0,5 3.4,b" frecce="0,0,1.7,0,x;0,0,0,1.6,y" punti="2.5,1.7,C" riferimento=0 titolo="An allen Seiten gelagerte Rechteckplatte mit Mittelpunkt C"}

:::dimostrazione
Das Produkt der Sinus verschwindet an allen vier Rändern. Auf einem Rand normal bis $x$, sind $w_{,xx}$ und $w_{,yy}$ Vielfache des gleichen Produkts, also $M_x$ auch verschwindet. Auf den normalen Seiten bei $y$ wird in gleicher Weise $M_y$ aufgehoben. Die einfachen Support-Bedingungen sind daher erfüllt. Die Anwendung des Laplacian einmal führt den Faktor $-(\alpha_m^2+\beta_n^2)$. Die Anwendung gibt wieder das Quadrat dieses Faktors, mit einem positiven Zeichen. Die Gleichgewichtsgleichung ergibt dann $W_{mn}$.
:::
::::

:::esempio{titolo="Erste Form und Durchbiegung in Feldmitte"}
Eine quadratische Platte mit Seite $2\,\mathrm m$ hat $D=4\,\mathrm{MN\,m}$. Für den ersten Modus, $\alpha_1=\beta_1=\dfrac{\pi}{2}\,\mathrm{m^{-1}}$. Wenn $q_{11}=\pi^4\,\mathrm{kN/m^2}$, beide Sinus-Terme sind eins in der Mitte, und $w_C=W_{11}=1\,\mathrm{mm}$. Für $\nu=\dfrac14$ sind die Krümmungen in der Mitte gleich $-\alpha_1^2 W_{11}$. Das ergibt $M_x=M_y=1{,}25\pi^2\,\mathrm{kN}$. Im Zentrum $M_{xy}=0$, weil das gemischte Ableitung zwei kosinische Faktoren enthält, beide Null dort.

::grafico{f="sin(pi*x/2)" xmin=0 xmax=2 ymin=-0.1 ymax=1.2 titolo="Normierter Verlauf entlang der Mittellinie mit Ordinate $\dfrac{w}{W_{11}}$"}
:::

:::teorema{#coefficienti-navier titolo="Koeffizienten der doppelten Sinusreihe"}
Für eine Last, die durch eine doppelte Fourier-Sinusreihe dargestellt wird, gibt die Orthogonalität in jeder Richtung an
$$
q_{mn}=\frac{4}{ab}\int_0^a\int_0^b
q(x,y)\sin(\alpha_m x)\sin(\beta_n y)\,\mathrm dy\,\mathrm dx.
$$
Für eine konstante Last $q$ verschwindet jeder eindimensionale Sinus integral, wenn sein Index gleich ist. Wenn sowohl $m$ als auch $n$ seltsam sind, gibt es stattdessen $q_{mn}=\dfrac{16q}{mn\pi^2}$. Der Koeffizient $q_{11}$ unterscheidet sich von der gleichmäßig verteilten Lastintensität, da er das Bauteil entlang einer Formfunktion misst, die sich über die Platte variirt. Das Ablenkfeld wird durch Hinzufügen der Antworten der einzelnen Modi rekonstruiert. Die Abhängigkeit der vierten Ordnung von der Frequenz im Nenner unterdrückt die höheren Modi. Die Unterscheidung der Serie für Momente oder Querkräfte schwächt diese Unterdrückung, so dass für diese Mengen mehr Terme als für die Durchbiegung erforderlich sein können.
:::

:::esempio{titolo="Beitrag der dritten Eigenform bei Gleichlast"}
Bei einer quadratischen Platte unter einer gleichmäßig verteilten Last liegen die Koeffizienten $q_{31}$ und $q_{11}$ im Verhältnis $\dfrac13$. Das Verhältnis der Summen der Quadratfrequenzen ist $\dfrac{3^2+1^2}{1^2+1^2}=5$. Der Nenner der modalen Antwort enthält das Quadrat dieser Summe. Die Amplitude $W_{31}$ beträgt daher $\dfrac{1}{75}$ der Amplitude $W_{11}$. Sein Beitrag zur Mittenverformung hat das entgegengesetzte Vorzeichen, weil der dritte Index Sinus $-1$ in der Mitte entspricht. Bei Krümmung in $x$ Richtung multipliziert die Differenzierung jede Amplitude um $\alpha_m^2$. Die Größenordnung des Beitrags des dritten Modus zu dieser Krümmung ist daher $\dfrac{9}{75}$ des Beitrags des ersten Modus. Die gleiche Frist, die die Senkung geringfügig verändert, kann eine größere Auswirkung auf eine abgeleitete Größe haben. Die Anzahl der benötigten Terme hängt daher davon ab, welche Menge berechnet wird.
:::

:::attenzione{titolo="Prüfung der Annahmen vor der Modalberechnung"}
Die Sinusbasis erfüllt die vier einfachen Lagerbedingungen, aber die normale Steigung an einem Rand ist im Allgemeinen ungleich Null. Insbesondere enthält $\partial_x w$ in $x=0$ $\alpha_m\sin(\beta_n y)$ für jeden einzelnen Weg. Die Single-Mode-Lösung kann somit bei $x=0$ keine geklemmte Kante darstellen. Die Annahmen müssen überprüft werden, wenn sich das Material oder die Dicke ändert. Wenn $D$ variiert, bewegt es sich außerhalb der Ableitungen in der Gleichgewichtsgleichung ändert die Gleichung selbst.
:::


## Modellwahl und Kontrollen

:::osservazione{titolo="Verhältnisse zwischen Dicke und Feldabmessungen"}
Die Annahmen für die dünne Platte sollten über die Längenskala, die das Problem regelt, bewertet werden. Eine sehr breite Platte in einer Richtung kann eine kleine Quergröße im Vergleich zur Gesamtlänge haben. Bei Querbiegen ist das entsprechende Verhältnis Dicke zur Querdimension, da sich die Steigung über diesen Abstand ändert. Der Radius einer geladenen Region kann auch eine kleinere Längenskala als die Spannweite sein. Ein Kirchhoff-Love-Modell kann einen zuverlässigen Wert des globalen Pfeils geben, während Spannungen in der Nähe einer stark lokalisierten Kraft ein detaillierteres Modell erfordern. Die Wahl hängt daher von der Geometrie, der Lastverteilung und der gewünschten Menge ab.
:::

:::osservazione{titolo="Vergleich zwischen linear berechneter Verformung und Membranwirkung"}
Lineare Biegetheorie nimmt kleine Rotationen an und vernachlässigt Terme quadratisch in den Steigungen bei der Auswertung von Midplane-Stämmen. Wenn beispielsweise ein Streifen der Anfangslänge $\mathrm dx$ eine Steigung $\partial_x w$ annimmt, ist seine geometrische Dehnung in Ordnung $(\partial_x w)^2\mathrm dx$. Wenn die Kanten die Bewegung in der Ebene zurückhalten und die Durchbiegung mit der Dicke vergleichbar wird, kann dieser Effekt Membranspannung erzeugen, die die Biegereaktion verändert. Lineare Überlagerung von Membran- und Biegelösungen setzt voraus, dass diese Kupplung vernachlässigbar ist. Die Annahmen müssen daher erneut überprüft werden, wenn die Dicke verringert wird, während die Last fixiert bleibt.
:::

:::osservazione{titolo="Einheiten- und Symmetriekontrolle"}
Um ein Ergebnis zu überprüfen, unterscheiden Sie jede Menge pro Stücklänge von der entsprechenden Summe. Ein Moment der Platte hat Krafteinheit, während ein auf einem zugewiesenen Schnitt der Breite resultierender Moment Krafteinheit mit einer Länge multipliziert hat. Die Querkraft ergibt $Q_x$ hat Einheiten der Kraft pro Länge, weil es eine räumliche Ableitung eines Moments ergibt. Die Querlast $q$ wird pro Flächeneinheit angegeben, so dass sie die gleichen Einheiten wie ein räumliches Ableitung von $Q_x$ hat. In einer rechteckigen Platte mit Lasten und unterstützt symmetrisch um beide Mittellinien, die abgelenkte Form hat beide Symmetrien. Die Steigung, die zu jeder Mittellinie normal ist, verschwindet entlang dieser Linie. Wenn die berechnete Mittelneigung unter diesen Annahmen ungleich Null ist, überprüfen Sie die Daten, den Standort des Ursprungs und die in der Serie gespeicherten Modi.
:::
