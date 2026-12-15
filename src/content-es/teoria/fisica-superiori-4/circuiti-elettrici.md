---
titolo: "Circuitos eléctricos y leyes de Kirchhoff"
sommario: "Cómo leer un esquema, asignar sentidos a las corrientes y polaridades a las tensiones y reconocer qué cambia tras la conmutación de un circuito RC."
---

## Nodos, ramas y componentes ideales

:::definizione{#nodi-rami titolo="Lectura de un esquema eléctrico"}
Un **nodo** es el conjunto de puntos conectados por hilos ideales sin componentes interpuestos. Como en un hilo ideal la caída de tensión es nula, todos los puntos del nodo tienen el mismo potencial. Una **rama** une dos nodos y puede contener varios componentes. Una **malla** es un recorrido cerrado a lo largo de las ramas.

Para reconocer dos resistores en paralelo se siguen los hilos desde ambos terminales. Si cada terminal del primero está en el mismo nodo que el terminal correspondiente del segundo, ambos resistores tienen la misma diferencia de potencial entre sus extremos. Para reconocer dos resistores en serie se examina la conexión entre ellos. Si en ese punto solo confluyen los dos resistores, toda la corriente que sale del primero entra en el segundo.
:::

:::osservazione
Un generador ideal mantiene entre sus bornes una diferencia de potencial $\mathcal E$, llamada **fuerza electromotriz**. Se mide en voltios y representa la energía suministrada por unidad de carga. En el esquema, el borne positivo de la pila corresponde a la placa más larga. Cuando la pila alimenta por sí sola un circuito resistivo, la corriente convencional en el circuito exterior va del borne positivo al negativo.

Si se desconoce el sentido de la corriente en una rama, se elige una flecha de referencia antes de escribir las ecuaciones. Un valor como $I=-0{,}40\,\mathrm A$ representa una corriente de módulo $0{,}40\,\mathrm A$ dirigida en sentido opuesto al de esa flecha.
:::

:::attenzione
Dos resistores con un punto en común no están en serie si en ese punto está conectada una tercera rama. Si por el primer resistor circulan $3\,\mathrm A$ y por la tercera rama salen $2\,\mathrm A$, por el segundo resistor circulan $3\,\mathrm A-2\,\mathrm A=1\,\mathrm A$. Las dos corrientes son distintas, por lo que la regla de la conexión en serie no se aplica.
:::

## Resistencias en serie

:::richiamo{titolo="Ley de Ohm"}
Si por un resistor de resistencia $R$ circula una corriente $I$, la diferencia de potencial entre sus extremos vale $\Delta V=IR$. Véase el tema sobre la corriente y las leyes de Ohm.
:::

::::teorema{#serie titolo="La misma corriente y tensiones que se suman"}
En una serie de resistores, la corriente es común porque en las conexiones intermedias no circula corriente hacia otras ramas. La **resistencia equivalente** es el valor de la resistencia de un único resistor que, a la misma tensión, absorbería la misma corriente que toda la serie.
$$
R_{\mathrm{eq}}=R_1+R_2+\cdots.
$$

:::dimostrazione
Para dos resistores, la tensión entre los extremos de la serie es la suma de las dos caídas. Como la corriente es común, la ley de Ohm da
$$
\begin{aligned}
\Delta V &= \Delta V_1+\Delta V_2 \\[6pt]
&= IR_1+IR_2 \\[6pt]
&= I(R_1+R_2).
\end{aligned}
$$
La misma relación escrita para un único resistor es $\Delta V=IR_{\mathrm{eq}}$. Por tanto, el coeficiente de $I$ es $R_1+R_2$.
:::
::::

:::esempio{titolo="Caídas de tensión a lo largo de una serie"}
En el circuito representado, la pila mantiene $12\,\mathrm V$ entre los extremos de la serie. Como $R_{\mathrm{eq}}=4\,\Omega+8\,\Omega=12\,\Omega$, por los dos resistores circula
$$
I=\frac{12\,\mathrm V}{12\,\Omega}=1\,\mathrm A.
$$
En el primer resistor, la caída es $1\,\mathrm A\cdot4\,\Omega=4\,\mathrm V$. En el segundo es $1\,\mathrm A\cdot8\,\Omega=8\,\mathrm V$. Partiendo del borne negativo a $0\,\mathrm V$, se sube a $12\,\mathrm V$ al atravesar la pila, después se baja a $8\,\mathrm V$ entre los dos resistores y se vuelve a $0\,\mathrm V$.

::schema{riferimento=0 linee="0,1.48 0,3 1.4,3;2.8,3 4.2,3;5.6,3 7,3 7,0 0,0 0,1.16;-0.44,1.48 0.44,1.48;-0.27,1.16 0.27,1.16;1.4,2.72 2.8,2.72 2.8,3.28 1.4,3.28 1.4,2.72;4.2,2.72 5.6,2.72 5.6,3.28 4.2,3.28 4.2,2.72" frecce="0.8,3.85,2.2,3.85,I" etichette="0.9,1.32,12 V;2.1,2.25,4 Ω;4.9,2.25,8 Ω" titolo="En la malla, la corriente atraviesa los dos resistores"}
:::

:::esempio{titolo="Potencia absorbida por cada resistor"}
En la serie de $4\,\Omega$ y $8\,\Omega$ por la que circulan $1\,\mathrm A$, la potencia disipada por un resistor es $P=I^2R$. El primero absorbe $(1\,\mathrm A)^2\cdot4\,\Omega=4\,\mathrm W$ y el segundo, $(1\,\mathrm A)^2\cdot8\,\Omega=8\,\mathrm W$. Como la corriente es la misma, la potencia es proporcional a la resistencia. La suma $12\,\mathrm W$ coincide con la potencia suministrada por la pila, $12\,\mathrm V\cdot1\,\mathrm A$.
:::

:::teorema{#partitore titolo="Divisor de tensión"}
Por dos resistores en serie conectados a una tensión $\Delta V_{\mathrm{tot}}$ circula una corriente $I=\dfrac{\Delta V_{\mathrm{tot}}}{R_1+R_2}$. Al sustituir en la relación $\Delta V_1=IR_1$ se obtiene
$$
\Delta V_1=\Delta V_{\mathrm{tot}}\frac{R_1}{R_1+R_2}.
$$
La fracción de tensión que recibe $R_1$ coincide con la fracción de la resistencia total que representa. Para $R_1=2\,\mathrm{k\Omega}$, $R_2=3\,\mathrm{k\Omega}$ y $\Delta V_{\mathrm{tot}}=10\,\mathrm V$ se tiene $\Delta V_1=10\,\mathrm V\cdot\dfrac{2}{5}=4\,\mathrm V$.
:::

:::attenzione
Una carga conectada a los extremos de $R_1$ modifica el divisor. Si la carga también vale $2\,\mathrm{k\Omega}$, la resistencia del conjunto en paralelo es $1\,\mathrm{k\Omega}$ y la tensión en ese grupo baja a $10\,\mathrm V\cdot\dfrac{1}{1+3}=2{,}5\,\mathrm V$. Por tanto, en el cálculo de la tensión en la carga interviene la resistencia equivalente del conjunto en paralelo.
:::

## Resistencias en paralelo

::::teorema{#parallelo titolo="La misma tensión y corrientes que se suman"}
Todas las ramas de una conexión en paralelo empiezan en un mismo nodo y terminan en otro nodo común. Como el potencial es único en cada nodo, los resistores tienen la misma tensión $\Delta V$. En el nodo donde se divide la corriente, la corriente total es la suma de las corrientes de las ramas.
$$
\frac{1}{R_{\mathrm{eq}}}=\frac{1}{R_1}+\frac{1}{R_2}+\cdots.
$$

:::dimostrazione
Para dos ramas, de la ley de Ohm se deduce
$$
I_{\mathrm{tot}}=\frac{\Delta V}{R_1}+\frac{\Delta V}{R_2}
=\Delta V\left(\frac{1}{R_1}+\frac{1}{R_2}\right).
$$
Por el único resistor equivalente circula la misma corriente para el mismo valor de $\Delta V$. Por tanto, el coeficiente de $\Delta V$ es $\dfrac{1}{R_{\mathrm{eq}}}$. Para dos resistores también se puede escribir $R_{\mathrm{eq}}=\dfrac{R_1R_2}{R_1+R_2}$.
:::
::::

:::esempio{titolo="Cómo se divide la corriente"}
En la conexión en paralelo de $R_1=6\,\Omega$ y $R_2=3\,\Omega$, la pila mantiene $V_A-V_B=12\,\mathrm V$ en ambas ramas. Por la rama de $6\,\Omega$ circulan $2\,\mathrm A$, por lo que la rama con la mitad de resistencia conduce el doble de corriente, $4\,\mathrm A$. La pila suministra en total $6\,\mathrm A$, de donde se obtiene $R_{\mathrm{eq}}=\dfrac{12\,\mathrm V}{6\,\mathrm A}=2\,\Omega$.

::schema{riferimento=0 linee="0,1.48 0,3 6,3 6,2.12;6,0.88 6,0 0,0 0,1.16;3,3 3,2.12;3,0.88 3,0;-0.44,1.48 0.44,1.48;-0.27,1.16 0.27,1.16;2.73,0.88 3.27,0.88 3.27,2.12 2.73,2.12 2.73,0.88;5.73,0.88 6.27,0.88 6.27,2.12 5.73,2.12 5.73,0.88" punti="3,3,A,pieno;3,0,B,pieno" frecce="3.92,2.16,3.92,0.83,I_1;6.95,2.16,6.95,0.83,I_2" etichette="0.9,1.32,12 V;2.13,1.51,6 Ω;5.06,1.51,3 Ω" titolo="Los dos resistores están conectados a los mismos nodos A y B"}
:::

:::osservazione
La resistencia equivalente de varias resistencias positivas en paralelo es menor que la más pequeña. En efecto, añadir una rama aumenta la corriente total a tensión fija. En un circuito mixto se puede usar una resistencia equivalente para calcular la corriente suministrada y después volver al esquema inicial. Por ejemplo, si el conjunto en paralelo de $2\,\Omega$ está en serie con un resistor de $4\,\Omega$ a una tensión de $18\,\mathrm V$, la corriente de la serie vale $3\,\mathrm A$. En el conjunto en paralelo caen $3\,\mathrm A\cdot2\,\Omega=6\,\mathrm V$, por lo que las ramas de $6\,\Omega$ y $3\,\Omega$ conducen respectivamente $1\,\mathrm A$ y $2\,\mathrm A$.
:::

::::teorema{#partitore-corrente titolo="Divisor de corriente"}
Por dos resistores $R_1$ y $R_2$ en paralelo, por los que circula en total una corriente $I_{\mathrm{tot}}$, pasan respectivamente las corrientes
$$
I_1=I_{\mathrm{tot}}\frac{R_2}{R_1+R_2},
\qquad
I_2=I_{\mathrm{tot}}\frac{R_1}{R_1+R_2}.
$$
La rama de menor resistencia conduce la corriente mayor. Las fórmulas reparten una corriente conocida sin calcular primero la tensión del conjunto en paralelo.

:::dimostrazione
Las dos ramas tienen la misma tensión $\Delta V$ y se cumple $\Delta V=I_{\mathrm{tot}}R_{\mathrm{eq}}$ con $R_{\mathrm{eq}}=\dfrac{R_1R_2}{R_1+R_2}$. La ley de Ohm aplicada a la primera rama da
$$
\begin{aligned}
I_1 &= \frac{\Delta V}{R_1} \\[6pt]
&= \frac{I_{\mathrm{tot}}}{R_1}\cdot\frac{R_1R_2}{R_1+R_2} \\[6pt]
&= I_{\mathrm{tot}}\frac{R_2}{R_1+R_2}.
\end{aligned}
$$
Al intercambiar $R_1$ y $R_2$ se obtiene la corriente $I_2$.
:::
::::

:::esempio{titolo="Una corriente dividida entre dos ramas"}
A un nodo llegan $6\,\mathrm A$ que se dividen entre $R_1=6\,\Omega$ y $R_2=3\,\Omega$. Se tiene $I_1=6\,\mathrm A\cdot\dfrac{3}{9}=2\,\mathrm A$ y $I_2=6\,\mathrm A\cdot\dfrac{6}{9}=4\,\mathrm A$. La tensión en el conjunto en paralelo es $6\,\mathrm A\cdot2\,\Omega=12\,\mathrm V$ y $\dfrac{12\,\mathrm V}{6\,\Omega}=2\,\mathrm A$ confirma la primera corriente.
:::

:::attenzione
Tras la suma $\dfrac{1}{R_1}+\dfrac{1}{R_2}$ queda calcular el inverso del resultado para obtener la resistencia equivalente. Para $6\,\Omega$ y $3\,\Omega$ se tiene $\dfrac{1}{6}+\dfrac{1}{3}=\dfrac{1}{2}\,\Omega^{-1}$, por lo que $R_{\mathrm{eq}}=2\,\Omega$. El valor $0{,}5$ que se obtendría sin calcular el inverso sería una conductancia en siemens y no una resistencia.
:::

## Leyes de Kirchhoff

:::teorema{#kirchhoff titolo="Conservación de la carga y de la energía"}
La **ley de los nodos** expresa la conservación de la carga. En un nodo del modelo de circuitos en el que no se acumula carga, la suma de las corrientes que entran es igual a la suma de las que salen. Si entran $2\,\mathrm A$ y $3\,\mathrm A$ y por una rama salen $1\,\mathrm A$, por la otra rama salen $2\,\mathrm A+3\,\mathrm A-1\,\mathrm A=4\,\mathrm A$.

La **ley de las mallas** establece que la suma algebraica de las variaciones de potencial a lo largo de un recorrido cerrado es cero si el circuito de parámetros concentrados no está enlazado con un flujo magnético variable. Al recorrer un resistor en el sentido elegido como positivo para $I$, se escribe $-RI$. En sentido opuesto se escribe $+RI$. Al pasar por el generador ideal del borne negativo al positivo se escribe $+\mathcal E$. En el sentido inverso se escribe $-\mathcal E$.
:::

:::esempio{titolo="Dos generadores en oposición"}
Se elige como positivo el sentido en el que se atraviesa el generador de $4\,\mathrm V$ del borne negativo al positivo. Para dos generadores en oposición de $4\,\mathrm V$ y $12\,\mathrm V$ y una resistencia total $4\,\Omega$, el balance de la malla es
$$
4\,\mathrm V-12\,\mathrm V-(4\,\Omega)I=0
\quad\Longrightarrow\quad
I=-2\,\mathrm A.
$$
El signo indica que la corriente circula en el sentido impuesto por el generador de $12\,\mathrm V$. Al recorrer la malla en el sentido real de la corriente, el generador mayor suministra $12\,\mathrm J$ por culombio. El menor absorbe $4\,\mathrm J$ y la resistencia disipa los $8\,\mathrm J$ restantes.
:::

:::esempio{titolo="Tres ramas con dos generadores"}
Entre los nodos $A$ y $B$ se conectan tres ramas. La primera contiene una pila ideal de $12\,\mathrm V$ en serie con $R_1=6\,\Omega$. La segunda contiene una pila de $6\,\mathrm V$ con $R_2=3\,\Omega$. En la tercera solo hay $R_3=6\,\Omega$. Las dos pilas tienen el borne positivo del lado de $A$.

Si se representa por $V$ la diferencia $V_A-V_B$ y se eligen todas las corrientes dirigidas desde $A$ hacia $B$, la ley de Ohm aplicada a cada rama da
$$
\begin{aligned}
I_1 &= \frac{V-12\,\mathrm V}{6\,\Omega}, \qquad
I_2 = \frac{V-6\,\mathrm V}{3\,\Omega},\\[6pt]
I_3 &= \frac{V}{6\,\Omega}.
\end{aligned}
$$
Como todas las flechas salen de $A$, el balance es $I_1+I_2+I_3=0$. Al multiplicar la ecuación por $6\,\Omega$ se obtiene $4V-24\,\mathrm V=0$, por lo que $V=6\,\mathrm V$. La primera rama conduce $1\,\mathrm A$ desde $B$ hacia $A$, la segunda tiene $I_2=0$ porque $V$ coincide con la tensión de su pila y la tercera conduce $1\,\mathrm A$ desde $A$ hacia $B$.

::schema{riferimento=0 linee="0,2.63 0,3.1;0,4.15 0,4.7 7,4.7 7,2.9;7,1.8 7,0 0,0 0,2.34;-0.4,2.63 0.4,2.63;-0.24,2.34 0.24,2.34;-0.26,3.1 0.26,3.1 0.26,4.15 -0.26,4.15 -0.26,3.1;3.5,4.7 3.5,4.15;3.5,3.1 3.5,2.63;3.5,2.34 3.5,0;3.1,2.63 3.9,2.63;3.26,2.34 3.74,2.34;3.24,3.1 3.76,3.1 3.76,4.15 3.24,4.15 3.24,3.1;6.74,1.8 7.26,1.8 7.26,2.9 6.74,2.9 6.74,1.8" punti="3.5,4.7,A,pieno;3.5,0,B,pieno" frecce="0.95,1.73,0.95,0.53,I_1;4.45,1.73,4.45,0.53,I_2;7.95,1.73,7.95,0.53,I_3" etichette="0.89,2.47,12 V;0.9,3.63,6 Ω;4.35,2.47,6 V;4.39,3.63,3 Ω;7.88,2.43,6 Ω" titolo="Todas las flechas de referencia apuntan del nodo A al nodo B"}
:::

:::osservazione
En el circuito de tres ramas hay dos nodos, $A$ y $B$. La ley de los nodos escrita en $A$ y la escrita en $B$ contienen la misma información, porque toda corriente que sale de $A$ entra en $B$. Por tanto, en un circuito con $n$ nodos hay $n-1$ ecuaciones de nodos independientes. Las incógnitas son las tres corrientes de las ramas, por lo que se necesitan una ecuación de nodos y dos de mallas. Al introducir la tensión $V=V_A-V_B$, la ley de Ohm escrita para cada rama expresa la corriente en función de $V$ y solo queda escribir la ecuación del nodo $A$.
:::

## Generador real

:::teorema{#generatore-reale titolo="Resistencia interna y tensión en los bornes"}
Un generador real se puede modelizar mediante una fuerza electromotriz ideal $\mathcal E$ en serie con una resistencia interna $r$. Si alimenta un resistor externo $R$, la misma corriente atraviesa $R$ y $r$. Se obtiene
$$
I=\frac{\mathcal E}{R+r},
\qquad V_{\mathrm{bornes}}=\mathcal E-rI=IR.
$$
En circuito abierto, el voltímetro ideal mide $\mathcal E$ porque la corriente es nula. Si la carga cierra el circuito, la caída $rI$ reduce la tensión disponible en el exterior. En el modelo, un cortocircuito externo tendría $R=0$ y una corriente $\dfrac{\mathcal E}{r}$, por lo que toda la potencia se disiparía en la resistencia interna.
:::

:::esempio{titolo="Pila con resistencia interna conectada a una carga"}
Una pila con $\mathcal E=12\,\mathrm V$ y $r=1\,\Omega$ alimenta un resistor de $R=5\,\Omega$. La corriente es $I=\dfrac{12\,\mathrm V}{6\,\Omega}=2\,\mathrm A$. La tensión en los bornes es $V_{\mathrm{bornes}}=12\,\mathrm V-(1\,\Omega)(2\,\mathrm A)=10\,\mathrm V$, que coincide con $IR=(2\,\mathrm A)(5\,\Omega)$. En un cortocircuito externo, la corriente sería $\dfrac{12\,\mathrm V}{1\,\Omega}=12\,\mathrm A$, seis veces mayor.

::schema{riferimento=0 linee="0,1.48 0,3 1.4,3;2.8,3 4.2,3;5.6,3 7,3 7,0 0,0 0,1.16;-0.44,1.48 0.44,1.48;-0.27,1.16 0.27,1.16;1.4,2.72 2.8,2.72 2.8,3.28 1.4,3.28 1.4,2.72;4.2,2.72 5.6,2.72 5.6,3.28 4.2,3.28 4.2,2.72" frecce="0.8,3.85,2.2,3.85,I" etichette="0.9,1.32,12 V;1.55,2.25,r = 1 Ω;4.35,2.25,R = 5 Ω" titolo="La resistencia interna $r$ está en serie con la fuerza electromotriz y con la carga $R$"}
:::

:::esempio{titolo="Parámetros obtenidos a partir de dos medidas"}
Se miden $11\,\mathrm V$ cuando el generador suministra $1\,\mathrm A$ y $9\,\mathrm V$ cuando suministra $3\,\mathrm A$. La tensión disminuye en $2\,\mathrm V$ para un aumento de $2\,\mathrm A$, por lo que
$$
r=\frac{11\,\mathrm V-9\,\mathrm V}{3\,\mathrm A-1\,\mathrm A}=1\,\Omega.
$$
Como para $1\,\mathrm A$ la caída interna es $1\,\mathrm V$, la fuerza electromotriz vale $11\,\mathrm V+1\,\mathrm V=12\,\mathrm V$. En la gráfica es la ordenada del punto de corte con el eje de tensiones.

::grafico{f="12-x" xmin=0 xmax=5 ymin=0 ymax=14 nomi="I,V" punti="0,12,pieno;1,11,pieno;3,9,pieno" titolo="Tensión en los bornes en voltios y corriente en amperios. A partir de las medidas se obtienen la tensión en vacío y la resistencia interna."}
:::

## Balance de potencias

:::teorema{#potenze titolo="Potencia suministrada y disipada"}
Para un generador real que alimenta una carga resistiva, el balance de la ley de las mallas es $\mathcal E=I(R+r)$. Al multiplicar por $I$ se pasa del balance de energías por unidad de carga al de energías por unidad de tiempo.
$$
\mathcal E I=I^2R+I^2r.
$$
Si una pila de $12\,\mathrm V$ con $r=1\,\Omega$ alimenta una carga $R=5\,\Omega$, la corriente vale $2\,\mathrm A$. La pila suministra $24\,\mathrm W$, de los que $20\,\mathrm W$ se transfieren a la carga y $4\,\mathrm W$ se disipan en el interior. La fracción útil vale $\dfrac{20}{24}\simeq83{,}3\%$.
:::

::::teorema{#massima-potenza titolo="Potencia máxima transferida a la carga"}
Un generador de fuerza electromotriz $\mathcal E$ y resistencia interna $r$ alimenta una carga $R>0$. La potencia disipada en la carga es
$$
P=\frac{\mathcal E^2R}{(R+r)^2}
$$
y alcanza el máximo $P_{\max}=\dfrac{\mathcal E^2}{4r}$ para $R=r$. En ese caso, la potencia suministrada se divide a partes iguales entre la carga y la resistencia interna.

:::dimostrazione
De la corriente $I=\dfrac{\mathcal E}{R+r}$ se deduce $P=I^2R=\dfrac{\mathcal E^2R}{(R+r)^2}$. Se cumple la identidad $(R+r)^2-4Rr=(R-r)^2$ y el segundo miembro es no negativo. Por tanto, $(R+r)^2\ge4Rr$ y, como $R>0$, se tiene
$$
P=\frac{\mathcal E^2R}{(R+r)^2}\le\frac{\mathcal E^2R}{4Rr}=\frac{\mathcal E^2}{4r}.
$$
La igualdad se cumple si y solo si $(R-r)^2=0$, es decir, para $R=r$. En ese caso las potencias $I^2R$ y $I^2r$ son iguales.
:::
::::

:::esempio{titolo="Potencia en la carga al variar R"}
Para $\mathcal E=12\,\mathrm V$ y $r=1\,\Omega$, la potencia en la carga vale $P=\dfrac{144\,R}{(R+1)^2}$ en vatios, con $R$ en ohmios. Para $R=1\,\Omega$ se obtiene $\dfrac{144}{4}\,\mathrm W=36\,\mathrm W$, es decir, el máximo $\dfrac{\mathcal E^2}{4r}$. Para $R=5\,\Omega$ se obtienen $\dfrac{720}{36}\,\mathrm W=20\,\mathrm W$, como en el ejemplo de la pila de $12\,\mathrm V$. En el máximo, el rendimiento $\dfrac{R}{R+r}$ vale $50\%$, por lo que la mitad de los $72\,\mathrm W$ suministrados se disipa en el interior.

::grafico{f="144*x/(1+x)^2" xmin=0 xmax=10 ymin=0 ymax=40 nomi="R,P" punti="1,36,pieno;5,20,pieno" titolo="Potencia en la carga en vatios en función de $R$ en ohmios, con $\mathcal E=12\,\mathrm V$ y $r=1\,\Omega$"}
:::

:::osservazione
Cuando se recarga una pila, la corriente entra por el borne positivo. Si $I$ representa el módulo de esa corriente, la tensión en los bornes es $\mathcal E+rI$. En el balance de potencias, la parte ideal de la pila absorbe $\mathcal E I$ y la resistencia interna sigue disipando $I^2r$, que es positivo en ambos sentidos.
:::

## Carga de un condensador a través de un resistor

:::richiamo{titolo="Derivada de una exponencial"}
Para una constante $a$, la función $e^{-at}$ tiene derivada $-a\,e^{-at}$ respecto a $t$. La corriente es la derivada de la carga respecto al tiempo, $I=\dfrac{dq}{dt}$.
:::

::::teorema{#carica-rc titolo="Régimen transitorio de carga de un circuito RC"}
Un condensador de capacidad $C$ inicialmente descargado se conecta en serie a una resistencia $R$ y a un generador ideal $\mathcal E$. La tensión $V_C$ entre las placas vale $\dfrac{q}{C}$, donde $q$ es la carga de la placa conectada a la parte positiva del circuito. La ecuación de la malla da $\mathcal E=RI+V_C$. Justo después de cerrar el circuito, $V_C=0$ y toda la tensión del generador cae en el resistor. A medida que $q$ crece, $V_C$ aumenta y la tensión disponible en el resistor disminuye.

En el modelo ideal, para $t$ medido desde el cierre del circuito,
$$
\begin{aligned}
\tau &= RC,\\[6pt]
V_C(t) &= \mathcal E(1-e^{-\frac{t}{\tau}}),\\[6pt]
q(t) &= CV_C(t),\\[6pt]
I(t) &= \frac{\mathcal E}{R}e^{-\frac{t}{\tau}}.
\end{aligned}
$$
La **constante de tiempo** $\tau$ se mide en segundos porque $\Omega\cdot\mathrm F=\mathrm s$. El cociente $\dfrac{t}{\tau}$ es adimensional.

:::dimostrazione
Se comprueba por sustitución que la función indicada satisface la ecuación de la malla y la condición inicial. Como $q=CV_C$, la corriente es $I=\dfrac{dq}{dt}=C\dfrac{dV_C}{dt}$, por lo que la ecuación $\mathcal E=RI+V_C$ se convierte en
$$
\mathcal E=RC\frac{dV_C}{dt}+V_C=\tau\frac{dV_C}{dt}+V_C.
$$
Para $V_C(t)=\mathcal E(1-e^{-\frac{t}{\tau}})$, la derivada es $\dfrac{dV_C}{dt}=\dfrac{\mathcal E}{\tau}e^{-\frac{t}{\tau}}$ y se obtiene
$$
\begin{aligned}
\tau\frac{dV_C}{dt}+V_C &= \mathcal E e^{-\frac{t}{\tau}}+\mathcal E-\mathcal E e^{-\frac{t}{\tau}} \\[6pt]
&= \mathcal E.
\end{aligned}
$$
Por tanto, la ecuación de la malla se cumple en todo instante. Para $t=0$ se tiene $V_C(0)=\mathcal E(1-1)=0$, como corresponde al condensador descargado. La corriente se deduce de $I=C\dfrac{dV_C}{dt}=\dfrac{C\mathcal E}{\tau}e^{-\frac{t}{\tau}}=\dfrac{\mathcal E}{R}e^{-\frac{t}{\tau}}$.
:::
::::

:::esempio{titolo="Carga y corriente al cabo de una constante de tiempo"}
Con $R=10\,\mathrm{k\Omega}$, $C=100\,\mathrm{\mu F}$ y $\mathcal E=12\,\mathrm V$, el producto en unidades del SI da $\tau=(10^4\,\Omega)(10^{-4}\,\mathrm F)=1\,\mathrm s$. En el instante $t=\tau$, la tensión del condensador es $12\,\mathrm V(1-e^{-1})\simeq7{,}59\,\mathrm V$. En el resistor quedan $12\,\mathrm V-7{,}59\,\mathrm V=4{,}41\,\mathrm V$, por lo que $I\simeq0{,}441\,\mathrm{mA}$. El condensador ha alcanzado aproximadamente el $63{,}2\%$ de la tensión final y la corriente ha disminuido hasta el $36{,}8\%$ del valor inicial.

::schema{riferimento=0 linee="0,1.48 0,3 2.2,3;4.2,3 7,3 7,1.64;7,1.34 7,0 0,0 0,1.16;-0.44,1.48 0.44,1.48;-0.27,1.16 0.27,1.16;2.2,2.72 4.2,2.72 4.2,3.28 2.2,3.28 2.2,2.72;6.55,1.64 7.45,1.64;6.55,1.34 7.45,1.34" frecce="3.8,3.9,5.6,3.9,I" etichette="1.0,1.32,12 V;2.9,2.2,10 kΩ;5.65,1.48,100 µF" titolo="El condensador está en serie con el resistor y la pila"}

::grafico{f="1-exp(-x);exp(-x)" xmin=0 xmax=5 ymin=0 ymax=1.2 nomi="t/τ," legenda="\dfrac{V_C}{\mathcal E};\dfrac{I}{I_0}" punti="1,0.63212,pieno;1,0.36788,pieno" titolo="La tensión normalizada en el condensador aumenta mientras la corriente normalizada disminuye"}
:::

:::osservazione
En el instante $t=0$, la corriente vale $\dfrac{\mathcal E}{R}$ y la tensión del condensador aumenta a un ritmo $\dfrac{dV_C}{dt}=\dfrac{I}{C}=\dfrac{\mathcal E}{RC}=\dfrac{\mathcal E}{\tau}$. Si el aumento continuara a ese ritmo, la tensión alcanzaría $\mathcal E$ al cabo de un tiempo $\tau$. Por eso $\tau$ es el instante en el que la tangente en el origen alcanza el valor final. En cambio, en $t=\tau$ la tensión ha alcanzado el $63{,}2\%$ de $\mathcal E$ y en $t=5\tau$, el $99{,}3\%$, puesto que $1-e^{-5}\simeq0{,}993$.

::grafico{f="1-exp(-x);x" xmin=0 xmax=4 ymin=0 ymax=1.2 nomi="t/τ," legenda="\dfrac{V_C}{\mathcal E};\text{tangente}" punti="1,1,vuoto" titolo="La tangente en el origen alcanza $\mathcal E$ para $t=\tau$"}
:::

## Descarga y continuidad de la tensión

:::teorema{#scarica-rc titolo="Régimen transitorio de descarga de un circuito RC"}
Un condensador con una tensión inicial $V_0>0$ se desconecta de la pila y se cierra el circuito a través de un resistor $R$. La corriente en el resistor circula desde la placa inicialmente positiva hacia la negativa. Como se ha retirado la fuente, la tensión en el resistor en valor absoluto es $V_C$.
$$
V_C(t)=V_0e^{-\frac{t}{\tau}},
\qquad q(t)=CV_C(t),
\qquad I_{\mathrm{mod}}(t)=\frac{V_C(t)}{R}.
$$
Al cabo de $\tau$ queda el $36{,}8\%$ de la tensión inicial. Para hallar el tiempo que tarda en reducirse a la mitad, se impone $e^{-\frac{t}{\tau}}=\dfrac{1}{2}$. El logaritmo da $t=\tau\ln 2$.
:::

:::esempio{titolo="Tensión y energía restante"}
La energía almacenada vale $U(t)=\dfrac{1}{2}CV_C(t)^2$. Al sustituir la ley de descarga,
$$
\frac{U(t)}{U(0)}=e^{-\frac{2t}{\tau}}.
$$
En el instante en que la tensión se ha reducido a la mitad, queda un cuarto de la energía. En el modelo ideal, el resistor ha disipado los tres cuartos que faltan.

::grafico{f="exp(-x);exp(-2*x)" xmin=0 xmax=3 ymin=0 ymax=1.2 nomi="t/τ," legenda="\dfrac{V_C}{V_0};\dfrac{U}{U_0}" punti="0.693147,0.5,pieno;0.693147,0.25,pieno" titolo="Durante la descarga, la energía restante disminuye más deprisa que la tensión"}
:::

:::esempio{titolo="Tiempo necesario para reducir la tensión al 1%"}
Con $R=10\,\mathrm{k\Omega}$ y $C=100\,\mathrm{\mu F}$ se tiene $\tau=1\,\mathrm s$. La tensión baja al $1\%$ del valor inicial cuando $e^{-\frac{t}{\tau}}=\dfrac{1}{100}$, es decir, para $t=\tau\ln100\simeq4{,}61\,\mathrm s$. Para $t=5\tau$, la tensión es $e^{-5}\simeq0{,}67\%$ de $V_0$, por lo que un condensador de $12\,\mathrm V$ todavía tiene unos $0{,}08\,\mathrm V$.
:::

:::attenzione
Al cabo de una constante de tiempo, el condensador aún no está descargado. Con $V_0=12\,\mathrm V$ y $\tau=1\,\mathrm s$, en el instante $t=\tau$ la tensión vale $12\,\mathrm V\cdot e^{-1}\simeq4{,}41\,\mathrm V$. La exponencial solo se anula para $t\to\infty$, por lo que en un tiempo finito siempre queda una carga residual.
:::

:::osservazione
Al cambiar la posición de un interruptor se parte de la tensión que tenía el condensador justo antes de la conmutación. En efecto, una variación instantánea de $V_C$ exigiría una variación instantánea de carga $q=CV_C$, imposible con una corriente finita. En cambio, la corriente puede cambiar de inmediato porque está determinada por la conexión del resistor después de la conmutación.
:::
