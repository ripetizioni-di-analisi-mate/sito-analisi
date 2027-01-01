---
titolo: "Zahlen, Mengen und Algebra"
sommario: "Reelle Zahlen, Prozentsätze, Mengen, Formeln, Gleichungen, Ungleichungen und Systeme."
---

## Reelle Zahlen, Ordnung und Rechenoperationen

:::definizione{#numeri-reali titolo="Zahlen auf der orientierten Zahlengeraden"}
Die Punkte der Zahlengeraden stellen die **reellen Zahlen** dar. Die Null ist der Ursprung und nach rechts werden die Zahlen größer. Die Schreibweise $a<b$ bedeutet, dass $a$ links von $b$ liegt. Zwei negative Zahlen ordnet man nach demselben Prinzip. Zum Beispiel gilt $-9<-4$, weil $-9$ weiter links liegt.

Ein **Interval** enthält alle Zahlen zwischen zwei Endpunkten. Das Intervall $[a,b)$ enthält $a$ und schließt $b$ aus, also entspricht $x\in[a,b)$ $a\le x<b$. Ein unendlicher Endpunkt nimmt immer eine runde Klammer.
:::

:::osservazione{titolo="Rechnen mit Vorzeichen"}
Eine negative Zahl hinzuzufügen, bewegt einen Punkt nach links. $b$ zu subtrahieren entspricht der Hinzufügung seines gegenüberliegenden $-b$. Zum Beispiel, $2-(-5)=2+5=7$. Wenn zwei ungleich Nullzahlen multipliziert oder geteilt werden, ist das Ergebnis positiv, wenn die Zeichen übereinstimmen und negativ, wenn sie entgegengesetzt sind. Wenn ein Faktor Null ist, ist das Produkt Null. Im Quotient muss der Trenner von Null abweichen.

In $-3^2+10$ hat die Exponentiation Vorrang vor dem Minuszeichen, so dass das Ergebnis $-9+10=1$ ist. In $(-3)^2+10$ ist die Basis $-3$, so dass das Ergebnis $19$ ist.
:::

:::definizione{titolo="Brüche und Vergleiche"}
Der Bruch $\dfrac{a}{b}$ ist der Quotient von $a$ und $b$, mit $b\ne 0$. Multiplikation von Zähler und Nenner mit derselben Zahl ungleich Null bewahrt den Quotient. Dies erlaubt uns, einen gemeinsamen Nenner zu verwenden, um Brüche hinzuzufügen oder zu vergleichen.

Wenn $b$ und $d$ positiv sind, ist der Vergleich $\dfrac{a}{b}$ und $\dfrac{c}{d}$ gleichbedeutend mit dem Vergleich $ad$ und $bc$, weil die Multiplikation beider Zahlen mit $bd>0$ ihre Ordnung bewahrt. Wenn die Nenner negativ sein können, hilft es, ein Minuszeichen zuerst zum Zähler zu bewegen.

Die Aufteilung nach $\dfrac{c}{d}\ne 0$ entspricht der Multiplikation mit dem Gegenwert $\dfrac{d}{c}$. Die Berechnung $\dfrac{5}{6}\div\dfrac{10}{9}$ ergibt daher $\dfrac{5}{6}\cdot\dfrac{9}{10}=\dfrac34$.
:::

:::esempio{titolo="Negative Brüche ordnen"}
Zum Vergleich $-\dfrac{7}{12}$ und $-\dfrac{3}{5}$ verwenden Sie den gemeinsamen Nenner $60$. Die beiden Brüche werden $-\dfrac{35}{60}$ und $-\dfrac{36}{60}$. Da $-35>-36$ ist die größere Zahl $-\dfrac{7}{12}$.
:::

:::definizione{titolo="Betrag und Abstand"}
Der **absolute Wert** $|x|$ ist der Abstand von $x$ von Null. Es gilt $|x|=x$ für $x\ge 0$ und $|x|=-x$ für $x<0$. Der Abstand zwischen den Punkten $x$ und $a$ beträgt $|x-a|$, also $|4-(-2)|=6$.

Zum Beispiel beschreibt $|x+1|\le 3$ die Punkte, die zu $3$ von $-1$ liegen. Die Endpunkte sind $-1-3=-4$ und $-1+3=2$, beide eingeschlossen. Auf dem Graphen von $y=|x+1|$, die gleiche Bedingung wählt Höhen unterhalb oder auf der Linie $y=3$.

::grafico{f="abs(x+1);3" xmin=-6 xmax=4 ymin=-1 ymax=6 punti="-4,3;2,3" titolo="An den Stellen −4 und 2 beträgt der Abstand von −1 jeweils 3"}
:::

## Verhältnisse, Prozentsätze und Einheiten

:::definizione{#rapporti-percentuali titolo="Verhältnis, Proportion und Grundwert"}
Ein **Verhältnis** bringt zwei Mengen miteinander in Verbindung. Wenn Konzentrat und Wasser im Verhältnis $2:7$ sind, entsprechen $2$ Teile des Konzentrats $7$ Teile des Wassers. Es gibt insgesamt $9$ Teile, so dass Konzentrat $\dfrac29$ der Mischung ausmacht. Das Verhältnis von Konzentrat zu Wasser beträgt $\dfrac27$.

In einem **Verhältnis** sind zwei Verhältnisse gleich. Wenn $4$ identische Notebooks $7\,\mathrm{EUR}$ kosten, ist der Stückpreis $\dfrac74\,\mathrm{EUR}$. Mit dem gleichen Preis pro Einheit kostet $10$ Hefte $10\cdot\dfrac74=17{,}50\,\mathrm{EUR}$. Der Gesamtpreis ist proportional zur Anzahl der Notebooks, da die Kosten pro Artikel konstant bleiben.
:::

:::definizione{titolo="Prozentsatz und relative Änderung"}
Ein Prozentsatz von $p\,\%$ eines Referenzwerts $B$ beträgt $\dfrac{p}{100}B$. Ist der Referenzwert der ursprüngliche Preis, so wird er durch eine Erhöhung um $p\,\%$ um $1+\dfrac{p}{100}$ multipliziert. Eine Abnahme von $p\,\%$, mit $0\le p\le 100$, nutzt den Faktor $1-\dfrac{p}{100}$.

Um den Referenzwert vom Endwert zurückzugewinnen, teilen Sie sich durch den Faktor, sofern er nicht Null ist. Wenn ein Anfangswert $B>0$ auf einen Endwert $F$ wechselt, beträgt seine relative Änderung $\dfrac{F-B}{B}$. Das Zeichen zeigt an, ob der Wert erhöht oder verringert wurde.
:::

:::esempio{titolo="Aufeinanderfolgende Änderungen"}
Ein Preis von $80\,\mathrm{EUR}$ steigt um $25\,\%$, also wird es $80\cdot 1{,}25=100\,\mathrm{EUR}$. Eine anschließende $20\,\%$ Reduktion beträgt $20\,\mathrm{EUR}$, da der Referenzwert jetzt $100\,\mathrm{EUR}$ ist. Der Preis kehrt daher auf $80\,\mathrm{EUR}$ zurück. Die beiden Schritte sind in das Produkt der Faktoren $1{,}25\cdot 0{,}8=1$ zusammengefasst.
:::

:::osservazione{titolo="Prozentsätze und Prozentpunkte"}
Steigt ein Anteil von $30\,\%$ auf $36\,\%$, beträgt die Differenzmenge $6$ **Prozentpunkte**. Der relative Anstieg des Anteils ist $\dfrac{36-30}{30}=\dfrac15=20\,\%$. Die zweite Berechnung verwendet den ursprünglichen Anteil als Referenzwert.
:::

:::definizione{titolo="Umrechnung von Einheiten"}
Der Längenumwandlungsfaktor ist für Flächen quadriert und für Volumen würfelt. Da $1\,\mathrm{m}=100\,\mathrm{cm}$, zum Beispiel,
$$
\begin{aligned}
1\,\mathrm{m}^2 &= 10\,000\,\mathrm{cm}^2,\\[6pt]
1\,\mathrm{m}^3 &= 1\,000\,000\,\mathrm{cm}^3.
\end{aligned}
$$

Mit zusammengesetzten Einheiten, behandeln Sie den Zähler und Nenner separat. Da $1\,\mathrm{km}=1\,000\,\mathrm{m}$ und $1\,\mathrm{h}=3\,600\,\mathrm{s}$ erreicht man $54\,\mathrm{km/h}=\dfrac{54\cdot 1\,000}{3\,600}\,\mathrm{m/s}=15\,\mathrm{m/s}$.
:::

## Mengen und Diagramme

:::definizione{#insiemi titolo="Element- und Teilmengenbeziehung"}
Eine **Menge** ist eine Zusammenfassung von Elementen. Die Notation $x\in A$ besagt, dass $x$ ein Element von $A$ ist. Wir schreiben $A\subseteq B$, wenn jedes Element von $A$ auch zu $B$ gehört. Inklusion bezieht sich auf zwei Sätze, also spielen eine Zahl und die Reihe, die genau diese Zahl enthalten, verschiedene Rollen. Wenn $A=\{1,4\}$, dann $1\in A$ und $\{1\}\subseteq A$.

Die leere Menge $\varnothing$ ist eine Teilmenge von jedem Menge. Wenn jede der beiden Sätze eine Teilmenge des anderen ist, haben sie die gleichen Elemente und sind daher gleich.
:::

:::definizione{titolo="Vereinigung, Schnittmenge und Komplement"}
Die **Vereinigung** $A\cup B$ enthält die Elemente, die zu mindestens einer der beiden Gruppen gehören. Der **Intersektion** $A\cap B$ enthält diejenigen, die zu beiden gehören. Das Gegenereignis zu $A$ relativ zu einem Universal-Set $U\supseteq A$ ist $A^c=U\setminus A$ und besteht aus den Elementen von $U$ außerhalb $A$.

Für ein endliches Universum können wir über vier voneinander getrennte Regionen zählen. Jedes Element ist nur in $A$, in $B$ nur, in beiden oder in beiden. Da $\lvert A\rvert+\lvert B\rvert$ die Kreuzung zweimal zählt, beträgt die Anzahl der Elemente in der Gewerkschaft $\lvert A\rvert+\lvert B\rvert-\lvert A\cap B\rvert$.
:::

:::esempio{titolo="Von der Aufzählung zum Diagramm"}
Sia $U=\{1,2,3,4,5,6,7,8\}$, $A=\{1,3,4,8\}$ und $B=\{3,5,8\}$. Wir haben $A\cap B=\{3,8\}$, weil $3$ und $8$ geteilte Elemente sind. Die Vereinigung hat $4+3-2=5$ Elemente. Die Elemente außerhalb der Vereinigung sind daher $2$, $6$ und $7$.

::venn{tipo="due" nomi="A,B" ambiente="U" universo=1 zone="ab" elementi="a:1,4;ab:3,8;b:5;u:2,6,7" titolo="Die Elemente 3 und 8 liegen in der Schnittmenge von A und B"}
:::

:::definizione{titolo="Kartesisches Produkt"}
Das **Cartesian Produkt** $A\times B$ besteht aus den bestellten Paaren $(a,b)$ mit $a\in A$ und $b\in B$. Jedes Element von $A$ kann mit jedem Element von $B$ gekoppelt werden, also für endliche Sätze $\lvert A\times B\rvert=\lvert A\rvert\,\lvert B\rvert$.

Zum Beispiel, wenn $A=\{p,q\}$ und $B=\{1,2\}$, dann $A\times B=\{(p,1),(p,2),(q,1),(q,2)\}$. In $B\times A$ ist der erste Eintrag jedes Paares eine Zahl. Die Reihenfolge des Paares zeichnet die Rolle jeder Wahl auf.
:::

:::osservazione{titolo="Komplemente von Vereinigung und Schnittmenge"}
Ein Element von $U$ ist weg von der Verbindung, wenn es aus beiden Sätzen heraus ist. Also gilt $(A\cup B)^c=A^c\cap B^c$. Ein Element von $U$ ist außerhalb der Schnittlinie, wenn es aus mindestens einem der beiden, von denen $(A\cap B)^c=A^c\cup B^c$.
:::

## Polynome und Faktorisierungen

:::definizione{#polinomi titolo="Gleichartige Terme und Rechenoperationen"}
Ein Polynom in $x$ ist eine Endsumme von $ax^n$, mit realen Koeffizienten $a$ und ganzen Exponenten $n\ge 0$. Die Koeffizienten von Termen mit gleicher Potenz lassen sich addieren. Zum Beispiel, $3x^2-5x+2x^2=5x^2-5x$.

Um zwei Polynome zu multiplizieren, paart das Verteilungsgesetz jede Bezeichnung des ersten mit jeder Bezeichnung des zweiten. Zum Beispiel, $(x-6)(x+2)=x^2+2x-6x-12=x^2-4x-12$. Die Querbegriffe bestimmen den Koeffizienten von $x$.
:::

:::definizione{titolo="Identitäten und Ausklammern eines gemeinsamen Faktors"}
Das Verteilungsgesetz erlaubt sowohl Expansion als auch Faktorisierung. $12x^3-8x^2=4x^2(3x-2)$, weil $4x^2$ zum Beispiel beide Begriffe teilt.

Die nützlichsten Identitäten sind
$$
\begin{aligned}
(a+b)^2 &= a^2+2ab+b^2,\\[6pt]
(a-b)^2 &= a^2-2ab+b^2,\\[6pt]
(a-b)(a+b) &= a^2-b^2.
\end{aligned}
$$
Die erste und die zweite folgen, indem sie zwei gleich große Binome multiplizieren. Im dritten werden die Querwörter aufgehoben, so dass ein Unterschied in Quadraten auch in $25x^2-9=(5x-3)(5x+3)$ erkannt wird.
:::

:::esempio{titolo="Ein normiertes Trinom faktorisieren"}
Angenommen, wir wollen Faktor $x^2-x-20$. Um es als $(x+r)(x+s)$ zu schreiben, benötigen wir $r+s=-1$ und $rs=-20$. Die Zahlen $4$ und $-5$ erfüllen diese Bedingungen, so
$$
x^2-x-20=(x+4)(x-5).
$$
Die Faktorisierung löst die entsprechende Gleichung, weil das Produkt genau Null ist, wenn $x=-4$ oder $x=5$.
:::

:::attenzione{titolo="Definitionsbereich vor dem Vereinfachen bestimmen"}
Der Bruch $\dfrac{x^2-16}{x-4}$ ist für $x\ne 4$ definiert. Auf dieser Definitionsmenge ergibt die Aufhebung des Faktors $x-4$ $x+4$. Der ursprüngliche Ausdruck bleibt bei $x=4$ undefiniert, obwohl $x+4$ dort $8$ entspricht. Die ausgeschlossenen Werte stammen aus dem ursprünglichen Problem.
:::

:::osservazione{titolo="Teilbarkeit durch einen linearen Faktor"}
Die Aufteilung des Polynoms $P(x)$ durch $x-r$ ergibt einen Quotient $Q(x)$ und einen konstanten Rest $k$. Also gilt $P(x)=(x-r)Q(x)+k$. Die Ersetzung von $x=r$ ergibt $P(r)=k$. Folglich ist $P(x)$ durch $x-r$ genau wenn $P(r)=0$ teilbar. $P(x)=x^3-2x+1$ hat zum Beispiel den Faktor $x-1$, weil $P(1)=1-2+1=0$.
:::

## Potenzen und Wurzeln

:::definizione{#potenze-radicali titolo="Ganzzahlige Exponenten"}
Für eine positive Ganzzahl $n$ bezeichnet $a^n$ das Produkt von $n$ Faktoren gleich $a$. Für $a\ne 0$ setzen wir $a^0=1$ und $a^{-n}=\dfrac1{a^n}$. Die Basis $0$ ist mit positiven Integer-Exponenten erlaubt.

Wenn die Ausdrücke definiert sind, sind die Regeln
$$
a^m a^n=a^{m+n},\qquad
\frac{a^m}{a^n}=a^{m-n},\qquad
(a^m)^n=a^{mn}.
$$
Der Quotient erfordert $a\ne0$. Zum Beispiel, $\dfrac{2^7}{2^4}=2^{7-4}=8$. Keine entsprechende Regel fügt Exponenten hinzu, wenn die Kräfte selbst hinzugefügt werden.
:::

:::definizione{titolo="Wurzeln mit geradem und ungeradem Wurzelexponenten"}
Die Quadratwurzel $\sqrt{u}$ ist für $u\ge0$ definiert und ist die **nonnegative Zahl**, deren Quadrat $u$ ist. Daraus folgt, dass $\sqrt{x^2}=|x|$, einschließlich, wenn $x$ negativ ist. Zum Beispiel, $\sqrt{(-7)^2}=7$. Die Gleichung $x^2=49$ hat sowohl $7$ als auch $-7$ als Lösung.

Eine seltsame Wurzel akzeptiert jeden echten Radikand. Zum Beispiel $\sqrt[3]{-27}=-3$, weil $(-3)^3=-27$. $a>0$ bedeutet die rationale Leistung $a^{\frac{m}{n}}$ $\sqrt[n]{a^m}$, wobei $m$ eine ganze und $n$ eine positive Ganzzahl ist.
:::

:::esempio{titolo="Gleichartige Wurzelterme und Definitionsbereich"}
Da $72=36\cdot 2$ und $8=4\cdot 2$, hat es
$$
\sqrt{72}-2\sqrt{8}
=6\sqrt{2}-4\sqrt{2}
=2\sqrt{2}.
$$

Für den Bruch $\dfrac{1}{\sqrt{2x-6}}$ muss der Radikand nicht negativ sein und der Nenner nicht Null sein. Zusammen ergeben diese Bedingungen $2x-6>0$, also $x>3$.
:::

:::attenzione{titolo="Wurzel einer Summe"}
Für $u,v\ge 0$ entspricht das Produkt $\sqrt{u}\sqrt{v}$ $\sqrt{uv}$. Die Wurzel einer Summe folgt einer anderen Regel: mit $u=9$ und $v=16$ hat man $\sqrt{9+16}=5$, während $\sqrt9+\sqrt{16}=7$. Die Verteilung der Ware erfolgt im Verhältnis zur Summe.
:::

:::esempio{titolo="Einen Nenner rational machen"}
Von $(\sqrt{11}+3)(\sqrt{11}-3)=11-9=2$ folgt
$$
\frac{2}{\sqrt{11}+3}
=\frac{2(\sqrt{11}-3)}{(\sqrt{11}+3)(\sqrt{11}-3)}
=\sqrt{11}-3.
$$
Der Ausdruck $\sqrt{11}-3$ ist das Konjugat des Nenners. Die Vervielfachung des Zählers und des Nenners durch das Konjugat macht den neuen Nenner zu einem Unterschied von Quadraten.
:::

:::esempio{titolo="Gleichungen mit einer Quadratwurzel"}
Die Gleichung $\sqrt{u}=v$ erfordert $v\geq 0$ und $u=v^2$. Squaring gibt die zweite Bedingung, und die Quadratwurzel nimmt nichtnegative Werte an. Für $\sqrt{5-x}=x-3$ ergibt dies $x\geq 3$ und $5-x=(x-3)^2$. Letztere Bedingung entspricht $(x-1)(x-4)=0$. Nur $x=4$ erfüllt $x\geq 3$, und beide Seiten gleich $1$ dort.
:::

## Formeln und Gleichungen

:::definizione{#formule-equazioni titolo="Bedingungen für Äquivalenz"}
Eine **Gleichung** ist eine Gleichheit, die einen Unbekannten enthält. Seine Lösungen sind die Werte des Unbekannten, die die Gleichheit wahr machen. Das Hinzufügen oder Subtrahieren der gleichen Menge auf beiden Seiten bewahrt die Lösungen. Die Aufteilung nach einer Menge ist gültig, wo immer sie nicht Null ist. Wenn es von einem Parameter oder dem Unbekannten abhängt, dann beachten Sie separat den Fall, in dem es Null ist.

Für eine Gleichung $ax=b$ mit $a\ne0$ haben wir $x=\dfrac{b}{a}$. Wenn $a=0$, jede reelle Zahl erfüllt die Gleichung, wenn $b=0$, und keine erfüllt es, wenn $b\ne0$.
:::

:::esempio{titolo="Eine Formel nach einer Größe auflösen"}
Das Verhältnis $P=2(l+w)$ gibt den Umfang eines Rechtecks mit Seiten $l$ und $w$ an. Die Differenz zwischen $2$ Erträgen $\dfrac{P}{2}=l+w$ ergibt sich somit aus
$$
w=\frac{P}{2}-l.
$$
Wenn $P=42\,\mathrm{cm}$ und $l=13\,\mathrm{cm}$ erhalten wir $w=8\,\mathrm{cm}$. Im geometrischen Modell ist die Breite positiv, so dass die Daten im Allgemeinen $P>2l$ erfüllen müssen.
:::

:::esempio{titolo="Explizite Definitionsbereiche in Formeln"}
Im Modell $v=\dfrac{s}{t}$ mit $t>0$, $v$ ist die zurückgelegte Strecke $s$ geteilt durch die Zeit. Die Multiplikation um $t$ ergibt $s=vt$, die für jede zulässige Auswahl der ursprünglichen Mengen gilt. Um $t=\dfrac{s}{v}$ zu erhalten, brauchen wir auch $v\ne0$. Wenn $s=v=0$, die ursprüngliche Beziehung für alle $t>0$ hält. Die beiden Umrüstungen erfordern daher unterschiedliche Bedingungen.
:::

:::definizione{titolo="Quadratische Gleichungen"}
Eine quadratische Gleichung hat die Form $ax^2+bx+c=0$ mit $a\ne0$. Der **Diskriminierende** beträgt $\Delta=b^2-4ac$. Wenn $\Delta>0$, gibt es zwei verschiedene reelle Wurzeln. Wenn $\Delta=0$, gibt es eine wiederholte reelle Wurzel. Wenn $\Delta<0$, gibt es keine reellen Wurzeln. In den ersten beiden Fällen verwenden wir
$$
x=\frac{-b\pm\sqrt{\Delta}}{2a}.
$$

Die Formel folgt, indem die Gleichung mit $4a$ multipliziert und das Quadrat, das ergibt $(2ax+b)^2=\Delta$. Eine reelle Zahl ist nicht negativ, so dass das Zeichen $\Delta$ die drei Fälle bestimmt.
:::

:::esempio{titolo="Wahl der Lösung und Probe"}
Ein Rechteck hat Seiten $x$ und $x+5$ in Zentimetern und Fläche $36\,\mathrm{cm}^2$. Das Modell benötigt $x>0$, so dass wir unter diesem Zustand $x(x+5)=36$ lösen. Die Gleichungsfaktoren als $(x+9)(x-4)=0$. Die Wurzeln sind $-9$ und $4$, so dass die Breite $4\,\mathrm{cm}$ ist. Die andere Seite ist $9\,\mathrm{cm}$ und ihr Produkt ist $36\,\mathrm{cm}^2$.
:::

## Ungleichungen und Betrag

:::definizione{#disequazioni titolo="Ordnung und Umkehrung des Ungleichheitszeichens"}
Eine **inequality** vergleicht zwei Ausdrücke mit $<$, $\leq$, $>$ oder $\geq$. Seine Lösungen sind die Werte des Unbekannten, für die der Vergleich wahr ist. Die gleiche Menge auf beiden Seiten hinzuzufügen, bewahrt die Richtung. Auch das Multiplizieren oder Trennen durch eine positive Zahl bewahrt sie. Ein negativer Multiplikator oder Divisierer kehrt die Richtung um, weil er die Reihenfolge auf der Zahlenzeile umkehrt.

Zum Beispiel, $5-3x>11$ entspricht $-3x>6$, so dass, Division durch $-3$, befindet sich $x<-2$.
:::

:::definizione{titolo="Vorzeichen eines Produkts oder Quotienten"}
Die Nullstellen der Faktoren teilen die Zahlengerade in Intervalle. In jedem Intervall bestimmen die Vorzeichen der Faktoren das Vorzeichen des Produkts. Für einen Quotient trennen die Nullstellen des Nenners auch Intervalle und sind immer von der Lösung ausgeschlossen.

Ein Faktor $(x-a)^2$ ist beidseitig positiv von $a$ und Null bei $a$, so dass sich sein Vorzeichen nicht zwischen den beiden benachbarten Intervallen ändert. Wenn die Ungleichung die Gleichheit einschließt, dann sind die Nullstellen des Zählers anzugeben, bei dem der Nenner ungleich Null ist.
:::

:::esempio{titolo="Quadratisches Trinom"}
Die Ungleichung ist $-x^2+3x+4\ge0$. Die Quadratisch ist $-(x+1)(x-4)$, also sind ihre Nullen $x=-1$ und $x=4$. $x+1$ ist positiv und $x-4$ negativ. Das führende Minuszeichen macht die quadratische positiv. In den äußeren Intervallen haben die beiden Faktoren das gleiche Vorzeichen, so dass die quadratische ist negativ. Die Lösung ist $[-1,4]$, bei beiden Nullen enthalten.

::grafico{f="-x^2+3*x+4" xmin=-3 xmax=6 ymin=-10 ymax=8 punti="-1,0;4,0" titolo="Das Trinom ist zwischen den beiden Nullstellen einschließlich der Randpunkte nichtnegativ"}
:::

:::definizione{titolo="Gleichungen und Ungleichungen mit Beträgen"}
Für $r>0$ entspricht die Gleichung $|u|=r$ $u=r$ oder $u=-r$. Die Bedingung $|u|\le r$ entspricht $-r\le u\le r$. Die Bedingung $|u|>r$ entspricht $u<-r$ oder $u>r$. Der erste Bereich sammelt kleine Entfernungen von Null, die beiden äußeren Bereiche die großen.

Wenn $r=0$, die Ungleichung $|u|\le0$ genau hält, wenn $u=0$. Für einen negativen Schwellenwert von $r<0$ ist $|u|\le r$ unmöglich und $|u|>r$ hält sich im gesamten Gebiet. Wenn beide Seiten das Unbekannte enthalten, können wir das Problem nach dem Vorzeichen des Ausdrucks innerhalb jedes Betrags in Fälle aufteilen.
:::

:::esempio{titolo="Abstand von einem Bezugswert"}
Die Ungleichung ist $|2x-5|>3$. Im ersten Fall $2x-5<-3$, also $x<1$. Im zweiten Fall, $2x-5>3$, also $x>4$. Die Lösung ist $(-\infty,1)\cup(4,+\infty)$. Die Endpunkte entsprechen den genau dem Schwellenwert entsprechenden Abständen und werden ausgeschlossen.
:::

## Gleichungssysteme mit zwei Unbekannten

:::definizione{#sistemi titolo="Lösungen als geordnete Paare"}
Eine Lösung eines **System** ist ein geordnetes Paar $(x,y)$, das jede Gleichung erfüllt. Substitution isoliert einen Unbekannten in einer Gleichung und ersetzt seinen Ausdruck in der anderen. Elimination kombiniert die Gleichungen, um eine Unbekannte abzubrechen. Wenn beide Gleichungen in einem linearen System mit zwei Variablen Linien darstellen, sind seine Lösungen die Punkte, die von den Linien geteilt werden. Die Linien können in einem Punkt zusammentreffen, voneinander getrennt und parallel sein oder zusammenfallen.
:::

:::esempio{titolo="Eine Variable eliminieren"}
Es wird davon ausgegangen, dass
$$
\begin{cases}
3x+2y=17,\\
x-2y=3.
\end{cases}
$$
Hinzufügen der beiden Gleichungen ergibt $4x=20$, also $x=5$. Die zweite Gleichung ergibt $5-2y=3$, also $y=1$. In der ersten, $3\cdot 5+2\cdot 1=17$, bestätigt, dass $(5,1)$ erfüllt beide Gleichungen.
:::

:::osservazione{titolo="Parallele und identische Geraden"}
Die Gleichungen $2x+y=4$ und $4x+2y=9$ sind inkonsequent, weil die Verdoppelung der ersten $4x+2y=8$ ergibt. Wenn die Konstante rechts von der zweiten Gleichung $8$ wäre, würde die Befriedigung der ersten die zweite implizieren. Die Lösungen wären alle Paare $(x,4-2x)$, da $x$ variiert.
:::

:::esempio{titolo="System mit einer quadratischen Bedingung"}
Wir wollen die Paare, deren Summe $7$ ist und deren Produkt $10$ ist. Die Gleichung $x+y=7$ ergibt $y=7-x$. Die zweite Bedingung $xy=10$ gibt $x(7-x)=10$ oder $x^2-7x+10=0$. Er zerbricht
$$
(x-2)(x-5)=0.
$$
Für $x=2$ ergibt sich daraus $y=5$. Für $x=5$ ergibt sich daraus $y=2$. Beide Paare erfüllen die Summen- und Produktbedingungen, so dass das Lösungsset $\{(2,5),(5,2)\}$ ist.
:::

:::osservazione{titolo="Das Wertepaar überprüfen"}
In einem nichtlinearen System erzeugt Substitution oft eine quadratische Gleichung. Sein Diskriminant kann zwei, eine oder null Möglichkeiten für die verbleibende Variable ergeben. Jeder Kandidat bestimmt ein Paar, das mit beiden ursprünglichen Gleichungen überprüft werden kann. Die Substitution schließt jegliche durch das Einstellen von Squaring eingeführten zusätzlichen Lösungen aus. Wenn Sie durch einen Ausdruck mit dem Unbekannten dividieren, überprüfen Sie separat die Werte, die den Divisierer Null machen würden.
:::
