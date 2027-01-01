---
titolo: "Laplace-Transformation"
sommario: "Konvergenzhalbebene, elementare Laplace-Transformierte, Zeitverzögerungen, Faltung, Rücktransformation und Differentialgleichungen mit Anfangsbedingungen."
---

## Einseitige Laplace-Transformation und Konvergenz

:::definizione{#laplace titolo="Laplace-Transformation"}
Für eine lokal integrierte Funktion auf $[0,\infty)$ definieren wir
$$
F(s)=\mathcal L[f](s)=\int_0^\infty e^{-st}f(t)\,dt,\qquad s\in\mathbb C,
$$
wo immer das Integrale absolut zusammenläuft. Wenn $|f(t)|\le Me^{at}$ für ausreichend groß $t$, das Integral konvergiert für $\operatorname{Re}s>a$. Die Transformation $F$ ist holomorph in der offenen Halbebene der absoluten Konvergenz. Es wird **unilateral** genannt, weil das Integral nur über nichtnegative Zeiten läuft. Bei anfänglichen Wertproblemen sind die Daten bei Null daher rechtshänderische Werte.

Für $f=1$ ist das Integral $\dfrac1s$, wenn $\operatorname{Re}s>0$. Die Transformation besteht also aus der Formel zusammen mit ihrer halben Ebene der Konvergenz.
:::

:::osservazione
Wir schreiben $s=\sigma+i\omega$. Der Faktor $e^{-st}$ hat Betrag $e^{-\sigma t}$. Die Schätzung der Konvergenz hängt daher von $\sigma$ ab. Für $f(t)=e^t$ z.B. ist der Betrag der Ergänzung $e^{-(\sigma-1)t}$. Wenn $\sigma>1$, die absolute Integral ist vorbei. Für $\sigma=1$ ist der Betrag konstant, auch wenn $\omega$ von Null abweicht. Das Integral der Formel, die die Transformation definiert, konvergiert absolut in die halbebene rechts geöffnete Linie $\operatorname{Re}s=1$.

::grafico{nomi="σ,ω" xmin=-2 xmax=5 ymin=-3 ymax=3 uguale=1 poligoni="1,-3 5,-3 5,3 1,3" asintoti="x=1" punti="1,1,vuoto;2,1,pieno" titolo="Für $f(t)=e^t$ liegt der Punkt $2+i$ in der Halbebene der absoluten Konvergenz. Der Punkt $1+i$ liegt auf dem Rand, wo der Betrag des Integranden gleich eins ist."}
:::

:::attenzione
Die in der Halbebene erhaltene rationale Formel kann auch Werte außerhalb davon annehmen. Für $f(t)=e^t$ ist die Formel $\dfrac1{s-1}$ und in $s=0$ ergibt $-1$. Die Integrale Definition $\mathcal L[f](0)$ ist jedoch $\int_0^\infty e^t\,dt$ und divergiert. Der Wert $-1$ gehört zur Fortsetzung der rationalen Formel.
:::

:::osservazione
Um in Bezug auf $s$ an einem Innenpunkt zu unterscheiden, wählen Sie eine kleine Scheibe, die vollständig in der Halbebene liegt. Wählen Sie es so, dass eine etwas größere Halbebene, die noch die Scheibe enthält, auch innerhalb der Region der absoluten Konvergenz liegt. Im Verhältnis zum Gewicht in der größeren Halbebene führt die Differenzierung zu einem Faktor $t$, während sie eine exponentielle Dämpfung hinterlässt. Die Funktion $t e^{-\varepsilon t}$ ist für $\varepsilon>0$ beschränkt, so dass wir eine integrale gebundene Uniform auf der Scheibe erhalten. Das gleiche Argument gilt für jede Macht von $t$ und rechtfertigt wiederholte Differenzierung unter dem Integral.
:::

:::esempio{titolo="Wachstumsabschätzung und tatsächliche Konvergenzhalbebene"}
Sowohl $f(t)=e^{2t}-e^t$ mal $t\ge0$. Eine Schätzung mit $2e^{3t}$ reicht aus, um eine Konvergenz für $\operatorname{Re}s>3$ zu erreichen. Sie können die genaue Halbplan durch die Faktorierung $f$ wie $e^{2t}(1-e^{-t})$. Bei $t\ge\log 2$ liegt der Faktor $1-e^{-t}$ zwischen $\dfrac12$ und $1$. Platz $\sigma=\operatorname{Re}s$ ist der Betrag des Integranden folglich zwischen
$$
\frac12 e^{-(\sigma-2)t}
\qquad\text{und}\qquad
e^{-(\sigma-2)t}.
$$
Für $\sigma>2$ ist die obere Schranke am Rest integrierbar. Für $\sigma\le2$ das Integral der unteren Integrationsgrenze divergiert. In einem beschränkten Intervall ist das Produkt stetig, so dass nur der Rest die Konvergenz bestimmt. Die genaue Halbebene ist $\operatorname{Re}s>2$. Beide elementaren Transformationen konvergieren dort, geben
$$
F(s)=\frac1{s-2}-\frac1{s-1}
=\frac1{(s-2)(s-1)}.
$$
:::

:::attenzione
Am Rand müssen wir den Eingeborenen selbst untersuchen. Bei $f(t)=\dfrac{e^{2t}}{(1+t)^2}$ und $\operatorname{Re}s=2$ ist der Betrag $\dfrac1{(1+t)^2}$, der auf der Halbgerade integriert ist. Mit $g(t)=\dfrac{e^{2t}}{1+t}$ ist der Betrag auf derselben Linie $\dfrac1{1+t}$ und sein integraler Abstand. Beide Funktionen haben die gleiche offene Halbebene der Konvergenz. Ihr unterschiedliches Verhalten am Rand kommt von dem nach dem Abbruch der beiden Exponentiale links liegenden Faktor. Alle Randpunkte der absoluten Konvergenz liegen außerhalb der offenen Halbebene, auf der Holomorphizität nachgewiesen wurde.
:::

## Elementare Fourier-Transformierte

:::teorema{#tabella-laplace titolo="Potenzen, Exponentialfunktionen und trigonometrische Funktionen"}
Für Ganzzahl $n\ge0$ und Parameter $a\in\mathbb R$ und $b>0$,
$$
\begin{aligned}
\mathcal L[t^n](s)&=\frac{n!}{s^{n+1}}, &&\operatorname{Re}s>0,\\
\mathcal L[e^{at}](s)&=\frac1{s-a}, &&\operatorname{Re}s>a,\\
\mathcal L[\cos(bt)](s)&=\frac{s}{s^2+b^2}, &&\operatorname{Re}s>0,\\
\mathcal L[\sin(bt)](s)&=\frac b{s^2+b^2}, &&\operatorname{Re}s>0.
\end{aligned}
$$
Die Formeln für die Potenzen folgen durch wiederholte partielle Integration, beginnend ab $\mathcal L[1]$. Für Sinus und Kosinus, verwenden Sie komplexe Exponentiale. Durch Linearität können die Formeln auf einer gemeinsamen Halbebene kombiniert werden. Zum Beispiel $\mathcal L[t^2+3e^{-t}]=\dfrac2{s^3}+\dfrac3{s+1}$ für $\operatorname{Re}s>0$.
:::

:::esempio{titolo="Eine Transformierte durch partielle Integration berechnen"}
Für $\operatorname{Re}s>0$, zuerst integrieren über $[0,R]$. Nehmen wir als eine Stammfunktion $e^{-st}$ Funktion $-\dfrac1s e^{-st}$. Das ergibt sich
$$
\begin{aligned}
\int_0^R t e^{-st}\,dt
&=-\frac{R e^{-sR}}s+\frac1s\int_0^R e^{-st}\,dt \\
&=-\frac{R e^{-sR}}s+\frac{1-e^{-sR}}{s^2}.
\end{aligned}
$$
Das erste Glied neigt zu Null, weil $R e^{-\sigma R}\to0$ für jeden $\sigma>0$. Die zweite neigt zu $\dfrac1{s^2}$. Ausgehend von $t^2$, die Integration durch Teile gibt das Doppelte der gerade ausgewerteten Integral, geteilt durch $s$. Im Allgemeinen kommt der Faktor $n!$ aus den aufeinanderfolgenden Faktoren $n,n-1,\ldots,1$.

::grafico{f="x*exp(-x);x*exp(-2*x)" xmin=0 xmax=6 ymin=0 ymax=0.48 nomi="t,y" area="x*exp(-x);0;0;6" punti="1,0.367879,pieno;0.5,0.183940,pieno" legenda="te^{-t};te^{-2t}" titolo="Die Fläche unter $te^{-t}$ über der gesamten positiven Halbachse hat den Inhalt $\mathcal L[t](1)=1$. Erhöht man $s$ von $1$ auf $2$, so wird die Gewichtsfunktion zu $e^{-2t}$ und der Flächeninhalt sinkt auf $\dfrac14$."}
:::

:::esempio{titolo="Sinus und Kosinus aus demselben Integral gewinnen"}
Für den Kosinus schreiben $\cos(bt)=\dfrac{e^{ibt}+e^{-ibt}}2$. Die beiden Elementartransformationen sind $\dfrac1{s-ib}$ und $\dfrac1{s+ib}$, beide konvergieren für $\operatorname{Re}s>0$. Die Hälfte ihrer Summe gibt dem Zähler $s$ und Nenner $s^2+b^2$. Für Sinus kommt der Zähler aus der Differenz der gleichen Terme geteilt durch $2i$ und entspricht $b$. Diese Ableitung funktioniert für komplexe $s$, weil Eulers Identität vor der Integration angewendet wird.
:::

:::esempio{titolo="Wegfall eines wachsenden Terms"}
$f(t)=\cosh(2t)$ und $g(t)=\sinh(2t)$. In beiden ist der wachsende Term $\dfrac12e^{2t}$ zu finden. Die Transformationen der beiden Funktionen sind daher für $\operatorname{Re}s>2$ definiert. Die Summe und die Differenz der Exponentialwerte ergeben sich aus der Summe und dem Unterschied der Exponentiale
$$
\begin{aligned}
\mathcal L[f](s)&=\frac{s}{s^2-4},\\
\mathcal L[g](s)&=\frac{2}{s^2-4}.
\end{aligned}
$$
Subtraktion in der gemeinsamen Halbebene ergibt $\dfrac{s-2}{s^2-4}=\dfrac1{s+2}$. Um zu finden, wo diese letzte Formel das Integral darstellt, kehren Sie zum ursprünglichen Signal zurück. Da der wachsende Term in beiden Funktionen den gleichen Koeffizienten hat, ist der Unterschied $e^{-2t}$. Sein Laplace Integral konvergiert bereits seit $\operatorname{Re}s>-2$. Insbesondere die Transformation der Differenz existiert bei Null und gleich $\dfrac12$, während die beiden separaten Integrale auseinander. Linearität gibt daher eine ausreichende Halbebene der Konvergenz. Die Prüfung des Signals gibt die exakte Definitionsmenge nach der Stornierung.
:::

## Ableitungen und Anfangswerte

::::teorema{#derivate-laplace titolo="Laplace-Transformierte der Ableitungen"}
Angenommen $f,f'$ sind lokal absolut stetig und $f,f',f''$ sind exponentiell geordnet. Auf einer halb-Ebene ausreichend weit nach rechts, Integration durch Teile gibt
$$
\mathcal L[f']=sF(s)-f(0^+),\qquad
\mathcal L[f'']=s^2F(s)-sf(0^+)-f'(0^+).
$$
$\mathcal L[t^nf]=(-1)^nF^{(n)}(s)$ auch an den Innenpunkten der Halbebene der Konvergenz. Die initialen Wertebegriffe lassen uns ein anfängliches Wertproblem in eine algebraische Gleichung umwandeln.

Für $y'+ay=0$ mit $y(0)=c$, haben wir $(s+a)Y=c$ und damit $y(t)=ce^{-at}$. Der Anfangswert erscheint im Zähler.

:::dimostrazione
Die Integration durch Teile trennt die Ableitung des Signals vom Ableitung des exponentiellen Gewichts. Am $[0,R]$ ist der obere Randterm $e^{-sR}f(R)$. Wenn $\operatorname{Re}s$ das exponentielle Wachstum überschreitet, das für $f$ gebunden ist, wird der Betrag dieses Terms durch ein zerfallendes exponentielles beschränkt. Am unteren Endpunkt ist das Gewicht eins, so dass $-f(0^+)$. Das verbleibende Integral ist $sF(s)$. Das gibt die Transformationsformel für die erste Ableitung.

Für die zweite Ableitung gilt dasselbe Argument auf $f'$. Die Wachstumsannahme am $f'$ sorgt dafür, dass der neue obere Schrankenbegriff auch auf Null neigt. Also gilt $\mathcal L[f'']=s\mathcal L[f']-f'(0^+)$. Die Substitution der Formel hat bereits bewiesen, warum $f(0^+)$ mit $s$ multipliziert wird, während $f'(0^+)$ allein erscheint. Die Unterscheidung in Bezug auf $s$ wirkt direkt auf den integralen Kern. Jede Ableitung zeigt einen Faktor $-t$. Die mit ihrer Marge der exponentiellen Dämpfung gebundene Uniform rechtfertigt die Aufnahme jeder Ableitung unter das Integral.
:::
::::

:::esempio{titolo="Randterm und Ableitung der Transformierten"}
Für $f(t)=2+e^{-t}$ haben wir $f(0^+)=3$ und $F(s)=\dfrac2s+\dfrac1{s+1}$. Die Bewertung $sF(s)-3$ ergibt $-\dfrac1{s+1}$, in Übereinstimmung mit $f'(t)=-e^{-t}$. Der Term $3$ stammt aus der Bewertung des Produkts $e^{-st}f(t)$ am unteren Endpunkt in der partielle Integration.
$$
\int_0^R e^{-st} f'(t)\,dt
=e^{-sR}f(R)-f(0^+)+s\int_0^R e^{-st}f(t)\,dt.
$$
Bei $s$ so weit nach rechts, neigt der Beitrag bei $R$ zu Null. Im gleichen Beispiel ist $-F'(s)=\dfrac2{s^2}+\dfrac1{(s+1)^2}$ die Transformation von $t(2+e^{-t})$. Die Unterscheidung in Bezug auf $t$ verwendet den Anfangswert. Die Unterscheidung in Bezug auf $s$ Rechtsakte auf das Gewicht des Integral und führt den Faktor $-t$ ein.

::grafico{f="2+exp(-x);-exp(-x)" xmin=0 xmax=6 ymin=-1.4 ymax=3.6 nomi="t,y" punti="0,3,pieno;0,-1,pieno" asintoti="y=2" legenda="f(t);f^\prime(t)" titolo="Die Funktion $f(t)=2+e^{-t}$ beginnt beim Wert $3$. Die Formel für $\mathcal L[f']$ verwendet diesen Wert, während der Graph von $f'$ beim Wert $-1$ beginnt."}
:::

:::attenzione
Die Formel für $\mathcal L[f']$ erfordert die Regularität des Signals über jeden Innenpunkt. Nehmen Sie $f(t)=H(t-2)$. Sein gewöhnlicher Ableitung ist Null auf beiden Stücken, so dass seine Transformation verschwindet. Andererseits $f(0^+)=0$ und $F(s)=\dfrac{e^{-2s}}s$ für $\operatorname{Re}s>0$. Direkte Anwendung von $sF(s)-f(0^+)$ würde $e^{-2s}$ geben. Der Schritt hat einen Sprung bei $2$, also auf jedem Intervall, das diesen Punkt enthält, schlägt die Funktion die absolute Stetigkeitsvoraussetzung fehl.

Wir gewinnen die Transformation des gewöhnlichen Ableitung, indem wir durch Teile getrennt auf den beiden Teilen integrieren. Der Randterm bei $2$ wird einmal von links und einmal von rechts ausgewertet. Der Gesamtbeitrag beläuft sich auf
$$
e^{-2s}\bigl(f(2^-)-f(2^+)\bigr)=-e^{-2s}.
$$
Diese Frist löscht $sF(s)$, ohne Null. Für ein stetiges Signal mit einer Änderung der Steigung stimmen die einseitigen Werte der Funktion überein und die inneren Randbedingungen stornieren. Somit erfordern ein Schritt und eine Rampe gleichzeitig eingeschaltete unterschiedliche Regularitätsprüfungen, bevor die Ableitungformel angewendet wird.
:::

## Verschiebungen und Verzögerungen

::::teorema{#ritardi titolo="Frequenz- und Zeitverschiebung"}
Wenn $F=\mathcal L[f]$ und $a\in\mathbb R$, dann $\mathcal L[e^{at}f(t)](s)=F(s-a)$. Für $\tau>0$ und die Heaviside-Funktion $H$,
$$
\mathcal L[H(t-\tau)f(t-\tau)](s)=e^{-\tau s}F(s).
$$
Die zweite Formel folgt, indem $u=t-\tau$ in der integralen Anfang bei $\tau$ ersetzt wird. Zum Beispiel
$$
\mathcal L[H(t-2)(t-2)^2]=\frac{2e^{-2s}}{s^3}.
$$
Eine Verzögerung ändert sowohl den Moment der Aktivierung als auch das Argument der Funktion. Um $H(t-\tau)f(t)$ zu transformieren, drücken Sie $f(t)$ in Funktion von $t-\tau$ aus.

::grafico{f="x*exp(-x);x" xmin=0 xmax=4 ymin=0 ymax=2.5 nomi="t,y" punti="1,0.367879,pieno" legenda="te^{-t};t" titolo="Multipliziert man $t$ mit $e^{-t}$, so bleibt der Ursprung erhalten und die Funktion wird gedämpft. In der Transformierten ersetzt man $s$ durch $s+1$."}

:::dimostrazione
Für die Frequenzverschiebung kombinieren Sie die beiden exponentiellen Gewichte. Zur Zeitverzögerung den Ursprung in die Einschaltzeit verschieben. Wenn das Integral für $f$ absolut bei $s-a$ konvergiert, dann
$$
\begin{aligned}
\mathcal L[e^{at}f(t)](s)&=\int_0^\infty e^{-st}e^{at}f(t)\,dt\\
&=\int_0^\infty e^{-(s-a)t}f(t)\,dt\\
&=F(s-a).
\end{aligned}
$$
Für die Verzögerung verschwindet der Integrand vor $\tau$. Wenn $F(s)$ absolut konvergiert, gibt die Substitution $u=t-\tau$
$$
\begin{aligned}
\int_\tau^\infty e^{-st}f(t-\tau)\,dt
&=\int_0^\infty e^{-s(u+\tau)}f(u)\,du\\
&=e^{-s\tau}\int_0^\infty e^{-su}f(u)\,du\\
&=e^{-s\tau}F(s).
\end{aligned}
$$
Im Integral des Betrags führt dieselbe Substitution den positiven Faktor $e^{-\tau\operatorname{Re}s}$ ein. Die verzögerten und ursprünglichen Signale haben daher die gleiche Region der absoluten Konvergenz.
:::
::::

:::osservazione
Die beiden Veränderungen unterscheiden sich auch durch absolute Konvergenz. Die Multiplikation mit $e^{at}$ ersetzt das Gewicht von $e^{-\sigma t}$ durch $e^{-(\sigma-a)t}$. So bewegt sich eine Konvergenzgrenze mit dem reellen Teil $\sigma_0$ in $\sigma_0+a$. Bei Verzögerung zeigt der $u=t-\tau$-Schalter, dass der Betrag vollständig mit dem ursprünglichen multipliziert wird, multipliziert mit $e^{-\sigma\tau}$. Die Verzögerung bleibt somit die absolute Konvergenz, einschließlich etwaiger Grenzübergänge. Zum Beispiel konvergiert $H(t-2)e^{t-2}$ für $\operatorname{Re}s>1$, wie $e^t$, während $e^{-2t}e^t$ für $\operatorname{Re}s>-1$ konvergiert.
:::

:::esempio{titolo="Eine verschobene von einer abgeschnittenen Rampe unterscheiden"}
Betrachten wir $H(t-2)t$ und $H(t-2)(t-2)$. Beide verschwinden vor $t=2$. Unmittelbar nach $t=2$ hat der erste die Höhe $2$, während der zweite bei Null beginnt. Schreiben $t=(t-2)+2$ für $t>2$ gibt
$$
\begin{aligned}
\mathcal L[H(t-2)t]
&=e^{-2s}\left(\frac1{s^2}+\frac2s\right),\\
\mathcal L[H(t-2)(t-2)]&=\frac{e^{-2s}}{s^2},
\qquad \operatorname{Re}s>0.
\end{aligned}
$$
Der zusätzliche Term $\dfrac{2e^{-2s}}s$ stellt den Schritt der Höhe $2$ dar, der die beiden Funktionen trennt. Der dem $H(0)$ zugewiesene Wert hat keinen Einfluss auf das Integral, da er die Funktion nur an einem Punkt verändert.

::grafico{linee="0,0 2,0;2,0 5,3;2,2 5,5" segmenti="2,0,2,2" punti="2,0,pieno;2,2,vuoto" xmin=0 xmax=5.4 ymin=-0.5 ymax=5.7 nomi="t,y" titolo="Nach $t=2$ liegt die abgeschnittene Rampe $H(t-2)t$ zwei Einheiten über der verzögerten Rampe $H(t-2)(t-2)$. Die gestrichelte Strecke zeigt die Sprunghöhe der ersten Rampe."}
:::

::::teorema{#segnali-periodici titolo="Laplace-Transformierte eines periodischen Signals"}
$f$ sei lokal integriert und periodisch mit Periode $T>0$. Für $\operatorname{Re}s>0$ gilt
$$
\mathcal L[f](s)=\frac{\displaystyle\int_0^T e^{-st}f(t)\,dt}{1-e^{-sT}}.
$$
Das Integral im Zähler beschreibt das Signal über eine Periode. Der Nenner ist für die Wiederholung dieses Zeitraums im Laufe der Zeit verantwortlich.

:::dimostrazione
Das Integral über die Intervalle $[kT,(k+1)T]$ teilen. Auf dem Intervall indexiert durch $k$ Satz $t=kT+u$, mit $0\le u\le T$. Durch Periodizität $f(kT+u)=f(u)$ und die exponentiellen Gewichtsfaktoren als $e^{-skT}$ mal $e^{-su}$. Somit ist jedes Integral das erste, multipliziert mit $e^{-skT}$. Die Summe der Beträge der Integrale wird durch eine geometrische Reihe mit einem Verhältnis von $e^{-(\operatorname{Re}s)T}$ mal dem Integral des Betrags über die erste Periode beschränkt. Wir können daher die Beiträge mit Hilfe der geometrischen Reihen Formel.
:::
::::

:::esempio{titolo="Unterschiedliche Perioden- und Einschaltdauer"}
Für ein Signal von Periode $3$, das den Wert $2$ nur während der ersten Einheit jeder Periode nimmt und ansonsten ausgeschaltet ist, beträgt der Zähler $\dfrac{2(1-e^{-s})}{s}$. Der Nenner ist $1-e^{-3s}$, weil das Signal bei mal $0,3,6,\ldots$ einschaltet. Bei kleinen positiven $s>0$ nähert sich das Produkt $sF(s)$ $\dfrac23$, dem Durchschnitt über eine Periode. Das Signal springt weiter zwischen Null und Zwei. Die Zahl $\dfrac23$ gibt den Zeitdurchschnitt an, während das Signal selbst keinen Endwert hat.
:::

:::esempio{titolo="Eine nach zwei Einheiten unterbrochene Rampe"}
$f$ sei bis zur Zeit $1$, gleich $t-1$ zwischen den Zeiten $1$ und $3$, und nach der Zeit $3$ wieder Null. Die erste Rampe beginnt bei $1$ und wächst weiter, bis eine zweite Term sie absagt. Für $t>3$ wird die Rampe durch $(t-3)+2$ gegeben. Die Stornierung erfordert daher eine Rampe und einen Schritt, der bei $3$ zusammen eingeschaltet ist. Das ergibt sich
$$
f(t)=H(t-1)(t-1)-H(t-3)\bigl((t-3)+2\bigr)
$$
und für $\operatorname{Re}s>0$,
$$
F(s)=\frac{e^{-s}}{s^2}
-e^{-3s}\left(\frac1{s^2}+\frac2s\right).
$$
Das Signal hat der Träger beschränkt, so dass das Integral für jeden Komplex $s$ konvergiert. Der Punkt $s=0$ muss anhand des Integral bewertet werden, da die gesonderten Terme negative Befugnisse von $s$ enthalten. Bei einem Stückgewicht wird die Fläche des Grunddreiecks zwei und die Höhe zwei, die $2$ wert ist, integriert. Dies ist auch der Grenzwert der kombinierten Formel als $s$ neigt zu Null, da das Gewicht gleichmäßig auf eins auf dem Intervall, wo das Signal aktiv ist konvergiert.
:::

## Faltung und Rücktransformation

::::teorema{#convoluzione-laplace titolo="Kausale Faltung"}
Für lokal integrierte Funktionen exponentieller Ordnung,
$$
(f*g)(t)=\int_0^t f(t-u)g(u)\,du,\qquad
\mathcal L[f*g](s)=F(s)G(s)
$$
auf einer gemeinsamen Halbebene der Konvergenz. Die Faltung ist fast überall definiert und endlich. Fubini's Theorem ermöglicht den Austausch der beiden Integrals. für $a\ne b$,
$$
\mathcal L^{-1}\left[\frac1{(s+a)(s+b)}\right]
=\frac{e^{-at}-e^{-bt}}{b-a}.
$$
Das gleiche Ergebnis ergibt sich aus Partialbrüche. Die Umkehrung von $\dfrac1{(s+a)^m}$ ist $\dfrac{t^{m-1}}{(m-1)!}e^{-at}$. In einer partiellen Fraktionszersetzung kann ein Pol der Ordnung $m$ auch mit niedrigeren Potenzen desselben Nenners beitragen.

:::dimostrazione
Ändern Sie die Integrationsregion von der Dreiecksregion $0\le u\le t$ zum Quadranten in den unabhängigen Variablen $u$ und $v=t-u$. Wenn $\sigma=\operatorname{Re}s$ in einer gemeinsamen Halbebene der Konvergenz liegt, erhalten wir
$$
\begin{aligned}
\int_0^\infty\int_0^t e^{-\sigma t}|f(t-u)|\,|g(u)|\,du\,dt
&=\int_0^\infty\int_0^\infty e^{-\sigma(v+u)}|f(v)|\,|g(u)|\,dv\,du\\
&=\left(\int_0^\infty e^{-\sigma v}|f(v)|\,dv\right)
\left(\int_0^\infty e^{-\sigma u}|g(u)|\,du\right)\\
&<\infty.
\end{aligned}
$$
Der lineare Wechsel ist in Betrag eins entscheidend. Die Endlichkeit des Produkts folgt der absoluten Konvergenz der beiden Faktoren, so dass für Fubini die Faltung fast überall existiert und die komplexe Berechnung getrennt werden kann. Folgende
$$
\begin{aligned}
\mathcal L[f*g](s)
&=\int_0^\infty\int_0^\infty e^{-s(v+u)}f(v)g(u)\,dv\,du\\
&=F(s)G(s).
\end{aligned}
$$
:::
::::

:::teorema{#inversione-laplace titolo="Eindeutigkeit und Umkehrformel"}
Für exponentielle lokal integrierte Funktionen bedeutet die Gleichheit der auf einem Halbplaner umgewandelten Personen fast überall Gleichheit der Funktionen; wenn sie stetig sind, dann gilt die Gleichheit in jedem Punkt. Für ausreichende Daten mit Regularität und Wachstum, z. B. Funktionen $C^1$ auf exponentiellem Gebiet mit ähnlicher Kontrolle der Ableitung auf den Abschnitten, verwendet die Umkehrung von Bromwich
$$
f(t)=\lim_{R\to\infty}\frac1{2\pi i}\int_{\gamma-iR}^{\gamma+iR}e^{st}F(s)\,ds
$$
für $t>0$ an Stetigkeitspunkten, wobei $\gamma$ in der Halbebene der Konvergenz gewählt wurden. Für die richtigen rationalen Funktionen in den Übungen geben Partialbrüche und eine Transformationstabelle die inverse Transformation direkt.
:::

:::esempio{titolo="Integrationsgebiet und mehrfache Pole"}
Um zu sehen, warum die Transformation einer Faltung ein Produkt ist, bezeichnen Sie die innere Zeitvariable durch $u$ und setzen Sie $v=t-u$. Die Region $0\le u\le t$ wird zum ersten Quadranten im Jahr $(u,v)$. In einer Halbebene, in der beide Integrale absolut konvergieren, ist das Integral des Betrags über den Quadranten das Produkt der absoluten Integralen $e^{-su}g(u)$ und $e^{-sv}f(v)$. Fubini's Satz erlaubt uns dann, die Variablen zu trennen. Bei festgelegter Zeit $t$ verwendet das ursprüngliche Integral nur Paare mit $u+v=t$.

::grafico{nomi="u,v" xmin=0 xmax=4.6 ymin=0 ymax=4.1 uguale=1 poligoni="0,0 3,0 0,3" linee="0,3 3,0" etichette="1.8,1.52,u+v=3" punti="3,0,pieno;0,3,pieno" titolo="Das farbige Dreieck umfasst alle Paare mit $u,v\ge0$ und $u+v\le3$. Zum Zeitpunkt $t=3$ tragen nur die Paare auf der Strecke $u+v=3$ bei."}
:::

:::esempio{titolo="Faltung zweier gleicher Exponentialfunktionen"}
Für $f=g=e^{-t}$ ist das Produkt $e^{-(t-u)}e^{-u}$ konstant gegenüber $u$ und entspricht $e^{-t}$. Das Integral über $[0,t]$ ist daher $te^{-t}$. Im Laplace-Bereich sind die Transformationen identisch, und ihr Produkt hat einen Doppelpol bei $-1$. Für verschiedene Pole trennen sich die beiden Exponentiale teilweise. Bei einem Doppelpol entsteht der Faktor $t$ direkt aus dem Faltungsintegrale.

::grafico{f="x*exp(-x);exp(-x)-exp(-2*x)" xmin=0 xmax=6 ymin=0 ymax=0.47 nomi="t,y" punti="1,0.367879,pieno" legenda="te^{-t};e^{-t}-e^{-2t}" titolo="Bei zwei verschiedenen Polen in $-1$ und $-2$ ergibt sich $e^{-t}-e^{-2t}$. Bei einem Doppelpol in $-1$ erhält man $te^{-t}$ mit Maximum bei $t=1$."}
:::

:::osservazione
Um die Inversionslinie zu wählen, starten Sie mit der Halbebene, auf der das Laplace Integral gültig ist. Wenn $s=\gamma+i\omega$, dann $F(\gamma+i\omega)$ ist die Fourier-Transformation von $e^{-\gamma t}f(t)$ verlängert um Null für $t<0$, mit der Konvention mit Kern $e^{-i\omega t}$. Inversion gegenüber $\omega$ erholt das gedämpfte Signal. Der Faktor $e^{\gamma t}$ in der Bromwich Formel stellt das ursprüngliche Signal wieder her. Eindeutigkeit der Fourier-Transformation für das gedämpfte Signal impliziert Eindeutigkeit für die Laplace-Transformation.

::grafico{nomi="σ,ω" uguale=1 xmin=-3 xmax=3 ymin=-2.7 ymax=2.7 punti="-1,0,pieno;0,1,pieno;0,-1,pieno" vettori="1,-2.3,1,2.3,γ=1" titolo="Für $F(s)=\dfrac1{(s+1)(s^2+1)}$ ist $\operatorname{Re}s=1$ eine mögliche Integrationsgerade der Rücktransformation. Sie liegt rechts der Pole $-1$ und $\pm i$."}
:::

:::esempio{titolo="Rücktransformation eines Quotienten mit doppeltem Pol mithilfe von Residuen"}
Sowohl $F(s)=\dfrac{1}{(s+1)^2(s+2)}$. Für $t>0$ wählen Sie die vertikale Linie $\operatorname{Re}s=0$ und schließen Sie die Kontur links mit einem Halbkreis von Radius $R$ zentriert auf Null. Entlang des Bogens ist der Betrag von $e^{st}$ höchstens eins. Bei großen $R$ wird die rationale Funktion durch eine konstante Zeit $R^{-3}$ beschränkt, während die Bogenlänge $\pi R$ beträgt. Der arc integrale neigt daher zu Null. In der Grenzwert wird das Integral entlang der Linie durch die Residuen an den beiden geschlossenen Polen bestimmt.
$$
\begin{aligned}
\operatorname{Res}_{s=-2}\frac{e^{st}}{(s+1)^2(s+2)}
&=e^{-2t},\\
\operatorname{Res}_{s=-1}\frac{e^{st}}{(s+1)^2(s+2)}
&=\left.\frac d{ds}\frac{e^{st}}{s+2}\right|_{s=-1}
=(t-1)e^{-t}.
\end{aligned}
$$
Die Summe ist $(t-1)e^{-t}+e^{-2t}$. Der einfache Pol trägt einen exponentiellen bei. Am Doppelpol wirkt die Ableitung sowohl auf $e^{st}$ als auch auf den verbleibenden Nennerfaktor, was den zusätzlichen Term $te^{-t}$ ergibt. Man kann das Ergebnis überprüfen, indem man die Transformationen der drei Terme über einen gemeinsamen Nenner hinzufügt. Die auf dem Bogen gebundene Funktion benutzte sowohl den Zerfall der rationalen Funktion als auch das Vorzeichen $\operatorname{Re}s$ entlang der Kontur.
:::

:::esempio{titolo="Faltung einer verzögerten Rampe mit einer Exponentialfunktion"}
$f(t)=H(t-1)(t-1)$ und $g(t)=e^{-t}$. Im Faltungsintegrale ist der Faktor $f(t-u)$ nur dann aktiv, wenn $t-u>1$ aktiv ist. Für $t\le1$ verschwindet der ganze Integrand. Für $t>1$ reduziert sich das Intervall auf $0\le u\le t-1$. Einstellung $v=t-1$ gibt
$$
\begin{aligned}
(f*g)(t)
&=\int_0^v (v-u)e^{-u}\,du\\
&=v(1-e^{-v})-\bigl(1-(v+1)e^{-v}\bigr)\\
&=v-1+e^{-v}.
\end{aligned}
$$
Um den zweiten Term in der Zwischenlinie zu erhalten, integrieren Sie $u e^{-u}$ durch Teile mit dem Stammfunktionn $-e^{-u}$. Im Laplace-Bereich wird dieselbe Berechnung $F(s)G(s)=\dfrac{e^{-s}}{s^2(s+1)}$. Der rationale Faktor hat die partielle Fraktionszersetzung
$$
\frac1{s^2(s+1)}=\frac1{s^2}-\frac1s+\frac1{s+1}.
$$
Die Tabelle gibt die unauffällige Antwort $t-1+e^{-t}$. Der Faktor $e^{-s}$ schaltet die Funktion bei $1$ ein und ersetzt $t$ durch $t-1$, wodurch der direkt erhaltene Ausdruck wieder hergestellt wird. Zur Einschaltzeit sind sowohl der Wert als auch der rechte Ableitung Null. Die Verzögerung in der Faltung ist bereits an den Grenzwerten der Integration sichtbar.
:::

## Anfangswertprobleme und Anregungen

:::esempio{#cauchy-laplace titolo="Differentialgleichung zweiter Ordnung"}
Für $y''+y=1$, $y(0)=0$ und $y'(0)=0$ erhalten wir
$$
(s^2+1)Y(s)=\frac1s,\qquad
Y(s)=\frac1{s(s^2+1)}=\frac1s-\frac{s}{s^2+1}.
$$
Also gilt $y(t)=1-\cos t$. Es tritt $y''+y=1$ und die beiden Anfangsdaten. Ein verzögerter Kraftschub führt einen Faktor $e^{-\tau s}$ ein; nach der Antitransformation wird die Verzögerung auf den Kausalzusammenhang angewandt.
:::

:::esempio{titolo="Antwort auf einen verzögerten Sprung bei einem Anfangswert ungleich null"}
Sowohl $y'+2y=H(t-1)$ mit $y(0)=1$. Die Transformation der linken Seite ist $(s+2)Y(s)-1$. Von
$$
Y(s)=\frac1{s+2}+\frac{e^{-s}}{s(s+2)}
$$
Wir können die freien und erzwungenen Antworten identifizieren. Um die zweite Term zu invertieren, zerlegen $\dfrac1{s(s+2)}=\dfrac12\left(\dfrac1s-\dfrac1{s+2}\right)$ und verzögern das Ergebnis. Wir erhalten
$$
y(t)=e^{-2t}+\frac12 H(t-1)\bigl(1-e^{-2(t-1)}\bigr).
$$
Bevor der Schritt angewendet wird, ist nur die freie Antwort vorhanden. Bei $t=1$ verschwindet der erzwungene Term und die Lösung bleibt stetig. Die Lösung erfüllt die Gleichung für $t\ne1$. Sein Rechtshänder-Ableitung übersteigt sein Linkshänder-Ableitung um eins, in Übereinstimmung mit dem Sprung in der forcing Term. Zu großen Zeiten zerfällt das vorübergehende, so dass der Wert $\dfrac12$.

::grafico{f="exp(-2*x)+0.5*(1-exp(-2*(0.5*(x-1+abs(x-1)))));exp(-2*x)" xmin=0 xmax=5 ymin=0 ymax=1.15 nomi="t,y" segmenti="1,0,1,0.135335" punti="1,0.135335,pieno" asintoti="y=0.5" legenda="y(t);e^{-2t}" titolo="Bei $t=1$ ändert die Sprungfunktion die Steigung der Lösung, ohne dass der Funktionswert springt. Gestrichelt ist nur die freie Antwort dargestellt."}
:::

:::esempio{titolo="Ein Anfangswertproblem mit exponentieller Anregung"}
Betrachten Sie $y''+3y'+2y=e^{-3t}$ mit $y(0)=1$ und $y'(0)=-1$. Mit $Y$ wird die Transformation von $y$, der Term $y''$ produziert $s^2Y-s+1$ und der Term $3y'$ produziert $3sY-3$. Daher
$$
(s^2+3s+2)Y(s)=s+2+\frac1{s+3}.
$$
Faktor der Nenner als $(s+1)(s+2)$. Der Beitrag der Anfangsbedingungen reduziert sich auf $\dfrac1{s+1}$, da der Zählerfaktor $s+2$ abgesagt wird. Die forcing Term behält beide Faktoren des Operators und führt den zusätzlichen Faktor $s+3$. Partialbrüche geben
$$
\begin{aligned}
Y(s)
&=\frac1{s+1}+\frac1{(s+1)(s+2)(s+3)}\\
&=\frac{3}{2(s+1)}-\frac1{s+2}+\frac1{2(s+3)}.
\end{aligned}
$$
Daher gilt $y(t)=\dfrac32e^{-t}-e^{-2t}+\dfrac12e^{-3t}$. Die ersten beiden Exponentiale lösen die homogene Gleichung. Auf der dritten exponentiellen vervielfacht der Operator den Koeffizienten um $(-3)^2+3(-3)+2=2$, was genau $e^{-3t}$ ergibt. Die Koeffizienten sind eins. Die Koeffizienten multipliziert mit ihren jeweiligen Exponenten Summe minus eins. Diese beiden Kontrollen erholen die Anfangsbedingungen direkt, ohne die algebraische Gleichung für $Y$ zurück.
:::

## Anfangs- und Endwerte

:::osservazione{#valori-limite titolo="Voraussetzungen des Anfangs- und Endwertsatzes"}
Für eine ununterbrochene Funktion rechts in der Herkunft, exponentiell, ist $\lim_{s\to+\infty}sF(s)=f(0^+)$. Das Endergebnis, im rationalen Fall gerade mit der üblichen Anti-Verwandlung für $t>0$, erfordert, dass alle Pole von $sF(s)$ haben einen wirklichen sehr negativen Anteil; dann $\lim_{t\to\infty}f(t)=\lim_{s\to0^+}sF(s)$.

Für $F(s)=\dfrac1{s+2}$ ist der Endwert Null, in Übereinstimmung mit $e^{-2t}$. Für $F(s)=\dfrac1{s^2+1}$ hat das Produkt $sF(s)$ Pole auf der imaginären Achse, so dass das Kriterium nicht gilt. Die Funktion $\sin t$ hat keinen Endwert, obwohl die algebraische Grenzwert bei Null existiert.
:::

:::esempio{titolo="Stabilität vor der Berechnung des Endwerts überprüfen"}
Für $F(s)=\dfrac1{s(s+2)}$ stellt der Pol am Ursprung den konstanten Grad der Reaktion dar. Die Multiplikation um $s$ lässt nur den Pol bei $-2$, also gilt das Endwertkriterium und gibt $\dfrac12$ an. Die inverse Transformation $\dfrac12(1-e^{-2t})$ bestätigt das Ergebnis. Für $F(s)=\dfrac1{s(s-2)}$ hingegen hat das Produkt $sF(s)$ einen positiven Pol bei $2$. Die Funktion $\dfrac12(e^{2t}-1)$ wächst ohne Schranke, obwohl formal $s=0$ in der rationalen Formel den endlichen Wert $-\dfrac12$ ergibt.

::grafico{f="0.5*(1-exp(-2*x));sin(x)" xmin=0 xmax=9 ymin=-1.2 ymax=1.2 nomi="t,y" asintoti="y=0.5" legenda="\dfrac12(1-e^{-2t});\sin t" titolo="Die Antwort $\dfrac12(1-e^{-2t})$ konvergiert gegen $\dfrac12$. Die Funktion $\sin t$ schwingt weiter und hat keinen Endwert."}
:::

:::osservazione
Das Anfangstheorem kann als eine Gewichtskonzentration nahe der Quelle gelesen werden. Für $s>0$ hat Funktion $s e^{-st}$ ein auf der Halbachse. Für alle $\varepsilon>0$, das Integral dieses Gewichts ab $\varepsilon$ und danach ist $e^{-s\varepsilon}$, die auf Null neigt. Um von dieser Beobachtung auf $sF(s)$ zu gelangen, wird $f(0^+)$ durch Einbettung entfernt. Auf dem Bereich $[0,\varepsilon]$ ist der Unterschied gleichmäßig klein für die rechte Stetigkeit. Auf dem Rest wird exponentielles Wachstum von $f$ durch das Gewicht für $s$ groß dominiert, während das Integral auf einem kompakten Bereich weit vom Ursprung für gleichmäßiges Gewichtwachstum auf Null neigt. Der Restbeitrag liegt somit bei Null.
:::

:::osservazione
Für eine richtige rationale Transformation kann der Endwertsatz durch Zerlegen von $F$ in Partialbrüche verstanden werden. Wenn $sF$ nur in der offenen linken Halbebene Pole hat, kann $F$ höchstens einen zusätzlichen einfachen Pol am Ursprung haben. Die inversen Transformationen der Terme aus anderen Polen sind zerfallende Exponentiale, multipliziert mit Polynomen für wiederholte Pole. Alle diese Terme verrotten auf Null. Der Term von einem einfachen Pol am Ursprung hat die Form $\dfrac As$ und entspricht einer Konstante $A$. Die Multiplikation um $s$ und die Nullgrenze ergibt genau diesen Koeffizienten. Für einen Pol auf der imaginären Achse abseits des Ursprungs können sinusförmige Terme auf unbestimmte Zeit bestehen bleiben.
:::

:::esempio{titolo="Verbleibende Pole und Endwert"}
Betrachten Sie die rationale Funktion
$$
F(s)=\frac{s-2}{s(s-2)(s+1)} .
$$
Der Faktor $s-2$ tritt sowohl im Zähler als auch im Nenner auf. Bei $2$ hat der Quotient eine hebbare Singularität, so dass das Endwertkriterium auf die vereinfachte Funktion angewendet werden muss. Das ergibt $sF(s)=\dfrac1{s+1}$, mit einem einzigen Pol bei $-1$. Der Endwert ist also einer. Die Zersetzung $\dfrac1{s(s+1)}=\dfrac1s-\dfrac1{s+1}$ gibt die inverse Transformation $1-e^{-t}$, die tatsächlich zu einem tendiert.

Wenn der Zähler $1$ und der Nenner $s(s-2)(s+1)$ wäre, gäbe es einen echten Pol bei $2$. Der Koeffizient der Fraktion $\dfrac1{s-2}$ wäre $\dfrac16$, die durch Multiplikation mit $s-2$ und Bewertung bei $2$ erhalten würde. Damit würde der wachsende Term $\dfrac16e^{2t}$ eingeführt. Die anderen Terme sind eine konstante und ein zerfallendes exponentielles, so dass sie dieses Wachstum nicht absagen können.
:::
