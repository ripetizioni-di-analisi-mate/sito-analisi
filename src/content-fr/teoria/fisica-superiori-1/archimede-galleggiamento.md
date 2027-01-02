---
titolo: "Principe d’Archimède et flottabilité"
sommario: "Relier la poussée d’Archimède au volume immergé et calculer le poids apparent. Étudier l’effet de la masse volumique, déterminer la charge maximale et analyser l’équilibre d’un corps maintenu immergé."
---

## Principe d’Archimède

:::osservazione{titolo="Grandeurs et unités utilisées dans ce chapitre"}
Un **fluide** est une substance qui peut s’écouler et qui prend la forme du récipient qui la contient. Les liquides, comme l’eau et l’huile, et les gaz, comme l’air, sont des fluides. Un fluide est *au repos* quand il ne bouge pas. La **surface libre** d’un liquide est la surface de ce liquide en contact avec l’air.

- Une **force** est une poussée ou une traction. Elle se mesure en newtons, de symbole $\mathrm N$. Le **poids** d’un corps est la force avec laquelle la Terre l’attire vers le bas. On le note $P$.
- La lettre $g$ désigne le poids en newtons d’un kilogramme de matière. Au voisinage de la surface terrestre, cette valeur est d’environ $9.8\,\mathrm{N/kg}$. Dans les exemples de ce chapitre, on l’arrondit à $10\,\mathrm{N/kg}$. Le poids d’un corps de masse $m$ vaut $P=mg$. Un corps de $3\,\mathrm{kg}$ pèse donc $30\,\mathrm N$.
- Le litre, symbole $\mathrm L$, est une unité de volume. Un litre est un décimètre cube, soit $1000\,\mathrm{cm^3}$ et $1\,\mathrm L=0.001\,\mathrm m^3$.
- La **masse volumique** d’un matériau est le rapport de sa masse à son volume. On la note à l’aide de la lettre grecque $\rho$, qui se lit « rho ». L’eau a une masse volumique de $1000\,\mathrm{kg/m^3}$, c’est-à-dire $1\,\mathrm{kg/L}$. Un litre d’eau a donc une masse de $1\,\mathrm{kg}$ et pèse $10\,\mathrm N$.
- La **Pression** est le rapport de la force pressante à l’aire de la surface sur laquelle elle s’exerce. Elle se mesure en pascals, de symbole $\mathrm{Pa}$. Une pression de $1\,\mathrm{Pa}$ correspond à une force de $1\,\mathrm N$ exercée sur une surface de $1\,\mathrm m^2$. Mille pascals valent un kilopascal, soit $\mathrm{kPa}$. Dans un liquide au repos de masse volumique $\rho$, la pression augmente avec la profondeur. Quand on descend d’une distance $h$, elle augmente de $\rho g h$ (voir le chapitre sur la pression dans les fluides). Dans l’eau, chaque mètre de profondeur supplémentaire augmente la pression de $1000\cdot10\cdot1\,\mathrm{Pa}=10000\,\mathrm{Pa}$.
:::

::::teorema{#archimede titolo="Le poids du liquide déplacé"}
Un corps immergé dans un fluide au repos subit de la part de celui-ci une force dirigée vers le haut, appelée **poussée d’Archimède** et notée $F_A$.

La poussée d’Archimède résulte des forces de pression. Le fluide presse sur toute la partie immergée de la surface du corps. Comme la pression augmente avec la profondeur, le fluide presse plus fort sur les parties inférieures du corps que sur les parties supérieures. La somme de toutes ces forces de pression est appelée la **résultante**. Elle est donc dirigée vers le haut.

Le **principe d’Archimède** indique que l’intensité de la poussée d’Archimède, c’est-à-dire sa valeur sans direction, équivaut au poids du fluide déplacé. Le fluide déplacé est le fluide qui occuperait l’espace où se trouve maintenant la partie immergée du corps.

Le volume de la partie immergée est appelé **volume immergé** et est écrit $V_i$. C’est le volume duquel le corps exclut le fluide. La masse volumique du fluide est écrite $\rho_f$, où la petite lettre $f$ représente «fluide». Le liquide déplacé a la masse $\rho_f V_i$ et le poids $\rho_f V_i\,g$. Si la masse volumique du fluide et $g$ sont uniformes, c’est-à-dire qu’ils ont la même valeur à chaque point, la poussée d’Archimède est donc de
$$
F_A=\rho_f gV_i.
$$
La poussée d’Archimède de l’air sur la partie exposée, qui est la partie de la caisse située à l’extérieur du liquide, est négligée lorsqu’elle est faible par rapport à la poussée d’Archimède du liquide. Un litre d’air pèse environ $0.012\,\mathrm N$, tandis qu’un litre d’eau pèse $10\,\mathrm N$.

:::dimostrazione
Avant que le corps soit inséré, l’espace que la partie immergée occupera est plein de liquide. Deux choses agissent sur cette portion de fluide : son poids, qui pointe vers le bas, et les forces de pression du fluide environnant. Ce fluide est stationnaire, de sorte que les forces de pression sur sa surface équilibrent son poids. Leur résultat se situe donc vers le haut et a une norme égale au poids de la portion.

Si le volume atteint la surface libre, on utilise la pression par rapport à la pression atmosphérique, c’est-à-dire la pression mesurée à partir de la pression de l’air au-dessus du liquide. Cette pression relative est nulle à la surface libre, donc il n’y a pas de force à compter de ce côté.

En pensée, la portion de fluide est maintenant remplacée par un corps dont la partie immergée a la même forme. La pression à un point du fluide environnant dépend de la profondeur du point, qui est resté le même. Comme les pressions sur la surface mouillée sont les mêmes, la force de pression qui en résulte est celle qui supporte le fluide remplacé. La poussée d’Archimède sur le corps équivaut donc au poids de ce fluide.

Cela montre pourquoi la masse volumique du fluide entre dans le calcul. Le matériau dont le corps est fait n’apparaît pas dans la formule.
:::
::::

:::esempio{titolo="Différence de pression entre les deux faces d’un prisme"}
Un prisme est un solide avec deux faces parallèles égales, appelées bases, comme une boîte. Un prisme vertical entièrement dans l’eau de masse volumique $1000\,\mathrm{kg/m^3}$ a ses deux bases horizontales de la zone $A=0.02\,\mathrm m^2$ et de la hauteur $h=0.3\,\mathrm m$. Prendre $g=10\,\mathrm{N/kg}$.

La base inférieure est $0.3\,\mathrm m$ plus profonde que la base supérieure. La pression $p_2$ sur la base inférieure est donc supérieure à la pression $p_1$ sur la face supérieure par
$$
p_2-p_1=\rho_f g h=1000\cdot10\cdot0.3\,\mathrm{Pa}=3000\,\mathrm{Pa}.
$$
L’eau pousse la base inférieure vers le haut avec la force $p_2A$ et la base supérieure vers le bas avec la force $p_1A$. Les forces sur les faces latérales sont horizontales et équilibrées, car à chaque profondeur l’eau presse avec la même pression de tous les côtés.
$$
F_A=p_2A-p_1A=(p_2-p_1)A=(3000\,\mathrm{Pa})(0.02\,\mathrm m^2)=60\,\mathrm N.
$$
Le volume du prisme est $Ah=0.02\,\mathrm m^2\cdot0.3\,\mathrm m=0.006\,\mathrm m^3$, ou $6\,\mathrm L$. Six litres d’eau pèsent en effet soixante newtons, comme le dit le principe d’Archimède.

Dans la figure, la droite horizontale est la surface de l’eau et les deux flèches sont les forces $p_1A$ et $p_2A$ sur les bases.
:::

::grafico{assi=0 uguale=1 linee="-2,2 4,2" poligoni="0,0 2,0 2,1.5 0,1.5" vettori="1,1.9,1,1.5,;1,-1.35,1,0,p₂ A" etichette="2.8,0.75,h;1.25,1.7,p₁ A" xmin=-3 xmax=5 ymin=-2 ymax=3 titolo="Prisme immergé. La force sur la face inférieure est plus grande. Les flèches ne montrent que les composantes verticales"}

:::esempio{titolo="Abaisser un prisme sans le tourner"}
Translater un corps signifie le déplacer sans le tourner. Dans l’exemple du prisme de la hauteur $0.3\,\mathrm m$, les deux faces horizontales se trouvent, par exemple, à des profondeurs de $0.15\,\mathrm m$ et $0.45\,\mathrm m$. Au-dessus de la pression à la surface libre, les augmentations de $\rho_f g h$ sont respectivement de $1000\cdot10\cdot0.15\,\mathrm{Pa}=1500\,\mathrm{Pa}$ et $1000\cdot10\cdot0.45\,\mathrm{Pa}=4500\,\mathrm{Pa}$.

La diminution du prisme par $0.20\,\mathrm m$ amène les faces à des profondeurs de $0.35\,\mathrm m$ et $0.65\,\mathrm m$. L’abaissement ajoute $1000\cdot10\cdot0.20\,\mathrm{Pa}=2000\,\mathrm{Pa}$ aux deux lectures, qui deviennent $3500\,\mathrm{Pa}$ et $6500\,\mathrm{Pa}$. La différence de pression entre les deux faces est de $\Delta p_1$ avant l’abaissement et de $\Delta p_2$ après. La lettre grecque $\Delta$, delta, indique une différence.
$$
\begin{aligned}
\Delta p_1&=4500\,\mathrm{Pa}-1500\,\mathrm{Pa}=3000\,\mathrm{Pa},\\
\Delta p_2&=6500\,\mathrm{Pa}-3500\,\mathrm{Pa}=3000\,\mathrm{Pa}.
\end{aligned}
$$
La pression augmente à la même vitesse dans tout le liquide, c’est-à-dire chaque mètre de profondeur supplémentaire ajoute toujours $10000\,\mathrm{Pa}$. Tant que l’objet entier reste mouillé, les pressions aux faces supérieure et inférieure augmentent donc de la même quantité et leur force verticale nette garde la même norme.

Ce raisonnement repose sur la masse volumique uniforme du liquide et la rigidité du prisme. Un corps est rigide lorsqu’il ne change ni sa forme ni son volume. Pour un corps qui compresse, la distance entre les faces et le volume submergé diminue sur le chemin du bas, et la poussée d’Archimède avec eux.

Dans le graphique, la droite donne la pression manométrique, en kilopascals, à chaque profondeur. Les points A, B, C et D sont les quatre faces.

::grafico{f="10*x" punti="0.15,1.5,pieno,A;0.45,4.5,pieno,B;0.35,3.5,pieno,C;0.65,6.5,pieno,D" xmin=0 xmax=0.78 ymin=0 ymax=8 nomi="profondeur (m),p_rel (kPa)" titolo="Les faces se trouvent d’abord en A et B, puis en C et D après la descente. La différence de pression reste de 3 kPa."}
:::

## Volume immergé et problèmes inverses

:::osservazione{#inverse titolo="Identifier le volume qui déplace le fluide"}
Le volume extérieur $V$ d’un corps est l’espace clos par sa surface extérieure, y compris les cavités éventuelles. Un corps est étanche lorsque le liquide ne peut pas entrer dans celui-ci.

- Pour un corps rigide et étanche, entièrement submergé, la partie immergée occupe son volume extérieur, donc $V_i=V$.
- Un corps partiellement submergé a $V_i<V$.
- Une boîte creuse, qui est vide à l’intérieur, est scellée quand elle est fermée de sorte que l’eau reste dehors. Pour une boîte creuse scellée, le volume extérieur immergé est utilisé, cavité incluse, parce que le liquide est également exclu de la cavité.
- Si une ouverture permet l’eau dans une partie de la cavité, le liquide qui entre n’est plus exclu de ce volume.

Un problème inverse donne la poussée d’Archimède et demande le volume immergé ou la masse volumique du fluide. La formule $F_A=\rho_f gV_i$, qui divise les deux côtés par $\rho_f g$, donne
$$
V_i=\frac{F_A}{\rho_f g}.
$$
Pour une poussée d’Archimède de $72\,\mathrm N$ dans l’huile de masse volumique $800\,\mathrm{kg/m^3}$ avec $g=10\,\mathrm{N/kg}$, le volume déplacé est $\dfrac{72}{800\cdot10}\,\mathrm m^3=0.009\,\mathrm m^3$. C’est $9\,\mathrm L$, parce que $1\,\mathrm L=10^{-3}\,\mathrm m^3$. Si une partie du corps émerge, la poussée d’Archimède ne suffit pas pour déterminer le volume total.

Lorsque la poussée d’Archimède et le volume immergé sont connus, la division par $gV_i$ donne plutôt la masse volumique du fluide. Avec les mêmes données
$$
\rho_f=\frac{F_A}{gV_i}=\frac{72}{10\cdot0.009}\,\mathrm{kg/m^3}=800\,\mathrm{kg/m^3}.
$$

Un récipient à débordement a un trou de sortie dans son côté. Lorsqu’un corps est immergé, le niveau augmente, et le liquide au-dessus de la sortie s’écoule et est recueilli dans un deuxième récipient. Le volume recueilli est égal au volume déplacé si le liquide est déjà à la sortie avant immersion. Si le niveau initial est inférieur, une partie du volume déplacé remplit l’espace jusqu’à la sortie. Pour trouver le volume submergé, on ajoute le volume nécessaire pour atteindre la sortie et l’eau recueillie.
:::

:::esempio{titolo="Une cavité étanche et une cavité remplie de liquide"}
Deux coquilles du même type ont un volume externe de $5\,\mathrm L$ et une cavité de $3\,\mathrm L$. Le matériau de la coque, c’est-à-dire le matériau de chaque coque, est donc $5\,\mathrm L-3\,\mathrm L=2\,\mathrm L$. Ils sont complètement submergés dans l’eau, avec $\rho_f=1\,\mathrm{kg/L}$ et $g=10\,\mathrm{N/kg}$.

La coque scellée a sa cavité pleine d’air et exclut tout $5\,\mathrm L$. La deuxième coquille a des ouvertures, et à l’équilibre sa cavité est pleine d’eau reliée au liquide environnant. La poussée d’Archimède de cette coque provient donc du $2\,\mathrm L$ occupé par le matériau de la coque. Chaque litre de fluide déplacé procure une poussée de $10\,\mathrm N$. Les deux poussées d’Archimède sont respectivement $50\,\mathrm N$ et $20\,\mathrm N$.

Le résultat pour la coquille ouverte suppose que l’eau à l’intérieur reste une partie du liquide environnant. En physique, un système est l’ensemble des corps dont les forces sont ajoutées. Si un système est défini comme incluant à la fois la coque et l’eau à l’intérieur, la surface sur laquelle les forces de pression sont calculées change et le poids de l’eau interne est ajouté au poids du système. La balance reste constante, à condition que le poids et la surface de contact se réfèrent au même système.

::grafico{assi=0 uguale=1 linee="-0.5,3 7.5,3;0,0 3,0 3,2 0,2 0,0;5.32,2 4,2 4,0 7,0 7,2 5.68,2;5.32,2 5.32,1.58 4.4,1.58 4.4,0.42 6.6,0.42 6.6,1.58 5.68,1.58 5.68,2" poligoni="0.4,0.42 2.6,0.42 2.6,1.58 0.4,1.58" etichette="1.5,1,air;5.5,1,eau;5.5,2.35,ouverture" xmin=-0.65 xmax=7.63 ymin=-0.55 ymax=3.3 titolo="Les cavités ont le même volume. La cavité ouverte est reliée au liquide environnant."}
:::

## Poids apparent

:::teorema{#apparente titolo="Tension mesurée par un dynamomètre"}
Un dynamomètre à ressort mesure une force en newtons. Lorsqu’un corps est suspendu à un dynamomètre par un fil, celui-ci le tire vers le haut avec une force $T$ appelée tension. Le dynamomètre indique la valeur de $T$.

Considérons un corps suspendu à un dynamomètre placé au-dessus de lui, immobile et immergé sans autre contact. Trois forces agissent sur le corps.

- Le poids $P$ pointe vers le bas.
- La tension $T$ de la corde pointe vers le haut.
- La poussée d’Archimède $F_A$ pointe vers le haut.

Le corps est stationnaire, donc les forces vers le haut et l’équilibre de la force vers le bas et $T+F_A=P$. La lecture est $T=P-F_A$, à condition que la corde reste tendue. La lecture dans ces conditions s’appelle **poids apparent**. Le poids gravitationnel $P$ est inchangé car la masse du corps et $g$ sont les mêmes à l’intérieur et à l’extérieur du liquide.

Si un solide pèse $90\,\mathrm N$ en négligeant la poussée de l’air et si le dynamomètre indique $60\,\mathrm N$ lorsque le solide est entièrement immergé dans l’eau, la poussée d’Archimède vaut $F_A=P-T=90\,\mathrm N-60\,\mathrm N=30\,\mathrm N$. La différence $P-T$ est également appelée la perte apparente de poids.

Les deux lectures donnent la masse volumique du solide. Soit $\rho_c$ soit la masse volumique du corps, où la lettre $c$ représente le «corpo», italien pour le corps, et que $V$ soit son volume. La masse du solide est $\rho_cV$. Le poids du solide et la perte apparente sont respectivement $\rho_c Vg$ et $\rho_f Vg$. La division du premier par le second donne
$$
\frac{P}{P-T}=\frac{\rho_c Vg}{\rho_f Vg}=\frac{\rho_c}{\rho_f},
\qquad
\frac{\rho_c}{\rho_f}=\frac{90}{30}=3.
$$
Le solide a trois fois la masse volumique de l’eau, c’est-à-dire $3000\,\mathrm{kg/m^3}$. Le même volume $V$ apparaît dans le poids et dans la poussée d’Archimède et s’annule parce que l’immersion est complète, et donc $V_i=V$.
:::

:::osservazione{#reazione-bilancia titolo="Force transmise au récipient"}
Un récipient contenant de l’eau est posé sur une balance. Un corps maintenu par un support indépendant est immergé sans toucher le récipient ni déverser d’eau. L’eau pousse sur le corps avec la force $F_A$. La troisième loi de Newton, le principe d’action et de réaction, stipule que si un corps exerce une force sur un second corps, le second exerce sur le premier une force de même ampleur et de même direction. Par cette loi, le corps exerce une force égale vers le bas sur l’eau. L’échelle mesure donc une force qui est $F_A$ supérieure à sa lecture avec le corps hors du liquide.

Si l’échelle affiche la masse, la lecture augmente de $\Delta m=\dfrac{F_A}{g}$. Avec une poussée d’Archimède de $3\,\mathrm N$ et $g=10\,\mathrm{N/kg}$, la lecture augmente de $\dfrac{3}{10}\,\mathrm{kg}=0.3\,\mathrm{kg}$. Le poids de l’eau et du récipient est resté le même. Le support externe porte la partie du poids du corps que la poussée d’Archimède ne équilibre pas, c’est-à-dire $P-F_A$.
:::

:::esempio{titolo="Lecture du dynamomètre jusqu’à ce que le fil se détende"}
Un corps pèse $45\,\mathrm N$ et a un volume externe de $5\,\mathrm L$. Elle est progressivement submergée dans l’eau, avec $\rho_f=1\,\mathrm{kg/L}$ et $g=10\,\mathrm{N/kg}$. Chaque litre immergé déplace $1\,\mathrm{kg}$ d’eau et augmente la poussée d’Archimède de $10\,\mathrm N$. L’indication $T=P-F_A$ du dynamomètre diminue donc de $10\,\mathrm N$ par litre supplémentaire immergé.

La valeur de lecture atteint zéro lorsque la poussée d’Archimède est $45\,\mathrm N$, ce qui se produit à $V_i=4.5\,\mathrm L$. Dans le graphique, le point A est le corps entièrement hors de l’eau et le point B est le corps avec $4.5\,\mathrm L$ submergé.

L’application de la même formule à $5\,\mathrm L$ donnerait $45\,\mathrm N-50\,\mathrm N=-5\,\mathrm N$. Le signe négatif montre que l’immersion complète nécessite une force vers le bas de $5\,\mathrm N$ pour maintenir l’équilibre. Un dynamomètre placé au-dessus du corps ne peut le tirer que vers le haut. Son fil se détend donc. Une autre contrainte, par exemple une corde fixée au fond, est nécessaire pour maintenir le corps plus loin sous l’eau.

::grafico{linee="0,45 4.5,0" punti="0,45,pieno,A;4.5,0,pieno,B" xmin=0 xmax=6 ymin=0 ymax=52 nomi="Vᵢ (L),tension (N)" titolo="La droite se termine à 4,5 L, où la corde se relâche. Aux volumes submergés plus grands, il ne peut pas maintenir l’équilibre."}
:::

:::osservazione{titolo="Quand il faut aussi tenir compte de la poussée de l’air"}
Lorsqu’un corps stationnaire de volume $V$ est pesé dans l’air, l’échelle lit $T_\mathrm{air}=P-\rho_\mathrm{air} Vg$. Dans l’eau, avec le corps entièrement submergé et sans contacts, il lit $T_\mathrm{eau}=P-\rho_\mathrm{eau}Vg$. Les sous-titres «aria» et «acqua» sont les mots italiens pour l’air et l’eau. La soustraction de la deuxième lecture de la première annule le poids $P$. La différence entre les valeurs est donc de
$$
T_\mathrm{air}-T_\mathrm{eau}=(\rho_\mathrm{eau}-\rho_\mathrm{air})Vg.
$$
Pour un volume $0.005\,\mathrm m^3$, avec $g=10\,\mathrm{N/kg}$ et des masses volumiques d’eau et d’air de $1000$ et $1.2\,\mathrm{kg/m^3}$, respectivement, la différence est de
$$
(1000-1.2)\cdot0.005\cdot10\,\mathrm N=49.94\,\mathrm N.
$$
La poussée exercée par l’eau seule vaut $1000\cdot0.005\cdot10\,\mathrm N=50\,\mathrm N$. L’écart de $0.06\,\mathrm N$ entre ces deux valeurs correspond à la poussée de l’air, soit $1.2\cdot0.005\cdot10\,\mathrm N$.

La résolution d’un instrument est la plus petite différence que l’instrument distingue. Une échelle avec une résolution de $1\,\mathrm N$ ne peut pas distinguer l’écart de $0.06\,\mathrm N$. Dans une mesure qui distingue les centièmes d’un nouveauton, attribuant toute la différence à la poussée d’Archimède de l’eau introduit plutôt une différence visible.
:::

## Flottaison libre

:::teorema{#galleggiamento titolo="La poussée d’Archimède équilibre le poids"}
Un corps flotte librement lorsqu’il est au repos dans le liquide sans cordes et sans supports. Un corps flottant au repos, soumis uniquement à son poids vers le bas et à la poussée d’Archimède vers le haut, vérifie
$$
F_A=P.
$$
La poussée d’Archimède croît avec le volume immergé et atteint sa plus grande valeur $\rho_f gV$ lorsque le volume entier $V$ du corps est immergé. En comparant le poids à cette poussée maximale, on distingue trois cas.

- Si le poids est inférieur à la poussée d’Archimède pour une immersion complète, le corps flotte avec une partie de celui-ci au-dessus de la surface. Le volume immergé est celui pour lequel la poussée d’Archimède équilibre le poids.
- Si le poids dépasse la poussée d’Archimède maximale, aucun volume immergé ne équilibre le corps, car $V_i$ est au plus $V$. Le corps coule.
- Si les deux forces correspondent exactement à l’immersion complète, le corps reste suspendu, au repos et complètement immergé, dans un fluide uniforme idéal, c’est-à-dire un fluide de même masse volumique à chaque profondeur.

Un bateau de poids $5000\,\mathrm N$ subit, lorsqu’il flotte, une poussée d’Archimède de $5000\,\mathrm N$. Dans l’eau douce de masse volumique $1000\,\mathrm{kg/m^3}$, le volume immergé est $\dfrac{5000}{1000\cdot10}\,\mathrm m^3=0.5\,\mathrm m^3$. L’eau de Denser donne la même force pour un volume déplacé plus petit. Dans l’eau de mer, qui a une masse volumique d’environ $1025\,\mathrm{kg/m^3}$, le volume immergé est $\dfrac{5000}{1025\cdot10}\,\mathrm m^3\approx0.49\,\mathrm m^3$. Dans cette comparaison, le poids est fixé et le volume immergé s’ajuste.
:::

:::esempio{titolo="Trois blocs du même volume"}
Trois blocs rigides de volume $3\,\mathrm L$ sont libérés du repos alors qu’ils sont entièrement immergés dans l’eau, loin du fond et sans cordes attachées. L’air au-dessus de la surface a des effets négligeables. Chaque bloc déplace $3\,\mathrm L$ d’eau, c’est-à-dire $3\,\mathrm{kg}$. Avec $g=10\,\mathrm{N/kg}$, la poussée d’Archimède initiale est $30\,\mathrm N$ pour chaque bloc. Les résultats diffèrent selon la comparaison de leur poids $P=mg$ avec ceux de $30\,\mathrm N$.

| Masse | Poids | Résultat dans le modèle idéal |
| --- | --- | --- |
| $2.1\,\mathrm{kg}$ | $21\,\mathrm N$ | Se lève et flotte à la surface. |
| $3.0\,\mathrm{kg}$ | $30\,\mathrm N$ | Reste en équilibre pendant qu’il est submergé. |
| $3.6\,\mathrm{kg}$ | $36\,\mathrm N$ | Des fosses. |

Pour le premier bloc, la poussée d’Archimède dépasse initialement le poids. Le bloc remonte donc. Quand elle atteint la surface, elle commence à émerger et exclut moins d’eau, donc la poussée d’Archimède diminue. La poussée d’Archimède est exactement $21\,\mathrm N$ lorsque son volume submergé tombe à $2.1\,\mathrm L$, et là le bloc flotte avec $0.9\,\mathrm L$ hors de l’eau.

Le deuxième bloc a un poids égal à la poussée d’Archimède et n’a pas besoin d’une force de contact pour rester submergé.

Pour le troisième bloc, la poussée d’Archimède est déjà à son maximum, laissant une autre force $36\,\mathrm N-30\,\mathrm N=6\,\mathrm N$ de la force vers le haut nécessaire pour équilibrer son poids. Le bloc descend en bas.

Dans le graphique, la droite en pente est la poussée d’Archimède jusqu’à $3\,\mathrm L$ submergée. Les points A et B sont les équilibres des premier et deuxième blocs.

::grafico{linee="0,0 3,30;0,21 3,21;0,30 3,30;0,36 3,36" punti="2.1,21,pieno,A;3,30,pieno,B" etichette="0.7,38,P = 36 N" xmin=0 xmax=3.3 ymin=0 ymax=41 nomi="volume immergé (L),force (N)" titolo="Les droites horizontales montrent les trois poids. La droite montante ne les rencontre qu’à A et B."}
:::

:::osservazione{titolo="Petits déplacements verticaux par rapport à l’équilibre"}
La section horizontale d’une caisse est la figure obtenue en la coupant avec un plan horizontal. Un flotteur avec des parois verticales a la même section transversale, de la zone $A$, à chaque hauteur.

Avec le niveau de liquide fixé, abaisser le flotteur de $\Delta h$. Le flotteur reste partiellement submergé. Le volume immergé augmente de $A\,\Delta h$. Son poids reste constant, tandis que sa poussée d’Archimède augmente de $\rho_f g A\Delta h$. À la libération, la force nette initiale se situe vers le haut parce que les deux forces sont équilibrées avant le déplacement et la poussée d’Archimède dépasse maintenant le poids. Soulever le flotteur réduit la poussée d’Archimède. La résultante des forces est alors dirigée vers le bas.

Pour $A=0.04\,\mathrm m^2$ et un déplacement de $2\,\mathrm{cm}=0.02\,\mathrm m$ vers le bas dans l’eau, le flotteur déplace un $0.04\,\mathrm m^2\cdot0.02\,\mathrm m=0.0008\,\mathrm m^3$ supplémentaire. À la sortie, la force nette est $1000\cdot10\cdot0.0008\,\mathrm N=8\,\mathrm N$ vers le haut avec $g=10\,\mathrm{N/kg}$.

Un équilibre est **stable** quand, après un petit déplacement, les forces ramènent le corps vers sa position de départ. L’équilibre est stable dans ce modèle pour les petits déplacements verticaux. La stabilité contre les rotations dépend également de l’endroit où le poids et la poussée d’Archimède agissent.
:::

## Fraction immergée

::::teorema{#frazione titolo="Le rapport des masses volumiques"}
La **fraction immergée** est le rapport $\dfrac{V_i}{V}$ du volume immergé au volume total du corps. Une fraction immergée de $0.9$ signifie que $90\%$ du volume est sous l’eau et $10\%$ est au-dessus.

Pour un corps flottant librement dans un liquide uniforme, la fraction immergée est
$$
\frac{V_i}{V}=\frac{\rho_c}{\rho_f},
$$
où $\rho_c=\dfrac{m}{V}$ est la masse volumique corporelle moyenne, basée sur le volume extérieur qui exclurait le liquide en immersion complète.

Un corps est homogène lorsqu’il est constitué d’un seul matériau sans cavités, et la masse volumique moyenne est alors la masse volumique du matériau. Pour un corps creux, le volume extérieur comprend la cavité, de sorte que la masse volumique moyenne est inférieure à celle du matériau. Une boîte scellée de masse $2\,\mathrm{kg}$ et de volume externe $5\,\mathrm L$ a une masse volumique moyenne de $\dfrac{2\,\mathrm{kg}}{5\,\mathrm L}=0.4\,\mathrm{kg/L}$, quel que soit le matériau de ses parois.

Le rapport $\dfrac{\rho_c}{\rho_f}$ est appelé la densité relative du corps par rapport au liquide. Les deux densités sont dans la même unité, de sorte que la densité relative est un nombre sans unité.

:::dimostrazione
L’équilibre fixe la poussée d’Archimède $\rho_f gV_i$ égale au poids $mg=\rho_c Vg$, où $m=\rho_cV$ a été utilisé.
$$
\rho_f gV_i=\rho_c Vg
$$
Diviser par le produit positif $\rho_f gV$. Sur la gauche, les $\rho_f$ et $g$ s’annulent, sur la droite, les $V$ et $g$.
$$
\frac{V_i}{V}=\frac{\rho_c}{\rho_f}
$$
La fraction au-dessus de l’eau est une moins la fraction submergée, c’est-à-dire $1-\dfrac{V_i}{V}$.
:::
::::

:::esempio{titolo="Volumes immergé et émergé"}
Dans l’eau de masse volumique $1000\,\mathrm{kg/m^3}$ un bloc de masse volumique $600\,\mathrm{kg/m^3}$ a une fraction immergée de $\dfrac{600}{1000}=0.6$, donc il submerge six dixièmes de son volume, c’est-à-dire $60\%$. Si le volume total est $20\,\mathrm L$, alors $0.6\cdot20\,\mathrm L=12\,\mathrm L$ est submergé et $20\,\mathrm L-12\,\mathrm L=8\,\mathrm L$ est au-dessus de l’eau.

Pour un prisme vertical à coupe transversale constante, la même fraction s’applique aux hauteurs, car le volume immergé est la surface de coupe transversale multipliée par la hauteur immergée et le volume total est la même surface multipliée par la hauteur totale. Lorsque la section varie, les volumes sont utilisés directement.

Le graphique montre la fraction immergée en fonction de la densité relative. Le point A est le bloc de cet exemple. Le point B est un corps ayant la même masse volumique que le liquide, qui est entièrement immergé.
:::

::grafico{f="x" nomi="ρc / ρf,Vᵢ / V" punti="0.6,0.6,pieno,A;1,1,pieno,B" xmin=0 xmax=1 ymin=0 ymax=1.1 titolo="La fraction submergée croît avec une densité relative. B marque la limite de l’immersion complète"}

:::esempio{titolo="Aire de la section et fraction immergée"}
Un flotteur droit se compose de deux sections empilées l’une au-dessus de l’autre. La partie inférieure du $10\,\mathrm{cm}$ a une section transversale horizontale de $100\,\mathrm{cm^2}$ et la partie supérieure du $10\,\mathrm{cm}$ a une section de $200\,\mathrm{cm^2}$. Le volume de chaque section est sa surface multipliée par sa hauteur, soit $100\,\mathrm{cm^2}\cdot10\,\mathrm{cm}=1000\,\mathrm{cm^3}$ pour la première et $2000\,\mathrm{cm^3}$ pour la seconde. Leurs volumes sont donc $1\,\mathrm L$ et $2\,\mathrm L$, et le volume total est $3\,\mathrm L$. Si le flotteur a une masse de $2\,\mathrm{kg}$, il déplace $2\,\mathrm{kg}$ d’eau, c’est-à-dire $2\,\mathrm L$, pour rester à flot dans l’eau.

Pour atteindre ce volume, il faut la section inférieure entière, qui fournit le premier litre. Un litre supplémentaire doit provenir de la partie supérieure. Chaque centimètre de cette section représente $200\,\mathrm{cm^2}\cdot1\,\mathrm{cm}=200\,\mathrm{cm^3}=0.2\,\mathrm L$, donc un autre $\dfrac{1}{0.2}\,\mathrm{cm}=5\,\mathrm{cm}$ est nécessaire.

La hauteur immergée est de $10\,\mathrm{cm}+5\,\mathrm{cm}=15\,\mathrm{cm}$ sur $20\,\mathrm{cm}$, ou trois quarts. Le volume submergé est plutôt $2\,\mathrm L$ sur $3\,\mathrm L$, soit les deux tiers du total.

Dans le graphique, le point A est la position flottante et la variation de la surface transversale est le point où la pente double, de $0.1\,\mathrm L$ à $0.2\,\mathrm L$ par centimètre.

::grafico{linee="0,0 10,1 20,3" punti="10,1,pieno;15,2,pieno,A;20,3,pieno" xmin=0 xmax=22 ymin=0 ymax=3.6 nomi="hauteur immergée (cm),volume immergé (L)" titolo="Chaque centimètre submergé représente 0,1 L dans la partie inférieure et 0,2 L dans la partie supérieure."}
:::

## Charges sur les flotteurs<span id="charges-sur-flotteurs"></span>

:::teorema{#carichi titolo="Masse totale et volume disponible"}
Un flotteur avec une charge sur lui flotte comme un seul corps, dont le poids est la somme des deux poids. Considérer un flotteur rigide de masse $m_0$ portant une charge de masse $m_c$ maintenue au-dessus de l’eau. La poussée d’Archimède $\rho_f gV_i$ correspond au poids total $(m_0+m_c)g$. Diviser les deux côtés par $g$, l’équilibre donne
$$
\rho_f V_i=m_0+m_c.
$$
Dans l’eau, avec $\rho_f=1\,\mathrm{kg/L}$, les litres déplacés sont autant que le total des kilogrammes.

Le volume supplémentaire requis pour une masse supplémentaire $\Delta m$ est $\Delta V_i=\dfrac{\Delta m}{\rho_f}$. Dans l’eau, $3\,\mathrm{kg}$ de charge supplémentaire submerge un autre $3\,\mathrm L$.

La **charge utile** est la plus grande masse de la charge. Si le volume le plus important est $V_{\max}$, la charge utila limite est $\rho_f V_{\max}-m_0$.

Avec $V_{\max}=80\,\mathrm L$ dans l’eau de masse volumique $1\,\mathrm{kg/L}$ et une masse de flotteur de $24\,\mathrm{kg}$, la charge utila limite est $1\cdot80\,\mathrm{kg}-24\,\mathrm{kg}=56\,\mathrm{kg}$. Le volume qui reste hors de l’eau est appelé la réserve au-dessus de l’eau. Si $10\,\mathrm L$ doit rester au-dessus de l’eau, le volume maximum immergé devient $80\,\mathrm L-10\,\mathrm L=70\,\mathrm L$ et la charge utile tombe à $70\,\mathrm{kg}-24\,\mathrm{kg}=46\,\mathrm{kg}$.
:::

:::esempio{titolo="Poids et poussée d’Archimède sur une charge"}
Une plate-forme étanche a un volume externe de $24\,\mathrm L$ et une masse de $12\,\mathrm{kg}$, et porte une charge $8\,\mathrm{kg}$. La masse totale est $12\,\mathrm{kg}+8\,\mathrm{kg}=20\,\mathrm{kg}$. Dans l’eau, où chaque litre déplacé supporte un kilogramme, le système dans son ensemble déplace $20\,\mathrm L$.

Si la charge reste sèche, la plate-forme fournit tout $20\,\mathrm L$ de déplacement et a $24\,\mathrm L-20\,\mathrm L=4\,\mathrm L$ au-dessus de la surface. Pour conserver une réserve de $5\,\mathrm L$ au-dessus de la surface, la plate-forme s’immerge au plus $24\,\mathrm L-5\,\mathrm L=19\,\mathrm L$ et supporte $19\,\mathrm{kg}$ en tout. La charge sèche tombe donc à $19\,\mathrm{kg}-12\,\mathrm{kg}=7\,\mathrm{kg}$.

Dans le premier graphique, la droite indique le volume au-dessus de l’eau pour chaque charge sèche, qui en litres est $12$ moins le kilogramme de la charge. Le point A est la charge $7\,\mathrm{kg}$ et le point B la charge $8\,\mathrm{kg}$.

Supposons plutôt que la charge originale $8\,\mathrm{kg}$ soit suspendue sous la plate-forme et déplace $1\,\mathrm L$ d’eau alors qu’elle est complètement immergée. Le système a toujours la même masse totale et il déplace toujours $20\,\mathrm L$. La charge fournit un litre de déplacement. La plate-forme déplace donc $20\,\mathrm L-1\,\mathrm L=19\,\mathrm L$ et maintient $24\,\mathrm L-19\,\mathrm L=5\,\mathrm L$ au-dessus de la surface.

Le poids de la charge est le même dans les deux cas. Ce qui change, c’est la part de la poussée d’Archimède totale agissant directement sur la charge. Dans la deuxième figure, la charge est sur le dessus de la plate-forme à gauche et suspendue en dessous sur la droite.

::grafico{linee="0,12 12,0" punti="7,5,pieno,A;8,4,pieno,B" xmin=0 xmax=15.5 ymin=0 ymax=13.5 nomi="charge sèche (kg),réserve émergée (L)" titolo="Avec une charge sèche, A satisfait à la marge de 5 L. La charge à B laisse un litre de moins au-dessus de la surface."}

::grafico{assi=0 linee="-0.4,0 7,0;5.4,-1.3 5.4,-2" poligoni="0,-1.4 2.25,-1.4 2.25,0.5 0,0.5;1,0.5 1.8,0.5 1.8,1.1 1,1.1;4.3,-1.3 6.55,-1.3 6.55,0.6 4.3,0.6;5,-2.48 5.8,-2.48 5.8,-2 5,-2" etichette="1.13,0.25,4 L;5.42,0.3,5 L" xmin=-0.65 xmax=7.2 ymin=-2.85 ymax=1.45 titolo="À gauche, la plate-forme déplace toute l’eau. À droite, la charge contribue à 1 L de déplacement."}
:::

## Corps soumis à des liaisons

:::osservazione{#vincoli titolo="Un fil peut tirer vers le haut ou vers le bas"}
Une contrainte est un objet qui empêche un corps de se déplacer librement, comme un cordon, une corde ou le fond du récipient. Un cordon tendu tire le corps vers le point où il est ancré.

- Pour un corps qui aurait tendance à couler, c’est-à-dire avec $P>F_A$, un cordon ancré au-dessus ajoute une tension vers le haut. Les forces ascendantes équilibrent le poids, donc $T+F_A=P$ et $T=P-F_A$.
- Si le corps complètement submergé a tendance à monter, c’est-à-dire si $F_A>P$, un cordon ancré en dessous, par exemple au fond, ajoute une tension vers le bas. La poussée d’Archimède équilibre les deux forces dirigées vers le bas, d’où $F_A=P+T$ et $T=F_A-P$.

Le solde est établi en utilisant la direction de la contrainte réelle. Avec $F_A=28\,\mathrm N$ et $P=19\,\mathrm N$, la poussée dépasse le poids. Il faut donc exercer une tension de $28\,\mathrm N-19\,\mathrm N=9\,\mathrm N$ vers le bas. Un cordon fixé ci-dessus ne peut pas le fournir, car il tire seulement vers le haut.
:::

:::esempio{titolo="Déterminer la résultante des forces avant de choisir la liaison"}
Un bloc complètement submergé subit une poussée d’Archimède de $32\,\mathrm N$ et pèse $22\,\mathrm N$. Prendre vers le haut comme positif, c’est-à-dire écrire des forces vers le haut avec un signe plus et des forces vers le bas avec un signe moins. Avant de fixer une retenue, les deux contributions entrent dans la force nette avec des signes opposés et donnent
$$
+32\,\mathrm N-22\,\mathrm N=+10\,\mathrm N.
$$
La force nette est positive, donc le bloc libre augmenterait. Le dispositif de retenue doit fournir $-10\,\mathrm N$, c’est-à-dire $10\,\mathrm N$, pour ramener le total à zéro.

Une corde fixée au bas tire exactement dans la direction requise, avec la tension $T=10\,\mathrm N$. Dans la figure, le bloc est tenu par cette corde.

Si le bloc était attaché à deux cordes, une au-dessus et une au-dessous, les équations donneraient seulement que la corde inférieure doit tirer avec $10\,\mathrm N$ plus de force que la corde supérieure. Trouver les deux tensions séparément exigerait un autre élément d’information, comme une lecture à l’échelle du ressort sur l’une des cordes.

::grafico{assi=0 uguale=1 linee="-2,-2.8 4,-2.8;2,-2.8 2,0" poligoni="-0.7,-0.45 2.4,-0.45 2.4,0.45 -0.7,0.45" vettori="0,0,0,3.2,F_A;0.8,0,0.8,-2.2,P;2,0,2,-1,T" xmin=-2.2 xmax=4.3 ymin=-3 ymax=3.7 titolo="La poussée d’Archimède est de 32 N vers le haut. La tension de poids et de corde inférieure est de 22 N et 10 N vers le bas."}
:::

## Comparaison des situations

:::osservazione{#confronti titolo="Identifier les changements"}
La poussée d’Archimède $F_A=\rho_f gV_i$ dépend uniquement de la masse volumique du fluide, de $g$ et du volume immergé.

Pour un corps rigide complètement immergé dans un liquide uniforme, loin des murs et du fond, différentes profondeurs donnent le même $V_i$ et donc la même poussée d’Archimède. Un corps de $5\,\mathrm L$ complètement immergé dans l’eau reçoit $50\,\mathrm N$ à la fois à une profondeur de $1\,\mathrm m$ et à $3\,\mathrm m$. La pression absolue, c’est-à-dire la pression totale, y compris celle de l’air, est plus élevée à $3\,\mathrm m$. Les pressions absolues changent alors que leur différence entre les parties supérieure et inférieure du corps reste fixe. Si la masse volumique du fluide ou le volume submergé change avec la profondeur, comme pour un corps qui compresse, la poussée d’Archimède change aussi.

À volume immergé égal dans un même fluide, deux corps de masses différentes subissent la même poussée d’Archimède. Il en va de même pour deux corps de forme différente. Deux corps de $8\,\mathrm L$ complètement immergés dans l’eau reçoivent tous deux $80\,\mathrm N$, quelle que soit leur masse et leur forme.

À poids égal en flottation libre, deux liquides de masse volumique différente donnent une poussée d’Archimède égale à des volumes submergés différents.

Avant de comparer les poussées d’Archimède, on détermine quelle grandeur reste constante dans l’expérience. Dans les deux premières comparaisons, le volume immergé est fixé, dans la troisième, le poids est fixé.
:::

:::esempio{titolo="Franchir l’interface entre deux liquides au repos"}
Un corps étanche est complètement submergé à travers la limite entre l’huile de masse volumique $0.8\,\mathrm{kg/L}$ et l’eau de masse volumique $1\,\mathrm{kg/L}$. Son volume externe est $5\,\mathrm L$. Si elle exclut $2\,\mathrm L$ de l’eau, elle exclut $5\,\mathrm L-2\,\mathrm L=3\,\mathrm L$ de l’huile.

La tension de surface est une force qui agit le long de la surface séparant deux fluides, et ici elle est beaucoup plus petite que la poussée d’Archimède. La tension superficielle étant négligée, le poids du liquide déplacé est la somme des poids des deux parties déplacées. Avec $g=10\,\mathrm{N/kg}$, la poussée d’Archimède est
$$
F_A=(2\cdot1+3\cdot0.8)\cdot10\,\mathrm N=44\,\mathrm N.
$$
Un litre qui passe de l’huile à l’eau déplace $10\,\mathrm N$ d’eau à la place de $8\,\mathrm N$ d’huile, ce qui augmente la poussée d’Archimède de $2\,\mathrm N$. La poussée d’Archimède totale change donc lorsque le corps se déplace verticalement au-delà de la limite, même au volume total immergé constant. Dans le graphique, la poussée d’Archimède va de $40\,\mathrm N$, avec le corps entièrement dans l’huile, à $50\,\mathrm N$, avec le corps entièrement dans l’eau, et le point A est la position de cet exemple.

Si l’on utilise une seule masse volumique, elle doit être la moyenne pondérée par les volumes déplacés dans les deux liquides.
$$
\rho_\mathrm{moy}=\frac{2\cdot1+3\cdot0.8}{5}\,\mathrm{kg/L}=0.88\,\mathrm{kg/L}.
$$

::grafico{linee="0,40 5,50" punti="0,40,pieno;2,44,pieno,A;5,50,pieno" xmin=0 xmax=5.5 ymin=36 ymax=53 nomi="volume dans l’eau (L),poussée (N)" titolo="Le corps déplace toujours 5 L. Remplacer un litre d’huile par un litre d’eau augmente la poussée d’Archimède."}
:::
