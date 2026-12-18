---
titolo: "Vectores y fuerzas elementales"
sommario: "Magnitudes escalares y vectoriales, suma y componentes de vectores, medida de fuerzas, peso y fuerza elástica."
---

## Magnitudes escalares y vectoriales

:::definizione{#scalari-e-vettori titolo="Escalares y vectores"}
Un valor y su unidad bastan para describir la masa de un objeto, por ejemplo $2\,\mathrm{kg}$. Para describir un desplazamiento, también hay que especificar su dirección y su sentido a lo largo de esa dirección. Desplazarse $3\,\mathrm{m}$ hacia el este conduce a una posición distinta de la que se alcanza desplazándose $3\,\mathrm{m}$ hacia el oeste.

Una magnitud **escalar** se describe mediante un número y su unidad de medida. La masa, la duración y la temperatura son escalares. Una magnitud **vectorial** se describe mediante un módulo, una dirección y un sentido, y obedece las reglas de la suma de vectores. El desplazamiento y la fuerza son magnitudes vectoriales.

Esta distinción determina qué información se necesita para describir una situación. Decir que una cuerda ejerce una fuerza de $10\,\mathrm{N}$ especifica el módulo de la fuerza. Para completar la descripción, hay que indicar cómo está orientada la cuerda y hacia qué lado tira.
:::

:::definizione{#modulo-direzione-verso titolo="Módulo, dirección y sentido"}
Una flecha representa un **vector**. La recta sobre la que se encuentra la flecha da su dirección, y la punta de la flecha indica su sentido. El **módulo** es el valor no negativo de la magnitud, expresado con su unidad.

El símbolo $\vec{A}$ denota el vector, y $A$ denota su módulo. Una flecha horizontal que apunta hacia la derecha y otra que apunta hacia la izquierda tienen la misma dirección y sentidos opuestos. Una flecha vertical tiene una dirección distinta.

Para dibujar el vector, se elige una escala. Si $1\,\mathrm{cm}$ representa $2\,\mathrm{N}$, una fuerza de $6\,\mathrm{N}$ se dibuja como una flecha de $3\,\mathrm{cm}$ de longitud. Por tanto, la longitud en el papel representa una fuerza, y la fuerza misma se mide en newtons.

::grafico{vettori="0,1,3,1,A;3,-1,0,-1,B" assi=0 uguale=1 xmin=-1 xmax=5 ymin=-2 ymax=3 titolo="Dos vectores horizontales del mismo módulo que apuntan en sentidos opuestos."}
:::

## Vectores sobre una recta

:::definizione{#componente-su-un-asse titolo="Componente sobre un eje"}
Para trabajar con vectores paralelos, se elige un eje, es decir, una recta con un origen y un sentido positivo. La **componente** $A_x$ es el número con signo que describe el vector a lo largo de ese eje y tiene la misma unidad que el vector.

Si el sentido positivo es hacia la derecha, un vector de módulo $5\,\mathrm{m}$ que apunta hacia la derecha tiene $A_x=+5\,\mathrm{m}$. Un vector de módulo $5\,\mathrm{m}$ que apunta hacia la izquierda tiene $A_x=-5\,\mathrm{m}$. El módulo es $5\,\mathrm{m}$ en ambos casos. El signo de la componente indica hacia qué lado apunta el vector.

El **vector opuesto** de $\vec{A}$, denotado por $-\vec{A}$, tiene el mismo módulo y la misma dirección, y sentido contrario. Si $A_x=-5\,\mathrm{m}$, la componente del vector opuesto es $+5\,\mathrm{m}$.
:::

:::teorema{#somma-collineare titolo="Suma de vectores colineales"}
Dos vectores son **colineales** cuando ambos son paralelos a la misma recta. Si se elige un eje paralelo a ellos, la componente de su suma es igual a la suma de sus componentes con signo:
$$
R_x=A_x+B_x.
$$
El símbolo $\vec{R}$ denota el vector suma. Su módulo es $R=|R_x|$, donde el valor absoluto elimina un eventual signo negativo. El signo de $R_x$ indica hacia qué lado apunta el vector.

Dos desplazamientos de $4\,\mathrm{m}$ y $3\,\mathrm{m}$, ambos hacia la derecha, dan $R_x=4+3=7\,\mathrm{m}$. Si el segundo desplazamiento es hacia la izquierda, el resultado es $R_x=4-3=1\,\mathrm{m}$. En el segundo caso, el punto final está $1\,\mathrm{m}$ a la derecha del punto de partida.
:::

:::attenzione{titolo="Módulo y componente"}
El módulo de un vector es no negativo. Para dos fuerzas de $2\,\mathrm{N}$ hacia la derecha y $7\,\mathrm{N}$ hacia la izquierda, si se toma como sentido positivo del eje el sentido hacia la derecha, se obtiene
$$
R_x=2\,\mathrm{N}-7\,\mathrm{N}=-5\,\mathrm{N}.
$$
Por tanto, la resultante tiene módulo $5\,\mathrm{N}$ y apunta hacia la izquierda. El valor $-5\,\mathrm{N}$ es su componente, mientras que su módulo es positivo.
:::

## Suma de vectores en el plano

:::definizione{#somma-punta-coda titolo="Regla de punta a cola"}
Dos desplazamientos sucesivos pueden tener direcciones distintas. Para obtener el desplazamiento total, se dibuja el segundo vector a partir de la punta del primero. El **vector suma** es la flecha que va desde la cola del primer vector hasta la punta del segundo.

Esta construcción se llama **regla de punta a cola**. Trasladar un vector para construir la suma conserva su módulo, su dirección y su sentido. La misma regla permite sumar tres o más vectores colocándolos uno a continuación del otro.

Un recorrido de $3\,\mathrm{m}$ hacia el este y luego $4\,\mathrm{m}$ hacia el norte termina al noreste del punto de partida. La distancia recorrida es $7\,\mathrm{m}$, mientras que la longitud de la flecha que va del inicio al final es $5\,\mathrm{m}$. Las dos magnitudes describen aspectos distintos del recorrido.

::grafico{vettori="0,0,3,0,A;3,0,3,4,B;0,0,3,4,R" uguale=1 xmin=-1 xmax=5 ymin=-1 ymax=6 nomi="est,nord" titolo="Suma de un desplazamiento de $3\,\mathrm{m}$ hacia el este y un desplazamiento de $4\,\mathrm{m}$ hacia el norte. Cada unidad de los ejes representa $1\,\mathrm{m}$."}
:::

::::teorema{#somma-perpendicolare titolo="Suma de vectores perpendiculares"}
Si dos vectores son perpendiculares, es decir, si forman un ángulo recto, el módulo de su suma viene dado por
$$
R=\sqrt{A^2+B^2}.
$$
La raíz cuadrada principal de un número no negativo es el número no negativo que, multiplicado por sí mismo, da el número de partida. Por ejemplo, $\sqrt{25}=5$ porque $5\cdot5=25$.

Esta relación da el módulo de la suma a partir de los módulos de los dos vectores perpendiculares. Para $A=6\,\mathrm{m}$ y $B=8\,\mathrm{m}$, da $R=10\,\mathrm{m}$.

:::dimostrazione
Se aplica el teorema de Pitágoras al triángulo formado con la regla de punta a cola. Los dos vectores perpendiculares son los catetos, y el vector suma es la hipotenusa. Por tanto
$$
R^2=A^2+B^2.
$$
Puesto que el módulo es no negativo, al tomar la raíz cuadrada se obtiene la relación enunciada.
:::
::::

## Las componentes de un vector

:::definizione{#componenti-nel-piano titolo="Componentes cartesianas"}
En el plano, se eligen dos ejes perpendiculares, $x$ e $y$. La flecha que representa un vector se puede construir sumando una flecha paralela al eje $x$ y una flecha paralela al eje $y$. Sus respectivas componentes con signo se denotan por $A_x$ y $A_y$.

Si $\vec{A}$ va desde el origen hasta el punto de coordenadas $(3\,\mathrm{m},4\,\mathrm{m})$, sus componentes son $A_x=3\,\mathrm{m}$ y $A_y=4\,\mathrm{m}$. Por el teorema de Pitágoras, su módulo es $5\,\mathrm{m}$. Si el extremo tiene coordenada horizontal negativa, $A_x$ también es negativa.

Las componentes describen hacia dónde apunta el vector sin necesidad de medir un ángulo. Por ejemplo, $A_x=-3\,\mathrm{m}$ y $A_y=4\,\mathrm{m}$ indican una flecha que apunta hacia arriba y hacia la izquierda.

::grafico{vettori="0,0,-3,4,A;0,0,-3,0,Ax;0,0,0,4,Ay" segmenti="-3,0,-3,4;0,4,-3,4" uguale=1 xmin=-5 xmax=2 ymin=-1 ymax=6 titolo="Un vector de componentes $A_x=-3\,\mathrm{m}$ y $A_y=4\,\mathrm{m}$. Las proyecciones muestran las dos componentes."}
:::

:::teorema{#somma-per-componenti titolo="Suma de vectores mediante componentes"}
Para sumar dos vectores en el plano, se suman por separado sus componentes a lo largo de cada eje:
$$
R_x=A_x+B_x,
\qquad
R_y=A_y+B_y.
$$
Por tanto, el módulo de la suma es
$$
R=\sqrt{R_x^2+R_y^2}.
$$
Los pares de componentes $(2,1)$ y $(1,3)$, en metros, dan $(3,4)$, por lo que el módulo de la suma es $5\,\mathrm{m}$. Cada suma reúne componentes a lo largo del mismo eje y de la misma magnitud física.
:::

## Las fuerzas y su medida

:::definizione{#forza titolo="Fuerza"}
Una **fuerza** describe una interacción entre cuerpos que puede modificar su movimiento o deformarlos. Una mano ejerce una fuerza sobre un muelle cuando lo estira. La Tierra ejerce una fuerza sobre un objeto incluso sin tocarlo.

La fuerza es una magnitud vectorial. Su unidad en el Sistema Internacional de Unidades es el newton, de símbolo $\mathrm{N}$. Para describir una fuerza, se especifican su módulo, su dirección, su sentido y el cuerpo sobre el que actúa. Cuando las dimensiones del cuerpo importan, se especifica también el punto de aplicación. Un empuje cerca de la bisagra de una puerta tiene un efecto distinto sobre la rotación de la puerta que el mismo empuje aplicado en la manilla.

En el modelo de **partícula puntual**, las dimensiones del cuerpo se desprecian en el problema estudiado. Las fuerzas sobre la partícula se suman como vectores, y su suma se llama **resultante**. Dos fuerzas que actúan en el mismo punto, una de $8\,\mathrm{N}$ hacia la derecha y otra de $3\,\mathrm{N}$ hacia la izquierda, tienen una resultante de $5\,\mathrm{N}$ hacia la derecha.
:::

:::definizione{#dinamometro titolo="Dinamómetro"}
Un **dinamómetro** es un instrumento que mide el módulo de una fuerza. Un dinamómetro de muelle relaciona la deformación de un muelle con una escala graduada en newtons. El instrumento se calibra comparando sus lecturas con fuerzas conocidas.

Si entre $2\,\mathrm{N}$ y $3\,\mathrm{N}$ hay cinco intervalos iguales, cada intervalo representa $0{,}2\,\mathrm{N}$. Por tanto, una aguja situada en la segunda marca después de $2\,\mathrm{N}$ indica $2{,}4\,\mathrm{N}$. La lectura sigue siendo una medida con incertidumbre, como se explica en el capítulo sobre las medidas.

La escala tiene un alcance, el valor máximo que puede medir. Un dinamómetro de muelle con un alcance de $5\,\mathrm{N}$ da lecturas dentro de ese intervalo. Una fuerza mayor requiere un instrumento de mayor alcance.
:::

## Masa y peso

:::definizione{#massa-e-peso titolo="Masa y peso"}
La **masa** $m$ es una propiedad de un cuerpo y se mide en kilogramos. El **peso** $\vec{P}$ es la fuerza gravitatoria que la Tierra ejerce sobre el cuerpo. Cerca de la superficie terrestre, actúa verticalmente hacia abajo.

El módulo del peso viene dado por
$$
P=mg,
$$
donde $g$ es la aceleración de la gravedad local. Cerca de la superficie terrestre se utiliza $g=9{,}81\,\mathrm{m/s^2}$, equivalente a $9{,}81\,\mathrm{N/kg}$ en el cálculo del peso. El significado de la aceleración se explica en el capítulo sobre la aceleración y la caída libre.

Para una masa de $2\,\mathrm{kg}$, se obtiene $P=19{,}62\,\mathrm{N}$. La relación también da la masa a partir de un peso conocido, dividiendo por $g$. Para la misma masa, un valor distinto de $g$ en otro lugar da un peso distinto.
:::

:::esempio{titolo="La misma masa en dos lugares"}
Un cuerpo tiene una masa de $5\,\mathrm{kg}$. En un lugar donde $g=10\,\mathrm{N/kg}$, su peso es $50\,\mathrm{N}$. En otro lugar, donde $g=2\,\mathrm{N/kg}$, su peso es $10\,\mathrm{N}$. Su masa sigue siendo $5\,\mathrm{kg}$. La fuerza gravitatoria sobre el cuerpo cambia porque cambia el valor de $g$.
:::

## Fuerza elástica

:::definizione{#allungamento titolo="Alargamiento de un muelle"}
La **longitud natural** $\ell_0$ es la longitud del muelle sin deformar. Si su longitud pasa a ser $\ell$, su alargamiento es
$$
\Delta\ell=\ell-\ell_0.
$$
El símbolo $\Delta$, que se lee delta, denota una variación. Un muelle con una longitud natural de $12\,\mathrm{cm}$ que se estira hasta $15\,\mathrm{cm}$ tiene un alargamiento de $3\,\mathrm{cm}$, es decir, $0{,}03\,\mathrm{m}$. La longitud final y el alargamiento son dos medidas distintas.
:::

:::teorema{#legge-di-hooke titolo="Ley de Hooke"}
Para un muelle que cumple la **ley de Hooke**, dentro del intervalo en el que la deformación es elástica y proporcional a la fuerza, el módulo de la fuerza elástica es
$$
F_e=k\,\Delta\ell
$$
cuando el muelle está estirado. La **constante elástica** $k$ es positiva y se mide en $\mathrm{N/m}$. La fuerza que ejerce el muelle tiende a restablecer su longitud natural. Por tanto, si el extremo libre de un muelle fijado por la izquierda se desplaza hacia la derecha, estirando el muelle, la fuerza elástica sobre ese extremo apunta hacia la izquierda.

La ley se basa en experimentos y es válida dentro del intervalo descrito. Para $k=100\,\mathrm{N/m}$ y $\Delta\ell=0{,}02\,\mathrm{m}$, el módulo es $2\,\mathrm{N}$. Si el alargamiento se duplica hasta $0{,}04\,\mathrm{m}$, la fuerza aumenta hasta $4\,\mathrm{N}$, siempre que la ley siga siendo válida.

::grafico{f="0.1*x" xmin=0 xmax=60 ymin=0 ymax=7 nomi="Δℓ,F" legenda=0 titolo="Un muelle con $k=100\,\mathrm{N/m}$. El alargamiento está en milímetros y la fuerza en newtons. A un alargamiento de $20\,\mathrm{mm}$ le corresponde una fuerza de $2\,\mathrm{N}$."}
:::

:::osservazione{#formule-inverse-hooke titolo="Constante elástica y alargamiento"}
La misma ley permite hallar una magnitud distinta de la fuerza. Al dividir ambos miembros por $k$ se obtiene
$$
\Delta\ell=\frac{F_e}{k}.
$$
Si se conoce un alargamiento positivo, al dividir por él se obtiene
$$
k=\frac{F_e}{\Delta\ell}.
$$
Una fuerza elástica de módulo $3\,\mathrm{N}$ con un alargamiento de $0{,}015\,\mathrm{m}$ corresponde a $k=200\,\mathrm{N/m}$. Para el mismo alargamiento, un muelle con una constante elástica mayor ejerce una fuerza mayor. Esta comparación es válida cuando ambos muelles se encuentran dentro del intervalo en el que se cumple la ley.
:::
