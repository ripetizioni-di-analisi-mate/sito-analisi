---
titolo: "Lumière, réflexion et miroirs"
sommario: "Utiliser la propagation rectiligne de la lumière pour expliquer les ombres et le fonctionnement d’une chambre noire. Appliquer la loi de la réflexion à la formation des images."
---

## Rayons lumineux

:::definizione{#raggi titolo="Le modèle de l’optique géométrique"}
Un **rayon lumineux** est une ligne munie d’une flèche qui indique la direction et le sens de propagation de la lumière. La direction est celle de la droite le long de laquelle la lumière se propage. Le sens indique de quel côté la lumière se propage le long de cette droite. La pointe de la flèche le matérialise. Un **faisceau** est un ensemble de rayons.

Le **milieu** est l’espace dans lequel la lumière se propage. Il peut s’agir d’un matériau, comme l’air, l’eau ou le verre, ou du vide. Un milieu est **uniforme** lorsque ses propriétés sont les mêmes en tout point, comme l’air d’une pièce. Dans un milieu uniforme, les rayons lumineux se représentent par des segments de droite. On appelle **optique géométrique** l’étude de la lumière à l’aide de ces rayons.

La lumière est aussi une onde. La **longueur d’onde** est la distance entre deux crêtes successives de l’onde. Pour la lumière visible, elle est comprise entre $4\cdot10^{-7}\,\mathrm m$ et $7\cdot10^{-7}\,\mathrm m$ environ. Le modèle des rayons rectilignes s’applique loin des obstacles dont les dimensions sont comparables à la longueur d’onde. Un très petit obstacle ou une **fente**, c’est-à-dire une ouverture étroite, peut élargir le faisceau et dévier une partie de la lumière sur les côtés. Cet effet, appelé **diffraction**, nécessite un modèle ondulatoire qui décrit la lumière comme une onde.
:::

:::esempio{#tempo-luce titolo="Distance, durée et trajet de retour"}
Dans un vide, la lumière circule à vitesse constante. Cette vitesse est écrite avec la lettre $c$ et est environ $c=3.0\cdot10^8\,\mathrm{m/s}$. Un **pouls** est un éclair de lumière très court. Si une impulsion ne voyage que $d=900\,\mathrm m$, le temps est la distance divisée par la vitesse.
$$
t=\frac{d}{c}=\frac{900\,\mathrm m}{3.0\cdot10^8\,\mathrm{m/s}}=3.0\cdot10^{-6}\,\mathrm s=3.0\,\mathrm{\mu s}.
$$
Le symbole $\mathrm{\mu s}$ est lu «microseconde». La lettre grecque $\mu$, «mu», représente un millionième, donc $1\,\mathrm{\mu s}=10^{-6}\,\mathrm s$.

Dans une **méthode d’écho**, l’impulsion quitte la source, frappe une cible et retourne à un **détecteur**, qui est un appareil à côté de la source qui enregistre l’arrivée de la lumière. L’impulsion voyage $900\,\mathrm m$ et un autre $900\,\mathrm m$. Sa **Longueur du chemin**, qui est la longueur totale de son itinéraire, est donc $1800\,\mathrm m$. L’horloge enregistrerait deux fois l’heure à sens unique, c’est-à-dire $6.0\,\mathrm{\mu s}$. Pour obtenir la distance cible, le chemin total mesuré est divisé par deux, ce qui donne $\dfrac{1800\,\mathrm m}{2}=900\,\mathrm m$.

Le graphique montre la position $x$ de l’impulsion, c’est-à-dire sa distance par rapport à la source, par rapport au temps $t$. La position augmente jusqu’à la cible et retourne à zéro après $6\,\mathrm{\mu s}$. Le **déplacement** est la différence entre les positions finales et initiales, donc à la fin il est zéro, tandis que la longueur du chemin est $1800\,\mathrm m$.

::grafico{linee="0,0 3,900 6,0" punti="3,900,pieno" xmin=0 xmax=6.7 ymin=0 ymax=1050 nomi="t (μs),x (m)" titolo="La position retourne à zéro après 6 μs. La distance totale parcourue est de 1800 m."}
:::

:::osservazione{titolo="Distinguer le temps de parcours du retard du détecteur"}
Un détecteur à côté de la source enregistre l’écho après $8.4\,\mathrm{\mu s}$. Son circuit prend $0.4\,\mathrm{\mu s}$ pour signaler l’arrivée, c’est-à-dire qu’il ajoute un **retard** de $0.4\,\mathrm{\mu s}$ au temps entre l’émission et le retour. Le temps de vol de la lumière est obtenu en soustrayant le retard.
$$
t_{\mathrm{vol}}=8.4\,\mathrm{\mu s}-0.4\,\mathrm{\mu s}=8.0\,\mathrm{\mu s}.
$$
A la même vitesse que dans l’exemple précédent, le chemin dans un vide est
$$
s=c\,t_{\mathrm{vol}}=3.0\cdot10^8\,\mathrm{m/s}\cdot8.0\cdot10^{-6}\,\mathrm s=2400\,\mathrm m.
$$
Le chemin comprend les trajets aller et retour, de sorte qu’une cible fixe sur la droite extérieure est $\dfrac{2400\,\mathrm m}{2}=1200\,\mathrm m$ loin. La longueur du chemin est réduite de moitié après que le retard ait été soustrait de la lecture du temps.

Si deux échos sont enregistrés avec le même délai fixe, le retard apparaît dans les deux lectures, donc il annule dans leur différence. Par exemple, les lectures séparées par $2.0\,\mathrm{\mu s}$ correspondent à une différence entre les longueurs complètes du chemin de
$$
\Delta s=3.0\cdot10^8\,\mathrm{m/s}\cdot2.0\cdot10^{-6}\,\mathrm s=600\,\mathrm m.
$$
La lettre grecque $\Delta$ ( delta du capital) indique une différence. Chaque chemin est deux fois plus éloigné que sa cible, de sorte que les cibles diffèrent en distance par $300\,\mathrm m$.

Sur le graphique de position, la **pente** est le changement de position divisé par le temps pris. Sur le chemin de sortie la position augmente et la pente est positive. Au retour à la source, la position diminue et la pente change de signe, tandis que la vitesse de la lumière garde la même norme, c’est-à-dire la même valeur sans signe.

Si le temps de déplacement aller simple est tracé en fonction de la distance, chaque mètre de chemin prend un temps $\dfrac{1\,\mathrm m}{c}$. La pente est donc $\dfrac{1}{c}$, la **réciproque** de $c$, c’est-à-dire le nombre $1$ divisé par $c$. Les deux graphiques répondent à des questions différentes. La pente de position par rapport au temps donne la vitesse le long de l’axe. La pente du temps contre la longueur du sentier donne le temps que chaque mètre supplémentaire de chemin prend.
:::

## Ombres et chambre noire à sténopé

:::teorema{#ombre titolo="Triangles semblables formés par les rayons lumineux"}
Une **source ponctuelle** est une source lumineuse si petite, comparée aux distances en cause, qu’elle peut être traitée comme un point. Un **ombre** est la région que la lumière de la source n’atteint pas parce qu’un obstacle la bloque. Avec une source ponctuelle, les bords géométriques de l’ombre viennent des rayons qui touchent le bord de l’obstacle. Une **source étendue**, comme le Soleil, a une taille qui ne peut être négligée. Avec elle apparaît une région de **pénumbra**, qui ne reçoit de lumière que d’une partie de la source, et le bord de l’ombre est moins tranchant.

Le **caméra à trou de broche** est une boîte fermée avec un petit trou dans une face et un écran sur la face opposée. Dans le modèle avec un trou pointu, à chaque point de l’objet, un seul rayon atteint l’écran, celui qui vise le trou, et il continue en ligne droite. L’**axe** est la droite qui traverse le trou et est perpendiculaire à l’écran. Un rayon d’un point au-dessus de l’axe arrive sous l’axe, de sorte que l’écran reçoit une image **inversé**, c’est-à-dire à l’envers.

$$
\frac{|h_i|}{h_o}=\frac{q}{p}.
$$

Ici $p$ est la distance objet de la goupille, $q$ la distance écran de la goupille et $h_o$ la hauteur objet. La hauteur d’image $h_i$ a un signe positif au-dessus de l’axe et négatif au-dessous. Le symbole $|h_i|$ indique la **norme** de la hauteur de l’image, c’est-à-dire sa valeur sans signe.

La formule provient de deux triangles. La première a ses sommets au trou, le pied et le sommet de l’objet, la seconde au trou, le pied et le sommet de l’image. Les deux triangles sont en angle droit et ont des angles égaux au trou, car ils sont perpendiculaires verticalement. Deux triangles avec les mêmes angles sont appelés **similaire** et ont des côtés correspondants en proportion. Par conséquent, les jambes verticales $|h_i|$ et $h_o$ sont dans le même rapport que les jambes horizontales $q$ et $p$. Le sommet de l’objet au-dessus de l’axe atteint au-dessous de l’axe sur l’écran, à $I$.

Dans la figure, l’objet, avec son sommet à $O$, est $48\,\mathrm{cm}$ haut et $120\,\mathrm{cm}$ du trou $F$, et l’écran est $30\,\mathrm{cm}$ du trou.
$$
|h_i|=h_o\cdot\frac{q}{p}=48\,\mathrm{cm}\cdot\frac{30}{120}=12\,\mathrm{cm}.
$$

::grafico{assi=0 linee="-120,0 30,0;-120,0 -120,48;30,-24 30,24" vettori="-120,48,30,-12" punti="-120,48,pieno,O;0,0,pieno,F;30,-12,pieno,I" xmin=-128.4 xmax=36 ymin=-24 ymax=52.8 titolo="L’ouverture F se situe entre les deux triangles similaires. L’objet de 48 cm donne une image de norme 12 cm."}
:::

:::esempio{titolo="Comparaison de deux écrans"}
Un objet $40\,\mathrm{cm}$ est $160\,\mathrm{cm}$ depuis le trou de la goupille. Avec $q=20\,\mathrm{cm}$ la hauteur d’image a norme
$$
|h_i|=40\,\mathrm{cm}\cdot\frac{20}{160}=5\,\mathrm{cm}.
$$
Le déplacement de l’écran vers $30\,\mathrm{cm}$ multiplie la distance $q$ par $\dfrac{30}{20}=1.5$, et la hauteur est multipliée par le même nombre, donc il devient $5\,\mathrm{cm}\cdot1.5=7.5\,\mathrm{cm}$. La géométrie du rayon détermine la forme de l’image. Le **une netteté**, c’est à quel point les contours sont clairs, dépend aussi de la taille du trou et des limites du modèle.
:::

:::esempio{titolo="L’ombre d’un disque"}
Une source ponctuelle $S$ allume un disque **opaque**, c’est-à-dire un disque qui ne laisse pas passer la lumière, de diamètre $4\,\mathrm{cm}$ à une distance de $4\,\mathrm{cm}$. Un écran parallèle au disque est $10\,\mathrm{cm}$ de $S$. Dans la section le long de l’axe du disque, qui est le long de la droite passant par $S$ et le centre du disque, les rayons limites passent les deux bords du disque aux hauteurs $+2\,\mathrm{cm}$ et $-2\,\mathrm{cm}$ par rapport à l’axe. Les rayons continueraient en droites droites et marqueraient la partie de l’écran que l’obstacle empêche d’allumer.

Le facteur d’échelle est le rapport entre la distance source-écran et la distance source-disque, $\dfrac{10}{4}=2.5$. Le diamètre de l’ombre est donc
$$
4\,\mathrm{cm}\cdot\frac{10}{4}=10\,\mathrm{cm}.
$$
Les deux distances du rapport commencent à $S$. Le $6\,\mathrm{cm}$ du disque à l’écran ne décrit que le segment final des rayons.

::grafico{assi=0 uguale=1 linee="0,0 10,5;0,0 10,-5;4,-2 4,2;10,-5.5 10,5.5" segmenti="0,0,10,0" punti="0,0,pieno;4,2,pieno;4,-2,pieno;10,5,pieno;10,-5,pieno" etichette="-0.75,0.65,S;3.45,2.45,disque;8.35,5.55,écran" xmin=-1.3 xmax=11.7 ymin=-6 ymax=6.3 titolo="Les rayons limites rencontrent les bords du disque. L’ombre est la partie de l’écran entre les limites."}
:::

:::osservazione{titolo="Pénombre et ouvertures de dimension finie"}
Pour déterminer si un point de l’écran est éclairé, les droites droites qui l’attachent aux différents points de la source sont tracées. Si chaque droite franchit l’obstacle, aucune partie de la source ne éclaire le point, qui est dans l’ombre. Si seulement quelques droites traversent l’obstacle, le point reçoit de la lumière d’une partie de la source et est en pénumbra. La transition de l’ombre à la région éclairée est plus large lorsque la source, vue de l’obstacle, semble plus grande, c’est-à-dire lorsqu’elle sous-tend un angle plus grand.

Dans une caméra à trou d’épingle, un trou plus large admet plus de rayons du même point d’objet. En passant par différentes parties de l’ouverture, ils atteignent des endroits légèrement différents sur l’écran. Cela donne un petit patch au lieu du point d’image idéal, et l’image est moins nette. Avec un trou très étroit, la diffraction devient perceptible et élargit également le dispositif transdermique. L’optique géométrique ne décrit que le premier effet.
:::

## Loi de la réflexion

:::teorema{#riflessione titolo="Angles mesurés à partir de la normale"}
La **réflexion** est l’effet dans lequel la lumière frappant une surface se déplace de nouveau dans le milieu d’où elle provient. Le **le point d’incidence** est le point frappé par le rayon. La **normale** est la droite perpendiculaire à la surface au point d’incidence, c’est-à-dire la droite formant un angle droit avec elle. Le rayon qui arrive est le **incident rayon**, celui qui part est le **rayon réfléchi**.

- Le rayon incident, le rayon normal et le rayon réfléchi sont **coplanaire**, c’est-à-dire qu’ils sont situés dans le même plan.
- L’**angle d’incidence** $\theta_i$ est l’angle entre le bras incident et le pointage normal dans le milieu incident. La lettre grecque $\theta$ est lue «theta».
- L’**angle de réflexion** $\theta_r$ est mesuré à partir de la même normale, du côté opposé.

La loi de la réflexion stipule que les deux angles sont égaux.

$$
\theta_r=\theta_i.
$$

Si l’angle $\varphi$ (lettre grecque «phi») mesuré à partir de la surface est indiqué, l’angle de la normale est trouvé en premier. La normale et la surface forment un angle droit, de sorte que les deux angles sont **complémentaire**, c’est-à-dire qu’ils s’additionnent à $90^\circ$. Avec $\varphi=35^\circ$ on obtient
$$
\theta_i=90^\circ-\varphi=90^\circ-35^\circ=55^\circ,
$$
l’angle réfléchi par rapport à la normale est donc aussi $55^\circ$. L’angle entre les deux bras de rayon dans le milieu au-dessus du miroir est $55^\circ+55^\circ=110^\circ$.

::grafico{assi=0 uguale=1 linee="-3.6,0 3.6,0;0.671705,0.470333 0.601103,0.557742 0.519214,0.634678 0.427577,0.699699 0.327911,0.751581 0.222089,0.789352 0.112097,0.812302 0.000000,0.820000;0.000000,0.820000 -0.112097,0.812302 -0.222089,0.789352 -0.327911,0.751581 -0.427577,0.699699 -0.519214,0.634678 -0.601103,0.557742 -0.671705,0.470333" segmenti="0,-0.4,0,3.5" vettori="-2.457456,1.720729,0,0;0,0,2.457456,1.720729" xmin=-4 xmax=4 ymin=-0.6 ymax=3.8 etichette="-2.1,3.4,incident;2.1,3.4,réfléchi;-0.822596,1.095205,55°;0.442596,1.095205,55°" titolo="Les deux angles mesurés par rapport à la normale en pointillés valent 55°"}
:::

:::osservazione{titolo="L’ouverture entre les bras et le changement de direction"}
Dans un diagramme, les deux bras se sont écartés par $2\theta_i$ lorsque les deux sont tracés vers l’extérieur du point d’incidence. La flèche incidente, cependant, se déplace le long de son bras vers ce point. Pour comparer les directions de propagation, l’un des bras est donc inversé. Le **changement de direction** est l’angle entre la direction de propagation avant et après réflexion, c’est-à-dire entre les deux flèches placées à une origine commune. La révision d’un bras remplace l’ouverture par son angle **supplémentaire**, c’est-à-dire l’angle qui lui ajoute pour donner $180^\circ$, de sorte que le changement de direction est $180^\circ-2\theta_i$. Avec $\theta_i=55^\circ$, l’ouverture est $110^\circ$ et le changement de direction est $180^\circ-110^\circ=70^\circ$.

À **incidence normale**, le rayon arrive le long de la normale et $\theta_i=0^\circ$. Les bras se trouvent le long de la même droite et la propagation se retourne. Dans ce cas, l’ouverture entre les bras est de zéro degré, tandis que le changement de direction est de $180^\circ$.
:::

:::esempio{titolo="Rotation d’un miroir avec le rayon incident maintenu fixe"}
Un rayon frappe un miroir le long de la normale initiale, donc au début le rayon réfléchi se déplace le long de la même droite. Le miroir est tourné par $15^\circ$ dans le plan des rayons autour du point d’incidence, et la normale tourne aussi par $15^\circ$. Le bras incident reste fixe, donc il forme maintenant un angle de $15^\circ$ avec la nouvelle normale. Par la loi de la réflexion, le bras réfléchi forme également $15^\circ$ avec la nouvelle normale. Le bras réfléchi est donc $15^\circ+15^\circ=30^\circ$ de la direction réfléchie initiale, qui coïncidait avec le bras incident.

Avec le rayon incident maintenu fixe, une rotation du miroir produit une rotation du rayon réfléchi deux fois plus grande, tant que le rayon continue de frapper la face réfléchissante.

::grafico{assi=0 uguale=1 linee="-2.6,0 2.6,0;-2.5,-0.669873 2.5,0.669873" segmenti="0,0,-0.776457,2.897777" vettori="0,4.1,0,3.15;0,0,0,2.75;0,0,-1.65,2.857884" etichette="0.2,3.7,entrant;0.15,2.3,avant;-2.55,2.8,après;-1.02,2.64,n′" xmin=-3.1 xmax=3.2 ymin=-1.1 ymax=4.5 titolo="La nouvelle normale n′ est cassée. Le rayon sortant tourne de 30°."}
:::

:::osservazione{#ruggosita titolo="Réflexion spéculaire et diffuse"}
Une surface est **lisse** lorsque ses irrégularités sont beaucoup plus petites que la longueur d’onde. Sur une petite région d’une surface lisse, les normales sont presque parallèles. Un faisceau parallèle, qui est composé de rayons ayant la même direction, rencontre donc le même angle d’incidence à chaque point et reste parallèle après réflexion. Ici **réflexion spéculaire**.

Sur une surface rugueuse, comme une feuille de papier ou un mur, chaque petite tache a une normale différente, appelée **normale locale**. Les rayons réfléchis se propagent donc dans de nombreuses directions, et on l’appelle **réflexion diffuse**. La loi d’angle s’applique toujours à chaque réflexion sur un petit patch, avec sa normale locale.
:::

## Miroirs plans

:::teorema{#piano titolo="Position de l’image"}
Un **miroir plan** est une surface réfléchissante plane. Le point d’image est le **point miroir** de l’objet dans le plan du miroir, c’est-à-dire le point de l’autre côté du plan, sur la même perpendiculaire au plan et à la même distance. Si l’objet est à la distance $p$ devant le miroir, l’image est à la distance $p$ derrière, avec la même hauteur et l’orientation verticale. L’objet et l’image sont séparés par $p+p=2p$.

La symétrie ne change que la distance par rapport au plan. Si l’objet déplace $0.3\,\mathrm m$ vers le haut, parallèlement au miroir, l’image déplace également $0.3\,\mathrm m$ vers le haut.

Les rayons observés restent devant le plan. Lorsqu’ils sont étendus vers l’arrière, cela se poursuit au-delà du miroir, ils semblent provenir du point d’image. Une image obtenue à partir d’extensions en arrière est appelée **virtuel**. Un écran situé derrière le miroir ne reçoit pas le faisceau physique correspondant au point d’image, car la lumière ne passe pas par le miroir.

Dans la figure, un rayon quitte l’objet $O$, réfléchit et atteint l’œil $E$.

::grafico{assi=0 linee="-1.3,0 1.7,0;0,-0.4 0,0.6" segmenti="-1,0,-1,0.35;0,0.15,-1,0.35" vettori="1,0,1,0.35;1,0.35,0,0.15;0,0.15,1.48,-0.146" punti="-1,0.35,vuoto,I;1,0.35,pieno,O;1.48,-0.146,pieno,E" xmin=-1.43 xmax=1.86 ymin=-0.51 ymax=0.7 titolo="O et moi sommes à 1 m de l’avion. L’extension en tirets trace le rayon vers I."}
:::

:::esempio{titolo="Déplacement de l’objet"}
Un objet $0.80\,\mathrm m$ du plan se rapproche de $0.15\,\mathrm m$. Sa nouvelle distance par rapport à l’avion est $0.80\,\mathrm m-0.15\,\mathrm m=0.65\,\mathrm m$. L’image reste à la même distance du plan que l’objet, de sorte qu’elle avance vers le plan du côté opposé par $0.15\,\mathrm m$. La séparation objet-image tombe de $2\cdot0.80\,\mathrm m=1.60\,\mathrm m$ à $2\cdot0.65\,\mathrm m=1.30\,\mathrm m$. Le changement est $1.60\,\mathrm m-1.30\,\mathrm m=0.30\,\mathrm m$, deux fois le mouvement de l’objet.
:::

:::esempio{titolo="Quelle doit être la hauteur du miroir ?"}
Une personne de haut $1.70\,\mathrm m$ se tient devant un miroir vertical avec des yeux à une hauteur de $1.60\,\mathrm m$, soit $1.60\,\mathrm m$ au-dessus du sol. Leurs yeux, le sommet de la tête et les pieds sont également éloignés de l’avion. Pour trouver où un rayon des pieds se reflète vers l’œil, l’œil est joint à l’image du pied. La partie derrière le plan est l’extension du rayon réfléchi. L’œil et l’image du pied sont à des distances égales sur les côtés opposés du plan, de sorte que la droite les reliant traverse le plan à mi-chemin entre leurs hauteurs.
$$
\frac{0\,\mathrm m+1.60\,\mathrm m}{2}=0.80\,\mathrm m.
$$
Le haut de la tête, à une hauteur de $1.70\,\mathrm m$, est traité de la même manière.
$$
\frac{1.70\,\mathrm m+1.60\,\mathrm m}{2}=1.65\,\mathrm m.
$$

Une section réfléchissante de $0.80$ à $1.65\,\mathrm m$ suffit pour montrer la figure complète de cette géométrie. La hauteur minimale est $1.65\,\mathrm m-0.80\,\mathrm m=0.85\,\mathrm m$, soit la moitié de la hauteur de la personne. Le déplacement sans changement de posture préserve les hauteurs des points de réflexion, car le plan est encore à mi-chemin entre l’œil et les images. Un miroir plus haut monté trop haut peut encore laisser les pieds hors de vue.

::grafico{assi=0 uguale=1 linee="-1.5,0 -1.5,1.7;1.5,0 1.5,1.7;0,0.8 0,1.65" segmenti="-1.5,0,0,0.8;-1.5,1.7,0,1.65" vettori="1.5,0,0,0.8;0,0.8,1.5,1.6;1.5,1.7,0,1.65;0,1.65,1.5,1.6" punti="0,0.8,pieno;0,1.65,pieno;1.5,1.6,pieno" etichette="1.59,1.48,E;-0.66,0.72,0.80 m;-0.67,1.78,1.65 m" xmin=-1.9 xmax=2 ymin=-0.2 ymax=2.1 titolo="E est l’œil. Les deux intersections du plan ont lié la section réfléchissante minimale."}
:::

## Miroirs sphériques

:::definizione{#fuoco titolo="Axe principal et foyer"}
Un **miroir sphérique** fait partie d’une surface sphérique, comme un capuchon coupé d’une boule creuse.

- Le **centre de courbure** $C$ est le centre de la sphère.
- Le **rayon de courbure** est le rayon de la sphère. La valeur $R$ est sa norme.
- Le **sommet** est le point central du miroir.
- L’**axe principal** est la droite passant par le sommet et le centre de courbure.

Dans un miroir **concave**, le côté réfléchissant est le côté intérieur, creusé comme l’intérieur d’une cuillère. Les rayons proches de l’axe et initialement parallèles à celui-ci convergent après réflexion, c’est-à-dire qu’ils se réunissent jusqu’à ce qu’ils se rencontrent, en un point sur l’axe appelé **foyer** $F$. Ce foyer est **réel**, car la lumière passe à travers elle.

Dans un miroir **convexe**, le côté réfléchissant est le côté extérieur, qui se gonfle comme le dos d’une cuillère. Après réflexion, les rayons parallèles à l’axe divergent, c’est-à-dire qu’ils se sont écartés. Leurs extensions arrière derrière le miroir se rencontrent à un foyer **virtuel**.

La **longueur focale** $f$ est la distance de foyer du sommet. Le symbole $\simeq$ est «approximativement égal à».

$$
|f|\simeq\frac{R}{2}.
$$

La convention est $f>0$ pour le vrai foyer d’un miroir concave et $f<0$ pour le foyer virtuel d’un miroir convexe. Un miroir concave avec $R=30\,\mathrm{cm}$ a donc $f\simeq15\,\mathrm{cm}$. L’accent se situe à mi-chemin entre le sommet et le centre de la courbure. Le **plan focal** est le plan perpendiculaire à l’axe par le foyer, et un écran placé là reçoit le point de rencontre d’un faisceau parallèle à l’axe.

L’approximation est **paraxial** car elle s’applique aux rayons à l’intérieur d’une petite ouverture autour de l’axe, c’est-à-dire aux rayons proches de l’axe et légèrement inclinés vers celui-ci. Des rayons éloignés de l’axe frappent des parties du miroir avec une inclinaison différente et peuvent traverser l’axe à des points autres que le foyer.
:::

:::osservazione{titolo="Choisir deux rayons pour une construction"}
Pour localiser l’image du haut d’un objet, deux rayons du même point de départ peuvent être utilisés. Pour un miroir concave trois rayons sont faciles à construire.

- Un rayon parallèle à l’axe revient par le foyer.
- Un rayon orienté vers le centre de courbure revient le long de la même droite. La droite passe par le centre de la sphère, c’est donc la normale locale au point frappé, et l’angle d’incidence est nul.
- Un rayon orienté vers le sommet réfléchit symétriquement autour de l’axe, car au sommet la normale coïncide avec l’axe. Cela fonctionne même lorsque le centre de courbure se trouve sur la page.

Deux rayons suffisent dans le modèle paraxial. Leur intersection, ou celle de leurs extensions arrière, donne la hauteur de l’image. Chaque partie du miroir reçoit des rayons de tous les points de l’objet, de sorte que le fait de couvrir la moitié du miroir laisse l’image complète et ne fait que lui faire moins de lumière.
:::

## Relation de conjugaison d’un miroir et grandissement

::::teorema{#equazione titolo="Trouver l’image"}
Dans le modèle paraxial, on utilise des distances signées, mesurées à partir du sommet.

- $p$ est la distance objet du sommet. Un objet réel devant le miroir a $p>0$.
- $q$ est la distance d’image signée. Il est positif pour une image **réel**, qui se forme devant le miroir où les rayons se rencontrent réellement, et négatif pour une image virtuelle derrière le miroir.
- $f$ est la longueur focale, positive pour un miroir concave et négative pour un miroir convexe.
- Le **grossissement transversal** $M$ est le rapport signé de la hauteur d’image à la hauteur de l’objet, $M=\dfrac{h_i}{h_o}$. Si $M<0$ l’image est inversée, si $M>0$ c’est **droit**, c’est orienté comme l’objet. Si la norme de $M$ est supérieure à $1$, l’image est agrandie, si elle est inférieure à $1$, elle est réduite.

$$
\frac1f=\frac1p+\frac1q,\qquad q=\frac{fp}{p-f},\qquad M=-\frac qp.
$$

La première égalité est l’**équation miroir**. La seconde est obtenue à partir de la première en isolant $\dfrac1q$ et en utilisant un dénominateur commun.
$$
\frac1q=\frac1f-\frac1p=\frac{p-f}{fp},\qquad\text{donc}\qquad q=\frac{fp}{p-f}.
$$

Pour un miroir concave avec $p>f$, le dénominateur $p-f$ est positif et $q>0$, donc l’image est réelle. $p$ et $q$ étant positifs, $M<0$ et l’image est inversée. Lorsque $p=f$, le dénominateur est zéro et la formule ne donne aucune valeur de $q$. Les rayons réfléchis laissent le parallèle et il n’y a pas d’image à une distance finie. Si $0<p<f$, le dénominateur est négatif, donc $q<0$ et $M>0$, et l’image est virtuelle et verticale. Pour un miroir convexe avec un objet réel, le numérateur $fp$ est négatif et le dénominateur $p-f=p+|f|$ est positif, donc $q<0$ et $M>0$. De plus, $|q|=\dfrac{|f|}{p+|f|}\cdot p$ est inférieur à $p$, donc $0<M<1$.

:::dimostrazione
Le sommet est placé à l’origine, avec la coordonnée $x$ le long de l’axe, positive en face du miroir, et la hauteur $y$ perpendiculaire à l’axe. Le haut de l’objet est au point avec les coordonnées $(p,h_o)$.

Un rayon du haut de l’objet frappe le sommet. Au sommet, la normale est l’axe, de sorte que le rayon réfléchi est symétrique autour de l’axe et sa droite passe par l’origine avec la pente $-\dfrac{h_o}{p}$. Son équation est $y=-\dfrac{h_o}{p}\,x$.

Dans la construction paraxiale, un rayon parallèle à l’axe atteint le plan sommet à la hauteur $h_o$ et sa droite réfléchie passe par le foyer $(f,0)$. Cette droite passe par $(0,h_o)$ et $(f,0)$, donc son équation est $y=h_o\left(1-\dfrac{x}{f}\right)$.

Le haut de l’image est le point de rencontre des deux droites, qui se trouve à $x=q$. L’équation des valeurs de $y$ à $x=q$ donne $-\dfrac{h_o}{p}\,q=h_o\left(1-\dfrac{q}{f}\right)$, et la division par $h_o$ donne
$$
-\frac{q}{p}=1-\frac{q}{f}.
$$
La division des deux côtés par $q$ donne $-\dfrac1p=\dfrac1q-\dfrac1f$, et l’ajout de $\dfrac1f+\dfrac1p$ aux deux côtés donne l’équation réciproque $\dfrac1f=\dfrac1p+\dfrac1q$. La hauteur du haut de l’image est $h_i=-\dfrac{h_o}{p}\,q$, donc $M=\dfrac{h_i}{h_o}=-\dfrac{q}{p}$. Pour une image virtuelle, les extensions arrière des deux droites sont assimilées.
:::
::::

:::esempio{titolo="Une image réelle et une image virtuelle"}
Soit $f=8\,\mathrm{cm}$ et $p=24\,\mathrm{cm}$.
$$
q=\frac{8\cdot24}{24-8}\,\mathrm{cm}=\frac{192}{16}\,\mathrm{cm}=12\,\mathrm{cm},\qquad M=-\frac{12}{24}=-0.50.
$$
Le signe de $q$ est positif, donc l’image est réelle. Le signe de $M$ est négatif et sa norme est $0.50$, de sorte que l’image est inversée et la moitié de la hauteur de l’objet.

Avec $f=-8\,\mathrm{cm}$ et le même objet, on obtient à la place
$$
q=\frac{(-8)\cdot24}{24-(-8)}\,\mathrm{cm}=\frac{-192}{32}\,\mathrm{cm}=-6\,\mathrm{cm},\qquad M=-\frac{-6}{24}=0.25.
$$
L’image est derrière le miroir, debout et réduit.

Le graphique montre le cas concave.

::grafico{assi=0 linee="-1.846154,0 25.846154,0;0,-6.24 0,6.24" vettori="24,0,24,4.8;24,4.8,0,4.8;24,4.8,0,0;0,4.8,12,-2.4;0,0,12,-2.4;12,0,12,-2.4" punti="8,0,pieno,F;12,-2.4,pieno,I;24,4.8,pieno,O" xmin=-3.692308 xmax=27.692308 ymin=-6.864 ymax=6.864 titolo="Pour un miroir concave, les rayons se rencontrent devant le miroir à I. Les segments verticaux représentent les hauteurs."}
:::

:::esempio{titolo="Utiliser un miroir concave à courte distance"}
Un miroir concave a $f=10\,\mathrm{cm}$ et l’objet est à $p=6\,\mathrm{cm}$. Le dénominateur est $p-f=6\,\mathrm{cm}-10\,\mathrm{cm}=-4\,\mathrm{cm}$, donc l’équation donne
$$
q=\frac{10\cdot6}{-4}\,\mathrm{cm}=-15\,\mathrm{cm},\qquad M=-\frac{-15}{6}=+2.5.
$$
Pour un objet $2\,\mathrm{cm}$ haut, l’image apparaît $2.5\cdot2\,\mathrm{cm}=5\,\mathrm{cm}$ haut. Les rayons réfléchis divergent, et leurs extensions derrière le plan se rencontrent dans le diagramme, au point $I$. Une focale positive ne permet donc pas de déterminer si l’image est réelle. La position de l’objet par rapport au foyer est également importante.

::grafico{assi=0 linee="-18,0 18,0;0,-4 0,6;6,0 6,2" vettori="6,2,0,2;6,2,0,0;0,2,16,-1.2;0,0,16,-5.333333" segmenti="0,2,-15,5;0,0,-15,5;-15,0,-15,5" punti="6,2,pieno,O;10,0,pieno,F;-15,5,vuoto,I" xmin=-19 xmax=19 ymin=-6 ymax=7 titolo="Avec l’objet à l’intérieur du point focal, les extensions en tirets se rencontrent à moi derrière le miroir."}
:::

:::osservazione{titolo="Position et orientation de l’image dans les différents cas"}
La table suppose un objet réel avec $p>0$. Pour un miroir concave, le centre de courbure est $2f$ du sommet, car $R\simeq2f$.

| Objet | Position de l’image | Hauteur et orientation |
|---|---|---|
| $p>2f$ | Vrai, entre foyer et centre | Inverté et réduit |
| $p=2f$ | Vrai, au centre | Inversé et de la même hauteur |
| $f<p<2f$ | Vrai, au-delà du centre | Inverté et agrandi |
| $p=f$ | Rayons parallèles | Aucune image finie |
| $0<p<f$ | Virtuel, derrière le miroir | Droite et élargie |
| Convex, n’importe quel $p>0$ | Virtuel, entre sommet et foyer | Droite et réduite |

Pour un miroir concave, la formule de $q$ peut être réécrite en ajoutant et en soustrayant $f$ dans le numérateur.
$$
q=\frac{fp}{p-f}=\frac{f(p-f)+f^2}{p-f}=f+\frac{f^2}{p-f}.
$$
Cette forme montre pourquoi l’image se déplace rapidement lorsque l’objet est proche du foyer. Un petit changement de $p$ produit un grand changement au second terme parce que son dénominateur $p-f$ est petit. Pour un objet très éloigné, ce terme devient négligeable et l’image approche du foyer.

Le graphique utilise les variables $\dfrac{p}{f}$ et $\dfrac{q}{f}$ sans dimension, de sorte qu’il s’applique à toute longueur focale positive dans le modèle paraxial. Les droites en tirets sont **asymptotes**, c’est-à-dire des droites que la courbe approche de plus en plus étroitement sans les toucher. L’asymptote vertical $\dfrac{p}{f}=1$ correspond à l’objet au foyer, à l’horizontale $\dfrac{q}{f}=1$ à l’image au foyer. Le point $C$ est le cas $p=q=2f$, avec objet et image au centre de la courbure.

::grafico{f="1+1/(x-1)" asintoti="x=1;y=1" punti="0.5,-1,pieno;2,2,pieno,C;3,1.5,pieno" xmin=0 xmax=4.35 ymin=-4 ymax=5 nomi="p/f,q/f" titolo="La branche avec p/f en dessous de 1 donne q négatif. À de grandes distances, l’image approche de l’axe."}
:::

:::osservazione{#controllo-specchi titolo="Vérifier les signes à l’aide du tracé des rayons"}
Dans un miroir convexe, la droite réfléchie d’un rayon qui était initialement parallèle diverge comme s’il venait du foyer derrière le miroir. Dans le diagramme, les deux droites réfléchies sont étendues vers l’arrière jusqu’au point d’image $I$. Dans les figures $f=-8\,\mathrm{cm}$ et $p=24\,\mathrm{cm}$, l’équation donne $q=-6\,\mathrm{cm}$. Le résultat $q<0$ est d’accord avec cette construction, car $I$ se trouve derrière le miroir.

::grafico{assi=0 linee="-10.461538,0 26.461538,0;0,-15.6 0,15.6" vettori="24,0,24,4.8;24,4.8,0,4.8;24,4.8,0,0;0,4.8,12,12;0,0,12,-2.4" segmenti="0,4.8,-6,1.2;0,0,-6,1.2;-6,0,-6,1.2" punti="-8,0,pieno,F;-6,1.2,vuoto,I;24,4.8,pieno,O" xmin=-12.923077 xmax=28.923077 ymin=-17.16 ymax=17.16 titolo="Pour un miroir convexe, les extensions en retrait en pointillé se rencontrent derrière le plan sommet."}
:::
