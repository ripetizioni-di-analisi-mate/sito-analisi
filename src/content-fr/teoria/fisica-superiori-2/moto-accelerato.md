---
titolo: "Mouvement rectiligne à accélération constante"
sommario: "Lire des graphiques et établir l’équation horaire de la position à partir de l’accélération. Étudier l’arrêt d’un véhicule et le mouvement vertical dans le champ de pesanteur."
---

## Accélération

:::definizione{#accelerazione titolo="Variation de la vitesse"}
Dans ce chapitre, l’objet se déplace sur une droite sur laquelle on définit un **axe** en choisissant une origine et un sens positif. La **vitesse algébrique** $v$ est positive si l’objet se déplace dans le sens positif et négative s’il se déplace dans le sens opposé. Sa valeur absolue est la **norme** du vecteur vitesse, aussi appelée **vitesse**. Par exemple, la vitesse $-8\,\mathrm{m/s}$ a pour norme $8\,\mathrm{m/s}$.

L’**Accélération moyenne** suivant cet axe est le rapport de la variation de vitesse à la durée pendant laquelle elle se produit. Soient $v_i$ la vitesse au début de l’intervalle et $v_f$ la vitesse à la fin. Les indices $i$ et $f$ signifient respectivement « initial » et « final ». La lettre grecque $\Delta$, «delta», indique la différence entre une valeur finale et une valeur initiale. $\Delta t=t_f-t_i$ est donc la durée de l’intervalle, qui est toujours positive.
$$
a_m=\frac{v_f-v_i}{\Delta t}.
$$
L’unité du SI (Système international d’unités, système du mètre et du deuxième) est le mètre par seconde divisé par le second, $\dfrac{\mathrm{m/s}}{\mathrm s}=\mathrm{m/s^2}$, lire « mètres par seconde au carré ». Par exemple, une valeur de $2\,\mathrm{m/s^2}$ signifie que la vitesse augmente de $2\,\mathrm{m/s}$ chaque seconde, si l’accélération reste constante.

Le signe de l’accélération est le signe du changement $v_f-v_i$. Un cycliste peut voyager dans la direction négative alors que la vitesse passe de $-8$ à $-2\,\mathrm{m/s}$. Dans ce cas, le changement est positif, de sorte que l’accélération moyenne est positive. La norme de la vitesse tombe de $8$ à $2\,\mathrm{m/s}$, donc le cycliste ralentit.
:::

:::esempio{titolo="Déterminer le signe de l’accélération à partir de la pente"}
Sur un graphique vitesse-temps, le temps est sur l’axe horizontal et la vitesse sur l’axe vertical. La **pente** d’une droite est le rapport entre le changement vertical et le changement horizontal entre deux de ses points. Sur ce graphique, la pente est donc $\dfrac{v_f-v_i}{\Delta t}$, c’est-à-dire l’accélération moyenne.

La vitesse passe de $-8\,\mathrm{m/s}$ à $-2\,\mathrm{m/s}$ dans $3\,\mathrm{s}$. Le changement est
$$
-2-(-8)=-2+8=6\,\mathrm{m/s},
$$
donc $a_m=\dfrac{6}{3}=2\,\mathrm{m/s^2}$. Si l’accélération est constante, la vitesse augmente régulièrement de $-8$ à $-2\,\mathrm{m/s}$ et reste négative tout au long de cette étape. L’objet se déplace donc dans la direction négative et ralentit. Dans la figure, la droite de A à B monte, car la pente est positive, et reste en dessous de l’axe temporel, parce que la vitesse est négative.

::grafico{f="-8+2*x" xmin=0 xmax=3 ymin=-9 ymax=2 punti="0,-8,pieno,A;3,-2,pieno,B" nomi="t (s),v (m/s)" titolo="pente positive et vitesse négative tout au long de l’étape."}
:::

:::attenzione
L’accélération moyenne dépend uniquement des deux vitesses aux extrémités de l’intervalle. Il n’égale l’accélération à chaque instant que si l’accélération est constante. Par exemple, une voiture commence au repos, se déplace et enfin se repose à nouveau. Ensuite, $v_i=0$ et $v_f=0$, de sorte que l’accélération moyenne sur tout le trajet est nulle, même si la voiture a accéléré et freiné pendant le trajet.
:::

:::esempio{#letture-irregolari titolo="Intervalles de mesure de différentes longueurs"}
Un capteur enregistre ces temps et vitesses. Les temps sont mesurés à partir du moment où le capteur est activé, ce qui se produit avant la première lecture ; c’est pourquoi la première lecture a du temps $2\,\mathrm s$.

| Heure(s) | Vitesse (m/s) |
| ---: | ---: |
| 2 | −2 |
| 3 | 0 |
| 5 | 4 |
| 8 | 10 |

Pour chaque intervalle entre deux lectures, l’augmentation de vitesse est divisée par la durée :

- de $2$ à $3\,\mathrm s$ : $\dfrac{0-(-2)}{3-2}=\dfrac{2}{1}=2\,\mathrm{m/s^2}$ ;
- de $3$ à $5\,\mathrm s$ : $\dfrac{4-0}{5-3}=\dfrac{4}{2}=2\,\mathrm{m/s^2}$ ;
- de $5$ à $8\,\mathrm s$ : $\dfrac{10-4}{8-5}=\dfrac{6}{3}=2\,\mathrm{m/s^2}$.

Les trois rapports sont égaux, de sorte que les points se trouvent sur une droite avec la pente $2\,\mathrm{m/s^2}$. Les données sont donc **cohérente**, c’est-à-dire en accord avec un **modèle** à pente constante. Un modèle est la description simplifiée du mouvement utilisé pour les calculs, ici « l’accélération toujours la même ». Le capteur ne enregistre aucune donnée entre deux lectures, et pendant ces intervalles la vitesse aurait pu avoir de courts changements que les quatre lectures ne montrent pas.
:::

:::osservazione{#stessi-estremi titolo="Deux profils avec la même accélération moyenne"}
Deux objets commencent à $4\,\mathrm{m/s}$ et atteignent $8\,\mathrm{m/s}$ en $4\,\mathrm s$.

- Dans le premier mouvement, la vitesse augmente de $1\,\mathrm{m/s}$ chaque seconde.
- Dans le second mouvement, la vitesse reste à $4\,\mathrm{m/s}$ pour $2\,\mathrm s$, puis augmente de $2\,\mathrm{m/s}$ chaque seconde pour un autre $2\,\mathrm s$.

La variation totale est de $8-4=4\,\mathrm{m/s}$ et la durée totale est de $4\,\mathrm s$ dans les deux mouvements, de sorte que l’accélération moyenne est de $\dfrac44=1\,\mathrm{m/s^2}$ dans chacun. A mi-chemin de l’intervalle, à $t=2\,\mathrm s$, le premier objet se déplace à $4+1\cdot2=6\,\mathrm{m/s}$ et le second est toujours à $4\,\mathrm{m/s}$. Sur le graphique, le premier mouvement est une droite unique ; le second est un segment horizontal suivi d’un segment plus raide.

::grafico{f="4+x+0*sqrt(4-x);4+max(0,2*x-4)+0*sqrt(4-x)" xmin=0 xmax=4.3 ymin=0 ymax=9 punti="0,4,pieno;2,4,pieno;2,6,pieno;4,8,pieno" nomi="t (s),v (m/s)" legenda="\text{Premier mouvement};\text{Deuxième mouvement}" titolo="Les paramètres coïncident. Les pentes dans l’intervalle diffèrent."}
:::

:::esempio{#conversione-accelerazione titolo="Vitesses en kilomètres par heure et temps en secondes"}
Un vélo passe de $18$ à $36\,\mathrm{km/h}$ en $4\,\mathrm s$. Comme $1\,\mathrm{km}=1000\,\mathrm m$ et $1\,\mathrm h=3600\,\mathrm s$, une vitesse en kilomètres par heure devient mètres par seconde en divisant par $3.6$ :
$$
18\,\mathrm{km/h}=\frac{18\cdot1000\,\mathrm m}{3600\,\mathrm s}=\frac{18}{3.6}\,\mathrm{m/s}=5\,\mathrm{m/s},\qquad 36\,\mathrm{km/h}=\frac{36}{3.6}\,\mathrm{m/s}=10\,\mathrm{m/s}.
$$
L’augmentation est donc de $10-5=5\,\mathrm{m/s}$ et l’accélération moyenne est de $\dfrac54=1.25\,\mathrm{m/s^2}$. La conversion de la différence $36-18=18\,\mathrm{km/h}$, qui devient $5\,\mathrm{m/s}$, donne le même résultat. La conversion divise les deux vitesses par le même nombre, donc la soustraction peut venir en premier.
:::

:::osservazione{#tolleranza-pendenza titolo="Vérification d’une troisième lecture par rapport au modèle"}
Les vitesses enregistrées aux $t=0$ et $t=2\,\mathrm s$ sont $4$ et $8\,\mathrm{m/s}$. Si ces deux lectures sont exactes, elles fixent la pente $\dfrac{8-4}{2}=2\,\mathrm{m/s^2}$. L’extension du même modèle à $t=5\,\mathrm s$ prédit $4+2\cdot5=14\,\mathrm{m/s}$.

La troisième lecture est $13.5\,\mathrm{m/s}$ avec une **incertitude absolue** de $0.6\,\mathrm{m/s}$. Cela signifie que la valeur réelle se situe entre $13.5-0.6=12.9$ et $13.5+0.6=14.1\,\mathrm{m/s}$. L’intervalle contient la prédiction $14\,\mathrm{m/s}$, de sorte que la mesure est compatible avec le modèle. Avec une incertitude de $0.2\,\mathrm{m/s}$, l’intervalle s’exécute de $13.3$ à $13.7\,\mathrm{m/s}$. La prédiction serait en dehors de celle-ci et la mesure serait incompatible avec le modèle. Dans les deux cas, la différence entre la mesure et la prédiction est de $0.5\,\mathrm{m/s}$ ; la décision dépend de la largeur de l’intervalle de mesure.
:::

## Équation horaire de la vitesse

:::teorema{#velocita titolo="Vitesse sous accélération constante"}
L’accélération est **constante** lorsque la vitesse change de la même quantité chaque seconde. Dans ce cas, l’accélération $a$ est égale à l’accélération moyenne sur chaque intervalle. Soit $v_0$ (« v nought ») soit la vitesse à l’instant $t=0$ et $v(t)$ la vitesse à l’instant $t$. Au cours de l’intervalle de $0$ à $t$, la définition donne
$$
a=\frac{v(t)-v_0}{t}.
$$
Multiplier les deux côtés par $t$ donne $at=v(t)-v_0$. L’ajout de $v_0$ aux deux côtés donne
$$
v(t)=v_0+at.
$$
Le graphique vitesse-temps est donc une droite. Sa pente est $a$ et sa valeur à $t=0$, où la droite rencontre l’axe vertical, est $v_0$. Pour $a=0$, la droite est horizontale, la vitesse reste à $v_0$ et un mouvement uniforme est récupéré. Lorsque $v$ et $a$ ont le même signe, la vitesse augmente. Quand ils ont des signes opposés, la norme diminue jusqu’à ce que l’objet atteigne éventuellement $v=0$.
:::

:::esempio{titolo="Une vitesse qui change de signe"}
Pour un chariot avec $v_0=6\,\mathrm{m/s}$ et $a=-2\,\mathrm{m/s^2}$, la vitesse est $v=6-2t$ en unités SI, c’est-à-dire avec $t$ en secondes et $v$ en mètres par seconde. La vitesse est zéro lorsque $6-2t=0$, c’est-à-dire $2t=6$ et $t=3\,\mathrm s$. Jusqu’à cette vitesse instantanée et l’accélération ont des signes opposés, donc le chariot ralentit. Si l’accélération reste active après ce point, le chariot se déplace dans la direction négative. À $t=5\,\mathrm{s}$, sa vitesse est de $6-2\cdot5=-4\,\mathrm{m/s}$. Au cours de cette deuxième étape, la norme augmente parce que la vitesse et l’accélération sont négatives. Dans la figure, le point B, où la droite traverse l’axe temporel, est le **renversement**, c’est-à-dire l’instant où le chariot change de direction.

::grafico{f="6-2*x" xmin=0 xmax=5 ymin=-5 ymax=7 punti="0,6,pieno,A;3,0,pieno,B;5,-4,pieno,C" nomi="t (s),v (m/s)" titolo="Les marques B se retournent. La vitesse diminue avant B et augmente après B."}
:::

:::esempio{#origine-tempi titolo="Mesurer le temps écoulé depuis la première lecture"}
Un chronomètre tourne déjà lorsque, à $t_i=2\,\mathrm s$, la vitesse $v_i=-6\,\mathrm{m/s}$ est mesurée. À partir de ce moment, l’accélération reste $3\,\mathrm{m/s^2}$. Le temps écoulé depuis la lecture est $t-2$, de sorte que dans les unités SI l’équation est
$$
v=-6+3(t-2).
$$
À $t=5\,\mathrm s$, $5-2=3\,\mathrm s$ s’est écoulé depuis la lecture, et la vitesse est $-6+3\cdot3=3\,\mathrm{m/s}$. La vitesse est zéro lorsque $3(t-2)=6$, c’est-à-dire $t-2=2$. Cela se produit $2\,\mathrm s$ après la lecture, lorsque le stopwatch affiche $4\,\mathrm s$.

::grafico{f="-6+3*(x-2)" xmin=2 xmax=5.2 ymin=-7 ymax=4 punti="2,-6,pieno,I;4,0,pieno;5,3,pieno,F" nomi="t (s),v (m/s)" legenda="v=-6+3(t-2)" titolo="L’intervalle entre I et F dure 3 s. Le chronomètre montre 5 s à F."}

L’équation $v=-6+3t$ assignerait la vitesse de $-6\,\mathrm{m/s}$ au temps zéro. Substituer $t=2\,\mathrm s$ à cette équation donnerait $-6+6=0$, en désaccord avec la lecture de $-6\,\mathrm{m/s}$.
:::

:::osservazione{#orologio-sfasato titolo="Deux horloges peuvent donner la même accélération"}
Un capteur enregistre $3\,\mathrm{m/s}$ à $7\,\mathrm s$ et $9\,\mathrm{m/s}$ à $9\,\mathrm s$. Son horloge est trouvée à lire quatre secondes d’avance sur l’horloge du laboratoire. Les lectures appartiennent donc aux temps de laboratoire $7-4=3$ et $9-4=5\,\mathrm s$. L’intervalle entre les deux mesures est toujours de $2\,\mathrm s$, de sorte que les deux paires donnent une accélération moyenne de $\dfrac{9-3}{2}=3\,\mathrm{m/s^2}$. La correction déplace tous les points du graphique horizontalement de la même quantité et laisse la pente inchangée. Il faut toutefois le comparer avant de comparer la vitesse avec un événement enregistré sur l’horloge de laboratoire.
:::

:::osservazione{#area-accelerazione titolo="Additionner les variations de vitesse"}
Deux intervalles consécutifs ont des accélérations constantes différentes. À partir de l’équation de vitesse, dans chaque intervalle, le changement est $\Delta v=a\,\Delta t$, c’est-à-dire la durée multipliée par l’accélération signée. Par exemple :

- $a=4\,\mathrm{m/s^2}$ pour $1\,\mathrm s$ donne $\Delta v=4\cdot1=4\,\mathrm{m/s}$ ;
- $a=-1\,\mathrm{m/s^2}$ pour $3\,\mathrm s$ donne $\Delta v=(-1)\cdot3=-3\,\mathrm{m/s}$.

La variation totale est de $4+(-3)=1\,\mathrm{m/s}$, donc la vitesse finale est de $1\,\mathrm{m/s}$ au-dessus de la vitesse initiale. Sur un graphique d’accélération-temps, chaque intervalle est un rectangle avec base $\Delta t$ et hauteur $a$, et sa surface est $a\,\Delta t$. Les changements sont donc les **zones signées** des deux rectangles. Une zone située en dessous de l’axe temporel est considérée comme négative. L’accélération moyenne sur l’ensemble de l’intervalle est de $\dfrac{1}{1+3}=\dfrac14\,\mathrm{m/s^2}$.
:::

## Équation horaire de la position

::::teorema{#posizione titolo="Position sous accélération constante"}
La **position** $x$ est le nombre qui indique où l’objet est sur l’axe ; $x_0$ est la position initiale. L’**équation de position** est la formule qui donne la position à chaque instant. Pendant l’intervalle d’accélération constante, la position au temps $t$ est
$$
x(t)=x_0+v_0t+\frac12at^2.
$$
Chaque terme est une longueur : dans le dernier, par exemple, $\mathrm{m/s^2}$ multiplié par $\mathrm{s^2}$ donne des mètres. Pour $a\neq0$, la formule contient $t^2$, de sorte que le graphique position-temps est une **Parabole**, une courbe symétrique en forme d’arc avec un point le plus élevé ou un point le plus bas. La pente de ce graphique à chaque point est la vitesse.

:::dimostrazione
Le **déplacement** est le changement de position, $\Delta x=x-x_0$. Sur un graphique vitesse-temps, le déplacement est la zone entre le graphique et l’axe du temps, comme en mouvement uniforme, où la zone du rectangle est la vitesse temps. La zone est signée : les parties au-dessous de l’axe, où la vitesse est négative, comptent comme négatif.

Entre $0$ et $t$, la région sous la droite $v=v_0+at$ se divise en deux parties :

- un rectangle avec base $t$ et hauteur $v_0$, avec surface $v_0t$ ;
- un triangle avec base $t$ et hauteur $at$, qui est le changement de vitesse, avec zone signée $\dfrac12t(at)=\dfrac12at^2$.

Leur somme est $\Delta x=v_0t+\dfrac12at^2$. Comme $x=x_0+\Delta x$, l’ajout de $x_0$ donne l’équation. L’argument s’applique également lorsque le graphique traverse l’axe parce que les zones sont ajoutées avec leurs signes.
:::
::::

:::esempio{titolo="À partir du repos"}
Un skater commence à se reposer, donc $v_0=0$, avec $a=2\,\mathrm{m/s^2}$. Après $2\,\mathrm{s}$, la vitesse est $2\cdot2=4\,\mathrm{m/s}$ et le déplacement est la zone du triangle, $\dfrac12\cdot2\cdot4\,\mathrm m=4\,\mathrm m$. Après $4\,\mathrm{s}$, la vitesse est $8\,\mathrm{m/s}$ et le déplacement est $\dfrac12\cdot4\cdot8\,\mathrm m=16\,\mathrm m$. Doubler la durée double la vitesse finale et quadruple la distance du repos. La raison en est que sur le graphique à la fois la base et la hauteur du triangle double, et la zone devient $2\cdot2=4$ fois plus grande.

::grafico{f="2*x" area="2*x;0;0;4" xmin=0 xmax=4.5 ymin=0 ymax=9 punti="2,4,pieno,A;4,8,pieno,B" nomi="t (s),v (m/s)" titolo="La zone du triangle sur quatre secondes est de 16 m."}
:::

:::osservazione{#area-velocita titolo="Faire la moyenne des vitesses initiale et finale"}
La **vitesse moyenne** sur un intervalle est le déplacement divisé par la durée. En accélération constante, la vitesse moyenne est de $\dfrac{v_0+v_f}{2}$, la moyenne des vitesses du point de départ. En effet, le déplacement est la zone d’un trapèze avec des bases signées $v_0$ et $v_f$ et la hauteur $t$, c’est-à-dire $\dfrac{v_0+v_f}{2}\,t$. Le même résultat est le suivant en remplaçant $at=v_f-v_0$ par l’équation de position :
$$
\Delta x=v_0t+\frac12(v_f-v_0)t=\frac{v_0+v_f}{2}\,t.
$$
Si l’objet se retourne dans l’intervalle, cette moyenne ajoute des contributions de signe opposé. **Distance parcourue**, par contre, est la longueur totale du chemin et est toujours positive. Il est calculé en trouvant l’instant de l’inversion, où $v=0$, et en ajoutant les grandeurs des deux déplacements, avant et après l’inversion.
:::

:::esempio{#distanza-inversione titolo="Déplacement et distance parcourue lors d’un changement de sens"}
Un chariot démarre à la position $5\,\mathrm m$ avec $v_0=6\,\mathrm{m/s}$ et maintient $a=-2\,\mathrm{m/s^2}$ pour $5\,\mathrm s$. L’équation de position est $x=5+6t+\dfrac12(-2)t^2=5+6t-t^2$. La vitesse $6-2t$ atteint zéro à $3\,\mathrm s$, lorsque sa position est $5+6\cdot3-3^2=14\,\mathrm m$. À $5\,\mathrm s$, sa position est $5+6\cdot5-5^2=10\,\mathrm m$.

::grafico{f="5+6*x-x^2+0*sqrt(5-x)" xmin=0 xmax=5.2 ymin=0 ymax=16 punti="0,5,pieno,I;3,14,pieno,M;5,10,pieno,F" nomi="t (s),x (m)" legenda="x=5+6t-t^2" titolo="La pente du graphique position-temps est nulle à M et négative au-delà de M."}

Le déplacement ne compare que les positions initiale et finale et est $10-5=5\,\mathrm m$. La distance comprend $14-5=9\,\mathrm m$ sur la jambe vers l’extérieur et $14-10=4\,\mathrm m$ sur la jambe de retour, pour un total de $13\,\mathrm m$. Au point M, point le plus élevé de la parabole, la pente est nulle parce que la vitesse est nulle. La **tangente** à la courbe à M, c’est-à-dire la droite qui touche la courbe à ce seul point, est donc horizontale. La position reste positive sur la jambe de retour. La direction du mouvement est donnée par la pente, qui est négative pendant cette jambe.
:::

:::esempio{#spostamenti-consecutivi titolo="Trouver l’accélération à partir de deux déplacements consécutifs"}
Un chariot déplace $10\,\mathrm m$ dans les premiers $2\,\mathrm s$ et $18\,\mathrm m$ dans le prochain $2\,\mathrm s$. Supposons que son accélération est constante. Soit $T$ soit la durée de chaque intervalle et $v_0$ la vitesse au début du premier. À partir de l’équation de position, les deux déplacements sont les suivants :

- premier intervalle : $\Delta x_1=v_0T+\dfrac12aT^2$ ;
- deuxième intervalle, qui commence par la vitesse $v_0+aT$ : $\Delta x_2=(v_0+aT)T+\dfrac12aT^2$.

Lors de la soustraction, les termes $v_0T$ et $\dfrac12aT^2$ s’annulent. La différence entre les déplacements est donc de $\Delta x_2-\Delta x_1=(aT)T=aT^2$.

Ici $a=\dfrac{18-10}{2^2}=\dfrac84=2\,\mathrm{m/s^2}$. La substitution dans l’équation du premier intervalle donne $10=2v_0+\dfrac12\cdot2\cdot2^2=2v_0+4$, donc $2v_0=6$ et $v_0=3\,\mathrm{m/s}$. Au début du deuxième intervalle, la vitesse est $3+2\cdot2=7\,\mathrm{m/s}$. Le déplacement calculé sur cet intervalle est $7\cdot2+4=18\,\mathrm m$, ce qui confirme la deuxième lecture.
:::

## Une relation qui ne fait pas intervenir le temps

:::teorema{#senza-tempo titolo="Vitesse et déplacement"}
Lorsque le déplacement est connu mais que le temps est manquant, deux formules valables en accélération constante sont combinées :

- à partir de l’équation de vitesse, $v_f-v_0=at$ ;
- à partir de la vitesse moyenne, $\Delta x=\dfrac{v_0+v_f}{2}\,t$, c’est-à-dire $(v_f+v_0)\,t=2\Delta x$.

Cela donne
$$
v_f^2-v_0^2=(v_f-v_0)(v_f+v_0)=at(v_f+v_0)=2a\Delta x.
$$
La première étape est la différence de deux carrés, $A^2-B^2=(A-B)(A+B)$ ; la seconde remplace $v_f-v_0=at$, la troisième remplace $(v_f+v_0)\,t=2\Delta x$. La relation est également écrite $v_f^2=v_0^2+2a\Delta x$. Il donne le carré de la vitesse, et la racine carrée donne sa norme. Choisir le signe exige de connaître la direction du mouvement à ce moment-là. On peut atteindre une position à la fois sur la jambe extérieure et sur la jambe de retour. Aux deux passages, la relation donne la même $v_f^2$, d’où la même norme, avec des signes opposés.
:::

:::esempio{titolo="Freinage sur une distance connue"}
Un véhicule voyage à $12\,\mathrm{m/s}$ dans la direction positive et perd $2\,\mathrm{m/s}$ chaque seconde, donc $a=-2\,\mathrm{m/s^2}$. Après avoir déplacé $20\,\mathrm{m}$ pendant le freinage, en unités SI
$$
v^2=12^2+2\cdot(-2)\cdot20=144-80=64.
$$
Comme le véhicule se déplace toujours dans la direction positive, sa vitesse est de $\sqrt{64}=8\,\mathrm{m/s}$. La substitution dans l’équation de vitesse donne $8=12-2t$, c’est-à-dire $t=2\,\mathrm{s}$. L’équation de position reproduit le déplacement donné, $12\cdot2-\dfrac12\cdot2\cdot2^2=24-4=20\,\mathrm m$.
:::

:::attenzione{#posizione-accessibile titolo="Une vitesse carrée indique si le point peut être atteint"}
Prendre $v_0=12\,\mathrm{m/s}$ et $a=-2\,\mathrm{m/s^2}$. À un déplacement positif de $40\,\mathrm m$, la relation donnerait $v^2=144-4\cdot40=144-160=-16$ en unités SI. Le carré d’un nombre est toujours supérieur ou égal à zéro, donc aucune vitesse n’a de carré $-16$. Le point à $40\,\mathrm m$ se situe donc au-delà de la position maximale du chariot pendant ce mouvement. La position la plus éloignée se trouve à $v=0$, c’est-à-dire $0=144-4\Delta x$, qui donne $\Delta x=\dfrac{144}{4}=36\,\mathrm m$.

::grafico{f="144-4*x+0*sqrt(36-x)" xmin=0 xmax=41 ymin=0 ymax=155 punti="0,144,pieno;20,64,pieno;36,0,pieno" nomi="Δx (m),v² (m²/s²)" legenda="v^2=144-4\Delta x" titolo="La plage d’accès le long de la direction initiale se termine à Δx = 36 m."}

Dans la figure $v^2$ est sur l’axe vertical et $\Delta x$ sur l’axe horizontal. Le graphique est la droite $v^2=v_0^2+2a\Delta x$, donc sa pente est $2a$. Deux points sur le graphique peuvent donc donner $a$. Entre les déplacements $0$ et $20\,\mathrm m$, par exemple, le carré tombe de $144$ à $64$, c’est-à-dire par $80\,\mathrm{m^2/s^2}$. La division $-80$ par $20\,\mathrm m$ donne $-4\,\mathrm{m/s^2}$, et la division à nouveau par deux donne $a=-2\,\mathrm{m/s^2}$.
:::

## Temps de freinage et de réaction

:::osservazione{#frenata titolo="Mouvement jusqu’à l’arrêt"}
La direction initiale du véhicule est choisie comme positive. Le **décélération** est l’amplitude de l’accélération pendant le freinage ; il est indiqué par $b>0$, et l’accélération signée est $a=-b$. Si le freinage se produit à la constante $a=-b$ jusqu’au repos, le véhicule s’arrête lorsque $v=0$, c’est-à-dire $0=v_0-bt_a$. Le **temps d’arrêt** est donc
$$
t_a=\frac{v_0}{b}.
$$
Sur cette même jambe, la relation sans temps, avec $v_f=0$ et $a=-b$, donne $0=v_0^2-2bs_f$. La **Distance de freinage** est donc
$$
s_f=\frac{v_0^2}{2b}.
$$
Le modèle de freinage se termine au repos, sauf si une autre force provoque un renversement. Élargir la droite $v=v_0-bt$ au-delà de $t_a$, la vitesse deviendrait négative, c’est-à-dire que le modèle décrirait un mouvement inverse que les freins ne produisent pas.

Avant l’action des freins, un **temps de réaction** $t_r$ passe, c’est-à-dire le temps entre l’instant où le conducteur voit le danger et l’instant où les freins commencent à agir. Le modèle en deux étapes est le suivant :

- pendant la réaction, le véhicule maintient sa vitesse $v_0$ et couvre la **distance de réaction** $s_r=v_0t_r$ ;
- puis il freine et couvre la distance de freinage $s_f$.

La distance totale d’arrêt est $s_r+s_f$. Le doublement de $v_0$ à $b$ et $t_r$ fixe double la distance de réaction, car il est proportionnel à $v_0$. La distance de freinage quadruple, car elle contient $v_0^2$ et $(2v_0)^2=4v_0^2$.
:::

:::esempio{titolo="Un rectangle et un triangle pour calculer la distance totale"}
Pour $v_0=20\,\mathrm{m/s}$, $t_r=1\,\mathrm{s}$ et $b=5\,\mathrm{m/s^2}$, la distance de réaction est $20\cdot1=20\,\mathrm m$. Le freinage dure $\dfrac{20}{5}=4\,\mathrm s$ et la distance de freinage est la zone du triangle, $\dfrac12\cdot4\cdot20\,\mathrm m=40\,\mathrm m$. Le véhicule arrête $1+4=5\,\mathrm s$ après avoir remarqué le danger et voyage $20+40=60\,\mathrm m$ au total. Dans la figure, la distance de réaction est la zone du rectangle avant R et la distance de freinage est la zone du triangle de R à F.

::grafico{f="20-5*max(0,x-1)+0*sqrt(5-x)" area="20;0;0;1|25-5*x;0;1;5" xmin=0 xmax=5.5 ymin=0 ymax=23 punti="1,20,pieno,R;5,0,pieno" etichette="4.87,3,F" nomi="t (s),v (m/s)" titolo="Avant R, l’intervalle de réaction. Le freinage a lieu de R à F."}
:::

:::esempio{#reazione-inversa titolo="Trouver une durée de stage à partir de la distance totale"}
Lors d’un essai idéal, un véhicule roule à $16\,\mathrm{m/s}$ et des freins d’une accélération de $4\,\mathrm{m/s^2}$. Le freinage seul couvre $\dfrac{16^2}{2\cdot4}=\dfrac{256}{8}=32\,\mathrm m$. Si la distance mesurée du signal au freinage est $48\,\mathrm m$, le véhicule a couvert $48-32=16\,\mathrm m$ pendant la réaction. À une vitesse constante de $16\,\mathrm{m/s}$, cette distance prend $\dfrac{16}{16}=1\,\mathrm s$.

::grafico{f="32+16*x" xmin=0 xmax=2.2 ymin=0 ymax=70 punti="0,32,pieno;1,48,pieno;2,64,pieno" nomi="tᵣ (s),s (m)" legenda="s=32+16t_r" titolo="L’interception donne la distance de freinage. La pente est la vitesse pendant la réaction."}

La figure montre la distance totale $s=32+16t_r$ puisque le temps de réaction varie. La **Intercepter**, c’est-à-dire la valeur de $t_r=0$, est la seule distance de freinage. Une distance totale inférieure à $32\,\mathrm m$ donnerait un temps de réaction négatif, qu’aucun test réel ne peut avoir. L’une des autres hypothèses du modèle, comme la norme constante de la décélération, nécessiterait alors un contrôle indépendant.
:::

## Chute et lancer vertical

:::teorema{#caduta titolo="Mouvement vertical près de la Terre"}
La résistance de l’air et le petit changement de gravité avec la hauteur sont ignorés. Un objet se déplaçant verticalement près de la Terre a une accélération constante, pointant vers le bas. Sa norme est l’**accélération due à la gravité** $g$, la même pour tous les objets quelle que soit leur masse. La valeur $g\simeq9.81\,\mathrm{m/s^2}$ est utilisée près de la surface (le symbole $\simeq$ est « approximativement égal à »), ou la valeur indiquée dans le problème. Prendre en hausse comme positif donne $a=-g$. Avec $y$ la hauteur, $y_0$ la hauteur initiale et $v_0$ la vitesse initiale signée, en remplaçant $a=-g$ dans les équations de mouvement donne
$$
v(t)=v_0-gt,\qquad y(t)=y_0+v_0t-\frac12gt^2.
$$
La relation sans temps devient $v^2=v_0^2-2g(y-y_0)$.

Pour un objet libéré du repos à la hauteur $h$ au-dessus du sol, $v_0=0$, $y_0=h$ et $y=0$ au sol. Par conséquent, $0=h-\dfrac12gt^2$, c’est-à-dire $t^2=\dfrac{2h}{g}$. La seule durée positive est $t=\sqrt{\dfrac{2h}{g}}$ ; l’autre solution, $-\sqrt{\dfrac{2h}{g}}$, vient avant la libération.

Pour un lancement vers le haut, $v=0$ au point le plus élevé, appelé le **apex**. L’accélération à cet instant reste $-g$, donc immédiatement après la vitesse devient négative et l’objet commence à tomber. Poser $v=0$ dans l’équation de vitesse donne $0=v_0-gt$, donc le temps au point le plus élevé est $\dfrac{v_0}{g}$. Poser $v=0$ dans la relation sans temps donne $0=v_0^2-2g(y-y_0)$, donc la hauteur gagnée est $\dfrac{v_0^2}{2g}$.
:::

:::esempio{titolo="Hauteurs égales à différents moments"}
Une balle commence à $y_0=0$ avec $v_0=20\,\mathrm{m/s}$. Avec $g=10\,\mathrm{m/s^2}$, $\dfrac12g=5$, donc $y=20t-5t^2$ en mètres. La hauteur $15\,\mathrm m$ est atteinte en résolvant $20t-5t^2=15$. Déplacer tout sur le côté gauche et diviser par $-5$ donne $t^2-4t+3=0$, c’est-à-dire $(t-1)(t-3)=0$. Les solutions sont $t=1\,\mathrm s$ et $t=3\,\mathrm s$. La vitesse $v=20-10t$ à ces instants est respectivement $+10$ et $-10\,\mathrm{m/s}$. Donc à $1\,\mathrm s$ la balle monte, à $3\,\mathrm s$ elle tombe avec la même vitesse. Le point le plus élevé est $t=\dfrac{20}{10}=2\,\mathrm s$ et $y=20\cdot2-5\cdot2^2=20\,\mathrm m$.

::grafico{f="20*x-5*x^2+0*sqrt(4-x)" xmin=0 xmax=4.5 ymin=0 ymax=22 punti="1,15,pieno,A;2,20,pieno,M;3,15,pieno,B" nomi="t (s),y (m)" titolo="A et B ont la même hauteur. La pente change de signe entre les deux points."}
:::

:::attenzione
L’équation de la rotation verticale s’applique jusqu’au contact avec le sol. Après impact, l’objet s’arrête ou rebondit, tandis que la parabole étendue sous le sol donne des hauteurs négatives et d’autres solutions mathématiques qui ne décrivent pas l’objet. Dans les problèmes, on vérifie donc que l’instant trouvé se trouve dans le **domaine physique** du mouvement, c’est-à-dire entre le lancement et l’impact, avant d’interpréter une solution de l’équation.
:::

:::esempio{#radici-dominio titolo="Sélection de la racine dans le mouvement observé"}
Un objet est lancé vers le haut à partir d’une hauteur de $15\,\mathrm m$ avec une vitesse de $10\,\mathrm{m/s}$. Avec $g=10\,\mathrm{m/s^2}$ et une résistance de l’air négligeable, sa hauteur en mètres est $15+10t-5t^2$. Sa hauteur au sol est zéro, donc $15+10t-5t^2=0$. La division de l’équation par $-5$ donne $t^2-2t-3=0$. Les deux nombres avec le produit $-3$ et la somme $-2$ sont $1$ et $-3$, de sorte que l’équation peut être écrite $(t+1)(t-3)=0$. Ses **racines**, c’est-à-dire ses solutions, sont $t=-1\,\mathrm s$ et $t=3\,\mathrm s$.

La racine $t=-1\,\mathrm s$ précède le lancement et se trouve en dehors de l’intervalle modélisé. L’impact se produit après $3\,\mathrm s$, avec une vitesse $v=10-10\cdot3=-20\,\mathrm{m/s}$. Le signe indique un mouvement vers le bas et la vitesse est $20\,\mathrm{m/s}$. L’apex se produit là où $10-10t=0$, c’est-à-dire à $1\,\mathrm s$, entre le lancement et l’impact. Là, la vitesse est nulle, mais la pente du graphique vitesse-temps, c’est-à-dire l’accélération, reste $-g$.

::grafico{f="10-10*x+0*sqrt(3-x)" xmin=0 xmax=3.2 ymin=-24 ymax=12 punti="0,10,pieno;1,0,pieno,M;3,-20,pieno" nomi="t (s),v (m/s)" legenda="v=10-10t" titolo="Le mouvement commence à t = 0 et se termine au sol à t = 3 s. M marque le point le plus haut."}
:::

:::osservazione{#asse-verticale titolo="L’orientation de l’axe détermine les signes"}
Un objet est lancé vers le haut à $6\,\mathrm{m/s}$, avec $g=10\,\mathrm{m/s^2}$. Si l’axe est positif vers le bas, le lancement est dans la direction négative et la gravité dans la direction positive, donc nous écrivons $v_0=-6\,\mathrm{m/s}$ et $a=+10\,\mathrm{m/s^2}$. Sa vitesse est de $v=-6+10t$, qui atteint zéro quand $10t=6$, c’est-à-dire à $t=0.6\,\mathrm s$. En prenant vers le haut comme positif donnerait $v=6-10t$, qui atteint zéro au même $t=0.6\,\mathrm s$. Les deux expressions ont des signes opposés et atteignent zéro au même instant.
:::
