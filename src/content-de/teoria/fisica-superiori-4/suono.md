---
titolo: "Schall, Resonanz und Doppler-Effekt"
sommario: "Druckwellen, Schallpegel in Dezibel, Echo, Schwebungen, Rohrresonanzen und Doppler-Effekt im Medium."
---

## Schallausbreitung

:::definizione{#suono titolo="Schallwellen"}
**Schall** in Luft ist eine mechanische Longitudinalwelle. Bewegt sich die Membran eines Lautsprechers nach vorn, verdichtet sie die Luft vor sich. Bewegt sie sich zurück, sinkt dort der Druck. Die Folge von Verdichtungen und Verdünnungen breitet sich im Medium aus, während jedes Luftteilchen um seine eigene Gleichgewichtslage hin und her schwingt.

**Zeitraum** $T$ ist der Bereich zwischen zwei aufeinanderfolgenden Druckspitzen, gemessen vom Mikrofon selbst. Die Frequenz $f$ ist die Anzahl der Zyklen pro Sekunde, also $f=\dfrac{1}{T}$. Die **Wellenlänge** $\lambda$ ist der Abstand zwischen zwei aufeinander folgenden Höchstlängen, die im selben Moment beobachtet wurden. In einer Zeit bewegt sich die Störung um eine Wellenlänge, also
$$
u=\frac{\lambda}{T}=\lambda f.
$$

Der Ton erfordert ein Material. Die Geschwindigkeit $u$ hängt von der Mitte und ihrem Zustand ab. Für die Luft in den Problemen wird oft $340\,\mathrm{m/s}$ verwendet. Wenn ein Ton $680\,\mathrm{Hz}$ Frequenz hat, wird in der gleichen Mitte $\lambda=\dfrac{340}{680}\,\mathrm m=0{,}50\,\mathrm m$ erreicht.
:::

:::esempio{titolo="Lesen eines Druckprofils"}
Die Grafik zeigt die Druckschwankungen in einer Richtung in einem Augenblick. Die beiden markierten Maximalwerte liegen bei $x=0{,}125\,\mathrm m$ und $x=0{,}625\,\mathrm m$, also $\lambda=0{,}50\,\mathrm m$. Das Diagramm ist räumlich, weil die Abszisse $x$ ist. Um den Zeitraum zu ermitteln, müssen Sie entweder $u$ kennen oder den Druck an einem festen Punkt an einem bestimmten Punkt an der Zeit messen.

::grafico{f="sin(4*pi*x)" xmin=0 xmax=1 ymin=-1.3 ymax=1.4 nomi="x,Δp (Pa)" punti="0.125,1,pieno;0.625,1,pieno" segmenti="0.125,0,0.125,1;0.625,0,0.625,1" legenda="\Delta p(x)" titolo="Momentanprofil. Zwei aufeinanderfolgende Maxima haben den Abstand $0{,}50\,\mathrm m$."}
:::

:::osservazione
An einer ruhenden Grenzfläche schwingen beide Medien mit derselben, von der Quelle vorgegebenen Frequenz. Aus $\lambda=\dfrac{u}{f}$ folgt, dass sich die Wellenlänge im gleichen Verhältnis ändert wie $u$. Gilt $u_2=3u_1$, so folgt $\lambda_2=3\lambda_1$. Die gemeinsame Frequenz sorgt dafür, dass sich die Verdichtungen im zweiten Medium an der Grenzfläche mit derselben Periodendauer wiederholen wie im ersten.
:::

:::esempio{titolo="Intervall der Hörfrequenzen"}
Das menschliche Ohr spürt Geräusche von etwa $20\,\mathrm{Hz}$ bis etwa $20\,000\,\mathrm{Hz}$. In der Luft, mit $u=340\,\mathrm{m/s}$, die entsprechenden Wellenlängen sind
$$
\lambda_{\max}=\frac{340}{20}\,\mathrm m=17\,\mathrm m,\qquad
\lambda_{\min}=\frac{340}{20\,000}\,\mathrm m=0{,}017\,\mathrm m.
$$
Die hörbaren Wellenlängen reichen daher von $1{,}7\,\mathrm{cm}$ bis $17\,\mathrm m$, da bei der festgelegten Geschwindigkeit $\lambda$ umgekehrt proportional zu $f$ ist.
:::

:::attenzione
Ein Diagramm von $\Delta p$ in Funktion von $x$ liefert Längen, nicht haltbar. Wenn zwei Maximalwerte $0{,}50\,\mathrm m$ sind, ist diese Zahl eine Wellenlänge und wird in Metern gelesen. Die Periode wird mit $T=\dfrac{\lambda}{u}=\dfrac{0{,}50}{340}\,\mathrm s\simeq1{,}47\,\mathrm{ms}$ erreicht.
:::


## Tonhöhe, Klangfarbe und Amplitude

:::definizione{#caratteri-suono titolo="Zeichen eines Tons"}
Die **Höhe** eines periodischen Tons ist mit der Grundfrequenz $f_1$ verbunden. Eine höhere Frequenz entspricht einem schärferen Ton. Der **Tymbro** hängt unter anderem vom Inhalt der Harmonien ab und davon, wie die Vibration beginnt und abnimmt.

Ein reiner Ton enthält nur eine Frequenz. Ein komplexer regelmäßiger Ton kann Komponenten auf Frequenzen $f_1$, $2f_1$, $3f_1$ usw. enthalten. Mit $f_1=200\,\mathrm{Hz}$ sind die zweite und dritte Harmonie $400\,\mathrm{Hz}$ und $600\,\mathrm{Hz}$.
:::

:::esempio{titolo="Gleiche Anmerkung, verschiedene Spektren"}
Zwei Instrumente haben Grundfrequenz $200\,\mathrm{Hz}$. Im ersten geht das Grundprinzip vor, im zweiten Teil hat die Komponente $400\,\mathrm{Hz}$ eine mit ihr vergleichbare Breite. Die beiden Klänge haben den gleichen grundlegenden und einen anderen Inhalt der Harmonien, so dass sie durch den Stempel erkannt werden können. Um die Note einer Oktave zu erhöhen, verdoppelt sich das Grundelement auf $400\,\mathrm{Hz}$ und die Frequenz der Harmonien bewegt sich in demselben Verhältnis.
:::

:::esempio{titolo="Wellenform mit einer zweiten Harmonie"}
Sie addieren einen Ton von $200\,\mathrm{Hz}$ und einen Ton von $400\,\mathrm{Hz}$ mit einer Breite von der Hälfte. Die Zeit der Summe ist $5\,\mathrm{ms}$, wie die der grundlegenden. Nach $5\,\mathrm{ms}$ hat die erste Komponente einen Zyklus und die zweite zwei durchlaufen, so dass das Signal wiederholt wird. Die Höhe bleibt die von $200\,\mathrm{Hz}$ und ändert das Profil des Signals, das heißt der Stempel.

::grafico{f="sin(2*pi*x/5);sin(2*pi*x/5)+0.5*sin(4*pi*x/5)" xmin=0 xmax=10 ymin=-1.9 ymax=1.9 nomi="t,Δp" legenda="f_1;f_1+f_2" titolo="Druck als Funktion von $t$ (in ms). Grundschwingung bei $200\,\mathrm{Hz}$ allein und mit der zweiten Harmonischen bei $400\,\mathrm{Hz}$. Die Periodendauer ist in beiden Fällen $5\,\mathrm{ms}$."}
:::


:::osservazione
Die Druckbreite ist eine in Pascal messbare körperliche Größe. Das Volumengefühl hängt auch von der Frequenz und der Reaktion des Ohrs ab. Der Dezibel-Wert quantifiziert ein Intensitätsverhältnis zu einer festgelegten Referenz.
:::

## Intensität und Punktquellen

:::definizione{#intensita titolo="Leistung je Flächeneinheit"}
Die **Schallintensität** $I$ ist die durchschnittliche Leistung, die durch eine Fläche verläuft, die senkrecht zur Ausbreitung verläuft, geteilt durch die Fläche. Es wird im $\mathrm{W/m^2}$ gemessen. Für eine isotrope Punktquelle im freien Feld ohne Absorption wird jede Kugel, die auf die Quelle zentriert ist, von derselben Leistung $P$ durchquert. Da die Kugel des Radius $r$ Fläche $4\pi r^2$,
$$
I=\frac{P}{4\pi r^2}.
$$

Die Intensität ist gleichmäßig auf der Kugel, weil die Quelle Isotrop ist. Wenn sich die Entfernung verdoppelt, wird der Vierfachbereich und die gleiche Leistung auf eine Fläche verteilt, die viermal so groß ist. Die Intensität wird also zu einem Viertel. In einer geschlossenen Umgebung können die Reflexionen an den Wänden diese Abhängigkeit von der Entfernung verändern.
:::

:::esempio{titolo="Zwei-Distanz-Intensität"}
Für $P=1{,}0\,\mathrm W$ und $r=2{,}0\,\mathrm m$ erhält man
$$
I_2=\frac{1{,}0}{4\pi\cdot 2{,}0^2}\,\mathrm{W/m^2}
\simeq 1{,}99\cdot 10^{-2}\,\mathrm{W/m^2}.
$$
A $4{,}0\,\mathrm m$ beträgt $\dfrac{I_2}{4}\simeq 4{,}97\cdot10^{-3}\,\mathrm{W/m^2}$. Die Kurve zeigt das Verhältnis zum Wert bei $1\,\mathrm m$, also sind die markierten Werte addimensional.

::grafico{f="1/x^2" xmin=0.85 xmax=5 ymin=0 ymax=1.3 nomi="r,I/I₁" punti="1,1,pieno;2,0.25,pieno;4,0.0625,pieno" legenda="I(r)/I_1" titolo="Im freien Schallfeld ist $I_1$ die Intensität bei $1\,\mathrm m$. Die Werte bei $2\,\mathrm m$ und $4\,\mathrm m$ betragen $\dfrac{I_1}{4}$ bzw. $\dfrac{I_1}{16}$."}
:::

:::osservazione
Für eine harmonische progressive Welle in der gleichen Mitte, ist $I$ proportional zum Quadrat der Druckbreite. Die Amplitude verdoppeln, vervierfacht dann die Intensität. Dieser Bericht vergleicht zwei Weiten. Das Gesetz $\dfrac{P}{4\pi r^2}$ beschreibt, wie sich die Intensität ändert, wenn man die Entfernung zu einer festen Leistung ändert.
:::

:::osservazione{titolo="Gleiche Leistung auf verschiedenen Kugeln"}
Zwischen zwei konzentrischen Kugeln wird die Energie nicht absorbiert, so dass die Leistung $P$, die die Kugel des Radius $r$ durchquert, auch die Leistung des Radius $2r$ durchläuft. Die Flächen sind $4\pi r^2$ und $16\pi r^2$, also $I_1=\dfrac{P}{4\pi r^2}$ und $I_2=\dfrac{P}{16\pi r^2}=\dfrac{I_1}{4}$.

::grafico{curve="cos(t),sin(t),0,6.2832;2*cos(t),2*sin(t),0,6.2832" assi=0 uguale=1 xmin=-2.6 xmax=2.6 ymin=-2.4 ymax=2.4 punti="0,0,pieno,S" vettori="0,0,0.71,0.71,r;0,0,-1.41,1.41,2r" unicolore=1 titolo="Durch die Kugelflächen mit den Radien $r$ und $2r$ tritt dieselbe Leistung $P$. Ihre Flächeninhalte betragen $4\pi r^2$ und $16\pi r^2$."}
:::

:::esempio{titolo="Leistung einer Quelle von einer Messung"}
A $10\,\mathrm m$ aus einer Isotropen Quelle, im freien Feld, ein Mikrofon misst $I=2{,}0\cdot10^{-6}\,\mathrm{W/m^2}$. Die Kugel des Radius $10\,\mathrm m$ hat $4\pi\cdot10^2\,\mathrm{m^2}$, also
$$
P=I\cdot4\pi r^2=2{,}0\cdot10^{-6}\cdot4\pi\cdot10^2\,\mathrm W\simeq2{,}5\cdot10^{-3}\,\mathrm W.
$$
Die Quelle sendet etwa $2{,}5\,\mathrm{mW}$.
:::


## Schallpegel in Dezibel

:::definizione{#decibel titolo="Logarithmische Intensitätsskala"}
Der **Schaustärkepegel** $\beta$ vergleicht die gemessene Intensität $I$ mit der Referenzintensität $I_0=10^{-12}\,\mathrm{W/m^2}$.
$$
\beta=10\log_{10}\!\left(\frac{I}{I_0}\right)\,\mathrm{dB}.
$$
Das Verhältnis innerhalb des Logarithmus ist adimensional. Für $I=10^{-6}\,\mathrm{W/m^2}$ ist es $\dfrac{I}{I_0}=10^6$, also $\beta=60\,\mathrm{dB}$ wert. Um die Intensität zu ermitteln, teilt man zuerst den numerischen Wert der Ebene, ausgedrückt in Dezibel, durch $10$ und dann $10$ zu diesem Exponent.
$$
I=I_0\,10^{\frac{\beta}{10\,\mathrm{dB}}}.
$$
:::

::::teorema{#confronto-livelli titolo="Unterschied zwischen den Ebenen"}
Die Bezugnahme wird vereinfacht, indem zwei Ebenen, die auf denselben $I_0$ Bezug genommen werden, gestrichen werden.
$$
\beta_2-\beta_1=10\log_{10}\!\left(\frac{I_2}{I_1}\right)\,\mathrm{dB}.
$$
Ein Faktor $10$ in der Intensität fügt $10\,\mathrm{dB}$ hinzu. Ein Faktor $2$ fügt etwa $3{,}01\,\mathrm{dB}$ hinzu. Für eine ideale Punktquelle, doppelten Abstand $\dfrac{I_2}{I_1}=\dfrac14$, dann sinkt der Level um etwa $6{,}02\,\mathrm{dB}$.

:::dimostrazione
Der Unterschied zwischen den beiden Logarithmen ist der Logarithmus des Quotienten. Da $\dfrac{\frac{I_2}{I_0}}{\frac{I_1}{I_0}}=\dfrac{I_2}{I_1}$ das Ergebnis nur vom Intensitätsverhältnis abhängt.
:::
::::

:::esempio{titolo="Extreme Stufen der Skala"}
Wenn $I=I_0$ das Verhältnis $1$ und $\beta=10\log_{10}1=0\,\mathrm{dB}$ beträgt, entspricht das Nullniveau der Bezugsintensität. Wenn $I=1\,\mathrm{W/m^2}$ das Verhältnis $\dfrac{1}{10^{-12}}=10^{12}$ und $\beta=10\cdot12\,\mathrm{dB}=120\,\mathrm{dB}$ wert ist. Ein Bereich von zwölf Größenordnungen in der Intensität nimmt dann $120$ Einheiten auf der Dezibelskala ein.
:::

:::esempio{titolo="Zwei unabhängige Quellen"}
Ein Mikrofon misst $50\,\mathrm{dB}$ mit der ersten Quelle und $60\,\mathrm{dB}$ mit der zweiten. Bei unabhängigen Quellen werden die durchschnittlichen Intensitäten addiert. Der Unterschied von $10\,\mathrm{dB}$ gibt $I_1=\dfrac{I_2}{10}$, dann $I_{\mathrm{tot}}=1{,}1I_2$. Die Gesamthöhe ergibt sich aus dem höchsten Faktor, indem man den Beitrag des Faktors $1{,}1$ hinzufügt.
$$
\beta_{\mathrm{tot}}=60\,\mathrm{dB}+10\log_{10}(1{,}1)\,\mathrm{dB}\simeq60{,}4\,\mathrm{dB}.
$$
Der Beitrag der schwächsten Quelle ist gering, weil das Mikrofon ein Zehntel der anderen Intensität hat.
:::

:::attenzione
Zwei Quellen, die mit festgelegten Phasen übereinstimmen, erfordern eine Addition der Störungen vor der Berechnung der Intensität. Zwei Wellen gleicher Breite, die im Phasenwiderstand ankommen, können an der Stelle nichts geben. Die Verdoppelung der Intensität gilt für zwei unabhängige Beiträge mit gleicher durchschnittlicher Intensität.
:::

:::attenzione
Die Dezibel-Levels addieren nicht. Zwei unabhängige Quellen, die jeweils $60\,\mathrm{dB}$ produzieren, haben eine Gesamtintensität von $2I$, so dass die Ebene $60\,\mathrm{dB}+10\log_{10}2\,\mathrm{dB}\simeq63{,}0\,\mathrm{dB}$ und nicht $120\,\mathrm{dB}$.
:::

:::richiamo{titolo="Logarithmus eines Produkts"}
Für $a>0$ und $b>0$ hat man $\log_{10}(ab)=\log_{10}a+\log_{10}b$.
:::

::::teorema{#sorgenti-uguali titolo="N-Level der gleichen Quellen"}
Es sind $N$ unabhängige Quellen, von denen jede allein an dem betreffenden Punkt den Level $\beta_1$ produziert. Insgesamt
$$
\beta_N=\beta_1+10\log_{10}N\,\mathrm{dB}.
$$
Mit $N=10$ steigt der Level um $10\,\mathrm{dB}$, mit $N=100$ von $20\,\mathrm{dB}$. Zehn Menschen, die jeweils zu $60\,\mathrm{dB}$ sprechen, produzieren dann $70\,\mathrm{dB}$.

:::dimostrazione
Die Quellen sind unabhängig, also die durchschnittlichen Intensitäten addieren sich $I_N=N I_1$. Das Gesamtniveau beträgt dann $\beta_N=10\log_{10}\dfrac{N I_1}{I_0}$. Der Logarithmus eines Produkts mit $a=N$ und $b=\dfrac{I_1}{I_0}$, beide positiv, wird angewendet und wird gewonnen
$$
\beta_N=10\log_{10}N+10\log_{10}\frac{I_1}{I_0}=\beta_1+10\log_{10}N.
$$
:::
::::

::::teorema{#livello-distanza titolo="Entfernungsebene außer Quelle"}
Für eine isotrope Punktquelle im freien Feld, wenn in der Entfernung $r_1$ Die Ebene ist $\beta_1$, in der Entfernung $r_2$ Die Ebene ist
$$
\beta_2=\beta_1-20\log_{10}\frac{r_2}{r_1}\,\mathrm{dB}.
$$
Jede Verdopplung der Entfernung verringert die Höhe um $20\log_{10}2\simeq6{,}02\,\mathrm{dB}$. Die Formel ermöglicht es, die Ebene in einer beliebigen Entfernung vorherzusagen, wenn man eine in einer bestimmten Entfernung kennt.

:::dimostrazione
Die Intensitätsformel hat $\dfrac{I_2}{I_1}=\dfrac{\frac{P}{4\pi r_2^2}}{\frac{P}{4\pi r_1^2}}=\left(\dfrac{r_1}{r_2}\right)^2$. Der Unterschied zwischen den Ebenen ist daher $\beta_2-\beta_1=10\log_{10}\left(\dfrac{r_1}{r_2}\right)^2\,\mathrm{dB}$. Der Logarithmus einer Leistung ist der Logarithmus der Basis, also $\beta_2-\beta_1=20\log_{10}\dfrac{r_1}{r_2}\,\mathrm{dB}$. Da $\log_{10}\dfrac{r_1}{r_2}=-\log_{10}\dfrac{r_2}{r_1}$, erhalten Sie die Formel.
:::
::::

:::esempio{titolo="Höhe der Entfernungen"}
Ein $1\,\mathrm m$ Mikrofon aus einer Punktquelle misst $90\,\mathrm{dB}$. A $8\,\mathrm m$ Level ist
$$
\beta_8=90\,\mathrm{dB}-20\log_{10}8\,\mathrm{dB}\simeq(90-18{,}06)\,\mathrm{dB}\simeq71{,}9\,\mathrm{dB}.
$$
Die gleiche Berechnung ergibt $83{,}98\,\mathrm{dB}$ bis $2\,\mathrm m$ und $77{,}96\,\mathrm{dB}$ bis $4\,\mathrm m$.

::grafico{f="90-20*log(x)/log(10)" xmin=0.8 xmax=9 ymin=65 ymax=95 nomi="r,β" punti="1,90,pieno;2,83.98,pieno;4,77.96,pieno;8,71.94,pieno" legenda="\beta(r)" titolo="Pegel $\beta$ (in dB) im Abstand $r$ (in m) von einer Punktquelle mit $90\,\mathrm{dB}$ bei $1\,\mathrm m$. Bei jeder Verdopplung des Abstands sinkt der Pegel um etwa $6\,\mathrm{dB}$."}
:::


## Echo und Schwebungen

:::teorema{#eco titolo="Zeit für Hin- und Rückweg"}
In der Größe eines Echos mit Quelle und Empfänger an der gleichen Stelle, der Impuls geht durch die Entfernung $d$ von der Wand zweimal. Wenn die Geschwindigkeit konstant ist,
$$
\Delta t=\frac{2d}{u},\qquad d=\frac{u\Delta t}{2}.
$$
Mit $\Delta t=0{,}40\,\mathrm s$ und $u=340\,\mathrm{m/s}$ der gesamte Messweg $136\,\mathrm m$, dann ist die Wand von $68\,\mathrm m$. Wenn zwei Mikrofone dieselbe direkte Front entlang einer Halbebene von der Quelle aus aufnehmen, entspricht der Zeitunterschied einem Weg, der nur ein Weg ist.
:::

:::osservazione{titolo="Wenn das Echo deutlich ist"}
Das menschliche Ohr spürt zwei kurze Geräusche getrennt, die mindestens $0{,}1\,\mathrm s$ entfernt ankommen. Mit $u=340\,\mathrm{m/s}$ wird das Echo also von dem direkten Klang unterschieden, wenn $\Delta t=\dfrac{2d}{u}\ge0{,}1\,\mathrm s$, d.h. wenn $d\ge\dfrac{340\cdot0{,}1}{2}\,\mathrm m=17\,\mathrm m$. Für eine nähere Wand wird der Reflexton in die direkte Richtung geschoben und als Verlängerung wahrgenommen.
:::

:::esempio{titolo="Impulsposition im Zeitverlauf"}
Eine Wand ist $68\,\mathrm m$ und der Impuls beginnt von $x=0$ bis $t=0$. Bis zur Wand wächst die Position mit $340\,\mathrm{m/s}$ Geschwindigkeit, dann erreicht sie nach $\dfrac{68}{340}\,\mathrm s=0{,}20\,\mathrm s$. Nach dem Nachdenken wird die Position mit der gleichen Geschwindigkeit und kehrt zurück $x=0$ nach anderen $0{,}20\,\mathrm s$, d.h. a $\Delta t=0{,}40\,\mathrm s$.

::grafico{f="68-abs(68-340*x)" xmin=0 xmax=0.4 ymin=-10 ymax=90 nomi="t,x" asintoti="y=68" punti="0.2,68,pieno,P;0.4,0,pieno" segmenti="0.2,0,0.2,68" legenda="x(t)" titolo="Position $x$ (in m) des Impulses zur Zeit $t$ (in s). Die Wand $P$ liegt bei $68\,\mathrm m$. Der Impuls kehrt nach $x=0$ zurück zum Zeitpunkt $t=0{,}40\,\mathrm s$."}
:::


:::definizione{#battimenti titolo="Näher frequentiert"}
**Tapes** sind maximale und minimale regelmäßige Amplituden, die aus zwei Tönen naher Frequenzen und vergleichbarer Breite entstehen. Wenn die Frequenzen $f_1$ und $f_2$ betragen, ist die Frequenz der maximalen Intensität
$$
f_b=|f_1-f_2|.
$$
Die beiden Schwingungen verstärken sich, wenn sie in der Phase sind. Da jede einzelne Schleife $f_i$ Zyklen pro Sekunde sammelt, ändert sich der Unterschied zwischen ihren Zykluszahlen um $|f_1-f_2|$ pro Sekunde. Bei jeder Änderung eines ganzen Zyklus kehren die Schwingungen in die Phase zurück und treten wieder auf ein Maximum.

Mit $f_1=440\,\mathrm{Hz}$ und $f_2=444\,\mathrm{Hz}$ Wir haben vier Maximalsätze pro Sekunde. Zwischen zwei aufeinander folgenden Maximen gehen $\dfrac14\,\mathrm s$. Der Ton ist in der Nähe der durchschnittlichen Frequenz $442\,\mathrm{Hz}$.
:::

:::esempio{titolo="Höchste Hanghöhe"}
In der Grafik sind zwei Schwingungen von $9\,\mathrm{Hz}$ und $10\,\mathrm{Hz}$ addiert. Die Breite beträgt höchstens $t=0$, $1\,\mathrm s$ und $2\,\mathrm s$. Die schnellen Schwingungen zwischen zwei Maximen gehören zum Ton, während der Abstand von $1\,\mathrm s$ zwischen den Maximen die Zeit des Schlages ist.

::grafico{f="cos(18*pi*x)+cos(20*pi*x);2*abs(cos(pi*x));-2*abs(cos(pi*x))" xmin=0 xmax=2 ymin=-2.3 ymax=2.5 nomi="t,Δp (Pa)" legenda="\Delta p(t);+2\lvert\cos(\pi t)\rvert;-2\lvert\cos(\pi t)\rvert" titolo="Aufeinanderfolgende Maxima der Einhüllenden haben den Abstand $1\,\mathrm s$."}
:::

:::richiamo{titolo="Summenformel für Kosinuswerte"}
Für jedes Paar Winkel $\alpha$ und $\beta$, $\cos\alpha+\cos\beta=2\cos\dfrac{\alpha-\beta}{2}\cos\dfrac{\alpha+\beta}{2}$.
:::

::::teorema{#inviluppo-battimenti titolo="Die Entwicklung zweier naher Töne"}
Zwei Töne gleicher Amplitude $A$ und Frequenzen $f_1$ und $f_2$ geben an einem festen Punkt den Druck
$$
\Delta p(t)=A\cos(2\pi f_1t)+A\cos(2\pi f_2t)=2A\cos\bigl(\pi(f_1-f_2)t\bigr)\cos\bigl(\pi(f_1+f_2)t\bigr).
$$
Der zweite Kosino schwingt mit der mittleren Frequenz $\dfrac{f_1+f_2}{2}$ und der Faktor $2A\left|\cos\bigl(\pi(f_1-f_2)t\bigr)\right|$ ist seine Amplitude, die $|f_1-f_2|$ maximale pro Sekunde hat. Mit $f_1=440\,\mathrm{Hz}$ und $f_2=444\,\mathrm{Hz}$ Die Breite ist $2A|\cos(4\pi t)|$, nichts für $t=\dfrac18\,\mathrm s$ und höchstens $\dfrac14\,\mathrm s$.

:::dimostrazione
Es gilt die Formel der Prostapherese mit $\alpha=2\pi f_1t$ und $\beta=2\pi f_2t$, und Sie erhalten die gleiche schriftliche. Da $|f_1-f_2|$ im Vergleich zu $\dfrac{f_1+f_2}{2}$ gering ist, variiert der erste Faktor langsam von der zweiten und bestimmt die Amplitude. Das Argument $\pi|f_1-f_2|t$ steigt um $\pi$, wenn $t$ um $\dfrac{1}{|f_1-f_2|}$ erhöht wird, und der Betrag des Kosinus hat $\pi$ im Thema. Die Breite wiederholt sich also mit der Periode $\dfrac{1}{|f_1-f_2|}$, d.h. die Frequenz der Höchstsätze beträgt $|f_1-f_2|$.
:::
::::


## Resonanz in Schallrohren

:::teorema{#tubi titolo="Rohre, offen und geschlossen, an einem Ende"}
Die Resonanz wird beobachtet, wenn die Erregungsfrequenz nahe einer eigenen Frequenz des Rohres liegt. Die Reflexionen an den beiden Extremen erzeugen eine stationäre Welle. Die Punkte, die stehen bleiben, heißen **Bewegungsknoten** und die Punkte mit der größten Breite **Bewegungsviertel**.

In einem gleichmäßigen Rohr sind die Bedingungen an den Extremen wie folgt:

- Die Wand ist geschlossen und verhindert die Längsbewegung der Luft, also gibt es einen Bewegungsknoten und einen Druckbauch.
- Der Druck ist im äußersten geöffneten Bereich nahe am Druck der Außenluft, also gibt es einen Druckknoten und einen Bewegungsbauch.

Für ein Rohr mit einer Länge von $L$, das an beiden Enden geöffnet ist, beträgt der Mindestabstand zwischen zwei Bauchmuskeln $\dfrac{\lambda}{2}$. Die folgenden Modi fügen weitere halbe Wellenlängen hinzu, so dass $L=\dfrac{n\lambda_n}{2}$ und die Frequenzen sind
$$
f_n=\frac{nu}{2L},\qquad n=1,2,3,\ldots
$$
Für ein Rohr, das an einem Ende verschlossen und offen ist, enthält der erste Weg ein Viertel der Wellenlänge, vom Knoten bis zum Bauch. Jede weitere Möglichkeit fügt eine halbe Wellenlänge hinzu. Die folgenden Zahlen folgen $L=\dfrac{(2n-1)\lambda_n}{4}$:
$$
f_n=\frac{(2n-1)u}{4L},\qquad n=1,2,3,\ldots
$$
Hier zählt $n$ die erlaubten Möglichkeiten in aufsteigender Reihenfolge. Der zweite Weg entspricht der dritten Harmonie, weil ihre Frequenz dreimal die Grundfrequenz ist. Die Korrektur der Enden und die Verluste werden vernachlässigt.
:::

:::esempio{titolo="Die Länge eines Rohres von 0,85 m"}
Mit $L=0{,}85\,\mathrm m$ und $u=340\,\mathrm{m/s}$ das Rohr offen für die beiden Extreme ist entscheidend $200\,\mathrm{Hz}$. Ein Ende schließt, erscheint die Null-Bewegungs-Bindung. Die Länge des Grundsteins wechselt von $\lambda=2L$ zu $\lambda=4L$ und die Frequenz wechselt von $200\,\mathrm{Hz}$ zu $100\,\mathrm{Hz}$. Der nächste Weg enthält drei Viertel Wellenlänge, also ist es $300\,\mathrm{Hz}$ wert.

::grafico{curve="t,cos(pi*t/0.85),0,0.85;t,sin(pi*t/1.7),0,0.85;t,sin(3*pi*t/1.7),0,0.85" xmin=-0.03 xmax=0.92 ymin=-1.35 ymax=1.35 nomi="x,s/sₘₐₓ" segmenti="0.85,-1.13,0.85,1.13" legenda="\text{Offen, Mode 1};\text{Geschlossen, Mode 1};\text{Geschlossen, Mode 2}" titolo="Auslenkungsprofile zwischen $x=0$ und $x=0{,}85\,\mathrm m$. Das einseitig geschlossene Rohr hat einen Knoten bei $x=0$ und einen Schwingungsbauch am offenen Ende."}
:::

:::esempio{titolo="Länge eines Rohres für eine Datumsmeldung"}
Ein Rohr, das offen ist für zwei Extreme, muss $440\,\mathrm{Hz}$ sein. Aus der Formel mit $n=1$ ergibt sich $L=\dfrac{u}{2f_1}=\dfrac{340}{2\cdot440}\,\mathrm m\simeq0{,}386\,\mathrm m$. Mit einem geschlossenen Ende ist es $L=\dfrac{u}{4f_1}=\dfrac{340}{4\cdot440}\,\mathrm m\simeq0{,}193\,\mathrm m$ wert, das heißt die Hälfte.
:::

:::attenzione
In einem geschlossenen Schlauch ist die Frequenz $2f_1$ nicht ihre eigene Frequenz. Mit $f_1=100\,\mathrm{Hz}$ sind die Resonanzen $100\,\mathrm{Hz}$, $300\,\mathrm{Hz}$, $500\,\mathrm{Hz}$, und ein Ton bei $200\,\mathrm{Hz}$ fällt zwischen den ersten beiden, ohne die Bedingung $L=\dfrac{(2n-1)\lambda}{4}$ zu erfüllen.
:::


## Doppler-Effekt

::::teorema{#doppler titolo="Quelle und Beobachter in Bewegung in Bezug auf das Medium"}
Der **Doppler-Effekt** wird berechnet, indem der Abstand zwischen zwei später emittierten Fronten und der Geschwindigkeit, mit der die Fronten den Beobachter erreichen, verglichen wird. Es sind $f$ die gesendete Frequenz, $u$ die Tongeschwindigkeit und $f'$ die empfangene Frequenz. Für Bewegungen entlang der Verbindungsleitung, in der Luft und mit subsonischen Geschwindigkeiten, ist es gültig
$$
f'=f\frac{u+v_o}{u-v_s}.
$$
Es wird $v_o>0$ genommen, wenn der Beobachter sich zur Quelle bewegt, und $v_s>0$, wenn die Quelle zum Beobachter bewegt. Die Geschwindigkeiten werden gemessen, bezogen auf die Luft. Wer sich entfernt, hat die entsprechende negative Komponente.

:::dimostrazione
In einer Ausgabezeit von $T=\dfrac1f$ steigt die erste Front um $uT$ und die Quelle geht auf den Beobachter von $v_sT$ vor. Die nächste Front beginnt mit einer fortgeschritteneren Position, so dass die Entfernung zwischen den beiden Fronten $\lambda'=(u-v_s)T$ ist. Wenn der Beobachter an die Fronten geht, ist die Geschwindigkeit $u+v_o$. Die Anzahl der Fronten, die in der zweiten erhalten werden, ist $\dfrac{u+v_o}{\lambda'}$, die die Formel gibt.
:::
::::

:::osservazione{titolo="Fronten vor und hinter der Quelle"}
In einer Periode von $T$ steigt jede Front um $uT$ und die Quelle von $v_sT$. Mit $v_s=\dfrac{u}{4}$ ist der Abstand zwischen den aufeinander folgenden Fronten $\left(u-\dfrac{u}{4}\right)T=\dfrac{3}{4}uT$ vor der Quelle und $\left(u+\dfrac{u}{4}\right)T=\dfrac{5}{4}uT$ hinter. Ein Beobachter, der vorn standhält, erhält die nächsten Fronten, also mehr als $f$. Hinter der Quelle erhält er mehr Abstand, also mit geringerer Frequenz.

::grafico{curve="3.6*cos(t),3.6*sin(t),0,3.1416;0.3+2.4*cos(t),2.4*sin(t),0,3.1416;0.6+1.2*cos(t),1.2*sin(t),0,3.1416" assi=0 uguale=1 xmin=-3.8 xmax=3.8 ymin=-0.8 ymax=3.8 punti="0.9,0,pieno" vettori="0.9,0,1.7,0" etichette="0.72,-0.5,S;0.2,0.4,v = u/4" unicolore=1 titolo="Wellenfronten im Zeitabstand $T$ einer Quelle $S$, die sich mit $v_s=\dfrac{u}{4}$ nach rechts bewegt (obere Halbebene). Vorne haben die Fronten den Abstand $\dfrac{3}{4}uT$, hinten $\dfrac{5}{4}uT$."}
:::

:::esempio{titolo="Gleiche Anfluggeschwindigkeit"}
Mit $f=600\,\mathrm{Hz}$ und $u=340\,\mathrm{m/s}$, eine Quelle, die zu $20\,\mathrm{m/s}$ zu einem festen Beobachter fährt produziert
$$
f'=600\frac{340}{340-20}\,\mathrm{Hz}=637{,}5\,\mathrm{Hz}.
$$
Wenn die Quelle fest ist und das gleiche Bewegung dem Beobachter gehört, ist der Abstand zwischen den Fronten der Ausgabe. Erhöht die Geschwindigkeit, mit der der Beobachter sie trifft, also
$$
f'=600\frac{340+20}{340}\,\mathrm{Hz}\simeq635{,}3\,\mathrm{Hz}.
$$
In beiden Fällen ist die Frequenz größer als die Frequenz, die ausgegeben wird. Die beiden Ergebnisse unterscheiden sich, weil die mobile Quelle die Fronten spaltet, während der mobile Beobachter das Tempo, mit dem er sie durchquert, ändert.
:::

:::esempio{titolo="Geschwindigkeit und Richtung wiedererlangen"}
Eine Quelle strahlt $500\,\mathrm{Hz}$ aus und ein Beobachter erhält $450\,\mathrm{Hz}$ mit $u=340\,\mathrm{m/s}$ in die Luft. Durch die Station $v_o=0$ und die Isolierung $v_s$ erhalten Sie
$$
v_s=u\left(1-\frac{f}{f'}\right)
=340\left(1-\frac{500}{450}\right)\,\mathrm{m/s}
\simeq-37{,}8\,\mathrm{m/s}.
$$
Das negative Vorzeichen zeigt, dass die Quelle sich entfernt. Eine Überprüfung wird durch die Beobachtung, dass $u-v_s>u$, dann die Formel muss geben $f'<f$.
:::

:::esempio{titolo="Die Ferne des Beobachters"}
Eine stillstehende Quelle sendet $1000\,\mathrm{Hz}$ aus und ein Beobachter entfernt sich bei $15\,\mathrm{m/s}$, dann $v_o=-15\,\mathrm{m/s}$ und $v_s=0$. Die Wellenlänge beträgt $\lambda=\dfrac{340}{1000}\,\mathrm m=0{,}34\,\mathrm m$ und die Fronten erreichen sie mit relativer Geschwindigkeit $340-15=325\,\mathrm{m/s}$. Er erhält $\dfrac{325}{0{,}34}\simeq956$ pro Sekunde, was mit dem Wert von
$$
f'=1000\,\frac{340-15}{340}\,\mathrm{Hz}\simeq955{,}9\,\mathrm{Hz}.
$$
:::

:::attenzione
Die Bewegung der Quelle verändert die empfangene Wellenlänge, während die Geschwindigkeit der Fronten in der Luft $u$ bleibt. Mit $f=600\,\mathrm{Hz}$ und $v_s=\dfrac{u}{4}$ es gilt $\lambda=0{,}567\,\mathrm m$ und $\lambda'=\dfrac{3}{4}\lambda=0{,}425\,\mathrm m$, also $f'=\dfrac{u}{\lambda'}=800\,\mathrm{Hz}$. Das Produkt $f'\lambda'=340\,\mathrm{m/s}$ ist immer noch $u$.
:::


## Vergleiche und Auswertung eines Experiments

:::osservazione{#misure titolo="Zu messende Größen"}
Für ein Echo werden die Sendezeiten und der Empfang eines Impulses verglichen. Bei den Schlägen wird der Intervall zwischen zwei maximalen Hanghöhen gemessen. Die Resonanz kann sich auf die Frequenz der Erregung und die Frequenzen, auf die das Rohr mit größerer Amplitude reagiert, auswirken. Im Doppler-Effekt werden die Frequenz und die empfangene Frequenz verglichen, während mindestens einer der beiden Körper im Bewegungsmodus ist.
:::

:::esempio{titolo="Abstand des Mikrofons und Bewegung des Mikrofons"}
Ein fester Ton von $500\,\mathrm{Hz}$ in der Luft mit $u=340\,\mathrm{m/s}$ hat eine Wellenlänge von $0{,}68\,\mathrm m$. Mit zwei Mikrofonen, die in anderen Entfernungen als dem Isotropen-Lautsprecher stehen, erhält das nächste Mikrofon das Signal später und misst eine geringere Intensität, aber es zeichnet die gleiche Frequenz auf. Ein Mikrofon, das sich dem Lautsprecher nähert, durchläuft die zweite Seite mehr Stirnen als ein Festhalten und misst eine höhere Frequenz.
:::
