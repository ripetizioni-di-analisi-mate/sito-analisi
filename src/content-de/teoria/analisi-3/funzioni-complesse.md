---
titolo: "Holomorphe Funktionen und komplexer Logarithmus"
sommario: "Komplexe Ableitung, Cauchy-Riemannsche Differentialgleichungen, harmonische Funktionen, Exponentialfunktion, Logarithmus und konforme Abbildungen."
---

## Funktionen und Grenzwerte in der komplexen Ebene

:::definizione{#dominio-complesso titolo="Funktion einer komplexen Variablen"}
Eine Funktion $f:\Omega\subseteq\mathbb C\to\mathbb C$ schreibt man $f(z)=u(x,y)+iv(x,y)$, mit $z=x+iy$. Die Funktionen $u,v$ sind ihre reellen und Imaginärteile. $z_0$ sei ein Häufungspunkt von $\Omega$. Die Funktion hat einen Grenzwert von $L$ bei $z_0$, wenn für jeden $\varepsilon>0$ eine $\delta>0$ so groß ist, dass $|f(z)-L|<\varepsilon$ für jeden Punkt $z$ in der Definitionsmenge $0<|z-z_0|<\delta$ zufrieden stellend ist. Der Betrag misst die Entfernung im Ebene, also muss dieselbe Umgebung für jede Richtung des Anflugs arbeiten. Da $|a+ib|^2=a^2+b^2$ entspricht dies der Konvergenz der beiden reell bewerteten Komponenten.

Für $f(z)=z^2$ ist es $u=x^2-y^2$, $v=2xy$. Die Definitionsmenge ist $\mathbb C$, und die Funktion ist stetig, weil seine Komponenten Polynome sind.
:::

:::esempio{titolo="Ein wegabhängiger Grenzwert"}
Betrachten wir $f(z)=\dfrac{\overline z}{z}$ für $z\ne0$. Für $z=re^{i\theta}$ wird $f(z)=e^{-2i\theta}$ erreicht. Auf der positiven reellen Achse entspricht der Quotient $1$. Auf der positiven imaginären Achse ist das Argument $z$ $\dfrac{\pi}{2}$, also der Quotient gleich $-1$. Beide Wege nähern sich dem Ursprung und geben verschiedene Werte an, so dass der Grenzwert nicht existiert. Der Grenzwert besteht entlang jedes Strahls, und der Betrag von $f$ ist immer eins. Um zu entscheiden, ob der Grenzwert in der Ebene existiert, müssen wir auch die Argumente vergleichen, die die Werte auf dem Einheitskreis lokalisieren.

::grafico{uguale=1 nomi="Re,Im" xmin=-1.5 xmax=3 ymin=-1.4 ymax=3 vettori="2.4,0,0.5,0;0,2.4,0,0.5" punti="0,0,vuoto" etichette="1.6,-0.45,f = 1;0.65,1.8,f = −1" titolo="Bei Annäherung an den Ursprung aus zwei verschiedenen Richtungen hat der Quotient aus der konjugierten Zahl und der Zahl selbst unterschiedliche Werte"}
:::

:::osservazione
Die Überprüfung einer endlichen Anzahl von Pfaden reicht nicht aus, um einen Grenzwert zu setzen. Man kann stattdessen den Betrag der Differenz durch eine Menge binden, die auf Null neigt und nur von der Entfernung abhängt. Wenn zum Beispiel $g(z)=\dfrac{x^2y}{x^2+y^2}$ für $z\ne0$, dann $|g(z)|\le |y|\le |z|$, da das Verhältnis von $x^2$ zu $x^2+y^2$ höchstens eins ist. Der Grenzwert hält für jeden Ansatz, also ist der Grenzwert Null.
:::

:::esempio{titolo="Stetige Fortsetzung eines Quotienten"}
Betrachten wir $f(z)=\dfrac{z^3-1}{z-1}$ für $z\ne1$. Der Faktor des Zählers gibt $f(z)=z^2+z+1$ auf der Definitionsmenge, also ist der Grenzwert bei $1$ $3$. Wir können auch eine direkte Schätzung erhalten. Tatsächlich, $f(z)-3=(z-1)(z+2)$, und in der Scheibe mit $1$ mit Radius eins haben wir $|z+2|\le |z-1|+3<4$. Daher $|f(z)-3|<4|z-1|$, und wir können $\delta=\min\left(1,\dfrac{\varepsilon}{4}\right)$ nehmen. Der Wert $f(1)=3$ ist die einzigartige Wahl, die die Funktion stetig macht, da Stetigkeit den Wert an der Stelle benötigt, um der Grenzwert zu erreichen.
:::

:::attenzione
Selbst das Ankreuzen der Grenzwert entlang *jeder* Geraden kann die Frage offen lassen. Lassen Sie $F(x+iy)=\dfrac{x^2y}{x^4+y^2}$ weg vom Ursprung. Auf der vertikalen Linie ist die Funktion Null. Zusammen mit $y=mx$ mit $m\ne0$ reduziert sich der Ausdruck auf $\dfrac{mx}{x^2+m^2}$, was auf Null neigt. Für $m=0$ verschwindet der Zähler. Entlang der Parabel $y=x^2$ ist der Quotient jedoch $\dfrac12$ für jeden $x\ne0$. Entlang dieser Parabel haben die beiden Terme im Nenner die gleiche Größe, seit $y^2=x^4$. Der Grenzwert in der Ebene existiert daher nicht.
:::

## Komplexe Ableitung und Holomorphie

:::definizione{#derivata-complessa titolo="Ableitung und holomorphe Funktion"}
Für einen offenen Satz $\Omega$ und einen Punkt $z_0\in\Omega$ ist das **komplexe Ableitung**
$$
f'(z_0)=\lim_{h\to0,\ h\in\mathbb C}\frac{f(z_0+h)-f(z_0)}h.
$$
Der Bericht muss denselben Grenzwert für reale, imaginäre und andere Erhöhungen haben. Die Funktion ist **holomorf** von $\Omega$, wenn sie an jedem Punkt differenziert werden kann; sie ist vollständig, wenn sie holomorf auf $\mathbb C$ ist. Für $z^2$ ist das Verhältnis $2z_0+h$, also $f'(z_0)=2z_0$. Summe und Produkt ergeben sich aus den üblichen Regeln an den Stellen, an denen beide Funktionen differenziert werden können. Bei dem Quotienten muss der Nenner auch von Null abweichen. Für die Zusammensetzung ist die Abzweigbarkeit der inneren Funktion an der Stelle und der äußeren Funktion an der Bildstelle erforderlich.
:::

:::attenzione
Für $f(z)=\overline z$ beträgt der Quotient $\dfrac{\overline h}h$. Sein Wert ist $1$ für reelle und $-1$ für rein imaginäre Stufen. So ist die komplexe Konjugation stetig, aber nirgendwo komplex differenzierbar.
:::

:::osservazione
Wenn die Ableitung existiert, können wir $f(z_0+h)-f(z_0)=f'(z_0)h+o(|h|)$ für kleine Schritten schreiben. Der lineare Teil ist daher eine Multiplikation durch eine einzige komplexe Zahl, unabhängig von der Richtung von $h$. Für $f(z)=z^2$ bei $z_0=1+i$ beträgt der Faktor $2+2i$. Um zuerst eine positive reelle Erhöhung zu bestellen, gibt ein Vektor nach Nordosten. Ein positiver imaginärer Anstieg erzeugt dagegen einen Transporter, der Richtung Nordwesten führt. Der zweite Vektor ist der erste, der durch einen rechten Winkel gedreht wird, genau wie bei den ursprünglichen Schritten.

::grafico{uguale=1 nomi="Re,Im" xmin=-3.5 xmax=3.5 ymin=-1.2 ymax=3.5 vettori="0,0,2,2;0,0,-2,2" etichette="2.4,2.25,Df(1);-2.4,2.5,Df(i)" titolo="Das Differential von $z^2$ an der Stelle $1+i$ bildet die beiden Koordinatenrichtungen auf zwei gleich lange orthogonale Vektoren ab"}
:::

:::osservazione
Ein reeller Differenzwert ist eine lineare Abbildung über die Träger des Plans. Wenn man es mit $T$, dann sind $T(1)$ und $T(i)$ die Bilder der beiden Träger der Basis. Jede Erhöhung $h=x+iy$ kann durch $h$ und deren Konjunktivat geschrieben werden, da $x=\dfrac{h+\overline h}{2}$ und $y=\dfrac{h-\overline h}{2i}$. Folgende
$$
T(h)=Ah+B\overline h,\qquad
A=\frac{T(1)-iT(i)}2,\qquad
B=\frac{T(1)+iT(i)}2.
$$
Die Aufteilung des linearen Teils des Inkrements um $h$ ergibt einen Quotient, der den Term $B\dfrac{\overline h}{h}$ enthält. Auf der reellen Achse ist dieser Term gleich $B$, und auf der imaginären Achse gleich $-B$. Wenn also das reelle Differential existiert, existiert das komplexe Ableitung genau dann, wenn $B=0$, in diesem Fall $A$ entspricht. Diese Charakterisierung unterscheidet eine real-lineare Abbildung von der Multiplikation durch eine komplexe Zahl.
:::

:::esempio{titolo="Unterschiedliche Streckungsfaktoren entlang der Achsen"}
Für $f(x+iy)=x+2iy$ ist das reelle Differential die Funktion selbst. Wir erhalten $T(1)=1$ und $T(i)=2i$, also $A=\dfrac32$ und $B=-\dfrac12$. Der Differenzquotient entspricht $1$ in der reellen Richtung und $2$ in der imaginären Richtung. So ist die Funktion überall als reelle Karte differenzierbar und nirgendwo komplex differenzierbar.
:::

## Cauchy-Riemannsche Differentialgleichungen

::::teorema{#cauchy-riemann titolo="Cauchy-Riemannsche Differentialgleichungen"}
Wenn $f=u+iv$ bei $z_0$ komplex differenzierbar ist, erfüllen seine partielle Ableitungen
$$
u_x=v_y,\qquad u_y=-v_x.
$$
Umgekehrt, wenn $u,v$ sind differenzierbar als reelle Funktionen bei $z_0$ und erfüllen diese Gleichungen dort, dann $f$ ist komplex differenzierbar und $f'(z_0)=u_x(z_0)+iv_x(z_0)$. Insbesondere $C^1$ Komponenten, die die Gleichungen auf einem offenen Satz erfüllen, definieren eine holomorphe Funktion.

:::dimostrazione
Mit reellen Erhöhungen liegt das Verhältnis bei $u_x+iv_x$; mit imaginären Erhöhungen liegt es bei $v_y-iu_y$. Gleichheit gibt Gleichungen. Dagegen haben reelle Differenzierung und Gleichungen zu
$$
f(z_0+h)-f(z_0)=(u_x+iv_x)h+o(|h|).
$$
Nach der Teilung durch $h$ neigt der Rest zu Null.
:::
::::

:::esempio{titolo="Differenzierbarkeit nur im Ursprung"}
Für $f(z)=|z|^2$ ist es $u=x^2+y^2$, $v=0$. Die Gleichungen erfordern $x=y=0$. Am Anfang, $\dfrac{|h|^2}h=\overline h\to0$. $f'(0)=0$, doch $f$ ist nicht holomorph auf jeder nicht leeren offenen Menge.
:::

:::esempio{titolo="Überprüfung an einem komplexen Quotienten"}
Für $f(z)=\dfrac1z$ mit $z\ne0$, Satz $r^2=x^2+y^2$. Dann $u=\dfrac{x}{r^2}$ und $v=-\dfrac{y}{r^2}$. Die Komponenten sind der Klasse $C^1$ auf der offenen Menge, wo der Nenner positiv ist. Die quotient Regel gibt
$$
\begin{aligned}
u_x&=\frac{y^2-x^2}{r^4}=v_y,\\
u_y&=-\frac{2xy}{r^4}=-v_x .
\end{aligned}
$$
Die Berechnung hält über die gesamte durchbrochene Ebene. Die Quotientenregel gibt die Ableitung $f'(z)=-\dfrac1{z^2}$. Tatsächlich ist der Zähler $u_x+iv_x$ $y^2-x^2+2ixy$, was $-\overline z^2$ entspricht. Die Neufassung $-\dfrac1{z^2}$ in Bezug auf das Konjugat gibt die gleiche Vereinfachung.
:::

:::attenzione
Wenn die partiellen Ableitungen existieren und beide Gleichungen an einem Punkt erfüllen, muss die reelle Differenzierung noch überprüft werden. Definieren $f(0)=0$ und, weg vom Ursprung, $f(z)=\dfrac{x^2y}{x^2+y^2}$. Die Funktion verschwindet auf beiden Achsen, so dass alle partielle Ableitungen ihrer beiden Komponenten Null am Ursprung sind. Für $z=t(1+i)$ mit $t\ne0$ haben wir jedoch $f(z)=\dfrac t2$, und der Differenzquotienten ist $\dfrac1{2(1+i)}$. Die Quotienten entlang der Achsen sind Null, so dass es keine komplexe Ableitung am Ursprung gibt. Die gebundene $|f(z)|\le |z|$ zeigt jedoch, dass die Funktion dort stetig ist.
:::

:::esempio{titolo="Eine Ableitung, die nur in einem Punkt existiert"}
Sowohl $f(z)=z+\overline z^2$. Die Komponenten sind echte Polynome, so dass die Funktion in der gesamten Ebene reell differenzierbar ist. Bei $z_0$ wird der Wert der Funktion subtrahiert und das Quadrat des Konjugats erweitert. Das ergibt sich
$$
\frac{f(z_0+h)-f(z_0)}h
=1+2\overline{z_0}\frac{\overline h}{h}
+\frac{\overline h^2}{h}.
$$
Der letzte Term hat Betrag $|h|$ und neigt zu Null. Der Mittelbegriff hat gegenüberliegende Grenzwerte entlang der beiden Achsen, es sei denn $z_0=0$. Die Ableitung existiert daher nur am Ursprung und entspricht $1$. Dort ist der lineare Teil des Inkrements genau $h$, weil der Konjugatbegriff der zweiten Ordnung ist. Selbst ein Nicht-Null-Ableitung an einem Punkt ist daher nicht ausreichend, um Holomorphizität in einer Umgebung dieses Punktes zu etablieren.
:::

## Exponentialfunktion und trigonometrische Funktionen

:::definizione{#esponenziale-complesso titolo="Komplexe Exponentialfunktion"}
Die Reihe $e^z=\sum_{n=0}^{\infty}\dfrac{z^n}{n!}$ konvergiert über $\mathbb C$ und kann nach Termen differenziert werden. Es gilt
$$
e^{x+iy}=e^x(\cos y+i\sin y),\qquad (e^z)'=e^z.
$$
So ist das Exponential vollständig, verschwindet nie und hat Periode $2\pi i$. Definitionen
$$
\sin z=\frac{e^{iz}-e^{-iz}}{2i},\qquad
\cos z=\frac{e^{iz}+e^{-iz}}2
$$
geben ganze Funktionen mit den üblichen abgeleiteten Formeln. Für $w\ne0$ sind alle Lösungen von $e^z=w$ $\log|w|+i(\theta+2k\pi)$, wobei $\theta$ ein Argument von $w$ und $k\in\mathbb Z$ ist.
:::

:::osservazione
Auf der Linie $x=c$ bleibt der Betrag von $e^{c+iy}$ gleich $e^c$ und sein Polarwinkel steigt mit $y$. Das Bild ist also ein Kreis, der gegen den Uhrzeigersinn zurückverfolgt wird, mit einer Umdrehung für jedes Intervall der Länge $2\pi$. In der Zeile $y=c$ bleibt das Argument fixiert. Mit $x$ erhöht sich der Bildpunkt im Winkel $c$ nach außen entlang des Strahls. Diese beiden Bilder erklären, warum der Betrag des Exponentials den reellen Teil des Exponenten bestimmt, während das Argument den Imaginärteil bis zu ganzen Drehungen bestimmt.

::grafico{uguale=1 nomi="Re,Im" xmin=-3 xmax=3.5 ymin=-3 ymax=3.5 curve="2*cos(t),2*sin(t),0,6.283185307179586" vettori="0,0,2.45,2.45" punti="2,0,pieno,2;0,2,pieno,2i" titolo="Das Bild der Geraden $\operatorname{Re}z=\log 2$ ist der Kreis mit Radius $2$, das Bild der Geraden $\operatorname{Im}z=\dfrac{\pi}{4}$ eine Halbgerade"}
:::

:::esempio{titolo="Nullstellen des komplexen Sinus"}
Die Gleichung $\sin z=0$ entspricht $e^{iz}=e^{-iz}$ und damit $e^{2iz}=1$. Schreiben $z=x+iy$ gibt $|e^{2iz}|=e^{-2y}$. Der Betrag ist nur ein Betrag, wenn $y=0$. Dies hinterlässt die reelle Gleichung $2x=2k\pi$, die $z=k\pi$ mit $k\in\mathbb Z$ gibt. Die gleiche Berechnung gilt für $e^{2iz}=w$ mit $w\ne0$ und $|w|\ne1$. In diesem Fall bestimmt der Betrag zuerst $y$ und das Argument dann $x$.
:::

:::esempio{titolo="Ein Kosinuswert außerhalb des reellen Wertebereichs"}
Es löst $\cos z=2$. Platz $w=e^{iz}$, man hat $w\ne0$ und die Gleichung wird $w+w^{-1}=4$. Durch Multiplikation mit $w$ erhalten Sie $w^2-4w+1=0$. Die Wurzeln sind $2+\sqrt3$ und $2-\sqrt3$, beide positiv, und ihr Produkt ist eins wert. Für $z=x+iy$ ist die Zahl $e^{iz}=e^{-y}e^{ix}$ nur dann reell positiv, wenn $x=2k\pi$, mit $k$ vollständig. Der Betrag liefert $e^{-y}=2+\sqrt3$ oder $e^{-y}=2-\sqrt3$. Da beide Werte einander entsprechen, sind die entsprechenden Werte von $y$ entgegengesetzt. Das ergibt sich
$$
z=2k\pi\pm i\log(2+\sqrt3),\qquad k\in\mathbb Z.
$$
Der imaginäre Term erlaubt dem Kosinus, den erforderlichen Wert zu nehmen. Wenn $a=\log(2+\sqrt3)$, die exponentielle Formel ergibt $\cos(ia)=\dfrac{e^a+e^{-a}}2=2$.
:::

## Logarithmus und komplexe Potenzen

:::definizione{#logaritmo titolo="Logarithmuszweig"}
Ein holomorpher Logarithmuszweig auf einem offenen $\Omega$, der Null ausschließt, ist eine $L$ holomurf Funktion mit $e^{L(z)}=z$. Die Hauptbranche ist
$$
\operatorname{Log}z=\log|z|+i\operatorname{Arg}z,\qquad -\pi<\operatorname{Arg}z<\pi,
$$
auf Definitionsmenge $\mathbb C\setminus(-\infty,0]$ und abgeleitete $\dfrac1z$. Auf einer einfach zusammenhängenden Definitionsmenge, die Null ausschließt, gibt es einen Zweig; über alles $\mathbb C\setminus\{0\}$ gibt es keinen globalen Holomorph-Ast. $L$, definiert als $z^\alpha=e^{\alpha L(z)}$, abgeleitet als $\alpha e^{(\alpha-1)L(z)}$.

Die Hauptwurzel von $i$ ist $e^{\frac{i\pi}{4}}$; die beiden Lösungen von $w^2=i$ sind $e^{\frac{i\pi}{4}}$ und $-e^{\frac{i\pi}{4}}$.
:::

:::attenzione
Für $z=w=e^{\frac{3\pi i}{4}}$ beträgt die Summe der wichtigsten Logarithmen $\dfrac{3\pi i}2$, während der Hauptlogarithmus des Produkts $-\dfrac{\pi i}2$ beträgt. Die Formel für den Logarithmus eines Produkts erfordert eine kompatible Argumentationswahl.
:::

:::osservazione
Entlang des Schnittes für den Hauptlogarithmus, nähert sich ein ungleich Nullpunkt von gegenüberliegenden Seiten gibt verschiedene einschränkende Argumente. So neigt das Argument, wie $z\to-2$ von oben, zu $\pi$. Von unten neigt es zu $-\pi$. Der reelle Teil neigt in beiden Fällen zu $\log 2$, so dass der Sprung zwischen den beiden Grenzwerten des Logarithmus $2\pi i$ beträgt. Ein anderer Schnitt erzeugt einen anderen Zweig. Für den Zweig mit $0<\arg z<2\pi$ ist die nichtnegative Realachse ausgeschlossen.

::grafico{uguale=1 nomi="Re,Im" xmin=-4 xmax=2.5 ymin=-2.2 ymax=2.2 linee="-4,0 0,0" punti="0,0,vuoto;-2,0,vuoto" vettori="-2,1.7,-2,0.32;-2,-1.7,-2,-0.32" etichette="-1.35,1.4,Arg → π;-1.3,-1.4,Arg → −π" titolo="Bei Annäherung an $-2$ von beiden Seiten des Verzweigungsschnitts des Hauptzweigs hat das Argument unterschiedliche Grenzwerte"}
:::

:::esempio{titolo="Hauptzweig der Wurzelfunktion"}
Für $z=re^{i\theta}$ mit $-\pi<\theta<\pi$ ist die Haupt-Quadratwurzel $\sqrt r e^{\frac{i\theta}{2}}$. Sein Argument liegt strikt zwischen $-\dfrac{\pi}{2}$ und $\dfrac{\pi}{2}$, so dass sein reeller Teil positiv ist. Also ist sein wirklicher Teil positiv. Wenn $w$ zur rechten Halbebene gehört, dann $w^2$ gehört zur Definitionsmenge des Hauptzweigs und die Hauptwurzel halbiert das Argument von $w^2$, indem sie genau das Argument von $w$ zurückgibt. Die Quadratur auf der rechten Halbebene und die Übernahme der wichtigsten Quadratwurzel sind daher umgekehrte Operationen.

::grafico{uguale=1 nomi="Re,Im" xmin=-2.5 xmax=2.5 ymin=-2.5 ymax=2.5 curve="2*cos(t),2*sin(t),-1.5707963267948966,1.5707963267948966" punti="0,2,vuoto;0,-2,vuoto;2,0,pieno" titolo="Die Hauptwerte der Quadratwurzeln der Zahlen mit Betrag $4$ durchlaufen den rechten Halbkreis mit Radius $2$ ohne die beiden Endpunkte"}
:::

:::osservazione
Dem Einheitskreis folgend zeigt, was verhindert, dass ein globaler Logarithmus existiert. Wenn $L$ ein Ast auf der gesamten durchbohrten Ebene wäre, dann wäre $\operatorname{Im}L(e^{it})-t$ ein Integer-Multiple von $2\pi$. Sie würde ständig von $t$ abhängen und daher konstant von $[0,2\pi]$ sein. Aber der Punkt $e^{it}$ ist an den beiden Endpunkten gleich, so dass die Werte von $\operatorname{Im}L(e^{it})$ übereinstimmen müssten. Die Beständigkeit würde sie stattdessen zwingen, sich bis $2\pi$ zu unterscheiden.
:::

:::esempio{titolo="Ein lokaler Zweig um einen Punkt auf dem Verzweigungsschnitt"}
In der Scheibe $|z+2|<1$ können wir sogar einen Logarithmus um den Punkt $-2$ konstruieren, der vom Bereich des Hauptzweiges ausgeschlossen ist. $\dfrac z{-2}$ gehört zu der Scheibe mit $1$ mit Radius $\dfrac12$, die in der rechten Halbebene liegt. Wir definieren daher
$$
L(z)=\log 2+i\pi+\operatorname{Log}\left(\frac z{-2}\right).
$$
Da $e^{\log 2+i\pi}=-2$ und $e^{\operatorname{Log}(\dfrac z{-2})}=\dfrac z{-2}$ entspricht das Produkt $z$. Die Funktion $L$ ist daher ein holomorpher Zweig auf der Scheibe. Bei $-2$ ist sein Wert $\log 2+i\pi$. Betrachten wir zum Vergleich $-2+\dfrac i2$ und $-2-\dfrac i2$. An der ersten Stelle ist das Argument $\dfrac z{-2}$ $-\arctan\left(\dfrac14\right)$, und der resultierende Winkel ist bereits das Hauptargument. Am zweiten Punkt ist es $\arctan\left(\dfrac14\right)$, so dass der resultierende Winkel über $\pi$ liegt. Subtrahieren $2\pi i$ gibt den Hauptwert dort. Dies erklärt, wie der lokale Zweig den Schnitt des Hauptzweiges überqueren kann.
:::

:::osservazione
Für jeden Holomorphzweig $L$ kann die Identität $e^{L(z)}=z$ differenziert werden. Man erhält $e^{L(z)}L'(z)=1$, also $L'(z)=\dfrac1z$. Auf einem offenen verbunden, zwei Zweige $L_1$ und $L_2$ unterscheiden sich durch eine Konstante, weil die Differenz Ableitung Null ist. Die Externalität dieser Konstante ist eine, so dass der Unterschied ist ein ganzes Vielfaches von $2\pi i$. Der Wert des Zweiges an einem Punkt setzt dann die Wahl in der gesamten Definitionsmenge verbunden.

Die Wirkung dieser Wahl auf eine Macht hängt vom Exponenten ab. Wenn der Zweig um $2\pi i$ erhöht, wird die Potenz mit Exponenten $\alpha$ mit $e^{2\pi i\alpha}$ multipliziert. Für einen Integer Exponenten ist der Faktor eins. Für $\alpha=\dfrac13$ geben die Zweige $L$, $L+2\pi i$ und $L+4\pi i$ die drei deutlichen Würfelwurzeln.
:::

## Harmonische und konjugiert harmonische Funktionen

::::teorema{#armoniche titolo="Konjugiert harmonische Funktionen"}
Die reellen und Imaginärteile einer holomorphen Funktion sind harmonisch. Wenn $u\in C^2(\Omega)$ harmonisch ist und $\Omega$ ein einfach zusammenhängender offener Satz ist, dann gibt es ein harmonisches Konjugat $v$, das bis zu einer echten additiven Konstante einzigartig ist, so dass $u+iv$ holomorph ist.

:::dimostrazione
Wenn $f=u+iv$ holomorph ist, sorgt seine lokale Taylor-Erweiterung dafür, dass seine Komponenten stetige Second-Ableitungen haben. Die Differenzierung der Cauchy-Riemann Gleichungen gibt
$$
\begin{aligned}
u_{xx}+u_{yy}&=v_{yx}-v_{xy}=0,\\
v_{xx}+v_{yy}&=-u_{yx}+u_{xy}=0.
\end{aligned}
$$
Die gemischten partielle Ableitungen stimmen durch Stetigkeit der zweiten Ableitungen überein, so dass beide Komponenten harmonisch sind.

Umgekehrt wird, wenn $u$ harmonisch ist, die reelle Differentialform $\omega=-u_y\,dx+u_x\,dy$ geschlossen, weil $\partial_y(-u_y)=-u_{yy}=u_{xx}=\partial_xu_x$. Seine Koeffizienten sind der Klasse $C^1$ und die Definitionsmenge ist einfach zusammenhängend, so dass das Theorem auf geschlossenen Formen garantiert, dass $\omega$ ein Potenzial $v$ hat. Die Identitäten $v_x=-u_y$ und $v_y=u_x$ geben die Cauchy-Riemann Gleichungen. $u$ und $v$ haben stetige partielle Ableitungen, $u+iv$ ist holomorph. Zwei Potentiale unterscheiden sich durch eine Konstante auf einer verbundenen Definitionsmenge, die Eindeutigkeit bis zu einer additiven Konstante beweist.
:::
::::

:::esempio{titolo="Harmonische Konjugierte des Realteils der Quadratfunktion"}
Für $u=x^2-y^2$ bestimmt die Gleichung $v_y=u_x=2x$ $v=2xy+C(x)$. Die andere Gleichung ergibt $v_x=-u_y=2y$, also $C'=0$ und $v=2xy+C$. Der Zustand $v(0,0)=0$ wählt $C=0$ aus und erholt sich vom Imaginärteil von $z^2$.
:::

:::osservazione
Einfache Konnektivität sorgt dafür, dass das Integral von $-u_y\,dx+u_x\,dy$ zwischen zwei Punkten nur von seinen Endpunkten abhängt. Für $u(z)=\log|z|$ auf der durchbohrten Ebene kann man auf jeder Scheibe ein harmonisches Konjugat finden, das Null vermeidet. Eine globale Ehe würde bedeuten, dass die Form auf einer Rundreise um den Ursprung völlig null ist, während die Einheitsform im Umfang $2\pi$ wert ist.
:::

:::esempio{titolo="Vom Realteil zu einem komplexen Polynom"}
Lass $u(x,y)=x^3-3xy^2+2y$ ins Ebene. Wir haben $u_{xx}=6x$ und $u_{yy}=-6x$, also ist $u$ harmonisch. Die Integration der Bedingung $v_y=u_x=3x^2-3y^2$ in Bezug auf $y$ gibt
$$
v(x,y)=3x^2y-y^3+C(x).
$$
Der Term $C(x)$ kann von $x$ abhängen, da $x$ während der Integration fixiert wird. Die zweite Gleichung erfordert $v_x=-u_y=6xy-2$. Da $v_x=6xy+C'(x)$, ist $C'(x)=-2$ gefolgt. Mit der Normalisierung $v(0,0)=0$ erhalten wir $C(x)=-2x$.

Die beiden Komponenten, die auf diese Weise erhalten werden, sind die von $z^3-2iz$. Tatsächlich trägt der Würfel $x^3-3xy^2$ zum reellen Teil bei und $3x^2y-y^3$ zum Imaginärteil, während $-2iz$ dem ersten $2y$ und dem zweiten $-2x$ hinzukommt. Wir können daher die komplexe Ableitung direkt aus dem Polynom ablesen. In diesem Fall ist es $3z^2-2i$.
:::

:::esempio{titolo="Niveaulinien der beiden Komponenten"}
Für $z^2=u+iv$ sind die Kurven $u=0$ die Diagonalen $y=x$ und $y=-x$. Die Kurven $v=0$ sind die beiden Achsen. Die Null-Level-Mengen der beiden Komponenten treffen sich am Ursprung, wo sowohl Gradienten als auch die komplexe Ableitung verschwinden. An den Punkten, wo $f'\ne0$, die Cauchy-Riemann Gleichungen bedeuten, dass die beiden Gradienten senkrecht sind. Die Tangenten zu den Niveaulinien sind dort ebenfalls senkrecht. Bei $(1,1)$ hat die Tangente bis $u=0$ beispielsweise eine Steigung $1$, und die Tangente bis $v=2$ eine Steigung $-1$.

::grafico{uguale=1 nomi="Re,Im" xmin=-2.7 xmax=3.1 ymin=-2.7 ymax=3.1 f="x;-x" curve="t,1/t,0.35,2.9" punti="1,1,pieno,P" titolo="Die Diagonalen bilden die Niveaumenge $u=0$ von $z^2$. Der Bogen im ersten Quadranten ist ein Ast der Niveaulinie $v=2$. In $P=(1,1)$ schneiden sich die beiden Kurven rechtwinklig"}
:::

## Konforme Abbildungen

::::teorema{#conformi titolo="Lokale Konformität und Möbius-Transformationen"}
Wenn $f$ holomorph und $f'(z_0)\ne0$ ist, ist sein Differential eine Rotation durch den Winkel $\arg f'(z_0)$ kombiniert mit Skalierung um einen Faktor $|f'(z_0)|$. Die Funktion bewahrt lokal ausgerichtete Winkel und ist lokal umkehrbar. Eine Umwandlung von Möbius $f(z)=\dfrac{az+b}{cz+d}$ mit $ad-bc\ne0$ ist an jeder Stelle, an der sie eingehalten wird, $cz+d\ne0$.

:::dimostrazione
Das Differential von $f$ bei $z_0$ wirkt durch Multiplikation von $\lambda=f'(z_0)$. Da $\lambda\ne0$ gibt die Polarform $\lambda=|\lambda|e^{i\theta}$ die angegebene Skalierung und Rotation an. Wenn zwei differenzierbare Kurven $z_0$ mit nichtzero Geschwindigkeiten $v_1,v_2$ durchqueren, ist der orientierte Winkel zwischen ihren Tangenten das Argument von $\dfrac{v_2}{v_1}$ Betrago $2\pi$. Die Geschwindigkeiten der Bildkurven sind $\lambda v_1$ und $\lambda v_2$, so dass der Quotient, der den Winkel bestimmt, unverändert ist. Das Differential ist invertibel, so dass das inverse Funktion Theorem lokale Invertibilität gibt.

Für eine Möbius-Transformation gilt die Quotientenregel, wo immer der Nenner ungleich Null ist und gibt
$$
\begin{aligned}
f'(z)&=\frac{a(cz+d)-c(az+b)}{(cz+d)^2}\\
&=\frac{ad-bc}{(cz+d)^2}.
\end{aligned}
$$
Die Voraussetzung $ad-bc\ne0$ stellt daher sicher, dass die Ableitung nicht Null im gesamten Bereich ist.
:::
::::

:::esempio{titolo="Von der oberen Halbebene auf die Einheitskreisscheibe"}
Die Abbildung $w=\dfrac{z-i}{z+i}$ sendet $i$ in den Ursprung und Punkt $-i$ ist von der Definitionsmenge ausgeschlossen. Die reelle Achse ist die Menge der Punkte, die von $i$ und $-i$ entfernt sind. Deshalb werden Ihre Punkte auf den gleichmäßigen Umfang geschickt. Über der Achse ist der Abstand von $i$ kleiner als der Abstand von $-i$, so dass das Bildmodul kleiner als eins ist. Um zu sehen, dass Sie die gesamte Disc, es wird im Vergleich zu $z$ und $z=i\dfrac{1+w}{1-w}$ befindet. Für $|w|<1$ hat dieser Ausdruck Teil imaginäre $\dfrac{1-|w|^2}{|1-w|^2}>0$, so dass der Ausgangspunkt gehört zu der Halbebene erforderlich.

::grafico{uguale=1 nomi="Re,Im" xmin=-2.7 xmax=3.4 ymin=-2.6 ymax=3.2 punti="0,1,pieno,i;0,-1,vuoto,−i;2,0,pieno,A;1,1.7,pieno,B" segmenti="0,1,2,0;0,-1,2,0;0,1,1,1.7;0,-1,1,1.7" titolo="Der reelle Punkt $A$ ist von $i$ und $-i$ gleich weit entfernt. Der Punkt $B$ in der oberen Halbebene liegt näher bei $i$"}
:::

:::attenzione
Die Voraussetzung $f'(z_0)\ne0$ ist notwendig, damit das lokale Konformitätskriterium angewendet werden kann. Bei Null sendet $z^2$ einen Strahl von Winkel $\theta$ auf einen Strahl von Winkel $2\theta$. So ändert sich beispielsweise der Winkel zwischen der positiven reellen Achse und dem Strahl mit dem Argument $\dfrac{\pi}{4}$ von $\dfrac{\pi}{4}$ auf $\dfrac{\pi}{2}$. Darüber hinaus haben $z$ und $-z$ das gleiche Bild, so dass die Quadraturkarte nicht injektiv auf einer Scheibe um den Ursprung herum ist.

::grafico{uguale=1 nomi="Re,Im" xmin=-1.1 xmax=3.1 ymin=-1.1 ymax=3.1 vettori="0,0,2.5,0;0,0,1.75,1.75;0,0,0,2.5" etichette="1.7,2.2,π/4;0.55,2.5,π/2" titolo="Am Ursprung erhält die Quadratfunktion die Richtung der positiven reellen Halbachse und bildet die Richtung mit Winkel $\dfrac{\pi}{4}$ auf die vertikale Richtung ab"}
:::

::::teorema{#jacobiano-complesso titolo="Funktionaldeterminante und lokaler Flächenfaktor"}
Wenn $f$ holomorph und $f'(z_0)=a+ib$ ist, ist die Determinante der reellen Jacobi-Matrix von $f$ bei $z_0$ $a^2+b^2=|f'(z_0)|^2$. Ist dieser Determinant positiv, ist der lokale Inverse holomorph und seine Ableitung am Bildpunkt $\dfrac{1}{f'(z_0)}$.

:::dimostrazione
Die beiden Spalten des Differentials sind nach den Cauchy-Riemann-Gleichungen $(a,b)$ und $(-b,a)$. Der Determinant ist daher $a^2+b^2$. Wenn diese Zahl positiv ist, gibt das reelle inverse Funktion Theorem ein differenzierbares invers zwischen zwei Umgebungen. Das Differential des Inversen ist das Inverse der Multiplikation durch $a+ib$, also wirkt es durch Multiplikation durch die reziproke komplexe Zahl. Das gleiche Grundstück hält auf einer kleineren Umgebung, weil $f'$ stetig ist und bleibt nicht Null. Das Gegenteil ist daher holomorph in dieser Umgebung.
:::
::::

:::esempio{titolo="Flächeninhalt eines Quadrats nach Drehung und Streckung"}
Für $f(z)=iz+z$ ist das Differential die Funktion selbst. Das Quadrat mit den Eckpunkten $0,1,1+i,i$ hat eine Fläche. Die Bilder dieser Eckpunkte sind $0,1+i,2i,-1+i$. Die Diagonalen des Bildquadrats haben die Länge zwei, so dass sein Bereich zwei ist. Diese Zahl entspricht $|1+i|^2$. Bei einer nichtlinearen Funktion gibt die entsprechende Berechnung mit dem Differential den Leitbegriff der Veränderung des Bereichs nahe einem Punkt an, an dem die Ableitung nicht Null ist.

::grafico{uguale=1 nomi="Re,Im" xmin=-1.65 xmax=1.65 ymin=-0.65 ymax=2.45 poligoni="0,0 1,1 0,2 -1,1" linee="0,0 1,0 1,1 0,1 0,0" punti="0,0,pieno;1,1,pieno;0,2,pieno;-1,1,pieno" titolo="Das nur als Umriss gezeichnete Quadrat mit Seitenlänge eins wird auf das farbige Quadrat mit Flächeninhalt zwei abgebildet"}
:::

:::esempio{titolo="Die Inversion bildet eine Gerade auf einen Kreis ab"}
Betrachten wir $w=\dfrac1z$ und schreiben $w=p+iq$, mit $p,q$ reell. Die Kehrseite ist $z=\dfrac1w$. Da der eigentliche Teil von $\dfrac1w$ $\dfrac{p}{p^2+q^2}$ ist, besteht das Bild der Linie $\operatorname{Re}z=2$ aus den Punkten $w\ne0$, die $p=2(p^2+q^2)$ zufrieden stellen. Das Quadrat zu schließen gibt
$$
\left(p-\frac14\right)^2+q^2=\frac1{16}.
$$
Dies ist der Kreis mit Mitte $\dfrac14$ auf der reellen Achse und Radius $\dfrac14$, mit dem Ursprung entfernt. $w=0$ erfüllt zwar die Gleichung, die nach der Multiplikation durch $p^2+q^2$ erhalten wurde, aber das Inverse ist nur für $w\ne0$ definiert. Der Punkt $z=2$ liegt auf der Linie und zeigt $w=\dfrac12$, den rechten Punkt des Kreises.

Die gleiche Berechnung bestimmt das Bild der Halbebene $\operatorname{Re}z>2$. Die Ungleichung wird $p>2(p^2+q^2)$, so dass die linke Seite der Kreisgleichung kleiner als $\dfrac1{16}$ ist. Die resultierende offene Scheibe schließt bereits den Ursprung, der an ihrer Grenzwert liegt, aus. Jeder Punkt der Scheibe hat daher ein Preimage in der benötigten Halbebene.
:::
