---
titolo: "Valor actual neto, tasa interna de rentabilidad y comparación de inversiones"
sommario: "Valor actual neto, tasa interna de rentabilidad, comparación de proyectos, coste efectivo de un préstamo y plazo de recuperación de la inversión."
---

## Valor actual neto

:::definizione{#van titolo="Valor actual neto"}
Un proyecto requiere pagos y genera cobros en diferentes fechas. Para expresar el saldo en euros a partir de la fecha inicial, descontar cada flujo de caja al instante $0$ a la misma tasa de valoración.

Sea $C_0>0$ el desembolso en el instante $0$. Denota el flujo de caja en el instante $t_k>0$ por $F_k$, positivo para un cobro y negativo para un pago. Si $i>-1$ es la tasa efectiva para la unidad de tiempo usada para medir el $t_k$, el conjunto $q=1+i$ y $v=q^{-1}$. El **valor actual neto** es
$$
\operatorname{VAN}(i)=-C_0+\sum_{k=1}^n F_kv^{t_k}.
$$
El plazo $-C_0$ ya está en el tiempo-$0$ euros. El factor $v^{t_k}$ expresa también el flujo de caja debido a $t_k$ en el tiempo-$0$ euros, y, por tanto, la suma mide el exceso del valor actual de cobros sobre ese de pagos.
:::

:::esempio{titolo="Dos cobros tras un desembolso inicial"}
Una inversión cuesta $100\,\mathrm{EUR}$ hoy y paga $60\,\mathrm{EUR}$ al final de cada uno de los próximos dos años. A una tasa efectiva anual de $10\%$, el primer cobro vale $\dfrac{60}{1{,}1}\,\mathrm{EUR}$ hoy y el segundo vale $\dfrac{60}{1{,}1^2}\,\mathrm{EUR}$. El desembolso inicial entra en su cantidad total, por lo que
$$
\begin{aligned}
\operatorname{VAN}(0{,}10)
&=-100+\frac{60}{1{,}1}+\frac{60}{1{,}1^2}\\[6pt]
&\approx 4{,}13\,\mathrm{EUR}.
\end{aligned}
$$
Los dos cobros tienen la misma cantidad nominal. El segundo llega un año después, y, por tanto, su valor actual es menor. La suma de los cobros con descuento excede el desembolso en aproximadamente $4{,}13\,\mathrm{EUR}$.

::grafico{assi=0 uguale=1 unicolore=1 legenda=0 xmin=-0.6 xmax=3 ymin=-1.3 ymax=0.95 linee="-0.3,0 2.55,0;2.43,0.06 2.55,0 2.43,-0.06;0,-0.04 0,0.04;1,-0.04 1,0.04;2,-0.04 2,0.04" vettori="0,0,0,-1;1,0,1,0.6;2,0,2,0.6" etichette="-0.22,-1.12,100;0.88,0.72,60;1.88,0.72,60;0.1,0.12,0;1.1,-0.15,1;2.1,-0.15,2;2.75,-0.03,t" titolo="Flujos de caja de inversión en euros, con $t$ en años. La flecha hacia abajo es el desembolso de $100$ en el momento $0$. Las flechas hacia arriba son cobros de $60$ en los momentos $1$ y $2$."}
:::

:::osservazione
Si la alternativa es renunciar al proyecto y la tasa $i$ mide el coste de oportunidad de los fondos en el modelo, la **regla del VAN** da tres posibles resultados.

- Si es $\operatorname{VAN}(i)>0$, el proyecto crea valor adicional en relación con la alternativa.
- Si $\operatorname{VAN}(i)=0$, el valor de los cobros compensa exactamente el valor de los pagos a la tasa dada.
- Si es $\operatorname{VAN}(i)<0$, los cobros valen menos que los pagos.

Si los cobros valen $1000\,\mathrm{EUR}$ hoy a la tasa dada y el precio de compra es el único coste, $1000\,\mathrm{EUR}$ es el precio de equilibrio. Reducir el precio en $40\,\mathrm{EUR}$ aumenta el VAN en $40\,\mathrm{EUR}$ porque el precio es un flujo de caja de tiempo de $0$.
:::

:::esempio{titolo="Ingresos y costes en una misma fecha"}
Hoy en día una máquina cuesta $600\,\mathrm{EUR}$. Después de un año genera ingresos de $500\,\mathrm{EUR}$ y requiere mantenimiento que cuesta $60\,\mathrm{EUR}$. Al final del segundo año se vende por $242\,\mathrm{EUR}$. Los dos primeros importes futuros caen en la misma fecha, y, por tanto, el flujo de caja neto en el primer año es $500-60=440\,\mathrm{EUR}$. A una tasa anual de $10\%$,
$$
\operatorname{VAN}(0{,}10)
=-600+\frac{440}{1{,}1}+\frac{242}{1{,}1^2}
=-600+400+200=0.
$$
Los ingresos netos de la venta contribuyen al valor del proyecto porque son un cobro de efectivo futuro. Si se recibieran un año antes, su factor de descuento diferiría del factor del segundo año.
:::

## Tasa interna de retorno

:::definizione{#tir titolo="Tasa interna de retorno"}
En un cálculo de VAN se da la tasa. Alternativamente, establecer el valor neto de la inversión igual a cero determina la tasa a la que los flujos de caja futuros son equivalentes al desembolso inicial.

Una tasa $i^*>-1$ es una **tasa interna de retorno**, o TIR, si es $\operatorname{VAN}(i^*)=0$. La tasa se expresa por unidad de tiempo en el que se miden las fechas. Para un desembolso inicial $C_0>0$ y un solo cobro $M>0$ después de $T>0$ períodos, la ecuación de equilibrio da
$$
\begin{aligned}
C_0&=M(1+i^*)^{-T},\\[6pt]
(1+i^*)^T&=\frac{M}{C_0},\\[6pt]
i^*&=\left(\frac{M}{C_0}\right)^{\frac{1}{T}}-1.
\end{aligned}
$$
La relación $\dfrac{M}{C_0}$ es el factor de crecimiento para el intervalo completo. Elevar ese factor a la potencia $\dfrac{1}{T}$ da el factor de crecimiento correspondiente para una unidad de tiempo.
:::

:::esempio{titolo="De la rentabilidad a dos años al tipo anual"}
Un desembolso de $1000\,\mathrm{EUR}$ es seguido por un solo cobro de $1210\,\mathrm{EUR}$ en el instante $2$, medido en años. El factor de dos años es $1{,}21$. Dado que $1{,}1^2=1{,}21$, la tasa anual es $10\%$. Sustituirlo en la ecuación de equilibrio da $\dfrac{1210}{1{,}1^2}=1000$.

La ganancia total es $21\%$ del desembolso. Una inversión hipotética que crece al tipo compuesto equivalente gana $100\,\mathrm{EUR}$ en el primer año y $110\,\mathrm{EUR}$ en el segundo porque el interés del segundo año se calcula sobre $1100\,\mathrm{EUR}$. La inversión real hace un solo pago al final del segundo año.
:::

:::osservazione
Para fechas de pago enteras, la sustitución $v=(1+i)^{-1}$ convierte la ecuación TIR en un polinomio en $v$. Las raíces relevantes son los valores reales $v>0$ porque $1+i>0$. Cada uno da una tasa $i=v^{-1}-1$.

Para los flujos de caja $(-300,165,181{,}5)$ en las fechas $0,1,2$, la ecuación es $-300+165v+181{,}5v^2=0$. Con $v=\dfrac{10}{11}$, el primer año es $150$ y el segundo año es $150$, con $i^*=10\%$. Además de comprobar el álgebra, la sustitución verifica la equivalencia en términos de efectivo.
:::

## Unicidad de la TIR en inversiones convencionales

::::teorema{#unicita-tir titolo="Existencia y unicidad de la TIR de una inversión convencional"}
Sea $C_0>0$ y supóngase que $F_k\geq 0$ para todo $k$, con al menos un $F_k>0$. Supongamos que todos los tiempos $t_k$ son positivos. El VAN es continuo y estrictamente decreciente en $(-1,+\infty)$ y tiene exactamente una TIR $i^*$.

- Si es $\sum_k F_k>C_0$, entonces $i^*>0$.
- Si es $\sum_k F_k=C_0$, entonces $i^*=0$.
- Si es $\sum_k F_k<C_0$, entonces $-1<i^*<0$.

Además, a una tasa dada $i>-1$, el VAN es positivo precisamente cuando $i<i^*$. En este caso, la comparación de la TIR con la tasa de valoración determina el signo de VAN.

::grafico{f="-300+165/(1+x/100)+181.5/(1+x/100)^2" xmin=-40 xmax=160 ymin=-400 ymax=600 asintoti="y=-300" punti="0,46.5,pieno;10,0,pieno" etichette="17,70,i* = 10%" nomi="i,VAN" legenda="\operatorname{VAN}(i)" titolo="VAN en euros para un desembolso de $300$ euros y cobros de $165$ y $181{,}5$ euros en las fechas $1$ y $2$, con $i$ en puntos porcentuales. La función es decreciente, vale $46{,}5$ euros en $i=0$, se anula en la única TIR $i^*=10\%$ y tiende a $-300$ euros cuando $i\to+\infty$."}

:::dimostrazione
Cada cobro positivo pierde valor actual a medida que la tasa aumenta. Formalmente, la derivada con respecto a $i$ es
$$
\operatorname{VAN}'(i)
=-\sum_{k=1}^n t_kF_k(1+i)^{-t_k-1}<0.
$$
Al menos un sumando es estrictamente negativo, y los otros no son positivos, y, por tanto, la derivada es negativa en todo el dominio. Como $i\to-1^+$, el factor de descuento para cualquier cobro positivo se aproxima a $+\infty$, y, por tanto, el VAN también se aproxima a $+\infty$. Como $i\to+\infty$, los valores actuales de los cobros tienden a cero, y, por tanto, VAN tiende a $-C_0$. El teorema del valor intermedio da una raíz, y la monotonía estricta la hace única. La comparación con $\operatorname{VAN}(0)=\sum_kF_k-C_0$ determina el signo de la raíz.
:::
::::

:::esempio{titolo="Encontrar la raíz por bisección"}
Una inversión cuesta $260\,\mathrm{EUR}$ y paga $150\,\mathrm{EUR}$ al final de cada uno de los próximos dos años. A una tasa cero, su VAN es $40\,\mathrm{EUR}$. En $20\%$ es $-260+125+\dfrac{625}{6}<0$, y, por tanto, la TIR única se encuentra entre $0\%$ y $20\%$.

El punto medio es $10\%$. A este ritmo, el VAN es $-260+\dfrac{150}{1{,}1}+\dfrac{150}{1{,}1^2}\approx0{,}33\,\mathrm{EUR}$. Dado que es positivo y el VAN está disminuyendo, retenga el intervalo de $10\%$ a $20\%$. Cada iteración reduce a la mitad el ancho del intervalo. La búsqueda termina cuando ambos extremos coinciden con la precisión requerida.

::grafico{f="-260+150/(1+x/100)+150/(1+x/100)^2" xmin=0 xmax=20 ymin=-40 ymax=60 punti="0,40,pieno;10,0.33,pieno;20,-30.83,pieno" segmenti="10,-40,10,60;20,-40,20,60" nomi="i,VAN" legenda="\operatorname{VAN}(i)" titolo="El VAN en euros para el proyecto de $260$ euros con dos cobros de $150$ euros, con $i$ puntos porcentuales. El VAN es de $40$ euros a $i=0$, aproximadamente $0{,}33$ euros a $i=10\%$ y aproximadamente $-30{,}83$ euros a $i=20\%$. Las líneas discontinuas marcan el intervalo retenido después del primer paso."}
:::

## Flujos de efectivo con múltiples cambios de signo

:::attenzione{#tir-multipli titolo="Existencia de varias TIR o de ninguna"}
El mantenimiento importante o un coste de apagado pueden seguir a un cobro. En este caso, descontar una salida futura da un término que aumenta a medida que aumenta la tasa. Por tanto, debe comprobarse la monotonía para el flujo de caja particular.

Para los flujos de caja $-100$, $230$ y $-132$ en los instantes $0$, $1$ y $2$, la ecuación es
$$
-100+230v-132v^2=-(11v-10)(12v-10)=0.
$$
Las dos raíces son $v=\dfrac{10}{11}$ y $v=\dfrac{5}{6}$, ambas positivas. Las tasas correspondientes son, por tanto, $10\%$ y $20\%$. A una tasa de cero, el VAN es $-2\,\mathrm{EUR}$ a pesar de las dos TIR positivas.

Para los flujos de caja $(-100,180,-100)$, la ecuación en su lugar da
$$
-100+180v-100v^2=-100(v-0{,}9)^2-19<0.
$$
El VAN siempre es negativo y no hay TIR. Ambos ejemplos tienen dos cambios de signo, y, por tanto, el número de cambios de signo por sí solo no determina el número de raíces admisibles.
:::

::grafico{f="-100+230/(1+x)-132/(1+x)^2" xmin=0 xmax=0.31 ymin=-2.2 ymax=0.45 punti="0.1,0;0.2,0" etichette="0.105,-0.5,10%;0.205,-0.5,20%" nomi="i,VAN" legenda="\operatorname{VAN}(i)" titolo="VAN de una corriente de flujo de efectivo con dos TIR"}

:::osservazione
Para la corriente de flujo de caja $(-100,230,-132)$, el producto $-(11v-10)(12v-10)$ es positivo cuando $v$ se encuentra entre $\dfrac{5}{6}$ y $\dfrac{10}{11}$. Dado que $i=v^{-1}-1$ disminuye a medida que $v>0$ aumenta, el VAN es positivo precisamente para $10\%<i<20\%$.

Una doble raíz da otro resultado posible. En el caso de $(-100,220,-121)$, se deduce que $\operatorname{VAN}(i)=-(11v-10)^2$. Solo hay una TIR, $10\%$, pero el VAN es negativo en ambos lados. Una tasa que hace que el VAN cero es una tasa de equilibrio. Un cambio de signo es una propiedad separada, determinada por el examen de la función en cada lado.
:::

## Comparación de proyectos mutuamente excluyentes

:::definizione{#confronto-progetti titolo="VAN incremental"}
Dos proyectos son mutuamente excluyentes si a lo sumo se puede emprender uno. Una comparación requiere una tasa de valoración común, una fecha de referencia común y supuestos consistentes sobre los flujos de caja futuros. Si cualquiera de los proyectos es factible con los recursos disponibles, se prefiere el que tiene el mayor VAN, teniendo en cuenta la opción de no emprender ninguno de los dos.

Denota los proyectos por $A$ y $B$. Para construir los flujos de caja incrementales $B-A$, se resta el flujo de caja de $A$ del de $B$ en cada fecha. por la linealidad de la desconducción,
$$
\operatorname{VAN}_{B-A}(i)
=\operatorname{VAN}_B(i)-\operatorname{VAN}_A(i).
$$
El resultado mide el valor adicional $B$ ofrece más de $A$. Si $B$ requiere el mayor desembolso inicial, el flujo de caja de tiempo $0$ de $B-A$ es negativo y representa el capital adicional requerido.
:::

:::esempio{titolo="Rentabilidad porcentual y valor en euros"}
El proyecto $A$ cuesta $100\,\mathrm{EUR}$ hoy y paga $130\,\mathrm{EUR}$ en un año. El proyecto $B$ cuesta $500\,\mathrm{EUR}$ y paga $600\,\mathrm{EUR}$ en la misma fecha. Sus TIR son $30\%$ y $20\%$, respectivamente. A una tasa de valoración de $10\%$, sus valores actuales netos son
$$
\begin{aligned}
\operatorname{VAN}_A&=-100+\frac{130}{1{,}1}=\frac{200}{11},\\[6pt]
\operatorname{VAN}_B&=-500+\frac{600}{1{,}1}=\frac{500}{11}.
\end{aligned}
$$
El VAN de $B$ es mayor en $\dfrac{300}{11}\,\mathrm{EUR}$. Cambiar de $A$ a $B$ cuesta $400\,\mathrm{EUR}$ hoy y genera $470\,\mathrm{EUR}$ adicionales en un año. El retorno de la inversión adicional es de $17{,}5\%$, por encima de la tasa de valoración. La comparación incremental explica por qué $B$ es el preferido en $10\%$.

::grafico{f="-100+130/(1+x/100);-500+600/(1+x/100)" xmin=0 xmax=45 ymin=-100 ymax=100 punti="10,18.18,pieno;10,45.45,pieno;17.5,10.64,vuoto;20,0,pieno;30,0,pieno" segmenti="10,0,10,45.45" nomi="i,VAN" legenda="\operatorname{VAN}_A(i);\operatorname{VAN}_B(i)" titolo="VAN en euros de los proyectos $A$ y $B$ en función de $i$, expresado en puntos porcentuales. Los ceros son las TIR, $30\%$ para $A$ y $20\%$ para $B$. Las curvas se cortan en $i=17{,}5\%$ (círculo hueco). Para $10\%$, el proyecto $B$ tiene el VAN más alto."}
:::

:::osservazione
Un proyecto más corto puede permitir la sustitución, una inversión diferente o un período sin más flujos de caja. Si una máquina dura dos años pero el servicio es necesario para cuatro, una comparación con una máquina de cuatro años debe tener en cuenta lo que sucede a partir del tercer año en adelante. Si la sustitución tiene lugar en los mismos términos, el VAN del segundo ciclo se descuenta de la fecha de sustitución al instante $0$. Para los proyectos disponibles solo una vez, incluya solo los flujos de caja realmente esperados al final de cada proyecto o después de este, como los ingresos netos finales de venta. La elección del horizonte depende del problema económico.

Por ejemplo, una máquina de dos años tiene un VAN de $110\,\mathrm{EUR}$ por ciclo, medido en la fecha de compra para ese ciclo. Una máquina de cuatro años tiene un VAN de $205\,\mathrm{EUR}$. Si la tasa anual es $10\%$ y la máquina de dos años se reemplaza en los mismos términos después de dos años, el valor actual neto de los dos ciclos es
$$
110+\frac{110}{1{,}1^2}\approx200{,}91\,\mathrm{EUR}.
$$
El $110\,\mathrm{EUR}$ del segundo ciclo expresa sus flujos de caja netos en euros del año-$2$. Dividir por $1{,}1^2$ expresa ese saldo en euros de la fecha inicial, y, por tanto, se puede sumar al VAN del primer ciclo. Juntos, los dos ciclos tienen un VAN más bajo que la máquina de cuatro años, aunque los valores calculados por separado al inicio de sus respectivos ciclos suman $220\,\mathrm{EUR}$.
:::

## Tipos de cruce

:::definizione{#tasso-soglia titolo="Tipo de cruce de dos proyectos"}
Una **tasa de cruce** es un valor $i>-1$ tal que $\operatorname{VAN}_B(i)=\operatorname{VAN}_A(i)$. Se encuentra estableciendo $\operatorname{VAN}_{B-A}(i)$ igual a cero. Si los flujos de caja incrementales comprenden un desembolso inicial y cobros futuros no negativos, al menos uno de ellos positivo, el teorema de unicidad se aplica a $B-A$. En ese caso, por debajo de la tasa de cruce, el proyecto $B$ tiene el mayor VAN, y por encima de él ese proyecto tiene el menor VAN.

Este resultado clasifica los dos proyectos. Para decidir si el proyecto preferido crea valor, su VAN también debe compararse con el VAN de la opción de no emprender ninguno de los dos.
:::

:::esempio{titolo="Costes iguales con cobros en fechas distintas"}
Dos proyectos tienen el mismo coste inicial. El proyecto $A$ paga $110\,\mathrm{EUR}$ en un año y el proyecto $B$ paga $121$ en dos años. A la tasa de cruce,
$$
\begin{aligned}
\frac{110}{q}&=\frac{121}{q^2},\\[6pt]
q&=\frac{121}{110}=1{,}1.
\end{aligned}
$$
Dado que $q>0$, la diferencia $\dfrac{121-110q}{q^2}$ tiene el mismo signo que $121-110q$. Así, $B$ tiene el VAN más alto para $i<10\%$, mientras que $A$ tiene el VAN más alto para $i>10\%$. El desembolso inicial se cancela solo porque es el mismo para ambos proyectos.

::grafico{f="110/(1+x/100);121/(1+x/100)^2" xmin=0 xmax=20 ymin=80 ymax=125 punti="10,100,pieno" segmenti="10,80,10,100" nomi="i,euro" legenda="\dfrac{110}{1+i};\dfrac{121}{(1+i)^2}" titolo="Valores actuales en euros de los cobros de $A$ y $B$, con $i$ en puntos porcentuales. Las curvas se cruzan en $i=10\%$, donde ambos cobros valen $100$ euros. La curva para $B$ es más alta a la izquierda y más baja a la derecha."}
:::

:::osservazione
Incluso si $A$ y $B$ son inversiones convencionales, restar sus flujos de caja puede producir cobros y salidas en varias fechas. Por tanto, los flujos de caja incrementales pueden tener varias tasas cruzadas. Para ordenar los proyectos en ese caso, examina el signo de la diferencia entre sus VAN en el intervalo que contiene el tipo dado. Si los flujos de caja coinciden en cada fecha, la diferencia en los VAN es idénticamente cero y cada tasa admisible da el mismo valor.
:::

## El coste efectivo de un préstamo

:::definizione{#taeg titolo="Tipo efectivo de los flujos de caja del prestatario"}
Un prestatario recibe el principal $C$ e inmediatamente paga las comisiones $S$, con $C-S>0$. En las fechas $t_k>0$ el prestatario paga $R_k\geq 0$ cantidades, al menos una de ellas positiva. Desde la perspectiva del prestatario, el primer flujo de caja es positivo y los pagos posteriores son negativos. El **tipo efectivo de los flujos de caja** es el que anula el VAN, por lo que satisface
$$
C-S=\sum_{k=1}^n R_k(1+i)^{-t_k}.
$$
Multiplicar todos los flujos de caja por $-1$ deja los ceros del VAN sin cambios. El flujo resultante tiene un desembolso inicial seguido de cobros, y, por tanto, el teorema de unicidad garantiza exactamente una tasa en el dominio $i>-1$.
:::

:::esempio{titolo="Comisiones pagadas en la fecha de desembolso"}
El contrato especifica un capital inicial de $1050\,\mathrm{EUR}$, comisiones por adelantado de $50\,\mathrm{EUR}$ y un reembolso de $1100\,\mathrm{EUR}$ en un año. El prestatario tiene $1000\,\mathrm{EUR}$ disponibles inicialmente, y, por tanto, $1000=\dfrac{1100}{1+i}$ y $i=10\%$. Tomar como importe disponible la totalidad de los $1050\,\mathrm{EUR}$ de capital nominal daría un tipo inferior, porque se compararía el reembolso con un importe inicial mayor.

::grafico{assi=0 uguale=1 unicolore=1 legenda=0 xmin=-0.7 xmax=2.1 ymin=-1.4 ymax=1.25 linee="-0.3,0 1.65,0;1.53,0.06 1.65,0 1.53,-0.06;0,-0.04 0,0.04;1,-0.04 1,0.04" vettori="0,0,0,1;1,0,1,-1.1" etichette="-0.3,1.08,1000;0.7,-1.25,1100;0.1,-0.15,0;1.1,0.12,1;1.85,-0.03,t" titolo="Los flujos de efectivo del prestatario en euros, con $t$ en años. La flecha hacia arriba es la cantidad disponible, $1000=1050-50$, en el momento $0$. La flecha hacia abajo es el reembolso de $1100$ en el momento $1$."}
:::

:::osservazione
Si las fechas se miden en meses, la raíz $i_m$ es una tasa mensual. La tasa efectiva anual equivalente es de $(1+i_m)^{12}-1$ porque un año comprende doce solicitudes del factor mensual. Las comisiones que se abonan junto con una cuota se añaden al pago de esa fecha. Las comisiones iniciales se deducen del capital recibido.

Este cálculo da el coste de los flujos de caja especificados en el problema. La determinación de la tasa anual de porcentaje de carga (TAEG en Italia) para un producto real requiere los componentes de costes y las convenciones de tiempo aplicables a ese producto.
:::

## Plazo de recuperación descontado

:::definizione{#recupero-attualizzato titolo="Recuperación descontada en fechas discretas"}
Sea $C_0>0$ el coste inicial y $F_k\geq0$ los cobros en las fechas ordenadas $0<t_1<\cdots<t_n$. A una tasa dada $i>-1$, denotemos $S_m$ el valor actual de los primeros $m$ cobros. El **plazo de recuperación descontado** termina en la primera fecha $t_m$ tal que
$$
S_m=\sum_{k=1}^m F_k(1+i)^{-t_k}\geq C_0.
$$
Los incrementos de $S_m$ no son negativos, y, por tanto, después de la primera fecha de recuperación, el total acumulado sigue siendo al menos tan grande como el coste. Si es $S_n<C_0$, no hay recuperación dentro del horizonte del proyecto. La igualdad exacta en el instante $t_m$ cuenta como recompensa.
:::

:::esempio{titolo="Plazo de recuperación simple y descontado"}
Un proyecto cuesta $105\,\mathrm{EUR}$ y paga $55\,\mathrm{EUR}$ al final del primer año, $55$ al final del segundo año y $44$ al final del tercer año. La suma no descontada de los dos primeros cobros es $110\,\mathrm{EUR}$, y, por tanto, la recuperación simple ocurre en el segundo año.

A una tasa de $10\%$ los dos primeros cobros valen $50+\dfrac{500}{11}\approx95{,}45\,\mathrm{EUR}$ en valor actual. El tercero vale $\dfrac{44}{1{,}1^3}\approx33{,}06\,\mathrm{EUR}$. El total acumulado excede $105\,\mathrm{EUR}$ en el tercer año, y, por tanto, la devolución de descuento ocurre en esa fecha. Antes de la tercera fecha de pago solo están disponibles los dos primeros cobros.

::grafico{f="105" xmin=0 xmax=3.5 ymin=0 ymax=200 punti="1,50,pieno;2,95.45,pieno;3,128.51,pieno;1,55,vuoto;2,110,vuoto;3,154,vuoto" nomi="t,euro" legenda="C_0=105" titolo="Los cobros acumulados en euros en las fechas $1$, $2$ y $3$. Los puntos abiertos muestran los totales nominales $55$, $110$ y $154$. Los puntos rellenos muestran los totales descontados en $10\%$, aproximadamente $50$, $95{,}45$ y $128{,}51$. Los puntos abiertos primero se encuentran por encima de la línea de costo en el momento $2$ y los puntos rellenos en el momento $3$."}
:::

:::attenzione
Dos proyectos pueden devolver el dinero en la misma fecha y tener diferentes VAN. A una tasa anual de $10\%$, dos proyectos que cuestan $100\,\mathrm{EUR}$ y pagan $110\,\mathrm{EUR}$ después de un año recuperan su coste inicial en el primer año. Si el segundo proyecto también paga $121\,\mathrm{EUR}$ en el segundo año, su VAN es $100\,\mathrm{EUR}$, mientras que el VAN del primer proyecto es cero.

Si los pagos se vencen después de que los cobros acumulativos cubren primero el coste, el importe neto acumulado puede caer por debajo del coste inicial nuevamente. Por tanto, el primer cruce debe distinguirse de la recuperación permanente. Con flujos de caja en fechas discretas, reclamar la amortización entre dos fechas también requiere una suposición sobre el momento de los pagos dentro del intervalo.
:::
