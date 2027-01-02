---
titolo: "Valeurs propres, vecteurs propres et diagonalisation"
sommario: "Calculer les valeurs propres et les sous-espaces propres d’une matrice ou d’un endomorphisme. Déterminer si la matrice est diagonalisable et construire une matrice de passage. Appliquer la diagonalisation au calcul de puissances et à l’étude de matrices à paramètre."
---

## Valeurs propres et vecteurs propres

:::definizione{#autovalore-autovettore titolo="Valeur propre et vecteur propre d’un endomorphisme"}
Soit $V$ un espace vectoriel réel et soit $f : V \to V$ une application linéaire, appelée **endomorphisme** de $V$. Un nombre $\lambda \in \mathbb{R}$ est une **valeur propre** de $f$ s’il existe un vecteur $v \in V$ qui vérifie *simultanément* les deux conditions suivantes
$$
\begin{cases}
v \neq 0 \\[4pt]
f(v) = \lambda v
\end{cases}
$$
et *tout* vecteur $v$ qui possède ces deux propriétés est appelé **vecteur propre** de $f$ associé à la valeur propre $\lambda$. Un vecteur propre est donc un vecteur non nul que $f$ transforme en un multiple de lui-même. La droite $\langle v \rangle$ est ainsi stable par cette application. La condition $v \neq 0$ est indispensable dans la définition, car $f(0) = 0 = \lambda \cdot 0$ pour tout $\lambda$. En revanche, la valeur propre peut être $0$, ce qui se produit exactement lorsque $\ker f$ contient des vecteurs non nuls.
:::

:::definizione{#autovalori-di-una-matrice titolo="Valeur propre et vecteur propre d’une matrice"}
Soit $A \in M_n(\mathbb{R})$. Un nombre $\lambda \in \mathbb{R}$ est une valeur propre de $A$ s’il existe un vecteur colonne $v \in \mathbb{R}^n$, avec $v \neq 0$, tel que $Av = \lambda v$. On dit alors que $v$ est un vecteur propre de $A$ associé à $\lambda$. C’est la définition précédente appliquée à l’endomorphisme $v \mapsto Av$ de $\mathbb{R}^n$. Pour vérifier qu’un vecteur donné est un vecteur propre, on calcule $Av$ et on vérifie que c’est un multiple de $v$. Le coefficient de proportionnalité est la valeur propre.
:::

:::esempio
Laisse-moi.
$$
A = \begin{pmatrix} 4 & 1 \\ 2 & 3 \end{pmatrix}, \qquad v = \begin{pmatrix} 1 \\ 1 \end{pmatrix}, \qquad w = \begin{pmatrix} 1 \\ 0 \end{pmatrix} .
$$
Comme $Av = (5, 5) = 5v$, le vecteur $v$ est un **vecteur propre** de $A$ associé à la valeur propre $5$. D’autre part, $Aw = (4, 2)$ n’est *pas* un multiple de $w$, car le deuxième composant de $w$ est zéro et celui de $Aw$ n’est pas, donc $w$ n’est pas un vecteur propre.

::grafico{vettori="0,0,5,5;0,0,1,1;0,0,1,0,w;0,0,4,2" etichette="1.9,2.6,Av;0.3,0.6,v;2.6,0.8,Aw" segmenti="-0.6,-0.6,5.8,5.8" xmin=-0.8 xmax=6 ymin=-0.8 ymax=6 uguale=1 titolo="$Av = 5v$ reste sur la droite de $v$ (désorcelé) : la direction de $v$ est invariante ; $Aw = (4, 2)$ quitte la droite de $w$, l’axe $x$"}

:::

## Le polynôme caractéristique

:::definizione{#polinomio-caratteristico titolo="Polynôme caractéristique"}
Soit $A \in M_n(\mathbb{R})$. Le **caractéristiques polynômes** de $A$ est
$$
p_A(\lambda) = \det(A - \lambda I_n) ,
$$
un polynôme de degré $n$ dans la variable $\lambda$, avec le coefficient de tête $(-1)^n$. Il est obtenu en soustrayant $\lambda$ de chaque entrée de la diagonale principale et en calculant le déterminant avec les règles du sujet sur les déterminants. Pour $A = \begin{pmatrix} 4 & 1 \\ 2 & 3 \end{pmatrix}$ on obtient $p_A(\lambda) = (4 - \lambda)(3 - \lambda) - 2 = \lambda^2 - 7\lambda + 10$.
:::

::::teorema{#autovalori-e-polinomio-caratteristico titolo="Valeurs propres comme racines du polynôme caractéristique"}
Soit $A \in M_n(\mathbb{R})$ et laisser $\lambda_0 \in \mathbb{R}$. $\lambda_0$ est alors une valeur propre de $A$ *si et seulement si*
$$
p_A(\lambda_0) = \det(A - \lambda_0 I_n) = 0 .
$$
Le théorème réduit la recherche de valeurs propres à résoudre une **équation polynôme** de degré $n$. Pour la matrice de l’exemple $\lambda^2 - 7\lambda + 10 = (\lambda - 2)(\lambda - 5)$ précédent, les valeurs propres sont donc $2$ et $5$. Une matrice d’ordre $n$ a *au plus* des valeurs propres distinctes de $n$, car un polynôme de degré $n$ a au plus des racines $n$.

:::dimostrazione
L’égalité $Av = \lambda_0 v$ est équivalente à $Av - \lambda_0 I_n v = 0$, c’est-à-dire à $(A - \lambda_0 I_n)v = 0$. $\lambda_0$ est donc une valeur propre si et seulement si le système linéaire homogène $(A - \lambda_0 I_n)v = 0$ a une solution $v \neq 0$. Comme la matrice de coefficients est carrée, le critère rappelé ci-dessous ne se produit que si et seulement si $\det(A - \lambda_0 I_n) = 0$.
:::
::::

:::richiamo{titolo="Systèmes homogènes carrés"}
Si $M \in M_n(\mathbb{R})$, le système $Mx = 0$ a des solutions non nulles si et seulement si $\det M = 0$.
:::

:::osservazione{#autovalori-di-matrici-triangolari titolo="Matrices triangulaires et développement suivant une ligne"}
Si $A$ est triangulaire, en particulier diagonale, alors $A - \lambda I_n$ est également triangulaire, et son déterminant est le produit des entrées diagonales :
$$
p_A(\lambda) = (a_{11} - \lambda)(a_{22} - \lambda) \cdots (a_{nn} - \lambda) .
$$
Les valeurs propres d’une **matrice triangulaire** sont donc ses entrées diagonales, chacune comptée autant de fois qu’elle apparaît. Pour $\begin{pmatrix} 2 & 1 \\ 0 & 2 \end{pmatrix}$, la seule valeur propre est $2$, avec $p_A(\lambda) = (2 - \lambda)^2$. Lorsque la matrice n’est pas triangulaire mais qu’elle comporte une ligne ou une colonne dans laquelle toutes les entrées hors-diagone sont nulles, il est pratique de calculer $\det(A - \lambda I_n)$ par **Extension de Laplace** le long de cette ligne ou colonne, puisque le polynôme est alors obtenu déjà partiellement factorisé.
:::

:::teorema{#traccia-e-determinante titolo="Trace, déterminant et valeurs propres"}
Soit $A \in M_n(\mathbb{R})$. Le terme constant de $p_A$ est $p_A(0) = \det A$ et le coefficient de $\lambda^{n-1}$ est $(-1)^{n-1} \operatorname{tr} A$. Pour $n = 2$ on a donc
$$
p_A(\lambda) = \lambda^2 - (\operatorname{tr} A)\, \lambda + \det A .
$$
Si $p_A$ a $n$ racines réelles $\lambda_1, \dots, \lambda_n$, comptées avec leur multiplicité, alors
$$
\begin{aligned}
\operatorname{tr} A &= \lambda_1 + \lambda_2 + \dots + \lambda_n \\[4pt]
\det A &= \lambda_1 \lambda_2 \cdots \lambda_n .
\end{aligned}
$$
La première proposition suit en définissant $\lambda = 0$ et en observant que dans l’expansion de $\det(A - \lambda I_n)$ les puissances $\lambda^n$ et $\lambda^{n-1}$ ne proviennent que du produit des entrées diagonales ; la seconde suit en comparant les coefficients avec $p_A(\lambda) = (\lambda_1 - \lambda) \cdots (\lambda_n - \lambda)$. Les deux égalités servent de **vérifier les calculs** : pour $\begin{pmatrix} 4 & 1 \\ 2 & 3 \end{pmatrix}$, on a $\operatorname{tr} A = 7 = 2 + 5$ et $\det A = 10 = 2 \cdot 5$. Comme $\det A = p_A(0)$, la matrice $A$ est inversible si et seulement si $0$ n’est *pas* une valeur propre de $A$.
:::

## Matrices semblables et endomorphismes

::::teorema{#invarianza-per-similitudine titolo="Des matrices similaires ont la même caractéristique polynôme"}
Soit $A, B \in M_n(\mathbb{R})$ similaire, c’est-à-dire que $B = P^{-1} A P$ pour une matrice inversée $P \in M_n(\mathbb{R})$. Alors
$$
p_B(\lambda) = p_A(\lambda) ,
$$
$A$ et $B$ ont donc la **mêmes valeurs propres**, avec la même multiplicité que les racines, la même trace et le même déterminant. Le théorème permet de définir le polynôme caractéristique d’un endomorphisme et offre un moyen rapide d’exclure que deux matrices sont similaires : si la trace, le déterminant ou les valeurs propres diffèrent, les matrices ne sont pas similaires.

:::dimostrazione
Comme $P^{-1} I_n P = I_n$, on a $B - \lambda I_n = P^{-1} A P - \lambda P^{-1} I_n P = P^{-1}(A - \lambda I_n) P$. Par **multiplicabilité du déterminant**
$$
\det(B - \lambda I_n) = \det(P^{-1}) \det(A - \lambda I_n) \det P = \det(A - \lambda I_n) ,
$$
puisque $\det(P^{-1}) \det P = \det(P^{-1} P) = \det I_n = 1$.
:::
::::

:::richiamo{titolo="Multiplicativité du déterminant"}
Si $A, B \in M_n(\mathbb{R})$, alors $\det(AB) = \det A \cdot \det B$.
:::

:::attenzione
L’inverse du théorème est faux : deux matrices avec la même caractéristique polynôme peuvent ne *pas* être similaires. Les matrices $A = \begin{pmatrix} 2 & 1 \\ 0 & 2 \end{pmatrix}$ et $2I_2$ ont toutes deux des caractéristiques polynômes $(2 - \lambda)^2$ ; cependant $P^{-1}(2I_2)P = 2I_2$ pour chaque $P$ inversible, donc la seule matrice similaire à $2I_2$ est $2I_2$ elle-même, et $A$ **n’est pas similaire** à $2I_2$.
:::

:::osservazione{#autovalori-di-un-endomorfismo titolo="Valeurs propres d’un endomorphisme par l’intermédiaire de la matrice associée"}
Soit $f : V \to V$ un endomorphisme d’un espace de dimension $n$, que $\mathcal{B}$ soit une base de $V$ et que $A = M^{\mathcal{B}}_{\mathcal{B}}(f)$. Puisque la matrice associée cartographie les coordonnées de $v$ aux coordonnées de $f(v)$, l’égalité $f(v) = \lambda v$ est équivalente à l’égalité $AX = \lambda X$ entre les vecteurs de coordonnées. Par conséquent, les valeurs propres de $f$ sont les **valeurs propres de la matrice associée** $A$, et les vecteurs propres de $f$ sont les vecteurs dont les coordonnées sont les vecteurs propres de $A$. Changer la base donne une matrice similaire à $A$, comme le montre le sujet sur les applications linéaires, de sorte que la caractéristique polynôme $p_f = p_A$ ne dépend *pas* de la base choisie. Dans les espaces de polynômes ou de matrices, on choisit la base la plus pratique, par exemple $\{1, x, x^2\}$ en $\mathbb{R}_2[x]$.
:::

:::esempio{titolo="Symétrie par rapport à la bissectrice"}
L’endomorphisme $f(x, y) = (y, x)$ de $\mathbb{R}^2$ a une matrice $A = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ par rapport à la base canonique et $p_A(\lambda) = \lambda^2 - 1$, donc les valeurs propres sont $1$ et $-1$. On a $f(1, 1) = (1, 1)$ et $f(1, -1) = (-1, 1) = -(1, -1)$, donc les vecteurs du bissectrice $y = x$ restent fixes et ceux de la droite $y = -x$ direction inverse. En accord avec la géométrie, $f$ est la **réflexion** sur la droite $y = x$.

::grafico{vettori="0,0,1.5,1.5;0,0,1.5,-1.5,w;0,0,-1.5,1.5,f(w)" etichette="0.55,0.35,u = f(u)" segmenti="-2.4,-2.4,2.4,2.4;-2.4,2.4,2.4,-2.4" xmin=-2.5 xmax=2.5 ymin=-2.2 ymax=2.2 uguale=1 titolo="La réflexion sur $y = x$ : les vecteurs du bissectrice restent fixes (valeur propre $1$), ceux de la droite $y = -x$ sens inverse (valeur propre $-1$)"}

:::

## Espaces propres

:::definizione{#autospazio titolo="Espace propre"}
Soit $A \in M_n(\mathbb{R})$ et soit $\lambda$ une valeur propre de $A$. L’**espace propre** associé à $\lambda$ est
$$
V_\lambda = \{ v \in \mathbb{R}^n : Av = \lambda v \} = \ker(A - \lambda I_n) .
$$
C’est un sous-espace de $\mathbb{R}^n$, car il est le noyau d’une matrice, et il contient tous les vecteurs propres associés à $\lambda$ avec le vecteur nul. Puisque $\lambda$ est une valeur propre, $V_\lambda$ contient un vecteur non nul, donc $\dim V_\lambda \geq 1$. Pour un endomorphisme $f$, la définition est la même, avec $V_\lambda = \ker(f - \lambda \operatorname{id}_V)$.
:::

:::osservazione{#calcolo-degli-autospazi titolo="Calcul d’un espace propre"}
L’espace propre $V_\lambda$ est la solution du système homogène $(A - \lambda I_n)v = 0$. Par le **Théorème de Rouché-Capelli** le système a des paramètres libres de $n - \operatorname{rk}(A - \lambda I_n)$, donc
$$
\dim V_\lambda = n - \operatorname{rk}(A - \lambda I_n) .
$$
Dans les calculs on écrit $A - \lambda I_n$ avec la valeur numérique de $\lambda$, calcule son rang, résout le système et écrit une base de $V_\lambda$. Comme $\det(A - \lambda I_n) = 0$, le rang est *toujours* inférieur à $n$ ; si la réduction de ligne donne le rang $n$, la valeur de $\lambda$ utilisée **n’est pas une valeur propre** et il y a une erreur dans le calcul précédent.
:::

:::esempio{titolo="Espaces propres d’une matrice d’ordre 2"}
Pour $A = \begin{pmatrix} 4 & 1 \\ 2 & 3 \end{pmatrix}$, avec les valeurs propres $2$ et $5$, on a
$$
A - 2I_2 = \begin{pmatrix} 2 & 1 \\ 2 & 1 \end{pmatrix},
\qquad
A - 5I_2 = \begin{pmatrix} -1 & 1 \\ 2 & -2 \end{pmatrix} .
$$
Les deux matrices ont le rang $1$, donc les deux espaces propres ont la dimension $1$. Le premier système réduit à l’équation $2x + y = 0$, le second à l’équation $x = y$, de sorte que
$$
V_2 = \langle (1, -2) \rangle, \qquad V_5 = \langle (1, 1) \rangle .
$$
Les deux espaces propres sont **droites à travers l’origine** et sur chacun d’eux $A$ agit comme multiplication par le scalaire correspondant.

::grafico{f="x;-2*x" vettori="0,0,1,1,u;0,0,1,-2,w" etichette="1.85,1.3,V₅ : y = x;-2.5,2.2,V₂ : y = −2x" xmin=-3 xmax=3 ymin=-3 ymax=3 uguale=1 titolo="Les espaces propres $V_5$ et $V_2$ de $A$ sont deux lignes à travers l’origine, engendrées par $u = (1, 1)$ et par $w = (1, -2)$"}

:::

## Multiplicités algébrique et géométrique

:::definizione{#molteplicita titolo="Multiplicités algébrique et géométrique"}
Soit $\lambda_0$ une valeur propre de $A \in M_n(\mathbb{R})$.

- La **Multiplicité algébrique** $m_a(\lambda_0)$ est la multiplicité de $\lambda_0$ en tant que racine de $p_A$, c’est-à-dire le plus grand entier $m$ tel que $(\lambda - \lambda_0)^m$ divise $p_A(\lambda)$.
- La **Multiplicité géométrique** $m_g(\lambda_0)$ est la dimension de l’espace propre, $m_g(\lambda_0) = \dim V_{\lambda_0} = n - \operatorname{rk}(A - \lambda_0 I_n)$.

La première est lue sur la factorisation du polynôme caractéristique, la seconde nécessite le calcul d’un rang. La diagonalizabilité dépend de la comparaison entre les deux, comme le précise le critère de diagonalizabilité.
:::

::::teorema{#relazione-tra-molteplicita titolo="Relation entre les multiplicités"}
Soit $\lambda_0$ une valeur propre de $A \in M_n(\mathbb{R})$. Alors
$$
1 \leq m_g(\lambda_0) \leq m_a(\lambda_0) .
$$
En particulier, si $m_a(\lambda_0) = 1$ puis $m_g(\lambda_0) = 1$ n’ont pas besoin de calculs, le rang de $A - \lambda_0 I_n$ doit donc être calculé *uniquement* pour les valeurs propres répétées.

:::dimostrazione
Soit $g = m_g(\lambda_0)$. On a $g \geq 1$ parce que $V_{\lambda_0}$ contient un vecteur non nul. Soit $v_1, \dots, v_g$ une base de $V_{\lambda_0}$ ; par la **base extension théorème**, il existe $v_{g+1}, \dots, v_n$ de telle sorte que $v_1, \dots, v_n$ est une base de $\mathbb{R}^n$. La matrice $P$ qui a ces vecteurs comme colonnes est inversible et satisfait $Pe_j = v_j$, où $e_j$ est le vecteur $j$-ème de la base canonique, donc $P^{-1} v_j = e_j$. Pour $j \leq g$ la colonne $j$-th de $P^{-1}AP$ est
$$
P^{-1} A v_j = P^{-1}(\lambda_0 v_j) = \lambda_0 e_j ,
$$
donc
$$
P^{-1} A P = \begin{pmatrix} \lambda_0 I_g & B \\ 0 & C \end{pmatrix}
$$
avec $C \in M_{n-g}(\mathbb{R})$. Élargir $\det(P^{-1}AP - \lambda I_n)$ par expansion de Laplace le long de la première colonne, et répéter l’expansion $g$ fois, on obtient $(\lambda_0 - \lambda)^g \det(C - \lambda I_{n-g})$. Comme $A$ et $P^{-1}AP$ sont similaires, ils ont la même caractéristique polynôme, donc $p_A(\lambda) = (\lambda_0 - \lambda)^g\, p_C(\lambda)$. Il s’ensuit que $(\lambda - \lambda_0)^g$ divise $p_A$, c’est-à-dire $m_a(\lambda_0) \geq g$.
:::
::::

:::richiamo{titolo="Théorème de la base incomplète"}
Si $v_1, \dots, v_g$ sont des vecteurs linéairement indépendants d’un espace $V$ de dimension $n$, il existe $v_{g+1}, \dots, v_n \in V$ de telle sorte que $v_1, \dots, v_n$ est une base de $V$.
:::

:::esempio{titolo="Multiplicités différentes"}
Pour $A = \begin{pmatrix} 2 & 1 \\ 0 & 2 \end{pmatrix}$ on a $p_A(\lambda) = (2 - \lambda)^2$, donc $m_a(2) = 2$. La matrice $A - 2I_2 = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ a le rang $1$, donc $m_g(2) = 2 - 1 = 1$ et $V_2 = \langle (1, 0) \rangle$. L’inégalité $m_g \leq m_a$ peut donc être **strict**. Géométriquement, $A$ cartographie les $e_1 = (1, 0)$ à $(2, 0)$ et $e_2 = (0, 1)$ à $(1, 2)$ : l’axe $x$ est la *seule* droite à travers l’origine cartographiée en lui-même.

::grafico{vettori="0,0,2,0,Ae₁;0,0,1,2,Ae₂;0,0,0,1,e₂" segmenti="-0.6,0,2.8,0" xmin=-0.8 xmax=3 ymin=-0.6 ymax=2.6 uguale=1 titolo="La matrice $A$ double les vecteurs de l’axe des $x$ (espace propre $V_2$) et envoie $e_2$ sur $(1, 2)$, en dehors de sa droite"}

:::

## Indépendance linéaire des vecteurs propres

::::teorema{#autovettori-indipendenti titolo="Vecteurs propres associés à des valeurs propres distinctes"}
Soit $A \in M_n(\mathbb{R})$ et soit $v_1, \dots, v_k$ des vecteurs propres de $A$ associés à des valeurs propres distinctes par paire $\lambda_1, \dots, \lambda_k$. Alors $v_1, \dots, v_k$ est **linéairement indépendant**. Le théorème garantit que les vecteurs propres choisis à partir de différents espaces propres ne produisent pas de dépendances linéaires, et c’est le point de départ du critère de diagonalizabilité.

:::dimostrazione
Nous procédons par récurrence sur $k$. Pour $k = 1$ l’énoncé tient parce que $v_1 \neq 0$. Supposons que l’énoncé est vrai pour les vecteurs propres $k - 1$ et que
$$
c_1 v_1 + c_2 v_2 + \dots + c_k v_k = 0 . \qquad (1)
$$
Multiplier (1) à gauche par $A$ et utiliser $Av_i = \lambda_i v_i$ on obtient $c_1 \lambda_1 v_1 + \dots + c_k \lambda_k v_k = 0$ ; soustraire de cette égalité (1) multiplié par $\lambda_k$ on obtient
$$
c_1 (\lambda_1 - \lambda_k) v_1 + \dots + c_{k-1} (\lambda_{k-1} - \lambda_k) v_{k-1} = 0 .
$$
Par l’hypothèse de récurrence $v_1, \dots, v_{k-1}$ sont indépendants, donc $c_i (\lambda_i - \lambda_k) = 0$ pour $i = 1, \dots, k-1$. Puisque les valeurs propres sont distinctes, $\lambda_i - \lambda_k \neq 0$, donc $c_i = 0$ pour $i < k$. L’équation (1) devient $c_k v_k = 0$ et puisque $v_k \neq 0$ aussi $c_k = 0$.
:::
::::

:::osservazione{#unione-di-basi-di-autospazi titolo="Réunion de bases des sous-espaces propres"}
Soit $\lambda_1, \dots, \lambda_r$ les valeurs propres distinctes de $A$ et choisissez une base de chaque espace propre $V_{\lambda_i}$. Ensuite, l’**Union de ces bases** est un ensemble de vecteurs linéairement indépendants. En effet, dans une combinaison linéaire de tous ces vecteurs qui disparaît, on regroupe les termes associés à chaque valeur propre dans un vecteur $w_i \in V_{\lambda_i}$, et on obtient $w_1 + \dots + w_r = 0$. Si certains $w_i$ étaient non nul, le $w_i$ non nul serait associé à des valeurs propres distinctes avec une somme zéro, en contradiction avec le théorème précédent ; donc chaque $w_i$ est zéro, et puisque $w_i$ est une combinaison linéaire d’une base de $V_{\lambda_i}$, tous les coefficients sont zéro. En particulier, la somme des espaces propres est directe et a une dimension $m_g(\lambda_1) + \dots + m_g(\lambda_r)$.
:::

## Diagonalisabilité

:::definizione{#matrice-diagonalizzabile titolo="Matrice diagonalisable et endomorphisme diagonalisable"}
Une matrice $A \in M_n(\mathbb{R})$ est **diagonalisable** si elle est similaire à une matrice diagonale, c’est-à-dire s’il existe un $P \in M_n(\mathbb{R})$ inversible et un $D$ diagonal de telle sorte que
$$
P^{-1} A P = D .
$$
La matrice $P$ est appelée une **matrice diagonale**. Un endomorphisme $f : V \to V$ est diagonalisable s’il existe une base de $V$ pour laquelle la matrice associée à $f$ est diagonale. Une matrice diagonale décrit un endomorphisme qui s’étend, rétrécit ou retourne chaque axe de coordonnées sans mélanger les coordonnées ; diagonalisant signifie trouver des axes avec cette propriété.
:::

::::teorema{#base-di-autovettori titolo="Diagonalisabilité et bases de vecteurs propres"}
Soit $A \in M_n(\mathbb{R})$. $A$ est alors diagonalisable si et seulement s’il existe une **base des vecteurs propres** de $A$ dans $\mathbb{R}^n$. Dans ce cas, si $v_1, \dots, v_n$ est une telle base avec $Av_j = \lambda_j v_j$, la matrice $P$ avec les colonnes $v_1, \dots, v_n$ satisfait
$$
P^{-1} A P = D = \begin{pmatrix} \lambda_1 & & \\ & \ddots & \\ & & \lambda_n \end{pmatrix} .
$$
Le théorème dit comment $P$ et $D$ sont construits : les colonnes de $P$ sont des vecteurs propres et les entrées diagonales de $D$ sont les valeurs propres correspondantes, dans le même ordre.

:::dimostrazione
Soit $P$ une matrice inversée avec les colonnes $v_1, \dots, v_n$ et soit $D$ diagonale avec les entrées diagonales $d_1, \dots, d_n$. L’égalité $P^{-1}AP = D$ est équivalente à $AP = PD$. La colonne $j$-e de $AP$ est $Av_j$ et la colonne $j$-e de $PD$ est $d_j v_j$, donc $AP = PD$ si et seulement si $Av_j = d_j v_j$ pour chaque $j$. Les colonnes d’une matrice inversible sont non nulles et forment une base de $\mathbb{R}^n$ ; donc $A$ est diagonalisable si et seulement s’il existe une base $v_1, \dots, v_n$ avec $Av_j = d_j v_j$, c’est-à-dire une base de vecteurs propres.
:::
::::

::::teorema{#criterio-di-diagonalizzabilita titolo="Critère de diagonalisabilité"}
Soit $A \in M_n(\mathbb{R})$. $A$ est alors diagonalisable si et seulement si les deux conditions sont remplies
$$
\begin{cases}
p_A \text{ admet } n \text{ racines réelles comptées avec leur multiplicité} \\[4pt]
m_g(\lambda) = m_a(\lambda) \text{ pour chaque valeur propre } \lambda
\end{cases}
$$
Le critère est appliqué en deux étapes. Un facteur le polynôme caractéristique, et s’il y a des racines non réelles la matrice **n’est pas diagonalisable** ; alors, pour chaque valeur propre avec $m_a \geq 2$, on calcule le rang de $A - \lambda I_n$. Les valeurs propres simples ne nécessitent aucun contrôle, car pour elles $m_g = m_a = 1$.

:::dimostrazione
Supposons $P^{-1}AP = D$ avec la diagonale $D$ avec les entrées $d_1, \dots, d_n$. Les matrices $A$ et $D$ sont similaires, donc $p_A(\lambda) = p_D(\lambda) = (d_1 - \lambda) \cdots (d_n - \lambda)$, qui a des racines réelles $n$. Pour une valeur propre $\lambda_0$, la multiplicité $m_a(\lambda_0)$ est le nombre d’indices $j$ avec $d_j = \lambda_0$ ; les colonnes de $P$ avec ces indices sont des vecteurs propres associés à $\lambda_0$ et sont indépendantes, car elles sont des colonnes d’une matrice inversible. C’est pourquoi $m_g(\lambda_0) \geq m_a(\lambda_0)$ et l’égalité découlent de la relation entre les multiples.

Inversement, laissez $\lambda_1, \dots, \lambda_r$ être les valeurs propres distinctes. Puisque $p_A$ a des racines réelles $n$, $m_a(\lambda_1) + \dots + m_a(\lambda_r) = n$, donc par la seconde condition aussi $m_g(\lambda_1) + \dots + m_g(\lambda_r) = n$. Par la remarque sur l’union des bases des espaces propres, l’union des bases des espaces propres se compose de vecteurs $n$ linéairement indépendants, donc il est une base de $\mathbb{R}^n$ fait de vecteurs propres, et $A$ est diagonalisable par le théorème précédent.
:::
::::

:::teorema{#autovalori-distinti titolo="Valeurs propres réelles distinctes"}
Soit $A \in M_n(\mathbb{R})$ avoir $n$ par paire des valeurs propres réelles distinctes. $A$ est alors **diagonalisable**. En effet, chaque valeur propre a $m_a = 1$, donc $m_g = 1$, et les deux conditions du critère sont remplies. La condition est *suffisante* et non *nécessaire* : la matrice $I_n$ est diagonale et a la valeur propre unique $1$.
:::

:::attenzione
Une matrice réelle avec des valeurs propres non réelles n’est pas diagonalisable sur $\mathbb{R}$. Pour $A = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$, qui décrit la rotation par un angle droit, on a $p_A(\lambda) = \lambda^2 + 1$, sans racines réelles : aucune droite à travers l’origine est cartographiée en elle-même, donc **Il n’y a pas de vecteurs propres** dans $\mathbb{R}^2$.

::grafico{vettori="0,0,2,1,v;0,0,-1,2,Av" segmenti="-2.6,-1.3,2.6,1.3" xmin=-2.6 xmax=2.6 ymin=-1.6 ymax=2.6 uguale=1 titolo="La rotation par un angle droit des applications $v = (2, 1)$ à $Av = (-1, 2)$, orthogonale à la droite de $v$ (en pointillés) ; il en est de même pour chaque vecteur non nul"}

:::

:::osservazione{#matrici-simmetriche-diagonalizzabili titolo="Matrices symétriques"}
Chaque **matrice symétrique** réel est diagonalisable, et la matrice diagonale peut être choisie avec des colonnes orthonormales. Ce résultat est le théorème spectral, pour lequel nous nous référons au sujet sur le produit scalaire et le théorème spectral ; dans les exercices, il permet d’affirmer la diagonalizabilité d’une matrice symétrique sans rangs informatiques.
:::

## Matrice diagonale et calcul de puissances

:::osservazione{#procedura-di-diagonalizzazione titolo="Procédure de diagonalisation"}
Pour déterminer si $A \in M_n(\mathbb{R})$ est diagonalisable et, si oui, pour trouver $P$ et $D$, on procède en trois étapes.

- Calculer et facteur $p_A(\lambda)$ ; si elle a des racines non réelles, $A$ n’est pas diagonalisable.
- Pour chaque valeur propre $\lambda$ avec $m_a(\lambda) \geq 2$ calculer $m_g(\lambda) = n - \operatorname{rk}(A - \lambda I_n)$ ; si $m_g < m_a$ pour une certaine valeur propre, la matrice $A$ n’est pas diagonalisable.
- Si tous les contrôles sont effectués, trouvez une base de chaque espace propre, organisez les vecteurs comme colonnes de $P$ et écrivez les valeurs propres correspondantes sur la diagonale de $D$, dans le même ordre.

La matrice $P$ n’est *pas* unique : chaque vecteur propre peut être multiplié par un scalaire non nul et l’ordre des colonnes peut être modifié, à condition que $D$ soit réordonné de la même manière. Comme un contrôle, il est pratique de vérifier l’égalité $AP = PD$, qui évite le calcul de $P^{-1}$.
:::

:::esempio{titolo="Une matrice d’ordre 3 ayant une valeur propre double"}
Laisse-moi.
$$
A = \begin{pmatrix} 3 & 1 & 1 \\ 0 & 2 & 0 \\ 0 & 0 & 2 \end{pmatrix} .
$$
La matrice est triangulaire, donc $p_A(\lambda) = (3 - \lambda)(2 - \lambda)^2$, avec $m_a(3) = 1$ et $m_a(2) = 2$. Pour la double valeur propre, la matrice
$$
A - 2I_3 = \begin{pmatrix} 1 & 1 & 1 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}
$$
a le rang $1$, donc $m_g(2) = 3 - 1 = 2 = m_a(2)$ et $A$ est **diagonalisable**. L’espace propre $V_2$ est le plan $x + y + z = 0$, avec la base $(1, -1, 0)$, $(1, 0, -1)$. Pour $\lambda = 3$, le système $(A - 3I_3)v = 0$ donne $y = 0$ et $z = 0$, donc $V_3 = \langle (1, 0, 0) \rangle$. Il s’ensuit que
$$
P = \begin{pmatrix} 1 & 1 & 1 \\ 0 & -1 & 0 \\ 0 & 0 & -1 \end{pmatrix},
\qquad
D = \begin{pmatrix} 3 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 2 \end{pmatrix} .
$$
:::

:::teorema{#potenze-di-matrici-diagonalizzabili titolo="Puissances d’une matrice diagonalisable"}
Soit $A \in M_n(\mathbb{R})$ diagonalisable, avec les diagonales $P^{-1}AP = D$ et $D$ avec les entrées $\lambda_1, \dots, \lambda_n$. Puis pour chaque entier $k \geq 1$
$$
A^k = P D^k P^{-1},
\qquad
D^k = \begin{pmatrix} \lambda_1^k & & \\ & \ddots & \\ & & \lambda_n^k \end{pmatrix} .
$$
En effet $A = PDP^{-1}$, et dans le produit $A^k = (PDP^{-1})(PDP^{-1}) \cdots (PDP^{-1})$ chaque facteur intérieur $P^{-1}P$ est égal à $I_n$, donc $PD^kP^{-1}$ reste ; la puissance d’une matrice diagonale est calculée en augmentant les entrées diagonales à cette puissance. Le calcul de $A^k$ pour un $k$ générique qui, avec des produits rang par colonne, nécessiterait des multiplications $k - 1$, est donc réduit à **deux produits matriciels**.
:::

:::esempio{titolo="Puissance d’une matrice d’ordre 2"}
Pour $A = \begin{pmatrix} 4 & 1 \\ 2 & 3 \end{pmatrix}$, les espaces propres sont $V_2 = \langle (1, -2) \rangle$ et $V_5 = \langle (1, 1) \rangle$, donc
$$
P = \begin{pmatrix} 1 & 1 \\ -2 & 1 \end{pmatrix},
\qquad
P^{-1} = \frac{1}{3} \begin{pmatrix} 1 & -1 \\ 2 & 1 \end{pmatrix},
\qquad
D = \begin{pmatrix} 2 & 0 \\ 0 & 5 \end{pmatrix} .
$$
Le produit $P D^k P^{-1}$ donne
$$
A^k = \frac{1}{3} \begin{pmatrix} 2^k + 2 \cdot 5^k & 5^k - 2^k \\ 2 \cdot 5^k - 2^{k+1} & 2^{k+1} + 5^k \end{pmatrix} .
$$
Pour $k = 1$, on récupère $A$, ce qui confirme le calcul.
:::

## Matrices dépendant d’un paramètre<span id="matrices-avec-un-paramètre"></span>

:::osservazione{#matrici-con-parametro titolo="Diagonalisabilité selon les valeurs du paramètre"}
Lorsque $A$ dépend d’un paramètre réel $k$, la diagonalizabilité est discutée en suivant le **critère de diagonimétrie** et en distinguant les cas.

- Calculer $p_A(\lambda)$, en essayant du factoriser avec $k$ traité comme une constante ; souvent une expansion Laplace le long d’une ligne avec de nombreux zéros isole immédiatement un facteur.
- Identifier les valeurs de $k$ pour lesquelles certaines racines ne sont pas réelles, et pour celles-ci la matrice n’est pas diagonalisable, et celles pour lesquelles deux valeurs propres coïncident.
- Pour les valeurs de $k$ avec des valeurs propres réelles et distinctes, la matrice est diagonalisable.
- Pour chaque valeur de $k$ avec une valeur propre répétée, remplacez $k$ dans la matrice et calculez $m_g$ par le rang.

Même lorsque les valeurs propres ne dépendent pas de $k$, le rang de $A - \lambda I_n$ peut dépendre de $k$, et la discussion ne concerne *que* le calcul de $m_g$.
:::

:::esempio{titolo="Un paramètre hors diagonale"}
Laisse-moi.
$$
A = \begin{pmatrix} 2 & 0 & k \\ 0 & 1 & 0 \\ 0 & 0 & 2 \end{pmatrix}, \qquad k \in \mathbb{R} .
$$
La matrice est triangulaire, donc pour chaque $k$ les valeurs propres sont $1$, simple, et $2$, avec $m_a(2) = 2$. On a
$$
A - 2I_3 = \begin{pmatrix} 0 & 0 & k \\ 0 & -1 & 0 \\ 0 & 0 & 0 \end{pmatrix} .
$$
Si $k \neq 0$ les deux premières lignes sont indépendantes, le rang est donc $2$, $m_g(2) = 1 < 2$ et $A$ n’est pas diagonalisable. Si $k = 0$ le rang est $1$, donc $m_g(2) = 2$ et $A$, qui dans ce cas est déjà diagonale, est diagonalisable. En conclusion, $A$ est **diagonalisable si et seulement si** $k = 0$.
:::
