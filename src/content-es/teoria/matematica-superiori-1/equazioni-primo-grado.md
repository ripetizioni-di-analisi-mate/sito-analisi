---
titolo: "Ecuaciones de primer grado"
sommario: "Principios de equivalencia, forma normal, dominio y elección de la incógnita en los problemas."
---

## Incógnita, dominio y principios de equivalencia

:::definizione{titolo="Ecuación y conjunto de soluciones"}
Una **ecuación** es una igualdad entre dos expresiones en la que aparece una letra, por lo general $x$, que representa un número que se quiere hallar. Esta letra se llama **incógnita**. La expresión situada a la izquierda del signo $=$ es el primer **miembro** y la situada a la derecha es el segundo miembro. En $2x+3=11$ el primer miembro es $2x+3$ y el segundo es $11$. La notación $2x$ indica el producto $2\cdot x$.

Una **solución** es un número que, al sustituir a $x$, hace que los dos miembros tengan el mismo valor. El número $4$ es una solución de $2x+3=11$ porque $2\cdot4+3=11$. Resolver una ecuación consiste en hallar todas sus soluciones. Estas forman el **conjunto de soluciones**, que se representa por $S$. Para la ecuación anterior se escribe $S=\{4\}$. Si ningún número es solución, se escribe $S=\varnothing$, donde $\varnothing$ es el símbolo del conjunto vacío.

Una ecuación es de **primer grado** cuando, una vez efectuados los cálculos, la incógnita solo aparece multiplicada por un número, como en $2x+3=11$. En una ecuación de primer grado no aparece $x^2$.

Antes de resolverla se establece el **dominio** $D$, es decir, el conjunto de valores entre los que se busca una solución y para los que ambos miembros están definidos, es decir, se pueden calcular. La expresión $x\in D$ se lee «$x$ pertenece a $D$». El símbolo $\mathbb R$ representa el conjunto de los números reales, es decir, todos los números que ocupan un lugar en la recta numérica, como los enteros, las fracciones y los números como $\sqrt2$. Por ejemplo, si $D=\mathbb R$, el valor $\dfrac52$ es solución de $2x=5$ porque $2\cdot\dfrac52=5$. Si solo se piden soluciones enteras, la misma ecuación no tiene ninguna porque $\dfrac52=2{,}5$ no es un número entero.
:::

::::teorema{#equivalenza titolo="Transformaciones reversibles"}
Dos ecuaciones son **equivalentes** si tienen el mismo conjunto de soluciones. Por ejemplo, $2x+3=11$ y $2x=8$ son equivalentes porque ambas tienen como única solución el número $4$. Se escribe $2x+3=11\iff2x=8$, donde el símbolo $\iff$ se lee «si y solo si».

Una vez fijado el dominio, hay dos maneras de transformar una ecuación en otra equivalente, llamadas **principios de equivalencia**.

- Según el primer principio, se suma a ambos miembros una misma expresión, siempre que esté definida en ese dominio. Restar una expresión equivale a sumar su opuesta, es decir, la misma expresión con el signo cambiado. La opuesta de $3$ es $-3$.
- Según el segundo principio, se multiplican ambos miembros por un mismo número distinto de cero. Dividir entre $2$ equivale a multiplicar por $\dfrac12$.
:::dimostrazione
Se representa por $H(x)$ la expresión que se suma y por $c$ el número por el que se multiplica, con $c\ne0$. Para cada $x\in D$, al sumar $H(x)$ a dos números iguales se obtienen dos números iguales, por lo que sumar $H(x)$ a ambos miembros conserva la igualdad. La operación inversa consiste en restar $H(x)$. De manera análoga, multiplicar ambos miembros por $c\ne0$ conserva la igualdad y se vuelve al punto de partida dividiendo entre $c$.

Cada transformación es válida en ambos sentidos. Si para cierto $x$ los dos miembros fuesen iguales después de la transformación, la operación inversa haría que también lo fuesen antes. Por tanto, la transformación conserva asimismo los valores para los que los miembros son distintos, y las dos ecuaciones tienen las mismas soluciones.
:::
::::

:::esempio{titolo="El mismo cambio en los dos platillos"}
Una balanza de dos platillos está en equilibrio cuando los pesos de ambos platillos son iguales. En la figura, el platillo izquierdo contiene dos cajas iguales, representadas conjuntamente por $2x$, y una pesa de tres unidades. El platillo derecho contiene once unidades. Por tanto, el peso $x$ de una caja cumple $2x+3=11$.

Se retiran tres unidades de cada platillo. Quedan dos cajas en un lado y ocho unidades en el otro, es decir, $2x=8$. Al dividir ambos pesos entre dos se obtiene $x=4$. En efecto, $2\cdot4+3=11$.

Si se restasen tres unidades de un solo platillo, se perdería el equilibrio porque a la izquierda quedarían $8$ unidades y a la derecha $11$.

::grafico{xmin=-5.2 xmax=5.2 ymin=-0.45 ymax=3.75 assi=0 uguale=1 poligoni="0,1.48 -0.75,0 0.75,0;-4.2,1.28 -1.1,1.28 -1.28,1.04 -4.02,1.04;1.1,1.28 4.2,1.28 4.02,1.04 1.28,1.04;-3.92,1.28 -2.37,1.28 -2.37,2.01 -3.92,2.01;-2.16,1.28 -1.42,1.28 -1.42,1.82 -2.16,1.82;2.04,1.28 3.33,1.28 3.33,2.15 2.04,2.15" linee="-2.65,2.85 2.65,2.85;-2.65,2.85 -4.2,1.28;-2.65,2.85 -1.1,1.28;2.65,2.85 1.1,1.28;2.65,2.85 4.2,1.28;0,1.48 0,2.85" etichette="-3.35,1.54,2x;-1.98,1.46,3;2.48,1.57,11" titolo="La balanza representa la ecuación 2x + 3 = 11"}
:::

:::attenzione{titolo="Un paso en el que se pierden soluciones"}
Un producto vale cero cuando al menos uno de sus factores vale cero. Por tanto, la ecuación $x(x-2)=0$ tiene dos soluciones, $x=0$, que anula el primer factor, y $x=2$, que anula el segundo.

En $x(x-2)=0$ solo se puede dividir entre $x$ cuando $x\ne0$ porque la división entre cero no está definida. Tras la división quedaría $x-2=0$, de donde solo se obtiene $x=2$. La ecuación inicial también tiene la solución $x=0$. Para recuperarla se estudia el caso excluido antes de la división.

De manera análoga, al multiplicar una ecuación por cero se obtiene $0=0$, sean cuales sean sus miembros. Tanto de $2x=5$ como de $2x=7$ se llega a la misma igualdad $0=0$, de modo que este paso no permite volver atrás.
:::

:::osservazione{titolo="El dominio forma parte de la ecuación"}
La única solución de $x=0$ es el número $0$. Al sumar $\dfrac1x$ a ambos miembros se obtiene

$$
x+\frac1x=\frac1x.
$$

La fracción $\dfrac1x$ no está definida para $x=0$ porque no se puede dividir entre cero. Por tanto, la nueva igualdad solo está definida para $x\ne0$, y el valor que antes era solución de la ecuación ahora queda excluido. Las dos ecuaciones no son equivalentes.

Con una expresión definida en todo el dominio, como $x-1$, no se presenta este problema. Al sumar $x-1$ a ambos miembros de $x=0$ se obtiene $2x-1=x-1$ y, al restar $x-1$, se vuelve a $x=0$.
:::

## Forma normal e interpretación gráfica

::::teorema{#lineari titolo="Reducción a la forma ax = b"}
En $5x+1$, el número $5$, que multiplica a la incógnita, es el **coeficiente** de $x$. El número $1$, que no está multiplicado por $x$, es el **término independiente**, también llamado término constante. Una expresión de este tipo se llama **lineal**.

En la ecuación $5x+1=2x+7$ se restan $2x$ y $1$ de ambos miembros y se obtiene $3x=6$. En este caso, $3=5-2$ y $6=7-1$. Al dividir entre $3$ se obtiene $x=2$. En efecto, $5\cdot2+1=11$ y $2\cdot2+7=11$.

Para expresar los cuatro números con letras se utilizan $\alpha$, $\beta$, $\gamma$ y $\delta$, letras griegas que se leen alfa, beta, gamma y delta. Una ecuación cuyos miembros son $\alpha x+\beta$ y $\gamma x+\delta$ se reduce a $ax=b$, donde $a=\alpha-\gamma$ y $b=\delta-\beta$. La expresión $ax=b$ es la **forma normal** de la ecuación. Si $a\ne0$, el único candidato es $x=\dfrac ba$. Se llama candidato al valor obtenido en los cálculos antes de comprobar el dominio. Es solución si pertenece al dominio.
:::dimostrazione
Se restan $\gamma x$ y $\beta$ de ambos miembros.

$$
\begin{aligned}
\alpha x+\beta&=\gamma x+\delta\\[6pt]
\alpha x-\gamma x+\beta&=\delta\\[6pt]
\alpha x-\gamma x&=\delta-\beta\\[6pt]
(\alpha-\gamma)x&=\delta-\beta.
\end{aligned}
$$

En la última línea se ha sacado $x$ como factor común y se obtiene $ax=b$. Cuando $a\ne0$, el segundo principio de equivalencia permite dividir entre $a$, lo que da lugar a una única igualdad $x=\dfrac ba$. Todos los pasos son equivalentes. La fórmula también incluye el caso $b=0$, que da $x=0$ si el coeficiente es distinto de cero.
:::
::::

:::esempio{titolo="La misma ordenada en el punto de corte de las rectas"}
Consideremos $3x-2=x+4$. Al restar $x$ de ambos miembros queda $2x-2=4$. Al sumar $2$ a ambos miembros queda $2x=6$, de donde $x=3$. Al efectuar la comprobación en el problema inicial se obtiene $3\cdot3-2=7$ y $3+4=7$.

En el plano cartesiano cada punto tiene dos coordenadas, la **abscisa** $x$, que se lee en el eje horizontal, y la **ordenada** $y$, que se lee en el eje vertical. Las gráficas de $y=3x-2$ y $y=x+4$ son dos rectas. En cada recta, la ordenada de cada punto es el valor del miembro correspondiente calculado para la abscisa del punto.

Las dos rectas se cortan en el punto $P$ de coordenadas $(3,7)$. La abscisa $3$ es la solución y la ordenada $7$ es el valor común de ambos miembros. En la figura, los dos segmentos que parten de $P$ llegan a los ejes en $3$ y en $7$, respectivamente.

::grafico{f="3*x-2;x+4" xmin=-1 xmax=6 ymin=-4 ymax=15 punti="3,7,pieno,P" segmenti="3,0,3,7;0,7,3,7" titolo="En P, la abscisa es la solución y la ordenada es el valor común"}
:::

## Paréntesis y signos

:::esempio{#parentesi titolo="Desarrollo del miembro con coeficiente negativo"}
Por la propiedad distributiva, un número que multiplica a una suma multiplica a cada término de la suma, de modo que $2(x+1)=2\cdot x+2\cdot1=2x+2$.

Para resolver $-3(2x-5)+4=2(x+1)+1$, se distribuye el factor $-3$ entre $2x$ y $-5$. El producto por $-5$ es positivo porque el producto de dos números negativos es positivo, de modo que $(-3)\cdot(-5)=+15$. En el miembro derecho se combina el $2$ del desarrollo con el término independiente $1$.

$$
\begin{aligned}
-3(2x-5)+4&=2(x+1)+1\\[6pt]
-6x+15+4&=2x+2+1\\[6pt]
-6x+19&=2x+3\\[6pt]
16&=8x\\[6pt]
x&=2.
\end{aligned}
$$

En la cuarta línea se ha sumado $6x$ y se ha restado $3$ en ambos miembros.

Al sustituir en la ecuación inicial, para $x=2$ la expresión $2x-5$ vale $-1$ y el miembro izquierdo vale $-3\cdot(-1)+4=7$. A la derecha, $x+1$ vale $3$ y se obtiene $2\cdot3+1=7$.

En las gráficas de $y=-6x+19$ y de $y=2x+3$, el coeficiente de $x$ se llama **pendiente** de la recta. Si la pendiente es positiva, la ordenada aumenta cuando aumenta $x$, y si es negativa, disminuye. Antes del punto de corte, la recta del miembro izquierdo está por encima porque su pendiente es negativa y la de la otra recta es positiva. Por ejemplo, para $x=0$ los miembros valen $19$ y $3$. Después del punto de corte se invierte el orden y para $x=3$ valen $1$ y $9$.

::grafico{f="-6*x+19;2*x+3" xmin=-0.2 xmax=4.2 ymin=-6 ymax=20 punti="2,7,pieno" titolo="Los miembros coinciden en x = 2 y cambian de orden al pasar por ese punto"}
:::

:::osservazione{titolo="Mantener intacta la expresión entre paréntesis"}
En $4(x-3)=2(x-3)+10$, la expresión $x-3$ aparece en ambos miembros y se trata como un solo grupo. Al restar $2(x-3)$ de ambos miembros queda $2(x-3)=10$ porque cuatro grupos menos dos grupos son dos grupos. Al dividir entre $2$ se obtiene $x-3=5$ y al sumar $3$ se obtiene $x=8$.

Desarrollar los dos productos lleva al mismo resultado porque de $4x-12=2x-6+10$ se deduce $2x=16$. En el primer procedimiento no aparecen los productos $4\cdot(-3)$ y $2\cdot(-3)$, por lo que no hay que comprobar dos signos negativos en el desarrollo.
:::

:::esempio{titolo="Restar el valor de todo un grupo"}
En $11-[2(x+1)-3(x-2)]=17$, los corchetes encierran un grupo que se resta en su totalidad de $11$. Se llama $G$ al valor de este grupo. La ecuación se convierte en $11-G=17$. Al restar $11$ de ambos miembros se obtiene $-G=6$ y al multiplicar por $-1$ se deduce $G=-6$.

Al desarrollar el grupo se obtiene

$$
G=2x+2-3x+6=8-x,
$$

donde $+6$ es el producto $(-3)\cdot(-2)$. Por tanto, $8-x=-6$. Al restar $8$ se obtiene $-x=-14$ y al multiplicar por $-1$ se obtiene $x=14$.

En la comprobación, $2(x+1)$ vale $2\cdot15=30$ y $3(x-2)$ vale $3\cdot12=36$. El grupo vale $30-36=-6$, por lo que es negativo. Restar un número negativo equivale a sumar su opuesto, de modo que $11-(-6)=11+6=17$. Por tanto, al restar el grupo, el valor inicial $11$ aumenta hasta $17$. Como se ha escrito primero $G=-6$, se conoce el signo del grupo antes de calcular $x$.
:::

## Denominadores y condiciones de existencia

::::teorema{#frazioni titolo="Eliminación de denominadores"}
En una fracción, el **numerador** es el número o la expresión que está encima de la raya de fracción y el **denominador** es el que está debajo. En $\dfrac{x-1}{4}$, el numerador es $x-1$ y el denominador es $4$. Un **múltiplo común** de dos denominadores es un número divisible por ambos. Por ejemplo, $12$ y $24$ son múltiplos comunes de $4$ y $6$. El menor de los múltiplos comunes positivos, en este caso $12$, es el **mínimo común múltiplo**, que se abrevia mcm.

Se pueden multiplicar ambos miembros por un múltiplo común de los denominadores cuando está definido y es distinto de cero para todo $x$ del dominio inicial. Así se obtiene una ecuación equivalente en el mismo dominio, en la que ya no aparecen las fracciones.

Una ecuación con la incógnita en un denominador se llama **racional**. Una fracción con denominador cero no está definida. Por eso, en una ecuación racional se excluyen del dominio los valores de $x$ que anulan algún denominador. Las condiciones que los excluyen, como $x\ne-1$, son las **condiciones de existencia**. El dominio formado por todos los números reales salvo $-1$ se escribe $D=\mathbb R\setminus\{-1\}$.
:::dimostrazione
Se representa el múltiplo por $M(x)$. Para cada valor admisible, $M(x)$ es un número distinto de cero. Por tanto, la multiplicación por $M(x)$ se puede invertir dividiendo entre $M(x)$, como en el segundo principio de equivalencia. Para los denominadores numéricos basta con elegir un múltiplo común positivo. En el caso de los denominadores literales, es decir, los que contienen la incógnita, se excluyen primero los valores que los anulan y se mantiene esa exclusión aunque las fracciones desaparezcan tras la multiplicación.
:::
::::

:::esempio{titolo="Multiplicar todos los términos"}
En $\dfrac{x-1}{4}-\dfrac{x+2}{6}=1$, los denominadores son $4$ y $6$ y su mínimo común múltiplo es $12$. El factor $12$ multiplica a todos los términos de la ecuación, incluido el término $1$ del segundo miembro.

Como $12:4=3$ y $12:6=2$, las dos fracciones se convierten en $3(x-1)$ y $2(x+2)$.

$$
\begin{aligned}
3(x-1)-2(x+2)&=12\\[6pt]
3x-3-2x-4&=12\\[6pt]
x-7&=12\\[6pt]
x&=19.
\end{aligned}
$$

El signo menos que precede a la segunda fracción se ha aplicado a los dos términos de $2(x+2)$.

Al comprobar la ecuación inicial con $x=19$ se obtiene $\dfrac{18}{4}-\dfrac{21}{6}=\dfrac92-\dfrac72=\dfrac22=1$.
:::

:::esempio{titolo="Candidato admisible y valor excluido"}
En $\dfrac{x-3}{x+1}=\dfrac13$, el denominador $x+1$ vale cero para $x=-1$. Se excluye de entrada $x=-1$, por lo que el dominio es $D=\mathbb R\setminus\{-1\}$. Al multiplicar por el múltiplo común $3(x+1)$, a la izquierda se simplifica $x+1$ y a la derecha se simplifica $3$.

$$
\begin{aligned}
3(x-3)&=x+1\\[6pt]
3x-9&=x+1\\[6pt]
2x&=10\\[6pt]
x&=5.
\end{aligned}
$$

En la tercera línea se ha restado $x$ y se ha sumado $9$ en ambos miembros. El candidato $5$ es distinto de $-1$, por lo que pertenece al dominio, y al sustituirlo se obtiene $\dfrac{5-3}{5+1}=\dfrac26=\dfrac13$. La figura sitúa los dos valores en la recta numérica.

::grafico{xmin=-3 xmax=7 ymin=-0.7 ymax=0.75 uguale=1 assi=0 vettori="-2.75,0,6.61,0" punti="-1,0,vuoto;5,0,pieno" etichette="-1.15,-0.34,−1;4.88,-0.34,5;6.7,0.13,x" titolo="El círculo vacío señala el valor excluido y el punto relleno, la solución"}
:::

:::attenzione{titolo="La simplificación conserva el dominio inicial"}
En $\dfrac{x-3}{x-3}=0$, el denominador vale cero para $x=3$, por lo que el dominio excluye $x=3$. Para cualquier otro valor, la fracción divide un número distinto de cero entre sí mismo, de modo que vale $1$ para todo $x$ admisible. Como $1\ne0$, ningún valor del dominio hace iguales los dos miembros. Por tanto, la ecuación no tiene soluciones y $S=\varnothing$. Una ecuación sin soluciones se llama **incompatible**.

Al multiplicar por $x-3$ en la misma ecuación se obtiene $x-3=0$ y se halla el candidato $x=3$, excluido del dominio.

La figura muestra el miembro izquierdo, es decir, la recta horizontal $y=1$ a la que le falta un punto en $x=3$, y el miembro derecho sobre la recta $y=0$.

::grafico{f="1;0" xmin=-1 xmax=6 ymin=-0.75 ymax=1.85 punti="3,1,vuoto" titolo="El miembro izquierdo vale 1 salvo en x = 3 y nunca alcanza el valor cero"}
:::

:::esempio{titolo="Los productos cruzados en una proporción"}
Una **proporción** es una igualdad entre dos razones, es decir, entre dos fracciones. La expresión $x:4=8:2$ tiene el mismo significado que $\dfrac x4=\dfrac82$.

En $\dfrac{x}{x+2}=\dfrac34$, el denominador variable impone $x\ne-2$. Al multiplicar ambos miembros por $4(x+2)$ se obtiene $4x=3(x+2)$ porque a la izquierda se simplifica $x+2$ y a la derecha se simplifica $4$. Al desarrollar se obtiene $4x=3x+6$ y al restar $3x$ se obtiene $x=6$. Este paso es reversible en el dominio admitido, por lo que $x=6$ es el único candidato. La comprobación $\dfrac6{6+2}=\dfrac68=\dfrac34$ permite verificar tanto que la fracción está definida, porque el denominador $8$ es distinto de cero, como que se cumple la igualdad.

La expresión «productos cruzados» describe el resultado de esa multiplicación, en la que el numerador de cada fracción se multiplica por el denominador de la otra. Este paso se justifica una vez excluidos los ceros de los denominadores, porque solo entonces el factor $4(x+2)$ es distinto de cero.
:::

## Ecuación determinada, ecuación incompatible e identidad

::::teorema{#classificazione titolo="Los tres resultados de la reducción"}
Tres ecuaciones ya reducidas ilustran los tres resultados.

- $2x=6$ tiene como única solución $x=3$. Una ecuación con una sola solución se llama **determinada**.
- $0x=5$ no tiene soluciones porque $0x$ vale cero para todo $x$ y $0\ne5$. Una ecuación sin soluciones se llama **incompatible**.
- $0x=0$ es verdadera para todo $x$. Una igualdad verdadera para cada valor del dominio se llama **identidad**.

En general, tras efectuar transformaciones equivalentes en el dominio $D$, la forma $ax=b$ tiene a lo sumo una solución si $a\ne0$. Si $a=0$ y $b\ne0$, no existe solución. Si $a=b=0$, todo elemento de $D$ es solución y se tiene una identidad en $D$.
:::dimostrazione
En el primer caso solo queda el candidato $\dfrac ba$, que es solución si pertenece a $D$. Si no pertenece a $D$, no hay soluciones. Cuando $a=0$, el producto de la izquierda vale cero para todo $x$. Por tanto, la igualdad $0=b$ es siempre falsa si $b\ne0$ y siempre verdadera si $b=0$. Por equivalencia, estos resultados se aplican a la ecuación inicial, que tiene las mismas soluciones que la forma reducida.
:::
::::

:::esempio{titolo="Rectas paralelas o coincidentes"}
En $2(x+1)=2x+3$, el desarrollo del primer miembro es $2x+2$. Ambos miembros tienen coeficiente $2$ y términos independientes distintos. Al restar $2x$ queda $2=3$, que es una igualdad falsa, por lo que la ecuación es incompatible. Las rectas correspondientes $y=2x+2$ y $y=2x+3$ tienen la misma pendiente y son paralelas. Se mantienen separadas por una distancia vertical de una unidad porque $(2x+3)-(2x+2)=1$ para todo $x$. En la primera figura, los puntos señalados tienen abscisa $0$, para la que los miembros valen $2$ y $3$.

En cambio, en $2(x+1)=2x+2$ el segundo miembro coincide con el desarrollo del primero. Al restar $2x+2$ queda $0=0$, por lo que la ecuación es una identidad. Las rectas se superponen, de modo que para cada abscisa los dos miembros tienen la misma ordenada. En la segunda figura se señalan los puntos de abscisas $-1$, $0$ y $1$, en los que ambos miembros valen $0$, $2$ y $4$, respectivamente.

::grafico{f="2*x+2;2*x+3" xmin=-3.2 xmax=3 ymin=-4.5 ymax=8.8 punti="0,2,pieno;0,3,pieno" titolo="Los miembros de una ecuación incompatible describen dos rectas paralelas"}

::grafico{f="2*x+2" xmin=-3.2 xmax=3 ymin=-4.5 ymax=8.8 punti="-1,0,pieno;0,2,pieno;1,4,pieno" titolo="En una identidad, una sola recta representa a ambos miembros"}
:::

:::osservazione{titolo="Dos soluciones distintas para miembros lineales"}
Supongamos que una igualdad entre dos miembros lineales se cumple para dos valores distintos de $x$. La diferencia entre el primer miembro y el segundo es de la forma $ax-b$, y la igualdad se cumple exactamente cuando esta diferencia es cero. Por tanto, la diferencia se anula en dos puntos. El caso $a\ne0$ solo admitiría un cero, que sería $x=\dfrac ba$. En consecuencia, $a=0$. La diferencia se reduce entonces a $-b$ y, puesto que existe al menos una solución, también debe cumplirse $b=0$. La igualdad es una identidad en el dominio.

Es necesario que los miembros sean lineales. La ecuación $x^2=x$ contiene $x^2$ y se cumple para $x=0$ y $x=1$ porque $0^2=0$ y $1^2=1$. No es una identidad porque en $x=2$ se obtiene $4\ne2$.
:::

## Ecuaciones con un parámetro

:::esempio{#parametri titolo="Estudiar primero el valor que anula el coeficiente"}
Un **parámetro** es una letra que representa un número fijo cuyo valor no se especifica.

En el problema $mx+4=2x+1$, la incógnita es $x$ y $m$ es un número fijo cuyo efecto se quiere estudiar. Al restar $2x$ y $4$ de ambos miembros se obtiene $mx-2x=-3$. Al sacar $x$ como factor común se obtiene la forma reducida $(m-2)x=-3$. El coeficiente de $x$ es $m-2$ y vale cero para $m=2$.

- Para $m=2$ se obtiene $0x=-3$, sin soluciones.
- Para $m\ne2$ se divide entre $m-2$ y la única solución es $x=\dfrac{-3}{m-2}$.

Por ejemplo, si $m=1$, el coeficiente es $-1$ y de $-x=-3$ se obtiene $x=3$. Los miembros iniciales valen $1\cdot3+4=7$ y $2\cdot3+1=7$. Dividir directamente entre $m-2$ impediría clasificar el caso $m=2$ porque la división solo está permitida cuando $m\ne2$.
:::

:::esempio{titolo="Un caso particular en el que todos los valores son soluciones"}
En la ecuación $(m-2)x=m-2$, tanto el coeficiente como el término independiente se anulan para $m=2$. Para ese valor se tiene $0x=0$ y todo número real es solución de la ecuación. Para $m\ne2$ se puede dividir entre $m-2$ y queda $x=1$. Al sustituir $1$ se obtiene $m-2$ en ambos miembros para todo $m$, por lo que $x=1$ es solución para cualquier valor del parámetro. La solución solo es única para $m\ne2$.
:::

:::esempio{titolo="Elegir el parámetro que da una solución prefijada"}
Se busca $m$ para que $x=2$ sea solución de $(m+1)x=3m-1$. Al sustituir el valor dado, el primer miembro se convierte en $(m+1)\cdot2=2m+2$. La ecuación que hay que resolver pasa a ser $2m+2=3m-1$, donde la letra cuyo valor se busca es $m$. Al restar $2m$ y sumar $1$ a ambos miembros se obtiene $3=m$, es decir, $m=3$.

Con ese parámetro, la ecuación inicial es $4x=8$, cuya única solución es $x=2$. Para el parámetro $m=-1$ se tendría $0x=-4$, sin soluciones.

En cada paso hay que hallar el valor de una sola letra. En la primera sustitución se conoce $x$ y se busca $m$. En la última comprobación se conoce $m$ y se busca $x$.
:::

## Modelos y comprobación de las condiciones del problema

:::esempio{#problemi titolo="Una solución algebraica debe ser un valor posible"}
El **modelo** de un problema es la ecuación que expresa sus datos.

Un taller cobra $8$ euros de inscripción y $3$ euros por cada actividad. Si $n$ es el número de actividades, el coste es de $8+3n$ euros. El número de actividades puede ser $0$, $1$, $2$, $3$ y así sucesivamente, por lo que el dominio del problema es el conjunto de los enteros no negativos. Para un total de $26$ euros, la ecuación es $8+3n=26$. Al restar $8$ se obtiene $3n=18$ y, por tanto, $n=6$. La comprobación da $8+3\cdot6=26$.

Para un total de $25$ euros, la misma fórmula daría $3n=17$, es decir, $n=\dfrac{17}{3}$. Este valor está entre $5$ y $6$ porque $3\cdot5=15$ y $3\cdot6=18$, mientras que solo se pueden contratar actividades completas. Cinco actividades cuestan $8+15=23$ euros y seis cuestan $26$, por lo que no se puede alcanzar el total de $25$ euros.

En la figura, el eje horizontal representa $n$ y el vertical, el coste $C$. Los puntos rellenos representan los costes de $4$, $5$, $6$ y $7$ actividades. El segmento situado a la altura $25$ corta la recta en el punto vacío, de abscisa $\dfrac{17}{3}$.

::grafico{xmin=3.25 xmax=7.55 ymin=17.2 ymax=32 assi=0 linee="3.65,18.25 7.3,18.25;3.65,18.25 3.65,31.25;3.65,18.95 7.25,29.75;4,18.12 4,18.38;5,18.12 5,18.38;6,18.12 6,18.38;7,18.12 7,18.38" segmenti="3.65,25,7.25,25" punti="4,20,pieno;5,23,pieno;6,26,pieno;7,29,pieno;5.666666667,25,vuoto" etichette="3.32,24.91,25;3.52,31.36,C;7.36,18.3,n;3.94,17.62,4;4.94,17.62,5;5.94,17.62,6;6.94,17.62,7" titolo="La recta del modelo alcanza la altura 25 entre dos cantidades admisibles de actividades"}
:::

:::esempio{titolo="Números consecutivos y paridad"}
Dos enteros son consecutivos cuando el segundo se obtiene sumando $1$ al primero, como ocurre con $9$ y $10$. Si $n$ es el menor de dos enteros consecutivos, el otro es $n+1$ y su suma es $n+(n+1)=2n+1$. Al imponer que la suma sea $19$ se deduce $2n+1=19$, por lo que $2n=18$ y $n=9$. Los números son $9$ y $10$.

En cambio, una suma de $20$ daría $2n=19$, es decir, $n=\dfrac{19}{2}$, que no es un entero. En general, si $n$ es entero, el número $2n$ es par porque es el doble de un entero. Al sumar $1$ a un número par se obtiene un número impar, por lo que $2n+1$ siempre es impar. Así pues, se puede descartar que la suma sea par incluso antes de resolver la ecuación.
:::

:::esempio{titolo="La media en una ecuación"}
La **media** de varios números es su suma dividida entre la cantidad de números. La media de tres números es $8$ y los dos primeros son $5$ y $9$. Si $x$ es el tercero, la ecuación es $\dfrac{5+9+x}{3}=8$. Al multiplicar por $3$ se obtiene $14+x=24$ y, por tanto, $x=10$. La comprobación da $\dfrac{5+9+10}{3}=\dfrac{24}{3}=8$.
:::

:::esempio{titolo="Comprobar cuándo es válido un modelo"}
Dos recipientes contienen inicialmente $3$ y $15$ litros. El primero recibe $2$ litros por minuto y el segundo pierde $1$ litros por minuto. Mientras se mantengan ambos flujos, transcurridos $t$ minutos los volúmenes son $3+2t$ y $15-t$. Los volúmenes son iguales cuando $3+2t=15-t$. Al sumar $t$ y restar $3$ se obtiene $3t=12$ y, por tanto, $t=4$. Los dos volúmenes son $3+2\cdot4=11$ litros y $15-4=11$ litros.

Si el primer recipiente tiene una capacidad de $10$ litros, se llena cuando $3+2t=10$, es decir, para $t=\dfrac72$. En ese instante se interrumpe el flujo de entrada y, a partir de entonces, la expresión $3+2t$ ya no da su volumen. En ese caso, $t=4$ no pertenece al intervalo en el que son válidas ambas expresiones porque $4>\dfrac72$.
:::

## Despeje de fórmulas

:::esempio{#formule titolo="Calcular un lado a partir del perímetro"}
Una **fórmula inversa** se obtiene al despejar otra letra en una fórmula conocida, siguiendo los mismos pasos que para resolver una ecuación.

El perímetro $P$ de un rectángulo de base $b$ y altura $h$ cumple $P=2b+2h$. Si se conocen $P$ y $b$, la incógnita es $h$. Se resta $2b$ de ambos miembros y se divide entre $2$.

$$
2h=P-2b,\qquad h=\frac P2-b.
$$

La mitad del perímetro, $\dfrac P2$, se llama semiperímetro y es la suma de una base y una altura. Con $P=30\,\mathrm{cm}$ y $b=6\,\mathrm{cm}$, el semiperímetro es $15\,\mathrm{cm}$ y se obtiene $h=15-6=9\,\mathrm{cm}$. El perímetro calculado a partir de los dos lados es de $2(6+9)=30$ centímetros.

El modelo exige $b>0$ y $P>2b$ porque la altura debe ser positiva. Para $P=2b$ la fórmula daría una altura nula, que no corresponde a un rectángulo.

::grafico{xmin=-1.5 xmax=7.45 ymin=-1.03 ymax=10.28 uguale=1 assi=0 poligoni="0,0 6,0 6,9 0,9" etichette="2.8,-0.58,b;-0.75,4.4,h;2.29,9.45,6 cm;6.3,4.4,9 cm" titolo="El semiperímetro es la suma de la base y la altura"}
:::

:::esempio{titolo="Calcular el tiempo a partir de una medida"}
Un depósito contiene $V_0$ litros cuando se abre un grifo. El símbolo $V_0$ se lee «uve sub cero» y representa el volumen inicial. El **caudal** $q$ es el número de litros que entran cada minuto. Mientras se mantenga el caudal constante $q$, en $t$ minutos entran $qt$ litros y el volumen en el instante $t$ es $V=V_0+qt$, con $t$ en minutos y $q$ en litros por minuto. La diferencia $V-V_0$ mide la cantidad de agua añadida. Al restar $V_0$ de ambos miembros se obtiene $V-V_0=qt$. Si $q>0$, se divide entre $q$ y el tiempo necesario para alcanzar el volumen $V$ es

$$
t=\frac{V-V_0}{q}.
$$

Para $V_0=5$, $q=3$ y $V=17$, se han añadido $17-5=12$ litros de agua. Se obtienen $t=\dfrac{12}{3}=4$ minutos y la comprobación da $5+3\cdot4=17$. En cambio, al dividir solo el volumen final entre el caudal se obtendrían $\dfrac{17}{3}$ minutos, es decir, el tiempo necesario para llenar el depósito partiendo de cero.

Si $q=0$, el volumen se mantiene en $V_0$ en todo momento. Es imposible alcanzar un volumen distinto de $V_0$, mientras que el volumen $V_0$ se da en todo instante y, por tanto, no permite determinar un tiempo único.
:::

:::osservazione{titolo="Proporcionalidad entre variaciones"}
Con $V=V_0+qt$, el cociente $\dfrac Vt$ depende de $t$ si $V_0\ne0$. Con $V_0=5$ y $q=3$, para $t=1$ el cociente vale $8$ y para $t=2$ vale $\dfrac{11}{2}$. Por eso se utiliza la diferencia entre dos medidas $V_1$ y $V_2$ tomadas en los instantes $t_1$ y $t_2$. Las dos fórmulas son $V_1=V_0+qt_1$ y $V_2=V_0+qt_2$. Al restar la primera de la segunda, se elimina el término $V_0$ y se obtiene $V_2-V_1=q(t_2-t_1)$. Si los instantes son distintos, se divide entre $t_2-t_1$ y el cociente entre la diferencia de volumen y la diferencia de tiempo da el caudal $q$. Por ejemplo, un aumento de $9$ litros en $3$ minutos indica un caudal de $\dfrac93=3$ litros por minuto, sea cual sea el volumen inicial. La variación de volumen es, por tanto, directamente proporcional al tiempo transcurrido, es decir, su cociente es constante.

Una vez hallado el caudal, una de las medidas permite calcular $V_0=V_1-qt_1$.
:::
