---
titolo: "Accélération et chute libre"
sommario: "Décrire les variations de la vitesse et calculer la position et la durée d’un mouvement à accélération constante. Étudier le freinage, la chute libre et le lancer vertical."
---

## Variations de la vitesse

:::definizione{#accelerazione-media titolo="Accélération moyenne"}
Un objet peut se déplacer en ligne droite alors que sa vitesse varie. Pour décrire cette variation, on compare les vitesses finale et initiale en tenant compte du temps écoulé.

L’**Accélération moyenne** est le quotient de la variation de vitesse par la durée de cette variation. Si $v_i$ est la vitesse initiale, $v_f$ la vitesse finale et $\Delta t$ le temps écoulé, alors
$$
a_m = \frac{v_f-v_i}{\Delta t},
\qquad \Delta t>0.
$$
Le symbole $\Delta$ indique une différence. Les vitesses sont des composantes sur un axe avec une direction positive choisie, de sorte qu’elles peuvent être positives ou négatives. L’accélération est mesurée en $\mathrm{m/s^2}$, lue comme mètres par seconde au carré. Si une accélération de $2\,\mathrm{m/s^2}$ reste constante, la vitesse augmente de $2\,\mathrm{m/s}$ chaque seconde.

Par exemple, la vitesse d’un chariot passe de $3\,\mathrm{m/s}$ à $11\,\mathrm{m/s}$ dans $4\,\mathrm{s}$. La variation de vitesse est de $8\,\mathrm{m/s}$, donc
$$
a_m=\frac{11-3}{4}\,\mathrm{m/s^2}=2\,\mathrm{m/s^2}.
$$
Cette valeur décrit la variation globale sur l’intervalle. Pour déterminer la vitesse de ces quatre secondes, nous avons besoin de plus d’informations sur le mouvement.
:::

:::osservazione{#segni titolo="Signes de vitesse et d’accélération"}
Le signe de la vitesse indique la direction du mouvement. Le signe de l’accélération indique la direction de la variation de vitesse. Pour déterminer si un objet accélère ou ralentit, nous comparons sa vitesse et son accélération au même instant. Les règles suivantes décrivent un intervalle entier si les deux signes restent comme indiqué. L’accélération moyenne ne décrit pas à elle seule chaque changement de vitesse dans l’intervalle.

- Si la vitesse et l’accélération sont de même signe, la valeur absolue de la vitesse augmente.
- Si la vitesse et l’accélération sont de signes opposés, la valeur absolue de la vitesse diminue.

Un chariot dont la vitesse passe de $-2\,\mathrm{m/s}$ à $-8\,\mathrm{m/s}$ en $3\,\mathrm{s}$ a une accélération moyenne de $-2\,\mathrm{m/s^2}$. L’amplitude de sa vitesse augmente de $2$ à $8\,\mathrm{m/s}$, donc sa vitesse augmente. Un signe négatif ne signifie pas seulement le freinage.
:::

## Mouvement à accélération constante

:::definizione{#accelerazione-costante titolo="Mouvement uniformément accéléré"}
Le mouvement le long d’une droite est **uniformément accéléré** si l’accélération reste constante sur l’intervalle considéré. La vitesse change ensuite de la même quantité en intervalles de temps égaux.

Réglez $t=0$ au début de l’intervalle et soit $v_0$ indiquer la vitesse initiale. À partir de $a=\dfrac{v-v_0}{t}$ pour $t>0$, en multipliant par $t$ et en ajoutant $v_0$ donne
$$
v=v_0+at.
$$
La formule est également maintenue à $t=0$, quand elle donne $v=v_0$. Le produit $at$ a des unités de vitesse parce que $\mathrm{m/s^2}$ multiplié par $\mathrm{s}$ donne $\mathrm{m/s}$.

Par exemple, avec $v_0=2\,\mathrm{m/s}$ et $a=3\,\mathrm{m/s^2}$, les vitesses après $1$, $2$ et $3\,\mathrm{s}$ sont respectivement $5$, $8$ et $11\,\mathrm{m/s}$. L’augmentation chaque seconde est de $3\,\mathrm{m/s}$. Le graphique vitesse-temps est une droite dont la pente donne l’accélération.

::grafico{f="2+3*x+0*sqrt(x*(3-x))" punti="0,2,pieno;1,5,pieno;2,8,pieno;3,11,pieno" xmin=-1 xmax=4 ymin=-1 ymax=13 nomi="t,v" legenda="v=2+3t" titolo="Vitesse en $\mathrm{m/s}$ et temps en secondes. La vitesse augmente de $3\,\mathrm{m/s}$ chaque seconde de $0$ à $3\,\mathrm{s}$"}
:::

:::osservazione{#tempo-da-velocita titolo="Durée nécessaire pour une variation de vitesse donnée"}
Si $a$ est constant et non nul, la résolution de l’équation de vitesse pour le temps donne
$$
t=\frac{v-v_0}{a}.
$$
Pour un objet dont la vitesse passe de $4\,\mathrm{m/s}$ à $10\,\mathrm{m/s}$ avec une accélération de $2\,\mathrm{m/s^2}$, le temps est $t=\dfrac{10-4}{2}\,\mathrm{s}=3\,\mathrm{s}$. Un temps négatif indiquerait un instant avant l’origine du temps choisi. Dans un problème de mouvement après le début, nous considérons les temps non négatifs.
:::


:::osservazione{titolo="L’origine du temps pour un intervalle ultérieur"}
Lorsque nous étudions le mouvement à partir d’un temps $t_0$ autre que zéro, les formules utilisent le temps écoulé $t-t_0$. La vitesse initiale $v_0$ et la position initiale $x_0$ se rapportent tous deux à ce temps de départ.
$$
v=v_0+a(t-t_0),
\qquad
x=x_0+v_0(t-t_0)+\frac{1}{2}a(t-t_0)^2.
$$
Par exemple, si l’accélération commence lorsque l’horloge lit $5\,\mathrm{s}$, alors au moment où elle lit $8\,\mathrm{s}$, trois secondes de mouvement accéléré se sont écoulées. En utilisant huit secondes, on décrirait un intervalle plus long que celui donné. La remise à zéro de l’horloge au début de cette étape nous permet d’écrire $t$ directement à la place de $t-t_0$. Les deux descriptions donnent les mêmes résultats si les données initiales se rapportent à la même situation physique.
:::

## Position en mouvement accéléré

::::teorema{#legge-oraria titolo="Position en fonction du temps avec accélération constante"}
Si à l’époque $t=0$ un objet a la position $x_0$ et la vitesse $v_0$, et son accélération $a$ est constante, alors sa position à l’époque $t$ est
$$
x=x_0+v_0t+\frac{1}{2}at^2.
$$
La différence $x-x_0$ est le déplacement. Le terme $v_0t$ donne le déplacement que l’objet aurait s’il maintenait sa vitesse initiale. Le terme $\dfrac{1}{2}at^2$ explique la variation de vitesse.

:::dimostrazione
Nous utilisons la vitesse moyenne sur un intervalle dans lequel la vitesse varie linéairement. Dans ce cas, la vitesse moyenne est la moyenne arithmétique de ses valeurs initiales et finales,
$$
v_m=\frac{v_0+v}{2}.
$$
Ceci s’explique par le fait que, sur le graphique vitesse-temps, le déplacement est l’aire signée du trapèze entre la droite et l’axe temporel. La multiplication de la moyenne des deux hauteurs par la base donne l’aire. Substituer $v=v_0+at$ donne
$$
\begin{aligned}
x-x_0 &= v_m t \\[6pt]
&=\frac{v_0+v_0+at}{2}\,t \\[6pt]
&=v_0t+\frac{1}{2}at^2.
\end{aligned}
$$
Si la vitesse change de signe, nous ajoutons les aires au-dessus de l’axe et soustrayez celles au-dessous, de sorte que la même équation de déplacement reste.
:::
::::

:::esempio{titolo="Un chariot déjà en mouvement à l’instant initial"}
Un chariot est initialement à $x_0=1\,\mathrm{m}$, avec vitesse $v_0=2\,\mathrm{m/s}$ et accélération constante $a=2\,\mathrm{m/s^2}$. Après $3\,\mathrm{s}$, sa position est
$$
\begin{aligned}
x&=1\,\mathrm{m}+2\,\mathrm{m/s}\cdot3\,\mathrm{s}
+\frac{1}{2}\cdot2\,\mathrm{m/s^2}\cdot(3\,\mathrm{s})^2\\[6pt]
&=1\,\mathrm{m}+6\,\mathrm{m}+9\,\mathrm{m}\\[6pt]
&=16\,\mathrm{m}.
\end{aligned}
$$
Le déplacement est $16-1=15\,\mathrm{m}$. La position finale et le déplacement diffèrent parce que le point de départ de l’objet est éloigné de l’origine.

::grafico{f="1+2*x+x^2+0*sqrt(x*(3-x))" punti="0,1,pieno;1,4,pieno;2,9,pieno;3,16,pieno" xmin=-1 xmax=4 ymin=-1 ymax=18 nomi="t,x" legenda="x=1+2t+t^2" titolo="Position en mètres et temps en secondes. Les déplacements en intervalles successifs d’une seconde sont $3$, $5$ et $7\,\mathrm{m}$"}
:::

## Vitesse et déplacement lorsque la durée est inconnue

::::teorema{#velocita-spostamento titolo="Relier les vitesses initiale et finale au déplacement"}
Pour un mouvement à accélération constante, nous pouvons rapporter les vitesses initiales et finales au déplacement même lorsque le temps est inconnu. La relation est
$$
v^2-v_0^2=2a\Delta x.
$$
Ici $\Delta x=x-x_0$ indique le déplacement le long de l’axe choisi. La vitesse et l’accélération conservent leurs signes par rapport à cet axe. Cette relation est utile, par exemple, lorsque la distance disponible pour le freinage est connue et que nous voulons trouver l’accélération nécessaire pour s’arrêter.

:::dimostrazione
Exprimer le déplacement en termes de moyenne arithmétique des vitesses, ce qui s’applique parce que l’accélération est constante. Ensuite, multipliez par $2a$ et utilisez $at=v-v_0$ pour obtenir
$$
\begin{aligned}
\Delta x&=\frac{v_0+v}{2}\,t,\\[6pt]
2a\Delta x&=(v_0+v)at,\\[6pt]
&=(v_0+v)(v-v_0),\\[6pt]
&=v^2-v_0^2.
\end{aligned}
$$
Lorsque le dernier produit est élargi en quatre termes, les deux termes croisés $v_0v$ et $-vv_0$ annulent. Cela laisse le carré de la vitesse finale moins le carré de la vitesse initiale.
:::
::::

:::esempio{titolo="Accélération nécessaire pour s’arrêter à une distance donnée"}
Un chariot voyageant à $8\,\mathrm{m/s}$ se repose après $16\,\mathrm{m}$ avec une accélération constante. Nous prenons la direction du mouvement comme positive, donc le déplacement est positif et la vitesse finale est nulle. Cela donne
$$
\begin{aligned}
a&=\frac{v^2-v_0^2}{2\Delta x}\\[6pt]
&=\frac{0-(8\,\mathrm{m/s})^2}{2\cdot16\,\mathrm{m}}\\[6pt]
&=-2\,\mathrm{m/s^2}.
\end{aligned}
$$
Le signe négatif est compatible avec le freinage. À partir de l’équation de vitesse, le temps d’arrêt est $4\,\mathrm{s}$. La vitesse moyenne est de $4\,\mathrm{m/s}$, donc leur produit donne la distance indiquée de $16\,\mathrm{m}$.
:::

:::osservazione{titolo="Choisir le signe après avoir pris une racine carrée"}
Lorsque la relation donne $v^2$, la prise de sa racine carrée donne la norme de la vitesse. La direction du mouvement détermine alors le signe de la composante $v$. Par exemple, si un objet tombe $5\,\mathrm{m}$ du repos, l’utilisation de $g=10\,\mathrm{m/s^2}$ donne une vitesse finale de $10\,\mathrm{m/s}$. Avec l’axe positif vers le bas, nous écrivons $v=10\,\mathrm{m/s}$. Avec l’axe positif vers le haut, nous écrivons $v=-10\,\mathrm{m/s}$. Les deux descriptions représentent la même mouvement. Les signes des composantes changent parce que la direction positive de l’axe choisi change.
:::

## Lire un déplacement sur le graphique de la vitesse en fonction du temps

:::osservazione{#area-grafico titolo="Aire algébrique et déplacement"}
Sur un graphique vitesse-temps, un rectangle avec base $\Delta t$ et hauteur $v$ a la surface $v\Delta t$. Le produit a des unités de $\mathrm{m/s}\cdot\mathrm{s}=\mathrm{m}$, donc l’aire représente un déplacement. Pour une vitesse constante, le rectangle donne exactement $\Delta x=v\Delta t$.

Si la vitesse augmente linéairement à partir de zéro, la région est un triangle. Sa surface est la moitié du produit de la base et de la hauteur. Un objet dont la vitesse augmente uniformément de $0$ à $6\,\mathrm{m/s}$ dans $3\,\mathrm{s}$ a un déplacement
$$
\Delta x=\frac{3\,\mathrm{s}\cdot6\,\mathrm{m/s}}{2}=9\,\mathrm{m}.
$$
Les régions au-dessus de l’axe temporel contribuent positivement, et celles qui sont inférieures contribuent négativement. Pour déterminer la distance parcourue, on additionne les valeurs absolues des aires correspondant à tous les segments. Cela distingue le déplacement de la longueur du chemin lorsque l’objet se double.

::grafico{f="2*x+0*sqrt(x*(3-x))" area="2*x;0;0;3" punti="0,0,pieno;3,6,pieno" segmenti="3,0,3,6" xmin=-1 xmax=4 ymin=-1 ymax=8 nomi="t,v" legenda="v=2t" titolo="Avec le temps en secondes et la vitesse en $\mathrm{m/s}$, l’aire du triangle représente un déplacement de $9\,\mathrm{m}$"}
:::

## Freinage et arrêt

:::teorema{#frenata titolo="Temps de freinage et distance de freinage"}
Considérer un objet se déplaçant initialement dans la direction positive avec la vitesse $v_0>0$ et ralentissant avec l’accélération constante $a<0$. Sa vitesse est nulle quand elle s’arrête, donc
$$
0=v_0+at_{\mathrm{arrêt}},
\qquad
 t_{\mathrm{arrêt}}=-\frac{v_0}{a}.
$$
Pendant le freinage, la vitesse moyenne est de $\dfrac{v_0}{2}$, de sorte que la distance de freinage est de
$$
s_{\mathrm{freinage}}=\frac{v_0}{2}\,t_{\mathrm{arrêt}}
=-\frac{v_0^2}{2a}.
$$
Les deux résultats sont positifs parce que $a$ est négatif. Avec $v_0=12\,\mathrm{m/s}$ et $a=-3\,\mathrm{m/s^2}$, nous obtenons $t_{\mathrm{arrêt}}=4\,\mathrm{s}$ et $s_{\mathrm{freinage}}=24\,\mathrm{m}$. Ces relations décrivent le freinage *jusqu’à l’instant où l’objet s’arrête*.
:::

:::attenzione{titolo="L’intervalle sur lequel s’applique l’équation"}
Extension de la formule $v=12-3t$, avec vitesse en $\mathrm{m/s}$ et temps en secondes, à $t=5\,\mathrm{s}$ donne $v=-3\,\mathrm{m/s}$. Cette valeur décrit le mouvement en marche arrière, alors qu ’un véhicule peut rester au repos après le freinage. Dans ce cas, l’équation de freinage ne s’applique qu’à $4\,\mathrm{s}$, et la vitesse est nulle à tout moment ultérieur. Les équations de mouvement s’appliquent sur l’intervalle dans lequel les hypothèses données tiennent.
:::

## Chute sans vitesse initiale

:::teorema{#caduta-libera titolo="Chute libre près de la surface de la Terre"}
Un objet est en **chute libre** lorsque la gravité est la seule force agissant sur lui. Près de la surface de la Terre, si la hauteur est faible par rapport à la taille de la Terre et la résistance de l’air est négligeable, l’accélération est constante, verticale et dirigée vers le bas. Sa norme est d’environ $g=9.81\,\mathrm{m/s^2}$.

Prendre l’axe pour pointer vers le bas, avec son origine au point de dégagement. Si l’objet commence à partir du repos, alors après un temps $t$ sa vitesse et la distance qu’il a tombée sont
$$
v=gt,
\qquad
h=\frac{1}{2}gt^2.
$$
La masse n’intervient pas dans ces relations. Deux objets libérés simultanément de la même hauteur tombent de la même manière si la résistance de l’air est négligeable pour les deux. Une plume tombant dans l’air nécessite un modèle qui tient compte également de la résistance de l’air.
:::

:::esempio{titolo="Temps de chute d’une hauteur donnée"}
À partir de $h=\dfrac{1}{2}gt^2$, le nombre de fois multiplié par $2$ et le nombre de fois divisé par $g$ donne $t^2=\dfrac{2h}{g}$. Le temps est non négatif, donc
$$
t=\sqrt{\frac{2h}{g}}.
$$
La racine carrée d’un nombre non négatif est le nombre non négatif qui donne le nombre original quand carré. Pour $h=20\,\mathrm{m}$, l’utilisation de $g=10\,\mathrm{m/s^2}$ donne $4\,\mathrm{s^2}$ pour le carré du temps, donc $t=2\,\mathrm{s}$. La vitesse juste avant que l’objet atteigne le sol est $v=10\cdot2=20\,\mathrm{m/s}$ vers le bas. Le modèle se termine au premier contact avec le sol.
:::

## Lancer un objet vers le haut

:::teorema{#lancio-verticale titolo="Ascension et descente sur le même axe"}
Prendre l’axe vertical pour être positif vers le haut, avec son origine au point de lancement. Si la résistance de l’air est négligeable, un objet lancé vers le haut avec une vitesse initiale $v_0>0$ a une accélération $a=-g$ tout au long de son vol. Ses équations de mouvement sont
$$
v=v_0-gt,
\qquad
 y=v_0t-\frac{1}{2}gt^2.
$$
Pendant l’ascension, la vitesse est positive et diminue. Il est zéro au point le plus élevé et négatif pendant la descente. L’accélération reste $-g$ même au point le plus élevé car la gravité continue d’agir.

Poser $v=0$ donne le temps d’atteindre le point le plus élevé, $t_s=\dfrac{v_0}{g}$. Substituer cette fois à l’équation de position donne la hauteur maximale au-dessus du point de lancement, $h_{\max}=\dfrac{v_0^2}{2g}$. L’objet retourne à sa hauteur de lancement à $t_r=\dfrac{2v_0}{g}$, à condition qu’il puisse atteindre cette hauteur sans rencontrer d’obstacle.
:::

:::esempio{titolo="Un lancement avec une vitesse initiale de dix mètres par seconde"}
Avec $g=10\,\mathrm{m/s^2}$ et $v_0=10\,\mathrm{m/s}$, le temps de montée est de $1\,\mathrm{s}$ et la hauteur maximale de $5\,\mathrm{m}$. Après $2\,\mathrm{s}$, l’objet retourne à sa hauteur initiale avec la vitesse $-10\,\mathrm{m/s}$. Sur cet intervalle, le déplacement total est nul, tandis que la distance parcourue est $5+5=10\,\mathrm{m}$.

::grafico{f="10*x-5*x^2+0*sqrt(x*(2-x))" punti="0,0,pieno;1,5,pieno;2,0,pieno" xmin=-1 xmax=3 ymin=-1 ymax=7 nomi="t,y" legenda="y=10t-5t^2" titolo="Hauteur en mètres et temps en secondes. L’objet atteint $5\,\mathrm{m}$ à $1\,\mathrm{s}$ et retourne à sa hauteur initiale à $2\,\mathrm{s}$"}
:::
