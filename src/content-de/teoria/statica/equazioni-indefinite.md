---
titolo: "Differenzielle Gleichgewichtsbedingungen am Balken"
sommario: "Wie das Gleichgewicht eines infinitesimalen Balkenelements Normalkraft, Querkraft und Biegemoment mit den Streckenlasten verknüpft und wie man daraus die Schnittgrößenverläufe berechnet, zeichnet und überprüft."
---

## Streckenlasten und Balkenelement

Im Kapitel über Schnittgrößen haben wir $N$, $T$ und $M$ für jeden Querschnitt aus dem Gleichgewicht eines der beiden Balkenteile berechnet. Hier betrachten wir das Gleichgewicht eines infinitesimal kurzen Balkenabschnitts. Daraus ergeben sich Differentialgleichungen, die die Schnittgrößen mit den Lasten verknüpfen.

:::richiamo{titolo="Zeichenkonvention für N, T und M"}
Auf einem horizontalen Balken mit der Achse $x$ nach rechts ist die normale Belastung $N$ positiv, wenn der Zug, der Schnitt $T$ ist positiv, wenn er neigt, die Konsule in Richtung der Stunde drehen, ist das Biegemoment $M$ positiv, wenn die unteren Fasern neigen. Auf der rechten Seite eines Balkenabschnitts sind die positiven Eigenschaften daher $N$ nach rechts, $T$ nach unten und $M$ nach hinten; auf der linken Seite nach hinten. Es wird auf die Merkmale der Belastung hingewiesen.
:::

:::definizione{#carichi-distribuiti titolo="Lasten entlang der Achse verteilt"}
Auf einem geraden Balken können drei Arten von Aktionen, die als Funktionen der Assisse $x$ zugeordnet werden, durchgeführt werden:

- die **Querlast** $q(x)$, in $\mathrm{kN/m}$, senkrecht zur Achse und positiv nach unten;
- die **axiale Last** $p(x)$, in $\mathrm{kN/m}$, die entlang der Achse und positiv nach rechts gerichtet ist, d. h. in Richtung der Erhöhung $x$;
- das **verteilte Paar** $m(x)$, im $\mathrm{kN\,m/m}$, positiv gegen den Uhrzeigersinn.

Auf einem Segment der Länge $dx$ geben diese eine Abwärtskraft $q\,dx$, eine Rechtskraft $p\,dx$ und ein Paar $m\,dx$. Das Eigengewicht eines homogenen Balkens ist eine gleichmäßige Last $q$. Das verteilte Drehmoment erscheint, wenn eine Last außerhalb der Achse aufgebracht wird. So entspricht beispielsweise eine axiale Last $p$, die sich entlang der Oberkante im Abstand von $e$ von der Achse verteilt, der gleichen Last, die entlang der Achse zusammen mit dem im Uhrzeigersinn verteilten Paar $m = -p\,e$ aufgebracht wird. In vielen Problemen $p$ und $m$ verschwinden, so dass nur $q$.
:::

:::definizione{#concio titolo="Balkenhülsen"}
Ein **Balkenelement** ist der Abschnitt eines Balkens zwischen den Querschnitten an den Stellen $x$ und $x + dx$. Auf das Element wirken die Streckenlasten dieses Abschnitts und die von den angrenzenden Teilen übertragenen Schnittgrößen. Diese sind $N$, $T$ und $M$ am linken Schnittufer sowie $N + dN$, $T + dT$ und $M + dM$ am rechten Schnittufer. Da sich der gesamte Balken im Gleichgewicht befindet, gilt dies auch für das Balkenelement. Aus seinen Gleichgewichtsbedingungen erhält man beim Grenzübergang $dx \to 0$ die Differentialgleichungen des Gleichgewichts.

::struttura{nodi="S,0,0,-;D,3,0,-" aste="S-D" carichi="S,D,0.55,0.55,q(x)" forze="-1 0,-0.9,0,;0 0,0,0.9,;4 0,0.9,0,;3 0,0,-0.9," coppie="0 0,-1,M;3 0,1,M+dM" etichette="-1.05,0.3,N;-0.35,-0.75,T;4.05,0.3,N+dN;3.6,0.75,T+dT" quote="S,D,dx,1.2" riferimento=0 titolo="Balkenelement zwischen den Querschnitten bei $x$ und $x+dx$ mit positiv angesetzten Schnittgrößen"}

:::

## Differenzielle Gleichgewichtsbedingungen

Schreiben Sie die drei planare Gleichgewichtsgleichungen für das Element und teilen Sie durch seine Länge.

::::teorema{#equazioni-indefinite titolo="Differenzielle Gleichgewichtsbedingungen"}
Betrachten Sie einen geraden horizontalen Balken und ein Intervall $[a, b]$ frei von konzentrierten Kräften und Paaren, über die die verteilten Lasten $p$, $q$ und $m$ kontinuierlich sind. Dann sind $N$, $T$ und $M$ differenzierbar auf $(a, b)$, mit
$$
\frac{dN}{dx} = -p ,
\qquad
\frac{dT}{dx} = -q ,
\qquad
\frac{dM}{dx} = T - m .
$$
Ohne verteilte Paare wird die dritte Gleichung $\dfrac{dM}{dx} = T$. Die Gleichungen heißen *undefiniert* Denn sie sind an jedem Punkt des Weges gültig. Zwei Dinge sind nötig: Von den Lasten werden $N$, $T$ und $M$ durch Integration und von bereits gezogenen Diagrammen werden Steigungen und Kurven kontrolliert. Auf einem Abschnitt mit $q = 4\,\mathrm{kN/m}$ fällt der Schnitt beispielsweise um $4\,\mathrm{kN}$ pro Meter nach rechts.

:::dimostrazione
Das Gleichgewicht zwischen dem $x$ und $x + \Delta x$ und wird gestreckt $\Delta x$ Nein, nein, nein. Auf der linken Seite wirken sie $N(x)$ nach links, $T(x)$ nach oben und $M(x)$ nach Uhr; auf der rechten Seite $N(x + \Delta x)$ nach rechts, $T(x + \Delta x)$ nach unten und $M(x + \Delta x)$ nach gegen den Uhrzeigersinn. Die Gleichungen für horizontale Übertragung, vertikale Übertragung und Rotation um den Schwerpunkt der rechten Seite sind:
$$
\begin{cases}
N(x + \Delta x) - N(x) + \displaystyle\int_x^{x + \Delta x} p(t)\,dt = 0 \\[10pt]
T(x) - T(x + \Delta x) - \displaystyle\int_x^{x + \Delta x} q(t)\,dt = 0 \\[10pt]
M(x + \Delta x) - M(x) - T(x)\,\Delta x + \displaystyle\int_x^{x + \Delta x} q(t)\,(x + \Delta x - t)\,dt + \displaystyle\int_x^{x + \Delta x} m(t)\,dt = 0
\end{cases}
$$
In der dritten Gleichung $T(x)$ ist sie vertikal und hat einen Arm $\Delta x$ im Vergleich zum Pol, also ist ihr Moment stündlich; die Last $q(t)\,dt$ hat einen Arm $x + \Delta x - t$ und einen Zeitwechsel. Die Kräfte des rechten Gesichts gehen durch den Pol und geben keine Zeit.

Es teilt sich jede Gleichung durch $\Delta x$. Für das Theorem des Ganzen, da $p$, $q$, $m$ sind kontinuierlich, $\dfrac{1}{\Delta x}\displaystyle\int_x^{x + \Delta x} q(t)\,dt$ neigt $q(x)$ zu $\Delta x \to 0$, und das gleiche gilt für $p$ und $m$. Der Begriff mit dem Arm ist auf Plus $\max|q| \cdot \dfrac{\Delta x^2}{2}$ in Betrag, dann durch $\Delta x$ Zelte geteilt. Die Zusatzbeziehungen von $N$, $T$, $M$ haben also Grenzen, und bei der Grenze wird sie erreicht
$$
\frac{dN}{dx} + p = 0 ,
\qquad
-\frac{dT}{dx} - q = 0 ,
\qquad
\frac{dM}{dx} - T + m = 0 ,
$$
die drei angegebenen Gleichungen sind.
:::
::::

:::teorema{#equazione-del-momento titolo="Gleichung der zweiten Ordnung für den Moment"}
Unter den Annahmen der Differentialgleichungen verschwinden die verteilten Paare oder sind konstant, dann
$$
\frac{d^2M}{dx^2} = -q .
$$
Es wird durch abgeleitete $\dfrac{dM}{dx} = T - m$ und ersetzt $\dfrac{dT}{dx} = -q$. Der Moment wird dann durch zwei Ergänzungen aus der Last gewonnen, und die beiden Konstanten werden unter zwei Bedingungen von $M$ bestimmt. Mit $q$ Konstante $M(x) = -\dfrac{q\,x^2}{2} + c_1 x + c_2$ und in einem Balken, der extreme Bedingungen unterstützt, geben die Bedingungen $M(0) = 0$ und $M(L) = 0$ $c_2 = 0$ und $c_1 = \dfrac{qL}{2}$.
:::

:::richiamo{titolo="Grundkonzept der vollständigen Berechnung"}
$f$ auf $[a, b]$ kontinuierlich sein lassen und $G$ eine Funktion sein lassen, die $G' = f$ auf $[a, b]$. Dann gilt
$$
\int_a^b f(x)\,dx = G(b) - G(a) .
$$
Siehe das Thema Integrale in Mathematische Analyse 1.
:::

:::teorema{#forma-integrale titolo="Vollständige Form der undefinierten Gleichungen"}
$[a, b]$ sei ein Balkensegment, frei von konzentrierten Kräften und Paaren und von verteilten Paaren. Dann gilt
$$
N(b) - N(a) = -\int_a^b p\,dx ,
\qquad
T(b) - T(a) = -\int_a^b q\,dx ,
\qquad
M(b) - M(a) = \int_a^b T\,dx .
$$
Die Berichte folgen den undefinierten Gleichungen für das Grundtheorem der vollständigen Berechnung. Die Veränderung des Schnittes zwischen zwei Abschnitten ist also das Gegenteil von der resultierenden Belastung zwischen ihnen, und die Veränderung des Moments ist der Bereich, mit Zeichen, des Querkraftverlaufs. In einem Träger mit $L$ Licht mit gleichmäßiger Last $q$ ist der Schnitt $\dfrac{qL}{2}$ in der linken Halterung wert und wird in der Mittenkammer abgesagt; da $M(0) = 0$, der Moment in der Mitte ist die Fläche des Dreiecks, $\dfrac{1}{2} \cdot \dfrac{L}{2} \cdot \dfrac{qL}{2} = \dfrac{qL^2}{8}$.
:::

## Einzelkräfte und Einzelmomente

Eine konzentrierte Kraft ist die Grenze einer auf einen immer kürzeren Abschnitt verteilten Last, die sich aus der Befestigung ergibt. Die inneren Kräfte oder Momente können eine Sprungunauffälligkeit an ihrem Wendepunkt haben.

::::teorema{#salti titolo="Springen in Kräfte und konzentrierte Paare"}
An der Sektion mit Koordinaten $x_0$, eine vertikale Kraft $F$ wirkt, positiv nach unten wie $q$, zusammen mit einer horizontalen Kraft $F_x$, positiv nach rechts, und ein paar $\mathcal{M}$, positiv gegen den Uhrzeigersinn. Die Angabe der linken und rechten Begrenzungen durch $x_0^-$ bzw. $x_0^+$, ergibt
$$
N(x_0^+) - N(x_0^-) = -F_x ,
\qquad
T(x_0^+) - T(x_0^-) = -F ,
\qquad
M(x_0^+) - M(x_0^-) = -\mathcal{M} .
$$
Die Merkmale, die nicht von einer konzentrierten Aktion betroffen sind, sind in $x_0$ kontinuierlich. Unter einer vertikalen Kraft ist der Moment kontinuierlich und der Schnitt hat einen Sprung, unter einem Paar ist der Schnitt kontinuierlich und der Moment hat einen Sprung. Die Lagerreaktionen sind konzentrierte Kräfte und Paare und produzieren Sprünge der gleichen Art. In einem Träger, der die Reaktion $V_A$ der linken Stütze unterstützt, ist eine Kraft nach oben, also $F = -V_A$, und der Schnitt von $0$ auf $T(0^+) = V_A$.

:::dimostrazione
Wenden Sie Gleichgewicht auf das Segment zwischen $x_0 - \varepsilon$ und $x_0 + \varepsilon$ wie in den Beweis der Differentialgleichungen Gleichgewicht, jetzt einschließlich der konzentrierten Lasten bei $x_0$. Vertikale Kräftegleichgewichte geben
$$
T(x_0 - \varepsilon) - T(x_0 + \varepsilon) - F - \int_{x_0 - \varepsilon}^{x_0 + \varepsilon} q\,dt = 0 .
$$
Für $\varepsilon \to 0$ neigt das Integral auf Null, weil $q$ begrenzt ist, und Sie erhalten den Sprung des Schnittes. Ebenso gibt die horizontale Translation den Sprung von $N$. Die Drehung um den Schwerpunkt der rechten Seite enthält $M(x_0 + \varepsilon) - M(x_0 - \varepsilon)$, das Drehmoment $\mathcal{M}$, der Moment von $T(x_0 - \varepsilon)$ mit Arm $2\varepsilon$, das Moment der Kraft $F$ mit Arm $\varepsilon$ und die Volllast der verteilten Lasten; alle Terme außer den ersten beiden neigen zu Null, daher $M(x_0^+) - M(x_0^-) + \mathcal{M} = 0$.
:::
::::

:::osservazione{#punto-angoloso titolo="Knick im Biegemomentenverlauf unter einer Einzelkraft"}
An der Angriffsstelle einer Einzelkraft $F$ ist das Biegemoment stetig. Seine Ableitung, die Querkraft, springt jedoch um $-F$. Das Momentendiagramm für $M$ hat daher einen **Knick**. Wirkt $F$ nach unten, so nimmt die Steigung um $F$ ab. Bei einem einfach gelagerten Balken der Spannweite $5\,\mathrm{m}$ mit einer Einzelkraft $F = 10\,\mathrm{kN}$ im Abstand $2\,\mathrm{m}$ vom Auflager $A$ betragen die Auflagerreaktionen $V_A = 6\,\mathrm{kN}$ und $V_B = 4\,\mathrm{kN}$. Links der Kraft beträgt die Querkraft $6\,\mathrm{kN}$, rechts davon $-4\,\mathrm{kN}$. Das Moment steigt mit der Steigung $6\,\mathrm{kN}$ bis auf $M = 12\,\mathrm{kN\,m}$ unter der Kraft und fällt dann mit der Steigung $-4\,\mathrm{kN}$ bis auf null in $B$.

::struttura{nodi="A,0,0;B,5,0" aste="A-B" vincoli="A,cerniera;B,carrello" forze="2 0,0,-1.2,F" diagramma="0,0,2,0,6*s;2,0,5,0,12-4*s" verso=-1 titolo="Biegemomentenverlauf $M$ ($\mathrm{kN\,m}$) mit $F = 10\,\mathrm{kN}$ und einem Knick unter der Kraft"}

:::

## Randbedingungen

Die Integration der Differentialgleichungen auf einem Segment führt zu beliebigen Konstanten. Die Bindungen und die Konzentration der Lasten liefern die Bedingungen, die sie bestimmen.

:::teorema{#condizioni-al-contorno titolo="Bedingungen für die Konturen aufgrund von Bindungen"}
Die Eigenschaften der Belastung entsprechen an der Spitze des Balkens und an den inneren Gelenken den folgenden Bedingungen, die aus der Regel der Sprünge mit Nullwerten außerhalb des Balkens hervorgehen.

- **Ferne frei** Entladung: $N = 0$, $T = 0$, $M = 0$. Wenn im rechten Extrem $x = L$ eine Kraft $F$ nach unten und ein Paar $\mathcal{M}$ nach unten wirken, dann $T(L^-) = F$ und $M(L^-) = \mathcal{M}$; im linken Extrem $x = 0$ hat man $T(0^+) = -F$ und $M(0^+) = -\mathcal{M}$.
- **Unterstützung** der Enden (Gelenk oder Loslager): $M = 0$, oder $M = \mathcal{M}$ im rechten Extrem und $M = -\mathcal{M}$ im linken Extrem, wenn ein Paar aufgetragen wird. Der Schnitt in der Halterung ist unbekannt und entspricht der Reaktion: $T(0^+) = V_A$ links, $T(L^-) = -V_B$ rechts. Ein Loslager mit vertikaler Reaktion überträgt keine horizontalen Kräfte, also, wenn im äußersten Bereich keine horizontale Kraft aufgebracht wird, ist es $N = 0$ wert.
- **Incastro**: keine Bedingung, da die Bindung alle $N$, $T$ und $M$; die Werte im Incastro geben die Reaktionen.
- Entladen **Innenscharnier**: $M = 0$, weil das Gelenk keinen Moment überträgt.

Für einen Balken, der bei $x = 0$ und $x = L$ einfach unterstützt wird, ohne dass an den Stützen Paare angebracht werden, sind die Momentbedingungen
$$
\begin{cases}
M(0) = 0 \\
M(L) = 0
\end{cases}
$$
und sie genügen, um die beiden Integrationskonstanten in $\dfrac{d^2M}{dx^2} = -q$ zu bestimmen. Für einen Freischwinger werden die beiden Bedingungen auf die Querkraft und den Moment am freien Ende auferlegt.
:::

:::osservazione{#tratti-e-costanti titolo="Abschnittsweise Integration"}
Wenn der Balken Kräfte oder konzentrierte Paare oder eine Last, die das Gesetz ändert, trägt, teilt sich der Balken in **Porträts** mit extremen Stellen an den Stellen, an denen die Last verändert wird. Auf jeder Strecke werden durch die Integration von $\dfrac{dT}{dx} = -q$ und $\dfrac{dM}{dx} = T$ zwei Konstanten eingeführt. Die Bedingungen sind die Bedingungen an der Kontur und die Bedingungen für die Verbindung zwischen benachbarten Abschnitten, d. h. Kontinuität oder bekannter Sprung von $T$ und $M$. Bei einem statisch bestimmten Balken entspricht die Anzahl der Bedingungen der Anzahl der Konstanten, und die Reaktionen werden schließlich als Querkraftsprung in den Stützen gelesen. Ein Träger, der mit einer Kraft in Feldmitte unterstützt wird, hat zwei und vier Konstanten; die Bedingungen sind $M(0) = 0$, $M(L) = 0$, die Kontinuität von $M$ unter der Kraft und dem Sprung $-F$ des Schnittes.
:::

:::esempio{titolo="Frei aufliegender Balken mit Gleichlast"}
Betrachten wir einen Spannstrahl $L = 6\,\mathrm{m}$ mit einem Gelenk bei $A$ ($x = 0$), ein Loslager bei $B$ ($x = 6\,\mathrm{m}$) und eine gleichmäßige Last $q = 4\,\mathrm{kN/m}$.

::struttura{nodi="A,0,0;B,6,0" aste="A-B" vincoli="A,cerniera;B,carrello" carichi="A,B,0.6,0.6,q" quote="A,B,6 m,1" titolo="Einfach gelagerter Balken mit Gleichlast $q = 4\,\mathrm{kN/m}$"}

Integrieren $\dfrac{dT}{dx} = -4$ und $\dfrac{dM}{dx} = T$
$$
T(x) = c_1 - 4x ,
\qquad
M(x) = c_2 + c_1 x - 2x^2 .
$$
Die Bedingungen $M(0) = 0$ und $M(6) = 0$ ergeben $c_2 = 0$ und $6c_1 - 72 = 0$, also $c_1 = 12\,\mathrm{kN}$ und
$$
T(x) = 12 - 4x ,
\qquad
M(x) = 12x - 2x^2 .
$$
Die Reaktionen sind $V_A = T(0) = 12\,\mathrm{kN}$ und $V_B = -T(6) = 12\,\mathrm{kN}$, beide nach oben. Die Querkraft verschwindet bei $x = 3\,\mathrm{m}$, wo das Biegemoment das Maximum von $M = 18\,\mathrm{kN\,m} = \dfrac{qL^2}{8}$ erreicht.

::struttura{nodi="A,0,0;B,6,0" aste="A-B" vincoli="A,cerniera;B,carrello" diagramma="0,0,6,0,12-4*s" segni=1 titolo="Querkraftverlauf $T$ ($\mathrm{kN}$) als Gerade mit Steigung $-q$"}

::struttura{nodi="A,0,0;B,6,0" aste="A-B" vincoli="A,cerniera;B,carrello" diagramma="0,0,6,0,12*s-2*s^2" verso=-1 titolo="Biegemomentenverlauf $M$ ($\mathrm{kN\,m}$) als Parabel mit Maximum bei $T = 0$"}

:::

## Gleichlasten und Dreieckslasten

Wenn die Last auf einem Segment ein Polynom ist, kann es von Hand integriert werden und der Grad jedes Diagramms ist im Voraus bekannt.

:::teorema{#grado-delle-curve titolo="Grad der Diagramme für polynomische Lasten"}
$[a, b]$ sei ein Segment ohne konzentrierte Lasten oder verteilte Paare, auf dem $q$ ein Polynom von Grad $n$ ist. Dann ist auf $[a, b]$ die Querkraft ein Polynom von Grad $n + 1$ und das Moment ein Polynom von Grad $n + 2$. Dies ergibt sich aus den Differentialgleichungen, weil die Integration den Grad eines Polynoms um einen erhöht. Drei Fälle treten häufig auf.

- Entladenes Segment ($q = 0$): konstant $T$ und linear $M$.
- Gleichmäßige Belastung: Linear $T$ und parabolisch $M$.
- Dreieckslast: parabolisch $T$ und kubisch $M$.

Die Grade der Diagramme liefern eine erste Prüfung der Berechnung. So sollte z.B. die berechnete Querkraft über ein entladenes Segment konstant sein und der Moment unter einer gleichmäßigen Last parabolisch sein.
:::

:::esempio{titolo="Kragträger mit dreieckiger Last"}
Ein Lichtregal $L$ ist in $A$ ($x = 0$) eingeklemmt und in $B$ ($x = L$) frei; die Last ist $q_0$ im Inkastro und nimmt linear bis Null im freien Extrem ab, $q(x) = q_0\left(1 - \dfrac{x}{L}\right)$. Die extreme freie ist leer, also sind es $T(L) = 0$ und $M(L) = 0$. Integration von $x$ zu $L$ man erhält
$$
T(x) = \int_x^L q(t)\,dt = \frac{q_0\,(L - x)^2}{2L} ,
\qquad
M(x) = -\int_x^L T(t)\,dt = -\frac{q_0\,(L - x)^3}{6L} .
$$
Das Moment ist negativ, dh die oberen Fasern neigen, und sein Betrag ist im Inkastro, $M(0) = -\dfrac{q_0 L^2}{6}$. Für $q_0 = 6\,\mathrm{kN/m}$ und $L = 3\,\mathrm{m}$ es gilt $M(0) = -9\,\mathrm{kN\,m}$; die Reaktionen sind $V_A = T(0) = \dfrac{q_0 L}{2} = 9\,\mathrm{kN}$, nach oben und der Moment reagiert $M_A = 9\,\mathrm{kN\,m}$, gegen den Uhrzeigersinn, weil unter dem Paar $M_A$ der Moment springt von $0$ zu $-M_A$.

::struttura{nodi="A,0,0;B,3,0" aste="A-B" vincoli="A,incastro,180" diagramma="0,0,3,0,-(3-s)^3/3" verso=-1 titolo="Biegemomentenverlauf $M$ ($\mathrm{kN\,m}$) des Kragträgers mit $q_0 = 6\,\mathrm{kN/m}$ als kubische Kurve auf der Oberseite bei den Zugfasern"}

:::

:::esempio{titolo="Träger mit dreieckiger Last"}
Betrachten Sie einen einfach gestützten Balken von Spannweite $L$ mit Last $q(x) = \dfrac{q_0\,x}{L}$, Null bei $A$ und gleich $q_0$ bei $B$. Zweimalige Integration mit $M(0) = 0$ gibt
$$
T(x) = c_1 - \frac{q_0\,x^2}{2L} ,
\qquad
M(x) = c_1 x - \frac{q_0\,x^3}{6L} ,
$$
und der Zustand $M(L) = 0$ gibt $c_1 = \dfrac{q_0 L}{6}$. Die Reaktionen sind $V_A = \dfrac{q_0 L}{6}$ und $V_B = -T(L) = \dfrac{q_0 L}{3}$. Der resultierende $\dfrac{q_0 L}{2}$ ist im Verhältnis $1 : 2$ geteilt, weil er zwei Drittel des Weges entlang der Spannweite wirkt. Der Schnitt bricht in $x = \dfrac{L}{\sqrt{3}} \approx 0{,}577\,L$, bewegt sich in Richtung des äußersten geladen. Für $q_0 = 6\,\mathrm{kN/m}$ und $L = 6\,\mathrm{m}$ es gilt $T(x) = 6 - \dfrac{x^2}{2}$, die in $x = 2\sqrt{3} \approx 3{,}46\,\mathrm{m}$.

::struttura{nodi="A,0,0;B,6,0" aste="A-B" vincoli="A,cerniera;B,carrello" diagramma="0,0,6,0,6-s^2/2" segni=1 titolo="Querkraftverlauf $T$ ($\mathrm{kN}$) bei Dreieckslast als Parabel mit Nullstelle in $x = 2\sqrt{3}\,\mathrm{m}$"}

:::

## Trapezförmige, parabolische und sinusförmige Lasten

Die Differentialgleichungen sind in den Lasten linear. Die Querkraft und der Moment, die durch eine Summe von Lasten erzeugt werden, entsprechen somit den Summen der Querkraft und des Moments, die durch die einzelnen Lasten erzeugt werden.

:::esempio{titolo="Trapezlast"}
Eine Trapezladung, die $q_A$ in $A$ und $q_B$ in $B$ wert ist, hat Gesetz
$$
q(x) = q_A + \left(q_B - q_A\right)\frac{x}{L} ,
$$
und ist die Summe aus einer einheitlichen Last von $q_A$ und einer dreieckigen Last von $A$ und $q_B - q_A$ in $B$. Für einen einfach gestützten Balken sind die Reaktionen daher
$$
V_A = \frac{q_A L}{2} + \frac{(q_B - q_A)\,L}{6} = \frac{(2q_A + q_B)\,L}{6} ,
\qquad
V_B = \frac{(q_A + 2q_B)\,L}{6} .
$$
Der Schnitt ist ein Polynom zweiter Klasse, und der Punkt, an dem er abgesagt wird, ist die Wurzel der Gleichung $V_A - q_A x - \dfrac{(q_B - q_A)\,x^2}{2L} = 0$ zwischen $0$ und $L$. Mit $q_A = q_B$ wird die gleichmäßige Last wiedergefunden.
:::

:::esempio{titolo="Parabolische Last"}
Die Last $q(x) = \dfrac{4q_0\,x\,(L - x)}{L^2}$ ist an den Enden gleich Null und erreicht $q_0$ bei mittlerer Spannweite, was zu $\dfrac{2}{3}\,q_0 L$ führt. Für einen einfach gestützten Balken gibt die Integration mit $M(0) = 0$ und $M(L) = 0$
$$
T(x) = \frac{q_0 L}{3} - \frac{2q_0\,x^2}{L} + \frac{4q_0\,x^3}{3L^2} ,
\qquad
M(x) = \frac{q_0 L\,x}{3} - \frac{2q_0\,x^3}{3L} + \frac{q_0\,x^4}{3L^2} .
$$
Die Querkraft ist kubisch und das Moment ist quartic. Durch Symmetrie verschwindet die Querkraft in der Feldmitte, wo der Moment seinen maximalen Wert $\dfrac{5\,q_0 L^2}{48}$ erreicht.
:::

:::esempio{titolo="Sinusförmige Last"}
Für einen einfach gestützten Balken kann die Last $q(x) = q_0 \sin\dfrac{\pi x}{L}$ mit den Stammfunktionen von Sinus und Kosinus integriert werden:
$$
T(x) = \frac{q_0 L}{\pi}\cos\frac{\pi x}{L} + c_1 ,
\qquad
M(x) = \frac{q_0 L^2}{\pi^2}\sin\frac{\pi x}{L} + c_1 x + c_2 .
$$
Die Bedingungen $M(0) = 0$ und $M(L) = 0$ geben $c_2 = 0$ und $c_1 L = 0$, also $c_1 = 0$. Das Moment hat die gleiche Form wie die Last, mit maximal $\dfrac{q_0 L^2}{\pi^2}$ bei Feldmitte, und die Lagerreaktionen sind $\dfrac{q_0 L}{\pi}$. Eine beliebige Last auf einem einfach unterstützten Balken kann in einer Reihe von Termen $\sin\dfrac{k\pi x}{L}$ erweitert werden, von denen jeder auf die gleiche Weise behandelt werden kann.
:::

## Maximales Biegemoment

Die Größenverteilung eines Balkens erfordert den maximalen Wert von $|M|$. Die Differentialgleichungen identifizieren die zu untersuchenden Abschnitte.

:::teorema{#momento-massimo titolo="Maximale Zeitposition"}
Sowohl $[a, b]$ ein Stück ohne konzentrierte Aktionen und ohne verteilte Paare. An den inneren Stellen, an denen $T = 0$ der Moment stilvoll ist; wenn in einem solchen Punkt $q > 0$ der Moment relativ begrenzt ist, weil $\dfrac{d^2M}{dx^2} = -q < 0$. Auf dem gesamten Balken sind also höchstens und mindestens $M$ zwischen drei Arten von Abschnitten zu finden:

- Innenpunkte der Segmente, in denen $T = 0$;
- Teile, bei denen das Scherzeichen bei einem Sprung, bei einer Punktlast oder einer Zwischenstütze verändert wird;
- die Enden der Segmente, einschließlich der Balkenenden und Punkte, an denen ein aufgetragenes Paar einen Sprung in einem Moment verursacht.

Das Ergebnis ergibt sich aus $\dfrac{dM}{dx} = T$ und der extreme Wert Theorem auf $M$ auf jedem Segment angewendet. Bei verteilten Paaren, $\dfrac{dM}{dx} = T - m$, so dass die stationären Punkte sind diejenigen, wo $T = m$. Um den Maximalwert zu finden, ersetzen Sie die Koordinaten in $M$ oder verwenden Sie die integrale Form, um den Bereich unter dem Querkraftdiagramm zwischen einem Ende und dem betreffenden Punkt zu bewerten. Für den einfach gestützten Balken unter dreieckiger Last $q(x) = \dfrac{q_0\,x}{L}$ verschwindet die Querkraft bei $x = \dfrac{L}{\sqrt{3}}$, wobei
$$
M_{\max} = \frac{q_0 L}{6} \cdot \frac{L}{\sqrt{3}} - \frac{q_0}{6L} \cdot \frac{L^3}{3\sqrt{3}} = \frac{q_0 L^2}{9\sqrt{3}} \approx 0{,}064\,q_0 L^2 .
$$
:::

:::attenzione
Der Punkt, an dem der Schnitt storniert, zeigt eine relative Obergrenze des Augenblicks an, die von der Obergrenze von $|M|$ auf dem Balken abweichen kann. In einem Lichtregal $L$ mit einer einheitlichen Last $q$, in $x = 0$ eingeklemmt, hat man $T(x) = q\,(L - x)$, die nur im freien Extrem abgesagt wird, wo $M = 0$; der Höchstwert von $|M|$ ist $\dfrac{qL^2}{2}$ und ist im Inkasso, am Ende des Abschnitts. In den Balken mit Überhängen ist der negative Moment auf der Stütze mit dem größten positiven der Kampanie zu vergleichen.
:::

## Schnittgrößenverläufe zeichnen und prüfen

Die Differentialgleichungen können verwendet werden, um die Diagramme aus einigen Werten zu zeichnen und Diagramme zu überprüfen, die durch die Aufnahme von Teilen des Balkens im Gleichgewicht erhalten werden.

:::osservazione{#regole-dei-diagrammi titolo="Regeln für die Diagramme von T und M"}
Wenn es keine verteilten Paare gibt, geben die Differentialgleichungen, Sprungverhältnisse und Randbedingungen folgende Eigenschaften.

- Die Steigung des Querkraftverlaufs ist $-q$, so dass in den Abflussabschnitten $T$ konstant ist, unter einer gleichmäßigen Belastung ist eine Gerade, die nach rechts abfällt.
- Die Steigung des Momentenverlaufs ist $T$, also wo $T > 0$ der Moment nach rechts wächst, wo $T < 0$ abnimmt, wo $T = 0$ die Tangente horizontal ist.
- Die Konkavität des Moments hängt von der Last ab, da $\dfrac{d^2M}{dx^2} = -q$; daher mit $q > 0$ die Funktion $M$ konkav ist. Da das Diagramm auf der Seite der ausgestreckten Fasern mit positiven Werten unter der Achse gezeichnet wird, hat die Kurve die Konkavität nach oben, das heißt gegen die Last.
- Unter einer konzentrierten Kraft $T$ Springen $-F$ und $M$ hat einen winkeligen Punkt; unter einem Paar $\mathcal{M}$ Antihzeit $M$ Springen $-\mathcal{M}$ und $T$ ist kontinuierlich.
- An entladenen freien Enden, Ende Pin odes Loslagersn und inneren Gelenken ist der Moment Null, es sei denn, ein Paar wird dort angewendet.
- Die Änderung in $M$ zwischen zwei Abschnitten ist der unter dem Querkraftdiagramm zwischen ihnen signierte Bereich.
:::

:::esempio{titolo="Diagramme eines Balkens mit Überhang"}
Ein Balken hat ein Gelenk in $A$ ($x = 0$), ein Loslager in $B$ ($x = 4\,\mathrm{m}$) und einen Sprung bis zum äußersten freien $C$ ($x = 6\,\mathrm{m}$), wo die Kraft $F = 4\,\mathrm{kN}$ nach unten wirkt.

::struttura{nodi="A,0,0;B,4,0;C,6,0" aste="A-C" vincoli="A,cerniera;B,carrello" forze="C,0,-1.5,F" quote="A,B,4 m,1;B,C,2 m,1" titolo="Balken mit Kragarm und Kraft $F = 4\,\mathrm{kN}$ am freien Ende"}

Es gibt keine verteilten Lasten, also in jedem der Abschnitte $AB$ und $BC$ Der Schnitt ist konstant und der Moment linear. Im freien Extrem $T(6^-) = F = 4\,\mathrm{kN}$ und $M(6) = 0$; nach links mit Steigung $4\,\mathrm{kN}$ ist der Moment $B$ $M(4) = 0 - 4 \cdot 2 = -8\,\mathrm{kN\,m}$ wert. In $A$ ist der Moment null, so dass auf dem Abschnitt $AB$ das Moment ist die Gerade von $0$ bis $-8\,\mathrm{kN\,m}$, mit Steigung $T = -2\,\mathrm{kN}$. Der Querkraftsprung in $B$ beträgt $4 - (-2) = 6\,\mathrm{kN}$, also $V_B = 6\,\mathrm{kN}$ nach oben und $V_A = T(0^+) = -2\,\mathrm{kN}$ nach unten, d. h. $2\,\mathrm{kN}$ nach unten. Die Drehung um $A$ bestätigt das Ergebnis: $6 \cdot 4 - 4 \cdot 6 = 0$.

::struttura{nodi="A,0,0;B,4,0;C,6,0" aste="A-C" vincoli="A,cerniera;B,carrello" diagramma="0,0,4,0,-2;4,0,6,0,4" segni=1 titolo="Querkraftverlauf $T$ ($\mathrm{kN}$), abschnittsweise konstant mit Sprung um $6\,\mathrm{kN}$ in $B$"}

::struttura{nodi="A,0,0;B,4,0;C,6,0" aste="A-C" vincoli="A,cerniera;B,carrello" diagramma="0,0,4,0,-2*s;4,0,6,0,-8+4*s" verso=-1 titolo="Biegemomentenverlauf $M$ ($\mathrm{kN\,m}$), abschnittsweise linear auf der Seite der oberen Fasern"}

:::
