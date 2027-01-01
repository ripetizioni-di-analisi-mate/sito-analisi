---
titolo: "Lineare Ungleichungen"
sommario: "Äquivalenzumformungen, Intervalle und Nebenbedingungen für Preise, Kapazitäten und ganzzahlige Mengen."
---

Bei einer linearen Ungleichung wie $2x+8>24$ sucht man alle Zahlen $x$, für die ein Term größer oder kleiner als ein anderer ist. Hier lautet die Antwort „alle Zahlen größer als $8$“. Man schreibt sie als Intervall. Zum Lösen verwendet man die Umformungen, die du schon von linearen Gleichungen kennst. Wie man Bedingungen vergleicht, die gleichzeitig erfüllt sein müssen, brauchst du im zweiten Schuljahr wieder bei Ungleichungen und Gleichungssystemen.

## Ordnung und Äquivalenzumformungen

::::teorema{#ordine titolo="Umformungen, die die Reihenfolge erhalten oder umkehren"}
Eine **Neuheit zwischen Zahlen** ist ein Vergleich von zwei Zahlen, zum Beispiel $3<5$. Die Symbole $<$ ("weniger als") und $>$ ("größer als") weisen auf einen **strikt**-Vergleich hin, der die Gleichheit ausschließt. Die Symbole $\le$ ("weniger als oder gleich") und $\ge$ ("größer als oder gleich") erlauben es. $5<5$ ist zum Beispiel falsch, $5\le5$ ist wahr.

Eine **Neuheit in einem unbekannten**ist eine Ungleichung, die einen Buchstaben $x$ enthält, der**unbekannt** genannt wird, anstelle einer nicht bekannten Zahl. Ein Beispiel ist $2x+8>24$. Die beiden Ausdrücke auf beiden Seiten des Symbols sind die **Seiten**und die**Richtung** ist die Art und Weise, wie das Symbol zeigt. Eine **Lösung** ist eine Zahl, die anstelle von $x$ den Vergleich wahr macht. Mit $x=9$ ergibt sich $26>24$, was stimmt, also ist $9$ eine Lösung. Bei $x=7$ ergibt sich $22>24$, was falsch ist. Die Lösungsmenge wird mit $S$ bezeichnet. Lösungen werden in einem bestimmten Menge gesucht, der **Definitionsmenge**. Wenn der Text ihn nicht spezifiziert, ist die Definitionsmenge der Satz $\mathbb R$ von **reellen Zahlen**, das heißt, die Ganzzahl, die Brüche und alle anderen Dezimalzahlen.

Zwei Ungleichungen sind **äquivalent**, wenn sie die gleiche Lösung haben. Das Symbol $\iff$ zwischen zwei Ungleichungen wird als "gleichwertig" bezeichnet. Drei Transformationen führen von einer Ungleichung zu einer gleichwertigen.

- Der gleiche Ausdruck zu beiden Seiten hinzuzufügen oder zu subtrahieren, bewahrt die Richtung. Der Ausdruck muss in der gesamten Definitionsmenge definiert werden, d.h. er muss einen Wert für jede Zahl in der Definitionsmenge haben.
- Das Multiplizieren oder Trennen beider Seiten durch dieselbe positive Konstante bewahrt die Richtung. Eine **Konstante** ist eine Zahl, die nicht von $x$ abhängt.
- Die beiden Mitglieder mit derselben negativen Konstante multiplizieren oder teilen, umkehren, d.h. $<$ wird $>$ und $\le$ wird $\ge$ und umgekehrt.

:::dimostrazione
Betrachten Sie den Unterschied zwischen der rechten und der linken Seite. $a<b$ ist dasselbe wie $b-a$ positiv.

Wenn beide Seiten die gleiche Zahl $d$ erhalten, beträgt der neue Unterschied $(b+d)-(a+d)=b-a$. Es hat sich gleich geblieben, so ist es immer noch positiv und $a+d<b+d$.

Wenn beide Seiten mit der gleichen Zahl $k$ multipliziert werden, ist der neue Unterschied $kb-ka=k(b-a)$, wo $k$ als gemeinsamer Faktor herausgenommen wurde. Durch die Regel der Zeichen, wenn $k>0$ das Produkt positiv ist, so $ka<kb$ und die Richtung erhalten bleibt. Wenn $k<0$ das Produkt negativ ist, so $kb<ka$ und die Richtung ist umgekehrt.

Wenn die beiden Seiten gleich sind, ist der Unterschied Null und bleibt nach jeder Operation gleich Null. Aus diesem Grund wird auch die durch $\le$ und $\ge$ erlaubte Gleichheit gewahrt.

Jede Transformation wird durch ihren Inversen rückgängig gemacht, d.h. indem $d$ durch Subtraktion von $d$ addiert und durch $k$ durch Division durch $k$ multipliziert wird, was definiert ist, weil $k$ nicht Null ist. Die neue Ungleichung führt also zurück zum ursprünglichen, und beide haben die gleichen Lösungen.
:::

::grafico{assi=0 xmin=-5.1 xmax=5.1 ymin=-1.8 ymax=1.77 vettori="-4.7,0.86,4.75,0.86;-4.7,-0.82,4.75,-0.82" punti="1,0.86,pieno;4,0.86,pieno;-1,-0.82,pieno;-4,-0.82,pieno" etichette="1,1.36,1;4,1.36,4;-1,-1.32,−1;-4,-1.32,−4;-2.9,1.36,Valori iniziali;2.9,-1.32,Valori opposti" titolo="Aus $1<4$ folgt $-4<-1$. Der größere Wert liegt nun am weitesten links"}

Auf der Zahlenzeile ist die kleinere von zwei Zahlen die weiter links. Die untere Zeile zeigt die Gegensätze $1$ und $4$, die durch Multiplikation mit $-1$ erhalten werden. Die kleinere ist jetzt $-4$, also ist die Richtung umgekehrt worden.
::::

:::attenzione
Die Multiplikation beider Seiten um Null ist keine gleichwertige Transformation. Von $3<5$, was wahr ist, wäre das Ergebnis $0<0$, was falsch ist. Von $5\le3$, was falsch ist, wäre das Ergebnis $0\le0$, was wahr ist. Nach der Multiplikation um Null verschwindet das Unbekannte, und der erhaltene Vergleich gibt keine Informationen über die ursprüngliche Bedingung.
:::

## Koeffizient, Schwellenwert und Richtung

:::definizione{#coefficienti titolo="Schwellenwert durch Isolieren der Unbekannten"}
Eine Ungleichung ist **linear**, oder **des ersten Grades**, wenn $x$ erscheint nur mit einer Zahl multipliziert, ohne Befugnisse wie $x^2$. Die Zahl, die $x$ multipliziert, ist der **Koeffizient**. **ähnliche Terme** sind die Terme mit $x$ untereinander und Zahlen untereinander, und sie zusammenzufügen bedeutet, sie zu addieren.

Alle Terme auf die linke Seite zu verschieben und wie Terme zu sammeln, macht eine lineare Ungleichung zu einem Vergleich von $ax+b$ mit Null, wo $a$ und $b$ Zahlen sind. So wird $24$ von beiden Seiten subtrahiert und $2x+8>24$ in $2x-16>0$ mit $a=2$ und $b=-16$ verwandelt.

Wenn $a\ne0$, d.h. wenn $a$ von Null verschieden ist, ist der **Grenzwert** die Zahl $-\dfrac ba$, die $ax+b$ gleich Null macht und daher die beiden Seiten gleich macht. Im Beispiel ist der Grenzwert $-\dfrac{-16}{2}=8$. Es trennt die Zahlen, die Lösungen sind von den anderen, und es wird auch als die **Schwelle**.

Um die Lösung zu finden, ist $x$ isoliert, das heißt, die Ungleichung wird transformiert, bis $x$ allein auf einer Seite steht. Der letzte Schritt ist die Teilung durch den Koeffizienten $x$, der die Richtung bei positivem Koeffizienten bewahrt und bei negativem Koeffizienten umkehrt. Von $2x>16$, dividiert durch $2$ ergibt $x>8$.

Das Ungleichungssymbol bestimmt, ob der Grenzwert eine Lösung ist. Bei $<$ und $>$ wird der Grenzwert ausgeschlossen, bei $\le$ und $\ge$ ist er enthalten.
:::

:::esempio{titolo="Zwei Terme mit derselben Unbekannten vergleichen"}
Die Aufgabe ist es, die Zahlen $x$ für die $2x+6>x+9$ zu finden.

$$
\begin{aligned}
2x+6&>x+9,\\[6pt]
2x+6-x-6&>x+9-x-6,\\[6pt]
x&>3.
\end{aligned}
$$

Der Ausdruck $x+6$ wurde von beiden Seiten subtrahiert, und Subtraktion bewahrt die Richtung. Bei $x=3$, also dem Grenzwert, sind beide Seiten gleich $12$. Bei $x=4$ sind sie $14$ und $13$ und $14>13$ ist wahr. Bei $x=2$ sind sie gleich $10$ und $11$ und $10>11$ ist falsch.

::grafico{f="2*x+6;x+9" xmin=-0.4 xmax=6.3 ymin=4.9 ymax=20.2 nomi="x,y" legenda="y=2x+6;y=x+9" punti="3,12,pieno;4,14,pieno;4,13,pieno" segmenti="3,5,3,12;4,13,4,14" titolo="Die Geraden schneiden sich bei $x=3$. Rechts davon ist der erste Term größer als der zweite"}

Jede Zeile zeigt den Wert eines der beiden Ausdrücke. Auf der rechten Seite von $3$ steht die Gerade $y=2x+6$ über der anderen, und das entspricht $x>3$.

Die nächste Aufgabe ist es, die Zahlen $x$ für die $-2x+1\le7$ zu finden.

$$
\begin{aligned}
-2x+1&\le7,\\[6pt]
-2x&\le6,\\[6pt]
x&\ge-3.
\end{aligned}
$$

Erste $1$ wurde von beiden Seiten subtrahiert. Dann sind beide Seiten durch $-2$ geteilt worden, was negativ ist, also $\le$ ist $\ge$ geworden. Bei $x=-3$ ist die linke Seite $7$ und $7\le7$ wahr, so dass der Grenzwert eine Lösung ist. Bei $x=-4$, das weniger als $-3$ ist, ist die linke Seite gleich $9$ und $9\le7$ falsch.
:::

::::teorema{#segno-lineare titolo="Das Vorzeichen auf beiden Seiten des Schwellenwerts"}
Das **Zeichen** eines Ausdrucks gibt an, ob sein Wert positiv, negativ oder null ist. $r=-\dfrac ba$ sei der Randwert des Ausdrucks $ax+b$, mit $a\ne0$.

- Wenn $a$ positiv ist, ist $ax+b$ negativ für $x<r$, das heißt links vom Randwert und positiv für $x>r$.
- Wenn $a$ negativ ist, schalten die beiden Zeichen um.

Sobald der Grenzwert gefunden ist, ist das Zeichen daher für alle Zahlen auf jeder Seite bekannt. $-2x+6$ hat zum Beispiel $a=-2$ und den Grenzwert $r=3$, also ist er positiv für $x<3$ und negativ für $x>3$.

:::dimostrazione
Der Ausdruck $ax+b$ ist als Produkt von zwei Faktoren geschrieben, deren Zeichen bekannt sind. Der Grenzwert macht den Ausdruck Null, d.h. $ar+b=0$, also $b=-ar$. Ersetzen Sie $ax+b=ax-ar=a(x-r)$. Der Faktor $x-r$ ist negativ für $x<r$ und positiv für $x>r$. Nach der Regel der Zeichen, wenn $a>0$ das Produkt $a(x-r)$ hat das gleiche Vorzeichen wie $x-r$, und wenn $a<0$ hat es das entgegengesetzte Vorzeichen.
:::

| Vorzeichen des Koeffizienten | $x<r$ | $x=r$ | $x>r$ |
| --- | --- | --- | --- |
| $a>0$ | $-$ | $0$ | $+$ |
| $a<0$ | $+$ | $0$ | $-$ |
::::

## Klammern und Zahlen im Nenner

:::esempio{#parentesi-e-frazioni titolo="Mit einem positiven Hauptnenner multiplizieren"}
Die Ungleichung ist $\dfrac{-(2x-1)}3+\dfrac{x+5}6\ge1$. Das **niedrigste häufige Vielfache** (LCM) der Nenner $3$ und $6$, d.h. die kleinste Zahl, die von beiden teilbar ist, ist $6$. Die Multiplikation beider Seiten um $6$, die positiv ist, entfernt die Brüche und bewahrt die Richtung. Im ersten Term $6:3=2$ wird der Zähler $-(2x-1)$ $-2(2x-1)$. Im zweiten Term $6:6=1$ und der Zähler bleibt $x+5$.

$$
\begin{aligned}
-2(2x-1)+(x+5)&\ge6,\\[6pt]
-4x+2+x+5&\ge6,\\[6pt]
-3x+7&\ge6,\\[6pt]
-3x&\ge-1,\\[6pt]
x&\le\frac13.
\end{aligned}
$$

In der zweiten Zeile werden die beiden Terme des $2x-1$ Änderungszeichens, weil sie mit der negativen Zahl $-2$ multipliziert werden. In der dritten Zeile wurden ähnliche Terme gesammelt, und in der vierten $7$ wurde subtrahiert. In der letzten Zeile wurden beide Seiten durch $-3$ geteilt, was negativ ist, so dass $\ge$ $\le$ geworden ist.

Bei $x=\dfrac13$ ergibt die ursprüngliche Summe $\dfrac19+\dfrac89=1$, also ist der Randwert eine Lösung.

Ein weiterer Ansatz fügt die beiden Brüche zuerst, was $\dfrac{7-3x}{6}\ge1$. Der Nenner ist positiv, also ist der Bruch mindestens $1$, wenn der Zähler mindestens $6$ ist, das heißt $7-3x\ge6$. Dies ist die dritte Zeile der Berechnung.
:::

:::osservazione
Ein Bruch mit negativem Nenner wird durch Änderung des Zeichens sowohl am Zähler als auch am Nenner neu geschrieben, da sein Wert gleich bleibt. $\dfrac{3-2x}{-4}<2$ entspricht beispielsweise $\dfrac{2x-3}{4}<2$. Die Multiplikation um $4$ ergibt $2x-3<8$. Mit $3$ und die Division durch $2$ ergibt $x<\dfrac{11}{2}$.

Ein anderer Ansatz vervielfacht die ursprüngliche Ungleichung bis $-4$. Die Richtung ist umgekehrt und das Ergebnis ist $3-2x>-8$. $3$ wird subtrahiert, ergibt $-2x>-11$. Die Division durch $-2$ kehrt die Richtung ein zweites Mal um und gibt $x<\dfrac{11}{2}$ wieder. Zwei Umkehrungen bringen die Richtung zurück zum Original.

Bei $x=\dfrac{11}{2}$ entspricht die ursprüngliche Bruch $\dfrac{-8}{-4}=2$. Der Vergleich $2<2$ ist falsch, so dass der Grenzwert ausgeschlossen ist.
:::

:::esempio{#cambio-di-variabile titolo="Ein Intervall durch Variablenwechsel umformen"}
Die Aussage $3<10-2x\le7$ verlangt, dass $10-2x$ größer als $3$ und gleichzeitig kleiner oder gleich $7$ sein muss. Eine **Variable Veränderung** besteht darin, einem Ausdruck einen neuen Namen zu geben. Hier $u=10-2x$, und die Anforderung wird $3<u\le7$. Von $u=10-2x$ erhalten wir $2x=10-u$, also $x=\dfrac{10-u}{2}$.

- Für $u=7$ gilt $x=\dfrac{10-7}{2}=\dfrac32$. Der Wert $u=7$ ist erlaubt, also ist $x=\dfrac32$ enthalten.
- Für $u=3$ gilt $x=\dfrac{10-3}{2}=\dfrac72$. Der Wert $u=3$ ist ausgeschlossen, $x=\dfrac72$ also ausgeschlossen.

Mit $u$ steigt von $3$ auf $7$, der Zähler $10-u$ sinkt, so $x$ verringert sich von $\dfrac72$ auf $\dfrac32$. Deshalb kehrt die Bestellung um. Die Lösungen sind die Zahlen mit $\dfrac32\le x<\dfrac72$, das heißt das Intervall $\left[\dfrac32,\dfrac72\right)$, wo $[$ einen eingeschlossenen Endpunkt und $)$ einen ausgeschlossenen Endpunkt markiert.

::grafico{assi=0 xmin=-0.7 xmax=8.2 ymin=-1.88 ymax=1.75 vettori="-0.25,0.88,7.9,0.88;-0.25,-0.84,7.9,-0.84" area="0.97;0.79;3;7|-0.75;-0.93;1.5;3.5" punti="3,0.88,vuoto;7,0.88,pieno;1.5,-0.84,pieno;3.5,-0.84,vuoto" etichette="0.36,1.31,u;3,1.31,3;7,1.31,7;0.36,-1.34,x;1.5,-1.34,3⁄2;3.5,-1.34,7⁄2" titolo="Der eingeschlossene Randpunkt von $u$ wird zum linken Randpunkt von $x$. Der ausgeschlossene Randpunkt wandert nach rechts"}

Die obere Zeile zeigt die Werte von $u$ und die untere Zeile die Werte von $x$. Der gefüllte Kreis, der den enthaltenen Endpunkt markiert, ist für $u$ rechts und links für $x$.
:::

## Intervalle auf der Zahlengeraden

:::definizione{#intervalli titolo="Eingeschlossene und ausgeschlossene Grenzen sowie unbeschränkte Intervalle"}
Auf der **reellen Zahlenlinie** entspricht jeder Punkt einer reellen Zahl. Ein **Interval** ist der Satz aller reellen Zahlen zwischen zwei Zahlen $a$ und $b$, mit $a<b$, die als **Endpunkte**.

- $(a,b)$ enthält die Zahlen $x$ mit $a<x<b$. Extreme sind ausgeschlossen.
- $[a,b]$ enthält die Zahlen $x$ mit $a\le x\le b$. Die Endpunkte sind enthalten.
- $(a,b]$ enthält die Zahlen $x$ mit $a<x\le b$. Nur $b$ ist im Preis enthalten. In $[a,b)$ ist nur $a$ enthalten.

Eine quadratische Klammer entspricht einem Extrem, einem Rand, der nicht in der Mitte liegt. Das Intervall $(-1,2]$ enthält zum Beispiel $0$ und $2$, während $-1$ und $3$ ausgelassen werden.

::grafico{assi=0 xmin=-2.8 xmax=4 ymin=-0.8 ymax=0.86 area="0.075;-0.075;-1;2" vettori="-2.45,0,3.65,0" punti="-1,0,vuoto;2,0,pieno" etichette="-1,-0.3,−1;2,-0.3,2;3.55,-0.3,x" titolo="Das Intervall $(-1,2]$ enthält $2$. Der offene Kreis schließt $-1$ aus"}

Eine **semiretta** ist ein Intervall, das nur ein Extrem hat und auf der anderen Seite endlos weitergeht. Die Bedingung $x\le-2$ wird $(-\infty,-2]$ geschrieben. Das Symbol $\infty$ wird als "Unendlichkeit" bezeichnet. Die Notation $-\infty$ zeigt, dass sich das Intervall ohne einen ersten Wert nach links ausdehnt. $+\infty$ zeigt ebenfalls, dass es sich nach rechts erstreckt, und $x>8$ wird $(8,+\infty)$ oder $(8,\infty)$ geschrieben. Neben $-\infty$ und $+\infty$ schreibt man eine runde Klammern, weil sie keine Zahlen sind und nicht zum Bereich gehören.

::grafico{assi=0 xmin=-6.2 xmax=1.9 ymin=-0.8 ymax=0.86 area="0.075;-0.075;-5.8;-2" vettori="-5.45,0,-5.98,0;-5.5,0,1.6,0" punti="-2,0,pieno" etichette="-2,-0.3,−2;1.5,-0.3,x" titolo="Der markierte Abschnitt enthält $-2$ und setzt sich nach links fort"}

Ein Satz aus einer einzigen Zahl wird in Klammern, zum Beispiel in $\{2\}$, geschrieben. Es ergibt sich, wenn eine untere und eine obere Schranke zusammenfallen und beide eingeschlossen sind, wie in $x\ge2$ und $x\le2$. Wenn mindestens einer der beiden Vergleiche streng ist, wie in $x>2$ und $x\le2$, erfüllt keine Zahl beides. Der Satz ohne Elemente wird **leerer Satz** genannt und mit $\varnothing$ bezeichnet.

Die **integers** sind $\ldots,-2,-1,0,1,2,\ldots$ und ihre Menge ist mit $\mathbb Z$ gekennzeichnet. Die Notation $x\in\mathbb Z$ wird mit "$x$ gehört zu $\mathbb Z$" bezeichnet, während $x\notin\mathbb Z$ mit "$x$ nicht zu $\mathbb Z$" steht. Die Zahlen mit $8<x\le14$ sind $9,10,11,12,13,14$. Es gibt $14-9+1=6$ von ihnen, weil $14-9$ die Schritte von $9$ bis $14$ zählt und $1$ ebenfalls zu $9$ hinzugefügt wird.
:::

:::osservazione
Das **Complement** eines Intervalls in $\mathbb R$ ist der Satz der reellen Zahlen, die nicht zum Intervall gehören. $[-1,3)$ ist $(-\infty,-1)\cup[3,+\infty)$. Das Symbol $\cup$ wird als "Union" bezeichnet und bezeichnet den Satz, der die Zahlen der beiden Halbgeraden sammelt. Der Endpunkt $-1$ gehört zum ursprünglichen Intervall, so dass er vom Komplement ausgeschlossen ist. Der Endpunkt $3$ gehört nicht zum ursprünglichen Intervall, daher ist er in der Ergänzung enthalten. Jede reelle Zahl gehört genau zu einem der beiden Mengen.

Die Ergänzung ist auch geschrieben $\mathbb R\setminus[-1,3)$, die lesen "$\mathbb R$ minus $[-1,3)$". $\mathbb R\setminus\{1\}$ ist zum Beispiel der Satz der reellen Zahlen, der sich von $1$ unterscheidet.
:::

## Gleichzeitige und alternative Bedingungen

::::teorema{#sistemi titolo="Schnittmenge und Vereinigung von Lösungsmengen"}
$A$ und $B$ sind die Zahlensätze, die zwei Bedingungen erfüllen, zum Beispiel $A=[1,+\infty)$ für $x\ge1$ und $B=(-\infty,4)$ für $x<4$.

- Der **Intersektion** $A\cap B$ ist die Menge der Zahlen, die sowohl zu $A$ als auch zu $B$ gehören. Es enthält die Zahlen, die *beide* Bedingungen erfüllen.
- Die **Union** $A\cup B$ ist die Menge der Zahlen, die mindestens zu einer von $A$ und $B$ gehören. Es enthält die Zahlen, die *mindestens eine* Bedingung erfüllen.

$2$ erfüllt im Beispiel beide Bedingungen und gehört zur Kreuzung. Der Punkt $5$ erfüllt nur die erste, so dass sie zur Gewerkschaft gehört und nicht zur Kreuzung. Zwei oder mehr Ungleichungen, die gemeinsam zu befriedigen sind, bilden ein **System**, und seine Lösungen sind die Kreuzung.

:::dimostrazione
Eine Zahl überprüft beide Bedingungen, wenn sie zu $A$ gehört und zu $B$ gehört, und dies ist die Definition von $A\cap B$. Eine Zahl überprüft mindestens eine Bedingung, wenn sie mindestens einer zwischen $A$ und $B$ gehört, und dies ist die Definition von $A\cup B$. Die gleiche Argumentation gilt für jeden Endpunkt.
:::
::::

:::esempio{titolo="Gemeinsame Lösungen auf drei Zahlengeraden ablesen"}
Die Bedingungen $x\ge1$ und $x<4$ müssen zusammenhalten, so dass die Kreuzung $[1,+\infty)\cap(-\infty,4)=[1,4)$ genommen wird. Der Endpunkt $1$ erfüllt $x\ge1$ und $x<4$, so dass er enthalten ist. Der Endpunkt $4$ erfüllt $x\ge1$ und erfüllt $x<4$ nicht, daher ist er ausgeschlossen.

::grafico{assi=0 xmin=-0.9 xmax=6.7 ymin=-0.55 ymax=3.4 vettori="-0.55,2.63,6.3,2.63;-0.55,1.57,6.3,1.57;-0.55,0.51,6.3,0.51" area="2.71;2.55;1;6.05|1.65;1.49;-0.5;4|0.59;0.43;1;4" punti="1,2.63,pieno;4,1.57,vuoto;1,0.51,pieno;4,0.51,vuoto" segmenti="1,0.51,1,2.63;4,0.51,4,1.57" etichette="1,0.07,1;4,0.07,4;2.5,0.93,Intersezione" titolo="Die ersten beiden Zeilen zeigen die Bedingungen einzeln, die dritte hebt den gemeinsamen Abschnitt hervor"}

Eine **Doppelungleichung** Es ist eine kurze Art, zwei Bedingungen gleichzeitig zu schreiben. Die Aussage $0\le4-2x<6$ erfordert $0\le4-2x$ und gleichzeitig $4-2x<6$. Jede Operation wird auf alle drei Teile angewendet.

$$
\begin{aligned}
0\le4-2x&<6,\\[6pt]
-4\le-2x&<2,\\[6pt]
2\ge x&>-1.
\end{aligned}
$$

Die erste $4$ wurde subtrahiert. Dann wurden alle drei Teile durch $-2$ geteilt, so dass beide Symbole umgekehrt wurden. Die letzte Zeile, geschrieben von der unteren bis zur oberen Schranke, ist $-1<x\le2$. Bei $x=2$ ist das Ergebnis $4-2x=0$, ein erlaubter Wert, also ist $2$ enthalten. Bei $x=-1$ ergibt sich $4-2x=6$, ein ausgeschlossener Wert, so dass $-1$ ausgeschlossen ist.
:::

:::osservazione
In einer Kreuzung wie der zwischen $x\ge1$ und $x<4$ setzt eine Bedingung die untere und die andere die obere Schranke. Wenn die untere Schranke größer als die obere Schranke ist, wie in $x\ge5$ und $x<4$, erfüllt keine Zahl beide Bedingungen. Wenn die beiden Grenzwerte übereinstimmen, wird dieser Wert direkt überprüft.

In $[-2,1]\cap[1,4)$ werden beispielsweise die Zahlen unter $1$ durch das zweite Intervall und die Zahlen über $1$ durch das erste ausgeschlossen. Die Zahl $1$ gehört zu beiden, so dass die Kreuzung $\{1\}$ ist. Mit $[-2,1)$ statt $[-2,1]$ ist auch die Zahl $1$ ausgeschlossen und die Kreuzung ist $\varnothing$.
:::

:::esempio{titolo="Lösungen, die mindestens eine Bedingung erfüllen"}
Das Wort "oder" zwischen zwei Bedingungen erfordert mindestens eine von ihnen zu halten, so dass die Gewerkschaft genommen wird. Die Bedingungen $x<-3$ oder $x\ge2$ geben $(-\infty,-3)\cup[2,+\infty)$. Die Zahl $0$ ist ausgeschlossen, da $0<-3$ und $0\ge2$ beide falsch sind.

::grafico{assi=0 xmin=-6.2 xmax=5.3 ymin=-0.8 ymax=0.88 vettori="-5.42,0,-5.98,0;-5.5,0,4.95,0" area="0.075;-0.075;-5.8;-3|0.075;-0.075;2;4.72" punti="-3,0,vuoto;2,0,pieno" etichette="-3,-0.32,−3;2,-0.32,2;4.85,-0.32,x" titolo="Die Vereinigung besteht aus zwei getrennten Halbgeraden. Der Abschnitt zwischen $-3$ und $2$ bleibt ausgeschlossen"}

Wenn zwei Intervalle einen Endpunkt gemeinsam haben, gehört dieser Endpunkt zur Union, wenn mindestens einer der beiden diesen umfasst. In $(-\infty,1)\cup[1,4)$ ist die Zahl $1$ durch das zweite Intervall enthalten, so dass die Konjunktion $(-\infty,4)$ ist. In $(-\infty,1)\cup(1,+\infty)$ enthält weder Intervall $1$, also ist die Konjunktion $\mathbb R\setminus\{1\}$.
:::

## Koeffizient null und Parameter

:::osservazione{#casi titolo="Wenn nur ein Vergleich von Konstanten übrig bleibt"}
In einigen Ungleichungen, Sammeln wie Terme storniert die Bedingungen in $x$. Es bleibt also ein Vergleich zwischen zwei Zahlen, ob wahr oder falsch, ohne abhängig von $x$.

- Von $2x+1<2x+4$, die $2x$ von beiden Seiten abziehen, geht $1<4$. Der Vergleich ist wahr, also ist jeder $x$ in der Definitionsmenge eine Lösung. Die Ungleichung wird als **immer wahr** bezeichnet und, wenn die Definitionsmenge $\mathbb R$ ist, wird die Lösungsmenge $S=\mathbb R$ geschrieben.
- Von $3x+5\le3x+2$, subtrahiert $3x$ Blätter $5\le2$. Der Vergleich ist falsch, also ist kein $x$ eine Lösung und $S=\varnothing$. Die Ungleichung soll **unmöglich** sein.
- Wenn $0\le0$ bleibt, ist der Vergleich wahr, während $0<0$ bleibt, ist er falsch.

In diesen Fällen beträgt der Koeffizient von $x$ nach dem Sammeln von Termen $0$ und es gibt keinen Grenzwert. Die ursprüngliche Definitionsmenge bestimmt immer noch, welche Zahlen Lösungen sind. Wenn $x$ Objekte zählt, sind die Lösungen von $2x+1<2x+4$ nur $0,1,2,\ldots$
:::

:::esempio{titolo="Das Vorzeichen eines Koeffizienten bestimmen"}
Ein **Parameter** ist ein Buchstabe, der eine bestimmte Zahl anzeigt, aber nicht angegeben ist, und die Lösung hängt von ihrem Wert ab. In der Ungleichung $a(x-2)\le0$ ist das Unbekannte $x$ und der Parameter $a$. Um $x$ zu isolieren, werden beide Seiten durch $a$ geteilt, und der Effekt auf die Richtung hängt vom Vorzeichen von $a$ ab.

- Wenn $a>0$, die Division behält die Richtung. Das ergibt $x-2\le0$, das heißt $x\le2$.
- Wenn $a<0$, die Division die Richtung umkehrt. Das ergibt $x-2\ge0$, das heißt $x\ge2$.
- Wenn $a=0$, Teilung durch $a$ nicht definiert ist. Die Ungleichung ist $0\cdot(x-2)\le0$, das heißt $0\le0$, also ist jede reelle Zahl eine Lösung.

$x=2$ ist in allen drei Fällen eine Lösung, denn $a\cdot(2-2)=0$ und $0\le0$ sind wahr. Mit dem strengen Vergleich $a(x-2)<0$ würde der Fall $a=0$ $0<0$ verlassen, was falsch ist, und die Lösung wäre leer.
:::

:::esempio{titolo="Den Parameter bestimmen, für den alle reellen Zahlen die Bedingung erfüllen"}
Ein **Schritt** ist eine Bedingung, die erfüllt werden muss. Die Aufgabe ist es, die Werte des Parameters $b$ zu finden, für die die Beschränkung $(b-3)x\le3$ für *jede* reelle Zahl $x$ gilt.

Für $b=3$ ist die linke Seite $0\cdot x=0$ für jeden $x$, und $0\le3$ ist wahr. Der Wert $b=3$ erfüllt somit die Anforderung.

Für $b\ne3$ ist die Zahl $b-3$ ungleich Null, und die Wahl ist $x=\dfrac4{b-3}$. Mit dieser $x$ ist die linke Seite $(b-3)\cdot\dfrac{4}{b-3}=4$ und $4\le3$ falsch. Bei $b=5$ ist die Beschränkung zum Beispiel $2x\le3$ und die gewählte Zahl $x=2$.

Eine einzige Zahl von $x$, die den Vergleich falsch macht, reicht aus, um den Wert von $b$ auszuschließen, da der Antrag alle $x$ betrifft. Der einzige Wert, der die Anforderung erfüllt, ist daher $b=3$.
:::

## Zwei Tarife vergleichen

:::esempio{#confronto-di-tariffe titolo="Fixkosten, Verbrauch und Kostengleichheit"}
Für $n$ Exemplare berechnet plan A einen festen $5$ Euro plus $3$ Euro pro Exemplar, also kostet er $5+3n$ Euro. Plan B berechnet einen festen $11$ Euro plus $2$ Euro pro Exemplar, also kostet er $11+2n$ Euro. Die Zahl $n$ zählt Kopien, also ist sie eine positive Ganzzahl.

Der Satz "A kostet weniger als B" bedeutet $5+3n<11+2n$. Die Unterlegung von $5+2n$ auf die beiden Mitglieder ist $n<6$. Die positiven Ganzzahlen unter $6$ sind $1,2,3,4,5$, also kostet A weniger für Bestellungen von ein bis fünf Kopien.

::grafico{f="5+3*x;11+2*x" xmin=-0.5 xmax=9.7 ymin=3.2 ymax=34 nomi="n,C" legenda="A;B" punti="1,8,pieno;5,20,pieno;6,23,pieno;7,25,pieno" segmenti="6,3.5,6,23" titolo="Sechs Kopien kosten bei beiden Tarifen 23 Euro. Bei weniger Kopien ist A günstiger"}

Die horizontale Achse zeigt die Anzahl der Exemplare $n$ und die vertikale Achse die Kosten $C$ in Euro.

Der Grenzwert $n=6$ ist der **Break-Even-Punkt**, d.h. die Anzahl der Kopien, bei denen die beiden Pläne die gleichen Kosten haben, $5+3\cdot6=11+2\cdot6=23$ Euro. $n=5$, A kostet $20$ Euro und B kostet $21$ Euro. $n=7$, A kostet $26$ Euro und B kostet $25$ Euro. Die niedrigere Festgebühr, $5$ Euro gegen $11$, macht A Kosten für kleine Aufträge weniger. Jedes zusätzliche Exemplar kostet $3$ Euro mit A und $2$ mit B, so dass der Vorteil von A schrumpft um $1$ Euro pro Exemplar, und über sechs Exemplare B Kosten weniger.
:::

## Schwellenwerte und ganzzahlige Mengen

:::esempio{#problemi titolo="Maxima und Minima im ganzzahligen Bereich überprüfen"}
Wenn das Unbekannte Objekte zählt, wird die Ungleichung über die reellen Zahlen gelöst und dann werden nur noch die Ganzzahl-Lösungen gehalten. Im Text eines Problems entspricht "höchstens" $\le$, "mindestens" $\ge$, "mehr als" $>$ und "weniger als" $<$.

Ein Paket erlaubt maximal $41\,\mathrm{kg}$ (Kilogramme). Die Verpackung wiegt $4\,\mathrm{kg}$ und jeder Artikel wiegt $3{,}5\,\mathrm{kg}$. Wenn $n$ die Anzahl der Stücke ist, wiegt das Paket $4+3{,}5n$ Kilogramm und die Bedingungen sind zwei.

$$
\begin{cases}
n\in\{0,1,2,\ldots\}\\
4+3{,}5n\le41
\end{cases}
$$

$4$ wird subtrahiert, ergibt $3{,}5n\le37$. Durch $3{,}5$ teilen, ist es $n\le\dfrac{37}{3{,}5}=\dfrac{74}{7}$. Da $7\cdot10=70$ und $7\cdot11=77$ liegt diese Zahl zwischen $10$ und $11$. Höchstens zehn Artikel passen daher. Mit zehn Teilen wiegt das Paket $39\,\mathrm{kg}$, mit elf wiegt es $42{,}5\,\mathrm{kg}$.

Eine Bestellung benötigt mehr als $20$ Bleistifte und höchstens $36$ Bleistifte, in vollen Packungen mit $4$. Wenn $n$ die Anzahl der Packungen ist, beträgt die Beschränkung $20<4n\le36$. Alle drei Teile durch $4$ zu teilen gibt $5<n\le9$. Da $n$ Zähler Packs sind die Lösungen genau $6,7,8,9$. Das Minimum ist $6$, denn fünf Packungen enthalten genau $20$ Bleistifte. Das Maximum ist $9$, da neun Packungen $36$ enthalten.

::grafico{assi=0 xmin=3.2 xmax=10.8 ymin=-0.95 ymax=1.44 vettori="3.5,0,10.5,0" area="0.075;-0.075;5;9" punti="5,0,vuoto;6,0,pieno;7,0,pieno;8,0,pieno;9,0,pieno" etichette="5,-0.36,5;6,-0.36,6;7,-0.36,7;8,-0.36,8;9,-0.36,9;10.38,-0.36,n" titolo="Der markierte Abschnitt zeigt das reelle Intervall. Ausgefüllte Punkte kennzeichnen die zulässigen Anzahlen von Packungen"}

Ein Maximum oder ein Minimum tritt an die Stelle der gesamten gefunden und der gesamten Umgebung. Wenn der Grenzwert bereits eine ganze Zahl ist, bestimmt das Ungleichungssymbol, ob er erlaubt ist. $n<9$ ermöglicht beispielsweise höchstens $8$, $n\le9$ aber auch $9$. Wenn der Grenzwert nicht eine ganze Zahl ist und ein Minimum gesucht wird, ist die erste erlaubte Ganzzahl die nach ihr. Um mindestens $45$ Bleistifte zu haben, fragt man $4n\ge45$, das heißt $n\ge11{,}25$, und das Minimum ist $12$.
:::

:::esempio{titolo="Budget und Kapazität gleichzeitig überprüfen"}
Für ein Labor benötigt man eine Gruppe von mindestens vier Teilnehmern. Die Werkbank hat sechs Plätze. Die Kosten sind eine feste $6$ Euro plus $4$ Euro pro Person, und das **Budget**, das heißt, die größte Summe, die ausgegeben werden kann, ist $34$ Euro. Wenn $n$ die Teilnehmerzahl ist, halten die drei Bedingungen zusammen.

$$
\begin{cases}
n\ge4\\
n\le6\\
6+4n\le34
\end{cases}
$$

In der dritten Bedingung, subtrahiert $6$ und dividiert durch $4$ ergibt $n\le7$. Jede Zahl, die $n\le6$ erfüllt, erfüllt auch $n\le7$, so dass die engere obere Schranke die eine durch die Anzahl der Plätze gesetzt ist. Was bleibt, ist $4\le n\le6$, und die erlaubten Gruppen haben vier, fünf oder sechs Personen. Sieben Menschen würden $6+4\cdot7=34$ Euro kosten und wären innerhalb des Budgets, aber sie würden einen zusätzlichen Platz brauchen.
:::

:::esempio{titolo="Zuwächse ab dem ersten Glied zählen"}
Eine Aktivität verleiht $5$ Punkte in der ersten Runde und in jeder Folge $3$ Punkte mehr als in der vorherigen. Die Ergebnisse in den ersten Runden sind $5$, $8$, $11$, $14$. Ein **Increment** ist eine Zunahme von $3$ Punkten. In der zweiten Runde gibt es einen Inkrement, in der dritten zwei, in der zweiten $n$ $n-1$, denn die erste Runde beginnt bereits bei $5$. Die Punktzahl in Runde $n$, für eine positive Integer $n$, beträgt daher $5+3(n-1)$.

Der Satz "die Partitur übersteigt $20$" übersetzt in $5+3(n-1)>20$.

$$
\begin{aligned}
5+3(n-1)&>20,\\[6pt]
3(n-1)&>15,\\[6pt]
n-1&>5,\\[6pt]
n&>6.
\end{aligned}
$$

Erst $5$ wurde subtrahiert, dann wurden beide Seiten durch $3$ geteilt und schließlich wurde $1$ hinzugefügt. Die sechste Runde gibt $5+3\cdot5=20$ Punkte, die $20$ nicht überschreiten. Die siebte gibt $23$, so dass die siebte ist die erste Runde, die den Zustand erfüllt.
:::
