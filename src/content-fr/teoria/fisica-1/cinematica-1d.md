---
titolo: "Cinématique à une dimension"
sommario: "Position, vitesse et accélération d’un point sur une droite. Étude des mouvements uniformes, des mouvements uniformément accélérés et de la chute libre. Détermination de la position à partir de graphiques ou de l’accélération."
---

## Référentiel et loi horaire du mouvement

:::definizione{#punto-materiale titolo="Point matériel"}
On assimile un corps à un **point matériel** lorsque ses dimensions sont négligeables devant les distances parcourues. Un seul point suffit alors à repérer sa position. Une voiture parcourant $100\,\mathrm{km}$ sur une autoroute peut être assimilée à un point matériel. Ce n’est plus le cas lorsqu’elle manœuvre sur un parking de quelques mètres de large. La **cinématique** décrit le mouvement du point matériel à l’aide de sa position, de sa vitesse et de son accélération. L’étude des causes du mouvement relève de la dynamique, abordée dans le chapitre sur les lois de Newton.
:::

:::definizione{#sistema-di-riferimento titolo="Référentiel"}
Un mouvement est **rectiligne** si le point se déplace le long d’une droite. Pour le décrire, on choisit un **référentiel** comprenant

- un axe $x$ porté par la droite du mouvement, muni d’une origine $O$, d’un sens positif et d’une unité de longueur, le mètre
- une horloge qui mesure le temps $t$ en secondes à partir d’un instant initial choisi.

À l’instant $t$, la position du point est donnée par son abscisse $x$ sur l’axe, positive ou négative selon le côté de $O$ où il se trouve. On choisit librement l’origine, le sens de l’axe et l’instant initial. Un choix judicieux simplifie les calculs. Pour une pierre en chute libre, on peut orienter l’axe vers le haut en prenant le sol pour origine, ou vers le bas en prenant pour origine le point de départ. La position, le déplacement, la vitesse et l’accélération sont des grandeurs vectorielles. Dans un mouvement rectiligne, ces vecteurs sont tous portés par l’axe. Leur seule composante sur cet axe, un nombre algébrique, suffit donc à les décrire. Pour les vecteurs dans le plan, voir le chapitre sur le mouvement plan.
:::

:::definizione{#legge-oraria titolo="Position en fonction du temps"}
La **loi horaire** est la fonction $t \mapsto x(t)$ qui assigne à chaque instant la position du point. Son graphique dans le plan $(t, x)$, avec le temps sur l’axe horizontal et la position sur l’axe vertical, est le **graphique position-temps**. Le graphique position-temps est différent de la trajectoire, qui en mouvement rectiligne est un segment de l’axe $x$ ; le graphique montre en outre *lorsque* le point occupe chaque position. Par exemple, la fonction de position $x(t) = 4t - t^2$, avec $x$ en mètres et $t$ en secondes, décrit un point qui commence à partir de l’origine, avance vers $x = 4\,\mathrm{m}$ à l’instant $t = 2\,\mathrm{s}$ puis retourne en arrière, passant à nouveau à l’instant $t = 4\,\mathrm{s}$. Dans une fonction de position écrite avec des nombres seulement, les coefficients ont les unités qui rendent les termes homogènes ; ici $4\,\mathrm{m/s}$ et $1\,\mathrm{m/s^2}$.

::grafico{f="4*x-x^2+0*sqrt(x*(5-x))" punti="0,0,pieno;2,4,pieno;5,-5,pieno" segmenti="2,0,2,4;5,0,5,-5" xmin=-1 xmax=6 ymin=-6 ymax=5 nomi="t,x" titolo="Graphique position-temps de $x(t) = 4t - t^2$, avec $x$ en mètres et $t$ en secondes : le point avance vers $x = 4\,\mathrm{m}$, est au repos à l’instant $t = 2\,\mathrm{s}$ et retourne ensuite à $x = -5\,\mathrm{m}$"}

:::

:::definizione{#spostamento titolo="Déplacement et distance parcourue"}
Le **déplacement** du point entre les instants $t_1$ et $t_2$ est la différence de positions
$$
\Delta x = x(t_2) - x(t_1) .
$$
Il est positif si la position finale se situe du côté positif de l’axe par rapport à la position initiale, négative dans le cas inverse, et dépend uniquement des positions initiale et finale. La **distance parcourue** est la longueur totale du chemin, et il coïncide avec $|\Delta x|$ seulement si le point ne retourne jamais la direction de son mouvement entre $t_1$ et $t_2$. Pour la fonction de position $x(t) = 4t - t^2$ entre $0$ et $5\,\mathrm{s}$, le déplacement est $x(5) - x(0) = -5\,\mathrm{m}$, alors que la distance parcourue est $4\,\mathrm{m}$ sur le chemin de sortie plus $9\,\mathrm{m}$ sur le chemin de retour, c’est-à-dire $13\,\mathrm{m}$.
:::

## Vitesse moyenne et vitesse instantanée

:::definizione{#velocita-media titolo="Vitesse moyenne"}
La **vitesse moyenne** entre les instants $t_1$ et $t_2 > t_1$ est le rapport du déplacement à l’intervalle de temps :
$$
v_m = \frac{\Delta x}{\Delta t} = \frac{x(t_2) - x(t_1)}{t_2 - t_1} .
$$
Il est mesuré en $\mathrm{m/s}$ ; pour passer de $\mathrm{km/h}$ à $\mathrm{m/s}$ on divise par $3{,}6$, puisque $1\,\mathrm{km/h} = \dfrac{1000\,\mathrm{m}}{3600\,\mathrm{s}}$. Le signe de $v_m$ indique la direction du déplacement global, et dans le graphique temps-position $v_m$ est la pente de la droite de sécante à travers les points $(t_1, x(t_1))$ et $(t_2, x(t_2))$. Le rapport entre la distance parcourue et le temps pris est appelé **vitesse moyenne** et est toujours positif. Pour la fonction de position $x(t) = 4t - t^2$ entre $0$ et $5\,\mathrm{s}$, on a $v_m = \dfrac{-5\,\mathrm{m}}{5\,\mathrm{s}} = -1\,\mathrm{m/s}$, alors que la vitesse moyenne est $\dfrac{13\,\mathrm{m}}{5\,\mathrm{s}} = 2{,}6\,\mathrm{m/s}$.
:::

:::richiamo{titolo="Dérivée"}
Une fonction $f$ est différenciable à $t_0$ si la limite suivante du taux d’accroissement existe et est finie :
$$
f'(t_0) = \lim_{h \to 0} \frac{f(t_0 + h) - f(t_0)}{h} ,
$$
qui est la pente de la droite tangente au graphique au point $(t_0, f(t_0))$. Pour les règles de dérivation, nous nous référons au sujet du calcul différentiel dans l’analyse mathématique 1.
:::

:::definizione{#velocita-istantanea titolo="Vitesse instantanée"}
La **vitesse instantanée** à l’instant $t$ est la limite de la vitesse moyenne sur des intervalles de temps plus courts et plus courts commençant à $t$ :
$$
v(t) = \lim_{\Delta t \to 0} \frac{x(t + \Delta t) - x(t)}{\Delta t} = \frac{dx}{dt} ,
$$
c’est-à-dire la dérivée de la fonction position. Dans le graphique temps-position $v(t)$ est la pente de la droite tangente. Le point se déplace donc dans le sens positif de l’axe lorsque $x(t)$ augmente ($v > 0$) et dans le sens négatif lorsque $x(t)$ diminue ($v < 0$). Il est momentanément au repos lorsque la tangente est horizontale ($v = 0$). La valeur absolue $|v|$ mesure la vitesse de déplacement du point, et c’est la valeur indiquée par le compteur de vitesse. Pour $x(t) = 4t - t^2$, on a $v(t) = 4 - 2t$, donc $v(0) = 4\,\mathrm{m/s}$, $v(2) = 0$ et $v(5) = -6\,\mathrm{m/s}$ ; à l’instant $t = 2\,\mathrm{s}$ le point **change de sens** de son mouvement.

::grafico{f="x^2+0*sqrt(x);4*x-4;5*x-6" punti="2,4,pieno;3,9,pieno" etichette="2.12,3.1,P;3.12,8.1,Q" xmin=-1 xmax=4 ymin=-2 ymax=12 nomi="t,x" titolo="Pour $x(t) = t^2$, le scant passant par $P$ et $Q$, en rouge, a la pente $5$, la vitesse moyenne entre $t = 2$ et $t = 3$ ; la tangente à $P$, en tiret, a la pente $4$, la vitesse instantanée $v(2)$"}

:::

## Accélération

:::definizione{#accelerazione-media titolo="Accélération moyenne"}
L’**accélération moyenne** entre les instants $t_1$ et $t_2 > t_1$ est le rapport entre la variation de vitesse et l’intervalle de temps :
$$
a_m = \frac{\Delta v}{\Delta t} = \frac{v(t_2) - v(t_1)}{t_2 - t_1} .
$$
Il est mesuré en $\mathrm{m/s^2}$, et une accélération constante de $1\,\mathrm{m/s^2}$ correspond à un changement de vitesse de $1\,\mathrm{m/s}$ chaque seconde. Une voiture qui va du repos à $100\,\mathrm{km/h}$, c’est-à-dire à $27{,}8\,\mathrm{m/s}$, en $10\,\mathrm{s}$ a une accélération moyenne de $2{,}78\,\mathrm{m/s^2}$.
:::

:::definizione{#accelerazione-istantanea titolo="Accélération instantanée"}
L’**accélération instantanée** est la dérivée de la vitesse par rapport au temps, et donc la deuxième dérivée de la fonction de position :
$$
a(t) = \frac{dv}{dt} = \frac{d^2 x}{dt^2} .
$$
Dans le graphique de $v(t)$, l’accélération est la pente de la tangente ; dans le graphique position-temps, le signe de $a$ donne la concavité, vers le haut où $a > 0$ et vers le bas où $a < 0$. Pour $x(t) = 4t - t^2$, on a $v(t) = 4 - 2t$ et $a(t) = -2\,\mathrm{m/s^2}$ pour chaque $t$, et en effet le graphique position-temps est une parabole concave vers le bas.
:::

:::osservazione{#segno-accelerazione titolo="Mouvement accéléré et mouvement ralenti"}
Le signe de l’accélération dépend de la direction choisie pour l’axe ; pour déterminer si le point est plus ou moins rapide, les signes de $v$ et $a$ sont comparés. Depuis
$$
\frac{d}{dt}\left(v^2\right) = 2\,v\,a ,
$$
la vitesse augmente lorsque $v$ et $a$ ont le même signe, et le point est dit être **mouvement accéléré**, et diminue là où ils ont des signes opposés, et le point est dit être **ralentissement**. Pour $x(t) = 4t - t^2$, dans l’intervalle $0 < t < 2\,\mathrm{s}$, on a $v > 0$ et $a < 0$, donc le point ralentit jusqu’à ce qu’il s’arrête ; pour la vitesse et l’accélération $t > 2\,\mathrm{s}$ sont à la fois négatifs, donc le point recule plus rapidement et plus rapidement.
:::

## Mouvement rectiligne uniforme

:::richiamo{titolo="Fonctions à dérivée nulle"}
Si $f$ est différentiable sur un intervalle et $f'(t) = 0$ pour chaque $t$ dans l’intervalle, alors $f$ est constant sur cet intervalle.
:::

:::definizione{#moto-rettilineo-uniforme titolo="Mouvement rectiligne uniforme"}
Un mouvement rectiligne est **uniforme** si la vitesse est constante, $v(t) = v$ pour chaque $t$, et donc l’accélération est zéro. Si à l’instant $t_0$ le point est à $x_0$, la fonction de position est
$$
x(t) = x_0 + v\,(t - t_0) ,
$$
qui pour $t_0 = 0$ devient $x(t) = x_0 + v\,t$. La formule découle du fait que la fonction $x(t) - v\,t$ a une dérivée $v - v = 0$, donc elle est constante, et sa valeur constante est $x_0 - v\,t_0$. Le graphique position-temps est une droite de pente $v$ à travers le point $(t_0, x_0)$, et un déplacement $\Delta x$ nécessite le temps $\Delta t = \dfrac{\Delta x}{v}$. Un mouvement rectiligne uniforme décrit une voiture à vitesse de croisière, une bande transporteuse, la propagation du son dans l’air calme.
:::

:::osservazione{#problemi-di-incontro titolo="Problèmes de rencontre"}
Lorsque deux points se déplacent sur la *même* droite, les deux sont décrits dans le même référentiel, avec les fonctions de position $x_A(t)$ et $x_B(t)$. Les deux points se rencontrent aux moments où ils occupent la même position, c’est-à-dire aux solutions de l’équation
$$
x_A(t) = x_B(t) ,
$$
et la position de la réunion est obtenue en remplaçant l’instant trouvé dans l’une des deux fonctions de poste. Un point se déplaçant dans la direction négative de l’axe a une vitesse négative, et un point qui commence par un délai $t_0$ a une fonction de position qui contient $t - t_0$ et tient pour $t \geq t_0$. Par exemple, avec $x$ en mètres et $t$ en secondes, la voiture $A$ part de $x = 0$ à $10\,\mathrm{m/s}$ et à la même voiture instantanée $B$ part de $x = 300\,\mathrm{m}$ vers $A$ à $5\,\mathrm{m/s}$. Ensuite, $x_A(t) = 10\,t$ et $x_B(t) = 300 - 5\,t$ ; l’équation $10\,t = 300 - 5\,t$ a la solution $t = 20\,\mathrm{s}$, et la réunion a lieu à $x = 200\,\mathrm{m}$.

::grafico{f="10*x+0*sqrt(x);300-5*x+0*sqrt(x)" punti="20,200,pieno" segmenti="20,0,20,200" xmin=-5 xmax=45 ymin=-50 ymax=450 nomi="t,x" titolo="Fonctions de position $x_A(t) = 10\,t$ et $x_B(t) = 300 - 5\,t$ : les deux droites se croisent au point $(20, 200)$, de sorte que la réunion a lieu après $20\,\mathrm{s}$ à la position $x = 200\,\mathrm{m}$"}

:::

## Mouvement uniformément accéléré

:::definizione{#moto-uniformemente-accelerato titolo="Mouvement uniformément accéléré"}
Un mouvement rectiligne est **uniformément accéléré** si l’accélération est constante, $a(t) = a$ pour chaque $t$. Dans ce cas, la vitesse change de la même quantité en intervalles de temps égaux, et l’accélération moyenne sur chaque intervalle coïncide avec $a$. Un mouvement accéléré uniforme décrit une bonne approximation du démarrage et du freinage d’un véhicule, la chute d’une pierre lorsque la résistance de l’air est négligeable et la descente d’un corps le long d’un plan incliné lisse ; pour les forces qui produisent une accélération constante, nous nous référons au sujet des lois de Newton.
:::

::::teorema{#leggi-del-moto-uniformemente-accelerato titolo="Équations horaires du mouvement uniformément accéléré"}
Soit $a$ constant et que $x_0$ et $v_0$ soient la position et la vitesse à l’instant $t = 0$. Puis pour chaque $t$
$$
v(t) = v_0 + a\,t ,
\qquad
x(t) = x_0 + v_0\,t + \frac{1}{2}\,a\,t^2 .
$$
Le graphique de la vitesse est une droite de pente $a$, le graphique position-temps est une parabole concave vers le haut si $a > 0$ et concave vers le bas si $a < 0$. Avec les deux équations, on répond à chaque question sur le mouvement, en écrivant la quantité requise en fonction de $t$ et en imposant la condition requise. Une voiture qui roule à $v_0 = 20\,\mathrm{m/s}$ et qui freine avec $a = -5{,}0\,\mathrm{m/s^2}$ s’arrête lorsque $v(t) = 0$, c’est-à-dire après $t = \dfrac{v_0}{|a|} = 4{,}0\,\mathrm{s}$, et qu’elle voyage alors $v_0\,t + \dfrac{1}{2}\,a\,t^2 = 80\,\mathrm{m} - 40\,\mathrm{m} = 40\,\mathrm{m}$.

::grafico{f="20*x-2.5*x^2+0*sqrt(x*(4-x))" punti="4,40,pieno" segmenti="0,40,4,40;4,0,4,40" xmin=-1 xmax=6 ymin=-5 ymax=45 nomi="t,x" titolo="Graphique position-temps du freinage, $x(t) = 20\,t - 2{,}5\,t^2$ : la parabole a une tangente horizontale à l’instant d’arrêt $t = 4\,\mathrm{s}$, à la position $x = 40\,\mathrm{m}$"}

:::dimostrazione
La fonction $v(t) - a\,t$ a une dérivée $a - a = 0$, donc elle est constante, puisque $t = 0$ elle est égale à $v_0$, on a $v(t) = v_0 + a\,t$. De la même manière la fonction
$$
x(t) - v_0\,t - \frac{1}{2}\,a\,t^2
$$
a dérivée $v(t) - v_0 - a\,t = 0$, donc il est constant et égal à sa valeur à $t = 0$, à savoir $x_0$. Par conséquent, $x(t) = x_0 + v_0\,t + \dfrac{1}{2}\,a\,t^2$.
:::
::::

::::teorema{#relazione-velocita-spazio titolo="Relation entre vitesse et déplacement"}
Dans un mouvement uniformément accélérée, avec la notation des lois de mouvement, à chaque instant
$$
v^2 = v_0^2 + 2\,a\,(x - x_0) ,
$$
où $x$ et $v$ sont la position et la vitesse au même instant. De plus, la vitesse moyenne entre $0$ instantané et $t$ instantané est la moyenne arithmétique des vitesses initiales et finales, $v_m = \dfrac{v_0 + v}{2}$. La première formule ne contient pas de temps, et elle est utilisée lorsque le temps n’est ni un datum ni un inconnu du problème. Par exemple, un avion qui part du repos avec accélération $2{,}0\,\mathrm{m/s^2}$ et décolle à $80\,\mathrm{m/s}$ a besoin d’une piste d’au moins une longueur
$$
\frac{v^2}{2a} = \frac{(80\,\mathrm{m/s})^2}{2 \cdot 2{,}0\,\mathrm{m/s^2}} = 1600\,\mathrm{m} .
$$

:::dimostrazione
Si $a = 0$ la vitesse est constante et la formule est réduite à $v^2 = v_0^2$. Si $a \neq 0$, la loi de vitesse donne $t = \dfrac{v - v_0}{a}$, et le remplacement dans la fonction de position donne
$$
\begin{aligned}
x - x_0 &= v_0\,\frac{v - v_0}{a} + \frac{1}{2}\,a\,\frac{(v - v_0)^2}{a^2} \\[6pt]
&= \frac{2 v_0 (v - v_0) + (v - v_0)^2}{2a} \\[6pt]
&= \frac{(v - v_0)(v + v_0)}{2a} = \frac{v^2 - v_0^2}{2a} ;
\end{aligned}
$$
Le fait de multiplier par $2a$ donne la première revendication. Pour la seconde, la fonction de position donne $\dfrac{x - x_0}{t} = v_0 + \dfrac{1}{2}\,a\,t$, et depuis $a\,t = v - v_0$, cette vitesse moyenne est égale à $v_0 + \dfrac{v - v_0}{2} = \dfrac{v_0 + v}{2}$.
:::
::::

## Chute libre et lancer vertical

:::teorema{#legge-caduta-dei-gravi titolo="Loi de la chute des corps"}
C’est une loi expérimentale, établie par Galileo : près de la surface de la Terre et lorsque la résistance de l’air est négligeable, tous les corps tombent avec la même accélération constante, dirigée vers le bas, de norme
$$
g = 9{,}81\,\mathrm{m/s^2} .
$$
Le mouvement vertical d’un corps qui est lâché ou projeté vers le haut est donc uniformément accéléré, et les équations cinématiques pour un mouvement uniformément accéléré s’appliquent avec $a = -g$ si l’axe est orienté vers le haut, avec $a = +g$ s’il est orienté vers le bas. L’accélération est la même pour chaque masse, donc une pierre et une sphère de plomb lâchées ensemble atteignent le sol ensemble, tant que la résistance de l’air est négligeable. La valeur de $g$ varie légèrement avec la latitude et l’altitude, et pour son origine nous nous référons au sujet de la gravitation. Un corps qui a chuté du repos d’une hauteur $h = 20\,\mathrm{m}$ frappe le sol après $t = \sqrt{\dfrac{2h}{g}} = 2{,}0\,\mathrm{s}$, avec une vitesse de $\sqrt{2gh} = 19{,}8\,\mathrm{m/s}$.
:::

:::teorema{#lancio-verticale titolo="Équations horaires du lancer vertical"}
Orienter l’axe $y$ le long de la verticale, vers le haut. Un corps qui à l’instant $t = 0$ est à la hauteur $y_0$ avec la vitesse $v_0$, positif s’il est projeté vers le haut et négatif s’il est projeté vers le bas, se déplace avec
$$
v(t) = v_0 - g\,t ,
\qquad
y(t) = y_0 + v_0\,t - \frac{1}{2}\,g\,t^2 ,
$$
jusqu’à ce qu’il frappe le sol. Les deux équations sont les équations cinématiques pour un mouvement uniformément accéléré avec $a = -g$, et le cas $v_0 = 0$ est la chute du repos. L’instant d’arrivée au sol est la solution positive de l’équation du second degré $y(t) = 0$, et la vitesse d’arrivée peut également être obtenue sans le temps de la relation $v^2 = v_0^2 + 2g\,y_0$.
:::

::::teorema{#altezza-massima titolo="Durée de la montée et hauteur maximale"}
Un corps projeté vers le haut de la hauteur $y_0$ avec la vitesse $v_0 > 0$, avec une résistance de l’air négligeable, atteint le point le plus haut à l’instant $t_s$ et à la hauteur $h_{\max}$ donnée par
$$
t_s = \frac{v_0}{g} ,
\qquad
h_{\max} = y_0 + \frac{v_0^2}{2g} .
$$
Le mouvement est symétrique, c’est-à-dire que le corps traverse à nouveau la hauteur de départ à l’instant $2\,t_s$ avec la vitesse $-v_0$, et il traverse chaque hauteur intermédiaire deux fois, avec des vitesses opposées. Pour $v_0 = 15\,\mathrm{m/s}$ on a $t_s = 1{,}53\,\mathrm{s}$, et le corps monte $\dfrac{v_0^2}{2g} = 11{,}5\,\mathrm{m}$ au-dessus du point de lancement.

::grafico{f="15*x-4.905*x^2+0*sqrt(x*(3.0581-x))" punti="1.529,11.47,pieno" segmenti="1.529,0,1.529,11.47" xmin=-1 xmax=4 ymin=-2 ymax=14 nomi="t,y" titolo="Lancement du sol avec $v_0 = 15\,\mathrm{m/s}$ : la hauteur $y(t) = v_0\,t - \dfrac{1}{2}\,g\,t^2$ est maximale, $11{,}5\,\mathrm{m}$, à l’instant $t_s = 1{,}53\,\mathrm{s}$, et le graphique est symétrique par rapport à la droite $t = t_s$"}

:::dimostrazione
Au point le plus élevé, la vitesse passe de positive à négative, donc elle disparaît, et l’équation $v_0 - g\,t_s = 0$ donne $t_s = \dfrac{v_0}{g}$. Substitution dans la fonction de position donne
$$
y(t_s) = y_0 + v_0\,\frac{v_0}{g} - \frac{1}{2}\,g\,\frac{v_0^2}{g^2} = y_0 + \frac{v_0^2}{2g} .
$$
La fonction de position peut être écrite en $y(t) = h_{\max} - \dfrac{1}{2}\,g\,(t - t_s)^2$, ce qui permet de coïncider avec les hauteurs des instants $t_s - \tau$ et $t_s + \tau$, tandis que les vitesses $v(t) = -g\,(t - t_s)$ à ces instantes sont opposées. Avec $\tau = t_s$ on obtient le retour à la hauteur $y_0$ à l’instant $2\,t_s$ avec la vitesse $-g\,t_s = -v_0$.
:::
::::

## Graphiques du mouvement et calcul d’aires

:::osservazione{#grafici-orari titolo="Lecture des graphiques du mouvement"}
Les graphiques $x(t)$, $v(t)$ et $a(t)$ du même mouvement sont liés par des dérivées. La pente du graphique de $x(t)$ est la vitesse, et la pente du graphique de $v(t)$ est l’accélération. En mouvement uniforme, le graphique de $x(t)$ est une droite, celui de $v(t)$ une droite horizontale et celui de $a(t)$ coïncide avec l’axe temporel ; en mouvement accéléré uniforme, $x(t)$ est une parabole, $v(t)$ une droite en pente et $a(t)$ une droite horizontale. On lit donc à partir du graphique de vitesse les instants où le point est au repos ($v = 0$), ceux où il inverse son mouvement ($v$ change de signe) et les phases à vitesse constante ( segments horizontaux). L’étape inverse, du graphique de vitesse à la position, est effectuée avec des zones.
:::

:::richiamo{titolo="Théorème fondamental de l’analyse"}
Si $f$ est continu sur $[a, b]$ et $F$ est l’un de ses primitives, alors $\displaystyle\int_a^b f(t)\,dt = F(b) - F(a)$. Pour une fonction positive, l’intégrale est la zone de la région entre le graphique et l’axe horizontal ; pour le calcul des intégrales, nous nous référons au sujet du calcul intégral dans l’analyse mathématique 1.
:::

::::teorema{#area-sotto-il-grafico-della-velocita titolo="Déplacement et aire algébrique sous la courbe de vitesse"}
Soit $v(t)$ une fonction continue sur l’intervalle $[t_1, t_2]$, avec un nombre fini de changements de signe. Ensuite, le déplacement et la distance parcourue entre $t_1$ et $t_2$ sont
$$
\Delta x = \int_{t_1}^{t_2} v(t)\,dt ,
\qquad
d = \int_{t_1}^{t_2} |v(t)|\,dt .
$$
Dans le graphique de vitesse, le déplacement est la zone signée entre le graphique et l’axe temporel, dans laquelle les parties au-dessus de l’axe comptent positivement et celles au-dessous de négativement ; la distance parcourue est la somme des zones prises avec un signe positif. De la même façon, la variation de vitesse est la zone signée sous le graphique d’accélération, $\Delta v = \displaystyle\int_{t_1}^{t_2} a(t)\,dt$. Lorsque le graphique de $v(t)$ se compose de segments droits, les zones sont des triangles, des rectangles et des trapèzes, et elles sont calculées avec la géométrie élémentaire. Pour la fonction de position $x(t) = 4t - t^2$, dont la vitesse est $v(t) = 4 - 2t$, entre $0$ et $3\,\mathrm{s}$, on obtient $\Delta x = 3\,\mathrm{m}$ et $d = 5\,\mathrm{m}$, en accord avec $x(3) - x(0) = 3\,\mathrm{m}$.

::grafico{f="4-2*x+0*sqrt(x*(3-x))" area="4-2*x;0;0;2|0;4-2*x;2;3" xmin=-1 xmax=4 ymin=-3 ymax=5 nomi="t,v" titolo="Pour $v(t) = 4 - 2t$ entre $0$ et $3\,\mathrm{s}$, le triangle au-dessus de l’axe a la zone $4$ et celui au-dessous a la zone $1$ : le déplacement est $4 - 1 = 3\,\mathrm{m}$, la distance parcourue $4 + 1 = 5\,\mathrm{m}$"}

:::dimostrazione
Comme $\dfrac{dx}{dt} = v$, la fonction de position est une primitive de la vitesse, et par le **théorème fondamental du calcul** $\displaystyle\int_{t_1}^{t_2} v(t)\,dt = x(t_2) - x(t_1) = \Delta x$. Pour la distance, $[t_1, t_2]$ est divisé en intervalles dans lesquels $v$ ne change pas de signe. Dans chacun d’eux, le point ne inverse pas son mouvement, de sorte que la distance parcourue est la valeur absolue du déplacement, c’est-à-dire $\left|\displaystyle\int v\,dt\right| = \displaystyle\int |v|\,dt$ ; le résumé des intervalles donne la deuxième formule. La formule pour $\Delta v$ est prouvée de la même manière, car $v$ est une primitive de $a$.
:::
::::

:::esempio{titolo="Distance parcourue par un ascenseur"}
Un ascenseur commence à partir du repos, accélère uniformément pour $2{,}0\,\mathrm{s}$ jusqu’à $3{,}0\,\mathrm{m/s}$, augmente à vitesse constante pour $6{,}0\,\mathrm{s}$ puis ralentit uniformément jusqu’à ce qu’il s’arrête dans $2{,}0\,\mathrm{s}$. Le graphique de vitesse relie un trapèze à l’axe temporel, et la distance parcourue est sa zone : $3{,}0\,\mathrm{m}$ dans la première phase (triangle), $18\,\mathrm{m}$ dans la seconde (rectangle) et $3{,}0\,\mathrm{m}$ dans la troisième, $24\,\mathrm{m}$ au total. Les accélérations des trois phases sont les pentes des trois segments, à savoir $1{,}5\,\mathrm{m/s^2}$, $0$ et $-1{,}5\,\mathrm{m/s^2}$.

::grafico{f="min(1.5*x,3,1.5*(10-x))+0*sqrt(x*(10-x))" area="min(1.5*x,3,1.5*(10-x));0;0;10" xmin=-2 xmax=12 ymin=-1 ymax=4 nomi="t,v" titolo="Vitesse de l’ascenseur en $\mathrm{m/s}$ en fonction du temps en secondes. L’aire du trapèze, $3 + 18 + 3 = 24$, donne la distance parcourue en mètres"}

:::

## De l’accélération à la loi horaire

::::teorema{#integrazione-della-legge-oraria titolo="Détermination de la position à partir de l’accélération"}
Soit $a(t)$ soit continu et que $x_0$ et $v_0$ soient la position et la vitesse à l’instant $t_0$. Alors le mouvement est déterminé de façon unique, et pour chaque $t$
$$
v(t) = v_0 + \int_{t_0}^{t} a(s)\,ds ,
\qquad
x(t) = x_0 + \int_{t_0}^{t} v(s)\,ds .
$$
On intègre deux fois, d’abord l’accélération pour obtenir la vitesse et ensuite la vitesse pour obtenir la fonction de position, et à chaque intégration la constante est fixée par la condition initiale correspondante. Par exemple, avec $a(t) = 2t$ ($a$ en $\mathrm{m/s^2}$, $t$ en secondes), $v_0 = 1\,\mathrm{m/s}$ et $x_0 = 0$ à l’instant $t_0 = 0$, on obtient
$$
v(t) = 1 + t^2 ,
\qquad
x(t) = t + \frac{t^3}{3} ,
$$
donc à l’instant $t = 3\,\mathrm{s}$ le point est à $x = 12\,\mathrm{m}$ avec la vitesse $10\,\mathrm{m/s}$. Les équations cinématiques pour un mouvement uniformément accéléré sont le cas particulier de la constante $a$.

:::dimostrazione
La fonction $w(t) = v_0 + \displaystyle\int_{t_0}^{t} a(s)\,ds$ a une dérivée $a(t)$ par le **théorème fondamental du calcul** et est égale à $v_0$ à $t_0$. La différence $v(t) - w(t)$ a donc une dérivée zéro et est zéro à $t_0$, donc elle est identiquement zéro et $v = w$. Le même raisonnement appliqué à la fonction position, qui a dérivée $v$ et égale $x_0$ à $t_0$, donne la deuxième formule. En particulier, deux mouvements avec la même accélération et les mêmes conditions initiales coïncident.
:::
::::

:::osservazione{#condizioni-iniziali titolo="Conditions initiales"}
Deux points avec la même accélération peuvent commencer à partir de positions différentes avec des vitesses différentes, et ensuite ils ont des fonctions de position différentes. Pour déterminer la fonction de position, il faut donc spécifier deux quantités en plus de l’accélération : la position $x_0$ et la vitesse $v_0$ à un $t_0$ instantané, appelé **conditions initiales**. En dynamique, l’accélération est déterminée par les forces à travers la seconde loi de Newton, et le mouvement est obtenu en intégrant aux conditions initiales (nous nous référons au sujet des lois de Newton). Lorsque l’accélération est connue comme une fonction du temps, deux intégrales définies suffisent ; lorsqu’elle dépend de la vitesse ou de la position, des équations différentielles sont utilisées.
:::

## Accélération dépendant de la vitesse

:::richiamo{titolo="Équations différentielles à variables séparables"}
Si $f$ est continu et $f(v_0) \neq 0$, la solution de l’équation $\dfrac{dv}{dt} = f(v)$ avec $v(t_0) = v_0$ satisfait, tant que $f(v)$ ne disparaît pas, l’égalité $\displaystyle\int_{v_0}^{v} \frac{du}{f(u)} = t - t_0$. Pour la théorie, nous nous référons au sujet des équations différentielles dans l’analyse mathématique 1.
:::

::::teorema{#accelerazione-proporzionale-alla-velocita titolo="Mouvement à accélération proportionnelle à la vitesse"}
Soit $a = -k\,v$ avec la constante $k > 0$, et soit $x_0$ et $v_0$ la position et la vitesse à l’instant $t = 0$. Alors
$$
v(t) = v_0\,e^{-k t} ,
\qquad
x(t) = x_0 + \frac{v_0}{k}\left(1 - e^{-k t}\right) .
$$
C’est le modèle d’un corps ralenti par une traînée visqueuse, comme un bateau avec son moteur éteint ou une petite sphère se déplaçant lentement dans un liquide ; la constante $k$ est mesurée en $\mathrm{s^{-1}}$. La vitesse diminue exponentiellement et diminue de moitié toutes les $\dfrac{\ln 2}{k}$ secondes, tandis que la position tend vers $x_0 + \dfrac{v_0}{k}$ ; par conséquent, le corps voyage au total la distance finie $\dfrac{v_0}{k}$. Pour un bateau avec $v_0 = 5{,}0\,\mathrm{m/s}$ et $k = 0{,}50\,\mathrm{s^{-1}}$, la vitesse double chaque $1{,}4\,\mathrm{s}$ et la distance totale parcourue est $10\,\mathrm{m}$.

::grafico{f="5*exp(-0.5*x)+0*sqrt(x)" area="5*exp(-0.5*x);0;0;9" xmin=-1 xmax=9 ymin=-1 ymax=6 nomi="t,v" titolo="Vitesse du bateau, $v(t) = 5\,e^{-0{,}5\,t}$. L’aire sous la courbe pour l’ensemble des temps positifs vaut $\dfrac{v_0}{k} = 10\,\mathrm{m}$ et correspond à la distance totale parcourue"}

:::dimostrazione
Si $v_0 = 0$ la fonction constante $v = 0$ résout l’équation $\dfrac{dv}{dt} = -k\,v$ avec la condition initiale, et le point reste au repos. Si $v_0 \neq 0$, par l’unicité de la solution du problème de valeur initiale, la vitesse ne disparaît jamais et garde le signe de $v_0$, les variables peuvent donc être séparées :
$$
\int_{v_0}^{v} \frac{du}{u} = -\int_0^t k\,ds
\quad\Longrightarrow\quad
\ln\frac{v}{v_0} = -k\,t
\quad\Longrightarrow\quad
v(t) = v_0\,e^{-k t} .
$$
Intégrer la vitesse avec la condition $x(0) = x_0$ donne
$$
x(t) = x_0 + \int_0^t v_0\,e^{-k s}\,ds = x_0 + \frac{v_0}{k}\left(1 - e^{-k t}\right) .
$$
:::
::::

:::osservazione{#velocita-limite titolo="Vitesse limite"}
Si une accélération constante $A > 0$ est ajoutée à la traînée visqueuse, comme pour un corps tombant dans un fluide, l’accélération est $a = A - k\,v$. À partir du repos, la séparation des variables donne $\displaystyle\int_0^{v} \frac{du}{A - k\,u} = t$, c’est-à-dire $-\dfrac{1}{k}\ln\dfrac{A - k\,v}{A} = t$, et donc
$$
v(t) = \frac{A}{k}\left(1 - e^{-k t}\right) .
$$
La vitesse augmente et tend à la **vitesse limite** $v_L = \dfrac{A}{k}$, la valeur à laquelle l’accélération disparaît ; après un temps égal à quelques fois $\dfrac{1}{k}$, le mouvement est pratiquement uniforme. Pour $A = 8{,}0\,\mathrm{m/s^2}$ et $k = 2{,}0\,\mathrm{s^{-1}}$, la vitesse terminale est $4{,}0\,\mathrm{m/s}$, et après $1{,}5\,\mathrm{s}$, la vitesse a atteint $95\%$.

::grafico{f="4*(1-exp(-2*x))+0*sqrt(x)" asintoti="y=4" segmenti="1.5,0,1.5,3.8" xmin=-1 xmax=4 ymin=-1 ymax=5 nomi="t,v" titolo="Avec $a = A - k\,v$ et à partir du repos, la vitesse tend à la vitesse terminale $v_L = \dfrac{A}{k}$ ; pour $A = 8\,\mathrm{m/s^2}$ et $k = 2\,\mathrm{s^{-1}}$, on a $v_L = 4\,\mathrm{m/s}$"}

:::

:::osservazione{#accelerazione-funzione-della-posizione titolo="Accélération en fonction de la position"}
Lorsque l’accélération est donnée en fonction de la position, $a = a(x)$, ou la vitesse est nécessaire en fonction de la position, la règle de la chaîne est utilisée. Si le point ne retourne pas son mouvement, la vitesse peut être considérée comme une fonction de $x$, et
$$
a = \frac{dv}{dt} = \frac{dv}{dx}\,\frac{dx}{dt} = v\,\frac{dv}{dx} = \frac{d}{dx}\left(\frac{1}{2}\,v^2\right) .
$$
L’intégration entre $x_0$ et $x$ donne
$$
\frac{1}{2}\,v^2 - \frac{1}{2}\,v_0^2 = \int_{x_0}^{x} a(\xi)\,d\xi ,
$$
qui pour la constante $a$ est la relation $v^2 = v_0^2 + 2a\,(x - x_0)$ de mouvement uniformément accéléré. Multipliée par la masse, la même égalité est le théorème du travail-énergie, pour lequel nous nous référons au sujet du travail et de l’énergie. Avec $a = -c\,v^2$ et $v > 0$, on obtient $v\,\dfrac{dv}{dx} = -c\,v^2$, c’est-à-dire $\dfrac{dv}{dx} = -c\,v$, et donc $v = v_0\,e^{-c\,(x - x_0)}$.
:::
