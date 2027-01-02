---
titolo: "Équation de Bernoulli et charge totale"
sommario: "Distinguer les trois composantes de la charge totale, établir l’équation de Bernoulli pour un fluide parfait et l’étendre aux écoulements réels en introduisant les pertes de charge. Exploiter les lignes piézométrique et d’énergie pour étudier les piézomètres, les tubes de Pitot, les débitmètres à venturi, la vidange des réservoirs et les limites d’aspiration."
---

## Les trois composantes de la charge totale

Dans un fluide au repos, la somme $z + \dfrac{p}{\gamma}$ a la même valeur en tout point. Lorsque le fluide est en mouvement, cette somme varie d’un point à l’autre. Pour obtenir une grandeur qui se conserve, il faut ajouter un troisième terme dépendant de la vitesse.

:::richiamo{#legge-di-stevin titolo="Loi fondamentale de l’hydrostatique"}
Dans un fluide incompressible de poids volumique $\gamma$ au repos sous l’effet de la pesanteur, la pression augmente linéairement avec la profondeur. La somme de la cote et de la hauteur de pression est constante dans tout le fluide
$$
z + \frac{p}{\gamma} = \text{constante} .
$$
Voir le chapitre sur les propriétés des fluides et la statique des fluides.
:::

:::definizione{#carico-piezometrico titolo="Cote, hauteur de pression et charge piézométrique"}
Choisir un code de référence horizontal. Le **cote** $z$ d’un point est sa distance verticale par rapport au datum, mesurée positive vers le haut. L’**hauteur de pression** au point est $\dfrac{p}{\gamma}$, le rapport de pression par rapport au poids spécifique. Il est égal à la hauteur d’une colonne du fluide qui produit la pression $p$. Leur somme
$$
h = z + \frac{p}{\gamma}
$$
est la **charge piézométrique** au point, mesuré en mètres.

Les pressions sont mesurées par rapport à la pression atmosphérique, de sorte que $\dfrac{p}{\gamma}$ est négatif partout où la pression est inférieure à l’atmosphère. La charge piézométrique dépend du datum de l’altitude, mais la différence de charge piézométrique entre deux points est indépendante du datum.
:::

:::definizione{#carico-totale titolo="Charge cinétique et charge totale"}
Soit $v$ soit la vitesse d’une particule de fluide au point à l’étude. La quantité
$$
\frac{v^2}{2g}
$$
est la **charge cinétique**. C’est la hauteur à travers laquelle un objet doit tomber dans un vide pour atteindre la vitesse $v$. La somme des trois charges
$$
H = z + \frac{p}{\gamma} + \frac{v^2}{2g}
$$
est la **charge totale** au point, mesuré en mètres.

Chacun des trois termes représente l’énergie par unité de poids du fluide. L’élévation représente l’énergie potentielle de gravitation par unité de poids. La hauteur de pression représente le travail effectué par les forces de pression en déplaçant un poids unitaire de fluide dans la section. La charge cinétique représente l’énergie cinétique par unité de poids. La charge totale mesure donc l’énergie mécanique par unité de poids du fluide passant par le point. L’équilibre de cette quantité est fondamental pour l’analyse du débit de pression. Pour un tuyau avec élévation de la droite centrale $z = 4.00\,\mathrm{m}$, pression manométrique $p = 150\,\mathrm{kPa}$ et vitesse $v = 1.91\,\mathrm{m/s}$, les trois résultats sont $\dfrac{p}{\gamma} = 15.29\,\mathrm{m}$, $\dfrac{v^2}{2g} = 0.186\,\mathrm{m}$ et $H = 19.48\,\mathrm{m}$.

::schema{nodi="M,2,3,-;N,11,3,-" condotte="M-N,0.7" linee="4,3.35 4,6.6;4.6,3.35 4.6,6.6;6.6,7.4 6.6,2.9 5.8,2.9;6,7.4 6,3.1 5.8,3.1;0.6,0 12,0" piezometrica="1.6,6.6 11.4,6.6" energia="1.6,7.4 11.4,7.4" quote="8 0,8 3,z,-0.8;8 3,8 6.6,p/γ,-0.8;8 6.6,8 7.4,v²/2g,-0.8;11.4 0,11.4 7.4,H,-1" etichette="2.6,6.9,ligne piézométrique;3.2,7.7,ligne d’énergie;2,0.35,plan de référence" riferimento=0 titolo="Les trois composants de la charge dans une section de tuyau. Le piézomètre mesure $\dfrac{p}{\gamma}$, et le tube Pitot ajoute $\dfrac{v^2}{2g}$"}
:::

## Équation de Bernoulli

Une particule fluide signifie que la charge totale change généralement à mesure que la particule se déplace. Le théorème suivant donne les conditions dans lesquelles la charge totale est conservée.

:::richiamo{#continuita titolo="Équation de continuité"}
Dans un écoulement incompressible constant à travers un tube de courant, le débit est la même à chaque section transversale :
$$
Q = A_1 v_1 = A_2 v_2 .
$$
Voir le chapitre sur la cinématique des fluides, le débit et l’équation de continuité.
:::

::::teorema{#teorema-di-bernoulli titolo="Équation de Bernoulli"}
Considérer comme la seule force corporelle un fluide parfait (inviscide), incompressible de poids spécifique $\gamma$ en écoulement permanent avec gravité. La charge totale est alors constante le long de chaque trajectoire. Pour les deux points $1$ et $2$ sur la même trajectoire,
$$
z_1 + \frac{p_1}{\gamma} + \frac{v_1^2}{2g} = z_2 + \frac{p_2}{\gamma} + \frac{v_2^2}{2g} .
$$

Le théorème est lié à l’élévation, la pression et la vitesse. Connaître deux détermine le troisième pour une charge totale donnée. Combiné à l’équation de continuité, qui relie les vitesses aux aires transversales, il nous permet de trouver la pression à une section de la pression à une autre ou de déterminer le débit à partir d’une différence de pression mesurée. En écoulement permanent, les lignes de cheminement coïncident avec les lignes de courant, de sorte que la charge totale est constante le long de chaque ligne de courant.

::schema{acqua="1,2.4 4,2.8 7.4,4.8 10,5.4 10,4.5 7.4,3.9 4,1.9 1,1.5" linee="1,2.4 4,2.8 7.4,4.8 10,5.4;1,1.5 4,1.9 7.4,3.9 10,4.5;0,0 11,0" tratteggi="1,1.95 10,4.95;2.2,2.67 2.2,1.67;8.5,5.15 8.5,4.2" frecce="1.3,1.95,2.9,2.2,v_1;8.8,4.67,9.9,4.8,v_2" etichette="0.75,1.2,1;2.35,1.45,1';8.25,3.6,2;10.2,4.2,2';2.2,0.35,plan de référence" quote="1 0,1 1.95,z_1,-0.8;10 0,10 4.95,z_2,0.8" riferimento=0 titolo="Streamtube entre les sections $1$ et $2$. Dans le temps $dt$, les deux sections avancent vers $1'$ et $2'$, balayant des volumes égaux"}

:::dimostrazione
Nous appliquons le théorème travail-énergie au fluide dans un tube élémentaire autour de la trajectoire. En écoulement permanent, la variation nette équivaut à transférer une petite masse de la première section à la seconde.

Considérer un tube de courant centré sur la trajectoire. Aux points $1$ et $2$, prendre des sections normales jusqu’à la trajectoire avec les aires $dA_1$ et $dA_2$, respectivement. Pendant l’intervalle $dt$, le fluide de la première section déplace une distance $v_1\,dt$ à $1'$, et le fluide de la seconde déplace une distance $v_2\,dt$ à $2'$. Les volumes sont $dV_1 = v_1\,dA_1\,dt$ et $dV_2 = v_2\,dA_2\,dt$. Par l’**équation de continuité**, $v_1\,dA_1 = v_2\,dA_2$, donc les volumes sont égaux. Noter leur valeur commune par $dV$. La masse correspondante est $dm = \rho\,dV$.

La région entre $1'$ et $2$ appartient aux deux configurations. Comme l’écoulement est permanent, sa vitesse et sa distribution d’altitude sont les mêmes avant et après le déplacement. La variation de l’énergie cinétique est donc celle d’une masse $dm$ passant du volume entre $1$ et $1'$ au volume entre $2$ et $2'$ :
$$
dE_c = \frac{1}{2}\,\rho\,dV\,(v_2^2 - v_1^2) .
$$

Maintenant calculez le travail effectué par les forces extérieures. Le fluide amont exerce une force $p_1\,dA_1$ sur la section $1$ dans le sens du débit, faisant le travail $p_1\,dA_1\,v_1\,dt = p_1\,dV$. Le fluide en aval exerce une force $p_2\,dA_2$ sur la section $2$ opposée au débit, faisant du travail $-p_2\,dV$. Le long du tube, la vitesse est tangente à la surface. Pour un fluide parfait, la pression fournit la seule force de surface, et elle agit normalement à la surface. Ces forces ne fournissent donc aucune puissance et ne fonctionnent pas. La gravité fonctionne à hauteur du poids $\gamma\,dV$ fois la diminution de l’élévation, donnant $-\gamma\,dV\,(z_2 - z_1)$.

Par le théorème travail-énergie, le changement d’énergie cinétique égale le travail total, donc
$$
\frac{1}{2}\,\rho\,dV\,(v_2^2 - v_1^2) = (p_1 - p_2)\,dV - \gamma\,dV\,(z_2 - z_1) .
$$
Diviser par $\gamma\,dV$ et utiliser $\gamma = \rho g$ :
$$
\frac{v_2^2 - v_1^2}{2g} = \frac{p_1 - p_2}{\gamma} - (z_2 - z_1) .
$$
La collecte des termes avec l’inscription $1$ à gauche donne le résultat indiqué.
:::
::::

:::osservazione{#bernoulli-in-pressioni titolo="Autres formes de l’équation de Bernoulli"}
La multiplication de la charge totale par $\gamma$ donne de l’énergie par unité de volume, et la relation devient
$$
p_1 + \gamma z_1 + \frac{1}{2}\rho v_1^2 = p_2 + \gamma z_2 + \frac{1}{2}\rho v_2^2 ,
$$
la forme utilisée en Physique 1. Chaque terme a les dimensions de la pression. Le terme $\dfrac{1}{2}\rho v^2$ s’appelle *pression dynamique*. En hydraulique, la forme de la charge est préférable parce que les trois termes sont des longueurs en mètres. Ils peuvent être lus à partir d’un dessin à l’échelle et comparés directement avec les différences d’altitude dans le système. Pour un fluide au repos, $v_1 = v_2 = 0$, et l’équation se réduit à **loi fondamentale de l’hydrostatique**.
:::

## Ligne piézométrique et ligne d’énergie

La charge piézométrique et la charge totale de la canalisation donnent deux droites qui montrent les conditions d’écoulement à chaque section.

:::definizione{#piezometrica titolo="Ligne piézométrique"}
L’élévation de la **ligne piézométrique** à n’importe quelle section est la charge piézométrique locale $h = z + \dfrac{p}{\gamma}$. Sa distance verticale par rapport à la droite médiane du tuyau est la hauteur de pression $\dfrac{p}{\gamma}$. La droite se trouve au-dessus de l’axe où la pression manométrique est positive et au-dessous de celle où la pression manométrique est négative. Dans le réservoir d’alimentation, la ligne piézométrique coïncide avec le plan de charge hydrostatique, le plan horizontal passant par la surface libre. La vitesse y est négligeable et la pression manométrique à la surface est nulle.
:::

:::definizione{#linea-dei-carichi-totali titolo="Ligne d’énergie"}
L’élévation de la **ligne d’énergie** à chaque section est la charge totale $H$ du débit. Elle se trouve au-dessus de la ligne piézométrique par la distance verticale $\dfrac{v^2}{2g}$ car la charge cinétique est positive. L’équation Bernoulli, donne une ligne d’énergie horizontale pour un fluide parfait.
:::

:::osservazione{#lettura-delle-linee titolo="Interprétation des deux lignes"}
Les deux droites offrent une alternative graphique à la tabulation des variables de flux à chaque section.

- La séparation verticale entre les droites de qualité énergétique et hydraulique est de $\dfrac{v^2}{2g}$, de sorte que les droites plus rapprochées indiquent un débit plus lent. Dans un tuyau à diamètre constant, le débit est la même à chaque section. La charge cinétique est donc constante et les deux droites sont parallèles.
- La distance verticale entre la ligne piézométrique et la droite centrale de la conduite est $\dfrac{p}{\gamma}$, mesurée en mètres d’eau.
- La vitesse à laquelle la ligne d’énergie tombe dans le sens du débit est la perte de charge par unité de longueur.
- Un changement de diamètre du tuyau change la charge cinétique, produisant une étape dans la ligne piézométrique. À une réduction du diamètre, la droite descend à mesure que le débit s’accélère et une partie de la charge piézométrique devient la charge cinétique.

::schema{acqua="0.2,0.6 2.4,0.6 2.4,9 0.2,9;15,0.6 18.4,0.6 18.4,5.4 15,5.4" solidi="0,0 2.6,0 2.6,0.6 0,0.6;0,0 0.2,0 0.2,9.6 0,9.6;2.4,0.6 2.6,0.6 2.6,3.65 2.4,3.65;2.4,4.35 2.6,4.35 2.6,9.6 2.4,9.6;14.8,0 18.6,0 18.6,0.6 14.8,0.6;14.8,0.6 15,0.6 15,3.65 14.8,3.65;14.8,4.35 15,4.35 15,6 14.8,6;18.4,0 18.6,0 18.6,6 18.4,6" pelo="0.2,2.4,9;15,18.4,5.4" condotte="2.6 4-15 4,0.7" piezometrica="2.6,9 2.7,8.55 15,5.4" energia="2.6,9 2.7,8.85 15,5.7" quote="8 4,8 7.19,p/γ,0;12 6.17,12 6.47,v²/2g,1.2" etichette="6.2,8.6,ligne d’énergie;5.6,7,ligne piézométrique;1.3,9.5,A;16.7,5.9,B" riferimento=0 titolo="Dans un tuyau reliant deux réservoirs, la ligne d’énergie tombe dans le sens du débit. Sa séparation verticale de la ligne piézométrique est égale à la charge cinétique"}
:::

:::attenzione
Lorsque la conduite de qualité hydraulique tombe sous la conduite centrale, la pression manométrique est négative et la conduite fonctionne sous la pression atmosphérique. Supposons qu’une crête de tuyau se trouve $2.00\,\mathrm{m}$ au-dessus de la surface du réservoir en amont. Si la perte de charge à la crête est de $1.60\,\mathrm{m}$ et que la charge cinétique est de $0.20\,\mathrm{m}$, la charge piézométrique par rapport à la surface du réservoir est de $-1.80\,\mathrm{m}$. Cela donne une hauteur de pression manométrique de $\dfrac{p}{\gamma} = -3.80\,\mathrm{m}$, ou une pression manométrique de $-37.3\,\mathrm{kPa}$. La pression absolue reste positive, mais il faut aussi la vérifier contre la pression de vapeur pour déterminer si le tuyau peut fonctionner.
:::

## Écoulement unidimensionnel et coefficient de correction

L’équation de Bernoulli s’applique le long d’une trajectoire. Dans la pratique, nous devons souvent décrire l’ensemble du flux à travers une section transversale où la vitesse varie d’un point à l’autre.

:::richiamo{#coefficiente-di-ragguaglio titolo="Coefficient de correction de l’énergie cinétique"}
Soit $A$ soit l’aire transversale, $u$ la vitesse locale et $v = \dfrac{Q}{A}$ la vitesse moyenne. Le coefficient
$$
\alpha = \frac{1}{A\,v^3}\int_A u^3\,dA
$$
égale $1$ pour un profil de vitesse uniforme et dépasse $1$ pour tout autre profil. Dans les tuyaux circulaires, il varie de $1.03$ à $1.10$ pour l’écoulement turbulent et équivaut à $2$ pour l’écoulement laminaire entièrement développé. Voir le chapitre sur la cinématique des fluides, le débit et l’équation de continuité.
:::

::::teorema{#bernoulli-per-correnti titolo="Équation de Bernoulli pour un écoulement unidimensionnel"}
Considérer le débit constant d’un fluide incompressible idéal avec des lignes de courant droites, parallèles ou de courbure négligeable. La pression varie ensuite hydrostatiquement dans la section. La somme $z + \dfrac{p}{\gamma}$ a la même valeur $h$ à chaque point, et la charge totale du débit, définie comme le taux de transport d’énergie divisé par le débit de masse,
$$
H = h + \alpha\,\frac{v^2}{2g} = z + \frac{p}{\gamma} + \alpha\,\frac{v^2}{2g} ,
$$
a la même valeur à n’importe quelle deux sections.

Nous pouvons évaluer $z + \dfrac{p}{\gamma}$ n’importe où dans la section, par exemple à la droite centrale de la conduite ou à la surface libre d’un canal, et obtenir le même résultat. Pour un tuyau complet, nous prenons $\alpha = 1$. Les départs de $1$ affectent la charge cinétique, qui représente généralement une petite fraction de la charge totale dans les problèmes de tuyau. Désormais, nous écrivons $H = z + \dfrac{p}{\gamma} + \dfrac{v^2}{2g}$, où $v$ est la vitesse moyenne.

:::dimostrazione
Les lignes de courant sont droites et parallèles, donc l’accélération normale pour eux est zéro. Dans cette direction, les forces de gravité et de pression sont en équilibre tout comme elles sont dans un fluide au repos. Par la **loi fondamentale de l’hydrostatique**, la somme $z + \dfrac{p}{\gamma}$ est constante dans la section. Appeler cette valeur commune $h$.

Le taux de transport d’énergie à travers la section est l’intégrale du total local de la charge multiplié par le débit de masse à travers l’élément $dA$, à savoir $\gamma\,u\,dA$ :
$$
P = \int_A \gamma\left(h + \frac{u^2}{2g}\right) u\,dA
= \gamma\,h\int_A u\,dA + \frac{\gamma}{2g}\int_A u^3\,dA .
$$
La première intégrale est le débit $Q = v A$. Par la définition du **coefficient de correction**, la seconde est $\alpha\,v^3 A$, donc
$$
P = \gamma\,Q\,h + \frac{\gamma}{2g}\,\alpha\,v^3 A = \gamma\,Q\left(h + \alpha\,\frac{v^2}{2g}\right) .
$$
Diviser par le débit de poids $\gamma Q$ pour obtenir l’expression de $H$. Pour un fluide parfait, le **Théorème de Bernoulli** donne une charge totale constante le long de chaque trajectoire. La puissance entrant dans une section quitte l’autre, donc $H$ est la même à tous les deux.
:::
::::

## Écoulements réels et pertes de charge

Dans un vrai fluide, les contraintes visqueuses de cisaillement font un travail négatif, convertissant l’énergie mécanique en chaleur. La charge totale diminue donc dans la direction du débit.

:::definizione{#perdita-di-carico titolo="Perte de charge"}
Soient $1$ et $2$ soient deux sections d’écoulement, avec $2$ en aval de $1$. La différence
$$
\Delta H_{1,2} = H_1 - H_2
$$
est le **perte de charge** entre les sections, mesuré en mètres. C’est l’énergie mécanique perdue par unité de poids de fluide le long du chemin et convertie en chaleur par des contraintes visqueuses. La résistance le long des parois d’une longueur droite de tuyau produit une perte de charge *linéaire*, écrite sous la forme de $\Delta H = J L$. Ici $L$ est la longueur du tuyau et le $J$ sans dimension est le **gradient hydraulique**. Une perte causée par une caractéristique spécifique, comme une entrée, une courbe ou une valve, est appelée *singulière*. Le chapitre sur les pertes de charge distribuées et locales explique comment calculer $J$ et les coefficients de perte locaux.
:::

::::teorema{#bernoulli-fluidi-reali titolo="Équation de Bernoulli pour les fluides réels"}
Considérer un écoulement unidimensionnel stable d’un fluide incompressible réel. Prendre deux sections $1$ et $2$, avec $2$ en aval de $1$. Alors
$$
z_1 + \frac{p_1}{\gamma} + \frac{v_1^2}{2g} = z_2 + \frac{p_2}{\gamma} + \frac{v_2^2}{2g} + \Delta H_{1,2} ,
$$
avec $\Delta H_{1,2} \geq 0$.

Cette équation et l’équation de continuité constituent la base pour résoudre les problèmes impliquant des tuyaux complets. Compte tenu de l’élévation de la surface libre de deux réservoirs et de la relation entre la perte de charge et le débit, l’équation détermine le débit. Compte tenu du débit, elle détermine la pression à chaque section. Pour un tuyau reliant deux réservoirs avec différence d’altitude $12.00\,\mathrm{m}$ et perte totale de charge $40\,\dfrac{v^2}{2g}$, nous avons $\dfrac{v^2}{2g} = 0.30\,\mathrm{m}$, donnant $v = 2.43\,\mathrm{m/s}$.

:::dimostrazione
Répéter le bilan énergétique dans la preuve du **Théorème de Bernoulli**, y compris maintenant le travail des forces visqueuses exercées sur la surface latérale par le fluide environnant et les parois. Soit $L_a$ indiquer ce travail sur l’intervalle $dt$. Le théorème du travail-énergie donne maintenant
$$
\gamma\,Q\,dt\,(H_2 - H_1) = L_a ,
$$
où $\gamma\,Q\,dt$ est le poids du fluide passant par. Poser $\Delta H_{1,2} = -\dfrac{L_a}{\gamma\,Q\,dt}$ donne l’équation indiquée.

Les contraintes visqueuses s’opposent au mouvement relatif entre les couches de fluide. Leur puissance est donc négatif, donc $L_a \leq 0$ et $\Delta H_{1,2} \geq 0$. L’égalité ne tient qu’à un fluide parfait.
:::
::::

:::attenzione
Toujours soustraire la perte de charge lors de la marche en aval, indépendamment de la géométrie du tuyau. Même dans un tuyau qui monte, la charge totale diminue en aval, bien que la charge piézométrique puisse monter ou diminuer. Supposons que le flux passe de $z_1 = 2.00\,\mathrm{m}$, où $\dfrac{p_1}{\gamma} = 28.542\,\mathrm{m}$ et $\dfrac{v_1^2}{2g} = 0.053\,\mathrm{m}$, à $z_2 = 6.50\,\mathrm{m}$, où $\dfrac{p_2}{\gamma} = 21.407\,\mathrm{m}$ et $\dfrac{v_2^2}{2g} = 0.408\,\mathrm{m}$. Les charges totales sont $H_1 = 30.595\,\mathrm{m}$ et $H_2 = 28.315\,\mathrm{m}$, donc la perte est $2.28\,\mathrm{m}$. Le débit va de la section $1$ à la section $2$ même si l’altitude augmente.
:::

## Piézomètres et tube de Pitot

Deux instruments mesurent les droites de classement point par point. Ils diffèrent dans l’orientation de l’ouverture de pression par rapport au débit.

:::definizione{#piezometro titolo="Piézomètre"}
Un **piézomètre** est un tube transparent ouvert à l’atmosphère et relié perpendiculairement au flux par une chasse d’eau avec la paroi intérieure du tuyau. Le liquide augmente jusqu’à ce que la pression à la base de la colonne soit égale à la pression de débit locale. Le niveau de liquide marque donc la charge piézométrique $h = z + \dfrac{p}{\gamma}$ de la section. Un piézomètre localise ainsi directement un point sur la ligne piézométrique. À haute pression, la colonne requise est difficilement grande, de sorte qu’un manomètre est utilisé. À des pressions de jauge négatives, un piézomètre s’étire dans l’air, donc un manomètre différentiel est utilisé.
:::

::::teorema{#tubo-di-pitot titolo="Tube de Pitot"}
Considérer un tube ouvert immergé dans un flux de vitesse $v$, avec son ouverture immergée orientée vers l’amont et l’autre extrémité ouverte à l’atmosphère. Le liquide dans le tube est au repos. Le fluide atteignant l’ouverture se repose à un point appelé le *point d’arrêt*. Le niveau de liquide dans le tube dépasse donc le niveau piézomètre à la même section par
$$
\Delta = \frac{v^2}{2g} ,
\qquad\text{qui donne}\qquad
v = \sqrt{2 g\,\Delta} .
$$

Un tube Pitot mesure ainsi la vitesse locale à partir d’une différence de hauteur. Un piézomètre et un tube Pitot donnent des lectures simultanées de la charge piézométrique et de la charge totale. Pour le débit de tuyaux, les deux sont combinés dans un *Tube statique de Pitot*. Ses robinets d’ouverture avant et de pression latérale se connectent aux membres opposés d’un manomètre différentiel. Une différence de $\Delta = 0.22\,\mathrm{m}$ dans le niveau d’eau donne $v = \sqrt{2 \cdot 9.81 \cdot 0.22} = 2.08\,\mathrm{m/s}$.

::schema{nodi="M,0.6,2,-;N,12.4,2,-" condotte="M-N,0.7" linee="4.6,2.35 4.6,5.1;5.2,2.35 5.2,5.1;8.2,6.1 8.2,1.9 7.2,1.9;7.6,6.1 7.6,2.1 7.2,2.1" frecce="1.2,2,2.8,2,v" quote="10.6 4.3,10.6 5.3,Δ,0.9" etichette="4.75,1.25,P;3.8,5.5,piézomètre;8,6.5,Pitot" piezometrica="3.6,4.3 11.6,4.3" energia="3.6,5.3 11.6,5.3" riferimento=0 titolo="Un piézomètre et un tube Pitot dans la même section. La différence entre les deux niveaux de liquide est la charge cinétique"}

:::dimostrazione
Appliquer le **Théorème de Bernoulli** le long de la ligne de courant aboutissant au point d’arrêt $A$, depuis un point amont $P$ suffisamment éloigné pour que l’écoulement n’y soit pas perturbé jusqu’au point $A$ lui-même. Les deux points ont la même élévation $z$. La vitesse à $P$ est de $v$, alors qu’à $A$ elle est de zéro, donnant
$$
z + \frac{p_P}{\gamma} + \frac{v^2}{2g} = z + \frac{p_A}{\gamma} ,
$$
donc $\dfrac{p_A - p_P}{\gamma} = \dfrac{v^2}{2g}$. Dans les deux tubes, le liquide est au repos, de sorte que par la **loi fondamentale de l’hydrostatique** la surface du liquide dans chaque tube est à l’élévation $z + \dfrac{p}{\gamma}$ associée à son robinet. La différence de niveau est donc $\dfrac{p_A - p_P}{\gamma}$, ou $\dfrac{v^2}{2g}$. Le résultat indiqué est obtenu par la solution pour $v$.
:::
::::

## Débitmètres à pression différentielle

Une constriction accélère le débit et, par l’équation de Bernoulli, baisse sa charge piézométrique. La différence entre les niveaux à deux robinets de pression peut donc être utilisée pour mesurer le débit.

:::richiamo{#manometro-differenziale titolo="Manomètre différentiel"}
Un manomètre différentiel $U$-tube relie deux robinets de pression dans un liquide de poids spécifique $\gamma$. Le manomètre contient un liquide immiscible de poids spécifique $\gamma_m > \gamma$. Si $\Delta$ est la différence d’élévation des deux interfaces, la différence de charge piézométrique entre les robinets est de
$$
h_1 - h_2 = \Delta\left(\frac{\gamma_m}{\gamma} - 1\right) ,
$$
indépendamment de l’inclinaison du tuyau ou des hauteurs des robinets. Pour le mercure, $\dfrac{\gamma_m}{\gamma} = 13.6$, donc le facteur est $12.6$. Voir le chapitre sur les propriétés des fluides et la statique des fluides.
:::

::::teorema{#tubo-di-venturi titolo="Débitmètre à venturi"}
Considérer un mètre installé dans un tuyau de section transversale $A_1 > A_2$. Il se compose d’une section convergente, d’une gorge de l’aire $A_2$ et d’une section divergente, et porte un écoulement permanent d’un fluide parfait incompressible. Si $\Delta h = h_1 - h_2$ est la différence de charge piézométrique entre la section amont et la gorge, le débit est
$$
Q = \frac{A_2}{\sqrt{1 - \left(\dfrac{A_2}{A_1}\right)^2}}\;\sqrt{2 g\,\Delta h} .
$$

Le débit résulte d’une différence de niveau mesurée, en utilisant deux piézomètres lorsque la pression le permet ou un manomètre différentiel autrement. La formule ne contient aucune élévation de section, de sorte que le Venturi-mètre fonctionne dans des tuyaux horizontaux, verticaux et inclinés. Pour $D_1 = 200\,\mathrm{mm}$, $D_2 = 100\,\mathrm{mm}$ et $\Delta h = 0.85\,\mathrm{m}$, nous obtenons $Q = 33.1\,\mathrm{L/s}$.

::schema{acqua="0,0.6 3,0.6 4.4,0.3 6,0.3 7.4,0.6 11,0.6 11,-0.6 7.4,-0.6 6,-0.3 4.4,-0.3 3,-0.6 0,-0.6" linee="0,0.6 3,0.6 4.4,0.3 6,0.3 7.4,0.6 11,0.6;0,-0.6 3,-0.6 4.4,-0.3 6,-0.3 7.4,-0.6 11,-0.6;1.5,0.6 1.5,3.6 2.1,3.6 2.1,0.6;5,0.3 5,2.9 5.6,2.9 5.6,0.3" tratteggi="1.5,0 1.5,0.6;5,0 5,0.3;0,0 11,0;2.1,3.6 7.4,3.6;5.6,2.9 7.4,2.9" etichette="1.2,-0.95,1;4.7,-0.95,2;1.1,1.6,D_1;4.6,1.3,D_2" quote="6.9 2.9,6.9 3.6,Δh,0.45" riferimento=0 titolo="Dans un Venturi-mètre, la gorge accélère le débit et abaisse la charge piézométrique par $\Delta h$"}

:::dimostrazione
Par l’**équation de continuité**, $v_1 A_1 = v_2 A_2 = Q$, donnant $v_1 = \dfrac{Q}{A_1}$ et $v_2 = \dfrac{Q}{A_2}$. Le débit dans les deux sections est unidimensionnel, donc appliquer le **Théorème de Bernoulli pour écoulement unidimensionnel** avec $\alpha = 1$ :
$$
h_1 + \frac{v_1^2}{2g} = h_2 + \frac{v_2^2}{2g} .
$$
Substituer les vitesses donne
$$
\Delta h = h_1 - h_2 = \frac{Q^2}{2g}\left(\frac{1}{A_2^2} - \frac{1}{A_1^2}\right)
= \frac{Q^2}{2g\,A_2^2}\left(1 - \left(\frac{A_2}{A_1}\right)^2\right) .
$$
Comme $A_2 < A_1$, le facteur $1 - \left(\dfrac{A_2}{A_1}\right)^2$ est positif. Le résultat est obtenu par la solution pour $Q$.
:::
::::

:::osservazione{#diaframma titolo="Diaphragme et coefficient de débit"}
Une plaque d’orifice est un disque perforé installé entre deux brides de tuyauterie, avec des robinets de pression en amont et en aval du disque. Il coûte moins qu’un Venturi-mètre mais dissipe beaucoup plus d’énergie parce que le jet se contracte au-delà de l’orifice et s’étend brusquement. La formule de débit a la même forme que pour un Venturi-mètre, multiplié par un **coefficient de débit** $C$ qui explique la contraction et la dissipation du jet :
$$
Q = C\,\frac{A_2}{\sqrt{1 - \left(\dfrac{A_2}{A_1}\right)^2}}\;\sqrt{2 g\,\Delta h} .
$$
Le coefficient est déterminé expérimentalement et dépend du rapport de diamètre et du nombre de Reynolds. Les normes pour les débitmètres à pression différentielle donnent des valeurs de coefficient et leur gamme d’applicabilité. Les valeurs typiques sont d’environ $0.98$ pour un Venturi Meter et $0.60$ pour une plaque d’orifice. Lorsqu’un problème ne donne aucun coefficient, prenez $C = 1$ et traitez le mètre comme idéal.
:::

## Vidange d’un réservoir et conduites entre réservoirs

L’équation de Bernoulli s’applique également lorsqu’une section est la surface libre d’un réservoir, où la pression manométrique est nulle et la vitesse négligeable.

::::teorema{#efflusso-da-un-serbatoio titolo="Débit de sortie d’un réservoir à charge constante"}
Considérer un grand réservoir ouvert à l’atmosphère avec son niveau maintenu constant. Le liquide se laisse à travers une courte buse convergente de l’aire $A$ à une profondeur $h$ sous la surface libre. Si les pertes de charge sont négligeables, la vitesse de sortie et le débit sont
$$
v = \sqrt{2 g h} ,
\qquad
Q = A\,\sqrt{2 g h} .
$$

La vitesse de sortie est égale à la vitesse qu’un objet acquiert en tombant à travers une hauteur $h$ dans un vide, indépendamment de la masse volumique du liquide. Utiliser cette formule pour trouver le débit d’une sortie inférieure, la gamme d’un jet, ou la vitesse de sortie d’une buse. Par exemple, une buse convergente de diamètre $60\,\mathrm{mm}$ à la profondeur $4.50\,\mathrm{m}$ délivre $26.6\,\mathrm{L/s}$. Si l’ouverture est coupée dans une paroi mince, le jet se contracte et le débit réel est plus faible, donc un coefficient de débit est nécessaire. Voir le chapitre sur l’orifice et le flux de Déversoir.

::schema{acqua="0.2,0.5 5,0.5 5,7.5 0.2,7.5;5,1.1 6.1,1.1 6.1,1.7 5,1.7" solidi="0,0 5.2,0 5.2,0.5 0,0.5;0,0 0.2,0 0.2,8 0,8;5,0.5 5.2,0.5 5.2,1.1 5,1.1;5,1.7 5.2,1.7 5.2,8 5,8" pelo="0.2,5,7.5" linee="5.2,1.1 6.1,1.25 6.1,1.55 5.2,1.7" frecce="6.3,1.4,7.5,1.4,v" quote="2.6 1.4,2.6 7.5,h,0" etichette="2.6,8,surface libre" riferimento=0 titolo="Déchargez-vous à travers une buse convergente à la profondeur $h$. La charge totale à la surface libre est convertie en charge cinétique"}

:::dimostrazione
Prendre le repère à travers l’axe de la buse et appliquer le **Théorème de Bernoulli** entre un point $S$ sur la surface libre et la section de sortie $U$. À $S$, l’altitude est de $h$, la pression manométrique est de zéro, et la vitesse est négligeable. La section transversale du réservoir est beaucoup plus grande que l’ouverture, de sorte que par l’**équation de continuité** la vitesse de la surface libre tombante est plus faible dans la même proportion. À $U$, l’altitude est de zéro. Le jet est exposé à l’atmosphère, donc la pression manométrique est également nulle. Ainsi
$$
h + 0 + 0 = 0 + 0 + \frac{v^2}{2g} ,
$$
donc $v = \sqrt{2 g h}$. Le débit découle de la définition $Q = A v$.
:::
::::

:::osservazione{#condotta-tra-due-serbatoi titolo="Conduite reliant deux réservoirs"}
Un tuyau relie deux réservoirs à niveau constant avec une différence de $\Delta z$ entre leurs élévations de surface libre. Appliquer l’équation de Bernoulli pour un fluide réel entre les deux surfaces libres. Aux deux surfaces, la pression manométrique est nulle et la vitesse est négligeable. Les charges totales sont donc égales aux élévations de surface, ce qui donne
$$
\Delta z = \Delta H_{1,2} .
$$
La différence totale d’altitude est consommée par les pertes de charge. Écrire la perte totale sous la forme de $\Delta H = K\,\dfrac{v^2}{2g}$, où $K$ est la somme des coefficients de perte distribués et locaux. Ensuite, $\dfrac{v^2}{2g} = \dfrac{\Delta z}{K}$, à partir de laquelle la vitesse et le débit suivent. Si le tuyau se déverse dans l’atmosphère, la charge cinétique à la sortie reste dans l’équilibre. La différence d’altitude entre la surface libre et la droite médiane de sortie est alors $\dfrac{v^2}{2g} + \Delta H$. Le chapitre sur les longs tuyaux et les systèmes de pompage couvre la conception de ces tuyaux.
:::

## Cavitation et limite d’aspiration

La ligne piézométrique peut tomber sous la droite centrale de la conduite, mais seulement jusqu’à un point. Sous une certaine pression, le liquide commence à vaporiser.

:::definizione{#tensione-di-vapore titolo="Pression de vapeur"}
Un liquide, **pression de vapeur** $p_v$, est la pression absolue à laquelle ses phases liquide et vapeur sont en équilibre à la température en question. Si la pression absolue dans le flux tombe à $p_v$, le liquide se vaporise et les bulles de vapeur se forment. Pour l’eau à $20\,^\circ\mathrm{C}$, la pression de vapeur est de $p_v = 2.34\,\mathrm{kPa}$, soit l’équivalent de $\dfrac{p_v}{\gamma} = 0.24\,\mathrm{m}$ d’eau. La pression de vapeur augmente rapidement avec la température. La pression atmosphérique au niveau de la mer est de $101.3\,\mathrm{kPa}$, soit l’équivalent de $10.33\,\mathrm{m}$ de l’eau.
:::

:::osservazione{#cavitazione titolo="Cavitation"}
Les bulles formées dans la région basse pression se déplacent avec le débit et s’effondrent rapidement lorsqu’elles atteignent une région de pression plus élevée. Ce procédé, appelé **cavitation**, provoque le bruit, les vibrations, la réduction des débits et l’érosion des surfaces métalliques. Les bulles s’effondrent contre un mur et génèrent des pressions locales très élevées. Vérifier les endroits où la ligne piézométrique est la plus basse par rapport à la droite centrale de la conduite, comme la crête d’un siphon, l’entrée d’une pompe ou la gorge d’un Venturi-mètre.
:::

:::osservazione{#altezza-di-aspirazione titolo="Limite d’aspiration"}
Pour une pompe située à l’altitude $z_a$ au-dessus de la surface libre de son réservoir d’alimentation, l’élévation et les pertes de la conduite d’aspiration réduisent la charge disponible à l’entrée. L’écriture de l’équilibre énergétique en pression absolue entre la surface libre et l’entrée de la pompe donne
$$
\frac{p_{\mathrm{abs}}}{\gamma} = \frac{p_{\mathrm{atm}}}{\gamma} - z_a - \frac{v^2}{2g} - \Delta H .
$$
La condition $\dfrac{p_{\mathrm{abs}}}{\gamma} > \dfrac{p_v}{\gamma}$ donne donc
$$
z_a < \frac{p_{\mathrm{atm}}}{\gamma} - \frac{p_v}{\gamma} - \frac{v^2}{2g} - \Delta H ,
$$
et le lifting théorique limite est $10.33 - 0.24 = 10.09\,\mathrm{m}$ pour l’eau à $20\,^\circ\mathrm{C}$ au niveau de la mer. La perte de charge, la charge cinétique et la marge spécifiée par le fabricant de la pompe réduisent l’ascenseur admissible à quelques mètres. Le chapitre sur les longs tuyaux et les systèmes de pompage traite de la marge requise à l’entrée de la pompe, connue sous le nom de charge d’aspiration positive nette requise.

::schema{acqua="0.2,0.5 4.6,0.5 4.6,3 0.2,3" solidi="0,0 4.8,0 4.8,0.5 0,0.5;0,0 0.2,0 0.2,3.4 0,3.4;4.6,0 4.8,0 4.8,3.4 4.6,3.4" pelo="0.2,4.6,3" condotte="2.4 1.2-2.4 7.2-7.2 7.2,0.55" pompa="7.9,7.2,P" quote="1.2 3,1.2 7.2,z_a,0;6 2.45,6 7.2,p/γ,0" piezometrica="0.2,3 2.4,2.8 7.2,2.4" etichette="5.8,1.8,ligne piézométrique;4.6,7.9,conduite d’aspiration" riferimento=0 titolo="Dans le tuyau d’aspiration, la ligne piézométrique tombe sous la droite centrale. La pression à l’entrée de la pompe est la plus basse du système."}
:::
