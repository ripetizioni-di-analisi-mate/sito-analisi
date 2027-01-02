---
titolo: "Profils d’écoulement en régime permanent et ressaut hydraulique"
sommario: "Établir l’équation des écoulements graduellement variés, classer les profils selon la pente et repérer les sections de contrôle. Déterminer les hauteurs conjuguées et la perte d’énergie dans un ressaut hydraulique. Calculer les profils de la surface libre par pas successifs."
---

## Écoulement permanent graduellement varié

En régime uniforme, le tirant d’eau est le même en toute section du canal. Les canaux réels comportent des entrées, des sorties, des vannes, des seuils et des changements de pente. Au voisinage de ces singularités, le tirant d’eau varie d’une section à l’autre.

:::richiamo{#richiamo-correnti titolo="Écoulement uniforme, tirant d’eau critique et nombre de Froude"}
Dans un canal prismatique de pente $i > 0$, en régime uniforme, la pente de la ligne d’énergie vaut $J = i$ et le tirant d’eau $h_0$ se déduit de la formule de Gauckler-Strickler
$$
Q = k_s\,A\,R^{\frac{2}{3}}\,\sqrt{i} .
$$
À la profondeur critique $h_c$, la dérivée de l’énergie spécifique $E = h + \dfrac{Q^2}{2 g A^2}$ disparaît et $Fr = 1$. Pour une section rectangulaire de largeur $b$,
$$
h_c = \sqrt[3]{\frac{Q^2}{g\,b^2}} .
$$
Le débit est de *fluvial* si $Fr < 1$, ou de $h > h_c$ ou *torrentiel* si $Fr > 1$, ou de $h < h_c$ équivalent. La pente critique $i_c$ est la pente pour laquelle $h_0 = h_c$. Voir le chapitre sur le débit à canaux à surface libre.
:::

:::definizione{#moto-gradualmente-vario titolo="Écoulement permanent graduellement varié"}
L’écoulement à surface libre est de **permanent et graduellement varié** lorsque le débit est constant dans le temps et que la profondeur varie si lentement le long du canal que la pression reste hydrostatique à chaque section et que la perte de charge par unité de longueur peut être calculée à partir de l’équation de résistance à un écoulement uniforme à la profondeur locale :
$$
J = \frac{v^2}{k_s^2\,R^{\frac{4}{3}}} ,
\qquad
v = \frac{Q}{A} .
$$
Les deux hypothèses tiennent alors que les lignes de courant restent presque parallèles au lit. Sur une distance de quelques profondeurs d’eau, le changement de $h$ doit être faible par rapport à $h$ lui-même.

Ces hypothèses donnent une équation différentielle pour $h(x)$ qui peut être utilisée pour tracer la surface de l’eau. Ils ne tiennent pas dans un ressaut hydraulique, où la profondeur peut doubler sur quelques mètres. L’équation intégrale de la quantité de mouvement est utilisée là.

::schema{solidi="0,1.00 8,0.40 8,0.00 0,0.60" acqua="0,1.00 2,0.85 4,0.70 6,0.55 8,0.40 8,1.66 6,1.93 4,2.17 2,2.39 0,2.60" linee="0,2.60 2,2.39 4,2.17 6,1.93 8,1.66" energia="0,2.72 2,2.52 4,2.31 6,2.09 8,1.85" tratteggi="0,-0.60 8,-0.60" quote="4 -0.60,4 0.70,z,0.8;4 0.70,4 2.17,h,0.8" etichette="6.8,-0.15,i;0.8,2.88,J;2.0,-0.82,plan de référence" riferimento=0 titolo="Débit progressivement varié : le lit descend à la pente $i$ et la droite de pente d’énergie à la pente $J$"}
:::

:::osservazione{#piezometrica-pelo-libero titolo="La ligne piézométrique coïncide avec la surface libre"}
La pression manométrique est nulle sur la surface libre, de sorte que la charge piézométrique en un point de surface est $h_p = z + h$. Comme la distribution de la pression est hydrostatique, chaque point de la section a la même charge piézométrique. La surface libre **est** donc la ligne piézométrique. La ligne d’énergie se trouve au-dessus d’une charge cinétique $\dfrac{v^2}{2g}$.
:::

## Équation du profil

::::teorema{#equazione-del-profilo titolo="Équation de l’écoulement graduellement varié"}
Considérer un débit constant et graduellement varié du débit constant $Q$ dans un canal prismatique de la pente du lit $i$, avec le facteur de correction cinétique de l’énergie $\alpha = 1$. Soit $h(x)$ la profondeur de l’eau à la coordonnée $x$, mesurée en aval le long du chenal. Alors
$$
\frac{dh}{dx} = \frac{i - J}{1 - Fr^2} ,
$$
où $J$ est la pente d’énergie et $Fr$ le nombre de Froude, tous deux évalués à la profondeur $h(x)$.

Cette équation détermine la forme du profil. Le signe de la dérivée indique si la profondeur de l’écoulement augmente ou diminue en aval. Les deux valeurs $h_0$ et $h_c$, où le numérateur et le dénominateur disparaissent respectivement, séparent les cas possibles.

:::dimostrazione
Diviser la charge totale par rapport à $x$ et identifier le nombre de Froude dans le terme vitesse.

La charge totale à la coordonnée $x$ est
$$
H = z + h + \frac{Q^2}{2 g A^2} ,
$$
où $z$ est l’élévation du lit et $A = A(h)$ l’aire d’écoulement. Le lit descend sur la pente $i$, donc $\dfrac{dz}{dx} = -i$. La charge totale diminue dans la direction du débit à la pente $J$, donc $\dfrac{dH}{dx} = -J$. La différenciation de $H$ donne
$$
-J = -i + \frac{dh}{dx} - \frac{Q^2}{g A^3}\,\frac{dA}{dh}\,\frac{dh}{dx} .
$$
La vitesse à laquelle la surface augmente avec la profondeur est la largeur supérieure, donc $\dfrac{dA}{dh} = B$. Le numéro Froude est $Fr = \dfrac{v}{\sqrt{g\,h_m}}$ avec $h_m = \dfrac{A}{B}$. Il s’ensuit que
$$
Fr^2 = \frac{Q^2}{A^2}\,\frac{B}{g A} = \frac{Q^2 B}{g A^3} .
$$
La substitution donne $-J = -i + \left(1 - Fr^2\right)\dfrac{dh}{dx}$. Par conséquent, puisque $Fr \neq 1$,
$$
\frac{dh}{dx} = \frac{i - J}{1 - Fr^2} .
$$
:::
::::

:::osservazione{#lettura-equazione titolo="Signes du numérateur et du dénominateur"}
Le numérateur et le signe de changement de dénominateur aux $h_0$ et $h_c$, respectivement.

- La pente énergétique diminue à mesure que la profondeur augmente, car l’aire d’écoulement et le rayon hydraulique augmentent. Comme $J = i$ quand $h = h_0$, nous avons $J < i$ pour $h > h_0$ et $J > i$ pour $h < h_0$. Le numérateur est donc positif au-dessus de la profondeur normale et négatif au-dessous.
- Le nombre Froude est égal à $1$ lorsque $h = h_c$ et diminue lorsque $h$ augmente. Le dénominateur est donc positif pour $h > h_c$ (écoulement subcritique) et négatif pour $h < h_c$ (écoulement torrentiel).

Les deux signes ensemble déterminent si la profondeur de l’écoulement augmente ou diminue en aval. Dans un canal doux avec $h_c < h < h_0$, le numérateur est négatif et le dénominateur positif, de sorte que $\dfrac{dh}{dx} < 0$ et le débit deviennent moins profonds en aval.
:::

:::osservazione{#asintoti titolo="Comportement près de $h_0$ et $h_c$"}
Comme $h \to h_0$, le numérateur approche de zéro et le dénominateur reste non nul, donc $\dfrac{dh}{dx} \to 0$. La surface libre devient parallèle au lit. La profondeur normale est un asymptote atteint seulement à une distance infinie.

Comme $h \to h_c$, le dénominateur approche de zéro alors que le numérateur reste non nul, donc $\left|\dfrac{dh}{dx}\right| \to \infty$. La surface libre calculée s’approche d’une direction perpendiculaire au lit. L’hypothèse de la variation progressive se décompose. La profondeur presque critique de l’équation ne donne donc que la tendance du débit, tandis que la transition réelle se produit sur une courte distance.
:::

## Classification des profils

:::definizione{#regioni titolo="Zones 1, 2 et 3"}
Les droites parallèles au lit à hauteurs $h_0$ et $h_c$ divisent l’espace au-dessus du lit en trois zones numérotées de haut en bas :

- **zone 1** : $h$ est supérieur à la fois à $h_0$ et à $h_c$ ;
- **zone 2** : $h$ se situe entre $h_0$ et $h_c$ ;
- **zone 3** : $h$ est inférieur à $h_0$ et $h_c$.

La désignation du profil combine une lettre de pente avec le numéro de zone : $M$ pour une pente légère ($i < i_c$ indique *faible*), $S$ pour une pente raide ($i > i_c$ indique *forte*), $C$ pour une pente critique, $H$ pour un chenal horizontal et $A$ pour une pente négative. Un profil reste dans sa zone de départ. Pour le laisser, le profil devrait croiser $h_0$, où la dérivée disparaît, ou $h_c$, où les hypothèses échouent.
:::

:::osservazione{#profili-debole titolo="Pente faible et profils M1, M2 et M3"}
Sur une pente légère $h_0 > h_c$ et un écoulement uniforme est sous-critique.

- **M1** ($h > h_0$) : le numérateur et le dénominateur sont positifs, donc $\dfrac{dh}{dx} > 0$. La profondeur augmente en aval. Le profil s’approche de $h_0$ en amont et la surface de l’eau devient horizontale en aval, car $J$ et $Fr$ ont tendance à zéro à mesure que $h$ augmente. C’est le profil de l’eau souterraine en amont d’un seuil, d’un barrage ou d’une contraction.
- **M2** ($h_c < h < h_0$) : le numérateur est négatif et le dénominateur positif, donc $\dfrac{dh}{dx} < 0$. La profondeur diminue en aval de $h_0$ à $h_c$. Ce profil de retrait se développe en amont d’une chute de lit ou d’une transition vers une portée raide.
- **M3** ($h < h_c$) : numérateur et dénominateur sont à la fois négatifs, donc $\dfrac{dh}{dx} > 0$. La profondeur augmente en aval d’une valeur imposée vers $h_c$, et le profil se termine par un ressaut hydraulique. Ce profil suit généralement la sortie sous une vanne d’écluse.

::schema{solidi="0,0.70 12,0.40 12,-0.02 0,0.28" tratteggi="0,2.15 12,1.85;0,1.40 12,1.10" linee="0.40,0.99 0.61,1.00 0.83,1.02 1.04,1.03 1.26,1.05 1.47,1.06 1.69,1.08 1.90,1.09 2.11,1.11 2.33,1.13 2.54,1.15 2.76,1.17 2.97,1.20 3.19,1.23 3.40,1.28;4.30,2.03 4.54,2.03 4.77,2.02 5.01,2.01 5.24,2.00 5.48,1.98 5.71,1.97 5.95,1.95 6.19,1.93 6.42,1.91 6.66,1.87 6.89,1.83 7.13,1.76 7.36,1.65 7.60,1.25;8.50,1.95 8.72,1.95 8.94,1.96 9.16,1.96 9.39,1.97 9.61,1.99 9.83,2.02 10.05,2.05 10.27,2.10 10.49,2.15 10.71,2.22 10.94,2.30 11.16,2.39 11.38,2.49 11.60,2.60" etichette="2.0,0.92,M3;5.4,1.80,M2;10.0,2.21,M1;12.6,1.85,h_0;12.6,1.10,h_c" riferimento=0 titolo="Les trois zones d’un canal à faible pente et le profil de chaque zone"}
:::

:::osservazione{#profili-forte titolo="Pente forte et profils S1, S2 et S3"}
Sur une pente raide $h_0 < h_c$ et un écoulement uniforme est supercritique. Les droites normales, profondes et critiques, échangent les positions, changeant les signes de l’équation de profil.

- **S1** ($h > h_c$) : le numérateur et le dénominateur sont positifs, donc $\dfrac{dh}{dx} > 0$. Le profil commence en aval d’un ressaut hydraulique et s’élève jusqu’à ce que la surface de l’eau devienne horizontale, par exemple en amont d’un barrage sur un chenal raide.
- **S2** ($h_0 < h < h_c$) : le numérateur est positif et le dénominateur négatif, donc $\dfrac{dh}{dx} < 0$. La profondeur diminue de $h_c$ à $h_0$. Ce profil se forme immédiatement en aval d’une transition d’une portée légère à une portée raide.
- **S3** ($h < h_0$) : numérateur et dénominateur sont à la fois négatifs, donc $\dfrac{dh}{dx} > 0$. La profondeur augmente par rapport à une valeur imposée, telle que celle définie par une ouverture de vanne d’écluse, vers $h_0$.

::schema{solidi="0,0.95 12,0.05 12,-0.37 0,0.53" tratteggi="0,1.90 12,1.00;0,2.31 12,1.41" linee="0.40,1.21 0.61,1.29 0.83,1.36 1.04,1.42 1.26,1.48 1.47,1.53 1.69,1.57 1.90,1.60 2.11,1.63 2.33,1.64 2.54,1.65 2.76,1.65 2.97,1.65 3.19,1.64 3.40,1.63;4.30,1.97 4.54,1.78 4.77,1.71 5.01,1.66 5.24,1.61 5.48,1.58 5.71,1.55 5.95,1.52 6.19,1.49 6.42,1.46 6.66,1.44 6.89,1.41 7.13,1.39 7.36,1.37 7.60,1.35;8.50,1.71 8.72,1.98 8.94,2.14 9.16,2.27 9.39,2.39 9.61,2.50 9.83,2.61 10.05,2.72 10.27,2.83 10.49,2.93 10.71,3.03 10.94,3.13 11.16,3.23 11.38,3.33 11.60,3.42" etichette="2.0,1.38,S3;5.9,1.70,S2;10.3,2.86,S1;12.6,1.00,h_0;12.6,1.41,h_c" riferimento=0 titolo="Les trois zones d’un canal à forte pente et le profil de chaque zone"}
:::

:::osservazione{#profili-limite titolo="Pentes nulle, critique et adverse"}
Dans ces cas limites, la profondeur normale n’existe pas ou coïncide avec la profondeur critique. L’une des deux droites de référence est donc perdue et il ne reste que deux zones.

- **Canal horizontal** ($i = 0$) : le numérateur est $-J < 0$ pour chaque profondeur. La zone 1 n’existe pas car $h_0$ peut être considéré comme infini. Le profil **H2** se situe entre $h_c$ et l’infini et diminue en profondeur en aval. Le profil **H3** se trouve en dessous de $h_c$ et augmente en profondeur en aval.
- **Canal en pente critique** ($i = i_c$, c’est-à-dire $h_0 = h_c$) : les deux droites de référence coïncident. Les autres profils sont **C1** ci-dessus et **C3** ci-dessous. Les deux surfaces libres sont presque horizontales parce que le numérateur et le dénominateur disparaissent ensemble à la profondeur critique.
- **Voie de pente défavorable** ($i < 0$) : le numérateur est $i - J < 0$ à chaque profondeur et il n’y a pas de profondeur normale. Les autres profils sont **A2** et **A3**, avec des formes analogues à H2 et H3.

Une fois que $h_0$ et $h_c$ sont connus, les signes du numérateur et du dénominateur identifient chaque profil.
:::

:::attenzione
Un profil progressivement varié ne traverse *pas* la profondeur critique. Sur une pente légère avec $h_0 = 1.26\,\mathrm{m}$ et $h_c = 0.61\,\mathrm{m}$, le débit de profondeur $0.25\,\mathrm{m}$ en aval d’une vanne d’écluse suit un profil M3 et s’approfondit en aval. Après avoir approché $h_c$, il ne continue pas en tant que profil M2, car un profil M2 devient moins profond en aval. La transition de l’écoulement torrentiel au débit subcritique se fait par un ressaut hydraulique, un débit rapidement varié.
:::

## Sections de contrôle et sens du calcul des profils

:::definizione{#sezione-di-controllo titolo="Section de contrôle"}
Une **section de contrôle** est une section où une structure ou la géométrie du canal fixe la profondeur de l’eau indépendamment de ce qui se passe dans les sections voisines. Parmi les exemples, on peut citer :

- la section en aval d’une vanne de glissière, où l’ouverture de la vanne et le coefficient de contraction fixent la profondeur ;
- la sortie à la chute d’un lit ou le début d’une portée raide, où $h = h_c$ est établi ;
- la section immédiatement en amont d’un seuil ou d’un déversoir, où la courbe de notation de la structure indique la profondeur du débit ;
- la section où le chenal entre dans un réservoir ou un chenal en aval, où le niveau d’eau récepteur détermine la profondeur.

Une section de contrôle fournit la condition initiale de l’équation différentielle et sert de point de départ pour le calcul du profil.
:::

:::osservazione{#direzione-tracciamento titolo="Calcul vers l’amont en régime fluvial et vers l’aval en régime torrentiel"}
De petites perturbations se déplacent à la vitesse $\sqrt{g\,h_m}$ par rapport à l’eau. Dans l’écoulement fluvial $v < \sqrt{g\,h_m}$, une perturbation peut se déplacer en amont, et les conditions en aval déterminent la profondeur des sections en amont. Un profil sous-critique est donc calculé **de l’aval vers l’amont**, à partir de la commande en aval. Dans l’écoulement torrentiel $v > \sqrt{g\,h_m}$, donc aucune perturbation ne peut se déplacer en amont et la profondeur à une section dépend uniquement des conditions en amont. Un profil supercritique est donc calculé **de l’amont vers l’aval**, à partir de la commande en amont.

Cela donne une procédure pour les canaux longs. Calculer $h_0$ et $h_c$ dans chaque portée, identifier les commandes, déterminer si chaque portée a un écoulement fluvial ou supercritique, et tracer chaque profil dans la direction correspondante jusqu’à ce qu’il rencontre un autre profil ou un ressaut.
:::

:::esempio{titolo="Passage d’une pente faible à une pente forte"}
Un canal rectangulaire de largeur $4\,\mathrm{m}$ porte $Q = 6\,\mathrm{m^3/s}$ avec $k_s = 50\,\mathrm{m^{1/3}/s}$. La portée en amont est $i_1 = 0.0008$ et la portée en aval $i_2 = 0.020$. Nous obtenons $h_c = 0.612\,\mathrm{m}$ et $i_c = 0.00660$, donc $h_{01} = 1.26\,\mathrm{m}$ avec $i_1 < i_c$ et $h_{02} = 0.426\,\mathrm{m}$ avec $i_2 > i_c$.

Le débit passe de sous-critique à supercritique, donc $h = h_c$ se produit à la rupture de pente, qui est la section de contrôle. Le débit en amont est sous-critique et son profil est calculé en amont de la commande. À partir de $h_c$, un profil M2 tend vers $h_{01}$. Le débit en aval est supercritique et son profil est calculé en aval du régulateur. À partir de $h_c$, un profil S2 tend vers $h_{02}$.

::schema{solidi="0,1.60 6,1.30 12,0.40 12,0.00 0,1.20" tratteggi="0,2.06 6,1.76;6,1.76 12,0.86;0,2.55 6,2.25;6,1.62 12,0.72" linee="0.00,2.55 0.50,2.52 1.00,2.49 1.50,2.47 2.00,2.44 2.50,2.41 3.00,2.38 3.50,2.34 4.00,2.30 4.50,2.25 5.00,2.19 5.50,2.10 6.00,1.77;6.00,1.76 6.50,1.61 7.00,1.52 7.50,1.43 8.00,1.35 8.50,1.27 9.00,1.19 9.50,1.11 10.00,1.03 10.50,0.95 11.00,0.88 11.50,0.80 12.00,0.73" etichette="3.5,2.17,M2;7.3,1.63,S2;13.0,1.12,h_c;13.0,0.42,h_0;2.0,2.72,i_1 < i_c;10.6,1.98,i_2 > i_c" riferimento=0 titolo="Transition d’une pente légère à une pente raide : la section de contrôle est à la rupture de pente, avec $h = h_c$"}
:::

## Le ressaut hydraulique

:::definizione{#risalto titolo="Ressaut hydraulique"}
Un **ressaut hydraulique** est une transition brusque d’un écoulement torrentiel à un débit subcritique sur une portée de quelques mètres de long, avec une turbulence intense, une surface ondulée et un entraînement de l’air. La profondeur augmente de $h_1 < h_c$ à $h_2 > h_c$. Les deux profondeurs sont appelées **hauteurs conjuguées**.

Dans un ressaut, les lignes de courant ne sont pas parallèles et la dissipation d’énergie est concentrée, de sorte que l’équation de débit progressivement variée ne s’applique pas. Le bilan énergétique contient la perte inconnue $\Delta E$. L’équilibre de la quantité de mouvement ne contient pas cette perte parce que les forces sur le volume de commande sont les forces de pression sur les sections finales, le poids, et la réaction de la paroi. Le ressaut est donc analysé avec l’équation intégrale de la quantité de mouvement.

::schema{solidi="0,0 12,0 12,-0.45 0,-0.45" acqua="0,0 12,0 12,1.60 10.2,1.60 9.0,1.55 7.8,1.42 6.6,1.20 5.4,0.92 4.2,0.63 3,0.40 0,0.40" linee="0,0.40 3,0.40 4.2,0.63 5.4,0.92 6.6,1.20 7.8,1.42 9.0,1.55 10.2,1.60 12,1.60" energia="0,2.39 3,2.39;10.2,1.72 12,1.72" tratteggi="3,1.72 10.2,1.72" quote="2.2 0,2.2 0.40,h_1,0.55;11.2 0,11.2 1.60,h_2,-0.6;5 1.72,5 2.39,ΔE,0.6" etichette="1.1,0.72,régime torrentiel;7.8,0.70,régime fluvial" riferimento=0 titolo="Ressaut hydraulique : chute totale de la charge par $\Delta E$ entre les deux sections de bout"}
:::

:::richiamo{#richiamo-equazione-globale titolo="Bilan intégral de quantité de mouvement en régime permanent"}
Pour un volume de commande à débit constant $Q$ avec une entrée et une sortie, chacune dans une région d’écoulement unidimensionnel,
$$
\rho\,Q\,(\vec{v}_2 - \vec{v}_1) = \vec{\Pi}_1 + \vec{\Pi}_2 + \vec{G} + \vec{R} ,
$$
où $\vec{\Pi}_i = p_i A_i \hat{n}_i$ est la force de pression sur les sections dirigées vers le volume de commande, $\vec{G}$ est le poids du fluide dans le volume, et $\vec{R}$ est la force exercée par les parois sur le fluide. Voir le chapitre sur l’équation intégrale de la quantité de mouvement.
:::

:::definizione{#spinta-totale titolo="Somme de la poussée hydrostatique et du flux de quantité de mouvement"}
La **fonction de la quantité de mouvement dans les unités de force** à une section de profondeur $h$ est la somme de la force hydrostatique sur cette section et du flux de la quantité de mouvement à travers elle. Pour un canal rectangulaire de largeur $b$,
$$
S(h) = \frac{\gamma\,b\,h^2}{2} + \rho\,Q\,v = \frac{\gamma\,b\,h^2}{2} + \frac{\rho\,Q^2}{b\,h} .
$$
Le premier terme augmente avec $h^2$ et le second diminue avec $\dfrac{1}{h}$, donc $S(h)$ a un minimum. La détermination de sa dérivée égal à zéro donne
$$
\gamma\,b\,h - \frac{\rho\,Q^2}{b\,h^2} = 0
\quad\Longrightarrow\quad
h^3 = \frac{Q^2}{g\,b^2} ,
$$
donc le minimum se produit à $h = h_c$. Pour chaque valeur de $S$ supérieure au minimum, deux profondeurs donnent la même valeur. On se trouve en dessous et au-dessus de $h_c$. Ce sont des hauteurs conjuguées.

::grafico{f="19.62*x^2+25/x" xmin=0.15 xmax=2.2 ymin=0 ymax=130 punti="0.4,65.6,pieno;1.596,65.6,pieno;0.86,43.6,vuoto" segmenti="0.4,0,0.4,65.6;1.596,0,1.596,65.6;0.86,0,0.86,43.6" nomi="h,S" etichette="0.45,78,h₁;1.66,78,h₂;1.0,34,hc" titolo="Fonction de quantité de mouvement $S(h)$ en $\mathrm{kN}$ pour $Q = 10\,\mathrm{m^3/s}$ et $b = 4\,\mathrm{m}$. Les deux tirants d’eau conjugués donnent la même force et le minimum est atteint en $h_c$"}
:::

::::teorema{#altezze-coniugate titolo="Hauteurs conjuguées d’un ressaut hydraulique"}
Considérer un ressaut hydraulique dans un canal rectangulaire de largeur $b$ avec un lit horizontal et débit $Q$. Supposons des distributions de pression hydrostatique aux deux extrémités et une résistance négligeable au lit sur la longueur du ressaut. Soient $h_1$ et $h_2$ soient les profondeurs amont et aval et $Fr_1 = \dfrac{v_1}{\sqrt{g\,h_1}}$ le nombre de Froude de l’écoulement torrentiel. Alors
$$
\frac{h_2}{h_1} = \frac{1}{2}\left(\sqrt{1 + 8\,Fr_1^2} - 1\right) .
$$

Cette relation détermine les hauteurs conjuguées des conditions en amont et peut donc prédire le niveau d’eau en aval d’une vanne d’écluse ou à l’orteil d’un déversoir. Ecrit en fonction des conditions en aval, la même relation donne $h_1$ en termes de $h_2$ et $Fr_2$.

:::dimostrazione
Appliquer l’équation intégrale de la quantité de mouvement au volume d’eau entre les sections finales. La dissipation d’énergie inconnue n’entre pas dans cet équilibre de force.

Prendre la portée de la section $1$ à la section $2$ comme volume de commande et projeter l’équation de la quantité de mouvement sur l’axe horizontal en aval $x$. Le poids agit verticalement, donc son composant le long de $x$ est zéro. Le lit est horizontal et sa résistance est négligée, donc $R_x$ disparaît aussi. Les deux forces de pression de section terminale pointent dans le volume, donnant
$$
\Pi_{1x} = +\frac{\gamma\,b\,h_1^2}{2} ,
\qquad
\Pi_{2x} = -\frac{\gamma\,b\,h_2^2}{2} ,
$$
parce que la force hydrostatique sur une section rectangulaire verticale est $\gamma\,h_G\,A = \gamma\,\dfrac{h}{2}\,b\,h$. L’équation de la quantité de mouvement projetée sur $x$ devient
$$
\rho\,Q\,(v_2 - v_1) = \frac{\gamma\,b\,h_1^2}{2} - \frac{\gamma\,b\,h_2^2}{2} ,
$$
ou $S(h_1) = S(h_2)$. La fonction de la quantité de mouvement est donc conservée à travers le ressaut.

Diviser par $b$ et introduisez le débit par unité de largeur $q = \dfrac{Q}{b}$, avec $v = \dfrac{q}{h}$ :
$$
\frac{\gamma}{2}\left(h_1^2 - h_2^2\right) = \rho\,q^2\left(\frac{1}{h_2} - \frac{1}{h_1}\right)
= \rho\,q^2\,\frac{h_1 - h_2}{h_1 h_2} .
$$
Les profondeurs diffèrent, de sorte que la division par $h_1 - h_2$ est admissible. Avec $\rho = \dfrac{\gamma}{g}$, cela donne
$$
\frac{h_1 + h_2}{2} = \frac{q^2}{g\,h_1 h_2}
\quad\Longrightarrow\quad
h_1 h_2 (h_1 + h_2) = \frac{2 q^2}{g} .
$$
Comme $Fr_1^2 = \dfrac{q^2}{g\,h_1^3}$, nous obtenons $\dfrac{2q^2}{g} = 2\,h_1^3\,Fr_1^2$, et la division par $h_1$ donne
$$
h_2^2 + h_1 h_2 - 2\,h_1^2\,Fr_1^2 = 0 .
$$
Ce quadratique dans $h_2$ n’a qu’une racine positive,
$$
h_2 = \frac{-h_1 + \sqrt{h_1^2 + 8\,h_1^2\,Fr_1^2}}{2}
= \frac{h_1}{2}\left(\sqrt{1 + 8\,Fr_1^2} - 1\right) .
$$
:::
::::

:::esempio{titolo="Hauteurs conjuguées et fonction de quantité de mouvement"}
Un canal rectangulaire de largeur $b = 4\,\mathrm{m}$ porte $Q = 10\,\mathrm{m^3/s}$. Juste en aval d’une vanne d’écluse, la profondeur est $h_1 = 0.40\,\mathrm{m}$. Ainsi
$$
v_1 = \frac{10}{4 \cdot 0.40} = 6.25\,\mathrm{m/s} ,
\qquad
Fr_1 = \frac{6.25}{\sqrt{9.81 \cdot 0.40}} = 3.16 ,
$$
donc le flux est supercritique et
$$
h_2 = \frac{0.40}{2}\left(\sqrt{1 + 8 \cdot 3.16^2} - 1\right) = 1.60\,\mathrm{m} .
$$
Vérifier la fonction de la quantité de mouvement aux deux sections : $S(h_1) = \dfrac{9.81 \cdot 4 \cdot 0.40^2}{2} + \dfrac{1000 \cdot 10^2}{4 \cdot 0.40 \cdot 1000} = 3.14 + 62.5 = 65.6\,\mathrm{kN}$ et $S(h_2) = 50.2 + 15.6 = 65.8\,\mathrm{kN}$, égale dans l’arrondi.
:::

::::teorema{#perdita-nel-risalto titolo="Perte d’énergie dans un ressaut hydraulique"}
Selon les mêmes hypothèses utilisées pour la relation séquentielle-profondeur, la perte totale de charge à travers le ressaut est
$$
\Delta E = E_1 - E_2 = \frac{(h_2 - h_1)^3}{4\,h_1 h_2} .
$$

La perte dépend du cube de l’augmentation de profondeur, donc un ressaut avec une grande différence entre les hauteurs conjuguées dissipe une grande quantité d’énergie. C’est pourquoi les ressauts hydrauliques sont utilisés aux pieds des déversoirs de barrage. La puissance dissipée est $P = \gamma\,Q\,\Delta E$.

:::dimostrazione
Calculer la différence entre les énergies spécifiques et utiliser la relation déjà dérivée entre les hauteurs conjuguées.

Le lit est horizontal, donc la différence dans les charges totales égale la différence dans les énergies spécifiques :
$$
\Delta E = \left(h_1 + \frac{q^2}{2 g h_1^2}\right) - \left(h_2 + \frac{q^2}{2 g h_2^2}\right)
= (h_1 - h_2) + \frac{q^2}{2g}\,\frac{h_2^2 - h_1^2}{h_1^2 h_2^2} .
$$
La dérivation de la relation séquentielle-profondeur donne $\dfrac{q^2}{g} = \dfrac{h_1 h_2 (h_1 + h_2)}{2}$, donc $\dfrac{q^2}{2g} = \dfrac{h_1 h_2 (h_1 + h_2)}{4}$. Substitution et annulation de $h_1 h_2$ donner
$$
\Delta E = (h_1 - h_2) + \frac{(h_1 + h_2)(h_2 - h_1)(h_2 + h_1)}{4\,h_1 h_2}
= (h_2 - h_1)\left[\frac{(h_1 + h_2)^2}{4 h_1 h_2} - 1\right] .
$$
Comme $(h_1 + h_2)^2 - 4 h_1 h_2 = (h_2 - h_1)^2$, il s’ensuit que
$$
\Delta E = \frac{(h_2 - h_1)^3}{4\,h_1 h_2} .
$$
Les deux profondeurs sont positives et $h_2 > h_1$, donc $\Delta E > 0$ et la charge totale diminue en aval.
:::
::::

:::osservazione{#lunghezza-del-risalto titolo="Longueur d’un ressaut hydraulique"}
Les équations d’équilibre ne déterminent pas la longueur du ressaut car elle dépend de la structure turbulente. On utilise des formules basées sur des mesures en laboratoire dans des canaux rectangulaires, y compris l’expression de Smetana,
$$
L \simeq 6\,(h_2 - h_1) ,
$$
qui donne des valeurs fiables pour $2 < Fr_1 < 10$. Les mesures du Bureau of Reclamation des États-Unis donnent $L$ entre $4.5\,h_2$ et $6\,h_2$ pour un ressaut stable. Dans l’exemple précédent, la longueur de ressaut est $L \simeq 6\,(1.60 - 0.40) = 7.2\,\mathrm{m}$.
:::

:::osservazione{#tipi-di-risalto titolo="Type de ressaut en fonction de $Fr_1$"}
Les tests de laboratoire montrent que l’apparence du ressaut et la fraction d’énergie qu’il dissipe dépendent du nombre de Froude en amont. La classification habituelle est :

- $1 < Fr_1 < 1.7$ : ressaut ondulaire, avec une succession d’ondes de surface et très peu de dissipation d’énergie ;
- $1.7 < Fr_1 < 2.5$ : ressaut faible, avec une surface légèrement perturbée ;
- $2.5 < Fr_1 < 4.5$ : ressaut oscillant, avec un déplacement du jet entre le lit et la surface et générant des ondes qui se déplacent en aval ;
- $4.5 < Fr_1 < 9$ : ressaut stable, avec une position relativement insensible aux conditions en aval et dissipation de $45\%$ à $70\%$ de l’énergie en amont ;
- $Fr_1 > 9$ : ressaut fort, avec turbulence intense, dissipation d’énergie élevée et surface en aval irrégulière.

Les bassins de still sont dimensionnés pour fonctionner dans la gamme de ressauts stables.
:::

## Localisation d’un ressaut hydraulique

:::osservazione{#posizione-del-risalto titolo="Où le ressaut se forme-t-il ?"}
Le ressaut forme des profondeurs supercritiques et subcritiques qui sont des hauteurs conjuguées. Pour une vanne d’écluse sur un canal doux, laissez $h_1$ être la profondeur à la sortie de la vanne et $h_0$ la profondeur en aval. Comparer la profondeur de séquence correspondant à $h_1$ avec $h_0$.

- Si la profondeur de séquence correspondant à $h_1$ est égale à $h_0$, le ressaut commence immédiatement en aval de la vanne.
- Si la profondeur de séquence correspondant à $h_1$ dépasse $h_0$, l’eau de queue est trop peu profonde pour tenir le ressaut à la vanne. L’écoulement torrentiel continue le long d’un profil M3, augmentant en profondeur en aval. Le ressaut se forme là où la profondeur M3 se conjugue à $h_0$. C’est un **ressaut repoussé vers l’aval**. Sa distance par rapport à la vanne peut être calculée par la méthode en échelon direct.
- Si la profondeur de séquence correspondant à $h_1$ est inférieure à $h_0$, l’eau de queue est trop profonde. Le ressaut est forcé de revenir contre la vanne, en partie en l’engloutissant. Il s’agit d’un **ressaut noyé** et la formule de profondeur de ressaut libre ne s’applique plus sous cette forme.

::schema{solidi="0,0 18,0 18,-0.5 0,-0.5;5.95,0.30 6.15,0.30 6.15,2.90 5.95,2.90" acqua="0,0 5.95,0 5.95,2.50 0,2.50;6.15,0 18,0 18,1.45 16.2,1.45 14.5,1.40 12.8,1.25 11.1,1.00 9.4,0.32 6.15,0.30" linee="0,2.50 5.95,2.50;6.15,0.30 9.4,0.32 11.1,1.00 12.8,1.25 14.5,1.40 16.2,1.45 18,1.45" tratteggi="6.15,1.45 18,1.45;6.15,0.74 18,0.74" etichette="7.9,0.54,M3;12.5,1.78,ressaut hydraulique;18.8,1.45,h_0;18.8,0.74,h_c;2.8,1.30,vanne" riferimento=0 titolo="Ressaut en marche arrière : le profil M3 relie la vanne à la section où la profondeur se conjugue à $h_0$"}
:::

:::esempio{titolo="Ressaut hydraulique en aval d’une vanne de fond"}
Un canal rectangulaire de largeur $b = 4\,\mathrm{m}$, avec $k_s = 55\,\mathrm{m^{1/3}/s}$ et $i = 0.0008$, porte $Q = 8\,\mathrm{m^3/s}$. Les profondeurs de référence sont $h_0 = 1.45\,\mathrm{m}$ et $h_c = 0.742\,\mathrm{m}$, donc la pente est légère. À la sortie de la vanne, la profondeur est $h_1 = 0.30\,\mathrm{m}$, avec $v_1 = 6.67\,\mathrm{m/s}$ et $Fr_1 = 3.89$. Sa hauteur conjuguée est $1.51\,\mathrm{m}$.

La profondeur de séquence dépasse $h_0 = 1.45\,\mathrm{m}$, donc le ressaut est balayé en aval. Au ressaut, le profil M3 doit atteindre la profondeur de séquence en amont correspondant à $h_0$, à savoir $0.320\,\mathrm{m}$. Le profil M3 nécessite une longueur de $3.2\,\mathrm{m}$ pour passer de $0.300\,\mathrm{m}$ à $0.320\,\mathrm{m}$.
:::

:::osservazione{#vasche-di-dissipazione titolo="Bassins de dissipation"}
Le débit à l’orteil d’un déversoir est supercritique. Il doit être retourné à un débit subcritique avant d’atteindre le chenal naturel pour éviter l’érosion du lit. Un **bassin de dissipation** est un canal bordé dont le plancher est situé sous le lit en aval et dont la longueur est suffisante pour contenir le ressaut. La descente du plancher du bassin augmente la profondeur de l’eau de queue disponible et maintient le ressaut dans le bassin même lorsque le niveau du chenal en aval fournit moins de $h_2$. La longueur du bassin est réglée à $L$ plus une marge, et un seuil d’extrémité stabilise l’emplacement du ressaut. La conception complète du bassin est couverte par des cours de structures hydrauliques.

::schema{solidi="0,0.60 4,0.60 4,0 13,0 13,0.60 17,0.60 17,-0.60 0,-0.60" acqua="0,0.60 4,0.60 4,0 13,0 13,0.60 17,0.60 17,2.00 13,2.00 11.4,1.95 9.8,1.80 8.2,1.50 6.6,1.10 5.0,0.90 4,0.90 0,0.90" linee="0,0.90 5.0,0.90 6.6,1.10 8.2,1.50 9.8,1.80 11.4,1.95 13,2.00 17,2.00" etichette="2.2,1.20,régime torrentiel;9.0,2.22,ressaut hydraulique;15.0,1.25,canal aval;13.45,0.28,d" riferimento=0 titolo="Bassin de retenue : abaissement du plancher de $d$ augmente la profondeur disponible et maintient le ressaut dans le bassin"}
:::

## Calcul des profils par pas successifs

:::definizione{#metodo-passo-a-passo titolo="Méthode du pas direct"}
La **méthode du pas direct** calcule la distance entre deux sections de leurs profondeurs spécifiées. Écrire l’équation de profil sous la forme qui relie l’énergie spécifique à la pente,
$$
\frac{dE}{dx} = i - J ,
\qquad
E = h + \frac{Q^2}{2 g A^2} ,
$$
qui suit de la charge totale $H = z + E$ avec $\dfrac{dz}{dx} = -i$ et $\dfrac{dH}{dx} = -J$. Entre les sections voisines de profondeurs $h_j$ et $h_{j+1}$, remplacer la pente énergétique par sa moyenne pour obtenir
$$
\Delta x = \frac{E_{j+1} - E_j}{i - \bar{J}} ,
\qquad
\bar{J} = \frac{J_j + J_{j+1}}{2} .
$$
À partir de la section de contrôle, choisissez une séquence de profondeurs de la profondeur initiale à la profondeur cible et additionnez les valeurs $\Delta x$ pour chaque étape. L’erreur diminue avec la taille de l’étape, donc vérifiez le résultat en répétant le calcul avec les étapes de moitié aussi grandes.
:::

:::esempio{titolo="Deux pas de calcul le long d’un profil M3"}
Pour le canal de l’exemple précédent ($b = 4\,\mathrm{m}$, $Q = 8\,\mathrm{m^3/s}$, $k_s = 55\,\mathrm{m^{1/3}/s}$, $i = 0.0008$), calculez la distance de la section où $h = 0.300\,\mathrm{m}$ à la section où $h = 0.310\,\mathrm{m}$, avec une étape intermédiaire à $0.305\,\mathrm{m}$.

| $h$ ($\mathrm{m}$) | $v$ ($\mathrm{m/s}$) | $R$ ($\mathrm{m}$) | $E$ ($\mathrm{m}$) | $J$ | $\bar{J}$ | $\Delta x$ ($\mathrm{m}$) |
|---|---|---|---|---|---|---|
| 0,300 | 6,667 | 0,2609 | 2,5653 | 0,08814 |  |  |
| 0,305 | 6,557 | 0,2646 | 2,4966 | 0,08366 | 0,08590 | 0,807 |
| 0,310 | 6,452 | 0,2684 | 2,4315 | 0,07948 | 0,08157 | 0,806 |

La distance totale est $0.807 + 0.806 = 1.61\,\mathrm{m}$. La profondeur augmente en aval, comme prévu pour un profil M3, tandis que l’énergie spécifique diminue parce que la pente de frottement est beaucoup plus grande que la pente du lit.
:::
