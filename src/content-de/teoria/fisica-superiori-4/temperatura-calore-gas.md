---
titolo: "Temperatur, Wärme und ideale Gase"
sommario: "Thermisches Gleichgewicht, Ausdehnung, Energiebilanzen mit und ohne Phasenübergänge, Wärmeübertragung und ideale Gasgesetze."
---

## Temperatur und thermisches Gleichgewicht

:::definizione{#temperatura titolo="Temperatur und thermisches Gleichgewicht"}
Zwei Körper befinden sich im **thermischen Gleichgewicht**, wenn sie bei Kontakt über eine wärmedurchlässige Wand dieselbe Temperatur behalten. Der nullte Hauptsatz der Thermodynamik besagt, dass zwei Körper, die sich jeweils mit einem dritten Körper im thermischen Gleichgewicht befinden, auch miteinander im thermischen Gleichgewicht sind. Um die Temperatur eines Körpers zu messen, wartet man, bis das Thermometer mit ihm im thermischen Gleichgewicht ist. Die Messung gibt den Anfangszustand des Körpers gut wieder, wenn das Thermometer nur eine vernachlässigbar kleine Energiemenge aufnimmt oder abgibt.

$t$ sei der numerische Wert der Temperatur in Grad Celsius und $T$ sei ihr Wert in Kelvin. Die beiden Skalen haben Zugänge von der gleichen Größe, so
$$
T=t+273{,}15,
\qquad
T_2-T_1=t_2-t_1
$$
als Gleichheit zwischen numerischen Werten. So entspricht beispielsweise $20\,{}^\circ\mathrm C$ $293{,}15\,\mathrm K$, und eine Erhöhung um $20\,{}^\circ\mathrm C$ entspricht einer Erhöhung um $20\,\mathrm K$. Bei Standard-Atmosphärendruck schmilzt reines Wasser bei etwa $0\,{}^\circ\mathrm C$ und kocht bei etwa $100\,{}^\circ\mathrm C$.
:::

:::attenzione
Temperaturverhältnisse in den Gasgesetzen verwenden Kelvin. Wenn ein ideales Gas in einem versiegelten starren Behälter von $20$ bis $40\,{}^\circ\mathrm C$ geht, ist das Verhältnis von Enddruck zu Anfangsdruck
$$
\frac{p_2}{p_1}=\frac{313{,}15}{293{,}15}\simeq1{,}068.
$$
Der Blutdruck steigt um etwa $6{,}8\%$. Das Verhältnis $\dfrac{40}{20}$ würde eine Verdoppelung ergeben, weil es eine Skala verwendet, deren Null nicht absolut Null entspricht.
:::

:::esempio{titolo="Treppenkonvertierungen"}
Die Temperatur des menschlichen Körpers, $37\,{}^\circ\mathrm C$, entspricht $T=37+273{,}15=310{,}15\,\mathrm K$. Der flüssige Stickstoff kocht bei $77\,\mathrm K$, d.h. bei $t=77-273{,}15=-196{,}15\,{}^\circ\mathrm C$. Die absolute Null, $T=0\,\mathrm K$, ergibt $-273{,}15\,{}^\circ\mathrm C$.
:::

## Wärmeausdehnung von Körpern

:::teorema{#dilatazione titolo="Lineare und volumetrische Ausdehnung"}
$L_0$ sei die Anfangslänge eines ungezwungenen Stabes, und $\Delta T$ sei die Temperaturänderung, gleichmäßig entlang des Stabes. Der **Koeffizient der linearen Ausdehnung** $\alpha$, gemessen in $\mathrm{K^{-1}}$, ist die fraktionale Längenänderung pro Kelvin. Wenn $\alpha$ ungefähr konstant über das Temperaturintervall ist und $|\alpha\Delta T|$ im Vergleich zu $1$ klein ist, sind die Näherungswerte
$$
\Delta L=\alpha L_0\Delta T,
\qquad L=L_0(1+\alpha\Delta T).
$$
Für $\alpha>0$ ist das Vorzeichen $\Delta L$ das gleiche wie das von $\Delta T$. Das Modell beschreibt eine Stange, die frei zu verlängern oder zu verkürzen ist. Sind die Enden fixiert, verhindert die Beschränkung eine freie Ausdehnung und kann Spannungen im Stab erzeugen.

Für eine Volumenänderung, $\Delta V=\beta V_0\Delta T$, wobei $\beta$ der Koeffizient der volumetrischen Ausdehnung ist. In einem isotropen Festkörper verändern sich alle drei Dimensionen um den gleichen Faktor. Ein Würfel der Seitenlänge $L_0$ geht daher von Volumen $L_0^3$ bis Volumen $L_0^3(1+\alpha\Delta T)^3$. Die Erweiterung des Würfels gibt
$$
\frac{\Delta V}{V_0}
=3\alpha\Delta T+3(\alpha\Delta T)^2+(\alpha\Delta T)^3
\simeq3\alpha\Delta T.
$$
Die letzten beiden Terme sind im linearen Modell vernachlässigbar, also $\beta\simeq3\alpha$. Eine Flüssigkeit hat einen eigenen volumetrischen Ausdehnungskoeffizienten. Zwischen $0$ und $4\,{}^\circ\mathrm C$ sinkt das Wasservolumen mit steigender Temperatur.
:::

:::esempio{titolo="Verlängerung und Ablese der Steigung"}
Ein $2{,}0\,\mathrm m$ langer Stahlstab hat $\alpha=1{,}2\cdot10^{-5}\,\mathrm{K^{-1}}$. Wenn die Temperatur um $50\,\mathrm K$ steigt, verlängert sich der Stab um
$$
\Delta L=(1{,}2\cdot10^{-5})\cdot2{,}0\cdot50\,\mathrm m
=1{,}2\cdot10^{-3}\,\mathrm m
=1{,}2\,\mathrm{mm}.
$$
Die Steigung $\alpha L_0$ der Geraden gibt die Zunahme der Länge pro Kelvin. Ein Stab aus demselben Material, das doppelt so lang war, würde den doppelten Hang geben.

::grafico{f="0.024*x" punti="50,1.2,pieno" xmin=-7 xmax=63 ymin=-0.2 ymax=2 nomi="ΔT,ΔL (mm)" titolo="Beim Stab der Aufgabe beträgt die Steigung 0,024 mm pro Kelvin"}
:::

:::esempio{titolo="Schienenausdehnungsverbindungen"}
Eine Stahlschiene $12\,\mathrm m$ lang geht von $-5\,{}^\circ\mathrm C$ bis $35\,{}^\circ\mathrm C$, also $\Delta T=40\,\mathrm K$. Mit $\alpha=1{,}2\cdot10^{-5}\,\mathrm{K^{-1}}$ gilt
$$
\Delta L=(1{,}2\cdot10^{-5})\cdot12\cdot40\,\mathrm m=5{,}76\cdot10^{-3}\,\mathrm m.
$$
Der Raum zwischen zwei aufeinanderfolgenden Schienen muss daher mindestens $5{,}76\,\mathrm{mm}$ betragen, da sich die Enden während der Heizung nicht berühren.
:::

:::osservazione
Ein Hohlraum in einer Platte dehnt sich aus, als ob er aus dem gleichen Material wie die Platte wäre. Für ein rundes Loch mit einem Durchmesser von $d_0=20{,}0\,\mathrm{mm}$ in einer Aluminiumfolie, mit $\alpha=2{,}4\cdot10^{-5}\,\mathrm{K^{-1}}$, erwärmt von $100\,\mathrm K$, erhöht sich der Durchmesser um
$$
\Delta d=(2{,}4\cdot10^{-5})\cdot20{,}0\cdot100\,\mathrm{mm}=0{,}048\,\mathrm{mm}.
$$
Jedes auf der Platte gezeichnete Segment, einschließlich des Lochdurchmessers, ändert sich um den gleichen Faktor $\alpha\Delta T$, so dass das Loch zusammen mit der Platte vergrößert wird.
:::

:::attenzione
Die relative Volumenänderung ist das Dreifache der relativen Längenänderung. Mit $\alpha\Delta T=4{,}8\cdot10^{-4}$ erhöht sich die Länge einer Stange im Verhältnis von $4{,}8\cdot10^{-4}$, während ein Block des gleichen Materials von Volumen $1000\,\mathrm{cm^3}$ um $3\cdot4{,}8\cdot10^{-4}=1{,}44\cdot10^{-3}$, d.h. um $1{,}44\,\mathrm{cm^3}$ erhöht. Wenn man $\alpha$ anstelle von $\beta=3\alpha$ verwendet, wäre $0{,}48\,\mathrm{cm^3}$ ein Drittel des korrekten Wertes.
:::

## Wärme und Wärmekapazität

:::definizione{#calorimetria titolo="Spezifische Wärme und Wärmekapazität"}
**Wärme** ist Energie, die durch einen Temperaturunterschied übertragen wird und in Joule gemessen wird. Die von einem Körper aufgenommene Wärme ist positiv und die von ihm freigesetzte Wärme negativ. Die innere Energie ist im Gegensatz zur Wärme eine Eigenschaft des Zustandes des Körpers.

für einen Stoff der Masse $m$, der in derselben Phase bleibt, mit einer ungefähr konstanten spezifischen Wärmekapazität $c$ und unter den Bedingungen, für die dieser Wert $c$ gilt,
$$
Q=mc(T_f-T_i),\qquad C=mc.
$$
Die **spezifische Wärmekapazität** $c$ ist die Energie, die benötigt wird, um die Temperatur eines Kilogramms der Substanz unter diesen Bedingungen um einen Kelvin zu erhöhen. Die **Wärmekapazität** $C$ bezieht sich auf den ganzen Körper. Die entsprechenden Einheiten sind $\mathrm{J/(kg\,K)}$ und $\mathrm{J/K}$. Für gleiche Mengen an absorbierter Wärme zeigt $\Delta T=\dfrac QC$, dass sich der Körper mit geringerer Wärmekapazität um eine größere Menge erwärmt.
:::

:::esempio{titolo="Energieaufnahme und Heizzeit"}
Sie erwärmen $0{,}50\,\mathrm{kg}$ Wasser von $10\,\mathrm K$, mit $c=4180\,\mathrm{J/(kg\,K)}$. Wir brauchen $Q=0{,}50\cdot4180\cdot10\,\mathrm J=20\,900\,\mathrm J$. Wenn das Wasser Energie mit einer konstanten Geschwindigkeit von $1000\,\mathrm{J/s}$ erhält, ist die Zeit erforderlich
$$
\Delta t=\frac QP=\frac{20\,900}{1000}\,\mathrm s=20{,}9\,\mathrm s.
$$
Die Energie, die verwendet wird, ist die Energie, die an das Wasser geliefert wird.
:::

:::teorema{#equilibrio-calorimetrico titolo="Kalorimetrische Bilanz"}
$C_h$ und $C_c$ seien die Wärmekapazitäten von zwei Körpern, und $t_h>t_c$ seien ihre Anfangstemperaturen. Wenn das System isoliert ist, sind Austausche auf Wärme beschränkt, und keine Körper ändert Phase, die Energie, die durch den wärmeren Körper freigesetzt wird, wird vom kühleren Körper absorbiert. Bei ihrer gemeinsamen Endtemperatur $t_f$,
$$
C_h(t_f-t_h)+C_c(t_f-t_c)=0.
$$
$t_f$ wird gesammelt
$$
t_f=\frac{C_ht_h+C_ct_c}{C_h+C_c}.
$$
Dies ist ein gewichtetes Mittel mit positiven Gewichten, also $t_c<t_f<t_h$.

Wenn der Behälter eine beträchtliche Wärmekapazität $C_r$ hat und sich zunächst bei $t_r$ befindet, fügen Sie $C_r(t_f-t_r)$ in die Waage. Die Endtemperatur bewegt sich in Richtung $t_r$ im Vergleich zum Wert, der ohne den Behälter berechnet wurde, da der gewichtete Mittelwert jetzt das Gewicht $C_r$ einschließt.
:::

:::esempio{titolo="Gleiche Energie, verschiedene Stoffe"}
Sie liefern $10\,\mathrm{kJ}$ zu $1{,}0\,\mathrm{kg}$ Wasser und $1{,}0\,\mathrm{kg}$ aus Kupfer, mit $c_{\mathrm{rame}}=385\,\mathrm{J/(kg\,K)}$. Ab $\Delta T=\dfrac{Q}{mc}$ erhält man
$$
\Delta T_{\mathrm{acqua}}=\frac{10\,000}{1{,}0\cdot4180}\,\mathrm K\simeq2{,}4\,\mathrm K,
\qquad
\Delta T_{\mathrm{rame}}=\frac{10\,000}{1{,}0\cdot385}\,\mathrm K\simeq26{,}0\,\mathrm K.
$$
Für gleiche Masse und gleiche Energie absorbiert, ist der Temperaturanstieg von Kupfer etwa elfmal so hoch wie von Wasser, weil seine spezifische Wärmekapazität etwa elfmal kleiner ist.
:::

:::attenzione
Die Endtemperatur eines Gemisches entspricht nur dann dem arithmetischen Mittel der Anfangstemperaturen, wenn die beiden Wärmekapazitäten gleich sind. Wenn man $0{,}20\,\mathrm{kg}$ Wasser bei $60\,{}^\circ\mathrm C$ und $0{,}30\,\mathrm{kg}$ bei $20\,{}^\circ\mathrm C$ mischt, ist die spezifische Wärme gleich und vereinfacht sich. Der Haushalt gibt $t_f=\dfrac{0{,}20\cdot60+0{,}30\cdot20}{0{,}20+0{,}30}\,{}^\circ\mathrm C=36\,{}^\circ\mathrm C$, während das arithmetische Mittel $40\,{}^\circ\mathrm C$ geben würde. Die kalte Masse ist größer und wiegt im Mittel mehr.
:::

:::esempio{titolo="Endtemperatur bei unterschiedlicher Kaltmasse"}
$0{,}20\,\mathrm{kg}$ Wasser wird bei $60\,{}^\circ\mathrm C$ in eine Masse von $x$ Wasser bei $20\,{}^\circ\mathrm C$ gegeben, wobei $x$ in Kilogrammen ausgedrückt wird. Die kalorimetrische Balance ergibt
$$
t_f(x)=\frac{0{,}20\cdot60+20\,x}{0{,}20+x}\,{}^\circ\mathrm C.
$$
Für $x=1{,}0$ ergibt sich daraus $\dfrac{32}{1{,}2}\,{}^\circ\mathrm C\simeq26{,}7\,{}^\circ\mathrm C$. Mit $x$ steigt die Endtemperatur und nähert sich $20\,{}^\circ\mathrm C$ ohne sie zu erreichen, weil die kalte Masse viel größer wird als die heiße. $x$ neigt zu Null, es neigt zu $60\,{}^\circ\mathrm C$.

::grafico{f="(12+20*x)/(0.2+x)" punti="0.3,36,pieno,36 °C" xmin=0 xmax=2 ymin=10 ymax=60 nomi="x,t" titolo="Endtemperatur $t_f$ in Grad Celsius als Funktion der Masse $x$ in Kilogramm des Wassers bei $20\,{}^\circ\mathrm C$"}
:::

## Phasenübergänge

:::definizione{#calore-latente titolo="Latte Wärme und Heizkurve"}
Beim Gleichgewichtsdruck schmilzt eine reine Substanz bei einer festen Temperatur. Während feste und flüssige koexistieren, verwandelt die absorbierte Energie einen Teil des Feststoffs in Flüssigkeit. Der **spezifische latente Schmelzwärmer** $\ell_f$ ist die Energie pro umgewandelter Masseeinheit, also $Q=m_{\mathrm{fusa}}\ell_f$. Wenn dieselbe Masse einfriert, ist die Größe der Wärme, die freigesetzt wird, gleich. Die Beziehung gilt während der Phasenübergang. Intervalle, in denen eine Einphasenwärme mit $Q=mc\Delta T$ separat berechnet wird.

Um $0{,}10\,\mathrm{kg}$ Eis zu $0\,{}^\circ\mathrm C$ Wasser zu bringen, ist $20\,{}^\circ\mathrm C$ erforderlich
$$
\begin{aligned}
Q_{\mathrm{fus}}&=0{,}10\cdot334\,000\,\mathrm J=33\,400\,\mathrm J,\\
Q_{\mathrm{liq}}&=0{,}10\cdot4180\cdot20\,\mathrm J=8360\,\mathrm J,\\
Q&=41\,760\,\mathrm J.
\end{aligned}
$$
Die Wärme ist auch während des Kochens und der Kondensation. Die Verdampfung von der Oberfläche kann dagegen unterhalb der Siedetemperatur auftreten.
:::

:::esempio{titolo="Eisheizung, Schmelzen und Warmwasserbereitung"}
Für $1\,\mathrm{kg}$ Eis zunächst bei $-20\,{}^\circ\mathrm C$, mit $c_s=2100\,\mathrm{J/(kg\,K)}$, erreichen Sie $0\,{}^\circ\mathrm C$ nach Lieferung $42\,\mathrm{kJ}$. Das Schmelzen des ganzen Eises dauert weitere $334\,\mathrm{kJ}$, so dass das horizontale Segment endet, wenn die Gesamtwärme $376\,\mathrm{kJ}$ erreicht. Nach dem Schmelzen ist die Steigung $\dfrac{1}{mc}$, wo $c=4180\,\mathrm{J/(kg\,K)}$. Um $20\,{}^\circ\mathrm C$ zu erreichen, brauchen wir weitere $83{,}6\,\mathrm{kJ}$.

::grafico{linee="0,-20 42,0 376,0 459.6,20" punti="42,0,pieno,42 kJ;376,0,pieno,376 kJ" xmin=0 xmax=500 ymin=-25 ymax=25 nomi="Q,t (°C)" titolo="Das Schmelzen erfolgt zwischen 42 kJ und 376 kJ bei 0 °C"}
:::

:::esempio{titolo="Teilweise Fusion in einem isolierten Behälter"}
Es werden $0{,}20\,\mathrm{kg}$ Eis bei $0\,{}^\circ\mathrm C$ und $0{,}30\,\mathrm{kg}$ Wasser bei $40\,{}^\circ\mathrm C$ gemischt. Der Behälter ist isoliert und seine Wärmekapazität ist vernachlässigbar. Bevor Sie das Gleichgewicht schreiben, vergleichen Sie die Wärme, die das Wasser durch Kühlung auf $0\,{}^\circ\mathrm C$ mit der Wärme, die benötigt wird, um das ganze Eis zu schmelzen, freisetzen kann:
$$
Q_{\mathrm{disp}}=0{,}30\cdot4180\cdot40\,\mathrm J=50\,160\,\mathrm J,
\quad
Q_{\mathrm{fus}}=0{,}20\cdot334\,000\,\mathrm J=66\,800\,\mathrm J.
$$
Da $Q_{\mathrm{disp}}<Q_{\mathrm{fus}}$ sind beide Phasen im Gleichgewicht bei $0\,{}^\circ\mathrm C$. Die Eismasse, die geschmolzen ist $\dfrac{Q_{\mathrm{disp}}}{\ell_f}\simeq0{,}150\,\mathrm{kg}$, also bleiben es etwa $0{,}050\,\mathrm{kg}$ Eis.
:::

:::attenzione
Während des Schmelzens bleibt die Temperatur konstant, so dass die Formel $Q=mc\Delta T$ mit $\Delta T=0$ Null Wärme geben würde. Die Wärme, die vom Schmelzeis absorbiert wird, ist $m\ell_f$ für $0{,}10\,\mathrm{kg}$ $33\,400\,\mathrm J$ und dient zur Veränderung der Phase der Substanz.
:::

:::esempio{titolo="Wasserdampf"}
Die spezifische latente Wärme der Verdampfung des Wassers bei normalem Luftdruck beträgt $\ell_v=2{,}26\cdot10^{6}\,\mathrm{J/kg}$. Um in Dampf zu verwandeln $0{,}10\,\mathrm{kg}$ Wasser bereits $100\,{}^\circ\mathrm C$ müssen
$$
Q_{\mathrm{vap}}=0{,}10\cdot2{,}26\cdot10^6\,\mathrm J=2{,}26\cdot10^5\,\mathrm J,
$$
während zum Erhitzen der gleichen Masse von $0$ zu $100\,{}^\circ\mathrm C$ müssen $0{,}10\cdot4180\cdot100\,\mathrm J=4{,}18\cdot10^4\,\mathrm J$. Die Verdampfung erfordert somit etwa $5{,}4$ mal Heizenergie. In der Kondensation gibt der Dampf die gleiche Energie ab.
:::

:::richiamo{titolo="Kontrastierte Schmelzwärme und spezifische Wärme"}
Eine Masse von $m_{\mathrm{fusa}}$ reinen Stoffs, die bei konstanter Temperatur verschmelzt, absorbiert die Wärme $Q=m_{\mathrm{fusa}}\ell_f$. Eine Masse $m$, die in der gleichen Phase bleibt und die Temperatur um $\Delta T$ ändert, tauscht die Wärme $Q=mc\Delta T$ aus.
:::

::::teorema{#equilibrio-con-ghiaccio titolo="Gleichgewicht zwischen Wasser und Eis"}
In einem isolierten Behälter mit vernachlässigbarer Wärmekapazität wird bei Standardluftdruck eine Wassermasse $m_a$ bei $t_a>0\,{}^\circ\mathrm C$ mit einer Masse $m_g$ bei $0\,{}^\circ\mathrm C$ Eis vermischt. $c$ die spezifische Wärmekapazität des Wassers, $Q_{\mathrm{disp}}=m_ac\,t_a$ die Wärme, die das Wasser in der Kühlung auf $0\,{}^\circ\mathrm C$ abgibt, und $Q_{\mathrm{fus}}=m_g\ell_f$ die Wärme, die benötigt wird, um das ganze Eis zu schmelzen. Dann gilt
$$
\begin{cases}
Q_{\mathrm{disp}}\le Q_{\mathrm{fus}}\ \Rightarrow\ t_f=0\,{}^\circ\mathrm C\ \text{und}\ m_{\mathrm{fusa}}=\dfrac{Q_{\mathrm{disp}}}{\ell_f},\\[10pt]
Q_{\mathrm{disp}}>Q_{\mathrm{fus}}\ \Rightarrow\ t_f=\dfrac{m_ac\,t_a-m_g\ell_f}{(m_a+m_g)\,c}.
\end{cases}
$$
Der Vergleich zwischen $Q_{\mathrm{disp}}$ und $Q_{\mathrm{fus}}$ stellt fest, welche der beiden Fälle vor der Ausbuchung der Bilanz erfolgt.

:::dimostrazione
Wenn $Q_{\mathrm{disp}}\le Q_{\mathrm{fus}}$, das Wasser abkühlt auf $0\,{}^\circ\mathrm C$ nicht genügend Energie freigibt, um das ganze Eis zu schmelzen. Wasser und Eis können nur bei $0\,{}^\circ\mathrm C$ im Gleichgewicht nebeneinander bestehen, also $t_f=0\,{}^\circ\mathrm C$. Die gesamte Wärme, die abgelassen wird, schmelzt einen Teil des Eises, also $m_{\mathrm{fusa}}\ell_f=Q_{\mathrm{disp}}$ und $m_{\mathrm{fusa}}$.

Wenn $Q_{\mathrm{disp}}>Q_{\mathrm{fus}}$, das Eis schmilzt vollständig und die übrig gebliebene Energie erwärmt das Wasser. Wenn das Gleichgewicht erreicht ist, ist das gesamte Wasser flüssig bei der Temperatur $t_f>0\,{}^\circ\mathrm C$. Das erste Wasser gibt $m_ac(t_a-t_f)$ frei. Das Eis absorbiert $m_g\ell_f$ zum Schmelzen und dann $m_gc\,t_f$ zum Einbringen des daraus resultierenden Wassers von $0\,{}^\circ\mathrm C$ auf $t_f$. Da der Behälter isoliert ist, entspricht die Wärmeabgabe der absorbierten Wärme:
$$
\begin{aligned}
m_ac(t_a-t_f)&=m_g\ell_f+m_gc\,t_f\\[6pt]
m_ac\,t_a-m_g\ell_f&=(m_a+m_g)\,c\,t_f\\[6pt]
t_f&=\frac{m_ac\,t_a-m_g\ell_f}{(m_a+m_g)\,c}.
\end{aligned}
$$
Der Zähler ist $Q_{\mathrm{disp}}-Q_{\mathrm{fus}}$ und ist durch Voraussetzung positiv, also $t_f>0\,{}^\circ\mathrm C$, wie erforderlich.
:::
::::

:::esempio{titolo="Heißes Wasser auf Eis"}
Es wird $0{,}50\,\mathrm{kg}$ Wasser zu $40\,{}^\circ\mathrm C$ zu $0{,}10\,\mathrm{kg}$ Eis zu $0\,{}^\circ\mathrm C$. Die Kalorien sind $Q_{\mathrm{disp}}=0{,}50\cdot4180\cdot40\,\mathrm J=83\,600\,\mathrm J$ und $Q_{\mathrm{fus}}=0{,}10\cdot334\,000\,\mathrm J=33\,400\,\mathrm J$. Da $Q_{\mathrm{disp}}>Q_{\mathrm{fus}}$ schmilzt das Eis vollständig und
$$
t_f=\frac{83\,600-33\,400}{(0{,}50+0{,}10)\cdot4180}\,{}^\circ\mathrm C=\frac{50\,200}{2508}\,{}^\circ\mathrm C\simeq20{,}0\,{}^\circ\mathrm C.
$$
Mit $0{,}20\,\mathrm{kg}$ Eis ist die Endtemperatur in Abhängigkeit von der Wassermasse $x$ bei $40\,{}^\circ\mathrm C$ nichts, bis das Wasser das Eis schmelzen kann, d.h. $x\le\dfrac{66\,800}{167\,200}\,\mathrm{kg}\simeq0{,}40\,\mathrm{kg}$. Für größere $x$ wächst es nach der zweiten Formel des Theorems.

::grafico{f="max(0,(167200*x-66800)/(4180*(x+0.2)))" punti="0.4,0,pieno,soglia" xmin=0 xmax=2 ymin=-4 ymax=36 nomi="x,t" titolo="Endtemperatur $t_f$ in Grad Celsius bei $0{,}20\,\mathrm{kg}$ Eis und einer Masse $x$ Wasser bei $40\,{}^\circ\mathrm C$"}
:::

## Wärmeübertragung

:::teorema{#trasmissione titolo="Wärmeleitung, Konvektion und Wärmestrahlung"}
In **leitung** bewegt sich Energie ohne Massenbewegung der Materie durch Materie. $\kappa$ sei die Wärmeleitfähigkeit einer gleichmäßigen ebenen Wand von Fläche $A$ und Dicke $d$. Im steady-state, wenn die Temperaturen der beiden Flächen $T_h>T_c$ sind, die Rate der Wärmeübertragung von der warmen Seite auf die kühlen Seite ist
$$
P=\kappa A\frac{T_h-T_c}{d}.
$$
Der steady Zustand bedeutet, dass die Wand keine Energie speichert. Wenn zwei Schichten in perfektem Kontakt sind und die seitlichen Verluste vernachlässigbar sind, entspricht die Wärmeübertragungsrate durch die erste der Geschwindigkeit durch die zweite. Für jede Schicht $\Delta T_i=P\dfrac{d_i}{\kappa_i A}$. Hinzufügen der Temperatur Tropfen gibt
$$
P=\frac{T_h-T_c}{\dfrac{d_1}{\kappa_1 A}+\dfrac{d_2}{\kappa_2 A}}.
$$
Der Begriff $\dfrac d{\kappa A}$ ist der thermische Widerstand einer Schicht, gemessen in $\mathrm{K/W}$. Zwei identische Schichten haben doppelt so viel Wärmewiderstand wie eine einzelne Schicht, so dass sie für die gleichen Außentemperaturen halb so viel Leistung übertragen.

In **Umleitung** trägt die Bewegung einer Flüssigkeit Energie. In **Strahlung** bewegt sich Energie als elektromagnetische Strahlung, auch durch ein Vakuum. Für eine graue Fläche von $A$ und Emissionsgrad $\varepsilon$, umgeben von einer großen isothermen Umgebung bei $T_a$, ist die Netto-Außenleistung
$$
P_{\mathrm{net}}=\varepsilon\sigma A(T^4-T_a^4),
\qquad
\sigma=5{,}67\cdot10^{-8}\,\mathrm{W/(m^2\,K^4)}.
$$
Die Temperaturen sind absolut. Wenn die Oberfläche kälter ist als die Umwelt, dann $P_{\mathrm{net}}<0$, so dass mehr Energie durch Strahlung als Blätter eintritt.
:::

:::esempio{titolo="Wand mit Isolierschicht"}
Eine Wand aus Steinen der Fläche $10\,\mathrm{m^2}$, Dicke $0{,}25\,\mathrm m$ und Leitfähigkeit $0{,}80\,\mathrm{W/(m\,K)}$ trennt eine Umgebung bei $20\,{}^\circ\mathrm C$ von außen bei $0\,{}^\circ\mathrm C$. Seine Wärmewiderstand beträgt $R_1=\dfrac{0{,}25}{0{,}80\cdot10}\,\mathrm{K/W}=0{,}03125\,\mathrm{K/W}$, also $P=\dfrac{20}{0{,}03125}\,\mathrm W=640\,\mathrm W$. Es wird eine Isolierschicht mit einer Dicke von $0{,}060\,\mathrm m$ und einer Leitfähigkeit von $0{,}040\,\mathrm{W/(m\,K)}$, mit $R_2=\dfrac{0{,}060}{0{,}040\cdot10}\,\mathrm{K/W}=0{,}15\,\mathrm{K/W}$ hinzugefügt. Jetzt
$$
P=\frac{20}{0{,}03125+0{,}15}\,\mathrm W\simeq110\,\mathrm W.
$$
Die Leistung wird auf etwa ein Sechstel reduziert. Der Temperaturabfall in den Ziegeln beträgt $PR_1\simeq3{,}4\,\mathrm K$, so dass die Schnittstelle bei etwa $16{,}6\,{}^\circ\mathrm C$ ist und fast der gesamte Temperaturunterschied in der Schicht mit dem größten Widerstand liegt.

::grafico{linee="0,20 25,16.55 31,0" punti="25,16.55,pieno,interfaccia" xmin=-4 xmax=36 ymin=-3 ymax=27 nomi="x,t" titolo="Temperatur $t$ in Grad Celsius in der zweischichtigen Wand mit Ziegeln von $0$ bis $25\,\mathrm{cm}$ und Dämmstoff von $25$ bis $31\,\mathrm{cm}$"}
:::

:::richiamo{titolo="Übertragung in eine flache Wand"}
Im steady-state, durch eine gleichmäßige ebene Wand der Fläche $A$, Dicke $d$ und Leitfähigkeit $\kappa$, mit Streben bei Temperaturen $T_h>T_c$, die Geschwindigkeit der Wärmeübertragung ist $P=\kappa A\dfrac{T_h-T_c}{d}=\dfrac{T_h-T_c}{R}$, mit $R=\dfrac{d}{\kappa A}$.
:::

::::teorema{#resistenze-parallelo titolo="Nebenwände: Kräfte, die sich addieren"}
Eine Wand besteht aus zwei seitlichen Teilen, mit thermischen Widerständen $R_1$ und $R_2$, die die gleichen Temperaturen $T_h$ und $T_c$ auf den Außenflächen haben. Die Gesamtleistung beträgt im steady state und ohne Wärmeaustausch zwischen den beiden Teilen
$$
P=(T_h-T_c)\left(\frac{1}{R_1}+\frac{1}{R_2}\right),
$$
Das heißt, die Wand hat einen gleichwertigen Widerstand $R_{\mathrm{eq}}$ mit $\dfrac{1}{R_{\mathrm{eq}}}=\dfrac{1}{R_1}+\dfrac{1}{R_2}$. Der Ersatzwiderstand ist kleiner als der kleinere von $R_1$ und $R_2$.

:::dimostrazione
Die beiden Teile haben die gleichen Temperaturen auf den Außenflächen, also der gleiche Unterschied $\Delta T=T_h-T_c$. Zur Leitung in jedem Teil, $P_1=\dfrac{\Delta T}{R_1}$ und $P_2=\dfrac{\Delta T}{R_2}$. Da es keinen seitlichen Austausch gibt, ist die Gesamtleistung die Summe der beiden:
$$
P=P_1+P_2=\Delta T\left(\frac{1}{R_1}+\frac{1}{R_2}\right).
$$
Für eine einzelne äquivalente Wand ist die gleiche Leistung $P=\dfrac{\Delta T}{R_{\mathrm{eq}}}$. Vergleich der beiden Ergebnisse ergibt $\dfrac{1}{R_{\mathrm{eq}}}=\dfrac{1}{R_1}+\dfrac{1}{R_2}$. Da $\dfrac{1}{R_{\mathrm{eq}}}>\dfrac{1}{R_1}$ und $\dfrac{1}{R_{\mathrm{eq}}}>\dfrac{1}{R_2}$ folgt es, dass $R_{\mathrm{eq}}<R_1$ und $R_{\mathrm{eq}}<R_2$.
:::
::::

:::esempio{titolo="Wand mit einer Tür"}
Eine Gesamtfläche Wand $10\,\mathrm{m^2}$ besteht aus einem Teil aus Steinen aus Fläche $8\,\mathrm{m^2}$, Dicke $0{,}25\,\mathrm m$ und $\kappa=0{,}80\,\mathrm{W/(m\,K)}$ und einer Holztür aus Fläche $2\,\mathrm{m^2}$, Dicke $0{,}040\,\mathrm m$ und $\kappa=0{,}15\,\mathrm{W/(m\,K)}$. Der Temperaturunterschied zwischen den Streben ist $20\,\mathrm K$. Die Widerstände sind $R_p=\dfrac{0{,}25}{0{,}80\cdot8}\,\mathrm{K/W}\simeq0{,}0391\,\mathrm{K/W}$ und $R_d=\dfrac{0{,}040}{0{,}15\cdot2}\,\mathrm{K/W}\simeq0{,}133\,\mathrm{K/W}$. Die Kräfte sind $P_p=\dfrac{20}{R_p}=512\,\mathrm W$ und $P_d=\dfrac{20}{R_d}=150\,\mathrm W$, also
$$
P=512\,\mathrm W+150\,\mathrm W=662\,\mathrm W.
$$
Die Tür nimmt $20\%$ der Fläche ein und überträgt etwa $23\%$ der Gesamtleistung.
:::

:::esempio{titolo="Durch die Haut strahlende Wirkung"}
Die Hautfläche einer Person, die Fläche $1{,}5\,\mathrm{m^2}$ und $\varepsilon=0{,}95$, ist $34\,{}^\circ\mathrm C$, das heißt $307{,}15\,\mathrm K$, in einem Raum mit $20\,{}^\circ\mathrm C$, das heißt $293{,}15\,\mathrm K$. Die Netto-Außenkraft ist
$$
P_{\mathrm{net}}=0{,}95\cdot5{,}67\cdot10^{-8}\cdot1{,}5\cdot\left(307{,}15^4-293{,}15^4\right)\,\mathrm W\simeq122\,\mathrm W.
$$
Das positive Vorzeichen zeigt, dass die Person mehr Energie ausstrahlt, als sie von den Wänden absorbieren.
:::

:::attenzione
In der Strahlungsformel sind die Temperaturen absolut. Für $30\,{}^\circ\mathrm C$ und $10\,{}^\circ\mathrm C$ die Frist $T^4-T_a^4$ gilt $303{,}15^4-283{,}15^4\simeq2{,}0\cdot10^9\,\mathrm K^4$, während bei Werten in Grad Celsius $30^4-10^4=8\cdot10^5\,\mathrm K^4$, etwa $2500$ weniger.
:::

## Zustand eines idealen Gases

:::teorema{#gas-ideale titolo="Ideale Gasstatusgleichung"}
Ein **ideales Gas** ist ein Modell, bei dem Partikel vernachlässigbar viel Volumen haben und sich bewegen, ohne zwischen elastischen Kollisionen zu interagieren. Das Modell nähert viele verdünnte Gase weit von der Kondensation entfernt. Im Gleichgewicht,
$$
pV=nRT,
\qquad R=8{,}314\,\mathrm{J/(mol\,K)}.
$$
$p$ ist hier absoluter Druck, $V$ ist Volumen, $n$ ist die Menge der Substanz in Molen, $T$ ist absolute Temperatur. Wenn die Masse $m$ ist und die Molmasse $M$, dann $n=\dfrac mM$, mit konstanten Masseeinheiten. Mit $R$ ausgedrückt in den Einheiten gegeben, werden Pascal, Kubikmeter und Kelvin verwendet.

Wenn beide Zustände die gleiche Gasmenge enthalten, ist $nR$ konstant und
$$
\frac{p_1V_1}{T_1}=\frac{p_2V_2}{T_2}.
$$
Bei konstanter Temperatur ist $pV$ konstant, so dass die Halbierung des Volumens den Druck verdoppelt. Bei konstantem Druck ist $V$ proportional zu $T$. Bei konstantem Volumen ist $p$ proportional zu $T$. Diese Proportionalitäten beziehen sich auf eine feste Gasmenge. Wenn ein Behälter geöffnet wird und sich die Menge der Substanz ändert, gelten $pV=nRT$ unter Verwendung des Wertes von $n$ in jedem Zustand.
:::

:::esempio{titolo="Vom Manometerdruck bis zum absoluten Druck"}
Ein Manometer liest $50\,\mathrm{kPa}$ in einem Behälter, in dem der Luftdruck $100\,\mathrm{kPa}$ beträgt. Die Messwertanzeige ist $p_{\mathrm{man}}=p-p_{\mathrm{atm}}$, so dass die Gleichung des Zustands verwendet $p=150\,\mathrm{kPa}$. Verdoppelt sich das Volumen des abgedichteten Gases bei konstanter Temperatur, sinkt sein absoluter Druck auf $75\,\mathrm{kPa}$. In derselben Umgebung beträgt der neue Manometerdruck $-25\,\mathrm{kPa}$. Das negative Vorzeichen bedeutet, dass der Druck im Inneren niedriger ist als der atmosphärische Druck.
:::

:::esempio{titolo="Vergleich von Zuständen entlang einer Isotherme"}
Bei konstanter Temperatur und Menge der Substanz, betrachten Sie einen Zustand mit $p=200\,\mathrm{kPa}$ und $V=6\,\mathrm L$. Es gilt $pV=1200\,\mathrm{kPa\,L}=1200\,\mathrm J$. A $12\,\mathrm L$ ist der Druck $100\,\mathrm{kPa}$. Die beiden Punkte auf dem Graphen liegen auf dem gleichen Zweig einer Hyperbel. Die Größe der Steigung nimmt mit $V$ zu, so dass gleiche Volumenstufen zu einer allmählich geringeren Drucksenkung führen.

::grafico{f="1200/x" punti="6,200,pieno,A;12,100,pieno,B" xmin=4 xmax=16 ymin=0 ymax=320 nomi="V,p (kPa)" titolo="Entlang der Isotherme beträgt das Produkt pV stets 1200 kPa L"}
:::

:::esempio{titolo="Mole und Masse des Sauerstoffs"}
Eine Masse von $8{,}0\,\mathrm g$ molekularem Sauerstoff $\mathrm O_2$, Molmasse von $M=32\,\mathrm{g/mol}$, enthält $n=\dfrac mM=\dfrac{8{,}0}{32}\,\mathrm{mol}=0{,}25\,\mathrm{mol}$. In einem Volumen von $10\,\mathrm L=0{,}010\,\mathrm{m^3}$ zu $300\,\mathrm K$ Der absolute Druck ist
$$
p=\frac{nRT}{V}=\frac{0{,}25\cdot8{,}314\cdot300}{0{,}010}\,\mathrm{Pa}\simeq6{,}24\cdot10^4\,\mathrm{Pa}.
$$
:::

::::teorema{#leggi-dei-gas titolo="Idealer Gasisotherm, Isobar und Isokor"}
Für eine feste Menge $n$ ideales Gas im Gleichgewicht, mit $T$ in Kelvin:
- wenn $T$ konstant ist, $pV$ konstant (Isotherm);
- wenn $p$ konstant ist, $\dfrac VT$ konstant (Isobar);
- wenn $V$ konstant ist, $\dfrac pT$ konstant (Ioskor).

In der $p$-$V$ Ebene ist die Isotherme der Hyperbolazweig $p=\dfrac{nRT}{V}$ und die Tangente an einem ihrer Punkte hat Neigung $-\dfrac pV$.

:::dimostrazione
Die Gleichung des Zustands $pV=nRT$ hält mit $n$ fest, so dass das Produkt $nR$ in allen untersuchten Prozessen konstant ist. A $T$ konstant ist das zweite Stab $nRT$ konstant, so dass es $pV$ ist. A $p$ Konstante teilt sich durch $pT$ und erhält $\dfrac VT=\dfrac{nR}{p}$ Konstante. A $V$ Konstante teilt sich durch $VT$ und erhält $\dfrac pT=\dfrac{nR}{V}$ Konstante.

Auf dem Isotherm $p(V)=\dfrac{C}{V}$, mit $C=nRT$ Konstante. Die Ableitung ist
$$
\frac{dp}{dV}=-\frac{C}{V^2}=-\frac{1}{V}\cdot\frac{C}{V}=-\frac{p}{V},
$$
das ist die Neigung der Tangente.
:::
::::

:::esempio{titolo="Druck bei konstantem Volumen und absolut null"}
Ein ideales Gas in einem starren Behälter hat Druck $100\,\mathrm{kPa}$ bis $0\,{}^\circ\mathrm C$, das heißt $273{,}15\,\mathrm K$. Da $\dfrac pT$ konstant ist, ist bei $t$ Grad Celsius der Druck
$$
p(t)=100\cdot\frac{t+273{,}15}{273{,}15}\,\mathrm{kPa}.
$$
A $20\,{}^\circ\mathrm C$ ist $107{,}3\,\mathrm{kPa}$ und $40\,{}^\circ\mathrm C$ ist $114{,}6\,\mathrm{kPa}$ wert. Die Gerade wird bei $t=-273{,}15\,{}^\circ\mathrm C$, d.h. bei $T=0\,\mathrm K$, abgesagt. Dies ist eine Extrapolation des Modells: Echtgase kondensieren vor Erreichen dieser Temperatur.

::grafico{f="100*(1+x/273.15)" punti="-273.15,0,pieno,zero assoluto;20,107.3,pieno;40,114.6,pieno" xmin=-320 xmax=80 ymin=-15 ymax=135 nomi="t,p" titolo="Druck eines idealen Gases bei konstantem Volumen in Abhängigkeit von der Temperatur in Grad Celsius"}
:::

:::attenzione
Mit $R=8{,}314\,\mathrm{J/(mol\,K)}$ wird das Volumen in Kubikmeter ausgedrückt. Für $1\,\mathrm{mol}$ zu $300\,\mathrm K$ in $25\,\mathrm L$ Der korrigierte Wert ist $V=0{,}025\,\mathrm{m^3}$ und gibt $p\simeq9{,}98\cdot10^4\,\mathrm{Pa}$. Wenn man $V=25$ schreibt, würde man $p\simeq99{,}8\,\mathrm{Pa}$, tausendmal weniger finden.
:::

## Mikroskopisches Modell

:::definizione{#modello-cinetico titolo="Wärmeausstoß und innere Energie"}
Gaspartikel kollidieren mit den Wänden und verändern ihren Impuls. Die wiederholten Impulse erzeugen eine durchschnittliche Kraft an der Wand, die Druck erzeugt. Im klassischen Modell bestimmt die Temperatur im Gleichgewicht die mittlere translationale kinetische Energie pro Teilchen:
$$
\langle K_{\mathrm{trasl}}\rangle=\frac32 k_BT,
\qquad k_B=1{,}381\cdot10^{-23}\,\mathrm{J/K}.
$$
Partikel mit unterschiedlichen Geschwindigkeiten tragen zum gleichen Durchschnitt bei. Für ein Teilchen der Masse $m_0$, $\langle K_{\mathrm{trasl}}\rangle=\frac12 m_0\langle v^2\rangle$. Zwei Gase bei gleicher Temperatur haben daher die gleiche mittlere translationale Energie pro Teilchen. Die leichteren Partikel haben eine höhere Wurzel-Mittel-Quadrat-Geschwindigkeit, nach $v_{\mathrm{rms}}=\sqrt{\dfrac{3k_BT}{m_0}}$.

Für ein monatomisches Idealgas ist die innere Energie die Summe der translationalen Energien. Da die Anzahl der Partikel $N=nN_A$ und $N_Ak_B=R$ beträgt, ergibt sich folgendes:
$$
U=N\langle K_{\mathrm{trasl}}\rangle=\frac32nRT,
\qquad
\Delta U=\frac32nR(T_f-T_i).
$$
A $300\,\mathrm K$ hat eine Schleife $U\simeq3741\,\mathrm J$ in der Modellreferenz. Wenn ein monatomisches Idealgas das Volumen ändert, aber auf dieselbe Temperatur zurückgeht und die gleiche Anzahl von Molen behält, ist seine Änderung in der inneren Energie gleich Null. In polyatomaren Molekülen können Rotationen und Vibrationen auch zur inneren Energie beitragen, so dass der Wert $\dfrac32 R$ der molare Wärmekapazität bei konstantem Volumen für das klassische monatomare Modell gilt.
:::

:::richiamo{titolo="Impulssatz"}
Wenn eine mittlere Kraft $F$ auf eine Punktmasse entlang einer Richtung für ein Zeitintervall $\Delta t$ wirkt, ist die Änderung der Komponente des Impulses entlang dieser Richtung $\Delta p=F\Delta t$. Diese Beziehung gilt auch für die durchschnittliche Kraft, die durch eine Gruppe von Teilchen auf einer Wand ausgeübt wird, mit dem entgegengesetzten Vorzeichen.
:::

::::teorema{#pressione-cinetica titolo="Translationaler kinetischer Druck und Energie"}
Ein Behälter mit Volumen $V$ enthält $N$ identische Massenteilchen $m_0$, die elastisch mit den Wänden kollidieren und nicht miteinander interagieren. Keine Richtung ist privilegiert, das heißt, $\langle v_x^2\rangle=\langle v_y^2\rangle=\langle v_z^2\rangle$. Dann gilt
$$
p=\frac13\,\frac NV\,m_0\langle v^2\rangle,
\qquad
pV=\frac23\,N\langle K_{\mathrm{trasl}}\rangle.
$$
Vergleicht man $pV=nRT=Nk_BT$, ergibt sich $\langle K_{\mathrm{trasl}}\rangle=\dfrac32k_BT$, also die Beziehung zwischen Temperatur und mittlerer kinetischer Energie, die bei der Definition der thermischen Bewegung verwendet wird.

:::dimostrazione
Betrachten Sie einen kubischen Behälter der Seite $L$ und Volumen $V=L^3$. Ein Teilchen mit Geschwindigkeitskomponente $v_x$ trifft senkrecht zur $x$-Achse auf die Wand. Der Stoß ist elastisch, so dass $v_x$ das Vorzeichen ändert und die Änderung des Impulses des Teilchens den Betrag $2m_0|v_x|$ hat. Die Wand erhält einen gleichen und entgegengesetzten Impuls.

Zwischen zwei aufeinander folgenden Kollisionen mit derselben Wand bewegt sich das Teilchen $2L$ entlang $x$, in einer Zeit $\dfrac{2L}{|v_x|}$. Die Anzahl der Kollisionen pro Stückzeit beträgt daher $\dfrac{|v_x|}{2L}$. Durch den Impulssatz ist die durchschnittliche Kraft eines Teilchens an der Wand
$$
F_1=2m_0|v_x|\cdot\frac{|v_x|}{2L}=\frac{m_0v_x^2}{L}.
$$
Die Summe von $N$ Partikeln beträgt $F=\dfrac{m_0}{L}\,N\langle v_x^2\rangle$. Die Wand hat Fläche $L^2$, so
$$
p=\frac{F}{L^2}=\frac{N m_0\langle v_x^2\rangle}{L^3}=\frac NV\,m_0\langle v_x^2\rangle.
$$
Da $v^2=v_x^2+v_y^2+v_z^2$ und keine Richtung ist privilegiert, $\langle v_x^2\rangle=\dfrac{\langle v^2\rangle}{3}$. Man erhält $p=\dfrac13\dfrac NVm_0\langle v^2\rangle$. Multiplikation durch $V$ und Verwendung von $\langle K_{\mathrm{trasl}}\rangle=\dfrac12m_0\langle v^2\rangle$ ergibt
$$
pV=\frac13\,N m_0\langle v^2\rangle=\frac23\,N\,\frac12m_0\langle v^2\rangle=\frac23\,N\langle K_{\mathrm{trasl}}\rangle.
$$
Die Ausgleichung auf $Nk_BT$ ergibt $\langle K_{\mathrm{trasl}}\rangle=\dfrac32k_BT$.
:::
::::

:::esempio{titolo="Durchschnittliche quadratische Geschwindigkeit von Stickstoff und Helium"}
A $300\,\mathrm K$ jedes Teilchen hat durchschnittliche translationale Energie $\dfrac32\cdot1{,}381\cdot10^{-23}\cdot300\,\mathrm J\simeq6{,}21\cdot10^{-21}\,\mathrm J$, unabhängig von Gas. Die Masse eines Stickstoffmoleküls beträgt $m_0=\dfrac{28\cdot10^{-3}\,\mathrm{kg/mol}}{6{,}022\cdot10^{23}\,\mathrm{mol^{-1}}}\simeq4{,}65\cdot10^{-26}\,\mathrm{kg}$, also
$$
v_{\mathrm{rms}}=\sqrt{\frac{3k_BT}{m_0}}\simeq517\,\mathrm{m/s}.
$$
Für Helium, mit Molmasse $4\cdot10^{-3}\,\mathrm{kg/mol}$, findet man $v_{\mathrm{rms}}\simeq1370\,\mathrm{m/s}$. Das Verhältnis der beiden Geschwindigkeiten ist $\sqrt{7}$, gleich der Quadratwurzel des Verhältnisses der Massen. Für ein bestimmtes Gas wächst die Geschwindigkeit als $\sqrt T$.

::grafico{f="517*sqrt(x/300);1368*sqrt(x/300)" legenda="Azoto;Elio" punti="300,517,pieno;300,1368,pieno" xmin=0 xmax=400 ymin=0 ymax=1600 nomi="T,v" titolo="Quadratischer Mittelwert der Geschwindigkeit $v$ in $\mathrm{m/s}$ als Funktion der absoluten Temperatur $T$ in Kelvin"}
:::

:::esempio{titolo="Änderung der inneren Energie"}
Ein ideales einatomisches Gas von $2{,}0\,\mathrm{mol}$ wird um $50\,\mathrm K$ erwärmt. Im klassischen Modell
$$
\Delta U=\frac32\,nR\,\Delta T=\frac32\cdot2{,}0\cdot8{,}314\cdot50\,\mathrm J\simeq1{,}25\cdot10^3\,\mathrm J.
$$
Der Wert hängt nur von der Anfangs- und Endtemperatur ab. Ob die Heizung bei konstantem Volumen, bei konstantem Druck oder auf andere Weise erfolgt, die Änderung der inneren Energie ist die gleiche.
:::

## Zustände und Zustandsänderungen ablesen

:::osservazione{#lettura-grafici titolo="Staaten und Veränderungen im Volumen-Druck-Plan"}
Ein Punkt auf einem $p$-$V$ Diagramm stellt einen Zustand des Gleichgewichts dar. Eine Linie stellt eine Abfolge von Zuständen dar, wenn der Prozess langsam genug ist, dass das Gas einen gleichmäßigen Druck und eine gleichmäßige Temperatur hat. Ein horizontales Segment ist ein Isobar. Ein vertikales Segment ist eine Isochore. Ein ideales Gasisotherm ist ein Zweig einer Hyperbel.

Zwischen zwei Zuständen mit $p_1V_1=p_2V_2$ und der gleichen Anzahl von Molen ergibt die Zustandsgleichung $T_1=T_2$.

Die Gleichung des Zustandes erlaubt den Vergleich der Ausgangs- und Endzustände. Die Berechnung der Arbeit und Wärme ausgetauscht erfordert die Angabe, wie das Gas zwischen ihnen geht. Das Kapitel über das erste Gesetz verwendet diese Unterscheidung, um die Energiebilanz auf die verschiedenen Segmente eines Diagramms zu beziehen.
:::

:::esempio{titolo="Eine A-B-C-Pfad und die Vergleichsisoterm"}
Als Staaten $A(6\,\mathrm L,\,100\,\mathrm{kPa})$, $B(6\,\mathrm L,\,200\,\mathrm{kPa})$ und $C(3\,\mathrm L,\,200\,\mathrm{kPa})$ gelten die Zustände, die durch eine Isobrane $AB$ und eine Isobar $BC$ verbunden sind. Die Produkte $pV$ sind $600\,\mathrm J$ bei $A$, $1200\,\mathrm J$ bei $B$ und $600\,\mathrm J$ bei $C$. Bei einer festen Anzahl von Molen ist die Temperatur proportional zu $pV$, also $T_B=2T_A$ und $T_C=T_A$. Die Staaten $A$ und $C$ liegen auf demselben Isotherm, $p=\dfrac{600}{V}$, aber das Gas durchläuft eine doppelte Temperatur im Zwischenzustand $B$.

::grafico{f="600/x" vettori="6,100,6,200;6,200,3,200" punti="6,100,pieno,A;6,200,pieno,B;3,200,pieno,C" xmin=2 xmax=10 ymin=0 ymax=250 nomi="V,p" titolo="Volumen in Litern und Druck in Kilopascal. Der Weg $A\to B\to C$ und die Isotherme $pV=600\,\mathrm J$ für $A$ und $C$"}
:::

:::attenzione
Zwei Zustände mit demselben Druck haben nicht die gleiche Temperatur. Die Staaten $A(6\,\mathrm L,\,100\,\mathrm{kPa})$ und $D(12\,\mathrm L,\,100\,\mathrm{kPa})$ haben gleichen Druck, aber $pV$ entspricht $600\,\mathrm J$ bei $A$ und $1200\,\mathrm J$ bei $D$. Für die gleiche Anzahl von Molen folgt daraus, dass $T_D=2T_A$.
:::
