---
titolo: "Daten, Häufigkeiten und Diagramme"
sommario: "Von der Datenerhebung bei statistischen Einheiten bis zur Auswertung von Häufigkeiten, Tabellen, empirischen Verteilungen und Histogrammen."
---

Aus erhobenen Daten gewinnt die Statistik Kennzahlen, die eine Gruppe von Personen oder Objekten beschreiben. Für die Studierenden einer Hochschule kann das zum Beispiel die durchschnittliche Dauer des Weges zur Vorlesung sein oder der Anteil der Studierenden, die mit dem Bus fahren.

Die Arbeit hat zwei Teile. Der erste Teil fasst die gesammelten Daten mit Tabellen, Schaubildern und einigen Indizes zusammen, wie z.B. dem Mittelwert, und wird als beschreibende Statistik bezeichnet; es ist Gegenstand dieses Kapitels und des nächsten Kapitels. Der zweite Teil entsteht, weil Daten in der Regel nicht für die gesamte Gruppe gesammelt werden, da das zu viel Zeit und Geld kosten würde, so dass ein Interview, zum Beispiel 200 Studenten von 12000. Aus den Antworten des 200 will man den Anteil der Busnutzer unter allen 12000 schätzen und auch angeben, wie viel diese Schätzung falsch sein kann. Dieser zweite Teil wird statistischer Abfolge genannt und ist Gegenstand der Kapitel 8 bis 12. Die Kapitel 3 bis 7 führen Wahrscheinlichkeit ein, die verwendet wird, um diesen Fehler zu messen.

Dieses Kapitel beginnt mit den Grundlagen: auf wen sich die Daten beziehen, was gemessen wurde und wie die gesammelten Zahlen gelesen werden. Es definiert Population und Stichprobe, dann die Arten von Daten und die Berechnungen, die für jeden Typ sinnvoll sind, und schließlich die Häufigkeiten, Tabellen und Grafiken, die verwendet werden, um Daten zusammenzufassen. Die Indizes des Kapitels 2, wie der Mittelwert und die Varianz, werden aus diesen Häufigkeiten berechnet, und Zwei-Wege-Tabellen geben in der bedingten Wahrscheinlichkeit von Kapitel 4 zurück.

## Grundgesamtheit, statistische Einheit und Stichprobe

:::definizione{#popolazione titolo="Grundgesamtheit und Stichprobe"}
Angenommen, man will wissen, wie lange die Studenten einer Universität brauchen, um während eines Semesters auf den Campus zu kommen. Die Studierenden, die sich in diesem Semester eingeschrieben haben, bilden die **Grundgesamtheit** der Umfrage. Die Grundgesamtheit ist daher die Menge aller Mitglieder, auf die sich die Frage bezieht, und jedes dieser Mitglieder ist eine **statistische Einheit**. Im Beispiel ist die statistische Einheit ein individuell eingeschriebener Student.

Um die Grundgesamtheit zu definieren, gibt es einen Staat, der zu ihr gehört, wo und in welcher Zeit. Hier besteht es aus den Studierenden, die im betrachteten Semester an dieser Universität eingeschrieben sind. Wenn die Grundgesamtheit endlich ist, wird die Anzahl ihrer Einheiten durch $N$ bezeichnet; im Beispiel ist $N$ die Zahl der eingeschriebenen Studenten, die aus der Liste des Registrars gelesen werden kann.

Jede Einheit zu beobachten, nennt man Volkszählung. Eine Zählung kostet Zeit und Geld, sodass normalerweise nur ein Teil der Einheiten zu verzeichnen ist. Die für die Beobachtung ausgewählten Einheiten bilden die **Probe**, und die Zahl ihrer Einheiten, die als Stichprobengröße bezeichnet wird, wird durch $n$ bezeichnet. Wenn 200 Studierende an einer Universität mit 12000 eingeschriebenen Studenten befragt werden, dann $N=12000$ und $n=200$.
:::

:::esempio{titolo="Eine Einheit und mehrere Messungen"}
Ein Unternehmen produziert ein Los von 300 Fliesen und will die Masse und Dicke kontrollieren. Es wählt 25 Fliesen; für jede misst sie die Masse und misst die Dicke an drei verschiedenen Punkten. Die Population ist die Charge, die statistische Einheit ist eine einzelne Kachel, und die Stichprobe besteht aus den 25 ausgewählten Kacheln, also $N=300$ und $n=25$.

Die Daten werden in einer Tabelle mit einer Zeile für jede Einheit und einer Spalte für jede Messung aufgezeichnet. Hier sind 25 Reihen und vier Messsäulen, nämlich die Masse und die drei Dicken.

Es gibt $25\cdot3=75$ Dickenmessungen, aber es gibt immer noch nur 25 Einheiten, da jede Fliese mit drei Messungen erscheint. Um die Fliesen miteinander zu vergleichen, berechnet man zunächst die mittlere Dicke jeder Fliese, d.h. den Mittelwert ihrer drei Mächtigkeiten; der Vergleich verwendet daher 25 Werte, einen pro Fliese. Um zu sehen, wie stark die Dicke innerhalb einer einzigen Fliese variiert, verwendet man stattdessen die drei Werte dieser Fliese.
:::

:::definizione{#parametro-statistica titolo="Parameter und Stichprobenfunktion"}
In der Charge von 300 Fliesen haben einige eine Dicke außerhalb der Grenzen, die das Unternehmen erlaubt; diese Fliesen werden als außerhalb Toleranz. Der Anteil der Fliesen außerhalb der Toleranz unter allen 300 ist eine feste Anzahl der Charge, obwohl niemand weiß, es bis jede Kachel gemessen wurde. Ein **Parameter** ist eine Zahl dieser Art, d. h. eine Größe, die die gesamte Grundgesamtheit beschreibt. Ab Kapitel 5 wird die Grundgesamtheit auch durch eine Formel dargestellt, die die Wahrscheinlichkeit eines jeden möglichen Wertes, ein Modell, gibt. Auch die Zahlen, die in dieser Formel erscheinen, wie die Wahrscheinlichkeit $0{,}03$, dass eine Fliese nicht toleranzfähig ist, werden Parameter genannt.

Der Anteil der Fliesen außerhalb der Toleranz unter den 25 ausgewählten Fliesen wird hingegen allein aus den Probendaten berechnet. Eine Zahl, die anhand der Probenbemerkungen berechnet wird, wird als **Statistische Stichprobe** bezeichnet; in mathematischen Begriffen ist sie eine Funktion der Stichprobenbemerkungen.

Wenn eine andere Gruppe von 25 Fliesen aus derselben Charge ausgewählt wird, bleibt der Parameter gleich, da sich die Stapelung nicht geändert hat. Die Statistik kann jedoch einen anderen Wert annehmen, da verschiedene Fliesen ausgewählt wurden. Wenn beispielsweise die Fliesen in der ersten Stichprobe 3 und in der zweiten Stichprobe 1 betragen, ist die Statistik $\dfrac{3}{25}=0{,}12$ im ersten Fall und $\dfrac{1}{25}=0{,}04$ im zweiten Fall.

Der Parameter ist in der Regel die Anzahl der Interessen, aber es ist unbekannt; die Statistik ist bekannt, weil sie aus den gesammelten Daten berechnet wird. Viele der Studien, wie man eine Stichprobenstatistik verwendet, um etwas Verläßliches über den Parameter zu sagen: Dies ist das Thema der Kapitel über Schätzung, Konfidenzintervalle und Tests.
:::

:::osservazione
Jede Einheit hat eine Kennung, zum Beispiel die auf der Rückseite der Kachel gedruckte Nummer. Die Kennung zeigt an, welche Messungen zu derselben Einheit gehören. Die Masse und die Dicke, die z.B. an der Fliesennummer 7 gemessen werden, bilden ein Datenpaar.

Wenn die Spalten der Massen und, separat, die Spalten der Dicke von klein bis groß sortiert sind, enthält jede Spalte immer noch die gleichen Werte, aber die Paare entsprechen nicht mehr den Fliesen. Um die Beziehung zwischen zwei an den gleichen Einheiten gemessenen Merkmalen wie Masse und Dicke zu untersuchen, sortiert man daher komplette Reihen der Tabelle, so dass die Paare zusammenbleiben.
:::

## Merkmale und Skalenniveaus

:::definizione{#caratteri titolo="Qualitative und quantitative Merkmale"}
In der Pendelerhebung können für jeden Schüler mehrere Informationen erfasst werden, z.B. die Transportmittel, die Bewertung des Transportdienstes, die Anzahl der Abwesenheiten im Semester und die Reisezeit. Jedes dieser Merkmale ist ein **variable**. Der Wert, den die Variable auf eine bestimmte Einheit nimmt, z.B. "Bus" oder "35 Minuten", wird als **Wert** der Variable bezeichnet; für eine kategorische Variable werden die Werte auch Kategorien genannt.

Variablen fallen in vier Typen.

- Ein Zeichen ist nominell qualitativ, wenn die Modi Kategorien ohne Bestellung sind. Das Transportmittel ist von dieser Art, weil Fahrrad, Bus, Auto und zu Fuß sind verschiedene Kategorien und keine kommt vor den anderen.
- Ein Zeichen ist ordinär qualitativ, wenn die Modi sortiert Kategorien sind. Die Bewertung schlecht, ausreichend oder ausgezeichnet ist von dieser Art. Die Reihenfolge der Ebenen ist klar, während der Abstand zwischen zwei Ebenen nicht definiert ist, so kann man nicht sagen, ob der Abstand zwischen arm und ausreichend gleich dem Abstand zwischen ausreichend und ausgezeichnet ist.
- Ein Zeichen ist diskrete Menge, wenn die Modi Zahlen sind, die Sie eine nach der anderen auflisten können. Die Anzahl der Abwesenheiten ist von diesem Typ, da es die Ganzzahlwerte $0,1,2,\ldots$ benötigt. Der Satz möglicher Werte ist endlich oder unendlich, aber listenbar wie die natürlichen Zahlen; ein unendlicher Satz, der auf diese Weise aufgelistet werden kann, wird Zählbar genannt.
- Ein Zeichen ist eine kontinuierliche Menge, wenn die Modi Zahlen sind und grundsätzlich jeder Wert eines Bereichs möglich ist. Eine Fahrt dauert so lange, da eine Fahrt $31$, $31{,}5$ oder $31{,}47$ Minuten dauern kann. Die Variable bleibt kontinuierlich, auch wenn die Dauern aus Bequemlichkeit auf die nächste Minute gerundet aufgezeichnet werden.

Die Art der Variablen bestimmt, welche Berechnungen sinnvoll sind. Für die Transportmittel zählt man die Schüler, die jedes Mittel nutzen. Für die Bewertung kann man auch zählen, wie viele Schüler zumindest "angemessen" gaben, weil die Werte geordnet sind. Für die Reisezeit kann man den Unterschied in Minuten zwischen zwei Fahrten berechnen, da die Werte Zahlen sind.
:::

:::definizione{#scale-di-misura titolo="Intervall- und Verhältnisskalen"}
Betrachten Sie zwei Temperaturen, $10\,^\circ\mathrm{C}$ und $20\,^\circ\mathrm{C}$. In Grad Celsius ist ihr Verhältnis $\dfrac{20}{10}=2$, und es ist verlockend zu sagen, dass die zweite Temperatur doppelt so hoch ist wie die erste. Die gleichen Temperaturen in Kelvin sind jedoch $283{,}15\,\mathrm{K}$ und $293{,}15\,\mathrm{K}$, und ihr Verhältnis ist $\dfrac{293{,}15}{283{,}15}\approx1{,}04$. Das "zweifache" hängt daher von der gewählten Einheit ab, so dass es die Temperaturen nicht beschreibt. Dies geschieht, weil die Null der Celsius-Skala durch Konvention bei der Temperatur, bei der Eis schmilzt, und $0\,^\circ\mathrm{C}$ ist eine Temperatur wie jede andere eingestellt wird.

Der Unterschied zwischen den beiden Temperaturen ist dagegen $20-10=10$ Grad Celsius und $293{,}15-283{,}15=10$ Kelvin, so dass der gleiche Unterschied in den beiden Einheiten bleibt.

Ein Zeichen wie die Temperatur in Grad Celsius wird auf einer **Skala in Abständen** gemessen. Auf einer Intervallskala wird die Null nach Konvention gewählt, so dass Unterschiede zwischen Werten sinnvoll sind und ihre Verhältnisse nicht sind. Der Grund ist mit einer Berechnung zu sehen. Ein Wechsel der Einheit oder Null hat die Form $y=ax+b$ mit $a>0$; von Celsius zu Kelvin, zum Beispiel, $a=1$ und $b=273{,}15$. Die Differenz von zwei Werten wird

$$
y_2-y_1=(ax_2+b)-(ax_1+b)=a(x_2-x_1),
$$

weil der Begriff $b$ abgesagt wird. Das Verhältnis $\dfrac{y_2}{y_1}=\dfrac{ax_2+b}{ax_1+b}$ enthält noch $b$, so dass es sich ändert, wenn sich die Null ändert.

Bei Dauern ist die Situation anders. Eine Strecke von $30\,\mathrm{min}$ dauert doppelt so viel wie eine von $15\,\mathrm{min}$, und in Sekunden werden die beiden Strecken $1800\,\mathrm{s}$ und $900\,\mathrm{s}$, mit noch $\dfrac{1800}{900}=2$. Hier ist die Null keine Konvention, weil eine Dauer von $0\,\mathrm{min}$ die Abwesenheit von Dauer bedeutet. Ein Zeichen wie die Dauer wird an einer **Skala in Relationen** gemessen. Auf einer Ratioskala zeigt die Null das Fehlen der gemessenen Menge an, und eine Änderung der Einheit hat die Form $y=ax$ mit $a>0$; von Minuten zu Sekunden, zum Beispiel, $a=60$. Wenn $x_1\ne0$, bleibt das Verhältnis gleich, weil

$$
\frac{y_2}{y_1}=\frac{ax_2}{ax_1}=\frac{x_2}{x_1}.
$$

Auf einer Ratioskala sind daher sowohl Unterschiede als auch Ratio sinnvoll. Intervallskalen und Verhältnisskalen sind zwei Arten von Messskalen, d.h. zwei Arten, Zahlen einer quantitativen Variable zuzuordnen.
:::

:::attenzione
Zur Verarbeitung der Daten werden manchmal Zahlen den Kategorien einer kategorialen Variable zugeordnet, z.B. 1 zum Fahrrad und 2 zum Bus. Diese Zahlen sind nur Etiketten. Mit einer "Bike"-Antwort und einer "Bus"-Antwort gibt die Kodierung $(1,2)$ den Durchschnitt $\dfrac{1+2}{2}=1{,}5$, während die Kodierung $(10,20)$ den Durchschnitt $\dfrac{10+20}{2}=15$ gibt, obwohl die Antworten dieselben sind. Der Mittelwert einer nominalen Variable hängt daher von der gewählten Kodierung ab. Kategorische Daten werden durch die Anzahl der Antworten in jeder Kategorie beschrieben.
:::

## Absolute und relative Häufigkeiten

:::definizione{#frequenze titolo="Häufigkeitsverteilung"}
Es wird von 40 Studenten verlangt, eine von drei Modi auszuwählen, die mit A, B und C angegeben sind. Die Teilnehmer, die sich für A entscheiden, sind 13, die Teilnehmer, die B wählen, sind 17 und die Teilnehmer, die C wählen, sind 10.

Die Anzahl der Beobachtungen eines Wertes wird als seine **absolute Häufigkeit** bezeichnet; für die Kategorie A ist sie 13. Der Anteil der Beobachtungen eines Modus wird als **Relative Häufigkeit** bezeichnet und wird durch Division der absoluten Häufigkeit durch die Gesamtzahl der Beobachtungen ermittelt; der A Wert ist $\dfrac{13}{40}=0{,}325$. Durch Multiplikation mit 100 wird die Prozentrate, die für A $32{,}5\,\%$ beträgt, erreicht.

In Symbolen sollen $x_1,\ldots,x_k$ die $k$ Werte der Variable sein und $n>0$ Beobachtungen stehen zur Verfügung. Die absolute Häufigkeit des Wertes $x_i$ wird durch $n_i$, die relative Häufigkeit durch $f_i$, und die prozentuale Häufigkeit ist $100 f_i\,\%$. Es gilt

$$
f_i=\frac{n_i}{n}.
$$

Die Liste der Werte mit ihren Häufigkeiten wird die Häufigkeitsverteilung der Variable genannt. Überlappen sich die Werte nicht und decken zusammen alle Fälle ab, erscheint jede Beobachtung in den Zählungen genau einmal. Die Summe der absoluten Häufigkeiten ist daher die Gesamtzahl der Beobachtungen und die Summe der relativen Häufigkeiten 1:

$$
\sum_{i=1}^k n_i=n,\qquad
\sum_{i=1}^k f_i=\frac{\sum_{i=1}^k n_i}{n}=1.
$$

In Beispiel $13+17+10=40$ und $\dfrac{13}{40}+\dfrac{17}{40}+\dfrac{10}{40}=1$. Die Summe der Zählungen kann auch verwendet werden, um eine fehlende absolute Häufigkeit zu finden. Wenn nur die Zählungen von A und B bekannt sind, ist die Zählung von C $40-13-17=10$.

Zwei Prozentfrequenzen können auf zwei Arten verglichen werden. Wenn der Anteil der Schüler, die den Bus benutzen, von $25\,\%$ eines Jahres auf $20\,\%$ im folgenden Jahr sinkt, wird der Unterschied $25-20=5$ als 5 **Prozentpunkte** bezeichnet. Die relative Veränderung teilt die Differenz dagegen mit dem Ausgangswert auf und beträgt $\dfrac{25-20}{25}=0{,}20$, d. h. $20\,\%$ des ursprünglichen Wertes.

Die Abbildung zeigt die drei Zählungen in einem Balkendiagramm, in dem jede Kategorie einen Balken so hoch hat wie ihre Zahl.

::grafico{assi=0 xmin=-0.08 xmax=3.95 ymin=-2.2 ymax=19.5 poligoni="0.69,0 1.31,0 1.31,13 0.69,13;1.69,0 2.31,0 2.31,17 1.69,17;2.69,0 3.31,0 3.31,10 2.69,10" vettori="0.33,0,3.7,0;0.33,0,0.33,18.1" etichette="0.41,18.65,conteggio;0.94,13.55,13;1.94,17.55,17;2.94,10.55,10;0.94,-1.23,A;1.94,-1.23,B;2.94,-1.23,C" titolo="Balkendiagramm der drei Ausprägungen. Getrennte Balken unterscheiden die Kategorien A, B und C. Die Höhen zeigen die absoluten Häufigkeiten."}
:::

::::teorema{#frequenze-aggregate titolo="Relative Häufigkeit zusammengefasster Gruppen"}
Wenn mehrere Gruppen zusammengefasst werden, wird die relative Häufigkeit eines Wertes in der Summe aus den relativen Häufigkeiten der einzelnen Gruppen, gewichtet nach der Größe jeder Gruppe, ermittelt.

Betrachten wir $g$ disjoint Gruppen, das heißt, Gruppen ohne Einheiten gemeinsam, von den Größen $m_1,\ldots,m_g$, alle positiv. Die gleiche Variable mit den gleichen Werten wird in jeder Gruppe beobachtet. Wenn $q_r$ die relative Häufigkeit eines Wertes in der Gruppe $r$ ist, dann ist die relative Häufigkeit dieses Wertes in den gepoolten Gruppen

$$
f=\sum_{r=1}^g w_rq_r,\qquad
w_r=\frac{m_r}{\sum_{j=1}^g m_j}.
$$

Das Gewicht $w_r$ ist der Anteil der Einheiten, die zur Gruppe $r$ gehören, so dass die Gewichte auf 1 betragen. Die Formel gibt die Gesamtfrequenz von den Gruppenproportionen und deren Größe allein an.

:::dimostrazione
Da $q_r$ das Verhältnis der Zählung des Wertes in der Gruppe $r$ zur Größe $m_r$ ist, ist die Zählung in der Gruppe $r$ $m_rq_r$. Jede Einheit gehört zu genau einer Gruppe, so dass die Gesamtzahl $\sum_{r=1}^g m_rq_r$ beträgt. Die Aufteilung nach der Gesamtgröße $\sum_{j=1}^g m_j$ ergibt die gewichtete Summe. Wenn alle Gruppen die gleiche Größe haben, $w_r=\dfrac1g$ für alle $r$ und die gewichtete Summe gleich dem arithmetischen Mittel der Proportionen.
:::
::::

:::esempio{titolo="Vergleich unterschiedlich großer Gruppen"}
Von den 40 Studenten der ersten Sitzung reisen 14 mit dem Bus zum Campus. Von den 60 Studenten in der zweiten Sitzung, 18 nehmen den Bus. Die zweite Runde hat $18-14=4$ zusätzliche Busbenutzer, während die erste Runde hat eine höhere Quote, weil $\dfrac{14}{40}=0{,}35$ und $\dfrac{18}{60}=0{,}30$. Die beiden Vergleiche beantworten verschiedene Fragen. Der Graf sagt, wie viele Bussitze benötigt werden. Der Anteil sagt, wie häufig Busreisen in jeder Sitzung sind.

Die beiden Schichten sind $14+18=32$ Benutzer auf $40+60=100$ Studenten, so dass die relative Gesamthäufigkeit $\dfrac{32}{100}=0{,}32$ beträgt. Der Satz gibt den gleichen Wert an. Die erste Runde umfasst 40 von 100 Schülern und die zweite 60 Schülerinnen und Schülerinnen, also sind es $w_1=0{,}40$ und $w_2=0{,}60$

$$
f=0{,}40\cdot0{,}35+0{,}60\cdot0{,}30=0{,}14+0{,}18=0{,}32.
$$

Der einfache Durchschnitt der beiden Quoten, $\dfrac{0{,}35+0{,}30}{2}=0{,}325$, ergibt einen anderen Wert, da er das gleiche Gewicht zwei Schichten unterschiedlicher Größe zuweist.
:::

:::osservazione
Die veröffentlichten Prozentsätze werden in der Regel auf ganze Zahlen abgerundet. In einer Gruppe von 200 Einheiten kann eine Kategorie, die als $33\%$ gemeldet wird, 65 oder 66 Einheiten haben, wenn die Hälften aufgerundet werden. Tatsächlich entspricht $\dfrac{65}{200}$ $32{,}5\%$, die auf $33\%$ aufrundet, und $\dfrac{66}{200}$ $33\%$. Jede Kategorie einer Tabelle wird separat gerundet, so dass die Summe der abgerundeten Prozentsätze $99\%$ oder $101\%$ betragen kann, auch wenn die Tabelle vollständig ist.
:::

## Kumulierte Häufigkeiten und empirische Verteilungsfunktion

:::definizione{#cumulate titolo="Kumulierte Häufigkeiten"}
Es wird von 20 Studenten ein Urteil über den Transportdienst verlangt. Sie reagieren unzureichend in 4, angepasst in 10 und ausgezeichnet in 6. Die Schüler, die das "angepasste", d. h. unzureichende oder angemessene, geben, sind $4+10=14$, und ihr Anteil beträgt $\dfrac{14}{20}=0{,}70$. Eine solche Zählung, die die Beobachtungen eines Modus und aller vorigen Modus zusammenfasst, wird als kumulative Häufigkeit bezeichnet. Es wird berechnet, wenn die Werte eine Reihenfolge haben, weil man wissen muss, welche Werte zuerst kommen.

In Symbolen, wenn die Werte geordnet sind, $x_1<\cdots<x_k$. Die **kumulative absolute Häufigkeit** $N_i$ zählt die Beobachtungen höchstens $x_i$. Die **kumulative relative Häufigkeit** $F_i$ drückt die gleiche Information wie ein Anteil aus:

$$
N_i=\sum_{j=1}^i n_j,\qquad F_i=\frac{N_i}{n}.
$$

Im Beispiel $N_1=4$, $N_2=14$, $N_3=20$, $F_1=0{,}20$, $F_2=0{,}70$, $F_3=1$.

Nach Vereinbarung, $N_0=F_0=0$. Da $N_i=N_{i-1}+n_i$ ist die Häufigkeit eines einzelnen Wertes die Differenz von zwei aufeinander folgenden kumulativen Häufigkeiten, $n_i=N_i-N_{i-1}$. Genauso wie $f_i=F_i-F_{i-1}$. Im Beispiel die Schüler, die die entsprechende Nummer $n_2=N_2-N_1=14-4=10$ beantworten.

Für eine nominale Variable, wie z.B. die Lieblingsfarbe, wird die Reihenfolge der Werte von jedem, der die Tabelle schreibt, gewählt, z.B. alphabetische Reihenfolge. Eine Änderung dieser Reihenfolge würde die kumulativen Häufigkeiten ändern, so dass für eine nominale variable kumulative Häufigkeiten keine statistische Bedeutung haben.
:::

:::definizione{#ripartizione-empirica titolo="Empirische Verteilungsfunktion"}
Mit numerischen Daten kann die kumulative Häufigkeit für jeden Schwellenwert berechnet werden, auch für einen Wert, den niemand beobachtet hat. Für die fünf Beobachtungen $1,2,2,4,6$ sind drei Beobachtungen kleiner oder gleich $3$, so dass ihr Anteil $\dfrac35$ beträgt.

Es sind $x_1^{\mathrm{oss}},\ldots,x_n^{\mathrm{oss}}$ einzelne numerische Beobachtungen, einschließlich Wiederholungen. Die **empirische Verteilungsfunktion** $F_n(x)$ ist der Anteil der Beobachtungen, die der Schwelle $x$ für jede reelle Zahl $x$ unter- oder gleich sind. Das Subskript $n$ erinnert an die Anzahl der Beobachtungen. In einer Formel,

$$
F_n(x)=\frac{1}{n}\sum_{j=1}^n
\mathbf{1}_{\{x_j^{\mathrm{oss}}\le x\}}.
$$

Das Symbol $\mathbf{1}_{\{x_j^{\mathrm{oss}}\le x\}}$ wird Indikator genannt und beträgt 1, wenn die Beobachtung $x_j^{\mathrm{oss}}$ die Ungleichung erfüllt, 0 in den anderen Fällen. Die Summe zählt daher die Beobachtungen, die den Schwellenwert nicht überschreiten. Die Funktion, die bei einem beobachteten Wert $x_i$ ausgewertet wird, gibt die kumulative relative Häufigkeit an, d.h. $F_n(x_i)=F_i$.

Zwischen zwei aufeinanderfolgenden beobachteten Werten ist die Funktion konstant, da das Verschieben der Schwelle innerhalb dieses Abschnitts keine Beobachtung hinzufügt. Bei jedem beobachteten Wert steigt die Funktion mit einem Sprung an, und die Größe des Sprunges ist die relative Häufigkeit dieses Wertes. Am Sprungpunkt hat die Funktion bereits den höchsten Wert, da die Ungleichung $x_j^{\mathrm{oss}}\le x$ Gleichheit einschließt; deshalb wird gesagt, dass die Funktion von rechts fortfährt. Der Wert, den die Funktion kurz vor dem Sprung bei einem Punkt $x$ hat, wird durch $F_n(x^-)$ bezeichnet und ist der Anteil der Beobachtungen, der streng unter $x$ liegt.
:::

:::esempio{titolo="Ablesen einer Stufe und eines Intervalls"}
Für die Daten $1,2,2,4,6$ werden drei Beobachtungen bis zur Schwelle $2$ gezählt, also $F_n(2)=\dfrac35$. Für jeden Schwellenwert im Intervall $[2,4)$ werden die gleichen drei Beobachtungen gezählt. Bei $4$ wird eine vierte Beobachtung hinzugefügt, also $F_n(4)=\dfrac45$.

::grafico{xmin=-1.1 xmax=7.1 ymin=-0.1 ymax=1.16 nomi="x,F_n(x)" linee="-0.5,0 1,0;1,0.2 2,0.2;2,0.6 4,0.6;4,0.8 6,0.8;6,1 6.8,1" punti="1,0,vuoto;1,0.2,pieno;2,0.2,vuoto;2,0.6,pieno;4,0.6,vuoto;4,0.8,pieno;6,0.8,vuoto;6,1,pieno" etichette="-0.63,0.18,0,2;-0.63,0.58,0,6;-0.63,0.78,0,8" titolo="Empirische Verteilungsfunktion der fünf Datenwerte"}

Bei jedem Sprung des Graphen zeigt der feste Punkt am Anfang des höheren Schrittes den Wert der Funktion an diesem Punkt. Der offene Punkt zeigt am Ende des unteren Schrittes den Wert kurz vor dem Sprung, den die Funktion nicht nimmt.

Um die Beobachtungen in $(2,4]$ zu zählen, beginnt man von denen kleiner oder gleich $4$ und entfernt diejenigen kleiner oder gleich $2$. Man erhält $F_n(4)-F_n(2)=\dfrac45-\dfrac35=\dfrac15$. Um die $[2,4]$ zu zählen, entfernt man stattdessen nur die Beobachtungen, die streng unter $2$ liegen. Der Wert kurz vor dem Sprung bei $2$ ist $F_n(2^-)=\dfrac15$, weil die einzige Beobachtung weniger als $2$ ist $1$. Die relative Häufigkeit des geschlossenen Intervalls ist daher $\dfrac45-\dfrac15=\dfrac35$.
:::

## Klasseneinteilung

:::definizione{#classi titolo="Klassen, Klassenbreiten und Klassenmitten"}
Wenn eine numerische Variable viele verschiedene Werte, wie die Fahrzeiten von 200 Studenten, nimmt, wird eine Tabelle mit einer Zeile pro Wert zu lang. Die Werte werden dann in disjoint Intervalle gruppiert, genannt **classes**, und für jede Klasse zählt man, wie viele Beobachtungen es enthält.

Die Klasse $[a_i,b_i)$ enthält den linken Endpunkt $a_i$ und schließt den rechten Endpunkt $b_i$ aus. Diese Konvention weist jede Beobachtung, die genau auf eine Grenze fällt, genau einer Klasse zu. Wenn das letzte Intervall seinen rechten Endpunkt enthält, gibt die Tabelle dies explizit an. Die **Amplitude**der Klasse beträgt $h_i=b_i-a_i$ und der**Mittelpunkt** ist

$$
c_i=\frac{a_i+b_i}{2}.
$$

Für die in Minuten gemessenen Dauerklassen $[0,5)$, $[5,10)$ und $[10,20]$ gehört eine Dauer von genau $5\,\mathrm{min}$ zur zweiten Klasse und eine Dauer von $20\,\mathrm{min}$ zur letzten. Die Breiten sind $5$, $5$ und $10\,\mathrm{min}$, und die mittleren Punkte sind $2{,}5$, $7{,}5$ und $15\,\mathrm{min}$.
:::

:::esempio{titolo="Was sich aus einer Tabelle rekonstruieren lässt"}
Angenommen, die Klassen $[0,5)$, $[5,10)$ und $[10,20]$ enthalten 8, 12 und 5 Wartezeiten. Aus der Tabelle folgt genau, dass $8+12=20$ Wartezeiten streng kürzer als $10\,\mathrm{min}$ sind. Eine Schwelle von $8\,\mathrm{min}$ fällt in die zweite Klasse. Die acht Warten der ersten Klasse liegen unterhalb der Schwelle und die fünf der letzten Klasse sind darüber, während für die zwölf Warten der zweiten Klasse nicht bekannt ist, auf welcher Seite sie liegen. Die Zahl der Wartezeiten ist also streng kürzer als $8\,\mathrm{min}$ zwischen 8, wenn kein Warten der zweiten Klasse unterhalb der Schwelle liegt, und $8+12=20$, wenn alle von ihnen sind. Eine genauere Schätzung erfordert Informationen darüber, wie die Werte innerhalb der zweiten Klasse verteilt werden.

::grafico{assi=0 xmin=-1.5 xmax=22.5 ymin=-1.3 ymax=2.3 vettori="-0.5,0,21.8,0" poligoni="0,0.3 5,0.3 5,1.2 0,1.2;5,0.3 10,0.3 10,1.2 5,1.2;10,0.3 20,0.3 20,1.2 10,1.2" linee="0,0.12 0,-0.12;5,0.12 5,-0.12;10,0.12 10,-0.12;20,0.12 20,-0.12" segmenti="8,-0.1,8,1.75" etichette="-0.2,-0.55,0;4.8,-0.55,5;9.6,-0.55,10;19.6,-0.55,20;21.3,-0.6,t;2.2,0.65,8;6.0,0.65,12;14.8,0.65,5;7.3,2.0,soglia 8" titolo="Wartezeitklassen mit 8, 12 und 5 Beobachtungen. Die Schwelle von 8 Minuten liegt in der Klasse $[5,10)$. Ihre 12 Wartezeiten können daher auf beiden Seiten liegen."}
:::

:::osservazione
Der Mittelpunkt stellt alle Beobachtungen der Klasse mit einem einzigen Wert dar. Zum Beispiel, zuweisen $7{,}5\,\mathrm{min}$ die zwölf Erwartungen der Klasse $[5,10)$ Die Berechnung des Durchschnitts wird in dem Kapitel über die beschreibenden Indizes dargestellt. Der tatsächliche Durchschnitt der zwölf Erwartungen kann von $7{,}5\,\mathrm{min}$ abweichen, wenn sich die Erwartungen auf eines der beiden Extreme konzentrieren. Eine offene Klasse wie $[20,+\infty)$ hat keinen endlichen rechten Endpunkt, so dass ihr Mittelpunkt nicht bestimmt wird.
:::

## Diagramme und Häufigkeitsdichte

:::definizione{#istogramma titolo="Histogramm mit relativer Häufigkeitsdichte"}
Wenn die Klassen unterschiedliche Breiten haben, kann eine breite Klasse mehr Beobachtungen enthalten, einfach weil sie mehr Werte abdeckt. Um die Klassen korrekt zu vergleichen, wird in einem Histogramm der Anteil einer Klasse aus dem Bereich ihres Rechtecks gelesen.

Ein **Histogramm** steht für jede Klasse eines quantitativen Zeichens mit einem Rechteck, das den Klassenbereich bildet. In einem relativen Häufigkeitsdichte-Histogramm ist der Bereich des Rechtecks die relative Häufigkeit $f_i$ der Klasse. Die Höhe $d_i$ ist also die relative Häufigkeit geteilt durch die Breite $h_i>0$, d.h. der Anteil der Beobachtungen pro Breiteneinheit, und wird die relative Häufigkeit **Densität** genannt:

$$
d_i=\frac{f_i}{h_i},\qquad d_i h_i=f_i.
$$

Wenn die Klassen alle Beobachtungen abdecken, summieren sich die Bereiche auf 1, da sie die Summe der relativen Häufigkeiten sind. Bei Minuten auf der horizontalen Achse wird die Höhe in relativer Häufigkeit pro Minute gemessen, d.h. in $\mathrm{min}^{-1}$. Wird stattdessen die absolute Häufigkeitdichte $\dfrac{n_i}{h_i}$ verwendet, gemessen in Beobachtungen pro Minute, summieren sich die Flächen auf $n$.
:::

:::esempio{titolo="Höchster Balken und häufigste Klasse"}
20 warten, 8 fallen in $[0,2)$ Minuten und 12 in $[2,8)$ Minuten. Die entsprechenden Häufigkeiten sind $\dfrac{8}{20}=0{,}40$ und $\dfrac{12}{20}=0{,}60$. Durch die Verteilung durch die Breiten, die $2$ und $6\,\mathrm{min}$ sind, erhalten Sie die Dichten $d_1=\dfrac{0{,}40}{2}=0{,}20\,\mathrm{min}^{-1}$ und $d_2=\dfrac{0{,}60}{6}=0{,}10\,\mathrm{min}^{-1}$. Das erste Rechteck ist größer, weil seine Wartezeiten pro Minute konzentrierter sind. Die zweite hat das Dreifache der Basis und eine größere Fläche, so dass ihre Klasse enthält mehr Beobachtungen.

::grafico{xmin=-0.99 xmax=8.99 ymin=-0.023 ymax=0.253 nomi="t,d_i" poligoni="0,0 2,0 2,0.2 0,0.2;2,0 8,0 8,0.1 2,0.1" linee="0,0.2 2,0.2 2,0 8,0 8,0.1 2,0.1" etichette="-0.78,0.19,0,20;-0.78,0.09,0,10;0.62,0.12,0,40;4.64,0.055,0,60" titolo="Relative Flächen der beiden Klassen"}
:::

:::attenzione
Bei Klassen unterschiedlicher Breiten geben Höhen proportional zu den Zählungen den breiten Klassen zu viel Fläche. Betrachten wir 30 Wartezeiten in den Klassen $[0,5)$, $[5,10)$ und $[10,20)$ Minuten, mit 8, 12 und 10 Beobachtungen. Wenn alle Höhen durch die Division der Zählung durch die gleiche Breite $5\,\mathrm{min}$, das letzte Rechteck hat Höhe $\dfrac{10}{5}=2$ Beobachtungen pro Minute und Fläche $2\cdot10=20$, das heißt, doppelt die 10 Beobachtungen enthält es. Die korrigierten absoluten Dichten werden durch Division jeder Zählung durch die Breite der Klasse, und sind $\dfrac{8}{5}=1{,}6$, $\dfrac{12}{5}=2{,}4$ und $\dfrac{10}{10}=1$ Beobachtungen pro Minute. Mit diesen Höhen entspricht jeder Bereich der Anzahl der Klasse, und die Flächen summieren sich auf $8+12+10=30$.

::grafico{assi=0 xmin=-2.6 xmax=22.8 ymin=-0.45 ymax=3.05 vettori="-0.6,0,22,0;-0.6,0,-0.6,2.85" poligoni="0,0 5,0 5,1.6 0,1.6;5,0 10,0 10,2.4 5,2.4;10,0 20,0 20,1 10,1" linee="0,1.6 5,1.6 5,0;5,2.4 10,2.4 10,0;10,1 20,1 20,0;-0.75,1 -0.45,1;-0.75,2 -0.45,2" segmenti="10,1,10,2;10,2,20,2;20,2,20,1" etichette="-1.9,0.95,1;-1.9,1.95,2;-0.4,2.95,densità;-0.2,-0.22,0;4.8,-0.22,5;9.6,-0.22,10;19.6,-0.22,20;21.4,-0.25,t;2.2,0.75,8;7.2,1.15,12;14.6,0.45,10;13.4,2.18,area 20" titolo="Korrekte absolute Häufigkeitsdichten der drei Klassen. Das gestrichelte Rechteck der Höhe $\dfrac{10}{5}$ hat die Fläche 20. Das entspricht nicht den 10 Beobachtungen der Klasse $[10,20)$."}
:::

:::osservazione
In einem **bar-Diagramm** sind die Rechtecke getrennt und die Höhe stellt die Anzahl oder den Anteil einer Kategorie dar; die Breite der Balken ist eine Designwahl. In einem Histogramm hingegen misst die Basis die Breite der Klasse auf der Werteachse. In einem **pie Chart** wird der Anteil $f_i$ durch einen Kreissektor mit Winkel $360^\circ f_i$ dargestellt; ein Sektor von $90^\circ$ entspricht beispielsweise einem Viertel der Gesamtsumme. In allen drei Graphen zeigt das Etikett der Achse oder der Legende an, ob Zählungen, Proportionen oder Dichten gelesen werden.
:::

:::esempio{titolo="Winkel in einem Kreisdiagramm"}
Die drei Kategorien A, B und C machen 13, 17 und 10 der 40 Beobachtungen aus. Die Winkel der Sektoren sind $360^\circ\cdot\dfrac{13}{40}=117^\circ$, $360^\circ\cdot\dfrac{17}{40}=153^\circ$ und $360^\circ\cdot\dfrac{10}{40}=90^\circ$. Ihre Summe beträgt $360^\circ$, weil die relativen Häufigkeiten 1 betragen. Die Kategorie C nimmt ein Viertel des Kreises ein, weil $\dfrac{10}{40}=\dfrac14$ davon betroffen sind. Das Verhältnis von zwei Winkeln entspricht dem Verhältnis der Zählungen, zum Beispiel $\dfrac{153}{117}=\dfrac{17}{13}$, so dass das Diagramm die Vergleiche zwischen Kategorien erhält.

::grafico{assi=0 uguale=1 xmin=-1.35 xmax=1.35 ymin=-1.25 ymax=1.25 curve="cos(t),sin(t),0,6.2832" poligoni="0,0 0,-1 0.174,-0.985 0.342,-0.940 0.500,-0.866 0.643,-0.766 0.766,-0.643 0.866,-0.500 0.940,-0.342 0.985,-0.174 1,0" linee="0,0 1,0;0,0 -0.454,0.891;0,0 0,-1" etichette="0.22,0.47,A 117°;-0.72,-0.13,B 153°;0.30,-0.40,C 90°" titolo="Kreissektoren mit den Winkeln $360^\circ\cdot\dfrac{n_i}{40}$ für die drei Ausprägungen"}
:::

## Kreuztabellen

:::definizione{#tabelle titolo="Gemeinsame, marginale und bedingte Häufigkeiten"}
Wenn auf jeder Einheit zwei Variablen aufgezeichnet werden, z.B. die Sitzung und das Ergebnis eines Tests, werden die Zählungen in einer Zwei-Wege-Tabelle gesammelt. Die Tabelle hat für jeden Wert der ersten Variable eine Zeile und für jeden Wert der zweiten Spalte eine Spalte. Die Zelle in Zeile $i$ und Spalte $j$ enthält $n_{ij}$, die Anzahl der Einheiten, die sowohl den Wert $i$ der ersten Variable als auch den Wert $j$ der zweiten haben.

Die Zeilen- und Spaltensummen werden **marginale Häufigkeiten** genannt, da sie in den Rändern der Tabelle geschrieben sind. Sie werden durch Summen entlang einer Reihe oder nach unten einer Spalte erhalten:

$$
n_{i\cdot}=\sum_j n_{ij},\qquad
n_{\cdot j}=\sum_i n_{ij}.
$$

Der Punkt anstelle eines Index bedeutet, dass er auf diesen Index addiert hat. Somit ist $n_{i\cdot}$ die Summe der Zeile $i$ und $n_{\cdot j}$ die Summe der Spalte $j$.

Drei relative Häufigkeiten werden aus derselben Zelle gewonnen, und sie unterscheiden sich in ihrem Nenner.

- Die **Häufigkeit** ist $\dfrac{n_{ij}}{n}$, d.h. der Anteil der Zelle an allen Einheiten.
- In Zeile $i$ ist die relative Häufigkeit der Spalte $j$ $\dfrac{n_{ij}}{n_{i\cdot}}$, definiert als $n_{i\cdot}>0$. Es wird die **bedingte Häufigkeit** der Spalte $j$ der Zeile $i$ genannt.
- In Spalte $j$ ist die relative Häufigkeit der Zeile $i$ $\dfrac{n_{ij}}{n_{\cdot j}}$, definiert als $n_{\cdot j}>0$. Es ist die bedingte Häufigkeit der Zeile $i$, die Spalte $j$ gegeben hat.

Die Wahl des Nenners gibt die Referenzgruppe an: alle Einheiten, nur die Einheiten in Zeile $i$ oder nur die Einheiten in Spalte $j$.
:::

:::esempio{titolo="Drei Fragen zur selben Zelle"}
Ein Kurs bietet eine Tagesschicht und einen Abend. Die Tabelle fasst die Testergebnisse von 80 Studierenden zusammen.

| Drehung | Geeignet | Nicht geeignet | Insgesamt |
| --- | ---: | ---: | ---: |
| Tageslicht | 30 | 20 | 50 |
| Abend | 21 | 9 | 30 |
| Insgesamt | 51 | 29 | 80 |

Der Anteil der abendlichen und zugelassenen Mitglieder an der Gesamtzahl ist die gemeinsame Häufigkeit $\dfrac{21}{80}=0{,}2625$. Der Anteil der Befähigten an den Abenden ist die klimatisierte Häufigkeit $\dfrac{21}{30}=0{,}70$. Unter den Anwesenden beträgt der Anteil der Abende $\dfrac{21}{51}=\dfrac7{17}\approx0{,}41$. Die drei Zähler stimmen überein, weil sie dieselbe Zelle zählen. Der Nenner ändert sich, weil die drei Fragen alle Schüler betreffen, die Abendsitzung nur und nur die, die vorbeigegangen sind.

Um den Anteil der Betreuer in den beiden Schichten zu vergleichen, teilt man ihn durch die Summe der beiden Zeilen, und man erhält $\dfrac{30}{50}=0{,}60$ für den Tag und $\dfrac{21}{30}=0{,}70$ für den Abend. Mehr Tagesschüler kamen vorbei als Abendschüler, 30 gegen 21, weil die Tagessitzung 50 Studenten gegen 30 hat. Die Zähler beantworten daher eine Frage über die Anzahl der Studenten, die bestanden haben, während der Vergleich der Proportionen berücksichtigt die Größe der Sitzungen.

::grafico{assi=0 xmin=-0.7 xmax=4.4 ymin=-16 ymax=112 vettori="0,0,4.1,0;0,0,0,108" poligoni="0.7,0 1.5,0 1.5,60 0.7,60;2.4,0 3.2,0 3.2,70 2.4,70" linee="0.7,60 0.7,100 1.5,100 1.5,60;2.4,70 2.4,100 3.2,100 3.2,70;-0.08,50 0.08,50;-0.08,100 0.08,100" etichette="-0.5,48,50;-0.6,98,100;0.1,108,quota (%);0.82,28,idonei 60;0.82,78,non 40;2.52,33,idonei 70;2.52,83,non 30;0.85,-8,Diurno;2.6,-8,Serale" titolo="Relative Häufigkeiten der Ergebnisse je Schicht. Als Nenner dient für jeden Balken seine Zeilensumme $\dfrac{n_{ij}}{n_{i\cdot}}$."}
:::

## Auswahl und fehlende Daten

:::definizione{#campionamento titolo="Zufallsauswahl, geschichtete Auswahl und Gelegenheitsstichprobe"}
Eine **einfache Zufallsstichprobe** Die meisten von ihnen $n$ wird durch Loszug gewonnen $n$ unterschiedliche Einheiten der Grundgesamtheit, so dass jede Gruppe von $n$ Die Einheit hat die gleiche Wahrscheinlichkeit, gewählt zu werden. So werden beispielsweise die 2000 Studierenden, die an einer Universität eingeschrieben sind, nummeriert und 100 Zahlen gezogen, ohne die bereits gezeichneten zurückzunehmen; eine solche Ziehung soll ohne Zurücklegen sein. Die Berechnung dieser Wahrscheinlichkeiten wird im Kapitel Wahrscheinlichkeit und Kombinatorik behandelt.

In **stratifizierter Stichprobe** wird die Population vor der Auswahl in Gruppen geteilt, die als Schichten bezeichnet werden, und die Einheiten werden innerhalb jeder Schicht gezeichnet. Wenn die Schichten die Schulen einer Universität sind, kann die Anzahl der Schüler, die aus jeder Schule gezogen werden, im Voraus festgelegt werden.

Wenn stattdessen die Befragten diejenigen sind, die vor einem Klassenzimmer vorbeigehen, hängt die Stichprobe davon ab, wer zu diesem Zeitpunkt an diesem Ort ist. Eine solche Probe wird aus Verfügbarkeit gesagt.

Die Häufigkeit, die auf den Antworten beruht, beschreibt die Gruppe, die geantwortet hat. Um die Häufigkeit der gesamten Grundgesamtheit zu schätzen, muss man wissen, wie die Einheiten ausgewählt wurden und welche von ihnen reagierten. Das Kapitel über die Stichprobenerhebung zeigt, wie bei der Zufallsauswahl die Genauigkeit einer Schätzung anhand einer Menge gemessen wird, die als Standardfehler bezeichnet wird.
:::

:::attenzione
Eine große Probe kann einen Teil der Grundgesamtheit gut beschreiben und einen anderen vernachlässigen. Um die Reisezeit aller Studierenden zu schätzen, beschreiben 800 Interviews außerhalb des Universitätswohnheims die Studenten, die an diesem Ort vorbeigehen. Kommuter-Studenten, die nicht häufig in diesem Gebiet, haben wenig Chance, interviewt zu werden. Wiederholen der Interviews an derselben Stelle erhöht die Anzahl der Interviews, lässt aber diesen Auswahlmechanismus unverändert.
:::

:::esempio{titolo="Rücklaufquote und Prozentsatz unter gültigen Antworten"}
120 Studenten sind eingeladen, 90 beantworten die Frage nach dem Transport. 27 von ihnen berichten, dass sie laufen. Die Antwortrate, d.h. der Anteil der Befragten, die geantwortet haben, beträgt $\dfrac{90}{120}=0{,}75$. Der Anteil derer, die zu Fuß gehen, zwischen den gültigen Antworten ist $\dfrac{27}{90}=0{,}30$. Der Anteil der Gäste, von denen man weiß, dass sie gehen, beträgt $\dfrac{27}{120}=0{,}225$.

Wenn die Menge der Zinsen der tatsächliche Anteil aller 120 lädt und nichts über die 30 bekannt ist, die nicht reagiert haben, kann eine Reihe gegeben werden. Die Mindestzahl ist 27, wenn alle 30 einige andere Transportmittel benutzen. Das Maximum ist $27+30=57$, wenn sie alle gehen. Die extremen Quoten sind daher $\dfrac{27}{120}=0{,}225$ und $\dfrac{57}{120}=0{,}475$. Der tatsächliche Anteil der 120 Gäste liegt daher zwischen $0{,}225$ und $0{,}475$, was auch immer die 30 Studenten, die nicht geantwortet haben, verwenden.

::grafico{assi=0 xmin=-4 xmax=124 ymin=-0.32 ymax=1.32 uguale=1 poligoni="0,0 27,0 27,1 0,1" linee="0,0 120,0 120,1 0,1 0,0;27,0 27,1;90,0 90,1" etichette="4,0.46,27 a piedi;49,0.46,63 altri mezzi;95,0.60,30 senza;96.2,0.32,risposta" titolo="Von 120 Eingeladenen haben 90 geantwortet und 30 fehlen. Der tatsächliche Anteil der Fußgänger hängt von den fehlenden Antworten ab."}
:::
