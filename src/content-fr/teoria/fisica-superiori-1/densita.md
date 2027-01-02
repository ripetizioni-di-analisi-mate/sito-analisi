---
titolo: "Masse volumique"
sommario: "Déterminer la masse volumique d’un matériau et mesurer un volume par déplacement d’eau. Étudier les objets creux, les mélanges et les graphiques reliant masse et volume."
---

Un cube de fer et un cube en bois de même taille ont des masses différentes. Ce chapitre explique comment calculer la masse volumique, c’est-à-dire la masse en grammes de chaque centimètre cube de matière, et comment l’utiliser pour déterminer des masses et des volumes que l’on ne peut pas mesurer directement.

## Masse volumique d’un matériau

:::definizione{#definizione titolo="Masse par unité de volume"}
La **masse** d’un corps caractérise la quantité de matière qui le constitue. Elle se mesure à l’aide d’une balance, en grammes ($\mathrm{g}$) ou en kilogrammes ($\mathrm{kg}$). On la note $m$. Le **volume** est l’espace qu’occupe le corps. On le note $V$. Un cube d’un centimètre de côté a un volume d’un **centimètre cube** ($1\,\mathrm{cm}^3$).

Pour un corps de masse $m$ et de volume $V>0$ (lire « $V$ supérieur à zéro »), la **masse volumique moyenne** est le rapport de la masse au volume. On divise donc la masse par le volume.
$$
\rho=\frac{m}{V}.
$$
La lettre grecque $\rho$ est prononcée *kh*. La masse volumique indique la quantité de masse correspondant à une unité de volume. Un bloc avec la masse $180\,\mathrm{g}$ et le volume $60\,\mathrm{cm}^3$ a la masse volumique $\dfrac{180}{60}=3\,\mathrm{g/cm^3}$, lire *3 grammes par centimètre cube*. Le bloc est **homogène**, c’est-à-dire fait du même matériau à chaque point. Chaque centimètre cube du bloc contient donc trois grammes de matériau.

Deux corps faits du même matériau homogène, un petit et un grand, ont la même masse volumique. C’est pourquoi la masse volumique est utilisée pour identifier un matériau.
:::

:::osservazione{#omogeneita titolo="La taille de l’échantillon"}
Dans un laboratoire, la partie de matériau qui est mesurée est appelée **échantillon**. Dans un matériau homogène, toutes les parties, petites ou grandes, ont la même masse volumique, à condition que la température et la pression soient les mêmes. L’état est nécessaire car presque tous les matériaux se développent lorsqu’ils sont chauffés. La masse reste la même et le volume augmente, donc la masse volumique diminue. La pression, c’est-à-dire la compression du matériau de l’extérieur, modifie également le volume.

Le bloc $180\,\mathrm{g}$ est coupé en deux. Chaque moitié a une masse $90\,\mathrm{g}$ et un volume $30\,\mathrm{cm}^3$, donc sa masse volumique est $\dfrac{90}{30}=3\,\mathrm{g/cm^3}$. Le rapport est le même que pour l’ensemble du bloc parce que la masse et le volume ont tous deux été multipliés par $\dfrac12$. Dans le graphique, le point $P$ représente la moitié du bloc et le point $Q$ de l’ensemble du bloc.

Si l’échantillon contient différents matériaux, par exemple une pierre traversée par une veine de métal, $\dfrac{m}{V}$ est la masse volumique moyenne de l’échantillon entier. Trouver la masse volumique d’un seul matériau nécessite la masse et le volume de ce matériau seulement.
:::

::grafico{f="3*x" xmin=0 xmax=70 ymin=0 ymax=215 punti="30,90,pieno,P;60,180,pieno,Q" nomi="V (cm³),m (g)" legenda="m=3V" titolo="Pour P et Q, la valeur de masse en grammes est trois fois la valeur de volume en centimètres cubes"}

## Problèmes inverses

:::teorema{#inverse titolo="Calculer la masse ou le volume"}
Une **grandeur** est une propriété mesurable, comme la masse ou le volume. La formule $\rho=\dfrac{m}{V}$ relie trois quantités. Quand deux sont connus, le troisième est trouvé.

Une équation a deux **côtés**, les expressions à gauche et à droite du signe $=$. L’équation $\rho=\dfrac{m}{V}$ est définie pour $V>0$, car la division par zéro n’existe pas. Multiplier les deux côtés par $V$ donne $m=\rho V$. Si $\rho>0$, diviser les deux côtés de $m=\rho V$ par $\rho$ donne $V=\dfrac{m}{\rho}$.

Pour un échantillon avec masse volumique $2.5\,\mathrm{g/cm^3}$ et volume $40\,\mathrm{cm}^3$, la masse est $2.5\cdot40=100\,\mathrm{g}$. À l’inverse, $100\,\mathrm{g}$ de cette matière occupe $\dfrac{100}{2.5}=40\,\mathrm{cm}^3$. Les unités sont calculées avec les nombres :
$$
2.5\,\frac{\mathrm{g}}{\mathrm{cm^3}}\cdot40\,\mathrm{cm^3}=100\,\mathrm{g},
\qquad
\frac{100\,\mathrm{g}}{2.5\,\dfrac{\mathrm{g}}{\mathrm{cm^3}}}=40\,\mathrm{cm^3}.
$$
Dans le premier calcul, les centimètres cubes du volume annulent avec ceux du dénominateur de la masse volumique. Dans la seconde, le gramme de la masse annule avec le gramme contenu dans la masse volumique.

À masse volumique constante, si le volume double, la masse double aussi. Deux quantités avec cette propriété sont dites être **directement proportionnel**.
:::

:::esempio{titolo="Différence de volumes à masse volumique constante"}
Un fragment de $3\,\mathrm{cm}^3$ brise un bloc de matériau homogène avec la masse volumique $4\,\mathrm{g/cm^3}$. Le fragment est fait du même matériau, donc il a la même masse volumique. La relation $m=\rho V$ appliquée au fragment donne $4\cdot3=12\,\mathrm{g}$. La masse du bloc diminue donc de $12\,\mathrm{g}$, tandis que son volume diminue de $3\,\mathrm{cm}^3$. Le matériau restant conserve sa masse volumique originale, car il est le même matériau.
:::

:::esempio{#variazione-volume titolo="Variations de volume à masse fixe"}
Un échantillon est scellé dans un contenant qui, peu importe l’entrée ou la sortie, conserve sa masse de $250\,\mathrm{g}$. Son volume passe de $100$ à $110\,\mathrm{cm^3}$. Dans la fraction $\dfrac{m}{V}$ seulement le **dénominateur** change, c’est-à-dire le nombre sous la droite de fraction.

Soit $\rho_i$ soit la masse volumique initiale et $\rho_f$ la masse volumique finale. Les petites lettres abaissées sont appelées **sous-titres**.
$$
\rho_i=\frac{250}{100}\,\mathrm{g/cm^3}=2.50\,\mathrm{g/cm^3},
\qquad
\rho_f=\frac{250}{110}\,\mathrm{g/cm^3}\simeq2.27\,\mathrm{g/cm^3}.
$$
Le symbole $\simeq$ est «environ égal à».

Pour la diminution relative, c’est-à-dire la partie de la valeur initiale perdue, la masse volumique finale est divisée par la masse volumique initiale :
$$
\frac{\rho_f}{\rho_i}=\frac{250}{110}\cdot\frac{100}{250}=\frac{100}{110}=\frac{10}{11}.
$$
La masse volumique finale est $\dfrac{10}{11}$ de la valeur initiale, donc la diminution est $1-\dfrac{10}{11}=\dfrac{1}{11}$ de la valeur initiale. En pourcentage, $\dfrac{1}{11}\simeq0.091$, ou environ $9.1\%$. Le volume a augmenté de $10\,\mathrm{cm^3}$ sur $100\,\mathrm{cm^3}$, c’est-à-dire de $10\%$.

Les deux pourcentages diffèrent parce que, à masse, masse volumique et volume fixes sont **inversement proportionnelle**. Leur produit $\rho V=m$ reste en effet constant. Le volume a été multiplié par $\dfrac{11}{10}$, donc la masse volumique a été multipliée par $\dfrac{10}{11}$. Le cas du fragment se case suit une relation différente, car il baisse la masse et le volume ensemble et la masse volumique reste la même.
:::

## Unités de masse volumique

::::teorema{#unita titolo="Kilogrammes par mètre cube et grammes par centimètre cube"}
Le **Système international**, abrégé **SI**, est l’ensemble d’unités de mesure adoptées dans le monde entier. Dans l’IS, la masse est mesurée en kilogrammes ($\mathrm{kg}$) et le volume en mètres cubes ($\mathrm{m^3}$). Un mètre cube est le volume d’un cube d’un côté d’un mètre. L’unité SI de masse volumique est donc le kilogramme par mètre cube, $\mathrm{kg/m^3}$.

Une masse volumique de $1\,\mathrm{g/cm^3}$ équivaut à $1000\,\mathrm{kg/m^3}$. Pour la conversion inverse, la valeur SI est divisée par mille. L’eau a une masse volumique d’environ $1\,\mathrm{g/cm^3}$, donc un mètre cube d’eau a une masse d’environ mille kilogrammes.

Pour les liquides, on utilise également le **litre** ($\mathrm{L}$), qui est le volume d’un cube avec un côté de $10\,\mathrm{cm}$, c’est-à-dire $1000\,\mathrm{cm^3}$, et le **millilitre** ($\mathrm{mL}$), un millième de litre. Par conséquent, $1\,\mathrm{mL}=1\,\mathrm{cm^3}$ et $1\,\mathrm{g/mL}=1\,\mathrm{g/cm^3}$. La masse volumique $1\,\mathrm{kg/L}$ est également la même, parce que $\dfrac{1000\,\mathrm{g}}{1000\,\mathrm{cm^3}}=1\,\mathrm{g/cm^3}$. Le **milligramme** ($\mathrm{mg}$) est un millième de gramme, donc $0.6\,\mathrm{g/mL}$ est égal à $0.6\cdot1000=600\,\mathrm{mg/mL}$.

:::dimostrazione
Le gramme est écrit en kilogrammes et le centimètre cube en mètres cubes.

- Un kilogramme est $1000\,\mathrm{g}$, donc $1\,\mathrm{g}$ est un millième de kilogramme, qui est écrit $10^{-3}\,\mathrm{kg}$.
- Un mètre est $100\,\mathrm{cm}$, donc un cube d’un côté d’un mètre contient des petits cubes $100\cdot100\cdot100=10^{6}$ d’un côté d’un centimètre. $1\,\mathrm{cm^3}$ est donc un millionième de mètre cube, qui est écrit $10^{-6}\,\mathrm{m^3}$.

Dans le rapport $1\,\mathrm{g}$ à $1\,\mathrm{cm}^3$, le numérateur devient $10^{-3}\,\mathrm{kg}$ et le dénominateur devient $10^{-6}\,\mathrm{m}^3$. Le rapport des facteurs est de $\dfrac{10^{-3}}{10^{-6}}=10^3$, car diviser le millième par le millionième est le même que le calcul de $\dfrac{1\,000\,000}{1000}=1000$. Ce même facteur convertit toute valeur numérique exprimée en grammes par centimètre cube.
:::
::::

:::esempio{titolo="Quels facteurs peut-on simplifier ?"}
Un liquide avec la masse $600\,\mathrm{g}$ occupe $0.80\,\mathrm{L}$.

- **Dans $\mathrm{kg/L}$.** Il suffit de convertir la masse : $600\,\mathrm{g}=0.600\,\mathrm{kg}$. Le rapport est $\dfrac{0.600\,\mathrm{kg}}{0.80\,\mathrm{L}}=0.75\,\mathrm{kg/L}$.
- **Dans $\mathrm{kg/m^3}$.** Un litre est $1000\,\mathrm{cm^3}$ et chaque centimètre cube est $10^{-6}\,\mathrm{m^3}$, donc $1\,\mathrm{L}=10^{-3}\,\mathrm{m}^3$ et un mètre cube contient mille litres. Un mètre cube de liquide a donc mille fois la masse d’un litre, et la masse volumique est $0.75\cdot1000=750\,\mathrm{kg/m^3}$.
- **Dans $\mathrm{g/cm^3}$.** Le volume est $0.80\,\mathrm{L}=800\,\mathrm{cm^3}$, donc la masse volumique est $\dfrac{600\,\mathrm{g}}{800\,\mathrm{cm^3}}=0.75\,\mathrm{g/cm^3}$.

La valeur de $\mathrm{g/cm^3}$ est égale à la valeur de $\mathrm{kg/L}$, car aller de $\mathrm{kg/L}$ à $\mathrm{g/cm^3}$ multiplie le numérateur et le dénominateur par mille. Dans le graphique, le point $P$ représente ce liquide, avec $0.75$ sur l’axe horizontal et $750$ sur l’axe vertical.
:::

::grafico{f="1000*x" xmin=0 xmax=3 ymin=0 ymax=3000 punti="0.75,750,pieno,P" nomi="ρ (g/cm³),ρ (kg/m³)" legenda="\rho_{\mathrm{kg/m^3}}=1000\rho_{\mathrm{g/cm^3}}" titolo="Pour une même masse volumique, la valeur en kg/m³ est mille fois celle en g/cm³"}

## Mesurer le volume d’un objet de forme irrégulière

:::osservazione{#spostamento titolo="Immersion et tare"}
Un **cylindre gradué** est un grand récipient étroit avec une échelle de marques qui montre le volume du liquide à l’intérieur. Il mesure le volume d’un solide de forme irrégulière, comme une pierre. Le volume du liquide est lu avant que le solide ne soit submergé, $V_i$ (lecture initiale), et ensuite $V_f$ (lecture finale). Le solide prend la place d’une partie du liquide, donc le niveau augmente. Le volume du solide est
$$
V=V_f-V_i.
$$
Les deux lectures comprennent le liquide original, qui annule dans la différence. La formule est retenue si ces conditions sont remplies :

- le solide est entièrement submergé ;
- le solide n’est pas **poreux**, c’est-à-dire qu’il n’a pas de petits trous que le liquide entre et qu’il n’absorbe pas le liquide ;
- aucune bulle d’air ne reste sur le solide ;
- Aucun liquide ne quitte le cylindre.

Si le niveau passe de $28$ à $40\,\mathrm{mL}$, le volume du solide est $40-28=12\,\mathrm{mL}$, c’est-à-dire $12\,\mathrm{cm}^3$, parce que $1\,\mathrm{mL}=1\,\mathrm{cm}^3$. Pour une masse de $36\,\mathrm{g}$, la masse volumique est de $\dfrac{36}{12}=3\,\mathrm{g/cm^3}$.
:::

::grafico{assi=0 uguale=1 xmin=-1 xmax=9 ymin=-1 ymax=7 linee="0,6 0,0 2,0 2,6;5,6 5,0 7,0 7,6" poligoni="0,0 2,0 2,2.8 0,2.8;5,0 7,0 7,4 5,4;5.4,0.8 6.6,0.8 6.6,2.8 5.4,2.8" etichette="1,3.12,28 mL;6,4.35,40 mL" titolo="Avant et après l’immersion : le solide déplace 12 mL de liquide"}

:::attenzione{#condizioni-immersione titolo="Ce que le volume déplacé inclut"}
La différence $V_f-V_i$ mesure tout ce qui est entré dans le liquide entre les deux lectures.

- Un corps partiellement submergé déplace le volume de sa partie sous la surface.
- Une bulle d’air attachée au corps déplace le liquide avec le corps et rend le volume plus grand. Avec une bulle de $1\,\mathrm{mL}$, un solide de $12\,\mathrm{cm^3}$ donne une différence de $13\,\mathrm{mL}$.
- Une perte de liquide change la lecture finale dans la direction opposée, car elle diminue le niveau final.
- Si un support de l’organisme entre également dans le liquide, sa contribution est incluse dans la lecture de référence ou soustraite séparément.

La configuration est donc vérifiée avant que la différence soit appliquée, c’est-à-dire comment le corps, le liquide et tout support sont disposés.
:::

:::esempio{#tara titolo="Trouver la masse de liquide par soustraction"}
Un récipient sec et vide placé sur l’échelle donne une lecture de $38\,\mathrm{g}$. Après que $18\,\mathrm{cm}^3$ du liquide ait été versé, la lecture est $74\,\mathrm{g}$. Cette deuxième lecture est la somme de la masse du réservoir et de la masse du liquide.

Le **Tarie** est la masse du conteneur vide, ici $38\,\mathrm{g}$. La soustraction de la tare donne la masse du liquide seul, $74-38=36\,\mathrm{g}$. La masse et le volume se réfèrent maintenant à la même quantité de liquide, et la masse volumique est $\dfrac{36}{18}=2\,\mathrm{g/cm^3}$. En utilisant la masse totale, on obtient $\dfrac{74}{18}\simeq4.1\,\mathrm{g/cm^3}$. Cette valeur est supérieure à la masse volumique du liquide car elle inclut la masse du contenant.
:::

:::esempio{#tara-del-sostegno titolo="Mesure avec un support immergé"}
Un objet irrégulier de masse $42\,\mathrm{g}$ doit être maintenu entièrement immergé sans toucher le fond du cylindre. C’est pourquoi il est fixé à un support rigide, aussi appelé support, qui pénètre aussi dans le liquide. Les lectures sont les suivantes.

| Configuration | Lecture (mL) |
| --- | ---: |
| Liquide seul | 22 |
| Liquide et détenteur | 24 |
| Liquide, support et objet | 39 |

Entre la deuxième et la troisième lecture, seul l’objet a entré le liquide, de sorte que la deuxième ligne est la référence utilisée pour isoler le volume de l’objet. La soustraction de $24\,\mathrm{mL}$ à partir de $39\,\mathrm{mL}$ donne $15\,\mathrm{mL}$, c’est-à-dire $15\,\mathrm{cm^3}$. Ainsi, $\rho=\dfrac{42}{15}\,\mathrm{g/cm^3}=2.8\,\mathrm{g/cm^3}$.

La première ligne sert à vérifier le résultat. Entre la première et la troisième lecture, la hausse totale est de $39-22=17\,\mathrm{mL}$. De ceux-ci, $24-22=2\,\mathrm{mL}$ vient du support et le reste $17-2=15\,\mathrm{mL}$ de l’objet, comme déjà trouvé.

Si tous les $17\,\mathrm{mL}$ étaient utilisés, le dénominateur serait plus grand que le volume de l’objet. Le résultat serait $\dfrac{42}{17}\simeq2.5\,\mathrm{g/cm^3}$, une masse volumique trop faible. La correction exige que le titulaire soit submergé de la même manière dans les deux dernières lectures, de sorte qu’il déplace la même quantité de liquide.
:::

## Solides de forme régulière et plaques

:::osservazione{#geometria titolo="Déterminer le volume avant de calculer la masse"}
Pour un solide de forme régulière, le volume est obtenu à partir des longueurs de ses côtés, sans submersion. Un **boîte rectangulaire** (un cuboïde) est un solide avec six faces rectangulaires, comme une boîte ou une brique. Son volume est le produit de la surface de base $A$ et de la hauteur $h$, c’est-à-dire $V=Ah$. Un **Feuille** est une boîte rectangulaire très fine, et sa hauteur est appelée son **épaisseur**.

Les unités doivent être cohérentes, c’est-à-dire fondées sur la même unité de longueur. Une feuille a une surface $120\,\mathrm{cm}^2$ et une épaisseur $2\,\mathrm{mm}$. Un centimètre est de dix millimètres ($\mathrm{mm}$), donc l’épaisseur est de $\dfrac{2}{10}\,\mathrm{cm}=0.2\,\mathrm{cm}$. Le volume est $V=120\cdot0.2=24\,\mathrm{cm^3}$. Si la masse volumique est $2.5\,\mathrm{g/cm^3}$, la masse est $m=\rho V=2.5\cdot24=60\,\mathrm{g}$. Le volume est calculé d’abord parce qu’il apparaît dans la formule pour la masse.
:::

::grafico{assi=0 uguale=1 xmin=-0.5 xmax=7 ymin=-0.5 ymax=4.5 poligoni="0.5,1 5,1 6.3,2.3 1.8,2.3;0.5,1 0.5,0.65 5,0.65 5,1;5,1 5,0.65 6.3,1.95 6.3,2.3" etichette="3.4,1.72,A = 120 cm²;3.0,0.23,h = 2 mm" titolo="La surface de base et l’épaisseur déterminent le volume de la feuille. Diagramme à l’échelle"}

:::esempio{#lastra-forata titolo="Soustraire le volume d’une découpe"}
Une feuille rectangulaire a des côtés de $15\,\mathrm{cm}$ et $10\,\mathrm{cm}$ et une épaisseur de $4\,\mathrm{mm}$. Un trou carré de côté $5\,\mathrm{cm}$ est coupé à travers toute son épaisseur.

La zone du rectangle est $15\cdot10=150\,\mathrm{cm^2}$ et la zone du trou est $5\cdot5=25\,\mathrm{cm^2}$. La surface du matériau restant est $150-25=125\,\mathrm{cm^2}$.

L’épaisseur est de $4\,\mathrm{mm}=0.4\,\mathrm{cm}$ et est uniforme, c’est-à-dire la même à chaque point de la feuille. La surface restante est donc multipliée par l’épaisseur, qui donne $V=125\cdot0.4=50\,\mathrm{cm^3}$.

::grafico{assi=0 uguale=1 xmin=-2 xmax=18 ymin=-2 ymax=12 linee="0,0 15,0 15,10 0,10 0,0;5,2.5 10,2.5 10,7.5 5,7.5 5,2.5" segmenti="0,-0.8,15,-0.8;15.8,0,15.8,10" etichette="7.5,-1.35,15 cm;17,5,10 cm;7.5,5,5 cm" titolo="Vue en haut de la feuille. Soustraire la surface de la place intérieure de la surface du rectangle."}

Avec $\rho=2.7\,\mathrm{g/cm^3}$, la masse restante est $2.7\cdot50=135\,\mathrm{g}$.

Un contrôle traite séparément la pièce enlevée et la feuille intacte. La feuille intacte avait un volume $150\cdot0.4=60\,\mathrm{cm^3}$ et une masse $2.7\cdot60=162\,\mathrm{g}$. Le trou a un volume $25\cdot0.4=10\,\mathrm{cm^3}$, donc $2.7\cdot10=27\,\mathrm{g}$ a été enlevé. La différence $162-27=135\,\mathrm{g}$ donne la masse mesurable de la feuille avec le trou.
:::

:::esempio{#due-misure-volume titolo="Comparaison de deux mesures du même volume"}
Le volume d’un bloc rectangulaire est mesuré de deux façons.

**De la longueur du côté.** Les côtés mesurent $120$, $20$ et $5\,\mathrm{mm}$, de sorte que le volume géométrique est $120\cdot20\cdot5=12\,000\,\mathrm{mm^3}$. Un centimètre cube est un cube avec un côté de $10\,\mathrm{mm}$ et contient $10\cdot10\cdot10=1000\,\mathrm{mm^3}$. Par conséquent, $12\,000\,\mathrm{mm^3}=12\,\mathrm{cm^3}$.

**Par submersion.** Un cylindre gradué montre $28.0\,\mathrm{mL}$ avant et $39.5\,\mathrm{mL}$ après toute submersion. La différence est $39.5-28.0=11.5\,\mathrm{mL}$, c’est-à-dire $11.5\,\mathrm{cm^3}$. C’est la valeur centrale de la mesure.

Déterminer si les deux valeurs sont d’accord exige la valeur **incertitude** des valeurs mesurées. L’incertitude absolue d’une lecture est la plus grande distance entre la valeur lue et la valeur réelle. Supposons que chaque lecture ait une incertitude absolue de $0.5\,\mathrm{mL}$. La lecture initiale se situe alors entre $27.5$ et $28.5\,\mathrm{mL}$, et la dernière entre $39.0$ et $40.0\,\mathrm{mL}$.

Le volume minimal est obtenu en soustrayant la plus grande lecture initiale de la plus petite lecture finale. Le maximum utilise les paramètres opposés.
$$
V_{\min}=(39.0-28.5)\,\mathrm{cm^3}=10.5\,\mathrm{cm^3},
\qquad
V_{\max}=(40.0-27.5)\,\mathrm{cm^3}=12.5\,\mathrm{cm^3}.
$$
L’ensemble de valeurs comprises entre deux paramètres est appelé un **intervalle**. Deux mesures sont considérées comme étant **cohérente** lorsque leur différence s’explique par les incertitudes. La valeur géométrique de $12\,\mathrm{cm^3}$ se situe dans l’intervalle, de sorte que les deux mesures s’accordent dans la précision du cylindre gradué.

Si le solide a la masse $32.4\,\mathrm{g}$, sa masse volumique calculée en utilisant le volume géométrique est $\dfrac{32.4}{12}=2.7\,\mathrm{g/cm^3}$. La précision de la masse volumique dépend de la précision de la masse et de celle du volume, de sorte que le résultat est rapporté avec la mesure du volume qui a été utilisé.
:::

## Objets creux et masse volumique moyenne

:::definizione{#cavita titolo="Volume extérieur et volume de matière"}
Un objet **creux** a un espace vide à l’intérieur, le **cavité**, comme une balle de tennis de table. Le matériau qui enferme la cavité forme le **mur**. Le **volume extérieur** $V_e$ est l’espace occupé par l’objet tel qu’il est vu de l’extérieur. Il comprend le volume de paroi $V_m$ et le volume de cavité $V_c$, donc $V_e=V_m+V_c$ et $V_m=V_e-V_c$.

La cavité contient généralement de l’air, dont la masse est très petite par rapport à celle de la paroi. Une quantité est **négligeable** lorsqu’elle est si petite qu’elle est réglée à zéro dans les calculs. Si la masse de l’air est négligeable, la masse de l’objet est celle de la paroi, $m=\rho_m V_m$, où $\rho_m$ est la masse volumique du matériau. La masse volumique moyenne basée sur le volume externe est plutôt $\dfrac{m}{V_e}$. Il est plus petit que $\rho_m$, car le volume externe inclut également la cavité.

Pour $V_e=50\,\mathrm{cm}^3$, $V_c=30\,\mathrm{cm}^3$ et $\rho_m=4\,\mathrm{g/cm^3}$, le mur a un volume $V_m=50-30=20\,\mathrm{cm^3}$. La masse est $m=4\cdot20=80\,\mathrm{g}$ et la masse volumique moyenne est $\dfrac{80}{50}=1.6\,\mathrm{g/cm^3}$.
:::

::grafico{assi=0 uguale=1 xmin=-1 xmax=8 ymin=-1 ymax=6 poligoni="0,0 7,0 7,5 0,5" linee="1.5,1.1 5.5,1.1 5.5,3.9 1.5,3.9 1.5,1.1" etichette="3.5,2.5,cavité;0.7,4.5,mur" titolo="Volume externe comprend à la fois la cavité et la paroi"}

:::esempio{titolo="De la masse à la fraction de vide"}
Une coque $80\,\mathrm{g}$ est faite de matériau avec masse volumique $4\,\mathrm{g/cm^3}$ et a un volume externe $50\,\mathrm{cm}^3$.

- Le mur occupe $V_m=\dfrac{m}{\rho_m}=\dfrac{80}{4}=20\,\mathrm{cm}^3$.
- La cavité est $V_c=50-20=30\,\mathrm{cm}^3$.
- La fraction vide est le rapport du volume de cavité au volume externe : $\dfrac{30}{50}=0.60$. La cavité occupe donc $60\%$ du volume externe.

Le calcul suppose que la masse à l’intérieur de la cavité est négligeable. Si la cavité contenait un liquide, l’échelle mesurerait également la masse du liquide. Cette masse est considérée séparément et retirée du total avant de se diviser par $\rho_m$.
:::

:::esempio{#cavita-riempita titolo="Trouver le volume interne à partir de la masse ajoutée"}
Un réservoir rigide a un volume externe $50\,\mathrm{cm^3}$ et une masse vide $90\,\mathrm{g}$. La cavité entière est remplie d’un liquide de masse volumique $1.25\,\mathrm{g/cm^3}$ et l’échelle lit $130\,\mathrm{g}$. On présume que la masse de l’air que le liquide a remplacé est négligeable.

La coque, c’est-à-dire la paroi du conteneur, est la même dans les deux poids. La différence entre les deux lectures, $130-90=40\,\mathrm{g}$, est donc la masse du liquide. Le volume du liquide est de $\dfrac{m}{\rho}=\dfrac{40}{1.25}=32\,\mathrm{cm^3}$. Le liquide remplit la cavité entière, donc ce volume est égal au volume de la cavité.

::grafico{f="90+1.25*x" xmin=0 xmax=32 ymin=85 ymax=135 punti="0,90,pieno;32,130,pieno" nomi="V (cm³),m (g)" titolo="La masse monte à 130 g lorsque le contenant se remplit. La pente est la masse volumique du liquide."}

Le graphique montre l’échelle de lecture lorsque le liquide est versé. Chaque centimètre cube de liquide ajoute $1.25\,\mathrm{g}$. Cette augmentation de masse pour chaque centimètre cube est la **pente** de la droite.

Le matériau dans le mur occupe $50-32=18\,\mathrm{cm^3}$. La masse volumique du matériau est donc de $\dfrac{90}{18}=5\,\mathrm{g/cm^3}$. Ce rapport contient la masse et le volume de la paroi seule. Le rapport $\dfrac{130}{50}=2.6\,\mathrm{g/cm^3}$ est plutôt la masse volumique moyenne du récipient rempli, en fonction de son volume externe.
:::

## Comparaison des échantillons

:::teorema{#confronti titolo="Volume égal, masse égale ou même matériau"}
- **Volume égal.** Par $m=\rho V$, la masse la plus élevée correspond à la plus grande masse volumique.
- **Masse égale.** Par $V=\dfrac{m}{\rho}$, la plus grande masse volumique correspond au volume plus petit. Avec $60\,\mathrm{g}$ chacun, un matériau de $2\,\mathrm{g/cm^3}$ occupe $30\,\mathrm{cm^3}$ et un de $3\,\mathrm{g/cm^3}$ occupe $20\,\mathrm{cm^3}$.
- **Différentes masses et volumes.** Les deux ratios sont calculés et comparés. Un échantillon de $90\,\mathrm{g}$ et $30\,\mathrm{cm}^3$ a une masse volumique $\dfrac{90}{30}=3\,\mathrm{g/cm^3}$. Un deuxième échantillon de $120\,\mathrm{g}$ et $60\,\mathrm{cm}^3$ a une masse volumique $\dfrac{120}{60}=2\,\mathrm{g/cm^3}$. La seconde a plus de masse parce qu’elle occupe deux fois le volume.
- **Le même matériau.** Deux échantillons du même matériau homogène ont la même masse volumique même si leurs masses et volumes sont différents.
:::

:::osservazione{#intervallo-densita titolo="Les incertitudes peuvent changer la comparaison"}
Un échantillon a une masse entre $117$ et $119\,\mathrm{g}$ et un volume entre $39$ et $41\,\mathrm{cm^3}$. Une fraction est plus petite lorsque le numérateur est petit et que le dénominateur est grand. Sans autre information, le ratio le plus bas provient donc de la plus petite masse et du plus grand volume. Le plus haut vient des deux autres extrêmes.

$$
\frac{117}{41}\,\mathrm{g/cm^3}\leq\rho\leq\frac{119}{39}\,\mathrm{g/cm^3}.
$$

Le symbole $\leq$ est « inférieur ou égal à ». L’exécution des divisions donne $\dfrac{117}{41}\simeq2.85$ et $\dfrac{119}{39}\simeq3.05$, donc l’intervalle court d’environ $2.85$ à $3.05\,\mathrm{g/cm^3}$.

La valeur centrale, calculée avec la masse centrale $118\,\mathrm{g}$ et le volume central $40\,\mathrm{cm^3}$, est $\dfrac{118}{40}=2.95\,\mathrm{g/cm^3}$ et inférieure à $3$. Une masse volumique de $3\,\mathrm{g/cm^3}$ se situe néanmoins dans l’intervalle, donc elle est toujours cohérente avec les mesures. Un volume de $39.5\,\mathrm{cm^3}$ et une masse de $118.5\,\mathrm{g}$ sont tous deux autorisés, donnent exactement cette valeur, parce que $\dfrac{118.5}{39.5}=3$. Pour distinguer deux matériaux ayant des masses volumiques similaires, la masse ou le volume doit être mesuré avec une incertitude plus faible.

::grafico{f="117000/x;119000/x" xmin=39 xmax=41 ymin=2800 ymax=3090 punti="40,2950,pieno;39.5,3000,pieno" nomi="V (cm³),ρ (kg/m³)" legenda="m=117\,\mathrm{g};m=119\,\mathrm{g}" titolo="Pour chaque volume possible, les courbes lient les masses volumiques en fonction des masses mesurées."}

Dans le graphique, la masse volumique est en $\mathrm{kg/m^3}$, l’unité dans laquelle $2.95\,\mathrm{g/cm^3}$ devient $2950\,\mathrm{kg/m^3}$. Les deux points marqués sont la valeur centrale et le cas qui donne $3000\,\mathrm{kg/m^3}$.
:::

## Mélanges

:::osservazione{#miscele titolo="Additivité des masses et hypothèse sur les volumes"}
Un **mélange** est obtenu en combinant deux ou plusieurs matériaux, appelés **composantes**. Lorsque rien n’est perdu, la masse du mélange est la somme des masses des composantes. Les volumes sont dits **additif** si le volume final est la somme des volumes de départ. L’additivité est une hypothèse et n’est pas toujours satisfaite. L’eau et l’alcool, par exemple, occupent une fois le mélange un peu moins que la somme de leurs volumes.

Deux composantes avec masses volumiques $\rho_1$ et $\rho_2$ et volumes $V_1$ et $V_2$ ont des masses $\rho_1V_1$ et $\rho_2V_2$. Avec les volumes additifs, la masse volumique du mélange est la masse totale divisée par le volume total. Elle est indiquée par l’sous-titre $\mathrm{mix}$ :
$$
\rho_{\mathrm{mix}}=\frac{\rho_1V_1+\rho_2V_2}{V_1+V_2}.
$$
Pour $10\,\mathrm{cm^3}$ d’un liquide de $1\,\mathrm{g/cm^3}$ et $30\,\mathrm{cm^3}$ d’un liquide de $3\,\mathrm{g/cm^3}$, cela donne $\dfrac{1\cdot10+3\cdot30}{10+30}=\dfrac{100}{40}=2.5\,\mathrm{g/cm^3}$.

Chaque masse volumique est multipliée par le volume de son composant, qui agit comme un *poids*. Une moyenne calculée de cette façon est appelée une **moyenne pondérée**. La **moyenne arithmétique** de deux nombres est plutôt la moitié de leur somme. Des volumes égaux donnent la moyenne arithmétique des deux masses volumiques. Avec différents volumes, la masse volumique finale est plus proche de celle de la composante avec le plus grand volume. Dans l’exemple, le résultat $2.5$ est plus proche de $3$ que de $1$, alors que la moyenne arithmétique est de $\dfrac{1+3}{2}=2$.
:::

:::esempio{#volume-finale titolo="Lorsque le volume final est mesuré"}
Un volume de $40\,\mathrm{cm}^3$ d’un liquide avec masse volumique $1\,\mathrm{g/cm^3}$ est mélangé avec $30\,\mathrm{cm}^3$ d’un second liquide avec masse volumique $2\,\mathrm{g/cm^3}$. Les masses sont $1\cdot40=40\,\mathrm{g}$ et $2\cdot30=60\,\mathrm{g}$. Si la masse est conservée, le total est $40+60=100\,\mathrm{g}$.

Après mélange, le volume mesuré est $65\,\mathrm{cm}^3$, inférieur à la somme $40+30=70\,\mathrm{cm^3}$. Dans ce cas, les volumes ne sont pas additifs. La masse volumique est de $\dfrac{100}{65}\,\mathrm{g/cm^3}$, c’est-à-dire environ $1.54\,\mathrm{g/cm^3}$. Le volume final mesuré est utilisé, car c’est le volume que le mélange occupe. La valeur $40+30$ donnerait $\dfrac{100}{70}\simeq1.43\,\mathrm{g/cm^3}$ et assumerait l’additivité, qui n’est pas satisfaite ici.
:::

:::esempio{#masse-uguali titolo="Un mélange de masses égales"}
Deux composantes de $120\,\mathrm{g}$ ont chacun des masses volumiques de $2$ et $6\,\mathrm{g/cm^3}$. Leurs volumes initiaux sont trouvés avec $V=\dfrac{m}{\rho}$ et sont $\dfrac{120}{2}=60\,\mathrm{cm^3}$ et $\dfrac{120}{6}=20\,\mathrm{cm^3}$. Si le volume total est leur somme, alors $V=60+20=80\,\mathrm{cm^3}$. La masse totale est de $120+120=240\,\mathrm{g}$, donc $\rho_{\mathrm{mix}}=\dfrac{240}{80}=3\,\mathrm{g/cm^3}$. La composante moins dense occupe $\dfrac{60}{80}=\dfrac34$ du volume tout en contribuant à la moitié de la masse.

La moyenne arithmétique des masses volumiques, $\dfrac{2+6}{2}=4\,\mathrm{g/cm^3}$, serait obtenue si les deux volumes étaient égaux. Pour vérifier cela, laissez $f$ être la **fraction du volume** de la composante plus dense, c’est-à-dire son volume divisé par le volume total. La composante la moins dense occupe la fraction restante, $1-f$. Un centimètre cube de mélange contient $f\,\mathrm{cm^3}$ de la composante le plus dense, avec une masse de $6f$ grammes, et $(1-f)\,\mathrm{cm^3}$ de l’autre, avec une masse de $2(1-f)$ grammes. Par conséquent
$$
\rho_{\mathrm{mix}}=2(1-f)+6f=2+4f
\qquad\text{dans }\mathrm{g/cm^3}.
$$
Ici $f=\dfrac{20}{80}=\dfrac14$ et la formule donne $2+4\cdot\dfrac14=3$. Pour atteindre $4\,\mathrm{g/cm^3}$, il faut $2+4f=4$, c’est-à-dire $4f=2$ et $f=\dfrac12$.

::grafico{f="2+0.04*x" xmin=0 xmax=100 ymin=1.5 ymax=6.5 punti="25,3,pieno,A;50,4,pieno,B" nomi="Part en volume (%),ρ (g/cm³)" titolo="A indique des masses égales. À B, la composante la plus dense occupe la moitié du volume."}

Dans le graphique, l’axe horizontal montre la part de volume de la composante la plus dense, c’est-à-dire la fraction $f$ écrite en pourcentage. Le graphique indique la masse volumique d’une composition, ou la composition qui donne une masse volumique spécifiée.
:::

## Graphique de la masse en fonction du volume

:::osservazione{#grafico titolo="La masse volumique correspond à la pente"}
Plusieurs parties du même matériau homogène sont mesurées et chacune est tracée en un point sur un graphique. Le volume va sur l’axe horizontal, appelé l’axe de **Abscisses** (axe des x), et la masse sur l’axe vertical, appelé l’axe de **Coordonnées** (axe des y). La loi $m=\rho V$ décrit une droite à travers l’**origine**, le point où les deux axes se rencontrent, car le volume zéro correspond à la masse zéro.

La **pente** d’une droite est le montant de chaque unité déplacée horizontalement. Compte tenu de deux points de la droite, la pente est $\dfrac{\Delta m}{\Delta V}$. La lettre grecque $\Delta$ (delta) indique la différence entre deux valeurs de la même quantité. Un matériau de $2\,\mathrm{g/cm^3}$ a une masse $2\,\mathrm{g}$ pour $1\,\mathrm{cm^3}$ et $8\,\mathrm{g}$ pour $4\,\mathrm{cm^3}$, donc
$$
\frac{\Delta m}{\Delta V}=\frac{8-2}{4-1}=\frac{6}{3}=2.
$$
La pente est égale à la masse volumique. Avec une masse en grammes et un volume en centimètres cubes, il a des unités de $\mathrm{g/cm^3}$.

Une droite plus raide représente plus de masse pour le même volume, c’est-à-dire une plus grande masse volumique. Dans la figure, à un volume de $4\,\mathrm{cm^3}$, le point $A$ a une masse $8\,\mathrm{g}$ et le point $B$ a une masse $12\,\mathrm{g}$.

Le renversement des axes inverse le rapport. Avec la masse sur l’axe horizontal et le volume sur l’axe vertical, la pente est $\dfrac{\Delta V}{\Delta m}$, ce qui vaut $\dfrac{1}{\rho}$ et est mesurée en $\mathrm{cm^3/g}$.
:::

::grafico{f="2*x;3*x" xmin=0 xmax=5 ymin=0 ymax=16 nomi="V (cm³),m (g)" legenda="ρ = 2 g/cm³;ρ = 3 g/cm³" punti="4,8,pieno,A;4,12,pieno,B" titolo="À des volumes égaux, la droite plus raide donne la plus grande masse"}

:::esempio{#intercetta titolo="Séparer la tare de la pente"}
Un récipient est pesé plusieurs fois avec différents volumes du même liquide à l’intérieur. L’échelle donne la masse totale, le récipient plus le liquide. Deux mesures donnent les paires $(10;70)$ et $(30;110)$, où le premier nombre est le volume en centimètres cubes et le second la masse totale en grammes.

Entre les deux mesures seulement la quantité de changement liquide. La pente est $\dfrac{110-70}{30-10}=\dfrac{40}{20}=2\,\mathrm{g/cm^3}$ et la masse volumique du liquide.

Dans la première mesure, le $10\,\mathrm{cm^3}$ du liquide a une masse $2\cdot10=20\,\mathrm{g}$, de sorte que la masse à volume zéro est $70-2\cdot10=50\,\mathrm{g}$, la tare. Sur le graphique, c’est l’ordonnée du point où la droite rencontre l’axe vertical, qui est appelé le **Intercepter**. La droite a l’équation $m=50+2V$ et ne passe pas par l’origine.

La division de la masse totale par le volume d’une seule mesure comprendrait la tare. La première mesure donnerait $\dfrac{70}{10}=7\,\mathrm{g/cm^3}$, une valeur qui surestime la masse volumique du liquide.
:::

:::esempio{#grafici-con-tara titolo="Deux récipients qui donnent la même indication"}
Deux liquides différents sont versés dans des récipients $A$ et $B$. Les droites mesurées sont
$$
m_A=42+1.2V,
\qquad
m_B=18+2.4V,
$$
avec volume en centimètres cubes et masse totale en grammes. Dans chaque formule, le premier nombre est la tare, c’est-à-dire la masse à zéro volume, et le nombre qui multiplie $V$ est la masse volumique du liquide.

Vide, le récipient $A$ a la plus grande masse, avec une tare de $42\,\mathrm{g}$. Le liquide de $B$ est plus dense parce que sa masse augmente de $2.4\,\mathrm{g}$ par centimètre cube, soit deux fois plus que l’autre liquide.

Pour trouver le volume auquel l’échelle donne la même lecture, les deux coordonnées, c’est-à-dire les deux masses totales, sont fixées à l’égal :
$$
\begin{aligned}
42+1.2V&=18+2.4V\\[6pt]
42-18&=2.4V-1.2V\\[6pt]
24&=1.2V\\[6pt]
V&=\frac{24}{1.2}=20.
\end{aligned}
$$
Le volume requis est $V=20\,\mathrm{cm^3}$. La lecture courante est $42+1.2\cdot20=66\,\mathrm{g}$.

Le liquide a une masse $1.2\cdot20=24\,\mathrm{g}$ en $A$ et $2.4\cdot20=48\,\mathrm{g}$ en $B$. Les lectures sont d’accord parce que le $24\,\mathrm{g}$ supplémentaire de liquide dans $B$ égale la différence entre les tares, $42-18=24\,\mathrm{g}$.

::grafico{f="42+1.2*x;18+2.4*x" xmin=0 xmax=35 ymin=0 ymax=110 punti="20,66,pieno,E" nomi="V (cm³),m (g)" legenda="\mathrm{A};\mathrm{B}" titolo="L’intersection E indique une masse totale égale, avec différentes masses et masses volumiques de tare."}

Pour les volumes inférieurs à $20\,\mathrm{cm^3}$, la droite de $A$ est plus élevée et pour les volumes plus importants, la droite de $B$ est plus élevée.
:::

:::attenzione{#controllo-terza-misura titolo="Vérifier la pente à l’aide d’une autre mesure"}
Un contenant lit $52\,\mathrm{g}$ lorsqu’il est vide et $72\,\mathrm{g}$ après que $10\,\mathrm{cm^3}$ d’un liquide ait été ajouté. Ces deux lectures donnent la tare, $52\,\mathrm{g}$, et la pente $\dfrac{72-52}{10}=2\,\mathrm{g/cm^3}$. La droite $m=52+2V$ est le **modèle**, c’est-à-dire la règle utilisée pour prédire les autres lectures. Si le même modèle tient jusqu’à $30\,\mathrm{cm^3}$, la masse totale prévue est $52+2\cdot30=112\,\mathrm{g}$.

Une troisième lecture, prise avec $30\,\mathrm{cm^3}$ de liquide, donne $116\,\mathrm{g}$ et est $116-112=4\,\mathrm{g}$ au-dessus de la prédiction. Si les données sont exactes, les trois points ne se trouvent pas sur une seule droite. L’augmentation de la deuxième à la troisième lecture est en effet de $116-72=44\,\mathrm{g}$ sur $30-10=20\,\mathrm{cm^3}$, c’est-à-dire $\dfrac{44}{20}=2.2\,\mathrm{g/cm^3}$, différent de $2\,\mathrm{g/cm^3}$.

La comparaison montre que le modèle ou les mesures doivent être vérifiés. Cette différence ne permet pas de dire si le liquide a changé, si l’échelle a été affectée ou si la lecture du volume a été inexacte.
:::
