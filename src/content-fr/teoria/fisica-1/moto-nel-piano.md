---
titolo: "Mouvement dans le plan, projectiles et mouvement circulaire"
sommario: "Vecteurs position, vitesse et accélération dans le plan. Étude du mouvement d’un projectile et des mouvements circulaires uniformes ou non uniformes. Effet d’un changement de référentiel en translation sur la vitesse et la trajectoire."
---

## Vecteurs position, vitesse et accélération

:::definizione{#vettore-posizione titolo="Vecteur position et trajectoire"}
Dans le plan du mouvement, on fixe un repère cartésien $Oxy$ de vecteurs unitaires $\hat{\imath}$ et $\hat{\jmath}$. La position d’un point matériel $P$ à l’instant $t$ est donnée par le **vecteur position**
$$
\vec{r}(t) = \overrightarrow{OP} = x(t)\,\hat{\imath} + y(t)\,\hat{\jmath} .
$$
La fonction $t \mapsto \vec{r}(t)$ est la **loi horaire**. Les fonctions scalaires $x(t)$ et $y(t)$ sont les lois horaires des projections de $P$ sur les deux axes. L’ensemble des positions occupées par $P$ lorsque $t$ varie constitue sa **trajectoire**. En éliminant $t$ entre $x(t)$ et $y(t)$, on obtient l’équation cartésienne de la trajectoire. Par exemple, avec $x$ et $y$ en mètres et $t$ en secondes, les relations $x = 2t$ et $y = t^2$ donnent $t = \dfrac{x}{2}$. La trajectoire est donc la parabole $y = \dfrac{x^2}{4}$.
:::

:::definizione{#velocita-media titolo="Déplacement et vitesse moyenne"}
Le **déplacement** entre les instants $t$ et $t + \Delta t$ est le vecteur $\Delta\vec{r} = \vec{r}(t + \Delta t) - \vec{r}(t)$ allant de la position initiale à la position finale. La **vitesse moyenne** sur cet intervalle est
$$
\vec{v}_m = \frac{\Delta\vec{r}}{\Delta t} ,
$$
un vecteur parallèle et pointant dans la même direction que le déplacement, mesuré en $\mathrm{m/s}$. Le déplacement dépend uniquement des positions initiale et finale, de sorte que sa norme est généralement inférieure à la longueur de la trajectoire parcourue. Après une révolution complète sur un cercle, le déplacement est nul, et donc la vitesse moyenne est également nulle.
:::

:::definizione{#velocita-istantanea titolo="Vitesse instantanée"}
La **vitesse** au temps $t$ est la limite de la vitesse moyenne comme $\Delta t \to 0$, c’est-à-dire la dérivée du vecteur de position :
$$
\vec{v}(t) = \lim_{\Delta t \to 0} \frac{\Delta\vec{r}}{\Delta t} = \frac{d\vec{r}}{dt} = \frac{dx}{dt}\,\hat{\imath} + \frac{dy}{dt}\,\hat{\jmath} .
$$
Comme $\Delta t$ tend vers zéro la direction de l’accord $\Delta\vec{r}$ tend à celle de la droite tangente, la vitesse est donc **tangent à la trajectoire** au point occupé et les points dans la direction du mouvement. La norme $v = |\vec{v}| = \sqrt{v_x^2 + v_y^2}$ est la vitesse, c’est-à-dire la dérivée temporelle de la longueur de l’arc parcourue. Pour $\vec{r}(t) = 2t\,\hat{\imath} + t^2\,\hat{\jmath}$ on a $\vec{v}(t) = 2\,\hat{\imath} + 2t\,\hat{\jmath}$, et à la fois $t = 1\,\mathrm{s}$ la vitesse a norme $\sqrt{8}\,\mathrm{m/s} \approx 2{,}83\,\mathrm{m/s}$.

::grafico{f="x^2/4" vettori="0,0,2,1,r(t);0,0,4,4,r(t+Δt);2,1,4,4,Δr;2,1,3.2,2.2,v" punti="2,1,pieno;4,4,pieno" xmin=-0.6 xmax=5 ymin=-0.6 ymax=5 uguale=1 titolo="Sur la trajectoire $y = \dfrac{x^2}{4}$, le déplacement $\Delta\vec{r}$ est l’accord entre les positions aux moments $t = 1\,\mathrm{s}$ et $t = 2\,\mathrm{s}$ ; la vitesse $\vec{v}$ à $(2, 1)$ est tangente à la trajectoire"}

:::

:::richiamo{titolo="Dérivée d’un vecteur"}
Si $\vec{r}(t) = x(t)\,\hat{\imath} + y(t)\,\hat{\jmath}$, avec unité fixe vecteurs $\hat{\imath}$ et $\hat{\jmath}$ et composantes différenciables, alors $\dfrac{d\vec{r}}{dt} = \dfrac{dx}{dt}\,\hat{\imath} + \dfrac{dy}{dt}\,\hat{\jmath}$, c’est-à-dire, on distingue composant par composant. Pour les règles de dérivation, voir le sujet sur les dérivées dans l’analyse mathématique 1, et pour la dérivée d’un vecteur, voir le sujet sur les quantités physiques et les vecteurs.
:::

:::definizione{#accelerazione titolo="Accélération"}
L’**accélération moyenne** sur l’intervalle $[t, t + \Delta t]$ est $\vec{a}_m = \dfrac{\Delta\vec{v}}{\Delta t}$, et l’**accélération** au temps $t$ est la dérivée de la vitesse :
$$
\vec{a}(t) = \frac{d\vec{v}}{dt} = \frac{d^2\vec{r}}{dt^2} = \frac{dv_x}{dt}\,\hat{\imath} + \frac{dv_y}{dt}\,\hat{\jmath} ,
$$
mesurée en $\mathrm{m/s^2}$. L’accélération enregistre chaque changement de vecteur de vitesse, tant en valeur absolue que dans la direction ; par conséquent, un point qui se déplace le long d’une courbe à vitesse constante a une accélération non nulle. Pour $\vec{r}(t) = 2t\,\hat{\imath} + t^2\,\hat{\jmath}$, on obtient $\vec{a} = 2\,\hat{\jmath}\ \mathrm{m/s^2}$, la constante, tandis que la vitesse change à la fois en valeur absolue et en direction.
:::

:::osservazione{#indipendenza-dei-moti titolo="Mouvements des projections"}
Comme les dérivées sont calculés composante par composante, les relations $v_x = \dfrac{dx}{dt}$ et $a_x = \dfrac{dv_x}{dt}$ ne concernent que des quantités le long de l’axe $x$, et les mêmes positions le long de l’axe $y$. Par conséquent, le mouvement dans un plan équivaut à deux mouvements linéaires simultanés, celui de la projection sur $x$ et celui de la projection sur $y$, qui n’ont que du temps en commun. Sur chaque axe, les lois de la cinématique unidimensionnelle tiennent, pour laquelle voir le sujet de la cinématique dans une dimension. Le temps est la variable qui relie les deux mouvements, donc il est généralement obtenu à partir d’une équation sur un axe et substitué dans l’équation de l’autre.
:::

## Mouvement à accélération constante

::::teorema{#moto-accelerazione-costante titolo="Équations horaires à accélération constante"}
Soit $\vec{a}$ soit constant et que $\vec{r}_0$ et $\vec{v}_0$ soient la position et la vitesse au temps $t = 0$. Puis pour chaque $t$
$$
\vec{v}(t) = \vec{v}_0 + \vec{a}\,t, \qquad \vec{r}(t) = \vec{r}_0 + \vec{v}_0\,t + \frac{1}{2}\,\vec{a}\,t^2 .
$$
Dans les composantes, il y a deux mouvements uniformément accélérés, $x(t) = x_0 + v_{0x}\,t + \dfrac{1}{2}\,a_x t^2$ et $y(t) = y_0 + v_{0y}\,t + \dfrac{1}{2}\,a_y t^2$, et sur chaque axe la relation qui n’implique pas de temps $v_x^2 = v_{0x}^2 + 2a_x\,(x - x_0)$ tient, et de même pour $y$. Les formules décrivent chaque mouvement avec une accélération constante ; le cas le plus important est le mouvement des corps près de la surface de la Terre, avec $\vec{a} = -g\,\hat{\jmath}$.

:::dimostrazione
Par définition, l’accélération $\dfrac{dv_x}{dt} = a_x$, avec la constante $a_x$. Par le **théorème fondamental du calcul**
$$
v_x(t) - v_{0x} = \int_0^t a_x\,dt' = a_x\,t ,
$$
donc $v_x(t) = v_{0x} + a_x t$. Comme $\dfrac{dx}{dt} = v_x$, l’intégration à nouveau on obtient
$$
x(t) - x_0 = \int_0^t \left( v_{0x} + a_x t' \right) dt' = v_{0x}\,t + \frac{1}{2}\,a_x t^2 .
$$
Le même calcul est valable pour la composante $y$, et la recombinaison des composantes avec les vecteurs unitaires donne les formules vectorielles. Pour la relation qui n’implique pas de temps, si $a_x \neq 0$ on obtient $t = \dfrac{v_x - v_{0x}}{a_x}$ de la loi de vitesse et le remplace dans la loi de position ; l’exécution du calcul on obtient $x - x_0 = \dfrac{v_x^2 - v_{0x}^2}{2a_x}$, qui est la revendication. Si $a_x = 0$ la relation se réduit à $v_x = v_{0x}$, ce qui est vrai.
:::
::::

:::richiamo{titolo="Théorème fondamental de l’analyse"}
Si $f$ est continu sur $[a, b]$ et $F$ est une primitive de celui-ci, c’est-à-dire $F' = f$, puis $\displaystyle\int_a^b f(t)\,dt = F(b) - F(a)$. Voir le sujet sur les intégrales dans l’analyse mathématique 1.
:::

:::osservazione{#forma-della-traiettoria titolo="Forme de la trajectoire"}
Avec une accélération constante non nulle, la trajectoire est un segment de ligne ou un arc d’une parabole. Si $\vec{v}_0$ est nul ou parallèle à $\vec{a}$, le mouvement se fait le long de la droite passant par le point initial avec la direction de $\vec{a}$, et c’est un mouvement linéaire uniformément accéléré. Si $\vec{v}_0$ et $\vec{a}$ ne sont pas parallèles, l’axe $y$ est choisi parallèlement à $\vec{a}$ ; alors $a_x = 0$ et $v_{0x} \neq 0$, donc $x$ est une fonction linéaire de $t$ et $y$ une fonction quadratique. Résoudre $t$ de $x$ et remplacer $y$ s’avère être un polynôme quadratique dans $x$, donc la trajectoire est une **Parabole** avec axe parallèle à $\vec{a}$. Le mouvement projectile est le principal exemple de cette affaire.
:::

## Mouvement d’un projectile

:::definizione{#moto-del-proiettile titolo="Mouvement d’un projectile"}
Le **mouvement d’un projectile** est le mouvement d’un corps lancé près de la surface de la Terre selon les hypothèses suivantes : le corps peut être traité comme une particule ponctuelle, la résistance de l’air est négligeable et l’accélération gravitationnelle $\vec{g}$ est constante, dirigée vers le bas et de norme $g = 9{,}81\,\mathrm{m/s^2}$. La dernière hypothèse est acceptable lorsque les distances parcourues sont faibles par rapport au rayon de la Terre. L’axe $x$ est choisi horizontalement dans la direction du lancement, l’axe $y$ vertical et pointant vers le haut, et l’origine au point de lancement. La vitesse initiale $\vec{v}_0$ a une norme $v_0$ et forme l’angle $\theta$ avec l’horizontale, donc
$$
v_{0x} = v_0\cos\theta, \qquad v_{0y} = v_0\sin\theta ,
$$
et l’accélération est $\vec{a} = -g\,\hat{\jmath}$ à chaque instant du vol, en montant comme en descendant.
:::

:::teorema{#leggi-orarie-del-proiettile titolo="Équations horaires du projectile"}
Selon les hypothèses du mouvement projectile, avec le lancement de l’origine au moment $t = 0$, la cale suivante :
$$
x(t) = v_0\cos\theta\; t, \qquad y(t) = v_0\sin\theta\; t - \frac{1}{2}\,g\,t^2 ,
$$
$$
v_x(t) = v_0\cos\theta, \qquad v_y(t) = v_0\sin\theta - g\,t .
$$
Les formules suivent des **équations cinématiques avec accélération constante** avec $a_x = 0$ et $a_y = -g$. La projection horizontale se déplace avec un mouvement linéaire uniforme, la projection verticale avec un mouvement accéléré uniforme, comme un corps lancé verticalement avec une vitesse $v_0\sin\theta$. Par conséquent, la composante horizontale de la vitesse reste constante tout au long du vol, tandis que la composante verticale diminue de $9{,}81\,\mathrm{m/s}$ toutes les secondes.

::grafico{curve="6*t,8*t-4.905*t^2,0,1.631" vettori="0,0,1.5,2,v₀;4.893,3.262,6.393,3.262,v;9.786,0,11.286,-2,v" segmenti="4.893,0,4.893,3.262" punti="4.893,3.262,pieno;9.786,0,pieno" etichette="4.3,1.5,H" xmin=-0.8 xmax=12 ymin=-2.6 ymax=4.4 uguale=1 titolo="Projectile avec $v_{0x} = 6\,\mathrm{m/s}$ et $v_{0y} = 8\,\mathrm{m/s}$, vitesses tirées à l’échelle : la composante horizontale reste constante, la composante verticale disparaît au point le plus élevé et devient négative"}

:::

::::teorema{#traiettoria-parabolica titolo="Trajectoire parabolique"}
Selon les hypothèses du mouvement projectile, avec $-\dfrac{\pi}{2} < \theta < \dfrac{\pi}{2}$, la trajectoire est la parabole
$$
y = \tan\theta\; x - \frac{g}{2\,v_0^2\cos^2\theta}\; x^2 ,
$$
avec axe vertical et concave vers le bas. L’équation donne la hauteur du projectile en fonction de la distance horizontale par rapport au point de lancement, sans utiliser le temps comme variable intermédiaire ; par conséquent, elle sert à déterminer si le projectile permet de dégager un obstacle ou d’atteindre une cible avec des coordonnées données. Pour $\theta = \dfrac{\pi}{2}$, le lancement est vertical et la trajectoire est un segment de l’axe $y$.

:::dimostrazione
Comme $-\dfrac{\pi}{2} < \theta < \dfrac{\pi}{2}$, on a $\cos\theta > 0$, et de la fonction de position pour $x$ on obtient $t = \dfrac{x}{v_0\cos\theta}$. Substituer à la fonction de position pour $y$ on obtient
$$
\begin{aligned}
y &= v_0\sin\theta\,\frac{x}{v_0\cos\theta} - \frac{1}{2}\,g\,\frac{x^2}{v_0^2\cos^2\theta} \\[6pt]
&= \tan\theta\; x - \frac{g}{2\,v_0^2\cos^2\theta}\; x^2 ,
\end{aligned}
$$
qui est un polynôme quadratique dans $x$ avec un coefficient négatif de $x^2$.
:::
::::

## Hauteur maximale, durée du vol et portée

::::teorema{#altezza-massima titolo="Hauteur maximale"}
Sous les hypothèses du mouvement projectile, avec $0 < \theta \le \dfrac{\pi}{2}$, le projectile atteint le point le plus élevé de la trajectoire au moment $t_H = \dfrac{v_0\sin\theta}{g}$, et l’**hauteur maximale** au-dessus du point de lancement est
$$
H = \frac{v_0^2\sin^2\theta}{2g} .
$$
La hauteur maximale dépend uniquement de la composante verticale de la vitesse initiale, $H = \dfrac{v_{0y}^2}{2g}$, et c’est la même chose que celle obtenue en jetant le corps verticalement avec la vitesse $v_{0y}$. Pour $v_{0x} = 6\,\mathrm{m/s}$ et $v_{0y} = 8\,\mathrm{m/s}$, on obtient $t_H = 0{,}815\,\mathrm{s}$ et $H = 3{,}26\,\mathrm{m}$.

:::dimostrazione
Au point le plus élevé, la hauteur $y(t)$ a un maximum, donc sa dérivée $v_y(t) = v_0\sin\theta - g\,t$ disparaît. Cela se produit pour $t_H = \dfrac{v_0\sin\theta}{g}$, ce qui est positif parce que $\sin\theta > 0$ ; avant $t_H$ on a $v_y > 0$ et le projectile se lève, après il a $v_y < 0$ et il descend. Substituer $t_H$ à la fonction de position pour $y$ on obtient
$$
\begin{aligned}
H = y(t_H) &= v_0\sin\theta\,\frac{v_0\sin\theta}{g} - \frac{1}{2}\,g\,\frac{v_0^2\sin^2\theta}{g^2} \\[6pt]
&= \frac{v_0^2\sin^2\theta}{g} - \frac{v_0^2\sin^2\theta}{2g} = \frac{v_0^2\sin^2\theta}{2g} .
\end{aligned}
$$
:::
::::

::::teorema{#tempo-di-volo-e-gittata titolo="Durée du vol et portée"}
Selon les hypothèses du mouvement projectile, avec $0 < \theta < \dfrac{\pi}{2}$ et le point d’atterrissage à la même hauteur que le point de lancement, le **heure du vol** et l’**ensemble image**, c’est-à-dire la distance horizontale entre le point de lancement et le point d’atterrissage, sont
$$
T = \frac{2\,v_0\sin\theta}{g}, \qquad R = \frac{v_0^2\sin 2\theta}{g} .
$$
Le temps de vol est deux fois $t_H$, donc l’ascension et la descente durent la même fois et la trajectoire est symétrique sur la droite verticale à travers le point le plus élevé. Avec $v_{0x} = 6\,\mathrm{m/s}$ et $v_{0y} = 8\,\mathrm{m/s}$ on a $T = 1{,}63\,\mathrm{s}$ et $R = v_{0x}\,T = 9{,}79\,\mathrm{m}$. Les formules ne sont retenues *que* si la hauteur d’atterrissage coïncide avec la hauteur de lancement ; dans les autres cas, le temps d’atterrissage est obtenu à partir de l’équation $y(t) = y_f$, avec $y_f$ la hauteur d’atterrissage.

:::dimostrazione
Le projectile revient à la hauteur de lancement lorsque $y(t) = 0$, c’est-à-dire lorsque
$$
v_0\sin\theta\; t - \frac{1}{2}\,g\,t^2 = t \left( v_0\sin\theta - \frac{1}{2}\,g\,t \right) = 0 .
$$
La solution $t = 0$ est le temps de lancement, donc le temps d’atterrissage est $T = \dfrac{2\,v_0\sin\theta}{g}$. A ce moment la coordonnée horizontale est
$$
R = x(T) = v_0\cos\theta\,\frac{2\,v_0\sin\theta}{g} = \frac{v_0^2 \cdot 2\sin\theta\cos\theta}{g} = \frac{v_0^2\sin 2\theta}{g} ,
$$
par la **formule à double angle** $\sin 2\theta = 2\sin\theta\cos\theta$.
:::
::::

:::osservazione{#gittata-massima titolo="Portée maximale et angles complémentaires"}
Pour un $v_0$, la plage dépend de $\theta$ à $\sin 2\theta$, dont la valeur maximale est $1$ pour $2\theta = 90^\circ$. Par conséquent, le **plage maximale** est obtenu avec $\theta = 45^\circ$ et est égal à $R_{\max} = \dfrac{v_0^2}{g}$. En outre, $\sin(180^\circ - 2\theta) = \sin 2\theta$, de sorte que les angles complémentaires $\theta$ et $90^\circ - \theta$ donnent la même plage. Le lancement avec l’angle plus grand augmente et reste en vol plus longtemps, avec une plus petite composante horizontale de la vitesse. Avec $v_0 = 20\,\mathrm{m/s}$ les lancements à $30^\circ$ et à $60^\circ$ ont une portée $35{,}3\,\mathrm{m}$, tandis que le lancement à $45^\circ$ atteint $40{,}8\,\mathrm{m}$.

::grafico{curve="14.142*t,14.142*t-4.905*t^2,0,2.8832;17.3205*t,10*t-4.905*t^2,0,2.0387;10*t,17.3205*t-4.905*t^2,0,3.5312" punti="35.31,0,pieno;40.77,0,pieno" etichette="21,11.2,45°;24,5.4,30°;19.5,15.8,60°" xmin=-5 xmax=45 ymin=-2 ymax=18 uguale=1 titolo="Lancements avec $v_0 = 20\,\mathrm{m/s}$ à $30^\circ$, $45^\circ$ et $60^\circ$ : les angles complémentaires donnent la même gamme $35{,}3\,\mathrm{m}$, le lancement à $45^\circ$ va le plus loin"}

:::

## Lancers depuis une hauteur

:::osservazione{#lancio-orizzontale titolo="Lancer horizontal"}
Si la caisse est lancée horizontalement à partir d’une hauteur $h$ au-dessus du sol, l’origine est placée au sol verticalement sous le point de lancement, et les fonctions de position sont :
$$
x(t) = v_0\,t, \qquad y(t) = h - \frac{1}{2}\,g\,t^2 .
$$
Le corps frappe le sol lorsque $y = 0$, donc le **heure d’automne** et la distance horizontale parcourue sont
$$
t_c = \sqrt{\frac{2h}{g}}, \qquad d = v_0\,\sqrt{\frac{2h}{g}} .
$$
Le temps d’automne ne dépend pas de $v_0$, car dans tous les cas le mouvement vertical commence par une vitesse verticale nulle ; un corps lancé horizontalement et un corps tombé de la même hauteur au même instant frappent le sol ensemble. Au moment de l’impact $v_x = v_0$ et $v_y = -g\,t_c$, et l’angle $\beta$ de la vitesse au-dessous de l’horizontale satisfait $\tan\beta = \dfrac{|v_y|}{v_x}$. Pour $h = 20\,\mathrm{m}$ et $v_0 = 8{,}0\,\mathrm{m/s}$, on a $t_c = 2{,}02\,\mathrm{s}$ et $d = 16{,}2\,\mathrm{m}$.

::grafico{curve="8*t,20-4.905*t^2,0,2.0193" punti="0,20,pieno;4,18.774,pieno;8,15.095,pieno;12,8.964,pieno;16,0.38,pieno" segmenti="4,18.774,4,0;8,15.095,8,0;12,8.964,12,0;16,0.38,16,0;4,18.774,0,18.774;8,15.095,0,15.095;12,8.964,0,8.964" xmin=-2 xmax=18 ymin=-3 ymax=24 uguale=1 titolo="Lancement horizontal de $h = 20\,\mathrm{m}$ avec $v_0 = 8{,}0\,\mathrm{m/s}$, positions toutes les $0{,}5\,\mathrm{s}$ : les déplacements horizontaux sont égaux, les verticaux grandissent avec le temps"}

:::

:::osservazione{#lancio-da-quota titolo="Lancer sous un angle quelconque depuis une hauteur"}
Si le point d’atterrissage est à une hauteur $y_f$ différente de la hauteur de lancement $y_0$, les formules pour le temps de vol et la plage ne s’appliquent pas. Le temps d’atterrissage est obtenu en résolvant l’équation du second degré
$$
y_0 + v_0\sin\theta\; t - \frac{1}{2}\,g\,t^2 = y_f ,
$$
et la substitution de la solution en $x(t)$ donne la distance horizontale. Si le point d’atterrissage est inférieur au point de lancement, le produit des solutions est négatif, par conséquent l’équation n’a qu’une seule solution positive, c’est-à-dire celle recherchée. Si le point d’atterrissage est plus haut et accessible, il y a deux solutions positives, et la première correspond au passage pendant la montée, la seconde au passage pendant la descente. Lorsque la distance horizontale d’une cible est connue, l’équation de la **trajectoire parabolique** donne directement la hauteur à laquelle passe le projectile.
:::

::::teorema{#velocita-e-quota titolo="Vitesse en fonction de la hauteur"}
Selon les hypothèses du mouvement projectile, si le corps commence par la hauteur $y_0$ avec la vitesse de norme $v_0$, à l’instant il est à la hauteur $y$ la norme de sa vitesse est
$$
v = \sqrt{v_0^2 - 2g\,(y - y_0)} ,
$$
Quelle que soit la direction du lancement. La norme de la vitesse dépend donc uniquement de la différence de hauteur. Un corps lancé de $h = 20\,\mathrm{m}$ avec $v_0 = 8{,}0\,\mathrm{m/s}$ atteint le sol avec $v = \sqrt{64 + 2 \cdot 9{,}81 \cdot 20}\,\mathrm{m/s} = 21{,}4\,\mathrm{m/s}$, tant dans le lancement horizontal que dans toute autre direction. La même relation se retrouve dans la conservation de l’énergie mécanique, pour laquelle on voit le sujet du travail et de l’énergie.

:::dimostrazione
La composante horizontale de la vitesse est constante, $v_x = v_{0x}$. Pour la composante vertical, la relation des **équations cinématiques avec accélération constante** qui n’implique pas de temps tient avec $a_y = -g$, c’est-à-dire $v_y^2 = v_{0y}^2 - 2g\,(y - y_0)$. Ajouter les carrés des composantes obtenus
$$
v^2 = v_x^2 + v_y^2 = v_{0x}^2 + v_{0y}^2 - 2g\,(y - y_0) = v_0^2 - 2g\,(y - y_0) ,
$$
D’où la revendication suit en prenant la racine carrée.
:::
::::

## Mouvement circulaire uniforme

:::definizione{#posizione-angolare titolo="Position angulaire et abscisse curviligne"}
Un point se déplace en **mouvement circulaire** si sa trajectoire est un cercle. Avec l’origine au centre et au rayon $R$, la position du point est donnée par l’angle $\theta(t)$ que le vecteur de position forme avec l’axe $x$, mesuré en radians et positif dans le sens antihoraire :
$$
\vec{r}(t) = R\cos\theta(t)\,\hat{\imath} + R\sin\theta(t)\,\hat{\jmath} .
$$
La longueur de l’arc entre l’axe $x$ et le point est les **coordonnées de longueur d’arc** $s = R\,\theta$ ; la relation tient parce que la mesure radienne d’un angle est le rapport de l’arc au rayon. Ainsi, un point sur un cercle de rayon $2\,\mathrm{m}$ qui tourne par $1\,\mathrm{rad}$ voyage un arc de $2\,\mathrm{m}$.

::grafico{curve="2*cos(t),2*sin(t),0,1;2*cos(t),2*sin(t),1,6.29" segmenti="0,0,2,0;0,0,1.081,1.683" punti="1.081,1.683,pieno,P" etichette="0.45,0.18,θ;2.02,1.08,s;0.2,1.05,R" xmin=-2.6 xmax=2.8 ymin=-2.6 ymax=2.6 uguale=1 titolo="La position angulaire $\theta$ localise le point $P$ sur le cercle de rayon $R$, et l’arc coloré a la longueur $s = R\,\theta$"}

:::

:::definizione{#velocita-angolare titolo="Vitesse angulaire"}
La **vitesse angulaire** est la dérivée de la position angulaire,
$$
\omega = \frac{d\theta}{dt} ,
$$
mesurée en $\mathrm{rad/s}$. Pour les mouvements dans le sens antihoraire $\omega > 0$ et, en différenciant $s = R\,\theta$, la vitesse est $v = \dfrac{ds}{dt} = \omega R$ ; pour les mouvements dans le sens horaire $\omega < 0$ et $v = |\omega|\,R$. Le mouvement circulaire s’appelle **uniforme** si $\omega$ est constant ; dans ce cas, $\theta(t) = \theta_0 + \omega\,t$, et le point voyage des arcs égaux en temps égaux. Tous les points d’un disque rotatif rigide ont la même vitesse angulaire, tandis que leur vitesse augmente proportionnellement à la distance de l’axe.
:::

:::definizione{#periodo-e-frequenza titolo="Période et fréquence"}
En mouvement circulaire uniforme, la **période** $T$ est le temps nécessaire pour effectuer une révolution, et la **fréquence** $f$ est le nombre de révolutions effectuées en une seconde :
$$
T = \frac{2\pi}{\omega} = \frac{2\pi R}{v}, \qquad f = \frac{1}{T} = \frac{\omega}{2\pi} .
$$
La fréquence est mesurée en hertz, avec $1\,\mathrm{Hz} = 1\,\mathrm{s^{-1}}$ ; en révolutions d’ingénierie par minute sont également utilisés, et une révolution par minute correspond à $\dfrac{1}{60}\,\mathrm{Hz}$. Un point $0{,}50\,\mathrm{m}$ de l’axe d’une roue qui complète une révolution en $2{,}0\,\mathrm{s}$ a $f = 0{,}50\,\mathrm{Hz}$, $\omega = \pi\,\mathrm{rad/s} \approx 3{,}14\,\mathrm{rad/s}$ et $v = \omega R = 1{,}57\,\mathrm{m/s}$.
:::

::::teorema{#accelerazione-centripeta titolo="Accélération centripète"}
En mouvement circulaire uniforme du rayon $R$ et de la vitesse angulaire $\omega$, l’accélération est dirigée à chaque instant vers le centre du cercle et a une norme
$$
a_n = \omega^2 R = \frac{v^2}{R} .
$$
Sous forme vectorielle, avec l’origine au centre, $\vec{a} = -\omega^2\,\vec{r}$. Cette accélération s’appelle **accélération centripète**. L’amplitude de la vitesse reste constante et l’accélération mesure la vitesse de rotation de la vitesse. Pour la roue qui complète une révolution en $2{,}0\,\mathrm{s}$, à $0{,}50\,\mathrm{m}$ de l’axe on a $a_n = \pi^2 \cdot 0{,}50\,\mathrm{m/s^2} = 4{,}93\,\mathrm{m/s^2}$. Un corps se déplace en mouvement circulaire uniforme seulement si la force nette agissant sur elle est dirigée vers le centre, et pour cet aspect voir le sujet sur les lois de Newton.

::grafico{curve="2*cos(t),2*sin(t),0,6.29" vettori="1.732,1,1.032,2.212,v;1.732,1,0.693,0.4,a" segmenti="0,0,1.732,1" punti="1.732,1,pieno,P;0,0,pieno" xmin=-2.6 xmax=2.8 ymin=-2.6 ymax=2.6 uguale=1 titolo="En mouvement circulaire uniforme, la vitesse est tangente au cercle et l’accélération est dirigée le long du rayon vers le centre"}

:::dimostrazione
Définissez $\varphi(t) = \omega t + \theta_0$, de sorte que la fonction de position soit $\vec{r}(t) = R\cos\varphi\,\hat{\imath} + R\sin\varphi\,\hat{\jmath}$. La différence entre les composantes et la règle de chaîne est obtenue
$$
\vec{v}(t) = -\omega R\sin\varphi\,\hat{\imath} + \omega R\cos\varphi\,\hat{\jmath} ,
$$
qui a une norme $|\omega|\,R$ et est orthogonale à $\vec{r}$, puisque $\vec{r} \cdot \vec{v} = -\omega R^2\cos\varphi\sin\varphi + \omega R^2\sin\varphi\cos\varphi = 0$. La différenciation de nouveau on obtient
$$
\vec{a}(t) = -\omega^2 R\cos\varphi\,\hat{\imath} - \omega^2 R\sin\varphi\,\hat{\jmath} = -\omega^2\,\vec{r}(t) .
$$
$\vec{a}$ pointe donc en face de $\vec{r}$, c’est-à-dire vers le centre, et sa norme est $\omega^2 R$. Comme $v = |\omega|\,R$, on a aussi $\omega^2 R = \dfrac{v^2}{R}$.
:::
::::

:::richiamo{titolo="Dérivée des fonctions composées avec le sinus et le cosinus"}
Par la règle de la chaîne, $\dfrac{d}{dt}\cos(\omega t + \theta_0) = -\omega\sin(\omega t + \theta_0)$ et $\dfrac{d}{dt}\sin(\omega t + \theta_0) = \omega\cos(\omega t + \theta_0)$. Voir le sujet sur les dérivées dans l’analyse mathématique 1.
:::

## Mouvement circulaire non uniforme

:::definizione{#accelerazione-angolare titolo="Accélération angulaire"}
Si la vitesse angulaire varie avec le temps, le mouvement circulaire est **non uniforme** et l’**accélération angulaire** est
$$
\alpha = \frac{d\omega}{dt} = \frac{d^2\theta}{dt^2} ,
$$
mesurée en $\mathrm{rad/s^2}$. Si $\alpha$ est de même signe que $\omega$, la rotation s’accélère. Dans le cas contraire, elle ralentit. Un disque qui va uniformément du repos à $\omega = 12\,\mathrm{rad/s}$ dans $4{,}0\,\mathrm{s}$ a une accélération angulaire $\alpha = 3{,}0\,\mathrm{rad/s^2}$.
:::

:::teorema{#moto-circolare-uniformemente-accelerato titolo="Mouvement circulaire uniformément accéléré"}
Si $\alpha$ est constant et à l’époque $t = 0$, la position angulaire est $\theta_0$ et la vitesse angulaire est $\omega_0$, alors
$$
\begin{aligned}
\omega(t) &= \omega_0 + \alpha\,t \\[6pt]
\theta(t) &= \theta_0 + \omega_0\,t + \frac{1}{2}\,\alpha\,t^2 \\[6pt]
\omega^2 &= \omega_0^2 + 2\alpha\,(\theta - \theta_0) .
\end{aligned}
$$
Ce sont les équations cinématiques pour un mouvement linéaire uniformément accéléré avec $\theta$, $\omega$, $\alpha$ à la place de $x$, $v$, $a$, et elles sont dérivées par la même intégration que les **équations cinématiques avec accélération constante**. Le nombre de révolutions terminées est $\dfrac{\theta - \theta_0}{2\pi}$. Le disque qui commence à partir du repos avec $\alpha = 3{,}0\,\mathrm{rad/s^2}$ tourne en $4{,}0\,\mathrm{s}$ à $\dfrac{1}{2} \cdot 3{,}0 \cdot 4{,}0^2\,\mathrm{rad} = 24\,\mathrm{rad}$, c’est-à-dire en tours $3{,}8$.
:::

::::teorema{#accelerazione-tangenziale-e-normale titolo="Accélérations tangentielle et centripète"}
Considérer un point en mouvement circulaire du rayon $R$ dans le sens antihoraire, avec une vitesse angulaire $\omega(t) > 0$ et une accélération angulaire $\alpha(t)$. En dénotant par $\hat{u}_t$ le vecteur tangent unitaire dans la direction du mouvement et par $\hat{u}_n$ le vecteur unitaire dirigé du point vers le centre, l’accélération est
$$
\vec{a} = a_t\,\hat{u}_t + a_n\,\hat{u}_n, \qquad a_t = \frac{dv}{dt} = \alpha R, \qquad a_n = \frac{v^2}{R} = \omega^2 R ,
$$
et sa norme est $|\vec{a}| = \sqrt{a_t^2 + a_n^2}$. L’**accélération tangentielle** $a_t$ mesure le changement de l’amplitude de la vitesse, l’**accélération centripète** $a_n$ le changement de direction. Pour un point à $R = 0{,}40\,\mathrm{m}$ de l’axe, à l’instant où $\omega = 5{,}0\,\mathrm{rad/s}$ et $\alpha = 2{,}0\,\mathrm{rad/s^2}$, on a $a_t = 0{,}80\,\mathrm{m/s^2}$, $a_n = 10\,\mathrm{m/s^2}$ et $|\vec{a}| = 10{,}0\,\mathrm{m/s^2}$.

::grafico{curve="2*cos(t),2*sin(t),0,6.29" vettori="1,1.732,0.221,2.182,aₜ;1,1.732,0.25,0.433,aₙ;1,1.732,-0.529,0.883,a" segmenti="0.221,2.182,-0.529,0.883;0.25,0.433,-0.529,0.883" punti="1,1.732,pieno;0,0,pieno" xmin=-2.6 xmax=2.8 ymin=-2.6 ymax=2.6 uguale=1 titolo="Dans un mouvement circulaire accéléré dans le sens inverse des aiguilles d’une montre, l’accélération $\vec{a}$ est la somme de la composante tangentielle $a_t$ et de la composante centripète $a_n$"}

:::dimostrazione
Avec l’origine au centre, le vecteur d’unité radiale est $\hat{u}_r = \cos\theta\,\hat{\imath} + \sin\theta\,\hat{\jmath}$, donc $\hat{u}_n = -\hat{u}_r$, et le vecteur tangent d’unité dans le sens antihoraire est $\hat{u}_t = -\sin\theta\,\hat{\imath} + \cos\theta\,\hat{\jmath}$. La différenciation de $\vec{r} = R\,\hat{u}_r$, avec la constante $R$ et $\theta = \theta(t)$, on obtient $\vec{v} = R\,\omega\,\hat{u}_t = v\,\hat{u}_t$. La différenciation du produit $v\,\hat{u}_t$ a
$$
\vec{a} = \frac{dv}{dt}\,\hat{u}_t + v\,\frac{d\hat{u}_t}{dt} ,
$$
et par la règle de la chaîne
$$
\frac{d\hat{u}_t}{dt} = -\omega\cos\theta\,\hat{\imath} - \omega\sin\theta\,\hat{\jmath} = -\omega\,\hat{u}_r = \omega\,\hat{u}_n ,
$$
donc $\vec{a} = \dfrac{dv}{dt}\,\hat{u}_t + v\,\omega\,\hat{u}_n$. Enfin, à partir de $v = \omega R$, il s’ensuit que $\dfrac{dv}{dt} = \alpha R$ et $v\,\omega = \omega^2 R = \dfrac{v^2}{R}$. Puisque $\hat{u}_t$ et $\hat{u}_n$ sont orthogonaux, la norme suit celle du théorème pythagore.
:::
::::

:::osservazione{#raggio-di-curvatura titolo="Composantes intrinsèques sur une trajectoire quelconque"}
La décomposition tient pour chaque trajectoire plane régulière, et à chaque point on a $\vec{a} = \dfrac{dv}{dt}\,\hat{u}_t + \dfrac{v^2}{\rho}\,\hat{u}_n$, où $\rho$ est le **rayon de courbure**, c’est-à-dire le rayon du cercle qui correspond le mieux à la trajectoire près du point, et $\hat{u}_n$ est dirigé vers le centre de ce cercle. En général, les valeurs $a_t$ et $a_n$ sont calculées en projetant $\vec{a}$ sur la direction de $\vec{v}$, avec $a_t = \dfrac{\vec{a} \cdot \vec{v}}{v}$ et $a_n = \sqrt{|\vec{a}|^2 - a_t^2}$, puis $\rho = \dfrac{v^2}{a_n}$. Au point le plus élevé de la trajectoire d’un projectile, la vitesse est horizontale et égale $v_{0x}$, alors que l’accélération $g$ est verticale et donc entièrement centripète ; ainsi, au point $\rho = \dfrac{v_{0x}^2}{g}$, qui pour $v_{0x} = 6{,}0\,\mathrm{m/s}$ est égale $3{,}67\,\mathrm{m}$.
:::

## Mouvement relatif et transformations de Galilée

:::definizione{#sistemi-in-moto-relativo titolo="Référentiels en mouvement relatif"}
La position, la vitesse et la trajectoire d’un point dépendent du **référentiel** de l’observateur. Considérer deux référentiels, $S$ avec origine $O$ et axes $x$, $y$ et $S'$ avec origine $O'$ et axes $x'$, $y'$. $S'$ est dit être en **mouvement de translation** par rapport à $S$ si ses axes restent parallèles à ceux de $S$ ; la vitesse $\vec{V}$ de la $O'$ d’origine mesurée en $S$ est appelée **vitesse du référentiel mobile**. La voiture d’un train sur une voie droite et la plate-forme de la gare sont deux référentiels de ce type, et un passager assis est au repos dans le référentiel de la voiture et en mouvement dans le référentiel de la plate-forme.
:::

::::teorema{#trasformazioni-di-galileo titolo="Transformations de Galilée"}
Soit $S'$ en mouvement translationnel par rapport à $S$ avec vitesse constante $\vec{V}$, et laissez les origines coïncider au temps $t = 0$. Puis un point $P$ qui dans $S'$ a le vecteur de position $\vec{r}\,'$ a dans $S$ le vecteur de position
$$
\vec{r} = \vec{r}\,' + \vec{V}\,t, \qquad t = t' .
$$
Si $\vec{V}$ est dirigé le long de l’axe $x$, dans les composantes, les transformations sont $x = x' + V t$ et $y = y'$. L’égalité $t = t'$ exprime l’hypothèse que le temps circule de la même manière pour les deux observateurs ; l’hypothèse est satisfaite d’une très bonne approximation pour les vitesses petites par rapport à la vitesse de la lumière, tandis que pour les vitesses comparables les transformations galiliennes sont remplacées par celles de la relativité spéciale.

::grafico{vettori="0,0,3,1,V t;0,0,6,3.5,r;3,1,6,3.5,r'" segmenti="3,1,7.6,1;3,1,3,4.6" punti="6,3.5,pieno,P" etichette="7.35,0.62,x';2.55,4.45,y';2.45,0.62,O'" xmin=-0.5 xmax=8 ymin=-0.5 ymax=5 uguale=1 titolo="Le point $P$ a la position $\vec{r}$ dans le référentiel $S$ et $\vec{r}\,'$ dans le référentiel $S'$, dont l’origine a déplacé par $\vec{V}\,t$, donc $\vec{r} = \vec{r}\,' + \vec{V}\,t$"}

:::dimostrazione
Par la règle tip-to-tail pour l’addition vectoriel on a $\overrightarrow{OP} = \overrightarrow{OO'} + \overrightarrow{O'P}$. Le vecteur $\overrightarrow{O'P}$ est la position de $P$ dans $S'$, c’est-à-dire $\vec{r}\,'$, car les axes des deux référentiels sont parallèles et donc un vecteur a les mêmes composantes dans $S$ et dans $S'$. L’origine $O'$ se déplace en $S$ avec un mouvement linéaire uniforme avec une vitesse $\vec{V}$ à partir de $O$, donc $\overrightarrow{OO'} = \vec{V}\,t$ ; le remplacement de l’un d’eux obtient la revendication.
:::
::::

::::teorema{#composizione-delle-velocita titolo="Composition des vitesses"}
Selon les hypothèses des transformations galiléennes, la vitesse et l’accélération d’un point mesuré en $S$ et en $S'$ sont liées par
$$
\vec{v} = \vec{v}\,' + \vec{V}, \qquad \vec{a} = \vec{a}\,' .
$$
La vitesse relative à $S$ est la somme vectorielle de la vitesse relative à $S'$ et de la vitesse du référentiel mobile. En particulier, si $A$ et $B$ sont deux corps avec des vitesses $\vec{v}_A$ et $\vec{v}_B$, choisir $S'$ attaché à $A$ on obtient la **vitesse relative** de $B$ par rapport à $A$, $\vec{v}_{B,A} = \vec{v}_B - \vec{v}_A$. Un passager qui marche vers l’avant du train à $1{,}5\,\mathrm{m/s}$ par rapport à la voiture, tandis que le train voyage à $20\,\mathrm{m/s}$, a une vitesse $21{,}5\,\mathrm{m/s}$ par rapport aux voies ferrées.

:::dimostrazione
Différentier en ce qui concerne le temps l’égalité $\vec{r} = \vec{r}\,' + \vec{V}\,t$. Puisque $\vec{V}$ est constant et $t' = t$, on obtient $\dfrac{d\vec{r}}{dt} = \dfrac{d\vec{r}\,'}{dt} + \vec{V}$, c’est-à-dire $\vec{v} = \vec{v}\,' + \vec{V}$. La différenciation à nouveau, la dérivée de $\vec{V}$ est zéro, donc $\vec{a} = \vec{a}\,'$.
:::
::::

:::esempio{titolo="Traversée d’une rivière en bateau"}
Un bateau se dirige perpendiculairement aux berges à une vitesse de $v' = 4{,}0\,\mathrm{m/s}$ par rapport à l’eau, et le courant a une vitesse $V = 3{,}0\,\mathrm{m/s}$ parallèle aux berges. Dans le référentiel de la rive, la vitesse du bateau est de $\vec{v} = \vec{v}\,' + \vec{V}$ ; puisque les deux vecteurs sont orthogonaux, la norme est de $v = \sqrt{4{,}0^2 + 3{,}0^2}\,\mathrm{m/s} = 5{,}0\,\mathrm{m/s}$, et la direction forme avec la perpendiculaire aux rives l’angle $\varphi$ avec $\tan\varphi = \dfrac{3{,}0}{4{,}0}$, c’est-à-dire $\varphi \approx 36{,}9^\circ$. Le temps de franchissement dépend uniquement de la composante de la vitesse perpendiculaire aux berges, qui est $v'$, tandis que le courant déplace le point d’atterrissage en aval.

::grafico{vettori="0,0,0,4,v';0,4,3,4,V;0,0,3,4,v" etichette="0.25,1.5,φ" xmin=-0.8 xmax=4.2 ymin=-0.8 ymax=4.8 uguale=1 titolo="Vitesses en $\mathrm{m/s}$, avec l’axe $x$ le long du courant : la vitesse $\vec{v}$ du bateau par rapport à la rive est la somme de $\vec{v}\,'$, par rapport à l’eau, et de la vitesse $\vec{V}$ du courant"}

:::

:::osservazione{#invarianza-dell-accelerazione titolo="Invariance de l’accélération"}
Deux référentiels en mouvement translationnel uniforme par rapport à l’autre mesurent la même accélération pour chaque corps, même s’ils mesurent des vitesses et des trajectoires différentes. Une pierre lâchée par un passager sur un train en mouvement linéaire uniforme tombe verticalement dans le référentiel de la voiture et décrit un arc de parabole dans le référentiel des voies, avec la même accélération $\vec{g}$ dans les deux référentiels. Le principe de la relativité galiléenne est basé sur cette invariance, pour laquelle voir le sujet sur les lois de Newton et les référentiels d’inertie. Si $S'$ se translaté à vitesse variable, $\vec{V}(t)$, $\vec{v} = \vec{v}\,' + \vec{V}(t)$ reste en place et si l’on distingue un produit $\vec{a} = \vec{a}\,' + \dfrac{d\vec{V}}{dt}$ ; les accélérations mesurées dans les deux référentiels diffèrent alors par l’accélération du référentiel mobile.
:::
