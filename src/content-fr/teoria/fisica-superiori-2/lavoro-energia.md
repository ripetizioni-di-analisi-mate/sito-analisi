---
titolo: "Travail, énergie et puissance"
sommario: "Déterminer le signe du travail d’une force et calculer les énergies cinétique et potentielle. Établir des bilans avec ou sans frottement et en déduire une puissance ou un rendement."
---

## Travail d’une force constante

:::definizione{#lavoro titolo="Force et déplacement"}
Le **Travail** est l’énergie qu’une force transfère à un objet lors de son déplacement. Une force et un déplacement sont des vecteurs, c’est-à-dire des grandeurs définies par une valeur (la **norme**), une direction et un sens. On note $\vec F$ la force constante, $\vec s$ le déplacement, $F$ et $s$ leurs normes respectives. On note $\theta$ (lire « thêta ») l’angle entre les deux vecteurs. Le travail se note $W$ et vaut
$$
W=Fs\cos\theta=F_\parallel s,\qquad 1\,\mathrm{J}=1\,\mathrm{N\,m}.
$$
- $\cos\theta$ (lire « cosinus de thêta ») est le nombre par lequel on multiplie la longueur d’un vecteur incliné d’un angle $\theta$ pour obtenir sa projection. Il est $1$ pour $0^\circ$, $\dfrac12$ pour $60^\circ$, $0$ pour $90^\circ$ et $-1$ pour $180^\circ$.
- $F_\parallel=F\cos\theta$ est la **composante parallèle** de la force, c’est-à-dire sa projection sur la droite du déplacement, prise avec le signal $+$ s’il pointe dans la direction du déplacement et avec le signal $-$ s’il pointe dans le sens opposé.
- Le travail est mesuré en **joules** ($\mathrm J$), unité d’énergie du Système international d’unités (SI). Un joule est le travail effectué par une force d’un nouveauton ($\mathrm N$, l’unité de force) sur un mètre dans sa propre direction.

$F$ et $s$ sont des grandeurs, c’est-à-dire des nombres positifs, donc le signe du travail vient de la projection $F_\parallel$.
- Si l’angle est inférieur à $90^\circ$, le cosinus est **positif** et le travail est positif. La force a une part dans la direction du mouvement et donne de l’énergie à l’objet.
- Si l’angle est supérieur à $90^\circ$, le cosinus est **négatif** et le travail est négatif. La force a une partie opposée au mouvement et enlève l’énergie de l’objet. Avec $\theta=180^\circ$ on a $\cos180^\circ=-1$, donc une force de $8\,\mathrm N$ opposée à un déplacement de $5\,\mathrm m$ fait $-40\,\mathrm J$.
- Si la force est perpendiculaire au déplacement ($\theta=90^\circ$), la projection est nulle et le travail est nul.

Le travail est une quantité **scalaire**, c’est-à-dire un nombre avec une unité et aucune direction. Son signe indique si l’énergie entre dans l’objet ou l’en laisse, pas une direction dans l’espace. Pour cette raison, le produit $Fs\cos\theta$ est appelé **produit scalaire**, ou produit scalaire, des vecteurs $\vec F$ et $\vec s$ et est écrit $\vec F\cdot\vec s$.

Si plusieurs forces agissent, le travail de chacune est calculé et les résultats sont ensuite ajoutés avec leurs signes. La **résultante des forces** est la force unique équivalente à toutes les forces appliquées. Pour les forces constantes son travail égale la somme des œuvres individuelles, parce que la projection de la force nette est la somme des projections des forces individuelles.

Une force constante, c’est-à-dire dont la norme, la direction et le sens ne changent jamais, peut aussi agir sur un chemin incurvé, divisé en sections courtes, presque droites. Les travaux de chaque section utilisent la projection de cette section dans la direction fixe de la force. Les projections des sections s’ajoutent à la projection du déplacement global, c’est-à-dire du segment du point de départ au point de fin. Par exemple, une force horizontale de $12\,\mathrm N$ le long d’un arc qui termine $3\,\mathrm m$ à droite du point de départ fait $36\,\mathrm J$, quelle que soit la longueur de l’arc. Si l’objet retourne au point de départ, le déplacement global est zéro et le travail total est nul.
:::

:::esempio{titolo="La projection pertinente d’une force inclinée"}
Une valise déplace $3\,\mathrm{m}$ sur un sol. Une corde la tire avec $20\,\mathrm{N}$ à $60^\circ$ au déplacement. Comme $\cos60^\circ=\dfrac12$, la projection le long du sol est $20\cos60^\circ\,\mathrm{N}=10\,\mathrm{N}$, de sorte que la corde fait $10\cdot3\,\mathrm J=30\,\mathrm{J}$ de travail.

La partie verticale de la traction est perpendiculaire au déplacement horizontal, de sorte que son travail est nul. Cela ne change que les forces de contact, c’est-à-dire la dureté de la valise qui presse par terre. Le poids et la **force normale** (la force avec laquelle le plancher supporte la valise perpendiculairement au plancher) sont aussi verticaux et ne fonctionnent pas pour ce déplacement. Si la valise glisse avec friction, la friction s’oppose au mouvement et effectue un travail négatif supplémentaire.

::grafico{assi=0 uguale=1 linee="-0.7,0 4.2,0" vettori="0,0,3,0,s;0,0,1.3,2.25,F" segmenti="1.3,0,1.3,2.25" xmin=-0.8 xmax=4.3 ymin=-0.6 ymax=2.8 titolo="La force et le déplacement forment un angle de 60°. La projection horizontale est la moitié de la force."}
:::

:::osservazione{#area-lavoro titolo="Interpréter le travail comme une aire algébrique"}
Considérer un graphique avec la position $x$ de l’objet le long du mouvement sur l’axe horizontal et la composante parallèle de la force sur l’axe vertical. Sur une section où la force est constante, le graphique est un segment horizontal et le travail $F_\parallel\cdot\Delta x$ est la zone du rectangle entre le segment et l’axe ($\Delta x$, « delta x », est la longueur de la section). La base est mesurée en mètres et la hauteur en newtons, donc la zone est mesurée en joules. La zone est **signée** : un rectangle au-dessus de l’axe compte comme travail positif, un au-dessous de l’axe comme travail négatif.

Pour une série de sections, les zones sont ajoutées avec leurs panneaux. Une force qui croît linéairement, c’est-à-dire en quantités égales sur des distances égales, a un segment en pente comme son graphique.
- Si elle commence à zéro, la zone est un triangle, et le travail est la moitié de la hauteur du temps de base.
- Si elle commence à partir d’une valeur non nulle, la zone est un trapèze. Le travail est la **force moyenne**, c’est-à-dire la moyenne des forces initiales et finales, multipliée par la longueur de la section. Une force qui monte de $4$ à $10\,\mathrm N$ sur $3\,\mathrm m$ fait $\dfrac{4+10}{2}\cdot3\,\mathrm J=21\,\mathrm J$.

Cette interprétation servira à calculer l’énergie d’un ressort.
:::

:::esempio{titolo="Aires positives et négatives"}
Un chariot avance le long d’une voie horizontale. La composante de la force le long du mouvement est $6\,\mathrm N$ sur les premiers $4\,\mathrm m$ et $-4\,\mathrm N$ sur les $3\,\mathrm m$ suivants.
- Dans la première section, la force transfère $6\cdot4\,\mathrm J=24\,\mathrm J$ au chariot.
- Dans la deuxième section, il supprime $4\cdot3\,\mathrm J=12\,\mathrm J$, c’est-à-dire qu’il fait $-12\,\mathrm J$.

Le travail total est $(24-12)\,\mathrm J=12\,\mathrm J$, sur une distance parcourue de $7\,\mathrm m$. Ajouter les deux zones sans signe donnerait $36\,\mathrm J$ et ne tiendrait pas compte du changement de direction de la force, donc le rectangle sous l’axe compte comme négatif.

::grafico{linee="0,6 4,6;4,-4 7,-4" area="6;0;0;4|0;-4;4;7" segmenti="4,0,4,6;4,0,4,-4;7,0,7,-4" xmin=-0.3 xmax=7.8 ymin=-5.5 ymax=7.5 nomi="x (m),F (N)" titolo="La surface de 0 à 4 m donne +24 J. La surface de 4 à 7 m donne −12 J."}
:::

## Énergie cinétique

::::teorema{#cinetica titolo="Le travail de la résultante est égal à la variation de l’énergie cinétique"}
Un **point matériel** est un objet dont la taille n’a pas d’importance dans le problème étudié. La **vitesse** $v$ est la norme de la vitesse, c’est-à-dire combien de mètres l’objet couvre en une seconde, sans signe. Une particule avec la masse $m$ et la vitesse $v$ a **énergie cinétique**
$$
K=\frac12mv^2.
$$
Avec une masse en kilogrammes et une vitesse en mètres par seconde, le résultat est en $\mathrm{kg\,m^2/s^2}$, qui est la joule. La vitesse apparaît au carré, donc si elle triple, l’énergie cinétique devient neuf fois plus grande.

Le **travail net** $W_{\mathrm{tot}}$ est la somme des travaux effectués par toutes les forces agissant sur l’objet sur une jambe. Le **théorème travail–énergie cinématique** indique que le travail net est égal au changement d’énergie cinétique, c’est-à-dire l’énergie finale moins l’énergie initiale :
$$
W_{\mathrm{tot}}=\Delta K=K_f-K_i.
$$
Le symbole $\Delta$ (« delta ») signifie toujours la valeur finale moins la valeur initiale. Une force peut faire un travail positif tandis que d’autres font un travail négatif. Le changement d’énergie cinétique dépend de la somme. Si le travail net est positif, l’objet s’accélère, s’il est négatif, l’objet ralentit, et s’il est zéro, l’objet se termine avec la même vitesse qu’il a commencé avec.
:::dimostrazione
Considérer un segment droit, le long d’un axe, sur lequel la force nette $F_R$ est constante et dirigée le long de l’axe. Le travail net est le travail de la force nette, c’est-à-dire, $F_R\Delta x$.

La deuxième loi de Newton stipule que $F_R=ma$, où $a$ est l’accélération, avec des signaux pris le long de l’axe. Donc $W_{\mathrm{tot}}=ma\Delta x$.

Avec une accélération constante, la relation $v_f^2-v_i^2=2a\Delta x$ tient, donc $a\Delta x=\dfrac{v_f^2-v_i^2}{2}$. Suppléant donne
$$
W_{\mathrm{tot}}=ma\Delta x=\frac12m(v_f^2-v_i^2)=K_f-K_i.
$$
Le résultat est également maintenu lorsque la force varie. Dans ce cas, le mouvement est divisé en sections courtes, sur chacune desquelles la force est presque constante, et les changements d’énergie des sections sont ajoutés. Les termes intermédiaires annulent, car l’énergie à la fin de chaque section est l’énergie initiale de la section suivante, et $K_f-K_i$ reste.
:::
::::

:::esempio{titolo="Le freinage réduit l’énergie cinétique"}
Un chariot $2\,\mathrm{kg}$ ralentit de $6$ à $4\,\mathrm{m/s}$. Ses énergies cinétiques aux paramètres sont
$$
K_i=\frac12\cdot2\cdot6^2\,\mathrm J=36\,\mathrm J,\qquad K_f=\frac12\cdot2\cdot4^2\,\mathrm J=16\,\mathrm J.
$$
Le travail net est $(16-36)\,\mathrm J=-20\,\mathrm{J}$. Le signe est négatif car la vitesse diminue.

Si la seule force horizontale est le frottement de norme constante $f$ et que le chariot voyage $5\,\mathrm{m}$, le travail de frottement est $-f\cdot5\,\mathrm m$. Le fait de définir cet équivalent à $-20\,\mathrm J$ donne la norme $f=\dfrac{20}{5}\,\mathrm{N}=4\,\mathrm{N}$.

Avec $m=2\,\mathrm{kg}$ on a $K=\dfrac12\cdot2\cdot v^2=v^2$ en joules. Dans le graphique I est le point initial et F le dernier.

::grafico{f="x^2" punti="4,16,pieno,F;6,36,pieno,I" xmin=0 xmax=6.7 ymin=0 ymax=44 nomi="v (m/s),K (J)" titolo="Pour 2 kg, l’énergie en joules est le carré de la vitesse en m/s."}
:::

:::esempio{titolo="Suivre les variations d’énergie d’un tronçon à l’autre"}
Un chariot $2\,\mathrm{kg}$ entre dans une section à $3\,\mathrm{m/s}$, donc avec $K_i=\dfrac12\cdot2\cdot3^2\,\mathrm J=9\,\mathrm J$.
- Sur le premier $4\,\mathrm m$, la force nette fait $16\,\mathrm J$ de travail. Au passage d’un tronçon à l’autre, le chariot possède $(9+16)\,\mathrm J=25\,\mathrm J$. Comme $v^2=\dfrac{2K}{m}=25\,\mathrm{m^2/s^2}$, il voyage à $5\,\mathrm{m/s}$.
- Sur la $3\,\mathrm m$ suivante, un frein fait $-9\,\mathrm J$. La deuxième section commence à partir du $25\,\mathrm J$ déjà atteint, donc $(25-9)\,\mathrm J=16\,\mathrm J$ reste et la vitesse finale est $4\,\mathrm{m/s}$.

Dans le graphique de $K$ contre la position $x$, la **pente** d’un segment est le rapport entre la quantité d’énergie augmente et la longueur de la section. Sur chaque section, la force nette est constante, de sorte que la pente est égale à la composante de la force nette le long du mouvement. Le premier segment augmente de $16\,\mathrm J$ sur $4\,\mathrm m$, donc la force nette est $\dfrac{16}{4}\,\mathrm N=4\,\mathrm N$. La seconde chute par $9\,\mathrm J$ sur $3\,\mathrm m$, donc c’est $-3\,\mathrm N$. Entre A et C l’énergie augmente de $(16-9)\,\mathrm J=7\,\mathrm J$, c’est-à-dire par le travail net sur l’ensemble du chemin.

::grafico{linee="0,9 4,25 7,16" punti="0,9,pieno,A;4,25,pieno,B;7,16,pieno,C" xmin=-0.4 xmax=7.8 ymin=0 ymax=31 nomi="x (m),K (J)" titolo="La poussée se termine à B et le freinage commence. L’énergie est continue à la transition."}
:::

## Énergie potentielle gravitationnelle

:::definizione{#potenziale titolo="Énergie associée à la hauteur"}
Le poids d’un objet de masse $m$ est la force $mg$ dirigée vers le bas, où $g$ est l’accélération due à la gravité. Près du sol $g$ est pris comme constante. Il est environ $9.8\,\mathrm{m/s^2}$, et dans les exercices il est souvent arrondi à $10\,\mathrm{m/s^2}$.

Un **niveau zéro** de hauteur est choisi, par exemple le plancher. L’**hauteur** $h$ d’un point est sa distance verticale par rapport à ce niveau, et il est positif au-dessus du niveau choisi et négatif au-dessous de celui-ci. L’**énergie potentielle gravitationnelle** de l’objet est
$$
U_g=mgh.
$$

Entre une hauteur initiale $h_i$ et une hauteur finale $h_f$ les relations suivantes tiennent :
$$
\Delta U_g=mg(h_f-h_i),\qquad W_g=mg(h_i-h_f)=-\Delta U_g.
$$
La deuxième formule découle de la définition du travail. Le poids est vertical et les points vers le bas, donc seulement le déplacement vertical $h_f-h_i$, mesuré vers le haut, les comptes, et le travail de poids est $-mg(h_f-h_i)$.
- Lorsque $h_f<h_i$, en descendant, l’énergie potentielle diminue et le poids fait un travail **positif**.
- Lorsque vous augmentez $h_f>h_i$, donc l’énergie potentielle augmente et le poids fait un travail **négatif**.
- Sur un chemin qui revient à la hauteur de départ, le travail de poids est zéro.

Changer le niveau zéro ajoute la même constante à l’énergie à chaque point. La différence entre deux hauteurs ne change pas, donc $\Delta U_g$ et le travail de poids sont inchangés aussi.

Le travail du poids dépend uniquement du changement de taille. Une longue rampe et une plus courte avec les mêmes paramètres donnent le même travail de gravité, même si la friction enlève différentes quantités d’énergie sur les deux rampes.
:::

:::esempio{titolo="Position finale en dessous du niveau zéro"}
Un objet $3\,\mathrm{kg}$ descend de $h_i=2\,\mathrm{m}$ à $h_f=-1\,\mathrm{m}$, avec $g=10\,\mathrm{m/s^2}$. Par rapport au niveau choisi
$$
U_i=3\cdot10\cdot2\,\mathrm J=60\,\mathrm{J},\qquad U_f=3\cdot10\cdot(-1)\,\mathrm J=-30\,\mathrm{J}.
$$
Ainsi $\Delta U_g=(-30-60)\,\mathrm J=-90\,\mathrm{J}$ et le poids fait $+90\,\mathrm{J}$ de travail. Si le zéro est choisi au point d’arrivée, les hauteurs deviennent $3\,\mathrm m$ et $0\,\mathrm m$, les énergies $90$ et $0\,\mathrm{J}$, et le changement est toujours $-90\,\mathrm J$.

::grafico{f="30*x" punti="-1,-30,pieno,F;2,60,pieno,I" xmin=-1.6 xmax=2.5 ymin=-50 ymax=80 nomi="h (m),U (J)" titolo="Le poids fait un travail positif parce que l’énergie potentielle diminue de I à F."}
:::

:::esempio{titolo="Deux longueurs pour la même chute verticale"}
Deux pistes relient les mêmes points A et B. Les deux baissent par $3\,\mathrm m$ (le **chute verticale**, c’est-à-dire la différence de hauteur). Le premier est le segment AB, qui est long $5\,\mathrm m$ par le théorème de Pythagore, puisque $\sqrt{3^2+4^2}=5$. La seconde est le chemin courbé qui va $3\,\mathrm m$ tout droit et puis $4\,\mathrm m$ horizontalement, donc il est long $7\,\mathrm m$. Dans le diagramme, les directions verticale et horizontale utilisent la même échelle, et la droite courbée représente une piste avec une transition très courte au coin.

Pour un chariot $2\,\mathrm{kg}$ avec $g=10\,\mathrm{m/s^2}$, la gravité fait $2\cdot10\cdot3\,\mathrm J=60\,\mathrm J$ de travail sur chaque chemin.

Si une résistance **tangentielle**, c’est-à-dire une force dirigée le long de la piste et opposée au mouvement, de norme constante $4\,\mathrm N$ agit également sur le chariot, son travail dépend de la longueur de la piste.
- Sur la première piste, il s’agit de $-4\cdot5\,\mathrm J=-20\,\mathrm J$ et le travail net est de $(60-20)\,\mathrm J=40\,\mathrm J$.
- Sur la seconde, c’est $-4\cdot7\,\mathrm J=-28\,\mathrm J$ et le travail net est $(60-28)\,\mathrm J=32\,\mathrm J$.

Le chariot reçoit donc plus de travail net $8\,\mathrm J$ le long de la piste plus courte. Cela suppose qu’il peut compléter les deux chemins.

::grafico{assi=0 uguale=1 linee="0,3 4,0;0,3 0,0 4,0" punti="0,3,pieno,A;4,0,pieno,B" segmenti="-0.35,0,-0.35,3" etichette="-1.02,1.45,3 m;1.85,1.77,5 m;1.15,-0.35,4 m" xmin=-1.35 xmax=4.9 ymin=-0.7 ymax=3.6 titolo="Les pistes relient A et B avec la même chute verticale. Le sentier courbé est long de 3 m + 4 m."}
:::

## Énergie potentielle élastique

:::teorema{#elastica titolo="L’énergie dans un ressort idéal"}
La **longueur naturelle** d’un ressort est sa longueur lorsque personne ne le tire ou ne le presse. Le **déformation** $x$ est la différence entre la longueur du ressort et sa longueur naturelle. Il est positif si le ressort est étiré et négatif s’il est comprimé.

La force du ressort sur l’objet attaché à son extrémité libre est donnée par **Loi de Hooke**
$$
F_e=-kx.
$$
- $k$ est la **constante du ressort**, mesuré en newtons par mètre ($\mathrm{N/m}$), et il donne combien de newtons sont nécessaires pour déformer le ressort d’un mètre.
- Le signe moins indique que la force du ressort est opposée à la déformation. Un ressort étiré tire ses extrémités vers l’intérieur. Un ressort comprimé les pousse vers l’extérieur.
- La loi est maintenue dans le **plage linéaire**, c’est-à-dire tant que la déformation est assez petite pour ne pas endommager le ressort. Un ressort idéal est un ressort de masse négligeable pour lequel la loi tient toujours.

Le ressort est étiré **lentement**, c’est-à-dire, sans donner d’énergie cinétique à la fin, de $0$ à une déformation $x>0$. La force extérieure nécessaire est égale et opposée à $F_e$, de sorte que sa norme augmente linéairement de zéro à $kx$. Son travail est la zone sous la droite du graphique force-déformation, c’est-à-dire la zone d’un triangle de base $x$ et de hauteur $kx$ :
$$
\frac12\cdot x\cdot kx=\frac12kx^2.
$$
Ce travail est stocké au ressort sous la forme d’**énergie potentielle élastique**,
$$
U_e=\frac12 kx^2.
$$
Une compression de la même norme donne la même énergie, parce que $(-x)^2=x^2$. Pour une déformation donnée, l’énergie est proportionnelle à $k$. Pour un ressort donné, si la déformation double l’énergie devient quatre fois plus grande.

Lorsque le ressort revient vers sa longueur naturelle, la force du ressort pointe dans la direction du mouvement de la fin et fait un travail positif. Entre une déformation initiale et une déformation finale, le travail de la force du ressort est
$$
W_e=U_{e,i}-U_{e,f}.
$$
Le facteur $\dfrac12$ apparaît parce que la force est variable et pendant le chargement il atteint $kx$ seulement à la fin. Le produit $kx\cdot x$ de la force finale et la déformation totale est la surface du rectangle et est le double du travail de chargement.
:::

:::esempio{titolo="Aire sous la courbe de la force appliquée au ressort"}
Un ressort avec $k=100\,\mathrm{N/m}$ est prolongé de $0.10\,\mathrm{m}$. La force de charge atteint $100\cdot0.10\,\mathrm N=10\,\mathrm{N}$. L’énergie est la zone du triangle jusqu’au point A :
$$
U_e=\frac12\cdot0.10\cdot10\,\mathrm{J}=0.50\,\mathrm{J}.
$$
Le facteur de moitié apparaît parce que la force augmente linéairement, de sorte que la force moyenne est $5\,\mathrm N$, la moitié de la force finale.

::grafico{f="100*x" area="100*x;0;0;0.10" punti="0.1,10,pieno,A" etichette="0.086,-0.58,0.10 m" xmin=0 xmax=0.12 ymin=0 ymax=13 nomi="x (m),F (N)" titolo="La zone du triangle pendant le chargement est de 0,50 J."}
:::

:::esempio{titolo="Relâcher partiellement un ressort"}
Un ressort avec $k=250\,\mathrm{N/m}$ va d’une compression de $0.12\,\mathrm m$ à un de $0.04\,\mathrm m$. Les déformations sont négatives, $x_i=-0.12\,\mathrm m$ et $x_f=-0.04\,\mathrm m$, et l’extrémité libre se déplace dans la direction positive, c’est-à-dire vers la longueur naturelle.
- La force du ressort est d’abord $-250\cdot(-0.12)\,\mathrm N=30\,\mathrm N$ et tombe à $-250\cdot(-0.04)\,\mathrm N=10\,\mathrm N$.
- Les énergies aux deux paramètres sont $\dfrac12\cdot250\cdot0.12^2\,\mathrm J=1.8\,\mathrm J$ et $\dfrac12\cdot250\cdot0.04^2\,\mathrm J=0.2\,\mathrm J$.
- Le travail de la force exercée par le ressort est donc positif et vaut $W_e=(1.8-0.2)\,\mathrm J=1.6\,\mathrm J$.

Dans le graphique, la force est positive tout au long de l’intervalle. La zone est un trapèze avec la base $0.08\,\mathrm m$ et la force moyenne $\dfrac{30+10}{2}\,\mathrm N=20\,\mathrm N$, donc elle équivaut à $20\cdot0.08\,\mathrm J=1.6\,\mathrm J$, le même travail obtenu de la différence entre les deux énergies. Chacune des deux énergies est calculée avec sa propre déformation mesurée à partir de la longueur naturelle, et seulement alors est la soustraction faite. Le calcul $\dfrac12\cdot250\cdot0.08^2\,\mathrm J=0.8\,\mathrm J$, effectué avec la différence des déformations, donne une valeur différente.

::grafico{f="-250*x" area="-250*x;0;-0.12;-0.04" punti="-0.12,30,pieno,I;-0.04,10,pieno,F" etichette="-0.135,-2.25,−0.12 m;-0.054,-2.25,−0.04 m" xmin=-0.15 xmax=0.018 ymin=-4 ymax=38 nomi="x (m),F_e (N)" titolo="Le ressort fait un travail positif alors que la fin passe de I à F."}
:::

## Conservation de l’énergie mécanique

:::teorema{#conservazione titolo="Transferts entre énergie cinétique et énergie potentielle"}
L’**énergie mécanique** d’un objet est la somme de son énergie cinétique et des énergies potentielles des forces présentes, ici gravitationnelle et élastique :
$$
E_m=K+U_g+U_e.
$$
Supposons que seuls le poids et la force du ressort travaillent. Le travail total vaut alors
$$
W_{\mathrm{tot}}=W_g+W_e=-\Delta U_g-\Delta U_e.
$$
Le théorème de l’énergie kinetique-travail donne $\Delta K=W_{\mathrm{tot}}$, donc $\Delta K=-\Delta U_g-\Delta U_e$, c’est-à-dire $\Delta K+\Delta U_g+\Delta U_e=0$. L’énergie mécanique ne change donc pas, $\Delta E_m=0$ et **conservation de l’énergie mécanique** sont les supports :
$$
K_i+U_{g,i}+U_{e,i}=K_f+U_{g,f}+U_{e,f}.
$$
Le résultat est également en présence d’une **contrainte stationnaire**, c’est-à-dire d’une piste, d’une surface ou d’une corde fixe qui supporte l’objet, si sa force est toujours perpendiculaire au déplacement, car son travail est alors nul. C’est le cas pour la force normale d’une rampe lisse, c’est-à-dire sans frottement.

Un objet commence par le repos et descend une hauteur $h$ sans frottement. Toute la diminution de l’énergie gravitationnelle devient énergie cinétique :
$$
mgh=\frac12mv^2.
$$
Les deux membres sont divisés par $m$ et multipliés par $2$, donc $v^2=2gh$ et $v=\sqrt{2gh}$. La masse s’annule car dans ce cas toutes les énergies impliquées sont proportionnelles à $m$.
:::

:::osservazione{#energia-attrito titolo="Bilan énergétique lorsque les autres forces travaillent"}
$W_{\mathrm{oth}}$ désigne le travail de la **autres forces**, c’est-à-dire de toutes les forces qui travaillent sauf le poids et la force du ressort (le sous-script oth représente *autres*). Le travail net est $W_g+W_e+W_{\mathrm{oth}}$, et le même raisonnement que pour la conservation donne
$$
\Delta E_m=W_{\mathrm{oth}}.
$$
- La friction opposée à la glisse le long d’une surface stationnaire fait un travail négatif sur l’objet et réduit son énergie mécanique. L’énergie enlevée va, par exemple, dans **énergie interne** de l’objet et de la surface, c’est-à-dire l’énergie liée au mouvement des particules qu’ils sont faits, qui apparaît comme du chauffage.
- Un moteur ou une main peut transférer de l’énergie vers l’objet et augmenter $E_m$.

Le travail de poids est déjà contenu dans $\Delta U_g$ et celui du ressort dans $\Delta U_e$, donc ces deux travaux ne sont pas inclus dans $W_{\mathrm{oth}}$. Les ajouter là aussi les compterait deux fois.

Par exemple, un bloc fixé à un ressort commence et se termine au repos sur une piste horizontale, avec $4\,\mathrm J$ d’énergie élastique initiale. La main fait $7\,\mathrm J$ et la friction $-2\,\mathrm J$, donc $E_m$ augmente de $5\,\mathrm J$. Puisque $K$ et $U_g$ ne changent pas, l’énergie élastique finale est $(4+5)\,\mathrm J=9\,\mathrm J$.
:::

:::esempio{titolo="La même chute avec et sans frottement"}
Un chariot $2\,\mathrm{kg}$ commence à partir du repos et tombe $5\,\mathrm{m}$ avec $g=10\,\mathrm{m/s^2}$. La diminution de l’énergie gravitationnelle est de $2\cdot10\cdot5\,\mathrm J=100\,\mathrm J$.
- Sans frottement $K_f=100\,\mathrm{J}$, donc $v^2=\dfrac{2\cdot100}{2}\,\mathrm{m^2/s^2}=100\,\mathrm{m^2/s^2}$ et la vitesse est $10\,\mathrm{m/s}$.
- Si le frottement fait $-36\,\mathrm{J}$, le rapport $\Delta E_m=W_{\mathrm{oth}}$ donne $K_f=(100-36)\,\mathrm J=64\,\mathrm{J}$, donc $v^2=64\,\mathrm{m^2/s^2}$ et la vitesse est $8\,\mathrm{m/s}$.

Le changement de hauteur est le même, tandis que le travail des autres forces change. Le résultat suppose que le chariot atteint le bas de la descente.
:::

:::attenzione{titolo="Vérifier que le chariot atteint le tronçon suivant"}
Un chariot $2\,\mathrm{kg}$ entre dans une section horizontale $4\,\mathrm m$ à $4\,\mathrm{m/s}$ contre une résistance constante de $5\,\mathrm N$. L’énergie cinétique à l’entrée est $\dfrac12\cdot2\cdot4^2\,\mathrm J=16\,\mathrm J$. Pour traverser toute la section, le chariot devrait perdre $5\cdot4\,\mathrm J=20\,\mathrm J$, plus d’énergie qu’il n’en a, donc il s’arrête plus tôt. Au point d’arrêt, le travail résistif $5\,\mathrm N\cdot d$ a enlevé tous les $16\,\mathrm J$, donc $5d=16$ et $d=3.2\,\mathrm m$ depuis le début de la section.

Un moteur placé après la section ne fournirait plus d’énergie que si le chariot l’atteignait. Un équilibre entre le début et la fin n’est donc valable que si l’énergie cinétique calculée dans chaque phase intermédiaire est positive.
:::

:::esempio{titolo="Descente, tronçon rugueux et compression"}
Un chariot $2\,\mathrm{kg}$ commence à partir du repos à A, $2.5\,\mathrm m$ au-dessus de la piste horizontale. La descente vers B est lisse. Entre B et C, il glisse pour $2\,\mathrm m$ contre une force de frottement constante de $7\,\mathrm N$ (la section **Brut**). De C il entre dans une section lisse et compresse un ressort avec constante $200\,\mathrm{N/m}$ jusqu’à ce qu’il s’arrête momentanément à D. Prendre $g=10\,\mathrm{m/s^2}$ et la piste horizontale comme niveau zéro.

::grafico{assi=0 uguale=1 linee="0,2.5 0.8,2.42 1.6,2 2.3,1 3.1,0.22 4,0 8,0;6.48,0.22 6.64,0.34 6.86,0.1 7.08,0.34 7.3,0.1 7.52,0.34 7.7,0.22;7.7,0 7.7,0.6" punti="0,2.5,pieno,A;4,0,pieno,B;6,0,pieno,C;6.6,0,pieno,D" segmenti="4,-0.3,6,-0.3" etichette="4.72,-0.56,2 m" xmin=-0.7 xmax=8.45 ymin=-0.82 ymax=3.15 titolo="La descente est douce. La friction n’agit qu’entre B et C. La compression a lieu sur la partie lisse."}

- A l’énergie est toute gravitationnelle, $2\cdot10\cdot2.5\,\mathrm J=50\,\mathrm J$. La descente est lisse, donc à B ces $50\,\mathrm J$ sont devenus de l’énergie cinétique.
- Entre le frottement B et le frottement C fait $-7\cdot2\,\mathrm J=-14\,\mathrm J$. Au niveau C, $(50-14)\,\mathrm J=36\,\mathrm J$ de l’énergie mécanique reste, encore entièrement cinétique, parce que la piste est au niveau zéro et le ressort n’est pas encore comprimé.

Le tableau résume les états, avec $U=U_g+U_e$.

| Point | $K$ (J) | $U$ (J) | $E_m$ (J) |
| --- | ---: | ---: | ---: |
| Un | 0 | 50 | 50 |
| B | 50 | 0 | 50 |
| C | 36 | 0 | 36 |
| D | 0 | 36 | 36 |

De C à D la section est lisse, donc l’énergie mécanique est conservée et se transfère entièrement au ressort. À D, par conséquent,
$$
\frac12\cdot200x^2=36,\qquad x^2=\frac{36}{100}=0.36,
$$
et la compression a une norme $0.60\,\mathrm m$. Sur la trajectoire complète, la chute de $E_m$ de $50$ à $36\,\mathrm J$ équivaut au travail de friction, la seule force qui fonctionne sans être représentée par une énergie potentielle. Les changements de $K$ sur les différentes sections sont plutôt différents, car la vitesse à B diffère de la vitesse à C.

::grafico{linee="4,50 6,36 6.6,36" punti="4,50,pieno,B;6,36,pieno,C;6.6,36,pieno,D" xmin=3.65 xmax=7.25 ymin=28 ymax=56 nomi="x (m),E_m (J)" titolo="Sur la voie horizontale, l’énergie mécanique diminue seulement pendant que le chariot glisse dans la section rugueuse."}
:::

## Puissance et rendement

:::definizione{#potenza titolo="Énergie transférée par unité de temps"}
**Puissance moyenne** $\mathcal P_m$ est un travail divisé par la durée $\Delta t$ sur laquelle il est effectué :
$$
\mathcal P_m=\frac{W}{\Delta t}.
$$
La durée est positive. La puissance est mesurée en **watts**. Un watt ($\mathrm W$, en forme verticale, tandis que le travail $W$ est en italique) est une joule par seconde. Un kilowatt est $1\,\mathrm{kW}=1000\,\mathrm W$. Un moteur qui fait $1400\,\mathrm J$ de travail dans $8\,\mathrm s$ a une puissance moyenne $\dfrac{1400}{8}\,\mathrm W=175\,\mathrm W$.

Deux moteurs peuvent transférer la même énergie en différentes périodes. Celui qui le livre en moins de temps a une puissance moyenne plus grande, car il divise le même travail par une durée plus courte.

Si la force parallèle et la vitesse sont constantes, le déplacement est $s=v\,\Delta t$. Substituer dans l’œuvre $W=F_\parallel s$ donne
$$
\mathcal P=\frac{F_\parallel v\,\Delta t}{\Delta t}=F_\parallel v.
$$
:::

:::esempio{titolo="Deux durées et une puissance moyenne"}
Un moteur délivre $120\,\mathrm W$ pour $2\,\mathrm s$ puis $45\,\mathrm W$ pour $8\,\mathrm s$. Dans le graphique de puissance contre temps, chaque intervalle est un rectangle avec la durée comme base et la puissance comme hauteur, et sa zone est le travail effectué dans cet intervalle.
- Le premier rectangle donne $120\cdot2\,\mathrm J=240\,\mathrm J$.
- La seconde donne $45\cdot8\,\mathrm J=360\,\mathrm J$.

Le travail total est donc $600\,\mathrm J$ et, sur $10\,\mathrm s$ de fonctionnement, la puissance moyenne est $\dfrac{600}{10}\,\mathrm W=60\,\mathrm W$.

L’intervalle à $45\,\mathrm W$ dure plus longtemps, donc il contribue davantage à la moyenne. La puissance moyenne est donc plus proche de $45\,\mathrm W$ que de $120\,\mathrm W$. Si une pause avec le moteur éteint est insérée entre les intervalles, le total en joules reste le même pendant que la durée sur laquelle la moyenne est calculée augmente, donc la puissance moyenne diminue.

::grafico{linee="0,120 2,120;2,45 10,45" area="120;0;0;2|45;0;2;10" segmenti="2,0,2,120;10,0,10,45" xmin=-0.4 xmax=10.9 ymin=0 ymax=144 nomi="t (s),P (W)" titolo="Les rectangles donnent 240 J et 360 J. Le second transfère plus d’énergie malgré la puissance inférieure."}
:::

:::osservazione{titolo="Puissance d’une force et puissance nette"}
Lorsque la vitesse varie, le rapport $\dfrac{W}{\Delta t}$ donne toujours la puissance moyenne sur l’intervalle. Le produit $F_\parallel v$ donne plutôt la puissance de cette force à un seul instant, avec la composante et la vitesse à cet instant. Une force perpendiculaire à la vitesse a $F_\parallel=0$, de sorte qu’à cet instant sa puissance est nulle.

Une grue soulève une masse $100\,\mathrm{kg}$ à vitesse constante $0.20\,\mathrm{m/s}$, avec $g=10\,\mathrm{m/s^2}$. La vitesse est constante, donc la force de la grue équilibre le poids et égale $100\cdot10\,\mathrm N=1000\,\mathrm N$ vers le haut. Sa puissance utile est $1000\cdot0.20\,\mathrm W=200\,\mathrm W$. Le poids s’oppose au mouvement et fonctionne à un taux de $-200\,\mathrm W$. La puissance nette de la charge est donc nulle et son énergie cinétique reste constante.
:::

:::definizione{#rendimento titolo="Fraction utile de l’énergie d’entrée"}
Une machine prend de l’énergie (par exemple électrique) et en rend une partie sous la forme nécessaire, appelée **énergie utile** ; le reste se présente sous d’autres formes, par exemple le chauffage de la machine. **Rendement** $\eta$ (lire "eta") est le rapport de l’énergie utile $E_u$ à l’énergie d’entrée $E_i$ ("i" représente l’entrée) dans le même processus, mesurée sur le même intervalle :
$$
\eta=\frac{E_u}{E_i}=\frac{\mathcal P_u}{\mathcal P_i}.
$$
- Le rapport de puissance s’applique si les deux sont des puissances moyennes sur la même durée, car diviser les deux énergies par la même durée ne change pas leur rapport.
- L’énergie utile fait partie de l’énergie d’entrée, donc $\eta$ est un nombre entre $0$ et $1$. La valeur en pourcentage est $100\eta\,\%$.
- Si toutes les sorties utiles d’un premier appareil entrent dans un second, l’efficacité de la combinaison est le produit des deux efficacités. Par exemple, avec $80\%$ et $75\%$ on a $0.80\cdot0.75=0.60$, c’est-à-dire $60\%$.

Si un moteur prend $500\,\mathrm{J}$ et fournit $350\,\mathrm{J}$ d’énergie utile, l’efficacité est $\dfrac{350}{500}=0.70$, c’est-à-dire $70\%$. Le reste de $(500-350)\,\mathrm J=150\,\mathrm{J}$ n’est pas utile. Si le processus dure $5\,\mathrm{s}$, les deux puissances moyennes sont $\dfrac{500}{5}\,\mathrm W=100\,\mathrm{W}$ et $\dfrac{350}{5}\,\mathrm W=70\,\mathrm{W}$, et leur rapport est toujours $0.70$.
:::
