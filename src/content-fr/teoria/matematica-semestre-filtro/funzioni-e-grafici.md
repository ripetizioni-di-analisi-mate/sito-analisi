---
titolo: "Fonctions, proportionnalité et graphiques"
sommario: "Lire les axes et les échelles, reconnaître les relations de proportionnalité et interpréter les pentes et les aires sur les graphiques du mouvement."
---

## Variables, domaines de définition et valeurs d’une fonction

:::definizione{#grafico titolo="Représentation d’une fonction"}
Une **fonction** associe à chaque valeur admissible de la variable indépendante $x$ une seule valeur de la variable dépendante $y$. La notation $y=f(x)$ signifie qu’on obtient la valeur de $y$ en donnant à $x$ le rôle de variable d’entrée de la fonction $f$. L’**ensemble de définition** est l’ensemble des valeurs admissibles de $x$. La courbe représentative est l’ensemble des points de coordonnées $(x,f(x))$ dans le plan cartésien. Pour chaque abscisse du domaine de définition, la droite verticale correspondante coupe la courbe en un point unique car à cette abscisse correspond une seule image.

Le domaine de définition dépend à la fois de la règle de calcul de l’image et de la situation étudiée. Une formule peut être définie pour tout réel et ne décrire une expérience que pour les concentrations situées dans la plage d’étalonnage. Dans ce cas, le domaine du modèle est l’image d’étalonnage.
:::

:::esempio{titolo="Étalonnage sur une plage de valeurs donnée"}
Un instrument a une réponse sans dimension $A$ qui dépend de la concentration $c$ d’une solution. Son calibrage donne $A(c)=(3\,\mathrm{L/mol})c+0.08$ pour $0\le c\le 0.20\,\mathrm{mol/L}$. À $c=0.10\,\mathrm{mol/L}$, la réponse est

$$
A(0.10\,\mathrm{mol/L})
=(3\,\mathrm{L/mol})(0.10\,\mathrm{mol/L})+0.08
=0.38.
$$

Le produit $\mathrm{L/mol}$ et $\mathrm{mol/L}$ est sans dimension, donc il peut être ajouté à la réponse de base $0.08$. A l’extrémité supérieure de l’intervalle, nous obtenons $A(0.20\,\mathrm{mol/L})=0.68$. Puisque la réponse augmente avec l’augmentation de $c$, le modèle donne des réponses entre $0.08$ et $0.68$. Les concentrations autorisées et les réponses possibles se situent à deux intervalles différents.
:::

:::osservazione{titolo="Valeurs d’entrée et de sortie"}
Lire un graphique d’entrée à sortie signifie commencer par une coordonnée horizontale et trouver la coordonnée verticale correspondante. La lecture en sens inverse signifie commencer par une coordonnée verticale et trouver les coordonnées horizontales qui la produisent. La première procédure donne exactement une valeur par la définition d’une fonction. La seconde peut en donner plusieurs. Par exemple, sur le domaine de tous les nombres réels, $f(x)=x^2$ prend la valeur $4$ à la fois $x=-2$ et $x=2$. Si le domaine est limité à $x\ge 0$, la même équation n’a qu’une seule solution admissible. Dans les applications, le choix du domaine détermine donc également le nombre de réponses physiquement possibles.
:::

## Tableaux, points et échelles des axes

:::definizione{#scala-assi titolo="Échelle et unités d’un axe"}
L’**échelle** indique la quantité de changement de quantité entre deux positions sur un axe. Sur une échelle linéaire, les distances égales sur le graphique représentent des changements numériques égaux. Les deux axes peuvent utiliser des échelles différentes. Sur un graphique de concentration par rapport au temps, un intervalle sur l’axe horizontal peut représenter une minute, tandis qu’un intervalle de la même longueur sur l’axe vertical peut représenter $0.5\,\mathrm{mmol/L}$. Pour calculer la pente à partir des données, utilisez les changements numériques avec leurs unités respectives.
:::

:::esempio{titolo="Trois mesures de concentration"}
La concentration $c$ est mesurée à trois fois différentes. Chaque ligne du tableau indique un point sur le graphique.

| $t$ en minutes | $c$ dans $\mathrm{mmol/L}$ |
|---:|---:|
| 0 | 4 |
| 2 | 3 |
| 5 | 1 |

Le point médian a une coordonnée horizontale $2$ et une coordonnée verticale $3$. Pour lire sa concentration, passer de $t=2\,\mathrm{min}$ au point, puis horizontalement à $c=3\,\mathrm{mmol/L}$. Entre la première et la seconde mesure, la concentration diminue de $1\,\mathrm{mmol/L}$ dans $2\,\mathrm{min}$. Entre le deuxième et le troisième, il diminue de $2\,\mathrm{mmol/L}$ dans $3\,\mathrm{min}$. Comme les diminutions surviennent à différents intervalles de temps, la comparaison des changements par minute nécessite deux divisions.

::grafico{xmin=-0.5 xmax=6 ymin=-0.5 ymax=5 nomi="t,c" punti="0,4;2,3;5,1" segmenti="2,0,2,3;0,3,2,3" titolo="Concentration c en mmol/L au moment t en minutes. Le point médian a les coordonnées $(2,3)$."}
:::

:::attenzione{titolo="Points mesurés et courbe du modèle"}
Un tableau des mesures indique la valeur de la quantité aux moments indiqués. L’estimation d’une valeur intermédiaire nécessite une hypothèse supplémentaire. Si nous supposons un taux de variation constant entre $2$ et $5\,\mathrm{min}$, nous estimons que la concentration à $3\,\mathrm{min}$ est de $3-\dfrac{2}{3}=\dfrac{7}{3}\,\mathrm{mmol/L}$. Un changement plus rapide près de la fin pourrait donner une valeur différente en même temps tout en appartenant aux deux mesures. Le segment linéaire représente donc une interpolation linéaire. Cette distinction est importante lorsqu’un problème demande une lecture à partir d’un graphique expérimental ou une estimation obtenue à partir d’un modèle.
:::

## Droites, coefficients directeurs et ordonnées à l’origine

:::definizione{#retta titolo="Coefficient directeur et ordonnée à l’origine d’une droite"}
Dans une relation affine $y=mx+q$, la **pente** $m$ est la variation de $y$ par unité d’augmentation de $x$. La **Intercepté vertical** $q$ est la valeur que la formule donne à $x=0$. Ses unités sont les mêmes que celles de $y$. Compte tenu de deux points distincts $P_1=(x_1,y_1)$ et $P_2=(x_2,y_2)$ avec $x_1\ne x_2$, nous avons

$$
m=\frac{y_2-y_1}{x_2-x_1},
\qquad q=y_1-mx_1.
$$

La soustraction des deux équations $y_2=mx_2+q$ et $y_1=mx_1+q$ élimine le terme $q$, laissant $y_2-y_1=m(x_2-x_1)$. La division par le changement de la coordonnée horizontale donne $m$. Si nous échangeons les points, le numérateur et le dénominateur changent de signe, de sorte que le rapport reste le même.
:::

:::esempio{titolo="Position initiale et vitesse constante"}
Un objet est à la position $1\,\mathrm{m}$ au temps zéro et à la position $7\,\mathrm{m}$ après $3\,\mathrm{s}$. Supposons que son graphique position-temps est une droite entre les mesures. Son déplacement sur cet intervalle est de $7\,\mathrm{m}-1\,\mathrm{m}=6\,\mathrm{m}$. Le temps écoulé est $3\,\mathrm{s}$, donc la pente est $2\,\mathrm{m/s}$. Le premier point étant d’abscisse nulle, on connaît déjà l’ordonnée à l’origine et la formule s’écrit

$$
s(t)=1\,\mathrm{m}+(2\,\mathrm{m/s})t.
$$

À $t=2\,\mathrm{s}$, l’objet est $5\,\mathrm{m}$ de l’origine dans la direction positive. Sa position a changé de $4\,\mathrm{m}$ par rapport à sa valeur initiale. Les deux quantités ont les mêmes unités, mais la première donne une position par rapport à l’origine et la seconde donne le changement entre deux fois.

::grafico{curve="t,2*t+1,0,4" legenda="s=2t+1" xmin=-0.5 xmax=4.5 ymin=-0.8 ymax=10 nomi="t,s" punti="0,1;3,7" segmenti="0,1,3,1;3,1,3,7" titolo="Position s en mètres et temps t en secondes. Un parcours horizontal de 3 secondes correspond à une montée de 6 mètres."}
:::

:::osservazione{titolo="Signe de la pente et choix de l’origine"}
Une pente positive signifie que la coordonnée verticale augmente à mesure que la coordonnée horizontale augmente. Si la pente est négative, la coordonnée verticale diminue. Lorsque $m=0$ le graphique est horizontal et la fonction est constante. Le choix de l’origine affecte l’ordonnée à l’origine. Par exemple, déplacer l’origine dans l’exemple par $4\,\mathrm{m}$ dans la direction positive soustrait $4\,\mathrm{m}$ de chaque position. La nouvelle ordonnée à l’origine est $-3\,\mathrm{m}$. Ce décalage courant annule lorsque nous prenons la différence entre deux positions, donc la pente est toujours $2\,\mathrm{m/s}$.
:::

## Proportionnalité directe et valeur initiale

:::definizione{#diretta titolo="Un rapport constant"}
Deux quantités sont **directement proportionnelles** si leur relation est $y=kx$ pour une constante $k$. Pour chaque valeur autorisée $x\ne 0$, le rapport $\dfrac{y}{x}$ est égal à $k$. Si l’entrée est multipliée par un facteur $\lambda$ et que la nouvelle entrée est dans le domaine, alors la sortie est multipliée par le même facteur. Le graphique est une droite qui passe par l’origine si le domaine comprend zéro.

Pour un liquide homogène de masse volumique constante $\rho$, le rapport de sa masse $m$ à son volume $V$ est de $\dfrac{m}{V}=\rho$ pour $V>0$. Une fois la masse volumique connue, la relation $m=\rho V$ nous permet de trouver la masse à partir du volume ou du volume à partir de la masse.
:::

:::esempio{titolo="Masse du liquide et indication de la balance"}
Un conteneur vide a une masse $12\,\mathrm{g}$. Avec $20\,\mathrm{mL}$ de liquide dans le récipient, l’échelle indique $36\,\mathrm{g}$. La masse du liquide est $36\,\mathrm{g}-12\,\mathrm{g}=24\,\mathrm{g}$. La division par le volume donne $\rho=1.2\,\mathrm{g/mL}$. Pour le même liquide, un volume $V=40\,\mathrm{mL}$ correspond à une masse liquide de $48\,\mathrm{g}$. Le barème se lit donc comme suit : $12\,\mathrm{g}+48\,\mathrm{g}=60\,\mathrm{g}$.

Dénotant la masse totale par $M$, nous obtenons

$$
M(V)=12\,\mathrm{g}+(1.2\,\mathrm{g/mL})V.
$$

Le graphique de $M$ a la même pente que le graphique de $m$ car un changement de volume produit le même changement de masse sur les deux graphiques. Les ordonnées à l’origine diffèrent. À zéro volume, le liquide a une masse nulle, tandis que l’échelle lit la masse du réservoir.

::grafico{f="1.2*x;1.2*x+12" xmin=0 xmax=43 ymin=0 ymax=60 nomi="V,m" legenda="m=1.2V;M=1.2V+12" punti="20,24;20,36;40,48;40,60" segmenti="20,24,20,36;40,48,40,60" titolo="Masse en grammes et volume en millilitres. La séparation verticale constante de 12 grammes est la masse du récipient."}
:::

:::attenzione{titolo="Droite d’ordonnée à l’origine non nulle"}
Pour les deux volumes de l’exemple, les rapports de la masse totale au volume sont $\dfrac{36}{20}=1.8$ et $\dfrac{60}{40}=1.5$, tous deux dans $\mathrm{g/mL}$. Ces rapports diffèrent, de sorte que la masse et le volume totaux ne sont pas directement proportionnels. Pour trouver la masse volumique du liquide, soustrayez la masse du réservoir avant de prendre le rapport, ou divisez la variation de la masse totale par la variation du volume. Ce dernier rapport est de $\dfrac{60-36}{40-20}=1.2$ en $\mathrm{g/mL}$.
:::

## Proportionnalité inverse et proportionnalité au carré

:::definizione{#inversa-quadratica titolo="Produit constant et variable d’entrée au carré"}
Dans une **proportion inverse**, $y=\dfrac{k}{x}$, avec $x\ne 0$ et $k\ne 0$ constants. Le produit $xy$ reste égal à $k$. Pour les valeurs positives de $x$ et $k$, l’augmentation de $x$ diminue de $y$. Si l’entrée est multipliée par un facteur positif $\lambda$, la sortie est divisée par $\lambda$.

Dans une **relation quadratique** de la forme $y=kx^2$, avec $k\ne 0$, le rapport $\dfrac{y}{x^2}$ est constant pour $x\ne 0$. Multiplier l’entrée par un facteur $\lambda$ multiplie la sortie par $\lambda^2$. On peut distinguer les deux relations en comparant des produits ou des rapports de valeurs, ou en observant comment les coordonnées verticales changent lorsque les coordonnées horizontales sont redimensionnées.
:::

:::esempio{titolo="Pression de gaz à température constante"}
Une quantité fixe d’un gaz idéal occupe $3\,\mathrm{L}$ à une pression de $120\,\mathrm{kPa}$. À température constante, le produit de pression et de volume est $360\,\mathrm{kPa}\,\mathrm{L}$. Si le volume change en $6\,\mathrm{L}$, la pression est

$$
p=\frac{360\,\mathrm{kPa}\,\mathrm{L}}{6\,\mathrm{L}}
=60\,\mathrm{kPa}.
$$

Un volume de $2\,\mathrm{L}$ correspond à une pression de $180\,\mathrm{kPa}$. L’augmentation du volume de $2$ à $3\,\mathrm{L}$ réduit la pression de $60\,\mathrm{kPa}$. L’augmentation de $3$ à $4\,\mathrm{L}$ réduit la pression de $30\,\mathrm{kPa}$. Les augmentations de volume sont égales, mais les diminutions de pression diffèrent. La pente le long de cette branche du graphique varie donc, et le modèle ne s’applique qu’aux volumes positifs.

::grafico{f="360/x" xmin=0 xmax=8 ymin=0 ymax=200 nomi="V,p" legenda="p=\dfrac{360}{V}" punti="2,180;3,120;6,60" segmenti="3,0,3,120;0,120,3,120;6,0,6,60;0,60,6,60" titolo="Pression p en kilopascals et volume V en litres. Le doublement du volume de 3 à 6 litres réduit de moitié la pression."}
:::

:::esempio{titolo="Énergie cinétique et carré de la vitesse"}
Un objet de masse $4\,\mathrm{kg}$ se déplace à la vitesse $v=3\,\mathrm{m/s}$. Son énergie cinétique est $E_c=\dfrac{1}{2}mv^2=18\,\mathrm{J}$. Si la vitesse devient $6\,\mathrm{m/s}$, alors

$$
\frac{E_{c,2}}{E_{c,1}}
=\frac{(6\,\mathrm{m/s})^2}{(3\,\mathrm{m/s})^2}
=4.
$$

L’énergie finale est $72\,\mathrm{J}$. La masse est la même dans les deux états, donc le facteur commun $\dfrac{1}{2}m$ annule dans le rapport. En travaillant en arrière, pour quadrupler l’énergie à la masse fixe, nous devons doubler la vitesse. On retient la racine carrée positive car $v$ désigne la norme du vecteur vitesse.
:::

## Identification d’un modèle à partir des données

:::osservazione{#confronto-modelli titolo="Quatre tests sur des données en tableau"}
Pour tester une relation, calculez les quantités que le modèle prévoit être constantes. Pour une relation affine, les pentes entre les paires successives de points doivent être égales. Pour une proportion directe, le rapport entre la coordonnée verticale et la coordonnée horizontale doit également être constant. Pour une proportion inverse, vérifiez les produits $xy$. Pour une relation quadratique de la forme $y=kx^2$, comparez les rapports des coordonnées verticales aux carrés des coordonnées horizontales. Utiliser des unités cohérentes pour les mesures afin que les résultats soient comparables.
:::

::::teorema{#allineamento titolo="À quelle condition trois points sont-ils alignés ?"}
Soit $P_1=(x_1,y_1)$, $P_2=(x_2,y_2)$ et $P_3=(x_3,y_3)$ soient trois points avec $x_1<x_2<x_3$. Les trois points sont sur la même droite si et seulement si
$$
\frac{y_2-y_1}{x_2-x_1}=\frac{y_3-y_2}{x_3-x_2}.
$$
Cette condition justifie l’essai des pentes dans un tableau de mesures. Par exemple, les pentes entre les paires successives de points $(0,1)$, $(2,5)$ et $(5,11)$ sont $\dfrac{4}{2}=2$ et $\dfrac{6}{3}=2$, de sorte que les points se trouvent sur la droite $y=2x+1$.

:::dimostrazione
L’idée est de construire la droite à travers les deux premiers points et de vérifier qu’elle contient le troisième.

Si les trois points se trouvent sur la droite $y=mx+q$, en appliquant la formule de pente aux paires $P_1,P_2$ et $P_2,P_3$ donne $m$ dans les deux cas, de sorte que les deux rapports sont égaux.

Inversement, laissez $m$ être la valeur commune des deux ratios et laissez $q=y_1-mx_1$. Le premier rapport donne $y_2=y_1+m(x_2-x_1)=mx_2+q$, donc $P_2$ se trouve sur la droite $y=mx+q$. Le deuxième rapport donne $y_3=y_2+m(x_3-x_2)=mx_2+q+mx_3-mx_2=mx_3+q$, donc $P_3$ se trouve également sur cette droite.
:::
::::

:::esempio{titolo="Une augmentation des apports, trois produits différents"}
Considérer trois modèles sans dimension. Tous les trois donnent $4$ à $x=2$. Lorsque l’entrée augmente à $x=4$, la proportion directe $y=2x$ donne $8$. La proportion inverse $y=\dfrac{8}{x}$ donne $2$. Le modèle quadratique $y=x^2$ donne $16$. Avec un seul point de données, chaque modèle peut s’adapter aux données, car son coefficient peut être déterminé à partir de ce point. Une deuxième mesure distingue ces trois modèles candidats parce que leurs prédictions diffèrent.

::grafico{f="2*x;8/x;x^2" xmin=0 xmax=5 ymin=0 ymax=20 nomi="x,y" punti="2,4;4,8;4,2;4,16" segmenti="2,0,2,4;4,0,4,16" titolo="Trois modèles sont d’accord à x = 2. Leurs trois sorties différentes à x = 4 distinguent les relations directes, inverses et quadratiques."}
:::

:::esempio{titolo="Déterminer une relation affine à partir de mesures prises à intervalles de temps inégaux"}
Le niveau de liquide dans un contenant est mesuré aux points $t=1$, $3$ et $6\,\mathrm{s}$. Les niveaux respectifs sont $7$, $11$ et $17\,\mathrm{cm}$. Le niveau augmente de $4\,\mathrm{cm}$ dans le premier intervalle et de $6\,\mathrm{cm}$ dans le second. Comme les intervalles de $2$ et $3\,\mathrm{s}$, les deux rapports sont égaux à $2\,\mathrm{cm/s}$. Les points de données sont en ligne droite. L’ordonnée à l’origine est $7\,\mathrm{cm}-(2\,\mathrm{cm/s})(1\,\mathrm{s})=5\,\mathrm{cm}$. Les rapports entre le niveau et le temps varient toutefois. Un modèle d’affine avec le niveau initial $5\,\mathrm{cm}$ correspond aux données.
:::

:::osservazione{titolo="Accord avec un modèle et précision des mesures"}
Pour les données expérimentales, les rapports peuvent différer en raison de l’incertitude de mesure. Une comparaison doit tenir compte de la précision des mesures. Par exemple, deux estimations de pente de $1.98$ et $2.02\,\mathrm{cm/s}$ sont cohérentes avec une pente commune si chacune a une incertitude de $0.03\,\mathrm{cm/s}$. Les intervalles $[1.95,2.01]$ et $[1.99,2.05]$ se chevauchent. Cet accord concerne les intervalles mesurés et le modèle choisi. Une prédiction à l’extérieur de l’intervalle observé exige l’hypothèse que la relation y est également présente.
:::

## Intersections et valeurs seuils

:::definizione{#incroci titolo="Intersection de deux graphiques"}
Une paire ordonnée $(x,y)$ se trouve sur les graphiques de $f$ et $g$ lorsque $y=f(x)$ et $y=g(x)$. On détermine donc l’abscisse d’un point d’intersection en résolvant $f(x)=g(x)$ sur le domaine commun. La substitution de la valeur résultante dans l’une ou l’autre formule donne la coordonnée verticale. Si l’une des fonctions est constante, l’intersection nous indique quand l’autre quantité atteint cette valeur.

Pour deux droites $f(x)=m_1x+q_1$ et $g(x)=m_2x+q_2$ avec des pentes différentes, l’équation est équivalente à $(m_1-m_2)x=q_2-q_1$. Il y a exactement une solution algébrique. Le point appartient aux courbes des deux modèles si son abscisse appartient aux deux domaines.
:::

:::esempio{titolo="Lorsque deux niveaux sont égaux"}
Les niveaux de liquide dans deux récipients sont mesurés à partir de la même hauteur de référence. Dans le premier conteneur, le niveau augmente selon $h_A(t)=2\,\mathrm{cm}+(2\,\mathrm{cm/min})t$. Dans la seconde, il tombe selon $h_B(t)=11\,\mathrm{cm}-(1\,\mathrm{cm/min})t$. Les deux formules s’appliquent à $0\le t\le5\,\mathrm{min}$. Pour trouver quand les niveaux sont égaux, écrivez

$$
\begin{aligned}
2\,\mathrm{cm}+(2\,\mathrm{cm/min})t
  &=11\,\mathrm{cm}-(1\,\mathrm{cm/min})t,\\[6pt]
(3\,\mathrm{cm/min})t &=9\,\mathrm{cm},\\[6pt]
t&=3\,\mathrm{min}.
\end{aligned}
$$

Cette fois se trouve dans l’intervalle autorisé. Le remplacer par les deux formules donne $8\,\mathrm{cm}$. Avant cette date, le deuxième niveau est plus élevé. En effet, la différence $h_B(t)-h_A(t)=9\,\mathrm{cm}-(3\,\mathrm{cm/min})t$ est positive pour $t<3\,\mathrm{min}$ et négative pour $t>3\,\mathrm{min}$. L’intersection marque le moment où le premier niveau dépasse le second.

::grafico{f="2+2*x;11-x" xmin=0 xmax=5 ymin=0 ymax=14 nomi="t,h" legenda="h_A=2+2t;h_B=11-t" punti="0,2;0,11,pieno,11;3,8" segmenti="3,0,3,8;0,8,3,8" titolo="Niveaux h en centimètres et temps t en minutes. Les droites se croisent après trois minutes à une hauteur de huit centimètres."}
:::

:::osservazione{titolo="Droites parallèles et mesures sur des intervalles différents"}
Si deux droites ont la même pente, la différence entre leurs coordonnées verticales est constante. Si leurs ordonnées à l’origine diffèrent, cette différence est non nulle, de sorte que les droites ne se rencontrent jamais. Si leurs ordonnées à l’origine sont égales, les droites coïncident. Les deux quantités sont alors égales à chaque entrée dans leur domaine commun. Si les modèles s’appliquent sur des intervalles disjoints, l’équation de leurs formules peut donner une solution algébrique même s’il n’y a pas de temps pour mesurer les deux quantités.
:::

## Pentes des graphiques du mouvement

:::definizione{#moto titolo="Vitesse moyenne et accélération moyenne"}
En mouvement linéaire, la position $s(t)$ est une coordonnée signée mesurée par rapport à une origine et un choix de direction positive. Entre deux fois $t_1<t_2$, la **vitesse moyenne** est le déplacement divisé par le temps écoulé. Sur un graphique position-temps, c’est la pente de la droite de séquent à travers les deux points. Si la vitesse $v(t)$ est connue, l’**accélération moyenne** est la variation de vitesse divisée par le même temps écoulé.

$$
v_m=\frac{s(t_2)-s(t_1)}{t_2-t_1},
\qquad
a_m=\frac{v(t_2)-v(t_1)}{t_2-t_1}.
$$

Avec une position en mètres et une durée en secondes, la vitesse moyenne est mesurée en $\mathrm{m/s}$. Avec une vitesse en $\mathrm{m/s}$ et un temps en secondes, l’accélération moyenne est mesurée en $\mathrm{m/s^2}$. La quantité sur l’axe vertical détermine ce que représente la pente.
:::

:::esempio{titolo="Deux pentes pour la même fonction de position"}
Une position objet, est donnée par $s(t)=(1\,\mathrm{m/s^2})t^2$ entre $0$ et $4\,\mathrm{s}$. Aux moments $0$, $2$ et $4\,\mathrm{s}$, ses positions sont respectivement $0$, $4$ et $16\,\mathrm{m}$. Au cours des deux premières secondes, sa vitesse moyenne est de $\dfrac{4-0}{2-0}\,\mathrm{m/s}=2\,\mathrm{m/s}$. Au cours des deux prochaines secondes, c’est $\dfrac{16-4}{4-2}\,\mathrm{m/s}=6\,\mathrm{m/s}$. Les temps écoulés sont égaux et les déplacements diffèrent, de sorte que le graphique a des pentes moyennes différentes sur les deux intervalles. Sur l’intervalle entier, le déplacement est $16\,\mathrm{m}$ et le temps écoulé est $4\,\mathrm{s}$. La vitesse moyenne globale est de $4\,\mathrm{m/s}$.

::grafico{curve="t,t^2,0,4" legenda="s=t^2" xmin=0 xmax=4.8 ymin=0 ymax=20 nomi="t,s" punti="0,0;2,4;4,16" segmenti="0,0,2,4;2,4,4,16" titolo="Position s en mètres et temps t en secondes. Les droites de sécantes pour les deux intervalles ont des pentes de 2 et 6 mètres par seconde."}
:::

:::osservazione{titolo="Vitesse algébrique et accélération"}
Une vitesse négative indique un mouvement opposé à la direction positive choisie. Une accélération moyenne positive signifie que la valeur signée de la vitesse augmente au cours de l’intervalle. Si la vitesse passe de $-5$ à $-1\,\mathrm{m/s}$ en $2\,\mathrm{s}$, la variation est de $+4\,\mathrm{m/s}$ et l’accélération moyenne est de $2\,\mathrm{m/s^2}$. Comme les deux valeurs de vitesse sont négatives, la vitesse diminue de $5$ à $1\,\mathrm{m/s}$. Le signe de la vitesse et le signe de son changement décrivent différentes choses, afin qu’elles puissent être opposées.
:::

## Aires sur un graphique de la vitesse en fonction du temps

:::definizione{#area titolo="Déplacement et distance parcourue"}
Sur un graphique vitesse-temps, le **déplacement** entre deux fois est l’aire signée entre le graphique et l’axe temporel. Une région au-dessus de l’axe contribue positivement et une région au-dessous de l’axe contribue négativement. La **distance parcourue** est la somme des valeurs absolues de ces aires. Chaque base de la région a des unités de temps et sa hauteur a des unités de vitesse, donc leur produit a des unités de longueur.

Pour une vitesse constante, la région est un rectangle. Si la vitesse varie linéairement et que ses valeurs initiales et finales ont le même signe, le déplacement est le temps écoulé multiplié par la moyenne arithmétique des deux vitesses. Ceci découle de la formule pour l’aire d’un trapèze. Si le graphique traverse l’axe, diviser la région au moment où $v=0$ nous permet également de trouver la distance parcourue.
:::

::::teorema{#spostamento-lineare titolo="Déplacement en cas de variation linéaire de la vitesse"}
Si, entre deux fois $t_1<t_2$, la vitesse varie linéairement de $v_1$ à $v_2$, le déplacement est
$$
\Delta s=\frac{v_1+v_2}{2}\,(t_2-t_1).
$$
La formule contient toute combinaison de signes des deux vitesses. Lorsque $v_1$ et $v_2$ ont le même signe, l’objet ne retourne pas dans la direction, et la distance parcourue est $|\Delta s|$. Par exemple, une vitesse qui diminue de $5$ à $1\,\mathrm{m/s}$ dans $3\,\mathrm{s}$ donne un déplacement de $\dfrac{5+1}{2}\cdot 3\,\mathrm{m}=9\,\mathrm{m}$.

:::dimostrazione
L’idée est de calculer l’aire signée entre le segment de ligne et l’axe temporel. Soit $\Delta t=t_2-t_1$.

Si $v_1$ et $v_2$ sont tous deux non négatifs, commencez par le rectangle de hauteur $v_1$. Ajouter un triangle si $v_2>v_1$, ou le soustraire si $v_2<v_1$. Le triangle a la hauteur $|v_2-v_1|$, et les deux formes ont la base $\Delta t$. Dans les deux cas, l’aire est
$$
v_1\Delta t+\frac{(v_2-v_1)\Delta t}{2}=\frac{v_1+v_2}{2}\,\Delta t.
$$
Si les deux vitesses sont non positives, la région est la réflexion à travers l’axe temporel de la région pour les vitesses $-v_1$ et $-v_2$. Ainsi, seul le signe de l’aire signée change, et la formule reste en vigueur.

Si $v_1>0>v_2$, la vitesse est nulle au temps $t_0$ pour lequel $t_0-t_1=\dfrac{v_1}{v_1-v_2}\Delta t$, et par conséquent $t_2-t_0=\dfrac{-v_2}{v_1-v_2}\Delta t$. Les deux triangles ont signé les aires $\dfrac{v_1(t_0-t_1)}{2}$ et $\dfrac{v_2(t_2-t_0)}{2}$, donc
$$
\Delta s=\frac{\Delta t}{2}\cdot\frac{v_1^2-v_2^2}{v_1-v_2}=\frac{v_1+v_2}{2}\,\Delta t,
$$
parce que $v_1^2-v_2^2=(v_1-v_2)(v_1+v_2)$. L’affaire $v_1<0<v_2$ suit de la même manière.
:::
::::

:::esempio{titolo="Deux régions séparées par un changement de sens"}
La vitesse diminue linéairement de $4\,\mathrm{m/s}$ à $-2\,\mathrm{m/s}$ entre $0$ et $6\,\mathrm{s}$. La pente est $-1\,\mathrm{m/s^2}$, donc $v(t)=4\,\mathrm{m/s}-(1\,\mathrm{m/s^2})t$. La vitesse est zéro à $t=4\,\mathrm{s}$. Avant cette date, la région est un triangle de base $4\,\mathrm{s}$ et de hauteur $4\,\mathrm{m/s}$. Après le passage à zéro, il s’agit d’un triangle de base $2\,\mathrm{s}$ et de hauteur géométrique $2\,\mathrm{m/s}$. En dénotant les aires non signées au-dessus et au-dessous de l’axe par $S_+$ et $S_-$, respectivement, nous obtenons

$$
\begin{aligned}
S_+ &= \frac{(4\,\mathrm{s})(4\,\mathrm{m/s})}{2}=8\,\mathrm{m},\\[6pt]
S_- &= \frac{(2\,\mathrm{s})(2\,\mathrm{m/s})}{2}=2\,\mathrm{m},\\[6pt]
\Delta s &= S_+-S_-=6\,\mathrm{m},\\[6pt]
d &= S_++S_-=10\,\mathrm{m}.
\end{aligned}
$$

Si la position initiale est $3\,\mathrm{m}$, la position finale est $3\,\mathrm{m}+6\,\mathrm{m}=9\,\mathrm{m}$. La distance de $10\,\mathrm{m}$ inclut les déplacements dans les deux sens.

::grafico{curve="t,4-t,0,6" legenda="v=4-t" xmin=-0.5 xmax=7 ymin=-3 ymax=5 nomi="t,v" punti="0,4;4,0;6,-2" area="4-x;0;0;4|0;4-x;4;6" segmenti="6,0,6,-2" titolo="Vitesse v en mètres par seconde et temps t en secondes. Le triangle situé au-dessous de l’axe contribue négativement au déplacement."}
:::

:::osservazione{titolo="Déterminer la vitesse moyenne à partir de l’aire"}
Une fois que le déplacement est connu, la division par le temps écoulé donne la vitesse moyenne. Dans l’exemple, c’est $\dfrac{6\,\mathrm{m}}{6\,\mathrm{s}}=1\,\mathrm{m/s}$. Lorsque la vitesse varie linéairement sur un seul intervalle, la vitesse moyenne est égale à la moyenne arithmétique des vitesses aux points d’arrêt. Pour un graphique comportant plusieurs segments, ajouter les contributions de chaque segment et diviser par le temps total. Si un objet maintient une vitesse de $2\,\mathrm{m/s}$ pour $1\,\mathrm{s}$ et de $6\,\mathrm{m/s}$ pour $3\,\mathrm{s}$, les déplacements respectifs sont $2$ et $18\,\mathrm{m}$. La vitesse moyenne est donc $\dfrac{20\,\mathrm{m}}{4\,\mathrm{s}}=5\,\mathrm{m/s}$ parce que l’objet passe plus de temps à la vitesse plus élevée.
:::


:::esempio{titolo="Un segment incliné suivi d’un arrêt"}
Un objet a une vitesse $6\,\mathrm{m/s}$ au temps zéro. Sa vitesse diminue linéairement, atteignant zéro au temps $4\,\mathrm{s}$. Entre $4$ et $7\,\mathrm{s}$ l’objet reste au repos. Bien qu’il ralentisse, le déplacement est l’aire du triangle avec la base $4\,\mathrm{s}$ et la hauteur $6\,\mathrm{m/s}$. Bien qu’il soit au repos, le graphique coïncide avec l’axe et l’aire est nulle. Le déplacement est donc

$$
\Delta s=\frac{(4\,\mathrm{s})(6\,\mathrm{m/s})}{2}=12\,\mathrm{m}.
$$

La vitesse moyenne sur les quatre premières secondes est de $3\,\mathrm{m/s}$. Sur l’intervalle complet, il est $\dfrac{12}{7}\,\mathrm{m/s}$. Les valeurs diffèrent parce que l’objet atteint sa position finale après quatre secondes, mais la deuxième moyenne inclut également le temps passé au repos. Sur un graphique position-temps, l’arrêt correspond à un segment horizontal à la position où l’objet s’est arrêté, ce qui peut être non nul.
:::

:::osservazione{titolo="Distance, déplacement et deux types de vitesse moyenne"}
La vitesse moyenne scalaire est la distance totale parcourue divisée par la durée du trajet. La vitesse moyenne algébrique est le déplacement algébrique divisé par la durée du trajet. Un mobile qui parcourt $5\,\mathrm{m}$ dans un sens puis revient à son point de départ sur la même droite parcourt une distance totale de $10\,\mathrm{m}$. Si le trajet dure $4\,\mathrm{s}$, sa vitesse moyenne scalaire vaut $2.5\,\mathrm{m/s}$ et sa vitesse moyenne algébrique est nulle. La vitesse moyenne scalaire est égale à la valeur absolue de la vitesse moyenne algébrique si le mobile ne change jamais de sens.
:::


:::attenzione{titolo="Interprétation d’une aire à partir des unités"}
Sur un graphique position-temps, l’aire sous une courbe a des unités de longueur temps. Par exemple, une position constante de $3\,\mathrm{m}$ pour $2\,\mathrm{s}$ donne un rectangle de l’aire $6\,\mathrm{m}\,\mathrm{s}$. L’objet reste à la même position, donc son déplacement est nul. Sur un graphique vitesse-temps, un rectangle avec hauteur $3\,\mathrm{m/s}$ et base $2\,\mathrm{s}$ a une surface $6\,\mathrm{m}$ et représente un déplacement. Ainsi, avant même de faire le calcul, nous pouvons utiliser la quantité sur l’axe vertical pour déterminer ce que représente l’aire.
:::

:::osservazione{titolo="Vérification d’une aire à l’aide de la vitesse moyenne"}
Si la vitesse reste entre $2$ et $5\,\mathrm{m/s}$ pour $4\,\mathrm{s}$, le déplacement se situe entre $8$ et $20\,\mathrm{m}$. En effet, la région sous le graphique contient le rectangle de hauteur $2\,\mathrm{m/s}$ et est contenue dans le rectangle de hauteur $5\,\mathrm{m/s}$. Ce contrôle donne des limites même lorsque le graphique est incurvé et que la forme exacte de la région est inconnue.
:::
