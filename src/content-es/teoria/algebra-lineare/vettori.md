---
titolo: "Vectores en el plano y en el espacio"
sommario: "Qué es un vector geométrico, cómo se opera con sus componentes y cómo se usan los productos escalar, vectorial y mixto para medir ángulos, áreas y volúmenes y reconocer la ortogonalidad, el paralelismo y la coplanaridad."
---

## Vectores geométricos y operaciones

:::definizione{#vettore-geometrico titolo="Vector geométrico"}
Un segmento orientado $AB$ es un segmento con un extremo inicial $A$ (la cola) y un extremo final $B$ (la punta). Dos segmentos orientados se llaman **equipolentes** si tienen la misma longitud, la misma dirección (es decir, están sobre rectas paralelas) y el mismo sentido. Un **vector geométrico** es la clase de todos los segmentos orientados equipolentes a uno dado. El vector determinado por $AB$ se denota por $\overrightarrow{AB}$ y un vector genérico se denota por $\vec{v}$.

Un vector tiene, por tanto, tres atributos que son la longitud, la dirección y el sentido. El punto de partida se puede elegir libremente, pues dados un punto $P$ y un vector $\vec{v}$, existe un único punto $Q$ tal que $\overrightarrow{PQ} = \vec{v}$. Se dice entonces que $\vec{v}$ está aplicado en $P$. El **vector nulo** $\vec{0}$ se representa mediante segmentos cuya cola y cuya punta coinciden, $\vec{0} = \overrightarrow{AA}$. Su longitud es cero y su dirección no está definida.
:::

:::definizione{#somma-di-vettori titolo="Suma de vectores"}
Sean $\vec{v}$ y $\vec{w}$ dos vectores. Se aplica $\vec{v}$ en un punto $A$ y se obtiene $\vec{v} = \overrightarrow{AB}$. A continuación se aplica $\vec{w}$ en la punta $B$ y se obtiene $\vec{w} = \overrightarrow{BC}$. La **suma** es
$$
\vec{v} + \vec{w} = \overrightarrow{AC} .
$$
Esta es la regla de la punta y la cola. Cuando $\vec{v}$ y $\vec{w}$ se aplican en el mismo punto y no son paralelos, $\vec{v} + \vec{w}$ es la diagonal del paralelogramo cuyos lados son los dos vectores (**regla del paralelogramo**). En física, la suma de vectores describe la composición de desplazamientos y de fuerzas.

::grafico{vettori="0,0,3,1,u;0,0,1,2,v;0,0,4,3,u + v" segmenti="3,1,4,3;1,2,4,3" xmin=-0.6 xmax=4.8 ymin=-0.6 ymax=3.6 uguale=1 titolo="Según la regla del paralelogramo, $\vec{u} + \vec{v}$ es la diagonal del paralelogramo de lados $\vec{u}$ y $\vec{v}$"}

:::

:::definizione{#prodotto-per-scalare titolo="Producto por un escalar"}
Sean $\lambda \in \mathbb{R}$ y un vector $\vec{v}$. La longitud del vector $\lambda \vec{v}$ es $|\lambda|$ veces la longitud de $\vec{v}$. Tiene la misma dirección que $\vec{v}$, el mismo sentido si $\lambda > 0$ y sentido opuesto si $\lambda < 0$. Si $\lambda = 0$ o $\vec{v} = \vec{0}$, se define $\lambda \vec{v} = \vec{0}$. El vector $(-1)\vec{v}$ se denota por $-\vec{v}$ y es el **opuesto** de $\vec{v}$. La **diferencia** es $\vec{v} - \vec{w} = \vec{v} + (-\vec{w})$. Si $\vec{v} = \overrightarrow{AB}$ y $\vec{w} = \overrightarrow{AC}$, entonces $\vec{v} - \vec{w} = \overrightarrow{CB}$, es decir, la diferencia es el vector que va de la punta de $\vec{w}$ a la punta de $\vec{v}$.

::grafico{vettori="0,0,3,1,v;0,0,1,2,w;1,2,3,1,v − w" xmin=-0.6 xmax=3.8 ymin=-0.6 ymax=2.8 uguale=1 titolo="La diferencia $\vec{v} - \vec{w}$ va de la punta de $\vec{w}$ a la punta de $\vec{v}$ porque $\vec{w} + (\vec{v} - \vec{w}) = \vec{v}$"}

:::

:::osservazione{#proprieta-delle-operazioni titolo="Propiedades de las operaciones"}
Para toda terna de vectores $\vec{u}, \vec{v}, \vec{w}$ y para cualesquiera $\lambda, \mu \in \mathbb{R}$ se cumplen las siguientes propiedades.

- La suma es conmutativa y asociativa, pues $\vec{v} + \vec{w} = \vec{w} + \vec{v}$ y $(\vec{u} + \vec{v}) + \vec{w} = \vec{u} + (\vec{v} + \vec{w})$.
- Las igualdades $\vec{v} + \vec{0} = \vec{v}$ y $\vec{v} + (-\vec{v}) = \vec{0}$ expresan las propiedades del elemento neutro y del opuesto.
- Las propiedades distributivas se expresan mediante $\lambda(\vec{v} + \vec{w}) = \lambda\vec{v} + \lambda\vec{w}$ y $(\lambda + \mu)\vec{v} = \lambda\vec{v} + \mu\vec{v}$.
- La asociatividad mixta y la propiedad de la unidad se expresan mediante $\lambda(\mu\vec{v}) = (\lambda\mu)\vec{v}$ y $1\,\vec{v} = \vec{v}$.

Estas mismas propiedades definen un **espacio vectorial**. La teoría general se estudia en el tema de espacios vectoriales.
:::

## Componentes en un sistema de referencia cartesiano

:::definizione{#componenti titolo="Componentes de un vector"}
Se fija en el espacio un sistema de referencia cartesiano ortogonal $Oxyz$ y se denotan por $\vec{i}$, $\vec{j}$ y $\vec{k}$ los vectores de longitud $1$ orientados en el sentido positivo de los tres ejes. Al aplicar un vector $\vec{v}$ en el origen, su punta queda en un único punto $P = (v_1, v_2, v_3)$ y se cumple
$$
\vec{v} = \overrightarrow{OP} = v_1 \vec{i} + v_2 \vec{j} + v_3 \vec{k} .
$$
Los números $v_1, v_2, v_3$ son las **componentes** de $\vec{v}$ y se escribe $\vec{v} = (v_1, v_2, v_3)$. Así, los vectores del espacio se corresponden con las ternas de $\mathbb{R}^3$ y los vectores del plano, en un sistema de referencia $Oxy$, con los pares de $\mathbb{R}^2$. En particular, $\vec{i} = (1, 0, 0)$, $\vec{j} = (0, 1, 0)$, $\vec{k} = (0, 0, 1)$ y $\vec{0} = (0, 0, 0)$.

::grafico{vettori="0,0,3,2,v;0,0,1,0,i;0,0,0,1,j" segmenti="3,0,3,2;0,2,3,2" punti="3,2,pieno,P" xmin=-0.6 xmax=3.8 ymin=-0.6 ymax=2.8 uguale=1 titolo="En el plano, $\vec{v} = \overrightarrow{OP} = 3\,\vec{i} + 2\,\vec{j}$ y, por tanto, $\vec{v} = (3, 2)$"}

:::

:::teorema{#operazioni-in-componenti titolo="Operaciones con componentes"}
Sean $\vec{v} = (v_1, v_2, v_3)$, $\vec{w} = (w_1, w_2, w_3)$ y $\lambda \in \mathbb{R}$. Entonces
$$
\vec{v} + \vec{w} = (v_1 + w_1,\ v_2 + w_2,\ v_3 + w_3),
\qquad
\lambda \vec{v} = (\lambda v_1,\ \lambda v_2,\ \lambda v_3) .
$$
La fórmula se deduce de las propiedades de las operaciones. Al sumar $v_1\vec{i} + v_2\vec{j} + v_3\vec{k}$ y $w_1\vec{i} + w_2\vec{j} + w_3\vec{k}$ y sacar factor común $\vec{i}$, $\vec{j}$ y $\vec{k}$, se obtienen las componentes de la suma. Lo mismo ocurre con el producto por $\lambda$. Las operaciones geométricas se reducen así a cálculos con números. Para $\vec{v} = (1, 2, -1)$ y $\vec{w} = (3, 0, 2)$ se obtiene $2\vec{v} - \vec{w} = (2 - 3,\ 4 - 0,\ -2 - 2) = (-1, 4, -4)$.
:::

:::teorema{#vettore-tra-due-punti titolo="Vector entre dos puntos y punto medio"}
Sean $A = (a_1, a_2, a_3)$ y $B = (b_1, b_2, b_3)$. Entonces
$$
\overrightarrow{AB} = (b_1 - a_1,\ b_2 - a_2,\ b_3 - a_3),
$$
y el punto medio del segmento $AB$ es
$$
M = \left( \frac{a_1 + b_1}{2},\ \frac{a_2 + b_2}{2},\ \frac{a_3 + b_3}{2} \right) .
$$
Por la regla de la punta y la cola, $\overrightarrow{OA} + \overrightarrow{AB} = \overrightarrow{OB}$. Por tanto, $\overrightarrow{AB} = \overrightarrow{OB} - \overrightarrow{OA}$, que al expresarse en componentes da la primera fórmula. El punto medio satisface $\overrightarrow{AM} = \dfrac{1}{2}\overrightarrow{AB}$, por lo que $\overrightarrow{OM} = \overrightarrow{OA} + \dfrac{1}{2}\left(\overrightarrow{OB} - \overrightarrow{OA}\right) = \dfrac{1}{2}\left(\overrightarrow{OA} + \overrightarrow{OB}\right)$. Con el mismo razonamiento, el punto $P$ tal que $\overrightarrow{AP} = t\,\overrightarrow{AB}$ tiene coordenadas $A + t\,(B - A)$. Para $t \in [0, 1]$, el punto $P$ recorre el segmento $AB$ y para $t \in \mathbb{R}$ recorre la recta $AB$.
:::

:::definizione{#combinazione-lineare titolo="Combinación lineal"}
Dados los vectores $\vec{v}_1, \dots, \vec{v}_k$ y los números reales $\lambda_1, \dots, \lambda_k$, el vector
$$
\lambda_1 \vec{v}_1 + \lambda_2 \vec{v}_2 + \dots + \lambda_k \vec{v}_k
$$
es una **combinación lineal** de $\vec{v}_1, \dots, \vec{v}_k$ con coeficientes $\lambda_1, \dots, \lambda_k$. Expresar un vector como combinación lineal de unos vectores dados consiste en hallar los coeficientes. Al igualar las componentes se obtiene un sistema lineal. La expresión $\vec{v} = v_1\vec{i} + v_2\vec{j} + v_3\vec{k}$ es la combinación lineal de los tres vectores unitarios de los ejes cuyos coeficientes son las componentes del vector.
:::

:::esempio{titolo="Coeficientes de una combinación"}
En el plano queremos expresar $\vec{w} = (5, 1)$ como combinación de $\vec{u} = (1, 1)$ y $\vec{v} = (1, -1)$. Al escribir la igualdad $\alpha\vec{u} + \beta\vec{v} = \vec{w}$ componente a componente obtenemos el sistema
$$
\begin{cases}
\alpha + \beta = 5 \\[4pt]
\alpha - \beta = 1
\end{cases}
$$
cuya única solución es $\alpha = 3$, $\beta = 2$. Por tanto, $\vec{w} = 3\vec{u} + 2\vec{v}$.

::grafico{vettori="0,0,1,1,u;0,0,1,-1,v;0,0,3,3,3u;3,3,5,1,2v;0,0,5,1,w" xmin=-0.6 xmax=5.8 ymin=-1.6 ymax=3.6 uguale=1 titolo="$\vec{w} = (5, 1)$ se obtiene al sumar $3\vec{u}$ y $2\vec{v}$ mediante la regla de la punta y la cola"}

:::

## Módulo, distancia y vectores unitarios

:::definizione{#modulo titolo="Módulo de un vector"}
El **módulo** (o norma) de $\vec{v}$ es la longitud de uno cualquiera de sus representantes y se denota por $\|\vec{v}\|$. En componentes, para $\vec{v} = (v_1, v_2, v_3)$, se tiene
$$
\|\vec{v}\| = \sqrt{v_1^2 + v_2^2 + v_3^2} .
$$
La fórmula se deduce al aplicar dos veces el **teorema de Pitágoras**. La proyección de $\overrightarrow{OP}$ sobre el plano $xy$ tiene longitud $\sqrt{v_1^2 + v_2^2}$ y forma, junto con el segmento vertical de longitud $|v_3|$, un triángulo rectángulo de hipotenusa $OP$. En el plano el módulo es $\sqrt{v_1^2 + v_2^2}$. Se cumplen $\|\vec{v}\| \geq 0$, con igualdad *solo* para $\vec{v} = \vec{0}$, y $\|\lambda\vec{v}\| = |\lambda|\,\|\vec{v}\|$. Por ejemplo, $\|(2, -1, 2)\| = \sqrt{4 + 1 + 4} = 3$.
:::

:::definizione{#distanza-tra-punti titolo="Distancia entre dos puntos"}
La **distancia** entre los puntos $A$ y $B$ es el módulo del vector $\overrightarrow{AB}$ y viene dada por
$$
d(A, B) = \|\overrightarrow{AB}\| = \sqrt{(b_1 - a_1)^2 + (b_2 - a_2)^2 + (b_3 - a_3)^2} .
$$
Para $A = (1, 0, 2)$ y $B = (3, -1, 4)$ se tiene $\overrightarrow{AB} = (2, -1, 2)$, por lo que $d(A, B) = 3$.
:::

:::definizione{#versore titolo="Vector unitario"}
Un **vector unitario** es un vector de módulo $1$. Si $\vec{v} \neq \vec{0}$, el vector unitario asociado a $\vec{v}$ es
$$
\frac{\vec{v}}{\|\vec{v}\|} ,
$$
que tiene la misma dirección y el mismo sentido que $\vec{v}$, pues $\dfrac{1}{\|\vec{v}\|} > 0$, y su módulo es $\dfrac{\|\vec{v}\|}{\|\vec{v}\|} = 1$. El vector unitario permite separar la dirección y el sentido de la longitud. Los vectores de módulo $r$ paralelos a $\vec{v}$ son $\pm\, r\,\dfrac{\vec{v}}{\|\vec{v}\|}$. Para $\vec{v} = (2, -1, 2)$ el vector unitario es $\left( \dfrac{2}{3}, -\dfrac{1}{3}, \dfrac{2}{3} \right)$.
:::

## Producto escalar y ángulo entre vectores

:::definizione{#angolo-tra-vettori titolo="Ángulo entre dos vectores"}
Sean $\vec{u}$ y $\vec{v}$ dos vectores no nulos aplicados en el mismo punto. El **ángulo** entre $\vec{u}$ y $\vec{v}$ es el ángulo $\theta \in [0, \pi]$ que forman las dos semirrectas que los contienen. Vale $\theta = 0$ cuando los vectores tienen la misma dirección y el mismo sentido, y $\theta = \pi$ cuando tienen la misma dirección y sentidos opuestos. El ángulo es independiente de la longitud de los vectores y el producto escalar permite calcularlo a partir de sus componentes.
:::

:::definizione{#prodotto-scalare titolo="Producto escalar"}
Sean $\vec{u}$ y $\vec{v}$ dos vectores no nulos y sea $\theta$ el ángulo que forman. El **producto escalar** es el número real
$$
\vec{u} \cdot \vec{v} = \|\vec{u}\|\, \|\vec{v}\| \cos\theta ;
$$
si alguno de los dos vectores es nulo, se define $\vec{u} \cdot \vec{v} = 0$. También se usa la notación $\langle \vec{u}, \vec{v} \rangle$. Para dos vectores no nulos y no paralelos, el signo del producto escalar indica si el ángulo es agudo ($\vec{u} \cdot \vec{v} > 0$), recto ($\vec{u} \cdot \vec{v} = 0$) u obtuso ($\vec{u} \cdot \vec{v} < 0$). Para $\vec{u} = \vec{v}$ se tiene $\theta = 0$, de modo que $\vec{v} \cdot \vec{v} = \|\vec{v}\|^2$.
:::

::::teorema{#prodotto-scalare-in-componenti titolo="Producto escalar en componentes"}
Sean $\vec{u} = (u_1, u_2, u_3)$ y $\vec{v} = (v_1, v_2, v_3)$. Entonces
$$
\vec{u} \cdot \vec{v} = u_1 v_1 + u_2 v_2 + u_3 v_3 .
$$
En el plano la fórmula es $u_1 v_1 + u_2 v_2$. El teorema permite calcular el producto escalar sin conocer el ángulo y, por tanto, obtener el ángulo a partir de las componentes. Para $\vec{u} = (1, 2, 2)$ y $\vec{v} = (2, 0, -1)$ se tiene $\vec{u} \cdot \vec{v} = 2 + 0 - 2 = 0$.

:::dimostrazione
Si alguno de los dos vectores es nulo, ambos miembros valen $0$. En caso contrario, se aplican $\vec{u}$ y $\vec{v}$ en el origen, con las puntas en $U$ y $V$. El vector $\overrightarrow{VU}$ es $\vec{u} - \vec{v}$. Al aplicar el **teorema del coseno** al triángulo $OUV$ se obtiene
$$
\|\vec{u} - \vec{v}\|^2 = \|\vec{u}\|^2 + \|\vec{v}\|^2 - 2\,\|\vec{u}\|\,\|\vec{v}\|\cos\theta ,
$$
y la igualdad también se cumple cuando el triángulo es degenerado ($\theta = 0$ o $\theta = \pi$), pues en ese caso se reduce a $(a - b)^2$ o $(a + b)^2$ con $a = \|\vec{u}\|$, $b = \|\vec{v}\|$. En componentes, el primer miembro es
$$
\begin{aligned}
\|\vec{u} - \vec{v}\|^2
&= (u_1 - v_1)^2 + (u_2 - v_2)^2 + (u_3 - v_3)^2 \\[6pt]
&= \|\vec{u}\|^2 + \|\vec{v}\|^2 - 2\,(u_1 v_1 + u_2 v_2 + u_3 v_3) .
\end{aligned}
$$
Al comparar ambas expresiones se obtiene $\|\vec{u}\|\,\|\vec{v}\|\cos\theta = u_1 v_1 + u_2 v_2 + u_3 v_3$, que es lo que se quería demostrar.
:::
::::

:::richiamo{titolo="Teorema del coseno"}
En un triángulo cuyos lados miden $a$, $b$ y $c$, si $\gamma$ es el ángulo comprendido entre los lados $a$ y $b$, se cumple $c^2 = a^2 + b^2 - 2ab\cos\gamma$.
:::

:::teorema{#proprieta-del-prodotto-scalare titolo="Propiedades del producto escalar"}
Para toda terna de vectores $\vec{u}, \vec{v}, \vec{w}$ y para todo $\lambda \in \mathbb{R}$ se cumplen las siguientes propiedades.

- Por simetría, $\vec{u} \cdot \vec{v} = \vec{v} \cdot \vec{u}$.
- Por linealidad, $(\vec{u} + \vec{w}) \cdot \vec{v} = \vec{u} \cdot \vec{v} + \vec{w} \cdot \vec{v}$ y $(\lambda\vec{u}) \cdot \vec{v} = \lambda\,(\vec{u} \cdot \vec{v})$.
- La positividad se expresa mediante $\vec{v} \cdot \vec{v} = \|\vec{v}\|^2 \geq 0$, con igualdad solo para $\vec{v} = \vec{0}$.

Las tres propiedades se deducen de la fórmula en componentes, ya que la expresión $u_1 v_1 + u_2 v_2 + u_3 v_3$ es simétrica y lineal en cada vector. Gracias a la linealidad, el producto escalar se desarrolla como un producto de binomios. Por ejemplo, $\|\vec{u} + \vec{v}\|^2 = \|\vec{u}\|^2 + 2\,\vec{u} \cdot \vec{v} + \|\vec{v}\|^2$.
:::

:::osservazione{#calcolo-dell-angolo titolo="Cálculo del ángulo"}
De la definición y de la fórmula en componentes se deduce que, para $\vec{u}, \vec{v}$ no nulos,
$$
\cos\theta = \frac{\vec{u} \cdot \vec{v}}{\|\vec{u}\|\,\|\vec{v}\|} = \frac{u_1 v_1 + u_2 v_2 + u_3 v_3}{\|\vec{u}\|\,\|\vec{v}\|},
\qquad \theta \in [0, \pi] ,
$$
y, como el coseno es invertible en $[0, \pi]$, el ángulo es $\theta = \arccos\left( \dfrac{\vec{u} \cdot \vec{v}}{\|\vec{u}\|\,\|\vec{v}\|} \right)$. Los ángulos de un triángulo $ABC$ se calculan de la misma manera. El ángulo en $A$ es el que forman $\overrightarrow{AB}$ y $\overrightarrow{AC}$, con *ambos* vectores partiendo de $A$.
:::

:::esempio{titolo="Ángulo entre dos vectores"}
Para $\vec{u} = (1, 0, 1)$ y $\vec{v} = (0, 1, 1)$ se tiene $\vec{u} \cdot \vec{v} = 1$ y $\|\vec{u}\| = \|\vec{v}\| = \sqrt{2}$, por lo que $\cos\theta = \dfrac{1}{2}$ y $\theta = \dfrac{\pi}{3}$.
:::

## Ortogonalidad y proyección ortogonal

:::definizione{#ortogonalita titolo="Vectores ortogonales"}
Dos vectores $\vec{u}$ y $\vec{v}$ se llaman **ortogonales**, y se escribe $\vec{u} \perp \vec{v}$, si $\vec{u} \cdot \vec{v} = 0$. Si los vectores son no nulos, son ortogonales si y solo si forman un ángulo recto. En efecto, $\|\vec{u}\|\,\|\vec{v}\| \neq 0$, por lo que $\vec{u} \cdot \vec{v} = 0$ equivale a $\cos\theta = 0$ y el único ángulo de $[0, \pi]$ cuyo coseno es nulo es $\theta = \dfrac{\pi}{2}$. Con esta definición, el vector nulo es ortogonal a *todo* vector. En componentes, la condición se expresa mediante una ecuación. Para $\vec{u} = (k, 1, 2)$ y $\vec{v} = (1, k, -1)$ se tiene $\vec{u} \cdot \vec{v} = 2k - 2$, de modo que los vectores son ortogonales solo para $k = 1$.
:::

:::osservazione{#vettori-ortogonali-nel-piano titolo="Vectores ortogonales en el plano"}
En el plano, si $\vec{v} = (a, b) \neq \vec{0}$, el vector $(-b, a)$ es ortogonal a $\vec{v}$ porque $a(-b) + ba = 0$ y tiene el mismo módulo que $\vec{v}$. Los vectores ortogonales a $\vec{v}$ son *exactamente* los múltiplos $t\,(-b, a)$ con $t \in \mathbb{R}$, pues la condición $ax + by = 0$ es una ecuación con dos incógnitas en la que al menos uno de los coeficientes es distinto de cero y sus soluciones forman la recta que pasa por el origen y tiene dirección $(-b, a)$.

::grafico{vettori="0,0,3,1,v;0,0,-1,3,w" f="-3*x" punti="0,0,pieno" xmin=-2.2 xmax=3.8 ymin=-1.6 ymax=3.6 uguale=1 titolo="Los vectores ortogonales a $\vec{v} = (3, 1)$ son los múltiplos de $\vec{w} = (-1, 3)$ y están sobre la recta $3x + y = 0$"}

:::

::::teorema{#proiezione-ortogonale titolo="Proyección ortogonal sobre un vector"}
Sean $\vec{u} \neq \vec{0}$ y $\vec{v}$ dos vectores. Existe un único par de vectores $\vec{v}_{\parallel}$ y $\vec{v}_{\perp}$ tales que
$$
\begin{cases}
\vec{v} = \vec{v}_{\parallel} + \vec{v}_{\perp} \\[4pt]
\vec{v}_{\parallel} = \lambda\,\vec{u} \ \text{ para algún } \lambda \in \mathbb{R} \\[4pt]
\vec{v}_{\perp} \cdot \vec{u} = 0
\end{cases}
$$
y se cumple
$$
\vec{v}_{\parallel} = \operatorname{pr}_{\vec{u}}(\vec{v}) = \frac{\vec{v} \cdot \vec{u}}{\|\vec{u}\|^2}\, \vec{u},
\qquad
\vec{v}_{\perp} = \vec{v} - \operatorname{pr}_{\vec{u}}(\vec{v}) .
$$
El vector $\operatorname{pr}_{\vec{u}}(\vec{v})$ es la **proyección ortogonal** de $\vec{v}$ sobre la dirección de $\vec{u}$ y el número $\dfrac{\vec{v} \cdot \vec{u}}{\|\vec{u}\|} = \|\vec{v}\|\cos\theta$ es la componente de $\vec{v}$ en la dirección de $\vec{u}$, que tiene signo negativo cuando el ángulo es obtuso. Esta descomposición permite calcular alturas de triángulos, pies de perpendiculares y componentes de una fuerza en una dirección dada.

::grafico{vettori="0,0,2,1,u;0,0,3,4,v;0,0,4,2,pr(v);4,2,3,4,v⊥" segmenti="-1,-0.5,5,2.5" xmin=-1 xmax=5 ymin=-0.8 ymax=4.6 uguale=1 titolo="Para $\vec{v} = (3, 4)$ y $\vec{u} = (2, 1)$ se tiene $\dfrac{\vec{v} \cdot \vec{u}}{\|\vec{u}\|^2} = 2$, por lo que $\operatorname{pr}_{\vec{u}}(\vec{v}) = (4, 2)$ y $\vec{v}_{\perp} = (-1, 2)$"}

:::dimostrazione
Buscamos $\vec{v}_{\parallel} = \lambda\vec{u}$. Entonces $\vec{v}_{\perp} = \vec{v} - \lambda\vec{u}$ queda determinado por $\lambda$ y, por la linealidad del producto escalar, la tercera condición se convierte en
$$
(\vec{v} - \lambda\vec{u}) \cdot \vec{u} = \vec{v} \cdot \vec{u} - \lambda\,\|\vec{u}\|^2 = 0 .
$$
Como $\vec{u} \neq \vec{0}$, el coeficiente $\|\vec{u}\|^2$ es distinto de cero, de modo que la ecuación tiene una única solución $\lambda = \dfrac{\vec{v} \cdot \vec{u}}{\|\vec{u}\|^2}$. Por tanto, el par existe y es único.
:::
::::

:::esempio{titolo="Descomposición de un vector"}
Para $\vec{v} = (3, 1, 2)$ y $\vec{u} = (1, 1, 0)$ se tiene $\vec{v} \cdot \vec{u} = 4$ y $\|\vec{u}\|^2 = 2$, por lo que $\vec{v}_{\parallel} = 2\vec{u} = (2, 2, 0)$ y $\vec{v}_{\perp} = (1, -1, 2)$. La comprobación $\vec{v}_{\perp} \cdot \vec{u} = 1 - 1 + 0 = 0$ confirma el resultado.
:::

## Producto vectorial

:::definizione{#prodotto-vettoriale titolo="Producto vectorial"}
Sean $\vec{u} = (u_1, u_2, u_3)$ y $\vec{v} = (v_1, v_2, v_3)$ dos vectores del espacio. El **producto vectorial** es el vector
$$
\vec{u} \times \vec{v} = \left( u_2 v_3 - u_3 v_2,\ \ u_3 v_1 - u_1 v_3,\ \ u_1 v_2 - u_2 v_1 \right) .
$$
Para recordar la fórmula, la escribimos como un determinante simbólico y lo desarrollamos por la primera fila. Así obtenemos
$$
\vec{u} \times \vec{v} =
\begin{vmatrix}
\vec{i} & \vec{j} & \vec{k} \\
u_1 & u_2 & u_3 \\
v_1 & v_2 & v_3
\end{vmatrix}
= \begin{vmatrix} u_2 & u_3 \\ v_2 & v_3 \end{vmatrix} \vec{i}
- \begin{vmatrix} u_1 & u_3 \\ v_1 & v_3 \end{vmatrix} \vec{j}
+ \begin{vmatrix} u_1 & u_2 \\ v_1 & v_2 \end{vmatrix} \vec{k} ,
$$
donde $\begin{vmatrix} a & b \\ c & d \end{vmatrix} = ad - bc$. El signo menos delante de la segunda componente forma parte de la regla. El producto vectorial solo está definido para vectores del espacio y el resultado es un vector, mientras que el producto escalar es un número.
:::

:::esempio{titolo="Cálculo de un producto vectorial"}
Para $\vec{u} = (1, 0, -1)$ y $\vec{v} = (2, 2, -1)$ se tiene
$$
\vec{u} \times \vec{v} = \big( 0 \cdot (-1) - (-1) \cdot 2,\ \ (-1) \cdot 2 - 1 \cdot (-1),\ \ 1 \cdot 2 - 0 \cdot 2 \big) = (2, -1, 2) .
$$
El resultado es ortogonal a ambos factores, ya que $(2, -1, 2) \cdot (1, 0, -1) = 0$ y $(2, -1, 2) \cdot (2, 2, -1) = 4 - 2 - 2 = 0$.
:::

:::teorema{#proprieta-algebriche-del-prodotto-vettoriale titolo="Propiedades algebraicas del producto vectorial"}
Para toda terna de vectores $\vec{u}, \vec{v}, \vec{w}$ del espacio y para todo $\lambda \in \mathbb{R}$ se cumplen las siguientes propiedades.

- Por anticonmutatividad, $\vec{v} \times \vec{u} = -\,\vec{u} \times \vec{v}$ y, en particular, $\vec{u} \times \vec{u} = \vec{0}$.
- Por linealidad, $(\vec{u} + \vec{w}) \times \vec{v} = \vec{u} \times \vec{v} + \vec{w} \times \vec{v}$ y $(\lambda\vec{u}) \times \vec{v} = \lambda\,(\vec{u} \times \vec{v})$.
- Los productos de los vectores unitarios son $\vec{i} \times \vec{j} = \vec{k}$, $\vec{j} \times \vec{k} = \vec{i}$ y $\vec{k} \times \vec{i} = \vec{j}$.

Todas se deducen de la fórmula en componentes, ya que al intercambiar $\vec{u}$ y $\vec{v}$ cada componente cambia de signo y cada una es lineal en $\vec{u}$. Por la anticonmutatividad, el orden de los factores importa y al invertirlo el resultado cambia de sentido.
:::

:::attenzione
El producto vectorial *no* tiene la propiedad asociativa. Con los vectores unitarios de los ejes se obtiene
$$
\vec{i} \times (\vec{i} \times \vec{j}) = \vec{i} \times \vec{k} = -\vec{j},
\qquad
(\vec{i} \times \vec{i}) \times \vec{j} = \vec{0} \times \vec{j} = \vec{0} ,
$$
por lo que en un producto de tres vectores siempre hay que indicar qué producto se calcula primero.
:::

::::teorema{#proprieta-geometriche-del-prodotto-vettoriale titolo="Interpretación geométrica del producto vectorial"}
Sean $\vec{u}$ y $\vec{v}$ dos vectores no nulos del espacio y sea $\theta \in [0, \pi]$ el ángulo que forman. Se cumplen las siguientes propiedades.

- $\vec{u} \times \vec{v}$ es ortogonal tanto a $\vec{u}$ como a $\vec{v}$.
- $\|\vec{u} \times \vec{v}\| = \|\vec{u}\|\,\|\vec{v}\|\sin\theta$;
- Si $\vec{u} \times \vec{v} \neq \vec{0}$, el sentido de $\vec{u} \times \vec{v}$ se determina con la regla de la mano derecha. Al orientar el pulgar según $\vec{u}$ y el índice según $\vec{v}$, el dedo medio indica el sentido de $\vec{u} \times \vec{v}$.

La primera propiedad permite obtener en un solo cálculo un vector ortogonal a dos vectores dados. Si $\vec{u}$ y $\vec{v}$ no son paralelos, los vectores ortogonales a ambos son *exactamente* los múltiplos de $\vec{u} \times \vec{v}$, ya que son ortogonales al plano determinado por $\vec{u}$ y $\vec{v}$ y, por tanto, tienen la dirección de la recta perpendicular a ese plano. La segunda propiedad es la base de las fórmulas para calcular áreas. La regla que determina el sentido concuerda con el caso $\vec{i} \times \vec{j} = \vec{k}$. Omitimos su justificación general.

:::dimostrazione
Para demostrar la primera propiedad calculamos
$$
\begin{aligned}
\vec{u} \cdot (\vec{u} \times \vec{v})
&= u_1 (u_2 v_3 - u_3 v_2) + u_2 (u_3 v_1 - u_1 v_3) + u_3 (u_1 v_2 - u_2 v_1) \\[6pt]
&= u_1 u_2 v_3 - u_1 u_3 v_2 + u_2 u_3 v_1 - u_1 u_2 v_3 + u_1 u_3 v_2 - u_2 u_3 v_1 \\[6pt]
&= 0 ,
\end{aligned}
$$
y, de forma análoga, $\vec{v} \cdot (\vec{u} \times \vec{v}) = 0$. Para la segunda demostramos la **identidad de Lagrange**
$$
\|\vec{u} \times \vec{v}\|^2 = \|\vec{u}\|^2\,\|\vec{v}\|^2 - (\vec{u} \cdot \vec{v})^2 .
$$
Al desarrollar el segundo miembro, los términos $u_i^2 v_i^2$ se anulan y quedan, para cada par de índices $i < j$, los términos $u_i^2 v_j^2 + u_j^2 v_i^2 - 2\,u_i v_i u_j v_j = (u_i v_j - u_j v_i)^2$. La suma de estos tres cuadrados es precisamente $\|\vec{u} \times \vec{v}\|^2$. Como $\vec{u} \cdot \vec{v} = \|\vec{u}\|\,\|\vec{v}\|\cos\theta$, de la identidad se deduce que
$$
\|\vec{u} \times \vec{v}\|^2 = \|\vec{u}\|^2\,\|\vec{v}\|^2\,(1 - \cos^2\theta) = \|\vec{u}\|^2\,\|\vec{v}\|^2 \sin^2\theta ,
$$
y, dado que $\sin\theta \geq 0$ para $\theta \in [0, \pi]$, al extraer la raíz cuadrada se obtiene el resultado buscado.
:::
::::

::::teorema{#area-del-parallelogramma titolo="Área del paralelogramo y del triángulo"}
Sean $\vec{u}$ y $\vec{v}$ dos vectores del espacio aplicados en el mismo punto. El área del paralelogramo de lados $\vec{u}$ y $\vec{v}$ es
$$
\mathcal{A} = \|\vec{u} \times \vec{v}\| ,
$$
y el área del triángulo de vértices $A$, $B$ y $C$ es
$$
\mathcal{A}_{ABC} = \frac{1}{2}\, \left\| \overrightarrow{AB} \times \overrightarrow{AC} \right\| .
$$
Con la misma fórmula, al dividir el doble del área del triángulo por la longitud de un lado, obtenemos la altura correspondiente a ese lado, $h_C = \dfrac{2\,\mathcal{A}_{ABC}}{\|\overrightarrow{AB}\|}$.

::grafico{vettori="0,0,4,0,u;0,0,1,2,v" segmenti="1,2,5,2;4,0,5,2;1,0,1,2" etichette="1.15,0.9,h;0.45,0.25,θ" xmin=-0.6 xmax=5.6 ymin=-0.6 ymax=2.8 uguale=1 titolo="El paralelogramo de lados $\vec{u}$ y $\vec{v}$ tiene base $\|\vec{u}\|$ y altura $h = \|\vec{v}\| \sin\theta$, por lo que su área es $\|\vec{u}\|\,\|\vec{v}\| \sin\theta = \|\vec{u} \times \vec{v}\|$"}

:::dimostrazione
Si uno de los dos vectores es nulo, el paralelogramo es degenerado y ambos miembros valen $0$. En caso contrario, se toma $\vec{u}$ como base. La altura correspondiente es la distancia de la punta de $\vec{v}$ a la recta de $\vec{u}$, que vale $\|\vec{v}\|\sin\theta$. El área es, por tanto, $\|\vec{u}\|\,\|\vec{v}\|\sin\theta$, que por la **interpretación geométrica del producto vectorial** coincide con $\|\vec{u} \times \vec{v}\|$. El triángulo $ABC$ es la mitad del paralelogramo de lados $\overrightarrow{AB}$ y $\overrightarrow{AC}$, de donde se deduce la segunda fórmula.
:::
::::

:::osservazione{#area-nel-piano titolo="Áreas en el plano"}
Dados dos vectores del plano $\vec{u} = (u_1, u_2)$ y $\vec{v} = (v_1, v_2)$, consideramos los vectores del espacio $(u_1, u_2, 0)$ y $(v_1, v_2, 0)$, cuyo producto vectorial es $(0, 0, u_1 v_2 - u_2 v_1)$. Por tanto, el área del paralelogramo de lados $\vec{u}$ y $\vec{v}$ es
$$
\mathcal{A} = \left| \begin{vmatrix} u_1 & u_2 \\ v_1 & v_2 \end{vmatrix} \right| = |u_1 v_2 - u_2 v_1| ,
$$
y la del triángulo es la mitad. Para $A = (0, 0)$, $B = (4, 1)$ y $C = (1, 3)$ se obtiene $\mathcal{A}_{ABC} = \dfrac{1}{2}\,|4 \cdot 3 - 1 \cdot 1| = \dfrac{11}{2}$.

::grafico{area="3*x;x/4;0;1|(11-2*x)/3;x/4;1;4" vettori="0,0,4,1;0,0,1,3" segmenti="4,1,1,3;4,1,5,4;1,3,5,4" punti="0,0,pieno,A;4,1,pieno,B;1,3,pieno,C" xmin=-0.6 xmax=5.6 ymin=-0.6 ymax=4.6 uguale=1 titolo="El triángulo de vértices $A = (0, 0)$, $B = (4, 1)$ y $C = (1, 3)$ es la mitad del paralelogramo de lados $\overrightarrow{AB}$ y $\overrightarrow{AC}$, cuya área es $11$"}

:::

## Paralelismo y puntos alineados

:::definizione{#vettori-paralleli titolo="Vectores paralelos"}
Dos vectores no nulos $\vec{u}$ y $\vec{v}$ se llaman **paralelos**, y se escribe $\vec{u} \parallel \vec{v}$, si tienen la misma dirección, es decir, si existe un escalar $\lambda \in \mathbb{R}$, necesariamente no nulo, tal que $\vec{v} = \lambda\vec{u}$. Tienen el mismo sentido para $\lambda > 0$ y sentidos opuestos para $\lambda < 0$. En componentes, la condición indica que las componentes de $\vec{v}$ son proporcionales a las de $\vec{u}$. Por ejemplo, $(2, -4, 6) = 2\,(1, -2, 3)$, de modo que los dos vectores son paralelos y tienen el mismo sentido.
:::

::::teorema{#criterio-di-parallelismo titolo="Criterio de paralelismo"}
Sean $\vec{u}$ y $\vec{v}$ dos vectores no nulos del espacio. Entonces
$$
\vec{u} \parallel \vec{v}
\quad\Longleftrightarrow\quad
\vec{u} \times \vec{v} = \vec{0} .
$$
En el plano, para $\vec{u} = (u_1, u_2)$ y $\vec{v} = (v_1, v_2)$ no nulos, la condición se reduce a $u_1 v_2 - u_2 v_1 = 0$. El criterio expresa el paralelismo mediante ecuaciones en las componentes y no requiere divisiones, por lo que también se aplica cuando alguna componente es nula. Cuando los vectores dependen de parámetros, se exige que las tres componentes de $\vec{u} \times \vec{v}$ se anulen *a la vez*.

:::dimostrazione
Si $\vec{v} = \lambda\vec{u}$, por linealidad y anticonmutatividad se tiene $\vec{u} \times \vec{v} = \lambda\,(\vec{u} \times \vec{u}) = \vec{0}$. Recíprocamente, supongamos que $\vec{u} \times \vec{v} = \vec{0}$. Por la **identidad de Lagrange**, $(\vec{u} \cdot \vec{v})^2 = \|\vec{u}\|^2\,\|\vec{v}\|^2$. Descomponemos $\vec{v} = \vec{v}_{\parallel} + \vec{v}_{\perp}$ respecto de $\vec{u}$, con $\vec{v}_{\parallel} = \lambda\vec{u}$ y $\lambda = \dfrac{\vec{u} \cdot \vec{v}}{\|\vec{u}\|^2}$. Como $\vec{v}_{\parallel} \cdot \vec{v}_{\perp} = 0$, al desarrollar $\|\vec{v}\|^2 = \|\vec{v}_{\parallel} + \vec{v}_{\perp}\|^2$ se obtiene
$$
\begin{aligned}
\|\vec{v}_{\perp}\|^2 &= \|\vec{v}\|^2 - \lambda^2 \|\vec{u}\|^2 \\[6pt]
&= \|\vec{v}\|^2 - \frac{(\vec{u} \cdot \vec{v})^2}{\|\vec{u}\|^2} \\[6pt]
&= \|\vec{v}\|^2 - \|\vec{v}\|^2 = 0 ,
\end{aligned}
$$
de modo que $\vec{v}_{\perp} = \vec{0}$ y $\vec{v} = \lambda\vec{u}$. El caso del plano se deduce al considerar vectores del espacio con tercera componente nula, cuyo producto vectorial es $(0, 0, u_1 v_2 - u_2 v_1)$.
:::
::::

:::richiamo{titolo="Identidad de Lagrange"}
Para todo par de vectores $\vec{u}$, $\vec{v}$ del espacio se cumple $\|\vec{u} \times \vec{v}\|^2 = \|\vec{u}\|^2\,\|\vec{v}\|^2 - (\vec{u} \cdot \vec{v})^2$.
:::

:::teorema{#punti-allineati titolo="Puntos alineados"}
Tres puntos distintos $A$, $B$ y $C$ están **alineados** si y solo si los vectores $\overrightarrow{AB}$ y $\overrightarrow{AC}$ son paralelos, es decir, si y solo si
$$
\overrightarrow{AB} \times \overrightarrow{AC} = \vec{0} .
$$
Los tres puntos pertenecen a la misma recta exactamente cuando los segmentos $AB$ y $AC$, que tienen en común el extremo $A$, tienen la misma dirección. La condición se deduce entonces del **criterio de paralelismo**. En términos de áreas, los puntos están alineados cuando el triángulo $ABC$ es degenerado, es decir, cuando su área es nula. Para $A = (1, 0, 2)$, $B = (2, 1, 1)$ y $C = (4, 3, -1)$ se tiene $\overrightarrow{AB} = (1, 1, -1)$ y $\overrightarrow{AC} = (3, 3, -3) = 3\,\overrightarrow{AB}$, por lo que los puntos están alineados.
:::

## Producto mixto, volúmenes y coplanaridad

:::definizione{#prodotto-misto titolo="Producto mixto"}
Sean $\vec{u}$, $\vec{v}$ y $\vec{w}$ tres vectores del espacio. El **producto mixto** es el número real $\vec{u} \cdot (\vec{v} \times \vec{w})$. En componentes, por la fórmula del producto vectorial, se tiene
$$
\vec{u} \cdot (\vec{v} \times \vec{w}) =
\begin{vmatrix}
u_1 & u_2 & u_3 \\
v_1 & v_2 & v_3 \\
w_1 & w_2 & w_3
\end{vmatrix} ,
$$
es decir, el determinante de la matriz cuyas filas son las componentes de los tres vectores. Al desarrollarlo por la primera fila se obtiene
$$
\begin{aligned}
\vec{u} \cdot (\vec{v} \times \vec{w})
&= u_1 (v_2 w_3 - v_3 w_2) - u_2 (v_1 w_3 - v_3 w_1) \\[6pt]
&\quad + u_3 (v_1 w_2 - v_2 w_1) .
\end{aligned}
$$
De las propiedades de los determinantes, que se estudian en el tema correspondiente, se deduce que el producto mixto se conserva al permutar cíclicamente los tres vectores y cambia de signo al intercambiar dos de ellos. En símbolos, $\vec{u} \cdot (\vec{v} \times \vec{w}) = \vec{v} \cdot (\vec{w} \times \vec{u}) = -\,\vec{v} \cdot (\vec{u} \times \vec{w})$.
:::

:::esempio{titolo="Cálculo de un producto mixto"}
Para $\vec{u} = (1, 0, 2)$, $\vec{v} = (0, 1, 1)$ y $\vec{w} = (1, 1, 0)$ se tiene $\vec{v} \times \vec{w} = (1 \cdot 0 - 1 \cdot 1,\ 1 \cdot 1 - 0 \cdot 0,\ 0 \cdot 1 - 1 \cdot 1) = (-1, 1, -1)$, por lo que
$$
\vec{u} \cdot (\vec{v} \times \vec{w}) = -1 + 0 - 2 = -3 .
$$
Al desarrollar el determinante se obtiene el mismo valor, $1\,(0 - 1) - 0 + 2\,(0 - 1) = -3$.
:::

::::teorema{#volume-del-parallelepipedo titolo="Volumen del paralelepípedo y del tetraedro"}
Sean $\vec{u}$, $\vec{v}$ y $\vec{w}$ tres vectores del espacio aplicados en el mismo punto. El volumen del paralelepípedo cuyas aristas son los tres vectores es
$$
V = \left| \vec{u} \cdot (\vec{v} \times \vec{w}) \right| ,
$$
y el volumen del tetraedro de vértices $A$, $B$, $C$ y $D$ es
$$
V_{ABCD} = \frac{1}{6}\, \left| \overrightarrow{AB} \cdot \left( \overrightarrow{AC} \times \overrightarrow{AD} \right) \right| .
$$
El valor absoluto es necesario porque el producto mixto puede ser negativo. Su signo indica la orientación de la terna y carece de significado para el volumen.

:::dimostrazione
Si $\vec{v} \times \vec{w} = \vec{0}$, los vectores $\vec{v}$ y $\vec{w}$ son paralelos o alguno de ellos es nulo. Por tanto, el paralelepípedo es degenerado y ambos miembros valen $0$. En caso contrario, se toma como base el paralelogramo de lados $\vec{v}$ y $\vec{w}$, cuya área es $\|\vec{v} \times \vec{w}\|$. El vector $\vec{n} = \vec{v} \times \vec{w}$ es ortogonal a $\vec{v}$ y a $\vec{w}$ y, por tanto, al plano de la base. La altura $h$ es el módulo de la **proyección ortogonal** de $\vec{u}$ sobre la dirección de $\vec{n}$ y viene dada por
$$
h = \left\| \frac{\vec{u} \cdot \vec{n}}{\|\vec{n}\|^2}\, \vec{n} \right\| = \frac{|\vec{u} \cdot \vec{n}|}{\|\vec{n}\|} .
$$
El volumen es el producto del área de la base por la altura, es decir, $\|\vec{n}\| \cdot \dfrac{|\vec{u} \cdot \vec{n}|}{\|\vec{n}\|} = |\vec{u} \cdot (\vec{v} \times \vec{w})|$. La base del tetraedro $ABCD$ es la mitad de la base del paralelepípedo construido sobre $\overrightarrow{AB}$, $\overrightarrow{AC}$ y $\overrightarrow{AD}$, y ambos tienen la misma altura. Como el volumen de una pirámide es un tercio del producto del área de la base por la altura, el volumen del tetraedro es $\dfrac{1}{3} \cdot \dfrac{1}{2} = \dfrac{1}{6}$ del volumen del paralelepípedo.
:::
::::

:::definizione{#vettori-complanari titolo="Vectores coplanarios"}
Tres vectores $\vec{u}$, $\vec{v}$ y $\vec{w}$ se llaman **coplanarios** si, al aplicarlos en el mismo punto, quedan en un mismo plano. Cuatro puntos son coplanarios si existe un plano que los contiene a todos. Tres vectores coplanarios forman un paralelepípedo degenerado, contenido en un plano y, por tanto, de volumen nulo. Esta observación es la base del siguiente criterio.
:::

::::teorema{#criterio-di-complanarita titolo="Criterio de coplanaridad"}
Sean $\vec{u}$, $\vec{v}$ y $\vec{w}$ tres vectores del espacio. Entonces
$$
\vec{u}, \vec{v}, \vec{w} \ \text{coplanarios}
\quad\Longleftrightarrow\quad
\vec{u} \cdot (\vec{v} \times \vec{w}) = 0 .
$$
En consecuencia, cuatro puntos $A$, $B$, $C$ y $D$ son coplanarios si y solo si $\overrightarrow{AB} \cdot \left( \overrightarrow{AC} \times \overrightarrow{AD} \right) = 0$. El criterio reduce el estudio de la coplanaridad al cálculo de un determinante. Si aparece un parámetro, se obtiene una ecuación en ese parámetro.

:::dimostrazione
Si $\vec{v} \times \vec{w} = \vec{0}$, los vectores $\vec{v}$ y $\vec{w}$ son paralelos o alguno de ellos es nulo, por lo que están sobre una misma recta y, junto con $\vec{u}$, están en un mismo plano. El producto mixto también es nulo, así que se cumple la equivalencia. Si $\vec{n} = \vec{v} \times \vec{w} \neq \vec{0}$, los vectores $\vec{v}$ y $\vec{w}$ no son paralelos y determinan un único plano $\pi$ que pasa por el punto de aplicación. Como $\vec{n}$ es ortogonal a $\vec{v}$ y a $\vec{w}$, el plano $\pi$ está formado por los vectores ortogonales a $\vec{n}$. Por tanto, $\vec{u}$ está en $\pi$ si y solo si $\vec{u} \cdot \vec{n} = 0$, es decir, si y solo si el producto mixto es **nulo**.
:::
::::

:::esempio{titolo="Coplanaridad con un parámetro"}
El producto mixto de los vectores $\vec{u} = (1, 1, 0)$, $\vec{v} = (0, 1, 1)$ y $\vec{w} = (1, k, 2)$ es
$$
\begin{vmatrix}
1 & 1 & 0 \\
0 & 1 & 1 \\
1 & k & 2
\end{vmatrix}
= 1\,(2 - k) - 1\,(0 - 1) + 0 = 3 - k ,
$$
de modo que son **coplanarios** si y solo si $k = 3$. En efecto, para $k = 3$ se comprueba que $\vec{w} = (1, 3, 2) = \vec{u} + 2\vec{v}$.
:::
