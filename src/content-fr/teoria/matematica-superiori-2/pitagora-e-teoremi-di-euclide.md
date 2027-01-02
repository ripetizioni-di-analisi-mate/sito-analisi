---
titolo: "Théorèmes de Pythagore et d’Euclide"
sommario: "Appliquer le théorème de Pythagore et sa réciproque, puis les théorèmes d’Euclide. Calculer des diagonales, des projections sur l’hypoténuse et des distances."
---

## Côtés de l’angle droit et hypoténuse

:::definizione{#triangolo titolo="En partant de l’angle droit"}

Un **triangle droit** est un triangle avec un angle $90^\circ$, c’est-à-dire un **angle droit** ; dans les dessins, l’angle droit est marqué d’un petit carré. Les deux côtés qui forment l’angle droit sont le **cathètes**. Le côté opposé à l’angle droit est l’**hypoténuse**. Si l’angle droit est en $A$, on note dans ce chapitre $a=AB$ et $b=AC$ les côtés de l’angle droit et $c=BC$ l’hypoténuse. $c$ indique donc toujours le côté qui n’a pas $A$ comme point de départ. Dans un dessin, l’hypoténuse peut être inclinée, horizontale ou verticale, selon la façon dont le triangle est tourné.

L’angle droit est reconnu de trois façons :

- elle est énoncée dans le texte du problème ;
- il découle du fait que deux droites sont **perpendiculaire**, c’est-à-dire qu’elles se rencontrent formant des angles droits ;
- il est déduit des longueurs des trois côtés, avec l’inverse du théorème pythagore.

Les relations entre les côtés de ce chapitre ne tiennent que dans les triangles droit, de sorte que la première étape dans chaque problème est d’identifier l’angle droit.

::grafico{assi=0 uguale=1 xmin=-0.85 xmax=5.65 ymin=-0.82 ymax=4.61 poligoni="0,0 5,0 0,3.75" linee="0.28,0 0.28,0.28 0,0.28" punti="0,0;5,0;0,3.75" etichette="-0.23,-0.38,A;5.19,-0.37,B;-0.2,4.13,C;2.5,-0.39,a;-0.42,1.85,b;2.67,2.25,c" titolo="La marque à $A$ identifie les côtés de l’angle droit et le côté opposé $BC$"}

:::

## Le théorème de Pythagore

::::teorema{#pitagora titolo="Une relation entre les carrés"}

Si un triangle est droit, le carré de l’hypoténue est égal à la somme des carrés des côtés de l’angle droit.

$$
c^2=a^2+b^2.
$$

Le **carré** d’une longueur est la longueur multipliée par elle-même ($c^2=c\cdot c$), et c’est la surface du carré avec ce côté. Puisque $a^2$ et $b^2$ sont positifs, $c^2$ est plus grand que $a^2$ et $b^2$ ; par conséquent, l’hypoténuse est le côté le plus long d’un triangle droit.

:::dimostrazione

Construire un carré de côté $a+b$ et placer une copie du triangle dans chacun de ses quatre coins, de sorte que chaque côté du grand carré soit divisé en un segment $a$ et un segment $b$. Un quadrilatère reste au centre, et chacun de ses côtés est une hypoténuse de longueur $c$.

Les angles d’un triangle s’additionnent à $180^\circ$, de sorte que les deux angles aigus d’un triangle droit mesurent ensemble $180^\circ-90^\circ=90^\circ$. À chaque sommet du quadrilatère central, sur le côté du grand carré, il y a un angle plat de $180^\circ$, composé d’un angle aigu d’un triangle, de l’autre angle aigu du triangle voisin et de l’angle du quadrilatère. L’angle du quadrilatère mesure donc $180^\circ-90^\circ=90^\circ$. Le quadrilatère central a quatre côtés égaux à $c$ et quatre angles droits, donc il est un carré de côté $c$ et sa surface est $c^2$.

::grafico{assi=0 uguale=1 xmin=-0.65 xmax=7.62 ymin=-0.66 ymax=7.67 poligoni="0,0 4,0 0,3;4,0 7,0 7,4;7,4 7,7 3,7;3,7 0,7 0,3" linee="4,0 7,4 3,7 0,3 4,0" etichette="2,-0.39,a;5.5,-0.39,b;4.95,2.15,c" titolo="La place centrale reste après avoir enlevé les quatre triangles"}

La surface de la place centrale est la surface de la grande place, $(a+b)^2$, moins la surface des quatre triangles colorés. Chaque triangle a ses côtés de l’angle droit comme base et hauteur, donc sa surface est $\dfrac{ab}{2}$. L’élargissement du carré d’un binomial, $(a+b)^2=a^2+2ab+b^2$, donne

$$
\begin{aligned}
c^2&=(a+b)^2-4\cdot\dfrac{ab}{2}\\[6pt]
&=a^2+2ab+b^2-2ab\\[6pt]
&=a^2+b^2 .
\end{aligned}
$$

:::

::::

:::esempio{titolo="Trouver le côté requis"}

Avec des pattes de $6$ cm et $8$ cm, l’hypoténue est inconnue, de sorte que les carrés sont ajoutés et la racine carrée est prise :

$$
c=\sqrt{6^2+8^2}=\sqrt{36+64}=\sqrt{100}=10\,\mathrm{cm}.
$$

La valeur $10$ cm est plus longue que les deux côtés de l’angle droit. Si les valeurs indiquées sont à la place $c=13$ cm et $a=5$ cm, l’inconnu est un côté. La soustraction de $a^2$ des deux côtés (les deux parties de l’égalité) de $c^2=a^2+b^2$ donne $b^2=c^2-a^2$ :

$$
b=\sqrt{13^2-5^2}=\sqrt{169-25}=\sqrt{144}=12\,\mathrm{cm}.
$$

Le nombre sous le signe racine s’appelle le **radicande**. Dans ce deuxième calcul, le radicande doit être positif, car le côté manquante a une longueur positive ; cela se produit parce que l’hypoténuse est plus longue que le côté connue.

Les nombres sous la racine carrée sont des longueurs carrées. Avec les deux côtés connus en centimètres, le radican est en centimètres carrés ($\mathrm{cm}^2$) et le résultat est en centimètres. Des ajouts et des soustractions sont effectués sur les carrés, puis la racine carrée positive est prise. La somme directe des côtés, $6+8=14$ cm, est la longueur de la route le long des deux jambes et est plus longue que l’hypoténuse, qui mesure $10$ cm.

:::

## La réciproque du théorème de Pythagore

::::teorema{#inverso titolo="De trois longueurs latérales à un angle droit"}

Le théorème de Pythagore part de l’angle droit et arrive à une relation entre les côtés. Le **converser théorème** va de l’autre côté : de la longueur du côté il en déduit l’angle droit.

Si trois longueurs positives $a,b,c$ forment un triangle et $c^2=a^2+b^2$, le triangle est droit avec l’angle droit du côté opposé $c$.

:::dimostrazione

Construire un deuxième triangle avec deux côtés de longueur $a$ et $b$ sur deux rayons perpendiculaires, de sorte qu’ils forment un angle droit. Ce triangle est juste, donc par le théorème Pythagore son troisième côté mesure $\sqrt{a^2+b^2}$. Par hypothèse $a^2+b^2=c^2$, la troisième partie mesure donc $c$. Les deux triangles ont alors leurs trois côtés respectivement égaux. Par le **Critères de la SSS** (côté côté), deux triangles avec trois côtés égaux sont congruents, c’est-à-dire qu’ils peuvent être placés exactement les uns sur les autres, et ils ont les mêmes angles. Par conséquent, l’angle opposé à $c$ dans le triangle donné est aussi bien droit.

:::

Sur la figure, la construction a des côtés de l’angle droit $5$ et $12$ ; le troisième côté mesure $\sqrt{25+144}=\sqrt{169}=13$. Les trois longueurs $5$, $12$, $13$ forment donc un triangle droit.

::grafico{assi=0 uguale=1 xmin=-1.05 xmax=13.03 ymin=-0.82 ymax=6.25 linee="0,0 12,0 0,5 0,0;0,0.37 0.37,0.37 0.37,0" punti="0,0;12,0;0,5" etichette="6,-0.44,12;-0.48,2.49,5;6.02,2.85,13" titolo="La construction avec les côtés de l’angle droit $5$ et $12$ correspond aux longueurs latérales données"}

::::

:::attenzione{titolo="Vérification des trois longueurs avant de décider"}

Trois longueurs forment un triangle seulement si le plus grand est inférieur à la somme des deux autres. Cette condition s’appelle les **inégalités triangulaires**.

Pour $4,5,6$ le côté le plus long satisfait $6<4+5=9$, donc un triangle existe. Les carrés donnent $4^2+5^2=16+25=41$ et $6^2=36$ ; puisque $41\ne36$, l’angle opposé à $6$ n’est pas droit. Pour $2,3,5$, nous avons $2+3=5$, donc l’inégalité du triangle n’est pas satisfaite ; les trois points seraient collinéaires et donc le triangle n’existe pas. Le contrôle de l’existence et le contrôle de l’angle droit répondent donc à deux questions différentes.

Lorsque trois longueurs positives satisfont $c^2=a^2+b^2$, l’inégalité triangle est automatiquement satisfaite. En effet

$$
(a+b)^2=a^2+2ab+b^2=c^2+2ab>c^2,
$$

et de deux longueurs positives plus grande est celle avec le plus grand carré, donc $a+b>c$. Pour décider si trois longueurs positives forment un triangle droit, il suffit donc de comparer le carré de la plus grande longueur avec la somme des carrés des deux autres. Le plus grand est choisi parce que l’hypoténuse est le côté le plus long.

:::

:::osservazione{titolo="Triplets pythagoriciens et changements d’échelle"}

Un **Pythagore triple** est composé de trois nombres d’intégraux positifs qui satisfont à l’égalité dans le théorème, comme $3,4,5$ : en effet $9+16=25$. De $3,4,5$ on obtient $9,12,15$ en multipliant chaque côté par $3$. Chaque carré est multiplié par $3^2=9$, et en effet $81+144=225=15^2$ ; les deux côtés de l’égalité restent égaux, de sorte que l’angle droit est préservé. La diagonale d’un carré de côté $1$ mesure plutôt $\sqrt{1^2+1^2}=\sqrt2$, qui n’est pas un entier. C’est l’hypoténuse d’un triangle droit, mais ses trois longueurs $1,1,\sqrt2$ ne forment pas un triple d’entiers.

:::

## Carrés et triangles équilatéraux<span id="carrés-et-triangles-équilatérals"></span>

::::teorema{#notevoli titolo="Diagonaux, hauteurs et angles spéciaux"}

Dans un carré de côté $l$, la diagonale mesure $l\sqrt2$. Dans un triangle **équilatéral** (trois côtés égaux et trois angles $60^\circ$) de même longueur du côté, la hauteur mesure $\dfrac{\sqrt3}{2}l$ et l’aire $\dfrac{\sqrt3}{4}l^2$.

Le **altitude** d’un triangle est le segment qui commence par un sommet et qui rencontre perpendiculairement le côté opposé. Ces deux formules donnent la diagonale, la hauteur et l’aire directement, sans répéter le théorème Pythagore à chaque fois : pour $l=4$ cm, la diagonale du carré est $4\sqrt2$ cm et la hauteur du triangle équilatéral est $2\sqrt3$ cm.

:::dimostrazione

La diagonale $d$ du carré divise le carré en deux triangles de droite dont les deux côtés de l’angle droit ont la longueur $l$. Par le théorème de Pythagore

$$
d^2=l^2+l^2=2l^2,\qquad d=\sqrt{2l^2}=l\sqrt2 .
$$

Dans le triangle équilatéral $ABC$ dessine la hauteur $AH$. Un triangle équilatéral est en particulier isocèle, et dans un triangle isocèle la hauteur jusqu’à la base est aussi une **médiane** (il atteint le point médian du côté opposé) et un angle **bisectoriel** (il divise l’angle du sommet en deux angles égaux). $HC=\dfrac l2$ et triangle $AHC$ sont donc à droite à $H$, avec hypoténuse $AC=l$. Par le théorème de Pythagore

$$
h^2=l^2-\left(\dfrac l2\right)^2=l^2-\dfrac{l^2}{4}=\dfrac{3l^2}{4},\qquad h=\dfrac{\sqrt3}{2}l .
$$

L’aire est la hauteur de base des temps divisé par deux :

$$
\mathcal A=\dfrac12\cdot l\cdot\dfrac{\sqrt3}{2}l=\dfrac{\sqrt3}{4}l^2 .
$$

:::

::grafico{assi=0 uguale=1 xmin=-0.75 xmax=4.83 ymin=-0.78 ymax=4.75 linee="0,0 4,0 4,4 0,4 0,0;0,0 4,4;0,0.24 0.24,0.24 0.24,0" etichette="2,-0.41,l;-0.37,2,l;2.34,1.7,d" titolo="Diagonal $d$ est l’hypoténuse sur deux côtés égaux"}

::grafico{assi=0 uguale=1 xmin=-0.82 xmax=6.79 ymin=-0.85 ymax=6.03 linee="0,0 6,0 3,5.196152 0,0;3,5.196152 3,0;3,0.27 3.27,0.27 3.27,0" punti="0,0;6,0;3,5.196152;3,0" etichette="-0.17,-0.35,B;6.16,-0.35,C;3,5.63,A;3,-0.4,H;1.5,-0.38,l/2;4.5,-0.38,l/2;3.33,2.45,h" titolo="Un côté du triangle équilatéral est l’hypoténuse du triangle $AHC$"}

::::

:::esempio{titolo="En utilisant une diagonale ou un angle de trente degrés"}

Si la diagonale d’un carré est de $10$ cm, le côté est obtenu à partir de $l\sqrt2=10$ ; le numérateur et le dénominateur multipliés par $\sqrt2$ enlèvent la racine du dénominateur :

$$
l=\dfrac{10}{\sqrt2}=\dfrac{10\sqrt2}{2}=5\sqrt2\,\mathrm{cm},\qquad \mathcal A=l^2=25\cdot2=50\,\mathrm{cm}^2 .
$$

La valeur $100$ cm$^2$ est le carré de la longueur de la diagonale, soit le double de l’aire.

La hauteur du triangle équilatéral est également un bisecteur d’angle, donc il divise l’angle du sommet $60^\circ$ en deux angles $30^\circ$. Le triangle droit $AHC$ a donc des angles de $90^\circ$, $60^\circ$ et $30^\circ$. Le côté opposé à l’angle $30^\circ$ est $HC=\dfrac l2$, la moitié de l’hypoténue $AC=l$. La côté $AH$, en face de l’angle $60^\circ$, est la hauteur du triangle équilatéral et mesure $\dfrac{\sqrt3}{2}$ de l’hypoténuse.

Ces relations tiennent pour chaque triangle droit avec un angle $30^\circ$. Un tel triangle a les mêmes angles que $AHC$, donc il est similaire à $AHC$ par le **critère de similitude angle-angle** : deux triangles avec deux angles égaux ont la même forme et les côtés proportionnels. Par exemple, avec l’hypoténue $10$ cm, le côté opposé à $30^\circ$ mesure $5$ cm et le côté opposé à $60^\circ$ mesure $5\sqrt3$ cm.

:::

## Projections sur l’hypoténuse

:::definizione{#proiezioni titolo="Projeter les extrémités d’un côté de l’angle droit"}

La **projection** d’un point sur une droite est le **pied** de la perpendiculaire tirée du point vers la droite, c’est-à-dire le point où la perpendiculaire rencontre la droite. La projection d’un segment est le segment dont les paramètres sont les projections de ses deux paramètres.

Dans $ABC$ droit à $A$, le **altitude jusqu’à l’hypoténuse** est le segment $AH$ perpendiculaire à la droite $BC$, et $H$ est son pied. Le pied $H$ se trouve à l’intérieur du segment $BC$. En effet, si $H$ tombe sur l’extension au-delà de $B$, le triangle $AHB$ serait juste à $H$ et son angle à $B$ serait aigu. L’angle $\widehat{ABC}$, qui forme un angle droit avec lui, serait alors obtus, et le triangle $ABC$ aurait un angle droit et un angle obtus, avec une somme supérieure à $180^\circ$ ; c’est impossible. Il en va de même au-delà de $C$.

Lorsque le côté $AB$ est projetée sur la droite $BC$, le paramètre $B$ se trouve déjà sur la droite et reste là où il est, tandis que $A$ va à $H$. La projection du côté $AB$ est donc $BH$, de longueur $p$. De la même façon, la projection de $AC$ est $HC$, de la longueur $q$. Écrire $h=AH$ pour la hauteur. Les deux projections sont positives et, puisque $H$ se trouve à l’intérieur de $BC$, $p+q=c$.

::grafico{assi=0 uguale=1 xmin=-1.25 xmax=26.35 ymin=-1.35 ymax=13.84 linee="0,0 25,0 9,12 0,0;9,12 9,0;9,0.6 9.6,0.6 9.6,0" punti="0,0;25,0;9,12;9,0" etichette="-0.39,-0.65,B;25.37,-0.66,C;9,12.84,A;9,-0.72,H;4.5,-0.65,p;17,-0.65,q;9.99,5.64,h" titolo="$BH$ commence au même point d’arrivée que $B$ du côté $AB$"}

La hauteur $AH$ divise $ABC$ en deux triangles plus petits, $HBA$ et $HAC$. Deux triangles sont **similaire** (symbole $\sim$) lorsqu’ils ont des angles égaux ; les côtés opposés sont proportionnels. Les correspondances sont lues sous les angles suivants :

- l’ensemble du triangle a son angle droit à $A$, les deux plus petits l’ont à $H$ ;
- l’angle à $B$ est partagé par $ABC$ et $HBA$ ;
- l’angle à $C$ est partagé par $ABC$ et $HAC$.

Les trois triangles ont donc deux angles égaux dans le sens de la paire, et le troisième angle est égal parce que la somme est toujours $180^\circ$. Cela donne les similitudes

$$
ABC\sim HBA\sim HAC,
$$

écrit de sorte que les sommets correspondants occupent la même position : dans $ABC\sim HBA$ sommet $A$ correspond à $H$, $B$ à $B$ et $C$ à $A$.

:::

## Premier théorème d’Euclide

::::teorema{#euclide-primo titolo="Une côté, l’hypoténuse, et sa projection"}

Dans un triangle droit, le carré de chaque côté est le produit de l’hypoténue et la projection de cette côté sur elle.

$$
a^2=cp,\qquad b^2=cq.
$$

Par exemple, avec l’hypoténue $c=25$ et la projection $p=9$, le côté $a$ mesure $\sqrt{25\cdot9}=15$.

:::dimostrazione

Dans la similitude $ABC\sim HBA$ les côtés correspondants sont dans le même rapport. Comparer les hypotenus $BC$ et $AB$, puis les côtés de l’angle droit à côté de l’angle $B$, qui sont $AB$ et $BH$. Cela donne la proportion

$$
\dfrac{BC}{AB}=\dfrac{AB}{BH}.
$$

Multiplier, c’est-à-dire multiplier les deux côtés par $AB\cdot BH$, donne $AB^2=BC\cdot BH$, c’est-à-dire $a^2=cp$. De la même façon, la similitude $ABC\sim HAC$ donne $\dfrac{BC}{AC}=\dfrac{AC}{HC}$, donc $AC^2=BC\cdot HC$, c’est-à-dire $b^2=cq$. Chaque côté est jumelée à sa propre projection : $AB$ avec $BH$, qui partage le paramètre $B$ et $AC$ avec $HC$, qui partage le paramètre $C$.

:::

::::

:::esempio{titolo="Résoudre une projection"}

Avec $c=17$ cm et $a=8$ cm, divisez le carré de $8$ par $17$ pour trouver la projection de $a$ ; l’autre projection est le reste de l’hypoténuse :

$$
\begin{aligned}
p&=\dfrac{a^2}{c}=\dfrac{64}{17}\,\mathrm{cm},\\[6pt]
q&=17-\dfrac{64}{17}=\dfrac{289-64}{17}=\dfrac{225}{17}\,\mathrm{cm}.
\end{aligned}
$$

En appliquant à nouveau le théorème à l’autre côté de l’angle droit, on obtient $b=\sqrt{cq}=\sqrt{17\cdot\dfrac{225}{17}}=\sqrt{225}=15$ cm. Les deux projections sont plus courtes que $c$, et $8^2+15^2=64+225=289=17^2$ vérifie la longueur des côtés de l’angle droit avec le théorème Pythagore.

Dans la formule $p=\dfrac{a^2}{c}$ centimètres carrés sont divisés par centimètres. Le résultat est donc en centimètres, comme il doit l’être pour un segment de l’hypoténuse.

:::

:::osservazione{titolo="Comparer les côtés de l’angle droit et leurs projections"}

Si le côté gauche de $a^2=cp$ est divisé par le côté gauche de $b^2=cq$, et le côté droit par le côté droit, le facteur $c$ s’annule et nous trouvons

$$
\dfrac{a^2}{b^2}=\dfrac pq .
$$

Les longueurs étant positives, le rapport des côtés de l’angle droit est la racine carrée du rapport de leurs projections. Si $p:q=4:9$, alors $\dfrac ab=\sqrt{\dfrac49}=\dfrac23$, c’est-à-dire $a:b=2:3$. Au plus long des deux côtés de l’angle droit correspond donc la plus longue projection.

L’ajout des deux formules donne plutôt un contrôle différent :

$$
a^2+b^2=cp+cq=c(p+q)=c\cdot c=c^2,
$$

qui est exactement le théorème Pythagore. Cette somme ne précise pas à quelle étape appartient la projection. Pour les comparer, regardez les paramètres $B$ et $C$ de la figure.

:::

## Deuxième théorème d’Euclide

::::teorema{#euclide-secondo titolo="La hauteur et le produit des projections"}

Le carré de la hauteur jusqu’à l’hypoténuse d’un triangle droit est le produit des deux projections.

$$
h^2=pq.
$$

Par exemple, avec les projections $p=9$ et $q=16$, la hauteur mesure $\sqrt{9\cdot16}=\sqrt{144}=12$.

:::dimostrazione

Dans la similitude $HBA\sim HAC$ sommet $H$ correspond à $H$, $B$ à $A$ et $A$ à $C$. Ainsi, le côté $BH$ du premier triangle correspond au côté $AH$ du second, tandis que le côté $AH$ du premier correspond au côté $HC$ du second. La prise des ratios dans le même ordre donne la proportion

$$
\dfrac{BH}{AH}=\dfrac{AH}{HC}.
$$

Dans une proportion du produit des moyennes (les deux termes intérieurs, ici $AH$ et $AH$) est égal au produit des extrêmes (les deux termes extérieurs, $BH$ et $HC$). Par conséquent, $AH^2=BH\cdot HC$, c’est-à-dire $h^2=pq$. La hauteur apparaît deux fois, comme le terme moyen de la proportion, car elle est un côté partagé par les deux triangles avec un rôle différent dans chacun ; pour cette raison, la hauteur est appelée la **moyenne proportionnelle** entre les deux projections.

:::

::::

:::esempio{titolo="Récupération et vérification des projections"}

Avec $h=6$ cm et $p=4$ cm, le second théorème donne $q=\dfrac{h^2}{p}=\dfrac{36}{4}=9$ cm. L’hypoténuse est de $c=p+q=4+9=13$ cm. Comme $p=BH$, le point $H$ se trouve sur l’hypoténue $4$ cm de $B$. Le transfert des noms des projections permet d’échanger les côtés de l’angle droit correspondantes et laisse les $h$ et $c$ inchangés.

Si seulement $c$ est connu, les valeurs possibles de la hauteur sont trouvées en écrivant $q=c-p$, de sorte que $h^2=p(c-p)=cp-p^2$. **Compléter le carré** : puisque $\left(p-\dfrac c2\right)^2=p^2-cp+\dfrac{c^2}{4}$, nous avons $cp-p^2=\dfrac{c^2}{4}-\left(p-\dfrac c2\right)^2$. Donc

$$
h^2=p(c-p)=\left(\dfrac c2\right)^2-\left(p-\dfrac c2\right)^2.
$$

Un carré n’est jamais négatif, donc $h^2\le\left(\dfrac c2\right)^2$ et $h\le\dfrac c2$. Il y a égalité lorsque $p=\dfrac c2$, c’est-à-dire lorsque les projections ont la même longueur. Le premier théorème donne alors $a^2=cp=cq=b^2$ et les deux côtés de l’angle droit sont eux aussi égaux. Pour $c=10$ cm, le maximum est de $h=5$ cm. Le graphique montre $h^2=p(10-p)$ pour $p$ entre $0$ et $10$, et son point le plus élevé est $(5;25)$. Les valeurs aux points d’entrée du graphique donnent une projection nulle et ne représentent pas des triangles à deux côtés de l’angle droit positives ; c’est pourquoi elles sont marquées d’un cercle vide.

::grafico{xmin=-0.8 xmax=10.9 ymin=-3.7 ymax=28.3 curve="t,t*(10-t),0,10" nomi="p,y" legenda="y=h^2=p(10-p)" punti="0,0,vuoto;5,25,pieno;10,0,vuoto" segmenti="5,0,5,25" titolo="Pour $c=10$, la hauteur au carré est la plus grande à $p=q=5$"}

:::

::::teorema{#euclide-inverso titolo="Un test pour reconnaître l’angle droit"}

Le second théorème peut également être inversé. Dans n’importe quel triangle $ABC$ dessine la hauteur $AH$ à $BC$, même sans connaître la mesure de l’angle à $A$. Si $H$ se trouve à l’intérieur de $BC$ et $AH^2=BH\cdot HC$, alors le triangle est juste à $A$.

:::dimostrazione

Définir $p=BH$, $q=HC$ et $h=AH$. Les triangles $ABH$ et $AHC$ sont à droite à $H$, donc par le théorème Pythagore $AB^2=p^2+h^2$ et $AC^2=q^2+h^2$. Ajout et utilisation de l’hypothèse $h^2=pq$,

$$
AB^2+AC^2=p^2+q^2+2h^2=p^2+q^2+2pq=(p+q)^2 .
$$

Puisque $H$ se trouve à l’intérieur de $BC$, nous avons $p+q=BC$, donc $AB^2+AC^2=BC^2$. Par l’inverse du théorème de Pythagore, l’angle opposé à $BC$, c’est-à-dire l’angle à $A$, est droit.

:::

::::

:::esempio{titolo="À partir de la hauteur et de l’hypoténuse"}

Si $c=20$ cm et $h=8$ cm, la hauteur est inférieure à la limite $\dfrac c2=10$ cm. La forme carrée remplie qui vient d’être obtenue donne

$$
\begin{aligned}
64&=100-(p-10)^2,\\[6pt]
(p-10)^2&=100-64=36,\\[6pt]
p-10&=6\quad\text{ou}\quad p-10=-6 .
\end{aligned}
$$

$p$ est donc soit $16$ cm soit $4$ cm, et $q$ est l’autre valeur. Vérifier à la fois $4+16=20$ et $4\cdot16=64=8^2$. Placer ensuite $A$ sur la perpendiculaire à $BC$ en $H$, à la distance $h$ de $H$. Le critère que l’on vient de démontrer garantit que l’angle en $A$ est droit.

Pour savoir lequel des deux segments est $BH$, des informations sur les côtés de l’angle droit sont nécessaires. Par exemple, si $AB<AC$ la projection de $AB$ est la plus courte, donc $p<q$ et $p=4$ cm. Si au contraire $h=11$ cm étaient donnés, nous obtiendrions $(p-10)^2=100-121=-21$ ; aucun carré n’est négatif, donc avec ces données le triangle n’existe pas.

:::

## Calcul d’aire et problèmes inverses

:::osservazione{#problemi titolo="Deux choix de base"}

L’aire d’un triangle est la hauteur des temps de base divisée par deux, et n’importe quel côté peut être choisi comme base, avec la hauteur de ce côté. Dans un triangle droit :

- si la base est un côté de l’angle droit, la hauteur est l’autre côté de l’angle droit,
- si la base est l’hypoténuse, la hauteur est $AH$.

La même zone $\mathcal A$ a donc deux expressions. Les placer à égalité, en multipliant par $2$ et en divisant par $c$ donne la hauteur relative à l’hypoténuse :

$$
\mathcal A=\dfrac{ab}{2}=\dfrac{ch}{2},\qquad h=\dfrac{ab}{c}.
$$

Si les côtés de l’angle droit mesurent $9$ cm et $12$ cm, l’hypoténuse mesure $c=\sqrt{81+144}=\sqrt{225}=15$ cm et l’aire vaut $\dfrac{9\cdot12}{2}=54$ cm$^2$. La division du secteur par $c$ donne $h=\dfrac{108}{15}=7.2$ cm. Cette valeur est inférieure à la moitié de l’hypoténuse, $7.5$ cm, qui est la liaison obtenue à partir du second théorème.

:::

:::esempio{titolo="De l’aire à une hauteur possible"}

Si un triangle rectangle a une aire de $42$ cm$^2$ et une hypoténuse de $14$ cm, on peut déterminer la hauteur relative à l’hypoténuse sans connaître les côtés de l’angle droit.

$$
h=\dfrac{2\mathcal A}{c}=\dfrac{2\cdot42}{14}=6\,\mathrm{cm}.
$$

Le contrôle $6\le\dfrac{14}{2}=7$ confirme que la hauteur est à l’intérieur de sa limite.

La substitution de $h\le\dfrac c2$ dans la formule de zone donne $\mathcal A=\dfrac{ch}{2}\le\dfrac{c}{2}\cdot\dfrac c2=\dfrac{c^2}{4}$. Pour une hypoténuse de $14$ cm, l’aire maximale vaut donc $\dfrac{196}{4}=49$ cm$^2$. Elle est atteinte lorsque les deux côtés de l’angle droit sont égaux. Une aire de $50$ cm$^2$ serait incompatible avec une hypoténuse de $14$ cm. L’équation $ch=2\mathcal A$ donnerait encore un nombre, $h=\dfrac{100}{14}=\dfrac{50}{7}$ cm, mais cette valeur dépasse $7$ cm et ne correspond à aucun triangle droit.

:::

:::esempio{titolo="Une hauteur dans un triangle isocèle"}

Un triangle **isocèles** a deux côtés égaux, appelés côtés latéraux ; le troisième côté est la base. Dans un triangle isocèle, la hauteur jusqu’à la base est aussi médiane, donc elle rencontre la base à son point médian.

Supposons qu’un triangle isocèle ait des côtés égaux de $13$ cm et de base de $10$ cm. La hauteur jusqu’à la base la divise en deux triangles égaux de droite. Dans chacune d’elles, la moitié de la base mesure $\dfrac{10}{2}=5$ cm et est un côté, tandis que le côté de $13$ cm est l’hypoténuse. Donc

$$
h=\sqrt{13^2-5^2}=\sqrt{169-25}=\sqrt{144}=12\,\mathrm{cm},\qquad \mathcal A=\dfrac{10\cdot12}{2}=60\,\mathrm{cm}^2 .
$$

L’angle droit utilisé dans le théorème de Pythagore est celui à $H$, le pied de la hauteur, et il vient de la construction, parce que la hauteur est perpendiculaire à la base.

::grafico{assi=0 uguale=1 xmin=-0.94 xmax=10.91 ymin=-0.9 ymax=13.05 linee="0,0 10,0 5,12 0,0;5,12 5,0;5,0.32 5.32,0.32 5.32,0" punti="0,0;10,0;5,12;5,0" etichette="2.5,-0.44,5;7.5,-0.44,5;1.83,6.26,13;8.24,6.22,13;5.36,5.72,h" titolo="La médiane relative à la base détermine deux triangles rectangles égaux"}

:::

## Distances dans un plan

:::esempio{#distanze titolo="Deux déplacements perpendiculaires"}

Sur une carte, passez de $P$ à $Q$ pour $0.3$ km est, puis de $Q$ à $R$ pour $400$ m nord. Sur la carte, les directions est et nord sont perpendiculaires, donc il y a un angle droit à $Q$. Convertir $0.3$ km en $0.3\cdot1000=300$ m, de sorte que les deux longueurs aient la même unité. Le parcours le long des deux segments est long de $300+400=700$ m. Le segment direct $PR$ est l’hypoténuse du triangle $PQR$ :

$$
PR=\sqrt{300^2+400^2}=\sqrt{90\,000+160\,000}=\sqrt{250\,000}=500\,\mathrm{m}.
$$

::grafico{assi=0 uguale=1 xmin=-0.73 xmax=4.02 ymin=-0.77 ymax=4.79 linee="0,0 3,0 3,4;2.76,0 2.76,0.24 3,0.24" segmenti="0,0,3,4" punti="0,0;3,0;3,4" etichette="-0.18,-0.38,P;3.18,-0.38,Q;3.19,4.35,R;1.47,-0.38,300 m;3.56,2,400 m" titolo="Le segment en pointillés représente la distance directe"}

La distance directe est plus longue que l’un ou l’autre segment mais plus courte que la route à travers $Q$. Si la direction du deuxième déplacement changeait, les deux longueurs seules ne suffiraient pas à appliquer le théorème de Pythagore, car ce sont les informations sur les directions qui établissent l’angle droit. Le même calcul donne la **diagonale d’un rectangle** : deux côtés consécutifs d’un rectangle sont perpendiculaires, de sorte qu’un rectangle avec des côtés de $300$ m et $400$ m a une diagonale de $500$ m.

:::

:::esempio{titolo="Utilisation des différences entre les coordonnées"}

Dans le plan de coordonnées, un point est donné par ses **coordonnées** $(x,y)$ : la coordonnée $x$ est la position horizontale et la coordonnée $y$ la verticale. Les points $P=(2,-3)$ et $R=(8,5)$ sont reliés par un segment horizontal de $P$ à $Q=(8,-3)$ et un segment vertical de $Q$ à $R$. Les longueurs des deux segments sont les différences des coordonnées prises en **valeur absolue**, c’est-à-dire sans signe ($|-6|=6$) :

$$
\left|8-2\right|=6,\qquad \left|5-(-3)\right|=8 .
$$

Les directions des axes sont perpendiculaires, donc le triangle $PQR$ est droit à $Q$ et la distance est

$$
PR=\sqrt{6^2+8^2}=\sqrt{36+64}=\sqrt{100}=10 .
$$

Les différences de coordonnées sont souvent écrites $\Delta x$ et $\Delta y$ (lire « delta x ») : ici $\Delta x=8-2=6$ et $\Delta y=5-(-3)=8$. La modification de l’ordre des points modifie les signes des différences tout en laissant leurs carrés inchangés ; par exemple $(2-8)^2=(-6)^2=36$.

Quand une coordonnée est d’accord, un segment a une longueur zéro. Dans ce cas, les deux points sont situés sur la même droite horizontale ou verticale et la distance est la valeur absolue de l’autre différence.

::grafico{xmin=-0.6 xmax=9 ymin=-4.1 ymax=6.2 punti="2,-3,pieno,P;8,5,pieno,R;8,-3,pieno,Q" segmenti="2,-3,8,-3;8,-3,8,5" linee="2,-3 8,5" titolo="Les côtés de l’angle droit ont pour longueurs les écarts horizontal et vertical"}

:::
