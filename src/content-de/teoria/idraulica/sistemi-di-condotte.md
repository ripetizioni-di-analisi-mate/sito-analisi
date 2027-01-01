---
titolo: "Reihen- und Parallelschaltung von Rohrleitungen und Rohrnetze"
sommario: "Hydraulischer Widerstand eines Leitungszweigs, Reihen- und Parallelschaltung, Ersatzleitung, Entnahme entlang der Leitung, Drei-Behälter-Problem, verzweigte offene Netze und geschlossene Maschennetze mit dem Hardy-Cross-Verfahren."
---

## Hydraulischer Widerstand eines Leitungszweigs

Ein Rohrleitungsnetz besteht aus mehreren Leitungsabschnitten, die an Knoten miteinander verbunden sind. Jeder Abschnitt verhält sich wie eine lange Rohrleitung. Daher bietet es sich an, sein Verhalten durch einen einzigen Koeffizienten zu beschreiben, der die Verlusthöhe mit dem Durchfluss verknüpft.

:::richiamo{titolo="Kontinuierlicher Druckverlust (Darcy-Weisbach)"}
In einem Rundrohr mit Durchmesser $D$ und Länge $L$ mit gleichmäßiger Durchflussrate $Q$ ist der Reibungshöhenverlust
$$
\Delta H = \lambda\,\frac{L}{D}\,\frac{v^2}{2g} ,
\qquad
v = \frac{Q}{A} = \frac{4\,Q}{\pi D^2} ,
$$
mit Darcy-Reibfaktor $\lambda$ aus dem Moody-Diagramm mit Reynolds-Nummer $Re = \dfrac{v D}{\nu}$ und relativer Rauheit $\dfrac{\varepsilon}{D}$ gelesen. Siehe Kapitel über Reibung und geringe Höhenverluste.
:::

:::richiamo{titolo="Modell der langen Rohrleitung"}
Wenn ein Rohr lang ist, verglichen mit seinem Durchmesser, sind Geschwindigkeitsköpfe und kleinere Verluste im Verhältnis zu Reibungsverlusten gering und können vernachlässigt werden. Die Gesamtenergiehöhe entspricht dann dem piezometrischen Energiehöhe, die Energie- und hydraulischen Linien fallen zusammen, und der Unterschied zwischen den freiflächigen Höhen zweier Reservoirs entspricht der Summe der Reibungsverluste. Siehe Kapitel über lange Rohrleitungen und Pumpsysteme.
:::

:::definizione{#resistenza-idraulica titolo="Hydraulischer Widerstand eines Leitungszweigs"}
Der **hydraulische Widerstand** eines Asts ist der Koeffizient $r$ in der Ausdrucksform
$$
\Delta H = r\,Q^2 .
$$
$v = \dfrac{4Q}{\pi D^2}$ in die Darcy-Weisbach-Gleichung zu ersetzen
$$
r = \frac{8\,\lambda\,L}{g\,\pi^2 D^5} ,
$$
in der Erwägung, dass die Gauckler-Strickler-Gleichung für ein vollständiges Rundrohr mit $R = \dfrac{D}{4}$ ergibt
$$
r = \frac{10{,}29\,L}{k_s^2\,D^{\frac{16}{3}}} .
$$
Der Widerstand hat die Größe von $\mathrm{s^2/m^5}$ und hängt nur von der Geometrie des Zweiges und seiner Ausdauer ab. Für $\lambda = 0{,}022$, $L = 1000\,\mathrm{m}$ und $D = 0{,}300\,\mathrm{m}$ wird $r = 748\,\mathrm{s^2/m^5}$ erreicht, so dass ein Volumenstrom von $100\,\mathrm{L/s}$ den Verlust $\Delta H = 748 \cdot 0{,}100^2 = 7{,}48\,\mathrm{m}$ erzeugt. Das ganze Kapitel findet auf diesem Schreiben statt: Jeder Zweig kommt in die Konten mit seinem Wert von $r$.
:::

:::osservazione{#ipotesi-del-capitolo titolo="Berechnungsannahmen"}
Die folgenden Ergebnisse verwenden Annahmen, die für jedes System überprüft werden müssen.

- Die Flüssigkeit ist unkompressibel und der Durchfluss ist konstant.
- Das Langrohrmodell gilt, so dass kleinere Verluste und Geschwindigkeitsköpfe vernachlässigt werden.
- Der Reibungsfaktor $\lambda$ ist innerhalb jedes Zweigs konstant.

Die dritte Annahme gilt für einen völlig rauhen turbulenten Fluss, denn $\lambda$ hängt dann nur noch von relativer Rauheit ab. Wenn $\lambda$ noch von $Re$ abhängt, variiert der Widerstand mit der Durchflussrate, und die Lösung muss iterativ erhalten werden, wobei $\lambda$ in jedem Schritt aktualisiert werden muss.
:::

## Rohrleitungen in Reihe

Zwei Zweige sind serienmäßig, wenn der zweite den gesamten Umfang erhält, der aus dem ersten herauskommt, d.h. wenn der Knoten, der sie trennt, keine andere Durchflussrate erhält.

::::teorema{#condotte-in-serie titolo="Widerstand von Rohrleitungen in Reihe"}
Lassen Sie $n$ Zweige der Widerstände $r_1, \dots, r_n$ in Reihe zwischen zwei Endenabschnitten verbunden werden, ohne Entnahmen an Zwischenknoten. Die Durchflussrate ist dann in jedem Zweig gleich, und der Gesamthöhenverlust beträgt $\Delta H = r_{\mathrm{eq}}\,Q^2$, mit
$$
r_{\mathrm{eq}} = \sum_{i=1}^{n} r_i .
$$

Das Ergebnis ermöglicht es, die gesamte Folge von Stämmen durch einen einzigen Widerstandszweig $r_{\mathrm{eq}}$ zu ersetzen und sofort die Durchflussrate zu ermitteln, wenn der Höhenunterschied bekannt ist: bei zwei Stämmen mit $r_1 = 598{,}4\,\mathrm{s^2/m^5}$ und $r_2 = 1218\,\mathrm{s^2/m^5}$ Sitzen zwischen zwei Tanks mit Höhenunterschied $18\,\mathrm{m}$ ergibt sich $Q = \sqrt{\dfrac{18}{1817}} = 0{,}0995\,\mathrm{m^3/s}$.

:::dimostrazione
Kontinuität setzt eine gemeinsame Entlastung voraus, und die Energiebilanz fügt die einzelnen Höhenverluste hinzu.

Es gibt keine Abhebungen an den Zwischenknoten, also gibt Kontinuität $Q_1 = Q_2 = \dots = Q_n = Q$.

Die Gesamtenergiehöhe der folgenden Abschnitte beträgt $H_0, H_1, \dots, H_n$ und zwischen zwei aufeinander folgenden Abschnitten beträgt $H_{i-1} - H_i = r_i Q^2$. Die Zwischen fristen werden durch die Summe der $n$ gleichen Fristen auf zwei zu zwei reduziert, also
$$
\Delta H = H_0 - H_n = \sum_{i=1}^{n} r_i Q^2 = \Big(\sum_{i=1}^{n} r_i\Big) Q^2 .
$$
Der Vergleich dieses Ausdrucks mit $\Delta H = r_{\mathrm{eq}} Q^2$, gültig für alle $Q$, beweist das Ergebnis.
:::
::::

::schema{nodi="A,3.5,17;N,15,12,-;V,28,0,-;P,30.5,20,-;Q,30.5,3,-" etichette="15.95,12.95,N;28.95,-0.95,V" condotte="A-N,0.7,tratto 1;N-V,0.6,tratto 2" acqua="0,13 3.5,13 3.5,20 0,20;26,-2 30.5,-2 30.5,3 26,3" solidi="0,12 3.5,12 3.5,13 0,13;26,-3 30.5,-3 30.5,-2 26,-2" pelo="0,3.5,20,monte;26,30.5,3,valle" piezometrica="3.5,20 15,14.07 28,3" quote="Q,P,18.00 m,1.2" titolo="Bei zwei Leitungen in Reihe fällt die Drucklinie zwischen den Wasserspiegeln mit zwei unterschiedlichen Gefällen ab"}

:::osservazione{#pendenza-della-piezometrica titolo="Ablesen der Drucklinie"}
Im langen Verlauf des Verlaufs ist der Fall eines jeden Stammes $J_i = \dfrac{r_i Q^2}{L_i}$ wert, so dass die piezometrischen Teile aus geraden Segmenten, eines pro Stamm, gebildet werden und die Steigung in jedem Knoten wechselt. Der Stamm mit dem kleinsten Durchmesser hat den größten Fall, also ist sein Segment das steilste. Die piezometrische Höhe eines Zwischenknotens wird erreicht, indem die Verluste der Stämme vor dem Knoten der Berglast entnommen werden, und der Druck im Knoten beträgt $\dfrac{p}{\gamma} = h - z$, wobei $z$ geodätische Anteile der Leitungsachse zu verzeichnen sind.
:::

## Parallel geschaltete Rohrleitungen

Zwei Zweige sind parallel, wenn sie am gleichen Knoten beginnen und am gleichen Knoten enden.

::::teorema{#condotte-in-parallelo titolo="Widerstand paralleler Rohrleitungen"}
Lassen Sie $n$ Äste mit den Widerständen $r_1, \dots, r_n$ die gleichen beiden Knoten $M$ und $V$ verbinden. Jeder Zweig hat dann den gleichen Höhenverlust $\Delta H = h_M - h_V$, ihre Durchflussraten addieren, und der äquivalente Widerstand ist
$$
r_{\mathrm{eq}} = \frac{1}{\left(\displaystyle\sum_{i=1}^{n} \frac{1}{\sqrt{r_i}}\right)^{2}} .
$$

Dieses Ergebnis erlaubt es, eine Gruppe von parallelen Zweigen als einen einzigen Zweig darzustellen und prognostiziert den Effekt, dass ein Rohr parallel zu einem bestehenden hinzugefügt wird. Für zwei identische Zweige des Widerstandes $r$ erhalten wir $r_{\mathrm{eq}} = \dfrac{r}{4}$, also verdoppelt sich die Durchflussrate für die gleiche Höhendifferenz.

:::dimostrazione
Die Idee ist, dass die piezometrische Höhe eines Knotens nur ein einziger ist, also haben alle Zweige, die die beiden Knoten verbinden, denselben Verlust.

$h_M$ und $h_V$ seien die Köpfe an den Knoten, mit $\Delta H = h_M - h_V > 0$. Für jeden Zweig $\Delta H = r_i Q_i^2$, so
$$
Q_i = \sqrt{\frac{\Delta H}{r_i}} = \frac{\sqrt{\Delta H}}{\sqrt{r_i}} .
$$
Kontinuität am Knoten $M$ ergibt $Q = \sum_i Q_i$, daher
$$
Q = \sqrt{\Delta H}\,\sum_{i=1}^{n} \frac{1}{\sqrt{r_i}} .
$$
Squaring und Lösung für $\Delta H$ gibt
$$
\Delta H = \frac{Q^2}{\left(\sum_i r_i^{-\frac{1}{2}}\right)^2} ,
$$
und Vergleich mit $\Delta H = r_{\mathrm{eq}} Q^2$ beweist das Ergebnis.
:::
::::

::schema{nodi="M,4,8;V,24,8,-;B,14,12,-;C,14,4,-" condotte="M-B-V,0.5,ramo 1;M-C-V,0.42,ramo 2" etichette="14,13.4,Q_1;14,2.4,Q_2;25.0,8.0,V" frecce="1,8,3.4,8,Q;24.6,8,27,8,Q" titolo="Zwei parallele Zweige zwischen den Knoten $M$ und $V$ haben dieselbe Verlusthöhe. Die Durchflüsse addieren sich"}

:::osservazione{#ripartizione-parallelo titolo="Durchflussaufteilung zwischen den Zweigen"}
Die Beziehungen $Q_i = \sqrt{\dfrac{\Delta H}{r_i}}$ zeigen, dass das Verhältnis von zwei Filialen entladen unabhängig von der Gesamtdurchflussrate ist:
$$
\frac{Q_1}{Q_2} = \sqrt{\frac{r_2}{r_1}} .
$$
Der Durchfluss verteilt sich dann umgekehrt zur Wurzel des Widerstands, so dass der kürzere und durchmesserreichere Zweig den größten Teil davon trägt. Mit $r_1 = 643\,\mathrm{s^2/m^5}$ und $r_2 = 2234\,\mathrm{s^2/m^5}$ Das Verhältnis ist gültig $\sqrt{\dfrac{2234}{643}} = 1{,}86$: über einen Gesamtumfang von $150\,\mathrm{L/s}$ Der erste Zweig bringt ihn mit $97{,}6\,\mathrm{L/s}$ und der zweite $52{,}4\,\mathrm{L/s}$.
:::

## Die Ersatzleitung

:::definizione{#condotta-equivalente titolo="Ersatzleitung"}
Ein **gleichwertiges Rohr** für ein System von Zweigen ist ein einziges Rohr, das bei gleicher Durchflussrate den gleichen Höhenverlust erzeugt, so dass sein Widerstand $r_{\mathrm{eq}}$ beträgt. Bei der angegebenen Länge $L_e$ und dem Reibungsfaktor $\lambda_e$ ergibt sich der Durchmesser aus der Widerstandsdefinition:
$$
D_e = \left(\frac{8\,\lambda_e\,L_e}{g\,\pi^2\,r_{\mathrm{eq}}}\right)^{\frac{1}{5}} .
$$
Die gleichwertige Leitung dient dazu, verschiedene Lösungen zu vergleichen und ein komplexes Schema zu vereinfachen, bevor es gelöst wird: Ein paralleler Zweigstrahl, der durch seine gleichwertige Leitung ersetzt wird, tritt dann als beliebiger Stamm in Reihe mit den anderen in die Berechnung ein.
:::

:::esempio{titolo="Ersatz zweier in Reihe geschalteter Abschnitte"}
Zwei Blocks in der Widerstandsreihe $r_1 = 598{,}4\,\mathrm{s^2/m^5}$ und $r_2 = 1218\,\mathrm{s^2/m^5}$ haben $r_{\mathrm{eq}} = 1817\,\mathrm{s^2/m^5}$. Die gleichwertige Leitung von $L_e = 1400\,\mathrm{m}$, mit $\lambda_e = 0{,}023$, hat Durchmesser
$$
D_e = \left(\frac{8 \cdot 0{,}023 \cdot 1400}{9{,}81 \cdot \pi^2 \cdot 1817}\right)^{\frac{1}{5}} = 0{,}271\,\mathrm{m} ,
$$
$271\,\mathrm{mm}$. Der unmittelbar höhere Handelsdurchmesser beträgt $300\,\mathrm{mm}$, was einen geringeren Widerstand und somit bei gleichem Höhenunterschied einen größeren Volumenstrom als der des Ausgangssystems zur Folge hat.
:::

:::osservazione{#raddoppio titolo="Verdopplung einer Rohrleitung"}
Eine zweite gleiche Leitung auf derselben Strecke neben einer bestehenden Leitung zu verbinden, bedeutet, den Widerstand des Streckenabschnitts, der sich nach $r_{\mathrm{eq}} = \dfrac{r}{4}$ verdoppelt hat, um die Hälfte zu verringern. Wenn die Verdopplung nur einen Teil der Länge betrifft, wird das System zu einer Reihe von zwei Elementen: dem doppelten Abschnitt mit $\dfrac{r'}{4}$ Widerstand und dem einzigen noch verbleibenden Abschnitt mit $r''$ Widerstand. Die Verdopplung von $n$ gleichnamigen Leitungen führt zu $r_{\mathrm{eq}} = \dfrac{r}{n^2}$, so dass bei gleicher Höhe der Umfang $n$ mal höher wird als ursprünglich.
:::

:::attenzione
Der äquivalente Durchmesser von zwei parallelen Zweigen ist nicht die Summe der beiden Durchmesser.

Zwei Rohre gleicher Länge und Durchmesser $200\,\mathrm{mm}$ haben $r_{\mathrm{eq}} = \dfrac{r}{4}$, also $D_e^5 = 4\,D^5$ und $D_e = 4^{\frac{1}{5}}\cdot 200 = 264\,\mathrm{mm}$, anstatt $400\,\mathrm{mm}$. Eine $400\,\mathrm{mm}$-Leitung würde $\dfrac{r}{32}$, das heißt achtmal so stark sein wie das Paar.
:::

## Wasserentnahme entlang der Leitung

In den Verteilungsnetzen werden die Benutzer auf den Straßen verteilt, so dass die Durchflussrate eines Stammes abnimmt, indem sie in stromabwärts fahren.

:::definizione{#portata-distribuita titolo="Verteilte Entnahme"}
Ein langes Stamm $L$ gibt entlang der Strecke, wenn es kontinuierlich durch die Seitenanschlüsse verliert. Dieses $p$ **verteilte** Portage pro Längeneinheit, angenommen konstant, der Volumenstrom im Abschnitt $x$ vom äußersten Berg gilt
$$
Q(x) = Q_m - p\,x ,
\qquad
p = \frac{Q_m - Q_v}{L} ,
$$
wobei $Q_m$ der Zufluss am vorgelagerten Ende ist und $Q_v = Q(L)$ der **Durchfluss**, der in die nächsten Rohrabschnitte geleitete Abfluss. Die Gesamtdurchflussrate entlang des Rohres ist $Q_m - Q_v = p\,L$.
:::

::schema{nodi="M,2,6;V,20,6" condotte="M-V,0.45," frecce="4,5.4,4,3.8,;6,5.4,6,3.8,;8,5.4,8,3.8,;10,5.4,10,3.8,;12,5.4,12,3.8,;14,5.4,14,3.8,;16,5.4,16,3.8,;18,5.4,18,3.8," etichette="2,7.6,Q_m;20,7.6,Q_v;11,2.8,erogazione uniforme p" titolo="Bei gleichmäßiger Entnahme sinkt der Durchfluss im Leitungsabschnitt von $Q_m$ auf $Q_v$"}

:::richiamo{titolo="Integration durch Substitution"}
Wenn $u = \varphi(x)$ mit kontinuierlicher Ableitung differenzierbar ist und $f$ kontinuierlich ist, dann
$$
\int_a^b f\big(\varphi(x)\big)\,\varphi'(x)\,dx = \int_{\varphi(a)}^{\varphi(b)} f(u)\,du .
$$
Siehe das Thema Integrale in Mathematische Analyse 1.
:::

::::teorema{#perdita-con-erogazione titolo="Druckverlust bei gleichmäßig verteilter Entnahme"}
Sowohl ein Widerstandsstamm $r$ und Länge $L$ mit gleichmäßiger Ausschüttung, Zutrittsdurchfluss $Q_m$ und Durchlaufstrom $Q_v$ und gleichmäßig verteilter Ausdauer entlang des Rumpfes. Dann ist der gesamte Höhenverlust wert
$$
\Delta H = \frac{r}{3}\left(Q_m^2 + Q_m Q_v + Q_v^2\right) .
$$

Die Formel ermöglicht es, den Stamm als gewöhnlichen Zweig durch eine angemessene konstante Durchflussrate zu behandeln, und zeigt, dass der Verlust geringer ist als der, den man hätte, wenn die gesamte Durchflussrate $Q_m$ flussabwärts ankommen würde. Für $r = 1071\,\mathrm{s^2/m^5}$, $Q_m = 120\,\mathrm{L/s}$ und $Q_v = 60\,\mathrm{L/s}$ wird $\Delta H = 9{,}00\,\mathrm{m}$ erreicht, gegenüber $15{,}4\,\mathrm{m}$ der Berechnung mit nur $Q_m$.

:::dimostrazione
Schreiben Sie den Höhenverlust über eine unendlich lange und integrieren Sie entlang der Pfeife.

Der Widerstand pro Einheitslänge beträgt $\dfrac{r}{L}$, so dass das Element $dx$ im Abstand $x$ vom vorgelagerten Ende einen Verlust $dH = \dfrac{r}{L}\,Q(x)^2\,dx$ erzeugt. Integration entlang der gesamten Rohr gibt
$$
\Delta H = \frac{r}{L}\int_0^L \left(Q_m - p\,x\right)^2 dx .
$$
Sowohl $Q_m \neq Q_v$, d.h. $p \neq 0$. Mit dem Ersatz $u = Q_m - p\,x$, von dem $du = -p\,dx$, werden die Extreme zu $u(0) = Q_m$ und $u(L) = Q_v$, also
$$
\int_0^L \left(Q_m - p\,x\right)^2 dx = \frac{1}{p}\int_{Q_v}^{Q_m} u^2\,du = \frac{Q_m^3 - Q_v^3}{3\,p} .
$$
Da $p = \dfrac{Q_m - Q_v}{L}$ und $Q_m^3 - Q_v^3 = (Q_m - Q_v)\left(Q_m^2 + Q_m Q_v + Q_v^2\right)$ storniert der Faktor $Q_m - Q_v$,
$$
\Delta H = \frac{r}{L}\cdot\frac{L\left(Q_m^2 + Q_m Q_v + Q_v^2\right)}{3} = \frac{r}{3}\left(Q_m^2 + Q_m Q_v + Q_v^2\right) .
$$
Wenn stattdessen $Q_m = Q_v$, der integrand konstant ist und der Ausdruck auf $\Delta H = r\,Q_m^2$ reduziert, in Übereinstimmung mit der Formel.
:::
::::

:::definizione{#portata-equivalente titolo="Äquivalenter Durchfluss"}
Die **gleichwertige Durchflussrate** eines Rohres mit verteilter Durchflussrate ist die konstante Durchflussrate, die den gleichen Höhenverlust verursacht:
$$
Q_e = \sqrt{\frac{Q_m^2 + Q_m Q_v + Q_v^2}{3}} ,
\qquad
\Delta H = r\,Q_e^2 .
$$
Mit $Q_e$ anstelle der tatsächlichen Volumenstrom, der Stamm fällt in alle Regeln für die Serie und die Parallele gesehen. Wenn der gesamte Zustrom, also $Q_v = 0$, austritt, ergibt sich $Q_e = \dfrac{Q_m}{\sqrt{3}} = 0{,}577\,Q_m$ und der Verlust verringert sich auf ein Drittel des mit $Q_m$ berechneten Verlustes.
:::

:::osservazione{#portata-media-pratica titolo="Näherungsformel für den mittleren Durchfluss"}
Die Verteilungsnetze werden oft mit Hilfe der mittleren Durchflussratemenge
$$
Q_e \simeq Q_v + 0{,}55\,(Q_m - Q_v) ,
$$
die für $Q_v = 0$ gibt $0{,}55\,Q_m$ gegen den genauen Wert $0{,}577\,Q_m$. Die Abweichung vom Höhenverlust bleibt bis $10\%$, d. h. innerhalb der Unsicherheit, mit der man $\lambda$ schätzt, also ist die praktische Formel im Entwurf akzeptabel; bei den Prüfungen sollte der genaue Ausdruck verwendet werden.
:::

## Das Dreibehälterproblem

:::definizione{#nodo-di-diramazione titolo="Verzweigungsknoten"}
Ein **Drimulationsknoten** ist ein Punkt, an dem drei oder mehr Zweige zusammenströmen. Im Knoten hat die piezometrische Höhe nur einen Wert von $h_N$, also hat jeder Zweig, der sie mit einem $z_i$-Tank verbindet, einen Verlust von $|z_i - h_N|$, und der positive Umfang des Zweiges, der sich auf den Knoten bezieht, ist
$$
Q_i = \operatorname{sgn}(z_i - h_N)\,\sqrt{\frac{|z_i - h_N|}{r_i}} .
$$
Die Unwissenheit des Problems ist daher der einzige Wert $h_N$: gefunden das, die Durchgänge werden von der vorherigen Formel gelesen.
:::

::schema{nodi="N,18,6,-;A,3.5,16;B,13,14;C,26,2,-" etichette="17.2,5.2,N;26.8,1.2,C" condotte="A-N,0.55,ramo A;B-N,0.45,ramo B;N-C,0.65,ramo C" acqua="0,13 3.5,13 3.5,20 0,20;10,14 13,14 13,17 10,17;26,-1 30,-1 30,5 26,5" solidi="0,12 3.5,12 3.5,13 0,13;10,13 13,13 13,14 10,14;26,-2 30,-2 30,-1 26,-1" pelo="0,3.5,20,z_A;10,13,17,z_B;26,30,5,z_C" titolo="Drei mit dem Verzweigungsknoten $N$ verbundene Behälter"}

:::richiamo{titolo="Nullstellensatz von Bolzano"}
Sowohl $f$ kontinuierlich auf $[a, b]$ mit $f(a)\,f(b) < 0$. Dann gibt es $c \in (a, b)$ so, dass $f(c) = 0$; wenn außerdem $f$ eintönig ist, ist dieser $c$ einzigartig. Siehe dazu das Thema der kontinuierlichen Funktionen der Analyse 1.
:::

::::teorema{#tre-serbatoi titolo="Existenz und Eindeutigkeit der Energiehöhe am Knoten"}
$n \geq 2$ Reservoirs bei Höhen $z_1, \dots, z_n$ nicht alle gleich, mit Knoten $N$ durch Zweige der Widerstände $r_1, \dots, r_n$ verbunden sein, ohne Entzug am Knoten. Genau ein piezometrischer Energiehöhe $h_N$ erfüllt Kontinuität, und er liegt im Intervall $\left[\min_i z_i,\ \max_i z_i\right]$.

Das Theorem gewährleistet, dass das Versuchsverfahren auf $h_N$ mit einer Lösung übereinstimmt, unabhängig vom Wert des ersten Versuches, denn die zu stornierende Funktion ist eintönig und das Zeichen des Ungleichgewichts sagt sofort, ob der nächste Versuch auf oder abgeschaltet wird.

:::dimostrazione
Express Kontinuität als eine einzige Gleichung in $h_N$ und untersuchen seine Monotonizität.

Für real $h$ definieren
$$
\Phi(h) = \sum_{i=1}^{n} \operatorname{sgn}(z_i - h)\,\sqrt{\frac{|z_i - h|}{r_i}} ,
$$
die Summe der in den Knoten gerichteten Durchflussraten. Kontinuität erfordert $\Phi(h_N) = 0$.

Jede Seite ist eine kontinuierliche Funktion von $h$, weil $t \mapsto \operatorname{sgn}(t)\sqrt{|t|}$ kontinuierlich und stark abnimmt, weil $t \mapsto \operatorname{sgn}(t)\sqrt{|t|}$ ist stark wachsende und $h \mapsto z_i - h$ ist stark absteigend. Also $\Phi$ ist kontinuierlich und stark absteigend auf alles $\mathbb{R}$.

Es seien $z_{\min}$ und $z_{\max}$ Mindest- und Höchstquoten. In $h = z_{\min}$ ist jeder Addand größer oder gleich Null und mindestens einer ist positiv, weil die Höhen nicht alle gleich sind; daher $\Phi(z_{\min}) > 0$. $h = z_{\max}$ mit dem gleichen Argument, $\Phi(z_{\max}) < 0$.

Für das Nulltheorem gibt es $h_N \in (z_{\min}, z_{\max})$ mit $\Phi(h_N) = 0$, und die schmale Absenkung sorgt dafür, dass es keine weiteren gibt.
:::
::::

::grafico{f="sqrt(abs(20-x))/27*(2*(x<20)-1)+sqrt(abs(15-x))/39*(2*(x<15)-1)-sqrt(abs(x-5))/20" xmin=5 xmax=21 ymin=-0.31 ymax=0.26 punti="12.71,0,pieno" nomi="h,Φ" titolo="Die Funktion $\Phi$ ist streng monoton fallend. Ihre einzige Nullstelle entspricht der Energiehöhe $h_N$ am Knoten"}

:::osservazione{#verso-ramo-centrale titolo="Durchflussrichtung im mittleren Zweig"}
Für drei Reservoirs in den Höhen $z_A > z_B > z_C$ wird die Strömungsrichtung im mittleren Ast vor der Lösung durch Prüfung $h_N = z_B$ bestimmt. Bei diesem Wert ist der Zweig $B$ ohne Fluss, und Kontinuität erfordert
$$
\sqrt{\frac{z_A - z_B}{r_A}} = \sqrt{\frac{z_B - z_C}{r_C}} .
$$
Vergleichen Sie die beiden Seiten:

- Ist das erste Mitglied kleiner als das zweite, so fordert der Zweig $C$ mehr Durchflussrate als $A$, dann $h_N < z_B$ und der Tank $B$ den Knoten an.
- Wenn das erste Mitglied größer als die zweite ist, kommt von $A$ mehr Durchflussrate als $C$, dann $h_N > z_B$ und der Knoten füttert den Tank $B$;
- Wenn die beiden Seiten gleich sind, tragen $h_N = z_B$ und der mittlere Ast keinen Fluss.

Die drei Gänge werden mit den richtigen Zeichen geschrieben und die Kontinuitätsgleichung wird $Q_A + Q_B = Q_C$ im ersten Fall und $Q_A = Q_B + Q_C$ im zweiten Fall.
:::

## Offene Verästelungsnetze

:::definizione{#rete-ramificata titolo="Offenes Verästelungsnetz"}
Ein **verzweigtes Netz** ist ein Netz, dessen Schema keine geschlossenen Maschen enthält: Von jedem Knoten aus erreicht man die Stromversorgung auf einem einzigen Weg. Die Durchflussrate jedes Zweiges ergibt sich dann aus der Kontinuität, angefangen von den Endknoten und geht zurück zur Quelle: der Durchfluss eines Zweiges ist die Summe der Ausgießungen aller Knoten, die hinter ihm liegen. Hinweis auf die Durchsätze, die Verluste werden durch die Ast-für-Ast-und die piezometrischen Höhen der Knoten durch Abstieg aus dem Tank entlang der Pfade berechnet.
:::

::schema{nodi="S,2,10;A,10,10;B,18,14;C,18,6,-;D,26,14" etichette="18.85,5.15,C" condotte="S-A,0.5,0;A-B,0.4,1;A-C,0.4,2;B-D,0.33,3" acqua="0,7 2,7 2,12 0,12" solidi="0,6 2,6 2,7 0,7" pelo="0,2,12,serbatoio" frecce="18.9,14,20.2,14,;18.9,6,20.2,6,;26.9,14,28.2,14," titolo="Im offenen Verästelungsnetz führt von jedem Knoten genau ein Weg zurück zum Behälter"}

:::osservazione{#dimensionamento-rami titolo="Bemessung eines Leitungszweigs"}
Die Konstruktionsdaten umfassen die Entnahme und den minimalen erforderlichen Druck jedes Knotens $\dfrac{p_{\min}}{\gamma}$. Für einen Zweig, der sich vom Knoten $M$ vom bekannten Energiehöhe $h_M$ bis zum Klemmknoten $V$ bei Höhe $z_V$ erstreckt, ist der verfügbare Höhenverlust
$$
\Delta H_{\mathrm{disp}} = h_M - z_V - \frac{p_{\min}}{\gamma} ,
$$
und der Mindestdurchmesser wird durch die Auferlegung von $r\,Q^2 = \Delta H_{\mathrm{disp}}$ ermittelt, d.h
$$
D \geq \left(\frac{8\,\lambda\,L\,Q^2}{g\,\pi^2\,\Delta H_{\mathrm{disp}}}\right)^{\frac{1}{5}} .
$$
Dann wird der unmittelbar höhere Handelsdurchmesser verwendet und der tatsächliche Verlust, der geringer ist als der verfügbare Verlust, neu berechnet; die Überprüfung schließt sich, indem überprüft wird, ob die Geschwindigkeit im aktuellen Nutzungsbereich zwischen $0{,}5$ und $2\,\mathrm{m/s}$ bleibt.
:::

:::esempio{titolo="Druck an einem Endknoten"}
Ein Tank mit freiem Wasserspiegel bei $100{,}00\,\mathrm{m}$ speist den Stamm $0$ ($r_0 = 571{,}2\,\mathrm{s^2/m^5}$), der $120\,\mathrm{L/s}$ zum Knoten $A$ führt, aus dem die Zweige $A\!-\!B$ ($r_B = 3563\,\mathrm{s^2/m^5}$, $40\,\mathrm{L/s}$) und $A\!-\!C$ ($r_C = 1861\,\mathrm{s^2/m^5}$, $80\,\mathrm{L/s}$) abfahren. Es ist bekannt, dass
$$
h_A = 100{,}00 - 571{,}2 \cdot 0{,}120^2 = 91{,}77\,\mathrm{m} ,
$$
$h_B = 91{,}77 - 3563 \cdot 0{,}040^2 = 86{,}07\,\mathrm{m}$ und $h_C = 91{,}77 - 1861 \cdot 0{,}080^2 = 79{,}86\,\mathrm{m}$. Bei den Knoten $B$ und $C$ in den Höhen $70{,}00\,\mathrm{m}$ und $65{,}00\,\mathrm{m}$ sind die Belastungen $16{,}07\,\mathrm{m}$ und $14{,}86\,\mathrm{m}$ Wassersäulen, d.h. $158\,\mathrm{kPa}$ und $146\,\mathrm{kPa}$.
:::

## Geschlossene Maschennetze

In einem geschlossenen Netz wird jeder Knoten durch mehrere Strecken erreicht, so dass die einzige Kontinuität nicht ausreicht, um die Durchflüsse zu bestimmen, und die Energiebilanz entlang der geschlossenen Stromkreise muss hinzugefügt werden.

:::definizione{#equazioni-ai-nodi titolo="Knotengleichungen"}
In jedem Knoten des Netzes ist der Eingangsstrom gleich dem Ausgangsstrom, also $E_j$, die konzentrierte Verteilung in den Knoten $j$ und nahm das positive Zeichen für die Eingangsstromrate,
$$
\sum_{i \in j} Q_i = E_j .
$$
Auf einem Netz mit $n$ Knoten werden $n - 1$ unabhängige Gleichungen geschrieben, da die Summe aller Gleichungen an Knoten die Gesamtbilanz zwischen den Ein- und Ausgängen ausdrückt und somit keine Informationen hinzufügt.
:::

:::definizione{#equazioni-alle-maglie titolo="Maschengleichungen"}
Wählen Sie eine Richtung um eine geschlossene Schleife und nehmen Zweigentladung als positiv, wenn es dieser Richtung folgt. Da jede Verbindung einen einzigen piezometrischen Energiehöhe hat, ist die algebraische Summe der Höhenverluste um die Schleife Null:
$$
\sum_{i \in \text{Masche}} r_i\,Q_i\,|Q_i| = 0 .
$$
Das Produkt $Q_i |Q_i|$ ersetzt $Q_i^2$, weil der Verlust Zeichen mit dem Richtungswechsel des Volumenstromes ändern muss und $Q_i^2$ bei $Q_i > 0$ wert ist.
:::

::schema{nodi="A,4,16;B,15,16;C,26,16;D,4,5;E,15,5;F,26,5" condotte="A-B,0.38,r_AB;B-C,0.38,r_BC;C-F,0.38,r_CF;E-F,0.38,r_EF;D-E,0.38,r_DE;A-D,0.38,r_AD;B-E,0.38,r_BE" frecce="4,19.5,4,17,Q" etichette="9.5,10.5,maglia I;20.5,10.5,maglia II" titolo="Der Zweig $B\!-\!E$ gehört zu beiden Maschen des Netzes"}

:::osservazione{#numero-di-equazioni titolo="Anzahl unabhängiger Gleichungen"}
Ein Netz mit $l$ Zweigen und $n$ Knoten hat $l$ ungeahnte Durchgänge. Es gibt $n - 1$ unabhängige Knotengleichungen, so dass die Anzahl der Schleifengleichungen benötigt wird
$$
m = l - (n - 1) = l - n + 1 ,
$$
die Zahl der unabhängigen Maschen des Schemas, d. h. der Grundmaschen, die keine anderen in ihnen enthalten. Bei dem Netz von sechs Knoten und sieben Zweigen der Abbildung ergibt sich $m = 7 - 6 + 1 = 2$ entsprechend den beiden Grundmaschen. Das System der $n-1$ Knotengleichungen und der $m$ Maschengleichungen hat so viele Gleichungen wie unbekannt, aber die Maschengleichungen sind quadratisch, also löst es sich für spätere Annäherungen.
:::

## Das Hardy-Cross-Verfahren

:::richiamo{titolo="Newton-Verfahren"}
$F$ werden differenzierbar, mit $F'(x_0) \neq 0$. $F$ durch seine Tangente bei $x_0$ ersetzt, ergibt die Annäherung
$$
x_1 = x_0 - \frac{F(x_0)}{F'(x_0)}
$$
bis zu einer Null von $F$. Siehe Kapitel über Ableitungen und deren Anwendungen in der Mathematischen Analyse 1.
:::

::::teorema{#hardy-cross titolo="Korrektur nach Hardy Cross"}
Sowohl eine Masche in einer festen Richtung, bestehend aus Widerstandszweigen $r_i$ und $Q_i^{(0)}$ eine Verteilung von Durchsätzen, die alle Gleichungen an Knoten erfüllt. Alle Maschendurchsätze der gleichen Menge $\Delta Q$ sind zu korrigieren. Dann bleiben die Gleichungen an den Knoten für jeden $\Delta Q$ erfüllt, und der Wert, der die lineare Annäherung der Maschengleichung abschwächt, ist
$$
\Delta Q = -\,\frac{\displaystyle\sum_i r_i\,Q_i^{(0)}\,\big|Q_i^{(0)}\big|}{2\displaystyle\sum_i r_i\,\big|Q_i^{(0)}\big|} .
$$

Die Formel ist der Schritt der Methode, die die Maschennetze löst: Sie beginnt bei einer beliebigen Verteilung, die mit der Kontinuität vereinbar ist, berechnet $\Delta Q$ Maschen pro Masche, korrigiert die Durchsätze und wiederholt sich, bis $\Delta Q$ unter die festgelegte Toleranz fällt.

:::dimostrazione
Die Idee ist, dass eine gleiche Korrektur auf allen Zweigen des Maschens die Bilanzen an den Knoten nicht verändert und dass die Maschengleichung mit einem Schritt der Newton-Methode gelöst wird.

Jeder Knoten im Netz gehört zu zwei aufeinanderfolgenden Zweigen. Durch das Stricken in der festen Richtung, eine der beiden Ports zum Knoten und die andere führt es weg, so dass die Korrektur $\Delta Q$ tritt in die Bilanz des Knotens einmal mit dem Zeichen und einmal mit dem Zeichen minus und die Summe bleibt unverändert. Die Gleichungen zu den Knoten sind somit erfüllt.

Setzen Sie sich
$$
F(\Delta Q) = \sum_i r_i\left(Q_i^{(0)} + \Delta Q\right)\left|Q_i^{(0)} + \Delta Q\right| ,
$$
die Summe der Verluste um die Schleife nach der Korrektur. Die Funktion $t \mapsto t\,|t|$ ist mit der Ableitung $2|t|$ differenzierbar, so
$$
F'(\Delta Q) = 2\sum_i r_i\left|Q_i^{(0)} + \Delta Q\right| .
$$
Die Schleife Gleichung ist $F(\Delta Q) = 0$. Anwendung Newtons Methode aus $\Delta Q = 0$ gibt
$$
\Delta Q = -\,\frac{F(0)}{F'(0)} = -\,\frac{\sum_i r_i\,Q_i^{(0)}\big|Q_i^{(0)}\big|}{2\sum_i r_i\big|Q_i^{(0)}\big|} ,
$$
die Forderung. Es wird auch darauf hingewiesen, dass $F$ stark wächst, weil die Summe der eng wachsenden Funktionen mit $r_i > 0$, so dass die Strickgleichung hat eine Lösung in $\Delta Q$.
:::
::::

:::osservazione{#procedura-hardy-cross titolo="Rechenverfahren"}
Die Berechnung erfolgt in einer Tabelle mit einer Zeile pro Zweig und den Spalten $r_i$, $Q_i$, $r_i Q_i |Q_i|$ und $r_i |Q_i|$; die beiden letzten Spalten werden im Grunde genommen addiert und $\Delta Q$. Die Schritte sind wie folgt.

- Wählen Sie die positive Richtung um jede Schleife und weisen Sie Zeichen zu den Zweigdurchflussraten.
- Wählen Sie eine anfängliche Flussverteilung, die die Knotengleichungen erfüllt.
- Berechnen $\Delta Q$ aus der Korrekturformel und fügen Sie $\Delta Q$ zu jedem Zweig Durchflussrate, beobachten ihr Zeichen relativ zur Schleife.
- Der Zweig, der zwischen zwei Maschen besteht, erhält die Korrekturen beider Maschen, die jeweils mit ihrem eigenen Zeichen versehen sind.
- Wiederholen Sie bis $|\Delta Q|$ kleiner ist als die angegebene Toleranz, z.B. $1\,\mathrm{L/s}$, oder bis die Summe $\sum r_i Q_i |Q_i|$ kleiner als ein paar Hundertstel Meter ist.

Geben Sie das Stoppkriterium am Anfang an, da es bestimmt, wie viele Stellen des Ergebnisses signifikant sind.
:::

## Pumpe in einem Leitungszweig

:::osservazione{#pompa-in-un-ramo titolo="Leitungszweig mit Pumpe"}
Eine Pumpe in einem Ast liefert dem Medium die Förderhöhe $H_p$, erhöht damit die Gesamtenergiehöhe zwischen dem Saug- und dem Förderabschnitt um $H_p$. Die Balance zwischen den Zweigknoten $M$ und $V$ wird
$$
h_M + H_p = h_V + r\,Q^2 ,
$$
und in die Maschengleichung tritt die Förderhöhe mit dem Begriff $-H_p$ ein, wobei $H_p$ positiv ist, wenn die Pumpe in die Richtung der Fahrt und negativ schiebt, wenn sie in die entgegengesetzte Richtung schiebt. Die von der Pumpe aufgenommene Leistung ist $P = \dfrac{\gamma\,Q\,H_p}{\eta}$ mit $\eta$ Wirkungsgrad der Hebeanlage. Wenn die Förderhöhe nicht konstant ist, wird die charakteristische Kurve $H_p = H_p(Q)$ verwendet und die Bilanz des Zweiges wird nur zu einer Gleichung in $Q$. Es wird auf die langen Leitungen und Hebeanlagen für die charakteristische Kurve und den Betriebspunkt verwiesen.
:::

::schema{nodi="A,3.5,3;N,15,10;V,28,16" condotte="A-N,0.6,tratto 1;N-V,0.5,tratto 2" pompa="9,6.3,P" acqua="0,0 3.5,0 3.5,5 0,5;28,13 32,13 32,18 28,18" solidi="0,-1 3.5,-1 3.5,0 0,0;28,12 32,12 32,13 28,13" pelo="0,3.5,5,aspirazione;28,32,18,mandata" titolo="Beim Durchströmen der Pumpe in einem Leitungszweig steigt die Energiehöhe um $H_p$"}

:::esempio{titolo="Förderhöhe einer Pumpe bei kombinierter Reihen- und Parallelschaltung"}
Eine Pumpe hebt $100\,\mathrm{L/s}$ von einem Tank mit einem Haar bis $10{,}00\,\mathrm{m}$ a eins mit Haar a $50{,}00\,\mathrm{m}$. Das gemeinsame Rohr hat $r_0 = 714\,\mathrm{s^2/m^5}$ und die beiden nachgeschalteten Äste parallel haben einen äquivalenten Widerstand $r_p = 549\,\mathrm{s^2/m^5}$. Die Verluste sind $714 \cdot 0{,}100^2 = 7{,}14\,\mathrm{m}$ und $549 \cdot 0{,}100^2 = 5{,}49\,\mathrm{m}$ wert
$$
H_p = 40{,}00 + 7{,}14 + 5{,}49 = 52{,}63\,\mathrm{m} .
$$
Mit Leistung von $\eta = 0{,}72$ beträgt die aufgenommene Leistung $P = \dfrac{9{,}81 \cdot 0{,}100 \cdot 52{,}63}{0{,}72} = 71{,}7\,\mathrm{kW}$.
:::
