---
titolo: "Elektrischer Fluss und Gauß’sches Gesetz"
sommario: "Elektrischer Fluss durch eine Fläche und Zusammenhang zwischen dem Fluss aus einer geschlossenen Fläche und der eingeschlossenen Ladung. Das Gaußsche Gesetz für Kugel-, Zylinder- und Ebenensymmetrie und seine lokale Form."
---

## Elektrischer Fluss

In diesem Kapitel befinden sich die Ladungen im Vakuum und ruhen in einem Inertialsystem.

:::richiamo{titolo="Fluss eines Vektorfeldes"}
$S$ eine regelmäßig orientierte Oberfläche sein, mit Einheit Normalvektor $\hat{n}$ kontinuierlich über die Oberfläche variieren, und $\vec{F}$ ein Vektorfeld kontinuierlich auf $S$ sein. Der Fluss von $\vec{F}$ bis $S$ ist das Oberflächenintegrale $\displaystyle\iint_S \vec{F} \cdot \hat{n}\, dA$, wobei $dA$ das Flächenelement ist. Auf Oberflächen, Flüssen und Theoretikern von Gauss und Stokes von Analyse 2 wird auf das Thema verwiesen.
:::

:::definizione{#flusso-campo-elettrico titolo="Elektrischer Fluss"}
$S$ eine orientierte Oberfläche sein, mit Einheit Normalvektor $\hat{n}$. Der **elektrische Fluss** bis $S$ ist
$$
\Phi_E = \iint_S \vec{E} \cdot \hat{n}\, dA = \iint_S E \cos\theta \, dA ,
$$
wobei $\theta$ der Winkel zwischen $\vec{E}$ und $\hat{n}$ am Punkt der Oberfläche ist. Der Fluss ist ein Skalar und wird im $\mathrm{N \cdot m^2/C}$ gemessen. Das Produkt $\hat{n}\,dA$ wird auch durch $d\vec{A}$ bezeichnet und wird Vektorbereich Element genannt.

Wenn die Oberfläche flach ist, mit Fläche $A$, und das Feld ist gleichförmig, ist die integrand konstant und
$$
\Phi_E = E A \cos\theta .
$$
Der Fluss ist maximal, wenn das Feld senkrecht zur Oberfläche ist, d.h. parallel zu $\hat{n}$, und es ist Null, wenn das Feld parallel zur Oberfläche ist. Für ein Quadrat der Seite $0{,}10\,\mathrm{m}$ in einem homogenen Feld von $2{,}0 \cdot 10^3\,\mathrm{N/C}$ macht den Winkel $\theta = 30^\circ$ mit dem Normalen, ist der Fluss $2{,}0 \cdot 10^3 \cdot 0{,}010 \cdot \cos 30^\circ\,\mathrm{N \cdot m^2/C} \approx 17\,\mathrm{N \cdot m^2/C}$.

::grafico{assi=0 uguale=1 linee="1.972,2.726 4.028,0.274" segmenti="0,0.4,5.8,0.4;0,0.95,5.8,0.95;0,1.5,5.8,1.5;0,2.05,5.8,2.05;0,2.6,5.8,2.6" vettori="0.1,2.6,1.5,2.6,E;3,1.5,3.996,2.336,n̂" punti="3,1.5,pieno" etichette="3.908,1.728,θ;1.622,2.826,S" xmin=-0.2 xmax=6 ymin=-0.1 ymax=3.1 titolo="Ebene Fläche $S$ im homogenen Feld. Der Fluss $\Phi_E = E A \cos\theta$ hängt vom Winkel $\theta$ zwischen $\vec{E}$ und der Normalen $\hat{n}$ ab"}

:::

:::osservazione{#flusso-e-linee-di-campo titolo="Feldstrom und Feldlinien"}
Feldlinien werden mit einer Dichte proportional zur Größe des Feldes gezeichnet, das heißt, dass die Anzahl der Linien, die eine kleine Fläche senkrecht zum Feld durchqueren, proportional zu $E\,dA$ ist. Mit dieser Konvention ist der Fluss durch eine Fläche proportional zur Anzahl der Linien, die sie durchqueren, gezählt mit dem Pluszeichen, wenn sie in Richtung $\hat{n}$ und mit dem Minuszeichen passieren, wenn sie in entgegengesetzter Richtung passieren. Wenn eine flache Fläche in Bezug auf ein homogenes Feld geneigt wird, verringern sich die Linien, die sie überschreiten, im Verhältnis zu $\cos\theta$, in Übereinstimmung mit der Formel $E A \cos\theta$. Für den Bau von Feldlinien, siehe das Thema auf dem elektrischen Feld.
:::

## Fluss durch eine geschlossene Fläche

:::definizione{#flusso-superficie-chiusa titolo="Strom aus einer geschlossenen Fläche"}
Eine geschlossene Fläche $S$, wie eine Kugel oder die Oberfläche eines Würfels, teilt den Raum in eine begrenzte innere und eine äußere Region. Auf einer geschlossenen Fläche ist der an jedem Punkt gewählte Normalvektor nach Konvention der eine, der aus der inneren Region **heraus** zeigt, und der Fluss
$$
\Phi_E = \oint_S \vec{E} \cdot \hat{n}\, dA
$$
wird der äußere Fluss durch $S$ genannt; der Kreis auf dem integralen Zeichen zeigt an, dass die Oberfläche geschlossen ist. Wenn das Feld die Oberfläche verlässt, ist der Beitrag zum Fluss positiv, wo es eintritt, ist negativ. Ein positiver Ausfluss zeigt daher, dass die Feldlinien, die aus $S$ herauskommen, zahlreicher sind als die, die eindringen, und ein Nullstrom, der so viele wie sind.
:::

:::esempio{titolo="Würfel in einem homogenen Feld"}
Ein Eckwürfel $\ell$ befindet sich in einem homogenen Feld $\vec{E} = E\,\hat{\imath}$, mit den Seitenflächen parallel zu den koordinierten Ebenen. Auf der Fläche, durch die das Feld eintritt, beträgt der äußere Einheitsvektor $-\hat{\imath}$, der Fluss also $-E\ell^2$; auf der gegenüberliegenden Seite ist der äußere Einheitsvektor $\hat{\imath}$ und der Fluss $+E\ell^2$. Auf den anderen vier Seiten ist das Feld parallel zur Oberfläche, daher ist der Fluss gleich Null. Der gesamte äußere Fluss ist
$$
\Phi_E = -E\ell^2 + E\ell^2 + 0 = 0 .
$$
Jede Feldlinie, die den Würfel eingibt, verlässt ihn, und die beiden Beiträge werden abgesagt. Mit $E = 2{,}0 \cdot 10^3\,\mathrm{N/C}$ und $\ell = 0{,}10\,\mathrm{m}$ ist die Größe des Flusses durch jede der beiden Seiten senkrecht zum Feld $20\,\mathrm{N \cdot m^2/C}$, und der Gesamtfluss ist Null.

::grafico{unicolore=1 assi=0 uguale=1 poligoni="2,0.5 4,0.5 4,2.5 2,2.5" segmenti="0,0.9,6,0.9;0,1.5,6,1.5;0,2.1,6,2.1" vettori="0.1,2.1,1.4,2.1,E;2,1.5,1,1.5,n̂₁;4,1.5,5,1.5,n̂₂" etichette="2.1,2.75,faccia 1;3.35,2.75,faccia 2" xmin=-0.1 xmax=6.1 ymin=0.1 ymax=3.1 titolo="Würfel im homogenen Feld in der Seitenansicht. Der Fluss beträgt $-E\ell^2$ durch Fläche 1 und $+E\ell^2$ durch Fläche 2 und verschwindet durch die feldparallelen Flächen. Der Gesamtfluss ist null"}

:::

## Gaußsches Gesetz

:::richiamo{titolo="Feld einer Punktladung"}
Eine Punktladung von $q$ hält in Punkt $O$, am Punkt $r$ von $O$, das Feld $\vec{E} = \dfrac{1}{4\pi\varepsilon_0} \dfrac{q}{r^2}\,\hat{r}$, wo $\hat{r}$ ist der Richtungskurs von $O$ bis Punkt. Siehe das Thema auf dem elektrischen Feld.
:::

::::teorema{#flusso-carica-puntiforme titolo="Feldstrom einer Punktladung durch eine Kugel"}
Der äußere Fluss des Feldes einer Punktladung $q$ durch eine Kugel von dem Radius $R$ zentriert auf der Ladung ist
$$
\Phi_E = \frac{q}{\varepsilon_0} ,
$$
unabhängig vom Radius $R$. Das Ergebnis hängt vom $\dfrac{1}{r^2}$ Gesetz des Feldes ab, da der Bereich der Kugel als $R^2$ wächst und die beiden Faktoren absagen. Für eine Ladung von $1{,}0\,\mathrm{nC}$ beträgt der Fluss $\dfrac{1{,}0 \cdot 10^{-9}}{8{,}85 \cdot 10^{-12}}\,\mathrm{N \cdot m^2/C} \approx 113\,\mathrm{N \cdot m^2/C}$.

:::dimostrazione
Auf der Kugel ist die äußere Einheit normal $\hat{n} = \hat{r}$ und das Feld hat die gleiche Größe an jedem Punkt, so dass $\vec{E} \cdot \hat{n} = \dfrac{q}{4\pi\varepsilon_0 R^2}$ konstant über die gesamte Oberfläche ist. Daher gilt
$$
\Phi_E = \frac{q}{4\pi\varepsilon_0 R^2} \oint_S dA = \frac{q}{4\pi\varepsilon_0 R^2} \cdot 4\pi R^2 = \frac{q}{\varepsilon_0} .
$$
:::
::::

:::definizione{#angolo-solido titolo="Raumwinkel"}
$dA$ ein Oberflächenelement im Abstand $r$ von einem Punkt $O$ sein lassen, wobei Einheit normal $\hat{n}$ den Winkel $\alpha$ mit dem Einheitsvektor $\hat{r}$ der Richtung von $O$ zum Element führt. Der vom Element subtestierte **Festwinkel** wie von $O$ gesehen ist
$$
d\Omega = \frac{\hat{r} \cdot \hat{n}\, dA}{r^2} = \frac{dA \cos\alpha}{r^2} .
$$
Das Produkt $dA\cos\alpha$ ist die Projektion des Elements auf die Kugel des Zentrums $O$ und Radius $r$; Division durch $r^2$ gibt die Fläche, die der Kegel mit Wirbel $O$, deren Strahlen durch das Element schneidet auf der Kugel des Einheitenradius. Der feste Winkel wird in Steradianen gemessen ($\mathrm{sr}$), ist dimensionslos und hat das Vorzeichen von $\cos\alpha$. Eine Kugel mit Radius $R$ wird von der Mitte unter dem festen Winkel $\dfrac{4\pi R^2}{R^2} = 4\pi$, die der Höchstwert ist, die alle Richtungen des Raumes entspricht, gesehen.

::grafico{unicolore=1 assi=0 uguale=1 curve="4*cos(t),4*sin(t),0.176,0.543;cos(t),sin(t),0.236,0.483" linee="3.267,1.712 4.25,1.024" segmenti="0,0,3.659,1.918;0,0,4.76,1.147;3.759,1.368,4.98,1.813" vettori="0,0,3.759,1.368;3.759,1.368,4.447,2.351,n̂" punti="0,0,pieno,q" etichette="4.483,1.736,α;4.2,0.574,dA;1.15,0.3,dΩ;1.9,0.95,r" xmin=-0.5 xmax=5.6 ymin=-0.6 ymax=2.9 titolo="Das Element $dA$ mit der Normalen $\hat{n}$ im Winkel $\alpha$ zur radialen Richtung erscheint von der Ladung $q$ aus unter dem Raumwinkel $d\Omega = \dfrac{dA \cos\alpha}{r^2}$, der auf der Einheitskugel die Fläche $d\Omega$ ausschneidet"}

:::

::::teorema{#legge-di-gauss titolo="Gaußsches Gesetz"}
$S$ sei eine geschlossene Oberfläche ohne Punktladungen auf ihr, und $q_{\text{innen}}$ sei die Gesamtladung, die in der von $S$ umschlossenen Region enthalten sei. Der äußere elektrische Fluss durch $S$ ist
$$
\oint_S \vec{E} \cdot \hat{n}\, dA = \frac{q_{\text{innen}}}{\varepsilon_0} .
$$
Das Feld $\vec{E}$ ist das Feld, das von *all*der Ladungen innerhalb und außerhalb erzeugt wird, während der Fluss*nur* von den Ladungen im Inneren abhängt. Wird die Ladung mit Volumendichte $\rho$ verteilt, so beträgt die beiliegende Ladung $q_{\text{innen}} = \displaystyle\iiint_V \rho\, dV$, wobei $V$ die durch $S$ umschlossene Region ist. Das Gesetz bezieht das Feld auf die Ladungen, die es produzieren und für Verteilungen mit hoher Symmetrie, ermöglicht es, das Feld zu berechnen, ohne die Beiträge der einzelnen Ladungen summieren. Für eine geschlossene Oberfläche, die die Ladungen $+3{,}0\,\mathrm{nC}$ und $-1{,}0\,\mathrm{nC}$ umschließt, beträgt der Außenstrom $\dfrac{2{,}0 \cdot 10^{-9}}{8{,}85 \cdot 10^{-12}}\,\mathrm{N \cdot m^2/C} \approx 226\,\mathrm{N \cdot m^2/C}$, unabhängig von der Form der Oberfläche.

::grafico{assi=0 uguale=1 curve="2.6*cos(t)+0.3*cos(2*t),1.6*sin(t)+0.25*sin(3*t),0,6.29" punti="-1,0.35,pieno,+q₁;0.9,-0.45,pieno,−q₂;3.7,1.3,pieno,+q₃" etichette="-2.1,1.45,S" xmin=-3.2 xmax=4.6 ymin=-2 ymax=2 titolo="Der Fluss durch die geschlossene Fläche $S$ beträgt $\dfrac{q_1 - q_2}{\varepsilon_0}$. Die äußere Ladung $q_3$ verändert das Feld auf $S$, ohne zum Gesamtfluss beizutragen"}

:::dimostrazione
Betrachten Sie zunächst eine Punktladung $q$ auf der Position $O$. Durch die Definition des Festwinkels ist der Beitrag zum Fluss des Elements $dA$ der Oberfläche
$$
\vec{E} \cdot \hat{n}\, dA = \frac{q}{4\pi\varepsilon_0}\,\frac{\hat{r} \cdot \hat{n}\, dA}{r^2} = \frac{q}{4\pi\varepsilon_0}\, d\Omega ,
$$
so ist der Fluss $\dfrac{q}{4\pi\varepsilon_0}$ multipliziert mit dem gesamten signierten Festwinkel, unter dem $S$ von $O$ gesehen wird. Ein Elementarkegel mit Vertex $O$ und Festwinkel $d\Omega$ schneidet bei jeder Kreuzung ein Element von $S$ aus, und jedes dieser Elemente gibt den Beitrag $+d\Omega$, wenn der Kegel $S$ und $-d\Omega$ verlässt, wenn er eintritt.

- Wenn $O$ innerhalb $S$ ist, durchquert jede Halblinie von $O$ die Oberfläche eine ungerade Anzahl von Malen, abwechselnd verlassen und betreten. Die Beiträge werden paarweise aufgehoben, und für jede Richtung bleibt der Beitrag $+d\Omega$ eines Austritts. Der Gesamt-Festwinkel beträgt daher $4\pi$ und $\Phi_E = \dfrac{q}{4\pi\varepsilon_0} \cdot 4\pi = \dfrac{q}{\varepsilon_0}$.
- Wenn $O$ außerhalb $S$ liegt, kreuzt jede Halblinie von $O$, die der Oberfläche entspricht, sie eine gerade Anzahl von Malen, abwechselnd ein- und abfahren. Die Beiträge werden paarweise aufgehoben, so dass der Gesamtwinkel Null und $\Phi_E = 0$ ist.

Bei einer willkürlichen Verteilung der Punktladungen ist das Feld die Summe der Felder der einzelnen Ladungen, nach dem **Superpositionsprinzip**, und der Fluss hängt linear vom Feld ab. Der Gesamtstrom ist also die Summe der Flusse der Felder der einzelnen Ladungen, d.h. $\dfrac{q_i}{\varepsilon_0}$ für jede Ladung $q_i$ innen und Null für jede Ladung außen, und die Summe entspricht $\dfrac{q_{\text{innen}}}{\varepsilon_0}$. Für eine kontinuierliche Verteilung wird das Argument auf den Ladungselementen $\rho\,dV$ wiederholt.
:::
::::

:::osservazione{#cariche-esterne titolo="Rolle der externen Ämter"}
Eine externe Ladung von $S$ ändert das Feld an jedem Punkt der Oberfläche, und damit der Fluss durch jeden Teil von $S$; die positiven und negativen Beiträge, die sie erzeugt, ausgleichen sich, und der gesamte Fluss bleibt der gleiche. Eine positive Punktladung, die aus einer Kugel, zum Beispiel, gibt den kommenden Strom durch den Teil der Kugel in Richtung der Ladung und der Ausgangsstrom durch die entgegengesetzte Seite, mit Summe nichts. Wenn die Ladungen innerhalb der Fläche bis zu Null addieren, ist der äußere Fluss gleich Null, auch wenn das Feld auf der Oberfläche ungleich Null ist.
:::

:::attenzione{#gauss-e-simmetria}
Gauß' Gesetz gilt für *jede* geschlossene Fläche und fixiert den Wert eines Integral des Feldes; der Wert des Feldes an den einzelnen Punkten bleibt im Allgemeinen unbestimmt. Ein elektrischer Dipol, gebildet durch die Ladungen $+q$ und $-q$, eingeschlossen in einer Kugel, die sich in ihrem Mittelpunkt befindet, hat Null eingeschlossene Ladung, so dass der äußere Fluss durch die Kugel Null ist. Das Feld auf der Kugel ist jedoch fast überall ungleich Null, nach außen auf der Seite von $+q$ und nach innen auf der Seite von $-q$. Gauß' Gesetz gibt der Betrag der Feldstärke nur, wenn die Symmetrie der Verteilung es ermöglicht, es außerhalb des Integral zu nehmen.
:::

## Feldberechnung mit dem Gaußschen Gesetz

:::osservazione{#superficie-gaussiana titolo="Gaußische Oberflächenmethode"}
Das Feld der Ladungsverteilung mit hoher Symmetrie wird aus dem Gaußschen Gesetz in vier Schritten gewonnen.

1. Aus der Symmetrie der Verteilung leitet man die Richtung des Feldes und die Variablen ab, von denen seine Größe abhängt; für eine Verteilung mit sphärischer Symmetrie beispielsweise ist das Feld radial und seine Größe hängt nur von der Entfernung vom Zentrum ab.
2. Man wählt eine geschlossene Oberfläche, die als **Gaussische Oberfläche** bezeichnet wird, die durch den Punkt verläuft, an dem das Feld gesucht wird und aus Teilen besteht, auf denen das Feld senkrecht zur Oberfläche ist und konstante Größe hat, und von Teilen, auf denen das Feld parallel zur Oberfläche ist.
3. Man berechnet den Fluss, der sich als Produkt der Feldkomponente und eines Bereichs herausstellt, und man berechnet die Ladung innerhalb der Oberfläche.
4. Man setzt den Fluss gleich $\dfrac{q_{\text{innen}}}{\varepsilon_0}$ und löst für die Feldkomponente.

Die am häufigsten verwendeten Gaußschen Oberflächen sind die Kugelkonzentrisch mit der Verteilung für sphärische Symmetrie, der Koaxialzylinder für zylindrische Symmetrie und der Zylinder mit Basen parallel zur geladenen Ebene für planare Symmetrie. Die Gaußsche Oberfläche ist eine imaginäre Oberfläche, und sie kann durch die Ladungsverteilung gehen.
:::

## Kugelsymmetrische Verteilungen

::::teorema{#campo-guscio-sferico titolo="Feld einer kugelförmigen Schale"}
Betrachten Sie eine dünne kugelförmige Schale mit Radius $R$ mit Ladung $Q$ gleichmäßig über die Oberfläche verteilt, mit Oberflächendichte $\sigma = \dfrac{Q}{4\pi R^2}$. Das Feld an der Stelle in der Entfernung $r$ vom Zentrum ist
$$
\vec{E} =
\begin{cases}
\vec{0} & \text{falls } r < R \\[8pt]
\dfrac{1}{4\pi\varepsilon_0}\,\dfrac{Q}{r^2}\,\hat{r} & \text{falls } r > R
\end{cases}
$$
wobei $\hat{r}$ der radiale Einheitsvektor ist, der vom Zentrum nach außen zeigt. Die Schale erzeugt im Inneren des Feldes das gleiche Feld wie eine Punktladung $Q$, die in der Mitte platziert ist. Mit $Q = 5{,}0\,\mathrm{nC}$ und $R = 0{,}20\,\mathrm{m}$, bei $0{,}40\,\mathrm{m}$ von der Mitte aus ist das Feld $\dfrac{8{,}99 \cdot 10^9 \cdot 5{,}0 \cdot 10^{-9}}{0{,}40^2}\,\mathrm{N/C} \approx 281\,\mathrm{N/C}$, und an jedem Innenpunkt ist es Null. Das gleiche Ergebnis gilt für die Gravitationskraft einer Masseschale; siehe das Thema Gravitation in der Physik 1.

:::dimostrazione
Die Verteilung bleibt unter jeder Rotation um eine Achse durch die Mitte gleich, so dass das Feld auch gleich bleiben muss. Es folgt, dass der Betrag der Feldstärke nur von der Entfernung $r$ vom Zentrum abhängt, und dass das Feld radial ist, $\vec{E} = E(r)\,\hat{r}$, weil eine Komponente senkrecht zu $\hat{r}$ die Richtung unter einer Rotation über die Linie ändern würde, die das Zentrum zum Punkt verbindet, während die Verteilung die gleiche bleiben würde.

Als Gaußsche Oberfläche wählt man die Kugel des Radius $r$ konzentrisch mit der Schale. $\hat{n} = \hat{r}$ und $E(r)$ ist auf ihr konstant, also ist der äußere Fluss
$$
\Phi_E = E(r) \cdot 4\pi r^2 .
$$
Wenn $r < R$, die Gaußsche Kugel enthält keine Ladung, daher $E(r) \cdot 4\pi r^2 = 0$ und $E(r) = 0$. Wenn $r > R$, die Gaußsche Kugel enthält die ganze Ladung $Q$, also $E(r) \cdot 4\pi r^2 = \dfrac{Q}{\varepsilon_0}$ und $E(r) = \dfrac{Q}{4\pi\varepsilon_0 r^2}$.
:::
::::

::::teorema{#campo-sfera-piena titolo="Feld einer gleichmäßig geladenen Kugel"}
Betrachten Sie eine Kugel mit Radius $R$ mit Ladung $Q$ gleichmäßig über sein Volumen verteilt, mit Dichte $\rho = \dfrac{3Q}{4\pi R^3}$, zum Beispiel eine Kugel aus Isoliermaterial. Das Feld ist $\vec{E} = E(r)\,\hat{r}$, mit
$$
E(r) =
\begin{cases}
\dfrac{1}{4\pi\varepsilon_0}\,\dfrac{Q\,r}{R^3} = \dfrac{\rho\, r}{3\varepsilon_0} & \text{falls } r \leq R \\[12pt]
\dfrac{1}{4\pi\varepsilon_0}\,\dfrac{Q}{r^2} & \text{falls } r \geq R
\end{cases}
$$
Der Betrag der Feldstärke wächst linear vom Zentrum zur Oberfläche, wo es den maximalen Wert $\dfrac{kQ}{R^2}$ erreicht und außerhalb mit der einer Punktladung $Q$ zusammenfällt, die in der Mitte platziert wird. Für eine Kugel mit $Q = 10\,\mathrm{nC}$ und $R = 10\,\mathrm{cm}$ ist das Feld an der Oberfläche etwa $8{,}99 \cdot 10^3\,\mathrm{N/C}$ und die Hälfte davon, etwa $4{,}5 \cdot 10^3\,\mathrm{N/C}$, bei $5{,}0\,\mathrm{cm}$ aus der Mitte.

::grafico{f="x<0 ? NaN : (x<=1 ? x : 1/x^2);x<0 ? NaN : (x<1 ? 0 : 1/x^2)" xmin=-0.3 xmax=4.2 ymin=-0.2 ymax=1.35 nomi="r,E" segmenti="1,0,1,1" etichette="1.05,-0.12,R" legenda="\text{Vollkugel};\text{Kugelschale}" titolo="Feldbetrag in Abhängigkeit vom Abstand zum Zentrum mit $r$ in Einheiten von $R$ und $E$ in Einheiten von $\dfrac{kQ}{R^2}$. Für $r > R$ entsprechen beide Felder dem einer Punktladung"}

:::dimostrazione
Die Symmetrie ist die gleiche wie für die sphärische Schale, so $\vec{E} = E(r)\,\hat{r}$ und der äußere Fluss durch die Gaußschen Kugel von Radius $r$ konzentrisch mit der Verteilung ist $E(r) \cdot 4\pi r^2$. Wenn $r \leq R$, die Gaußsche Kugel umschließt den Bruchteil $\dfrac{r^3}{R^3}$ des geladenen Volumens, so $q_{\text{innen}} = Q\,\dfrac{r^3}{R^3}$, und **Gauss' Gesetz** gibt
$$
E(r) \cdot 4\pi r^2 = \frac{Q\,r^3}{\varepsilon_0 R^3}
\quad\Longrightarrow\quad
E(r) = \frac{Q\,r}{4\pi\varepsilon_0 R^3} .
$$
Die Ersetzung von $Q = \dfrac{4}{3}\pi R^3 \rho$ ergibt $E(r) = \dfrac{\rho\, r}{3\varepsilon_0}$. Wenn $r \geq R$, die innere Ladung ist $Q$, und Sie erhalten $E(r) = \dfrac{Q}{4\pi\varepsilon_0 r^2}$.
:::
::::

:::osservazione{#distribuzioni-sferiche-non-uniformi titolo="Nicht einheitliche und schichtförmige Sphärische Verteilungen"}
Die Methode gilt für jede Dichte, die nur von der Entfernung vom Zentrum abhängt, $\rho = \rho(r)$, weil die Verteilung noch kugelförmige Symmetrie hat. Die Ladung in der Kugel des Radius $r$ wird berechnet, indem die kugelförmigen Schalen des Radius $s$ und der Dicke $ds$ summiert werden, die Volumen $4\pi s^2\,ds$ haben:
$$
q_{\text{innen}}(r) = \int_0^r \rho(s)\, 4\pi s^2\, ds ,
\qquad
E(r) = \frac{q_{\text{innen}}(r)}{4\pi\varepsilon_0 r^2} .
$$
Mit $\rho = \rho_0\,\dfrac{r}{R}$ für $r \leq R$ hat man zum Beispiel $q_{\text{innen}}(r) = \dfrac{\pi\rho_0 r^4}{R}$, also innerhalb $E(r) = \dfrac{\rho_0\, r^2}{4\varepsilon_0 R}$, die als Quadrat der Entfernung wächst. Für eine Hohlkugel mit Innenradius $a$ und Außenradius $b$, die gleichmäßig zwischen den beiden Radien aufgeladen wird, ist das Feld im Hohlraum gleich Null und für $a \leq r \leq b$ ist die beiliegende Ladung $\dfrac{4}{3}\pi\rho\,(r^3 - a^3)$. Für Verteilungen in konzentrischen Schichten, wie z.B. einer von einer Schale umgebenen festen Kugel, wird das Feld in jeder Region auf dieselbe Weise gewonnen, indem die Ladungen der in der Gaußschen Kugel enthaltenen Schichten summiert werden.
:::

## Zylindersymmetrische Verteilungen

::::teorema{#campo-filo-infinito titolo="Bereich eines endlosen geraden Drahtes"}
Betrachten Sie einen unendlichen geraden Draht mit gleichmäßig verteilter Ladung, mit linearer Dichte $\lambda$. Das Feld am Punkt im Abstand $r$ vom Draht ist senkrecht zum Draht, liegt auf der Linie, die den Punkt zum Draht verbindet und hat radiale Komponente
$$
E(r) = \frac{\lambda}{2\pi\varepsilon_0 r} = \frac{2k\lambda}{r} .
$$
Das Feld sinkt als $\dfrac{1}{r}$, langsamer als das Feld einer Punktladung. Das Modell der Unendlichkeitsdraht beschreibt einen geladenen Draht von endlicher Länge an Punkten, deren Abstand vom Draht im Vergleich zum Abstand von den Enden gering ist. Für $\lambda = 2{,}0\,\mathrm{nC/m}$, bei $10\,\mathrm{cm}$ aus dem Draht ist das Feld $\dfrac{2 \cdot 8{,}99 \cdot 10^9 \cdot 2{,}0 \cdot 10^{-9}}{0{,}10}\,\mathrm{N/C} \approx 360\,\mathrm{N/C}$. Das gleiche Ergebnis wird durch die Integration der Beiträge der Elemente des Drahtes erzielt; siehe das Thema auf dem elektrischen Feld.

::grafico{unicolore=1 assi=0 uguale=1 poligoni="-1.5,-1 1.5,-1 1.5,1 -1.5,1" curve="1.5*cos(t),1+0.25*sin(t),0,6.29;1.5*cos(t),-1+0.25*sin(t),0,6.29" linee="0,-2.3 0,2.3" segmenti="0,-1.6,1.5,-1.6;1.75,-1,1.75,1" vettori="0.05,0.45,2.5,0.45,E;-0.05,0.45,-2.5,0.45;0.05,-0.45,2.5,-0.45;-0.05,-0.45,-2.5,-0.45;0.8,1,0.8,1.8,n̂" etichette="0.65,-1.95,r;1.9,0.05,h;-0.45,2.1,λ;0.12,-1.9,+;0.12,-1.3,+;0.12,1.3,+;0.12,1.9,+" xmin=-2.8 xmax=2.8 ymin=-2.4 ymax=2.4 titolo="Die Gaußfläche für den unendlichen Draht ist ein koaxialer Zylinder mit Radius $r$ und Höhe $h$. Das radiale Feld steht senkrecht zum Mantel und parallel zu den Grundflächen"}

:::dimostrazione
Die Verteilung bleibt unter Verschiebungen entlang des Drahtes, unter Rotationen über den Draht und unter Reflexionen in einer Ebene senkrecht zum Draht oder in einer Ebene, die ihn enthält, gleich. Die Reflexion in der Ebene senkrecht zum Draht durch den Punkt würde einen Teil des Feldes parallel zum Draht umkehren, und die Reflexion in der Ebene, die den Draht enthält, und der Punkt würde einen Bestandteil umkehren, der zu den Kreisen um den Draht tangiert; daher sind beide Komponenten Null. Das Feld ist also radial und durch die Verschiebungen und Rotationen hängt seine Größe nur von der Entfernung $r$ ab.

Als Gaußsche Oberfläche wählt man einen Zylinder koaxial mit dem Draht, von Radius $r$ und Höhe $h$. Auf den beiden Basen ist das Feld parallel zur Oberfläche, so dass ihr Fluss gleich Null ist; auf der seitlichen Oberfläche ist das Feld senkrecht zur Oberfläche und hat konstante Komponente $E(r)$, so dass der Fluss $E(r) \cdot 2\pi r h$ beträgt. Der Zylinder umschließt das Segment der Drahtlänge $h$, mit Ladung $\lambda h$, und **Gauss' Gesetz** gibt
$$
E(r) \cdot 2\pi r h = \frac{\lambda h}{\varepsilon_0}
\quad\Longrightarrow\quad
E(r) = \frac{\lambda}{2\pi\varepsilon_0 r} .
$$
Die Höhe $h$ storniert, weil es eine willkürliche Wahl der Gaußschen Oberfläche ist.
:::
::::

::::teorema{#campo-cilindro-carico titolo="Bereich eines gleichmäßig belasteten Zylinders"}
Betrachten Sie einen unendlichen Zylinder mit Radius $R$ mit Ladung gleichmäßig verteilt über sein Volumen mit Dichte $\rho$ und lassen $\lambda = \rho\,\pi R^2$ die Ladung pro Stück Länge. Das Feld ist radial und seine radiale Komponente im Abstand $r$ von der Achse ist
$$
E(r) =
\begin{cases}
\dfrac{\rho\, r}{2\varepsilon_0} & \text{falls } r \leq R \\[12pt]
\dfrac{\lambda}{2\pi\varepsilon_0 r} = \dfrac{\rho R^2}{2\varepsilon_0 r} & \text{falls } r \geq R
\end{cases}
$$
Draußen erzeugt der Zylinder das gleiche Feld wie ein Draht, der auf der Achse mit der gleichen Ladung pro Stücklänge platziert wird; innen wächst das Feld linear von der Achse zur Oberfläche. Für $\rho = 1{,}0\,\mathrm{\mu C/m^3}$ und $R = 1{,}0\,\mathrm{cm}$ ist das Feld an der Oberfläche $\dfrac{1{,}0 \cdot 10^{-6} \cdot 0{,}010}{2 \cdot 8{,}85 \cdot 10^{-12}}\,\mathrm{N/C} \approx 565\,\mathrm{N/C}$.

::grafico{f="x<0 ? NaN : (x<=1 ? x : 1/x)" xmin=-0.3 xmax=5.2 ymin=-0.2 ymax=1.35 nomi="r,E" segmenti="1,0,1,1" etichette="1.05,-0.12,R" legenda="E(r)" titolo="Feld eines gleichmäßig geladenen Zylinders mit $r$ in Einheiten von $R$ und $E$ in Einheiten von $\dfrac{\rho R}{2\varepsilon_0}$. Innen steigt das Feld linear, außen fällt es wie $\dfrac{1}{r}$ ab"}

:::dimostrazione
Die Symmetrie ist die gleiche wie für den unendlichen Draht, so dass das Feld radial ist und der äußere Fluss durch den koaxialen Gaußschen Zylinder mit Radius $r$ und Höhe $h$ $E(r) \cdot 2\pi r h$ ist. Wenn $r \leq R$, der Gaußschen Zylinder das Volumen $\pi r^2 h$ des aufgeladenen Materials und die Ladung $\rho\,\pi r^2 h$ umschließt,
$$
E(r) \cdot 2\pi r h = \frac{\rho\,\pi r^2 h}{\varepsilon_0}
\quad\Longrightarrow\quad
E(r) = \frac{\rho\, r}{2\varepsilon_0} .
$$
Wenn $r \geq R$, die beiliegende Ladung $\rho\,\pi R^2 h = \lambda h$ ist und das Feld des unendlichen Drahtes zurückgewonnen wird.
:::
::::

:::osservazione{#guscio-cilindrico titolo="Zylinderoberflächen und Koaxialkabel"}
Eine unendliche zylindrische Oberfläche von Radius $R$, mit einer gleichmäßig verteilten Ladelänge von $\lambda$ Einheiten, erzeugt ein Nullfeld für $r < R$, da der Gaußsche Zylinder von Radius $r < R$ keine Ladung umschließt und das Feld des unendlichen Drahtes für $r > R$. Für zwei koaxial zylindrische Oberflächen von Radien $a < b$, mit Ladungen pro Einheit Länge $\lambda_1$ und $\lambda_2$, wie im * koaxialen Kabel*, umschließt der Gaußsche Zylinder Radius $r$ Null, eine oder zwei geladene Flächen, und Gauß's Gesetz gibt
$$
E(r) =
\begin{cases}
0 & \text{falls } r < a \\[8pt]
\dfrac{\lambda_1}{2\pi\varepsilon_0 r} & \text{falls } a < r < b \\[12pt]
\dfrac{\lambda_1 + \lambda_2}{2\pi\varepsilon_0 r} & \text{falls } r > b
\end{cases}
$$
Wenn $\lambda_2 = -\lambda_1$ das Feld nur zwischen den beiden Oberflächen ungleich Null ist. Für das Koaxialkabel als Kondensator, siehe das Thema Leiter, Kondensatoren und Dielektrik.
:::

## Ebenensymmetrische Verteilungen

::::teorema{#campo-piano-infinito titolo="Bereich einer unendlichen Ladefläche"}
Betrachten Sie eine unendliche Ebene mit gleichmäßig verteilter Ladung, mit Oberflächendichte $\sigma$. Das Feld ist senkrecht zur Ebene, hat an jedem Punkt die Größe
$$
E = \frac{\sigma}{2\varepsilon_0}
$$
und für $\sigma > 0$ Punkte von der Ebene auf beiden Seiten entfernt. In jedem der beiden Halbräume ist das Feld gleichförmig und hängt nicht vom Abstand zur Ebene ab. Das Modell beschreibt eine dünne geladene Platte von endlicher Größe an Punkten, deren Abstand vom Blatt ist klein im Vergleich zu dem Abstand von den Kanten. Für $\sigma = 1{,}0\,\mathrm{nC/m^2}$ gilt $E = \dfrac{1{,}0 \cdot 10^{-9}}{2 \cdot 8{,}85 \cdot 10^{-12}}\,\mathrm{N/C} \approx 56\,\mathrm{N/C}$. Das gleiche Ergebnis wird als die Grenze des Feldes einer geladenen Scheibe, wie der Radius neigt zur Unendlichkeit, siehe das Thema auf dem elektrischen Feld.

::grafico{unicolore=1 assi=0 uguale=1 poligoni="-1.2,-0.7 1.2,-0.7 1.2,0.7 -1.2,0.7" curve="1.2+0.22*cos(t),0.7*sin(t),0,6.29;-1.2+0.22*cos(t),0.7*sin(t),0,6.29" linee="0,-2.2 0,2.2" vettori="1.2,0,2.5,0,E;-1.2,0,-2.5,0;0.1,1.15,2.5,1.15;-0.1,1.15,-2.5,1.15;0.1,-1.15,2.5,-1.15;-0.1,-1.15,-2.5,-1.15" etichette="0.95,-1,A;-1.45,-1,A;-0.4,2.05,σ;0.1,-1.9,+;0.1,-1.35,+;0.1,1.35,+;0.1,1.9,+" xmin=-2.8 xmax=2.8 ymin=-2.3 ymax=2.3 titolo="Seitenansicht einer unendlichen geladenen Ebene und des sie durchdringenden Gaußzylinders. Der Fluss tritt nur durch die beiden Grundflächen mit Flächeninhalt $A$ aus"}

:::dimostrazione
Die Verteilung bleibt unter den Verschiebungen parallel zur Ebene, unter den Rotationen über eine Linie senkrecht zur Ebene und unter der Reflexion in der Ebene selbst gleich. Das Feld ist also senkrecht zur Ebene, seine Größe hängt nur von der Entfernung von der Ebene ab, und an zwei Punkten symmetrisch in Bezug auf die Ebene hat das Feld die gleiche Größe und entgegengesetzte Richtung. Als Gaußsche Oberfläche wählt man einen Zylinder mit seiner Achse senkrecht zur Ebene und mit Basen des Bereichs $A$ im gleichen Abstand zur Ebene, auf gegenüberliegenden Seiten. Auf der Seitenfläche ist das Feld parallel zur Oberfläche und der Fluss ist Null; auf jeder Basis ist das Feld senkrecht und nach außen, mit der Helligkeit $E$. Der Zylinder umschließt den Teil der Fläche $A$, mit Ladung $\sigma A$, daher
$$
2 E A = \frac{\sigma A}{\varepsilon_0}
\quad\Longrightarrow\quad
E = \frac{\sigma}{2\varepsilon_0} .
$$
:::
::::

::::teorema{#campo-due-piani titolo="Zwei-Ebenen-Feld mit entgegengesetzten Ladungen"}
Betrachten Sie zwei unendliche parallele Ebenen mit gleichmäßigen Oberflächendichten $+\sigma$ und $-\sigma$. Das Feld ist in den zwei Regionen außerhalb der Ebenen Null, während es in der Region zwischen den Ebenen, senkrecht zu den Ebenen, von der positiven Ebene zu der negativen Ebene und von der Größe gerichtet ist,
$$
E = \frac{\sigma}{\varepsilon_0} .
$$
Dies ist die Anordnung der Platten des Plattenkondensators; siehe das Thema Leiter, Kondensatoren und Dielektrik. Für $\sigma = 2{,}0\,\mathrm{nC/m^2}$ ist das Feld zwischen den Ebenen ungefähr $226\,\mathrm{N/C}$.

::grafico{unicolore=1 assi=0 uguale=1 linee="0,-2 0,2;3,-2 3,2" vettori="0.25,1.2,2.75,1.2,E;0.25,0,2.75,0;0.25,-1.2,2.75,-1.2" etichette="-0.38,-1.6,+;-0.38,-0.8,+;-0.38,0,+;-0.38,0.8,+;-0.38,1.6,+;3.12,-1.6,−;3.12,-0.8,−;3.12,0,−;3.12,0.8,−;3.12,1.6,−;-1.7,0.1,E = 0;3.8,0.1,E = 0;-0.25,2.25,+σ;2.8,2.25,−σ" xmin=-2 xmax=5 ymin=-2.2 ymax=2.5 titolo="Zwei parallele Ebenen mit Ladungsdichten $+\sigma$ und $-\sigma$. Zwischen den Platten addieren sich die Felder, außen heben sie sich auf"}

:::dimostrazione
Für das **Überlappensprinzip** ist das Feld die Summe der Felder der beiden Ebenen, jedes Betrag $\dfrac{\sigma}{2\varepsilon_0}$; das Feld der positiven Ebene ist aus dem Plan herausgefallen, das Feld der negativen Ebene ist eintretenden. Zwischen den Ebenen sind beide Felder von der positiven Ebene in Richtung der negativen Ebene gerichtet, so dass die Größen hinzufügen und $E = \dfrac{\sigma}{\varepsilon_0}$. In jeder der beiden äußeren Regionen haben die beiden Felder die gleiche Größe und entgegengesetzte Richtungen, daher ist ihre Summe Null.
:::
::::

::::teorema{#campo-lastra-carica titolo="Bereich einer gleichmäßig geladenen Platte"}
Betrachten Sie eine unendliche Platte der Dicke $d$ mit Ladung gleichmäßig verteilt über sein Volumen mit Dichte $\rho$ und lassen $x$ die Achse senkrecht zur Platte mit dem Ursprung auf der Mittelebene sein. Das Feld ist parallel zur $x$ Achse und seine Komponente ist
$$
E_x(x) =
\begin{cases}
-\dfrac{\rho\, d}{2\varepsilon_0} & \text{falls } x \leq -\dfrac{d}{2} \\[12pt]
\dfrac{\rho\, x}{\varepsilon_0} & \text{falls } -\dfrac{d}{2} \leq x \leq \dfrac{d}{2} \\[12pt]
\dfrac{\rho\, d}{2\varepsilon_0} & \text{falls } x \geq \dfrac{d}{2}
\end{cases}
$$
Die Platte erzeugt außen das gleiche Feld wie eine Ebene mit Oberflächendichte $\sigma = \rho d$, die der Ladung pro Flächeneinheit der Platte entspricht; innen variiert das Feld linear und ist auf der Mittelebene gleich Null. Für $\rho = 1{,}0 \cdot 10^{-5}\,\mathrm{C/m^3}$ und $d = 1{,}0\,\mathrm{cm}$ beträgt das Außenfeld etwa $5{,}6 \cdot 10^3\,\mathrm{N/C}$.

::grafico{f="x<-1 ? -1 : (x>1 ? 1 : x)" xmin=-3.2 xmax=3.2 ymin=-1.5 ymax=1.5 nomi="x,Eₓ" segmenti="-1,-1.5,-1,1.5;1,-1.5,1,1.5" etichette="1.08,-0.3,½d;-1.6,0.3,−½d" legenda="E_x(x)" titolo="Feldkomponente $E_x$ einer gleichmäßig geladenen Platte der Dicke $d$ in Einheiten von $\dfrac{\rho d}{2 \varepsilon_0}$. Innen verläuft das Feld linear, außen ist es konstant"}

:::dimostrazione
Die Symmetrie ist die der unendlichen Ebene, und die Verteilung bleibt auch in der Mitte der Ebene gleich unter Reflexion; so ist das Feld parallel zur $x$ Achse, nur von $x$ abhängig und erfüllt $E_x(-x) = -E_x(x)$. Als Gaußsche Oberfläche wählt man einen Zylinder mit seiner Achse parallel zur $x$ Achse und mit Flächenbasis $A$ an den Positionen $-x$ und $x$, mit $x > 0$. Der Fluss durch die Seitenfläche ist Null, und auf jeder Basis ist der äußere Fluss $E_x(x)\,A$, so dass der gesamte Fluss $2E_x(x)\,A$ beträgt. Wenn $x \leq \dfrac{d}{2}$, der Zylinder umschließt die Ladung $\rho \cdot 2xA$, daher
$$
2E_x(x)\,A = \frac{2\rho\, x A}{\varepsilon_0}
\quad\Longrightarrow\quad
E_x(x) = \frac{\rho\, x}{\varepsilon_0} .
$$
Wenn $x \geq \dfrac{d}{2}$, die beiliegende Ladung $\rho\, d A$ beträgt und man $E_x(x) = \dfrac{\rho\, d}{2\varepsilon_0}$ erhält. Die Werte für $x < 0$ folgen dem Verhältnis $E_x(-x) = -E_x(x)$.
:::
::::

:::osservazione{#discontinuita-campo titolo="Unkontinuierliche Feldführung durch eine geladene Fläche"}
Die Überquerung einer Ebene mit der Dichte $\sigma$, die Komponente des Feldes senkrecht zur Ebene geht von $-\dfrac{\sigma}{2\varepsilon_0}$ bis $+\dfrac{\sigma}{2\varepsilon_0}$, das heißt, es hat einen Sprung von $\dfrac{\sigma}{\varepsilon_0}$. Der gleiche Sprung tritt auf, wenn man eine geladene Fläche überquert. Tatsächlich wird Gauß' Gesetz auf einen kleinen Zylinder mit parallel zur Oberfläche und sehr nahe an ihm liegenden Basen angewandt, auf gegenüberliegenden Seiten wird der Fluss durch die Seitenfläche vernachlässigbar, und man erhält
$$
E_{n,2} - E_{n,1} = \frac{\sigma}{\varepsilon_0} ,
$$
wobei $\sigma$ die Oberflächendichte am betrachteten Punkt ist und $E_{n,1}$, $E_{n,2}$ die Bestandteile des Feldes entlang des normal orientierten von Seite 1 bis Seite 2 sind. Für die Kugelschale beispielsweise geht das Feld von $0$ bis $\dfrac{Q}{4\pi\varepsilon_0 R^2} = \dfrac{\sigma}{\varepsilon_0}$. Eine voluminöse Verteilung mit geringer Dichte, wie die Platte, erzeugt ein kontinuierliches Feld. Der Sprung wird für das Feld in der Nähe der Oberfläche eines Leiters verwendet; siehe das Thema Leiter, Kondensatoren und Dielektrik.
:::

## Lokale Form des Gaußschen Gesetzes

:::richiamo{titolo="Theorie der Abweichung"}
$V$ sei eine reguläre Domäne im Raum mit Grenze $S$, die von der äußeren Einheit normal $\hat{n}$ ausgerichtet sei, und $\vec{F}$ sei ein Vektorfeld der Klasse $C^1$ auf einem offenen Satz, der $V$ enthält. Dann gilt
$$
\oint_S \vec{F} \cdot \hat{n}\, dA = \iiint_V \nabla \cdot \vec{F}\, dV ,
\qquad
\nabla \cdot \vec{F} = \frac{\partial F_x}{\partial x} + \frac{\partial F_y}{\partial y} + \frac{\partial F_z}{\partial z} .
$$
Auf Oberflächen, Flüssen und Theoretikern von Gauss und Stokes von Analyse 2 wird auf das Thema verwiesen.
:::

::::teorema{#forma-locale-gauss titolo="Lokale Form des Gaußschen Gesetzes"}
Wenn die Ladung mit kontinuierlicher Volumendichte $\rho$ verteilt wird und das elektrische Feld der Klasse $C^1$ ist, gilt an jedem Punkt die folgende Relation:
$$
\nabla \cdot \vec{E} = \frac{\rho}{\varepsilon_0} .
$$
Die integrale Form des Gaußschen Gesetzes betrifft eine Oberfläche und die Ladung, die sie umschließt; die lokale Form bezieht die Ableitungen des Feldes an einem Punkt auf die Ladungsdichte an demselben Punkt und ermöglicht es, die Ladungsdichte von einem bekannten Feld zu erhalten. Wo keine Ladungen vorhanden sind, ist die Abweichung des Feldes gleich Null; wo $\rho > 0$ Feldlinien entstehen und wo $\rho < 0$ sie enden. Das Feld $\vec{E} = a\,x\,\hat{\imath}$, mit $a$ Konstante, hat zum Beispiel Divergenz $a$, so dass es durch die einheitliche Dichte $\rho = \varepsilon_0 a$ produziert wird. Diese Beziehung ist die erste von Maxwells Gleichungen; siehe das Thema über Maxwells Gleichungen und elektromagnetische Wellen.

:::dimostrazione
$V$ sei jede reguläre Domäne mit Grenze $S$. Durch das **-Divergenz-Theorem** und durch Gauß's Gesetz,
$$
\iiint_V \nabla \cdot \vec{E}\, dV = \oint_S \vec{E} \cdot \hat{n}\, dA = \frac{1}{\varepsilon_0} \iiint_V \rho\, dV ,
$$
so hat die Funktion $g = \nabla \cdot \vec{E} - \dfrac{\rho}{\varepsilon_0}$, die kontinuierlich ist, Null integral über jede reguläre Domäne. Wenn in einem Punkt $P_0$ $g(P_0) > 0$ wäre, wäre für das Theorem des Zeichens bleiben $g > 0$ in einer Mittenkugel $P_0$ und das $g$ Integral auf dieser Kugel wäre positiv; ebenso wird $g(P_0) < 0$ ausgeschlossen. $g = 0$ an jedem Punkt, das heißt $\nabla \cdot \vec{E} = \dfrac{\rho}{\varepsilon_0}$.
:::
::::

:::esempio{titolo="Annäherung des Bereichs einer gleichmäßig geladenen Kugel"}
In einer gleichmäßig geladenen Kugel ist das Feld $\vec{E} = \dfrac{\rho}{3\varepsilon_0}\, r\,\hat{r}$, und $r\,\hat{r} = x\,\hat{\imath} + y\,\hat{\jmath} + z\,\hat{k}$ ist der Positionsvektor $\vec{r}$. Also gilt
$$
\nabla \cdot \vec{E} = \frac{\rho}{3\varepsilon_0}\left( \frac{\partial x}{\partial x} + \frac{\partial y}{\partial y} + \frac{\partial z}{\partial z} \right) = \frac{\rho}{3\varepsilon_0} \cdot 3 = \frac{\rho}{\varepsilon_0} ,
$$
in Übereinstimmung mit der lokalen Form. Draußen ist das Feld $\vec{E} = \dfrac{Q}{4\pi\varepsilon_0}\,\dfrac{\vec{r}}{r^3}$. Da $\dfrac{\partial}{\partial x}\left( \dfrac{x}{r^3} \right) = \dfrac{1}{r^3} - \dfrac{3x^2}{r^5}$ und ähnlich für $y$ und $z$, ist die Summe der drei Ableitungen
$$
\frac{3}{r^3} - \frac{3\,(x^2 + y^2 + z^2)}{r^5} = \frac{3}{r^3} - \frac{3}{r^3} = 0 ,
$$
Die Abweichung ist also Null, im Einvernehmen mit $\rho = 0$ außerhalb der Kugel.
:::
