---
titolo: "Muestreo, ley de los grandes números y teorema central del límite"
sommario: "Se estudia cómo varía un estadístico de una muestra a otra y se calculan probabilidades exactas, aproximaciones normales y cotas superiores."
---

Una empresa mide la longitud de $36$ piezas elegidas al azar entre los muchos miles que produce y obtiene una media de $81{,}5\,\mathrm{mm}$. La longitud media de todas las piezas producidas es otro número que nadie conoce. Con otras $36$ piezas se habría obtenido otra media, por ejemplo, $79{,}8\,\mathrm{mm}$. En este capítulo se calcula cuánto varía la media muestral de una muestra a otra. Por ejemplo, si las longitudes de las piezas individuales tienen una desviación típica de $12\,\mathrm{mm}$, las medias de muestras de $36$ piezas tienen una desviación típica de $2\,\mathrm{mm}$ y la probabilidad de que una de ellas supere en más de $4\,\mathrm{mm}$ la media de toda la producción es aproximadamente $0{,}0228$.

Utilizaremos tres tipos de herramientas. En primer lugar, la distribución exacta de la media, que se obtiene cuando las mediciones individuales siguen una distribución normal. En segundo lugar, las desigualdades de Markov y de Chebyshev, que dan una cota superior de una probabilidad conociendo únicamente la media y la varianza. En tercer lugar, dos teoremas sobre el comportamiento de la media cuando aumenta el número de observaciones, la ley de los grandes números y el teorema central del límite. El capítulo trata también las proporciones, como la de piezas defectuosas en una muestra, y las muestras extraídas de una población finita sin reemplazamiento.

Este capítulo inicia la parte del curso dedicada a la inferencia estadística, es decir, al paso de la muestra a toda la población. La población, la muestra, el parámetro y el estadístico se definieron en el capítulo 1 y la media y la varianza de un conjunto de datos, en el capítulo 2. De los capítulos de probabilidad se utilizan las variables aleatorias y sus distribuciones (capítulos 5 y 6, en particular la normal) y las reglas para la media y la varianza de una suma (capítulo 7). Los resultados de este capítulo se utilizan en los siguientes, en el capítulo 9 para evaluar la precisión de una estimación, en el capítulo 10 para construir intervalos de confianza y en el capítulo 11 para los contrastes de hipótesis.

## De la muestra al estadístico

:::definizione{#campione titolo="Muestra aleatoria y estadístico"}
Se eligen al azar, uno tras otro, $5$ estudiantes de una universidad grande y se mide su estatura. Antes de la selección, la estatura del primer estudiante elegido es un número aleatorio. Sus valores posibles y sus probabilidades son los de las estaturas de todos los matriculados. Si el $30\,\%$ de los matriculados supera los $180\,\mathrm{cm}$, el primer estudiante elegido supera los $180\,\mathrm{cm}$ con probabilidad $0{,}3$ y lo mismo ocurre con el segundo, el tercero y así sucesivamente. Por tanto, las probabilidades referidas a una sola observación coinciden con las frecuencias relativas de la población.

Para $n$ observaciones, sean $X_1,\ldots,X_n$ variables aleatorias con la misma distribución, donde $X_i$ es el valor de la observación de índice $i$. Las variables se dicen independientes si, para cualquier elección de conjuntos $A_1,\ldots,A_n$, se cumple que
$$
P(X_1\in A_1,\ldots,X_n\in A_n)=P(X_1\in A_1)\cdots P(X_n\in A_n).
$$
Para $n=2$, esta es la definición de independencia de un par de variables dada en el capítulo 7. En el ejemplo, si las observaciones son independientes, la probabilidad de que los cinco estudiantes superen los $180\,\mathrm{cm}$ vale $0{,}3^5=0{,}00243$. Las variables independientes y con la misma distribución se llaman independientes e idénticamente distribuidas, en forma abreviada i.i.d. La sucesión $X_1,\ldots,X_n$ constituye entonces una **muestra i.i.d.** de tamaño $n$.

Un **estadístico** es una función de los datos y de constantes conocidas. La media, el máximo y el número de observaciones que superan un umbral conocido son estadísticos. La cantidad $\bar X_n-\mu$, donde $\bar X_n$ es la media de las observaciones y $\mu$ (se lee «mu») es la media desconocida de la población, no es un estadístico, porque para calcularla se necesita $\mu$. Antes de recoger los datos, los estadísticos son variables aleatorias porque al repetir el muestreo toman valores distintos. Una vez recogidos los datos, los números $x_1,\ldots,x_n$ son una realización de la muestra y dan el valor observado del estadístico. Si las cinco estaturas observadas son $172$, $181$, $168$, $185$ y $174\,\mathrm{cm}$, la media observada es $\dfrac{880}{5}=176\,\mathrm{cm}$, el máximo es $185\,\mathrm{cm}$ y el número de observaciones por encima de $180\,\mathrm{cm}$ es $2$.

La distribución de un estadístico, llamada distribución muestral, da la probabilidad de que el estadístico tome un valor en cada conjunto de valores al considerar todas las muestras posibles. En el resto del capítulo se calcula esta distribución para la media y para la proporción.
:::

:::esempio{titolo="Distribución de la media de dos ensayos"}
Dos mediciones independientes toman cada una los valores $0$ o $1$ con igual probabilidad, como el resultado de dos lanzamientos de una moneda en los que $1$ indica cara. Los cuatro resultados ordenados son equiprobables. La media de las dos mediciones vale $0$ para el resultado $(0,0)$, vale $\dfrac12$ para los resultados $(0,1)$ y $(1,0)$ y vale $1$ para el resultado $(1,1)$. Por tanto, su distribución asigna probabilidades $\dfrac14$, $\dfrac12$ y $\dfrac14$ a los tres valores. Si la muestra observada es $(1,0)$, la media observada es $\bar x=\dfrac12$.

::grafico{xmin=-0.27 xmax=1.35 ymin=-0.05 ymax=0.66 nomi="m,p" linee="0,0 0,0.25;0.5,0 0.5,0.5;1,0 1,0.25" punti="0,0.25;0.5,0.5;1,0.25" etichette="0.08,0.31,¼;0.5,0.56,½;1,0.31,¼;0.5,-0.035,½" titolo="La masa de probabilidad de la media es el doble en un medio, donde coinciden dos resultados ordenados."}
:::

:::attenzione
Varias observaciones pueden tener la misma distribución y ser dependientes. Sea $Y$ un indicador que vale $1$ con probabilidad $\dfrac12$ y tomemos $X_1=X_2=Y$. Las dos observaciones tienen la misma distribución que las del ejemplo, pero el par solo toma los valores $(0,0)$ y $(1,1)$. La media vale entonces $Y$ y tiene varianza $\dfrac14$, mientras que la media de los dos ensayos independientes tiene varianza $\dfrac18$. Por tanto, las fórmulas de este capítulo para la media requieren independencia.

Este tipo de dependencia aparece cuando se mide varias veces la misma unidad o en el muestreo por conglomerados, en el que se extraen al azar grupos de unidades, llamados conglomerados, y se miden todas las unidades de cada grupo extraído. Las tres mediciones de espesor de una misma baldosa del capítulo 1 son un ejemplo. Si la baldosa es más gruesa que la media, las tres mediciones tienden a ser altas.
:::

## Media muestral y error estándar

::::teorema{#media-campionaria titolo="Distribución de la media"}
En el ejemplo de los dos ensayos, cada medición tiene media $\dfrac12$ y varianza $\dfrac14$. La media de las dos mediciones sigue teniendo media $\dfrac12$, mientras que su varianza vale $\dfrac14\cdot\left(-\dfrac12\right)^2+\dfrac12\cdot0^2+\dfrac14\cdot\left(\dfrac12\right)^2=\dfrac18$, es decir, la mitad de la varianza de una medición. El teorema siguiente establece que con $n$ observaciones independientes la varianza de la media es la de una medición dividida por $n$.

Sea $X_1,\ldots,X_n$ una muestra i.i.d. de una distribución de media $\mu$ y varianza finita $\sigma^2$ (se lee «sigma al cuadrado»), donde $\sigma$ es la desviación típica de las observaciones individuales. La **media muestral** es $\bar X_n=\dfrac{1}{n}\sum_{i=1}^nX_i$. El **error estándar** de un estadístico $T$ con varianza finita es la desviación típica de su distribución y se denota por $SE(T)$ (del inglés standard error). Si denotamos por $E$ la esperanza y por $\operatorname{Var}$ la varianza de una variable aleatoria (capítulo 5), para la media se tiene
$$
E[\bar X_n]=\mu,\qquad
\operatorname{Var}(\bar X_n)=\frac{\sigma^2}{n},\qquad
SE(\bar X_n)=\frac{\sigma}{\sqrt n}.
$$
El valor $\sigma$ indica cuánto suelen desviarse de $\mu$ las observaciones individuales. La cantidad $SE(\bar X_n)$ indica cuánto se desvían de $\mu$ las medias de muestras del mismo tamaño, en la misma unidad de medida que los datos. En el ejemplo de la introducción, las longitudes de las piezas individuales tienen $\sigma=12\,\mathrm{mm}$, mientras que las medias de $36$ piezas tienen un error estándar de $2\,\mathrm{mm}$. El error estándar es la medida de la precisión de una media que se utiliza en los capítulos 9, 10 y 11.

:::dimostrazione
Para hallar el centro de la distribución se utiliza la linealidad de la esperanza (capítulo 7). Cada $X_i$ tiene esperanza $\mu$, por lo que $E[\bar X_n]=\dfrac{n\mu}{n}=\mu$. Para la dispersión se utiliza la independencia. Las covarianzas entre observaciones distintas valen cero, de modo que la varianza de la suma es la suma de las varianzas (capítulo 7), es decir, $n\sigma^2$. Al multiplicar una variable por $\dfrac1n$, su varianza se multiplica por $\dfrac1{n^2}$, por lo que la varianza de la media es $\dfrac{n\sigma^2}{n^2}=\dfrac{\sigma^2}{n}$. La raíz cuadrada da el error estándar.
:::
::::

:::esempio{titolo="Precisión de un nuevo muestreo"}
Las mediciones individuales tienen desviación típica $12\,\mathrm{mm}$. Para una muestra de $36$ mediciones independientes, la media tiene error estándar $\dfrac{12}{\sqrt{36}}\,\mathrm{mm}=\dfrac{12}{6}\,\mathrm{mm}=2\,\mathrm{mm}$. Para obtener $1\,\mathrm{mm}$ se necesitan al menos $144$ mediciones, porque $\dfrac{12}{\sqrt n}\le1$ equivale a $\sqrt n\ge12$, es decir, a $n\ge144$. Como $144=4\cdot36$, reducir el error estándar a la mitad exige cuadruplicar el número de observaciones si la dispersión de la población se mantiene.

::grafico{curve="t,12/sqrt(t),4,156" xmin=0 xmax=160 ymin=-0.3 ymax=6.6 nomi="n,SE" legenda="SE=\dfrac{12}{\sqrt n}" punti="36,2;144,1" segmenti="36,0,36,2;144,0,144,1" etichette="44,2.5,n = 36;144,1.5,n = 144" titolo="El error estándar $\dfrac{12}{\sqrt n}$ en milímetros vale $2$ para $n=36$ y $1$ para $n=144$."}
:::

:::osservazione{titolo="Estimación del error estándar"}
La fórmula $\dfrac{\sigma}{\sqrt n}$ contiene la desviación típica $\sigma$ de la población, que suele ser desconocida. En su lugar, para $n\ge2$, se utiliza la desviación típica muestral $S$, es decir, la raíz cuadrada de la varianza muestral corregida del capítulo 2.
$$
S^2=\frac{1}{n-1}\sum_{i=1}^n(X_i-\bar X_n)^2.
$$
El estimador del error estándar es $\dfrac{S}{\sqrt n}$. Si en una muestra de $25$ mediciones se observa $s=10\,\mathrm{mm}$, la estimación vale $\dfrac{10}{5}\,\mathrm{mm}=2\,\mathrm{mm}$. Una nueva muestra del mismo tamaño da otro valor de $s$, por ejemplo, $s=12\,\mathrm{mm}$, y por tanto la estimación $2{,}4\,\mathrm{mm}$. La estimación cambia con los datos, mientras que el error estándar teórico queda fijado por $n$ y por la población.
:::

:::osservazione{titolo="Precisión con una componente común"}
Un aparato introduce el mismo error aleatorio de calibración $B$ en todas las mediciones de una sesión. Si en una sesión el instrumento marca $0{,}5\,\mathrm{mm}$ de más, todas las longitudes medidas en esa sesión exceden en $0{,}5\,\mathrm{mm}$ su valor real. Supongamos que la observación $i$ tiene la forma $X_i=\mu+B+E_i$, donde los errores $E_i$ son independientes entre sí y de $B$. Si $\operatorname{Var}(B)=\tau^2$ ($\tau$ se lee «tau») y cada $E_i$ tiene varianza $\sigma_E^2$, entonces
$$
\operatorname{Var}(\bar X_n)=\tau^2+\frac{\sigma_E^2}{n}.
$$
En efecto, la media es $\mu+B+\bar E_n$, donde $\bar E_n$ es la media de los errores $E_i$. Como $B$ y $\bar E_n$ son independientes, sus varianzas se suman. Por el teorema anterior, la varianza de $\bar E_n$ es la de un error individual dividida por $n$. En cambio, la misma componente $B$ aparece con coeficiente uno en cada media, por lo que conserva su varianza $\tau^2$.

Se deduce que la varianza de la media sigue siendo mayor que $\tau^2$ por mucho que aumente $n$. Al aumentar el número de mediciones de una sesión solo se reduce la parte $\dfrac{\sigma_E^2}{n}$. Cuando las sesiones se repiten de forma independiente, la componente de calibración cambia de una sesión a otra y contribuye a la variabilidad de sus medias. Por ejemplo, con $\tau=1$, $\sigma_E=4$ y $n=16$, la varianza de la media es $1+\dfrac{16}{16}=2$ y con $n=1600$ es $1+\dfrac{16}{1600}=1{,}01$. Si se trataran todas las mediciones como independientes se obtendría $\dfrac{17}{16}$ para $n=16$, porque cada medición tiene varianza $1+16=17$. El valor correcto $2$ es mayor porque dos mediciones de una misma sesión tienen una covarianza positiva igual a $\tau^2$.

::grafico{curve="t,1+16/t,1,48;t,17/t,1,48" xmin=-0.45 xmax=49 ymin=-0.22 ymax=6.8 nomi="n,V" legenda="1+\dfrac{16}{n};\dfrac{17}{n}" segmenti="16,0,16,2" punti="16,2;16,1.0625" asintoti="y=1" titolo="Con un error común, la varianza de la media tiende a 1. Para 16 mediciones vale 2, mientras que con varianza individual 17 e independencia valdría 17 dieciseisavos."}
:::

## Distribuciones exactas a partir de una población normal

::::teorema{#normale-campione titolo="Media y varianza en una muestra normal"}
Se miden $36$ piezas cuya longitud sigue una distribución normal de media $80\,\mathrm{mm}$ y desviación típica $12\,\mathrm{mm}$. Por el teorema anterior, la media de las $36$ piezas tiene centro $80\,\mathrm{mm}$ y error estándar $2\,\mathrm{mm}$. El teorema siguiente añade que la media también sigue una distribución normal, por lo que la probabilidad de que no supere $83\,\mathrm{mm}$ se obtiene a partir de la función de distribución de la normal estándar, que se denota por $\Phi$ (se lee «fi») y se calcula con la tabla del capítulo 6. Esta probabilidad vale $\Phi\!\left(\dfrac{83-80}{2}\right)=\Phi(1{,}5)\approx0{,}9332$.

Recordemos del capítulo 6 que $X\sim N(\mu,\sigma^2)$ indica una variable con distribución normal de media $\mu$ y varianza $\sigma^2$ y que $N(0,1)$ es la normal estándar. Si $X_1,\ldots,X_n$ son independientes y cada una tiene distribución $N(\mu,\sigma^2)$ con $\sigma>0$, entonces
$$
\bar X_n\sim N\!\left(\mu,\frac{\sigma^2}{n}\right).
$$
Por consiguiente,
$$
P(\bar X_n\le a)=\Phi\!\left(\frac{a-\mu}{\dfrac{\sigma}{\sqrt n}}\right).
$$
El denominador es el error estándar de la media. La fórmula da la probabilidad exacta para cualquier tamaño muestral, incluso para $n=4$. En cambio, el teorema central del límite, que veremos más adelante en este capítulo, da un valor aproximado válido para poblaciones no normales cuando $n$ es grande.

:::dimostrazione
Utilizamos el siguiente resultado, que admitimos sin demostración. Si $Y_1,\ldots,Y_n$ son normales independientes y $a_1,\ldots,a_n$ son números reales no todos nulos, la combinación lineal $a_1Y_1+\cdots+a_nY_n$ sigue una distribución normal. Para dos sumandos se comprueba calculando la integral de la fórmula de convolución del capítulo 7. Por ejemplo, si $Y_1\sim N(1,4)$ y $Y_2\sim N(2,9)$ son independientes, la suma $Y_1+Y_2$ tiene distribución $N(3,13)$.

La media muestral es una combinación lineal en la que todos los coeficientes valen $\dfrac1n$, por lo que sigue una distribución normal. Una distribución normal queda determinada por la media y la varianza, que por el teorema anterior valen $\mu$ y $\dfrac{\sigma^2}{n}$. Al restar $\mu$ y dividir por $\dfrac{\sigma}{\sqrt n}$ se obtiene una normal estándar, según la tipificación de la normal del capítulo 6. De ahí se deduce la fórmula para $P(\bar X_n\le a)$.
:::
::::

:::osservazione{titolo="Cuantiles inferiores"}
Se denota por $z_q$ el cuantil de la normal estándar de orden $q\in(0,1)$, definido por $\Phi(z_q)=q$. Por ejemplo, $z_{0{,}95}\approx1{,}645$, porque la normal estándar deja a la izquierda de $1{,}645$ un área igual a $0{,}95$. El cuantil de orden $q$ de la media con distribución normal es el valor $x$ para el que $P(\bar X_n\le x)=q$. Por el teorema anterior, esto significa que $\Phi\!\left(\dfrac{x-\mu}{\dfrac{\sigma}{\sqrt n}}\right)=q$, es decir, $\dfrac{x-\mu}{\dfrac{\sigma}{\sqrt n}}=z_q$, y por tanto
$$
x=\mu+z_q\frac{\sigma}{\sqrt n}.
$$
Por ejemplo, si $\mu=80$, $\sigma=12$ y $n=36$, el cuantil de orden $0{,}95$ es aproximadamente $83{,}29$, porque $80+1{,}645\cdot2=83{,}29$. El $5\,\%$ de las medias de muestras repetidas supera este umbral.
:::

:::teorema{#student-campione titolo="Estadístico t y varianza muestral"}
Cuando se desconoce $\sigma$, en la media tipificada $\dfrac{\bar X_n-\mu}{\dfrac{\sigma}{\sqrt n}}$ se sustituye $\sigma$ por la desviación típica muestral $S$. Por ejemplo, con nueve mediciones, $\mu=16$, $\bar x=18$ y $s=6$, el valor observado es $\dfrac{18-16}{\dfrac63}=1$. El cociente así obtenido ya no sigue una distribución normal estándar, porque el denominador cambia de una muestra a otra. Su distribución es una de las del capítulo 6, que recordamos a continuación.

- Si $Z_1,\ldots,Z_\nu$ son normales estándar independientes, la suma $Z_1^2+\cdots+Z_\nu^2$ sigue una distribución chi cuadrado con $\nu$ grados de libertad, que se denota por $\chi^2_\nu$ ($\nu$ se lee «nu» y $\chi$ se lee «chi»).
- Si $Z\sim N(0,1)$ y $U\sim\chi^2_\nu$ son independientes, el cociente $\dfrac{Z}{\sqrt{\dfrac{U}{\nu}}}$ sigue una distribución t de Student con $\nu$ grados de libertad, que se denota por $t_\nu$.

Bajo los supuestos de la muestra normal, para $n\ge2$, la media $\bar X_n$ y la varianza muestral $S^2$ son independientes y
$$
\frac{(n-1)S^2}{\sigma^2}\sim\chi^2_{n-1},
\qquad
\frac{\bar X_n-\mu}{\dfrac{S}{\sqrt n}}\sim t_{n-1}.
$$
El número de grados de libertad es $n-1$ porque las $n$ desviaciones $X_i-\bar X_n$ suman cero, dado que $\sum_{i=1}^n(X_i-\bar X_n)=\sum_{i=1}^nX_i-n\bar X_n=0$. Por tanto, conocidas $n-1$ desviaciones, la última queda determinada. La demostración de la primera distribución y de la independencia de $\bar X_n$ y $S^2$ utiliza un cambio de coordenadas en el espacio de las $n$ observaciones. Este cambio descompone el vector de las observaciones tipificadas en la dirección $(1,\ldots,1)$ y en las direcciones perpendiculares. La demostración requiere álgebra lineal y se omite aquí.

La segunda distribución se deduce de la primera y de la definición de $t_\nu$. Se toma $Z=\dfrac{\bar X_n-\mu}{\dfrac{\sigma}{\sqrt n}}$, que tiene distribución $N(0,1)$ por el teorema anterior, y $U=\dfrac{(n-1)S^2}{\sigma^2}$, que tiene distribución $\chi^2_{n-1}$ y es independiente de $Z$. Como $\sqrt{\dfrac{U}{n-1}}=\dfrac{S}{\sigma}$, se obtiene
$$
\frac{Z}{\sqrt{\dfrac{U}{n-1}}}
=\frac{\bar X_n-\mu}{\dfrac{\sigma}{\sqrt n}}\cdot\frac{\sigma}{S}
=\frac{\bar X_n-\mu}{\dfrac{S}{\sqrt n}},
$$
que, por tanto, tiene distribución $t_{n-1}$. Estas dos distribuciones se aplican al construir intervalos para la varianza y para la media de una población normal con $\sigma$ desconocida (capítulo 10) y en los contrastes sobre la media (capítulo 11).
:::

:::esempio{titolo="Grados de libertad de una muestra de nueve mediciones"}
Para nueve observaciones normales independientes, el estadístico $\dfrac{\bar X_9-\mu}{\dfrac{S}{3}}$ tiene distribución $t_8$. El número $8$ es también el número de grados de libertad de $\dfrac{8S^2}{\sigma^2}$. Las desviaciones respecto de la media muestral suman cero, por lo que una de ellas queda determinada por las otras ocho. Si ocho desviaciones suman $-3$, la novena vale $3$.

La densidad de la $t_8$ vale aproximadamente $0{,}387$ en cero, frente a $0{,}399$ para la normal estándar, y en $3$ vale aproximadamente $0{,}013$, frente a $0{,}0044$. Por tanto, la $t_8$ asigna más probabilidad a las colas, porque en el denominador del estadístico aparece la estimación $S$ en lugar de $\sigma$ y en las muestras en que $S$ resulta pequeña el cociente alcanza valores grandes en valor absoluto.

::grafico{f="0.386699*(1+x^2/8)^(-4.5);exp(-x^2/2)/sqrt(2*PI)" xmin=-4.2 xmax=4.2 ymin=-0.03 ymax=0.46 nomi="t,f" legenda="t_8;N(0,1)" titolo="Densidades de la $t_8$ y de la normal estándar. Las colas de la $t_8$ son más altas."}
:::

## Cotas de probabilidad a partir de la media y la varianza

::::teorema{#markov titolo="Desigualdad de Markov"}
Un tiempo de espera no negativo tiene media $6\,\mathrm{min}$. Si más del $25\,\%$ de las esperas duraran al menos $24\,\mathrm{min}$, la aportación de esas esperas a la media superaría por sí sola $0{,}25\cdot24=6\,\mathrm{min}$ y la media sería mayor que $6\,\mathrm{min}$, porque las demás esperas no son negativas. Por tanto, la probabilidad de una espera de al menos $24\,\mathrm{min}$ es como máximo $0{,}25$. El mismo razonamiento se aplica a cualquier variable no negativa.

Sea $Y$ una variable aleatoria no negativa con esperanza finita. Para todo umbral $a>0$,
$$
P(Y\ge a)\le\frac{E[Y]}{a}.
$$
La desigualdad da una cota superior de la probabilidad de que una medición supere un umbral utilizando solo su esperanza, sin conocer su distribución.

:::dimostrazione
Se denota por $\mathbf 1_{\{Y\ge a\}}$ el indicador del suceso $Y\ge a$, es decir, la variable que vale $1$ si se produce el suceso y $0$ en caso contrario. Cuando se produce el suceso, el indicador vale $1$ y $Y$ es al menos $a$. Fuera del suceso, el indicador vale $0$ y $Y$ es no negativa. En ambos casos, $Y\ge a\mathbf 1_{\{Y\ge a\}}$. La esperanza conserva las desigualdades y la esperanza de un indicador es la probabilidad de su suceso, por lo que $E[Y]\ge aP(Y\ge a)$. Como $a$ es positivo, se puede dividir por $a$.
:::
::::

:::esempio{titolo="Tiempo medio de espera y retrasos prolongados"}
Un tiempo de espera no negativo tiene media $6\,\mathrm{min}$. La probabilidad de que sea de al menos $24\,\mathrm{min}$ es como máximo $\dfrac{6}{24}=0{,}25$. Si los únicos tiempos posibles son $0$ y $24\,\mathrm{min}$ y el segundo tiene probabilidad $0{,}25$, la media vale $0{,}25\cdot24=6\,\mathrm{min}$ y se alcanza la cota. Con otra distribución de la misma media, la probabilidad es menor. Si la espera dura siempre exactamente $6\,\mathrm{min}$, la probabilidad de llegar a $24\,\mathrm{min}$ es cero.
:::

::::teorema{#chebyshev titolo="Desigualdad de Chebyshev"}
Una medición tiene media $50$ y desviación típica $3$ y se desconoce su distribución. La desigualdad siguiente establece que la probabilidad de una desviación respecto de la media de al menos $6$, en uno u otro sentido, es como máximo $\dfrac{3^2}{6^2}=0{,}25$.

Sea $X$ una variable aleatoria de media $\mu$ y varianza finita $\sigma^2$. Para todo $\varepsilon>0$ ($\varepsilon$ se lee «épsilon»),
$$
P(|X-\mu|\ge\varepsilon)\le\frac{\sigma^2}{\varepsilon^2}.
$$
El suceso $|X-\mu|\ge\varepsilon$ comprende ambas colas respecto al centro $\mu$, es decir, $X\le\mu-\varepsilon$ y $X\ge\mu+\varepsilon$. Si el umbral es $k\sigma$ con $k>0$ y $\sigma>0$, la cota superior es $\dfrac{\sigma^2}{k^2\sigma^2}=\dfrac{1}{k^2}$. Para $k=2$, como en el ejemplo, vale $0{,}25$.

:::dimostrazione
La desviación al cuadrado $Y=(X-\mu)^2$ es no negativa y tiene esperanza $\sigma^2$, por la definición de varianza. El suceso $|X-\mu|\ge\varepsilon$ equivale a $Y\ge\varepsilon^2$, porque al elevar al cuadrado dos números no negativos se conserva su orden. Al aplicar la desigualdad de Markov a $Y$ con umbral $\varepsilon^2$ se obtiene $P(Y\ge\varepsilon^2)\le\dfrac{\sigma^2}{\varepsilon^2}$.
:::
::::

:::esempio{titolo="Garantía para una media muestral"}
Sean $16$ mediciones i.i.d. con desviación típica $8\,\mathrm{g}$. La varianza de su media es $\dfrac{64}{16}=4\,\mathrm{g}^2$. Por tanto, $P(|\bar X_{16}-\mu|\ge5)\le\dfrac4{25}=0{,}16$, con el umbral expresado en gramos. Al tomar el suceso complementario se tiene $P(|\bar X_{16}-\mu|<5)\ge1-0{,}16=0{,}84$. Si el umbral es tan pequeño que el cociente supera $1$, la única cota superior que aporta el cálculo es la cota general $1$. Con el umbral $1\,\mathrm{g}$, el cociente vale $\dfrac41=4$ y una probabilidad es, en todo caso, como máximo $1$.
:::

:::esempio{titolo="Cuándo se alcanza la cota de Chebyshev"}
Una variable centrada $X$ toma los valores $-5$, $0$ y $5$ con probabilidades $0{,}08$, $0{,}84$ y $0{,}08$, respectivamente. Por simetría, $E[X]=0$ y la varianza es $E[X^2]=25\cdot0{,}16=4$. Para el umbral $5$, el suceso $|X|\ge5$ tiene probabilidad $0{,}16$, igual a la cota $\dfrac4{25}$.

Si solo se considera la cola $X\ge5$, la probabilidad vale $0{,}08$. La cota de Chebyshev también es válida para una sola cola, porque $\{X\ge5\}\subseteq\{|X|\ge5\}$ y, por tanto, $P(X\ge5)\le P(|X|\ge5)\le0{,}16$. La media y la varianza por sí solas no determinan la probabilidad de una sola cola. La variable que toma los valores $-\dfrac53$, $0$ y $5$ con probabilidades $0{,}36$, $0{,}52$ y $0{,}12$ sigue teniendo media $0$ y varianza $4$, pero $P(X\ge5)=0{,}12$.

::grafico{xmin=-7 xmax=7 ymin=-0.06 ymax=1 nomi="x,p" linee="-5,0 -5,0.08;0,0 0,0.84;5,0 5,0.08" punti="-5,0.08;0,0.84;5,0.08" etichette="-5,0.15,0,08;0.9,0.84,0,84;5,0.15,0,08" titolo="Las dos colas $|X|\ge5$ tienen probabilidad total $0{,}16$, igual a la cota $\dfrac{4}{25}$ de Chebyshev."}
:::

## Ley débil de los grandes números

::::teorema{#legge-grandi-numeri titolo="Convergencia en probabilidad de la media"}
Las mediciones individuales tienen varianza $4$. La media de $100$ mediciones tiene varianza $\dfrac{4}{100}=0{,}04$ y la desigualdad de Chebyshev con tolerancia $0{,}5$ da $P(|\bar X_{100}-\mu|\ge0{,}5)\le\dfrac{0{,}04}{0{,}25}=0{,}16$. Con $1000$ mediciones la cota baja a $\dfrac{0{,}004}{0{,}25}=0{,}016$. Al aumentar el número de mediciones, la cota tiende a cero para cualquier tolerancia fija.

Sea $X_1,X_2,\ldots$ una sucesión de variables i.i.d. con media $\mu$ y varianza finita $\sigma^2$. Entonces $\bar X_n$ converge en probabilidad a $\mu$, es decir, para toda tolerancia fija $\varepsilon>0$ se cumple que
$$
\lim_{n\to\infty}P(|\bar X_n-\mu|>\varepsilon)=0.
$$
La probabilidad de que la media muestral quede fuera del intervalo de $\mu-\varepsilon$ a $\mu+\varepsilon$ se hace tan pequeña como se quiera al aumentar el tamaño de la muestra. Este resultado se llama **ley débil de los grandes números**. La palabra «débil» la distingue de un enunciado más fuerte sobre la misma media, que no se estudia en este curso.

:::dimostrazione
Se aplica la desigualdad de Chebyshev a cada media muestral. El centro de la distribución es $\mu$ y la varianza vale $\dfrac{\sigma^2}{n}$. Como el suceso $|\bar X_n-\mu|>\varepsilon$ está contenido en el suceso $|\bar X_n-\mu|\ge\varepsilon$, se tiene
$$
0\le P(|\bar X_n-\mu|>\varepsilon)
\le\frac{\sigma^2}{n\varepsilon^2}.
$$
Una vez fijada $\varepsilon$, el denominador crece con $n$ y la cota superior tiende a cero. El teorema de comparación de límites da el resultado.
:::
::::

:::esempio{titolo="Frecuencias relativas de un resultado"}
Sea $X_i$ igual a $1$ si el ensayo $i$ da un resultado determinado e igual a $0$ en caso contrario. Para ensayos independientes con probabilidad de éxito $p$, los indicadores son i.i.d. y tienen esperanza $p$ y varianza $p(1-p)$, como toda variable de Bernoulli (capítulo 5). Su media es la frecuencia relativa de éxitos y converge en probabilidad a $p$. Si $p=0{,}4$ y $n=400$, la probabilidad de una desviación de al menos $0{,}1$ es como máximo $\dfrac{0{,}4\cdot0{,}6}{400\cdot0{,}1^2}=\dfrac{0{,}24}{4}=0{,}06$. La cota se deduce únicamente de los parámetros de la distribución de Bernoulli. El resultado justifica interpretar la probabilidad de un resultado como la frecuencia relativa en un gran número de ensayos repetidos.

::grafico{curve="t,24/t,24,990" xmin=0 xmax=1000 ymin=-0.06 ymax=1.12 nomi="n,L" legenda="L=\dfrac{24}{n}" punti="400,0.06" segmenti="400,0,400,0.06" etichette="400,0.17,n = 400" titolo="Cota de Chebyshev $\dfrac{0{,}4\cdot0{,}6}{n\cdot0{,}1^2}=\dfrac{24}{n}$ para una desviación de al menos $0{,}1$. Para $n=400$ vale $0{,}06$."}
:::

:::attenzione
La tolerancia de la ley débil se fija antes de hacer que $n$ tienda a infinito. Si la tolerancia disminuye al aumentar $n$, la probabilidad no tiene por qué tender a cero. Por ejemplo, si las observaciones tienen distribución $N(0,1)$, entonces $\bar X_n$ tiene distribución $N\!\left(0,\dfrac1n\right)$ y desviación típica $\dfrac{1}{\sqrt n}$. Al elegir precisamente $\varepsilon_n=\dfrac{1}{\sqrt n}$ se obtiene $P(|\bar X_n|>\varepsilon_n)=P(|Z|>1)$ con $Z=\sqrt n\,\bar X_n\sim N(0,1)$. La probabilidad vale $2\bigl(1-\Phi(1)\bigr)\approx0{,}3173$ para todo $n$.
:::

## Teorema central del límite

:::teorema{#tcl titolo="Límite normal de la media tipificada"}
El resultado de lanzar un dado equilibrado tiene una distribución uniforme sobre los valores de $1$ a $6$, muy alejada de la forma de campana de la normal. La media de dos dados ya vale $3{,}5$ con probabilidad $\dfrac{6}{36}$ y vale $1$ con probabilidad $\dfrac1{36}$, por lo que los valores centrales son los más probables. Al aumentar el número de dados, la distribución de la media, una vez centrada y dividida por el error estándar, se aproxima a la normal estándar. El teorema siguiente establece que ocurre lo mismo para cualquier distribución con varianza finita y positiva.

Sean $X_1,X_2,\ldots$ variables i.i.d. con media $\mu$ y varianza $0<\sigma^2<\infty$. Definida la media tipificada $Z_n=\dfrac{\bar X_n-\mu}{\dfrac{\sigma}{\sqrt n}}$, para todo $z\in\mathbb R$ se tiene
$$
\lim_{n\to\infty}P(Z_n\le z)=\Phi(z).
$$
La convergencia se refiere a las funciones de distribución de las variables $Z_n$. Cuando las funciones de distribución de una sucesión de variables convergen de este modo a la de una variable $Z$, se dice que la sucesión **converge en distribución** a $Z$. Por tanto, el teorema establece que $Z_n$ converge en distribución a una normal estándar.

Para $n$ grande se cumple, por tanto, $P(Z_n\le z)\approx\Phi(z)$, cualquiera que sea la distribución de las observaciones individuales, siempre que tengan varianza finita y positiva. Volviendo a la media, $\bar X_n$ tiene aproximadamente distribución $N\!\left(\mu,\dfrac{\sigma^2}{n}\right)$. Los dos teoremas límite describen propiedades distintas. La ley débil establece que $\bar X_n$ se concentra en torno a $\mu$. El teorema central del límite indica cómo se distribuyen las desviaciones $\bar X_n-\mu$ medidas en errores estándar. Por ejemplo, la media dista de $\mu$ más de dos errores estándar con probabilidad próxima a $2\bigl(1-\Phi(2)\bigr)\approx0{,}0455$ para todo $n$ grande. En este resultado se basan los intervalos de confianza y los contrastes para poblaciones no normales de los capítulos 10 y 11.
:::

:::osservazione{titolo="Cálculo con la aproximación normal"}
Cuando $n$ es grande, se aproxima la distribución de $\bar X_n$ mediante $N\!\left(\mu,\dfrac{\sigma^2}{n}\right)$. El teorema no indica a partir de qué valor de $n$ es buena la aproximación. La advertencia posterior al siguiente ejemplo muestra un caso en el que $n=30$ no basta. Para los recuentos binomiales, el apartado sobre proporciones da una regla práctica.

Para la suma $T_n=\sum_{i=1}^nX_i=n\bar X_n$, el centro pasa a ser $n\mu$ y la desviación típica pasa a ser $\sigma\sqrt n$. Las probabilidades de la media y de la suma coinciden cuando se convierten los umbrales con el mismo factor $n$. Por ejemplo, con $n=64$, $\mu=5$ y $\sigma=2$, el suceso $T_{64}>352$ coincide con $\bar X_{64}>\dfrac{352}{64}=5{,}5$ y los dos umbrales tipificados son iguales, pues $\dfrac{352-320}{16}=2$ y $\dfrac{5{,}5-5}{0{,}25}=2$. Para un intervalo, se tipifican ambos extremos y del valor de la función de distribución en el extremo superior se resta su valor en el inferior.
:::

:::esempio{titolo="Un umbral para el consumo total"}
El consumo diario de cada uno de $64$ dispositivos independientes sigue la misma distribución, con media $5\,\mathrm{kWh}$ y desviación típica $2\,\mathrm{kWh}$. Para el consumo total $T_{64}$, la media es $64\cdot5=320\,\mathrm{kWh}$ y la desviación típica es $2\sqrt{64}=16\,\mathrm{kWh}$. El umbral de $352\,\mathrm{kWh}$ se sitúa dos errores estándar por encima de la media, porque $\dfrac{352-320}{16}=2$. Mediante el teorema central del límite se obtiene $P(T_{64}>352)\approx1-\Phi(2)\approx0{,}0228$.

::grafico{f="exp(-x^2/2)/sqrt(2*PI)" area="exp(-x^2/2)/sqrt(2*PI);0;2;3.9" segmenti="2,0,2,0.05399" xmin=-3.9 xmax=4 ymin=-0.035 ymax=0.46 nomi="z,f" legenda="N(0,1)" etichette="2.1,0.11,352 kWh;0.1,0.42,320 kWh" titolo="El umbral de $352\,\mathrm{kWh}$ corresponde a $z=2$. El área coloreada aproxima $P(T_{64}>352)\approx0{,}0228$."}
:::

:::attenzione
El teorema es asintótico, es decir, indica qué ocurre cuando $n$ tiende a infinito y no precisa a partir de qué tamaño muestral es buena la aproximación. Por ejemplo, en $30$ ensayos de Bernoulli con $p=0{,}01$, el número de éxitos es cero con probabilidad $0{,}99^{30}\approx0{,}7397$. La distribución conserva una masa considerable en un solo punto. La normal con la misma media $0{,}3$ y la misma desviación típica $\sqrt{0{,}297}\approx0{,}545$ asigna a los valores menores que $0{,}5$, es decir, más próximos a $0$ que a $1$, la probabilidad $\Phi\!\left(\dfrac{0{,}5-0{,}3}{0{,}545}\right)\approx0{,}643$, alejada del valor exacto $0{,}7397$. Para probabilidades de cola con un tamaño fijo, cuando se dispone de la distribución binomial se calcula el valor exacto.
:::

:::esempio{titolo="Comparación con una distribución exacta asimétrica"}
Consideremos $36$ tiempos independientes con distribución exponencial de media y desviación típica iguales a un minuto, es decir, con tasa $1$ por minuto (capítulo 6). El total $T_{36}$ tiene media $36\,\mathrm{min}$ y desviación típica $\sqrt{36}=6\,\mathrm{min}$. El umbral $45$ dista $9$ minutos de la media, es decir, $\dfrac96=1{,}5$ desviaciones típicas, por lo que el teorema central del límite da $P(T_{36}>45)\approx1-\Phi(1{,}5)\approx0{,}0668$.

En este caso también se conoce la distribución exacta del total. La suma de $n$ variables exponenciales independientes de tasa $\lambda$ ($\lambda$ se lee «lambda») sigue una distribución gamma de parámetro de forma $n$ y tasa $\lambda$, de la familia definida en el capítulo 6. Para $n=2$ se comprueba mediante la fórmula de convolución del capítulo 7. Si $Y_1$ y $Y_2$ son exponenciales independientes de tasa $\lambda$, la densidad de la suma $Y_1+Y_2$ en un punto $s>0$ es
$$
f_{Y_1+Y_2}(s)=\int_0^s\lambda e^{-\lambda x}\,\lambda e^{-\lambda(s-x)}\,dx=\lambda^2se^{-\lambda s},
$$
que es la densidad gamma de parámetro de forma $2$. Se continúa añadiendo un sumando cada vez. Aquí la suma sigue, por tanto, una distribución gamma exacta de parámetro de forma $36$ y tasa $1$ por minuto. La probabilidad de la cola de la gamma vale aproximadamente $0{,}0742$. La probabilidad aproximada y la exacta difieren en unos $0{,}0074$, porque la suma de exponenciales sigue siendo asimétrica para un tamaño finito, con la cola derecha más larga que la izquierda. Cuando se conoce el modelo gamma, el valor exacto permite medir el error de la aproximación. Aquí la normal subestima la probabilidad de la cola en aproximadamente un $10\,\%$.

::grafico{f="exp(35*log(x+1e-12)-x-92.1361756);exp(-((x-36)/6)^2/2)/(6*sqrt(2*PI))" area="exp(35*log(x)-x-92.1361756);0;45;60" segmenti="45,0,45,0.02018" xmin=0 xmax=60 ymin=-0.005 ymax=0.078 nomi="t,f" legenda="\text{gamma de parámetro de forma }36;N(36,36)" titolo="Densidad exacta del total y normal que la aproxima. El área coloreada es la probabilidad exacta de la cola $P(T_{36}>45)\approx0{,}0742$."}
:::

## Proporciones y corrección de continuidad

:::teorema{#proporzioni titolo="Distribución de la proporción muestral"}
Se revisan $400$ piezas, cada una de las cuales es defectuosa con probabilidad $0{,}2$, independientemente de las demás. Si $K$ es el número de piezas defectuosas encontradas, la proporción de defectuosas en la muestra es $\dfrac{K}{400}$. Con $K=86$ vale $0{,}215$. El teorema siguiente establece que esta proporción tiene media $0{,}2$ y error estándar $\sqrt{\dfrac{0{,}2\cdot0{,}8}{400}}=0{,}02$.

Sean $X_1,\ldots,X_n$ indicadores i.i.d. de éxito con probabilidad $p$, es decir, variables de Bernoulli (capítulo 5). El recuento $K=\sum_{i=1}^nX_i$ sigue una distribución binomial $\operatorname{Bin}(n,p)$ y para la **proporción muestral** $\hat p=\dfrac{K}{n}$ ($\hat p$ se lee «pe sombrero») se tiene
$$
E[\hat p]=p,\qquad
\operatorname{Var}(\hat p)=\frac{p(1-p)}{n}.
$$
Las fórmulas se deducen de las de la media muestral, ya que $\hat p$ es la media de los indicadores y un indicador tiene media $p$ y varianza $p(1-p)$. Si $0<p<1$, la varianza $p(1-p)$ es positiva y se puede aplicar el teorema central del límite. Una regla práctica para la aproximación normal de la binomial exige que tanto $np$ como $n(1-p)$ sean al menos $10$. En el ejemplo, $np=80$ y $n(1-p)=320$. La proporción muestral es el estadístico con el que en el capítulo 9 se estima una proporción de la población, como la proporción de piezas defectuosas en toda la producción.
:::

:::definizione{#correzione-continuita titolo="Corrección de continuidad"}
Sea $K\sim\operatorname{Bin}(100,0{,}5)$, con media $50$ y varianza $100\cdot0{,}5\cdot0{,}5=25$. La probabilidad $P(K=50)$ es positiva, mientras que una normal asigna probabilidad cero a cada punto. En el histograma de la binomial, cada rectángulo tiene una base de longitud $1$ centrada en el recuento $k$ y altura $P(K=k)$, por lo que su área es la masa de probabilidad en $k$. La masa en $50$ se representa, por tanto, mediante el área del rectángulo entre $49{,}5$ y $50{,}5$ y se integra la densidad normal en ese intervalo. Del mismo modo, los tres rectángulos de los recuentos $49$, $50$ y $51$ cubren el intervalo de $48{,}5$ a $51{,}5$, en el que se integra la densidad normal de media $50$ y varianza $25$.

El recuento $K$ de una binomial toma valores enteros. Al aproximar su distribución mediante una normal $Y$ de media $np$ y varianza $np(1-p)$, la masa en $k$ se aproxima mediante el área sobre el intervalo $(k-0{,}5,k+0{,}5)$. Esta elección se llama **corrección de continuidad**.

- Para el suceso $a\le K\le b$, con $a,b$ enteros, los umbrales pasan a ser $a-0{,}5$ y $b+0{,}5$.
- Para $K\ge k$ se utiliza la cola a la derecha de $k-0{,}5$.
- Para $K\le k$ se utiliza la cola a la izquierda de $k+0{,}5$.

Un suceso definido mediante una desigualdad estricta se escribe primero como conjunto de enteros. Por ejemplo, $K>72$ equivale a $K\ge73$, por lo que la cola corregida comienza en $72{,}5$. De modo análogo, $K<65$ equivale a $K\le64$ y se utiliza la cola a la izquierda de $64{,}5$.

::grafico{f="exp(-((x-50)/5)^2/2)/(5*sqrt(2*PI))" area="exp(-((x-50)/5)^2/2)/(5*sqrt(2*PI));0;48.5;51.5" linee="41.5,0 41.5,0.02229 42.5,0.02229 42.5,0;42.5,0 42.5,0.03007 43.5,0.03007 43.5,0;43.5,0 43.5,0.03895 44.5,0.03895 44.5,0;44.5,0 44.5,0.04847 45.5,0.04847 45.5,0;45.5,0 45.5,0.05796 46.5,0.05796 46.5,0;46.5,0 46.5,0.06659 47.5,0.06659 47.5,0;47.5,0 47.5,0.07353 48.5,0.07353 48.5,0;48.5,0 48.5,0.07803 49.5,0.07803 49.5,0;49.5,0 49.5,0.07959 50.5,0.07959 50.5,0;50.5,0 50.5,0.07803 51.5,0.07803 51.5,0;51.5,0 51.5,0.07353 52.5,0.07353 52.5,0;52.5,0 52.5,0.06659 53.5,0.06659 53.5,0;53.5,0 53.5,0.05796 54.5,0.05796 54.5,0;54.5,0 54.5,0.04847 55.5,0.04847 55.5,0;55.5,0 55.5,0.03895 56.5,0.03895 56.5,0;56.5,0 56.5,0.03007 57.5,0.03007 57.5,0;57.5,0 57.5,0.02229 58.5,0.02229 58.5,0" xmin=37.2 xmax=61 ymin=-0.006 ymax=0.095 nomi="k,p" legenda="N(50,25)" titolo="Histograma de $\operatorname{Bin}(100,0{,}5)$ y densidad normal. El área coloreada, de $48{,}5$ a $51{,}5$, aproxima la masa de probabilidad de los recuentos $49$, $50$ y $51$."}
:::

:::esempio{titolo="Área normal para tres recuentos enteros"}
Sea $K\sim\operatorname{Bin}(100,0{,}5)$. El suceso $49\le K\le51$ comprende tres enteros, por lo que se integra la densidad de la normal $Y\sim N(50,25)$ que se utiliza en la aproximación entre $48{,}5$ y $51{,}5$. Los umbrales tipificados son $\dfrac{48{,}5-50}{5}=-0{,}3$ y $\dfrac{51{,}5-50}{5}=0{,}3$. Se obtiene
$$
P(49\le K\le51)
\approx \Phi(0{,}3)-\Phi(-0{,}3)
\approx 0{,}2358.
$$
La suma exacta de las tres masas binomiales es aproximadamente $0{,}2356$. El gráfico representa el área entre $-0{,}3$ y $0{,}3$ en la escala tipificada, que corresponde a los umbrales $48{,}5$ y $51{,}5$ en la escala del recuento.

::grafico{f="exp(-x^2/2)/sqrt(2*PI)" area="exp(-x^2/2)/sqrt(2*PI);0;-0.3;0.3" segmenti="-0.3,0,-0.3,0.38139;0.3,0,0.3,0.38139" xmin=-3.5 xmax=3.5 ymin=-0.04 ymax=0.46 nomi="z,f" legenda="N(0,1)" titolo="Área entre −0,3 y 0,3 para aproximar la probabilidad de los recuentos 49, 50 y 51"}

:::

:::esempio{titolo="De un porcentaje a la cola de la distribución del recuento"}
En $n=120$ ensayos independientes con probabilidad de éxito $p=0{,}55$, se quiere aproximar la probabilidad de que la proporción de éxitos supere el $60\,\%$. La regla práctica se cumple, porque $np=66$ y $n(1-p)=54$ son al menos $10$. El suceso $\hat p>0{,}60$ equivale a $K>0{,}60\cdot120$, es decir, a $K>72$. Como $K$ es entero, el primer recuento admisible es $73$, por lo que se integra la densidad normal de la aproximación desde $72{,}5$ hacia la derecha. En la escala de la proporción, el desplazamiento del umbral equivale a la mitad de un paso de amplitud $\dfrac1{120}$.

La normal tiene media $66$ y desviación típica $\sqrt{120\cdot0{,}55\cdot0{,}45}=\sqrt{29{,}7}\approx5{,}45$. Se obtiene
$$
P(K>72)\approx1-\Phi\!\left(\frac{72{,}5-66}{5{,}45}\right)\approx1-\Phi(1{,}19)\approx0{,}117.
$$
:::

## Muestras aleatorias de poblaciones finitas

::::teorema{#popolazione-finita titolo="Corrección por población finita"}
Una población contiene los valores $2$, $4$ y $6$, con media $4$ y varianza $\dfrac{4+0+4}{3}=\dfrac83$. Al extraer dos unidades con reemplazamiento, es decir, devolviendo la unidad ya extraída al conjunto de unidades disponibles, la media de la muestra tiene varianza $\dfrac{8}{3\cdot2}=\dfrac43$ por el teorema sobre la media muestral. Si se extraen dos unidades distintas, en el ejemplo «Distribución exacta con tres unidades» se obtiene más adelante la varianza $\dfrac23$, es decir, la mitad. El teorema siguiente calcula esta reducción en general.

Sean $y_1,\ldots,y_N$ los valores de una población finita con $N\ge2$. La media es $\mu_N=\dfrac1N\sum_{i=1}^Ny_i$ y la varianza poblacional es $\sigma_N^2=\dfrac1N\sum_{i=1}^N(y_i-\mu_N)^2$. En una muestra aleatoria simple sin reemplazamiento, definida en el capítulo 1, todos los subconjuntos de $n$ unidades, con $1\le n\le N$, tienen la misma probabilidad. Para la media de la muestra se tiene
$$
E[\bar X_n]=\mu_N,
\qquad
\operatorname{Var}(\bar X_n)=\frac{\sigma_N^2}{n}\frac{N-n}{N-1}.
$$
La raíz cuadrada de $\dfrac{N-n}{N-1}$ es el factor que se aplica al error estándar obtenido con extracciones independientes de la misma población. El factor es importante cuando la muestra representa una fracción considerable de la población. Si se eligen $n=200$ estudiantes de $N=12000$, como en el capítulo 1, el factor $\dfrac{11800}{11999}\approx0{,}983$ modifica la varianza en menos del $2\,\%$.

:::dimostrazione
Se consideran las extracciones en orden y se calcula la covarianza entre dos posiciones distintas. Cada posición tiene distribución uniforme sobre los valores de la población, por lo que tiene esperanza $\mu_N$ y varianza $\sigma_N^2$. Si tomamos $d_i=y_i-\mu_N$, se tiene $\sum_i d_i=0$. La suma de los productos $d_id_j$ sobre los pares ordenados con $i\ne j$ es el cuadrado de la suma menos la suma de los cuadrados de los términos individuales.
$$
\sum_{i\ne j}d_id_j=\Bigl(\sum_i d_i\Bigr)^2-\sum_i d_i^2=-\sum_i d_i^2=-N\sigma_N^2.
$$
Los $N(N-1)$ pares ordenados de unidades distintas son equiprobables, por lo que la covarianza es la media de los productos $d_id_j$ y vale $-\dfrac{N\sigma_N^2}{N(N-1)}=-\dfrac{\sigma_N^2}{N-1}$.

En la varianza de la suma de las observaciones de la muestra se cuentan $n$ varianzas y $n(n-1)$ covarianzas entre posiciones distintas. Al dividir por $n^2$ para pasar de la suma a la media, se obtiene
$$
\begin{aligned}
\operatorname{Var}(\bar X_n)
&=\frac{1}{n^2}
\left(n\sigma_N^2-\frac{n(n-1)\sigma_N^2}{N-1}\right)\\[6pt]
&=\frac{\sigma_N^2}{n}\frac{N-n}{N-1}.
\end{aligned}
$$
:::
::::

:::esempio{titolo="Precisión con y sin reemplazamiento"}
Se extraen $20$ unidades de un conjunto de $81$ unidades con $\sigma_N^2=80$. Sin reemplazamiento, la varianza de la media es $\dfrac{80}{20}\cdot\dfrac{81-20}{81-1}=4\cdot\dfrac{61}{80}=3{,}05$. Con extracciones independientes y con reemplazamiento es $\dfrac{80}{20}=4$. Si se incluyen las $81$ unidades sin reemplazamiento, el factor vale $\dfrac{81-81}{80}=0$ y el error estándar vale cero, porque la muestra comprende toda la población.
:::

:::osservazione{titolo="Dos convenios para la varianza poblacional"}
Si se utiliza la varianza $S_N^2=\dfrac1{N-1}\sum_{i=1}^N(y_i-\mu_N)^2$, se cumple que $S_N^2=\dfrac{N}{N-1}\sigma_N^2$, porque la suma de las desviaciones al cuadrado es la misma y solo cambia el divisor. Al sustituir $\sigma_N^2=\dfrac{N-1}{N}S_N^2$, la varianza de la media pasa a ser
$$
\frac{N-1}{N}\cdot\frac{S_N^2}{n}\cdot\frac{N-n}{N-1}=\frac{S_N^2}{n}\left(1-\frac nN\right).
$$
Para una población formada únicamente por indicadores con una proporción $p$ de valores iguales a $1$, la media es $p$ y la varianza con divisor $N$ es $p(1-p)$, como para una variable de Bernoulli. Por tanto, la fórmula para una población finita también se aplica a la proporción observada sin reemplazamiento.
:::

:::esempio{titolo="Distribución exacta con tres unidades"}
Una población contiene los valores $2$, $4$ y $6$. Se extraen dos unidades sin reemplazamiento. Las tres muestras no ordenadas $\{2,4\}$, $\{2,6\}$ y $\{4,6\}$ tienen la misma probabilidad y dan las medias $3$, $4$ y $5$. La media de estas tres posibilidades es $4$ y su varianza es $\dfrac{1+0+1}{3}=\dfrac23$. En la población original la varianza vale $\dfrac{4+0+4}{3}=\dfrac83$. La fórmula con la corrección por población finita da
$$
\frac{\sigma_N^2}{n}\frac{N-n}{N-1}
=\frac{8}{3\cdot2}\cdot\frac12
=\frac23,
$$
en concordancia con el recuento directo. Para $n=1$, el factor de corrección vale $\dfrac{N-1}{N-1}=1$, ya que una sola extracción tiene la misma distribución con o sin reemplazamiento.
:::

:::esempio{titolo="Proporciones en un lote finito"}
Un lote contiene $20$ piezas, de las cuales cuatro son defectuosas. Se extraen tres piezas sin reemplazamiento mediante muestreo aleatorio simple. Si $K$ cuenta las piezas defectuosas, la probabilidad de encontrar al menos una es uno menos el cociente entre el número de ternas de piezas en buen estado y el de todas las ternas posibles. Por tanto, con los coeficientes binomiales del capítulo 3 se tiene
$$
P(K\ge1)=1-\frac{\binom{16}{3}}{\binom{20}{3}}=1-\frac{560}{1140}\approx0{,}5088.
$$
Para el recuento exacto se utiliza la distribución hipergeométrica (capítulo 5). En cambio, para la dispersión de la proporción $\hat p=\dfrac K3$ se parte de la varianza poblacional de los indicadores, igual a $0{,}2\cdot0{,}8=0{,}16$, y se obtiene $\operatorname{Var}(\hat p)=\dfrac{0{,}16}{3}\cdot\dfrac{17}{19}\approx0{,}0477$. Con reemplazamiento la varianza sería $\dfrac{0{,}16}{3}\approx0{,}0533$.
:::

## Elección del modelo y del resultado

:::esempio{titolo="El mismo umbral con distinta información"}
Consideremos $25$ mediciones independientes de media $50$ y desviación típica $10$. La media muestral tiene centro $50$ y error estándar $\dfrac{10}{5}=2$. Se quiere evaluar la probabilidad de que la media diste del centro al menos $4$.

- A partir de los momentos únicamente, la desigualdad de Chebyshev proporciona la cota superior $\dfrac{2^2}{4^2}=0{,}25$. La cota es válida para cualquier distribución de media $50$ y desviación típica $10$.
- Si se sabe que las mediciones individuales siguen una distribución normal, la media tiene distribución $N(50,4)$ y la misma probabilidad vale exactamente $2\bigl(1-\Phi(2)\bigr)\approx0{,}0455$.

Si se desconoce la distribución de las mediciones individuales, el valor $0{,}0455$ es una aproximación que proporciona el teorema central del límite. Con $n=25$, su calidad depende de la distribución de las mediciones individuales, como muestran la advertencia sobre los ensayos de Bernoulli y la comparación con la distribución gamma.
:::

:::osservazione{titolo="Umbrales fijos y umbrales tipificados"}
Para una tolerancia fija, duplicar $n$ reduce a la mitad la cota de Chebyshev para la desviación de la media. Con $\sigma=10$ y tolerancia $4$, la cota vale $\dfrac{100}{25\cdot16}=0{,}25$ para $n=25$ y $\dfrac{100}{50\cdot16}=0{,}125$ para $n=50$. El umbral correspondiente en la escala tipificada aumenta porque el error estándar disminuye. La tolerancia $4$ equivale a $2$ errores estándar para $n=25$ y a unos $2{,}83$ errores estándar para $n=50$, donde el error estándar es $\dfrac{10}{\sqrt{50}}\approx1{,}41$.

Si se mantiene constante el número de errores estándar, por ejemplo, $2$, la tolerancia en las unidades originales pasa a ser $\dfrac{2\sigma}{\sqrt n}$, es decir, $4$ para $n=25$ y $2$ para $n=100$. Por el teorema central del límite, la probabilidad de superarla tiende entonces a $2\bigl(1-\Phi(2)\bigr)\approx0{,}0455$ en lugar de tender a cero. La elección entre una tolerancia en las unidades originales y una tolerancia en errores estándar determina, por tanto, qué probabilidad se calcula.
:::

:::esempio{titolo="Suma, media y número de éxitos"}
Para $80$ componentes se calcula una probabilidad que se refiere al peso total o al número de componentes que superan un límite de peso. Las dos preguntas requieren modelos distintos.

- Si la magnitud observada es el peso y las mediciones son i.i.d. con desviación típica $\sigma$, la suma tiene error estándar $\sigma\sqrt{80}$.
- Si para cada componente se registra un indicador que vale $1$ cuando el componente supera el límite, el recuento sigue una distribución binomial siempre que los indicadores sean independientes y tengan una probabilidad común de éxito.
- Si el lote es finito y las unidades se eligen sin reemplazamiento, se aplica el modelo de población finita.

Por tanto, para identificar la fórmula aplicable hay que saber qué magnitud se mide en cada unidad y cómo se han seleccionado las unidades.
:::
