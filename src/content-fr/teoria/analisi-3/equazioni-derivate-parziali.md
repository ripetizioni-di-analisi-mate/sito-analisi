---
titolo: "Équations aux dérivées partielles"
sommario: "Classification des équations aux dérivées partielles, méthode des caractéristiques et séparation des variables. Étude des équations de la chaleur, des ondes et de Laplace, puis introduction aux formulations faibles."
---

## Équations et données associées

:::definizione{#classificazione titolo="Équation aux dérivées partielles"}
Une équation différentielle partielle relie une fonction de plusieurs variables à ses dérivées. Il est linéaire si le côté contenant l’inconnu est une combinaison linéaire de la fonction et de ses dérivées, avec des coefficients donnés en fonction des variables indépendantes. Dans deux variables, la partie principale
$$
A u_{xx}+2B u_{xy}+C u_{yy}
$$
est elliptique si $B^2-AC<0$. Il est parabolique si le discriminant est zéro et la matrice principale a rang un, et hyperbolique si le discriminant est positif. La classification est faite séparément à chaque point. Où $A=B=C=0$, tous les termes de deuxième ordre s’annulent. L’équation de Laplace est elliptique, l’équation thermique est parabolique et l’équation d’onde est hyperbolique.

Le type est déterminé par la partie principale, c’est-à-dire par les coefficients des dérivées de l’ordre le plus élevé. Pour formuler un problème, il faut également préciser le domaine et les conditions. Sur un intervalle, l’équation d’onde avec des paramètres fixes nécessite à la fois un déplacement initial et une vitesse initiale. L’équation thermique avec les températures de pointe prescrites nécessite une distribution initiale de la température. Les deux équations ont des ordres différents dans le temps.
:::

:::esempio{titolo="Classification en présence d’une dérivée mixte"}
Pour $u_{xx}+4u_{xy}+u_{yy}=0$, le coefficient de la dérivée mixte est $2B$, donc $B=2$. Il s’ensuit que $B^2-AC=4-1=3>0$ et l’équation sont hyperboliques. La matrice symétrique de la partie principale est
$$
M=\begin{pmatrix}1&2\\2&1\end{pmatrix}.
$$
Les vecteurs $(1,1)$ et $(1,-1)$ sont des vecteurs propres avec des valeurs propres $3$ et $-1$. Chaque vecteur propre donne la direction d’un nouvel axe. Le changement d’axe est orthogonal et préserve les longueurs. Introduisez les nouvelles coordonnées $\xi=\dfrac{x+y}{\sqrt2}$ et $\eta=\dfrac{x-y}{\sqrt2}$, et écrire $v$ pour la fonction dans ces coordonnées. La règle de la chaîne donne
$$
u_{xx}+4u_{xy}+u_{yy}=3v_{\xi\xi}-v_{\eta\eta}.
$$
L’équation transformée a une dérivée d’une seconde avec un coefficient positif et un coefficient négatif. Le critère discriminant détecte la même différence de signes, puisque $\det M=AC-B^2$ est le produit des valeurs propres.

::grafico{uguale=1 nomi="x,y" xmin=-2.4 xmax=2.4 ymin=-2.4 ymax=2.4 vettori="0,0,1.6,1.6,λ=3;0,0,1.6,-1.6,λ=−1" titolo="Dans l’exemple avec une dérivée mixte, les axes principaux sont les diagonales. La forme quadratique est positive sur la première et négative sur la seconde."}

:::

:::osservazione
La classification est locale lorsque les coefficients dépendent de la position. Pour $u_{xx}+x u_{yy}=0$, le discriminant est $-x$. L’équation est elliptique pour $x>0$, hyperbolique pour $x<0$, et parabolique au sens local sur la droite $x=0$, où la partie principale a rang un et l’équation change de type. Dans l’équation de chaleur, la première dérivée est nécessaire même si elle n’apparaît pas dans la matrice des seconds dérivées. Il détermine l’évolution à partir des données initiales.
:::

:::esempio{titolo="Un opérateur sous forme d’évolution"}
Pour l’équation thermique des variables $x$ et $t$, la partie principale de $u_t-\kappa u_{xx}=0$ ne contient que le deuxième dérivée spatial. Sa discriminant est nulle et son rang est unique. Le terme $u_t$ détermine comment la fonction change dans le temps. Par exemple, sur l’intervalle $(0,\pi)$, le profil $\sin x$ a une dérivée $-\sin x$. Si la solution est le produit de ce profil et une fonction du temps, la dérivée de cette fonction dépendante du temps est proportionnelle à sa valeur. Les données initiales déterminent la constante d’intégration dans l’équation de premier ordre résultante. Pour l’équation d’onde, la même procédure donne une équation de second ordre, de sorte que les deux conditions initiales déterminent deux constantes.
:::

## Caractéristiques et transport

::::teorema{#trasporto titolo="L’équation de transport"}
Sur la droite réelle, pour $u_t+c u_x=0$ à vitesse constante $c\in\mathbb R$ et état initial $u(0,x)=f(x)$, avec $f\in C^1(\mathbb R)$, la solution est
$$
u(t,x)=f(x-ct).
$$
Le long de la droite reliant $(0,x-ct)$ à $(t,x)$, la valeur finale peut être calculée à partir des données initiales.

::grafico{nomi="x,t" xmin=-3 xmax=6 ymin=0 ymax=3.2 linee="-2,0 4,3;0,0 6,3;2,0 6,2" punti="0,0,pieno;4,2,pieno" segmenti="4,0,4,2" titolo="Les caractéristiques de $c=2$ sont des droites parallèles. Pour déterminer $u(2,4)$, remonter la droite jusqu’à $t=0$ et lire la valeur initiale en $x_0=0$."}

Si la source $g$ et sa dérivée $\partial_x g$ sont continus, l’équation $u_t+cu_x=g(t,x)$ a la solution classique
$$
u(t,x)=f(x-ct)+\int_0^t g(s,x-c(t-s))\,ds.
$$
Pour prouver les deux formules, intégrer l’équation le long de la même droite, en tenant compte de la source à chaque point.

:::dimostrazione
Correction du paramètre $(t,x)$ et écriture de $s$ pour la variable de temps le long du chemin. La coordonnée spatiale du chemin est $x(s)=x-c(t-s)$, donc $x'(s)=c$. La règle de chaîne identifie la dérivée de $s\mapsto u(s,x(s))$ avec le côté gauche de l’équation. Lorsqu’il n’y a pas de source, la dérivée est zéro et la valeur est constante. Avec une source, la dérivée est égal à $g(s,x(s))$. L’intégration entre $0$ et $t$ donne la formule, avec la valeur initiale évaluée au point avec la coordination spatiale $x-ct$.

Chaque solution classique satisfait cette formule, donc elle prouve également unicité. Pour l’existence, les hypothèses sur $g$ et $\partial_x g$ garantissent que l’intégrale a des premiers dérivées continus. La dérivée temporel donne le terme de point supérieur $g(t,x)$ et une intégrale dans laquelle $-c$ multiplie $\partial_x g$. Le terme $cu_x$ contient la même intégrale avec le signe opposé. Leur somme donne la source, et la valeur à $t=0$ est en accord avec $f$.
:::
::::

:::esempio{titolo="Contribution d’un terme source le long d’une caractéristique"}
Soit $u_t+2u_x=x$ et $u(0,x)=0$. Pour calculer $u(t,x)$, suivez la caractéristique se terminant au point spécifié en arrière. Au moment $s$, sa coordonnée spatiale est $x-2(t-s)$, donc la source prend la valeur $x-2t+2s$ le long du chemin. Intégration des donnes
$$
u(t,x)=\int_0^t(x-2t+2s)\,ds=tx-t^2.
$$
En effet, $u_t=x-2t$ et $2u_x=2t$, donc leur somme est $x$. En utilisant seulement la valeur finale de la source tout au long de l’intégrale, on obtient $tx$, ce qui ne satisfait pas à l’équation.
:::

:::esempio{titolo="Translation d’un profil initial gaussien"}
Pour la vitesse $c=2$ et les données initiales $f(x)=e^{-x^2}$, la solution sans source est $e^{-(x-2t)^2}$. Le profil a toujours une valeur maximale, atteint où $x-2t=0$. Aux points $x=2t\pm d$ à une distance de $d$ par rapport au maximum, sa valeur est $e^{-d^2}$ à chaque fois. Ainsi, le profil change de position tout en conservant sa hauteur et sa largeur.

::grafico{f="exp(-x^2);exp(-(x-2)^2);exp(-(x-4)^2)" nomi="x,u" xmin=-2 xmax=6 ymin=0 ymax=1.17 punti="0,1,pieno;2,1,pieno;4,1,pieno" legenda="u(0,x);u(1,x);u(2,x)" titolo="Pour le transport sans source à vitesse $2$, le pic du profil initial gaussien est à $x=0$, $x=2$ et $x=4$ aux fois $0$, $1$ et $2$. Le profile conserve sa forme."}

:::

:::osservazione
Sur la demi-droite $x>0$ avec vitesse $c>0$, une caractéristique tracée en arrière atteint $t=0$ seulement lorsque $x\ge ct$. Sinon, il atteint $x=0$ au moment $t-\dfrac xc$. Dans ce dernier cas, sa valeur est lue à partir des données prescrites sur les limites d’entrée. Si les données initiales sont $f$ et les données d’entrée sont $h$, les deux branches de la solution sont $f(x-ct)$ et $h(t-\dfrac xc)$, respectivement. La continuité de la droite $x=ct$ nécessite $f(0)=h(0)$. Les premiers dérivées continus à travers la droite nécessitent également $h'(0)=-c f'(0)$, puisque les dérivées temporels des deux branches sont $-c f'(0)$ et $h'(0)$. Les données initiales et les données limites qui conviennent en valeur peuvent donc produire une solution continue avec des dérivées discontinus. La direction des caractéristiques détermine où les données doivent être spécifiées.
:::

:::attenzione
Les données prescrites à une limite de sortie imposeraient une condition supplémentaire aux valeurs arrivant de l’intérieur. Sur la demi-droite positive, pour la vitesse $c=-1$, la fin caractéristique à $(t,x)$ vient du point avec la coordonnée spatiale $x+t$. Les données initiales déterminent donc $u(t,x)=f(x+t)$ jusqu’à la limite. La trace à $x=0$ est $f(t)$, et toute valeur limite prescrite doit être d’accord avec elle. Par exemple, avec les données initiales $f(x)=x$, la trace est $t$, même si le profil initial s’annule à la limite.
:::

## Séparation des variables

:::definizione{#separazione titolo="Fonctions propres et conditions aux limites"}
Pour rechercher des solutions d’une équation linéaire homogène, définissez $u(t,x)=T(t)X(x)$. Sur l’intervalle $(0,L)$ avec des conditions homogènes de dirichlet, le problème spatial est
$$
-X''=\lambda X,\qquad X(0)=X(L)=0.
$$
Les solutions non nulles correspondent à $\lambda_n=\left(\dfrac{n\pi}L\right)^2$ et $X_n(x)=\sin\left(\dfrac{n\pi x}L\right)$, avec $n\ge1$. Pour $\lambda\le0$, les conditions forcent la solution zéro, et pour $\lambda>0$, elles imposent $\sqrt\lambda L=n\pi$.

Élargir les données initiales de cette base, avec les coefficients $b_n=\dfrac2L\int_0^L f(x)\sin\left(\dfrac{n\pi x}L\right)\,dx$. Pour les données de $L^2$, l’expansion converge dans cette norme. La différenciation par terme exige des limites supplémentaires sur les coefficients.
:::

:::osservazione
Multiplier $-X''=\lambda X$ par $\overline X$ et intégrer de $0$ à $L$. Le terme limite s’annule parce que $X$ est zéro aux paramètres, laissant
$$
\int_0^L |X'|^2\,dx=\lambda\int_0^L |X|^2\,dx.
$$
Si $X$ n’est pas zéro, l’intégrale de $|X'|^2$ est positive, car une solution constante satisfaisant les deux conditions limites devrait s’annuler. Donc $\lambda>0$. Nous pouvons donc résoudre l’équation en utilisant des sinus et des cosinus. La condition à zéro élimine le cosinus. La condition à $L$ sélectionne les fréquences pour lesquelles le sinus s’annule également.

::grafico{f="sin(pi*x)+0*sqrt(x*(1-x));sin(2*pi*x)+0*sqrt(x*(1-x));sin(3*pi*x)+0*sqrt(x*(1-x))" nomi="x,X" xmin=0 xmax=1 ymin=-1.22 ymax=1.22 punti="0,0,pieno;1,0,pieno" legenda="\sin(\pi x);\sin(2\pi x);\sin(3\pi x)" titolo="Sur $[0,1]$, les trois premières fonctions propres du problème de Dirichlet s’annulent aux deux extrémités. Elles possèdent respectivement zéro, un et deux nœuds intérieurs."}

:::

:::esempio{titolo="Conditions aux limites non homogènes"}
Pour l’équation de chaleur sur $(0,L)$ avec des températures fixes $A$ à gauche et $B$ à droite, définissez $w=u-p$, où $p(x)=A+(B-A)\dfrac{x}{L}$. Le profil $p$ a une dérivée de zéro seconde et satisfait aux deux conditions limites. Ainsi, $w$ satisfait à la même équation avec des conditions de limite homogènes et des données initiales $f-p$. Après avoir étendu $f-p$ dans une série sinus, ajoutez $p$ en arrière. La séparation des variables doit être appliquée aux données ajustées, puisque chaque sinus s’annule aux points d’arrêt et qu’une somme de modes réguliers de chaleur conserve cette valeur.
:::

:::esempio{titolo="Fonctions propres à dérivée nulle aux extrémités"}
Si les paramètres de l’intervalle sont isolés, les conditions homogènes sont $X'(0)=X'(L)=0$. Pour $\lambda>0$, écrivez $X$ comme une combinaison de sinus et de cosinus. La condition à zéro élimine le sinus. La dérivée de le cosinus doit également s’annuler à $L$, de sorte que les fréquences positives sont à nouveau $\dfrac{n\pi}{L}$ avec $n\ge1$. Il y a aussi la valeur propre $\lambda=0$. Dans ce cas, $X''=0$ et les conditions forcent la pente à être nulle, laissant les fonctions constantes. Pour $\lambda<0$, l’identité intégrale obtenue par intégration par des pièces exclut les solutions non nulles, puisque $X'=0$ fait s’annuler le terme de frontière. Le mode constant a un facteur de temps constant dans l’équation de chaleur. Ce mode représente la moyenne initiale, qui est conservée parce que le flux à travers les deux paramètres est zéro.
:::

## L’équation de la chaleur

::::teorema{#calore titolo="L’équation de la chaleur sur un intervalle"}
Pour $u_t=\kappa u_{xx}$ avec $\kappa>0$, $0<x<L$, $u(t,0)=u(t,L)=0$ et $u(0,x)=f(x)$, la solution pour $f\in L^2(0,L)$ est
$$
u(t,x)=\sum_{n=1}^{\infty}b_n
e^{-\kappa\left(\frac{n\pi}L\right)^2t}
\sin\left(\frac{n\pi x}L\right).
$$
La série converge vers les données initiales de $L^2$ sous la forme de $t\downarrow0$ et est lisse pour $t>0$. Chaque mode satisfait $T_n'=-\kappa\lambda_nT_n$ et se désintègre donc de façon exponentielle. Pour $L=\pi$ et $f=\sin(2x)$, nous obtenons $e^{-4\kappa t}\sin(2x)$.

Pour une solution classique réelle suffisamment régulière jusqu’aux paramètres, l’intégration par parties donne
$$
\frac d{dt}\frac12\int_0^L u^2\,dx
=-\kappa\int_0^L u_x^2\,dx.
$$
L’énergie est décroissante au sens large. L’application de l’identité à la différence de deux solutions avec les mêmes données donne un caractère unique dans la classe de solutions pour lesquelles l’identité énergétique est détenue et les données initiales sont atteintes en règle.

:::dimostrazione
La séparation des variables transforme l’équation en une suite de problèmes scalaires. L’orthogonalité des sinus détermine le coefficient initial pour chaque problème. A chaque moment strictement positif, l’exponentiel multiplie les coefficients de Fourier par un facteur qui se désintègre plus rapidement que toute puissance inverse de l’indice. Les coefficients des données initiales sont limités parce que leurs carrés sont sommables. Chaque dérivée spatial ou temporel introduit au maximum une puissance de l’indice. Ainsi, pour les temps minorés par une constante strictement positive, la série obtenue converge uniformément et l’équation peut être vérifiée terme à terme.

Pour vérifier l’état initial, la norme carrée de la différence entre la solution et les données est la somme des grandeurs carrées des coefficients de différence multipliés par $\dfrac L2$. Chaque coefficient tend vers zéro, et sa norme est limitée par celle du coefficient initial correspondant. Les grandeurs carrées des coefficients initiaux sont sommables, de sorte que la norme de la différence tend vers zéro. Pour l’identité énergétique, multipliez l’équation par $u$ et intégrez par des parties dans l’espace. Le terme limite s’annule parce que $u$ est zéro aux deux paramètres.
:::
::::

:::esempio{titolo="Deux modes et effet de la fréquence"}
Sur $(0,\pi)$ avec $\kappa=1$ et données initiales $f(x)=\sin x+\sin(3x)$, les coefficients sont $b_1=b_3=1$. La solution est $e^{-t}\sin x+e^{-9t}\sin(3x)$. Après le temps $t=\dfrac14$, le premier coefficient est $e^{-\dfrac14}$ et le troisième est $e^{-\dfrac94}$. Le rapport des deux amplitudes est $e^{-2}$. Cette différence explique pourquoi les fréquences spatiales plus élevées sont amorties plus rapidement. À $x=\dfrac\pi2$, les deux modes ont des valeurs initiales opposées, de sorte que leur somme est nulle au temps zéro. Pour $t>0$, nous avons $e^{-t}-e^{-9t}>0$ car l’amplitude du troisième mode est plus petite que celle du premier. La valeur au centre change parce que les taux de désintégration diffèrent. Les zéros de chaque composant restent fixes.

::grafico{f="sin(x)+sin(3*x);exp(-0.25)*sin(x)+exp(-2.25)*sin(3*x);exp(-1)*sin(x)+exp(-9)*sin(3*x)" xmin=0 xmax=3.14159265 ymin=-0.45 ymax=2 nomi="x,u" legenda="u(0,x);u(\frac14,x);u(1,x)" titolo="Pour la donnée initiale $\sin x+\sin(3x)$, les profils aux instants $0$, $\dfrac14$ et $1$ montrent la décroissance rapide du troisième mode."}

:::

:::osservazione
L’énergie dans l’estimation est la moitié de la norme carrée de la solution. Le flux limite ne contribue pas à la dérivée de l’énergie parce que $u$ s’annule aux paramètres. Pour le mode unique de la fréquence $n$, l’énergie est égale à $\dfrac L4 b_n^2 e^{-2\kappa\lambda_n t}$. Le taux de désintégration de l’énergie est le double du taux de désintégration du coefficient de mode.
:::

:::osservazione
La désintégration de la solution entière avec des valeurs de point d’arrêt nulles peut être estimée en utilisant seulement la plus petite valeur propre. Chaque mode satisfait $e^{-\kappa\lambda_nt}\le e^{-\kappa\lambda_1t}$. L’identité de Parseval donne alors
$$
\|u(t,\cdot)\|_{L^2(0,L)}\le e^{-\kappa\lambda_1t}\|f\|_{L^2(0,L)}.
$$
Si le premier coefficient est zéro, la valeur propre du mode le plus bas réellement présent peut être utilisée à la place. Par exemple, avec les données initiales $\sin(2x)$ sur $(0,\pi)$, le taux dans l’estimation est $4\kappa$. Pour les paramètres isolés, le mode constant a une valeur propre nulle, de sorte que l’estimation de la désintégration exponentielle s’applique à la différence entre la solution et sa moyenne.
:::

## L’équation des ondes

::::teorema{#onde titolo="Formule de d’Alembert et modes sur un intervalle"}
Sur la droite réelle, pour $u_{tt}=c^2u_{xx}$ avec $c>0$, $u(0,x)=f(x)$ et $u_t(0,x)=g(x)$, où $f\in C^2$ et $g\in C^1$,
$$
u(t,x)=\frac{f(x-ct)+f(x+ct)}2+
\frac1{2c}\int_{x-ct}^{x+ct}g(s)\,ds.
$$
La formule utilise le déplacement initial évalué en deux points et la vitesse initiale intégrée entre eux.

::grafico{nomi="x,t" uguale=1 xmin=-4 xmax=4 ymin=0 ymax=3.6 poligoni="-3,0 3,0 0,3" linee="-3,0 0,3 3,0" punti="-3,0,pieno;3,0,pieno;0,3,pieno" titolo="Pour $c=1$, la valeur à $(x,t)=(0,3)$ dépend de $f$ aux deux paramètres $-3$ et $3$ et de $g$ tout au long de l’intervalle $[-3,3]$."}

Sur un intervalle avec des paramètres fixes,
$$
u(t,x)=\sum_{n=1}^{\infty}
\left[a_n\cos(\omega_nt)+\frac{g_n}{\omega_n}\sin(\omega_nt)\right]
\sin\left(\frac{n\pi x}L\right),
\quad \omega_n=\frac{cn\pi}L,
$$
où $a_n,g_n$ est le coefficient de Fourier du déplacement initial et de la vitesse. Pour les sommes finies, la formule donne une solution classique. Si le déplacement initial appartient à $H_0^1(0,L)$ et la vitesse à $L^2(0,L)$, la série donne une solution énergétique. Ses sommes partielles convergent en $H_0^1$ et leurs dérivées temporels convergent en $L^2$, uniformément sur chaque intervalle de temps compact. En effet, l’énergie d’une queue de l’expansion est limitée par la somme des énergies initiales de ses modes, qui tend vers zéro par l’identité de Parseval. L’équation tient dans le sens faible comme limite des équations pour les sommes partielles.

L’énergie $\dfrac12\int_0^L(u_t^2+c^2u_x^2)\,dx$ est constante pour les solutions classiques réelles avec des paramètres fixes.

:::dimostrazione
Sur la droite, utiliser les coordonnées caractéristiques $\xi=x-ct$ et $\eta=x+ct$. La règle de chaîne donne $u_{tt}-c^2u_{xx}=-4c^2v_{\xi\eta}$, où $v$ est la solution exprimée dans les nouvelles coordonnées. Comme $v_{\xi\eta}=0$, la dérivée par rapport à $\xi$ dépend uniquement de $\xi$. L’intégration donne la somme $F(\xi)+G(\eta)$. Le déplacement initial impose $F+G=f$. La vitesse initiale impose $-cF'+cG'=g$. L’ajout et la soustraction des deux relations pour les dérivées donne $F'=\dfrac12 f'-\dfrac1{2c}g$ et $G'=\dfrac12 f'+\dfrac1{2c}g$. Choisir le même point de départ pour les deux primitives de $g$. Les constantes restantes s’élèvent à zéro parce que $F+G=f$. Cela laisse l’intégrale de $g$ entre les deux paramètres caractéristiques.

Sur un intervalle, pour chaque mode spatial de valeur propre $\lambda_n$, le coefficient de temps satisfait à l’équation oscillatrice avec la fréquence angulaire $c\sqrt{\lambda_n}$. Sa valeur et sa dérivée à zéro déterminent les facteurs cosinus et sinus, respectivement. Pour obtenir le bilan énergétique sur l’intervalle, utilisez l’équation et intégrez-le par des parties dans l’espace.
:::
::::

:::esempio{titolo="Contribution d’une vitesse initiale non nulle"}
Avec $f=0$, $g(x)=x$, et la vitesse de propagation $c>0$, la formule d’Alembert donne
$$
u(t,x)=\frac{(x+ct)^2-(x-ct)^2}{4c}=xt.
$$
Ce résultat satisfait $u_{tt}=c^2u_{xx}$ parce que les deux deuxièmes dérivées s’annulent. Elle satisfait également aux critères $u(0,x)=0$ et $u_t(0,x)=x$. Dans l’expression originale, le diviseur $2c$ tient compte de la largeur $2ct$ de l’intervalle. Plus précisément, l’intégrale de la vitesse initiale est la largeur de l’intervalle multipliée par sa valeur moyenne, qui est ici $x$.
:::

:::esempio{titolo="Deux profils se propageant en sens opposés"}
Pour $c=1$, déplacement initial $f(x)=e^{-x^2}$ et vitesse initiale zéro, la formule d’Alembert donne la moyenne de $e^{-(x-t)^2}$ et $e^{-(x+t)^2}$. Le premier Gaussian est centré sur $t$ et le second sur $-t$. Avec l’augmentation du temps, leurs centres se séparent et chaque composant conserve sa forme. À l’origine, la somme pondérée est égale à $e^{-t^2}$ et diminue pour $t>0$.

::grafico{f="exp(-x^2);0.5*(exp(-(x-2)^2)+exp(-(x+2)^2))" xmin=-5 xmax=5 ymin=0 ymax=1.16 nomi="x,u" legenda="u(0,x);u(2,x)" titolo="Pour l’équation d’onde avec $c=1$, déplacement initial gaussien et vitesse initiale nulle, le profil au temps $2$ est la moyenne de deux gaussiens déplacés dans des directions opposées."}

:::

:::osservazione
Pour obtenir la conservation de l’énergie sur l’intervalle avec des paramètres fixes, différencier en fonction du temps et intégrer $c^2\int u_xu_{xt}\,dx$ par parties en fonction de $x$. Le terme limite s’annule parce que $u_t=0$ aux points où $u$ est fixé à zéro pour tous les temps. Le reste de l’intégrale annule $\int u_tu_{tt}\,dx$ par l’équation. Même lorsque le mode passe par la configuration $u=0$, l’énergie est conservée car à cet instant, tout est dans le terme contenant $u_t$.
:::

:::esempio{titolo="Propagation à partir d’un intervalle borné"}
Si le déplacement initial et la vitesse s’annulent en dehors de $[-a,a]$, la solution s’annule pour $|x|>a+ct$ au moment $t\ge0$. En effet, l’intervalle $[x-ct,x+ct]$ se trouve à droite de $a$ lorsque $x>a+ct$, et à gauche de $-a$ lorsque $x<-a-ct$. Dans les deux régions, les valeurs de déplacement aux points de référence et la contribution de la vitesse s’annulent donc. Si l’intervalle se croise avec $g$ alors qu’aucun des deux paramètres ne se trouve dans le support de $f$, la vitesse initiale peut produire une solution non nulle même si la contribution directe du déplacement s’annule.
:::

## Équation de Laplace et problèmes de Dirichlet

::::teorema{#laplace-edp titolo="Équation de Laplace et unicité de la solution"}
Une fonction $C^2$ est harmonique si $\Delta u=0$. Sur un domaine borné, une fonction harmonique réelle continue jusqu’à la limite a un maximum et un minimum sur la fermeture égal à son maximum et un minimum sur la limite. Ce principe donne un caractère unique au problème de Dirichlet dans cette classe de fonctions.

Dans le rectangle $0<x<\pi$, $0<y<H$, avec la valeur limite $\sin(nx)$ sur le bord supérieur et zéro sur les bords restants, fixer un entier $n\ge1$. La solution est
$$
u(x,y)=\frac{\sinh(ny)}{\sinh(nH)}\sin(nx).
$$
En effet, $u_{xx}=-n^2u$, $u_{yy}=n^2u$ et les valeurs limites sont en accord avec les données prescrites. Dans le disque unitaire, les données de limite $\cos(n\theta)$, avec $n$ un entier positif, donnent $u(r,\theta)=r^n\cos(n\theta)$.

:::dimostrazione
Pour prouver le principe maximum, ajoutez à $u$ une petite fonction quadratique qui rend le Laplacien strictement positif. Dans la dimension $d$, le Laplacien de $u(x)+\varepsilon|x|^2$ est égal à $2d\varepsilon$. Au maximum intérieur, tous les dérivées secondaires purs seraient non positifs, de sorte que leur somme serait également non positive. La fonction perturbée doit donc atteindre son maximum sur la frontière. Comme le domaine est limité, la perturbation tend uniformément à zéro comme $\varepsilon\downarrow0$. Cela donne le principe maximum. Appliquer sur $-u$ pour obtenir le principe minimum. La différence entre deux solutions avec les mêmes données s’annule sur la frontière, donc son maximum et son minimum sont nuls et les solutions coïncident.
:::
::::

:::esempio{titolo="Prolongement de données sinusoïdales du bord vers l’intérieur du domaine"}
Dans le rectangle, des conditions homogènes sur les côtés sélectionnent les modes sinusoïdaux. Les données sur le bord supérieur sélectionnent le mode $X(x)=\sin(nx)$. L’équation elliptique donne $Y''=n^2Y$. La valeur zéro sur le bord inférieur sélectionne $\sinh(ny)$, et la valeur prescrite en haut détermine le facteur $\dfrac1{\sinh(nH)}$. Si deux modes sont prescrits sur le bord supérieur, chacun acquiert son propre facteur et leurs solutions ajoutent par linéarité. Pour $0<y<H$ fixe, le rapport $\dfrac{\sinh(ny)}{\sinh(nH)}$ se désintègre de façon exponentielle dans $n$. Ainsi, les oscillations à haute fréquence imposées sur le bord supérieur affectent principalement les points proches de ce bord.

::grafico{f="sinh(x)/sinh(1);sinh(3*x)/sinh(3)" xmin=0 xmax=1 ymin=0 ymax=1.15 nomi="y,Y" punti="0,0,pieno;1,1,pieno" legenda="\dfrac{\sinh y}{\sinh 1};\dfrac{\sinh(3y)}{\sinh 3}" titolo="Dans le rectangle de hauteur $1$, les facteurs verticaux du premier et du troisième modes sont tous deux égaux à $1$ au bord supérieur. Le troisième se décompose plus rapidement avec la distance dans le rectangle."}

:::

:::esempio{titolo="Données au bord d’un disque comportant deux fréquences"}
Précisez $1+2\cos\theta-\sin(3\theta)$ sur le cercle. Le terme constant s’étend comme une fonction constante. En coordonnées polaires, pour un mode non constant, le Laplacien contient le seconde dérivée radial, le première dérivée radial divisé par le rayon, et le seconde dérivée angulaire divisé par le rayon carré. Pour un mode de commande $n$, les trois termes annulent avec le facteur radial $r^n$. Pour les données de l’énoncé, on obtient
$$
u(r,\theta)=1+2r\cos\theta-r^3\sin(3\theta).
$$
Le troisième mode est régulier même à l’origine, car $r^3\sin(3\theta)$ est la partie imaginaire de $(x+iy)^3$, à savoir $3x^2y-y^3$. La fonction résultante est harmonique sur tout le disque et prend les valeurs prescrites sur le cercle.
:::

## Équation de Poisson et solutions faibles

:::definizione{#debole titolo="Dérivées faibles et espace H¹"}
Soit $\Omega$ un sous-ensemble ouvert de $\mathbb R^d$ et laissez $u\in L^1_{\mathrm{loc}}(\Omega)$. Une fonction $v\in L^1_{\mathrm{loc}}(\Omega)$ est la dérivée faible $\partial_j u$ si
$$
\int_\Omega u\,\partial_j\varphi\,dx=-\int_\Omega v\varphi\,dx
\qquad\text{pour tout }\varphi\in C_c^\infty(\Omega).
$$
L’espace $H^1(\Omega)$ est composé de fonctions $L^2$ dont les premiers dérivées faibles appartiennent tous à $L^2$. La norme carrée est $\int(|u|^2+|\nabla u|^2)$. L’espace $H_0^1$ est la fermeture des fonctions lisses et compactes dans cette norme. Pour $-\,\Delta u=f$ avec des données $f\in L^2(\Omega)$ et zéro limite, la formulation faible cherche $u\in H_0^1(\Omega)$ de telle sorte que
$$
\int_\Omega\nabla u\cdot\nabla v\,dx=\int_\Omega fv\,dx
\qquad \text{pour tout }v\in H_0^1(\Omega).
$$
Ceci s’ensuit en multipliant l’équation par une fonction d’essai et en intégrant par des parties. Seuls les premiers dérivées de $u$ et de la fonction d’essai entrent dans la formulation.
:::

:::esempio{titolo="Une fonction présentant un point anguleux et admettant une dérivée faible"}
Pour $u(x)=|x|$ sur $(-1,1)$, diviser l’intégrale en deux parties et intégrer par parties sur chacune. Les termes de la limite extérieure s’annulent à cause du support de la fonction d’essai. Les termes à zéro annulent parce que les valeurs partiales de $u$ sont d’accord. La dérivée faible est égal à $-1$ à gauche et $1$ à droite et appartient à $L^2(-1,1)$. D’où la fonction se trouve dans $H^1(-1,1)$. La répétition de la procédure sur la dérivée donne une contribution concentrée à zéro, égale au double de la valeur de la fonction d’essai là. Cela ne peut être représenté par une fonction dans $L^2$. Par conséquent, $u$ n’appartient pas à $H^2(-1,1)$.

::grafico{f="abs(x)" nomi="x,u" xmin=-1 xmax=1 ymin=0 ymax=1.16 punti="0,0,pieno" vettori="-0.85,0.85,-0.45,0.45,−1;0.45,0.45,0.85,0.85,+1" titolo="La dérivée faible de $|x|$ vaut $-1$ à gauche et $1$ à droite. L’absence de dérivée classique en un seul point n’empêche pas l’appartenance à $H^1$."}

:::

:::attenzione
Un saut entre les valeurs unilatérales produit un terme supplémentaire sur l’intégration par parties. Sur $(-1,1)$, considérer la fonction indicateur de l’intervalle $(0,1)$. Sa dérivée classique est zéro sur les deux intervalles ouverts séparés par zéro. Pour une fonction d’essai, on obtient cependant
$$
-\int_{-1}^{1}\mathbf1_{(0,1)}(x)\varphi'(x)\,dx=\varphi(0).
$$
Cette évaluation ne peut pas être l’intégrale du produit de $\varphi$ avec une fonction en $L^2(-1,1)$. En effet, choisissez des fonctions de test égales à une à zéro, limitées en valeur absolue par une, avec des supports en retrait à zéro. Leurs normes $L^2$ ont tendance à zéro, de sorte que leurs intégrales contre toute fonction dans $L^2$ auraient tendance à zéro par Cauchy–Schwarz. Pourtant, l’évaluation à zéro reste une. L’indicateur appartient à $L^2$. Le terme d’évaluation exclut l’adhésion à $H^1$. Le même argument exclut un seconde dérivée en $L^2$ pour la fonction valeur absolue, puisque son première dérivée saute de deux.
:::

## Existence d’une solution et méthode de l’énergie

::::teorema{#lax-milgram titolo="Théorème de Lax-Milgram pour l’équation de Poisson"}
Sur un véritable espace Hilbert $H$, supposons qu’une forme bilinéaire $a$ soit continue et coercitive, ce qui signifie que $|a(u,v)|\le C\|u\|\|v\|$ et $a(u,u)\ge\alpha\|u\|^2$ pour un peu de $C,\alpha>0$ et chaque $u,v\in H$. Ensuite, pour chaque $\ell$ linéaire fonctionnel continu sur $H$, il existe un $u\in H$ satisfaisant $a(u,v)=\ell(v)$ unique pour chaque $v\in H$.

Sur un domaine limité de Lipschitz, l’inégalité de Poincaré fait de $\|\nabla u\|_2$ une norme équivalente à la norme $H^1$ sur $H_0^1$. Pour $f\in L^2$, la forme $a(u,v)=\int\nabla u\cdot\nabla v$ et la fonction $\ell(v)=\int fv$ satisfont aux hypothèses. Le faible problème Poisson a donc une solution unique, qui minimise l’énergie $\dfrac{1}{2}\int|\nabla u|^2-\int fu$.

:::dimostrazione
Le théorème de représentation Riesz transforme la forme bilinéaire en opérateur sur $H$. Pour chaque $w\in H$, le $v\mapsto a(w,v)$ fonctionnel est continu, il y a donc un $Tw\in H$ unique tel que $(Tw,v)_H=a(w,v)$ pour chaque $v$. L’unicité du vecteur représentant rend $T$ linéaire. La continuité de la forme donne $\|Tw\|\le C\|w\|$, tandis que la coercivité et Cauchy–Schwarz donnent
$$
\alpha\|w\|^2\le (Tw,w)_H\le\|Tw\|\|w\|.
$$
Par conséquent, $\|Tw\|\ge\alpha\|w\|$. Cette estimation implique que $T$ est injective et a une image de fermeture. En effet, si $Tw_n$ converge, alors $w_n$ est Cauchy et converge dans $H$. Par continuité de $T$, la limite de $Tw_n$ appartient à l’image.

Si $z$ est orthogonale à l’image, alors $(Tw,z)_H=0$ pour chaque $w$. Le choix de $w=z$ donne $a(z,z)=0$, donc $z=0$ par coercivité. L’image est fermée et son complément orthogonal est nul, donc l’image est égale à $H$. Soit $g$ le représentant de Riesz de $\ell$. La surjectivité et l’injectivité de $T$ donnent un $u$ unique avec $Tu=g$, c’est-à-dire $a(u,v)=\ell(v)$ pour chaque $v\in H$.

Pour l’équation de Poisson, appliquer le résultat à l’espace complet $H_0^1$ avec la forme bilinéaire symétrique définie par le produit intérieur des gradients. Cauchy–Schwarz et l’inégalité de Poincaré donnent continuité de $a$ et $\ell$ et coercivité de $a$. Pour chaque $w\in H_0^1$, l’extension $J(u+w)-J(u)$ donne
$$
\begin{aligned}
J(u+w)-J(u)&=a(u,w)-\ell(w)+\frac{1}{2}a(w,w), \\
&=\frac{1}{2}a(w,w).
\end{aligned}
$$
Cette égalité utilise l’équation faible avec la fonction de test $w$. Le côté droit est positif pour $w\ne0$, donc $u$ est le minimisateur unique.
:::
::::

:::esempio{titolo="Unicité et interprétation du minimum d’énergie"}
Si $u_1$ et $u_2$ résolvent le même problème faible, leur différence $w$ satisfait $\int_\Omega \nabla w\cdot\nabla v=0$ pour chaque $v\in H_0^1(\Omega)$. Choisir $v=w$ donne $\|\nabla w\|_2=0$. L’inégalité poincaré donne donc $\|w\|_2=0$, ce qui signifie que les deux solutions sont presque partout d’accord. Pour comprendre le minimum d’énergie, indiquez la fonctionnel par $J$ et comparez $u$ avec $u+w$. L’élargissement du carré donne
$$
J(u+w)-J(u)=\frac12\int_\Omega|\nabla w|^2\,dx,
$$
parce que le terme linéaire s’annule par l’équation faible avec $v=w$. Le minimum est strict pour chaque perturbation non nulle en $H_0^1$. Dans une dimension, pour $f=2$ sur $(0,1)$, la solution $u=x(1-x)$ s’annule aux paramètres et satisfait $-u''=2$. Pour le profil d’essai $\alpha u$, l’énergie est $\dfrac{\alpha^2}{6}-\dfrac\alpha3$. Le minimum est de $\alpha=1$, en accord avec le calcul général.

::grafico{f="x^2/6-x/3" nomi="α,J" xmin=-0.55 xmax=2.55 ymin=-0.23 ymax=0.28 punti="1,-0.166667,pieno" segmenti="1,-0.166667,1,0" titolo="Parmi les profils $\alpha x(1-x)$ de l’équation de Poisson avec terme source $2$, la fonctionnelle atteint son minimum en $\alpha=1$, où elle vaut $-\dfrac16$."}

:::

:::osservazione
Sur $(0,1)$, la coercivité peut être vérifiée directement. Pour une fonction lisse avec une trace zéro, le théorème fondamental du calcul donne $v(x)=\int_0^x v'(s)\,ds$. Par Cauchy–Schwarz, $|v(x)|^2\le x\int_0^1|v'|^2$. L’intégration en ce qui concerne $x$ donne $\|v\|_2^2\le\dfrac12\|v'\|_2^2$. Par densité, l’inégalité s’étend vers $H_0^1(0,1)$. Il s’ensuit que la forme $\int u'v'$ contrôle la norme complète, y compris le terme qui mesure les valeurs de fonction. Sans la condition de trace zéro, les constantes non nul auraient une dérivée zéro. C’est donc la condition limite qui permet d’utiliser la norme dérivée seule dans ce problème.
:::

:::esempio{titolo="Données affines au bord et formulation faible"}
Sur $(0,1)$, envisager $-u''=1$ avec $u(0)=1$ et $u(1)=2$. Soustraire la fonction affine $p(x)=1+x$, qui prend les deux valeurs prescrites. La différence $w=u-p$ a une trace nulle et satisfait à la même équation parce que $p''=0$. Dans la formulation faible, le terme $\int_0^1p'v'\,dx$ est égal à $v(1)-v(0)=0$ pour les fonctions d’essai dans $H_0^1(0,1)$. Nous pouvons donc appliquer le résultat de l’existence et de l’unicité à la différence $w$. Le fait de résoudre l’équation du second ordre donne $w=\dfrac12x(1-x)$, et d’ajouter $p$ récupère $u$. La fonction affine réduit le problème à l’espace des fonctions avec une trace zéro, un espace linéaire adapté à la formulation variationnelle.
:::

:::esempio{titolo="Discontinuité du terme source et conditions de raccordement de la solution"}
Considérer une source constante de $f$ avec un saut à $x=a$. Une solution faible de $-u''=f$ peut être trouvée en intégrant deux fois sur chaque intervalle. La correspondance $u$ empêche un saut dans la fonction, tandis que la correspondance $u'$ élimine les termes intérieurs dans l’intégration par parties. En effet, les termes de fin de période des deux intervalles ont des signes opposés et donnent un coefficient proportionnel à la différence entre les valeurs partiales de $u'$. Si cette différence n’était pas nulle, il y aurait une source concentrée à $a$ en plus de la fonction de la pièce prescrite. Ainsi, un saut en $f$ permet un saut en courbure alors que le profil et sa tangente restent continus.
:::
