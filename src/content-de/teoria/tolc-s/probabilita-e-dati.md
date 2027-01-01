---
titolo: "Wahrscheinlichkeit und Daten für den TOLC-S"
sommario: "Ergebnismengen, Abzählen, Ereignisse, Ziehungen, Häufigkeiten und Auswertung von Tabellen und Diagrammen."
---

## Mengen und Ergebnisse

:::definizione{#insiemi-ed-esiti titolo="Experiment, Ergebnis und Ereignis"}
Ein **Zufallsexperiment** ist ein Vorgang, dessen Ergebnis man vor der Durchführung nicht kennt, etwa ein Würfelwurf. Jeden möglichen Ausgang nennt man **Ergebnis**. Die Menge aller möglichen Ergebnisse heißt **Ergebnisraum**. Man bezeichnet sie mit dem griechischen Buchstaben $\Omega$ („Omega“). Beim Wurf eines sechsseitigen Würfels gilt
$$
\Omega=\{1,2,3,4,5,6\}.
$$

Ein **Event** ist ein Satz von einigen der Ergebnisse, das heißt, eine Teilmenge von $\Omega$, und wird mit einem Großbuchstaben geschrieben. Die Veranstaltung "eine gerade Zahl kommt" ist $A=\{2,4,6\}$. Ein Ereignis *occurs*, wenn das Ergebnis des Experiments eines seiner Elemente ist: Wenn 4 auftaucht, tritt $A$ auf; wenn 3 auftaucht, dann nicht.

Das **bestimmte Ereignis** enthält alle Ergebnisse, also fällt es mit $\Omega$ zusammen; für die Würfel ist das Ereignis "eine Zahl weniger als 7 kommt herauf" sicher. Das **unmögliche Ereignis** enthält keine Ergebnisse und ist die leere Menge, das mit $\varnothing$ bezeichnet wird; für die Würfel ist das Ereignis "ein 7 kommt" unmöglich.

Die **Wahrscheinlichkeit** eines Ereignisses $A$ ist eine Zahl zwischen 0 und 1, die misst, wie viel $A$ erwartet wird. Es ist geschrieben $P(A)$, "Wahrscheinlichkeit von $A$". Das bestimmte Ereignis hat Wahrscheinlichkeit $P(\Omega)=1$ und das unmögliche Ereignis hat Wahrscheinlichkeit $P(\varnothing)=0$. Ein negatives Ergebnis, oder eins größer als 1, signalisiert daher einen Fehler in der Berechnung.
:::

:::teorema{#equiprobabilita titolo="Wann lassen sich die Ergebnisse abzählen?"}
Die Ergebnisse eines Zufallsexperiments sind **gleich wahrscheinlich**, wenn jedes mit derselben Wahrscheinlichkeit eintritt. Bei einem **fairen**, also ungezinkten Würfel hat jede der sechs Augenzahlen die Wahrscheinlichkeit $\dfrac{1}{6}$.

Wenn $\Omega$ aus endlich vielen ebenso wahrscheinlichen Ergebnissen besteht, ist die Wahrscheinlichkeit eines Ereignisses $A$
$$
P(A)=\frac{|A|}{|\Omega|}.
$$
Das Symbol $|A|$ ist die Anzahl der Ergebnisse in $A$, den *günstigen Fällen*. Das Symbol $|\Omega|$ ist die Anzahl aller Ergebnisse, die *möglichen Fälle*. Für eine Messe die Veranstaltung "eine gerade Zahl kommt", $A=\{2,4,6\}$, hat 3 günstige Fälle aus 6 möglichen Fällen, so
$$
P(A)=\frac{3}{6}=\frac{1}{2}.
$$
Die Formel erfordert ebenso wahrscheinliche Ergebnisse. In einem geladenen Würfel enthält das gleiche Ereignis immer noch 3 Gesichter von 6, aber seine Wahrscheinlichkeit ist die Summe der Wahrscheinlichkeiten der drei Gesichter und hängt davon ab, wie der Würfel geladen wird.

Zwei faire Münzen sind gekippt. Buchstabe $H$ bedeutet Kopf (Englisch *head*) und Buchstabe $T$ bedeutet Kreuz (*tail*). Jedes Ergebnis ist ein bestelltes Paar Buchstaben, eins pro Münze, also $HT$ und $TH$ sind unterschiedliche Ergebnisse. Es gibt vier Ergebnisse,
$$
\Omega=\{HH,HT,TH,TT\},
$$
und sie sind ebenso wahrscheinlich, so dass jede Wahrscheinlichkeit $\dfrac{1}{4}$ hat. Das Ereignis „Es fällt genau einmal Kopf“ ist $\{HT,TH\}$. Es hat 2 günstige Fälle von 4, so dass seine Wahrscheinlichkeit $\dfrac{2}{4}=\dfrac{1}{2}$ ist.
:::

:::attenzione
Wenn zwei Münzen geworfen werden, sind "keine Köpfe", "ein Kopf" und "zwei Köpfe" drei mögliche Ergebnisse, aber sie sind nicht gleich wahrscheinlich, weil sie Wahrscheinlichkeiten $\dfrac{1}{4}$, $\dfrac{1}{2}$ und $\dfrac{1}{4}$ haben. Sie als 3 gleich wahrscheinliche Fälle zu zählen, würde den falschen Wert $\dfrac{1}{3}$ für "ein Kopf" geben.
:::

## Zählen mit Berücksichtigung der Reihenfolge

:::teorema{#conteggi titolo="Aufeinanderfolgende Entscheidungen und Multiplikationsprinzip"}
Die **Produktregel** zählt Fälle, ohne sie aufzulisten, auch bei Problemen, bei denen nichts zufällig gewählt wird. Wenn eine Wahl in zwei Stufen getroffen wird, mit $m$ Möglichkeiten in der ersten und $n$ in der zweiten, was auch immer die erste Wahl war, gibt es $m\cdot n$ Möglichkeiten in allen. Mit 3 T-Shirts und 2 Hosen passt jedes T-Shirt zu jedem der 2 Hosen, also sind es $3\cdot2=6$ Paare. Mit mehr als zwei Stufen werden die Möglichkeiten aller Stufen vervielfacht.

Es wird ein Code von 3 Buchstaben gebildet, die zwischen 4 Buchstaben $A,B,C,D$ ausgewählt wurden. Die Ordnung ist wichtig, weil $ABC$ und $CBA$ verschiedene Codes sind.

- **Alle Buchstaben sind verschieden.** Die erste Position hat 4 Möglichkeiten. Ein Buchstabe wurde verwendet, der zweite hat 3 und der dritte 2. Es gibt $4\cdot3\cdot2=24$ Codes. Ordnungssequenzen von $k$ verschiedenen Objekten, die aus $n$ ausgewählt werden, werden **Arrangements ohne Wiederholung** genannt.
- **Wiederholbares Bett.** Jede Position hat 4 Möglichkeiten, also sind es $4\cdot4\cdot4=4^3=64$ Codes. Ordnungsfolgen, in denen Objekte wiederholt werden können, werden **Arrangements mit Wiederholung** genannt; mit $n$ Objekten und $k$ Positionen gibt es $n^k$.

Eine Beschränkung einer Position reduziert ihre Möglichkeiten. In einer dreistelligen Zahl ist die erste Ziffer nicht 0, also hat sie 9 Möglichkeiten, und die anderen beiden haben jeweils 10. Es gibt $9\cdot10\cdot10=900$ dreistellige Zahlen.
:::

:::definizione{#permutazioni titolo="Reihenfolge und Permutationen"}
Eine **Permutation** von $n$ verschiedenen Objekten ist eine Möglichkeit, sie alle in eine Reihe zu stellen. Drei Bücher $A,B,C$ können auf 6 Wegen auf einem Regal platziert werden:
$$
ABC,\quad ACB,\quad BAC,\quad BCA,\quad CAB,\quad CBA.
$$
Tatsächlich hat der erste Platz 3 Möglichkeiten, der zweite 2 und der dritte 1 und $3\cdot2\cdot1=6$.

Das Produkt aller Ganzzahl von 1 bis $n$ wird als das **faktorielle** von $n$ bezeichnet. Es ist geschrieben $n!$ und lesen "$n$ faktorial":
$$
n!=n\cdot(n-1)\cdot(n-2)\cdots2\cdot1.
$$
Zum Beispiel $4!=4\cdot3\cdot2\cdot1=24$ und $5!=5\cdot4!=120$; nach dem Übereinkommen $0!=1$. Die Permutationen von $n$ verschiedenen Objekten sind $n!$.

Wenn einige der Objekte identisch sind, gibt es weniger als $n!$ voneinander abweichende Ordnungen. Das Wort "Mamma" hat 3 Buchstaben $M$ und 2 Buchstaben $A$. Wenn die 5 Briefe alle anders wären, hätten sie $5!=120$ Bestellungen. Die 3 Buchstaben $M$ untereinander zu tauschen, ändert auf $3!=6$ Weisen nichts an dem Wort, und dasselbe gilt für die $2!=2$ Swaps der $A$ Buchstaben. Jedes Wort wird daher $6\cdot2=12$ Mal gezählt, und die Anzahl der Anagramme, das heißt, aus verschiedenen Sequenzen der 5 Buchstaben, ist
$$
\frac{5!}{3!\cdot2!}=\frac{120}{12}=10.
$$

Mit der **Summeregel** wird, wenn eine Wahl auf eine von zwei Arten getroffen wird, die keine Fälle teilen, die Möglichkeiten der beiden Wege hinzugefügt. Ein Menü bietet 2 Starter und 4 Hauptgerichte. Ein einziges Gericht zu bestellen bedeutet, einen Starter *oder* einen Hauptgang zu wählen, so dass $2+4=6$ Möglichkeiten bestehen. Ein Starter *und* ein Hauptkurs zu bestellen bedeutet zwei aufeinanderfolgende Entscheidungen, so dass es $2\cdot4=8$ Möglichkeiten gibt. Wenn sowohl ein einzelnes Gericht als auch ein Paar Gerichte erlaubt sind, teilen sich die beiden Fälle keine Wahl und es gibt $6+8=14$ Möglichkeiten.
:::

:::esempio{titolo="Zwei benachbarte Personen in einer Reihe"}
Fünf Leute stehen in einer Schlange, und Ada und Bruno sind nebeneinander. Das Paar wird als ein einziger Block behandelt. Es gibt dann 4 Objekte zu bestellen, nämlich den Block und die anderen 3 Personen, und sie haben $4!=24$ Aufträge. Im Block gibt es 2 Befehle, denn Ada steht vor Bruno oder hinter ihm. Durch die Produktregel gibt es $2\cdot24=48$ Warteschlangen.
:::

## Ungeordnete Auswahl

:::definizione{#combinazioni titolo="Kombinationen und Mehrfachzählung"}
Eine **Kombination** ist eine Gruppe von $k$ Objekten, die aus $n$ verschiedenen Objekten ausgewählt wurden und bei denen die Bestellung nicht zählt.

Von 4 Personen werden $A,B,C,D$ 2 Vertreter gewählt. Es gibt $4\cdot3=12$ bestellte Paare. In dieser Liste erscheint jedes Paar 2 Mal, zum Beispiel als $AB$ und als $BA$, also sind die Paare ohne Bestellung $\dfrac{12}{2}=6$:
$$
AB,\quad AC,\quad AD,\quad BC,\quad BD,\quad CD.
$$
Die gleiche Gruppe mehrmals zu zählen, wird **überzählen** genannt, und die Division durch 2 entfernt sie. Im Allgemeinen erscheint jede Gruppe von $k$ Objekten $k!$ mal unter den geordneten Sequenzen, weil ihre Elemente $k!$ Ordnungen haben. Die Anzahl der Gruppen wird als **binomialer Koeffizient** $\dbinom{n}{k}$, gelesen "$n$ wählen $k$", und gleich
$$
\binom nk=\frac{n!}{k!(n-k)!},\qquad 0\le k\le n.
$$
Ein Komitee von 2 Personen aus 7 gewählt ist eine Gruppe ohne Ordnung, so dass die Anzahl der Ausschüsse ist
$$
\binom72=\frac{7!}{2!\cdot5!}=\frac{7\cdot6\cdot5!}{2\cdot5!}=\frac{42}{2}=21.
$$
Ein Stuhl und ein Sekretär aus 7 Menschen gewählt haben verschiedene Rollen, so dass die Ordnung zählt und es gibt $7\cdot6=42$ Möglichkeiten.

Kombinationen werden auch verwendet, um die Wahl der Positionen zu zählen. Ein Gitterweg von 3 Stufen rechts und 2 Stufen nach oben wird durch die 2 Positionen, unter den 5, der Aufwärtsstufen bestimmt. Es gibt daher $\dbinom{5}{2}=\dfrac{5!}{2!\cdot3!}=\dfrac{120}{12}=10$ Wege.
:::

:::esempio{titolo="Genau zwei Elemente einer Kategorie"}
Eine Urne, das heißt ein Behälter, aus dem man ohne zu schauen zieht, hält 3 rote und 3 blaue Kugeln, nummeriert, so dass alle voneinander getrennt werden können. Es werden 3 Kugeln zusammen extrahiert, so dass die Reihenfolge nicht zählt und die Gruppen von 3 Kugeln sind equibable. Wir wollen die Wahrscheinlichkeit von 2 roten Kugeln.

Die möglichen Fälle sind die Gruppen von 3 Bällen, die aus 6, d.h. $\dbinom{6}{3}=\dfrac{6!}{3!\cdot3!}=\dfrac{720}{36}=20$, gewählt werden. Eine Gruppe mit genau 2 roten Kugeln wird gebildet, indem 2 rot von 3, $\dbinom{3}{2}=3$ und 1 blau von 3, $\dbinom{3}{1}=3$ gewählt wird. Durch die Produktregel ist die Anzahl der günstigen Fälle
$$
N=\binom32\binom31=3\cdot3=9.
$$
Die erforderliche Wahrscheinlichkeit ist $\dfrac{9}{20}$.

Das Wort "genau" schließt die Gruppen mit 1 roten Kugeln und die Gruppe mit 3 roten Kugeln aus. Bei "mindestens 2 roten Kugeln" wird die einzelne Gruppe von 3 roten Kugeln hinzugefügt, so dass die günstigen Fälle $9+1=10$ werden und die Wahrscheinlichkeit $\dfrac{10}{20}=\dfrac{1}{2}$ wird.
:::

## Vereinigung und Komplement

:::definizione{#unione-e-complemento titolo="Operationen mit Ereignissen"}
Ein Würfel wird gerollt und zwei Ereignisse werden berücksichtigt: $A=\{2,4,6\}$, "eine gerade Zahl kommt", und $B=\{4,5,6\}$, "eine Zahl größer als 3 kommt". Von zwei Ereignissen werden andere mit drei Operationen gebaut.

- Die **Union** $A\cup B$, die "$A$ Einheit $B$" lautet, besteht aus den Ergebnissen, die zu mindestens einem der beiden Ereignisse gehören. Es bedeutet "$A$ oder $B$". Hier $A\cup B=\{2,4,5,6\}$.
- Der **Schnittmenge** $A\cap B$, lesen "$A$ Kreuzung $B$", besteht aus den Ergebnissen, die zu beiden Ereignissen gehören. Es bedeutet "$A$ und $B$". Hier $A\cap B=\{4,6\}$.
- Das **Komplement** von $A$ ist $A^c$ geschrieben und lautet "$A$ Komplement". Es besteht aus den Ergebnissen von $\Omega$ nicht zu $A$ gehören. Es bedeutet "nicht $A$". Hier $A^c=\{1,3,5\}$, das heißt, "eine ungerade Zahl kommt auf."

In Fragen, "$A$ oder $B$" auch den Fall, in dem beide auftreten. Der Ausdruck "genau einer der beiden" bezeichnet stattdessen die Vereinigung ohne Schnitt, d.h. $\{2,5\}$.

Zwei Ereignisse sind **disjunkt** oder unvereinbar, wenn sie keine Ergebnisse teilen, das heißt, wenn $A\cap B=\varnothing$. Die Ereignisse "a 1 kommt herauf" und "a 2 kommt herauf" sind disjunkt; $A$ und $B$ sind nicht, weil sie die Ergebnisse teilen 4 und 6.

In der Abbildung stellen die beiden Kreise $A$ und $B$ dar, und der hervorgehobene Bereich ist die Schnittmenge $A\cap B$.

::venn{tipo="due" zone="ab" titolo="Die Schnittmenge enthält nur die beiden Ereignissen gemeinsamen Ergebnisse"}
:::

:::teorema{#regole-eventi titolo="Addition von Wahrscheinlichkeiten und Gegenwahrscheinlichkeit"}
Für jedes Paar von Veranstaltungen $A$ und $B$ gelten zwei Regeln:
$$
P(A^c)=1-P(A),\qquad
P(A\cup B)=P(A)+P(B)-P(A\cap B).
$$
**Ergänzende Regel.** Die Ereignisse $A$ und $A^c$ teilen keine Ergebnisse und zusammen bilden alle $\Omega$, so dass ihre Wahrscheinlichkeiten bis zu 1 addieren. Für eine Messe die "a 6 kommt herauf" hat Wahrscheinlichkeit $\dfrac{1}{6}$, daher "a 6 kommt nicht herauf" hat Wahrscheinlichkeit $1-\dfrac{1}{6}=\dfrac{5}{6}$.

Das Gegenereignis zu "mindestens eins" ist "keine". Für zwei faire Münzen ist "kein Kopf" das einzige Ergebnis $TT$, das Wahrscheinlichkeit $\dfrac{1}{4}$ hat, also "mindestens ein Kopf" Wahrscheinlichkeit $1-\dfrac{1}{4}=\dfrac{3}{4}$.

**Unionsregel.** In der Summe $P(A)+P(B)$ werden die gemeinsamen Ergebnisse zweimal gezählt, und die Abzüge $P(A\cap B)$ lassen sie einmal gezählt. Für $A=\{2,4,6\}$ und $B=\{4,5,6\}$ haben wir $P(A)=\dfrac{3}{6}$, $P(B)=\dfrac{3}{6}$ und $P(A\cap B)=\dfrac{2}{6}$, also
$$
P(A\cup B)=\frac{3}{6}+\frac{3}{6}-\frac{2}{6}=\frac{4}{6}=\frac{2}{3}.
$$
$A\cup B=\{2,4,5,6\}$ hat 4 von 6 Ergebnissen. Ohne die Subtraktion würden die Ereignisse "eine Zahl größer als 1" und "eine gerade Zahl kommt" $\dfrac{5}{6}+\dfrac{3}{6}=\dfrac{8}{6}$ geben, ein Wert größer als 1. Wenn $A$ und $B$ disjunkt sind, dann $P(A\cap B)=0$ und die Regel reduziert sich auf $P(A\cup B)=P(A)+P(B)$.

Für "genau eines der beiden" wird der Schnittpunkt von beiden Ereignissen entfernt, so dass er zweimal subtrahiert wird: $P(A)+P(B)-2P(A\cap B)=\dfrac{3}{6}+\dfrac{3}{6}-\dfrac{4}{6}=\dfrac{1}{3}$, d.h. 2 Ergebnisse von 6.

Die Notation $A\subseteq B$ wird mit "$A$ ist in $B$" bezeichnet und bedeutet, dass jedes Ergebnis von $A$ auch zu $B$ gehört. In diesem Fall $P(A)\le P(B)$, weil $B$ alle Ergebnisse von $A$ enthält. Zum Beispiel ist "ein 6 kommt herauf" in "eine gerade Zahl kommt herauf" enthalten, und in der Tat $\dfrac{1}{6}\le\dfrac{3}{6}$.
:::

## Unabhängigkeit und bedingte Wahrscheinlichkeit

:::definizione{#indipendenza-e-condizionamento titolo="Die Bezugsgruppe einschränken"}
Ein fairer Tod wird gerollt und wir erfahren, dass eine gerade Zahl kam, aber nicht welche. Die Ergebnisse sind noch möglich 2, 4 und 6, alle mit der gleichen Wahrscheinlichkeit. Die Wahrscheinlichkeit, dass 6 kam, ist daher $\dfrac{1}{3}$, während vor der Information war es $\dfrac{1}{6}$.

Die **bedingte Wahrscheinlichkeit** von $A$ gegeben $B$ ist die Wahrscheinlichkeit von $A$ berechnet, wissend, dass $B$ aufgetreten ist. Es ist geschrieben $P(A\mid B)$ und lesen "Wahrscheinlichkeit von $A$ gegeben $B$". Links vom vertikalen Balken ist das Ereignis, dessen Wahrscheinlichkeit erforderlich ist, rechts die bekannte Information. Wenn $P(B)>0$, wird es durch definiert
$$
P(A\mid B)=\frac{P(A\cap B)}{P(B)}.
$$
Die Information reduziert den Ergebnisraum auf das Ereignis $B$ allein, weshalb $P(B)$ der Nenner ist. Was von $A$ übrig bleibt, ist der Teil, der in $B$ enthalten ist, d.h. $A\cap B$, der Zähler. Die Bedingung $P(B)>0$ vermeidet die Teilung durch Null.

Für den Tod, mit $A=\{6\}$ und $B=\{2,4,6\}$, haben wir $A\cap B=\{6\}$, $P(A\cap B)=\dfrac{1}{6}$ und $P(B)=\dfrac{3}{6}=\dfrac{1}{2}$. Die Formel gibt
$$
P(A\mid B)=\frac{\frac{1}{6}}{\frac{1}{2}}=\frac{1}{6}\cdot2=\frac{2}{6}=\frac{1}{3},
$$
den gleichen Wert, der durch Zählen der verbleibenden Ergebnisse gefunden wird. In Fragen wird bedingte Wahrscheinlichkeit durch "gegebenens", "wissend das", "unter denen, die" eingeführt.
:::

:::attenzione
$P(A\mid B)$ und $P(B\mid A)$ sind zwei verschiedene Wahrscheinlichkeiten, weil die bekannten Informationen unterschiedlich sind. Die Wahrscheinlichkeit, dass 6 kam, da die Zahl ist sogar $\dfrac{1}{3}$. Die Wahrscheinlichkeit, dass die Zahl sogar gegeben ist, dass 6 kam, ist 1, weil 6 ist gleich.
:::

:::definizione{#indipendenza titolo="Unabhängigkeit und Unvereinbarkeit"}
Eine faire Münze wird zweimal geworfen. Da der erste Wurf Köpfe gab, ändert sich die Wahrscheinlichkeit der Köpfe auf der zweiten, die noch $\dfrac{1}{2}$ ist, nicht.

Zwei Ereignisse $A$ und $B$ sind **unabhängig**, wenn die Wahrscheinlichkeit, dass beide auftreten, das Produkt der beiden Wahrscheinlichkeiten ist:
$$
P(A\cap B)=P(A)P(B).
$$
Wenn $P(B)>0$, die beiden Seiten durch $P(B)$ teilt, ergibt $\dfrac{P(A\cap B)}{P(B)}=P(A)$, das heißt $P(A\mid B)=P(A)$. Das Wissen, dass $B$ aufgetreten ist, ändert somit nicht die Wahrscheinlichkeit von $A$.

Für die beiden Würfe, das Ereignis $A$, "Kopfe auf dem ersten Wurf", ist $\{HH,HT\}$ und hat Wahrscheinlichkeit $\dfrac{2}{4}=\dfrac{1}{2}$. Das Ereignis $B$, "Kopfe auf der zweiten Wurf", ist $\{HH,TH\}$ und hat Wahrscheinlichkeit $\dfrac{1}{2}$. Der Schnittpunkt ist $\{HH\}$, mit Wahrscheinlichkeit $\dfrac{1}{4}$. Da $\dfrac{1}{2}\cdot\dfrac{1}{2}=\dfrac{1}{4}$ sind die Gleichheit und die beiden Ereignisse **unabhängig**. Aus diesem Grund ist selbst nach vielen aufeinander folgenden Köpfen die Wahrscheinlichkeit von Köpfen auf dem nächsten Wurf noch $\dfrac{1}{2}$.

Zwei Ereignisse mit gleicher Wahrscheinlichkeit sind nicht zwangsläufig unabhängig. Beim Wurf eines fairen Würfels haben die Ereignisse $A=\{2,4,6\}$ und $B=\{4,5,6\}$ jeweils die Wahrscheinlichkeit $\dfrac{1}{2}$. Das Produkt dieser Wahrscheinlichkeiten ist $\dfrac{1}{4}$. Der Schnitt $\{4,6\}$ hat dagegen die Wahrscheinlichkeit $\dfrac{2}{6}=\dfrac{1}{3}$. Die Ereignisse sind also **nicht unabhängig**.

Zwei **unkompatible** Ereignisse, d.h. disjunkt Ereignisse mit positiven Wahrscheinlichkeiten sind nicht unabhängig, da ihre Kreuzung Wahrscheinlichkeit 0 hat, während das Produkt $P(A)P(B)$ positiv ist. Für eine Messe die "a 1 kommt" und "a 2 kommt" sind unvereinbar, und das Produkt ihrer Wahrscheinlichkeiten ist $\dfrac{1}{6}\cdot\dfrac{1}{6}=\dfrac{1}{36}$, das ist anders als 0. In der Tat, da ein 1 kam, schließt sich an, dass ein 2 kam.

Zusätzliche Informationen können dazu führen, dass zwei Ereignisse ihre Unabhängigkeit verlieren. Für die beiden Würfe, da mindestens ein Kopf kam, bleiben die drei Ergebnisse $HH,HT,TH$, ebenso wahrscheinlich. $A$ und $B$ haben jeweils eine Wahrscheinlichkeit von $\dfrac{2}{3}$ und der Schnittpunkt $\{HH\}$ eine Wahrscheinlichkeit von $\dfrac{1}{3}$. Da $\dfrac{2}{3}\cdot\dfrac{2}{3}=\dfrac{4}{9}\ne\dfrac{1}{3}$ sind mit dieser Information $A$ und $B$ nicht mehr unabhängig.

In Fragen wird die Unabhängigkeit durch den Text ("unabhängige Würfe", "Zieht mit Ersatz", in dem das Objekt zurück vor dem nächsten Ziehen gelegt wird) oder wird mit der Produktgleichheit überprüft. Wenn $A$ und $B$ unabhängig sind, so sind die Ergänzungen $A^c$ und $B^c$.
:::

:::esempio{titolo="Mindestens eines von zwei Geräten"}
Zwei Geräte arbeiten unabhängig, die erste mit Wahrscheinlichkeit $\dfrac{4}{5}$ und die zweite mit Wahrscheinlichkeit $\dfrac{3}{4}$. Wir wollen die Wahrscheinlichkeit, dass mindestens ein Werk, seine Ergänzung ist "weder Werke". Die erste funktioniert nicht mit Wahrscheinlichkeit $1-\dfrac{4}{5}=\dfrac{1}{5}$ und die zweite mit Wahrscheinlichkeit $1-\dfrac{3}{4}=\dfrac{1}{4}$. Die Summanden sind auch unabhängig, so dass weder funktioniert mit Wahrscheinlichkeit $\dfrac{1}{5}\cdot\dfrac{1}{4}=\dfrac{1}{20}$. Die erforderliche Wahrscheinlichkeit ist $1-\dfrac{1}{20}=\dfrac{19}{20}$. Wenn die beiden Geräte eine gemeinsame Ursache für einen Ausfall hätten, wie die gleiche Stromversorgung, wären die Ausfälle nicht unabhängig und das Produkt würde nicht gelten.
:::

:::esempio{titolo="Genau dreimal Kopf bei vier Würfen"}
Eine faire Münze wird 4-mal unabhängig geworfen. Jede Folge von 4 Ergebnissen hat die Wahrscheinlichkeit $\dfrac{1}{2}\cdot\dfrac{1}{2}\cdot\dfrac{1}{2}\cdot\dfrac{1}{2}=\dfrac{1}{16}$. Es gibt 4 Folgen mit genau 3-mal Kopf, eine für jede mögliche Position des Ergebnisses Zahl. Diese Folgen sind $HHHT,HHTH,HTHH,THHH$. Die Wahrscheinlichkeit für genau 3-mal Kopf beträgt daher $4\cdot\dfrac{1}{16}=\dfrac{1}{4}$.

Zeigt eine unfaire Münze bei jedem Wurf mit Wahrscheinlichkeit $p$ Kopf, so sind Folgen mit unterschiedlich vielen Kopfergebnissen nicht mehr gleich wahrscheinlich. Jede Folge mit 3-mal Kopf und 1-mal Zahl hat die Wahrscheinlichkeit $p\cdot p\cdot p\cdot(1-p)=p^3(1-p)$. Die Wahrscheinlichkeit für genau 3-mal Kopf ist $4p^3(1-p)$. Dasselbe gilt für 4 beliebige unabhängige Versuche mit der Erfolgswahrscheinlichkeit $p$.
:::

## Ziehungen und Baumdiagramme

:::teorema{#estrazioni-e-diagrammi-ad-albero titolo="Wahrscheinlichkeit entlang eines Pfades"}
Aus der Definition $P(B\mid A)=\dfrac{P(A\cap B)}{P(A)}$, die beide Seiten mit $P(A)$ multipliziert, erhält man die **Multiplikationsregel**, die bei $P(A)>0$ gilt:
$$
P(A\cap B)=P(A)P(B\mid A).
$$
Die Wahrscheinlichkeit, dass sowohl $A$ als auch $B$ auftreten, ist die Wahrscheinlichkeit, $A$ mal die Wahrscheinlichkeit von $B$ gegeben $A$. Die Regel gilt auch, wenn $A$ und $B$ einander nicht rechtzeitig folgen.

Aus einer Urne mit 3 roten und 2 blauen Kugeln werden zwei nacheinander gezogen. Wir wollen die Wahrscheinlichkeit, dass beide rot sind. Die Veranstaltung $A$ ist "die erste ist rot" und die Veranstaltung $B$ ist "die zweite ist rot".

- **Ohne Zurücklegen**, d.h. ohne den ersten Ball wieder in die Urne zu stecken. 3 rote Kugeln sind von 5, also $P(A)=\dfrac{3}{5}$. Nach einem roten Ball bleiben 4 Bälle, 2 davon rot, also $P(B\mid A)=\dfrac{2}{4}$. Die erforderliche Wahrscheinlichkeit ist $\dfrac{3}{5}\cdot\dfrac{2}{4}=\dfrac{6}{20}=\dfrac{3}{10}$.
- **Mit Reintegration**, d.h. indem der erste Ball wieder in die Urne gelegt wird. Die Urne kehrt zurück, wie es war, also $P(B\mid A)=\dfrac{3}{5}$ und die beiden Ziehungen sind unabhängig. Die erforderliche Wahrscheinlichkeit ist $\dfrac{3}{5}\cdot\dfrac{3}{5}=\dfrac{9}{25}$.

Ein **Baumdiagramm** stellt ein mehrstufiges Experiment dar. Von einem Ausgangspunkt aus gibt es für jedes Ergebnis der ersten Stufe einen Zweig, und vom Ende jedes Zweigs beginnen die Zweige der zweiten Stufe. Jeder Zweig trägt die Wahrscheinlichkeit dieses Ergebnisses, bedingt durch die Zweige vor ihm. Ein **Strecke** ist eine Folge von Zweigen vom Anfang bis zum letzten Schritt.

- Die Wahrscheinlichkeiten der Zweige, die von demselben Punkt beginnen, addieren sich zu 1.
- Die Wahrscheinlichkeit eines Pfades ist das Produkt der Wahrscheinlichkeiten seiner Zweige, durch die Multiplikationsregel.
- Die Wahrscheinlichkeit eines Ereignisses ist die Summe der Wahrscheinlichkeiten der Pfade, die es erzeugen, weil verschiedene Pfade disjunkt Ereignisse sind.
:::

:::esempio{titolo="Baumdiagramm für zweimaliges Ziehen ohne Zurücklegen"}
Der Baum der beiden zeichnet ohne Zurücklegen aus der Urne mit 3 roten und 2 blauen Kugeln hat vier Wege.

| Pfad | Produkt aus beiden Zweigen |
| --- | :---: |
| rothaarig, rothaarig | $\dfrac{3}{5}\cdot\dfrac{2}{4}=\dfrac{6}{20}$ |
| rot, blau | $\dfrac{3}{5}\cdot\dfrac{2}{4}=\dfrac{6}{20}$ |
| blau, rothaarig | $\dfrac{2}{5}\cdot\dfrac{3}{4}=\dfrac{6}{20}$ |
| blau, blau | $\dfrac{2}{5}\cdot\dfrac{1}{4}=\dfrac{2}{20}$ |

Nach einem roten Ball 2 rot und 2 blau bleiben; nach einem blauen Ball 3 rot und 1 blau bleiben. Die Wahrscheinlichkeit einer roten Kugel beim zweiten Ziehen ist daher je nach Farbe des ersten $\dfrac{2}{4}$ oder $\dfrac{3}{4}$, und aus diesem Grund ohne Zurücklegen sind die beiden Ziehungen nicht unabhängig. Das Ereignis "zwei Kugeln in verschiedenen Farben" wird durch die Pfade "rot, blau" und "blau, rot" erzeugt, so dass es Wahrscheinlichkeit $\dfrac{6}{20}+\dfrac{6}{20}=\dfrac{12}{20}=\dfrac{3}{5}$ hat.
:::

:::esempio{#probabilita-totale titolo="Pfadsumme und Rückschluss aus Daten"}
Eine von zwei Urnen wird durch Werfen einer fairen Münze gewählt, so dass jede Urn Wahrscheinlichkeit $\dfrac{1}{2}$ hat. Urn $U_1$ hält 3 rote Kugeln und 1 blaue, Urn $U_2$ hält 1 rote und 3 blaue. Ein Ball wird aus der gewählten Urne gezogen, und $R$ ist das Ereignis "der Ball ist rot".

**Wahrscheinlichkeit einer roten Kugel.** Der Baum hat zwei Pfade, die mit einem roten Ball enden, einer für jede Urne:
$$
P(U_1\cap R)=\frac12\cdot\frac34=\frac38,\qquad
P(U_2\cap R)=\frac12\cdot\frac14=\frac18.
$$
Ihre Summe ist $P(R)=\dfrac{3}{8}+\dfrac{1}{8}=\dfrac{4}{8}=\dfrac{1}{2}$.

**Umkehrinformationen.** Der Ball ist rot gezeichnet und die Wahrscheinlichkeit, dass er aus $U_1$ kommt, ist erforderlich, das heißt, $P(U_1\mid R)$. Für die Definition der konditionierten Wahrscheinlichkeit
$$
P(U_1\mid R)=\frac{P(U_1\cap R)}{P(R)}=\frac{\frac{3}{8}}{\frac{1}{2}}=\frac{3}{8}\cdot2=\frac{6}{8}=\frac{3}{4}.
$$
Der Zähler ist die Wahrscheinlichkeit des Pfades, der durch $U_1$ geht, und der Nenner ist die Summe der Wahrscheinlichkeiten der Pfade, die mit einem roten Ball enden. Ein roter Ball kommt aus beiden Urnen, aber es zeichnet die Wahrscheinlichkeit von $U_1$ von $\dfrac{1}{2}$ bis $\dfrac{3}{4}$, weil $U_1$ hält mehr rote Kugeln als $U_2$.
:::

## Variablen und Häufigkeiten

:::definizione{#variabili titolo="Was wird beobachtet?"}
Eine statistische Erhebung erfasst Daten über Personen oder Objekte, die **Einheiten** genannt werden.

- Die **Bevölkerung** ist die Gesamtheit aller Einheiten, die die Erhebung betrifft, z.B. die Schüler einer Schule.
- Die **Probe** ist der tatsächlich beobachtete Teil der Bevölkerung, zum Beispiel die 50 befragten Studenten.
- Eine **variable** ist die auf jeder Einheit gemessene Eigenschaft, z. B. die Augenfarbe oder die Höhe.

Es gibt zwei Arten von Variablen.

- Eine **qualitative Variable** hat Werte für Kategorien, wie Augenfarbe oder Pflanzenart.
- Eine Variable **quantitativ** hat Zahlenwerte. Es ist **diskret**, wenn die Werte aus Zählen kommen, wie die Anzahl der Bücher geliehen. Es ist **kontinuierlich**, wenn die Werte von der Messung kommen und sind beliebige Zahlen in einem Intervall, wie eine Masse oder eine Dauer.

Eine Masse bleibt auch dann bestehen, wenn die Ausstellung auf $2{,}3\,\mathrm{kg}$ abgerundet wird. Eine qualitative Variable bleibt auch dann qualitativ, wenn die Kategorien numerische Codes haben: Wenn drei Arten 1, 2 und 3 gekennzeichnet werden, ist der Mittelwert der Codes bedeutungslos, weil der Mittelwert nur für quantitative Variablen berechnet wird.
:::

:::definizione{#frequenze titolo="Absolute, relative und kumulierte Häufigkeiten"}
Es wird gefragt, 16 Studenten, wie viele Bücher sie in einem Monat geliehen haben. Die Tabelle fasst die Antworten zusammen, und $N=16$ ist die Gesamtzahl der Beobachtungen.

| Bücher | Absolute Häufigkeit | Relative Häufigkeit | Kumulierte Häufigkeit |
| :---: | :---: | :---: | :---: |
| 0 | 5 | $\dfrac{5}{16}$ | 5 |
| 1 | 7 | $\dfrac{7}{16}$ | 12 |
| 2 | 3 | $\dfrac{3}{16}$ | 15 |
| 3 | 1 | $\dfrac{1}{16}$ | 16 |

- Die **absolute Frequenz** eines Wertes ist die Anzahl der Male, in denen der Wert erscheint. Es wird $n_i$ geschrieben, wo das Subskript $i$ die Werte: $n_1=5$, $n_2=7$ usw. nummeriert. Die absoluten Frequenzen addieren sich zu $N$, in der Tat $5+7+3+1=16$.
- Die **relative Frequenz** eines Wertes ist der Bruchteil der Daten mit diesem Wert, d.h. $f_i=\dfrac{n_i}{N}$. Der Wert 1 ist relativ häufig $\dfrac{7}{16}=0{,}4375$, d. h. $43{,}75\%$ der Daten. Die relativen Frequenzen addieren sich zu 1.
- Die **kumulative Häufigkeit** bis zu einem Wert ist die Anzahl der Beobachtungen, die kleiner oder gleich diesem Wert sind. Es wird durch Hinzufügen der absoluten Frequenzen aus der ersten Zeile nach unten in die Zeile des Wertes: $5$, dann $5+7=12$, dann $12+3=15$, dann $15+1=16$. Die kumulative Frequenz nimmt nie ab, und die letzte ist $N$.

Der Unterschied zwischen zwei aufeinander folgenden kumulativen Frequenzen ist eine absolute Frequenz. Die kumulativen Frequenzen bis 2 und bis 1 betragen 15 und 12, so dass der Wert 2 $15-12=3$ mal vorkommt.

Die kumulativen Frequenzen zeigen, welcher Wert in der Liste der Daten in steigender Reihenfolge jeden Platz belegt. Bei der kumulierten 5 enthalten die Plätze vom ersten bis zum fünften Platz den Wert 0. Für die kumulierte Zahl 12 enthalten die Plätze vom sechsten bis zwölften Platz den Wert 1. Die beiden zentralen Orte von 16, die achte und die neunte, enthalten daher beide 1. Der Wert an der zentralen Stelle wird Median genannt, und hier ist es 1.

Eine absolute Häufigkeit wird zusammen mit der Summe, die sie bezieht sich auf interpretiert: 12 Studenten von 30 sind $40\%$, während 12 Studenten von 60 $20\%$ sind.

Wenn ein Fragebogen mehrere Antworten erlaubt, wird dieselbe Person in mehreren Kategorien gezählt und die Summe der Häufigkeiten übersteigt die Anzahl der Personen. Von 10 Personen wählen 7 das Kino und 6 wählen Sport, mit Summe $7+6=13$.
:::

## Mittelwert, Median und Variablen

:::definizione{#media-mediana-e-variabili titolo="Mittelwert und Gewichte"}
Der **arithmetische Mittelwert** der $N$ numerischen Daten ist ihre Summe geteilt durch $N$. Es ist geschrieben $\bar x$, lesen "$x$ bar". Die vier Marken $6,7,8,7$ haben
$$
\bar x=\frac{6+7+8+7}{4}=\frac{28}{4}=7.
$$
Wenn die Daten in einer Frequenztabelle zusammengefasst werden, tritt der Wert $x_i$ $n_i$ mal auf, so dass er das Produkt $n_ix_i$ zur Summe beiträgt. Das Mittel ist dann
$$
\bar x=\frac{\sum_i n_ix_i}{\sum_i n_i}.
$$
Das Symbol $\sum$, das griechische Großbuchstabensigma, wird als "Summe" bezeichnet. Der Zähler ist die Summe der Produkte $n_ix_i$ über alle Werte, und der Nenner ist die Summe der Frequenzen, das heißt $N$. Für die Bücher der 16 Studenten, mit Werten $0,1,2,3$ und Frequenzen $5,7,3,1$, ergibt sich daraus
$$
\bar x=\frac{5\cdot0+7\cdot1+3\cdot2+1\cdot3}{16}=\frac{0+7+6+3}{16}=\frac{16}{16}=1.
$$
In dieser Formel werden die Frequenzen auch **Gewichte** genannt, und der Mittelwert wird **gewichteter Mittelwert** genannt.

Der Mittelwert hat die gleiche Einheit wie die Daten und liegt zwischen dem kleinsten und dem größten Wert. Aus dem Mittelwert und der Anzahl der Beobachtungen erhält man die Summe der Daten, $N\cdot\bar x$: vier Marken mit mittlerem 7 haben Summe $4\cdot7=28$. Die einzelnen Daten und der Median, also der zentrale Wert der bestellten Daten, können nicht ermittelt werden. Die Daten $4,4,4,16$ haben auch Summe 28 und bedeuten 7, aber ihr zentraler Wert ist 4, während der der bestellten Marken $6,7,7,8$ 7 ist.
:::

:::esempio{titolo="Mittelwert zweier zusammengefasster Gruppen"}
Eine Gruppe von 10 Studenten hat 18 und eine Gruppe von 30 Studenten 26. Die Summe der Partituren der ersten Gruppe ist $10\cdot18=180$ und die der zweiten $30\cdot26=780$. Die Mittel der 40 Studenten sind
$$
\bar x=\frac{180+780}{40}=\frac{960}{40}=24.
$$
Das Ergebnis ist näher an 26 als 18, weil die zweite Gruppe größer ist. Der Mittelwert der beiden Mittel, $\dfrac{18+26}{2}=22$, ist von 24 verschieden. Die beiden Werte stimmen nur für Gruppen mit der gleichen Anzahl von Beobachtungen oder mit gleichen Mitteln überein.
:::

:::definizione{#mediana-moda titolo="Zentrale Lage und Streuung"}
Der **median** ist der Wert an der zentralen Stelle, wenn die Daten in steigender Reihenfolge geschrieben werden, einschließlich Wiederholungen.

- Wenn die Zahl $N$ der Daten ungerade ist, ist die zentrale Stelle die Zahl $\dfrac{N+1}{2}$. Für die 5 Werte $3,5,5,8,9$ ist es Platz $\dfrac{5+1}{2}=3$, und der Median ist der dritte Wert, d.h. 5.
- Wenn $N$ gleich ist, sind die zentralen Orte $\dfrac{N}{2}$ und $\dfrac{N}{2}+1$, und der Median ist das Mittel der beiden Werte, die sie besetzen. Für die 4 Daten $3,5,6,8$ sind die zweit- und dritt Platz, und der Median ist $\dfrac{5+6}{2}=5{,}5$.

Mindestens die Hälfte der Daten ist kleiner oder gleich dem Median und mindestens die Hälfte ist größer oder gleich dem Median. Der Median erfordert nur, dass die Daten bestellt werden können, so dass sie auch für geordnete Kategorien wie "niedrig", "mittel", "hoch" existieren.

Für die Bücher der 16 Studenten sind die zentralen Plätze $\dfrac{16}{2}=8$ und $\dfrac{16}{2}+1=9$. Bei den kumulativen Frequenzen 5 und 12 enthalten beide den Wert 1, der Median ist $\dfrac{1+1}{2}=1$.

Der Median von zwei Gruppen zusammen wird auf der vollständigen Liste der Daten berechnet, da die beiden Medianwerte nicht ausreichen, um sie zu bestimmen. Gruppen $1,2,9$ und $3,4,5$ haben median 2 und 4, und zusammengesammelt haben mediane $\dfrac{3+4}{2}=3{,}5$. Die Gruppen $2,2,2$ und $4,4,4$ haben auch Median 2 und 4, aber kombiniert haben sie Median $\dfrac{2+4}{2}=3$.

Der **mode** ist der Wert mit der höchsten Frequenz. In den Daten $3,5,5,8,9$ ist der Modus 5. Wenn mehrere Werte die gleiche höchste Frequenz haben, gibt es mehr als einen Modus: in den Daten $1,1,2,2,3$ sind die Modi 1 und 2.

Der **Bereich** ist der Unterschied zwischen dem größten und dem kleinsten Wert und misst die **Streuung**, d.h. wie weit auseinander die Daten liegen. Für die Daten $3,5,5,8,9$ beträgt sie $9-3=6$.
:::

:::esempio{titolo="Ein Wert weit außerhalb der übrigen Daten"}
Die Daten $1,2,3,4,100$ haben 3 Median und $\dfrac{1+2+3+4+100}{5}=\dfrac{110}{5}=22$ Mittelwert. 100 durch 200 ersetzend, bleibt der Median 3 und der Mittelwert $\dfrac{210}{5}=42$. Ein Wert weit von den anderen verschiebt den Mittelwert und lässt den Median unverändert, da der Mittelwert von der Summe aller Daten und dem Median nur vom Zentralwert abhängt.

10 zu jedem Wert hinzuzuaddieren, ergibt $11,12,13,14,110$. Der Median reicht von 3 auf 13 und der Mittelwert von 22 auf 32, das heißt, beide erhöhen sich um 10, während der Bereich $110-11=99$ bleibt.
:::

## Tabellen und Prozentsätze

:::esempio{#tabelle-e-percentuali titolo="Zelle, Randsumme und Nenner"}
Eine **Tabelle mit doppeltem Eingang** stuft die gleichen Einheiten nach zwei Variablen ein, eine auf den Zeilen und eine auf den Spalten. Hier werden die 40 eingeschriebenen Schüler in zwei Kurse, A und B, nach der Teilnahme an einer Lektion klassifiziert.

| Kurs | Anwesend | Fehlend | Insgesamt |
| --- | ---: | ---: | ---: |
| A | 12 | 8 | 20 |
| B | 9 | 11 | 20 |
| Insgesamt | 21 | 19 | 40 |

Jede interne **Cella** zählt die Einheiten, die zusammen die Eigenschaften der Zeile und der Spalte haben: die Teilnehmer des Kurses B sind 9. I **Grenzsummen**, in der letzten Zeile und in der letzten Spalte zählen Einheiten mit einer einzigen Eigenschaft: 21 und die Teilnehmer des Kurses B sind 20.

Ein Schüler wird zufällig ausgewählt, mit der gleichen Wahrscheinlichkeit für alle. Drei Fragen verwenden die gleiche Zelle mit drei verschiedenen Nennern.

- Die Wahrscheinlichkeit, dass der Schüler in Kurs B *und* anwesend ist, ist $\dfrac{9}{40}$. Der Nenner ist die große Summe, weil keine Informationen verfügbar sind.
- Die Wahrscheinlichkeit, dass der Student in Kurs B ist *gegeben, dass* der Student anwesend ist, ist $\dfrac{9}{21}=\dfrac{3}{7}$. Der Nenner ist die Summe der Anwesenden, weil die Informationen die Wahl auf das 21 Anwesende beschränken.
- Die Wahrscheinlichkeit, dass der Student anwesend ist *gegeben, dass* der Student in Kurs B ist, ist $\dfrac{9}{20}$. Der Nenner ist die Gesamtzahl der 20 Studierenden, die in Kurs B eingeschrieben sind.
:::

:::osservazione{#percentuali-dati titolo="Prozentsätze, Prozentpunkte und Rundungen"}
**%** ist eine relative Frequenz multipliziert mit 100. Das Symbol $\%$ wird "Prozent" gelesen und bezeichnet Hundertstel. Neun von 20 Teilnehmern sind $\dfrac{9}{20}=0{,}45$, das heißt $45\%$.

Die prozentuale Veränderung wird auf zwei Arten ausgedrückt. Angenommen, ein Anteil geht von $20\%$ auf $25\%$.

- Der Unterschied $25-20=5$ wird in **Prozentpunkte** gemessen: Der Anteil ist um 5 Prozentpunkte gestiegen.
- Die **relative Änderung** vergleicht die Differenz mit dem Ausgangswert. Es beträgt $\dfrac{25-20}{20}=\dfrac{5}{20}=0{,}25$, so dass der Anteil um $25\%$ gestiegen ist.

Um zwei Gruppen zu kombinieren, werden die Zählungen hinzugefügt und dann durch die Gesamtsumme geteilt. Mit 18 Pässen von 20 in einer Klasse ($90\%$) und 15 von 30 in einer anderen ($50\%$) haben die beiden Klassen zusammen $18+15=33$ Pässe von 50, das heißt $66\%$, und nicht die $70\%$ erhalten als Mittel der beiden Prozentsätze.

Veröffentlichte Prozentsätze werden gerundet, zum Beispiel auf die nächste Ganzzahl. Zehn von 30 Personen sind $\dfrac{10}{30}=0{,}333\ldots$, das heißt $33{,}\overline3\%$, wo der Gedankenstrich über der Zahl 3 zeigt, dass die Zahl sich nie wieder wiederholt. Abgerundet wird der Prozentsatz $33\%$. Deshalb ist $30\cdot0{,}33=9{,}9$ nicht vollständig. Die Zählung ist 10, die einzige ganze, die von 30 Personen gibt $33\%$ nach dem Runden.
:::

## Diagramme und ihre Interpretation

:::definizione{#grafici titolo="Balken, Sektoren und Histogramme"}
Ein statistisches Diagramm stellt Frequenzen nach Höhen, Winkeln oder Flächen dar.

- Ein **Barstreifen** hat für jede Kategorie oder jeden Wert einen Balken, der der Frequenz entspricht, die auf der vertikalen Achse zu sehen ist. Die Höhen sind proportional zu den Frequenzen, wenn die vertikale Achse ab 0 beginnt. Wenn die Achse von 40 beginnt, werden zwei Frequenzstäbe 50 und 60 mit Höhen 10 und 20 gezeichnet, dann erscheint die zweite doppelt von der ersten, während das Verhältnis zwischen den Frequenzen $\dfrac{60}{50}=1{,}2$ beträgt.
- Ein **Sektordiagramm** oder Kuchendiagramm teilt einen Kreis in Sektoren, einen nach Kategorie, mit dem Winkel proportional zur Frequenz. Der gesamte Kreis misst $360^\circ$, also ein Sektor von $\theta$ Grad (der griechische Buchstabe $\theta$ wird "theta" gelesen) stellt den Bruchteil $\dfrac{\theta}{360}$ des Gesamtwerts dar. Ein Sektor von $90^\circ$ repräsentiert $\dfrac{90}{360}=\dfrac{1}{4}$ der Gesamtzahl, das heißt $25\%$.
- Ein **Histogramm** stellt eine quantitative Variable dar, deren Werte in Intervallen zusammengefasst werden, die als **Klassen** bezeichnet werden. Jede Klasse ist ein Rechteck, dessen Basis das Klassenintervall ist, und die Klassenfrequenz ist das **-Bereich** des Rechtecks.

Die Höhe eines Rechtecks des Histogramms wird als **Frequenzdichte** bezeichnet und ist die Frequenz, die durch die Klassenbreite, d. h. durch die Länge seines Intervalls, geteilt wird. Wenn alle Klassen die gleiche Breite haben, sind die Höhen proportional zu den Frequenzen.

Jeder Wert gehört nur einer Klasse an. In der Notation $[0,2)$ bedeutet das Symbol $[$, dass der Endpunkt 0 zur Klasse gehört und das Symbol $)$, dass der Endpunkt 2 ausgeschlossen ist. Bei den Klassen $[0,2)$ und $[2,5)$ gehört der Wert 2 nur zur zweiten.

In der Abbildung zeigt die horizontale Achse die Variable $x$ und die vertikale Achse die Dichte $d$. Die Klasse von 0 bis 2 hat eine Breite von 2 und eine Höhe von 6, so dass ihre Frequenz $2\cdot6=12$ beträgt. Die Klasse von 2 bis 5 hat eine Breite von 3 und eine Höhe von 4, so dass ihre Frequenz $3\cdot4=12$ beträgt. Die beiden Klassen enthalten die gleiche Anzahl an Beobachtungen, obwohl das erste Rechteck größer ist. Die Summe der Flächen ist die Gesamtzahl der Beobachtungen, $12+12=24$; wenn die Flächen relative Häufigkeiten darstellen, beträgt die Summe 1. Ein Histogramm zeigt, wie viele Beobachtungen in jeder Klasse fallen und die einzelnen Werte nicht halten, so dass ihr exakter Mittelwert die vollständige Liste erfordert.

::grafico{poligoni="0,0 2,0 2,6 0,6;2,0 5,0 5,4 2,4" xmin=-0.5 xmax=5.5 ymin=-0.5 ymax=7 nomi="x,d" titolo="Klassen mit den Breiten zwei und drei und gleichen Flächeninhalten trotz unterschiedlicher Höhen"}
:::

:::osservazione{#campioni titolo="Welche Schlüsse erlauben die Daten?"}
Die Berechnungen auf einer Tabelle oder einem Diagramm beschreiben die erhobenen Daten. Schlussfolgerungen, die weiter gehen, hängen davon ab, wie die Daten gewonnen wurden.

- **Beobachtete Frequenz und Wahrscheinlichkeit.** Angenommen, eine faire Münze, 10 Mal geworfen, gibt 7 Köpfe. Die beobachtete relative Frequenz der Köpfe ist $\dfrac{7}{10}$. Die Wahrscheinlichkeit von Köpfen auf der nächsten Werfe ist immer noch $\dfrac{1}{2}$, weil die Münze fair ist und die Werfe unabhängig sind. Die beobachtete Häufigkeit beschreibt die 10 Würfe, die durchgeführt wurden.
- **Auswahl der Probe.** Das Ergebnis einer Probe wird als Schätzung für die Population verwendet, wenn die Stichprobe zufällig ausgewählt wird, d. h. wenn jede Einheit die gleiche Wahrscheinlichkeit hat, Teil dieser Stichprobe zu sein. Eine Sportumfrage, die für jeden offen ist, wird meist von interessierten Menschen beantwortet, so dass der Anteil der Menschen, die Sport treiben, in der Stichprobe höher ist als in der Bevölkerung, auch mit vielen Antworten.
- **Fehlende Antworten.** Angenommen, dass von 100 Befragten 80 Antworten erhalten und 50 positiv sind. Wenn die 20, die nicht geantwortet hätten, alle dagegen wären, würden die dafür sind 50 von 100. Wenn sie alle dafür wären, gäbe es $50+20=70$ von 100. Der Anteil derer, die sich für die 100 einsetzen, liegt daher zwischen $50\%$ und $70\%$.
- **Beziehung und Ursache.** Angenommen, dass in Monaten mit höheren Eis-Verkauf mehr Fälle von Sonnenbrand aufgezeichnet werden. Die beiden Variablen steigen zusammen, weil beide von einem dritten, der Anzahl der sonnigen Tage, abhängen. Eine Beziehung zwischen zwei Variablen beweist nicht allein, dass eine die andere verursacht.
- **Gesamt- und Untergruppen.** Ein Vergleich von zwei Prozent kann sich bei der Zusammenführung von Untergruppen sehr unterschiedlicher Größe umkehren, da die Gesamtzahl auch von der Größe der Untergruppen abhängt.
:::

:::esempio{titolo="Ein Vergleich, der sich im Gesamtergebnis umkehrt"}
Zwei Studienmethoden, A und B, werden auf einfache und harte Fragen versucht. Jede Zelle zeigt die aus diesen Versuchen gelösten Fragen (Übungsdaten).

| Fragen | Methode A | Methode B |
| --- | :---: | :---: |
| Leicht | 9 von 10 ($90\%$) | 80 von 100 ($80\%$) |
| Schwer | 30 von 100 ($30\%$) | 2 von 10 ($20\%$) |
| Insgesamt | 39 nach 110 (etwa $35\%$) | 82 nach 110 (etwa $75\%$) |

Methode A hat den höheren Prozentsatz sowohl auf die einfache als auch auf die harte Fragen, während B in der Summe vorherrscht. Der Vergleich kehrt sich um, denn bei B wurden fast nur einfache Fragen versucht und bei A fast nur harte.
:::
