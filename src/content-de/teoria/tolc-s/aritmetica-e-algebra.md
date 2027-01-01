---
titolo: "Arithmetik und Algebra für den TOLC-S"
sommario: "Zahlen, Verhältnisse, Potenzen, Gleichungen und Ungleichungen mit Beispielen, Definitionsbedingungen und Deutung der Ergebnisse."
---

## Rationale Zahlen und exaktes Rechnen

:::definizione{#numeri-razionali titolo="Brüche und Darstellungen"}
Die **ganzen Zahlen** sind $0,1,2,3,\dots$ und ihre Gegenzahlen $-1,-2,-3,\dots$. Ein **Bruch** $\dfrac ab$ bezeichnet die Division zweier ganzer Zahlen. Dabei ist $a$ der **Zähler** und $b$ der **Nenner**, der von null verschieden sein muss (in Zeichen $b\ne0$). Der Nenner gibt an, in wie viele gleich große Teile man das Ganze zerlegt. Der Zähler gibt an, wie viele dieser Teile man nimmt. Teilt man eine Stunde in $4$ gleich lange Abschnitte, dauert jeder $15$ Minuten. Daher entsprechen $\dfrac34$ einer Stunde $3\cdot15=45$ Minuten. Eine **rationale Zahl** ist eine Zahl, die sich als Bruch schreiben lässt.

Die Multiplikation oder Teilung des Zählers und des Nenners durch dieselbe Zahl, die nicht Null ist, ergibt einen **äquivalenten**-Anteil, der dieselbe Zahl repräsentiert:
$$
\frac34=\frac{3\cdot5}{4\cdot5}=\frac{15}{20},\qquad
\frac{18}{24}=\frac{18\div6}{24\div6}=\frac34.
$$
Ein Bruchteil ist **in den niedrigsten Begriffen**, wenn sein Zähler und Nenner keinen gemeinsamen Divisor größer als eins haben, wie bei $\dfrac34$. Durch die Teilung erhalten Sie die Dezimalstelle: $3\div4=0{,}75$.

Zwei Fraktionen werden nach dem Schreiben mit demselben positiven Nenner verglichen, weil dann der mit dem größeren Zähler größer ist. Für $\dfrac58$ und $\dfrac7{12}$ ist ein gemeinsamer Nenner $24$:
$$
\frac58=\frac{5\cdot3}{8\cdot3}=\frac{15}{24},\qquad
\frac7{12}=\frac{7\cdot2}{12\cdot2}=\frac{14}{24}.
$$
Da $15>14$, ergibt es $\dfrac58>\dfrac7{12}$. Wenn die Nenner positiv sind, wird derselbe Vergleich von den **cross Produkten** $5\cdot12=60$ und $7\cdot8=56$ gelesen, die die Zähler der beiden Fraktionen sind, die mit Nenner $8\cdot12=96$ geschrieben wurden.
:::

:::teorema{#operazioni-frazioni titolo="Rechnen mit Brüchen"}
- **Summe und Differenz.** Mit demselben Nenner werden die Zähler hinzugefügt: $\dfrac27+\dfrac37=\dfrac57$. Mit verschiedenen Nennern werden die Fraktionen zunächst mit demselben Nenner neu geschrieben.
- **Erzeugt.** Es werden Zähler und Nenner untereinander multipliziert.
- **Quotient**, das Ergebnis einer Teilung. Der **reziproke** einer Fraktion, die nicht Null ist, wird durch Tauschen von Zähler und Nenner gewonnen: der Gegenwert von $\dfrac45$ ist $\dfrac54$. Die Teilung durch einen Bruchteil entspricht der Multiplikation mit seinem Gegenwert.

Zum Beispiel,
$$
\begin{aligned}
\frac12+\frac13&=\frac{1\cdot3}{2\cdot3}+\frac{1\cdot2}{3\cdot2}=\frac36+\frac26=\frac56,\\[6pt]
\frac23\cdot\frac45&=\frac{2\cdot4}{3\cdot5}=\frac8{15},\\[6pt]
\frac23\div\frac45&=\frac23\cdot\frac54=\frac{10}{12}=\frac56.
\end{aligned}
$$
Mit Buchstaben, für $b\ne0$ und $d\ne0$, die gleichen Regeln lesen
$$
\frac ab+\frac cd=\frac{ad+bc}{bd},\qquad
\frac ab\cdot\frac cd=\frac{ac}{bd},\qquad
\frac ab\div\frac cd=\frac{ad}{bc}\quad(c\ne0).
$$
Die letzte Formel erfordert auch $c\ne0$, weil der Bruchteil $\dfrac cd$, durch den man teilt, nur ungleich Null ist, wenn sein Zähler ist. In einem Produkt werden ein Zähler und ein Nenner mit einem gemeinsamen Divisierer vereinfacht, bevor man multipliziert: in $\dfrac49\cdot\dfrac38$ teilt man $4$ und $8$ durch $4$, dann $3$ und $9$ durch $3$, so dass $\dfrac13\cdot\dfrac12=\dfrac16$.
:::

:::esempio{titolo="Rechenreihenfolge und Abschätzung"}
Operationen in Klammern werden zuerst durchgeführt, dann Multiplikationen und Divisionen, schließlich Additionen und Subtraktionen. In $\left(2-\dfrac34\right)\div\dfrac56$ wird der Unterschied daher zuerst berechnet, indem man $2$ als $\dfrac84$ schreibt:
$$
\begin{aligned}
\left(2-\frac34\right)\div\frac56
&=\left(\frac84-\frac34\right)\div\frac56\\[6pt]
&=\frac54\div\frac56\\[6pt]
&=\frac54\cdot\frac65\\[6pt]
&=\frac{30}{20}=\frac32.
\end{aligned}
$$
Die Zahl $\dfrac56$, auf die sie sich teilt, ist positiv und kleiner als eins, also ist der Quotient $\dfrac54=1{,}25$, wie bei $\dfrac32=1{,}5$. Diese Schätzung prüft, ob das Ergebnis plausibel ist; der genaue Wert bleibt der mit Brüchen berechnete.
:::

:::osservazione{#decimali titolo="Endliche und periodische Dezimalzahlen"}
Eine **Erste Zahl**ist ein Ganzer, der größer ist als eins, das nur durch eins und sich selbst teilbar ist: $2,3,5,7,11,\dots$ Jeder Ganzen, der größer als eins ist, ist ein Produkt von Primzahlen, seine**Erstfaktoren**: $40=2\cdot2\cdot2\cdot5$.

Die Dezimalform eines Bruchs in den niedrigsten Begriffen ist **termining**, das heißt, mit endlich vielen Ziffern nach dem Dezimalpunkt, wenn der Nenner nur die Hauptfaktoren $2$ und $5$ hat. In diesem Fall hat eine äquivalente Fraktion den Nenner $10$, $100$, $1000$ oder eine andere Leistung von zehn. Die Multiplikation des Nenners $40$ durch $25=5\cdot5$ ergibt $1000$:
$$
\frac7{40}=\frac{7\cdot25}{40\cdot25}=\frac{175}{1000}=0{,}175.
$$
Wenn der Nenner einen anderen Primfaktor als $2$ und $5$ hat, endet die Division nie und eine Gruppe von Ziffern, wiederholt sich der **wiederholbare Block** für immer. Die Periode wird mit einem Balken angegeben: $\dfrac13=0{,}333\dots=0{,}\overline3$.

Um eine Wiederholungsdezimalstelle in einen Bruchteil umzuwandeln, multipliziert man mit der Macht von zehn, die den Dezimalpunkt um einen Block verschiebt. In $z=0{,}\overline{27}=0{,}272727\dots$ hat der Zeitraum zwei Ziffern, also multipliziert mit $100$:
$$
\begin{aligned}
100z&=27{,}272727\dots=27+z\\
100z-z&=27\\
99z&=27\\
z&=\frac{27}{99}=\frac3{11}.
\end{aligned}
$$
Die endgültige Dezimalstelle $0{,}27=\dfrac{27}{100}$ ist eine andere Zahl als $0{,}\overline{27}$.
:::

## Teilbarkeit, Reste und Näherungen

:::definizione{#divisibilita titolo="Gemeinsame Teiler und gemeinsame Vielfache"}
Da $12=3\cdot4$, die Zahl $3$ ist ein **Trenner** von $12$ und $12$ ist ein **Mehrfach** von $3$. Eine positive Ganzzahl $d$ teilt eine Ganzzahl $n$, wenn $n=d\cdot q$ für einige Ganzzahl $q$, das heißt, wenn die Division $n$ durch $d$ keinen Rest hinterlässt.

- Das **maximale gemeinsame Trenner** (MCD) von zwei ganz positiven ist der größte ganze Teil, der sie beide teilt. Die üblichen Divisoren von $12$ und $18$ sind $1,2,3,6$, so dass ihr größter gemeinsamer Divisor $6$ ist.
- **Geläufiges Vielfaches** (mcm) ist das kleinste Mehrfach-Positiv-Gesamt-Mehrfach-Variable von beiden. Die Vielfache von $18$ sind $18,36,54,\dots$ und die erste, die auch ein Vielfaches von $12$ ist $36$.

Für große Zahlen verwendet man die Primfaktorisierung, das Schreiben wiederholter Faktoren als Kräfte, deren Exponent die Wiederholungen zählt: $12=2\cdot2\cdot3=2^2\cdot3$ und $18=2\cdot3\cdot3=2\cdot3^2$. Der größte gemeinsame Divisor ist das Produkt der gemeinsamen Hauptfaktoren, jeder mit dem kleineren Exponent. Das am wenigsten häufige Vielfache ist das Produkt aller vorhandenen Hauptfaktoren, jedes mit dem größeren Exponent:
$$
\operatorname{MCD}(12,18)=2\cdot3=6,\qquad
\operatorname{mcm}(12,18)=2^2\cdot3^2=36.
$$
Der größte gemeinsame Divisierer wird für gleiche Gruppen verwendet, ohne dass mehr übrig ist: $12$ rote Stifte und $18$ blaue Stifte füllen höchstens $6$ identische Packungen. Das am wenigsten verbreitete Vielfache wird für Zufälle verwendet: zwei Busse, die alle $12$ und alle $18$ Minuten fahren, die zusammen fahren, tun dies nach $36$ Minuten wieder.
:::

:::definizione{#divisione-resto titolo="Euklidische Division"}
$7$ ist $3$ Mal in $26$ und $5$ Einheiten, also $26=7\cdot3+5$. Die Zahl $3$ ist der **quotient**und $5$ ist der**remainder**. Division mit Rest einer Ganzzahl $a$ durch eine positive Ganzzahl $b$ ist der Ausdruck
$$
a=bq+r,\qquad 0\le r<b,
$$
wobei $q$ und $r$ ganze Zahlen sind und das Symbol $\le$ "weniger als oder gleich" steht. Der Rest ist also positiv oder null und kleiner als der Divisierer; mit dieser Bedingung werden der Quotient und der Rest eindeutig bestimmt.

Um $-26$ durch $7$ zu teilen, braucht man das größte Vielfache von $7$ bis $-26$, nämlich $-28=7\cdot(-4)$. Da $-26=-28+2$ beträgt der Quotient $-4$ und der Rest $2$.

Der Rest eines Produkts entspricht dem Rest des Produkts der Reste der Faktoren. In der Abteilung für $7$ haben die Nummern $9$ und $10$ Rest $2$ und $3$, und ihr Produkt $90=7\cdot12+6$ Rest $6=2\cdot3$. Diese Eigenschaft gibt den **Remainder einer Leistung** ohne die Leistung zu berechnen. Für den Rest von $3^6$ auf Division von $7$, einer beginnt mit $3^2=9$, die Rest $2$ hat. Da $3^6=(3^2)^3$ ist der Rest von $3^6$ der von $2^3=8$, nämlich $1$. Eine direkte Berechnung bestätigt dies seit $3^6=729=7\cdot104+1$.
:::

:::attenzione
Die Gleichheit $-26=7\cdot(-3)-5$ ist auch wahr, aber $-5$ ist negativ und erfüllt $0\le r<7$ nicht, also ist es nicht der Rest.
:::

:::osservazione{#stime titolo="Abschätzungen und Genauigkeit"}
**Auf das Zehnte ** umrunden bedeutet, dass eine Zahl durch das nächste Vielfache von $0{,}1$ ersetzt wird, d. h. durch die nächste Zahl mit einer Dezimalstelle. **Auf Zehntel** auf Null zu kürzen bedeutet, die Ziffern nach der ersten Dezimalstelle zu löschen. Die Zahl $-2{,}76$ liegt zwischen $-2{,}8$ und $-2{,}7$ und liegt $0{,}04$ von der ersten und $0{,}06$ von der zweiten, so dass die Rundung auf das zehnte $-2{,}8$. Die Schnitte löschen die Zahl $6$ und geben $-2{,}7$.

Man nimmt an, dass die Seite eines Quadrats zwischen $4{,}9$ und $5{,}1$ Zentimeter missachtet wird. Von zwei positiven Zahlen hat die größere das größere Quadrat, so dass die Fläche zwischen
$$
4{,}9^2=24{,}01\qquad\text{und}\qquad5{,}1^2=26{,}01
$$
Quadratzentimeter. Auf diese Weise wird ein Ergebnis begrenzt, ohne jede Stelle der Daten zu kennen.
:::

## Verhältnisse, Proportionen und Prozentrechnung

:::definizione{#rapporti titolo="Verhältnis und Gesamtmenge"}
Die **Ratio** von zwei gleichen Mengen ist der Quotient der ersten durch die zweite. Wenn zwei Aktien im Verhältnis $5$ zu $3$ stehen, enthält der erste $5$ gleiche Teile und der zweite $3$. Zeigt man mit $k>0$ den Wert eines Teils, sind die Quoten $5k$ und $3k$ und die Gesamtmenge $8k$. Um $96$ Euro in diesem Verhältnis zu teilen, findet man zuerst $k$:
$$
8k=96,\qquad k=\frac{96}8=12,\qquad 5k=60,\qquad 3k=36.
$$

Ein **Anteil** ist die Gleichheit zweier Beziehungen. Es ist $a:b=c:d$ geschrieben und bedeutet $\dfrac ab=\dfrac cd$, mit $b$ und $d$ ungleich Null. Zum Beispiel $6:4=9:6$, weil beide Berichte $1{,}5$ wert sind. Die Ausdrücke auf beiden Seiten des Zeichens $=$ sind die **Sides** der Gleichheit. Das Multiplizieren beider Seiten um $bd$ ergibt $ad=bc$, d.h. das Produkt der Extreme $a$ und $d$ entspricht dem Produkt der Mittel $b$ und $c$ (im Beispiel $6\cdot6=4\cdot9=36$).

Auf einer Karte im Maßstab $1$ bis $250$, entspricht $1\,\mathrm{cm}$ auf der Zeichnung in Wirklichkeit $250\,\mathrm{cm}$. Für eine Strecke von $7{,}2\,\mathrm{cm}$ auf dem Design, die tatsächliche Länge $x$ erfüllt $1:250=7{,}2:x$, d.h. $1\cdot x=250\cdot7{,}2$, dann
$$
x=250\cdot7{,}2\,\mathrm{cm}=1800\,\mathrm{cm}=18\,\mathrm{m}.
$$
In einem Skalenproblem werden die beiden Längen in derselben Einheit ausgedrückt.

Zwei Größen sind **direkt proportional**, wenn ihr Verhältnis konstant bleibt, wie die Länge auf der Zeichnung und die reale Länge in einer Skala. Sie sind **gegenproportional**, wenn ihr Produkt konstant bleibt: wenn das eine verdoppelt, wird das andere halbiert. Drei identische Armaturen füllen einen Tank in $8$ Stunden, so dass die Gesamtarbeit $3\cdot8=24$ Leitungsstunden beträgt. Mit vier Hähne erfüllt die Zeit $t$ $4\cdot t=24$, so
$$
t=\frac{24}{4}=6\ \text{Stunden}.
$$
Die Anzahl der Wasserhähne hat zugenommen und die Zeit ist gesunken.
:::

:::teorema{#percentuali titolo="Prozentuale Änderungen"}
Das Symbol $\%$ wird "pro Prozent" und bedeutet "jetzt hundert" $12\%=\dfrac{12}{100}=0{,}12$. $12\%$ von $50$ ist $50\cdot\dfrac{12}{100}=6$. $r\%$ von einer Menge $P$ ist $P\cdot\dfrac r{100}$.

Wenn $50$ Euro von $12\%$ erhöhen, ist der neue Wert
$$
50+50\cdot0{,}12=50\cdot(1+0{,}12)=50\cdot1{,}12=56 .
$$
Eine Erhöhung um $r\%$ vervielfacht daher die Menge $P$ um $1+\dfrac r{100}$ und eine Verringerung um $r\%$ vervielfacht sie um $1-\dfrac r{100}$. Dieser Multiplikator ist der **Veränderungsfaktor**. Um vom Endwert auf den ursprünglichen Wert zurückzukommen, teilt sich der Faktor auf: $56$ EUR nach einer Erhöhung um $12\%$ EUR entsprechen $56\div1{,}12=50$ EUR anfänglich.

Die Veränderung von **Prozentsatz** von einem positiven Anfangswert $P$ auf einen Endwert $Q$ ist
$$
\frac{Q-P}{P}\cdot100\%.
$$
Der Nenner ist der Anfangswert, an dem die Veränderung gemessen wird. Von $50$ auf $56$ Euro beträgt die Änderung $\dfrac{56-50}{50}\cdot100\%=12\%$.
:::

:::esempio{titolo="Zwei aufeinanderfolgende Änderungen"}
Ein Preis von $80$ Euro steigt um $20\%$ und sinkt dann um $20\%$. Die zweite Änderung gilt für den bereits erhöhten Wert:
$$
\begin{aligned}
80\cdot1{,}20&=96,\\
96\cdot0{,}80&=76{,}80.
\end{aligned}
$$
Der Endpreis ist niedriger als $80$ Euro, weil die Zunahme ist die $20\%$ von $80$ Euro, d.h $16$ Euro, und der Rabatt ist die $20\%$ von $96$ Euro, d.h $19{,}20$ Euro. Der Gesamtfaktor beträgt $1{,}20\cdot0{,}80=0{,}96=1-\dfrac4{100}$, so dass die beiden Veränderungen zusammen einer Verringerung um $4\%$ entsprechen.
:::

## Potenzen und wissenschaftliche Schreibweise

:::teorema{#potenze titolo="Potenzgesetze"}
Die **Leistung** $a^n$, mit $n$ einer positiven Ganzzahl, ist das Produkt von $n$ Faktoren gleich $a$. Die Zahl $a$ ist die **Basis**und $n$ ist der**Exponent**. Zum Beispiel $2^3=2\cdot2\cdot2=8$. Die Faktoren zu zählen, gibt drei Regeln:
$$
\begin{aligned}
2^3\cdot2^2&=(2\cdot2\cdot2)\cdot(2\cdot2)=2^5,\\[4pt]
\frac{2^5}{2^2}&=\frac{2\cdot2\cdot2\cdot2\cdot2}{2\cdot2}=2^3,\\[4pt]
(2^3)^2&=2^3\cdot2^3=2^6.
\end{aligned}
$$
Die Exponenten werden in ein Produkt von Kräften mit derselben Basis hinzugefügt, in einen Quotient subtrahiert und in eine Macht von Macht multipliziert.

Für eine Basis $a\ne0$ setzt man $a^0=1$ und $a^{-n}=\dfrac1{a^n}$, so dass die Quotient-Regel für jedes Exponentenpaar gilt: $\dfrac{2^3}{2^3}=1=2^{3-3}$ und $\dfrac{2^2}{2^5}=\dfrac1{2^3}=2^{2-5}$. Die Bedingung $a\ne0$ ist in Quotienten und mit Null- oder Negativexponenten notwendig, da diese Fälle eine Teilung durch $a$ beinhalten. Für die Integer-Exponenten $m$, $n$ und eine Basis $a\ne0$, daher,
$$
a^ma^n=a^{m+n},\qquad
\frac{a^m}{a^n}=a^{m-n},\qquad
(a^m)^n=a^{mn},\qquad
a^{-n}=\frac1{a^n}.
$$
Eine negative Basis, die auf einen gleichmäßigen Exponenten angehoben wird, ergibt ein positives Ergebnis, weil die Minuszeichen paarweise absagen. Bei einem seltsamen Exponenten ist das Ergebnis negativ:
$$
(-2)^4=(-2)(-2)(-2)(-2)=16,\qquad(-2)^3=(-2)(-2)(-2)=-8.
$$
:::

:::attenzione
Im Ausdruck $-2^4$ gilt der Exponent nur für $2$, also $-2^4=-(2\cdot2\cdot2\cdot2)=-16$. Das Ergebnis $16$ wird aus $(-2)^4$ gewonnen, wo die Basis $-2$ ist.
:::

:::definizione{#notazione-scientifica titolo="Größenordnung und Zehnerpotenzen"}
Die **wissenschaftliche Notation** einer positiven Zahl ist der Ausdruck $c\cdot10^n$, mit $1\le c<10$ und $n$ eine ganze Zahl. Der Faktor $c$ enthält die Ziffern der Zahl; die Leistung $10^n$ gibt ihre **Größenordnung** an:
$$
5300=5{,}3\cdot10^3,\qquad 0{,}00012=1{,}2\cdot10^{-4}.
$$
Multiplikation $5{,}3$ für $10^3=1000$ Das Komma bewegt sich um drei Sitze nach rechts; multiplizieren $1{,}2$ für $10^{-4}=\dfrac1{10000}$ Er bewegt sich um vier Sitze nach links.

In einem Produkt werden die numerischen Faktoren multipliziert und die Exponenten hinzugefügt; wenn der erhaltene Faktor nicht zwischen $1$ und $10$ liegt, wird er umgeschrieben:
$$
\begin{aligned}
(4\cdot10^{-2})(3\cdot10^{-3})
&=(4\cdot3)\cdot10^{-2+(-3)}\\
&=12\cdot10^{-5}\\
&=1{,}2\cdot10\cdot10^{-5}\\
&=1{,}2\cdot10^{-4}.
\end{aligned}
$$
Zwei Zahlen mit der gleichen Leistung von zehn werden durch ihre numerischen Faktoren verglichen: $3\cdot10^5<7\cdot10^5$. Wenn die Kräfte unterschiedlich sind, wird eine Zahl mit dem Exponenten der anderen umgeschrieben: $2\cdot10^6=20\cdot10^5$, also $2\cdot10^6>9\cdot10^5$, obwohl $2<9$.
:::

:::osservazione
Die $n$-te **root**einer positiven Zahl $a$, die mit $\sqrt[n]{a}$ bezeichnet wird, ist die positive Zahl, deren $n$-te Macht $a$ ist; die Zahl $n$ ist der**index** der Wurzel. Zum Beispiel $\sqrt[4]{16}=2$, weil $2^4=16$. Für $n=2$ haben wir $\sqrt a$.

Ein fraktionierter Exponent bezeichnet eine Wurzel. Für $a>0$ setzt man $a^{\frac1n}=\sqrt[n]{a}$, so dass die Regel für eine Macht noch gilt: $\left(9^{\frac12}\right)^2=9^{\frac12\cdot2}=9$, und in der Tat $9^{\frac12}=\sqrt9=3$. Für $m$ eine ganze und $n$ eine positive ganze,
$$
a^{\frac mn}=\left(\sqrt[n]{a}\right)^m=\sqrt[n]{a^m}\qquad(a>0).
$$
Zum Beispiel, die Berechnung der Wurzel zuerst,
$$
16^{\frac34}=\left(\sqrt[4]{16}\right)^3=2^3=8.
$$
Mit einer positiven Basis existieren alle Wurzeln und die Regeln der Mächte halten. Bei einer negativen Basis hängt die Existenz der Wurzel von der Parität des Index ab, so dass jeder Fall separat überprüft wird.
:::

## Wurzeln und Betrag

:::definizione{#radici titolo="Hauptwurzel"}
Die **Quadratwurzel** einer Zahl $a\ge0$, die mit $\sqrt a$ angegeben ist, ist die positive oder Nullzahl mit $a$. Das Symbol $\ge$ wird "größer oder gleich" gelesen und die Zahl $a$ unter dem Wurzelzeichen ist der **radicand**. Zwei Zahlen haben Quadrat $9$, nämlich $3$ und $-3$, weil $3^2=9$ und $(-3)^2=9$. Das Symbol $\sqrt9$ bezeichnet nur $3$.

Aus diesem Grund $\sqrt{(-3)^2}=\sqrt9=3$. Für jeden $x$ hat man $\sqrt{x^2}=|x|$, wobei der Betrag $|x|$ $x$ selbst ist, wenn $x\ge0$ und $-x$ wenn $x<0$.

Bei einem ungeraden Index existiert die Wurzel auch für einen negativen Radikand: $\sqrt[3]{-8}=-2$, weil $(-2)^3=-8$. Bei einem geraden Index ist der Radikand positiv oder Null, weil eine Leistung mit einem gleichmäßigen Exponenten nie negativ ist.

Für $a,b\ge0$ ist die Wurzel eines Produktes das Produkt der Wurzeln, $\sqrt{ab}=\sqrt a\,\sqrt b$. Mit dieser Regel wird eine Wurzel vereinfacht, wenn der Radikand einen Faktor enthält, der ein Quadrat ist:
$$
\sqrt{72}=\sqrt{36\cdot2}=\sqrt{36}\cdot\sqrt2=6\sqrt2.
$$
Zwei Begriffe mit derselben Wurzel werden als Vielfache derselben Menge hinzugefügt: $6\sqrt2-3\sqrt2=(6-3)\sqrt2=3\sqrt2$.
:::

:::attenzione
Die Produktregel hat kein Gegenstück zu Summen. Tatsächlich $\sqrt{9+16}=\sqrt{25}=5$, während $\sqrt9+\sqrt{16}=3+4=7$.
:::

:::esempio{#razionalizzazione titolo="Einen Nenner rational machen"}
**Reinheitalisierung** bedeutet, dass ein Bruch eine Äquivalente ohne Wurzeln an den Nenner schreibt. Numerator und Nenner werden mit derselben Zahl multipliziert, so dass sich die Form des Bruchteils ändert und sein Wert nicht. Wenn der Nenner $\sqrt3$ ist, multipliziert man sich mit $\sqrt3$, weil $\sqrt3\cdot\sqrt3=3$:
$$
\frac6{\sqrt3}=\frac{6\cdot\sqrt3}{\sqrt3\cdot\sqrt3}=\frac{6\sqrt3}3=2\sqrt3.
$$
Wenn der Nenner die Differenz $\sqrt5-2$ ist, multipliziert man mit der Summe $\sqrt5+2$, die **konjugat** genannt wird, weil im Produkt einer Differenz und der Summe derselben Begriffe nur die Quadrate bleiben:
$$
\begin{aligned}
\frac1{\sqrt5-2}
&=\frac{1\cdot(\sqrt5+2)}{(\sqrt5-2)(\sqrt5+2)}\\[6pt]
&=\frac{\sqrt5+2}{\sqrt5\cdot\sqrt5+2\sqrt5-2\sqrt5-2\cdot2}\\[6pt]
&=\frac{\sqrt5+2}{5-4}\\[6pt]
&=\sqrt5+2.
\end{aligned}
$$
:::

:::definizione{#valore-assoluto titolo="Abstand auf der Zahlengeraden"}
Die **reellen Zahlen**, deren Satz mit $\mathbb R$ angegeben wird, sind rationale Zahlen mit unendlichen Dezimalzahlen ohne Periode, wie $\sqrt2=1{,}41421\dots$; sie sind Punkte einer Gerade. Der **Betrag** einer reellen Zahl $x$, die mit $|x|$ bezeichnet wird, ist der Abstand vom Nullpunkt des Punktes, der $x$ repräsentiert. Die Punkte $5$ und $-5$ liegen beide in der Entfernung $5$ von Null, also $|5|=5$ und $|-5|=5$. Als Formel, $|x|=x$, wenn $x\ge0$ und $|x|=-x$, wenn $x<0$; zum Beispiel $|-5|=-(-5)=5$.

$|x-a|$ ist der Abstand zwischen den Punkten $x$ und $a$: zwischen $1$ und $3$ beträgt der Abstand $|1-3|=|-2|=2$. Für $r>0$ sind die Punkte in der Entfernung weniger als $r$ von $a$ die Punkte zwischen $a-r$ und $a+r$:
$$
|x-a|<r\quad\Longleftrightarrow\quad a-r<x<a+r.
$$
Das Symbol $\Longleftrightarrow$ wird "wenn und nur wenn" gelesen und bedeutet, dass die beiden Aussagen für die gleichen Werte von $x$ gelten. Die beiden anderen Fälle sind die folgenden.

- Die Gleichheit $|x-a|=r$ gilt für die beiden Punkte in der Entfernung $r$ von $a$, nämlich $x=a-r$ und $x=a+r$.
- Die Ungleichung $|x-a|>r$ gilt für die Punkte bei Entfernung größer als $r$, d.h. für $x<a-r$ oder $x>a+r$.

Mit $\le$ und $\ge$ anstelle von $<$ und $>$ sind auch die Endpunkte $a-r$ und $a+r$ enthalten. Für $r=0$ gilt die Gleichheit $|x-a|=0$ nur für $x=a$.

Der **-Mittelpunkt** zwischen zwei Punkten $a$ und $b$ der Linie ist der Punkt in der gleichen Entfernung von beiden, und es wird als Durchschnitt $\dfrac{a+b}{2}$ berechnet. Zwischen $1$ und $5$ ist der Mittelpunkt $\dfrac{1+5}{2}=3$, was $2$ von beiden entfernt ist, weil $|3-1|=2$ und $|5-3|=2$.

Eine **Doppelungleichheit** wie $1\le|x-3|<2$ enthält zwei Bedingungen, die gemeinsam erfüllt werden müssen: Der Abstand von $x$ zu $3$ beträgt mindestens $1$ und ist weniger als $2$. Der Zustand $|x-3|<2$ gibt $1<x<5$. Die Bedingung $|x-3|\ge1$ gibt $x\le2$ oder $x\ge4$. Die Zahlen, die beide zufrieden sind, sind die mit $1<x\le2$ oder $4\le x<5$.
:::

:::esempio{titolo="Abstand von drei"}
Schreiben $|x-3|<2$ fordert Zahlen, die von $3$ weniger als $2$ entfernt sind. Mit $a=3$ und $r=2$ erfüllen sie
$$
3-2<x<3+2,\qquad\text{also}\qquad 1<x<5.
$$

In der Abbildung liegt die Graphenlinie von $y=|x-3|$, eine gebrochene Linie, unterhalb der horizontalen Geraden $y=2$ für horizontale Koordinaten zwischen $1$ und $5$; die **horizontale Koordinaten** eines Punktes ist sein Wert von $x$. Die Hohlkreise markieren die beiden Endpunkte, die ausgeschlossen sind.

::grafico{f="abs(x-3);2" xmin=-1 xmax=7 ymin=-0.5 ymax=5 punti="1,2,vuoto;5,2,vuoto" titolo="Die Schnittpunkte begrenzen den Bereich der Abszissen mit einem Abstand von weniger als zwei zur Zahl drei"}
:::

## Polynome und Faktorisierungen

:::definizione{#polinomi titolo="Gleichartige Terme und Grad"}
Ein **Monomium** in $x$ ist das Produkt einer Zahl für eine Leistung von $x$ mit einem gesamten positiven oder Nullexponent, wie $5x^2$, $-3x$ und $7=7x^0$. Die Zahl ist der **Koeffizient** des Monomials und der Exponent von $x$ ist sein Grad. Ein **Polynom** ist eine Summe von Monomen, wie $2x^3-5x+1$. Ein Polynom mit zwei Monomialen ist ein Binomial, eins mit drei einem Trinomial.

Zwei Monomiale mit demselben Exponenten sind **gleiche Begriffe** und werden durch Hinzufügen ihrer Koeffizienten hinzugefügt: $3x^2+5x^2=8x^2$. Der **Grad** eines Polynoms ist der höchste Exponent unter seinen Monomialen mit einem nicht-nullen Koeffizienten, nachdem ähnliche Begriffe hinzugefügt wurden. Der **konstante Begriff** ist das Monomial von Grad Null, das heißt der Wert des Polynoms für $x=0$.

Im Produkt von zwei Polynomen wird jede Bezeichnung des ersten mit jeder Bezeichnung des zweiten multipliziert (Verteilungseigenschaft), dann werden gleichfalls Begriffe hinzugefügt.
$$
\begin{aligned}
(2x-3)(x+4)&=2x\cdot x+2x\cdot4-3\cdot x-3\cdot4\\
&=2x^2+8x-3x-12\\
&=2x^2+5x-12.
\end{aligned}
$$
Das Ergebnis hat den Grad $2$ und konstanten Begriff $-12$. Der Koeffizient von $x$ erfasst die $x$, nämlich $8x$ und $-3x$ und entspricht $8-3=5$.

Im folgenden Beispiel stornieren die Viertgrad-Bedingungen, so dass das Polynom einen Grad $1$ hat:
$$
\begin{aligned}
(x^2+1)(x^2-1)-x^4+5x&=x^4-x^2+x^2-1-x^4+5x\\
&=5x-1.
\end{aligned}
$$
:::

:::teorema{#scomposizioni titolo="Binomische Formeln und gemeinsame Faktoren"}
**Verschmelzen** ein Polynom bedeutet, es als Produkt von kleineren Polynomen zu schreiben. Es dient dazu, die Werte von $x$ zu finden, bei denen das Polynom Null ist, sein Zeichen zu studieren und die Fraktionen zu vereinfachen. Es gibt drei Werkzeuge.

Die erste ist **ausführen** ein Faktor, der allen Begriffen gemeinsam ist. In $6x^2-15x$ enthalten beide Begriffe $3x$, weil $6x^2=3x\cdot2x$ und $15x=3x\cdot5$. Daher gilt $6x^2-15x=3x(2x-5)$.

Die zweite besteht aus den **Spezialprodukten**, zwei Identitäten, d.h. Gleichheiten, die für jedes Paar von reellen Zahlen $a$, $b$, die mit der Vertriebseigenschaft abgeleitet werden, gelten:
$$
\begin{aligned}
(a+b)^2&=(a+b)(a+b)=a^2+ab+ba+b^2=a^2+2ab+b^2,\\
(a-b)(a+b)&=a^2+ab-ba-b^2=a^2-b^2.
\end{aligned}
$$
Der Begriff $2ab$ des Quadrats stammt aus den beiden gleichen Produkten $ab$ und $ba$. Mit Zahlen, $13^2=(10+3)^2=100+2\cdot30+9=169$ und $13\cdot7=(10+3)(10-3)=100-9=91$. Die beiden Identitäten geben die Faktorisierung eines Polynoms von rechts nach links ab: $x^2+6x+9=(x+3)^2$ und $x^2-9=(x-3)(x+3)$.

Die dritte betrifft das Trinomial $x^2+sx+p$, genannt **monic**, weil der Koeffizient $x^2$ $1$ ist. Da
$$
(x+u)(x+v)=x^2+(u+v)x+uv,
$$
die trinomialen Faktoren $(x+u)(x+v)$, wenn $u$ und $v$ zwei Zahlen mit Summe $s$ und Produkt $p$ sind. Für $x^2+x-20$ sind die Zahlen $5$ und $-4$, weil $5+(-4)=1$ und $5\cdot(-4)=-20$. Also gilt $x^2+x-20=(x+5)(x-4)$.
:::

:::teorema{#cubi-resto titolo="Dritte Potenzen und Rest bei der Polynomdivision"}
Der Würfel eines Binomials wird durch Multiplikation des Quadrats mit einem anderen Faktor $a+b$ gewonnen:
$$
\begin{aligned}
(a+b)^3&=(a+b)(a^2+2ab+b^2)\\
&=a^3+2a^2b+ab^2+a^2b+2ab^2+b^3\\
&=a^3+3a^2b+3ab^2+b^3.
\end{aligned}
$$
Der Koeffizient $3$ von $a^2b$ zählt die drei Möglichkeiten, $b$ von nur einem der drei Faktoren $a+b$ zu wählen. Zum Beispiel $11^3=(10+1)^3=1000+300+30+1=1331$. Der Unterschied von zwei Würfeln wird mit
$$
a^3-b^3=(a-b)(a^2+ab+b^2),
$$
die durch Erweiterung der rechten Seite bestätigt wird: $a^3+a^2b+ab^2-a^2b-ab^2-b^3=a^3-b^3$. Mit $a=x$ und $b=3$ erhalten wir $x^3-27=(x-3)(x^2+3x+9)$.

Wie bei ganzen Zahlen hat auch bei der Teilung eines Polynoms $P(x)$ durch das Binomial $x-c$, wobei $c$ eine Zahl ist, ein Quotient $Q(x)$ und ein Rest $r$, das eine Zahl ist:
$$
P(x)=(x-c)\,Q(x)+r.
$$
Für $x=c$ entspricht der Faktor $x-c$ Null, also $P(c)=0\cdot Q(c)+r=r$. Der Rest ist also $P(c)$, das heißt der Wert des Polynoms für $x=c$ und es wird gefunden, ohne die Teilung durchzuführen. Für $P(x)=x^3-x+2$ und $c=2$ beträgt der Rest $P(2)=2^3-2+2=8$.

Daraus folgt, dass $x-c$ genau dann ein Faktor von $P(x)$ ist, wenn $P(c)=0$. Für $P(x)=x^3-27$ hat man $P(3)=27-27=0$ und tatsächlich teilt man $x^3-27$ durch $x-3$ gibt Quotient $x^2+3x+9$ und Rest Null.
:::

:::attenzione{#frazioni-algebriche titolo="Vereinfachung und Definitionsbereich"}
Ein Bruchteil wird vereinfacht, indem der Zähler und der Nenner durch einen gemeinsamen **Faktor** geteilt werden, d.h. durch einen Ausdruck, der den ganzen Zähler und den ganzen Nenner multipliziert. Summands, das heißt, die Bedingungen einer Summe, werden nicht gestrichen. Mit Zahlen, $\dfrac{6\cdot5}{6\cdot7}=\dfrac57$, während $\dfrac{6+5}{6+7}=\dfrac{11}{13}$.

in der Fraktion
$$
\frac{x^2-9}{x-3}=\frac{(x-3)(x+3)}{x-3}=x+3
$$
der gemeinsame Faktor ist $x-3$. Für $x=3$ ist der ursprüngliche Nenner Null und der Bruchteil ist undefiniert, so dass die Gleichheit für $x\ne3$ gilt und diese Bedingung neben dem Ergebnis geschrieben wird. Der Ausdruck $x+3$ kann auch für $x=3$ berechnet werden, was $6$ ergibt, während der ursprüngliche Bruch dort nicht definiert ist.

Im Bruch $\dfrac{x+3}x$ ist der Buchstabe $x$ im Zähler ein summand, also wird er nicht abgebrochen. Für $x=3$ entspricht der Bruchteil $\dfrac{3+3}3=2$; die beiden Buchstaben $x$ würden stattdessen $3$ annullieren.
:::

## Lineare Gleichungen und Gleichungssysteme

:::teorema{#equazioni-lineari titolo="Äquivalenzumformungen"}
Eine **Gleichung**ist eine Gleichheit, die einen Buchstaben von unbekanntem Wert enthält, die**unbekannt**, normalerweise bezeichnet durch $x$. Eine **Lösung** ist ein Wert der Unwissenheit, der die beiden Mitglieder gleich macht; die Gleichung zu lösen bedeutet, sie alle zu finden. In $2x+3=11$ ist der Wert $x=4$ eine Lösung, weil $2\cdot4+3=11$.

Zwei Operationen verwandeln eine Gleichung in eine andere mit den gleichen Lösungen und dienen dazu, das Unbekannte zu isolieren:

- die gleiche Zahl oder den gleichen Ausdruck für alle zulässigen Werte des Unbekannten hinzugefügt oder von beiden Seiten abgezogen wird;
- beide Seiten mit derselben Zahl von nicht Null multiplizieren oder teilen.

$$
\begin{aligned}
2x+3&=11\\
2x+3-3&=11-3\\
2x&=8\\
x&=\frac82=4.
\end{aligned}
$$
Eine Gleichung **linear** oder erstklassige Gleichung hat die Form $ax+b=0$, wobei $a$ und $b$ Zahlen zugewiesen sind. Wenn $a\ne0$, subtrahiert $b$ und dividiert durch $a$, die einzigartige Lösung $x=-\dfrac ba$ ergibt. Wenn $a=0$ die Gleichung auf $b=0$ reduziert, die nicht das Unbekannte enthält. Wenn $b=0$ jede echte Zahl eine Lösung ist; wenn $b\ne0$ die Gleichung keine Lösungen hat.

Wenn das Unbekannte in einem Nenner erscheint, wird zuerst die **existenzbedingung** geschrieben, die die Werte, die den Nenner Null bilden, ausschließt. In der Gleichung $\dfrac{x+2}{x-1}=3$ ist die Bedingung $x\ne1$. Multiplikation beider Seiten durch $x-1$ gibt
$$
\begin{aligned}
x+2&=3(x-1)\\
x+2&=3x-3\\
2+3&=3x-x\\
5&=2x\\
x&=\frac52.
\end{aligned}
$$
Das Produkt wird erweitert, $x$ wird von beiden Seiten subtrahiert, $3$ wird beidseitig hinzugefügt und schließlich durch $2$ geteilt. Der Wert $\dfrac52$ unterscheidet sich von $1$, also ist er akzeptabel und erfüllt die ursprüngliche Gleichung: Der Zähler entspricht $\dfrac92$, der Nenner $\dfrac32$ und $\dfrac92\cdot\dfrac23=3$.
:::

:::definizione{#sistemi titolo="Gleichzeitige Bedingungen"}
Ein **System** ist eine Reihe von Gleichungen, die zusammen wahr sein müssen; man schreibt mit einem Riemen. Eine Lösung eines Systems in den Unbekannten $x$ und $y$ ist ein Paar von Zahlen $(x,y)$, die alle Gleichungen erfüllt. Im System
$$
\begin{cases}
x+y=7,\\
2x-y=5,
\end{cases}
$$
der unbekannte $y$ hat gegenüberliegende Koeffizienten, $1$ und $-1$. Das Hinzufügen von Links- und Rechtsseiten beseitigt separat $y$:
$$
\begin{aligned}
(x+y)+(2x-y)&=7+5\\
3x&=12\\
x&=4.
\end{aligned}
$$
$x=4$ in die erste Gleichung zu ersetzen, ergibt $4+y=7$, also $y=3$. Die Lösung ist das Paar $(4,3)$, das auch die zweite Gleichung erfüllt, weil $2\cdot4-3=5$.

Eine lineare Gleichung in $x$ und $y$ stellt eine Linie in der Ebene dar, und die Lösungen des Systems sind die Punkte, die den beiden Linien gemeinsam sind. Es gibt drei Fälle.

- Die Linien treffen sich an einem Punkt und es gibt eine Lösung, wie im Beispiel.
- Die Linien sind parallel und unterschiedlich und das System hat keine Lösungen, wie für $x+y=7$ und $2x+2y=10$, wo die Koeffizienten der Unbekannten verdoppelt werden und der konstante Begriff nicht ist, so dass die zweite Gleichung entspricht $x+y=5$.
- Die Linien stimmen überein und es gibt unendlich viele Lösungen, wie für $x+y=7$ und $2x+2y=14$, wo der konstante Begriff auch verdoppelt wird.
:::

:::esempio{titolo="Modell eines Einkaufs"}
Sie kaufen $18$ Objekte von zwei Arten, einige von $2$ Euro und andere von $4$ Euro, insgesamt $54$ Euro. $x$ sind die Anzahl der Artikel, die $4$ Euro kosten. Die $2$ Euro kostenden Artikel sind dann $18-x$. Die Kosten betragen $4x$ Euro für die ehemalige und $2(18-x)$ Euro für die letztere, so
$$
\begin{aligned}
4x+2(18-x)&=54\\
4x+36-2x&=54\\
2x+36&=54\\
2x&=18\\
x&=9.
\end{aligned}
$$
Es gibt $9$ Artikel jeder Art und die Kosten sind $9\cdot4+9\cdot2=54$ Euro. Das Unbekannte ist eine Anzahl von Elementen, so dass nur eine ganze Zahl zwischen $0$ und $18$ akzeptiert wird, wie $9$.
:::

## Quadratische Gleichungen und Parameter

:::teorema{#equazioni-quadratiche titolo="Diskriminante und Lösungen"}
Eine Gleichung **quadratisch** oder zweitrangig ist die Form $ax^2+bx+c=0$, wobei die Koeffizienten $a$, $b$, $c$ die Zahlen sind, die zugeteilt werden, und $a\ne0$. Die Lösungen werden auch **roots** genannt.

Wird das erste Mitglied in Faktoren zerlegt, so wird das **Produktstornierungsgesetz** verwendet: ein Produkt ist genau dann null, wenn mindestens einer der Faktoren null ist. Von $(x-2)(x-3)=0$ folgt es, dass $x-2=0$ oder $x-3=0$, das heißt $x=2$ oder $x=3$.

In den anderen Fällen berechnet man den **Diskriminanten**, der durch den griechischen Buchstaben $\Delta$ (delta) gekennzeichnet ist:
$$
\Delta=b^2-4ac,\qquad x=\frac{-b\pm\sqrt\Delta}{2a}.
$$
Die Formel wird durch das Ausfüllen des Quadrats abgeleitet. Das Symbol $\pm$ wird "plus oder minus" gelesen und bezeichnet zwei Werte, einen für jedes Zeichen. Die Anzahl der Lösungen hängt vom Zeichen $\Delta$ ab.

- Wenn $\Delta>0$ die Gleichung hat zwei verschiedene echte Lösungen.
- Wenn $\Delta=0$ die beiden Werte übereinstimmen und es nur eine Lösung gibt, die Doppelwurzel genannt wird.
- Wenn $\Delta<0$ die Gleichung keine echten Lösungen hat, weil die Quadratwurzel einer negativen Zahl nicht existiert.

Für $x^2-5x+6=0$ sind die Koeffizienten $a=1$, $b=-5$, $c=6$:
$$
\begin{aligned}
\Delta&=(-5)^2-4\cdot1\cdot6=25-24=1,\\[4pt]
x&=\frac{-(-5)\pm\sqrt1}{2\cdot1}=\frac{5\pm1}2,\\[4pt]
x_1&=\frac{5-1}2=2,\qquad x_2=\frac{5+1}2=3.
\end{aligned}
$$
Wenn die Wurzeln $x_1$ und $x_2$ sind, die polynomischen Faktoren als $a(x-x_1)(x-x_2)=ax^2-a(x_1+x_2)x+ax_1x_2$. Vergleich mit $ax^2+bx+c$ gibt die Summe und das Produkt der Wurzeln, ohne sie zu berechnen:
$$
x_1+x_2=-\frac ba,\qquad x_1x_2=\frac ca.
$$
Im Beispiel $2+3=5$ und $2\cdot3=6$.
:::

:::esempio{titolo="Parameter und doppelte Nullstelle"}
Ein **Parameter** ist ein Buchstabe, der sich von der Unbekannten unterscheidet und eine bestimmte, aber nicht spezifizierte Zahl angibt. In $x^2-8x+k=0$ ist der Parameter $k$ und die Koeffizienten $a=1$, $b=-8$, $c=k$. Die Diskriminante ist
$$
\Delta=(-8)^2-4\cdot1\cdot k=64-4k.
$$
Die Gleichung hat eine doppelte Wurzel, wenn $\Delta=0$, das heißt, wenn $64-4k=0$, was $4k=64$ und $k=16$ ergibt. Für $k=16$ ist die Gleichung $x^2-8x+16=0$, nämlich $(x-4)^2=0$, und die einzige Lösung ist $x=4$.

Wenn der Parameter im Koeffizienten von $x^2$ erscheint, für die Parameterwerte, die diesen Koeffizienten Null machen, hat die Gleichung höchstens einen Grad. Für $k=0$ wird die Gleichung $kx^2-8x+16=0$ $-8x+16=0$, mit Lösung $x=2$. Die Formel mit dem Diskriminant erfordert $a\ne0$, so dass diese Werte getrennt untersucht werden, zusammen mit allen Parameterwerten, die auch den Koeffizienten von $x$ Null machen.
:::

:::osservazione{#quadrato-completo titolo="Minima und Substitutionen"}
**Das Quadrat zu vollenden** bedeutet, ein Trinom als Quadrat eines Binomen plus einer Zahl umzuschreiben. In $x^2-8x+21$ sind die Begriffe $x^2-8x$ die ersten beiden der Entwicklung $(x-4)^2=x^2-8x+16$, wo $4$ ist die Hälfte von $8$. Daher gilt
$$
\begin{aligned}
x^2-8x+21&=(x^2-8x+16)+5\\
&=(x-4)^2+5.
\end{aligned}
$$
Das Quadrat $(x-4)^2$ ist positiv oder Null und entspricht nur für $x=4$ Null. Der Wert **Mindestwert** des Trinomials ist daher $5$, erreicht für $x=4$.

Eine Gleichung **biquadratisch** enthält nur $x^4$, $x^2$ und den Begriff bekannt, wie $x^4-5x^2+4=0$. Die Einstellung $u=x^2$ gibt $x^4=u^2$ an, und die Gleichung wird in der unbekannten $u$ zu einem zweiten Grad:
$$
\begin{aligned}
u^2-5u+4&=0\\
\Delta&=25-16=9\\
u&=\frac{5\pm3}2,\quad\text{also}\quad u=1\ \text{oder}\ u=4.
\end{aligned}
$$
Von $x^2=1$ erhält man $x=\pm1$ und von $x^2=4$ erhält man $x=\pm2$, so dass es vier Lösungen gibt. Ein negativer Wert von $u$ gibt keine echten Lösungen, weil $x^2$ nie negativ ist.
:::

## Ungleichungen und Vorzeichen

:::teorema{#disequazioni titolo="Rechenoperationen und Ordnung"}
Eine **Neuheit** in einem Unbekannten ist ein Vergleich zwischen zwei Seiten, die durch eines der Symbole $<$, $>$, $\le$, $\ge$ getrennt sind. Seine Lösungen sind die Werte des Unbekannten, die den Vergleich wahr machen. Die **Richtung** ist die Art, wie das Symbol zeigt.

Von der wahren Ungleichung $2<5$, die Zugabe von $3$ zu beiden Seiten ergibt $5<8$ und Multiplikation mit $3$ gibt $6<15$, beide wahr. Die Multiplikation um $-1$ ergibt $-2$ und $-5$, für die $-2>-5$ hält, mit der entgegengesetzten Richtung. Daher:

- die gleiche Zahl auf beiden Seiten hinzuzufügen oder zu subtrahieren, behält die Richtung;
- die Richtung erhält, wenn die positive Zahl multipliziert oder durch eine positive Zahl geteilt wird;
- Multiplikation oder Division durch eine negative Zahl kehrt die Richtung um.

In $-3x+6\le0$ subtrahiert man $6$ und teilt dann durch $-3$, die Richtung umkehrend:
$$
\begin{aligned}
-3x+6&\le0\\
-3x&\le-6\\
x&\ge2.
\end{aligned}
$$
Der Wert $x=2$ ist enthalten, da das Symbol $\le$ Gleichheit ermöglicht.

Ein Ausdruck, der das Unbekannte enthält, wie $x-4$, ist für einige Werte von $x$ positiv und für andere negativ, so dass das Multiplizieren mit ihm die Richtung unbestimmt lässt. Die Ungleichungen bei Produkten und Quotienten werden dadurch gelöst, dass das Zeichen jedes Faktors untersucht wird. Die Werte, bei denen die Faktoren Null sind, teilen die Linie in Dehnungen, und auf jedem jeder Faktor behält sein Zeichen.
:::

:::esempio{#segni-prodotti titolo="Vorzeichen eines Produkts"}
Die Ungleichung ist $(x+3)(x-1)>0$. Ein Produkt aus zwei Zahlen ist positiv, wenn sie das gleiche Zeichen und negativ haben, ansonsten. Der Faktor $x+3$ entspricht der Null für $x=-3$, das ist sein **null** und ist positiv für $x>-3$. Der Faktor $x-1$ hat die Null $x=1$ und ist für $x>1$ positiv. Die beiden Nullen teilen die Linie in drei Abschnitte, genannt **Intervalle**. Die Tabelle enthält für jedes Intervall eine Spalte und für jeden Faktor eine Zeile; die letzte Zeile gibt das Zeichen des Produktes an, das aus den beiden Zeilen oben gewonnen wird.

| |$x<-3$|$-3<x<1$|$x>1$|
|---|:---:|:---:|:---:|
|$x+3$|$-$|$+$|$+$|
|$x-1$|$-$|$-$|$+$|
|$(x+3)(x-1)$|$+$|$-$|$+$|

Das Produkt ist positiv bei $x<-3$ oder $x>1$. Die Werte $-3$ und $1$ sind ausgeschlossen, da dort das Produkt Null ist und das Symbol $>$ die Gleichheit ausschließt.

In der Abbildung sind die horizontalen Koordinaten der Punkte, an denen der Graph $y=(x+3)(x-1)$ über der horizontalen Achse liegt, die Lösung.

::grafico{f="(x+3)*(x-1)" xmin=-5 xmax=3 ymin=-5 ymax=10 punti="-3,0;1,0" titolo="Das Produkt ist dort positiv, wo der Graph über der waagerechten Achse liegt"}
:::

:::osservazione{#segni-frazioni titolo="Nullstellen, Nenner und Schnittpunkte"}
Ein Quotient ist positiv, wenn sein Zähler und Nenner das gleiche Zeichen wie ein Produkt haben. Die Werte, bei denen der Nenner Null ist, werden immer ausgeschlossen, da der Quotient dort nicht definiert ist. Für $\dfrac{x+1}{x-4}\le0$ entspricht der Zähler bei $-1$ Null und der Nenner bei $4$.

| |$x<-1$|$-1<x<4$|$x>4$|
|---|:---:|:---:|:---:|
|$x+1$|$-$|$+$|$+$|
|$x-4$|$-$|$-$|$+$|
|Quotient|$+$|$-$|$+$|

Der Quotient ist negativ zwischen $-1$ und $4$. Bei $x=-1$ ist es gleich Null, und das Symbol $\le$ erlaubt diesen Wert. Bei $x=4$ ist es undefiniert. Die Lösungen sind daher die Zahlen mit $-1\le x<4$. Dieser Satz wird $[-1,4)$ geschrieben, wobei eine quadratische Klammer anzeigt, dass der Endpunkt enthalten ist und eine Runde, die ausgeschlossen ist.

Ein Satz ohne Endpunkt auf einer Seite wird mit dem Symbol $\infty$ (Unendlichkeit) und einer runden Klammer geschrieben: $x\ge2$ entspricht $[2,+\infty)$ und $x<-3$ bis $(-\infty,-3)$. Das Symbol $\in$ wird als "zugehörig" bezeichnet und $\cup$ bezeichnet die **Union** aus zwei Sätzen. Die Lösungen $x<-3$ oder $x>1$ des vorherigen Beispiels sind $x\in(-\infty,-3)\cup(1,+\infty)$ geschrieben. Der **leere Satz** ohne Elemente wird durch $\varnothing$ bezeichnet.

Wenn die rechte Seite nicht Null ist, wie in $\dfrac{x+1}{x-4}\le2$, wird sie zur linken Seite bewegt und ein einzelner Bruchteil wird geschrieben, weil die Zeichentabelle einen Quotient mit Null vergleicht:
$$
\frac{x+1}{x-4}-2\le0,\qquad \frac{x+1-2(x-4)}{x-4}\le0,\qquad \frac{9-x}{x-4}\le0.
$$
Der Zähler $9-x$ ist positiv für $x<9$ und der Nenner $x-4$ positiv für $x>4$. Der Quotient ist daher negativ für $x<4$ oder $x>9$, gleich Null bei $x=9$ und ist bei $x=4$ undefiniert. Die Lösungen sind $x<4$ oder $x\ge9$, das heißt $x\in(-\infty,4)\cup[9,+\infty)$. Die Multiplikation beider Seiten um $x-4$ würde einen anderen Satz ergeben, weil $x-4$ für $x<4$ negativ ist und die Multiplikation durch eine negative Zahl die Richtung der Ungleichung umkehrt.

Wenn mehrere Bedingungen zusammenhalten müssen, sind die Lösungen die Zahlen, die alle von ihnen erfüllen, das heißt, der **-Durchschnitt** der Lösungssätze, die mit $\cap$ bezeichnet werden. Das Produkt $(x-1)(x+3)$ ist negativ zwischen $-3$ und $1$ und entspricht Null an den Endpunkten, so dass die Lösungen von $(x-1)(x+3)\le0$ das Intervall $[-3,1]$ bilden. Bei der Bedingung $x>0$ bleiben die Zahlen mit $0<x\le1$, das heißt $[-3,1]\cap(0,+\infty)=(0,1]$. Zero erfüllt $x>0$ nicht, während $1$ beide Bedingungen erfüllt.
:::

## Definitionsbedingungen und Wurzelgleichungen

:::definizione{#dominio titolo="Zulässige Werte"}
Die **Domain** eines Ausdrucks mit $x$ ist der Satz der reellen Zahlen $x$, für die jede angezeigte Operation durchgeführt werden kann. Es wird durch die **existenz Bedingungen** bestimmt, die beiden am häufigsten ist die folgende.

- Ein Nenner ist nicht Null. Für $\dfrac1{x-2}$ ist die Bedingung $x\ne2$ und die Definitionsmenge ist $\mathbb R\setminus\{2\}$ geschrieben, das heißt, alle reellen Zahlen außer $2$.
- Der Radikand einer Wurzel des geraden Index ist positiv oder Null. Für $\sqrt{x-2}$ ist die Bedingung $x\ge2$.

Für eine Quadratwurzel in einem Nenner halten beide, so dass der Radikand größer als Null ist. Für $\dfrac1{\sqrt{(x-1)(x+2)}}$ benötigt man $(x-1)(x+2)>0$. Das Produkt ist positiv, wenn die beiden Faktoren das gleiche Zeichen haben, das heißt, für $x<-2$ oder $x>1$.

Eine Vereinfachung hält die Existenzbedingungen des ursprünglichen Ausdrucks, wie es bei $\dfrac{x^2-9}{x-3}=x+3$ mit $x\ne3$ der Fall ist. Die Zahlen $3$ und $-3$ sind verschieden und haben das gleiche Quadrat, so dass die Gleichheit der Quadrate $A^2=B^2$ nicht impliziert $A=B$. Nach dem Quadrieren beider Seiten einer Gleichung überprüft man daher für jeden Wert gefunden, dass die beiden ursprünglichen Seiten das gleiche Zeichen haben.
:::

:::esempio{#equazioni-irrazionali titolo="Eine Wurzel beseitigen"}
Eine **irrationale Gleichung** hat die Unwissenheit unter dem Wurzelzeichen, wie $\sqrt{x+1}=x-1$. Die Bedingungen sind zweifach. Der Radikand ist positiv oder Null. Die rechte Seite ist auch positiv oder Null, weil sie der linken Seite gleicht, die eine Quadratwurzel ist:
$$
\begin{cases}
x+1\ge0,\\
x-1\ge0.
\end{cases}
$$
Die beiden Bedingungen $x\ge-1$ und $x\ge1$ halten für $x\ge1$ zusammen. Das Quadrieren beider Seiten beseitigt die Wurzel:
$$
\begin{aligned}
x+1&=(x-1)^2\\
x+1&=x^2-2x+1\\
0&=x^2-3x\\
0&=x(x-3).
\end{aligned}
$$
Das Quadrat wird erweitert, $x+1$ wird von beiden Seiten subtrahiert und $x$ wird herausgenommen. Durch die Eigenschaft Nullprodukt werden die Werte $x=0$ und $x=3$ gefunden. Der Wert $0$ erfüllt $x\ge1$ nicht und gibt $\sqrt1=1$ auf der linken und $-1$ auf der rechten Seite. Der Wert $3$ erfüllt den Zustand und gibt $\sqrt{3+1}=2$ und $3-1=2$. Die einzige Lösung ist $x=3$, und der Lösungssatz ist $\{3\}$.

In der Abbildung ist die Kurve der Graph von $y=\sqrt{x+1}$ und die Linie ist $y=x-1$. Sie treffen sich nur an der Stelle mit horizontaler Koordinaten $3$.

::grafico{f="sqrt(x+1);x-1" xmin=-1 xmax=5 ymin=-1 ymax=4 punti="3,2,pieno" titolo="Der Graph der Wurzelfunktion und die Gerade treffen sich nur im Punkt mit der Abszisse drei"}

Eine **irrationale Ungleichung** hat das Unbekannte unter einem Wurzelzeichen und einem Ungleichungszeichen, wie in $\sqrt{x-1}<2$. Der Radikand ist positiv oder Null, also $x\ge1$. Beide Seiten sind positiv oder null und zwischen Zahlen dieser Art squaring bewahrt die Reihenfolge, so squaring gibt $x-1<4$, das heißt, $x<5$. Die Lösungen sind die Zahlen mit $1\le x<5$, das heißt das Intervall $[1,5)$. Für $\sqrt{x-1}>2$ ergibt der gleiche Schritt $x-1>4$, das heißt $x>5$, und der Zustand $x\ge1$ ist bereits erfüllt. Bei einer negativen rechten Seite wird der Vergleich ohne Berechnungen entschieden, da eine Quadratwurzel positiv oder Null ist. Die Ungleichung $\sqrt{x-1}>-2$ trifft auf den gesamten Bereich $x\ge1$ zu, während $\sqrt{x-1}<-2$ keine Lösungen hat.
:::

:::attenzione{titolo="Division durch die Unbekannte"}
Indem Sie teilen Sie sich auf $x$ die beiden Gleichungsmitglieder $x(x-2)=0$ man erhält $x-2=0$, die nur die Lösung $x=2$. $x=0$ ist aber auch eine Lösung der ursprünglichen Gleichung, weil $0\cdot(0-2)=0$. Division bis $x$ erfordert $x\ne0$, so dass der Wert ausgelassen wurde. Die Eigenschaft Nullprodukt gibt beide Lösungen, $x=0$ und $x=2$. Ist eine Teilung erforderlich, wird der Fall eines Nullteilers getrennt untersucht.

Das gleiche geschieht in Gleichungen mit einem Parameter, wo ein Koeffizient für einige Parameterwerte Null ist. In $kx=3$, Division durch $k$ erfordert $k\ne0$ und gibt $x=\dfrac3k$; für $k=0$ wird die Gleichung $0=3$ und hat keine Lösungen.
:::
