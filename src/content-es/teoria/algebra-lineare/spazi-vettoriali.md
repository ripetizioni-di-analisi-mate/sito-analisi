---
titolo: "Espacios vectoriales, bases y dimensión"
sommario: "La estructura común a vectores, matrices y polinomios, los subespacios descritos mediante generadores o ecuaciones, las bases, la dimensión y la fórmula de Grassmann para la suma y la intersección."
---

## Espacios vectoriales

:::definizione{#spazio-vettoriale titolo="Espacio vectorial real"}
Un **espacio vectorial real** es un conjunto $V$ dotado de dos operaciones, la suma $V \times V \to V$, $(u, v) \mapsto u + v$, y el producto por un escalar $\mathbb{R} \times V \to V$, $(\lambda, v) \mapsto \lambda v$, tales que para cualesquiera $u, v, w \in V$ y cualesquiera $\lambda, \mu \in \mathbb{R}$ se cumplen las siguientes propiedades.

- La suma es asociativa y conmutativa, es decir, $(u + v) + w = u + (v + w)$ y $u + v = v + u$.
- Existe un vector nulo $0 \in V$ tal que $v + 0 = v$ para todo $v$.
- Cada $v$ tiene un opuesto $-v$ tal que $v + (-v) = 0$.
- Se cumplen las propiedades distributivas $\lambda(u + v) = \lambda u + \lambda v$ y $(\lambda + \mu)v = \lambda v + \mu v$.
- Se cumplen las propiedades de compatibilidad $\lambda(\mu v) = (\lambda\mu)v$ y $1 \cdot v = v$.

Los elementos de $V$ se llaman **vectores** y los números reales se llaman escalares. La definición recoge solo las reglas de cálculo necesarias para hablar de combinaciones lineales, bases y dimensión. Por tanto, cualquier resultado que se demuestre a partir de ellas es válido *a la vez* para las $n$-tuplas, las matrices y los polinomios.
:::

:::esempio{titolo="Los espacios vectoriales del examen"}
- $\mathbb{R}^n$, con la suma y el producto por un escalar definidos componente a componente. Por ejemplo, $(1, 2, 0) + 3\,(0, 1, 1) = (1, 5, 3)$.
- $M_{m,n}(\mathbb{R})$, el espacio de las matrices $m \times n$ con la suma y el producto por un escalar definidos elemento a elemento. El vector nulo es la matriz nula.
- $\mathbb{R}_n[x]$, el espacio de los polinomios de coeficientes reales y grado menor o igual que $n$, incluido el polinomio nulo, con las operaciones habituales de los polinomios.

En $\mathbb{R}_n[x]$ la condición sobre el grado se expresa mediante una desigualdad porque los polinomios de grado *exactamente* $2$ no forman un espacio vectorial. En efecto, la suma $(x^2 + x) + (-x^2) = x$ tiene grado $1$.
:::

:::osservazione{#proprieta-elementari titolo="Reglas de cálculo"}
De los axiomas se deducen las reglas $0 \cdot v = 0$, $\lambda \cdot 0 = 0$ y $(-1)\,v = -v$. Para demostrar la primera escribimos $0 \cdot v = (0 + 0)\,v = 0 \cdot v + 0 \cdot v$. Al sumar a ambos miembros el opuesto de $0 \cdot v$ obtenemos $0 = 0 \cdot v$. También se cumple la ley del producto nulo, según la cual si $\lambda v = 0$, entonces $\lambda = 0$ o $v = 0$. Usaremos estas reglas en todos los cálculos posteriores sin mencionarlas explícitamente.
:::

## Subespacios vectoriales

:::definizione{#sottospazio titolo="Subespacio vectorial"}
Un subconjunto $W \subseteq V$ es un **subespacio vectorial** de $V$ si a su vez es un espacio vectorial con las operaciones de $V$. Todo espacio $V$ contiene los subespacios triviales $\{0\}$ y $V$. En $\mathbb{R}^2$ los demás subespacios son las rectas que pasan por el origen y en $\mathbb{R}^3$ son las rectas y los planos que pasan por el origen, como veremos al calcular la dimensión.
:::

::::teorema{#criterio-sottospazio titolo="Criterio de subespacio"}
Sea $V$ un espacio vectorial y sea $W \subseteq V$. Entonces $W$ es un subespacio de $V$ si y solo si se cumplen simultáneamente las tres condiciones siguientes.
$$
\begin{cases}
0 \in W \\[4pt]
u + v \in W \quad \text{para todo } u, v \in W \\[4pt]
\lambda u \in W \quad \text{para todo } u \in W, \ \lambda \in \mathbb{R}
\end{cases}
$$
El criterio reduce la verificación de los axiomas a tres comprobaciones. Para descartar que $W$ sea un subespacio basta dar un contraejemplo para *una* de las tres condiciones. La más rápida de comprobar es $0 \in W$.

:::dimostrazione
Si $W$ es un subespacio, por definición la suma de elementos de $W$ y el producto de cualquiera de ellos por un escalar pertenecen a $W$. Además, $0 \in W$, ya que para todo $u \in W$ se tiene $0 = 0 \cdot u \in W$. Recíprocamente, si se cumplen las tres condiciones, las dos operaciones de $V$ siguen siendo operaciones en $W$. Las propiedades asociativa, conmutativa, distributiva y de compatibilidad se cumplen en $W$ porque se cumplen en $V$. El vector nulo pertenece a $W$ por la primera condición, y el opuesto de $u \in W$ es $-u = (-1)\,u$, que pertenece a $W$ por la tercera. Por tanto, $W$ es un espacio vectorial.
:::
::::

:::esempio{titolo="Un plano que pasa por el origen"}
$W = \{ (x, y, z) \in \mathbb{R}^3 : x + y - 2z = 0 \}$. El vector nulo satisface la ecuación. Si $u = (u_1, u_2, u_3)$ y $v = (v_1, v_2, v_3)$ pertenecen a $W$, entonces
$$
\begin{aligned}
(u_1 + v_1) + (u_2 + v_2) - 2(u_3 + v_3) &= (u_1 + u_2 - 2u_3) + (v_1 + v_2 - 2v_3) \\[6pt]
&= 0 + 0 = 0 ,
\end{aligned}
$$
por lo que $u + v \in W$. Del mismo modo, $\lambda u_1 + \lambda u_2 - 2\lambda u_3 = \lambda \cdot 0 = 0$, de donde $\lambda u \in W$. Por el **criterio de subespacio**, $W$ **es un subespacio** de $\mathbb{R}^3$.
:::

:::osservazione{#sottospazi-ed-equazioni titolo="Ecuaciones homogéneas y no homogéneas"}
El razonamiento del ejemplo es válido para cualquier sistema lineal homogéneo. El conjunto de soluciones de $A x = 0$, con $A \in M_{m,n}(\mathbb{R})$, es un **subespacio** de $\mathbb{R}^n$, ya que $A0 = 0$, $A(u + v) = Au + Av$ y $A(\lambda u) = \lambda\, Au$. El conjunto de soluciones de un sistema $A x = b$ con $b \neq 0$ *no* es un subespacio porque el vector nulo no satisface el sistema. En el plano, la recta $x - 2y = 0$ es un subespacio, mientras que la recta paralela $x - 2y = -2$ no contiene el origen.

::grafico{f="x/2;x/2+1" punti="0,0,pieno;0,1,vuoto" etichette="2.3,0.6,x − 2y = 0;-3.6,0.2,x − 2y = −2" xmin=-4 xmax=4 ymin=-2.5 ymax=3 uguale=1 titolo="La recta $x - 2y = 0$ pasa por el origen y es un subespacio de $\mathbb{R}^2$. La recta paralela $x - 2y = -2$ (discontinua) no contiene el vector nulo"}

:::

:::attenzione
Un subconjunto puede contener el vector nulo y ser cerrado respecto del producto por un escalar sin ser un subespacio. La unión de los dos ejes de $\mathbb{R}^2$, es decir, $\{ (x, y) : xy = 0 \}$, contiene a $(1, 0)$ y a $(0, 1)$, mientras que su suma $(1, 1)$ no satisface $xy = 0$. Hay que comprobar *todas* las condiciones del criterio, que son tres.

::grafico{curve="t<2.6?t:(t>3.4?0:NaN),t<2.6?0:(t>3.4?t-6:NaN),-2.5,8.5" vettori="0,0,1,0,u;0,0,0,1,v;0,0,1,1,u + v" punti="1,1,vuoto" xmin=-2.5 xmax=2.5 ymin=-2.5 ymax=2.5 uguale=1 titolo="El conjunto $xy = 0$ (en color) es la unión de los dos ejes. Contiene a $u = (1, 0)$ y a $v = (0, 1)$, pero no contiene su suma $u + v = (1, 1)$"}

:::

## Combinaciones lineales y generadores

:::definizione{#combinazione-lineare titolo="Combinación lineal"}
Dados $v_1, \dots, v_k \in V$, una **combinación lineal** de estos vectores es un vector de la forma
$$
\lambda_1 v_1 + \lambda_2 v_2 + \dots + \lambda_k v_k , \qquad \lambda_1, \dots, \lambda_k \in \mathbb{R} .
$$
Los números $\lambda_i$ son los coeficientes de la combinación. Determinar si $v$ es combinación lineal de $v_1, \dots, v_k$ equivale a determinar si un sistema lineal con incógnitas $\lambda_i$ tiene solución. Por ejemplo, $(3, 5) = \lambda_1 (1, 1) + \lambda_2 (1, 2)$ equivale al sistema $\lambda_1 + \lambda_2 = 3$, $\lambda_1 + 2\lambda_2 = 5$, cuya solución es $\lambda_1 = 1$, $\lambda_2 = 2$.
:::

::::teorema{#sottospazio-generato titolo="Subespacio generado"}
Sean $v_1, \dots, v_k \in V$. El conjunto de todas sus combinaciones lineales
$$
\langle v_1, \dots, v_k \rangle = \{ \lambda_1 v_1 + \dots + \lambda_k v_k : \lambda_1, \dots, \lambda_k \in \mathbb{R} \}
$$
es un subespacio de $V$ y es el **menor subespacio** que contiene a $v_1, \dots, v_k$. El subespacio generado por un vector no nulo es la recta que pasa por el origen con esa dirección. En $\mathbb{R}^3$, el subespacio generado por dos vectores no proporcionales es el plano que pasa por el origen y los contiene.

::grafico{f="2*x" vettori="0,0,1,2,v;0,0,-1,-2,−v" punti="0,0,pieno" xmin=-3 xmax=3 ymin=-3.5 ymax=3.5 uguale=1 titolo="El subespacio $\langle v \rangle$ generado por $v = (1, 2)$ es la recta $y = 2x$. Contiene todos los múltiplos $\lambda v$, como $-v = (-1, -2)$"}

:::dimostrazione
La combinación con todos los coeficientes nulos da $0$. La suma de dos combinaciones es la combinación de coeficientes $\lambda_i + \mu_i$ y el producto de una combinación por $c \in \mathbb{R}$ es la combinación de coeficientes $c\lambda_i$. Por tanto, por el **criterio de subespacio**, $\langle v_1, \dots, v_k \rangle$ es un subespacio. Si $U$ es un subespacio que contiene a $v_1, \dots, v_k$, también contiene cada $\lambda_i v_i$ y toda suma de estos vectores, porque es cerrado respecto de las dos operaciones. Así pues, $\langle v_1, \dots, v_k \rangle \subseteq U$.
:::
::::

:::definizione{#sistema-di-generatori titolo="Sistema generador"}
Los vectores $v_1, \dots, v_k$ **generan** $V$ si $\langle v_1, \dots, v_k \rangle = V$, es decir, si todo vector de $V$ es una combinación lineal de ellos. Un espacio que admite un número finito de generadores se llama finitamente generado. Todos los espacios de este tema lo son. Por ejemplo, $(1, 1)$ y $(1, -1)$ generan $\mathbb{R}^2$, ya que para todo $(a, b)$ se cumple
$$
(a, b) = \frac{a + b}{2}\,(1, 1) + \frac{a - b}{2}\,(1, -1) .
$$
El espacio $\mathbb{R}[x]$ de *todos* los polinomios no es finitamente generado. Un conjunto finito de polinomios tiene un grado máximo $d$, de modo que sus combinaciones tienen grado a lo sumo $d$.
:::

:::teorema{#generatori-ridondanti titolo="Eliminación de un generador redundante"}
Sean $v_1, \dots, v_k \in V$. Si $v_k$ es combinación lineal de $v_1, \dots, v_{k-1}$, entonces
$$
\langle v_1, \dots, v_{k-1}, v_k \rangle = \langle v_1, \dots, v_{k-1} \rangle .
$$
En efecto, en cualquier combinación de $v_1, \dots, v_k$ podemos sustituir $v_k$ por su expresión y obtenemos una combinación únicamente de $v_1, \dots, v_{k-1}$. Este teorema permite reducir un sistema generador. Como $(2, 3) = 2\,(1, 0) + 3\,(0, 1)$, se tiene $\langle (1, 0), (0, 1), (2, 3) \rangle = \langle (1, 0), (0, 1) \rangle = \mathbb{R}^2$.
:::

## Dependencia e independencia lineal

:::definizione{#indipendenza-lineare titolo="Vectores linealmente independientes"}
Los vectores $v_1, \dots, v_k \in V$ son **linealmente independientes** si la única combinación lineal que da el vector nulo es aquella en la que todos los coeficientes son nulos, es decir, si
$$
\lambda_1 v_1 + \dots + \lambda_k v_k = 0 \quad \Longrightarrow \quad \lambda_1 = \dots = \lambda_k = 0 .
$$
En caso contrario, son **linealmente dependientes** y una combinación que da el vector nulo con algún coeficiente distinto de cero se llama relación de dependencia. La comprobación consiste en resolver el sistema homogéneo con incógnitas $\lambda_i$. Los vectores son independientes cuando la *única* solución es la nula.
:::

::::teorema{#caratterizzazione-dipendenza titolo="Dependencia y combinaciones lineales"}
Sean $v_1, \dots, v_k \in V$ con $k \geq 2$. Los vectores son linealmente dependientes si y solo si *al menos uno* de ellos es combinación lineal de los demás. De la relación de dependencia $2v_1 - v_2 + 3v_3 = 0$, por ejemplo, se deduce que $v_2 = 2v_1 + 3v_3$.

:::dimostrazione
Si $\lambda_1 v_1 + \dots + \lambda_k v_k = 0$ con un coeficiente $\lambda_j \neq 0$, al dividir por $\lambda_j$ se obtiene
$$
v_j = -\sum_{i \neq j} \frac{\lambda_i}{\lambda_j}\, v_i ,
$$
por lo que $v_j$ es combinación de los demás. Recíprocamente, si $v_j = \sum_{i \neq j} \mu_i v_i$, entonces $\sum_{i \neq j} \mu_i v_i - v_j = 0$ es una combinación que da el vector nulo y en la que el coeficiente de $v_j$ vale $-1 \neq 0$. Por tanto, los vectores son dependientes.
:::
::::

:::osservazione{#casi-particolari-indipendenza titolo="Casos particulares"}
- Un solo vector $v$ es independiente si y solo si $v \neq 0$.
- Dos vectores son dependientes si y solo si son proporcionales.
- Un conjunto que contiene el vector nulo es dependiente, pues $1 \cdot 0 = 0$ es una relación de dependencia.
- Todo subconjunto de un conjunto de vectores independientes está formado por vectores independientes.
:::

:::attenzione
Para tres o más vectores, compararlos dos a dos no basta para decidir. Ningún par de los vectores $(1, 0)$, $(0, 1)$ y $(1, 1)$ es proporcional y, sin embargo, son **dependientes** porque $(1, 1) = (1, 0) + (0, 1)$.

::grafico{vettori="0,0,1,0,u;0,0,0,1,v;0,0,1,1,w" segmenti="1,0,1,1;0,1,1,1" xmin=-0.6 xmax=1.8 ymin=-0.5 ymax=1.6 uguale=1 titolo="El vector $w = (1, 1)$ es la diagonal del paralelogramo de lados $u = (1, 0)$ y $v = (0, 1)$. Como $w = u + v$, los tres vectores son dependientes"}

:::

::::teorema{#indipendenza-e-rango titolo="Independencia y rango"}
Sean $v_1, \dots, v_k \in \mathbb{R}^n$ y sea $A \in M_{n,k}(\mathbb{R})$ la matriz cuyas columnas son estos vectores. Los vectores son linealmente independientes si y solo si $\operatorname{rk} A = k$. En particular, para $k = n$ los vectores son independientes si y solo si $\det A \neq 0$. El rango se calcula mediante la reducción a forma escalonada o mediante menores, como en el tema de sistemas lineales.

:::dimostrazione
La igualdad $\lambda_1 v_1 + \dots + \lambda_k v_k = 0$ es el sistema homogéneo $A \lambda = 0$ con incógnita $\lambda = (\lambda_1, \dots, \lambda_k)$. Por el **teorema de Rouché-Frobenius**, sus soluciones dependen de $k - \operatorname{rk} A$ parámetros libres, por lo que la única solución es la nula si y solo si $\operatorname{rk} A = k$. Para $k = n$ la matriz es cuadrada y $\operatorname{rk} A = n$ equivale a $\det A \neq 0$.
:::
::::

:::richiamo{titolo="Teorema de Rouché-Frobenius (caso homogéneo)"}
Sea $A \in M_{m,k}(\mathbb{R})$. El sistema $A \lambda = 0$ siempre tiene solución y sus soluciones dependen de $k - \operatorname{rk} A$ parámetros libres.
:::

:::esempio{titolo="Tres vectores independientes"}
Los vectores $(1, 2, 0)$, $(0, 1, 1)$ y $(1, 1, 1)$ son **independientes** porque el determinante de la matriz cuyas columnas son estos vectores es distinto de cero, como muestra el cálculo
$$
\begin{vmatrix}
1 & 0 & 1 \\
2 & 1 & 1 \\
0 & 1 & 1
\end{vmatrix}
= 1 \cdot (1 - 1) - 0 + 1 \cdot (2 - 0) = 2 \neq 0 .
$$
:::

::::teorema{#aggiunta-di-un-vettore titolo="Adición de un vector a un conjunto independiente"}
Sean $v_1, \dots, v_k \in V$ linealmente independientes y sea $v \in V$ con $v \notin \langle v_1, \dots, v_k \rangle$. Entonces $v_1, \dots, v_k, v$ son linealmente independientes. El teorema permite ampliar un conjunto independiente añadiendo un vector cada vez y se usa para completar un conjunto independiente hasta obtener una base.

:::dimostrazione
Supongamos que $\lambda_1 v_1 + \dots + \lambda_k v_k + \mu v = 0$. Si fuera $\mu \neq 0$, se tendría $v = -\dfrac{1}{\mu}(\lambda_1 v_1 + \dots + \lambda_k v_k) \in \langle v_1, \dots, v_k \rangle$, en contradicción con la hipótesis. Por tanto, $\mu = 0$. La relación se reduce a $\lambda_1 v_1 + \dots + \lambda_k v_k = 0$ y, como $v_1, \dots, v_k$ son independientes, todos los $\lambda_i$ son nulos.
:::
::::

## Bases y coordenadas

:::definizione{#base titolo="Base"}
Una **base** de $V$ es una familia ordenada $\mathcal{B} = (v_1, \dots, v_n)$ de vectores de $V$ que son linealmente independientes y generan $V$. Las dos condiciones desempeñan funciones distintas. Como los vectores generan $V$, todo vector se puede expresar como combinación de ellos. Como son independientes, esta expresión es única, tal como afirma el teorema de unicidad de las coordenadas.
:::

:::osservazione{#basi-canoniche titolo="Bases canónicas"}
- En $\mathbb{R}^n$ la base canónica está formada por $e_1 = (1, 0, \dots, 0)$, $\dots$, $e_n = (0, \dots, 0, 1)$ y se cumple $(a_1, \dots, a_n) = a_1 e_1 + \dots + a_n e_n$.
- En $M_{m,n}(\mathbb{R})$ la base canónica está formada por las $mn$ matrices $E_{ij}$ que tienen un $1$ en la posición $(i, j)$ y $0$ en las demás.
- En $\mathbb{R}_n[x]$ la base canónica es $(1, x, x^2, \dots, x^n)$, formada por $n + 1$ polinomios.
:::

::::teorema{#unicita-delle-coordinate titolo="Unicidad de las coordenadas"}
Sea $\mathcal{B} = (v_1, \dots, v_n)$ una base de $V$. Entonces todo $v \in V$ se expresa de **una y solo una manera** en la forma
$$
v = a_1 v_1 + \dots + a_n v_n .
$$

:::dimostrazione
La existencia de esta expresión se deduce de que $v_1, \dots, v_n$ generan $V$. Si $v = a_1 v_1 + \dots + a_n v_n = b_1 v_1 + \dots + b_n v_n$, al restar las dos expresiones se obtiene $(a_1 - b_1)\,v_1 + \dots + (a_n - b_n)\,v_n = 0$. Como los vectores de la base son independientes, $a_i - b_i = 0$ para todo $i$, por lo que las dos expresiones coinciden.
:::
::::

:::definizione{#coordinate titolo="Coordenadas respecto de una base"}
Los números $a_1, \dots, a_n$ del teorema de unicidad son las **coordenadas** de $v$ respecto de $\mathcal{B}$ y $(a_1, \dots, a_n) \in \mathbb{R}^n$ es el vector de coordenadas. Respecto de la base canónica, las coordenadas de un vector de $\mathbb{R}^n$ son sus componentes y las coordenadas de $p(x) = 3 - x + 2x^2$ respecto de $(1, x, x^2)$ son $(3, -1, 2)$. Para hallar las coordenadas respecto de otra base se resuelve un sistema lineal. Con $\mathcal{B} = \big( (1, 1), (1, -1) \big)$ se tiene $(5, 1) = 3\,(1, 1) + 2\,(1, -1)$, por lo que las coordenadas de $(5, 1)$ son $(3, 2)$.

::grafico{vettori="0,0,3,3,3b₁;3,3,5,1,2b₂;0,0,5,1,v;0,0,1,1,b₁;0,0,1,-1,b₂" segmenti="0,0,2,-2;2,-2,5,1" xmin=-0.8 xmax=5.8 ymin=-2.6 ymax=3.6 uguale=1 titolo="Respecto de la base formada por $b_1 = (1, 1)$ y $b_2 = (1, -1)$, el vector $v = (5, 1)$ se expresa como $3b_1 + 2b_2$. Sus coordenadas son $(3, 2)$"}

:::

:::osservazione{#calcoli-in-coordinate titolo="Cálculos con coordenadas"}
Fijada una base de $V$, el paso de los vectores a sus coordenadas conserva las sumas, los productos por escalares y las combinaciones lineales. Por tanto, unos vectores de $V$ son independientes si y solo si lo son sus vectores de coordenadas en $\mathbb{R}^n$. Lo mismo ocurre con los generadores. En los cálculos con polinomios o matrices se pasa a las coordenadas respecto de la base canónica y se aplican los métodos de $\mathbb{R}^n$. Los polinomios $1 + x$, $x - x^2$ y $1 + 2x + x^2$ corresponden a los vectores $(1, 1, 0)$, $(0, 1, -1)$ y $(1, 2, 1)$, que son independientes porque el determinante de la matriz cuyas columnas son esos vectores vale $2$. Esta correspondencia es un isomorfismo, concepto que se estudia en el tema de aplicaciones lineales.
:::

## Dimensión

::::teorema{#lemma-di-steinitz titolo="Lema de Steinitz"}
Sea $V$ un espacio generado por $w_1, \dots, w_n$. Entonces todo conjunto de vectores linealmente independientes de $V$ tiene *a lo sumo* $n$ elementos. Por ejemplo, $\mathbb{R}^3$ está generado por los tres vectores de la base canónica, de modo que cuatro vectores de $\mathbb{R}^3$ siempre son dependientes.

:::dimostrazione
Sean $v_1, \dots, v_m \in V$ con $m > n$. Vamos a demostrar que son dependientes. Como los $w_i$ generan $V$, cada $v_j$ se expresa como $v_j = \sum_{i=1}^{n} a_{ij} w_i$. El sistema homogéneo
$$
\sum_{j=1}^{m} a_{ij}\, x_j = 0 , \qquad i = 1, \dots, n ,
$$
tiene $n$ ecuaciones y $m > n$ incógnitas, por lo que admite una solución $(x_1, \dots, x_m)$ no nula. Para esta solución se tiene
$$
\begin{aligned}
\sum_{j=1}^{m} x_j v_j &= \sum_{j=1}^{m} x_j \sum_{i=1}^{n} a_{ij} w_i \\[6pt]
&= \sum_{i=1}^{n} \Big( \sum_{j=1}^{m} a_{ij} x_j \Big) w_i = 0 ,
\end{aligned}
$$
de modo que $v_1, \dots, v_m$ son linealmente dependientes.
:::
::::

:::richiamo{titolo="Sistemas homogéneos con más incógnitas que ecuaciones"}
Un sistema lineal homogéneo de $n$ ecuaciones con $m > n$ incógnitas tiene soluciones no nulas, ya que el rango es a lo sumo $n$ y las soluciones dependen de al menos $m - n \geq 1$ parámetros libres.
:::

::::teorema{#invarianza-della-dimensione titolo="Invariancia del número de elementos de una base"}
Sea $V \neq \{0\}$ un espacio finitamente generado. Entonces $V$ tiene una base y dos bases cualesquiera de $V$ tienen el **mismo número de elementos**. La existencia de una base se deduce del teorema de extracción de una base aplicado a un sistema generador finito.

:::dimostrazione
Sean $(v_1, \dots, v_n)$ y $(w_1, \dots, w_m)$ dos bases de $V$. Los $w_j$ son independientes y los $v_i$ generan $V$, por lo que, según el **lema de Steinitz**, $m \leq n$. Al intercambiar los papeles de las dos bases se obtiene $n \leq m$, de modo que $m = n$.
:::
::::

:::definizione{#dimensione titolo="Dimensión"}
La **dimensión** de $V$, denotada por $\dim V$, es el número de elementos de una base cualquiera. Por convenio, $\dim \{0\} = 0$. De las bases canónicas se deduce que
$$
\dim \mathbb{R}^n = n , \qquad \dim M_{m,n}(\mathbb{R}) = mn , \qquad \dim \mathbb{R}_n[x] = n + 1 .
$$
La dimensión es el número de parámetros libres necesarios para describir un vector del espacio. Una recta que pasa por el origen tiene dimensión $1$ y un plano que pasa por el origen tiene dimensión $2$.
:::

::::teorema{#conseguenze-della-dimensione titolo="Consecuencias de la dimensión"}
Supongamos que $\dim V = n$. Se cumplen las siguientes propiedades.

- Más de $n$ vectores de $V$ son linealmente dependientes.
- Menos de $n$ vectores de $V$ no generan $V$.
- $n$ vectores linealmente independientes forman una base de $V$.
- $n$ vectores que generan $V$ forman una base de $V$.

Las dos últimas propiedades simplifican la comprobación. Para verificar que $n$ vectores de un espacio de dimensión $n$ forman una base, basta comprobar *una sola* de las dos condiciones. Lo habitual es comprobar la independencia mediante el determinante.

:::dimostrazione
Las dos primeras propiedades se deducen del **lema de Steinitz** aplicado a una base de $V$, que está formada por $n$ vectores independientes que generan el espacio. Sean $v_1, \dots, v_n$ independientes. Si no generasen $V$, existiría $v \notin \langle v_1, \dots, v_n \rangle$ y, por el teorema de adición de un vector, $v_1, \dots, v_n, v$ serían $n + 1$ vectores independientes, en contradicción con la primera propiedad. Sean ahora $v_1, \dots, v_n$ generadores. Si fueran dependientes, uno de ellos sería combinación de los demás y, al eliminarlo, $V$ estaría generado por $n - 1$ vectores, en contradicción con la segunda propiedad.
:::
::::

:::richiamo{titolo="Adición de un vector a un conjunto independiente"}
Si $v_1, \dots, v_k$ son linealmente independientes y $v \notin \langle v_1, \dots, v_k \rangle$, entonces $v_1, \dots, v_k, v$ son linealmente independientes.
:::

:::teorema{#dimensione-di-un-sottospazio titolo="Dimensión de un subespacio"}
Supongamos que $\dim V = n$ y sea $W$ un subespacio de $V$. Entonces $\dim W \leq n$ y se cumple $\dim W = n$ si y solo si $W = V$. En efecto, por el lema de Steinitz, todo conjunto de vectores independientes de $W$ tiene a lo sumo $n$ elementos. Si $W \neq \{0\}$, elegimos un conjunto independiente $w_1, \dots, w_m$ de $W$ con $m$ lo mayor posible. Todo $w \in W$ pertenece a $\langle w_1, \dots, w_m \rangle$, pues de lo contrario, por el teorema de adición de un vector, $w_1, \dots, w_m, w$ serían $m + 1$ vectores independientes de $W$. Así pues, $(w_1, \dots, w_m)$ es una base de $W$ y $\dim W = m \leq n$. Si $m = n$, por las consecuencias de la dimensión, $w_1, \dots, w_n$ forman una base de $V$, de modo que $W = V$. Este teorema permite demostrar igualdades entre subespacios, ya que si $U \subseteq W$ y $\dim U = \dim W$, entonces $U = W$.
:::

## Extracción y ampliación de bases

::::teorema{#estrazione-di-una-base titolo="Extracción de una base"}
Sean $v_1, \dots, v_k$ generadores de $V \neq \{0\}$. Entonces se puede elegir entre ellos una base de $V$. En particular, $\dim \langle v_1, \dots, v_k \rangle$ es el número máximo de vectores independientes que se pueden elegir entre $v_1, \dots, v_k$.

:::dimostrazione
Si $v_1, \dots, v_k$ son independientes, ya forman una base. En caso contrario, por el teorema sobre la dependencia y las combinaciones lineales, uno de ellos es combinación de los demás y, por el **teorema de eliminación de un generador redundante**, los restantes siguen generando $V$. Repetimos el procedimiento hasta que los vectores que queden sean independientes. En cada paso el número de vectores disminuye en uno y un solo vector no nulo es independiente, por lo que el procedimiento termina con una base de $V$.
:::
::::

::::teorema{#completamento-a-base titolo="Ampliación de un conjunto independiente hasta obtener una base"}
Supongamos que $\dim V = n$ y sean $v_1, \dots, v_k \in V$ linealmente independientes, con $k < n$. Entonces existen $v_{k+1}, \dots, v_n \in V$ tales que $(v_1, \dots, v_n)$ es una base de $V$. Los vectores que se añaden se pueden elegir entre los de cualquier base prefijada de $V$, por ejemplo, la base canónica.

:::dimostrazione
Sea $(e_1, \dots, e_n)$ una base de $V$. Como $k < n$, por las consecuencias de la dimensión los vectores $v_1, \dots, v_k$ no generan $V$. Si todos los $e_j$ pertenecieran a $\langle v_1, \dots, v_k \rangle$, este subespacio contendría todas sus combinaciones y sería igual a $V$. Por tanto, existe un $e_j \notin \langle v_1, \dots, v_k \rangle$ y, por el **teorema de adición de un vector**, los vectores $v_1, \dots, v_k, e_j$ son independientes. Repetimos el paso hasta tener $n$ vectores independientes, que por las consecuencias de la dimensión forman una base de $V$.
:::
::::

:::osservazione{#metodo-della-riduzione-a-scala titolo="El método de reducción a forma escalonada"}
En $\mathbb{R}^n$, o al trabajar con coordenadas, la extracción y la ampliación se realizan mediante la reducción a forma escalonada.

- Para la **extracción**, escribimos los generadores como *columnas* de una matriz $A$ y reducimos $A$ a forma escalonada. Las columnas de $A$ que corresponden a las columnas con pivote forman una base de $\langle v_1, \dots, v_k \rangle$ y se cumple $\dim \langle v_1, \dots, v_k \rangle = \operatorname{rk} A$. El método es válido porque las operaciones elementales por filas no modifican las soluciones de $A x = 0$, es decir, las relaciones lineales entre las columnas.
- Para la **ampliación**, escribimos los vectores independientes como *filas* y reducimos la matriz a forma escalonada. Después añadimos los vectores de la base canónica $e_j$ correspondientes a las columnas sin pivote. Las operaciones por filas no modifican el subespacio generado por las filas. Las filas de la matriz escalonada, junto con los vectores añadidos, tienen un pivote en cada columna, por lo que forman un conjunto de $n$ vectores independientes y generan $\mathbb{R}^n$. Como las filas de la matriz escalonada generan el mismo subespacio que los vectores iniciales, estos últimos, junto con los vectores añadidos, también generan $\mathbb{R}^n$ y, por las consecuencias de la dimensión, forman una base de ese espacio.
:::

:::esempio{titolo="Extracción mediante reducción a forma escalonada"}
Al escribir los generadores $v_1 = (1, 2, 1)$, $v_2 = (2, 4, 2)$, $v_3 = (0, 1, 1)$ y $v_4 = (1, 3, 2)$ como columnas, obtenemos
$$
\begin{pmatrix}
1 & 2 & 0 & 1 \\
2 & 4 & 1 & 3 \\
1 & 2 & 1 & 2
\end{pmatrix}
\xrightarrow{\substack{R_2 \to R_2 - 2R_1 \\ R_3 \to R_3 - R_1}}
\begin{pmatrix}
1 & 2 & 0 & 1 \\
0 & 0 & 1 & 1 \\
0 & 0 & 1 & 1
\end{pmatrix}
\xrightarrow{R_3 \to R_3 - R_2}
\begin{pmatrix}
1 & 2 & 0 & 1 \\
0 & 0 & 1 & 1 \\
0 & 0 & 0 & 0
\end{pmatrix}
$$
Los pivotes están en las columnas $1$ y $3$, por lo que $(v_1, v_3)$ es una **base** del subespacio generado, cuya dimensión es $2$. Las columnas sin pivote proporcionan las relaciones $v_2 = 2v_1$ y $v_4 = v_1 + v_3$.
:::

:::attenzione
La base se elige entre las columnas de la matriz *inicial*. Las columnas de la matriz escalonada en general no pertenecen al subespacio. Para $\langle (1, 2) \rangle$, la reducción de $\begin{pmatrix} 1 \\ 2 \end{pmatrix}$ da $\begin{pmatrix} 1 \\ 0 \end{pmatrix}$ y $(1, 0)$ no es múltiplo de $(1, 2)$.

::grafico{f="2*x" vettori="0,0,1,2,v;0,0,1,0,e₁" xmin=-2 xmax=2.5 ymin=-2.5 ymax=3 uguale=1 titolo="El subespacio $\langle (1, 2) \rangle$ es la recta $y = 2x$ que contiene a $v = (1, 2)$. El vector $e_1 = (1, 0)$ obtenido al reducir a forma escalonada no pertenece a la recta"}

:::

## Forma paramétrica y forma cartesiana

:::definizione{#forma-parametrica titolo="Forma paramétrica"}
Un subespacio $W = \langle w_1, \dots, w_k \rangle$ de $\mathbb{R}^n$ se describe en **forma paramétrica** mediante la igualdad $x = t_1 w_1 + \dots + t_k w_k$, con $t_1, \dots, t_k \in \mathbb{R}$. Si los generadores son independientes, el número de parámetros es $\dim W$. Por ejemplo, $\{ (s + t, s, t) : s, t \in \mathbb{R} \} = \langle (1, 1, 0), (1, 0, 1) \rangle$ es un plano de $\mathbb{R}^3$.
:::

:::definizione{#forma-cartesiana titolo="Forma cartesiana"}
Un subespacio $W$ de $\mathbb{R}^n$ se describe en **forma cartesiana** como el conjunto de soluciones de un sistema homogéneo $A x = 0$, con $A \in M_{m,n}(\mathbb{R})$. Por el teorema de Rouché-Frobenius se tiene
$$
\dim W = n - \operatorname{rk} A ,
$$
por lo que, si las ecuaciones son independientes, su número es $n - \dim W$. Un plano de $\mathbb{R}^3$ tiene una ecuación, una recta de $\mathbb{R}^3$ tiene dos y un subespacio de dimensión $3$ en $\mathbb{R}^4$ tiene una.
:::

:::osservazione{#da-cartesiana-a-parametrica titolo="De la forma cartesiana a la paramétrica"}
Se resuelve el sistema, se expresan las variables dependientes en función de las libres y se extrae como factor común cada variable libre. Los vectores de sus coeficientes forman una base de $W$. Para el sistema
$$
W :
\begin{cases}
x + y - z = 0 \\[4pt]
y + 2z = 0
\end{cases}
$$
la segunda ecuación da $y = -2z$ y la primera $x = z - y = 3z$, por lo que $(x, y, z) = z\,(3, -2, 1)$ y $W = \langle (3, -2, 1) \rangle$, de dimensión $3 - 2 = 1$.
:::

:::osservazione{#da-parametrica-a-cartesiana titolo="De la forma paramétrica a la cartesiana"}
Sea $W = \langle w_1, \dots, w_k \rangle$ con generadores independientes. Un vector $x$ pertenece a $W$ si y solo si $w_1, \dots, w_k, x$ son dependientes, es decir, si y solo si
$$
\operatorname{rk} \begin{pmatrix} w_1 & \cdots & w_k & x \end{pmatrix} = k .
$$
Se reduce a forma escalonada la matriz de columnas $w_1, \dots, w_k, x$. Las filas cuyas primeras $k$ componentes se anulan dan, en la última columna, las $n - k$ ecuaciones cartesianas. Cuando $k = n - 1$, la condición equivale a que se anule un determinante. Para $W = \langle (1, 0, 2), (0, 1, -1) \rangle$ se obtiene
$$
\begin{vmatrix}
1 & 0 & x \\
0 & 1 & y \\
2 & -1 & z
\end{vmatrix}
= -2x + y + z = 0 ,
$$
es decir, $W : 2x - y - z = 0$. Para comprobarlo, sustituimos los generadores en la ecuación obtenida y verificamos que $2 - 0 - 2 = 0$ y $0 - 1 + 1 = 0$.
:::

## Intersección, suma y fórmula de Grassmann

:::teorema{#intersezione-di-sottospazi titolo="Intersección de subespacios"}
Sean $U$ y $W$ subespacios de $V$. Entonces $U \cap W$ es un subespacio de $V$. En efecto, el vector nulo pertenece a ambos y las sumas y los múltiplos de vectores comunes siguen perteneciendo a ambos, por lo que se aplica el criterio de subespacio. Si $U$ y $W$ están en forma cartesiana, las ecuaciones de $U \cap W$ se obtienen reuniendo en un sistema las ecuaciones de $U$ y las de $W$.
:::

:::attenzione
En general, la unión de dos subespacios *no* es un subespacio. Las rectas $\langle (1, 1) \rangle$ y $\langle (1, -1) \rangle$ de $\mathbb{R}^2$ son subespacios, mientras que su unión no contiene la suma $(1, 1) + (1, -1) = (2, 0)$.
:::

:::definizione{#somma-di-sottospazi titolo="Suma de subespacios"}
Sean $U$ y $W$ subespacios de $V$. Su **suma** es
$$
U + W = \{ u + w : u \in U, \ w \in W \} .
$$
Es el menor subespacio que contiene a $U \cup W$. Si $U = \langle u_1, \dots, u_r \rangle$ y $W = \langle w_1, \dots, w_s \rangle$, entonces $U + W = \langle u_1, \dots, u_r, w_1, \dots, w_s \rangle$, por lo que de la unión de las dos bases se puede extraer una base de la suma.
:::

::::teorema{#formula-di-grassmann titolo="Fórmula de Grassmann"}
Sean $U$ y $W$ subespacios de un espacio $V$ de dimensión finita. Entonces
$$
\dim (U + W) = \dim U + \dim W - \dim (U \cap W) .
$$
La fórmula permite calcular una de las cuatro dimensiones si se conocen las otras tres y sirve para comprobar los cálculos. La suma de dos planos distintos de $\mathbb{R}^3$ que pasan por el origen es $\mathbb{R}^3$, por lo que $\dim (U \cap W) = 2 + 2 - 3 = 1$, es decir, se cortan en una recta.

:::dimostrazione
Sea $(z_1, \dots, z_r)$ una base de $U \cap W$. Por el **teorema de ampliación**, la completamos hasta obtener una base $(z_1, \dots, z_r, u_1, \dots, u_s)$ de $U$ y una base $(z_1, \dots, z_r, w_1, \dots, w_t)$ de $W$, de modo que $\dim U = r + s$ y $\dim W = r + t$. Vamos a demostrar que $\mathcal{B} = (z_1, \dots, z_r, u_1, \dots, u_s, w_1, \dots, w_t)$ es una base de $U + W$. Los vectores de $\mathcal{B}$ generan $U + W$, pues entre ellos hay una base de $U$ y una base de $W$. Para demostrar la independencia, supongamos que
$$
\sum_i a_i z_i + \sum_j b_j u_j + \sum_l c_l w_l = 0 .
$$
El vector $w = \sum_l c_l w_l$ pertenece a $W$ y es igual a $-\sum_i a_i z_i - \sum_j b_j u_j$, que pertenece a $U$. Por tanto, $w \in U \cap W$ y se puede escribir $w = \sum_i d_i z_i$. De $\sum_i d_i z_i - \sum_l c_l w_l = 0$ y de la independencia de los vectores de la base de $W$ se deduce que todos los $c_l$ son nulos. La relación inicial se reduce a $\sum_i a_i z_i + \sum_j b_j u_j = 0$ y de la independencia de los vectores de la base de $U$ se deduce que también los $a_i$ y los $b_j$ son nulos. Por tanto,
$$
\dim (U + W) = r + s + t = (r + s) + (r + t) - r .
$$
:::
::::

:::richiamo{titolo="Ampliación de un conjunto independiente hasta obtener una base"}
Si $\dim V = n$ y $v_1, \dots, v_k \in V$ son linealmente independientes con $k < n$, existen $v_{k+1}, \dots, v_n$ tales que $(v_1, \dots, v_n)$ es una base de $V$.
:::

:::osservazione{#calcolo-di-somma-e-intersezione titolo="Cálculo de la suma y la intersección"}
- Para hallar la **suma**, se reúnen las bases de $U$ y de $W$ y se extrae una base mediante la reducción a forma escalonada. La dimensión $\dim (U + W)$ es el rango de la matriz cuyas columnas son todos los generadores.
- Para hallar la **intersección** cuando ambos subespacios están en forma cartesiana, se reúnen todas las ecuaciones en un sistema.
- Para hallar la **intersección** cuando $U$ está en forma cartesiana y $W = \langle w_1, \dots, w_s \rangle$, se sustituye el vector genérico $t_1 w_1 + \dots + t_s w_s$ en las ecuaciones de $U$ y se obtienen las condiciones sobre los parámetros.

Las dimensiones obtenidas deben satisfacer la fórmula de Grassmann. Para $U : x - z = 0$ y $W : y + z = 0$ en $\mathbb{R}^3$, el sistema de las dos ecuaciones da $x = z$, $y = -z$, por lo que $U \cap W = \langle (1, -1, 1) \rangle$ y $\dim (U + W) = 2 + 2 - 1 = 3$, es decir, $U + W = \mathbb{R}^3$.
:::

## Suma directa

:::definizione{#somma-diretta titolo="Suma directa"}
La suma de dos subespacios $U$ y $W$ es **directa** si $U \cap W = \{0\}$, en cuyo caso se escribe $U \oplus W$. Si además $U \oplus W = V$, los dos subespacios se llaman **suplementarios** en $V$. Por la fórmula de Grassmann, la suma es directa si y solo si $\dim (U + W) = \dim U + \dim W$.
:::

::::teorema{#caratterizzazione-somma-diretta titolo="Unicidad de la descomposición"}
Sean $U$ y $W$ subespacios de $V$. La suma $U + W$ es directa si y solo si todo vector de $U + W$ se puede expresar de **una única manera** como $u + w$ con $u \in U$ y $w \in W$. Por tanto, en la suma directa cada vector tiene dos componentes bien determinadas, una en $U$ y otra en $W$.

::grafico{f="x/2;-x" vettori="0,0,2,1,u;0,0,-1,1,w;0,0,1,2,v" segmenti="2,1,1,2;-1,1,1,2" xmin=-2.5 xmax=3 ymin=-1.5 ymax=2.6 uguale=1 titolo="$\mathbb{R}^2 = U \oplus W$ con $U = \langle (2, 1) \rangle$ y $W = \langle (-1, 1) \rangle$ (discontinua). El vector $v = (1, 2)$ se descompone de una única manera como $u + w$, con $u = (2, 1)$ y $w = (-1, 1)$"}

:::dimostrazione
Supongamos que $U \cap W = \{0\}$ y que $u + w = u' + w'$ con $u, u' \in U$ y $w, w' \in W$. Entonces $u - u' = w' - w$. El primer miembro pertenece a $U$ y el segundo a $W$, de modo que ambos pertenecen a $U \cap W = \{0\}$. Por tanto, $u = u'$ y $w = w'$. Recíprocamente, si la descomposición es única y $v \in U \cap W$, las expresiones $v = v + 0$ y $v = 0 + v$ son dos descomposiciones de $v$, por lo que coinciden y $v = 0$.
:::
::::

:::osservazione{#criterio-dei-supplementari titolo="Criterio para los subespacios suplementarios"}
Supongamos que $\dim V = n$. Entonces $V = U \oplus W$ si y solo si se cumplen a la vez las condiciones
$$
\begin{cases}
U \cap W = \{0\} \\[4pt]
\dim U + \dim W = n
\end{cases}
$$
y esto equivale a decir que al concatenar una base de $U$ con una base de $W$ se obtiene una base de $V$. En efecto, por la fórmula de Grassmann las dos condiciones dan $\dim (U + W) = n$ y, por el teorema de la dimensión de un subespacio, $U + W = V$. En $\mathbb{R}^3$, el plano $U : x + y + z = 0$ y la recta $W = \langle (1, 1, 1) \rangle$ son **suplementarios** porque $(1, 1, 1)$ no satisface la ecuación de $U$ y $2 + 1 = 3$. El suplementario *no* es único, pues $\langle (1, 0, 0) \rangle$ también es suplementario de $U$.
:::

:::esempio{titolo="Matrices simétricas y antisimétricas"}
En $M_n(\mathbb{R})$ sean $S$ el subespacio de las matrices simétricas ($A^T = A$) y $K$ el de las antisimétricas ($A^T = -A$). Toda matriz se descompone como
$$
A = \frac{A + A^T}{2} + \frac{A - A^T}{2} ,
$$
con el primer sumando en $S$ y el segundo en $K$, por lo que $S + K = M_n(\mathbb{R})$. Si $A \in S \cap K$, entonces $A = A^T = -A$, de donde $A = 0$. Por tanto, $M_n(\mathbb{R}) = S \oplus K$. Para $n = 2$ las dimensiones son $\dim S = 3$ y $\dim K = 1$, cuya suma es $4 = \dim M_2(\mathbb{R})$.
:::
