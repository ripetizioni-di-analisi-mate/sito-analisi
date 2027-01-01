---
titolo: "Lineare Gleichungen und Sachaufgaben"
sommario: "Gleichungen verstehen und Lösungen überprüfen. Mit Äquivalenzumformungen lösen wir lineare Gleichungen mit und ohne Brüche sowie Bruchgleichungen. Wir erkennen Gleichungen ohne oder mit unendlich vielen Lösungen, stellen Formeln um und lösen Textaufgaben mit Gleichungen."
---

## Gleichheiten und Gleichungen

:::definizione{#uguaglianza-e-identita titolo="Gleichheit und Identität"}
Eine **Gleichung** besteht aus zwei Termen, die durch das Zeichen $=$ getrennt sind. Der Term links vom Gleichheitszeichen heißt **linke Seite**, der Term rechts davon rechte Seite. Eine Gleichung mit Zahlen kann wahr oder falsch sein. Zum Beispiel ist $3 + 4 = 7$ wahr. Dagegen ist $2 \cdot 5 = 12$ falsch, denn $2 \cdot 5 = 10$.

Eine Gleichheit zwischen Ausdrücken mit Buchstaben, die für *jeden* Wert der Buchstaben gilt, wird als **Identität** bezeichnet. Mit anderen Worten, eine Identität bleibt wahr, welche Zahlen wir ersetzen die Buchstaben. $2\,(x + 1) = 2x + 2$ ist zum Beispiel eine Identität durch die Vertriebseigenschaft. Wenn $x = 5$, beide Seiten $12$ und $x = -3$ gleich $-4$ sind.
:::

:::definizione{#equazione titolo="Gleichung"}
Eine **equation** ist eine Gleichheit zwischen zwei Ausdrücken, die eine unbekannte Zahl enthalten. Die unbekannte Zahl wird **unbekannt** genannt und wird normalerweise durch den Buchstaben $x$ bezeichnet. Mit anderen Worten, eine Gleichung ist eine Gleichheit, in der wir die Zahl suchen, um $x$ zu ersetzen, um die Gleichheit wahr zu machen.

In der Gleichung $2x + 3 = 9$ ist die linke Seite $2x + 3$ und die rechte Seite $9$. Wenn $x = 1$, die linke Seite $2 \cdot 1 + 3 = 5$ entspricht, ist die Gleichheit $5 = 9$ falsch. Wenn $x = 3$, die linke Seite $2 \cdot 3 + 3 = 9$ entspricht, ist die Gleichheit $9 = 9$ wahr.
:::

:::definizione{#soluzione-e-verifica titolo="Lösung und Probe"}
Eine **Lösung** einer Gleichung ist eine Zahl, die, anstelle der Unbekannten, die Gleichheit wahr macht. Um **zu lösen** eine Gleichung ist, um alle seine Lösungen zu finden. Die Prüfung einer Lösung wird **Überprüfung** genannt. Wir ersetzen die Zahl in beide Seiten, bewerten sie und überprüfen, ob die beiden Werte gleich sind.

Für die Gleichung $2x + 3 = 9$ ist die Zahl $3$ eine Lösung, weil $2 \cdot 3 + 3 = 9$. Die Zahl $4$ ist keine Lösung, da $2 \cdot 4 + 3 = 11$ und $11$ sich von $9$ unterscheiden. Wir können diese Überprüfung verwenden, um das Ergebnis am Ende jeder Übung zu überprüfen.
:::

:::esempio{titolo="Probe bei einer Unbekannten auf beiden Seiten"}
Wir prüfen, ob $x = 3$ eine Lösung der Gleichung $5x - 4 = 3x + 2$ ist. Die linke Seite beträgt $5 \cdot 3 - 4 = 15 - 4 = 11$. Die rechte Seite ist $3 \cdot 3 + 2 = 9 + 2 = 11$. Die beiden Werte sind gleich, $x = 3$ also eine Lösung.

Mit $x = 2$ ist die linke Seite $10 - 4 = 6$ und die rechte Seite $6 + 2 = 8$ wert. Die beiden Werte unterscheiden sich, $x = 2$ ist also keine Lösung.
:::

## Äquivalenzprinzipien

:::definizione{#equazioni-equivalenti titolo="Äquivalente Gleichungen"}
Zwei Gleichungen sind **äquivalent**, wenn sie die gleichen Lösungen haben. $2x + 3 = 9$ und $x = 3$ sind zum Beispiel gleichwertig, weil beide die Zahl $3$ als einzige Lösung haben.

Um eine Gleichung zu lösen, verwandeln wir sie in eine Folge einfacherer äquivalenter Gleichungen. Dies gibt eine Form wie $x = 3$, aus der wir die Lösung ablesen können. Die beiden Äquivalenzprinzipien beschreiben die Transformationen, die wir verwenden können.
:::

:::osservazione{#bilancia titolo="Das Waagemodell"}
Eine Gleichung kann man als zwei-Platten-Balance im Gleichgewicht betrachten. Auf der linken Platte ist die linke Seite, auf der rechten Seite das zweite, und das Gleichgewicht entspricht dem Vorzeichen $=$. In Gleichung $2x + 3 = 9$ wiegt jeder Karton $x$ kg und jedes Quadrat $1$ kg.

::grafico{assi=0 uguale=1 poligoni="-0.6,0 0.6,0 0,2;-6.6,2.5 -5.6,2.5 -5.6,3.5 -6.6,3.5;-5.45,2.5 -4.45,2.5 -4.45,3.5 -5.45,3.5" linee="-2,0 2,0;-5,2 5,2;-4.5,2 -4.5,2.5;4.5,2 4.5,2.5;-6.8,2.5 -2.2,2.5;2.2,2.5 6.8,2.5;-6.6,2.5 -5.6,2.5 -5.6,3.5 -6.6,3.5 -6.6,2.5;-5.45,2.5 -4.45,2.5 -4.45,3.5 -5.45,3.5 -5.45,2.5;-4.3,2.5 -3.7,2.5 -3.7,3.1 -4.3,3.1 -4.3,2.5;-3.6,2.5 -3,2.5 -3,3.1 -3.6,3.1 -3.6,2.5;-2.9,2.5 -2.3,2.5 -2.3,3.1 -2.9,3.1 -2.9,2.5;2.76,2.5 3.36,2.5 3.36,3.1 2.76,3.1 2.76,2.5;3.48,2.5 4.08,2.5 4.08,3.1 3.48,3.1 3.48,2.5;4.2,2.5 4.8,2.5 4.8,3.1 4.2,3.1 4.2,2.5;4.92,2.5 5.52,2.5 5.52,3.1 4.92,3.1 4.92,2.5;5.64,2.5 6.24,2.5 6.24,3.1 5.64,3.1 5.64,2.5;3.12,3.1 3.72,3.1 3.72,3.7 3.12,3.7 3.12,3.1;3.84,3.1 4.44,3.1 4.44,3.7 3.84,3.7 3.84,3.1;4.56,3.1 5.16,3.1 5.16,3.7 4.56,3.7 4.56,3.1;5.28,3.1 5.88,3.1 5.88,3.7 5.28,3.7 5.28,3.1" etichette="-6.22,2.82,x;-5.07,2.82,x" xmin=-7.5 xmax=7.5 ymin=-0.5 ymax=4.3 titolo="Die Waage im Gleichgewicht stellt die Gleichung $2x + 3 = 9$ dar. Links liegen $2$ Schachteln mit der Masse $x$ und $3$ Gewichte zu je $1$ kg, rechts $9$ Gewichte zu je $1$ kg"}

Die Waage bleibt ausgeglichen, wenn wir das Gleiche mit beiden Pfannen machen. $3$ Gewichte von $1$ kg können wir links und $3$ rechts entfernen. Die beiden Boxen bleiben auf der linken Pfanne und $6$ kg bleiben auf der rechten Seite, so dass die Gleichung $2x = 6$ wird.

::grafico{assi=0 uguale=1 poligoni="-0.6,0 0.6,0 0,2;-6.6,2.5 -5.6,2.5 -5.6,3.5 -6.6,3.5;-5.45,2.5 -4.45,2.5 -4.45,3.5 -5.45,3.5" linee="-2,0 2,0;-5,2 5,2;-4.5,2 -4.5,2.5;4.5,2 4.5,2.5;-6.8,2.5 -2.2,2.5;2.2,2.5 6.8,2.5;-6.6,2.5 -5.6,2.5 -5.6,3.5 -6.6,3.5 -6.6,2.5;-5.45,2.5 -4.45,2.5 -4.45,3.5 -5.45,3.5 -5.45,2.5;2.76,2.5 3.36,2.5 3.36,3.1 2.76,3.1 2.76,2.5;3.48,2.5 4.08,2.5 4.08,3.1 3.48,3.1 3.48,2.5;4.2,2.5 4.8,2.5 4.8,3.1 4.2,3.1 4.2,2.5;4.92,2.5 5.52,2.5 5.52,3.1 4.92,3.1 4.92,2.5;5.64,2.5 6.24,2.5 6.24,3.1 5.64,3.1 5.64,2.5;4.2,3.1 4.8,3.1 4.8,3.7 4.2,3.7 4.2,3.1" etichette="-6.22,2.82,x;-5.07,2.82,x" xmin=-7.5 xmax=7.5 ymin=-0.5 ymax=4.3 titolo="Entfernt man von beiden Schalen je $3$ Gewichte zu $1$ kg, bleibt die Waage im Gleichgewicht und stellt die Gleichung $2x = 6$ dar"}

Wir können nun den Inhalt beider Pfannen halbieren. Eine Kiste bleibt links und $3$ kg bleiben rechts, so dass jede Kiste $3$ kg wiegt und die Lösung $x = 3$ ist.
:::

::::teorema{#primo-principio titolo="Erstes Äquivalenzprinzip"}
Das Hinzufügen oder Subtrahieren der gleichen Zahl oder der gleichen Ausdruck, die $x$, auf beiden Seiten einer Gleichung ergibt eine gleichwertige Gleichung.

Wir können dieses Prinzip nutzen, um eine Zahl von einer Seite zu beseitigen. In der Gleichung $x - 5 = 2$, die Zugabe von $5$ zu beiden Seiten ergibt $x - 5 + 5 = 2 + 5$, das heißt $x = 7$.

:::dimostrazione
Betrachten wir die Gleichung $x - 5 = 2$ und ihre Lösung $x = 7$. Wenn $x = 7$, die beiden Seiten haben den gleichen Wert, weil $7 - 5 = 2$. Wenn man $5$ zu zwei gleichen Zahlen addiert, gibt es immer noch zwei gleiche Zahlen, also ist $7$ auch eine Lösung von $x - 5 + 5 = 2 + 5$. Diese Argumentation gilt für jede Lösung und jede hinzugefügte Zahl.

Wir können auch die Operation rückgängig machen, weil die Subtraktion von $5$ von beiden Seiten der neuen Gleichung die ursprüngliche Gleichung gibt. Daher löst jede Lösung der neuen Gleichung auch die ursprüngliche, und die beiden Gleichungen sind gleichwertig.
:::
::::

:::teorema{#regola-del-trasporto titolo="Regel für den Seitenwechsel"}
In einer Gleichung können wir einen Term von einer Seite zur anderen verschieben, indem wir sein Vorzeichen ändern. Mit anderen Worten, ein Term ändert sich, wenn er sich über das $=$ Zeichen bewegt.

Die Regel folgt dem ersten Grundsatz. In der Gleichung $5x - 4 = 3x + 2$ fügen wir $4$ zu beiden Seiten hinzu und subtrahieren $3x$ von beiden Seiten:
$$
\begin{aligned}
5x - 4 + 4 - 3x &= 3x + 2 + 4 - 3x \\[6pt]
5x - 3x &= 2 + 4 \\[6pt]
2x &= 6 .
\end{aligned}
$$
Der Term $-4$ ist von der linken Seite verschwunden und erscheint als $+4$ auf der rechten Seite. Der Term $3x$ ist von der rechten Seite verschwunden und erscheint als $-3x$ auf der linken Seite. Die Regel lässt uns die zweite Zeile direkt schreiben, ohne die erste durchzugehen.
:::

:::teorema{#secondo-principio titolo="Zweites Äquivalenzprinzip"}
Das Multiplizieren oder Trennen einer Gleichung durch die gleiche *Null*-Zahl ergibt eine äquivalente Gleichung.

Das Prinzip gilt, weil zwei gleiche Zahlen, multipliziert mit der gleichen Zahl, noch zwei gleiche Zahlen geben; dann teilen Sie durch diese Zahl zurück zur Ausgangsgleichung. Damit wird die Zahl, die $x$ multipliziert, gelöscht. Aus Gleichung $2x = 6$ ergibt sich, dass beide Seiten durch $2$ geteilt werden, $x = 3$.
:::

:::esempio{titolo="Vier Gleichungen mit den Äquivalenzprinzipien lösen"}
- In der Gleichung $x + 7 = 12$ subtrahieren wir $7$ von beiden Seiten, also $x = 12 - 7 = 5$.
- In der Gleichung $4x = 20$ teilen wir beide Seiten durch $4$, also $x = \dfrac{20}{4} = 5$.
- In der Gleichung $\dfrac{x}{2} = 6$ multiplizieren wir beide Seiten mit $2$, also $x = 12$.
- In der Gleichung $-3x = 12$ teilen wir beide Seiten durch $-3$, also $x = \dfrac{12}{-3} = -4$. Die Kontrolle gibt $-3 \cdot (-4) = 12$ durch die Vorzeichenregel.
:::

:::attenzione
Die Multiplikation beider Seiten um Null ergibt keine äquivalente Gleichung. Die Gleichung $x = 3$ hat nur eine Lösung, die Zahl $3$. Die Multiplikation um $0$ ergibt $0 \cdot x = 0 \cdot 3$, das heißt $0 = 0$, was für jeden $x$ Fall gilt. $x = 5$ ist zum Beispiel eine Lösung der neuen Gleichung, aber nicht der ursprünglichen.
:::

## Lineare Gleichungen ohne Variablen im Nenner

:::definizione{#equazione-primo-grado titolo="Lineare Gleichung ohne Variablen im Nenner"}
Eine Gleichung wird hier **polynomial** genannt, wenn das Unbekannte in keinem Nenner erscheint. Eine Polynomgleichung ist **linear**, wenn sie nach Vereinfachung in der Form geschrieben werden kann
$$
a\,x = b ,
$$
wobei $a$ und $b$ Zahlen sind. Mit anderen Worten, nach der Vereinfachung tritt $x$ nur mit Exponenten $1$ auf.

$5\,(x - 2) = 2\,(x + 4) + 3$ ist zum Beispiel eine lineare Polynomgleichung. Die Gleichung $(x + 3)^2 = x^2 + 21$ enthält $x^2$, ist aber auch linear, weil der Term $x^2$ auf beiden Seiten erscheint und nach dem ersten Prinzip entfernt werden kann. Die Gleichung $\dfrac{3}{x} = 1$ ist jedoch nicht polynomisch, weil $x$ im Nenner steht.
:::

:::teorema{#risoluzione-equazione-intera titolo="Eine ganzrationale Gleichung lösen"}
Wir lösen eine lineare Polynomgleichung in vier Schritten.

1. Erweitern Sie die Produkte mit der Vertriebseigenschaft und den speziellen Produktidentitäten.
2. Mit der Umsetzungsregel bewegen Sie die Terme mit $x$ auf die linke Seite und die Zahlen auf die rechte Seite.
3. Kombinieren Sie gleichartige Terme, um das Formular $a\,x = b$ zu erhalten.
4. Wenn $a \neq 0$, teilen beide Seiten durch $a$ nach dem zweiten Prinzip zu erhalten $x = \dfrac{b}{a}$.

Zum Beispiel für die Gleichung $7x - 5 = 4x + 10$ haben wir
$$
\begin{aligned}
7x - 4x &= 10 + 5 \\[6pt]
3x &= 15 \\[6pt]
x &= 5 .
\end{aligned}
$$
Die Prüfung ergibt $7 \cdot 5 - 5 = 30$ und $4 \cdot 5 + 10 = 30$, also hat die Gleichung Lösung $x = 5$.
:::

:::esempio{titolo="Gleichung mit Produkten"}
Die Ungleichung ist $5\,(x - 2) = 2\,(x + 4) + 3$. Wir erweitern die Produkte mit der Vertriebseigenschaft und verschieben dann die Bedingungen:
$$
\begin{aligned}
5x - 10 &= 2x + 8 + 3 \\[6pt]
5x - 2x &= 11 + 10 \\[6pt]
3x &= 21 \\[6pt]
x &= 7 .
\end{aligned}
$$
Die Prüfung gibt $5 \cdot (7 - 2) = 25$ auf der linken Seite und $2 \cdot (7 + 4) + 3 = 22 + 3 = 25$ auf der rechten Seite, so dass die Gleichung Lösung $x = 7$ hat.
:::

:::esempio{titolo="Gleichung mit einer binomischen Formel"}
Die Ungleichung ist $(x + 3)^2 = x^2 + 21$. Das Quadrat eines Binoms ist $(x + 3)^2 = x^2 + 6x + 9$, wie wir im Kapitel über Monome und Polynome gesehen haben. Also gilt
$$
\begin{aligned}
x^2 + 6x + 9 &= x^2 + 21 \\[6pt]
6x &= 21 - 9 \\[6pt]
6x &= 12 \\[6pt]
x &= 2 .
\end{aligned}
$$
Im zweiten Schritt haben wir den Term $x^2$ von beiden Seiten mit dem ersten Prinzip subtrahiert. Die Substitution ergibt $(2 + 3)^2 = 25$ und $4 + 21 = 25$.
:::

:::esempio{titolo="Negative oder gebrochene Lösung"}
Die Lösung kann eine negative Zahl oder ein Bruch sein. Wir lösen $2x + 9 = 5x + 7$:
$$
\begin{aligned}
2x - 5x &= 7 - 9 \\[6pt]
-3x &= -2 \\[6pt]
x &= \frac{-2}{-3} = \frac{2}{3} .
\end{aligned}
$$
Der Quotient von zwei negativen Zahlen ist durch die Vorzeichenregel positiv. Die Substitution ergibt $2 \cdot \dfrac{2}{3} + 9 = \dfrac{4}{3} + \dfrac{27}{3} = \dfrac{31}{3}$ und $5 \cdot \dfrac{2}{3} + 7 = \dfrac{10}{3} + \dfrac{21}{3} = \dfrac{31}{3}$.

::grafico{f="2*x+9;5*x+7" punti="0.6667,10.3333,pieno" segmenti="0.6667,0,0.6667,10.3333" xmin=-2 xmax=4 ymin=-4 ymax=28 legenda="y = 2x + 9;y = 5x + 7" titolo="Die Geraden $y = 2x + 9$ und $y = 5x + 7$ schneiden sich im Punkt mit der Abszisse $\dfrac{2}{3}$. Diese ist die Lösung der Gleichung"}

:::

:::attenzione
Ein Minuszeichen vor einem Ausdruck wechselt das Vorzeichen von *jedem* Term im Ausdruck. In der Gleichung $12 - (x - 3) = 2x$ haben wir $-(x - 3) = -x + 3$, also $12 - x + 3 = 2x$, das heißt $15 = 3x$ und $x = 5$. Das Schreiben $12 - x - 3 = 2x$ gibt stattdessen $x = 3$, was die Prüfung fehlschlägt, weil $12 - (3 - 3) = 12$, während $2 \cdot 3 = 6$.
:::

:::osservazione{#lettura-grafica titolo="Lösungen im Graphen erkennen"}
Jede Seite einer linearen Gleichung, wie $5x - 4$ oder $3x + 2$, kann als Linie dargestellt werden, wie im Kapitel über die kartesische Ebene und Geraden beschrieben. Die Lösung ist der Wert von $x$, wo sich die beiden Geraden kreuzen, weil die beiden Seiten an diesem Punkt den gleichen Wert haben.

::grafico{f="5*x-4;3*x+2" punti="3,11,pieno" segmenti="3,0,3,11" xmin=-1 xmax=6 ymin=-8 ymax=24 legenda="y = 5x - 4;y = 3x + 2" titolo="Die Geraden $y = 5x - 4$ und $y = 3x + 2$ schneiden sich im Punkt $(3, 11)$. Damit hat die Gleichung $5x - 4 = 3x + 2$ die Lösung $x = 3$"}

:::

## Gleichungen mit Brüchen

:::teorema{#equazioni-con-denominatori titolo="Nenner beseitigen"}
Wenn eine Polynomgleichung Brüche mit numerischen Nennern enthält, multiplizieren Sie *alle* Terme auf beiden Seiten mit dem am wenigsten verbreiteten Vielfachen der Nenner. Das kleinste gemeinsame Vielfache ist ungleich Null, so dass nach dem zweiten Prinzip die resultierende Gleichung dem Original entspricht und keine Brüche mehr enthält.

Zum Beispiel in der Gleichung
$$
\frac{x}{2} + \frac{x}{3} = 5
$$
Das am wenigsten verbreitete Vielfache der Nenner ist $\operatorname{mcm}(2, 3) = 6$. Da $6 \cdot \dfrac{x}{2} = 3x$ und $6 \cdot \dfrac{x}{3} = 2x$ erhalten Sie
$$
\begin{aligned}
3x + 2x &= 30 \\[6pt]
5x &= 30 \\[6pt]
x &= 6 .
\end{aligned}
$$
Die Überprüfung gibt $\dfrac{6}{2} + \dfrac{6}{3} = 3 + 2 = 5$.
:::

:::esempio{titolo="Zähler mit mehreren Gliedern"}
Wir lösen
$$
\frac{x + 4}{3} - \frac{x - 1}{2} = 1 .
$$
Das gemeinsame Mehrfachmindeste der Nenner ist $6$. Nach der Multiplikation durch $6$ wird das erste Glied $2\,(x + 4)$ und der zweite wird $3\,(x - 1)$. Der Faktor $3$ vervielfacht beide Terme des Zählers $x - 1$. Das Minuszeichen vor dem Bruch ändert dann das Vorzeichen beider Terme:
$$
\begin{aligned}
2\,(x + 4) - 3\,(x - 1) &= 6 \\[6pt]
2x + 8 - 3x + 3 &= 6 \\[6pt]
-x &= 6 - 11 \\[6pt]
-x &= -5 \\[6pt]
x &= 5 .
\end{aligned}
$$
Der letzte Schritt folgt, indem beide Seiten mit $-1$ multipliziert werden. Die Überprüfung gibt $\dfrac{9}{3} - \dfrac{4}{2} = 3 - 2 = 1$.
:::

:::attenzione
Das am wenigsten verbreitete Vielfache vervielfacht auch die Terme ohne Nenner. In der Gleichung $\dfrac{x}{2} + \dfrac{x}{3} = 5$ gibt das Schreiben $3x + 2x = 5$ $x = 1$ an. Die Überprüfung zeigt den Fehler, weil $\dfrac{1}{2} + \dfrac{1}{3} = \dfrac{5}{6}$, die sich von $5$ unterscheidet.
:::

## Gleichungen mit einer, keiner oder unendlich vielen Lösungen

:::teorema{#tre-casi titolo="Gleichungen mit einer, keiner oder unendlich vielen Lösungen"}
Nach der Vereinfachung nimmt eine lineare Gleichung die Form $a\,x = b$ an. Es gibt drei Fälle.

- Wenn $a \neq 0$, ist die Gleichung **bedingt**. Es hat eine einzige Lösung, $x = \dfrac{b}{a}$.
- Wenn $a = 0$ und $b \neq 0$, ist die Gleichung **inkonsistent**. Wir haben $0 \cdot x = b$, und die linke Seite ist $0$ für jeden $x$, also ist sie nie $b$. Die Gleichung hat keine Lösungen.
- Wenn $a = 0$ und $b = 0$ ist die Gleichung eine **Identität**. Wir haben $0 \cdot x = 0$, was für jeden $x$ gilt, also ist jede Zahl eine Lösung. In diesem Fall ist die ursprüngliche Gleichung eine Identität.

$4x = 8$ ist zum Beispiel bedingt und hat Lösung $x = 2$, die Gleichung $0 \cdot x = 7$ ist inkonsequent, und die Gleichung $0 \cdot x = 0$ ist eine Identität.
:::

:::esempio{titolo="Eine unlösbare Gleichung"}
Wir lösen $3\,(x + 2) - x = 2x + 1$:
$$
\begin{aligned}
3x + 6 - x &= 2x + 1 \\[6pt]
2x + 6 &= 2x + 1 \\[6pt]
2x - 2x &= 1 - 6 \\[6pt]
0 \cdot x &= -5 .
\end{aligned}
$$
Die Gleichung ist **unmöglich**. Mit $x = 0$ gilt die linke Seite $6$ und die rechte Seite $1$; mit $x = 10$ $26$ und $21$. Die linke Seite ist stets um $5$ größer als die rechte.

::grafico{f="2*x+6;2*x+1" xmin=-4 xmax=4 ymin=-6 ymax=14 legenda="y = 2x + 6;y = 2x + 1" titolo="Die Geraden $y = 2x + 6$ und $y = 2x + 1$ sind parallel und haben keine gemeinsamen Punkte. Die Gleichung $2x + 6 = 2x + 1$ hat daher keine Lösung"}

:::

:::esempio{titolo="Eine Gleichung mit unendlich vielen Lösungen"}
Wir lösen $4\,(x - 1) + 6 = 2\,(2x + 1)$:
$$
\begin{aligned}
4x - 4 + 6 &= 4x + 2 \\[6pt]
4x + 2 &= 4x + 2 \\[6pt]
0 \cdot x &= 0 .
\end{aligned}
$$
Die Gleichung ist eine **Identität**, und jede Zahl ist eine Lösung. Wenn $x = 1$, beide Seiten $6$ und $x = -2$ gleich $-6$ sind.
:::

:::attenzione
Eine Gleichung mit Lösung $x = 0$ ist bedingt. In der Gleichung $3x + 4 = x + 4$ erhalten wir $2x = 0$, also $x = \dfrac{0}{2} = 0$. Die Überprüfung gibt $4 = 4$. Diese Gleichung hat die Lösung $0$, während eine inkonsequente Gleichung keine Lösungen hat.
:::

## Bruchgleichungen

:::definizione{#equazione-fratta titolo="Bruchgleichung"}
Eine Gleichung wird hier **rational** genannt, wenn das Unbekannte in mindestens einem Nenner erscheint. Zum Beispiel
$$
\frac{3}{x} = \frac{1}{x - 2}
$$
ist eine rationale Gleichung. Ein Bruch mit Null im Nenner ist nicht definiert. Daher schreiben wir, wie wir im Kapitel über Factoring gesehen haben, die **domain Restriktionen**, das heißt die Bedingungen, die alle Nenner ungleich Null machen. Mit anderen Worten, die Definitionsmenge-Beschränkungen sagen uns, welche Zahlen wir $x$ ersetzen können.
:::

:::teorema{#risoluzione-equazione-fratta titolo="Eine Bruchgleichung lösen"}
Wir lösen eine rationale Gleichung in vier Schritten.

1. Schreiben Sie die Einschränkungen der Definitionsmenge.
2. Multiplizieren Sie beide Seiten durch das am wenigsten verbreitete Vielfache der Nenner, was unter den Definitionsmenge-Beschränkungen nicht Null ist. Dies gibt eine Polynomgleichung.
3. Lösen Sie die Polynomgleichung.
4. Überprüfen Sie die Lösung mit den Einschränkungen der Definitionsmenge. Eine Lösung, die einen Nenner Null macht, ist **discarded**, das heißt, sie ist unzulässig.

Für die Gleichung $\dfrac{3}{x} = \dfrac{1}{x - 2}$ sind die Nenner $x$ und $x - 2$ und beide müssen ungleich Null sein:
$$
\begin{cases}
x \neq 0 \\
x \neq 2
\end{cases}
$$
Durch Multiplikation beider Seiten mit $x\,(x - 2)$ erhalten Sie
$$
\begin{aligned}
3\,(x - 2) &= x \\[6pt]
3x - 6 &= x \\[6pt]
2x &= 6 \\[6pt]
x &= 3 .
\end{aligned}
$$
Die Zahl $3$ unterscheidet sich von $0$ und von $2$, so dass sie zulässig ist. Die Substitution ergibt $\dfrac{3}{3} = 1$ und $\dfrac{1}{3 - 2} = 1$.

::grafico{assi=0 uguale=1 linee="-1.5,0 5.5,0;5.3,0.1 5.5,0 5.3,-0.1;-1,-0.08 -1,0.08;0,-0.08 0,0.08;1,-0.08 1,0.08;2,-0.08 2,0.08;3,-0.08 3,0.08;4,-0.08 4,0.08;5,-0.08 5,0.08" punti="0,0,vuoto;2,0,vuoto;3,0,pieno" etichette="-1.12,-0.4,−1;-0.05,-0.4,0;0.95,-0.4,1;1.95,-0.4,2;2.95,-0.4,3;3.95,-0.4,4;4.95,-0.4,5;5.45,0.25,x" xmin=-1.8 xmax=5.9 ymin=-0.7 ymax=0.5 titolo="Bei der Gleichung $\dfrac{3}{x} = \dfrac{1}{x - 2}$ sind $x = 0$ und $x = 2$ ausgeschlossen (offene Kreise). Die Lösung $x = 3$ (ausgefüllter Punkt) unterscheidet sich von den ausgeschlossenen Werten und ist zulässig"}

:::

:::attenzione
Die Lösung der Polynomgleichung kann ein ausgeschlossener Wert sein. In der Gleichung $\dfrac{x}{x - 2} = \dfrac{2}{x - 2}$ ist die Definitionsmengenbeschränkung $x \neq 2$. Die Multiplikation um $x - 2$ ergibt $x = 2$, was genau der ausgeschlossene Wert ist. Die Zahl $2$ in die ursprüngliche Gleichung zu ersetzen, ergibt $\dfrac{2}{0}$, was undefiniert ist. Deshalb verwerfen wir die Lösung, und die rationale Gleichung ist **inkonsistent**.
:::

:::richiamo{titolo="Differenz zweier Quadrate"}
Für alle Werte von $a$ und $b$ haben wir $a^2 - b^2 = (a + b)(a - b)$.
:::

:::esempio{titolo="Einen Nenner faktorisieren"}
Wir lösen
$$
\frac{1}{x - 1} + \frac{1}{x + 1} = \frac{6}{x^2 - 1} .
$$
Durch den Unterschied der Quadrate, $x^2 - 1 = (x - 1)(x + 1)$, so dass die kleinste gemeinsame Vielfache der Nenner ist $(x - 1)(x + 1)$. Dieses Produkt ist Null, wenn jeder Faktor Null ist, so dass die Definitionsmenge-Restriktionen
$$
\begin{cases}
x \neq 1 \\
x \neq -1
\end{cases}
$$
Wenn wir beide Seiten mit $(x - 1)(x + 1)$ multiplizieren, wird das erste Glied $x + 1$, der zweite wird $x - 1$, und die rechte Seite wird $6$:
$$
\begin{aligned}
(x + 1) + (x - 1) &= 6 \\[6pt]
2x &= 6 \\[6pt]
x &= 3 .
\end{aligned}
$$
Die Zahl $3$ erfüllt die Einschränkungen der Definitionsmenge, so dass sie zulässig ist. Die Substitution ergibt $\dfrac{1}{2} + \dfrac{1}{4} = \dfrac{3}{4}$ und $\dfrac{6}{8} = \dfrac{3}{4}$.
:::

## Umstellen von Formeln

:::definizione{#formule-inverse titolo="Umgestellte Formel"}
Eine Formel ist eine Gleichheit, die mehrere Mengen betrifft. Die durchschnittliche Geschwindigkeit $v$ auf einer Reise ist beispielsweise die zurückgelegte Strecke $s$ geteilt durch die Reisezeit $t$:
$$
v = \frac{s}{t} .
$$
Wenn wir alle außer einer der Mengen kennen, behandeln wir die fehlende Menge als das Unbekannte und lösen sie mit den Äquivalenzprinzipien. Die Formel wird als **neu angeordnete Formel** bezeichnet. Mit anderen Worten, eine umgeordnete Formel gibt die gewünschte Menge direkt.

Die Multiplikation beider Seiten um $t$, das ist nicht Null, ergibt $s = v \cdot t$. Wir teilen dann beide Seiten durch $v$, mit $v \neq 0$, um
$$
t = \frac{s}{v} .
$$
Ein Zug fährt $300$ km mit einer Durchschnittsgeschwindigkeit von $120$ km/h. Die Fahrzeit beträgt $t = \dfrac{300}{120} = \dfrac{5}{2}$ Stunden, das heißt $2$ Stunden und $30$ Minuten.
:::

:::esempio{titolo="Höhe eines Rechtecks"}
Die Fläche eines Rechtecks mit Basis $b$ und Höhe $h$ ist $A = b \cdot h$. Die beiden Seiten durch $b$ zu teilen, was ungleich Null ist, gibt die neu angeordnete Formel $h = \dfrac{A}{b}$. Ein Rechteck mit Fläche $24$ cm² und der Grundseite $6$ cm hat dann Höhe $h = \dfrac{24}{6} = 4$ cm.

::grafico{assi=0 uguale=1 poligoni="0,0 6,0 6,4 0,4" linee="0,0 6,0 6,4 0,4 0,0" etichette="2.2,-0.7,b = 6 cm;6.3,1.9,h;2,1.9,A = 24 cm²" xmin=-1 xmax=8 ymin=-1.3 ymax=4.6 titolo="Das Rechteck hat den Flächeninhalt $A = 24$ cm² und die Grundseite $b = 6$ cm. Seine Höhe beträgt daher $h = \dfrac{24}{6} = 4$ cm"}

:::

:::esempio{titolo="Eine Formel mit einem festen Betrag"}
Ein Taxi kostet $3$ Euro zu Beginn einer Fahrt plus $2$ Euro pro Kilometer. Die Kosten für eine Fahrt von $k$ Kilometern sind $C = 3 + 2k$. Um $k$ zu lösen, subtrahieren wir $3$ von beiden Seiten, um $C - 3 = 2k$ zu erhalten. Wir teilen beide Seiten durch $2$:
$$
k = \frac{C - 3}{2} .
$$
Eine Fahrt mit $19$ Euro kostet $k = \dfrac{19 - 3}{2} = \dfrac{16}{2} = 8$ km. Die Überprüfung gibt $3 + 2 \cdot 8 = 19$.
:::

## Vom Text zur Gleichung

:::osservazione{#impostare-un-problema titolo="Eine Sachaufgabe ansetzen"}
Viele alltägliche Probleme können mit einer linearen Gleichung gelöst werden. Das Verfahren hat fünf Schritte.

1. Wählen Sie das Unbekannte. Normalerweise $x$ ist die Menge, die das Problem verlangt, oder eine Menge, aus der die anderen direkt folgen. Geben Sie an, was $x$ repräsentiert und geben Sie seine Maßeinheit.
2. Die anderen Mengen in dem Problem in Bezug auf $x$ ausdrücken.
3. Schreiben Sie eine Gleichung für die Aussage, die die Mengen bezieht.
4. Lösen Sie die Gleichung.
5. Überprüfen Sie, ob die Lösung im Problem Sinn macht und schreiben Sie die Antwort in einem Satz. Eine Anzahl von Personen oder Objekten ist eine natürliche Zahl, ein Alter ist positiv, und Preise und Längen sind positiv.

Wenn zum Beispiel dreimal eine Zahl plus $8$ $35$ entspricht, bezeichnen wir die Zahl durch $x$ und schreiben $3x + 8 = 35$. Also $3x = 27$ und $x = 9$. Die Überprüfung gibt $3 \cdot 9 + 8 = 35$.
:::

:::esempio{#traduzione-del-testo titolo="Von Wörtern zu Symbolen"}
Bestimmte Ausdrücke treten häufig in Wortproblemen auf.

- Das Doppelte, das Dreifache und die Hälfte einer Zahl $x$ sind $2x$, $3x$ und $\dfrac{x}{2}$.
- Eine um $5$ erhöhte Zahl ist $x + 5$, und eine um $4$ verringerte Zahl ist $x - 4$.
- Der Satz "Anna ist $7$ Jahre älter als Bruno" wird $A = B + 7$ und der Satz "Anna ist dreimal so alt wie Bruno" wird $A = 3B$.
- $30\%$ einer Zahl $x$ ist $\dfrac{30}{100}\,x$, wie wir im Kapitel über Dezimalstellen und Prozentsätze gesehen haben.
:::

:::esempio{#numeri-consecutivi titolo="Aufeinanderfolgende Zahlen"}
Zwei natürliche Zahlen werden **konsekutiv** genannt, wenn die zweite die erste um $1$ erhöht ist, wie in $15$ und $16$. Wir können daher drei aufeinanderfolgende Zahlen als $x$, $x + 1$ und $x + 2$ schreiben.

Wir suchen drei aufeinanderfolgende Zahlen mit Summe $48$. Die Gleichung ist
$$
\begin{aligned}
x + (x + 1) + (x + 2) &= 48 \\[6pt]
3x + 3 &= 48 \\[6pt]
3x &= 45 \\[6pt]
x &= 15 .
\end{aligned}
$$
Die Zahlen sind $15$, $16$, und $17$, und tatsächlich $15 + 16 + 17 = 48$. Mit einer Summe von $50$ würden wir $3x = 47$ erhalten, also $x = \dfrac{47}{3}$, was keine natürliche Zahl ist. Daher haben keine drei aufeinanderfolgenden natürlichen Zahlen Summe $50$.
:::

## Aufgaben zu Alter, Preisen und Wegstrecken

:::esempio{#problemi-eta titolo="Altersaufgaben"}
Ein Vater ist $30$ Jahre alt und sein Sohn ist $6$ Jahre alt. Wir suchen die Anzahl der Jahre, bis der Vater dreimal so alt ist wie sein Sohn. $x$ sind die Jahre. In $x$ Jahren wird der Vater $30 + x$ Jahre alt sein und sein Sohn $6 + x$ Jahre alt sein, weil beide Altersklassen um den gleichen Betrag zunehmen. Die Gleichung ist
$$
\begin{aligned}
30 + x &= 3\,(6 + x) \\[6pt]
30 + x &= 18 + 3x \\[6pt]
30 - 18 &= 3x - x \\[6pt]
12 &= 2x \\[6pt]
x &= 6 .
\end{aligned}
$$
In $6$ Jahren wird der Vater $36$ Jahre alt sein und sein Sohn $12$, und tatsächlich $36 = 3 \cdot 12$.
:::

:::esempio{#problemi-prezzi titolo="Aufgaben zu Preisen"}
Eine Gruppe kauft $12$ Filmkarten für insgesamt $81$ Euro. Ein Vollpreis-Ticket kostet $8$ Euro und ein ermäßigtes Ticket kostet $5$ Euro. $x$ sind die Anzahl der Vollpreis-Tickets, so dass die Anzahl der ermäßigten Tickets $12 - x$ ist. Die Kosten für jede Art von Ticket ist die Anzahl der Tickets mal der Preis von einem, so
$$
\begin{aligned}
8x + 5\,(12 - x) &= 81 \\[6pt]
8x + 60 - 5x &= 81 \\[6pt]
3x &= 21 \\[6pt]
x &= 7 .
\end{aligned}
$$
Die Zahl $7$ ist eine natürliche Zahl zwischen $0$ und $12$, so dass die Lösung Sinn ergibt. Die Karten sind $7$ und die Ermäßigungen $5$; tatsächlich $56 + 25 = 81$. Wenn man die Anzahl der Geringgestellten als unbekannt wählt, ergibt sich eine andere Gleichung mit derselben Antwort.

Wir können Rabattprobleme mit der gleichen Methode lösen. Ein Paar Schuhe aus dem $30\%$ kostet $56$ Euro. Wenn $x$ der ursprüngliche Preis ist, ist der Rabatt $\dfrac{30}{100}\,x$ und der ermäßigte Preis $x - \dfrac{30}{100}\,x = \dfrac{70}{100}\,x$. Aus der Gleichung $\dfrac{70}{100}\,x = 56$ erhalten wir $x = 56 \cdot \dfrac{100}{70} = 80$ Euro.
:::

:::esempio{#problemi-percorsi titolo="Wegaufgaben"}
Zwei Länder A und B nicht weit $15$ km. Anna fährt von A zu B bis $4$ km/h und gleichzeitig fährt Bruno mit dem Fahrrad von B nach A bis $16$ km/h. Man sucht nach, wie lange sie sich treffen. Es zeigt sich mit $x$ Zeit in Stunden. Für die Formel $s = v \cdot t$, in $x$ Stunden geht Anna $4x$ km und Bruno $16x$ km. Wenn sie sich treffen, ist die Summe der beiden Streckenabschnitte gleich der Entfernung zwischen den Ländern, also
$$
\begin{aligned}
4x + 16x &= 15 \\[6pt]
20x &= 15 \\[6pt]
x &= \frac{15}{20} = \frac{3}{4} .
\end{aligned}
$$
Sie treffen sich nach $\dfrac{3}{4}$ Stunden, das heißt nach $45$ Minuten. Anna hat $4 \cdot \dfrac{3}{4} = 3$ km und Bruno $16 \cdot \dfrac{3}{4} = 12$ km zurückgelegt, und zwar $3 + 12 = 15$.

::grafico{assi=0 uguale=1 linee="0,0 15,0;0,-0.25 0,0.25;15,-0.25 15,0.25;3,-0.15 3,0.15" punti="0,0,pieno;15,0,pieno;3,0,pieno" vettori="0.3,1.3,2.6,1.3;14.7,1.3,4,1.3" etichette="-0.9,0.55,paese A;13.6,0.55,paese B;1.9,0.55,incontro;0.9,-0.7,3 km;8.0,-0.7,12 km;0.4,1.65,4 km/h;10.2,1.65,16 km/h" xmin=-1.5 xmax=16.5 ymin=-1.3 ymax=2.2 titolo="Anna startet in A mit $4$ km/h und Bruno in B mit $16$ km/h. Nach $\dfrac{3}{4}$ Stunden hat Anna $3$ km und Bruno $12$ km zurückgelegt. Dann treffen sie sich"}

:::
