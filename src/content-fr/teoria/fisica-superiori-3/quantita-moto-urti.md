---
titolo: "Quantité de mouvement et collisions"
sommario: "Relier l’impulsion d’une force à la variation de quantité de mouvement. Étudier le centre de masse et appliquer les lois de conservation aux chocs élastiques et inélastiques."
---

## Quantité de mouvement

:::definizione{#quantita-moto titolo="Vecteur quantité de mouvement"}
Un **référentiel inertiel** est un référentiel dans lequel s’applique la première loi de Newton. Un corps qui ne subit aucune force reste au repos ou se déplace en ligne droite à vitesse constante. Le sol d’un laboratoire est, à une très bonne approximation, un référentiel inertiel.

Dans un référentiel inertiel, un corps de masse $m$ et de vitesse $\vec v$ possède une **quantité de mouvement**
$$
\vec p=m\vec v.
$$
La quantité de mouvement est une grandeur vectorielle caractérisée par une norme, une direction et un sens. La masse étant positive, $\vec p$ a la même direction et le même sens que $\vec v$ et sa norme vaut $p=mv$. L’unité est le kilomètre par seconde, $\mathrm{kg\cdot m/s}$.

En une dimension, c’est-à-dire pour un mouvement rectiligne, on choisit un axe et un sens positif. La **composante** $v_x$ de la vitesse vaut $+v$ si le corps se déplace dans le sens positif et $-v$ s’il se déplace dans le sens opposé. La composante de la quantité de mouvement vaut $p_x=mv_x$ et a le même signe que $v_x$. Avec le même axe pour chaque corps, les composantes du signe opposé se soustrèrent les uns des autres lorsque le total est calculé.

La quantité de mouvement d’un système, c’est-à-dire d’un ensemble de corps, est la somme vectorielle des quantités de mouvement de chacun de ses corps.
$$
\vec P=\sum_jm_j\vec v_j=m_1\vec v_1+m_2\vec v_2+\dots
$$
Le symbole $\sum$ (sigma majuscule) indique une somme, et l’index $j$ indique les corps. Deux corps peuvent vérifier $\vec P=0$ tout en étant en mouvement si leurs quantités de mouvement ont la même norme et des sens opposés. Dans ce cas, les énergies cinétiques $K=\dfrac12mv^2$ sont toutes deux positives, car elles contiennent le carré de la vitesse, et leur somme reste positive. Les deux quantités portent donc des informations différentes. La quantité de mouvement est un vecteur qui indique la direction et le sens du mouvement. L’énergie cinétique est un **scalaire**, c’est-à-dire un nombre sans direction, et c’est une somme de termes qui ne sont jamais négatifs.

La quantité de mouvement dépend du référentiel, car la vitesse d’un corps dépend de l’observateur qui la mesure. Si un observateur se déplace avec une vitesse $\vec u$ par rapport au plancher, la vitesse de la caisse mesurée par cet observateur est $\vec v\,'=\vec v-\vec u$. Par exemple, un cycliste à $10\,\mathrm{m/s}$, vu par un observateur se déplaçant de la même façon à $4\,\mathrm{m/s}$, a une vitesse $6\,\mathrm{m/s}$. Pour comparer les données de tous les corps, on utilise donc un seul référentiel, généralement le plancher de laboratoire.

Un système est **fermé** si aucun corps ne l’entre ou ne le quitte, de sorte que sa masse totale $M$ reste constante. Deux observateurs d’inertie attribuent des valeurs différentes à $\vec P$, car chaque vitesse change par $\vec u$ et donc par $\vec P\,'=\vec P-M\vec u$. Pour un système fermé, le terme $M\vec u$ est le même à chaque instant, de sorte que les deux observateurs mesurent le même changement de $\vec P$ entre deux instant.
:::

:::esempio{titolo="Sphères se déplaçant sur des axes perpendiculaires"}
Une sphère $2\,\mathrm{kg}$ se déplace vers l’est à $3\,\mathrm{m/s}$ et une sphère $1\,\mathrm{kg}$ se déplace vers le nord à $8\,\mathrm{m/s}$. L’axe $x$ est pris positif vers l’est et l’axe $y$ vers le nord.
- La première sphère a $\vec p_1=(2\cdot3,\;0)\,\mathrm{kg\cdot m/s}=(6,0)\,\mathrm{kg\cdot m/s}$.
- La deuxième sphère a $\vec p_2=(0,\;1\cdot8)\,\mathrm{kg\cdot m/s}=(0,8)\,\mathrm{kg\cdot m/s}$.

Le total est obtenu en ajoutant un composant par composant, donc $\vec P=(6,8)\,\mathrm{kg\cdot m/s}$. Les axes sont perpendiculaires, donc par le théorème de Pythagore la norme du total est $\sqrt{6^2+8^2}\,\mathrm{kg\cdot m/s}=\sqrt{100}\,\mathrm{kg\cdot m/s}=10\,\mathrm{kg\cdot m/s}$. La somme des grandeurs, $14\,\mathrm{kg\cdot m/s}$, serait la grandeur du total seulement pour deux vecteurs parallèles pointant de la même manière.

::grafico{uguale=1 vettori="0,0,6,0,p_1;6,0,6,8,p_2;0,0,6,8,P" xmin=-2 xmax=9 ymin=-2 ymax=10 nomi="pₓ (kg·m/s),pᵧ (kg·m/s)" titolo="Ajouter le vecteur vers le nord à l’extrémité du vecteur vers l’est"}
:::

:::esempio{titolo="Impulsion lorsque seule la direction varie"}
Une balle $0.50\,\mathrm{kg}$ entre dans un virage à $6\,\mathrm{m/s}$ en direction est et part à la même vitesse en direction nord. La **vitesse** est la norme de la vitesse. En choisissant l’est et le nord comme sens positifs, la quantité de mouvement a pour norme $0.50\cdot6\,\mathrm{kg\cdot m/s}=3\,\mathrm{kg\cdot m/s}$ au début et à la fin, et
$$
\vec p_i=(3,0)\,\mathrm{kg\cdot m/s},\qquad
\vec p_f=(0,3)\,\mathrm{kg\cdot m/s}.
$$
La variation est calculée en soustrayant la composante par composante :
$$
\Delta\vec p=\vec p_f-\vec p_i=(0-3,\;3-0)\,\mathrm{kg\cdot m/s}=(-3,3)\,\mathrm{kg\cdot m/s}.
$$
La composante $x$ est négative et la composante $y$ est positive, de sorte que les points de changement nord-ouest. Sa norme est $\sqrt{3^2+3^2}\,\mathrm{kg\cdot m/s}$. L’énergie cinétique est $\dfrac12\cdot0.50\cdot6^2\,\mathrm J=9\,\mathrm J$ au début et à la fin. La différence de norme est nulle, alors que $\Delta\vec p$ a norme $3\sqrt 2\,\mathrm{kg\cdot m/s}$. Pour obtenir la variation de quantité de mouvement, on soustrait donc les composantes des vecteurs et non leurs normes.

Sur la figure, la flèche $J$ relie l’extrémité de $\vec p_i$ à celle de $\vec p_f$. Elle représente la variation $\Delta\vec p$, appelée impulsion.

::grafico{vettori="0,0,3,0,p_i;0,0,0,3,p_f;3,0,0,3,J" uguale=1 xmin=-1 xmax=4 ymin=-1 ymax=4 nomi="pₓ,pᵧ" titolo="L’impulsion va de l’extrémité du vecteur quantité de mouvement initial à celle du vecteur final. Unités en kg/s."}
:::

## Impulsion

:::teorema{#impulso titolo="Impulsion et variation de la quantité de mouvement"}
L’**impulsion** d’une force constante $\vec F$ agissant pendant l’intervalle de temps $\Delta t$ (qui se lit « delta t ») est le vecteur $\vec J=\vec F\,\Delta t$, de même direction et de même sens que la force. La **résultante des forces** $\vec F_{\mathrm{tot}}$ est la somme vectorielle de toutes les forces exercées sur le corps.

Pour un corps de masse constante, l’impulsion de la force nette entre deux instants équivaut au changement de la quantité de mouvement. Si la force nette est constante, l’accélération est constante et égale $\vec a=\dfrac{\vec v_f-\vec v_i}{\Delta t}$. Par la deuxième loi de Newton, $\vec F_{\mathrm{tot}}=m\vec a$, on a alors
$$
\vec J=\vec F_{\mathrm{tot}}\Delta t
      =m\vec a\,\Delta t=m(\vec v_f-\vec v_i)=\vec p_f-\vec p_i.
$$
L’unité d’impulsion est la seconde de newton, $\mathrm{N\cdot s}$. Un nouveauton équivaut à $1\,\mathrm{kg\cdot m/s^2}$, donc $1\,\mathrm{N\cdot s}=1\,\mathrm{kg\cdot m/s}$, l’unité de la quantité de mouvement.

Si la force varie avec le temps, l’intervalle est divisé en parties courtes dans lesquelles la force est presque constante, et les impulsions des différentes parties sont ajoutées. Dans une dimension, sur le graphique du composant $F_x$ contre le temps, l’impulsion d’une partie courte est la surface d’un mince rectangle de base $\Delta t$ et de hauteur $F_x$. Par conséquent, l’impulsion totale est la **zone signée** entre le graphique $F_x(t)$ et l’axe temporel. Les zones au-dessus de l’axe, où la force est positive, comptent avec un signe plus. Les zones sous l’axe, où la force est négative, comptent avec un signe moins.

L’impulsion obtenue de $\Delta\vec p$ est l’impulsion de la force nette, c’est-à-dire de toutes les forces ensemble. Pour isoler la contribution d’une seule force, il faut disposer de données supplémentaires sur les autres forces.

La **force moyenne** est la force constante qui donnerait la même impulsion sur le même intervalle :
$$
\vec F_m=\frac{\Delta\vec p}{\Delta t}.
$$
Pour une même variation de quantité de mouvement, plus la durée est longue, plus la norme de la force moyenne est faible. Ceci explique l’utilisation d’amortisseurs et de surfaces déformables, qui allongent la durée de l’arrêt. La valeur moyenne dépend uniquement de la variation et de la durée, tandis que la valeur **pic**, c’est-à-dire la valeur maximale de la force, dépend de la façon dont la force varie d’instant en instant.
:::

:::esempio{titolo="Rebond et arrêt"}
La direction entrante est prise comme positive. Une balle $0.20\,\mathrm{kg}$ arrive à $5\,\mathrm{m/s}$, donc $v_i=+5\,\mathrm{m/s}$ et rebondit à $3\,\mathrm{m/s}$ dans la direction opposée, donc $v_f=-3\,\mathrm{m/s}$. Ainsi
$$
J_x=m(v_f-v_i)=0.20\cdot(-3-5)\,\mathrm{N\cdot s}=0.20\cdot(-8)\,\mathrm{N\cdot s}=-1.6\,\mathrm{N\cdot s}.
$$
Si la balle s’était simplement arrêtée, le composant final aurait été zéro et l’impulsion $0.20\cdot(0-5)\,\mathrm{N\cdot s}=-1\,\mathrm{N\cdot s}$. Le rebond nécessite une impulsion de plus grande ampleur, car la vitesse va de $+5$ à $0$ puis de $0$ à $-3\,\mathrm{m/s}$, donc il change de $8\,\mathrm{m/s}$ au total au lieu de $5\,\mathrm{m/s}$.

::grafico{assi=0 vettori="0,1,5,1,v_i;0,0,-3,0,v_f" xmin=-4 xmax=6 ymin=-.8 ymax=2 titolo="C’est positif. Les longueurs représentent les deux vitesses"}
:::

:::esempio{titolo="Séparer l’impulsion de contact de l’impulsion de poids"}
Une boule de masse $0.20\,\mathrm{kg}$ se déplace verticalement. L’axe est positif vers le haut. La balle atteint le sol avec $v_i=-4\,\mathrm{m/s}$ et laisse avec $v_f=+3\,\mathrm{m/s}$. Le contact dure $0.020\,\mathrm s$, la résistance de l’air est négligeable et $g=10\,\mathrm{m/s^2}$.

La variation de quantité de mouvement vaut
$$
\Delta p=m(v_f-v_i)=0.20\cdot\big(3-(-4)\big)\,\mathrm{N\cdot s}=0.20\cdot7\,\mathrm{N\cdot s}=1.4\,\mathrm{N\cdot s}.
$$
Pendant le contact, deux forces agissent, le poids et la force du plancher, donc $\Delta p$ est la somme de leurs impulsions. Le poids est égal à $mg$ et pointe vers le bas, donc son impulsion est $-mg\,\Delta t=-0.20\cdot10\cdot0.020\,\mathrm{N\cdot s}=-0.04\,\mathrm{N\cdot s}$. L’impulsion du plancher se trouve en soustrayant la contribution du poids de l’impulsion totale :
$$
J_{\mathrm{pav}}=\Delta p-(-mg\,\Delta t)
                 =1.4+0.04=1.44\,\mathrm{N\cdot s}.
$$
Le poids enlève une petite partie de la quantité de mouvement ascendant, de sorte que le plancher doit fournir une impulsion positive légèrement plus grande que le changement mesuré.
:::

:::esempio{titolo="Impulsion à partir de quatre lectures de capteur"}
Un capteur enregistre à quatre instants la composante de la force nette le long d’une voie. Entre deux lectures, la force est approximative par le segment droit qui les relie. L’intervalle complet dure $0.20\,\mathrm s$.

| $t$ (s) | $F_x$ (N) | Intervalle suivant |
| ---: | ---: | :--- |
| 0 | 0 | la hausse |
| 0.05 | 24 | chute à zéro |
| 0.15 | 0 | correction négative |
| 0.20 | −8 | fin de la mesure |

::grafico{linee="0,0 50,24 150,0 200,-8" area=".48*x;0;0;50|36-.24*x;0;50;150|0;24-.16*x;150;200" punti="50,24,pieno;150,0,pieno;200,-8,pieno" xmin=0 xmax=250 ymin=-12 ymax=28 nomi="t (ms),Fₓ (N)" titolo="Le graphique utilise des millisecondes. Le segment négatif commence à 150 ms."}

Dans le temps du graphique est en millisecondes ($1\,\mathrm{ms}=0.001\,\mathrm s$). Les trois zones sont des triangles, et la zone d’un triangle est la moitié de la base par rapport à la hauteur.
- De $0$ à $0.05\,\mathrm s$ : $\dfrac12\cdot0.05\cdot24\,\mathrm{N\cdot s}=0.60\,\mathrm{N\cdot s}$.
- De $0.05$ à $0.15\,\mathrm s$ : $\dfrac12\cdot0.10\cdot24\,\mathrm{N\cdot s}=1.20\,\mathrm{N\cdot s}$.
- De $0.15$ à $0.20\,\mathrm s$, au-dessous de l’axe : $\dfrac12\cdot0.05\cdot(-8)\,\mathrm{N\cdot s}=-0.20\,\mathrm{N\cdot s}$.

Le total est $(0.60+1.20-0.20)\,\mathrm{N\cdot s}=1.60\,\mathrm{N\cdot s}$. La force moyenne est de $\dfrac{1.60}{0.20}\,\mathrm N=8\,\mathrm N$, en dessous de la plus grande lecture de $24\,\mathrm N$. Le capteur ne enregistre que quatre valeurs, de sorte qu’un pic entre deux lectures serait omis par le modèle de segment et modifierait l’estimation. Avec des lectures plus proches, le pic peut être mesuré.
:::

## Systèmes isolés

:::teorema{#conservazione-moto titolo="Bilan de la quantité de mouvement totale"}
Un système regroupe les corps que l’on choisit d’étudier ensemble, par exemple deux chariots qui entrent en collision. Dans un système fermé, on distingue deux groupes de forces.
- Les **forces internes** sont celles qu’un corps du système exerce sur un autre corps du système.
- Les **forces extérieures** sont celles exercées par des corps qui ne font pas partie du système, comme la Terre (le poids), le plancher, l’air.

Par la troisième loi de Newton (la loi d’action et de réaction), les forces internes viennent en paires égales et opposées et agissent pour le même temps, de sorte que leurs impulsions sont opposées en paires. Pour chaque corps, la variation de quantité de mouvement est la somme des impulsions des forces intérieures et extérieures qu’il subit. En ajoutant ces équations pour tous les corps, les impulsions internes s’annulent par paires, donc
$$
\vec P_f-\vec P_i=\vec J_{\mathrm{est}} .
$$
Un système est appelé **isolé** lorsque l’impulsion extérieure totale est zéro. Dans ce cas, $\vec P_f=\vec P_i$, c’est-à-dire que la quantité de mouvement total est conservé. Le même solde s’applique à un seul élément. Si l’impulsion extérieure le long d’un axe est nulle, la composante du total le long de cet axe est conservée. Sur une piste horizontale, le poids et la **force normale** (la force avec laquelle la piste supporte le chariot, perpendiculairement à la piste) sont verticaux, de sorte que leurs impulsions sont verticales. La friction de négligence, l’impulsion extérieure le long de la voie est nulle, de sorte que la composante le long de la voie est conservé même si les forces verticales agissent sur les chariots.

Une **collision** est une brève interaction entre deux corps, au cours de laquelle les corps échangent des forces internes très fortes. Sur un intervalle aussi court, l’impulsion des forces extérieures est souvent faible par rapport à l’impulsion échangée entre les corps, et dans ce cas elle est négligée. La comparaison concerne les impulsions, c’est-à-dire les produits de la force et du temps, et non les seules forces. Pendant le contact, les quantités de mouvement des différents corps varient. Leur somme est conservée, à condition que le système comprenne tous les corps en interaction et que seuls les composants qui sont à l’origine de l’impulsion extérieure soient considérés.
:::

:::esempio{titolo="Vérifier l’hypothèse d’un système isolé"}
Lors d’une collision qui dure $0.010\,\mathrm s$, un chariot reçoit une impulsion de norme $3\,\mathrm{N\cdot s}$ d’un autre. La résistance externe totale est au maximum de $2\,\mathrm N$, de sorte que l’amplitude de son impulsion sur le système est au maximum de $2\cdot0.010\,\mathrm{N\cdot s}=0.020\,\mathrm{N\cdot s}$.

Cette impulsion est comparée à l’échange entre les chariots : $\dfrac{0.020}{3}\approx0.0067$, c’est-à-dire environ $0.67\%$. En supposant les quantités de mouvement totales égales avant et après le choc, on commet donc une erreur inférieure à un pour cent de la quantité de mouvement échangée. Si le total est proche de zéro, la même impulsion externe peut être une fraction beaucoup plus importante du total.

Avec le même échange interne de $3\,\mathrm{N\cdot s}$ et une collision de durée différente, la même précision de 1 % nécessite une impulsion externe de $0.01\cdot3\,\mathrm{N\cdot s}=0.03\,\mathrm{N\cdot s}$ au maximum. Avec une force de $2\,\mathrm N$ cette impulsion est atteinte après $\dfrac{0.03}{2}\,\mathrm s=0.015\,\mathrm s=15\,\mathrm{ms}$. L’approximation reste donc à 1 % pour les collisions jusqu’à $15\,\mathrm{ms}$.

Dans la figure, l’impulsion est en millinewton secondes ($1\,\mathrm{mN\cdot s}=0.001\,\mathrm{N\cdot s}$) et le point $A$ correspond à la collision $10\,\mathrm{ms}$.

::grafico{linee="0,0 25,50;0,30 25,30" punti="10,20,pieno,A;15,30,pieno,B" xmin=0 xmax=30 ymin=0 ymax=55 nomi="t (ms),J (mN·s)" titolo="La droite montante est la limite externe. Elle atteint le seuil de 30 mN à 15 ms, égal à 0,03 N·s."}
:::

:::esempio{titolo="Inclure un mur dans le système étudié"}
Un chariot $2\,\mathrm{kg}$ s’approche d’un mur à $3\,\mathrm{m/s}$ et rebondit à $2\,\mathrm{m/s}$ dans la direction opposée. La direction vers le mur est prise comme positive, donc
$$
\Delta p=m(v_f-v_i)=2\cdot(-2-3)\,\mathrm{kg\cdot m/s}=-10\,\mathrm{N\cdot s}.
$$
- Si le système ne contient que le chariot, la force du mur est externe. L’impulsion de $-10\,\mathrm{N\cdot s}$ vient de l’extérieur et change la quantité de mouvement du système.
- Si le système contient également le mur et la Terre auxquels il est fixé, la même force de contact est interne. Par la troisième loi, le système mur–Terre reçoit une impulsion de $+10\,\mathrm{N\cdot s}$, qui compense le changement de chariot.

La masse de la Terre est d’environ $6\cdot10^{24}\,\mathrm{kg}$, donc la variation de sa vitesse est beaucoup trop petite pour être observée.

Dans la figure, la droite verticale est le mur. La flèche $J_1$ est l’impulsion sur le chariot, pointant à gauche, et la flèche $J_2$ est l’impulsion sur le mur, pointant à droite.

::grafico{assi=0 vettori="0,1,-3,1,J₁;0,0,3,0,J₂" linee="0,-.5 0,1.5" xmin=-5 xmax=5 ymin=-.8 ymax=1.8 titolo="Interaction entre le carreau et le mur. Les deux impulsions de contact ont des grandeurs égales et des directions opposées."}
:::

## Centre de masse

:::definizione{#centro-massa titolo="Coordonnées et mouvement pondérés par les masses"}
Une **moyenne pondérée** de certaines valeurs est calculé en multipliant chaque valeur par son poids, en ajoutant les produits et en divisant par la somme des poids. Le **centre de masse** d’un système est le point dont la position est la moyenne des positions des corps, pondérée par leur masse. Avec $\vec r_j$ la position du corps $j$ et $M=\sum_jm_j$ la masse totale,
$$
\vec r_{CM}=\frac{\sum_jm_j\vec r_j}{M}.
$$
Dans une dimension, avec deux corps, la coordonnée est $x_{CM}=\dfrac{m_1x_1+m_2x_2}{m_1+m_2}$. La coordination du centre de masse se situe entre les plus petites et les plus grandes coordonnées des corps. Avec deux corps, il est plus proche de celui de la plus grande masse.

Entre deux instants chaque corps se déplace par $\Delta\vec r_j$ et les masses ne changent pas, de sorte que le centre de masse se déplace par $\Delta\vec r_{CM}=\dfrac{\sum_jm_j\Delta\vec r_j}{M}$. La division par $\Delta t$ donne la vitesse du centre de masse :
$$
\vec v_{CM}=\frac{\sum_jm_j\vec v_j}{M}=\frac{\vec P}{M}.
$$
Par conséquent, si la masse totale est constante et l’impulsion extérieure est nulle, $\vec P$ est constante et la vitesse du centre de masse est donc également constante. Pendant une collision, les vitesses individuelles changent, tandis que le centre de masse continue avec la même vitesse. Le **Référentiel du centre de masse** est le référentiel qui se déplace avec la vitesse $\vec v_{CM}$. Dans ce référentiel, on retranche $\vec v_{CM}$ à chaque vitesse. La quantité de mouvement totale vaut donc $\vec P-M\vec v_{CM}=0$. Ce référentiel simplifie l’étude des collisions élastiques.
:::

:::esempio{titolo="Moyenne pondérée par les masses"}
Une masse $2\,\mathrm{kg}$ est à $x=0$ et une masse $6\,\mathrm{kg}$ est à $x=4\,\mathrm m$. La coordination du centre de masse est
$$
x_{CM}=\frac{2\cdot0+6\cdot4}{2+6}\,\mathrm m=\frac{24}{8}\,\mathrm m=3\,\mathrm m.
$$
Le centre de masse est $3\,\mathrm m$ de la masse la plus petite et $1\,\mathrm m$ de la masse la plus grande.

Si l’origine est déplacée à droite de trois mètres, chaque coordonnées diminue de $3\,\mathrm m$, de sorte que les deux coordonnées deviennent $-3\,\mathrm m$ et $1\,\mathrm m$. Le centre de masse a maintenant la coordination $\dfrac{2\cdot(-3)+6\cdot1}{8}\,\mathrm m=0$. Le point physique est le même, et seules les coordonnées changent.

::grafico{assi=0 linee="-0.4,0 4.58,0;0,-.14 0,.14;3,-.14 3,.14;4,-.14 4,.14" vettori="4.58,0,4.99,0" punti="0,0,pieno;3,0,pieno;4,0,pieno" etichette="-.08,.42,m₁;2.86,.42,CM;3.91,.42,m₂;-.03,-.38,0;2.95,-.38,3;3.95,-.38,4;4.5,.42,x (m)" xmin=-.65 xmax=5.25 ymin=-.65 ymax=.77 titolo="Le centre de masse est plus proche de la masse la plus grande"}
:::

:::esempio{titolo="Déplacement interne sur une plate-forme libre"}
Une personne $60\,\mathrm{kg}$ et une plateforme $40\,\mathrm{kg}$ sont au repos. Le sol est lisse, c’est-à-dire sans frottement, et la personne marche $2\,\mathrm m$ par rapport à la plate-forme. La direction dans laquelle la personne marche est prise comme positive, et $d$ indique le déplacement signé de la plate-forme par rapport au plancher, en mètres. Par rapport au plancher, la personne se déplace par sa propre marche plus le déplacement de la plate-forme, c’est-à-dire par $d+2$.

Aucune force horizontale externe n’agit sur le système personne-plateforme et le système commence au repos, de sorte que le centre de masse reste immobile. Son déplacement est de $\dfrac{60(d+2)+40d}{100}$, donc le numérateur est de zéro :
$$
60(d+2)+40d=0,\qquad 100d+120=0,\qquad d=-1.2\,\mathrm m.
$$
La plate-forme recule par $1.2\,\mathrm m$, et le déplacement de la personne par rapport au plancher est $(-1.2+2)\,\mathrm m=+0.8\,\mathrm m$. Les deux déplacements, multipliés par les masses, donnent $60\cdot0.8=48$ et $40\cdot(-1.2)=-48$, donc ils se compensent exactement.

::grafico{assi=0 linee="-1.55,-.33 1.34,-.33;-1.2,-.42 -1.2,-.24;0,-.42 0,-.24;.8,-.42 .8,-.24;-1.2,0 0,0;0,.9 .8,.9" vettori="0,.25,-1.2,.25,d;0,1.15,.8,1.15,Δx;1.34,-.33,1.6,-.33" etichette="-1.35,-.65,−1.2;-.03,-.65,0;.71,-.65,0.8;1.16,-.66,x (m)" xmin=-1.75 xmax=1.85 ymin=-.92 ymax=1.67 titolo="La plate-forme et la personne se déplacent respectivement de −1,2 m et +0,8 m par rapport au plancher."}
:::

:::osservazione{titolo="Utiliser le centre de masse d’un corps étendu"}
Une tige est **uniforme** si sa masse est répartie uniformément sur toute sa longueur, et dans ce cas son centre de masse est son point médian. Une **charge ponctuelle** est un corps assez petit pour être traité comme un point. Pour trouver le centre de masse d’une tige uniforme et une charge ponctuelle, la masse totale de la tige est placée à son point médian. Cette substitution préserve le numérateur de la moyenne pondérée, car la somme des contributions des petits morceaux de la tige équivaut à la masse de la tige multipliée par la coordonnée du point médian. Si la tige est longue de $4\,\mathrm m$ et va de zéro à quatre mètres, sa masse est placée à $x=2\,\mathrm m$. Par exemple, avec une tige $3\,\mathrm{kg}$ et une charge $1\,\mathrm{kg}$ à $x=4\,\mathrm m$, on obtient $x_{CM}=\dfrac{3\cdot2+1\cdot4}{3+1}\,\mathrm m=2.5\,\mathrm m$. Pour une tige plus dense à une extrémité, le centre de masse n’est pas le point médian, de sorte que sa position doit d’abord être connue ou mesurée.
:::

## Choc parfaitement inélastique et recul

:::teorema{#anelastico titolo="Corps qui restent solidaires ou se séparent"}
Une collision est **parfaitement inélastique** lorsque les deux corps restent joints après la collision, donc ils ont la même vitesse finale $\vec v_f$. En négligeant l’impulsion extérieure pendant la collision, la quantité de mouvement est conservé, c’est-à-dire, $m_1\vec v_{1i}+m_2\vec v_{2i}=(m_1+m_2)\vec v_f$. La division par la masse totale donne
$$
\vec v_f=\frac{m_1\vec v_{1i}+m_2\vec v_{2i}}{m_1+m_2}.
$$
Cette formule est la même que celle de la vitesse du centre de masse, de sorte que la vitesse finale est égale à la vitesse initiale du centre de masse.

La **vitesse relative** des deux corps est la différence de leurs vitesses, $\vec v_{1i}-\vec v_{2i}$, c’est-à-dire la vitesse du premier corps telle qu’elle est vue depuis le second. L’énergie cinétique initiale comprend l’énergie du mouvement commun et celle du mouvement relatif des deux corps. Lorsque les corps restent collés, la vitesse relative devient nulle et la partie en raison du mouvement relatif disparaît. La différence se traduit par la déformation, le chauffage et d’autres transferts d’énergie. La conservation de l’énergie cinétique, ainsi que de la quantité de mouvement, ne serait valide que si la vitesse relative initiale était nulle, c’est-à-dire s’il n’y avait aucune collision dans le modèle.

Le **recul** est le mouvement en arrière d’un corps qui pousse un autre corps loin, comme avec un bateau que quelqu’un saute. Considérer deux corps initialement au repos qui se séparent avec aucune impulsion extérieure. Le total initial est zéro et doit rester zéro, donc $m_1\vec v_1+m_2\vec v_2=0$, c’est-à-dire $m_1\vec v_1=-m_2\vec v_2$. Les deux quantités de mouvement ont la même norme et des sens opposés. Le corps le plus léger acquiert donc la vitesse de plus grande norme. Comme $v=\dfrac pm$, l’énergie cinétique peut également être écrite comme
$$
K=\frac12mv^2=\frac{p^2}{2m},
$$
Ainsi, pour la même norme de la quantité de mouvement, le corps plus léger a aussi l’énergie cinétique plus grande. L’énergie cinétique finale est positive même si la première est nulle, car l’énergie interne est convertie, par exemple lorsqu’un ressort comprimé est libéré entre les corps.
:::

:::esempio{titolo="Deux corps de sens de déplacement opposés restent solidaires après le choc"}
Un chariot $3\,\mathrm{kg}$ se déplace à droite à $4\,\mathrm{m/s}$ et un chariot $2\,\mathrm{kg}$ se déplace à gauche à $1\,\mathrm{m/s}$. L’axe étant positif à droite, le total avant la collision est
$$
P=\big(3\cdot4+2\cdot(-1)\big)\,\mathrm{kg\cdot m/s}=(12-2)\,\mathrm{kg\cdot m/s}=10\,\mathrm{kg\cdot m/s}.
$$
Une fois réunis, les deux chariots forment un corps $5\,\mathrm{kg}$ de même quantité de mouvement. Ils se déplacent donc vers la droite à la vitesse $\dfrac{10}{5}\,\mathrm{m/s}=2\,\mathrm{m/s}$.

L’énergie cinétique initiale est $\dfrac12\cdot3\cdot4^2\,\mathrm J+\dfrac12\cdot2\cdot1^2\,\mathrm J=24\,\mathrm J+1\,\mathrm J=25\,\mathrm J$ et la dernière est $\dfrac12\cdot5\cdot2^2\,\mathrm J=10\,\mathrm J$. Ainsi, $15\,\mathrm J$ de l’énergie cinétique est perdu, tandis que la quantité de mouvement est $10\,\mathrm{kg\cdot m/s}$ avant et après.

::grafico{assi=0 vettori="0,1.5,4,1.5,u₁;0,1,-1,1,u₂;0,0,2,0,v" xmin=-2 xmax=5 ymin=-.7 ymax=2.1 titolo="Les chariots approchent dans des directions opposées. Les vitesses initiales apparaissent au-dessus de la vitesse finale commune."}
:::

:::osservazione{titolo="Combien d’énergie cinétique peut disparaître quand les corps s’en tiennent"}
Soient $u_1$ et $u_2$ soient les vitesses signées avant la collision et $V$ la vitesse du centre de masse, avec $M=m_1+m_2$. Chaque vitesse est écrite comme $u_j=V+(u_j-V)$, c’est-à-dire la vitesse du centre de masse plus la vitesse par rapport au centre de masse. Élargir le carré du binôme,
$$
\frac12m_ju_j^2=\frac12m_jV^2+m_jV(u_j-V)+\frac12m_j(u_j-V)^2.
$$
Ajouter pour les deux corps donne
$$
K_i=\frac{1}{2}(m_1+m_2)V^2+
    \frac{1}{2}m_1(u_1-V)^2+\frac{1}{2}m_2(u_2-V)^2.
$$
Les termes croisés s’annulent, car leur somme est $V\big[m_1(u_1-V)+m_2(u_2-V)\big]$ et $m_1(u_1-V)+m_2(u_2-V)=m_1u_1+m_2u_2-MV=0$ selon la définition de $V$. Si le système est isolé, $V$ est conservé et le premier terme reste le même. Après avoir collé les deux corps ont la vitesse $V$, de sorte que les deux termes du mouvement relatif deviennent zéro. L’énergie cinétique qui reste est celle du mouvement commun, $\dfrac12MV^2$. Par exemple, si les deux corps avaient déjà la même vitesse, les termes relatifs étaient zéro avant même le contact et aucune énergie n’est perdue.

Pour deux corps, les vitesses par rapport au centre de masse sont :
$$
u_1-V=u_1-\frac{m_1u_1+m_2u_2}{M}=\frac{m_2(u_1-u_2)}{M},\qquad
u_2-V=-\frac{m_1(u_1-u_2)}{M}.
$$
Substituer dans les deux termes relatifs et recueillir $\dfrac{m_1m_2(m_1+m_2)}{2M^2}=\dfrac{m_1m_2}{2M}$, la perte lorsque le corps bâton est
$$
\Delta K_{\mathrm{perdu}}=\frac12\,\frac{m_1m_2}{M}(u_1-u_2)^2.
$$
La perte augmente avec le carré de la vitesse relative, donc doubler la vitesse relative rend la perte quatre fois plus grande. Pour les deux chariots de l’exemple, le coefficient est $\dfrac12\cdot\dfrac{3\cdot2}{5}\,\mathrm{kg}=0.60\,\mathrm{kg}$ et la vitesse d’approche est $\big(4-(-1)\big)\,\mathrm{m/s}=5\,\mathrm{m/s}$, donc $\Delta K_{\mathrm{perdu}}=0.60\cdot5^2\,\mathrm J=15\,\mathrm J$, comme dans le calcul direct.

Dans la figure, la courbe est $\Delta K=0.6\,\Delta v^2$, avec $\Delta v$ la vitesse relative, et le point $A$ correspond à l’exemple.

::grafico{f="0.6*x^2" legenda=0 xmin=0 xmax=6 ymin=0 ymax=24 punti="0,0,pieno;5,15,pieno,A" nomi="Δv (m/s),ΔK (J)" titolo="Avec les mêmes masses et des vitesses relatives différentes, le 15 J de l’exemple se trouve au point A."}
:::

## Chocs élastiques

:::teorema{#elastico titolo="Deux lois de conservation et vitesse relative"}
Une collision est **élastique** lorsque, dans un système isolé, la quantité de mouvement totale et l’énergie cinétique totale sont conservées. Dans une dimension $u_1,u_2$ indiquent les vitesses initiales et $v_1,v_2$ les dernières, toutes avec signe. Les deux lois de conservation sont $m_1u_1+m_2u_2=m_1v_1+m_2v_2$ et $\dfrac12m_1u_1^2+\dfrac12m_2u_2^2=\dfrac12m_1v_1^2+\dfrac12m_2v_2^2$. Déplacement des termes du premier corps à gauche et multiplication de la deuxième équation par $2$ donne
$$
m_1(u_1-v_1)=m_2(v_2-u_2),\qquad
m_1(u_1^2-v_1^2)=m_2(v_2^2-u_2^2).
$$
Dans la deuxième équation, la différence des carrés $a^2-b^2=(a-b)(a+b)$ est utilisée, donc $m_1(u_1-v_1)(u_1+v_1)=m_2(v_2-u_2)(v_2+u_2)$. Lors d’un véritable choc avec échange de quantité de mouvement, la vitesse du premier corps change. On a donc $u_1-v_1\neq0$ et l’on peut diviser la deuxième équation par la première. Le résultat est $u_1+v_1=v_2+u_2$, ou
$$
v_2-v_1=u_1-u_2.
$$
La vitesse relative change de signe et garde sa norme, c’est-à-dire que les corps se séparent à la même vitesse à laquelle ils se sont approchés. Cette équation et cette conservation de la quantité de mouvement forment un système qui donne les deux vitesses finales même lorsque les deux corps se déplacent.

Si le deuxième corps est initialement au repos, $u_2=0$ et donc $v_2=u_1+v_1$. Substituer à la conservation de la quantité de mouvement donne $m_1u_1=m_1v_1+m_2(u_1+v_1)$, à partir de laquelle
$$
v_1=\frac{m_1-m_2}{m_1+m_2}u_1,\qquad
v_2=\frac{2m_1}{m_1+m_2}u_1.
$$
- Avec $m_1=m_2$ on a $v_1=0$ et $v_2=u_1$, donc les vitesses sont échangées.
- Avec $m_1<m_2$ le coefficient de $v_1$ est négatif, donc le premier corps rebondit.

En plusieurs dimensions, les composantes de la quantité de mouvement et l’énergie cinétique totale se conservent. Dans le plan, il y a quatre composants finaux inconnus et trois équations, de sorte qu’un repère géométrique supplémentaire peut être nécessaire, par exemple la direction de sortie de l’un des corps.
:::

:::esempio{titolo="Rebond du corps le plus léger"}
Avec $m_1=1\,\mathrm{kg}$, $m_2=3\,\mathrm{kg}$, $u_1=4\,\mathrm{m/s}$ et $u_2=0$, les formules donnent
$$
v_1=\frac{1-3}{1+3}\cdot4\,\mathrm{m/s}=-2\,\mathrm{m/s},\qquad
v_2=\frac{2\cdot1}{1+3}\cdot4\,\mathrm{m/s}=2\,\mathrm{m/s}.
$$
La quantité de mouvement initiale vaut $1\cdot4\,\mathrm{kg\cdot m/s}=4\,\mathrm{kg\cdot m/s}$ et la quantité de mouvement finale vaut $\big(1\cdot(-2)+3\cdot2\big)\,\mathrm{kg\cdot m/s}=4\,\mathrm{kg\cdot m/s}$. L’énergie cinétique initiale est $\dfrac12\cdot1\cdot4^2\,\mathrm J=8\,\mathrm J$ et la dernière est $\dfrac12\cdot1\cdot2^2\,\mathrm J+\dfrac12\cdot3\cdot2^2\,\mathrm J=2\,\mathrm J+6\,\mathrm J=8\,\mathrm J$. Les deux quantités sont conservées, donc le résultat est celui d’une collision élastique.
:::

:::esempio{titolo="Choc élastique dans le référentiel du centre de masse"}
Sur une droite, une masse $1\,\mathrm{kg}$ se déplaçant à $6\,\mathrm{m/s}$ se heurte élastiquement à une masse $2\,\mathrm{kg}$ stationnaire. La vitesse du centre de masse est
$$
V=\frac{1\cdot6+2\cdot0}{1+2}\,\mathrm{m/s}=2\,\mathrm{m/s}.
$$
Dans le référentiel du centre de masse, $V$ est soustrait de chaque vitesse, de sorte que les vitesses initiales sont $6-2=+4\,\mathrm{m/s}$ et $0-2=-2\,\mathrm{m/s}$. Dans une collision élastique unidimensionnelle avec échange non nul, dans ce référentiel chaque corps inverse sa vitesse et garde sa norme. Cela donne $-4$ et $+2\,\mathrm{m/s}$. L’ajout de $2\,\mathrm{m/s}$ donne encore les vitesses de laboratoire $-2$ et $+4\,\mathrm{m/s}$. En une seule étape, la vitesse finale du laboratoire est $v=2V-u$, par exemple $2\cdot2-6=-2$.

Avant et après le choc, la quantité de mouvement vaut $1\cdot6=1\cdot(-2)+2\cdot4=6\,\mathrm{kg\cdot m/s}$. L’énergie cinétique est $\dfrac12\cdot1\cdot6^2\,\mathrm J=18\,\mathrm J$ avant et $\big(\dfrac12\cdot1\cdot2^2+\dfrac12\cdot2\cdot4^2\big)\,\mathrm J=(2+16)\,\mathrm J=18\,\mathrm J$ après.

::grafico{assi=0 vettori="0,1.5,4,1.5,u₁;0,1,-2,1,u₂;0,0,-4,0,v₁;0,-.5,2,-.5,v₂" linee="0,-1 0,2" xmin=-5.2 xmax=5.2 ymin=-1.2 ymax=2.2 titolo="Au-dessus, approche des vitesses dans le référentiel du centre de masse. Ci-dessous, le renversement après la collision."}
:::

:::osservazione{titolo="Directions après le choc de deux masses égales dans le plan"}
Le **produit scalaire** de deux vecteurs est $\vec a\cdot\vec b=ab\cos\theta$, où $\theta$ (lire «theta») est l’angle entre les deux vecteurs. Il est zéro lorsque les vecteurs sont perpendiculaires, parce que $\cos90^\circ=0$, et le produit scalaire d’un vecteur avec lui-même est le carré de sa norme, $\vec a\cdot\vec a=a^2$.

Deux rondelles de masse égale $m$ se heurtent élastiquement sur un plan avec une impulsion extérieure négligeable. L’un d’eux est au repos. Soit $\vec u$ la seule vitesse initiale et $\vec v_1,\vec v_2$ les deux dernières. En divisant l’équation de conservation de la quantité de mouvement par $m$, on obtient $\vec u=\vec v_1+\vec v_2$. La conservation de l’énergie cinétique, divisée par $\dfrac12m$, donne $u^2=v_1^2+v_2^2$. Le carré de la première équation est
$$
u^2=(\vec v_1+\vec v_2)\cdot(\vec v_1+\vec v_2)=v_1^2+v_2^2+2\vec v_1\cdot\vec v_2.
$$
La comparer avec la deuxième équation laisse $2\vec v_1\cdot\vec v_2=0$. Si les deux rondelles se déplacent après le contact, les normes $v_1$ et $v_2$ ne sont pas nulles, donc $\cos\theta=0$ et les deux directions sortantes sont perpendiculaires. Si l’on s’arrête, son vecteur est zéro et le produit est zéro même sans angle défini.
:::
