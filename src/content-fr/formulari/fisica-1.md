---
titolo: "Formulaire de physique I"
sommario: "Formules et conditions de validité en cinématique, mouvement des projectiles, lois de Newton, travail et énergie, oscillations, chocs, dynamique du solide, gravitation, mécanique des fluides et thermodynamique."
descrizione: "Formulaire de physique I en PDF. Projectiles, lois de Newton, énergie, chocs, inertie, gravitation, théorème de Bernoulli, gaz, cycle de Carnot et entropie."
---

## Unités de mesure et vecteurs

Les définitions et les exemples sont présentés au chapitre [Grandeurs physiques, unités de mesure et vecteurs](/fr/fisica-1/grandezze-e-vettori/teoria).

:::formula{#unita-derivate titolo="Unités SI dérivées"}
$$
1\,\mathrm{N} = 1\,\mathrm{kg\cdot m/s^2},
\qquad
1\,\mathrm{J} = 1\,\mathrm{N\cdot m},
\qquad
1\,\mathrm{W} = 1\,\mathrm{J/s},
\qquad
1\,\mathrm{Pa} = 1\,\mathrm{N/m^2}
$$
$$
1\,\frac{\mathrm{km}}{\mathrm{h}} = \frac{1}{3{,}6}\,\frac{\mathrm{m}}{\mathrm{s}},
\qquad
1\,\mathrm{L} = 10^{-3}\,\mathrm{m^3},
\qquad
1\,\frac{\mathrm{g}}{\mathrm{cm^3}} = 10^{3}\,\frac{\mathrm{kg}}{\mathrm{m^3}},
\qquad
1\,\mathrm{kWh} = 3{,}6 \cdot 10^{6}\,\mathrm{J}
$$
En mécanique, les unités de base sont le mètre, le kilogramme et la seconde. Avant de remplacer les grandeurs par leurs valeurs numériques dans une formule, on convertit toutes les données en unités du Système international.
:::

:::formula{#prefissi titolo="Préfixes"}
| Préfixe | Facteur |
| --- | --- |
| giga $\mathrm{G}$, méga $\mathrm{M}$, kilo $\mathrm{k}$ | $10^{9}$, $10^{6}$, $10^{3}$ |
| centi $\mathrm{c}$, milli $\mathrm{m}$ | $10^{-2}$, $10^{-3}$ |
| micro $\mu$, nano $\mathrm{n}$, pico $\mathrm{p}$ | $10^{-6}$, $10^{-9}$, $10^{-12}$ |

Un exposant s’applique également au préfixe, de sorte que $1\,\mathrm{cm^2} = 10^{-4}\,\mathrm{m^2}$ et $1\,\mathrm{cm^3} = 10^{-6}\,\mathrm{m^3}$.
:::

:::formula{#analisi-dimensionale titolo="Analyse dimensionnelle"}
$$
[v] = [L\,T^{-1}],
\qquad
[a] = [L\,T^{-2}],
\qquad
[F] = [M\,L\,T^{-2}],
\qquad
[E] = [M\,L^{2}\,T^{-2}]
$$
Dans une relation physique correcte, les deux membres ont la même dimension. On ne peut additionner que des termes de même dimension et l’argument de $\sin$, $\cos$, $\exp$ ou $\ln$ doit être sans dimension. Une formule homogène peut néanmoins comporter un coefficient numérique erroné.
:::

:::formula{#cifre-significative titolo="Chiffres significatifs"}
$$
(3{,}0 \cdot 10^{8}) \cdot (2{,}0 \cdot 10^{-3}) = 6{,}0 \cdot 10^{5},
\qquad
12{,}52 + 1{,}3 = 13{,}8
$$
Pour un produit ou un quotient, le résultat comporte autant de chiffres significatifs que la donnée qui en comporte le moins. Pour une somme ou une différence, le résultat comporte autant de décimales que la donnée qui en comporte le moins.
:::

:::formula{#componenti-cartesiane-e-polari titolo="Composantes cartésiennes, coordonnées polaires et addition de vecteurs"}
$$
A_x = A\cos\theta,
\qquad
A_y = A\sin\theta
$$
$$
A = \sqrt{A_x^2 + A_y^2 + A_z^2},
\qquad
\tan\theta = \frac{A_y}{A_x}
$$
$$
\vec{A} + \vec{B} = (A_x + B_x,\ A_y + B_y,\ A_z + B_z),
\qquad
k\vec{A} = (kA_x,\ kA_y,\ kA_z)
$$
On mesure l’angle $\theta$ dans le sens trigonométrique à partir du demi-axe positif des $x$ dans le plan $xy$. La tangente détermine $\theta$ à un multiple de $180^\circ$ près. Les signes de $A_x$ et de $A_y$ permettent de déterminer le quadrant. La formule suppose que $A_x \neq 0$. Pour trouver la résultante de plusieurs forces, on additionne leurs composantes axe par axe.
:::

:::formula{#prodotto-scalare titolo="Produit scalaire"}
$$
\vec{A} \cdot \vec{B} = A B \cos\theta = A_x B_x + A_y B_y + A_z B_z
$$
$$
\cos\theta = \frac{\vec{A} \cdot \vec{B}}{A B}
$$
$\theta \in [0^\circ, 180^\circ]$ est l’angle entre les deux vecteurs. La deuxième formule s’applique aux vecteurs non nuls. Le produit scalaire est nul *seulement si* les vecteurs sont orthogonaux ou si l’un d’eux est nul. Le produit scalaire $\vec{A} \cdot \hat{u}$ avec un vecteur unitaire donne la composante de $\vec{A}$ suivant $\hat{u}$.
:::

:::formula{#prodotto-vettoriale titolo="Produit vectoriel"}
$$
\vec{A} \times \vec{B} = (A_y B_z - A_z B_y)\,\hat{\imath} + (A_z B_x - A_x B_z)\,\hat{\jmath} + (A_x B_y - A_y B_x)\,\hat{k}
$$
$$
|\vec{A} \times \vec{B}| = A B \sin\theta,
\qquad
\vec{B} \times \vec{A} = -\,\vec{A} \times \vec{B}
$$
Le vecteur obtenu est perpendiculaire au plan défini par $\vec{A}$ et $\vec{B}$. Son sens est donné par la règle de la main droite. On a $\hat{\imath} \times \hat{\jmath} = \hat{k}$, $\hat{\jmath} \times \hat{k} = \hat{\imath}$ et $\hat{k} \times \hat{\imath} = \hat{\jmath}$.
:::

:::formula{#derivata-di-un-vettore titolo="Dérivée d’un vecteur"}
$$
\frac{d\vec{A}}{dt} = \frac{dA_x}{dt}\,\hat{\imath} + \frac{dA_y}{dt}\,\hat{\jmath} + \frac{dA_z}{dt}\,\hat{k},
\qquad
\frac{d}{dt}\big(\vec{A} \cdot \vec{B}\big) = \frac{d\vec{A}}{dt} \cdot \vec{B} + \vec{A} \cdot \frac{d\vec{B}}{dt}
$$
Les vecteurs unitaires $\hat{\imath}, \hat{\jmath}, \hat{k}$ sont constants. On ne dérive donc que les composantes. Si $|\vec{A}|$ est constant, alors $\vec{A} \cdot \dfrac{d\vec{A}}{dt} = 0$, ce qui signifie que la dérivée est orthogonale au vecteur.
:::

## Cinématique unidimensionnelle

Les lois du mouvement sont établies dans le chapitre [Cinématique unidimensionnelle](/fr/fisica-1/cinematica-1d/teoria).

:::formula{#velocita-e-accelerazione-1d titolo="Vitesse et accélération"}
$$
v_m = \frac{\Delta x}{\Delta t},
\qquad
v(t) = \frac{dx}{dt},
\qquad
a_m = \frac{\Delta v}{\Delta t},
\qquad
a(t) = \frac{dv}{dt} = \frac{d^2 x}{dt^2}
$$
Le déplacement $\Delta x = x(t_2) - x(t_1)$ coïncide avec la distance parcourue *seulement si* le sens du mouvement ne change pas. Le mouvement est accéléré lorsque $v$ et $a$ sont de même signe et ralenti lorsqu’ils sont de signes opposés.
:::

:::formula{#moto-rettilineo-uniforme titolo="Mouvement rectiligne uniforme"}
$$
x(t) = x_0 + v\,(t - t_0)
$$
Cette formule suppose que la vitesse $v$ est constante. La position $x_0$ est celle du corps à l’instant $t_0$. Pour déterminer l’instant de rencontre de deux corps, on exprime leurs positions en fonction du temps dans un même référentiel et on résout l’équation $x_A(t) = x_B(t)$.
:::

:::formula{#moto-uniformemente-accelerato titolo="Mouvement à accélération constante"}
$$
v(t) = v_0 + a\,t,
\qquad
x(t) = x_0 + v_0\,t + \frac{1}{2}\,a\,t^2
$$
$$
v^2 = v_0^2 + 2\,a\,(x - x_0),
\qquad
v_m = \frac{v_0 + v}{2}
$$
Ces formules supposent une accélération $a$ constante. Le temps $t$ est compté à partir de l’instant où la position est $x_0$ et la vitesse $v_0$. La relation entre vitesse et déplacement s’utilise lorsque le temps est inconnu. Par exemple, un corps qui freine à partir de la vitesse $v_0$ parcourt une distance $\dfrac{v_0^2}{2|a|}$ avant de s’arrêter.
:::

:::formula{#caduta-libera-e-lancio-verticale titolo="Chute libre et lancer vertical"}
$$
v(t) = v_0 - g\,t,
\qquad
y(t) = y_0 + v_0\,t - \frac{1}{2}\,g\,t^2,
\qquad
g = 9{,}81\,\mathrm{m/s^2}
$$
L’axe $y$ est orienté vers le haut et la résistance de l’air est négligeable. Un corps lâché sans vitesse initiale d’une hauteur $h$ atteint le sol au bout d’un temps $\sqrt{\dfrac{2h}{g}}$ avec une vitesse de norme $\sqrt{2gh}$.
:::

:::formula{#altezza-massima-lancio-verticale titolo="Temps de montée et hauteur maximale"}
$$
t_s = \frac{v_0}{g},
\qquad
h_{\mathrm{max}} = y_0 + \frac{v_0^2}{2g}
$$
Ces formules s’appliquent à un lancer vertical vers le haut avec $v_0 > 0$, lorsque la résistance de l’air est négligeable. Le corps revient à la hauteur $y_0$ au bout d’un temps $2t_s$, avec la vitesse $-v_0$.
:::

:::formula{#area-sotto-il-grafico titolo="Déplacement et distance parcourue à partir du graphe de la vitesse"}
$$
\Delta x = \int_{t_1}^{t_2} v(t)\,dt,
\qquad
d = \int_{t_1}^{t_2} |v(t)|\,dt
$$
Le déplacement est l’aire algébrique sous la courbe de $v(t)$. Pour obtenir la distance parcourue, on additionne les aires sans tenir compte de leur signe. De même, la variation de vitesse est l’aire algébrique sous la courbe de $a(t)$.
:::

:::formula{#legge-oraria-da-accelerazione titolo="Position en fonction du temps à partir de l’accélération"}
$$
v(t) = v_0 + \int_{t_0}^{t} a(s)\,ds,
\qquad
x(t) = x_0 + \int_{t_0}^{t} v(s)\,ds
$$
Ces formules s’appliquent lorsque l’accélération $a(t)$ est continue. Les valeurs initiales $v_0$ et $x_0$ sont celles à l’instant $t_0$. Les deux conditions initiales sont nécessaires, car chaque intégration introduit une constante.
:::

:::formula{#accelerazione-funzione-della-posizione titolo="Accélération en fonction de la position"}
$$
a = v\,\frac{dv}{dx},
\qquad
\frac{1}{2}\,v^2 - \frac{1}{2}\,v_0^2 = \int_{x_0}^{x} a(\xi)\,d\xi
$$
On utilise cette relation lorsque l’accélération est donnée en fonction de la position, soit $a = a(x)$. La vitesse $v_0$ est celle du corps à la position $x_0$.
:::

:::formula{#accelerazione-proporzionale-alla-velocita titolo="Accélération proportionnelle à la vitesse"}
$$
a = -k\,v
\quad\Longrightarrow\quad
v(t) = v_0\,e^{-k t},
\qquad
x(t) = x_0 + \frac{v_0}{k}\left(1 - e^{-k t}\right)
$$
On suppose que $k > 0$ est constant. Les valeurs initiales $v_0$ et $x_0$ sont celles à l’instant $t = 0$. Le corps ne s’immobilise qu’à la limite, lorsque $t \to +\infty$. La distance totale parcourue est $\dfrac{v_0}{k}$.
:::

:::formula{#velocita-limite titolo="Vitesse limite"}
$$
a = A - k\,v
\quad\Longrightarrow\quad
v(t) = \frac{A}{k}\left(1 - e^{-k t}\right),
\qquad
v_L = \frac{A}{k}
$$
Ces formules supposent que $A > 0$ et $k > 0$ sont constants et que le corps part du repos. C’est le cas d’un corps qui tombe dans un fluide en subissant une force de résistance proportionnelle à sa vitesse. La vitesse limite est celle pour laquelle l’accélération s’annule.
:::

## Mouvement dans un plan et mouvement circulaire

Le chapitre [Mouvement dans le plan, mouvement d’un projectile et mouvement circulaire](/fr/fisica-1/moto-nel-piano/teoria) contient les démonstrations et les exemples.

:::formula{#velocita-e-accelerazione-vettoriali titolo="Position, vitesse et accélération dans un plan"}
$$
\vec{r}(t) = x(t)\,\hat{\imath} + y(t)\,\hat{\jmath},
\qquad
\vec{v} = \frac{d\vec{r}}{dt},
\qquad
\vec{a} = \frac{d\vec{v}}{dt} = \frac{d^2\vec{r}}{dt^2}
$$
$$
\vec{v}(t) = \vec{v}_0 + \vec{a}\,t,
\qquad
\vec{r}(t) = \vec{r}_0 + \vec{v}_0\,t + \frac{1}{2}\,\vec{a}\,t^2
$$
Les équations horaires de la deuxième ligne s’appliquent lorsque l’accélération $\vec{a}$ est constante. Le vecteur vitesse est tangent à la trajectoire. Sur chaque axe, le mouvement obéit aux lois du mouvement rectiligne avec la composante correspondante de l’accélération.
:::

:::formula{#leggi-orarie-del-proiettile titolo="Position du projectile en fonction du temps"}
$$
x(t) = v_0\cos\theta\; t,
\qquad
y(t) = v_0\sin\theta\; t - \frac{1}{2}\,g\,t^2
$$
$$
v_x = v_0\cos\theta,
\qquad
v_y(t) = v_0\sin\theta - g\,t
$$
Le projectile part de l’origine avec une vitesse $v_0$ faisant un angle $\theta$ avec l’horizontale. L’axe $y$ est orienté vers le haut et la résistance de l’air est négligeable. Le mouvement horizontal est uniforme et le mouvement vertical uniformément accéléré.
:::

:::formula{#traiettoria-parabolica titolo="Trajectoire parabolique"}
$$
y = \tan\theta\; x - \frac{g}{2\,v_0^2\cos^2\theta}\; x^2
$$
Pour établir cette équation, on exprime $t$ à partir de $x(t)$ et on reporte le résultat dans $y(t)$. Cela suppose que $\cos\theta \neq 0$. L’équation permet de déterminer si le projectile franchit un obstacle situé à une distance horizontale $x$.
:::

:::formula{#altezza-massima-tempo-di-volo-gittata titolo="Hauteur maximale, temps de vol et portée"}
$$
H = \frac{v_0^2\sin^2\theta}{2g},
\qquad
T = \frac{2\,v_0\sin\theta}{g},
\qquad
R = \frac{v_0^2\sin 2\theta}{g}
$$
Le temps de vol et la portée correspondent au retour à la hauteur de lancement. À vitesse initiale $v_0$ fixée, la portée est maximale pour $\theta = 45^\circ$ et vaut alors $\dfrac{v_0^2}{g}$. Les angles complémentaires $\theta$ et $90^\circ - \theta$ donnent la même portée.
:::

:::formula{#lancio-orizzontale titolo="Lancer horizontal depuis une hauteur donnée"}
$$
t_c = \sqrt{\frac{2h}{g}},
\qquad
d = v_0\,\sqrt{\frac{2h}{g}},
\qquad
v_{\mathrm{sol}} = \sqrt{v_0^2 + 2gh}
$$
On lance le corps d’une hauteur $h$ avec une vitesse horizontale $v_0$. La résistance de l’air est négligeable. La durée de la chute est la même que celle d’un corps lâché sans vitesse initiale de la même hauteur.
:::

:::formula{#velocita-e-quota titolo="Vitesse en fonction de la hauteur"}
$$
v = \sqrt{v_0^2 - 2g\,(y - y_0)}
$$
La formule s’applique à un corps soumis uniquement à son poids, quelle que soit la direction du lancer. L’axe $y$ est orienté vers le haut. Pour un lancer depuis une hauteur donnée sous un angle quelconque, l’instant où le corps atteint la hauteur $y_f$ est la racine positive de l’équation du second degré $y_0 + v_0\sin\theta\; t - \dfrac{1}{2}\,g\,t^2 = y_f$ qui correspond au mouvement décrit.
:::

:::formula{#moto-circolare-uniforme titolo="Mouvement circulaire uniforme"}
$$
s = R\,\theta,
\qquad
\omega = \frac{d\theta}{dt},
\qquad
v = \omega R
$$
$$
T = \frac{2\pi}{\omega} = \frac{2\pi R}{v},
\qquad
f = \frac{1}{T} = \frac{\omega}{2\pi},
\qquad
a_n = \frac{v^2}{R} = \omega^2 R
$$
L’angle $\theta$ est exprimé en radians et la vitesse angulaire $\omega$ est constante. L’accélération centripète $a_n$ est dirigée vers le centre du cercle. Si l’origine est au centre, elle s’écrit sous forme vectorielle $\vec{a} = -\omega^2\,\vec{r}$.
:::

:::formula{#moto-circolare-uniformemente-accelerato titolo="Mouvement circulaire avec accélération angulaire constante"}
$$
\begin{aligned}
\omega(t) &= \omega_0 + \alpha\,t \\[4pt]
\theta(t) &= \theta_0 + \omega_0\,t + \frac{1}{2}\,\alpha\,t^2 \\[4pt]
\omega^2 &= \omega_0^2 + 2\alpha\,(\theta - \theta_0)
\end{aligned}
$$
Ces formules s’appliquent lorsque l’accélération angulaire $\alpha = \dfrac{d\omega}{dt}$ est constante. On les obtient à partir des équations du mouvement uniformément accéléré en remplaçant la position par l’angle, soit $\theta$ à la place de $x$.
:::

:::formula{#accelerazione-tangenziale-e-centripeta titolo="Accélérations tangentielle et centripète"}
$$
\vec{a} = a_t\,\hat{u}_t + a_n\,\hat{u}_n,
\qquad
a_t = \frac{dv}{dt} = \alpha R,
\qquad
a_n = \frac{v^2}{R},
\qquad
a = \sqrt{a_t^2 + a_n^2}
$$
Ces formules s’appliquent à un mouvement circulaire de rayon $R$. Le vecteur unitaire $\hat{u}_t$ est tangent à la trajectoire et orienté dans le sens du mouvement. Le vecteur $\hat{u}_n$ est dirigé vers le centre. Pour une trajectoire quelconque, on remplace $R$ par le rayon de courbure $\rho = \dfrac{v^2}{a_n}$ et on a $a_t = \dfrac{\vec{a} \cdot \vec{v}}{v}$.
:::

:::formula{#trasformazioni-di-galileo titolo="Transformations de Galilée et composition des vitesses"}
$$
\vec{r} = \vec{r}\,' + \vec{V}\,t,
\qquad
\vec{v} = \vec{v}\,' + \vec{V},
\qquad
\vec{a} = \vec{a}\,'
$$
Ces formules s’appliquent si le référentiel $S'$ est en translation par rapport à $S$ à vitesse constante $\vec{V}$ et si les origines coïncident à $t = 0$. Les vitesses doivent être faibles devant celle de la lumière. Les grandeurs affectées d’un prime sont mesurées dans $S'$.
:::

## Lois de Newton et forces

Les énoncés et les problèmes résolus sont présentés au chapitre [Lois de Newton et forces](/fr/fisica-1/leggi-di-newton/teoria).

:::formula{#secondo-principio-dinamica titolo="Deuxième loi de Newton et équilibre"}
$$
\vec{R} = m\,\vec{a},
\qquad
\begin{cases}
R_x = m\,a_x \\[4pt]
R_y = m\,a_y
\end{cases}
$$
$\vec{R}$ est la résultante de toutes les forces appliquées au point matériel dans un référentiel inertiel. Les deux équations scalaires doivent être satisfaites simultanément. Un point matériel au repos reste en équilibre *si et seulement si* $R_x = 0$ et $R_y = 0$.
:::

:::formula{#peso-e-terzo-principio titolo="Poids et troisième loi de Newton"}
$$
\vec{P} = m\,\vec{g},
\qquad
\vec{F}_{BA} = -\,\vec{F}_{AB}
$$
Au voisinage de la surface terrestre, le poids a pour norme $mg$. Les deux forces de la troisième loi de Newton ont la même droite d’action et s’exercent sur deux corps différents. Une seule figure donc dans l’équation du mouvement de chaque corps.
:::

:::formula{#leggi-dell-attrito titolo="Frottement sec"}
$$
f_s \leq \mu_s\,N,
\qquad
f_d = \mu_d\,N
$$
$N$ est la norme de la réaction normale. En l’absence de glissement, le frottement statique prend la valeur nécessaire à l’équilibre, jusqu’à un maximum de $\mu_s N$. Lors du glissement, le frottement dynamique s’oppose à la vitesse relative des surfaces.
:::

:::attenzione
La relation $f_s = \mu_s N$ donne la valeur maximale du frottement statique. Un bloc de $2{,}0\,\mathrm{kg}$ posé sur un sol horizontal avec $\mu_s = 0{,}50$ reste immobile lorsqu’on exerce sur lui une force horizontale de $5{,}0\,\mathrm{N}$. La force de frottement a pour norme $5{,}0\,\mathrm{N}$, alors que $\mu_s N = 9{,}8\,\mathrm{N}$.
:::

:::formula{#piano-inclinato titolo="Plan incliné"}
$$
N = m g \cos\alpha,
\qquad
a = g \sin\alpha
$$
$$
a_{\mathrm{bas}} = g\,(\sin\alpha - \mu_d \cos\alpha),
\qquad
a_{\mathrm{up}} = g\,(\sin\alpha + \mu_d \cos\alpha)
$$
La première ligne s’applique à un plan lisse incliné d’un angle $\alpha$, en l’absence d’autres forces perpendiculaires au plan. En présence de frottement dynamique, $a_{\mathrm{bas}}$ est l’accélération du corps à la descente et $a_{\mathrm{up}}$ la norme de sa décélération à la montée. Dans les deux cas, l’accélération est dirigée vers le bas du plan.
:::

:::formula{#angolo-limite titolo="Angle limite d’équilibre"}
$$
\tan\alpha \leq \mu_s
$$
Un corps immobile sur un plan incliné d’un angle $\alpha$ reste au repos *si et seulement si* l’inégalité est vérifiée. L’angle limite $\arctan\mu_s$ ne dépend pas de la masse.
:::

:::formula{#legge-di-hooke titolo="Loi de Hooke et ressorts en série et en parallèle"}
$$
F_x = -k\,x
$$
$$
k_{\mathrm{par}} = k_1 + k_2,
\qquad
\frac{1}{k_{\mathrm{ser}}} = \frac{1}{k_1} + \frac{1}{k_2}
$$
Le ressort est idéal, de masse négligeable. La grandeur $x$ représente son allongement par rapport à sa longueur à vide. Les ressorts en parallèle ont le même allongement, tandis que les ressorts en série transmettent la même force.
:::

:::formula{#forza-centripeta titolo="Force centripète"}
$$
F_c = m\,\frac{v^2}{r} = m\,\omega^2 r
$$
$F_c$ est la composante de la résultante dirigée vers le centre de la trajectoire circulaire de rayon $r$. Elle est égale à la somme des composantes radiales des forces en présence, comme la tension, le frottement, la réaction normale et le poids.
:::

:::formula{#curve-stradali titolo="Virages à plat et virages relevés"}
$$
v_{\mathrm{max}} = \sqrt{\mu_s\,g\,r},
\qquad
v = \sqrt{g\,r \tan\alpha}
$$
La première formule donne la vitesse maximale dans un virage à plat de rayon $r$, où le frottement statique fournit la force centripète. La seconde donne la vitesse à laquelle on peut prendre un virage relevé d’un angle $\alpha$ sans faire intervenir le frottement.
:::

:::formula{#giro-della-morte titolo="Boucle verticale"}
$$
v_{\mathrm{haut}} \geq \sqrt{g\,r},
\qquad
N_{\mathrm{haut}} = m\,\frac{v^2}{r} - m g,
\qquad
N_{\mathrm{bas}} = m g + m\,\frac{v^2}{r}
$$
Le corps se déplace sur la face intérieure d’une piste circulaire verticale de rayon $r$. Dans chaque formule, $v$ est la vitesse au point considéré. La première condition est nécessaire et suffisante pour maintenir le contact au sommet. Si la piste est lisse, la conservation de l’énergie mécanique donne $v_{\mathrm{bas}}^2 = v_{\mathrm{haut}}^2 + 4gr$. Il faut donc que $v \geq \sqrt{5gr}$ au point le plus bas.
:::

:::formula{#macchina-di-atwood titolo="Machine d’Atwood"}
$$
a = \frac{m_1 - m_2}{m_1 + m_2}\,g,
\qquad
T = \frac{2\,m_1 m_2}{m_1 + m_2}\,g
$$
Le fil et la poulie sont idéaux. Le fil est inextensible et de masse négligeable. La poulie, également de masse négligeable, tourne sans frottement. L’accélération est comptée positivement dans le sens de la descente de $m_1$.
:::

:::formula{#corpo-trainato titolo="Corps sur un plan relié à un corps suspendu"}
$$
a = \frac{m_2 - \mu_d\,m_1}{m_1 + m_2}\,g,
\qquad
T = \frac{(1 + \mu_d)\,m_1 m_2}{m_1 + m_2}\,g
$$
Le corps de masse $m_1$ glisse sur un plan horizontal de coefficient de frottement dynamique $\mu_d$. Le corps de masse $m_2$ descend, suspendu à un fil idéal passant sur une poulie idéale. Le système initialement au repos se met en mouvement *seulement si* $m_2 > \mu_s\,m_1$.
:::

:::formula{#sistema-come-unico-corpo titolo="Système assimilé à un seul corps et poulie mobile"}
$$
a = \frac{F_{\mathrm{est}}}{m_{\mathrm{tot}}},
\qquad
T = \frac{mg}{2}
$$
La première formule s’applique à des corps de même accélération. La grandeur $F_{\mathrm{est}}$ est la résultante des seules forces extérieures suivant la direction du mouvement. On déduit ensuite les forces de contact internes de l’équation du mouvement d’un seul corps. La seconde formule donne la tension à l’équilibre d’un fil idéal lorsqu’un corps de masse $m$ est suspendu à une poulie mobile idéale.
:::

:::formula{#forze-apparenti titolo="Forces d’inertie et poids apparent"}
$$
\vec{R} + \vec{F}_{\mathrm{app}} = m\,\vec{a}\,',
\qquad
\vec{F}_{\mathrm{app}} = -\,m\,\vec{A}
$$
$$
N = m\,(g + a),
\qquad
F_{\mathrm{cf}} = m\,\omega^2 r
$$
La première ligne s’applique dans un référentiel en translation d’accélération $\vec{A}$ par rapport à un référentiel inertiel. Dans un ascenseur, $N$ est le poids apparent, l’accélération $a$ étant comptée positivement vers le haut. La force centrifuge s’exerce sur un corps au repos dans un référentiel en rotation à vitesse angulaire $\omega$ constante, à une distance $r$ de l’axe.
:::

## Travail, puissance et énergie

Les définitions et les démonstrations des théorèmes sont données au chapitre [Travail et énergie](/fr/fisica-1/lavoro-ed-energia/teoria).

:::formula{#lavoro-forza-costante titolo="Travail d’une force constante"}
$$
L = \vec{F} \cdot \vec{s} = F\, s \cos\theta,
\qquad
L_{\mathrm{tot}} = L_1 + \dots + L_n = \vec{R} \cdot \vec{s}
$$
La force est constante et le déplacement $\vec{s}$ est rectiligne. L’angle $\theta$ est celui que forment la force et le déplacement. Le travail est positif pour $\theta < 90^\circ$, nul si la force est perpendiculaire au déplacement et négatif pour $\theta > 90^\circ$.
:::

:::formula{#lavoro-forza-variabile titolo="Travail d’une force variable"}
$$
L = \int_{x_A}^{x_B} F_x(x)\, dx,
\qquad
L = \int_\gamma \vec{F} \cdot d\vec{r}
$$
La première formule s’applique à un mouvement rectiligne suivant l’axe $x$. Le travail est l’aire algébrique sous la courbe de $F_x(x)$. La seconde formule s’applique le long d’une trajectoire courbe $\gamma$.
:::

:::formula{#lavori-notevoli titolo="Travail du poids, de la force de rappel et des frottements"}
$$
L_P = mg\,(y_A - y_B),
\qquad
L_{\mathrm{el}} = \frac{1}{2} k x_A^2 - \frac{1}{2} k x_B^2,
\qquad
L_{\mathrm{att}} = -\mu_d\, N\, d
$$
L’axe $y$ est orienté vers le haut et $x$ désigne l’allongement du ressort. Les travaux du poids et de la force de rappel ne dépendent que des positions initiale et finale. La formule du travail du frottement dynamique suppose que $N$ est constant. La distance parcourue est $d$.
:::

:::formula{#potenza titolo="Puissance et rendement"}
$$
P_m = \frac{L}{\Delta t},
\qquad
P = \frac{dL}{dt} = \vec{F} \cdot \vec{v} = F\,v\cos\theta,
\qquad
\eta = \frac{P_{\mathrm{u}}}{P_{\mathrm{ass}}}
$$
La puissance s’exprime en watts. Une force constante appliquée à un corps animé d’une vitesse constante fournit une puissance constante $F v\cos\theta$. Le rendement d’un moteur vérifie $0 < \eta < 1$.
:::

:::formula{#teorema-energia-cinetica titolo="Théorème de l’énergie cinétique"}
$$
K = \frac{1}{2} m v^2,
\qquad
L_{\mathrm{tot}} = K_B - K_A
$$
$L_{\mathrm{tot}}$ est le travail de *toutes* les forces exercées sur le point matériel, conservatives ou non. Par exemple, la distance de freinage sur un plan horizontal avec frottement dynamique est $d = \dfrac{v_0^2}{2\mu_d\, g}$.
:::

:::formula{#energia-potenziale titolo="Énergie potentielle"}
$$
L_{A \to B} = U(A) - U(B),
\qquad
U = m g y,
\qquad
U = \frac{1}{2} k x^2
$$
L’énergie potentielle associée à une force conservative est définie à une constante additive près. La relation $U = mgy$ s’applique près de la surface terrestre, avec l’axe $y$ orienté vers le haut. La relation $U = \dfrac{1}{2} k x^2$ s’applique à un ressort idéal d’allongement $x$.
:::

:::formula{#forza-da-energia-potenziale titolo="Force et dérivée de l’énergie potentielle"}
$$
F_x(x) = -\frac{dU}{dx},
\qquad
U(x) = -\int_{x_0}^{x} F_x(s)\,ds
$$
Ces formules s’appliquent à une force conservative qui ne dépend que de la position suivant l’axe $x$. Au point $x_0$, on pose $U = 0$.
:::

:::formula{#conservazione-energia-meccanica titolo="Conservation de l’énergie mécanique"}
$$
E = K + U,
\qquad
K_A + U_A = K_B + U_B
$$
L’énergie mécanique se conserve lorsque les forces qui s’exercent sur le corps sont conservatives ou ne travaillent pas. C’est le cas de la réaction normale d’une surface fixe sans frottement ou de la tension d’un fil dont une extrémité est fixe. Pour un corps qui part du repos et descend d’une hauteur $h$ sur une piste sans frottement, on a $v = \sqrt{2gh}$, quelle que soit la forme de la piste.
:::

:::formula{#lavoro-forze-non-conservative titolo="Travail des forces non conservatives"}
$$
L_{\mathrm{nc}} = E_B - E_A = (K_B + U_B) - (K_A + U_A)
$$
$L_{\mathrm{nc}}$ est le travail des forces non conservatives, comme le frottement. Les forces conservatives sont prises en compte dans l’énergie potentielle. Si le frottement dynamique est la seule force non conservative, on a $L_{\mathrm{nc}} = -\mu_d N d$ et l’énergie mécanique diminue.
:::

:::formula{#curve-di-energia-potenziale titolo="Courbes d’énergie potentielle et équilibre"}
$$
U(x) \leq E,
\qquad
U'(x_0) = 0,
\qquad
U''(x_0) > 0 \implies \text{équilibre stable}
$$
À énergie mécanique $E$ constante, le mouvement n’est possible que là où $U(x) \leq E$. Les points où $U(x) = E$ sont des points de rebroussement. Les positions d’équilibre sont les points stationnaires de $U$. Si $U''(x_0) < 0$, l’équilibre est instable. Ce critère suppose que $U$ soit deux fois dérivable et que sa dérivée seconde $U''$ soit continue.
:::

## Oscillations et mouvement harmonique

Les solutions des équations de mouvement sont établies dans le chapitre [Oscillations et mouvement harmonique](/fr/fisica-1/oscillazioni/teoria).

:::formula{#moto-armonico-semplice titolo="Position en fonction du temps dans le mouvement harmonique"}
$$
x(t) = A\cos(\omega t + \varphi),
\qquad
T = \frac{2\pi}{\omega},
\qquad
f = \frac{1}{T} = \frac{\omega}{2\pi}
$$
$$
v(t) = -A\omega\sin(\omega t + \varphi),
\qquad
a(t) = -A\omega^2\cos(\omega t + \varphi) = -\omega^2 x(t)
$$
L’amplitude est $A > 0$, la pulsation $\omega$ s’exprime en $\mathrm{rad/s}$ et la phase initiale est $\varphi$. La norme de la vitesse atteint son maximum $A\omega$ à la position d’équilibre. Celle de l’accélération atteint son maximum $A\omega^2$ aux extrémités de la trajectoire.
:::

:::formula{#velocita-in-funzione-della-posizione titolo="Vitesse en fonction de la position"}
$$
|v| = \omega\sqrt{A^2 - x^2}
$$
Cette formule s’applique pour $|x| \leq A$ et permet de calculer la vitesse sans connaître le temps. Elle découle de la relation $\dfrac{x^2}{A^2} + \dfrac{v^2}{A^2\omega^2} = 1$.
:::

:::formula{#equazione-del-moto-armonico titolo="Équation du mouvement harmonique"}
$$
\ddot{x} = -\omega^2 x
\quad\Longrightarrow\quad
x(t) = C_1\cos(\omega t) + C_2\sin(\omega t) = A\cos(\omega t + \varphi)
$$
Tout système dont l’équation du mouvement est de cette forme, avec $\omega > 0$, effectue un mouvement harmonique de pulsation $\omega$. La période est indépendante de l’amplitude.
:::

:::formula{#ampiezza-e-fase titolo="Amplitude et phase à partir des conditions initiales"}
$$
A = \sqrt{x_0^2 + \frac{v_0^2}{\omega^2}},
\qquad
\begin{cases}
\cos\varphi = \dfrac{x_0}{A} \\[10pt]
\sin\varphi = -\dfrac{v_0}{A\omega}
\end{cases}
$$
$x_0$ et $v_0$ sont respectivement la position et la vitesse à l’instant $t = 0$. Les deux conditions sur $\varphi$ doivent être satisfaites simultanément. La tangente seule ne déterminerait la phase qu’à un multiple de $\pi$ près.
:::

:::formula{#oscillatore-massa-molla titolo="Oscillateur masse-ressort"}
$$
\omega = \sqrt{\frac{k}{m}},
\qquad
T = 2\pi\sqrt{\frac{m}{k}},
\qquad
\Delta\ell = \frac{mg}{k}
$$
Le ressort est idéal et les frottements sont nuls. Pour un ressort vertical, $\Delta\ell$ est l’allongement à l’équilibre. Le corps oscille autour de sa nouvelle position d’équilibre avec la même pulsation $\omega$. Pour plusieurs ressorts, on utilise la raideur équivalente du montage en série ou en parallèle.
:::

:::formula{#energia-oscillatore titolo="Énergie du mouvement harmonique"}
$$
K = \frac{1}{2}kA^2\sin^2(\omega t + \varphi),
\qquad
U = \frac{1}{2}kA^2\cos^2(\omega t + \varphi)
$$
$$
E = K + U = \frac{1}{2}kA^2 = \frac{1}{2}m\omega^2 A^2
$$
Les formules s’appliquent à un oscillateur de type masse-ressort sans frottement, avec $U$ nul à la position d’équilibre. L’énergie totale est constante et proportionnelle au carré de l’amplitude.
:::

:::formula{#piccole-oscillazioni titolo="Petites oscillations au voisinage d’un minimum"}
$$
\omega = \sqrt{\frac{U''(x_e)}{m}}
$$
La formule s’applique au voisinage d’un point d’équilibre $x_e$ avec $U''(x_e) > 0$, pour des oscillations de faible amplitude devant l’échelle de variation de $U''$. Au voisinage de $x_e$, la force vaut approximativement $-U''(x_e)\,(x - x_e)$, comme pour un ressort.
:::

:::formula{#pendolo-semplice titolo="Pendule simple"}
$$
\omega = \sqrt{\frac{g}{\ell}},
\qquad
T_0 = 2\pi\sqrt{\frac{\ell}{g}},
\qquad
T = mg\cos\theta + m\,\frac{v^2}{\ell}
$$
La période $T_0$ est celle des petites oscillations, d’amplitude inférieure à une dizaine de degrés, pour un fil inextensible de masse négligeable. Pour une amplitude $\theta_0$ plus grande, exprimée en radians, on a $T_0 \approx 2\pi\sqrt{\dfrac{\ell}{g}}\left(1 + \dfrac{\theta_0^2}{16}\right)$. La troisième formule donne la tension du fil lorsqu’il fait un angle $\theta$ avec la verticale. Dans un ascenseur d’accélération $a$ dirigée vers le haut, on remplace $g$ par $g + a$.
:::

:::formula{#pendolo-fisico-e-di-torsione titolo="Pendule pesant et pendule de torsion"}
$$
T = 2\pi\sqrt{\frac{I}{mgd}},
\qquad
T = 2\pi\sqrt{\frac{I}{\kappa}}
$$
Pour les petites oscillations d’un pendule pesant, $I$ est le moment d’inertie par rapport à l’axe de suspension et $d$ la distance du centre de masse à cet axe. Pour un pendule de torsion, $\kappa$ est la constante de torsion du fil. La formule s’applique tant que le couple de rappel est proportionnel à l’angle.
:::

:::formula{#oscillatore-smorzato titolo="Oscillateur amorti"}
$$
m\ddot{x} + b\dot{x} + kx = 0,
\qquad
\ddot{x} + 2\gamma\dot{x} + \omega_0^2 x = 0
$$
$$
\omega_0 = \sqrt{\frac{k}{m}},
\qquad
\gamma = \frac{b}{2m}
$$
La force de frottement visqueux est $-b\,\vec{v}$, avec $b > 0$. La pulsation propre de l’oscillateur non amorti est $\omega_0$. Le coefficient d’amortissement $\gamma$ s’exprime en $\mathrm{s^{-1}}$.
:::

:::formula{#regimi-di-smorzamento titolo="Régimes d’amortissement"}
$$
\begin{aligned}
&\gamma < \omega_0: && x(t) = A_0\,e^{-\gamma t}\cos(\omega_s t + \varphi), \quad \omega_s = \sqrt{\omega_0^2 - \gamma^2} \\[4pt]
&\gamma = \omega_0: && x(t) = (C_1 + C_2 t)\,e^{-\gamma t} \\[4pt]
&\gamma > \omega_0: && x(t) = C_1 e^{r_1 t} + C_2 e^{r_2 t}, \quad r_{1,2} = -\gamma \pm \sqrt{\gamma^2 - \omega_0^2}
\end{aligned}
$$
Le corps n’oscille que dans le premier cas, avec la pulsation $\omega_s < \omega_0$. L’amortissement critique correspond à $b = 2\sqrt{km}$ et assure le retour à l’équilibre le plus rapide parmi les régimes sans oscillations.
:::

:::formula{#energia-e-fattore-di-qualita titolo="Énergie et facteur de qualité"}
$$
E(t) \approx \frac{1}{2}kA_0^2\,e^{-2\gamma t},
\qquad
Q = \frac{\omega_0}{2\gamma},
\qquad
\gamma = \frac{1}{\Delta t}\ln\frac{A_1}{A_2}
$$
Ces formules s’appliquent en régime de faible amortissement, lorsque $\gamma$ est très petit devant $\omega_0$. La troisième formule permet de déterminer $\gamma$ à partir de deux amplitudes $A_1$ et $A_2$ mesurées à un intervalle de temps $\Delta t$.
:::

:::formula{#oscillatore-forzato titolo="Oscillateur forcé et régime permanent"}
$$
\ddot{x} + 2\gamma\dot{x} + \omega_0^2 x = \frac{F_0}{m}\cos(\Omega t)
$$
$$
x(t) = A(\Omega)\cos(\Omega t - \delta),
\qquad
A(\Omega) = \frac{F_0}{m\sqrt{(\omega_0^2 - \Omega^2)^2 + 4\gamma^2\Omega^2}}
$$
Pour $\gamma > 0$, le régime permanent s’établit après le régime transitoire et ne dépend pas des conditions initiales. Le déphasage $\delta \in (0, \pi)$ vérifie $\tan\delta = \dfrac{2\gamma\Omega}{\omega_0^2 - \Omega^2}$.
:::

:::formula{#risonanza titolo="Résonance"}
$$
\Omega_r = \sqrt{\omega_0^2 - 2\gamma^2},
\qquad
A_{\mathrm{max}} = \frac{F_0}{2m\gamma\sqrt{\omega_0^2 - \gamma^2}} \approx Q\,\frac{F_0}{k}
$$
L’amplitude présente un maximum *seulement si* $\gamma < \dfrac{\omega_0}{\sqrt{2}}$. L’approximation faisant intervenir le facteur de qualité est valable en régime de faible amortissement, lorsque $\Omega_r \approx \omega_0$.
:::

## Quantité de mouvement, centre de masse et chocs

Les démonstrations et les exemples sont donnés dans le chapitre [Systèmes de points matériels, quantité de mouvement et chocs](/fr/fisica-1/quantita-di-moto/teoria).

:::formula{#quantita-di-moto titolo="Quantité de mouvement"}
$$
\vec{p} = m\,\vec{v},
\qquad
\vec{F} = \frac{d\vec{p}}{dt}
$$
$\vec{F}$ est la résultante des forces appliquées au point matériel dans un référentiel inertiel. Si la masse est constante, la deuxième formule se réduit à $\vec{F} = m\,\vec{a}$.
:::

:::formula{#impulso titolo="Impulsion et force moyenne"}
$$
\vec{J} = \int_{t_1}^{t_2} \vec{F}(t)\,dt = \vec{p}(t_2) - \vec{p}(t_1),
\qquad
\vec{F}_m = \frac{\Delta\vec{p}}{\Delta t}
$$
$\vec{F}$ est la résultante des forces appliquées. Lors d’un rebond, on calcule la variation $\Delta\vec{p}$ en tenant compte du signe des vitesses. Pour une balle qui change de sens sans que la norme de sa vitesse varie, on a $|\Delta p| = 2mv$.
:::

:::formula{#centro-di-massa titolo="Centre de masse"}
$$
\vec{r}_{\mathrm{cm}} = \frac{1}{M} \sum_{i=1}^{N} m_i\,\vec{r}_i,
\qquad
x_{\mathrm{cm}} = \frac{\sum_i m_i x_i}{M},
\qquad
\vec{r}_{\mathrm{cm}} = \frac{1}{M} \int \vec{r}\,dm
$$
$M$ est la masse totale. Si un corps homogène possède un centre ou un axe de symétrie, son centre de masse se situe en ce centre ou sur cet axe. Pour une tige de masse linéique $\lambda(x)$, on a $x_{\mathrm{cm}} = \dfrac{\int_0^L x\,\lambda(x)\,dx}{\int_0^L \lambda(x)\,dx}$.
:::

:::formula{#centro-di-massa-composto titolo="Centre de masse d’un corps composé"}
$$
\vec{r}_{\mathrm{cm}} = \frac{M_1\,\vec{r}_1 + M_2\,\vec{r}_2}{M_1 + M_2}
$$
On assimile chaque partie à un point matériel situé en son centre de masse, de vecteur position $\vec{r}_1$ ou $\vec{r}_2$. Dans un corps homogène, on traite une cavité comme une partie de masse négative.
:::

:::formula{#moto-del-centro-di-massa titolo="Mouvement du centre de masse"}
$$
\vec{P} = \sum_i m_i\,\vec{v}_i = M\,\vec{v}_{\mathrm{cm}},
\qquad
M\,\vec{a}_{\mathrm{cm}} = \frac{d\vec{P}}{dt} = \vec{F}_{\mathrm{est}}
$$
$\vec{F}_{\mathrm{est}}$ est la résultante des forces extérieures, car les forces intérieures s’annulent deux à deux en vertu de la troisième loi de Newton. Le centre de masse se déplace comme un point matériel de masse $M$ soumis à $\vec{F}_{\mathrm{est}}$.
:::

:::formula{#conservazione-quantita-di-moto titolo="Conservation de la quantité de mouvement"}
$$
\vec{P} = \sum_i m_i\,\vec{v}_i = \text{constante},
\qquad
m_1\,\Delta x_1 + m_2\,\Delta x_2 = 0
$$
La quantité de mouvement se conserve lorsque la résultante des forces extérieures est nulle. Si seule sa composante suivant $x$ est nulle, seule la composante $P_x$ se conserve. La deuxième formule s’applique à deux corps initialement au repos qui forment un système isolé suivant l’axe $x$, comme une personne qui marche sur une barque. En effet, le centre de masse reste immobile.
:::

:::formula{#urto-completamente-anelastico titolo="Choc parfaitement inélastique"}
$$
V = \frac{m_1 v_1 + m_2 v_2}{m_1 + m_2},
\qquad
\Delta K = -\frac{1}{2}\,\frac{m_1 m_2}{m_1 + m_2}\,(v_1 - v_2)^2
$$
Les deux corps restent solidaires après le choc unidimensionnel. Les forces extérieures sont négligeables pendant le choc. La quantité de mouvement se conserve, tandis que l’énergie cinétique diminue de $|\Delta K|$.
:::

:::formula{#pendolo-balistico titolo="Pendule balistique"}
$$
v = \frac{m + M}{m}\,\sqrt{2 g h}
$$
Un projectile de masse $m$ se fiche dans un bloc immobile de masse $M$ suspendu à des fils inextensibles. L’ensemble s’élève d’une hauteur $h$. La quantité de mouvement se conserve pendant le choc et l’énergie mécanique se conserve pendant la montée qui suit.
:::

:::formula{#urto-elastico titolo="Choc élastique à une dimension"}
$$
v_1' = \frac{(m_1 - m_2)\,v_1 + 2 m_2 v_2}{m_1 + m_2},
\qquad
v_2' = \frac{(m_2 - m_1)\,v_2 + 2 m_1 v_1}{m_1 + m_2}
$$
La quantité de mouvement et l’énergie cinétique se conservent. Les vitesses sont les composantes algébriques suivant la droite d’impact. Il en résulte que $v_1' - v_2' = -(v_1 - v_2)$. Si $v_2 = 0$ et si les masses sont égales, les corps échangent leurs vitesses.
:::

:::formula{#coefficiente-di-restituzione titolo="Coefficient de restitution"}
$$
e = -\frac{v_2' - v_1'}{v_2 - v_1},
\qquad
e = \sqrt{\frac{h'}{h}}
$$
Pour un choc élastique, $e = 1$. Pour un choc parfaitement inélastique, $e = 0$. Dans les autres cas, $0 < e < 1$. La deuxième formule s’applique à une balle qui tombe d’une hauteur $h$ sur un sol fixe et rebondit jusqu’à la hauteur $h'$, lorsque la résistance de l’air est négligeable.
:::

:::formula{#urti-nel-piano titolo="Chocs dans le plan"}
$$
\begin{cases}
m_1 v_{1x} + m_2 v_{2x} = m_1 v_{1x}' + m_2 v_{2x}' \\[6pt]
m_1 v_{1y} + m_2 v_{2y} = m_1 v_{1y}' + m_2 v_{2y}'
\end{cases}
$$
Les deux composantes de la quantité de mouvement se conservent lorsque les forces extérieures sont négligeables pendant le choc. Lors d’un choc élastique entre deux corps de même masse dont la cible est initialement immobile, on a aussi $\vec{v}_1\,' \cdot \vec{v}_2\,' = 0$. Si le choc n’est pas central, les corps s’éloignent donc dans des directions perpendiculaires.
:::

:::formula{#teorema-di-konig titolo="Théorème de König"}
$$
K = \frac{1}{2}\,M v_{\mathrm{cm}}^2 + K^{*},
\qquad
K^{*} = \frac{1}{2}\,\mu\,(v_1 - v_2)^2,
\qquad
\mu = \frac{m_1 m_2}{m_1 + m_2}
$$
$K^{*}$ est l’énergie cinétique dans le référentiel du centre de masse. La deuxième formule s’applique à deux corps qui se déplacent sur une même droite. Lors d’un choc où les forces extérieures sont négligeables, le terme $\dfrac{1}{2} M v_{\mathrm{cm}}^2$ reste constant. L’énergie dissipée ne peut donc pas dépasser $K^{*}$.
:::

:::formula{#sistemi-a-massa-variabile titolo="Systèmes à masse variable et équation de la fusée"}
$$
M\,\frac{d\vec{v}}{dt} = \vec{F}_{\mathrm{est}} + \vec{u}\,\frac{dM}{dt},
\qquad
v_f = v_i + u \ln \frac{M_i}{M_f}
$$
$\vec{u}$ est la vitesse de la masse captée ou éjectée *par rapport au corps*. L’équation de la fusée s’applique en l’absence de forces extérieures, lorsque les gaz sont éjectés vers l’arrière à vitesse relative $u$ constante. Pour un lancement vertical, on ajoute $-g\,t$, où $t$ est la durée de combustion.
:::

## Dynamique du solide

Les définitions et les démonstrations sont données au chapitre [Dynamique du solide](/fr/fisica-1/corpo-rigido/teoria).

:::formula{#grandezze-angolari titolo="Vitesse et accélération des points d’un solide"}
$$
v = \omega r,
\qquad
a_t = \alpha r,
\qquad
a_c = \omega^2 r = \frac{v^2}{r}
$$
Ces formules s’appliquent à un solide en rotation autour d’un axe fixe. La grandeur $r$ représente la distance du point à l’axe. Tous les points ont la même vitesse angulaire $\omega$ et la même accélération angulaire $\alpha$. Si $\alpha$ est constante, les lois du mouvement circulaire uniformément accéléré s’appliquent.
:::

:::formula{#momento-di-una-forza titolo="Moment d’une force"}
$$
\vec{\tau}_O = \vec{r} \times \vec{F},
\qquad
\tau_O = rF\sin\varphi = F b,
\qquad
\tau_z = x F_y - y F_x
$$
Le vecteur $\vec{r} = \overrightarrow{OP}$ relie le point de référence $O$ au point d’application de la force. Le bras de levier $b$ est la distance de $O$ à la droite d’action de la force. Pour des forces situées dans un plan perpendiculaire à l’axe $z$, on a $\tau_z = \pm F b$. Le signe est positif si la force tend à faire tourner le solide dans le sens trigonométrique.
:::

:::formula{#momento-angolare titolo="Moment cinétique"}
$$
\vec{L}_O = \vec{r} \times m\vec{v},
\qquad
L_z = I\omega
$$
La deuxième formule s’applique à un solide en rotation autour de l’axe fixe $z$, où $I$ est le moment d’inertie par rapport à cet axe. Pour un point en mouvement circulaire de rayon $r$, on a $L_z = m r^2 \omega$.
:::

:::formula{#momento-di-inerzia titolo="Moment d’inertie"}
$$
I = \sum_i m_i R_i^2,
\qquad
I = \int R^2\,dm
$$
$R_i$ est la distance du point $i$ à l’axe. Le moment d’inertie dépend de l’axe choisi. Il est additif, de sorte que le moment d’inertie d’un solide composé est la somme des moments d’inertie de ses parties par rapport à un même axe.
:::

:::formula{#momenti-di-inerzia-notevoli titolo="Moments d’inertie des corps homogènes"}
| Corps et axe | $I$ |
| --- | --- |
| Tige de longueur $L$, axe passant par son centre | $\dfrac{1}{12} M L^2$ |
| Tige de longueur $L$, axe passant par une extrémité | $\dfrac{1}{3} M L^2$ |
| Anneau ou cylindre creux à paroi mince, axe de symétrie | $M R^2$ |
| Disque ou cylindre plein, axe de symétrie | $\dfrac{1}{2} M R^2$ |
| Sphère pleine, axe passant par son centre | $\dfrac{2}{5} M R^2$ |

Pour la tige, les deux axes indiqués sont perpendiculaires à la tige. Pour changer d’axe, on utilise le théorème des axes parallèles.
:::

:::formula{#teorema-di-steiner titolo="Théorème de Huygens-Steiner"}
$$
I = I_C + M d^2
$$
$I_C$ est le moment d’inertie par rapport à un axe passant par le centre de masse et $I$ le moment d’inertie par rapport à un axe *parallèle* situé à une distance $d$ du premier. Pour une tige, par exemple, on a $\dfrac{1}{12} M L^2 + M\left(\dfrac{L}{2}\right)^2 = \dfrac{1}{3} M L^2$.
:::

:::formula{#equazione-rotazione-asse-fisso titolo="Théorème du moment cinétique et rotation autour d’un axe fixe"}
$$
\frac{d\vec{L}_O}{dt} = \vec{\tau}_O^{(e)},
\qquad
\tau_z = I\alpha
$$
$\vec{\tau}_O^{(e)}$ est le moment résultant des seules forces extérieures par rapport au point $O$, qui est fixe ou confondu avec le centre de masse. Dans la deuxième formule, $I$ est le moment d’inertie par rapport à l’axe fixe et $\tau_z$ le moment des forces extérieures par rapport à cet axe. Les réactions d’un axe sans frottement ont un moment nul par rapport à cet axe. Dans les problèmes avec un fil et une poulie de masse non négligeable, la relation $a = \alpha R$ s’applique si le fil ne glisse pas.
:::

:::formula{#energia-cinetica-di-rotazione titolo="Énergie, travail et puissance en rotation"}
$$
K = \frac{1}{2} I\omega^2,
\qquad
W = \int_{\theta_1}^{\theta_2} \tau_z\,d\theta = \frac{1}{2} I\omega_2^2 - \frac{1}{2} I\omega_1^2,
\qquad
P = \tau_z\,\omega
$$
Les formules s’appliquent à la rotation autour d’un axe fixe. On note le travail $W$ pour le distinguer du moment cinétique $L$. L’égalité entre le travail et la variation d’énergie cinétique suppose que l’axe soit sans frottement.
:::

:::formula{#energia-corpo-rigido titolo="Énergies cinétique et potentielle d’un solide"}
$$
K = \frac{1}{2} M v_C^2 + \frac{1}{2} I_C\,\omega^2,
\qquad
U = M g z_C
$$
$I_C$ est le moment d’inertie par rapport à un axe de direction fixe passant par le centre de masse $C$. La grandeur $z_C$ est la hauteur de $C$. Si les forces qui travaillent sont conservatives, la somme $K + U$ se conserve. Pour une tige lâchée sans vitesse initiale depuis la verticale et pivotant autour d’une extrémité, on a $\omega = \sqrt{\dfrac{3g}{L}}$ lorsque la tige atteint l’horizontale.
:::

:::formula{#conservazione-momento-angolare titolo="Conservation du moment cinétique"}
$$
I_1\,\omega_1 = I_2\,\omega_2
$$
La formule s’applique si le moment résultant des forces extérieures par rapport à l’axe est nul et si, à chaque instant, le système tourne d’un seul bloc autour de cet axe. Le moment d’inertie peut varier, comme lorsqu’un patineur rapproche les bras du corps. L’énergie cinétique de rotation varie en général.
:::

:::formula{#urti-con-asse-fisso titolo="Choc avec un solide en rotation autour d’un axe fixe"}
$$
m v_0 d = \left( I_O + m d^2 \right) \omega
$$
Un projectile de masse $m$ se fiche dans un solide initialement immobile, monté sur un pivot sans frottement. Sa vitesse $v_0$ est perpendiculaire à l’axe et la droite qui porte sa trajectoire passe à une distance $d$ de l’axe. Le moment cinétique par rapport à l’axe se conserve. La quantité de mouvement varie sous l’effet de l’impulsion exercée par le pivot.
:::

:::formula{#rotolamento-puro titolo="Roulement sans glissement"}
$$
v_C = \omega R,
\qquad
a_C = \alpha R,
\qquad
K = \frac{1}{2}\left( M + \frac{I_C}{R^2} \right) v_C^2
$$
Le solide de rayon $R$ roule sans glisser. La vitesse du point de contact est donc nulle. La force de frottement statique s’exerce au point de contact et ne travaille pas.
:::

:::formula{#rotolamento-piano-inclinato titolo="Roulement sur un plan incliné"}
$$
a_C = \frac{g\sin\beta}{1 + k},
\qquad
f = \frac{k}{1 + k}\,M g\sin\beta,
\qquad
v_C = \sqrt{\frac{2 g h}{1 + k}}
$$
Le moment d’inertie du solide vérifie $I_C = k M R^2$, avec $k = \dfrac{2}{5}$ pour une sphère pleine, $\dfrac{1}{2}$ pour un cylindre plein et $1$ pour un anneau. Le solide part du repos sur un plan incliné d’un angle $\beta$. Le roulement sans glissement est possible *seulement si* $\mu_s \geq \dfrac{k}{1 + k}\tan\beta$. La vitesse du centre de masse $v_C$ correspond à une dénivellation $h$.
:::

:::formula{#condizioni-di-equilibrio titolo="Équilibre statique d’un solide"}
$$
\begin{cases}
\vec{R}^{(e)} = \vec{0} \\[4pt]
\vec{\tau}_O^{(e)} = \vec{0}
\end{cases}
$$
$$
F_1\,b_1 = F_2\,b_2
$$
Les deux conditions doivent être satisfaites simultanément. Pour des forces coplanaires, elles s’écrivent $R_x = 0$, $R_y = 0$ et $\tau_z = 0$. Si la résultante est nulle, le moment résultant est indépendant du point de référence. On peut donc choisir un point où s’appliquent les forces inconnues. La deuxième formule exprime la condition d’équilibre d’un levier, où $b_1$ et $b_2$ sont les bras de levier des deux forces par rapport au point d’appui.
:::

## Gravitation

Les lois et leurs conséquences sont présentées dans le chapitre [Gravitation](/fr/fisica-1/gravitazione/teoria).

:::formula{#legge-di-gravitazione-universale titolo="Loi de la gravitation universelle"}
$$
F = G\,\frac{m_1 m_2}{r^2},
\qquad
G = 6{,}67 \cdot 10^{-11}\,\mathrm{N\cdot m^2/kg^2}
$$
La formule s’applique à des masses ponctuelles ou à des corps à symétrie sphérique. La grandeur $r$ désigne la distance entre leurs centres. La force est attractive et s’exerce suivant la droite qui joint les centres. En présence de plusieurs masses, on additionne les forces vectoriellement.
:::

:::formula{#campo-gravitazionale titolo="Champ gravitationnel"}
$$
\vec{g} = \frac{\vec{F}}{m},
\qquad
g = \frac{GM}{r^2}
$$
La deuxième formule donne la norme du champ créé par une masse ponctuelle ou un corps à symétrie sphérique de masse $M$, à une distance $r$ du centre et à l’extérieur du corps. Le champ est dirigé vers $M$. Le champ créé par plusieurs masses est la somme vectorielle de leurs champs.
:::

:::formula{#energia-potenziale-gravitazionale titolo="Énergie potentielle gravitationnelle et potentiel gravitationnel"}
$$
U(r) = -\,\frac{G M m}{r},
\qquad
V(r) = -\,\frac{GM}{r},
\qquad
L_{A \to B} = G M m \left( \frac{1}{r_B} - \frac{1}{r_A} \right)
$$
On choisit l’énergie potentielle nulle à l’infini. On a donc $U < 0$ pour toute distance $r$ finie. Pour un système de plusieurs masses, on a $U = -\displaystyle\sum_{i < j} \frac{G m_i m_j}{r_{ij}}$, avec un terme par paire distincte.
:::

:::formula{#guscio-e-sfera titolo="Coquille sphérique et sphère homogène"}
$$
g_{\mathrm{coque}}(r) =
\begin{cases}
\dfrac{GM}{r^2} & \text{si } r > R \\[10pt]
0 & \text{si } r < R
\end{cases}
\qquad
g_{\mathrm{sphère}}(r) =
\begin{cases}
\dfrac{GM}{r^2} & \text{si } r \geq R \\[10pt]
\dfrac{GM}{R^3}\,r & \text{si } r \leq R
\end{cases}
$$
La coquille et la sphère sont homogènes, de masse $M$ et de rayon $R$. À l’extérieur, le champ est celui d’une masse ponctuelle placée au centre.
:::

:::formula{#variazione-di-g titolo="Accélération de la pesanteur en surface, en altitude et en profondeur"}
$$
g_0 = \frac{GM}{R^2},
\qquad
g(h) = g_0\,\frac{R^2}{(R + h)^2} \approx g_0 \left( 1 - \frac{2h}{R} \right),
\qquad
g(d) = g_0 \left( 1 - \frac{d}{R} \right)
$$
Pour la Terre, on a $M_T = 5{,}97 \cdot 10^{24}\,\mathrm{kg}$, $R_T = 6{,}37 \cdot 10^6\,\mathrm{m}$ et $g_0 = 9{,}81\,\mathrm{m/s^2}$, ainsi que la relation $GM = g_0 R^2$. L’approximation en altitude suppose que $h$ soit très petite devant $R$. La formule en profondeur s’applique à une planète homogène.
:::

:::formula{#orbita-circolare titolo="Vitesse et période sur une orbite circulaire"}
$$
v = \sqrt{\frac{GM}{r}},
\qquad
T = 2\pi\,\sqrt{\frac{r^3}{GM}},
\qquad
\frac{T^2}{r^3} = \frac{4\pi^2}{GM}
$$
Le satellite décrit une orbite circulaire de rayon $r$ mesuré depuis le centre de la planète. La masse $M$ du corps central est très grande devant celle du satellite. La troisième formule exprime la troisième loi de Kepler. Pour une orbite elliptique, on utilise le demi-grand axe à la place de $r$. Pour un satellite géostationnaire, on a $r = 4{,}21 \cdot 10^7\,\mathrm{m}$.
:::

:::formula{#energia-di-un-satellite titolo="Énergie d’un satellite en orbite circulaire"}
$$
K = \frac{GMm}{2r},
\qquad
U = -\,\frac{GMm}{r},
\qquad
E = -\,\frac{GMm}{2r}
$$
Ces formules s’appliquent à une orbite circulaire, en prenant $U$ nulle à l’infini. Le travail nécessaire pour faire passer le satellite de l’orbite $r_1$ à l’orbite $r_2 > r_1$ vaut $\dfrac{GMm}{2}\left(\dfrac{1}{r_1} - \dfrac{1}{r_2}\right)$.
:::

:::formula{#velocita-di-fuga titolo="Vitesse de libération et mouvement lié"}
$$
v_f = \sqrt{\frac{2GM}{R}} = \sqrt{2 g_0 R},
\qquad
r_{\mathrm{max}} = \frac{GMm}{|E|}
$$
La vitesse de libération est calculée à la surface d’une planète de rayon $R$, en négligeant l’atmosphère et la rotation. Le mouvement est lié si $E = \dfrac{1}{2} m v^2 - \dfrac{GMm}{r} < 0$. Dans ce cas, la distance au centre ne dépasse pas $r_{\mathrm{max}}$. Si $E \geq 0$, le corps atteint l’infini avec une vitesse $\sqrt{\dfrac{2E}{m}}$.
:::

:::formula{#seconda-legge-di-keplero titolo="Deuxième loi de Kepler"}
$$
\frac{dA}{dt} = \frac{|\vec{L}|}{2m} = \text{constante},
\qquad
r_p v_p = r_a v_a
$$
La vitesse aréolaire est constante parce que la force gravitationnelle est centrale et que le moment cinétique par rapport au centre d’attraction se conserve. La deuxième formule relie les distances et les vitesses au périhélie et à l’aphélie, où le vecteur vitesse est perpendiculaire au rayon vecteur.
:::

:::attenzione
La formule $U = mgh$ ne s’applique qu’aux altitudes faibles devant le rayon de la planète. Pour déplacer un corps de la surface terrestre à l’altitude $h = R_T$, il faut fournir une énergie $\Delta U = GM_T m\left(\dfrac{1}{R_T} - \dfrac{1}{2R_T}\right) = \dfrac{1}{2}\,m g_0 R_T$, soit la moitié de la valeur $m g_0 R_T$ donnée par $mgh$.
:::

## Fluides au repos

Les lois de la statique des fluides sont établies dans le chapitre [Mécanique des fluides](/fr/fisica-1/fluidi/teoria).

:::formula{#densita-e-pressione titolo="Masse volumique, pression et unités"}
$$
\rho = \frac{m}{V},
\qquad
p = \frac{F_\perp}{A}
$$
$$
1\,\mathrm{atm} = 1{,}013 \cdot 10^5\,\mathrm{Pa} = 760\,\mathrm{mmHg},
\qquad
1\,\mathrm{bar} = 10^5\,\mathrm{Pa}
$$
$F_\perp$ est la composante de la force perpendiculaire à la surface d’aire $A$. Pour l’eau, on a $\rho = 1{,}00 \cdot 10^3\,\mathrm{kg/m^3}$ et pour le mercure, $13{,}6 \cdot 10^3\,\mathrm{kg/m^3}$.
:::

:::formula{#legge-di-stevino titolo="Loi de Stevin et pression relative"}
$$
p_2 = p_1 + \rho g\,(y_1 - y_2),
\qquad
p = p_0 + \rho g h,
\qquad
p - p_0 = \rho g h
$$
Cette loi s’applique à un fluide incompressible au repos. L’axe $y$ est orienté vers le haut et $h$ est la profondeur sous la surface libre, où la pression vaut $p_0$. Dans un même fluide, les points situés à la même altitude sont à la même pression. La différence $p - p_0$ est la pression relative mesurée par un manomètre. Si l’autre côté d’une paroi est au contact de l’air, la pression relative suffit pour calculer la résultante des forces de pression.
:::

:::formula{#tubo-a-u-e-barometro titolo="Tube en U et baromètre"}
$$
\rho_1 h_1 = \rho_2 h_2,
\qquad
p_0 = \rho_{\mathrm{Hg}}\, g h
$$
Dans un tube en U contenant deux liquides non miscibles, $h_1$ et $h_2$ sont les hauteurs des colonnes au-dessus de l’interface. Dans le baromètre de Torricelli, $h$ est la hauteur de la colonne de mercure au-dessus de la surface libre de la cuve, soit environ $760\,\mathrm{mm}$ au niveau de la mer.
:::

:::formula{#forza-su-una-parete titolo="Force exercée sur une paroi verticale"}
$$
F = \frac{1}{2}\,\rho g w H^2
$$
La paroi est rectangulaire et de largeur $w$. Le liquide atteint une hauteur $H$ d’un côté de la paroi, l’autre côté étant au contact de l’air. On obtient la force en intégrant la pression relative $\rho g z$ sur des bandes horizontales situées à la profondeur $z$.
:::

:::formula{#torchio-idraulico titolo="Principe de Pascal et presse hydraulique"}
$$
F_2 = \frac{A_2}{A_1}\, F_1,
\qquad
s_2 = \frac{A_1}{A_2}\, s_1
$$
Le liquide est incompressible et les pistons, de masse négligeable, sont à la même altitude. La force est multipliée par le rapport des aires des pistons et le déplacement est divisé par ce même rapport. On a donc $F_1 s_1 = F_2 s_2$.
:::

:::formula{#principio-di-archimede titolo="Principe d’Archimède et poids apparent"}
$$
S = \rho_f\, V_{\mathrm{imm}}\, g,
\qquad
P_{\mathrm{app}} = P - S = (\rho_c - \rho_f)\, V g
$$
La poussée d’Archimède $S$ est verticale et dirigée vers le haut. Les grandeurs $\rho_f$ et $V_{\mathrm{imm}}$ désignent respectivement la masse volumique du fluide et le volume immergé. La formule du poids apparent s’applique à un corps homogène de masse volumique $\rho_c$ entièrement immergé. On en déduit $\dfrac{\rho_c}{\rho_f} = \dfrac{P}{P - P_{\mathrm{app}}}$.
:::

:::formula{#condizione-di-galleggiamento titolo="Flottaison"}
$$
\frac{V_{\mathrm{imm}}}{V} = \frac{\rho_c}{\rho_f}
$$
La formule s’applique à un corps homogène flottant, pour lequel $\rho_c < \rho_f$, si l’on néglige les forces exercées par l’air. Si $\rho_c = \rho_f$, le corps immergé est en équilibre à toute profondeur. Si $\rho_c > \rho_f$, il coule.
:::

## Fluides en mouvement

Le chapitre [Mécanique des fluides](/fr/fisica-1/fluidi/teoria) traite également de la dynamique des fluides, y compris le théorème de Bernoulli et ses applications.

:::formula{#equazione-di-continuita titolo="Débit et équation de continuité"}
$$
Q = \frac{dV}{dt} = A v,
\qquad
A_1 v_1 = A_2 v_2
$$
On suppose la vitesse uniforme sur toute la section droite d’aire $A$. L’équation de continuité s’applique à un fluide incompressible en écoulement permanent. Si le diamètre d’une conduite circulaire est divisé par deux, la vitesse est multipliée par quatre.
:::

:::formula{#teorema-di-bernoulli titolo="Théorème de Bernoulli"}
$$
p_1 + \frac{1}{2}\rho v_1^2 + \rho g y_1 = p_2 + \frac{1}{2}\rho v_2^2 + \rho g y_2
$$
Le théorème s’applique à un **fluide parfait**, incompressible et sans viscosité, en écoulement permanent. Il relie deux sections d’une même conduite ou deux points d’une même ligne de courant. Pour $v_1 = v_2 = 0$, on retrouve la loi de Stevin.
:::

:::formula{#teorema-di-torricelli titolo="Théorème de Torricelli"}
$$
v = \sqrt{2 g h},
\qquad
Q = a\sqrt{2gh}
$$
Le réservoir est ouvert à l’atmosphère. L’orifice, d’aire $a$ très petite devant celle de la surface libre, est situé à une profondeur $h$ sous cette surface. On suppose le liquide parfait. À la sortie, le jet suit la trajectoire d’un projectile.
:::

:::formula{#tubo-di-venturi titolo="Tube de Venturi"}
$$
v_1 = \sqrt{\frac{2\,\Delta p}{\rho\left( \dfrac{A_1^2}{A_2^2} - 1 \right)}},
\qquad
\Delta p = \rho g\, \Delta h
$$
Un fluide parfait s’écoule dans une conduite horizontale de section $A_1$ présentant un rétrécissement de section $A_2 < A_1$. La différence de pression vaut $\Delta p = p_1 - p_2$. La deuxième formule s’applique lorsque la pression est mesurée à l’aide de deux tubes verticaux ouverts, remplis du même liquide, entre lesquels on observe une différence de niveau $\Delta h$.
:::

:::formula{#viscosita-e-poiseuille titolo="Viscosité, loi de Poiseuille et nombre de Reynolds"}
$$
F = \eta\, A\, \frac{v}{d},
\qquad
Q = \frac{\pi R^4\, \Delta p}{8\, \eta L},
\qquad
\mathrm{Re} = \frac{\rho\, v D}{\eta}
$$
Ces formules s’appliquent aux fluides newtoniens. La viscosité dynamique $\eta$ s’exprime en $\mathrm{Pa\cdot s}$. La loi de Poiseuille s’applique à une conduite cylindrique horizontale de rayon $R$ et de longueur $L$ en régime laminaire permanent, lorsque le nombre de Reynolds $\mathrm{Re}$ est inférieur à environ $2000$.
:::

## Température, chaleur et calorimétrie

Les définitions et les lois expérimentales sont données au chapitre [Température, chaleur et premier principe de la thermodynamique](/fr/fisica-1/primo-principio/teoria).

:::formula{#scale-termometriche titolo="Échelles de température"}
$$
T = t_C + 273{,}15,
\qquad
t_F = \frac{9}{5}\,t_C + 32,
\qquad
\Delta T = \Delta t_C
$$
$T$ s’exprime en kelvins, $t_C$ en degrés Celsius et $t_F$ en degrés Fahrenheit. Dans les formules où figure $T$, comme l’équation d’état d’un gaz, la température doit être exprimée en kelvins. Pour une variation de température $\Delta T$, les échelles Kelvin et Celsius donnent la même valeur numérique.
:::

:::formula{#dilatazione-termica titolo="Dilatation thermique"}
$$
\Delta L = \alpha\, L_0\, \Delta T,
\qquad
\Delta S = 2\alpha\, S_0\, \Delta T,
\qquad
\Delta V = \beta\, V_0\, \Delta T, \quad \beta = 3\alpha
$$
Ces formules s’appliquent aux solides homogènes et isotropes pour de faibles variations de température. Un trou se dilate comme s’il était rempli du même matériau. Lorsqu’on chauffe un récipient rempli à ras bord en même temps que le liquide qu’il contient, un volume $(\beta_{\ell} - 3\alpha_r)\,V_0\,\Delta T$ de liquide déborde.
:::

:::formula{#calore-specifico titolo="Capacité thermique et capacité thermique massique"}
$$
C = \frac{Q}{\Delta T},
\qquad
Q = m\,c\,\Delta T,
\qquad
Q = m \int_{T_i}^{T_f} c(T)\, dT
$$
$Q$ est la quantité de chaleur absorbée, positive lorsque la température augmente. On suppose qu’il n’y a pas de changement d’état. La deuxième formule suppose que la capacité thermique massique $c$ est constante. Pour l’eau, on a $c_a = 4186\,\mathrm{J/(kg\cdot K)}$.
:::

:::formula{#temperatura-di-equilibrio titolo="Température d’équilibre"}
$$
\sum_i Q_i = 0,
\qquad
T_e = \frac{m_1 c_1 T_1 + m_2 c_2 T_2}{m_1 c_1 + m_2 c_2}
$$
Le système est thermiquement isolé et $Q_i$ désigne la quantité de chaleur absorbée par chacun des corps. La deuxième formule s’applique à deux corps sans changement d’état. On tient compte d’un calorimètre réel en lui associant une masse d’eau égale à sa valeur en eau $m_e$.
:::

:::formula{#calore-latente titolo="Chaleur latente"}
$$
Q = \pm\, m\,\lambda
$$
$$
\lambda_f = 3{,}33 \cdot 10^5\,\mathrm{J/kg},
\qquad
\lambda_v = 2{,}26 \cdot 10^6\,\mathrm{J/kg}
$$
Le signe est positif pour la fusion et la vaporisation, négatif pour la solidification et la condensation. Lors d’un changement d’état à pression constante, la température reste constante. Les valeurs indiquées sont celles de l’eau à $1\,\mathrm{atm}$. Dans un bilan thermique comportant des changements d’état, on vérifie d’abord si la chaleur disponible suffit à achever la fusion.
:::

:::formula{#propagazione-del-calore titolo="Conduction et rayonnement"}
$$
P = \frac{Q}{\Delta t} = k\,A\,\frac{T_1 - T_2}{d},
\qquad
P = e\,\sigma\,A\,T^4
$$
La loi de Fourier s’applique en régime permanent à une paroi plane d’épaisseur $d$ et d’aire $A$. La conductivité thermique $k$ s’exprime en $\mathrm{W/(m\cdot K)}$. La loi de Stefan-Boltzmann donne la puissance rayonnée par un corps à la température absolue $T$, avec $\sigma = 5{,}67 \cdot 10^{-8}\,\mathrm{W/(m^2\cdot K^4)}$ et une émissivité vérifiant $0 \leq e \leq 1$.
:::

## Gaz parfait et premier principe de la thermodynamique

Le premier principe et les transformations d’un gaz parfait sont abordés dans le chapitre [Température, chaleur et premier principe de la thermodynamique](/fr/fisica-1/primo-principio/teoria).

:::formula{#equazione-di-stato titolo="Équation d’état du gaz parfait"}
$$
pV = nRT,
\qquad
pV = N k_B T,
\qquad
n = \frac{m}{M}
$$
$$
R = 8{,}314\,\mathrm{J/(mol\cdot K)},
\qquad
N_A = 6{,}022 \cdot 10^{23}\,\mathrm{mol^{-1}},
\qquad
k_B = \frac{R}{N_A} = 1{,}38 \cdot 10^{-23}\,\mathrm{J/K}
$$
L’équation s’applique aux états d’équilibre, avec $p$ en pascals, $V$ en mètres cubes et $T$ en kelvins. La grandeur $M$ représente la masse molaire. À $0\,^\circ\mathrm{C}$ et sous une pression de $1\,\mathrm{atm}$, une mole occupe un volume de $22{,}4\,\mathrm{L}$.
:::

:::formula{#leggi-dei-gas titolo="Lois de Boyle-Mariotte, de Charles et de Gay-Lussac"}
$$
pV = \text{constante},
\qquad
\frac{V}{T} = \text{constante},
\qquad
\frac{p}{T} = \text{constante}
$$
Ces trois lois s’appliquent à une quantité fixe de gaz parfait, respectivement à température, à pression et à volume constants. Pour deux états, elles se résument à la relation $\dfrac{p_1 V_1}{T_1} = \dfrac{p_2 V_2}{T_2}$.
:::

:::attenzione
Dans l’équation d’état et dans les lois de Charles et de Gay-Lussac, la température s’exprime en kelvins. Lorsqu’on chauffe un gaz à volume constant de $27\,^\circ\mathrm{C}$ à $54\,^\circ\mathrm{C}$, sa température absolue passe de $300\,\mathrm{K}$ à $327\,\mathrm{K}$. Sa pression ne double donc pas, elle augmente d’environ $9\%$.
:::

:::formula{#lavoro-termodinamico titolo="Travail en thermodynamique"}
$$
L = \int_{V_i}^{V_f} p\, dV,
\qquad
L = p\,(V_f - V_i) \ \text{ à pression constante}
$$
$L$ est le travail fourni par le système au cours d’une transformation quasi statique. Il est positif lors d’une détente. Dans le plan $(V, p)$, le travail est l’aire sous la courbe de la transformation, affectée du signe de $dV$.
:::

:::formula{#primo-principio titolo="Premier principe de la thermodynamique"}
$$
\Delta U = Q - L,
\qquad
dU = \delta Q - \delta L
$$
Pour un système fermé passant d’un état d’équilibre à un autre, $Q$ est la chaleur *absorbée* par le système et $L$ le travail *fourni* par le système. La grandeur $U$ est une fonction d’état, tandis que $Q$ et $L$ dépendent de la transformation suivie. Pour une transformation adiabatique, $\Delta U = -L$. À volume constant, $\Delta U = Q$. Sur un cycle, $Q = L$.
:::

:::formula{#energia-interna-e-calori-molari titolo="Énergie interne et capacités thermiques molaires d’un gaz parfait"}
$$
\Delta U = n\,c_V\,(T_f - T_i),
\qquad
c_p - c_V = R,
\qquad
\gamma = \frac{c_p}{c_V}
$$
$$
\text{gaz monatomique : } c_V = \frac{3}{2}R, \ \gamma = \frac{5}{3};
\qquad
\text{gaz diatomique : } c_V = \frac{5}{2}R, \ \gamma = \frac{7}{5}
$$
L’énergie interne d’un gaz parfait ne dépend que de la température. La première formule s’applique donc à *toute* transformation, même lorsque le volume varie. Les valeurs indiquées pour les gaz diatomiques sont valables à température ambiante.
:::

:::formula{#trasformazione-isocora-isobara titolo="Transformations isochore et isobare"}
$$
\text{transformation isochore :} \quad \frac{p}{T} = \text{constante}, \qquad L = 0, \qquad Q = n\,c_V\,\Delta T
$$
$$
\text{transformation isobare :} \quad \frac{V}{T} = \text{constante}, \qquad L = p\,\Delta V = nR\,\Delta T, \qquad Q = n\,c_p\,\Delta T
$$
Ces formules s’appliquent à $n$ moles de gaz parfait subissant des transformations quasi statiques. Dans les deux cas, on a $\Delta U = n\,c_V\,\Delta T$.
:::

:::formula{#trasformazione-isoterma titolo="Transformation isotherme"}
$$
pV = \text{constante},
\qquad
\Delta U = 0,
\qquad
Q = L = nRT \ln\frac{V_f}{V_i} = nRT \ln\frac{p_i}{p_f}
$$
Ces formules s’appliquent à un gaz parfait subissant une transformation isotherme quasi statique à la température $T$. Le gaz absorbe de la chaleur lors de la détente et en cède lors de la compression.
:::

:::formula{#trasformazione-adiabatica titolo="Transformation adiabatique"}
$$
pV^{\gamma} = \text{constante},
\qquad
TV^{\gamma - 1} = \text{constante},
\qquad
T p^{\frac{1 - \gamma}{\gamma}} = \text{constante}
$$
$$
Q = 0,
\qquad
L = -\Delta U = n\,c_V\,(T_i - T_f) = \frac{p_i V_i - p_f V_f}{\gamma - 1}
$$
Les relations de la première ligne s’appliquent à une transformation adiabatique quasi statique et réversible d’un gaz parfait. Pour une transformation adiabatique irréversible, les relations $Q = 0$ et $L = n\,c_V\,(T_i - T_f)$ restent valables. Lors d’une détente contre une pression extérieure constante $p_e$, on a $L = p_e\,(V_f - V_i)$.
:::

:::formula{#cicli-termodinamici titolo="Cycles thermodynamiques"}
$$
\Delta U = 0,
\qquad
Q_{\mathrm{tot}} = L_{\mathrm{tot}},
\qquad
L_{\mathrm{rett}} = (p_2 - p_1)(V_2 - V_1)
$$
Pour un cycle quasi statique, $|L_{\mathrm{tot}}|$ représente l’aire délimitée par le cycle dans le plan $(V, p)$. Le travail $L_{\mathrm{tot}}$ est positif si le cycle est parcouru dans le sens horaire et négatif dans le sens inverse. La troisième formule s’applique à un cycle rectangulaire composé de deux isobares et de deux isochores, parcouru dans le sens horaire. Pour chaque branche, la chaleur échangée se calcule à l’aide de la relation $Q = \Delta U + L$.
:::

## Deuxième principe, moteurs thermiques et entropie

Les énoncés et les démonstrations sont données au chapitre [Deuxième principe, moteurs thermiques et entropie](/fr/fisica-1/secondo-principio/teoria).

:::formula{#macchina-termica titolo="Moteur thermique et rendement"}
$$
L = Q_{\mathrm{ass}} - Q_{\mathrm{ced}},
\qquad
\eta = \frac{L}{Q_{\mathrm{ass}}} = 1 - \frac{Q_{\mathrm{ced}}}{Q_{\mathrm{ass}}}
$$
$$
L = Q_1 + Q_2,
\qquad
\eta = 1 + \frac{Q_2}{Q_1} = 1 - \frac{|Q_2|}{Q_1}
$$
$Q_{\mathrm{ass}}$ et $Q_{\mathrm{ced}}$ sont des quantités positives rapportées à un cycle. Dans la deuxième ligne, le moteur fonctionne entre deux sources de températures $T_1 > T_2$. Les quantités de chaleur $Q_1 > 0$ et $Q_2 < 0$ suivent la convention de signe du premier principe.
:::

:::formula{#frigorifero-e-pompa-di-calore titolo="Réfrigérateur et pompe à chaleur"}
$$
|Q_1| = Q_2 + |L|,
\qquad
\varepsilon = \frac{Q_2}{|L|},
\qquad
\varepsilon_{\mathrm{pc}} = \frac{|Q_1|}{|L|} = \varepsilon + 1
$$
À chaque cycle, l’appareil prélève une quantité de chaleur $Q_2 > 0$ à la source froide, cède une quantité de chaleur $|Q_1|$ à la source chaude et reçoit un travail $|L|$. Les coefficients de performance peuvent être supérieurs à $1$.
:::

:::formula{#rendimento-di-carnot titolo="Cycle de Carnot"}
$$
\frac{Q_2}{Q_1} = -\frac{T_2}{T_1},
\qquad
\eta_C = 1 - \frac{T_2}{T_1}
$$
$$
\varepsilon_C = \frac{T_2}{T_1 - T_2},
\qquad
\varepsilon_{\mathrm{pc},C} = \frac{T_1}{T_1 - T_2}
$$
Le cycle est réversible. Les échanges de chaleur ont lieu avec deux sources seulement, de températures $T_1 > T_2$ exprimées en kelvins. Pour un gaz parfait, les quantités de chaleur échangées au cours des transformations isothermes sont $Q_1 = nRT_1 \ln\dfrac{V_B}{V_A}$ et $Q_2 = -\,nRT_2 \ln\dfrac{V_C}{V_D}$, avec $\dfrac{V_B}{V_A} = \dfrac{V_C}{V_D}$.
:::

:::formula{#teorema-di-carnot titolo="Théorème de Carnot et bilan d’un moteur thermique"}
$$
\eta \leq 1 - \frac{T_2}{T_1},
\qquad
\frac{Q_1}{T_1} + \frac{Q_2}{T_2} \leq 0
$$
Ces inégalités s’appliquent à tout moteur fonctionnant entre deux sources de températures $T_1 > T_2$. L’égalité n’est atteinte *que* pour les moteurs réversibles. Un moteur dont les caractéristiques ne vérifient pas ces inégalités contreviendrait au deuxième principe et ne peut donc pas exister.
:::

:::attenzione
Dans la formule du rendement de Carnot, les températures doivent être exprimées en kelvins. Entre $500\,^\circ\mathrm{C}$ et $20\,^\circ\mathrm{C}$, le rendement vaut $\eta_C = 1 - \dfrac{293{,}15}{773{,}15} \approx 0{,}62$. Le rapport des températures en degrés Celsius donnerait à tort $1 - \dfrac{20}{500} = 0{,}96$.
:::

:::formula{#disuguaglianza-di-clausius titolo="Inégalité de Clausius"}
$$
\sum_{i=1}^{n} \frac{Q_i}{T_i} \leq 0,
\qquad
\oint \frac{\delta Q}{T} \leq 0
$$
Le système décrit un cycle. La quantité de chaleur $Q_i$ est celle que le système reçoit de la source à la température $T_i$. La grandeur $T$ désigne la température de la source qui fournit $\delta Q$. L’égalité est vérifiée pour les cycles réversibles.
:::

:::formula{#entropia titolo="Entropie"}
$$
S(B) - S(A) = \int_A^B \left( \frac{\delta Q}{T} \right)_{\mathrm{rev}},
\qquad
S(B) - S(A) \geq \int_A^B \frac{\delta Q}{T}
$$
Dans la définition, l’intégrale se calcule le long d’un chemin réversible quelconque de $A$ à $B$. Même si la transformation est irréversible, on calcule donc $\Delta S$ en empruntant un chemin réversible entre les mêmes états. Dans l’inégalité, la transformation peut être quelconque et $T$ désigne la température des sources. Lors d’une transformation réversible, $Q = \displaystyle\int T\, dS$ représente l’aire algébrique sous la courbe dans le plan $(S, T)$.
:::

:::formula{#entropia-del-gas-perfetto titolo="Variation d’entropie d’un gaz parfait"}
$$
\Delta S = n c_V \ln\frac{T_B}{T_A} + nR \ln\frac{V_B}{V_A} = n c_p \ln\frac{T_B}{T_A} - nR \ln\frac{p_B}{p_A}
$$
La formule s’applique entre deux états d’équilibre pour toute transformation, même irréversible, car $S$ est une fonction d’état. Lors de la détente libre de $n$ moles de gaz jusqu’au double du volume initial, on a $\Delta S = nR\ln 2$, bien que $Q = 0$.
:::

:::formula{#entropia-casi-particolari titolo="Entropie lors des transformations d’un gaz parfait"}
$$
\begin{aligned}
&\text{transformation isotherme :} && \Delta S = nR \ln\frac{V_B}{V_A} = \frac{Q}{T} \\[4pt]
&\text{transformation isochore :} && \Delta S = n c_V \ln\frac{T_B}{T_A} \\[4pt]
&\text{transformation isobare :} && \Delta S = n c_p \ln\frac{T_B}{T_A} \\[4pt]
&\text{transformation adiabatique réversible :} && \Delta S = 0
\end{aligned}
$$
Ces formules découlent de l’expression de la variation d’entropie d’un gaz parfait. Lors d’une transformation isotherme, l’égalité $\Delta S = \dfrac{Q}{T}$ suppose que la transformation soit réversible.
:::

:::formula{#entropia-di-corpi-e-serbatoi titolo="Entropie des sources thermiques et des corps, changements d’état"}
$$
\Delta S_{\mathrm{serb}} = \frac{Q}{T},
\qquad
\Delta S_{\mathrm{corps}} = m c \ln\frac{T_B}{T_A},
\qquad
\Delta S = \pm\,\frac{m \lambda}{T}
$$
$Q$ est la quantité de chaleur absorbée par une source à température constante $T$. La deuxième formule s’applique à un corps de capacité thermique massique constante $c$ dont la température passe de $T_A$ à $T_B$. La troisième concerne un changement d’état à la température $T$, avec un signe positif pour la fusion et la vaporisation.
:::

:::formula{#aumento-dell-entropia titolo="Principe d’accroissement de l’entropie"}
$$
\Delta S_{\mathrm{u}} = \sum \Delta S \geq 0
$$
L’inégalité s’applique à un système isolé, en particulier à l’univers constitué du système et de toutes les sources et de tous les corps avec lesquels il interagit. L’égalité n’est vérifiée *que* pour les transformations réversibles. Lorsqu’une quantité de chaleur $Q$ passe d’une source à la température $T_1$ à une source à la température $T_2 < T_1$, on a $\Delta S_{\mathrm{u}} = Q\left(\dfrac{1}{T_2} - \dfrac{1}{T_1}\right) > 0$.
:::

:::formula{#lavoro-perso titolo="Entropie et travail perdu"}
$$
\Delta S_{\mathrm{u}} = -\frac{Q_1}{T_1} - \frac{Q_2}{T_2},
\qquad
L_{\mathrm{rev}} - L = T_2\, \Delta S_{\mathrm{u}}
$$
Ces formules s’appliquent à un moteur qui, au cours d’un cycle, reçoit une quantité de chaleur $Q_1 > 0$ de la source à la température $T_1$ et échange une quantité de chaleur $Q_2 < 0$ avec la source à la température $T_2$. L’entropie du fluide moteur ne varie pas sur un cycle. Le travail $L_{\mathrm{rev}} = Q_1\left(1 - \dfrac{T_2}{T_1}\right)$ est celui que fournirait un moteur réversible recevant la même quantité de chaleur $Q_1$.
:::
