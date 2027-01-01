---
titolo: "Wahrscheinlichkeit und Kombinatorik"
sommario: "Von Ereignissen und Wahrscheinlichkeitsaxiomen zu Zählproblemen mit Nebenbedingungen und Ziehungen aus einer endlichen Grundgesamtheit."
---

In diesem Kapitel berechnen wir vor einer Beobachtung die Wahrscheinlichkeit eines Ergebnisses, wenn es nur endlich viele mögliche Ergebnisse gibt. Ein Los enthält zum Beispiel acht Teile, davon drei fehlerhafte. Wir wählen drei Teile zufällig aus. Mit den Methoden dieses Kapitels ergibt sich für genau ein fehlerhaftes Teil unter den drei ausgewählten die Wahrscheinlichkeit $\dfrac{15}{28}$, also etwa $0{,}54$. Für mindestens ein fehlerhaftes Teil beträgt sie $\dfrac{23}{28}$, also etwa $0{,}82$.

Die möglichen Ergebnisse werden aufgelistet, jeweils eine Wahrscheinlichkeit zugewiesen und die Wahrscheinlichkeiten der Ergebnisse von Interesse hinzugefügt. Wenn alle Ergebnisse die gleiche Wahrscheinlichkeit haben, ist die Wahrscheinlichkeit eines Ereignisses die Anzahl der günstigen Fälle geteilt durch die Anzahl der möglichen Fälle, so dass das Problem wird eins der Zählung. Es gibt $56$ Stichproben von drei Elementen aus acht, während es etwa siebzehn Billionen Stichproben von zehn Elementen aus hundert, so dass die zweite Hälfte des Kapitels präsentiert Kombinatorik, das heißt, die Formeln, die diese Zahlen geben, ohne die Fälle.

Die Kapitel 1 und 2 fassen Daten zusammen, die bereits gesammelt wurden, beispielsweise mit relativen Häufigkeiten; eine Wahrscheinlichkeit wird dagegen vor der Beobachtung des Ergebnisses zugeordnet. Dieses Kapitel beginnt mit dem Teil des Kurses über die Wahrscheinlichkeit, von Kapitel 3 bis Kapitel 7, der zur Messung des Fehlers verwendet wird, der beim Wechsel von einer Stichprobe zur gesamten Grundgesamtheit gemacht wird. Die Wahrscheinlichkeiten der einfachen Zufallsstichprobe des Kapitels 1, die ohne Zurücklegen gezogen wird, werden in diesem Kapitel berechnet. Kapitel 4 untersucht, wie sich eine Wahrscheinlichkeit ändert, wenn ein Teil des Ergebnisses bereits bekannt ist und die Unabhängigkeit einführt. Kapitel 5 verwendet die Zählungen dieses Kapitels, um die binomialen und hypergeometrischen Verteilungen zu erstellen, die in der statistischen Schlußfolgerung der Kapitel 8 bis 12 zurückführen.

## Ergebnisse, Ereignisse und Mengenoperationen

:::definizione{#eventi titolo="Ergebnisraum und Ereignisse"}
Sie werfen zweimal eine Münze und Sie registrieren das Ergebnis jeder Werfe, mit $T$ pro Kopf und $C$ pro Kreuz. Vor den Würstchen ist bekannt, dass eine der vier Sequenzen $(T,T)$, $(T,C)$, $(C,T)$, $(C,C)$ auftreten wird, aber nicht welche. Ein Experiment, dessen mögliche Ergebnisse bekannt sind, dessen tatsächliches Ergebnis aber nicht ist, wird als **random Experiment** bezeichnet. Rollen einer Würfel und das Zeichnen eines Gegenstandes aus einer Charge, um es zu inspizieren sind auch zufällige Experimente.

Jedes mögliche Ergebnis des Experiments wird als Ergebnis oder als Element bezeichnet, und das einzelne Ergebnis wird mit $\omega$ angegeben, das heißt "Omega." Die Menge aller Ergebnisse wird als **Samplerraum** bezeichnet und mit $\Omega$ angegeben, was "Omega-Großformat" heißt. In beiden Münzeingängen

$$
\Omega=\{(T,T),(T,C),(C,T),(C,C)\}.
$$

Das Ergebnis $(T,C)$ bedeutet Kopf beim ersten Wurf und Zahl beim zweiten und unterscheidet sich daher vom Ergebnis $(C,T)$.

Eine Frage zum Ergebnis, wie "ein Kopf genau herauskam?" zeigt die Ergebnisse, für die die Antwort ja ist. Eine Teilmenge $A$ des Ergebnisraums, d. h. ein $A\subseteq\Omega$-Serie, wird **Event** genannt. In diesem Kapitel ist der Sampleraum immer endlich, und jede seiner Untergruppen ist ein Ereignis. Das Ereignis "genau ein Kopf" ist

$$
A=\{(T,C),(C,T)\}.
$$

Das Ereignis $A$ soll auftreten, wenn das beobachtete Ergebnis $A$ beträgt. Mit dem Ergebnis $(T,C)$ tritt das Ereignis $A$ auf; mit dem Ergebnis $(C,C)$ nicht.
:::

:::definizione{#operazioni-eventi titolo="Vereinigung, Schnittmenge und Differenz"}
Set-Operationen erzeugen neue Ereignisse. Lassen Sie $A$ und $B$ Ereignisse auf dem gleichen Sample-Raum definiert werden.

- Die Kreuzung $A\cap B$ enthält die Ergebnisse, die bei beiden Ereignissen üblich sind, so dass es "sowohl $A$ als auch $B$ vorkommen".
- Die Gewerkschaft $A\cup B$ enthält die Ergebnisse, die mindestens zu einem der beiden Ereignisse gehören, so dass es bedeutet, "$A$ oder $B$ tritt auf, oder beides."
- Der Unterschied $A\setminus B$ enthält die Ergebnisse von $A$, die nicht zu $B$ gehören, so dass es bedeutet, "$A$ tritt auf und $B$ nicht."
- Die Ergänzung $A^c=\Omega\setminus A$ enthält alle Ergebnisse, für die $A$ nicht auftritt.

Das Symbol $\varnothing$ bezeichnet die leere Menge. Als Ereignis wird es das unmögliche Ereignis genannt, weil es keine Ergebnisse enthält und daher nie auftritt; das Ereignis $\Omega$ tritt immer auf und wird das bestimmte Ereignis genannt.

Ereignisse $A$ und $B$ sind**gegenseitig exklusiv** wenn $A\cap B=\varnothing$, das heißt, wenn sie nicht zusammen auftreten können. Wenn ein Würfel gerollt wird, sind die Ereignisse "a $1$ kommt" und "eine gerade Zahl kommt herauf" gegenseitig ausschließend. Gegenseitig exklusive Ereignisse werden auch disjoint genannt, was der Name für Mengen ohne Elemente ist. Mehrere Ereignisse $A_1,\ldots,A_m$ schließen sich paarweise gegenseitig aus, wenn sich jedes Paar verschiedener Ereignisse unter ihnen gegenseitig ausschließen würde, so dass kein Ergebnis zwei von ihnen gehört.

Die Notation $A\subseteq B$ bedeutet, dass jedes Ergebnis von $A$ zu $B$ gehört, so dass das Auftreten von $A$ das Auftreten von $B$ impliziert.
:::

:::esempio{titolo="Ereignisse beim Würfeln"}
Wenn ein Sechs-Seiten-Stirn gerollt wird, lassen $A=\{2,4,6\}$ das Ereignis sein, dass die Zahl gleich ist, und $B=\{4,5,6\}$ das Ereignis sein, dass die Zahl mindestens $4$ ist. Das Ergebnis $6$ erfüllt beide Bedingungen, das Ergebnis $5$ nur das zweite und das Ergebnis $2$ nur das erste, während $1$ und $3$ außerhalb beider Ereignisse liegen.

$$
A\cap B=\{4,6\},\qquad A\cup B=\{2,4,5,6\}.
$$

Ebenso $A\setminus B=\{2\}$, $B\setminus A=\{5\}$, und $A^c=\{1,3,5\}$, das ist das Ereignis, dass die Zahl ist seltsam.

Das Diagramm zeigt die Ergebnisse, die beide Bedingungen erfüllen; die Union umfasst auch die beiden Regionen auf beiden Seiten.

::venn{zone="ab" nomi="A,B" elementi="a:2;ab:4,6;b:5;u:1,3" universo=1 ambiente="Ω" titolo="Gerade Zahl und mindestens vier"}

:::

:::osservazione
Das gleiche Experiment kann mit verschiedenen Probenräumen beschrieben werden. In drei Gosse einer Münze kann man die Ergebnisfolgen aufzeichnen, von denen es acht gibt:

$$
TTT,\quad TTC,\quad TCT,\quad CTT,\quad TCC,\quad CTC,\quad CCT,\quad CCC.
$$

Man kann auch nur die Anzahl der Köpfe aufnehmen, und dann ist der Ergebnisraum $\{0,1,2,3\}$. Dieser zweite Raum sagt nicht, auf welchem die Köpfe geworfen wurden.

Eine Münze wird als normal bezeichnet, wenn Kopf und Kreuz die gleiche Wahrscheinlichkeit haben, $\dfrac12$; ebenso ist eine Würfel, wenn jede der sechs Seiten $\dfrac16$ Wahrscheinlichkeit hat. Mehrere Werfe werden unabhängig genannt, wenn das Ergebnis eines Werfes die Wahrscheinlichkeiten der Ergebnisse der anderen nicht ändert. Die genaue Definition der Unabhängigkeit ist in Kapitel 4 enthalten; dieses Kapitel hat nur eine seiner Folgen. Bei unabhängigen Münzwürfen oder fairen Würfeln haben alle Ergebnisfolgen die gleiche Wahrscheinlichkeit, d.h. sie sind ebenso wahrscheinlich. Das gleiche gilt für jede Reihe von unabhängigen Versuchen, bei denen die Ergebnisse jeder Studie alle die gleiche Wahrscheinlichkeit haben.

Für drei unabhängige Würfe einer fairen Münze hat daher jede der acht Sequenzen Wahrscheinlichkeit $\dfrac18$. Die Anzahl der Köpfe $1$ sammelt die drei Sequenzen $TCC$, $CTC$, $CCT$, die Zahl $2$ die drei Sequenzen $TTC$, $TCT$, $CTT$, während $0$ und $3$ jeweils eine Sequenz sammeln. Die Kopfzahlen $0,1,2,3$ haben daher Wahrscheinlichkeiten $\dfrac{1}{8}$, $\dfrac{3}{8}$, $\dfrac{3}{8}$ und $\dfrac{1}{8}$.

Im Raum $\{0,1,2,3\}$ sind die vier Ergebnisse daher nicht gleich wahrscheinlich, und ihre Wahrscheinlichkeiten werden aus dem Raum der Sequenzen gewonnen. Die gleiche Anzahl von Sequenzen gibt die Binomialverteilung des Kapitels 5.

::grafico{xmin=-0.6 xmax=3.8 ymin=-0.04 ymax=0.48 nomi="k,p" linee="0,0 0,0.125;1,0 1,0.375;2,0 2,0.375;3,0 3,0.125" punti="0,0.125;1,0.375;2,0.375;3,0.125" etichette="0,0.17,0,125;1,0.42,0,375;2,0.42,0,375;3,0.17,0,125" titolo="Wahrscheinlichkeiten für die Anzahl $k$ der Köpfe bei drei Würfen. Die Werte $1$ und $2$ treten in je drei Folgen auf."}
:::

## Axiome und Zuordnung der Wahrscheinlichkeiten

:::definizione{#assiomi titolo="Axiome der Wahrscheinlichkeitsrechnung"}
Wenn ein fairer Stempel gerollt wird, wird jedem Gesicht die Wahrscheinlichkeit $\dfrac16$ zugewiesen. Das Ereignis "eine gerade Zahl kommt auf", das drei Gesichter enthält, wird Wahrscheinlichkeit $\dfrac16+\dfrac16+\dfrac16=\dfrac12$ zugewiesen, und das bestimmte Ereignis $\Omega$, das alle sechs Gesichter enthält, wird Wahrscheinlichkeit $1$ zugewiesen. Wird die Stanze mehrfach gerollt, so nähert sich die relative Häufigkeit der geraden Zahlen, die in Kapitel 1 definiert ist, $\dfrac12$, wie es das Gesetz der großen Zahlen in Kapitel 8 vorsieht.

Auf dem endlichen Ergebnisraum $\Omega$ ist ein **Wahrscheinlichkeitsmaß** $P$ eine Regel, die jedem Ereignis $A$ eine reelle Zahl $P(A)$ zuweist, die "Wahrscheinlichkeit von $A$" so liest, dass die folgenden drei Eigenschaften, die Axiome der Wahrscheinlichkeit genannt werden, halten.

- $P(A)\ge 0$ für jede Ereignis $A$.
- $P(\Omega)=1$.
- Wenn $A_1,\ldots,A_m$ sich gegenseitig ausschließende Ereignisse sind, dann
  $$
  P\left(\bigcup_{i=1}^{m} A_i\right)=\sum_{i=1}^{m}P(A_i).
  $$

Die dritte Eigenschaft wird Additivität genannt. Auf der linken Seite ist die Wahrscheinlichkeit des Ereignisses "erscheint einer von $A_i$", auf der rechten Seite die Summe ihrer Chancen. Für die Würfel, die Ereignisse "a $1$ kommt" und "eine gerade Zahl kommt" sind gegenseitig ausschließen, so dass das Ereignis "a $1$ oder eine gerade Zahl kommt" hat Wahrscheinlichkeit $\dfrac16+\dfrac12=\dfrac23$.

Auf einem unendlichen Raum, wie bei den kontinuierlichen zufälligen Variablen von Kapitel 6, gibt man auch an, welche Untergruppen Ereignisse sind und erfordert zusätzliches für unendlich viele sich ausschließende Ereignisse, die wie die natürlichen Zahlen aufgeführt sind; in diesem Kapitel ist der Raum immer endlich. Alle Formeln des Kapitels, wie die Komplement-Regel und die Inclusion-Exclusion-Formel, folgen aus den drei Axiomen.
:::

::::teorema{#masse-elementari titolo="Wahrscheinlichkeiten der Elementarereignisse"}
Für einen fairen Tod ist die Wahrscheinlichkeit, dass "eine gerade Zahl aufkommt" die Summe der Wahrscheinlichkeiten der Gesichter $2$, $4$, $6$. Das Theorem besagt, dass auf einem endlichen Raum jede Wahrscheinlichkeitsmessung auf diese Weise berechnet wird.

$\Omega=\{\omega_1,\ldots,\omega_N\}$ ein Raum mit $N\ge 1$ Ergebnissen sein. A jedes Ergebnis $\omega_i$ wird mit einer Zahl von $p_i\ge 0$, dem Gewicht des Ergebnisses, kombiniert, sodass die Gewichte $1$, d. h. $\sum_{i=1}^N p_i=1$, betragen. Dann ist die Regel

$$
P(A)=\sum_{\omega_i\in A}p_i,
$$

die jedem Ereignis $A$ die Summe der Gewichte seiner Ergebnisse zuweist, definiert eine Wahrscheinlichkeitsmessung auf $\Omega$. Umgekehrt entsteht jede Wahrscheinlichkeitsmessung auf diese Weise, indem man $p_i=P(\{\omega_i\})$ setzt, wobei $\{\omega_i\}$ das Ereignis ist, das aus dem einzigen Ergebnis $\omega_i$ besteht. Um die Wahrscheinlichkeit eines Ereignisses zu berechnen, reicht es daher aus, die Wahrscheinlichkeiten der einzelnen Ergebnisse zu kennen.

:::dimostrazione
Die Idee ist, jedes Ereignis in seine Ergebnisse zu zerlegen. Zunächst werden die drei Axiome auf die Regel überprüft, die durch die Summe definiert wird. Die Gewichte sind nicht negativ, so dass ihre Summen sind nicht negativ. Die Ereignis $\Omega$ enthält alle Ergebnisse, also $P(\Omega)=\sum_{i=1}^N p_i=1$. Wenn die Ereignisse $A_1,\ldots,A_m$ paarweise gegenseitig ausschließen, gehört jedes Ergebnis ihrer Vereinigung genau zu einem von ihnen, so dass die Summe der Gewichte über die Gewerkschaft sich in die Summen der Gewichte über jedes Ereignis teilt.

Umgekehrt, lass $P$ ein Wahrscheinlichkeitsmaß sein. Jedes Ereignis $A$ ist die Vereinigung der Ereignisse $\{\omega_i\}$, die durch ihre individuellen Ergebnisse gebildet werden, und diese Ereignisse schließen sich paarweise gegenseitig aus. Durch zusätzliches Verhalten ist $P(A)$ daher die Summe der Wahrscheinlichkeiten $p_i=P(\{\omega_i\})$. Die Zahlen $p_i$ sind nicht negativ durch das erste Axiom und haben Summe $P(\Omega)=1$ durch das zweite.
:::
::::

:::esempio{titolo="Drei Ergebnisse mit verschiedenen Wahrscheinlichkeiten"}
Ein Rad hat drei Sektoren $R,S,T$ mit Wahrscheinlichkeit $\dfrac{1}{2}$, $\dfrac{1}{3}$ und $\dfrac{1}{6}$. Die Gewichte betragen $1$, weil $\dfrac36+\dfrac26+\dfrac16=1$. Das Ereignis $A=\{R,T\}$ hat Wahrscheinlichkeit

$$
P(A)=\frac{1}{2}+\frac{1}{6}=\frac{2}{3}.
$$

Das Ereignis $A$ enthält zwei der drei Ergebnisse, und der Wert $\dfrac23$ fällt nur zufällig mit dem Anteil der Ergebnisse zusammen. Das Ereignis $\{S,T\}$ enthält auch zwei Ergebnisse, aber seine Wahrscheinlichkeit ist $\dfrac13+\dfrac16=\dfrac{1}{2}$.
:::

::::teorema{#complementare titolo="Gegenereignis und Monotonie"}
Wenn ein fairer Würfel gerollt wird, ist die Wahrscheinlichkeit von "ein $6$ kommt nicht herauf" $1-\dfrac16=\dfrac56$. Außerdem ist das Ereignis "ein $6$ kommt" in "eine gerade Zahl kommt herauf" enthalten, und in der Tat $\dfrac16\le\dfrac12$. Die beiden Regeln gelten im Allgemeinen.

Für jede Ereignis $A$,

$$
P(A^c)=1-P(A).
$$

Wenn $A\subseteq B$, dann $P(A)\le P(B)$; diese Eigenschaft wird Monotonie genannt. Insbesondere $P(\varnothing)=0$ und $0\le P(A)\le 1$ für jede Ereignis $A$.

Die Komplement-Regel wird verwendet, wenn der entgegengesetzte Fall weniger Ergebnisse als das erforderliche Ereignis enthält, als "keine Köpfe" im Vergleich zu "mindestens ein Kopf".

:::dimostrazione
Die Ereignis $A$ und ihre Ergänzung schließen sich gegenseitig aus, und ihre Vereinigung ist $\Omega$. Durch Additivität, $P(A)+P(A^c)=P(\Omega)=1$, von dem die Formel folgt.

Wenn $A\subseteq B$, die Ereignisse $A$ und $B\setminus A$ sich gegenseitig ausschließen und ihre Vereinigung $B$ ist. Durch zusätzliches, $P(B)=P(A)+P(B\setminus A)$, und $P(B\setminus A)\ge0$ durch das erste Axiom, also $P(B)\ge P(A)$.

Schließlich $\varnothing=\Omega^c$, dann $P(\varnothing)=1-P(\Omega)=0$. Jedes Ereignis ist in $\Omega$ enthalten, also $P(A)\le P(\Omega)=1$ durch Monotonizität, während $P(A)\ge0$ durch das erste Axiom.

::venn{tipo="incluso" nomi="B,A" zone="a" universo=1 ambiente="Ω" titolo="Für $A\subseteq B$ ist das Ereignis $B$ die Vereinigung der beiden unvereinbaren Ereignisse $A$ und $B\setminus A$ (farbig)."}
:::
::::

:::esempio{titolo="Mindestens ein günstiges Ergebnis"}
Viermal wird eine reguläre Münze mit unabhängigen Starts geworfen. Jeder Wurf hat zwei Ergebnisse, so dass es $2\cdot2\cdot2\cdot2=2^4=16$ mögliche Sequenzen gibt, und sie sind ebenso wahrscheinlich. Die einzige Sequenz ohne Kopf ist $(C,C,C,C)$, die Wahrscheinlichkeit $\dfrac{1}{16}$ hat. Das Ereignis "mindestens ein Kopf" ist die Ergänzung dieser Sequenz, so durch die Komplement-Regel seine Wahrscheinlichkeit ist

$$
1-\frac{1}{16}=\frac{15}{16}.
$$
:::

:::definizione{#partizione titolo="Zerlegung des Ergebnisraums"}
Wenn ein Würfel gerollt wird, kommen die drei Ereignisse "ein $1$ oder $2$ herauf", "ein $3$ oder $4$ kommt herauf", und "ein $5$ oder $6$ kommt herauf" haben keine Ergebnisse gemeinsam und enthalten zusammen alle Gesichter. Was auch immer das Ergebnis, daher genau eines der drei Ereignisse geschieht.

Eine **partition** von $\Omega$ ist eine Familie von nicht leeren, zwei- bis zwei nicht miteinander vereinbaren Ereignissen, deren Verbindung $\Omega$ beträgt. Jedes Ergebnis gehört daher zu genau einem Ereignis in der Familie; die Ereignisse der Partition werden auch Teile oder Zellen genannt. Wenn die Wahrscheinlichkeiten der Teile bekannt sind, wird die Wahrscheinlichkeit eines Ereignisses, das aus einigen ganzen Teilen besteht, durch zusätzliches Verhalten als Summe ihrer Wahrscheinlichkeiten ermittelt.

Im Kapitel über bedingte Wahrscheinlichkeit werden Partitionen verwendet, um die möglichen Quellen des gleichen Ergebnisses zu unterscheiden. Wenn beispielsweise ein defektes Element von einer von drei Maschinen stammen kann, bilden die drei Ereignisse "made by machine $1$", "by machine $2$" und "by machine $3$" eine Partition.
:::

:::esempio{titolo="Unvereinbare Ergebnisklassen"}
Eine Partie kann angenommen, überprüft oder abgelehnt werden. Wenn die Prozedur genau eines dieser Ergebnisse jedem Batch zuweist, bilden die drei Kategorien eine Partition. Mit der Wahrscheinlichkeit einer Überprüfung von $0{,}12$ und einer Ablehnung von $0{,}08$, ist die Wahrscheinlichkeit, dass die Charge bei der ersten Kontrolle nicht akzeptiert wird, $0{,}12+0{,}08=0{,}20$. Die Summe ist durch zusätzliches Verhalten gerechtfertigt, da keine Charge auf einmal in beide Kategorien eingeordnet wird. Die Annahme ist die Ergänzung von "nicht akzeptiert," so dass seine Wahrscheinlichkeit $1-0{,}20=0{,}80$.

::grafico{assi=0 uguale=1 xmin=-0.3 xmax=10.3 ymin=-1.1 ymax=4.2 poligoni="8,0 9.2,0 9.2,3 8,3;9.2,0 10,0 10,3 9.2,3" linee="0,0 10,0 10,3 0,3 0,0;8,0 8,3;9.2,0 9.2,3" segmenti="8.6,3,8.6,3.45;9.6,0,9.6,-0.45" etichette="2.6,1.5,Accettato  0,80;6.4,3.75,Riesame  0,12;8.1,-0.8,Respinto  0,08" titolo="Die drei Kategorien bilden eine Zerlegung von Ω. Die farbige Fläche zeigt das Ereignis „nicht angenommen“ mit Wahrscheinlichkeit $0{,}12+0{,}08=0{,}20$."}
:::

:::osservazione
Bei $n$ unabhängigen Würfen einer fairen Münze gibt es $2^n$ Sequenzen, alle gleich wahrscheinlich, und nur einer hat keine Köpfe, so durch die Ergänzungsregel

$$
P(\text{mindestens einmal Kopf})=1-\frac{1}{2^n}.
$$

Das gleiche Schema gilt für $n$ wiederholte Versuche mit zwei möglichen Ergebnissen, die als Erfolg und Scheitern bezeichnet werden, wenn jede Studie mit derselben Wahrscheinlichkeit $p$ erfolgreich ist und die Versuche unabhängig sind. Kapitel 4 beweist, dass in diesem Fall die Wahrscheinlichkeit, dass keine Erfolge erzielt werden, das Produkt der $n$ Fehlerwahrscheinlichkeiten ist, d.h. $(1-p)^n$. Die Ergänzung ist daher

$$
P(\text{mindestens ein Erfolg})=1-(1-p)^n.
$$

Bei drei Prüfungen und $p=0{,}2$ zum Beispiel wird $1-0{,}8^3=1-0{,}512=0{,}488$ erreicht. Mit $p=\dfrac12$ wird die Münzformel wieder gewonnen, weil $\left(1-\dfrac12\right)^n=\dfrac{1}{2^n}$.
:::

## Vereinigungen überlappender Ereignisse

::::teorema{#inclusione-esclusione titolo="Prinzip der Inklusion und Exklusion"}
Beim Start einer regelmäßigen Würfel sind es $A=\{2,4,6\}$ "Heute eine gerade Zahl" und $B=\{4,5,6\}$ "Heute mindestens $4$." Die Summe $P(A)+P(B)=\dfrac36+\dfrac36=1$ unterscheidet sich von $P(A\cup B)=\dfrac46$, weil die Ergebnisse $4$ und $6$, gemeinsam zu den beiden Ereignissen, wurden zweimal gezählt. Wenn man einmal ihre Wahrscheinlichkeit abnimmt, $P(A\cap B)=\dfrac26$, erhält man $1-\dfrac26=\dfrac46$, was der richtige Wert ist.

Für zwei Ereignisse $A,B$ auf demselben Ergebnisraum, im Allgemeinen,

$$
P(A\cup B)=P(A)+P(B)-P(A\cap B).
$$

Die Formel wird auch umgekehrt verwendet, wenn die Wahrscheinlichkeit der Verbindung bekannt ist und die Wahrscheinlichkeit der Kreuzung erforderlich ist.

:::dimostrazione
Die Idee ist, den gemeinsamen Teil zu trennen. Die Ereignisse $A\setminus B$, $A\cap B$ und $B\setminus A$ schließen sich paarweise gegenseitig aus. Durch zusätzliches Verhalten,

$$
\begin{aligned}
P(A)&=P(A\setminus B)+P(A\cap B),\\[6pt]
P(B)&=P(B\setminus A)+P(A\cap B),\\[6pt]
P(A\cup B)&=P(A\setminus B)+P(A\cap B)+P(B\setminus A),
\end{aligned}
$$

$A$ ist die Vereinigung der ersten beiden Ereignisse, $B$ ist die Vereinigung der letzten beiden, und $A\cup B$ ist die Vereinigung aller drei. Die ersten beiden Gleichen werden hinzugefügt, $P(A)+P(B)$ enthält die Wahrscheinlichkeiten der beiden äußeren Regionen einmal und die Wahrscheinlichkeit der Kreuzung zweimal. $P(A\cap B)$ wird also einmal subtrahiert, und zwar $P(A\cup B)$.
:::
::::

:::esempio{titolo="Zwei Prüfungen derselben Komponente"}
Aus einer Charge wählen Sie eine Komponente. Die Wahrscheinlichkeit, dass die Massegrenze überschritten wird, beträgt $0{,}08$, die die Durchmessergrenze überschreitet $0{,}10$ und die, die beide die Massegrenze überschreitet, $0{,}03$. Überschreitet man mindestens eine Grenze, ist die Vereinigung der beiden Ereignisse, so ist seine Wahrscheinlichkeit

$$
0{,}08+0{,}10-0{,}03=0{,}15.
$$

Die Wahrscheinlichkeit, dass eine Grenze überschritten wird, beträgt $0{,}15-0{,}03=0{,}12$, da die Verbindung auch die Komponenten umfasst, die beide überschreiten. Die Wahrscheinlichkeit, innerhalb beider Grenzen zu bleiben, ist die des Ergänzungsmannes der Union, $1-0{,}15=0{,}85$.
:::

:::osservazione
Für drei Ereignisse $A,B,C$ wird die Formel

$$
\begin{aligned}
P(A\cup B\cup C)={}&P(A)+P(B)+P(C)\\[6pt]
&-P(A\cap B)-P(A\cap C)-P(B\cap C)\\[6pt]
&+P(A\cap B\cap C).
\end{aligned}
$$

Ein Ergebnis, das allen drei Ereignissen gemeinsam ist, erscheint in den drei individuellen Wahrscheinlichkeiten und in den drei paarweisen Kreuzungen, die subtrahiert werden; mit dem letzten Begriff wird $3-3+1=1$ Zeit gezählt. Ein Ergebnis, das genau zwei Ereignissen gemeinsam ist, erscheint in zwei individuellen Wahrscheinlichkeiten und in einer Paarweise Kreuzung, so dass es $2-1=1$ Zeit gezählt wird.

Die gleiche Zersetzung gilt für Zählungen. Die Anzahl der Elemente eines endlichen Satz $A$ wird als Kardinalität von $A$ bezeichnet und wird durch $|A|$ bezeichnet. Von $40$ Teilnehmern besuchen $18$ ein Labor, $13$ ein Seminar und $9$ einen Zusatzkurs. Die beiden Schnittpunkte, nämlich Labor und Seminar, Labor und Kurs sowie Seminar und Kurs, beinhalten $5$, $4$ bzw. $3$ Studierende, $2$ Studierende besuchen alle drei Aktivitäten. Die Zahl der Studenten, die mindestens eine Aktivität besuchen, beträgt dann $18+13+9-5-4-3+2=30$, und die Zahl der Teilnehmer beträgt keine $40-30=10$.

::venn{tipo="tre" zone="a,b,c,ab,ac,bc,abc" nomi="L,S,C" elementi="a:11;b:7;c:4;ab:3;ac:2;bc:1;abc:2;u:10" universo=1 ambiente="Ω" titolo="Die Vereinigung umfasst 30 für Labor, Seminar oder Kurs angemeldete Personen. Jede Zahl bezieht sich auf ein disjunktes Teilgebiet."}
:::

## Gleichwahrscheinlichkeit und Auswahl der Ergebnisse

:::definizione{#equiprobabilita titolo="Endliches Modell mit gleichwahrscheinlichen Ergebnissen"}
Wenn ein fairer Stempel gerollt wird, enthält das Ereignis "eine gerade Zahl kommt herauf" drei der sechs Gesichter und hat Wahrscheinlichkeit $\dfrac36$, die durch Zählen von Gesichtern erhalten wird.

Die Ergebnisse eines endlichen Raumes werden **gleich wahrscheinlich** genannt, wenn sie alle die gleiche Wahrscheinlichkeit haben. $\Omega$ sei ein Raum mit $N\ge 1$ ebenso wahrscheinlichen Ergebnissen. Die Wahrscheinlichkeit der $N$ Ergebnisse ist gleich und Summe $1$, so dass jedes Ergebnis Wahrscheinlichkeit $\dfrac{1}{N}$ hat. Durch das Theorem über die Wahrscheinlichkeiten der elementaren Ergebnisse, $P(A)$ ist die Summe von $|A|$ Begriffe gleich $\dfrac1N$, wo $|A|$ ist die Kardinalität von $A$, das heißt, die Zahl seiner Ergebnisse. Man erhält

$$
P(A)=\frac{|A|}{|\Omega|},
$$

Das heißt, die Anzahl der günstigen Fälle geteilt durch die Anzahl der möglichen Fälle.

Der Zähler und Nenner muss auf dem gleichen Sample-Raum gezählt werden, wobei die gleiche Wahl über Ordnung und Wiederholung getroffen wird. Wenn die Ergebnisse des Rollens zwei Würfel sind Paare, wie $(2,5)$ und $(5,2)$, die günstigen Ergebnisse werden auch als geordnete Paare gezählt. Die Berechnung einer Wahrscheinlichkeit ergibt sich somit aus zwei Zählungen, die Gegenstand der Kombinatorik sind.
:::

:::esempio{titolo="Augensummen zweier Würfel"}
Zwei faire Würfel werden unabhängig voneinander geworfen. Jedes Ergebnis ist ein geordnetes Paar $(i,j)$ mit der Augenzahl $i$ auf dem ersten und $j$ auf dem zweiten Würfel. Es gibt $6\cdot6=36$ gleich wahrscheinliche Paare. Die Summe $7$ ergibt sich für die sechs Paare $(1,6),(2,5),(3,4),(4,3),(5,2),(6,1)$ und hat daher die Wahrscheinlichkeit $\dfrac{6}{36}=\dfrac{1}{6}$. Für die Summe $11$ kommen nur die Paare $(5,6)$ und $(6,5)$ infrage. Ihre Wahrscheinlichkeit ist also $\dfrac{2}{36}=\dfrac{1}{18}$.
:::

:::attenzione{titolo="Gruppierte Ergebnisse mit unterschiedlichen Gewichten"}
Die elf möglichen Summen von zwei fairen Würfeln sind nicht gleich wahrscheinlich. Die Summe $2$ stammt von nur einem Paar, $(1,1)$, während die Summe $3$ von zwei, $(1,2)$ und $(2,1)$ stammt. Werden die Summen direkt erfasst, muss jeder Summe daher die Gesamtwahrscheinlichkeit der Paare zugeordnet werden, die sie erzeugen. Das gleiche geschieht, wenn Paare ohne Rücksicht auf die Ordnung gruppiert werden. Das Paar mit verschiedenen Werten $\{2,5\}$ entspricht zwei geordneten Paaren, $(2,5)$ und $(5,2)$, während das Doppel $2$ nur dem Paar $(2,2)$ entspricht.

$S$ sei die Summe der beiden Würfel, und $P(S=s)$ sei die Wahrscheinlichkeit, dass die Summe $s$ gleicht. Eine Größe wie $S$, die für jedes Ergebnis einen numerischen Wert annimmt, wird als alätorische Variable bezeichnet und in Kapitel 5 untersucht. Für $s$ zwischen $2$ und $12$ ist die Anzahl der bestellten Paare mit Summe $s$ $6-|s-7|$; für $s=7$ zum Beispiel ist es $6-0=6$. Die Wahrscheinlichkeiten der Summen steigen daher von $\dfrac{1}{36}$ auf $\dfrac{6}{36}$ und sinken dann symmetrisch.

::grafico{xmin=0.6 xmax=12.8 ymin=-0.4 ymax=7 nomi="s,N" linee="2,0 2,1;3,0 3,2;4,0 4,3;5,0 5,4;6,0 6,5;7,0 7,6;8,0 8,5;9,0 9,4;10,0 10,3;11,0 11,2;12,0 12,1" punti="2,1;3,2;4,3;5,4;6,5;7,6;8,5;9,4;10,3;11,2;12,1" titolo="Anzahl $N$ geordneter Paare mit Summe $s$. Division durch $36$ ergibt $P(S=s)$. Für $s=7$ erhält man $\dfrac{6}{36}=\dfrac{1}{6}$, für $s=2$ erhält man $\dfrac{1}{36}$."}
:::

:::osservazione
Aus einer Urne mit drei roten Kugeln und einer blauen, wird eine Kugel gezogen, nachdem sie so gemischt wurden, dass jede der vier Kugeln die gleiche Wahrscheinlichkeit hat, herauszukommen. Eine Ziehung, bei der jedes vorhandene Objekt die gleiche Wahrscheinlichkeit hat, extrahiert zu werden, wird als **uniform** bezeichnet.

Es gibt zwei mögliche Farben, aber die beiden Farben sind nicht gleich wahrscheinlich. Die Beschriftung jeder Kugel, $R_1$, $R_2$, $R_3$ für die roten und $B$ für die blauen, der Ergebnisraum ist $\{R_1,R_2,R_3,B\}$ und seine vier Ergebnisse sind ebenso wahrscheinlich. Das Ereignis "eine rote Kugel ist gezeichnet" ist $\{R_1,R_2,R_3\}$, also ist seine Wahrscheinlichkeit $\dfrac{3}{4}$ und die blaue Kugel hat Wahrscheinlichkeit $\dfrac14$.

Die gleiche Wahrscheinlichkeit wird daher auf den einzelnen Objekten festgestellt, die auch dann Etiketten erhalten, wenn nur die Farbe beobachtet wird. Das gleiche Gerät wird für Permutationen mit nicht unterscheidbaren Objekten und für Ziehungen aus einer Charge verwendet.
:::

## Mehrstufige Auswahl und Permutationen

::::teorema{#principio-prodotto titolo="Multiplikationsprinzip"}
Ein Ergebnis wird durch $k$ aufeinander folgende Entscheidungen zusammengestellt. Die erste Wahl kann auf $a_1$ Arten getroffen werden. Unabhängig von der ersten Wahl kann die zweite auf $a_2$ Weisen und so weiter durch die $k$-te Wahl, die in $a_k$ Weisen getroffen werden kann, getroffen werden. Dann ist die Zahl der vollständigen Ergebnisse

$$
a_1a_2\cdots a_k.
$$

Die Optionen, die in einem Schritt verfügbar sind, können von den früheren Optionen abhängen, sofern ihre *Nummer* gleich bleibt. Die Sequenzen von zwei verschiedenen Buchstaben werden mit den Buchstaben $A$, $B$, $C$ gebildet. Wenn der erste Buchstabe $A$ ist, ist der zweite $B$ oder $C$; wenn der erste $B$ ist, ist der zweite $A$ oder $C$. Die Buchstaben in der zweiten Position ändern erlaubt, aber es gibt immer zwei von ihnen, so gibt es $3\cdot2=6$ Sequenzen. Die Formeln für Permutationen, geordnete Selektionen und Kombinationen folgen dem Multiplikationsprinzip.

:::dimostrazione
Nach der ersten Wahl gibt es $a_1$ Teilsequenzen, eine für jede erste Wahl. Jede wird um die zweite Wahl in $a_2$ Möglichkeiten erweitert, so dass nach zwei Wahlen es $a_1a_2$ Teilsequenzen gibt. Jede Sequenz von zwei Wahlen wird in $a_3$ Weisen verlängert, so dass nach drei Wahlen es $a_1a_2a_3$ Sequenzen gibt. Wiederholen des Arguments durch Wahl $k$ gibt das angegebene Produkt.
:::

Die Ergebnisse können durch einen Baum der Wahlmöglichkeiten dargestellt werden. Vom Ausgangspunkt $a_1$ verlassen die Zweige, und jeder Zweig teilt sich wiederum in $a_2$ Zweige. Jede Ebene des Baumes entspricht einer Wahl, und jeder Endpunkt, ein Blatt genannt, entspricht einem vollständigen Ergebnis. Mit $a_1=2$ und $a_2=3$ teilt sich jeder der beiden Zweige der ersten Ebene in drei, so dass es $2\cdot3=6$ Blätter gibt.

::grafico{assi=0 uguale=1 xmin=-0.6 xmax=7.4 ymin=0 ymax=6 linee="0,3 3,4.5;0,3 3,1.5;3,4.5 6,5.5;3,4.5 6,4.5;3,4.5 6,3.5;3,1.5 6,2.5;3,1.5 6,1.5;3,1.5 6,0.5" punti="0,3;3,4.5;3,1.5;6,5.5;6,4.5;6,3.5;6,2.5;6,1.5;6,0.5" etichette="3,5,a;3,1,b;6.6,5.5,a1;6.6,4.5,a2;6.6,3.5,a3;6.6,2.5,b1;6.6,1.5,b2;6.6,0.5,b3" titolo="Entscheidungsbaum mit $a_1=2$ und $a_2=3$. Die sechs Blätter stehen für die vollständigen Ergebnisse."}
::::

:::esempio{titolo="Code mit verschiedenen Ziffern"}
Ein Code hat drei verschiedene Ziffern, und der erste muss sich von Null unterscheiden. Es gibt $9$ Wahlmöglichkeiten für die erste Position, die Ziffern von $1$ bis $9$. Zero ist in der zweiten Position erlaubt, aber die bereits gewählte Ziffer ist ausgeschlossen, so dass es wieder $9$ Möglichkeiten gibt. Für die dritte Position sind die bereits verwendeten beiden Ziffern ausgeschlossen, so dass $8$ Ziffern übrig bleiben. Das Gesamtergebnis beträgt $9\cdot9\cdot8=648$. Die in der zweiten Position verfügbaren Ziffern ändern sich mit der ersten Ziffer, ihre Zahl ist jedoch immer $9$, so dass das Multiplikationsprinzip gilt.
:::

:::definizione{#permutazioni titolo="Permutationen verschiedener Objekte"}
Drei Bücher $A$, $B$, $C$ können auf einem Regal in sechs Arten aufgestellt werden:

$$
ABC,\quad ACB,\quad BAC,\quad BCA,\quad CAB,\quad CBA.
$$

Eine **Permutation** von $n$ verschiedenen Objekten ist eine Ordnung, die alle Objekte einmal verwendet. Die erste Position kann mit einem der $n$ Objekte gefüllt werden, die zweite mit einem der $n-1$ verbleibenden, und so weiter durch das letzte, das das eine Objekt erhält. Nach dem Multiplikationsprinzip ist die Anzahl der Permutationen daher

$$
n!=n(n-1)\cdots 2\cdot 1.
$$

Die Notation $n!$ wird "$n$ faktorial" gelesen; für die drei Bücher, $3!=3\cdot2\cdot1=6$. Durch Konvention $0!=1$, weil das leere Menge genau eine Bestellung hat, die ohne Positionen. Die Faktoriale wächst schnell, zum Beispiel $10!=3\,628\,800$, so dass Bestellungen mit der Formel gezählt werden.
:::

:::esempio{titolo="Zwei unmittelbar aufeinanderfolgende Objekte"}
Fünf verschiedene Bücher sind auf einem Regal zu arrangieren. Zwei Bände aus derselben Serie müssen nebeneinander liegen. Die beiden Bände werden als ein einziger Block behandelt, so dass vier Einheiten, der Block und die anderen drei Bücher, auf $4!=24$ Weise angeordnet sind. Innerhalb des Blocks können die beiden Bände in zwei Aufträgen platziert werden, so dass die erforderliche Anzahl von Arrangements $4!\cdot 2=48$ ist. Die Zählung wiederholt keine Anordnung, da jede gültige Anordnung einer Reihenfolge der vier Einheiten und einer Reihenfolge der beiden Bände im Block entspricht.
:::

::::teorema{#permutazioni-ripetute titolo="Permutationen mit ununterscheidbaren Objekten"}
Die Buchstaben des Wortes ORO bilden die Wörter $ORO$, $OOR$, $ROO$, das heißt drei Wörter. Wenn die beiden Os sind unterschieden als $O_1$ und $O_2$, gibt es $3!=6$ Bestellungen; Swap $O_1$ und $O_2$, aber gibt das gleiche Wort, so gibt es $\dfrac{6}{2}=3$ verschiedene Wörter.

Angenommen, $n$ Objekte in $r$ Gruppen sind zu ordnen. Die Gruppe $i$ enthält $n_i$ ununterscheidbare Objekte, d.h. Objekte, die wie die beiden Os von ORO identisch sind, und $n_1+\cdots+n_r=n$. Die Zahl der unterscheidbaren Vereinbarungen ist

$$
\frac{n!}{n_1!\cdots n_r!}.
$$

Zum Beispiel geben die Buchstaben von MAMMA, d. h. drei M und zwei A, $\dfrac{5!}{3!\,2!}=\dfrac{120}{12}=10$ verschiedene Wörter.

:::dimostrazione
Jedes Objekt wird vorübergehend mit einem eigenen Label versehen, wie $O_1$ und $O_2$. Die Objekte werden alle deutlich, so dass es $n!$ Anordnungen. Fixieren Sie eine unmarkierte Anordnung. Die Positionen der Gruppe $i$ werden bestimmt, aber die $n_i$ Etiketten dieser Gruppe können auf $n_i!$ Arten in diese Positionen gestellt werden. Die Möglichkeiten, die Etiketten verschiedener Gruppen durch das Multiplikationsprinzip zu verlegen, entsprechen somit jeder unmarkierten Anordnung exakt $n_1!\cdots n_r!$ beschrifteten Anordnungen. Die Unterteilung $n!$ nach dieser Zahl zählt daher jede nicht markierte Anordnung einmal.
:::
::::

## Variationen und Kombinationen

:::definizione{#disposizioni titolo="Variationen fester Länge"}
Zweistellige Codes werden mit den Ziffern $1$, $2$, $3$ gebildet. Wenn Ziffern wiederholt werden können, gibt es $3\cdot3=9$ Codes, nämlich $11,12,13,21,22,23,31,32,33$. Wenn die beiden Ziffern voneinander unterschieden werden müssen, gibt es $3\cdot2=6$ Codes, nämlich $12,13,21,23,31,32$.

Eine **geordnete Auswahl** der Länge $k$ ist eine geordnete Sequenz von $k$ Elementen, die aus einem Satz von $n\ge 1$ Elementen ausgewählt wird. Wenn Wiederholung erlaubt ist, hat jede Position $n$ Optionen und die Anzahl der bestellten Auswahlen ist $n^k$. Wenn die Elemente voneinander getrennt sein müssen, ist $0\le k\le n$ erforderlich, und die Anzahl der geordneten Auswahlen, die mit $D_{n,k}$ bezeichnet werden, ist

$$
D_{n,k}=n(n-1)\cdots(n-k+1)=\frac{n!}{(n-k)!}.
$$

Das Produkt $n(n-1)\cdots(n-k+1)$ hat $k$ Faktoren, eine für jede Position. Wenn $k=0$ die beiden Formeln $n^0=1$ und $\dfrac{n!}{n!}=1$ geben, das heißt, die einzelne leere Sequenz. Zum Beispiel, drei verschiedene Rollen drei verschiedenen Personen wählen zwischen sieben gibt $D_{7,3}=7\cdot6\cdot5=210$ Bestimmungen, während die dreistelligen Sequenzen von $0$ bis $9$, mit Wiederholungen, sind $10^3=1000$. Die Reihenfolge der Auswahlen zählt daher die Wahl, in der zwei Sequenzen mit den gleichen Elementen in einer anderen Reihenfolge unterschiedliche Ergebnisse sind, wie die Rollen in einem Ausschuss oder die Ziffern eines Codes.
:::

::::teorema{#combinazioni titolo="Kombinationen ohne Wiederholung"}
Von vier Personen $A$, $B$, $C$, $D$ wählen Sie ein unbesetztes Paar. Es gibt sechs Paare, nämlich $\{A,B\}$, $\{A,C\}$, $\{A,D\}$, $\{B,C\}$, $\{B,D\}$, $\{C,D\}$. Die Reihenfolgen zweier unterschiedlicher Personen, auf der anderen Seite, die Zahl $D_{4,2}=4\cdot3=12$, weil jedes Paar, zum Beispiel $\{A,B\}$, erscheint zweimal, als $AB$ und als $BA$. So $\dfrac{12}{2}=6$.

Für $0\le k\le n$ ist die Anzahl der Untergruppen der Größe $k$ eines Satzes von $n$ Elementen

$$
\binom{n}{k}=\frac{n!}{k!(n-k)!}.
$$

Das Symbol $\binom{n}{k}$ wird „$n$ über $k$“ gelesen und heißt **Binomialkoeffizient**. Der Binomialkoeffizient zählt die Möglichkeiten, $k$ verschiedene Objekte auszuwählen, wenn nur die Auswahl selbst und nicht die Reihenfolge zählt. Aus acht Kandidaten lässt sich ein dreiköpfiger Ausschuss ohne besondere Ämter auf $\binom{8}{3}=\dfrac{8\cdot7\cdot6}{3\cdot2\cdot1}=56$ Arten bilden. Mit Binomialkoeffizienten zählt man auch die möglichen Stichproben aus einem Los. In Kapitel 5 begegnen sie uns bei der Binomialverteilung wieder.

:::dimostrazione
Zuerst zählen die geordneten Sequenzen von $k$ verschiedenen Elementen, von denen es $D_{n,k}$ gibt. Jede Teilmenge von $k$ Elementen gibt $k!$ Sequenzen, die alle ihre Elemente verwenden, eine für jede Reihenfolge. Die Sequenzen, die aus verschiedenen Teilmengen stammen, sind unterschiedlich, so dass die $D_{n,k}$ Sequenzen in Gruppen von $k!$ Sequenzen aufgeteilt sind, eine für jede Teilmenge. $D_{n,k}=k!\binom{n}{k}$, und die Division $D_{n,k}=\dfrac{n!}{(n-k)!}$ durch $k!$ gibt die Formel.
:::
::::

:::osservazione
Die Wahl $k$ Elemente gibt auch an, welche $n-k$ Elemente ausgelassen werden, also $\binom{n}{k}=\binom{n}{n-k}$. Zum Beispiel $\binom83=\binom85=56$.

Die Untergruppen können auch separat gezählt werden, je nachdem, ob sie ein bestimmtes Element enthalten oder nicht. Im ersten Fall werden die anderen $k-1$ Elemente aus den anderen $n-1$ ausgewählt. Im zweiten Fall werden alle $k$ Elemente aus den anderen $n-1$ ausgewählt. Die beiden Fälle schließen sich gegenseitig aus und decken alle Teilmengen ab, also für $1\le k<n$,

$$
\binom{n}{k}=\binom{n-1}{k-1}+\binom{n-1}{k}.
$$

Diese Identität wird Pascals Regel genannt. Mit $n=6$ und $k=2$ enthalten die Paare die angegebene Elementnummer $\binom51=5$ und die Paare ohne die Nummer $\binom52=10$. Dann wird $5+10=15=\binom62$ erreicht.
:::

:::esempio{titolo="Positionen eines Symbols in einer Folge"}
Eine Zeichenkette mit sieben Symbolen enthält genau drei A und vier B. Wählen Sie einfach die drei Plätze, die von A besetzt sind, weil alle restlichen Plätze B enthalten. Die Positionen der A sind eine Teilmenge von drei von sieben Plätzen, also sind die Zeichenketten $\binom{7}{3}=35$. Die Zeichenketten sind sortiert, aber die Gesamtzahl der Plätze von A zählt ohne Befehl. Die gleiche Zahl wird mit der Formel für Permutationen mit ununterscheidbaren Objekten, die Division der $7!$ gekennzeichnet Permutationen durch $3!\,4!$, weil $\dfrac{5040}{6\cdot24}=35$ erhalten.
:::

## Zählprobleme mit Einschränkungen

:::osservazione
Wenn die Anzahl der Möglichkeiten in einem Schritt von den früheren Entscheidungen abhängt, gilt das Multiplikationsprinzip nicht direkt. Der zu zählende Satz wird dann in jeweils ausschließende Fälle unterteilt, die zusammen jede erforderliche Konfiguration abdecken; jeder Fall wird mit dem Multiplikationsprinzip oder mit Kombinationen gezählt und die Ergebnisse werden hinzugefügt.

So wird beispielsweise ein Komitee von drei Personen mit mindestens zwei Technikern aus vier Technikern und drei Administratoren ausgewählt. Es gibt $\binom42\binom31=18$ Ausschüsse mit genau zwei Technikern und $\binom43=4$ mit drei Technikern, so dass die Gesamtzahl $18+4=22$ ist.

Wenn es schneller ist, die ausgeschlossenen Fälle zu zählen, werden sie von der uneingeschränkten Summe abgezogen. Es gibt $\binom73=35$ uneingeschränkte Ausschüsse; diejenigen mit weniger als zwei Technikern sind $\binom33=1$, ohne Techniker, und $\binom41\binom32=12$, mit einem Techniker. Wieder $35-1-12=22$.
:::

:::esempio{titolo="Gerade Endziffer und erste Ziffer ungleich null"}
Dreistellige Zahlen mit unterschiedlichen Ziffern werden aus $0,1,2,3,4$ gebildet. Eine Zahl ist gleich, wenn die letzte Zahl $0$, $2$ oder $4$ ist. Wenn die letzte Ziffer $0$ ist, hat die erste $4$ Wahlmöglichkeiten, die Ziffern von $1$ bis $4$, und die zweite $3$. Wenn die letzte Ziffer $2$ oder $4$ ist, kann die erste nur eine der anderen drei nicht Null-Ziffern sein, und die zweite hat $3$ Wahlmöglichkeiten, da die beiden bereits verwendeten Ziffern ausgeschlossen sind, aber Null verwendet werden kann. Die beiden Fälle sind voneinander getrennt, so dass die Gesamtzahl der Fälle

$$
4\cdot3+2\cdot3\cdot3=12+18=30.
$$

Null muss von den nicht Nullgleichstellen unterschieden werden, da die letzte Ziffer die Anzahl der Stellen ändert, die die erste Position einnehmen können.

::grafico{assi=0 xmin=0 xmax=10.5 ymin=0.4 ymax=5.8 linee="2.4,3 3.6,4.4 6.9,4.4;2.4,3 3.6,1.6 6.9,1.6" etichette="0.15,3,Ultima cifra;3.85,4.75,Ultima 0;3.85,1.95,Ultima 2 o 4;7.2,4.3,4 × 3 = 12;7.2,1.5,2 × 3 × 3 = 18" titolo="Zu den 12 Zahlen mit Endziffer 0 kommen 18 mit Endziffer 2 oder 4."}
:::

:::esempio{titolo="Ausschuss mit zwei Anforderungsprofilen"}
Vier Personen werden aus fünf Technikern und vier Administratoren ausgewählt, wobei mindestens ein Mitglied aus jedem Beruf stammt. Es gibt $\binom{9}{4}=126$ uneingeschränkte Auswahl. $\binom{5}{4}=5$ davon enthalten nur Techniker und $\binom{4}{4}=1$ nur Administratoren. Die beiden ausgeschlossenen Fälle schließen sich gegenseitig aus, so dass die erforderliche Anzahl $126-5-1=120$ beträgt.

Die gleiche Summe ergibt sich aus der Zählung der Kompositionen mit einem, zwei oder drei Technikern, die jeweils auch die Administratoren wählen, die den Ausschuss komplettieren. Es gilt $\binom51\binom43+\binom52\binom42+\binom53\binom41=20+60+40=120$.
:::

## Ziehen ohne Zurücklegen

::::teorema{#estrazioni titolo="Gleichwahrscheinliche Stichproben ohne Zurücklegen"}
Objekte werden jeweils aus einer endlichen Population, z.B. aus einer Charge, gezogen. Die Ziehung ist **ohne Zurücklegen**, wenn das extrahierte Objekt nicht in die Grundgesamtheit zurückgebracht wird, so dass es nicht wieder herauskommen kann. Es ist mit Zurücklegen, wenn das Objekt vor dem nächsten Ziehen zurückgesetzt wird. In diesem Satz ist jede Ziehung gleich, d.h. jeder der noch vorhandenen Objekte hat die gleiche Wahrscheinlichkeit, gezogen zu werden.

In einer Grundgesamtheit von $N$ verschiedenen Objekten besitzen $R$ ein gewisses Merkmal und $N-R$ sind davon nicht betroffen. $n$ Objekte ohne Zurücklegen zeichnen, mit $0\le n\le N$. $K$ sei die Anzahl der Objekte, die die Eigenschaft haben, und $P(K=k)$ sei die Wahrscheinlichkeit, dass es genau $k$ solcher Objekte gibt. Für jede ganze Zahl $k$ zwischen $\max(0,n-N+R)$ und $\min(n,R)$ inklusive,

$$
P(K=k)=\frac{\binom{R}{k}\binom{N-R}{n-k}}{\binom{N}{n}}.
$$

Die beiden Grenzen auf $k$ werden wie folgt gelesen. Die obere Grenze besagt, dass $k$ weder die Zahl $n$ der gezeichneten Objekte noch die Zahl $R$ der Objekte mit der Eigenschaft übersteigt. Die untere Grenze sagt, dass die Objekte ohne die Eigenschaft, $n-k$, nicht die $N-R$ zur Verfügung, so $k\ge n-(N-R)$. Wenn beispielsweise fünf Objekte aus zehn, sieben mit dem Eigentum und drei ohne, höchstens drei Objekte nicht aus dem Eigentum gezogen werden, so reicht $k$ von $5-3=2$ bis $5$. Für Werte von $k$ außerhalb dieses Intervalls ist das Ereignis unmöglich.

Die Wahrscheinlichkeiten $P(K=k)$, wie $k$ variiert, bilden die hypergeometrische Verteilung, untersucht unter den diskreten Verteilungen in Kapitel 5.

:::dimostrazione
Jede geordnete Sequenz von $n$ verschiedenen Objekten hat die gleiche Wahrscheinlichkeit, gezogen zu werden, weil jedes der übrigen Objekte bei jedem Schritt die gleiche Wahrscheinlichkeit hat, gezeichnet zu werden. Der gemeinsame Wert ist $\dfrac{1}{N(N-1)\cdots(N-n+1)}$, und die explizite Berechnung verwendet die Multiplikationsregel von Kapitel 4. Jede Teilmenge von $n$ Objekten erscheint in $n!$ Sequenzen, eine für jede Zeichnungsreihenfolge, so dass die Teilmengen ebenso wahrscheinlich sind.

Die möglichen Proben, das heißt die Teilmengen von $n$ Objekten, Nummer $\binom{N}{n}$. Eine günstige Probe wird gebildet, indem man $k$ Objekte zwischen $R$ und $\binom Rk$ Möglichkeiten und $n-k$ Objekte zwischen $N-R$, die nicht in $\binom{N-R}{n-k}$ Möglichkeiten sind, wählt. Die beiden Wahlmöglichkeiten kombinieren sich durch das Multiplikationsprinzip, so dass die Anzahl der günstigen Stichproben das Produkt der beiden binomialen Koeffizienten ist. Im ebenso wahrscheinlichen Modell ist die Wahrscheinlichkeit das Verhältnis von günstigen Stichproben zu möglichen Stichproben.
:::
::::

:::esempio{titolo="Drei Teile aus einem Los"}
Ein Los enthält acht nummerierte Stücke, die dann voneinander unterscheiden können, von denen drei defekt sind. Drei Artikel werden gleichmäßig ohne Zurücklegen gezogen. Genau eins ist defekt, wenn einer der drei defekten und zwei der fünf nicht-defektiven Objekte gewählt werden, also

$$
P(K=1)=\frac{\binom{3}{1}\binom{5}{2}}{\binom{8}{3}}
=\frac{3\cdot10}{56}=\frac{30}{56}=\frac{15}{28}.
$$

Bei mindestens einem defekten Gegenstand genügt es, die vollständig aus nicht-defektiven Gegenständen bestehenden Proben, von denen $\binom53=10$ sind, auszuschließen. Durch die Komplement-Regel ist die Wahrscheinlichkeit $1-\dfrac{\binom{5}{3}}{\binom{8}{3}}=1-\dfrac{10}{56}=\dfrac{46}{56}=\dfrac{23}{28}$. Die beiden Ereignisse haben unterschiedliche Wahrscheinlichkeiten, denn das zweite beinhaltet auch Stichproben mit zwei oder drei defekten Gegenständen.

Nach derselben Formel sind die Stichproben mit $k=0,1,2,3$ defekten Gegenständen $\binom{5}{3}=10$, $30$, $\binom{3}{2}\binom{5}{1}=15$ und $\binom{3}{3}=1$. Ihre Summe beträgt $56$, weil jede Stichprobe genau eine Anzahl defekter Gegenstände hat.

::grafico{xmin=-0.7 xmax=3.9 ymin=-0.9 ymax=35 nomi="k,N" linee="0,0 0,10;1,0 1,30;2,0 2,15;3,0 3,1" punti="0,10;1,30,pieno;2,15;3,1" etichette="0.3,11.5,10;1.3,31.5,30;2.3,16.5,15;3.3,2.5,1" titolo="Anzahl $N$ der Stichproben mit $k$ defekten unter $\binom{8}{3}=56$ Teilen. Der Wert $k=1$ entspricht $P(K=1)=\dfrac{30}{56}=\dfrac{15}{28}$."}
:::

:::attenzione{titolo="Mit und ohne Zurücklegen"}
Eine Urne enthält zwei rote und zwei blaue Kugeln, und zwei Kugeln werden gleichmäßig gezeichnet. Ohne Zurücklegen gibt es $\binom{4}{2}=6$ Zwei-Ball-Stichproben und nur einer enthält beide blaue Kugeln. Die Wahrscheinlichkeit von zwei blauen Kugeln, das heißt, von keiner roten Kugeln, ist daher $\dfrac{1}{6}$.

Mit Zurücklegen wird jeder Ball mit $R_1$, $R_2$, $B_1$, $B_2$ beschriftet. Es gibt $4\cdot4=16$ geordnete Sequenzen von zwei Ziehungen. Die Ziehungen sind unabhängig und bei jedem Ziehen haben die vier Kugeln die gleiche Wahrscheinlichkeit, so dass die $16$ Sequenzen ebenso wahrscheinlich sind. Die mit zwei blauen Kugeln Nummer $2\cdot2=4$, so dass die Wahrscheinlichkeit von zwei blauen Kugeln ist $\dfrac{4}{16}=\dfrac14=\left(\dfrac{1}{2}\right)^2$.

Die beiden Wahrscheinlichkeiten unterscheiden sich, weil, ohne Zurücklegen, die erste Ziehung ändert die Zusammensetzung der Urne. Nach einem blauen Ball bleiben eine blaue und zwei rote Kugeln, und der zweite blaue Ball hat die Wahrscheinlichkeit $\dfrac13$ statt $\dfrac12$. Das Kapitel über bedingte Wahrscheinlichkeitsstudien untersucht die Berechnung von Sequenzen von Ziehungen, in denen sich die Wahrscheinlichkeit eines Ergebnisses je nach den früheren Ergebnissen ändert.
:::
