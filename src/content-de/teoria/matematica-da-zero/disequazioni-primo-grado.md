---
titolo: "Lineare Ungleichungen"
sommario: "Ungleichungen verstehen und Lösungen auf der Zahlengeraden und als Intervalle darstellen. Wir lösen lineare Ungleichungen, Ungleichungssysteme, Ungleichungen mit Produkten und Quotienten sowie Aufgaben zu Mindestmengen."
---

## Ungleichungen und ihre Eigenschaften

:::definizione{#disuguaglianza titolo="Ungleichung"}
Mit einer **Ungleichung** vergleichst du zwei Zahlen und gibst an, welche von beiden kleiner ist. Dafür gibt es vier Zeichen:

- $a < b$ wird als "$a$ ist weniger als $b$" gelesen;
- $a > b$ wird als "$a$ ist größer als $b$" gelesen;
- $a \leq b$ wird als "$a$ ist kleiner oder gleich $b$", d. h. $a < b$ oder $a = b$;
- $a \geq b$ wird als "$a$ ist größer oder gleich $b$" gelesen, das heißt, $a > b$ oder $a = b$.

Die Spitze des Symbols ist auf die kleinste Zahl gerichtet, und die Richtung des Symbols wird **Vergleich** der Ungleichung genannt. Zum Beispiel $3 < 7$ und $7 > 3$ Das sagen sie auch. Das Schreiben $4 \leq 4$ ist wahr, weil $4 = 4$, während $4 < 4$ ist falsch.

Die Zahl $a$ ist weniger als $b$ genau dann, wenn der Unterschied $b - a$ positiv ist. $2 < 5$, weil $5 - 2 = 3$ positiv ist, $-5 < -2$, weil $-2 - (-5) = -2 + 5 = 3$ positiv ist. Diese Interpretation in Form eines Unterschieds lässt uns die Eigenschaften von Ungleichungen rechtfertigen.
:::

:::osservazione{#retta-orientata-ordine titolo="Ordnung auf der Zahlengeraden"}
Auf der Zahlengerade, die im Kapitel über Ganzzahl eingeführt wird, zeigt der Pfeil von links nach rechts. Von zwei Zahlen ist die **größere** die weiter rechts. Daher ist jede negative Zahl weniger als jede positive Zahl, und von zwei negativen Zahlen ist die größere näher an Null. Zum Beispiel $-2 > -5$, genauso wie eine Temperatur von $-2$ Grad höher ist als eine von $-5$ Grad.

::grafico{assi=0 uguale=1 linee="-6.2,0 6.2,0;5.9,0.15 6.2,0 5.9,-0.15;-6,-0.1 -6,0.1;-5,-0.1 -5,0.1;-4,-0.1 -4,0.1;-3,-0.1 -3,0.1;-2,-0.1 -2,0.1;-1,-0.1 -1,0.1;0,-0.1 0,0.1;1,-0.1 1,0.1;2,-0.1 2,0.1;3,-0.1 3,0.1;4,-0.1 4,0.1;5,-0.1 5,0.1;6,-0.1 6,0.1" punti="-5,0,pieno;-2,0,pieno;2,0,pieno;5,0,pieno" etichette="-6.16,-0.5,−6;-5.16,-0.5,−5;-4.16,-0.5,−4;-3.16,-0.5,−3;-2.16,-0.5,−2;-1.16,-0.5,−1;-0.08,-0.5,0;0.92,-0.5,1;1.92,-0.5,2;2.92,-0.5,3;3.92,-0.5,4;4.92,-0.5,5;5.92,-0.5,6" xmin=-6.6 xmax=6.6 ymin=-0.8 ymax=0.6 titolo="Auf der Zahlengeraden ist die weiter rechts liegende Zahl größer, also $-5 < -2 < 2 < 5$"}

:::

:::richiamo{titolo="Vorzeichenregel"}
Das Produkt von zwei nicht Null Zahlen ist positiv, wenn die Zahlen das gleiche Vorzeichen und negativ, wenn sie unterschiedliche Zeichen haben. Das gleiche gilt für den Quotient.
:::

::::teorema{#proprieta-disuguaglianze titolo="Eigenschaften von Ungleichungen"}
$a$ und $b$ seien zwei Zahlen mit $a < b$, und $c$ seien eine beliebige Zahl.

- Wenn man $c$ zu beiden Zahlen addiert oder von beiden subtrahiert, bleibt die Richtung unverändert: $a + c < b + c$ und $a - c < b - c$. Zum Beispiel aus $2 < 5$ erhalten Sie $2 + 10 < 5 + 10$, das heißt $12 < 15$.
- Wenn $c$ *positiv* ist, so bleibt die Richtung unverändert, wenn beide Zahlen durch $c$ multipliziert oder geteilt werden: $a \cdot c < b \cdot c$. Zum Beispiel ergibt ab $2 < 5$ und das Multiplizieren mit $3$ $6 < 15$.
- Wenn $c$ *negativ*ist, multiplizieren oder teilen beide Zahlen durch $c$**reversiert** die Richtung: $a \cdot c > b \cdot c$. Zum Beispiel ergibt ab $2 < 5$ und das Multiplizieren mit $-3$ $-6 > -15$.

Die gleichen Eigenschaften halten für die Symbole $>$, $\leq$, und $\geq$. Umkehren der Richtung bedeutet, $<$ mit $>$ und $\leq$ mit $\geq$ zu wechseln. Alle Berechnungen mit Ungleichungen basieren auf diesen Eigenschaften.

:::dimostrazione
Die Idee ist, den Unterschied zwischen der größeren und der kleineren zu untersuchen. Da $a < b$ ist der Unterschied $b - a$ positiv.

Für die Summe berechnen wir $(b + c) - (a + c) = b - a$. Der Unterschied ist positiv, also $a + c < b + c$. Mit Zahlen, $(5 + 10) - (2 + 10) = 15 - 12 = 3$, das ist genau $5 - 2$.

Für die Multiplikation berechnen wir $b \cdot c - a \cdot c = c \cdot (b - a)$, die $c$ durch die Distributionseigenschaft ausfaktorieren. Der Faktor $b - a$ ist positiv.

- Wenn $c$ positiv ist, hat das Produkt $c \cdot (b - a)$ zwei positive Faktoren und ist durch die Vorzeichenregel positiv. Also gilt $a \cdot c < b \cdot c$. Mit $a = 2$, $b = 5$ und $c = 3$ haben wir $15 - 6 = 9 = 3 \cdot 3$, was positiv ist.
- Wenn $c$ negativ ist, hat das Produkt $c \cdot (b - a)$ einen negativen und einen positiven Faktor, so ist es durch die Vorzeichenregel negativ. Der Unterschied $b \cdot c - a \cdot c$ ist daher negativ, also $b \cdot c < a \cdot c$, d.h. $a \cdot c > b \cdot c$. Mit $a = 2$, $b = 5$, und $c = -3$ haben wir $-15 - (-6) = -9 = -3 \cdot 3$, was negativ ist.

Die Teilung durch $c$ entspricht der Multiplikation mit dem Gegenwert $\dfrac{1}{c}$, das dasselbe Zeichen wie $c$ hat, so dass die gleichen Schlussfolgerungen für die Teilung gelten.
:::
::::

:::attenzione
Die Multiplikation durch eine negative Zahl erfordert, dass wir die Ungleichung umkehren. Ab $2 < 5$ und mit $-1$ multiplizieren, ohne dass es sich um eine Umkehrung handelt, würde es $-2 < -5$ geben, was falsch ist. Tatsächlich ist auf der Geraden $-2$ rechts von $-5$, also $-2 > -5$.
:::

## Ungleichungen und Intervalle

:::definizione{#disequazione titolo="Ungleichung und Lösungen"}
Eine **Neuheit in einem Unbekannten** vergleicht zwei Ausdrücke, die eine unbekannte Zahl enthalten, die mit $x$ bezeichnet wird. Wie in einer Gleichung wird der Ausdruck links vom Symbol die linke Seite genannt und der Ausdruck rechts wird die rechte Seite genannt. Eine **Lösung** der Ungleichung ist eine Zahl, die anstelle von $x$ die Ungleichung wahr macht. **Lösung** Eine Ungleichung ist, alle ihre Lösungen zu finden.

Betrachten Sie beispielsweise mehrere Werte in $2x - 1 > 5$.

- Wenn $x = 4$, erhalten wir $2 \cdot 4 - 1 = 7$, und $7 > 5$ ist wahr, also $4$ ist eine Lösung.
- Wenn $x = 3$, erhalten wir $2 \cdot 3 - 1 = 5$, und $5 > 5$ ist falsch, so $3$ ist ausgeschlossen.
- Wenn $x = 0$, erhalten wir $-1$, und $-1 > 5$ ist falsch.

Die Lösungen sind alle Zahlen größer als $3$, auch die mit Komma wie $3{,}1$ oder $3{,}001$. Wir schreiben die Lösungen als $x > 3$. Im Gegensatz zu einer linearen Gleichung, die normalerweise nur eine Lösung hat, hat eine Ungleichung in der Regel unendlich viele Lösungen.
:::

:::definizione{#intervalli titolo="Intervalle"}
Die Lösungsmenge einer Ungleichung ist normalerweise ein **Interval**, das heißt ein Teil der Zahlengerade. Ein Intervall wird durch seine beiden Endpunkte bezeichnet, die zwischen Klammern oder Klammern geschrieben werden.

- Die Klammer *quadra* zeigt, dass das Extrem Teil des Bereichs (extrem enthalten) ist; auf der Geraden wird ein voller Ball gemalt.
- Die Klammer *rund* bedeutet, dass das Extrem ausgeschlossen ist; auf der Geraden wird ein leerer Ball gezeichnet.
- Das Symbol $+\infty$, das als "positive Unendlichkeit" gelesen wird, zeigt an, dass das Intervall unbegrenzt nach rechts reicht. Das Symbol $-\infty$, "negative Unendlichkeit", zeigt an, dass es sich nach links erstreckt. Diese Symbole zeigen Richtungen an und sind keine Zahlen, so dass sie immer Klammern nehmen.

| Ungleichung | Intervall |
| --- | --- |
| $x > a$ | $(a, +\infty)$ |
| $x \geq a$ | $[a, +\infty)$ |
| $x < a$ | $(-\infty, a)$ |
| $x \leq a$ | $(-\infty, a]$ |
| $a < x < b$ | $(a, b)$ |
| $a \leq x \leq b$ | $[a, b]$ |
| $a < x \leq b$ | $(a, b]$ |

Die $2x - 1 > 5$ Lösungen sind zum Beispiel $x > 3$, also das Intervall $(3, +\infty)$. Die Notation $-1 < x \leq 3$ wird als Doppelungleichheit bezeichnet und bezeichnet die Zahlen, die beide größer als $-1$ und kleiner oder gleich $3$ sind.
:::

:::esempio{titolo="Intervalle auf der Zahlengeraden"}
Die Lösungen $x > 2$ bilden das Intervall $(2, +\infty)$. Wir schattieren den Teil der Geraden rechts von $2$ und markieren $2$ mit einem offenen Kreis, weil $2 > 2$ falsch ist.

::grafico{assi=0 uguale=1 linee="-4.6,0 6.6,0;6.3,0.15 6.6,0 6.3,-0.15;-4,-0.1 -4,0.1;-3,-0.1 -3,0.1;-2,-0.1 -2,0.1;-1,-0.1 -1,0.1;0,-0.1 0,0.1;1,-0.1 1,0.1;2,-0.1 2,0.1;3,-0.1 3,0.1;4,-0.1 4,0.1;5,-0.1 5,0.1;6,-0.1 6,0.1" area="0.18;0;2;6.5" punti="2,0,vuoto" etichette="-4.16,-0.5,−4;-3.16,-0.5,−3;-2.16,-0.5,−2;-1.16,-0.5,−1;-0.08,-0.5,0;0.92,-0.5,1;1.92,-0.5,2;2.92,-0.5,3;3.92,-0.5,4;4.92,-0.5,5;5.92,-0.5,6" xmin=-5 xmax=7 ymin=-0.8 ymax=0.6 titolo="Die Lösungen von $x > 2$ bilden das Intervall $(2, +\infty)$. Der offene Punkt zeigt, dass $2$ ausgeschlossen ist"}

Die doppelte Ungleichung $-1 < x \leq 3$ entspricht dem Intervall $(-1, 3]$. Die Zahl $-1$ ist ausgeschlossen und $3$ ist enthalten. Zum Beispiel $0$ und $2{,}5$ gehören zum Bereich, während $-1$ und $4$ Ich bin draußen.

::grafico{assi=0 uguale=1 linee="-4.6,0 6.6,0;6.3,0.15 6.6,0 6.3,-0.15;-4,-0.1 -4,0.1;-3,-0.1 -3,0.1;-2,-0.1 -2,0.1;-1,-0.1 -1,0.1;0,-0.1 0,0.1;1,-0.1 1,0.1;2,-0.1 2,0.1;3,-0.1 3,0.1;4,-0.1 4,0.1;5,-0.1 5,0.1;6,-0.1 6,0.1" area="0.18;0;-1;3" punti="-1,0,vuoto;3,0,pieno" etichette="-4.16,-0.5,−4;-3.16,-0.5,−3;-2.16,-0.5,−2;-1.16,-0.5,−1;-0.08,-0.5,0;0.92,-0.5,1;1.92,-0.5,2;2.92,-0.5,3;3.92,-0.5,4;4.92,-0.5,5;5.92,-0.5,6" xmin=-5 xmax=7 ymin=-0.8 ymax=0.6 titolo="Das Intervall $(-1, 3]$ enthält alle Zahlen zwischen $-1$ (ausgeschlossen) und $3$ (eingeschlossen)"}

:::

## Äquivalenzprinzipien

:::definizione{#disequazioni-equivalenti titolo="Äquivalente Ungleichungen"}
Zwei Ungleichungen sind **äquivalent**, wenn sie die gleichen Lösungen haben. $2x > 6$ und $x > 3$ sind zum Beispiel gleich. Um eine Ungleichung zu lösen, verwandeln wir sie in eine Reihenfolge einfacherer äquivalenter Ungleichungen, bis wir eine Form wie $x > 3$ erreichen, aus der wir die Lösungen ablesen können.
:::

:::richiamo{titolo="Äquivalenzumformungen von Gleichungen"}
Das Hinzufügen oder Subtrahieren der gleichen Zahl oder des gleichen Ausdrucks auf beiden Seiten einer Gleichung ergibt eine gleichwertige Gleichung. Die Multiplikation oder Division beider Seiten durch dieselbe ungleich Nullzahl ergibt eine äquivalente Gleichung.
:::

:::teorema{#principi-equivalenza titolo="Äquivalenzumformungen bei Ungleichungen"}
- **Erstes Prinzip.** Das Hinzufügen oder Subtrahieren der gleichen Zahl oder des gleichen Ausdrucks auf beiden Seiten ergibt eine äquivalente Ungleichung mit der gleichen Richtung. Daraus folgt, dass ein Glied möglich ist *Transport* von einem Mitglied zum anderen, indem es das Zeichen ändert.
- **Grundsatz:** Durch Multiplikation oder Division der beiden Seiten mit der gleichen Zahl *positiv* wird eine gleichwertige Ungleichung mit derselben Vers erreicht. Die Multiplikation oder Teilung durch dieselbe *negative* Zahl ergibt eine äquivalente Ungleichung mit der umgekehrten Richtung.

Beide Prinzipien folgen aus den Eigenschaften numerischer Ungleichungen, weil für jeden Wert von $x$ die beiden Seiten Zahlen sind. Der einzige Unterschied zu den Gleichungsprinzipien betrifft das Vorzeichen des Multiplikators.

Zum Beispiel in $x + 7 < 3$ wird $7$ pro zweitem Mitglied befördert und erhält $x < 3 - 7$, d.h. $x < -4$. In $-2x < 8$ teilen wir beide Seiten durch $-2$, was negativ ist, so dass die Ungleichung umgekehrt ist und wir $x > -4$ erhalten.
:::

:::esempio{titolo="Probe mit einer Zahl"}
Die Lösungen von $-2x < 8$ sind $x > -4$, das heißt, das Intervall $(-4, +\infty)$. Die Zahl $0$ gehört zum Intervall, und tatsächlich $-2 \cdot 0 = 0$ und $0 < 8$ ist wahr. Die Zahl $-5$ liegt außerhalb des Intervalls, und tatsächlich $-2 \cdot (-5) = 10$ und $10 < 8$ ist falsch. Eine Nummer im Intervall und eine außen zu testen ist eine schnelle Möglichkeit, die Richtung zu überprüfen.
:::

:::attenzione
$-2x < 8$ durch $-2$ zu dividieren, ohne die Ungleichung umzukehren, würde $x < -4$ geben, was falsch ist. Die Zahl $-5$ erfüllt $x < -4$, aber wenn $x = -5$ die ursprüngliche Ungleichung wird $10 < 8$, was falsch ist.
:::

## Lineare Ungleichungen ohne Variablen im Nenner

:::definizione{#disequazione-primo-grado titolo="Lineare Ungleichung ohne Variablen im Nenner"}
Eine Ungleichung ist hier **polynomisch**, wenn das Unbekannte in keinem Nenner erscheint. Es ist **linear**, wenn wir nach der Vereinfachung und Verschiebung von Termen in der Form schreiben können
$$
a x > b ,
$$
oder mit $<$, $\geq$, $\leq$, wobei $a$ und $b$ Zahlen sind und $a$ von Null abweicht. Die Zahl $a$ wird als **Koeffizient** von $x$ bezeichnet. $3x - 5 < x + 1$ wird zum Beispiel $2x < 6$, mit $a = 2$ und $b = 6$, und seine Lösungen sind $x < 3$.
:::

:::osservazione{#metodo-risoluzione titolo="Lösungsverfahren"}
Wir lösen eine lineare Polynomungleichheit in den folgenden Schritten, die jeweils eine gleichwertige Ungleichung ergeben.

1. Erweitern Sie die Produkte mit der Vertriebseigenschaft und den speziellen Produktidentitäten.
2. Wenn es Brüche mit numerischen Nennern gibt, multiplizieren Sie beide Seiten mit dem kleinsten Vielfachen der Nenner. Diese Zahl ist positiv, so dass die Richtung gleich bleibt.
3. Bewegen Sie die Terme mit $x$ auf die linke Seite und die Zahlen nach rechts, ändern Sie ihre Zeichen.
4. Fasst man gleichartige Terme zusammen, erhält man $a x > b$.
5. Teilen Sie beide Seiten durch $a$. Wenn $a$ positiv ist, bleibt der Vers gleich; wenn $a$ negativ ist, kehrt der Vers um.

Schließlich schreiben Sie die Lösungen als Ungleichung und in Intervallnotation.
:::

:::esempio{titolo="Zwei Ungleichungen mit Produkten"}
Die Ungleichung ist $3(x - 1) > x + 5$. Das Produkt wird $3x - 3 > x + 5$ gedreht. Wenn man $x$ zur linken Seite und $-3$ zum zweiten befördert, erhält man $3x - x > 5 + 3$, d.h. $2x > 8$. Der Koeffizient $2$ ist positiv, so dass die Verteilung durch $2$ die Richtung erhält, und die Lösungen sind $x > 4$, das heißt $(4, +\infty)$.

Die Ungleichung ist $5 - 3x \geq x - 7$. Transportieren wird $-3x - x \geq -7 - 5$, d.h. $-4x \geq -12$. Der Koeffizient $-4$ ist negativ, so dass die Division durch $-4$ die Ungleichung umkehrt:
$$
x \leq \frac{-12}{-4} , \qquad \text{also} \qquad x \leq 3 .
$$
Die Lösungen sind $x \leq 3$, das heißt das Bereich $(-\infty, 3]$. Zur Kontrolle, wenn $x = 3$ die beiden Seiten gleich $5 - 9 = -4$ und $3 - 7 = -4$, und $-4 \geq -4$ ist wahr.
:::

:::esempio{#disequazioni-con-frazioni titolo="Eine Ungleichung mit Brüchen"}
Wir lösen
$$
\frac{x}{3} - \frac{x - 1}{2} < \frac{1}{6} .
$$
Das am wenigsten verbreitete Vielfache der Nenner $3$, $2$ und $6$ ist $6$. Wir multiplizieren beide Seiten mit $6$, was positiv ist, also bleibt die Richtung gleich:
$$
\begin{aligned}
6 \cdot \frac{x}{3} - 6 \cdot \frac{x - 1}{2} &< 6 \cdot \frac{1}{6} \\[6pt]
2x - 3(x - 1) &< 1 \\[6pt]
2x - 3x + 3 &< 1 \\[6pt]
-x &< -2 .
\end{aligned}
$$
Die Multiplikation um $-1$ kehrt die Ungleichung um, also sind die Lösungen $x > 2$, das heißt $(2, +\infty)$.
:::

:::attenzione
Ein Minuszeichen vor einem Bruch wechselt das Vorzeichen von *jedem* Term in seinem Zähler. $-3(x - 1)$ ergibt im Beispiel $-3x + 3$. $-3x - 3$ zu schreiben würde $-x < 4$ geben, das heißt $x > -4$, was falsch ist. $0$ erfüllt zwar $x > -4$, aber wenn $x = 0$ die linke Seite der ursprünglichen Ungleichung $0 - \dfrac{-1}{2} = \dfrac{1}{2}$ und $\dfrac{1}{2} < \dfrac{1}{6}$ ist falsch.
:::

## Immer und nie erfüllte Ungleichungen

:::teorema{#sempre-mai-verificate titolo="Ungleichungen mit dem Koeffizienten null"}
Manchmal werden die Terme, die $x$ stornieren und die Ungleichung wird $0 \cdot x > b$, oder die entsprechende Ungleichung mit $<$, $\geq$ oder $\leq$. Die linke Seite entspricht $0$ für jeden Wert von $x$, so dass ein Vergleich zwischen zwei Zahlen.

- Wenn der Vergleich stimmt, ist jede Zahl eine Lösung. Die Ungleichung ist **immer wahr**, und seine Lösungen sind alle reellen Zahlen, das heißt, der Satz $\mathbb{R}$.
- Ist der Vergleich falsch, ist keine Zahl eine Lösung. Die Ungleichung ist **nie wahr**, und seine Lösungsmenge ist die leere Menge, die mit $\emptyset$ bezeichnet wird.

Zum Beispiel $0 \cdot x > -5$ ist immer überprüft, weil $0 > -5$ ist wahr; $0 \cdot x < -5$ ist nie überprüft, weil $0 < -5$ ist falsch. Diese Fälle entsprechen den unbestimmten und unmöglichen Gleichungen, die in dem Thema über die Gleichungen ersten Grades gesehen werden.
:::

:::esempio{titolo="Drei Fälle im Vergleich"}
$2(x + 3) > 2x + 1$, die Erweiterung des Produkts ergibt $2x + 6 > 2x + 1$. Die Verschiebung der Terme gibt $2x - 2x > 1 - 6$, das heißt, $0 \cdot x > -5$. Der Vergleich $0 > -5$ ist wahr, so dass die Ungleichung **immer überprüft wird**. Tatsächlich übersteigt die linke Seite die rechte um $5$ für jeden $x$.

In $3x - 2(x - 1) \geq x + 2$ wird die linke Seite $3x - 2x + 2 = x + 2$, also ist die Ungleichung $x + 2 \geq x + 2$, das heißt $0 \cdot x \geq 0$. Der Vergleich $0 \geq 0$ ist wahr, also ist die Ungleichung immer wahr.

Mit dem Symbol $>$ an Stelle von $\geq$ wird die Ungleichung $3x - 2(x - 1) > x + 2$ $0 \cdot x > 0$. Der Vergleich $0 > 0$ ist falsch, also ist die Ungleichung **nie wahr** und seine Lösung ist $\emptyset$.
:::

## Ungleichungssysteme

:::definizione{#sistema-disequazioni titolo="Ungleichungssystem"}
Ein **Differenzsystem** ist eine Gruppe von zwei oder mehr Ungleichungen in derselben Unbekannten, die *zusammen* erfüllt werden müssen. Es ist mit einer Klammer geschrieben:
$$
\begin{cases}
x - 2 > 0 \\
2x \leq 10
\end{cases}
$$
Die Lösungen des Systems sind die Zahlen, die *alle* die Ungleichungen befriedigen. $3$ ist beispielsweise eine Lösung, weil $3 - 2 = 1 > 0$ und $2 \cdot 3 = 6 \leq 10$. Die Zahl $7$ erfüllt die erste Ungleichung und macht die zweite falsch, weil $14 \leq 10$ falsch ist, so dass sie ausgeschlossen ist. Systeme sind nützlich, wenn ein Problem mehrere Bedingungen auf einmal auferlegt, zum Beispiel wenn Ausgaben einen bestimmten Betrag überschreiten und innerhalb eines Budgets bleiben müssen.
:::

:::osservazione{#schema-sistema titolo="Darstellung des Ungleichungssystems"}
Um ein System zu lösen, lösen wir jede Ungleichung getrennt und finden dann die Zahlen, die die Lösungen gemeinsam haben. Im vorhergehenden System ergibt die erste Ungleichung $x > 2$, und die zweite durch $2$ teilt sie mit $x \leq 5$. Über der Zahlengerade ziehen wir eine Gerade für jede Ungleichung über ihre Lösung gesetzt. Die Lösungen des Systems sind der Teil, in dem sich *alle* die Geraden überlappen, also $2 < x \leq 5$, d.h. das Intervall $(2, 5]$.

::grafico{assi=0 uguale=1 linee="-5.6,0 7.6,0;7.3,0.15 7.6,0 7.3,-0.15;2,0.5 7.6,0.5;-3,0.9 5,0.9;-2,-0.1 -2,0.1;-1,-0.1 -1,0.1;0,-0.1 0,0.1;1,-0.1 1,0.1;2,-0.1 2,0.1;3,-0.1 3,0.1;4,-0.1 4,0.1;5,-0.1 5,0.1;6,-0.1 6,0.1;7,-0.1 7,0.1" area="1.1;0;2;5" segmenti="2,0,2,0.5;5,0,5,0.9" punti="2,0.5,vuoto;5,0.9,pieno;2,0,vuoto;5,0,pieno" etichette="-5.6,0.42,x > 2;-5.6,0.82,x ≤ 5;-2.16,-0.5,−2;-1.16,-0.5,−1;-0.08,-0.5,0;0.92,-0.5,1;1.92,-0.5,2;2.92,-0.5,3;3.92,-0.5,4;4.92,-0.5,5;5.92,-0.5,6;6.92,-0.5,7" xmin=-6 xmax=8 ymin=-0.8 ymax=1.4 titolo="Im Diagramm des Systems haben die Lösungen von $x > 2$ und die von $x \leq 5$ das Intervall $(2, 5]$ gemeinsam"}

:::

:::esempio{titolo="Ein System ohne Lösung"}
Im System
$$
\begin{cases}
x > 4 \\
x < 2
\end{cases}
$$
die Lösungen der ersten Ungleichung sind die Zahlen nach rechts von $4$, und die von der zweiten sind die Zahlen nach links von $2$. Die beiden Geraden überlappen sich nicht irgendwo auf dem Graphen, so dass das System keine Lösungen hat und seine Lösung ist $\emptyset$.

::grafico{assi=0 uguale=1 linee="-5.6,0 7.6,0;7.3,0.15 7.6,0 7.3,-0.15;4,0.5 7.6,0.5;-3,0.9 2,0.9;-2,-0.1 -2,0.1;-1,-0.1 -1,0.1;0,-0.1 0,0.1;1,-0.1 1,0.1;2,-0.1 2,0.1;3,-0.1 3,0.1;4,-0.1 4,0.1;5,-0.1 5,0.1;6,-0.1 6,0.1;7,-0.1 7,0.1" segmenti="4,0,4,0.5;2,0,2,0.9" punti="4,0.5,vuoto;2,0.9,vuoto" etichette="-5.6,0.42,x > 4;-5.6,0.82,x < 2;-2.16,-0.5,−2;-1.16,-0.5,−1;-0.08,-0.5,0;0.92,-0.5,1;1.92,-0.5,2;2.92,-0.5,3;3.92,-0.5,4;4.92,-0.5,5;5.92,-0.5,6;6.92,-0.5,7" xmin=-6 xmax=8 ymin=-0.8 ymax=1.4 titolo="Die Lösungsmengen von $x > 4$ und $x < 2$ haben keine gemeinsamen Zahlen. Das System ist daher unlösbar"}

Das gleiche passiert, wenn eine Ungleichung nie wahr ist. Wenn eine Ungleichung immer wahr ist, erfüllt jede Zahl sie, so sind die Lösungen des Systems die der verbleibenden Ungleichungen.
:::

## Vorzeichen eines Produkts und Bruchungleichungen

:::teorema{#segno-primo-grado titolo="Vorzeichen eines linearen Terms"}
Ein Ausdruck wie $2x - 6$ wechselt das Vorzeichen an nur einem Punkt, wo es gleich Null. Die Zahlen, für die es positiv ist, lösen die Ungleichung $2x - 6 > 0$, das heißt $x > 3$. $2x - 6$ ist daher:

- positiv für $x > 3$, z. B. wenn $x = 4$ $2$ entspricht;
- Null für $x = 3$;
- negativ für $x < 3$, zum Beispiel, wenn $x = 0$ entspricht $-6$.

::grafico{assi=0 uguale=1 linee="-2.6,0 6.6,0;6.3,0.15 6.6,0 6.3,-0.15;-2,-0.1 -2,0.1;-1,-0.1 -1,0.1;0,-0.1 0,0.1;1,-0.1 1,0.1;2,-0.1 2,0.1;3,-0.1 3,0.1;4,-0.1 4,0.1;5,-0.1 5,0.1;6,-0.1 6,0.1" punti="3,0,pieno" etichette="-1.3,0.35,−   −   −   −;4.1,0.35,+   +   +;-2.16,-0.5,−2;-1.16,-0.5,−1;-0.08,-0.5,0;0.92,-0.5,1;1.92,-0.5,2;2.92,-0.5,3;3.92,-0.5,4;4.92,-0.5,5;5.92,-0.5,6" xmin=-3 xmax=7 ymin=-0.8 ymax=0.7 titolo="Vorzeichen von $2x - 6$. Links von $3$ ist der Term negativ, rechts positiv. Bei $3$ ist er null"}

$4 - 2x > 0$ gibt $-2x > -4$ an, das heißt $x < 2$, also $4 - 2x$ ist positiv für $x < 2$ und negativ für $x > 2$. Wenn der Koeffizient $x$ negativ ist, ist der Ausdruck links von seiner Null positiv.
:::

:::teorema{#segno-prodotto titolo="Vorzeichen eines Produkts aus zwei Faktoren"}
Durch die Vorzeichenregel ist das Produkt aus zwei Faktoren:

- positiv, wenn die beiden Faktoren das gleiche Vorzeichen haben;
- negativ, wenn die beiden Faktoren unterschiedliche Zeichen aufweisen;
- Null, wenn mindestens einer der beiden Faktoren Null ist.

Diese Regel ermöglicht es Ihnen, Ungleichungen wie $(x - 1)(x + 3) > 0$ zu lösen, ohne das Produkt auszuführen. Bei $x = 2$ sind die Faktoren beispielsweise $1$ und $5$, die positiv sind, und das Produkt $5$ positiv, bei $x = 0$ sind es $-1$ und $3$ und das Produkt $-3$ negativ.
:::

:::definizione{#schema-dei-segni titolo="Vorzeichentabelle"}
Das **Vorzeichenschema** ist eine Tabelle mit dem Zeichen jedes Faktors und des Produkts. Sie finden sich in Zahlen, in denen jeder Faktor null ist; diese Zahlen teilen die Gerade in Striche. In der Tabelle ist eine Zeile für jeden Faktor und eine Spalte für jeden Abschnitt, und in der letzten Zeile ist das Vorzeichen des Produkts, das mit der Vorzeichenregel erzielt wird.

Für $(x - 1)(x + 3) > 0$ ist der Faktor $x - 1$ positiv für $x > 1$ und der Faktor $x + 3$ positiv für $x > -3$. Die Zahlen $-3$ und $1$ teilen die Zahlenzeile in drei Intervalle:
$$
\begin{array}{c|ccc}
 & x < -3 & -3 < x < 1 & x > 1 \\ \hline
x - 1 & - & - & + \\
x + 3 & - & + & + \\ \hline
(x - 1)(x + 3) & + & - & +
\end{array}
$$
Das Produkt ist im ersten und dritten Intervall positiv, so dass die Lösungen $x < -3$ oder $x > 1$ sind. Das Symbol ist $>$, also sind die Zahlen $-3$ und $1$, wo das Produkt Null ist, ausgeschlossen. Mit dem Symbol $\geq$ wären sie enthalten.

::grafico{assi=0 uguale=1 linee="-5.6,0 4.6,0;4.3,0.15 4.6,0 4.3,-0.15;-5,-0.1 -5,0.1;-4,-0.1 -4,0.1;-3,-0.1 -3,0.1;-2,-0.1 -2,0.1;-1,-0.1 -1,0.1;0,-0.1 0,0.1;1,-0.1 1,0.1;2,-0.1 2,0.1;3,-0.1 3,0.1;4,-0.1 4,0.1" area="0.18;0;-5.6;-3|0.18;0;1;4.5" punti="-3,0,vuoto;1,0,vuoto" etichette="-5.16,-0.5,−5;-4.16,-0.5,−4;-3.16,-0.5,−3;-2.16,-0.5,−2;-1.16,-0.5,−1;-0.08,-0.5,0;0.92,-0.5,1;1.92,-0.5,2;2.92,-0.5,3;3.92,-0.5,4" xmin=-6 xmax=5 ymin=-0.8 ymax=0.6 titolo="Die Lösungen von $(x - 1)(x + 3) > 0$ sind $x < -3$ oder $x > 1$. Die Zahlen $-3$ und $1$ sind ausgeschlossen"}

:::

:::definizione{#disequazioni-fratte titolo="Bruchungleichung"}
Eine Ungleichung ist **rational** hier, wenn das Unbekannte im Nenner erscheint, wie in
$$
\frac{x - 2}{x + 1} \geq 0 .
$$
Ein Bruch wird nur definiert, wenn sein Nenner ungleich Null ist. Die **Existenzvoraussetzung** ist also $x + 1 \neq 0$, d.h. $x \neq -1$. Das Zeichen eines Quotient folgt der gleichen Regel wie das Zeichen eines Produkts, so dass wir ein Zeichendiagramm mit einer Zeile für den Zähler und einer für den Nenner verwenden.

Der Zähler $x - 2$ ist positiv für $x > 2$ und der Nenner $x + 1$ positiv für $x > -1$:
$$
\begin{array}{c|ccc}
 & x < -1 & -1 < x < 2 & x > 2 \\ \hline
x - 2 & - & - & + \\
x + 1 & - & + & + \\ \hline
\dfrac{x - 2}{x + 1} & + & - & +
\end{array}
$$
Der Quotient ist positiv für $x < -1$ und $x > 2$ und ist gleich Null für $x = 2$, die enthalten ist, weil das Symbol $\geq$ ist. Die Zahl $-1$ ist für den Zustand der Existenz ausgeschlossen. Die Lösungen sind daher $x < -1$ oder $x \geq 2$.

::grafico{assi=0 uguale=1 linee="-4.6,0 5.6,0;5.3,0.15 5.6,0 5.3,-0.15;-4,-0.1 -4,0.1;-3,-0.1 -3,0.1;-2,-0.1 -2,0.1;-1,-0.1 -1,0.1;0,-0.1 0,0.1;1,-0.1 1,0.1;2,-0.1 2,0.1;3,-0.1 3,0.1;4,-0.1 4,0.1;5,-0.1 5,0.1" area="0.18;0;-4.6;-1|0.18;0;2;5.5" punti="-1,0,vuoto;2,0,pieno" etichette="-4.16,-0.5,−4;-3.16,-0.5,−3;-2.16,-0.5,−2;-1.16,-0.5,−1;-0.08,-0.5,0;0.92,-0.5,1;1.92,-0.5,2;2.92,-0.5,3;3.92,-0.5,4;4.92,-0.5,5" xmin=-5 xmax=6 ymin=-0.8 ymax=0.6 titolo="Die Lösungen von $\dfrac{x - 2}{x + 1} \geq 0$ sind $x < -1$ oder $x \geq 2$. Die Zahl $-1$ ist ausgeschlossen, weil sie den Nenner null werden lässt"}

:::

:::attenzione
In einer rationalen Ungleichung können wir nicht einfach beide Seiten mit dem Nenner multiplizieren, weil sein Vorzeichen mit $x$ variiert, so dass wir nicht wissen, ob wir die Ungleichung umkehren sollen. $\dfrac{x - 2}{x + 1} \geq 0$ durch $x + 1$ zu vervielfachen würde $x - 2 \geq 0$, das heißt $x \geq 2$, und einige Lösungen würden verloren gehen. Wenn zum Beispiel $x = -3$, der Quotient $\dfrac{-5}{-2} = \dfrac{5}{2}$ ist, was größer als Null ist, ist $-3$ eine Lösung, obwohl $-3 \geq 2$ falsch ist.
:::

## Sachaufgaben mit Ungleichungen

:::osservazione{#problemi-disequazioni titolo="Vom Text zur Ungleichung"}
Viele Probleme fragen "von wie vielen", "bis zu wie viel", "zumindest" oder "maximal." Man wählt die Unbekannte, schreibt die Ungleichung und löst sie. Die häufigsten Ausdrücke sind:

| im Text | Symbol |
| --- | --- |
| mehr als, mehr als | $>$ |
| weniger als | $<$ |
| mindestens mindestens | $\geq$ |
| höchstens | $\leq$ |

Schließlich überprüfen wir, ob die Antwort Sinn macht. Wenn das Unbekannte Objekte oder Personen zählt, sind nur die Ganzzahl im resultierenden Intervall Lösungen.
:::

:::esempio{titolo="Waschmaschine mit Münzen oder Karte bezahlen"}
In einer Wäscherei kostet jede Reinigung $4{,}50$ Euro. Alternativ können Kunden eine Karte für $10$ Euro kaufen und dann $3$ Euro pro Waschung bezahlen. Wir suchen die Mindestanzahl der Waschungen, für die die Karte weniger kostet.

$x$ sei die Zahl der Waschungen. Ohne Karte werden $4{,}5\,x$ Euro und mit $10 + 3x$ Euro ausgegeben. Die Karte kostet weniger, wenn
$$
10 + 3x < 4{,}5\,x .
$$
Transportieren wird $3x - 4{,}5\,x < -10$, d.h. $-1{,}5\,x < -10$. Durch die Teilung durch $-1{,}5$ dreht sich die Richtung, und der Quotient $\dfrac{-10}{-1{,}5}$ ist positiv, weil die beiden Zahlen negativ sind. Da $\dfrac{10}{1{,}5} = \dfrac{100}{15} = \dfrac{20}{3}$ erreicht wird
$$
x > \frac{20}{3} .
$$
Die Zahl $\dfrac{20}{3}$ liegt zwischen $6$ und $7$, da $6 \cdot 3 = 18$ und $7 \cdot 3 = 21$. Die Anzahl der Waschungen ist vollständig, so dass die Karte **costa minus** ab $7$ Waschungen. Zur Kontrolle, mit $7$ Waschungen, die Sie $31{,}50$ Euro ohne Karte und $31$ Euro mit Karte ausgeben; mit $6$ Waschungen, die Sie $27$ Euro ohne Karte und $28$ Euro mit Karte.

Die Ausgaben in Euro sind in der Grafik nach der Zahl $x$ der Waschmaschinen aufgeführt. Die beiden Geraden treffen sich für $x = \dfrac{20}{3}$, wo beide Kosten $10 + 3 \cdot \dfrac{20}{3} = 30$ Euro wert sind; rechts von diesem Punkt liegt die Gerade der Karte unter der anderen.

::grafico{f="4.5*x;10+3*x" xmin=0 xmax=10 ymin=0 ymax=45 nomi="x,euro" punti="6.667,30,pieno" segmenti="6.667,0,6.667,30" legenda="\text{ohne Karte: } 4{,}5\,x;\text{mit Karte: } 10 + 3x" titolo="Mit Karte sind die Kosten geringer für $x > \dfrac{20}{3}$, also ab $7$ Wäschen"}

:::

:::esempio{titolo="Eine Aufgabe mit zwei Bedingungen"}
Wir suchen die Zahlen, für die Subtrahierung $4$ von dreimal die Zahl gibt mehr als $11$ und doppelt die Zahl nicht $16$ übersteigt. Beide Bedingungen gelten sofort, so dass wir ein System schreiben:
$$
\begin{cases}
3x - 4 > 11 \\
2x \leq 16
\end{cases}
$$
Die erste Ungleichung ergibt $3x > 15$, das heißt $x > 5$. Die zweite gibt $x \leq 8$. Die Lösungen sind $5 < x \leq 8$, das heißt das Bereich $(5, 8]$. Wenn wir nur Ganzzahl suchen, sind die Lösungen $6$, $7$ und $8$.

::grafico{assi=0 uguale=1 linee="2.4,0 10.6,0;10.3,0.15 10.6,0 10.3,-0.15;3,-0.1 3,0.1;4,-0.1 4,0.1;5,-0.1 5,0.1;6,-0.1 6,0.1;7,-0.1 7,0.1;8,-0.1 8,0.1;9,-0.1 9,0.1;10,-0.1 10,0.1" area="0.18;0;5;8" punti="5,0,vuoto;6,0,pieno;7,0,pieno;8,0,pieno" etichette="2.92,-0.5,3;3.92,-0.5,4;4.92,-0.5,5;5.92,-0.5,6;6.92,-0.5,7;7.92,-0.5,8;8.92,-0.5,9;9.82,-0.5,10" xmin=2 xmax=11 ymin=-0.8 ymax=0.6 titolo="Die Lösungen des Systems bilden das Intervall $(5, 8]$. Die darin enthaltenen ganzen Zahlen sind $6$, $7$ und $8$"}

:::
