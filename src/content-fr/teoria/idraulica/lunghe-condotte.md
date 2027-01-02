---
titolo: "Conduites longues et systèmes de pompage"
sommario: "Calculer le débit d’une conduite longue reliant deux réservoirs et la dimensionner. Tracer la ligne piézométrique et vérifier les pressions le long du profil. Déterminer la hauteur manométrique et la puissance d’une pompe, son point de fonctionnement et la hauteur maximale d’aspiration."
---

## Modèle des conduites longues

Dans une conduite en charge reliant deux réservoirs, on observe des pertes d’énergie par frottement le long de la conduite et par résistance locale dans les coudes, les organes de réglage et les extrémités. À cela s’ajoute la charge cinétique emportée par l’eau à la sortie. Lorsque la longueur de la conduite est très grande devant son diamètre, le premier terme domine et le calcul se simplifie.

:::definizione{#lunga-condotta titolo="Conduite longue"}
On assimile une conduite en charge à une **conduite longue** si le bilan des charges ne conserve que les pertes de charge régulières, en négligeant les pertes singulières et les charges cinétiques. Dans cette hypothèse, les charges totale et piézométrique coïncident en toute section,
$$
H = z + \frac{p}{\gamma} + \frac{v^2}{2g} \simeq z + \frac{p}{\gamma} = h ,
$$
Ainsi, la ligne d’énergie et la ligne piézométrique coïncident le long d’une droite de pente $J$. Le modèle utilise seulement deux variables, débit $Q$ et diamètre $D$, pour analyser les conduites d’eau, les tuyaux de transmission et les conduites de débit de pompe qui s’étendent sur des centaines ou des milliers de mètres.

::schema{acqua="0,4.4 1.8,4.4 1.8,2.6 0,2.6;10.2,1.4 12,1.4 12,-0.2 10.2,-0.2" solidi="0,2.3 1.8,2.3 1.8,2.6 0,2.6;10.2,-0.5 12,-0.5 12,-0.2 10.2,-0.2" nodi="A,1.8,3,-;U,10.2,0.6,-" condotte="A-U,0.18,D" pelo="0,1.8,4.4,en amont;10.2,12,1.4,en aval" piezometrica="1.8,4.4 10.2,1.4" tratteggi="1.8,4.4 13,4.4;10.2,1.4 13,1.4" quote="13 4.4,13 1.4,Δz" etichette="5.3,3.75,ligne piézométrique;6,0.95,L" titolo="Longue conduite entre deux réservoirs : la ligne piézométrique relie les surfaces libres et sa pente est le gradient d’énergie $J$"}
:::

:::osservazione{#quando-vale-lo-schema titolo="Domaine d’application du modèle"}
Comparer les deux groupes de termes en examinant les coefficients qui multiplient la charge cinétique. La perte de frottement est $\lambda\,\dfrac{L}{D}\,\dfrac{v^2}{2g}$ et la somme des pertes singulières le long de la route est $\left(\sum \xi\right)\dfrac{v^2}{2g}$, de sorte que le modèle est applicable lorsque
$$
\lambda\,\frac{L}{D} \gg \sum \xi + 1 ,
$$
où $\sum \xi$ comprend l’entrée, les virages et les dispositifs de commande, et le terme $1$ permet la perte de charge cinétique à la sortie. Avec $\lambda \simeq 0.02$, le côté gauche est $20$ pour $\dfrac{L}{D} = 1000$ et $200$ pour $\dfrac{L}{D} = 10\,000$, tandis que le côté droit reste d’unité d’ordre. Pour un tuyau de longueur $800\,\mathrm{m}$ avec $D = 400\,\mathrm{mm}$, $\lambda = 0.023$, une entrée, deux virages, et une sortie, nous obtenons $\lambda\,\dfrac{L}{D} = 46$ et $\sum \xi + 1 = 2.1$. Le modèle à long tuyau prédit alors un débit de $2\,\%$ supérieure à la totalité du bilan.
:::

:::attenzione
Le modèle ne s’applique pas aux tuyaux courts. Pour une longueur de $25\,\mathrm{m}$ avec $D = 300\,\mathrm{mm}$ et $\lambda = 0.025$, nous obtenons $\lambda\,\dfrac{L}{D} = 2.08$, alors que l’entrée, deux virages, une vanne de vanne entièrement ouverte, et la sortie donnent $\sum \xi + 1 = 2.3$. Les pertes singulières dépassent les pertes par friction, de sorte que chacune doit être incluse. Les connexions courtes entre les réservoirs et les conduites d’aspiration de la pompe nécessitent toujours un équilibre complet.
:::

## Lois de résistance à l’écoulement

Les calculs à long tuyau utilisent les lois de résistance pour les tuyaux sous pression. Les formes requis sont donnés ici.

:::richiamo{#darcy-weisbach titolo="Équation de Darcy-Weisbach"}
Pour un tuyau circulaire de diamètre $D$ transportant le débit à la vitesse moyenne $v$, le gradient d’énergie est
$$
J = \lambda\,\frac{1}{D}\,\frac{v^2}{2g} ,
$$
où le facteur de frottement $\lambda$ est obtenu à partir de l’équation Colebrook–White,
$$
\frac{1}{\sqrt{\lambda}} = -2\log_{10}\!\left(\frac{2.51}{Re\sqrt{\lambda}} + \frac{\varepsilon}{3.71\,D}\right) ,
$$
avec rugosité $Re = \dfrac{v D}{\nu}$ et paroi absolue $\varepsilon$. Voir le chapitre sur les frottements et les pertes singulières de charge.
:::

:::richiamo{#formule-monomie titolo="Formule de Gauckler-Strickler"}
Dans un écoulement turbulent complètement brut, le gradient d’énergie peut également être calculé à partir de la loi de puissance
$$
v = k_s\,R^{\frac{2}{3}}\,J^{\frac{1}{2}} ,
$$
où $R$ est le rayon hydraulique et $k_s$ le coefficient de rugosité en $\mathrm{m^{1/3}/s}$, qui dépend uniquement du matériau de la paroi. Voir le chapitre sur les frottements et les pertes singulières de charge.
:::

## L’équation des conduites longues

::::teorema{#equazione-della-lunga-condotta titolo="Équation des conduites longues"}
Laisser deux grands réservoirs, avec des surfaces libres aux altitudes $z_1$ et $z_2$ où $z_1 > z_2$, être raccordés par un tuyau de longueur $L$ et de diamètre constant $D$. Pour un écoulement incompressible stable sous les hypothèses de la longue conduite,
$$
z_1 - z_2 = J\,L .
$$
La différence totale entre les élévations de la surface libre est donc dissipée par frottement, de sorte que le gradient d’énergie est connu avant que le débit n’ait été déterminée :
$$
J = \frac{z_1 - z_2}{L} .
$$

:::dimostrazione
Écrire l’équilibre total de la charge entre les deux surfaces libres, où tous les termes, sauf la perte de charge, sont connus.

Prendre la section $1$ à la surface libre du réservoir en amont et la section $2$ à celle du réservoir en aval, en mesurant les élévations d’un repère horizontal. Des pressions de jauge sont utilisées, donc $p_1 = p_2 = 0$ sur les deux surfaces libres. Les réservoirs ont de grandes surfaces, de sorte que les vitesses auxquelles les surfaces tombent ou s’élèvent sont négligeables et $v_1 = v_2 = 0$. Les charges totales sont donc $H_1 = z_1$ et $H_2 = z_2$.

Entre les deux sections, l’équation de Bernoulli, pour l’écoulement réel, donne $H_1 = H_2 + \Delta H$, où $\Delta H$ est la perte totale de charge. Dans le modèle à long tuyau, la perte totale consiste en friction seule, donc $\Delta H = J L$. Substituer les trois valeurs donne $z_1 = z_2 + J L$, donc $z_1 - z_2 = J L$.
:::
::::

:::definizione{#resistenza-della-condotta titolo="Résistance hydraulique d’une conduite"}
Substituer $v = \dfrac{4Q}{\pi D^2}$ à l’équation de Darcy-Weisbach donne
$$
J = \frac{\lambda}{D}\,\frac{1}{2g}\,\frac{16\,Q^2}{\pi^2 D^4} = \frac{8\,\lambda\,Q^2}{\pi^2 g\,D^5} ,
$$
la perte le long de la conduite entière peut être écrite comme $\Delta H = r\,Q^2$, avec
$$
r = \frac{8\,\lambda\,L}{g\,\pi^2 D^5} ,
$$
appelé la **résistance hydraulique** du tuyau et mesuré en $\mathrm{s^2/m^5}$. La forme $\Delta H = r Q^2$ est utilisé pour les systèmes de tuyauterie et les points de fonctionnement de la pompe, car il combine la longueur, le diamètre et la rugosité en une seule quantité. Avec la formule Gauckler-Strickler, la résistance est $r = \dfrac{10.29\,L}{k_s^2\,D^{\frac{16}{3}}}$. Utiliser cette forme lorsque la rugosité de la paroi est spécifiée par $k_s$. Pour $L = 1000\,\mathrm{m}$, $D = 250\,\mathrm{mm}$ et $\lambda = 0.025$, nous obtenons $r = 2115\,\mathrm{s^2/m^5}$, donc un débit de $Q = 90\,\mathrm{L/s}$ nécessite une charge de $\Delta H = 2115 \cdot 0.090^2 = 17.1\,\mathrm{m}$.
:::

:::osservazione{#dipendenza-dal-diametro titolo="Influence du diamètre"}
La résistance $r$ est proportionnelle à $D^{-5}$, donc à perte de charge de débit fixe est très sensible au diamètre. Augmenter le diamètre de $250\,\mathrm{mm}$ à $300\,\mathrm{mm}$, une augmentation de $D$ de $20\,\%$, change la perte par un facteur de $\left(\dfrac{250}{300}\right)^5 = 0.40$, la réduisant à moins de la moitié de sa valeur initiale. Cette dépendance explique à la fois le choix d’un diamètre de tuyau économique et l’effet de l’encrustation, qui réduit $D$ et augmente $\varepsilon$ en même temps.
:::

## Détermination du débit d’une conduite

Dans un calcul de capacité, les propriétés des tuyaux $L$, $D$ et $\varepsilon$ sont connues, tout comme la différence d’altitude. L’inconnu est le débit que le tuyau transportera.

:::osservazione{#verifica titolo="Calcul de la capacité de transport"}
La différence d’altitude donne immédiatement $J = \dfrac{z_1 - z_2}{L}$. Si le facteur de frottement $\lambda$ est spécifié, résolvez l’équation Darcy-Weisbach directement pour la vitesse,
$$
v = \sqrt{\frac{2 g D J}{\lambda}} ,
\qquad
Q = v\,\frac{\pi D^2}{4} ,
$$
et ensuite calculer le nombre de Reynolds $Re = \dfrac{v D}{\nu}$ pour vérifier le régime supposé. Si au contraire $\lambda$ doit être obtenu de Colebrook–White, les deux inconnues $v$ et $\lambda$ satisfont à deux équations simultanées :
$$
\begin{cases}
v = \sqrt{\dfrac{2 g D J}{\lambda}} \\[8pt]
\dfrac{1}{\sqrt{\lambda}} = -2\log_{10}\!\left(\dfrac{2.51}{Re\sqrt{\lambda}} + \dfrac{\varepsilon}{3.71\,D}\right)
\end{cases}
$$
:::

::::teorema{#verifica-diretta titolo="Calcul direct du débit d’une conduite"}
Supposons que $D$, $J$, $\varepsilon$ et $\nu$ soient connus. Le produit $Re\sqrt{\lambda}$ peut alors être trouvé sans avoir trouvé d’abord le débit :
$$
Re\,\sqrt{\lambda} = \frac{D}{\nu}\,\sqrt{2 g D J} ,
$$
L’équation Colebrook–White donne donc $\lambda$ en une seule étape, et la vitesse suit de $v = \sqrt{\dfrac{2 g D J}{\lambda}}$.

:::dimostrazione
La résolution de l’équation Darcy-Weisbach pour la vitesse donne $v\sqrt{\lambda} = \sqrt{2 g D J}$. Multiplier les deux côtés par $\dfrac{D}{\nu}$ donne
$$
Re\,\sqrt{\lambda} = \frac{v D}{\nu}\,\sqrt{\lambda} = \frac{D}{\nu}\,\sqrt{2 g D J} ,
$$
où la partie droite est entièrement constituée de quantités connues. Dans l’équation Colebrook–White, le $\lambda$ inconnu se trouve à gauche et n’apparaît à droite que dans le produit $Re\sqrt{\lambda}$. Le côté droit est donc connu, donc $\dfrac{1}{\sqrt{\lambda}}$ peut être calculé directement.
:::
::::

:::esempio{titolo="Débit dans une conduite donnée"}
Deux réservoirs avec une différence de dénivelé $18\,\mathrm{m}$ sont reliés par un tuyau avec $1200\,\mathrm{m}$, $D = 300\,\mathrm{mm}$ et $\varepsilon = 0.25\,\mathrm{mm}$. Le gradient d’énergie est $J = \dfrac{18}{1200} = 0.015$. Alors
$$
Re\sqrt{\lambda} = \frac{0.300}{10^{-6}}\sqrt{2 \cdot 9.81 \cdot 0.300 \cdot 0.015} = 3 \cdot 10^{5} \cdot 0.2971 = 8.91 \cdot 10^{4} ,
$$
$$
\frac{1}{\sqrt{\lambda}} = -2\log_{10}\!\left(2.82\cdot 10^{-5} + 2.25\cdot 10^{-4}\right) = 7.19 ,
\qquad
\lambda = 0.0193 .
$$
Ainsi, $v = \sqrt{\dfrac{0.0883}{0.0193}} = 2.14\,\mathrm{m/s}$ et $Q = 2.14 \cdot 0.0707 = 0.151\,\mathrm{m^3/s}$, ou $151\,\mathrm{L/s}$. Le nombre de Reynolds est $6.4 \cdot 10^{5}$, confirmant l’écoulement turbulent comme l’exige l’équation Colebrook–White.
:::

:::osservazione{#iterazione-su-lambda titolo="Quand faut-il procéder par itérations ?"}
Si le débit et le diamètre sont spécifiés, le nombre de Reynolds est connu, mais $\lambda$ apparaît aux deux membres de l’équation Colebrook–White. Utiliser des approximations successives : commencer par $\lambda_0 = 0.02$, évaluer le côté droit, obtenir $\lambda_1$, et répéter. En raison du logarithme, la dépendance à l’égard de $\lambda$ est faible et la procédure converge en trois ou quatre étapes. Arrêter lorsque les valeurs successives diffèrent de moins de $10^{-4}$.
:::

## Dimensionnement et choix du diamètre

Dans un calcul de conception, le débit requise, la différence de hauteur disponible et la longueur du tuyau sont précisées. L’inconnu est le diamètre.

::::teorema{#progetto-del-diametro titolo="Diamètre de calcul"}
Soit $Q$, $L$ et la charge disponible $\Delta H = z_1 - z_2$ être donnée. D’après l’équation de Darcy-Weisbach, le diamètre est
$$
D = \left(\frac{8\,\lambda\,L\,Q^2}{\pi^2 g\,\Delta H}\right)^{\frac{1}{5}} ,
$$
et de l’équation Gauckler-Strickler, puisque $J = \dfrac{\Delta H}{L}$,
$$
D = \left(\frac{10.29\;Q^2}{k_s^2\,J}\right)^{\frac{3}{16}} .
$$

:::dimostrazione
La première expression suit en résolvant pour $D$ dans la relation $\Delta H = \dfrac{8\lambda L Q^2}{\pi^2 g D^5}$.

Pour la seconde, commencer par $v = k_s R^{\frac{2}{3}} J^{\frac{1}{2}}$ avec $R = \dfrac{D}{4}$ pour un tube circulaire complet, donnant $J = \dfrac{v^2}{k_s^2}\left(\dfrac{4}{D}\right)^{\frac{4}{3}}$. La substitution de $v = \dfrac{4Q}{\pi D^2}$ donne
$$
J = \frac{16\,Q^2}{\pi^2 D^4\,k_s^2}\cdot\frac{4^{\frac{4}{3}}}{D^{\frac{4}{3}}} = \frac{16 \cdot 4^{\frac{4}{3}}}{\pi^2}\;\frac{Q^2}{k_s^2\,D^{\frac{16}{3}}} ,
$$
et depuis $\dfrac{16 \cdot 4^{\frac{4}{3}}}{\pi^2} = 10.29$, nous avons $J = \dfrac{10.29\,Q^2}{k_s^2\,D^{\frac{16}{3}}}$. Le calcul pour $D$ donne l’exposant $\dfrac{3}{16}$.
:::
::::

:::osservazione{#diametri-commerciali titolo="Diamètre normalisé et charge résiduelle"}
Le diamètre calculé de la conception varie généralement entre les tailles de la production. Sélectionnez le **diamètre de tuyau standard plus grand** de la série $100$, $150$, $200$, $250$, $300$, $400$, $500\,\mathrm{mm}$. Au diamètre plus grand, la perte réelle est inférieure à la charge disponible. La **charge résiduelle** $\Delta H_{\mathrm{avail}} - \Delta H_{\mathrm{eff}}$ peut être dissipé dans une soupape de commande à l’extrémité aval ou accepté comme une pression de livraison plus élevée. Avec le diamètre plus petit suivant, la charge requise dépasserait la différence de hauteur, de sorte que le tuyau ne porterait pas le débit spécifiée. L’épaisseur du mur est ensuite choisie pour la pression de fonctionnement maximale et le matériau, comme on l’a vu dans les cours sur la conception hydraulique.
:::

:::esempio{titolo="Dimensionnement à l’aide d’une loi de puissance"}
Un tuyau en fonte doublé avec $k_s = 90\,\mathrm{m^{1/3}/s}$ doit transporter $Q = 80\,\mathrm{L/s}$ sur $L = 2000\,\mathrm{m}$ avec une différence de hauteur de $30\,\mathrm{m}$. Nous obtenons $J = 0.015$ et
$$
D = \left(\frac{10.29 \cdot 0.080^2}{90^2 \cdot 0.015}\right)^{\frac{3}{16}} = \left(5.42\cdot10^{-4}\right)^{\frac{3}{16}} = 0.244\,\mathrm{m} .
$$
Le diamètre sélectionné est donc $D = 250\,\mathrm{mm}$. Cela réduit le gradient à $J = 0.0132$ et la perte de charge à $26.4\,\mathrm{m}$, laissant $3.6\,\mathrm{m}$ se dissiper dans une vanne de vanne en aval. La vitesse est de $1.63\,\mathrm{m/s}$, dans la plage habituelle pour les conduites d’eau.
:::

## Ligne piézométrique et pression le long du tracé

Une fois le débit connu, vérifiez si le tuyau fonctionnera de façon satisfaisante dans chaque section. Comparer la ligne piézométrique avec le profil d’élévation de la droite centrale de la conduite.

::::teorema{#pressione-lungo-il-profilo titolo="Pression dans une section de conduite"}
Considérer un long tuyau de gradient $J$ qui part d’un réservoir dont la surface libre est à l’altitude $z_1$. Soit la distance $x$ le long de la conduite de son entrée et $z(x)$ l’élévation de la droite centrale de la conduite. La charge piézométrique et la pression manométrique à la distance $x$ sont
$$
h(x) = z_1 - J\,x ,
\qquad
\frac{p(x)}{\gamma} = z_1 - J\,x - z(x) .
$$
La hauteur de pression à une section est donc la distance verticale entre la ligne piézométrique et la droite centrale de la conduite à cette section.

:::dimostrazione
Appliquer le balancement de la charge entre la surface du réservoir et la section à la distance $x$. La charge totale à la surface libre est $z_1$ parce que la pression manométrique est nulle et que la vitesse est négligeable. Dans le modèle à long tuyau, les charges totales et piézométriques coïncident, et la perte entre les sections est $J x$, donc $h(x) = z_1 - J x$. La définition de la charge piézométrique, $h(x) = z(x) + \dfrac{p(x)}{\gamma}$, donne $\dfrac{p(x)}{\gamma} = h(x) - z(x)$, comme indiqué.
:::
::::

:::osservazione{#lettura-del-disegno titolo="Lecture du profil d’une conduite"}
La ligne piézométrique est droite. Elle s’étend de la surface libre en amont à la surface libre en aval, ou à la droite centrale de la conduite à la sortie lorsque la conduite se déverse dans l’atmosphère, puisque la pression manométrique est nulle. Lorsque la droite de grade se trouve au-dessus de la droite centrale de la conduite, la pression manométrique est positive. Là où il se trouve sous l’axe, le tuyau fonctionne sous la pression atmosphérique. Le profil de la conduite suit le terrain et peut s’élever et tomber plusieurs fois, de sorte que la séparation verticale varie le long de la conduite.

::schema{nodi="A,1.6,4.2,-;C,5,5,-;E,8.2,2.2,-;U,11.4,1,-" acqua="0,5.8 1.6,5.8 1.6,3.9 0,3.9;11.4,1 13,1 13,-0.6 11.4,-0.6" solidi="0,3.6 1.6,3.6 1.6,3.9 0,3.9;11.4,-0.9 13,-0.9 13,-0.6 11.4,-0.6" condotte="A-C-E-U,0.16,D" pelo="0,1.6,5.8,en amont;11.4,13,1,en aval" piezometrica="1.6,5.8 11.4,1" etichette="7.6,4.6,ligne piézométrique;5,5.6,p<0;8.7,1.45,p>0" titolo="La pression manométrique est négative aux endroits où la conduite passe au-dessus de la ligne piézométrique"}
:::

## Points critiques et conduites proches du niveau de charge disponible

:::definizione{#punto-critico titolo="Point critique d’une conduite longue"}
La section **point critique** est la section à la pression manométrique la plus basse. Depuis
$$
\frac{p(x)}{\gamma} = z_1 - \big(z(x) + J\,x\big) ,
$$
la pression est la plus basse, où $z(x) + J x$ est la plus grande. Le point critique est donc le point le plus élevé du profil par rapport à la ligne piézométrique. Il n’est pas nécessaire que ce soit le point le plus élevé de l’itinéraire : une partie inférieure beaucoup plus loin de l’entrée peut avoir un $z + J x$ plus grand parce que la perte accumulée $J x$ est plus grande.
:::

:::esempio{titolo="Localisation du point critique"}
Un tuyau de longueur $2800\,\mathrm{m}$ relie les élévations de surface libre du réservoir $92\,\mathrm{m}$ et $62\,\mathrm{m}$ au gradient $J = \dfrac{30}{2800} = 0.0107$. L’itinéraire passe par les points $(1400\,\mathrm{m};\,84\,\mathrm{m})$ et $(2100\,\mathrm{m};\,78\,\mathrm{m})$. Évaluer $z + J x$ à chaque section :
$$
84 + 0.0107 \cdot 1400 = 99.0\,\mathrm{m} ,
\qquad
78 + 0.0107 \cdot 2100 = 100.5\,\mathrm{m} .
$$
Le maximum se trouve à la deuxième section, de sorte que le point critique est à $2100\,\mathrm{m}$, où la pression est équivalente à $92 - 100.5 = -8.5\,\mathrm{m}$ d’eau, par rapport à $-7.0\,\mathrm{m}$ au point le plus élevé de la route.
:::

:::attenzione
La pression manométrique dans un tuyau rempli de liquide ne peut pas tomber en dessous de la valeur à laquelle le liquide atteint sa pression de vapeur. Pour l’eau à $20\,^\circ\mathrm{C}$, la pression de vapeur est de $2.34\,\mathrm{kPa}$, donc la pression absolue minimale est de $\dfrac{2.34}{9.81} = 0.24\,\mathrm{m}$. À la pression atmosphérique $101.3\,\mathrm{kPa}$, la pression manométrique correspondante est $0.24 - 10.33 = -10.09\,\mathrm{m}$. En pratique, une marge est nécessaire et l’aspiration est limitée à $-7\,\mathrm{m}$, car à des pressions plus faibles, l’air dissous sort de la solution et forme des poches qui réduisent l’aire d’écoulement efficace. Au point critique de l’exemple précédent, $-8.5\,\mathrm{m}$ dépasse la succion admissible. Le débit doit donc être réduit ou le tuyau abaissé.
:::

:::osservazione{#regolazione-con-saracinesca titolo="Réduction du débit par une vanne à opercule"}
La réduction du débit réduit le gradient d’énergie, de sorte que la ligne piézométrique tombe moins fortement et que la pression au point critique augmente. Compte tenu d’une valeur minimale admissible $\dfrac{p_{\min}}{\gamma}$ dans la section critique à la distance $x_c$ et à l’altitude $z_c$, le gradient maximal admissible est
$$
J_{\mathrm{allow}} = \frac{z_1 - z_c - \dfrac{p_{\min}}{\gamma}}{x_c} ,
$$
et cela détermine le débit. La charge restante après les pertes de frottement, $(z_1 - z_2) - J_{\mathrm{allow}} L$, doit être dissipée par une vanne à vanne avec le coefficient $\xi$ placé **en aval du point critique**, car une perte localisée réduit la droite de grade seulement au-delà de l’ajustement.

::schema{nodi="A,1.6,4.5,-;C,5,5.1,-;U,11.6,1.3,-" acqua="0,5.9 1.6,5.9 1.6,4.2 0,4.2;11.6,1.3 13,1.3 13,-0.3 11.6,-0.3" solidi="0,3.9 1.6,3.9 1.6,4.2 0,4.2;11.6,-0.6 13,-0.6 13,-0.3 11.6,-0.3" condotte="A-C-U,0.16,D" pelo="0,1.6,5.9,en amont;11.6,13,1.3,en aval" piezometrica="1.6,5.9 11.6,3.3;11.6,3.3 11.6,1.3" etichette="7.4,4.9,ligne piézométrique;12.2,2.6,vanne à opercule;4.3,5.7,point critique" titolo="La vanne placée en aval abaisse localement la ligne piézométrique au-delà de la vanne et permet à la pression de remonter en amont"}
:::

## Installations de pompage, hauteur manométrique et puissance

Lorsque le réservoir de distribution est plus élevé que le réservoir d’alimentation, une pompe dans le tuyau doit surmonter à la fois le levage statique et les pertes de charge.

::::teorema{#prevalenza titolo="Hauteur manométrique de la pompe"}
Considérer deux réservoirs avec des élévations de surface libre $z_1$ et $z_2$, avec $z_2 > z_1$, reliés par un tuyau de résistance $r$ contenant une pompe. Pour délivrer le débit $Q$, la pompe doit fournir le liquide avec l’**hauteur manométrique de la pompe**
$$
H_p = (z_2 - z_1) + r\,Q^2 ,
$$
qui est le lifting statique plus la perte totale de la charge de tuyau.

:::dimostrazione
La pompe transfère l’énergie par unité de poids $H_p$ au fluide qui la traverse, augmentant la charge totale de la pompe de $H_p$.

Inclure cette augmentation de l’équilibre total de la charge entre les surfaces du réservoir :
$$
H_1 + H_p = H_2 + \Delta H .
$$
Sur les deux surfaces libres, la pression manométrique est nulle et la vitesse est négligeable, donc $H_1 = z_1$ et $H_2 = z_2$. Le modèle à long tuyau donne la perte totale sous la forme de $\Delta H = r Q^2$. Substituant donne $z_1 + H_p = z_2 + r Q^2$, donc $H_p = (z_2 - z_1) + r Q^2$.
:::
::::

:::definizione{#potenza-della-pompa titolo="Puissance hydraulique fournie et puissance absorbée"}
La **puissance hydraulique fournie** livré par la pompe correspond au poids du liquide soulevé par unité de temps multiplié par la hauteur manométrique de la pompe,
$$
P_u = \gamma\,Q\,H_p .
$$
La pompe consomme plus de puissance qu’elle ne l’offre en raison de pertes mécaniques et hydrauliques. Soit $\eta$ soit l’efficacité globale de l’unité, avec $0 < \eta < 1$. La **puissance absorbée** est
$$
P = \frac{\gamma\,Q\,H_p}{\eta} .
$$
Avec $\gamma$ en $\mathrm{kN/m^3}$, $Q$ en $\mathrm{m^3/s}$ et $H_p$ en $\mathrm{m}$, la puissance résultante est en $\mathrm{kW}$. Pour $Q = 40\,\mathrm{L/s}$, $H_p = 50.6\,\mathrm{m}$ et $\eta = 0.72$, c’est $P = \dfrac{9.81 \cdot 0.040 \cdot 50.6}{0.72} = 27.6\,\mathrm{kW}$. La puissance d’entrée multipliée par les heures d’exploitation annuelles donne une consommation annuelle d’énergie, le principal coût d’exploitation d’un système de pompage.

::schema{nodi="A,1.6,1.2,-;P,4,1.2,-;C,7,4.4,-;U,10.4,4.4,-" acqua="0,1.5 1.6,1.5 1.6,-0.2 0,-0.2;10.4,5.6 12,5.6 12,4 10.4,4" solidi="0,-0.5 1.6,-0.5 1.6,-0.2 0,-0.2;10.4,3.7 12,3.7 12,4 10.4,4" condotte="A-P-C-U,0.16,D" pompa="4,1.2,P" pelo="0,1.6,1.5,en amont;10.4,12,5.6,en aval" piezometrica="1.6,1.5 4,1.5;4,7.2 10.4,5.6" quote="4.6 1.5,4.6 7.2,H_p,-0.8" etichette="7.5,6.9,ligne piézométrique" titolo="La pompe élève la ligne piézométrique par $H_p$. En aval, la droite tombe au gradient d’énergie jusqu’à la surface du réservoir de livraison"}
:::

## Courbes caractéristiques et point de fonctionnement

La charge requise augmente avec le débit, tandis que la charge peut fournir des diminutions. Le débit réel est la valeur à laquelle les deux charges coïncident.

:::definizione{#curve-caratteristiche titolo="Courbes caractéristiques du réseau et de la pompe"}
La **courbe caractéristique du réseau** trace la charge requise contre le débit,
$$
H_c(Q) = \Delta z_g + r\,Q^2 ,
$$
une parabole dont le sommet se trouve sur l’axe vertical à l’ascenseur statique $\Delta z_g$. La **courbe caractéristique de la pompe** trace la charge livrée par la pompe contre le débit. Il est obtenu à partir des essais de performance du fabricant et est souvent monté par l’expression
$$
H_p(Q) = H_0 - a\,Q^2 ,
$$
où $H_0$ est la charge d’arrêt. Les courbes prédisent comment les changements affectent le système. La fermeture partielle d’une vanne augmente $r$ et rend la courbe du système plus raide. Le remplissage du réservoir de distribution augmente $\Delta z_g$ et déplace la courbe vers le haut.
:::

:::richiamo{titolo="Théorème des valeurs intermédiaires et existence d’un zéro"}
Soit $f$ une fonction continue sur $[a, b]$, avec $f(a)\,f(b) < 0$. Il y a au moins un point $c \in (a, b)$ tel que $f(c) = 0$. Si $f$ est aussi strictement monotone sur $[a, b]$, ce point est unique. Voir le chapitre sur les fonctions continues dans l’analyse mathématique 1.
:::

::::teorema{#punto-di-funzionamento titolo="Point de fonctionnement"}
Soit $H_p$ soit strictement décroissant et continu sur $[0, +\infty)$, avec $H_p(0) = H_0 > \Delta z_g$ et $H_p(Q) \to -\infty$ comme $Q \to +\infty$, et que $H_c(Q) = \Delta z_g + r Q^2$ soit avec $r > 0$. Il y a exactement un débit $Q_F > 0$ à laquelle $H_p(Q_F) = H_c(Q_F)$. C’est le débit réellement fournie par le système, et la valeur commune $H_F = H_c(Q_F)$ est la charge d’opération.

:::dimostrazione
Définissez $f(Q) = H_p(Q) - H_c(Q)$, une fonction continue sur $[0, +\infty)$ comme la différence de deux fonctions continues.

Par hypothèse $f(0) = H_0 - \Delta z_g > 0$, alors que pour le $Q$ suffisamment grand, nous avons $f(Q) < 0$, parce que $H_p$ tend vers $-\infty$ et $H_c$ augmente. Le théorème de valeur intermédiaire donne donc un point $Q_F > 0$ à lequel $f$ disparaît.

De plus, $H_p$ est décroissante stricte et $H_c$ est strictement croissante sur $[0, +\infty)$. Ainsi $f$ est décroissante stricte et son zéro est unique.
:::
::::

:::esempio{titolo="Calcul du point de fonctionnement"}
Une pompe avec courbe $H_p = 55 - 900\,Q^2$, avec $Q$ en $\mathrm{m^3/s}$ et $H_p$ en $\mathrm{m}$, soulève l’eau à travers une distance verticale $30\,\mathrm{m}$ le long d’un tuyau avec $L = 1000\,\mathrm{m}$, $D = 250\,\mathrm{mm}$ et $\lambda = 0.025$, donnant $r = 2115\,\mathrm{s^2/m^5}$. L’équation des charges disponibles et requises donne
$$
55 - 900\,Q^2 = 30 + 2115\,Q^2 ,
\qquad
Q^2 = \frac{25}{3015} = 8.29 \cdot 10^{-3} ,
$$
donc $Q_F = 0.0911\,\mathrm{m^3/s}$, ou $91.1\,\mathrm{L/s}$, et $H_F = 30 + 2115 \cdot 8.29\cdot10^{-3} = 47.5\,\mathrm{m}$.

::grafico{f="30+2115*x^2;55-900*x^2" xmin=0 xmax=0.14 ymin=20 ymax=60 punti="0.0911,47.5,pieno,F" nomi="Q,H" etichette="0.1,32,conduite;0.03,52,pompe" titolo="Point d’exploitation $F$, avec $Q$ en $\mathrm{m^3/s}$ et $H$ en $\mathrm{m}$"}
:::

## Aspiration, cavitation et diamètre économique

:::definizione{#npsh titolo="Hauteur nette positive d’aspiration"}
La **charge d’aspiration nette positive disponible**, indiqué par $\mathrm{NPSH}_d$, est la charge absolue à l’entrée de la pompe, moins la charge correspondant à la pression de vapeur. Pour une pompe située à l’altitude $z_a$ au-dessus de la surface du réservoir d’aspiration, avec perte de charge $\Delta H_a$ dans la conduite d’aspiration,
$$
\mathrm{NPSH}_d = \frac{p_{\mathrm{atm}} - p_v}{\gamma} - z_a - \Delta H_a .
$$
Le fabricant spécifie la valeur requise $\mathrm{NPSH}_r$ à chaque débit, déterminée sur un support d’essai et en fonction de la géométrie de l’hélice. La pompe fonctionne normalement lorsque $\mathrm{NPSH}_d \geq \mathrm{NPSH}_r$. En dessous de ce niveau, les bulles de vapeur se forment dans l’hélice et s’effondrent dans les régions de pression élevée, érodant les lames.
:::

:::osservazione{#altezza-di-aspirazione titolo="Hauteur maximale d’aspiration"}
L’état $\mathrm{NPSH}_d \geq \mathrm{NPSH}_r$ donne la hauteur maximale à laquelle la pompe peut être installée au-dessus de la surface libre :
$$
z_a \leq \frac{p_{\mathrm{atm}} - p_v}{\gamma} - \Delta H_a - \mathrm{NPSH}_r .
$$
Pour l’eau à $20\,^\circ\mathrm{C}$, le premier terme est $\dfrac{101.3 - 2.34}{9.81} = 10.09\,\mathrm{m}$. L’ascenseur utilisable est réduit par la perte de la conduite d’aspiration et de la charge d’aspiration requise par la pompe. Avec $\Delta H_a = 0.38\,\mathrm{m}$ et $\mathrm{NPSH}_r = 3.5\,\mathrm{m}$, c’est $z_a \leq 6.21\,\mathrm{m}$. La conduite d’aspiration doit donc être courte, avec un grand diamètre et quelques virages, et son bilan de charge comprend toujours toutes les pertes mineures.

::schema{nodi="S,1.6,0.4,-;G,1.6,2.6,-;P,5.2,3.4,-" acqua="0,1.6 3,1.6 3,-0.8 0,-0.8" solidi="0,-1.1 3,-1.1 3,-0.8 0,-0.8" condotte="S-G-P,0.14,D_a" pompa="5.2,3.4,P" pelo="0,3,1.6,aspiration" tratteggi="1.6,1.6 6.6,1.6;5.2,3.4 6.6,3.4" quote="6.4 1.6,6.4 3.4,z_a,-0.7" etichette="2.3,3.7,conduite d’aspiration" titolo="Pompe au-dessus d’une surface du réservoir : pression atmosphérique et charge d’aspiration requise limite la hauteur $z_a$"}
:::

:::osservazione{#diametro-economico titolo="Diamètre économique d’une conduite"}
Dans un système de pompage, la différence de hauteur ne fixe pas le diamètre car la pompe fournit la charge requise. Le diamètre est plutôt choisi en comparant deux coûts qui changent dans des directions opposées. Le coût des tuyaux augmente avec le diamètre, environ en proportion de $D$. Le coût annuel de l’énergie est proportionnel à la hauteur manométrique de la pompe et contient donc le terme $r Q^2$, proportionnel à $D^{-5}$. La somme du coût annuel de l’énergie et du coût annualisé des tuyaux est minimale. La taille correspondante est le **diamètre économique de la conduite**.

Pour $Q = 100\,\mathrm{L/s}$, $L = 2000\,\mathrm{m}$, lifting statique $20\,\mathrm{m}$, $\lambda = 0.02$, $\eta = 0.75$, $4000$ heures d’exploitation par an, énergie à $0.20\,\text{€/kWh}$, coût de la conduite de $800\,\text{€/m}$ par mètre de diamètre, et dépréciation sur $25$ ans, le coût annuel total en milliers d’euros est
$$
C(D) = 20.93 + \frac{0.0346}{D^5} + 64\,D ,
$$
avec $D$ en mètres. Le minimum est de $D = 0.373\,\mathrm{m}$, correspondant à la taille standard des tubes $400\,\mathrm{mm}$.

::grafico{f="20.93+0.0346/x^5;64*x;20.93+0.0346/x^5+64*x" xmin=0.2 xmax=0.6 ymin=0 ymax=90 punti="0.373,49.6,pieno" nomi="D,C" etichette="0.52,17,énergie;0.5,37,conduite;0.44,60,Total général" titolo="Coût annuel en milliers d’euros par rapport au diamètre $D$ en mètres, avec un minimum à $D = 0.373\,\mathrm{m}$"}
:::
