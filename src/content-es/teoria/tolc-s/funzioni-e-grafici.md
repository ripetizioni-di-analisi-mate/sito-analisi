---
titolo: "Funciones, gráficas, exponenciales y logaritmos"
sommario: "Dominio y recorrido, lectura y transformación de gráficas, composición y funciones inversas, modelos exponenciales y ecuaciones logarítmicas."
---

## Funciones, tablas y gráficas

:::definizione{#funzione titolo="Funciones y valores de una función"}
Una **función** es una regla que asigna a cada elemento de un conjunto de partida *exactamente un* elemento de un conjunto de llegada. Por ejemplo, la regla "cada número se le asigna su doble" es una función, y asigna $6$ al número $3$.

El conjunto inicial se llama **dominio** y el conjunto objetivo es el codominio. La notación $f:A\to B$ indica una función $f$ con el dominio $A$ y el codominio $B$, y $x\in A$ se lee "$x$ pertenece a $A$". Un elemento $x$ del dominio se denomina **entrada**; el elemento que la función le asigna se escribe $f(x)$, se lee "$f$ de $x$" y es el **valor** de la función en $x$. Dependiendo del problema, $x$ representa un tiempo, una longitud o un número sin unidades. El conjunto de números reales se denota por $\mathbb R$.

La regla es generalmente una fórmula. Para evaluar $f(x)=2x^2-1$ en $x=-3$, escriba $-3$, entre paréntesis, en lugar de cada $x$:
$$
f(-3)=2\cdot(-3)^2-1=2\cdot9-1=17 .
$$
El cuadrado se aplica a todo el número $-3$, signo incluido. De manera similar, $f(2x)$ se encuentra escribiendo $2x$ en lugar de cada $x$ e igual a $2\cdot(2x)^2-1=2\cdot4x^2-1=8x^2-1$.
:::

:::definizione{#immagine titolo="Recorrido y representación gráfica"}
La **imagen** de una función $f$ es el conjunto de valores que toma la función, es decir, los números $f(x)$ que se obtienen cuando $x$ recorre todo el dominio $A$. Está escrito en $f(A)$ y es parte del codominio. El valor único $f(x)$ se denomina imagen de $x$.

Por ejemplo, $f(x)=x^2$ tiene dominio y codominio $\mathbb R$. Un cuadrado es no negativo, es decir, mayor o igual a cero, y, por tanto, ningún número negativo es un valor de $f$. Cada número $y\ge0$ es en cambio un valor de $f$, porque $y=f(\sqrt y)$. La imagen es, por tanto, el intervalo $[0,+\infty)$. En un intervalo, un corchete indica un punto final incluido y un corchete redondo excluido; los símbolos $+\infty$ y $-\infty$, "más infinito" e "menos infinito", indican que el intervalo continúa sin fin a la derecha o a la izquierda.

El **gráfico** de $f$ es el conjunto de puntos $(x,f(x))$ en el plano cartesiano. El primer número del par es la **coordenada horizontal** y se lee en el eje horizontal; el segundo es la **coordenada vertical** y se lee en el eje vertical. Para leer $f(2)$, comience desde el punto $2$ en el eje horizontal, muévase verticalmente a la curva y lea la coordenada vertical. Una recta vertical se encuentra con el gráfico de una función como máximo una vez, porque a cada entrada se le asigna exactamente un valor.
:::

:::esempio{titolo="Información que proporciona una tabla"}
Una tabla define una función enumerando las entradas y los valores correspondientes.

| $x$ | $1$ | $2$ | $5$ |
|---|---|---|---|
| $f(x)$ | $4$ | $4$ | $7$ |

La tabla da $f(1)=4$ y $f(5)=7$, y, por tanto, $f(1)+f(5)=4+7=11$. Los números $4$ y $7$ pertenecen a la imagen. El valor $f(3)$ no se especifica, porque $3$ no aparece entre las entradas; solo puede encontrarse si la pregunta establece una regla que también se cumple para $3$.

Las entradas $1$ y $2$ tienen el mismo valor $4$, pero cada entrada tiene exactamente un valor, y, por tanto, la tabla define una función. Una función en la que dos valores distintos de la variable tienen la misma imagen se llama *no inyectiva*.

:::

:::esempio{titolo="Lectura de un valor en una gráfica"}
El gráfico de $g(x)=2x-1$ es la línea en la figura. El valor $g(2)=2\cdot2-1=3$ también se lee del gráfico. El segmento de trazos verticales se eleva desde el punto $2$ en el eje horizontal hasta el punto $(2,3)$ de la línea; el horizontal une este punto al eje vertical, donde se lee la coordenada vertical $3$.

::grafico{f="2*x-1" xmin=-1 xmax=4 ymin=-3 ymax=7 punti="2,3" segmenti="2,0,2,3;0,3,2,3" titolo="El punto de abscisa 2 tiene ordenada 3."}
:::

:::esempio{#funzioni-a-tratti titolo="Interpretación de una función definida a trozos"}
Una **función definida a trozos** usa distintas fórmulas en distintas partes del dominio. Junto a cada fórmula figura la condición que indica para qué valores de $x$ se utiliza. Por ejemplo,
$$
p(x)=\begin{cases}
2x+1,&x<1,\\
3,&x\ge1.
\end{cases}
$$
Para $x=0$ se sigue que $0<1$, y, por tanto, la primera fila se usa $p(0)=2\cdot0+1=1$. Para $x=1$ la condición $x\ge1$, que incluye la igualdad, se cumple, y, por tanto, $p(1)=3$.

El gráfico es parte de la línea $y=2x+1$ a la izquierda de $1$ y una pieza horizontal a la altura $3$ desde $1$ en adelante, en la que la función está definida y tiene el valor constante $3$. Para $x$ cerca de $1$ desde la izquierda, la primera fórmula da valores cercanos a $2\cdot1+1=3$, y, por tanto, las dos piezas se unen en $(1,3)$ sin un salto. Con $4$ en lugar de $3$ en la segunda fila, el gráfico tendría un salto en $x=1$ y $p$ seguiría siendo una función, porque cada entrada tendría exactamente un valor.
:::

## Dominio y condiciones simultáneas

:::definizione{#dominio titolo="Dominio natural de una fórmula"}
Cuando una función es dada por una fórmula y no se establece ningún dominio, su dominio es el **dominio natural**, es decir, el conjunto de números reales $x$ para los cuales se define cada operación escrita en la fórmula. Tres operaciones imponen una condición.

- Una fracción requiere un denominador distinto de cero; por ejemplo, $\dfrac1x$ se define para $x\ne0$.
- Una raíz de índice par requiere un radicando no negativo. El radicando es la expresión escrita bajo el signo raíz; el índice es el número pequeño escrito encima del signo e igual a $2$ para una raíz cuadrada.
- Un logaritmo, escrito $\log$ o $\ln$ y definido en la sección "Logaritmos y sus ecuaciones", requiere un argumento estrictamente positivo; el argumento es la expresión cuyo logaritmo se calcula.

Un polinomio, es decir, una suma de potencias de $x$ multiplicadas por números, como $x^2-3x+2$, no contiene ninguna de estas operaciones, y, por tanto, su dominio es $\mathbb R$. Una raíz de índice impar también se define para números negativos; por ejemplo, $\sqrt[3]{-8}=-2$, porque $(-2)^3=-8$.

Todas las condiciones deben ser satisfechas juntas, y, por tanto, están escritas como un sistema. El dominio es su intersección, es decir, el conjunto de $x$ satisfaciendo a todos ellos. Cuando una raíz de índice par está en el denominador, el radicando debe ser estrictamente positivo, porque el valor cero haría que el denominador sea cero. Si la variable es un tiempo $t$ medido desde el inicio de un experimento, se añade la condición $t\ge0$.
:::

:::esempio{titolo="Una raíz cuadrada y un denominador"}
La fórmula $f(x)=\dfrac{\sqrt{x-2}}{x-5}$ contiene una raíz cuadrada y una fracción, y, por tanto, hay dos condiciones:
$$
\begin{cases}
x-2\ge0,\\
x-5\ne0.
\end{cases}
$$
La primera significa $x\ge2$ y la segunda, $x\ne5$. El dominio consiste en los números desde $2$ en adelante, excepto $5$, y está escrito $D=[2,5)\cup(5,+\infty)$; el símbolo $\cup$ se lee "unión" y se une a los dos intervalos. El número $2$ está incluido, con un corchete cuadrado, porque $f(2)=\dfrac{\sqrt0}{-3}=0$. El número $5$ está excluido, con corchetes redondos, porque en $x=5$ el denominador es igual a $0$, aunque se defina la raíz cuadrada.
:::

:::esempio{titolo="Condiciones que restringen el mismo intervalo"}
Para $g(x)=\dfrac{\ln x}{\sqrt{6-x}}$, el argumento del logaritmo debe ser positivo y el radicando, que está en el denominador, debe ser estrictamente positivo:
$$
\begin{cases}
x>0,\\
6-x>0.
\end{cases}
$$
La segunda condición equivale a $x<6$, por lo que el dominio es $0<x<6$.

Para $h(x)=\ln\left(\dfrac{x-4}{x+2}\right)$, el argumento del logaritmo es una fracción, positiva cuando numerador y denominador tienen el mismo signo. El numerador $x-4$ es positivo para $x>4$ y el denominador $x+2$ para $x>-2$, y, por tanto, los números $-2$ y $4$ separan los signos. Los dos términos son ambos negativos para $x<-2$, tienen signos opuestos para $-2<x<4$ y son ambos positivos para $x>4$. El dominio es $(-\infty,-2)\cup(4,+\infty)$.
:::

:::attenzione
El dominio se determina a partir de la fórmula tal como está escrita, antes de simplificarla. La función $\dfrac{x^2-4}{x-2}$ tiene el dominio $x\ne2$. Dado que $x^2-4=(x-2)(x+2)$, para $x\ne2$ el factor $x-2$ se cancela y la función es igual a $x+2$. Su gráfico es la línea $y=x+2$ con el punto $(2,4)$ eliminado. La función $x+2$, que también se define en $2$, es una función diferente.
:::

## Ceros, signos e intersecciones

:::definizione{#zeri-segno titolo="Ceros y signo de una función"}
Un **cero** de una función $f$ es un número $x_0$ en el dominio en el que la función es igual a cero, es decir, $f(x_0)=0$. Los ceros se encuentran resolviendo $f(x)=0$; por ejemplo, $f(x)=2x-6$ tiene el cero $x_0=3$, porque $2\cdot3-6=0$. Los puntos del eje horizontal tienen una coordenada vertical $0$, y, por tanto, en el gráfico un cero es la coordenada horizontal de un punto donde la curva se encuentra con el eje horizontal.

El **punto de corte con el eje vertical** es el punto donde la gráfica corta ese eje. Los puntos de ese eje tienen una coordenada horizontal $0$, y, por tanto, la intercepción es el punto $(0,f(0))$ y existe si $0$ pertenece al dominio. El punto $f(x)=2x-6$ es el punto $(0,-6)$.

Estudiar el **signo** de $f$ significa establecer dónde $f(x)>0$ y dónde $f(x)<0$. La función es positiva donde el gráfico se encuentra por encima del eje horizontal y negativo donde se encuentra por debajo.

Los ceros de una fracción son los ceros del numerador que pertenecen al dominio. La función $\dfrac{x(x-4)}{x-4}$ tiene el dominio $x\ne4$; el numerador es igual a cero en $0$ y en $4$, pero $4$ está excluido del dominio, y, por tanto, el único cero es $0$. Una fracción es positiva cuando el numerador y el denominador tienen el mismo signo y negativo cuando tienen signos opuestos.
:::

:::esempio{titolo="Signo de una función cuadrática"}
La función $f(x)=(x+2)(x-1)$, una vez que el producto se expande, es el polinomio de segundo grado $x^2+x-2$, cuyo gráfico es una curva llamada parábola. Un producto es igual a cero cuando uno de sus factores es igual a cero, y, por tanto, los ceros son $x=-2$ y $x=1$. Para $x<-2$ ambos factores son negativos y el producto es positivo. Para $-2<x<1$ el factor $x+2$ es positivo y $x-1$ es negativo, y, por tanto, el producto es negativo; por ejemplo $f(0)=2\cdot(-1)=-2$. Para $x>1$ ambos factores son positivos y el producto es positivo.

La inecuación $f(x)<0$ tiene por tanto la solución $-2<x<1$, y $f(x)\le0$ también incluye los dos ceros. El intervalo $-1<x<0$ contiene solo soluciones, pero deja fuera otras, tales como $x=0{,}5$, y, por tanto, no es el conjunto de soluciones.

En la figura, los dos puntos marcados, $(-2,0)$ y $(1,0)$, corresponden a los ceros. La curva se encuentra por debajo del eje horizontal entre los dos ceros y por encima de él a la izquierda de $-2$ y a la derecha de $1$.

::grafico{f="(x+2)*(x-1)" xmin=-4 xmax=3 ymin=-3 ymax=7 punti="-2,0;1,0" titolo="Entre los dos ceros la parábola queda por debajo del eje horizontal."}
:::

:::definizione{#intersezioni titolo="Intersección de dos gráficas"}
Un punto de **intersección** de los gráficos de dos funciones $f$ y $g$ es un punto que pertenece a ambas. Allí las dos funciones tienen la misma entrada y el mismo valor, y, por tanto, las coordenadas horizontales de las intersecciones son las soluciones de la ecuación $f(x)=g(x)$ en el dominio común.

Con $f(x)=x^2+1$ y $g(x)=4x-2$ la ecuación es $x^2+1=4x-2$. Mover todos los términos a la izquierda da $x^2-4x+3=0$, o $(x-1)(x-3)=0$, y, por tanto, $x=1$ u $x=3$. La sustitución de las coordenadas horizontales en $g$ da las coordenadas verticales $g(1)=4\cdot1-2=2$ y $g(3)=4\cdot3-2=10$, y, por tanto, los puntos de intersección son $(1,2)$ y $(3,10)$. Una pregunta que pide el punto de intersección se responde con un par de números.
:::

## Familias de funciones elementales

:::definizione{#funzioni-elementari titolo="Rectas, parábolas y valor absoluto"}
Una **función afín** tiene la forma $f(x)=mx+q$ y su gráfica es una recta. El número $m$ es la **pendiente**, es decir, el cambio en $f(x)$ cuando $x$ aumenta en $1$; la línea se eleva de izquierda a derecha si $m>0$ y cae si $m<0$. El número $q=f(0)$ es el valor inicial, y, por tanto, la línea se encuentra con el eje vertical en $(0,q)$.

Dados dos puntos $(x_1,y_1)$ y $(x_2,y_2)$ de la línea, con $x_1\ne x_2$, la pendiente es el cambio en las coordenadas verticales dividido por el cambio en las coordenadas horizontales, $m=\dfrac{y_2-y_1}{x_2-x_1}$. Para la línea a través de $(1,3)$ y $(4,9)$ esto da $m=\dfrac{9-3}{4-1}=\dfrac63=2$. La **proporcionalidad directa** $y=kx$ es el caso $q=0$, en el que la línea pasa a través del origen $(0,0)$.

Una **parábola** es el gráfico de un polinomio de segundo grado. En la forma $f(x)=a(x-h)^2+k$, con $a\ne0$, el punto $(h,k)$ es el **vértice**, es decir, el punto del gráfico en el que la función toma su valor mínimo o máximo. De hecho, $(x-h)^2$ es igual a cero para $x=h$ y es positivo para cada $x$. Si $a>0$, una cantidad no negativa se añade a $k$, y, por tanto, $k$ es el valor mínimo; si $a<0$, la cantidad añadida es menor o igual a cero, y, por tanto, $k$ es el valor máximo. La recta vertical $x=h$ es el eje de simetría. Por ejemplo, $(x-2)^2+1$ tiene el vértice $(2,1)$ y el valor mínimo $1$.

El **valor absoluto** de un número $u$, escrito en $|u|$, es la distancia de $u$ desde cero en la recta numérica. Satisface $|u|=u$ si $u\ge0$ y $|u|=-u$ si $u<0$; por ejemplo $|5|=5$ y $|-5|=5$. El gráfico de $|x-h|+k$ consiste en dos rayos que comienzan desde el vértice $(h,k)$, con la pendiente $-1$ a la izquierda y $1$ a la derecha. A una distancia $d$ de la coordenada horizontal $h$ del vértice, $|x-h|+k$ excede de $k$ por $d$, mientras que la parábola $(x-h)^2+k$ excede de $k$ por $d^2$.
:::

:::definizione{#radici-reciproci titolo="Raíces y proporcionalidad inversa"}
La **raíz cuadrada** $\sqrt x$ de un número $x\ge0$ es el número no negativo cuyo cuadrado es $x$; por ejemplo $\sqrt9=3$. La función $y=\sqrt x$ tiene dominio e imagen $[0,+\infty)$, es estrictamente creciente, es decir, su gráfico se eleva de izquierda a derecha, y pasa a través de $(0,0)$, $(1,1)$ y $(4,2)$. La raíz cúbica $\sqrt[3]x$ es el número cuyo cubo es $x$ y la función $y=\sqrt[3]x$ tiene dominio e imagen $\mathbb R$.

Dos cantidades $x$ y $y$ están en **proporcionalidad inversa** cuando su producto es constante, $xy=k$ con $k\ne0$, es decir, $y=\dfrac kx$ con $x\ne0$. Para $k=12$ los puntos $(2,6)$, $(3,4)$ y $(6,2)$ pertenecen al gráfico, porque en cada uno de ellos el producto de las coordenadas es $12$. Para $k>0$ las coordenadas tienen el mismo signo, y, por tanto, el gráfico tiene una rama en el primer cuadrante, donde $x>0$ y $y>0$, y una en el tercero, donde $x<0$ y $y<0$.

Una **asíntota** es una recta a la que los puntos de la gráfica se acercan cada vez más cuando el valor absoluto de $x$ o de $y$ crece indefinidamente. Las asíntotas de $y=\dfrac kx$ son los dos ejes, y la curva no los encuentra. Con $k=12$, para $x=0{,}01$ se sigue que $y=1200$, un punto próximo al eje vertical; con $x=1200$ se sigue que $y=0{,}01$, un punto próximo al eje horizontal.

En la función $y=\dfrac1{x-h}+k$, la asíntota vertical es la línea $x=h$, donde $h$ es el número excluido del dominio. La asíntota horizontal es la línea $y=k$, porque para $x$ muy grande en valor absoluto la fracción está cerca de cero y la función está cerca de $k$. La figura muestra $y=\dfrac1{x-2}-1$, es decir, el gráfico de $y=\dfrac1x$ unidades desplazadas $2$ hacia la derecha y $1$ hacia abajo; las dos líneas discontinuas son sus asíntotas $x=2$ y $y=-1$. La curva tiene una rama a la izquierda y una a la derecha de la línea $x=2$; en $x=1$ es igual a $\dfrac1{-1}-1=-2$ y en $x=3$ es igual a $\dfrac11-1=0$.

::grafico{f="1/(x-2)-1" xmin=-3 xmax=7 ymin=-5 ymax=4 asintoti="x=2;y=-1" titolo="La traslación lleva las asíntotas a las rectas x = 2 e y = −1."}
:::

:::esempio{titolo="Datos y elección del modelo"}
El tipo de función se reconoce a partir de cómo la pregunta describe el cambio en la cantidad.

- Una cantidad comienza en $6$ y aumenta en $4$ unidades cada minuto. El aumento es el mismo cada minuto, y, por tanto, la función es afín con la pendiente $4$. Después de $t$ minutos la cantidad es igual a $6+4t$, y después de $3$ minutos es igual a $18$.
- Una cantidad comienza en $6$ y se duplica cada minuto. Cada minuto se multiplica por $2$, y, por tanto, después de $n$ minutos es igual a $6\cdot2^n$, y después de $3$ minutos es igual a $6\cdot8=48$. La variable $n$ está en el exponente, y, por tanto, la función es de tipo exponencial.
- Una ruta tiene $12$ kilómetros de largo. El tiempo es la relación de distancia a velocidad, y, por tanto, a una velocidad de $v$ kilómetros por hora, con $v>0$, el tiempo en horas es $\dfrac{12}{v}$. El tiempo y la velocidad son proporcionales inversamente, y a $4$ kilómetros por hora el viaje dura $3$ horas.
:::

## Transformaciones y simetrías

:::teorema{#trasformazioni titolo="Traslaciones y cambios de escala"}
Una **traslación** desplaza toda la gráfica sin deformarla. Un cambio de escala multiplica todas las coordenadas verticales, o todas las coordenadas horizontales, por el mismo número. Si $(u,v)$ pertenece al gráfico de $f$, es decir, $v=f(u)$, entonces los siguientes puntos pertenecen a los gráficos transformados:

- $(u,v+k)$ para $y=f(x)+k$, una traslación vertical en $k$, hacia arriba si $k>0$;
- $(u+h,v)$ para $y=f(x-h)$, una traslación horizontal por $h$, a la derecha si $h>0$;
- $(u,av)$ por $y=af(x)$, en el que las coordenadas verticales se multiplican por $a$;
- $\left(\dfrac{u}{b},v\right)$ para $y=f(bx)$, con $b\ne0$, en el que las coordenadas horizontales se dividen por $b$.

Las operaciones escritas fuera $f$ cambian las coordenadas verticales y las escritas dentro $f$ cambian las coordenadas horizontales. De hecho, la nueva función toma el valor $v$ cuando la expresión dentro de $f$ es igual a $u$; para $y=f(x-h)$ esto requiere $x-h=u$, es decir, $x=u+h$.

Por ejemplo, dejemos $f(4)=-2$ y $g(x)=f(x+3)-1$. La expresión dentro $f$ es igual a $4$ cuando es $x+3=4$, y, por tanto, para $x=1$. Entonces $g(1)=f(4)-1=-2-1=-3$. El punto $(4,-2)$ del gráfico de $f$ corresponde al punto $(1,-3)$ del gráfico de $g$, tres unidades más a la izquierda y una unidad más baja. Las dos operaciones actúan sobre coordenadas diferentes y ambas se aplican.
:::

:::esempio{titolo="Una parábola trasladada"}
La función $f(x)=(x-2)^2+1$ se obtiene a partir de $x^2$ sustituyendo $x$ por $x-2$ y sumando $1$. El gráfico de $y=x^2$ se traslada por tanto $2$ unidades hacia la derecha y $1$ unidades hacia arriba. El vértice $(0,0)$ se mueve al punto $(2,1)$ y el valor mínimo cambia de $0$ a $1$.

El ajuste $x=0$ da $f(0)=(0-2)^2+1=5$, y, por tanto, laintercepción vertical es el punto $(0,5)$. El valor mínimo $1$ es la coordenada vertical del vértice y el valor $5$ es la coordenada vertical de la intercepción; los dos valores coinciden solo cuando el vértice se encuentra en el eje vertical, como en $y=x^2$.

La figura marca el vértice $(0,0)$ de $y=x^2$, y el vértice $(2,1)$ y la intersección vertical $(0,5)$ de $y=(x-2)^2+1$.

::grafico{f="x^2;(x-2)^2+1" xmin=-2 xmax=5 ymin=-1 ymax=8 punti="0,0;2,1;0,5" titolo="El vértice y el punto de corte con el eje vertical permiten distinguir las dos parábolas."}
:::

:::definizione{#parita titolo="Funciones pares e impares"}
Las dos propiedades siguientes comparan el valor de la función en $x$ con su valor en el número opuesto $-x$, en un dominio simétrico alrededor de cero, es decir, un dominio que contiene $-x$ siempre que contenga $x$.

- Una función es **par** si $f(-x)=f(x)$ para todo $x$ del dominio, es decir, si toma el mismo valor en puntos opuestos. Su gráfico es simétrico sobre el eje vertical, es decir, si contiene $(x,y)$, también contiene $(-x,y)$.
- Una función es **impar** si $f(-x)=-f(x)$ para todo $x$ del dominio, es decir, si toma valores opuestos en puntos opuestos. Su gráfico es simétrico sobre el origen, es decir, si contiene $(x,y)$, también contiene $(-x,-y)$.

Para verificar la propiedad, sustitúyala por $-x$ en la fórmula. Para $f(x)=x^2+3$ se deduce que $f(-x)=(-x)^2+3=x^2+3=f(x)$, y, por tanto, la función es par. Para $f(x)=x^3-x$ se deduce que $f(-x)=-x^3+x=-(x^3-x)=-f(x)$, y, por tanto, la función es impar. La función $|x|$ también es par, y $\dfrac1x$ es impar en el dominio $x\ne0$.

Si una función impar se define en cero, el ajuste $x=0$ da $f(0)=-f(0)$, por tanto $2f(0)=0$ y $f(0)=0$.
:::

:::attenzione
La propiedad debe ser mantenida por *cada* $x$ en el dominio. Para $f(x)=x^3-x$ se deduce que $f(1)=0$ y $f(-1)=0$, y, por tanto, los valores en $1$ y en $-1$ coinciden. Sin embargo, la función no es uniforme, porque $f(2)=6$ y $f(-2)=-6$.
:::

## Monotonía, extremos y recorrido

:::definizione{#monotonia titolo="Funciones crecientes y decrecientes"}
Una función es **estrictamente creciente** en un intervalo cuando, a medida que $x$ aumenta dentro de ese intervalo, $f(x)$ también aumenta, es decir, el gráfico se eleva de izquierda a derecha. En símbolos, para cada par de números $a$ y $b$ en el intervalo, $a<b$ implica $f(a)<f(b)$. Está **estrictamente decreciente** cuando, a medida que aumenta $x$, el valor $f(x)$ disminuye, es decir, $a<b$ implica $f(a)>f(b)$. En ambos casos se dice que la función es **estrictamente monótona** en ese intervalo.

Si también se permite la igualdad, $f(a)\le f(b)$, la función es creciente en el sentido no estricto. Una función constante es aumentar en el sentido no estricto y no estrictamente. En el resto del capítulo, "creciente" y "disminuir" sin otra palabra significa estrictamente creciente y estrictamente decreciente.

Por ejemplo, $f(x)=(x-2)^2+1$ es decreciente en $(-\infty,2]$ y creciente en $[2,+\infty)$, porque $(x-2)^2$ es el cuadrado de la distancia de $x$ a $2$, que disminuye hasta que $x$ alcanza $2$ y después aumenta. Los valores son $f(0)=5$, $f(1)=2$, $f(2)=1$, $f(3)=2$, $f(4)=5$.

La monotonía compara dos valores entre sí y no determina su signo. La función $x-100$ aumenta incluso cuando es negativa; por ejemplo, en $x=1$ es igual a $-99$ y en $x=2$ es igual a $-98$, que es mayor que $-99$.
:::

:::definizione{#estremi titolo="Valores máximos y mínimos"}
El **mínimo absoluto** de una función en un dominio es el más pequeño de los valores que toma la función, es decir, un número $m=f(x_0)$ tal que $f(x)\ge m$ por cada $x$ en el dominio. El número $x_0$ en el que se alcanza el mínimo se llama un punto mínimo. El **máximo absoluto** es el mayor de los valores. Los máximos y mínimos se llaman *extremos*.

Para $f(x)=(x-2)^2+1$ en $\mathbb R$ el mínimo absoluto es $m=1$ y el punto mínimo es $x_0=2$. La respuesta a "¿dónde está el mínimo alcanzado?" es $x=2$; la respuesta a "¿cuál es el valor mínimo?" es $1$.

Los extremos dependen del dominio. La misma función en el intervalo $[3,5]$ es creciente, porque $[3,5]$ está contenida en $[2,+\infty)$. El mínimo se alcanza por tanto en el extremo izquierdo e igual a $f(3)=1+1=2$; el máximo se alcanza en el extremo derecho e igual a $f(5)=9+1=10$. El vértice no juega ningún papel, porque $2$ no pertenece a $[3,5]$. El gráfico se eleva sin interrupciones desde la altura $2$ hasta la altura $10$, y, por tanto, la función toma cada valor intermedio y la imagen es $[2,10]$.
:::

:::definizione{#estremi-relativi titolo="Extremos relativos y comparación local"}
Un **máximo relativo** es un valor $f(x_0)$ mayor o igual que los valores que la función toma en las entradas del dominio cercano a $x_0$. Un **mínimo relativo** es un valor menor o igual a los tomados en las entradas cercanas. Para un extremo relativo, la comparación se refiere solo a una región alrededor de $x_0$; para un extremo absoluto se refiere a todo el dominio.

Por ejemplo, que el gráfico de una función sea la línea discontinua, es decir, la línea hecha de segmentos consecutivos, que unen en orden los puntos $(-2,5)$, $(0,2)$, $(1,4)$ y $(3,1)$. El valor $4$, alcanzado en $x=1$, es un máximo relativo, porque el gráfico sube hasta $x=1$ y cae inmediatamente después; el máximo absoluto es en cambio $5$, alcanzado en $x=-2$. El valor $2$, alcanzado en $x=0$, es un mínimo relativo, porque el gráfico cae a $x=0$ y sube inmediatamente después; el mínimo absoluto es en cambio $1$, alcanzado en $x=3$. Un extremo relativo dentro del dominio se reconoce comparando los valores cercanos en ambos lados; el signo de la coordenada vertical no juega ningún papel.
:::

:::esempio{titolo="Recorrido y número de soluciones"}
El gráfico de $f(x)=(x+2)^2-1$ es una parábola con vértice $(-2,-1)$. El cuadrado $(x+2)^2$ toma cada valor no negativo, y, por tanto, la imagen es $[-1,+\infty)$.

Las soluciones de $f(x)=k$ son las coordenadas horizontales de los puntos donde la recta horizontal $y=k$ se encuentra con la parábola. La ecuación $(x+2)^2-1=k$ es equivalente a $(x+2)^2=k+1$.

- Si es $k>-1$, el lado derecho es positivo y hay dos soluciones. Para $k=3$ se tiene $(x+2)^2=4$, de modo que $x+2=2$ o $x+2=-2$, lo que da $x=0$ o $x=-4$.
- Si $k=-1$, se deduce que $(x+2)^2=0$ y hay exactamente una solución, $x=-2$, la coordenada horizontal del vértice.
- Si es $k<-1$, el lado derecho es negativo, y, por tanto, la ecuación no tiene soluciones.

La ecuación tiene soluciones exactamente cuando $k$ pertenece a la imagen. El número de soluciones es el número de estos puntos de encuentro, y, por tanto, se cuenta en el gráfico sin calcular las raíces cada vez.
:::

## Exponenciales y modelos de crecimiento

:::definizione{#esponenziale titolo="Función exponencial"}
Una **función exponencial** tiene la variable $x$ en el exponente: $f(x)=a^x$. El número $a$ se llama **base** y satisface $a>0$ y $a\ne1$. Para el $a=2$ el resultado es la siguiente tabla.

| $x$ | $-2$ | $-1$ | $0$ | $1$ | $2$ | $3$ |
|---|---|---|---|---|---|---|
| $2^x$ | $\dfrac14$ | $\dfrac12$ | $1$ | $2$ | $4$ | $8$ |

Cada vez que $x$ aumenta en $1$, el valor se multiplica por la base. Un exponente negativo denota el recíproco de la potencia con el exponente positivo, y, por tanto, $2^{-2}=\dfrac1{2^2}=\dfrac14$. Para $a>1$ un exponente negativo da por tanto un valor entre cero y uno, que es positivo.

Las siguientes propiedades se mantienen para cada base.

- El dominio es $\mathbb R$ y la imagen es $(0,+\infty)$. Todos los valores son positivos, y, por tanto, ecuaciones como $a^x=0$ y $a^x=-3$ no tienen soluciones.
- Se deduce que $a^0=1$, y, por tanto, el gráfico pasa a través de $(0,1)$.
- Si $a>1$ la función es estrictamente creciente; si $0<a<1$ es estrictamente decreciente.
- El eje horizontal $y=0$ es una asíntota; por ejemplo $2^{-10}=\dfrac1{1024}$ está cerca de cero.

Dado que $a^{-x}=\left(\dfrac1a\right)^x$, la función con base $\dfrac1a$ toma en $x$ el valor que la que tiene base $a$ toma en $-x$. Por tanto, los dos gráficos son simétricos alrededor del eje vertical. En la figura, la curva $y=2^x$ se eleva de izquierda a derecha y la curva $y=2^{-x}=\left(\dfrac12\right)^x$ cae. Las dos curvas se encuentran en $(0,1)$ y permanecen por encima del eje horizontal.

::grafico{f="2^x;2^(-x)" xmin=-3 xmax=3 ymin=-0.5 ymax=8 titolo="Las bases recíprocas dan lugar a gráficas simétricas respecto al eje vertical."}
:::

:::teorema{#equazioni-esponenziali titolo="Comparación de exponenciales"}
La función $a^x$ es estrictamente monotónica, y, por tanto, asigna diferentes valores a diferentes exponentes. Por tanto, $a^u=a^v$ es equivalente a $u=v$. Para resolver una ecuación exponencial, escriba ambos lados como potencias de la misma base y equipare los exponentes. En la ecuación $4^x=8$, la base común es $2$. Se deduce que $4^x=(2^2)^x=2^{2x}$ y $8=2^3$, y, por tanto, la ecuación se convierte en $2^{2x}=2^3$. Igualar los exponentes da $2x=3$, y, por tanto, $x=\dfrac32$.

En las desigualdades la dirección depende de la base.

- Si $a>1$, la función es creciente y $a^u>a^v$ es equivalente a $u>v$.
- Si es $0<a<1$, la función es decreciente y $a^u>a^v$ es equivalente a $u<v$, con la dirección invertida. Por ejemplo, $\left(\dfrac12\right)^x>\dfrac14=\left(\dfrac12\right)^2$ da $x<2$.

Cuando se producen ambos $a^{2x}$ y $a^x$, se establece $u=a^x$. Entonces $a^{2x}=(a^x)^2=u^2$ y la ecuación contiene solo $u$, con la condición $u>0$. En la ecuación $4^x-5\cdot2^x+4=0$, el ajuste $u=2^x$ da $u^2-5u+4=0$, u $(u-1)(u-4)=0$, y, por tanto, $u=1$ o $u=4$. A partir de $2^x=1=2^0$ el resultado es $x=0$, y a partir de $2^x=4=2^2$ el resultado es $x=2$.
:::

:::esempio{titolo="Porcentajes sucesivos y reducción a la mitad"}
Una cantidad que comienza en $N_0$ y se multiplica por el mismo número $r>0$ en cada intervalo de tiempo es igual a $N_n=N_0r^n$ después de $n$ intervalos.

Aumentar una cantidad por $10\%$ significa multiplicarla por $1+\dfrac{10}{100}=1{,}1$. Una cantidad que es igual a $200$ y crece en $10\%$ en cada intervalo es igual a $200\cdot1{,}1=220$ después del primer intervalo y $220\cdot1{,}1=242$ después del segundo, de acuerdo con $200\cdot1{,}1^2=242$. El primer aumento es $20$ y el segundo es $22$, porque el segundo es $10\%$ del valor que ya ha aumentado.

El **período de semidesintegración** es el tiempo que tarda una cantidad en reducirse a la mitad. Supongamos que una masa de $160\,\mathrm g$ mitades cada $3$ horas. En $t$ horas hay $\dfrac t3$ intervalos de división a la mitad, y en cada intervalo la masa se multiplica por $\dfrac12$. El modelo es $M(t)=160\left(\dfrac12\right)^{\frac t3}$, con $t\ge0$ en horas y $M$ en gramos. Después de $9$ horas, el exponente es igual a $\dfrac93=3$ y $M(9)=160\cdot\dfrac18=20\,\mathrm g$. El exponente cuenta los intervalos de $3$ horas, y, por tanto, el tiempo se sustituye en horas.
:::

## Logaritmos y ecuaciones logarítmicas

:::definizione{#logaritmo titolo="El logaritmo como exponente"}
El **logaritmo** a base $a$ de un número $b$ es el exponente al que se eleva $a$ para obtener $b$, y se escribe $\log_a b$. Por ejemplo, el $\log_2 8=3$, porque el $2^3=8$. En símbolos, $\log_a b=c$ es equivalente a $a^c=b$, y, por tanto, $a^{\log_a b}=b$.

La base cumple $a>0$ y $a\ne1$. El argumento $b$ debe ser positivo, porque las potencias $a^c$ son todos positivos. Por cada base se sigue que $\log_a1=0$, porque $a^0=1$, y $\log_a a=1$, porque $a^1=a$.

Un logaritmo es un exponente, y, por tanto, es cualquier número real, incluyendo uno negativo. Para calcular $\log_3\dfrac1{27}$, escriba $\dfrac1{27}=\dfrac1{3^3}=3^{-3}$, y, por tanto, $\log_3\dfrac1{27}=-3$. Con una base mayor que $1$, el logaritmo es negativo para argumentos entre $0$ y $1$.

La función logarítmica $y=\log_a x$ tiene dominio $(0,+\infty)$ e imagen $\mathbb R$. Es la inversa de la función exponencial de la misma base. Por ejemplo, la exponencial asigna el valor $2^3=8$ al exponente $3$, y el logaritmo asigna el exponente $3$ al valor $8$. Al igual que la función exponencial, es estrictamente creciente si $a>1$ y estrictamente decreciente si $0<a<1$.

El símbolo $\ln$ indica el **logaritmo natural**, es decir, el logaritmo cuya base es el número $e$, cuyo valor es aproximadamente $2{,}718$; dado que $e>1$, la función $\ln x$ es creciente.
:::

:::teorema{#proprieta-logaritmi titolo="Propiedades de los logaritmos"}
Sean $a>0$, $a\ne1$ y $u,v>0$. El logaritmo de un producto es la suma de los logaritmos, el logaritmo de un cociente es la diferencia de los logaritmos, y el exponente del argumento se mueve delante del logaritmo como un factor:
$$
\log_a(uv)=\log_a u+\log_a v,\qquad
\log_a\frac uv=\log_a u-\log_a v,
$$
$$
\log_a(u^r)=r\log_a u.
$$
La propiedad del producto se deriva de la regla de potencia $a^p a^q=a^{p+q}$. Hacer $p=\log_a u$ y $q=\log_a v$, es decir, $a^p=u$ y $a^q=v$. $uv=a^{p+q}$ y, por tanto, $\log_a(uv)=p+q$. Las otras dos propiedades siguen de la misma manera las reglas para un cociente y para una potencia de una potencia.

Por ejemplo, $\log_2 6+\log_2\dfrac43=\log_2\left(6\cdot\dfrac43\right)=\log_2 8=3$.

La fórmula de cambio de base expresa un logaritmo a cualquier base en términos de logaritmos naturales: $\log_a b=\dfrac{\ln b}{\ln a}$. El denominador es distinto de cero porque $a\ne1$.

La función $\ln(x^2)$ se define para cada $x\ne0$, porque $x^2>0$. Dado que $x^2=|x|^2$ y $|x|>0$, se deduce que $\ln(x^2)=2\ln|x|$ por cada $x\ne0$. La expresión $2\ln x$ se define solo para $x>0$.
:::

:::attenzione
No hay ninguna propiedad análoga para el logaritmo de una suma; por ejemplo $\log_2(4+4)=\log_28=3$, mientras que $\log_24+\log_24=2+2=4$.

Cuando dos logaritmos se combinan en uno, las condiciones de positividad en los dos argumentos originales permanecen. El producto $x(x-2)$ es también positivo para $x=-2$, donde es igual a $8$, pero en $x=-2$ los logaritmos $\log_2x$ y $\log_2(x-2)$ no están definidos.
:::

:::esempio{#equazioni-logaritmiche titolo="Ecuaciones con comprobación del dominio"}
En la ecuación $\log_2x+\log_2(x-2)=3$ los dos argumentos deben ser positivos, y, por tanto, $x>0$ y $x-2>0$, dando $x>2$. Por la propiedad del producto la ecuación se convierte en $\log_2\big(x(x-2)\big)=3$ y, por la definición de logaritmo, $x(x-2)=2^3=8$. Esto da $x^2-2x-8=0$, o $(x-4)(x+2)=0$, y, por tanto, $x=4$ u $x=-2$. Solo $4$ satisface $x>2$, y, por tanto, la solución es $x=4$. Como comprobación, $\log_24+\log_22=2+1=3$.

En la desigualdad $\log_{\frac13}(x-1)>-1$ el argumento debe ser positivo, y, por tanto, $x>1$. Dado que $\left(\dfrac13\right)^{-1}=3$, se deduce que $-1=\log_{\frac13}3$ y la desigualdad se convierte en $\log_{\frac13}(x-1)>\log_{\frac13}3$. La base es menor que $1$, y, por tanto, el logaritmo es decreciente y, al pasar a los argumentos, la dirección se invierte. Esto da $x-1<3$, y, por tanto, $x<4$. Las dos condiciones $x>1$ y $x<4$ se mantienen juntas, y, por tanto, la solución es $1<x<4$.
:::

## Composición de funciones y funciones inversas

:::definizione{#composizione titolo="Composición de funciones y su dominio"}
**Componer** dos funciones significa aplicarlas una tras otra, y, por tanto, que el valor producido por la primera se convierte en la entrada de la segunda. La función que se aplica $g$ primero y luego $f$ se escribe $f\circ g$, se lee "$f$ compuesto con $g$" y se define por $(f\circ g)(x)=f(g(x))$. Con $f(x)=x^2$ y $g(x)=x+1$, para $x=3$ se sigue que $g(3)=4$ y $f(4)=16$, y, por tanto, $(f\circ g)(3)=16$. Por cada $x$, $(f\circ g)(x)=(x+1)^2$.

El orden importa. En el orden opuesto se sigue que $(g\circ f)(x)=g(x^2)=x^2+1$, y para $x=3$ esto da $10$. Las dos expresiones son iguales cuando $x^2+2x+1=x^2+1$, es decir, solo para $x=0$.

El dominio de $f\circ g$ consiste en el $x$ en el dominio de $g$ para el cual el valor $g(x)$ pertenece al dominio de $f$. Con $f(u)=\sqrt u$ y $g(x)=6-3x$ la función compuesta es $\sqrt{6-3x}$. La función $g$ se define para cada $x$, mientras que $f$ requiere una entrada no negativa, y, por tanto, $6-3x\ge0$, dando $x\le2$.

En la suma $f+g$ y en el producto $fg$, $f(x)$ y $g(x)$ se calculan en la misma entrada $x$ y luego se suman o multiplican los dos valores; estas operaciones son diferentes de la composición. Con $f(x)=x^2$ y $g(x)=x+1$ se deduce que $(f+g)(3)=9+4=13$, mientras que $(f\circ g)(3)=16$.
:::

:::definizione{#inversa titolo="Inyectividad y funciones inversas"}
Una función es **inyectiva** si a elementos distintos siempre les corresponden imágenes distintas. Una función estrictamente monótona es inyectiva.

Si $f$ es inyectiva, a cada valor $y$ de la imagen le corresponde un único elemento $x$ del dominio. La **función inversa**, escrita $f^{-1}$, asigna esa entrada a cada $y$ en la imagen de $f$, es decir, $f^{-1}(y)=x$ es equivalente a $f(x)=y$. El dominio de $f^{-1}$ es la imagen de $f$ y la imagen de $f^{-1}$ es el dominio de $f$.

Para encontrar el inverso, escriba $y=f(x)$ y resuelva para $x$. Para $f(x)=4x-1$, comenzando desde $y=4x-1$ el resultado es $y+1=4x$ y luego $x=\dfrac{y+1}{4}$. Por tanto, $f^{-1}(y)=\dfrac{y+1}{4}$. Como comprobación, $f(2)=7$ y $f^{-1}(7)=\dfrac{7+1}{4}=2$. La notación $f^{-1}$ indica la función inversa; la recíproca $\dfrac1{f(x)}$ es una operación diferente. Dado que $f(7)=4\cdot7-1=27$, se deduce que $\dfrac1{f(7)}=\dfrac1{27}$, mientras que $f^{-1}(7)=2$.

Si $(x,y)$ es un punto del gráfico de $f$, entonces $(y,x)$ es un punto del gráfico de $f^{-1}$. Dos puntos con sus coordenadas intercambiadas son simétricos alrededor de la línea $y=x$, y, por tanto, los gráficos de $f$ y $f^{-1}$ son simétricos alrededor de esa línea.
:::

:::esempio{titolo="Restricción de una función no inyectiva"}
La función $f(x)=x^2$ en $\mathbb R$ no es inyectiva, porque $f(2)=f(-2)=4$. Para obtener una función con un inverso, el dominio está **restringido**, es decir, la misma fórmula se considera en una parte del dominio donde la función es inyectiva.

- En $[0,+\infty)$ la función $x^2$ es estrictamente creciente. De $y=x^2$ con $x\ge0$ el resultado es $x=\sqrt y$, y, por tanto, la inversa es la raíz cuadrada.
- En el $(-\infty,0]$ es estrictamente decreciente. De $y=x^2$ con $x\le0$ el resultado es $x=-\sqrt y$; por ejemplo $f(-3)=9$ y $-\sqrt9=-3$.

En ambos casos la inversa tiene dominio $[0,+\infty)$, que es la imagen de $x^2$. El signo delante de la raíz depende de la parte del dominio que se ha mantenido.

La figura muestra las curvas $y=x^2$ y $y=\sqrt x$ y la línea $y=x$, con la misma unidad en ambos ejes. Las dos curvas son simétricas alrededor de la línea; por ejemplo, $(2,4)$ pertenece a $y=x^2$ y $(4,2)$ a $y=\sqrt x$.

::grafico{f="x^2;sqrt(x);x" uguale=1 xmin=0 xmax=4 ymin=0 ymax=4 titolo="La función cuadrado en el semieje positivo y la función raíz cuadrada son inversas entre sí."}
:::
