---
titolo: "Elastische Stabilität und kritische Last"
sommario: "Herleitung der Eulerschen Knicklast aus dem Gleichgewicht des ausgebogenen Stabs und Vergleich von Lagerungen, Biegeebenen und Imperfektionen."
---

## Vom Druck zum Gleichgewicht am ausgelenkten Stab

:::definizione{#instabilita titolo="Instabilität durch Knicken"}
Wir betrachten einen ursprünglich geraden Stab mit der Achse $x$, auf den eine zentrische Druckkraft vom Betrag $P$ wirkt. Die Querverschiebung $v(x)$ wird nach unten positiv gezählt. Die Biegesteifigkeit ist das Produkt $EI$ aus dem Elastizitätsmodul $E$ und dem Flächenträgheitsmoment $I$ bezüglich der Biegeachse. Im Euler-Bernoulli-Modell bleiben die Querschnitte eben und senkrecht zur verformten Stabachse. Wir setzen kleine Verschiebungen, einen linear elastischen Werkstoff und eine Kraft mit unveränderlicher Richtung voraus.

Wenn das Stäbchen gerade ist, fällt die Wirkungslinie der Last mit seiner Achse zusammen. Wenn eine Störung einen Abschnitt seitlich verdrängt, erhält die Kraft einen Hebelarm um die Mitte dieses Abschnitts. Dies erzeugt einen Moment zweiter Ordnung, weil sein Ausdruck von der Deformation selbst abhängt. Das elastische Biegemoment widersteht der Krümmung. Die **kritische Last** ist die kleinste positive $P$, für die linearisiertes Gleichgewicht eine ungleich Null-Transversumverschiebung ohne vorgeschriebene Querlast zulässt.
:::

:::esempio{titolo="Hebelarm im ausgelenkten Zustand"}
Für ein einfach gelagertes Element bleiben beide Enden auf der ursprünglichen Achse. Wenn das Zentrum um $v(\dfrac L2)$ ablenkt, ist der Abstand zwischen seinem Schnittzentrum und der Lastlinie die Größe dieser Verschiebung. Bei gleicher Verschiebung steigt das Moment mit $P$. Eine Normalkraft kann die gerade Konfiguration daher instabil machen, während sich die Spannungen noch im elastischen Bereich befinden.

::struttura{nodi="A,0,0;B,6,0" aste="A-B" vincoli="A,cerniera;B,carrello" forze="B,-1.25,0,P" tratteggi="0,0 1,-0.4 2,-0.68 3,-0.79 4,-0.68 5,-0.4 6,0" frecce="3,0,3,-0.79,v" quote="A,B,L,1.22" titolo="Die Wirkungslinie der Last bleibt auf der ursprünglichen Achse, während sich der mittlere Querschnitt verschiebt"}
:::

:::osservazione{titolo="Gleichgewicht und Stabilität"}
In einem konservativen Modell ist das Gleichgewicht im Energiebereich lokal stabil, wenn die Konfiguration ein strenges lokales Minimum der gesamten potentiellen Energie ist. Eine kleine Störung erfordert dann Energie. Mit $P$ erhöht sich der Beitrag der Axiallast reduziert den Energieanstieg im Zusammenhang mit Biegen. Beim ersten kritischen Wert verschwindet die zweite Variation für eine Knickform. Diese Form zu finden, identifiziert den Beginn der Instabilität. Die lineare Analyse lokalisiert den Bifurkationspunkt, lässt aber die Modusamplitude unbestimmt.
:::

:::esempio{titolo="Seitliches Ausweichen eines Druckglieds"}
Die gezeigten schlanken Kompressionsglieder haben unterschiedliche Endstützen. Ihre gebogenen Formen hängen von den Verschiebungen und Rotationen an den Enden ab. Eulers Modell sagt die Bifurkationsbelastung eines idealen Stabs voraus. Das Finden, dass Last erfordert seine Endbedingungen, nicht unterstützte Länge und Biegesteifigkeit.

<figure class="grafico foto-tecnica"><img src="/immagini/scienza-delle-costruzioni/instabilita-provino.webp" alt="Modello didattico con asticelle compresse e diversi vincoli alle estremità" width="1280" height="960" loading="lazy" decoding="async"><figcaption>Inflessione laterale di un elemento compresso. Foto ridimensionata di <a href="https://commons.wikimedia.org/wiki/File:Buckledmodel.JPG">Grahams Child</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>.</figcaption></figure>
:::

## Gelenkig gelagerter Stab und Euler’sche Formel

::::teorema{#eulero titolo="Euler’sche Formel"}
Bei einem Stab der Länge $L$ und konstanter Steifigkeit $EI$, der an beiden Enden unter einer konzentrischen Druckkraft von fester Richtung angeheftet wird, ist die erste kritische Last
$$
P_{\mathrm{cr}}=\frac{\pi^2 EI}{L^2}.
$$
Die entsprechende Form ist $v(x)=C\sin\!\left(\dfrac{\pi x}{L}\right)$, wobei $C$ sein Amplitudenkoeffizient ist. Der Modus hat Knoten an beiden Enden und seine größte Durchbiegung tritt in der Feldmitte auf. Bei gleicher Steifigkeit wird die kritische Last, wenn die Länge verdoppelt, auf ein Viertel reduziert.

:::dimostrazione
Den Teil links vom Abschnitt an Position $x$ isolieren. Die Längsreaktion bei $A$ hat eine Stärke von $P$ und der gezeichnete Hebelarm um den verschobenen Abschnitt ist $v(x)$. Wenn die unteren Fasern unter Zug sind, gibt das Gleichgewicht $M=Pv$. Bei $v$ positiven Abwärtswerten beträgt die Moment-Kurven-Beziehung $EI v''=-M$. Folgende
$$
EI v''+Pv=0.
$$
Setting $k=\sqrt{\dfrac{P}{EI}}$ gibt Lösungen der Form $v(x)=C_1\cos(kx)+C_2\sin(kx)$. Die Bedingung $v(0)=0$ impliziert $C_1=0$. Die Bedingung $v(L)=0$ impliziert $C_2\sin(kL)=0$. Eine Verformung von anderer als Null ist $\sin(kL)=0$, also $kL=n\pi$, mit $n$ ganz positiv. Der kleinste Wert entspricht $n=1$. Die Formel folgt aus $P=EI k^2$.
:::
::::

:::osservazione{#modi-superiori titolo="Höhere Knickformen und Knoten"}
Die mit dem Modus $n$ verbundene Last ist $P_n=n^2P_{\mathrm{cr}}$. Es hat $n$ Halbwellen und $n-1$ Innennullen bei $\dfrac{jL}{n}$ für $j=1,\ldots,n-1$. Der zweite Modus hat also einen Knoten in der Mitte und benötigt viermal die Last im ersten Modus. Wenn die Struktur frei ist, um jede zulässige Form zu nehmen, beginnt Knicken im ersten Modus. Eine ideale Mittelspan-Spannung, die nur Querverdrängung zurückhält, schließt den ersten Modus aus. Bei einem einheitlichen Stab mit zwei gleichen Spannweiten erfüllt die zweite Betriebsart des nicht gebremsten Stabs die zusätzliche Rückhalteeinrichtung.

::grafico{f="sin(pi*x);sin(2*pi*x)" legenda="\mathrm{modo}\ 1;\mathrm{modo}\ 2" xmin=0 xmax=1 ymin=-1.2 ymax=1.2 titolo="Normierte erste und zweite Knickform in Abhängigkeit von der relativen Längskoordinate"}
:::

## Lagerung und Knicklänge

:::teorema{#lunghezza-efficace titolo="Wirksame Länge bei idealer Lagerung"}
Für die Standard-Lageranordnungen eines einheitlichen Stabs kann die erste kritische Last in Bezug auf die **effektive Länge** $L_{\mathrm{eff}}=KL$ geschrieben werden. Die Nummer $K$ ist der effektive Längenfaktor für die zu berücksichtigende Biegeebene. Es gilt
$$
P_{\mathrm{cr}}=\frac{\pi^2 EI}{L_{\mathrm{eff}}^2}.
$$

- Gepinnt, $K=1$.
- Freier Verkehr, $K=2$.
- Eins und Aussenteil, $K\simeq0{,}699$.
- Fest fixiert in Biegen, $K=\dfrac12$.

Für das Biegen setzt ein Stift Null Querverlagerung auf und ermöglicht eine freie Rotation. Die Inkastrophen zwingen beide nichts. Im Kompressionsmodell kann das geladene Ende entlang der ursprünglichen Achse gleiten, ohne seinen flexuralen Endzustand zu ändern. Die Querführung, die auch die Rotation verhindert, ist daher für die Berechnung der Instabilität eine Flexible Klemme.
:::

:::esempio{titolo="Kragträger und Ersatzlänge"}
Für einen Freischwinger, auferlegen $v(0)=v'(0)=0$. Das Biegemoment verschwindet an der Spitze. Die effektive Scherung am freien Ende ist $EI v'''(L)+Pv'(L)=0$. Bei einer konservativen Normalkraft geben diese Bedingungen eine Form proportional zu $1-\cos(kx)$, mit $k=\sqrt{\dfrac{P}{EI}}$ zu. Tatsächlich ist die allgemeine Differentialgleichung $EI v^{(4)}+Pv''=0$. Die Scherbedingung entfernt den linearen Begriff aus der allgemeinen Lösung und die beiden Bedingungen am Ursprung bestimmen die verbleibende Form. Von der Bedingung $v''(L)=0$ folgt $\cos(kL)=0$. Der erste Wert ist $kL=\dfrac{\pi}{2}$, also $P_{\mathrm{cr}}=\dfrac{\pi^2 EI}{4L^2}$ und $L_{\mathrm{eff}}=2L$.

::struttura{nodi="A,0,0;B,5,0" aste="A-B" vincoli="A,incastro,180" forze="B,-1.05,0,P" quote="A,B,L,1.15" tratteggi="0,0 1,-0.04 2,-0.18 3,-0.38 4,-0.62 5,-0.9" titolo="Gedrückter Kragträger mit Neigung null am Fuß und freier Verschiebung am Kopf"}
:::

:::esempio{titolo="Biegeeinspannung an beiden Enden"}
$v(0)=v'(0)=v(L)=v'(L)=0$ verwenden. Die allgemeine Lösung hat konstante, lineare, sinus- und cosine Terme. Die Substitution der vier Randbedingungen ergibt für $u=kL>0$,
$$
2(1-\cos u)-u\sin u=0.
$$
Der erste positive Wert ist $u=2\pi$. Die Gleichungsfaktoren in zwei Terme proportional zu $\sin(\dfrac{u}{2})$ bzw. $2\sin(\dfrac{u}{2})-u\cos(\dfrac{u}{2})$. Die erste verschwindet bei $2\pi$. Ist der Kosinus ungleich Null, benötigt der zweite $\tan(\dfrac{u}{2})=\dfrac{u}{2}$. Die erste positive Wurzel dieser letzten Beziehung hat $\dfrac{u}{2}>\pi$. Das Ergebnis ist $P_{\mathrm{cr}}=\dfrac{4\pi^2EI}{L^2}$ mit Modusform $1-\cos\!\left(\dfrac{2\pi x}{L}\right)$.

::struttura{nodi="A,0,0;B,6,0" aste="A-B" vincoli="A,incastro,180;B,doppio-pendolo,270" forze="B,-1.25,0,P" quote="A,B,L,1.2" tratteggi="0,0 1,-0.15 2,-0.45 3,-0.6 4,-0.45 5,-0.15 6,0" titolo="Die Führung in B verhindert Querverschiebung und Verdrehung und lässt die axiale Verschiebung frei"}
:::

:::osservazione{titolo="Einspannung und Gelenk"}
Bei gemischten Endbedingungen $v(0)=v'(0)=v(L)=v''(L)=0$ auferlegen. Bei $L$ ist zusätzlich zur Nullverschiebung ein Nullmoment erforderlich. Die Anwendung der Bedingungen auf die allgemeine Lösung ergibt $\sin(kL)-kL\cos(kL)=0$. Die erste positive Wurzel ist $kL\simeq4{,}4934$, also $K=\dfrac{\pi}{4{,}4934}\simeq0{,}699$. Dieses Ergebnis setzt einen idealen Stift und ein ideales fixes Ende voraus. Wenn eine Stütze endliche Rotationssteifigkeit hat oder ein Ende Abschnitt übersetzen kann, ändern sich die kinematischen Bedingungen und der Faktor hängt von der kompletten Struktur ab.

::struttura{nodi="A,0,0;B,6,0" aste="A-B" vincoli="A,incastro,180;B,carrello" forze="B,-1.25,0,P" quote="A,B,L" titolo="Einspannung in A und Momentengelenk in B"}
:::

## Allgemeine Gleichung und Belastungen an den Enden

:::osservazione{titolo="Differenzialform des Gleichgewichts"}
Für ein Stab mit variabler Biegesteifigkeit, lassen $w$ eine kleine virtuelle Verschiebung sein. Seine Variationen an den Stützen erfüllen die gleichen homogenen kinematischen Bedingungen wie die tatsächliche Verschiebung. Die Energieform des Gleichgewichts gibt
$$
\int_0^L EI(x)v''w''\,dx-P\int_0^L v'w'\,dx=0.
$$
Integrieren Sie den ersten Begriff nach Teilen zweimal und den zweiten Begriff einmal. Der Koeffizient von $w$ im Integrand beträgt $(EI v'')''+Pv''$. Die Endbedingungen sind
$$
\left[EI v'' w'-\big((EI v'')'+Pv'\big)w\right]_0^L.
$$
Das Integral muss für jede Variation $w$ verschwinden, die sich in der Nähe der Enden auf Null befindet. Die allgemeine Gleichung ist daher $(EI v'')''+Pv''=0$. Die Endbedingungen unterscheiden vorgeschriebene Verschiebungen von natürlichen Kraftverhältnissen. Wo virtuelle Rotation frei ist, muss der Koeffizient $w'$ verschwinden, was Nullmoment gibt. Wo die virtuelle Querverlagerung frei ist, muss auch der Koeffizient $w$ verschwinden. Dieser Koeffizient enthält den Beitrag des Drucks.
:::

:::esempio{titolo="Anwendung auf die Biegelagerung"}
Bei einem Gelenk ist die virtuelle Verschiebung null und die virtuelle Drehung ist frei. Daher verhängen $v=0$ und $EI v''=0$. Bei einer Schleuderklemme brechen $w$ und $w'$ ab, so dass die Endenbegriffe storniert werden, ohne Zeit oder effektives Schneiden vorzuschreiben. Die dort auferlegten Bedingungen sind $v=0$ und $v'=0$. Einem freien Extrem sind sowohl $w$ als auch $w'$ frei, so dass man zwei Bedingungen auf Aktien zuordnet. Für den komprimierten Ausleger würde das imposante $v'''(L)=0$ anstelle des effektiven Scherzustandes die Kraftkomponente, die mit der Steigung verbunden ist, weglassen. Diese Komponente ist in der gleichen Reihenfolge wie die anderen inkrementellen Kräfte.
:::

:::osservazione{titolo="Übergang zwischen zwei Steifigkeiten"}
Bei einem abrupten Steifigkeitswechsel ohne Gelenk oder konzentrierte Last sind Verschiebung und Rotation kontinuierlich. Wenn das Gleichgewichtsintegral in zwei Segmente aufgeteilt wird, müssen ihre Randbedingungen an der Schnittstelle absagen. Die Variationen $w,w'$ sind in beiden Segmenten und willkürlich dort, so dass die Werte von $EI v''$ und $(EI v'')'+Pv'$ müssen auf beiden Seiten zu vereinbaren. Die Krümmung kann jedoch springen. Wenn das zweite Segment beispielsweise doppelt so stark ist, benötigt das gleiche Biegemoment die Hälfte der Krümmung auf der steiferen Seite der Schnittstelle. Ein kontinuierlicher Sinusoid mit Krümmung entspricht der kinematischen Kompatibilität, bleibt somit im Rayleigh-Quotient, erfüllt aber im Allgemeinen nicht genau die Bedingungen des Anschlusses.
:::


:::osservazione{titolo="Die Rolle der Lastrichtung"}
Der Lastbeitrag zur Energie ergibt sich aus der Arbeit, die von einer Kraft durchgeführt wird, deren Richtung fixiert bleibt. Auf einem Ausleger kann sich die Spitze beispielsweise drehen und sich seitlich bewegen, während die Kraft parallel zu ihrer Anfangsrichtung bleibt. Die Drehung des Endes ändert nicht die Richtung der aufgebrachten Last. Ein Gerät, das den Schub nach der Tangente an der Spitze ausrichtet, definiert ein weiteres Problem. Seine Kraftrichtung hängt von der abgelenkten Form ab, so dass die Endbedingungen für eine konservative Auslegerlast nicht mehr direkt gelten. Die Unterscheidung der beiden Modelle erfordert die Prüfung der Lastanwendung sowie des festen Trägersymbols. Der Faktor $K=2$ gilt für einen idealen Ausleger unter einer konzentrischen Last von fester Richtung.
:::

## Zwei Biegeebenen

:::osservazione{#asse-debole titolo="Vergleich der Hauptebenen"}
$x$ die Längsachse und $y,z$ die Hauptachsen des Querschnitts. Verschiebung entlang $y$ erzeugt Biegen etwa $z$. Die entsprechende Biegesteifigkeit in dieser Ebene ist $EI_z$. Umgekehrt erzeugt die Verschiebung entlang $z$ eine Biegeung von etwa $y$ und umfasst $EI_y$. Wenn die Lagerbedingungen eine getrennte Analyse der beiden Ebenen ermöglichen, vergleichen Sie
$$
P_{\mathrm{cr},y}=\frac{\pi^2 E I_y}{(K_yL)^2},
\qquad
P_{\mathrm{cr},z}=\frac{\pi^2 E I_z}{(K_zL)^2}.
$$
Die Subskripte identifizieren die Achse, um die sich der Abschnitt dreht. Der untere Wert ist die erste kritische Last der beiden Ebenen. Bei identischen Endrestriktionen gilt das kleinere Flächenträgheitsmoment. Für verschiedene Beschränkungen sind die zu vergleichenden Mengen $\dfrac{I_y}{K_y^2}$ und $\dfrac{I_z}{K_z^2}$. Ein Rückschlag kann den Plan, der Herrscher ist, ändern.
:::

:::esempio{titolo="Rechteck und steifere Lagerung"}
Für einen rechteckigen Querschnitt der Tiefe $h$ entlang $y$ und Breite $b$ entlang $z$, sind die zweiten Momente $I_y=\dfrac{hb^3}{12}$ und $I_z=\dfrac{bh^3}{12}$. Wenn $h=2b$, dann $I_z=4I_y$. Für gepinnte Enden in beiden Ebenen, Biegen etwa $y$ regiert. Mit $K_y=\dfrac12$ und $K_z=1$ fallen die beiden kritischen Lasten zusammen. Wenn $I_z$ noch etwas kleiner als $4I_y$ ist, wird das Biegen um $z$ kritisch.

::struttura{poligoni="0,0 2,0 2,4 0,4" punti="1,2,G,baricentro" frecce="1,2,1,4.9,y;1,2,3.2,2,z" quote="0 0,2 0,b;0 0,0 4,h,-0.7" riferimento=0 titolo="Hauptachsen eines Rechtecks mit doppelter Höhe gegenüber der Breite"}
:::

## Schlankheit und elastischer Bereich

:::definizione{#snellezza titolo="Geometrische Schlankheit"}
$A$ sei das Querschnittsgebiet. Der **radius der Gyration** um die zu prüfende Achse ist $i=\sqrt{\dfrac{I}{A}}$. Das Verhältnis $\lambda=\dfrac{L_{\mathrm{eff}}}{i}$ wird als das **Sleenderness-Verhältnis** bezeichnet. Da sowohl Zähler als auch Nenner Längen sind, ist $\lambda$ dimensionslos. Die Verteilung der kritischen Belastung durch den Bereich ergibt die entsprechende durchschnittliche Druckspannung. $I=Ai^2$ erhält man
$$
\sigma_{\mathrm{cr}}=\frac{P_{\mathrm{cr}}}{A}
=\frac{\pi^2 E}{\lambda^2}.
$$
Für dasselbe Material ergibt ein größeres schlankes Verhältnis eine niedrigere elastische kritische Belastung. Bei gleicher Fläche erhöht sich die Verteilung von mehr Material weit weg von der Achse $I$, so dass der Trägheitsradius erhöht und die Schlankheit verringert wird.
:::

:::esempio{titolo="Prüfung des Gültigkeitsbereichs"}
Für $E=200\,000\,\mathrm{MPa}$ und $\lambda=100$ beträgt die Euler-Spannung $20\pi^2\,\mathrm{MPa}$, ungefähr $197\,\mathrm{MPa}$. Bei $\lambda=50$ ergibt die Berechnung $80\pi^2\,\mathrm{MPa}$, ca. $790\,\mathrm{MPa}$. Wenn die angegebene elastische Grenze $250\,\mathrm{MPa}$ beträgt, liegt der erste Wert im angenommenen elastischen Bereich. Die zweite übertrifft sie. Im zweiten Fall wird das elastische Modell daher nicht mehr angewendet, bevor seine vorhergesagte kritische Last erreicht wird. Der Schnittpunkt mit einer Stressschwelle folgt durch Einstellung $\sigma_{\mathrm{cr}}=\sigma_{\mathrm e}$ und Lösung für $\lambda$.

::grafico{f="200000*pi^2/x^2;250" legenda="\sigma_{\mathrm{cr}};\sigma_{\mathrm e}=250\,\mathrm{MPa}" xmin=45 xmax=180 ymin=0 ymax=1050 titolo="Eulersche Knickspannung in MPa und Elastizitätsgrenze von 250 MPa"}
:::

## Interpretation der Stabilitätsergebnisse

:::esempio{titolo="Erforderliche Steifigkeit im Modell"}
Betrachten Sie eine gelenkig gelagerte Spalte der Länge $5\,\mathrm m$. Finden Sie die Biegesteifigkeit, die eine kritische Last von $60\pi^2\,\mathrm{kN}$ in diesem Modell geben würde. Lösen Sie Eulers Formel für $EI$. Die Last multipliziert mit dem Quadrat der Länge ist $1500\pi^2\,\mathrm{kN\,m^2}$. Durch $\pi^2$ zu teilen gibt $EI=1500\,\mathrm{kN\,m^2}$. Die Einheiten sind die von Biegesteifigkeit, weil eine Kraft mit einer Länge multipliziert wird, die quadriert ist. Bei verschiedenen Endstützen wiederholen Sie die Berechnung mit der neuen effektiven Länge.
:::

:::osservazione{titolo="Empfindlichkeit gegenüber Lagerung und Abmessungen"}
Die quadrierte effektive Länge hat einen direkten Einfluss auf die Empfindlichkeit der Last. Wenn der Wert, der dem $K$ Es erhöht sich um zehn Prozent auf die gleiche Höhe $L$ und $EI$, das Verhältnis zwischen der neuen und der vorhergehenden Last ist $\dfrac{1}{(1{,}1)^2}$, etwa $0{,}826$. Die Last sinkt somit um etwa siebzehn Prozent. Die Bruchänderung unterscheidet sich von $K$, da der Koeffizient im Nenner Quadrat ist. Wenn nur $E$ um zehn Prozent zunimmt, steigt die Last um den gleichen Prozentsatz.

Bei einem rechteckigen Schnitt steigt das Flächenträgheitsmoment mit dem Würfel der Dimension senkrecht zur Biegeachse. Bei gleicher Größe erhöht sich die Verdoppelung der senkrechten Ebene um das Achtfache der Steifigkeit der Ebene. Die Gegend verdoppelt sich auch. Die kritische Last steigt somit um den Faktor acht, die entsprechende durchschnittliche Belastung um den Faktor vier. Die Unterscheidung von Belastung von Spannung vermeidet, dass bei beiden der gleiche Skalenfaktor angewendet wird.
:::

:::attenzione{titolo="Erste Knicklast und Querschnittsnachweise"}
Die Euler Last gilt für das gesamte Stab und den angegebenen Knickform. Eine dünne Wand kann eine eigene lokale Art und Weise haben, in der sie vor allem die Wand des Querschnitts verformt. Auch ein Abschnitt, der nicht in der Lage ist, die elastische Verbindung auf der berechneten Spannungsebene zu halten, erfordert ein anderes Modell. Wenn zum Beispiel die elastische Grenze $250\,\mathrm{MPa}$ ist und die Berechnung $790\,\mathrm{MPa}$ ergibt, übersteigt die gerade Konfiguration den angenommenen Materialbereich, bevor sie diese Spannung erreicht. Eulers Ergebnis löst immer noch das ideale elastische Problem; die anderen Kontrollen gehen auf unterschiedliche Annahmen ein.
:::

## Energie und Näherung nach Rayleigh

::::teorema{#rayleigh titolo="Rayleigh-Quotient"}
Für eine konservative Druckkraftkonstante entlang des Stabes, lassen $\varphi$ eine Testfunktion sein, die die homogenen kinematischen Randbedingungen erfüllt. Annahme $\varphi'$ ist nicht identisch Null und die Steifigkeit erfüllt $EI(x)>0$. Der Quotient
$$
P_{\mathrm R}=
\frac{\displaystyle\int_0^L EI(x)[\varphi''(x)]^2\,dx}
{\displaystyle\int_0^L [\varphi'(x)]^2\,dx}
$$
ist ein oberes Band auf der ersten kritischen Last. Gleichheit gilt, wenn $\varphi$ eine erste Knickformform ist. Die Prüffunktion muss den Verschiebungs- und Rotationsrückhalteeinrichtungen entsprechen; die natürlichen Endkraftbedingungen ergeben sich aus dem Gleichgewicht.

:::dimostrazione
Für eine abgelenkte Form $v=\alpha\varphi$ der Amplitude $\alpha$ beträgt die Biegespannung $\dfrac{\alpha^2}{2}\int_0^L EI(x)(\varphi'')^2\,dx$. Der Beitrag der angewandten Kraft beträgt $-\dfrac{\alpha^2 P}{2}\int_0^L(\varphi')^2\,dx$, da der Verlust der projizierten Länge in zweiter Ordnung $\dfrac12\int_0^L(v')^2\,dx$ beträgt. Für die Amplitude nicht Null verschwindet die Summe, wenn $P$ dem Quotient entspricht. Dieses Verhältnis über alle zulässigen Formen zu minimieren, gibt die erste kritische Last. Die Bewertung für eine Versuchsform ergibt daher einen Wert größer oder gleich dem Minimum.
:::
::::

:::esempio{titolo="Unterschiedliche Steifigkeit der beiden Hälften"}
Für eine nadelende Säule mit Steifigkeit $EI_1$ in der ersten Hälfte und $EI_2$ in der zweiten, erfüllt die Versuchsform $\varphi=\sin\!\left(\dfrac{\pi x}{L}\right)$ die Endstützen. Sein zweiter Ableitung ist proportional zum Sinus, dessen Quadrat über die beiden Hälften gleiche Integrale hat. Die erste Ableitung ist proportional zum Kosinus, dessen Quadrat über das gesamte Element einen integralen $\dfrac L2$ hat. Folgen
$$
P_{\mathrm R}=\frac{\pi^2}{L^2}\frac{EI_1+EI_2}{2}.
$$
Das arithmetische Mittel ergibt sich aus der gewählten Form. Mit der Steifigkeitsstörung weg von der Feldmitte erhalten die beiden Zähler-Integrale in der Regel unterschiedliche Gewichte.

::struttura{nodi="A,0,0;C,3,0;B,6,0" aste="A-C;C-B" vincoli="A,cerniera;B,carrello" forze="B,-1.2,0,P" etichette="1.4,0.35,EI_1;4.5,0.35,EI_2" quote="A,C,L metà;C,B,L metà" titolo="Stab mit jeweils konstanter Biegesteifigkeit auf beiden Hälften"}
:::

## Imperfektionen und Vergrößerung der Durchbiegung

:::teorema{#amplificazione-imperfezioni titolo="Anfangsimperfektion in der ersten Knickform"}
Für eine gelenkig gelagerte Säule mit konstanter Steifigkeit, angenommen, die anfängliche stressfreie Form ist $v_0(x)=e_0\sin\!\left(\dfrac{\pi x}{L}\right)$. Der Koeffizient $e_0$ ist die Amplitude der geometrischen Unvollkommenheit. Bei einer konzentrischen Last $P<P_{\mathrm{cr}}$ hat die Gesamtbiegung relativ zur Linie, die die Pins verbindet, eine Amplitude
$$
v_{\max}=\frac{e_0}{1-\dfrac{P}{P_{\mathrm{cr}}}}.
$$
Die zusätzliche Durchbiegung im Verhältnis zur Anfangsform ist $v_{\max}-e_0$. Das elastische Moment hängt von der Änderung der Krümmung ab $v_0$ ab, während der Hebelarm vom Gesamtversatz $v$ abhängt. Die Gleichung ist daher $EI(v-v_0)''+Pv=0$. Die sinusförmige Form zu ersetzen, ergibt $(P_{\mathrm{cr}}-P)v_{\max}=P_{\mathrm{cr}}e_0$, was die Formel ergibt.
:::

:::esempio{titolo="Gesamtdurchbiegung und Zuwachs"}
Wenn $e_0=2\,\mathrm{mm}$ und $P=\dfrac34P_{\mathrm{cr}}$, der Nenner ist $\dfrac14$. Die Gesamtdurchbiegung beträgt $8\,\mathrm{mm}$ und die Zunahme über ihrem Anfangswert liegt bei $6\,\mathrm{mm}$. Die Verstärkung nimmt mit $P$ Anstiegen rasch zu. In der Nähe der kritischen Last kann das lineare Modell Verschiebungen außerhalb seines kleinen Verschiebungsbereichs vorhersagen. Sowohl anfängliche Unvollkommenheiten als auch exzentrische Lasten können einen Hebelarm erzeugen, sobald die Belastung beginnt, aber ihr Wert und ihre Verteilung hängen von den angegebenen Bedingungen ab.

::grafico{f="1/(1-x)" xmin=0 xmax=0.9 ymin=0 ymax=11 titolo="Verhältnis der gesamten zur anfänglichen Durchbiegung in Abhängigkeit von $\dfrac{P}{P_{\mathrm{cr}}}$"}
:::

:::osservazione{titolo="Konstante Exzentrizität der Lastlinie"}
In einem deutlichen Beispiel beginnen Sie mit einem geraden Stab und wenden eine Druckkraft an, deren Wirkungslinie konstante Exzentrizität $e$ im Verhältnis zur Linie hat, die die Endzentroide verbindet. Beide Stützen verhindern Querverlagerungen und die exzentrischen Endpaare werden an der Stab übertragen. Unter dem Zeichen $e$, so dass es auf $v$ gibt den Moment $P(e+v)$. Die Gleichung wird $EI v''+Pv=-Pe$. Mit Symmetrie und imposante $v(0)=v(L)=0$ gibt
$$
v(x)=e\left[\frac{\cos(k(x-\dfrac L2))}{\cos(\dfrac{kL}{2})}-1\right],
\qquad k=\sqrt{\frac{P}{EI}}.
$$
Die Mittelspan-Auslenkung ist $e\left[\dfrac{1}{\cos(\dfrac{kL}{2})}-1\right]$. Die erste Euler Last erscheint wieder als der Wert, bei dem der Nenner auf Null neigt. Hier ist $e$ der Offset zwischen Kraft und Achse beim Einsetzen der Belastung. Für ein anfangs unvollkommenes Glied ist $e_0$ stattdessen die Amplitude der unbeladenen Form. Diese beiden Bedingungen geben unterschiedliche Amplifikationsgesetze.
:::

:::esempio{titolo="Zwei Komponenten der Anfangsimperfektion"}
Mit zwei gepinnten Enden und konstanter Steifigkeit kann die Anfangsform sowohl den ersten als auch den zweiten Modus enthalten. Betrachten Sie eine unbelastete Form mit den Koeffizienten $e_1=2\,\mathrm{mm}$ und $e_2=1\,\mathrm{mm}$. Da die elastische Kurvengleichung linear ist, können die beiden Beiträge überlagert werden. Für den ersten Sinus-Begriff gibt die zweite Ableitung die Funktion mit $-\dfrac{\pi^2}{L^2}$ an. Für die zweite ist der Faktor $-\dfrac{4\pi^2}{L^2}$. Jede Komponente hat daher ihre eigene Verstärkung:
$$
a_1=\frac{e_1}{1-\dfrac{P}{P_1}},\qquad
a_2=\frac{e_2}{1-\dfrac{P}{P_2}},\qquad P_2=4P_1.
$$
Mit $P=\dfrac12P_1$ sind die Amplitude $a_1=4\,\mathrm{mm}$ und $a_2=\dfrac87\,\mathrm{mm}$. In der Feldmitte verschwindet der zweite Modus, was eine Verschiebung $4\,\mathrm{mm}$ ergibt. Ein Viertel der Spannweite ist der zweite Weg eine und der erste ist $\dfrac{\sqrt2}{2}$. Die Gesamtverlagerung ist $\left(2\sqrt2+\dfrac87\right)\,\mathrm{mm}$. Eine Mittelspannungsmessung gibt also in diesem Fall direkt die erste Amplitude an, während die zweite Identifizierung die Beobachtung der Form auch abseits der Mitte erfordert.
:::

:::osservazione{titolo="Anteil der ersten Knickform"}
Für eine positive Last unter $P_1$ ist die Verstärkung im ersten Modus größer, da ihr Nenner kleiner ist. Daher kann eine kleine Anfangskomponente in der niedrigsten Form durch das Wachstum der Last dominant werden. Im Idealfall $e_1=0$ ergibt die nur im zweiten Modus erzwungene lineare Gleichung $a_1=0$ bis $P<P_1$. Die Stabilität unter willkürlichen Störungen wird jedoch noch durch die erste kritische Last bestimmt. Der Modus, der in der ungelasteten Geometrie und dem Modus, der den Beginn des Knickens regelt, vorhanden ist, beschreibt verschiedene Aspekte des Problems.
:::
