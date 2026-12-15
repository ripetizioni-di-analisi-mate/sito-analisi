---
titolo: "Vectores"
sommario: "Componentes, sumas, diferencias, módulos y fuerzas equilibrantes, con construcciones geométricas y comprobación de los signos."
---

Dos desplazamientos de $4$ metros, uno hacia el este y otro hacia el oeste, tienen la misma longitud y llevan a puntos distintos. En este capítulo se describen las magnitudes de este tipo mediante una flecha o un par de números, y con esos números se calculan sumas, diferencias y longitudes.

## Módulo, dirección y sentido

:::definizione{#definizione titolo="Representación de una magnitud orientada"}
Una **magnitud** es una propiedad que se mide, como una longitud o un tiempo. El resultado de la medida es un número seguido de una unidad de medida. En $4\,\mathrm m$ el número es $4$ y la unidad es el metro, cuyo símbolo es $\mathrm m$. El **desplazamiento** de un objeto es su cambio de posición desde el punto de partida hasta el de llegada.

Un **vector** es una magnitud que se describe mediante tres datos, el módulo, la dirección y el sentido. Se dibuja como una flecha cuyo punto de partida se llama *cola* y cuyo extremo acabado en punta se llama *punta*. Un vector se representa con una letra con una flecha encima, por ejemplo $\vec u$, que se lee «vector u».

- El **módulo** es la longitud de la flecha. Es un número positivo o nulo seguido de la unidad de medida.
- La **dirección** es la orientación de la recta sobre la que se sitúa la flecha, por ejemplo horizontal o vertical.
- El **sentido** es una de las dos formas de recorrer esa recta, por ejemplo hacia la derecha o hacia la izquierda.

Un desplazamiento de $4\,\mathrm m$ hacia el este y otro de $4\,\mathrm m$ hacia el oeste tienen el mismo módulo, igual a $4\,\mathrm m$, y la misma dirección, porque ambos se sitúan sobre la recta este-oeste. Tienen sentidos opuestos.

Una magnitud **escalar** queda completamente descrita por un número y su unidad. La distancia recorrida es escalar. En los dos desplazamientos anteriores vale $4\,\mathrm m$ en ambos casos y este dato no contiene información alguna sobre el sentido.
:::

:::osservazione{#traslazione titolo="Traslación paralela de una flecha"}
Un desplazamiento solo depende de la diferencia entre la posición final y la inicial. Sobre el papel también importa la escala del dibujo, es decir, cuántos metros representa cada cuadrícula.

Dos rectas son *paralelas* cuando tienen la misma dirección. Dos flechas paralelas son *concordantes* si tienen el mismo sentido y *discordantes* si tienen sentidos opuestos. Dos flechas paralelas, concordantes y de igual longitud representan el mismo vector, aunque se dibujen en puntos distintos de la hoja. En la figura, las dos flechas llamadas $u$ parten de $(0;0)$ y de $(3;2)$, son horizontales, apuntan a la derecha y miden $4\,\mathrm m$, por lo que representan el mismo vector. La tercera flecha tiene la misma longitud y apunta a la izquierda, por lo que representa el vector opuesto $-\vec u$. Gracias a esta propiedad, en una construcción geométrica se puede volver a dibujar una flecha en el punto donde se necesita.

Una **fuerza** es un empuje o una tracción que se ejerce sobre un objeto. Su unidad de medida es el newton, cuyo símbolo es $\mathrm N$. El *punto de aplicación* de una fuerza es el punto del objeto sobre el que actúa. En los problemas en que importa el punto de aplicación, este es un dato adicional que se conserva junto con la flecha.

El **vector nulo** tiene módulo cero. Cuando se expresa mediante las componentes cartesianas, que son los dos números con signo que describen una flecha, ambas componentes valen cero. Su flecha se reduce a un punto, por lo que el vector nulo carece de dirección y sentido.
:::

::grafico{uguale=1 xmin=-1 xmax=8 ymin=-1 ymax=5 vettori="0,0,4,0,u;3,2,7,2,u;4,4,0,4,−u" punti="0,0,pieno;3,2,pieno;4,4,pieno" nomi="x (m),y (m)" titolo="Dos flechas iguales trasladadas y una flecha de sentido opuesto"}

:::esempio{titolo="Recorrido cerrado y desplazamiento nulo"}
En un mapa, una persona va de $A$ a $B$ caminando $6\,\mathrm m$ hacia el este. Después llega a $C$ caminando $8\,\mathrm m$ hacia el norte. La distancia recorrida hasta $C$ es $6+8=14\,\mathrm m$.

El desplazamiento de $A$ a $C$ es la flecha que une directamente ambos puntos. Las direcciones este y norte forman un ángulo recto, es decir, un ángulo de $90^\circ$, por lo que $A$, $B$ y $C$ son los vértices de un triángulo rectángulo. Los dos lados que forman el ángulo recto se llaman *catetos* y miden $6\,\mathrm m$ y $8\,\mathrm m$. El lado opuesto al ángulo recto se llama *hipotenusa* y es el segmento $AC$. Por el teorema de Pitágoras, el cuadrado de la hipotenusa es la suma de los cuadrados de los catetos.
$$
\begin{aligned}
AC^2&=6^2+8^2=36+64=100\,\mathrm{m^2},\\[6pt]
AC&=\sqrt{100}\,\mathrm m=10\,\mathrm m.
\end{aligned}
$$
La raíz cuadrada de $100$ es el número positivo cuyo cuadrado es $100$, es decir, $10$. Así, el vector de $A$ a $C$ tiene módulo $10\,\mathrm m$, mientras que la distancia recorrida es $14\,\mathrm m$.

A continuación, la persona vuelve directamente de $C$ a $A$ por la diagonal, que mide $10\,\mathrm m$. En total ha caminado $14+10=24\,\mathrm m$. El punto final coincide con el inicial, por lo que el desplazamiento total es el vector nulo y tiene módulo cero.

En la figura, el eje horizontal apunta al este y el vertical al norte. El segmento $AB$ representa $6\,\mathrm m$, por lo que su longitud sobre el papel determina la escala. Si $AB$ ocupa $6$ cuadrículas, cada cuadrícula equivale a $1\,\mathrm m$. El módulo de una flecha solo se puede medir con la regla si una unidad tiene la misma longitud sobre el papel en ambos ejes. Si las escalas son distintas, por ejemplo si una cuadrícula equivale a $1\,\mathrm m$ en horizontal y a $2\,\mathrm m$ en vertical, las coordenadas de los puntos siguen siendo correctas. En ese caso no se puede convertir la longitud de la flecha dibujada en metros multiplicándola por un único número.
:::

::grafico{uguale=1 xmin=-1.4 xmax=8.2 ymin=-1.2 ymax=9.4 nomi="este (m),norte (m)" vettori="0,0,6,0,AB;6,0,6,8,BC;6,8,0,0" punti="0,0,pieno;6,0,pieno,B;6,8,pieno,C" etichette="0.38,-0.45,A;3.42,3.76,CA" titolo="El recorrido cerrado tiene tres lados de 6 m, 8 m y 10 m. El punto inicial y el final coinciden."}

## Componentes cartesianas

:::definizione{#componenti titolo="Proyecciones con signo"}
Los **ejes cartesianos** son dos rectas graduadas que se cortan formando un ángulo recto. El eje horizontal se llama eje $x$, el vertical se llama eje $y$ y el punto en que se cortan es el *origen*. Cada punto del plano queda determinado por dos números, sus *coordenadas*. La primera, llamada *abscisa*, se lee en el eje $x$ y la segunda, llamada *ordenada*, en el eje $y$. El punto $(3;-2)$ tiene abscisa $3$ y ordenada $-2$.

Las **componentes** de un vector $\vec u$ son dos números con signo. La componente $u_x$, que se lee «u sub equis», es el desplazamiento a lo largo del eje horizontal. La componente $u_y$ es el desplazamiento a lo largo del eje vertical. El vector se escribe $\vec u=(u_x;u_y)$, seguido de la unidad de medida.

Si el eje $x$ es positivo hacia la derecha y el eje $y$ es positivo hacia arriba, el vector $(3;-2)\,\mathrm m$ avanza tres metros hacia la derecha y dos metros hacia abajo. En la figura, su cola está en el origen y su punta es el punto $B=(3;-2)$. Del punto $B$ parten dos segmentos que llegan a los ejes formando con ellos un ángulo recto. Esta operación se llama *proyección*. El segmento vertical corta al eje $x$ en el valor $3$, que corresponde a $u_x$. El segmento horizontal corta al eje $y$ en el valor $-2$, que corresponde a $u_y$.

Si una componente vale cero y la otra es distinta de cero, el vector es paralelo al eje de la otra componente. Por ejemplo, $(3;0)\,\mathrm m$ es horizontal.

El signo de una componente depende del sentido elegido para el eje. Si el eje vertical fuese positivo hacia abajo, el mismo vector se escribiría $(3;2)\,\mathrm m$. El desplazamiento físico seguiría siendo el mismo, es decir, tres metros a la derecha y dos metros hacia abajo.
:::

::grafico{uguale=1 xmin=-1 xmax=5 ymin=-3.6 ymax=2 vettori="0,0,3,-2,u" segmenti="3,0,3,-2;0,-2,3,-2" punti="3,-2,pieno,B" etichette="2.95,0.35,3;-0.55,-1.9,−2" nomi="x (m),y (m)" titolo="Las componentes de u se leen proyectando B sobre los ejes"}

:::esempio{#punti-estremi titolo="De dos puntos a un desplazamiento"}
El símbolo $\overrightarrow{AB}$ se lee «vector AB» e indica la flecha que tiene la cola en $A$ y la punta en $B$. Sus componentes se obtienen restando las coordenadas del punto inicial de las del punto final.

Sean $A=(2;1)\,\mathrm m$ y $B=(5;3)\,\mathrm m$. Al pasar de $A$ a $B$, la abscisa aumenta en $5-2=3\,\mathrm m$ y la ordenada aumenta en $3-1=2\,\mathrm m$. Por tanto, $\overrightarrow{AB}=(3;2)\,\mathrm m$.

El par $(5;3)\,\mathrm m$ es una *posición*, porque indica dónde está el punto de llegada. El par $(3;2)\,\mathrm m$ es una *variación de posición*, porque indica cuánto se ha desplazado el objeto.

En el recorrido inverso, de $B$ a $A$, se intercambian el punto inicial y el final, por lo que las dos componentes cambian de signo y se obtiene $\overrightarrow{BA}=(2-5;1-3)\,\mathrm m=(-3;-2)\,\mathrm m$.
:::

::grafico{uguale=1 xmin=0 xmax=6 ymin=0 ymax=4 vettori="2,1,5,3" punti="2,1,pieno;5,3,pieno,B" etichette="1.70,1.29,A;3.50,2.28,AB" segmenti="2,1,5,1;5,1,5,3" nomi="x (m),y (m)" titolo="La variación de A a B es de 3 m en horizontal y 2 m en vertical"}

:::esempio{titolo="Un eje vertical orientado hacia abajo"}
En un gimnasio, un blanco pasa de la posición $A=(2;5)\,\mathrm m$ a la posición $B=(7;3)\,\mathrm m$. La segunda coordenada es la *cota*, es decir, la altura sobre el suelo, medida hacia arriba. Al restar las coordenadas iniciales de las finales se obtiene
$$
\overrightarrow{AB}=(7-2;3-5)\,\mathrm m=(5;-2)\,\mathrm m.
$$
Ambas cotas son positivas. La componente vertical del desplazamiento es negativa porque la cota final, $3\,\mathrm m$, es menor que la inicial, $5\,\mathrm m$.

Una cámara utiliza las mismas coordenadas horizontales y mide la coordenada vertical hacia abajo desde un cero situado a una cota de $6\,\mathrm m$. La lectura de la cámara es, por tanto, $6$ menos la cota. Para $A$ vale $6-5=1\,\mathrm m$ y para $B$ vale $6-3=3\,\mathrm m$. La componente vertical según la cámara es $3-1=+2\,\mathrm m$.

Al calcular la diferencia se elimina el cero de la escala, porque $(6-3)-(6-5)=5-3=2$. En cambio, el signo es opuesto al anterior, porque una disminución de la cota medida hacia arriba equivale a un aumento de la coordenada medida hacia abajo. El módulo es el mismo en ambas descripciones y vale $\sqrt{5^2+2^2}\,\mathrm m=\sqrt{29}\,\mathrm m$, es decir, aproximadamente $5{,}4\,\mathrm m$. Al intercambiar el punto inicial y el final, las dos componentes también cambian de signo para la cámara. Por tanto, el signo de una componente solo tiene sentido si se conoce el sentido del eje sobre el que se mide.
:::

:::esempio{titolo="De las lecturas de los puntos a los incrementos"}
Un carrito pasa por los puntos $A$, $B$ y $C$, en ese orden. La tabla recoge las posiciones leídas en dos reglas, en centímetros (símbolo $\mathrm{cm}$). El *incremento* de una coordenada es su variación, es decir, el valor final menos el inicial.

| Punto | x (cm) | y (cm) |
| --- | ---: | ---: |
| A | 6 | 4 |
| B | 4 | 9 |
| C | 8 | 5 |

La componente vertical del tramo de A a B se obtiene únicamente de la columna de las ordenadas y vale $9-4=5\,\mathrm{cm}$. Para calcular la distancia entre A y B también se necesita la columna de las abscisas.

De A a B el vector es $(4-6;9-4)=(-2;5)\,\mathrm{cm}$ y de B a C es $(8-4;5-9)=(4;-4)\,\mathrm{cm}$. La componente horizontal cambia de signo porque la abscisa primero disminuye de $6$ a $4$ y luego aumenta de $4$ a $8$.

La variación total de A a C se obtiene restando la primera fila de la última, sin usar la lectura intermedia, y vale $(8-6;5-4)=(2;1)\,\mathrm{cm}$. La suma de los dos desplazamientos da el mismo par, porque $(-2+4;5-4)=(2;1)\,\mathrm{cm}$. Al volver de $C$ a $A$ cambian ambos signos, por lo que el desplazamiento es $(-2;-1)\,\mathrm{cm}$.
:::

## Sumas, diferencias y productos por números

::::teorema{#operazioni titolo="Operaciones componente a componente"}
Se consideran los desplazamientos $\vec u=(3;1)\,\mathrm m$ y $\vec v=(-1;3)\,\mathrm m$, realizados uno tras otro a partir del origen. En horizontal se avanza $3\,\mathrm m$ a la derecha y después $1\,\mathrm m$ a la izquierda, por lo que el desplazamiento total en horizontal es $3+(-1)=2\,\mathrm m$. En vertical el desplazamiento es $1+3=4\,\mathrm m$. El punto de llegada es $(2;4)$. El vector que va desde el punto de partida hasta el de llegada es la **suma** de los dos vectores y también se llama **resultante**. En la figura es la flecha $R$.

La regla se cumple para cualquier par de vectores $\vec u=(u_x;u_y)$ y $\vec v=(v_x;v_y)$ expresados en la misma unidad de medida. La suma y la diferencia se calculan componente a componente.
$$
\vec u+\vec v=(u_x+v_x;u_y+v_y),\qquad
\vec u-\vec v=(u_x-v_x;u_y-v_y).
$$

:::dimostrazione
Primero se dibuja $\vec u$. Después se dibuja $\vec v$ con la cola en la punta de $\vec u$. Esta construcción se llama **regla de la punta y la cola**. El desplazamiento horizontal total es el de la primera flecha seguido del de la segunda, por lo que vale $u_x+v_x$. El mismo razonamiento se aplica al eje vertical, por lo que el desplazamiento total en ese eje es $u_y+v_y$.

El vector *opuesto* de $\vec v$ se representa por $-\vec v$ y tiene el mismo módulo, la misma dirección y sentido contrario. Sus componentes son $(-v_x;-v_y)$. Restar $\vec v$ significa sumar $-\vec v$. Como las dos componentes del opuesto tienen el signo cambiado, las sumas se convierten en diferencias y se obtiene $(u_x-v_x;u_y-v_y)$.
:::
::::

::grafico{uguale=1 xmin=-1 xmax=5 ymin=-1 ymax=5 vettori="0,0,3,1,u;3,1,2,4,v;0,0,2,4,R" punti="3,1,pieno;2,4,pieno" nomi="x (m),y (m)" titolo="La suma de (3; 1) y (−1; 3) parte del origen y llega a (2; 4)"}

:::esempio{#differenza-punte titolo="Diferencia entre vectores con la misma cola"}
Se dibujan $\vec u=(3;2)\,\mathrm m$ y $\vec v=(1;4)\,\mathrm m$ con la misma cola, situada en el origen. La punta de $\vec u$ es entonces el punto $(3;2)$ y la punta de $\vec v$ es el punto $(1;4)$. El desplazamiento que va desde la punta de $\vec v$ hasta la punta de $\vec u$ se calcula restando la posición inicial de la final.
$$
(3-1;2-4)\,\mathrm m=(2;-2)\,\mathrm m.
$$
Estas mismas restas definen $\vec u-\vec v$, por lo que esta flecha es la diferencia $\vec u-\vec v$.

El sentido se comprueba sumando la diferencia a $\vec v$. Se obtiene $(1+2;4-2)\,\mathrm m=(3;2)\,\mathrm m$, que es $\vec u$, por lo que la flecha $\vec u-\vec v$ llega a la punta de $\vec u$.
:::

::grafico{uguale=1 xmin=-1 xmax=5 ymin=-1 ymax=5 vettori="0,0,3,2,u;0,0,1,4,v;1,4,3,2,u−v" punti="3,2,pieno;1,4,pieno" nomi="x (m),y (m)" titolo="Con una cola común, la diferencia u − v va de la punta de v a la punta de u"}

:::osservazione{#scalare titolo="Multiplicación por un escalar"}
En este contexto, un *escalar* es un número que se representa por $k$. Multiplicar un vector por $k$ significa multiplicar por $k$ sus dos componentes.
$$
k\vec u=(ku_x;ku_y).
$$
Para $\vec u=(3;-1)\,\mathrm m$ y $k=-2$ se obtiene $-2\vec u=(-2\cdot3;-2\cdot(-1))\,\mathrm m=(-6;2)\,\mathrm m$.

El *valor absoluto* de un número es el número sin su signo y se escribe entre dos barras verticales, como en $\lvert-2\rvert=2$ y $\lvert2\rvert=2$. El módulo de $k\vec u$ es el módulo de $\vec u$ multiplicado por $\lvert k\rvert$.

- Si $k>0$, el vector $k\vec u$ tiene el mismo sentido que $\vec u$.
- Si $k<0$, el vector $k\vec u$ tiene sentido opuesto al de $\vec u$.
- Si $k=0$, se obtiene el vector nulo.

Para $k\neq0$, el vector $k\vec u$ es paralelo a $\vec u$. Por ejemplo, $(4;6)=2\cdot(2;3)$ es paralelo a $(2;3)$. En cambio, el vector $(3;2)$ no es paralelo a $(2;3)$, porque el factor que transforma $2$ en $3$ es $\dfrac32$ y el que transforma $3$ en $2$ es $\dfrac23$.

En el ejemplo, $k=-2$ es negativo y $\lvert-2\rvert=2$. El producto $-2\vec u$ tiene, por tanto, las dos componentes con el signo cambiado, sentido opuesto y el doble de módulo, como muestra la figura.

El escalar $k$ es *adimensional*, es decir, es un número sin unidad de medida. Por eso las componentes de $k\vec u$ conservan la unidad de $\vec u$.
:::

::grafico{uguale=1 xmin=-7 xmax=4 ymin=-2.5 ymax=3.5 vettori="0,0,3,-1,u;0,0,-6,2,−2u" punti="3,-1,pieno;-6,2,pieno" nomi="x (m),y (m)" titolo="El factor −2 invierte el sentido y duplica la longitud de la flecha"}

:::esempio{titolo="Representación de las dos sumas y una diferencia"}
Se toman $\vec u=(4;1)\,\mathrm m$ y $\vec v=(-1;2)\,\mathrm m$. Con la construcción de la punta y la cola, al aplicar primero $\vec u$ y luego $\vec v$ se pasa por el punto $(4;1)$ y se llega a
$$
(4-1;1+2)\,\mathrm m=(3;3)\,\mathrm m.
$$
Al aplicar primero $\vec v$ y luego $\vec u$ se pasa por el punto $(-1;2)$ y se llega a $(-1+4;2+1)\,\mathrm m=(3;3)\,\mathrm m$. Los puntos intermedios dependen del orden y el punto de llegada es el mismo.

Las cuatro flechas de las dos construcciones forman un *paralelogramo*, es decir, un cuadrilátero con los lados opuestos paralelos. Su diagonal, desde el punto de partida común hasta el punto $(3;3)$, es la suma $\vec u+\vec v$.

En cambio, el desplazamiento que va de la punta de $\vec v$ a la punta de $\vec u$ es la diferencia.
$$
\vec u-\vec v=(4-(-1);1-2)\,\mathrm m=(5;-1)\,\mathrm m.
$$
La diagonal de la suma parte de la cola común, por lo que es una flecha distinta de la diferencia.

La comprobación de la diferencia es $\vec v+(\vec u-\vec v)=\vec u$. La abscisa resulta ser $-1+5=4$ y la ordenada $2-1=1$, que son las componentes de $\vec u$.

Si un vector se expresa en centímetros y el otro en metros, se realiza la misma construcción tras expresar ambos en la misma unidad.
:::

::grafico{uguale=1 xmin=-2.2 xmax=5.4 ymin=-1 ymax=5.4 vettori="0,0,4,1,u;0,0,-1,2,v;4,1,3,3,v;-1,2,3,3,u;0,0,3,3" punti="4,1,pieno;-1,2,pieno;3,3,pieno" etichette="1.51,1.20,u+v" nomi="x (m),y (m)" titolo="Los recorridos tienen puntos intermedios distintos y la misma resultante (3; 3)."}

:::esempio{titolo="Compensación de una contribución en la misma unidad"}
Un desplazamiento $\vec u=(0{,}60;-0{,}20)\,\mathrm m$ va seguido de $\vec v=(-20;10)\,\mathrm{cm}$. Los dos pares tienen unidades distintas, por lo que antes de sumarlos se convierte el segundo a metros. Un metro contiene $100$ centímetros, así que se divide por $100$.
$$
-20\,\mathrm{cm}=-\frac{20}{100}\,\mathrm m=-0{,}20\,\mathrm m,\qquad
10\,\mathrm{cm}=\frac{10}{100}\,\mathrm m=0{,}10\,\mathrm m.
$$
Con $\vec v=(-0{,}20;0{,}10)\,\mathrm m$ la suma es
$$
\vec u+\vec v=(0{,}60-0{,}20;-0{,}20+0{,}10)\,\mathrm m=(0{,}40;-0{,}10)\,\mathrm m.
$$
Estas son las coordenadas del punto final respecto a la cola inicial. La componente horizontal sigue siendo positiva porque los $20\,\mathrm{cm}$ hacia la izquierda solo anulan una parte de los $60\,\mathrm{cm}$ recorridos hacia la derecha.

Una tercera flecha que permita volver a la altura inicial sin modificar la abscisa alcanzada tiene componentes $(0;0{,}10)\,\mathrm m$, porque $-0{,}10+0{,}10=0$. Una tercera flecha que permita volver exactamente al punto de partida tiene componentes $(-0{,}40;0{,}10)\,\mathrm m$, porque también debe anular los $0{,}40\,\mathrm m$ horizontales. Las dos condiciones son distintas, por lo que las flechas son distintas, aunque tengan la misma componente vertical.
:::

## Módulos y teorema de Pitágoras

::::teorema{#modulo titolo="Componentes perpendiculares"}
Dos rectas son *perpendiculares* cuando se cortan formando un ángulo recto, como los ejes cartesianos. El módulo de $\vec u$ se representa por $\lVert\vec u\rVert$, que se lee «módulo de u». En los ejercicios también se escribe $\lvert\vec u\rvert$ o solo la letra, por ejemplo $R$ para el módulo de $\vec R$.

En la figura, la fuerza $\vec u=(6;8)\,\mathrm N$ tiene la cola en el origen y la punta en $P=(6;8)$. La flecha forma con sus dos proyecciones un triángulo rectángulo del que es la hipotenusa, con catetos de $6\,\mathrm N$ y $8\,\mathrm N$. Por el teorema de Pitágoras
$$
\lVert\vec u\rVert=\sqrt{6^2+8^2}\,\mathrm N=\sqrt{36+64}\,\mathrm N=\sqrt{100}\,\mathrm N=10\,\mathrm N.
$$

Para cualquier vector $\vec u=(u_x;u_y)$ referido a ejes perpendiculares, el módulo vale
$$
\lVert\vec u\rVert=\sqrt{u_x^2+u_y^2}.
$$

:::dimostrazione
Se dibuja $\vec u$ con la cola en el origen. La flecha, su proyección sobre el eje $x$ y el segmento vertical que baja desde la punta forman un triángulo rectángulo, porque los ejes son perpendiculares. Los catetos miden $\lvert u_x\rvert$ y $\lvert u_y\rvert$. Se usa el valor absoluto porque la longitud es positiva incluso cuando la componente es negativa. La flecha es la hipotenusa.

Por el teorema de Pitágoras, el cuadrado de la hipotenusa es la suma de los cuadrados de los catetos, de modo que $\lVert\vec u\rVert^2=u_x^2+u_y^2$. El cuadrado de un número coincide con el de su valor absoluto, por lo que en la fórmula aparecen directamente las componentes. De los dos números que tienen ese cuadrado se toma la raíz positiva o nula, porque el módulo es una longitud.

Si una de las dos componentes es cero, el triángulo se reduce a un segmento. La fórmula da entonces el valor absoluto de la otra componente. Para $(0;-3)$ se obtiene $\sqrt{0+9}=3$.
:::
::::

::grafico{uguale=1 xmin=-1 xmax=9 ymin=-2 ymax=10 nomi="uₓ (N),uᵧ (N)" vettori="0,0,6,8" etichette="3.17,3.75,u" segmenti="6,0,6,8;0,8,6,8" punti="6,8,pieno,P" titolo="Los catetos de 6 N y 8 N dan un módulo de 10 N"}

:::esempio{#componente-mancante titolo="De la longitud a una componente"}
Un vector tiene módulo $5\,\mathrm m$ y componente horizontal $3\,\mathrm m$. De la relación $5^2=3^2+u_y^2$ se obtiene el cuadrado de la componente vertical restando $3^2$ de ambos miembros de la igualdad.
$$
u_y^2=5^2-3^2=25-9=16\,\mathrm{m^2}.
$$
La raíz cuadrada de $16$ es $4$, por lo que la componente vertical, tomada sin signo, vale $4\,\mathrm m$. Este valor sin signo es su **magnitud**.

Tanto $+4$ como $-4$ tienen por cuadrado $16$, por lo que $u_y=+4\,\mathrm m$ y $u_y=-4\,\mathrm m$ cumplen los datos. Si el enunciado indica que la flecha apunta hacia abajo y el eje $y$ es positivo hacia arriba, se cumple $u_y=-4\,\mathrm m$.

Una componente de magnitud $6\,\mathrm m$ es imposible para un vector de módulo $5\,\mathrm m$, porque $6^2=36$ supera a $5^2=25$ y el cuadrado de la otra componente sería negativo.
:::

:::esempio{titolo="Dos flechas posibles y una medida que permite distinguirlas"}
Un detector indica para $\vec u$ la componente $u_x=-5\,\mathrm m$ y el módulo $13\,\mathrm m$. Del teorema de Pitágoras se obtiene
$$
u_y^2=13^2-5^2=169-25=144\,\mathrm{m^2},
$$
y la raíz cuadrada de $144$ es $12$. Las puntas $(-5;12)$ y $(-5;-12)$ cumplen los datos.

En la figura, la *circunferencia* con centro en el origen y radio $13$ contiene todos los puntos que distan $13$ del origen, es decir, todas las puntas posibles de una flecha de módulo $13\,\mathrm m$. La recta vertical contiene todos los puntos de abscisa $-5$. Las dos puntas obtenidas son los puntos en los que la recta corta a la circunferencia.

Si una segunda fotografía muestra que la punta está más alta que la cola, entonces $u_y=+12\,\mathrm m$. Este dato permite elegir uno de los dos puntos sin modificar el módulo medido.

Con un módulo de $5\,\mathrm m$ y la misma componente horizontal se tendría $u_y^2=25-25=0$. Las dos posibilidades coincidirían en el punto $(-5;0)$ y la flecha sería horizontal. Con un módulo menor que $5\,\mathrm m$ ningún punto cumpliría los datos, porque el valor absoluto de una componente siempre es menor o igual que el módulo. Esta comparación entre la componente y el módulo se realiza antes de calcular la raíz.
:::

::grafico{uguale=1 xmin=-15 xmax=15 ymin=-15 ymax=15 nomi="x (m),y (m)" curve="13*cos(t),13*sin(t),0,6.283185307" vettori="0,0,-5,12,u₁;0,0,-5,-12,u₂" segmenti="-5,-13,-5,13" punti="-5,12,pieno;-5,-12,pieno" titolo="Ambas flechas tienen componente horizontal −5 m y módulo 13 m."}

## Vectores sobre la misma recta

:::teorema{#collineari titolo="Sumas algebraicas y límites de la resultante"}
Dos vectores son **colineales** cuando se sitúan en la misma recta o en rectas paralelas, es decir, cuando tienen la misma dirección. Para sumarlos basta un número con signo para cada uno. Se elige un sentido positivo en la recta, se escribe con el signo $+$ la componente de los vectores que tienen ese sentido y con el signo $-$ la de los vectores de sentido opuesto. La componente de la resultante es la suma de estos números.

A un desplazamiento de $8\,\mathrm m$ hacia la derecha le sigue otro de $3\,\mathrm m$ hacia la izquierda. Al elegir la derecha como sentido positivo, las componentes son $+8\,\mathrm m$ y $-3\,\mathrm m$. La suma tiene componente $8-3=5\,\mathrm m$. El resultado es positivo, por lo que la resultante apunta a la derecha y tiene módulo $5\,\mathrm m$.

La longitud total del recorrido es $8+3=11\,\mathrm m$, porque se recorren ambos tramos, incluido el de sentido opuesto.
:::

:::osservazione{#limiti-modulo titolo="Mínimo y máximo para módulos dados"}
Dos fuerzas tienen módulos $7\,\mathrm N$ y $4\,\mathrm N$ y direcciones cualesquiera. Si están alineadas y tienen el mismo sentido, la resultante tiene módulo $7+4=11\,\mathrm N$. Si están alineadas y tienen sentidos opuestos, la resultante tiene módulo $7-4=3\,\mathrm N$. En las demás posiciones, el módulo de la resultante está comprendido entre $3\,\mathrm N$ y $11\,\mathrm N$.

Para dos flechas de módulos $a$ y $b$, el módulo de la resultante está comprendido entre $\lvert a-b\rvert$ y $a+b$. Se necesita el valor absoluto porque la diferencia $a-b$ es negativa cuando $b$ supera a $a$.

La razón se aprecia en la construcción de la punta y la cola, en la que las dos flechas y la resultante forman los tres lados de un triángulo. En un triángulo, cada lado mide como máximo la suma de los otros dos, porque el segmento rectilíneo es el camino más corto entre dos puntos.

- La resultante es el lado que une directamente la salida y la llegada, por lo que mide como máximo $a+b$. Este es el límite superior.
- A su vez, la flecha de módulo $a$ mide como máximo la suma de las longitudes de la resultante y de la otra flecha, por lo que la resultante mide al menos $a-b$. El mismo razonamiento aplicado a la flecha de módulo $b$ da como mínimo $b-a$. Este es el límite inferior.
:::

:::esempio{titolo="Comprobación de dos posibles medidas sin conocer el ángulo"}
Dos fuerzas aplicadas en el mismo punto tienen módulos $10\,\mathrm N$ y $6\,\mathrm N$. Si tienen el mismo sentido, la resultante tiene módulo $10+6=16\,\mathrm N$. Si tienen sentidos opuestos, su módulo es $10-6=4\,\mathrm N$. Así, sea cual sea el ángulo entre las fuerzas, el módulo de la resultante está comprendido entre $4\,\mathrm N$ y $16\,\mathrm N$.

Una medida de $17\,\mathrm N$ es imposible con estos datos porque supera la suma de los módulos. Una medida de $3\,\mathrm N$ también es imposible porque es menor que $4\,\mathrm N$. Una flecha de módulo $6$ dirigida en sentido opuesto a otra de módulo $10$ anula como máximo $6$ de esta última y quedan $4$.

Si las fuerzas son perpendiculares, el módulo se calcula con el teorema de Pitágoras,
$$
\sqrt{10^2+6^2}\,\mathrm N=\sqrt{136}\,\mathrm N=\sqrt{4\cdot34}\,\mathrm N=2\sqrt{34}\,\mathrm N,
$$
es decir, aproximadamente $11{,}7\,\mathrm N$. También se cumple el recíproco. Si la medida da $R^2=10^2+6^2$, las dos fuerzas son perpendiculares. Es el recíproco del teorema de Pitágoras, según el cual un triángulo que cumple $c^2=a^2+b^2$ tiene un ángulo recto entre los lados $a$ y $b$.

Los ejes dividen el plano en cuatro regiones llamadas *cuadrantes*. El primero contiene los puntos con las dos coordenadas positivas y los demás se numeran en sentido antihorario. Para determinar hacia qué cuadrante apunta la resultante se necesitan las direcciones y los sentidos de las dos fuerzas. El módulo por sí solo no indica cuál de las componentes es mayor. En cambio, para vectores sobre la misma recta, el signo asignado a cada flecha contiene toda la información sobre el sentido.
:::

## El vector equilibrante

:::definizione{#equilibrante titolo="Anulación de una resultante"}
Un punto está en *equilibrio* cuando la suma de las fuerzas que se aplican sobre él es el vector nulo. El **equilibrante** de una resultante $\vec R$ es el vector que, sumado a $\vec R$, da el vector nulo. Por tanto, es el vector opuesto $-\vec R$.

La suma es nula cuando lo es en cada eje, por lo que cada componente del equilibrante es la opuesta de la componente correspondiente de $\vec R$. Si $\vec R=(-4;2)\,\mathrm N$, el equilibrante es $\vec E=(4;-2)\,\mathrm N$. En efecto,
$$
\vec R+\vec E=(-4+4;2-2)\,\mathrm N=(0;0)\,\mathrm N.
$$
Las dos flechas tienen el mismo módulo y sentidos opuestos, como muestra la figura.

Esta comprobación se refiere solo a la suma de los vectores. Para un *cuerpo extenso*, es decir, un objeto cuyas dimensiones importan, como una barra o una puerta, en el estudio del equilibrio también intervienen los puntos de aplicación de las fuerzas.
:::

::grafico{uguale=1 xmin=-5.4 xmax=5.4 ymin=-3.6 ymax=3.6 vettori="0,0,-4,2,R;0,0,4,-2,E" nomi="x (N),y (N)" titolo="R y E tienen componentes opuestas en ambos ejes"}

:::esempio{titolo="Más de dos contribuciones"}
Se dan las fuerzas $\vec a=(5;-2)\,\mathrm N$ y $\vec b=(-3;4)\,\mathrm N$. Primero se calcula la resultante.
$$
\vec R=\vec a+\vec b=(5-3;-2+4)\,\mathrm N=(2;2)\,\mathrm N.
$$
La fuerza que la anula es la equilibrante $\vec c=-\vec R=(-2;-2)\,\mathrm N$.

La comprobación se realiza sumando las tres fuerzas por separado en cada eje. La suma horizontal es $5-3-2=0$ y la vertical es $-2+4-2=0$. Las dos comprobaciones se hacen por separado porque las sumas sobre los dos ejes son independientes. Con $\vec c=(-2;0)\,\mathrm N$, por ejemplo, la suma horizontal valdría cero y la vertical $-2+4=2\,\mathrm N$.
:::

:::esempio{titolo="Dos restricciones orientadas a lo largo de ejes distintos"}
Una fuerza $\vec R=(8;-6)\,\mathrm N$ tira de una anilla. A la misma anilla se atan dos cuerdas. Una cuerda solo ejerce fuerza al tirar en su propia dirección. La primera cuerda tira hacia la izquierda y la segunda hacia arriba. Esta limitación de la dirección y el sentido es la *restricción* de cada cuerda.

La *tensión* de una cuerda es el módulo de la fuerza con la que tira. Las tensiones se representan por $T_1$ y $T_2$ y son números positivos o nulos, lo que se escribe $T_1\geq0$ y $T_2\geq0$. La primera cuerda ejerce la fuerza $(-T_1;0)$ y la segunda la fuerza $(0;T_2)$. La anilla está en equilibrio cuando la suma de las tres fuerzas es nula en ambos ejes. Con las fuerzas expresadas en newtons, se cumplen simultáneamente las dos condiciones siguientes.
$$
\begin{cases}
8-T_1=0\\
-6+T_2=0
\end{cases}
$$
De la primera se obtiene $T_1=8\,\mathrm N$ y de la segunda $T_2=6\,\mathrm N$. Las dos cuerdas ejercen juntas la fuerza $(-8;6)\,\mathrm N$, que es la equilibrante de $\vec R$. Su módulo es
$$
\sqrt{(-8)^2+6^2}\,\mathrm N=\sqrt{64+36}\,\mathrm N=\sqrt{100}\,\mathrm N=10\,\mathrm N.
$$
Se obtiene el mismo efecto con una sola cuerda sometida a una tensión de $10\,\mathrm N$ en la dirección y el sentido de la equilibrante, que en la figura es la flecha $E$.

Si las dos cuerdas solo tirasen en horizontal, la componente vertical $-6\,\mathrm N$ quedaría sin anular para cualquier valor de las tensiones. Por ello, antes del cálculo se examinan las componentes que aporta cada cuerda. Cuando el cálculo da una tensión negativa para una cuerda que solo tira en el sentido asignado, esas cuerdas no mantienen el equilibrio.
:::

::grafico{uguale=1 xmin=-11 xmax=10.3 ymin=-8.4 ymax=8.2 nomi="Fₓ (N),Fᵧ (N)" vettori="0,0,8,-6,R;0,0,-8,0,T₁;0,0,0,6,T₂;0,0,-8,6,E" segmenti="-8,0,-8,6;-8,6,0,6" titolo="Las dos cuerdas aportan −8 N en el eje x y 6 N en el eje y. La diagonal E es la equilibrante."}
