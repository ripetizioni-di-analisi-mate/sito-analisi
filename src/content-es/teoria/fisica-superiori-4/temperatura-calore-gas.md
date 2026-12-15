---
titolo: "Temperatura, calor y gases ideales"
sommario: "Equilibrio térmico, dilatación, balances con y sin cambios de estado, transferencia de calor y leyes de los gases ideales."
---

## Temperatura y equilibrio térmico

:::definizione{#temperatura titolo="Temperatura y equilibrio térmico"}
Dos cuerpos están en **equilibrio térmico** cuando, al ponerlos en contacto a través de una pared que permite el intercambio de calor, mantienen la misma temperatura. El principio cero de la termodinámica establece que, si dos cuerpos están en equilibrio térmico con un tercero, entonces están en equilibrio térmico entre sí. Para medir la temperatura de un cuerpo se espera a que el termómetro alcance el equilibrio con él. La medida representa bien el estado inicial del cuerpo si el termómetro absorbe o cede una cantidad de energía despreciable.

Sea $t$ el valor de la temperatura en grados Celsius y sea $T$ su valor en kelvin. Los incrementos de ambas escalas tienen la misma amplitud, por lo que
$$
T=t+273{,}15,
\qquad
T_2-T_1=t_2-t_1
$$
son igualdades entre valores numéricos. Por ejemplo, $20\,{}^\circ\mathrm C$ corresponden a $293{,}15\,\mathrm K$ y un aumento de $20\,{}^\circ\mathrm C$ corresponde a un aumento de $20\,\mathrm K$. A la presión atmosférica normal, el agua pura se funde a unos $0\,{}^\circ\mathrm C$ y hierve a unos $100\,{}^\circ\mathrm C$.
:::

:::attenzione
En los cocientes de temperaturas de las leyes de los gases se utilizan los kelvin. Si un gas ideal en un recipiente rígido cerrado pasa de $20$ a $40\,{}^\circ\mathrm C$, el cociente entre la presión final y la inicial es
$$
\frac{p_2}{p_1}=\frac{313{,}15}{293{,}15}\simeq1{,}068.
$$
La presión aumenta aproximadamente un $6{,}8\%$. El cociente $\dfrac{40}{20}$ daría el doble porque utiliza una escala cuyo cero no corresponde al cero absoluto.
:::

:::esempio{titolo="Conversiones entre escalas"}
La temperatura del cuerpo humano, $37\,{}^\circ\mathrm C$, corresponde a $T=37+273{,}15=310{,}15\,\mathrm K$. El nitrógeno líquido hierve a $77\,\mathrm K$, es decir, a $t=77-273{,}15=-196{,}15\,{}^\circ\mathrm C$. El cero absoluto, $T=0\,\mathrm K$, corresponde a $-273{,}15\,{}^\circ\mathrm C$.
:::

## Dilatación de los cuerpos

:::teorema{#dilatazione titolo="Dilatación lineal y volumétrica"}
Sean $L_0$ la longitud inicial de una barra libre y $\Delta T$ la variación de temperatura, uniforme a lo largo de la barra. El **coeficiente de dilatación lineal** $\alpha$, medido en $\mathrm{K^{-1}}$, expresa la variación relativa de longitud por kelvin. Si $\alpha$ es aproximadamente constante en el intervalo considerado y el producto $|\alpha\Delta T|$ es pequeño en comparación con $1$, son válidas las aproximaciones
$$
\Delta L=\alpha L_0\Delta T,
\qquad L=L_0(1+\alpha\Delta T).
$$
Para $\alpha>0$, el signo de $\Delta L$ coincide con el de $\Delta T$. El modelo describe una barra que puede alargarse o acortarse libremente. Si los extremos están fijos, la sujeción impide la dilatación libre y puede producir tensiones en la barra.

Para una variación de volumen se escribe $\Delta V=\beta V_0\Delta T$, donde $\beta$ es el coeficiente de dilatación volumétrica. En un sólido isótropo, las tres dimensiones cambian en la misma proporción. Por tanto, un cubo de arista $L_0$ pasa del volumen $L_0^3$ al volumen $L_0^3(1+\alpha\Delta T)^3$. Al desarrollar el cubo,
$$
\frac{\Delta V}{V_0}
=3\alpha\Delta T+3(\alpha\Delta T)^2+(\alpha\Delta T)^3
\simeq3\alpha\Delta T.
$$
Los dos últimos términos son despreciables en el modelo lineal, por lo que $\beta\simeq3\alpha$. Para un líquido se utiliza su coeficiente volumétrico. Entre $0$ y $4\,{}^\circ\mathrm C$, el volumen del agua disminuye cuando aumenta la temperatura.
:::

:::esempio{titolo="Alargamiento e interpretación de la pendiente"}
Una barra de acero de longitud $2{,}0\,\mathrm m$ tiene $\alpha=1{,}2\cdot10^{-5}\,\mathrm{K^{-1}}$. Para un aumento de temperatura de $50\,\mathrm K$, su alargamiento es
$$
\Delta L=(1{,}2\cdot10^{-5})\cdot2{,}0\cdot50\,\mathrm m
=1{,}2\cdot10^{-3}\,\mathrm m
=1{,}2\,\mathrm{mm}.
$$
La pendiente $\alpha L_0$ de la recta indica cuánto se alarga la barra por cada kelvin de aumento de temperatura. Para una barra del mismo material y del doble de longitud, la pendiente sería el doble.

::grafico{f="0.024*x" punti="50,1.2,pieno" xmin=-7 xmax=63 ymin=-0.2 ymax=2 nomi="ΔT,ΔL (mm)" titolo="Para la barra del problema, la pendiente es de 0,024 mm por kelvin"}
:::

:::esempio{titolo="Juntas de dilatación de un carril"}
Un carril de acero de longitud $12\,\mathrm m$ pasa de $-5\,{}^\circ\mathrm C$ a $35\,{}^\circ\mathrm C$, por lo que $\Delta T=40\,\mathrm K$. Con $\alpha=1{,}2\cdot10^{-5}\,\mathrm{K^{-1}}$ se tiene
$$
\Delta L=(1{,}2\cdot10^{-5})\cdot12\cdot40\,\mathrm m=5{,}76\cdot10^{-3}\,\mathrm m.
$$
Por tanto, el espacio entre dos carriles consecutivos debe ser de al menos $5{,}76\,\mathrm{mm}$ para que los extremos no se toquen durante el calentamiento.
:::

:::osservazione
Una cavidad en una lámina se dilata como si estuviera hecha del mismo material que la lámina. En el caso de un orificio circular de diámetro $d_0=20{,}0\,\mathrm{mm}$ en una lámina de aluminio, con $\alpha=2{,}4\cdot10^{-5}\,\mathrm{K^{-1}}$, que se calienta $100\,\mathrm K$, el diámetro aumenta en
$$
\Delta d=(2{,}4\cdot10^{-5})\cdot20{,}0\cdot100\,\mathrm{mm}=0{,}048\,\mathrm{mm}.
$$
Cada segmento trazado sobre la lámina, incluido el diámetro del orificio, varía en la misma proporción $\alpha\Delta T$, por lo que el orificio se agranda junto con la lámina.
:::

:::attenzione
La variación relativa de volumen es el triple de la de longitud. Con $\alpha\Delta T=4{,}8\cdot10^{-4}$, la longitud de una barra aumenta en una proporción de $4{,}8\cdot10^{-4}$, mientras que el volumen de un bloque del mismo material de volumen $1000\,\mathrm{cm^3}$ aumenta en una proporción de $3\cdot4{,}8\cdot10^{-4}=1{,}44\cdot10^{-3}$, es decir, en $1{,}44\,\mathrm{cm^3}$. Si se usara $\alpha$ en lugar de $\beta=3\alpha$, se obtendría $0{,}48\,\mathrm{cm^3}$, un tercio del valor correcto.
:::

## Calor y capacidad térmica

:::definizione{#calorimetria titolo="Calor específico y capacidad térmica"}
El **calor** es energía transferida debido a una diferencia de temperatura y se mide en julios. Se asigna signo positivo al calor absorbido por el cuerpo y signo negativo al calor cedido. La energía interna, a diferencia del calor, es una propiedad del estado del cuerpo.

Para una sustancia de masa $m$ que permanece en la misma fase, con calor específico $c$ aproximadamente constante y en las condiciones en las que es aplicable ese valor de $c$, se escribe
$$
Q=mc(T_f-T_i),\qquad C=mc.
$$
El **calor específico** $c$ es la energía necesaria para aumentar en un kelvin la temperatura de un kilogramo de sustancia en las condiciones consideradas. La **capacidad térmica** $C$ se refiere al cuerpo completo. Las unidades correspondientes son $\mathrm{J/(kg\,K)}$ y $\mathrm{J/K}$. Para una misma cantidad de calor absorbido, de la relación $\Delta T=\dfrac QC$ se deduce que se calienta más el cuerpo de menor capacidad térmica.
:::

:::esempio{titolo="Energía absorbida y tiempo de calentamiento"}
Se eleva la temperatura de $0{,}50\,\mathrm{kg}$ de agua en $10\,\mathrm K$, con $c=4180\,\mathrm{J/(kg\,K)}$. Se necesitan $Q=0{,}50\cdot4180\cdot10\,\mathrm J=20\,900\,\mathrm J$. Si el agua recibe energía a un ritmo constante de $1000\,\mathrm{J/s}$, el tiempo necesario es
$$
\Delta t=\frac QP=\frac{20\,900}{1000}\,\mathrm s=20{,}9\,\mathrm s.
$$
Se utiliza la potencia transferida al agua.
:::

:::teorema{#equilibrio-calorimetrico titolo="Balance calorimétrico"}
Sean $C_h$ y $C_c$ las capacidades térmicas de los dos cuerpos y $t_h>t_c$ sus temperaturas iniciales. Si el conjunto está aislado, los intercambios se limitan al calor y ningún cuerpo cambia de fase, el cuerpo frío absorbe la energía cedida por el caliente. A la temperatura final común $t_f$ se tiene
$$
C_h(t_f-t_h)+C_c(t_f-t_c)=0.
$$
Al sacar $t_f$ como factor común se obtiene
$$
t_f=\frac{C_ht_h+C_ct_c}{C_h+C_c}.
$$
Es una media ponderada con pesos positivos, por lo que $t_c<t_f<t_h$.

Si el recipiente tiene una capacidad térmica apreciable $C_r$ y se encuentra inicialmente a $t_r$, se añade al balance $C_r(t_f-t_r)$. La temperatura final se acerca más a $t_r$ que el valor calculado sin el recipiente, porque en la media también interviene el peso $C_r$.
:::

:::esempio{titolo="Misma energía, sustancias distintas"}
Se suministran $10\,\mathrm{kJ}$ tanto a $1{,}0\,\mathrm{kg}$ de agua como a $1{,}0\,\mathrm{kg}$ de cobre, con $c_{\mathrm{cobre}}=385\,\mathrm{J/(kg\,K)}$. A partir de $\Delta T=\dfrac{Q}{mc}$ se obtiene
$$
\Delta T_{\mathrm{agua}}=\frac{10\,000}{1{,}0\cdot4180}\,\mathrm K\simeq2{,}4\,\mathrm K,
\qquad
\Delta T_{\mathrm{cobre}}=\frac{10\,000}{1{,}0\cdot385}\,\mathrm K\simeq26{,}0\,\mathrm K.
$$
A igualdad de masa y de energía absorbida, el aumento de temperatura del cobre es unas once veces el del agua, porque su calor específico es unas once veces menor.
:::

:::attenzione
La temperatura final de una mezcla solo coincide con la media aritmética de las temperaturas iniciales si las dos capacidades térmicas son iguales. Si se mezclan $0{,}20\,\mathrm{kg}$ de agua a $60\,{}^\circ\mathrm C$ y $0{,}30\,\mathrm{kg}$ a $20\,{}^\circ\mathrm C$, el calor específico es el mismo y se simplifica. El balance da $t_f=\dfrac{0{,}20\cdot60+0{,}30\cdot20}{0{,}20+0{,}30}\,{}^\circ\mathrm C=36\,{}^\circ\mathrm C$, mientras que la media aritmética daría $40\,{}^\circ\mathrm C$. La masa fría es mayor y tiene más peso en la media.
:::

:::esempio{titolo="Temperatura final en función de la masa fría"}
Se vierten $0{,}20\,\mathrm{kg}$ de agua a $60\,{}^\circ\mathrm C$ en una masa $x$ de agua a $20\,{}^\circ\mathrm C$, con $x$ expresada en kilogramos. El balance calorimétrico da
$$
t_f(x)=\frac{0{,}20\cdot60+20\,x}{0{,}20+x}\,{}^\circ\mathrm C.
$$
Para $x=1{,}0$ se obtiene $\dfrac{32}{1{,}2}\,{}^\circ\mathrm C\simeq26{,}7\,{}^\circ\mathrm C$. Si $x$ aumenta, la temperatura final disminuye y se acerca a $20\,{}^\circ\mathrm C$ sin alcanzarla, porque la masa fría se hace mucho mayor que la caliente. Cuando $x$ tiende a cero, la temperatura final tiende a $60\,{}^\circ\mathrm C$.

::grafico{f="(12+20*x)/(0.2+x)" punti="0.3,36,pieno,36 °C" xmin=0 xmax=2 ymin=10 ymax=60 nomi="x,t" titolo="Temperatura final $t_f$ en grados Celsius en función de la masa $x$ en kilogramos de agua a $20\,{}^\circ\mathrm C$"}
:::

## Cambios de estado

:::definizione{#calore-latente titolo="Calor latente y curva de calentamiento"}
A la presión de equilibrio, una sustancia pura se funde a una temperatura fija. Mientras coexisten el sólido y el líquido, la energía absorbida transforma parte del sólido en líquido. El **calor latente específico de fusión** $\ell_f$ es la energía por unidad de masa transformada, por lo que $Q=m_{\mathrm{fundida}}\ell_f$. En la solidificación de esa misma masa, el calor cedido tiene igual módulo. La relación se aplica al tramo de cambio de estado. Los tramos en los que se calienta una sola fase se calculan por separado con $Q=mc\Delta T$.

Para convertir $0{,}10\,\mathrm{kg}$ de hielo a $0\,{}^\circ\mathrm C$ en agua a $20\,{}^\circ\mathrm C$ se necesitan
$$
\begin{aligned}
Q_{\mathrm{fus}}&=0{,}10\cdot334\,000\,\mathrm J=33\,400\,\mathrm J,\\
Q_{\mathrm{liq}}&=0{,}10\cdot4180\cdot20\,\mathrm J=8360\,\mathrm J,\\
Q&=41\,760\,\mathrm J.
\end{aligned}
$$
El calor latente también interviene en la ebullición y en la condensación. En cambio, la evaporación en la superficie puede producirse incluso por debajo de la temperatura de ebullición.
:::

:::esempio{titolo="Calentamiento del hielo, fusión y calentamiento del agua"}
Para $1\,\mathrm{kg}$ de hielo inicialmente a $-20\,{}^\circ\mathrm C$, con $c_s=2100\,\mathrm{J/(kg\,K)}$, se alcanzan $0\,{}^\circ\mathrm C$ tras suministrar $42\,\mathrm{kJ}$. Para fundir todo el hielo se necesitan otros $334\,\mathrm{kJ}$, por lo que el tramo horizontal termina cuando el calor total alcanza $376\,\mathrm{kJ}$. Tras la fusión, la pendiente es $\dfrac{1}{mc}$, con $c=4180\,\mathrm{J/(kg\,K)}$. Para alcanzar $20\,{}^\circ\mathrm C$ se necesitan otros $83{,}6\,\mathrm{kJ}$.

::grafico{linee="0,-20 42,0 376,0 459.6,20" punti="42,0,pieno,42 kJ;376,0,pieno,376 kJ" xmin=0 xmax=500 ymin=-25 ymax=25 nomi="Q,t (°C)" titolo="La fusión tiene lugar entre 42 kJ y 376 kJ a 0 °C"}
:::

:::esempio{titolo="Fusión parcial en un recipiente aislado"}
Se mezclan $0{,}20\,\mathrm{kg}$ de hielo a $0\,{}^\circ\mathrm C$ y $0{,}30\,\mathrm{kg}$ de agua a $40\,{}^\circ\mathrm C$. El recipiente está aislado y su capacidad térmica es despreciable. Antes de plantear el balance se compara el calor que puede ceder el agua al enfriarse hasta $0\,{}^\circ\mathrm C$ con el necesario para fundir todo el hielo:
$$
Q_{\mathrm{disp}}=0{,}30\cdot4180\cdot40\,\mathrm J=50\,160\,\mathrm J,
\quad
Q_{\mathrm{fus}}=0{,}20\cdot334\,000\,\mathrm J=66\,800\,\mathrm J.
$$
Como $Q_{\mathrm{disp}}<Q_{\mathrm{fus}}$, en el equilibrio se mantienen ambas fases a $0\,{}^\circ\mathrm C$. La masa de hielo que se funde es $\dfrac{Q_{\mathrm{disp}}}{\ell_f}\simeq0{,}150\,\mathrm{kg}$, por lo que quedan unos $0{,}050\,\mathrm{kg}$ de hielo.
:::

:::attenzione
Durante la fusión, la temperatura permanece constante, por lo que la fórmula $Q=mc\Delta T$ con $\Delta T=0$ daría un calor nulo. Sin embargo, el calor absorbido por el hielo que se funde vale $m\ell_f$, que para $0{,}10\,\mathrm{kg}$ equivale a $33\,400\,\mathrm J$, y sirve para cambiar la fase de la sustancia.
:::

:::esempio{titolo="Vaporización del agua"}
El calor latente específico de vaporización del agua a la presión atmosférica normal es $\ell_v=2{,}26\cdot10^{6}\,\mathrm{J/kg}$. Para convertir en vapor $0{,}10\,\mathrm{kg}$ de agua que ya está a $100\,{}^\circ\mathrm C$ se necesitan
$$
Q_{\mathrm{vap}}=0{,}10\cdot2{,}26\cdot10^6\,\mathrm J=2{,}26\cdot10^5\,\mathrm J,
$$
mientras que para calentar la misma masa de $0$ a $100\,{}^\circ\mathrm C$ se necesitan $0{,}10\cdot4180\cdot100\,\mathrm J=4{,}18\cdot10^4\,\mathrm J$. La vaporización requiere, por tanto, unas $5{,}4$ veces la energía del calentamiento. En la condensación, el vapor cede la misma energía.
:::

:::richiamo{titolo="Calor latente de fusión y calor específico"}
Una masa $m_{\mathrm{fundida}}$ de una sustancia pura que se funde a temperatura constante absorbe el calor $Q=m_{\mathrm{fundida}}\ell_f$. Una masa $m$ que permanece en la misma fase y cuya temperatura cambia en $\Delta T$ intercambia el calor $Q=mc\Delta T$.
:::

::::teorema{#equilibrio-con-ghiaccio titolo="Equilibrio entre agua y hielo"}
En un recipiente aislado, de capacidad térmica despreciable y a la presión atmosférica normal, se mezclan una masa $m_a$ de agua a $t_a>0\,{}^\circ\mathrm C$ y una masa $m_g$ de hielo a $0\,{}^\circ\mathrm C$. Sean $c$ el calor específico del agua, $Q_{\mathrm{disp}}=m_ac\,t_a$ el calor que cede el agua al enfriarse hasta $0\,{}^\circ\mathrm C$ y $Q_{\mathrm{fus}}=m_g\ell_f$ el calor necesario para fundir todo el hielo. Entonces
$$
\begin{cases}
Q_{\mathrm{disp}}\le Q_{\mathrm{fus}}\ \Rightarrow\ t_f=0\,{}^\circ\mathrm C\ \text{y}\ m_{\mathrm{fundida}}=\dfrac{Q_{\mathrm{disp}}}{\ell_f},\\[10pt]
Q_{\mathrm{disp}}>Q_{\mathrm{fus}}\ \Rightarrow\ t_f=\dfrac{m_ac\,t_a-m_g\ell_f}{(m_a+m_g)\,c}.
\end{cases}
$$
La comparación entre $Q_{\mathrm{disp}}$ y $Q_{\mathrm{fus}}$ permite determinar cuál de los dos casos se presenta antes de escribir el balance.

:::dimostrazione
Si $Q_{\mathrm{disp}}\le Q_{\mathrm{fus}}$, el agua que se enfría hasta $0\,{}^\circ\mathrm C$ no cede suficiente energía para fundir todo el hielo. El agua y el hielo solo pueden coexistir en equilibrio a $0\,{}^\circ\mathrm C$, por lo que $t_f=0\,{}^\circ\mathrm C$. Todo el calor cedido se utiliza para fundir una parte del hielo, por lo que $m_{\mathrm{fundida}}\ell_f=Q_{\mathrm{disp}}$ y se obtiene $m_{\mathrm{fundida}}$.

Si $Q_{\mathrm{disp}}>Q_{\mathrm{fus}}$, el hielo se funde por completo y la energía sobrante calienta el agua. Una vez alcanzado el equilibrio, toda el agua está en estado líquido a la temperatura $t_f>0\,{}^\circ\mathrm C$. El agua inicial cede $m_ac(t_a-t_f)$. El hielo absorbe $m_g\ell_f$ para fundirse y luego $m_gc\,t_f$ para elevar la temperatura del agua obtenida de $0\,{}^\circ\mathrm C$ a $t_f$. Como el recipiente está aislado, el calor cedido es igual al absorbido:
$$
\begin{aligned}
m_ac(t_a-t_f)&=m_g\ell_f+m_gc\,t_f\\[6pt]
m_ac\,t_a-m_g\ell_f&=(m_a+m_g)\,c\,t_f\\[6pt]
t_f&=\frac{m_ac\,t_a-m_g\ell_f}{(m_a+m_g)\,c}.
\end{aligned}
$$
El numerador es $Q_{\mathrm{disp}}-Q_{\mathrm{fus}}$ y es positivo por hipótesis, por lo que $t_f>0\,{}^\circ\mathrm C$, como se requería.
:::
::::

:::esempio{titolo="Agua caliente sobre una pequeña cantidad de hielo"}
Se vierten $0{,}50\,\mathrm{kg}$ de agua a $40\,{}^\circ\mathrm C$ sobre $0{,}10\,\mathrm{kg}$ de hielo a $0\,{}^\circ\mathrm C$. Las cantidades de calor son $Q_{\mathrm{disp}}=0{,}50\cdot4180\cdot40\,\mathrm J=83\,600\,\mathrm J$ y $Q_{\mathrm{fus}}=0{,}10\cdot334\,000\,\mathrm J=33\,400\,\mathrm J$. Como $Q_{\mathrm{disp}}>Q_{\mathrm{fus}}$, el hielo se funde por completo y
$$
t_f=\frac{83\,600-33\,400}{(0{,}50+0{,}10)\cdot4180}\,{}^\circ\mathrm C=\frac{50\,200}{2508}\,{}^\circ\mathrm C\simeq20{,}0\,{}^\circ\mathrm C.
$$
Con $0{,}20\,\mathrm{kg}$ de hielo, la temperatura final en función de la masa $x$ de agua a $40\,{}^\circ\mathrm C$ es cero mientras el agua no sea suficiente para fundir el hielo, es decir, para $x\le\dfrac{66\,800}{167\,200}\,\mathrm{kg}\simeq0{,}40\,\mathrm{kg}$. Para valores mayores de $x$ aumenta según la segunda fórmula del teorema.

::grafico{f="max(0,(167200*x-66800)/(4180*(x+0.2)))" punti="0.4,0,pieno,umbral" xmin=0 xmax=2 ymin=-4 ymax=36 nomi="x,t" titolo="Temperatura final $t_f$ en grados Celsius, con $0{,}20\,\mathrm{kg}$ de hielo y una masa $x$ de agua a $40\,{}^\circ\mathrm C$"}
:::

## Transferencia de calor

:::teorema{#trasmissione titolo="Conducción, convección y radiación"}
En la **conducción**, la energía se transfiere a través de la materia sin transporte macroscópico de materia. Sea $\kappa$ la conductividad térmica de una pared plana homogénea de área $A$ y espesor $d$. En régimen estacionario, si las temperaturas de las dos caras son $T_h>T_c$, la potencia térmica del lado caliente al frío es
$$
P=\kappa A\frac{T_h-T_c}{d}.
$$
El régimen estacionario implica que la pared no acumula energía. Si dos capas están en contacto perfecto y las pérdidas laterales son despreciables, la potencia que atraviesa la primera es igual a la que atraviesa la segunda. Para cada una se cumple $\Delta T_i=P\dfrac{d_i}{\kappa_i A}$. Al sumar las caídas de temperatura se obtiene
$$
P=\frac{T_h-T_c}{\dfrac{d_1}{\kappa_1 A}+\dfrac{d_2}{\kappa_2 A}}.
$$
El término $\dfrac d{\kappa A}$ es la resistencia térmica de la capa, expresada en $\mathrm{K/W}$. Dos capas idénticas tienen una resistencia total doble que una sola, por lo que, a igualdad de temperaturas exteriores, transfieren la mitad de la potencia.

En la **convección**, el movimiento de un fluido transporta energía. En la **radiación**, la energía se propaga en forma de radiación electromagnética, incluso en el vacío. Para una superficie gris de área $A$ y emisividad $\varepsilon$, situada en un gran entorno isotermo a $T_a$, la potencia neta saliente es
$$
P_{\mathrm{net}}=\varepsilon\sigma A(T^4-T_a^4),
\qquad
\sigma=5{,}67\cdot10^{-8}\,\mathrm{W/(m^2\,K^4)}.
$$
Las temperaturas son absolutas. Si la superficie está más fría que el entorno, $P_{\mathrm{net}}<0$ y por radiación entra más energía de la que sale.
:::

:::esempio{titolo="Pared con una capa aislante"}
Una pared de ladrillos de área $10\,\mathrm{m^2}$, espesor $0{,}25\,\mathrm m$ y conductividad térmica $0{,}80\,\mathrm{W/(m\,K)}$ separa un recinto a $20\,{}^\circ\mathrm C$ del exterior a $0\,{}^\circ\mathrm C$. Su resistencia térmica es $R_1=\dfrac{0{,}25}{0{,}80\cdot10}\,\mathrm{K/W}=0{,}03125\,\mathrm{K/W}$, por lo que $P=\dfrac{20}{0{,}03125}\,\mathrm W=640\,\mathrm W$. Se añade una capa aislante de espesor $0{,}060\,\mathrm m$ y conductividad térmica $0{,}040\,\mathrm{W/(m\,K)}$, con $R_2=\dfrac{0{,}060}{0{,}040\cdot10}\,\mathrm{K/W}=0{,}15\,\mathrm{K/W}$. Ahora
$$
P=\frac{20}{0{,}03125+0{,}15}\,\mathrm W\simeq110\,\mathrm W.
$$
La potencia se reduce aproximadamente a una sexta parte. La caída de temperatura en los ladrillos es $PR_1\simeq3{,}4\,\mathrm K$, por lo que la superficie de separación está a unos $16{,}6\,{}^\circ\mathrm C$ y casi toda la diferencia de temperatura se concentra en la capa de mayor resistencia.

::grafico{linee="0,20 25,16.55 31,0" punti="25,16.55,pieno,interfaz" xmin=-4 xmax=36 ymin=-3 ymax=27 nomi="x,t" titolo="Temperatura $t$ en grados Celsius en la pared de dos capas: ladrillos de $0$ a $25\,\mathrm{cm}$, aislante de $25$ a $31\,\mathrm{cm}$"}
:::

:::richiamo{titolo="Conducción en una pared plana"}
En régimen estacionario, la potencia térmica que atraviesa una pared plana homogénea de área $A$, espesor $d$ y conductividad térmica $\kappa$, con las caras a las temperaturas $T_h>T_c$, es $P=\kappa A\dfrac{T_h-T_c}{d}=\dfrac{T_h-T_c}{R}$, con $R=\dfrac{d}{\kappa A}$.
:::

::::teorema{#resistenze-parallelo titolo="Paredes en paralelo y suma de potencias"}
Una pared está formada por dos partes contiguas de resistencias térmicas $R_1$ y $R_2$ que tienen las mismas temperaturas $T_h$ y $T_c$ en las caras exteriores. En régimen estacionario y sin intercambio de calor entre las dos partes, la potencia total es
$$
P=(T_h-T_c)\left(\frac{1}{R_1}+\frac{1}{R_2}\right),
$$
es decir, la pared tiene una resistencia equivalente $R_{\mathrm{eq}}$ con $\dfrac{1}{R_{\mathrm{eq}}}=\dfrac{1}{R_1}+\dfrac{1}{R_2}$. La resistencia equivalente es menor que la menor de las dos resistencias $R_1$ y $R_2$.

:::dimostrazione
Las dos partes tienen las mismas temperaturas en las caras exteriores y, por tanto, la misma diferencia $\Delta T=T_h-T_c$. Para la conducción en cada parte se tiene $P_1=\dfrac{\Delta T}{R_1}$ y $P_2=\dfrac{\Delta T}{R_2}$. Como no hay intercambio lateral, la potencia total es la suma de las dos:
$$
P=P_1+P_2=\Delta T\left(\frac{1}{R_1}+\frac{1}{R_2}\right).
$$
Para una única pared equivalente, la misma potencia vale $P=\dfrac{\Delta T}{R_{\mathrm{eq}}}$. Al comparar los dos resultados se obtiene $\dfrac{1}{R_{\mathrm{eq}}}=\dfrac{1}{R_1}+\dfrac{1}{R_2}$. Como $\dfrac{1}{R_{\mathrm{eq}}}>\dfrac{1}{R_1}$ y $\dfrac{1}{R_{\mathrm{eq}}}>\dfrac{1}{R_2}$, se cumple que $R_{\mathrm{eq}}<R_1$ y $R_{\mathrm{eq}}<R_2$.
:::
::::

:::esempio{titolo="Pared con una puerta"}
Una pared de área total $10\,\mathrm{m^2}$ está formada por una parte de ladrillos de área $8\,\mathrm{m^2}$, espesor $0{,}25\,\mathrm m$ y $\kappa=0{,}80\,\mathrm{W/(m\,K)}$ y por una puerta de madera de área $2\,\mathrm{m^2}$, espesor $0{,}040\,\mathrm m$ y $\kappa=0{,}15\,\mathrm{W/(m\,K)}$. La diferencia de temperatura entre las caras es $20\,\mathrm K$. Las resistencias son $R_p=\dfrac{0{,}25}{0{,}80\cdot8}\,\mathrm{K/W}\simeq0{,}0391\,\mathrm{K/W}$ y $R_d=\dfrac{0{,}040}{0{,}15\cdot2}\,\mathrm{K/W}\simeq0{,}133\,\mathrm{K/W}$. Las potencias son $P_p=\dfrac{20}{R_p}=512\,\mathrm W$ y $P_d=\dfrac{20}{R_d}=150\,\mathrm W$, por lo que
$$
P=512\,\mathrm W+150\,\mathrm W=662\,\mathrm W.
$$
La puerta ocupa el $20\%$ del área y transmite aproximadamente el $23\%$ de la potencia total.
:::

:::esempio{titolo="Potencia irradiada por la piel"}
La superficie de la piel de una persona, de área $1{,}5\,\mathrm{m^2}$ y con $\varepsilon=0{,}95$, está a $34\,{}^\circ\mathrm C$, es decir, $307{,}15\,\mathrm K$, en una habitación a $20\,{}^\circ\mathrm C$, es decir, $293{,}15\,\mathrm K$. La potencia neta saliente es
$$
P_{\mathrm{net}}=0{,}95\cdot5{,}67\cdot10^{-8}\cdot1{,}5\cdot\left(307{,}15^4-293{,}15^4\right)\,\mathrm W\simeq122\,\mathrm W.
$$
El signo positivo indica que la persona emite más energía de la que absorbe de las paredes.
:::

:::attenzione
En la fórmula de la radiación, las temperaturas son absolutas. Para $30\,{}^\circ\mathrm C$ y $10\,{}^\circ\mathrm C$, el término $T^4-T_a^4$ vale $303{,}15^4-283{,}15^4\simeq2{,}0\cdot10^9\,\mathrm K^4$, mientras que con los valores en grados Celsius se obtendría $30^4-10^4=8\cdot10^5\,\mathrm K^4$, unas $2500$ veces menos.
:::

## Estado de un gas ideal

:::teorema{#gas-ideale titolo="Ecuación de estado de los gases ideales"}
El **gas ideal** es un modelo en el que las partículas tienen un volumen despreciable y, entre choques elásticos, se mueven sin interactuar. El modelo describe de forma aproximada muchos gases diluidos y alejados de la condensación. En equilibrio,
$$
pV=nRT,
\qquad R=8{,}314\,\mathrm{J/(mol\,K)}.
$$
Aquí $p$ es la presión absoluta, $V$ el volumen, $n$ la cantidad de sustancia en moles y $T$ la temperatura absoluta. Si la masa es $m$ y la masa molar es $M$, se tiene $n=\dfrac mM$, con unidades de masa coherentes. Con $R$ expresada en las unidades indicadas se usan pascales, metros cúbicos y kelvin.

Si la cantidad de gas es la misma en ambos estados, $nR$ es constante y
$$
\frac{p_1V_1}{T_1}=\frac{p_2V_2}{T_2}.
$$
A temperatura constante, $pV$ es constante, por lo que reducir el volumen a la mitad duplica la presión. A presión constante, $V$ es proporcional a $T$. A volumen constante, $p$ es proporcional a $T$. Estas proporciones se refieren a una cantidad fija de gas. Si se abre un recipiente y cambia la cantidad de sustancia, se aplica $pV=nRT$ con el valor de $n$ de cada estado.
:::

:::esempio{titolo="De la presión manométrica a la presión absoluta"}
Un manómetro indica $50\,\mathrm{kPa}$ en un recipiente situado donde la presión atmosférica es $100\,\mathrm{kPa}$. El valor indicado es $p_{\mathrm{man}}=p-p_{\mathrm{atm}}$, por lo que en la ecuación de estado se utiliza $p=150\,\mathrm{kPa}$. Si a temperatura constante se duplica el volumen del gas encerrado, la presión absoluta baja a $75\,\mathrm{kPa}$. En el mismo entorno, la nueva presión manométrica es, por tanto, $-25\,\mathrm{kPa}$. El signo negativo indica que la presión interna es inferior a la atmosférica.
:::

:::esempio{titolo="Comparación de estados a lo largo de una isoterma"}
A temperatura y cantidad de sustancia constantes, consideremos un estado con $p=200\,\mathrm{kPa}$ y $V=6\,\mathrm L$. Se tiene $pV=1200\,\mathrm{kPa\,L}=1200\,\mathrm J$. A $12\,\mathrm L$ la presión es $100\,\mathrm{kPa}$. En la gráfica, los dos puntos pertenecen a la misma rama de hipérbola. El valor absoluto de la pendiente disminuye a medida que aumenta $V$, por lo que incrementos iguales de volumen producen disminuciones de presión cada vez menores.

::grafico{f="1200/x" punti="6,200,pieno,A;12,100,pieno,B" xmin=4 xmax=16 ymin=0 ymax=320 nomi="V,p (kPa)" titolo="A lo largo de la isoterma, el producto pV vale 1200 kPa L"}
:::

:::esempio{titolo="Moles y masa de oxígeno"}
Una masa $8{,}0\,\mathrm g$ de oxígeno molecular $\mathrm O_2$, de masa molar $M=32\,\mathrm{g/mol}$, contiene $n=\dfrac mM=\dfrac{8{,}0}{32}\,\mathrm{mol}=0{,}25\,\mathrm{mol}$. En un volumen de $10\,\mathrm L=0{,}010\,\mathrm{m^3}$ a $300\,\mathrm K$, la presión absoluta es
$$
p=\frac{nRT}{V}=\frac{0{,}25\cdot8{,}314\cdot300}{0{,}010}\,\mathrm{Pa}\simeq6{,}24\cdot10^4\,\mathrm{Pa}.
$$
:::

::::teorema{#leggi-dei-gas titolo="Isotermas, isobaras e isocoras del gas ideal"}
Para una cantidad fija $n$ de gas ideal en equilibrio, con $T$ en kelvin:
- si $T$ es constante, $pV$ es constante (isoterma);
- si $p$ es constante, $\dfrac VT$ es constante (isobara);
- si $V$ es constante, $\dfrac pT$ es constante (isocora).

En el plano $p$-$V$, la isoterma es la rama de hipérbola $p=\dfrac{nRT}{V}$ y la tangente en uno de sus puntos tiene pendiente $-\dfrac pV$.

:::dimostrazione
Se cumple la ecuación de estado $pV=nRT$ con $n$ fijo, por lo que el producto $nR$ es constante en todas las transformaciones consideradas. A $T$ constante, el segundo miembro $nRT$ es constante, por lo que también lo es $pV$. A $p$ constante se divide entre $pT$ y se obtiene $\dfrac VT=\dfrac{nR}{p}$, constante. A $V$ constante se divide entre $VT$ y se obtiene $\dfrac pT=\dfrac{nR}{V}$, constante.

En la isoterma $p(V)=\dfrac{C}{V}$, con $C=nRT$ constante. La derivada es
$$
\frac{dp}{dV}=-\frac{C}{V^2}=-\frac{1}{V}\cdot\frac{C}{V}=-\frac{p}{V},
$$
que es la pendiente de la tangente.
:::
::::

:::esempio{titolo="Presión a volumen constante y cero absoluto"}
Un gas ideal en un recipiente rígido tiene una presión $100\,\mathrm{kPa}$ a $0\,{}^\circ\mathrm C$, es decir, $273{,}15\,\mathrm K$. Como $\dfrac pT$ es constante, a $t$ grados Celsius la presión es
$$
p(t)=100\cdot\frac{t+273{,}15}{273{,}15}\,\mathrm{kPa}.
$$
A $20\,{}^\circ\mathrm C$ vale $107{,}3\,\mathrm{kPa}$ y a $40\,{}^\circ\mathrm C$ vale $114{,}6\,\mathrm{kPa}$. La recta se anula a $t=-273{,}15\,{}^\circ\mathrm C$, es decir, a $T=0\,\mathrm K$. Esta es una extrapolación del modelo, pues los gases reales se condensan antes de alcanzar esa temperatura.

::grafico{f="100*(1+x/273.15)" punti="-273.15,0,pieno,cero absoluto;20,107.3,pieno;40,114.6,pieno" xmin=-320 xmax=80 ymin=-15 ymax=135 nomi="t,p" titolo="Presión de un gas ideal a volumen constante en función de la temperatura en grados Celsius"}
:::

:::attenzione
Con $R=8{,}314\,\mathrm{J/(mol\,K)}$, el volumen debe expresarse en metros cúbicos. Para $1\,\mathrm{mol}$ a $300\,\mathrm K$ en $25\,\mathrm L$, el valor correcto es $V=0{,}025\,\mathrm{m^3}$ y da $p\simeq9{,}98\cdot10^4\,\mathrm{Pa}$. Si se escribiera $V=25$, se obtendría $p\simeq99{,}8\,\mathrm{Pa}$, mil veces menos.
:::

## Modelo microscópico

:::definizione{#modello-cinetico titolo="Agitación térmica y energía interna"}
Las partículas del gas chocan con las paredes y cambia su cantidad de movimiento. Los impulsos repetidos producen una fuerza media sobre la pared, de la que se deriva la presión. En el modelo clásico, en equilibrio, la temperatura determina la energía cinética media de traslación por partícula:
$$
\langle K_{\mathrm{trasl}}\rangle=\frac32 k_BT,
\qquad k_B=1{,}381\cdot10^{-23}\,\mathrm{J/K}.
$$
Partículas con velocidades distintas contribuyen a la misma media. Para una partícula de masa $m_0$, $\langle K_{\mathrm{trasl}}\rangle=\frac12 m_0\langle v^2\rangle$. Por tanto, dos gases a la misma temperatura tienen la misma energía media de traslación por partícula. Las partículas más ligeras tienen una velocidad cuadrática media mayor según la relación $v_{\mathrm{rms}}=\sqrt{\dfrac{3k_BT}{m_0}}$.

Para un gas ideal monoatómico, la energía interna es la suma de las energías de traslación. Como el número de partículas es $N=nN_A$ y $N_Ak_B=R$, se obtiene
$$
U=N\langle K_{\mathrm{trasl}}\rangle=\frac32nRT,
\qquad
\Delta U=\frac32nR(T_f-T_i).
$$
A $300\,\mathrm K$, un mol tiene $U\simeq3741\,\mathrm J$ en el sistema de referencia del modelo. Si el gas ideal monoatómico cambia de volumen, pero vuelve a la misma temperatura y conserva el número de moles, la variación de energía interna es nula. En las moléculas compuestas, las rotaciones y vibraciones también pueden contribuir a la energía interna, por lo que el valor $\dfrac32 R$ de la capacidad térmica molar a volumen constante corresponde al modelo monoatómico clásico.
:::

:::richiamo{titolo="Teorema del impulso"}
Si sobre un punto material actúa una fuerza media $F$ en una dirección durante un intervalo de tiempo $\Delta t$, la variación de la componente de la cantidad de movimiento en esa dirección es $\Delta p=F\Delta t$. Esta relación también se aplica a la fuerza media ejercida por un conjunto de partículas sobre una pared, con el signo opuesto.
:::

::::teorema{#pressione-cinetica titolo="Presión y energía cinética de traslación"}
Un recipiente de volumen $V$ contiene $N$ partículas idénticas de masa $m_0$ que chocan elásticamente con las paredes y no interactúan entre sí. No hay ninguna dirección privilegiada, es decir, $\langle v_x^2\rangle=\langle v_y^2\rangle=\langle v_z^2\rangle$. Entonces
$$
p=\frac13\,\frac NV\,m_0\langle v^2\rangle,
\qquad
pV=\frac23\,N\langle K_{\mathrm{trasl}}\rangle.
$$
Al comparar con $pV=nRT=Nk_BT$ se obtiene $\langle K_{\mathrm{trasl}}\rangle=\dfrac32k_BT$, es decir, la relación entre temperatura y energía cinética media que se utiliza en la definición de agitación térmica.

:::dimostrazione
Se considera un recipiente cúbico de arista $L$ y volumen $V=L^3$. Una partícula con una componente de velocidad $v_x$ choca contra la pared perpendicular al eje $x$. El choque es elástico, por lo que $v_x$ cambia de signo y la variación de la cantidad de movimiento de la partícula tiene módulo $2m_0|v_x|$. La pared recibe un impulso igual y opuesto.

Entre dos choques sucesivos con la misma pared, la partícula recorre $2L$ a lo largo de $x$ en un tiempo $\dfrac{2L}{|v_x|}$. Por tanto, el número de choques por unidad de tiempo es $\dfrac{|v_x|}{2L}$. Por el teorema del impulso, la fuerza media de una partícula sobre la pared es
$$
F_1=2m_0|v_x|\cdot\frac{|v_x|}{2L}=\frac{m_0v_x^2}{L}.
$$
Al sumar las contribuciones de $N$ partículas, la fuerza total es $F=\dfrac{m_0}{L}\,N\langle v_x^2\rangle$. La pared tiene un área $L^2$, por lo que
$$
p=\frac{F}{L^2}=\frac{N m_0\langle v_x^2\rangle}{L^3}=\frac NV\,m_0\langle v_x^2\rangle.
$$
Como $v^2=v_x^2+v_y^2+v_z^2$ y no hay ninguna dirección privilegiada, $\langle v_x^2\rangle=\dfrac{\langle v^2\rangle}{3}$. Se obtiene $p=\dfrac13\dfrac NVm_0\langle v^2\rangle$. Al multiplicar por $V$ y utilizar $\langle K_{\mathrm{trasl}}\rangle=\dfrac12m_0\langle v^2\rangle$ se halla
$$
pV=\frac13\,N m_0\langle v^2\rangle=\frac23\,N\,\frac12m_0\langle v^2\rangle=\frac23\,N\langle K_{\mathrm{trasl}}\rangle.
$$
Al igualar a $Nk_BT$ se obtiene $\langle K_{\mathrm{trasl}}\rangle=\dfrac32k_BT$.
:::
::::

:::esempio{titolo="Velocidad cuadrática media del nitrógeno y del helio"}
A $300\,\mathrm K$, cada partícula tiene una energía media de traslación $\dfrac32\cdot1{,}381\cdot10^{-23}\cdot300\,\mathrm J\simeq6{,}21\cdot10^{-21}\,\mathrm J$, sea cual sea el gas. La masa de una molécula de nitrógeno es $m_0=\dfrac{28\cdot10^{-3}\,\mathrm{kg/mol}}{6{,}022\cdot10^{23}\,\mathrm{mol^{-1}}}\simeq4{,}65\cdot10^{-26}\,\mathrm{kg}$, por lo que
$$
v_{\mathrm{rms}}=\sqrt{\frac{3k_BT}{m_0}}\simeq517\,\mathrm{m/s}.
$$
Para el helio, de masa molar $4\cdot10^{-3}\,\mathrm{kg/mol}$, se obtiene $v_{\mathrm{rms}}\simeq1370\,\mathrm{m/s}$. El cociente entre las dos velocidades es $\sqrt{7}$, igual a la raíz cuadrada del cociente entre las masas. Para un mismo gas, la velocidad aumenta como $\sqrt T$.

::grafico{f="517*sqrt(x/300);1368*sqrt(x/300)" legenda="\text{Nitrógeno};\text{Helio}" punti="300,517,pieno;300,1368,pieno" xmin=0 xmax=400 ymin=0 ymax=1600 nomi="T,v" titolo="Velocidad cuadrática media $v$ en $\mathrm{m/s}$ en función de la temperatura absoluta $T$ en kelvin"}
:::

:::esempio{titolo="Variación de energía interna"}
La temperatura de $2{,}0\,\mathrm{mol}$ de un gas ideal monoatómico aumenta en $50\,\mathrm K$. En el modelo clásico
$$
\Delta U=\frac32\,nR\,\Delta T=\frac32\cdot2{,}0\cdot8{,}314\cdot50\,\mathrm J\simeq1{,}25\cdot10^3\,\mathrm J.
$$
El valor solo depende de las temperaturas inicial y final. Tanto si el calentamiento se produce a volumen constante como si se produce a presión constante o de otro modo, la variación de energía interna es la misma.
:::

## Interpretación de estados y transformaciones

:::osservazione{#lettura-grafici titolo="Estados y transformaciones en el plano presión-volumen"}
Un punto del diagrama $p$-$V$ representa un estado de equilibrio. Una línea representa una sucesión de estados cuando el proceso es lo bastante lento como para poder atribuir al gas una presión y una temperatura uniformes. Un tramo horizontal es una isobara. Un tramo vertical es una isocora. Una isoterma del gas ideal es una rama de hipérbola.

Entre dos estados con $p_1V_1=p_2V_2$ y el mismo número de moles, la ecuación de estado da $T_1=T_2$.

La ecuación de estado permite comparar los extremos. Para calcular el trabajo y el calor intercambiados hay que especificar cómo se pasa de un extremo al otro. En el capítulo sobre el primer principio se utiliza esta distinción para relacionar el balance energético con los distintos tramos de un diagrama.
:::

:::esempio{titolo="Un recorrido A-B-C y la isoterma de comparación"}
Se consideran los estados $A(6\,\mathrm L,\,100\,\mathrm{kPa})$, $B(6\,\mathrm L,\,200\,\mathrm{kPa})$ y $C(3\,\mathrm L,\,200\,\mathrm{kPa})$, unidos por una isocora $AB$ y una isobara $BC$. Los productos $pV$ valen $600\,\mathrm J$ en $A$, $1200\,\mathrm J$ en $B$ y $600\,\mathrm J$ en $C$. Para un número de moles fijo, la temperatura es proporcional a $pV$, por lo que $T_B=2T_A$ y $T_C=T_A$. Los estados $A$ y $C$ están en la misma isoterma, $p=\dfrac{600}{V}$, pero el gas pasa por una temperatura doble en el estado intermedio $B$.

::grafico{f="600/x" vettori="6,100,6,200;6,200,3,200" punti="6,100,pieno,A;6,200,pieno,B;3,200,pieno,C" xmin=2 xmax=10 ymin=0 ymax=250 nomi="V,p" titolo="Volumen en litros y presión en kilopascales. El recorrido $A\to B\to C$ y la isoterma $pV=600\,\mathrm J$ que pasa por $A$ y $C$"}
:::

:::attenzione
Dos estados con la misma presión no tienen por qué tener la misma temperatura. Los estados $A(6\,\mathrm L,\,100\,\mathrm{kPa})$ y $D(12\,\mathrm L,\,100\,\mathrm{kPa})$ tienen la misma presión, pero $pV$ vale $600\,\mathrm J$ en $A$ y $1200\,\mathrm J$ en $D$. Para el mismo número de moles se deduce $T_D=2T_A$.
:::
