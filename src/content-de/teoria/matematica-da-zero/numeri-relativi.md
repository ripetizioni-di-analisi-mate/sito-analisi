---
titolo: "Zahlen mit Vorzeichen und Vorzeichenregeln"
sommario: "Zahlen mit Vorzeichen und ihre Anwendungen. Wir tragen sie auf der Zahlengeraden ein, vergleichen sie und wenden die Vorzeichenregeln bei den Grundrechenarten, beim Potenzieren und beim Berechnen von Termen an."
---

## Zahlen mit Vorzeichen

:::definizione{#numeri-relativi titolo="Zahlen mit Vorzeichen"}
Mit den natürlichen Zahlen $0, 1, 2, 3, \ldots$ lässt sich die Subtraktion $3 - 5$ nicht ausführen, denn von $3$ Gegenständen kann man keine $5$ wegnehmen. Viele Größen können jedoch unter null sinken, zum Beispiel die Temperatur. Um sie zu beschreiben, verwendet man Zahlen mit Vorzeichen.

Eine **relative Zahl** ist eine natürliche Zahl, die nicht von Null ist, vor dem Vorzeichen $+$ oder dem Vorzeichen $-$; auch die Null ist eine relative Zahl. Die Zahlen mit dem Vorzeichen $+$ werden **positiv**genannt und die Zahlen mit dem Vorzeichen $-$ werden**negative** genannt, während die Null ohne Zeichen ist. Eine relative Zahl sagt, wie weit von einem Referenzniveau entfernt und von welcher Seite.

Der Satz von Ganzzahlen wird mit $\mathbb{Z}$ bezeichnet:
$$
\mathbb{Z} = \{ \ldots, -3, -2, -1, 0, +1, +2, +3, \ldots \} .
$$
Die Zahl $+5$ "mehr als fünf" und die Zahl $-5$ Es heißt "minus fünf." Das Vorzeichen $+$ der positiven Zahlen wird in der Regel weggelassen, so dass $+5$ und $5$ die gleiche Zahl. Aus diesem Grund sind natürliche Zahlen $\mathbb{N}$ ein Teil der entsprechenden Zahlen $\mathbb{Z}$.
:::

:::esempio{titolo="Temperaturen, Kontostände, Höhenlagen und Stockwerke"}
- Eine Temperatur von $4$ Grad unter Null wird als $-4$ °C geschrieben und eine Temperatur von $12$ Grad über Null als $+12$ °C.
- Der **Saldo** eines Girokontos ist der Betrag des Kontos. Mit $200$ Euro auf dem Konto beträgt der Restbetrag $+200$ Euro. Wenn $250$ Euro auf dem Konto bezahlt werden, bleibt eine Schuld von $50$ Euro, und der Restbetrag wird zu $-50$ Euro.
- Die **Quote** eines Punktes ist seine Höhe über dem Meeresspiegel. Der Scheitelpunkt eines Hügels $300$ m hoch hat eine Höhe von $+300$ m, und ein Taucher, der $15$ m unter der Meeresoberfläche schwamm, befindet sich auf einer Höhe von $-15$ m.
- In einem Gebäude befindet sich das Erdgeschoss im Erdgeschoss $0$. Die Stockwerke darüber sind $+1$, $+2$, $+3$ und die Kellerebenen, wie die Garage, sind $-1$, $-2$.

::grafico{assi=0 uguale=1 linee="-6.7,0 13.9,0;13.55,0.16 13.9,0 13.55,-0.16;-6,-0.12 -6,0.12;-5,-0.12 -5,0.12;-4,-0.12 -4,0.12;-3,-0.12 -3,0.12;-2,-0.12 -2,0.12;-1,-0.12 -1,0.12;0,-0.22 0,0.22;1,-0.12 1,0.12;2,-0.12 2,0.12;3,-0.12 3,0.12;4,-0.12 4,0.12;5,-0.12 5,0.12;6,-0.12 6,0.12;7,-0.12 7,0.12;8,-0.12 8,0.12;9,-0.12 9,0.12;10,-0.12 10,0.12;11,-0.12 11,0.12;12,-0.12 12,0.12;13,-0.12 13,0.12" punti="-4,0,pieno;12,0,pieno" etichette="-6.26,-0.6,−6;-4.26,-0.6,−4;-2.26,-0.6,−2;-0.1,-0.6,0;1.9,-0.6,+2;3.9,-0.6,+4;5.9,-0.6,+6;7.9,-0.6,+8;9.9,-0.6,+10;11.9,-0.6,+12;-5.0,0.65,−4 °C;10.9,0.65,+12 °C" xmin=-7 xmax=14.2 ymin=-1 ymax=1.4 titolo="Die Temperaturen $-4$ °C und $+12$ °C auf der Zahlengeraden. Die erste liegt links von null, die zweite rechts"}

In all diesen Fällen ist Null das Referenzniveau, und das Zeichen zeigt an, auf welcher Seite von Null wir stehen.
:::

## Die orientierte Zahlengerade

:::definizione{#retta-orientata titolo="Orientierte Zahlengerade"}
Einteger können durch Punkte auf einer Geraden dargestellt werden. Wir wählen einen Punkt auf der Geraden, der $0$ entspricht und wird **origin** genannt. Wir wählen dann eine Richtung, die durch einen Pfeil angezeigt wird, und eine Länge, die als Maßeinheit dient. Eine Zeile mit diesen drei Merkmalen wird als **Zahlengerade** bezeichnet.

Ausgehend vom Ursprung zeichnen wir die Markierungen, jede Einheit aus der vorherigen Markierung. In Pfeilrichtung rechts von Null sind die positiven Zahlen $+1, +2, +3, \ldots$. Auf der gegenüberliegenden Seite, links von Null, sind die negativen Zahlen $-1, -2, -3, \ldots$. Die Zahl $-4$ entspricht beispielsweise den $4$ Einheiten links von Null.

::grafico{assi=0 uguale=1 linee="-6.7,0 6.9,0;6.55,0.16 6.9,0 6.55,-0.16;-6,-0.12 -6,0.12;-5,-0.12 -5,0.12;-4,-0.12 -4,0.12;-3,-0.12 -3,0.12;-2,-0.12 -2,0.12;-1,-0.12 -1,0.12;0,-0.22 0,0.22;1,-0.12 1,0.12;2,-0.12 2,0.12;3,-0.12 3,0.12;4,-0.12 4,0.12;5,-0.12 5,0.12;6,-0.12 6,0.12" punti="-4,0,pieno;-1,0,pieno;2,0,pieno" etichette="-6.26,-0.6,−6;-5.26,-0.6,−5;-4.26,-0.6,−4;-3.26,-0.6,−3;-2.26,-0.6,−2;-1.26,-0.6,−1;-0.1,-0.6,0;0.8,-0.6,+1;1.8,-0.6,+2;2.8,-0.6,+3;3.8,-0.6,+4;4.8,-0.6,+5;5.8,-0.6,+6" xmin=-7 xmax=7.2 ymin=-1 ymax=1.2 titolo="Positive Zahlen liegen rechts von null und negative links. Die markierten Punkte entsprechen $-4$, $-1$ und $+2$"}

Jede ganze Zahl entspricht einem Punkt auf der Zahlenzeile, so dass die Zeile uns eine Möglichkeit gibt, Ganzzahl zu vergleichen, hinzuzufügen und subtrahieren. Ein Thermometer ist eine vertikale Zahlengerade mit den positiven Zahlen nach oben.
:::

## Betrag und Gegenzahlen

:::definizione{#valore-assoluto titolo="Betrag"}
Der **Betrag** einer Ganzzahl ist die Zahl, die ohne ihr Zeichen geschrieben wird. Wir bezeichnen es durch das Schreiben der Zahl zwischen zwei vertikalen Balken:
$$
|-7| = 7 ,
\qquad
|+7| = 7 ,
\qquad
|0| = 0 .
$$
Auf der Zahlengerade ist der Betrag einer Zahl der in Einheiten gemessene **Abstand von Null**. $-7$ und $+7$ sind zum Beispiel beide $7$ Einheiten von Null, also haben sie den gleichen Betrag. Betrag wird in allen Regeln zur Berechnung mit Ganzzahl verwendet, da wir für jede Operation mit den Absolutwerten berechnen und dann das Vorzeichen des Ergebnisses bestimmen.
:::

:::definizione{#concordi-discordi titolo="Zahlen mit gleichen und verschiedenen Vorzeichen"}
Zwei nichtzero ganze Zeichen haben **gleiche Vorzeichen** wenn ihre Zeichen dieselben und **gleiche Vorzeichen** sind, wenn ihre Zeichen unterschiedlich sind. Zum Beispiel $-3$ und $-8$ haben wie Zeichen, weil beide negativ sind. Die Zahlen $+3$ und $-8$ hingegen weisen im Gegensatz zu den Zeichen auf. Die Regeln für Addition und Multiplikation unterscheiden zwischen diesen beiden Fällen.
:::

:::definizione{#numeri-opposti titolo="Gegenzahlen"}
Zwei Ganzzahl werden **opposites** genannt, wenn sie den gleichen Betrag und verschiedene Zeichen haben. Das Gegenteil von $+4$ ist $-4$, das Gegenteil von $-9$ $+9$. Das Gegenteil von $0$ ist $0$ selbst. Auf der Zahlengerade sind zwei Gegensätze der gleiche Abstand von Null, einer nach rechts und einer nach links.

::grafico{assi=0 uguale=1 linee="-6.7,0 6.9,0;6.55,0.16 6.9,0 6.55,-0.16;-6,-0.12 -6,0.12;-5,-0.12 -5,0.12;-4,-0.12 -4,0.12;-3,-0.12 -3,0.12;-2,-0.12 -2,0.12;-1,-0.12 -1,0.12;0,-0.22 0,0.22;1,-0.12 1,0.12;2,-0.12 2,0.12;3,-0.12 3,0.12;4,-0.12 4,0.12;5,-0.12 5,0.12;6,-0.12 6,0.12" punti="-4,0,pieno;4,0,pieno" segmenti="-4,0.45,0,0.45;0,0.45,4,0.45" etichette="-6.26,-0.6,−6;-5.26,-0.6,−5;-4.26,-0.6,−4;-3.26,-0.6,−3;-2.26,-0.6,−2;-1.26,-0.6,−1;-0.1,-0.6,0;0.8,-0.6,+1;1.8,-0.6,+2;2.8,-0.6,+3;3.8,-0.6,+4;4.8,-0.6,+5;5.8,-0.6,+6;-2.45,0.62,4 Einheiten;1.55,0.62,4 Einheiten" xmin=-7 xmax=7.2 ymin=-1 ymax=1.2 titolo="Die Zahlen $-4$ und $+4$ sind Gegenzahlen, weil sie beide $4$ Einheiten von null entfernt auf verschiedenen Seiten liegen"}

Wir bezeichnen das Gegenteil einer Zahl, indem wir die Zahl in Klammern einschließen und ein $-$ Zeichen vorschreiben. $-(+4)$ bezeichnet zum Beispiel das Gegenteil von $+4$ und entspricht $-4$, $-(-9)$ hingegen das Gegenteil von $-9$ und $+9$. Gegensätze werden in Subtraktion verwendet, weil das Subtrahieren einer Ganzzahl das Gegenteil zu addieren bedeutet.
:::

## Zahlen mit Vorzeichen vergleichen

:::teorema{#confronto titolo="Zahlen mit Vorzeichen vergleichen"}
Von zwei ganzen Zahlen liegt der größere **weit rechts** auf der Zahlenzeile. Aus dieser Tatsache folgen drei Regeln.

- Jede positive Zahl ist größer als Null, und Null ist größer als jede negative Zahl. Zum Beispiel $+2 > 0$ und $0 > -6$, also $+2 > -6$ als auch.
- Von zwei positiven Zahlen hat die größere den höheren Betrag. Zum Beispiel $+8 > +3$.
- Von zwei negativen Zahlen hat die größere den *kleineren* Absolutwert. Zum Beispiel $-2 > -5$, weil $|-2| = 2$ weniger als $|-5| = 5$ ist.

Das Symbol $>$ wird "ist größer" und das Symbol $<$ wird "ist kleiner". Durch Vergleich werden die relativen Zahlen wie die Mindesttemperaturen einer Woche oder die Salden mehrerer Konten in Ordnung gebracht.
:::

:::esempio{titolo="Zwei Wintermorgen"}
Eines Morgens liest das Thermometer $-5$ °C, und am nächsten Morgen liest es $-2$ °C. Die Zahl $-2$ liegt rechts von $-5$ auf der Zahlengerade, also $-2 > -5$, und der zweite Morgen ist wärmer als der erste.

::grafico{assi=0 uguale=1 linee="-6.7,0 6.9,0;6.55,0.16 6.9,0 6.55,-0.16;-6,-0.12 -6,0.12;-5,-0.12 -5,0.12;-4,-0.12 -4,0.12;-3,-0.12 -3,0.12;-2,-0.12 -2,0.12;-1,-0.12 -1,0.12;0,-0.22 0,0.22;1,-0.12 1,0.12;2,-0.12 2,0.12;3,-0.12 3,0.12;4,-0.12 4,0.12;5,-0.12 5,0.12;6,-0.12 6,0.12" punti="-5,0,pieno;-2,0,pieno" vettori="-5,0.5,-2.1,0.5" unicolore=1 etichette="-6.26,-0.6,−6;-5.26,-0.6,−5;-4.26,-0.6,−4;-3.26,-0.6,−3;-2.26,-0.6,−2;-1.26,-0.6,−1;-0.1,-0.6,0;0.8,-0.6,+1;1.8,-0.6,+2;2.8,-0.6,+3;3.8,-0.6,+4;4.8,-0.6,+5;5.8,-0.6,+6;-4.6,0.7,verso destra" xmin=-7 xmax=7.2 ymin=-1 ymax=1.2 titolo="Die Zahl $-2$ liegt rechts von $-5$. Daher gilt $-2 > -5$, obwohl $|-2| < |-5|$"}

Um die Zahlen $+3$, $-7$, $0$, $-1$, $+5$ in **vergrößerter Reihenfolge** zu setzen, also von mindestens zum größten, beginnen wir mit der linken Zahl auf der Linie:
$$
-7 < -1 < 0 < +3 < +5 .
$$
:::

:::attenzione
Von zwei negativen Zahlen ist die mit dem höheren Betrag die *kleinere* Zahl. Zum Beispiel $-10 < -1$, obwohl $10 > 1$. Tatsächlich entspricht ein Saldo von $-10$ Euro einer Verschuldung von $10$ Euro, die größer ist als die Schulden von $1$ Euro, die durch einen Saldo von $-1$ Euro angegeben sind.
:::

## Addition

:::teorema{#addizione titolo="Addition von Zahlen mit Vorzeichen"}
Es gibt zwei Fälle, wenn zwei nicht Null-Integer hinzugefügt werden.

- Wenn die Zahlen **gleiche Vorzeichen** haben, hat die Summe dasselbe Zeichen wie beide Zahlen, und ihr Betrag ist die Summe ihrer Beträge. Zum Beispiel $(+3) + (+4) = +7$ und $(-3) + (-4) = -7$.
- Wenn die Zahlen **unlike signs** und verschiedene Beträge haben, hat die Summe das Vorzeichen der Zahl mit dem höheren Betrag, und ihr Betrag ist die Differenz zwischen den größeren und kleineren Beträgen. $(+5) + (-8) = -3$, weil $8 - 5 = 3$ und die Zahl mit dem höheren Betrag $-8$ sind.

Wenn ein Addend $0$ ist, entspricht die Summe dem anderen Addend, wie in $(-6) + 0 = -6$. Die Summe von zwei Gegensätzen ist $0$, wie in $(+9) + (-9) = 0$.

Auf der ausgerichteten Linie bedeutet die Addition einer positiven Zahl, nach rechts zu bewegen, und eine negative Zahl hinzufügt, nach links zu bewegen, so viele Einheiten, wie der Betrag anzeigt. Um $(+5) + (-8)$ zu berechnen, beginnt man bei $+5$ und bewegt sich um $8$ Einheiten nach links. Mit den ersten $5$ Einheiten erreicht man $0$, und mit den anderen $3$ Einheiten erreicht man $-3$.

::grafico{assi=0 uguale=1 linee="-6.7,0 6.9,0;6.55,0.16 6.9,0 6.55,-0.16;-6,-0.12 -6,0.12;-5,-0.12 -5,0.12;-4,-0.12 -4,0.12;-3,-0.12 -3,0.12;-2,-0.12 -2,0.12;-1,-0.12 -1,0.12;0,-0.22 0,0.22;1,-0.12 1,0.12;2,-0.12 2,0.12;3,-0.12 3,0.12;4,-0.12 4,0.12;5,-0.12 5,0.12;6,-0.12 6,0.12" punti="5,0,pieno;-3,0,pieno" vettori="5,0.45,-2.9,0.45" unicolore=1 etichette="-6.26,-0.6,−6;-5.26,-0.6,−5;-4.26,-0.6,−4;-3.26,-0.6,−3;-2.26,-0.6,−2;-1.26,-0.6,−1;-0.1,-0.6,0;0.8,-0.6,+1;1.8,-0.6,+2;2.8,-0.6,+3;3.8,-0.6,+4;4.8,-0.6,+5;5.8,-0.6,+6;-0.6,0.65,8 Einheiten verso sinistra" xmin=-7 xmax=7.2 ymin=-1 ymax=1.2 titolo="Für die Berechnung von $(+5) + (-8)$ beginnt man bei $+5$ und geht $8$ Einheiten nach links bis $-3$"}
:::

:::osservazione{#parentesi-e-segni titolo="Zahlen mit Vorzeichen und runde Klammern"}
Wenn eine ganze Zahl einem Operationssymbol folgt, fügen wir es in Klammern ein, um die beiden Zeichen getrennt zu halten. Wir schreiben daher $(+5) + (-8)$ und $3 \cdot (-2)$. Die erste Zahl in einem Ausdruck kann auch ohne Klammern geschrieben werden, so dass $(+5) + (-8)$ auch als $5 + (-8)$ geschrieben werden kann.
:::

:::esempio{titolo="Sinkende Temperatur"}
Am Morgen um $6$ ist die Temperatur $-3$ °C, und in den nächsten zwei Stunden fällt es weitere $4$ Grad. Ein Rückgang um $4$ Grad entspricht dem Hinzufügen von $-4$, so dass die neue Temperatur durch die Summe angegeben wird
$$
(-3) + (-4) = -7 .
$$
Die beiden Zahlen haben das gleiche Vorzeichen, so dass wir ihre Beträge, $3 + 4 = 7$, und halten Sie das $-$ Zeichen. Bei $8$ beträgt die Temperatur $-7$ °C.

::grafico{assi=0 uguale=1 linee="-8.7,0 4.9,0;4.55,0.16 4.9,0 4.55,-0.16;-8,-0.12 -8,0.12;-7,-0.12 -7,0.12;-6,-0.12 -6,0.12;-5,-0.12 -5,0.12;-4,-0.12 -4,0.12;-3,-0.12 -3,0.12;-2,-0.12 -2,0.12;-1,-0.12 -1,0.12;0,-0.22 0,0.22;1,-0.12 1,0.12;2,-0.12 2,0.12;3,-0.12 3,0.12;4,-0.12 4,0.12" punti="-3,0,pieno;-7,0,pieno" vettori="-3,0.45,-6.9,0.45" unicolore=1 etichette="-8.26,-0.6,−8;-7.26,-0.6,−7;-6.26,-0.6,−6;-5.26,-0.6,−5;-4.26,-0.6,−4;-3.26,-0.6,−3;-2.26,-0.6,−2;-1.26,-0.6,−1;-0.1,-0.6,0;0.8,-0.6,+1;1.8,-0.6,+2;2.8,-0.6,+3;3.8,-0.6,+4;-6.3,0.65,4 Einheiten verso sinistra" xmin=-9 xmax=5.2 ymin=-1 ymax=1.2 titolo="Für die Berechnung von $(-3) + (-4)$ beginnt man bei $-3$ und geht $4$ Einheiten nach links bis $-7$"}
:::

:::teorema{#proprieta-addizione titolo="Eigenschaften der Addition"}
Die Eigenschaften der Addition für natürliche Zahlen halten auch für ganze Zahlen.

- **Kommutative Eigenschaft**: Die Änderung der Reihenfolge der Addends lässt die Summe unverändert. Zum Beispiel $(-7) + (+2) = -5$ und auch $(+2) + (-7) = -5$.
- **Assoziative Eigenschaft**: In einer Summe von drei oder mehr Addends können wir zuerst zwei Addends hinzufügen, und die Summe bleibt gleich.

Durch diese Eigenschaften können wir in einer Summe mit vielen Addends zuerst alle positiven Zahlen und dann alle negativen Zahlen hinzufügen:
$$
(+3) + (-5) + (+4) + (-6) = (+7) + (-11) = -4 .
$$
Die positiven Zahlen geben $3 + 4 = 7$ und die negativen Zahlen $-(5 + 6) = -11$. Da $+7$ und $-11$ entgegengesetzte Vorzeichen haben, ist die Summe $-4$.
:::

## Subtraktion und algebraische Summe

::::teorema{#sottrazione titolo="Subtraktion von Zahlen mit Vorzeichen"}
Um zwei Ganzzahl zu subtrahieren, fügen wir der ersten die **opposit** der zweiten Zahl hinzu. Zum Beispiel
$$
(+3) - (-5) = (+3) + (+5) = +8 ,
\qquad
(-2) - (+6) = (-2) + (-6) = -8 .
$$
Mit dieser Regel wird jede Subtraktion zu einer Addition. Unter den relativen Zahlen hat die Subtraktion also immer ein Ergebnis, selbst wenn die erste Zahl kleiner ist als die zweite; z.B. $3 - 5 = 3 + (-5) = -2$.

:::dimostrazione
Die Regel ist mit einem Beispiel gerechtfertigt. Wie bei den natürlichen Zahlen ist der Unterschied $(+3) - (-5)$ die Zahl, die zu $-5$ addiert $+3$; zum Beispiel $9 - 4 = 5$, weil $4 + 5 = 9$.

Auf der Zahlengerade starten wir bei $-5$ und suchen nach der Verschiebung, die uns auf $+3$ bringt. $5$ Einheiten nach rechts, um $0$ zu erreichen, und $3$ Einheiten nach $+3$. Der Abstand beträgt $8$ Einheiten nach rechts, was $(-5) + (+8) = +3$ ergibt, also ist der Unterschied $(+3) - (-5)$ gleich $+8$.

::grafico{assi=0 uguale=1 linee="-6.7,0 6.9,0;6.55,0.16 6.9,0 6.55,-0.16;-6,-0.12 -6,0.12;-5,-0.12 -5,0.12;-4,-0.12 -4,0.12;-3,-0.12 -3,0.12;-2,-0.12 -2,0.12;-1,-0.12 -1,0.12;0,-0.22 0,0.22;1,-0.12 1,0.12;2,-0.12 2,0.12;3,-0.12 3,0.12;4,-0.12 4,0.12;5,-0.12 5,0.12;6,-0.12 6,0.12" punti="-5,0,pieno;3,0,pieno" vettori="-5,0.45,2.9,0.45" unicolore=1 etichette="-6.26,-0.6,−6;-5.26,-0.6,−5;-4.26,-0.6,−4;-3.26,-0.6,−3;-2.26,-0.6,−2;-1.26,-0.6,−1;-0.1,-0.6,0;0.8,-0.6,+1;1.8,-0.6,+2;2.8,-0.6,+3;3.8,-0.6,+4;4.8,-0.6,+5;5.8,-0.6,+6;-2.8,0.65,8 Einheiten verso destra" xmin=-7 xmax=7.2 ymin=-1 ymax=1.2 titolo="Von $-5$ nach $+3$ geht man $8$ Einheiten nach rechts, zunächst $5$ Einheiten bis $0$ und dann weitere $3$ bis $+3$"}

Wir bekommen die gleiche Zahl, wenn wir mit $+3$ anfangen und das Gegenteil von $-5$ hinzufügen, weil $(+3) + (+5) = +8$.
:::
::::

:::esempio{titolo="Ein Taucher steigt auf"}
Ein Taucher liegt auf $-12$ m Höhe und steigt auf $-3$ m Höhe an. Die Verschiebung ist der Unterschied zwischen der letzten und der ersten Höhe:
$$
(-3) - (-12) = (-3) + (+12) = +9 .
$$
Das Ergebnis ist positiv, so dass der Taucher $9$ m gestiegen ist.
:::

:::definizione{#somma-algebrica titolo="Algebraische Summe"}
Da das Subtrahieren einer Zahl dem Hinzufügen ihres Gegenteils gleichkommt, kann eine Folge von Zusätzen und Subtraktionen von Ganzzahlen als Liste von signierten Zahlen ohne Klammern geschrieben werden. Dieses Schreiben wird **Algebraica-Stom** genannt, und die Zahlen, die es bilden, werden **Termine** genannt. Wir verwenden vier Gleichrangigkeiten, um Klammern zu entfernen:
$$
+(+3) = +3 ,
\qquad
+(-3) = -3 ,
\qquad
-(+3) = -3 ,
\qquad
-(-3) = +3 .
$$
Mit dem Zeichen $+$ vor der Zahl hält sein Vorzeichen, und mit dem Zeichen $-$ Vor der Nummer ändert sich das Zeichen. Zum Beispiel
$$
7 - (-2) + (-5) - (+1) = 7 + 2 - 5 - 1 = 3 .
$$
Wir können die algebraische Summe von links nach rechts bewerten oder die positiven Terme zusammen und die negativen Terme zusammen hinzufügen. In diesem Beispiel geben die positiven Terme $7 + 2 = 9$, die negativen Terme $-5 - 1 = -6$ und $9 - 6 = 3$ an.
:::

:::teorema{#meno-davanti-alla-parentesi titolo="Minuszeichen vor einer algebraischen Summe"}
Wenn ein $-$ Zeichen einer algebraischen Summe in Klammern vorangeht, entfernen wir die Klammern und ändern das Vorzeichen von *jedem* Term im Ausdruck. Wenn ein $+$ Zeichen der Summe vorausgeht, entfernen wir die Klammern und jeder Term behält sein Vorzeichen. Zum Beispiel
$$
10 - (4 - 9) = 10 - 4 + 9 = 15 .
$$
Wir erhalten das gleiche Ergebnis, indem wir zuerst den Ausdruck $4 - 9 = -5$ und dann den Unterschied $10 - (-5) = 10 + 5 = 15$ bewerten. Die Regel lässt uns Klammern aus einer algebraischen Summe entfernen, ohne zunächst den Ausdruck im Inneren zu bewerten.
:::

## Multiplikation, Division und Vorzeichenregeln

:::richiamo{titolo="Distributivgesetz"}
Das Produkt einer Zahl für einen Betrag entspricht der Summe der Produkte der Zahl für jeden einzelnen Teil; z. B. $3 \cdot (2 + 5) = 3 \cdot 2 + 3 \cdot 5$.
:::

::::teorema{#regola-dei-segni titolo="Vorzeichenregel"}
Der Betrag des Produkts von zwei nicht Null-Integern ist das Produkt ihrer Beträge. Das Vorzeichen des Produktes wird durch die **Vorzeichenregel** bestimmt:

- das Produkt aus zwei Zahlen mit **gleichen Vorzeichen** positiv ist;
- Das Produkt aus zwei Zahlen mit **unähnlichen Zeichen** ist negativ.

Die Regel ist in der folgenden Tabelle zusammengefasst, in der das Vorzeichen des ersten Faktors in der linken Spalte und das Vorzeichen des zweiten Faktors in der oberen Zeile zu lesen sind:
$$
\begin{array}{c|cc}
\cdot & + & - \\ \hline
+ & + & - \\
- & - & +
\end{array}
$$
Zum Beispiel $(+3) \cdot (+4) = +12$ und $(-3) \cdot (-4) = +12$, während $(+3) \cdot (-4) = -12$ und $(-3) \cdot (+4) = -12$. Wenn einer der Faktoren $0$ ist, ist das Produkt $0$; z.B. $(-5) \cdot 0 = 0$.

:::dimostrazione
Wir können die Regel erklären, indem wir einige Produkte in den Fällen betrachten, in denen eine negative Zahl vorliegt.

Multiplikation durch eine positive Zahl ist wiederholte Hinzufügung, genau wie bei natürlichen Zahlen. Daher gilt
$$
(+3) \cdot (-2) = (-2) + (-2) + (-2) = -6 .
$$
Durch das Pendler-Eigentum, $(-2) \cdot (+3) = -6$ ebenfalls. So ist das Produkt von zwei Zahlen mit entgegengesetzten Vorzeichen negativ.

Für das Produkt $(-3) \cdot (-2)$ benötigen wir, dass die Vertriebseigenschaft weiterhin für ganze Zahlen gilt. Da $(+2) + (-2) = 0$ und jede Zahl multipliziert mit $0$ ergibt $0$, haben wir
$$
(-3) \cdot [(+2) + (-2)] = (-3) \cdot 0 = 0 .
$$
Durch die Vertriebseigenschaft entspricht dieses Produkt
$$
(-3) \cdot (+2) + (-3) \cdot (-2) = -6 + (-3) \cdot (-2) .
$$
Diese Summe ist also $0$ wert. $(-3) \cdot (-2)$ ist also die Zahl, die $-6$ ergibt $0$, das ist das Gegenteil von $-6$, und es ist $+6$. Das Produkt von zwei negativen Zahlen ist also positiv.
:::
::::

:::osservazione{#moltiplicare-per-meno-uno titolo="Multiplikation mit minus eins"}
Eine Zahl um $-1$ zu multiplizieren, ist das Gegenteil. Zum Beispiel $(-1) \cdot (+3) = -3$ und $(-1) \cdot (-3) = +3$. Auf der Zahlengerade nimmt die Multiplikation mit $-1$ jede Zahl zu ihrer Reflexion über Null.

::grafico{assi=0 uguale=1 linee="-6.7,0 6.9,0;6.55,0.16 6.9,0 6.55,-0.16;-6,-0.12 -6,0.12;-5,-0.12 -5,0.12;-4,-0.12 -4,0.12;-3,-0.12 -3,0.12;-2,-0.12 -2,0.12;-1,-0.12 -1,0.12;0,-0.22 0,0.22;1,-0.12 1,0.12;2,-0.12 2,0.12;3,-0.12 3,0.12;4,-0.12 4,0.12;5,-0.12 5,0.12;6,-0.12 6,0.12" punti="3,0,pieno;-3,0,pieno" segmenti="-3,0.45,3,0.45" etichette="-6.26,-0.6,−6;-5.26,-0.6,−5;-4.26,-0.6,−4;-3.26,-0.6,−3;-2.26,-0.6,−2;-1.26,-0.6,−1;-0.1,-0.6,0;0.8,-0.6,+1;1.8,-0.6,+2;2.8,-0.6,+3;3.8,-0.6,+4;4.8,-0.6,+5;5.8,-0.6,+6;-1.9,0.65,(−1) · (+3) = −3" xmin=-7 xmax=7.2 ymin=-1 ymax=1.2 titolo="Multipliziert man $+3$ mit $-1$, so erhält man die Gegenzahl $-3$. Sie ist das Spiegelbild von $+3$ am Nullpunkt"}

Das Doppelte von $-1$ zu vervielfachen führt uns zurück zur Startnummer, was eine andere Möglichkeit ist, das $(-1) \cdot (-1) = +1$ zu sehen.
:::

:::teorema{#prodotto-di-piu-fattori titolo="Produkt mehrerer Faktoren"}
In einem Produkt aus mehreren nicht Null-Faktoren ist der Betrag das Produkt ihrer Beträge, und das Zeichen hängt davon ab, wie viele Faktoren negativ sind:

- wenn es eine **gerade** Anzahl von negativen Faktoren gibt, ist das Produkt positiv;
- wenn es eine **ungerade** Anzahl von negativen Faktoren gibt, ist das Produkt negativ.

Zum Beispiel $(-2) \cdot (+5) \cdot (-3) = +30$, weil es zwei negative Faktoren gibt. Die Regel folgt der Vorzeichenregel, die auf zwei Faktoren gleichzeitig angewandt wird. Im Produkt $(-1) \cdot (-2) \cdot (-3) \cdot (+4)$ befindet sich $(-1) \cdot (-2) = +2$, dann $(+2) \cdot (-3) = -6$, dann $(-6) \cdot (+4) = -24$; die negativen Faktoren sind drei, und das Produkt ist negativ.
:::

:::teorema{#divisione titolo="Division von Zahlen mit Vorzeichen"}
Der Quotient von zwei Ganzzahlen, mit einem Nicht-Null-Divisor, ist die Zahl, die die Dividende gibt, wenn sie mit dem Divisor multipliziert wird. Zum Beispiel $(-12) : (+3) = -4$, weil $(-4) \cdot (+3) = -12$. Aus diesem Grund folgt das Zeichen eines Quotienten der gleichen Regel der Zeichen wie ein Produkt:

- der Quotient von zwei Zahlen mit **gleichen Vorzeichen** ist wie in $(-20) : (-5) = +4$ positiv;
- Der Quotient von zwei Zahlen mit **unähnlichen Zeichen** ist negativ, wie in $(+18) : (-6) = -3$.

Der Betrag des Quotienten ist der Quotient der Beträge. In diesem Punkt werden nur Spaltungen mit voller Wirkung betrachtet. Das Ergebnis einer Division wie $(+7) : (-2)$ ist eine nicht-vollständige Zahl, und diese Zahlen werden im Thema Brüche untersucht.
:::

:::attenzione
Die Division um Null ist auch für Ganzzahl undefiniert. $(-6) : 0$ ist zum Beispiel nicht definiert, weil keine Zahl, multipliziert mit $0$, $-6$ ergibt. $0 : (-6) = 0$, weil $0 \cdot (-6) = 0$.
:::

## Potenzen von Zahlen mit Vorzeichen

:::teorema{#potenze-di-numeri-relativi titolo="Vorzeichen einer Potenz"}
Eine Kraft, wie sie im Kapitel über natürliche Zahlen definiert ist, ist ein Produkt von Faktoren, die alle der Basis entsprechen. Zum Beispiel $(-2)^3 = (-2) \cdot (-2) \cdot (-2)$. Der Betrag einer Potenz ist die entsprechende Potenz des Betrags der Basis. Für das Zeichen gibt die Regel für ein Produkt aus mehreren Faktoren drei Fälle an:

- eine positive Potenz,
- eine Potenz mit negativer Basis und einem **gerade**-Exponenten positiv ist, weil es eine gleichmäßige Anzahl von negativen Faktoren gibt;
- Eine Potenz mit einer negativen Basis und einem **ungerade** Exponenten ist negativ, weil es eine ungerade Anzahl von negativen Faktoren gibt.

Zum Beispiel
$$
(-2)^1 = -2 ,
\qquad
(-2)^2 = +4 ,
\qquad
(-2)^3 = -8 ,
\qquad
(-2)^4 = +16 .
$$
Nach derselben Regel $(-1)^{10} = +1$, weil $10$ gleich ist, und $(-1)^{7} = -1$, weil $7$ seltsam ist. Das Zeichen einer Potenz hängt daher nur vom Vorzeichen der Basis ab und davon, ob der Exponent gerade oder ungerade ist.

::grafico{assi=0 uguale=1 linee="-9.4,0 17.4,0;17.05,0.16 17.4,0 17.05,-0.16;-8,-0.2 -8,0.2;-6,-0.2 -6,0.2;-4,-0.2 -4,0.2;-2,-0.2 -2,0.2;0,-0.3 0,0.3;2,-0.2 2,0.2;4,-0.2 4,0.2;6,-0.2 6,0.2;8,-0.2 8,0.2;10,-0.2 10,0.2;12,-0.2 12,0.2;14,-0.2 14,0.2;16,-0.2 16,0.2" punti="-2,0,pieno;4,0,pieno;-8,0,pieno;16,0,pieno" etichette="-0.3,-0.9,0;-2.3,-0.9,−2;3.7,-0.9,+4;-8.3,-0.9,−8;15.55,-0.9,+16;-3.6,0.8,(−2)¹;2.4,0.8,(−2)²;-9.6,0.8,(−2)³;14.4,0.8,(−2)⁴" xmin=-10 xmax=18.2 ymin=-1.5 ymax=1.8 titolo="Die Potenzen von $-2$ mit den Exponenten $1$, $2$, $3$, $4$ liegen abwechselnd rechts und links von null"}
:::

:::attenzione{#meno-davanti-alla-potenza}
Die Ausdrücke $-2^2$ und $(-2)^2$ stellen verschiedene Zahlen dar. $(-2)^2$ ist die Basis $-2$, also $(-2)^2 = (-2) \cdot (-2) = +4$. In $-2^2$ ist die Basis $2$ und das $-$ Zeichen vorne steht für das Gegenteil von der Potenz, also $-2^2 = -(2 \cdot 2) = -4$. In ähnlicher Weise $-3^2 = -9$, während $(-3)^2 = +9$.

Mit einem seltsamen Exponenten stimmen jedoch die beiden Zahlen überein, denn $-2^3 = -8$ und auch $(-2)^3 = -8$.
:::

## Terme mit vorzeichenbehafteten Zahlen

:::richiamo{titolo="Reihenfolge der Rechenoperationen"}
In einem Ausdruck bewerten wir zunächst die Kräfte, dann multiplizieren und teilen wir sie in der Reihenfolge, in der die Operationen von links nach rechts erscheinen, und fügen sie hinzu und subtrahieren sie. Wenn gruppierende Symbole vorhanden sind, bewerten wir Ausdrücke zuerst in Klammern, dann in Klammern und schließlich in Klammern.
:::

:::definizione{#espressioni titolo="Terme mit vorzeichenbehafteten Zahlen"}
Ein **Ausdruck mit Integer** ist eine Folge von Integern, die durch Operationszeichen und Gruppierungssymbole verknüpft sind. Um dies zu bewerten, verwenden wir die gleiche Reihenfolge der Operationen wie für natürliche Zahlen, wobei wir die entsprechende Regel der Zeichen bei jedem Schritt anwenden. Zum Beispiel
$$
\begin{aligned}
(-3) \cdot (+4) - (-10) : (+2)
&= -12 - (-5) \\[6pt]
&= -12 + 5 \\[6pt]
&= -7 .
\end{aligned}
$$
Die Multiplikation und Division erfolgt vor der Subtraktion. Das Produkt $(-3) \cdot (+4)$ hat unterschiedliche Faktoren und ist $-12$; auch der Quotient $(-10) : (+2)$ hat unterschiedliche Zahlen und $-5$ ist wert. Schließlich wird die Subtraktion von $-5$ die Addition von $+5$.
:::

:::esempio{titolo="Ein Term mit drei Klammerarten"}
$$
\begin{aligned}
& \{ [ (-2)^3 + 5 ] \cdot (-4) - (-3)^2 \} : (-3) \\[6pt]
={} & \{ [ -8 + 5 ] \cdot (-4) - 9 \} : (-3) \\[6pt]
={} & \{ (-3) \cdot (-4) - 9 \} : (-3) \\[6pt]
={} & \{ 12 - 9 \} : (-3) \\[6pt]
={} & (+3) : (-3) \\[6pt]
={} & -1
\end{aligned}
$$
Zuerst werden die Kräfte berechnet. Die Basis $-2$ hat ungerade Exponent, so $(-2)^3 = -8$; die Basis $-3$ hat gleich Exponent, dann $(-3)^2 = +9$, und das Vorzeichen $-$ vor $(-3)^2$ gibt $-9$. Dann $-8 + 5 = -3$, weil die Zahlen sind unterschiedlich und $8 - 5 = 3$. Das Produkt $(-3) \cdot (-4)$ hat gleichmäßige Faktoren und ist $+12$, und dann $12 - 9 = 3$ wert. Schließlich hat der Quotient $(+3) : (-3)$ unterschiedliche Zahlen, also ist der Ausdruck $-1$ wert.
:::
