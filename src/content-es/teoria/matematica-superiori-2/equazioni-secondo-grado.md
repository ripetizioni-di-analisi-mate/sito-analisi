---
titolo: "Ecuaciones de segundo grado"
sommario: "Fórmula general, discriminante, relaciones de Viète, dominio y elección de las raíces en los problemas."
---

## Forma general y significado de las raíces

:::definizione{#forma titolo="Coeficientes y soluciones"}
Una **ecuación de segundo grado** es una ecuación polinómica en la que, una vez reducidos los términos semejantes, la mayor potencia de la incógnita $x$ es la segunda. Al efectuar las operaciones, siempre se puede reducir a la **forma general**
$$
ax^2+bx+c=0\qquad\text{con } a\ne0,
$$
donde $a$, $b$ y $c$ son números reales llamados **coeficientes**.

- $a$ es el coeficiente de $x^2$, también llamado coeficiente principal.
- $b$ es el coeficiente de $x$, llamado coeficiente lineal.
- $c$ es el término independiente, es decir, el número que no multiplica a la incógnita.

La condición $a\ne0$ es necesaria porque, si $a=0$, desaparece el término en $x^2$ y la ecuación pasa a ser de primer grado si el coeficiente lineal es distinto de cero. El primer miembro $ax^2+bx+c$ es un polinomio de segundo grado. Cuando tiene tres términos, también se llama trinomio.

Para identificar $a$, $b$ y $c$ se desarrollan los productos, se pasan todos los términos al primer miembro (a la izquierda del signo igual) y se suman los del mismo grado. El signo forma parte del coeficiente. Por ejemplo, en $x^2-7=0$ se tiene $a=1$, $b=0$, $c=-7$. Por tanto, si falta un término, su coeficiente es cero. Si se cancelan los términos en $x^2$, el grado se determina después de la cancelación. Por ejemplo, $(x+1)^2=x^2+3$ se convierte en $x^2+2x+1=x^2+3$, es decir, $2x-2=0$, que es de primer grado.

Una **raíz** (o solución) real es un valor de $x$ para el que el polinomio vale cero. Las soluciones se reúnen en el conjunto de soluciones, que se escribe $S=\{\ldots\}$. Si no hay ninguna, se escribe $S=\varnothing$ (conjunto vacío). Dos ecuaciones que tienen las mismas soluciones se llaman **equivalentes** y entre ellas se escribe el símbolo $\iff$, que se lee «equivale a». Si la ecuación procede de una fracción o de un problema en el que las medidas están sujetas a restricciones, el valor también debe pertenecer al dominio inicial, es decir, al conjunto de valores de $x$ para los que tiene sentido la ecuación de partida.
:::

:::esempio{titolo="Una igualdad como intersección de dos gráficas"}
En $x(x+1)=12$ se desarrolla el producto y se resta $12$ de ambos miembros.
$$
x^2+x=12\iff x^2+x-12=0,
$$
con $a=1$, $b=1$ y $c=-12$. Como $(x+4)(x-3)=x^2+x-12$, las raíces son $-4$ y $3$. En efecto, $(-4)\cdot(-3)=12$ y $3\cdot4=12$.

En un punto del plano, la abscisa es la coordenada horizontal y la ordenada, la vertical. La gráfica de $y=x^2+x$ es una curva en forma de U llamada **parábola**. La gráfica de $y=12$ es una recta horizontal. En los puntos de intersección, las dos ordenadas valen $12$ y las abscisas de esos puntos son $-4$ y $3$. Al reducir la ecuación se ha restado $12$ a cada ordenada de la primera gráfica, por lo que, para esas mismas abscisas, el polinomio $x^2+x-12$ vale cero. Por tanto, las soluciones también se pueden interpretar como los ceros del nuevo polinomio.

::grafico{f="x^2+x;12" legenda="y=x^2+x;y=12" xmin=-5 xmax=4 ymin=-2 ymax=17 punti="-4,12,pieno;3,12,pieno" segmenti="-4,0,-4,12;3,0,3,12" titolo="Las soluciones son las abscisas −4 y 3 de los dos puntos de intersección"}
:::

## Ecuaciones incompletas puras y mixtas

::::teorema{#incomplete titolo="Cómo aprovechar la ausencia de un término"}
Una ecuación de segundo grado a la que le falta un término se puede resolver sin la fórmula general.

- Si $b=0$ (falta el término en $x$), la ecuación se llama **pura**. De $ax^2+c=0$ se obtiene $x^2=-\dfrac ca$.
- Si $c=0$ (falta el término independiente), la ecuación se llama **mixta**. Al sacar $x$ como factor común se obtiene $x(ax+b)=0$.
:::dimostrazione
Ecuación pura. Se resta $c$ y se divide entre $a$, que es distinto de cero, con lo que se obtiene $x^2=-\dfrac ca$. Se representa el segundo miembro por $u$. La raíz cuadrada $\sqrt u$ de un número $u>0$ es el número positivo cuyo cuadrado es $u$.

- Si $u>0$, las raíces son $\sqrt u$ y $-\sqrt u$, porque ambos cuadrados valen $u$. Se escribe de forma abreviada $x=\pm\sqrt u$ («más o menos la raíz cuadrada de $u$»).
- Si $u=0$, el único valor es cero.
- Si $u<0$, no hay raíces reales, porque el cuadrado de un número real nunca es negativo.

Ecuación mixta. Según la **propiedad del producto nulo**, un producto de números reales vale cero si y solo si al menos uno de sus factores vale cero. Por tanto, de $x(ax+b)=0$ se deduce que $x=0$ o $ax+b=0$. De la segunda ecuación se obtiene $ax=-b$, es decir, $x=-\dfrac ba$. Si además $b=0$, los dos valores coinciden.
:::
::::

:::esempio{titolo="Dos raíces opuestas y comprobación exacta"}
En $3x^2=18$ se divide entre $3$ y se obtiene $x^2=6$, de donde $x=\pm\sqrt6$. Las dos raíces son opuestas, es decir, tienen el mismo valor absoluto y distinto signo. El valor absoluto $|x|$ es la distancia de $x$ a cero. Como $\sqrt{x^2}=|x|$, de $x^2=6$ se deduce que $|x|=\sqrt6$.

Para situar las raíces se compara $6$ con los cuadrados $2^2=4$ y $3^2=9$. Como $4<6<9$, el valor absoluto de cada raíz está entre $2$ y $3$. Al sustituir cualquiera de las dos raíces en la ecuación inicial se obtiene $3(\pm\sqrt6)^2=3\cdot6=18$. El signo menos da la segunda solución. En la gráfica, los dos puntos son simétricos respecto al eje vertical. Un valor redondeado como $2{,}45$ sirve para situar las raíces en la gráfica. Para la comprobación exacta se utiliza el radical $\sqrt6$.

::grafico{f="3*x^2;18" legenda="y=3x^2;y=18" xmin=-3.2 xmax=3.2 ymin=-2 ymax=24 punti="-2.449489743,18,pieno;2.449489743,18,pieno" titolo="Las dos abscisas son opuestas y tienen el mismo cuadrado"}
:::

:::esempio{titolo="Cómo conservar la raíz cero"}
En $3x^2+2x=0$ los dos términos tienen en común el factor $x$. Se saca $x$ como factor común y se obtiene $x(3x+2)=0$. Por la propiedad del producto nulo, $x=0$ o $3x+2=0$. De la segunda igualdad se obtiene $x=-\dfrac23$. Por tanto, las dos raíces distintas son $0$ y $-\dfrac23$.

Solo se puede dividir directamente entre $x$ si $x\ne0$, y el caso que se excluye es precisamente una solución. Por eso, al dividir solo se obtendría $-\dfrac23$. La gráfica de $y=3x^2+2x$ corta al eje horizontal en dos puntos. En el origen se anula el primer factor $x$ y en el punto de abscisa $-\dfrac23$ se anula el segundo factor $3x+2$.

::grafico{f="3*x^2+2*x" xmin=-1.4 xmax=0.7 ymin=-0.55 ymax=2.4 punti="-0.666666667,0,pieno;0,0,pieno" etichette="-0.79,-0.2,−2⁄3" titolo="Al sacar factor común se ven los dos ceros"}
:::

## Fórmula general

::::teorema{#formula titolo="Completar el cuadrado"}
Sea $ax^2+bx+c=0$ con $a\ne0$. El número
$$
\Delta=b^2-4ac
$$
se llama **discriminante** y se representa con la letra griega $\Delta$, que se lee «delta». Si $\Delta\ge0$, las raíces son
$$
x_1=\frac{-b+\sqrt\Delta}{2a},\qquad x_2=\frac{-b-\sqrt\Delta}{2a},
$$
y se pueden escribir juntas como $x=\dfrac{-b\pm\sqrt\Delta}{2a}$ (**fórmula general**). Si $\Delta<0$, no hay raíces reales.
:::dimostrazione
La idea es transformar el primer miembro en el cuadrado de un binomio, recordando que $(p+q)^2=p^2+2pq+q^2$.

Se resta $c$ de ambos miembros, se multiplican los dos por $4a$ y luego se suma $b^2$ a ambos.

$$
\begin{aligned}
ax^2+bx&=-c\\[6pt]
4a^2x^2+4abx&=-4ac\\[6pt]
4a^2x^2+4abx+b^2&=b^2-4ac.
\end{aligned}
$$

El primer miembro es el cuadrado de $2ax+b$, porque $(2ax)^2=4a^2x^2$ y el doble del producto es $2\cdot2ax\cdot b=4abx$. Por tanto, se obtiene
$$
(2ax+b)^2=\Delta.
$$

La multiplicación por $4a$ se deshace dividiendo entre $4a$, que es distinto de cero, por lo que las soluciones no cambian. El cuadrado de un número real nunca es negativo, así que, si $\Delta<0$, no hay soluciones. Si $\Delta\ge0$, el número $2ax+b$ vale $\sqrt\Delta$ o $-\sqrt\Delta$. Al restar $b$ se obtiene $2ax=-b\pm\sqrt\Delta$ y al dividir entre $2a$ se obtiene la fórmula. Si $\Delta=0$, los dos signos dan el mismo valor.
:::
::::

:::esempio{titolo="Raíces exactas y signos"}
En $3x^2-2x-2=0$ los coeficientes son $a=3$, $b=-2$, $c=-2$. El discriminante es
$$
\Delta=(-2)^2-4\cdot3\cdot(-2)=4+24=28.
$$
Como $28=4\cdot7$, se tiene $\sqrt{28}=2\sqrt7$ y la fórmula da
$$
x=\frac{2\pm2\sqrt7}{6}=\frac{1\pm\sqrt7}{3},
$$
tras dividir el numerador y el denominador entre $2$. El número $28$ no es un cuadrado perfecto (el cuadrado de un entero), por lo que $\sqrt{28}$ es irracional y las raíces se dejan en esta forma exacta. Como $\sqrt7>1$, el numerador $1+\sqrt7$ es positivo y $1-\sqrt7$ es negativo, de modo que una raíz es positiva y la otra negativa.

Para comprobar los cálculos se utiliza el cuadrado completado en la demostración, donde $2ax+b=6x-2$. Si $x=\dfrac{1\pm\sqrt7}{3}$, entonces $6x-2=2(1\pm\sqrt7)-2=\pm2\sqrt7$ y en ambos casos $(6x-2)^2=4\cdot7=28$.
:::

:::osservazione{titolo="Fórmula reducida cuando el coeficiente lineal es par"}
Si $b$ es par, se escribe $b=2d$, es decir, $d$ es la mitad de $b$. El discriminante se convierte en
$$
\Delta=4d^2-4ac=4(d^2-ac).
$$
Cuando $d^2-ac\ge0$ se tiene $\sqrt{4(d^2-ac)}=2\sqrt{d^2-ac}$, por lo que en el numerador de la fórmula el factor $2$ aparece tanto en $-2d$ como en la raíz. Al simplificarlo con el $2$ de $2a$ se obtiene
$$
x=\frac{-d\pm\sqrt{d^2-ac}}{a}.
$$
En $2x^2+8x+6=0$ se tiene $d=4$. Resulta que $d^2-ac=16-12=4$, por lo que $x=\dfrac{-4\pm2}{2}$, es decir, $-1$ y $-3$. El cálculo directo, con $\Delta=64-48=16$, da las mismas raíces.
:::

## Discriminante, vértice y raíz doble

::::teorema{#discriminante titolo="Cómo determinar el número de intersecciones"}
El signo del discriminante indica cuántas raíces reales hay.

- Si $\Delta>0$, hay dos raíces reales distintas.
- Si $\Delta=0$, hay una única raíz real, $-\dfrac b{2a}$, que es **doble**.
- Si $\Delta<0$, ninguna raíz es real.

Una raíz es doble cuando el polinomio contiene dos veces el factor que la origina, como ocurre con $x-4$ en $(x-4)^2$. También se dice que tiene **multiplicidad** dos. Una raíz que procede de un factor que aparece una sola vez se llama simple.
:::dimostrazione
La gráfica de $y=ax^2+bx+c$ es una parábola. Se abre hacia arriba si $a>0$ y hacia abajo si $a<0$. Su **vértice** es el punto más bajo (si $a>0$) o el más alto (si $a<0$) y la recta vertical que pasa por el vértice es el **eje de simetría**.

Al desarrollar el cuadrado se comprueba que
$$
a\left(x+\frac b{2a}\right)^2-\frac{\Delta}{4a}=ax^2+bx+\frac{b^2}{4a}-\frac{b^2-4ac}{4a}=ax^2+bx+c.
$$
El cuadrado vale cero para $x=-\dfrac b{2a}$, por lo que el vértice tiene abscisa $-\dfrac b{2a}$ y ordenada $-\dfrac{\Delta}{4a}$.

- Cuando $\Delta=0$, el polinomio es $a\left(x+\dfrac b{2a}\right)^2$, es decir, un múltiplo del cuadrado de un factor de primer grado.
- Cuando $\Delta>0$, la ecuación equivale a $\left(x+\dfrac b{2a}\right)^2=\dfrac{\Delta}{4a^2}$, cuyo segundo miembro es positivo. El número $x+\dfrac b{2a}$ es la distancia con signo de $x$ al eje de simetría, por lo que hay dos abscisas, una a la derecha y otra a la izquierda del eje, a la misma distancia de él. Por eso el eje pasa por el punto medio entre las dos raíces, es decir, $-\dfrac b{2a}=\dfrac{x_1+x_2}{2}$.
- Si $\Delta<0$, el segundo miembro $\dfrac{\Delta}{4a^2}$ es negativo y la igualdad es imposible.
:::
::::

:::esempio{titolo="Cómo se desplaza el vértice al variar el término independiente"}
Los polinomios $x^2-4x+5$, $x^2-4x+4$ y $x^2-4x+3$ solo se diferencian en el término independiente y tienen el mismo eje $x=2$. Como $(x-2)^2=x^2-4x+4$, al completar el cuadrado se convierten en
$$
(x-2)^2+1,\qquad (x-2)^2,\qquad (x-2)^2-1.
$$
El cuadrado $(x-2)^2$ es mayor o igual que cero, por lo que cada polinomio alcanza su valor mínimo en $x=2$. Los mínimos son, respectivamente, $1$, $0$ y $-1$.

- En el primer caso, el mínimo es positivo y la parábola no corta al eje horizontal.
- En el segundo, el vértice toca el eje en $x=2$, que es una raíz doble.
- En el tercero, el mínimo es negativo y los ceros son $1$ y $3$, porque de $(x-2)^2=1$ se obtiene $x-2=\pm1$.

Las tres parábolas de la gráfica son la misma curva desplazada hacia arriba o hacia abajo (traslación vertical). Los tres resultados dependen únicamente de la altura del vértice.

::grafico{f="(x-2)^2+1;(x-2)^2;(x-2)^2-1" legenda="y=(x-2)^2+1;y=(x-2)^2;y=(x-2)^2-1" xmin=-0.6 xmax=4.7 ymin=-1.8 ymax=5.1 punti="1,0,pieno;2,0,pieno;3,0,pieno" titolo="Para estas parábolas con el mismo eje, la altura del vértice determina el número de raíces"}
:::

:::osservazione{titolo="Parábola abierta hacia abajo"}
Para $-x^2-2x-3=0$ se tiene $a=-1$, $b=-2$, $c=-3$ y, por tanto,
$$
\Delta=(-2)^2-4\cdot(-1)\cdot(-3)=4-12=-8.
$$
Al completar el cuadrado se obtiene $-x^2-2x-3=-(x^2+2x+1)-2=-(x+1)^2-2$. La curva $y=-(x+1)^2-2$ se abre hacia abajo porque $a<0$ y alcanza su máximo $-2$ en el vértice $V=(-1,-2)$. Por tanto, queda por completo por debajo del eje horizontal. En general, si el discriminante es negativo, todos los valores del polinomio tienen el signo de $a$.

Si hay dos raíces distintas, la distancia entre sus abscisas es $\dfrac{\sqrt\Delta}{|a|}$. Se obtiene restando los dos valores de la fórmula,
$$
\frac{-b+\sqrt\Delta}{2a}-\frac{-b-\sqrt\Delta}{2a}=\frac{2\sqrt\Delta}{2a}=\frac{\sqrt\Delta}{a},
$$
y tomando el valor absoluto, que hace que la distancia sea positiva incluso cuando $a<0$.

::grafico{f="-(x+1)^2-2" xmin=-3.8 xmax=1.8 ymin=-9.6 ymax=1.15 punti="-1,-2,pieno,V" titolo="El máximo es −2 y la parábola no llega al eje de abscisas"}
:::

:::osservazione{titolo="Cambiar la escala sin cambiar las raíces"}
Se multiplican todos los coeficientes por un número $\lambda\ne0$ (la letra griega se lee «lambda»). Las soluciones no cambian, porque al dividir entre $\lambda$ se recupera la ecuación inicial. El nuevo discriminante es
$$
(\lambda b)^2-4(\lambda a)(\lambda c)=\lambda^2b^2-4\lambda^2ac=\lambda^2\Delta.
$$
Como $\lambda^2>0$, el signo sigue siendo el mismo.

Por ejemplo, $x^2-5x+4=0$ tiene discriminante $25-16=9$ y raíces $1$ y $4$. Al multiplicar por $-2$ se obtiene $-2x^2+10x-8=0$, con discriminante $100-64=36=(-2)^2\cdot9$. Las raíces siguen siendo $1$ y $4$ y su distancia sigue siendo $3$, porque en el segundo caso $\dfrac{\sqrt{36}}{|-2|}=\dfrac62=3$. Por tanto, el valor del discriminante depende de la forma elegida, mientras que su signo y la distancia entre los ceros se mantienen.
:::

## Relaciones de Viète y construcción a partir de las raíces

::::teorema{#viete titolo="Suma, producto y factorización"}
Sean $x_1$ y $x_2$ (se leen «$x$ sub uno» y «$x$ sub dos») las raíces reales de $ax^2+bx+c=0$, contando dos veces la raíz doble. Se cumplen entonces las **relaciones de Viète**, que reciben su nombre del matemático francés François Viète.

$$
x_1+x_2=-\frac ba,\qquad x_1x_2=\frac ca.
$$

Además, el polinomio se factoriza como $a(x-x_1)(x-x_2)$.
:::dimostrazione
Caso de dos raíces distintas. Se considera la diferencia entre $ax^2+bx+c$ y $a(x-x_1)(x-x_2)$. En ambos polinomios, los términos en $x^2$ valen $ax^2$ y se cancelan, por lo que la diferencia es de la forma $mx+q$. Vale cero en $x_1$ y en $x_2$, porque en esos puntos se anulan los dos polinomios. Al restar las igualdades $mx_1+q=0$ y $mx_2+q=0$ se obtiene $m(x_1-x_2)=0$. Como $x_1\ne x_2$, se deduce que $m=0$ y, por tanto, también $q=0$. Así pues, la diferencia vale cero para todo $x$ y los dos polinomios coinciden.

Caso de una raíz doble. Al completar el cuadrado con $\Delta=0$ se obtiene $ax^2+bx+c=a(x-x_1)^2$ con $x_1=x_2=-\dfrac b{2a}$.

En ambos casos se desarrolla el producto.
$$
a(x-x_1)(x-x_2)=ax^2-a(x_1+x_2)x+ax_1x_2.
$$
Al comparar con $ax^2+bx+c$ los coeficientes de $x$ y los términos independientes se obtiene $b=-a(x_1+x_2)$ y $c=ax_1x_2$. Al dividir entre $a$ se obtienen las dos relaciones.
:::
::::

:::esempio{titolo="Raíces dadas y coeficiente principal"}
Se busca un polinomio de segundo grado con raíces $-1$ y $3$. Según la factorización $a(x-x_1)(x-x_2)$, se necesitan los factores $x+1$ y $x-3$. Un polinomio con coeficiente principal $1$ se llama **mónico**. En este caso es
$$
(x+1)(x-3)=x^2-3x+x-3=x^2-2x-3.
$$
Si el coeficiente principal debe ser $2$, se multiplica por $2$ y el trinomio buscado es $2x^2-4x-6$. Para cada abscisa, la ordenada de la segunda gráfica es el doble de la de la primera. Por tanto, ambas tienen los mismos ceros. En ambos casos, las relaciones dan la suma $2$ y el producto $-3$. En efecto, $-\dfrac{-4}{2}=2$ y $\dfrac{-6}{2}=-3$. Los cocientes $-\dfrac ba$ y $\dfrac ca$ no varían cuando se multiplican todos los coeficientes por el mismo número distinto de cero.

::grafico{f="(x+1)*(x-3);2*(x+1)*(x-3)" legenda="y=(x+1)(x-3);y=2(x+1)(x-3)" xmin=-2 xmax=4 ymin=-9 ymax=9 punti="-1,0,pieno;3,0,pieno" titolo="Al multiplicar todas las ordenadas por dos se conservan los ceros"}
:::

:::esempio{titolo="Cómo resolver el problema inverso de la suma y el producto"}
Se buscan dos números cuya suma sea $s$ y cuyo producto sea $p$. Si los números son $x_1$ y $x_2$, se cumple que
$$
(t-x_1)(t-x_2)=t^2-(x_1+x_2)t+x_1x_2=t^2-st+p,
$$
por lo que los dos números son las raíces de $t^2-st+p=0$. El discriminante $s^2-4p$ determina si existen dos números reales que cumplan esas condiciones.

- Para $s=5$ y $p=7$ se obtiene $25-28=-3<0$, por lo que no existe tal pareja.
- Para $s=-7$ y $p=10$ se obtiene $t^2+7t+10=(t+2)(t+5)$ y los dos números son $-2$ y $-5$.

También se puede calcular la suma de los cuadrados sin hallar cada uno de los valores. Como $(x_1+x_2)^2=x_1^2+2x_1x_2+x_2^2$, se tiene $x_1^2+x_2^2=s^2-2p$, que en el segundo caso vale $49-20=29$. En efecto, $4+25=29$. Cuando $s^2=4p$, el discriminante es cero y los dos números coinciden.
:::

:::esempio{titolo="Una raíz conocida determina la otra y un coeficiente"}
Se sabe que $3$ es raíz de $2x^2+bx-24=0$. El producto de las raíces es $\dfrac ca=\dfrac{-24}{2}=-12$, por lo que la otra raíz es $\dfrac{-12}{3}=-4$. La suma es $3+(-4)=-1$, de modo que $-\dfrac b2=-1$ y $b=2$.

Para comprobarlo se sustituye $3$ en la ecuación y se obtiene $2\cdot9+3b-24=0$, es decir, $3b=6$, que da el mismo coeficiente $b=2$. Al sustituir $3$ se determina $b$, mientras que la relación del producto permite hallar también la otra raíz sin utilizar la fórmula general. En este procedimiento se divide entre la raíz conocida, por lo que es necesario que sea distinta de cero.
:::

## Ecuaciones racionales y comprobación del dominio

::::teorema{#fratte titolo="Intersección del conjunto de candidatos con el dominio"}
En una **ecuación racional** como las que se estudian aquí, la incógnita aparece en el denominador de una fracción algebraica. Su dominio está formado por los valores de $x$ que no anulan ningún denominador. Las restricciones $x\ne\ldots$ se llaman **condiciones de existencia**. Para escribir el dominio se eliminan de $\mathbb R$ (el conjunto de los números reales) los valores excluidos, por ejemplo, $\mathbb R\setminus\{2\}$.

Una vez excluidos los ceros de los denominadores, se multiplican ambos miembros por un múltiplo común de los denominadores que sea distinto de cero en todo el dominio. Los valores que resuelven la ecuación así obtenida se llaman **candidatos**. Solo son soluciones los candidatos que pertenecen al dominio inicial.
:::dimostrazione
Para todo $x$ del dominio, el múltiplo común es distinto de cero, por lo que al dividir entre él se recupera la ecuación de partida. Las dos ecuaciones son, por tanto, equivalentes en el dominio. Fuera del dominio, al menos uno de los miembros de la ecuación inicial no está definido. En consecuencia, un candidato que anula un denominador no es solución, aunque satisfaga la ecuación sin fracciones.
:::
::::

:::esempio{titolo="Al simplificar un factor común sigue faltando un punto"}
En $\dfrac{x^2-5x+6}{x-2}=0$ el denominador se anula para $x=2$, por lo que se excluye $x=2$. Una fracción vale cero cuando el numerador es cero y el denominador es distinto de cero. El numerador se factoriza como $(x-2)(x-3)$ y sus ceros son $2$ y $3$. El primero queda excluido, por lo que solo queda $x=3$.

Para $x\ne2$ se simplifica el factor $x-2$ y el primer miembro se convierte en $x-3$. Por tanto, la gráfica es la recta $y=x-3$ sin el punto de abscisa $2$. En la figura, el punto $(2,-1)$ se representa con un círculo vacío y el único cero admisible corresponde al punto $(3,0)$. La comprobación en la ecuación original da $\dfrac{9-15+6}{3-2}=\dfrac01=0$.

::grafico{f="x-3" xmin=-0.6 xmax=5.4 ymin=-4 ymax=2.6 punti="2,-1,vuoto;3,0,pieno" titolo="La gráfica del primer miembro tiene un cero y le falta un punto"}
:::

:::esempio{titolo="Dos denominadores con un factor común"}
En la ecuación $\dfrac{x+1}{x-2}=\dfrac{18}{(x-2)(x+1)}$ quedan excluidos $2$ y $-1$, que anulan los denominadores. Se multiplican ambos miembros por $(x-2)(x+1)$, que contiene los dos denominadores como factores.
$$
\begin{aligned}
(x+1)^2&=18\\[6pt]
x+1&=\pm\sqrt{18}=\pm3\sqrt2\\[6pt]
x&=-1\pm3\sqrt2.
\end{aligned}
$$
Se ha utilizado la igualdad $\sqrt{18}=\sqrt{9\cdot2}=3\sqrt2$. Ninguna raíz es $-1$ porque en $-1$ el cuadrado $(x+1)^2$ vale cero en vez de $18$. Tampoco es raíz $2$, porque en $2$ el cuadrado vale $9$. Por tanto, ambas pertenecen al dominio. Como para esos valores la multiplicación se puede deshacer mediante una división, las dos raíces satisfacen también la ecuación inicial.
:::

## Parámetros y condiciones sobre las raíces

:::esempio{#parametri titolo="Cómo distinguir la disminución del grado del caso de discriminante nulo"}
Un **parámetro** es una letra, en este caso $k$, que representa un número fijo cuyo valor no se ha especificado. Se estudia cómo cambian las soluciones al variar $k$.

En $(k-1)x^2+x-1=0$ el coeficiente de $x^2$ es $k-1$, que se anula para $k=1$. Con $k=1$ se obtiene la ecuación $x-1=0$, de primer grado, cuya solución es $1$. Para $k\ne1$ la ecuación es de segundo grado con $a=k-1$, $b=1$ y $c=-1$, por lo que
$$
\Delta=1^2-4(k-1)(-1)=1+4(k-1)=4k-3.
$$

- Si $k<\dfrac34$, se tiene $\Delta<0$ y no hay raíces reales.
- Si $k=\dfrac34$, el discriminante es cero. La ecuación es $-\dfrac14x^2+x-1=0$ y al multiplicar por $-4$ se convierte en $x^2-4x+4=(x-2)^2=0$, con raíz doble $2$.
- Si $k>\dfrac34$ y $k\ne1$, hay dos raíces distintas.

Tanto para $k=1$ como para $k=\dfrac34$ hay una única solución, por motivos diferentes. En el primer caso, la parábola se ha convertido en una recta. En el segundo, toca el eje en un solo punto, llamado punto de tangencia.
:::

:::esempio{titolo="Condiciones para que haya dos raíces positivas y distintas"}
En $x^2-6x+k=0$ se tiene $a=1$, por lo que, según las relaciones de Viète, la suma de las raíces es $6$ y el producto es $k$. Deben cumplirse simultáneamente dos condiciones.
$$
\begin{cases}
\Delta=36-4k>0\\
k>0.
\end{cases}
$$
La primera condición garantiza que haya dos raíces reales distintas y da $4k<36$, es decir, $k<9$. Como el producto $k$ es positivo, las raíces deben tener el mismo signo, y como la suma $6$ es positiva, ese signo tiene que ser positivo. Se obtiene $0<k<9$, que también se puede expresar mediante el intervalo abierto $(0,9)$.

Los extremos se excluyen porque para $k=0$ una raíz es cero y para $k=9$ las raíces coinciden. Si $k<0$, las raíces tienen signos opuestos, ya que $36-4k>0$ y el producto es negativo. La figura representa los valores de $k$ en una recta orientada. El tramo entre $0$ y $9$ corresponde a los valores admisibles y los dos círculos vacíos indican los extremos excluidos.

::grafico{xmin=-1.4 xmax=10.6 ymin=-0.72 ymax=0.9 uguale=1 assi=0 vettori="-1.05,0,10.1,0" linee="0,0.28 9,0.28" segmenti="0,0,0,0.28;9,0,9,0.28" punti="0,0,vuoto;9,0,vuoto" etichette="-0.07,-0.33,0;8.93,-0.33,9;10.2,0.08,k" titolo="Los valores admisibles del parámetro están entre 0 y 9, con ambos extremos excluidos"}
:::

:::esempio{titolo="Cuando se anulan todos los coeficientes"}
En $(k-2)(x^2+x+1)=0$, si $k=2$, se anula todo el primer miembro y queda $0\cdot(x^2+x+1)=0$. La igualdad se cumple para cualquier número real. Una ecuación de este tipo se llama **identidad**. Solo para $k\ne2$ se puede dividir entre $k-2$ y obtener $x^2+x+1=0$, cuyo discriminante es $1-4=-3$ y que no tiene raíces reales. Así pues, al pasar de $k\ne2$ a $k=2$, la ecuación pasa de no tener ninguna solución a tener infinitas. Comprobar el coeficiente de $x^2$ antes de calcular el discriminante permite distinguir el caso de una identidad del de una raíz doble.
:::

## Problemas e interpretación de las soluciones

:::esempio{#problemi titolo="Elección de una medida físicamente posible"}
Un rectángulo tiene un área de $45\,\mathrm{cm}^2$ y su base mide $4\,\mathrm{cm}$ más que su altura. Si $h$ es la altura en centímetros, la base mide $h+4$ y del área se obtiene $h(h+4)=45$. La ecuación en su forma general y su forma factorizada son
$$
h^2+4h-45=0\iff(h-5)(h+9)=0.
$$
Los candidatos son $5$ y $-9$. Se elige $h=5$ porque las longitudes de los lados de un rectángulo son positivas. La base mide $5+4=9$ y la comprobación $5\cdot9=45$ da el área inicial, como en el rectángulo de $9\,\mathrm{cm}$ por $5\,\mathrm{cm}$ de la figura. El candidato $-9$ es una raíz de la ecuación, pero queda fuera del dominio del problema, es decir, del conjunto de valores que puede tomar una longitud.

::grafico{assi=0 uguale=1 xmin=-1.14 xmax=10.25 ymin=-1 ymax=5.9 poligoni="0,0 9,0 9,5 0,5" linee="0,0 9,0 9,5 0,5 0,0" etichette="4.17,-0.53,9 cm;-1.11,2.35,5 cm" titolo="La altura y la base admisibles dan un área de 45 cm²"}
:::

:::esempio{titolo="Área dada para un perímetro fijo"}
Un rectángulo tiene un perímetro de $28\,\mathrm{cm}$. El **semiperímetro**, es decir, la mitad del perímetro, es la suma de la base y la altura y vale $14\,\mathrm{cm}$. Para que el área sea $48\,\mathrm{cm}^2$, los dos lados deben sumar $14$ y su producto debe ser $48$, por lo que son las raíces de $t^2-14t+48=0$. El discriminante es $196-192=4$, de modo que $t=\dfrac{14\pm2}{2}$ y los lados miden $6$ y $8$, ambos valores positivos. Al intercambiarlos solo cambia el lado que se toma como base.

Si se pide un área de $50\,\mathrm{cm}^2$, el discriminante pasa a ser $196-200=-4$, por lo que ninguna pareja de números reales satisface las dos condiciones. En general, si el semiperímetro es $s$ y el área es $A$, la ecuación es $t^2-st+A=0$ y la condición $s^2-4A\ge0$ exige que $A\le\dfrac{s^2}{4}$. En el valor límite las raíces coinciden, por lo que el rectángulo de área máxima para un perímetro fijo es un cuadrado. Con $s=14$ el área máxima es $\dfrac{196}{4}=49\,\mathrm{cm}^2$.
:::

:::esempio{titolo="Una raíz anterior al inicio del modelo"}
Un modelo es una fórmula que describe un fenómeno real dentro de ciertos límites. La altura en metros de un objeto al cabo de $t$ segundos sigue el modelo $h(t)=-t^2+6t+7$, válido desde el lanzamiento ($t=0$) hasta que el objeto toca el suelo. Para hallar ese instante se resuelve $h(t)=0$. Como
$$
-(t-7)(t+1)=-(t^2-6t-7)=-t^2+6t+7,
$$
los candidatos son $-1$ y $7$. El primero es anterior al lanzamiento, por lo que queda fuera del dominio del modelo. El segundo indica que el objeto choca contra el suelo al cabo de $7$ segundos. Para $0\le t<7$, el factor $t-7$ es negativo y $t+1$ es positivo, por lo que su producto es negativo y $h(t)$, que es su opuesto, es positiva. Por tanto, $7$ es efectivamente el primer instante después del lanzamiento en que el objeto llega al suelo.
:::
