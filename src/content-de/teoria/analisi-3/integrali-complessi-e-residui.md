---
titolo: "Cauchy-Integralsatz, Laurentreihen und Residuen"
sommario: "Orientierte Wege, Cauchyscher Integralsatz und Cauchysche Integralformel, Laurentreihen, Singularitäten, Residuen und Berechnung reeller Integrale."
---

## Integral entlang eines Weges

:::definizione{#integrale-complesso titolo="Komplexes Integral und Orientierung"}
Auf einem Weg $\gamma:[a,b]\to\mathbb C$, $C^1$ Stück und $f$ weiter auf seinem Bild, definiert sich
$$
\int_\gamma f(z)\,dz=\int_a^b f(\gamma(t))\gamma'(t)\,dt.
$$
Die Umkehrung der Grenzwerte der Parametrisierung wechselt das Vorzeichen des Integral. Die Schätzung $\left|\int_\gamma f\,dz\right|\le L(\gamma)\max_\gamma|f|$ hält. Für $\gamma(t)=a+re^{it}$ mit $0\le t\le2\pi$, haben wir $dz=ire^{it}dt$ und $\int_\gamma\dfrac{dz}{z-a}=2\pi i$. Die Orientierung ist gegen den Uhrzeigersinn.
:::

:::esempio{titolo="Eine Strecke und ein Halbkreisbogen mit denselben Endpunkten"}
Für $f(z)=\overline z$, vergleichen Sie das Segment von $-1$ auf $1$ mit dem oberen Halbkreis von dem gleichen Anfangspunkt auf den gleichen Endpunkt gerichtet. Auf dem Segment, $\overline z=z=x$, so dass das Integral $\int_{-1}^1 x\,dx=0$. Parametrieren Sie den Halbkreis durch $z=e^{it}$, wobei $t$ von $\pi$ auf Null sinken. Hier $\overline z=e^{-it}$ und $dz=ie^{it}\,dt$, so dass ihr Produkt $i\,dt$ ist und das Integral $-i\pi$ entspricht. Die Endpunkte allein bestimmen somit nicht das Integral, wenn die Funktion auf der Definitionsmenge, die beide Pfade enthält, keine Stammfunktion hat.

::grafico{uguale=1 nomi="Re,Im" xmin=-1.6 xmax=1.6 ymin=-0.8 ymax=1.5 curve="cos(t),sin(t),0,3.141592653589793" linee="-1,0 1,0" vettori="-0.6,0,0.45,0;-0.22,0.98,0.23,0.98" punti="-1,0,pieno;1,0,pieno" titolo="Strecke und oberer Kreisbogen, jeweils von $-1$ nach $1$ orientiert. Auf dem zweiten Weg nimmt der Winkel ab"}
:::

:::osservazione
In der Längenschätzung wird das Maximum entlang des Weges genommen. Auf dem Kreis $|z|=R$ mit $R>1$, ergibt die umgekehrte Dreiecksungleichung $|z-1|\ge R-1$. Der Betrag des Integrals von $\dfrac1{(z-1)^2}$ ist daher höchstens $\dfrac{2\pi R}{(R-1)^2}$. Diese Schranke neigt zu Null, wenn $R$ steigt, obwohl die Länge der Kurve auch wächst. Diese beiden Effekte müssen gegeneinander abgewogen werden, wenn ein Bogen verwendet wird, um ein echtes Segment zu schließen.
:::

:::esempio{titolo="Ein mehrfach durchlaufener Kreis"}
Sowohl $\gamma(t)=1+2e^{3it}$ mit $0\le t\le2\pi$. Sein Bild ist der Kreis zentriert auf einen mit Radius zwei. Das Argument von $\gamma(t)-1$ steigt um $6\pi$, so dass der Pfad drei gegen den Uhrzeigersinn dreht. Im Integral von $\dfrac1{z-1}$ hebt der exponentielle Faktor in $\gamma'(t)$ den im Nenner auf. Das ergibt sich
$$
\int_\gamma \frac{dz}{z-1}
=\int_0^{2\pi} \frac{6i e^{3it}}{2e^{3it}}\,dt
=6\pi i .
$$
Traversieren Sie den gleichen Kreis einmal gibt $2\pi i$. So hängt in diesem Beispiel das Integral sowohl von der Orientierung als auch von der Anzahl der Malen ab, die der Kreis durchquert.
:::

## Stammfunktionen und Cauchyscher Integralsatz

:::teorema{#cauchy titolo="Stammfunktionen und Cauchyscher Integralsatz"}
Wenn $F'=f$ auf einem offenen Satz, der den Pfad enthält, die Kettenregel und das fundamentale Theorem der Kalkül für reelle Variablen geben
$$
\int_\gamma f\,dz=F(\gamma(b))-F(\gamma(a)).
$$
Auf einem geschlossenen Weg ist das Integral also null. Wenn $f$ auf einem offenen, einfach zusammenhängend $\Omega$ holomorf ist, garantiert das **Theorem von Cauchy** auf jedem geschlossenen Weg in $\Omega$ völlig null. Es folgt die Existenz einer Stammfunktion: Es wird $z_*$ festgelegt und definiert $F(z)$ als vollständig $z_*$ bis $z$; die Nichtigkeit der geschlossenen Integranden macht den Wert unabhängig vom Weg. Das lokale Ergebnis, aus dem das Theorem abgeleitet wird, ist das Lemma von Goursat über dreieckige Integralen.

Für $f(z)=z^2$, die Stammfunktion ist $\dfrac{z^3}3$. Für $\dfrac1z$ auf der Wäscheplatte ist das Einbetten auf dem gleichmäßigen Umfang $2\pi i$ wert: Die Definitionsmenge ist nicht einfach zusammenhängend.
:::

::::teorema{#lemma-goursat titolo="Lemma von Goursat für Dreiecke"}
$T$ sei ein geschlossenes Dreieck, das in einem offenen Satz enthalten sei, auf dem $f$ holomorph ist. An der positiv orientierten Rand, $\displaystyle\int_{\partial T}f(z)\,dz=0$. Das Lemma impliziert, dass Integrale um polygonale Grenzwerte verschwinden, die dreieckige Regionen im offenen Menge umschließen, weil jeder innere Rand zweimal mit entgegengesetzten Orientierungen durchquert wird.

:::dimostrazione
Die Idee ist, der Grenzwert Integral mit Integral um nacheinander kleinere Dreiecke zu vergleichen und die Differenzierbarkeit an ihrem gemeinsamen Punkt zu verwenden. Die Mitten der Seiten teilen $T$ in vier Dreiecke. Die Integrale entlang der Innenkanten stornieren, so dass die vier Grenzintegralen Summe zum ursprünglichen Integral. Mindestens einer von ihnen hat daher mindestens ein Viertel des Betrags des ursprünglichen Integrals. Wiederholen der Wahl gibt eine Reihenfolge der verschachtelten geschlossenen Dreiecke $T_n$ mit Durchmessern gleich $2^{-n}$ mal den ursprünglichen Durchmesser. Die Dreiecke teilen einen Punkt $z_*$, und ihre Umrisse schrumpfen um den gleichen Faktor $2^{-n}$.

In der Nähe von $z_*$ hat der Unterschied zwischen $f$ und seiner nahen Nähe der Betrag am mehr als $\varepsilon|z-z_*|$ für jeden $\varepsilon>0$, vorausgesetzt, der Punkt ist ziemlich nahe. Der profilierte Teil hat eine Stammfunktion Polynomie und somit ist sein Ganzkörper an einem geschlossenen Rand null. Die Stellen $D$ und $L$ jeweils Durchmesser und Umfang von $T$, für $n$ ausreichend groß die Schätzung der Länge gibt
$$
4^{-n}\left|\int_{\partial T}f(z)\,dz\right|
\le \left|\int_{\partial T_n}f(z)\,dz\right|
\le \varepsilon DL\,4^{-n}.
$$
Nach dem Absagen des gemeinsamen Faktors, können wir $\varepsilon$ neigen zu Null. Das ursprüngliche Integral verschwindet daher.
:::
::::

:::osservazione
Eine geschlossene Kurve kann vollständig in einer Definitionsmenge enthalten sein, ohne dass ihr Innenraum darin liegt. In der durchschnittenen Ebene, vergleichen Sie den Kreis $|z|=1$ mit dem Kreis des Radius $\dfrac12$ zentriert bei $2$. Die erste umschließt den Ursprung, und das Integral von $\dfrac1z$ entspricht $2\pi i$. Die zweite umschließt eine Scheibe, auf der der Integrand holomorph ist, so dass das Integral Null ist. Der Ort des ausgeschlossenen Punktes erklärt den Unterschied, obwohl die Funktion in der Nähe beider Kurven holomorph ist.

::grafico{uguale=1 nomi="Re,Im" xmin=-1.6 xmax=3 ymin=-1.5 ymax=1.5 curve="cos(t),sin(t),0,6.283185307179586;2+0.5*cos(t),0.5*sin(t),0,6.283185307179586" punti="0,0,vuoto,0;2,0,pieno,2" titolo="In der punktierten Ebene umschließt die linke Kurve den ausgesparten Punkt und die rechte eine Kreisscheibe, die ganz im Definitionsbereich liegt"}
:::

## Cauchysche Integralformel und ihre Folgerungen

::::teorema{#formula-cauchy titolo="Cauchysche Integralformel"}
Seien Sie einfach $\gamma$, geschlossen, positiv und $C^1$ Stücke. Wenn $f$ holomorph ist auf einem offenen Satz, der die Kurve und ihr Inneres enthält, dann haben wir für jeden inneren Punkt $a$ und ganze $n\ge0$
$$
\int_\gamma\frac{f(z)}{(z-a)^{n+1}}\,dz=\frac{2\pi i}{n!}f^{(n)}(a).
$$
Fall $n=0$ wird durch Abzug von $f(a)$ und Cauchy-Theorem gewonnen; die anderen Fälle werden durch Ableitung von $a$ ermittelt. Bei $f(z)=e^{2z}$ von $|z|=1$ ist das $\dfrac{e^{2z}}{z^3}$ Integral $4\pi i$ wert.

Für eine geschlossene Scheibe mit Mitte $a$ und Radius $R>0$ im Bereich der Holomorphie, **Cauchy's Schätzungen** geben $|f^{(n)}(a)|\le\dfrac{n!M_R}{R^n}$, wo $M_R=\max_{|z-a|=R}|f(z)|$. Eine beschränkte Funktion ist konstant, weil die Schätzung für $n=1$ bei $R\to\infty$ auf Null steigt. Das ist Liouvilles Satz.

:::dimostrazione
Für $n=0$ wird $f(z)=f(a)+(z-a)g(z)$ geschrieben. Die Definition von Ableitung macht $g$ in der Nähe von $a$ beschränkt. Da $g$ aus $a$ holomorf ist, kann man die Kontur in einen kleinen Kreisumfang um $a$ verformen. Ein Schnitt verbindet die beiden Grenzwerte und ermöglicht es, das Cauchy-Theorem auf die Region geschnitten. Die beiden Seiten des Schnitts haben entgegengesetzte Beiträge und werden gelöscht. Der Betrag des Integrals von $g$ ist am meisten das Produkt der Länge dieses Umfanges für eine gleichmäßige obere Schranke von $|g|$, so dass das Integral ist null. Der Term, der bleibt, ist $f(a)$ multipliziert mit dem Integral von $\dfrac1{z-a}$, das $2\pi i$ auf jeder einfachen positiven Kontur, die $a$ umfasst. Der Wert wird durch Deformation der Kontur in einen kleinen Umfang von $a$ zentriert. Um sich im Vergleich zu $a$ zu entwickeln, muss man nur $a$ in eine inneren Scheibe der Kurve eingrenzen. Der positive Abstand vom Rand macht die Ableitungen des Kerns gleichmäßig auf dem Pfad gesteuert.
:::
::::

:::teorema{#identita-massimo titolo="Identitätssatz und Maximumprinzip"}
Auf einer verbundenen Definitionsmenge stimmen zwei holomorphe Funktionen, die sich auf einen Satz mit einem Häufungspunkt in der Definitionsmenge einigen, überall überein. Der Betragus einer nicht konstanten holomorphen Funktion auf einer verbundenen Definitionsmenge hat kein lokales Maximum. Diese Ergebnisse folgen der lokalen Taylor-Erweiterung und Cauchy's integrale Formel.

Für eine holmorphe Funktion auf einer geschlossenen Platte wird das Maximum des Betrags dann am Rand gesucht. Der Zustand der internen Ansammlung ist im Identitätsprinzip notwendig: Nichts nur an einem Punkt des Rands anzusammeln reicht nicht aus.
:::

:::esempio{titolo="Eine Formel, die sich beim Verschieben des Punktes ändert"}
Der positive Umfang $|z|=2$ wird mit $\dfrac{z^2+1}{z-a}$ ergänzt. Für $a=1$ ist der Zähler holomorph auf der gesamten Scheibe und der Punkt liegt in der Mitte, so dass Cauchy's Formel gibt $2\pi i(1^2+1)=4\pi i$. Für $a=3$ ist der Quotient selbst holomorph auf der Scheibe, so dass das Integral Null ist. Für $a=2$ gilt die Formel nicht, weil der Nenner auf dem Pfad verschwindet. Um die drei Fälle zu unterscheiden, vergleichen Sie die Entfernung des Punktes vom Zentrum mit dem Radius, bevor Sie den Zähler bewerten.

::grafico{uguale=1 nomi="Re,Im" xmin=-2.6 xmax=3.7 ymin=-2.6 ymax=2.6 curve="2*cos(t),2*sin(t),0,6.283185307179586" punti="1,0,pieno,1;2,0,vuoto,2;3,0,pieno,3" titolo="Die Punkte $1$, $2$ und $3$ liegen der Reihe nach innerhalb des Kreises $|z|=2$, auf der Kreislinie und außerhalb des Kreises"}
:::


:::esempio{titolo="Cauchy-Abschätzungen und lineares Wachstum"}
$f$ werden, und annehmen, dass $|f(z)|\le A+B|z|$ für jeden $z$, mit $A,B\ge0$. Auf einem Kreis mit Mitte $a$ und Radius $R$ haben wir $|z|\le |a|+R$, also geben Cauchy's Schätzungen
$$
|f''(a)|\le \frac{2\big(A+B|a|+BR\big)}{R^2}.
$$
Das Zentrum $a$ bleibt fixiert, und der Radius kann ohne Schranke wachsen, weil die Funktion vollständig ist. Die rechte Seite neigt zu Null, also $f''(a)=0$ an jedem Punkt. Daraus folgt, dass $f'$ konstant und $f(z)=c_0+c_1z$ ist. Hier wenden wir die Schätzung auf die zweite Ableitung an, weil das Maximum auf dem Kreis mit dem Radius linear wachsen kann.
:::

:::esempio{titolo="Betragsmaximum und Niveaumengen einer Potenzfunktion"}
Für $f(z)=z^2$ gilt $|f(z)|=|z|^2$. Somit haben Punkte des gleichen Betrags Bilder des gleichen Betrags. Auf der Scheibe $|z|\le2$ ist das Maximum $4$, das auf dem gesamten Grenzkreis erreicht wird, während der Betrag im Inneren kleiner ist. Das maximale Betrag-Prinzip schließt ein Innenmaximum auch für eine nicht konstante holomorphe Funktion mit unterschiedlich geformten Level-Mengen aus. Es genügt daher, das Maximum am Rand der Scheibe zu suchen.

::grafico{uguale=1 nomi="Re,Im" xmin=-2.7 xmax=2.7 ymin=-2.7 ymax=2.7 curve="2*cos(t),2*sin(t),0,6.283185307179586;cos(t),sin(t),0,6.283185307179586" etichette="1.05,1.85,|f| = 4;0.45,0.86,|f| = 1" titolo="Die Niveaulinien des Betrags von $z^2$ mit den Radien eins und zwei zeigen, wie sich der Betrag mit dem Abstand vom Ursprung ändert"}
:::

## Taylor- und Laurententwicklungen

::::teorema{#laurent titolo="Laurentreihe"}
Wenn $f$ holomorph auf dem Kreisring $r<|z-a|<R$ ist, hat es die einzigartige Ausdehnung
$$
f(z)=\sum_{n=-\infty}^{\infty}c_n(z-a)^n,\qquad
c_n=\frac1{2\pi i}\int_{|\zeta-a|=\rho}\frac{f(\zeta)}{(\zeta-a)^{n+1}}\,d\zeta,
$$
wo $r<\rho<R$ und der Kreis positiv orientiert ist. Beide Teile der Reihe konvergieren gleichmäßig auf kompakten Teilmengen des Kreisring. In einer Scheibe der Holomorphie verschwinden die Koeffizienten der negativen Potenzen und $c_n=\dfrac{f^{(n)}(a)}{n!}$, was die Taylor-Erweiterung.

für $0<|z|<2$,
$$
\frac1{z(z-2)}=-\frac1{2z}\frac1{1-\frac z2}
=-\sum_{n=0}^{\infty}\frac{z^{n-1}}{2^{n+1}}.
$$
Für $|z|>2$ erweitern wir stattdessen die Potenzen von $\dfrac2z$. Jede Erweiterung muss ihren eigenen Kreisring der Konvergenz angeben.

:::dimostrazione
Die Idee ist, Cauchys Formel zwischen zwei Kreisen anzuwenden und den Kern auf jedem anderen zu erweitern. Festlegen Sie einen Punkt $z$ des Kreisring und wählen Sie zwei Radien $\rho_-$ und $\rho_+$ mit $r<\rho_-<|z-a|<\rho_+<R$. Die beiden Kreise mit $\gamma_-$ und $\gamma_+$ sind jeweils mit $a$ Kreisen gegen den Uhrzeigersinn ausgerichtet. Der Punkt $z$ liegt zwischen den beiden Kreisen. Entfernen Sie eine kleine Scheibe zentriert bei $z$. Verbinden Sie die beiden inneren Grenzwerte mit der äußeren Grenzwert durch zwei disjunkt Schnitte, so dass Cauchy's Satz gilt für die Spaltregion. Die Beiträge von den beiden Seiten jedes Schnitts stornieren. Auf dem kleinen Kreis mit $z$ zentriert, anwenden Cauchy Formel. Das ergibt sich
$$
f(z)=\frac1{2\pi i}\int_{\gamma_+}\frac{f(\zeta)}{\zeta-z}\,d\zeta
-\frac1{2\pi i}\int_{\gamma_-}\frac{f(\zeta)}{\zeta-z}\,d\zeta.
$$
Das Vorzeichen vor dem zweiten Vollton entspricht dem Stundensatz der Binnengrenze der Region. An der Außenkante hat der $\dfrac{z-a}{\zeta-a}$-Bericht weniger als ein Betrag. Die geometrische Kernreihe erzeugt somit nicht-negative Potenz von $z-a$. An der inneren Kante ist das Verhältnis des Betrags kleiner als eins, stattdessen $\dfrac{\zeta-a}{z-a}$. In diesem Fall entwickelt sich der Kern wie
$$
\frac1{\zeta-z}
=-\sum_{k=0}^{\infty}\frac{(\zeta-a)^k}{(z-a)^{k+1}},
$$
wenn das Minuszeichen das Vorzeichen des inneren Grenzbeitrags absagt. Dies gibt die negativen Befugnisse von $z-a$. Wenn die beiden Radien einen ganzen kompakten Subannulus klammern, haben die Betragi beider Verhältnisse eine gemeinsame obere Schranke, die streng unter einer liegt. Dies rechtfertigt Integrationsbegriffe nach Term und gleichmäßige Konvergenz bei kompakten Teilmengen.

Die Koeffizienten Integrale haben die gleichen Werte auf jedem Zwischenkreis, durch Cauchy's Satz zwischen zwei solchen Kreisen angewendet. Um Eindeutigkeit zu zeigen, beginnen Sie mit jeder Erweiterung, die sich gleichmäßig auf kompakten Teilmengen zusammenfügt. Die Multiplikation um $(z-a)^{-n-1}$ und die Integration auf einem Zwischenkreis isolieren den Term Grad $n$, weil jede andere Kraft Integral Null hat. Dies ergibt dieselbe Formel für $c_n$.
:::
::::

:::osservazione
In einer Laurent-Erweiterung bestimmen das Zentrum und die Singularitäten die relevanten Radien. Für die Funktion $\dfrac1{z(z-2)}$ ist das Zentrum bei Null ein Pol, und der zweite Pol ist in Abstand zwei. Für $0<|z|<2$ verwendet die Reihe das Verhältnis $\dfrac z2$, der Betrag kleiner als eins hat. Für $|z|>2$ wird die Funktion als $z^{-2}\big(1-\dfrac2z\big)^{-1}$ umgeschrieben. Die daraus resultierende Reihe beginnt mit $z^{-2}$ und enthält nur negative Potenzen. So ist der Koeffizient $z^{-1}$ in der äußeren Ausdehnung gleich Null, während er in der lokalen Ausdehnung um den ersten Pol $-\dfrac12$ beträgt. Um einen Residuum zu finden, verwenden Sie die Erweiterung auf einer durchbohrten Scheibe, deren Zentrum die einzige ausgeschlossene Singularität ist.

::grafico{uguale=1 nomi="Re,Im" xmin=-3.5 xmax=3.8 ymin=-3.4 ymax=3.4 curve="2*cos(t),2*sin(t),0,6.283185307179586;cos(t),sin(t),0,6.283185307179586;3*cos(t),3*sin(t),0,6.283185307179586" punti="0,0,vuoto,0;2,0,vuoto,2" titolo="Die Kreise mit den Radien eins und drei liegen in den beiden Kreisringen, die der Pol $z=2$ voneinander trennt"}
:::

## Singularitäten und Residuen

:::definizione{#singolarita titolo="Isolierte Singularitäten und Residuen"}
Wenn $f$ auf einer bei $a$ zentrierten durchbohrten Scheibe holomorph ist, klassifiziert die Laurent-Reihe die Singularität.

- Wenn alle Koeffizienten der negativen Potenzen verschwinden, ist die Singularität hebbar.
- Wenn es endlich viele Terme mit negativen Potenzen und die niedrigste Macht ist $-m$, ist die Singularität ein Pol der Ordnung $m$.
- Wenn unendlich viele negative Potenzen auftreten, ist die Singularität unerlässlich.

Das **Residuum** ist $c_{-1}$. An einem einfachen Pol von $\dfrac gh$, wo $g,h$ holomorph sind, $h(a)=0$, $h'(a)\ne0$ und $g(a)\ne0$, haben wir $\operatorname{Res}(\dfrac gh,a)=\dfrac{g(a)}{h'(a)}$. Für einen Stangen von der Ordnung $m$,
$$
\operatorname{Res}(f,a)=\frac1{(m-1)!}
\left[\frac{d^{m-1}}{dz^{m-1}}\big((z-a)^mf(z)\big)\right]_{z=a}.
$$
In Null ist $\dfrac{\sin z}z$ löschbar, $\dfrac1{z^3}$ hat einen dreifachen Pol mit Nullrest und $e^{\frac1z}$ ist mit Rest $1$ wesentlich. Für $e^{\frac az}$ zeigt die Reihe $\sum_{n=0}^\infty\dfrac{a^n}{n!z^n}$, dass, wenn $a\ne0$, die Singularität wesentlich ist und das Residuum $a$ ist.
:::

:::esempio{titolo="Eine isolierte Singularität und ein Häufungspunkt"}
Die Null ist eine wesentliche Singularität isoliert für $e^{\frac1z}$, die holomorf in jeder Wäschescheibe zentriert in Null ist. Für $\dfrac1{\sin\bigl(\dfrac1z\bigr)}$ sind jedoch zusätzlich zu Null alle Punkte $z_k=\dfrac1{k\pi}$ mit $k\ne0$ ausgeschlossen. Jeder dieser Punkte ist ein einfacher Pol. Die Ableitung des Nenners ist nämlich $-\dfrac{\cos\bigl(\dfrac1z\bigr)}{z^2}$ und ist eine andere Zahl als Null in $z_k$ wert. Da sich die Pole im Ursprung ansammeln, ist keine Wäschescheibe um Null eine holomorphe Definitionsmenge. Die Klassifizierung mit Laurent-Reihe in der Wäschescheibe gilt für einzelne Pole, während bei Null die Voraussetzung der Isolierung fehlt.

::grafico{uguale=1 nomi="Re,Im" xmin=-0.55 xmax=0.55 ymin=-0.24 ymax=0.24 punti="-0.31831,0,vuoto;-0.15915,0,vuoto;-0.10610,0,vuoto;-0.07958,0,vuoto;0,0,vuoto;0.07958,0,vuoto;0.10610,0,vuoto;0.15915,0,vuoto;0.31831,0,vuoto" titolo="Die ersten Pole von $\dfrac{1}{\sin\bigl(\dfrac1z\bigr)}$ mit den Abszissen $\dfrac1{k\pi}$ nähern sich dem Ursprung von beiden Seiten"}
:::

:::attenzione
Ein Nullrest liefert Informationen über einen einzigen Koeffizienten. Zum Beispiel die Erweiterung
$$
e^{\frac1{z^2}}=\sum_{k=0}^{\infty}\frac{z^{-2k}}{k!}
$$
enthält unendlich viele sogar negative Potenzen, so dass Null eine wesentliche Singularität ist. Die Potenz $z^{-1}$ fehlt, und das Residuum ist Null. So verschwindet das Integral um einen Kreis, der sich auf Null zentriert, obwohl der Integrand eine wesentliche Singularität im Inneren hat.
:::

## Residuensatz und reelle Integrale

::::teorema{#residui titolo="Residuensatz"}
Seien Sie einfach $\gamma$, geschlossen, positiv und $C^1$ Stücke. Wenn $f$ holomorph auf einem Viertel der Kurve und seinem Inneren ist, außer bei endlich vielen isolierten inneren Singularitäten $a_j$, dann
$$
\int_\gamma f(z)\,dz=2\pi i\sum_j\operatorname{Res}(f,a_j).
$$
Die Singularitäten müssen vom Weg abfallen. Die Orientierung umzukehren wechselt das Vorzeichen. Die Formel ersetzt die Integration entlang der Kontur durch lokale Berechnungen an den einzelnen Punkten. Zum Beispiel wird für $f(z)=z^{-1}$ auf dem positiv orientierten Einheitskreis nur das Residuum $1$ bei Null benötigt.

:::dimostrazione
Entfernen Sie kleine Disjoint-Disketten um die Singularitäten. Verbinden Sie ihre Grenzkreise an die äußere Grenzwert durch Schnitte und wenden Sie Cauchy's Satz auf den Spaltbereich. Jeder Schnitt wird zweimal in entgegengesetzte Richtungen durchquert und trägt zu Null bei. Das äußere Integral entspricht daher der Summe der Integrale entlang der kleinen positiv orientierten Kreise. In den Laurent-Erweiterungen ist das einzige Monomial mit nichtzero Integral $(z-a_j)^{-1}$, was $2\pi i$ ergibt. Somit tragen nur die Residuen dazu bei.
:::
::::

:::esempio{titolo="Integral einer rationalen Funktion über die reelle Gerade"}
Für $a>0$ und $R>a$ integrieren $\dfrac1{z^2+a^2}$ entlang des Segments von $-R$ bis $R$ und den gegen den Uhrzeigersinn oberen Halbkreis. Der Innenpol $ia$ hat Residuen $\dfrac1{2ia}$. Der Integral entlang des Bogens hat Betrag höchstens $\dfrac{\pi R}{R^2-a^2}$, was auf Null neigt. Also gilt
$$
\int_{-\infty}^{\infty}\frac{dx}{x^2+a^2}=\frac\pi a.
$$
Für einen Faktor $e^{ibz}$ bestimmt das Vorzeichen $b$ die Halbebene, in der das Exponential beschränkt bleibt. Der Wegfall des Bogens erfordert eine Schätzung, zum Beispiel aus Jordaniens Lemma, wenn seine Voraussetzungen halten. Ein Pol auf dem Weg verhindert die direkte Anwendung des Theorems. Für ein wirkliches Integral kann man stattdessen den Hauptwert studieren, wenn es existiert.
:::

:::osservazione
Im Residuensatz besteht der Rand des Gebiets mit entfernten Scheiben aus der positiv orientierten Außenkontur und den kleinen Kreisen im Uhrzeigersinn. Daher ist das äußere Integral minus die Summe der positiv orientierten inneren Integrale Null. Singularitäten außerhalb der Kurve tragen nicht dazu bei. Beispielsweise geben für $f(z)=\dfrac1{(z-1)(z+1)(z-4)}$ auf der positiv orientierten Kurve $|z|=2$, nur die Pole $1$ und $-1$ die Berechnung ein. Ihre Residuen sind $-\dfrac16$ bzw. $\dfrac1{10}$. Die Summe ist $-\dfrac1{15}$, also entspricht das Integral $-\dfrac{2\pi i}{15}$.

::grafico{uguale=1 nomi="Re,Im" xmin=-2.7 xmax=4.8 ymin=-2.5 ymax=2.5 curve="2*cos(t),2*sin(t),0,6.283185307179586;-1+0.28*cos(t),0.28*sin(t),0,6.283185307179586;1+0.28*cos(t),0.28*sin(t),0,6.283185307179586" punti="-1,0,vuoto,−1;1,0,vuoto,1;4,0,vuoto,4" titolo="Die kleinen Kreisscheiben isolieren die inneren Pole. Der Pol $4$ liegt außerhalb des Integrationsgebiets"}
:::

:::esempio{titolo="Wahl der Halbebene für ein oszillierendes Integral"}
Für $\dfrac{e^{iz}}{z^2+1}$, schließen Sie das reelle Segment in der oberen Halbebene, weil $|e^{iz}|=e^{-\operatorname{Im}z}\le1$ wenn $\operatorname{Im}z\ge0$. Auf dem Radiusbogen $R>1$ ist der Betrag des Nenners mindestens $R^2-1$. Die resultierende Schranke am Bogenintegral ist $\dfrac{\pi R}{R^2-1}$, die auf Null neigt. Der einzige Innenpol ist $i$, und seine Residuen sind $\dfrac{e^{-1}}{2i}$. Durch Seltsamkeit integriert sich der Sinusbegriff auf die Null auf der reellen Linie, so dass das reelle Integral von $\dfrac{\cos x}{x^2+1}$ über $\mathbb R$ $\pi e^{-1}$ ist. Für $e^{-iz}$ würde man die untere Halbebene verwenden, die die Umkehrung der Orientierung ausmacht.

::grafico{uguale=1 nomi="Re,Im" xmin=-3.4 xmax=3.4 ymin=-1.6 ymax=3.4 curve="3*cos(t),3*sin(t),0,3.141592653589793" linee="-3,0 3,0" vettori="-0.65,0,0.65,0;0.45,2.96,-0.45,2.96" punti="0,1,vuoto,i;0,-1,vuoto,−i" titolo="Der positiv orientierte Integrationsweg in der oberen Halbebene schließt den Pol $i$ ein und den Pol $-i$ aus"}
:::

## Nullstellen zählen

::::teorema{#argomento-rouche titolo="Argumentprinzip und Satz von Rouché"}
Lassen $\gamma$ eine einfache, geschlossene, positiv ausgerichtete, stückweise $C^1$ Kurve sein. Wenn $f$ auf einer Umgebung der Kurve und ihrem Inneren meromorph ist und keine Nullen oder Pole auf der Kurve hat, dann
$$
\frac1{2\pi i}\int_\gamma\frac{f'}f\,dz=N-P,
$$
wobei Nullen und Pole mit Vielfachheit gezählt werden. Wenn $f,g$ holomorph auf einem Viertel der Kurve und dessen Inneres und $|g|<|f|$ auf der Kurve sind, gibt **Rouche's Satz** die gleiche Anzahl von Innennull für $f$ und $f+g$.

Auf $|z|=2$, $|z+1|\le3<8=|z^3|$. $z^3+z+1$ hat also drei Nullen in der Scheibe, ohne dass die Wurzeln berechnet werden müssen.

:::dimostrazione
Um den Satz von Rouché zu beweisen, wenden Sie das Argumentprinzip auf $F_t=f+tg$ mit $0\le t\le1$ an. Auf der Kontur haben wir $|F_t|\ge |f|-|g|$, und der Unterschied hat ein positives Minimum, weil er stetig auf der kompakten Kurve ist. Somit bleibt jede Funktion $F_t$ ungleich Null auf der Kontur. Der Quotient $\dfrac{F_t'}{F_t}$ ist entlang des Pfades stetig und variiert stetig mit $t$ einschließlich nahe den Endpunkten des Intervalls. Sein Integral geteilt durch $2\pi i$ ist daher eine stetige Funktion von $t$. Da $F_t$ holomorph ist, identifiziert das Argumentprinzip diesen Wert mit der Anzahl seiner inneren Nullen, die mit Vielfachheit gezählt werden. Eine integer-bewertete stetige Funktion auf einem Intervall ist konstant. Seine Werte bei $t=0$ und $t=1$ stimmen daher überein und zählen die Nullstellen von $f$ bzw. $f+g$.
:::
::::


:::osservazione
Im Argumentprinzip kann eine Null der Ordnung $m$ lokal als $f(z)=(z-a)^m h(z)$ geschrieben werden, wobei $h(a)\ne0$. Diese Faktorisierung ergibt $\dfrac{f'}f=\dfrac{m}{z-a}+\dfrac{h'}h$. Das zweite Glied ist holomorph bei $a$ und der erste hat Residuen $m$. Für einen Pol der Ordnung $m$ ist der Exponent $-m$, also das Residuum $-m$. Die Formel, die Nullstellen und Pole zählt, folgt daher aus dem Restsatz. Geometrisch macht das Bild von $\gamma$ unter $f$ $N-P$ signierte Drehungen um Null.
:::

:::esempio{titolo="Vergleich entlang des Integrationswegs mit dem Satz von Rouché"}
Für Polynom $z^3+z+1$ wird ein Punkt $z$ mit $|z|=2$ festgelegt, der Wert $z^3$ hat Betrag $8$ und die Störung $z+1$ hat Betrag $3$. Während des Übergangs von $z^3$ auf $z^3+z+1$ bleibt das von $z^3+t(z+1)$ zu $0\le t\le1$ beschriebene Segment vom Ursprung fern. Das gilt gleichmäßig über den gesamten Umfang. Daher ändert sich die Anzahl der Drehungen der Bildkurve während der Verformung nicht. Die Kurve $z^3$ verläuft dreimal in seinem Kreis, und das Polynom hat also drei innere Nullen, die mit Vielfachheit gezählt werden.

::grafico{uguale=1 nomi="Re,Im" xmin=-3.4 xmax=12.3 ymin=-4.7 ymax=4.7 curve="8+3*cos(t),3*sin(t),0,6.283185307179586" punti="0,0,pieno,0;8,0,pieno,8;11,0,pieno,11" vettori="8,0,10.7,0" titolo="Für den Randpunkt $z=2$ verschiebt die Störung den Wert $z^3=8$ in der Bildebene innerhalb der Kreisscheibe mit Radius $3$, die den Ursprung nicht enthält"}
:::

::::teorema{#media-sul-cerchio titolo="Mittelwerteigenschaft auf dem Kreis"}
Wenn $f$ holomorph auf einem Viertel der geschlossenen Scheibe mit Mittelpunkt $a$ und Radius $r$ ist, dann $f(a)$ ist der Durchschnitt der Werte von $f$ auf dem Kreis. Diese Identität gibt einen Beweis für das lokale Maximum Betragus Prinzip. Für $f(z)=z^2$ und $a=0$ ist der Durchschnitt Null, weil das Bild des Kreises zwei vollständige Drehungen um Null macht.

:::dimostrazione
In Cauchy's Formel für $n=0$, verwenden Sie die Parametrisierung $z=a+re^{it}$. Der Faktor $re^{it}$ tritt sowohl in $dz$ als auch im Nenner auf und storniert. Das ergibt sich
$$
f(a)=\frac1{2\pi}\int_0^{2\pi} f(a+re^{it})\,dt .
$$
Angenommen, $|f|$ hat ein lokales Maximum bei $a$ und $f(a)\ne0$. Die Multiplikation von $f$ durch eine komplexe Anzahl von Beträgen macht $f(a)$ reell und positiv. Auf jedem ausreichend kleinen Kreis liegt der Realteil jedes Grenzwertes höchstens $f(a)$, doch der Durchschnitt dieser reellen Teile ist genau $f(a)$. Durch Stetigkeit muss der Realteil daher $f(a)$ an jedem Punkt des Kreises gleich sein. Der Betragus ist auch höchstens $f(a)$, also der Imaginärteil ist Null. Dieses Argument in jedem ausreichend kleinen Radius anzuwenden, zeigt, dass $f$ in einer Umgebung konstant ist. Wenn $f(a)=0$, das lokale Maximum bereits zwingt $f$ in einer Umgebung zu verschwinden.
:::
::::
