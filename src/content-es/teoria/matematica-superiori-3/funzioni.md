---
titolo: "Funciones, dominio y transformaciones de gráficas"
sommario: "Del dominio y la interpretación de gráficas a la composición de funciones, las funciones inversas y las transformaciones."
---

## Del dato al valor de la función

:::definizione{#valori titolo="Dominio, codominio e imágenes"}
Una **función** $f\colon A\to B$ asigna a cada elemento $x$ de $A$ un único elemento $f(x)$ de $B$. $A$ es el *dominio*, es decir, el conjunto de los valores de entrada admitidos. $B$ es el *codominio*, es decir, el conjunto del que se toman los resultados. El valor $f(x)$ es la **imagen** de $x$. El conjunto de todas las imágenes se denota por $f(A)$ y está contenido en $B$.
:::

:::esempio{titolo="Cómo leer una tabla en los dos sentidos"}
Sean $A=\{-2,0,2\}$ y $B=\{0,1,4,9\}$. La siguiente tabla describe la función $f(x)=x^2$ en $A$.

| $x$ | $-2$ | $0$ | $2$ |
|---|---|---|---|
| $f(x)$ | $4$ | $0$ | $4$ |

La imagen de $-2$ es $4$ porque $(-2)^2=4$. En cambio, para hallar las *preimágenes* de $4$ se parte de la segunda fila. El valor $4$ aparece debajo de dos abscisas, por lo que la ecuación $f(x)=4$ tiene dos soluciones en $A$. Como las únicas ordenadas de la tabla son $0$ y $4$, se tiene $f(A)=\{0,4\}$. Los números $1$ y $9$ pertenecen al codominio y quedan fuera del conjunto imagen.
:::

:::esempio{titolo="Sustitución por un número negativo"}
Para evaluar $f(x)=x^2-3x+1$ en $x=-2$, se sustituye cada $x$ por el número $-2$. Se obtiene
$$
\begin{aligned}
f(-2)&=(-2)^2-3(-2)+1\\[4pt]
&=4+6+1\\[4pt]
&=11 .
\end{aligned}
$$
Se eleva al cuadrado todo el número que se ha sustituido. El factor $-3$ también multiplica a todo el número, por lo que el término de primer grado aporta $+6$. En la gráfica, el resultado se lee en el punto $(-2,11)$.
:::

:::definizione{#grafico titolo="Gráfica y rectas verticales"}
Para una función real de variable real, la **gráfica** es el conjunto de pares $(x,f(x))$ con $x\in A$. Fijada una abscisa $u$, la recta vertical $x=u$ corta la gráfica una sola vez si $u$ pertenece al dominio. Si una vertical corta una curva en dos puntos, a la misma abscisa le corresponden dos ordenadas y la curva representa una relación que no es una función.
:::

:::esempio{titolo="Una abscisa con dos ordenadas"}
En la circunferencia $x^2+y^2=4$, al hacer $x=0$ se obtiene $y^2=4$. Por tanto, la vertical $x=0$ corta la circunferencia en $(0,2)$ y $(0,-2)$. Si se restringe la relación a $y\geq 0$, para cada $x\in[-2,2]$ queda una única ordenada $y=\sqrt{4-x^2}$. Así pues, la semicircunferencia superior es la gráfica de una función.
:::

:::esempio{titolo="La gráfica de una función definida a trozos"}
Sea $f(x)=x+2$ para $-2\leq x<0$ y $f(x)=1-x$ para $0\leq x\leq2$. El dominio es $[-2,2]$, porque los dos intervalos abarcan todos los puntos desde $-2$ hasta $2$. La condición del segundo tramo incluye $x=0$, por lo que $f(0)=1$. En cambio, el primer tramo, que solo se usa para $x<0$, se acerca al punto $(0,2)$. En la gráfica, el punto $(0,2)$ se representa con un círculo vacío y el punto $(0,1)$ con un círculo relleno. De este modo, la vertical $x=0$ corta la gráfica una sola vez.

Para hallar las preimágenes de $1$ se resuelve una ecuación por cada tramo. En el primero se obtiene $x+2=1$, es decir, $x=-1$, que pertenece a $[-2,0)$. En el segundo se obtiene $1-x=1$, es decir, $x=0$, que pertenece a $[0,2]$. Por tanto, el conjunto de preimágenes es $\{-1,0\}$.

::grafico{curve="t,t+2,-2,0;t,1-t,0,2" legenda="y=x+2;y=1-x" xmin=-3 xmax=3 ymin=-2 ymax=3 punti="-2,0;0,2,vuoto;0,1;2,-1;-1,1" segmenti="-2,1,2,1" titolo="En la abscisa $0$ se aplica la expresión del tramo que incluye el extremo."}

:::

:::esempio{titolo="Curva, dominio e interpretación de una vertical"}
La relación $x^2+y^2=4$ permite leer, para cada abscisa, las ordenadas que satisfacen la ecuación. Para $x=1$ se tiene $y^2=3$, por lo que la vertical $x=1$ corta la curva en dos puntos. El segmento de trazo discontinuo muestra que los valores de entrada coinciden y las ordenadas son distintas. Si se conserva solo el semiplano $y\geq0$, para esa misma abscisa queda únicamente la ordenada $\sqrt3$. En cambio, en la abscisa $2$ los dos valores posibles coinciden en $y=0$, por lo que el punto del extremo también pertenece a la gráfica de la semicircunferencia superior. A la derecha de $2$ la vertical ni siquiera corta la circunferencia, porque la ecuación exigiría que un cuadrado fuera negativo. De esta lectura se deduce el extremo derecho del dominio de la función.

::grafico{curve="2*cos(t),2*sin(t),0,6.28318530718" legenda="x^2+y^2=4" xmin=-3 xmax=3 ymin=-3 ymax=3 uguale=1 segmenti="1,-1.732051,1,1.732051" punti="1,1.732051,pieno,A;1,-1.732051,pieno,B;2,0" titolo="En la vertical $x=1$ aparecen las dos ordenadas de la circunferencia."}

:::

:::osservazione{titolo="Una restricción conserva una parte de la gráfica"}
Dada $f$ en $A$, la restricción de $f$ a un subconjunto $S\subseteq A$ aplica la misma regla en cada punto de $S$ y solo admite los valores de entrada de $S$. Por ejemplo, el tramo de $x\mapsto x^2$ en $[0,2]$ tiene la misma ordenada que la gráfica completa en los puntos donde ambas funciones están definidas. La ordenada $9$ se alcanza en la gráfica completa y no aparece en la restricción. La ordenada $1$ permanece en la imagen, aunque pierde una de sus dos preimágenes. Esto explica por qué restringir el dominio puede cambiar la imagen y el número de soluciones de una ecuación $f(x)=c$.
:::

## El dominio real de una expresión

:::teorema{#dominio titolo="Condiciones de existencia"}
Para hallar el dominio real más amplio de una expresión, todas las operaciones indicadas deben estar definidas. Los denominadores deben ser distintos de cero, los radicandos de las raíces de índice par deben ser mayores o iguales que cero y los argumentos de los logaritmos deben ser estrictamente positivos. Cuando hay varias condiciones, el dominio es la **intersección** de sus conjuntos de soluciones.

El dominio fijado por el enunciado puede ser más pequeño. Por ejemplo, $s\mapsto 3s+2$ se puede calcular para todo $s$ real, pero en un problema en el que $s$ cuenta los días transcurridos desde el comienzo de una prueba, los únicos valores admitidos podrían ser los enteros del $0$ al $7$.
:::

:::esempio{titolo="Raíz en el numerador"}
En $f(x)=\dfrac{\sqrt{x-1}}{x-3}$, el radicando debe ser no negativo y el denominador debe ser distinto de cero. Las dos condiciones deben cumplirse a la vez.
$$
\begin{cases}
x-1\geq 0\\
x-3\neq 0
\end{cases}
\qquad\Longrightarrow\qquad
D_f=[1,3)\cup(3,+\infty).
$$
En $x=1$, el numerador es cero y el denominador vale $-2$, por lo que $1$ pertenece al dominio. El punto $3$ está en el intervalo admitido por la raíz, pero queda excluido porque anula el denominador.
:::

:::esempio{titolo="Raíz en el denominador"}
En $g(x)=\dfrac{1}{\sqrt{5-x}}$, la raíz debe existir y tomar un valor distinto de cero. Como la raíz cuadrada de un número no negativo solo es cero cuando ese número es cero, las dos condiciones equivalen a $5-x>0$. Se obtiene, por tanto, $D_g=(-\infty,5)$.

En $h(x)=\sqrt{\dfrac{x-2}{x+1}}$, en cambio, todo el cociente está bajo el signo radical. El cociente está definido para $x\neq-1$ y es no negativo cuando los factores $x-2$ y $x+1$ tienen el mismo signo o cuando el numerador es nulo. Por tanto, $D_h=(-\infty,-1)\cup[2,+\infty)$.
:::

:::attenzione{titolo="Una simplificación puede ocultar un punto excluido"}
Para $x\neq 2$ se cumple $\dfrac{x^2-4}{x-2}=x+2$. En la expresión inicial, el número $2$ anula el denominador, por lo que sigue excluido después de simplificar. La expresión $x+2$ permite calcular los valores en los puntos del dominio y dibujar la gráfica. El punto $(2,4)$ debe marcarse con un círculo vacío.

::grafico{f="x+2" xmin=-4 xmax=5 ymin=-3 ymax=8 punti="2,4,vuoto" titolo="El punto $(2,4)$ queda excluido de la gráfica de la fracción."}

:::

:::esempio{titolo="Dos raíces en una misma suma"}
Sea $f(x)=\sqrt{x+2}+\sqrt{4-x}$. Ambas raíces deben existir, por lo que $x+2\geq0$ y $4-x\geq0$. La primera condición da $x\geq-2$ y la segunda $x\leq4$. El dominio es el intervalo cerrado $[-2,4]$. En el extremo izquierdo, la primera raíz vale cero y la segunda vale $\sqrt6$. En el extremo derecho ocurre lo contrario, de modo que ambos extremos tienen la misma ordenada. En cambio, una raíz en el denominador impondría una desigualdad estricta en el extremo correspondiente. Por ejemplo, con $\dfrac{\sqrt{x+2}}{\sqrt{4-x}}$ el punto $4$ quedaría excluido, mientras que $-2$ seguiría admitido.
:::

:::esempio{titolo="Raíz de una fracción y comprobación de los extremos"}
Para $h(x)=\sqrt{\dfrac{x-2}{x+1}}$, los intervalos quedan delimitados por $-1$ y $2$. En el tramo intermedio, por ejemplo en $x=0$, el cociente es $-2$, de modo que no se admite ningún punto de ese tramo. En el tramo izquierdo, para $x=-2$ se obtiene el cociente $4$, mientras que en el tramo derecho, para $x=3$ se obtiene $\dfrac14$. Los factores mantienen su signo dentro de cada tramo, por lo que los dos resultados positivos permiten identificar ambas ramas. Se incluye el extremo $2$ porque el cociente vale cero. Se excluye el extremo $-1$ porque el denominador es cero.

::grafico{f="sqrt((x-2)/(x+1))" legenda="y=\sqrt{\dfrac{x-2}{x+1}}" xmin=-5 xmax=5 ymin=-1 ymax=5 punti="-2,2;2,0;3,0.5" asintoti="x=-1" titolo="La gráfica de la raíz tiene puntos en los dos intervalos del dominio e incluye la abscisa $2$."}

:::

## Ceros, intersecciones y signo

:::definizione{#zeri titolo="Intersecciones con los ejes"}
Un **cero** de $f$ es un número $x$ del dominio para el que $f(x)=0$. La gráfica tiene en común con el eje $x$ el punto $(x,0)$ correspondiente. Si $0\in D_f$, su intersección con el eje $y$ es $(0,f(0))$. Para estudiar el **signo** se buscan las abscisas para las que $f(x)>0$, $f(x)=0$ o $f(x)<0$. En la gráfica corresponden, respectivamente, a los puntos situados por encima del eje horizontal, sobre él y por debajo de él.
:::

:::esempio{titolo="Signo de una función racional"}
Consideremos $f(x)=\dfrac{x-2}{x+1}$. El denominador se anula en $-1$, por lo que $D_f=\mathbb R\setminus\{-1\}$. El numerador se anula en $2$, que pertenece al dominio. Se obtiene el cero $2$. Al sustituir $x=0$ se halla $f(0)=-2$, de modo que los puntos de corte con los ejes son $(2,0)$ y $(0,-2)$.

| Intervalo | $x-2$ | $x+1$ | $f(x)$ |
|---|---|---|---|
| $(-\infty,-1)$ | $-$ | $-$ | $+$ |
| $(-1,2)$ | $-$ | $+$ | $-$ |
| $(2,+\infty)$ | $+$ | $+$ | $+$ |

El cociente es positivo cuando el numerador y el denominador tienen el mismo signo. Para $f(x)\geq 0$ se incluye $2$, que anula el cociente. El número $-1$ sigue excluido. El conjunto de soluciones es $(-\infty,-1)\cup[2,+\infty)$.

::grafico{f="(x-2)/(x+1)" xmin=-6 xmax=6 ymin=-6 ymax=6 punti="2,0;0,-2" asintoti="x=-1" titolo="El cociente es negativo entre la abscisa excluida y el cero."}

:::

:::osservazione{titolo="La gráfica puede tocar el eje sin cruzarlo"}
Para $f(x)=(x-2)^2$, la ecuación $f(x)=0$ tiene como única solución $2$. Como el cuadrado es positivo para todo $x\neq 2$, la gráfica toca el eje horizontal en $(2,0)$ y permanece por encima de él a ambos lados del punto. Al pasar por un cero solo hay cambio de signo si los valores tienen signos opuestos a ambos lados.
:::

:::esempio{titolo="Un cero en el que se mantiene el signo"}
En $h(x)=(x-1)^2(x+2)$, el factor cuadrático solo se anula en $1$ y es positivo para cualquier otra abscisa. El factor lineal se anula en $-2$ y cambia de signo al pasar por ese valor. Por consiguiente, $h$ es negativa en $(-\infty,-2)$ y positiva en $(-2,1)\cup(1,+\infty)$. Las dos abscisas $-2$ y $1$ son ceros, pero en cada una la gráfica se comporta de manera distinta. Cerca de $-2$ la gráfica cruza el eje, mientras que cerca de $1$ permanece por encima de él y lo toca en el punto $(1,0)$. Con la condición $h(x)\geq0$ se unen los dos tramos positivos al incluir $1$ y se incluye también $-2$.

::grafico{f="(x-1)^2*(x+2)" xmin=-3 xmax=3 ymin=-7 ymax=7 punti="-2,0,pieno,A;1,0,pieno,B" titolo="La gráfica cruza el eje en $A$ y lo toca en $B$."}

:::

## Simetrías respecto al eje de ordenadas y al origen

:::definizione{#simmetrie titolo="Funciones pares e impares"}
Un conjunto $D$ es simétrico respecto a $0$ si por cada $x$ que contiene también contiene $-x$. En un dominio simétrico, una función es **par** si $f(-x)=f(x)$ para todo $x\in D$. El punto $(-x,f(x))$ es el simétrico de $(x,f(x))$ respecto al eje $y$.

Una función es **impar** si $f(-x)=-f(x)$ para todo $x\in D$. El punto $(-x,-f(x))$ es el simétrico de $(x,f(x))$ respecto al origen. Si $0$ pertenece al dominio de una función impar, entonces $f(0)=-f(0)$ y, por tanto, $f(0)=0$.
:::

:::esempio{titolo="La suma cambia la simetría"}
Para $f(x)=x^3-x$ en $\mathbb R$ se tiene
$$
\begin{aligned}
f(-x)&=(-x)^3-(-x)\\[4pt]
&=-x^3+x\\[4pt]
&=-(x^3-x).
\end{aligned}
$$
Por tanto, la función es impar. En cambio, para $g(x)=x^3-x+2$ se tiene $g(1)=2$, $g(-1)=2$, $g(2)=8$ y $g(-2)=-4$. El primer par descarta que sea impar y el segundo descarta que sea par. Un solo par de valores iguales, como los que se obtienen en $\pm 1$, no basta para demostrar que la función es par en todo su dominio.
:::

:::attenzione{titolo="La simetría también depende del dominio"}
Sea $f(x)=x^2$ con $D=[0,2]$. Por ejemplo, $1\in D$ y $-1\notin D$, de modo que $D$ no es simétrico respecto a $0$. La función dada no es par, aunque la expresión $x^2$ satisface $(-x)^2=x^2$ cuando se considera en todo $\mathbb R$.
:::

::::teorema{#prodotto-dispari titolo="Dos funciones impares y su producto"}
Sean $f$ y $g$ dos funciones impares en el mismo dominio simétrico $D$. La función producto $h(x)=f(x)g(x)$ es par en $D$.

:::dimostrazione
Tomemos $x\in D$. También $-x$ pertenece a $D$, de modo que se pueden calcular ambos factores en esa abscisa. Como las dos funciones son impares, se obtiene
$$
\begin{aligned}
h(-x)&=f(-x)g(-x)\\[4pt]
&=(-f(x))(-g(x))\\[4pt]
&=f(x)g(x)=h(x).
\end{aligned}
$$
La igualdad se cumple para todo $x\in D$, que es la condición para que la función sea par. Por ejemplo, $f(x)=x^3$ y $g(x)=x$ son impares en $\mathbb R$, mientras que su producto es $x^4$, que asigna la misma ordenada a abscisas opuestas.
:::
::::

:::esempio{titolo="Comparación de dos simetrías a partir de un mismo punto"}
Las gráficas de $f(x)=x^2$ y $g(x)=x^3$ contienen el punto $P(1,1)$. En la abscisa $-1$, la primera función mantiene la ordenada y la segunda le cambia el signo. Se obtienen, respectivamente, $A(-1,1)$ y $B(-1,-1)$. Los segmentos $AP$ y $BP$ permiten dos interpretaciones geométricas. El primero es horizontal y su punto medio está en el eje $y$, mientras que el segundo tiene como punto medio el origen. Así se reconocen la simetría axial y la simetría central.

::grafico{f="x^2;x^3" xmin=-2 xmax=2 ymin=-3 ymax=3 uguale=1 punti="1,1,pieno,P;-1,1,pieno,A;-1,-1,pieno,B" segmenti="-1,1,1,1;-1,-1,1,1" titolo="El simétrico de $P$ es $A$ en la gráfica de la función par y $B$ en la de la impar."}

:::

## Composición de dos funciones

:::definizione{#composizione titolo="El valor de salida de la primera función es el de entrada de la segunda"}
En la **composición** $g\circ f$ se calcula primero $f(x)$ y luego se usa ese valor como argumento de $g$. Por tanto,
$$
(g\circ f)(x)=g(f(x)),
\qquad
D_{g\circ f}=\{x\in D_f\mid f(x)\in D_g\}.
$$
La pertenencia a $D_f$ garantiza que exista el valor intermedio. La pertenencia de $f(x)$ a $D_g$ garantiza que se pueda continuar el cálculo a partir de ese valor. Cambiar el orden puede modificar tanto la expresión como el dominio.
:::

:::esempio{titolo="Una raíz antes y después de la traslación"}
Sean $f(x)=x-1$ y $g(x)=\sqrt{x}$. En la composición $g\circ f$ se coloca bajo el signo radical el valor $x-1$, por lo que se exige $x-1\geq 0$ y se obtiene $\sqrt{x-1}$ para $x\in[1,+\infty)$. En la composición $f\circ g$ se calcula primero $\sqrt{x}$, por lo que se exige $x\geq 0$. Después se resta $1$ y se obtiene $\sqrt{x}-1$ para $x\in[0,+\infty)$.
:::

:::esempio{titolo="Composición con una condición de segundo grado"}
Sean $f(x)=x^2-4$ y $g(t)=\sqrt{t}$. El argumento de $g$ es $f(x)$, por lo que $x^2-4\geq 0$. Como $x^2\geq 4$ equivale a $|x|\geq 2$, se obtiene
$$
(g\circ f)(x)=\sqrt{x^2-4},
\qquad
D_{g\circ f}=(-\infty,-2]\cup[2,+\infty).
$$
Se admiten los dos extremos $\pm 2$. En cada uno de ellos, la función interior da $0$ y la exterior da $\sqrt{0}=0$.
:::

:::attenzione{titolo="Elevar al cuadrado el resultado no amplía el dominio"}
Si $f(x)=\sqrt{x}$ y $g(t)=t^2$, entonces $(g\circ f)(x)=(\sqrt{x})^2=x$ solo para $x\geq 0$. Para $x=-1$, el valor intermedio $f(-1)$ no existe en los números reales, por lo que la composición no está definida en esa abscisa.
:::

:::esempio{titolo="Puntos excluidos del dominio de la función compuesta"}
Sean $f(x)=x^2-1$ y $g(t)=\dfrac1t$. La función compuesta se calcula mediante la fórmula
$$
(g\circ f)(x)=\frac1{x^2-1}.
$$
El valor de entrada que no admite la función exterior es $0$. Para saber cómo afecta esta limitación a la función compuesta, se busca cuándo se anula la función interior. Las soluciones de $x^2-1=0$ son $-1$ y $1$, de modo que el dominio es $\mathbb R\setminus\{-1,1\}$. El punto $x=0$ está admitido porque $f(0)=-1$ y $g(-1)=-1$. Así se distingue el valor de entrada excluido de $g$ de las abscisas excluidas de la composición.

::grafico{f="x^2-1" xmin=-3 xmax=3 ymin=-2 ymax=6 punti="-1,0,pieno,A;1,0,pieno,B;0,-1" titolo="En este caso, los ceros de la función interior indican dónde no está definida la función compuesta."}

:::

## Cómo recuperar el argumento con la función inversa

:::definizione{#iniettivita titolo="Función inyectiva"}
Una función $f\colon A\to B$ es **inyectiva** si a valores de entrada distintos les corresponden imágenes distintas. De forma equivalente, de $f(x_1)=f(x_2)$ se deduce $x_1=x_2$. En la gráfica, cada recta horizontal $y=v$ permite identificar las preimágenes de $v$. Por tanto, la inyectividad equivale a que cada horizontal corte la gráfica a lo sumo una vez.
:::

::::teorema{#inversa titolo="Función inversa definida en el conjunto imagen"}
Si $f$ es inyectiva, para cada $y\in f(A)$ se puede definir $f^{-1}(y)$ como el único $x\in A$ tal que $f(x)=y$. El dominio de la **inversa** es $f(A)$ y su imagen es $A$. Las gráficas de $f$ y $f^{-1}$ se obtienen una de otra intercambiando abscisa y ordenada, es decir, mediante una reflexión respecto a la recta $y=x$.

:::dimostrazione
Para cada $y$ de la imagen existe un $x\in A$ tal que $f(x)=y$, por definición de imagen. La inyectividad garantiza que ese $x$ sea único, por lo que la correspondencia $y\mapsto x$ es una función. Si $(x,y)$ pertenece a la gráfica de $f$, entonces $x=f^{-1}(y)$ y el punto $(y,x)$ pertenece a la gráfica de la inversa.
:::
::::

:::esempio{titolo="Inversa de una función afín"}
Para $f(x)=2x+3$ en $\mathbb R$, una vez fijada una ordenada $y$, se halla la abscisa correspondiente.
$$
y=2x+3\quad\Longleftrightarrow\quad
2x=y-3\quad\Longleftrightarrow\quad x=\frac{y-3}{2}.
$$
Se puede dividir por $2$ porque es distinto de cero. Cada $y\in\mathbb R$ da una única abscisa, por lo que $f^{-1}(y)=\dfrac{y-3}{2}$ en $\mathbb R$. La comprobación $(f\circ f^{-1})(y)=2\cdot\dfrac{y-3}{2}+3=y$ muestra que al sustituir la abscisa obtenida se recupera precisamente la ordenada de partida.
:::

:::esempio{titolo="Cómo elegir el signo de la raíz"}
Para $f(x)=x^2$ en $\mathbb R$, los valores $-2$ y $2$ dan la misma ordenada $4$. En el dominio restringido $[0,+\infty)$, al resolver la ecuación $x^2=y$ se exige $x\geq 0$ y, por tanto, se obtiene $x=\sqrt y$. En $(-\infty,0]$ se exige, en cambio, $x\leq 0$ y la inversa es $y\mapsto-\sqrt y$. En ambos casos, el dominio de la inversa es $[0,+\infty)$, porque las dos restricciones tienen la misma imagen.

::grafico{curve="t,t^2,0,3;t^2,t,0,3" f="x" legenda="y=x;y=x^2,\ x\geq0;y=\sqrt{x}" xmin=-1 xmax=7 ymin=-1 ymax=7 uguale=1 punti="2,4,pieno,P;4,2,pieno,Q" titolo="La reflexión respecto a $y=x$ transforma $(2,4)$ en $(4,2)$."}

:::

## Traslación y reflexión de una gráfica

::::teorema{#traslazioni titolo="Traslaciones horizontales y verticales"}
Para $g(x)=f(x-h)+k$, a cada punto $(u,f(u))$ de la gráfica de $f$ le corresponde el punto $(u+h,f(u)+k)$ de la gráfica de $g$. El dominio se desplaza horizontalmente en $h$ y la imagen verticalmente en $k$.

:::dimostrazione
Para localizar en la gráfica de $g$ el punto correspondiente al valor $f(u)$, se iguala el argumento interior a $u$. De la ecuación $x-h=u$ se obtiene $x=u+h$. En esa abscisa, la ordenada es $g(u+h)=f(u)+k$. Esto se cumple para cada $u$ del dominio inicial y determina todos los puntos de la nueva gráfica.
:::
::::

:::esempio{titolo="Cómo desplazar el vértice y un segundo punto"}
Sean $f(x)=x^2$ y $g(x)=(x-2)^2+1$. Como $g(x)=f(x-2)+1$, se suma $2$ a las abscisas y $1$ a las ordenadas. El vértice $(0,0)$ se transforma en $(2,1)$ y el punto $(1,1)$ se transforma en $(3,2)$. Por sustitución se comprueba que $g(3)=(3-2)^2+1=2$.

::grafico{f="x^2;(x-2)^2+1" xmin=-2 xmax=5 ymin=-1 ymax=8 punti="0,0,pieno,V;2,1,pieno,V';1,1,pieno,A;3,2,pieno,A'" titolo="Dos puntos de la gráfica experimentan el mismo desplazamiento."}

:::

:::definizione{#riflessioni titolo="Reflexiones y cambio de escala vertical"}
Al pasar de $f(x)$ a $-f(x)$, cada punto $(u,v)$ se transforma en $(u,-v)$, de modo que la gráfica se refleja respecto al eje $x$. Al pasar a $f(-x)$, el punto se transforma en $(-u,v)$, porque $-(-u)=u$. En este caso, la reflexión se realiza respecto al eje $y$. Con $g(x)=a f(x)$, donde $a>0$, las abscisas se mantienen y las ordenadas se multiplican por $a$.
:::

:::esempio{titolo="Cómo transformar una gráfica sin conocer su expresión explícita"}
Si la gráfica de $f$ pasa por $P(3,-2)$, se puede hallar el punto correspondiente de la gráfica de $g(x)=-2f(x+1)+4$. Para recuperar el valor de entrada $3$ se resuelve $x+1=3$, de modo que la nueva abscisa es $2$. La ordenada vale $-2(-2)+4=8$, por lo que el punto es $(2,8)$. Para realizar la transformación solo se necesitan las coordenadas de $P$.
:::

:::esempio{titolo="Cambio de escala horizontal"}
Para $g(x)=f(2x)$, la nueva abscisa del punto de ordenada $f(u)$ se halla a partir de $2x=u$ y, por tanto, es $x=\dfrac{u}{2}$. Cada punto $(u,f(u))$ se desplaza a $\left(\dfrac{u}{2},f(u)\right)$. Por ejemplo, si el dominio de $f$ es $[-2,4]$, para $g$ se exige $-2\leq2x\leq4$, por lo que $D_g=[-1,2]$. El conjunto imagen se mantiene porque cada valor de entrada $u$ de $f$ se obtiene a partir de un valor de entrada $x=\dfrac{u}{2}$ de $g$. En cambio, con $2f(x)$ se duplicarían las ordenadas y el dominio permanecería invariable.
:::

## Imagen, intervalos de monotonía y extremos

:::definizione{#immagine titolo="Valores que toma la función y su orden"}
La **imagen** de $f$ en un conjunto $D$ es $f(D)=\{f(x)\mid x\in D\}$. El mínimo, cuando existe, es el menor valor de la imagen. El máximo, cuando existe, es el mayor. Una función es **estrictamente creciente** en un intervalo si, para todo par $x_1<x_2$ de ese intervalo, se cumple $f(x_1)<f(x_2)$. Es estrictamente decreciente si se cumple $f(x_1)>f(x_2)$.
:::

:::esempio{titolo="Imagen de una parábola con dominio restringido"}
Consideremos $f(x)=(x-1)^2$ para $x\in[0,3)$. Su valor es el cuadrado de la distancia de $x$ a $1$. Desde $0$ hasta $1$, esa distancia disminuye, por lo que $f$ es estrictamente decreciente en $[0,1]$. Desde $1$ hasta $3$, la distancia aumenta, por lo que $f$ es estrictamente creciente en $[1,3)$. El mínimo es $0$ y se alcanza en $x=1$.

Para cada $y\in[0,4)$, el número $1+\sqrt y$ pertenece a $[1,3)$ y satisface $f(1+\sqrt y)=y$. Para todas las abscisas admitidas, la distancia a $1$ es menor que $2$, de modo que la imagen es $[0,4)$. El valor $4$ es el supremo de la imagen y no existe máximo.

::grafico{curve="t,(t-1)^2,0,3" legenda="y=(x-1)^2,\ 0\leq x<3" xmin=-1 xmax=4 ymin=-1 ymax=5 punti="0,1;1,0;3,4,vuoto" titolo="La ordenada $0$ se alcanza en el vértice, mientras que $4$ queda excluida."}

:::

:::esempio{titolo="Un máximo en un intervalo de tiempo"}
Se observa la altura $H(t)=9-(t-2)^2$ de un objeto, en metros, para $t\in[0,4]$, con $t$ expresado en segundos. Como $0\leq(t-2)^2\leq 4$, se tiene $5\leq H(t)\leq 9$. En $t=2$, el cuadrado se anula y se alcanza la altura $9$. En los extremos $0$ y $4$, el cuadrado vale $4$ y se alcanza la altura $5$. Cada altura $y$ entre $5$ y $9$ se obtiene tomando $t=2+\sqrt{9-y}\in[2,4]$. Por tanto, la imagen es $[5,9]$.
:::

:::osservazione{titolo="La monotonía puede garantizar la inyectividad"}
Si $f$ es estrictamente creciente o estrictamente decreciente en un intervalo, para $x_1<x_2$ las imágenes son distintas. Por tanto, $f$ es inyectiva en ese intervalo. Para $f(x)=(x-1)^2$, esto se cumple por separado a la izquierda y a la derecha de $1$. Los dos intervalos dan dos inversas distintas, porque la primera da $1-\sqrt y$ y la segunda $1+\sqrt y$.
:::

::::teorema{#monotonia-iniettiva titolo="De la monotonía a la existencia de inversa en una rama"}
Una función estrictamente creciente o estrictamente decreciente en un intervalo es inyectiva en él. La condición de monotonía estricta permite elegir un dominio en el que la ecuación $f(x)=y$ tenga a lo sumo una solución.

:::dimostrazione
Sean $x_1$ y $x_2$ dos abscisas distintas del intervalo. Si se intercambian sus nombres cuando sea necesario, se puede suponer que $x_1<x_2$. Si $f$ es estrictamente creciente, se cumple $f(x_1)<f(x_2)$. Si es estrictamente decreciente, se cumple $f(x_1)>f(x_2)$. En ambos casos, las imágenes son distintas. Al aplicar el criterio de existencia de la inversa en el conjunto imagen, a cada ordenada que se alcanza le corresponde una sola abscisa de la rama.
:::
::::

:::esempio{titolo="Monotonía sin derivadas"}
Para $f(x)=(x-2)^2$ se pueden comparar directamente los valores en $x_1$ y en $x_2$, suponiendo que $x_1<x_2$. Se tiene
$$
\begin{aligned}
f(x_2)-f(x_1)
&=(x_2-2)^2-(x_1-2)^2\\[4pt]
&=(x_2-x_1)(x_1+x_2-4).
\end{aligned}
$$
El primer factor es positivo. Si $x_2\leq2$, entonces $x_1+x_2<4$, por lo que la diferencia es negativa. Si $x_1\geq2$, entonces $x_1+x_2>4$, por lo que es positiva. La parábola es estrictamente decreciente hasta $2$ y estrictamente creciente a partir de $2$. La horizontal $y=1$ corta la gráfica en $(1,1)$ y $(3,1)$. En cada rama solo se conserva uno de los dos puntos de corte, por lo que la inversa depende de la rama elegida.

::grafico{f="(x-2)^2;1" xmin=-1 xmax=5 ymin=-1 ymax=7 punti="1,1,pieno,A;2,0,pieno,V;3,1,pieno,B" titolo="La horizontal corta cada rama de la parábola en un punto."}

:::

:::esempio{titolo="Una imagen discreta"}
Una entrada cuesta $4$ euros y cada acceso adicional cuesta $2$ euros. Si se admiten entre cero y tres accesos adicionales, el modelo es $C(n)=4+2n$ con $n\in\{0,1,2,3\}$. Los importes posibles son $\{4,6,8,10\}$. Si se exigiera un coste de $7$ euros, se obtendría $n=\dfrac32$, que no pertenece al dominio. Los importes $4$ y $10$ son el mínimo y el máximo, pero la imagen no incluye todos los valores entre los dos extremos. En la gráfica hay cuatro puntos aislados, porque el número de accesos es entero.

::grafico{xmin=-1 xmax=4 ymin=-1 ymax=12 punti="0,4;1,6;2,8;3,10" segmenti="-1,7,4,7" titolo="La horizontal de ordenada $7$ pasa entre dos puntos de la gráfica."}

:::
