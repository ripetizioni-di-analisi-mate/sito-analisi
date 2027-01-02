---
titolo: "Réfraction et lentilles"
sommario: "Utiliser l’indice de réfraction et la loi de Snell-Descartes. Étudier la réflexion totale, construire l’image donnée par une lentille mince et déterminer sa vergence."
---

## Indice de réfraction

:::definizione{#indice titolo="La vitesse de la lumière dans un matériau"}
Un **milieu** est un matériau dans lequel la lumière se propage, comme l’air, l’eau ou le verre. Il est **transparent** s’il laisse passer la lumière. Dans le vide, la lumière se propage à $c=3.0\cdot10^8\,\mathrm{m/s}$, soit trois cents millions de mètres par seconde. Dans un milieu transparent, elle se propage à une vitesse inférieure $v$.

L’**indice de réfraction** $n$ d’un milieu est le rapport de la vitesse de la lumière dans le vide $c$ à sa vitesse $v$ dans le milieu (aussi appelée vitesse de phase). On calcule ce rapport pour une fréquence lumineuse donnée.

$$
n=\frac{c}{v},\qquad v=\frac{c}{n}.
$$

La deuxième formule suit la première en multipliant les deux côtés par $v$ et en les divisant par $n$. L’indice est **sans dimension**, c’est-à-dire un nombre pur, parce que $c$ et $v$ sont tous deux en mètres par seconde, et l’unité annule dans le rapport. Les matériaux ordinaires transparents traités ici ont $n>1$, donc la lumière voyage plus lentement en eux que dans le vide. Par exemple, $n=2$ signifie que la lumière dans le milieu va à la moitié de la vitesse qu’il a dans le vide.

La **fréquence** $\nu$ (lettre grecque *nu*) est le nombre d’oscillations de l’onde en une seconde. Elle s’exprime en hertz ($1\,\mathrm{Hz}$ correspond à une oscillation par seconde). La **longueur d’onde** $\lambda$ (lettre grecque *lambda*) est la distance parcourue par l’onde pendant une oscillation. On a donc $\lambda=\dfrac{v}{\nu}$. Pour la lumière, elle est mesurée en nanomètres : $1\,\mathrm{nm}=10^{-9}\,\mathrm m$, un milliardième de mètre.

Lorsque la lumière traverse une surface stationnaire séparant deux milieux, la fréquence $\nu$ reste la même. La raison en est que l’onde arrivante et l’onde continue oscillent ensemble aux points de la surface, donc ils complètent le même nombre d’oscillations par seconde. La longueur d’onde, par contre, change. Si elle est $\lambda_0=\dfrac{c}{\nu}$ dans le vide (l’sous-script $0$ indique le vide), dans le milieu, elle est

$$
\lambda=\frac{v}{\nu}=\frac{c}{n\,\nu}=\frac{\lambda_0}{n}.
$$

La lumière d’une seule fréquence, c’est-à-dire d’une seule couleur, s’appelle **monochromatique**. L’indice d’un matériau peut dépendre de la fréquence : par exemple, le même verre a un indice pour la lumière rouge et un autre, légèrement plus grand, pour la lumière violette. Un matériau avec cette propriété s’appelle **dispersif**. C’est pourquoi un index indiqué s’applique à la lumière spécifiée dans le texte. Lorsqu’un exercice ne donne aucune valeur pour l’air, $n=1$ est utilisé, parce que la lumière dans l’air est plus lente que dans le vide par seulement trois parties sur dix mille.
:::

:::esempio{titolo="De la vitesse à la longueur d’onde"}
En verre avec $n=1.50$ et avec $c=3.0\cdot10^8\,\mathrm{m/s}$,

$$
v=\frac{3.0\cdot10^8}{1.50}\,\mathrm{m/s}=2.0\cdot10^8\,\mathrm{m/s}.
$$

Une longueur d’onde sous vide de $600\,\mathrm{nm}$ devient $\dfrac{600}{1.50}\,\mathrm{nm}=400\,\mathrm{nm}$. Le rapport longueur d’onde est le même que le rapport de vitesse, car le nombre d’oscillations par seconde est inchangé. Le graphique montre $\lambda=\dfrac{600}{n}$ en nanomètres : pour $n=1$ (vacuum), il lit $600$, pour $n=1.5$ il lit $400$, pour $n=2$ il lit $300$.

::grafico{f="600/x" punti="1,600,pieno;1.5,400,pieno;2,300,pieno" xmin=0.9 xmax=2.35 ymin=0 ymax=695 nomi="n,λ (nm)" titolo="Pour une fréquence donnée, un indice de réfraction plus élevé donne une longueur d’onde plus courte."}
:::

:::esempio{#tempo-in-piu-mezzi titolo="Lumière à travers deux matériaux successifs"}
Considérer la même lumière avec une longueur d’onde sous vide de $600\,\mathrm{nm}$. Dans chaque milieu, la vitesse en vide est divisée par $n$ pour obtenir la vitesse dans le milieu. Comme la fréquence reste la même, la longueur d’onde est divisée par le même nombre. Les deux quantités suivent donc le même ordre, et dans le milieu où la vitesse est inférieure la longueur d’onde est aussi plus courte.

| Moyenne | Vitesse ($10^8\,\mathrm{m/s}$) | Longueur d’onde (nm) |
| --- | --- | --- |
| Aspirateur | $3.0$ | $600$ |
| A, $n=1.20$ | $2.5$ | $500$ |
| B, $n=1.50$ | $2.0$ | $400$ |

Un **pouls** est un bref éclair de lumière. Une impulsion traverse $30\,\mathrm{cm}$ du matériau A, puis $30\,\mathrm{cm}$ du matériau B, entrant à **incidence normale**, perpendiculairement aux surfaces. Si les milieux sont faiblement dispersifs, $\dfrac{c}{n}$ est également utilisé comme vitesse de l’impulsion. Le temps pour chaque segment est la longueur divisée par la vitesse :

$$
t_A=\frac{0.30\,\mathrm m}{2.5\cdot10^8\,\mathrm{m/s}}=1.2\cdot10^{-9}\,\mathrm s=1.2\,\mathrm{ns},\qquad
t_B=\frac{0.30\,\mathrm m}{2.0\cdot10^8\,\mathrm{m/s}}=1.5\,\mathrm{ns}.
$$

Une nanoseconde ($\mathrm{ns}$) est un milliardième de seconde. Le temps total est donc $1.2+1.5=2.7\,\mathrm{ns}$. Dans le vide, la même longueur totale de $0.60\,\mathrm m$ prendrait $\dfrac{0.60}{3.0\cdot10^8}\,\mathrm s=2.0\,\mathrm{ns}$. Le retard de $0.7\,\mathrm{ns}$ est la somme des retards sur les deux segments, $0.2\,\mathrm{ns}$ en A et $0.5\,\mathrm{ns}$ en B. La vitesse moyenne est la distance totale divisée par le temps total, soit $\dfrac{0.60\,\mathrm m}{2.7\cdot10^{-9}\,\mathrm s}\simeq2.2\cdot10^8\,\mathrm{m/s}$. Le résultat diffère de la moyenne des deux vitesses, car la lumière passe plus de temps dans le segment lent.

::grafico{linee="0,0 30,1.2 60,2.7" segmenti="0,0,60,2" punti="30,1.2,pieno,A;60,2.7,pieno,B" xmin=0 xmax=65 ymin=0 ymax=3.6 nomi="distance (cm),temps (ns)" titolo="Le segment en B moyen est plus raide. La droite en tirets donne le temps sur la même distance en vide."}
:::

## Loi de Snell-Descartes

:::teorema{#snell titolo="Angles de réfraction"}
La **réfraction** est le changement de direction d’un rayon de lumière lorsqu’il passe d’un milieu à un autre. Un milieu est **uniforme** s’il a les mêmes propriétés à chaque point. La surface séparant deux milieux s’appelle le **interface**. La **normale** est la droite perpendiculaire à l’interface au point où le rayon arrive.

Les angles sont mesurés à partir de la normale. Soit $\theta_1$ (lettre grecque *Thématique*) soit l’angle entre le rayon d’arrivée, appelé rayon incident, et la normale dans le premier milieu, et $\theta_2$ l’angle entre le rayon continu, appelé rayon réfracté ou transmis, et la normale dans le second milieu. Si un rayon transmis se propage dans le second milieu, **Loi de Snell-Descartes** tient :

$$
n_1\sin\theta_1=n_2\sin\theta_2.
$$

Pour trouver $\theta_2$, les deux membres sont divisés par $n_2$, donc $\sin\theta_2=\dfrac{n_1}{n_2}\sin\theta_1$. Ensuite, on recherche l’angle entre $0^\circ$ et $90^\circ$ avec ce sinus. Cet angle est appelé **sinus inverse** (arcsinus) du nombre, et sur une calculatrice réglée à des degrés, il est obtenu avec la clé $\sin^{-1}$.

Entre $0^\circ$ et $90^\circ$ le sinus augmente avec l’angle. Si $n_2>n_1$, la fraction $\dfrac{n_1}{n_2}$ est inférieure à un, donc $\sin\theta_2<\sin\theta_1$ et $\theta_2<\theta_1$, ce qui signifie que le rayon se courbe vers la normale. À l’incidence normale, c’est-à-dire $\theta_1=0^\circ$, $\sin\theta_2=0$ et $\theta_2=0^\circ$. Le rayon continue donc le long de la normale même si la vitesse et la longueur d’onde changent.
:::

:::esempio{titolo="De l’air au verre"}
Pour $n_1=1.00$, $n_2=1.50$ et $\theta_1=30^\circ$, $\sin30^\circ=0.50$, donc

$$
\sin\theta_2=\frac{1.00}{1.50}\cdot0.50=\frac{1}{3}.
$$

La sinus inverse de $\dfrac{1}{3}$ est d’environ $19.5^\circ$. L’angle est inférieur à $30^\circ$ comme prévu, car le verre a un indice plus élevé que l’air. Le rayon est dévié par $30^\circ-19.5^\circ=10.5^\circ$ de la direction dans laquelle il est arrivé. Si les deux médias étaient échangés et que le rayon était inversé, la même égalité lue de droite à gauche donnerait à nouveau $30^\circ$, de sorte que le rayon d’origine serait récupéré. Dans la figure, la droite horizontale est l’interface, la droite verticale est la normale, l’air ($n_1$) est au-dessus et le verre ($n_2$) au-dessous.

::grafico{assi=0 uguale=1 linee="-3.4,0 3.4,0" segmenti="0,-3.05,0,3.05" vettori="-1.4,2.424871,0,0;0,0,0.933333,-2.639865" xmin=-3.8 xmax=3.8 ymin=-3.2 ymax=3.2 etichette="-2.4,2.6,n₁;2.4,-2.6,n₂" titolo="Le rayon dans l’air fait 30° avec la normale. En verre, il fait environ 19.5°."}
:::

:::esempio{#angolo-dalla-superficie titolo="Quel angle utiliser dans la loi de Snell-Descartes ?"}
Un **protracteur** est l’instrument qui mesure les angles. Sur un banc optique, un protracteur peut être posé le long de la surface. Sa lecture est alors l’angle $\varphi$ (lettre grecque *phi*) entre le rayon et la surface. Puisque la normale est perpendiculaire à la surface, les deux angles ensemble font $90^\circ$, donc $\theta_1=90^\circ-\varphi$ est calculé avant d’appliquer la loi Snell. Si $\varphi=30^\circ$, l’angle à utiliser dans la loi est $60^\circ$.

L’air est pris pour avoir $n_1=1.00$ et le verre $n_2=1.50$. Comme $\sin60^\circ=\dfrac{\sqrt3}{2}$, la loi donne

$$
\sin\theta_2=\frac{1.00}{1.50}\cdot\frac{\sqrt3}{2}=\frac{\sqrt3}{3}\simeq0.577,
$$

donc $\theta_2\simeq35.3^\circ$.

L’utilisation de la lecture $30^\circ$ sur le protracteur donnerait à peu près $19.5^\circ$. Les deux résultats sont plus petits que l’angle mis dans la loi, de sorte que le contrôle « aller en verre le rayon courbe vers la normale » ne révèle pas l’erreur. L’erreur est évitée en établissant, avant le calcul, si l’angle lu est mesuré à partir de la surface ou de la normale. Dans la figure, l’arc $60^\circ$ est mesuré à partir de la normale et l’arc $30^\circ$ à partir de la surface.

::grafico{assi=0 uguale=1 linee="-3.5,0 3.5,0" segmenti="0,-3.05,0,3.05" curve="0.85*cos(t),0.85*sin(t),1.5707963,2.6179939;1.25*cos(t),1.25*sin(t),2.6179939,3.1415927" vettori="-2.424871,1.4,0,0;0,0,1.616581,-2.28619" etichette="-0.93,1.14,60°;-1.76,0.32,30°;1.86,-1.18,35.3°" xmin=-3.8 xmax=3.8 ymin=-3.2 ymax=3.2 titolo="L’incidence est de 60° de la normale et de 30° de la surface. La réfraction dans le verre est d’environ 35.3° de la normale."}
:::

:::osservazione{#lastra titolo="Entrée et sortie d’une lame à faces parallèles"}
Un **brames latérales parallèles** est un bloc transparent, par exemple de verre, dont les deux faces sont parallèles. Les deux faces ont donc des normales parallèles, et l’angle du rayon interne avec la normale est le même aux deux faces. Si le même support est à l’extérieur des deux faces, par exemple l’air avec l’index $n$, et la dalle a l’index $n_L$, la loi Snell, écrite aux deux faces donne

$$
n\sin\theta_1=n_L\sin\theta_2,\qquad n_L\sin\theta_2=n\sin\theta_3.
$$

Donc $n\sin\theta_1=n\sin\theta_3$, c’est-à-dire que l’angle de sortie $\theta_3$ est égal à l’angle d’entrée $\theta_1$. Le rayon émergent est parallèle au rayon incident. Il peut toutefois être déplacé latéralement, car à l’intérieur de la dalle il a suivi une direction différente.
:::

:::esempio{#scarto-lastra titolo="Décalage latéral à la traversée d’une lame"}
Une dalle d’épaisseur $e$ est entourée d’air. Le rayon entre à l’angle $\theta_1$ à la normale et à l’intérieur de la dalle rend l’angle $\theta_2$ avec la normale. Le segment interne, de longueur $L$, est l’hypoténuse d’un triangle droit dont le côté adjacent à l’angle $\theta_2$ est l’épaisseur $e$, donc $e=L\cos\theta_2$ et

$$
L=\frac{e}{\cos\theta_2}.
$$

Au deuxième face, le rayon part à son angle initial, car il revient de l’indice de la dalle à celui de l’air. Le **déplacement** est la distance perpendiculaire entre le rayon émergent et l’extension du rayon initial. Le segment interne fait l’angle $\theta_1-\theta_2$ dans la direction d’origine, et le déplacement est le côté opposé à cet angle dans le triangle droit avec l’hypoténuse $L$. Par conséquent, lorsque $\theta_1>\theta_2$, le déplacement est $L\sin(\theta_1-\theta_2)$.

Pour $e=4.0\,\mathrm{cm}$, l’indice de dalle $\sqrt2$ et $\theta_1=45^\circ$, la loi Snell, donne $\sin\theta_2=\dfrac{\sin45^\circ}{\sqrt2}=\dfrac{1}{2}$, donc $\theta_2=30^\circ$. Le déplacement est alors

$$
\frac{4.0\cdot\sin(45^\circ-30^\circ)}{\cos30^\circ}\,\mathrm{cm}=\frac{4.0\cdot\sin15^\circ}{\cos30^\circ}\,\mathrm{cm}\simeq\frac{4.0\cdot0.259}{0.866}\,\mathrm{cm}\simeq1.2\,\mathrm{cm}.
$$

Le doublement de l’épaisseur double le déplacement, tandis que l’angle de sortie reste le même. À l’incidence normale, la différence d’angle est de zéro, donc le déplacement est de zéro et les deux droites coïncident.

::grafico{assi=0 uguale=1 linee="-3.6,0 7,0;-3.6,-4 7,-4" segmenti="0,0,0,2.4;2.309401,-6.4,2.309401,-2.5;0,0,5.9,-5.9;2.309401,-4,3.154701,-3.154701" vettori="-2.3,2.3,0,0;0,0,2.309401,-4;2.309401,-4,4.509401,-6.2" etichette="4.1,-2.8,dalle;2.65,-3.35,écart" xmin=-4 xmax=7.4 ymin=-7 ymax=2.8 titolo="Les directions avant et après la dalle sont parallèles. Le déplacement est mesuré perpendiculairement à la droite en tirets."}
:::

## Réflexion totale

:::teorema{#totale titolo="L’angle limite"}
Lorsqu’un rayon arrive à une interface, une partie de la lumière est toujours **récapitulé**, c’est-à-dire renvoyée dans le premier support. Le rayon réfléchi fait le même angle que le rayon incident, de l’autre côté de la normale. **Réflexion totale** se produit lorsqu’il n’y a pas de rayon transmis et que toute la lumière est réfléchie.

La réflexion interne totale ne peut se produire que lorsque le rayon commence dans le milieu avec l’indice supérieur, soit $n_1>n_2$. Dans ce cas, $\dfrac{n_1}{n_2}>1$, donc $\sin\theta_2>\sin\theta_1$ et les rayons transmis se plient loin de la normale. L’**angle critique** $\theta_c$ est la valeur de $\theta_1$ pour laquelle la loi Snell="s donne $\theta_2=90^\circ$. Substituer $\sin90^\circ=1$ donne $n_1\sin\theta_c=n_2$, donc

$$
\theta_c=\arcsin\frac{n_2}{n_1}.
$$

Pour $\theta_1<\theta_c$, un rayon transmis existe dans le second milieu. À la limite, $\theta_1=\theta_c$, le rayon transmis est **pâturage**, c’est-à-dire parallèle à la surface. Pour $\theta_1>\theta_c$, la loi exigerait un sinus supérieur à un. Comme le sinus d’un angle ne dépasse jamais un, il n’y a pas de propagation de rayons transmis dans le deuxième milieu. À une interface idéale, qui n’absorbe pas de lumière, toute la lumière est alors réfléchie dans le premier milieu.
:::

:::esempio{titolo="Au-delà de l’angle limite"}
Du verre de l’indice $1.50$ à l’air de l’indice $1.00$,

$$
\theta_c=\arcsin\frac{1.00}{1.50}=\arcsin\frac{2}{3}\simeq41.8^\circ.
$$

Un rayon arrivant du verre à une incidence de $55^\circ$ dépasse l’angle critique, donc il est totalement réfléchi. Le rayon réfléchi fait également $55^\circ$ avec la normale, à l’intérieur du verre. Si la lumière passait de l’air au verre, il n’y aurait pas de réflexion interne totale, car l’indice de départ est le plus petit. Dans la figure, le verre ($n_1$) est au-dessus, l’air ($n_2$) au-dessous, et le rayon réfléchi retourne vers le haut.

::grafico{assi=0 uguale=1 linee="-3.4,0 3.4,0" segmenti="0,-3.05,0,3.05" vettori="-2.293626,1.606014,0,0;0,0,2.293626,1.606014" xmin=-3.8 xmax=3.8 ymin=-3.2 ymax=3.2 etichette="-2.4,2.6,n₁;2.4,-2.6,n₂" titolo="Du verre à l’air à 55° d’incidence, le rayon réfléchi reste dans le verre."}
:::

:::osservazione{#soglia-snell titolo="Vérifier si un rayon réfracté peut exister"}
Pour le verre à l’air, la valeur $\dfrac{n_1}{n_2}\sin\theta_1$ requise pour $\sin\theta_2$ est calculée avant de prendre la sinus inverse. Avec un indice de verre de $1.50$ :

- à une incidence de $30^\circ$ on obtient $1.50\cdot0.50=0.75$, moins d’un, donc un rayon émerge ;
- à une incidence de $60^\circ$ on obtient $1.50\cdot0.866\simeq1.30$, plus d’un, qui est la valeur maximale d’un sinus. Il n’y a donc pas d’angle transmis.

Le point où la valeur atteint un sépare les deux cas. Si l’air est remplacé par de l’eau de l’indice $1.33$, la formule se divise par $1.33$ au lieu de $1$. L’angle critique devient

$$
\theta_c=\arcsin\frac{1.33}{1.50}\simeq62.5^\circ.
$$

Par conséquent, la même incidence $60^\circ$, qui donne une réflexion interne totale dans l’air, laisse passer un rayon dans l’eau. Le graphique montre l’angle d’incidence horizontalement et la valeur $1.50\sin\theta_1$ verticalement ; le point C, à $41.8^\circ$, est où la courbe correspond à la droite de valeur $1$.

::grafico{f="1.5*sin(x*pi/180);1" punti="30,0.75,pieno;41.810315,1,pieno,C;60,1.299038,pieno" xmin=0 xmax=85 ymin=0 ymax=1.65 nomi="incidence (°),sinus requis" legenda="1.50\sin\theta_1;1" titolo="Le seuil C est de 41,8°. À droite de C, la valeur requise est supérieure à une."}
:::

## Lentilles convergentes et divergentes

:::definizione{#lenti titolo="Foyers d’une lentille mince"}
Un **lentille** est un morceau de verre transparent ou de plastique avec des faces courbées qui dévie les rayons de lumière. L’**axe optique** est la droite perpendiculaire à la lentille par son centre, appelée le **centre optique**. Un **lentille mince** est une lentille dont l’épaisseur est négligeable, c’est-à-dire très petite par rapport aux distances de l’objet, de l’image et des points focals ; dans les dessins, il est représenté comme segment de ligne.

Les rayons **Paraxial** sont des rayons proches de l’axe et légèrement inclinés vers celui-ci. Pour ces rayons, trois règles tiennent :

- le rayon passant par le centre optique continue sans être dévié ;
- pour une lentille **Convergence**, un rayon arrivant parallèlement à l’axe passe, après la lentille, par le **Coordonnateur** (foyer) du côté de sortie, un point sur l’axe ;
- pour une lentille **les différences**, un rayon arrivant parallèlement à l’axe s’éloigne de l’axe après la lentille ; il se prolonge vers l’arrière, il semble provenir du point focal du côté objet.

La **longueur focale** $f$ est la distance du point focal par rapport au centre de la lentille. Le panneau $f>0$ est utilisé pour une lentille convergente et $f<0$ pour une lentille divergente. Le plan perpendiculaire à l’axe par un point focal est appelé **plan focal**. La construction suppose le même milieu, généralement l’air, des deux côtés de la lentille. Pour les lentilles très épaisses ou pour les rayons éloignés de l’axe, ces règles ne décrivent pas bien le chemin de la lumière.
:::

:::osservazione{#controllo-raggi titolo="Vérification de la construction avec un troisième rayon"}
Deux droites non parallèles se rencontrent à un moment donné. Pour trouver l’image d’un objet pointant de l’axe, deux rayons dans des directions différentes sont donc suffisants. Pour une lentille convergente, le rayon passant par le centre et le rayon arrivant parallèlement à l’axe sont généralement dessinés. Un troisième rayon sert de contrôle : un rayon passant par le point focal du côté objet laisse la lentille parallèle à l’axe. Cette règle suit en inversant le chemin d’un rayon parallèle que la lentille envoie au point focal.

Après avoir trouvé où se rencontrent les deux premiers rayons, on vérifie que le troisième rayon, ou son extension, passe également par le même point. Une image est **réel** lorsque les rayons sortants de l’objectif se rencontrent ; une image est **virtuel** lorsque seuls les **extensions** des rayons sortants se rencontrent, c’est-à-dire que leurs droites se poursuivent vers l’arrière vers le côté objet. Dans le dessin, les extensions sont en tirets. Les tirets distinguent les droites utilisées pour trouver l’image des chemins effectivement empruntés par la lumière.
:::

## Relation de conjugaison d’une lentille mince

::::teorema{#equazione titolo="Position et taille de l’image"}
Soit $p$ soit la distance de l’objet par rapport à l’objectif et $q$ la distance de l’image par rapport à l’objectif, avec ces règles de signalisation :

- un objet réel, placé avant l’objectif, a $p>0$ ;
- une image réelle, après l’objectif du côté de sortie, a $q>0$ ;
- une image virtuelle, où seules les extensions vers le côté objet se rencontrent, a $q<0$.

Soit $h_o$ soit la hauteur de l’objet et $h_i$ la hauteur de l’image, positive si l’image est au-dessus de l’axe et négative si elle est au-dessous. Pour les rayons paraxiaux,

$$
\frac1f=\frac1p+\frac1q,\qquad q=\frac{fp}{p-f},\qquad M=\frac{h_i}{h_o}=-\frac qp.
$$

La deuxième formule suit la première : $\dfrac1q=\dfrac1f-\dfrac1p=\dfrac{p-f}{fp}$, et on prend la réciproque.

Le **grossissement transversal** $M$ est le rapport des hauteurs. Il est négatif pour une image **inversé** et positif pour une image **droit**. Sa **norme**, c’est-à-dire la valeur sans signe, indique combien de fois plus grand ou plus court l’image est que l’objet. Lorsque $p=f>0$, le dénominateur $p-f$ est zéro. Dans ce cas, les rayons commençant par le même point d’objet laissent parallèles les uns aux autres, donc il n’y a pas d’image à distance finie.

:::dimostrazione
La lentille est placée à $x=0$ sur l’axe $x$, qui coïncide avec l’axe optique, et l’objet de hauteur $h_o$ à $x=-p$. Le haut de l’objet est le point $(-p,\,h_o)$.

1. Le rayon passant par le centre va du haut de l’objet à l’origine sans dévier. Sa droite passe par $(0,\,0)$ et $(-p,\,h_o)$, donc c’est $y=-\dfrac{h_o}{p}\,x$.
2. Le rayon arrivant parallèlement à l’axe rencontre la lentille à la hauteur $h_o$ et passe ensuite par le point focal $(f,\,0)$. Sa droite après l’objectif est $y=h_o\left(1-\dfrac{x}{f}\right)$, qui est $h_o$ à $x=0$ et $0$ à $x=f$.
3. L’image du haut est le point où les deux droites se rencontrent, à $x=q$. L’équation des deux hauteurs et la division par $h_o$ donne
$$
-\frac{q}{p}=1-\frac{q}{f}.
$$
4. La division des deux côtés par $q$ donne $-\dfrac{1}{p}=\dfrac{1}{q}-\dfrac{1}{f}$, c’est-à-dire $\dfrac1f=\dfrac1p+\dfrac1q$.
5. La hauteur de l’image est la hauteur du premier rayon à $x=q$, c’est-à-dire $h_i=-\dfrac{h_o}{p}\,q$. La division par $h_o$ donne $M=\dfrac{h_i}{h_o}=-\dfrac{q}{p}$.

Pour une image virtuelle, les extensions des mêmes droites sont utilisées et le calcul est identique.
:::
::::

:::esempio{titolo="Quand peut-on former une image sur un écran ?"}
Un **écran** est une feuille blanche sur laquelle l’image est recueillie. Avec $f=10\,\mathrm{cm}$ et $p=30\,\mathrm{cm}$,

$$
q=\frac{10\cdot30}{30-10}\,\mathrm{cm}=15\,\mathrm{cm},\qquad M=-\frac{15}{30}=-0.50.
$$

Puisque $q$ est positif, l’objectif produit une image réelle du côté opposé de l’objet. Puisque $M$ est négatif avec la norme $0.50$, l’image est inversée et la moitié de la hauteur de l’objet. Changer uniquement l’objectif, à un avec $f=-10\,\mathrm{cm}$, donne

$$
q=\frac{(-10)\cdot30}{30-(-10)}\,\mathrm{cm}=-7.5\,\mathrm{cm},\qquad M=-\frac{-7.5}{30}=0.25.
$$

Un écran placé à ce point ne recueille pas l’image, car seules les extensions des rayons se rencontrent là. Dans la figure O est le haut de l’objet, F et F′ sont les points focals et je suis la véritable image produite par l’objectif convergent.

::grafico{assi=0 linee="-33.461538,0 18.461538,0;0,-5.2 0,5.2" vettori="-30,0,-30,4;-30,4,0,4;-30,4,0,0;0,4,15,-2;0,0,15,-2;15,0,15,-2" punti="10,0,pieno,F;-10,0,pieno,F′;15,-2,pieno,I;-30,4,pieno,O" xmin=-36.923077 xmax=21.923077 ymin=-5.72 ymax=5.72 titolo="L’objectif convergent produit une image réelle I 15 cm de son centre."}
:::

:::osservazione{#regimi titolo="Interpréter le signe et la valeur absolue"}
Pour une lentille convergente avec un objet réel, il y a ces cas :

- $p>2f$ : image réelle, inversée et réduite ;
- $p=2f$ : image réelle inversée de la même hauteur de norme ($q=2f$, $M=-1$) ;
- $f<p<2f$ : image réelle, inversée et agrandie ;
- $0<p<f$ : image virtuelle, verticale et agrandie.

Pour une lentille divergente avec un objet réel, toujours $q<0$ et $0<M<1$, l’image est virtuelle, verticale et réduite. La raison en est que avec $f<0$ on a $q=\dfrac{fp}{p-f}=-\dfrac{|f|\,p}{p+|f|}$, où $|f|$ est la norme de $f$ ; cette fraction est négative et, puisque $|f|<p+|f|$, sa norme est inférieure à $p$. Par conséquent, $M=-\dfrac{q}{p}$ est positif et inférieur à $1$. Dans la figure, pour la lentille divergente, les extensions en tirets se croisent à I, du même côté que O.

::grafico{assi=0 linee="-33.461538,0 18.461538,0;0,-13 0,13" vettori="-30,0,-30,4;-30,4,0,4;-30,4,0,0;0,4,15,10;0,0,15,-2" segmenti="0,4,-7.5,1;0,0,-7.5,1;-7.5,0,-7.5,1" punti="-10,0,pieno,F;10,0,pieno,F′;-7.5,1,vuoto,I;-30,4,pieno,O" xmin=-36.923077 xmax=21.923077 ymin=-14.3 ymax=14.3 titolo="Avec une lentille divergente, je suis du même côté que O où les extensions arrière se croisent."}
:::

:::esempio{#ingrandimento-virtuale titolo="Utiliser une lentille convergente comme loupe"}
Une lentille convergente avec la longueur focale $12\,\mathrm{cm}$ est utilisée pour visualiser un objet réel placé à l’écart de $6\,\mathrm{cm}$. Le dénominateur $p-f=6-12=-6\,\mathrm{cm}$ est négatif, donc

$$
q=\frac{12\cdot6}{-6}\,\mathrm{cm}=-12\,\mathrm{cm}.
$$

Le signe moins indique que l’image est du côté objet. Comme $M=-\dfrac{-12}{6}=+2$, l’image est verticale et deux fois plus grande que l’objet. Les rayons qui quittent l’objectif se séparent et leurs extensions se rencontrent au point de l’image virtuelle. C’est ainsi qu’une loupe fonctionne.

Les images droites d’un objet réel sont donc de deux sortes. Pour une lentille convergente avec l’objet plus proche que le point focal, l’image virtuelle a une magnification de norme supérieure à un. Pour un objectif divergent, l’image virtuelle est plus petite que l’objet. Le signe de $q$ détermine de quel côté de la lentille l’image est tirée. Pour savoir si elle est réduite ou agrandie, la norme de $M$ est également nécessaire.

::grafico{assi=0 uguale=1 linee="-16,0 19,0;0,-7 0,7" vettori="-6,0,-6,2;-6,2,0,2;-6,2,0,0;0,2,18,-1;0,0,18,-6" segmenti="0,2,-12,4;0,0,-12,4;-12,0,-12,4" punti="-12,0,pieno,F′;12,0,pieno,F;-12,4,vuoto,I;-6,2,pieno,O" xmin=-17.5 xmax=20 ymin=-7.5 ymax=7.5 titolo="L’objet est à l’intérieur de la mise au point. Les extensions en arrière sur la gauche se rencontrent à l’image virtuelle I."}
:::

:::osservazione{#grafico-distanza-immagine titolo="Interpréter le déplacement du plan de l’image"}
Pour une lentille convergente avec une focale de longueur $10\,\mathrm{cm}$, $q=\dfrac{10\,p}{p-10}$, avec $p$ et $q$ en centimètres. Le graphique de $q$ contre $p$ comporte deux branches séparées par la droite verticale $p=10\,\mathrm{cm}$, où le dénominateur est zéro.

| $p$ (cm) | $5$ | $11$ | $12$ | $15$ |
| --- | --- | --- | --- | --- |
| $q$ (cm) | $-10$ | $110$ | $60$ | $30$ |

Avec l’objet $5\,\mathrm{cm}$, $q=\dfrac{50}{-5}\,\mathrm{cm}=-10\,\mathrm{cm}$, une image virtuelle. Avec l’objet à $15\,\mathrm{cm}$, $q=\dfrac{150}{5}\,\mathrm{cm}=30\,\mathrm{cm}$ et l’image peut être collectée sur un écran. Déplacer l’objet vers le point focal de l’extérieur nécessite de déplacer l’écran : avec $p=12\,\mathrm{cm}$, $q=60\,\mathrm{cm}$ est nécessaire, et avec $p=11\,\mathrm{cm}$, $q=110\,\mathrm{cm}$ est nécessaire. Près du point focal, le déplacement de l’objet d’un centimètre peut donc nécessiter le déplacement de l’écran de dizaines de centimètres pour obtenir une image nette à nouveau.

Lorsque $p$ devient très grand, $\dfrac1p$ devient presque zéro, donc $\dfrac1q$ approche $\dfrac1f$ et $q$ approche $f$ du côté de sortie. À $p=f$, par contre, le graphique n’a pas de valeur finie. La branche gauche a $q<0$ et représente des images virtuelles, de sorte que ses valeurs négatives ne sont pas des positions où un écran peut collecter une image.

::grafico{f="10*x/(x-10)" asintoti="x=10;y=10" punti="5,-10,pieno;15,30,pieno;20,20,pieno;30,15,pieno" xmin=0 xmax=36 ymin=-34 ymax=41 nomi="p (cm),q (cm)" titolo="La droite verticale à p = 10 cm sépare les branches. La droite horizontale indique la limite q = 10 cm pour les objets éloignés."}
:::

## Vergence et applications optiques

:::definizione{#diottrie titolo="L’inverse de la distance focale"}
La **puissance optique** $D$ d’une lentille mince est la réciproque de la longueur focale, prise avec son signal et exprimée en mètres. Elle se mesure en **Dioptères**. Une dioptrie vaut $1\,\mathrm{m^{-1}}$, ce qui se lit « mètre à la puissance moins un » et signifie $\dfrac{1}{\mathrm m}$. Une longueur focale donnée en centimètres est convertie en mètres avant le calcul de $D$.

$$
D=\frac{1}{f}.
$$

Une lentille convergente avec $f=25\,\mathrm{cm}=0.25\,\mathrm m$ a $D=\dfrac{1}{0.25\,\mathrm m}=+4\,\mathrm{m^{-1}}$. Une lentille divergente avec $f=-0.50\,\mathrm m$ a $D=\dfrac{1}{-0.50\,\mathrm m}=-2\,\mathrm{m^{-1}}$. Plus la focale est courte, plus la puissance est grande, plus la lentille dévie les rayons. $D$ a le même signe que $f$ : positif pour les lentilles convergentes, négatif pour les lentilles divergentes.

Pour les lentilles minces **en contact** (s’arrêtant l’une contre l’autre) dans l’air, à une bonne approximation les puissances s’ajoutent avec leurs signes : $D=D_1+D_2$. Pour les lentilles séparées par une distance non négligeable, un calcul qui prend en compte cette distance est nécessaire.
:::

:::esempio{#banco-ottico titolo="De la distance focale à la position sur le banc d’optique"}
Un **banc optique** est un rail avec une règle sur laquelle l’objet, l’objectif et l’écran sont montés. Sur ce banc, la lumière voyage de gauche à droite. L’objet est à la marque $20\,\mathrm{cm}$ et l’objectif à la marque $50\,\mathrm{cm}$, de sorte que la distance objet à utiliser dans la loi est $p=(50-20)\,\mathrm{cm}=30\,\mathrm{cm}$. L’objectif est composé de deux lentilles fines en contact avec des puissances de $+8$ et $-3\,\mathrm{m^{-1}}$. La puissance nette est de $(8-3)\,\mathrm{m^{-1}}=+5\,\mathrm{m^{-1}}$, donc la longueur focale équivalente est de $\dfrac{1}{5}\,\mathrm m=0.20\,\mathrm m=20\,\mathrm{cm}$.

Le calcul avec $f=20\,\mathrm{cm}$ et $p=30\,\mathrm{cm}$ donne

$$
q=\frac{20\cdot30}{30-20}\,\mathrm{cm}=60\,\mathrm{cm}.
$$

La distance $q$ est mesurée à partir de l’objectif vers le côté de sortie, de sorte que l’écran va à la marque $(50+60)\,\mathrm{cm}=110\,\mathrm{cm}$. Si le banc se termine à $100\,\mathrm{cm}$, avec cette configuration, l’image nette tombe du banc. Pour le ramener sur le banc, la position de l’objet ou la longueur focale est changée.
:::

:::osservazione{#due-posizioni-lente titolo="Deux positions donnant une image nette lorsque l’objet et l’écran sont fixes"}
L’objet et l’écran sont fixés à une distance $L$ à l’écart et la lentille convergente se déplace entre eux. Puisque l’objectif est entre les deux, $p+q=L$. Écrire la somme des réciproques sur un dénominateur commun, l’équation de la lentille devient

$$
\frac{1}{f}=\frac{1}{p}+\frac{1}{q}=\frac{p+q}{pq}=\frac{L}{pq},
$$

donc $pq=fL$. Les deux conditions $p+q=L$ et $pq=fL$ ne changent pas si $p$ et $q$ sont échangés. Par conséquent, si une paire $(p,\,q)$ est une solution, la paire échangeuse $(q,\,p)$ est aussi, et l’objectif a deux positions donnant une image nette.

Avec une lentille de longueur focale $10\,\mathrm{cm}$ et une distance objet-à-écran de $45\,\mathrm{cm}$, deux nombres sont nécessaires avec la somme $45$ et le produit $10\cdot45=450$ : ils sont $15$ et $30$, parce que $15+30=45$ et $15\cdot30=450$.

- Lens $15\,\mathrm{cm}$ de l’objet : $p=15\,\mathrm{cm}$, $q=30\,\mathrm{cm}$, $M=-\dfrac{30}{15}=-2$. L’image est inversée et deux fois plus grande que l’objet.
- Lens $30\,\mathrm{cm}$ de l’objet : $p=30\,\mathrm{cm}$, $q=15\,\mathrm{cm}$, $M=-\dfrac{15}{30}=-0.5$. L’image est inversée et la moitié aussi grande que l’objet.

Parmi toutes les paires de distances positives avec la somme $L$, le produit le plus important se produit lorsque les deux distances sont égales, et c’est $\dfrac{L}{2}\cdot\dfrac{L}{2}=\dfrac{L^2}{4}$. Par exemple, avec la somme $45$, $20\cdot25=500$ et $22.5\cdot22.5=506.25$. Le produit $pq=fL$ ne peut donc pas dépasser $\dfrac{L^2}{4}$, c’est-à-dire $fL\leq\dfrac{L^2}{4}$. La division par $\dfrac{L}{4}$ montre que $L\geq4f$ est nécessaire pour au moins une position forte. Lorsque $L=4f$ il y a une position unique, à mi-chemin entre objet et écran, avec $p=q=2f$.
:::
