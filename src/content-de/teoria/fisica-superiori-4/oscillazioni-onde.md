---
titolo: "Schwingungen und mechanische Wellen"
sommario: "Harmonische Bewegung, Federschwinger, Pendel, Wellenausbreitung, Überlagerung und stehende Wellen auf einer Saite."
---

## Periodendauer, Frequenz und Phase

:::definizione{#periodo-frequenza titolo="Kenngrößen einer Schwingung"}
Eine Bewegung ist **periodisch**, wenn sie sich in regelmäßigen Zeitabständen wiederholt. Die **Periodendauer** $T$ ist die kürzeste Zeit, nach der der Ablauf von vorn beginnt. Ein Körper, der sich auf einer Geraden bewegt, kann dieselbe Position während einer Periode zweimal durchlaufen. Eine Periode ist erst abgeschlossen, wenn sowohl die Position als auch die Geschwindigkeit wieder ihre Anfangswerte haben. Durchquert ein Körper die Gleichgewichtslage zunächst nach rechts und dann nach links, so ist zwischen den beiden Durchgängen eine halbe Periode vergangen.

Wenn in einem Bereich von $\Delta t$ $N$ komplette Schwingungen gezählt werden, ist **Frequenz** $f$
$$
f=\frac{N}{\Delta t}=\frac{1}{T},
\qquad
\omega=2\pi f=\frac{2\pi}{T}.
$$
Die Frequenz wird in Hertz gemessen, mit $1\,\mathrm{Hz}=1\,\mathrm{s^{-1}}$. Die Kreisfrequenz $\omega$ wird in Radianten pro Sekunde gemessen, weil die **Phase** um $2\pi$ Radiante in einem Zyklus vorrückt.
:::

:::esempio{titolo="Messwerte und Intervalle ablesen"}
Wenn die Stoppuhr $20\,\mathrm{s}$ für $40$ vollständige Schwingungen misst, ist $f=2{,}0\,\mathrm{Hz}$ zu finden und jede Schwingung dauert $T=0{,}50\,\mathrm{s}$. Ein Sensor kann das erste Maximum bei $t=0$ und das fünfte bei $t=2\,\mathrm{s}$ aufzeichnen. Unter fünf Maximums gibt es vier vollständige Pausen, also auch in diesem Umfang $T=\dfrac{2}{4}\,\mathrm{s}=0{,}50\,\mathrm{s}$.

Um zwei Schwingungen derselben Frequenz zu vergleichen, können wir die Zeiten ihrer Maxima vergleichen. Eine Verzögerung von $\dfrac{T}{4}$ ergibt einen Phasenunterschied von der Stärke $\dfrac{\pi}{2}$. Eine halbe Zeit später nimmt ein Sinusoid den gegenteiligen Wert ein. Ein Phasenunterschied von $\pi$ Radianten wird daher **Phasenwiderstand** genannt.
:::

:::attenzione
Kreisfrequenz und Frequenz beschreiben die gleiche Schwingung mit unterschiedlichen Zahlen. Ein Oszillator mit $\omega=20\,\mathrm{rad/s}$ macht $f=\dfrac{20}{2\pi}\,\mathrm{Hz}\simeq3{,}18\,\mathrm{Hz}$ und jeder Zyklus dauert $T=\dfrac{2\pi}{20}\,\mathrm{s}\simeq0{,}314\,\mathrm{s}$. Wenn man $20$ als Frequenz liest, würde man $T=\dfrac{1}{20}\,\mathrm{s}=0{,}050\,\mathrm{s}$, eine Periode $2\pi$ mal kürzer als die eigentliche.
:::

## Harmonische Schwingung

:::definizione{#moto-armonico titolo="Ort-Zeit-Gesetz der harmonischen Schwingung"}
$x=0$ sei die Gleichgewichtsposition. In einfacher harmonischer Bewegung ist die Verschiebung
$$
x(t)=A\cos(\omega t+\varphi),
\qquad A>0.
$$
Die Amplitude $A$ ist der maximale Wert von $|x|$. Die erste Phase $\varphi$ bestimmt den Zustand zum Moment $t=0$. Für $\varphi=0$ beginnt der Körper bei $x=A$. Für $\varphi=\dfrac{\pi}{2}$ beginnt er bei $x=0$ und bewegt sich zu kleinen positiven Zeiten in $x<0$.

Die Projektion einheitlicher Kreisbewegung mit Radius $A$ und Kreisfrequenz $\omega$ gibt das gleiche Verdrängungsgesetz. Die Projektion der tangentialen Geschwindigkeit und Zentripetalbeschleunigung auf die gleiche Achse ergibt
$$
v(t)=-\omega A\sin(\omega t+\varphi),
\qquad
a(t)=-\omega^2x(t).
$$
An jeder Position abseits des Gleichgewichts hat $a$ das entgegengesetzte Vorzeichen zu $x$. Im Gleichgewicht, $|v|=\omega A$ und $a=0$. An den Umkehrpunkten $v=0$ und $|a|=\omega^2 A$ kehrt der Körper die Richtung um.
:::

:::osservazione{titolo="Projektion einer gleichförmigen Kreisbewegung"}
Absatz $P$ geht durch den Radius $A$ mit Winkelgeschwindigkeit $\omega$ und sein Radius bildet mit der Achse $x$ den Winkel $\omega t+\varphi$. Die Projektion $Q$ von $P$ auf die Achse hat die Koordinaten $A\cos(\omega t+\varphi)$, das ist das harmonische Verschiebungsgesetz. Eine volle Umdrehung von $P$ entspricht einer vollständigen Schwingung von $Q$, also ist die Zeit einer Umdrehung die Periode $T$ und der Winkel in einer Sekunde ist die Kreisfrequenz $\omega$. Die Amplitude ist der Radius des Kreises und die Anfangsphase der Winkel von $P$ bei $t=0$.

::grafico{assi=0 uguale=1 curve="2*cos(t),2*sin(t),0,6.29" vettori="-2.6,0,2.9,0;0,0,1.414,1.414,A" segmenti="1.414,1.414,1.414,0" punti="1.414,1.414,pieno,P;1.414,0,pieno,Q" etichette="2.95,0.3,x" xmin=-3 xmax=3.2 ymin=-2.5 ymax=2.5 titolo="Der Punkt $Q$ ist die Projektion von $P$ auf die $x$-Achse und schwingt harmonisch mit der Amplitude $A$"}

:::

:::esempio{titolo="Ort, Geschwindigkeit und Bewegungsrichtung"}
Mit $A=0{,}050\,\mathrm{m}$, $T=0{,}50\,\mathrm{s}$ und $\varphi=0$ gilt $\omega=4\pi\,\mathrm{rad/s}$. Zum Zeitpunkt $t=\dfrac{T}{4}=0{,}125\,\mathrm{s}$ ist die Phase $\dfrac{\pi}{2}$, daher gelten $x=0$ und $v=-4\pi\cdot 0{,}050\,\mathrm{m/s}\simeq -0{,}628\,\mathrm{m/s}$. Zum Zeitpunkt $t=\dfrac{3T}{4}$ ist die Position wieder $x=0$, aber der Sinus hat den Wert $-1$ und die Geschwindigkeit ist positiv. Derselbe Ort entspricht somit zwei verschiedenen Bewegungszuständen.

::grafico{f="cos(pi*x/250);-sin(pi*x/250)" xmin=0 xmax=500 ymin=-1.3 ymax=1.3 nomi="t,Quotient" legenda="\dfrac{x}{A};\dfrac{v}{\omega A}" punti="125,0,pieno;125,-1,pieno;375,0,pieno;375,1,pieno" titolo="In einer Periode von 0,50 s durchläuft der Körper die Gleichgewichtslage zunächst mit negativer, dann mit positiver Geschwindigkeit. Zeiten in Millisekunden."}

:::

:::esempio{titolo="Anfangsphase aus den Anfangsbedingungen"}
Ein Oszillator mit $A=0{,}050\,\mathrm{m}$ und $\omega=4\pi\,\mathrm{rad/s}$ ist bei $t=0$ in $x=0{,}025\,\mathrm{m}$ und bewegt sich in Richtung Gleichgewicht. Von $x(0)=A\cos\varphi$ bekommen wir $\cos\varphi=\dfrac{1}{2}$, also $\varphi=\dfrac{\pi}{3}$ oder $\varphi=-\dfrac{\pi}{3}$. Die Anfangsgeschwindigkeit $v(0)=-\omega A\sin\varphi$ muss negativ sein, da $x$ abnimmt, also $\sin\varphi>0$ und die Phase $\varphi=\dfrac{\pi}{3}$. Dann $v(0)=-4\pi\cdot0{,}050\cdot\dfrac{\sqrt{3}}{2}\,\mathrm{m/s}\simeq-0{,}544\,\mathrm{m/s}$. Allein die Ausgangsposition lässt zwei mögliche Phasen, die sich in Bewegungsrichtung unterscheiden.
:::

::::teorema{#velocita-posizione titolo="Geschwindigkeit als Funktion des Orts"}
In einfacher harmonischer Bewegung mit Amplitude $A$ und Kreisfrequenz $\omega$ ist der Betrag der Geschwindigkeit bei einer Position $x$
$$
|v|=\omega\sqrt{A^2-x^2}.
$$
Die Beziehung gibt der Betrag der Geschwindigkeit von einer einzigen Position Messung, ohne die Zeit zu kennen. Mit $A=0{,}040\,\mathrm{m}$, $T=0{,}50\,\mathrm{s}$ und $x=0{,}024\,\mathrm{m}$ beträgt die Zahl $\omega=4\pi\,\mathrm{rad/s}$ und $|v|=4\pi\sqrt{0{,}040^2-0{,}024^2}\,\mathrm{m/s}=4\pi\cdot0{,}032\,\mathrm{m/s}\simeq0{,}402\,\mathrm{m/s}$ weniger als $\omega A\simeq0{,}503\,\mathrm{m/s}$.

:::dimostrazione
Aus dem Vertreibungsgesetz $x=A\cos(\omega t+\varphi)$ und $v=-\omega A\sin(\omega t+\varphi)$. Squaring ergibt $x^2=A^2\cos^2(\omega t+\varphi)$ und $v^2=\omega^2A^2\sin^2(\omega t+\varphi)$. Da $\sin^2\alpha=1-\cos^2\alpha$, ist es $v^2=\omega^2A^2\left(1-\cos^2(\omega t+\varphi)\right)=\omega^2\left(A^2-x^2\right)$ wert. Die Quadratwurzel beider Seiten gibt die Größe $|v|$.
:::
::::

## Masse, Feder und Energie

::::teorema{#massa-molla titolo="Periodendauer des Federpendels"}
Eine Masse $m$, die sich entlang der Federachse unter der Rückstellkraft einer idealen Feder bewegt, mit Federkonstante $k$ oszilliert mit Kreisfrequenz und Periode
$$
\omega=\sqrt{\frac{k}{m}},
\qquad
T=2\pi\sqrt{\frac{m}{k}}.
$$
Eine größere Masse hat eine kleinere Beschleunigung bei gleicher Verschiebung, so dass ihre Periode länger ist. Für $m=0{,}50\,\mathrm{kg}$ und $k=200\,\mathrm{N/m}$ hat man $\omega=20\,\mathrm{rad/s}$ und $T=\dfrac{\pi}{10}\,\mathrm{s}$. Wenn die Masse bei festem $k$ vervierfacht, verdoppelt sich die Periode.

:::dimostrazione
Messung $x$ aus dem Gleichgewicht. Hookes Gesetz gibt $F=-kx$. Da $ma=F$, es ist $a=-\dfrac{k}{m}x$. Die Beschleunigung ist proportional zur Verschiebung mit dem gegenüberliegenden Zeichen, so dass die Bewegung harmonisch und $\omega^2=\dfrac{k}{m}$. Der Zeitraum folgt aus dem Jahr $T=\dfrac{2\pi}{\omega}$. Die gleiche Argumentation gilt für eine vertikale Feder, wenn wir $x$ von der statischen Gleichgewichtsposition aus messen, wo die Federkraft das Gewicht ausgleicht.
:::
::::

:::esempio{titolo="Senkrechte Feder und statische Dehnung"}
Eine Masse von $m=0{,}20\,\mathrm{kg}$ hängt an einer vertikalen Feder, um $\Delta\ell=9{,}81\,\mathrm{cm}$ bis zum Gleichgewicht. In dieser Position wägt die elastische Kraft das Gewicht, $k\Delta\ell=mg$, dann $k=\dfrac{mg}{\Delta\ell}=\dfrac{0{,}20\cdot9{,}81}{0{,}0981}\,\mathrm{N/m}=20\,\mathrm{N/m}$. Der Zeitraum ist $T=2\pi\sqrt{\dfrac{m}{k}}=2\pi\sqrt{\dfrac{0{,}20}{20}}\,\mathrm{s}\simeq0{,}628\,\mathrm{s}$. Da $\dfrac{m}{k}=\dfrac{\Delta\ell}{g}$ können wir auch $T=2\pi\sqrt{\dfrac{\Delta\ell}{g}}$ schreiben, was allein aus der statischen Erweiterung den gleichen Wert ergibt.
:::

:::attenzione
Die Periode eines harmonischen Oszillators hängt nicht von der Amplitude ab. Mit $m=0{,}50\,\mathrm{kg}$ und $k=200\,\mathrm{N/m}$ es gilt $T=\dfrac{\pi}{10}\,\mathrm{s}\simeq0{,}314\,\mathrm{s}$ und $A=0{,}050\,\mathrm{m}$ und $A=0{,}100\,\mathrm{m}$. Durch Verdoppelung der Amplitude verdoppelt sich die Energie $\dfrac{1}{2}kA^2$ vierfach, von $0{,}25\,\mathrm{J}$ auf $1{,}00\,\mathrm{J}$, und das maximale Geschwindigkeitsbetrag $\omega A$ verdoppelt sich von $1{,}0\,\mathrm{m/s}$ auf $2{,}0\,\mathrm{m/s}$.
:::

::::teorema{#molle-parallelo-serie titolo="Federn in Parallel- und Reihenschaltung"}
Zwei ideale Federn mit konstanten $k_1$ und $k_2$, die an der gleichen Masse befestigt sind, so dass sie dieselbe Verlängerung (Parallel) durchlaufen, entsprechen einer einzigen Feder mit konstanter
$$
k=k_1+k_2.
$$
Zwei nacheinander verbundene Federn, die dieselbe Kraft (Serie) übertragen, entsprechen einer einzigen Feder mit konstanter
$$
\frac{1}{k}=\frac{1}{k_1}+\frac{1}{k_2}.
$$
Die entsprechende Konstante erlaubt es uns, $T=2\pi\sqrt{\dfrac{m}{k}}$ für das gesamte System zu verwenden. Mit $k_1=100\,\mathrm{N/m}$, $k_2=300\,\mathrm{N/m}$ und $m=0{,}30\,\mathrm{kg}$ hat der Parallele $k=400\,\mathrm{N/m}$ und $T=2\pi\sqrt{\dfrac{0{,}30}{400}}\,\mathrm{s}\simeq0{,}172\,\mathrm{s}$. Die Serie hat $\dfrac{1}{k}=\dfrac{1}{100}+\dfrac{1}{300}=\dfrac{4}{300}$, d.h. $k=75\,\mathrm{N/m}$ und $T=2\pi\sqrt{\dfrac{0{,}30}{75}}\,\mathrm{s}\simeq0{,}397\,\mathrm{s}$.

:::dimostrazione
In der parallelen Anordnung, für eine Verlängerung $x$, üben die beiden Federn Kräfte $k_1x$ und $k_2x$ in der gleichen Richtung aus. Die Gesamtkraft hat die Stärke $(k_1+k_2)x$, die Kraft einer Feder mit konstanter $k_1+k_2$.

In der Serienanordnung hat der Anschlusspunkt eine vernachlässigbare Masse, so dass die beiden Federn dieselbe Kraft übertragen $F$. Die Erweiterungen sind $\dfrac{F}{k_1}$ und $\dfrac{F}{k_2}$ und die Gesamterweiterung ist $x=F\left(\dfrac{1}{k_1}+\dfrac{1}{k_2}\right)$. Eine gleichwertige Feder mit konstantem $k$ hat unter der gleichen Kraft eine Verlängerung $x=\dfrac{F}{k}$. Vergleicht man die beiden Erweiterungen, so ergibt sich die Formel.
:::
::::

:::richiamo{titolo="Ort-Zeit-Gesetz des Federpendels"}
Eine Masse $m$, die an einer idealen Feder mit konstanten $k$ befestigt ist, bewegt sich mit $x(t)=A\cos(\omega t+\varphi)$ und $v(t)=-\omega A\sin(\omega t+\varphi)$, wobei $\omega=\sqrt{\dfrac{k}{m}}$, also $m\omega^2=k$.
:::

::::teorema{#energia-armonica titolo="Energie des Federpendels"}
Für einen idealen Federoszillator ohne Dissipation gibt die Einstellung der potentiellen Energie auf Null im Gleichgewicht die mechanische Energie
$$
E=\frac{1}{2}mv^2+\frac{1}{2}kx^2
=\frac{1}{2}kA^2.
$$
Die letzte Gleichheit kommt von der Beurteilung der Energie an beiden Umkehrpunkten. Dort $|x|=A$ und die Geschwindigkeit ist Null. Auf halbem Weg zum Umkehrpunkt, $x=\dfrac{A}{2}$, ist der elastische Teil $\dfrac{E}{4}$, also der kinetische Teil $\dfrac{3E}{4}$. Energieerhaltung
$$
|v|=\sqrt{\frac{k}{m}(A^2-x^2)}.
$$
Diese Beziehung gibt der Betrag der Geschwindigkeit an einer bekannten Position an. Sein Vorzeichen hängt von der Bewegungsrichtung zu diesem Zeitpunkt ab.

:::dimostrazione
Die kinetische Energie in Abhängigkeit von der Zeit ist $\dfrac{1}{2}mv^2=\dfrac{1}{2}m\omega^2A^2\sin^2(\omega t+\varphi)$. Da $m\omega^2=k$ wird es $\dfrac{1}{2}kA^2\sin^2(\omega t+\varphi)$. Die elastische Energie ist $\dfrac{1}{2}kx^2=\dfrac{1}{2}kA^2\cos^2(\omega t+\varphi)$. Die Summe enthält $\sin^2(\omega t+\varphi)+\cos^2(\omega t+\varphi)=1$, also $E=\dfrac{1}{2}kA^2$ in jedem Augenblick. Das Ergebnis hängt nicht von der Zeit ab, so dass die mechanische Energie eingespart wird. Ab $\dfrac{1}{2}mv^2=E-\dfrac{1}{2}kx^2=\dfrac{1}{2}k\left(A^2-x^2\right)$ erhalten wir dann $v^2=\dfrac{k}{m}\left(A^2-x^2\right)$.
:::
::::

:::esempio{titolo="Bilanz an einer Zwischenposition"}
Mit $k=200\,\mathrm{N/m}$, $m=0{,}50\,\mathrm{kg}$ und $A=0{,}050\,\mathrm{m}$ hat man $E=0{,}25\,\mathrm{J}$. In $x=0{,}030\,\mathrm{m}$ ist die potentielle Energie $0{,}090\,\mathrm{J}$, also $K=0{,}160\,\mathrm{J}$ wert. Aus $K=\dfrac{1}{2}mv^2$ folgt $|v|=0{,}80\,\mathrm{m/s}$. Die Geschwindigkeit ist negativ, wenn sich der Körper zu diesem Zeitpunkt in Richtung $x=0$ bewegt, weil der Körper rechts vom Gleichgewicht ist.

::grafico{f="10*x^2;250-10*x^2" xmin=-5 xmax=5 ymin=0 ymax=300 nomi="x,E (mJ)" legenda="\text{Spannenergie};\text{kinetische Energie}" punti="3,90,pieno;3,160,pieno" titolo="Energien als Funktion von $x$ mit $x$ in Zentimetern und Energien in Millijoule. Bei $x=3\,\mathrm{cm}$ beträgt die Spannenergie $90\,\mathrm{mJ}$ und die kinetische Energie $160\,\mathrm{mJ}$, insgesamt $250\,\mathrm{mJ}$"}

:::

## Fadenpendel und Resonanz

::::teorema{#pendolo titolo="Kleine Schwingungen des Pendels"}
Ein einfaches Pendel besteht aus einer Punktmasse, die von einer unausdehnbaren Schnur der Länge $\ell$, mit vernachlässigbarer Stringmasse, aufgehängt wird. Bei vernachlässigbarer Reibung und kleinen Winkeln um die Vertikale ist die Periode
$$
T=2\pi\sqrt{\frac{\ell}{g}}.
$$
Mit $\ell=1{,}0\,\mathrm{m}$ und $g=9{,}81\,\mathrm{m/s^2}$ Der Zeitraum ist etwa $2{,}01\,\mathrm{s}$. Die Masse löscht sich, wenn wir die Beschleunigung berechnen. Ein Pendel von einem Viertel so lang hat die Hälfte des Zeitraums zum gleichen $g$.

:::dimostrazione
Messen Sie den Winkel $\theta$ von der nach unten senkrechten und verwenden Sie die Zeichenbogenverdrängung $s=\ell\theta$. Die Spannung in der Schnur ist radial, so dass die tangentielle Kraft kommt aus dem Bestandteil des Gewichts, $-mg\sin\theta$. Durch die Teilung durch $m$ erhalten Sie $a_{\mathrm{tan}}=-g\sin\theta$. Für kleine $\theta$ in Radianten, $\sin\theta\simeq\theta$. Es folgt, dass $a_{\mathrm{tan}}\simeq-\dfrac{g}{\ell}s$, so dass die Bewegung entlang des Bogens ist etwa harmonisch mit $\omega=\sqrt{\dfrac{g}{\ell}}$, und die Periode ist die eine angegeben.
:::
::::

:::osservazione{titolo="Kräfte auf die Pendelmasse"}
Das Gewicht $m\vec{g}$ und die Spannung in der Schnur wirken auf die Masse. Das Gewicht löst sich in eine Komponente $mg\cos\theta$ entlang der Schnur auf, die zusammen mit der Spannung die Zentripetalbeschleunigung bestimmt und keine Beschleunigung entlang des Bogens und eine Komponente $mg\sin\theta$ Tangente zum Bogen erzeugt, die in Richtung der Gleichgewichtsposition gerichtet ist. Nur letztere beschleunigt die Masse auf ihrem Weg.

::grafico{assi=0 uguale=1 linee="-1.2,4 1.2,4;0,4 2.571,0.936" segmenti="0,4,0,-0.4;2.571,0.936,1.832,0.316;2.571,0.936,3.31,0.056" curve="4*sin(t),4-4*cos(t),-0.8,0.8" vettori="2.571,0.936,2.571,-0.564,mg;2.571,0.936,1.832,0.316,;2.571,0.936,3.31,0.056," punti="0,4,pieno,O;2.571,0.936,pieno" etichette="1.3,2.9,ℓ;0.18,3.1,θ;1.6,0.05,mg sinθ;3.45,-0.1,mg cosθ" xmin=-1.5 xmax=4.5 ymin=-1 ymax=4.6 titolo="Die Gewichtskraft zerfällt in eine Komponente entlang des Fadens und eine tangentiale Komponente entlang des Bogens zur Gleichgewichtslage"}

:::

:::esempio{titolo="Länge bei vorgegebener Schwingungsdauer"}
Ein Pendel hat Periode $T=2{,}00\,\mathrm{s}$, d.h. es macht eine Halbschwingung in $1{,}00\,\mathrm{s}$. Aus $T=2\pi\sqrt{\dfrac{\ell}{g}}$ ergibt sich $\ell=\dfrac{gT^2}{4\pi^2}=\dfrac{9{,}81\cdot4{,}00}{4\pi^2}\,\mathrm{m}\simeq0{,}994\,\mathrm{m}$. Die Länge muss für einen Zeitraum von drei Mal neunmal größer sein, d.h. etwa $8{,}95\,\mathrm{m}$.
:::

:::attenzione
Die Formel für den Zeitraum basiert auf der Annäherung $\sin\theta\simeq\theta$. Für eine Amplitude von $60^\circ$ haben wir $\theta=\dfrac{\pi}{3}\,\mathrm{rad}$ und $\sin\theta=\dfrac{\sqrt{3}}{2}$, etwa $17\%$ weniger als $\theta$. In großen Winkeln weicht die Wiederherstellungskraft von einem linearen Gesetz ab und die Periode hängt auch von der Amplitude ab.
:::

:::osservazione{titolo="Exakte Periodendauer und Amplitude"}
Die numerische Berechnung des Zeitraums ohne Näherung $\sin\theta\simeq\theta$ gibt, im Vergleich zum Wert $2\pi\sqrt{\dfrac{\ell}{g}}$, eine Zunahme um etwa $0{,}2\%$ für eine Breite von $10^\circ$, um ca $1{,}7\%$ für $30^\circ$ und etwa $7{,}3\%$ für $60^\circ$. Für $10^\circ$ und einen Zeitraum von $2{,}0\,\mathrm{s}$ beträgt der Unterschied also etwa $4\,\mathrm{ms}$.
:::

:::osservazione
Reibung entfernt Energie aus einem Oszillator und reduziert seine Amplitude im Laufe der Zeit. Eine periodische äußere Kraft kann die Dissipation kompensieren. Bei schwacher Dämpfung erreicht die Steady-State-Amplitude ein Maximum, wenn die Frequenz der Kraft nahe der natürlichen Frequenz des Systems ist. Dieses Phänomen wird **Resonanz** genannt. Zum Beispiel, indem man einmal pro Zyklus einen Schwung in die Richtung drückt, in der sich der Sitz bewegt, fügt er bei jedem Druck Energie hinzu. Die Disipation begrenzt die erreichte Amplitude.
:::

:::esempio{titolo="Eigenfrequenz und Resonanzkurve"}
Ein langes Pendel $\ell=2{,}50\,\mathrm{m}$ hat $T=2\pi\sqrt{\dfrac{2{,}50}{9{,}81}}\,\mathrm{s}\simeq3{,}17\,\mathrm{s}$, also eigene Frequenz $f_0=\dfrac{1}{T}\simeq0{,}315\,\mathrm{Hz}$. Ein wiederholter Schub bei dieser Frequenz überträgt Energie in jedem Zyklus. Wenn der Schub Frequenz $\dfrac{f_0}{2}$ oder $2f_0$ hat, ist die erreichte Amplitude viel kleiner, wie die Kurve zeigt.

::grafico{f="1/sqrt((1-x^2)^2+0.04*x^2)" xmin=0 xmax=2 ymin=0 ymax=6 nomi="f/f₀,A" titolo="Qualitativer Verlauf der stationären Amplitude in willkürlichen Einheiten als Funktion von $\dfrac{f}{f_0}$ bei schwacher Dämpfung"}

:::

## Ausbreitung und Ablesen von Diagrammen

:::definizione{#onda titolo="Mechanische Welle und Ausbreitungsgeschwindigkeit"}
Eine **mechanische Welle** Es ist eine Störung, die sich durch ein Mittel ausbreitet. Auf einer Schnur lassen Sie die $x$ Achse entlang der Schnur in Ruhe laufen. Der Wert $y(x,t)$ ist die Querverlagerung des Punktes auf der Saite, dessen Gleichgewichtskoordinate $x$ beträgt. Während die Welle vorübergeht, bewegt sich der Punkt in die Querrichtung. Ein Kamm geht entlang der Schnur, weil aufeinanderfolgende Punkte ihr Maximum zu aufeinander folgenden Zeiten erreichen. Der Kamm und ein Punkt auf der Schnur haben daher unterschiedliche Geschwindigkeiten. In einer Längswelle, wie Schall in einer Flüssigkeit, sind lokale Verschiebungen parallel zur Ausbreitungsrichtung.

Die **Wellenlänge** $\lambda$ ist der Abstand zwischen zwei aufeinander folgenden Kämmen, die in einem Augenblick beobachtet werden. Die **Periode** $T$ ist die Zeit zwischen dem Durchgang von zwei aufeinander folgenden Kämmen durch denselben Punkt. Da ein Kamm $\lambda$ in der Zeit $T$ bewegt, ist die Größe der Wellengeschwindigkeit
$$
u=\frac{\lambda}{T}=\lambda f.
$$
:::

:::osservazione{titolo="Wellenfronten"}
Auf einer Wasseroberfläche erzeugt eine punktförmige Quelle runde Kämme, die sich von der Quelle entfernen. Eine **Wellenfront** ist die Gesamtheit der Punkte, die durch die Störung in der gleichen Phase erreicht werden, und zwei aufeinander folgende Fronten der gleichen Phase sind $\lambda$. Die Ausbreitungsrichtung ist senkrecht zur Front. Mit $f=4{,}0\,\mathrm{Hz}$ und $\lambda=0{,}050\,\mathrm{m}$ hat man $u=\lambda f=0{,}20\,\mathrm{m/s}$. Nach $5{,}0\,\mathrm{s}$ durch Zünden der Quelle hat die erste Front Radius $r=ut=1{,}0\,\mathrm{m}$, und zwischen der Quelle und dieser Front zählen $\dfrac{1{,}0}{0{,}050}=20$ Wellenlängen.

::grafico{assi=0 uguale=1 curve="cos(t),sin(t),0,6.29;2*cos(t),2*sin(t),0,6.29;3*cos(t),3*sin(t),0,6.29;4*cos(t),4*sin(t),0,6.29" vettori="0,0,2.12,2.12," segmenti="1,0,2,0" punti="0,0,pieno,S" etichette="1.5,0.3,λ" xmin=-4.6 xmax=4.6 ymin=-4.4 ymax=4.4 titolo="Kreisförmige Wellenfronten einer Punktquelle $S$ mit dem Abstand $\lambda$. Der Pfeil zeigt die Ausbreitungsrichtung"}

:::

:::esempio{titolo="Ein Foto und eine zeitliche Aufzeichnung derselben Welle"}
In der ersten Grafik $t=0$ ist fixiert und die horizontale Achse stellt Position $x$ dar. Wappen sind $2\,\mathrm{m}$ voneinander getrennt, also $\lambda=2\,\mathrm{m}$. Die zweite Grafik folgt dem einzigen Punkt $x=0$. Die horizontale Achse ist die Zeit $t$, und die Maximalgeschwindigkeit liegt bei $0{,}20\,\mathrm{s}$, also $T=0{,}20\,\mathrm{s}$. Die Welle breitet sich bei $u=\dfrac{2}{0{,}20}\,\mathrm{m/s}=10\,\mathrm{m/s}$ aus.

::grafico{f="3*cos(pi*x)" xmin=0 xmax=4.2 ymin=-4 ymax=4 nomi="x,y (cm)" punti="0,3,pieno;2,3,pieno;4,3,pieno" titolo="Profil bei t = 0 mit Wellenbergen bei x = 0 m, 2 m und 4 m. Abszissen in Metern."}

::grafico{f="3*cos(pi*x/100)" xmin=0 xmax=400 ymin=-4 ymax=4 nomi="t,y (cm)" punti="0,3,pieno;200,3,pieno;400,3,pieno" titolo="Auslenkung des Punkts x = 0 mit Maxima bei t = 0 ms, 200 ms und 400 ms. Zeiten in Millisekunden."}

Ein Kamm und die angrenzende Trog sind $\dfrac{\lambda}{2}=1\,\mathrm{m}$ auseinander. Die vertikale Differenz zwischen den gleichen Punkten ist $6\,\mathrm{cm}$, doppelt so viel wie die Amplitude, weil die vertikalen Koordinaten $+3\,\mathrm{cm}$ und $-3\,\mathrm{cm}$ sind. Die Wellenlänge wird auf der $x$ Achse, die Amplitude auf der $y$ Achse, gelesen.
:::

:::attenzione
Die Wellengeschwindigkeit $u$ und die Geschwindigkeit eines Punktes auf der Saite sind unterschiedliche Größen. Für eine Welle mit $A=3{,}0\,\mathrm{cm}$ und $T=0{,}20\,\mathrm{s}$, die sich bei $u=10\,\mathrm{m/s}$ ausbreitet, hat ein Seilpunkt eine maximale Quergeschwindigkeit $\omega A=\dfrac{2\pi}{0{,}20}\cdot0{,}030\,\mathrm{m/s}\simeq0{,}94\,\mathrm{m/s}$, etwa elfmal weniger als $u$. Der Punkt bewegt sich in die Querrichtung, während die Störung entlang der Schnur vordringt.
:::

## Gleichung einer harmonischen Welle

:::definizione{#equazione-onda titolo="Wellenzahl und Ausbreitungsrichtung"}
Für eine harmonische Welle, die in Richtung der Erhöhung $x$ reist, schreiben wir
$$
y(x,t)=A\cos(kx-\omega t+\varphi),
\qquad
k=\frac{2\pi}{\lambda},
\qquad
u=\frac{\omega}{k}.
$$
Die Wellenzahl $k$ ist die Veränderung der Phase pro Stücklänge und wird in $\mathrm{rad/m}$ gemessen. In diesem Abschnitt bezeichnet das Symbol $k$ die Wellenzahl, weil sie eine Länge vervielfacht. Um die Richtung der Ausbreitung zu finden, folgen Sie einem Kamm, der in der gleichen Phase bleibt. Zwischen zwei Mal haben wir $k\Delta x-\omega\Delta t=0$, also $\Delta x=\dfrac{\omega}{k}\Delta t>0$ für $\Delta t>0$. Wenn die Phase $kx+\omega t+\varphi$ ist, ergibt die gleiche Bedingung $\Delta x=-\dfrac{\omega}{k}\Delta t<0$.

Zu einer festen Zeit ist die Phasendifferenz zwischen zwei Positionen $k\Delta x$. Punkte, die durch $\dfrac{\lambda}{2}$ getrennt sind, haben daher im gleichen Moment entgegengesetzte Verschiebungen. An einer festen Position, in der Welle, die in Richtung $x$ zunimmt, ändert sich die Phase um $-\omega\Delta t$. Eine volle Wellenlänge im Raum oder eine volle Periode in der Zeit bringt den Kosinus wieder auf den gleichen Wert.
:::

:::esempio{titolo="Der Wellenberg wandert, während der Punkt am Scheitel ruht"}
Für $y(x,t)=0{,}03\cos(2\pi x-8\pi t)$, mit Distanzen in Metern und Zeit in Sekunden, finden wir $\lambda=1\,\mathrm{m}$ und $u=4\,\mathrm{m/s}$. Der Kamm, der von der Herkunft zu $t=0$ wechselt, erfüllt $2\pi x-8\pi t=0$, so dass $t=0{,}10\,\mathrm{s}$ in $x=0{,}40\,\mathrm{m}$ liegt. Zu diesem Zeitpunkt ist der materielle Punkt am Maximum seiner Schwingung, also ist seine momentane Quergeschwindigkeit Null. Sein größtes Modul, erreicht beim Übergang zum Gleichgewicht, ist $\omega A=0{,}24\pi\,\mathrm{m/s}$.
:::

:::esempio{titolo="Welle in negativer x-Richtung"}
Für $y(x,t)=0{,}040\cos(\pi x+6\pi t)$, mit Distanzen in Metern und Zeit in Sekunden, enthält die Phase $+\omega t$, so dass die Ausbreitung in Richtung $x$ abnimmt. Vergleicht man die allgemeine Form, ergibt sich $k=\pi\,\mathrm{rad/m}$ und $\omega=6\pi\,\mathrm{rad/s}$. Es folgt die $\lambda=\dfrac{2\pi}{k}=2\,\mathrm{m}$, $f=\dfrac{\omega}{2\pi}=3\,\mathrm{Hz}$, und $u=\dfrac{\omega}{k}=6\,\mathrm{m/s}$, die mit $\lambda f$ zusammenfällt.
:::

:::esempio{titolo="Phasendifferenz zwischen zwei Punkten"}
In einer Welle mit $\lambda=1{,}0\,\mathrm{m}$, zwei Punkten in $x_1=0{,}10\,\mathrm{m}$ und $x_2=0{,}35\,\mathrm{m}$ haben im gleichen Moment den Unterschied in der Phase $k\Delta x=\dfrac{2\pi}{1{,}0}\cdot0{,}25=\dfrac{\pi}{2}$. Für $\Delta x=0{,}50\,\mathrm{m}$ ist der Unterschied $\pi$ und die Punkte sind im Gegensatz zu der Phase, für $\Delta x=1{,}0\,\mathrm{m}$ ist $2\pi$ und die Punkte sind im Stadium.
:::

:::teorema{#velocita-su-corda titolo="Geschwindigkeit auf einer gespannten Saite"}
Für kleine Querstörungen auf einem idealen, gleichmäßigen String mit Spannung $F_T$ und Masse pro Einheit Länge $\mu$, haben wir
$$
u=\sqrt{\frac{F_T}{\mu}}.
$$
Viermal die Spannung auf dieselbe Saite zu übertragen, verdoppelt die Geschwindigkeit. Wenn ein langes Seilstück $2{,}0\,\mathrm{m}$ $20\,\mathrm{g}$ Masse hat, dann $\mu=0{,}010\,\mathrm{kg/m}$. Mit $F_T=100\,\mathrm{N}$ erhalten Sie $u=100\,\mathrm{m/s}$. Die Quelle setzt die Frequenz. An einer Kreuzung mit einer Schnur, die eine andere Wellengeschwindigkeit hat, müssen beide Segmente bei derselben Frequenz an der Kreuzung oszillieren, so dass $\lambda=\dfrac{u}{f}$ Änderungen.
:::

:::osservazione{titolo="Abhängigkeit von Spannkraft und längenbezogener Masse"}
Das Verhältnis $\dfrac{F_T}{\mu}$ hat Einheiten $\dfrac{\mathrm{kg\cdot m/s^2}}{\mathrm{kg/m}}=\mathrm{m^2/s^2}$, also ist seine Quadratwurzel eine Geschwindigkeit. Eine Schnur unter größerer Spannung überträgt die Störung schneller, weil die Kraft, die ein Segment in Richtung Gleichgewicht zurückgibt, größer ist. Eine Schnur mit mehr Masse pro Einheitslänge reagiert langsamer, weil jedes Segment mehr Masse zu beschleunigen hat. Bei gleicher Spannung halbiert eine Dichte $\mu$ viermal so viel wie die Geschwindigkeit.
:::

## Überlagerung und Reflexion

:::teorema{#sovrapposizione titolo="Summe der Störungen"}
Im linearen Regime ist die resultierende Verschiebung die algebraische Summe der Verschiebungen, die die Wellen separat erzeugen würden. Für zwei identische Wellen in der Phase hat die Summe eine Amplitude $2A$. Bei zwei identischen Wellen in Phasenopposition beträgt die resultierende Verschiebung null. Wenn die Wellen in Phasengegend sind, aber Amplituden $5\,\mathrm{cm}$ und $2\,\mathrm{cm}$ haben, ist die resultierende Amplitude am Punkt der Überlappung $3\,\mathrm{cm}$. Wenn die erste Störung bei $+5\,\mathrm{cm}$ liegt, ist die zweite bei $-2\,\mathrm{cm}$ und die Gesamtverschiebung bei $+3\,\mathrm{cm}$.

Die Summe gilt für **Verlagerungen**. Energiemengen hängen unter ansonsten gleichen Bedingungen vom Quadrat der Amplitude ab, so dass die Verteilung der Energie auch von der relativen Phase abhängt.
:::

:::esempio{titolo="Reflektierter Puls bei beiden Arten von Enden"}
Ein Puls mit positiver Auslenkung trifft auf ein festes Ende. Dort muss die Gesamtauslenkung zu jedem Zeitpunkt null sein. Der reflektierte Puls muss daher am Ende die entgegengesetzte Auslenkung zum einfallenden Puls haben und kehrt invertiert zurück. Ein ideales freies Ende kann sich dagegen bewegen. Die Steigung muss dort null sein, und einfallender und reflektierter Puls haben dasselbe Vorzeichen. In beiden Fällen breitet sich der reflektierte Puls in der dem einfallenden Puls entgegengesetzten Richtung aus.
:::

:::osservazione{titolo="Zeit für Hin- und Rückweg"}
Auf einem langen Seil $L=12\,\mathrm{m}$ mit $u=40\,\mathrm{m/s}$, ein Impuls, der am äußersten entfernten reflektiert, kehrt nach $\Delta t=\dfrac{2L}{u}=\dfrac{24}{40}\,\mathrm{s}=0{,}60\,\mathrm{s}$, unabhängig von der Art des Extrems, zum Ausgangspunkt zurück, weil nur das Signalzeichen verändert wird. Dieses Mal ist die Periode des Fundamentals einer an beiden Enden fixierten Zeichenfolge, weil $\dfrac{2L}{u}=\dfrac{1}{f_1}$.
:::

:::attenzione
Zwei überlappende Wellen künden nicht dauerhaft ab. Zwei Pulse mit Verschiebungen $+5\,\mathrm{cm}$ und $-5\,\mathrm{cm}$, die auf einer Schnur aufeinandertreffen, geben, im Moment, in dem sie zusammenfallen, Nullverschiebung an jedem Punkt. Die Impulse bleiben dann unverändert, jeder in seine eigene Richtung, weil Überlagerung eine Summe von Verschiebungen ist. Zum Zeitpunkt des Zufalls ist die Saite gerade, aber ihre Punkte haben nicht Null Quergeschwindigkeit und die Energie ist völlig kinetische.
:::

:::richiamo{titolo="Summenformel für Kosinuswerte"}
Für jedes Paar Winkel $\alpha$ und $\beta$, $\cos\alpha+\cos\beta=2\cos\!\left(\dfrac{\alpha+\beta}{2}\right)\cos\!\left(\dfrac{\alpha-\beta}{2}\right)$.
:::

::::teorema{#interferenza-armonica titolo="Summe zweier phasenverschobener harmonischer Wellen"}
Zwei Wellen mit gleicher Frequenz und gleicher Amplitude $A$, die mit Phasendifferenz $\delta$ in dieselbe Richtung fahren, haben ihre Summe
$$
A\cos(kx-\omega t)+A\cos(kx-\omega t+\delta)=2A\cos\!\left(\dfrac{\delta}{2}\right)\cos\!\left(kx-\omega t+\dfrac{\delta}{2}\right).
$$
Die resultierende Amplitude ist $2A\left|\cos\dfrac{\delta}{2}\right|$. Es entspricht $2A$ für $\delta=2m\pi$ und verschwindet für $\delta=(2m+1)\pi$, mit $m$ einer Ganzzahl. Wenn die beiden Wellen in Phase von verschiedenen Quellen beginnen und an einem Punkt nach Pfaden ankommen, die sich um $\Delta r$ unterscheiden, dann $\delta=k\,\Delta r=\dfrac{2\pi\,\Delta r}{\lambda}$. Die Wellen verstärken sich für $\Delta r=m\lambda$ und kündigen für $\Delta r=\left(m+\dfrac{1}{2}\right)\lambda$.

Mit $\lambda=0{,}50\,\mathrm{m}$, an einem Punkt bei $2{,}00\,\mathrm{m}$ und $2{,}75\,\mathrm{m}$ von den beiden Quellen hat man $\Delta r=0{,}75\,\mathrm{m}=\dfrac{3}{2}\lambda$, dann $\delta=3\pi$ und die Amplitude ist nichts. An einem Punkt mit $\Delta r=1{,}00\,\mathrm{m}=2\lambda$ hat man $\delta=4\pi$ und die Amplitude ist $2A$. Für $\delta=\dfrac{\pi}{2}$ beträgt die resultierende Amplitude $2A\cos\dfrac{\pi}{4}=\sqrt{2}A\simeq1{,}41\,A$, wie die Grafik zeigt.

::grafico{f="cos(pi*x);cos(pi*x+pi/2);sqrt(2)*cos(pi*x+pi/4)" xmin=0 xmax=4 ymin=-2 ymax=2 nomi="x,y/A" legenda="\text{Welle 1};\text{Welle 2};\text{Summe}" titolo="Profile bei $t=0$ zweier um $\dfrac{\pi}{2}$ phasenverschobener Wellen und ihrer Summe mit der Amplitude $\sqrt{2}A$. Abszissen in Metern mit $\lambda=2\,\mathrm{m}$"}

:::dimostrazione
Eine Reihe $\alpha=kx-\omega t$ und $\beta=kx-\omega t+\delta$. Die Halbsumme beträgt $\dfrac{\alpha+\beta}{2}=kx-\omega t+\dfrac{\delta}{2}$ und die Halbdifferenz $\dfrac{\alpha-\beta}{2}=-\dfrac{\delta}{2}$. Der Kosinus ist gleich, also $\cos\!\left(-\dfrac{\delta}{2}\right)=\cos\dfrac{\delta}{2}$ und die Summe-zu-Produkt-Formel gibt die angegebene Gleichheit. Der Faktor $2A\cos\dfrac{\delta}{2}$ hängt nicht von $x$ und $t$ ab, während der zweite Kosinus zwischen $-1$ und $1$ oszilliert, so dass die Amplitude $2A\left|\cos\dfrac{\delta}{2}\right|$ beträgt. Der Kosinus von $\dfrac{\delta}{2}$ entspricht $\pm1$, wenn $\dfrac{\delta}{2}=m\pi$, das heißt $\delta=2m\pi$, und entspricht $0$, wenn $\dfrac{\delta}{2}=\dfrac{\pi}{2}+m\pi$, das heißt $\delta=(2m+1)\pi$. Schließlich entspricht eine Wegdifferenz $\Delta r$ einer Phasendifferenz $k\,\Delta r$, weil sich die Phase für jeden Meter um $k$ ändert.
:::
::::

## Stehende Wellen auf einer Saite

::::teorema{#onde-stazionarie titolo="Knoten, Bäuche und Harmonische"}
Auf einer idealen Länge $L$ an beiden Enden fixiert, hat ein einzelner Standmodus Wellenlänge und Frequenz
$$
\lambda_n=\frac{2L}{n},
\qquad
f_n=\frac{nu}{2L},
\qquad n=1,2,3,\ldots
$$
**Knoten** sind Punkte, an denen die Bewegung jederzeit ungültig bleibt. Zwischen zwei aufeinanderfolgenden Knoten befindet sich eine **antinode**, ein Punkt, an dem die Schwingungsamplitude maximal ist. Die folgenden Knoten sind $\dfrac{\lambda_n}{2}$ voneinander getrennt, und der Abstand von einem Knoten zur benachbarten Schwingungsbauch beträgt $\dfrac{\lambda_n}{4}$. Der Modus $n=1$ ist das Fundamental.

:::dimostrazione
Zwei identische sinusförmige Wellen, die in entgegengesetzte Richtungen reisen, können durch $A\sin(kx-\omega t)$ und $A\sin(kx+\omega t)$ dargestellt werden. Die Sinuszusatzformel gibt ihre Summe
$$
y(x,t)=2A\sin(kx)\cos(\omega t).
$$
Die lokale Amplitude ist $2A|\sin(kx)|$, also bleiben ihre Nullen im Raum fixiert. Für einen Knoten bei $x=L$ zusätzlich zu dem bei $x=0$ brauchen wir $kL=n\pi$. $k=\dfrac{2\pi}{\lambda_n}$ gibt $L=n\dfrac{\lambda_n}{2}$ an, $u=\lambda_n f_n$ die erlaubte Frequenz.
:::
::::

:::esempio{titolo="Dritte Harmonische einer Saite"}
Für einen $3\,\mathrm{m}$ String mit $u=60\,\mathrm{m/s}$ ist die Grundfrequenz $f_1=10\,\mathrm{Hz}$. Die dritte Harmonische hat Frequenz $f_3=30\,\mathrm{Hz}$ und Wellenlänge $\lambda_3=2\,\mathrm{m}$, weil drei ein Meter Intervalle die Schnur spannen. Die internen Knoten liegen somit bei $x=1\,\mathrm{m}$ und $x=2\,\mathrm{m}$. Die drei Schwingungsbäuche liegen auf halbem Weg zwischen den Knoten. In bestimmten Momenten liegt die ganze Saite auf der Gleichgewichtslinie, aber die Schwingungsbäuche passieren sie mit maximaler Geschwindigkeit. Nur die Knoten bleiben still.

::grafico{f="sin(pi*x/3);sin(pi*x)" xmin=0 xmax=3 ymin=-1.3 ymax=1.3 nomi="x,profilo" legenda="\text{Grundschwingung};\text{dritte Harmonische}" punti="0,0,pieno;1,0,pieno;2,0,pieno;3,0,pieno" titolo="Profile der Grundschwingung und der dritten Harmonischen. Die markierten Punkte sind Knoten der dritten Harmonischen. Abszissen in Metern."}

:::

:::attenzione
Die Knoten eines Modus sind keine Knoten der anderen Modi. Auf einem Seil von $L=1{,}0\,\mathrm{m}$ Länge, das an den Extremen befestigt ist, ist der Mittenpunkt $x=0{,}50\,\mathrm{m}$ ein Bauch des Grundstocks, weil $\sin\dfrac{\pi\cdot0{,}50}{1{,}0}=1$, und ist ein Knoten der zweiten Harmonie, weil $\sin\dfrac{2\pi\cdot0{,}50}{1{,}0}=\sin\pi=0$.
:::

:::esempio{titolo="Gitarrensaite"}
Ein Seil mit $L=0{,}65\,\mathrm{m}$, $\mu=4{,}0\cdot10^{-3}\,\mathrm{kg/m}$ und Spannung $F_T=80\,\mathrm{N}$ hat Geschwindigkeiten $u=\sqrt{\dfrac{80}{4{,}0\cdot10^{-3}}}\,\mathrm{m/s}=\sqrt{20000}\,\mathrm{m/s}\simeq141\,\mathrm{m/s}$ und $f_1=\dfrac{u}{2L}\simeq109\,\mathrm{Hz}$. Wenn man das Seil in der Mitte seiner Länge drückt, wird das Vibrationsteil $L'=0{,}325\,\mathrm{m}$ und die Frequenz verdoppelt sich auf etwa $218\,\mathrm{Hz}$, weil $f_1$ umgekehrt proportional zu $L$ ist.
:::
