---
titolo: "Position, déplacement et mouvement rectiligne uniforme"
sommario: "Décrire un mouvement le long d’une droite à l’aide des positions, des instants, des vitesses, des équations horaires et des graphiques. Déterminer le lieu et l’instant de rencontre de deux mobiles."
---

## Le référentiel

:::definizione{#riferimento titolo="Référentiel"}
Pour décrire le mouvement d’un objet, il faut préciser par rapport à quoi on mesure sa position. Un passager assis est au repos par rapport au siège de l’autobus. Par rapport à la route, le passager se déplace avec le bus.

Un **référentiel** regroupe les éléments nécessaires au repérage des positions et à la mesure du temps. Pour un mouvement rectiligne, on choisit une origine, un sens positif sur l’axe et une unité de longueur. On choisit aussi l’instant $t=0$ comme origine des temps et on mesure la durée avec une horloge.

Par exemple, sur une route droite, un arrêt de bus peut servir d’origine, la direction vers la place de la ville comme direction positive, et l’instant où une personne s’en va comme l’heure initiale. Toutes les positions et les temps dans le problème se réfèrent à ces choix.
:::

:::definizione{#posizione-e-traiettoria titolo="Position et trajectoire"}
La **position** $x$ indique où l’objet est relatif à l’origine. Si la direction positive est à droite, $x=5\,\mathrm{m}$ indique un point $5\,\mathrm{m}$ à droite de l’origine, et $x=-3\,\mathrm{m}$ indique un point $3\,\mathrm{m}$ à gauche.

La **trajectoire** est l’ensemble de points que l’objet occupe en se déplaçant. Le mouvement est **rectiligne** lorsque la trajectoire se trouve le long d’une droite. Pour étudier un chariot roulant sur une piste, nous pouvons suivre un point sur le chariot, en négligeant les dimensions du chariot par rapport aux distances en jeu.

La position dépend du choix de l’origine. Déplacer l’origine change les coordonnées, tandis que les distances entre les mêmes points restent les mêmes.

::grafico{vettori="-5,0,7,0,x" punti="-3,0,pieno,A;0,0,pieno,O;5,0,pieno,B" etichette="-3,-0.8,−3 m;0,-0.8,0;5,-0.8,5 m" assi=0 uguale=1 xmin=-6 xmax=8 ymin=-2 ymax=2 titolo="La position de $A$ est $-3\,\mathrm{m}$ et celle de $B$ est $5\,\mathrm{m}$ par rapport à l’origine $O$."}
:::

## Déplacement et distance parcourue

:::definizione{#spostamento titolo="Déplacement le long d’une droite"}
Pour déterminer la différence de position, nous comparons la position finale $x_f$ à la position initiale $x_i$. La différence est la différence entre les **déplacement** le long de l’axe.
$$
\Delta x=x_f-x_i.
$$
Le symbole $\Delta x$, lu « delta x », indique le changement de position. Si $x_i=2\,\mathrm{m}$ et $x_f=9\,\mathrm{m}$, le déplacement est $7\,\mathrm{m}$. Si l’objet se déplace de $9\,\mathrm{m}$ à $2\,\mathrm{m}$, le déplacement est $-7\,\mathrm{m}$.

Le panneau indique la direction du déplacement global. Sa norme est $|\Delta x|$, la distance entre les positions initiales et finales. Ces deux paramètres suffisent pour calculer le déplacement, même si l’objet a changé de direction le long du chemin.
:::

:::definizione{#distanza-percorsa titolo="Distance parcourue"}
La **distance parcourue** $s$ est la longueur totale du chemin. Nous le trouvons en ajoutant les longueurs des jambes individuelles, en comptant chaque longueur comme positive. Si l’objet se déplace le long de la droite sans changer de direction, alors $s=|\Delta x|$.

Une personne commence à $x=0$, atteint $x=6\,\mathrm{m}$ et retourne à $x=2\,\mathrm{m}$. La première jambe est longue $6\,\mathrm{m}$ et la seconde est longue $4\,\mathrm{m}$, donc
$$
s=6\,\mathrm{m}+4\,\mathrm{m}=10\,\mathrm{m},
\qquad
\Delta x=2\,\mathrm{m}-0\,\mathrm{m}=2\,\mathrm{m}.
$$
La personne a voyagé $10\,\mathrm{m}$ et est $2\,\mathrm{m}$ en avance sur le point de départ. Si la personne retournait au point de départ, le déplacement serait nul et la distance parcourue serait positive.
:::

## Intervalles de temps

:::definizione{#intervallo-di-tempo titolo="Instant et durée"}
Un **instant** est une lecture sur l’horloge choisie pour le problème. Un **intervalle de temps**, ou durée, est la différence entre deux lectures successives de l’horloge.
$$
\Delta t=t_f-t_i.
$$
Si un objet commence à se déplacer à $t_i=4\,\mathrm{s}$ et s’arrête à $t_f=11\,\mathrm{s}$, il se déplace pour $7\,\mathrm{s}$. La dernière lecture de l’horloge est $11\,\mathrm{s}$, tandis que le temps passé à bouger est $7\,\mathrm{s}$.

Les intervalles de temps utilisés pour calculer la vitesse sont positifs. Les conversions d’unités utilisent les relations $1\,\mathrm{min}=60\,\mathrm{s}$ et $1\,\mathrm{h}=3600\,\mathrm{s}$. Un intervalle de $2\,\mathrm{min}$ et $30\,\mathrm{s}$ est donc égal à $150\,\mathrm{s}$. En quelques minutes, c’est $2.5\,\mathrm{min}$ parce que $30\,\mathrm{s}$ est une demi-minute.
:::

## Vitesse moyenne algébrique et vitesse moyenne scalaire

:::definizione{#velocita-media titolo="Vitesse moyenne algébrique"}
Sur un axe, la **vitesse moyenne** est le rapport du déplacement à la durée du trajet. Il est défini par
$$
v_m=\frac{\Delta x}{\Delta t},
\qquad \Delta t>0.
$$
Son unité dans le Système international d’unités est le mètre par seconde, $\mathrm{m/s}$. Un déplacement de $12\,\mathrm{m}$ dans $4\,\mathrm{s}$ donne $v_m=3\,\mathrm{m/s}$. Un déplacement de $-12\,\mathrm{m}$ dans le même temps donne $v_m=-3\,\mathrm{m/s}$.

La vitesse moyenne algébrique a le même signe que le déplacement total, car la durée est strictement positive. La vitesse moyenne algébrique décrit l’ensemble de l’intervalle. À elle seule, elle ne permet pas de décrire le mouvement de l’objet pendant chacune des étapes.
:::

:::definizione{#rapidita-media titolo="Vitesse moyenne scalaire"}
La **vitesse moyenne**, aussi appelée vitesse moyenne en valeur scalaire, est une grandeur scalaire égale au quotient de la distance parcourue par la durée totale.
$$
u_m=\frac{s}{\Delta t}.
$$
On la note ici $u_m$ pour la distinguer de la vitesse moyenne algébrique. La vitesse moyenne scalaire est positive ou nulle. Pour un voyage aller-retour couvrant un total de $20\,\mathrm{m}$ en $10\,\mathrm{s}$, nous obtenons $u_m=2\,\mathrm{m/s}$. Si le point d’arrivée coïncide avec le point de départ, la vitesse moyenne algébrique est nulle.

Si le trajet comporte des arrêts, leur durée est incluse dans la durée totale. Si un mobile parcourt $30\,\mathrm{m}$ en $20\,\mathrm{s}$ puis s’arrête pendant $10\,\mathrm{s}$, sa vitesse moyenne scalaire sur la durée totale $30\,\mathrm{s}$ vaut $1\,\mathrm{m/s}$.
:::

:::attenzione{titolo="Faire la moyenne de plusieurs vitesses"}
En général, la vitesse moyenne scalaire diffère de la moyenne arithmétique des vitesses sur les différents tronçons. Un objet voyage $12\,\mathrm{m}$ à $2\,\mathrm{m/s}$ et un autre $12\,\mathrm{m}$ à $4\,\mathrm{m/s}$. Les deux tronçons sont parcourus en $6\,\mathrm{s}$ et $3\,\mathrm{s}$ respectivement, donc
$$
u_m=\frac{24\,\mathrm{m}}{9\,\mathrm{s}}
=\frac{8}{3}\,\mathrm{m/s}
\approx2.67\,\mathrm{m/s}.
$$
La moyenne arithmétique serait $3\,\mathrm{m/s}$. Le mobile passe davantage de temps sur le tronçon le plus lent. Les deux tronçons contribuent donc différemment à la durée totale.
:::

## Conversion des unités de vitesse

:::teorema{#conversione-velocita titolo="Mètres par seconde et kilomètres par heure"}
Comme un kilomètre contient $1000$ mètres et une heure contient $3600$ secondes, il s’ensuit que
$$
1\,\mathrm{km/h}
=\frac{1000\,\mathrm{m}}{3600\,\mathrm{s}}
=\frac{1}{3.6}\,\mathrm{m/s}.
$$
Par conséquent, la division de la valeur numérique en $\mathrm{km/h}$ par $3.6$ donne la valeur en $\mathrm{m/s}$. Pour convertir dans la direction opposée, multipliez par $3.6$.

Par exemple, $36\,\mathrm{km/h}=10\,\mathrm{m/s}$ et $5\,\mathrm{m/s}=18\,\mathrm{km/h}$. Multiplier une vitesse en mètres par seconde par un intervalle de temps en secondes donne un déplacement en mètres. Multiplier une vitesse en kilomètres par heure par un intervalle de temps en heures donne un déplacement en kilomètres.
:::

## Mouvement rectiligne uniforme

:::definizione{#moto-uniforme titolo="Mouvement rectiligne uniforme"}
Un objet subit **mouvement uniforme en ligne droite** s’il se déplace le long d’une droite à vitesse constante. Dans des intervalles de temps égaux, il subit des déplacements égaux dans la même direction.

Par exemple, un chariot qui avance $2\,\mathrm{m}$ chaque seconde a une vitesse constante $v=2\,\mathrm{m/s}$. Si elle se déplace dans la direction négative le long de l’axe, couvrant $2\,\mathrm{m}$ chaque seconde, sa vitesse est $v=-2\,\mathrm{m/s}$. La vitesse signée reste constante tout au long de l’intervalle sur lequel le modèle s’applique.

Ce modèle peut décrire le mouvement réel lorsque les variations de vitesse sur l’intervalle d’intérêt sont négligeables. Le démarrage et l’arrêt nécessitent une description différente.
:::

::::teorema{#legge-oraria titolo="Équation horaire d’un mouvement uniforme"}
Si à l’époque $t_0$ un objet est à la position $x_0$ et à partir de là, maintient une vitesse constante $v$, sa position à l’époque $t$ est
$$
x=x_0+v(t-t_0).
$$
L’équation qui donne la position en fonction du temps est appelée l’**équation de position**. Choisir $t_0=0$ donne $x=x_0+vt$.

Un objet qui commence à $x_0=3\,\mathrm{m}$ avec $v=2\,\mathrm{m/s}$ est à $x=11\,\mathrm{m}$ après $4\,\mathrm{s}$. Le produit $vt$ donne le déplacement de $8\,\mathrm{m}$. L’ajout de la position initiale donne la position finale.

:::dimostrazione
On peut dériver le déplacement de la définition de la vitesse moyenne. Comme la vitesse est constante en mouvement uniforme, la vitesse moyenne sur tout intervalle est égale à $v$. Pour $t>t_0$, nous avons donc
$$
v=\frac{x-x_0}{t-t_0}.
$$
Multiplier par $t-t_0$ donne $x-x_0=v(t-t_0)$. L’ajout de $x_0$ aux deux côtés donne l’équation de position.
:::
::::

:::osservazione{#tempo-di-arrivo titolo="Heure d’arrivée"}
Pour trouver le temps nécessaire pour atteindre une position donnée à une vitesse constante et non nulle, nous utilisons
$$
t-t_0=\frac{x-x_0}{v}.
$$
Un objet qui commence à $x_0=10\,\mathrm{m}$ et se déplace avec $v=-2\,\mathrm{m/s}$ atteint l’origine après $5\,\mathrm{s}$ parce que son déplacement est $-10\,\mathrm{m}$ et le rapport de deux nombres négatifs est positif. Le résultat doit se situer dans l’intervalle pour lequel l’équation de position décrit le mouvement.
:::

## Graphiques de la position en fonction du temps

:::definizione{#grafico-orario titolo="Graphique de la position en fonction du temps"}
Sur un **graphique position-temps**, le temps est sur l’axe horizontal et la position est sur l’axe vertical. Chaque point montre la position occupée à un instant donné. La droite $x=x_0+vt$ représente un mouvement uniforme.

Une droite ascendante correspond à une vitesse positive et une droite descendante à une vitesse négative. Une droite horizontale indique une position constante, de sorte que l’objet est au repos. La hauteur du graphique à $t=0$ donne $x_0$.

Pour trouver la vitesse à partir de deux points, diviser le changement de position par le changement de temps. Pour une droite à travers $(0\,\mathrm{s},3\,\mathrm{m})$ et $(4\,\mathrm{s},11\,\mathrm{m})$, cela donne $v=2\,\mathrm{m/s}$. Le graphique montre comment la position change au fil du temps, tandis qu’un dessin de la trajectoire montre les points que l’objet traverse dans l’espace.

::grafico{f="3+2*x" punti="0,3;4,11" segmenti="0,3,4,3;4,3,4,11" xmin=0 xmax=6 ymin=0 ymax=16 nomi="t,x" legenda=0 titolo="Position équation $x=3+2t$, avec $t$ en secondes et $x$ en mètres. Dans $4\,\mathrm{s}$, la position augmente de $8\,\mathrm{m}$."}

::grafico{f="10-2*x;4" xmin=0 xmax=5 ymin=0 ymax=12 nomi="t,x" legenda="x_A=10-2t;x_B=4" titolo="Temps en secondes et position en mètres. L’objet $A$ se déplace dans la direction négative, tandis que $B$ reste à la position $4\,\mathrm{m}$."}
:::

## Rencontres et départs différés

:::teorema{#incontro titolo="Quand deux objets se rencontrent"}
Deux objets sur la même droite se rencontrent quand ils occupent le **même position en même temps**. Leurs équations de position doivent utiliser la même origine et la même horloge. Nous trouvons donc le moment où ils se rencontrent en résolvant
$$
x_A(t)=x_B(t).
$$
Si $A$ commence à $0$ avec la vitesse $2\,\mathrm{m/s}$ et $B$ commence à $12\,\mathrm{m}$ avec la vitesse $-1\,\mathrm{m/s}$, nous avons $2t=12-t$. Par conséquent, $3t=12$ et les objets se rencontrent après $4\,\mathrm{s}$ à la position $8\,\mathrm{m}$. Les équations s’appliquent à $t\geq0$, donc le temps que nous avons trouvé est valide.

::grafico{f="2*x;12-x" punti="4,8,pieno,I" xmin=0 xmax=6 ymin=0 ymax=14 nomi="t,x" legenda="x_A=2t;x_B=12-t" titolo="Temps en secondes et position en mètres. L’intersection des droites montre que les objets se rencontrent aux $t=4\,\mathrm{s}$ et $x=8\,\mathrm{m}$."}
:::

:::osservazione{#partenza-ritardata titolo="Départ différé"}
Si un objet commence à l’époque $t_0$, il se déplace pour $t-t_0$. L’objet $A$ commence à l’origine à $t=0$ avec $v_A=1\,\mathrm{m/s}$. L’objet $B$ commence à la même origine à $t=3\,\mathrm{s}$ avec $v_B=2\,\mathrm{m/s}$. Après le démarrage de $B$, les équations de position sont
$$
x_A=t,
\qquad x_B=2(t-3),
\qquad t\geq3\,\mathrm{s},
$$
avec des positions en mètres et $t$ en secondes. L’équation $t=2(t-3)$ donne $t=6\,\mathrm{s}$ et $x=6\,\mathrm{m}$. Le second objet a voyagé pour $3\,\mathrm{s}$, tandis que le premier a voyagé pour $6\,\mathrm{s}$.

La vérification $6\geq3$ confirme que les objets se rencontrent lorsque les deux équations s’appliquent. Le fait qu’ils soient initialement au même point, avant le début du deuxième objet, est un événement séparé de la réunion que nous recherchons après le début de celui-ci.
:::
