---
titolo: "Mouvement rectiligne"
sommario: "Décrire la position, la vitesse et l’accélération d’un mobile. Interpréter les graphiques et utiliser les équations horaires pour étudier un freinage ou un mouvement en plusieurs phases."
---

## Position et déplacement

:::definizione{#posizione titolo="Coordonnées et intervalle de temps"}
On assimile le corps en mouvement à un **point matériel**. On néglige donc sa forme et ses dimensions. Le point matériel se déplace en ligne droite. Pour décrire le mouvement, on fixe trois éléments.

- L’**origine** est le point de la droite à partir duquel on mesure les distances.
- Le **sens positif** est celui dans lequel la coordonnée augmente. La droite munie de son origine et de son sens positif forme l’axe $x$.
- L’horloge indique le temps $t$, mesuré en secondes.

Origine, direction et horloge ensemble forment le **référentiel**. La **position** $x(t)$, qui se lit « $x$ de $t$ », est la coordonnée du point matériel à l’instant $t$. La coordonnée est positive si la particule se trouve du côté de la direction positive par rapport à l’origine, et négative si elle se trouve du côté opposé. Si l’origine est déplacée le long de l’axe sans inverser sa direction, toutes les coordonnées changent de la même quantité. La différence entre deux coordonnées reste toutefois la même.

Le symbole $\Delta$ est la lettre capitale grecque delta et indique la différence entre une valeur finale et une valeur initiale. Les sous-titres $i$ et $f$ représentent «initial» et «final». Entre les temps $t_i$ et $t_f$, avec $t_f>t_i$, deux quantités sont définies.

- Le **déplacement** est $\Delta x=x(t_f)-x(t_i)$, c’est-à-dire la coordonnée finale moins la première.
- Le temps écoulé est $\Delta t=t_f-t_i$.

Le signe de $\Delta x$ indique quel côté de sa position de départ la particule se termine. Si $\Delta x>0$, la particule se termine sur le côté de la direction positive. Si $\Delta x<0$, il se termine du côté opposé. La **distance parcourue** est la somme des longueurs des segments effectivement parcourus, chacune comptée positivement.

Une particule se déplace de $x=2\,\mathrm m$ à $x=9\,\mathrm m$ puis retourne à $x=5\,\mathrm m$. Son déplacement total est de $\Delta x=5\,\mathrm m-2\,\mathrm m=3\,\mathrm m$. La jambe extérieure mesure $9-2=7\,\mathrm m$ et la jambe de retour $9-5=4\,\mathrm m$, de sorte que la distance parcourue est $7+4=11\,\mathrm m$. Sur le graphique position-temps, avec le temps sur l’axe horizontal et la position verticale, la particule monte de $2\,\mathrm m$ à $9\,\mathrm m$ dans le premier $2\,\mathrm s$, puis tombe à $5\,\mathrm m$ au temps $4\,\mathrm s$.

Lorsque l’axe est inversé, le déplacement change de signe, et il en va de même pour la vitesse et l’accélération. La distance et la durée ne dépendent pas de ce choix. Par conséquent, dans un calcul, la direction est fixée au début et maintenue jusqu’à ce que le résultat soit interprété.
:::

::grafico{curve="t,2+3.5*t,0,2;t,13-2*t,2,4" punti="0,2,pieno;2,9,pieno;4,5,pieno" xmin=-0.2 xmax=4.4 ymin=0 ymax=10 nomi="t (s),x (m)" titolo="La direction s’inverse à 2 s. Distance parcourue est de 11 m et déplacement total est de 3 m"}

:::esempio{titolo="Un même mouvement décrit à partir de deux origines"}
Capteur A enregistre un chariot qui passe de $x=3\,\mathrm m$ à $x=11\,\mathrm m$ en $4\,\mathrm s$. Le capteur B a son origine au point où A étiquette $5\,\mathrm m$ et utilise la même direction positive. Chaque coordonnée de B, écrite avec un premier comme $x'$, est donc la coordonnée de A réduite de $5\,\mathrm m$. Dans le référentiel de B, le chariot passe de $x'=3-5=-2\,\mathrm m$ à $x'=11-5=6\,\mathrm m$. Les coordonnées des deux paramètres changent chacune par $-5\,\mathrm m$. La soustraction de la coordonnée initiale de la dernière donne toutefois le même déplacement pour les deux capteurs.
$$
\Delta x=11\,\mathrm m-3\,\mathrm m=8\,\mathrm m,\qquad
\Delta x'=6\,\mathrm m-(-2\,\mathrm m)=8\,\mathrm m.
$$
La vitesse moyenne, c’est-à-dire le déplacement divisé par le temps écoulé, est donc $\dfrac{8\,\mathrm m}{4\,\mathrm s}=2\,\mathrm{m/s}$ pour les deux. Si B pointe son axe dans la direction opposée, chaque coordonnée devient $x'=5\,\mathrm m-x$, et les coordonnées sont $x'_i=2\,\mathrm m$ et $x'_f=-6\,\mathrm m$. La vitesse moyenne devient $\dfrac{-6-2}{4}\,\mathrm{m/s}=-2\,\mathrm{m/s}$ et décrit le même mouvement en utilisant la convention de signal du capteur B. Sur le graphique, les trois droites sont le mouvement vu par A ($x_A$), par B avec la même direction ($x_B^{(+)}$) et par B avec la direction opposée ($x_B^{(-)}$).

::grafico{curve="t,3+2*t,0,4;t,-2+2*t,0,4;t,2-2*t,0,4" legenda="x_A;x_B^{(+)};x_B^{(-)}" punti="0,3,pieno;0,-2,pieno;0,2,pieno;4,11,pieno;4,6,pieno;4,-6,pieno" xmin=0 xmax=4.55 ymin=-8 ymax=12 nomi="t (s),x (m)" titolo="Les trois droites décrivent un mouvement. La déviation de l’axe inverse la pente."}
:::

## Vitesse moyenne et instantanée

:::definizione{#velocita titolo="Changement de position"}
La **vitesse moyenne** entre deux fois est le déplacement divisé par le temps écoulé.
$$
v_m=\frac{\Delta x}{\Delta t}
$$
Il est mesuré en mètres par seconde, $\mathrm{m/s}$. Sur un graphique position-temps, la vitesse moyenne est la pente du segment reliant les deux points enregistrés. La **pente** d’un segment est le rapport entre le changement de la coordonnée verticale et le changement de la coordonnée horizontale, ici $\dfrac{\Delta x}{\Delta t}$. La droite à travers deux points d’un graphique est appelée un **Secant**.

La **vitesse moyenne** est la distance parcourue divisée par le temps écoulé, donc elle n’est jamais négative. Lors d’un voyage en arrière et en sortie, la vitesse moyenne est nulle, car le déplacement est nul, alors que la vitesse moyenne est positive. Dans le mouvement de $2\,\mathrm m$ à $9\,\mathrm m$ et de retour à $5\,\mathrm m$, qui a duré $4\,\mathrm s$, la vitesse moyenne est de $\dfrac{3}{4}\,\mathrm{m/s}=0.75\,\mathrm{m/s}$ et la vitesse moyenne est de $\dfrac{11}{4}\,\mathrm{m/s}=2.75\,\mathrm{m/s}$.

La **vitesse instantanée** $v$ est la vitesse à un seul instant, comme celui montré par un compteur de vitesse. On le trouve en calculant la vitesse moyenne sur des intervalles plus courts et plus courts autour de l’instant d’intérêt, à condition que ces valeurs approchent un seul nombre. La vitesse instantanée est positive si la particule se déplace dans la direction positive et négative dans la direction opposée. Sa valeur sans signe est appelée **norme** de la vitesse, ou **vitesse**.

Géométriquement, la vitesse instantanée est la pente de la **tangente** au graphique de $x(t)$ à ce moment, c’est-à-dire de la droite passant par le point du graphique avec la même pente que le graphique. Si le graphique a un coin, c’est-à-dire un point où il forme un angle, la pente de la pièce à sa gauche et celle de la pièce à sa droite peuvent différer. Un **modèle** est une description simplifiée du mouvement. Un modèle à corner tranchant décrit les positions avant et après une manœuvre rapide, mais il ne donne pas une vitesse unique au temps de commutation idéalisé.

Considérer $x(t)=2t^2$, avec $x$ en mètres et $t$ en secondes. Pour trouver la pente à $t=1\,\mathrm s$, calculer la vitesse moyenne entre le temps $1$ et le temps $1+h$, où $h$ est une courte durée.
$$
\frac{x(1+h)-x(1)}{h}
=\frac{2(1+h)^2-2}{h}
=\frac{2+4h+2h^2-2}{h}
=\frac{4h+2h^2}{h}=4+2h.
$$
Dans la dernière étape, l’expression est divisée par $h$, et la division est possible parce que $h$ est petite mais non nulle. Lorsque $h$ se rapproche de zéro, le rapport $4+2h$ approche de $4$, de sorte que la vitesse instantanée à $1\,\mathrm s$ est de $4\,\mathrm{m/s}$. Le graphique montre la parabole $x=2t^2$ et sa tangente au point avec les coordonnées $1\,\mathrm s$ et $2\,\mathrm m$.
:::

::grafico{f="2*x^2;4*x-2" punti="1,2,pieno" xmin=0 xmax=2 ymin=0 ymax=8.5 nomi="t (s),x (m)" titolo="La tangente à t égale à 1 s a une pente de 4 m/s"}

:::esempio{titolo="Estimation de la vitesse à partir des positions échantillonnées"}
Un capteur qui enregistre la position à certains moments seulement effectue **Échantillonnage**. Le capteur enregistre les positions de $4\,\mathrm m$, $9\,\mathrm m$ et $16\,\mathrm m$ aux fois $2\,\mathrm s$, $3\,\mathrm s$ et $4\,\mathrm s$.

- La pente de l’intervalle avant $3\,\mathrm s$ est $\dfrac{9-4}{3-2}\,\mathrm{m/s}=5\,\mathrm{m/s}$.
- La pente pour l’intervalle suivant est $\dfrac{16-9}{4-3}\,\mathrm{m/s}=7\,\mathrm{m/s}$.
- Les deux points extérieurs donnent l’estimation centrée sur le temps $3\,\mathrm s$, qui est $\dfrac{16-4}{4-2}\,\mathrm{m/s}=6\,\mathrm{m/s}$.

Dans le modèle d’accélération constante, la vitesse change linéairement, c’est-à-dire en quantités égales en temps égaux. Par conséquent, la vitesse moyenne sur l’intervalle est égale à la vitesse au milieu du temps. Sur le graphique, cela montre que le scant à travers les points $2\,\mathrm s$ et $4\,\mathrm s$ est parallèle à la tangente à $3\,\mathrm s$. Pour le mouvement arbitraire, l’échantillonnage ne donne que des vitesses moyennes. Il pourrait y avoir un arrêt ou un renversement entre deux lectures qui pourraient manquer aux données. Des lectures plus espacées ou un modèle du mouvement sont nécessaires pour juger de la fiabilité de l’estimation de la vitesse instantanée.

Un autre référentiel, à $t=3.5\,\mathrm s$, donne une position de $12.4\,\mathrm m$ avec **incertitude** $0.2\,\mathrm m$. L’incertitude signifie que la position réelle se situe entre $12.4-0.2=12.2\,\mathrm m$ et $12.4+0.2=12.6\,\mathrm m$.

- Le modèle $x=t^2$ prédit $3.5^2=12.25\,\mathrm m$.
- **interpolation** droite, c’est-à-dire que le segment qui relie les données à $3\,\mathrm s$ et à $4\,\mathrm s$, prédit $\dfrac{9+16}{2}\,\mathrm m=12.5\,\mathrm m$ à mi-parcours de l’intervalle.

Les deux prédictions se situent dans l’intervalle indiqué, donc les deux sont **compatible** avec la mesure. Le référentiel supplémentaire rend les lectures plus espacées dans le temps, mais sa précision laisse toujours les deux modèles compatibles sur ce court intervalle.

Si chacune des valeurs extérieures, aux points $2\,\mathrm s$ et $4\,\mathrm s$, présente une erreur de position maximale de $0.2\,\mathrm m$, le déplacement estimé peut être désactivé au maximum de $0.2+0.2=0.4\,\mathrm m$. L’effet le plus important se produit lorsqu’une lecture est élevée et l’autre faible. Sur $2\,\mathrm s$, l’erreur de vitesse moyenne peut donc atteindre $\dfrac{0.4}{2}\,\mathrm{m/s}=0.2\,\mathrm{m/s}$. Une erreur zéro offset, c’est-à-dire un zéro décalé de l’instrument qui ajoute le même montant à chaque lecture, annule la différence. L’incertitude calculée concerne la mesure de la vitesse moyenne. L’identifier avec la vitesse instantanée à $3\,\mathrm s$ nécessite également le modèle.

::grafico{f="x^2" curve="t,6*t-8,2,4;t,6*t-9,2.3,3.88" legenda="\text{Mouvement};\text{Secante};\text{Tangente}" punti="2,4,pieno;3,9,pieno;4,16,pieno" segmenti="3,3,3,9" xmin=1.8 xmax=4.3 ymin=2 ymax=18.5 nomi="t (s),x (m)" titolo="Le scant à travers les deux lectures extérieures est parallèle à la tangente au milieu de l’heure."}
:::

## Mouvement uniforme

:::teorema{#uniforme titolo="Équation du mouvement à vitesse constante"}
Un mouvement est **uniforme** lorsque la vitesse est constante. À vitesse constante, des intervalles de temps égaux produisent des déplacements égaux. Si $x_0$ est la position au temps $t_0$, dans le temps $t-t_0$, la particule se déplace par $v(t-t_0)$, donc
$$
x(t)=x_0+v(t-t_0).
$$
Cette formule s’appelle l’**équation du mouvement**, car elle donne la position à chaque instant. Par exemple, avec $x_0=9\,\mathrm m$ à $t_0=3\,\mathrm s$ et $v=2\,\mathrm{m/s}$, à l’époque $8\,\mathrm s$ on a $x=9+2\cdot(8-3)=19\,\mathrm m$.

Sur le graphique de $x$ contre $t$, l’équation de mouvement est une droite avec la pente $v$. Avec une vitesse négative, la droite descend, car la coordonnée diminue. Une droite parallèle à l’axe temporel a une pente nulle et représente le repos. Le **Intercepter** sur l’axe vertical est la valeur de $x$ à $t=0$, et il n’est égal à $x_0$ que si $t_0=0$. Dans l’exemple précédent $x(t)=9+2(t-3)=3+2t$, l’intersection est donc $3\,\mathrm m$ et diffère de $x_0=9\,\mathrm m$.

Deux particules se rencontrent lorsqu’elles ont la même position en même temps. Pour localiser la réunion, les deux équations de mouvement sont écrites dans le même référentiel et avec la même horloge. Les coordonnées sont alors définies égales. Les équations $x_A(t)=4+3t$ et $x_B(t)=22-t$ sont écrites en **Unités SI**, c’est-à-dire dans les unités du Système international : $x$ en mètres et $t$ en secondes.
$$
4+3t=22-t\ \Longrightarrow\ 4t=18\ \Longrightarrow\ t=\frac{18}{4}\,\mathrm s=4.5\,\mathrm s.
$$
Substituer ce temps dans les deux équations donne $x_A=4+3\cdot4.5=17.5\,\mathrm m$ et $x_B=22-4.5=17.5\,\mathrm m$. Cette vérification évite de confondre une réunion avec deux passes dans la même position à des moments différents. On peut trouver la même heure à partir de la distance entre les deux particules. Au départ, c’est $22-4=18\,\mathrm m$ et, puisque les particules se déplacent l’une vers l’autre, elle diminue chaque seconde de $3+1=4\,\mathrm m$, la somme des deux vitesses. Sur le graphique, la réunion est le point où les deux droites se croisent.
:::

::grafico{f="4+3*x;22-x" punti="4.5,17.5,pieno" xmin=0 xmax=6 ymin=0 ymax=26 nomi="t (s),x (m)" titolo="L’intersection signifie la même position en même temps"}

:::osservazione{#moto-a-tratti titolo="Étapes successives"}
Si le mouvement a plusieurs étapes, chaque étape a sa propre durée et ses données initiales. La deuxième étape commence par la position atteinte dans la première. Une particule commence à partir de $x=0$.

- Pendant trois secondes à $4\,\mathrm{m/s}$, il se déplace par $4\cdot3=12\,\mathrm m$.
- Dans les deux secondes suivantes, à la vitesse $-2\,\mathrm{m/s}$, le déplacement est $(-2)\cdot2=-4\,\mathrm m$.

Le déplacement total est de $12-4=8\,\mathrm m$ dans $5\,\mathrm s$, donc la vitesse moyenne est de $\dfrac{8}{5}\,\mathrm{m/s}=1.6\,\mathrm{m/s}$. La moyenne arithmétique des deux vitesses est plutôt $\dfrac{4+(-2)}{2}\,\mathrm{m/s}=1\,\mathrm{m/s}$, car elle leur donne un poids égal même si elles durent différentes quantités de temps.

Lorsque l’équation d’un stade utilise le temps mesuré à partir du changement d’étape, la deuxième étape commence par $t-t_1$, où $t_1$ est le temps de commutation. Dans le mouvement qui vient de décrire $t_1=3\,\mathrm s$ et le deuxième stade a l’équation $x=12-2(t-3)$, qui donne $8\,\mathrm m$ à $t=5\,\mathrm s$. L’équation d’un seul stade est appelée un **branche**. Une solution obtenue d’une branche ne représente un événement que si le temps calculé se situe dans l’intervalle de cette branche.
:::

:::esempio{titolo="Durées différentes sur des distances égales"}
Un cycliste couvre $600\,\mathrm m$ à $6\,\mathrm{m/s}$, puis un autre $600\,\mathrm m$ dans la même direction à $3\,\mathrm{m/s}$. Le premier segment prend $\dfrac{600}{6}\,\mathrm s=100\,\mathrm s$ et le second prend $\dfrac{600}{3}\,\mathrm s=200\,\mathrm s$. Elle couvre $1200\,\mathrm m$ en $300\,\mathrm s$ en tout, donc sa vitesse moyenne est $\dfrac{1200}{300}\,\mathrm{m/s}=4\,\mathrm{m/s}$. La moyenne arithmétique des deux vitesses serait de $\dfrac{6+3}{2}\,\mathrm{m/s}=4.5\,\mathrm{m/s}$ et s’appliquerait aux segments de durée égale. Sur des distances égales, le segment lent prend plus de temps et pèse plus dans la moyenne. Si le cycliste couvrait le deuxième segment dans la direction opposée, il reprendrait le départ après $300\,\mathrm s$. Sa vitesse moyenne resterait $4\,\mathrm{m/s}$, alors que sa vitesse moyenne serait nulle.
:::

:::esempio{titolo="Une rencontre pendant un arrêt"}
Trolley A commence à $2\,\mathrm m$ et voyage à $4\,\mathrm{m/s}$ jusqu’à $3\,\mathrm s$, quand il atteint $2+4\cdot3=14\,\mathrm m$. Il reste immobile jusqu’à $6\,\mathrm s$ et retourne ensuite à $-2\,\mathrm{m/s}$. Le chariot B suit $x_B(t)=26-3t$ dans les unités SI. Les équations de A forment trois branches.

- Jambe vers l’extérieur, pour $0\leq t\leq3$ : $x_A=2+4t$.
- Arrête, pour $3\leq t\leq6$ : $x_A=14$.
- Jambe arrière, pour $t\geq6$ : $x_A=14-2(t-6)=26-2t$.

$x_B$ est réglé à chaque branche et l’intervalle est vérifié.

- Jambe extérieure : $2+4t=26-3t$ donne $7t=24$, c’est-à-dire $t=\dfrac{24}{7}\,\mathrm s\simeq3.4\,\mathrm s$. Cette période dépasse la durée de la première jambe de A, de sorte que les deux chariots ne se rencontrent pas sur cette jambe.
- Arrêt : $14=26-3t$ donne $3t=12$, c’est-à-dire $t=4\,\mathrm s$, qui se trouve dans le stop.
- Jambe de retour : $26-2t=26-3t$ donne $t=0$, qui tombe à l’extérieur de la branche.

La seule rencontre est à quatre secondes, alors que A est stationnaire à $14\,\mathrm m$. Les essais de chaque intervalle permettent également d’exclure une seconde rencontre apparente obtenue en étendant la droite de retour. Sur le graphique, l’équation de A a la partie horizontale de l’arrêt, et le point I est la rencontre.

::grafico{f="2+4*x-2*((x-3)+abs(x-3))-((x-6)+abs(x-6));26-3*x" legenda="x_A;x_B" punti="3,14,pieno;4,14,pieno;6,14,pieno" segmenti="4,0,4,14" etichette="4.12,14.97,I" xmin=0 xmax=8.4 ymin=0 ymax=26.9 nomi="t (s),x (m)" titolo="Un arrêt à 3 s et redémarre à 6 s. L’intersection I est à 4 s, pendant l’arrêt."}
:::

## Accélération

:::definizione{#accelerazione titolo="Variation de la vitesse"}
L’**accélération moyenne** sur un intervalle est la variation de vitesse divisée par le temps écoulé.
$$
a_m=\frac{v_f-v_i}{t_f-t_i}
$$
Son unité est $\mathrm{m/s^2}$, lire « mètres par seconde au carré ». Une accélération de $2\,\mathrm{m/s^2}$ signifie que la vitesse change de $2\,\mathrm{m/s}$ chaque seconde. L’**accélération instantanée** $a$ est la pente de la tangente sur le graphique vitesse-temps, qui a du temps sur l’axe horizontal et de la vitesse sur le graphique vertical. Passer de $v_i=4\,\mathrm{m/s}$ à $v_f=-2\,\mathrm{m/s}$ dans $3\,\mathrm s$ donne
$$
a_m=\frac{-2-4}{3}\,\mathrm{m/s^2}=\frac{-6}{3}\,\mathrm{m/s^2}=-2\,\mathrm{m/s^2}.
$$
Si la vitesse est continue, c’est-à-dire qu’elle change sans sauter, elle passe par zéro dans l’intervalle, car elle passe d’une valeur positive à une valeur négative. La valeur finale, cependant, ne dit pas à quel moment elle passe à zéro.

Le signe de l’accélération indique comment la vitesse signée, c’est-à-dire la vitesse avec son signe, change.

- Si $v$ et $a$ ont le même signe, la norme de $v$ augmente.
- Si leurs signes sont opposés, la norme diminue et le corps ralentit. Une accélération opposée à la vitesse est appelée un **décélération**. Dans les problèmes de freinage, sa norme est écrite $d$, et avec l’axe le long du mouvement l’accélération est $a=-d$.

Avec $v<0$ et $a<0$, la particule s’accélère dans la direction négative. Par exemple, la vitesse peut passer de $-3\,\mathrm{m/s}$ à $-9\,\mathrm{m/s}$. Un instant avec $v=0$ peut marquer un renversement avec une accélération non nulle. Sur le graphique de $v=4-2t$, la vitesse est nulle à $2\,\mathrm s$, alors que l’accélération est toujours de $-2\,\mathrm{m/s^2}$.
:::

::grafico{f="4-2*x" punti="2,0,pieno;3,-2,pieno" xmin=0 xmax=3.3 ymin=-3 ymax=5 nomi="t (s),v (m/s)" titolo="Avant 2 s, la vitesse tombe. Il monte alors dans la direction négative"}

:::esempio{titolo="Accélération constante à partir de trois positions"}
Un chariot a $x(0)=0\,\mathrm m$. Deux photographies prises après $1\,\mathrm s$ et $2\,\mathrm s$ donnent des positions de $7\,\mathrm m$ et $20\,\mathrm m$.

- Les deux déplacements d’une seconde sont $7-0=7\,\mathrm m$ et $20-7=13\,\mathrm m$, de sorte que les vitesses moyennes sont $7\,\mathrm{m/s}$ et $13\,\mathrm{m/s}$.
- Si l’accélération est constante, ce sont les vitesses aux points médians $0.5\,\mathrm s$ et $1.5\,\mathrm s$.
- La vitesse augmente de $13-7=6\,\mathrm{m/s}$ dans $1\,\mathrm s$, donc $a=6\,\mathrm{m/s^2}$.
- Retourner une demi-seconde à $t=0$ soustrait $6\cdot0.5=3\,\mathrm{m/s}$ et donne $v_0=7-3=4\,\mathrm{m/s}$.

Avec ces données, l’équation de mouvement, dérivée dans la section sur le mouvement accéléré uniforme, est $x(t)=4t+3t^2$ en unités SI. Il reproduit les deux photographies, car $x(1)=4+3=7\,\mathrm m$ et $x(2)=8+12=20\,\mathrm m$. Une quatrième photographie permettrait d’essayer le modèle sur un autre intervalle.

Supposons que la quatrième image à $t=3\,\mathrm s$ donne $38.7\,\mathrm m$ avec incertitude $0.1\,\mathrm m$. Pour cette vérification, les lectures précédentes, traitées comme exactes, sont considérées comme la référence du modèle.

| $t$ (s) | Mesure de $x$ (m) | $x$ prévu (m) |
| ---: | ---: | ---: |
| 0 | 0 | 0 |
| 1 | 7 | 7 |
| 2 | 20 | 20 |
| 3 | $38.7\pm0.1$ | 39 |

Le modèle prévoit $4\cdot3+3\cdot3^2=12+27=39\,\mathrm m$ pour la nouvelle mesure. L’**écart**, c’est-à-dire la différence entre la valeur prédite et la valeur mesurée, est $39-38.7=0.3\,\mathrm m$. Il dépasse l’incertitude indiquée, de sorte que $39\,\mathrm m$ tombe en dehors de l’intervalle de $38.6\,\mathrm m$ à $38.8\,\mathrm m$. Si les temps sont exacts, la quatrième image est incompatible avec le **extrapolation**, c’est-à-dire avec l’utilisation du modèle en dehors de la plage des données à partir desquelles elle a été dérivée. La vérification des horloges et l’ajout de lectures supplémentaires séparent une erreur de chronométrage d’un changement d’accélération. Le graphique zoome dans près de $3\,\mathrm s$, montrant la lecture de $38.7\,\mathrm m$, sa barre d’erreur et la valeur prédite de $39\,\mathrm m$ marquée par le cercle ouvert.

::grafico{f="4*x+3*x^2" legenda="x=4t+3t^2" punti="3,38.7,pieno;3,39,vuoto" linee="3,38.6 3,38.8;2.994,38.6 3.006,38.6;2.994,38.8 3.006,38.8" etichette="3.012,38.72,38.7 m;2.964,39.09,39 m" xmin=2.93 xmax=3.07 ymin=37.5 ymax=40.6 nomi="t (s),x (m)" titolo="Près de 3 s, le modèle passe au-dessus de la barre d’erreur de la quatrième lecture."}
:::

## Équations du mouvement uniformément accéléré

:::teorema{#uniformemente-accelerato titolo="Position et vitesse à accélération constante"}
Un mouvement avec accélération constante est appelé **uniformément accéléré**. Avec $t$ mesuré depuis le début de l’étape, et avec $x_0$ et $v_0$, la position et la vitesse au temps $t=0$,
$$
v=v_0+at,\qquad x=x_0+v_0t+\tfrac12at^2,\qquad
v^2=v_0^2+2a(x-x_0).
$$
La première relation représente la variation de vitesse, qui est $at$ en $t$ secondes.

Pour la seconde, la vitesse change linéairement, donc sa valeur moyenne est $\dfrac{v_0+v}{2}$. Le déplacement est la vitesse moyenne multipliée par $t$. Substituer $v=v_0+at$ donne
$$
x-x_0=\frac{v_0+v}{2}\,t=\frac{v_0+v_0+at}{2}\,t=v_0t+\tfrac12at^2.
$$
Pour le troisième, les deux côtés de la première relation, écrits sous la forme de $v-v_0=at$, sont multipliés par le facteur $v+v_0$. Le côté gauche devient $v^2-v_0^2$, car le produit d’une somme et d’une différence est la différence des carrés. Sur la droite, le produit $(v+v_0)t$ apparaît, qui par la deuxième relation est $2(x-x_0)$.
$$
v^2-v_0^2=a\,(v+v_0)\,t=2a(x-x_0).
$$
Cette relation ne contient pas de temps et est appelée relation sans temps.

La dernière équation contient $v^2$. Une racine carrée donne la grandeur mais pas le signe. Par exemple, $v^2=25\,\mathrm{m^2/s^2}$ détient à la fois pour $v=5\,\mathrm{m/s}$ et pour $v=-5\,\mathrm{m/s}$. Un objet jeté vers le haut passe la même hauteur sur le chemin de haut et sur le chemin de bas. Pour distinguer les deux événements, il faut du temps ou des renseignements supplémentaires sur l’orientation.

Pour le freinage de $v_0=20\,\mathrm{m/s}$ à $v=0$ à l’accélération $-5\,\mathrm{m/s^2}$, les deux calculs suivants sont maintenus.

- Dès la première relation $0=20-5t$, le temps de freinage est donc $t=4\,\mathrm s$.
- De la relation temps libre $0=20^2+2\cdot(-5)\cdot(x-x_0)$, la distance de freinage est donc $x-x_0=\dfrac{400}{10}\,\mathrm m=40\,\mathrm m$.

Le **temps de réaction** est le temps entre le moment où le conducteur voit l’obstacle et le début du freinage. Si elle dure une seconde, le véhicule la couvre à vitesse constante et ajoute une autre $20\cdot1=20\,\mathrm m$. Après l’arrêt, le modèle de freinage est remplacé par une étape de repos, avec $v=0$, si le véhicule reste immobile. Sur le graphique vitesse-temps, le rectangle correspond au temps de réaction et le triangle au freinage.
:::

::grafico{curve="t,20,0,1;t,25-5*t,1,5" area="20;0;0;1|25-5*x;0;1;5" segmenti="1,0,1,20;5,0,6,0" punti="1,20,pieno;5,0,pieno" xmin=0 xmax=6.2 ymin=-0.5 ymax=24 nomi="t (s),v (m/s)" titolo="L’intervalle de réaction contribue à un rectangle avant le triangle de freinage"}

:::esempio{titolo="Deux passages à la même hauteur"}
Une balle quitte le sol à $15\,\mathrm{m/s}$ vers le haut. Le symbole $g$ indique la norme de l’accélération due à la gravité, qui se trouve près du sol à environ $9.81\,\mathrm{m/s^2}$ ; ici, $g=10\,\mathrm{m/s^2}$ est utilisé. L’axe pointant vers le haut étant $a=-10\,\mathrm{m/s^2}$, la hauteur en mètres est $x(t)=15t-5t^2$ lorsque le temps est exprimé en secondes. Pour trouver quand il atteint $10\,\mathrm m$, l’équation est résolue, divisée par $-5$ dans la deuxième étape.
$$
15t-5t^2=10,\qquad t^2-3t+2=0,\qquad (t-1)(t-2)=0.
$$
Les deux passes se produisent aux niveaux $t=1\,\mathrm s$ et $t=2\,\mathrm s$. L’équation de vitesse $v(t)=15-10t$ donne $5\,\mathrm{m/s}$ vers le haut et $-5\,\mathrm{m/s}$ dans la direction choisie, respectivement. À la même hauteur, les grandeurs sont d’accord, tandis que la pente de la courbe change de signe, positive à P et négative à Q. La hauteur maximale A est atteinte lorsque $v=0$, c’est-à-dire à $t=1.5\,\mathrm s$, et égale $15\cdot1.5-5\cdot1.5^2=11.25\,\mathrm m$. Le temps $1.5\,\mathrm s$ est à mi-chemin entre les deux passages, car la parabole est symétrique à peu près à la hauteur maximale. Si la balle est prise sur son premier passage, le modèle de vol s’arrête là et la seconde racine décrit seulement le chemin qu’elle aurait suivi sans être prise.

::grafico{curve="t,15*t-5*t^2,0,3" punti="1,10,pieno;2,10,pieno;1.5,11.25,pieno" segmenti="1,0,1,10;2,0,2,10;1,10,2,10" etichette="0.81,10.53,P;2.16,10.05,Q;1.52,11.8,A" xmin=0 xmax=3.32 ymin=0 ymax=12.8 nomi="t (s),x (m)" titolo="La position est la même à P et Q. La tangente pointe vers le haut à P et vers le bas à Q."}
:::

## Lecture de graphiques et chute libre

:::osservazione{#grafici-caduta titolo="Pentes et aires"}
Sur un graphique vitesse-temps, la **zone signée** entre la courbe et l’axe du temps donne le déplacement. Zone au-dessus de l’axe, où $v>0$, est positif, et zone au-dessous, où $v<0$, est négatif. La raison est claire dans un stade à vitesse constante, où le déplacement $v\,\Delta t$ est la zone du rectangle avec la base $\Delta t$ et la hauteur $v$. Pour trouver la distance parcourue, on ajoute la norme des zones.

Si $v$ tombe linéairement de $4$ à $-2\,\mathrm{m/s}$ dans $3\,\mathrm s$, il perd $2\,\mathrm{m/s}$ toutes les secondes et croise donc zéro à $2\,\mathrm s$.

- Le triangle positif a la zone $\tfrac12\cdot2\cdot4=4\,\mathrm m$.
- Le triangle négatif a la zone $\tfrac12\cdot1\cdot(-2)=-1\,\mathrm m$.

Le déplacement est $4-1=3\,\mathrm m$ et la distance est $4+1=5\,\mathrm m$.

Près du sol et avec une résistance de l’air négligée, un corps en **chute libre** accélère vers le bas avec la norme $g$, qui est d’environ $9.81\,\mathrm{m/s^2}$ et est parfois arrondi à $10\,\mathrm{m/s^2}$ dans les calculs. Si l’axe, marqué $y$, pointe vers le haut, $a=-g$. Pour un objet libéré du repos à la hauteur $h$, prenez $y(0)=h$ et $v_0=0$, donc $y(t)=h-\tfrac12gt^2$. Au sol, la hauteur est zéro.
$$
0=h-\tfrac12gt^2\ \Longrightarrow\ t^2=\frac{2h}{g}\ \Longrightarrow\ t=\sqrt{\frac{2h}{g}}
$$
La racine positive est choisie, car le temps écoulé depuis la libération est positif. Avec $h=20\,\mathrm m$ et $g=10\,\mathrm{m/s^2}$, on obtient $t=\sqrt{4}\,\mathrm s=2\,\mathrm s$. Ce modèle s’applique jusqu’au contact avec le sol.

Deux objets libérés de la même hauteur avec les mêmes conditions initiales se déposent ensemble dans le modèle, parce que l’équation $y=h-\tfrac12gt^2$ ne contient pas la masse. Si l’on est libéré une seconde plus tard, à la deuxième libération, la première a déjà une vitesse de norme $g\cdot1\,\mathrm s$, environ $10\,\mathrm{m/s}$, et a déjà chuté environ $5\,\mathrm m$. A partir de là, les deux ont la même accélération, de sorte que la différence de vitesse, c’est-à-dire la **vitesse relative**, reste constante et la distance entre eux continue de croître. La comparaison de l’accélération seule ne montre pas que leur séparation reste constante.
:::

:::esempio{titolo="Aire algébrique lorsque la vitesse change de signe"}
Sur une piste, la vitesse change linéairement de $6\,\mathrm{m/s}$ à $-2\,\mathrm{m/s}$ dans $4\,\mathrm s$. La variation est de $-8\,\mathrm{m/s}$ en $4\,\mathrm s$, donc la vitesse perd $2\,\mathrm{m/s}$ toutes les secondes et atteint zéro après trois secondes.

- Le triangle au-dessus de l’axe a la base $3\,\mathrm s$ et la hauteur $6\,\mathrm{m/s}$, ce qui donne un déplacement de $\tfrac12\cdot3\cdot6=9\,\mathrm m$.
- Le triangle au-dessous de l’axe a la base $1\,\mathrm s$ et la hauteur de norme $2\,\mathrm{m/s}$, ce qui donne un déplacement de $-\tfrac12\cdot1\cdot2=-1\,\mathrm m$.

Le déplacement total est de $9-1=8\,\mathrm m$ et la distance parcourue est de $9+1=10\,\mathrm m$. Multiplier la moyenne des vitesses initiales et finales, $\dfrac{6+(-2)}{2}\,\mathrm{m/s}=2\,\mathrm{m/s}$, par la durée de $4\,\mathrm s$ donne également $8\,\mathrm m$, car la vitesse varie linéairement. Pour trouver la distance, le calcul est divisé là où la vitesse atteint zéro.

La zone indique la position finale lorsque la coordonnée initiale est connue. Si le point commence à $x(0)=2\,\mathrm m$, il se termine à $2+8=10\,\mathrm m$. Au renversement, sa coordonnée est $2+9=11\,\mathrm m$, puisque seul le triangle positif s’est accumulé jusqu’à ce moment. La position atteint donc un maximum à $t=3\,\mathrm s$ même si l’accélération reste constante.

::grafico{curve="t,6-2*t,0,4" area="6-2*x;0;0;3|0;6-2*x;3;4" punti="0,6,pieno;3,0,pieno;4,-2,pieno" segmenti="4,0,4,-2" etichette="0.91,1.25,+9 m;3.42,-0.38,−1 m" xmin=0 xmax=4.23 ymin=-3 ymax=7 nomi="t (s),v (m/s)" titolo="Les deux triangles contribuent à 9 m et à 1 m au déplacement."}
:::
