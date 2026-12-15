---
titolo: "Trigonometría y resolución de triángulos"
sommario: "Teoremas que relacionan los lados y los ángulos de un triángulo (triángulos rectángulos, área mediante el seno, teorema de la cuerda, teorema de los senos y teorema del coseno), resolución de triángulos en los cuatro casos, incluido el caso ambiguo, y aplicaciones a distancias, alturas, fuerzas y problemas con un ángulo variable."
---

## Elementos de un triángulo

:::definizione{#elementi-triangolo titolo="Lados y ángulos de un triángulo"}
En un triángulo $ABC$ se denotan por $\alpha$, $\beta$ y $\gamma$ las medidas de los ángulos en los vértices $A$, $B$ y $C$, y por $a$, $b$ y $c$ las longitudes de los lados **opuestos** a esos vértices. Así, el lado $a = BC$ es opuesto al ángulo $\alpha$, el lado $b = CA$ al ángulo $\beta$ y el lado $c = AB$ al ángulo $\gamma$. A su vez, cada ángulo está **comprendido** entre los dos lados que tienen un extremo en su vértice. Por ejemplo, $\alpha$ está comprendido entre $b$ y $c$.

::grafico{assi=0 curve="0+0.6*cos(t),0+0.6*sin(t),0,1.052;6+0.6*cos(t),0+0.6*sin(t),2.423,3.142;2+0.6*cos(t),3.5+0.6*sin(t),-2.09,-0.719" linee="0,0 6,0 2,3.5 0,0" etichette="0.986,0.572,α;4.933,0.401,β;2.189,2.376,γ;-0.412,-0.18,A;6.425,-0.149,B;1.876,3.933,C;4.366,1.91,a;0.622,1.882,b;3.11,-0.385,c" xmin=-1 xmax=7 ymin=-1 ymax=4.5 uguale=1 titolo="En un triángulo, el lado $a$ es opuesto al vértice $A$ y al ángulo $\alpha$, el lado $b$ a $\beta$ y el lado $c$ a $\gamma$"}

Los ángulos de un triángulo son positivos y suman $180^\circ$, es decir, $\pi$ radianes
$$
\alpha + \beta + \gamma = 180^\circ .
$$
Por tanto, dos ángulos determinan el tercero. Si $\alpha = 40^\circ$ y $\beta = 65^\circ$, entonces $\gamma = 180^\circ - 40^\circ - 65^\circ = 75^\circ$. En los problemas sobre triángulos, los ángulos suelen darse en grados. En las ecuaciones con un ángulo desconocido se usan radianes.
:::

:::teorema{#disuguaglianza-triangolare titolo="Desigualdad triangular y orden de los lados"}
En todo triángulo, cada lado es menor que la suma de los otros dos y mayor que el valor absoluto de su diferencia
$$
|b - c| < a < b + c .
$$
Además, a mayor lado se opone mayor ángulo y viceversa. En símbolos, $a > b$ si y solo si $\alpha > \beta$.

Ambas propiedades son teoremas de geometría euclídea estudiados en los dos primeros cursos. La primera permite saber si tres números positivos pueden ser las medidas de los lados de un triángulo. Los números $4$, $5$ y $7$ sí pueden serlo, porque $7 < 4 + 5$. Los números $2$, $3$ y $6$ no pueden serlo, porque $6 > 2 + 3$. La segunda permite saber cuál es el ángulo mayor antes de calcularlo. En el triángulo de lados $4$, $5$ y $7$, el ángulo mayor es el opuesto al lado $7$.
:::

:::definizione{#risolvere-triangolo titolo="Resolución de un triángulo"}
**Resolver un triángulo** significa calcular las medidas de todos sus lados y ángulos a partir de las conocidas. Según los criterios de congruencia de triángulos, bastan tres elementos que cumplan uno de esos criterios, entre ellos al menos un lado. Tres ángulos solo determinan la forma del triángulo, porque los triángulos semejantes tienen ángulos iguales y pueden tener lados de distinta longitud.

La trigonometría proporciona las fórmulas que relacionan los lados con las razones trigonométricas de los ángulos y permite así aplicar los criterios de congruencia mediante cálculos. Por ejemplo, el primer criterio afirma que dos lados y el ángulo comprendido determinan el triángulo. El teorema del coseno proporciona la fórmula para calcular el tercer lado.
:::

## Triángulos rectángulos

:::richiamo{titolo="Seno y coseno en la circunferencia goniométrica"}
Sea $P$ el punto de la circunferencia goniométrica tal que el radio $OP$ forma el ángulo $x$ con el semieje positivo de abscisas. En las siguientes relaciones, la de la tangente exige que el coseno sea distinto de cero.
$$
P = (\cos x, \sin x), \qquad \sin^2 x + \cos^2 x = 1, \qquad \tan x = \frac{\sin x}{\cos x} .
$$
:::

::::teorema{#primo-teorema-rettangoli titolo="Primer teorema sobre los triángulos rectángulos"}
Sea $ABC$ un triángulo rectángulo en $A$, de hipotenusa $a$ y catetos $b$ y $c$. Cada cateto es igual a la hipotenusa multiplicada por el seno del ángulo opuesto a ese cateto o por el coseno del ángulo agudo adyacente a él
$$
b = a\sin\beta = a\cos\gamma , \qquad c = a\sin\gamma = a\cos\beta .
$$
El teorema permite hallar los catetos cuando se conocen la hipotenusa y un ángulo agudo. Si $a = 10$ y $\beta = 30^\circ$, entonces $b = 10\sin 30^\circ = 5$ y $c = 10\cos 30^\circ = 5\sqrt{3}$. El teorema de Pitágoras confirma el resultado, porque $25 + 75 = 100$.

::grafico{assi=0 curve="2*cos(t),2*sin(t),0,1.5708;0+0.6*cos(t),0+0.6*sin(t),0,0.644" linee="4,0 0,0 4,3 4,0;3.65,0 3.65,0.35 4,0.35" segmenti="1.6,1.2,1.6,0" punti="1.6,1.2,pieno;1.6,0,pieno" etichette="1.081,0.36,β;4.36,-0.27,A;-0.421,-0.158,B;4.25,3.374,C;1.68,1.74,a;4.375,1.64,b;2.9,-0.333,c;1.45,1.5,P;1.6,-0.35,H;0.5,0.95,1" xmin=-1 xmax=5 ymin=-1 ymax=4 uguale=1 titolo="En el arco de la circunferencia goniométrica de centro $B$ y radio $1$, el punto $P$ tiene coordenadas $(\cos\beta, \sin\beta)$ y el triángulo $BHP$ es semejante al triángulo $BAC$"}

:::dimostrazione
La idea es comparar el triángulo con otro semejante cuya hipotenusa mida $1$. Se traza la circunferencia goniométrica con centro en el vértice $B$ y con el eje de abscisas sobre el cateto $BA$. La semirrecta $BC$ forma con el eje el ángulo $\beta$, por lo que corta la circunferencia en el punto $P = (\cos\beta, \sin\beta)$. Sea $H$ la proyección de $P$ sobre la recta del cateto $BA$. Entonces $BP = 1$, $PH = \sin\beta$ y $BH = \cos\beta$.

Los triángulos $BHP$ y $BAC$ son rectángulos en $H$ y en $A$, respectivamente, y tienen en común el ángulo $\beta$, por lo que son semejantes. En los triángulos semejantes, los lados correspondientes son proporcionales, de modo que
$$
\frac{CA}{BC} = \frac{PH}{BP} = \frac{\sin\beta}{1} , \qquad \frac{BA}{BC} = \frac{BH}{BP} = \frac{\cos\beta}{1} .
$$
Como $CA = b$, $BA = c$ y $BC = a$, se obtiene $b = a\sin\beta$ y $c = a\cos\beta$. Los ángulos agudos de un triángulo rectángulo son complementarios, es decir, $\gamma = 90^\circ - \beta$. Por las relaciones entre las razones trigonométricas de ángulos complementarios se cumple $\sin\gamma = \cos\beta$ y $\cos\gamma = \sin\beta$, de donde se deducen las otras dos igualdades.
:::
::::

::::teorema{#secondo-teorema-rettangoli titolo="Segundo teorema sobre los triángulos rectángulos"}
Sea $ABC$ un triángulo rectángulo en $A$. Un cateto es igual al otro multiplicado por la tangente del ángulo opuesto al primer cateto o por la cotangente del ángulo agudo adyacente al primero
$$
b = c\tan\beta = c\cot\gamma , \qquad c = b\tan\gamma = b\cot\beta .
$$
Este teorema relaciona los dos catetos sin recurrir a la hipotenusa. Si $c = 12$ y $\beta = 60^\circ$, entonces $b = 12\tan 60^\circ = 12\sqrt{3}$. La hipotenusa se obtiene con el primer teorema y vale $a = \dfrac{c}{\cos\beta} = \dfrac{12}{\dfrac{1}{2}} = 24$.

:::dimostrazione
La idea es dividir miembro a miembro las dos fórmulas del primer teorema. Como $b = a\sin\beta$ y $c = a\cos\beta$, con $c \neq 0$ y $\cos\beta \neq 0$ porque $\beta$ es agudo, se tiene
$$
\frac{b}{c} = \frac{a\sin\beta}{a\cos\beta} = \tan\beta .
$$
Por tanto, $b = c\tan\beta$. Como $\gamma = 90^\circ - \beta$, se cumple $\tan\beta = \cot\gamma$, de donde $b = c\cot\gamma$. Las fórmulas para $c$ se obtienen intercambiando los papeles de $b$ y $c$.
:::
::::

:::teorema{#risoluzione-rettangoli titolo="Resolución de triángulos rectángulos"}
Sea $ABC$ un triángulo rectángulo en $A$. Además del ángulo recto bastan dos elementos, de los que al menos uno debe ser un lado. Hay cuatro casos.

- **Hipotenusa y un ángulo agudo.** El otro ángulo es el complementario y los catetos se obtienen con el primer teorema.
- **Un cateto y un ángulo agudo.** El otro cateto se obtiene con el segundo teorema y la hipotenusa con el primero. Por ejemplo, $a = \dfrac{b}{\sin\beta}$.
- **Dos catetos.** La hipotenusa se obtiene con el teorema de Pitágoras y el ángulo con el segundo teorema. Se tiene $\tan\beta = \dfrac{b}{c}$, de donde $\beta = \arctan\dfrac{b}{c}$.
- **Hipotenusa y un cateto.** El otro cateto se obtiene con el teorema de Pitágoras y el ángulo con el primer teorema. Se tiene $\sin\beta = \dfrac{b}{a}$, de donde $\beta = \arcsin\dfrac{b}{a}$.

En los dos últimos casos, la medida del ángulo suele obtenerse con la calculadora. El ángulo $\beta$ es agudo, por lo que coincide con el que da $\arctan$ o $\arcsin$, cuyos valores están comprendidos entre $0^\circ$ y $90^\circ$ para los argumentos positivos considerados.
:::

:::esempio{titolo="Dos catetos o la hipotenusa y un cateto"}
Un triángulo rectángulo en $A$ tiene catetos $b = 5$ y $c = 12$. Por el teorema de Pitágoras, $a = \sqrt{25 + 144} = 13$. Por el segundo teorema, $\tan\beta = \dfrac{5}{12}$, de donde $\beta = \arctan\dfrac{5}{12} \approx 22{,}62^\circ$ y $\gamma = 90^\circ - \beta \approx 67{,}38^\circ$.

Otro triángulo rectángulo en $A$ tiene hipotenusa $a = 10$ y cateto $b = 6$. Por el teorema de Pitágoras, $c = \sqrt{100 - 36} = 8$. Por el primer teorema, $\sin\beta = \dfrac{6}{10} = \dfrac{3}{5}$, de donde $\beta = \arcsin\dfrac{3}{5} \approx 36{,}87^\circ$ y $\gamma \approx 53{,}13^\circ$.
:::

:::attenzione
Las fórmulas $\sin\beta = \dfrac{b}{a}$ y $\cos\beta = \dfrac{c}{a}$ solo se cumplen en triángulos *rectángulos* con hipotenusa $a$. En el triángulo de lados $a = 7$, $b = 5$ y $c = 8$, que no es rectángulo, el cociente $\dfrac{c}{a} = \dfrac{8}{7}$ es mayor que $1$ y no puede ser el coseno de un ángulo. En los triángulos en general se usan el teorema de los senos y el teorema del coseno.
:::

## Área de un triángulo

:::richiamo{titolo="Ángulos suplementarios"}
Para todo ángulo $x$ se cumple $\sin(\pi - x) = \sin x$ y $\cos(\pi - x) = -\cos x$.
:::

::::teorema{#area-triangolo titolo="Área a partir de dos lados y el ángulo comprendido"}
El área $S$ de un triángulo es igual a la mitad del producto de dos lados por el seno del ángulo comprendido
$$
S = \frac{1}{2}\,ab\sin\gamma = \frac{1}{2}\,bc\sin\alpha = \frac{1}{2}\,ac\sin\beta .
$$
La fórmula permite hallar el área sin calcular ninguna altura. Si $a = 8$, $b = 5$ y $\gamma = 30^\circ$, entonces $S = \dfrac{1}{2} \cdot 8 \cdot 5 \cdot \dfrac{1}{2} = 10$. Si, en cambio, $a = 6$, $b = 4$ y $\gamma = 120^\circ$, entonces $S = \dfrac{1}{2} \cdot 6 \cdot 4 \cdot \dfrac{\sqrt{3}}{2} = 6\sqrt{3}$.

::grafico{assi=0 curve="0+0.6*cos(t),0+0.6*sin(t),0,1.052" linee="2,3.5 6,0 0,0 2,3.5;2.3,0 2.3,0.3 2,0.3" segmenti="2,3.5,2,0" etichette="0.986,0.572,γ;1.876,3.933,A;6.425,-0.149,B;-0.412,-0.18,C;3.11,-0.385,a;0.622,1.882,b;4.366,1.91,c;2.3,1.4,h;2,-0.45,H" xmin=-1 xmax=7 ymin=-1 ymax=4.5 uguale=1 titolo="En la figura, con $\gamma$ agudo, el pie $H$ de la altura cae sobre el lado $a$ y se cumple $h = b\sin\gamma$"}

::grafico{assi=0 curve="0+0.7*cos(t),0+0.7*sin(t),0,2.159;0+1.2*cos(t),0+1.2*sin(t),2.159,3.142" linee="-3,4.5 7.5,0 0,0 -3,4.5;-2.6,0 -2.6,0.4 -3,0.4" segmenti="-3,4.5,-3,0;-3,0,0,0" etichette="0.52,0.97,γ;-3.35,4.85,A;7.9,-0.15,B;0.1,-0.45,C;3.75,-0.4,a;-2,2,b;2.43,2.66,c;-3.4,2.25,h;-3,-0.45,H;-2.3,0.45,π − γ" xmin=-5 xmax=8.5 ymin=-1.2 ymax=5.5 uguale=1 titolo="Si $\gamma$ es obtuso, el pie $H$ cae en la prolongación de $a$ y se cumple $h = b\sin(\pi - \gamma) = b\sin\gamma$"}

:::dimostrazione
La idea es expresar la altura correspondiente al lado $a$ mediante el primer teorema sobre los triángulos rectángulos. Sea $h = AH$ la altura trazada desde $A$ hasta la recta $BC$, de modo que $S = \dfrac{1}{2}\,a\,h$.

- Si $\gamma$ es agudo, el triángulo $AHC$ es rectángulo en $H$, tiene hipotenusa $AC = b$ y su ángulo en $C$ es $\gamma$. Por el primer teorema, $h = b\sin\gamma$.
- Si $\gamma$ es obtuso, $H$ cae en la prolongación del lado $BC$ más allá de $C$. El triángulo $AHC$ es rectángulo en $H$ y su ángulo en $C$ es el suplementario $\pi - \gamma$. Por el primer teorema, $h = b\sin(\pi - \gamma)$, y como $\sin(\pi - \gamma) = \sin\gamma$, se obtiene de nuevo $h = b\sin\gamma$.
- Si $\gamma$ es recto, $H = C$ y $h = b = b\sin 90^\circ$.

En todos los casos, $S = \dfrac{1}{2}\,a\,b\sin\gamma$. Las otras dos fórmulas se obtienen del mismo modo con las alturas correspondientes a $b$ y a $c$.
:::
::::

:::esempio{titolo="Paralelogramo y hexágono regular"}
Una diagonal divide un paralelogramo en dos triángulos congruentes. Cada uno tiene dos lados iguales a los del paralelogramo y el ángulo comprendido es igual a uno de los ángulos del paralelogramo. Por tanto, el área del paralelogramo de lados $p$ y $q$ con ángulo $\theta$ es el doble del área de uno de los triángulos
$$
S = 2 \cdot \frac{1}{2}\,pq\sin\theta = pq\sin\theta .
$$
Con $p = 7$, $q = 4$ y $\theta = 45^\circ$ se obtiene $S = 28 \cdot \dfrac{\sqrt{2}}{2} = 14\sqrt{2}$.

Al unir el centro de un hexágono regular de lado $\ell$ con sus vértices, se divide en seis triángulos con dos lados de longitud $\ell$ y ángulo comprendido $60^\circ$. Por tanto, su área es $6 \cdot \dfrac{1}{2}\,\ell^2 \sin 60^\circ = \dfrac{3\sqrt{3}}{2}\,\ell^2$. Para $\ell = 2$ vale $6\sqrt{3}$.
:::

## Teorema de la cuerda

:::richiamo{titolo="Ángulos inscritos"}
Los ángulos inscritos que abarcan el mismo arco son iguales. Un ángulo inscrito que abarca una semicircunferencia es recto. En un cuadrilátero inscrito en una circunferencia, los ángulos opuestos son suplementarios.
:::

::::teorema{#teorema-corda titolo="Teorema de la cuerda"}
En una circunferencia de radio $r$, la longitud de una cuerda $AB$ es igual al diámetro multiplicado por el seno de cualquier ángulo inscrito que abarque esa cuerda
$$
AB = 2r\sin\alpha .
$$
Los ángulos inscritos que abarcan $AB$ tienen el vértice en uno de los dos arcos de extremos $A$ y $B$. Los que tienen el vértice en un arco son todos iguales a $\alpha$ y los que tienen el vértice en el otro arco son iguales a $180^\circ - \alpha$. Los dos valores tienen el mismo seno. Por ejemplo, en una circunferencia de radio $5$, una cuerda que se ve desde un punto de la circunferencia bajo un ángulo de $30^\circ$ mide $AB = 10\sin 30^\circ = 5$, mientras que una cuerda que se ve bajo un ángulo de $120^\circ$ mide $10\sin 120^\circ = 5\sqrt{3}$.

::grafico{assi=0 curve="3*cos(t),3*sin(t),0,6.29;-2.598+0.6*cos(t),1.5+0.6*sin(t),-1.571,-0.524;0.776+0.6*cos(t),2.898+0.6*sin(t),-2.225,-1.178" linee="-2.598,-1.5 2.598,-1.5 -2.598,1.5 -2.598,-1.5;-2.298,-1.5 -2.298,-1.2 -2.598,-1.2" segmenti="0.776,2.898,-2.598,-1.5;0.776,2.898,2.598,-1.5" punti="0,0,pieno" etichette="-2.988,-1.725,A;2.988,-1.725,B;-2.988,1.725,A′;0.893,3.332,P;-2.028,0.513,α;0.628,1.768,α;0.25,0.35,O;-1.35,1.1,2r" xmin=-4 xmax=4 ymin=-4 ymax=4 uguale=1 titolo="La cuerda $AB$ y el diámetro $BA'$. Los ángulos en $P$ y en $A'$ abarcan el arco $AB$ y son iguales. El triángulo $ABA'$ es rectángulo en $A$"}

:::dimostrazione
La idea es sustituir el ángulo $\alpha$ por otro igual que forme parte de un triángulo rectángulo. Sea $P$ el vértice del ángulo $\alpha$ y sea $A'$ el punto diametralmente opuesto a $B$, de modo que $BA' = 2r$.

- Si $\alpha$ es agudo, $A'$ está en el mismo arco que $P$. En efecto, el ángulo $AA'B$ es agudo porque es uno de los ángulos agudos del triángulo $ABA'$, rectángulo en $A$, mientras que los ángulos inscritos con vértice en el otro arco son suplementarios del primero y, por tanto, obtusos. Los ángulos en $P$ y en $A'$ abarcan el mismo arco, por lo que el ángulo en $A'$ mide $\alpha$. El triángulo $ABA'$ es rectángulo en $A$ porque el ángulo en $A$ abarca la semicircunferencia $BA'$. Por el primer teorema sobre los triángulos rectángulos, el cateto $AB$ es igual a la hipotenusa $BA'$ multiplicada por el seno del ángulo opuesto, es decir, $AB = 2r\sin\alpha$.
- Si $\alpha$ es obtuso, $P$ y $A'$ están en arcos distintos y $APBA'$ es un cuadrilátero inscrito. Los ángulos en $P$ y en $A'$ son opuestos, por lo que el ángulo en $A'$ mide $\pi - \alpha$. Como en el caso anterior, $AB = 2r\sin(\pi - \alpha) = 2r\sin\alpha$.
- Si $\alpha$ es recto, la cuerda $AB$ es un diámetro y $AB = 2r = 2r\sin 90^\circ$.
:::
::::

:::osservazione{#angolo-al-centro titolo="Cuerda y ángulo central"}
El ángulo central que abarca el arco $AB$ es el doble del ángulo inscrito que abarca ese mismo arco. Si el ángulo central es $\theta$, con $0 < \theta < \pi$, la cuerda mide, por tanto, $AB = 2r\sin\dfrac{\theta}{2}$. Se llega a la misma fórmula trazando la altura del triángulo isósceles $AOB$ que divide por la mitad tanto el ángulo $\theta$ como la cuerda. En una circunferencia de radio $4$, la cuerda que corresponde a un ángulo central de $90^\circ$ mide $8\sin 45^\circ = 4\sqrt{2}$, que es la longitud del lado del cuadrado inscrito.
:::

## Teorema de los senos

::::teorema{#teorema-seni titolo="Teorema de los senos"}
En todo triángulo, los lados son proporcionales a los senos de los ángulos opuestos y la razón constante es el diámetro $2R$ de la circunferencia circunscrita
$$
\frac{a}{\sin\alpha} = \frac{b}{\sin\beta} = \frac{c}{\sin\gamma} = 2R .
$$
El teorema se usa cuando se conocen un lado y su ángulo opuesto, o bien dos ángulos y un lado. Si $a = 10$, $\alpha = 45^\circ$ y $\beta = 60^\circ$, entonces
$$
b = \frac{a\sin\beta}{\sin\alpha} = \frac{10 \cdot \dfrac{\sqrt{3}}{2}}{\dfrac{\sqrt{2}}{2}} = \frac{10\sqrt{3}}{\sqrt{2}} = 5\sqrt{6} , \qquad 2R = \frac{10}{\dfrac{\sqrt{2}}{2}} = 10\sqrt{2} ,
$$
por lo que el radio de la circunferencia circunscrita es $R = 5\sqrt{2}$.

:::dimostrazione
La idea es interpretar cada lado como una cuerda de la circunferencia circunscrita. Sea $R$ el radio de la circunferencia que pasa por $A$, $B$ y $C$. El lado $a = BC$ es una cuerda de esta circunferencia y el ángulo $\alpha$ tiene su vértice $A$ en la circunferencia y abarca la cuerda $BC$. Por el teorema de la cuerda, $a = 2R\sin\alpha$. Como $0 < \alpha < \pi$, se cumple $\sin\alpha > 0$, por lo que se puede dividir y se obtiene $\dfrac{a}{\sin\alpha} = 2R$. El mismo razonamiento aplicado a las cuerdas $CA$ y $AB$ da $\dfrac{b}{\sin\beta} = 2R$ y $\dfrac{c}{\sin\gamma} = 2R$.
:::
::::

:::esempio{titolo="Un lado y dos ángulos"}
En el triángulo con $a = 10$, $\alpha = 45^\circ$ y $\beta = 60^\circ$, el tercer ángulo es $\gamma = 180^\circ - 45^\circ - 60^\circ = 75^\circ$. El valor $\sin 75^\circ = \dfrac{\sqrt{6} + \sqrt{2}}{4}$ se obtiene con la fórmula de la suma de ángulos, como se ve en el tema de las fórmulas trigonométricas. Por el teorema de los senos
$$
c = \frac{a\sin\gamma}{\sin\alpha} = 10 \cdot \frac{\sqrt{6} + \sqrt{2}}{4} \cdot \frac{2}{\sqrt{2}} = 5\left( \sqrt{3} + 1 \right) \approx 13{,}66 .
$$
El lado mayor es $c$, opuesto al ángulo mayor $\gamma$, tal como se deduce del orden de los lados.
:::

:::teorema{#raggio-circoscritto titolo="Radio de la circunferencia circunscrita"}
El radio $R$ de la circunferencia circunscrita a un triángulo de área $S$ es
$$
R = \frac{a}{2\sin\alpha} = \frac{abc}{4S} .
$$
La primera fórmula es el teorema de los senos. Para la segunda se sustituye $\sin\gamma = \dfrac{c}{2R}$ en la fórmula del área y se obtiene $S = \dfrac{1}{2}\,ab \cdot \dfrac{c}{2R} = \dfrac{abc}{4R}$. De esta igualdad se despeja $R$. Para el triángulo rectángulo de lados $6$, $8$ y $10$, el área es $24$, de modo que $R = \dfrac{6 \cdot 8 \cdot 10}{4 \cdot 24} = 5$. El resultado es la mitad de la hipotenusa, porque la hipotenusa de un triángulo rectángulo es un diámetro de la circunferencia circunscrita.
:::

## Teorema del coseno

:::richiamo{titolo="Distancia entre dos puntos"}
La distancia entre los puntos $P(x_1, y_1)$ y $Q(x_2, y_2)$ del plano cartesiano es
$$
PQ = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2} .
$$
:::

::::teorema{#teorema-coseno titolo="Teorema del coseno"}
En todo triángulo, el cuadrado de un lado es igual a la suma de los cuadrados de los otros dos lados menos el doble del producto de esos lados por el coseno del ángulo comprendido
$$
a^2 = b^2 + c^2 - 2bc\cos\alpha , \qquad b^2 = a^2 + c^2 - 2ac\cos\beta , \qquad c^2 = a^2 + b^2 - 2ab\cos\gamma .
$$
Este teorema también se conoce como **teorema de Carnot**. Se usa para hallar el tercer lado cuando se conocen dos lados y el ángulo comprendido, y para hallar un ángulo cuando se conocen los tres lados. Si $b = 5$, $c = 8$ y $\alpha = 60^\circ$, entonces
$$
a^2 = 25 + 64 - 2 \cdot 5 \cdot 8 \cdot \frac{1}{2} = 49 ,
$$
por lo que $a = 7$.

::grafico{curve="0+0.6*cos(t),0+0.6*sin(t),0,1.047" linee="0,0 6,0 2,3.464 0,0" segmenti="2,3.464,2,0" punti="0,0,pieno,A;6,0,pieno,B;2,3.464,pieno,C" etichette="0.987,0.57,α;4.367,1.891,a;0.622,1.863,b;4.6,0.3,c" xmin=-1 xmax=7 ymin=-1 ymax=5 uguale=1 titolo="Con $A$ en el origen y $B$ en el eje $x$, el vértice $C$ tiene coordenadas $(b\cos\alpha, b\sin\alpha)$"}

:::dimostrazione
La idea es situar el triángulo en el plano cartesiano y calcular el lado $a$ como distancia entre dos vértices. Se elige un sistema de referencia con $A$ en el origen y $B$ en el semieje positivo de abscisas, de modo que $A = (0, 0)$ y $B = (c, 0)$. El lado $AC$ mide $b$ y forma el ángulo $\alpha$ con el semieje positivo de abscisas. Por la definición de seno y coseno, el vértice $C$ tiene coordenadas $(b\cos\alpha, b\sin\alpha)$, incluso cuando $\alpha$ es obtuso. Por la fórmula de la distancia
$$
\begin{aligned}
a^2 = BC^2 &= (b\cos\alpha - c)^2 + (b\sin\alpha)^2 \\[6pt]
&= b^2\cos^2\alpha - 2bc\cos\alpha + c^2 + b^2\sin^2\alpha \\[6pt]
&= b^2\left( \cos^2\alpha + \sin^2\alpha \right) + c^2 - 2bc\cos\alpha \\[6pt]
&= b^2 + c^2 - 2bc\cos\alpha ,
\end{aligned}
$$
donde en el último paso se ha usado la identidad fundamental $\cos^2\alpha + \sin^2\alpha = 1$. Las otras dos fórmulas se obtienen situando en el origen el vértice $B$ o el vértice $C$.
:::
::::

:::teorema{#coseno-di-un-angolo titolo="Ángulo de un triángulo dados los tres lados"}
Al despejar el coseno en la fórmula del teorema del coseno se obtiene
$$
\cos\alpha = \frac{b^2 + c^2 - a^2}{2bc} ,
$$
y fórmulas análogas para $\beta$ y $\gamma$. Como $0 < \alpha < \pi$, el valor de $\cos\alpha$ determina un único ángulo, $\alpha = \arccos\dfrac{b^2 + c^2 - a^2}{2bc}$. Además, el signo del numerador indica de qué tipo es el ángulo

- $\alpha$ es agudo si y solo si $a^2 < b^2 + c^2$.
- $\alpha$ es recto si y solo si $a^2 = b^2 + c^2$.
- $\alpha$ es obtuso si y solo si $a^2 > b^2 + c^2$.

Con $\alpha = 90^\circ$ se tiene $\cos\alpha = 0$ y el teorema del coseno se convierte en el teorema de Pitágoras. Por este motivo, el teorema del coseno se considera una generalización del teorema de Pitágoras. En el triángulo de lados $4$, $5$ y $7$, el lado mayor cumple $49 > 16 + 25$, de modo que el ángulo opuesto es obtuso y mide $\arccos\left( -\dfrac{1}{5} \right) \approx 101{,}54^\circ$.
:::

:::attenzione
Un ángulo obtuso y su suplementario tienen el mismo seno, de modo que el teorema de los senos por sí solo no permite distinguir un ángulo agudo de uno obtuso. En el triángulo de lados $a = 3$, $b = 5$ y $c = 7$, el coseno da $\cos\gamma = \dfrac{9 + 25 - 49}{30} = -\dfrac{1}{2}$, por lo que $\gamma = 120^\circ$. Con el teorema de los senos se obtiene $\sin\gamma = \dfrac{\sqrt{3}}{2}$ y la calculadora devuelve $\arcsin\dfrac{\sqrt{3}}{2} = 60^\circ$, que no es el ángulo buscado. Por eso se calcula el ángulo opuesto al lado mayor con el teorema del coseno.
:::

## Resolución de triángulos cualesquiera

:::teorema{#quattro-casi titolo="Los cuatro casos de resolución"}
Para resolver un triángulo cualquiera se parte de tres elementos conocidos, de los que al menos uno debe ser un lado. Hay cuatro casos y para cada uno hay un teorema adecuado.

- **Un lado y dos ángulos.** El tercer ángulo se obtiene restando de $180^\circ$ la suma de los otros dos. Los demás lados se calculan con el teorema de los senos.
- **Dos lados y el ángulo comprendido.** El tercer lado se obtiene con el teorema del coseno. Después se calcula con el mismo teorema el mayor de los dos ángulos desconocidos y el tercer ángulo se halla por diferencia.
- **Tres lados.** Existe un triángulo si y solo si se cumple la desigualdad triangular. Dos ángulos se obtienen con el teorema del coseno y el tercero por diferencia.
- **Dos lados y el ángulo opuesto a uno de ellos.** El teorema de los senos da el seno de un segundo ángulo y puede haber cero, uno o dos triángulos. Es el **caso ambiguo**.

En los tres primeros casos, el triángulo, si existe, es único, de acuerdo con los criterios de congruencia.
:::

:::esempio{titolo="Dos lados y el ángulo comprendido"}
Resolvamos el triángulo con $b = 5$, $c = 8$ y $\alpha = 60^\circ$. Por el teorema del coseno, $a = 7$. El lado mayor es $c$, por lo que primero se calcula $\gamma$.
$$
\cos\gamma = \frac{a^2 + b^2 - c^2}{2ab} = \frac{49 + 25 - 64}{70} = \frac{1}{7} , \qquad \gamma = \arccos\frac{1}{7} \approx 81{,}79^\circ .
$$
El tercer ángulo es $\beta = 180^\circ - 60^\circ - \gamma \approx 38{,}21^\circ$. Como comprobación, $\cos\beta = \dfrac{a^2 + c^2 - b^2}{2ac} = \dfrac{88}{112} = \dfrac{11}{14}$ y $\arccos\dfrac{11}{14} \approx 38{,}21^\circ$.
:::

:::esempio{titolo="Tres lados"}
Resolvamos el triángulo con $a = 3$, $b = 5$ y $c = 7$. Se cumple la desigualdad triangular porque $7 < 3 + 5$. El ángulo opuesto al lado mayor es $\gamma = 120^\circ$, como se ha calculado con el teorema del coseno. Para el ángulo $\alpha$ se tiene
$$
\cos\alpha = \frac{b^2 + c^2 - a^2}{2bc} = \frac{25 + 49 - 9}{70} = \frac{13}{14} , \qquad \alpha \approx 21{,}79^\circ ,
$$
y, por tanto, $\beta = 180^\circ - 120^\circ - \alpha \approx 38{,}21^\circ$.
:::

::::teorema{#caso-ambiguo titolo="Caso ambiguo"}
Supongamos que se conocen los lados $a$ y $b$ y el ángulo $\alpha$, opuesto al lado $a$. Sea $h = b\sin\alpha$ la distancia del vértice $C$ a la recta que contiene el lado $c$.

- Si $\alpha$ es agudo, se distinguen cuatro casos.
  - Para $a < h$ no existe ningún triángulo.
  - Para $a = h$ existe un único triángulo, rectángulo en $B$.
  - Para $h < a < b$ existen dos triángulos.
  - Para $a \geq b$ existe un único triángulo.
- Si $\alpha$ es recto u obtuso, existe un triángulo si y solo si $a > b$, y en ese caso es único.

El teorema de los senos da $\sin\beta = \dfrac{b\sin\alpha}{a} = \dfrac{h}{a}$. Cuando hay dos triángulos, los valores de $\beta$ son el ángulo agudo $\beta_1 = \arcsin\dfrac{h}{a}$ y su suplementario $\beta_2 = 180^\circ - \beta_1$.

::grafico{assi=0 curve="3.464+2.5*cos(t),2+2.5*sin(t),-2.564,-0.577;0+0.8*cos(t),0+0.8*sin(t),0,0.524" linee="0,0 3.464,2 1.964,0;3.464,2 4.964,0;0,0 5.6,0" segmenti="3.464,2,3.464,0" punti="1.964,0,pieno;4.964,0,pieno" etichette="1.391,0.373,α;-0.3,-0.3,A;3.464,2.35,C;1.964,-0.4,B₁;4.964,-0.4,B₂;1.432,1.3,b;3.714,1,h;2.364,1.1,a;4.564,1.1,a" xmin=-1 xmax=6 ymin=-1 ymax=3 uguale=1 titolo="Con $\alpha = 30^\circ$, $b = 8$ y $a = 5$, el arco de centro $C$ y radio $a$ corta la semirrecta de origen $A$ en dos puntos, porque $h = 4 < a < b$"}

:::dimostrazione
La idea es construir el triángulo con regla y compás. Se dibuja el ángulo $\alpha$ de vértice $A$ y se sitúa en uno de sus lados el punto $C$ con $AC = b$. El vértice $B$ está en el otro lado del ángulo, que es una semirrecta de origen $A$, y dista $a$ de $C$. Por tanto, $B$ es un punto de intersección de la circunferencia de centro $C$ y radio $a$ con esa semirrecta. Por el primer teorema sobre los triángulos rectángulos, la recta que contiene la semirrecta dista $h = b\sin\alpha$ de $C$.

Supongamos que $\alpha$ es agudo. Para $a < h$, la circunferencia no tiene ningún punto en común con la recta. Para $a = h$, la circunferencia es tangente a la recta en el pie $H$ de la perpendicular, que pertenece a la semirrecta porque $\alpha$ es agudo. Para $a > h$, la circunferencia corta la recta en dos puntos simétricos respecto a $H$. Ambos pertenecen a la semirrecta y cumplen $B \neq A$ si y solo si el radio $a$ es menor que $CA = b$. Para $a \geq b$, uno de los dos puntos queda en la prolongación de la semirrecta más allá de $A$ o coincide con $A$, de modo que solo queda un triángulo.

Supongamos que $\alpha$ es recto u obtuso. Entonces el ángulo en $B$ es agudo y menor que $\alpha$, por lo que, según el orden de los lados, es necesario que $a > b$. Si $a > b$, la circunferencia corta la recta en dos puntos, uno a cada lado de $A$, y solo uno de ellos pertenece a la semirrecta.
:::
::::

:::esempio{titolo="Un caso con dos triángulos"}
Sean $\alpha = 30^\circ$, $b = 8$ y $a = 5$. La distancia es $h = 8\sin 30^\circ = 4$ y se cumple $4 < 5 < 8$, de modo que hay dos triángulos. El teorema de los senos da
$$
\sin\beta = \frac{8 \cdot \dfrac{1}{2}}{5} = \frac{4}{5} , \qquad \beta_1 = \arcsin\frac{4}{5} \approx 53{,}13^\circ , \qquad \beta_2 \approx 126{,}87^\circ .
$$
El tercer lado se halla con el teorema del coseno, que da una ecuación de segundo grado en $c$
$$
25 = 64 + c^2 - 2 \cdot 8 \cdot c \cdot \frac{\sqrt{3}}{2} \quad \Longrightarrow \quad c^2 - 8\sqrt{3}\,c + 39 = 0 \quad \Longrightarrow \quad c = 4\sqrt{3} \pm 3 .
$$
Las dos soluciones son positivas y corresponden a los dos triángulos. El triángulo $AB_2C$, con $c = 4\sqrt{3} + 3 \approx 9{,}93$, tiene el ángulo agudo $\beta_1$. El triángulo $AB_1C$, con $c = 4\sqrt{3} - 3 \approx 3{,}93$, tiene el ángulo obtuso $\beta_2$.
:::

## Distancias y alturas

:::definizione{#angolo-elevazione titolo="Ángulo de elevación y ángulo de depresión"}
Un observador mira un punto $T$. El **ángulo de elevación** es el que forma la visual dirigida a $T$ con el plano horizontal cuando $T$ se encuentra por encima del observador. Cuando $T$ está por debajo, ese ángulo se llama **ángulo de depresión**. Estos ángulos se miden con un teodolito y permiten calcular alturas y distancias que no se miden directamente.

Si la base de un árbol dista $30\,\mathrm{m}$ del observador en un terreno horizontal y la copa se ve con un ángulo de elevación de $40^\circ$, la altura del árbol por encima del nivel de los ojos es el cateto opuesto al ángulo. Por tanto, por el segundo teorema sobre los triángulos rectángulos, se tiene $h = 30\tan 40^\circ \approx 25{,}17\,\mathrm{m}$.
:::

:::esempio{#altezza-torre titolo="Altura de una torre de base inaccesible"}
No se puede llegar a la base $O$ de una torre. Desde un punto $A$ se ve la cima $T$ con un ángulo de elevación de $30^\circ$. Al avanzar $20\,\mathrm{m}$ por la recta $AO$ hacia la torre se llega al punto $B$, desde el que el ángulo de elevación es $60^\circ$. El terreno es horizontal y se supone que las mediciones se hacen a ras del suelo.

::grafico{assi=0 curve="0+1*cos(t),0+1*sin(t),0,0.524;4+0.6*cos(t),0+0.6*sin(t),0,1.047" linee="0,0 6,0 6,3.464;0,0 6,3.464;4,0 6,3.464;5.7,0 5.7,0.3 6,0.3" etichette="1.642,0.44,30°;4.987,0.57,60°;-0.3,-0.35,A;4,-0.4,B;6.3,-0.35,O;6.3,3.6,T;2,-0.45,20 m;5,-0.45,d;6.35,1.7,h" xmin=-1 xmax=7.5 ymin=-1 ymax=4.2 uguale=1 titolo="Ángulos de elevación de la cima $T$ de la torre medidos desde $A$ y desde $B$, con $AB = 20\,\mathrm{m}$"}

Sean $h = OT$ la altura y $d = BO$ la distancia a la base desde el punto más cercano. Por el segundo teorema sobre los triángulos rectángulos, en los triángulos $BOT$ y $AOT$, rectángulos en $O$, se tiene
$$
h = d\tan 60^\circ = \sqrt{3}\,d , \qquad h = (d + 20)\tan 30^\circ = \frac{d + 20}{\sqrt{3}} .
$$
Las dos expresiones dan la misma altura, por lo que $\sqrt{3}\,d = \dfrac{d + 20}{\sqrt{3}}$, es decir, $3d = d + 20$. De ahí se deduce que $d = 10\,\mathrm{m}$ y $h = 10\sqrt{3}\,\mathrm{m} \approx 17{,}32\,\mathrm{m}$.

Se obtiene el mismo resultado con el teorema de los senos en el triángulo $ABT$. El ángulo en $B$ mide $180^\circ - 60^\circ = 120^\circ$, por lo que el ángulo en $T$ mide $180^\circ - 30^\circ - 120^\circ = 30^\circ$ y el triángulo es isósceles con $BT = AB = 20\,\mathrm{m}$. Entonces $h = BT\sin 60^\circ = 10\sqrt{3}\,\mathrm{m}$.
:::

:::esempio{#distanza-inaccessibile titolo="Distancia a un punto de la otra orilla de un río"}
Desde una orilla de un río se quiere calcular la distancia a un punto $P$ de la orilla opuesta. En la primera orilla se fija una base $AB = 100\,\mathrm{m}$ y se miden los ángulos $\widehat{PAB} = 75^\circ$ y $\widehat{PBA} = 45^\circ$.

::grafico{assi=0 curve="0+0.6*cos(t),0+0.6*sin(t),0,1.309;5+0.6*cos(t),0+0.6*sin(t),2.356,3.142;1.057+0.6*cos(t),3.943+0.6*sin(t),-1.833,-0.785" linee="0,0 5,0 1.057,3.943 0,0" segmenti="-1,1.6,6,1.6;-1,2.8,6,2.8" etichette="0.904,0.694,75°;3.947,0.436,45°;1.352,2.842,60°;-0.377,-0.246,A;5.412,-0.182,B;0.902,4.366,P;2.637,-0.376,100 m;5.2,2.2,río" xmin=-1 xmax=6.5 ymin=-1 ymax=5 uguale=1 titolo="Desde la base $AB$ se miden los ángulos en dirección al punto $P$ de la otra orilla. El tercer ángulo mide $180^\circ - 75^\circ - 45^\circ = 60^\circ$"}

El ángulo en $P$ mide $180^\circ - 75^\circ - 45^\circ = 60^\circ$. El problema corresponde al primer caso de resolución, con un lado y dos ángulos, por lo que se aplica el teorema de los senos
$$
AP = \frac{AB\sin 45^\circ}{\sin 60^\circ} = 100 \cdot \frac{\sqrt{2}}{2} \cdot \frac{2}{\sqrt{3}} = \frac{100\sqrt{6}}{3} \approx 81{,}65\,\mathrm{m} .
$$
La distancia de $P$ a la recta $AB$ es la longitud del cateto opuesto al ángulo de $75^\circ$ en el triángulo rectángulo de hipotenusa $AP$ y vale $AP\sin 75^\circ \approx 78{,}87\,\mathrm{m}$.
:::

## Fuerzas y plano inclinado

:::definizione{#componenti-forza titolo="Componentes de una fuerza"}
Una fuerza $\vec F$ de módulo $F$ que forma el ángulo $\theta$ con el eje $x$ es la suma de dos fuerzas dirigidas según los ejes, llamadas **componentes**. Las componentes corresponden a los catetos del triángulo rectángulo cuya hipotenusa representa la fuerza. Por tanto, por el primer teorema sobre los triángulos rectángulos,
$$
F_x = F\cos\theta , \qquad F_y = F\sin\theta .
$$
Se arrastra una caja con una cuerda que ejerce una fuerza de $50\,\mathrm{N}$ inclinada $30^\circ$ sobre la horizontal. La componente horizontal, que desplaza la caja, es $F_x = 50\cos 30^\circ = 25\sqrt{3}\,\mathrm{N} \approx 43{,}3\,\mathrm{N}$. La componente vertical, que contribuye a levantarla, es $F_y = 50\sin 30^\circ = 25\,\mathrm{N}$.
:::

:::esempio{#piano-inclinato titolo="Cuerpo sobre un plano inclinado"}
Un cuerpo de masa $m = 10\,\mathrm{kg}$ se apoya en un plano inclinado $\alpha = 30^\circ$, sin rozamiento. El peso tiene módulo $P = mg = 10 \cdot 9{,}8 = 98\,\mathrm{N}$ y está dirigido hacia abajo. Se descompone el peso en una componente paralela al plano y otra perpendicular a él. El ángulo entre el peso y la componente perpendicular es igual a $\alpha$ porque los dos ángulos tienen sus lados respectivamente perpendiculares. Así, por el primer teorema sobre los triángulos rectángulos,
$$
P_\parallel = P\sin\alpha = 98 \cdot \frac{1}{2} = 49\,\mathrm{N} , \qquad P_\perp = P\cos\alpha = 98 \cdot \frac{\sqrt{3}}{2} = 49\sqrt{3}\,\mathrm{N} \approx 84{,}9\,\mathrm{N} .
$$

::grafico{assi=0 curve="0+1*cos(t),0+1*sin(t),0,0.524;3.325+0.7*cos(t),2.324+0.7*sin(t),-1.571,-1.047" poligoni="0,0 6,0 6,3.464;3.197,1.846 3.803,2.196 3.453,2.802 2.847,2.452" segmenti="2.459,1.824,3.325,0.324;4.191,0.824,3.325,0.324" vettori="3.325,2.324,3.325,0.324,P;3.325,2.324,2.459,1.824,P∥;3.325,2.324,4.191,0.824,P⊥" etichette="1.545,0.414,α;3.615,1.242,α" xmin=-0.5 xmax=6.5 ymin=-0.5 ymax=4 uguale=1 titolo="En un plano de inclinación $\alpha$, el peso $\vec P$ se descompone en la componente $P_\parallel = P\sin\alpha$ paralela al plano y la componente $P_\perp = P\cos\alpha$ perpendicular a él"}

La reacción del plano equilibra la componente perpendicular. Por tanto, para mantener el cuerpo en reposo se necesita una fuerza paralela al plano, dirigida hacia arriba, de $49\,\mathrm{N}$.
:::

:::teorema{#risultante-due-forze titolo="Resultante de dos fuerzas"}
Sean $\vec F_1$ y $\vec F_2$ dos fuerzas aplicadas en el mismo punto, de módulos $F_1$ y $F_2$, que forman el ángulo $\theta$. El cuadrado del módulo de la resultante $\vec R = \vec F_1 + \vec F_2$ es
$$
R^2 = F_1^2 + F_2^2 + 2F_1F_2\cos\theta .
$$
Por la regla del paralelogramo, $\vec R$ es la diagonal del paralelogramo construido sobre las dos fuerzas. Esta diagonal divide el paralelogramo en dos triángulos de lados $F_1$, $F_2$ y $R$, en los que el ángulo opuesto a $R$ es $\pi - \theta$. Por el teorema del coseno, $R^2 = F_1^2 + F_2^2 - 2F_1F_2\cos(\pi - \theta)$, y como $\cos(\pi - \theta) = -\cos\theta$, se obtiene la fórmula.

::grafico{assi=0 curve="0+0.7*cos(t),0+0.7*sin(t),0,1.047;3+0.5*cos(t),0+0.5*sin(t),1.047,3.142" segmenti="3,0,5.5,4.33;2.5,4.33,5.5,4.33" vettori="0,0,3,0,F₁;0,0,2.5,4.33,F₂;0,0,5.5,4.33,R" etichette="1.031,0.595,θ;2.35,1.126,π − θ" xmin=-0.5 xmax=6.5 ymin=-1 ymax=5 uguale=1 titolo="La resultante $\vec R$ es la diagonal del paralelogramo construido sobre $\vec F_1$ y $\vec F_2$. En el triángulo de lados $F_1$, $F_2$ y $R$, el ángulo opuesto a $R$ es $\pi - \theta$"}

Con $F_1 = 3\,\mathrm{N}$, $F_2 = 5\,\mathrm{N}$ y $\theta = 60^\circ$ se tiene $R^2 = 9 + 25 + 15 = 49$, por lo que $R = 7\,\mathrm{N}$. El ángulo $\varphi$ entre $\vec R$ y $\vec F_1$ se obtiene aplicando el teorema de los senos al mismo triángulo. Se obtiene $\sin\varphi = \dfrac{F_2\sin(\pi - \theta)}{R} = \dfrac{5\sqrt{3}}{14}$, de donde $\varphi \approx 38{,}21^\circ$. El ángulo $\varphi$ es agudo porque el triángulo ya tiene el ángulo obtuso $\pi - \theta$.
:::

## Problemas con un ángulo variable

:::definizione{#problemi-angolo-variabile titolo="Problemas con un ángulo variable"}
En muchos problemas de geometría, la figura depende de un ángulo que puede variar y se pregunta para qué valores del ángulo una magnitud toma un valor dado. Se procede en cuatro pasos.

- Se elige como incógnita un ángulo $x$, en radianes, y se escriben las **restricciones** geométricas, es decir, el intervalo de valores de $x$ para los que existe la figura.
- Se expresan las longitudes necesarias en función de $x$ mediante los teoremas sobre los triángulos.
- Se escribe la condición del problema como una ecuación trigonométrica en $x$.
- Se resuelve la ecuación, como se explica en el tema de las ecuaciones trigonométricas, y solo se aceptan las soluciones que cumplen las restricciones.

Por ejemplo, un triángulo tiene dos lados de longitudes $6$ y $10$ y el ángulo comprendido $x$, con $0 < x < \pi$. Su área es $S(x) = \dfrac{1}{2} \cdot 6 \cdot 10\sin x = 30\sin x$. El área vale $15$ si $\sin x = \dfrac{1}{2}$, es decir, para $x = \dfrac{\pi}{6}$ o $x = \dfrac{5\pi}{6}$. Ambos valores cumplen las restricciones. Como $\sin x \leq 1$, el área máxima es $30$ y se alcanza para $x = \dfrac{\pi}{2}$.
:::

:::esempio{#triangolo-semicirconferenza titolo="Triángulo inscrito en una semicircunferencia"}
Una semicircunferencia tiene diámetro $AB = 2r$. Se busca el punto $P$ de la semicircunferencia tal que $AP + PB = (1 + \sqrt{3})\,r$. Se toma $x = \widehat{PAB}$. El punto $P$ es distinto de $A$ y de $B$, por lo que las restricciones son $0 < x < \dfrac{\pi}{2}$.

::grafico{assi=0 curve="3*cos(t),3*sin(t),0,3.1416;-3+0.8*cos(t),0+0.8*sin(t),0,0.524" linee="-3,0 3,0 1.5,2.598 -3,0;1.197,2.423 1.372,2.12 1.675,2.295" punti="0,0,pieno" etichette="-1.532,0.393,x;-3.437,-0.108,A;3.425,-0.147,B;1.725,2.988,P;0,-0.4,O;-1.4,1.9,2r cos x;2.95,1.6,2r sin x" xmin=-4 xmax=4 ymin=-1 ymax=4 uguale=1 titolo="El triángulo $ABP$ inscrito en la semicircunferencia es rectángulo en $P$, con $AP = 2r\cos x$ y $BP = 2r\sin x$"}

El triángulo $ABP$ es rectángulo en $P$ porque el ángulo en $P$ abarca una semicircunferencia. Por el primer teorema sobre los triángulos rectángulos, $AP = 2r\cos x$ y $PB = 2r\sin x$. La condición se convierte en
$$
2r\cos x + 2r\sin x = (1 + \sqrt{3})\,r \quad \Longrightarrow \quad \sin x + \cos x = \frac{1 + \sqrt{3}}{2} .
$$
Es una ecuación lineal en el seno y el coseno. Con el método del ángulo auxiliar se tiene $\sin x + \cos x = \sqrt{2}\sin\left( x + \dfrac{\pi}{4} \right)$, de modo que
$$
\sin\left( x + \frac{\pi}{4} \right) = \frac{1 + \sqrt{3}}{2\sqrt{2}} = \frac{\sqrt{2} + \sqrt{6}}{4} = \sin\frac{5\pi}{12} .
$$
Con las restricciones dadas, el ángulo $x + \dfrac{\pi}{4}$ está comprendido entre $\dfrac{\pi}{4}$ y $\dfrac{3\pi}{4}$, por lo que las soluciones son $x + \dfrac{\pi}{4} = \dfrac{5\pi}{12}$ y $x + \dfrac{\pi}{4} = \pi - \dfrac{5\pi}{12} = \dfrac{7\pi}{12}$, es decir, $x = \dfrac{\pi}{6}$ y $x = \dfrac{\pi}{3}$. Ambas son admisibles. Para $x = \dfrac{\pi}{6}$ se tiene $AP = \sqrt{3}\,r$ y $PB = r$. Para $x = \dfrac{\pi}{3}$ se intercambian los dos valores. Por tanto, las dos posiciones de $P$ son simétricas respecto a la mediatriz del diámetro $AB$.
:::
