---
titolo: "Fluides en mouvement"
sommario: "Déterminer un débit, appliquer l’équation de continuité et le théorème de Bernoulli, puis étudier la vidange d’un réservoir et les modèles d’écoulement visqueux."
---

## Débit et écoulement permanent

:::definizione{#portata titolo="Volume traversant une section"}
Un **fluide** est un liquide ou un gaz. Une **section** est une surface qui coupe un conduit transversalement.

Le **débit volumique moyen** est le rapport du volume de fluide traversant une section à la durée de ce passage.
$$
Q_m=\frac{\Delta V}{\Delta t}.
$$
Le symbole $\Delta$ (capital *delta*) indique un changement ; $\Delta V$ est le volume qui a passé et $\Delta t$ l’intervalle de temps. Dans le système international (SI), le volume est mesuré en mètres cubes et le temps en secondes, de sorte que le débit est mesuré en $\mathrm{m^3/s}$.

Supposons que la vitesse $v$ soit la même à chaque point de la section (vitesse **uniforme**) et perpendiculaire à la section. Dans un court intervalle $\Delta t$ chaque particule avance par $v\Delta t$, de sorte que le fluide qui a traversé remplit un cylindre avec la base $A$, la zone de la section, et la hauteur $v\Delta t$. Son volume est $\Delta V=Av\Delta t$. La division par $\Delta t$ donne
$$
Q=Av.
$$
Si la vitesse change de point en point de la section (profil **non uniforme**), $Q=Av$ utilise la moyenne de section de la composante **normale** de la vitesse, sa partie perpendiculaire à la section. Si la section est divisée en parties à vitesses différentes, le débit est la somme des temps de surface de vitesse sur les parties. Lorsque le fluide au centre du tuyau se déplace plus rapidement que près des parois, la vitesse mesurée au centre est supérieure à la moyenne et, remplacée par $Q=Av$, donne un débit trop important.

Un litre ($\mathrm L$) est un millième de mètre cube, $1\,\mathrm L=10^{-3}\,\mathrm{m^3}$. Un débit de $6\,\mathrm{L/s}$ est donc de $0.006\,\mathrm{m^3/s}$.

**Masse volumique** $\rho$ (lettre grecque *kh*) est la masse contenue dans un mètre cube, dans $\mathrm{kg/m^3}$. Le **débit massique** est la masse traversant la section en une seconde, en $\mathrm{kg/s}$. Si la masse volumique est la même sur toute la section, le débit massique est de $\dot m=\rho Q$ (lire « m point »).

Le débit est **stable** lorsque la vitesse, la pression et la densité mesurées à un point fixe ne changent pas avec le temps. Ces valeurs peuvent différer d’une section à l’autre. *En amont* est la partie du tuyau que le fluide traverse en premier, *en aval* la partie qu’il traverse plus tard. Dans un **Constriction**, un étirement où le tuyau se rétrécit, la vitesse est supérieure à celle en amont. Un compteur fixe en amont et un dans la constriction lisent donc deux vitesses différentes, chacune constante dans le temps. La même particule de fluide accélère alors qu’elle se déplace de la première à la seconde, même si le débit est stable.
:::

:::esempio{titolo="Lire un volume sur un graphique du débit en fonction du temps"}
Une pompe transfère $4\,\mathrm{L/s}$ pour $10\,\mathrm s$, puis $2\,\mathrm{L/s}$ pour $5\,\mathrm s$. Au débit constant, le volume est la durée du débit, qui sur le graphique du débit-temps est la zone d’un rectangle :
$$
\Delta V_1=(4\cdot10)\,\mathrm L=40\,\mathrm L,\qquad \Delta V_2=(2\cdot5)\,\mathrm L=10\,\mathrm L.
$$
Dans tous les $50\,\mathrm L$ passe en $15\,\mathrm s$, donc le débit moyen sur les quinze secondes est
$$
Q_m=\frac{50\,\mathrm L}{15\,\mathrm s}\simeq3.33\,\mathrm{L/s}.
$$
Le symbole $\simeq$ signifie « approximativement égal à ». La moyenne ordinaire des deux valeurs, $\dfrac{4+2}{2}\,\mathrm{L/s}=3\,\mathrm{L/s}$, ne serait valide que si les deux durées étaient égales.

Même lorsque le débit change avec le temps, le volume transféré est la zone entre le graphique et l’axe temporel. Si le débit a un signe, par exemple positif lorsque le fluide entre dans une citerne et négatif lorsqu’il part, la zone sous l’axe du temps est comptée avec un signe moins. La somme des zones avec leurs signes est le volume net qui est entré.

::grafico{linee="0,4 10,4;10,2 15,2" area="4;0;0;10|2;0;10;15" xmin=0 xmax=17 ymin=0 ymax=5.3 nomi="t (s),Q (L/s)" titolo="Les zones rectangulaires donnent les volumes transférés sur les deux intervalles"}
:::

:::esempio{titolo="Quelle composante de la vitesse contribue au débit ?"}
La vitesse est un vecteur : elle a une norme (la taille de son corps), une direction et un sens. La **normale** à une surface est la direction perpendiculaire à la surface. Pour donner au débit un signe, on choisit un sens le long de la normale, et le débit est positif si le fluide traverse la surface dans ce sens.

Si la vitesse est uniforme et rend un angle $\theta$ (lettre grecque *Thématique*) avec la normale, son composant le long de la normale est $v\cos\theta$. Le cosinus $\cos\theta$ est le facteur qui transforme la norme d’un vecteur en son composant le long d’une droite inclinée à $\theta$ ; par exemple $\cos60^\circ=0.5$ et $\cos90^\circ=0$. Le composant parallèle à la surface transporte du fluide le long de celui-ci sans le traverser. Le volume signé traversant la surface en une seconde est donc
$$
Q=Av\cos\theta.
$$
Avec $A=0.015\,\mathrm{m^2}$, $v=4\,\mathrm{m/s}$ et $\theta=60^\circ$, le composant normal est $(4\cdot0.5)\,\mathrm{m/s}=2\,\mathrm{m/s}$ et
$$
Q=(0.015\cdot2)\,\mathrm{m^3/s}=0.030\,\mathrm{m^3/s}.
$$
Avec la même vitesse, un débit parallèle à la surface a $\theta=90^\circ$ et $\cos90^\circ=0$, donc un débit nul. Le fait de renverser le sens choisi de la normale inverse le signe du résultat.

::grafico{assi=0 uguale=1 linee="0,-.85 0,4.2" vettori="-2,0,0,0,v_n;-2,0,0,3.4641,v" curve="-2+.78*cos(t),.78*sin(t),0,1.047198" etichette="-0.91,0.62,60°;0.25,2.6,section" xmin=-2.8 xmax=2.0 ymin=-.9 ymax=4.4 titolo="La flèche horizontale est la composante normale qui détermine le débit."}
:::

## Continuité

:::teorema{#continuita titolo="Conservation de la masse"}
On considère le fluide contenu dans le tronçon de tuyau entre deux sections. Au cours d’un intervalle de temps, sa masse change par la masse entrante moins la masse sortante. En débit constant, la masse dans l’étirement reste la même. Si le tuyau n’a pas de pertes (décollage) et qu’il n’y a pas de branches, la masse entrant dans une seconde équivaut donc à la masse sortante, de sorte que les deux débits massiques sont égaux. Comme $\dot m=\rho Q=\rho Av$,
$$
\rho_1 A_1 v_1=\rho_2A_2v_2,
$$
où les sous-titres 1 et 2 marquent les deux sections.

Un fluide est **incompressible** lorsque sa densité ne change pas ; les liquides sont traités comme incompressibles. Pour un liquide incompressible $\rho_1=\rho_2$, la densité s’annule et le débit volumique est également conservé :
$$
A_1v_1=A_2v_2.
$$
Lorsque la section est plus petite, la vitesse moyenne est donc plus grande. Une section circulaire du rayon $r$ a une surface $A=\pi r^2$. La coupure du rayon fait la zone $\pi\left(\dfrac r2\right)^2=\dfrac{\pi r^2}{4}$, un quart. Au même débit, la vitesse moyenne quadruple. La masse volumique d’un gaz, par contre, peut changer d’une section à l’autre ; dans ce cas, la relation limite le débit massique et les variations du débit volumique.

A une jonction **branche** (ou une jonction), un tuyau se divise en plusieurs branches. Si l’étirement n’accumule pas de masse, le débit massique entrant est égal à la somme des débits massiques sortants. Avec le même liquide incompressible dans toutes les branches, les débits de volume sont ajoutés directement, par exemple $Q_1=Q_2+Q_3$ avec une branche entrante et deux branches sortantes. La continuité ne fixe que la somme des débits sortants. La façon dont le débit se divise entre les branches dépend des pressions et de la résistance que chaque tuyau offre au débit.
:::

:::esempio{titolo="Une conduite qui se divise en plusieurs branches"}
Le débit entrant est $10\,\mathrm{L/s}$ et la branche 2 décharge $6\,\mathrm{L/s}$. Sans accumulation, la troisième branche reçoit $(10-6)\,\mathrm{L/s}=4\,\mathrm{L/s}=0.004\,\mathrm{m^3/s}$. Si sa section perpendiculaire au débit est $0.002\,\mathrm{m^2}$, la vitesse moyenne de la branche 3 est de
$$
v_3=\frac{Q_3}{A_3}=\frac{0.004}{0.002}\,\mathrm{m/s}=2\,\mathrm{m/s}.
$$
Les vitesses dans les branches 2 et 3 peuvent être différentes, car le calcul utilise uniquement les données pour la branche 3.

::grafico{assi=0 vettori="-3,0,-.4,0,10;.2,.3,2.7,1.4,6;.2,-.3,2.4,-1.3,4" punti="0,0,pieno" xmin=-4 xmax=4 ymin=-2 ymax=2.5 titolo="Les indications sur les flèches donnent les débits en litres par seconde"}
:::

:::esempio{titolo="Variations de la masse volumique dans une conduite de gaz"}
Un gaz traverse un tuyau sans branches à débit massique constant. En amont, $8\,\mathrm{L/s}$ passe à une masse volumique de $1.20\,\mathrm{kg/m^3}$, de sorte que la masse transportée est
$$
\dot m=\rho_1Q_1=(1.20\cdot0.008)\,\mathrm{kg/s}=0.0096\,\mathrm{kg/s}.
$$
La densité mesurée en aval est $0.96\,\mathrm{kg/m^3}$. La même masse par seconde prend alors
$$
Q_2=\frac{\dot m}{\rho_2}=\frac{0.0096}{0.96}\,\mathrm{m^3/s}=0.010\,\mathrm{m^3/s}=10\,\mathrm{L/s},
$$
$25\%$ encore. Dans un tuyau de coupe transversale uniforme, avec la même zone partout, la vitesse moyenne augmente du même pourcentage, parce que $v=\dfrac QA$. La comparaison des taux de volume à lui seul suggère l’entrée de gaz. Un premier multiplie les taux de volume par leurs densités respectives. Sur le graphique, pour $\dfrac{\rho_2}{\rho_1}=0.8$, on lit $\dfrac{Q_2}{Q_1}=1.25$.

::grafico{f="1/x" punti=".8,1.25,pieno;1,1,pieno" segmenti=".8,0,.8,1.25;0.54,1.25,.8,1.25" etichette=".80,.13,0.8;.70,1.42,1.25" xmin=.54 xmax=1.31 ymin=0 ymax=2.15 nomi="ρ₂/ρ₁,Q₂/Q₁" titolo="À débit massique constant, le débit massique augmente à mesure que la masse volumique diminue."}
:::

## Équation de Bernoulli

:::teorema{#bernoulli titolo="Énergie le long d’une ligne de courant"}
En flux constant, toutes les particules de fluide passant par le même point suivent le même chemin, appelé une **ligne de courant**. Un fluide est **idéal** lorsque le frottement, à l’intérieur du fluide et avec les parois, est négligeable. **Pression** $p$ est la force que le fluide exerce sur chaque mètre carré de surface ; elle est mesurée en pascals (Pa) et en $1\,\mathrm{kPa}=1000\,\mathrm{Pa}$. La lettre $y$ indique l’**hauteur** du point au-dessus d’un niveau choisi comme zéro, et $g\simeq9.81\,\mathrm{m/s^2}$ est l’accélération due à la gravité.

Pour un fluide idéal incompressible en débit constant, sans pompes ou turbines entre deux points sur le même rallonge,
$$
p_1+\frac12\rho v_1^2+\rho gy_1
=
p_2+\frac12\rho v_2^2+\rho gy_2 .
$$
Chaque terme est une énergie par unité de volume, qui est appelée un mètre cube de fluide :
- $\dfrac12\rho v^2$ est l’énergie cinétique par unité de volume, car un volume $V$ a une masse $\rho V$ et une énergie cinétique $\dfrac12\rho Vv^2$ ;
- $\rho gy$ est l’énergie potentielle de gravitation par unité de volume, $mgy=\rho Vgy$ divisée par $V$ ;
- $p$ est mesuré en pascals, et $1\,\mathrm{Pa}=1\,\dfrac{\mathrm N}{\mathrm{m^2}}=1\,\dfrac{\mathrm{N\cdot m}}{\mathrm{m^3}}=1\,\dfrac{\mathrm J}{\mathrm{m^3}}$, une joule par mètre cube.

Pour obtenir l’équation, on suit un petit volume $\Delta V$ de fluide le long de la ligne de courant. À l’entrée, le fluide derrière il pousse et travaille $p_1\Delta V$ dessus. À la sortie du volume pousse le fluide en aval et fonctionne $p_2\Delta V$. Le travail net $(p_1-p_2)\Delta V$ est égal au changement d’énergie cinétique et au changement d’énergie potentielle gravitationnelle du volume :
$$
(p_1-p_2)\Delta V=\frac12\rho\Delta V\,(v_2^2-v_1^2)+\rho\Delta V\,g(y_2-y_1).
$$
La division par $\Delta V$ et la collecte de chaque côté des termes pour le même point donne l’équation.

La pression **En chiffres absolus** est mesurée par rapport au vide. La pression **Mesure** est la pression absolue moins la pression atmosphérique, environ $101\,\mathrm{kPa}$, et c’est ce qu’un manomètre lit. On peut utiliser des pressions absolues ou des pressions de jauge dans l’équation, à condition qu’elles soient utilisées de la même manière aux deux points, car la pression atmosphérique apparaît alors des deux côtés et s’annule.

Deux cas simples découlent de l’équation :
- à vitesse égale, une augmentation de la hauteur réduit la pression ;
- à hauteur égale, une augmentation de vitesse réduit la pression dans le modèle idéal.

Le produit $\rho g$ s’appelle le **poids spécifique**. Pour l’eau, avec $\rho=1000\,\mathrm{kg/m^3}$ et $g=10\,\mathrm{m/s^2}$, c’est $10\,\mathrm{kPa/m}$, donc chaque mètre de montée enlève $10\,\mathrm{kPa}$ de la pression. Lorsque la hauteur et la vitesse changent, les deux contributions sont calculées séparément, chacune avec son signe, puis ajoutées. Une pompe fournit de l’énergie au fluide et une turbine l’extrait, de sorte que l’une ou l’autre machine entre les deux points le théorème ne s’applique pas.
:::

:::esempio{titolo="Termes de signes opposés"}
L’eau passe de la hauteur $y_1$ à $y_1+1\,\mathrm m$. Sa vitesse diminue de $6$ à $2\,\mathrm{m/s}$. Avec $\rho=1000\,\mathrm{kg/m^3}$ et $g=10\,\mathrm{m/s^2}$, les deux contributions sont
$$
\frac12\rho(v_1^2-v_2^2)=\frac12\cdot1000\cdot(36-4)\,\mathrm{Pa}=16000\,\mathrm{Pa},
$$
$$
\rho g(y_2-y_1)=1000\cdot10\cdot1\,\mathrm{Pa}=10000\,\mathrm{Pa}.
$$
Le ralentissement augmente la pression de $16000\,\mathrm{Pa}$, tandis que la hausse la baisse de $10000\,\mathrm{Pa}$. Par conséquent
$$
p_2-p_1=(16000-10000)\,\mathrm{Pa}=6000\,\mathrm{Pa}.
$$
Comme le changement net est positif, une section plus élevée peut avoir une pression plus élevée si la diminution de vitesse est assez grande.
:::

:::osservazione{titolo="Calculer chaque contribution avant d’ajouter"}
La première section est considérée comme la valeur de référence de hauteur, de sorte que son terme gravitationnel est zéro. La deuxième section a un terme gravitationnel de $(1000\cdot10\cdot1)\,\mathrm{Pa}=10\,\mathrm{kPa}$. Les termes cinétiques sont $\dfrac12\cdot1000\cdot6^2\,\mathrm{Pa}=18\,\mathrm{kPa}$ et $\dfrac12\cdot1000\cdot2^2\,\mathrm{Pa}=2\,\mathrm{kPa}$. Le changement de pression est l’équilibre entre le $(18-2)\,\mathrm{kPa}=16\,\mathrm{kPa}$ libéré par le ralentissement et le $10\,\mathrm{kPa}$ nécessaire pour la montée, comme le montrent les trois barres du graphique. À des vitesses égales, la loi de la pression dans un fluide au repos (la loi de Stevin) resterait, $p_1-p_2=\rho g(y_2-y_1)$. Avec des pressions égales aux deux points, la diminution du terme cinétique serait égale à l’augmentation du terme gravitationnel.

::grafico{assi=0 linee=".22,0 3.8,0" poligoni=".62,0 1.38,0 1.38,16 .62,16;1.62,0 2.38,0 2.38,-10 1.62,-10;2.62,0 3.38,0 3.38,6 2.62,6" etichette=".72,18,+16 kPa;1.72,-12.2,−10 kPa;2.72,8,+6 kPa;.58,-2.5,vitesse;1.76,2.6,hauteur;2.64,-2.5,net" xmin=.1 xmax=3.85 ymin=-14.5 ymax=21 titolo="La diminution de vitesse et l’augmentation de la hauteur contribuent à des changements de pression opposés."}
:::

:::esempio{titolo="Comparer deux prises de pression"}
Une **pression** est un trou relié à un manomètre. Un robinet latéral, qui s’enroule avec la paroi, mesure la **pression statique** $p$, c’est-à-dire la pression du fluide mobile. Un petit tube faisant face au flux entrant amène le fluide à se reposer à son ouverture, au point **stagnation**, où la pression est de $p_0$.

Dans un rayon d’action droit, où les rationnements sont presque parallèles, le robinet latéral donne la pression statique au point échantillonné à la même hauteur. Si les pertes entre ce point et le point de stagnation sont négligeables, l’équation de Bernoulli avec la vitesse finale zéro et les hauteurs égales donne
$$
p_0-p=\frac12\rho v^2.
$$
Pour l’eau de densité $1000\,\mathrm{kg/m^3}$ et une différence de $8\,\mathrm{kPa}$,
$$
v=\sqrt{\frac{2(p_0-p)}{\rho}}=\sqrt{\frac{2\cdot8000}{1000}}\,\mathrm{m/s}=4\,\mathrm{m/s}.
$$
Trouver le débit nécessite aussi la zone de la section et la vitesse moyenne, qui peut être différente. Dans le flux laminaire dans un tuyau, par exemple, la vitesse au centre est deux fois plus élevée que la moyenne.
:::

## Effet Venturi

:::osservazione{#venturi titolo="Rétrécissement de la conduite et pression"}
Un **Tube de Venturi** est un tuyau avec une constriction, appelé le **gorge**. On considère un tuyau horizontal transportant un fluide idéal et incompressible. Au niveau de la gorge, la zone est plus petite, de sorte que par continuité la vitesse est plus grande. Les hauteurs sont égales, donc par l’équation de Bernoulli la pression à la gorge est plus faible. De continuité $A_1v_1=A_2v_2$ on obtient $v_2=\dfrac{A_1}{A_2}v_1$. Substituer dans le solde $p_1-p_2=\dfrac12\rho\left(v_2^2-v_1^2\right)$ et l’affacturage $v_1^2$ donne
$$
p_1-p_2=\frac12\rho v_1^2\left[\left(\frac{A_1}{A_2}\right)^2-1\right].
$$
Si les zones sont fixées, la chute de pression $p_1-p_2$ est proportionnelle au carré de la vitesse d’entrée ; par exemple, si $v_1$ double, la chute devient quatre fois plus grande. Inversement, à partir de la différence de pression et du rapport de surface, on trouve $v_1^2$, puis $v_1$ par une racine carrée et finalement le débit $Q=A_1v_1$.

Au-delà de la gorge, le tuyau s’élargit encore, la vitesse diminue et la pression statique augmente ; la pression est dite **récupéré**. Dans un fluide réel, une partie de l’énergie mécanique est transformée en chaleur par frottement (**dissipation**), de sorte que la pression récupérée est inférieure à ce que prédit le modèle idéal. La comparaison de deux vitesses ne suffit pas pour décider quelle pression est plus élevée si :
- les hauteurs des points diffèrent ;
- il y a une machine, telle qu’une pompe, entre les deux points ;
- les points se trouvent sur des lignes de courant d’énergies différentes.
:::

:::esempio{titolo="Déterminer le débit à partir d’une différence de pression"}
Dans un Venturi horizontal idéal, la zone d’entrée est deux fois la zone de gorge, donc $\dfrac{A_1}{A_2}=2$ et la formule donne
$$
p_1-p_2=\frac12\rho v_1^2\left(2^2-1\right)=\frac32\rho v_1^2.
$$
Pour l’eau de densité $1000\,\mathrm{kg/m^3}$ et $p_1-p_2=6000\,\mathrm{Pa}$, la vitesse d’entrée carrée est de
$$
v_1^2=\frac{2\cdot6000}{1000\cdot3}\,\mathrm{m^2/s^2}=4\,\mathrm{m^2/s^2}.
$$
Ainsi $v_1=2\,\mathrm{m/s}$ et, puisque la gorge a la moitié de la surface, $v_2=4\,\mathrm{m/s}$. Si $A_1=0.010\,\mathrm{m^2}$, le débit est de $Q=A_1v_1=(0.010\cdot2)\,\mathrm{m^3/s}=0.020\,\mathrm{m^3/s}$.

::grafico{assi=0 linee="-4,1.4 -1,1.4 1,1 4,1;-4,-1.4 -1,-1.4 1,-1 4,-1" vettori="-3.3,0,-1.9,0,v_1;1,0,3.8,0,v_2" xmin=-4.5 xmax=4.7 ymin=-2.2 ymax=2.3 titolo="La gorge a la moitié de la zone et le double de la vitesse moyenne"}
:::

:::esempio{titolo="Lire la courbe d’étalonnage d’un tube de Venturi"}
Un **étalonnage** est le tableau qui relie la lecture de l’instrument, ici la différence de pression, à la quantité recherchée. Pour la géométrie dans les exemples $\Delta p=\dfrac32\rho v_1^2$, $v_2=2v_1$ et $Q=A_1v_1$ précédents.

| $\Delta p$ (kPa) | $v_1$ (m/s) | $v_2$ (m/s) | $Q$ (L/s) |
| ---: | ---: | ---: | ---: |
| 1.5 | 1 | 2 | 10 |
| 6 | 2 | 4 | 20 |
| 13.5 | 3 | 6 | 30 |

Lorsque la lecture passe de $1.5$ à $6\,\mathrm{kPa}$, la différence quadruple et le débit double, car $\Delta p$ est proportionnel au carré de $Q$. Une lecture de $13.5\,\mathrm{kPa}$, neuf fois la première, indique plutôt trois fois le premier débit. La parabole du graphique commence à l’origine parce que, dans le modèle horizontal idéal, au repos, les deux pressions à la même hauteur sont égales.

Une seconde comparaison utilise deux robinets de pression à la même hauteur et en deux sections de surface égale, l’une en amont de la contraction et l’autre au-delà de l’expansion. En débit constant, par continuité, les vitesses moyennes dans les deux sections sont égales. Sans pompe, la différence de pression restante entre les robinets mesure donc la perte d’énergie mécanique par unité de volume.

::grafico{f=".015*x^2" punti="10,1.5,pieno;20,6,pieno;30,13.5,pieno" segmenti="20,0,20,6;0,6,20,6;30,0,30,13.5;0,13.5,30,13.5" xmin=0 xmax=33 ymin=0 ymax=16.5 nomi="Q (L/s),Δp (kPa)" titolo="Aux zones fixes et à la densité, la différence de pression varie selon le carré du débit."}
:::

## La loi de Torricelli

:::teorema{#torricelli titolo="Vitesse de sortie d’un réservoir"}
Un réservoir ouvert, en contact avec l’air, s’écoule à travers un petit trou à la profondeur $h$ sous la surface libre du liquide. **Flux sortants** est la sortie du liquide par le trou, et le **jet** est le liquide qui vient de sortir. Les hypothèses sont les suivantes :
- la surface est beaucoup plus grande que le trou et le niveau tombe lentement, de sorte que la vitesse de surface est négligeable par rapport à la vitesse du jet ;
- la surface et le jet émergent sont à la pression atmosphérique.

L’équation de Bernoulli est appliquée entre un point de la surface, avec la vitesse zéro et la hauteur $h$ au-dessus du trou, et un point du jet, avec la vitesse $v$ et la hauteur zéro. Les pressions sont égales et annulent, ce qui reste est donc
$$
\rho gh=\frac12\rho v^2,\qquad v=\sqrt{2gh}.
$$
Selon ces hypothèses, le débit est de $Q=Av$, où $A$ est le **domaine efficace** du jet, sa zone transversale juste à l’extérieur du trou. Si la pression à la surface $p_{\mathrm s}$ diffère de la pression à la sortie $p_{\mathrm u}$, le terme $\dfrac{p_{\mathrm s}-p_{\mathrm u}}{\rho}$ est ajouté au bilan par unité de masse :
$$
\frac{v^2}{2}=gh+\frac{p_{\mathrm s}-p_{\mathrm u}}{\rho}.
$$
Si les deux zones étaient comparables, la vitesse de surface devrait également être incluse dans le bilan, trouvé à partir de la continuité $A_{\mathrm s}v_{\mathrm s}=Av$.

Au fur et à mesure que le réservoir s’écoule, le niveau tombe et la profondeur du trou diminue. Il s’ensuit que la vitesse et le débit diminuent. L’utilisation du débit initial dans l’ensemble donne un volume déchargé trop important dans un temps donné, ou trop court pour qu’un volume donné puisse partir. En pratique, le jet se rétrécit juste après son départ (**contraction** du jet) et la friction dissipe l’énergie. Pour ces raisons, le débit est inférieur au produit de la vitesse idéale et de la zone géométrique du trou ; on utilise alors la zone efficace ou un **coefficient de décharge**, un nombre inférieur à 1 qui multiplie le débit idéal.
:::

:::esempio{titolo="Changement de profondeur de sortie"}
Avec $g=10\,\mathrm{m/s^2}$, la vitesse idéale à la profondeur $0.80\,\mathrm m$ est
$$
v=\sqrt{2\cdot10\cdot0.80}\,\mathrm{m/s}=\sqrt{16}\,\mathrm{m/s}=4\,\mathrm{m/s}.
$$
Si le niveau tombe jusqu’à ce que le trou soit $0.20\,\mathrm m$ sous lui, la profondeur devient un quart. La vitesse devient $\sqrt{2\cdot10\cdot0.20}\,\mathrm{m/s}=\sqrt4\,\mathrm{m/s}=2\,\mathrm{m/s}$, la moitié, parce que $\sqrt{\dfrac14}=\dfrac12$. À la sortie fixe, le débit est également de moitié. La vitesse est proportionnelle à la racine carrée de la profondeur, de sorte que le graphique est une courbe qui augmente de plus en plus lentement.

::grafico{f="sqrt(20*x)" punti=".2,2,pieno;0.8,4,pieno" xmin=0 xmax=1 ymin=0 ymax=5 nomi="h (m),v (m/s)" titolo="La profondeur fixe la vitesse de sortie dans le modèle idéal"}
:::

:::esempio{titolo="Un réservoir fermé se déverse dans l’air"}
Dans un réservoir fermé, le gaz au-dessus du liquide peut avoir une pression $p_{\mathrm s}$ différente de la pression atmosphérique $p_{\mathrm u}$ agissant sur le jet. Lorsque la surface libre est beaucoup plus large que le trou, l’équilibre multiplié par deux donne
$$
v^2=2gh+\frac{2(p_{\mathrm s}-p_{\mathrm u})}{\rho}.
$$
Pour l’eau avec $\rho=1000\,\mathrm{kg/m^3}$, $h=0.45\,\mathrm m$ et $g=10\,\mathrm{m/s^2}$, à pression égale $v^2=(2\cdot10\cdot0.45)\,\mathrm{m^2/s^2}=9\,\mathrm{m^2/s^2}$, donc la vitesse de sortie serait $3\,\mathrm{m/s}$. Une surpression de $3500\,\mathrm{Pa}$ à la surface, une pression de $3500\,\mathrm{Pa}$ au-dessus de celle à la sortie, ajoute $\dfrac{2\cdot3500}{1000}\,\mathrm{m^2/s^2}=7\,\mathrm{m^2/s^2}$ au $9\,\mathrm{m^2/s^2}$ fourni par la profondeur. Dans tous les $v^2=16\,\mathrm{m^2/s^2}$, et la vitesse augmente à $4\,\mathrm{m/s}$. Si la pression à la surface était inférieure à celle à la sortie, sa contribution serait négative. Le liquide s’écoule dans le trou dans cette direction seulement si la valeur calculée de $v^2$ est positive.

::grafico{assi=0 linee="-2,0 -2,3.6 1.5,3.6 1.5,.8;-2,0 1.5,0 1.5,.42;-2,2.37 1.5,2.37" poligoni="-2,0 1.5,0 1.5,2.37 -2,2.37" segmenti="1.5,2.37,2.12,2.37;1.5,.61,2.12,.61;2.06,2.37,2.06,.61" vettori="1.53,.61,3.26,.61,v" etichette="-.40,2.88,pₛ;2.67,1.0,pᵤ;2.19,1.52,h" xmin=-2.3 xmax=3.5 ymin=-.36 ymax=3.91 titolo="La vitesse d’évacuation dépend de la profondeur du trou et des pressions à la surface libre et au jet."}
:::

## Viscosité et écoulement réel

:::osservazione{#viscosita titolo="Résistance à l’écoulement et régime laminaire"}
La **viscosité** est la friction interne d’un fluide, par laquelle deux couches voisines se ralentissent à des vitesses différentes. **Viscosité dynamique** $\eta$ (lettre grecque *eta*) mesure la résistance au glissement relatif entre les couches du fluide et est mesurée en secondes pascales, $\mathrm{Pa\cdot s}$. Un fluide est **Nouvelletonie** lorsque sa viscosité ne dépend pas de la vitesse de glissement des couches, comme pour l’eau, l’huile et l’air. Le débit est de **laminaires** lorsque le fluide se déplace dans des couches ordonnées, sans tourbillons, et de **turbulent** lorsque les tourbillons se forment et que le mouvement devient irrégulier.

On considère un fluide incompressible Newtonien dans un flux laminaire stable dans un long tube cylindrique, assez long pour avoir le même profil de vitesse à chaque section (flux **entièrement développés**). Selon ces hypothèses, **Loi de Poiseuille** maintient,
$$
Q=\frac{\pi r^4\Delta p}{8\eta L},
$$
où $r$ est le rayon du tube, $L$ sa longueur et $\Delta p$ la différence de pression entre ses extrémités.

Une différence de pression est nécessaire même à vitesse et hauteur moyennes constantes, car elle fournit l’énergie que la viscosité dissipe, la transformant en chaleur. Le profil de vitesse le long de l’axe du tube est une parabole maximale au centre et zéro à la paroi, car le fluide colle à la paroi stationnaire et ne glisse pas dessus. La vitesse maximale est le double de la vitesse moyenne sur la section. À la différence de pression fixe, le doublement du rayon rend le débit $2^4=16$ fois plus grand, si le débit reste laminaire.

Une petite sphère de rayon $r$ se déplace lentement dans un fluide newtonien, loin des murs. La **vitesse relative** est la vitesse de la sphère moins celle du fluide ; par exemple, une sphère se déplaçant à droite à $0.020\,\mathrm{m/s}$ dans un liquide se déplaçant à droite à $0.005\,\mathrm{m/s}$ a une vitesse relative de $0.015\,\mathrm{m/s}$ à droite. La résistance du fluide, appelée **Traîner les Stokes**, a une norme
$$
F_v=6\pi\eta rv,
$$
où $v$ est la norme de la vitesse relative, et il pointe en face de la vitesse de la sphère par rapport au fluide.

Cette loi exige un très petit nombre de Reynolds. Le **Numéro Reynolds** compare l’inertie du fluide avec sa viscosité :
$$
\mathrm{Re}=\frac{\rho vD}{\eta},
$$
où $D$ est le diamètre du tube, avec la vitesse moyenne, ou le diamètre de la sphère, selon le cas. C’est un nombre pur, sans unité. Dans un tuyau droit, le débit est laminaire pour des valeurs de $\mathrm{Re}$ jusqu’à environ $2000$ ; pour des valeurs beaucoup plus grandes, il devient turbulent.

La **vitesse terminale** $v_\ell$ d’une sphère tombante est la vitesse constante atteinte lorsque la somme de la traînée et de la poussée d’Archimède, la force ascendante égale au poids du fluide déplacé, égale le poids. À partir de ce moment, la force résultante est zéro et l’accélération est zéro. Pour une sphère de densité $\rho_{\mathrm s}$ et volume $\dfrac43\pi r^3$, dans un fluide de densité $\rho$, l’égalité
$$
6\pi\eta rv_\ell=(\rho_{\mathrm s}-\rho)\frac43\pi r^3g
$$
donne $v_\ell=\dfrac{2(\rho_{\mathrm s}-\rho)gr^2}{9\eta}$. Un objet moins dense que le fluide monte, donc sa vitesse terminale est vers le haut et la traînée vers le bas, en opposition avec la montée.
:::

:::esempio{titolo="Même fluide dans un tube plus long"}
Un tube est remplacé par un de la même section et trois fois la longueur. Dans la loi de Poisseouille $L$ est dans le dénominateur, donc le débit est inversement proportionnel à la longueur. À viscosité et pression fixes, si le débit de Poisseouille s’applique toujours, le débit chute à un tiers. Le maintien de l’ancien débit nécessite trois fois la chute de pression. Changer le rayon aurait un effet plus fort, parce que le rayon est élevé à la quatrième puissance.

Le graphique montre le profil laminaire : horizontalement, la distance par rapport à l’axe divisé par le rayon du tube $R$, verticalement la vitesse divisée par la vitesse maximale ; la valeur est 1 sur l’axe et zéro sur les parois.

::grafico{curve="t,1-t^2,-1,1" punti="0,1,pieno;1,0,pieno;-1,0,pieno" xmin=-1.25 xmax=1.25 ymin=-.16 ymax=1.25 nomi="r/R,v/v_max" titolo="La vitesse laminaire normalisée est nulle à chaque paroi"}
:::

:::esempio{titolo="Maintenir le débit dans un tuyau plus étroit"}
D’après la loi de Poisseouille, $\Delta p=\dfrac{8\eta LQ}{\pi r^4}$. Au débit fixe, viscosité et longueur, la chute de pression requise est donc proportionnelle à $\dfrac1{r^4}$. Si le nouveau rayon est $0.80$ fois le rayon initial, la chute de pression doit être
$$
\frac{1}{0.80^4}=\frac{1}{0.4096}\simeq2.44
$$
multiplié par la valeur originale. À la chute de pression initiale, la fraction $0.80^4\simeq0.41$ passerait plutôt, environ $41\%$ du débit précédent. La différence de pression accrue pour maintenir le débit augmente la vitesse moyenne, car $v=\dfrac{Q}{\pi r^2}$ est proportionnel à $\dfrac1{r^2}$. Dans le numéro de Reynolds $\dfrac{\rho vD}{\eta}$, la vitesse est proportionnelle à $\dfrac1{r^2}$ et le diamètre $D=2r$ est proportionnel à $r$, donc $\mathrm{Re}$ est proportionnel à $\dfrac1r$. Comme $\dfrac1{0.80}=1.25$, le nombre de Reynolds augmente de $25\%$. Avant d’utiliser la loi pour le nouveau tuyau, on vérifie donc que le débit reste laminaire.

Deux tronçons de tuyau sont **en série** lorsqu’ils sont reliés l’un après l’autre, de sorte que le même débit passe à travers les deux. Leurs baisses de pression s’ajoutent. Avec le même rayon et la même viscosité, la part de chaque étirement dans la chute de pression est proportionnelle à sa longueur.

::grafico{f="1/x^4" punti=".8,2.441406,pieno;1,1,pieno" segmenti=".8,0,.8,2.441406;.6,2.441406,.8,2.441406" etichette=".80,2.95,2.44" xmin=.6 xmax=1.42 ymin=0 ymax=8.2 nomi="r/r₀,Δp/Δp₀" titolo="Le maintien du débit nécessite une différence de pression en croissance rapide au fur et à mesure que le rayon diminue."}
:::
