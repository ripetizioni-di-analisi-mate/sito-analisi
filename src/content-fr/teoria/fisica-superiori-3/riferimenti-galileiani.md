---
titolo: "Référentiels et relativité galiléenne"
sommario: "Calculer des positions, des vitesses et des accélérations relatives. Résoudre des problèmes de poursuite et de navigation dans un courant, puis établir le bilan des forces dans un wagon en accélération."
---

## Position relative

:::definizione{#posizioni-relative titolo="Deux observateurs d’un même mouvement"}
Un **référentiel** comprend un point choisi comme origine, un ou plusieurs axes orientés (droites sur lesquelles on fixe un sens positif et une unité de mesure) et une horloge qui indique l’instant de chaque événement. La **coordonnée** d’un point est sa position lue sur l’axe. Elle est positive du côté du sens positif et négative de l’autre côté. On appelle observateur toute personne qui utilise un référentiel donné pour décrire un mouvement.

Le même mouvement peut être décrit à partir de deux référentiels différents. On choisit la gare comme référentiel $S$ et le train comme référentiel $S'$. Le signe $'$, qui se lit « prime », repère les grandeurs mesurées dans le train. Dans le wagon, on mesure la position d’un point $P$ à partir de la porte, choisie comme origine $O'$. Depuis la gare, on détermine la position du même point à partir d’un repère fixe $O$. Un passager assis à deux mètres de $O'$ garde une coordonnée constante dans $S'$. Quand le train avance, la coordonnée du passager dans $S$ augmente en même temps que celle de la porte.

On choisit les axes parallèles et orientés de la même façon (axes *de même sens*). Les noms suivants sont utilisés :
- $X(t)$ est la coordonnée de $O'$ dans $S$ au moment $t$ ;
- $x'(t)$ est la coordonnée de $P$ dans $S'$ ;
- $x$ est la coordonnée de $P$ dans $S$.

Pour obtenir de $O$ à $P$, on peut passer de $O$ à $O'$, puis de $O'$ à $P$. Par conséquent, si les deux mesures se réfèrent au même instant, les longueurs des deux segments s’additionnent avec leurs signaux :
$$
x=X(t)+x', \qquad x'=x-X(t).
$$
La deuxième équation suit de la première en soustrayant $X(t)$ des deux côtés. Pour $X=15\,\mathrm m$ et $x'=2\,\mathrm m$, le résultat est $x=15+2=17\,\mathrm m$. Un point avec $x'=-2\,\mathrm m$ se trouve à deux mètres derrière la porte, à la coordonnée $x=15-2=13\,\mathrm m$. Le signe de $x'$ montre donc sur quel côté de l’origine mobile se trouve le point.

Dans le graphique de position-temps, les deux droites sont la porte et le passager. Au même instant $t=3\,\mathrm s$ la porte est à $15\,\mathrm m$ et le passager à $17\,\mathrm m$, donc le segment vertical entre les deux droites mesure $x'=2\,\mathrm m$.
:::

::grafico{f="5*x;5*x+2" xmin=0 xmax=4 ymin=0 ymax=23 nomi="t (s),x (m)" punti="3,15,pieno;3,17,pieno" segmenti="3,15,3,17" etichette="2.78,14.25,O′;3.11,18.15,P" legenda="\text{origine mobile};\text{passager}" titolo="L’écart vertical en même temps donne la coordination du passager dans le transport"}

:::esempio{#origine-e-orologio titolo="Origines séparées à l’instant initial"}
L’**équation de position** d’un corps est la formule qui donne sa coordination en fonction du temps. Si l’origine mobile voyage le long de $x$ à vitesse constante $u$, son équation de position est
$$
X(t)=X_0+ut,
$$
où $X_0$ est la position de $O'$ à l’instant choisi comme zéro ($X_0$ est la **Intercepter** de la droite sur le graphique position-temps, c’est-à-dire sa valeur à $t=0$). En physique classique, la physique de Galileo et de Newton, les horloges des deux référentiels courent au même rythme ; s’ils commencent au même instant, ils montrent le même temps, $t'=t$. Le long des axes sur lesquels l’origine mobile ne se déplace pas, les coordonnées des deux référentiels conviennent si les deux origines ont la même valeur initiale sur ces axes.

Si les deux horloges montrent d’abord des lectures différentes, avec une différence $\tau$ (une lettre grecque lisait « tau »), alors $t'=t+\tau$. La durée $\Delta t$ d’un intervalle est la même pour les deux horloges, car la différence $\tau$ annule lorsque deux lectures sont soustraites. Une équation de position prend la lecture de l’horloge utilisée pour donner son ordonnée à l’origine et sa vitesse. Par exemple, avec $t'=t+2\,\mathrm s$ et une équation écrite avec le temps de station $t$, la lecture $t'=7\,\mathrm s$ correspond à $t=7-2=5\,\mathrm s$, et $5\,\mathrm s$ est la valeur à substituer.

La porte commence à $X_0=9\,\mathrm m$ et voyage à $u=3\,\mathrm{m/s}$. Un marqueur fixe se trouve à $30\,\mathrm m$. Après $4\,\mathrm s$, la porte est à $9+3\cdot4=21\,\mathrm m$, de sorte que le passager mesure le marqueur
$$
x'=30-21=9\,\mathrm m.
$$
Le marqueur passe par l’origine $O'$ lorsque la porte atteint sa coordonnée, c’est-à-dire lorsque $30=9+3t$. À partir de $3t=30-9=21$, il s’ensuit que $t=7\,\mathrm s$. Avant cet instant, le marqueur est devant la porte. Après le passage, sa coordonnée relative est négative, même si sa coordonnée de station est toujours $30\,\mathrm m$. Sur le graphique, le passage est le point $I$ où la droite de la porte rejoint la droite horizontale du marqueur.
:::

::grafico{f="9+3*x;30" xmin=0 xmax=9 ymin=0 ymax=39 nomi="t (s),x (m)" punti="7,30,pieno,I" legenda="\text{porte};\text{marqueur}" titolo="Coordonnées égales pour identifier le pointeur qui passe la porte"}

:::esempio{#dati-due-riferimenti titolo="Deux positions mesurées au même instant"}
Une caméra fixée au sol mesure la position $X$ de la porte et la position $x$ d’un chariot de service. Les deux mouvements sont uniformes, c’est-à-dire à vitesse constante. Chaque ligne utilise deux coordonnées du même référentiel de caméra pour trouver la coordonnée relative $x'=x-X$.

| $t$ (s) | $X$ (m) | $x$ (m) | $x'$ (m) |
| ---: | ---: | ---: | ---: |
| 0 | 8 | 14 | 6 |
| 2 | 12 | 12 | 0 |
| 4 | 16 | 10 | −6 |

La porte déplace $4\,\mathrm m$ vers l’avant chaque $2\,\mathrm s$ et le chariot déplace $2\,\mathrm m$ vers l’arrière. La coordination relative diminue donc de $4+2=6\,\mathrm m$ dans le même intervalle. La vitesse du chariot dans le train est donc de
$$
v'=\frac{-6\,\mathrm m}{2\,\mathrm s}=-3\,\mathrm{m/s}.
$$
Dans la rangée $t=2\,\mathrm s$, les deux coordonnées au sol sont d’accord ($12\,\mathrm m$) et $x'=0$, de sorte que le chariot passe à l’instant.
:::

## Composition des vitesses

:::teorema{#velocita-relative titolo="Loi galiléenne de composition des vitesses"}
Un référentiel **translaté** quand il se déplace sans rotation, c’est-à-dire avec ses axes restant parallèles à eux-mêmes. Lorsque $S'$ se translaté à vitesse constante $\vec u$ par rapport à $S$ et que les axes sont parallèles et pointent de la même manière, la vitesse de $P$ en $S$ est la somme de sa vitesse $\vec v'$ en $S'$ et de la vitesse $\vec u$ de $S'$ :
$$
\vec v=\vec v'+\vec u.
$$
La flèche au-dessus de la lettre marque un **vecteur**, c’est-à-dire une quantité avec une grandeur (taille), une direction et un sens.

La relation est également valable pour la **vitesse moyenne**, qui est le déplacement divisé par le temps nécessaire. Commencez par les coordonnées à deux instants $t_1$ et $t_2$ :
$$
x_1=X_1+x'_1,\qquad x_2=X_2+x'_2.
$$
La soustraction de la première équation de la seconde donne $\Delta x=\Delta X+\Delta x'$, où $\Delta$ (lire « delta ») indique la différence entre la valeur finale et la valeur initiale. Comme la translation est uniforme, $\Delta X=u\Delta t$. Diviser tout par $\Delta t$ donne
$$
\frac{\Delta x}{\Delta t}=u+\frac{\Delta x'}{\Delta t},
$$
c’est-à-dire que la vitesse moyenne en $S$ équivaut à $u$ plus la vitesse moyenne en $S'$. Pour la vitesse instantanée, prendre un intervalle progressivement plus court autour du temps de mesure. Le même raisonnement s’applique aux autres composantes (la **composante** d’un vecteur le long d’un axe est sa projection sur cet axe, avec signe).

Si l’origine s’accélère avec les directions d’axe fixées, le calcul précédent tient toujours : ajouter la vitesse moyenne de l’origine sur le même intervalle à la vitesse moyenne relative. La relation instantanée utilise la vitesse $\vec u(t)$ de l’origine au même moment où $\vec v'(t)$ est mesuré. L’addition de vitesse conserve donc la même forme même lorsque l’origine s’accélère ; une correction est nécessaire uniquement pour les accélérations.

C’est une **somme vectorielle**. Dans un problème sur une droite, une direction positive est choisie une fois pour toutes et les composants signés sont ajoutés. Un passager se dirige vers l’avant à $1.5\,\mathrm{m/s}$ dans un train qui se déplace à $12\,\mathrm{m/s}$. La direction du train étant positive, la gare mesure $12+1.5=13.5\,\mathrm{m/s}$. Si le passager marche vers l’arrière, $v'=-1.5\,\mathrm{m/s}$, donc $v=12-1.5=10.5\,\mathrm{m/s}$. Les deux vitesses au sol sont positives, de sorte que dans les deux cas l’observateur au sol voit le passager se déplacer dans la direction du train. La pente d’une droite de temps de position est le déplacement divisé par le temps, c’est-à-dire la vitesse ; par conséquent, sur le graphique, les trois droites ont des pentes $12$, $13.5$ et $10.5$.

Les vitesses indiquées en kilomètres par heure sont converties en mètres par seconde en divisant par $3.6$, parce que
$$
1\,\mathrm{km/h}=\frac{1000\,\mathrm m}{3600\,\mathrm s}=\frac{1}{3.6}\,\mathrm{m/s};
$$
par exemple $54\,\mathrm{km/h}=\dfrac{54}{3.6}\,\mathrm{m/s}=15\,\mathrm{m/s}$. Les vitesses sont ajoutées après que toutes ont été exprimées dans la même unité.
:::

::grafico{f="12*x;13.5*x;10.5*x" xmin=0 xmax=4 ymin=0 ymax=57 nomi="t (s),x (m)" legenda="\text{train};\text{vers l’avant};\text{vers l’arrière}" titolo="Les pentes montrent les trois vitesses mesurées à la station"}

:::osservazione{#catena-riferimenti titolo="Indices et transformation inverse"}
Dans la notation $\vec v_{P/S}$, lire « vitesse de $P$ par rapport à $S$ », l’index avant la barre oblique identifie le corps et celui après la barre oblique identifie le référentiel. Avec cette notation, la loi de vitesse devient une chaîne dans laquelle le référentiel intermédiaire $S'$ apparaît une fois après la barre oblique et une fois avant elle :
$$
\vec v_{P/S}=\vec v_{P/S'}+\vec v_{S'/S}.
$$
Pour inverser la relation, c’est-à-dire pour trouver la vitesse dans le chariot, soustraire la vitesse du chariot : $\vec v_{P/S'}=\vec v_{P/S}-\vec v_{S'/S}$. Si le sol mesure $10.5\,\mathrm{m/s}$ et que le train voyage à $12\,\mathrm{m/s}$, la vitesse relative est $10.5-12=-1.5\,\mathrm{m/s}$. Une fois la direction positive fixée, le signe moins indique que le passager marche vers l’arrière. Si l’ordre des deux référentiels est échangé, la vitesse change de signe, c’est-à-dire $\vec v_{S/S'}=-\vec v_{S'/S}$. Par exemple, si le train se déplace à $+12\,\mathrm{m/s}$ par rapport à la gare, la gare se déplace à $-12\,\mathrm{m/s}$ par rapport au train.

La chaîne devient plus longue quand il y a plus de deux référentiels. Un rover mesure la vitesse d’un drone comme $(1,2)\,\mathrm{m/s}$ ; les deux nombres entre parenthèses sont les composants le long de $x$ et le long de $y$. Le rover est sur un pont mobile et se déplace par rapport au pont à $(2,-1)\,\mathrm{m/s}$. Le pont se translaté par rapport au sol à $(-1,1)\,\mathrm{m/s}$. Les axes parallèles pointant de la même manière, les composantes sont ajoutés axe par axe :
$$
\vec v_{\text{drone/sol}}=(1+2-1,\;2-1+1)\,\mathrm{m/s}=(2,2)\,\mathrm{m/s}.
$$

L’addition galiléenne utilise le même temps dans les deux référentiels. Cette hypothèse est d’une excellente approximation pour les trains, bateaux et objets de laboratoire, dont la vitesse est bien inférieure à la vitesse de la lumière ($3\cdot10^8\,\mathrm{m/s}$).
:::

## Rencontres et poursuites

:::teorema{#incontri titolo="Vitesse de rapprochement"}
Deux corps $A$ et $B$ se déplacent le long du même axe. Les deux organes se réunissent lorsqu’ils ont la même coordination au même instant :
$$
x_A(t)=x_B(t).
$$
Pour un mouvement uniforme, avec $A$ commençant à l’origine et $B$ commençant une distance $d$ devant $A$, les équations de position sont $x_A=v_At$ et $x_B=d+v_Bt$. La **séparation signée** est la différence des coordonnées :
$$
x_B(t)-x_A(t)=d+(v_B-v_A)t.
$$
Si $d>0$ et $v_A>v_B$, la séparation diminue de $v_A-v_B$ toutes les secondes ; la différence $v_A-v_B$ est appelée la **vitesse de fermeture**. La détermination de la séparation égale à zéro donne $(v_A-v_B)t=d$, donc
$$
t=\frac{d}{v_A-v_B}.
$$
Le résultat est un temps, car une distance est divisée par une vitesse. Avec $d=60\,\mathrm m$, $v_A=8\,\mathrm{m/s}$ et $v_B=5\,\mathrm{m/s}$, la séparation tombe par $8-5=3\,\mathrm m$ chaque seconde. Par conséquent, il prend $\dfrac{60}{3}=20\,\mathrm s$. La substitution dans les deux équations de position donne $x_A=8\cdot20=160\,\mathrm m$ et $x_B=60+5\cdot20=160\,\mathrm m$ ; sur le graphique, c’est le point $I$ où les deux droites se croisent.

La même formule couvre d’autres cas.
- Sur l’axe pointant de $A$ vers $B$, si les corps se déplacent l’un vers l’autre, alors $v_A>0$ et $v_B<0$. Dans ce cas, $v_A-v_B=\lvert v_A\rvert+\lvert v_B\rvert$, où $\lvert v\rvert$ est la valeur absolue, c’est-à-dire le nombre sans son signe. Par exemple, à $4\,\mathrm{m/s}$ et $3\,\mathrm{m/s}$ dans des directions opposées, la séparation tombe de $7\,\mathrm m$ chaque seconde.
- Si $v_A=v_B$ et la séparation initiale sont positives, la séparation reste constante et la réunion ne se produit pas.
- Si la solution de l’équation a $t<0$, l’intersection des droites se trouve avant l’instant initial choisi, de sorte que la réunion ne se produit pas dans l’intervalle à l’étude. Chaque équation de position ne décrit le mouvement réel que dans l’intervalle de temps dans lequel les vitesses sont les données, de sorte que la solution est comparée à cet intervalle.
:::

::grafico{f="8*x;60+5*x" xmin=0 xmax=24 ymin=0 ymax=200 nomi="t (s),x (m)" punti="20,160,pieno,I" legenda="\text{A};\text{B}" titolo="Les deux droites se coupent à l’instant 20 s et à l’abscisse 160 m"}

:::esempio{#partenze-differite titolo="Modéliser un départ différé"}
Corps $B$ commence au temps $t=0$ de $8\,\mathrm m$ et voyage à $2\,\mathrm{m/s}$. $A$ ne quitte l’origine que pour $t=3\,\mathrm s$, puis voyage pour $4\,\mathrm{m/s}$. Au moment où $t$ corps $A$ a été déplacé pendant $t-3$ secondes, de sorte que son équation de position est $x_A=4(t-3)$, valide pour $t\geq3\,\mathrm s$. Avec des coordonnées en mètres et en secondes, les deux équations sont définies de la même manière :
$$
\begin{aligned}
4(t-3)&=8+2t\\[4pt]
4t-12&=8+2t\\[4pt]
2t&=20\\[4pt]
t&=10\,\mathrm s.
\end{aligned}
$$
Le résultat est supérieur à $3\,\mathrm s$, donc il tombe dans l’intervalle dans lequel l’équation de $A$ est valide. Le corps $A$ a déplacé pour $10-3=7\,\mathrm s$, et la coordonnée commune est $x_B=8+2\cdot10=28\,\mathrm m$.

Le calcul peut être répété avec la réinitialisation de l’horloge lorsque $A$ démarre. A cet instant, $B$ est déjà à $8+2\cdot3=14\,\mathrm m$. La séparation diminue de $4-2=2\,\mathrm m$ chaque seconde et atteint zéro après $\dfrac{14}{2}=7\,\mathrm s$ à partir de la nouvelle origine temporelle, c’est-à-dire à $3+7=10\,\mathrm s$ sur l’horloge originale. Les deux calculs donnent le même instant parce que dans chacun d’eux les deux équations de position utilisent le même instant initial.
:::

::grafico{f="4*(x-3);8+2*x" xmin=3 xmax=12 ymin=0 ymax=38 nomi="t (s),x (m)" punti="10,28,pieno,I" legenda="\text{A};\text{B}" titolo="Les droites sont montrées à partir de l’instant où les deux corps se déplacent"}

## Traverser une rivière

:::osservazione{#moto-fiume titolo="Addition vectorielle et dérive"}
Un bateau traversant une rivière a deux référentiels naturels : l’eau, qui coule, et la rive, qui est au repos. **En aval** est la direction dans laquelle le courant circule, **en amont** la direction opposée. L’axe $x$ pointe en aval et l’axe $y$ d’une rive à l’autre. Les vitesses sont les suivantes :
- la vitesse de l’eau par rapport à la rive, $(u,0)$, parce que le courant est parallèle aux rives ;
- la vitesse du bateau par rapport à l’eau, avec les composants $(v'_x,v'_y)$ ;
- la vitesse du bateau par rapport à la rive, qui par la loi de vitesse est $(u+v'_x,\;v'_y)$.

Le composant transversal $v'_y$ détermine le temps nécessaire pour traverser la largeur $d$ de la rivière, $t=\dfrac{d}{v'_y}$, car le courant ne le change pas. Le composant le long de la rive, multiplié par le même temps, donne le déplacement en aval (ou en amont) entre le départ et l’atterrissage ; ce déplacement est appelé le **Dérivés**.

Si le bateau pointe perpendiculairement aux rives, $(v'_x,v'_y)=(0,v_b)$, où $v_b$ est la vitesse du bateau par rapport à l’eau. Avec $d=40\,\mathrm m$, $v_b=4\,\mathrm{m/s}$ et $u=3\,\mathrm{m/s}$, le temps est
$$
t=\frac{d}{v_b}=\frac{40}{4}\,\mathrm s=10\,\mathrm s.
$$
Le point d’atterrissage est en aval du point de départ par $ut=3\cdot10=30\,\mathrm m$. Les éléments de la vitesse du sol sont $3\,\mathrm{m/s}$ et $4\,\mathrm{m/s}$ et forment les jambes d’un triangle droit, comme dans le diagramme : la flèche $u$ est horizontale, la flèche $v'$ est verticale et la vitesse du sol $v$ est l’hypoténuse. Par le théorème de Pythagore, la **norme** (la longueur du vecteur) est
$$
v=\sqrt{3^2+4^2}\,\mathrm{m/s}=\sqrt{25}\,\mathrm{m/s}=5\,\mathrm{m/s}.
$$
En tant que vérification, la distance parcourue le long du chemin droit est $\sqrt{30^2+40^2}=50\,\mathrm m$ ; la division par $10\,\mathrm s$ donne $5\,\mathrm{m/s}$ à nouveau.
:::

::grafico{vettori="0,0,3,0,u;3,0,3,4,v′;0,0,3,4" etichette="1.24,2.2,v" xmin=-1 xmax=5 ymin=-1 ymax=5 uguale=1 nomi="vₓ (m/s),vᵧ (m/s)" titolo="Les changements actuels ne changent que la composante parallèle aux banques"}

:::esempio{#rotta-attraversamento titolo="Atteindre la rive opposée juste en face du point de départ"}
Pour atterrir directement en face du point de départ, la dérive doit être nulle, de sorte que la composante de la vitesse du sol le long de la rive doit être nulle : $u+v'_x=0$. Il s’ensuit que $v'_x=-u$, c’est-à-dire que le bateau pointe en partie en amont. Le moteur maintient une **vitesse** $v_b$ par rapport à l’eau (la vitesse est la norme de la vitesse, sans direction). Puisque $v_b$ est l’hypoténuse du triangle avec les jambes $\lvert v'_x\rvert=u$ et $v'_y$, par le théorème de Pythagore, le composant disponible pour le croisement est
$$
v'_y=\sqrt{v_b^2-u^2}.
$$
La racine carrée n’est positive que si $v_b>u$, donc cette route est possible seulement avec un bateau plus rapide que le courant. Dans le cas limite $v_b=u$, la vitesse totale du bateau est utilisée pour s’opposer au courant et la composante transversale devient nulle, de sorte que le bateau reste au repos par rapport à la rive.

Avec $v_b=5\,\mathrm{m/s}$ et $u=3\,\mathrm{m/s}$, le résultat est $v'_y=\sqrt{25-9}=\sqrt{16}=4\,\mathrm{m/s}$, et une rivière $40\,\mathrm m$ large est traversée en $\dfrac{40}{4}=10\,\mathrm s$. Dans le diagramme, la flèche $v'$ pointe vers la gauche et vers le haut, et la somme $v$ est verticale. Si au contraire le même bateau pointe perpendiculairement aux rives, il a $v'_y=5\,\mathrm{m/s}$ et se croise en $\dfrac{40}{5}=8\,\mathrm s$, avec la dérive $3\cdot8=24\,\mathrm m$. La composante de la circulation ne dépasse jamais $v_b$, de sorte que la route perpendiculaire donne le temps de traversée le plus court, tandis que la route en amont donne l’atterrissage directement en face ; le choix dépend de laquelle des deux conditions le problème corrige.
:::

::grafico{vettori="0,0,3,0,u;3,0,0,4,v′;0,0,0,4,v" xmin=-2 xmax=5 ymin=-1 ymax=5 uguale=1 nomi="vₓ (m/s),vᵧ (m/s)" titolo="Pointage en amont annule la composante vitesse au sol parallèle à la rive"}

## Référentiels galiléens

:::definizione{#inerziali titolo="Invariance de l’accélération"}
Un corps est **isolé** quand aucune force n’agit sur lui, ou quand les forces équilibrent. Un **référentiel inertiel** est un référentiel dans lequel un corps isolé maintient sa vitesse (norme, direction et sens), y compris le cas du repos ; c’est le référentiel dans lequel se trouve la première loi de Newton. Un référentiel qui se translaté à vitesse constante par rapport à un référentiel inertiel est lui-même inertiel.

La raison en est que l’**accélération**, c’est-à-dire le changement de vitesse divisé par le temps, est le même dans les deux référentiels. Si $\vec v=\vec v'+\vec u$ et $\vec u$ sont constants, écrire la relation au début et à la fin d’un intervalle et soustraire donne
$$
\Delta\vec v=\Delta\vec v'+\Delta\vec u=\Delta\vec v',
$$
parce que $\Delta\vec u=\vec 0$. La division du temps écoulé donne la même accélération moyenne. La prise de courts intervalles donne $\vec a=\vec a'$ pour l’accélération instantanée. Une quantité qui a la même valeur dans tous les référentiels est appelée **invariant** ; l’accélération est donc invariante pour les référentiels en translation uniforme.

Comme la vitesse est un vecteur, l’accélération n’est pas nulle même lorsque seule la direction de la vitesse change. Par exemple, une origine se déplaçant autour d’un cercle à vitesse constante a une accélération dirigée vers le centre, de sorte qu’un référentiel avec son origine s’accélère même si ses axes restent parallèles à ceux du sol.

La forme de la trajectoire, d’autre part, peut changer même avec la même accélération. Une balle est libérée du repos par rapport à un train qui voyage à vitesse constante $u$. Résistance de l’air négligée :
- le transport mesure la vitesse horizontale zéro et observe une chute verticale ;
- le sol mesure une composante horizontal constant $u$ et la même chute le long de la verticale, il observe donc un arc parabolique.

La balle maintient la vitesse horizontale qu’elle avait à la libération, égale à celle du train, donc elle reste au-dessus du même point de la voiture jusqu’à ce qu’elle heurte le sol. Les deux observateurs mesurent une accélération verticale vers le bas $g$ ($g=9.8\,\mathrm{m/s^2}$ est l’accélération due à la gravité). Dans le diagramme, la balle commence à une hauteur de $4.9\,\mathrm m$ : avec $\dfrac12gt^2=4.9\,\mathrm m$, la chute dure $1\,\mathrm s$, et dans cette seconde, la balle déplace $6\,\mathrm m$ vers l’avant sur le sol avec le chariot.
:::

::grafico{f="4.9-4.9*x^2/36" xmin=0 xmax=7.3 ymin=0 ymax=6 nomi="x (m),y (m)" punti="0,4.9,pieno,P;6,0,pieno,I" titolo="Du sol, une balle est tombée de 4.9 m tandis que le chariot voyage à 6 m/s suit un arc parabolique avec g = 9.8 m/s²"}

:::osservazione{#principio-relativita titolo="Lois dans le même laboratoire"}
Le **principe de relativité galiléenne** indique que les lois de la mécanique ont la même forme dans chaque référentiel inertiel. La deuxième loi de Newton stipule que, pour un corps de masse constante $m$, la somme des forces est $m\vec a$ ; puisque l’accélération est la même dans les deux descriptions, cette loi est également la même dans les deux référentiels. Par conséquent, une mesure effectuée entièrement à l’intérieur d’un chariot fermé, qui circule à vitesse constante, comme le temps de chute d’un objet entre deux repères fixés au chariot, donne le même résultat que sur le plancher de la station pour la même hauteur. Une mesure qui utilise le monde extérieur, par exemple le temps entre deux repères de gare, donne plutôt la vitesse du train par rapport à la gare.

Le même raisonnement sépare les quantités qui changent d’un référentiel à l’autre des quantités invariantes. Les vitesses des différents corps changent. La différence $\vec v_A-\vec v_B$ reste la même, car le même $\vec u$ est ajouté à chaque vitesse :
$$
(\vec v_A+\vec u)-(\vec v_B+\vec u)=\vec v_A-\vec v_B.
$$
Pour cette raison, deux observateurs à inertie calculent la même vitesse de fermeture et le même temps écoulé avant la réunion.
:::

## Référentiels accélérés

:::osservazione{#apparenti titolo="Force d’inertie dans un référentiel en translation"}
Considérer un chariot qui s’accélère par rapport au sol tout en maintenant ses axes parallèles. L’origine mobile a l’accélération $\vec A$ et la caisse a l’accélération au sol $\vec a$. À partir de la loi de vitesse $\vec v=\vec v'+\vec u$, avec la variable $\vec u$, les valeurs au début et à la fin d’un intervalle sont soustraites et le résultat est divisé par le temps ; cela donne $\vec a=\vec a'+\vec A$, c’est-à-dire,
$$
\vec a'=\vec a-\vec A.
$$
Dans le référentiel du sol, qui est inertiel, $\sum\vec F=m\vec a$ tient, où $\sum\vec F$ (le symbole $\sum$, « sigma », désigne une somme) est la **résultante** des forces réelles, c’est-à-dire la somme vectorielle des forces exercées par d’autres corps. Substituer $\vec a=\vec a'+\vec A$ donne $\sum\vec F=m\vec a'+m\vec A$, donc
$$
m\vec a'=\sum\vec F-m\vec A.
$$
Dans le solde écrit pour le chariot, le terme $-m\vec A$ est appelé **force apparente**. Il n’est exercé par aucun corps et s’ajoute aux forces réelles pour tenir compte de l’accélération des axes. Il a la direction de $\vec A$ et le sens opposé ; les signes de ses composants suivent en projetant $-\vec A$ sur les axes choisis. Les forces sont mesurées en **newtons** (symbole $\mathrm N$) : $1\,\mathrm N$ est la force qui donne à $1\,\mathrm{kg}$ une accélération de $1\,\mathrm{m/s^2}$.

Si le chariot s’accélère à droite à $1.5\,\mathrm{m/s^2}$ et que la masse est $2.0\,\mathrm{kg}$, avec droite positif, le terme apparent est
$$
-mA=-2.0\cdot1.5\,\mathrm N=-3.0\,\mathrm N.
$$
Un corps libre de se déplacer horizontalement (pas de force horizontale réelle) a $a=0$ dans le référentiel du sol, donc $a'=0-1.5=-1.5\,\mathrm{m/s^2}$, et dans le chariot le corps se déplace en arrière. Dans le diagramme, le chariot avance sur le sol après $\dfrac12\cdot1.5\,t^2=0.75\,t^2$, tandis que l’objet au repos sur le sol suit la loi opposée dans le chariot, $-0.75\,t^2$. Une personne qui reste au repos par rapport à la voiture a plutôt $a'=0$. Une force horizontale réelle à droite agit sur eux, exercée par exemple par le plancher, avec norme $mA$. Dans le chariot, la force réelle $+mA$ et le terme apparent $-mA$ s’annulent.

Le même équilibre se maintient verticalement, par exemple dans un ascenseur. Avec une augmentation positive, une personne au repos par rapport à l’ascenseur est actionnée par le poids $-mg$ et par la force $N$ de l’échelle (la **force normale**, perpendiculaire à la plaque de l’échelle) ; depuis $a'=0$,
$$
0=N-mg-mA,\qquad N=m(g+A).
$$
Avec $m=40\,\mathrm{kg}$, $g$ arrondi à $10\,\mathrm{m/s^2}$ et l’ascenseur s’accélérant vers le bas, $A=-2\,\mathrm{m/s^2}$, l’échelle indique $N=40\cdot(10-2)=320\,\mathrm N$, moins que le poids de $400\,\mathrm N$.

La formule obtenue ici s’applique à des axes en translation pure. Les axes rotatifs exigent des termes supplémentaires dans le bilan, qui ne sont pas étudiés ici.

Un essai en laboratoire utilise une rondelle libérée sur une surface horizontale avec un frottement négligeable. La rondelle commence sur une marque sur le plancher du chariot, avec la même vitesse que le chariot. Si le chariot maintient une vitesse constante, la rondelle reste au-dessus de la marque. Si le chariot s’accélère à droite à $0.80\,\mathrm{m/s^2}$, dans le chariot, la rondelle a une vitesse relative initiale de $a'=-0.80\,\mathrm{m/s^2}$ et zéro, de sorte que sa position par rapport à la marque est $x'=-\dfrac12 At^2$. Après $2.0\,\mathrm s$ :
$$
x'=-\frac12\cdot0.80\cdot2.0^2\,\mathrm m=-1.6\,\mathrm m,
$$
La rondelle se trouve $1.6\,\mathrm m$ à gauche de la marque.
:::

::grafico{f="0.75*x^2;-0.75*x^2" xmin=0 xmax=4.22 ymin=-15 ymax=15 nomi="t (s),position (m)" legenda="\text{origine de la cabine par rapport au sol};\text{objet dans la cabine}" titolo="Un objet libre au repos au sol recule dans le référentiel d’un chariot accélérant à 1.5 m/s²"}

:::esempio{#cabina-frenata titolo="Direction pendant le freinage"}
Un chariot se déplace vers la droite mais ralentit avec l’accélération $A=-2\,\mathrm{m/s^2}$ ; l’accélération est négative parce que la vitesse, qui est positive, diminue. Avec le bon positif, le terme apparent sur un sac $3\,\mathrm{kg}$ est
$$
-mA=-3\cdot(-2)\,\mathrm N=+6\,\mathrm N,
$$
C’est-à-dire, $6\,\mathrm N$ à droite. Le plancher est lisse et le sac a d’abord la même vitesse que le véhicule, de sorte qu’au sol aucune force horizontale ne le ralentit et que le sac continue à vitesse constante. Dans le chariot, le sac a $a'=0-(-2)=+2\,\mathrm{m/s^2}$ ; il commence au repos et après $1\,\mathrm s$ il a une vitesse relative de $+2\,\mathrm{m/s}$. Son mouvement dans le chariot a le sens de l’accélération relative, qui ici pointe vers l’avant du chariot.

Le sens de la vitesse de transport et le sens de son accélération sont donc deux éléments d’information distincts. Sur le graphique vitesse-temps, ce dernier est donné par le signe de la pente. Dans le diagramme, la droite de transport commence à $8\,\mathrm{m/s}$ et tombe de $2\,\mathrm{m/s}$ chaque seconde, tandis que la droite de sac reste à $8\,\mathrm{m/s}$. Une vitesse positive qui diminue donne une pente négative et une force apparente positive.
:::

::grafico{f="8-2*x;8" xmin=0 xmax=3 ymin=0 ymax=10 nomi="t (s),v (m/s)" legenda="\text{cabine};\text{sac}" titolo="La vitesse initiale de 8 m/s est un exemple. Pendant le freinage, le sac conserve cette vitesse horizontale au sol."}

## Comparaison de deux descriptions

:::esempio{#confronto-due-descrizioni titolo="Rejoindre l’origine mobile en ralentissant"}
Considérer une origine mobile avec l’équation de position $X(t)=2+3t$ et une particule avec l’équation de la trame au sol $x(t)=6+2t-\dfrac{1}{2}t^2$, avec des coordonnées en mètres et temps en secondes. Les axes sont parallèles et les horloges sont affichées en même temps. L’équation de la particule est celle du mouvement uniformément accéléré, $x=x_0+v_0t+\dfrac12at^2$, avec $x_0=6\,\mathrm m$, $v_0=2\,\mathrm{m/s}$ et $a=-1\,\mathrm{m/s^2}$.

Initialement, la particule est $6-2=4\,\mathrm m$ en avance sur l’origine. Sa vitesse initiale au sol est positive, $2\,\mathrm{m/s}$, alors que sa vitesse relative initiale est $2-3=-1\,\mathrm{m/s}$. Par conséquent, au-dessus du sol, la particule commence à avancer, tandis que dans le chariot elle recule depuis le début de la mesure.

Pour trouver la réunion, soit définissez $x(t)$ égal à $X(t)$ ou définissez la coordonnée relative à zéro. La coordination relative est :
$$
x'(t)=x(t)-X(t)=6+2t-\dfrac{1}{2}t^2-2-3t=4-t-\dfrac{1}{2}t^2.
$$
Poser $x'=0$ et la multiplication par $-2$ donnent l’équation du second degré
$$
t^2+2t-8=0,\qquad t=\frac{-2\pm\sqrt{4+32}}{2}=\frac{-2\pm6}{2},
$$
avec les racines $2$ et $-4$ en quelques secondes. La partie de mouvement à l’étude commence à $t=0$, donc la réunion se produit après $2\,\mathrm s$. La substitution dans l’équation de l’origine mobile donne la coordonnée commune $2+3\cdot2=8\,\mathrm m$.

La vitesse de la particule est $v=2-t$, donc à la rencontre elle est $2-2=0\,\mathrm{m/s}$ ; la vitesse relative est $v'=v-3=-3\,\mathrm{m/s}$. Deux corps peuvent donc avoir la même position à un instant et des vitesses différentes, comme la porte passant un marqueur stationnaire. Dans les deux équations de position, le coefficient de $t^2$ reste $-\dfrac{1}{2}$, de sorte que l’accélération est $-1\,\mathrm{m/s^2}$ dans les deux référentiels. Le changement de référentiel n’a changé que l’ordonnée à l’origine (de $6$ à $4$) et le coefficient du terme en $t$ (de $2$ à $-1$). Sur le graphique, au point $I$, les positions coïncident et les pentes des deux courbes diffèrent.
:::

::grafico{f="2+3*x;6+2*x-0.5*x^2" xmin=0 xmax=4 ymin=0 ymax=15 nomi="t (s),x (m)" punti="2,8,pieno,I" legenda="\text{origine mobile};\text{point matériel}" titolo="Lors de la réunion, les positions coïncident et les pentes diffèrent"}
