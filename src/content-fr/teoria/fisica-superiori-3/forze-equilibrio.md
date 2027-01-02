---
titolo: "Forces et équilibre"
sommario: "Identifier les réactions d’appui, les forces élastiques, les frottements et la tension des fils. Étudier l’équilibre sur un plan incliné et calculer des moments de forces."
---

## Réaction normale et tension

:::definizione{#vincoli titolo="Forces de liaison"}
Une **contrainte** limite les mouvements d’un corps. C’est le cas, par exemple, d’un sol sous une caisse ou d’un fil qui soutient une lampe. La force exercée sur le corps du fait de cette contrainte s’appelle la **réaction de liaison**. Sa valeur n’est pas connue à l’avance. On la détermine en combinant la deuxième loi de Newton, $\vec F_R=m\vec a$ (la résultante des forces est égale au produit de la masse par l’accélération), et la condition imposée par la contrainte, par exemple « le corps reste en contact avec le sol ».

Une surface plane exerce une **force normale** $\vec N$, perpendiculaire à la surface. En géométrie, « normale » signifie « perpendiculaire ». La lettre $N$ en italique désigne la norme de cette force, tandis que la lettre $\mathrm N$ en caractères droits est le symbole du newton, l’unité de force. En présence de frottement, la force exercée par la surface a aussi une composante **tangentielle**, parallèle à la surface. Un fil tendu exerce une force appelée **tension** $\vec T$, dirigée le long du fil vers son autre extrémité.

Sur un plan horizontal, si l’accélération verticale du corps est nulle et que seuls le poids $mg$ et la réaction normale s’exercent verticalement, respectivement vers le bas et vers le haut, la somme des composantes verticales vaut $N-mg=0$, d’où $N=mg$. Si un fil tire aussi vers le haut avec une composante verticale $T_y>0$ (l’indice $y$ désigne la composante suivant l’axe vertical), cette somme devient $N+T_y-mg=0$. On a donc $N=mg-T_y$ et la réaction normale diminue. Si une main appuie au contraire sur le corps vers le bas, sa force s’ajoute au poids et la réaction normale augmente. Dans tous les cas, on détermine la réaction normale en additionnant les composantes perpendiculaires à la surface. Sa norme n’est égale au poids que dans le premier cas.

Une surface sans **adhérence** (pas de colle ou de ventouses) peut pousser le corps mais ne peut pas le tirer, de sorte que sa force normale satisfait toujours $N\geq0$. Si la somme des forces donne $N<0$, l’hypothèse que le corps reste en contact avec la surface est fausse. À **séparation**, la force normale disparaît et le mouvement subséquent est étudié avec les forces restantes seules.
:::

::grafico{assi=0 uguale=1 poligoni="-0.7,0 0.7,0 0.7,0.8 -0.7,0.8" segmenti="-2,0,2,0" vettori="0,0.4,0,-1.5,P;0,0.4,0,1.4,N;0,0.4,1.8,1.3,T" xmin=-2.2 xmax=2.2 ymin=-1.8 ymax=1.9 titolo="La composante verticale de la tension entre dans l’équilibre normal"}

:::osservazione{#confine-equilibrio titolo="Délimiter le système avant d’écrire les équations"}
Le **système** est l’ensemble des corps étudiés, et sa limite est la droite fermée qui le sépare du reste. Les forces entre les corps à l’intérieur de la frontière sont appelées **interne**, celles exercées par des corps à l’extérieur sont appelées **externe**. Seules les forces extérieures entrent dans l’équilibre du système. En effet, chaque force interne apparaît avec son contraire (la troisième loi de Newton), et les deux annulent dans la somme.

Supposons qu’une caisse pesant $50\,\mathrm N$ supporte une charge pesant $20\,\mathrm N$, reposant sur sa base, et les deux sont au repos sur un plancher horizontal. Pour trouver la force du plancher, la caisse et la charge sont enfermées dans la même limite (figure de gauche). Les forces de contact entre la caisse et la charge sont internes. Deux poids vers le bas et une réaction externe vers le haut restent, de sorte que la force normale du plancher est $(50+20)\,\mathrm N=70\,\mathrm N$.

Pour trouver la force avec laquelle la charge presse sur la base, la charge est isolée (figure de droite). Maintenant, la limite s’écoule entre la charge et la base, de sorte que la force normale de la base est une force externe. Pour la charge isolée, la force normale de la base équilibre son poids, donc il est $20\,\mathrm N$. Sachant que le plancher *où* applique le résultat du contact nécessite également la position de la charge. Cette question exige le modèle **solide indéformable**, un corps étendu qui ne se déforme pas et pour lequel les points d’application des forces sont importants (étudié dans la dernière section).
:::

::grafico{assi=0 uguale=1 linee="-3.25,0 3.25,0" poligoni="-2.55,0 -0.55,0 -0.55,0.6 -2.55,0.6;0.55,0 2.55,0 2.55,0.6 0.55,0.6;-1.98,0.6 -1.13,0.6 -1.13,1.24 -1.98,1.24;1.12,0.6 1.97,0.6 1.97,1.24 1.12,1.24" segmenti="-2.82,-0.15, -0.27,-0.15;-0.27,-0.15,-0.27,1.47;-0.27,1.47,-2.82,1.47;-2.82,1.47,-2.82,-0.15;0.97,0.53,2.12,0.53;2.12,0.53,2.12,1.39;2.12,1.39,0.97,1.39;0.97,1.39,0.97,0.53" etichette="-2.64,1.76,caisse et charge;0.88,1.76,charge seule" xmin=-3.35 xmax=3.35 ymin=-0.4 ymax=2.17 titolo="À gauche, la limite enferme le contact. Sur la droite, le contact sépare le système de la base de la caisse."}

## Force de rappel élastique

:::teorema{#hooke titolo="Loi de Hooke"}
Un **ressort idéal** est un ressort de masse négligeable dont la force dépend seulement de la quantité de déformation. Sa **longueur naturelle** $\ell_0$ (lettre italienne « ell ») est sa longueur lorsque rien ne la tire ou ne la compresse. Soit $x$ soit la modification de la longueur de $\ell_0$, avec signe : $x>0$ si le ressort est étendu, $x<0$ s’il est compressé. La composante de la force du ressort à l’extrémité mobile est :
$$
F_e=-kx,\qquad k>0.
$$
Le nombre $k$ est la **constante du ressort** et indique combien de newtons sont nécessaires pour chaque mètre de déformation. Il est mesuré en $\mathrm{N/m}$, car le produit $kx$ doit être une force. Le signe moins signifie que la force est opposée à la déformation. Un ressort prolongé tire l’extrémité vers le dos ($F_e<0$) et un ressort comprimé le pousse vers l’extérieur ($F_e>0$), de sorte que dans les deux cas la force retourne l’extrémité vers la longueur naturelle. C’est pourquoi il est aussi appelé un **rétablissement de la force**.

La loi de Hooke est un modèle **linéaire**, c’est-à-dire que la force est directement proportionnelle à la déformation : doubler $x$ double la force. Il tient dans le **plage élastique** du ressort l’intervalle de déformations dont le ressort, une fois libéré, revient à sa longueur naturelle. Pour l’évaluer, la force externe qui maintient le ressort au repos est mesurée pour plusieurs valeurs de $x$. Cette force équilibre $F_e$, donc elle est égale à $+kx$. Le graphique de la force appliquée contre l’extension est donc une droite à travers l’origine avec **pente** $+k$, où la pente est l’augmentation de la force divisée par l’augmentation de $x$. Le graphique de la force du ressort contre $x$ a la pente opposée, $-k$.

Une masse $m$ suspendue au repos d’un ressort vertical idéal sent une force de ressort ascendant de norme $kx$ et son poids $mg$ vers le bas. Le repos nécessite $kx=mg$, donc l’extension est
$$
x=\frac{mg}{k}.
$$
Avec $m=0.40\,\mathrm{kg}$, $g=10\,\mathrm{m/s^2}$ et $k=100\,\mathrm{N/m}$, le poids est $0.40\cdot10\,\mathrm N=4\,\mathrm N$, donc $x=\dfrac{4}{100}\,\mathrm m=0.040\,\mathrm m$. Si une masse de $0.20\,\mathrm{kg}$ est ajoutée, le poids devient $6\,\mathrm N$ et la nouvelle extension est $\dfrac{6}{100}\,\mathrm m=0.060\,\mathrm m$. La différence de deux centimètres est de $\dfrac{2\,\mathrm N}{100\,\mathrm{N/m}}$, donc elle dépend uniquement du poids ajouté, tant que le ressort reste dans sa plage linéaire.

Deux ressorts sont **en série** s’ils sont reliés l’un après l’autre, et dans ce cas, chacun transmet l’ensemble de la force et les extensions ajouter. Ils sont **en parallèle** s’ils sont assis côte à côte avec leurs extrémités jointes, donc ils ont la même extension et leurs forces s’additionnent. Avec deux ressorts de $100\,\mathrm{N/m}$ et une force de $10\,\mathrm N$, en série, l’extension totale est $(0.10+0.10)\,\mathrm m=0.20\,\mathrm m$ ; en parallèle, chacun porte $5\,\mathrm N$ et l’extension est $0.05\,\mathrm m$. La force **constante équivalente**, divisée par l’extension totale, est donc $50\,\mathrm{N/m}$ en série et $200\,\mathrm{N/m}$ en parallèle.
:::

::grafico{f="100*x" punti="0.04,4,pieno;0.06,6,pieno" xmin=0 xmax=0.08 ymin=0 ymax=8.5 nomi="x (m),F (N)" titolo="Le graphique de la force appliquée donne k égal à 100 N/m"}

:::esempio{#calibrazione-molla titolo="Déterminer la raideur et la longueur à vide du ressort"}
Supposons que la longueur totale $\ell$ du ressort soit mesurée sans connaître sa longueur naturelle $\ell_0$. La déformation est alors $\ell-\ell_0$ et la force appliquée est $F=k(\ell-\ell_0)$. Le maintien du ressort étendu à $14\,\mathrm{cm}$ prend une traction de $4\,\mathrm N$, alors qu’à $18\,\mathrm{cm}$ il prend une traction de $12\,\mathrm N$. La soustraction de la relation pour la première lecture de celle pour la seconde élimine $\ell_0$ :
$$
(12-4)\,\mathrm N=k(0.18\,\mathrm m-\ell_0)-k(0.14\,\mathrm m-\ell_0)=k\,(0.18-0.14)\,\mathrm m.
$$
Donc la constante est la pente
$$
k=\frac{12-4}{0.18-0.14}\,\mathrm{N/m}=\frac{8}{0.04}\,\mathrm{N/m}=200\,\mathrm{N/m}.
$$
En première lecture, la déformation est $\dfrac{4}{200}\,\mathrm m=0.02\,\mathrm m=2\,\mathrm{cm}$, donc $\ell_0=(14-2)\,\mathrm{cm}=12\,\mathrm{cm}$. Sur le graphique de force contre la longueur totale, la droite traverse l’axe horizontal, où $F=0$, exactement à $12\,\mathrm{cm}$. Ce point est appelé le **Intercepter** horizontal.

La division de la force par la longueur totale en une seule lecture donnerait une mauvaise pente, car $0.14\,\mathrm m$ est la longueur du ressort et non sa déformation.
:::

::grafico{curve="t,2*(t-12),12,21" punti="12,0,pieno;14,4,pieno;18,12,pieno" xmin=10 xmax=22 ymin=0 ymax=19 nomi="ℓ (cm),F (N)" titolo="L’interception horizontale donne une longueur naturelle. Chaque centimètre supplémentaire de prolongation prend 2 N de plus."}

## Frottements statique et cinétique

:::teorema{#attrito titolo="Modéliser le frottement au repos et en glissement"}
Le **frottement de glissement** est la force tangentielle qu’une surface exerce sur un corps qui s’y repose et qui glisse, ou tend à glisser, au-dessus. Ce modèle est également appelé le **Modèle Coulomb**.

**frottement statique** $f_s$ s’oppose au glissement que les autres forces auraient tendance à provoquer. Sa norme prend toute valeur nécessaire pour le repos, de zéro à maximum
$$
f_{s,\max}=\mu_sN.
$$
La lettre $\mu$ est lue « mu ». Le **coefficient de frottement statique** $\mu_s$ est un nombre pur (pas d’unité) qui dépend des deux matériaux en contact. Pour un corps stationnaire, la friction nécessaire à l’équilibre est calculée en premier. Si la norme requise est au plus $\mu_sN$, le contact maintient le repos. À la limite, appelée **seuil** de glissement, $f_s=\mu_sN$ est atteint.

Avec une force normale de $50\,\mathrm N$ et $\mu_s=0.40$, la limite est $0.40\cdot50\,\mathrm N=20\,\mathrm N$. Une traction horizontale de $12\,\mathrm N$ est inférieure à $20\,\mathrm N$, de sorte qu’elle est équilibrée par $12\,\mathrm N$ de frottement statique dans la direction opposée. L’attribution de $20\,\mathrm N$ de frottement donne toujours un résultat de $(12-20)\,\mathrm N=-8\,\mathrm N$, une accélération opposée à la traction, contrairement au repos initial.

Lorsque le corps glisse, **frottement cinétique** agit, avec une norme $f_d=\mu_dN$ et une direction opposée à la glisse par rapport à la surface. Le nombre $\mu_d$ est le **coefficient de frottement cinétique**. Dans le graphique, avec la même force normale de frottement statique de $50\,\mathrm N$, correspond à la traction jusqu’à $20\,\mathrm N$. Pendant le glissement, le frottement est $15\,\mathrm N$, donc $\mu_d=\dfrac{15\,\mathrm N}{50\,\mathrm N}=0.30$. Si le corps ralentit pour se reposer, à partir de cet instant le cas statique s’applique à nouveau, de sorte que la limite $\mu_sN$ est à nouveau vérifiée avant de poursuivre le calcul. Un colis placé au repos sur un convoyeur **ceinture** se déplaçant vers la droite glisse vers la gauche par rapport à la ceinture, de sorte que le frottement sur le colis pointe vers la droite, dans la direction dans laquelle le colis se déplace par rapport au sol.
:::

::grafico{curve="t,t,0,20;t,15,0,27" punti="12,12,pieno;20,20,pieno" xmin=0 xmax=27 ymin=0 ymax=22 nomi="F (N),f (N)" titolo="Le frottement statique correspond à la traction jusqu’à 20 N. Pendant le glissement, il est 15 N ici"}

:::esempio{#trazione-obliqua titolo="Quand une traction change aussi la limite statique"}
Une caisse pèse $60\,\mathrm N$ et est assise sur une surface horizontale avec $\mu_s=0.40$. La force $F$ tire vers la droite et vers le haut et fait un angle $\alpha$ (lettre « alpha ») avec l’horizontale, avec $\cos\alpha=0.80$ et $\sin\alpha=0.60$. Dans le triangle droit avec $F$ comme hypoténus, la composante horizontal est le côté adjacent à $\alpha$, $F\cos\alpha$, et la composante vertical est le côté opposé, $F\sin\alpha$. Au repos :
- les balances de frottement horizontalement $F\cos\alpha$, de sorte que le frottement requis soit $F\cos\alpha$ ;
- verticalement $N+F\sin\alpha-60\,\mathrm N=0$, donc $N=60\,\mathrm N-F\sin\alpha$ et le frottement disponible est $\mu_s(60\,\mathrm N-F\sin\alpha)$.

À mesure que $F$ grandit, le frottement nécessaire augmente et le frottement disponible diminue. Au seuil, les deux valeurs sont égales :
$$
\begin{aligned}
F\cos\alpha&=\mu_s(60\,\mathrm N-F\sin\alpha),\\
0.80\,F&=0.40\cdot60\,\mathrm N-0.40\cdot0.60\,F,\\
(0.80+0.24)\,F&=24\,\mathrm N,\\
F&=\frac{24}{1.04}\,\mathrm N\simeq23.1\,\mathrm N.
\end{aligned}
$$
Dans la deuxième droite $\mu_s$ multiplie les deux termes, dans la troisième les termes contenant $F$ sont déplacés à gauche. À cette valeur, la force normale est $60\,\mathrm N-0.60\,F\simeq46.2\,\mathrm N$, toujours positive.

Avec une traction horizontale de la même ampleur, la force normale serait toujours égale au poids et la limite statique serait $0.40\cdot60\,\mathrm N=24\,\mathrm N$. Avant de remplacer $f_d=\mu_dN$, il est établi si la caisse est déjà coulissante ou si la demande dépasse la limite statique.
:::

::grafico{f="0.8*x;24-0.24*x" punti="23.076923,18.461538,pieno,A" etichette="26.7,27,requis;28.5,13.5,disponibles" xmin=0 xmax=41 ymin=0 ymax=33 nomi="F (N),f (N)" titolo="À A, le frottement nécessaire pour maintenir la caisse au repos atteint la limite disponible."}

:::osservazione{#attriti-piu-contatti titolo="Partage de la charge entre différents contacts"}
Si les deux coureurs d’un traîneau reposent sur des matériaux différents, chaque coureur a sa propre force normale et son propre coefficient. Avec $N_A=30\,\mathrm N$, $N_B=50\,\mathrm N$, $\mu_{s,A}=0.30$ et $\mu_{s,B}=0.50$, les deux limites statiques sont
$$
0.30\cdot30\,\mathrm N=9\,\mathrm N,\qquad 0.50\cdot50\,\mathrm N=25\,\mathrm N.
$$
Leur somme, $34\,\mathrm N$, est une borne supérieure sur la friction totale dans la direction dans laquelle on essaie de faire glisser le traîneau.

Ce contrôle concerne **translation** seul, le mouvement dans lequel toutes les parties du traîneau se déplacent de la même manière, sans rotation. Les forces de frottement sur les deux coureurs agissent à différents points, de sorte qu’ils produisent aussi des couples, qui tendent à faire tourner le traîneau, et l’équilibre peut imposer sur les deux frottements des valeurs différentes de leurs maxima. Avant de traiter le maximum total comme réalisable, on vérifie donc que les couples peuvent également annuler.
:::

## Plan incliné

:::teorema{#piano-inclinato titolo="Décomposer le poids suivant les axes"}
Un **plan incliné** est une surface plane qui fait un angle $\theta$ (lettre « theta ») avec l’horizontale. Un axe est choisi le long du plan, positif vers le bas de la pente, et un perpendiculaire au plan, positif vers l’extérieur (axe **normale extérieure**). Le poids est résolu sur ces deux axes :
- le composant (ou la projection) le long du plan est $P_\parallel=mg\sin\theta$ et pointe vers le bas de la pente ;
- le composant perpendiculaire pousse la caisse dans le plan et a une norme $P_\perp=mg\cos\theta$.

Le poids est l’hypoténuse du triangle droit formé par les deux composants. L’angle entre le poids et la normale intérieure est égal à $\theta$, car le poids est perpendiculaire à l’horizontale, la normale est perpendiculaire au plan, et deux directions tournées toutes les deux par un angle droit forment le même angle qu’avant. Par conséquent, le composant perpendiculaire, adjacent à $\theta$, contient le cosinus, et le composant le long du plan, opposé à $\theta$, contient le sinus.

Si aucune autre force perpendiculaire n’agit et que la caisse reste sur le plan, la somme des éléments perpendiculaires est $N-mg\cos\theta=0$, donc $N=mg\cos\theta$. Sans frottement, la seule force sur le plan est $mg\sin\theta$, donc $ma=mg\sin\theta$ et l’accélération en bas de la pente est $g\sin\theta$, la même pour chaque masse. Si le corps glisse avec une frottement cinétique, la friction $\mu_dN=\mu_dmg\cos\theta$ pointe vers le haut de la pente, donc $ma=mg\sin\theta-\mu_dmg\cos\theta$. La division par $m$ donne
$$
a=g(\sin\theta-\mu_d\cos\theta).
$$
Si au contraire il glisse, le frottement pointe vers le bas du plan et ajoute à la composante du poids, donc avec la descente positive $a=g(\sin\theta+\mu_d\cos\theta)$.

Pour un démarrage à partir du repos, le repos est possible si le poids de l’élément le long du plan ne dépasse pas la frottement statique maximale, c’est-à-dire si $mg\sin\theta\leq\mu_smg\cos\theta$. Pour $0\leq\theta<90^\circ$ le produit $mg\cos\theta$ est positif, donc diviser par lui la condition est équivalente à $\tan\theta\leq\mu_s$, où la **tangente** est $\tan\theta=\dfrac{\sin\theta}{\cos\theta}$. Ce contrôle est effectué avant l’utilisation de la formule cinétique. Si pour un corps déjà en train de glisser vers le bas la formule cinétique donne un résultat négatif, l’accélération pointe vers le haut de la pente, de sorte que la descente **vitesse** (la norme de la vitesse) diminue. Après l’arrêt, la frottement cinétique n’agit plus, on retourne donc à l’équilibre statique, qui décide si le corps reste au repos. Le corps ne se retourne pas automatiquement.
:::

:::esempio{#distacco-piano titolo="La projection du poids et la réaction normale sont des résultats différents"}
Un traîneau pesant $60\,\mathrm N$ glisse sur une rampe $60^\circ$ tout en restant en contact. Une force supplémentaire $F$ est perpendiculaire à la surface et pointe vers l’extérieur. Le poids a une composante normale de norme $60\cos60^\circ\,\mathrm N=60\cdot0.5\,\mathrm N=30\,\mathrm N$ pointant vers l’intérieur. Si la contrainte est maintenue, l’accélération perpendiculaire au plan est nulle, de sorte que la somme des éléments perpendiculaires est $N+F-30\,\mathrm N=0$ et
$$
N=30\,\mathrm N-F.
$$
Pour $F=18\,\mathrm N$, la rampe exerce toujours $(30-18)\,\mathrm N=12\,\mathrm N$. La séparation se produit à la limite $F=30\,\mathrm N$, où la force normale disparaît. Avec un $F$ plus grand, la formule donnerait $N<0$, une traction de la rampe vers l’intérieur, de sorte que l’hypothèse de contact n’est plus satisfaite. La projection de poids reste $30\,\mathrm N$ pour chaque valeur de $F$, tandis que la force normale change avec $F$.

Pendant le contact, la force supplémentaire est perpendiculaire à la rampe et n’a pas de projection le long de celle-ci. Si la surface est rugueuse, $F$ change encore la force tangentielle, car elle change la force normale et donc la friction $\mu_dN$.
:::

::grafico{assi=0 uguale=1 linee="-1.0,-2.14705 1.49,2.16576" vettori="0,0,0,-2,P;0,0,-0.519615,0.3;0,0,-0.34641,0.2" segmenti="0,-2,-0.866025,-1.5;0,0,-0.866025,-1.5" punti="0,0,pieno" etichette="-.65,.39,F;-.30,.38,N" xmin=-1.76 xmax=1.72 ymin=-2.37 ymax=2.46 titolo="Le long de la normale, F et N équilibrent ensemble la projection intérieure du poids."}

## Équilibre d’un point matériel

:::teorema{#equilibrio titolo="Résultante nulle"}
Un **point matériel** est un corps dont la taille est négligée, représenté par un seul point. Une particule est en **équilibre translationnel** lorsque la somme des éléments de force est nulle le long des deux axes :
$$
\sum F_x=0,\qquad \sum F_y=0.
$$
Le symbole $\sum$ (sigma majuscule) indique la somme sur toutes les forces. Par la deuxième loi, ces conditions impliquent une accélération zéro. **Équilibre statique** exige en outre que la particule soit au repos. Un **noeud** où plusieurs cordes idéales se rencontrent est traité comme une particule, et chaque corde tire le noeud dans sa propre direction, loin du noeud.

Un poids $P$ est supporté par deux cordes symétriques à l’angle $\theta$ au-dessus de l’horizontale, avec la même tension $T$. Chaque corde a une composante horizontal $T\cos\theta$ et une composante vertical $T\sin\theta$. Par symétrie, les composants horizontaux pointent dans des directions opposées et annulent. Verticalement, les deux composantes supportent le poids, donc
$$
2T\sin\theta=P,\qquad T=\frac{P}{2\sin\theta}.
$$
En $\theta=30^\circ$, nous avons $\sin30^\circ=\dfrac12$, donc $T=\dfrac{P}{2\cdot\frac12}=P$ et chaque tension équivaut à tout le poids. Alors que les cordes deviennent presque horizontales, le sinus approche de zéro, de très grandes tensions sont nécessaires pour le même support vertical.

Avec des angles inégalés, les tensions sont différentes et les deux équations sont résolues. Les sous-titres $L$ et $R$ indiquent les cordes de gauche et de droite. Pour $\theta_L=30^\circ$ et $\theta_R=60^\circ$, les relations sont
$$
\begin{aligned}
&\text{horizontal :}\quad T_L\cos30^\circ=T_R\cos60^\circ,\\
&\text{vertical :}\quad T_L\sin30^\circ+T_R\sin60^\circ=P.
\end{aligned}
$$
Comme $\cos30^\circ=\dfrac{\sqrt3}{2}$ et $\cos60^\circ=\dfrac12$, la première devient $\dfrac{\sqrt3}{2}T_L=\dfrac12T_R$, donc $T_R=\sqrt3\,T_L$. Substituer dans la seconde, avec $\sin30^\circ=\dfrac12$ et $\sin60^\circ=\dfrac{\sqrt3}{2}$, donne
$$
\frac12T_L+\sqrt3\,T_L\cdot\frac{\sqrt3}{2}=\frac12T_L+\frac32T_L=2T_L=P,
$$
donc $T_L=\dfrac P2$ et $T_R=\dfrac{\sqrt3}{2}P$. La corde la plus verticale tient la plus grande tension dans cet exemple.
:::

::grafico{assi=0 uguale=1 vettori="0,0,-0.8660,0.5,T_L;0,0,0.8660,1.5,T_R;0,0,0,-2,P" xmin=-1.7 xmax=1.7 ymin=-2.2 ymax=1.9 titolo="Les projections horizontales ont des grandeurs égales, même si les tensions diffèrent"}

:::esempio{#portata-funi titolo="Quel fil atteint le premier sa limite de résistance ?"}
Pour le nœud avec des inclinaisons de $30^\circ$ à gauche et de $60^\circ$ à droite, supposons que les tensions maximales autorisées sont $32\,\mathrm N$ pour la corde gauche et $36\,\mathrm N$ pour la droite. Le solde de force donne $T_L=\dfrac P2$ et $T_R=\dfrac{\sqrt3}{2}P$. Chaque limite donne donc une condition sur le poids :
$$
\begin{aligned}
\frac P2\leq32\,\mathrm N\quad&\Longrightarrow\quad P\leq64\,\mathrm N,\\
\frac{\sqrt3}{2}P\leq36\,\mathrm N\quad&\Longrightarrow\quad P\leq\frac{72}{\sqrt3}\,\mathrm N\simeq41.6\,\mathrm N.
\end{aligned}
$$
Pour que le noeud reste en équilibre avec les deux cordes dans leurs limites, les deux conditions se maintiennent ensemble, de sorte que le poids autorisé est le plus petit des deux maxima, $41.6\,\mathrm N$. Dans cet exemple, c’est la bonne corde, même si sa limite de traction est plus grande, qui détermine le poids autorisé, parce que sa tension augmente plus rapidement avec le poids.
:::

## Moment d’une force et équilibre d’un solide

:::definizione{#momento-equilibrio titolo="Bras de levier d’une force"}
Un corps qui peut tourner autour d’un point fixe, le **pivot**, est réglé tournant par les forces appliquées. La **ligne d’action** d’une force est la droite sur laquelle se trouve sa flèche. Le **bras moment** $b$ est la distance perpendiculaire du pivot à la ligne d’action de la force. Dans le plan, le **couple** de la force autour du pivot a une norme
$$
M=bF=rF|\sin\theta|,
$$
où $r$ est la distance entre le pivot et le point d’application et $\theta$ l’angle entre la position (le segment du pivot et le point d’application) et la force. Les deux expressions sont d’accord, car dans le triangle droit avec l’hypoténuse $r$, le bras moment est le côté opposé $\theta$, donc $b=r|\sin\theta|$. Le couple est mesuré en $\mathrm{N\cdot m}$ (newton mètres). Le couple a aussi un signe, qui indique la direction de rotation, et **dans le sens antihoraire**, en face des mains d’une horloge, est généralement pris comme positif.

Deux forces égales peuvent avoir des couples différents à peu près le même pivot, car le couple dépend de la ligne d’action. Si la droite passe par le pivot, le bras du moment est zéro et le couple est égal. Une force $20\,\mathrm N$ appliquée $0.40\,\mathrm m$ du pivot à un angle de $30^\circ$ a un bras moment $0.40\cdot\sin30^\circ\,\mathrm m=0.20\,\mathrm m$ et une norme de couple $0.20\cdot20\,\mathrm{N\cdot m}=4\,\mathrm{N\cdot m}$. Si la force était perpendiculaire au rayon, le bras du moment serait $0.40\,\mathrm m$ et le couple deux fois plus grand, $8\,\mathrm{N\cdot m}$.

Un faisceau est un corps étendu, qui peut tourner aussi bien que translater. Pour un faisceau libre dans le plan, l’équilibre statique exige à la fois le couple résultant et le couple total (la somme des couples signés) pour disparaître. Avec un couple total zéro, le faisceau est en **équilibre rotationnel**. Un **couple** se compose de deux forces égales et opposées le long de droites parallèles distinctes. Un couple donne zéro résultat, mais ses deux couples ont le même signe et ajouter.

Un **levier** est une barre rigide qui tourne autour d’un pivot, également appelé le **point d’appui**. Le pivot exerce une réaction sur le levier, généralement inconnue. Lorsque les couples sont calculés au sujet du pivot, cette réaction a un bras à zéro moment et n’apparaît pas dans l’équation de couple. Le bilan de force est ensuite utilisé pour calculer cette réaction. Un **charnière** est un pivot fixe qui permet au faisceau attaché de tourner, et sa réaction a généralement une composante horizontal et vertical. Le poids d’un corps étendu agit à son **centre de gravité**, qui pour une barre de **uniforme**, avec sa masse répartie uniformément sur toute sa longueur, est le point médian. Le poids du levier peut être ignoré lorsqu’il est négligeable par rapport aux autres forces, ou, pour l’équation de couple autour du pivot, lorsque sa ligne d’action passe par le pivot. Dans le second cas, le poids entre toujours dans l’équilibre de force et donc la réaction de pivot.
:::

::grafico{assi=0 uguale=1 segmenti="0,0,4,0;0,0,1,-1.73205;1,-1.73205,4,0" vettori="4,0,5.73205,1,F" punti="0,0,pieno,O;1,-1.73205,pieno,H" xmin=-0.4 xmax=6.2 ymin=-2.1 ymax=1.5 titolo="OH est perpendiculaire à la ligne d’action, c’est donc le bras moment"}

:::esempio{#momento-coordinate titolo="Calculer le moment d’une force à partir de ses composantes algébriques"}
Le **point de référence** est le point sur lequel les couples sont calculés (pour un levier, c’est généralement le pivot). Avec le point de référence à l’origine, les axes pointant vers la droite et vers le haut, et antihoraires positifs, une force avec les composantes $(F_x;F_y)$ appliqués au point $(x;y)$ a un couple
$$
M_O=xF_y-yF_x.
$$
Le premier produit est la contribution de la composante verticale, dont le bras moment est la distance horizontale $x$. Pour $x>0$ et $F_y>0$, la rotation est antihoraire et la contribution est positive. Le second produit provient de la composante horizontale, dont le bras moment est $y$. Une force horizontale positive appliquée au-dessus du point de référence tend à tourner dans le sens horaire, ce qui donne le signe moins.

Pour $\vec r=(0.20;0.10)\,\mathrm m$, la position du point d’application et $\vec F=(-4;6)\,\mathrm N$ les deux contributions sont positives :
$$
M_O=\bigl(0.20\cdot6-0.10\cdot(-4)\bigr)\,\mathrm{N\cdot m}=(1.2+0.4)\,\mathrm{N\cdot m}=+1.6\,\mathrm{N\cdot m}.
$$
Changer le signe d’une composante force change le signe de la contribution correspondante.
:::

:::esempio{#coppia-forze titolo="Un couple garde le même couple à un point différent"}
Une force vers le bas de $10\,\mathrm N$ agit au point $O$ à la coordonnée $x=0$, et une force vers le haut égale agit au point $B$ à $x=0.60\,\mathrm m$. Le résultat est $(-10+10)\,\mathrm N=0$.
- Si le point de référence est $O$, la force à $O$ a un bras à zéro moment. Seule la force à $B$ contribue, vers le haut à droite du point de référence, et le couple est $+10\cdot0.60\,\mathrm{N\cdot m}=+6\,\mathrm{N\cdot m}$.
- Si le point de référence est le point médian $C$, chaque force a un bras moment de $0.30\,\mathrm m$. La force à $O$ pointe vers la gauche de $C$ et celle à $B$ pointe vers la droite de $C$, donc les deux tournent dans le sens antihoraire et contribuent à $+10\cdot0.30\,\mathrm{N\cdot m}=+3\,\mathrm{N\cdot m}$. La somme reste $+6\,\mathrm{N\cdot m}$.

Déplacer le point de référence d’une distance $d$ vers la droite, la coordonnée de chaque point par rapport au nouveau point de référence devient $x-d$. Chaque couple $xF_y$ devient donc $(x-d)F_y=xF_y-dF_y$, et le couple total change de $-d\sum F_y$. Le changement est proportionnel au résultat et disparaît lorsque le résultat est zéro. Si au contraire une seule des deux forces est maintenue, le résultat n’est pas zéro et changer le point de référence change le couple.
:::

::grafico{assi=0 uguale=1 linee="-0.32,0 2.02,0" vettori="0,0,0,-0.9,F;1.8,0,1.8,0.9,F" punti="0,0,pieno;0.9,0,pieno;1.8,0,pieno" etichette="-.14,.24,O;.81,.27,C;1.68,-.27,B" xmin=-.55 xmax=2.34 ymin=-1.14 ymax=1.16 titolo="Les forces pointent dans des directions opposées. À propos de C, les deux produisent une rotation dans le sens antihoraire."}

:::esempio{#appoggi-limite titolo="Vérifier que les deux supports peuvent fournir leurs réactions"}
Une planche uniforme de longueur $3\,\mathrm m$ et de poids $60\,\mathrm N$ repose sur le point A à $x=0$ et sur le point B à $x=2\,\mathrm m$. Un **un simple soutien** pousse la planche vers le haut mais ne la maintient pas, comme la force normale d’une surface. Comme la planche est uniforme, son poids se situe à son point médian, à $x=1.5\,\mathrm m$. Une charge supplémentaire $Q$ est appliquée à $x=3\,\mathrm m$.

On calcule les moments par rapport au premier appui, car le bras de levier de la réaction $N_A$ est nul. Les distances et les forces sont exprimées en unités, en mètres et en newtons du Système international (SI). $N_B$ vers le haut à $2\,\mathrm m$ donne $+2N_B$, le poids à $1.5\,\mathrm m$ donne $-60\cdot1.5$ et $Q$ à $3\,\mathrm m$ donne $-3Q$. Le couple total est de zéro, donc
$$
2N_B=60\cdot1.5+3Q,\qquad N_B=\frac{90+3Q}{2}.
$$
L’équilibre vertical donne $N_A+N_B-60\,\mathrm N-Q=0$, donc $N_A=60\,\mathrm N+Q-N_B$.

| Charge finale (N) | Réaction A (N) | Réaction B (N) |
| ---: | ---: | ---: |
| 0 | 15 | 45 |
| 20 | 5 | 75 |
| 30 | 0 | 90 |

La charge supplémentaire décharge le support A (il réduit $N_A$) même si le poids total augmente. La raison en est que $Q$ se trouve au-delà de B et a tendance à faire tourner la planche autour de B, soulevant la fin à A. Pour $Q>30\,\mathrm N$, les deux équations donneraient $N_A<0$, une force vers le bas, qu’un support simple ne peut fournir. Le contact à A s’ouvre et la planche peut tourner autour de B.
:::

::grafico{assi=0 uguale=1 linee="-0.16,0 3.26,0" poligoni="-0.18,-.32 0,0 .18,-.32;1.82,-.32 2,0 2.18,-.32" vettori="0,0,0,.32,N_A;2,0,2,1.92,N_B;1.5,0,1.5,-1.92,P;3,0,3,-.32,Q" punti="0,0,pieno;1.5,0,pieno;2,0,pieno;3,0,pieno" etichette="-.13,-.53,A;1.88,-.53,B" xmin=-.58 xmax=3.56 ymin=-2.26 ymax=2.24 titolo="Pour Q = 10 N, A exerce 10 N et B exerce 60 N. Le poids de la planche agit au centre."}
