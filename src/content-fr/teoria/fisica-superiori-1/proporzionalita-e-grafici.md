---
titolo: "Proportionnalité et représentations graphiques"
sommario: "Lire des tableaux et des graphiques en tenant compte des échelles. Reconnaître les relations de proportionnalité directe ou inverse et les modèles affines ou quadratiques."
---

Ce chapitre explique comment lire un graphique et un tableau de mesures et reconnaître la formule qui relie deux grandeurs. Par exemple, la relation $V=3t$ donne le volume $V$ d’eau débité par un robinet pendant la durée $t$.

## Axes et échelles

:::definizione{#assi titolo="Associer les coordonnées aux grandeurs physiques"}
Une **grandeur** est une propriété que l’on mesure, par exemple une longueur, une durée ou une force. Le résultat d’une mesure est un nombre suivi d’une **unité de mesure**, par exemple $4\,\mathrm{cm}$ (centimètres) ou $10\,\mathrm N$. Le symbole $\mathrm N$ se lit « *newton* » et désigne l’unité de force.

Un graphique comporte deux droites graduées appelées **axes**, l’une horizontale et l’autre verticale. On indique la grandeur et son unité à côté de chaque axe. Un point du graphique représente un couple de valeurs mesurées ensemble. On le note $(x;y)$. Le premier nombre, $x$, est l’**abscisse** et se lit sur l’axe horizontal. Le second nombre, $y$, est l’**ordonnée** et se lit sur l’axe vertical. Sur un graphique où la longueur en centimètres figure sur l’axe horizontal et la force en newtons sur l’axe vertical, le point $(4;15)$ indique qu’à une longueur de $4\,\mathrm{cm}$ correspond une force de $15\,\mathrm N$. Les expressions « graphique de $y$ en fonction de $x$ » et « représentation de $y$ en fonction de $x$ » indiquent que $y$ figure sur l’axe vertical et $x$ sur l’axe horizontal.

L’**échelle** d’un axe précise la valeur correspondant à un carreau du quadrillage. Les deux échelles sont choisies indépendamment. Ainsi, une distance de deux carreaux représente $4\,\mathrm{cm}$ sur un axe où chaque carreau vaut $2\,\mathrm{cm}$, et $10\,\mathrm N$ sur un axe où chaque carreau vaut $5\,\mathrm N$. Si cinq carreaux identiques séparent $10\,\mathrm s$ de $30\,\mathrm s$ (secondes) sur un axe, chaque carreau vaut $\dfrac{30-10}{5}\,\mathrm s=4\,\mathrm s$. Trois carrés après le début de l’axe, la lecture est $10+3\cdot4=22\,\mathrm s$.

Deux points sont comparés en utilisant les valeurs lues à partir des échelles. L’angle qu’une droite fait sur le papier dépend des deux échelles choisies pour le dessin.
:::

:::esempio{#unita-pendenza titolo="De la grille aux valeurs physiques"}
La **pente** d’une droite sur un graphique est un rapport, c’est-à-dire le résultat d’une division, de deux différences. Le numérateur (au-dessus de la droite de fraction) est l’augmentation de la quantité sur l’axe vertical, et le dénominateur (au-dessous) est l’augmentation de la quantité sur l’axe horizontal. Une différence entre deux valeurs est écrite avec la lettre grecque $\Delta$, lire *delta*. $\Delta l$ est la différence entre deux longueurs et $\Delta F$ la différence entre deux forces.

Dans un graphique de force $F$ contre la longueur $l$, chaque carré représente $2\,\mathrm{cm}$ horizontalement et $5\,\mathrm N$ verticalement. Du point $P$ au point $Q$ sur la droite, le mouvement est deux carrés à droite et trois carrés à droite. Les échelles donnent
$$
\Delta l=2\cdot2\,\mathrm{cm}=4\,\mathrm{cm},\qquad \Delta F=3\cdot5\,\mathrm N=15\,\mathrm N.
$$
La pente est $\dfrac{\Delta F}{\Delta l}=\dfrac{15}{4}\,\mathrm{N/cm}=3.75\,\mathrm{N/cm}$. L’unité $\mathrm{N/cm}$ est lue *newtons par centimètre*.

Le rapport des carrés de grille, $\dfrac32$, ne décrit que l’inclinaison de la droite sur papier. Pour obtenir la pente, les carrés sont convertis en newtons et en centimètres à l’aide des échelles.

La valeur numérique d’une pente dépend des unités utilisées. Un mètre contient $100\,\mathrm{cm}$, donc la même droite a la pente $3.75\cdot100=375\,\mathrm{N/m}$ (newtons par mètre).
:::

::grafico{f="15*x/4" xmin=0 xmax=6 ymin=0 ymax=24 punti="0,0,pieno,P;4,15,pieno,Q" segmenti="0,0,4,0;4,0,4,15" nomi="l (cm),F (N)" titolo="Le rapport des différences de coordonnées est de 15 N divisé par 4 cm"}

:::esempio{titolo="Deux échelles verticales pour les mêmes lectures"}
Un **manomètre de force** est un instrument qui mesure les forces. Il lit $18\,\mathrm N$ à $1\,\mathrm s$ et $20\,\mathrm N$ à $5\,\mathrm s$. La **pente moyenne** entre les deux lectures est la différence des forces divisée par la différence des temps :
$$
\dfrac{20-18}{5-1}\,\mathrm{N/s}=\dfrac{2}{4}\,\mathrm{N/s}=0.50\,\mathrm{N/s}.
$$
Les deux mêmes points sont tirés de deux façons.

- Si l’axe vertical commence à $17\,\mathrm N$, le segment reliant les deux lectures remplit une grande partie du dessin et la montée est facile à remarquer.
- Si l’axe vertical commence à zéro, l’augmentation de $2\,\mathrm N$ est faible par rapport à la $20\,\mathrm N$ de l’axe et le segment semble presque horizontal.

La valeur à laquelle commence l’échelle change l’aspect de la figure. Dans les deux dessins, le changement de force reste $20-18=2\,\mathrm N$ et la pente moyenne reste $0.50\,\mathrm{N/s}$, car ils sont calculés à partir des valeurs lues sur les échelles.

Si les axes sont échangés, avec une force horizontale et une force verticale, la pente devient $\dfrac{5-1}{20-18}\,\mathrm{s/N}=\dfrac42\,\mathrm{s/N}=2\,\mathrm{s/N}$. Les deux pentes ont des significations différentes. Le premier donne l’augmentation moyenne de la force, en newtons, en une seconde. La seconde donne le nombre moyen de secondes pour une augmentation d’un nouveauton.
:::

::grafico{segmenti="1,18,5,20" punti="1,18,pieno,A;5,20,pieno,B" xmin=0 xmax=6 ymin=17 ymax=22 nomi="t (s),F (N)" titolo="La force augmente de 2 N entre 1 s et 5 s. L’échelle verticale commence à 17 N."}

## Proportionnalité directe

:::definizione{#diretta titolo="Rapport constant"}
Un robinet fournit $3$ litres d’eau par minute. Dans $1\,\mathrm{min}$, il remplit $3\,\mathrm L$, dans $2\,\mathrm{min}$, il remplit $6\,\mathrm L$ et dans $4\,\mathrm{min}$, il remplit $12\,\mathrm L$ ($\mathrm L$ est le symbole du litre, $\mathrm{min}$ pour la minute). La division de chaque volume par son temps donne toujours le même nombre :
$$
\frac31=\frac62=\frac{12}{4}=3.
$$
Deux quantités $x$ et $y$ sont en **proportionnalité directe** lorsque $y=kx$. Le nombre $k$ est une **constante**, c’est-à-dire qu’il reste le même pour toutes les paires, et il s’appelle le **coefficient de proportionnalité**. Pour $x\neq0$ ($x$ différent de zéro), le rapport $\dfrac yx$ est égal à $k$. Dans l’exemple, le volume $V$ et le temps $t$ satisfont $V=3t$, avec $k=3\,\mathrm{L/min}$ (litres par minute). Une formule qui décrit un phénomène, comme $V=3t$, est aussi appelée **droit** ou **modèle**.

- Les unités de $k$ sont les unités de $y$ divisées par celles de $x$.
- L’**ensemble de définition** est l’ensemble des valeurs de $x$ pour lesquelles la formule est utilisée. Lorsque zéro appartient au domaine, la formule donne $y=k\cdot0=0$ à $x=0$. Le graphique est alors une droite à travers l’origine, c’est-à-dire à travers le point $(0;0)$.
- Multiplier $x$ par un nombre multiplie également $y$ par ce nombre. Le **débit** est le volume de liquide livré dans chaque unité de temps. Lorsque l’eau est recueillie à un débit constant, le double du temps écoulé depuis le début de la collecte donne le double du volume recueilli. Dans la figure, c’est l’étape de $A=(1;3)$ à $B=(2;6)$.
:::

::grafico{f="3*x" xmin=0 xmax=4 ymin=0 ymax=12 nomi="t (min),V (L)" punti="1,3,pieno,A;2,6,pieno,B" titolo="A un débit de 3 L/min, doubler le temps double le volume collecté"}

:::esempio{#diretta-inversa titolo="Du volume à la durée"}
Le volume collecté suit la loi $V=3t$, avec $V$ en litres et $t$ en minutes. Le temps nécessaire pour collecter $7.5\,\mathrm L$ est nécessaire. Les **côtés** d’une égalité est les deux expressions à gauche et à droite du signe égal. Dans la loi, le temps est multiplié par $3$, donc on le trouve en divisant les deux côtés par $3$ :
$$
\begin{aligned}
7.5&=3t\\[6pt]
t&=\frac{7.5}{3}=2.5\,\mathrm{min}.
\end{aligned}
$$
Sur le graphique, la lecture commence à $7.5$ sur l’axe vertical, passe par la droite et se termine à la coordonnée horizontale de ce point. Substituer $2.5$ à la loi récupère le volume demandé, parce que $3\cdot2.5=7.5\,\mathrm L$.
:::

:::esempio{titolo="Le changement d’unités préserve la loi physique"}
Une pompe délivre $1.2\,\mathrm L$ tous les $30\,\mathrm s$. Le volume livré est directement proportionnel au temps, et le coefficient de proportionnalité est le débit de la pompe.

- En litres et en secondes, le coefficient est $\dfrac{1.2}{30}\,\mathrm{L/s}=0.04\,\mathrm{L/s}$ (litres par seconde).
- En millilitres et minutes, le coefficient est $2400\,\mathrm{mL/min}$. Un litre contient $1000\,\mathrm{mL}$ (millitres), donc $1.2\,\mathrm L=1200\,\mathrm{mL}$. Une minute se compose de deux intervalles de $30\,\mathrm s$, donc en une minute la pompe délivre $2\cdot1200=2400\,\mathrm{mL}$.

Les deux coefficients décrivent la même pompe, comme le montre le volume livré en $90\,\mathrm s$.

- Le premier coefficient donne $0.04\cdot90=3.6\,\mathrm L$.
- Avec le second coefficient, le temps est écrit en minutes, $90\,\mathrm s=1.5\,\mathrm{min}$, et le résultat est $2400\cdot1.5=3600\,\mathrm{mL}$.

Comme $3600\,\mathrm{mL}=3.6\,\mathrm L$, les deux résultats indiquent le même volume. Le coefficient en litres par seconde est multiplié par un temps en secondes. Combiné à un temps en minutes, il laisserait dans les unités un rapport de minutes à secondes encore à convertir.

Si le récipient contient déjà $2\,\mathrm L$ avant le démarrage de la pompe, le volume ajouté par la pompe est toujours directement proportionnel au temps et équivaut à $0.04\,t$. Le volume total est $2+0.04\,t$ et à $t=0$ il est égal à $2\,\mathrm L$, donc il n’est pas directement proportionnel au temps. Dans une expérience, la question précise lequel des deux volumes est mesuré.
:::

## Proportionnalité inverse

:::definizione{#inversa titolo="Produit constant"}
Une couche d’épaisseur uniforme, c’est-à-dire la même épaisseur à chaque point, est faite de $12\,\mathrm{cm}^3$ (centimètres cubes) d’un matériau. Le volume de la couche est la surface $A$ de sa base multipliée par l’épaisseur $h$, donc $A\cdot h=12\,\mathrm{cm}^3$.

- Avec une surface de $2\,\mathrm{cm}^2$ (centimètres carrés), l’épaisseur est de $\dfrac{12}{2}=6\,\mathrm{cm}$.
- Avec une surface de $4\,\mathrm{cm}^2$, l’épaisseur est de $\dfrac{12}{4}=3\,\mathrm{cm}$.

La surface a doublé et l’épaisseur a diminué de moitié, tandis que le produit est resté $2\cdot6=4\cdot3=12$.

Deux quantités positives $x$ et $y$ sont en **proportionnalité inverse** lorsque leur produit est constant, c’est-à-dire $xy=c$ avec $c>0$ ($c$ supérieur à zéro). La division des deux côtés par $x$ donne la règle explicite, c’est-à-dire que $y$ seul sur la gauche, $y=\dfrac{c}{x}$, avec $x>0$. La valeur $x=0$ est exclue parce que la division par zéro n’est pas définie. Doubler la première quantité réduit de moitié la seconde, car le produit reste égal à $c$. Sur le graphique, la courbe descend à mesure que $x$ augmente. Le rapport $\dfrac yx$ change d’un point à l’autre. Dans l’exemple, il s’agit de $\dfrac62=3$ au premier point et $\dfrac34=0.75$ au second.
:::

::grafico{f="12/x" xmin=1 xmax=7 ymin=0 ymax=13 nomi="A (cm²),h (cm)" punti="2,6,pieno,A;4,3,pieno,B" titolo="La zone de doublement réduit de moitié l’épaisseur. Le volume est de 12 cm³ aux deux points"}

:::attenzione{#calo-non-inverso titolo="Une diminution ne suffit pas à prouver la proportionnalité inverse"}
Une quantité qui diminue alors que les autres augmentations ne sont pas, pour cette seule raison, inversement proportionnelles à elle. Pour la loi $y=12-2x$, trois paires et leurs produits sont calculés.

- Pour $x=2$, $y=12-2\cdot2=8$ et le produit est $2\cdot8=16$.
- Pour $x=4$, $y=12-2\cdot4=4$ et le produit est $4\cdot4=16$.
- Pour $x=3$, $y=12-2\cdot3=6$ et le produit est $3\cdot6=18$.

Les trois produits ne sont pas égaux, de sorte que la loi $y=12-2x$ n’est pas une proportionnalité inverse. Aux deux points $x=2$ et $x=4$, il donne les mêmes valeurs que la loi inverse $y=\dfrac{16}{x}$. Deux observations sont donc d’accord avec plus d’un modèle. Pour distinguer une diminution en pente constante de la proportionnalité inverse, les valeurs sont comparées à d’autres points, ou le point de départ est le droit physique qui régit le processus.
:::

:::esempio{titolo="Trouver le pourcentage de variation par rapport au facteur réciproque"}
Un **Pourcentage** est une fraction avec le dénominateur $100$. Par exemple $25\%=\dfrac{25}{100}=0.25$.

Un voyage de $120\,\mathrm{km}$ (kilomètres) est effectué à vitesse constante. La vitesse $v$, en kilomètres par heure ($\mathrm{km/h}$), multipliée par le temps $t$, en heures ($\mathrm h$), donne la distance. La distance est fixe, donc $vt=120\,\mathrm{km}$ et les deux quantités sont inversement proportionnelles.

- À une vitesse de $60\,\mathrm{km/h}$ le temps est $\dfrac{120}{60}\,\mathrm h=2\,\mathrm h$.
- Augmenter la vitesse de $25\%$ donne $60+0.25\cdot60=75\,\mathrm{km/h}$. Le nouveau temps est $\dfrac{120}{75}\,\mathrm h=1.6\,\mathrm h$.

Comme $\dfrac{1.6}{2}=0.80$, le nouveau temps est $80\%$ de l’heure précédente, donc le temps diminue de $20\%$.

La **réciproque** d’une fraction est obtenu par échange de numérateur et de dénominateur. La vitesse a été multipliée par $\dfrac{75}{60}=\dfrac54$. Le produit $vt$ reste le même, donc le temps a été multiplié par le $\dfrac45=0.80$ réciproque. Le rapport des deux vitesses donne donc le rapport des temps directement.

Une diminution de $25\%$ donnerait un temps de $2-0.25\cdot2=1.5\,\mathrm h$. À $75\,\mathrm{km/h}$, en $1.5\,\mathrm h$, la distance parcourue est inférieure à $75\cdot1.5=112.5\,\mathrm{km}$, soit moins que la $120\,\mathrm{km}$ du trajet. Les pourcentages des deux changements ne sont d’accord que lorsque les valeurs initiales et finales sont d’accord, et dans ce cas, les deux sont $0\%$.

Sur un voyage avec une demi-heure fixe d’arrêt, la vitesse multipliée par le temps de voyage donne encore la distance. Le temps total comprend également l’arrêt et égale $\dfrac{120}{v}+0.5$, c’est-à-dire la somme d’un terme inversement proportionnel à la vitesse et à une constante. À $60\,\mathrm{km/h}$ le temps total est $2.5\,\mathrm h$ et à $75\,\mathrm{km/h}$ il est $2.1\,\mathrm h$. Dans la figure, la courbe du temps total se situe $0.5\,\mathrm h$ au-dessus de la courbe du temps de déplacement.
:::

::grafico{f="120/x;120/x+0.5" xmin=35 xmax=93 ymin=0 ymax=4 punti="60,2,pieno;75,1.6,pieno;60,2.5,pieno;75,2.1,pieno" legenda="\text{Durée de conduite};\text{avec arrêt}" nomi="v (km/h),t (h)" titolo="À 75 km/h, le trajet dure 1,6 h de conduite. Un arrêt fixe ajoute 0,5 h."}

:::esempio{titolo="Concevoir une mesure pour séparer deux modèles"}
L’**incertitude** d’une mesure indique en fonction de la différence entre la valeur réelle et la valeur de lecture. La notation $5.5\pm0.4$ (le symbole $\pm$ est en lecture *Plus ou moins*) indique l’intervalle des valeurs entre $5.5-0.4=5.1$ et $5.5+0.4=5.9$.

Les lois $y=12-2x$ et $y=\dfrac{16}{x}$ coïncident avec $x=2$, où les deux sont égales à $8$, et à $x=4$, où les deux sont égales à $4$. Une lecture plus précise répétée à l’un ou l’autre de ces points donnerait toujours la même valeur que celle prévue par les deux modèles. Pour les distinguer, le point $x=3$ est choisi, où la première loi prédit $12-2\cdot3=6$ et la seconde prévoit $\dfrac{16}{3}\simeq5.33$ (le symbole $\simeq$ est lu *approximativement égal à*).

Soit la nouvelle lecture à $x=3$ être $5.5\pm0.4$. Son intervalle s’étend de $5.1$ à $5.9$, donc il contient la valeur $5.33$ prédite par la loi inverse et ne contient pas la valeur $6$ prédite par la loi $y=12-2x$.

Avec l’incertitude $0.6$, l’intervalle s’exécute de $5.5-0.6=4.9$ à $5.5+0.6=6.1$ et contient les deux valeurs prévues. La distinction entre les deux lois nécessite donc une coordination horizontale où les prévisions diffèrent et une mesure suffisamment précise. L’accord a révélé que la coordination horizontale $x=3$. Elle ne prouve pas à elle seule que la loi inverse est valable pour toutes les coordonnées horizontales.
:::

## Relations affines

:::definizione{#affine titolo="Pente et valeur initiale"}
Un contenant contient déjà $4\,\mathrm L$ d’eau et reçoit $2\,\mathrm L$ chaque minute. Après $t$ minutes, le volume est $V=2t+4$. À $t=0$, il est $4\,\mathrm L$, après une minute $6\,\mathrm L$, après deux minutes $8\,\mathrm L$.

Une **relation affine** est une loi de la forme $y=mx+q$, avec la constante $m$ et $q$. Son graphique est une droite.

- Le coefficient $m$ est la **pente**, également appelé **gradient**. Il mesure le changement de $y$ lorsque $x$ augmente d’une unité. Dans l’exemple $m=2\,\mathrm{L/min}$.
- Le nombre $q$ est le **Intercepter**, c’est-à-dire la valeur du modèle à $x=0$. Sur le graphique, c’est la coordonnée verticale du point où la droite rencontre l’axe vertical. Si zéro est observable, l’intersection représente la lecture initiale. Dans l’exemple $q=4\,\mathrm L$.

Avec $q=0$ la loi est la proportionnalité directe $y=mx$. Si $q$ diffère de zéro, le rapport $\dfrac yx$ dépend de $x$. Dans l’exemple, c’est $\dfrac61=6$ après une minute et $\dfrac82=4$ après deux minutes. Deux points avec des coordonnées horizontales différentes suffisent pour trouver $m$ et $q$ dans le modèle affine.

Si $y$ diminue à mesure que $x$ augmente, la pente est négative. La loi $y=12-2x$ a $m=-2$ et $q=12$. Sa droite rejoint l’axe horizontal au point où $y=0$. De $0=12-2x$ il s’ensuit que $2x=12$ et donc $x=6$. Une droite horizontale, telle que $y=6$, a une pente nulle.
:::

::::teorema{#due-punti titolo="Déterminer la pente et l’ordonnée à l’origine"}
Une droite $y=mx+q$ passe par les points $(x_1;y_1)$ et $(x_2;y_2)$, avec $x_1\neq x_2$. Les petits nombres ci-dessous, appelés sous-scripts, indiquent le premier point de la seconde. Alors
$$
m=\frac{y_2-y_1}{x_2-x_1},\qquad q=y_1-mx_1.
$$
La pente est la différence des coordonnées verticales divisées par la différence des coordonnées horizontales, prises dans le même ordre.

Pour les points $(0;4)$ et $(3;10)$, le résultat est
$$
m=\frac{10-4}{3-0}=\frac63=2,\qquad q=4-2\cdot0=4,
$$
Donc la droite est $y=2x+4$. Pour les points $(0;0)$ et $(3;6)$, le résultat est $m=\dfrac{6-0}{3-0}=2$ et $q=0$, donc la droite est $y=2x$. Dans la figure, les deux droites représentent les volumes de deux conteneurs qui reçoivent tous deux $2\,\mathrm{L/min}$. Le conteneur A commence vide et le conteneur B commence par $4\,\mathrm L$.

:::dimostrazione
Les deux points appartiennent à la droite, de sorte que leurs coordonnées satisfont à la loi :
$$
y_1=mx_1+q,\qquad y_2=mx_2+q.
$$
La première égalité est soustraite de la seconde, côte à côte. L’ordonnée à l’origine s’annule parce que $q-q=0$, en partant
$$
y_2-y_1=mx_2-mx_1=m(x_2-x_1).
$$
Dans la dernière étape, le facteur commun $m$ a été supprimé. La différence des coordonnées horizontales $x_2-x_1$ est non nulle, de sorte que les deux membres sont divisés par $x_2-x_1$ et la formule pour $m$ suit. La soustraction de $mx_1$ des deux côtés de la première égalité donne $q=y_1-mx_1$.
:::
::::

::grafico{f="2*x;2*x+4" xmin=0 xmax=4 ymin=0 ymax=13 nomi="t (min),V (L)" legenda="\text{réservoir A};\text{réservoir B}" punti="0,0,pieno;0,4,pieno;3,6,pieno;3,10,pieno" titolo="Les conteneurs commencent par des volumes différents et se remplissent au même rythme"}

:::esempio{#confronti-modelli titolo="Point d’intersection des droites"}
Dans une autre épreuve, deux conteneurs contiennent des volumes $V_A=2t+4$ et $V_B=4t$, avec des volumes en litres et du temps en minutes.

Au départ A a un départ en avance de quatre litres. Chaque minute B collecte $4-2=2$ litres de plus que A, de sorte que le démarrage de la tête est utilisé après $\dfrac42=2\,\mathrm{min}$. Le même résultat découle de l’exigence d’égalité des deux volumes :
$$
\begin{aligned}
2t+4&=4t\\[6pt]
4&=4t-2t=2t\\[6pt]
t&=2\,\mathrm{min}.
\end{aligned}
$$
À cet instant, les deux conteneurs détiennent $8\,\mathrm L$. L’**intersection** de deux droites est le point qui appartient à la fois, et l’égalité $2t+4=4t$ exprime sa condition. Sur le graphique, c’est le point $P=(2;8)$. La différence entre les pentes, $4-2$, apparaît dans le calcul parce que les deux volumes changent avec le temps.
:::

::grafico{f="2*x+4;4*x" xmin=0 xmax=4 ymin=0 ymax=16 punti="2,8,pieno,P" nomi="t (min),V (L)" legenda="A;B" titolo="Les droites se rencontrent lorsque les volumes sont en accord en même temps"}

:::esempio{titolo="Quand une droite atteint la limite de capacité"}
La **capacité** d’un récipient est le volume maximal qu’il peut contenir. Un récipient contient $4\,\mathrm L$ et reçoit $3\,\mathrm{L/min}$. Sa capacité est de $16\,\mathrm L$ et, une fois plein, le liquide entrant déborde, c’est-à-dire qu’il déborde sur la jante. Avant cette date, le volume $V$ en litres suit $V=4+3t$, avec $t$ en minutes. Le récipient est plein lorsque
$$
\begin{aligned}
4+3t&=16\\[6pt]
3t&=16-4=12\\[6pt]
t&=\frac{12}{3}=4\,\mathrm{min}.
\end{aligned}
$$
À partir de la quatrième minute, le volume du récipient reste $16\,\mathrm L$. Après $6\,\mathrm{min}$, la pompe a fourni $3\cdot6=18\,\mathrm L$. Seuls les $16-4=12\,\mathrm L$ ont été ajoutés aux quatre premiers dans le récipient. Le $18-12=6\,\mathrm L$ restant a débordé.

Le graphique du volume dans le récipient est constitué de deux segments, qui décrivent le même récipient dans des conditions différentes.

- De $0$ à $4\,\mathrm{min}$ le segment augmente de $(0;4)$ à $(4;16)$, avec la pente $3\,\mathrm{L/min}$.
- De $4$ à $6\,\mathrm{min}$ le segment est horizontal, avec la pente zéro.

Le point $(4;16)$ appartient aux deux segments. La pente est lue séparément avant et après l’atteinte de la capacité. Le volume fourni par la pompe, $3t$, continue d’augmenter à la vitesse donnée même après que le niveau du récipient cesse de monter.
:::

::grafico{segmenti="0,4,4,16;4,16,6,16" punti="0,4,pieno;4,16,pieno;6,16,pieno" xmin=0 xmax=6.4 ymin=0 ymax=21 nomi="t (min),V (L)" titolo="Après 4 min, le volume dans le récipient atteint sa capacité. Les deux segments ont des pentes différentes."}

## Lecture d’un tableau

:::osservazione{#tabelle titolo="Choisir un modèle compatible avec les données"}
Un tableau de mesures énumère les paires $(x;y)$. Le contrôle à effectuer dépend du modèle.

- **Modèle direct.** Le rapport $\dfrac yx$ est calculé pour les paires avec $x$ non nul. Le modèle est vérifié si le rapport est toujours le même. Pour $(1;7)$, $(2;14)$, $(3;21)$, les ratios sont tous égaux à $7$, donc $y=7x$.
- **Modèle inverse.** Le produit $xy$ est calculé. Le modèle est vérifié si le produit est toujours le même. Pour $(2;12)$, $(3;8)$, $(6;4)$ les produits sont tous égaux à $24$, donc $y=\dfrac{24}{x}$.
- **Modèle d’Afine.** La différence des coordonnées verticales est divisée par la différence des coordonnées horizontales. Le modèle est vérifié si ces ratios sont tous égaux. Pour $(1;3)$, $(2;5)$, $(5;11)$, les résultats sont $\dfrac{5-3}{2-1}=2$ et $\dfrac{11-5}{5-2}=2$, de sorte que les points se trouvent sur une droite de pente $2$.

Les coordonnées horizontales sont **également espacées** lorsque la différence entre l’une d’elles et l’autre est toujours la même, comme dans $1$, $2$, $3$. Dans ce cas, les différences égales entre les coordonnées verticales successives suffisent pour le modèle d’affine.

Les mesures expérimentales ont une incertitude. Pour cette raison, les ratios qui ne correspondent pas exactement peuvent représenter la même loi. La **Différence** est la différence entre une valeur mesurée et la valeur donnée par la loi. La loi est d’accord avec les données si les écarts sont plus faibles que les incertitudes des mesures.
:::

:::esempio{#residui titolo="Un écart au modèle"}
Le **résiduel** d’une mesure est la valeur mesurée moins la valeur prévue par le modèle.

Le volume prédit par $V=2t+1$ à $t=4\,\mathrm{min}$ est $2\cdot4+1=9\,\mathrm L$. Une lecture de $8.8\,\mathrm L$ a un $8.8-9=-0.2\,\mathrm L$ résiduel. Le résidu est négatif parce que la lecture est inférieure à la prédiction.

Avec l’incertitude $0.3\,\mathrm L$ la lecture est $8.8\pm0.3\,\mathrm L$ et son intervalle s’étend de $8.5$ à $9.1\,\mathrm L$. La valeur prévue, $9\,\mathrm L$, se trouve à l’intérieur de l’intervalle, donc la mesure est en accord avec le modèle.

Vérifier un seul point teste cette observation seule. La comparaison des résidus de tous les points du graphique montre si les écarts suivent un schéma.
:::

:::osservazione{#dominio titolo="Prévoir une valeur par interpolation ou extrapolation"}
Les coordonnées horizontales des mesures passent d’une valeur la plus petite à une valeur la plus grande.

- Un **interpolation** est une prédiction du modèle pour une coordination horizontale entre les points observés.
- Un **extrapolation** est une prédiction pour une coordonnée horizontale en dehors de cet intervalle. Elle n’est fiable que si le processus suit la même loi en dehors des mesures.

Par exemple, un modèle de remplissage continu décrit le volume aussi longtemps que le conteneur a de l’espace. Avec $V=4+3t$ et la capacité $16\,\mathrm L$, la droite atteint la limite à $t=4\,\mathrm{min}$, donc le modèle est utilisé pour $t$ entre $0$ et $4\,\mathrm{min}$.
:::

:::esempio{titolo="Un tableau distingue la pente du rapport"}
Une force $F$ est mesurée à plusieurs positions $x$ et les nombres dans le tableau sont traités comme exacts. La troisième colonne indique le rapport force/position.

| x (cm) | F (N) | F/x (N/cm) |
| ---: | ---: | ---: |
| 1 | 7 | 7 |
| 2 | 11 | 5.50 |
| 4 | 19 | 4.75 |
| 5 | 23 | 4.60 |

Les positions sont inégalement espacées, car de $2$ à $4\,\mathrm{cm}$ l’étape est deux fois plus grande. La pente est donc contrôlée en divisant chaque augmentation de force par l’augmentation correspondante de la position.

- Du premier au deuxième point : $\dfrac{11-7}{2-1}=\dfrac41=4\,\mathrm{N/cm}$.
- Du deuxième au troisième point : $\dfrac{19-11}{4-2}=\dfrac82=4\,\mathrm{N/cm}$.
- Du troisième au quatrième point : $\dfrac{23-19}{5-4}=\dfrac41=4\,\mathrm{N/cm}$.

Les trois rapports d’accroissement sont $4\,\mathrm{N/cm}$, donc les points sont **collinéaire**, c’est-à-dire qu’ils appartiennent à une droite de pente $m=4\,\mathrm{N/cm}$. Une relation dont le graphique est une droite est appelée **linéaire**. Les valeurs de la troisième colonne diffèrent les unes des autres, de sorte que la relation n’est pas une proportionnalité directe.

La première ligne donne l’ordonnée à l’origine $q=7-4\cdot1=3\,\mathrm N$. Le modèle est $F=4x+3$. À $3\,\mathrm{cm}$, entre deux coordonnées horizontales observées, le modèle prédit $4\cdot3+3=15\,\mathrm N$, et cette prédiction est une interpolation. Prévoir $4\cdot7+3=31\,\mathrm N$ à $7\,\mathrm{cm}$ serait une extrapolation et exigerait de vérifier que la relation reste linéaire au-delà des observations.
:::

::grafico{f="4*x+3" punti="1,7,pieno;2,11,pieno;3,15,vuoto;4,19,pieno;5,23,pieno" xmin=0 xmax=6 ymin=0 ymax=27 nomi="x (cm),F (N)" titolo="Quatre points sont mesurés. Le point ouvert à 3 cm est la valeur interpolée de 15 N."}

:::esempio{titolo="Le schéma des résidus suggère quel paramètre examiner"}
Pour le modèle $V=3t+2$, avec un volume en litres et un temps en minutes, les valeurs de $6$, $14$ et $22\,\mathrm L$ sont prises aux $t=1$, $3$ et $5\,\mathrm{min}$.

- À $t=1$, la prédiction est $3\cdot1+2=5\,\mathrm L$ et la valeur résiduelle est $6-5=1\,\mathrm L$.
- À $t=3$, la prédiction est $3\cdot3+2=11\,\mathrm L$ et la valeur résiduelle est $14-11=3\,\mathrm L$.
- À $t=5$, la prédiction est $3\cdot5+2=17\,\mathrm L$ et la valeur résiduelle est $22-17=5\,\mathrm L$.

Les résidus $1$, $3$ et $5\,\mathrm L$ croissent avec le temps. L’ajout ou la soustraction d’une quantité fixe à chaque prévision modifierait les trois résidus de la même quantité et laisserait donc inchangée la différence de $2\,\mathrm L$ entre un résidu et l’autre. Les relevés augmentent de $14-6=8$ litres toutes les deux minutes, c’est-à-dire de $\dfrac82=4\,\mathrm{L/min}$, alors que le modèle a la pente $3\,\mathrm{L/min}$.

Si l’on suppose encore un modèle d’affine, l’ordonnée à l’origine est maintenue à deux litres et la pente passe de trois à quatre. Le modèle $V=4t+2$ donne $6$, $14$ et $22\,\mathrm L$ et reproduit les trois lectures.

Cela diffère du cas des résidus identiques, dans lequel l’ordonnée à l’origine est examinée. Les résidus identiques pourraient résulter d’un **Tarie**, c’est-à-dire d’un montant fixe inclus dans chaque lecture, comme le poids du contenant vide sur un solde. Avec les mesures réelles, la taille des résidus est comparée à la précision des relevés avant que le modèle ne soit modifié.
:::

## Proportionnalité au carré d’une grandeur<span id="relations-de-proportionnalité-au-carré-dune-grandeur"></span>

:::osservazione{#quadratica titolo="Facteurs d’échelle"}
La surface d’un carré de côté $x$ est $x^2$, c’est-à-dire $x\cdot x$. Avec les côtés de $1$, $2$, $3$ et $4\,\mathrm{cm}$, la zone est $1$, $4$, $9$ et $16\,\mathrm{cm^2}$. Lorsque le côté double de $2$ à $4\,\mathrm{cm}$, la zone va de $4$ à $16\,\mathrm{cm^2}$ et est donc multipliée par quatre. Le nombre par lequel une quantité est multipliée est appelé un **facteur d’échelle**.

- Pour $y=cx^2$ avec $c>0$, doubler une valeur $x>0$ multiplie $y$ par quatre, parce que $c(2x)^2=4cx^2$. Ce cas est identifié par le rapport $\dfrac{y}{x^2}$, qui est constant et qui vaut $c$. Le graphique de $y=cx^2$ est une courbe appelée **Parabole**.
- Pour $y=\dfrac{c}{x^2}$, une loi appelée **inversement carré**, le même doublement divise $y$ par quatre, parce que $\dfrac{c}{(2x)^2}=\dfrac14\cdot\dfrac{c}{x^2}$. Ce cas est identifié par le produit $yx^2$, qui est constant et qui vaut $c$.

La surface d’un carré est un exemple du premier cas, avec $c=1$. Si le côté augmente de $x$ à $x+1$, l’augmentation de la surface est
$$
(x+1)^2-x^2=(x+1)(x+1)-x^2=x^2+2x+1-x^2=2x+1.
$$
L’augmentation dépend de $x$. Dans une relation affine, par contre, des augmentations horizontales égales donnent toujours la même augmentation verticale.
:::

::grafico{f="x^2" xmin=0 xmax=4 ymin=0 ymax=16 nomi="l (cm),A (cm²)" punti="1,1,pieno;2,4,pieno;3,9,pieno" titolo="Des augmentations égales de la longueur du côté donnent des augmentations différentes de la superficie"}

:::esempio{titolo="Lire une loi en transformant la coordination horizontale"}
Pour la loi $y=2x^2$ une nouvelle quantité $u=x^2$ est définie et $y$ est tracée contre $u$.

La loi devient $y=2u$, qui est une proportionnalité directe. Le nouveau graphique est une droite à travers l’origine et sa pente est le coefficient $2$ de la loi.

Les unités de l’axe horizontal changent. Si $x$ est en centimètres, $u$ est en centimètres carrés. Le graphique transformé sert à vérifier le modèle, à condition que la quantité $u=x^2$ et son unité soient écrites sur les nouveaux axes. Pour une loi $y=\dfrac{c}{x^2}$ la quantité à utiliser sur l’axe horizontal est $u=\dfrac{1}{x^2}$, parce que $y=cu$.
:::

:::esempio{titolo="La même longueur du côté contrôle la zone et le périmètre différemment"}
Une carrelage carrée a côté $\ell$. Son périmètre est $4\ell$ et sa zone est $\ell^2$.

- Avec $\ell=4\,\mathrm{cm}$, le périmètre est $4\cdot4=16\,\mathrm{cm}$ et la zone est $4^2=16\,\mathrm{cm^2}$.
- Si le côté est triplé, $\ell=12\,\mathrm{cm}$. Le périmètre devient $4\cdot12=48\,\mathrm{cm}$ et la zone devient $12^2=144\,\mathrm{cm^2}$.

Le périmètre a été multiplié par $3$ et la zone par $\dfrac{144}{16}=9$, c’est-à-dire par $3^2$. Le coefficient quatre dans la règle du périmètre compte les côtés. L’exposant deux (le petit nombre relevé) dans la règle de zone indique que deux longueurs sont multipliées, chacune triple.

Le rapport zone/ périmètre a l’unité $\dfrac{\mathrm{cm^2}}{\mathrm{cm}}=\mathrm{cm}$, donc c’est une longueur. Il est $\dfrac{16}{16}=1\,\mathrm{cm}$ pour le petit carré et $\dfrac{144}{48}=3\,\mathrm{cm}$ pour le grand.

Une tuile avec deux fois la surface de la petite, c’est-à-dire $32\,\mathrm{cm^2}$, est maintenant nécessaire. Son côté doit satisfaire $\ell^2=32\,\mathrm{cm^2}$. La racine carrée de $32$, écrite $\sqrt{32}$, est le nombre positif dont le carré est $32$. Comme $32=16\cdot2$, le résultat est
$$
\ell=\sqrt{32}=\sqrt{16}\cdot\sqrt2=4\sqrt2\,\mathrm{cm}\simeq5.66\,\mathrm{cm}.
$$
Sur le graphique de surface, il s’agit de la coordonnée horizontale du point où la courbe rencontre la droite horizontale à $32\,\mathrm{cm^2}$. Un côté de huit centimètres donnerait plutôt une surface de $64\,\mathrm{cm^2}$, soit quatre fois $16\,\mathrm{cm^2}$. Le rapport des surfaces est le carré du rapport des côtés. Pour passer du rapport des zones au rapport des côtés, la racine carrée positive est prise.
:::

::grafico{f="x^2;32" punti="4,16,pieno;5.65685425,32,pieno" segmenti="5.65685425,0,5.65685425,32" xmin=0 xmax=8 ymin=0 ymax=65 nomi="l (cm),A (cm²)" titolo="Pour faire passer l’aire de 16 cm² à 32 cm², il faut un côté d’environ 5.66 cm."}

:::esempio{titolo="Pentes sur des intervalles de même largeur"}
Dans le modèle carré $A=\ell^2$, deux augmentations de côté sont comparées, chacune d’un centimètre.

- Le fait de passer de $1$ à $2\,\mathrm{cm}$ augmente la surface de $4-1=3\,\mathrm{cm^2}$.
- Le fait de passer de $3$ à $4\,\mathrm{cm}$ augmente la surface de $16-9=7\,\mathrm{cm^2}$.

Le fait d’allonger le côté d’un carré par $1\,\mathrm{cm}$ ajoute deux bandes aussi longues que le côté et $1\,\mathrm{cm}$ larges, plus un petit carré de côté $1\,\mathrm{cm}$ dans le coin. La deuxième augmentation est plus importante parce que les deux bandes sont plus longues. Les pentes moyennes ont des unités de $\mathrm{cm^2/cm}$ et des valeurs numériques de trois et sept.

Une relation affine donnerait des pentes égales pour les deux changements. Dans le graphique de la zone en fonction de $u=\ell^2$, les coordonnées horizontales des côtés $1$, $2$, $3$ et $4\,\mathrm{cm}$ deviennent $1$, $4$, $9$ et $16\,\mathrm{cm^2}$. Maintenant, les changements horizontaux sont $4-1=3$ et $16-9=7$, de sorte que les pentes sont $\dfrac33=1$ et $\dfrac77=1$. La loi est devenue linéaire parce que $\ell^2$ a remplacé $\ell$ sur l’axe horizontal.
:::
