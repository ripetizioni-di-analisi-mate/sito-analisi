---
titolo: "Eigenschaften der Flüssigkeiten und Hydrostatik"
sommario: "Fluideigenschaften, Richtungsunabhängigkeit des Drucks, lokale Gleichgewichtsbedingung der Hydrostatik, hydrostatisches Grundgesetz, hydrostatische Druckhöhenebene, Flüssigkeitsmanometer und Fluide in relativer Ruhe."
---

## Eigenschaften von Fluiden

Ein Fluid unterscheidet sich von einem Festkörper dadurch, dass es keine eigene Form besitzt und sich unter einer anhaltenden Schubspannung fortwährend verformt. Die folgenden Größen beschreiben das Fluid und werden in den Formeln der Hydraulik durchgehend verwendet.

:::definizione{#densita-e-peso-specifico titolo="Dichte und Wichte"}
Betrachten wir eine homogene Flüssigkeit der Masse $m$, die ein Volumen $V$ belegt. Das Verhältnis wird **Dichte** genannt
$$
\rho = \frac{m}{V} ,
$$
gemessen in $\mathrm{kg/m^3}$ und sein **spezifisches Gewicht** ist sein Gewicht pro Volumeneinheit,
$$
\gamma = \frac{m\,g}{V} = \rho\,g ,
$$
gemessen in $\mathrm{N/m^3}$ oder $\mathrm{kN/m^3}$. Das Verhältnis zwischen der Dichte der Flüssigkeit und der Wasserdichte wird als *relative Dichte* $\delta$ bezeichnet und ist eine reine Zahl. Für Wasser bei $20\,^\circ\mathrm{C}$ wird $\rho = 1000\,\mathrm{kg/m^3}$, also $\gamma = 9810\,\mathrm{N/m^3} = 9{,}81\,\mathrm{kN/m^3}$, für Quecksilber $\delta = 13{,}6$, von denen $\gamma_{\mathrm{Hg}} = 13{,}6 \cdot 9{,}81 = 133{,}4\,\mathrm{kN/m^3}$. Das spezifische Gewicht tritt in alle Formeln der Flüssigkeit statischen ein, da der Druck an einem Punkt vom Gewicht der überstehenden Flüssigkeit abhängt. Ein Öl mit $\delta = 0{,}88$ ha $\gamma = 8{,}63\,\mathrm{kN/m^3}$, so dass in gleicher Tiefe gibt einen Druck von gleich dem$88\%$ Das Wasser.
:::

:::definizione{#comprimibilita titolo="Kompressionsmodul"}
Sowohl ein Volumen $V$ Flüssigkeit als auch, für den Druckanstieg $\Delta p$, erleidet die Volumenänderung $\Delta V$. Die Druck- und Volumenänderungen haben entgegengesetzte Zeichen, so dass ein Minuszeichen im Verhältnis enthalten ist:
$$
\varepsilon = -\frac{\Delta p}{\dfrac{\Delta V}{V}} ,
$$
und $\varepsilon$ wird als **Kubikkompressions-Elastizitätsmodul** bezeichnet, gemessen in $\mathrm{Pa}$. Für Wasser geben Labormessungen $\varepsilon \simeq 2{,}1 \cdot 10^9\,\mathrm{Pa}$ an. Ein erhöhter Blutdruck $1\,\mathrm{MPa}$, das entspricht etwa $100\,\mathrm{m}$ Wassersäule reduziert das Volumen des $0{,}048\%$• bei Problemen mit Statik und permanenter Bewegung wird Wasser daher als Wasser betrachtet **Unverständlich**, mit $\rho$ Konstante. Kompressibilität ist dort, wo es darauf ankommt, wie schnell sich eine Druckstörung in der Flüssigkeit ausbreitet.
$$
c = \sqrt{\frac{\varepsilon}{\rho}} = \sqrt{\frac{2{,}1 \cdot 10^9}{1000}} = 1449\,\mathrm{m/s} ,
$$
wie bei der Analyse von Wasserhammer in Rohrleitungen.
:::

:::esempio{titolo="Druckprüfung einer Rohrleitung"}
Ein starrer Leitungsabschnitt enthält $0{,}50\,\mathrm{m^3}$ Wasser und wird auf den Prüfdruck $\Delta p = 20\,\mathrm{MPa}$ gebracht. Die fraktionale Volumenänderung ist
$$
\frac{\Delta V}{V} = -\frac{\Delta p}{\varepsilon} = -\frac{20 \cdot 10^6}{2{,}1 \cdot 10^9} = -9{,}52 \cdot 10^{-3} ,
$$
Das heißt, eine Verringerung um $0{,}952\%$. Der Prüfdruck muss daher addiert werden
$$
0{,}00952 \cdot 500\,\mathrm{L} = 4{,}76\,\mathrm{L}
$$
Wasser an die Leitung, obwohl sie bereits voll ist.
:::

## Viskosität

:::definizione{#viscosita titolo="Newton’sches Gesetz und Viskosität"}
Sowohl eine Flüssigkeit zwischen zwei parallelen flachen Platten entfernt $s$, die untere fest und die obere in Bewegung mit $V$ Geschwindigkeit in der eigenen Ebene. Die Labormessungen zeigen, dass die Flüssigkeit an beiden Platten festhält, dass die Geschwindigkeit zwischen $0$ und $V$ und dass die Tangentialkraft notwendig ist, um die Strömung zu halten ist proportional zu $V$ und zum Bereich $A$ der Platte und umgekehrt proportional zu $s$. Die beiden benachbarten Schichten, die sich gegenseitig bereichern, sind daher
$$
\tau = \mu\,\frac{dv}{dy} ,
$$
wobei $y$ der Abstand zur Festplatte ist. Der Bericht heißt **Newton’sches Gesetz** und die Flüssigkeiten, die sie erfüllen, werden gesagt *Newtonianer*; Wasser und Luft sind es. Der Koeffizient $\mu$ ist die **dynamische Viskosität**, gemessen in $\mathrm{Pa\,s}$, und das Verhältnis
$$
\nu = \frac{\mu}{\rho}
$$
die kinematische Viskosität, gemessen in $\mathrm{m^2/s}$. Bei Wasser bei $20\,^\circ\mathrm{C}$ ergibt es $\mu = 1{,}0 \cdot 10^{-3}\,\mathrm{Pa\,s}$ und $\nu = 10^{-6}\,\mathrm{m^2/s}$, und die beiden Werte sinken bei steigender Temperatur. Newtons Gesetz gibt die Kraft in den dünnen Mästen, wo der Geschwindigkeitsgradient groß ist, während die kinematische Viskosität in der Zahl von Reynolds erscheint, mit der man die rasierte Bewegung und die turbulente Strömung im Thema über die Kinetik der Flüssigkeiten unterscheidet.

::schema{solidi="0,-0.35 6,-0.35 6,0 0,0;0,1.2 6,1.2 6,1.55 0,1.55" acqua="0,0 6,0 6,1.2 0,1.2" frecce="0.7,1.2,2.7,1.2,V;0.7,0.9,2.2,0.9;0.7,0.6,1.7,0.6;0.7,0.3,1.2,0.3" tratteggi="0.7,0 2.7,1.2" quote="0 0,0 1.2,s,-0.5" etichette="4.4,1.9,lastra mobile;4.4,-0.65,lastra fissa;4.6,0.6,v(y)" riferimento=0 titolo="Bei linearer Geschwindigkeitsverteilung zwischen zwei ebenen Platten beträgt die Schubspannung in jeder Schicht $\tau = \mu\,\dfrac{V}{s}$"}
:::

:::esempio{titolo="Kraft auf eine über einen Ölspalt gleitende Platte"}
Eine Platte aus $A = 0{,}60\,\mathrm{m^2}$ Fläche fließt bei Geschwindigkeit $V = 0{,}80\,\mathrm{m/s}$ auf einem Meat aus $s = 1{,}5\,\mathrm{mm}$- und $\mu = 0{,}20\,\mathrm{Pa\,s}$-dickem Öl. Der Geschwindigkeitsverlauf ist konstant und gleich $\dfrac{V}{s}$, also
$$
\tau = \mu\,\frac{V}{s} = 0{,}20 \cdot \frac{0{,}80}{0{,}0015} = 107\,\mathrm{Pa} ,
\qquad
F = \tau\,A = 106{,}7 \cdot 0{,}60 = 64{,}0\,\mathrm{N} .
$$
Die gleiche Berechnung ergibt das Widerstandsmoment in Lagern und konzentrischen Zylinderviskosen.
:::

:::osservazione{#fluido-perfetto titolo="Ideales und ruhendes Fluid"}
Eine Flüssigkeit mit $\mu = 0$ wird als **perfekt** bezeichnet, und in ihr sind die Tangentialbemühungen in jedem Zustand null. In einer realen Flüssigkeit in der Stille ist der Geschwindigkeit Gradient null, so dass für Newtons Gesetz die Schubspannung an jedem Punkt null ist. Die Ergebnisse der Flüssigkeitsstatischen gelten also für eine perfekte Flüssigkeit und eine reale Flüssigkeit, und die Viskosität unterscheidet die beiden Fälle nur in Bewegung, wo sie die Höhenverluste erzeugt, die im Argument über verteilte und lokalisierte Höhenverluste untersucht wurden.
:::

## Oberflächenspannung und Kapillarität

:::definizione{#tensione-superficiale titolo="Oberflächenspannung"}
In der Trennfläche zwischen Flüssigkeit und Gas werden die Moleküle der Flüssigkeit nur nach innen von den benachbarten Molekülen angezogen, sodass die Oberfläche sich wie eine angespannte Membran verhält. Die Kraft, die über eine Linie auf dieser Linie übertragen wird, wird je Längeneinheit der Linie als **Oberflächenspannung** $\sigma$ bezeichnet und in $\mathrm{N/m}$ gemessen. Für die Wasser-Luft-Schnittstelle bei $20\,^\circ\mathrm{C}$ geben die Messungen $\sigma = 0{,}0728\,\mathrm{N/m}$. Die Oberflächenspannung zählt, wo die Abmessungen in den Kapillarrohren und in den Tropfen Millimeter sind, während die Gewichte und Druckkräfte in den Tanks und Leitungen größer sind.
:::

:::osservazione{#capillarita titolo="Kapillarität und Jurin-Gesetz"}
Sowohl ein Glasrohr mit einem Durchmesser von $D$ in Wasser. Das Wasser feucht das Glas, so dass die Meniskus ist konkav und die Oberflächenspannung wirkt entlang des Kontaktumfangs, geneigt des Kontaktwinkels $\theta$ auf der Vertikale; seine vertikale Komponente ist $\sigma\,\pi D \cos\theta$ und ist nach oben gerichtet. Die Flüssigkeit steigt bis zur Höhe, in der das Gewicht der angehobenen Säule diesen Bestandteil aus gleicht, d.h. bis
$$
\gamma\,\frac{\pi D^2}{4}\,h = \sigma\,\pi D \cos\theta ,
\qquad\text{daraus folgt}\qquad
h = \frac{4\,\sigma\cos\theta}{\gamma\,D} .
$$
Für Wasser auf sauberem Glas wird $\theta = 0$ eingenommen. Mit $D = 1{,}2\,\mathrm{mm}$ ergibt es $h = 24{,}7\,\mathrm{mm}$ und mit $D = 10\,\mathrm{mm}$ fällt es auf $3{,}0\,\mathrm{mm}$, so dass die Piezometer mit einem Durchmesser von mindestens einem Zentimeter gebaut werden. Quecksilber feucht das Glas nicht und hat $\theta \simeq 130^\circ$, so $\cos\theta$ ist negativ und der Gehalt im Schlauch sinkt.
:::

## Druck in einem ruhenden Fluid

:::definizione{#pressione titolo="Druck"}
Sowohl eine stille Flüssigkeit als auch $\Delta A$ ein Oberflächenelement, das an einer Wand liegt oder sich im Inneren der Flüssigkeit, auf der die Flüssigkeit die Kraft $\Delta \vec{F}$ ausübt, vorstellt. In der Stille sind die Tangentialbemühungen null, so dass $\Delta \vec{F}$ senkrecht zu $\Delta A$ ist und zur Oberfläche gerichtet. Es heißt **Druck** an der Stelle die Grenze
$$
p = \lim_{\Delta A \to 0} \frac{\Delta F}{\Delta A} ,
$$
gemessen in $\mathrm{Pa} = \mathrm{N/m^2}$. Bei der Anwendung werden $\mathrm{kPa}$, $\mathrm{bar} = 10^5\,\mathrm{Pa}$ und die Höhe der entsprechenden flüssigen Säule $\dfrac{p}{\gamma}$ in Metern Wasser oder Millimeter Quecksilber verwendet; ein Meter Wassersäule entspricht $9{,}81\,\mathrm{kPa}$.
:::

:::richiamo{titolo="Gleichgewichtsbedingungen der Statik"}
Ein ursprünglich ruhiger Körper, der äußeren Kräften von $\vec{R}$ ausgesetzt ist und zu einem Zeitpunkt von $\vec{M}_O$ im Vergleich zu einem Pol $O$ entsteht, bleibt nur dann im Gleichgewicht, wenn und wenn
$$
\begin{cases}
\vec{R} = \vec{0} \\[4pt]
\vec{M}_O = \vec{0}
\end{cases}
$$
Siehe das Kapitel über Gleichgewichtsgleichungen und Stützreaktionen in Statics.
:::

::::teorema{#isotropia-della-pressione titolo="Richtungsunabhängigkeit des Drucks"}
Betrachten Sie eine Flüssigkeit in Ruhe. An jedem beliebigen Punkt hat der Druck den gleichen Wert auf Oberflächenelemente jeder Ausrichtung.

Das Theorem gewährleistet, dass der Druck eine Punkt-Skalierungsfunktion ist, $p = p(x, y, z)$, und dass auf einer Wand, die dennoch geneigt ist, der Wert des für diesen Punkt berechneten Drucks wirkt. Diese Schlussfolgerung stützt sich auf die Berechnung der Drucke auf ebenen und gebogenen Flächen, die in dem Argument über hydrostatischen Druck behandelt werden.

::schema{poligoni="0,0 2,0 0,1.5" forze="0 0.75,0.75,0,p_x;1 0,0,0.75,p_z;1 0.75,-0.55,-0.73,p_n" quote="0 0,2 0,dx,0.45;0 0,0 1.5,dz,-1.25" etichette="1.55,1.1,dl" riferimento=0 titolo="Druckkräfte auf die drei Flächen eines keilförmigen Fluidelements der Dicke $b$"}

:::dimostrazione
Man stellt die Gleichgewichtsbedingungen für einen kleinen Flüssigkeitskeil auf und lässt seine Abmessungen gegen null gehen. Die Gewichtskraft geht dabei schneller gegen null als die Druckkräfte. Im Grenzwert sind daher alle drei Drücke gleich.

Sowohl ein Fluid-Keil von $b$ Dicke mit den Katheten $dx$ und $dz$ und die Hypotenuse von der Länge $d\ell$ mit dem Gipfel an der Stelle, die Sie betrachten. Es ist $p_x$ der Druck auf der Vorderseite senkrecht zur Achse $x$, Fläche $b\,dz$, $p_z$ der Druck auf der Seite senkrecht zur Achse $z$, Fläche $b\,dx$ und $p_n$ der Druck auf der geneigten Seite, Fläche $b\,d\ell$. Die Kraft auf dem geneigten Gesicht ist senkrecht zum Gesicht und ist $p_n\,b\,d\ell$; die Bereiche der beiden orthogonalen Seiten an den Achsen sind die Projektionen des geneigten Gesichtes, so dass die Komponenten dieser Kraft $p_n\,b\,dz$ lang $x$ und $p_n\,b\,dx$ lang $z$ sind, beide in Richtung Innere des Keils gerichtet. Das Keilgewicht beträgt $\gamma\,b\,\dfrac{dx\,dz}{2}$ und ist nach unten gerichtet.

Kraftgleichgewicht entlang $x$ gibt
$$
p_x\,b\,dz - p_n\,b\,dz = 0 ,
$$
$p_x = p_n$. Kraftgleichgewicht entlang $z$ gibt
$$
p_z\,b\,dx - p_n\,b\,dx - \gamma\,b\,\frac{dx\,dz}{2} = 0 ,
$$
$p_z = p_n + \gamma\,\dfrac{dz}{2}$. Wenn man auf $dz$ auf Null neigt, wird der zweite Begriff aufgehoben und bleibt $p_z = p_n$. Da die Neigung des Gesichts willkürlich gewählt wurde, sind die drei Drucke für jede Richtung gleich, und der gemeinsame Wert ist der Druck an der Stelle.
:::
::::

## Hydrostatische Differenzialgleichung und Gesetz von Stevin

Die Istropie sagt, dass der Druck an jeder Stelle nur eine Zahl ist; es bleibt zu finden, wie diese Zahl von einem Punkt zum anderen variiert.

:::richiamo{titolo="Gradient einer Funktion"}
Lassen $p(x, y, z)$ eine differenzierbare Funktion auf einem angeschlossenen offenen Set sein. Sein Gefälle ist der Vektor
$$
\operatorname{grad} p = \left(\frac{\partial p}{\partial x},\; \frac{\partial p}{\partial y},\; \frac{\partial p}{\partial z}\right) ,
$$
und wenn der Gradient überall verschwindet, ist die Funktion konstant. Siehe das Thema partielle Ableitungen und Unterscheidungsfähigkeit der Mathematischen Analyse 2.
:::

::::teorema{#equazione-indefinita titolo="Differenzialgleichung der Hydrostatik"}
Betrachten Sie eine Flüssigkeit in Ruhe von Dichte $\rho$ unter einer Körperkraft $\vec{f}$ pro Masseeinheit. Dann an jedem Punkt in der Flüssigkeit,
$$
\operatorname{grad} p = \rho\,\vec{f} .
$$
Wenn die Schwerkraft die einzige Körperkraft ist und die vertikale $z$ Achse nach oben zeigt, $\vec{f} = (0,\,0,\,-g)$, so
$$
\begin{cases}
\dfrac{\partial p}{\partial x} = 0 \\[6pt]
\dfrac{\partial p}{\partial y} = 0 \\[6pt]
\dfrac{\partial p}{\partial z} = -\gamma
\end{cases}
$$
Die Gleichung besagt, dass der Druck in Richtung der Massenkräfte wächst und dass die Oberflächen mit konstantem Druck senkrecht zu $\vec{f}$ liegen; aus ihr ergibt sich die Verteilung der Druckmengen in jedem Fall der Ruhe, auch wenn die Gewichtskräfte die Trägheitskräfte eines sich bewegenden Behälters zu den Gewichtskräften hinzugefügt werden.

::schema{poligoni="0,0 1.2,0 1.2,1.2 0,1.2" forze="0.6 0,0,0.7,p;0.6 1.2,0,-0.7,p + dp" frecce="0.6,0.72,0.6,0.22,γ·dV" quote="0 0,1.2 0,dx,0.4;1.2 0,1.2 1.2,dz,0.4" riferimento=0 titolo="Vertikales Gleichgewicht eines Fluidelements unter den um $dp = -\gamma\,dz$ verschiedenen Druckkräften auf den waagerechten Flächen und der Gewichtskraft $\gamma\,dx\,dy\,dz$"}

:::dimostrazione
Schreiben Sie die Kraftbilanz für ein kleines rechteckiges Fluidelement, dessen gegenüberliegende Gesichter unendlich unterschiedlichen Drücken unterliegen.

Sowohl ein Parallelpfeifen der Seiten $dx$, $dy$, $dz$ parallel zu den Achsen und $p$ der Druck in der Mitte der Seite senkrecht zur Achse $x$ des kleineren Abszisses. Auf der gegenüberliegenden Seite, $dx$ entfernt, ist der Druck $p + \dfrac{\partial p}{\partial x}\,dx$, wenn nicht unendliche höhere Ordnung. Die beiden Druckkräfte sind nach innen gerichtet, so dass ihre Summe von $x$ ist
$$
p\,dy\,dz - \left(p + \frac{\partial p}{\partial x}\,dx\right)dy\,dz = -\frac{\partial p}{\partial x}\,dx\,dy\,dz .
$$
Die Druckkräfte auf den anderen vier Streben sind senkrecht zur $x$ Achse und haben keine Komponente entlang $x$. Das Element hat Masse $\rho\,dx\,dy\,dz$, also die $x$ Komponente der Körperkraft $\rho\,f_x\,dx\,dy\,dz$. Kraftgleichgewicht entlang $x$ gibt
$$
\left(-\frac{\partial p}{\partial x} + \rho\,f_x\right)dx\,dy\,dz = 0 ,
$$
Das Volumen ist ungleich Null, was $\dfrac{\partial p}{\partial x} = \rho\,f_x$ ergibt. Das gleiche Argument entlang $y$ und $z$ gibt die anderen beiden Komponenten und damit $\operatorname{grad} p = \rho\,\vec{f}$.
:::
::::

::::teorema{#legge-di-stevin titolo="Gesetz von Stevin"}
Sowohl eine schwere und nicht zu verwechselbare Flüssigkeit mit einem konstanten spezifischen Gewicht von $\gamma$ in der Stille in einem Behälter, und $z$ die Höhe, die von einer horizontalen Bezugsebene auf einer senkrechten Achse nach oben gemessen wird. Dann an allen Stellen der flüssigen Masse
$$
z + \frac{p}{\gamma} = \text{konstant} ,
$$
und an einem Punkt eine Tiefe $h$ unterhalb einer freien Oberfläche bei Nulldruck, ist der Druck
$$
p = \gamma\,h .
$$
Das **hydrostatische Druckgesetz** reduziert die Druckberechnung auf einen Höhenunterschied, da die Konstante an jedem Punkt, an dem der Druck bekannt ist, ausgewertet werden kann. In einem offenen Behälter mit $3{,}00\,\mathrm{m}$ Wasser ist der Druck auf dem Boden $9{,}81 \cdot 3{,}00 = 29{,}4\,\mathrm{kPa}$ wert, unabhängig von der Form des Behälters.

:::dimostrazione
Die undefinierte Gleichung mit den Gewichtskräften allein hat $\dfrac{\partial p}{\partial x} = \dfrac{\partial p}{\partial y} = 0$, so dass der Druck von nur $z$ abhängt und erfüllt
$$
\frac{dp}{dz} = -\gamma .
$$
Da $\gamma$ konstant ist, ergibt die Integration $p = -\gamma\,z + C$ mit konstanter $C$, oder
$$
z + \frac{p}{\gamma} = \frac{C}{\gamma} ,
$$
der an allen Stellen der flüssigen Masse der gleiche Wert ist. Sowohl jetzt als auch in der Zeit von $z_0$ ist der Anteil der freien Fläche, auf der $p = 0$; ersetzt wird $C = \gamma\,z_0$, also an einem Punkt der Quote $z$ ergibt sich
$$
p = \gamma\,(z_0 - z) = \gamma\,h ,
$$
wobei $h = z_0 - z$ die Tiefe unterhalb der freien Oberfläche ist.
:::
::::

:::definizione{#carico-piezometrico titolo="Piezometrische Höhe"}
Die Summe
$$
h = z + \frac{p}{\gamma}
$$
wird **piezometrische Höhe** des Punktes genannt. Der erste Begriff ist die geodätische Höhe, gemessen durch die horizontale Bezugsebene, die in dem Problem angegeben ist, und der zweite ist die piezometrische Höhe, d. h. die Höhe der Flüssigkeit Spalte, die den Druck $p$ erzeugt; beide sind Längen, so dass die piezometrische Höhe in Metern gemessen wird. Nach dem Gesetz von Stevin ist die piezometrische Höhe an allen Stellen einer flüssigen Masse in der Stille gleich, daher, die Last bekannt und die Höhe eines Punktes bemerkt, folgt der Druck von $p = \gamma\,(h - z)$. In einer Flüssigkeit im Bewegungsraum verändert sich die piezometrische Höhe von Abschnitt zu Abschnitt, und ihre Variation misst den Verlust der Last, wie man in dem Thema Bernoulli Theorem sehen kann.
:::

:::osservazione{#trasmissione-della-pressione titolo="Druckübertragung"}
Wenn auf der freien Oberfläche einer ruhigen Flüssigkeit Druck $p_0$ wirkt, gibt Stevins Gesetz $p = p_0 + \gamma\,h$ an jeder Stelle der Tiefe $h$. Ein Anstieg um $p_0$ führt somit zu demselben Druckanstieg an allen Stellen der Flüssigkeit, und das ist der Inhalt des **Paxal** Prinzips, auf dem die hydraulische Druckpresse basiert, die im Thema Physik 1 behandelt wird.
:::

:::attenzione
Die piezometrische Höhe ist an allen Punkten der *nur eine* kontinuierliche, homogene flüssige Masse. Zwei Behälter, die durch eine Leitung mit der geschlossenen Gängerleitung verbunden sind, enthalten zwei getrennte Massen, so dass ihre piezometrischen Höhen im Allgemeinen unterschiedlich sind. Wenn der freie Wasserspiegel des Berges in Höhe von $120{,}00\,\mathrm{m}$ und das des Tales in Höhe von $94{,}00\,\mathrm{m}$ liegt, sind die beiden Lasten $120{,}00\,\mathrm{m}$ und $94{,}00\,\mathrm{m}$ wert, so dass auf dem Stellplatz auf Höhe von $90{,}00\,\mathrm{m}$ der Druck $9{,}81 \cdot 30 = 294\,\mathrm{kPa}$ auf der Bergseite und $9{,}81 \cdot 4 = 39{,}2\,\mathrm{kPa}$ auf der Talseite liegt.
:::

## Hydrostatische Druckhöhenebene

:::definizione{#piano-dei-carichi-idrostatici titolo="Hydrostatische Druckhöhenebene"}
Sowohl $h$ piezometrische Höhe einer flüssigen Masse in der Stille. Die horizontale Ebene von Höhe $z = h$ wird **Hublastplatte** genannt, und auf ihr ist der relative Druck nichts. Nach Stevins Gesetz gilt der Druck an einem Punkt der Höhe $z$
$$
p = \gamma\,(h - z) ,
$$
dann ist der relative Druck unter der Ebene der Lasten positiv, nichts darauf und negativ darüber, und sein Wert ist $\gamma$ multipliziert mit der vertikalen Entfernung von der Ebene. Die Lastebene fällt mit der freien Fläche zusammen, wenn diese mit der Atmosphäre in Berührung kommt; in einem geschlossenen Behälter, in dem das überstehende Gas relativen Druck hat $p_0$ liegt bei $\dfrac{p_0}{\gamma}$ über der freien Fläche und darunter, wenn $p_0$ negativ ist. Eine einzige Rate fasst somit den Druckzustand der gesamten Flüssigkeit zusammen, so dass bei hydrostatischen Problemen die Lastebene zuerst aufgezeichnet wird.
:::

:::esempio{titolo="Geschlossener Druckbehälter"}
Ein geschlossener Tank enthält Wasser für $3{,}20\,\mathrm{m}$ Höhe und die Luft über dem Boden hat einen relativen Druck von $p_0 = 25\,\mathrm{kPa}$. Die Druckhöhe entspricht dem Luftdruck
$$
\frac{p_0}{\gamma} = \frac{25}{9{,}81} = 2{,}55\,\mathrm{m} ,
$$
Dann liegt die Hydrostatische Ladungsebene $2{,}55\,\mathrm{m}$ über der freien Oberfläche. Der untere Druck ist das Produkt von $\gamma$ und der vertikale Abstand von der Unterseite zu dieser Ebene:
$$
p = 9{,}81 \cdot (3{,}20 + 2{,}55) = 56{,}4\,\mathrm{kPa} .
$$
Der gleiche Wert wird durch Addition des Luftdrucks und des Beitrags der Wassersäule, $25 + 9{,}81 \cdot 3{,}20 = 56{,}4\,\mathrm{kPa}$ gefunden.

::schema{acqua="0,0 5,0 5,3.2 0,3.2" solidi="-0.35,-0.35 5.35,-0.35 5.35,0 -0.35,0;-0.35,0 0,0 0,4 -0.35,4;5,0 5.35,0 5.35,4 5,4;-0.35,4 5.35,4 5.35,4.35 -0.35,4.35" pelo="0,5,3.2" pressioni="0 0,0 3.2,1.9,0.84,γ·(h−z)" tratteggi="-1.2,5.75 6.2,5.75" etichette="2.5,3.7,aria  p_0 = 25 kPa;4.4,6.05,piano dei carichi idrostatici" quote="5.35 3.2,5.35 5.75,2.55 m,0.75;0 3.2,0 0,3.20 m,-1.1" riferimento=0 titolo="Im geschlossenen Behälter liegt die hydrostatische Druckhöhenebene um $2{,}55\,\mathrm{m}$ über dem Flüssigkeitsspiegel. Das Druckdiagramm an der Wand verläuft linear"}
:::

:::osservazione{#diagramma-delle-pressioni titolo="Druckdiagramm"}
Auf einer vertikalen flachen Wand variiert der Druck linear mit der Höhe, also ist sein Diagramm ein Trapez und ein Dreieck, wenn die Wand bis zur Lastebene kommt. Die Segmente zeichnen sich senkrecht zur Wand und proportional zu $p$. Aus diesem Diagramm ergibt sich der Schub an der Wand und die Position des Druckmittelpunkts in dem Thema auf hydrostatischen Schub.
:::

## Absolut- und Relativdruck

:::definizione{#pressioni-assolute-e-relative titolo="Absolutdruck und Relativdruck"}
Der aus dem Vakuum gemessene Druck wird als **absolute** bezeichnet, der aus dem atmosphärischen Druck gemessene Druck wird **relativ**, also
$$
p_{\mathrm{rel}} = p_{\mathrm{ass}} - p_{\mathrm{atm}} .
$$
Auf Meereshöhe wird $p_{\mathrm{atm}} = 101{,}3\,\mathrm{kPa}$, also $10{,}33\,\mathrm{m}$ Wassersäule und etwa $760\,\mathrm{mm}$ Quecksilber, eingenommen. In hydraulischen wird mit relativen Drucken gearbeitet, da die Atmosphäre auch auf der Außenseite der Wände und Behälter wirkt und damit ihr Beitrag bei der Berechnung der Druckmengen entfällt; absolute Druckmengen dienen dort, wo der tatsächliche Druckwert zählt, wie bei der Prüfung der Hohlheit und der Berechnung der Saughöhe einer Pumpe.
:::

:::osservazione{#limite-di-depressione titolo="Negative Relativdrücke"}
Ein negativer relativer Druck, d. h. Depression, entspricht einem niedrigeren absoluten Druck als der atmosphärische Druck und liegt an den Punkten oberhalb der hydrostatischen Belastungsebene. Der absolute Druck einer Flüssigkeit hat als untere Grenze den Dampfdruck, der bei Wasser bei $20\,^\circ\mathrm{C}$ $p_v = 2{,}34\,\mathrm{kPa}$ absolut gilt; der niedrigste zulässige relative Druck ist somit der zulässige Druck
$$
2{,}34 - 101{,}3 = -98{,}96\,\mathrm{kPa} ,
\qquad\text{also}\qquad
-\frac{98{,}96}{9{,}81} = -10{,}09\,\mathrm{m}
$$
Wassersäule. Daher wird eine Wassersäule durch Absaugen von höchstens zehn Metern angehoben. Bei der Überprüfung der Leitungen bleibt man weit unterhalb dieser Grenze, da die Flüssigkeit, die dem Dampf nahe kommt, Dampfblasen und der hohlen Strom bildet, wie man in den Argumenten über Bernoullis Theorem und lange Leitungen sieht.
:::

## Druckmessung

:::osservazione{#piezometro titolo="Piezometer"}
Das Piezometer ist ein Glasrohr, das der Atmosphäre geöffnet ist und in die Wand eines Behälters oder einer Leitung eingelagert wird. Die Flüssigkeit steigt in das Rohr bis zur Höhe der hydrostatischen Belastung, denn auf der Meniske ist der relative Druck null; die Lesung gibt dann direkt die piezometrische Höhe des Greifpunkts, und der Druck folgt $p = \gamma\,(h - z)$. Das Piezometer ist für geringe Belastungen geeignet, da bereits $100\,\mathrm{kPa}$ eine Wassersäule von $10{,}2\,\mathrm{m}$ benötigen.
:::

:::osservazione{#manometro-semplice titolo="Einfaches Flüssigkeitsmanometer"}
Für größere Belastungen wird ein U-Rohr verwendet, das mit der Steckdose verbunden ist und eine schwerere Manometerflüssigkeit, gewöhnlich Quecksilber, mit dem zweiten, der Atmosphäre geöffneten Zweig enthält. Die Berechnung erfolgt durch das Rohr von einem Menisk zum anderen mit zwei Regeln: innerhalb der gleichen Flüssigkeit in der Stille steigt der Druck um $\gamma\,\Delta z$, sinkt um $\Delta z$ und um $\gamma\,\Delta z$ steigt; auf der Trennmeiske ist der Druck der gleiche in den beiden Flüssigkeiten, weil sie in Kontakt sind. Diese $A$ Steckdose, $z_1$ Anteil der Trennmeniske und $z_2$ Anteil der freien Wasserspiegel des Quecksilbers in der offenen Zweig, erhalten Sie
$$
p_A + \gamma\,(z_A - z_1) = \gamma_{\mathrm{Hg}}\,(z_2 - z_1) .
$$
Da $\gamma_{\mathrm{Hg}}$ ist $13{,}6$ Male $\gamma$, ein Quecksilber-Höhenunterschied von $0{,}50\,\mathrm{m}$ entspricht $6{,}80\,\mathrm{m}$ Wassersäule, und das Rohr bleibt handlich.

::schema{nodi="A,0.6,0,-;B,5,0,-" condotte="A-B,0.5" acqua="1.4,0 1.6,0 1.6,3.4 1.4,3.4;4.4,0 4.6,0 4.6,-0.8 4.4,-0.8" poligoni="4.4,-0.8 4.4,-1.2 5.6,-1.2 5.6,0.5 5.4,0.5 5.4,-1.0 4.6,-1.0 4.6,-0.8" pelo="1.4,1.6,3.4;5.4,5.6,0.5" etichette="2.6,0.6,condotta;0.95,2.9,piezometro;5.0,-1.75,mercurio" quote="1.5 0,1.5 3.4,3.40 m,-0.7;5.6 -0.8,5.6 0.5,z_2 − z_1,0.8" riferimento=0 titolo="Piezometer und einfaches Quecksilbermanometer an derselben Rohrleitung"}
:::

::::teorema{#manometro-differenziale titolo="Differenzdruckmanometer"}
$A$ und $B$ werden in einer Flüssigkeit mit spezifischem Gewicht $\gamma$ Punkte, die an die beiden Gliedmaßen eines U-Rohrs angeschlossen sind, die eine Manometerflüssigkeit mit spezifischer Schwerkraft $\delta$ enthalten. $z_1$ sei die Höhe des Meniskus auf der $A$ Seite und $z_2$ auf der $B$ Seite und stelle $\Delta = z_2 - z_1$. Der Unterschied zwischen den beiden Punkten ist dann
$$
h_A - h_B = \Delta\,(\delta - 1) .
$$
Das Ergebnis hängt nicht von den Höhen von $A$ und $B$ ab, so dass das Differenzmanometer die Differenz der piezometrischen Höhe auch zwischen Punkten in verschiedenen Tranchen misst, und es ist das Instrument, mit dem die Höhenverluste zwischen zwei Abschnitten einer Leitung gemessen werden. Mit Quecksilber, $\delta = 13{,}6$, ein Höhenunterschied von $1\,\mathrm{cm}$ entspricht $12{,}6\,\mathrm{cm}$ Die Belastungsdifferenz; mit einer leichteren Flüssigkeit als Wasser, die in ein U-Rohr über den beiden Steckdosen montiert ist, ergibt sich $\delta < 1$ und die Lastdifferenz hat das entgegengesetzte Zeichen zu $\Delta$.

::schema{nodi="A,0,2.2,-;B,6,2.2,-" condotte="A-B,0.45" acqua="0.9,2.2 1.1,2.2 1.1,0.9 0.9,0.9;4.9,2.2 5.1,2.2 5.1,1.3 4.9,1.3" poligoni="0.9,0.9 0.9,0.4 5.1,0.4 5.1,1.3 4.9,1.3 4.9,0.6 1.1,0.6 1.1,0.9" tratteggi="1.1,0.9 2.7,0.9;4.9,1.3 2.3,1.3" punti="1,2.2,A;5,2.2,B" etichette="3.0,0.05,liquido manometrico δ;0.45,1.55,acqua;5.55,1.55,acqua" quote="2.5 0.9,2.5 1.3,Δ,0.4" riferimento=0 titolo="Differenzmanometer zwischen $A$ und $B$. Aus der Höhendifferenz $\Delta$ der Menisken folgt $h_A - h_B = \Delta\,(\delta - 1)$"}

:::dimostrazione
Verfolgen Sie einen Pfad von $A$ bis $B$, wobei das hydrostatische Druckgesetz auf jedes der drei Segmente angewendet wird.

Für die Wassersäule, die von $A$ zum ersten Meniskus absteigt, ergibt sich das hydrostatische Druckgesetz
$$
p_1 = p_A + \gamma\,(z_A - z_1) .
$$
In der Manometerflüssigkeit mit spezifischem Gewicht $\delta\gamma$, die sich vom ersten Meniskus zum zweiten bewegt, ergibt sich:
$$
p_2 = p_1 + \delta\gamma\,(z_1 - z_2) .
$$
Für die Wassersäule, die vom zweiten Meniskus auf $B$ steigt, erhalten wir
$$
p_B = p_2 + \gamma\,(z_2 - z_B) .
$$
Die ersten beiden Beziehungen in das dritte zu ersetzen und durch $\gamma$ zu dividieren, gibt
$$
\frac{p_B}{\gamma} = \frac{p_A}{\gamma} + z_A - z_1 + \delta\,(z_1 - z_2) + z_2 - z_B ,
$$
somit
$$
h_A - h_B = \left(z_A + \frac{p_A}{\gamma}\right) - \left(z_B + \frac{p_B}{\gamma}\right) = (z_2 - z_1)\,(\delta - 1) = \Delta\,(\delta - 1) .
$$
Die Höhen $z_A$ und $z_B$ stornieren, so dass nur der Unterschied in Meniskus-Erhebungen.
:::
::::

:::osservazione{#manometro-metallico titolo="Metallmanometer"}
Der Metallmanometer oder Bourdon Manometer misst die Verformung eines kreisförmigen, elliptischen Metallrohrs. Der innere Druck neigt dazu, das Rohr zu richten, so dass das freie Ende sich bewegt und ein Index auf eine Skala schiebt. Das Gerät wird mit einem Flüssigkeitsmanometer im Labor getarnt und zeigt den relativen Druck an der Stelle an, an der es installiert ist, so dass die Messwerte wieder zum Punkt des Interesses zurückkehren, indem man den Begriff $\gamma\,\Delta z$ aufgrund des Höhenunterschieds hinzufügt.
:::

:::osservazione{#barometro titolo="Torricelli-Barometer"}
Ein mit Quecksilber gefülltes, in eine Schale gewickeltes Rohr, das mit einem Extrem verschlossen ist, lässt das Quecksilber bis zu einem gewissen Grad des Gleichgewichts fallen; im geschlossenen Raum, der sich über der Meniske bildet, bleibt nur Quecksilberdampf bei vernachlässigbarem Druck. Der absolute Druck auf der freie Wasserspiegel der Schüssel ist der atmosphärische, und Stevins Gesetz auf Quecksilber angewendet gibt
$$
p_{\mathrm{atm}} = \gamma_{\mathrm{Hg}}\,h = 133{,}4 \cdot 0{,}760 = 101{,}4\,\mathrm{kPa} ,
$$
wobei $h$ der Höhenunterschied zwischen dem Meniskus im Rohr und der freien Oberfläche im Becken ist. Dieses Instrument ist der Ursprung der Praxis, $p_{\mathrm{atm}}$ in Millimeter Quecksilber auszudrücken.
:::

## Übereinander geschichtete, nicht mischbare Flüssigkeiten

:::osservazione{#fluidi-sovrapposti titolo="Übereinander geschichtete, nicht mischbare Flüssigkeiten"}
Zwei Flüssigkeiten, die nicht in Ruhe gemischt werden können, sind mit dem schwersten unten und mit der horizontalen Trennfläche ausgestattet, da diese Oberfläche isobarisch ist und in einer schweren Flüssigkeit in der Stille die isobarischen Oberflächen horizontal sind. Stevins Gesetz gilt für jede Flüssigkeit mit ihrem eigenen Gewicht, und auf der Schnittstelle ist der in den beiden Flüssigkeiten berechnete Druck der gleiche. Mit einer Dicke von $s_1$ und einem spezifischen Gewicht von $\gamma_1$ über einer Flüssigkeit mit einem spezifischen Gewicht von $\gamma_2$ ist der Tiefdruck $h_2$ unter der Schnittstelle gültig
$$
p = \gamma_1\,s_1 + \gamma_2\,h_2 .
$$
Jede Flüssigkeit hat ihre eigene hydrostatische Ladungsebene, und die der unteren Flüssigkeit liegt bei $\dfrac{\gamma_1 s_1}{\gamma_2}$ über der Schnittstelle, d. h. unterhalb der freien Oberfläche, wenn die obere Flüssigkeit die leichteste ist. Menge $\dfrac{\gamma_1 s_1}{\gamma_2}$ ist die *äquivalente Höhe*, d. h. die geringere Flüssigkeitsdicke, die den gleichen Druck wie die obere Schicht erzeugen würde.
:::

:::esempio{titolo="Öl über Wasser in einem offenen Behälter"}
Ein offener Tank enthält eine Ölschicht mit einer relativen Dichte von $0{,}82$ und einer Dicke von $1{,}80\,\mathrm{m}$ über einer Wasserschicht von $2{,}50\,\mathrm{m}$. Der Druck an der Schnittstelle ist
$$
p_i = 0{,}82 \cdot 9{,}81 \cdot 1{,}80 = 14{,}5\,\mathrm{kPa} ,
$$
und unten ist es
$$
p_f = 14{,}5 + 9{,}81 \cdot 2{,}50 = 39{,}0\,\mathrm{kPa} .
$$
Die entsprechende Höhe der Ölschicht beträgt $0{,}82 \cdot 1{,}80 = 1{,}476\,\mathrm{m}$ Wasser, so dass die hydrostatische Wasserbelastungen auf $2{,}50 + 1{,}476 = 3{,}976\,\mathrm{m}$ über dem Boden liegen, d.h. $0{,}32\,\mathrm{m}$ unter der freien Oberfläche des Öls. Ein Piezometer, der an den Boden angeschlossen ist, sieht, wie das Wasser bis zu diesem Punkt steigt.

::schema{acqua="0,0 4,0 4,2.5 0,2.5" poligoni="0,2.5 4,2.5 4,4.3 0,4.3" solidi="-0.35,-0.35 4.35,-0.35 4.35,0 -0.35,0;-0.35,0 0,0 0,4.6 -0.35,4.6;4,0 4.35,0 4.35,4.6 4,4.6" linee="0,2.5 4,2.5" pelo="0,4,4.3" tratteggi="-0.9,3.976 4.9,3.976" etichette="2.0,3.4,olio δ = 0.82;2.0,1.25,acqua;2.6,4.85,piano dei carichi dell'acqua" quote="0 4.3,0 2.5,1.80 m,-0.8;0 2.5,0 0,2.50 m,-0.8" riferimento=0 titolo="Bei Öl über Wasser liegt die hydrostatische Druckhöhenebene des Wassers unter dem freien Ölspiegel"}
:::

## Flüssigkeiten in relativer Ruhe

Eine Flüssigkeit kann in Ruhe sein, wenn sich das Behältnis bewegt. Die Inertialkräfte wirken dann zusätzlich zur Schwerkraft, und die Differentialgleichung der Hydrostatik gilt ohne Modifikation.

::::teorema{#traslazione-rigida titolo="Flüssigkeit in reiner Translation"}
Betrachten Sie einen Behälter, der mit konstanter horizontaler Beschleunigung $\vec{a} = (a,\,0,\,0)$ übersetzt und eine Flüssigkeit im Ruhezustand relativ zu ihm hält. Die Oberflächen des konstanten Drucks sind parallele Ebenen, die in einem Winkel geneigt sind
$$
\tan\theta = \frac{a}{g}
$$
auf der Horizontalen, wobei der niedrigste Wert auf der Seite liegt, auf die sich das Gefäß beschleunigt, und der Druck gilt
$$
p = p_0 - \rho\,a\,(x - x_0) - \gamma\,(z - z_0) ,
$$
wobei $p_0$ der Druck in Punkt $(x_0,\,z_0)$ ist. Die freie Oberfläche ist eine dieser Ebenen, also in einem Autofass, das der freie Wasserspiegel beschleunigt, sinkt es zur vorderen Wand und steigt in die hintere, mit einem Höhenunterschied von $\tan\theta$ multipliziert mit der Länge des Tankes.

::schema{acqua="0,0 4,0 4,0.8 0,1.6" solidi="-0.3,-0.3 4.3,-0.3 4.3,0 -0.3,0;-0.3,0 0,0 0,2 -0.3,2;4,0 4.3,0 4.3,2 4,2" linee="0,1.6 4,0.8" tratteggi="0,1.2 4,1.2" frecce="1.2,2.5,2.6,2.5,a" etichette="3.2,1.03,θ;1.6,1.65,pelo libero" quote="4 0.8,4 1.6,Δz,0.95" riferimento=0 titolo="Bei gemeinsamer Translation von Tank und Flüssigkeit ist der Spiegel um $\tan\theta = \dfrac{a}{g}$ geneigt. Die gestrichelte Linie zeigt den Ruhewasserspiegel"}

:::dimostrazione
Schreiben Sie die Gleichgewichtsgleichungen in den Rahmen, der am Behälter befestigt ist, wo die Flüssigkeit in Ruhe ist und die Trägheitskraft in die Körperkräfte einbezogen werden muss.

Für den solidarischen Beobachter mit dem Behälter ist die Flüssigkeit in Ruhe, und die Massenkraft pro Masseneinheit ist die Summe des Gewichts und der Trägheitskraft, also $\vec{f} = (-a,\,0,\,-g)$. Die undefinierte Gleichung der statischen gibt dann
$$
\begin{cases}
\dfrac{\partial p}{\partial x} = -\rho\,a \\[6pt]
\dfrac{\partial p}{\partial z} = -\rho\,g
\end{cases}
$$
Die beiden Ableitungen sind konstant, so dass die Integration gibt
$$
p = p_0 - \rho\,a\,(x - x_0) - \rho\,g\,(z - z_0) .
$$
auf einer Oberfläche mit konstantem Druck $dp = 0$, also $a\,dx + g\,dz = 0$, oder
$$
\frac{dz}{dx} = -\frac{a}{g} .
$$
Das Verhältnis ist konstant, so dass die Isobarienoberflächen flach sind, und ihre absolute Steigung ist $\dfrac{a}{g}$. Das weniger Zeichen sagt, dass der Anteil bei einem Anstieg um $x$ abnimmt, das heißt in Richtung der Beschleunigung.
:::
::::

:::osservazione{#rotazione-rigida titolo="Flüssigkeit in Starrkörperrotation"}
Sowohl ein Zylinder im Radius $R$ mit vertikaler Achse, die mit konstanter Winkelgeschwindigkeit $\omega$ dreht, als auch die Flüssigkeit in starrer Rotation mit ihr. In der rotierenden Referenz ist die Trägheitskraft pro Masseneinheit $\omega^2 r$, nach außen gerichtet, so dass die undefinierte Gleichung $\dfrac{\partial p}{\partial r} = \rho\,\omega^2 r$ und $\dfrac{\partial p}{\partial z} = -\gamma$ ergibt und die Integration zu
$$
p = p_0 + \rho\,\frac{\omega^2 r^2}{2} - \gamma\,(z - z_0) .
$$
Die Oberflächen des konstanten Drucks sind daher Paraboloide der Revolution,
$$
z = z_v + \frac{\omega^2 r^2}{2 g} ,
$$
wobei $z_v$ die Höhe des Vertex auf der Achse ist. Die freie Oberfläche ist eine solche paraboloid, so dass die Höhe an der Felge übersteigt, dass auf der Achse durch $\dfrac{\omega^2 R^2}{2 g}$. Das Volumen der Flüssigkeit ist unverändert, und der Mittelwert von $r^2$ auf einer Scheibe von Radius $R$ ist
$$
\frac{1}{\pi R^2}\int_0^R r^2\,2\pi r\,dr = \frac{R^2}{2} ,
$$
Die durchschnittliche Höhe der freien Fläche entspricht der der Ruhe; danach sinkt der Gipfel um $\dfrac{\omega^2 R^2}{4 g}$ gegenüber dem Ruhestand und der Rand steigt um ebenso viel.

::schema{acqua="-1,0 1,0 1,0.8 0.8,0.62 0.6,0.48 0.4,0.38 0.2,0.32 0,0.3 -0.2,0.32 -0.4,0.38 -0.6,0.48 -0.8,0.62 -1,0.8" solidi="-1.12,-0.12 1.12,-0.12 1.12,0 -1.12,0;-1.12,0 -1,0 -1,1.05 -1.12,1.05;1,0 1.12,0 1.12,1.05 1,1.05" tratteggi="-1.3,0.55 1.3,0.55" frecce="0,1.75,0.55,1.75,ω" etichette="0,1.3,livello di quiete" quote="1.3 0.3,1.3 0.8,Δz,0.3" riferimento=0 titolo="Bei Starrkörperrotation bildet die freie Oberfläche ein Paraboloid. Der Rand steigt um $\dfrac{\omega^2 R^2}{4g}$ und der Scheitel sinkt um denselben Betrag"}
:::
