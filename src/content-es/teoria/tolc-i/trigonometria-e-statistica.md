---
titolo: "Trigonometría, estadística y recuento"
sommario: "Ángulos y triángulos, identidades y ecuaciones trigonométricas, frecuencias y medidas estadísticas, recuento con y sin tener en cuenta el orden."
---

## Ángulos, radianes y circunferencia

:::definizione{#radianti titolo="Medida de un ángulo en radianes"}
El **radian** es una unidad para medir ángulos, como el grado. Un **ángulo central** tiene su vértice en el centro de un círculo y sus lados cortan un arco del círculo. La medida del ángulo en radianes es la longitud del arco dividida por el radio. En un círculo de radio $5\,\mathrm{cm}$, un ángulo que corta un arco de $10\,\mathrm{cm}$ largos mide $\dfrac{10}{5}=2$ radianes.

Si el arco tiene una longitud $s$ y el radio es $r>0$, la medida del ángulo, denotada por la letra griega $\theta$ (theta), es $\theta=\dfrac sr$, con ambas longitudes en la misma unidad.

El número $\pi$ (pi, aproximadamente $3{,}14$) es la relación de la longitud de un círculo a su diámetro, y, por tanto, un círculo de radio $r$ tiene longitud $2\pi r$. Un giro completo corta todo el círculo, por tanto, mide $\dfrac{2\pi r}{r}=2\pi$ radianes. Un ángulo recto es la mitad de un giro y mide $\pi$ radianes.

Un ángulo recto también mide $180^\circ$, y, por tanto, $180^\circ=\pi$ radianes. Una medida en grados se convierte en radianes multiplicándola por $\dfrac{\pi}{180}$, y una medida en radianes se convierte en grados multiplicándola por $\dfrac{180}{\pi}$:
$$
150^\circ=150\cdot\frac{\pi}{180}=\frac{5\pi}{6}\ \text{radianes},\qquad \frac\pi3\ \text{radianes}=\frac\pi3\cdot\frac{180^\circ}{\pi}=60^\circ.
$$
Por tanto, un radián corresponde a $\dfrac{180^\circ}{\pi}$, aproximadamente $57{,}3^\circ$. Los radianes y los grados son unidades diferentes para la misma apertura.
:::

:::esempio{titolo="Longitud de arco y rotación"}
Multiplicando ambos lados de $\theta=\dfrac sr$ por $r$ da la longitud del arco, $s=r\theta$. En una circunferencia de radio $6\,\mathrm{cm}$, el arco que abarca un ángulo de $\dfrac{2\pi}{3}$ radianes tiene una longitud de
$$
s=6\cdot\frac{2\pi}{3}=4\pi\,\mathrm{cm}\approx12{,}6\,\mathrm{cm}.
$$
El símbolo $\approx$ se lee "aproximadamente igual a".

Un **sector** es la parte de un disco delimitada por dos radios y el arco. Un ángulo $\theta$, con $0\le\theta\le2\pi$, es la fracción $\dfrac{\theta}{2\pi}$ de un giro completo, y, por tanto, el sector ocupa la misma fracción del área $\pi r^2$ del disco: $\mathcal A=\dfrac{\theta}{2\pi}\cdot\pi r^2=\dfrac12r^2\theta$. Con los datos anteriores, $\mathcal A=\dfrac12\cdot36\cdot\dfrac{2\pi}{3}=12\pi\,\mathrm{cm^2}$. El área tiene unidades cuadradas, a diferencia de la longitud del arco.

Un **ángulo dirigido** es positivo si la rotación es en sentido antihorario y negativo si es en sentido horario. Dos ángulos que difieren en un número entero de vueltas, es decir, en un múltiplo de $2\pi$, conducen a la misma posición final. Este es el caso de $-\dfrac{5\pi}{4}$ y $\dfrac{3\pi}{4}$, porque $-\dfrac{5\pi}{4}+2\pi=\dfrac{3\pi}{4}$. La rotación realizada es diferente: en sentido horario en el primer caso, en el sentido contrario al de las agujas del reloj en el segundo.
:::

:::attenzione
Las fórmulas $s=r\theta$ y $\mathcal A=\dfrac12r^2\theta$ se mantienen con el ángulo medido en radianes. En el ejemplo, el ángulo de $\dfrac{2\pi}{3}$ radianes es $120^\circ$. Usando el número $120$ daría $6\cdot120=720\,\mathrm{cm}$, mientras que el círculo entero tiene la longitud $12\pi\approx37{,}7\,\mathrm{cm}$.
:::

:::definizione{#circonferenza-goniometrica titolo="Coordenadas en la circunferencia unidad"}
La **circunferencia unidad** tiene su centro en el origen $O$ de los ejes de coordenadas y radio $1$. Se coloca un ángulo $\theta$ en él a partir del radio que termina en el punto $(1,0)$, en el semieje horizontal positivo. El radio gira a través de $\theta$ aproximadamente $O$, en sentido antihorario si $\theta$ es positivo y en sentido horario si es negativo, y termina en un punto $P$ del círculo. El **coseno** de $\theta$, escrito $\cos\theta$, es la coordenada horizontal de $P$. El **seno** de $\theta$, escrito $\sin\theta$, es la coordenada vertical de $P$. En los símbolos, $P=(\cos\theta,\sin\theta)$.

En la figura, el ángulo es $60^\circ$ y los segmentos dibujados desde $P$ hasta los dos ejes alcanzan la coordenada horizontal $0{,}5$ y la coordenada vertical $0{,}87$, aproximadamente, y, por tanto, $\cos60^\circ=0{,}5$ y $\sin60^\circ\approx0{,}87$. El seno y el coseno siempre se encuentran entre $-1$ y $1$, porque $P$ está a una distancia $1$ del origen.

Para un ángulo agudo, el radio $OP$ y el segmento vertical desde $P$ hasta el eje horizontal forman un triángulo rectángulo con ese eje. La hipotenusa, es decir, el lado opuesto al ángulo recto, es el radio y tiene una longitud $1$. Los otros dos lados son los catetos. El horizontal mide $\cos\theta$ y el vertical, opuesto al ángulo $\theta$, mide $\sin\theta$. La definición en el círculo se aplica a cada ángulo, incluyendo ángulos mayores que $90^\circ$ y ángulos negativos.

::grafico{curve="cos(t),sin(t),0,6.2831853072" legenda=0 uguale=1 xmin=-1.5 xmax=1.5 ymin=-1.5 ymax=1.5 punti="0.5,0.8660254038,pieno,P" segmenti="0,0,0.5,0.8660254038;0.5,0,0.5,0.8660254038;0,0.8660254038,0.5,0.8660254038" titolo="Las proyecciones del punto P dan el coseno y el seno del ángulo."}
:::

## Valores notables, signos y simetrías

:::teorema{#valori-notevoli titolo="Valores de las razones trigonométricas de ángulos notables"}
Para los ángulos $30^\circ$, $45^\circ$ y $60^\circ$, seno y coseno tienen valores exactos, obtenidos a partir de dos triángulos rectángulos. Los valores en $0$ y en $\dfrac\pi2$ se leen en el círculo unitario, en los puntos $(1,0)$ y $(0,1)$. La última columna da la **tangente**, es decir, la relación de seno a coseno; en $\dfrac\pi2$ el coseno es $0$ y la relación es indefinida.

| Ángulo | Seno | Coseno | Tangente |
| --- | --- | --- | --- |
| $0$ | $0$ | $1$ | $0$ |
| $\dfrac\pi6=30^\circ$ | $\dfrac12$ | $\dfrac{\sqrt3}{2}$ | $\dfrac{\sqrt3}{3}$ |
| $\dfrac\pi4=45^\circ$ | $\dfrac{\sqrt2}{2}$ | $\dfrac{\sqrt2}{2}$ | $1$ |
| $\dfrac\pi3=60^\circ$ | $\dfrac{\sqrt3}{2}$ | $\dfrac12$ | $\sqrt3$ |
| $\dfrac\pi2=90^\circ$ | $1$ | $0$ | no definida |

*El ángulo $45^\circ$.* Un triángulo rectángulo isósceles, es decir, con los dos catetos iguales, tiene dos ángulos de $45^\circ$. Si los catetos tienen longitud $1$, por el teorema de Pitágoras (el cuadrado de la hipotenusa es la suma de los cuadrados de los catetos) la hipotenusa tiene longitud $\sqrt{1^2+1^2}=\sqrt2$. Dividir los lados por $\sqrt2$ da un triángulo con los mismos ángulos e hipotenusa $1$, como el del círculo unitario. Sus catetos tienen una longitud $\dfrac1{\sqrt2}$, es decir, $\dfrac{\sqrt2}{2}\approx0{,}71$ después de multiplicar el numerador y el denominador por $\sqrt2$. Por tanto, $\sin45^\circ=\cos45^\circ=\dfrac{\sqrt2}{2}$.

*Los ángulos $30^\circ$ y $60^\circ$.* Un triángulo equilátero tiene tres ángulos de $60^\circ$. Su altura divide un ángulo y el lado opuesto, y, por tanto, forma dos triángulos rectángulos con ángulos agudos de $30^\circ$ y $60^\circ$. Si el lado mide $2$, la hipotenusa mide $2$, un cateto es la mitad de un lado y mide $1$ y el otro es la altura y mide $\sqrt{2^2-1^2}=\sqrt3$. Dividiendo los lados por $2$, la hipotenusa se convierte en $1$ y los catetos se convierten en $\dfrac12$ y $\dfrac{\sqrt3}{2}\approx0{,}87$. El cateto corto es el opuesto al ángulo $30^\circ$, por lo que $\sin30^\circ=\dfrac12$ y $\cos30^\circ=\dfrac{\sqrt3}{2}$. Para el ángulo $60^\circ$, los dos valores se intercambian.
:::

:::definizione{#tangente titolo="Tangente y cuadrantes"}
La **tangente** de un ángulo $\theta$ es la relación de su seno a su coseno, $\tan\theta=\dfrac{\sin\theta}{\cos\theta}$. Dividir por $\dfrac12$ es lo mismo que multiplicar por $2$, y, por tanto, $\tan60^\circ=\dfrac{\sqrt3}{2}\cdot2=\sqrt3\approx1{,}73$. De igual manera, $\tan30^\circ=\dfrac12\cdot\dfrac2{\sqrt3}=\dfrac1{\sqrt3}=\dfrac{\sqrt3}{3}$.

La relación existe cuando $\cos\theta\ne0$. El coseno es $0$ cuando $P$ se encuentra en el eje vertical, es decir, para $\theta=\dfrac\pi2+k\pi$ con $k\in\mathbb Z$. La notación $k\in\mathbb Z$ se lee "$k$ pertenece al conjunto de enteros": $k$ toma los valores $0,1,-1,2,-2$ y así sucesivamente.

Los ejes dividen el plano en cuatro **cuadrantes**, numerados en sentido antihorario, comenzando desde uno donde ambas coordenadas son positivas. El coseno tiene el signo de la coordenada horizontal de $P$ y el seno de la coordenada vertical. La tangente es positiva donde los dos signos son iguales.

| Cuadrante | Coseno | Seno | Tangente |
| --- | --- | --- | --- |
| primero ($0^\circ$-$90^\circ$) | $+$ | $+$ | $+$ |
| segundo ($90^\circ$-$180^\circ$) | $-$ | $+$ | $-$ |
| tercero ($180^\circ$-$270^\circ$) | $-$ | $-$ | $+$ |
| cuarto ($270^\circ$-$360^\circ$) | $+$ | $-$ | $-$ |

El **ángulo de referencia** de un ángulo es el ángulo agudo entre el radio $OP$ y el eje horizontal. El seno y el coseno de un ángulo tienen el valor absoluto (el número sin su signo) de los del ángulo de referencia y el signo dado por el cuadrante. El ángulo $\dfrac{5\pi}{6}=150^\circ$ se encuentra en el segundo cuadrante y tiene un ángulo de referencia $180^\circ-150^\circ=30^\circ$, y, por tanto, $\sin\dfrac{5\pi}{6}=\dfrac12$ y $\cos\dfrac{5\pi}{6}=-\dfrac{\sqrt3}{2}$.
:::

:::teorema{#simmetrie titolo="Ángulos relacionados"}
Los **ángulos relacionados** de un ángulo $x$ incluyen $-x$, $\pi-x$ y $\dfrac\pi2-x$. Sus puntos en el círculo unitario son simétricos al punto de $x$, y, por tanto, sus senos y cosenos se obtienen de los de $x$. Cada igualdad es una **identidad**, es decir, se mantiene por cada $x$, y se comprueba aquí con $x=\dfrac\pi6$.

- Ángulos opuestos, $x$ y $-x$. Los dos puntos tienen la misma coordenada horizontal y las coordenadas verticales opuestas, por tanto $\cos(-x)=\cos x$ y $\sin(-x)=-\sin x$. Comprobación: $\sin\left(-\dfrac\pi6\right)=-\dfrac12$.
- Ángulos suplementarios, $x$ y $\pi-x$ (suma $\pi$). Los dos puntos tienen la misma coordenada vertical ycoordenadas horizontales opuestas, por tanto $\sin(\pi-x)=\sin x$ y $\cos(\pi-x)=-\cos x$. Comprobación: $\cos\dfrac{5\pi}{6}=-\dfrac{\sqrt3}{2}=-\cos\dfrac\pi6$.
- Ángulos complementarios, $x$ y $\dfrac\pi2-x$ (suma $\dfrac\pi2$). En los dos puntos se intercambian las coordenadas, por tanto $\sin x=\cos\left(\dfrac\pi2-x\right)$. Comprobación: $\sin\dfrac\pi6=\dfrac12=\cos\dfrac\pi3$.

Con estas identidades, un ángulo se reduce a un ángulo especial: $\cos\dfrac{2\pi}{3}=\cos\left(\pi-\dfrac\pi3\right)=-\cos\dfrac\pi3=-\dfrac12$.
:::

## Identidades y fórmulas de adición

::::teorema{#identita-fondamentale titolo="La identidad fundamental"}
Por cada número real $x$,
$$
\sin^2x+\cos^2x=1,
$$
donde $\sin^2x$ significa $(\sin x)^2$. Para el $x=\dfrac\pi6$ el resultado es $\left(\dfrac12\right)^2+\left(\dfrac{\sqrt3}{2}\right)^2=\dfrac14+\dfrac34=1$.
:::dimostrazione
El punto $P=(\cos x,\sin x)$ se encuentra en el círculo de la unidad, y, por tanto, está a una distancia $1$ del origen. Por el teorema de Pitágoras, el cuadrado de la distancia de un punto desde el origen es la suma de los cuadrados de sus coordenadas. Por tanto, $\cos^2x+\sin^2x=1$.
:::
::::

:::esempio{titolo="Cálculo del coseno y elección de su signo"}
Sea $\alpha$ (alfa) un ángulo con $\sin\alpha=\dfrac35$. La identidad fundamental da
$$
\cos^2\alpha=1-\left(\frac35\right)^2=1-\frac9{25}=\frac{16}{25}.
$$
Dos números tienen el cuadrado $\dfrac{16}{25}$, es decir, $\dfrac45$ y $-\dfrac45$. Escribimos $\cos\alpha=\pm\dfrac45$, donde $\pm$ se lee "más o menos". En el segundo cuadrante el coseno es negativo, y, por tanto, $\cos\alpha=-\dfrac45$. En el primer cuadrante $\cos\alpha=\dfrac45$. Sin información sobre el cuadrante, el signo permanece indeterminado.

Dividiendo ambos lados de la identidad fundamental por $\cos^2x$, con $\cos x\ne0$, da
$$
\frac{\sin^2x}{\cos^2x}+1=\frac1{\cos^2x},\quad\text{es decir}\quad1+\tan^2x=\frac1{\cos^2x}.
$$
Para $x=\dfrac\pi3$, el lado izquierdo es igual a $1+\left(\sqrt3\right)^2=4$ y el lado derecho es igual a $\dfrac1{\left(\frac12\right)^2}=4$.
:::

:::attenzione
La condición $\cos x\ne0$ permanece después de una simplificación. La igualdad $\tan x\cos x=\sin x$ se mantiene solo donde se define la tangente: para $x=\dfrac\pi2$ el lado derecho es igual a $1$, mientras que el lado izquierdo no tiene valor, porque $\tan\dfrac\pi2$ no existe.
:::

:::teorema{#addizione-duplicazione titolo="Suma, diferencia y ángulo doble"}
Las **fórmulas de adición** expresan el seno y el coseno de la suma de dos ángulos a través del seno y el coseno de los dos ángulos. Para cada par de ángulos $a$ y $b$,
$$
\sin(a+b)=\sin a\cos b+\cos a\sin b,
$$
$$
\cos(a+b)=\cos a\cos b-\sin a\sin b.
$$
Las dos fórmulas siguen de componer dos rotaciones del círculo unitario, a través de los ángulos $a$ y $b$. Con $a=\dfrac\pi6$ y $b=\dfrac\pi3$, cuya suma es $\dfrac\pi2$, la primera fórmula da $\dfrac12\cdot\dfrac12+\dfrac{\sqrt3}{2}\cdot\dfrac{\sqrt3}{2}=\dfrac14+\dfrac34=1$, que es $\sin\dfrac\pi2$.

Sustituyendo $b$ por $-b$ y usando $\sin(-b)=-\sin b$ y $\cos(-b)=\cos b$ se obtienen las **fórmulas de resta**, $\sin(a-b)=\sin a\cos b-\cos a\sin b$ y $\cos(a-b)=\cos a\cos b+\sin a\sin b$. Dado que $15^\circ=45^\circ-30^\circ$, calculamos
$$
\cos15^\circ=\frac{\sqrt2}{2}\cdot\frac{\sqrt3}{2}+\frac{\sqrt2}{2}\cdot\frac12=\frac{\sqrt6+\sqrt2}{4}\approx0{,}97.
$$

El ajuste $a=b=x$ en las fórmulas de suma da las **fórmulas de doble ángulo**:
$$
\sin(2x)=2\sin x\cos x,
$$
$$
\cos(2x)=\cos^2x-\sin^2x=1-2\sin^2x=2\cos^2x-1.
$$
Las dos últimas formas del coseno se obtienen sustituyendo $\cos^2x=1-\sin^2x$ o $\sin^2x=1-\cos^2x$. Para $x=\dfrac\pi6$ recuperamos los valores en $\dfrac\pi3$: el seno es $2\cdot\dfrac12\cdot\dfrac{\sqrt3}{2}=\dfrac{\sqrt3}{2}$ y el coseno es $\dfrac34-\dfrac14=\dfrac12$.

Las dos últimas formas dan $\sin^2x=\dfrac{1-\cos2x}{2}$ y $\cos^2x=\dfrac{1+\cos2x}{2}$. Para $x=\dfrac\pi6$ el primero da $\dfrac12\left(1-\dfrac12\right)=\dfrac14$, que es el cuadrado de $\sin\dfrac\pi6$. El signo de seno y coseno se determina entonces por el cuadrante.
:::

:::attenzione
El seno de una suma difiere de la suma de los senos. Con $a=\dfrac\pi6$ y $b=\dfrac\pi3$ se deduce que $\sin(a+b)=1$, mientras que $\sin a+\sin b=\dfrac12+\dfrac{\sqrt3}{2}\approx1{,}37$, un número mayor que $1$.
:::

## Gráficas, periodicidad y ecuaciones

:::definizione{#periodicita titolo="Periodo y amplitud"}
Una función $f$ es **periódica** si sus valores se repiten a intervalos iguales, es decir, si existe un número $T>0$ tal que $f(x+T)=f(x)$ para todo $x$ del dominio, con $x+T$ también en el dominio. El dominio es el conjunto de números en el que se define $f$. El menor $T$ con esta propiedad, cuando existe, es el **período fundamental**, o simplemente el período.

Añadir $2\pi$ a un ángulo significa hacer una vuelta completa más, lo que conduce de nuevo al mismo punto $P$. Por tanto, seno y coseno tienen el período $2\pi$: por ejemplo, $\sin\dfrac{13\pi}{6}=\sin\left(\dfrac\pi6+2\pi\right)=\dfrac12$. La tangente tiene un período $\pi$, porque medio giro cambia el signo de ambas coordenadas de $P$ y deja su relación sin cambios: $\tan\dfrac{5\pi}{4}=\tan\dfrac\pi4=1$.

Para la función $A\sin(bx)+c$, con $A\ne0$ y $b\ne0$, pongamos $|A|$ y $|b|$ denotamos los valores absolutos de $A$ y $b$.

- El período es $\dfrac{2\pi}{|b|}$, porque la cantidad $bx$ cambia en $2\pi$ cuando $x$ aumenta en $\dfrac{2\pi}{|b|}$.
- La **amplitud** es $|A|$, porque el seno varía entre $-1$ y $1$ y así $A\sin(bx)$ varía entre $-|A|$ y $|A|$.
- El número $c$ desplaza el gráfico verticalmente sin cambiar el período. La función oscila alrededor del nivel $c$ y sus valores forman el intervalo $[c-|A|,\,c+|A|]$, es decir, oscilan entre $c-|A|$ y $c+|A|$ extremos incluidos.

Para $3\sin(2x)+1$ el periodo es $\dfrac{2\pi}{2}=\pi$, la amplitud es $3$ y los valores oscilan entre $1-3=-2$ y $1+3=4$.

En el gráfico, el seno es igual a $0$ en $x=0$, aumenta a $1$ en $\dfrac\pi2\approx1{,}57$, cae a $-1$ en $\dfrac{3\pi}{2}\approx4{,}71$ y vuelve a $0$ en $2\pi\approx6{,}28$. El coseno es igual a $1$ en $x=0$, cae a $-1$ en $\pi\approx3{,}14$ y vuelve a $1$ en $2\pi$.

::grafico{f="sin(x);cos(x)" xmin=-1 xmax=7 ymin=-1.5 ymax=1.5 titolo="El seno y el coseno oscilan entre −1 y 1 y repiten sus valores tras una vuelta completa."}
:::

:::esempio{#equazioni-goniometriche titolo="Ecuaciones en un intervalo"}
Resolver $\sin x=\dfrac12$ significa encontrar los ángulos cuyo punto $P$ tiene una coordenada vertical $\dfrac12$. Dentro de una vuelta hay dos de tales puntos: el del ángulo $\dfrac\pi6$ y su imagen especular en el eje vertical, que corresponde al ángulo $\pi-\dfrac\pi6=\dfrac{5\pi}{6}$. El seno tiene un período $2\pi$, y, por tanto, todas las soluciones reales son
$$
x=\frac\pi6+2k\pi\quad\text{o}\quad x=\frac{5\pi}{6}+2k\pi,\qquad k\in\mathbb Z.
$$
Si la pregunta especifica un intervalo, las soluciones que le pertenecen se mantienen: en $[2\pi,4\pi]$ son $\dfrac{13\pi}{6}$ y $\dfrac{17\pi}{6}$, obtenidas con $k=1$.

El intervalo $[0,\pi)$ contiene los números $x$ con $0\le x<\pi$: el punto final $0$ está incluido, el punto final $\pi$ está excluido. Para resolver $\sin(2x)=0$ en $[0,\pi)$, hacer $t=2x$. De $0\le x<\pi$ se deduce que $0\le t<2\pi$. En este intervalo $\sin t=0$ para $t=0$ y para $t=\pi$. Dividir por $2$ da $x=0$ o $x=\dfrac\pi2$. El valor $x=\pi$ hace que $\sin(2x)$ sea cero, pero se excluye del intervalo.
:::

:::esempio{#disequazioni-goniometriche titolo="Comparaciones en la circunferencia"}
Buscamos el $x$ en $[0,\pi]$ de tal manera que $\sin x\ge\dfrac{\sqrt2}{2}$, es decir, los ángulos cuyo punto $P$ tiene coordenadas verticales al menos $\dfrac{\sqrt2}{2}\approx0{,}71$. La igualdad $\sin x=\dfrac{\sqrt2}{2}$ se mantiene en $\dfrac\pi4$ y en $\pi-\dfrac\pi4=\dfrac{3\pi}{4}$. Entre estos dos ángulos el punto $P$ es más alto, y, por tanto, la inecuación se satisface; por ejemplo, a los $\dfrac\pi2$ el seno es $1$. En otros lugares el punto es más bajo; por ejemplo, a los $\dfrac\pi6$ el seno es $0{,}5$. Las soluciones forman el intervalo $\left[\dfrac\pi4,\dfrac{3\pi}{4}\right]$. Con el signo $>$ en lugar de $\ge$, los dos puntos finales se excluirían.
:::

## Triángulos y medidas indirectas

:::definizione{#triangolo-rettangolo titolo="Razones trigonométricas en un triángulo rectángulo"}
En un triángulo rectángulo, la **hipotenusa** es el lado opuesto al ángulo recto y los **catetos** son los otros dos lados. Respecto a un ángulo agudo $\alpha$, el cateto opuesto es el que está frente a $\alpha$ y el adyacente es el que forma $\alpha$ junto con la hipotenusa. El seno, el coseno y la tangente de $\alpha$ son relaciones de lados.

- $\sin\alpha=\dfrac{\text{cateto opuesto}}{\text{hipotenusa}}$
- $\cos\alpha=\dfrac{\text{cateto adyacente}}{\text{hipotenusa}}$
- $\tan\alpha=\dfrac{\text{cateto opuesto}}{\text{cateto adyacente}}$

En el triángulo de catetos $3$ y $4$ e hipotenusa $5$, para el ángulo $\alpha$ opuesto al cateto $3$ se cumple $\sin\alpha=\dfrac35=0{,}6$, $\cos\alpha=\dfrac45=0{,}8$ y $\tan\alpha=\dfrac34=0{,}75$. Para el otro ángulo agudo, los dos catetos cambian de nombre, y, por tanto, su seno es $\dfrac45$. La división de los tres lados por la hipotenusa da un triángulo con los mismos ángulos y la hipotenusa $1$, es decir, el del círculo unitario, y, por tanto, las dos definiciones están de acuerdo.

Una rampa $8\,\mathrm m$ larga, inclinada en $30^\circ$ con respecto a la horizontal, es la hipotenusa de un triángulo rectángulo. La elevación vertical es el cateto opuesto al ángulo $30^\circ$ y mide $8\sin30^\circ=8\cdot\dfrac12=4\,\mathrm m$. La distancia horizontal es el cateto adyacente y mide $8\cos30^\circ=8\cdot\dfrac{\sqrt3}{2}=4\sqrt3\,\mathrm m\approx6{,}93\,\mathrm m$.

::grafico{linee="0,0 6.9282032303,0 6.9282032303,4 0,0" assi=0 uguale=1 xmin=-1 xmax=8 ymin=-1 ymax=5 etichette="3.2,-0.5,horizontal;7.3,2,4 m;2.9,2.7,8 m;1.2,0.35,30°" titolo="La rampa, la distancia horizontal y el desnivel forman un triángulo rectángulo."}
:::

:::teorema{#teoremi-triangoli titolo="Teoremas del seno y del coseno"}
En cualquier triángulo, sean $a$, $b$, $c$ los lados y $\alpha$, $\beta$, $\gamma$ (alfa, beta, gamma) los ángulos opuestos respectivamente. El **teorema del seno** establece que la razón entre un lado y el seno del ángulo opuesto es la misma para los tres lados. La **regla del coseno** da un lado de los otros dos y el ángulo *incluido* entre ellos.
$$
\frac a{\sin\alpha}=\frac b{\sin\beta}=\frac c{\sin\gamma},
\qquad c^2=a^2+b^2-2ab\cos\gamma.
$$
Ambos se obtienen dibujando una altura y aplicando las relaciones laterales y el teorema de Pitágoras a los dos triángulos rectángulos obtenidos.

- Teorema del seno. Si es $\alpha=30^\circ$, $\beta=45^\circ$ y $a=4$, de $\dfrac b{\sin\beta}=\dfrac a{\sin\alpha}$ el resultado es $b=\dfrac{a\sin\beta}{\sin\alpha}=4\cdot\dfrac{\sqrt2}{2}\cdot2=4\sqrt2\approx5{,}66$.
- Teorema del coseno. Si es $a=5$, $b=8$ y $\gamma=60^\circ$, entonces $c^2=25+64-2\cdot5\cdot8\cdot\dfrac12=49$, y, por tanto, $c=7$. Para $\gamma=90^\circ$ el coseno es $0$ y la fórmula se convierte en el teorema de Pitágoras, $c^2=a^2+b^2$.

Con dos lados y un ángulo no incluido entre ellos, la regla del seno da el seno de un segundo ángulo, y dos ángulos suplementarios tienen el mismo seno. Con $\alpha=30^\circ$, $a=2$ y $b=2\sqrt2$ encontramos $\sin\beta=\dfrac{b\sin\alpha}{a}=\dfrac{\sqrt2}{2}$, y, por tanto, $\beta=45^\circ$ o $\beta=135^\circ$. Los ángulos de un triángulo suman $180^\circ$, y, por tanto, se acepta un valor de $\beta$ si deja un tercer ángulo positivo, es decir, si $\alpha+\beta<180^\circ$. Las sumas son $75^\circ$ y $165^\circ$, por tanto, hay dos triángulos con estos datos.

El área del triángulo es $\dfrac12ab\sin\gamma$, porque la altura relativa al lado $a$ mide $b\sin\gamma$. Con $a=6\,\mathrm{cm}$, $b=8\,\mathrm{cm}$ y $\gamma=30^\circ$ la altura es de $8\cdot\dfrac12=4\,\mathrm{cm}$ y el área es de $\dfrac12\cdot6\cdot4=12\,\mathrm{cm^2}$.
:::

## Datos, frecuencias y representaciones gráficas

:::definizione{#frequenze titolo="Variables y frecuencias"}
Una encuesta estadística registra una **variable**, es decir, una característica, en un grupo de personas u objetos. Cada valor registrado es una observación; los diferentes valores tomados por la variable se llaman **categorías** cuando son etiquetas y simplemente valores cuando son números. Una variable es *cualitativa* si sus valores son categorías, como el medio de transporte utilizado, y *cuantitativa* si sus valores son números. Una variable cuantitativa es discreta cuando proviene de un recuento, como el número de ausencias, y continua cuando proviene de una medición, como una duración.

La **frecuencia absoluta** $n_i$ del valor $i$ es el número de observaciones igual a ese valor. Denotando por $N$ el número total de observaciones, la **frecuencia relativa** es $f_i=\dfrac{n_i}{N}$ y la frecuencia porcentual es $100\cdot f_i$. Supongamos que, de $80$ artículos inspeccionados, $12$ son defectuosos y $68$ no lo son. La frecuencia relativa de los artículos defectuosos es $\dfrac{12}{80}=0{,}15$ y el porcentaje es $15\%$. Para los artículos no defectuosos el resultado es $\dfrac{68}{80}=0{,}85$, es decir, $85\%$. Cada elemento pertenece exactamente a una de las dos categorías, y, por tanto, las frecuencias absolutas suman $N=80$ y las frecuencias relativas suman $1$.

El denominador es el tamaño del grupo considerado. Si $3$ de los $12$ artículos defectuosos tienen un defecto de color, son $\dfrac3{12}=0{,}25$, es decir, $25\%$ de los artículos defectuosos, y $\dfrac3{80}=0{,}0375$, es decir, $3{,}75\%$ de todos los artículos.
:::

:::definizione{#frequenze-cumulative titolo="Frecuencias acumuladas"}
La **frecuencia acumulada** de un valor es el número de observaciones menor o igual a ese valor. Requiere valores que se pueden ordenar y se calculan sumando las frecuencias absolutas desde el primer valor hasta el considerado. Supongamos que las ausencias de $19$ estudiantes en un mes se distribuyen como en la tabla.

| Ausencias | Frecuencia absoluta | Frecuencia acumulada |
| --- | --- | --- |
| $0$ | $4$ | $4$ |
| $1$ | $7$ | $4+7=11$ |
| $2$ | $5$ | $11+5=16$ |
| $3$ | $3$ | $16+3=19$ |

La fila del valor $2$ muestra que $16$ estudiantes tienen un máximo de $2$ ausencias. Las frecuencias acumuladas aumentan o permanecen iguales de una fila a la siguiente, porque cada fila agrega observaciones y no elimina ninguna; la última es el total $N$.

La diferencia entre dos frecuencias acumulativas consecutivas es una frecuencia absoluta. Si las frecuencias acumuladas hasta $2$ y hasta $3$ son $13$ y $18$, las observaciones iguales a $3$ son $18-13=5$; en la tabla de ausencias son $19-16=3$.
:::

:::definizione{#istogrammi titolo="Gráficos e histogramas"}
- En un **gráfico circular** cada categoría es un sector del ángulo $360^\circ\cdot f$, donde $f$ es la frecuencia relativa. La categoría "defectuoso", con $f=0{,}15$, obtiene un ángulo de $360^\circ\cdot0{,}15=54^\circ$.
- En un **gráfico de barras** cada categoría tiene una barra cuya altura es igual a su frecuencia.
- Un **histograma** representa una variable cuantitativa cuyos valores se agrupan en **clases**, es decir, intervalos. Cada clase tiene un rectángulo cuya *área* es la frecuencia. La base es el ancho de la clase y la altura es la **densidad**, es decir, la frecuencia dividida por el ancho.

Con las clases $[0,10)$ y $[10,20)$ cada observación pertenece exactamente a una clase: el valor $10$ se excluye de la primera y se encuentra en la segunda.

En la figura, el eje vertical muestra la densidad $d$. El primer rectángulo tiene base $2$ y altura $8$, y, por tanto, su clase contiene $2\cdot8=16$ observaciones. El segundo tiene base $5$ y altura $4$ y contiene $5\cdot4=20$ observaciones; el tercero tiene base $4$ y altura $3$ y contiene $12$. El primer rectángulo es el más alto y contiene menos observaciones que el segundo, porque es más estrecho.

::grafico{poligoni="0,0 2,0 2,8 0,8;2,0 7,0 7,4 2,4;7,0 11,0 11,3 7,3" xmin=-1 xmax=12 ymin=-1 ymax=9 nomi="x,d" titolo="Las áreas de los rectángulos son 16, 20 y 12. Sus alturas representan densidades."}
:::

:::esempio{titolo="Información exacta y datos agrupados"}
Una tabla lista las clases $[0,10)$ y $[10,20)$ con frecuencias $4$ y $6$. La tabla muestra que $4$ observaciones están por debajo de $10$. El número de observaciones por debajo de $5$ sigue siendo desconocido, porque los valores individuales no están enumerados: los cuatro, ninguno o solo algunos de ellos podrían ser.

Por la misma razón, la media, es decir, la suma de las observaciones dividida por su número, solo puede calcularse aproximadamente. Cada observación se asigna el punto medio de su clase, $5$ para la primera y $15$ para la segunda, que da $\dfrac{4\cdot5+6\cdot15}{10}=11$. El número $11$ es una estimación, porque con cuatro observaciones iguales a $1$ y seis iguales a $12$ la tabla sería la misma y la media sería $\dfrac{4\cdot1+6\cdot12}{10}=7{,}6$.
:::

## Media, mediana y moda

:::definizione{#media titolo="Media aritmética y media ponderada"}
La **media aritmética** de $N$ observaciones $x_1,\dots,x_N$ es su suma dividida por $N$. Se indica con $\bar x$, leído "x bar": $\bar x=\dfrac{x_1+\cdots+x_N}{N}$. Suponga que tres estudiantes resuelven $2$, $4$ y $6$ ejercicios en una semana. La suma es $12$, y, por tanto, $\bar x=\dfrac{12}{3}=4$ ejercicios. En general, la suma de las observaciones es $N\bar x$; aquí $3\cdot4=12$.

Cuando los datos se recogen en una tabla de frecuencias, cada valor $v_i$ se cuenta $n_i$ veces. La media es entonces
$$
\bar x=\frac{\sum_i n_iv_i}{\sum_i n_i},
$$
donde el símbolo $\sum_i$, llamado signo sumatorio, indica la suma de los términos a su derecha, uno para cada fila $i$ de la tabla. La media se llama **ponderada** porque las frecuencias actúan como pesos. Para la tabla de ausencias, con valores $0,1,2,3$ y frecuencias $4,7,5,3$,
$$
\bar x=\frac{4\cdot0+7\cdot1+5\cdot2+3\cdot3}{4+7+5+3}=\frac{26}{19}\approx1{,}37.
$$

El mismo cálculo combina dos grupos cuyos medios son conocidos. Un grupo de $20$ personas con media $24$ tiene suma $20\cdot24=480$; un grupo de $10$ personas con media $27$ tiene suma $10\cdot27=270$. Las $30$ personas juntas tienen la suma $750$ y la media $\dfrac{750}{30}=25$.
:::

:::attenzione
La media de los dos grupos juntos difiere de la media de las dos medias cuando los grupos tienen distintos tamaños y distintas medias. En el ejemplo $\dfrac{24+27}{2}=25{,}5$, mientras que la media de las $30$ personas es $25$. El primer grupo tiene el doble de peso, ya que contiene el doble de personas.
:::

:::definizione{#mediana-moda titolo="Mediana y moda"}
La **mediana** es el valor en la posición central cuando las observaciones se escriben en orden creciente.

- Con un número impar de observaciones es el central: en $2,4,5,7,8$ es el tercero, a saber, $5$.
- Con un número par es la media de las dos observaciones centrales. Las observaciones $4,7,2,13,6,8$, en orden, son $2,4,6,7,8,13$. Los dos centrales son el tercero y el cuarto, y, por tanto, la mediana es $\dfrac{6+7}{2}=6{,}5$.

La posición central se encuentra en la lista ordenada. En la lista original las dos observaciones en el medio son $2$ y $13$, que tienen una media de $7{,}5$.

La **moda** es el valor con mayor frecuencia. En la tabla de ausencias, la moda es $1$, con frecuencia $7$. El conjunto de datos $2,2,5,9,9$ tiene dos modas, $2$ y $9$.

En una tabla de frecuencias, la mediana se encuentra con las frecuencias acumuladas. La tabla de ausencias tiene $19$ observaciones, y, por tanto, la central es la décima. La frecuencia acumulada va de $4$ a $11$ en la fila del valor $1$, y, por tanto, la décima observación es igual a $1$ y la mediana es $1$.

La media depende de todas las observaciones, la mediana depende de su orden y de los valores centrales, y la moda depende de las frecuencias. Si en los datos $2,4,6,7,8,13$ el valor $13$ se convierte en $73$, la suma aumenta en $60$ y la media aumenta en $\dfrac{60}{6}=10$, mientras que las observaciones centrales siguen siendo $6$ y $7$ y la mediana permanece $6{,}5$.
:::

:::esempio{titolo="Un dato desconocido o eliminado"}
Cinco mediciones tienen la media $18$, y, por tanto, su suma es $5\cdot18=90$.

- Observación que falta. Si cuatro de las mediciones son $15$, $17$, $20$ y $22$, su suma es $74$ y la quinta medición es $90-74=16$.
- Observación eliminada. Si se elimina una medición igual a $26$, quedan cuatro mediciones, con la suma $90-26=64$ y la media $\dfrac{64}{4}=16$.
- Observación añadida. Sumar una medida igual a $30$ da seis medidas, con la suma $90+30=120$ y la media $\dfrac{120}{6}=20$.

Cuando se elimina o se añade una observación, tanto la suma como el divisor cambian.
:::

## Dispersión y transformaciones de los datos

:::definizione{#varianza titolo="Varianza descriptiva y desviación típica"}
La varianza mide qué tan lejos están las observaciones de su media. Los conjuntos de datos $2,4,6$ y $0,4,8$ tienen la misma media $4$, y en el segundo las observaciones están más lejos de $4$.

La **desviación** de una observación es la diferencia $x_i-\bar x$ entre la observación y la media. La **varianza descriptiva** es la media de las desviaciones al cuadrado:
$$
\sigma^2=\frac1N\sum_{i=1}^N(x_i-\bar x)^2.
$$
El símbolo $\sigma$ es la letra griega sigma; la suma $\sum_{i=1}^N$ tiene un término para cada observación, desde la primera hasta la $N$. La raíz cuadrada de la varianza, $\sigma=\sqrt{\sigma^2}$, es la **desviación estándar**, también llamada desviación cuadrática media.

Para los datos $2,4,6$, que tienen la media $4$, las desviaciones son $-2$, $0$ y $2$, con la suma $0$. Sus cuadrados son $4$, $0$ y $4$, con la suma $8$. La varianza es $\sigma^2=\dfrac83\approx2{,}67$ y la desviación estándar es $\sigma=\sqrt{\dfrac83}\approx1{,}63$ ejercicios.

La suma de las desviaciones es $0$ para cualquier conjunto de datos, porque $N$ veces la media se resta de la suma de las observaciones, que es $N\bar x$. Por eso se suman los cuadrados, que son positivos o cero, y la varianza es siempre positiva o cero. La desviación estándar tiene la unidad de los datos, la varianza tiene la unidad al cuadrado.

Expandir los cuadrados y usar $\sum_i x_i=N\bar x$ da una segunda fórmula: la varianza es la media de los cuadrados de las observaciones menos el cuadrado de la media, $\sigma^2=\dfrac{\sum_i x_i^2}{N}-\bar x^2$. Con los datos $2,4,6$ el resultado es $\dfrac{4+16+36}{3}-4^2=\dfrac{56}{3}-\dfrac{48}{3}=\dfrac83$.

Para $N>1$ también hay una variación con el divisor $N-1$, que para los datos $2,4,6$ es igual a $\dfrac82=4$; la pregunta establece cuál de los dos es necesario. El **rango** es la diferencia entre la observación más grande y la más pequeña, aquí $6-2=4$, y utiliza solo las dos observaciones extremas.
:::

:::teorema{#trasformazioni-dati titolo="Efecto de una transformación afín"}
Una **transformación afín** de los datos sustituye cada observación $x_i$ por $y_i=ax_i+b$, donde $a$ y $b$ son dos números fijos. La media, la varianza y la desviación estándar de los nuevos datos son
$$
\bar y=a\bar x+b,\qquad \sigma_y^2=a^2\sigma_x^2,\qquad \sigma_y=|a|\,\sigma_x.
$$
La desviación de una nueva observación es $y_i-\bar y=(ax_i+b)-(a\bar x+b)=a(x_i-\bar x)$. El número $b$ se cancela y cada desviación se multiplica por $a$, y, por tanto, su cuadrado se multiplica por $a^2$.

Con $a=2$ y $b=1$ los datos $2,4,6$ se convierten en $5,9,13$. Su promedio es $\dfrac{27}{3}=9$, que es $2\cdot4+1$. Las desviaciones son $-4,0,4$ y sus cuadrados suman $32$, y, por tanto, la varianza es $\dfrac{32}{3}$, que es $2^2\cdot\dfrac83$, y la desviación estándar es $\sqrt{\dfrac{32}{3}}=2\sqrt{\dfrac83}$.

- Sumando $3$ a todas las observaciones ($a=1$, $b=3$) aumenta la media en $3$ y deja la varianza y la desviación estándar sin cambios.
- Duplicar todas las observaciones ($a=2$, $b=0$) duplica la media y la desviación estándar y multiplica la varianza por $4$.
- Con $a=-2$ la desviación estándar se duplica, porque es una raíz cuadrada y se mantiene positiva; por eso $|a|$ aparece en la fórmula.
- Repetir cada observación el mismo número de veces deja la media y la varianza descriptiva sin cambios, porque las sumas y el número de observaciones se multiplican por el mismo factor. Escribiendo los datos $2,4,6$ dos veces, la media es $\dfrac{24}{6}=4$ y la varianza es $\dfrac{16}{6}=\dfrac83$, como antes.
- Una varianza cero significa que todas las desviaciones al cuadrado son cero, es decir, todas las observaciones son iguales a la media. Los grupos $3,3,3$ y $7,7,7$ tienen ambos la varianza $0$. Combinados, tienen la media $5$ y las desviaciones $-2$ o $2$, por tanto la varianza $4$. La dispersión se mide a partir de la media de los datos combinados.
:::

## Recuento, orden y repetición

:::definizione{#principi-conteggio titolo="Regla del producto y casos alternativos"}
La combinatoria cuenta de cuántas maneras se puede hacer una elección, sin enumerarlas.

La **regla del producto** se aplica a una elección por etapas sucesivas. Si el número de posibilidades de cada etapa es independiente del resultado de las etapas anteriores, el total es el producto de esos números. Un menú ofrece $3$ entrantes, $5$ platos principales y $2$ postres. Para cada plato principal hay $5$, y, por tanto, hay $3\cdot5=15$ pares de plato principal. Por cada par hay $2$ postres, y, por tanto, hay $15\cdot2=30$ comidas completas.

La **regla de la suma** se aplica cuando se elige entre casos alternativos sin elementos comunes. Se suman las posibilidades de cada caso. Alguien que pida un solo plato, elegido entre platos principales y postres, tiene $5+2=7$ posibilidades.

Si dos casos tienen elementos comunes, la suma los cuenta dos veces, y, por tanto, su número se resta una vez. Entre los números enteros de $1$ a $20$ hay $10$ múltiplos de $2$ y $4$ múltiplos de $5$, es decir $5,10,15,20$. Los números $10$ y $20$ son múltiplos de ambos, y, por tanto, los múltiplos de $2$ u $5$ son $10+4-2=12$.
:::

:::definizione{#permutazioni-combinazioni titolo="Variaciones, permutaciones y combinaciones"}
El **factorial** de un entero $n\ge1$, escrito $n!$, es el producto de los enteros de $n$ a $1$, es decir, $n!=n(n-1)\cdots1$. Por ejemplo, $3!=6$, $4!=24$ y $5!=120$. Por convención $0!=1$. En los siguientes recuentos $n$ y $k$ son números enteros con $0\le k\le n$.

- **Permutaciones.** Hay $n$ objetos distintos y se pueden ordenar de $n!$ maneras, pues el primer puesto puede ocuparse de $n$ formas, el segundo de $n-1$ y así sucesivamente. Las letras $\mathrm A$, $\mathrm B$, $\mathrm C$ tienen $3!=6$ órdenes: $\mathrm{ABC}$, $\mathrm{ACB}$, $\mathrm{BAC}$, $\mathrm{BCA}$, $\mathrm{CAB}$, $\mathrm{CBA}$.
- **Variaciones.** El número de formas de elegir $k$ objetos de entre $n$, sin repetición y asignando a cada uno un lugar o una función distinta, es $n(n-1)\cdots(n-k+1)$, un producto de $k$ factores. Un presidente y un secretario entre $5$ personas pueden ser elegidos de $5\cdot4=20$ maneras.
- **Combinaciones.** Si el orden no importa, cada grupo de $k$ objetos aparece $k!$ veces entre las disposiciones, una vez para cada una de sus órdenes. El número de grupos es, por tanto, el número de arreglos dividido por $k!$. Es el coeficiente binomial $\binom nk$, leído "$n$ elige $k$", que es igual a $\binom nk=\dfrac{n!}{k!\,(n-k)!}$. Un par entre $5$ personas puede ser elegido de $\dfrac{20}{2}=10$ maneras; con la fórmula, $\dfrac{5!}{2!\,3!}=\dfrac{120}{2\cdot6}=10$.
- Secuencias con repetición. Si cada lugar puede llenarse con cualquiera de los $n$ símbolos, $k$ lugares dan $n^k$ secuencias. Los códigos de $3$ dígitos, cada uno de $0$ a $9$, son $10^3=1000$.
- Anagramas con letras repetidas. El factorial del número de letras se divide por los factoriales de los números de repeticiones de cada letra. La palabra "mamma" tiene $5$ letras, con m repetido $3$ veces y una repetición de $2$ veces, y, por tanto, tiene $\dfrac{5!}{3!\,2!}=\dfrac{120}{12}=10$ anagramas distintos.

Una solicitud del tipo "al menos uno" se cuenta restando los casos opuestos del total. Los códigos de $3$ dígitos sin $7$ usan $9$ dígitos por lugar y son $9^3=729$, y, por tanto, los códigos con al menos un $7$ son $1000-729=271$.

Un recuento describe las posibilidades. Se convierte en una probabilidad, como la relación de casos favorables a posibles, solo bajo el supuesto de que los casos contados son igualmente probables.
:::

:::esempio{titolo="Restricciones sobre la primera posición y las posiciones contiguas"}
Usando los dígitos $0,1,2,3,4$, contamos los números de tres dígitos con todos los dígitos diferentes. El primer dígito tiene $4$ posibilidades, porque un número de tres dígitos no comienza con $0$. El segundo tiene $4$, porque excluye el primero y permite $0$. El tercero tiene $3$, porque excluye los dos primeros. Por la regla del producto hay $4\cdot4\cdot3=48$ números.

Cinco personas están en fila y dos de ellas, Anna y Bruno, están una al lado de la otra. Las dos personas son tratadas como un solo bloque, y, por tanto, hay $4$ objetos a la orden, el bloque y las otras tres personas, con $4!=24$ órdenes. Dentro del bloque hay $2$ ordenaciones, Anna–Bruno y Bruno–Anna. Por tanto, hay $2\cdot24=48$ filas, el doble de las $4!$ órdenes, porque el orden dentro del bloque también cuenta.
:::
