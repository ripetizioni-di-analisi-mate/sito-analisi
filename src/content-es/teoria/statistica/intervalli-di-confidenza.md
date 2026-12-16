---
titolo: "Intervalos de confianza y tamaño muestral"
sommario: "Intervalos para medias, proporciones y varianzas, comparación de muestras y planificación de la precisión."
---

En el capítulo 9 se utilizó la media de una muestra como estimación de la media de la población. Si se pesan 36 piezas de una producción y su media es $70\,\mathrm{g}$, la estimación de la masa media $\mu$ de todas las piezas es $70\,\mathrm{g}$. Sin embargo, otro grupo de 36 piezas daría otra media, de modo que la estimación solo coincide con $\mu$ por casualidad. Un intervalo de confianza añade un margen a la estimación. Si la desviación típica de las masas es $6\,\mathrm{g}$, a partir de las 36 piezas se obtiene el intervalo $[68{,}04,71{,}96]\,\mathrm{g}$. Al aplicar la regla que lo genera a muchas muestras distintas, se obtiene un intervalo que contiene a $\mu$ en 95 de cada 100 casos.

En este capítulo se calculan intervalos de este tipo para la media de una población, para una proporción, para una varianza y para la diferencia entre dos medias. Estos intervalos permiten responder a preguntas como «¿Entre qué valores se sitúa el porcentaje de estudiantes que utilizan el autobús?». Si 64 de los 200 estudiantes encuestados utilizan el autobús, la estimación es $0{,}32$ y el intervalo al $95\,\%$ va aproximadamente de $0{,}26$ a $0{,}38$. En la última sección se calcula cuántos datos hay que recoger para que el margen no supere un valor fijado antes de la encuesta, por ejemplo, $0{,}03$.

Los cálculos se basan en los resultados de los capítulos anteriores. Las distribuciones normal, chi cuadrado y t de Student y sus cuantiles se estudian en el capítulo 6. La distribución de la media muestral, el error estándar y el teorema central del límite se estudian en el capítulo 8. En el capítulo 11 se utilizan los mismos cálculos para decidir entre dos hipótesis sobre un parámetro y en el capítulo 12 se construyen intervalos para la pendiente de una recta de regresión y para una nueva observación.

## Cobertura e intervalo observado

:::definizione{#confidenza titolo="Procedimiento de construcción de intervalos de confianza"}
Una población normal tiene desviación típica $\sigma=6\,\mathrm{g}$ y media $\mu$ desconocida. Se pesan 36 piezas, se calcula la media muestral $\bar X$ y se toma el intervalo de $\bar X-1{,}96$ a $\bar X+1{,}96$. Antes de pesar las piezas, $\bar X$ es una variable aleatoria, por lo que ambos extremos son también aleatorios y varían de una muestra a otra. El teorema sobre el intervalo normal para la media muestra que el intervalo así construido contiene a $\mu$ con probabilidad $0{,}95$, cualquiera que sea el valor de $\mu$. Una vez pesadas las piezas, con media observada $\bar x=70\,\mathrm{g}$, los extremos pasan a ser los números $68{,}04$ y $71{,}96$.

En el caso general, el parámetro desconocido se denota por $\theta$, que se lee «theta». Puede ser, por ejemplo, una media $\mu$ o una proporción $p$. A partir de una muestra aleatoria se obtienen dos estadísticos $L$ y $U$, llamados extremo inferior y extremo superior. La probabilidad de que el intervalo aleatorio $[L,U]$ contenga a $\theta$ es la **probabilidad de cobertura** en $\theta$. Un procedimiento tiene nivel $1-\alpha$, donde $\alpha$, que se lee «alfa», es un número que cumple $0<\alpha<1$, si garantiza que
$$
P_\theta(L\leq\theta\leq U)\geq 1-\alpha
\qquad\text{para todo }\theta.
$$
El subíndice de $P_\theta$ indica que la probabilidad se calcula suponiendo que el parámetro vale $\theta$. En el ejemplo de las pesadas, $\alpha=0{,}05$ y el nivel es $0{,}95$, es decir, el $95\,\%$. El intervalo que genera un procedimiento de nivel $1-\alpha$ se llama **intervalo de confianza** de nivel $1-\alpha$.

Si la probabilidad de cobertura es igual a $1-\alpha$ para todo $\theta$, el procedimiento tiene una cobertura exacta igual al nivel. En otros procedimientos, la cobertura supera el nivel para algunos valores de $\theta$, como ocurre con el intervalo binomial exacto de la sección sobre proporciones.

Para cada intervalo se define el **indicador de cobertura**, que vale $1$ si el intervalo contiene a $\theta$ y $0$ en caso contrario. Con $\theta=5$, el intervalo $[4,6]$ tiene indicador $1$ y el intervalo $[5{,}5,7]$ tiene indicador $0$. Antes de recoger los datos, el indicador es una variable de Bernoulli, como en el capítulo 5, y su esperanza es la probabilidad de cobertura. Si se repite el muestreo muchas veces con la misma regla, la fracción de intervalos con indicador $1$ se aproxima a la probabilidad de cobertura, por la ley de los grandes números del capítulo 8. Por tanto, en un procedimiento con cobertura exacta, el nivel $1-\alpha$ es el valor al que se aproxima la fracción de intervalos que contienen al parámetro cuando se aplica la misma regla a muchas muestras.
:::

:::esempio{titolo="Cobertura en muestreos repetidos"}
Un laboratorio mide la concentración de una misma disolución en condiciones controladas y realiza $200$ series de mediciones. En cada serie calcula un intervalo para la concentración media con el mismo procedimiento al $95\,\%$. El número de intervalos que contienen la concentración media es la suma de los $200$ indicadores de cobertura. Si se cumplen los supuestos del procedimiento y la cobertura es exacta, cada indicador tiene esperanza $0{,}95$. Por la linealidad de la esperanza, el número esperado de intervalos que contienen la concentración media es $200\cdot0{,}95=190$. En una secuencia concreta de $200$ series, el recuento observado puede ser distinto, por ejemplo, $187$, porque $190$ es el valor medio del recuento al repetir muchas veces la secuencia completa. La cobertura es, por tanto, una propiedad del procedimiento que se calcula bajo sus supuestos.
:::

:::esempio{titolo="Diez intervalos obtenidos con el mismo procedimiento"}
De una población normal con $\mu=70\,\mathrm{g}$ y $\sigma=6\,\mathrm{g}$ se extraen diez muestras independientes de $36$ unidades. El error estándar de la media, es decir, la desviación típica de $\bar X$ estudiada en el capítulo 8, es $\dfrac{6}{\sqrt{36}}=1\,\mathrm{g}$. Por tanto, la semiamplitud de cada intervalo al $95\,\%$, es decir, la distancia entre el centro y cada extremo, es $1{,}96\cdot1=1{,}96\,\mathrm{g}$. Las diez medias observadas son $69{,}2$, $70{,}8$, $71{,}1$, $68{,}6$, $70{,}3$, $72{,}3$, $69{,}7$, $70{,}5$, $68{,}9$ y $70{,}1\,\mathrm{g}$. El sexto intervalo es $[70{,}34,74{,}26]\,\mathrm{g}$ y deja fuera a $\mu$ porque $72{,}3-1{,}96=70{,}34>70$. Los otros nueve intervalos contienen a $\mu$, de modo que nueve de los diez indicadores de cobertura valen $1$. Los centros varían de una muestra a otra, mientras que la semiamplitud se mantiene constante porque solo depende de $\sigma$, de $n$ y del nivel.

::grafico{assi=0 xmin=65.4 xmax=75.4 ymin=-1.3 ymax=11.6 linee="65.9,0 74.9,0;66,-0.15 66,0.15;68,-0.15 68,0.15;72,-0.15 72,0.15;74,-0.15 74,0.15;70,0 70,10.8;67.24,1 71.16,1;68.84,2 72.76,2;69.14,3 73.06,3;66.64,4 70.56,4;68.34,5 72.26,5;67.74,7 71.66,7;68.54,8 72.46,8;66.94,9 70.86,9;68.14,10 72.06,10" poligoni="70.34,5.82 74.26,5.82 74.26,6.18 70.34,6.18" punti="69.2,1;70.8,2;71.1,3;68.6,4;70.3,5;72.3,6;69.7,7;70.5,8;68.9,9;70.1,10" etichette="65.75,-0.7,66;67.75,-0.7,68;69.75,-0.7,70;71.75,-0.7,72;73.75,-0.7,74;70.25,11.2,μ = 70;72.6,6.75,excluye μ;74.5,-0.7,g" titolo="Cada segmento horizontal representa el intervalo de una muestra, con la media observada en el centro. El segmento coloreado, correspondiente a la sexta muestra, es el único que no contiene a $\mu=70$."}
:::

:::attenzione{titolo="Interpretación de un intervalo observado"}
Supongamos que un intervalo observado al $95\,\%$ es $[8,12]$ y que el parámetro de la población vale $13$. Los extremos ya son números fijos y el suceso $8\leq 13\leq 12$ es falso, por lo que tiene probabilidad $0$. Tras la observación, el intervalo $[8,12]$ contiene al parámetro o lo deja fuera. Por tanto, es incorrecto afirmar que «el parámetro está en $[8,12]$ con probabilidad $0{,}95$».

La probabilidad $0{,}95$ se refiere a los extremos aleatorios $L$ y $U$ antes de recoger los datos. Del intervalo $[8,12]$ se puede afirmar que se ha obtenido mediante una regla que produce un intervalo que contiene al parámetro en el $95\,\%$ de las muestras.

::grafico{assi=0 xmin=6.8 xmax=14.5 ymin=-0.88 ymax=0.9 linee="7.2,0 14.0,0;8,-0.16 8,0.15;12,-0.16 12,0.15" poligoni="8,-0.13 12,-0.13 12,0.13 8,0.13" punti="13,0" etichette="7.93,-0.42,8;11.87,-0.42,12;12.87,-0.42,13;8.8,0.46,intervalo observado;12.63,0.46,θ" titolo="El segmento coloreado va de 8 a 12. El punto θ = 13 representa el parámetro fijo y queda fuera del segmento."}
:::

:::definizione{#pivot titolo="Cantidad pivotal y cuantiles inferiores"}
En el ejemplo de las pesadas, con $\sigma=6\,\mathrm{g}$ y $n=36$, se considera la cantidad
$$
Z=\frac{\bar X-\mu}{\frac{\sigma}{\sqrt n}}=\frac{\bar X-\mu}{1}.
$$
$Z$ contiene tanto los datos, a través de $\bar X$, como el parámetro desconocido $\mu$. Por el teorema «Media y varianza en una muestra normal» del capítulo 8, $Z$ sigue una distribución normal estándar cualquiera que sea $\mu$. Por tanto, se puede calcular la probabilidad $P(-1{,}96\leq Z\leq1{,}96)\approx0{,}95$ sin conocer $\mu$. Al despejar $\mu$ en las dos desigualdades se obtiene $\bar X-1{,}96\leq\mu\leq\bar X+1{,}96$, que es la regla utilizada en las pesadas.

Una **cantidad pivotal** es una función de la muestra y del parámetro buscado, como $Z$, cuya distribución es conocida y no depende de parámetros desconocidos.

Las probabilidades relativas a la cantidad pivotal se expresan mediante los cuantiles, definidos en el capítulo 6. Para una distribución continua con función de distribución creciente, el cuantil de orden $p$ es el valor que deja una probabilidad $p$ a su izquierda. Por ejemplo, para la normal estándar, el cuantil de orden $0{,}975$ es aproximadamente $1{,}96$ porque $P(Z\leq1{,}96)\approx0{,}975$. Se denotan por $z_p$, $t_{\nu,p}$ y $\chi^2_{\nu,p}$ los cuantiles de orden $p$ de la normal estándar, la t de Student y la chi cuadrado, respectivamente, las tres distribuciones definidas en el capítulo 6. El símbolo $\nu$, que se lee «nu», indica los grados de libertad de las dos últimas distribuciones. Estos cuantiles se llaman **cuantiles inferiores** porque $p$ es la probabilidad a la izquierda.

Un intervalo bilateral tiene un extremo a cada lado de la estimación. Para construirlo con colas iguales se toman los cuantiles de orden $\dfrac{\alpha}{2}$ y $1-\dfrac{\alpha}{2}$, que dejan fuera una probabilidad $\dfrac{\alpha}{2}$ a la izquierda y $\dfrac{\alpha}{2}$ a la derecha. Al $95\,\%$ se tiene $\alpha=0{,}05$ y los órdenes son $0{,}025$ y $0{,}975$. La cantidad pivotal se sitúa entre los dos cuantiles con probabilidad $1-\alpha$. Las probabilidades se obtienen a partir de la distribución de la cantidad pivotal. Al despejar el parámetro en las dos desigualdades se hallan los extremos del intervalo. El orden de los extremos depende de la forma de la cantidad pivotal. En el intervalo para la varianza, por ejemplo, el cuantil mayor da el extremo inferior.
:::

:::osservazione
Un intervalo de confianza para la media se refiere a un número fijo, la media $\mu$ de la población. En cambio, un **intervalo de predicción** es un intervalo que contiene, con una probabilidad fijada, una nueva observación de la población, por ejemplo, la masa de la siguiente pieza que se pese. Se estudia su construcción en el capítulo 12, dedicado a la regresión.

Con desviación típica conocida $6\,\mathrm{g}$ y $36$ mediciones independientes, la media muestral tiene desviación típica $1\,\mathrm{g}$ y el intervalo para $\mu$ al $95\,\%$ tiene semiamplitud $1{,}96\,\mathrm{g}$. En cambio, una nueva pesada de la misma población tiene desviación típica $6\,\mathrm{g}$. Aun conociendo exactamente $\mu=70\,\mathrm{g}$, el $95\,\%$ de las nuevas pesadas se sitúa entre $70-1{,}96\cdot6=58{,}24\,\mathrm{g}$ y $70+1{,}96\cdot6=81{,}76\,\mathrm{g}$, es decir, en un intervalo de semiamplitud $11{,}76\,\mathrm{g}$. Por tanto, los extremos del intervalo de predicción están más alejados del centro que los del intervalo de confianza para la media, porque la variabilidad de una observación individual persiste incluso cuando se conoce $\mu$.
:::

## Media con desviación típica conocida

::::teorema{#media-nota titolo="Intervalo normal para la media"}
Sean $X_1,\ldots,X_n$ observaciones independientes con distribución $N(\mu,\sigma^2)$, donde $n\geq1$ y la desviación típica $\sigma>0$ es conocida. La media muestral es $\bar X=\dfrac{1}{n}\sum_{i=1}^n X_i$. Si se toma $z=z_{1-\frac{\alpha}{2}}$, el intervalo
$$
\left[\bar X-z\frac{\sigma}{\sqrt n},\ \bar X+z\frac{\sigma}{\sqrt n}\right]
$$
tiene cobertura exacta $1-\alpha$ para $\mu$. La cantidad $\dfrac{\sigma}{\sqrt n}$ es el **error estándar** de la media. El producto $z\dfrac{\sigma}{\sqrt n}$ es la **semiamplitud** del intervalo, también llamada **margen de error**. La amplitud del intervalo es el doble del margen.

El teorema se aplica cuando se conoce la desviación típica de la población, por ejemplo, a partir de las especificaciones de un instrumento de medida que se utiliza desde hace mucho tiempo. Cuando se desconoce $\sigma$, se utiliza el intervalo t de la sección siguiente.

:::dimostrazione
Por el teorema «Media y varianza en una muestra normal» del capítulo 8, la media de observaciones normales independientes sigue una distribución normal con media $\mu$ y varianza $\dfrac{\sigma^2}{n}$. Por tanto, la cantidad pivotal $Z=\dfrac{\bar X-\mu}{\frac{\sigma}{\sqrt n}}$ sigue una distribución normal estándar. Como la normal estándar es simétrica respecto de $0$, el cuantil de orden $\dfrac{\alpha}{2}$ es $-z$ y
$$
P\!\left(-z\leq\frac{\bar X-\mu}{\frac{\sigma}{\sqrt n}}\leq z\right)=1-\alpha.
$$
El denominador $\dfrac{\sigma}{\sqrt n}$ es positivo, por lo que al multiplicar las dos desigualdades por $\dfrac{\sigma}{\sqrt n}$ se conserva su sentido y se obtiene
$$
-z\frac{\sigma}{\sqrt n}\leq\bar X-\mu\leq z\frac{\sigma}{\sqrt n}.
$$
Al restar $\bar X$ a todos los miembros se obtiene $-\bar X-z\dfrac{\sigma}{\sqrt n}\leq-\mu\leq-\bar X+z\dfrac{\sigma}{\sqrt n}$. Al multiplicar por $-1$ se invierte el sentido de las desigualdades, por lo que
$$
\bar X-z\frac{\sigma}{\sqrt n}\leq\mu\leq\bar X+z\frac{\sigma}{\sqrt n}.
$$
Este suceso es equivalente al expresado en términos de la cantidad pivotal, por lo que tiene la misma probabilidad $1-\alpha$. En las demás demostraciones del capítulo se resuelven las desigualdades del mismo modo.
:::
::::

:::esempio{titolo="El cuantil y las dos colas"}
Para un nivel de confianza del $95\,\%$ se tiene $\alpha=0{,}05$ y cada cola tiene un área de $\dfrac{\alpha}{2}=0{,}025$. El cuantil positivo es $z_{0{,}975}\approx1{,}96$. Con $n=36$, $\bar x=70\,\mathrm{g}$ y $\sigma=6\,\mathrm{g}$, el error estándar es $\dfrac{6}{\sqrt{36}}=1\,\mathrm{g}$ y el margen es $1{,}96\,\mathrm{g}$, por lo que el intervalo es aproximadamente $[68{,}04,71{,}96]\,\mathrm{g}$. En la figura, $\varphi(z)$, que se lee «fi de zeta», es la densidad de la normal estándar, denotada por $f_Z$ en el capítulo 6. El $95\,\%$ central de la figura corresponde a la cantidad pivotal, que es un número sin unidades de medida. En cambio, los extremos del intervalo se expresan en las mismas unidades que la media, en gramos.

::grafico{f="exp(-x*x/2)/sqrt(2*PI)" area="exp(-x*x/2)/sqrt(2*PI);0;-1.96;1.96" segmenti="-1.96,0,-1.96,0.05844;1.96,0,1.96,0.05844" etichette="-2.55,0.13,−1,96;2.06,0.108,1,96" xmin=-4 xmax=4 ymin=-0.04 ymax=0.48 nomi="z,y" legenda="\varphi(z)" titolo="El área coloreada representa aproximadamente el 95%. Quedan dos colas del 2,5% cada una."}

:::

:::osservazione
Consideremos observaciones independientes e idénticamente distribuidas de una población no normal con varianza finita y conocida. En este caso, la misma fórmula tiene cobertura asintótica $1-\alpha$, es decir, su probabilidad de cobertura se aproxima a $1-\alpha$ a medida que aumenta $n$. Esto se debe al **teorema central del límite** del capítulo 8, según el cual la distribución de $Z$ se aproxima a la normal estándar al aumentar $n$. Para un valor fijo de $n$ no se garantiza la cobertura y la diferencia entre esta y el nivel depende de la forma de la distribución de la población. Con una población muy asimétrica, como la de los tiempos de espera, o con valores muy alejados de la media cuya probabilidad no es despreciable, una muestra de pocos datos da una cobertura alejada del nivel.
:::

:::esempio{titolo="Efecto del tamaño muestral sobre el margen"}
Con $\sigma=10\,\mathrm{g}$, $z=1{,}96$ y $n=25$, el error estándar es $\dfrac{10}{5}=2\,\mathrm{g}$ y la semiamplitud es $1{,}96\cdot2=3{,}92\,\mathrm{g}$. Con $n=100$, el error estándar es $\dfrac{10}{10}=1\,\mathrm{g}$ y la semiamplitud pasa a ser $1{,}96\,\mathrm{g}$. Al cuadruplicar $n$, la semiamplitud se ha reducido a la mitad porque $\sqrt n$ se ha duplicado. Dos muestras distintas dan medias observadas distintas, por lo que los dos intervalos tienen centros distintos. La relación con $\sqrt n$ solo afecta a la amplitud cuando el nivel y la desviación típica se mantienen fijos.

En cambio, si se utiliza la misma muestra de $25$ datos, el centro sigue siendo la media observada y solo cambia el cuantil. Al pasar del $90\,\%$ al $95\,\%$, el cuantil aumenta de $1{,}645$ a $1{,}96$ y la semiamplitud de $1{,}645\cdot2=3{,}29\,\mathrm{g}$ a $3{,}92\,\mathrm{g}$, de modo que el intervalo se ensancha en torno a la misma media.
:::

## Media con desviación típica desconocida

::::teorema{#student titolo="Intervalo t para la media"}
Cuando se desconoce $\sigma$, en la cantidad pivotal se sustituye $\sigma$ por una estimación calculada a partir de los datos. Consideremos una muestra de $n>1$ observaciones independientes e idénticamente distribuidas según una distribución normal con varianza positiva desconocida. La varianza muestral corregida es
$$
S^2=\frac{1}{n-1}\sum_{i=1}^{n}(X_i-\bar X)^2,
$$
y su raíz cuadrada $S$ estima la desviación típica de la población. Si se toman $\nu=n-1$ y $q=t_{\nu,1-\frac{\alpha}{2}}$, cuantil de la t de Student, el intervalo $\left[\bar X-q\dfrac{S}{\sqrt n},\,\bar X+q\dfrac{S}{\sqrt n}\right]$ tiene cobertura exacta $1-\alpha$ para $\mu$. La cantidad $\dfrac{S}{\sqrt n}$ es el error estándar estimado de la media.

:::dimostrazione
Se expresa la media tipificada con $S$ en el denominador como cociente de dos cantidades de distribución conocida. Bajo el supuesto de normalidad, $Z=\dfrac{\bar X-\mu}{\frac{\sigma}{\sqrt n}}$ sigue una distribución normal estándar. Por el teorema «Estadístico t y varianza muestral» del capítulo 8, $V=\dfrac{(n-1)S^2}{\sigma^2}$ sigue una distribución chi cuadrado con $\nu$ grados de libertad y es independiente de $\bar X$ y, por tanto, de $Z$. En el capítulo 6 se define la distribución t de Student con $\nu$ grados de libertad como la distribución de $\dfrac{Z}{\sqrt{\frac{V}{\nu}}}$, donde $Z$ y $V$ son independientes. Al simplificar el factor $\sigma$ se obtiene
$$
T=\frac{Z}{\sqrt{\frac{V}{\nu}}}
 =\frac{\bar X-\mu}{\frac{S}{\sqrt n}},
$$
que, por tanto, sigue una distribución t de Student con $\nu$ grados de libertad y no contiene a $\sigma$. Por la simetría de la distribución t, $P(-q\leq T\leq q)=1-\alpha$. Se despeja $\mu$ en las desigualdades como en la demostración del intervalo normal, con $S$ en lugar de $\sigma$ y $q$ en lugar de $z$. El caso $S=0$ tiene probabilidad nula bajo el modelo normal con varianza positiva.
:::
::::

:::esempio{titolo="Efecto de estimar la variabilidad"}
Una muestra normal de $9$ tiempos de fabricación tiene media $\bar x=18\,\mathrm{min}$ y desviación típica muestral corregida $s=3\,\mathrm{min}$. El error estándar estimado vale $\dfrac{3}{\sqrt9}=1\,\mathrm{min}$ y $\nu=9-1=8$. Al $95\,\%$ se tiene $t_{8,0{,}975}\approx2{,}306$, por lo que el margen es $2{,}306\,\mathrm{min}$ y el intervalo es aproximadamente $[15{,}694,20{,}306]\,\mathrm{min}$. Con el mismo error estándar, el cuantil normal $1{,}96$ daría el intervalo más estrecho $[16{,}04,19{,}96]\,\mathrm{min}$. El cuantil t es mayor porque tiene en cuenta la variabilidad adicional que introduce la estimación de $\sigma$ mediante $s$.

::grafico{f="0.38669*(1+x*x/8)^(-4.5);exp(-x*x/2)/sqrt(2*PI)" area="0.38669*(1+x*x/8)^(-4.5);0;-2.306;2.306" segmenti="-2.306,0,-2.306,0.039;2.306,0,2.306,0.039;-1.96,0,-1.96,0.0584;1.96,0,1.96,0.0584" etichette="2.38,0.085,2,306;0.95,0.03,1,96" xmin=-4 xmax=4 ymin=-0.04 ymax=0.46 nomi="t,y" legenda="f_{t_8}(t);\varphi(t)" titolo="El área coloreada bajo la densidad t con $8$ grados de libertad vale $0{,}95$ y está comprendida entre $-2{,}306$ y $2{,}306$. La densidad normal estándar, representada con una línea discontinua, tiene colas más ligeras y encierra el $95\,\%$ entre $-1{,}96$ y $1{,}96$."}
:::

:::osservazione
Las $n$ desviaciones $X_i-\bar X$ respecto de la media muestral suman cero, por lo que, conocidas $n-1$ desviaciones, la última queda determinada. Con $n=3$, por ejemplo, si las dos primeras desviaciones son $-2$ y $1$, la tercera es $1$. Por tanto, en la suma de los cuadrados de las desviaciones quedan $n-1$ valores libres y los grados de libertad son $n-1$.

Al aumentar $\nu$, los cuantiles de la t se aproximan a los de la normal estándar. Por ejemplo, $t_{8,0{,}975}\approx2{,}306$, $t_{30,0{,}975}\approx2{,}042$ y $z_{0{,}975}\approx1{,}96$.

Si la población no es normal, la cantidad pivotal deja de seguir exactamente una distribución t. Sin embargo, con observaciones independientes e idénticamente distribuidas y varianza finita y positiva, $S$ se aproxima a $\sigma$ al aumentar $n$ y la distribución de la media tipificada con $S$ se aproxima a la normal estándar. La fórmula t proporciona entonces un procedimiento aproximado, con una cobertura cercana al nivel para valores grandes de $n$.
:::

:::osservazione
La letra $s$ indica el valor observado de $S$. Si solo se conoce la suma de los cuadrados de las desviaciones, se obtiene $s$ dividiendo primero la suma por $n-1$ y extrayendo después la raíz cuadrada. Por ejemplo, para $n=10$ y una suma de $90\,\mathrm{mm}^2$ se tiene $s^2=\dfrac{90}{9}=10\,\mathrm{mm}^2$ y $s=\sqrt{10}\,\mathrm{mm}$. Por tanto, el error estándar estimado es $\dfrac{\sqrt{10}}{\sqrt{10}}=1\,\mathrm{mm}$. En el cálculo aparecen dos divisores distintos. El divisor $n-1=9$ sirve para estimar la varianza de la población, mientras que al dividir por $\sqrt n=\sqrt{10}$ se pasa de la desviación típica de una observación individual a la de la media de $n$ observaciones.
:::

## Proporciones binomiales

:::definizione{#proporzione titolo="Intervalo de Wald y comprobación de los recuentos"}
Se encuesta a $200$ estudiantes y $64$ declaran que utilizan el autobús. Cada entrevista es un ensayo de Bernoulli, como en el capítulo 5, en el que el éxito es «utiliza el autobús». En el caso general se consideran $n$ ensayos de Bernoulli independientes, todos con probabilidad de éxito $p$. El número aleatorio de éxitos $K$ sigue una distribución binomial y la proporción muestral es $\widehat p=\dfrac{K}{n}$, que se lee «pe sombrero». En el ejemplo, $\widehat p=\dfrac{64}{200}=0{,}32$.

Según el capítulo 8, el error estándar de $\widehat p$ es $\sqrt{\dfrac{p(1-p)}{n}}$, expresión que contiene el valor desconocido $p$. El procedimiento de **Wald** estima el error estándar sustituyendo $p$ por $\widehat p$ y, con $z=z_{1-\frac{\alpha}{2}}$, utiliza el intervalo
$$
\widehat p\ \pm\ z\sqrt{\frac{\widehat p(1-\widehat p)}{n}}.
$$
En el ejemplo, el error estándar estimado es $\sqrt{\dfrac{0{,}32\cdot0{,}68}{200}}\approx0{,}0330$ y al $95\,\%$ el margen es aproximadamente $1{,}96\cdot0{,}0330\approx0{,}0647$, por lo que el intervalo es aproximadamente $[0{,}255,0{,}385]$.

La cobertura del intervalo de Wald es aproximada porque se basa en la aproximación normal a la binomial estudiada en el capítulo 8. Los recuentos observados de éxitos y fracasos permiten valorar si la aproximación es razonable. La regla práctica exige al menos diez éxitos y al menos diez fracasos y no ofrece ninguna garantía exacta sobre la cobertura. En el ejemplo hay $64$ éxitos y $136$ fracasos, por lo que se cumple la regla.
:::

:::attenzione{titolo="Muestras con todos los resultados iguales"}
En $12$ ensayos se pueden observar cero éxitos aunque la probabilidad de éxito sea $0{,}10$. Esto ocurre con probabilidad $0{,}9^{12}\approx0{,}28$. Con estos datos, el intervalo de Wald tiene centro $\widehat p=0$ y semiamplitud $z\sqrt{\dfrac{0\cdot1}{12}}=0$, por lo que se obtiene $[0,0]$. La variabilidad estimada es nula únicamente a causa del valor observado $\widehat p=0$. En cambio, bajo el modelo binomial con $p=0{,}10$, la variabilidad es positiva y el intervalo $[0,0]$ excluye el valor verdadero $0{,}10$.
:::

::::teorema{#wilson titolo="Intervalo de Wilson"}
El método de Wald calcula el error estándar con $\widehat p$ y, para $\widehat p=0$, obtiene un error estándar nulo. En cambio, el intervalo de **Wilson** calcula el error estándar con cada valor de $p$ que se evalúa y contiene los valores $p\in[0,1]$ para los que
$$
\left|\widehat p-p\right|\leq z\sqrt{\frac{p(1-p)}{n}}.
$$
Bajo el mismo modelo que en el método de Wald, estos valores forman el intervalo de extremos $c-h$ y $c+h$, donde
$$
\begin{aligned}
c&=\frac{\widehat p+\frac{z^2}{2n}}{1+\frac{z^2}{n}},\\[6pt]
h&=\frac{z}{1+\frac{z^2}{n}}
\sqrt{\frac{\widehat p(1-\widehat p)}{n}+\frac{z^2}{4n^2}}.
\end{aligned}
$$
Al multiplicar el numerador y el denominador por $n$, la semiamplitud también se puede escribir como $h=\dfrac{z}{n+z^2}\sqrt{n\widehat p(1-\widehat p)+\dfrac{z^2}{4}}$ y el centro como $c=\dfrac{n\widehat p+z^2\cdot\frac12}{n+z^2}$. Por tanto, el centro es la media ponderada de la proporción observada y de $\dfrac12$, con pesos $n$ y $z^2$, y se encuentra entre $\widehat p$ y $\dfrac12$. La cobertura sigue siendo aproximada.

:::dimostrazione
La idea es conservar los valores de $p$ de los que la proporción observada dista a lo sumo $z$ errores estándar, calculando el error estándar con ese mismo valor de $p$. Los dos miembros de la condición $|\widehat p-p|\leq z\sqrt{\dfrac{p(1-p)}{n}}$ son no negativos, por lo que al elevarlos al cuadrado se obtiene una condición equivalente. Al multiplicar después por $n>0$ se obtiene
$$
n(\widehat p-p)^2\leq z^2p(1-p).
$$
Al desarrollar ambos miembros y agrupar las potencias de $p$ se obtiene
$$
(n+z^2)p^2-(2n\widehat p+z^2)p+n\widehat p^2\leq0.
$$
El coeficiente de $p^2$ es $n+z^2>0$, por lo que la inecuación se cumple entre las dos raíces del polinomio. La media de las raíces es $\dfrac{2n\widehat p+z^2}{2(n+z^2)}$, que al dividir el numerador y el denominador por $n$ coincide con $c$. El discriminante es $(2n\widehat p+z^2)^2-4(n+z^2)n\widehat p^2=z^4+4nz^2\widehat p(1-\widehat p)$, de modo que la semidiferencia de las raíces es
$$
\frac{z\sqrt{z^2+4n\widehat p(1-\widehat p)}}{2(n+z^2)}
=\frac{z}{n+z^2}\sqrt{n\widehat p(1-\widehat p)+\frac{z^2}{4}},
$$
que es igual a $h$. La inecuación de segundo grado también tiene sentido para $p=0$ y $p=1$, por lo que su conjunto de soluciones proporciona el intervalo también en los casos extremos.
:::
::::

:::esempio{titolo="Límite superior con cero éxitos"}
Con $n=12$ y $\widehat p=0$, la inecuación de Wilson se convierte en $(12+z^2)p^2-z^2p\leq0$, es decir, $p\big((12+z^2)p-z^2\big)\leq0$. Las raíces son $0$ y $\dfrac{z^2}{12+z^2}$. Con $z=1{,}96$, la segunda vale $\dfrac{3{,}8416}{15{,}8416}\approx0{,}2425$. Por tanto, el intervalo bilateral de Wilson al $95\,\%$ es aproximadamente $[0,0{,}2425]$, mientras que el de Wald era $[0,0]$.

El **intervalo binomial exacto** de colas iguales utiliza directamente la distribución binomial de $K$, sin aproximación normal. Dados $k$ éxitos observados, salvo en los casos extremos, el extremo superior es el valor de $p$ para el que $P_p(K\leq k)=\dfrac{\alpha}{2}$ y el extremo inferior es el valor de $p$ para el que $P_p(K\geq k)=\dfrac{\alpha}{2}$. Con $k=0$, el extremo inferior es $0$. Si todos los ensayos son éxitos, el extremo superior es uno. Con cero éxitos en $12$ ensayos, el extremo superior satisface $(1-p)^{12}=0{,}025$, por lo que vale $1-0{,}025^{\frac{1}{12}}\approx0{,}2646$, y el intervalo exacto $[0,0{,}2646]$ es más amplio que el de Wilson. El carácter discreto de $K$, es decir, el hecho de que $K$ solo tome valores enteros, impide obtener una cobertura igual a $0{,}95$ para todo $p$. Por tanto, la construcción exacta garantiza una cobertura al menos igual al nivel declarado y, para muchos valores de $p$, la cobertura es mayor.

::grafico{f="15.8416*x^2-3.8416*x" area="0;15.8416*x^2-3.8416*x;0;0.2425" punti="0,0;0.2425,0" etichette="0.25,-0.09,0,2425" xmin=-0.04 xmax=0.36 ymin=-0.3 ymax=0.6 nomi="p,y" legenda="(12+z^2)p^2-z^2p" titolo="Con $z=1{,}96$, el polinomio $(12+z^2)p^2-z^2p$ es menor o igual que cero entre las raíces $0$ y $0{,}2425$ aproximadamente. Los valores de $p$ de la región coloreada forman el intervalo de Wilson."}
:::

:::osservazione
El intervalo de Wald puede contener números negativos o mayores que uno. Por ejemplo, con $n=50$ y $2$ éxitos, $\widehat p=0{,}04$ y el intervalo de Wald al $95\,\%$ es aproximadamente $[-0{,}014,0{,}094]$. La intersección con $[0,1]$ da $[0,0{,}094]$ y elimina los valores inadmisibles. La cobertura se mantiene para todo $p$ admisible, porque para un valor fijo $p\in[0,1]$ pertenecer al intervalo original equivale a pertenecer a su intersección con $[0,1]$. Por el mismo motivo, también se mantiene cualquier déficit de cobertura. Aquí hay $2$ éxitos, muchos menos de los diez que exige la regla práctica, por lo que el déficit solo se corrige cambiando el método de construcción. Con los mismos datos, el intervalo de Wilson es aproximadamente $[0{,}011,0{,}135]$ y ya está contenido en su totalidad en $[0,1]$.
:::

## Varianza de una población normal

::::teorema{#varianza titolo="Intervalo chi cuadrado para la varianza"}
Para una muestra de $n>1$ observaciones independientes e idénticamente distribuidas según una distribución normal con varianza positiva, sean $a=\chi^2_{n-1,\frac{\alpha}{2}}$ y $b=\chi^2_{n-1,1-\frac{\alpha}{2}}$ los cuantiles inferiores de la chi cuadrado con $n-1$ grados de libertad. El intervalo
$$
\left[\frac{(n-1)S^2}{b},\ \frac{(n-1)S^2}{a}\right]
$$
tiene cobertura exacta $1-\alpha$ para $\sigma^2$. La distribución chi cuadrado solo toma valores positivos, por lo que ambos cuantiles son positivos y se pueden efectuar las divisiones. El intervalo para $\sigma$ se obtiene tomando la raíz cuadrada de ambos extremos, porque la función raíz cuadrada es creciente y conserva el orden.

:::dimostrazione
La varianza muestral $S^2$ varía de una muestra a otra. Por el teorema «Estadístico t y varianza muestral» del capítulo 8, bajo el supuesto de normalidad, $Q=\dfrac{(n-1)S^2}{\sigma^2}$ sigue una distribución chi cuadrado con $n-1$ grados de libertad que no depende de $\sigma$. Por tanto, $Q$ es una cantidad pivotal. En consecuencia, $P(a\leq Q\leq b)=1-\alpha$. Al escribir $D=(n-1)S^2$ y multiplicar por $\sigma^2>0$, las dos desigualdades son $a\sigma^2\leq D$ y $D\leq b\sigma^2$. Al dividir por $a>0$, la primera equivale a $\sigma^2\leq\dfrac{D}{a}$. Al dividir por $b>0$, la segunda equivale a $\sigma^2\geq\dfrac{D}{b}$. El cuantil mayor $b$ aparece, por tanto, en el denominador del extremo inferior porque al dividir $D$ por un número mayor se obtiene un número menor.
:::
::::

:::esempio{titolo="El orden de los cuantiles"}
Con $n=7$, $s^2=4\,\mathrm{mm}^2$ y un nivel de confianza del $90\,\%$, se tiene $D=(7-1)\cdot4=24\,\mathrm{mm}^2$ y $\alpha=0{,}10$. Los cuantiles inferiores de la chi cuadrado con $6$ grados de libertad son $\chi^2_{6,0{,}05}\approx1{,}635$ y $\chi^2_{6,0{,}95}\approx12{,}592$. Con los cuantiles redondeados, el intervalo para la varianza es aproximadamente $\left[\dfrac{24}{12{,}592},\dfrac{24}{1{,}635}\right]\approx[1{,}906,14{,}679]\,\mathrm{mm}^2$. Para la desviación típica se toman las raíces cuadradas y se obtiene aproximadamente $[1{,}38,3{,}83]\,\mathrm{mm}$. La estimación $s^2=4$ no está en el centro del intervalo porque la región central de la chi cuadrado es asimétrica, como muestra la figura.

::grafico{f="x^2*exp(-x/2)/16" area="x^2*exp(-x/2)/16;0;1.635;12.592" segmenti="1.635,0,1.635,0.0738;12.592,0,12.592,0.0183" etichette="0.47,0.112,1,635;11.65,0.043,12,592" xmin=0 xmax=18 ymin=-0.012 ymax=0.17 nomi="q,y" legenda="f_{\chi^2_6}(q)" titolo="El área coloreada representa aproximadamente el 90% en la distribución chi cuadrado con seis grados de libertad."}

:::

:::osservazione
El intervalo chi cuadrado utiliza la distribución exacta de la varianza muestral de observaciones normales. El teorema central del límite se refiere a la distribución de la media muestral y no dice nada sobre la distribución de $\dfrac{(n-1)S^2}{\sigma^2}$. La variabilidad de $S^2$ depende de la forma de la distribución de la población, en particular de la probabilidad de los valores alejados de la media. Por ejemplo, si el cuarto momento es finito y la curtosis poblacional supera la de la normal, la cobertura del intervalo chi cuadrado queda por debajo del nivel nominal para valores suficientemente grandes de $n$. En efecto, al aumentar $n$, la cobertura se aproxima a un valor menor que $1-\alpha$.
:::

:::esempio{titolo="Cambio de unidades en la medida de la dispersión"}
Un intervalo para la varianza expresado en $\mathrm{cm}^2$ tiene extremos $0{,}04$ y $0{,}25$. Una desviación de $1\,\mathrm{cm}$ equivale a $10\,\mathrm{mm}$, por lo que su cuadrado pasa de $1\,\mathrm{cm}^2$ a $100\,\mathrm{mm}^2$. Para expresar el intervalo en $\mathrm{mm}^2$ se multiplican, por tanto, ambos extremos por $100$ y se obtiene $[4,25]\,\mathrm{mm}^2$. Así, el intervalo para la desviación típica es $[2,5]\,\mathrm{mm}$. Los grados de libertad y los cuantiles de la chi cuadrado no cambian al cambiar de unidades.
:::

## Diferencia entre dos medias independientes

:::teorema{#due-medie titolo="Comparación con varianzas conocidas"}
Se observan dos muestras independientes de tamaños $n_X$ y $n_Y$, procedentes de poblaciones normales con medias $\mu_X,\mu_Y$ y varianzas positivas conocidas $\sigma_X^2,\sigma_Y^2$. La diferencia muestral $\bar X-\bar Y$ estima $\mu_X-\mu_Y$. Según el capítulo 8, $\bar X$ tiene varianza $\dfrac{\sigma_X^2}{n_X}$ y $\bar Y$ tiene varianza $\dfrac{\sigma_Y^2}{n_Y}$. Estas dos cantidades son las **contribuciones** de los dos grupos a la varianza de la diferencia. Las dos medias son independientes, por lo que su covarianza es cero y, por las propiedades de la varianza del capítulo 7, la varianza de la diferencia es la suma de las contribuciones. El error estándar de la diferencia es
$$
e=\sqrt{\frac{\sigma_X^2}{n_X}+\frac{\sigma_Y^2}{n_Y}}.
$$
La diferencia de dos variables normales independientes sigue una distribución normal. Al tipificar como en el caso de una sola media se obtiene el intervalo exacto $[\bar X-\bar Y-ze,\,\bar X-\bar Y+ze]$, donde $z=z_{1-\frac{\alpha}{2}}$.

Por ejemplo, con $\sigma_X^2=20$, $n_X=5$, $\sigma_Y^2=9$ y $n_Y=9$, las contribuciones son $\dfrac{20}{5}=4$ y $\dfrac99=1$, por lo que $e=\sqrt5\approx2{,}236$. Si se invierte el orden de los grupos, es decir, si se estima $\mu_Y-\mu_X$, los extremos cambian de signo e intercambian sus posiciones. El intervalo $[1,5]$, por ejemplo, se convierte en $[-5,-1]$.
:::

:::definizione{#welch titolo="Intervalo de Welch"}
Cuando se desconocen ambas varianzas, para muestras independientes procedentes de poblaciones normales se utiliza el **intervalo de Welch**, que admite varianzas distintas en las dos poblaciones. Sean $n_X,n_Y>1$ y $S_X^2,S_Y^2$ las varianzas muestrales corregidas. Si se denotan por $v_X=\dfrac{S_X^2}{n_X}$ y $v_Y=\dfrac{S_Y^2}{n_Y}$ las contribuciones estimadas a la varianza de la diferencia, se utilizan
$$
\begin{aligned}
e_W&=\sqrt{v_X+v_Y},\\[6pt]
\nu_W&=\frac{(v_X+v_Y)^2}{
\frac{v_X^2}{n_X-1}+\frac{v_Y^2}{n_Y-1}}.
\end{aligned}
$$
La diferencia $\bar X-\bar Y$ es el centro y $t_{\nu_W,1-\frac{\alpha}{2}}e_W$ es la semiamplitud. La distribución t con $\nu_W$ grados de libertad aproxima la distribución de la cantidad pivotal, por lo que la cobertura es aproximada. El número $\nu_W$ no suele ser entero, mientras que las tablas solo recogen grados de libertad enteros. El cuantil t disminuye al aumentar los grados de libertad, por lo que se utiliza el entero inferior, que da un cuantil al menos tan grande como el correspondiente a $\nu_W$ y, por tanto, un intervalo de amplitud igual o mayor. Con $\nu_W=18{,}4$, por ejemplo, se utiliza $\nu=18$, con $t_{18,0{,}975}\approx2{,}101$, en lugar de $t_{19,0{,}975}\approx2{,}093$.
:::

:::esempio{titolo="Dos contribuciones iguales a la varianza"}
Dos muestras independientes de tamaño $10$ tienen varianzas corregidas $40$ y $40$. Cada contribución es la varianza muestral dividida por el tamaño de la muestra, por lo que $v_X=v_Y=\dfrac{40}{10}=4$ y el error estándar es $\sqrt{4+4}=\sqrt8$. La fórmula de Welch da $\nu_W=\dfrac{(4+4)^2}{\frac{16}{9}+\frac{16}{9}}=\dfrac{64}{\frac{32}{9}}=18$. Si la diferencia observada vale $6$ y el cuantil $t_{18,0{,}975}$ vale aproximadamente $2{,}101$, el margen es aproximadamente $2{,}101\cdot\sqrt8\approx5{,}943$. Por tanto, el intervalo es aproximadamente $[0{,}057,11{,}943]$.
:::

:::osservazione
Consideremos muestras independientes de poblaciones normales con la misma varianza positiva desconocida y con $n_X,n_Y>1$. Al sumar los cuadrados de las desviaciones de ambos grupos y dividir la suma por el número total de grados de libertad $n_X+n_Y-2$ se obtiene la **varianza combinada**
$$
S_C^2=\frac{(n_X-1)S_X^2+(n_Y-1)S_Y^2}{n_X+n_Y-2}.
$$
Por ejemplo, dos grupos de tamaños $5$ y $7$ con varianzas muestrales $4$ y $9$ tienen varianza combinada $\dfrac{4\cdot4+6\cdot9}{10}=7$. El error estándar estimado de la diferencia es $S_C\sqrt{\dfrac1{n_X}+\dfrac1{n_Y}}$ y la cantidad pivotal de la diferencia sigue una distribución t con $n_X+n_Y-2$ grados de libertad. La distribución es exacta porque, bajo el supuesto de normalidad y con varianza común $\sigma^2$, la cantidad $\dfrac{(n_X-1)S_X^2+(n_Y-1)S_Y^2}{\sigma^2}$ es la suma de dos variables chi cuadrado independientes, con $n_X-1$ y $n_Y-1$ grados de libertad. Por tanto, sigue una distribución chi cuadrado con $n_X+n_Y-2$ grados de libertad y es independiente de las dos medias. Cuando las varianzas de las poblaciones pueden ser distintas, se utiliza el método de Welch.
:::

:::osservazione
A igualdad de nivel, cuando se pueden modificar los tamaños de los dos grupos, el error estándar disminuye más si se aumenta en la misma proporción el tamaño del grupo con la mayor contribución. Consideremos las contribuciones conocidas $4$ y $1$ del ejemplo de comparación con varianzas conocidas, con error estándar $\sqrt5\approx2{,}236$. Al cuadruplicar el tamaño de la primera muestra, la primera contribución pasa a ser $\dfrac44=1$ y la suma baja de $5$ a $2$, por lo que el error estándar pasa a ser $\sqrt2\approx1{,}414$. Al cuadruplicar el tamaño de la segunda, la segunda contribución pasa a ser $\dfrac14=0{,}25$ y la suma baja de $5$ a $4{,}25$, por lo que el error estándar pasa a ser $\sqrt{4{,}25}\approx2{,}062$. Primero se compara la suma de las varianzas y después su raíz cuadrada. El tamaño del grupo por sí solo no basta para determinar qué contribución es mayor, porque en el numerador de cada contribución también aparece la varianza.
:::

## Diferencias en muestras pareadas

:::teorema{#appaiate titolo="Intervalo t para las diferencias"}
Cuando se realizan dos mediciones en las mismas unidades, por ejemplo, antes y después de un ajuste, las dos mediciones de una unidad no son independientes. Sean $(X_i,Y_i)$ pares independientes entre sí y sea $D_i=X_i-Y_i$ la diferencia en el par $i$. Si las $n>1$ diferencias siguen una misma distribución normal con varianza positiva, el intervalo exacto para la media de las diferencias es
$$
\left[\bar D-t_{n-1,1-\frac{\alpha}{2}}\frac{S_D}{\sqrt n},
\ \bar D+t_{n-1,1-\frac{\alpha}{2}}\frac{S_D}{\sqrt n}\right].
$$
Aquí $\bar D$ es la media muestral de las diferencias y $S_D$ es su desviación típica corregida. El resultado es el intervalo t para la media aplicado a la muestra de las diferencias, porque las unidades analizadas son las $n$ diferencias, una por cada par.
:::

:::esempio{titolo="Comparación entre el antes y el después"}
En una planta se realizan mediciones en las mismas cuatro piezas antes y después de un ajuste. Las diferencias entre la medición posterior y la anterior, en ese orden, son $1$, $2$, $3$ y $2\,\mathrm{mm}$. La media es $2\,\mathrm{mm}$, las desviaciones respecto de la media son $-1$, $0$, $1$ y $0\,\mathrm{mm}$ y la suma de sus cuadrados es $2\,\mathrm{mm}^2$. Por tanto, $s_D=\sqrt{\dfrac23}\,\mathrm{mm}$ y el error estándar es $\dfrac{s_D}{\sqrt4}=\sqrt{\dfrac16}\,\mathrm{mm}\approx0{,}408\,\mathrm{mm}$. Si se supone que las diferencias siguen una distribución normal y se utiliza $t_{3,0{,}975}\approx3{,}182$, el margen es aproximadamente $1{,}299\,\mathrm{mm}$ y el intervalo es aproximadamente $[0{,}701,3{,}299]\,\mathrm{mm}$. El número de unidades independientes es cuatro porque cada pieza aporta una sola diferencia.
:::

:::osservazione
Dos mediciones de la misma unidad suelen tener covarianza positiva porque una pieza más gruesa que las demás antes del ajuste sigue siendo más gruesa después. La varianza de la diferencia es
$$
\operatorname{Var}(X-Y)=\operatorname{Var}(X)+\operatorname{Var}(Y)-2\operatorname{Cov}(X,Y).
$$
Con $\operatorname{Var}(X)=25$, $\operatorname{Var}(Y)=16$ y $\operatorname{Cov}(X,Y)=18$, por ejemplo, se obtiene $25+16-36=5$, mientras que si se omitiera la covarianza se obtendría $41$. El modelo para muestras independientes iguala a cero el último término. En las muestras pareadas, el error estándar calculado a partir de las diferencias ya incorpora la covarianza entre las mediciones de la misma unidad.
:::

:::attenzione{titolo="Comprobación del emparejamiento"}
En tres instrumentos, las lecturas iniciales son $10$, $13$ y $16$, mientras que las lecturas posteriores, en el mismo orden, son $12$, $14$ y $19$. Las diferencias observadas son $2$, $1$ y $3$. Si se intercambian las dos últimas lecturas posteriores, se obtienen $2$, $6$ y $-2$. La media de las diferencias sigue siendo $2$ en ambos casos porque las dos sumas de las lecturas no cambian. Sin embargo, cambia la dispersión de las diferencias. En el primer caso, $s_D=1$. En el segundo, las desviaciones son $0$, $4$ y $-4$, por lo que $s_D^2=\dfrac{32}{2}=16$ y $s_D=4$. Con $t_{2,0{,}975}\approx4{,}303$, el margen del intervalo para muestras pareadas pasa de aproximadamente $2{,}48$ a aproximadamente $9{,}94$.
:::

## Tamaño muestral y límites unilaterales

:::definizione{#numerosita titolo="Tamaño muestral para un margen dado"}
Antes de recoger los datos se elige el margen máximo admisible $E>0$ y se busca el número de observaciones necesario. Con desviación típica conocida, la semiamplitud del intervalo bilateral para la media es $z\dfrac{\sigma}{\sqrt n}$, por lo que se resuelve la inecuación $z\dfrac{\sigma}{\sqrt n}\leq E$ respecto de $n$. El tamaño muestral mínimo es
$$
n_{\min}=\left\lceil\left(\frac{z\sigma}{E}\right)^2\right\rceil,
$$
donde $\lceil\cdot\rceil$ indica el redondeo al entero superior.

Para una proporción con el margen de Wald se utiliza $n\geq\dfrac{z^2p_*(1-p_*)}{E^2}$. El valor $p_*$, que se lee «pe asterisco», es la proporción elegida en la fase de diseño, por ejemplo, la proporción observada en un estudio piloto, es decir, en una pequeña muestra preliminar. Si no se dispone de datos preliminares, se toma $p_*=\dfrac12$ porque $\dfrac12$ maximiza el producto $p_*(1-p_*)$ y da, por tanto, el mayor margen. El tamaño muestral obtenido respeta el margen $E$ cualquiera que sea la proporción verdadera. Con $z=1{,}96$, $E=0{,}03$ y $p_*=\dfrac12$ se obtiene $n\geq\dfrac{1{,}96^2\cdot0{,}25}{0{,}03^2}\approx1067{,}1$, por lo que hay que encuestar a $1068$ personas. El cálculo fija la amplitud del intervalo de Wald. La probabilidad de cobertura sigue siendo la aproximada del método de Wald.

::grafico{f="x*(1-x)" punti="0.5,0.25" segmenti="0.5,0,0.5,0.25;0,0.25,0.5,0.25" etichette="0.56,0.272,máximo 0,25;0.44,-0.022,0,5" xmin=-0.12 xmax=1.18 ymin=-0.04 ymax=0.31 nomi="p*,y" legenda="p_*(1-p_*)" titolo="El producto $p_*(1-p_*)$ se anula en $0$ y en $1$ y alcanza el valor máximo $\dfrac14$ en $p_*=\dfrac12$."}
:::

:::esempio{titolo="Comprobación tras el redondeo"}
Para $z=1{,}96$, $\sigma=5\,\mathrm{g}$ y $E=1{,}4\,\mathrm{g}$ se tiene $\left(\dfrac{1{,}96\cdot5}{1{,}4}\right)^2=7^2=49$. El margen para $n=49$ es $\dfrac{9{,}8}{7}=1{,}4\,\mathrm{g}$, exactamente el máximo fijado. Con $48$ mediciones, $\sqrt{48}<7$, por lo que el margen $\dfrac{9{,}8}{\sqrt{48}}$ supera el máximo.

Cuando el valor teórico se encuentra entre dos enteros, se redondea al entero superior. Con $E=1{,}5\,\mathrm{g}$, por ejemplo, $\left(\dfrac{9{,}8}{1{,}5}\right)^2\approx42{,}68$ y se toma $n=43$. El margen con $43$ mediciones es $\dfrac{9{,}8}{\sqrt{43}}\approx1{,}494\,\mathrm{g}$, inferior al máximo, mientras que con $42$ mediciones sería aproximadamente $1{,}512\,\mathrm{g}$, superior al máximo.

::grafico{assi=0 xmin=5.3 xmax=93 ymin=-0.4 ymax=4.4 unicolore=1 f="9.8/sqrt(x)" legenda="h=\dfrac{9{,}8}{\sqrt{n}}" vettori="5.7,0,91,0;5.7,0,5.7,4.28" segmenti="5.7,1.4,49,1.4;49,0,49,1.4" punti="49,1.4" etichette="47,-0.24,49;88,-0.24,n;7,4.19,h;13,1.57,E = 1,4" titolo="La curva continua representa el margen. El umbral se alcanza con 49 mediciones y se sigue respetando para tamaños muestrales enteros mayores."}
:::

::::teorema{#unilateri titolo="Límite inferior y límite superior"}
En algunos problemas solo interesa un lado, por ejemplo, garantizar que la media supere un valor mínimo. En el mismo modelo normal para la media con $\sigma$ conocida, el **límite superior** unilateral de nivel $1-\alpha$ es $U=\bar X+z_{1-\alpha}\dfrac{\sigma}{\sqrt n}$, con conjunto de confianza $(-\infty,U]$. El **límite inferior** es $L=\bar X-z_{1-\alpha}\dfrac{\sigma}{\sqrt n}$, con conjunto de confianza $[L,+\infty)$. Un conjunto de confianza es un conjunto de valores del parámetro construido como un intervalo de confianza. En este caso es una semirrecta. El cuantil es de orden $1-\alpha$ porque toda la probabilidad $\alpha$ de exclusión se concentra en un solo lado. Para muestras normales con varianza desconocida se utilizan $S$ en lugar de $\sigma$ y el cuantil t de orden $1-\alpha$.

:::dimostrazione
Consideremos el límite superior. Al dividir por $\dfrac{\sigma}{\sqrt n}>0$, el suceso $\mu\leq\bar X+z_{1-\alpha}\dfrac{\sigma}{\sqrt n}$ equivale a $\dfrac{\bar X-\mu}{\frac{\sigma}{\sqrt n}}\geq-z_{1-\alpha}$, es decir, a $Z\geq-z_{1-\alpha}$ en términos de la cantidad pivotal normal estándar. Por la simetría de la normal estándar, $P(Z\geq-z_{1-\alpha})=P(Z\leq z_{1-\alpha})=1-\alpha$. Para el límite inferior, el suceso $\mu\geq L$ equivale del mismo modo a $Z\leq z_{1-\alpha}$, que tiene probabilidad $1-\alpha$.
:::
::::

:::esempio{titolo="Comparación con un umbral mínimo"}
Un servicio exige que la media de una población normal supere el umbral $48$. Con $\bar x=52$, error estándar $2$ y $z_{0{,}95}\approx1{,}645$, el límite inferior al $95\,\%$ es $52-1{,}645\cdot2\approx48{,}71$. Por tanto, el conjunto de confianza $[48{,}71,+\infty)$ solo contiene valores mayores que $48$ y, con un nivel de confianza del $95\,\%$, se concluye que la media **supera el umbral**. En el capítulo 11, dedicado a los contrastes de hipótesis, la misma comparación se convierte en un contraste unilateral sobre la media construido con la misma cantidad pivotal.

::grafico{f="exp(-x*x/2)/sqrt(2*PI)" area="exp(-x*x/2)/sqrt(2*PI);0;-4;1.645" segmenti="1.645,0,1.645,0.1031" etichette="1.72,0.14,1,645;-0.9,0.17,0,95" xmin=-4 xmax=4 ymin=-0.04 ymax=0.46 nomi="z,y" legenda="\varphi(z)" titolo="Para el límite inferior, el suceso $\mu\geq L$ equivale a $Z\leq1{,}645$. El área coloreada vale $0{,}95$ y el $5\,\%$ excluido se encuentra íntegramente en la cola derecha de la cantidad pivotal."}
:::

:::osservazione
Para una misma muestra normal con desviación típica conocida se calculan un límite inferior y un límite superior, cada uno al $95\,\%$. Con los datos del ejemplo del umbral se obtienen $L\approx48{,}71$ y $U=52+1{,}645\cdot2\approx55{,}29$. Las dos afirmaciones $\mu\geq L$ y $\mu\leq U$ se cumplen a la vez cuando la cantidad pivotal se encuentra entre $-z_{0{,}95}$ y $z_{0{,}95}$. El área central entre estos dos cuantiles es el $90\,\%$ porque se excluye el $5\,\%$ a cada lado, de modo que $[48{,}71,55{,}29]$ es un intervalo bilateral al $90\,\%$. Para un intervalo bilateral al $95\,\%$ se utiliza, en cambio, $z_{0{,}975}\approx1{,}96$.
:::
