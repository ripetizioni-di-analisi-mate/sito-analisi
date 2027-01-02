---
titolo: "Pression et équilibre des fluides"
sommario: "Étudier la pression dans les liquides au repos, le principe de Pascal, la poussée d’Archimède et les conditions de flottaison. Préciser les unités et les hypothèses associées à chaque formule."
---

## Fluides et masse volumique

:::definizione{#fluidi titolo="Liquides et gaz"}
Les liquides et les gaz sont des **fluides** car ils peuvent s’écouler et épousent la forme du récipient qui les contient. Un liquide maintient à peu près le même volume. Un gaz remplit l’espace disponible, et son volume peut changer considérablement lorsque la pression change.

Un fluide est en **équilibre statique** lorsque chaque partie est au repos dans le référentiel choisi. Dans ce chapitre, on étudie les liquides au repos dont la masse volumique est uniforme et pratiquement constante. C’est le cas, par exemple, de l’eau au repos dans un réservoir. Les formules pour liquides en équilibre ne s’appliquent pas nécessairement à l’eau qui traverse un tuyau.
:::

:::definizione{#densita titolo="Masse volumique"}
La **masse volumique** d’un corps homogène est le rapport de sa masse $m$ à son volume $V$,
$$
\rho=\frac{m}{V}.
$$
La lettre grecque $\rho$ est prononcée - -roh.- Dans le système international d’unités, la masse volumique est mesurée en $\mathrm{kg/m^3}$. La formule peut également être utilisée pour trouver la masse à partir d’un volume connu, $m=\rho V$.

Les problèmes d’introduction supposent souvent $\rho=1000\,\mathrm{kg/m^3}$ pour l’eau. Avec cette approximation, $2\,\mathrm{L}=0.002\,\mathrm{m^3}$ de l’eau a une masse de $m=1000\cdot0.002=2\,\mathrm{kg}$. La masse volumique réelle dépend de la température et de la composition. Dans les exercices, nous utiliserons la valeur donnée dans le problème.
:::

## Force et aire de contact

:::definizione{#pressione titolo="Pression"}
**Pression** décrit la concentration d’une force perpendiculaire sur une surface. Si une force normale de norme $F$ est répartie uniformément sur une aire $A$, la pression est
$$
p=\frac{F}{A}.
$$
Le mot *normale* signifie perpendiculaire à la surface. L’unité de pression est la **pascal**, avec le symbole $\mathrm{Pa}$, et est définie par
$$
1\,\mathrm{Pa}=1\,\mathrm{N/m^2}.
$$
Si la force est répartie de façon inégale, le rapport $\dfrac{F}{A}$ donne la pression moyenne sur la surface. Lorsque la pression est uniforme, la force est donnée par $F=pA$.

Une force de $200\,\mathrm{N}$ agissant sur une aire de $0.10\,\mathrm{m^2}$ produit une pression moyenne de $2000\,\mathrm{Pa}$. Distribué sur $0.20\,\mathrm{m^2}$, la même force produit une pression de $1000\,\mathrm{Pa}$. Pour une force donnée, doubler la surface réduit de moitié la pression.

::grafico{assi=0 uguale=1 linee="-0.5,0 6,0" poligoni="0,0 1,0 1,1 0,1;3,0 5,0 5,0.5 3,0.5" vettori="0.5,2,0.5,0.8,F;4,2,4,0.8,F" etichette="0.4,-0.5,A;4,-0.5,2A" xmin=-1 xmax=6 ymin=-1 ymax=2.8 titolo="La répartition de la même force sur deux fois la surface réduit de moitié la pression moyenne. Le dessin montre une comparaison schématique des aires de contact."}
:::

:::osservazione{titolo="Conversion des unités d’aire"}
Un mètre contient cent centimètres, donc un mètre carré contient $100\cdot100=10000$ centimètres carrés. Par conséquent,
$$
1\,\mathrm{cm^2}=0.0001\,\mathrm{m^2}.
$$
Par exemple, une aire de $25\,\mathrm{cm^2}$ équivaut à $0.0025\,\mathrm{m^2}$. La conversion de l’aire est nécessaire pour obtenir une pression dans les pascals lorsque la force est exprimée en newtons.
:::

## Pression dans un fluide au repos

:::teorema{#pressione-fluido titolo="Pression"}
Un fluide en équilibre exerce une force sur une paroi dans une direction perpendiculaire à sa surface. À un moment donné, la pression a la même valeur dans toutes les directions. C’est une propriété de fluides en équilibre.

La pression est une grandeur scalaire. Les directions des forces qu’elle produit dépendent des surfaces sur lesquelles elle agit. L’eau dans un réservoir exerce une force vers le bas sur le fond et des forces horizontales sur les parois verticales.

Par exemple, une pression uniforme de $3000\,\mathrm{Pa}$ sur une petite surface plane de l’aire $0.002\,\mathrm{m^2}$ produit une force d’intensité $6\,\mathrm{N}$ perpendiculaire à la surface. Si un autre fluide est de l’autre côté, sa pression contribue également à la force nette.
:::

:::definizione{#pressione-assoluta-relativa titolo="Pression absolue et relative"}
La **pression absolue** est mesurée par rapport à un vide. **Pression relative** est la différence entre la pression absolue $p$ et une pression de référence $p_0$, qui est souvent une pression atmosphérique,
$$
p_{\mathrm{rel}}=p-p_0.
$$
L’air atmosphérique exerce également une pression sur la surface libre d’un liquide. Dans les calculs, nous utiliserons la valeur de $p_0$ donnée dans le problème. Une valeur approximative commune est $100000\,\mathrm{Pa}$.

Si la pression absolue à l’intérieur d’un réservoir est de $130000\,\mathrm{Pa}$ alors que la pression atmosphérique à l’extérieur est de $100000\,\mathrm{Pa}$, la pression manométrique est de $30000\,\mathrm{Pa}$. Les deux mesures décrivent le même état par rapport à des références différentes.
:::

## Pression et profondeur

::::teorema{#stevino titolo="La loi de Stevin sur la pression hydrostatique"}
Dans un liquide au repos avec une masse volumique uniforme $\rho$, la pression augmente avec la profondeur sous la surface. Si la pression de surface est $p_0$ et la profondeur verticale est $h$, alors
$$
p=p_0+\rho gh.
$$
Le symbole $g$ indique l’accélération due à la gravité, supposée constante. Le terme $\rho gh$ est l’augmentation de la pression par rapport à la surface. La profondeur est mesurée verticalement, quelle que soit la forme du contenant.

:::dimostrazione
Considérer une colonne verticale imaginaire de liquide avec la surface transversale $A$ et la hauteur $h$. Son volume est $Ah$ et sa masse est $\rho Ah$, donc son poids est $\rho Ahg$. La force $pA$ agit vers le haut sur la base, tandis que $p_0A$ agit vers le bas sur le sommet. L’équilibre vertical donne
$$
pA=p_0A+\rho Ahg.
$$
La division de tous les termes par l’aire $A$ donne $p=p_0+\rho gh$.
:::
::::

:::esempio{titolo="Deux mètres sous la surface"}
Un réservoir contient de l’eau avec une masse volumique de $1000\,\mathrm{kg/m^3}$ et une pression de surface de $p_0=100000\,\mathrm{Pa}$. A une profondeur de $2\,\mathrm{m}$, avec $g=9.81\,\mathrm{m/s^2}$, nous obtenons
$$
\begin{aligned}
p_{\mathrm{rel}}&=1000\cdot9.81\cdot2\,\mathrm{Pa}\\[6pt]
&=19620\,\mathrm{Pa},\\[6pt]
p&=100000\,\mathrm{Pa}+19620\,\mathrm{Pa}\\[6pt]
&=119620\,\mathrm{Pa}.
\end{aligned}
$$
La pression par rapport à la surface est proportionnelle à la profondeur. Le graphique de la pression absolue commence à $p_0$ lorsque $h=0$.

::grafico{f="9.81*x" xmin=0 xmax=4 ymin=0 ymax=40 nomi="h,p" punti="2,19.62" legenda="p_{\mathrm{rel}}=9.81h" titolo="Pression par rapport à la surface de l’eau, avec $h$ en mètres et $p_{\mathrm{rel}}$ en kilopascals, où $1\,\mathrm{kPa}=1000\,\mathrm{Pa}$."}
:::

## Niveaux dans les vases communicants

:::teorema{#vasi-comunicanti titolo="Niveaux dans les vases communicants"}
Lorsque les récipients connectés maintiennent le même liquide au repos et que leurs surfaces libres sont sous la même pression, le liquide atteint le même niveau dans chaque récipient. Cela néglige les effets de tension superficielle, qui peuvent être significatifs dans les tubes très étroits.

Ceci s’explique par le fait que les pressions à deux points à la même élévation dans le liquide connecté doivent être égales. Par la loi sur la pression hydrostatique, lorsque $p_0$, $\rho$ et $g$ sont les mêmes, les pressions égales exigent des profondeurs égales sous les surfaces libres.

Le liquide dans un grand récipient et un tube étroit relié à la base atteint donc le même niveau même s’ils tiennent des volumes différents. Par exemple, si une surface libre est $20\,\mathrm{cm}$ au-dessus de la connexion, l’autre est également à la même hauteur de $20\,\mathrm{cm}$ en équilibre.

::grafico{assi=0 uguale=1 linee="0,3.2 0,0 5,0 5,3.2;2,3.2 2,1 4,1 4,3.2" poligoni="0,0 5,0 5,2.5 4,2.5 4,1 2,1 2,2.5 0,2.5" segmenti="0,2.5,5,2.5" etichette="0.8,2.9,p₀;4.5,2.9,p₀" xmin=-0.7 xmax=5.7 ymin=-0.5 ymax=3.7 titolo="Le même liquide dans les récipients communicants atteint le même niveau lorsque la pression est la même sur les deux surfaces."}
:::

:::osservazione{titolo="Comparaison des profondeurs"}
Deux points dans le même liquide en équilibre ont la même pression s’ils se trouvent à la même profondeur sous les surfaces soumises à la même pression. Ni la forme de la paroi ni la quantité totale de liquide ne sont indiquées dans la loi sur la pression hydrostatique.

Par exemple, à $0.50\,\mathrm{m}$ sous la surface de l’eau, l’augmentation de pression est de $4905\,\mathrm{Pa}$ dans un récipient étroit et un grand récipient. Ce résultat concerne la pression. La force sur le fond dépend également de sa superficie.
:::

## Transmission de la pression

:::teorema{#pascal titolo="Principe de Pascal"}
Une augmentation de pression appliquée à un liquide confiné en équilibre est transmise à chaque partie du liquide. C’est **Principe de Pascal**, une propriété expérimentalement établie de liquides.

Dans une presse hydraulique idéale, deux pistons avec des aires $A_1$ et $A_2$ agissent sur le même liquide. Si les pistons sont à la même altitude, leur poids et leur frottement sont négligeables et la pression atmosphérique extérieure est la même sur les deux, alors
$$
\frac{F_1}{A_1}=\frac{F_2}{A_2},
\qquad F_2=F_1\frac{A_2}{A_1}.
$$
Les grandeurs $F_1$ et $F_2$ sont les intensités des forces extérieures transmises par les pistons. La pression supplémentaire est la même aux deux points, tandis que les forces dépendent des aires.

Si la surface du deuxième piston est cinq fois plus grande que celle du premier, une force de $40\,\mathrm{N}$ sur le premier peut équilibrer $200\,\mathrm{N}$ sur le second. En fonctionnement, le piston plus petit doit aller plus loin, de sorte que l’augmentation de la force est compatible avec la conservation de l’énergie.
:::

## Poussée d’Archimède

::::teorema{#archimede titolo="Poussée d’Archimède"}
Les forces de pression sur un corps immergé dans un fluide au repos produisent une force nette vers le haut. Sa norme est égale au poids du fluide déplacé. Cette force est la **Poussée d’Archimède**,
$$
F_A=\rho_f gV_{\mathrm{imm}},
$$
où $\rho_f$ est la masse volumique du fluide et $V_{\mathrm{imm}}$ le volume de la partie immergée du corps. Si le corps est complètement submergé, ce volume est égal au volume total. On suppose que le fluide entoure la surface immergée. Si un corps est coincé au fond, les forces agissant réellement sur elle doivent être examinées.

:::dimostrazione
Pour un parallélépipède entièrement immergé, de base horizontale d’aire $A$ et de hauteur $H$, les forces horizontales exercées sur les faces latérales se compensent. La face inférieure est plus profonde, de sorte que la pression sur elle dépasse celle sur la face supérieure par $\rho_f gH$.

La force verticale nette due à la pression est donc
$$
F_A=(p_{\mathrm{inf}}-p_{\mathrm{sup}})A
=\rho_f gHA
=\rho_f gV.
$$
La force sur la face inférieure est plus grande et pointe vers le haut, de sorte que la force nette pointe aussi vers le haut. Le résultat est également valable pour les corps d’autres formes.
:::
::::

:::esempio{titolo="Volume immergé"}
Un objet déplace $0.003\,\mathrm{m^3}$ d’eau avec une masse volumique de $1000\,\mathrm{kg/m^3}$. La poussée d’Archimède est
$$
F_A=1000\cdot9.81\cdot0.003\,\mathrm{N}=29.43\,\mathrm{N}.
$$
Le volume donné se réfère à la partie immergée. Si seulement la moitié d’un corps avec un volume de $0.006\,\mathrm{m^3}$ est sous l’eau, alors le volume à utiliser est $0.003\,\mathrm{m^3}$.
:::

## Flottaison et poids apparent

:::teorema{#galleggiamento titolo="Équilibre d’un corps flottant"}
Pour un corps flottant au repos sous l’action de son poids et de la poussée d’Archimède du liquide seul,
$$
F_A=mg,
\qquad V_{\mathrm{imm}}=\frac{m}{\rho_f}.
$$
La poussée d’Archimède de l’air est négligée. Pour un corps homogène de masse volumique $\rho_c$ et de volume total $V$, la masse est $m=\rho_c V$, donc
$$
\frac{V_{\mathrm{imm}}}{V}=\frac{\rho_c}{\rho_f}.
$$
Un corps avec une masse volumique de $600\,\mathrm{kg/m^3}$ flotte dans l’eau de masse volumique $1000\,\mathrm{kg/m^3}$ avec $60\%$ de son volume submergé. Si le corps est plus dense que le liquide, son poids dépasse la poussée d’Archimède même lorsqu’il est complètement submergé, de sorte que le corps coule si non soutenu. Si les masses volumiques sont égales, le corps peut rester en équilibre tout en étant complètement submergé.

::grafico{assi=0 uguale=1 poligoni="0,0 4,0 4,2.2 0,2.2;1.2,1.4 2.8,1.4 2.8,2.8 1.2,2.8" linee="0,3 0,0 4,0 4,3;0,2.2 1.2,2.2;2.8,2.2 4,2.2" vettori="2,2.1,2,3.4,Fₐ;2,2.1,2,0.8,P" xmin=-0.5 xmax=4.5 ymin=-0.4 ymax=4 titolo="Pour un corps flottant en équilibre, le poids et la poussée d’Archimède sont égaux en valeur absolue et en sens opposé. Le diagramme est qualitatif."}
:::

:::definizione{#peso-apparente titolo="Poids apparent"}
Trois forces agissent sur un corps plus dense que le liquide lorsqu’il est suspendu à l’arrêt d’un dynamomètre, complètement submergé et dégagé du fond. Son poids agit vers le bas. La tension $T$ dans le support et la poussée d’Archimède agissent vers le haut. L’équilibre donne donc
$$
T+F_A=mg,
\qquad T=mg-F_A.
$$
La lecture du dynamomètre, appelée **poids apparent**, équivaut à $T$. La masse et la force gravitationnelle restent les mêmes, tandis que le soutien doit exercer moins de force.

Si le poids vaut $50\,\mathrm{N}$ et la poussée d’Archimède $20\,\mathrm{N}$, le dynamomètre indique $30\,\mathrm{N}$. La poussée d’Archimède correspond à la différence entre les indications du dynamomètre dans l’air, si l’on néglige la poussée de l’air, et dans le liquide.
:::
