---
titolo: "Statisch unbestimmte Tragwerke und virtuelle Arbeit"
sommario: "Kraftgrößenverfahren für einfach und zweifach statisch unbestimmte elastische Balken mit Auflagersetzungen und thermischen Dehnungen."
---

## Gleichgewicht und Verträglichkeit

:::definizione{#schema-primario titolo="Statisch bestimmtes Grundsystem"}
Ein Tragwerk ist **statisch unbestimmt**, wenn es stabil ist und die Gleichgewichtsbedingungen mehrere Lösungen für die Auflagerreaktionen zulassen. Die Anzahl der unabhängigen Reaktionen, die sich aus dem Gleichgewicht allein nicht bestimmen lassen, ist der Grad der statischen Unbestimmtheit. Beim **Kraftgrößenverfahren** wählt man ebenso viele sogenannte statisch Unbestimmte und löst die zugehörigen kinematischen Bindungen. Das verbleibende System muss statisch bestimmt und stabil sein. Es heißt statisch bestimmtes Grundsystem.

::struttura{nodi="A,0,0;B,6,0" aste="A-B" vincoli="A,incastro,180;B,carrello" carichi="A,B,0.72,0.72,q" quote="A,B,L" titolo="In A eingespannter und in B aufliegender Balken"}

Der gezeigte Balken hat eine Einspannung bei $A$ und eine vertikale Stütze bei $B$. Die Einspannung hält zwei Verschiebungen und eine Rotation zurück. Das Auflager bei $B$ liefert eine zusätzliche vertikale Reaktion. Es gibt drei unabhängige Gleichgewichtsgleichungen in der Ebene, so dass eine der vier Reaktionen unbestimmt bleibt. Ein mögliches Redundant ist die Reaktion $X=R_B$, die als positiv nach oben genommen wird. Das Entfernen der Stütze hinterlässt einen bei $A$ fixierten Ausleger, der eine stabile Primärstruktur ist.

::struttura{nodi="A,0,0;B,6,0" aste="A-B" vincoli="A,incastro,180" carichi="A,B,0.72,0.72,q" reazioni="B,0,1.05,X" quote="A,B,L" titolo="Statisch bestimmtes Grundsystem mit der statisch unbestimmten Kraftgröße X"}

Die Momentreaktion an der Einspannung ist ein weiterer möglicher redundant. In diesem Fall wird die Rotation bei $A$ freigegeben, während beide Verschiebungen zurückhaltend bleiben. Die primäre Struktur ist ein Balken, der einfach an beiden Enden unterstützt wird. Das unbekannte Paar wird im Querschnitt $A$ angewendet, und die Rotation muss Null sein. Beide Optionen geben die gleiche elastische Reaktion, weil beide die ursprünglichen Beschränkungen wiederherstellen.
:::

:::attenzione{titolo="Stabilität des gelösten Systems"}
Zählen von Reaktionen hilft, mögliche Freisetzungen zu identifizieren. Ihre Anordnung muss separat überprüft werden. Wird in diesem Beispiel nur die horizontale Rückhalteeinrichtung am festen Ende freigegeben, so können die übrigen Stützen den gesamten Träger horizontal als starrer Körper übersetzen. Das Tragwerk hat noch drei Reaktionen, ist aber instabil und kann nicht als primäre Struktur für eine beliebige horizontale Last dienen.
:::

:::osservazione{titolo="Lösen innerer Bindungen und Relativkoordinaten"}
Eine Freigabe kann innen sein. Zum Beispiel lässt das Einlegen eines Gelenks an einem kontinuierlichen Gelenk die angrenzenden Querschnitte relativ zueinander rotieren. Wenn die Gelenkstruktur stabil ist, stellt die Anwendung gleicher und gegenüberliegender Paare die Rotationskontinuität wieder her. Die Verschiebungskoordinate, die zu diesen Paaren konjugiert, ist der Unterschied zwischen den beiden Rotationen. Tatsächlich, wenn die Paare $X$ und $-X$ und die gegen den Uhrzeigersinn Drehungen sind $\varphi_1$ und $\varphi_2$, ihre Arbeit ist $X(\varphi_1-\varphi_2)$. Am Dauergelenk ist die Kompatibilitätsbedingung daher $\varphi_1-\varphi_2=0$.

Das gleiche gilt, wenn eine relative Verschiebung bei einer internen Verbindung freigegeben wird. Die unbekannte Kraft wirkt in entgegengesetzte Richtungen auf die beiden Teile, und die Kompatibilitätsgleichung beinhaltet den Unterschied zwischen ihren Verschiebungen in der Kraftrichtung. Die Unbekannten und ihre positiven Richtungen können somit getrennt gewählt werden, während jede Kraft mit ihrer Konjugatverschiebung gepaart bleibt.
:::

:::esempio{titolo="Zwischenauflager einer Mehrfeldbrücke"}
Die historische Tacoma-Brücke verfügt über Stahlbetonbalken, die über mehrere Spannweiten kontinuierlich sind. Für einen kontinuierlichen Balken ergibt das Gesamtgleichgewicht weniger Gleichungen als es unbekannte vertikale Reaktionen gibt. An jeder entfernten Stütze wird eine Verschiebungsbedingung hinzugefügt, um die primäre Struktur zu bilden.

<figure class="grafico foto-tecnica"><img src="/immagini/scienza-delle-costruzioni/ponte-continuo.webp" alt="Fotografia d’archivio del pilastro e del sottoponte del North Twenty-First Street Bridge" width="828" height="1024" loading="lazy" decoding="async"><figcaption>Appoggi intermedi di un ponte a più campate. Foto ridimensionata di <a href="https://commons.wikimedia.org/wiki/File:DETAIL_VIEW_OF_SOUTHEAST_COLUMN%2C_LOOKING_NORTHEAST_-_North_Twenty-First_Street_Bridge%2C_North_Twenty-first_Street_spanning_Buckley_Gulch%2C_Tacoma%2C_Pierce_County%2C_WA_HAER_WASH%2C27-TACO%2C10-11.tif">Historic American Engineering Record</a>, <a href="https://creativecommons.org/publicdomain/mark/1.0/">pubblico dominio</a>.</figcaption></figure>
:::

## Virtuelle Arbeit und Einheitslast

::::teorema{#lavori-virtuali titolo="Verfahren der Einheitskraft und des Einheitsmoments"}
Betrachten Sie eine Struktur aus linear elastischen Balken mit kleinen Verschiebungen und Einspannungen, und nehmen Sie an, dass es sich in Biege-und unter Axiallast verformt. Wir suchen eine Verschiebung oder Rotation in einer bestimmten Richtung. Die tatsächlichen inneren Aktionen sind das Biegemoment $M$ und die Normalkraft $N$. Baue ein zweites System im Gleichgewicht auf derselben Struktur, indem du eine Einheitskraft in Richtung der gewünschten Verschiebung oder ein Einheitspaar in Richtung der gewünschten Rotation aufwendest. $m$ und $n$ bezeichnen die virtuellen internen Aktionen pro Einheit der angewendeten Last. Der signierte Wert der gewünschten Verschiebungskoordinate ist

$$
\delta=\sum_{\text{Stäbe}}\int
\left(\frac{Mm}{EI}+\frac{Nn}{EA}\right)\mathrm dx.
$$

:::dimostrazione
Das Prinzip der virtuellen Arbeit gleicht die externe Arbeit der virtuellen Lasten durch die tatsächlichen Verschiebungen zu ihrer internen Arbeit durch die tatsächlichen Belastungen. Die virtuellen Reaktionen funktionieren nicht, weil sich die eigentlichen Auflager nicht bewegen. Die externe Arbeit pro virtueller Einheit Last entspricht somit der gesuchten einzelnen Verschiebungskoordinate. Das interne Werk enthält das Produkt aus virtuellem Moment und elastischer Krümmung $\dfrac{M}{EI}$, mit konstanten Zeichen und das Produkt aus virtueller Normalkraft und elastischer Axialspannung $\dfrac{N}{EA}$. Über alle Stäbe summieren gibt die angegebene Identität.
:::

Das virtuelle System trägt keine der tatsächlichen Lasten. Die Belastungen in der Arbeit Integral gehören immer noch zum tatsächlichen System. Die Biegesteifigkeit $EI$ kann von Segment zu Segment variieren. In diesem Fall wird jedes Segment mit seiner eigenen Steifigkeit integriert. Enthält das Modell Scher- oder Torsionsverformung, so umfasst die interne Arbeit auch die entsprechenden Produkte virtueller interner Aktionen und tatsächlicher Belastungen.
::::

:::esempio{titolo="Kraft innerhalb der Spannweite und Durchbiegung an der Spitze"}
Ein Kragträger der Länge $L$ bringt eine Kraft $P$ nach unten in der Entfernung $a$ von der Inkastro. Das virtuelle System hat eine Abwärts-Einheitskraft an der Spitze, weil die erforderliche Auslenkung $v_B$ als positiv nach unten genommen wird.

::struttura{nodi="A,0,0;C,2,0;B,5,0" aste="A-B" vincoli="A,incastro,180" forze="C,0,-1.0,P" quote="A,C,a;C,B,L − a" titolo="Reales System mit Kraft P im Punkt C"}

::struttura{nodi="A,0,0;C,2,0;B,5,0" aste="A-B" vincoli="A,incastro,180" forze="B,0,-1.0,1" quote="A,C,a;C,B,L − a" titolo="Virtuelles System mit nach unten gerichteter Einheitskraft in B"}

Der tatsächliche Moment ist $-P(a-x)$ zwischen dem festen Ende und der Last und Null zwischen der Last und der Spitze. Der virtuelle Moment ist $-(L-x)$ im ganzen Freischwinger. Das Segment jenseits der Last trägt keine internen Arbeiten, weil $M=0$ dort. mit konstantem $EI$,

$$
v_B=\frac{P}{EI}\int_0^a(a-x)(L-x)\,\mathrm dx
=\frac{Pa^2(3L-a)}{6EI}.
$$

Das Produkt der Momente ist positiv gegenüber dem Segment, das zum Integral beiträgt. Die Verschiebung ist daher positiv in Richtung der virtuellen Last. Für $P=18\,\mathrm{kN}$, $a=2\,\mathrm m$, $L=5\,\mathrm m$ und $EI=12\,000\,\mathrm{kN\,m^2}$ ergibt sich $13\,\mathrm{mm}$. Wenn die virtuelle Aktion ein top-to-to-to-date-Paar wäre, würde die Berechnung stattdessen eine Drehung mit dem Anti-Zeitzeichen geben.
:::

:::esempio{titolo="Ermittlung einer Verdrehung mit einem Einheitsmoment"}
Lassen Sie einen Ausleger von Spannweite $L$ eine gleichmäßige Abwärtsbelastung $q$ tragen und finden Sie die Spitzendrehung, wobei die Gegendrehung gegen den Uhrzeigersinn positiv ist. Ein top-to-doppeltes, top-online-Konsolidiertes Uhrenpaar produziert das konstante virtuelle Diagramm $m=1$. Der eigentliche Moment ist $-\dfrac q2(L-x)^2$. Daher

$$
\varphi_B=\int_0^L\frac{M}{EI}\,\mathrm dx=-\frac{qL^3}{6EI}
$$

für konstante Biegesteifigkeit. Das negative Vorzeichen zeigt im Uhrzeigersinn die Rotation an. Für $q=9\,\mathrm{kN/m}$, $L=4\,\mathrm m$ und $EI=8\,000\,\mathrm{kN\,m^2}$ wird $-0{,}012\,\mathrm{rad}$ erreicht. Die elastische Kurve gibt das gleiche Vorzeichen, weil die Abwärtsverformung vom festen Ende zur Spitze steigt. Bei der in diesem Kurs verwendeten Konvention ist die Gegendrehung gegen den Uhrzeigersinn $-v'$.

Für einen Zugstab mit zwei Segmenten in Serie kann an der Spitze eine axiale Einheitskraft aufgebracht werden. Die virtuelle Normalkraft ist eine in jedem Segment, und der Biegebeitrag ist Null. Die Formel gibt die Summe der axialen Dehnungen an, wobei die Steifigkeit jedes Segments verwendet wird.
:::

## Eine statisch Unbestimmte

::::teorema{#metodo-forze titolo="Verträglichkeitsgleichung bei einer statisch unbestimmten Größe"}
Betrachten wir eine linear elastische Struktur mit einem Grad statischer Unbestimmtheit. Wählen Sie eine positive Richtung für die redundante Kraft oder das Paar $X$ auf der Primärstruktur. Die durch die freigegebene Rückhalteeinrichtung vorgeschriebene Verschiebungskoordinate in derselben Richtung messen. $\delta_0$ sei die Verschiebungskoordinate unter den äußeren Lasten und $f_{11}$ ihr Wert unter einer in der positiven Richtung von $X$ wirkenden Einheitslast. Wenn die ursprüngliche Rückhalteeinrichtung den Wert $\Delta$ vorschreibt, ist die Kompatibilität erforderlich

$$
\delta_0+f_{11}X=\Delta,
\qquad
X=\frac{\Delta-\delta_0}{f_{11}}.
$$

:::dimostrazione
Durch Linearität ist die Verschiebung durch $X$ $X$ mal so hoch wie die Verschiebung durch die Einheitslast. Die Gesamtverschiebung beträgt daher $\delta_0+Xf_{11}$. Die ursprüngliche Rückhalteeinrichtung erlaubt nur den Wert $\Delta$, den die Kompatibilitätsgleichung aufschreibt. Für eine Balkendeformung in Biege- und Axialverlängerung ergibt die virtuelle Arbeit auf dasselbe Einheitslastsystem $f_{11}=\int\bigl(\dfrac{m^2}{EI}+\dfrac{n^2}{EA}\bigr)\,\mathrm dx$, die über alle Stäbe summiert wird. Der Koeffizient ist positiv, wenn die Einheitslast im Modell Verformung erzeugt.
:::

Die Verschiebungsflexibilität pro Krafteinheit wird im $\mathrm{m/kN}$ gemessen. Mehr Flexibilität bedeutet, dass eine kleinere Kraft dieselbe Verschiebungskorrektur erzeugt. Sobald $X$ bekannt ist, folgen alle Reaktionen und internen Aktionen, indem die Effekte von $X$ zu denen der angewendeten Lasten hinzugefügt werden.
::::

:::esempio{titolo="Stützenreaktion bei Gleichlast"}
Entfernen Sie die Spitze Auflager und nehmen $X$ als positiv nach oben. Das eigentliche Momentenverlauf für den Ausleger ist $M_0(x)=-\dfrac q2(L-x)^2$, wobei $q$ die gleichmäßige Abwärtslast ist. Das Momentenverlauf für die Kraft der Aufwärtseinheit ist $m_1(x)=L-x$.

::struttura{nodi="A,0,0;B,6,0" aste="A-B" vincoli="A,incastro,180" diagramma="0,0,6,0,-(6-s)^2/2" verso=-1 numeri=0 segni=1 titolo="Reales Biegemoment des Kragträgers unter Gleichlast mit Zug in den oberen Fasern"}

::struttura{nodi="A,0,0;B,6,0" aste="A-B" vincoli="A,incastro,180" reazioni="B,0,1.05,1" diagramma="0,0,6,0,6-s" verso=-1 numeri=0 segni=1 titolo="Biegemoment des Kragträgers unter der nach oben gerichteten Einheitskraft"}

Die aktuellen und die Aggregat-Last- Momentendiagramme haben entgegengesetzte Vorzeichen. $\delta_0$ ist also negativ, was bedeutet, dass die Spitze nach unten bewegt. Für konstante $EI$ ergibt sich

$$
\begin{aligned}
\delta_0&=-\frac{q}{2EI}\int_0^L (L-x)^3\,\mathrm dx
=-\frac{qL^4}{8EI},\\[5pt]
f_{11}&=\frac1{EI}\int_0^L (L-x)^2\,\mathrm dx
=\frac{L^3}{3EI}.
\end{aligned}
$$

Für einen stationären Stützen $\Delta=0$, also $R_B=\dfrac{3qL}{8}$. Wenn $L=6\,\mathrm m$ und $q=8\,\mathrm{kN/m}$, ist das Ergebnis $R_B=18\,\mathrm{kN}$. Die Steifigkeit storniert, weil es in jedem Segment und in beiden Lastfällen gleich ist. Wenn die Steifigkeit entlang des Balkens variiert, muss jedes Segment getrennt integriert werden.
:::

:::esempio{titolo="Kragträger mit unterschiedlicher Steifigkeit in zwei Abschnitten"}
Entfernen Sie die Stütze aus dem Ausleger und betrachten Sie eine gleichmäßige Belastung der Intensität $q$. Die Steifigkeit ist $K$ in der Hälfte des festen Endes und $\dfrac K2$ in der Hälfte des nächsten die Spitze. Das Gleichgewicht bestimmt die Momentenverläufe der Primärstruktur, so dass sie die gleichen sind wie für einen einheitlichen Ausleger. In beiden Integralen trägt die flexiblere Hälfte jedoch das Doppelte des Gewichts. $w=L-x$ als Abstand von der Spitze ergibt

$$
\begin{aligned}
f_{11}
&=\frac1K\left(2\int_0^{\frac L2}w^2\,\mathrm dw+\int_{\frac L2}^L w^2\,\mathrm dw\right)
=\frac{3L^3}{8K},\\[4pt]
\delta_0
&=-\frac{q}{2K}\left(2\int_0^{\frac L2}w^3\,\mathrm dw+\int_{\frac L2}^L w^3\,\mathrm dw\right)
=-\frac{17qL^4}{128K}.
\end{aligned}
$$

Die Reaktion an der stationären Stütze beträgt daher $\dfrac{17qL}{48}$, verglichen mit $\dfrac{3qL}{8}=\dfrac{18qL}{48}$ für eine gleichmäßige Steifigkeit. Die beiden Integrale erklären den Unterschied. Der Lastbegriff wird mit $w^3$ gewichtet und der Flexibilitätsbegriff mit $w^2$. Die flexiblere Hälfte, nahe der Spitze, trägt relativ mehr zum Nenner bei. Die Reaktion, die erforderlich ist, um die Durchbiegung auf null zu bringen, nimmt daher ab.
:::

## Zwei statisch Unbestimmte und Nachgiebigkeitsmatrix

:::teorema{#due-ridondanze titolo="Verträglichkeit bei zwei statisch unbestimmten Größen"}
$X_1$ und $X_2$ sind die Lasten auf die primäre Struktur, die die beiden freigegebenen Beschränkungen wiederherzustellen. $f_{ij}$ bezeichnen Verschiebungskoordinate $i$, die durch die Einheitslast $j$ erzeugt wird. Für jede Freigabe gibt es eine Kompatibilitätsgleichung:

$$
\begin{cases}
f_{11}X_1+f_{12}X_2=\Delta_1-\delta_{01},\\
f_{21}X_1+f_{22}X_2=\Delta_2-\delta_{02}.
\end{cases}
$$

Für das Biegen allein ist $f_{ij}$ das Integral von $\dfrac{m_i m_j}{EI}$, das über alle Stäbe summiert wird. Die Vertauschung der beiden Faktoren des Produkts lässt seinen Wert unverändert, so $f_{12}=f_{21}$. Der außerdiagonale Begriff beschreibt, wie eine Kraft die Verschiebungskoordinate beeinflusst, die sich mit der anderen Kraft konjugiert. Die beiden Gleichungen müssen daher gleichzeitig gelöst werden.

Für jedes Paar von realen Werten $a_1,a_2$ entspricht die quadratische Form der Matrix dem Integral von $\dfrac{(a_1m_1+a_2m_2)^2}{EI}$. Dieser Wert ist für jedes ungleich Null-Paar positiv, wenn die Einheitslastmomentdiagramme im Verformungsmodell linear unabhängig sind. Die Matrix ist dann invertibel. Wurde eine notwendige Verformung vernachlässigt, wie z.B. eine axiale Dehnung einer als Stütze wirkenden Zugband, sollte das Modell vor der Lösung des Systems überdacht werden.
:::

:::esempio{titolo="Zwei vertikale Auflager am selben Kragträger"}
Ein langes Balken $6\,\mathrm m$ ist in $A$ eingeklemmt und in $B$ und $C$, $3\,\mathrm m$ und $6\,\mathrm m$ von $A$ gestützt. Die Unbekannten sind die beiden vertikalen Reaktionen, die als positiv nach oben genommen werden. Die Freigabe der Stützen hinterlässt einen Ausleger. Das Maß-Last- Momentendiagramm für $B$ ist $3-x$ auf Segment $AB$ und verschwindet auf $BC$. Das Maß-Last- Momentendiagramm für $C$ ist $6-x$ über die gesamte Spannweite.

::struttura{nodi="A,0,0;B,3,0;C,6,0" aste="A-B;B-C" vincoli="A,incastro,180;B,carrello;C,carrello" carichi="A,C,0.7,0.7,q" quote="A,B,3 m;B,C,3 m" titolo="Balken mit zwei statisch überzähligen vertikalen Lagerbindungen"}

Bei Entfernungen in Metern und konstanten $EI$ folgen die mit $EI$ multiplizierten Koeffizienten durch die Integration der Produkte der Momentenverläufe. Zum Beispiel, $EI f_{BC}=\int_0^3(3-x)(6-x)\,\mathrm dx=\dfrac{45}{2}\,\mathrm{m^3}$. Die gleichmäßig verteilte Last von $14\,\mathrm{kN/m}$ macht $\delta_{0B}$ und $\delta_{0C}$ negativ. Bei Reaktionen in Kilonewtonen ist das numerische System

$$
\begin{cases}
9R_B+22{,}5R_C=803{,}25,\\
22{,}5R_B+72R_C=2\,268.
\end{cases}
$$

Es wird $R_B=48\,\mathrm{kN}$ und $R_C=16{,}5\,\mathrm{kN}$. Für vertikales Gleichgewicht ist die Reaktion von $A$ $84-48-16{,}5=19{,}5\,\mathrm{kN}$ wert. Die mittlere Reaktion ist größer als die Reaktion der Spitze, obwohl die Spitze eine größere direkte Flexibilität hat. Jede Reaktion hängt auch von der Wechselwirkung zwischen den beiden Verschiebungskoordinaten ab.
:::

:::esempio{titolo="Freigabe der Verdrehungen beider Einspannungen"}
Ein prismatischer Balken unter gleichmäßiger Belastung ist an den beiden Enden festgebunden. Im Biegemodell werden die Enddrehungen freigegeben, während die vertikalen Verschiebungen zurückgehalten bleiben. Auf dem resultierenden einfach gestützten Balken ist der Moment aufgrund der Last $\dfrac q2 x(L-x)$. Durch Symmetrie sind die inneren Biegemomente an den beiden Enden gleich. Bemerken Sie ihren gemeinsamen Wert bis $M_e$. Die gleichen und gegenüberliegenden externen Paare fügen dann einen konstanten Beitrag $M_e$ zum Moment-Diagramm hinzu.

::struttura{nodi="A,0,0;B,6,0" aste="A-B" vincoli="A,cerniera;B,carrello" carichi="A,B,0.7,0.7,q" coppie="A,1,X_A;B,-1,X_B" quote="A,B,L" titolo="Biegesystem mit freigegebenen Verdrehungen an beiden Enden"}

Beide Endrotationen müssen in der ursprünglichen Struktur verschwinden, so dass auch ihr Unterschied verschwinden muss. Dieser Unterschied ist das Integral von $\dfrac{M}{EI}$ entlang des Balkens. Für konstante Steifigkeit, $\dfrac{qL^3}{12}+M_eL=0$, was $M_e=-\dfrac{qL^2}{12}$ ergibt. Die Bedingung für den Unterschied genügt hier, weil Symmetrie die beiden Enddrehungen gleich und entgegengesetzt macht. Für asymmetrische Belastung werden die beiden Bedingungen getrennt vorgeschrieben.
:::

## Vorgegebene Auflagersetzungen

:::osservazione{#cedimenti titolo="Vom Lager vorgegebener Wert"}
Ein zugewiesener Ausfall ist eine bekannte Verschiebung des gebundenen Punktes. Wenn diese Auflager freigegeben wird, muss die entsprechende Verschiebungskoordinate der Struktur dem vorgeschriebenen Wert entsprechen. Wenn die Reaktion positiv nach oben ist und das Auflager um $s$ nach unten bewegt, dann $\Delta=-s$. Bei einer Rotationseinstellung wird die positive Richtung des Drehmoments mit der der eingestellten Drehung verglichen.

::struttura{nodi="A,0,0;B,4,0" aste="A-B" vincoli="A,incastro,180;B,carrello" carichi="A,B,0.58,0.58,q" tratteggi="0,0 1,-0.02 2,-0.08 3,-0.17 4,-0.25" frecce="4.65,0.03,4.65,-0.32,s" quote="A,B,L" titolo="Vorgegebene Senkung des Endlagers, in der Skizze überhöht dargestellt"}

Für einen schrägen Ausleger unter einer gleichmäßig verteilten Last ergibt sich $R_B=\dfrac{3qL}{8}-\dfrac{3EI}{L^3}s$. Die Laufzeit aufgrund der Abrechnung ist negativ. Die Senkung des Auflagers bringt es näher an die Position, die die Spitze auf dem unpropled Kragträger erreichen würde. Wenn die berechnete Reaktion die Richtung umkehrt, verliert eine einseitige Auflager den Kontakt, und die Analyse muss die Struktur mit dieser Auflager losgelöst verwenden. Eine bilaterale Bindung kann in beiden Versen eine Kraft ausüben.
:::

:::esempio{titolo="Relative Setzung bezüglich der Sehne"}
Betrachten Sie einen kontinuierlichen Balken auf drei einfachen Stützen. Mit dem entfernten mittleren Stützen, können die Endstützen um verschiedene Beträge abstellen. Ohne Lasten bringt eine kleine starre Körperdrehung den einfach gestützten Balken auf den Gurt, der die neuen Endpositionen verbindet. Die Besiedlung, die in der ursprünglichen Struktur eine Biegung auslöst, ist daher die Besiedlung der mittleren Stütze im Verhältnis zu diesem Gurt.

Wenn sich die Enden beispielsweise um $2\,\mathrm{mm}$ und $6\,\mathrm{mm}$ bewegen und die Spannweiten gleich sind, bewegt sich der Mittelpunkt des Gurts um $4\,\mathrm{mm}$. Eine gleiche Abwärtsverlagerung der mittleren Stütze gibt eine kompatible Konfiguration ohne Reaktionen aufgrund von Siedlung. Wenn sich die mittlere Stütze um $5\,\mathrm{mm}$ nach unten bewegt, muss der Balken einen zusätzlichen Millimeter relativ zum Gurt in der Mitte ablenken.
:::

:::osservazione{titolo="Setzungen bei der Arbeit virtueller Auflagerreaktionen"}
Wenn das virtuelle System die Abscheider unterstützt, können seine Reaktionen durch die tatsächlichen Stützverlagerungen funktionieren. Mit nach oben positiver, eine vertikale virtuelle Reaktion $R^\ast$ an einer Auflager, die um $s$ nach unten bewegt trägt $-R^\ast s$ zu der externen Arbeit. Dieser Beitrag ist bekannt, weil sowohl die virtuelle Reaktion als auch die Siedlung bekannt sind.

Bei der Kraftmethode wird die redundante Zurückhaltung freigesetzt, so dass es keine virtuelle Lagerreaktion bei dieser Zurückhaltung gibt. Seine Besiedlung erscheint auf der rechten Seite als vorgeschriebener Wert $\Delta$. Jede in der Primärstruktur verbleibende Besiedlung trägt stattdessen zur anfänglichen Verschiebung $\delta_0$ bei. Die beiden Möglichkeiten des virtuellen Systems geben somit die gleiche Verschiebung Beziehung.
:::

## Temperatur und behinderte Längenausdehnung

:::esempio{#temperatura titolo="An den Enden axial gehaltener Stab"}
Eine einheitliche Temperaturerhöhung $\Delta T$ erzeugt im freien Stab eine axiale Verformung $\varepsilon_T=\alpha\Delta T$, wobei $\alpha$ der Ausdehnungskoeffizient ist. Bleibt der Abstand zwischen den Enden fest, muss die elastische Dehnung die thermische Dehnung ausgleichen. Für ein einheitliches Stab des Querschnittsbereichs $A$ und Young's Modul $E$ ist die Gesamtdehnung

$$
\Delta L=\frac{NL}{EA}+\alpha\Delta T L.
$$

::struttura{nodi="A,0,0;B,5,0" aste="A-B" vincoli="A,incastro,180;B,incastro,0" quote="A,B,L" etichette="2.5,0.55,ΔT uniforme" titolo="Gleichmäßig erwärmter Stab mit axial festgehaltenen Enden"}

Durch die Einführung von $\Delta L=0$ erhalten Sie $N=-EA\alpha\Delta T$. Für die Heizung zeigt das Zeichen Druck an. Zum Kühlen zeigt es Spannung an. Die Länge storniert, weil beide Dehnungen proportional zu $L$ sind. Dieses Ergebnis beschreibt die gerade Konfiguration. Für eine Schlankestange kann es notwendig sein, die Stabilität zu untersuchen.

Wenn zwei aufeinander folgende Segmente unterschiedliche Starrheiten und thermische Ausdehnungen aufweisen und keine Kraft am Gelenk aufgebracht wird, ist die Normalkraft $N$ in beiden Segmenten gleich. Ihre Dehnungen werden mit der Steifigkeit und Temperatur jedes Segments addiert:

$$
N\left(\frac{L_1}{EA_1}+\frac{L_2}{EA_2}\right)
+\alpha_1\Delta T_1 L_1+\alpha_2\Delta T_2 L_2=0.
$$

Das Gelenk kann sich auch dann bewegen, wenn die Enden der Stange fixiert sind. Die Bedingung erfordert, dass die Summe der Dehnungen verschwindet, so dass ein Segment verlängert werden kann, während das andere um den gleichen Betrag verkürzt.
:::

## Thermische Krümmung und Ergebniskontrolle

:::definizione{#curvatura-termica titolo="Freie Krümmung infolge eines Temperaturgradienten"}
Wenn die Temperatur durch die Tiefe variiert, haben verschiedene Balkenfasern unterschiedliche freie thermische Stämme. Für ein homogenes Material mit linearer Temperaturänderung durch die Tiefe ist die thermische Dehnung eine lineare Funktion der Durchtiefe und eine Konstante. Ein freier Abschnitt kann sich dann auf den Schwerpunkt erstrecken und sich entlang des Balkens drehen. Die freie Krümmung durch $\kappa_T$, definiert als $v_T''$, mit $v_T$ positiven Abwärts. Wenn ein Biegemoment vorhanden ist,

$$
v''=-\frac{M}{EI}+\kappa_T.
$$

Für einen Freischwinger mit stationärem Festende und konstantem $\kappa_T$ genügt die freie Lösung $v_T(0)=v_T'(0)=0$. Zweifach Integrieren ergibt $v_T(L)=\dfrac{\kappa_T L^2}{2}$. Wird an der Spitze ein stationärer Stütze zugesetzt, muss eine Aufwärtsreaktion die positive Wärmeverformung absetzen. Mit $L=5\,\mathrm m$, $EI=10\,000\,\mathrm{kN\,m^2}$ und $\kappa_T=2\cdot10^{-3}\,\mathrm{m^{-1}}$ würde sich die freie Spitze um $25\,\mathrm{mm}$ nach unten bewegen und die erforderliche Reaktion ist $6\,\mathrm{kN}$.

Bei einer Berechnung mit virtuellen Arbeiten wird der Beitrag der ersten Verformungen hinzugefügt. Mit der in diesem Kapitel verwendeten Zeichenkonvention ist der thermische Begriff $\int(n\varepsilon_T-m\kappa_T)\,\mathrm dx$. Das Minuszeichen folgt der Definition $v_T''=\kappa_T$, da das positive Biegemoment zu Krümmung $-v''$ konjugiert. Alternativ kann die thermische Verschiebung der Primärstruktur durch direkte Integration der freien Stämme gefunden werden.
:::

:::osservazione{titolo="Von der Temperaturdifferenz zur Krümmung"}
Mit der $y$ Achse nach oben zeigt, ist die freie Längsspannung in Höhe $y$ $\alpha\Delta T(y)$. Der Unterschied zwischen der oberen und der unteren Scheibe ist $\alpha(\Delta T_{\mathrm{sup}}-\Delta T_{\mathrm{inf}})$. In einem ebenen Balken ist dieser Unterschied $h v_T''$, wo $h$ der Abstand zwischen den beiden Fasern ist. Daher gilt

$$
\kappa_T=\frac{\alpha(\Delta T_{\mathrm{sup}}-\Delta T_{\mathrm{inf}})}{h}.
$$

Zum Beispiel, mit $\alpha=10^{-5}\,\mathrm{K^{-1}}$, $h=0{,}20\,\mathrm m$ und einem Unterschied von $20\,\mathrm K$ zwischen Ober- und Unterlappen, wird $\kappa_T=10^{-3}\,\mathrm{m^{-1}}$ erreicht. Wenn beide Fasern den gleichen Temperaturanstieg erleben, verschwindet ihr Unterschied und die freie Krümmung ist Null. Eine gleichmäßige thermische Axialverformung kann beibehalten werden. Die beiden Beiträge sind im linearen Modell unabhängig.
:::

:::teorema{#castigliano titolo="Satz von Castigliano"}
Für eine linear elastische Struktur mit Einspannungen und ohne auferlegte Stäbe gibt die Ableitung der Formänderungsenergie in Bezug auf eine angewandte Kraft die Verschiebung in Richtung dieser Kraft an. Die Unterscheidung in Bezug auf ein Paar gibt die Rotation in Richtung des Paares. Der Nachweis und die Verwendung fiktiver Lasten wird im Kapitel Energiemethoden und der Verschiebungsmethode entwickelt.
:::

:::osservazione{titolo="Getrennte Kontrolle von Gleichgewicht und Verträglichkeit"}
Eine Lösung der Kraftmethode muss sowohl das Gleichgewicht als auch die Kompatibilität gewährleisten. Das Gleichgewicht kann durch Momente über einen anderen Punkt als den, der zur Berechnung der Reaktionen verwendet wird, überprüft werden. Kompatibilität kann durch Rekonstruktion der elastischen Kurve oder Rekomputierung einer Verschiebung mit einem anderen virtuellen System überprüft werden. Für eine Abstellstütze muss das Ergebnis dem vorgeschriebenen Wert entsprechen, während eine stationäre Stütze Nullverlagerung haben muss. Bei einem beheizten Stab mit zurückhaltenden Enden ist der Rest zu prüfen die Summe der thermischen und elastischen Dehnungen.
:::
