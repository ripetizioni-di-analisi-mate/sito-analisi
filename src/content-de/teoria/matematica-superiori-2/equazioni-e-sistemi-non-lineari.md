---
titolo: "Nichtlineare Gleichungen und Gleichungssysteme"
sommario: "Faktorisierung, biquadratische Gleichungen, Wurzel- und Betragsgleichungen, Gleichungssysteme und Lösungsprobe."
---

## Eine Gleichung durch Faktorisieren lösen

::::teorema{#fattorizzazione titolo="Nullproduktregel"}
Die **Faktoren** eines Produkts sind die Terme, die miteinander multipliziert werden. In $x(x-3)(x+3)$ sind die Faktoren $x$, $x-3$ und $x+3$. Eine **Wurzel** oder **Lösung** einer Gleichung ist ein Wert der Unbekannten, für den die Gleichung stimmt. Die **Definitionsmenge** umfasst alle Werte der Unbekannten, für die sämtliche Terme definiert sind.

Die Eigenschaft **Nullprodukt** besagt, dass, wenn zwei oder mehr Faktoren in der betreffenden Domäne definiert sind, ihr Produkt Null genau ist, wenn mindestens ein Faktor Null ist. Die **linke Seite** einer Gleichung ist der Ausdruck links vom Vorzeichen $=$, und die **rechte Seite** ist die rechte. Daher wird eine Gleichung, deren rechte Seite Null ist, durch das Schreiben der linken Seite als Produkt und die Einstellung eines Faktors zu einer Zeit gleich Null gelöst.
:::dimostrazione
Wenn ein Faktor Null ist, dann ist das Produkt gleich Null, denn jede Zahl multipliziert mit Null gibt Null.

Umgekehrt, $a$ und $b$ zwei Faktoren mit $ab=0$ und annehmen $a\ne0$. Die Vervielfachung beider Seiten durch die reziproke $\dfrac1a$ ergibt $\dfrac1a\cdot ab=\dfrac1a\cdot0$, d.h. $b=0$. Daher ist mindestens einer der beiden Faktoren Null. Bei drei oder mehr Faktoren wird dasselbe Argument wiederholt, das Produkt der ersten Faktoren wird als ein einziger Faktor behandelt.
:::
::::

:::esempio{titolo="Jeder Faktor ergibt einen Fall"}
In $x^3-9x=0$ wir **Faktor heraus** $x$, das heißt, wir schreiben es einmal vor dem, was von den beiden Termen bleibt. Dann wird $x^2-9$ mit der **Differenz der Quadrate** $a^2-b^2=(a-b)(a+b)$ mit $a=x$ und $b=3$ eingerechnet:

$$
\begin{aligned}
x^3-9x&=x(x^2-9)\\[6pt]
&=x(x-3)(x+3)=0.
\end{aligned}
$$

Jeder Faktor gibt eine Wurzel: $x=0$, dann $x-3=0$, also $x=3$, und schließlich $x+3=0$, also $x=-3$. Der **Lösungsmenge** ist daher $\{-3,0,3\}$. Die drei Lösungen im Diagramm sind die **Ascassis** (koordiniert $x$) der drei Punkte, an denen die Kurve auf die Achse $x$ trifft.

Die Division durch $x$ am Anfang würde $x^2=9$ geben und die Wurzel Null würde verloren gehen. Division von $x$ macht nur für $x\ne0$ Sinn, so dass wir nach der Prüfung des Falles $x=0$ getrennt teilen.

::grafico{f="x^3-9*x" xmin=-3.8 xmax=3.8 ymin=-14 ymax=14 punti="-3,0,pieno;0,0,pieno;3,0,pieno" titolo="Die drei linearen Faktoren bestimmen drei Schnittpunkte mit der Achse"}
:::

:::osservazione{titolo="Verschiedene Nullstellen und ihre Vielfachheiten"}
In $x^2(x-2)^3=0$ gibt es zwei verschiedene Wurzeln, $0$ und $2$. Der Faktor $x$ tritt zweimal auf, weil $x^2=x\cdot x$ und der Faktor $x-2$ dreimal auftreten. Die Anzahl der Male, die der Faktor einer Wurzel auftritt, ist die **Vielfachheit** der Wurzel: Null hat Vielfachheit $2$ und die Zahl $2$ hat Vielfachheit $3$. Die Summe der Vielfachheiten, $2+3=5$, ist der **Grad** des Polynoms, das heißt sein höchster Exponent. Der Koeffizient des höchsten Grades ist der **führende Koeffizient**; wenn er $1$ entspricht, ist das Polynom **monisch**, wie in $x(x+1)(x-2)=x^3-x^2-2x$.

Bei Null ist $x^2$ auf beiden Seiten positiv, bei $(x-2)^3$ negativ. Das Produkt ist daher links und rechts von $0$ negativ, so dass der Graph die Achse bei $0$ berührt und unter ihr bleibt. Über $2$ ändert sich das Vorzeichen des Würfelfaktors, während $x^2$ positiv bleibt, so dass der Graph die Achse kreuzt. Im Allgemeinen berührt der Graph an einer Wurzel der sogar Vielfachheit die Achse, ohne sie zu überqueren, und an einer Wurzel der ungeraden Vieldeutigkeit kreuzt er sie. Zählfaktoren unterscheiden sich in der Vielfachheit von der Anzahl der Wurzeln.
:::

## Biquadratische Gleichungen

::::teorema{#biquadratiche titolo="Von der Unbekannten zu ihrem Quadrat und zurück"}
Eine Gleichung **biquadratisch** hat die Form $ax^4+bx^2+c=0$ mit $a\ne0$: sie enthält nur $x^4$, $x^2$ und eine Zahl. Da $x^4=(x^2)^2$ führen wir das **Hilfsbuch** $t=x^2$ ein und die Gleichung wird in $t$ quadratisch:

$$
at^2+bt+c=0.
$$

Wir lösen die Gleichung in $t$, halten nur die **nonnegative** Wurzeln, das heißt, diejenigen mit $t\ge0$ und kehren zu $x$ durch Lösung $x^2=t$:

- alle $t>0$ zwei entgegengesetzte Werte, $x=-\sqrt t$ und $x=\sqrt t$, zusammen geschrieben als $x=\pm\sqrt t$ (Lesen Sie "plus oder minus");
- $t=0$ ergibt nur $x=0$;
- $t<0$ gibt keine wirklich $x$.
:::dimostrazione
Für jede reelle Zahl $x$ ist das Quadrat $t=x^2$ nicht negativ und $x^4=(x^2)^2=t^2$. Jede Lösung $x$ gibt daher eine Lösung $t\ge0$ der Gleichung in $t$. Umgekehrt gibt jede Lösung $t>0$ $x=-\sqrt t$ und $x=\sqrt t$, beide mit Quadrat $t$. Der Wert $t=0$ gibt nur $x=0$ an. No $t<0$ ist das Quadrat einer echten Zahl. Diese Fälle erschöpfen die Korrespondenz.
:::
::::

:::esempio{titolo="Vier Lösungen oder nur drei"}
$x^4-5x^2+4=0$ setzen wir $t=x^2$ und erhalten $t^2-5t+4=0$. Die Zahlen $1$ und $4$ haben Summe $5$ und Produkt $4$, also $t^2-5t+4=(t-1)(t-4)$ und die beiden Werte $t$ sind $1$ und $4$. Da sie deutlich und positiv sind, gibt $x^2=1$ $x=\pm1$ und $x^2=4$ $x=\pm2$ an.

In $x^4-4x^2=0$, stattdessen, die Gleichung in $t$ ist $t^2-4t=t(t-4)=0$ und gibt $t=0$ und $t=4$. Von $t=0$ bekommen wir nur $0$ und von $t=4$ bekommen wir $-2$ und $2$, so dass die Lösungen $-2$, $0$ und $2$ sind. Im Graphen berührt die Kurve die Achse bei Null ohne Schaltzeichen, denn $x^4-4x^2=x^2(x^2-4)$ und der Faktor $x^2$ ergibt Null-Vielfachheit zwei.

::grafico{f="x^4-4*x^2" xmin=-2.65 xmax=2.65 ymin=-5 ymax=10 punti="-2,0,pieno;0,0,pieno;2,0,pieno" titolo="Für t = 0 ergibt sich nur ein x-Wert, für t = 4 ergeben sich zwei"}
:::

:::esempio{titolo="Eine Hilfslösung ohne reellen Wert für x"}
Für $x^4+x^2-2=0$ setzen wir $t=x^2$ und erhalten $t^2+t-2=(t+2)(t-1)=0$, mit $t=-2$ und $t=1$. Der Wert $-2$ muss vor der Aufnahme einer Quadratwurzel abgelehnt werden, da ein Quadrat niemals negativ ist. Von $t=1$ erhalten Sie $-1$ und $1$.

Wenn stattdessen die Hilfsgleichung $(t-3)^2=0$ wäre der Wert $t=3$ eine **doppelte Wurzel**, mit dem Faktor $t-3$ wiederholt zweimal, und es würde immer noch zwei verschiedene reelle Zahlen, $-\sqrt3$ und $\sqrt3$. Die Unterscheidung zwischen den Werten von $t$ und $x$ ist daher auch wichtig, wenn es eine doppelte Wurzel gibt.
:::

:::osservazione{titolo="Den Fall mit drei Lösungen vorab erkennen"}
Eine Zweiquadrate hat genau drei verschiedene reelle Wurzeln, wenn in der Hilfsgleichung Null und eine streng positive Wurzel, d.h. größer als Null, erscheinen.

Null ist eine Wurzel von $at^2+bt+c=0$ genau wenn $c=0$, weil $t=0$ ersetzt Blätter $c=0$. Die Zahl $c$ ist der **konstante Term**, der Term ohne das Unbekannte. Mit diesem konstanten Term faktorisieren wir $t$, d.h. $at^2+bt=t(at+b)$, und die andere Wurzel ist $-\dfrac ba$. Das Kriterium ist daher

$$
\begin{cases}
c=0,\\[4pt]
-\frac ba>0.
\end{cases}
$$

Wenn die andere Wurzel negativ ist oder mit Null übereinstimmt, bleibt nur $x=0$ übrig. Unter keinen Umständen erzeugt ein einzelner positiver Wert von $t$ nur eine reelle Abszisse.
:::

## Gleichungen mit einer Quadratwurzel

::::teorema{#irrazionali titolo="Wann Quadrieren umkehrbar ist"}
Eine Gleichung ist **irrational**, wenn das Unbekannte unter einem Wurzelzeichen erscheint. Der **radicand** ist der Ausdruck unter der Wurzel: $\sqrt{x+6}$ ist der Radikand $x+6$. Das Symbol $\sqrt a$ bezeichnet die **Haupt-Quadratwurzel** von $a$, d.h. die nichtnegative Zahl, deren Quadrat $a$ ist. Zum Beispiel $\sqrt9=3$, obwohl $(-3)^2=9$ auch. Die Notationen $A(x)$ und $B(x)$ bezeichnen zwei Ausdrücke, die $x$ enthalten.

Bei der Definition von $A(x)$ und $B(x)$ entspricht die Gleichung $\sqrt{A(x)}=B(x)$

$$
\begin{cases}
A(x)\ge0,\\
B(x)\ge0,\\
A(x)=B(x)^2.
\end{cases}
$$

Mit der Bedingung $B(x)\ge0$ wird der Schritt **reversibel**, d.h. er ändert nicht die Lösungsmenge.

:::dimostrazione
Eine echte Quadratwurzel existiert, um nicht negativ zu verwurzeln und ihr Wert ist nicht negativ. Wenn also $\sqrt{A(x)}=B(x)$, dann $A(x)\ge0$ und $B(x)\ge0$. Gleiche Zahlen haben gleiche Quadrate, also $A(x)=B(x)^2$.

Wenn dagegen $A(x)=B(x)^2$ und $B(x)\ge0$, dann ist $B(x)$ eine nicht-negative Zahl mit Quadrat $A(x)$. $B(x)$ entspricht somit der Hauptwurzel $\sqrt{A(x)}$.
:::
::::

:::esempio{titolo="Ein Lösungskandidat hat das falsche Vorzeichen"}
In $\sqrt{x+6}=x$, benötigt der Radikand $x+6\ge0$, das heißt $x\ge-6$, und die rechte Seite $x\ge0$. Auf dem Quadrat ist es

$$
\begin{aligned}
x+6&=x^2\\[6pt]
x^2-x-6&=0\\[6pt]
(x-3)(x+2)&=0.
\end{aligned}
$$

Die Werte $3$ und $-2$ sind **candidats**, d.h. Werte, die in der ursprünglichen Gleichung zu überprüfen sind. Kandidat $-2$ erfüllt nur den Bereich der Wurzelterme, aber $\sqrt{-2+6}=\sqrt4=2$, die sich von $-2$. Ein solcher Kandidat heißt **Fremdkandidat**. Kandidat $3$ überprüft als $\sqrt9=3$, also ist die einzige Lösung $x=3$. Die beiden ursprünglichen Kurven haben nur einen Schnittpunkt, den Punkt $P=(3,3)$.

Eine Funktion ist **wachsend**, wenn bei dem Wachstum von $x$ auch ihr Wert wächst, **verringert**, wenn sie abnimmt. Da $\sqrt x$ zunimmt und $2-x$ abnimmt, hat die Gleichung $\sqrt x=2-x$ höchstens eine Lösung, die $x=1$ ist.

::grafico{f="sqrt(x+6);x" legenda="y=\sqrt{x+6};y=x" xmin=-6.7 xmax=5.5 ymin=-3 ymax=5.7 punti="3,3,pieno,P" titolo="Nur x = 3 macht beide Seiten der ursprünglichen Gleichung gleich"}
:::

:::osservazione{titolo="Gleiches Quadrat bei verschiedenen Vorzeichen"}
Die Gleichung $\sqrt{x^2}=x$ hat Domäne $\mathbb R$, den Satz aller reellen Zahlen, weil $x^2\ge0$ für jeden $x$. Die Quadrate würden $x^2=x^2$, also eine **Identität**, also eine Gleichheit für jeden Wert von $x$, ergeben.

Die ursprüngliche Gleichung benötigt noch $x\ge0$, weil die linke Seite der **Betrag** $|x|$ ist. Der Betrag einer Zahl ist die Zahl selbst, wenn sie nicht negativ ist, und ihr Gegenteil, wenn sie negativ ist: $|5|=5$ und $|-3|=3$. Dieses Beispiel zeigt, dass eine transformierte Gleichung sogar eine Identität sein kann, während die ursprüngliche Gleichheit nur auf einem Teil des Bereichs liegt.
:::

:::osservazione{titolo="Wurzeln mit ungeradem Wurzelexponenten"}
Die **kube Wurzel** $\sqrt[3]a$ ist die reelle Zahl, deren Würfel $a$: $\sqrt[3]8=2$ und $\sqrt[3]{-27}=-3$ ist, weil $(-3)^3=-27$. Die echte Kubikwurzel ist das Gegenteil von Kuben auf der ganzen Zahlengerade. Es kann daher negativ sein, und das Kübeln bewahrt Äquivalenz, ohne ein bestimmtes Zeichen auf beiden Seiten zu verlangen, weil verschiedene Zahlen unterschiedliche Würfel haben.

$\sqrt[3]{x-2}=-3$ entspricht zum Beispiel $x-2=(-3)^3=-27$, also $x=-25$. Das gleiche Prinzip gilt, wenn die rechte Seite das Unbekannte enthält. Von $\sqrt[3]x=-x$ folgt $x=(-x)^3=-x^3$, d.h. $x^3+x=x(x^2+1)=0$. Der Faktor $x^2+1$ ist mindestens $1$, also ist die einzige Lösung $0$, die auch die ursprüngliche Gleichung erfüllt.
:::

## Gleichungen mit zwei Wurzeltermen

:::esempio{#due-radicali titolo="Isolieren und die Vorzeichenbedingung beibehalten"}
In $\sqrt{x+1}+\sqrt x=3$ müssen beide Radikanden nicht negativ sein, und $x\ge0$ genügt, da sie auch $x+1\ge0$ impliziert. Wir **isolatieren** den ersten Wurzelterm, das heißt, wir lassen es auf der linken Seite in Ruhe: $\sqrt{x+1}=3-\sqrt x$. Die rechte Seite muss nicht negativ sein, und $3-\sqrt x\ge0$ bedeutet $\sqrt x\le3$, das heißt $x\le9$. Auf der Domain $0\le x\le9$ ist also das Squaring erlaubt.

Rechts ist das **Binom-Quadrat** $(a-b)^2=a^2-2ab+b^2$ mit $a=3$ und $b=\sqrt x$ zu verwenden. Der Term $-2ab=-6\sqrt x$ ist der **Querbegriff**.

$$
\begin{aligned}
x+1&=9-6\sqrt x+x\\[6pt]
\sqrt x&=\frac43\\[6pt]
x&=\frac{16}{9}.
\end{aligned}
$$

Im zweiten Schritt subtrahieren wir $x$ von beiden Seiten, erhalten $6\sqrt x=8$ und teilen durch $6$. Die letzte Quadratur ist reversibel, weil $\dfrac43>0$.

Der Wert gehört zum zulässigen Intervall, und die ursprünglichen Wurzelterme sind $\sqrt{\dfrac{25}{9}}=\dfrac53$ und $\sqrt{\dfrac{16}{9}}=\dfrac43$, mit Summe $3$. Die Erweiterung des Quadrats der Binomial behält die Querlaufzeit, die genau dort ist, wo wir $\sqrt x$ wieder. Im Diagramm markiert das vertikale Strecke bei $x=9$ den Punkt, an dem $y=3-\sqrt x$ die Achse erreicht.

::grafico{f="sqrt(x+1);3-sqrt(x)" legenda="y=\sqrt{x+1};y=3-\sqrt x" xmin=-0.7 xmax=10.6 ymin=-0.6 ymax=4.3 punti="1.777777778,1.666666667,pieno,P;9,0,pieno" segmenti="9,0,9,3.4" titolo="Die Seite mit 3 − √x muss auf oder über der Achse liegen"}
:::

:::attenzione{titolo="Eine Vorzeichenprüfung kann die Rechnung abschließen"}
In $\sqrt{x+4}+\sqrt x=1$ ist die Domain $x\ge0$. Für $x\ge0$ ist der Radikand $x+4$ mindestens $4$, also ist der erste Radikal mindestens $2$, während der andere nicht negativ ist. Ihre Summe beträgt also mindestens $2$ und kann nicht $1$ betragen.

Der erste Wurzelterm, $\sqrt{x+4}=1-\sqrt x$, und das Quadrieren ohne die Zeichen zu überprüfen führt zu

$$
\begin{aligned}
x+4&=1-2\sqrt x+x\\[6pt]
2\sqrt x&=-3\\[6pt]
\sqrt x&=-\frac32.
\end{aligned}
$$

Wieder Squaring würde Kandidaten $\dfrac94$ produzieren, aber die Hauptwurzel kann nicht negativ sein. Das Stoppen an der ersten unmöglichen Bedingung vermeidet den Fremdling.
:::

:::esempio{titolo="Eine Wurzeldifferenz und ein Randwert"}
In $\sqrt{x+4}-\sqrt x=k$ ist der Buchstabe $k$ ein **Parameter**, das heißt eine feste, aber nicht spezifizierte Zahl. Wir suchen Lösungen für $k>0$, mit Domäne $x\ge0$. Nach der Isolierung der ersten Wurzel, $\sqrt{x+4}=k+\sqrt x$, ist die rechte Seite positiv auf der Domäne, weil $k>0$ und $\sqrt x\ge0$. Auf dem Quadrat ist es

$$
\begin{aligned}
x+4&=k^2+2k\sqrt x+x\\[6pt]
4&=k^2+2k\sqrt x\\[6pt]
\sqrt x&=\frac{4-k^2}{2k}.
\end{aligned}
$$

Die Division um $2k$ ist gültig, weil $k>0$ und das Ergebnis $\sqrt x$ entspricht, also muss sie nicht negativ sein. Da der Nenner $2k$ positiv ist, brauchen wir $4-k^2\ge0$, das heißt $k^2\le4$. Bei $k=2$ haben wir $\sqrt x=0$ und die einzige Lösung ist $x=0$. Für $k=1$ hat man $\sqrt x=\dfrac32$ und $x=\dfrac94$. Ersatz gibt $\sqrt{\dfrac{25}{4}}-\sqrt{\dfrac94}=\dfrac52-\dfrac32=1$. Für $k>2$ ist der Wert $\dfrac{4-k^2}{2k}$ negativ, so dass die Vorzeichenbedingung nicht erfüllt ist und es keine Lösungen gibt. Aus diesem Grund gibt es keine zweite Squaring.
:::

## Betrag und Fallunterscheidung

::::teorema{#assoluto titolo="Das Vorzeichen bestimmt den passenden Zweig"}
Das **Argument** eines Betrags ist der Ausdruck in ihm: in $|2x-1|$ ist das Argument $2x-1$. Für $|A(x)|=B(x)$ brauchen wir $B(x)\ge0$, da ein Betrag niemals negativ ist. Dann wird die Domäne in zwei **Zweige** geteilt, das heißt, zwei Teile, auf denen das Argument konstantes Zeichen hat:

- wo $A(x)\ge0$ wir $|A(x)|=A(x)$ haben und wir $A(x)=B(x)$ lösen;
- wo $A(x)<0$ wir $|A(x)|=-A(x)$ haben und wir $-A(x)=B(x)$ lösen.

Jede Lösung muss dem Intervall für ihren Zweig angehören.
:::dimostrazione
Dies ergibt sich aus der Definition des Absolutwerts, der im ersten Fall $A(x)$ ergibt und im zweiten Fall das Gegenteil. Die beiden Fälle decken jeden Punkt im Bereich ab. Wenn $A(x)=0$, beide Ausdrücke gleich Null, so dass Punkt löst die Gleichung nur, wenn $B(x)=0$ als auch.
:::
::::

:::esempio{titolo="Die Zugehörigkeit jeder Lösung zum jeweiligen Zweig prüfen"}
Die Gleichung $|2x-1|=x+2$ erfordert $x+2\ge0$, das heißt $x\ge-2$. Das Argument $2x-1$ ist Null bei $x=\dfrac12$, das die beiden Zweige trennt.

- Auf dem Zweig $x\ge\dfrac12$ ist das Argument nicht negativ, und wir lösen $2x-1=x+2$, was $x=3$ ergibt.
- Auf dem Zweig $-2\le x<\dfrac12$ ist das Argument negativ, also $|2x-1|=1-2x$. Wir lösen $1-2x=x+2$, das heißt $-3x=1$, und finden $x=-\dfrac13$.

Beide Lösungen gehören zu ihren eigenen Intervallen, denn $3\ge\dfrac12$ und $-2\le-\dfrac13<\dfrac12$. Die entsprechenden **ordinate** (Koordinaten $y$), $5$ und $\dfrac53$, sind die gemeinsamen Werte der beiden Seiten an den Punkten, an denen die Diagramme zusammentreffen; die Lösungen sind die Abszisse. Der Punkt $\left(\dfrac12,0\right)$ des Diagramms ist, wo $y=|2x-1|$ Zweig ändert.

::grafico{f="abs(2*x-1);x+2" legenda="y=|2x-1|;y=x+2" xmin=-2.5 xmax=4.15 ymin=-0.7 ymax=7.25 punti="-0.333333333,1.666666667,pieno;3,5,pieno;0.5,0,pieno" titolo="Jede Lösung gehört zu dem Ast, mit dem sie gefunden wurde"}
:::

:::osservazione{titolo="Abstand und Lösungsmenge"}
$|x-2|$ ist die Entfernung zwischen $x$ und $2$. Die Gleichung $|x-2|=3$ fragt daher nach den x-Koordinaten im Abstand $3$ von $2$, nämlich $2-3=-1$ und $2+3=5$. Die beiden Werte sind symmetrisch um $2$, das ist ihr **Mitte** $\dfrac{-1+5}{2}$. Aus dem gleichen Grund, seit $|x+1|=|x-(-1)|$, fragt die Gleichung $|x-3|=|x+1|$ nach dem Punkt gleich weit von $3$ und $-1$, das heißt, ihrem Mittelpunkt $x=\dfrac{3+(-1)}{2}=1$. $3$ mit Nullblättern ersetzen nur $x=2$ und mit einer negativen Zahl gibt es keine Lösungen.

Mit einer variablen rechten Seite kann sich die Anzahl der Lösungen erneut ändern. $|x-1|=x-1$ erfüllt jede $x\ge1$ die Gleichheit, weil das Argument bereits nicht negativ ist, während für $x<1$ die rechte Seite negativ ist. Die Lösung ist daher das Intervall $[1,+\infty)$, bestehend aus allen Zahlen größer oder gleich $1$. Die quadratische Klammer zeigt an, dass $1$ enthalten ist.

Wenn das Unbekannte nur in $|x|$ erscheint, setzen wir $t=|x|$ mit $t\ge0$. $\bigl||x|-2\bigr|=1$ erhalten wir $|t-2|=1$, das heißt $t=1$ oder $t=3$, und jeder $t>0$ gibt zwei entgegengesetzte Werte, also $x=\pm1$ und $x=\pm3$.
:::

:::esempio{titolo="Zwei Beträge ermöglichen einen weiteren Schritt"}
In $|x-5|=|2x-1|$ sind beide Seiten nicht negativ. Die Quadrate sind reversibel und geben $(x-5)^2=(2x-1)^2$ an. Wir bewegen alles auf die linke Seite und bestimmen den Unterschied der Quadrate mit $a=x-5$ und $b=2x-1$:

$$
\begin{aligned}
(x-5)^2-(2x-1)^2&=0\\[6pt]
\bigl[(x-5)-(2x-1)\bigr]\bigl[(x-5)+(2x-1)\bigr]&=0\\[6pt]
(-x-4)(3x-6)&=0.
\end{aligned}
$$

Die Kandidaten sind $-4$ und $2$. Beim ersten Wert sind beide Argumente gleich $-9$. In der zweiten sind sie $-3$ und $3$. Zwei Beträge sind also gleich, wenn ihre Argumente sich einigen oder Gegensätze sind.
:::

## Systeme aus einer linearen und einer nichtlinearen Gleichung

::::teorema{#sistemi titolo="Einsetzen und das Lösungspaar bestimmen"}
Ein **System** ist eine Gruppe von Gleichungen, die zusammen gültig sein müssen. Eine Lösung ist ein **Paar bestellt** $(x,y)$, wobei die Reihenfolge zählt: $(1,2)$ und $(2,1)$ sind verschiedene Paare. Das System ist **nichtlinear**, wenn mindestens eine Gleichung nicht von erstem Grad ist, wie zum Beispiel $y=x^2$. Die Notation $y=g(x)$ bedeutet, dass $y$ durch einen Ausdruck in $x$ gegeben wird, wie $y=2x+3$, und $F(x,y)=0$ bedeutet eine andere Gleichung in $x$ und $y$.

In einem System mit $y=g(x)$ und $F(x,y)=0$ können wir $F(x,g(x))=0$ lösen, wo die Ausdrücke definiert sind. Dies ist die **Substitutionsmethode**: $g(x)$ wird anstelle von $y$ geschrieben, und nur die unbekannte $x$ bleibt. Bei jedem zulässigen Wert von $x$ wird das Drehmoment $(x,g(x))$ kombiniert.
:::dimostrazione
Ein Paar des Systems prüft die erste Gleichung, dann $y=g(x)$, und ersetzen $g(x)$ zu $y$ in der zweiten behält die Gleichheit. Umgekehrt, wenn die Gleichung nach der Substitution hält und das rekonstruierte Paar erlaubt ist, dann erfüllt dieses Paar beide Gleichungen des Systems. Daher verwendet jedes Paar den Wert $y=g(x)$, der mit seinem $x$ assoziiert ist.
:::
::::

:::esempio{titolo="Die Gerade schneidet die Parabel in zwei Punkten"}
Der Graph von $y=x^2$ ist eine **Parabel**, und der von $y=2x+3$ ist eine Gerade. An den Kreuzungen sind die beiden y-Koordinaten gleich, also $x^2=2x+3$, das heißt $x^2-2x-3=0$. Wenn man zerbricht, bekommt man $(x-3)(x+1)=0$.

Mit $x=-1$ ergibt die Gerade $y=2\cdot(-1)+3=1$. Mit $x=3$ gibt es $y=2\cdot3+3=9$. Die Lösungen sind $(-1,1)$ und $(3,9)$. Die Überquerung der beiden y-Koordinaten würde Paare geben, die das System nicht schaffen. Die Prüfung berechnet die y-Koordinate mit beiden Relationen.

::grafico{f="x^2;2*x+3" legenda="y=x^2;y=2x+3" xmin=-2 xmax=3.8 ymin=-1.4 ymax=11.8 punti="-1,1,pieno;3,9,pieno" segmenti="-1,0,-1,1;3,0,3,9" titolo="In jedem Schnittpunkt stimmen die y-Werte beider Kurven überein"}
:::

:::esempio{titolo="Vom fehlenden Schnittpunkt zur Berührung"}
Mit $y=x^2$ und $y=2x+m$, wobei $m$ ein Parameter ist, ergibt die Gleichsetzung der y-Koordinaten $x^2-2x=m$. Wir **vervollständigen das Quadrat**, d.h. wir fügen $1$ zu beiden Seiten hinzu, so dass die linke Seite $x^2-2x+1=(x-1)^2$ wird:

$$
(x-1)^2=m+1.
$$

- Wenn $m<-1$, die rechte Seite negativ ist, kann sie also nicht einem echten Quadrat entsprechen, und es gibt keine Kreuzungen.
- Wenn $m=-1$, dann $(x-1)^2=0$, so $x=1$ und das einzige Paar ist $(1,1)$. Die Gerade ist **Tangent** bis zur Parabel, d.h. sie berührt sie an einem einzigen Punkt, ohne sie zu überqueren.
- Wenn $m>-1$, dann $x-1=\pm\sqrt{m+1}$ und die beiden Zeichen geben zwei verschiedene x-Koordinaten und damit zwei Paare.

In der Grafik berührt die Gerade $y=2x-1$, mit $m=-1$, die Parabel bei $(1,1)$, während $y=2x-2$, mit $m=-2$, unter ihr bleibt. Wäre die Gerade senkrecht, wie in $x=2$, würden wir stattdessen den Wert $x$ in die Parabel ersetzen, indem wir $(2,4)$ erhalten.

::grafico{f="x^2;2*x-1;2*x-2" legenda="y=x^2;y=2x-1;y=2x-2" xmin=-1.25 xmax=3.15 ymin=-2.65 ymax=6.8 punti="1,1,pieno" titolo="Eine Gerade berührt die Parabel, die andere bleibt darunter"}
:::

## Symmetrische Gleichungssysteme

::::teorema{#somma-prodotto titolo="Unbekannte aus Summe und Produkt bestimmen"}
Ein System ist **symmetrisch** wenn Sie einen Austausch $x$ mit $y$ Gleichungen ändern sich nicht, wie im System mit Summe $s$ und Produkt $p$:

$$
\begin{cases}
x+y=s,\\
xy=p.
\end{cases}
$$

Die Unbekannten sind die Wurzeln der Hilfsgleichung $t^2-st+p=0$. Sein **Diskriminierend** ist $\Delta=s^2-4p$ (griechisch "Delta" -Brief), die Menge unter Wurzel in der Lösungsformel.

- Zwei deutliche reelle Wurzeln $t_1$ und $t_2$ geben zwei geordnete Paare, $(t_1,t_2)$ und $(t_2,t_1)$.
- Eine doppelte Nullstelle $t_1$ gibt nur ein Paar, $(t_1,t_1)$.
- Wenn die Wurzeln nicht real sind, das heißt, wenn $\Delta<0$, gibt es keine echten Paare.
:::dimostrazione
Für jedes Paar, das das System erfüllt, gibt die Erweiterung des Produkts

$$
(t-x)(t-y)=t^2-(x+y)t+xy=t^2-st+p,
$$

$x$ und $y$ sind also die Wurzeln von $t^2-st+p$. Umgekehrt haben die beiden reellen Wurzeln des Polynoms Summe $s$ und Produkt $p$ durch **Viète's Beziehungen**, die die Summe und das Produkt der Wurzeln mit den Koeffizienten verbinden. Sie zu tauschen, lässt die Gleichungen wahr. Der Swap gibt ein zweites Paar nur, wenn die Wurzeln deutlich sind.
:::
::::

:::esempio{titolo="Das Produkt aus der Quadratsumme bestimmen"}
Angenommen $x+y=5$ und $x^2+y^2=13$. Erweitern des Quadrats der Summe und Ersetzen der Daten ergibt

$$
\begin{aligned}
(x+y)^2&=x^2+y^2+2xy\\[6pt]
25&=13+2xy\\[6pt]
xy&=6.
\end{aligned}
$$

Die Gleichung $t^2-5t+6=(t-2)(t-3)=0$ ergibt $2$ und $3$. Das System gibt $(2,3)$ und $(3,2)$, mit Summe $5$ und Summe der Quadrate $4+9=13$. Da $(x+y)^3=x^3+y^3+3xy(x+y)$ hat man auch $x^3+y^3=(x+y)^3-3xy(x+y)=125-3\cdot6\cdot5=35$. Im Diagramm ist die erste Bedingung die Zeile $y=5-x$. Die zweite ist der **Kreis** mit Zentrum am Ursprung und Radius $\sqrt{13}$ (die Punkte in der Entfernung $\sqrt{13}$ vom Ursprung), und die Punkte $P$ und $Q$ sind die beiden Lösungen. $x\le y$ Blätter hinzufügen nur $(2,3)$.

::grafico{f="5-x" curve="sqrt(13)*cos(t),sqrt(13)*sin(t),0,6.283185307" legenda="y=5-x;x^2+y^2=13" xmin=-3.95 xmax=5.2 ymin=-3.95 ymax=5.2 uguale=1 punti="2,3,pieno,P;3,2,pieno,Q" titolo="Auch nach Vertauschen der Koordinaten gelten beide Beziehungen"}
:::

:::osservazione{titolo="Eine Bedingung vor Anwendung der Formel"}
Für jedes Paar von reellen Zahlen

$$
(x+y)^2-4xy=x^2+2xy+y^2-4xy=x^2-2xy+y^2=(x-y)^2.
$$

Da $(x-y)^2\ge0$, folgt $s^2-4p\ge0$, das heißt $p\le\dfrac{s^2}{4}$. Mit Summe $2$ ist das größte Produkt $\dfrac{2^2}{4}=1$, also die Summe $2$ und Produkt $3$ verletzt die Bedingung. Mit Summe $2$ und Produkt $1$ haben wir $(x-y)^2=4-4=0$, der Unterschied muss Null sein, und das einzige Paar ist $(1,1)$. Da $s^2-4p$ der Diskriminant $\Delta$ ist, ist die Bedingung gleich $\Delta\ge0$.
:::

:::esempio{titolo="Kreis mit zu kleinem Radius"}
Im System $x+y=4$, $x^2+y^2=q$, verwenden wir die Gleichheit $(x+y)^2+(x-y)^2=2(x^2+y^2)$, die durch Hinzufügen der Erweiterungen der Quadrate erhalten wird. Folgende

$$
(x-y)^2=2(x^2+y^2)-(x+y)^2=2q-16.
$$

So ist $2q-16\ge0$, das heißt, $q\ge8$, notwendig. A $q=8$ sind die Unbekannten gleich und das Paar ist nur $(2,2)$. Für $q>8$ sind die möglichen Unterschiede $\sqrt{2q-16}$ und $-\sqrt{2q-16}$ gegenüber und deutlich. Jedem zusammen mit Summe $4$ bestimmt ein Paar. Bei $q=10$ sind es zum Beispiel $2$ und $-2$, und zusammen mit $x+y=4$ geben sie $(3,1)$ und $(1,3)$.

Der Kreis $x^2+y^2=q$ hat einen Radius von $\sqrt q$. Wenn $0\le q<8$, der Kreis ist zu klein, um die Gerade zu erreichen. Die Erhöhung des Radius bis zum Grenzwert $\sqrt8$ gibt Tangentien.
:::

## Definitionsmenge und Anwendungsbedingungen

:::esempio{#dominio titolo="Einen Faktor kürzen und seine Nullstelle ausgeschlossen lassen"}
Die **Existenzbedingung** eines Bruchs ist, dass der Nenner von Null abweicht. $\dfrac{x(x-2)(x+2)}{x-2}=0$ erfordert der Nenner $x\ne2$. Für $x\ne2$ wird der Faktor $x-2$ vom Zähler und Nenner geteilt und storniert, so dass auf der Domäne die Gleichung $x(x+2)=0$ wird.

Die restlichen Lösungen sind $x=0$ und $x=-2$, die den Zähler Null machen, während der Nenner nicht Null. Der vereinfachte Ausdruck würde $2\cdot4=8$ bei $x=2$ entsprechen, aber der Graph des Bruchs lässt diesen Punkt weg, der durch einen offenen Kreis gekennzeichnet ist. Die Existenzbedingung muss auch dann erhalten bleiben, wenn der Ausdruck die Form verändert.

::grafico{f="x*(x+2)" xmin=-3.3 xmax=2.9 ymin=-2 ymax=10 punti="-2,0,pieno;0,0,pieno;2,8,vuoto" titolo="Der Graph hat zwei zulässige Nullstellen und eine Lücke in (2, 8)"}
:::

:::esempio{titolo="Die Aufgabe kann eine Reihenfolge vorgeben"}
Zwei nebeneinander liegende Seiten eines Rechtecks messen $x$ und $y$ Zentimeter. Die Messungen erfüllen $x+y=7$ und $xy=12$. Die Hilfswurzeln von $t^2-7t+12=(t-3)(t-4)$ sind $3$ und $4$, beide positiv. Die bestellten Paare sind $(3,4)$ und $(4,3)$.

Wenn $x$ die kürzere Seite ausdrücklich bezeichnet, brauchen wir $x<y$ und halten nur $(3,4)$. Diese Wahl bewahrt die Fläche $12\,\mathrm{cm}^2$ und Umfang $14\,\mathrm{cm}$. Die Einschränkung ergibt sich aus der Beschreibung der Messungen, während die beiden Gleichungen allein symmetrisch sind.
:::

:::esempio{titolo="Ein Wurzelterm, der auch im Nenner steht"}
Für $\sqrt{x-4}=\dfrac1{x-4}$ benötigt der Radikand $x\ge4$ und der Nenner $x\ne4$. Zusammen geben die beiden Bedingungen der Domain $x>4$.

Es stellt sich $u=\sqrt{x-4}$. Dann $u>0$ und $x-4=u^2$, so dass die Gleichung wird $u=\dfrac1{u^2}$. Die Vervielfachung beider Seiten um $u^2$ ergibt $u^3=1$, und die einzige reelle Zahl mit cube $1$ ist $u=1$. Von $\sqrt{x-4}=1$ folgt $x-4=1$, d.h. $x=5$. Die Bedingung $u>0$ macht die Multiplikation durch $u^2$ reversibel, weil $u^2$ nicht Null ist. Bei $x=5$ sind beide Originalseiten gleich $1$.
:::
