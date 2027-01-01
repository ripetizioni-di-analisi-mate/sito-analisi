---
titolo: "Gleichgewichtsbedingungen für Massenpunkte und Systeme"
sommario: "Ruhelagen eines Massenpunkts und eines Systems starrer Körper, Gleichgewichtsbedingungen der Statik, ihre Hinlänglichkeit für starre Körper und ihre Anwendung zur Berechnung von Zwangskräften und Gleichgewichtslagen."
---

## Gleichgewicht des Massenpunkts

:::definizione{#configurazione-di-equilibrio titolo="Gleichgewichtslage"}
Wir betrachten ein materielles System mit zeitunabhängigen Bindungen und Kräften, die nur von der Lage abhängen. Eine mit den Bindungen verträgliche Lage heißt **Gleichgewichtslage**, wenn das System, das sich anfangs in dieser Lage in Ruhe befindet, auch zu jedem späteren Zeitpunkt darin verbleibt.

Die Definition betrifft Ruhe, daher sind die Geschwindigkeiten und die Beschleunigungen der Punkte in diesem Thema Null und die Gleichungen, die geschrieben werden, enthalten nur die Kräfte und ihre Positionen. Die Gleichgewichtskonfigurationen eines Systems mit einem Freiheitsgrad werden durch die Lösung einer Gleichung in der Lagrange-Koordinaten gefunden, und die Bindungen Reaktionen werden aus den restlichen Gleichungen erhalten.
:::

:::teorema{#equilibrio-punto-libero titolo="Gleichgewicht eines freien Massenpunkts"}
$P$ sei ein freies Teilchen, das den Kräften $\vec{F}_1, \dots, \vec{F}_n$ unterworfen sei. Dann ist $P$ im Gleichgewicht in der betrachteten Position, wenn und nur, wenn das Resultat der Kräfte verschwindet:
$$
\vec{R} = \sum_{i=1}^{n} \vec{F}_i = \vec{0} .
$$
Die Bedingung folgt aus Newtons Gesetz $m\,\vec{a}_P = \vec{R}$. Wenn $\vec{R} = \vec{0}$, die Beschleunigung gleich Null ist und das Teilchen in Ruhe bleibt, wenn umgekehrt das Teilchen in Ruhe ist, dann $\vec{a}_P = \vec{0}$ und damit $\vec{R} = \vec{0}$. In der Ebene entspricht die Vektorbedingung den beiden skalaren Gleichungen $R_x = 0$ und $R_y = 0$. Ein $m$-Massenpunkt, der an einer vertikalen Feder von $k$ Konstante und Länge in Ruhe $\ell_0$ hängt, ist im Gleichgewicht, wenn die elastische Kraft das Gewicht ausbalanciert, dann, wenn die Feder $\ell_0 + \dfrac{m g}{k}$ lang ist.
:::

:::definizione{#reazione-vincolare titolo="Eingeprägte Kräfte und Zwangskräfte"}
Die Kräfte, die auf ein Teilchen angewendet werden, werden in **aktive Kräfte**, bekannt als Funktionen der Position (das Gewicht, die Kraft einer Feder, eine zugewiesene Kraft), und **beschränkte Reaktionen** $\vec{\Phi}$, ausgeübt durch die Bindungen und unbekannt. Wenn $\vec{F}$ das Ergebnis der aktiven Kräfte bezeichnet, wird das Gleichgewicht des eingeengten Teilchens als
$$
\vec{F} + \vec{\Phi} = \vec{0} .
$$
Eine Bindung wird als **reis** bezeichnet, wenn die Reaktion, die sie ausdrückt, orthogonal auf die Kurve oder die Fläche ist, auf der der Punkt zu bleiben verpflichtet ist; in dem gesamten Thema sind die Bindungen glatt und bilateraler, sofern nicht anders angegeben. Die vorherige Gleichung enthält die beiden unbekannten Komponenten von $\vec{\Phi}$ in der Ebene, daher bestimmt sie für sich genommen nicht das Gleichgewicht, und es ist daher notwendig, den Teil, der die aktiven Kräfte allein betrifft, zu trennen. Für ein Teilchen, das auf einer glatten horizontalen Ebene ruht und allein dem Gewicht unterliegt, ist die Reaktion $\vec{\Phi} = m g\,\hat{\jmath}$ und ist normal zur Ebene, wie die glatte Bindung erfordert.
:::

::::teorema{#equilibrio-punto-vincolato titolo="Gleichgewicht eines Massenpunkts auf einer glatten Kurve oder Fläche"}
$P$ sei ein Teilchen, das auf eine glatte feste Kurve $\gamma$ beschränkt sei und $\vec{F}$ die Folge der aktiven Kräfte sein lasse. Dann $P$ ist im Gleichgewicht, wenn und nur wenn
$$
\vec{F} \cdot \hat{t} = 0 ,
$$
bei $\hat{t}$ der Einheitstangenvektor auf $\gamma$ bei $P$; in diesem Fall ist die Zwangskraft $\vec{\Phi} = -\,\vec{F}$. Für ein auf eine glatte Oberfläche beschränktes Teilchen ist die Bedingung, dass $\vec{F}$ orthogonal zur Oberfläche hin, d.h., dass seine beiden tangentiellen Komponenten verschwinden.

Die Bedingung $\vec{F} \cdot \hat{t} = 0$ ist eine einzige Skalargleichung in der Koordinaten, die $P$ auf $\gamma$ lokalisiert, daher bestimmt sie die Gleichgewichtskonfigurationen ohne die Reaktionen erscheinen. Sobald die Konfiguration gefunden wurde, wird die Reaktion aus der Gleichung $\vec{\Phi} = -\,\vec{F}$ abgelesen. Für ein Teilchen der Masse $m$ auf einer glatten geraden Führung, die bei $\alpha$ zur Horizontalen geneigt ist, mit einer Feder von konstant $k$ und Null natürlicher Länge, die es an das obere Ende der Führung verbindet, ergibt die Bedingung $mg\sin\alpha - k s = 0$, daher ist der Gleichgewichtsabstand vom Ende $s = \dfrac{mg\sin\alpha}{k}$.

::grafico{assi=0 uguale=1 curve="2*cos(t),2*sin(t),0,6.29" vettori="1.41,-1.41,2.26,-2.26,F;1.41,-1.41,0.56,-0.56,Φ;1.41,-1.41,2.26,-0.56" punti="1.41,-1.41,pieno,P;0,0,pieno,O" etichette="2.45,-0.35,t" xmin=-2.8 xmax=3.4 ymin=-3.2 ymax=2.6 titolo="Punkt auf glatter Kreisführung. Die Zwangskraft $\vec{\Phi}$ steht senkrecht zur Führung und hat keine Komponente längs des Tangenteneinheitsvektors $\hat{t}$. Im Gleichgewicht muss das auch für die eingeprägte Kraft $\vec{F}$ gelten"}

:::dimostrazione
Das Teilchen ist in Ruhe, wenn und nur, wenn das Ergebnis aller Kräfte verschwindet, das heißt, $\vec{F} + \vec{\Phi} = \vec{0}$. Da die Bindung glatt ist, ist die Reaktion orthogonal auf $\gamma$, also $\vec{\Phi} \cdot \hat{t} = 0$. Die Gleichgewichtsgleichung auf $\hat{t}$ projiziert man dann erhält
$$
\vec{F} \cdot \hat{t} + \vec{\Phi} \cdot \hat{t} = \vec{F} \cdot \hat{t} = 0 ,
$$
die notwendige Bedingung, die aus dem Gleichgewicht abgeleitet wurde.

Umgekehrt, let $\vec{F} \cdot \hat{t} = 0$. Set $\vec{\Phi} = -\,\vec{F}$. Dieser Vektor ist orthogonal bis $\hat{t}$, da $\vec{\Phi} \cdot \hat{t} = -\,\vec{F} \cdot \hat{t} = 0$, also eine Reaktion, die die glatte Bindung ausüben kann. Bei einer solchen Reaktion verschwindet das Resultat aller Kräfte, daher bleibt das Teilchen in Ruhe ruhen und die Konfiguration ist eine von Gleichgewicht.
:::
::::

## Einseitige Bindungen und Ablösen

Bindungen, die eine Verschiebung in nur eine Richtung verhindern, wie die Unterstützung auf einer Ebene, fügen eine Ungleichung zu den Gleichgewichtsgleichungen hinzu.

:::teorema{#vincolo-unilaterale titolo="Gleichgewicht bei einseitiger Bindung"}
$P$ sei ein Teilchen, das auf einer glatten Oberfläche ruht, die nur schieben kann, und $\hat{n}$ sei der Einheitsnormalvektor zur Oberfläche, die auf die Seite gerichtet sei, auf der sich das Teilchen frei bewegen könne. Die Reaktion ist dann von der Form $\vec{\Phi} = \Phi\,\hat{n}$ mit $\Phi \ge 0$ und die Konfiguration ist eine von Gleichgewicht, wenn und nur, wenn
$$
\begin{cases}
\vec{F} \cdot \hat{t} = 0 \\[4pt]
\Phi = -\,\vec{F} \cdot \hat{n} \ge 0
\end{cases}
$$
Die erste Bedingung lokalisiert die Konfigurationen, in denen die aktiven Kräfte orthogonal zur Oberfläche sind; die zweite besagt, dass in diesen Konfigurationen die aktive Kraft gegen die Oberfläche drücken muss. Wenn $\Phi$ sich als negativ herausstellt, löst sich das Teilchen von der Bindung ab, und der Wert der Daten, die $\Phi$ verschwinden lassen, ist der **Ablösungswert**.

::struttura{linee="0,0 6,0" punti="2,0,P;4.6,0,P′" forze="2 0,0,-1.1,mg;4.6 0,0,-1.1,mg;4.6 0,0.9,0.9,F" reazioni="2 0,0,1.1,Φ" titolo="Links drückt die eingeprägte Kraft auf die Auflage, die Reaktion $\Phi = mg$ ist positiv. Rechts hebt die Kraft $\vec{F}$ den Punkt an. Übersteigt ihre Vertikalkomponente $mg$, wäre eine negative Auflagerkraft nötig und der Punkt hebt ab"}
:::

:::richiamo{titolo="Haftreibungsgesetz nach Coulomb und Morin"}
Eine scabro-Haltung übt eine Reaktion $\vec{\Phi} = \Phi_n\,\hat{n} + \vec{\Phi}_t$ aus, mit $\Phi_n \ge 0$ und mit der Tangentialkomponente begrenzt durch
$$
|\vec{\Phi}_t| \le f\,\Phi_n ,
$$
wobei $f$ der Koeffizient der Haftreibung ist. Die zulässigen Reaktionen bilden den Kegel der halboffenen $\varphi = \arctan f$ um den Normalen, den Reibkegel genannt. Es wird auf die Bindungen, die Freiheitsgrade und die Granatäpfel-Koordinaten hingewiesen.
:::

:::teorema{#equilibrio-con-attrito titolo="Gleichgewicht mit Reibung"}
$P$ sei ein Teilchen, das auf einer rauen Oberfläche mit einem Haftreibungskoeffizienten $f$ ruht, und $\vec{F}$ sei das Ergebnis der aktiven Kräfte, mit Komponenten $F_n = \vec{F} \cdot \hat{n}$ und $\vec{F}_t$. Die Konfiguration ist eine von Gleichgewicht, wenn und nur wenn
$$
\begin{cases}
F_n \le 0 \\[4pt]
|\vec{F}_t| \le f\,|F_n|
\end{cases}
$$
Die erste Bedingung besagt, dass die aktive Kraft gegen die Oberfläche drückt; die zweite, dass die tangentiale Komponente, die die Bindung ausgleichen muss, in den Reibungskegel fällt. In Gegenwart von Reibung wird das Gleichgewicht in einem *Set* von Konfigurationen realisiert, daher ist die Antwort auf ein Problem mit Reibung eine Ungleichung. Für ein Teilchen, das auf einer bei $\alpha$ geneigten Ebene ruht, erhält man $mg\sin\alpha \le f\,mg\cos\alpha$, das heißt $\tan\alpha \le f$.

::grafico{assi=0 uguale=1 linee="-2.4,0 2.4,0" segmenti="0,0,0,2.6;0,0,-1.2,2.4;0,0,1.2,2.4" vettori="0,0,0.5,1.4,Φ;0,0,-0.5,-1.4,F" punti="0,0,pieno,P" etichette="0.5,1.95,φ;-1.75,2.75,cono d'attrito" xmin=-2.8 xmax=2.8 ymin=-2 ymax=3.2 titolo="Reibungskegel mit halbem Öffnungswinkel $\varphi = \arctan f$. Gleichgewicht ist möglich, wenn die zur eingeprägten Kraft $\vec{F}$ entgegengesetzte erforderliche Reaktion im Kegel liegt"}
:::

## Die Gleichgewichtsbedingungen der Statik

:::definizione{#forze-interne-ed-esterne titolo="Innere und äußere Kräfte"}
Betrachten wir ein System von $N$ Partikeln $P_1, \dots, P_N$. Die angewandten Kräfte werden in **innere Kräfte**, ausgeübt zwischen Punkten des Systems, und **äußere Kräfte**, ausgeübt von Körpern, die nicht zum System gehören. Es stellt sich
$$
\vec{R}^{(e)} = \sum_{i=1}^{N} \vec{F}_i^{(e)} ,
\qquad
\vec{M}_O^{(e)} = \sum_{i=1}^{N} (P_i - O) \wedge \vec{F}_i^{(e)} ,
$$
und analog $\vec{R}^{(i)}$ und $\vec{M}_O^{(i)}$ für die inneren Kräfte. Die Aufteilung hängt davon ab, welche Punkte als System gewählt werden. In einem System von zwei Stäben, die aufeinander klappbar sind, ist beispielsweise die Kraft, die ein Stäbchen auf den anderen ausübt, intern, wenn das System aus den beiden Stäbchen besteht und außen ist, wenn es sich um einen einzigen Stäbchen handelt.
:::

::::teorema{#forze-interne-nulle titolo="Resultierende und Moment der inneren Kräfte"}
Für jedes materielle System haben die inneren Kräfte Null-Resultanten und Null-Resultanten Moment in Bezug auf jeden Pol $O$:
$$
\vec{R}^{(i)} = \vec{0} ,
\qquad
\vec{M}_O^{(i)} = \vec{0} .
$$
Das Ergebnis ermöglicht es, die Gleichgewichtsgleichungen eines Systems zu schreiben, ohne die inneren Kräfte zu kennen, die in den Übungen die Aktionen in den inneren Gelenken und die Spannungen der Fäden sind. Solche Kräfte verschwinden aus den Gleichungen des gesamten Systems und tauchen wieder auf, wenn die Gleichungen eines seiner Subsysteme geschrieben werden.

:::dimostrazione
Nach dem Prinzip der Handlung und Reaktion, die Kraft $\vec{F}_{ij}$, die die Nummer $P_j$ auf $P_i$ ausübt und die Kraft $\vec{F}_{ji}$, die $P_i$ auf $P_j$ ausübt, erfüllen $\vec{F}_{ij} = -\,\vec{F}_{ji}$ und haben die gleiche Wirkungslinie, die Linie $P_i P_j$. Summen über alle Paare, die Bedingungen zwei von zwei stornieren, daher $\vec{R}^{(i)} = \vec{0}$. Für die Momente, die man die Beiträge eines einzelnen Paares:
$$
(P_i - O) \wedge \vec{F}_{ij} + (P_j - O) \wedge \vec{F}_{ji} = (P_i - P_j) \wedge \vec{F}_{ij} ,
$$
Wo $\vec{F}_{ji} = -\,\vec{F}_{ij}$ angewendet wurde. Der Vektor $P_i - P_j$ ist parallel zu $\vec{F}_{ij}$, da die Wirkungslinie die Linie $P_i P_j$ ist, daher verschwindet das Kreuzprodukt. Summen über alle Paare erhält man $\vec{M}_O^{(i)} = \vec{0}$.
:::
::::

::::teorema{#equazioni-cardinali titolo="Gleichgewichtsbedingungen der Statik"}
Wenn ein materielles System im Gleichgewicht ist, dann erfüllen die äußeren Kräfte für jeden Pol $O$ die **kardinalen Gleichungen der Statik**
$$
\begin{cases}
\vec{R}^{(e)} = \vec{0} \\[4pt]
\vec{M}_O^{(e)} = \vec{0}
\end{cases}
$$
Die beiden Gleichungen sind für jedes System, unabhängig von den Zwängen und der Natur der Körper, *notwendige* Bedingungen. In Flugzeugproblemen geben sie drei skalare Gleichungen, $R_x^{(e)} = 0$, $R_y^{(e)} = 0$ und $M_O^{(e)} = 0$ und im Raum sechs. Sie sind das Werkzeug, mit dem die Zwangskräfte berechnet werden und die Gleichgewichtsgleichungen eines Systems starrer Körper geschrieben werden. Für einen homogenen Stab von $m$ Masse und Länge $\ell$, bei $A$ klappbar und auf einer Rollenstütze bei $B$ ruhend, sind die drei Skalargleichungen mit dem Pol bei $A$
$$
\begin{cases}
\Phi_{Ax} = 0 \\[4pt]
\Phi_{Ay} + \Phi_B - m g = 0 \\[4pt]
\ell\,\Phi_B - \dfrac{\ell}{2}\,m g = 0
\end{cases}
$$
und sie geben $\Phi_B = \dfrac{m g}{2}$, $\Phi_{Ay} = \dfrac{m g}{2}$ und $\Phi_{Ax} = 0$.

:::dimostrazione
Das System soll im Gleichgewicht sein. Jeder Punkt $P_i$ ist in Ruhe, daher verschwindet der Resultat aller Kräfte, die darauf wirken:
$$
\vec{F}_i^{(e)} + \vec{F}_i^{(i)} = \vec{0} ,
\qquad i = 1, \dots, N .
$$
Die $N$ Beziehungen zusammenzufassen, die man $\vec{R}^{(e)} + \vec{R}^{(i)} = \vec{0}$ erhält, und seit $\vec{R}^{(i)} = \vec{0}$ durch das Theorem auf die inneren Kräfte folgt es diesem $\vec{R}^{(e)} = \vec{0}$.

Die Beziehung für $P_i$ links durch $P_i - O$ als Kreuzprodukt vervielfachen und summieren erhält man
$$
\sum_{i=1}^{N} (P_i - O) \wedge \vec{F}_i^{(e)} + \sum_{i=1}^{N} (P_i - O) \wedge \vec{F}_i^{(i)} = \vec{M}_O^{(e)} + \vec{M}_O^{(i)} = \vec{0} ,
$$
und seit $\vec{M}_O^{(i)} = \vec{0}$, folgt daraus $\vec{M}_O^{(e)} = \vec{0}$.
:::
::::

:::osservazione{#scelta-del-polo titolo="Wahl des Bezugspunkts"}
Wenn $\vec{R}^{(e)} = \vec{0}$, durch die Formel für die Änderung des Pols, man $\vec{M}_{O'}^{(e)} = \vec{M}_O^{(e)}$ für jedes Paar Pole hat, so ist die Momentengleichung geschrieben in Bezug auf einen Pol und der eine geschrieben in Bezug auf einen anderen nicht unabhängig, und in der Ebene die unabhängigen skalaren Gleichungen bleiben drei. Der Pol wird daher dort gewählt, wo er bequem ist, und die Standardwahl ist ein Punkt, an dem die Wirkungslinien mehrerer unbekannter Reaktionen aufeinandertreffen, weil diese Reaktionen Nullmoment haben und nicht in der Gleichung erscheinen. In einem Stab mit einem Gelenk bei $A$ und einer Rollenstütze bei $B$ wird der Pol bei $A$ genommen, und die Momentengleichung enthält dann die Reaktion der Rollenstütze allein.
:::

## Hinreichende Bedingungen für den starren Körper

:::attenzione
Für ein System, das kein starrer Körper ist, sind die Grundgleichungen notwendig und nicht ausreichend. Betrachten Sie zwei Punkte $P_1$ und $P_2$ frei, um auf einer glatten horizontalen Linie zu gleiten und durch eine Feder von konstanten $k$ und natürlichen Länge $\ell_0$ verbunden, mit den Kräften $-\,F\,\hat{\imath}$ angewendet bei $P_1$ und $F\,\hat{\imath}$ angewendet bei $P_2$. Die beiden Kräfte haben die gleiche Wirkungslinie und sind gegenüber, also $\vec{R}^{(e)} = \vec{0}$ und $\vec{M}_O^{(e)} = \vec{0}$ *was auch immer* der Abstand $d$ zwischen den beiden Punkten. Das Gleichgewicht hält jedoch nur für
$$
d = \ell_0 + \frac{F}{k} ,
$$
Das heißt, wenn die elastische Kraft an jedem Punkt die an diesem Punkt ausgeübte Kraft ausgleicht.
:::

:::richiamo{titolo="Eindeutigkeit der Lösung des Anfangswertproblems"}
$\dot{\vec{y}} = \vec{g}(t, \vec{y})$ sei ein System von Differentialgleichungen mit $\vec{g}$ kontinuierlichen und lokal Lipschitz in Bezug auf $\vec{y}$. Dann gibt es für jedes erste Datum $\vec{y}(t_0) = \vec{y}_0$ genau eine Lösung in einem Viertel von $t_0$. Siehe auch das Thema "Differenzgleichungen der Analyse 1."
:::

::::teorema{#sufficienza-corpo-rigido titolo="Die Gleichgewichtsbedingungen sind für starre Körper hinreichend"}
Lassen Sie $C$ ein starrer Körper sein und lassen Sie eine seiner Konfigurationen mit den Bindungen kompatibel sein. Dann ist die Konfiguration eine von Gleichgewicht, wenn und nur, wenn in ihm
$$
\begin{cases}
\vec{R}^{(e)} = \vec{0} \\[4pt]
\vec{M}_G^{(e)} = \vec{0}
\end{cases}
$$
wo $G$ der Schwerpunkt ist. Für einen starren Körper in der Ebene erhält man so drei skalare Gleichungen, und für einen freien starren Körper im Raum sechs, so viele wie es Freiheitsgrade gibt. Das Theorem ist der Grund, warum in den Übungen immer Gründe über starre Körper und die Grundgleichungen genügen, um sie zu lösen.

:::dimostrazione
Die Notwendigkeit ist das Theorem auf den Gleichgewichtsbedingungen der Statik. Für die Genügsamkeit verwendet man die im Thema "Dynamik der Systeme" genannten Grundgleichungen der Dynamik, nach denen für jedes materielle System
$$
M\,\vec{a}_G = \vec{R}^{(e)} ,
\qquad
\frac{d\vec{K}_G}{dt} = \vec{M}_G^{(e)} ,
$$
für einen starren Körper $\vec{K}_G = \mathbb{I}_G\,\vec{\omega}$. Die starre Bewegung wird durch die Position von $G$ und durch die Ausrichtung des Körperrahmens, d.h. durch sechs Funktionen der Zeit, bestimmt, und die beiden vorhergehenden Gleichungen sind sechs Differentialgleichungen zweiter Ordnung in solchen Funktionen, lösbar für die zweiten Ableitungen, weil die Masse $M$ positiv ist und der Trägheits-Tensor $\mathbb{I}_G$ invertibel ist.

Betrachten Sie nun den Ruhezustand in der zugewiesenen Konfiguration, d.h. $\vec{v}_G \equiv \vec{0}$, $\vec{\omega} \equiv \vec{0}$ und die konstante Konfiguration. Diese Funktion der Zeit erfüllt die sechs Gleichungen, da die linke Seite identisch Null ist und die rechte Seite durch Voraussetzung Null ist, da in der zugewiesenen Konfiguration das Ergebnis und das resultierende Moment der äußeren Kräfte verschwinden. Da das Anfangswertproblem mit dem ursprünglichen Ruhedatum genau eine Lösung hat, ist Ruhe *die* Lösung der Bewegung, daher ist die Konfiguration eine von Gleichgewicht.
:::
::::

:::osservazione{#corpo-rigido-vincolato titolo="Unbekannte und Gleichungen bei einem gebundenen starren Körper"}
Ein starrer Körper gebunden hat $n$ Grad der Restfreiheit und eine Reihe von $r$ unausgeglichene Reaktionskomponenten. Die Grundgleichungen geben drei skalare Gleichungen, daher ist die Zahl $3 = n + r$, wenn das Problem gut gestellt ist. Drei Fälle treten in den Übungen auf:

- $n = 0$ und $r = 3$: Die Konfiguration ist zugeordnet und die drei Gleichungen bestimmen die drei Reaktionen, wie für die Stange mit Gelenk und Rollenhalter.
- $n = 1$ und $r = 2$: Eine Lagrange-Koordinaten ist unbekannt; eine der drei Gleichungen bestimmt sie und die anderen beiden geben die Reaktionen, wie für den Stab an einem Ende klappbar.
- $r > 3$: Die Reaktionen werden nicht allein durch die Grundgleichungen bestimmt, und der Körper soll statisch unbestimmt sein.
:::

## Gebundene starre Körper und Freikörperbild

:::definizione{#diagramma-di-corpo-libero titolo="Freikörperbild"}
Das **Freikörperdiagramm** eines Körpers ist die Zeichnung des Körpers, der von den Zwängen und von den anderen Körpern isoliert ist, mit allen aktiven Kräften und allen Reaktionen, die die Zwänge und die entfernten Körper darauf ausüben, jeder in eine Richtung gezeichnet a priori. Die Grundgleichungen werden durch das Lesen des Diagramms geschrieben, und ein negativer Wert einer Komponente bedeutet, dass die wahre Richtung der gezeichneten entgegengesetzt ist.

::struttura{nodi="A,0,0;B,5,0" aste="A-B" vincoli="A,cerniera;B,carrello" forze="2.5 0,0,-1.2,mg;5 0,0,-1.2,F" quote="A,B,ℓ" titolo="Stab mit Gelenk in $A$ und Loslager in $B$, am Ende belastet durch die Kraft $\vec{F}$"}

::struttura{nodi="A,0,0;B,5,0" aste="A-B" reazioni="A,1.2,0,Φ_Ax;A,0,1.2,Φ_Ay;B,0,1.2,Φ_B" forze="2.5 0,0,-1.2,mg;5 0,0,-1.2,F" quote="A,B,ℓ" titolo="Freikörperbild mit drei unbekannten Lagerkraftkomponenten und drei Gleichgewichtsbedingungen"}
:::

:::richiamo{titolo="Reaktionskräfte ebener Bindungen"}
Im Plan zeigen die in den Übungen verwendeten Bindungen die folgenden Reaktionen: Der Gelenk setzt in $A$ eine Kraft der Komponenten $\Phi_{Ax}$ und $\Phi_{Ay}$ in $A$; der Wagen und der Griff auf glattem Fahren eine orthogonale Kraft am Fahren; der Einfassung eine Kraft von zwei Komponenten und ein Paar $\Gamma_A$; das Pendel eine direkte Kraft wie die Zweiräder; die einseitige Unterstützung glatt eine normale Kraft der Richtung zugewiesen. Es wird auf die Bindungen, die Freiheitsgrade und die Granatäpfel-Koordinaten hingewiesen.
:::

## Federn und Fäden

:::definizione{#forza-elastica titolo="Ideale Feder und Federkraft"}
Eine **ideale Feder** mit elastischer Konstante $k$ und natürlicher Länge $\ell_0$, die die Punkte $A$ und $B$ verbindet, übt auf $B$ die Kraft aus
$$
\vec{F}_B = -\,k\,\big(|B - A| - \ell_0\big)\,\frac{B - A}{|B - A|}
$$
und auf $A$ die entgegengesetzte Kraft. Die Kraft ist entlang der Linie gerichtet, die sie verbindet, sie ist attraktiv, wenn die Feder gestreckt und abstoßend ist, wenn sie komprimiert wird; ihre Größe ist $k$ mal die Veränderung der Länge. Im Fall $\ell_0 = 0$, das in den Übungen wiederholt wird, weil es die Berechnungen vereinfacht, wird die Kraft auf $B$ $\vec{F}_B = -\,k\,(B - A)$, das heißt, es ist proportional zum Vektor, der die beiden Punkte verbindet. Die Arbeit und das Potential der elastischen Kraft werden im Thema virtuelle Arbeit, Potential und Gleichgewicht behandelt.

::struttura{nodi="A,0,0;B,5,0" aste="A-B" vincoli="A,cerniera" linee="5,0 5.3,0.35 5.9,-0.35 6.5,0.35 7.1,-0.35 7.4,0 8,0" punti="8,0,D" forze="B,0.9,0,F_B" etichette="6.3,0.75,k" titolo="Ideale Feder zwischen dem Stabende $B$ und dem festen Punkt $D$. Die Kraft auf $B$ wirkt längs $BD$ und beträgt bei Dehnung $k$"}
:::

:::definizione{#filo-inestensibile titolo="Undehnbarer Faden und Fadenspannung"}
Eine **ideale Saite** ist unausbringlich, masselos und perfekt flexibel. Sie übt auf die Körper, an denen sie befestigt ist, zwei Kräfte aus, die entlang der Schnur gerichtet sind, gleich dem Betrag $T$, die von jedem Ende zum anderen ausgerichtete **Spannung**; die Spannung erfüllt $T \ge 0$, weil eine Schnur zieht und nicht drückt. Eine **ideale Rolle**, masselos und mit einem glatten Stift, ändert die Richtung der Schnur und lässt ihre Spannung unverändert.

Der String ist daher eine einseitige Bindung, und folglich muss die Bedingung $T \ge 0$ am Ende der Berechnung überprüft werden; ein negativer Wert bedeutet, dass in der Konfiguration betrachtet der Faden nachlässt und das Gleichgewicht ohne ihn überprüft werden muss. Ein $m$-Massenpunkt, der an einem vertikalen Faden an der Decke befestigt ist, ist mit $T = m g$ im Gleichgewicht und die gleiche Spannung wirkt auf die Decke, nach unten gerichtet.
:::

## Systeme aus mehreren starren Körpern

:::teorema{#equazioni-cardinali-per-sottosistemi titolo="Gleichgewichtsbedingungen für jedes Teilsystem"}
Ein materielles System sei im Gleichgewicht und $S$ sei jede Teilmenge seiner Punkte. Dann ist $S$ im Gleichgewicht, daher halten die Grundgleichungen für $S$ mit den Kräften extern *bis* $S$, unter denen die Aktionen erscheinen, die die restlichen Punkte ausüben auf $S$. Das Ergebnis ergibt sich aus dem Satz auf die Grundgleichungen angewendet auf $S$, da jeder Punkt von $S$ ist in Ruhe.

Daraus ergibt sich die Methode der Berechnung für Systeme mehrerer Körper, in denen man zuerst die Grundgleichungen des gesamten Systems schreibt, wo die inneren Handlungen nicht erscheinen, und dann die eines einzigen Körpers, wo die Handlungen der benachbarten Körper erscheinen.
:::

:::definizione{#smontaggio titolo="Zerlegung des Systems"}
**Ein System starrer Körper zu zerlegen** bedeutet, das freie Körperdiagramm jedes Körpers zu schreiben und jede interne Verbindung durch die Reaktionen zu ersetzen, die die beiden Körper austauschen. Für ein ebenes System von $c$ starren Körpern erhält man $3c$ skalare Gleichungen. Die Unbekannten sind die Bestandteile der externen Reaktionen, die Komponenten der internen Reaktionen und die Lagrange-Koordinaten der Konfiguration, und das Problem ist gut gestellt, wenn ihre Zahl ist $3c$.

::struttura{nodi="A,0,0;B,2.5,2;C,5,0" aste="A-B;B-C" vincoli="A,cerniera;C,cerniera" cerniere="B" forze="1.25 1,0,-1,mg;3.75 1,0,-1,mg" quote="A,C,2ℓcosϑ,-3" titolo="Zwei Stäbe, in $B$ miteinander und in $A$ sowie $C$ mit dem Boden gelenkig verbunden. Das System hat sechs unbekannte Reaktionskomponenten und sechs Gleichungen"}

::struttura{nodi="A,0,0;B,2.5,2" aste="A-B" vincoli="A,cerniera" forze="1.25 1,0,-1,mg" reazioni="B,-0.9,0,X_B;B,0,-0.9,Y_B" titolo="Freikörperbild des Stabs $AB$. In $B$ wirkt die Kraft des Stabs $BC$ mit Komponenten $-X_B$ und $-Y_B$"}

::struttura{nodi="B,2.5,2;C,5,0" aste="B-C" vincoli="C,cerniera" forze="3.75 1,0,-1,mg" reazioni="B,0.9,0,X_B;B,0,0.9,Y_B" titolo="Freikörperbild des Stabs $BC$. In $B$ wirkt die Kraft des Stabs $AB$ mit Komponenten $X_B$ und $Y_B$"}
:::

:::osservazione{#azione-e-reazione-interna titolo="Kraft und Gegenkraft an einem inneren Gelenk"}
In einem inneren Gelenk bei $B$ zwischen zwei Körpern $C_1$ und $C_2$ hat die Kraft, die $C_1$ auf $C_2$ ausübt, die Komponenten $X_B$ und $Y_B$ bei $B$, und die Kraft, die $C_2$ auf $C_1$ ausübt, die Komponenten $-X_B$ und $-Y_B$ an derselben Stelle. Das innere Gelenk überträgt eine Kraft und kein Paar, da sich die beiden Körper zueinander drehen können.

In den Freikörperdiagrammen ist es praktisch, die beiden Kräfte in entgegengesetzte Richtungen zu zeichnen und dieselben Symbole zu verwenden, so dass das Zeichen, das durch die Lösung der Gleichungen eines Körpers gefunden wird, auch automatisch für den anderen hält.
:::

## Gleichgewicht eines Systems mit einem Freiheitsgrad

:::teorema{#equilibrio-un-grado-di-liberta titolo="Gleichgewichtsgleichung eines Systems mit einem Freiheitsgrad"}
Lassen Sie ein ebenes System von starren Körpern mit einem Freiheitsgrad gegeben werden, mit Lagrange-Koordinate $q$ und mit glatten Bindungen. Dann unter den $3c$ Grundgleichungen der Körper, die es komponieren, kann man wählen, in denen keine unbekannte Bindung Reaktion erscheint, und eine solche Gleichung hat die Form
$$
h(q) = 0 ;
$$
Die mit den Bindungen kompatiblen Lösungen sind die Gleichgewichtskonfigurationen, und die verbleibenden Gleichungen bestimmen die Reaktionen.

Die Gleichung wird durch die Wahl des Pols an dem Punkt, an dem die Wirkungslinien der Reaktionen aufeinandertreffen, oder durch die Projektion der ersten Grundgleichung auf die Richtung orthogonal zu den Reaktionen erhalten. Für einen Stab, der an einem Ende klappbar ist, ist die Gleichung für den Moment in Bezug auf das Gelenk; für eine Scheibe, die ohne Abrutschen auf einer Führung rollt, ist sie die Momentengleichung in Bezug auf den Kontaktpunkt, durch den die Wirkungslinie der Kontaktreaktion verläuft.
:::

:::esempio{titolo="Gelenkig gelagerter Stab mit horizontaler Kraft"}
Eine homogene Stange $OA$ Masse $m$ und Länge $\ell$ wird in $O$ in einer vertikalen Ebene gekreist und auf der äußersten $A$ wirkt die horizontale Kraft $\vec{F} = F\,\hat{\imath}$ mit $F > 0$. $\vartheta$ der Winkel sein, den $OA$ mit dem gegen den Uhrzeigersinn gemessenen nach unten senkrecht macht, sodass
$$
A - O = \ell\sin\vartheta\,\hat{\imath} - \ell\cos\vartheta\,\hat{\jmath} ,
\qquad
G - O = \frac{\ell}{2}\sin\vartheta\,\hat{\imath} - \frac{\ell}{2}\cos\vartheta\,\hat{\jmath} .
$$
Die Momentengleichung in Bezug auf $O$ enthält nicht die Gelenkkraft, da seine Wirkungslinie durch $O$ verläuft und
$$
-\,\frac{mg\,\ell}{2}\sin\vartheta + F\,\ell\cos\vartheta = 0 ,
\qquad\text{also}\qquad
\tan\vartheta = \frac{2F}{mg} .
$$
Die Gleichgewichtskonfigurationen sind zwei, $\vartheta_1 = \arctan\dfrac{2F}{mg}$ und $\vartheta_2 = \vartheta_1 + \pi$. Die erste Grundgleichung ergibt dann $\vec{\Phi}_O = -\,F\,\hat{\imath} + mg\,\hat{\jmath}$, die gleiche in beiden Konfigurationen.

::struttura{nodi="O,0,0;A,2.1,-2.5" aste="O-A" vincoli="O,cerniera,90" tratteggi="0,0 0,-3.3" forze="A,1,0,F;1.05 -1.25,0,-1,mg" etichette="0.45,-2.6,ϑ" titolo="Für den in $O$ angelenkten Stab gilt im Gleichgewicht $\tan\vartheta = \dfrac{2F}{mg}$"}
:::

:::attenzione
Eine Lösung der Gleichung ist nur dann zu akzeptieren, wenn sie mit den Bindungen vereinbar ist. Für ein Teilchen, das auf der Innenseite einer glatten kreisförmigen Führung ruht, die auf den Bogen $|\vartheta| \le \dfrac{\pi}{3}$ begrenzt ist, mit einer horizontalen Kraft $F$ und dem Gewicht $mg$ ergibt die Gleichung $\tan\vartheta = \dfrac{F}{mg}$; wenn $F > \sqrt{3}\,mg$ die Lösung außerhalb des Bogens fällt und das Teilchen keine Gleichgewichtskonfigurationen auf der Führung hat.
:::

## Überprüfung des Ergebnisses

:::osservazione{#verifica-equazione-indipendente titolo="Überprüfung mit einer unabhängigen Gleichung"}
Nach der Berechnung der Reaktionen und der Konfigurationen ist es praktisch, sie in eine Gleichung zu ersetzen, die nicht verwendet wurde, um sie zu erhalten. Derzeit werden drei Kontrollen durchgeführt:

- die Momentengleichung in Bezug auf einen zweiten Pol, geschrieben mit den gefundenen Reaktionen, muss $0$ ergeben;
- die Grundgleichungen eines anderen Systemskörpers als des verwendeten müssen durch dieselben internen Reaktionen erfüllt sein;
- ein Begrenzungsfall ein bekanntes Ergebnis, wie es bei $k \to 0$ der Fall ist, wenn die Feder nicht wirkt und die Gelenkstange wieder in die Vertikale zurückkehrt, und bei $f \to 0$, wenn die Gleichgewichtsbedingung mit Reibung zu der der glatten Bindung wird.

Die Prüfung mit dem zweiten Pol ist eine echte Prüfung, wenn unbekannte Reaktionen in der Berechnung erscheinen, weil die Momentengleichung in Bezug auf den neuen Pol sie mit verschiedenen Hebelarmen enthält. In einem System mit einem Freiheitsgrad ohne unbekannte Reaktionen in der Konfigurationsgleichung reproduziert der Polwechsel hingegen dieselbe Gleichung, und man greift dann auf einen Grenzfall oder auf den Vergleich zwischen zwei Teilsystemen zurück.
:::
