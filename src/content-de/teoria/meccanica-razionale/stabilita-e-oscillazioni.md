---
titolo: "Gleichgewicht, Stabilität und kleine Schwingungen"
sommario: "Gleichgewichtslagen konservativer holonomer Systeme aus dem Potenzial, Stabilitätsprüfung mit dem Satz von Lagrange-Dirichlet und der Hesse-Matrix sowie Eigenkreisfrequenzen und Eigenformen kleiner Schwingungen."
---

## Gleichgewicht eines konservativen holonomen Systems

:::richiamo{#matrice-cinetica titolo="Kinetische Energie eines holonomen Systems mit festen Bindungen"}
Gegeben sei ein holonomes System mit zeitunabhängigen, beidseitigen Bindungen, $n$ Freiheitsgraden und den verallgemeinerten Koordinaten $q = (q_1, \dots, q_n)$. Die kinetische Energie ist die quadratische Form
$$
T = \frac{1}{2} \sum_{h,k=1}^{n} a_{hk}(q)\,\dot{q}_h\,\dot{q}_k = \frac{1}{2}\,\dot{q} \cdot \mathbb{A}(q)\,\dot{q} ,
$$
wobei die **kinetische Matrix** $\mathbb{A}(q)$ in jeder Konfiguration symmetrisch und positiv eindeutig ist, da $T$ nur für einen nullen Bewegungszustand verschwindet. Siehe das Thema Lagrange-Gleichungen.
:::

:::definizione{#configurazione-di-equilibrio titolo="Gleichgewichtslage"}
Eine Konfiguration $q_0$ ist **Balance**, wenn die Bewegung, die bei $q_0$ mit einer allgemeinen Nullgeschwindigkeit beginnt, in $q_0$ bleibt, d.h. wenn die konstante Funktion $q(t) = q_0$ die Lösung der Bewegunggleichungen ist. Ein System, das in einer Balance-Konfiguration ohne Anfangsgeschwindigkeit aufgegeben wurde, bleibt dort.
:::

:::definizione{#potenziale-e-energia-potenziale titolo="Potenzial und potenzielle Energie"}
Eine Belastung ist **konservativ**, wenn sie ein Potential $U$ erlaubt, die Funktion der lagrangischen Koordinaten allein, sodass die lagrangischen Kräfte der Belastung
$$
Q_h = \frac{\partial U}{\partial q_h} ,
\qquad h = 1, \dots, n .
$$
Die **potentielle Energie** ist $V = -U$. Während des gesamten Themas wird der Kongress $\vec{F} = \operatorname{grad} U$ verwendet, daher ist das Potential des Gewichts eines Körpers von $m$ Masse und Zentrum von $G$ Masse
$$
U = -m g\,y_G ,
$$
und das Potential einer Feder der Steifigkeit $k$, Länge $\ell$ und natürliche Länge $\ell_0$ ist
$$
U = -\frac{1}{2}\,k\,(\ell - \ell_0)^2 .
$$
Das Potential eines Systems konservativer Kräfte ist die Summe der Potentiale der einzelnen Kräfte. Bei einem gleichmäßigen Stab der Masse $m$ und der Länge $\ell$, der bei $A$ klappbar und $\vartheta$ in Bezug auf die nach unten senkrecht geneigt ist, ist der Masseschwerpunkt $y_G = -\dfrac{\ell}{2}\cos\vartheta$ in Bezug auf $A$, also $U = \dfrac{m g \ell}{2}\cos\vartheta$, hoch.
:::

::::teorema{#stazionarieta-del-potenziale titolo="Die Gleichgewichtslagen sind die stationären Punkte des Potenzials"}
Lassen Sie ein holonomes System mit festen, bilateralen und idealen Bindungen, vorbehaltlich eines konservativen Kräftesystems von Potential $U$ gegeben werden. Eine interne $q_0$-Konfiguration der Koordinaten-Domain ist ausgewogen, wenn und nur wenn
$$
\frac{\partial U}{\partial q_h}(q_0) = 0 ,
\qquad h = 1, \dots, n ,
$$
das heißt, wenn und nur wenn $q_0$ ein stationärer Punkt von $U$ und äquivalent zu $V = -U$ ist.

Das Theorem macht die Suche nach Gleichgewicht in die Berechnung eines Gradienten, da es ausreicht, das Potential als Funktion der Lagrange-Koordinaten zu schreiben und das System $\operatorname{grad} U = 0$ zu lösen. Für die gleichmäßige Stange an einem Ende klappbar erhalten wir $U'(\vartheta) = -\dfrac{m g \ell}{2}\sin\vartheta$, die für $\vartheta = 0$ und $\vartheta = \pi$ verschwindet, also sind die Gleichgewichtskonfigurationen die beiden vertikalen.

:::dimostrazione
Die Lagrange-Gleichungen des Systems sind
$$
\frac{d}{dt}\frac{\partial T}{\partial \dot{q}_h} - \frac{\partial T}{\partial q_h} = \frac{\partial U}{\partial q_h} ,
\qquad h = 1, \dots, n .
$$
Ersetzen Sie die Konstante Funktion $q(t) = q_0$. Dann $\dot{q} = 0$ und $\ddot{q} = 0$ in jedem Augenblick; da $T$ eine homogene quadratische Form in der $\dot{q}_h$ ist, verschwinden sowohl $\dfrac{\partial T}{\partial \dot{q}_h}$ als auch $\dfrac{\partial T}{\partial q_h}$ für einen nullen Bewegungszustand. Die linke Seite ist also Null, und die konstante Funktion löst die Gleichungen, wenn und nur, wenn $\dfrac{\partial U}{\partial q_h}(q_0) = 0$ für jeden $h$.

Umgekehrt soll $q_0$ ein stationärer Punkt von $U$ sein. Die Lagrange-Gleichungen sind in der Form $\mathbb{A}(q)\,\ddot{q} = b(q, \dot{q})$ mit $b$ Null geschrieben, wenn $\dot{q} = 0$ und $\operatorname{grad} U(q) = 0$; da $\mathbb{A}(q_0)$ ist invertibel, die anfängliche Wertproblem mit Daten $q(0) = q_0$ und $\dot{q}(0) = 0$ gibt eine und nur eine Lösung, das ist die konstante Funktion $q(t) = q_0$. $q_0$ ist daher eine Gleichgewichtskonfiguration.
:::
::::

:::esempio{titolo="Gelenkig gelagerter Stab mit Feder"}
Die gleichmäßige Stange $AB$ der Masse $m$ und der Länge $\ell$ ist bei $A$ aufklappbar und bewegt sich in der vertikalen Ebene; eine Feder der Steifigkeit $k$ und Null natürlichen Länge verbindet $B$ mit dem festen Punkt $C$, auf der vertikalen in Abstand $\ell$ unterhalb $A$ platziert. Der Winkel $\vartheta$ zwischen der Stange und der Senkrechten wird als Lagrange-Koordinate genommen.

::struttura{nodi="A,0,3;B,1.5,0.4" aste="A-B" vincoli="A,cerniera,90" tratteggi="0,3 0,0.65" linee="0,0 0.3,0.3 0.75,-0.2 1.2,0.3 1.5,0.4" punti="0,0,C;0.75,1.7,G,baricentro" forze="0.75 1.7,0,-0.9,mg" etichette="0.35,2,ϑ;0.8,-0.6,k" titolo="In $A$ angelenkter Stab mit Feder zwischen $B$ und dem festen Punkt $C$"}

Der Abstand zwischen $B$ und $C$ entspricht $\overline{BC}^2 = 2\ell^2\,(1 - \cos\vartheta)$, daher
$$
U(\vartheta) = \frac{m g \ell}{2}\cos\vartheta - k\,\ell^2\,(1 - \cos\vartheta)
= \left( \frac{m g \ell}{2} + k\,\ell^2 \right)\cos\vartheta - k\,\ell^2 .
$$
Aus der Bedingung $U'(\vartheta) = 0$ ergibt sich, dass $\sin\vartheta = 0$, also die Gleichgewichtskonfigurationen $\vartheta = 0$ und $\vartheta = \pi$ sind.
:::

## Stabilität nach Ljapunow

Zu wissen, dass eine Konfiguration eine Gleichgewichtskonfiguration ist, sagt, was mit exakten Ausgangsdaten passiert. Stabilität betrifft stattdessen die Bewegungen, die in der Nähe des Gleichgewichts beginnen, mit einer kleinen Anfangsgeschwindigkeit.

:::definizione{#stabilita-lyapunov titolo="Stabiles Gleichgewicht nach Ljapunow"}
Eine Gleichgewichtskonfiguration $q_0$ ist **stabil**, wenn für jede $\varepsilon > 0$ $\delta > 0$ so vorhanden ist, dass jede Bewegung mit Anfangsdaten erfüllt
$$
|q(0) - q_0| < \delta ,
\qquad
|\dot{q}(0)| < \delta
$$
$|q(t) - q_0| < \varepsilon$ und $|\dot{q}(t)| < \varepsilon$ für jeden $t \ge 0$. Mit anderen Worten, es reicht, nah genug an der Konfiguration zu beginnen und langsam genug, um innerhalb der erforderlichen Toleranz für die gesamte Folgebewegung zu bleiben. Die Definition erfordert, dass die Bedingung auch an den Geschwindigkeiten festhält, da eine Konfiguration mit einer großen Geschwindigkeit gekreuzt werden kann.
:::

:::osservazione{#equilibrio-instabile titolo="Instabiles Gleichgewicht"}
Eine Gleichgewichtskonfiguration, die die Definition der Stabilität nicht erfüllt, wird **unstabil** genannt: Es existiert dann eine Toleranz $\varepsilon$, die durch Bewegungen mit Anfangsdaten willkürlich nahe am Gleichgewicht überschritten wird. Der Stab mit $A$ in der Konfiguration $\vartheta = \pi$ klappbar, mit dem freien Ende nach oben, ist instabil: wie klein die Anfangsverlagerung ist, bewegt sich der Stab weg und erreicht die entgegengesetzte Konfiguration.

::grafico{f="x^4-2*x^2;-0.6" xmin=-2 xmax=2 ymin=-1.5 ymax=1.5 punti="-1,-1,pieno;1,-1,pieno;0,0,pieno" nomi="q,V" etichette="-1.75,-0.35,E;0.12,0.25,instabile;0.75,-1.45,stabile" titolo="Eine Bewegung mit einer Energie $E$ unterhalb des Maximums von $V$ bleibt in der Mulde um das Minimum"}
:::

:::attenzione{titolo="Stabilität garantiert keine Rückkehr ins Gleichgewicht"}
Die Definition erfordert, dass die Bewegung in der Nähe von $q_0$ bleibt und nicht, dass sie dazu tendiert. Ein einfaches Pendel, das in einem kleinen Winkel abgelenkt wird, schwingt unabsehbar um die untere Position, ohne sich ihr zu nähern: Die Konfiguration ist stabil, und die Bewegung ist nicht mit dem Gleichgewicht konvergiert. Konvergenz tritt auf, wenn eine Dissipation vorhanden ist, wie bei gedämpften Schwingungen.
:::

## Der Satz von Lagrange-Dirichlet

:::richiamo{#conservazione-energia titolo="Erhaltung der mechanischen Energie"}
Für ein holonomes System mit festen, bilateralen und idealen Bindungen, vorbehaltlich eines konservativen Kräftesystems von Potential $U$, die mechanische Energie
$$
E = T + V ,
\qquad V = -U ,
$$
bleibt konstant entlang jeder Bewegung. Siehe das Thema über die Dynamik von Systemen.
:::

::::teorema{#lagrange-dirichlet titolo="Satz von Lagrange-Dirichlet"}
Lassen Sie ein holonomes System mit festen, bilateralen und idealen Bindungen, vorbehaltlich eines konservativen Kräftesystems der potentiellen Energie $V$ der Klasse $C^2$ gegeben werden. Wenn $q_0$ ein Punkt von **relativem Minimum** von $V$ ist, das heißt, wenn es einen Stadtteil von $q_0$ gibt, in dem $V(q) > V(q_0)$ für jedes $q \neq q_0$, dann $q_0$ eine stabile Gleichgewichtskonfiguration ist.

Das Theorem reduziert die Untersuchung der Stabilität auf die Untersuchung eines Minimums einer Funktion von $n$ Variablen, die mit den Analysewerkzeugen, nämlich der zweiten Ableitung mit einem Grad Freiheit und der hessischen Matrix mit mehreren Grad Freiheit behandelt wird. Die Idee des Beweises ist, dass die mechanische Energie konserviert wird und dass ein Potential um $q_0$ keine Bewegung auslässt, die mit kleiner Energie beginnt.

:::dimostrazione
Da $q_0$ ein Innenminimum von $V$ ist, verschwindet dort der Gradient von $V$, daher ist $q_0$ eine Gleichgewichtskonfiguration. Man kann davon ausgehen, $V(q_0) = 0$, da die potentielle Energie bis zu einer additiven Konstante definiert ist.

Lassen $\varepsilon > 0$ klein genug sein, dass die geschlossene Kugel von Mitte $q_0$ und Radius $\varepsilon$ in der Umgebung enthalten ist, in der $V(q) > 0$ für $q \neq q_0$. Die Grenze $|q - q_0| = \varepsilon$ ist ein geschlossenes und begrenztes Set und $V$ ist kontinuierlich, daher erreicht $V$ dort ein Minimum,
$$
\mu = \min_{|q - q_0| = \varepsilon} V(q) > 0 .
$$
Die Funktion $E(q, \dot{q}) = T(q, \dot{q}) + V(q)$ ist kontinuierlich und $E(q_0, 0) = 0$, daher gibt es $\delta > 0$, so dass $|q - q_0| < \delta$ und $|\dot{q}| < \delta$ implizieren $E(q, \dot{q}) < \mu$.

Betrachten wir die Bewegung mit Anfangsdaten in einer solchen Umgebung. Die Energie wird eingespart, $E(t) = E(0) < \mu$ für jeden $t$. Wenn es einen sofortigen $t_1 > 0$ mit $|q(t_1) - q_0| = \varepsilon$ gab, dann seit $T \ge 0$,
$$
E(t_1) = T(t_1) + V(q(t_1)) \ge V(q(t_1)) \ge \mu ,
$$
gegen $E(t_1) < \mu$. Die Funktion $t \mapsto |q(t) - q_0|$ ist kontinuierlich und beginnt mit einem Wert kleiner als $\delta < \varepsilon$, daher kann sie $\varepsilon$ nicht überschreiten, ohne den Wert $\varepsilon$ zu nehmen; folglich $|q(t) - q_0| < \varepsilon$ für alle $t \ge 0$.

Es bleibt, die Geschwindigkeiten zu kontrollieren. Auf der geschlossenen Kugel des Radius $\varepsilon$ ist die Matrix $\mathbb{A}(q)$ symmetrisch, positiv eindeutig und kontinuierlich, daher hat ihr kleinster Eigenwert einen Infimum $\lambda > 0$ und $T \ge \dfrac{\lambda}{2}\,|\dot{q}|^2$ hält. Aus den Ungleichungen $T \le E < \mu$ ergibt sich, dass
$$
|\dot{q}(t)| < \sqrt{\frac{2\mu}{\lambda}}
$$
für jeden $t \ge 0$. Da $\mu$ auf Null neigt, da $\varepsilon$ auf Null tendiert, kann die Bindung an die Geschwindigkeiten so klein wie gewünscht gemacht werden, und die Konfiguration $q_0$ ist stabil.
:::
::::

:::osservazione{#inversione-parziale titolo="Hinreichende Bedingung und Instabilitätskriterium"}
Das Lagrange-Dirichlet-Theorem gibt eine ausreichende Bedingung. Das umgekehrte Ergebnis gilt in den Fällen, die in den Übungen erfüllt wurden, da, wenn die hessische Matrix von $V$ bei $q_0$ einen negativen Eigenwert zugibt, dann ist das Gleichgewicht durch die Lyapunov Instabilitätstheorien instabil. In den Übungen Stabilität ist daher aus dem Zeichen des Hessischen geschlossen, und nur der Fall, in dem der Hessische ist semidefinite und Singular wird beiseite gelassen.
:::

## Stabilität bei einem Freiheitsgrad

:::richiamo{#richiamo-taylor titolo="Taylor-Formel mit Peano-Restglied"}
$f$ sei eine Funktion der Klasse $C^2$ in einem Viertel von $x_0$. Dann gilt
$$
f(x) = f(x_0) + f'(x_0)\,(x - x_0) + \frac{1}{2}\,f''(x_0)\,(x - x_0)^2 + o\big((x - x_0)^2\big)
$$
für $x \to x_0$. Siehe das Thema Ableitungen und Taylor's Formel in Mathematische Analyse 1.
:::

:::teorema{#criterio-un-grado-di-liberta titolo="Kriterium der zweiten Ableitung"}
Ein konservatives holonomes System mit einem Grad Freiheit soll gegeben werden, mit potentieller Energie $V(q)$ der Klasse $C^2$, und $q_0$ soll eine Gleichgewichtskonfiguration sein, das heißt $V'(q_0) = 0$. Dann gilt
$$
\begin{cases}
V''(q_0) > 0 & \text{stabiles Gleichgewicht} \\[4pt]
V''(q_0) < 0 & \text{instabiles Gleichgewicht}
\end{cases}
$$
Wenn $V''(q_0) > 0$, nach Taylors Formel $V(q) - V(q_0) = \dfrac{1}{2}\,V''(q_0)\,(q - q_0)^2 + o\big((q-q_0)^2\big)$ positiv ist in einem durchschnittenen Viertel von $q_0$, daher $q_0$ ist ein strenges Minimum und die Lagrange-Dirichlet-Theorem gilt. Wenn $V''(q_0) < 0$ die Konfiguration ein strenges Maximum von $V$ und das Gleichgewicht ist instabil. In Anwendungen ist es praktisch, mit dem Potential $U = -V$ zu arbeiten, da das Gleichgewicht stabil ist, wo $U$ ein Maximum hat.
:::

:::esempio{titolo="Die beiden vertikalen Stellungen des Stabs"}
Für die Gelenkstange mit Feder, von $U(\vartheta) = \left( \dfrac{m g \ell}{2} + k\,\ell^2 \right)\cos\vartheta - k\,\ell^2$ folgt, dass
$$
U''(\vartheta) = -\left( \frac{m g \ell}{2} + k\,\ell^2 \right)\cos\vartheta .
$$
Bei $\vartheta = 0$ haben wir $U'' < 0$, also $V'' > 0$ und die Konfiguration mit dem Stab nach unten ist **stabil**; bei $\vartheta = \pi$ haben wir $V'' < 0$ und die Konfiguration mit dem Stab nach oben ist **unstabil**. Die Feder, die $B$ nach unten zieht, verstärkt die Wirkung des Gewichts in beiden Konfigurationen.

::grafico{f="-cos(x)" xmin=-3.6 xmax=3.6 ymin=-1.5 ymax=1.5 punti="0,-1,pieno;3.1416,1,pieno;-3.1416,1,pieno" nomi="ϑ,V" titolo="Die potenzielle Energie des Stabs hat ein Minimum in $\vartheta = 0$ und Maxima in $\vartheta = \pm\pi$"}
:::

:::attenzione{#caso-degenere titolo="Verschwindende zweite Ableitung"}
Wenn $V''(q_0) = 0$ nicht gilt und die Art des Gleichgewichts mit den höheren Ableitungen bestimmt wird. Für $V(q) = q^4$ ist die Konfiguration $q = 0$ ein strenges Minimum, daher ist sie stabil; für $V(q) = -q^4$ ist sie ein strenges Maximum und sie ist instabil; für $V(q) = q^3$ ist sie weder eins noch das andere und das Gleichgewicht ist instabil. In allen drei Fällen $V'(0) = V''(0) = 0$.

::grafico{f="x^4;-x^4;x^3" xmin=-1.3 xmax=1.3 ymin=-1.3 ymax=1.3 punti="0,0,pieno" nomi="q,V" titolo="Drei potenzielle Energien mit $V'(0) = V''(0) = 0$, nämlich $q^4$ (stabil) sowie $-q^4$ und $q^3$ (instabil)"}
:::

## Stabilität bei mehreren Freiheitsgraden

:::definizione{#matrice-hessiana titolo="Hesse-Matrix der potenziellen Energie"}
$V$ werden von der Klasse $C^2$ und $q_0$ eine Gleichgewichtskonfiguration sein lassen. Die **Hessian-Matrix** von $V$ in $q_0$ ist die symmetrische Matrix der Reihenfolge $n$
$$
\mathbb{V} = \left[ \frac{\partial^2 V}{\partial q_h\,\partial q_k}(q_0) \right]_{h,k = 1,\dots,n} .
$$
Es ist die Matrix der quadratischen Form, die ungefähr $V - V(q_0)$ nahe $q_0$, und es erscheint auch in den Gleichungen der kleinen Schwingungen.
:::

:::richiamo{#segno-forma-quadratica titolo="Vorzeichen einer quadratischen Form"}
Eine reale symmetrische Matrix hat reale Selbstwerte. Die zugehörige quadratische Form ist eindeutig positiv, wenn und nur, wenn alle Eigenwerte positiv sind, und äquivalent dazu, nach Sylvesters Kriterium, wenn und nur, wenn alle führenden Haupt-Molls positiv sind. Für eine Matrix der Ordnung zwei wird die Bedingung wie folgt geschrieben:
$$
\begin{cases}
\det \mathbb{V} > 0 \\[4pt]
V_{11} > 0
\end{cases}
$$
$\det \mathbb{V} < 0$ sagt, dass die beiden Eigenwerte ein entgegengesetztes Zeichen haben. Siehe das Thema quadratische Formen und Diagonalisierung in Linear Algebra.
:::

:::teorema{#criterio-hessiano titolo="Kriterium mit der Hesse-Matrix"}
$q_0$ sei eine Gleichgewichtskonfiguration eines konservativen holonomen Systems mit festen, bilateralen und idealen Bindungen, und $\mathbb{V}$ sei die hessische Matrix von $V$ bei $q_0$. Wenn $\mathbb{V}$ positiv ist, dann ist $q_0$ ein strenges Minimum von $V$ und das Gleichgewicht ist stabil durch das Lagrange-Dirichlet-Theorem. Wenn $\mathbb{V}$ einen negativen Eigenwert zugibt, ist das Gleichgewicht instabil.

Bei zwei Graden der Freiheit wird das Kriterium in der Form verwendet, die durch das Vorzeichen des Begründers und des ersten Elements gegeben wird. Ein negativer Faktor reicht aus, um die Instabilität zu beenden, denn die Selbstwertigkeit hat dann ein entgegengesetztes Zeichen, und man braucht sie nicht zu berechnen.
:::

:::esempio{titolo="Doppelpendel aus zwei Stäben"}
Zwei gleich große Stangen mit $m$ Masse und $\ell$ Länge sind klappbar, der erste bei $O$ und der zweite am freien Ende der ersten; die Winkel $\vartheta_1$ und $\vartheta_2$ werden von der nach unten senkrechten gemessen.

::struttura{nodi="O,0,3.4;A,0.9,1.74;B,2.5,1.1" aste="O-A;A-B" vincoli="O,cerniera,90" cerniere="A" tratteggi="0,3.4 0,1.6;0.9,1.74 0.9,0.3" etichette="0.25,2.5,ϑ_1;1.2,0.95,ϑ_2" punti="0.45,2.57,G_1,baricentro;1.7,1.42,G_2,baricentro" titolo="Beim Doppelpendel ist der zweite Stab am freien Ende des ersten angelenkt"}

Die potentielle Energie ist
$$
V = -m g \ell \left( \frac{3}{2}\cos\vartheta_1 + \frac{1}{2}\cos\vartheta_2 \right) ,
$$
und sein Gefälle verschwindet in den vier Konfigurationen mit $\vartheta_1, \vartheta_2 \in \{0, \pi\}$. Der Hesse ist diagonal,
$$
\mathbb{V} = m g \ell
\begin{bmatrix}
\dfrac{3}{2}\cos\vartheta_1 & 0 \\[8pt]
0 & \dfrac{1}{2}\cos\vartheta_2
\end{bmatrix} ,
$$
Die einzige **stable**-Konfiguration ist $(0, 0)$, wobei beide Stäbe nach unten sind; in den anderen drei ist mindestens ein Eigenwert negativ.
:::

## Parameterabhängiges Gleichgewicht

:::osservazione{#parametro-adimensionale titolo="Dimensionsloser Parameter eines Systems"}
Wenn das Potential mehrere Konstanten enthält, wird die Diskussion vereinfacht, indem ein Koeffizient ausgerechnet wird und ein dimensionsloser Parameter, das heißt eine reine Zahl, die zwei Effekte vergleicht, eingeführt wird. In Systemen aus schweren Stäben und Federn ist der Parameter das Verhältnis zwischen der Wirkung des Gewichts und der elastischen, zum Beispiel $\lambda = \dfrac{m g}{2 k \ell}$. Die Gleichgewichtskonfigurationen und ihre Stabilität hängen dann nur von $\lambda$ ab und nicht von den vier Daten getrennt.
:::

:::esempio{#biforcazione titolo="Verzweigung der Gleichgewichtslagen eines Stabs auf zwei Führungen"}
Die gleichmäßige Stange $AB$, Masse $m$ und Länge $\ell$, hat das Ende $A$ auf einer glatten vertikalen Führung und das Ende $B$ auf einer glatten horizontalen Führung; eine Feder von Steifigkeit $k$ und Null natürliche Länge verbindet $B$ mit dem Ursprung $O$.

::struttura{nodi="A,0,2.6;B,3,0" aste="A-B" vincoli="A,carrello,180;B,carrello,270" linee="0,0 4,0;0,0 0,3.2;0,0 0.4,0.3 0.9,0 1.4,0.3 1.9,0 2.4,0.3 2.7,0.15 3,0" punti="1.5,1.3,G,baricentro" etichette="2.45,0.3,ϑ;1.5,0.75,k" forze="1.5 1.3,0,-0.8,mg" titolo="Stab mit $A$ auf der vertikalen Führung, $B$ auf der horizontalen und Feder zwischen $B$ und $O$"}

Mit $\vartheta$ Winkel zwischen der Stange und der horizontalen Führung und $\lambda = \dfrac{m g}{2 k \ell}$ erhalten wir
$$
U'(\vartheta) = \ell\,\cos\vartheta\,\left( k \ell \sin\vartheta - \frac{m g}{2} \right) ,
$$
Die Stange ist somit im Gleichgewicht für $\vartheta = \dfrac{\pi}{2}$, und darüber hinaus, wenn $\lambda < 1$, in den beiden schrägen Konfigurationen mit $\sin\vartheta = \lambda$. Die vertikale Konfiguration ist stabil für $\lambda < 1$ und instabil für $\lambda > 1$, während die beiden schrägen instabil sind. Der Wert $\lambda = 1$ ist ein **Bifurkation**-Wert, da es die Anzahl der Gleichgewichtskonfigurationen ändert und die vertikale Stabilität verliert.

::grafico{f="pi/2" curve="cos(t),pi/2+t,-1.45,1.45" xmin=0 xmax=3 ymin=0 ymax=3.3 nomi="λ,ϑ" etichette="2.2,1.75,ϑ = π/2;0.5,3.05,sin ϑ = λ;1.08,0.2,λ = 1" segmenti="1,0,1,3.15" titolo="Gleichgewichtslagen in Abhängigkeit von $\lambda$. Von der Vertikalen $\vartheta = \dfrac{\pi}{2}$ zweigen bei $\lambda = 1$ die beiden schrägen Äste ab"}
:::

## Die Gleichungen der kleinen Schwingungen

::::teorema{#equazioni-delle-piccole-oscillazioni titolo="Gleichungen der kleinen Schwingungen"}
$q_0$ sei eine Gleichgewichtskonfiguration eines konservativen holonomen Systems mit festen, bilateralen und idealen Bindungen, und $\mathbb{A} = \mathbb{A}(q_0)$ sei die kinetische Matrix berechnet in der Gleichgewichtskonfiguration und $\mathbb{V}$ die hessische Matrix von $V$ bei $q_0$. Die Einstellung $x = q - q_0$, die Bewegungen, die in der Nähe von $q_0$ mit kleinen Geschwindigkeiten stattfinden, werden bis zu höher geordneten Termen durch das lineare System beschrieben
$$
\mathbb{A}\,\ddot{x} + \mathbb{V}\,x = 0 .
$$
Das linearisierte System hat konstante Koeffizienten, daher wird es mit den Methoden der linearen Differentialgleichungen gelöst, und seine Lösungen geben die Periode und die Form der Schwingungen über das Gleichgewicht. Apropos kleine Schwingungen bedeutet, dass die Verschiebung $x$ und die Geschwindigkeit $\dot{x}$ klein genug bleiben, um die vernachlässigten Terme irrelevant zu sein; das Lagrange-Dirichlet-Theorem garantiert, dass über eine stabile Gleichgewichtskonfiguration kleine Anfangsdaten Bewegungen erzeugen, die für jedes Mal klein bleiben.

:::dimostrazione
$T$ und $V$ um $q_0$ erweitern. Im kinetischen Energieersatz $\mathbb{A}(q) = \mathbb{A}(q_0) + O(|x|)$; da $T$ bereits den quadratischen Faktor $\dot{x} \cdot \mathbb{A}\,\dot{x}$ enthält, sind die vernachlässigten Terme in den Variablen $x$ und $\dot{x}$ in Ordnung höher als die zweite, daher
$$
T = \frac{1}{2}\,\dot{x} \cdot \mathbb{A}\,\dot{x} + \cdots
$$
In der potentiellen Energie verschwindet der Term des ersten Grades, da $q_0$ stationär ist, daher durch Taylors Formel
$$
V = V(q_0) + \frac{1}{2}\,x \cdot \mathbb{V}\,x + o(|x|^2) .
$$
Nun schreiben Sie die Lagrange-Gleichungen der quadratischen Lagrange $\mathcal{L} = \dfrac{1}{2}\,\dot{x} \cdot \mathbb{A}\,\dot{x} - \dfrac{1}{2}\,x \cdot \mathbb{V}\,x$. Da $\mathbb{A}$ und $\mathbb{V}$ sind symmetrisch und konstant,
$$
\frac{\partial \mathcal{L}}{\partial \dot{x}} = \mathbb{A}\,\dot{x} ,
\qquad
\frac{\partial \mathcal{L}}{\partial x} = -\,\mathbb{V}\,x ,
$$
und die Gleichungen $\dfrac{d}{dt}\dfrac{\partial \mathcal{L}}{\partial \dot{x}} - \dfrac{\partial \mathcal{L}}{\partial x} = 0$ werden $\mathbb{A}\,\ddot{x} + \mathbb{V}\,x = 0$.
:::
::::

:::teorema{#pulsazioni-proprie titolo="Eigenkreisfrequenzen"}
$\mathbb{A}$ positiv und $\mathbb{V}$ positiv sein. Das System $\mathbb{A}\,\ddot{x} + \mathbb{V}\,x = 0$ gibt Lösungen der Form $x(t) = u\,\cos(\omega t + \varphi)$, mit $u \neq 0$ einem konstanten Vektor zu, wenn und nur wenn
$$
\det\big( \mathbb{V} - \omega^2\,\mathbb{A} \big) = 0 ,
\qquad
\big( \mathbb{V} - \omega^2\,\mathbb{A} \big)\,u = 0 .
$$
Die Gleichung $\det(\mathbb{V} - \omega^2 \mathbb{A}) = 0$, die als **-Charakteristik-Gleichung**bezeichnet wird, ist algebraisch des Grades $n$ in $\omega^2$ und gibt $n$ reale und positive Wurzeln $\omega_1^2, \dots, \omega_n^2$, die als**natürliche Kreisfrequenzen** des Systems. $x = u\cos(\omega t + \varphi)$ in das System zu ersetzen, ergibt $(-\omega^2 \mathbb{A} + \mathbb{V})\,u\,\cos(\omega t + \varphi) = 0$, was für jeden $t$ gilt, wenn und nur, wenn der Vektor $(\mathbb{V} - \omega^2\mathbb{A})\,u$ Null ist; ein solches homogenes System hat nicht Null Lösungen, wenn und nur, wenn der Determinant der Koeffizientenmatrix verschwindet.

Die Wurzeln sind real und positiv, weil $\mathbb{A}$ und $\mathbb{V}$ symmetrisch und positiv definitiv sind. Tatsächlich ist $\omega^2$ ein Eigenwert der Matrix $\mathbb{A}^{-1}\mathbb{V}$, die einer symmetrischen positiven definitiven Matrix ähnlich ist, und für jeden Eigenvektor $u$ haben wir $\omega^2 = \dfrac{u \cdot \mathbb{V}\,u}{u \cdot \mathbb{A}\,u} > 0$. Wenn $\mathbb{V}$ stattdessen einen negativen Eigenwert zugibt, d.h. wenn das Gleichgewicht instabil ist, hat die charakteristische Gleichung eine Wurzel $\omega^2 < 0$ und die entsprechende Lösung enthält ein wachsendes Exponential, so dass sich die Bewegung von der Konfiguration entfernt.
:::

:::osservazione{#coordinate-dall-equilibrio titolo="Von der Gleichgewichtslage aus gemessene Koordinaten"}
In den Übungen ist es praktisch, die Gleichgewichtskonfiguration als Ursprung der Koordinaten zu nehmen, da der Erst-Grad-Begriff der potentiellen Energie dann Null ist und nur die quadratischen Terme in der Ausdehnung bleiben. Ein Massekörper $m$, der an einer Konstantfeder $k$ hängt, hat potenzielle Energie $V(s) = \dfrac{1}{2}\,k\,(s - \ell_0)^2 - m g s$, mit $s$ Abstand zum Aufhängungspunkt; Platz $s = s_0 + x$ mit $s_0 = \ell_0 + \dfrac{m g}{k}$ ergibt $V = \dfrac{1}{2}\,k\,x^2 + \text{konstant}$, so dass das Gewicht nicht mehr erscheint und der Puls $\sqrt{\dfrac{k}{m}}$ ist, unabhängig von der statischen Dehnung der Feder. Das gleiche geschieht in jedem System, in dem das Gewicht nur eine Verschiebung der Gleichgewichtskonfiguration erzeugt.
:::

:::teorema{#oscillazioni-un-grado-di-liberta titolo="Kreisfrequenz und Periodendauer bei einem Freiheitsgrad"}
Für ein System mit einem Freiheitsgrad mit kinetischer Energie $T = \dfrac{1}{2}\,a(q)\,\dot{q}^2$ und stabiler Gleichgewichtskonfiguration $q_0$ mit $V''(q_0) > 0$ ist die Gleichung der kleinen Schwingungen $a(q_0)\,\ddot{x} + V''(q_0)\,x = 0$, daher ist die Bewegung harmonisch mit Kreisfrequenz und Periode
$$
\omega = \sqrt{\frac{V''(q_0)}{a(q_0)}} ,
\qquad
\mathcal{T} = \frac{2\pi}{\omega} .
$$
Der Koeffizient $a(q_0)$ ist die Trägheit des Systems in Bezug auf die gewählte Koordinaten und $V''(q_0)$ ist seine Steifigkeit, daher für gleiche Trägheit, ein gekrümmteres Potential gibt schneller Schwingungen.
:::

:::esempio{titolo="Periodendauer des physikalischen Pendels"}
Für die gleichmäßige Stange an einem Ende, $T = \dfrac{1}{2}\,\dfrac{m\ell^2}{3}\,\dot{\vartheta}^2$ und $V = -\dfrac{m g \ell}{2}\cos\vartheta$, also $V''(0) = \dfrac{m g \ell}{2}$ und
$$
\omega^2 = \frac{\dfrac{m g \ell}{2}}{\dfrac{m \ell^2}{3}} = \frac{3 g}{2 \ell} ,
\qquad
\mathcal{T} = 2\pi\sqrt{\frac{2\ell}{3g}} .
$$
Der Vergleich mit dem einfachen Pendel, das $\omega^2 = \dfrac{g}{L}$ hat, ergibt die **verringerte Länge** $L = \dfrac{2\ell}{3}$, daher oszilliert der Stab wie ein einfaches Pendel der Länge zwei Drittel der Stange.
:::

## Eigenschwingungsformen und Normalkoordinaten

:::definizione{#modi-normali titolo="Eigenschwingungsformen"}
Ein **normaler Modus** ist eine Lösung der Gleichungen kleiner Schwingungen, bei der alle Koordinaten mit demselben Puls und Phasen schwingen,
$$
x(t) = u_r\,\cos(\omega_r t + \varphi_r) ,
$$
$\omega_r$ ist eine natürliche Kreisfrequenz und $u_r$ eine nichtzero-Lösung von $(\mathbb{V} - \omega_r^2\,\mathbb{A})\,u = 0$. Der Vektor $u_r$ ist bis zu einem Faktor definiert und sagt, in welchem Verhältnis sich die Koordinaten bewegen, da die Komponenten des gleichen Zeichens in derselben Richtung oszillieren und die des entgegengesetzten Zeichens in entgegengesetzter Richtung oszillieren. Die allgemeine Bewegung ist die Überlagerung der $n$ Modi,
$$
x(t) = \sum_{r=1}^{n} c_r\,u_r\,\cos(\omega_r t + \varphi_r) ,
$$
mit den $2n$ Konstanten $c_r$ und $\varphi_r$, die durch die Anfangsdaten bestimmt werden.
:::

:::osservazione{#coordinate-normali titolo="Normalkoordinaten"}
Die Eigenvektoren $u_1, \dots, u_n$ können in Bezug auf $\mathbb{A}$ orthogonal gewählt werden, d.h. mit $u_r \cdot \mathbb{A}\,u_s = 0$ für $r \neq s$, und sie bilden eine Basis. Schreiben $x = \sum_r \xi_r\,u_r$ erhält man die **normalen Koordinaten** $\xi_r$, die die ungekoppelten Gleichungen erfüllen
$$
\ddot{\xi}_r + \omega_r^2\,\xi_r = 0 ,
\qquad r = 1, \dots, n .
$$
Jede normale Koordinaten verhält sich daher als harmonischer Oszillator unabhängig von den anderen.

Die Orthogonalität in Bezug auf $\mathbb{A}$ dient auch dazu, die Konstanten aus den Anfangsdaten zu erhalten, da die Multiplikation von $x(0) = \sum_r \xi_r(0)\,u_r$ skalarly mit $\mathbb{A}\,u_s$ nur die Terme mit $r = s$, woher
$$
\xi_s(0) = \frac{u_s \cdot \mathbb{A}\,x(0)}{u_s \cdot \mathbb{A}\,u_s} ,
\qquad
\dot{\xi}_s(0) = \frac{u_s \cdot \mathbb{A}\,\dot{x}(0)}{u_s \cdot \mathbb{A}\,u_s} .
$$
Ein Bewegung, das mit $\dot{x}(0) = 0$ und $x(0)$ parallel zu einem einzigen Automotor startet, regt diesen einen Weg an, und das System schwingt mit dem entsprechenden Puls.
:::

:::esempio{titolo="Zwei Massen und drei Federn"}
Zwei Punktpartikel der Masse $m$ gleiten auf eine glatte horizontale Führung und sind mit den Wänden und miteinander durch drei gleiche Steifigkeitsfedern $k$ verbunden. $x_1$ und $x_2$ die Abszisse aus den jeweiligen Gleichgewichtspositionen,
$$
\mathbb{A} = m
\begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix} ,
\qquad
\mathbb{V} = k
\begin{bmatrix} 2 & -1 \\ -1 & 2 \end{bmatrix} ,
$$
und die charakteristische Gleichung $(2k - m\omega^2)^2 - k^2 = 0$ ergibt $\omega_1^2 = \dfrac{k}{m}$ und $\omega_2^2 = \dfrac{3k}{m}$. Der erste Modus ist $u_1 = (1, 1)$, in dem sich die beiden Massen zusammen bewegen und die zentrale Feder entladen bleibt. Die zweite ist $u_2 = (1, -1)$, in der sich die Massen in Opposition nähern und auseinander bewegen und die zentrale Feder doppelt so stark verformt. Die normalen Koordinaten sind $\xi_1 = \dfrac{x_1 + x_2}{2}$ und $\xi_2 = \dfrac{x_1 - x_2}{2}$.

::struttura{poligoni="2,0 3,0 3,1 2,1;5,0 6,0 6,1 5,1" linee="0,0 8,0;0,0 0,1.6;8,0 8,1.6;0,0.5 0.4,0.75 0.9,0.25 1.4,0.75 1.9,0.5 2,0.5;3,0.5 3.4,0.75 3.9,0.25 4.4,0.75 4.9,0.25 5,0.5;6,0.5 6.4,0.75 6.9,0.25 7.4,0.75 7.9,0.5 8,0.5" etichette="1,1.15,k;4,1.15,k;7,1.15,k;2.5,0.5,m;5.5,0.5,m" frecce="2.5,1.5,3.3,1.5,x_1;5.5,1.5,6.3,1.5,x_2" titolo="Zwei Massen und drei Federn mit von den Gleichgewichtslagen aus gemessenen Ortskoordinaten"}
:::

## Kleine gedämpfte Schwingungen

:::osservazione{#oscillazioni-smorzate titolo="Viskose Dämpfung"}
Wenn ein zähflüssiger Widerstand in das System mit einem Freiheitsgrad, das heißt, ein Kräftesystem der Lagrangeschen Komponente $-h\,\dot{q}$ mit $h > 0$, aufgenommen wird, wird die Gleichung der kleinen Schwingungen über eine stabile Gleichgewichtskonfiguration
$$
a\,\ddot{x} + h\,\dot{x} + V''\,x = 0 ,
$$
Das heißt $\ddot{x} + 2\beta\,\dot{x} + \omega_0^2\,x = 0$ mit $\beta = \dfrac{h}{2a}$ und $\omega_0^2 = \dfrac{V''}{a}$. Die charakteristische Gleichung $s^2 + 2\beta s + \omega_0^2 = 0$ unterscheidet die drei Fälle
$$
\begin{cases}
\beta < \omega_0 & x = C\,e^{-\beta t}\cos(\omega t + \varphi), \quad \omega = \sqrt{\omega_0^2 - \beta^2} \\[4pt]
\beta = \omega_0 & x = (C_1 + C_2 t)\,e^{-\beta t} \\[4pt]
\beta > \omega_0 & x = C_1 e^{s_1 t} + C_2 e^{s_2 t}, \quad s_{1,2} < 0
\end{cases}
$$
Im ersten Fall ist die Bewegung oszillierend mit Amplitude, die wie $e^{-\beta t}$ und Pseudo-Periode $\dfrac{2\pi}{\omega}$ abnimmt; der Wert $h = 2a\,\omega_0$, der den ersten Fall von den anderen trennt, ist die **kritische Dämpfung**. In allen drei Fällen neigt die Lösung zu Null, daher ist die Gleichgewichtskonfiguration asymptotisch stabil. Siehe das Thema Dynamik eines Teilchens für den gedämpften Oszillator und für Resonanz.

::grafico{f="exp(-0.25*x)*cos(3*x);exp(-0.25*x)" xmin=0 xmax=12 ymin=-1.2 ymax=1.2 nomi="t,x" titolo="Gedämpfte Schwingung mit der Hüllkurve $C\,e^{-\beta t}$ für die Amplitude"}
:::
