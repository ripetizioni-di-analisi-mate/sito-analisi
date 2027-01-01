---
titolo: "Biegelinie und Balkenverschiebungen"
sommario: "Bestimmung von Biegelinie, Verdrehungen und Durchbiegungen aus dem Momentenverlauf, auch bei abschnittsweise veränderlichen Lasten und variabler Steifigkeit."
---

## Geometrie der Biegelinie

:::definizione{#modello-eulero-bernoulli titolo="Euler–Bernoulli-Balken"}
Ein ursprünglich gerader Balken biegt sich, wenn sich die Längsfasern auf einer Seite dehnen und auf der gegenüberliegenden Seite verkürzen. Im **Euler-Bernoulli-Modell** bleiben ebene Querschnitte eben und senkrecht zur verformten Balkenachse. Diese Annahme beschreibt das Biegeverhalten schlanker Balken bei kleinen Verformungen. Aus dem Verlauf der verformten Achse lässt sich damit der Drehwinkel jedes Querschnitts bestimmen. Bei gedrungenen Balken oder bei einem erheblichen Anteil der Schubverformung an der Verschiebung kann dieser Winkel vom Neigungswinkel der Tangente an die Biegelinie abweichen.

Nehmen Sie die $x$ Achse nach rechts und lassen $v(x)$ Querverlagerung, positiv nach unten bezeichnen. Die globale $y$ Achse weist noch immer nach oben, so dass die Koordinaten der elastischen Kurve $y(x)=-v(x)$ betragen. Bei kleinen Hängen ist die Querschnittsdrehung, positiv gegen den Uhrzeigersinn, $\varphi(x)=-v'(x)$. Wenn $v$ zum Beispiel nach rechts steigt, ist die Tangente nach unten und $\varphi$ negativ. Die Schräglage ist dimensionslos und die entsprechenden kleinen Winkel werden in Radianten gemessen.

::struttura{nodi="A,0,0;B,6,0" aste="A-B" tratteggi="0,0 1,0 2,-0.1 3,-0.3 4,-0.62 5,-1.02 6,-1.48" frecce="4,0,4,-0.62,v;3.3,-0.38,4.75,-0.87,tangente" titolo="Nach unten positive Verschiebung und im Uhrzeigersinn geneigte Tangente"}

Die **Deflektion** ist die vertikale Verschiebung eines bestimmten Querschnitts. Es ist daher notwendig, den Abschnitt beim Vergleich der Werte bei Mittelspannung, unter der Last oder an der Spitze zu identifizieren. Die Position der maximalen Durchbiegung hängt von den Stützen und der Belastung ab. Bei asymmetrischer Belastung kann der unterste Teil eines Balkens sowohl von der Feldmitte als auch vom Lastpunkt weit entfernt liegen.
:::

:::esempio{titolo="Von der Höhenmessung zur Verdrehung"}
Zwei entfernte Abschnitte $0{,}5\,\mathrm m$ haben Durchbiegungen von $2\,\mathrm{mm}$ und $3\,\mathrm{mm}$. Zwischen den beiden Abschnitten ist die mittlere Steigung der Funktion $v$ $\dfrac{0{,}001}{0{,}5}=0{,}002$ gültig. Die durchschnittliche damit verbundene Rotation beträgt etwa $-0{,}002\,\mathrm{rad}$. Dies ist eine lokale Schätzung der Rotation, wenn der Abstand zwischen den Abschnitten im Vergleich zu der Längenskala, auf der die Krümmung variiert, gering ist. Das Modell geht davon aus, dass der Messpunkt der Balkenachse folgt. Eine Bettverstellung in der Nähe einer Verbindung kann den Abbau der Halterung oder die lokale Verformung der Verbindung einschließen. Es muss dann von der Durchbiegung durch ausschließliche Biegen des Stabes unterschieden werden.
:::

:::esempio{titolo="Vom realen Balken zur Biegelinie"}
Die Achse jedes Längsträgers liefert die Bezugslinie für das Modell. Die elastische Kurve beschreibt die vertikale Verschiebung dieser Achse. Die Formfindung erfordert die Verteilung des Biegemoments und die Verschiebungsbedingungen an den Stützen.

<figure class="grafico foto-tecnica"><img src="/immagini/scienza-delle-costruzioni/travi-da-sotto.webp" alt="Vista laterale degli elementi metallici sotto l’impalcato di un ponte" width="1280" height="720" loading="lazy" decoding="async"><figcaption>Dalla trave reale alla linea elastica. Foto ridimensionata di <a href="https://commons.wikimedia.org/wiki/File:Steel_Bridge_Inspection_-_Going_underneath_the_bridge_to_take_a_look.jpg">Oregon Department of Transportation</a>, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.</figcaption></figure>
:::

## Krümmung, Moment und Steifigkeit

::::teorema{#linea-elastica titolo="Differenzialgleichung der Biegelinie"}
$E$ sei Elastizitätsmodul und $I$ das Flächenträgheitsmoment um die Biegeachse. Für einen linear elastischen Euler-Bernoulli-Balken mit kleinen Neigungen und Biegen in einer Hauptebene,
$$
EI(x)v''(x)=-M(x).
$$
Das Produkt $EI$ ist die **flexuelle Steifigkeit**. Bei gleicher Zeit hat ein Querschnitt mit größerer Steifigkeit eine kleinere Modulkrümmung. Positives Moment setzt die unteren Fasern unter Zug und die oberen Fasern unter Druck. Mit dieser Konvention dreht sich die Tangente zur elastischen Kurve gegen den Uhrzeigersinn und $v''<0$.

:::dimostrazione
Betrachten Sie eine Faser im Abstand $y$ von der neutralen Achse. Wenn die geometrische Krümmung $\kappa$ positiv ist, verkürzt sich eine Faser mit $y>0$. Querschnittskinematik ergibt daher $\varepsilon_x=-y\kappa$. Hookes Gesetz gibt $\sigma_x=-Ey\kappa$. Mit dem angenommenen Zeichen-Übereinkommen ist der positive Moment $-\int_A y\sigma_x\,\mathrm dA$, also $M=E\kappa\int_A y^2\,\mathrm dA=EI\kappa$. Da die Koordinaten der abgelenkten Achse $-v$ sind, beträgt ihre geometrische Krümmung $-v''$ erster Ordnung. Es folgt $EI v''=-M$.
:::

::struttura{nodi="A,0,0;B,6,0" aste="A-B" tratteggi="0,0 1,-0.37 2,-0.60 3,-0.68 4,-0.60 5,-0.37 6,0" etichette="3,-1.12,M positivo;3,0.35,asse iniziale" titolo="Bei positivem Biegemoment ist die tatsächliche Biegelinie nach oben offen"}

In Maßen wird $M$ in $\mathrm{kN\,m}$ und $EI$ in $\mathrm{kN\,m^2}$ gemessen. Das Verhältnis hat die Abmessungen der inversen Länge. Die Integration einmal gibt eine Änderung in der Steigung, und die Integration zweimal gibt eine Verschiebung.
::::

:::osservazione{titolo="Verschwindendes Moment und geradlinige Biegelinie"}
Wenn das Biegemoment identisch Null über ein Intervall und $EI>0$ ist, dann $v''=0$ über dieses Intervall. Die abgelenkte Achse ist ein gerades Segment, das geneigt oder verschoben werden kann. Zum Beispiel, im entladenen Teil eines Freischwingers über die letzte Punktlast hinaus, schwankt die Durchbiegung weiter, wenn die Steigung, in der die beiden Segmente aufeinandertreffen, ungleich Null ist. Wenn $M$ an einem isolierten Punkt verschwindet, verschwindet die Krümmung dort. Die elastische Kurve hat einen Wendepunkt, wenn $M$ das Zeichen über diesen Punkt wechselt.
:::

:::esempio{titolo="Vorzeichen der Krümmung ohne Integration bestimmen"}
Ein Träger, der sich in der Mitte der Spannweite aufrecht hält, ist senkrecht nach unten zu schwingen. Das Moment ist in jedem Innenbereich positiv, so dass der Graph der Durchbiegungsfunktion $v$ konkav nach unten ist. Die physikalische Höhe ist $-v$, so dass der abgelenkte Balken selbst konkav nach oben ist. Für einen Ausleger mit einer Abwärtsspitze ist das interne Biegemoment negativ und $v''$ positiv. Die Steigung beginnt bei Null am festen Ende und steigt entlang des Auslegers. Diese Schlussfolgerungen folgen aus dem Momentenverlauf und den Support-Bedingungen, bevor Integrationskonstanten ausgewertet werden.
:::

## Bedingungen an Lagern und Enden

:::definizione{#condizioni-vincolari titolo="Randbedingungen"}
Die Lagerbedingungen geben die Verschiebungen an, denen der Balken ausgesetzt werden kann. Ein **fester Kasten** blockiert die Bewegung und die Drehung, so dass er $v=0$ und $v'=0$ aufdrängt. Eine einfache feste Halterung blockiert die vertikale Verschiebung und ermöglicht die Drehung. Wenn diese Auflager an einem Balkenende ohne angewendetes Paar ist, dann $M=0$ auch hält. Bei einer Zwischenstütze kann ein Balken, der ununterbrochen über der Stütze weitergeht, Moment übertragen. An einem freien Ende ohne konzentrierte Kräfte oder Paare, $M=0$ und $T=0$. Werden am Ende Lasten aufgebracht, so folgen die Werte von $M$ und $T$ unmittelbar im Inneren des Balkens aus dem Gleichgewicht des Endsegments.

::struttura{nodi="A,0,0;B,4,0" aste="A-B" vincoli="A,incastro,180" forze="B,0,-0.87,P" quote="A,B,L" titolo="Die Einspannung legt Verschiebung und Verdrehung fest, die Endlast die Querkraft am Ende"}

Ab einem bekannten $M(x)$ benötigt die Gleichung $EI v''=-M$ zwei Integrationskonstanten pro Segment. Die kinematischen und die passenden Bedingungen bestimmen diese Konstanten. Ausgehend von der Last gibt stattdessen eine Gleichung der vierten Ordnung an, so dass ein einsegmentierter Balken insgesamt vier Randbedingungen erfordert. Die vorgeschriebenen Werte von $M$ und $T$ geben dann auch die Gleichungen für die Konstanten ein. Für einen Freischwinger ohne konzentrierte Spitzenbelastung werden bei $A$ und bei $B$ zwei Bedingungen auferlegt. Für einen Balken einfach an beiden Enden ohne angewendete Endpaare unterstützt, setzen $v=0$ und $M=0$ an jedes Auflagers.
:::

:::esempio{titolo="Auflager mit vorgegebener Höhe"}
Wenn sich eine Stütze um $\delta_B>0$ nach unten legt, wird ihr Zustand $v(B)=\delta_B$. Für einen unbelasteten, einfach gestützten Balken, dessen linke Stütze stationär bleibt, kann ein lineares Feld $v(x)=\dfrac{\delta_B x}{L}$ die Rückhalteeinrichtungen erfüllen. Die zweite Ableitung verschwindet, so dass der Balken sich bewegt, ohne einen Biegemoment zu entwickeln. Bei einem statisch unbestimmten Balken können die Verschiebungsbedingungen eine starre Bewegung des Körpers verhindern. Allein die Regelung kann dann Reaktionen und innere Kräfte auslösen.
:::

:::attenzione{titolo="Unterschiedliche Bedingungen an Zwischenauflager und Gelenk"}
Ein kontinuierlicher Balken, der über eine Zwischenrolle geht, kann einen Durchbiegung nichts in diesem Querschnitt und einen anderen Moment als null haben. Die Rolle verhindert vertikale Verschiebung, während das kontinuierliche Material Moment von einem Segment zum nächsten überträgt. Ein inneres Gelenk hingegen kann nicht Null-Auslenkung haben, wenn es keine externe Stütze am Gelenk gibt. Die beiden Segmente haben dann die gleiche Höhe am Gelenk, können aber unterschiedliche Steigungen haben. Bei einem Mehrspannbalken bestimmt die Art der Verbindung zwischen Segmenten, ob ein Nullbiegemoment oder eine kontinuierliche Steigung auferlegen soll.
:::

## Stetigkeit, Gelenke und Sprünge

:::osservazione{#continuita titolo="Übergang zwischen zwei Abschnitten"}
Wo sich der Moment oder das Steifigkeitsgesetz ändert, definieren Sie $v_1$ für das linke Segment und $v_2$ für das rechte. Gehört Abschnitt $x=a$ zu einem kontinuierlichen Balken, so müssen Verschiebung und Rotation jeweils einen einzigen Wert haben. Impose sowohl $v_1(a)=v_2(a)$ als auch $v'_1(a)=v'_2(a)$. Die Krümmung kann jedoch springen. Insbesondere wenn $EI$ sich ändert, während der Moment kontinuierlich und nicht Null bleibt, ändert sich das Verhältnis $-\dfrac{M}{EI}$. Die Kontinuität gilt für die Tangente, während eine Änderung der Krümmung die Geschwindigkeit beeinflusst, mit der die Tangente sich dreht.

::struttura{nodi="A,0,0;C,3,0;B,6,0" aste="A-C;C-B" vincoli="A,incastro,180" etichette="1.35,0.35,EI_1;4.6,0.35,EI_2" forze="B,0,-0.9,P" quote="A,C,a;C,B,b" titolo="Bei einem Querschnittswechsel bleiben Verschiebung und Neigung stetig"}

Bei einem **inneren Gelenk** teilen sich die beiden Segmente die Verschiebung ihres gemeinsamen Punktes. Das Biegemoment verschwindet auf beiden Seiten des Gelenks, wenn kein Segment dort ein angewendetes Paar hat. Die beiden Abhänge können sich unterscheiden, da das Gelenk eine relative Rotation ermöglicht. Gleichmäßige Steigungen würden eine Bedingung hinzufügen, die einer starren Verbindung entspricht. Die Bedingungen müssen auf der tatsächlichen Struktur, weil das Gelenk ändert die Anzahl der unabhängigen Verschiebungen gezählt werden.
:::

::::teorema{#salti titolo="Sprünge infolge einer Kraft oder eines Moments"}
$[f]_a=f(a^+)-f(a^-)$ soll den Sprung von links nach rechts bezeichnen. Bei einem kontinuierlichen Balken erzeugt eine Abwärtspunktkraft $P$ $[T]_a=-P$. Ein konzentriertes Paar $\mathcal M$ Anti-Uhr-Produktion $[M]_a=-\mathcal M$. Wenn $EI$ über den Abschnitt konstant ist, folgt daraus, dass
$$
[EI v''']_a=P,\qquad [EI v'']_a=\mathcal M.
$$
Die konzentrierte Kraft erzeugt dann einen Sprung in die Krümmungsableitung, wenn $EI$ konstant ist. Das Paar produziert einen Krümmungsprung. Für einen intakten Balken bleiben $v$ und $v'$ in beiden Fällen kontinuierlich.

::struttura{nodi="A,0,0;C,2,0;B,5,0" aste="A-B" vincoli="A,cerniera;B,carrello" forze="C,0,-1.03,P" coppie="C,1,M_c" quote="A,C,a;C,B,b" titolo="Einzelkraft und Einzelmoment in einem inneren Querschnitt"}

:::dimostrazione
Man schneidet einen Abschnitt um den betrachteten Querschnitt frei und stellt das vertikale Kräftegleichgewicht auf. Geht die Länge des Abschnitts gegen null, so geht auch die Resultierende einer beschränkten Streckenlast gegen null. Es bleiben die Einzelkraft und die Querkräfte an den beiden Schnittufern. Mit der gewählten Vorzeichenkonvention für $T$ folgt $T(a^-)-T(a^+)-P=0$. In die Momentengleichung gehen beide Schnittmomente, das aufgebrachte Kräftepaar und die zu den Hebelarmen der Kräfte proportionalen Terme ein. Die Hebelarme gehen gegen null, sodass im Grenzwert $M(a^+)-M(a^-)+\mathcal M=0$ gilt. Mit $EI v''=-M$ und $(EI v'')'=-T$ erhält man die beiden Formeln für die Biegelinie.
:::
::::

:::esempio{titolo="Was bleibt bei einer Laständerung stetig?"}
Betrachten Sie eine einheitliche Last, die nur auf den linken Teil des Balkens, bis zu Abschnitt $x=a$. Die Lastintensität $q$ springt bei $a$. Über einen willkürlich kurzen Intervall um $a$ ist das Lastresultat proportional zur Intervalllänge. Seine Grenze ist Null, so dass es keinen Sprung in der Querkraft verursacht. Das Moment ist auch kontinuierlich, weil kein konzentriertes Paar dort wirkt. Die ersten drei Ableitungen von $v$ und $v$ werden daher mit konstanter Steifigkeit zusammengefasst. Es ist die vierte Ableitung, die den Wert ändert. Wenn auch eine Punktkraft dort wirkt, bleibt ihr Beitrag im Limit und das dritte Ableitung hat den entsprechenden Sprung.
:::

## Von der Lastintensität zur Biegelinie

::::teorema{#carichi-distribuiti titolo="Gleichung vierter Ordnung"}
Bei Segmenten ohne konzentrierte Belastung ergibt das Gleichgewicht $M'=T$ und $T'=-q$, wobei $q>0$ positiv nach unten fallen. $M=-EI v''$ erhält man
$$
\bigl(EI(x)v''(x)\bigr)''=q(x).
$$
Für konstante Steifigkeit wird die Gleichung $EI\,v^{(4)}=q$. Wenn die Steifigkeit kontinuierlich variiert, wirken die Ableitungen auf das gesamte Produkt. Wenn $M$ direkt aus dem Gleichgewicht verfügbar ist, spart ab $v''=-\dfrac{M}{EI}$ oft Integrationsschritte.

::struttura{nodi="A,0,0;B,5,0" aste="A-B" vincoli="A,incastro,180" carichi="A,B,0,1.06,q_B" quote="A,B,L" titolo="Zum freien Ende des Kragträgers hin zunehmende Dreieckslast"}

:::dimostrazione
Die Ableitung von $-EI v''$ entspricht der Querkraft. Noch immer kommen Sie $-(EI v'')''=T'$. Die zweite Gleichgewichtsgleichung ergibt $T'=-q$, also stornieren die beiden Minuszeichen. Eine Bewerberfunktion erfüllt das Problem, wenn sie die Gleichung im Querschnitt, die Bindungen und die möglichen Bedingungen des Übergangs überprüft.
:::
::::

:::esempio{titolo="Dreieckslast und Polynomgrad"}
Für einen durch $q(x)=kx$ belasteten Ausleger konstanter Steifigkeit beträgt die Gleichung $v^{(4)}(x)=\dfrac{kx}{EI}$. Viermal integriert, ergibt ein Fünft-Grad-Begriff $\dfrac{kx^5}{120EI}$. Die vier Konstanten folgen aus $v(0)=v'(0)=0$ und, in Abwesenheit von konzentrierten Spitzenlasten, $v''(L)=v'''(L)=0$. Die Anwendung der Querkraft Zustand gibt zuerst $EI v'''(x)=\dfrac{kx^2}{2}-\dfrac{kL^2}{2}$. Der Moment Zustand gibt dann $EI v''(x)=\dfrac{kx^3}{6}-\dfrac{kL^2x}{2}+\dfrac{kL^3}{3}$. Zwei Integrationen mit den Bedingungen bei $A$ geben $v(L)=\dfrac{11kL^5}{120EI}$. Da die Lastintensität an der Spitze $q_B=kL$ beträgt, ist die Durchbiegung proportional zu $\dfrac{q_BL^4}{EI}$.
:::

:::osservazione{titolo="Konstanten mit unterschiedlichen Dimensionen"}
Wenn $EI\,v(x)$ als Polynom in $x$ geschrieben wird, hat jeder Koeffizient Einheiten, die von der Leistung abhängen, die er vervielfacht. Der konstante Term hat zum Beispiel Einheiten von $\mathrm{kN\,m^3}$, während der Koeffizient von $x$ Einheiten von $\mathrm{kN\,m^2}$ hat. Die gleiche dimensionale Unterscheidung gilt für das System der Grenzgleichungen. Eine Gleichung, die auf die Durchbiegung gesetzt wird, vergleicht die Terme der Größe einer Verschiebung. Eine Gleichung, die auf die Steigung gesetzt wird, vergleicht die Größen im Dimensionsumfang. Bevor Sie Zahlen ersetzen, wählen Sie konsequent, ob Sie jeden Ausdruck durch $EI$ teilen oder auf der linken Seite halten. Dadurch können die Abmessungen jedes Terms im Stammfunktion überprüft werden.
:::

## Vier häufige Anordnungen

::::teorema{#frecce-notevoli titolo="Durchbiegungen von Balken konstanter Steifigkeit"}
Die folgenden Auslenkungen gelten für prismatische Balken der Spannweite $L$ mit konstanter Steifigkeit $EI$ und nach unten. Positive Werte bezeichnen eine Abwärtsverlagerung.

- Ausleger mit einer Spitzenkraft $P$. An der Spitze, $v=\dfrac{PL^3}{3EI}$ und $v'=\dfrac{PL^2}{2EI}$.
- Ausleger mit einer gleichmäßig verteilten Last $q$ über die gesamte Spannweite. An der Spitze, $v=\dfrac{qL^4}{8EI}$ und $v'=\dfrac{qL^3}{6EI}$.
- Einfach gelagerter Balken mit einer Kraft $P$ bei Feldmitte. Mitte $v=\dfrac{PL^3}{48EI}$.
- Einfach gelagerter Balken mit einer gleichmäßig verteilten Last $q$ über die gesamte Spannweite. Mitte $v=\dfrac{5qL^4}{384EI}$.

::struttura{nodi="A,0,0;C,2.5,0;B,5,0" aste="A-B" vincoli="A,cerniera;B,carrello" forze="C,0,-0.92,P" quote="A,C,metà luce;C,B,metà luce" titolo="Mittige Kraft und Lagerung ergeben eine symmetrische Biegelinie"}

:::dimostrazione
Für einen Ausleger mit der Spitze Kraft, nehmen Sie einen Schnitt in der Entfernung $x$ vom festen Ende. Das Gleichgewicht des Endsegments ergibt $M=-P(L-x)$. Die Integration der Krümmung mit Nullneigung und Verschiebung am festen Ende ergibt
$$
\begin{aligned}
EI\,v'(x)&=P\left(Lx-\frac{x^2}{2}\right),\\[6pt]
EI\,v(x)&=P\left(\frac{Lx^2}{2}-\frac{x^3}{6}\right).
\end{aligned}
$$
Die Substitution $x=L$ gibt die beiden angegebenen Werte an. Für einen einfach gestützten Balken mit zentraler Punktkraft, $M=\dfrac{Px}{2}$ auf der linken Halbspannweite. Integrieren Sie mit $v(0)=0$ und $v'\left(\dfrac L2\right)=0$. Für eine gleichmäßig verteilte Last, folgen Sie dem gleichen Verfahren mit der quadratischen Moment-Funktion. Für den Ausleger ist dies $M=-\dfrac{q(L-x)^2}{2}$, für den einfach gelagerten Balken $M=\dfrac{qx(L-x)}{2}$.
:::
::::

:::osservazione{titolo="Einfluss der Spannweite und Einheiten"}
Die Verdoppelung der Spannweite während der Haltekraft und Steifigkeit konstant erhöht Punkt-Last-Auslenkungen um den Faktor acht für beide Balkenkonfigurationen aufgeführt. Bei einer festen gleichmäßig verteilten Lastintensität $q$ beträgt der Faktor sechzehn. Der Unterschied entsteht, weil die Gesamtbelastung auch im zweiten Fall steigt. Mit Kräften in $\mathrm{kN}$, Längen in $\mathrm m$ und Steifigkeit in $\mathrm{kN\,m^2}$, ergibt sich ein Meter. Multiplizieren Sie die Verschiebung um tausend Millimeter. Die Umwandlung am Ende hält die Spannkraften mit den Einheiten von $EI$ im Einklang.
:::

:::esempio{titolo="Vergleich bei gleicher Lastresultierenden"}
Für einen einfach gestützten Balken können eine zentrale Kraft und eine einheitliche Last die gleiche Folge haben wie $P$. In diesem Fall $q=\dfrac PL$. Das Verhältnis der Mittelspan-Auslenkung unter der gleichmäßig verteilten Last zu dem unter der Punktkraft ist $\dfrac{5\cdot48}{384}=\dfrac58$. Das Momentenverlauf erklärt den Unterschied. Die verteilte Last hat die gleiche Gesamtwirkungslinie, aber ein Schnitt im Inneren des Balkens isoliert nur einen Teil dieser Last. Das Moment am Schnitt unterscheidet sich daher von dem Moment durch eine Punktkraft. Dies erklärt, warum eine Last bei der Berechnung der Lagerreaktionen durch ihr Ergebnis ersetzt werden kann, während die Durchbiegung das Momentenverlauf der tatsächlichen Belastung erfordert.
:::

## Veränderliche Biegesteifigkeit

::::teorema{#rigidezza-variabile titolo="Integration bei veränderlicher Steifigkeit"}
Wenn $EI(x)>0$ und der Moment bekannt ist, ist die Krümmung der ersten Ordnung $-\dfrac{M(x)}{EI(x)}$. Die Integration aus einem Abschnitt $a$ mit bekannter Verschiebung und Steigung ergibt
$$
\begin{aligned}
v'(x)&=v'(a)-\int_a^x\frac{M(s)}{EI(s)}\,\mathrm ds,\\[6pt]
v(x)&=v(a)+(x-a)v'(a)-\int_a^x(x-s)\frac{M(s)}{EI(s)}\,\mathrm ds.
\end{aligned}
$$
Die Variable $s$ identifiziert den Abschnitt, an dem die Krümmung ausgewertet wird. Der Faktor $x-s$ ist der Abstand von diesem Abschnitt zu dem Punkt, an dem die Durchbiegung gesucht wird. In einem Freischwinger wirkt sich eine gegebene lokale Neigungsänderung stärker auf die Kippumlenkung aus, wenn sie näher am festen Ende auftritt.

::struttura{nodi="A,0,0;C,2.2,0;B,5.4,0" poligoni="0,-0.17 2.2,-0.17 2.2,0.17 0,0.17;2.2,-0.09 5.4,-0.09 5.4,0.09 2.2,0.09" vincoli="A,incastro,180" forze="B,0,-0.9,P" etichette="1.0,0.35,EI_1;3.45,0.35,EI_2" quote="A,C,a;C,B,b" titolo="Kragträger mit zwei unterschiedlichen Steifigkeiten und Kraft am freien Ende"}

:::dimostrazione
Die erste Gleichheit integriert $v''=-\dfrac{M}{EI}$ mit dem Anfangswert $v'(a)$. Die Unterscheidung der zweiten Gleichheit stellt die erste wieder her, da der obere Grenzbeitrag den Faktor $x-x=0$ enthält. $x=a$ zu ersetzen, ergibt $v(a)$. Die gleiche Prüfung gilt für endlich viele Stufenänderungen in der Steifigkeit, wenn die Integration auf jedem Segment getrennt durchgeführt wird.
:::
::::

:::esempio{titolo="Unterschiedliche Beiträge zweier Abschnitte"}
Für einen Ausleger der Länge $4\,\mathrm m$ mit $P=12\,\mathrm{kN}$ an der Spitze ist die Durchbiegung $P\int_0^4\dfrac{(4-s)^2}{EI(s)}\,\mathrm ds$. Mit $EI_1=12\,000\,\mathrm{kN\,m^2}$ zwischen $0$ und $2\,\mathrm m$ und $EI_2=6\,000\,\mathrm{kN\,m^2}$ zwischen $2$ und $4\,\mathrm m$ ergibt allein die Integration der Zähler $\dfrac{56}3$ bzw. $\dfrac83$ im Jahr $\mathrm{m^3}$. Das steifere Segment leistet deshalb den größeren Beitrag, weil es näher am festen Ende ist. Die beiden Beiträge ergeben eine Durchbiegung von $24\,\mathrm{mm}$.
:::

:::esempio{titolo="Verschiebung des starren Abschnitts zur Einspannung"}
Zwei Kandiläser haben die gleiche Spannweite, die gleiche Spitzenkraft und zwei gleich lange Segmente. Das steifere Segment liegt in der Nähe des festen Endes in einem Balken und in der Nähe der Spitze in der anderen. Die Momentenverläufe sind identisch, weil beide Strukturen statisch bestimmt sind. Im Tip-Auslenkung-Integral ist der Gewichtungsfaktor proportional zu $(L-s)^2$ und sinkt in Richtung Spitze. Die Platzierung des größeren Wertes von $EI$, wo das Gewicht größer ist, führt zu einer größeren Reduktion des Integrals. Diese Schlussfolgerung gilt für die zu prüfende Spitzenlast. Bei anderen Strukturen oder anderen Messorten beeinflusst eine lokale Steifigkeitsänderung die Verschiebung unterschiedlich.
:::

## Überlagerung, Symmetrie und Lage des Maximums

:::esempio{#sovrapposizione titolo="Überlagerung von Mittelkraft und Gleichlast"}
Im linearen elastischen Bereich bleiben die Bezugsgeometrie, Steifigkeit und Stützen fixiert. Die Durchbiegungsgleichungen und ihre homogenen Randbedingungen können überlagert werden. Somit für einen einfach gestützten Balken mit einer Mittelspannung $P$ und einer gleichmäßigen Abwärtslast $q$,
$$
v\left(\frac L2\right)=\frac{PL^3}{48EI}+\frac{5qL^4}{384EI}.
$$
Geometrie, Steifigkeit, Stützen und Lasten sind symmetrisch, also $v(x)=v(L-x)$. Die Differenzierung bei Feldmitte ergibt $v'\left(\dfrac L2\right)=-v'\left(\dfrac L2\right)$, und die Steigung verschwindet. Für einen zentral beladenen Balken mit unterschiedlichen Rigiditäten in seinen beiden Hälften erfordert die Symmetrie eine weitere Überprüfung. Die Reaktionen können immer noch gleich sein, weil sie aus dem Gleichgewicht folgen, während die abgelenkte Form asymmetrisch sein kann.

::struttura{nodi="A,0,0;C,3,0;B,6,0" aste="A-B" vincoli="A,cerniera;B,carrello" carichi="A,B,0.58,0.58,q" forze="C,0,-1.12,P" quote="A,C,metà luce;C,B,metà luce" titolo="Zwei symmetrische Lasten auf demselben einfach gelagerten Balken"}

Für eine vorgeschriebene Stützenbesiedlung kann die Lösung für die Lasten auf stationären Stützen allein zur Lösung für die Besiedlung hinzugefügt werden. Die erste Lösung hat Null-Stützenverlagerungen, und die zweite hat die vorgeschriebene Stützenverlagerung. Ihre Summe entspricht somit dem tatsächlichen Verschiebungszustand. Die Grenzbedingungen müssen zusammen mit den aufgebrachten Lasten überlagert werden. Wenn ein Auflager die Position zwischen zwei Modellen ändert, können ihre Lösungen im Allgemeinen nicht hinzugefügt werden, um eine einzelne Supportkonfiguration zu lösen.
:::

:::osservazione{titolo="Bestimmung des tiefsten Querschnitts"}
Auf jedem glatten Intervall, lösen $v'(x)=0$ für innen stationäre Punkte. Vergleichen Sie die resultierenden Verschiebungen mit denen an den Enden und an Segmentschnittstellen, einschließlich aller Gelenke. Da $v$ positiv nach unten ist, gibt der größte Wert den niedrigsten Abschnitt an. Für die größte absolute Verschiebung müssen auch nach oben verschoben werden. Für einen kontinuierlichen Balken mit positivem Moment im gesamten Innenraum, $v''<0$. Die Steigung nimmt ab, so dass es höchstens eine innere Null haben kann. Ein angewendetes Paar oder eine Änderung im Zeichen des Moments kann dieses Verhalten verändern, so dass Extrema aus der Durchbiegungsfunktion für die tatsächliche Belastung gefunden werden muss.

::grafico{curve="t,t*(4-t)*(16+4*t-t^2)/96,0,4" xmin=-0.4 xmax=4.4 ymin=-0.15 ymax=1.05 nomi="x,v" punti="0,0,pieno,A;2,0.833333,pieno,C;4,0,pieno,B" legenda="\text{symmetrische Biegelinie im Maßstab}" titolo="Biegelinie mit verschwindender Durchbiegung an den Lagern und horizontaler Tangente in Feldmitte"}
:::
