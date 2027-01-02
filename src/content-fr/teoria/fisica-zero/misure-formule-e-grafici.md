---
titolo: "Mesures, formules et graphiques"
sommario: "Lire les indications d’un instrument, estimer l’incertitude d’une mesure, calculer une moyenne et une demi-étendue et arrondir un résultat. Isoler une inconnue dans une formule, reconnaître une relation de proportionnalité et représenter des données."
---

## Instruments de mesure

:::definizione{#strumenti titolo="Étendue de mesure et résolution"}
Un instrument de mesure permet de comparer une grandeur à son unité de mesure. Une règle mesure les longueurs, une balance mesure les masses et un chronomètre mesure les durées. Chaque instrument ne peut mesurer que dans une certaine plage de valeurs.

Si l’échelle de l’instrument commence à zéro, l’**ensemble image** correspond à la plus grande valeur mesurable. La **résolution** est la plus petite variation d’une grandeur que l’instrument peut détecter. Sur une règle graduée en millimètres, la distance entre deux graduations consécutives vaut $1\,\mathrm{mm}$. Sur une balance numérique dont le pas d’affichage vaut $1\,\mathrm{g}$, la valeur affichée varie par pas de $1\,\mathrm{g}$.

Par exemple, une balance de portée $5\,\mathrm{kg}$ et de résolution $1\,\mathrm{g}$ peut afficher $352\,\mathrm{g}$, mais une masse de $6\,\mathrm{kg}$ dépasse sa portée. La portée et la résolution décrivent deux propriétés distinctes.
:::

:::esempio{titolo="Lecture d’une graduation"}
Un contenant gradué a cinq intervalles égaux entre les marques $20\,\mathrm{mL}$ et $30\,\mathrm{mL}$. La valeur d’un intervalle est
$$
r=\frac{30-20}{5}\,\mathrm{mL}=2\,\mathrm{mL}.
$$
La lettre $r$ indique la division de l’échelle. La troisième marque après $20\,\mathrm{mL}$ correspond à $20+3\cdot2=26\,\mathrm{mL}$.

::grafico{assi=0 uguale=1 xmin=-0.5 xmax=5.7 ymin=-0.8 ymax=1.3 linee="0,0 5,0;0,-0.15 0,0.15;1,-0.15 1,0.15;2,-0.15 2,0.15;3,-0.15 3,0.15;4,-0.15 4,0.15;5,-0.15 5,0.15" punti="3,0,pieno" etichette="0,-0.45,20;1,-0.45,22;2,-0.45,24;3,-0.45,26;4,-0.45,28;5,-0.45,30;3,0.65,lecture;5.3,0.7,mL" titolo="L’échelle montre cinq intervalles de $2\,\mathrm{mL}$ chacun."}
:::

:::attenzione{titolo="Résolution et exactitude"}
Un petit incrément de lecture ne garantit pas que l’instrument se lise près de la valeur de référence. Un bilan qui ajoute toujours $5\,\mathrm{g}$ peut afficher $105\,\mathrm{g}$ pour une masse standard de $100\,\mathrm{g}$, même si sa résolution est $1\,\mathrm{g}$. **Exactitude** décrit l’accord avec la valeur de référence. La résolution décrit les changements que l’instrument peut distinguer.
:::

## Présenter le résultat d’une mesure

:::definizione{#incertezza titolo="Valeur mesurée et incertitude"}
La lecture de l’instrument et la procédure de mesure ont des limites. Pour les décrire, la valeur mesurée est déclarée avec une **incertitude absolue**, une grandeur positive exprimée dans la même unité que la grandeur mesurée.

La notation
$$
\ell=(12.4\pm0.1)\,\mathrm{cm}
$$
indique une valeur mesurée de $12.4\,\mathrm{cm}$ et une incertitude absolue de $0.1\,\mathrm{cm}$. Le symbole $\pm$ est « plus ou moins ». Soustraire et ajouter l’incertitude donne l’intervalle associé à la mesure, de $12.3\,\mathrm{cm}$ à $12.5\,\mathrm{cm}$.

L’intervalle exprime l’estimation utilisée dans la procédure de mesure. Sa signification dépend de la façon dont l’incertitude a été évaluée. La notation $\pm$ ne garantit pas que l’intervalle contient la valeur réelle.
:::

:::osservazione{#stima-lettura titolo="Estimation de l’incertitude de lecture"}
Un exercice peut préciser une règle pour estimer l’incertitude. Par exemple, sur une échelle analogique avec des marques également espacées, la moitié de la plus petite division peut être utilisée si seule l’incertitude de lecture entre deux marques est prise en compte. Pour une plus petite division de $2\,\mathrm{mL}$, cette règle donne $1\,\mathrm{mL}$.

Ce choix s’applique à un modèle simplifié. Pour un instrument réel, d’autres contributions à l’incertitude peuvent provenir de son calibrage, de sa façon d’utiliser ou de la stabilité de l’objet mesuré. Les problèmes indiquent quelle règle utiliser, de sorte que le calcul a une signification précise.
:::

:::esempio{titolo="Bornes de l’intervalle associé"}
Pour une masse $m=(248\pm2)\,\mathrm{g}$, la valeur centrale est $248\,\mathrm{g}$. Les paramètres de l’intervalle associé sont :
$$
m_{\min}=(248-2)\,\mathrm{g}=246\,\mathrm{g},
\qquad
m_{\max}=(248+2)\,\mathrm{g}=250\,\mathrm{g}.
$$
La largeur de l’intervalle est de $4\,\mathrm{g}$, ou deux fois l’incertitude absolue.
:::

## Mesures répétées

:::definizione{#media titolo="Moyenne arithmétique des mesures"}
La répétition d’une mesure peut donner des lectures légèrement différentes. Une série de mesures de $n$, c’est-à-dire une série contenant des valeurs de $n$, peut être résumée par la **moyenne arithmétique**, en ajoutant toutes les valeurs et en divisant par leur nombre.

Si $x_1$, $x_2$, …, $x_n$ sont les valeurs mesurées d’une même grandeur, la moyenne, notée $\overline{x}$, vaut
$$
\overline{x}=\frac{x_1+x_2+\cdots+x_n}{n}.
$$
Les points indiquent que toute valeur intermédiaire est également incluse dans la somme. Trois durées de $9.8\,\mathrm{s}$, $10.0\,\mathrm{s}$ et $10.2\,\mathrm{s}$ donnent une durée moyenne de $\dfrac{9.8+10.0+10.2}{3}\,\mathrm{s}=10.0\,\mathrm{s}$. Les relevés doivent faire référence à la même grandeur dans les mêmes conditions et être exprimés dans la même unité.
:::

:::definizione{#semidispersione titolo="Demi-étendue"}
Une façon simple de décrire la variation entre les lectures est d’utiliser le **demi-étendue**, qui est la moitié de la différence entre les lectures les plus grandes et les plus petites :
$$
s=\frac{x_{\max}-x_{\min}}{2}.
$$
Ici, $s$ désigne la demi-étendue. Pour les durées $9.8\,\mathrm{s}$, $10.0\,\mathrm{s}$ et $10.2\,\mathrm{s}$, le résultat est $s=0.2\,\mathrm{s}$. Dans un exercice d’initiation où la demi-étendue est prise comme incertitude, le résultat s’écrit $(10.0\pm0.2)\,\mathrm{s}$.

La demi-étendue renseigne uniquement sur la dispersion des valeurs observées entre leurs deux extrêmes. Répéter une mesure peut révéler la variabilité, tandis qu’une erreur systématique peut affecter toutes les lectures de la même manière. Une estimation complète de l’incertitude exige également des informations sur l’instrument et la méthode.
:::

:::osservazione{titolo="Lectures identiques"}
Trois mesures toutes égales à $20.0\,\mathrm{g}$ ont une demi-étendue nulle. Ce résultat indique que les relevés enregistrés sont identiques. Le bilan a encore ses limites de mesure.

Si l’énoncé demande de retenir la plus grande des deux valeurs entre la demi-étendue et l’incertitude instrumentale de $0.1\,\mathrm{g}$, l’incertitude vaut $0.1\,\mathrm{g}$ et le résultat s’écrit $(20.0\pm0.1)\,\mathrm{g}$. La règle est énoncée explicitement parce qu’elle n’est pas une règle générale pour combiner tous les types d’incertitude.
:::

## Comparaison des incertitudes

:::definizione{#incertezza-relativa titolo="Incertitude relative et incertitude en pourcentage"}
Pour comparer les mesures de grandeurs positives de différentes tailles, il faut tenir compte de l’incertitude par rapport à la valeur mesurée. Si $x>0$ est la valeur mesurée et $u$ son incertitude absolue, l’**incertitude relative** est
$$
u_r=\frac{u}{x}.
$$
Le symbole $u_r$ indique le rapport. Les unités du numérateur et du dénominateur sont les mêmes, donc elles annulent. Pour exprimer le rapport en pourcentage, multipliez sa valeur numérique par $100$ et ajoutez le signe $\%$.

Pour $\ell=(50\pm1)\,\mathrm{cm}$, cela donne $u_r=\dfrac{1}{50}=0.02$, ou $2\%$. Une incertitude d’un centimètre est de deux centièmes de la longueur mesurée.

Le ratio reste le même lorsque l’unité change. Exprimé en mètres, la même mesure est $(0.50\pm0.01)\,\mathrm{m}$ et donne encore $u_r=\dfrac{0.01}{0.50}=0.02$. La valeur mesurée et son incertitude absolue ont été divisées par cent, leur rapport est donc inchangé.
:::

:::esempio{titolo="La même incertitude absolue"}
Les mesures $\ell_1=(20\pm1)\,\mathrm{cm}$ et $\ell_2=(100\pm1)\,\mathrm{cm}$ ont la même incertitude absolue. Leurs incertitudes relatives sont toutefois :
$$
u_{r,1}=\frac{1}{20}=0.05=5\%,
\qquad
u_{r,2}=\frac{1}{100}=0.01=1\%.
$$
La deuxième mesure a une **incertitude relative plus faible** parce que le même centimètre est une fraction plus petite de la valeur mesurée. Cette comparaison concerne les incertitudes déclarées et suppose qu’elles ont été estimées à l’aide de règles comparables.
:::

## Arrondi

:::teorema{#arrotondamento titolo="Arrondir un nombre"}
Pour arrondir à une décimale donnée, regardez le chiffre immédiatement à sa droite. Si ce chiffre est inférieur à $5$, le chiffre retenu reste le même. Si elle est au moins $5$, augmenter le chiffre retenu d’un. Baissez les chiffres restants. Pour les valeurs exactement à mi-chemin entre deux choix, la convention utilisée ici est de arrondir les nombres positifs.

Par exemple, $3.246$ tourne à $3.25$ au centième près, car le troisième chiffre décimal est $6$. Par contre, $3.241$ tourne à $3.24$ parce que son troisième chiffre décimal est $1$. Le symbole $\approx$ indique que les deux valeurs sont approximativement égales.
:::

:::osservazione{#cifre-misura titolo="Chiffres de la valeur mesurée et de son incertitude"}
Pour les mesures effectuées dans ce cadre, l’incertitude est généralement signalée à un chiffre significatif ou à deux lorsque cela évite un arrondi excessif. **Chiffres significatifs** sont les chiffres qui expriment la précision avec laquelle un nombre est déclaré, en commençant par le premier chiffre non nul.

Faire le tour de la valeur mesurée jusqu’à la même décimale que l’incertitude signalée. Si le calcul donne une longueur moyenne de $12.437\,\mathrm{cm}$ et que l’incertitude est déclarée comme $0.1\,\mathrm{cm}$, écrivez $(12.4\pm0.1)\,\mathrm{cm}$. Si l’incertitude attribuée est $0.05\,\mathrm{cm}$, écrivez $(12.44\pm0.05)\,\mathrm{cm}$ à la place.

D’autres chiffres peuvent être conservés en étapes intermédiaires pour éviter que les arrondis successifs ne modifient le résultat final. Les conversions exactes, comme le facteur de $100$ entre mètres et centimètres, n’entraînent aucune incertitude supplémentaire.
:::

## Formules et grandeurs inconnues

:::definizione{#formula-inversa titolo="Isoler une variable dans une formule"}
Une **formule** exprime une relation entre les grandeurs en utilisant des lettres. Chaque lettre représente une grandeur spécifiée. Dans la formule de masse volumique, $\rho=\dfrac{m}{V}$, $m$ est la masse et $V$ le volume.

Une **formule réaménagée** exprime la même relation sous une forme qui donne une grandeur différente. Pour trouver la masse, multipliez les deux côtés par le volume :
$$
\rho V=\frac{m}{V}V=m,
\qquad m=\rho V.
$$
Pour trouver le volume lorsque la masse volumique est positive, diviser les deux côtés de $\rho V=m$ par $\rho$ pour obtenir
$$
V=\frac{m}{\rho}.
$$
Ces opérations sont valables parce que le volume et la masse volumique en question sont positifs. Cette procédure permet une relation unique pour déterminer l’une des trois grandeurs des deux autres.
:::

:::esempio{titolo="Trouver une hauteur"}
L’aire d’un rectangle est $A=bh$. Si l’aire $A=18\,\mathrm{m^2}$ et la base $b=6\,\mathrm{m}$ sont connues, diviser par la base, ce qui est positif. Cela donne
$$
h=\frac{A}{b}=\frac{18\,\mathrm{m^2}}{6\,\mathrm{m}}=3\,\mathrm{m}.
$$
Les unités sont $\mathrm{m^2}$ divisées par $\mathrm{m}$, de sorte que le reste de l’unité est le mètre. Le résultat représente une longueur, selon les besoins. Le remplacer dans la formule originale donne à nouveau $6\cdot3=18\,\mathrm{m^2}$.
:::

## Proportionnalité

:::definizione{#proporzionalita-diretta titolo="Grandeurs directement proportionnelles"}
Deux grandeurs positives sont **directement proportionnel** lorsque leur rapport demeure constant. Les noter par $x$ et $y$, nous écrivons
$$
y=kx,
\qquad k=\frac{y}{x},
$$
où $k$ est la constante de proportionnalité. Si $x$ double, $y$ double aussi. Si $x$ triple, $y$ triple aussi.

Pour un matériau homogène donné dans les mêmes conditions, la masse et le volume sont directement proportionnels. Si la masse volumique est de $2\,\mathrm{g/cm^3}$, les volumes de $1$, $2$ et $3\,\mathrm{cm^3}$ correspondent à des masses de $2$, $4$ et $6\,\mathrm{g}$. Le rapport masse/volume reste $2\,\mathrm{g/cm^3}$.

::grafico{f="2*x" xmin=0 xmax=4 ymin=0 ymax=8 nomi="V,m" punti="1,2;2,4;3,6" legenda="m=\rho V" titolo="Masse en grammes et volume en centimètres cubes pour une masse volumique de $\rho=2\,\mathrm{g/cm^3}$."}
:::

:::definizione{#proporzionalita-inversa titolo="Grandeurs inversement proportionnelles"}
Deux grandeurs positives sont **inversement proportionnelle** lorsque leur produit reste constant. Nous écrivons
$$
xy=k,
\qquad y=\frac{k}{x}.
$$
Si $x$ double, $y$ est réduit de moitié car le produit doit rester le même. Pour les rectangles avec une surface fixe $A=12\,\mathrm{cm^2}$, la base et la hauteur sont inversement proportionnelles. Les paires $b=2\,\mathrm{cm}$, $h=6\,\mathrm{cm}$ et $b=4\,\mathrm{cm}$, $h=3\,\mathrm{cm}$ donnent toutes deux une aire de $12\,\mathrm{cm^2}$.

::grafico{f="12/x" xmin=0 xmax=8 ymin=0 ymax=12 nomi="b,h" punti="2,6;4,3;6,2" legenda="h=\dfrac{A}{b}" titolo="Base et hauteur en centimètres pour rectangles d’une surface de $12\,\mathrm{cm^2}$."}
:::

## Tableaux et graphiques

:::definizione{#grafici titolo="Placer des données dans un repère"}
Un tableau énumère des paires de valeurs correspondantes. Un **Graphique cartésien** représente chaque paire en un point. L’axe horizontal représente la première grandeur et l’axe vertical la seconde. Pour placer le point sur le graphique, repérer d’abord son abscisse, puis son ordonnée.

Par exemple, la paire $V=2\,\mathrm{cm^3}$, $m=4\,\mathrm{g}$ est représentée par le point avec les coordonnées $(2,4)$ lorsque les axes utilisent ces unités. Le nom de chaque grandeur et son unité rendent le graphique lisible. Les marques sur les deux axes peuvent utiliser des échelles différentes. Sur chaque échelle, des incréments numériques égaux correspondent à des intervalles égaux.
:::

:::osservazione{#retta-con-intercetta titolo="Droite et valeur initiale"}
Un conteneur vide a une masse de $2\,\mathrm{g}$. Un liquide avec une masse volumique $1\,\mathrm{g/cm^3}$ lui est ajouté. Si $V$ est le volume du liquide en centimètres cubes, la masse totale en grammes augmente selon $m=2+V$. Le terme $2$ représente la masse déjà présente lorsque le volume de liquide est nul.

Le graphique est une droite qui traverse l’axe vertical à $2$. Pour $V=1$, le rapport numérique $\dfrac{m}{V}$ est $3$. Pour $V=2$, c’est $2$. Les rapports diffèrent, donc cette relation n’est pas une proportionnalité directe. L’augmentation de masse au-dessus de la masse initiale est toutefois directement proportionnelle au volume ajouté.

::grafico{f="x+2" xmin=0 xmax=6 ymin=0 ymax=8 nomi="V,m" punti="0,2;1,3;2,4;4,6" legenda="m=m_0+\rho V" titolo="Volume liquide en centimètres cubes et masse totale en grammes pour un contenant de masse $m_0=2\,\mathrm{g}$."}
:::

:::osservazione{titolo="Points mesurés et relation proposée"}
Chaque point mesuré représente une paire de valeurs observées. Une droite entre les points représente soit un choix de la façon des connecter, soit une relation proposée qui décrit les données. L’utilisation de la droite pour les valeurs intermédiaires nécessite l’hypothèse que la relation existe également entre les mesures.

Les paires numériques $(1,2)$, $(2,4)$ et $(3,6)$ sont compatibles avec la relation $y=2x$. Si elle est maintenue sur l’intervalle en question, $x=2.5$ correspond à $y=5$. Un ensemble limité de points ne prouve pas à lui seul que la même loi est valable pour toutes les valeurs en dehors de l’intervalle observé.
:::
