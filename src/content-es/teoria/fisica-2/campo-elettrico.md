---
titolo: Campo eléctrico
sommario: Cómo se define el campo eléctrico, cómo se calcula para cargas puntuales, para el dipolo y para distribuciones continuas como el hilo, el anillo, el disco y el plano, cómo lo describen las líneas de campo y cómo se mueve una carga en un campo uniforme.
---

## Definición del campo eléctrico

En todo el tema, las cargas que producen el campo se encuentran en reposo en el vacío, en un sistema de referencia inercial.

:::richiamo{titolo="Ley de Coulomb"}
Dos cargas puntuales $q_1$ y $q_2$ separadas por una distancia $r$ en el vacío ejercen entre sí fuerzas de módulo $F = k\,\dfrac{|q_1 q_2|}{r^2}$, con $k = \dfrac{1}{4\pi\varepsilon_0} = 8{,}99 \cdot 10^{9}\,\mathrm{N\cdot m^2/C^2}$, dirigidas a lo largo de la recta que las une, repulsivas entre cargas del mismo signo y atractivas entre cargas de signo opuesto. La fuerza debida a varias cargas es la suma vectorial de las fuerzas individuales. Véase el tema sobre la carga eléctrica y la ley de Coulomb.
:::

:::definizione{#campo-elettrico titolo="Campo eléctrico"}
Considérese un conjunto de cargas en reposo, denominadas **cargas fuente**, y colóquese en el punto $P$ una carga puntual $q_0$, denominada *carga de prueba*, lo bastante pequeña como para no desplazar las cargas fuente. Si $\vec{F}$ es la fuerza que las cargas fuente ejercen sobre $q_0$, el **campo eléctrico** en $P$ es
$$
\vec{E}(P) = \frac{\vec{F}}{q_0} .
$$
Por la ley de Coulomb, la fuerza es proporcional a $q_0$, por lo que el cociente no depende de la carga de prueba y describe una propiedad del punto $P$. El campo eléctrico asigna un vector a cada punto del espacio, es decir, es un campo vectorial, como los que se estudian en el tema sobre campos vectoriales de Cálculo II. Se mide en $\mathrm{N/C}$, unidad que coincide con el $\mathrm{V/m}$, como se verá en el tema sobre el potencial eléctrico.

Por ejemplo, si una carga de prueba $q_0 = 2{,}0\,\mathrm{nC}$ experimenta en $P$ una fuerza de módulo $6{,}0 \cdot 10^{-5}\,\mathrm{N}$, el campo en $P$ tiene módulo $E = \dfrac{6{,}0 \cdot 10^{-5}}{2{,}0 \cdot 10^{-9}}\,\mathrm{N/C} = 3{,}0 \cdot 10^{4}\,\mathrm{N/C}$ y la misma dirección y sentido que la fuerza.
:::

:::osservazione{#forza-in-un-campo titolo="Fuerza sobre una carga situada en el campo"}
Conocido el campo $\vec{E}$ en un punto, la fuerza sobre una carga puntual $q$ situada en ese punto es
$$
\vec{F} = q\,\vec{E} .
$$
Si $q > 0$, la fuerza tiene el mismo sentido que el campo, y si $q < 0$, tiene sentido opuesto. El campo permite así dividir el problema en dos partes. Primero se calcula el campo producido por las fuentes y luego la fuerza sobre cualquier carga situada en el campo. Un electrón en un campo de $3{,}0 \cdot 10^{4}\,\mathrm{N/C}$ experimenta una fuerza de módulo $eE = 1{,}60 \cdot 10^{-19} \cdot 3{,}0 \cdot 10^{4}\,\mathrm{N} = 4{,}8 \cdot 10^{-15}\,\mathrm{N}$, opuesta al campo.
:::

## Campo de cargas puntuales

::::teorema{#campo-carica-puntiforme titolo="Campo de una carga puntual"}
El campo que produce una carga puntual $q$ en reposo en el vacío en un punto $P$ situado a una distancia $r$ de la carga es
$$
\vec{E} = k\,\frac{q}{r^2}\,\hat{r} = \frac{1}{4\pi\varepsilon_0}\,\frac{q}{r^2}\,\hat{r} ,
$$
donde $\hat{r}$ es el vector unitario dirigido desde la carga hacia $P$. El campo tiene módulo $E = k\,\dfrac{|q|}{r^2}$ y es radial, saliente de la carga si $q > 0$ y entrante si $q < 0$. Como el módulo es inversamente proporcional al cuadrado de la distancia, al duplicar la distancia el campo se reduce a la cuarta parte. A $10\,\mathrm{cm}$ de una carga de $5{,}0\,\mathrm{nC}$ se tiene $E = \dfrac{8{,}99 \cdot 10^{9} \cdot 5{,}0 \cdot 10^{-9}}{0{,}10^2}\,\mathrm{N/C} \approx 4{,}5 \cdot 10^{3}\,\mathrm{N/C}$.

::grafico{assi=0 uguale=1 linee="0.7,0 1.9,0;1.75,0.1 1.9,0 1.75,-0.1;1.29,0.54 1.57,0.65;1.43,0.68 1.57,0.65 1.49,0.53;0.49,0.49 1.34,1.34;1.17,1.31 1.34,1.34 1.31,1.17;0.54,1.29 0.65,1.57;0.53,1.49 0.65,1.57 0.68,1.43;0,0.7 0,1.9;-0.1,1.75 0,1.9 0.1,1.75;-0.54,1.29 -0.65,1.57;-0.68,1.43 -0.65,1.57 -0.53,1.49;-0.49,0.49 -1.34,1.34;-1.31,1.17 -1.34,1.34 -1.17,1.31;-1.29,0.54 -1.57,0.65;-1.49,0.53 -1.57,0.65 -1.43,0.68;-0.7,0 -1.9,0;-1.75,-0.1 -1.9,0 -1.75,0.1;-1.29,-0.54 -1.57,-0.65;-1.43,-0.68 -1.57,-0.65 -1.49,-0.53;-0.49,-0.49 -1.34,-1.34;-1.17,-1.31 -1.34,-1.34 -1.31,-1.17;-0.54,-1.29 -0.65,-1.57;-0.53,-1.49 -0.65,-1.57 -0.68,-1.43;0,-0.7 0,-1.9;0.1,-1.75 0,-1.9 -0.1,-1.75;0.54,-1.29 0.65,-1.57;0.68,-1.43 0.65,-1.57 0.53,-1.49;0.49,-0.49 1.34,-1.34;1.31,-1.17 1.34,-1.34 1.17,-1.31;1.29,-0.54 1.57,-0.65;1.49,-0.53 1.57,-0.65 1.43,-0.68" punti="0,0,pieno,+q" xmin=-2.2 xmax=2.2 ymin=-2.2 ymax=2.2 titolo="Campo de una carga puntual positiva. Los vectores son salientes y, al doble de distancia, su longitud se reduce a la cuarta parte"}

:::dimostrazione
Se sitúa en $P$ una carga de prueba $q_0$. Por la **ley de Coulomb**, la fuerza que $q$ ejerce sobre $q_0$ es $\vec{F} = k\,\dfrac{q\,q_0}{r^2}\,\hat{r}$, con $\hat{r}$ dirigido desde $q$ hacia $q_0$. El sentido es correcto para cualquier combinación de signos porque el producto $q\,q_0$ es positivo para cargas del mismo signo, que se repelen, y negativo para cargas de signo opuesto, que se atraen. Al dividir por $q_0$ se obtiene, por la definición de campo eléctrico, lo que se quería demostrar.
:::
::::

:::teorema{#sovrapposizione-campi titolo="Principio de superposición para el campo eléctrico"}
El campo producido en un punto $P$ por las cargas puntuales $q_1, \dots, q_n$ es la suma vectorial de los campos que cada carga produciría por separado,
$$
\vec{E}(P) = \sum_{i=1}^{n} k\,\frac{q_i}{r_i^2}\,\hat{r}_i ,
$$
donde $r_i$ es la distancia de $P$ a $q_i$ y $\hat{r}_i$ es el vector unitario dirigido desde $q_i$ hacia $P$. Este principio se deduce del principio de superposición de las fuerzas eléctricas, que es una ley experimental, al dividir la fuerza total sobre la carga de prueba por $q_0$. En los cálculos se escribe cada campo en componentes cartesianas, se suman las componentes y solo al final se obtienen el módulo y la dirección del campo resultante.
:::

:::esempio{titolo="Campo de dos cargas opuestas"}
Una carga $q = 4{,}0\,\mathrm{nC}$ se encuentra en $A = (-3{,}0\,\mathrm{cm},\, 0)$ y una carga $-q$ en $B = (3{,}0\,\mathrm{cm},\, 0)$. El punto $P = (0,\, 4{,}0\,\mathrm{cm})$ dista $5{,}0\,\mathrm{cm}$ de ambas, por lo que los dos campos tienen el mismo módulo
$$
E_1 = E_2 = \frac{8{,}99 \cdot 10^{9} \cdot 4{,}0 \cdot 10^{-9}}{0{,}050^2}\,\mathrm{N/C} \approx 1{,}44 \cdot 10^{4}\,\mathrm{N/C} .
$$
El campo $\vec{E}_1$ sale de $A$ y tiene la dirección del vector unitario $\left( \dfrac{3}{5}, \dfrac{4}{5} \right)$. El campo $\vec{E}_2$ está dirigido hacia $B$, con vector unitario $\left( \dfrac{3}{5}, -\dfrac{4}{5} \right)$. Las componentes $y$ se anulan y las componentes $x$ se suman, por lo que
$$
\vec{E} = 2 E_1 \cdot \frac{3}{5}\,\hat{\imath} \approx 1{,}7 \cdot 10^{4}\,\mathrm{N/C}\;\hat{\imath} ,
$$
es decir, el campo en $P$ es paralelo a la recta $AB$ que une las cargas y está orientado hacia la carga negativa.

::grafico{assi=0 uguale=1 punti="-3,0,pieno,+q;3,0,pieno,−q;0,4,pieno,P" segmenti="-3,0,0,4;3,0,0,4;1.08,5.44,2.16,4;1.08,2.56,2.16,4" vettori="0,4,2.16,4,E;0,4,1.08,5.44,E₁;0,4,1.08,2.56,E₂" xmin=-3.8 xmax=3.8 ymin=-0.8 ymax=6 titolo="El campo $\vec{E}_1$ de la carga positiva es saliente y el campo $\vec{E}_2$ de la carga negativa es entrante. La suma $\vec{E}$ es paralela a la recta que une las cargas"}

:::

:::attenzione{#somma-vettoriale-dei-campi}
En general, los módulos de los campos *no* se suman. En el ejemplo anterior $E_1 + E_2 \approx 2{,}9 \cdot 10^{4}\,\mathrm{N/C}$, mientras que el campo resultante tiene módulo $1{,}7 \cdot 10^{4}\,\mathrm{N/C}$, porque los dos vectores forman un ángulo y sus componentes $y$ se anulan. La suma de los módulos solo da el módulo del campo resultante cuando los campos son paralelos y tienen el mismo sentido.
:::

## Líneas de campo

:::definizione{#linee-di-campo titolo="Líneas de campo"}
Una **línea de campo** es una curva orientada que en cada uno de sus puntos es tangente al campo eléctrico y tiene el sentido del campo. Las líneas se trazan de modo que su número por unidad de área en una superficie perpendicular sea proporcional al módulo del campo. Por tanto, las líneas están más juntas donde el campo es más intenso. Para una carga puntual positiva, las líneas son semirrectas que salen de la carga, y por una esfera de radio $r$ centrada en la carga pasa siempre el mismo número de líneas, distribuidas sobre un área $4\pi r^2$. Por tanto, la densidad de líneas decrece como $\dfrac{1}{r^2}$, al igual que el módulo del campo.
:::

:::osservazione{#proprieta-linee-di-campo titolo="Propiedades de las líneas de campo"}
Para un campo producido por cargas en reposo se cumplen las siguientes propiedades.

- Las líneas salen de las cargas positivas y entran en las negativas, o bien proceden del infinito o se dirigen hacia él. El número de líneas que salen de una carga es proporcional a la carga.
- Dos líneas de campo *no* se cortan en los puntos en los que $\vec{E} \neq \vec{0}$, porque en cada punto el campo tiene una única dirección.
- Por los puntos en los que el campo es nulo no pasa ninguna línea con una dirección definida.

En el dipolo, formado por dos cargas opuestas, todas las líneas que salen de la carga positiva entran en la carga negativa, salvo la línea que parte de $+q$ a lo largo del eje, por el lado opuesto a $-q$, y se aleja hasta el infinito. Entre dos cargas positivas iguales, ninguna línea va de una carga a la otra. Las líneas se curvan alejándose del punto medio y en ese punto el campo es nulo.

::grafico{assi=0 uguale=1 linee="1.12,0.03 1.23,0.06 1.35,0.09 1.47,0.13 1.58,0.16 1.7,0.19 1.82,0.23 1.93,0.27 2.05,0.3 2.17,0.34 2.29,0.38 2.4,0.42 2.52,0.46 2.64,0.5 2.75,0.54 2.86,0.58 2.98,0.62 3.09,0.66 3.2,0.71 3.3,0.75;-1.12,0.03 -1.23,0.06 -1.35,0.09 -1.47,0.13 -1.58,0.16 -1.7,0.19 -1.82,0.23 -1.93,0.27 -2.05,0.3 -2.17,0.34 -2.29,0.38 -2.4,0.42 -2.52,0.46 -2.64,0.5 -2.75,0.54 -2.86,0.58 -2.98,0.62 -3.09,0.66 -3.2,0.71 -3.3,0.75;1.08,0.08 1.17,0.17 1.25,0.26 1.33,0.34 1.42,0.43 1.49,0.52 1.57,0.62 1.65,0.71 1.72,0.81 1.79,0.9 1.86,1 1.93,1.11 2,1.21 2.06,1.31 2.12,1.42 2.18,1.53 2.23,1.64 2.28,1.75 2.33,1.86 2.37,1.97 2.41,2.08 2.45,2.2 2.49,2.3;-1.08,0.08 -1.17,0.17 -1.25,0.26 -1.33,0.34 -1.42,0.43 -1.49,0.52 -1.57,0.62 -1.65,0.71 -1.72,0.81 -1.79,0.9 -1.86,1 -1.93,1.11 -2,1.21 -2.06,1.31 -2.12,1.42 -2.18,1.53 -2.23,1.64 -2.28,1.75 -2.33,1.86 -2.37,1.97 -2.41,2.08 -2.45,2.2 -2.49,2.3;1.03,0.12 1.06,0.24 1.09,0.36 1.12,0.48 1.14,0.6 1.15,0.72 1.16,0.83 1.17,0.95 1.17,1.08 1.16,1.2 1.15,1.32 1.13,1.44 1.1,1.56 1.06,1.67 1.01,1.79 0.96,1.9 0.9,2 0.82,2.1 0.74,2.19 0.65,2.27 0.62,2.3;-1.03,0.12 -1.06,0.24 -1.09,0.36 -1.12,0.48 -1.14,0.6 -1.15,0.72 -1.16,0.83 -1.17,0.95 -1.17,1.08 -1.16,1.2 -1.15,1.32 -1.13,1.44 -1.1,1.56 -1.06,1.67 -1.01,1.79 -0.96,1.9 -0.9,2 -0.82,2.1 -0.74,2.19 -0.65,2.27 -0.62,2.3;0.97,0.12 0.94,0.24 0.9,0.35 0.86,0.47 0.82,0.58 0.76,0.69 0.7,0.79 0.63,0.9 0.55,0.99 0.46,1.07 0.36,1.14 0.25,1.19 0.14,1.22 0.02,1.24 -0.1,1.23 -0.22,1.2 -0.33,1.15 -0.43,1.09 -0.53,1.01 -0.61,0.92 -0.68,0.82 -0.75,0.72 -0.8,0.61 -0.85,0.5 -0.89,0.38 -0.93,0.26 -0.96,0.15 -0.97,0.11;0.92,0.08 0.83,0.17 0.74,0.25 0.65,0.34 0.55,0.41 0.45,0.48 0.34,0.53 0.23,0.58 0.1,0.6 -0.01,0.61 -0.13,0.6 -0.25,0.57 -0.36,0.52 -0.47,0.46 -0.57,0.4 -0.66,0.32 -0.75,0.24 -0.84,0.16 -0.92,0.08;0.88,0.03 0.77,0.06 0.65,0.09 0.53,0.12 0.41,0.15 0.29,0.17 0.16,0.18 0.04,0.19 -0.08,0.19 -0.2,0.18 -0.32,0.16 -0.44,0.14 -0.56,0.11 -0.68,0.08 -0.8,0.05 -0.89,0.03;0.88,-0.03 0.77,-0.06 0.65,-0.09 0.53,-0.12 0.41,-0.14 0.3,-0.16 0.18,-0.18 0.05,-0.19 -0.07,-0.19 -0.19,-0.18 -0.31,-0.16 -0.43,-0.14 -0.55,-0.11 -0.67,-0.09 -0.79,-0.06 -0.89,-0.03;0.92,-0.08 0.83,-0.17 0.74,-0.25 0.65,-0.34 0.55,-0.41 0.45,-0.48 0.34,-0.53 0.23,-0.58 0.1,-0.6 -0.01,-0.61 -0.13,-0.6 -0.25,-0.57 -0.36,-0.52 -0.47,-0.46 -0.57,-0.4 -0.66,-0.32 -0.75,-0.24 -0.84,-0.16 -0.92,-0.08;0.97,-0.12 0.94,-0.24 0.9,-0.35 0.86,-0.47 0.82,-0.58 0.76,-0.69 0.7,-0.79 0.63,-0.9 0.55,-0.99 0.46,-1.07 0.36,-1.14 0.25,-1.19 0.14,-1.22 0.02,-1.24 -0.1,-1.23 -0.22,-1.2 -0.33,-1.15 -0.43,-1.09 -0.53,-1.01 -0.61,-0.92 -0.68,-0.82 -0.75,-0.72 -0.8,-0.61 -0.85,-0.5 -0.89,-0.38 -0.93,-0.26 -0.96,-0.15 -0.97,-0.11;1.03,-0.12 1.06,-0.24 1.09,-0.36 1.12,-0.48 1.14,-0.6 1.15,-0.72 1.16,-0.83 1.17,-0.95 1.17,-1.08 1.16,-1.2 1.15,-1.32 1.13,-1.44 1.1,-1.56 1.06,-1.67 1.01,-1.79 0.96,-1.9 0.9,-2 0.82,-2.1 0.74,-2.19 0.65,-2.27 0.62,-2.3;-1.03,-0.12 -1.06,-0.24 -1.09,-0.36 -1.12,-0.48 -1.14,-0.6 -1.15,-0.72 -1.16,-0.83 -1.17,-0.95 -1.17,-1.08 -1.16,-1.2 -1.15,-1.32 -1.13,-1.44 -1.1,-1.56 -1.06,-1.67 -1.01,-1.79 -0.96,-1.9 -0.9,-2 -0.82,-2.1 -0.74,-2.19 -0.65,-2.27 -0.62,-2.3;1.08,-0.08 1.17,-0.17 1.25,-0.26 1.33,-0.34 1.42,-0.44 1.5,-0.53 1.58,-0.62 1.65,-0.72 1.73,-0.81 1.8,-0.91 1.87,-1.01 1.94,-1.12 2,-1.22 2.06,-1.32 2.12,-1.43 2.18,-1.54 2.23,-1.65 2.28,-1.76 2.33,-1.87 2.38,-1.98 2.42,-2.09 2.46,-2.21 2.49,-2.3;-1.08,-0.08 -1.17,-0.17 -1.25,-0.26 -1.33,-0.34 -1.42,-0.44 -1.5,-0.53 -1.58,-0.62 -1.65,-0.72 -1.73,-0.81 -1.8,-0.91 -1.87,-1.01 -1.94,-1.12 -2,-1.22 -2.06,-1.32 -2.12,-1.43 -2.18,-1.54 -2.23,-1.65 -2.28,-1.76 -2.33,-1.87 -2.38,-1.98 -2.42,-2.09 -2.46,-2.21 -2.49,-2.3;1.12,-0.03 1.23,-0.06 1.35,-0.09 1.47,-0.13 1.58,-0.16 1.7,-0.19 1.82,-0.23 1.93,-0.27 2.05,-0.3 2.17,-0.34 2.29,-0.38 2.4,-0.42 2.52,-0.46 2.64,-0.5 2.75,-0.54 2.86,-0.58 2.98,-0.62 3.09,-0.66 3.2,-0.71 3.3,-0.75;-1.12,-0.03 -1.23,-0.06 -1.35,-0.09 -1.47,-0.13 -1.58,-0.16 -1.7,-0.19 -1.82,-0.23 -1.93,-0.27 -2.05,-0.3 -2.17,-0.34 -2.29,-0.38 -2.4,-0.42 -2.52,-0.46 -2.64,-0.5 -2.75,-0.54 -2.86,-0.58 -2.98,-0.62 -3.09,-0.66 -3.2,-0.71 -3.3,-0.75;1.12,0 -1.12,0;1.12,0 3.3,0;-3.3,0 -1.12,0;2.1,0.43 2.29,0.38 2.17,0.23;-2.4,0.53 -2.29,0.38 -2.47,0.33;1.76,1.03 1.93,1.11 1.93,0.92;-1.93,1.3 -1.93,1.11 -2.1,1.18;1.07,1.14 1.15,1.32 1.28,1.17;-1.02,1.46 -1.15,1.32 -1.23,1.49;0.07,1.15 -0.1,1.23 0.04,1.36;0.15,0.51 -0.01,0.61 0.14,0.72;0.09,0.09 -0.08,0.19 0.08,0.3;0.09,-0.3 -0.07,-0.19 0.1,-0.09;0.14,-0.72 -0.01,-0.61 0.15,-0.51;0.04,-1.36 -0.1,-1.23 0.07,-1.15;1.28,-1.17 1.15,-1.32 1.07,-1.14;-1.23,-1.49 -1.15,-1.32 -1.02,-1.46;1.94,-0.93 1.94,-1.12 1.76,-1.04;-2.11,-1.19 -1.94,-1.12 -1.93,-1.31;2.17,-0.23 2.29,-0.38 2.1,-0.43;-2.47,-0.33 -2.29,-0.38 -2.4,-0.53;0.16,-0.1 0,0 0.16,0.1;2.24,0.1 2.4,0 2.24,-0.1;-2.56,0.1 -2.4,0 -2.56,-0.1" punti="1,0,pieno,+q;-1,0,pieno,−q" xmin=-3.3 xmax=3.3 ymin=-2.3 ymax=2.3 titolo="Líneas de campo de dos cargas opuestas $+q$ y $-q$. Salen de la carga positiva y entran en la carga negativa"}

::grafico{assi=0 uguale=1 linee="1.12,0 1.24,0 1.36,0 1.48,0 1.6,0 1.72,0 1.84,0 1.96,0 2.08,0 2.2,0 2.32,0 2.44,0 2.56,0 2.68,0 2.8,0 2.92,0 3.04,0 3.16,0 3.28,0 3.3,0;-1.12,0 -1.24,0 -1.36,0 -1.48,0 -1.6,0 -1.72,0 -1.84,0 -1.96,0 -2.08,0 -2.2,0 -2.32,0 -2.44,0 -2.56,0 -2.68,0 -2.8,0 -2.92,0 -3.04,0 -3.16,0 -3.28,0 -3.3,0;1.1,0.06 1.21,0.12 1.32,0.18 1.42,0.24 1.53,0.3 1.64,0.35 1.75,0.41 1.86,0.47 1.97,0.52 2.08,0.58 2.19,0.63 2.3,0.68 2.41,0.73 2.53,0.78 2.63,0.83 2.75,0.88 2.86,0.93 2.97,0.98 3.08,1.03 3.19,1.08 3.3,1.13;-1.1,0.06 -1.21,0.12 -1.32,0.18 -1.42,0.24 -1.53,0.3 -1.64,0.35 -1.75,0.41 -1.86,0.47 -1.97,0.52 -2.08,0.58 -2.19,0.63 -2.3,0.68 -2.41,0.73 -2.53,0.78 -2.63,0.83 -2.75,0.88 -2.86,0.93 -2.97,0.98 -3.08,1.03 -3.19,1.08 -3.3,1.13;1.06,0.1 1.12,0.21 1.19,0.32 1.25,0.42 1.32,0.52 1.39,0.62 1.46,0.71 1.53,0.81 1.6,0.91 1.68,1 1.76,1.09 1.83,1.18 1.92,1.28 2,1.37 2.08,1.46 2.16,1.54 2.24,1.63 2.32,1.72 2.41,1.8 2.49,1.89 2.58,1.98 2.66,2.06 2.75,2.15 2.84,2.24 2.9,2.3;-1.06,0.1 -1.12,0.21 -1.19,0.32 -1.25,0.42 -1.32,0.52 -1.39,0.62 -1.46,0.71 -1.53,0.81 -1.6,0.91 -1.68,1 -1.76,1.09 -1.83,1.18 -1.92,1.28 -2,1.37 -2.08,1.46 -2.16,1.54 -2.24,1.63 -2.32,1.72 -2.41,1.8 -2.49,1.89 -2.58,1.98 -2.66,2.06 -2.75,2.15 -2.84,2.24 -2.9,2.3;1,0.12 1,0.24 1.01,0.36 1.01,0.48 1.02,0.6 1.04,0.72 1.06,0.84 1.09,0.96 1.12,1.08 1.15,1.2 1.19,1.31 1.23,1.43 1.27,1.54 1.31,1.66 1.36,1.77 1.41,1.88 1.45,1.99 1.5,2.11 1.55,2.21 1.59,2.3;-1,0.12 -1,0.24 -1.01,0.36 -1.01,0.48 -1.02,0.6 -1.04,0.72 -1.06,0.84 -1.09,0.96 -1.12,1.08 -1.15,1.2 -1.19,1.31 -1.23,1.43 -1.27,1.54 -1.31,1.66 -1.36,1.77 -1.41,1.88 -1.45,1.99 -1.5,2.11 -1.55,2.21 -1.59,2.3;0.94,0.1 0.88,0.21 0.82,0.32 0.77,0.43 0.72,0.54 0.69,0.65 0.65,0.77 0.63,0.89 0.62,1.01 0.62,1.13 0.62,1.25 0.62,1.38 0.63,1.5 0.65,1.62 0.66,1.75 0.68,1.86 0.7,1.98 0.72,2.1 0.74,2.22 0.75,2.3;-0.94,0.1 -0.88,0.21 -0.82,0.32 -0.77,0.43 -0.72,0.54 -0.69,0.65 -0.65,0.77 -0.63,0.89 -0.62,1.01 -0.62,1.13 -0.62,1.25 -0.62,1.38 -0.63,1.5 -0.65,1.62 -0.66,1.75 -0.68,1.86 -0.7,1.98 -0.72,2.1 -0.74,2.22 -0.75,2.3;0.9,0.06 0.79,0.12 0.69,0.18 0.59,0.25 0.49,0.32 0.4,0.41 0.33,0.5 0.27,0.61 0.23,0.73 0.2,0.85 0.19,0.97 0.18,1.09 0.18,1.21 0.17,1.33 0.17,1.45 0.17,1.57 0.18,1.69 0.18,1.81 0.18,1.93 0.19,2.05 0.19,2.18 0.2,2.3 0.2,2.3;-0.9,0.06 -0.79,0.12 -0.69,0.18 -0.59,0.25 -0.49,0.32 -0.4,0.41 -0.33,0.5 -0.27,0.61 -0.23,0.73 -0.2,0.85 -0.19,0.97 -0.18,1.09 -0.18,1.21 -0.17,1.33 -0.17,1.45 -0.17,1.57 -0.18,1.69 -0.18,1.81 -0.18,1.93 -0.19,2.05 -0.19,2.18 -0.2,2.3 -0.2,2.3;0.9,-0.06 0.79,-0.12 0.69,-0.18 0.59,-0.25 0.49,-0.32 0.41,-0.4 0.33,-0.5 0.27,-0.6 0.23,-0.71 0.21,-0.84 0.19,-0.95 0.18,-1.07 0.18,-1.19 0.17,-1.31 0.17,-1.44 0.17,-1.56 0.18,-1.68 0.18,-1.8 0.18,-1.93 0.19,-2.05 0.19,-2.17 0.2,-2.29 0.2,-2.3;-0.9,-0.06 -0.79,-0.12 -0.69,-0.18 -0.59,-0.25 -0.49,-0.32 -0.41,-0.4 -0.33,-0.5 -0.27,-0.6 -0.23,-0.71 -0.21,-0.84 -0.19,-0.95 -0.18,-1.07 -0.18,-1.19 -0.17,-1.31 -0.17,-1.44 -0.17,-1.56 -0.18,-1.68 -0.18,-1.8 -0.18,-1.93 -0.19,-2.05 -0.19,-2.17 -0.2,-2.29 -0.2,-2.3;0.94,-0.1 0.88,-0.21 0.82,-0.32 0.77,-0.43 0.72,-0.54 0.69,-0.65 0.66,-0.77 0.63,-0.89 0.62,-1.01 0.62,-1.13 0.62,-1.25 0.62,-1.37 0.63,-1.5 0.65,-1.62 0.66,-1.74 0.68,-1.86 0.7,-1.98 0.72,-2.1 0.74,-2.22 0.75,-2.3;-0.94,-0.1 -0.88,-0.21 -0.82,-0.32 -0.77,-0.43 -0.72,-0.54 -0.69,-0.65 -0.66,-0.77 -0.63,-0.89 -0.62,-1.01 -0.62,-1.13 -0.62,-1.25 -0.62,-1.37 -0.63,-1.5 -0.65,-1.62 -0.66,-1.74 -0.68,-1.86 -0.7,-1.98 -0.72,-2.1 -0.74,-2.22 -0.75,-2.3;1,-0.12 1,-0.24 1.01,-0.36 1.01,-0.48 1.02,-0.6 1.04,-0.72 1.06,-0.84 1.09,-0.96 1.12,-1.08 1.15,-1.2 1.19,-1.31 1.23,-1.43 1.27,-1.54 1.31,-1.66 1.36,-1.77 1.41,-1.88 1.45,-1.99 1.5,-2.11 1.55,-2.21 1.59,-2.3;-1,-0.12 -1,-0.24 -1.01,-0.36 -1.01,-0.48 -1.02,-0.6 -1.04,-0.72 -1.06,-0.84 -1.09,-0.96 -1.12,-1.08 -1.15,-1.2 -1.19,-1.31 -1.23,-1.43 -1.27,-1.54 -1.31,-1.66 -1.36,-1.77 -1.41,-1.88 -1.45,-1.99 -1.5,-2.11 -1.55,-2.21 -1.59,-2.3;1.06,-0.1 1.12,-0.21 1.19,-0.32 1.25,-0.42 1.32,-0.52 1.39,-0.62 1.46,-0.71 1.53,-0.81 1.6,-0.91 1.68,-1 1.76,-1.09 1.83,-1.18 1.92,-1.28 2,-1.37 2.08,-1.46 2.16,-1.54 2.24,-1.63 2.32,-1.72 2.41,-1.8 2.49,-1.89 2.58,-1.98 2.66,-2.06 2.75,-2.15 2.84,-2.24 2.9,-2.3;-1.06,-0.1 -1.12,-0.21 -1.19,-0.32 -1.25,-0.42 -1.32,-0.52 -1.39,-0.62 -1.46,-0.71 -1.53,-0.81 -1.6,-0.91 -1.68,-1 -1.76,-1.09 -1.83,-1.18 -1.92,-1.28 -2,-1.37 -2.08,-1.46 -2.16,-1.54 -2.24,-1.63 -2.32,-1.72 -2.41,-1.8 -2.49,-1.89 -2.58,-1.98 -2.66,-2.06 -2.75,-2.15 -2.84,-2.24 -2.9,-2.3;1.1,-0.06 1.21,-0.12 1.32,-0.18 1.43,-0.24 1.53,-0.3 1.64,-0.36 1.75,-0.41 1.86,-0.47 1.97,-0.52 2.08,-0.58 2.2,-0.63 2.31,-0.68 2.42,-0.74 2.53,-0.79 2.65,-0.84 2.76,-0.89 2.87,-0.94 2.98,-0.99 3.1,-1.04 3.21,-1.09 3.3,-1.13;-1.1,-0.06 -1.21,-0.12 -1.32,-0.18 -1.43,-0.24 -1.53,-0.3 -1.64,-0.36 -1.75,-0.41 -1.86,-0.47 -1.97,-0.52 -2.08,-0.58 -2.2,-0.63 -2.31,-0.68 -2.42,-0.74 -2.53,-0.79 -2.65,-0.84 -2.76,-0.89 -2.87,-0.94 -2.98,-0.99 -3.1,-1.04 -3.21,-1.09 -3.3,-1.13;-0.88,0 -0.08,0;0.08,0 0.88,0;2.04,0.1 2.2,0 2.04,-0.1;-2.04,-0.1 -2.2,0 -2.04,0.1;1.89,0.6 2.08,0.58 1.98,0.41;-1.98,0.41 -2.08,0.58 -1.89,0.6;1.5,0.94 1.68,1 1.66,0.81;-1.66,0.81 -1.68,1 -1.5,0.94;1,1.07 1.15,1.2 1.2,1.01;-1.2,1.01 -1.15,1.2 -1,1.07;0.52,0.97 0.62,1.13 0.72,0.97;-0.72,0.97 -0.62,1.13 -0.52,0.97;0.13,0.67 0.2,0.85 0.33,0.71;-0.33,0.71 -0.2,0.85 -0.13,0.67;0.34,-0.69 0.21,-0.84 0.13,-0.66;-0.13,-0.66 -0.21,-0.84 -0.34,-0.69;0.72,-0.97 0.62,-1.13 0.52,-0.97;-0.52,-0.97 -0.62,-1.13 -0.72,-0.97;1.2,-1.01 1.15,-1.2 1,-1.07;-1,-1.07 -1.15,-1.2 -1.2,-1.01;1.66,-0.81 1.68,-1 1.5,-0.94;-1.5,-0.94 -1.68,-1 -1.66,-0.81;1.98,-0.41 2.08,-0.58 1.89,-0.6;-1.89,-0.6 -2.08,-0.58 -1.98,-0.41;-0.56,0.1 -0.4,0 -0.56,-0.1;0.56,-0.1 0.4,0 0.56,0.1" punti="1,0,pieno,+q;-1,0,pieno,+q" xmin=-3.3 xmax=3.3 ymin=-2.3 ymax=2.3 titolo="Líneas de campo de dos cargas positivas iguales. En el punto medio el campo es nulo. Las líneas que no terminan en ese punto se alejan hacia el infinito"}

:::

:::attenzione{#linee-e-traiettorie}
En general, una línea de campo *no* es la trayectoria de una carga que se deja libre en el campo. La fuerza determina la aceleración de la carga, que es tangente a la línea, mientras que la velocidad puede tener otra dirección. Un electrón lanzado perpendicularmente a un campo uniforme, cuyas líneas son rectas paralelas, describe un arco de parábola. La línea de campo y la trayectoria solo coinciden en casos particulares, por ejemplo, para una carga que parte del reposo en un campo uniforme.
:::

## Dipolo eléctrico

:::definizione{#dipolo-elettrico titolo="Dipolo eléctrico y momento dipolar"}
Un **dipolo eléctrico** es un sistema de dos cargas puntuales $+q$ y $-q$, con $q > 0$, separadas por una distancia $d$. El **momento dipolar** es el vector
$$
\vec{p} = q\,\vec{d} ,
$$
donde $\vec{d}$ es el vector que va de la carga negativa a la positiva. El módulo del momento dipolar es $p = q\,d$ y se mide en $\mathrm{C\cdot m}$. La recta que pasa por las dos cargas se denomina *eje* del dipolo. Muchas moléculas, como la del agua, tienen separados los centros de las cargas positivas y negativas y a gran distancia se comportan como dipolos. Dos cargas de $2{,}0\,\mathrm{nC}$ separadas por una distancia $4{,}0\,\mathrm{mm}$ forman un dipolo con $p = 2{,}0 \cdot 10^{-9} \cdot 4{,}0 \cdot 10^{-3}\,\mathrm{C\cdot m} = 8{,}0 \cdot 10^{-12}\,\mathrm{C\cdot m}$.
:::

:::richiamo{titolo="Principio de superposición para el campo eléctrico"}
El campo producido por varias cargas puntuales es la suma vectorial de los campos producidos por cada carga, $\vec{E} = \displaystyle\sum_i k\,\frac{q_i}{r_i^2}\,\hat{r}_i$.
:::

::::teorema{#campo-dipolo-asse titolo="Campo del dipolo en su eje"}
Considérese un dipolo con las cargas en $x = \pm\dfrac{d}{2}$ sobre el eje $x$, con $\vec{p} = p\,\hat{\imath}$, y un punto $P$ del eje situado a una distancia $r > \dfrac{d}{2}$ del centro del dipolo. El campo en $P$ es paralelo a $\vec{p}$, tiene su mismo sentido y su módulo es
$$
E = \frac{2 k\,p\,r}{\left( r^2 - \dfrac{d^2}{4} \right)^2} .
$$
Para $r \gg d$ se obtiene la aproximación
$$
\vec{E} \approx \frac{2 k\,\vec{p}}{r^3} .
$$
El campo del dipolo a gran distancia decrece como $\dfrac{1}{r^3}$, más deprisa que el campo de una carga, porque los campos de las dos cargas opuestas casi se compensan. Además, solo depende de las cargas y de la distancia entre ellas a través del producto $p = q\,d$. Para el dipolo con $p = 8{,}0 \cdot 10^{-12}\,\mathrm{C\cdot m}$ y $d = 4{,}0\,\mathrm{mm}$, a $r = 10\,\mathrm{cm}$ la fórmula aproximada da $E = \dfrac{2 \cdot 8{,}99 \cdot 10^{9} \cdot 8{,}0 \cdot 10^{-12}}{0{,}10^3}\,\mathrm{N/C} \approx 1{,}4 \cdot 10^{2}\,\mathrm{N/C}$, con una desviación del $0{,}08\,\%$ respecto al valor exacto.

:::dimostrazione
Considérese $P$ del lado de la carga positiva, en $x = r$. La carga $+q$ dista $r - \dfrac{d}{2}$ de $P$ y produce un campo saliente, dirigido como $\hat{\imath}$. La carga $-q$ está a una distancia $r + \dfrac{d}{2}$ y produce un campo dirigido hacia ella, es decir, como $-\hat{\imath}$. Por el **principio de superposición**
$$
\begin{aligned}
E_x &= k q \left[ \frac{1}{\left( r - \dfrac{d}{2} \right)^2} - \frac{1}{\left( r + \dfrac{d}{2} \right)^2} \right] \\[6pt]
&= k q\,\frac{\left( r + \dfrac{d}{2} \right)^2 - \left( r - \dfrac{d}{2} \right)^2}{\left( r^2 - \dfrac{d^2}{4} \right)^2} = \frac{2 k\,q\,d\,r}{\left( r^2 - \dfrac{d^2}{4} \right)^2} ,
\end{aligned}
$$
que es positiva. Como $q\,d = p$, se obtiene lo que se quería demostrar. Del lado de la carga negativa, en $x = -r$, la carga $-q$ es la más próxima y produce un campo dirigido hacia ella, es decir, como $\hat{\imath}$, que predomina sobre el campo de $+q$, dirigido como $-\hat{\imath}$. El mismo cálculo da el mismo módulo y el mismo sentido. Si $r \gg d$, el término $\dfrac{d^2}{4}$ es despreciable frente a $r^2$, por lo que el denominador es aproximadamente $r^4$ y $E \approx \dfrac{2kp}{r^3}$.
:::
::::

::::teorema{#campo-dipolo-asse-mediano titolo="Campo del dipolo en la mediatriz"}
En las mismas condiciones, sea $P$ un punto de la mediatriz del segmento que une las cargas, es decir, de la recta perpendicular al eje del dipolo que pasa por su centro, a una distancia $r$ del centro. El campo en $P$ tiene sentido opuesto a $\vec{p}$ y su módulo es
$$
E = \frac{k\,p}{\left( r^2 + \dfrac{d^2}{4} \right)^{\frac{3}{2}}} ,
\qquad
\vec{E} \approx -\frac{k\,\vec{p}}{r^3} \quad \text{para } r \gg d .
$$
A igual distancia, el campo en la mediatriz es aproximadamente la mitad del campo en el eje del dipolo. Para el dipolo con $p = 8{,}0 \cdot 10^{-12}\,\mathrm{C\cdot m}$, a $10\,\mathrm{cm}$ del centro sobre la mediatriz se tiene $E \approx 72\,\mathrm{N/C}$.

:::dimostrazione
Las dos cargas distan ambas $s = \sqrt{r^2 + \dfrac{d^2}{4}}$ de $P$, por lo que los dos campos tienen el mismo módulo $k\,\dfrac{q}{s^2}$. El campo de $+q$ sale de $+q$ y el de $-q$ se dirige hacia $-q$. Sus componentes perpendiculares al eje del dipolo son opuestas y se anulan, mientras que las componentes paralelas al eje tienen ambas sentido opuesto a $\vec{p}$ y valen cada una $k\,\dfrac{q}{s^2} \cdot \dfrac{d}{2s}$, donde $\dfrac{d}{2s}$ es el coseno del ángulo entre cada campo y el eje. Al sumar se obtiene
$$
E = 2\,k\,\frac{q}{s^2} \cdot \frac{d}{2 s} = \frac{k\,q\,d}{s^3} = \frac{k\,p}{\left( r^2 + \dfrac{d^2}{4} \right)^{\frac{3}{2}}} .
$$
:::
::::

::::teorema{#momento-dipolo-campo-uniforme titolo="Dipolo en un campo uniforme"}
Considérese un dipolo rígido de momento $\vec{p}$ en un campo eléctrico uniforme $\vec{E}$, y sea $\theta$ el ángulo entre $\vec{p}$ y $\vec{E}$. La resultante de las fuerzas sobre el dipolo es nula y el momento de las fuerzas respecto a cualquier punto es
$$
\vec{\tau} = \vec{p} \times \vec{E} , \qquad \tau = p\,E \sin\theta .
$$
El momento tiende a hacer girar el dipolo hasta alinear $\vec{p}$ con $\vec{E}$. Las posiciones de equilibrio son $\theta = 0$, que es estable, y $\theta = \pi$, que es inestable. El momento es máximo para $\theta = \dfrac{\pi}{2}$. Para el dipolo con $p = 8{,}0 \cdot 10^{-12}\,\mathrm{C\cdot m}$ en un campo de $5{,}0 \cdot 10^{4}\,\mathrm{N/C}$, con $\theta = 30^\circ$, se tiene $\tau = 8{,}0 \cdot 10^{-12} \cdot 5{,}0 \cdot 10^{4} \cdot 0{,}50\,\mathrm{N\cdot m} = 2{,}0 \cdot 10^{-7}\,\mathrm{N\cdot m}$.

::grafico{assi=0 uguale=1 linee="-2.5,-1.75 2.5,-1.75;-1.76,-1.65 -1.6,-1.75 -1.76,-1.85;1.44,-1.65 1.6,-1.75 1.44,-1.85;-2.5,1.75 2.5,1.75;-1.76,1.85 -1.6,1.75 -1.76,1.65;1.44,1.85 1.6,1.75 1.44,1.65" punti="0.82,0.57,pieno,+q;-0.82,-0.57,pieno,−q" segmenti="0,0,1.4,0" vettori="-0.82,-0.57,0.82,0.57,p;0.82,0.57,1.92,0.57,F₊;-0.82,-0.57,-1.92,-0.57,F₋" etichette="0.5,0.08,θ;2.15,1.95,E" xmin=-2.6 xmax=2.6 ymin=-2.2 ymax=2.2 titolo="En un campo uniforme, las fuerzas $\vec{F}_{+} = q\vec{E}$ y $\vec{F}_{-} = -q\vec{E}$ tienen resultante nula y momento $\vec{p} \times \vec{E}$, que tiende a alinear $\vec{p}$ con el campo"}

:::dimostrazione
Sobre la carga $+q$ actúa la fuerza $q\vec{E}$ y sobre la carga $-q$, la fuerza $-q\vec{E}$, por lo que la resultante es nula. Sean $\vec{r}_{+}$ y $\vec{r}_{-}$ las posiciones de las dos cargas respecto a un punto $O$. El momento total respecto a $O$ es
$$
\vec{\tau} = \vec{r}_{+} \times q\vec{E} + \vec{r}_{-} \times \left( -q\vec{E} \right) = q\left( \vec{r}_{+} - \vec{r}_{-} \right) \times \vec{E} = q\,\vec{d} \times \vec{E} = \vec{p} \times \vec{E} ,
$$
ya que $\vec{r}_{+} - \vec{r}_{-} = \vec{d}$ es el vector que va de $-q$ a $+q$. El resultado no depende de $O$, como ocurre en cualquier sistema de fuerzas de resultante nula. El módulo del producto vectorial es $p\,E\sin\theta$.
:::
::::

:::osservazione{#energia-dipolo titolo="Trabajo sobre el dipolo y energía potencial"}
En electromagnetismo, el trabajo se representa por $W$ porque la letra $L$ se reserva para la inductancia. Cuando el dipolo gira desde $\theta_1$ hasta $\theta_2$, el momento de las fuerzas eléctricas, que vale $-p\,E\sin\theta$ con el signo referido al sentido en que aumenta $\theta$, realiza el trabajo
$$
W = \int_{\theta_1}^{\theta_2} \left( -p\,E\sin\theta \right) d\theta = p\,E \left( \cos\theta_2 - \cos\theta_1 \right) .
$$
El trabajo solo depende de las posiciones inicial y final, por lo que al dipolo se le asocia la energía potencial $U(\theta) = -p\,E\cos\theta = -\vec{p} \cdot \vec{E}$, mínima en la posición de equilibrio estable. Para el dipolo del ejemplo anterior, que se alinea con el campo partiendo de $\theta = 30^\circ$, el campo realiza un trabajo $W = 4{,}0 \cdot 10^{-7} \cdot \left( 1 - \cos 30^\circ \right)\,\mathrm{J} \approx 5{,}4 \cdot 10^{-8}\,\mathrm{J}$. La energía potencial eléctrica se estudia en el tema sobre el potencial eléctrico y la energía electrostática.
:::

## Distribuciones continuas de carga

:::definizione{#densita-di-carica titolo="Densidad de carga"}
Cuando la carga se distribuye sobre un cuerpo extenso, se describe mediante una densidad definida como el cociente entre la carga $dq$ de un elemento pequeño y la medida de dicho elemento. Se distingue entre

- la **densidad lineal** $\lambda = \dfrac{dq}{d\ell}$, en $\mathrm{C/m}$, para un hilo o una varilla delgada,
- la **densidad superficial** $\sigma = \dfrac{dq}{dA}$, en $\mathrm{C/m^2}$, para una lámina o una superficie,
- la *densidad volumétrica* $\rho = \dfrac{dq}{dV}$, en $\mathrm{C/m^3}$, para un cuerpo tridimensional.

Si la distribución es uniforme, la densidad es el cociente entre la carga total y la longitud, el área o el volumen. Una varilla de longitud $20\,\mathrm{cm}$ con una carga $4{,}0\,\mathrm{nC}$ distribuida uniformemente tiene $\lambda = \dfrac{4{,}0 \cdot 10^{-9}}{0{,}20}\,\mathrm{C/m} = 2{,}0 \cdot 10^{-8}\,\mathrm{C/m}$.
:::

:::richiamo{titolo="Integrales de línea e integrales dobles"}
La integral de una función a lo largo de una curva se calcula parametrizando la curva y reduciendo la integral a una de una sola variable. La integral sobre una región plana se calcula como una integral doble, por ejemplo, en coordenadas polares, donde el elemento de área es $dA = s\,ds\,d\varphi$. La integral de un vector se calcula componente a componente. Véanse los temas sobre curvas e integrales de línea y sobre integrales dobles y triples de Cálculo II.
:::

:::teorema{#campo-distribuzione-continua titolo="Campo de una distribución continua"}
El campo producido en $P$ por una carga distribuida de forma continua es
$$
\vec{E}(P) = \int k\,\frac{dq}{r^2}\,\hat{r} ,
$$
donde $r$ es la distancia del elemento $dq$ a $P$ y $\hat{r}$ es el vector unitario dirigido desde el elemento hacia $P$, y la integral se extiende a toda la distribución. La fórmula se deduce del **principio de superposición** al dividir la distribución en elementos lo bastante pequeños como para tratarlos como cargas puntuales y tomar el límite de la suma. El cálculo sigue siempre el mismo procedimiento.

- Se elige el elemento $dq$ y se expresa en función de la densidad, $dq = \lambda\,d\ell$, $dq = \sigma\,dA$ o $dq = \rho\,dV$.
- Se escriben la distancia $r$ y el campo $d\vec{E}$ del elemento.
- Se utilizan las simetrías para determinar qué componentes de $\vec{E}$ se anulan.
- Se integra la única componente que queda.
:::

## Anillo e hilo cargados

::::teorema{#campo-anello titolo="Campo en el eje de un anillo cargado"}
Considérese un anillo delgado de radio $R$ con una carga $Q$ distribuida uniformemente, y sea $z$ la coordenada a lo largo del eje del anillo, con origen en el centro. En el punto del eje de coordenada $z$, el campo está dirigido a lo largo del eje y vale
$$
E_z = \frac{k\,Q\,z}{\left( z^2 + R^2 \right)^{\frac{3}{2}}} .
$$
En el centro, el campo es nulo porque las contribuciones de elementos opuestos se compensan. Para $|z| \gg R$ se tiene $E_z \approx \dfrac{kQ}{z^2}$, es decir, el anillo se comporta como una carga puntual. El módulo del campo es máximo para $|z| = \dfrac{R}{\sqrt{2}}$, donde se anula la derivada de $E_z$ respecto a $z$. Para $R = 3{,}0\,\mathrm{cm}$ y $Q = 1{,}0\,\mathrm{nC}$, el máximo se encuentra a $2{,}1\,\mathrm{cm}$ del centro y vale aproximadamente $3{,}8 \cdot 10^{3}\,\mathrm{N/C}$.

::grafico{assi=0 uguale=1 curve="0.6*cos(t),2*sin(t),0,6.29" linee="-1.2,0 6.8,0" punti="0,0,pieno,O;4,0,pieno,P;0,2,pieno,dq;0,-2,pieno,dq′" segmenti="0,2,4,0;0,-2,4,0;0,0,0,2" vettori="4,0,5.16,-0.58;4,0,5.16,0.58" etichette="0.12,0.95,R;2,-0.45,z;5.3,-0.9,dE;5.3,0.75,dE′" legenda=0 xmin=-1.4 xmax=7 ymin=-2.6 ymax=2.6 titolo="Los elementos opuestos $dq$ y $dq'$ del anillo producen en $P$ campos cuyas componentes perpendiculares al eje se anulan"}

::grafico{f="89.9*x/(x^2+9)^1.5" punti="2.12,3.84,pieno;-2.12,-3.84,pieno" segmenti="2.12,0,2.12,3.84;-2.12,0,-2.12,-3.84" nomi="z,E" legenda="E_z" xmin=-12 xmax=12 ymin=-4.6 ymax=4.6 titolo="Campo en el eje de un anillo con $R = 3{,}0\,\mathrm{cm}$ y $Q = 1{,}0\,\mathrm{nC}$, con $z$ en centímetros y $E_z$ en $\mathrm{kN/C}$. El módulo es máximo para $|z| = \dfrac{R}{\sqrt{2}}$"}

:::dimostrazione
Se divide el anillo en elementos de carga $dq$. Cada elemento dista $r = \sqrt{z^2 + R^2}$ del punto $P$ y produce un campo de módulo $dE = k\,\dfrac{dq}{z^2 + R^2}$ que forma con el eje un ángulo $\alpha$ tal que $\cos\alpha = \dfrac{z}{\sqrt{z^2 + R^2}}$. El elemento diametralmente opuesto produce un campo con la misma componente a lo largo del eje y con la componente perpendicular opuesta, por lo que, por simetría, el campo total está dirigido a lo largo del eje. Al sumar las componentes a lo largo del eje, en las que $z$ y $R$ son constantes, se obtiene
$$
E_z = \int k\,\frac{dq}{z^2 + R^2} \cdot \frac{z}{\sqrt{z^2 + R^2}} = \frac{k\,z}{\left( z^2 + R^2 \right)^{\frac{3}{2}}} \int dq = \frac{k\,Q\,z}{\left( z^2 + R^2 \right)^{\frac{3}{2}}} .
$$
:::
::::

::::teorema{#campo-filo titolo="Campo de un hilo rectilíneo"}
Considérese un hilo rectilíneo de longitud $2\ell$ con densidad lineal $\lambda$ uniforme, y un punto $P$ situado a una distancia $r$ del hilo en su mediatriz, es decir, en la perpendicular que pasa por su punto medio. El campo en $P$ es perpendicular al hilo y vale
$$
E = \frac{2 k\,\lambda\,\ell}{r\sqrt{r^2 + \ell^2}} .
$$
Para un **hilo infinito**, es decir, en el límite $\ell \to +\infty$, el campo es radial respecto al hilo y en cualquier punto situado a una distancia $r$ vale
$$
E = \frac{2 k\,\lambda}{r} = \frac{\lambda}{2\pi\varepsilon_0\, r} .
$$
El campo del hilo infinito decrece como $\dfrac{1}{r}$, más lentamente que el campo de una carga puntual. La aproximación de hilo infinito es adecuada cuando $r$ es pequeño en comparación con la longitud del hilo y el punto está lejos de los extremos. A $5{,}0\,\mathrm{cm}$ de un hilo largo con $\lambda = 2{,}0\,\mathrm{nC/m}$ se tiene $E = \dfrac{2 \cdot 8{,}99 \cdot 10^{9} \cdot 2{,}0 \cdot 10^{-9}}{0{,}050}\,\mathrm{N/C} \approx 7{,}2 \cdot 10^{2}\,\mathrm{N/C}$. El mismo resultado se obtiene con la ley de Gauss, que se estudia en el tema sobre el flujo del campo eléctrico y la ley de Gauss.

::grafico{assi=0 uguale=1 linee="-3,0 3,0" punti="1.6,0,pieno,dq;-1.6,0,pieno,dq′;0,2.2,pieno,P" segmenti="1.6,0,0,2.2;-1.6,0,0,2.2;0,0,0,2.2" vettori="0,2.2,-0.71,3.17,dE;0,2.2,0.71,3.17,dE′" etichette="0.12,1,r;0.7,-0.45,x;-3.25,-0.45,−ℓ;2.9,-0.45,ℓ" xmin=-3.6 xmax=3.6 ymin=-0.9 ymax=3.6 titolo="Los elementos $dq$ y $dq'$, simétricos respecto al punto medio del hilo, producen en $P$ campos cuyas componentes paralelas al hilo son opuestas. Solo queda la componente perpendicular"}

:::dimostrazione
Se sitúa el hilo en el eje $x$, desde $-\ell$ hasta $\ell$, y se toma $P = (0, r)$. El elemento de hilo entre $x$ y $x + dx$ tiene carga $dq = \lambda\,dx$ y dista $\sqrt{x^2 + r^2}$ de $P$. Por simetría respecto al eje $y$, las componentes $x$ de los campos de los elementos situados en $x$ y en $-x$ se anulan, por lo que queda la componente $y$, en cuya expresión el coseno del ángulo con el eje $y$ es $\dfrac{r}{\sqrt{x^2 + r^2}}$,
$$
E_y = \int_{-\ell}^{\ell} k\,\frac{\lambda\,dx}{x^2 + r^2} \cdot \frac{r}{\sqrt{x^2 + r^2}} = k\,\lambda\,r \int_{-\ell}^{\ell} \frac{dx}{\left( x^2 + r^2 \right)^{\frac{3}{2}}} .
$$
Una primitiva del integrando es $\dfrac{x}{r^2\sqrt{x^2 + r^2}}$, como se comprueba al derivar, por lo que
$$
E_y = k\,\lambda\,r \left[ \frac{x}{r^2\sqrt{x^2 + r^2}} \right]_{-\ell}^{\ell} = \frac{2 k\,\lambda\,\ell}{r\sqrt{r^2 + \ell^2}} .
$$
Para $\ell \to +\infty$ se tiene $\dfrac{\ell}{\sqrt{r^2 + \ell^2}} \to 1$, por lo que $E \to \dfrac{2k\lambda}{r}$. Finalmente, $2k = \dfrac{1}{2\pi\varepsilon_0}$.
:::
::::

## Disco y plano infinito

:::richiamo{titolo="Campo en el eje de un anillo cargado"}
Un anillo delgado de radio $R$ con carga $Q$ distribuida uniformemente produce en el punto del eje de coordenada $z$ el campo $E_z = \dfrac{k\,Q\,z}{\left( z^2 + R^2 \right)^{\frac{3}{2}}}$, dirigido a lo largo del eje.
:::

::::teorema{#campo-disco titolo="Campo en el eje de un disco cargado"}
Considérese un disco delgado de radio $R$ con densidad superficial $\sigma$ uniforme. En el punto del eje situado a una distancia $z > 0$ del centro, del lado de los valores positivos de $z$, el campo está dirigido a lo largo del eje y vale
$$
E_z = \frac{\sigma}{2\varepsilon_0} \left( 1 - \frac{z}{\sqrt{z^2 + R^2}} \right) .
$$
Al otro lado, el campo tiene el mismo módulo y sentido opuesto. El campo vale aproximadamente $\dfrac{\sigma}{2\varepsilon_0}$ cerca del disco, es decir, para $z \ll R$, y decrece al alejarse. Para $z \gg R$, el disco se comporta como una carga puntual. Para $\sigma = 3{,}0 \cdot 10^{-6}\,\mathrm{C/m^2}$ y $R = 10\,\mathrm{cm}$, a $z = 5{,}0\,\mathrm{cm}$ se tiene $E_z \approx 1{,}69 \cdot 10^{5} \cdot 0{,}553\,\mathrm{N/C} \approx 9{,}4 \cdot 10^{4}\,\mathrm{N/C}$.

:::dimostrazione
Se divide el disco en anillos concéntricos de radio $s$ y anchura $ds$, con $0 \leq s \leq R$. El anillo tiene área $2\pi s\,ds$ y carga $dq = \sigma\,2\pi s\,ds$, por lo que, según la fórmula del campo en el eje de un anillo cargado, produce un campo
$$
dE_z = \frac{k\,z\,\sigma\,2\pi s\,ds}{\left( z^2 + s^2 \right)^{\frac{3}{2}}} .
$$
Todas las contribuciones están dirigidas a lo largo del eje, por lo que se suman,
$$
\begin{aligned}
E_z &= 2\pi k\,\sigma\,z \int_0^R \frac{s\,ds}{\left( z^2 + s^2 \right)^{\frac{3}{2}}} = 2\pi k\,\sigma\,z \left[ -\frac{1}{\sqrt{z^2 + s^2}} \right]_0^R \\[6pt]
&= 2\pi k\,\sigma\,z \left( \frac{1}{z} - \frac{1}{\sqrt{z^2 + R^2}} \right) = \frac{\sigma}{2\varepsilon_0} \left( 1 - \frac{z}{\sqrt{z^2 + R^2}} \right) ,
\end{aligned}
$$
donde en el último paso se ha utilizado $2\pi k = \dfrac{1}{2\varepsilon_0}$.
:::
::::

::::teorema{#campo-piano-infinito titolo="Campo de un plano infinito cargado"}
Un plano infinito con densidad superficial $\sigma$ uniforme produce un campo **uniforme**, perpendicular al plano, de módulo
$$
E = \frac{\sigma}{2\varepsilon_0} ,
$$
saliente del plano si $\sigma > 0$ y entrante si $\sigma < 0$, a ambos lados. El campo no depende de la distancia al plano. El modelo describe una lámina cargada finita en los puntos cuya distancia a la lámina es pequeña frente a las dimensiones de esta y que están lejos de los bordes. Para $\sigma = 8{,}85\,\mathrm{nC/m^2}$ se obtiene $E = \dfrac{8{,}85 \cdot 10^{-9}}{2 \cdot 8{,}85 \cdot 10^{-12}}\,\mathrm{N/C} = 500\,\mathrm{N/C}$.

::grafico{f="1-x/sqrt(x^2+1)+0*sqrt(x);1+0*sqrt(x)" nomi="z,E" legenda="E_{\text{disco}};E_{\text{plano}}" xmin=-0.4 xmax=4.5 ymin=-0.2 ymax=1.3 titolo="Campo en el eje de un disco y campo del plano infinito con la misma $\sigma$, con $z$ en unidades de $R$ y $E$ en unidades de $\dfrac{\sigma}{2\varepsilon_0}$. Cerca del disco, los dos campos coinciden"}

:::dimostrazione
Todo punto se encuentra en el eje de un disco de radio $R$ centrado en su proyección sobre el plano. Por la fórmula del campo en el eje de un disco cargado, a una distancia $z > 0$,
$$
E_z = \frac{\sigma}{2\varepsilon_0} \left( 1 - \frac{z}{\sqrt{z^2 + R^2}} \right) ,
$$
y para $R \to +\infty$, la fracción $\dfrac{z}{\sqrt{z^2 + R^2}}$ tiende a $0$, por lo que $E_z \to \dfrac{\sigma}{2\varepsilon_0}$. El límite no depende de $z$ ni del punto elegido en el plano.
:::
::::

:::osservazione{#piani-paralleli titolo="Dos planos paralelos con cargas opuestas"}
Considérense dos planos infinitos paralelos con densidades $+\sigma$ y $-\sigma$. Cada plano produce un campo de módulo $\dfrac{\sigma}{2\varepsilon_0}$. El campo del plano positivo es saliente y el del plano negativo es entrante. Entre los planos, los dos campos tienen el mismo sentido, del plano positivo al negativo, y por el principio de superposición se suman. En el exterior tienen sentidos opuestos y se anulan. Por tanto,
$$
E =
\begin{cases}
\dfrac{\sigma}{\varepsilon_0} & \text{entre los planos} \\[8pt]
0 & \text{en el exterior}
\end{cases}
$$
y entre los planos el campo es uniforme. Con $\sigma = 8{,}85\,\mathrm{nC/m^2}$, el campo entre los planos vale $1{,}00 \cdot 10^{3}\,\mathrm{N/C}$. Es la configuración del condensador plano, que se estudia en el tema sobre conductores, condensadores y dieléctricos.
:::

## Movimiento de una carga en un campo uniforme

:::richiamo{titolo="Movimiento uniformemente acelerado"}
Para un punto material con aceleración constante $\vec{a}$, posición inicial $\vec{r}_0$ y velocidad inicial $\vec{v}_0$, se cumple $\vec{v}(t) = \vec{v}_0 + \vec{a}\,t$ y $\vec{r}(t) = \vec{r}_0 + \vec{v}_0\,t + \dfrac{1}{2}\vec{a}\,t^2$. A lo largo de una recta paralela a $\vec{a}$ también se cumple $v^2 = v_0^2 + 2a\,\Delta x$. Véanse los temas sobre cinemática en una dimensión y sobre movimiento en el plano.
:::

::::teorema{#moto-campo-uniforme titolo="Aceleración de una carga en un campo uniforme"}
Considérese una partícula de masa $m$ y carga $q$ en un campo eléctrico uniforme $\vec{E}$, sometida únicamente a la fuerza eléctrica. Entonces, la partícula tiene una aceleración constante
$$
\vec{a} = \frac{q\,\vec{E}}{m} ,
$$
y su movimiento es uniformemente acelerado, rectilíneo si la velocidad inicial es nula o paralela al campo y parabólico en los demás casos. Para electrones y protones, el peso es despreciable. Para un electrón en un campo de $1{,}0 \cdot 10^{3}\,\mathrm{N/C}$, el cociente entre la fuerza eléctrica y el peso es $\dfrac{eE}{m_e g} \approx 1{,}8 \cdot 10^{13}$. A igualdad de campo, la aceleración es inversamente proporcional a la masa, por lo que un electrón experimenta una aceleración unas $1800$ veces mayor que la de un protón.

:::dimostrazione
Sobre la partícula solo actúa la fuerza $q\vec{E}$, por lo que, por la **segunda ley de Newton**, $m\vec{a} = q\vec{E}$. Como $q$, $m$ y $\vec{E}$ son constantes, la aceleración es constante y el movimiento es el de un punto con aceleración constante, rectilíneo si $\vec{v}_0$ es nula o paralela a $\vec{a}$ y parabólico en caso contrario, como el movimiento de un proyectil.
:::
::::

:::esempio{titolo="Electrón acelerado desde el reposo"}
Un electrón parte del reposo en un campo uniforme de módulo $E = 2{,}0 \cdot 10^{3}\,\mathrm{N/C}$ y se mueve en sentido opuesto al campo porque tiene carga negativa. La aceleración tiene módulo
$$
a = \frac{eE}{m_e} = \frac{1{,}60 \cdot 10^{-19} \cdot 2{,}0 \cdot 10^{3}}{9{,}11 \cdot 10^{-31}}\,\mathrm{m/s^2} \approx 3{,}5 \cdot 10^{14}\,\mathrm{m/s^2} .
$$
Tras recorrer una distancia $\Delta x = 1{,}0\,\mathrm{cm}$, por la relación $v^2 = 2a\,\Delta x$, la velocidad es $v = \sqrt{2 \cdot 3{,}51 \cdot 10^{14} \cdot 0{,}010}\,\mathrm{m/s} \approx 2{,}7 \cdot 10^{6}\,\mathrm{m/s}$ y se alcanza en unos $7{,}5\,\mathrm{ns}$.
:::

::::teorema{#moto-perpendicolare-al-campo titolo="Desviación de una carga en un campo uniforme"}
Una partícula de masa $m$ y carga $q$ entra con velocidad $\vec{v}_0$ perpendicular al campo en una región de longitud $\ell$, medida en la dirección de $\vec{v}_0$, en la que hay un campo uniforme $\vec{E}$, por ejemplo, entre dos placas planas cargadas. Con el eje $x$ a lo largo de $\vec{v}_0$ y el eje $y$ a lo largo de la fuerza, la trayectoria en la región es el arco de parábola
$$
y = \frac{|q|\,E}{2 m v_0^2}\,x^2 .
$$
A la salida, la partícula ha experimentado un desplazamiento transversal $y_u$ y su velocidad forma con la dirección inicial un ángulo $\alpha$, donde
$$
y_u = \frac{|q|\,E\,\ell^2}{2 m v_0^2} , \qquad \tan\alpha = \frac{|q|\,E\,\ell}{m v_0^2} .
$$
Una vez fuera de la región del campo, la partícula continúa en línea recta. En este principio se basaba el funcionamiento de los osciloscopios de rayos catódicos, en los que se desviaba el haz de electrones mediante placas con tensión variable. Un electrón con $v_0 = 2{,}0 \cdot 10^{7}\,\mathrm{m/s}$ que recorre una distancia $\ell = 4{,}0\,\mathrm{cm}$ en un campo de $5{,}0 \cdot 10^{3}\,\mathrm{N/C}$ se desvía $y_u \approx 1{,}8\,\mathrm{mm}$ y sale con $\alpha \approx 5{,}0^\circ$.

::grafico{assi=0 uguale=1 linee="0,1 6,1;0,-1 6,-1;1.2,0.9 1.2,-0.9;2.4,0.9 2.4,-0.9;3.6,0.9 3.6,-0.9;4.8,0.9 4.8,-0.9;1.28,-0.17 1.2,-0.3 1.12,-0.17;2.48,-0.17 2.4,-0.3 2.32,-0.17;3.68,-0.17 3.6,-0.3 3.52,-0.17;4.88,-0.17 4.8,-0.3 4.72,-0.17;-0.8,0 0,0;6,0.6 8.5,1.1" curve="t,0.6*(t/6)^2,0,6" segmenti="0,0,6.4,0;6.4,0,6.4,0.6;0,-1.7,6,-1.7" vettori="-2,0,-0.8,0,v₀;3,0.15,3,0.85,F" etichette="0.3,1.2,+  +  +  +  +  +  +  +;0.3,-1.45,−  −  −  −  −  −  −  −;5.05,-0.6,E;6.55,0.15,y;2.9,-2.1,ℓ" legenda=0 xmin=-2.3 xmax=8.8 ymin=-2.4 ymax=1.7 titolo="Un electrón entra entre las placas con velocidad $\vec{v}_0$ perpendicular al campo. La fuerza $\vec{F} = -e\vec{E}$ lo desvía hacia la placa positiva a lo largo de un arco de parábola y luego el electrón continúa en línea recta"}

:::dimostrazione
Por el teorema anterior, la aceleración es constante, de módulo $a = \dfrac{|q|\,E}{m}$ y dirigida según $y$. Según $x$ no hay fuerzas, por lo que el movimiento es uniforme. Según $y$, la velocidad inicial es nula y el movimiento es uniformemente acelerado,
$$
\begin{cases}
x = v_0\,t \\[4pt]
y = \dfrac{1}{2}\,a\,t^2
\end{cases}
$$
Al despejar $t = \dfrac{x}{v_0}$ en la primera ecuación y sustituir en la segunda se obtiene $y = \dfrac{a}{2 v_0^2}\,x^2$, que es la trayectoria. La partícula sale de la región en el instante $t_u = \dfrac{\ell}{v_0}$, cuando $y_u = \dfrac{a\,\ell^2}{2 v_0^2}$. En ese instante, las componentes de la velocidad son $v_x = v_0$ y $v_y = a\,t_u = \dfrac{a\,\ell}{v_0}$, por lo que $\tan\alpha = \dfrac{v_y}{v_x} = \dfrac{a\,\ell}{v_0^2}$. Al sustituir $a = \dfrac{|q|\,E}{m}$ se obtiene lo que se quería demostrar.
:::
::::
