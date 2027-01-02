---
titolo: "Écoulements à surface libre, régime uniforme et énergie spécifique"
sommario: "Décrire la géométrie d’une section de canal et calculer l’écoulement uniforme avec les formules de Chézy et de Gauckler-Strickler. Établir la courbe de tarage et déterminer la section optimale. Étudier l’énergie spécifique, le tirant d’eau critique, les régimes fluvial et torrentiel, la pente critique et la célérité des petites perturbations de surface."
---

## Canaux et écoulements à surface libre

Dans une conduite en charge, la paroi délimite la section occupée par le fluide. Dans un canal, la surface supérieure de l’écoulement peut se déplacer librement. La section mouillée dépend donc du tirant d’eau, qui est lui-même une inconnue.

:::definizione{#corrente-a-pelo-libero titolo="Écoulement à surface libre"}
Un **Écoulement à surface libre** est un écoulement unidimensionnel dont la surface supérieure, appelée *surface libre*, est en contact avec l’atmosphère. La pression relative y est nulle. Si la pression varie hydrostatiquement dans la section, chaque point de la section a la même charge piézométrique,
$$
h_{\text{Piéz}} = z_f + h ,
$$
où $z_f$ est l’élévation du lit et $h$ la profondeur verticale de l’eau. La surface libre coïncide donc avec la *ligne piézométrique*, et la ligne d’énergie se trouve au-dessus d’une charge cinétique $\dfrac{v^2}{2g}$.

Cette propriété explique l’utilisation de la profondeur d’eau dans l’analyse des canaux. Pour un débit donné, la connaissance de $h$ à une section détermine la pression dans toute cette section.
:::

:::definizione{#elementi-geometrici titolo="Caractéristiques géométriques d’une section de canal"}
Compte tenu de la forme transversale d’un canal et de la profondeur d’eau $h$, définir

- l’**aire de la section mouillée** $A(h)$, l’aire transversale occupée par l’eau ;
- le **périmètre mouillé** $C(h)$, la longueur de la droite de contact entre l’eau et la paroi du canal dans la section, *sans compter* la surface libre ;
- le **rayon hydraulique** $R = \dfrac{A}{C}$ ;
- la **largeur au miroir** $B(h)$ ;
- le **profondeur hydraulique** $h_m = \dfrac{A}{B}$.

Par continuité, la vitesse moyenne est $v = \dfrac{Q}{A}$. Le rayon hydraulique apparaît dans les équations de résistance parce qu’il exprime la surface d’écoulement par unité de périmètre mouillé. La profondeur hydraulique apparaît dans le nombre de Froude. Pour une section rectangulaire de largeur $b$, nous avons $A = b h$, $C = b + 2h$, $B = b$ et $h_m = h$, donc la profondeur hydraulique est égale à la profondeur de l’eau.

::schema{nodi="S,-2.1,1.4;T,5.1,1.4" nomi=0 acqua="0,0 3,0 5.1,1.4 -2.1,1.4" solidi="-4.5,1.9 -2.85,1.9 0,0 3,0 5.85,1.9 7.5,1.9 7.5,-0.7 -4.5,-0.7" pelo="-2.1,5.1,1.4,p_a = 0" quote="1.5 0,1.5 1.4,1.40 m,0;0 -0.7,3 -0.7,3.00 m,0.5;S,T,B,-0.5" riferimento=0 titolo="Section trapézoïdale avec $b = 3\,\mathrm{m}$, profondeur d’eau $h = 1.40\,\mathrm{m}$, et pente latérale $m = 1.5$ : $A = 7.14\,\mathrm{m^2}$, $C = 8.05\,\mathrm{m}$, $R = 0.887\,\mathrm{m}$, $B = 7.20\,\mathrm{m}$"}
:::

:::osservazione{#sezioni-usuali titolo="Sections usuelles"}
Pour les trois formes de section les plus courantes, les propriétés géométriques peuvent être écrites en fonction de la profondeur de l’eau.

- **Rectangulaire** section de largeur $b$ :
$$
A = b\,h ,
\qquad
C = b + 2h ,
\qquad
B = b .
$$
- **Trapézoïdal** section de la largeur inférieure $b$ et de la pente latérale $m$, ce qui signifie que les rives s’étendent horizontalement $m$ par mètre verticalement :
$$
A = (b + m\,h)\,h ,
\qquad
C = b + 2h\sqrt{1 + m^2} ,
\qquad
B = b + 2m\,h .
$$
- Section **circulaire** de diamètre $D$, partiellement pleine, avec $\theta$ l’angle central sous-tendu par la surface libre :
$$
A = \frac{D^2}{8}\,(\theta - \sin\theta) ,
\qquad
C = \frac{D\,\theta}{2} ,
\qquad
B = D\sin\frac{\theta}{2} ,
\qquad
\cos\frac{\theta}{2} = 1 - \frac{2h}{D} .
$$

Pour la section trapézoïdale, le périmètre mouillé comprend les deux côtés inclinés, chacun de la longueur $h\sqrt{1+m^2}$, et la largeur inférieure une fois. Pour la section circulaire, trouvez d’abord l’angle $\theta$ de la relation de profondeur ci-dessus et remplacez-le dans les trois premières formules. Pour $D = 1.20\,\mathrm{m}$ et $h = 0.65\,\mathrm{m}$, nous obtenons $\theta = 3.308\,\mathrm{rad}$, donc $A = 0.625\,\mathrm{m^2}$ et $R = 0.315\,\mathrm{m}$.

::schema{nodi="P,-0.598,0.05;Q,0.598,0.05" nomi=0 cerchi="0,0,0.6" acqua="-0.598,0.050 -0.593,-0.091 -0.555,-0.228 -0.486,-0.351 -0.391,-0.455 -0.273,-0.534 -0.140,-0.583 0.000,-0.600 0.140,-0.583 0.273,-0.534 0.391,-0.455 0.486,-0.351 0.555,-0.228 0.593,-0.091 0.598,0.050" linee="-0.598,0.05 0.598,0.05" quote="0 -0.6,0 0.05,0.65 m,-0.9;P,Q,B,-0.85" etichette="0.02,-0.2,θ" frecce="0,0,-0.58,0.1,;0,0,0.58,0.1," riferimento=0 titolo="Section circulaire du diamètre $D = 1.20\,\mathrm{m}$ partiellement pleine : l’angle central $\theta$ sous-tendu par la surface libre définit l’aire d’écoulement"}
:::

## Écoulement uniforme

Dans un chenal droit de coupe et de pente constantes, la profondeur de l’eau devient la même à chaque section si le chenal est assez long pour que les effets d’entrée et de sortie puissent s’éteindre.

:::definizione{#moto-uniforme titolo="Écoulement uniforme dans un canal"}
Un écoulement à surface libre est en **régime uniforme** lorsque l’écoulement est permanent et que la profondeur de l’eau est la même à chaque section. La profondeur correspondante, indiquée par $h_0$, est la *tirant d’eau normal*. Puisque $A$ et donc $v = \dfrac{Q}{A}$ ne changent pas le long du canal, la surface libre, le lit et la ligne d’énergie sont trois droites droites parallèles.

Le débit dans un long chenal régulier tend vers des conditions uniformes. La profondeur $h_0$ est donc une référence dans la conception des canaux. Il est calculé à partir du débit de conception et comparé à la hauteur des berges.

::schema{nodi="M,0,1.6;N,10,1.0" nomi=0 acqua="0,0.6 10,0 10,1.0 0,1.6" solidi="0,0.6 10,0 10,-0.8 0,-0.8" linee="0,1.6 10,1.0" piezometrica="0,1.6 10,1.0" energia="0,2.2 10,1.6" quote="5.5 0.27,5.5 1.27,h_0,0.45;7.5 1.15,7.5 1.75,,0.35" etichette="2.4,2.4,ligne d’énergie;2.1,1.15,surface libre et ligne piézométrique;8.3,1.25,charge cinétique;6.6,-0.5,pente du fond i" riferimento=0 titolo="Écoulement uniforme : le lit, la surface libre et la ligne d’énergie sont parallèles, de sorte que la pente énergétique $J$ égale la pente du lit $i$"}
:::

:::richiamo{titolo="Bilan intégral de quantité de mouvement en régime permanent"}
Pour un volume de commande transportant un débit constant $Q$, avec écoulement à la section $1$ et écoulement à la section $2$,
$$
\rho\,Q\,(\vec{v}_2 - \vec{v}_1) = \vec{\Pi}_1 + \vec{\Pi}_2 + \vec{G} + \vec{R} ,
$$
où $\vec{\Pi}_i = p_i A_i \hat{n}_i$ est la force de pression sur les sections, dirigée vers le volume, $\vec{G}$ est le poids du fluide dans le volume, et $\vec{R}$ est la force que les parois exercent sur le fluide. Voir le chapitre sur l’équation intégrale de la quantité de mouvement.
:::

::::teorema{#cadente-uguale-pendenza titolo="Pente de la ligne d’énergie en régime uniforme"}
Considérer un écoulement uniforme à canal à surface libre dans un canal avec pente de lit $i$ et section transversale constante, aire de débit $A$, périmètre mouillé $C$ et rayon hydraulique $R$. La pente d’énergie est égale à la pente du lit,
$$
J = i ,
$$
et la contrainte de cisaillement de la limite moyenne est
$$
\tau_0 = \gamma\,R\,i .
$$

La première égalité fait de la perte de charge par unité de longueur une quantité géométrique connue dès que la pente du lit est connue. La seconde est liée à la contrainte de cisaillement exercée par l’eau sur la doublure, qui peut être utilisée pour vérifier l’érosion du lit. Pour $R = 0.75\,\mathrm{m}$ et $i = 0.001$, la contrainte est $\tau_0 = 9810 \cdot 0.75 \cdot 0.001\,\mathrm{Pa} = 7.36\,\mathrm{Pa}$.

:::dimostrazione
D’abord, appliquez le bilan énergétique entre deux sections pour obtenir la pente énergétique. Appliquer ensuite le bilan de quantité de mouvement au même tronçon pour obtenir la contrainte de cisaillement à la paroi.

Soient $1$ et $2$ soient deux sections distantes de $L$ le long du canal, avec $2$ en aval. La charge totale de l’écoulement à surface libre est $H = z_f + h + \dfrac{v^2}{2g}$. Dans un écoulement uniforme, $h$ et $v$ ont les mêmes valeurs aux deux sections, de sorte que
$$
H_1 - H_2 = z_{f1} - z_{f2} = i\,L ,
$$
parce que $i$ est la pente du lit. Par définition de la pente énergétique $H_1 - H_2 = J\,L$, donc $J\,L = i\,L$ et donc $J = i$.

Prendre la portée entre les deux sections comme un volume de contrôle et projeter l’équation intégrale de la quantité de mouvement vers la direction aval. Les vitesses des deux sections ont la même norme et la même direction, de sorte que le côté gauche disparaît. Les sections ont des aires égales et des distributions de pression. Ainsi, les forces de pression $\vec{\Pi}_1$ et $\vec{\Pi}_2$ sont égales et opposées et annulent. Le poids de l’eau à la portée est $G = \gamma A L$. Les pentes typiques du chenal sont petites, de sorte que l’angle sinusal du lit peut être approché par sa tangente, $i$. La composante en aval du poids est donc $\gamma A L i$. La force de la limite a la composante $-\tau_0\,C\,L$ parce que la contrainte de cisaillement s’oppose au débit et agit sur l’aire $C L$. L’équation de la quantité de mouvement projetée est alors
$$
0 = \gamma\,A\,L\,i - \tau_0\,C\,L ,
$$
qui donne $\tau_0 = \gamma\,\dfrac{A}{C}\,i = \gamma\,R\,i$.

::schema{nodi="A,2,2.0;B,6,1.4" nomi=0 acqua="0,1.0 8,0.2 8,1.4 0,2.2" solidi="0,1.0 8,0.2 8,-0.5 0,-0.5" linee="0,2.2 8,1.4" tratteggi="2,0.8 2,2.0;6,0.2 6,1.4" forze="4 1.25,0,-0.8,G" reazioni="4 0.72,-1.1,0.11,τ_0 C L;2 1.45,0.9,-0.09,Π_1;6 0.85,-0.9,0.09,Π_2" quote="2 -0.5,6 -0.5,L,0.5" riferimento=0 titolo="Volume de commande de la longueur $L$ en écoulement uniforme : les forces de pression de section s’annulent et la composante aval du cisaillement des limites des bilans de masse"}
:::
::::

:::osservazione{#chezy-strickler titolo="Formules de Chézy et de Gauckler-Strickler"}
La résistance au flux du canal est décrite par des formules de la loi de puissance obtenues à partir de mesures en laboratoire et sur le terrain. La vitesse moyenne de **Formule de Chézy** est
$$
v = \chi\sqrt{R\,J} ,
$$
où $\chi$ est le coefficient Chezy dans $\mathrm{m^{1/2}/s}$. La **Formule de Gauckler-Strickler** donne $\chi = k_s R^{\frac{1}{6}}$ et, pour un écoulement uniforme où $J = i$, donne
$$
v = k_s\,R^{\frac{2}{3}}\,i^{\frac{1}{2}} ,
\qquad
Q = k_s\,A\,R^{\frac{2}{3}}\,i^{\frac{1}{2}} ,
$$
avec $k_s$ dans $\mathrm{m^{1/3}/s}$. Le coefficient $n = \dfrac{1}{k_s}$ est le coefficient Manning. Les valeurs typiques sont $k_s = 80 \div 90$ pour le béton lisse, $70 \div 75$ pour le béton coulé en place, $50 \div 60$ pour la maçonnerie, $30 \div 40$ pour un canal de terre et $20 \div 30$ pour un canal naturel végétalisé.

Les deux formules sont empiriques, de sorte qu’elles ne découlent pas d’une dérivation théorique. Ils s’appliquent dans le régime complètement turbulent, où le facteur de friction est indépendant du nombre de Reynolds. Cette condition est généralement satisfaite dans les canaux parce que les rayons hydrauliques sont grands et les vitesses sont de l’ordre d’un mètre par seconde. Voir le chapitre sur les frottements et les pertes singulières de charge pour la relation entre $k_s$ et la rugosité limite.
:::

:::esempio{titolo="Débit en régime uniforme"}
Un canal rectangulaire de largeur $b = 4\,\mathrm{m}$, pente $i = 0.001$ et $k_s = 60\,\mathrm{m^{1/3}/s}$ transporte de l’eau à une profondeur de $h_0 = 1.20\,\mathrm{m}$. Ses propriétés géométriques sont
$$
A = 4 \cdot 1.20 = 4.80\,\mathrm{m^2} ,
\qquad
C = 4 + 2 \cdot 1.20 = 6.40\,\mathrm{m} ,
\qquad
R = \frac{4.80}{6.40} = 0.750\,\mathrm{m} ,
$$
donc
$$
v = 60 \cdot 0.750^{\frac{2}{3}} \cdot 0.001^{\frac{1}{2}} = 60 \cdot 0.825 \cdot 0.0316 = 1.57\,\mathrm{m/s} ,
\qquad
Q = 4.80 \cdot 1.57 = 7.52\,\mathrm{m^3/s} .
$$
La vitesse est de l’ordre d’un mètre par seconde, comme prévu pour un canal artificiel de cette pente.
:::

## Courbe de tarage et tirant d’eau normal

L’équation Gauckler-Strickler donne un débit pour une profondeur connue. Le problème inverse rencontré dans la conception des canaux est de trouver la profondeur de débit.

:::definizione{#scala-delle-portate titolo="Courbe de tarage"}
Pour une section donnée, une pente $i$ et un coefficient $k_s$, la fonction
$$
Q(h) = k_s\,A(h)\,R(h)^{\frac{2}{3}}\,i^{\frac{1}{2}}
$$
définit la **courbe de tarage** du canal. Il augmente strictement là où l’aire d’écoulement et le rayon hydraulique augmentent avec $h$. Chaque débit de cette gamme correspond donc à une seule profondeur normale.

Pour un canal donné, la courbe de notation doit être tracée une seule fois. Il peut alors être lu pour trouver $h_0$ de $Q$ ou vice versa. Dans une section fermée, comme un conduit circulaire, la relation croissante ne tient qu’à la hauteur de remplissage à laquelle le périmètre mouillé croît suffisamment rapidement par rapport à l’aire de débit qui cesse d’augmenter.

::grafico{f="60*4*x*(4*x/(4+2*x))^(2/3)*0.0316228" xmin=0 xmax=2 ymin=0 ymax=16 nomi="h,Q" punti="1.2,7.52,pieno" segmenti="1.2,0,1.2,7.52;0,7.52,1.2,7.52" legenda="Q(h) = k_s\,A(h)\,R(h)^{\frac{2}{3}}\,i^{\frac{1}{2}}" titolo="Courbe de notation d’un canal rectangulaire avec $b = 4\,\mathrm{m}$, $i = 0.001$ et $k_s = 60\,\mathrm{m^{1/3}/s}$ : le débit $Q = 7.52\,\mathrm{m^3/s}$ correspond à $h_0 = 1.20\,\mathrm{m}$"}
:::

:::osservazione{#altezza-di-moto-uniforme titolo="Calcul du tirant d’eau normal"}
L’équation $Q(h_0) = Q$ n’a pas de solution de forme fermée générale car $h_0$ apparaît à la fois dans l’aire d’écoulement et dans le rayon hydraulique avec différents exposants. Choisir des valeurs d’essai de $h$, calculer $Q(h)$, et réduire l’intervalle contenant la solution jusqu’à ce que le débit calculé diffère du débit spécifiée par moins que la tolérance choisie.

Pour un canal rectangulaire, la formule peut être réaménagée pour donner une itération qui converge en quelques étapes. Nous obtenons de $Q = k_s\,b\,h\left(\dfrac{b\,h}{b + 2h}\right)^{\frac{2}{3}} i^{\frac{1}{2}}$
$$
h = \left(\frac{Q}{k_s\,b\,i^{\frac{1}{2}}}\right)^{\frac{3}{5}}\left(\frac{b + 2h}{b}\right)^{\frac{2}{5}} ,
$$
avec l’estimation précédente remplacée à droite. Une estimation initiale découle de l’approximation très large du canal $R \simeq h$, qui donne $h \simeq \left(\dfrac{Q}{k_s\,b\,i^{\frac{1}{2}}}\right)^{\frac{3}{5}}$.
:::

:::esempio{titolo="Calcul du tirant d’eau normal par itérations"}
Un canal rectangulaire de largeur $b = 4\,\mathrm{m}$, avec $i = 0.0005$ et $k_s = 75\,\mathrm{m^{1/3}/s}$, doit porter $Q = 6\,\mathrm{m^3/s}$. Nous obtenons
$$
\frac{Q}{k_s\,b\,i^{\frac{1}{2}}} = \frac{6}{75 \cdot 4 \cdot 0.02236} = 0.894 ,
$$
Donc la première estimation est $h = 0.894^{\frac{3}{5}} = 0.935\,\mathrm{m}$. Les estimations successives sont $1.090\,\mathrm{m}$, $1.113\,\mathrm{m}$, $1.116\,\mathrm{m}$ et $1.117\,\mathrm{m}$. Une tolérance d’un millimètre est satisfaite à cette étape. La substitution directe donne
$$
A = 4.47\,\mathrm{m^2} ,
\qquad
R = 0.717\,\mathrm{m} ,
\qquad
Q = 75 \cdot 4.47 \cdot 0.717^{\frac{2}{3}} \cdot 0.02236 = 6.00\,\mathrm{m^3/s} ,
$$
donc $h_0 = 1.12\,\mathrm{m}$ et la vitesse moyenne est $v = 1.34\,\mathrm{m/s}$.
:::

## Section de canal hydrauliquement optimale

Parmi les sections d’une forme et d’une aire données, l’une porte plus de débits que les autres. Comme les coûts d’excavation dépendent principalement du volume enlevé et donc de la surface transversale, cette forme est aussi la plus économique en termes d’excavation.

:::richiamo{titolo="Minima d’une fonction dérivable"}
Soit $f$ deux fois différentiable sur un intervalle ouvert, et soit $x_0$ un point intérieur avec $f'(x_0) = 0$ et $f''(x_0) > 0$. $x_0$ est alors un minimum local de $f$. Si en plus $f'$ est négatif à gauche de $x_0$ et positif à droite, le minimum est absolu sur l’intervalle. Voir le chapitre sur les maxima et les minima dans l’analyse mathématique 1.
:::

::::teorema{#massima-efficienza titolo="Section rectangulaire optimale"}
Parmi les sections rectangulaires avec la surface de débit spécifiée $A$, la pente $i$ et le coefficient $k_s$, l’écoulement uniforme est le plus élevé lorsque
$$
b = 2h ,
\qquad
R = \frac{h}{2} .
$$

La condition $b = 2h$ est la règle de conception pour les canaux rectangulaires doublés. À un débit donné, le réglage de la largeur du fond égale au double de la profondeur de conception minimise l’aire excavée. Pour $Q = 5\,\mathrm{m^3/s}$, $i = 0.001$ et $k_s = 70\,\mathrm{m^{1/3}/s}$, la section la plus efficace a $h = 1.24\,\mathrm{m}$ et $b = 2.49\,\mathrm{m}$.

:::dimostrazione
À l’aire fixe, le débit dépend uniquement du périmètre mouillé. Maximiser le débit équivaut donc à minimiser le périmètre mouillé.

À partir de l’équation Gauckler-Strickler, en utilisant $R = \dfrac{A}{C}$,
$$
Q = k_s\,A\left(\frac{A}{C}\right)^{\frac{2}{3}} i^{\frac{1}{2}} = k_s\,A^{\frac{5}{3}}\,C^{-2/3}\,i^{\frac{1}{2}} .
$$
Puisque $A$, $k_s$ et $i$ sont spécifiés, $Q$ diminue avec $C$. Ainsi, $Q$ est le plus grand lorsque $C$ est le plus petit.

Pour une section rectangulaire $A = b h$, donc $b = \dfrac{A}{h}$ et
$$
C(h) = b + 2h = \frac{A}{h} + 2h ,
\qquad h > 0 .
$$
La dérivée est $C'(h) = -\dfrac{A}{h^2} + 2$, qui disparaît pour $h = \sqrt{\dfrac{A}{2}}$. Il est négatif pour $h$ en dessous de cette valeur et positif pour $h$ au-dessus. Le seconde dérivée est $C''(h) = \dfrac{2A}{h^3} > 0$, donc ce point est un minimum absolu. Avec $A = 2h^2$, nous obtenons $b = \dfrac{A}{h} = 2h$ et
$$
R = \frac{A}{C} = \frac{2h^2}{4h} = \frac{h}{2} .
$$
:::
::::

:::osservazione{#sezione-trapezia-ottima titolo="Section trapézoïdale optimale"}
La même procédure pour une section trapézoïdale avec la pente latérale spécifiée $m$ donne
$$
b = 2h\left(\sqrt{1 + m^2} - m\right) ,
\qquad
R = \frac{h}{2} ,
$$
et le rayon hydraulique est égal à la moitié de la profondeur de l’eau, comme dans le cas rectangulaire. Si la pente latérale peut aussi varier, le périmètre mouillé est réduit au minimum à $m = \dfrac{1}{\sqrt{3}}$, ce qui correspond à des berges inclinées à $60^\circ$ à l’horizontale. La section est alors un hexagone à moitié régulier et a $b = 1.155\,h$. Dans un canal de terre, la pente latérale dépend de l’angle de frottement du sol, de sorte que la formule doit utiliser la valeur de $m$ nécessaire pour la stabilité de la banque.
:::

:::attenzione
La section hydraulique la plus efficace minimise l’aire d’écoulement requise, mais d’autres coûts contribuent également au projet. Un canal rectangulaire de largeur $2.49\,\mathrm{m}$ et de profondeur $1.24\,\mathrm{m}$ a une surface $3.10\,\mathrm{m^2}$ et un périmètre $4.98\,\mathrm{m}$. Une section de large $4.00\,\mathrm{m}$ transportant le même débit nécessite une excavation plus large, mais a des berges inférieures et peut utiliser des murs plus minces. Le choix final pèse les coûts d’excavation sur les coûts de revêtement et l’espace disponible.
:::

## Énergie spécifique

Lors de transitions comme une marche de lit ou une contraction, il est pratique de mesurer la charge totale par rapport au lit du canal plutôt qu’un repère horizontal.

:::definizione{#energia-specifica titolo="Énergie spécifique"}
L’**énergie spécifique** de l’écoulement à surface libre est la charge totale mesurée par rapport au lit du canal :
$$
E = h + \frac{v^2}{2g} = h + \frac{Q^2}{2\,g\,A(h)^2} .
$$

L’énergie spécifique diffère de la charge totale par l’élévation du lit, donc $H = z_f + E$. À débit fixe, $E$ dépend uniquement de la profondeur de l’eau. La relation entre deux sections voisines peut donc être lue à partir d’une courbe bidimensionnelle. Pour $Q = 10\,\mathrm{m^3/s}$ dans un canal rectangulaire de largeur $5\,\mathrm{m}$ avec $h = 1.50\,\mathrm{m}$, nous obtenons $v = 1.33\,\mathrm{m/s}$ et $E = 1.50 + 0.091 = 1.59\,\mathrm{m}$.
:::

:::definizione{#numero-di-froude titolo="Nombre de Froude"}
Le **Nombre de Froude** d’un écoulement à surface libre est la quantité sans dimension
$$
Fr = \frac{v}{\sqrt{g\,h_m}} ,
\qquad
h_m = \frac{A}{B} .
$$
La substitution de $v = \dfrac{Q}{A}$ et $h_m = \dfrac{A}{B}$ donne l’expression équivalente
$$
Fr^2 = \frac{Q^2\,B}{g\,A^3} ,
$$
qui est pratique pour les sections non rectangulaires. Le nombre de Froude compare la vitesse de débit à la vitesse de petites perturbations de surface libre. Qu’il soit situé au-dessus ou au-dessous de $1$ détermine quelle extrémité du canal contrôle le débit.
:::

:::attenzione
Le nombre de Froude utilise la profondeur hydraulique $h_m = \dfrac{A}{B}$. Dans une section non rectangulaire qui s’élargit vers le haut, cette profondeur est plus petite que la profondeur de l’eau. Dans un canal trapézoïdal avec $b = 1.00\,\mathrm{m}$, pente latérale $m = 2$, $h = 1.00\,\mathrm{m}$ et $Q = 8.40\,\mathrm{m^3/s}$, nous obtenons $A = 3.00\,\mathrm{m^2}$, $B = 5.00\,\mathrm{m}$, $h_m = 0.600\,\mathrm{m}$ et $v = 2.80\,\mathrm{m/s}$, donc
$$
Fr = \frac{2.80}{\sqrt{9.81 \cdot 0.600}} = 1.15 ,
$$
et le flux est supercritique. L’utilisation de la profondeur de l’eau à la place de la profondeur hydraulique donnerait $0.894$ et classifierait incorrectement le débit.
:::

::::teorema{#stato-critico titolo="Énergie spécifique minimale et régime critique"}
Que le débit $Q$ soit spécifiée dans un canal de section transversale arbitraire, avec $A(h)$ différentiable et croissant et $\dfrac{dA}{dh} = B(h)$. Alors
$$
\frac{dE}{dh} = 1 - \frac{Q^2 B}{g\,A^3} = 1 - Fr^2 ,
$$
et la fonction $E(h)$ a un minimum à la profondeur $h_c$ pour laquelle $Fr = 1$. La profondeur $h_c$ est la **tirant d’eau critique**, et l’état correspondant est *régime critique*.

Le minimum de la courbe d’énergie spécifique et la condition $Fr = 1$ décrivent le même état. On peut donc trouver une profondeur critique à partir de $Q^2 B = g A^3$ sans différencier la courbe. Cela détermine si une transition est possible. Lorsque l’énergie spécifique disponible tombe sous $E(h_c)$, la section ne peut pas passer le débit spécifiée.

:::dimostrazione
Différentifier l’énergie spécifique par rapport à la profondeur, maintenir la constante de débit :
$$
\frac{dE}{dh} = \frac{d}{dh}\left(h + \frac{Q^2}{2\,g\,A^2}\right) = 1 - \frac{Q^2}{g\,A^3}\,\frac{dA}{dh} .
$$
Une augmentation de la profondeur $dh$ ajoute une bande de largeur $B$ et de hauteur $dh$ à l’aire d’écoulement, donc $\dfrac{dA}{dh} = B$ et
$$
\frac{dE}{dh} = 1 - \frac{Q^2 B}{g\,A^3} = 1 - Fr^2 ,
$$
par l’expression précédente pour le numéro Froude. La dérivée disparaît si et seulement si $Fr = 1$.

Pour voir que ce point est un minimum, considérez le rapport $\dfrac{A^3}{B}$. Elle augmente parce que $A$ augmente et, pour les sections de canaux considérées ici, elle augmente plus vite que $B^{\frac{1}{3}}$. Par conséquent, $Fr^2 = \dfrac{Q^2 B}{g A^3}$ diminue et $\dfrac{dE}{dh} = 1 - Fr^2$ augmente. La dérivée est négatif pour $h < h_c$ et positif pour $h > h_c$, donc $h_c$ est un minimum absolu. De plus, $E \to +\infty$ à la fois comme $h \to 0^+$, parce que $A \to 0$ et le terme cinétique divergent, et comme $h \to +\infty$, parce que le terme profondeur divergent. Le minimum est donc intérieur.
:::
::::

::::teorema{#altezza-critica-rettangolare titolo="Tirant d’eau critique dans une section rectangulaire"}
Considérer un canal rectangulaire de largeur $b$ transportant le débit $Q$, et soit $q = \dfrac{Q}{b}$ être le débit par unité de largeur. Alors
$$
h_c = \sqrt[3]{\frac{Q^2}{g\,b^2}} = \sqrt[3]{\frac{q^2}{g}} ,
\qquad
E_{\min} = \frac{3}{2}\,h_c .
$$

Ces deux formules résolvent la plupart des problèmes d’examen sur les canaux rectangulaires. La première donne une profondeur critique de débit par unité de largeur seule. La seconde donne l’énergie spécifique minimale nécessaire pour passer ce débit. Pour $b = 3\,\mathrm{m}$ et $Q = 6\,\mathrm{m^3/s}$, nous obtenons $q = 2\,\mathrm{m^2/s}$, donc $h_c = 0.742\,\mathrm{m}$ et $E_{\min} = 1.11\,\mathrm{m}$.

:::dimostrazione
Pour une section rectangulaire $A = b h$ et $B = b$, la condition $Q^2 B = g A^3$ devient
$$
Q^2 b = g\,b^3 h_c^3 ,
$$
à partir de laquelle $h_c^3 = \dfrac{Q^2}{g\,b^2}$, donnant la première formule. Le numérateur et le dénominateur de la division par $b^2$ donnent $h_c^3 = \dfrac{q^2}{g}$, ou $q^2 = g\,h_c^3$.

L’énergie spécifique à l’écoulement critique est
$$
E_{\min} = h_c + \frac{q^2}{2\,g\,h_c^2} = h_c + \frac{g\,h_c^3}{2\,g\,h_c^2} = h_c + \frac{h_c}{2} = \frac{3}{2}\,h_c ,
$$
utilisant $q^2 = g h_c^3$. Ainsi, à l’écoulement critique, la charge cinétique est égale à la moitié de la profondeur de l’eau.
:::
::::

## Écoulements fluvial et torrentiel

Le signe de $\dfrac{dE}{dh}$ divise les profondeurs d’eau en deux plages qui se comportent différemment par des transitions.

:::definizione{#correnti-lente-e-veloci titolo="Écoulements fluvial et torrentiel"}
On distingue les régimes d’écoulement à surface libre suivants

- **fluvial** (lent) si $Fr < 1$, ou de manière équivalente si $h > h_c$
- **torrentiel** (rapide) si $Fr > 1$, ou de manière équivalente si $h < h_c$
- critique si $Fr = 1$, équivalent $h = h_c$.

L’équivalence de ces conditions découle de la dépendance monotonique de $Fr$ sur la profondeur établie dans la preuve du minimum spécifique d’énergie. Dans l’écoulement fluvial, une augmentation de l’énergie spécifique élève la surface de l’eau parce que $\dfrac{dE}{dh} > 0$. Dans l’écoulement torrentiel, il abaisse la surface. Cette différence de signe explique pourquoi un pas vers le haut du lit abaisse la surface de l’eau dans un écoulement subcritique et l’élève dans un écoulement torrentiel.
:::

:::osservazione{#altezze-alternate titolo="Hauteurs alternées"}
Pour un débit donné et n’importe quel $E > E_{\min}$, l’équation $E(h) = E$ a exactement deux solutions. On se trouve en dessous de $h_c$ et correspond à un écoulement torrentiel. L’autre se trouve au-dessus de $h_c$ et correspond à un écoulement fluvial. Ils sont appelés **hauteurs alternées** et représentent les deux façons dont la même débit peut transporter la même énergie spécifique.

Les deux solutions découlent de la forme de la courbe. La fonction $E$ est décroissante stricte sur $(0, h_c)$, strictement croissante sur $(h_c, +\infty)$, et tend vers $+\infty$ aux deux extrêmes. Pour une section rectangulaire, les deux profondeurs sont trouvées en résolvant
$$
h^3 - E\,h^2 + \frac{q^2}{2g} = 0 ,
$$
qui suit en multipliant $E = h + \dfrac{q^2}{2 g h^2}$ par $h^2$. L’équation a trois racines réelles ; la racine négative est rejetée.

::grafico{curve="t+0.203874/t^2,t,0.25,2.3;t,t,0,2.3" xmin=0 xmax=2.6 ymin=0 ymax=2.3 nomi="E,h" punti="1.1123,0.7415,pieno;1.6,1.5107,pieno;1.6,0.4147,pieno" segmenti="1.6,0.4147,1.6,1.5107;0,0.7415,1.1123,0.7415" etichette="1.72,1.52,régime fluvial;1.72,0.42,régime torrentiel;0.1,0.86,tirant d’eau critique" legenda="E(h) = h + \dfrac{q^2}{2\,g\,h^2};E = h" titolo="Courbe spécifique d’énergie pour $q = 2\,\mathrm{m^2/s}$ : l’énergie $E = 1.60\,\mathrm{m}$ correspond à des profondeurs alternées $1.51\,\mathrm{m}$ et $0.415\,\mathrm{m}$, et le $E_{\min} = 1.11\,\mathrm{m}$ minimum se produit à $h_c = 0.742\,\mathrm{m}$"}
:::

:::esempio{titolo="Hauteur alternée dans un canal rectangulaire"}
Un canal rectangulaire de largeur $b = 4\,\mathrm{m}$ porte $Q = 10\,\mathrm{m^3/s}$ à $h = 2.00\,\mathrm{m}$. Nous obtenons $q = 2.50\,\mathrm{m^2/s}$, $v = 1.25\,\mathrm{m/s}$, et
$$
Fr = \frac{1.25}{\sqrt{9.81 \cdot 2.00}} = 0.282 ,
$$
donc le débit est **fluvial**. L’énergie spécifique est $E = 2.00 + 0.0797 = 2.08\,\mathrm{m}$ et la deuxième racine positive de $h^3 - 2.08\,h^2 + 0.319 = 0$ est $h' = 0.441\,\mathrm{m}$. A cette profondeur, la vitesse serait $v' = 5.67\,\mathrm{m/s}$ et le Froude numéro $2.73$. La hauteur alternée correspond donc à l’écoulement torrentiel, comme prévu, car elle est inférieure à $h_c = 0.860\,\mathrm{m}$.
:::

:::osservazione{#portata-a-energia-costante titolo="Débit à énergie spécifique fixée"}
Si l’on fixe l’énergie spécifique plutôt que le débit, sa définition donne
$$
Q(h) = A(h)\sqrt{2g\,(E - h)} ,
\qquad 0 < h < E .
$$
Le débit disparaît à $h = 0$, où l’aire d’écoulement est nulle, et à $h = E$, où la charge cinétique est nulle. Il atteint un maximum entre les deux limites. Pour une section rectangulaire $Q = b\,h\sqrt{2g(E-h)}$, et le maximum se trouve à $h = \dfrac{2}{3}E$, la profondeur critique pour ce débit. L’écoulement critique est donc le seul état où le débit ne peut pas être augmenté sans augmenter l’énergie spécifique spécifiée.
:::

## Pente critique et classification des canaux

La profondeur normale dépend de la pente du lit et de la rugosité. La profondeur critique dépend uniquement du débit et de la géométrie transversale. Comparer les deux classe le canal.

:::definizione{#pendenza-critica titolo="Pente critique"}
La **pente critique** $i_c$ est la pente du lit à laquelle la profondeur normale est égale à la profondeur critique. Il s’ensuit de l’équation Gauckler-Strickler appliquée à l’écoulement critique :
$$
i_c = \frac{Q^2}{k_s^2\,A_c^2\,R_c^{\frac{4}{3}}} = \frac{v_c^2}{k_s^2\,R_c^{\frac{4}{3}}} ,
$$
où $A_c$, $R_c$ et $v_c$ sont l’aire d’écoulement, le rayon hydraulique et la vitesse moyenne calculée à la profondeur critique.

La pente critique dépend du débit, car $h_c$ dépend du débit. Le même chenal peut donc avoir une pente légère pour un débit et une pente raide pour une autre. Pour un canal rectangulaire de largeur $3\,\mathrm{m}$, avec $Q = 6\,\mathrm{m^3/s}$ et $k_s = 70\,\mathrm{m^{1/3}/s}$, nous obtenons $h_c = 0.742\,\mathrm{m}$, $R_c = 0.496\,\mathrm{m}$, $v_c = 2.70\,\mathrm{m/s}$ et $i_c = 0.00378$.
:::

:::osservazione{#alvei-debole-forte titolo="Canaux à faible pente et à forte pente"}
La comparaison de la pente du lit avec la pente critique équivaut à la comparaison de la profondeur normale et critique :
$$
\begin{cases}
i < i_c & \Longrightarrow \quad h_0 > h_c \\[4pt]
i = i_c & \Longrightarrow \quad h_0 = h_c \\[4pt]
i > i_c & \Longrightarrow \quad h_0 < h_c
\end{cases}
$$
Dans le premier cas, le canal a un **faible pente**, et un écoulement uniforme est sous-critique. Dans le troisième cas, le canal a un **forte pente**, et un écoulement uniforme est supercritique. Ceci s’explique par l’augmentation de $Q(h)$. Lorsque la pente devient inférieure à $i_c$, le débit imposé exige une section mouillée plus grande et donc un tirant d’eau supérieur à $h_c$.

La distinction détermine comment les profils d’écoulement permanent sont construits et où se produisent les sections de contrôle. Voir le chapitre sur les profils d’écoulement permanent et les ressauts hydrauliques.
:::

:::esempio{titolo="Classification d’un canal"}
Un canal rectangulaire de largeur $b = 2.50\,\mathrm{m}$, avec $k_s = 60\,\mathrm{m^{1/3}/s}$ et la pente du lit $i = 0.010$, porte $Q = 5\,\mathrm{m^3/s}$. La profondeur critique est $h_c = 0.742\,\mathrm{m}$, donnant $A_c = 1.85\,\mathrm{m^2}$, $R_c = 0.465\,\mathrm{m}$, $v_c = 2.70\,\mathrm{m/s}$, et
$$
i_c = \frac{2.70^2}{60^2 \cdot 0.465^{\frac{4}{3}}} = 0.00560 .
$$
Comme $i = 0.010 > i_c$, le canal a un **forte pente**. Le calcul de la profondeur normale confirme ce résultat : $h_0 = 0.606\,\mathrm{m} < h_c$ et $Fr = 1.35$, donc un écoulement uniforme est supercritique.
:::

## Célérité des petites perturbations de surface

Le nombre de Froude a été introduit comme rapport de la vitesse d’écoulement à une vitesse caractéristique. Cette vitesse peut maintenant être calculée.

::::teorema{#celerita-delle-perturbazioni titolo="Célérité des petites perturbations de surface"}
Dans un canal rectangulaire contenant de l’eau immobile de profondeur $h$, une perturbation de surface libre avec une petite amplitude $\delta h$ par rapport à $h$ se déplace avec la célérité
$$
c = \sqrt{g\,h} .
$$
Pour une section générale, la même formule utilise la profondeur hydraulique, donnant $c = \sqrt{g\,h_m}$.

Comme $Fr = \dfrac{v}{c}$, cette relation explique la signification physique du nombre de Froude et distingue les deux régimes. Dans le flux subcritique, une perturbation se déplace en amont à la vitesse $c - v > 0$. Dans l’écoulement torrentiel, il est transporté en aval. Pour $h = 1.20\,\mathrm{m}$, la célérité est $c = 3.43\,\mathrm{m/s}$.

:::dimostrazione
Observez le débit dans un référentiel en mouvement avec la perturbation. Dans ce référentiel, l’écoulement est permanent, donc la continuité et l’équation intégrale de la quantité de mouvement s’appliquent.

Utiliser un référentiel fixé sur le front de la onde. L’eau non perturbée approche à la vitesse $c$ et à la profondeur $h$. Il traverse l’avant et part à la profondeur $h + \delta h$ et à la vitesse $c - \delta v$, où $\delta v$ est la vitesse transmise à l’eau dans le référentiel stationnaire. Soit $b$ la largeur du canal. La continuité donne
$$
c\,h = (c - \delta v)(h + \delta h) = c\,h + c\,\delta h - \delta v\,h - \delta v\,\delta h .
$$
Ne pas avoir le produit de deuxième commande $\delta v\,\delta h$ donne $c\,\delta h = h\,\delta v$, donc
$$
\delta v = \frac{c\,\delta h}{h} .
$$
Appliquer l’équation intégrale de la quantité de mouvement à un volume de commande qui enferme le front d’onde et le projeter dans la direction du flux. Les forces de pression hydrostatique sur les deux sections sont $\gamma\,\dfrac{b\,h^2}{2}$ et $\gamma\,\dfrac{b\,(h + \delta h)^2}{2}$, dirigées vers le volume. La composante du poids et la résistance aux limites sont négligeables sur cette courte distance. Le solde est
$$
\rho\,b\,c\,h\,\big[(c - \delta v) - c\big] = \gamma\,\frac{b\,h^2}{2} - \gamma\,\frac{b\,(h + \delta h)^2}{2} .
$$
L’élargissement du carré et la négligence $\delta h^2$ donne $(h+\delta h)^2 - h^2 \simeq 2 h\,\delta h$, donc
$$
-\rho\,c\,h\,\delta v = -\gamma\,h\,\delta h ,
$$
c’est-à-dire $\rho\,c\,\delta v = \gamma\,\delta h$ et donc $\delta v = \dfrac{g\,\delta h}{c}$, puisque $\gamma = \rho g$. L’équation des deux expressions pour $\delta v$ donne
$$
\frac{c\,\delta h}{h} = \frac{g\,\delta h}{c} ,
$$
Dont $c^2 = g\,h$ et donc $c = \sqrt{g\,h}$.
:::
::::

:::osservazione{#significato-di-froude titolo="Interprétation du nombre de Froude"}
Si l’eau se déplace avec la vitesse moyenne $v$, les deux ondes générées à un point ont des vitesses de propagation $c - v$ pour l’onde en amont et $c + v$ pour l’onde en aval. Le signe du premier dépend du nombre de Froude :

- Dans le flux **fluvial** $v < c$, donc $Fr < 1$ et la perturbation se déplace en amont. Un changement imposé en aval, comme le déplacement d’une vanne d’écluse, peut donc affecter le débit en amont.
- Dans le débit **torrentiel** $v > c$, donc $Fr > 1$ et les deux perturbations se déplacent en aval. Les conditions en amont contrôlent donc le débit.

Pour un débit de profondeur $1.30\,\mathrm{m}$, de profondeur hydraulique $0.969\,\mathrm{m}$ et de vitesse $1.82\,\mathrm{m/s}$, nous obtenons $c = 3.08\,\mathrm{m/s}$ et $Fr = 0.591$. Une perturbation se déplace en amont à la vitesse $1.26\,\mathrm{m/s}$ et en aval à la vitesse $4.90\,\mathrm{m/s}$.

::schema{nodi="P,5,1.2" nomi=0 acqua="0,0 10,0 10,1.2 0,1.2" solidi="0,-0.7 10,-0.7 10,0 0,0" pelo="0,10,1.2,p_a = 0" frecce="4.2,0.6,5.8,0.6,v;4.4,1.65,2.9,1.65,c − v;5.6,1.65,7.1,1.65,c + v" etichette="5.0,2.2,perturbation" riferimento=0 titolo="Les deux perturbations provenant d’un point de déplacement avec des vitesses $c - v$ en direction amont et $c + v$ en aval"}
:::
