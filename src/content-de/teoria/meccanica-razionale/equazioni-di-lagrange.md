---
titolo: "Lagrange-Gleichungen"
sommario: "Wie man aus kinetischer Energie und Potenzial in verallgemeinerten Koordinaten die Bewegungsgleichungen eines holonomen Systems mit idealen Bindungen aufstellt und erste Integrale erkennt."
---

## Holonome Systeme mit idealen Bindungen

Die Impuls- und Drehimpulsbilanzen enthalten die unbekannten Zwangskräfte. Bei einem Mehrkörpersystem muss man die Bilanzen für jeden Körper einzeln aufstellen. Daher wächst die Anzahl der Gleichungen mit der Anzahl der Bindungen. Das Lagrange-Verfahren eliminiert die Reaktionskräfte idealer Bindungen von vornherein. Es verbleiben so viele Gleichungen, wie das System Freiheitsgrade hat.

:::richiamo{titolo="Generalisierte Koordinaten und virtuelle Verschiebungen"}
Ein System von $N$ Punkten $P_1, \dots, P_N$, das holonischen Bindungen mit $n$ Grad Freiheit unterliegt, erlaubt eine so genannte "Magnesian-Koordinaten" von $q_1, \dots, q_n$
$$
P_i = P_i(q_1, \dots, q_n, t) ,
\qquad i = 1, \dots, N ,
$$
mit der Matrix der Ableitungen $\dfrac{\partial P_i}{\partial q_h}$ von Rang $n$. Die Geschwindigkeit des Punktes $P_i$ und seine virtuelle Verschiebung sind
$$
\vec{v}_i = \sum_{h=1}^{n} \frac{\partial P_i}{\partial q_h}\,\dot{q}_h + \frac{\partial P_i}{\partial t} ,
\qquad
\delta P_i = \sum_{h=1}^{n} \frac{\partial P_i}{\partial q_h}\,\delta q_h ,
$$
wenn die Zuschläge $\delta q_1, \dots, \delta q_n$ willkürlich und unabhängig sind und die Zeit festgehalten wird. Es wird auf die Bindungen, die Freiheitsgrade und die Granatäpfel-Koordinaten hingewiesen.
:::

:::definizione{#vincoli-ideali titolo="Ideale Bindungen"}
Die Bindungen eines Systems werden als **ideal** oder *perfekt* bezeichnet, wenn die Lagerreaktionen $\vec{\Phi}_1, \dots, \vec{\Phi}_N$ bei jeder virtuellen Verschiebung der besetzten Konfiguration keine virtuelle Arbeit leisten:
$$
\sum_{i=1}^{N} \vec{\Phi}_i \cdot \delta P_i = 0
\qquad
\text{für alle } (\delta q_1, \dots, \delta q_n) .
$$
Die häufigsten glatten bilateralen Bindungen sind ideal, da in jedem von ihnen die Reaktion orthogonal auf die virtuellen Verschiebungen erlaubt ist: die Reaktion einer glatten Führung ist orthogonal auf die Führung, die eines festen Gelenks an einem Punkt, der nicht bewegt, die eines nicht erweiterbaren Strings gegenüberliegenden Komponenten an den beiden Endpunkten eines Segments von konstanter Länge angewendet wird. Das reine Rollen einer Scheibe auf einer festen Führung ist auch eine ideale Bindung, da die Reaktion am Kontaktpunkt angewendet wird, der im Akt der Bewegung Nullgeschwindigkeit hat.

::grafico{assi=0 uguale=1 linee="-0.6,-0.2 5.4,1.8" vettori="2.4,0.8,3.75,1.25,δP;2.4,0.8,1.77,2.69,Φ" punti="2.4,0.8,pieno,P" etichette="4.4,1.1,guida liscia" xmin=-1 xmax=5.8 ymin=-0.8 ymax=3.2 titolo="Punkt auf glatter Führung. Die Zwangskraft $\vec{\Phi}$ steht senkrecht zur Führung, die virtuelle Verschiebung $\delta P$ verläuft tangential. Daher gilt $\vec{\Phi} \cdot \delta P = 0$"}
:::

::::teorema{#relazione-simbolica titolo="Symbolische Grundgleichung der Dynamik"}
Betrachten Sie ein holonomes System mit idealen Bindungen, mit aktiven Kräften $\vec{F}_1, \dots, \vec{F}_N$ an den Punkten $P_1, \dots, P_N$ angewendet. Während der Bewegung, in jedem Augenblick und für jede virtuelle Verschiebung der Konfiguration besetzt,
$$
\sum_{i=1}^{N} \big( \vec{F}_i - m_i \vec{a}_i \big) \cdot \delta P_i = 0 .
$$
Die Beziehung enthält allein die aktiven Kräfte, daher ist sie der Ausgangspunkt für die Gewinnung von bewegungsfreien Gleichungen der Zwangskräfte. Im statischen Fall sind alle Beschleunigungen Null und das Prinzip der virtuellen Arbeit, behandelt im Thema virtuelle Arbeit und das Potential, wird wiederhergestellt.

:::dimostrazione
Für jeden Punkt des Systems Newtons Gesetz ist geschrieben, die Trennung der aktiven Kräfte von den Bindungen Reaktionen,
$$
m_i \vec{a}_i = \vec{F}_i + \vec{\Phi}_i ,
\qquad i = 1, \dots, N .
$$
Die $i$-te Gleichheit wird skalar mit der virtuellen Verschiebung $\delta P_i$ multipliziert und über $i$ summiert, was
$$
\sum_{i=1}^{N} \big( \vec{F}_i - m_i \vec{a}_i \big) \cdot \delta P_i + \sum_{i=1}^{N} \vec{\Phi}_i \cdot \delta P_i = 0 .
$$
Die Bindungen sind ideal durch Voraussetzung, daher ist die zweite Summe Null, und die angegebene Beziehung bleibt.
:::
::::

## Kinetische Energie in generalisierten Koordinaten

:::definizione{#matrice-cinetica titolo="Massenmatrix und Struktur der kinetischen Energie"}
In der kinetischen Energie $T = \dfrac{1}{2}\displaystyle\sum_{i=1}^{N} m_i\,v_i^2$ wird der Ausdruck für die Geschwindigkeit in Lagrange-Koordinaten ersetzt. Die Quadrate erweitern
$$
T = T_2 + T_1 + T_0 ,
$$
bei den drei Summen der zweiten, ersten und Nullgrade in den allgemeinen Geschwindigkeiten:
$$
T_2 = \frac{1}{2} \sum_{h,k=1}^{n} a_{hk}(q, t)\,\dot{q}_h\,\dot{q}_k ,
\qquad
T_1 = \sum_{h=1}^{n} b_h(q, t)\,\dot{q}_h ,
\qquad
T_0 = c(q, t) ,
$$
mit den Koeffizienten
$$
a_{hk} = \sum_{i=1}^{N} m_i\,\frac{\partial P_i}{\partial q_h} \cdot \frac{\partial P_i}{\partial q_k} ,
\qquad
b_h = \sum_{i=1}^{N} m_i\,\frac{\partial P_i}{\partial q_h} \cdot \frac{\partial P_i}{\partial t} ,
\qquad
c = \frac{1}{2} \sum_{i=1}^{N} m_i \left| \frac{\partial P_i}{\partial t} \right|^2 .
$$
Die symmetrische Matrix $\mathbb{A}(q, t) = (a_{hk})$ ist die **kinetische Matrix** des Systems. Wenn die Bindungen festgelegt sind, hängen die Funktionen $P_i$ nicht von der Zeit ab, daher $b_h = 0$ und $c = 0$ und die kinetische Energie reduziert sich auf die quadratische Form $T = T_2$. Die Terme $T_1$ und $T_0$ erscheinen daher nur mit beweglichen Bindungen, wie z.B. einer Anleitung, die sich mit einer vorgeschriebenen Winkelgeschwindigkeit dreht.
:::

::::teorema{#definita-positiva titolo="Die Massenmatrix ist positiv definit"}
Für jede Konfiguration und jeden Augenblick erfüllt die quadratische Form, die mit $\mathbb{A}$ verbunden ist
$$
\sum_{h,k=1}^{n} a_{hk}\,\lambda_h\,\lambda_k > 0
\qquad
\text{für alle } (\lambda_1, \dots, \lambda_n) \neq (0, \dots, 0) .
$$
Die Matrix $\mathbb{A}$ ist daher invertibel, und dies ermöglicht es, Lagrange-Gleichungen für die Beschleunigungen $\ddot{q}_h$ zu lösen.

:::dimostrazione
Aus der Definition der Koeffizienten $a_{hk}$, die die Reihenfolge der Summen,
$$
\sum_{h,k=1}^{n} a_{hk}\,\lambda_h\,\lambda_k
= \sum_{i=1}^{N} m_i \left( \sum_{h=1}^{n} \frac{\partial P_i}{\partial q_h}\,\lambda_h \right) \cdot \left( \sum_{k=1}^{n} \frac{\partial P_i}{\partial q_k}\,\lambda_k \right)
= \sum_{i=1}^{N} m_i \left| \sum_{h=1}^{n} \frac{\partial P_i}{\partial q_h}\,\lambda_h \right|^2 .
$$
Jeder Summand ist nicht negativ, daher ist die Summe nur Null, wenn der Vektor $\displaystyle\sum_h \frac{\partial P_i}{\partial q_h}\,\lambda_h$ für jeden $i$ Null ist. Dieser Vektor ist die virtuelle Verschiebung, die den Schritten $\delta q_h = \lambda_h$ entspricht; da die Matrix der Ableitungen $\dfrac{\partial P_i}{\partial q_h}$ Rang $n$ hat, ist die einzige Möglichkeit, alle diese Vektoren verschwinden zu lassen, $\lambda_1 = \dots = \lambda_n = 0$ zu nehmen. Die quadratische Form ist daher positiv auf jedem Nicht-Null-Vektor.
:::
::::

:::esempio{titolo="Massenmatrix eines Stabs mit einem geführten Ende"}
Die gleichmäßige Stange $AB$, Masse $m$ und Länge $2\ell$, hat den Endpunkt $A$ auf einer glatten horizontalen Führung und dreht sich in der vertikalen Ebene um $A$. Die Abszisse $x$ von $A$ und der Winkel $\vartheta$, den der Stab mit der nach unten senkrechten bildet, werden als Lagrange-Koordinaten gewählt.

::struttura{nodi="A,2,0;B,3.376,-1.966" aste="A-B" vincoli="A,carrello,90" linee="-0.6,0 5.2,0" tratteggi="2,0 2,-2.3" punti="0,0,O;2.688,-0.983,G,baricentro" etichette="2.26,-1.1,ϑ" quote="0 0,A,x,-0.62" titolo="Stab mit dem Ende $A$ auf einer waagerechten Führung. Seine zwei Freiheitsgrade beschreibt man mit den verallgemeinerten Koordinaten $x$ und $\vartheta$"}

Der Schwerpunkt $G$ ist der Mittelpunkt der Stange, daher
$$
G - O = (x + \ell\sin\vartheta)\,\hat{\imath} - \ell\cos\vartheta\,\hat{\jmath} ,
\qquad
\vec{v}_G = (\dot{x} + \ell\dot{\vartheta}\cos\vartheta)\,\hat{\imath} + \ell\dot{\vartheta}\sin\vartheta\,\hat{\jmath} .
$$
Das Trägheitsmoment der Stange in Bezug auf die Achse durch $G$ orthogonal zur Ebene der Bewegung ist $I_G = \dfrac{1}{12}\,m\,(2\ell)^2 = \dfrac{1}{3}\,m\,\ell^2$, wie in dem Thema über die Geometrie der Massen erhalten. Durch König's Theorem ist die kinetische Energie die Summe der der Mitte der Masse und der relativen Rotationsbewegung, daher
$$
T = \frac{1}{2}\,m\,v_G^2 + \frac{1}{2}\,I_G\,\dot{\vartheta}^2
= \frac{1}{2}\,m\,\dot{x}^2 + \frac{2}{3}\,m\,\ell^2\,\dot{\vartheta}^2 + m\,\ell\,\dot{x}\,\dot{\vartheta}\cos\vartheta .
$$
Die Bindungen sind festgelegt, daher $T = T_2$ und die kinetische Matrix wird direkt aus den Koeffizienten abgelesen:
$$
\mathbb{A}(\vartheta) =
\begin{pmatrix}
m & m\,\ell\cos\vartheta \\[4pt]
m\,\ell\cos\vartheta & \dfrac{4}{3}\,m\,\ell^2
\end{pmatrix} .
$$
Sein Determinant ist $\dfrac{4}{3}\,m^2\,\ell^2 - m^2\,\ell^2\cos^2\vartheta$, was für jeden $\vartheta$ positiv ist, weil $\cos^2\vartheta \le 1 < \dfrac{4}{3}$, in Übereinstimmung mit dem Theorem auf der kinetischen Matrix.
:::

## Die Lagrange-Gleichungen

:::richiamo{titolo="Satz von Schwarz"}
Wenn eine Funktion mehrerer Variablen stetige zweite Ableitungen auf einer offenen Menge hat, dann hängen die gemischten zweiten Ableitungen nicht von der Reihenfolge der Differenzierung ab. Siehe das Thema partielle Ableitungen und Differenzierbarkeit der Mathematischen Analyse 2.
:::

::::teorema{#equazioni-di-lagrange titolo="Lagrange-Gleichungen"}
Betrachten Sie ein holonomes System mit $n$ Freiheitsgraden, mit idealen Bindungen, mit kinetischer Energie $T$ in den Lagrange-Koordinaten $q_1, \dots, q_n$ ausgedrückt. Setzen Sie sich
$$
Q_h = \sum_{i=1}^{N} \vec{F}_i \cdot \frac{\partial P_i}{\partial q_h} ,
\qquad h = 1, \dots, n ,
$$
wobei $Q_h$ der **Lagrange-Anteil der aktiven Last** in Bezug auf die Koordinaten $q_h$ ist. Dann während der Bewegung die $n$ Gleichungen
$$
\begin{cases}
\dfrac{d}{dt}\dfrac{\partial T}{\partial \dot{q}_1} - \dfrac{\partial T}{\partial q_1} = Q_1 \\[8pt]
\phantom{xxxx} \vdots \\[4pt]
\dfrac{d}{dt}\dfrac{\partial T}{\partial \dot{q}_n} - \dfrac{\partial T}{\partial q_n} = Q_n
\end{cases}
$$
Die Zahl der Gleichungen ist gleich der Anzahl der Freiheitsgrade, und die Reaktionen der idealen Bindungen erscheinen nicht: Um die Bewegung zu schreiben, genügt also die kinetische Energie und die aktiven Kräfte. Für die Stab mit dem äußersten auf einem Führer, mit der einzigen Kraft Gewicht, werden die beiden Gleichungen durch die Ableitung der bereits berechneten Expression von $T$ abgeleitet.

:::dimostrazione
Im symbolischen Verhältnis der Dynamik wird der Ausdruck der virtuellen Verschiebung $\delta P_i = \displaystyle\sum_h \frac{\partial P_i}{\partial q_h}\,\delta q_h$ ersetzt und die Reihenfolge der Summen wird ausgetauscht:
$$
\sum_{h=1}^{n} \left[ \sum_{i=1}^{N} \vec{F}_i \cdot \frac{\partial P_i}{\partial q_h} - \sum_{i=1}^{N} m_i \vec{a}_i \cdot \frac{\partial P_i}{\partial q_h} \right] \delta q_h = 0 .
$$
Die Erhöhungen $\delta q_h$ sind willkürlich und unabhängig, daher ist jeder Koeffizient der Summe Null, das heißt
$$
\sum_{i=1}^{N} m_i \vec{a}_i \cdot \frac{\partial P_i}{\partial q_h} = Q_h ,
\qquad h = 1, \dots, n .
$$
Es bleibt, in der linken Seite einen Ausdruck zu erkennen, der allein mit der kinetischen Energie aufgebaut wurde. Von der Formel der Geschwindigkeit in Lagrange-Koordinaten, in denen $\dfrac{\partial P_i}{\partial q_k}$ und $\dfrac{\partial P_i}{\partial t}$ von $q$ und $t$, aber nicht von den allgemeinen Geschwindigkeiten, differenziert in Bezug auf $\dot{q}_h$ gibt
$$
\frac{\partial \vec{v}_i}{\partial \dot{q}_h} = \frac{\partial P_i}{\partial q_h} .
$$
Unterschiedlich zu $\dfrac{\partial P_i}{\partial q_h}$ in Bezug auf die Zeit entlang der Bewegung und $\vec{v}_i$ in Bezug auf $q_h$ gibt die beiden Ausdrücke
$$
\frac{d}{dt}\frac{\partial P_i}{\partial q_h} = \sum_{k=1}^{n} \frac{\partial^2 P_i}{\partial q_k \, \partial q_h}\,\dot{q}_k + \frac{\partial^2 P_i}{\partial t \, \partial q_h} ,
\qquad
\frac{\partial \vec{v}_i}{\partial q_h} = \sum_{k=1}^{n} \frac{\partial^2 P_i}{\partial q_h \, \partial q_k}\,\dot{q}_k + \frac{\partial^2 P_i}{\partial q_h \, \partial t} ,
$$
die mit dem Satz von **Schwarz** übereinstimmen, da die gemischten zweiten Ableitungen gleich sind. Daher
$$
\frac{d}{dt}\frac{\partial P_i}{\partial q_h} = \frac{\partial \vec{v}_i}{\partial q_h} .
$$
Das Produkt $m_i \vec{v}_i \cdot \dfrac{\partial P_i}{\partial q_h}$ wird jetzt im Vergleich zur Zeit abgeleitet und der Term wird durch Beschleunigung isoliert:
$$
m_i \vec{a}_i \cdot \frac{\partial P_i}{\partial q_h}
= \frac{d}{dt}\left( m_i \vec{v}_i \cdot \frac{\partial P_i}{\partial q_h} \right) - m_i \vec{v}_i \cdot \frac{d}{dt}\frac{\partial P_i}{\partial q_h} .
$$
In der ersten Summe $\dfrac{\partial P_i}{\partial q_h} = \dfrac{\partial \vec{v}_i}{\partial \dot{q}_h}$ wird und in der zweiten $\dfrac{d}{dt}\dfrac{\partial P_i}{\partial q_h} = \dfrac{\partial \vec{v}_i}{\partial q_h}$ verwendet, daher
$$
m_i \vec{a}_i \cdot \frac{\partial P_i}{\partial q_h}
= \frac{d}{dt}\frac{\partial}{\partial \dot{q}_h}\left( \frac{1}{2}\,m_i\,v_i^2 \right) - \frac{\partial}{\partial q_h}\left( \frac{1}{2}\,m_i\,v_i^2 \right) .
$$
Die Summe über $i$ von $1$ bis $N$ wird übernommen. Die Summe der kinetischen Energien der einzelnen Punkte ist die kinetische Energie $T$ des Systems, so dass die linke Seite $\dfrac{d}{dt}\dfrac{\partial T}{\partial \dot{q}_h} - \dfrac{\partial T}{\partial q_h}$ wird und die Gleichheit mit $Q_h$ die $h$-te Gleichung ergibt.
:::
::::

:::osservazione{#struttura-equazioni titolo="Normalform und Anfangswertproblem"}
In der Gleichung des Index $h$ produziert die Ableitung $\dfrac{d}{dt}\dfrac{\partial T}{\partial \dot{q}_h}$ die Terme $\displaystyle\sum_k a_{hk}\,\ddot{q}_k$ und Terme, die nur $q$, $\dot{q}$ und $t$ enthalten. Das System ist daher in der Form geschrieben
$$
\mathbb{A}(q, t)\,\ddot{q} = \vec{g}(q, \dot{q}, t) ,
$$
und da $\mathbb{A}$ durch den Theorem auf der kinetischen Matrix invertibel ist, wird er für die Beschleunigungen gelöst:
$$
\ddot{q} = \mathbb{A}^{-1}(q, t)\,\vec{g}(q, \dot{q}, t) .
$$
So erhält man ein System von $n$ Differenzgleichungen der zweiten Ordnung in normaler Form, auf die das Theorem der Existenz und Eindeutigkeit für das Anfangswertproblem Anwendung findet: Geben Sie die Konfiguration $q(t_0)$ und die allgemeinen Geschwindigkeiten $\dot{q}(t_0)$, die Bewegung wird bestimmt. Dies rechtfertigt die Tatsache, dass ein System mit $n$ Freiheitsgraden $2n$ Ausgangsdaten benötigt.
:::

## Konservative Kräfte und Lagrange-Funktion

:::definizione{#lagrangiana titolo="Konservative Belastung und Lagrange-Funktion"}
Die aktive Last wird **konservativ** genannt, wenn eine Funktion $U(q_1, \dots, q_n)$ existiert, die sogenannte *potential*, so dass
$$
Q_h = \frac{\partial U}{\partial q_h} ,
\qquad h = 1, \dots, n .
$$
Während der analytischen Mechanik ist das Potential mit der Kraft durch $\vec{F} = \operatorname{grad} U$ und die potentielle Energie $V = -U$ verbunden; für das Gewicht eines Körpers von Masse $m$ und Zentrum von Masse $G$ hat man $U = -m\,g\,y_G$ und für eine Feder von konstant $k$, Länge $\ell$ und Ruhelänge $\ell_0$ hat man $U = -\dfrac{1}{2}\,k\,(\ell - \ell_0)^2$. Setzt man die **Lagrange-Funktion** an
$$
\mathcal{L} = T + U = T - V ,
$$
ist gesetzt, und da $U$ nicht von den allgemeinen Geschwindigkeiten abhängig ist, nehmen Die Lagrange-Gleichungen die Form an
$$
\frac{d}{dt}\frac{\partial \mathcal{L}}{\partial \dot{q}_h} - \frac{\partial \mathcal{L}}{\partial q_h} = 0 ,
\qquad h = 1, \dots, n .
$$
Die Bewegung eines konservativen Systems wird daher durch die Einzelfunktion $\mathcal{L}$ bestimmt und das Schreiben auf $T$ und $U$ in den gewählten Koordinaten reduziert.
:::

:::esempio{titolo="Physikalisches Pendel"}
Die gleichmäßige Stange $OA$, Masse $m$ und Länge $\ell$, wird am Endpunkt $O$ durch ein glattes feststehendes Gelenk aufklappbar und rotiert in der vertikalen Ebene. Das System hat einen Freiheitsgrad und der Winkel $\vartheta$ zwischen dem Stab und der Senkrechten wird als Lagrange-Koordinaten genommen.

::struttura{nodi="O,0,0;A,1.2,-2.078" aste="O-A" vincoli="O,cerniera,90" tratteggi="0,0 0,-2.4" punti="0.6,-1.039,G,baricentro" forze="0.6 -1.039,0,-0.85,mg" etichette="0.3,-1.08,ϑ" quote="O,A,ℓ,-0.55" titolo="Beim physikalischen Pendel dreht sich der Stab um das feste Gelenk $O$. Die verallgemeinerte Koordinate ist der Winkel $\vartheta$"}

Der Bewegungsakt ist eine Rotation um die feste Achse durch $O$, also mit $I_O = \dfrac{1}{3}\,m\,\ell^2$,
$$
T = \frac{1}{2}\,I_O\,\dot{\vartheta}^2 = \frac{1}{6}\,m\,\ell^2\,\dot{\vartheta}^2 ,
\qquad
U = -m\,g\,y_G = \frac{1}{2}\,m\,g\,\ell\cos\vartheta .
$$
Die beiden in der Gleichung erscheinenden Ableitungen werden berechnet,
$$
\frac{d}{dt}\frac{\partial T}{\partial \dot{\vartheta}} = \frac{1}{3}\,m\,\ell^2\,\ddot{\vartheta} ,
\qquad
\frac{\partial T}{\partial \vartheta} = 0 ,
\qquad
Q_\vartheta = \frac{\partial U}{\partial \vartheta} = -\frac{1}{2}\,m\,g\,\ell\sin\vartheta ,
$$
und die Bewegungsgleichung stellt sich heraus, dass
$$
\frac{1}{3}\,m\,\ell^2\,\ddot{\vartheta} = -\frac{1}{2}\,m\,g\,\ell\sin\vartheta ,
\qquad \text{also} \qquad
\ddot{\vartheta} = -\frac{3\,g}{2\,\ell}\sin\vartheta .
$$
Die Gleichung entspricht der des einfachen Pendels der Länge $\dfrac{2}{3}\,\ell$, das die **verringerte Länge** des zusammengesetzten Pendels ist, und sie entspricht der zweiten Grundgleichung, die mit dem Pol am Gelenk geschrieben wurde, $I_O\,\ddot{\vartheta} = M_O^{(e)}$, weil das Moment des Gewichts in Bezug auf $O$ $-\dfrac{1}{2}\,m\,g\,\ell\sin\vartheta$ ist.
:::

:::osservazione{#sollecitazioni-mista titolo="Teilweise konservative Belastungen"}
Wenn einige aktive Kräfte ein Potential zuzugeben und andere nicht, wird der konservative Beitrag von den übrigen durch Einstellung getrennt
$$
Q_h = \frac{\partial U}{\partial q_h} + Q_h^{*} ,
$$
und die Gleichungen sind mit dem Lagrange-Funktion auf der linken Seite und dem Restteil auf der rechten Seite geschrieben:
$$
\frac{d}{dt}\frac{\partial \mathcal{L}}{\partial \dot{q}_h} - \frac{\partial \mathcal{L}}{\partial q_h} = Q_h^{*} .
$$
Die Trennung ist praktisch, weil das Gewicht und die Federn, die in fast jedem Problem auftreten, geben das Potential $U$ mit einer einzigen Berechnung von Höhen und Längen, während die Komponenten $Q_h^{*}$ der wenigen verbleibenden Kräfte aus der virtuellen Arbeit berechnet werden.
:::

## Nichtkonservative Kräfte am Beispiel der viskosen Reibung

:::definizione{#dissipazione-rayleigh titolo="Rayleighsche Dissipationsfunktion"}
Angenommen, dass viskose Widerstände $\vec{F}_i = -h_i\,\vec{v}_i$, mit $h_i > 0$, auf einige Punkte des Systems wirken. Einmal die **Rayleigh-Dissipation-Funktion**
$$
\mathcal{D} = \frac{1}{2} \sum_{i=1}^{N} h_i\,v_i^2 ,
$$
Die Lagrange-Komponenten dieser Kräfte werden durch Differenzierung von $\mathcal{D}$ in bezug auf die allgemeinen Geschwindigkeiten ermittelt:
$$
Q_h^{*} = -\frac{\partial \mathcal{D}}{\partial \dot{q}_h} .
$$
Die Gleichheit folgt aus der Definition von $Q_h^{*}$ und aus der Identität $\dfrac{\partial \vec{v}_i}{\partial \dot{q}_h} = \dfrac{\partial P_i}{\partial q_h}$ bewiesen für Die Lagrange-Gleichungen, da
$$
Q_h^{*} = \sum_i (-h_i \vec{v}_i) \cdot \frac{\partial P_i}{\partial q_h} = -\sum_i h_i \vec{v}_i \cdot \frac{\partial \vec{v}_i}{\partial \dot{q}_h} = -\frac{\partial}{\partial \dot{q}_h} \left( \frac{1}{2}\sum_i h_i v_i^2 \right) .
$$
Die Funktion $\mathcal{D}$ wird wie die kinetische Energie berechnet, mit $h_i$ anstelle von $m_i$, so dass der zähflüssige Widerstand in die Gleichungen mit der gleichen Art von Berechnung, die bereits für $T$ durchgeführt wird.
:::

:::esempio{titolo="Oszillator mit viskosem Widerstand"}
Der Werkstoffpunkt $P$ der Masse $m$ gleitet auf einer glatten horizontalen Führung, wird mit dem festen Punkt $O$ der Führung durch eine Feder von konstanter $k$ und Null Restlänge verbunden und wird in eine Flüssigkeit eingetaucht, die den Widerstand $-h\,\vec{v}_P$ ausübt. Die Abszisse $x$ von $P$ wird als Lagrange-Koordinate genommen.

::struttura{nodi="O,0,0;P,3.2,0" linee="-0.4,0 5,0;0,0 0.45,0.26 1.1,-0.26 1.75,0.26 2.4,-0.26 2.85,0 3.2,0" etichette="1.5,-0.45,k" forze="3.2 0,-1,0,-h v_P" quote="O,P,x,-0.62" titolo="Punkt auf waagerechter Führung mit Federkonstante $k$ und viskoser Reibung $-h\,\vec{v}_P$"}

Die kinetische Energie, das Potential der Feder und die Dissipationsfunktion werden berechnet:
$$
T = \frac{1}{2}\,m\,\dot{x}^2 ,
\qquad
U = -\frac{1}{2}\,k\,x^2 ,
\qquad
\mathcal{D} = \frac{1}{2}\,h\,\dot{x}^2 .
$$
Die Lagrange-Gleichung mit dem nicht-konservativen Teil gibt
$$
m\,\ddot{x} = -k\,x - h\,\dot{x} ,
\qquad \text{also} \qquad
m\,\ddot{x} + h\,\dot{x} + k\,x = 0 ,
$$
die Gleichung des gedämpften harmonischen Oszillators, der im Thema über die Dynamik des Massenpunktes untersucht wurde.
:::

## Erste Integrale der Bewegung

Die Lagrange-Gleichungen in geschlossener Form zu lösen ist in wenigen Fällen möglich, während die Funktionen, die entlang der Bewegung konstant bleiben, von der Struktur des Lagrangean erkannt werden und Informationen über die Bewegung geben, ohne zu integrieren.

:::definizione{#momenti-cinetici titolo="Generalisierte Impulse und zyklische Koordinaten"}
Das **kinetische Momentum** Konjugat zur Koordinaten $q_h$ ist die Funktion
$$
p_h = \frac{\partial \mathcal{L}}{\partial \dot{q}_h} = \frac{\partial T}{\partial \dot{q}_h} .
$$
Die Koordinaten $q_h$ werden **zyklisch**oder*abwesend* genannt, wenn der Lagranger nicht von $q_h$ abhängt, d.h. wenn $\dfrac{\partial \mathcal{L}}{\partial q_h} = 0$. Im Falle eines Körpersystems, das frei ist, eine feste Richtung zu übersetzen, ist die Koordinaten, die die Verschiebung messen, zyklisch, wenn die aktiven Kräfte Null-Komponente in dieser Richtung haben, und der Konjugatimpuls ist der Bestandteil des linearen Impulses entlang dieser Richtung.
:::

:::teorema{#coordinata-ciclica titolo="Erhaltung des generalisierten Impulses"}
Wenn die Koordinaten $q_h$ zyklisch sind, dann ist der konjugate kinetische Impuls $p_h$ entlang jeder Bewegung des Systems konstant. Die Erhaltung folgt sofort aus Die Lagrange-Gleichung des Index $h$, die auf $\dfrac{d p_h}{dt} = 0$ reduziert. Die Konstante $p_h$ wird aus den Anfangsdaten berechnet und verbindet die generalisierten Geschwindigkeiten miteinander und reduziert so die Anzahl der Unbekannten um einen: In einem System mit zwei Freiheitsgraden mit einer zyklischen Koordinaten bleibt eine einzelne Differentialgleichung zu untersuchen.
:::

::::teorema{#funzione-di-jacobi titolo="Verallgemeinertes Energieintegral"}
Betrachten Sie ein holonomes System mit idealen Bindungen und konservativer Belastung und Set
$$
\mathcal{H} = \sum_{h=1}^{n} \dot{q}_h\,\frac{\partial \mathcal{L}}{\partial \dot{q}_h} - \mathcal{L} ,
$$
Funktion **Funktion von Jacobi**. Jede Bewegung entlang
$$
\frac{d\mathcal{H}}{dt} = -\frac{\partial \mathcal{L}}{\partial t} ,
$$
hält, also, wenn der Lagrange nicht explizit von der Zeit abhängig ist, ist die Jacobi-Funktion konstant. Die drei Summen der kinetischen Energie, die sich auf die
$$
\mathcal{H} = T_2 - T_0 + V .
$$
Die Jacobi-Funktion ist somit ein erstes Integral auch für Systeme mit beweglichen Bindungen, sofern die Lagrange-Funktion nicht explizit von der Zeit abhängt, wie es bei einer Führung der Fall ist, die mit konstanter Winkelgeschwindigkeit rotiert, wo die mechanische Energie $T + V$ nicht konserviert wird.

:::dimostrazione
$\mathcal{H}$ wird in Bezug auf die Zeit entlang der Bewegung unterschieden:
$$
\frac{d\mathcal{H}}{dt} = \sum_{h} \left( \ddot{q}_h\,\frac{\partial \mathcal{L}}{\partial \dot{q}_h} + \dot{q}_h\,\frac{d}{dt}\frac{\partial \mathcal{L}}{\partial \dot{q}_h} \right) - \sum_{h} \left( \frac{\partial \mathcal{L}}{\partial q_h}\,\dot{q}_h + \frac{\partial \mathcal{L}}{\partial \dot{q}_h}\,\ddot{q}_h \right) - \frac{\partial \mathcal{L}}{\partial t} .
$$
Die Bedingungen mit $\ddot{q}_h$ Stornierung, daher
$$
\frac{d\mathcal{H}}{dt} = \sum_{h} \dot{q}_h \left( \frac{d}{dt}\frac{\partial \mathcal{L}}{\partial \dot{q}_h} - \frac{\partial \mathcal{L}}{\partial q_h} \right) - \frac{\partial \mathcal{L}}{\partial t} .
$$
Jede Klammer ist Null durch Die Lagrange-Gleichungen, daher $\dfrac{d\mathcal{H}}{dt} = -\dfrac{\partial \mathcal{L}}{\partial t}$ bleibt.

Für den zweiten Ausdruck stellt man fest, dass $T_2$ eine quadratische Form in den allgemeinen Geschwindigkeiten ist und $T_1$ linear ist, daher durch Eulers Satz auf homogenen Funktionen
$$
\sum_{h} \dot{q}_h\,\frac{\partial T}{\partial \dot{q}_h} = 2\,T_2 + T_1 .
$$
Da $U$ nicht von den allgemeinen Geschwindigkeiten abhängt, hat man $\dfrac{\partial \mathcal{L}}{\partial \dot{q}_h} = \dfrac{\partial T}{\partial \dot{q}_h}$ und somit
$$
\mathcal{H} = 2\,T_2 + T_1 - (T_2 + T_1 + T_0 + U) = T_2 - T_0 - U = T_2 - T_0 + V .
$$
:::
::::

:::osservazione{#conservazione-energia titolo="Erhaltung der mechanischen Energie bei festen Bindungen"}
Bei festen Bindungen reduziert sich die kinetische Energie auf $T_2$, also $T_0 = 0$ und die Jacobi-Funktion fällt mit der mechanischen Energie zusammen:
$$
\mathcal{H} = T + V = E .
$$
Wenn das Potential zudem nicht von der Zeit abhängt, hängt der Lagrange nicht explizit von der Zeit ab und die mechanische Energie ist konstant. Auf diese Weise wird die Erhaltung der mechanischen Energie im Thema der Dynamik von Systemen aus der Struktur von Die Lagrange-Gleichungen allein wieder gewonnen. Das Energieintegrale ist das in Übungen mit einem Freiheitsgrad verwendete, um die Geschwindigkeit in einer vorgeschriebenen Konfiguration zu erhalten, ohne die Bewegungsgleichung zu integrieren.
:::

:::esempio{titolo="Massenpunkt auf einer rotierenden Führung"}
Der Werkstoffpunkt $P$ der Masse $m$ gleitet auf einer glatten horizontalen Geradenführung, die mit konstanter Winkelgeschwindigkeit $\omega$ um die vertikale Achse durch ihren Punkt $O$ dreht; eine Feder von konstanter $k$ und Null-Ruhelänge verbindet $P$ bis $O$. Die Entfernung $r$ von $P$ von $O$ wird als Lagrange-Koordinate genommen.

::struttura{nodi="O,0,0;P,2.4,0" linee="-3,0 3.4,0;0,0 0.34,0.24 0.82,-0.24 1.3,0.24 1.78,-0.24 2.12,0 2.4,0" coppie="-2 0,1,ω" etichette="1.1,-0.45,k" quote="O,P,r,-0.62" titolo="Die Führung dreht sich mit konstanter Winkelgeschwindigkeit $\omega$. Wegen der bewegten Bindung enthält die kinetische Energie den Term $T_0$"}

Der Leitfaden ist horizontal, daher wird das Gewicht durch die Reaktion des Leitfadens ausgeglichen und macht keine virtuelle Arbeit. Die Geschwindigkeit von $P$ hat die Komponente $\dot{r}$ entlang der Führung und die Komponente $\omega\,r$ orthogonal zu ihr, daher
$$
T = \frac{1}{2}\,m\,\dot{r}^2 + \frac{1}{2}\,m\,\omega^2\,r^2 ,
\qquad
T_2 = \frac{1}{2}\,m\,\dot{r}^2 ,
\qquad
T_0 = \frac{1}{2}\,m\,\omega^2\,r^2 ,
$$
während das Potential der Feder $U = -\dfrac{1}{2}\,k\,r^2$ beträgt. Lagrange-Gleichung gibt
$$
m\,\ddot{r} = m\,\omega^2\,r - k\,r ,
$$
wenn der Term $m\,\omega^2 r$ aus $\dfrac{\partial T}{\partial r}$ stammt und im bewegten Bezugssystem als Fliehkraft interpretiert wird. Der Lagrange ist nicht explizit von der Zeit abhängig, daher die Jacobi-Funktion
$$
\mathcal{H} = T_2 - T_0 + V = \frac{1}{2}\,m\,\dot{r}^2 - \frac{1}{2}\,m\,\omega^2\,r^2 + \frac{1}{2}\,k\,r^2
$$
bleibt **forthin** entlang des Bewegunges, während die mechanische Energie $T + V$ wächst oder abnimmt, weil die bewegliche Bindung an der Stelle arbeitet.
:::

## Beispiele mit einem und zwei Freiheitsgraden

:::esempio{titolo="Auf einer schiefen Ebene rollende Scheibe"}
Die homogene Scheibe der Masse $m$ und des Radius $R$ rollt ohne Abrutschen auf einer Ebene, die in einem Winkel $\alpha$ geneigt ist, in der vertikalen Ebene. Die curvilineare Abszisse $s$ des Zentrums $G$ entlang der Ebene, gemessen nach unten, wird als Lagrange-Koordinate genommen.

::struttura{poligoni="0,0 5,0 0,2.887" cerchi="2.132,2.580,0.8" punti="2.132,2.580,G,baricentro;1.732,1.887,C,centro" frecce="2.132,2.580,3.431,1.830,s" etichette="3.85,0.25,α" titolo="Bei einer ohne Gleiten rollenden Scheibe lässt die Rollbedingung nur einen Freiheitsgrad zu"}

Die reine Rollgrenze verbindet die Winkelgeschwindigkeit mit der Geschwindigkeit des Zentrums durch $|\dot{\varphi}| = \dfrac{\dot{s}}{R}$, wie sie im Thema über die Kinematik des starren Körpers erhalten wird. Das Trägheitsmoment der Scheibe in Bezug auf die Achse durch $G$ orthogonal zur Ebene der Bewegung ist $I_G = \dfrac{1}{2}\,m\,R^2$, daher durch König's Satz
$$
T = \frac{1}{2}\,m\,\dot{s}^2 + \frac{1}{2} \cdot \frac{1}{2}\,m\,R^2 \cdot \frac{\dot{s}^2}{R^2} = \frac{3}{4}\,m\,\dot{s}^2 .
$$
Das Zentrum steigt durch die Höhe $s\sin\alpha$, also $U = -m\,g\,y_G = m\,g\,s\sin\alpha$ bis zu einer additiven Konstante, und Lagrange-Gleichung gibt
$$
\frac{3}{2}\,m\,\ddot{s} = m\,g\sin\alpha ,
\qquad \text{also} \qquad
\ddot{s} = \frac{2}{3}\,g\sin\alpha .
$$
Die Beschleunigung ist konstant und kleiner als $g\sin\alpha$, was der Wert für einen Punkt ist, der ohne Reibung auf der gleichen Ebene gleitet, weil ein Teil der Energie in die Rotationsbewegung geht. Die Reaktion der Walzbeschränkung erscheint in der Gleichung nicht, obwohl ihre tangentiale Komponente von Null verschieden ist: der Kontaktpunkt hat Nullgeschwindigkeit, daher ist die virtuelle Arbeit der Reaktion gleich Null und die Bindung ideal.
:::

:::esempio{titolo="Doppelpendel"}
Die gleichmäßigen Stäbe $OA$ und $AB$, jeweils $m$ Masse und $\ell$ Länge, sind mit einem glatten Gelenk bei $A$ verbunden, während $OA$ an der festen Stelle $O$ scharniert ist; das System bewegt sich in der vertikalen Ebene. Die Winkel $\vartheta_1$ und $\vartheta_2$, die die beiden Stäbe bilden, mit der nach unten senkrechten werden als Lagrange-Koordinaten genommen.

::struttura{nodi="O,0,0;A,0.761,-1.631;B,2.235,-2.663" aste="O-A;A-B" vincoli="O,cerniera,90" cerniere="A" tratteggi="0,0 0,-1.95;0.761,-1.631 0.761,-3.1" punti="0.38,-0.816,G_1,baricentro;1.498,-2.147,G_2,baricentro" etichette="0.16,-0.98,ϑ_1;0.95,-2.33,ϑ_2" titolo="Doppelpendel mit zwei Freiheitsgraden und konfigurationsabhängiger Massenmatrix"}

Die erste Stange dreht sich um die feste Achse durch $O$, daher ist ihre kinetische Energie $\dfrac{1}{6}\,m\,\ell^2\,\dot{\vartheta}_1^2$. Der Schwerpunkt des zweiten Stabes hat Position und Geschwindigkeit
$$
G_2 - O = \left( \ell\sin\vartheta_1 + \frac{\ell}{2}\sin\vartheta_2 \right) \hat{\imath} - \left( \ell\cos\vartheta_1 + \frac{\ell}{2}\cos\vartheta_2 \right) \hat{\jmath} ,
\qquad
v_{G_2}^2 = \ell^2\,\dot{\vartheta}_1^2 + \frac{\ell^2}{4}\,\dot{\vartheta}_2^2 + \ell^2\,\dot{\vartheta}_1\,\dot{\vartheta}_2\cos(\vartheta_1 - \vartheta_2) ,
$$
und durch König's Satz, mit $I_{G_2} = \dfrac{1}{12}\,m\,\ell^2$, die gesamte kinetische Energie entpuppt sich als
$$
T = \frac{2}{3}\,m\,\ell^2\,\dot{\vartheta}_1^2 + \frac{1}{6}\,m\,\ell^2\,\dot{\vartheta}_2^2 + \frac{1}{2}\,m\,\ell^2\,\dot{\vartheta}_1\,\dot{\vartheta}_2\cos(\vartheta_1 - \vartheta_2) .
$$
Das Gewicht der beiden Stäbe ist
$$
U = -m\,g\,y_{G_1} - m\,g\,y_{G_2} = \frac{1}{2}\,m\,g\,\ell\,(3\cos\vartheta_1 + \cos\vartheta_2) ,
$$
und die beiden Lagrange-Gleichungen, geteilt durch $m\,\ell$, sind
$$
\begin{cases}
\dfrac{4}{3}\,\ell\,\ddot{\vartheta}_1 + \dfrac{1}{2}\,\ell\cos(\vartheta_1 - \vartheta_2)\,\ddot{\vartheta}_2 + \dfrac{1}{2}\,\ell\sin(\vartheta_1 - \vartheta_2)\,\dot{\vartheta}_2^2 + \dfrac{3}{2}\,g\sin\vartheta_1 = 0 \\[8pt]
\dfrac{1}{3}\,\ell\,\ddot{\vartheta}_2 + \dfrac{1}{2}\,\ell\cos(\vartheta_1 - \vartheta_2)\,\ddot{\vartheta}_1 - \dfrac{1}{2}\,\ell\sin(\vartheta_1 - \vartheta_2)\,\dot{\vartheta}_1^2 + \dfrac{1}{2}\,g\sin\vartheta_2 = 0
\end{cases}
$$
Die beiden Gleichungen werden durch die Terme $\cos(\vartheta_1 - \vartheta_2)$ und $\sin(\vartheta_1 - \vartheta_2)$ gekoppelt, die aus dem gemischten Begriff der kinetischen Energie stammen. Die Bindungen sind fixiert und die Last ist konservativ, daher ist die mechanische Energie $E = T - U$ ein erstes Integral der Bewegung.
:::

## Was das Lagrange-Verfahren leistet

:::osservazione{#confronto-cardinali titolo="Vergleich mit Impuls- und Drehimpulssatz"}
Für ein System mit einem Freiheitsgrad Die Lagrange-Gleichung und die zweite Grundgleichung mit einem geeigneten Pol geschrieben geben die gleiche Gleichung der Bewegung, wie es in der Verbindung Pendel und in der Walzscheibe. Der Unterschied wird in Systemen mehrerer Körper gesehen: Die Grundgleichungen müssen für jeden Körper geschrieben werden und die Reaktionen der inneren Gelenke enthalten, die dann beseitigt werden, während Die Lagrange-Gleichungen bereits so viele wie die Freiheitsgrade sind und diese Reaktionen nicht enthalten. Lagrange's Methode liefert nicht die Reaktionen der idealen Bindungen; um eine Reaktion zu berechnen, wird die entsprechende Bindung unterdrückt, sie wird durch eine unbekannte aktive Kraft ersetzt und der zusätzliche Freiheitsgrad wird verwendet, wie in dem Thema virtuelle Arbeit und das Potential, oder sonst eine Grundgleichung für den betreffenden Körper geschrieben wird.
:::

:::attenzione
Die Lagrange-Gleichungen in der Form bewiesen erfordern die Bindungen holonom und ideal: Wenn eine Bindung funktioniert virtuelle Arbeit anders als Null, die Reaktionen werden nicht aus der symbolischen Beziehung der Dynamik und die Gleichungen nicht halten.

Eine Scheibe, die auf einem squabra-Fahren kriecht, ist ein Beispiel dafür: Der Kontaktpunkt hat eine andere Geschwindigkeit als Null, dynamische Reibung hat eine gegen diese Geschwindigkeit gerichtete Komponente und seine virtuelle Arbeit ist negativ. In diesem Fall wird Reibung als aktive Kraft behandelt, die Berechnung ihrer Lagrange-Komponente $Q^{*}$ aus der virtuellen Arbeit, und die Gleichungen werden in der Form mit der nicht-konservativen Last auf der rechten Seite geschrieben.
:::
