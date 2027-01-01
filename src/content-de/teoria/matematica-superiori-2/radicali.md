---
titolo: "Reelle Zahlen und Wurzeln"
sommario: "Reelle Wurzeln, Definitionsbereiche, teilweises Wurzelziehen, Rationalmachen des Nenners und rationale Exponenten mit exakten Proben und Vorzeichenvergleichen."
---

## Rationale und irrationale Zahlen

:::definizione{#reali titolo="Rationale und irrationale Zahlen"}
Eine Zahl heißt **rational**, wenn sie sich als Bruch $\dfrac pq$ schreiben lässt, wobei $p$ und $q$ ganze Zahlen sind und $q\ne0$ gilt. Zum Beispiel ist $\dfrac38$ rational. Durch die Division $3:8$ erhält man die Dezimaldarstellung $0{,}375$. Die Dezimaldarstellung einer rationalen Zahl ist entweder endlich wie bei $0{,}375$ oder **periodisch**. Dann wiederholt sich eine Ziffernfolge immer wieder wie bei $\dfrac13=0{,}333\ldots$

Die **reellen Zahlen** sind alle Zahlen, die eine Dezimalerweiterung, Beendigung oder unendlich haben. Reale Zahlen, die nicht rational sind, werden **irrational** genannt. Ihre Dezimalerweiterung ist unendlich und wiederholt sich nicht.

Ein **radial**ist ein Ausdruck wie $\sqrt2$, der aus dem Wurzelzeichen und der Zahl besteht, die unter ihm geschrieben wurde, das heißt**radikierend**. Die **Quadratwurzel** $\sqrt a$ einer Zahl $a\ge0$ (das Symbol $\ge$ wird "größer oder gleich" gelesen) ist die positive oder Nullzahl, deren Quadrat $a$ ist. Zum Beispiel $\sqrt9=3$, weil $3\ge0$ und $3^2=9$.

Die Diagonale eines Quadrats mit der Seite $1$ hat die Länge $\sqrt2$. Tatsächlich teilt die Diagonale das Quadrat in zwei rechtwinklige Dreiecke, deren Katheten Länge $1$ haben. Durch Pythagoras' Satz ist das Quadrat der Diagonale $1^2+1^2=2$, also ist die Diagonale die positive Zahl, deren Quadrat $2$ ist. Seine genaue Messung ist die radikale $\sqrt2$. Die Zahlen $1{,}41$ und $1{,}42$ Sie sind eine Näherung für Fehler und eine Übertreibung, weil
$$
1{,}41^2=1{,}9881<2,\qquad 1{,}42^2=2{,}0164>2.
$$
Von diesen Quadraten folgen $1{,}41<\sqrt2<1{,}42$, weil die Zahl mit dem kleinsten Quadrat zwischen den nicht negativen Zahlen auch das kleinste ist. Diese Eigenschaft wird im letzten Abschnitt des Kapitels nachgewiesen.

::struttura{linee="0,0 2,0 2,2 0,2 0,0;0,0 2,2" riferimento=0 etichette="1,-0.33,1;-0.32,1,1;1.07,1.42,√2" titolo="Die Diagonale eines Einheitsquadrats hat die Länge $\sqrt2$"}
:::

::::teorema{titolo="Quadratwurzeln ganzer Zahlen"}
Ein Ganzer ist ein **perfektes Quadrat**, wenn es das Quadrat eines Ganzen ist, wie $0$, $1$, $4$, $9$, $16$, $25$.

Für eine ganze Zahl $m\ge0$ ist die Wurzel $\sqrt m$ rational, wenn und nur wenn $m$ ein perfektes Quadrat ist. "Wenn und nur wenn" bedeutet, dass die beiden Aussagen entweder wahr oder falsch sind. $\sqrt{25}=5$ ist zum Beispiel rational, $\sqrt2$, $\sqrt3$ und $\sqrt5$ irrational.
:::dimostrazione
Angenommen, $\sqrt m$ ist vernünftig. $\sqrt m=\dfrac pq$ mit $q>0$ und mit dem Bruch in **niedrigsten Termen**, das heißt, mit $p$ und $q$ ohne gemeinsamen Divisor größer als $1$. Zwei ganze Zahlen mit dieser Eigenschaft werden **coprime** genannt.

Wenn man das Quadrat hochhebt, bekommt man $m=\dfrac{p^2}{q^2}$, also $p^2=mq^2$. $q^2$ teilt sich $p^2$.

Die Hauptfaktoren eines Quadrats sind die gleichen wie die seiner Basis. Da $p$ und $q$ keine gemeinsamen Hauptfaktoren haben, haben $p^2$ und $q^2$ auch keine. Eine positive Zahl, die $p^2$ ohne gemeinsame Ausgangsfaktoren mit $p^2$ teilt, ist $1$, dann $q^2=1$ und $q=1$. Daraus folgt, dass $m=p^2$, das heißt, $m$ ein perfektes Quadrat ist.

Wenn dagegen $m=p^2$ für einen ganzen $p$, dann ist $\sqrt m$ die nicht-negative Zahl zwischen $p$ und $-p$. Diese ganze Zahl ist rational.
:::
::::

:::esempio{titolo="Wie sich die Rationalität beim Rechnen ändern kann"}
Die Wurzel $\sqrt2$ ist irrational durch das vorangegangene Theorem, weil $2$ ist nicht ein perfektes Quadrat. Andere Fälle folgen aus dieser Tatsache.

- Der Punkt $3\sqrt2$ ist irrational. Wenn es gleich einer rationalen Zahl $r$ wäre, dann wäre $\sqrt2=\dfrac r3$ rational, weil der Quotient von zwei rationalen Zahlen rational ist.
- Das Produkt aus zwei irrationalen Zahlen kann rational sein. $\sqrt8=2\sqrt2$ ist zum Beispiel irrational und $\sqrt2\cdot\sqrt8=\sqrt{16}=4$.
- Die Summe von zwei irrationalen Zahlen kann auch rational sein. Tatsächlich gilt $\sqrt2+(5-\sqrt2)=5$. Der zweite **term** (Zusatz der Summe) $5-\sqrt2$ ist irrational. Wenn es gleich einer rationalen Zahl $r$ wäre, dann wäre $\sqrt2=5-r$ rational, weil die Differenz von zwei rationalen Zahlen rational ist, im Widerspruch zu dem vorherigen Beweis.
:::

## Wurzeln mit geradem und ungeradem Wurzelexponenten

:::definizione{#definizione titolo="Wert eines reellen Wurzelterms"}
Der **index** einer Wurzel ist die ganze $n\ge2$ geschriebene kleine auf dem Wurzelzeichen, wie die $3$ in $\sqrt[3]8$. Bei Index $2$ wird der Index nicht geschrieben, also bezeichnet $\sqrt a$ die Quadratwurzel.

Wenn $n$ gleich und $a\ge0$ ist, bedeutet das Symbol $\sqrt[n]{a}$ die einzigartige nichtnegative Nummer $r$, die $r^n=a$ zufrieden stellt. Es wird auch als **Hauptwurzel** bezeichnet. Zum Beispiel $\sqrt[4]{16}=2$, weil $2\ge0$ und $2^4=16$; auch $(-2)^4=16$, aber die Hauptwurzel ist der nichtnegative Wert $2$. Wenn $a<0$, die Gleichwertigkeits-Indexwurzel keine reelle Zahl ist, weil eine gleichmäßige Potenz einer reellen Zahl immer größer oder gleich Null ist, wie in $(-3)^2=9$.

Wenn $n$ seltsam ist, ist $\sqrt[n]{a}$ die einzigartige reelle Zahl $r$ mit $r^n=a$ und sie ist für jede reelle Zahl $a$ definiert. Das Ergebnis hat das gleiche Vorzeichen wie $a$, weil eine ungerade Kraft das Vorzeichen der Basis bewahrt. Zum Beispiel $\sqrt[3]{-8}=-2$, weil $(-2)^3=(-2)\cdot(-2)\cdot(-2)=-8$. Die Wurzel von Null ist Null für sowohl gerade als auch ungerade Indizes.
:::

:::esempio{titolo="Eine Wurzel und die Lösungen einer Gleichung"}
Die Gleichung $u^2=4$ hat zwei Lösungen, $-2$ und $2$, weil $(-2)^2=4$ und $2^2=4$. Die Wurzel $\sqrt4$ ist dagegen eine einzige Zahl, $2$, nämlich die nichtnegative Lösung.

Auf dem Graphen von $y=x^2$ sind die beiden Lösungen die **horizontalen Koordinaten**($x$-Koordinaten) der Punkte $A=(-2,4)$ und $B=(2,4)$, die die gleiche**vertikale Koordinaten** ($y$-Koordinate) haben, gleich $4$. Das Schaubild von $y=\sqrt x$ enthält den Punkt $C=(4,2)$, weil $\sqrt4=2$. Die Koordinaten von $B$ wechseln, ergibt $C$, so dass in der Abbildung $B$ und $C$ symmetrisch gegenüber der Geraden $y=x$ sind. In der gleichen Weise ist der Graph der Wurzel die Reflexion, über diese Linie, von nur dem Zweig der Parabel mit $x\ge0$. Deshalb gibt die Wurzel einen einzigen Wert an.

::grafico{f="x^2;sqrt(x);x" xmin=-2.6 xmax=4.8 ymin=-0.65 ymax=5.3 punti="-2,4,pieno,A;2,4,pieno,B;4,2,pieno,C" legenda="y=x^2;y=\sqrt{x};y=x" titolo="Zum Wert $4$ gehört die Quadratwurzel $2$"}
:::

## Bedingungen für die Definitionsmenge

:::osservazione{#dominio titolo="Welche Terme müssen definiert sein?"}
Die **domain** eines Ausdrucks, der eine Variable $x$ enthält, ist die Menge der reellen Zahlen, die, ersetzt durch $x$, eine reelle Zahl geben. Die Bedingungen, die es bestimmen, werden **domain Bedingungen** genannt.

- Ein Gleichindexradikal erfordert, dass sein Radikand definiert und größer oder gleich Null ist.
- Wenn dieser Wurzelterme der gesamte Nenner eines Bruchs ist, muss sein Wert auch ungleich Null sein, da die Teilung durch Null nicht definiert ist. Eine gerade Indexwurzel ist nur Null, wenn ihr Radikand Null ist, so dass die Bedingung ein streng positives Radikand wird ($>0$).
- Ein Kurd-Index-Radikal setzt keine besondere Einschränkung auf das Zeichen seines Radikand, aber der Radikand muss noch definiert werden.

Die Wurzel $\sqrt{2x-6}$ existiert, wenn der Radikand nicht negativ ist:
$$
2x-6\ge0\iff 2x\ge6\iff x\ge3.
$$
Das Symbol $\iff$ wird als "gleichwertig" bezeichnet. Im zweiten Schritt $6$ wird zu beiden Seiten hinzugefügt, und im dritten werden beide Seiten durch $2$ geteilt, was positiv ist. Bei $x=3$ ergibt die Wurzel $\sqrt0=0$. Der Gegenpol $\dfrac1{\sqrt{2x-6}}$ hat die Wurzel in seinem Nenner, also benötigt er $2x-6>0$, das heißt $x>3$. In Intervallnotation werden die beiden Domains $[3,+\infty)$ und $(3,+\infty)$ geschrieben. Das Symbol $[$ zeigt an, dass der Endpunkt $3$ enthalten ist, das Symbol $($, dass es ausgeschlossen ist, und $+\infty$ (plus Unendlichkeit) zeigt an, dass das Intervall ohne Ende nach rechts weitergeht.

In der Abbildung gehört der Punkt $A=(3,0)$ zum Diagramm der Wurzel. Die gestrichelte vertikale Gerade $x=3$ markiert den vom Gegenwert ausgeschlossenen Wert. Der Punkt $B=\left(\dfrac72,1\right)$ gehört zu beiden Graphen, denn bei $x=\dfrac72$ entspricht der Radikand $7-6=1$, also die Wurzel und ihr Gegenwert gleich $1$.

::grafico{f="sqrt(2*x-6);1/sqrt(2*x-6)" xmin=-0.6 xmax=7.4 ymin=-0.6 ymax=3.6 punti="3,0,pieno,A;3.5,1,pieno,B" asintoti="x=3" legenda="y=\sqrt{2x-6};y=\dfrac1{\sqrt{2x-6}}" titolo="Für die Wurzel ist $x=3$ zulässig. Ihr Kehrwert schließt diesen Wert aus"}
:::

:::esempio{titolo="Ein Quotient unter der Wurzel"}
Für $\sqrt{\dfrac{x-1}{x+2}}$ muss der Quotient definiert und größer oder gleich Null sein. Der Nenner $x+2$ ist bei $-2$ Null, also ist $x=-2$ ausgeschlossen. Der Zähler $x-1$ ist Null bei $1$, wobei der Nenner $3$ und der Quotient Null ist. Die Zahlen $-2$ und $1$ teilen die Zahlenzeile in drei Intervalle. In jedem einzelnen werden die Vorzeichen der beiden Faktoren abgelesen. Der Quotient ist positiv, wenn die Faktoren dasselbe Zeichen und negativ haben, wenn sie entgegengesetzte Vorzeichen haben.

| Bereich | $x-1$ | $x+2$ | Quotient |
| --- | --- | --- | --- |
| $x<-2$ | $-$ | $-$ | $+$ |
| $-2<x<1$ | $-$ | $+$ | $-$ |
| $x>1$ | $+$ | $+$ | $+$ |

Der Definitionsbereich ist $(-\infty,-2)\cup[1,+\infty)$. Das Symbol $-\infty$ (minus unendlich) zeigt an, dass das erste Intervall ohne Ende nach links weitergeht, und das Symbol $\cup$ (Union) zeigt an, dass die Zahlen der beiden Intervalle zusammen genommen werden. Der Wert $-2$ ist ausgeschlossen und $1$ ist enthalten. $x=-3$ gehört zum linken Zweig und gibt der Punkt $(-3,2)$ in der Abbildung an:
$$
\frac{-3-1}{-3+2}=\frac{-4}{-1}=4,\qquad\sqrt4=2.
$$
Die gestrichelte vertikale Gerade markiert den ausgeschlossenen Wert $-2$. Bei sehr großen oder sehr negativen $x$ wird der Quotient nahe an $1$ herangeführt und der Graph kommt nahe an die gestrichelte horizontale Gerade $y=1$ heran.

::grafico{f="sqrt((x-1)/(x+2))" xmin=-7 xmax=7 ymin=-0.5 ymax=3.2 punti="-3,2;1,0,pieno,A" asintoti="x=-2;y=1" legenda="y=\sqrt{\dfrac{x-1}{x+2}}" titolo="Die Wurzel ist links von $-2$ und ab $1$ definiert"}
:::

:::esempio{titolo="Bedingungen für zwei verschachtelte Wurzeln"}
Im Ausdruck $\sqrt{2-\sqrt x}$ ist eine Wurzel in der anderen enthalten.

- Die innere Wurzel $\sqrt x$ benötigt $x\ge0$.
- Die äußere Wurzel benötigt $2-\sqrt x\ge0$, das heißt $\sqrt x\le2$.

Für $x\ge0$ sind beide Seiten von $\sqrt x\le2$ nicht negativ. Unter nicht negativen Zahlen, squaring bewahrt Ordnung, so $\sqrt x\le2$ entspricht $x\le4$. Diese beiden Bedingungen müssen zusammen gelten:
$$
\begin{cases}
x\ge0\\
x\le4
\end{cases}
$$
Daher ist die Domäne das Intervall $[0,4]$, wobei beide Endpunkte enthalten sind. Bei $x=4$ ist die innere Wurzel $2$ und die äußere Wurzel $\sqrt{2-2}=0$.
:::

:::osservazione{titolo="Der Nenner kann mehrere Glieder enthalten"}
Wenn der Nenner eine Summe oder einen Unterschied ist, wird die Überprüfung in zwei Schritten durchgeführt. Zuerst wird überprüft, dass jedes Radikal existiert, dann ist der ganze Nenner ungleich Null.

- In $\dfrac1{\sqrt x+1}$ benötigt die Wurzel $x\ge0$. Der Nenner $\sqrt x+1$ ist immer größer oder gleich $1$, also ist er nie Null. Der Eingang $x=0$ ist ebenfalls erlaubt, da dort der Nenner $1$ entspricht.
- In $\dfrac1{\sqrt x-1}$ benötigt die Wurzel wieder $x\ge0$. Der Nenner ist Null, wenn $\sqrt x=1$, das heißt, bei $x=1$. $x=1$ ist daher ausgeschlossen, wo die Wurzel existiert, aber der Unterschied Null ist.

Im reziproken $\dfrac1{\sqrt[3]{x-2}}$ hat die Wurzel einen ungeraden Index, also existiert sie für jeden $x$. Es reicht daher aus, $x=2$ auszuschließen, wenn der Nenner $\sqrt[3]0=0$ entspricht. Bei $x=1$ ist die Wurzel im Nenner $\sqrt[3]{-1}=-1$, also der Wert des Gegenwerts $-1$.
:::

## Teilweises Wurzelziehen und Kürzen des Wurzelexponenten

::::teorema{#semplificazione titolo="Quadratische Faktoren und Betrag"}
Der **Betrag**(oder **modulus**) $|k|$ einer Zahl $k$ ist die Zahl selbst ohne ihr Zeichen: $|k|=k$ wenn $k\ge0$ und $|k|=-k$ wenn $k<0$. Zum Beispiel $|5|=5$ und $|-5|=5$. $|k|$ ist die Entfernung von $k$ von $0$, $|x-3|$ die Entfernung von $x$ von $3$.

Für $a\ge0$ und jede reelle Zahl $k$ (in den Symbolen $k\in\mathbb R$, wobei $\mathbb R$ die Zahl der reellen Zahlen bezeichnet),
$$
\sqrt{k^2a}=|k|\sqrt a.
$$
Ein Faktor außerhalb der Wurzel auf diese Weise zu bringen, wird **ausführen** der Faktor genannt. Insbesondere mit $a=1$ haben wir $\sqrt{x^2}=|x|$ für jede reelle Zahl $x$. Zum Beispiel $\sqrt{(-3)^2}=\sqrt9=3=|-3|$.
:::dimostrazione
$\sqrt{k^2a}$ ist eine eindeutige nichtnegative Zahl, deren Quadrat $k^2a$ ist. Zwei Fakten zur Nummer $|k|\sqrt a$ werden daher geprüft.

- Es ist nicht negativ, weil es das Produkt von zwei nicht negativen Zahlen ist.
- Sein Quadrat ist $(|k|\sqrt a)^2=|k|^2(\sqrt a)^2=k^2a$, weil $|k|^2=k^2$ und $(\sqrt a)^2=a$.

$|k|\sqrt a$ hat daher beide Eigenschaften, die die Quadratwurzel von $k^2a$ charakterisieren, also entspricht sie dieser Wurzel.
:::
::::

:::esempio{titolo="Teilweises Wurzelziehen bei verschiedenen Koeffizienten und Wurzelexponenten"}
Um einen Faktor herauszunehmen, wird der Radikand als ein Produkt mit einem Quadrat geschrieben. Da $72=36\cdot2=6^2\cdot2$, hat es
$$
\sqrt{72}=\sqrt{6^2\cdot2}=6\sqrt2.
$$
Wenn der Faktor von der Variable abhängt, erscheint der Betrag außerhalb der Wurzel:
$$
\sqrt{18x^2}=\sqrt{(3x)^2\cdot2}=|3x|\sqrt2=3|x|\sqrt2.
$$
Bei $x=-2$ ergibt dies $3\cdot2\sqrt2=6\sqrt2$.

Die Reihenfolge der Operationen gibt unterschiedliche Bedingungen.

- In $(\sqrt x)^2$ wird zuerst die Wurzel berechnet, so dass man sich auf $x\ge0$ beschränkt und $x$ erhält.
- In $\sqrt{x^2}$ wird das Quadrat zuerst genommen, und es ist nicht negativ für alle $x$. Der Ausdruck ist daher auch bei $x=-2$ definiert, wobei sein Wert $\sqrt4=2$ ist.

**Verringerung des Index** bedeutet, ein Wurzelterm mit einem kleineren Index zu schreiben. Mit einem positiven Radikand werden der Index und der Exponent des Radikand durch die gleiche Zahl geteilt. Zum Beispiel $\sqrt[4]9=\sqrt[4]{3^2}=\sqrt3$, weil $\sqrt3$ positiv und $(\sqrt3)^4=3^2=9$ ist.

Wenn der Radikand eine Variable enthält, wird eine Indexänderung an der Definition überprüft. Die Wurzel $\sqrt[3]{|x|}$ ist nicht negativ und ihre sechste Macht ist
$$
\left(\sqrt[3]{|x|}\right)^6=\left(\left(\sqrt[3]{|x|}\right)^3\right)^2=|x|^2=x^2.
$$
Daraus folgt, dass $\sqrt[6]{x^2}=\sqrt[3]{|x|}$ für jede echte $x$. Der Betrag ist notwendig, denn bei $x=-8$ haben wir $\sqrt[6]{(-8)^2}=\sqrt[6]{64}=2$, wohingegen $\sqrt[3]{-8}=-2$. In der Abbildung sind diese Werte die Punkte $A=(-8,2)$ und $B=(-8,-2)$. Für $x\ge0$ stimmen die beiden Schaubilder überein, wie unter Punkt $(8,2)$.

::grafico{f="cbrt(abs(x));cbrt(x)" xmin=-10 xmax=10 ymin=-2.8 ymax=2.8 punti="-8,2,pieno,A;-8,-2,pieno,B;8,2" legenda="y=\sqrt[6]{x^2};y=\sqrt[3]{x}" titolo="Die sechste Wurzel aus $x^2$ bleibt auch für $x<0$ nichtnegativ"}
:::

:::attenzione{titolo="Ein verschwindender Faktor kann einen isolierten Punkt übrig lassen"}
Der Radikand $x^2(x-1)$ ist das Produkt von $x^2$, das immer größer oder gleich Null ist, und $x-1$. Das Produkt ist in zwei Fällen nicht negativ.

- Für $x\ge1$, weil beide Faktoren nicht negativ sind.
- Für $x=0$, weil der Faktor $x^2$ Null ist und daher das Produkt $0\cdot(-1)=0$ entspricht.

Der Faktor $x^2$ ist mit der Form $|x|\sqrt{x-1}$ versehen, die nur für $x\ge1$ definiert ist, weil sie $\sqrt{x-1}$ enthält. Die beiden Formen sind sich einig, dass Intervall, aber die ursprüngliche Formel erlaubt auch $x=0$. In der Abbildung ist dies der Punkt $A=(0,0)$, ein **isolierter Punkt**, das heißt ein Punkt, der vom Rest des Diagramms getrennt ist, der bei $B=(1,0)$ beginnt.

::grafico{f="sqrt(x*x*(x-1))" xmin=-1.5 xmax=4.0 ymin=-0.65 ymax=7.5 punti="0,0,pieno,A;1,0,pieno,B;2,2" legenda="y=\sqrt{x^2(x-1)}" titolo="Auch $0$ gehört zum Definitionsbereich, obwohl $x-1$ dort negativ ist"}
:::

## Rechnen mit Wurzeln

::::teorema{#operazioni titolo="Produkte und Quotienten von Wurzeln mit gleichem Wurzelexponenten"}
Zwei Wurzelterme mit demselben Index werden wie in $\sqrt3\cdot\sqrt{12}=\sqrt{36}=6$ durch Multiplikation ihrer Radikanden multipliziert. Für einen geraden Index $n$, davon ausgehen $a,b\ge0$. Mit ungeradem Index werden alle Realisten $a,b$ zugegeben. Dann gilt
$$
\sqrt[n]{a}\sqrt[n]{b}=\sqrt[n]{ab}.
$$
Wenn auch $b\ne0$, dann $\dfrac{\sqrt[n]a}{\sqrt[n]b}=\sqrt[n]{\dfrac ab}$. Zum Beispiel $\dfrac{\sqrt{75}}{\sqrt3}=\sqrt{25}=5$.
:::dimostrazione
Das Produkt $\sqrt[n]a\sqrt[n]b$ wird auf die Potenz $n$ angehoben. Für Regel $(xy)^n=x^ny^n$ wird $(\sqrt[n]a)^n(\sqrt[n]b)^n=ab$ erreicht.

- Wenn $n$ sogar ist, sind beide Faktoren nicht negativ, so dass das Produkt auch nicht negativ ist. Die einzige nichtnegative Zahl, deren $n$. Potenz $ab$ ist, ist $\sqrt[n]{ab}$, also ist das Produkt gleich.
- Wenn $n$ seltsam ist, gibt es nur eine reelle Zahl, deren $n$ste Potenz $ab$ ist, nämlich $\sqrt[n]{ab}$, also ist das Produkt gleich ihm.

Für den Quotient gilt dasselbe Argument mit Regel $\left(\dfrac xy\right)^n=\dfrac{x^n}{y^n}$, nachdem er bestätigt hat, dass der Nenner ungleich Null ist.
:::
::::

:::esempio{titolo="Nach dem teilweisen Wurzelziehen zusammenfassen"}
Zwei Wurzelterme sind **ähnliche Radikale**, wenn sie den gleichen Index und den gleichen Radikand haben, wie $4\sqrt3$ und $-2\sqrt3$. Die Zahlen $4$ und $-2$, die sie multiplizieren, werden **Koeffizienten** genannt. Wie Wurzelterme durch Hinzufügen ihrer Koeffizienten hinzugefügt werden, genauso wie Monome sind. Wurzelterme mit verschiedenen Radikanden können nach dem Herausnehmen von Faktoren wie Wurzelterme werden:
$$
\begin{aligned}
\sqrt{48}-\sqrt{12}+\sqrt8
&=\sqrt{16\cdot3}-\sqrt{4\cdot3}+\sqrt{4\cdot2}\\[6pt]
&=4\sqrt3-2\sqrt3+2\sqrt2\\[6pt]
&=(4-2)\sqrt3+2\sqrt2\\[6pt]
&=2\sqrt3+2\sqrt2.
\end{aligned}
$$
Die Terme in $\sqrt3$ haben die Koeffizienten $4$ und $-2$ und werden kombiniert. Der Term in $\sqrt2$ hat einen anderen Radikand, so dass er eine separate Gruppe bildet.

Die Wurzel einer Summe unterscheidet sich von der Summe der Wurzeln. Zum Beispiel $\sqrt{9+16}=\sqrt{25}=5$, während $\sqrt9+\sqrt{16}=3+4=7$.
:::

:::attenzione{titolo="Ein Produkt unter einer Wurzel kann eine größere Definitionsmenge haben"}
Das Produkt $\sqrt{x-1}\sqrt{x+2}$ erfordert beide Faktoren zu existieren:
$$
\begin{cases}
x-1\ge0\\
x+2\ge0
\end{cases}
\iff
\begin{cases}
x\ge1\\
x\ge-2
\end{cases}
\iff x\ge1.
$$
Der radikale $\sqrt{(x-1)(x+2)}$ erfordert nur das Produkt $(x-1)(x+2)$, um nicht negativ zu sein. Dies geschieht für $x\ge1$ und auch für $x\le-2$, weil auf diesem Intervall beide Faktoren negativ oder null sind und ihr Produkt nicht negativ ist. Zum Beispiel ist bei $x=-3$ das Produkt $(-4)\cdot(-1)=4$ und seine Quadratwurzel $2$, während die beiden separaten Wurzeln $\sqrt{-4}$ und $\sqrt{-1}$ nicht real sind. Die Gleichheit $\sqrt{x-1}\sqrt{x+2}=\sqrt{(x-1)(x+2)}$ gilt daher nur für $x\ge1$.
:::

:::esempio{titolo="Definitionsmenge eines Quotienten nach dem Vereinfachen"}
Im Quotient $\dfrac{\sqrt{x^2-1}}{\sqrt{x-1}}$ ist der Nenner eine Wurzel, also benötigt er $x-1>0$, d.h. $x>1$. Die Zählerfaktoren als Unterschied der Quadrate, $x^2-1=(x-1)(x+1)$. Für $x>1$ sind beide Faktoren positiv, so dass die Bedingung $x>1$ auch für den Zähler ausreicht. Bei den erlaubten Eingaben wird die Quotientenregel verwendet und der Faktor $x-1$, der nicht Null ist, wird gestrichen:
$$
\begin{aligned}
\frac{\sqrt{x^2-1}}{\sqrt{x-1}}
&=\sqrt{\frac{(x-1)(x+1)}{x-1}}\\[6pt]
&=\sqrt{x+1}.
\end{aligned}
$$
Alleine das letzte Radikal würde für $x\ge-1$ definiert. Der ursprüngliche Quotient ist jedoch nicht für $x\le1$ definiert; bei $x=1$ zum Beispiel entspricht der Nenner $\sqrt{x-1}$ Null. Daher können die Werte der endgültigen Form nur unter Beibehaltung der Beschränkung $x>1$ verwendet werden.
:::

## Einen einzelnen Wurzelterm im Nenner rational machen

:::definizione{#razionalizzazione titolo="Ein Faktor zur Ergänzung einer Potenz"}
**rationalisieren** Ein Bruch ist, die Wurzelterme aus ihrem Nenner zu entfernen. Mit einem numerischen Nenner ist das Ziel eine äquivalente Bruch, das heißt, einer mit dem gleichen Wert, der einen rationalen Nenner hat. Der Zähler und Nenner werden mit demselben Nicht-Null-Faktor multipliziert, so dass der Wert des Quotienten erhalten bleibt. Zum Beispiel Multiplikation mit $\sqrt3$,
$$
\frac4{\sqrt3}=\frac{4\sqrt3}{\sqrt3\cdot\sqrt3}=\frac{4\sqrt3}{3}.
$$

Für Index $n$, betrachten einen Nenner $\sqrt[n]{b^r}$ gebildet aus einer Potenz einer positiven rationalen Zahl $b$, mit $1\le r<n$. Es wird mit $\sqrt[n]{b^{n-r}}$ multipliziert. Das Produkt ist
$$
\sqrt[n]{b^r}\cdot\sqrt[n]{b^{n-r}}=\sqrt[n]{b^{r+n-r}}=\sqrt[n]{b^n}=b,
$$
weil die Exponenten hinzufügen und ihre Summe $n$ ist. Der neue Nenner ist daher die rationale Zahl $b$.
:::

:::esempio{titolo="Rationalmachen bei einer Kubikwurzel"}
Der Nenner ist $\sqrt[3]9=\sqrt[3]{3^2}$. Unter der Kubikwurzel gibt es zwei Faktoren von $3$, während die dritte Potenz $3^3$ drei benötigt. Der fehlende Faktor ist daher $\sqrt[3]3$, was positiv ist. Der Zähler und Nenner werden mit diesem Faktor multipliziert.
$$
\begin{aligned}
\frac{5}{\sqrt[3]9}
&=\frac{5\sqrt[3]3}{\sqrt[3]{9\cdot3}}\\[6pt]
&=\frac{5\sqrt[3]3}{\sqrt[3]{27}}\\[6pt]
&=\frac{5\sqrt[3]3}{3}.
\end{aligned}
$$
Wenn der Nenner von $x$ abhängt, überprüft man, ob der gewählte Faktor definiert ist und nicht Null für jeden Wert in der Domäne, da sonst die Multiplikation die Domäne ändern würde. $\dfrac1{\sqrt x}$ ist beispielsweise für $x>0$ definiert. Auf dieser Domain $\sqrt x\ne0$ und $\sqrt x\cdot\sqrt x=x$ kann $\dfrac1{\sqrt x}$ als $\dfrac{\sqrt x}{x}$ umgeschrieben werden.
:::

:::esempio{titolo="Vorzeichen eines ungeraden Nenners"}
Für den Nenner $\sqrt[3]{-2}$ wird der Faktor $\sqrt[3]4$ gewählt, weil $(-2)\cdot4=-8=(-2)^3$ ein Würfel ist. Der neue Nenner ist die Kubikwurzel von $-8$, die $-2$ ist.
$$
\frac1{\sqrt[3]{-2}}
=\frac{\sqrt[3]4}{\sqrt[3]{-8}}
=\frac{\sqrt[3]4}{-2}
=-\frac{\sqrt[3]4}{2}.
$$
Der gewählte Faktor ist positiv, so dass das Ergebnis das gleiche Vorzeichen wie der ursprüngliche Quotient hat. Beide sind negativ, weil $\sqrt[3]{-2}<0$. Die Methode verwendet die Kubikwurzel der negativen Zahl $-8$, die existiert, weil der Index seltsam ist.
:::

## Der konjugierte Term

::::teorema{#coniugato titolo="Produkt einer Summe und der zugehörigen Differenz"}
$u$ und $v$ seien echte Ausdrücke. Die Summe $u+v$ und die Differenz $u-v$ werden **Konjugate** genannt, wenn sie einen Nenner rationalisieren. $\sqrt5+\sqrt2$ und $\sqrt5-\sqrt2$ sind zum Beispiel Konjugate. Ihr Produkt ist
$$
(u+v)(u-v)=u^2-v^2.
$$
Wenn $u$ und $v$ quadratische Wurzeln sind, enthalten die Quadrate $u^2$ und $v^2$ keine Wurzeln mehr, so dass dieses Produkt die Wurzelterme aus einem Nenner von zwei Termen entfernt.
:::dimostrazione
Mit der Verteilungseigenschaft wird jeder Term des ersten Ausdrucks mit jedem Term des zweiten multipliziert:
$$
(u+v)(u-v)=u^2-uv+vu-v^2.
$$
Die gemischten Terme $-uv$ und $vu$ sind Gegensätze und kündigen an. Das bleibt $u^2$ und $-v^2$. Wenn $u=\sqrt a$ und $v=\sqrt b$ mit $a,b\ge0$, dann $u^2=a$ und $v^2=b$, so ist das Ergebnis $a-b$.
:::
::::

:::esempio{titolo="Eine Wurzeldifferenz im Nenner"}
Für $\dfrac1{\sqrt5-\sqrt2}$ ist der Konjugat des Nenners $\sqrt5+\sqrt2$, was positiv und damit ungleich Null ist. Der Zähler und Nenner werden mit ihm multipliziert:
$$
\frac1{\sqrt5-\sqrt2}
=\frac{\sqrt5+\sqrt2}{(\sqrt5-\sqrt2)(\sqrt5+\sqrt2)}
=\frac{\sqrt5+\sqrt2}{5-2}
=\frac{\sqrt5+\sqrt2}{3}.
$$
Die gleiche Methode funktioniert für jeden Nicht-Null-Nennator $\sqrt a-\sqrt b$. In diesem Fall $\sqrt a\ne\sqrt b$, so dass mindestens eine der beiden Wurzeln positiv ist. Ihre Summe ist dann positiv, also ist sie ein nicht Nullfaktor für jeden Input in des Bruchssdomäne.
:::

:::attenzione{titolo="Der konjugierte Term einer Summe kann null werden"}
Der Bruch $\dfrac1{\sqrt x+2}$ ist für $x\ge0$ definiert, da der Nenner $\sqrt x+2$ mindestens $2$ beträgt. Das Konjugat $\sqrt x-2$ dagegen ist bei $x=4$ Null, weil $\sqrt4=2$. An diesem Punkt entspricht der ursprüngliche Bruch $\dfrac1{2+2}=\dfrac14$. für $x\ge0$ und $x\ne4$,
$$
\frac1{\sqrt x+2}
=\frac{\sqrt x-2}{(\sqrt x+2)(\sqrt x-2)}
=\frac{\sqrt x-2}{x-4}.
$$
Die neue Formel ist nicht definiert bei $x=4$, wo der Nenner $x-4$ Null ist. Die Form mit Nenner $x-4$ benötigt daher den separaten Wert $\dfrac14$ bei $x=4$, um die gesamte Originalfunktion darzustellen. In der Abbildung markiert der offene Punkt $A=\left(4,\dfrac14\right)$ den Wert, der allein aus der neu geschriebenen Formel fehlt. Der Punkt $B=\left(0,\dfrac12\right)$ ist der Wert bei $x=0$, bei dem der ursprüngliche Nenner $2$ entspricht.

::grafico{f="1/(sqrt(x)+2)" xmin=-1.25 xmax=11 ymin=-0.09 ymax=0.65 punti="4,0.25,vuoto,A;0,0.5,pieno,B" legenda="y=\dfrac{\sqrt{x}-2}{x-4}\quad(x\ge0,\ x\ne4)" titolo="Beim Quotienten mit Nenner $x-4$ entfällt der Punkt $(4,\dfrac14)$"}
:::

## Potenzen mit rationalen Exponenten

::::teorema{#potenze titolo="Eine Potenz für jeden rationalen Exponenten"}
Ein fraktionierter Exponent bezeichnet eine Wurzel. Der Nenner des Exponenten ist der Index der Wurzel und der Zähler der Exponent des Radikand. Für $a>0$, eine ganze Zahl $p$ und eine positive ganze Zahl $q$ definieren
$$
a^{\frac pq}=\sqrt[q]{a^p}=(\sqrt[q]a)^p.
$$
Zum Beispiel $4^{\frac32}=(\sqrt4)^3=2^3=8$. Für $q=1$ ist dies die übliche Ganzzahlleistung $a^p$. Der Wert hängt nur von der Zahl $\dfrac pq$ ab und ist unabhängig von dem für das Schreiben verwendeten Bruch. Zum Beispiel $8^{\frac13}=\sqrt[3]8=2$ und $8^{\frac26}=\sqrt[6]{64}=2$.
:::dimostrazione
Die beiden Formen, die eine Wurzel enthalten, sind positive Zahlen. Auf die Potenz $q$ erhöht, beide geben $a^p$:
$$
\left(\sqrt[q]{a^p}\right)^q=a^p,\qquad
\left((\sqrt[q]a)^p\right)^q=\left((\sqrt[q]a)^q\right)^p=a^p.
$$
Es gibt nur eine positive Zahl, deren $q$. Macht $a^p$ ist (Eindeutigkeit der positiven Wurzel), also stimmen die beiden Formen zusammen.

Wenn $\dfrac pq=\dfrac rs$ mit $s>0$, dann $ps=rq$ und $a^{\frac rs}$ positiv ist. Die Erhöhung der beiden Potenzen auf $qs$ gibt
$$
\left(a^{\frac pq}\right)^{qs}=\left(\left(a^{\frac pq}\right)^q\right)^s=(a^p)^s=a^{ps},\qquad
\left(a^{\frac rs}\right)^{qs}=\left(\left(a^{\frac rs}\right)^s\right)^q=(a^r)^q=a^{rq}.
$$
Da $ps=rq$ sind die beiden Ergebnisse gleich. Durch die Eindeutigkeit der positiven Wurzel des Index $qs$, $a^{\frac pq}$ und $a^{\frac rs}$ sind auch gleich.
:::
::::

:::esempio{titolo="Negativer Exponent und Wahl der Basis"}
Ein negatives Exponent bezeichnet das gegenseitige, das heißt $a^{-m}=\dfrac1{a^m}$. Die Berechnung von $27^{-\frac23}$ nimmt zuerst die Gegenseitigkeit, dann die Kubikwurzel $\sqrt[3]{27}=3$ und schließlich das Quadrat:
$$
27^{-\frac23}=\frac1{27^{\frac23}}=\frac1{\left(\sqrt[3]{27}\right)^2}=\frac1{3^2}=\frac19.
$$
Die Definition kann auf Basis Null für positive Exponenten erweitert werden, indem $0^{\frac pq}=0$ gesetzt wird, wenn $p>0$ und $q>0$. Ein negatives Exponent mit Nullbasis würde die gegenseitige Null erfordern, die nicht definiert ist.

Der vorstehende Nachweis stützt sich auf eine positive Basis, und diese Einschränkung ist notwendig. $\sqrt[q]{a^p}$ sowieso mit $a=-8$ zu verwenden, würden die äquivalenten Brüche $\dfrac13$ und $\dfrac26$ unterschiedliche Werte geben. Tatsächlich
$$
\sqrt[3]{-8}=-2,\qquad\sqrt[6]{(-8)^2}=\sqrt[6]{64}=2.
$$
:::

:::esempio{titolo="Zwei Potenzen mit gleicher Basis vergleichen"}
Für $x>0$ gilt $x^{\frac32}=\sqrt{x^3}=\sqrt{x^2\cdot x}=x\sqrt x$. $x^{\frac32}$ wird also durch Multiplikation von $\sqrt x=x^{\frac12}$ mit $x$ gewonnen.

- Wenn $0<x<1$, das Produkt für $x$ den positiven Wert $\sqrt x$ senkt, weil $x$ weniger als $1$ ist. Also gilt $x^{\frac32}<x^{\frac12}$.
- Wenn $x>1$, multiplizieren mit $x$ macht es größer. Also gilt $x^{\frac32}>x^{\frac12}$.
- Bei $x=1$ sind beide Potenzen gleich $1$ und auf dem Diagramm treffen sie auf Punkt $A=(1,1)$.

Zum Beispiel in $x=2{,}25$ haben Sie $\sqrt{2{,}25}=1{,}5$ und $2{,}25\cdot1{,}5=3{,}375$; sind die beiden Punkte rechts markiert. Der Ursprung gehört zu beiden Graphen, weil wir für positive Exponenten $0^{\frac pq}=0$ gesetzt haben.

::grafico{f="sqrt(x);x*sqrt(x)" xmin=-0.35 xmax=2.85 ymin=-0.3 ymax=4.75 punti="0,0,pieno;1,1,pieno,A;2.25,1.5,pieno;2.25,3.375,pieno" legenda="y=x^{\frac12};y=x^{\frac32}" titolo="Bei $x=1$ stimmen die beiden Potenzen überein und ihre Reihenfolge kehrt sich um"}
:::

:::osservazione{titolo="Potenz einer Potenz mit rationalem Exponenten"}
Auch bei rationalen Exponenten wird eine Potenz einer Macht berechnet, indem die Exponenten multipliziert werden. Zum Beispiel $8^{\frac23}=(\sqrt[3]8)^2=2^2=4$ und $\left(8^{\frac23}\right)^{\frac12}=\sqrt4=2$. Die Multiplikation der Exponenten ergibt $\dfrac23\cdot\dfrac12=\dfrac13$, also direkt $8^{\frac13}=2$.

Im Allgemeinen, lassen $a>0$ und lassen $\dfrac pq$ und $\dfrac rs$ zwei Exponenten mit $q,s>0$ sein. Die beiden positiven Zahlen $(a^{\frac pq})^{\frac rs}$ und $a^{\frac{pr}{qs}}$ geben beide $a^{pr}$, wenn sie auf die Potenz $qs$ erhöht. Für die zweite folgt dies aus der Definition. Die erste, auf die Potenz $s$ erhöht, gibt $(a^{\frac pq})^r$; die Erhöhung auf die Potenz $q$ gibt $(a^p)^r=a^{pr}$. Durch die Eindeutigkeit der positiven Wurzel des Index $qs$ sind die beiden Ausdrücke gleich.
:::

## Anordnung und exakte Vergleiche

:::osservazione{#confronti titolo="Quadrate nach einer Vorzeichenprüfung vergleichen"}
Unter den nicht negativen Zahlen, squaring bewahrt Ordnung. Wenn $0\le u<v$, dann
$$
v^2-u^2=(v-u)(v+u)>0,
$$
weil beide Faktoren positiv sind. Tatsächlich $v-u>0$ seit $u<v$, und $v+u>0$ seit $v>0$. Also gilt $u^2<v^2$.

Das Gegenteil gilt auch für die. Wenn $u^2<v^2$ für zwei nichtnegative Zahlen, dann $u<v$. $u\ge v$ ist nämlich unmöglich, denn nach der vorhergehenden Regel würde sie $u^2\ge v^2$ geben.

Mit dieser Regel können zwei positive Wurzelterme verglichen werden, ohne sie anzunähern. Zum Beispiel $2\sqrt3<3\sqrt2$, weil die Quadrate $(2\sqrt3)^2=4\cdot3=12$ und $(3\sqrt2)^2=9\cdot2=18$ und $12<18$ sind.

Um die negativen Zahlen $-2\sqrt3$ und $-3\sqrt2$ zu bestellen, beginnen Sie mit dem Vergleich ihrer positiven Gegensätze, $2\sqrt3<3\sqrt2$. Die Multiplikation einer Ungleichung um $-1$ auf beiden Seiten kehrt seine Richtung um, also $-2\sqrt3>-3\sqrt2$.
:::

:::osservazione{titolo="Mithilfe dritter Potenzen vergleichen"}
Cubing bewahrt Ordnung unter allen reellen Zahlen.

- Wenn $0\le u<v$, das Produkt $(v-u)(v^2+uv+u^2)$ $v^3-u^3$ entspricht. Der erste Faktor ist positiv und der zweite positiv, weil $v^2>0$ und die beiden anderen Terme nicht negativ sind. Also gilt $u^3<v^3$.
- Für zwei negative Zahlen nehmen Sie ihre positiven Gegensätze, vergleichen Sie ihre Würfel und ändern Sie die Zeichen wieder, seit $(-u)^3=-u^3$.
- Wenn die Zahlen auf den gegenüberliegenden Seiten von Null sind, ist der Würfel der negativen Zahl negativ und der Würfel der anderen ist nicht negativ, so ist die Reihenfolge erhalten.

Das gleiche gilt für Kubikwurzeln, da der Würfel $\sqrt[3]a$ $a$ beträgt. Zum Beispiel $\sqrt[3]{-9}<-2$, weil der Würfel von $\sqrt[3]{-9}$ $-9$ ist, der Würfel von $-2$ $-8$ und $-9<-8$.
:::

:::esempio{titolo="Eine Summe zweier Wurzeln abschätzen"}
Die Summe $\sqrt7+\sqrt2$ kann ohne Rundung zwischen $4$ und $5$ platziert werden.

- Da $7<9$, es ist $\sqrt7<\sqrt9=3$. Da $2<4$, es ist $\sqrt2<\sqrt4=2$. Hinzufügen gibt $\sqrt7+\sqrt2<3+2=5$.
- Für die untere Grenze wird das Quadrat der Summe mit der Formel für das Quadrat eines Binomial berechnet, $(u+v)^2=u^2+2uv+v^2$:
$$
(\sqrt7+\sqrt2)^2=7+2\sqrt7\sqrt2+2=9+2\sqrt{14}.
$$
Jetzt $2\sqrt{14}>7$, weil beide Zahlen positiv sind und ihre Quadrate $4\cdot14=56$ und $49$ sind. Das Quadrat der Summe ist somit größer als $9+7=16=4^2$. Da die Summe positiv ist, folgt daraus der $\sqrt7+\sqrt2>4$.
:::

:::esempio{titolo="Wurzeldifferenzen vergleichen"}
Der Unterschied zwischen zwei nahe gelegenen Wurzeln kann mit dem Konjugat neu geschrieben werden. Für $x\ge0$ ist die Summe $\sqrt{x+1}+\sqrt x$ positiv, so dass der Zähler und Nenner mit ihm multipliziert werden kann:
$$
\begin{aligned}
\sqrt{x+1}-\sqrt x
&=\frac{(\sqrt{x+1}-\sqrt x)(\sqrt{x+1}+\sqrt x)}{\sqrt{x+1}+\sqrt x}\\[6pt]
&=\frac{(x+1)-x}{\sqrt{x+1}+\sqrt x}\\[6pt]
&=\frac1{\sqrt{x+1}+\sqrt x}.
\end{aligned}
$$
Mit $x$ nimmt die Wurzel im Nenner zu, so dass der Nenner steigt und der gegenseitige Rückgang. $\sqrt5-\sqrt4$ entspricht beispielsweise $x=4$ und $\sqrt{50}-\sqrt{49}$ $x=49$. Da $4<49$, es ist $\sqrt5-\sqrt4>\sqrt{50}-\sqrt{49}$. Punkt $A$ des Diagramms entspricht $x=0$, wobei der Unterschied $\sqrt1-\sqrt0=1$ beträgt.

::grafico{f="sqrt(x+1)-sqrt(x)" xmin=-0.7 xmax=12 ymin=-0.25 ymax=1.23 punti="0,1,pieno,A" legenda="y=\sqrt{x+1}-\sqrt{x}" titolo="Die Differenz ist positiv und nimmt ab, weil die Summe im Nenner des gleichwertigen Terms wächst"}
:::
