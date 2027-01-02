---
titolo: "Théorème de la quantité de mouvement et forces exercées par les fluides en mouvement"
sommario: "Définir un volume de contrôle, calculer le flux de quantité de mouvement et écrire le bilan en régime permanent en tenant compte des forces de pression aux sections d’entrée et de sortie, du poids du fluide et des réactions des parois. Calculer les efforts sur les coudes, les réducteurs, les buses, les diffuseurs, les aubes, les plaques et les vannes."
---

## Volume de contrôle

Le théorème de Bernoulli relie les charges en deux sections et permet d’étudier l’énergie transportée par un écoulement. Pour déterminer la force exercée par l’eau sur un coude, une buse ou une vanne, il faut effectuer un bilan des forces. On l’établit sur une région judicieusement choisie du domaine occupé par le fluide.

:::definizione{#volume-di-controllo titolo="Volume et surface de contrôle"}
Un **volume de contrôle** est une région fixe de l’espace occupée par le fluide et choisie pour établir un bilan. Sa limite est la **surface de contrôle**. La surface de contrôle comporte deux parties. Le fluide entre et sort par le **sections d’écoulement**. La **surface frontière** est constitué de murs solides et de surfaces libres, sans écoulement à travers.

Les particules fluides traversent le volume de contrôle alors que la région reste fixe dans l’espace. Pour un coude à tuyaux, choisir le fluide entre deux sections, l’une en amont du virage et l’autre en aval. La paroi du coude forme le reste de la limite.

::schema{nodi="A,0,1.2,-;B,6,1.2,-" condotte="A-B,1.6" tratteggi="0.9,0.25 0.9,2.15;5.1,0.25 5.1,2.15" frecce="1.5,1.2,2.5,1.2,v_1;3.5,1.2,4.5,1.2,v_2" etichette="0.9,2.45,1;5.1,2.45,2" riferimento=0 titolo="Contrôler le volume dans un segment de tuyau. Le débit traverse les sections $1$ et $2$, et la paroi forme la limite latérale"}
:::

:::osservazione{#scelta-del-volume titolo="Choix des sections d’entrée et de sortie"}
Sélectionnez les sections d’écoulement où le débit est *unidimensionnel*, avec des droites de cheminement droites et parallèles. Dans une section à écoulement unidimensionnel, la pression varie hydrostatiquement. La force du fluide environnant sur la section est donc due à la statique du fluide. Lorsque la courbe des trajectoires, comme à l’intérieur d’un coude ou à une crête de Déversoir, ne varie pas hydrostatiquement et la section est impropre à ce calcul.

Pour un coude de tuyau, placer les sections d’entrée et de sortie dans les écoulements droit de chaque côté de la courbe. Dessiner le volume de commande avec une limite en tirets et des sections numérotées. Chaque terme de l’équation dépend du volume choisi.
:::

## Flux de quantité de mouvement

L’équilibre de force pour une région où le fluide circule à travers elle découle de l’application du théorème linéaire de la quantité de mouvement au matériau occupant le volume de commande à un instant donné.

:::richiamo{titolo="Théorème de la quantité de mouvement"}
Pour un système matériel de quantité de mouvement $\vec{P} = \displaystyle\sum_i m_i \vec{v}_i$ soumis à une résultante des forces extérieures $\vec{R}^{(e)}$,
$$
\frac{d\vec{P}}{dt} = \vec{R}^{(e)} ,
$$
Ainsi, la dérivée temporelle de la quantité de mouvement système=s égale la somme vectorielle des forces extérieures. Voir le chapitre Physique 1 sur la quantité de mouvement et les collisions.
:::

:::definizione{#flusso-di-quantita-di-moto titolo="Flux de quantité de mouvement à travers une section"}
Le **flux de quantité de mouvement** à travers une section est la quantité de mouvement que le fluide transporte à travers la section par unité de temps. Le débit massique à travers l’élément d’aire $dA$ est $\rho\,v\,dA$, et le débit de la quantité de mouvement $\rho\,v^2\,dA$ correspondant est dirigé le long de la vitesse. Intégration sur la section et prise de la vitesse normale à elle donne
$$
\vec{M} = \rho \int_A v^2\,dA\;\hat{t} = \beta\,\rho\,Q\,v\;\hat{t} ,
$$
où $v = \dfrac{Q}{A}$ est la vitesse moyenne, $\hat{t}$ est le vecteur unitaire dans la direction de la vitesse, et $\beta$ est le facteur de correction de la quantité de mouvement. Pour $\beta = 1$, le flux de la quantité de mouvement est $\rho Q v$. Comme une force, elle est mesurée en newtons.

Dans un tuyau de diamètre $D = 200\,\mathrm{mm}$ transportant $Q = 50\,\mathrm{L/s}$, la vitesse moyenne est $v = 1.59\,\mathrm{m/s}$ et le flux de mouvement est $\rho Q v = 1000 \cdot 0.050 \cdot 1.59 = 79.6\,\mathrm{N}$.
:::

:::definizione{#coefficiente-beta titolo="Coefficient de correction de la quantité de mouvement"}
Le **coefficient de correction de la quantité de mouvement** est le numéro
$$
\beta = \frac{1}{v^2 A}\int_A u^2\,dA ,
$$
où $u$ est la vitesse locale et $v$ la vitesse moyenne. Il explique l’effet d’un profil de vitesse non uniforme sur le flux de la quantité de mouvement calculé à partir de la vitesse moyenne. Nous avons $\beta \ge 1$, avec égalité pour un profil de vitesse uniforme. En conduite, un écoulement turbulent présente un profil de vitesse relativement plat et $\beta$ varie de $1.02$ à $1.05$. Pour les flux laminaires avec un profil parabolique, $\beta = \dfrac{4}{3}$.

Dans les applications de routine, nous prenons $\beta = 1$, comme nous le faisons pour le coefficient $\alpha$ dans l’équation de Bernoulli. L’erreur de flux de la quantité de mouvement résultante n’est que de quelques pour cent, inférieure à l’incertitude dans les données d’entrée. Tout au long de ce chapitre, nous prenons donc $\beta = 1$ sauf indication contraire.
:::

## Bilan intégral de quantité de mouvement

Nous calculons d’abord les forces exercées sur les sections d’écoulement par le fluide environnant, puisque ces forces entrent dans l’équilibre.

:::definizione{#spinta-sulle-sezioni titolo="Forces de pression aux sections d’entrée et de sortie"}
La **force de pression sur une section d’écoulement** est la force que le fluide en dehors du volume de commande exerce sur une section d’écoulement par pression :
$$
\vec{\Pi} = p_G\,A\;\hat{n} ,
$$
où $A$ est la surface de section, $p_G$ est la pression à son centroïde, et $\hat{n}$ est l’unité normale à la section **pointant vers** le volume de commande. Au point d’entrée $\hat{n}$ dans la direction de vitesse, et à la sortie, il pointe dans la direction opposée.

Cette expression est maintenue parce que le flux est unidimensionnel à la section. La pression varie hydrostatiquement, de sorte que la force de pression qui en résulte sur l’aire plane est égale à la pression au centroïde par rapport à l’aire. Pour un tuyau de diamètre $D = 200\,\mathrm{mm}$ avec une pression de manomètre $p = 300\,\mathrm{kPa}$ en droite centrale, la force de pression est de $\Pi = 300 \cdot 0.0314 = 9.42\,\mathrm{kN}$, bien supérieure au flux de mouvement $79.6\,\mathrm{N}$ dans le même tuyau. Voir le chapitre sur les forces hydrostatiques sur les surfaces planes et courbes.
:::

::::teorema{#equazione-globale titolo="Équation intégrale de la quantité de mouvement"}
Considérer un écoulement incompressible stable dans un volume de commande limité par les parois, une entrée $1$ et une sortie $2$. Le débit est unidimensionnel dans les deux sections. Soient $\vec{v}_1$ et $\vec{v}_2$ soient les vitesses moyennes, $Q$ le débit, $\vec{\Pi}_1$ et $\vec{\Pi}_2$ les forces de pression sur les sections, $\vec{G}$ le poids du fluide dans le volume de commande, et $\vec{R}$ la force résultante des parois sur le fluide. Alors
$$
\rho\,Q\,(\vec{v}_2 - \vec{v}_1) = \vec{\Pi}_1 + \vec{\Pi}_2 + \vec{G} + \vec{R} .
$$
Le côté gauche est le flux de la quantité de mouvement sortant moins le flux de la quantité de mouvement entrant. Le côté droit est la force externe résultante sur le fluide dans le volume de commande.

Cette équation détermine la force échangée entre le débit et les parois. Le fait de se résoudre à $\vec{R}$ donne la force que les parois exercent sur le fluide. Par la troisième loi de Newton, le fluide exerce la force $-\vec{R}$ sur les murs. Cette force charge les ancres sur un coude, les boulons sur une buse ou le mécanisme de levage sur une vanne.

:::dimostrazione
Appliquer le théorème linéaire de la quantité de mouvement sur le fluide occupant le volume de commande à un instant donné. En écoulement permanent, la quantité de mouvement à l’intérieur du volume de commande fixe reste constante au fil du temps.

Soit $W$ soit le volume de commande et $\mathcal{M}$ la masse de fluide occupant $W$ au temps $t$. Deux contributions au rythme de changement de la quantité de mouvement de $\mathcal{M}$. Le premier terme représente la variation de quantité de mouvement dans $W$. L’autre se produit lorsque $\mathcal{M}$ quitte $W$ par la section $2$ et que d’autres fluides entrent par la section $1$. Il s’ensuit que
$$
\frac{d\vec{P}}{dt} = \frac{\partial}{\partial t}\int_W \rho\,\vec{v}\,dW + \vec{M}_{\text{dehors}} - \vec{M}_{\text{dans}} .
$$
Comme l’écoulement est permanent, la vitesse est indépendante du temps à chaque point de $W$ et le premier terme disparaît. Aucun flux ne traverse les murs. Les seuls flux de mouvement à travers la surface de contrôle sont à l’entrée et à la sortie. Avec $\beta = 1$, ils sont $\rho Q \vec{v}_2$ à la sortie et $\rho Q \vec{v}_1$ à l’entrée. Ainsi
$$
\frac{d\vec{P}}{dt} = \rho\,Q\,(\vec{v}_2 - \vec{v}_1) .
$$
Les forces externes sur $\mathcal{M}$ sont les forces de pression $\vec{\Pi}_1$ et $\vec{\Pi}_2$ exercées par le fluide environnant aux deux sections, le poids $\vec{G}$ du fluide dans le volume, et la force de paroi résultante $\vec{R}$. Le théorème de la quantité de mouvement équivaut au côté gauche à la somme de ces forces, selon les besoins.
:::
::::

:::osservazione{#reazione-delle-pareti titolo="Composantes de la réaction des parois"}
Le vecteur $\vec{R}$ comprend toutes les forces que la limite solide exerce sur le fluide, à la fois la pression normale à la paroi et le cisaillement visqueux tangent à lui. L’équation intégrale de la quantité de mouvement donne le résultat directement de l’équilibre. Ceci est particulièrement utile à l’intérieur d’un coude, où la distribution de la pression de paroi est inconnue.

Le fluide exerce la force $-\vec{R}$ sur les parois. Dans les calculs, d’abord résoudre l’équation pour $\vec{R}$, puis inverser les signes des deux composantes et indiquer la direction de la force sur la paroi.
:::

:::osservazione{#peso-del-volume titolo="Quand faut-il tenir compte du poids du fluide ?"}
Le poids $\vec{G} = -\gamma\,W\,\hat{k}$ agit verticalement vers le bas, où $W$ est le volume d’eau dans le volume témoin. Pour les problèmes planes avec l’axe du tuyau dans un plan horizontal, le poids est perpendiculaire au dessin et tombe des deux équations de composantes. Le poids des coudes dans un plan vertical, des raccords à gros volumes et des courants à canal à surface libre, dont les sections d’écoulement sont verticales et dont le rapport vertical de la force de quantité de mouvement inclut le poids.

Un coude contenant $0.020\,\mathrm{m^3}$ d’eau a un poids de fluide $G = 9.81 \cdot 0.020 = 0.196\,\mathrm{kN}$, comparable au flux de la quantité de mouvement mais beaucoup plus petit que les forces de pression sur les sections.
:::

:::attenzione
Les forces $\vec{\Pi}$ sont calculées à l’aide de pressions manométriques, de sorte que la pression atmosphérique n’apparaît pas explicitement. L’atmosphère agit également sur l’extérieur des murs. Les contributions atmosphériques s’annulent lorsqu’on trouve la force nette que l’équipement transmet à ses ancres.

Un équilibre écrit avec des pressions absolues est également valable s’il inclut la force atmosphérique sur toute la surface extérieure de l’appareil. À la sortie d’une buse qui se déverse dans l’atmosphère, la pression manométrique est nulle et la force de pression $\vec{\Pi}_2$ disparaît. En utilisant la pression absolue $p_2 = 101\,\mathrm{kPa}$ en omettant l’atmosphère extérieure, on introduit une force fictive de plusieurs kilonewtons.
:::

## Décomposition des forces

L’équation intégrale de la quantité de mouvement est une équation vectorielle. Pour un problème planaire, il donne deux équations scalaires.

:::osservazione{#proiezione-sugli-assi titolo="Les deux équations scalaires"}
Choisir les axes $x$ et $y$ dans le plan de mouvement et résoudre l’équation de la quantité de mouvement le long de chacun :
$$
\begin{cases}
\rho\,Q\,(v_{2x} - v_{1x}) = \Pi_{1x} + \Pi_{2x} + G_x + R_x \\[4pt]
\rho\,Q\,(v_{2y} - v_{1y}) = \Pi_{1y} + \Pi_{2y} + G_y + R_y
\end{cases}
$$
Les deux équations se maintiennent simultanément pour les composants inconnus $R_x$ et $R_y$.

Commencez par dessiner le volume de commande, numéroter les sections et choisir les axes. Déterminer les vitesses de la continuité, $v_i = \dfrac{Q}{A_i}$, et les pressions de l’équation de Bernoulli, entre les deux sections. Résoudre les $\vec{\Pi}_1$ et $\vec{\Pi}_2$ en composants, en utilisant des normales de l’unité de pointage. Inclure le composant de poids approprié lorsque les axes de conduite ne se trouvent pas dans un plan horizontal. Résoudre les $R_x$ et $R_y$, puis inversez leurs panneaux pour trouver la force sur les murs. Sa norme est $\sqrt{R_x^2 + R_y^2}$. Préciser sa direction par un angle mesuré à partir d’un axe déterminé.
:::

:::richiamo{titolo="Équation de Bernoulli pour un écoulement réel"}
Pour un écoulement permanent en une seule dimension aux sections $1$ et $2$, avec $\alpha = 1$,
$$
z_1 + \frac{p_1}{\gamma} + \frac{v_1^2}{2g} = z_2 + \frac{p_2}{\gamma} + \frac{v_2^2}{2g} + \Delta H ,
$$
où $\Delta H \ge 0$ est la perte de charge entre les deux sections. Voir le chapitre sur le théorème de Bernoulli et la charge totale.
:::

## Effort sur un coude de conduite

Au coude, les forces de pression à l’entrée et à la sortie agissent dans différentes directions, ce qui donne un résultat non nul. Les ancres doivent équilibrer la force exercée par le fluide sur l’ajustement.

::::teorema{#spinta-su-un-gomito titolo="Effort sur un coude de conduite"}
Considérer un coude de diamètre constant $D$ dans un plan horizontal, en faisant tourner le flux à travers l’angle $\theta$. Soit $Q$ soit le débit, $A$ la surface de section transversale, $v = \dfrac{Q}{A}$ la vitesse et $p$ la pression, qui est la même aux deux sections lorsque les pertes de charge dans le coude sont négligées. La force exercée par le courant sur le coude a une norme
$$
F = 2\,(\rho\,Q\,v + p\,A)\,\sin\frac{\theta}{2}
$$
et agit vers l’extérieur du virage le long du bissectrice de l’angle entre les deux plans de section transversale.

La formule donne directement la force que les ancres du coude doivent résister. Pour un coude $90^\circ$ de diamètre $D = 200\,\mathrm{mm}$ portant $Q = 50\,\mathrm{L/s}$ à $p = 300\,\mathrm{kPa}$, nous obtenons $\rho Q v = 79.6\,\mathrm{N}$, $pA = 9.42\,\mathrm{kN}$, et une force $F = 2 \cdot 9.50 \cdot \sin 45^\circ = 13.4\,\mathrm{kN}$ à l’angle $45^\circ$ vers l’axe d’entrée.

::schema{nodi="A,0,0,-;B,3.2,0,-;C,3.2,3.2,-" condotte="A-B-C,0.6" tratteggi="0.9,-0.6 0.9,0.6;2.6,2.2 3.8,2.2" forze="0.9 0,1.1,0,Π_1;3.2 2.2,0,-1.1,Π_2;2.4 1,1.2,-1.2,F" etichette="0.72,0.95,1;3.98,2.2,2" riferimento=0 titolo="Au coude $90^\circ$, les forces de pression aux sections d’entrée et de sortie se situent dans le volume de commande. La force $F$ sur le coude pointe vers l’extérieur du virage"}

:::dimostrazione
Choisir l’axe $x$ le long de la vitesse d’entrée et orientez l’axe $y$ de façon à ce que la vitesse de sortie ait les composantes $(v\cos\theta,\;v\sin\theta)$. Le diamètre est constant, donc la continuité donne la même vitesse $v$ aux deux sections.

Les forces de pression pointent dans le volume de commande, donnant $\vec{\Pi}_1 = pA\,(1,\,0)$ et $\vec{\Pi}_2 = -pA\,(\cos\theta,\;\sin\theta)$. Le coude est dans un plan horizontal, donc le poids tombe des deux équations de composants. Résoudre l’équation de la quantité de mouvement donne
$$
\begin{cases}
\rho Q\,(v\cos\theta - v) = pA - pA\cos\theta + R_x \\[4pt]
\rho Q\,v\sin\theta = -pA\sin\theta + R_y
\end{cases}
$$
En posant $K = \rho Q v + pA$, la première équation donne $R_x = -K\,(1 - \cos\theta)$ et la seconde $R_y = K\sin\theta$. La force sur les murs est $-\vec{R}$. Ses composants sont $\big(K(1-\cos\theta),\;-K\sin\theta\big)$ et sa norme est
$$
F = K\sqrt{(1-\cos\theta)^2 + \sin^2\theta} = K\sqrt{2 - 2\cos\theta} = 2K\sin\frac{\theta}{2} ,
$$
où l’étape finale utilise l’identité $1 - \cos\theta = 2\sin^2\dfrac{\theta}{2}$. Le rapport de ses composantes est de $\dfrac{-\sin\theta}{1-\cos\theta} = -\dfrac{1}{\tan\frac{\theta}{2}}$, donc la force fait l’angle $-\left(90^\circ - \dfrac{\theta}{2}\right)$ avec l’axe $x$. C’est le bisecteur extérieur de l’angle entre les deux plans de section.
:::
::::

:::osservazione{#peso-relativo-dei-termini titolo="Quel terme est prépondérant ?"}
Dans les tuyaux sous pression, le terme $pA$ est généralement un ou deux ordres de grandeur plus grand que $\rho Q v$, comme l’illustrent les valeurs de l’exemple $9.42\,\mathrm{kN}$ et $79.6\,\mathrm{N}$. La force sur le coude dépend donc principalement de la pression de fonctionnement. Un massif d’ancrage dimensionné à partir du seul flux de quantité de mouvement serait insuffisant.

Un jet libre a une pression de manomètre zéro le long de sa limite, ne laissant que le terme $\rho Q v$.
:::

:::osservazione{#curva-a-180 titolo="Coude à 180°"}
Pour $\theta = 180^\circ$, les deux sections d’extrémité sont parallèles à des orientations opposées, et la pression exerce des forces $\vec{\Pi}_1$ et $\vec{\Pi}_2$ point dans la même direction. Si la perte de charge dans le virage est importante, les pressions des deux sections diffèrent et la force sur le virage est
$$
F = 2\,\rho\,Q\,v + (p_1 + p_2)\,A ,
$$
dans la direction de la vitesse d’entrée. Calculer la perte à partir du coefficient de courbe $\xi$ en utilisant $\Delta H = \xi\,\dfrac{v^2}{2g}$. L’équation Bernoulli, qui donne alors $p_2 = p_1 - \gamma\,\Delta H$, est constante, et les deux sections ont la même élévation.
:::

## Réducteurs, buses et diffuseurs

Pour un montage droit avec un changement de diamètre, les deux sections sont parallèles et seule la composante axiale de l’équation de la quantité de mouvement est nécessaire.

::::teorema{#spinta-su-una-riduzione titolo="Effort sur un réducteur de conduite"}
Envisagez une section de tuyau horizontal droite dont la surface passe de $A_1$ à $A_2 < A_1$. Le débit est $Q$, les pressions de section sont $p_1$ et $p_2$, et les vitesses sont $v_1 = \dfrac{Q}{A_1}$ et $v_2 = \dfrac{Q}{A_2}$. La force que le fluide exerce sur le réducteur agit dans le sens du débit et a une norme
$$
F = p_1 A_1 - p_2 A_2 - \rho\,Q\,(v_2 - v_1) .
$$

C’est la force qui tend à éloigner le réducteur du tuyau et qui doit être transportée par les joints. Pour une réduction de $300\,\mathrm{mm}$ à $200\,\mathrm{mm}$ avec $Q = 150\,\mathrm{L/s}$ et $p_1 = 300\,\mathrm{kPa}$, l’équation de Bernoulli, donne $p_2 = 291\,\mathrm{kPa}$, et la force est $F = 11.7\,\mathrm{kN}$ en aval.

::schema{acqua="0,0.75 2.6,0.75 3.6,1.05 7,1.05 7,1.55 3.6,1.55 2.6,1.85 0,1.85" linee="0,0.75 2.6,0.75 3.6,1.05 7,1.05;0,1.85 2.6,1.85 3.6,1.55 7,1.55" frecce="0.9,1.3,2.1,1.3,v_1;5.1,1.3,6.5,1.3,v_2" tratteggi="1.6,0.5 1.6,2.1;5.8,0.8 5.8,1.8" etichette="1.6,2.4,1;5.8,2.1,2" riferimento=0 titolo="Volume de contrôle dans un réducteur, limité par la section en amont $1$ et la section en aval $2$"}

:::dimostrazione
Choisir l’axe $x$ dans la direction du flux. Les forces de pression se situent dans le volume de commande, donc $\Pi_{1x} = p_1 A_1$ et $\Pi_{2x} = -p_2 A_2$. Le tuyau est horizontal, donc le poids n’a aucun composant le long de $x$. L’équation de la quantité de mouvement donne
$$
\rho\,Q\,(v_2 - v_1) = p_1 A_1 - p_2 A_2 + R_x ,
$$
donc $R_x = \rho Q (v_2 - v_1) - p_1 A_1 + p_2 A_2$. La force sur les murs est $-R_x$, donnant l’expression indiquée. Puisque $A_1 > A_2$ et les pressions sont de même ampleur, $p_1 A_1 - p_2 A_2$ est positif et plus grand que le terme de la quantité de mouvement. La force agit donc en aval.
:::
::::

:::osservazione{#ugello titolo="Buse débouchant à l’air libre"}
À la sortie d’une buse débouchant à l’air libre, la pression relative est nulle. Le terme $\vec{\Pi}_2$ disparaît donc. La force sur la buse est alors
$$
F = p_1 A_1 - \rho\,Q\,(v_2 - v_1) ,
$$
dirigée vers l’aval. Les boulons à bride doivent résister à cette force. Déterminer d’abord le débit par l’équation de Bernoulli entre la section amont de la conduite et la sortie, où la charge rapportée à la cote de sortie se réduit à la charge cinétique.
:::

:::osservazione{#diffusore titolo="Diffuseur"}
Un diffuseur a une section transversale qui augmente progressivement et convertit la charge cinétique en hauteur de pression. Avec la diminution de la vitesse, l’équation Bernoulli, prédit une augmentation de la pression en aval. La perte locale est de $\Delta H = \xi\,\dfrac{(v_1 - v_2)^2}{2g}$, avec $\xi$ déterminé expérimentalement en fonction de l’angle d’ouverture. Pour les angles de $7^\circ$ à $10^\circ$, $\xi$ va de $0.15$ à $0.30$.

La surface et la pression augmentent dans le diffuseur, donc $p_2 A_2$ dépasse $p_1 A_1$ et la force sur le diffuseur agit **en amont**, en face de la force sur un réducteur.
:::

:::osservazione{#brusco-allargamento titolo="Élargissement brusque"}
À une expansion brutale de $A_1$ à $A_2$, le débit se sépare au bord et une aire de recirculation occupe l’aire annulaire $A_2 - A_1$. Les mesures indiquent que la pression sur cet annulaire est proche de $p_1$. Selon cette hypothèse, la force de pression totale à la face amont du volume de commande est de $p_1 A_2$. L’équation de la quantité de mouvement axiale devient
$$
\rho\,Q\,(v_2 - v_1) = (p_1 - p_2)\,A_2 .
$$
La force axiale sur l’annulaire est donc $p_1\,(A_2 - A_1)$, agissant en amont. La combinaison de cette relation avec l’équation de Bernoulli, donne la perte d’expansion Borda-Carnot, discutée dans le chapitre sur les pertes de charge distribuées et locales.
:::

:::osservazione{#biforcazioni titolo="Jonctions et partage du débit"}
À une jonction divisant le débit $Q_1$ entre les branches $Q_2$ et $Q_3$, le flux sortant de la quantité de mouvement est la somme de leurs contributions, de sorte que l’équation intégrale de la quantité de mouvement est
$$
\rho\,(Q_2\vec{v}_2 + Q_3\vec{v}_3) - \rho\,Q_1\vec{v}_1 = \vec{\Pi}_1 + \vec{\Pi}_2 + \vec{\Pi}_3 + \vec{G} + \vec{R} ,
$$
avec une force de pression pour chaque section d’écoulement, dirigée dans le volume. Cette forme s’applique à n’importe quel nombre de sections, avec continuité de jonction nécessitant $Q_1 = Q_2 + Q_3$.
:::

## Jets libres

Pour un jet libre dans l’air, la pression manométrique est nulle à sa limite et à toutes les sections. La pression force $\vec{\Pi}$ à disparaître et seul le flux de la quantité de mouvement reste.

::::teorema{#getto-su-piastra-normale titolo="Effort d’un jet sur une plaque plane perpendiculaire à l’écoulement"}
Un jet libre de l’aire $A$, vitesse $v$, et débit $Q = A\,v$ frappe une plaque plane fixe perpendiculaire à son axe, se séparant en feuilles qui coulent le long de la plaque. Ne pas tenir compte du poids du liquide dans le volume de commande, la force exercée par le jet sur la plaque agit dans la direction du jet et est
$$
S = \rho\,Q\,v = \rho\,A\,v^2 .
$$

Cette expression donne la force sur un déflecteur ou une vane heurté normalement par un jet et la force nécessaire pour maintenir la plaque en place. Pour un jet de diamètre $40\,\mathrm{mm}$ et de vitesse $10\,\mathrm{m/s}$, nous obtenons $Q = 12.6\,\mathrm{L/s}$ et $S = 126\,\mathrm{N}$.

::schema{acqua="0,1.1 4.3,1.1 4.3,1.5 0,1.5;4.1,1.5 4.3,1.5 4.3,3 4.1,3;4.1,1.1 4.3,1.1 4.3,-0.4 4.1,-0.4" solidi="4.3,-0.6 4.7,-0.6 4.7,3.2 4.3,3.2" frecce="0.5,1.3,1.7,1.3,v" forze="6 1.3,1.3,0,S" riferimento=0 titolo="Jet frappant une plaque plane perpendiculaire à son axe. La force $S$ est $\rho Q v$"}

:::dimostrazione
Choisir un volume de commande qui renferme l’extrémité du jet et les deux feuilles. Placez la section d’entrée $1$ normale sur le jet et les sections de sortie sur les feuilles. Prendre l’axe $x$ le long du jet.

La limite entière est en contact avec l’air ou avec la plaque. La pression de mesure à chaque section d’écoulement est nulle, de sorte que la pression force $\vec{\Pi}$ à disparaître. Les feuilles laissent parallèle à la plaque et perpendiculaire à $x$, de sorte que leur quantité de mouvement n’a aucun composant le long de $x$. Le poids est négligé par hypothèse. L’équation de la quantité de mouvement le long de $x$ donne
$$
0 - \rho\,Q\,v = R_x ,
$$
ou $R_x = -\rho Q v$. La force exercée par le jet sur la plaque est $-R_x = \rho Q v$, dans la direction du jet entrant.
:::
::::

::::teorema{#getto-su-piastra-inclinata titolo="Jet frappant une plaque plane inclinée"}
Un jet libre de débit $Q$ et de vitesse $v$ frappe une plaque fixe, lisse et plate à l’angle $\alpha$ de son plan, puis se divise en deux feuilles qui coulent dans des directions opposées le long de la plaque. Si le frottement sur la plaque et le poids sont négligeables, les deux nappes conservent la vitesse $v$ du jet. La force sur la plaque est normale et égale
$$
F = \rho\,Q\,v\,\sin\alpha ,
$$
et les deux débits valent
$$
Q_1 = \frac{Q}{2}\,(1 + \cos\alpha) ,
\qquad
Q_2 = \frac{Q}{2}\,(1 - \cos\alpha) .
$$

Les deux débits décrivent la façon dont le jet se divise. Ils sont faciles à mesurer en laboratoire, ce qui permet de vérifier le bilan de quantité de mouvement. Pour $\alpha = 90^\circ$, nous récupérons $F = \rho Q v$ et $Q_1 = Q_2 = \dfrac{Q}{2}$.

::schema{acqua="0,1 3.65,1 4.35,1.4 0,1.4;4.35,1.40 5.65,2.15 5.51,2.38 4.21,1.63;3.65,1.00 2.92,0.58 2.86,0.68 3.59,1.10" solidi="2.98,0.27 5.75,1.87 5.60,2.12 2.83,0.53" frecce="0.6,1.2,1.8,1.2,v" forze="5.65 0.08,0.75,-1.30,F" riferimento=0 titolo="Jet frappant une plaque inclinée à $\alpha$ vers l’axe du jet. La force est perpendiculaire à la plaque"}

:::dimostrazione
Prendre l’axe $\xi$ parallèle à la plaque, dans la direction de la feuille portant la plus grande débit, et l’axe $\eta$ normal à la plaque. Le volume de commande contient l’extrémité du jet et les deux feuilles d’eau. La pression manométrique est nulle partout sur sa limite, de sorte que les forces de pression sur les sections d’entrée et de sortie disparaissent.

Comme la plaque est lisse, sa force sur le fluide est normale à la plaque et n’a aucune composante le long de $\xi$. L’équation de la quantité de mouvement le long de $\xi$ donne alors
$$
\rho\,Q_1\,v - \rho\,Q_2\,v = \rho\,Q\,v\cos\alpha ,
$$
car la vitesse entrante fait l’angle $\alpha$ avec la plaque. Annuler $\rho v$ donne $Q_1 - Q_2 = Q\cos\alpha$. Avec la continuité, $Q_1 + Q_2 = Q$, cela donne au système
$$
\begin{cases}
Q_1 + Q_2 = Q \\[4pt]
Q_1 - Q_2 = Q\cos\alpha
\end{cases}
$$
dont la solution donne les débits déclarées. Resolution le long de $\eta$ donne
$$
0 - \big(-\rho\,Q\,v\sin\alpha\big) = R_\eta ,
$$
parce que les feuilles sortantes se déplacent parallèlement à la plaque, sans composant le long de $\eta$, alors que la vitesse entrante a le composant $-v\sin\alpha$. Ainsi, $R_\eta = \rho Q v \sin\alpha$, et la force sur la plaque a norme $\rho Q v \sin\alpha$ et agit normalement sur la plaque.
:::
::::

::::teorema{#getto-su-una-pala titolo="Jet dévié par une aube fixe"}
Un jet libre de débit $Q$ et de vitesse $v$ entre dans une palette fixe et part à l’angle $\theta$ dans sa direction d’entrée. Si le frottement est négligeable, la vitesse de sortie reste $v$ et la force exercée par le jet sur la palette comporte des composantes.
$$
F_x = \rho\,Q\,v\,(1 - \cos\theta) ,
\qquad
F_y = -\rho\,Q\,v\,\sin\theta ,
$$
et norme $F = 2\,\rho\,Q\,v\,\sin\dfrac{\theta}{2}$. Le signe moins de $F_y$ signifie que la vane est poussée en face de la direction dans laquelle le jet est dévié.

La plus grande déflexion se produit à $\theta = 180^\circ$ et donne à $F = 2\rho Q v$, deux fois la force sur une plaque plane normale au jet. C’est pourquoi les seaux à turbine Pelton ont une forme double tasse. Pour permettre le frottement, prendre $v_2 = k\,v$ avec $k$ légèrement en dessous de $1$. La force résultante est $F_x = \rho Q v\,(1 - k\cos\theta)$.

::schema{acqua="0,1 3.6,1 3.6,1.4 0,1.4;3.60,1.00 3.88,1.03 4.14,1.13 4.37,1.28 4.56,1.48 4.70,1.72 4.78,1.99 4.80,2.27 4.75,2.54 4.64,2.80 4.29,2.60 4.37,2.43 4.40,2.25 4.39,2.06 4.33,1.88 4.24,1.72 4.11,1.59 3.96,1.49 3.78,1.42 3.60,1.40" solidi="3.54,1.00 3.84,1.02 4.12,1.12 4.37,1.28 4.57,1.50 4.72,1.76 4.79,2.05 4.79,2.35 4.72,2.64 4.57,2.91 4.80,3.07 4.98,2.75 5.07,2.39 5.07,2.02 4.98,1.66 4.80,1.34 4.55,1.07 4.24,0.87 3.89,0.75 3.52,0.72" frecce="0.6,1.2,1.8,1.2,v_1;4.52,2.61,3.97,3.57,v_2" forze="5.5 0.1,1.3,-0.75,F" riferimento=0 titolo="La palette fixe dévie un jet par $\theta$. La force se déduit de la variation de quantité de mouvement"}

:::dimostrazione
Prendre l’axe $x$ en direction du jet entrant. Comme le jet est libre, la pression manométrique à la surface de commande est nulle. Le poids de la négligence, l’équation de la quantité de mouvement réduit à $\rho Q (\vec{v}_2 - \vec{v}_1) = \vec{R}$.

La vitesse d’entrée est $\vec{v}_1 = v\,(1,\,0)$ et la vitesse de sortie est $\vec{v}_2 = v\,(\cos\theta,\;\sin\theta)$, donc
$$
\begin{cases}
R_x = \rho\,Q\,v\,(\cos\theta - 1) \\[4pt]
R_y = \rho\,Q\,v\,\sin\theta
\end{cases}
$$
La force sur la palette est de $-\vec{R}$ et a donc les composantes indiqués. Sa norme est $\rho Q v \sqrt{(1-\cos\theta)^2 + \sin^2\theta} = 2\rho Q v \sin\dfrac{\theta}{2}$, selon le même calcul que pour le coude.
:::
::::

## Effort sur une vanne dans un écoulement à surface libre

Dans le cas d’un écoulement à surface libre, les sections d’écoulement sont verticales et leur distribution sous pression est hydrostatique. Ainsi, $\vec{\Pi}$ sont les forces hydrostatiques aux deux sections.

::::teorema{#spinta-su-una-paratoia titolo="Effort sur une vanne plane dans un canal rectangulaire"}
Considérer un canal rectangulaire de largeur $b$ avec un lit horizontal transportant le débit $Q$. Une vanne plane verticale change la profondeur d’écoulement de $h_1$ en amont à $h_2 < h_1$ en aval. Soient $v_1 = \dfrac{Q}{b\,h_1}$ et $v_2 = \dfrac{Q}{b\,h_2}$ soient les vitesses moyennes. La résistance au lit sur cette portée est négligeable, la force exercée par le courant sur la vanne agit en aval et égale
$$
S = \frac{\gamma\,b\,h_1^2}{2} - \frac{\gamma\,b\,h_2^2}{2} - \rho\,Q\,(v_2 - v_1) .
$$

Le mécanisme de la vanne doit résister à cette force. Il est inférieur à la force hydrostatique en amont seule parce que cette force accélère le débit. Quand le débit est inconnue, trouvez-la de l’équation Bernoulli, entre les deux sections, puisque la perte de charge sous la vanne est petite.

::schema{acqua="0,0 3,0 3,2.4 0,2.4;3,0 3.3,0 3.3,0.5 3,0.5;3.3,0 8,0 8,0.5 3.3,0.5" solidi="0,-0.5 8,-0.5 8,0 0,0;3,0.5 3.3,0.5 3.3,3.4 3,3.4" pelo="0,3,2.4,p_a;3.3,8,0.5" quote="0 0,0 2.4,h_1,-0.9" frecce="0.6,1.1,1.8,1.1,v_1;4.4,0.25,5.6,0.25,v_2" etichette="2,2.8,1;5.2,1.3,2;7.4,0.95,h_2" riferimento=0 titolo="Vanne plane dans un canal rectangulaire. Le volume de contrôle s’étend de la section en amont $1$ à la section en aval $2$"}

:::dimostrazione
Choisir le volume de commande entre la section $1$ en amont et la section $2$ en aval de la vanne, où le débit est unidimensionnel, et prendre l’axe $x$ dans la direction du débit.

La pression sur la section $1$ est hydrostatique. Sur un rectangle vertical de largeur $b$ et de profondeur $h_1$, le résultat est $\Pi_1 = \gamma\,\dfrac{h_1}{2}\,b\,h_1 = \dfrac{\gamma b h_1^2}{2}$, dirigé vers l’aval parce que les points normaux vers l’intérieur sont en aval. De même, la force en aval est $\Pi_2 = \dfrac{\gamma b h_2^2}{2}$, dirigée vers l’amont.

Le lit est horizontal et le poids est vertical, donc il n’a aucune composante le long de $x$. La résistance au lit est négligée, laissant la force de la vanne $R_x$ sur le fluide comme la seule force de paroi avec une composante le long de $x$. L’équation de la quantité de mouvement le long de $x$ donne
$$
\rho\,Q\,(v_2 - v_1) = \frac{\gamma b h_1^2}{2} - \frac{\gamma b h_2^2}{2} + R_x ,
$$
Cela donne un $R_x$ négatif, ce qui signifie que la vanne agit en amont du fluide. La force $S = -R_x$ sur la vanne est l’expression indiquée.
:::
::::

:::osservazione{#paratoia-e-spinta-idrostatica titolo="Comparaison avec la poussée hydrostatique"}
Si l’eau était au repos des deux côtés, la force nette serait la différence entre les deux forces hydrostatiques, $\dfrac{\gamma b (h_1^2 - h_2^2)}{2}$. Pour l’eau courante, soustrayez $\rho Q (v_2 - v_1)$. Ce terme est positif parce que le flux s’accélère, donc la force nette est plus petite.

Pour un canal de largeur $3\,\mathrm{m}$ avec $h_1 = 2.40\,\mathrm{m}$ et $h_2 = 0.50\,\mathrm{m}$, l’équation de Bernoulli, donne le débit $Q = 9.36\,\mathrm{m^3/s}$. Les forces hydrostatiques diffèrent par $81.1\,\mathrm{kN}$, et le terme de la quantité de mouvement est $46.3\,\mathrm{kN}$. La force $34.8\,\mathrm{kN}$ résultante sur la vanne est inférieure à la moitié de la force hydrostatique en amont $84.8\,\mathrm{kN}$.
:::

## Énergie et quantité de mouvement

Les deux équations d’équilibre dans l’hydraulique répondent à différentes questions et peuvent être utilisées ensemble pour le même débit.

:::osservazione{#energia-e-quantita-di-moto titolo="Deux bilans sur un même volume de contrôle"}
L’équation de Bernoulli est un bilan énergétique scalaire qui relie les élévations, les pressions et les vitesses. L’appliquer entre deux sections nécessite la perte de charge $\Delta H$. L’équation intégrale de la quantité de mouvement est un équilibre de force vectorielle qui inclut également la réaction et le poids de la paroi. Elle reste valable même avec une dissipation substantielle parce que le bilan de quantité de mouvement continue de se maintenir lorsque l’énergie mécanique est perdue.

Les deux soldes sont souvent appliqués en séquence. L’équation de Bernoulli donne les vitesses et les pressions requises. Le bilan de quantité de mouvement donne ensuite la force. Pour une buse, par exemple, l’équation de Bernoulli donne le débit à partir de la pression dans la conduite, puis le bilan de quantité de mouvement donne la force exercée sur les boulons de la bride.
:::

:::attenzione
L’équation de la quantité de mouvement seule ne détermine pas la perte de charge, et l’équation de Bernoulli, seule, ne détermine pas la force de paroi. Chacun contient des inconnus absents de l’autre.

À un élargissement brusque, l’application des deux équations entre les mêmes sections illustre l’effet de négliger une perte. L’équation de la quantité de mouvement avec la pression annulaire supposée donne $\dfrac{p_2 - p_1}{\gamma} = \dfrac{v_2\,(v_1 - v_2)}{g}$, alors qu’un calcul Bernoulli sans perte donnerait $\dfrac{p_2 - p_1}{\gamma} = \dfrac{v_1^2 - v_2^2}{2g}$. La différence est la perte de charge Borda–Carnot $\dfrac{(v_1 - v_2)^2}{2g}$, qui pour une expansion de $200\,\mathrm{mm}$ à $300\,\mathrm{mm}$ avec $Q = 90\,\mathrm{L/s}$ est $0.129\,\mathrm{m}$.
:::
