---
titolo: "Inecuaciones de primer grado"
sommario: "Transformaciones equivalentes, intervalos y restricciones de precio, capacidad y cantidades enteras."
---

En una inecuación de primer grado, como $2x+8>24$, se buscan todos los números $x$ para los que una expresión es mayor o menor que otra. Aquí la respuesta es «todos los números mayores que $8$» y se escribe mediante un intervalo. Se resuelve con las transformaciones que ya se han usado en las ecuaciones de primer grado, y la comparación de condiciones que se cumplen simultáneamente servirá en las inecuaciones y los sistemas de segundo curso.

## Orden y transformaciones equivalentes

::::teorema{#ordine titolo="Transformaciones que conservan o invierten el orden"}
Una **desigualdad** es una comparación entre dos números, por ejemplo, $3<5$. Los símbolos $<$ («menor que») y $>$ («mayor que») indican una comparación **estricta**, que excluye la igualdad. Los símbolos $\le$ («menor o igual que») y $\ge$ («mayor o igual que») la incluyen. Por ejemplo, $5<5$ es falso, mientras que $5\le5$ es verdadero.

Una **inecuación** es una desigualdad en la que aparece una letra $x$, llamada **incógnita**, en lugar de un número desconocido. Un ejemplo es $2x+8>24$. Las dos expresiones situadas a ambos lados del símbolo son los **miembros**, y el **sentido** es la dirección del símbolo. Una **solución** es un número que, al sustituir a $x$, hace que la comparación sea verdadera. Con $x=9$ se obtiene $26>24$, que es verdadero, por lo que $9$ es una solución. Con $x=7$ se obtiene $22>24$, que es falso. El conjunto de soluciones se denota por $S$. Las soluciones se buscan en un conjunto dado, el **dominio**. Cuando el enunciado no lo especifica, el dominio es el conjunto $\mathbb R$ de los **números reales**, es decir, los enteros, las fracciones y todos los demás números decimales.

Dos inecuaciones son **equivalentes** si tienen el mismo conjunto de soluciones. El símbolo $\iff$ entre dos inecuaciones se lee «equivale a». Hay tres transformaciones que permiten pasar de una inecuación a otra equivalente.

- Sumar o restar la misma expresión a los dos miembros conserva el sentido. La expresión debe estar definida en el dominio, es decir, tener un valor para cada número del dominio.
- Multiplicar o dividir ambos miembros por una misma constante positiva conserva el sentido. Una **constante** es un número que no depende de $x$.
- Multiplicar o dividir ambos miembros por una misma constante negativa invierte el sentido, es decir, $<$ pasa a ser $>$ y $\le$ pasa a ser $\ge$, y viceversa.

:::dimostrazione
Se considera la diferencia entre el segundo miembro y el primero. Decir que $a<b$ equivale a decir que $b-a$ es positiva.

Si se suma un mismo número $d$ a ambos miembros, la nueva diferencia es $(b+d)-(a+d)=b-a$. Ha quedado igual, por lo que sigue siendo positiva y $a+d<b+d$.

Si se multiplican ambos miembros por un mismo número $k$, la nueva diferencia es $kb-ka=k(b-a)$, donde se ha sacado $k$ como factor común. Por la regla de los signos, si $k>0$, el producto es positivo, por lo que $ka<kb$ y se conserva el sentido. Si $k<0$, el producto es negativo, por lo que $kb<ka$ y se invierte el sentido.

Si ambos miembros son iguales, la diferencia es cero y sigue siendo cero después de cada operación. Por eso también se conserva la igualdad admitida por $\le$ y $\ge$.

Cada transformación se deshace con su inversa, es decir, la suma de $d$ con la resta de $d$ y la multiplicación por $k$ con la división entre $k$, que está definida porque $k$ es distinto de cero. Por tanto, de la nueva inecuación se vuelve a la inicial y ambas tienen las mismas soluciones.
:::

::grafico{assi=0 xmin=-5.1 xmax=5.1 ymin=-1.8 ymax=1.77 vettori="-4.7,0.86,4.75,0.86;-4.7,-0.82,4.75,-0.82" punti="1,0.86,pieno;4,0.86,pieno;-1,-0.82,pieno;-4,-0.82,pieno" etichette="1,1.36,1;4,1.36,4;-1,-1.32,−1;-4,-1.32,−4;-3.75,1.36,Valores iniciales;1.01,-1.32,Valores opuestos" titolo="De $1<4$ se deduce $-4<-1$. El opuesto del número mayor queda más a la izquierda"}

En la recta numérica, el menor de dos números es el situado más a la izquierda. Abajo están señalados los opuestos de $1$ y $4$, obtenidos al multiplicar por $-1$. El menor es ahora $-4$, por lo que se ha invertido el sentido.
::::

:::attenzione
Multiplicar los dos miembros por cero no es una transformación equivalente. De $3<5$, que es verdadero, se obtendría $0<0$, que es falso. De $5\le3$, que es falso, se obtendría $0\le0$, que es verdadero. Tras la multiplicación por cero desaparece la incógnita y la comparación obtenida ya no proporciona información sobre la condición inicial.
:::

## Coeficiente, umbral y sentido

:::definizione{#coefficienti titolo="El umbral que se obtiene al despejar la incógnita"}
Una inecuación es **de primer grado**, o **lineal**, cuando $x$ solo aparece multiplicada por un número, sin potencias como $x^2$. El número que multiplica a $x$ es su **coeficiente**. Son **términos semejantes** los términos con $x$ entre sí y los números entre sí, y reducirlos significa sumarlos.

Al pasar todos los términos al primer miembro y reducir los términos semejantes, una inecuación lineal se convierte en una comparación entre $ax+b$ y cero, donde $a$ y $b$ son números. Por ejemplo, al restar $24$ a ambos miembros, $2x+8>24$ se convierte en $2x-16>0$, con $a=2$ y $b=-16$.

Si $a\ne0$, es decir, si $a$ es distinto de cero, el **umbral** es el número $-\dfrac ba$ que hace que $ax+b$ sea igual a cero y, por tanto, que ambos miembros sean iguales. En el ejemplo, el umbral es $-\dfrac{-16}{2}=8$. El umbral también se llama **valor límite** porque separa los números que son soluciones de los demás.

Para hallar el conjunto de soluciones se despeja $x$, es decir, se transforma la inecuación hasta dejar $x$ sola en un miembro. El último paso es dividir entre el coeficiente de $x$, lo que conserva el sentido si el coeficiente es positivo y lo invierte si es negativo. A partir de $2x>16$, al dividir entre $2$, se obtiene $x>8$.

El símbolo de comparación determina si el umbral es una solución. Con $<$ y $>$ el umbral queda excluido, y con $\le$ y $\ge$ queda incluido.
:::

:::esempio{titolo="Comparación de dos expresiones con la misma incógnita"}
Se buscan los números $x$ para los que $2x+6>x+9$.

$$
\begin{aligned}
2x+6&>x+9,\\[6pt]
2x+6-x-6&>x+9-x-6,\\[6pt]
x&>3.
\end{aligned}
$$

Se ha restado la expresión $x+6$ a ambos miembros, y la resta conserva el sentido. Para $x=3$, que es el umbral, ambos miembros valen $12$. Para $x=4$ valen $14$ y $13$, y $14>13$ es verdadero. Para $x=2$ valen $10$ y $11$, y $10>11$ es falso.

::grafico{f="2*x+6;x+9" xmin=-0.4 xmax=6.3 ymin=4.9 ymax=20.2 nomi="x,y" legenda="y=2x+6;y=x+9" punti="3,12,pieno;4,14,pieno;4,13,pieno" segmenti="3,5,3,12;4,13,4,14" titolo="Las rectas se cortan para $x=3$. A la derecha, la primera expresión es mayor que la segunda"}

Cada recta representa el valor de una de las dos expresiones. A la derecha de $3$, la recta $y=2x+6$ está por encima de la otra, lo que corresponde a $x>3$.

Se buscan ahora los números $x$ para los que $-2x+1\le7$.

$$
\begin{aligned}
-2x+1&\le7,\\[6pt]
-2x&\le6,\\[6pt]
x&\ge-3.
\end{aligned}
$$

Primero se ha restado $1$ a ambos miembros. Después se ha dividido entre $-2$, que es negativo, por lo que $\le$ ha pasado a ser $\ge$. Para $x=-3$, el primer miembro vale $7$, y $7\le7$ es verdadero, por lo que el umbral es una solución. Para $x=-4$, que es menor que $-3$, el primer miembro vale $9$, y $9\le7$ es falso.
:::

::::teorema{#segno-lineare titolo="El signo a ambos lados del umbral"}
El **signo** de una expresión indica si su valor es positivo, negativo o nulo. Sea $r=-\dfrac ba$ el umbral de la expresión $ax+b$, con $a\ne0$.

- Si $a$ es positivo, $ax+b$ es negativa para $x<r$, es decir, a la izquierda del umbral, y positiva para $x>r$.
- Si $a$ es negativo, los dos signos se intercambian.

Una vez hallado el umbral, se conoce, por tanto, el signo para todos los números de cada lado. Por ejemplo, $-2x+6$ tiene $a=-2$ y umbral $r=3$, por lo que es positiva para $x<3$ y negativa para $x>3$.

:::dimostrazione
Se escribe $ax+b$ como producto de dos factores de signo conocido. El umbral anula la expresión, es decir, $ar+b=0$, por lo que $b=-ar$. Al sustituir se obtiene $ax+b=ax-ar=a(x-r)$. El factor $x-r$ es negativo para $x<r$ y positivo para $x>r$. Por la regla de los signos, si $a>0$, el producto $a(x-r)$ tiene el mismo signo que $x-r$, y si $a<0$, tiene el signo opuesto.
:::

| Signo del coeficiente | $x<r$ | $x=r$ | $x>r$ |
| --- | --- | --- | --- |
| $a>0$ | $-$ | $0$ | $+$ |
| $a<0$ | $+$ | $0$ | $-$ |
::::

## Paréntesis y denominadores numéricos

:::esempio{#parentesi-e-frazioni titolo="Multiplicación por un denominador común positivo"}
Se resuelve $\dfrac{-(2x-1)}3+\dfrac{x+5}6\ge1$. El **mínimo común múltiplo** (mcm) de los denominadores $3$ y $6$, es decir, el menor número positivo divisible por ambos, es $6$. Al multiplicar los dos miembros por $6$, que es positivo, desaparecen las fracciones y se conserva el sentido. En el primer término, $6:3=2$, por lo que el numerador $-(2x-1)$ se convierte en $-2(2x-1)$. En el segundo, $6:6=1$ y el numerador sigue siendo $x+5$.

$$
\begin{aligned}
-2(2x-1)+(x+5)&\ge6,\\[6pt]
-4x+2+x+5&\ge6,\\[6pt]
-3x+7&\ge6,\\[6pt]
-3x&\ge-1,\\[6pt]
x&\le\frac13.
\end{aligned}
$$

En la segunda línea, los dos términos de $2x-1$ cambian de signo porque se multiplican por el número negativo $-2$. En la tercera se han reducido los términos semejantes y en la cuarta se ha restado $7$. En la última se ha dividido entre $-3$, que es negativo, por lo que $\ge$ ha pasado a ser $\le$.

Para $x=\dfrac13$, la suma inicial vale $\dfrac19+\dfrac89=1$, por lo que el umbral es una solución.

Otra posibilidad es sumar primero las dos fracciones, con lo que se obtiene $\dfrac{7-3x}{6}\ge1$. El denominador es positivo, por lo que la fracción vale al menos $1$ cuando el numerador vale al menos $6$, es decir, $7-3x\ge6$. Es la tercera línea del cálculo.
:::

:::osservazione
Una fracción con denominador negativo se reescribe cambiando de signo tanto el numerador como el denominador porque así su valor se mantiene. Por ejemplo, $\dfrac{3-2x}{-4}<2$ equivale a $\dfrac{2x-3}{4}<2$. Al multiplicar por $4$ se tiene $2x-3<8$. Al sumar $3$ y dividir entre $2$ se obtiene $x<\dfrac{11}{2}$.

También se puede multiplicar la inecuación inicial por $-4$. Se invierte el sentido y se obtiene $3-2x>-8$. Al restar $3$ se tiene $-2x>-11$. Al dividir entre $-2$, el sentido se invierte por segunda vez y se obtiene de nuevo $x<\dfrac{11}{2}$. Dos inversiones devuelven el sentido inicial.

Para $x=\dfrac{11}{2}$, la fracción inicial vale $\dfrac{-8}{-4}=2$. La comparación $2<2$ es falsa, por lo que el umbral queda excluido.
:::

:::esempio{#cambio-di-variabile titolo="Transformación de un intervalo mediante un cambio de variable"}
La expresión $3<10-2x\le7$ exige que $10-2x$ sea mayor que $3$ y, a la vez, menor o igual que $7$. Un **cambio de variable** consiste en dar un nombre nuevo a una expresión. Aquí se toma $u=10-2x$ y la condición se convierte en $3<u\le7$. De $u=10-2x$ se deduce $2x=10-u$, por lo que $x=\dfrac{10-u}{2}$.

- Para $u=7$ se tiene $x=\dfrac{10-7}{2}=\dfrac32$. El valor $u=7$ está admitido, por lo que $x=\dfrac32$ queda incluido.
- Para $u=3$ se tiene $x=\dfrac{10-3}{2}=\dfrac72$. El valor $u=3$ está excluido, por lo que $x=\dfrac72$ queda excluido.

Cuando $u$ aumenta de $3$ a $7$, el numerador $10-u$ disminuye, por lo que $x$ disminuye de $\dfrac72$ a $\dfrac32$. Por eso se invierte el orden. Las soluciones son los números que cumplen $\dfrac32\le x<\dfrac72$, es decir, el intervalo $\left[\dfrac32,\dfrac72\right)$, donde $[$ indica un extremo incluido y $)$ un extremo excluido.

::grafico{assi=0 xmin=-0.7 xmax=8.2 ymin=-1.88 ymax=1.75 vettori="-0.25,0.88,7.9,0.88;-0.25,-0.84,7.9,-0.84" area="0.97;0.79;3;7|-0.75;-0.93;1.5;3.5" punti="3,0.88,vuoto;7,0.88,pieno;1.5,-0.84,pieno;3.5,-0.84,vuoto" etichette="0.36,1.31,u;3,1.31,3;7,1.31,7;0.36,-1.34,x;1.5,-1.34,3/2;3.5,-1.34,7/2" titolo="El extremo cerrado de $u$ pasa a ser el extremo izquierdo de $x$. El extremo abierto se desplaza a la derecha"}

La recta superior representa los valores de $u$ y la inferior, los valores de $x$. El círculo relleno, que señala el extremo incluido, se encuentra a la derecha para $u$ y a la izquierda para $x$.
:::

## Intervalos en la recta real

:::definizione{#intervalli titolo="Extremos incluidos, excluidos e intervalos no acotados"}
En la **recta real**, cada punto corresponde a un número real. Un **intervalo** acotado es el conjunto de todos los números reales comprendidos entre dos números $a$ y $b$, con $a<b$, llamados **extremos**.

- $(a,b)$ contiene los números $x$ que cumplen $a<x<b$. Los extremos están excluidos.
- $[a,b]$ contiene los números $x$ que cumplen $a\le x\le b$. Los extremos están incluidos.
- $(a,b]$ contiene los números $x$ que cumplen $a<x\le b$. De los dos extremos solo se incluye $b$. En $[a,b)$, el único extremo incluido es $a$.

Un corchete corresponde a un extremo incluido y un paréntesis a uno excluido. El intervalo $(-1,2]$ contiene, por ejemplo, $0$ y $2$, mientras que $-1$ y $3$ quedan fuera.

::grafico{assi=0 xmin=-2.8 xmax=4 ymin=-0.8 ymax=0.86 area="0.075;-0.075;-1;2" vettori="-2.45,0,3.65,0" punti="-1,0,vuoto;2,0,pieno" etichette="-1,-0.3,−1;2,-0.3,2;3.55,-0.3,x" titolo="El intervalo $(-1,2]$ incluye $2$. El círculo hueco excluye $-1$"}

Una **semirrecta** es un intervalo que tiene un solo extremo y se prolonga indefinidamente por el otro lado. La condición $x\le-2$ se escribe $(-\infty,-2]$. El símbolo $\infty$ se lee «infinito». La notación $-\infty$ indica que el intervalo se prolonga hacia la izquierda sin un primer valor. Análogamente, $+\infty$ indica que se prolonga hacia la derecha, y $x>8$ se escribe $(8,+\infty)$ o bien $(8,\infty)$. Junto a $-\infty$ y a $+\infty$ se escribe un paréntesis porque no son números y no pertenecen al intervalo.

::grafico{assi=0 xmin=-6.2 xmax=1.9 ymin=-0.8 ymax=0.86 area="0.075;-0.075;-5.8;-2" vettori="-5.45,0,-5.98,0;-5.5,0,1.6,0" punti="-2,0,pieno" etichette="-2,-0.3,−2;1.5,-0.3,x" titolo="La parte resaltada incluye $-2$ y continúa hacia la izquierda"}

Un conjunto formado por un solo número se escribe entre llaves, por ejemplo, $\{2\}$. Se obtiene cuando un límite inferior y uno superior coinciden y ambos están incluidos, como en $x\ge2$ y $x\le2$. Si al menos una de las dos comparaciones es estricta, como en $x>2$ y $x\le2$, ningún número cumple ambas. El conjunto sin elementos se llama **conjunto vacío** y se denota por $\varnothing$.

Los **números enteros** son $\ldots,-2,-1,0,1,2,\ldots$ y su conjunto se denota por $\mathbb Z$. La expresión $x\in\mathbb Z$ se lee «$x$ pertenece a $\mathbb Z$», mientras que $x\notin\mathbb Z$ se lee «$x$ no pertenece a $\mathbb Z$». Los enteros que cumplen $8<x\le14$ son $9,10,11,12,13,14$. Son $14-9+1=6$ porque $14-9$ cuenta los pasos desde $9$ hasta $14$ y se suma $1$ para contar también $9$.
:::

:::osservazione
El **complementario** de un intervalo respecto de $\mathbb R$ es el conjunto de los números reales que no pertenecen al intervalo. El complementario de $[-1,3)$ es $(-\infty,-1)\cup[3,+\infty)$. El símbolo $\cup$ se lee «unión» e indica el conjunto que reúne los números de las dos semirrectas. El extremo $-1$ pertenece al intervalo inicial, por lo que se excluye del complementario. El extremo $3$ no pertenece al intervalo inicial, por lo que se incluye en el complementario. Cada número real pertenece a uno solo de los dos conjuntos.

El complementario también se escribe $\mathbb R\setminus[-1,3)$, que se lee «$\mathbb R$ menos $[-1,3)$». Por ejemplo, $\mathbb R\setminus\{1\}$ es el conjunto de los números reales distintos de $1$.
:::

## Condiciones simultáneas y alternativas

::::teorema{#sistemi titolo="Intersección y unión de los conjuntos de soluciones"}
Sean $A$ y $B$ los conjuntos de los números que cumplen dos condiciones, por ejemplo, $A=[1,+\infty)$ para $x\ge1$ y $B=(-\infty,4)$ para $x<4$.

- La **intersección** $A\cap B$ es el conjunto de los números que pertenecen tanto a $A$ como a $B$. Contiene los números que cumplen *ambas* condiciones.
- La **unión** $A\cup B$ es el conjunto de los números que pertenecen al menos a uno de los conjuntos $A$ y $B$. Contiene los números que cumplen *al menos una* condición.

En el ejemplo, $2$ cumple ambas condiciones y pertenece a la intersección. El número $5$ solo cumple la primera, por lo que pertenece a la unión y no a la intersección. Dos o más inecuaciones que deben cumplirse a la vez forman un **sistema**, y sus soluciones constituyen la intersección.

:::dimostrazione
Un número cumple ambas condiciones cuando pertenece a $A$ y pertenece a $B$, y esa es la definición de pertenencia a $A\cap B$. Un número cumple al menos una condición cuando pertenece al menos a uno de los conjuntos $A$ y $B$, y esa es la definición de pertenencia a $A\cup B$. El mismo criterio se aplica a cada extremo.
:::
::::

:::esempio{titolo="Lectura de las soluciones comunes en tres rectas numéricas"}
Las condiciones $x\ge1$ y $x<4$ deben cumplirse a la vez, por lo que se toma la intersección $[1,+\infty)\cap(-\infty,4)=[1,4)$. El extremo $1$ cumple $x\ge1$ y también $x<4$, por lo que está incluido. El extremo $4$ cumple $x\ge1$ y no cumple $x<4$, por lo que está excluido.

::grafico{assi=0 xmin=-0.9 xmax=6.7 ymin=-0.55 ymax=3.4 vettori="-0.55,2.63,6.3,2.63;-0.55,1.57,6.3,1.57;-0.55,0.51,6.3,0.51" area="2.71;2.55;1;6.05|1.65;1.49;-0.5;4|0.59;0.43;1;4" punti="1,2.63,pieno;4,1.57,vuoto;1,0.51,pieno;4,0.51,vuoto" segmenti="1,0.51,1,2.63;4,0.51,4,1.57" etichette="1,0.07,1;4,0.07,4;2.5,0.93,Intersección" titolo="Las dos primeras líneas muestran las restricciones por separado. La tercera resalta el tramo común"}

Una **doble desigualdad** es una forma breve de escribir dos condiciones simultáneas. La expresión $0\le4-2x<6$ exige $0\le4-2x$ y, a la vez, $4-2x<6$. Cada operación se aplica a los tres miembros.

$$
\begin{aligned}
0\le4-2x&<6,\\[6pt]
-4\le-2x&<2,\\[6pt]
2\ge x&>-1.
\end{aligned}
$$

Primero se ha restado $4$. Después se ha dividido entre $-2$, por lo que se ha invertido el sentido de los dos símbolos. La última línea, ordenada del límite inferior al superior, es $-1<x\le2$. Para $x=2$ se tiene $4-2x=0$, valor admitido, por lo que $2$ está incluido. Para $x=-1$ se tiene $4-2x=6$, valor excluido, por lo que $-1$ está excluido.
:::

:::osservazione
En una intersección como la de $x\ge1$ y $x<4$, una condición fija el límite inferior y la otra el límite superior. Si el límite inferior es mayor que el superior, como en $x\ge5$ y $x<4$, ningún número cumple ambas condiciones. Si los dos límites coinciden, se comprueba directamente ese valor.

Por ejemplo, en $[-2,1]\cap[1,4)$, el segundo intervalo excluye los números menores que $1$ y el primero excluye los números mayores que $1$. El número $1$ pertenece a ambos, por lo que la intersección es $\{1\}$. Con $[-2,1)$ en lugar de $[-2,1]$, también queda excluido $1$ y la intersección es $\varnothing$.
:::

:::esempio{titolo="Soluciones admitidas por al menos una condición"}
La palabra «o» entre dos condiciones exige que se cumpla al menos una, por lo que se toma la unión. Las condiciones $x<-3$ o $x\ge2$ dan $(-\infty,-3)\cup[2,+\infty)$. El número $0$ queda excluido porque tanto $0<-3$ como $0\ge2$ son falsos.

::grafico{assi=0 xmin=-6.2 xmax=5.3 ymin=-0.8 ymax=0.88 vettori="-5.42,0,-5.98,0;-5.5,0,4.95,0" area="0.075;-0.075;-5.8;-3|0.075;-0.075;2;4.72" punti="-3,0,vuoto;2,0,pieno" etichette="-3,-0.32,−3;2,-0.32,2;4.85,-0.32,x" titolo="La unión comprende dos semirrectas distintas. El tramo entre $-3$ y $2$ queda excluido"}

Cuando dos intervalos tienen un extremo en común, ese extremo pertenece a la unión si al menos uno de los dos lo incluye. En $(-\infty,1)\cup[1,4)$, el segundo intervalo incluye el número $1$, por lo que la unión es $(-\infty,4)$. En $(-\infty,1)\cup(1,+\infty)$, ninguno de los dos incluye $1$, por lo que la unión es $\mathbb R\setminus\{1\}$.
:::

## Coeficiente nulo y parámetro

:::osservazione{#casi titolo="Cuando queda una comparación entre constantes"}
En algunas inecuaciones, al reducir los términos semejantes, los términos con $x$ se cancelan. Queda entonces una comparación entre dos números, verdadera o falsa con independencia de $x$.

- A partir de $2x+1<2x+4$, al restar $2x$ a ambos miembros, queda $1<4$. La comparación es verdadera, por lo que todo $x$ del dominio es una solución. Se dice que la inecuación **se cumple siempre** y, si el dominio es $\mathbb R$, se escribe $S=\mathbb R$.
- A partir de $3x+5\le3x+2$, al restar $3x$, queda $5\le2$. La comparación es falsa, por lo que ningún valor de $x$ es solución y $S=\varnothing$. Se dice que la inecuación es **imposible**.
- Si queda $0\le0$, la comparación es verdadera, mientras que si queda $0<0$, es falsa.

En estos casos, el coeficiente de $x$ tras la reducción es $0$ y no existe un umbral. El dominio inicial sigue determinando qué números son soluciones. Si $x$ representa una cantidad de objetos, las únicas soluciones de $2x+1<2x+4$ son $0,1,2,\ldots$.
:::

:::esempio{titolo="Un coeficiente cuyo signo hay que determinar"}
Un **parámetro** es una letra que representa un número fijo, aunque no especificado, y la solución depende de su valor. En la inecuación $a(x-2)\le0$, la incógnita es $x$ y el parámetro es $a$. Para despejar $x$ se divide entre $a$, y el efecto sobre el sentido depende del signo de $a$.

- Si $a>0$, la división conserva el sentido. Se obtiene $x-2\le0$, es decir, $x\le2$.
- Si $a<0$, la división invierte el sentido. Se obtiene $x-2\ge0$, es decir, $x\ge2$.
- Si $a=0$, la división entre $a$ no está definida. La inecuación es $0\cdot(x-2)\le0$, es decir, $0\le0$, por lo que todo número real es una solución.

En los tres casos, $x=2$ es una solución porque $a\cdot(2-2)=0$ y $0\le0$ es verdadero. Con la comparación estricta $a(x-2)<0$, en el caso $a=0$ quedaría $0<0$, que es falso, y el conjunto de soluciones sería vacío.
:::

:::esempio{titolo="Cálculo del parámetro que hace que la restricción se cumpla para todo número real"}
Una **restricción** es una condición que debe cumplirse. Se buscan los valores del parámetro $b$ para los que la restricción $(b-3)x\le3$ es verdadera para *todo* número real $x$.

Para $b=3$, el primer miembro es $0\cdot x=0$ para todo $x$, y $0\le3$ es verdadero. Por tanto, el valor $b=3$ cumple lo pedido.

Para $b\ne3$, el número $b-3$ es distinto de cero y se elige $x=\dfrac4{b-3}$. Con este valor de $x$, el primer miembro vale $(b-3)\cdot\dfrac{4}{b-3}=4$, y $4\le3$ es falso. Por ejemplo, con $b=5$ la restricción es $2x\le3$ y el número elegido es $x=2$.

Basta un solo número $x$ que haga falsa la comparación para descartar ese valor de $b$ porque la condición se exige para todo $x$. Por tanto, el único valor que cumple lo pedido es $b=3$.
:::

## Comparación de dos tarifas

:::esempio{#confronto-di-tariffe titolo="Coste fijo, consumo y punto de igualdad"}
Para imprimir $n$ copias, la tarifa A cobra una cuota fija de $5$ euros más $3$ euros por copia, por lo que cuesta $5+3n$ euros. La tarifa B cobra una cuota fija de $11$ euros más $2$ euros por copia, por lo que cuesta $11+2n$ euros. El número $n$ cuenta las copias, de modo que es un entero positivo.

La frase «A cuesta menos que B» se traduce en $5+3n<11+2n$. Al restar $5+2n$ a ambos miembros se obtiene $n<6$. Los enteros positivos menores que $6$ son $1,2,3,4,5$, por lo que A cuesta menos en los pedidos de una a cinco copias.

::grafico{f="5+3*x;11+2*x" xmin=-0.5 xmax=9.7 ymin=3.2 ymax=34 nomi="n,C" legenda="A;B" punti="1,8,pieno;5,20,pieno;6,23,pieno;7,25,pieno" segmenti="6,3.5,6,23" titolo="Para seis copias, ambas tarifas cuestan 23 euros. Antes de ese punto, A es más económica"}

El eje horizontal representa el número de copias $n$ y el vertical, el coste $C$ en euros.

El umbral $n=6$ es el **punto de igualdad**, es decir, el número de copias para el que las dos tarifas tienen el mismo coste, $5+3\cdot6=11+2\cdot6=23$ euros. Para $n=5$, A cuesta $20$ euros y B, $21$ euros. Para $n=7$, A cuesta $26$ euros y B, $25$ euros. La cuota fija más baja, $5$ euros frente a $11$, hace que A cueste menos en los pedidos pequeños. Cada copia adicional cuesta $3$ euros con A y $2$ con B, por lo que la ventaja de A se reduce en $1$ euro por copia y, a partir de la séptima copia, B cuesta menos.
:::

## Umbrales y cantidades enteras

:::esempio{#problemi titolo="Comprobación de máximos y mínimos en el dominio de los enteros"}
Cuando la incógnita representa una cantidad de objetos, se resuelve la inecuación en los números reales y después solo se conservan las soluciones enteras. En el enunciado de un problema, «como máximo» corresponde a $\le$, «al menos» a $\ge$, «más de» a $>$ y «menos de» a $<$.

Un paquete admite como máximo $41\,\mathrm{kg}$ (kilogramos). El embalaje pesa $4\,\mathrm{kg}$ y cada pieza pesa $3{,}5\,\mathrm{kg}$. Si $n$ es el número de piezas, el paquete pesa $4+3{,}5n$ kilogramos y hay dos condiciones.

$$
\begin{cases}
n\in\{0,1,2,\ldots\}\\
4+3{,}5n\le41
\end{cases}
$$

Al restar $4$ se tiene $3{,}5n\le37$. Al dividir entre $3{,}5$ se tiene $n\le\dfrac{37}{3{,}5}=\dfrac{74}{7}$. Como $7\cdot10=70$ y $7\cdot11=77$, este número está comprendido entre $10$ y $11$. Por tanto, se pueden cargar como máximo diez piezas. Con diez piezas el paquete pesa $39\,\mathrm{kg}$ y con once pesa $42{,}5\,\mathrm{kg}$.

Para un pedido se necesitan más de $20$ lápices y como máximo $36$ lápices, en paquetes completos de $4$ unidades. Si $n$ es el número de paquetes, la restricción es $20<4n\le36$. Al dividir los tres miembros entre $4$ se obtiene $5<n\le9$. Como $n$ cuenta paquetes, las soluciones son exactamente $6,7,8,9$. El mínimo es $6$ porque cinco paquetes contienen precisamente $20$ lápices. El máximo es $9$ porque nueve paquetes contienen $36$.

::grafico{assi=0 xmin=3.2 xmax=10.8 ymin=-0.95 ymax=1.44 vettori="3.5,0,10.5,0" area="0.075;-0.075;5;9" punti="5,0,vuoto;6,0,pieno;7,0,pieno;8,0,pieno;9,0,pieno" etichette="5,-0.36,5;6,-0.36,6;7,-0.36,7;8,-0.36,8;9,-0.36,9;10.38,-0.36,n" titolo="El intervalo real corresponde al tramo resaltado. Los puntos rellenos indican los números de paquetes admitidos"}

Un máximo o un mínimo se comprueba sustituyendo el entero hallado y el entero contiguo. Cuando el umbral ya es entero, el símbolo determina si está admitido. Por ejemplo, $n<9$ admite como máximo $8$, mientras que $n\le9$ también admite $9$. Cuando el umbral no es entero y se busca un mínimo, el primer entero admitido es el inmediatamente superior. Para tener al menos $45$ lápices se exige $4n\ge45$, es decir, $n\ge11{,}25$, y el mínimo es $12$.
:::

:::esempio{titolo="Comprobación simultánea de un presupuesto y un límite de capacidad"}
Para un taller se necesita un grupo de al menos cuatro participantes. La mesa tiene seis puestos. El coste es de $6$ euros fijos más $4$ euros por persona y el **presupuesto**, es decir, la cantidad máxima que se puede gastar, es de $34$ euros. Si $n$ es el número de participantes, las tres condiciones deben cumplirse a la vez.

$$
\begin{cases}
n\ge4\\
n\le6\\
6+4n\le34
\end{cases}
$$

En la tercera condición se resta $6$ y se divide entre $4$, con lo que se obtiene $n\le7$. Todo número que cumple $n\le6$ también cumple $n\le7$, por lo que el límite superior más restrictivo es el de la capacidad. Queda $4\le n\le6$ y los grupos admitidos son de cuatro, cinco o seis personas. Siete personas costarían $6+4\cdot7=34$ euros y entrarían en el presupuesto, pero necesitarían un puesto más.
:::

:::esempio{titolo="Recuento de los incrementos a partir del primer término"}
Una actividad otorga $5$ puntos en la primera etapa y, en cada etapa posterior, $3$ puntos más que en la anterior. Las puntuaciones de las primeras etapas son $5$, $8$, $11$, $14$. Un **incremento** es un aumento de $3$ puntos. En la segunda etapa hay un incremento, en la tercera hay dos y en la etapa $n$ hay $n-1$ porque en la primera etapa ya se parte de $5$. La puntuación en la etapa $n$, con $n$ entero positivo, es, por tanto, $5+3(n-1)$.

La frase «la puntuación supera $20$» se traduce en $5+3(n-1)>20$.

$$
\begin{aligned}
5+3(n-1)&>20,\\[6pt]
3(n-1)&>15,\\[6pt]
n-1&>5,\\[6pt]
n&>6.
\end{aligned}
$$

Se ha restado $5$, después se ha dividido entre $3$ y, por último, se ha sumado $1$. En la sexta etapa se obtienen $5+3\cdot5=20$ puntos, que no superan $20$. En la séptima se obtienen $23$, por lo que la séptima es la primera etapa admitida.
:::
