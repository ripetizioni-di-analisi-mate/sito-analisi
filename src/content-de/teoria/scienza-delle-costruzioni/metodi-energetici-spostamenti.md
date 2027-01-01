---
titolo: "Energieverfahren und Weggrößenverfahren"
sommario: "Verschiebungen und Lagerkräfte aus der Formänderungsenergie sowie Berechnung von Balken und Rahmen mithilfe der Knotensteifigkeiten."
---

## Formänderungsenergie von Stäben

:::definizione{#energia-elastica titolo="Formänderungsenergie und Schnittgrößen"}
Eine langsam zunehmende Kraft verlängert einen Zugstab. Bei jeder weiteren Verlängerung verrichtet die Kraft Arbeit, die als **elastische Energie** gespeichert wird. Bei einem linear elastischen Tragwerk besteht zwischen Kraft und Verlängerung ein linearer Zusammenhang. Die Fläche unter der Kurve im Kraft-Verlängerungs-Diagramm ist somit ein Dreieck. Für die Endkraft $N$ und die Verlängerung $u$ ergibt sich $U=\dfrac12 Nu$.

In einem $L$ langen Prismatischen Stab mit elastischem Modul $E$ und Bereich $A$ beträgt die Dehnung $u=\dfrac{NL}{EA}$. Die Menge $EA$ ist die axiale Steifigkeit. Wenn $N$ oder $EA$ entlang der Koordinaten $x$ variiert, fügen Sie die Energien der Elemente der Länge $dx$ hinzu. Für eine Montage linear elastischer Stäbe können die axialen und Biegeenergien hinzugefügt werden, wenn die entsprechenden Verformungen entkoppelt sind.

$$
U=\sum_e\int_0^{L_e}
\left(\frac{N_e(x)^2}{2E_eA_e}
+\frac{M_e(x)^2}{2E_eI_e}\right)dx.
$$

Der Index $e$ identifiziert das Element, und $I_e$ ist sein zweiter Moment der Fläche um die Biegeachse. Integrieren Sie über jedes Segment mit der internen Kraftverteilung für dieses Segment. Da die internen Aktionen quadriert sind, liefern Segmente unter Druck und Segmente mit negativem Biegemoment auch positive Beiträge. Wenn die Schubverformung enthalten ist, fügen Sie den Begriff $\dfrac{T^2}{2GA_s}$ hinzu, wobei $G$ der Schubmodul und $A_s$ der effektive Scherbereich des Modells ist.
:::

:::esempio{titolo="Zwei Zugstababschnitte mit unterschiedlichen Querschnittsflächen"}
Zwei Segmente in Serie tragen eine Zugkraft von $24\,\mathrm{kN}$. Das erste Segment hat Länge $1\,\mathrm{m}$ und Steifigkeit $EA_1=24\,000\,\mathrm{kN}$. Die zweite hat Länge $2\,\mathrm{m}$ und Steifigkeit $EA_2=12\,000\,\mathrm{kN}$. Da es keine Last zwischen den Segmenten gibt, tragen sie die gleiche Normalkraft. Die Energiebeiträge der

$$
U_1=\frac{24^2\cdot1}{2\cdot24\,000}\,\mathrm{kN\,m}
=0{,}012\,\mathrm{kN\,m},
\qquad
U_2=\frac{24^2\cdot2}{2\cdot12\,000}\,\mathrm{kN\,m}
=0{,}048\,\mathrm{kN\,m}.
$$

Das zweite Segment speichert viermal so viel Energie wie das erste, weil es doppelt so lang ist und die Hälfte der Steifigkeit hat. Die Summe ist $0{,}060\,\mathrm{kN\,m}$ wert. Die Spitze Verschiebung entspricht der Summe der beiden Dehnungen, oder $5\,\mathrm{mm}$. Die Arbeit der wachsenden Kraft gibt den gleichen Wert, nämlich $\dfrac12\cdot24\cdot0{,}005\,\mathrm{kN\,m}$.

::struttura{nodi="A,0,0;B,1,0;C,3,0" aste="A-B;B-C" vincoli="A,incastro,180" forze="C,0.65,0,P" quote="A,B,1 m;B,C,2 m" etichette="0.55,0.28,EA_1;2,0.28,EA_2" titolo="Stab mit zwei in Reihe geschalteten axialen Steifigkeiten"}
:::

:::esempio{titolo="Dreipunktbiegeversuch"}
Die Prüfmaschine übt eine Kraft in der Feldmitte aus, während die Probe auf zwei Stützen ruht. Die Fläche unter der Kraftverlagerungskurve misst die Arbeit der Last. Unter quasistatischer Belastung im linearen elastischen Bereich ist dieser Bereich dreieckig und gleicht der gespeicherten Formänderungsenergie.

<figure class="grafico foto-tecnica"><img src="/immagini/scienza-delle-costruzioni/prova-flessione.webp" alt="Macchina di prova che applica un carico centrale a un provino sostenuto su due appoggi" width="1280" height="1000" loading="lazy" decoding="async"><figcaption>Prova di flessione a tre punti. Foto ridimensionata di <a href="https://commons.wikimedia.org/wiki/File:Three_point_flexural_test.jpg">Cjp24</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>.</figcaption></figure>
:::

## Biegeenergie und äußere Arbeit

:::definizione{#energia-flessionale titolo="Energie des gebogenen Balkens"}
Für einen linear elastischen Euler-Bernoulli-Balken, lassen $w(x)$ die Querverlagerung, positiv nach oben sein. Die Rotation gegen den Uhrzeigersinn ist $\varphi=w^\prime$. Der positive Moment neigt die unteren Fasern und ist $M=EIw^{\prime\prime}$ wert. Mit der Durchbiegung $v=-w$ als positiv nach unten genommen, wird die gleiche Beziehung $M=-EIv^{\prime\prime}$.

Die beiden Enden eines Elements der Länge $dx$ rotieren um $w^{\prime\prime}dx$ relativ zueinander. Seine Formänderungsenergie beträgt daher $\dfrac12 M w^{\prime\prime}dx$. Die Ersetzung der konstitutiven Beziehung ergibt

$$
U_M=\int_0^L\frac{M(x)^2}{2EI}\,dx
=\frac12\int_0^L EI\big(w^{\prime\prime}(x)\big)^2\,dx.
$$

Der erste Ausdruck ist praktisch, wenn die inneren Kräfte bekannt sind. Die zweite benutzt die abgelenkte Form direkt und ist nützlich für die Ableitung von Steifigkeitskoeffizienten. Mit $M$ in $\mathrm{kN\,m}$, $EI$ in $\mathrm{kN\,m^2}$ und $dx$ in $\mathrm{m}$ ergibt das Integral $\mathrm{kN\,m}$.
:::

:::esempio{titolo="Moment am Ende des Kragträgers"}
Ein Kragträger von $L$ Länge bringt ein Kräftepaar gegen den Uhrzeigersinn $C$ auf Spitze. Es gibt keine Querlast entlang des Balkens, also ist die Querkraft Null und das innere Moment konstant. Daraus folgt, dass $U_M=\dfrac{C^2 L}{2EI}$. Da die Krümmung konstant ist, variiert die Rotation linear entlang des Auslegers. An der Spitze ist es $\varphi_B=\dfrac{CL}{EI}$. Das Produkt $\dfrac12 C\varphi_B$ entspricht dem Formänderungsenergieintegralen.

::struttura{nodi="A,0,0;B,3,0" aste="A-B" vincoli="A,incastro,180" coppie="B,1,C" quote="A,B,L" titolo="Gegen den Uhrzeigersinn wirkendes Moment am freien Ende des Kragträgers"}
:::

::::teorema{#clapeyron titolo="Satz von Clapeyron"}
Betrachten Sie eine zunächst unbelastete, linear elastische Struktur mit Einspannungen und ohne auferlegte Belastungen. $Q_i$ bezeichnen die letzten Kräfte und Paare und $d_i$ ihre Konjugatverschiebungen und Rotationen. Eine Kraft ist mit der Bewegung in ihre eigene Richtung verbunden. Ein Paar ist mit der Drehung zu verbinden, die nach derselben Zeichenkonvention gemessen wird. Die gesamte Formänderungsenergie ist

$$
U=\frac12\sum_i Q_i d_i.
$$

Bei einer verteilten Last den Dauerbeitrag $\dfrac12\int q(x)v(x)\,dx$, bei dem $q$ und $v$ in derselben Richtung gemessen werden, hinzufügen.

:::dimostrazione
Erhöhen Sie die Lasten von Null auf ihre Endwerte, indem Sie sie mit einem Parameter $\lambda$ multiplizieren, der von $0$ auf $1$ geht. Durch Linearität sind die Verschiebungen dann $\lambda d_i$. Die inkrementelle Arbeit ist daher $\lambda\sum_i Q_i d_i\,d\lambda$. Die Integration in $\lambda$ gibt den Faktor $\dfrac12$. Die Reaktionen an stationären Stützen funktionieren nicht, weil die entsprechenden Verschiebungen Null sind. Unter quasistatischen Bedingungen entspricht die Arbeit der Formänderungsenergie.
:::
::::


:::osservazione{titolo="Feste Bindungen und Arbeitsanteile"}
Clapeyron Formel umfasst nur Kräfte durch ihre Konjugatverlagerungen. Ein Paar, das zum Beispiel gegen eine Rotationsreaktion an einem Ende der Rotationsbewegung anspricht, kann die lokale Reaktion verändern. Die Rotation dort ist Null, also arbeitet das Paar nicht. Wenn eine Stütze einer vorgeschriebenen Bewegung unterzogen wird, hat die Reaktion, die sie in Position hält, eine Konjugatverschiebung und muss in die Arbeitsbilanz einbezogen werden. Die angewandte Last und die Arbeit der Stütze Reaktion leisten dann separate Beiträge.

Da die Struktur entladen beginnt, kann die Arbeit vom Ursprung der Last-Verlagerungskurve gemessen werden. Die anfänglichen Spannungen oder eine vorgeschriebene Temperaturänderung können einen anfänglichen Offset im Verhältnis zwischen den mechanischen Endlasten und der Gesamtbelastung bewirken. Der Ausgangszustand und der Anteil der Dehnung, der zur Formänderungsenergie beiträgt, müssen dann angegeben werden.
:::

## Reziprozitätssätze von Betti und Maxwell

::::teorema{#betti-maxwell titolo="Gegenseitige Arbeiten und Reziprozität"}
Zwei Lastsysteme, die mit $(1)$ und $(2)$ identifiziert werden, werden getrennt auf dieselbe lineare Struktur mit den gleichen Stützen aufgebracht. $Q_i^{(1)}$ sei die Kraft oder das Paar vom ersten System bei der Koordinaten $i$ und $d_i^{(2)}$ die Verschiebung, die dort durch das zweite System erzeugt wird. Für das **Betti-Theorem** gilt

$$
\sum_i Q_i^{(1)}d_i^{(2)}
=\sum_i Q_i^{(2)}d_i^{(1)}.
$$

Die Anwendung von Einheitenlasten getrennt an zwei Koordinaten ergibt **Maxwells Gegenseitigkeitssatz**. Die Verschiebung der ersten Koordinaten durch eine Einheitslast an der zweiten entspricht der Verschiebung der zweiten Koordinaten durch eine Einheitslast an der ersten. Die Gleichheit ist signiert und erfordert an jeder Koordinatenbeladung und -verlagerung.

:::dimostrazione
Wenn die beiden Systeme überlagert werden, enthält die Gesamtenergie einen Querbegriff. Der Biegebeitrag zu diesem Begriff in jedem Stab ist $\int\dfrac{M^{(1)}M^{(2)}}{EI}\,dx$. Durch virtuelle Arbeit gibt das erste System, das durch die Verschiebungen der zweiten wirkt, diesen Ausdruck zusammen mit allen axialen Beiträgen. Die Wechselbeziehung der Systeme lässt das Produkt der beiden Biegemomente unverändert. Das gleiche gilt für das Produkt der axialen Kräfte. Die beiden reziproken Werke sind also gleich.
:::
::::

:::esempio{titolo="Vertauschung zweier Querschnitte eines Zugstabs"}
In einem Stab axial in $A$, die Fachgruppen $B$ und $C$ sind $a$ und $b$ durch das Vermächtnis, mit $a<b$. Wenn eine Kraft $F$ bei $C$ wirkt, trägt Segment $AB$ Normalkraft $F$ und verlängert sich um $\dfrac{Fa}{EA}$. Dies ist die Verschiebung von $B$. Wenn dieselbe Kraft bei $B$ wirkt, trägt Segment $BC$ Null-Normalkraft und übersetzt mit $B$. Die Verschiebung von $C$ beträgt daher auch $\dfrac{Fa}{EA}$. Die Länge, die sich in beiden Berechnungen der Gegenseitigkeitsarbeit verformt, ist $a$.

::struttura{nodi="A,0,0;B,1,0;C,3,0" aste="A-B;B-C" vincoli="A,incastro,180" quote="A,B,a;A,C,b,1.35" titolo="Zwei Querschnitte zum Vergleich von Last und Verschiebung"}
:::

## Ableitungen der Energie und Hilfslasten

::::teorema{#castigliano titolo="Satz von Castigliano"}
Für eine stabile, linear elastische Struktur mit Einspannungen und ohne Anfangsstämme, drücken Sie die Zugenergie $U$ in Bezug auf die unabhängigen Lasten aus. Sein Ableitung in Bezug auf eine Kraft oder Paar $Q_i$ gibt die Konjugatverlagerung oder Rotation.

$$
d_i=\frac{\partial U}{\partial Q_i}.
$$

Für Biegen, Differenzierung der Energie unter dem integralen Zeichen

$$
d_i=\sum_e\int_0^{L_e}
\frac{M_e}{E_e I_e}\,\frac{\partial M_e}{\partial Q_i}\,dx.
$$

Bei einer Abwärtskraft gibt die Ableitung die Verschiebung nach unten positiv an. Für ein Kräftepaar gegen den Uhrzeigersinn ergibt es eine positive Rotation, die gegen den Uhrzeigersinn gemessen wird. Die positive Richtung wird so ermittelt, bevor die Momentenverläufe berechnet werden.

:::dimostrazione
Von Clapeyrons Theorem, $U=\dfrac12\sum_j Q_jd_j$. Da die Verschiebungen linear von den Lasten abhängen, schreiben Sie $d_j=\sum_k f_{jk}Q_k$, wo $f_{jk}$ der Flexibilitätskoeffizient ist. Die Unterscheidung des Produkts ergibt einen Begriff gleich $\dfrac12 d_i$. Die zweite Amtszeit ist $\dfrac12\sum_j Q_j f_{ji}$. Durch Gegenseitigkeit, $f_{ji}=f_{ij}$, also ist die zweite Amtszeit auch gleich $\dfrac12 d_i$. Die Summe ergibt $d_i$.
:::
::::

:::esempio{#carico-ausiliario titolo="Durchbiegung an einem Punkt ohne Einzelkraft"}
Auf einem Kragträger wirkt eine gleichmäßige Belastung $q$ direkt nach unten. Um die Spitze Durchbiegung zu finden, fügen Sie eine nach unten Hilfskraft $F$ an der Spitze. Das Biegemoment misst $x$ vom festen Ende aus

$$
M(x)=-\frac{q(L-x)^2}{2}-F(L-x).
$$

Die Ableitung von $M$ in Bezug auf $F$ ist $-(L-x)$. Die Energie zuerst differenzieren, dann $F=0$ einstellen, weil die tatsächliche Struktur nur die gleichmäßig verteilte Last trägt. Folgende

$$
v_B=\int_0^L\frac{q(L-x)^3}{2EI}\,dx
=\frac{qL^4}{8EI}.
$$

Das Ergebnis ist positiv in Richtung der Hilfskraft. Die Substitution von $F=0$ vor der Differenzierung würde die Abhängigkeit der Energie von der Last, die zur gewünschten Durchbiegung konjugiert, beseitigen.

::struttura{nodi="A,0,0;B,4,0" aste="A-B" vincoli="A,incastro,180" carichi="A,B,0.5,0.5,q" forze="B,0,-1.1,F" quote="A,B,L" titolo="Tatsächliche Gleichlast und Hilfskraft am freien Ende"}
:::

## Satz von Menabrea und statisch Unbestimmte

::::teorema{#menabrea titolo="Energiebedingung nach Menabrea"}
Lösen Sie redundante Beschränkungen in einer linear elastischen Struktur, um eine stabile, statisch bestimmte Primärstruktur zu erhalten. Die entsprechende unbekannte Reaktion $X_i$ an jeder freigesetzten Koordinateneinheit vorstellen. Wenn die freigegebenen Beschränkungen Nullverlagerungen vorschreiben, erfüllen die tatsächlichen Reaktionen die Anforderungen

$$
\frac{\partial U}{\partial X_i}=0.
$$

Dies ist die Kompatibilitätsbedingung in Richtung der Reaktion. Wird in dieser Richtung eine Verschiebung $\bar d_i$ vorgeschrieben, muss die Ableitung $\bar d_i$ mit dem Vorzeichen der freigesetzten Koordinaten gleichkommen.

:::dimostrazione
Auf der Primärstruktur sind die unbekannten Reaktionen unabhängig aufgetragene Lasten. Nach Castigliano's Theorem ist $\dfrac{\partial U}{\partial X_i}$ die Verschiebung an der Koordinaten, wo $X_i$ wirkt. Die tatsächliche Verschiebung muss dem durch die Stütze vorgeschriebenen Wert entsprechen. Bei Stützen ohne Besiedlung ist der stationäre Punkt ein Minimum, wenn unterschiedliche Reaktionskombinationen unabhängige Verformungsfelder erzeugen. In diesem Fall ist der quadratische Teil der Energie für jede nicht Null-Kombination dieser Reaktionen positiv.
:::
::::

:::esempio{titolo="Auflager eines abgestützten Kragträgers"}
Ein Kragträger der Spannweite $L$ ist in $B$ angebracht und unterliegt $q$ nach unten auf dem ganzen Licht. Entfernen Sie die Stütze und wenden Sie eine Reaktion nach oben $X$ bei $B$. Das Biegemoment ist $M=X(L-x)-\dfrac{q(L-x)^2}{2}$. Die Verschiebung konjugiert zu $X$ ist die Aufwärtsverdrängung bei $B$, die die Stütze Null sein muss. Daher

$$
0=\frac{1}{EI}\left(X\frac{L^3}{3}-q\frac{L^4}{8}\right),
\qquad
X=\frac{3qL}{8}.
$$

Die beiden Terme stellen zwei Verschiebungen dar. Die erste ist auf die unbekannte Reaktion zurückzuführen. Die zweite ist die Durchbiegung des unproppenen Auslegers unter der verteilten Last, mit dem gegenüberliegenden Zeichen. Ihre Summe muss verschwinden, was zeigt, dass die Kraftmethode und Differenzierung der Formänderungsenergie dieselbe Kompatibilitätsbedingung ausdrücken.

::struttura{nodi="A,0,0;B,4,0" aste="A-B" vincoli="A,incastro,180;B,carrello" carichi="A,B,0.52,0.52,q" quote="A,B,L" titolo="Reales System des am freien Ende abgestützten Kragträgers"}

::struttura{nodi="A,0,0;B,4,0" aste="A-B" vincoli="A,incastro,180" carichi="A,B,0.52,0.52,q" reazioni="B,0,0.95,X" quote="A,B,L" titolo="Grundsystem mit der als Unbekannte eingeführten Lagerkraft"}
:::

## Steifigkeit eines Balkens an seinen Enden

::::teorema{#rigidezza-rotazionale titolo="Endmomente infolge von Verdrehungen"}
$AB$ ein prismatischer Balken mit Steifigkeit $EI$ und Länge $L$ sein. Ohne verteilte oder konzentrierte Lasten zwischen den Enden, verschreiben Null vertikale Endverlagerungen und gegen den Uhrzeigersinn Enddrehungen $\varphi_A$ und $\varphi_B$. Die externen Paare $m_A$ und $m_B$, die an den Enden des isolierten Gliedes angebracht sind, sind beide positiv gegen den Uhrzeigersinn. Valgono

$$
\begin{aligned}
m_A&=\frac{EI}{L}(4\varphi_A+2\varphi_B),\\[6pt]
m_B&=\frac{EI}{L}(2\varphi_A+4\varphi_B).
\end{aligned}
$$

Der Koeffizient $\dfrac{4EI}{L}$ ist die Drehsteifigkeit eines Endes mit dem anderen Ende, das zurückgehalten wird. Der Koeffizient $\dfrac{2EI}{L}$ gibt das Moment an, das an das Ende der Einheit derselben Rotation übertragen wird.

:::dimostrazione
Ohne Lasten zwischen den Enden erzeugt das Gleichgewicht eine lineare Krümmungsverteilung, so dass $w(x)$ ein kubisches Polynom ist. Bei $r=\dfrac{x}{L}$ als dimensionsloser Position ist die kubische Befriedigung der vorgeschriebenen Endverlagerungen und -neigungen

$$
w(x)=L\big[\varphi_A(r-2r^2+r^3)+\varphi_B(-r^2+r^3)\big].
$$

Die äußeren Endmomente an den linken und rechten Enden haben gegenüberliegende Zeichenkonventionen im Verhältnis zum inneren Biegemoment. Die Integration nach Teilen der Variation der Formänderungsenergie gibt nämlich den Randbegriff $[EIw^{\prime\prime}\,\delta w^\prime]_0^L$. Daraus folgt, dass $m_A=-EIw^{\prime\prime}(0)$ und $m_B=EIw^{\prime\prime}(L)$. Die Substitution der zweiten Ableitung der Kubik gibt die beiden Beziehungen.
:::
::::

:::esempio{titolo="Verdrehung gegen den Uhrzeigersinn an nur einem Ende"}
Wenn $\varphi_A=\varphi$ vorgeschrieben und $\varphi_B$ zurückgehalten wird, sind die beiden externen Paare $\dfrac{4EI}{L}\varphi$ bzw. $\dfrac{2EI}{L}\varphi$. Die beiden Paare haben das gleiche Vorzeichen. Um ihre Summe auszugleichen, braucht man ein vertikales Kräftepaar an den Enden. Die Zeichen der äußeren Paare müssen von denen des inneren Momentenverlaufs genau innerhalb der Enden unterschieden werden.

:::

## Verschiebungen und Gelenke

:::definizione{#rotazione-corda titolo="Sehnendrehung"}
$w_A$ und $w_B$ bezeichnen die nach oben verlaufenden Querendverlagerungen. Die **Chord-Rotation** ist $\psi=\dfrac{w_B-w_A}{L}$. Bei kleinen Verschiebungen ist dies die Steigung der Linie, die die verschobenen Enden verbindet.

Um das Biegen zu isolieren, subtrahieren Sie die gerade Linie $w_A+\psi x$ von der abgelenkten Form. Diese Linie hat null Krümmung. Der Unterschied behält daher die Balkenkrümmung und hat an beiden Enden Nullverlagerung. Die Enddrehungen sind $\varphi_A-\psi$ und $\varphi_B-\psi$. Substitution in die Steifigkeitsbeziehung gibt

$$
\begin{aligned}
m_A&=\frac{EI}{L}(4\varphi_A+2\varphi_B-6\psi),\\[6pt]
m_B&=\frac{EI}{L}(2\varphi_A+4\varphi_B-6\psi).
\end{aligned}
$$

Wenn beide Enddrehungen $\psi$ gleich sind, wird der Balken einer unendlichen starren Körperbewegung unterzogen und die durch Verformung verursachten Paare verschwinden.
:::

:::esempio{#rigidezza-traslazionale titolo="Querverschiebung ohne Verdrehungen"}
Beide Drehungen bleiben ungültig und bei $B$ ist eine $\Delta$-Bewegung nach oben und $A$ fest. Die beiden externen Paare sind $-\dfrac{6EI\Delta}{L^2}$. Momente um $A$ zu nehmen, gibt der äußeren Querkraft bei $B$.

$$
F_BL+m_A+m_B=0,
\qquad
F_B=\frac{12EI\Delta}{L^3}.
$$

Die Kraft zeigt in Richtung der vorgeschriebenen Verschiebung. Das Verhältnis der Kraft zur Verschiebung ist die Quersteifigkeit mit zurückgehaltenen Rotationen. Für einen Frame wird diese Berechnung in den lokalen Koordinaten jedes einzelnen Stabs angewendet.

::struttura{nodi="A,0,0;B,4,0,-" aste="A-B" vincoli="A,incastro,180;B,incastro,0" quote="A,B,L" frecce="4,0,4,0.85,Δ" tratteggi="0,0 1,0.12 2,0.43 3,0.74 4,0.85" etichette="4.17,-0.13,B" titolo="Vorgegebene Verschiebung in B bei gesperrten Verdrehungen"}
:::

:::esempio{#rigidezza-cerniera titolo="Steifigkeit bei gelenkiger Lagerung des gegenüberliegenden Endes"}
Die Verschiebungen zurückhalten und Ende $B$ an einem Gelenk drehen lassen. Ohne Lasten zwischen den Enden, gibt der Zustand $m_B=0$

$$
2\varphi_A+4\varphi_B=0,
\qquad
\varphi_B=-\frac{\varphi_A}{2}.
$$

Die erste Beziehung, die wir erhalten, wird ersetzt $m_A=\dfrac{3EI}{L}\varphi_A$. Die Ermöglichung einer Rotation bei $B$ reduziert somit die bei $A$ beobachtete Rotationssteifigkeit. Der Wert $\dfrac{3EI}{L}$ gilt für eine vorgeschriebene Rotation mit behutsamer Verschiebung und keiner Last zwischen den Enden. Wird der Stab zwischen seinen Enden geladen, trägt die Last auch zu den Endmomenten bei.

::struttura{nodi="A,0,0;B,4,0" aste="A-B" vincoli="A,cerniera;B,carrello" quote="A,B,L" coppie="A,1,m_A" titolo="Vorgegebene Verdrehung in A und verschwindendes äußeres Moment in B"}
:::

## Knotengleichgewicht und Weggrößenverfahren

:::definizione{#metodo-spostamenti titolo="Kinematische Unbekannte und Stabkräfte"}
Bei der **Verlagerungsmethode** sind die Unbekannten die Rotationen und Verschiebungen der freien Gelenke. Die Stäbe, die in einem starren Gelenk zusammenkommen, teilen die Verschiebung und Rotation dieses Gelenks. Expressieren Sie die Endkräfte jedes Stabs in Bezug auf die unbekannten Bewegungen und dann gemeinsame Gleichgewicht auferlegen.

Für ein zwischen seinen Enden geladenes Stab berechnen Sie auch die äußeren Endkräfte und Momente, die benötigt werden, um sowohl Endübersetzungen als auch Rotationen Null zu halten. Durch Überlagerung werden diese fixen Ende-Aktionen zu den Beiträgen der eigentlichen gemeinsamen Bewegungen hinzugefügt. Die von den Stäben des Vereins ausgeübten Aktionen stehen im Gegensatz zu den Aktionen, die von der Gemeinschaft auf die einzelnen Stäbe ausgeübt werden. Die von allen Stäben geforderten Endpaare, die sich auf der gemeinsamen Summe an das Ehepaar trafen, wandten sich somit extern an diese Vereinigung.
:::


:::esempio{titolo="Einfluss einer Last im Feld"}
Eine Prismatische Kampanie von $L$ Länge wird von $q$ nach unten geladen. Um die Beiträge dieser Last zu den externen Endpaaren zu finden, halten Sie die vier Endgrade der Freiheit mit Biegen verbunden. Unter diesen Bedingungen ist die abgelenkte Form

$$
w(x)=-\frac{q}{24EI}x^2(L-x)^2.
$$

Das Polynom und seine erste Ableitung verschwinden an beiden Enden. Es erfüllt auch $EIw^{\prime\prime\prime\prime}=-q$, so dass es gehorcht der Balkengleichung mit einer nach unten verteilten Kraft. Die Endkrümmungen geben $m_A^{(0)}=\dfrac{qL^2}{12}$ und $m_B^{(0)}=-\dfrac{qL^2}{12}$. Diese Momente treten in die Gleichgewichtsgleichungen zusammen mit den Paaren aufgrund der tatsächlichen Rotationen ein. Die zwischen den Gelenken aufgebrachten Lasten können daher auch dann zu Gelenkdrehungen führen, wenn kein Paar direkt auf das Gelenk aufgetragen wird.
:::

:::esempio{#rigidezza-nodi titolo="Zwischenknoten eines Durchlaufträgers"}
Die weite Ende $A$ und $C$ eines zweispanigen Dauerstrahls sind fixiert. Zwischenstütze $B$ hält vertikale Verschiebung zurück, und die angrenzenden Enden der beiden Spannweiten rotieren zusammen. Ohne Lasten zwischen den Fugen und ein Paar $C_B$ bei $B$ aufgetragen, die externen Endmomente, die von den beiden Stäben benötigt werden, betragen $C_B$.

$$
\left(\frac{4EI_{AB}}{L_{AB}}
+\frac{4EI_{BC}}{L_{BC}}\right)\varphi_B=C_B.
$$

Der Stab mit größerer Rotationssteifigkeit nimmt den größeren Anteil des Paares, weil beide Stäbe die gleiche Rotation erfahren. Vergleichen Sie die Verhältnisse $\dfrac{EI_e}{L_e}$, da sowohl Biegesteifigkeit als auch Länge die Reaktion beeinflussen.

::struttura{nodi="A,0,0;B,3,0;C,6,0" aste="A-B;B-C" vincoli="A,incastro,180;B,carrello;C,incastro,0" quote="A,B,L_1;B,C,L_2" coppie="B,1,C_B" titolo="Durchlaufträger mit nur einer unbekannten Verdrehung"}
:::

:::esempio{titolo="Verschiebung eines Portalrahmens mit starrem Riegel"}
Betrachten Sie einen Portalrahmen mit zwei identischen Säulen der Höhe $H$, die am Sockel befestigt sind. Der Querbalken ist in seiner Ebene starr, und die Säulen werden axial nicht ausdehnbar angenommen. Die vertikalen Verschiebungen an der Spitze sind daher Null. Da der Querbalken starr ist, übersetzen beide oberen Fugen horizontal um die gleiche Menge $\Delta$ und haben eine Nullrotation. Jede Säule hat daher eine Quersteifigkeit $\dfrac{12EI}{H^3}$.

Bei einer Gesamt-Horizontalkraft $Q$ müssen die beiden Querkräfte an der Spitze $Q$ betragen. Daraus folgt, dass $\Delta=\dfrac{QH^3}{24EI}$. Wenn die Rigiditäten der Säule sich unterscheiden, bewerten Sie ihre Steifigkeitskoeffizienten separat, dann fügen Sie sie hinzu. Wenn der Querbalken eine endliche Biegesteifigkeit hat, sollten die oberen Gelenkdrehungen unter den Unbekannten enthalten und das Momentengleichgewicht an beiden Gelenken auferlegen.

::struttura{nodi="A,0,0;B,0,3;C,4,3;D,4,0" aste="A-B;B-C;C-D" vincoli="A,incastro;D,incastro" forze="C,0.9,0,Q" quote="A,B,H,-0.85" titolo="Portalrahmen mit zwei gleichen Stützen und Horizontallast am Kopf"}
:::


## Prüfung der Systemgleichungen

:::osservazione{titolo="Systemsteifigkeit und Arbeit bei vorgegebenen Bewegungen"}
Die zusammengesetzten Gelenkgleichungen können in Form $K\mathbf d=\mathbf f$ geschrieben werden. Der Vektor $\mathbf d$ enthält die freien Verschiebungskoordinaten, und $\mathbf f$ enthält die äquivalenten Kräfte und Paare an diesen Koordinaten, nachdem alle bekannten Beiträge auf die rechte Seite verschoben wurden. Die Matrix $K$ wird an jeder Verbindung durch Hinzufügen der Beiträge der angeschlossenen Stäbe zusammengebaut. Bei einer translationalen Koordinaten ist der diagonale Eintrag die Kraft, die erforderlich ist, um die Verschiebung der Einheit mit allen anderen Koordinaten zu verhängen. Für eine Rotationskoordinate ist es das für eine Einheitenrotation erforderliche Paar.

Der Wert einer vorgeschriebenen Koordinatenzahl trägt durch die Steifigkeitskoeffizienten zu den Gleichungen für die anderen Koordinaten bei. Dieser Beitrag wird auf die rechte Seite der freikoordinaten Gleichungen verschoben. Nach der Entdeckung der Verschiebungen gibt die Gleichung an der vorgeschriebenen Koordinaten die Kraft oder das Paar an, die erforderlich ist, um diese Verschiebung zu erhalten. Für eine Abstellunterstützung gibt dieses Verfahren die durch die Abstellwirkung ausgelösten Reaktionen auch ohne andere Belastungen.
:::

:::osservazione{titolo="Prüfung von Verträglichkeit und Gleichgewicht"}
Bei einem starren Gelenk müssen die abgelenkten Formen aller angeschlossenen Glieder dieselbe Gelenkdrehung aufweisen. Kompatibilität überprüfen, indem die Verschiebungen, die tatsächlich jedem Stab-Ende zugeordnet werden, überprüft werden. Dann überprüfen Sie das Gleichgewicht, indem Sie die externe Gelenklast zu allen Stabaktionen auf dem Gelenk hinzufügen. Die Reaktionen können auch gegen das Gesamtgleichgewicht überprüft werden, da die Interaktionskräfte und Paare zwischen den Stäben paarweise absagen.

Einheiten unterscheiden Steifigkeitskoeffizienten, die Verschiebungen von jenen multiplizieren, die Rotationen multiplizieren. $\dfrac{12EI}{L^3}$ hat zum Beispiel Einheiten von $\mathrm{kN/m}$ und gibt eine Kraft, wenn sie mit einer Verschiebung in Metern multipliziert wird. Der Koeffizient $\dfrac{4EI}{L}$ hat Einheiten von $\mathrm{kN\,m}$ pro Radiant und gibt ein Paar an, wenn es mit einer Rotation multipliziert wird. Wenn vorgeschriebene Verschiebungen in Millimetern und Steifigkeiten auf Meter basieren, konvertieren Sie die Verschiebungen vor dem Multiplizieren. Dies vermeidet, einem Stab eine Kraft zuzuweisen, die tausendmal größer ist als die Kraft, die seiner tatsächlichen Verschiebung entspricht.
:::
