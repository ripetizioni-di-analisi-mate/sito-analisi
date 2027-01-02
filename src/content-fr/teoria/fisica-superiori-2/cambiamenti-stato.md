---
titolo: "Changements d’état"
sommario: "Interpréter les courbes de chauffage, utiliser la chaleur latente et établir le bilan énergétique d’une fusion, d’une vaporisation ou d’une liquéfaction."
---

## États de la matière

:::definizione{#stati titolo="Solide, liquide et gaz"}
Toute substance se compose de particules très petites, molécules ou atomes. Une même substance peut se présenter sous trois états.

- Dans un **solide**, les particules oscillent autour de positions fixes sans changer continuellement de place. C’est pourquoi un solide a une forme propre.
- Dans un **liquide**, les particules restent proches les unes des autres et glissent les unes par rapport aux autres. Un liquide prend la forme du récipient qui le contient et conserve un volume presque constant.
- Dans un **gaz**, les particules sont beaucoup plus éloignées. L’**échantillon**, c’est-à-dire la portion de substance étudiée, occupe tout le volume disponible.

Le **système** est la partie de la matière à l’étude, par exemple le contenu d’un verre. Une **phase** est une partie du système dont les propriétés physiques, par exemple la rigidité et la masse volumique, sont les mêmes en tout point. La glace et l’eau liquide dans un verre sont faites des mêmes molécules, mais la glace est rigide et l’eau coule. Ils sont donc deux phases de la même substance.
:::

:::osservazione{#coexist titolo="Coexistence de phases à pression fixée"}
Un **substance pure** est fait d’une seule sorte de molécule, comme l’eau distillée. Deux phases sont **en équilibre** lorsqu’elles sont présentes ensemble et qu’elles ne grandissent pas au détriment de l’autre sans échange d’énergie avec l’extérieur. Une substance pure a deux phases d’équilibre à une seule température, appelée **température de transition**, qui dépend de la pression appliquée.

La **pression atmosphérique normale** est la pression moyenne de l’air au niveau de la mer et est d’environ $101\,\mathrm{kPa}$. Le pascal ($\mathrm{Pa}$) est l’unité de pression et un kilopascal est $1\,\mathrm{kPa}=1000\,\mathrm{Pa}$. À cette pression, l’eau liquide et la glace coexistent près de $0\,{}^\circ\mathrm C$.

Si l’énergie entre, une partie de la glace fond et la **fraction liquide**, c’est-à-dire la partie de la masse totale qui est liquide, augmente. Tant que les deux phases sont présentes, la température reste approximativement fixe à $0\,{}^\circ\mathrm C$. Si la pression change, la température de transition change aussi, de sorte qu’elle se retrouve pour la nouvelle pression.
:::

:::esempio{#frazioni titolo="Même température, différentes quantités de liquide"}
Deux récipients contiennent respectivement $0.100\,\mathrm{kg}$ et $0.200\,\mathrm{kg}$ de glace à $0\,{}^\circ\mathrm C$, sous pression atmosphérique normale. La joule ($\mathrm J$) est l’unité d’énergie et un kilojoule est $1\,\mathrm{kJ}=1000\,\mathrm J$. Chaque récipient reçoit $16.7\,\mathrm{kJ}$ d’énergie **utile**, c’est-à-dire $16.7\,\mathrm{kJ}$ qui atteint réellement la glace, et la température reste à zéro.

Le symbole $L_f$ indique l’énergie nécessaire pour faire fondre un kilogramme de glace. Pour l’eau $L_f=334\,\mathrm{kJ/kg}$, qui lit *334 kilojoules par kilogramme*. La même masse fond donc dans chaque récipient :
$$
\frac{16.7\,\mathrm{kJ}}{334\,\mathrm{kJ/kg}}=0.050\,\mathrm{kg}.
$$
Dans le premier récipient, cette masse est de $\dfrac{0.050}{0.100}=0.5$, c’est-à-dire la moitié de la glace. Dans la seconde, c’est $\dfrac{0.050}{0.200}=0.25$, c’est-à-dire un quart.

Dans les deux récipients, le thermomètre se lit $0\,{}^\circ\mathrm C$. La lecture du thermomètre montre donc que la fusion a lieu et ne montre pas combien est déjà devenu liquide. Pour distinguer les deux récipients, il faut mesurer la masse fondue ou l’énergie transférée pendant la fusion. Plus de glace nécessite plus d’énergie pour atteindre la même fraction fondue, et en effet, la fonte de la moitié de la glace prend $16.7\,\mathrm{kJ}$ dans le premier récipient et $33.4\,\mathrm{kJ}$ dans le second. La fraction fondue est égale à $1$, c’est-à-dire que toute la glace est liquide, seulement à la fin de la transition.

Dans le graphique, l’axe horizontal montre l’énergie reçue $Q$ en kilojoules et l’axe vertical le pourcentage fondu. La droite la plus raide appartient à l’échantillon $0.100\,\mathrm{kg}$, qui atteint $100\%$ à $33.4\,\mathrm{kJ}$. L’autre atteint $100\%$ à $66.8\,\mathrm{kJ}$.

::grafico{linee="0,0 33.4,100;0,0 66.8,100" punti="16.7,50,pieno;16.7,25,pieno" segmenti="16.7,0,16.7,50" etichette="19,45,50%;19,18,25%" xmin=0 xmax=72 ymin=0 ymax=112 nomi="Q (kJ),Fraction fondue (%)" titolo="Des apports d’énergie égaux fondent des masses égales. Le pourcentage fondu est plus élevé pour l’échantillon de 0,100 kg."}
:::

## Changements d’état

:::definizione{#transizioni titolo="Noms des changements d’état"}
Chaque transition entre deux états a un nom. **Vapour** est une matière à l’état gazeux, comme la vapeur d’eau.

- La **fusion** transforme un solide en liquide et **solidification** est la transition inverse, du liquide au solide.
- **Vaporisation** transforme un liquide en gaz et **condensation** transforme un gaz en liquide.
- La **sublimation** est le passage direct du solide au gaz, sans passer par le liquide. **Dépôt** est le processus inverse, du gaz au solide.

**Glace sèche**, c’est-à-dire le dioxyde de carbone solide, devient un gaz sans former un liquide, donc il sublime. **Givre** est fait de cristaux de glace que la vapeur d’eau dans l’air se dépose directement sur une surface très froide.
:::

:::osservazione{titolo="Signe de la chaleur échangée par l’échantillon"}
**Chaleur** $Q$ est l’énergie que l’échantillon reçoit ou abandonne en l’échangeant avec le **environnement**, c’est-à-dire avec tout ce qui l’entoure. Le signe de $Q$ est fixé avant de remplacer les valeurs. Ici, $Q$ est positif si l’énergie entre dans l’échantillon et négatif si elle part. Le tableau s’applique aux transitions à la température et à la pression d’équilibre, avec $L>0$, où $L$ est l’énergie par kilogramme requise par la transition.

| Phases initiale et finale | Transition | Signe de $Q$ |
| --- | --- | ---: |
| Solide → liquide | Fusion | $+$ |
| Liquide → solide | Solidification | $-$ |
| Liquide → gaz | Vaporisation | $+$ |
| Gaz → liquide | Condensation | $-$ |
| Solide → gaz | Sublimation | $+$ |
| Gaz → solide | Dépôt | $-$ |

Si l’environnement recevant l’énergie est choisi comme système, le signe est le contraire du signe de l’échantillon. La **norme** d’un nombre est sa valeur sans signe et est écrit entre deux barres verticales, par exemple $|-33.4|=33.4$. Pour une transition et son inverse, impliquant la même masse dans les mêmes conditions, les deux transferts de chaleur ont la même norme et les mêmes signes opposés. Les durées des deux transitions, d’autre part, changent si la puissance change, c’est-à-dire l’énergie qui entre ou qui part chaque seconde.
:::

:::esempio{#ciclo titolo="Fusion et solidification à des puissances différentes"}
Un échantillon d’eau $0.10\,\mathrm{kg}$ commence par la glace à zéro. **Puissance** $P$ est mesuré en watts, avec $1\,\mathrm W=1\,\mathrm{J/s}$ (une joule par seconde). **Puissance utile** est la partie qui atteint effectivement l’échantillon.

- La fusion. Avec $L_f=334\,\mathrm{kJ/kg}$ l’échantillon absorbe $0.10\cdot334\,\mathrm{kJ}=33.4\,\mathrm{kJ}=33\,400\,\mathrm J$. Avec une puissance utile de fusion $334\,\mathrm W$ prend $\dfrac{33\,400\,\mathrm J}{334\,\mathrm W}=100\,\mathrm s$.
- Gelée. Immédiatement après, un réfrigérateur, c’est-à-dire un dispositif qui enlève l’énergie comme un réfrigérateur, extrait $167\,\mathrm W$ de l’échantillon. Pour geler, l’échantillon abandonne à nouveau $33\,400\,\mathrm J$, ce qui prend $\dfrac{33\,400\,\mathrm J}{167\,\mathrm W}=200\,\mathrm s$.

À chaque instant, le graphique montre l’énergie totale échangée par l’échantillon depuis le début, les entrées étant comptées comme positives et les sorties comme négatives. Le total passe de $0$ à $33.4\,\mathrm{kJ}$ dans le premier $100\,\mathrm s$ et retourne à $0$ dans le $200\,\mathrm s$ suivant. À la fin, le total algébrique, c’est-à-dire la somme avec des signes, est nul. Dans les deux intervalles, la coordonnée verticale, c’est-à-dire la valeur sur l’axe vertical, change de norme $33.4\,\mathrm{kJ}$, de sorte que les deux énergies transférées ont la même norme.

::grafico{linee="0,0 100,33.4 300,0" punti="100,33.4,pieno;300,0,pieno" xmin=0 xmax=320 ymin=0 ymax=40 nomi="t (s),Q (kJ)" titolo="Plus de 100 s, 33,4 kJ entrent. Au cours des 200 s suivantes, la même énergie laisse l’échantillon."}
:::

## Chaleur latente

:::teorema{#latente titolo="Énergie nécessaire à un changement d’état"}
La **chaleur latente spécifique** $L$ d’une transition est l’énergie nécessaire pour convertir un kilogramme de substance à la température de transition. Il est mesuré en joules par kilogramme ($\mathrm{J/kg}$). Il est appelé *Latente*, c’est-à-dire caché, parce que pendant la transition la lecture du thermomètre ne change pas.

Soit $m_{\mathrm{tr}}$ indique la masse qui change la phase. Les petites lettres ci-dessous, $\mathrm{tr}$, sont appelées **sous-titre** et représentent « transformées ». Un kilogramme nécessite des joules $L$, donc deux kilogrammes nécessitent des joules $2L$. À la pression et à la température de transition fixes, la chaleur est donc directement proportionnelle à la masse convertie, c’est-à-dire double si la masse double :
$$
|Q|=m_{\mathrm{tr}}L.
$$

Dans le bilan d’échantillonnage, la fusion et la vaporisation ont $Q>0$, c’est-à-dire $Q=m_{\mathrm{tr}}L$. Le gel et la condensation ont $Q<0$, c’est-à-dire $Q=-m_{\mathrm{tr}}L$. La valeur de $L$ est toujours une quantité positive et le signe dépend uniquement de la direction de la transition. Il en va de même pour la sublimation et le dépôt, chacun avec sa propre chaleur latente.

À la pression atmosphérique normale, les valeurs suivantes sont utilisées pour l’eau. L’sous-position $f$ indique la fusion (fusion) et la vaporisation $v$.
$$
L_f=334\,000\,\mathrm{J/kg}=334\,\mathrm{kJ/kg},
\qquad
L_v=2.26\cdot10^6\,\mathrm{J/kg}=2260\,\mathrm{kJ/kg}.
$$
Le gel utilise le même $L_f$ et la même condensation $L_v$, car ce sont les transitions inverses.
:::

:::esempio{titolo="Utiliser la masse qui change effectivement d’état"}
$20.04\,\mathrm{kJ}=20\,040\,\mathrm J$ est fourni à $0.10\,\mathrm{kg}$ de glace à son point de fusion. La masse fondue est
$$
m_{\mathrm{tr}}=\frac{20\,040\,\mathrm J}{334\,000\,\mathrm{J/kg}}=0.060\,\mathrm{kg}.
$$
Il reste $0.10-0.060=0.040\,\mathrm{kg}$ de glace. La fusion de toute la masse prendrait $0.10\cdot334\,000\,\mathrm J=33\,400\,\mathrm J$, c’est-à-dire $33.4\,\mathrm{kJ}$. L’énergie fournie est plus petite, de sorte que la glace et l’eau restent et que la température du système reste au point de fusion.

Dans le graphique, la masse fondue, en grammes, croît avec l’énergie reçue et est $60\,\mathrm g$ à $20.04\,\mathrm{kJ}$. À $33.4\,\mathrm{kJ}$, il atteint le $100\,\mathrm g$ de la glace disponible et reste constant.

::grafico{linee="0,0 33.4,100 41,100" punti="20.04,60,pieno;33.4,100,pieno" etichette="18,67,60 g;34,105,100 g" xmin=0 xmax=43 ymin=0 ymax=120 nomi="Q (kJ),m (g)" titolo="La masse fondue pousse jusqu’à ce que toute la glace disponible ait fondu."}
:::

:::esempio{#calibrazione-latente titolo="Trouver la chaleur latente à partir d’un intervalle"}
Un **calorimètre** est un récipient thermiquement isolé dans lequel on mesure les échanges d’énergie. Ce calorimètre a un affichage montrant l’énergie totale fournie depuis son activation. Il contient $0.10\,\mathrm{kg}$ d’une substance solide pure, maintenue à pression constante. La fusion commence lorsque l’affichage affiche $4.5\,\mathrm{kJ}$ et se termine lorsqu’il affiche $29.5\,\mathrm{kJ}$. Le premier $4.5\,\mathrm{kJ}$ réchauffe le solide jusqu’à la température de fusion. L’énergie de fusion est donc la différence entre les deux lectures :
$$
Q_{\mathrm{fus}}=(29.5-4.5)\,\mathrm{kJ}=25\,\mathrm{kJ},
\qquad
L_f=\frac{25\,\mathrm{kJ}}{0.10\,\mathrm{kg}}=250\,\mathrm{kJ/kg}.
$$

Pendant la fusion, le thermomètre affiche toujours la même température, de sorte que sa lecture donne une température et non la quantité d’énergie nécessaire à la transition. La lecture finale du calorimètre seul inclut également le $4.5\,\mathrm{kJ}$ du chauffage initial et conduirait à $\dfrac{29.5\,\mathrm{kJ}}{0.10\,\mathrm{kg}}=295\,\mathrm{kJ/kg}$, une valeur trop élevée. Le calcul se tient si les valeurs mesurent l’énergie qui a atteint l’échantillon. Si une partie de l’énergie réchauffe l’appareil, cette partie est d’abord retirée des lectures et la différence est prise.

L’expérience est répétée avec deux fois la masse, $0.20\,\mathrm{kg}$, à la même pression. Si les lectures sont correctes, la différence entre la lecture à la fin de la fusion et celle au début double et devient $50\,\mathrm{kJ}$. Une erreur constante, c’est-à-dire la même quantité non nulle ajoutée à chaque lecture dans les deux essais, annule la différence. Avec $1\,\mathrm{kJ}$ extra, par exemple, les lectures sont $5.5$ et $30.5\,\mathrm{kJ}$ et la différence est toujours $25\,\mathrm{kJ}$. L’énergie perdue dans les environs pendant la mesure ne s’annule pas de cette façon et nécessite une correction séparée.
:::

## Courbes de chauffage

:::osservazione{#curva titolo="Segments inclinés et paliers"}
La **Capacité thermique spécifique** $c$ d’une substance est l’énergie nécessaire pour augmenter d’un degré la température d’un kilogramme de cette substance. Il est mesuré en $\mathrm{J/(kg\,K)}$, joules par kilogramme par kelvin. Un changement de $1\,\mathrm K$ (un kelvin) est égal à un changement de $1\,{}^\circ\mathrm C$. Pour chauffer une masse $m$ de $\Delta T$ degrés, où $\Delta T$ (lire *delta T*) est la température finale moins la température initiale, l’énergie nécessaire est
$$
Q=mc\,\Delta T.
$$
Le produit $C=mc$ est appelé la **Capacité thermique** du corps. Il est mesuré en $\mathrm{J/K}$ et donne l’énergie nécessaire pour augmenter la température de tout le corps d’un degré. Pour $0.20\,\mathrm{kg}$ de glace, avec $c_g=2100\,\mathrm{J/(kg\,K)}$, la capacité thermique est $0.20\cdot2100=420\,\mathrm{J/K}$.

Dans le graphique de température par rapport à l’énergie reçue, la **pente** d’une section droite est la hausse de la température divisée par l’énergie qui la produit. Dans une section à une seule phase, traiter $m$ et $c$ comme des constantes, diviser $Q=mc\,\Delta T$ par $mc$ donne $\Delta T=\dfrac{Q}{mc}$. La pente est donc $\dfrac{1}{mc}$. La chaleur d’une section inclinée, qui change la température, est également appelée **Chaleur sensible**.

Pendant une phase de changement à la température d’équilibre, la température ne change pas, donc la section est horizontale. Pour une conversion complète, la largeur de la section horizontale le long de l’axe énergétique est $mL$. Si l’axe horizontal mesure le temps au lieu de l’énergie et que la puissance utile est constante, l’énergie reçue est le temps de puissance et $Q=Pt$ est substituée.
:::

:::esempio{titolo="De la glace à moins dix degrés à l’eau tiède"}
$0.20\,\mathrm{kg}$ de glace est chauffé de $-10\,{}^\circ\mathrm C$ à l’eau à $20\,{}^\circ\mathrm C$. Les valeurs utilisées sont la capacité thermique spécifique de la glace $c_g=2100\,\mathrm{J/(kg\,K)}$, celle de l’eau liquide $c_a=4200\,\mathrm{J/(kg\,K)}$ et $L_f=334\,000\,\mathrm{J/kg}$.

- Pour réchauffer la glace de $-10$ à $0\,{}^\circ\mathrm C$, c’est-à-dire par $10\,\mathrm K$, prend $0.20\cdot2100\cdot10=4200$ joules.
- Pour fondre la glace à $0\,{}^\circ\mathrm C$ prend $0.20\cdot334\,000=66\,800$ joules. À la fin de la fusion, la coordonnée horizontale, c’est-à-dire la valeur sur l’axe horizontal, est $4200+66\,800=71\,000$ joules.
- Pour réchauffer l’eau de $0$ à $20\,{}^\circ\mathrm C$ prend une autre joule $0.20\cdot4200\cdot20=16\,800$.

La première section est plus raide que la troisième, car la capacité de la glace est plus faible que celle de l’eau et sa pente $\dfrac{1}{mc}$ est donc plus grande.

::grafico{linee="0,-10 4.2,0 71,0 87.8,20" punti="4.2,0,pieno;71,0,pieno;87.8,20,pieno" xmin=0 xmax=93 ymin=-12 ymax=24 nomi="Q (kJ),T (°C)" titolo="Le plateau s’étend de 4,2 à 71 kJ. Le changement de pente distingue la glace de l’eau liquide."}
:::

:::esempio{#raffreddamento titolo="Refroidissement et solidification d’un échantillon"}
Le point de départ est $0.20\,\mathrm{kg}$ de l’eau à $20\,{}^\circ\mathrm C$, et les étapes de l’exemple de chauffage sont suivies à l’envers, avec les mêmes valeurs de $c_g$, $c_a$ et $L_f$.

- Pour ramener l’eau à zéro, $16.8\,\mathrm{kJ}$ est extrait.
- Pour le gel, $66.8\,\mathrm{kJ}$ est extrait. Au bout du plateau, l’énergie totale extraite est de $16.8+66.8=83.6\,\mathrm{kJ}$.
- Pour amener la glace à $-10\,{}^\circ\mathrm C$, un autre $4.2\,\mathrm{kJ}$ est extrait, et le total atteint $83.6+4.2=87.8\,\mathrm{kJ}$.

L’axe horizontal compte l’énergie extraite $E$ comme un nombre positif. Dans le bilan d’échantillonnage, par contre, la chaleur est négative sur les trois sections, parce que l’énergie s’en va. Avec $40\,\mathrm{kJ}$ extrait, le point sur le graphique se trouve sur le plateau, de sorte que la température est zéro et l’eau et la glace sont présentes ensemble. Parmi ces $40\,\mathrm{kJ}$, le premier $16.8\,\mathrm{kJ}$ refroidit l’eau et seulement $40-16.8=23.2\,\mathrm{kJ}$ concernent le gel. Le graphique montre donc à la fois la température et l’énergie déjà dépensée pour le changement de phase.

::grafico{linee="0,20 16.8,0 83.6,0 87.8,-10" punti="16.8,0,pieno;40,0,pieno;83.6,0,pieno;87.8,-10,pieno" segmenti="40,-12,40,0" xmin=0 xmax=94 ymin=-12 ymax=24 nomi="E (kJ),T (°C)" titolo="E est l’énergie extraite. À 40 kJ, la température est toujours nulle et l’eau et la glace coexistent."}
:::

## Chauffage en plusieurs étapes

:::teorema{#fasi titolo="Additionner les contributions énergétiques"}
Chaque section est calculée avec la formule pour sa phase, c’est-à-dire $Q=mc\,\Delta T$ avec la capacité thermique spécifique de la phase présente, ou $Q=mL$ pendant la transition. Le point de départ est la glace à une température $T_i<0\,{}^\circ\mathrm C$ et le point d’arrivée est l’eau liquide à $T_f>0\,{}^\circ\mathrm C$, à la pression atmosphérique normale. Les sous-titres $i$ et $f$ indiquent la température initiale et la température finale. L’énergie totale est la somme de trois termes :
$$
Q=m c_g(0-T_i)+mL_f+mc_a(T_f-0).
$$

- Le premier terme réchauffe la glace jusqu’à zéro. Puisque $T_i$ est négatif, $0-T_i$ est positif. Par exemple, avec $T_i=-10\,{}^\circ\mathrm C$ on obtient $0-(-10)=10$.
- Le deuxième terme fait fondre toute la glace.
- Le troisième terme réchauffe l’eau de zéro à $T_f$.

Dans chaque phase, la capacité thermique spécifique est considérée comme constante. Le chemin complet nécessite les trois termes. Pour le chemin inverse, de l’eau à $T_f$ à la glace à $T_i$, les mêmes contributions changent de signe.
:::

:::esempio{#durata titolo="Deux puissances et un seuil"}
La fusion de $0.20\,\mathrm{kg}$ de glace à zéro prend $0.20\cdot334\,\mathrm{kJ}=66.8\,\mathrm{kJ}$. Une source fournit d’abord $200\,\mathrm W$ de puissance utile pour $100\,\mathrm s$, c’est-à-dire $200\cdot100=20\,000\,\mathrm J=20\,\mathrm{kJ}$. Cela laisse $66.8-20=46.8\,\mathrm{kJ}$. La seconde puissance est $400\,\mathrm W$, donc le reste prend
$$
\frac{46\,800\,\mathrm J}{400\,\mathrm W}=117\,\mathrm s.
$$
Le temps total est $100+117=217\,\mathrm s$. Le calcul est donc divisé en deux intervalles, un pour chaque puissance. Dans le graphique, la pente de chaque section est la puissance, de sorte que la deuxième section est deux fois plus raide que la première.

::grafico{linee="0,0 100,20 217,66.8" punti="100,20,pieno;217,66.8,pieno" xmin=0 xmax=235 ymin=0 ymax=72 nomi="t (s),Q (kJ)" titolo="La deuxième pente est deux fois la première. À 217 s, l’énergie atteint le seuil de fusion complète."}
:::

:::esempio{#dispersioni titolo="Distinguer la puissance électrique de la puissance utile"}
Un chauffage tire $275\,\mathrm W$ du secteur, qui est son **énergie électrique**. Alors que $0.10\,\mathrm{kg}$ de glace déjà à zéro fond, $75\,\mathrm W$ va à l’environnement. Cette énergie est appelée énergie **perdu**. Les deux puissances sont pris comme constants et l’énergie stockée par l’appareil est négligée. L’échantillon reçoit des joules $275-75=200$ toutes les secondes, c’est-à-dire $200\,\mathrm W$ de puissance utile. La fusion nécessite $33.4\,\mathrm{kJ}$, donc elle est complète après
$$
\frac{33\,400\,\mathrm J}{200\,\mathrm W}=167\,\mathrm s.
$$

Sur cet intervalle, l’énergie électrique est $275\cdot167=45\,925\,\mathrm J\simeq45.9\,\mathrm{kJ}$. Le symbole $\simeq$ est « environ égal à ». La différence $45.9-33.4\simeq12.5\,\mathrm{kJ}$ est l’énergie transférée dans l’environnement. Le rapport puissance utile à l’électricité est appelé **efficacité** et ici, il est $\dfrac{200}{275}\simeq0.73$, c’est-à-dire environ $73\%$.

La séparation de l’énergie de fusion par l’énergie électrique donnerait $\dfrac{33\,400}{275}\simeq121\,\mathrm s$, un temps plus court que le vrai, parce que l’énergie perdue serait comptée comme reçue par la glace. Si les pertes changent d’un stade à l’autre, la puissance utile de chaque intervalle sera calculée.

::grafico{f="0.275*x;0.2*x" legenda="\text{Énergie électrique};\text{Énergie fournie à l’échantillon}" punti="167,45.925,pieno;167,33.4,pieno" segmenti="167,0,167,45.925" xmin=0 xmax=190 ymin=0 ymax=55 nomi="t (s),E (kJ)" titolo="À 167 s, la courbe d’énergie utile atteint 33,4 kJ. La consommation d’énergie électrique est plus importante."}
:::

:::esempio{#recipiente titolo="Chaleur absorbée par le récipient"}
Un calorimètre commence à $0\,{}^\circ\mathrm C$ et maintient $0.10\,\mathrm{kg}$ de glace à la même température. $43\,800\,\mathrm J$ est fourni. À la fin, il ne reste que de l’eau liquide à $20\,{}^\circ\mathrm C$ et le récipient est également à $20\,{}^\circ\mathrm C$. Les pertes de chaleur et autres transferts sont négligés. Les valeurs $L_f=334\,000\,\mathrm{J/kg}$ et $c_a=4200\,\mathrm{J/(kg\,K)}$ permettent de déterminer l’énergie absorbée par le récipient.

- La fonte de la glace nécessite $0.10\cdot334\,000=33\,400\,\mathrm J$.
- La chaleur de l’eau résultante par $20\,\mathrm K$ nécessite $0.10\cdot4200\cdot20=8400\,\mathrm J$.
- Il reste donc au récipient l’énergie $43\,800-33\,400-8400=2000\,\mathrm J$.

Le récipient s’est lui aussi réchauffé de $20\,\mathrm K$. Sa capacité thermique est donc de $\dfrac{2000\,\mathrm J}{20\,\mathrm K}=100\,\mathrm{J/K}$. Cette capacité thermique est celle du récipient entier, tandis que $c_a$ correspond à un kilogramme d’eau. Si une perte était aussi inconnue à l’extérieur, le $2000\,\mathrm J$ comprendrait cette perte et, de son propre chef, ne donnerait pas la capacité thermique du récipient.
:::

## Glace dans l’eau

:::osservazione{#miscela titolo="Décider si toute la glace fond"}
Un récipient **isolé** n’échange pas d’énergie avec l’extérieur. Si sa capacité thermique est de **négligeable**, l’énergie qu’elle absorbe est si petite qu’elle ne compte pas dans l’équilibre. On place de l’eau à $T_a>0\,{}^\circ\mathrm C$ et de la glace à $0\,{}^\circ\mathrm C$ dans un tel récipient. L’eau laisse tomber l’énergie de la glace. L’sous-titre $a$ indique l’eau et l’sous-titre $g$ la glace.

- La chaleur maximale que l’eau libère par refroidissement à zéro est $Q_{\mathrm{disp}}=m_a c_a (T_a-0)$, où $\mathrm{disp}$ représente « disponible ».
- La chaleur nécessaire pour fondre toute la glace est $Q_{\mathrm{fus}}=m_gL_f$.

La comparaison des deux valeurs établit l’équilibre à utiliser.

- Si $Q_{\mathrm{disp}}<Q_{\mathrm{fus}}$, $\dfrac{Q_{\mathrm{disp}}}{L_f}$ kilogrammes fond et les deux phases restent à $0\,{}^\circ\mathrm C$.
- Si $Q_{\mathrm{disp}}=Q_{\mathrm{fus}}$, la dernière glace fond aussi et le résultat est l’eau à $0\,{}^\circ\mathrm C$.
- Si $Q_{\mathrm{disp}}>Q_{\mathrm{fus}}$, l’énergie restante, $Q_{\mathrm{disp}}-Q_{\mathrm{fus}}$, réchauffe toute l’eau. La masse à réchauffer après la fonte est l’eau initiale et la glace fondue.
:::

:::esempio{titolo="Comparer les seuils avant le calcul"}
$0.4\,\mathrm{kg}$ de l’eau à $20\,{}^\circ\mathrm C$ est mélangé avec $0.2\,\mathrm{kg}$ de la glace à zéro.
$$
Q_{\mathrm{disp}}=0.4\cdot4200\cdot20\,\mathrm J=33\,600\,\mathrm J,
\qquad
Q_{\mathrm{fus}}=0.2\cdot334\,000\,\mathrm J=66\,800\,\mathrm J.
$$
La première valeur est plus petite que la seconde, donc pas toute la glace fond. Alors que la glace reste la température finale est zéro. La masse qui fond est
$$
\frac{33\,600\,\mathrm J}{334\,000\,\mathrm{J/kg}}\simeq0.101\,\mathrm{kg},
$$
et $0.2-0.101\simeq0.099\,\mathrm{kg}$ de la glace reste.

Dans le graphique, l’axe horizontal indique la température initiale de l’eau $T_i$. La droite ascendante est $Q_{\mathrm{disp}}$, qui croît de $1.68\,\mathrm{kJ}$ pour chaque degré parce que $0.4\cdot4200=1680\,\mathrm{J/K}$. La droite horizontale est le seuil $Q_{\mathrm{fus}}=66.8\,\mathrm{kJ}$. Les deux droites se croisent à environ $39.8\,{}^\circ\mathrm C$, et le point à $20\,{}^\circ\mathrm C$ se trouve en dessous du seuil.

::grafico{f="1.68*x;66.8" punti="20,33.6,pieno;39.7619,66.8,pieno" xmin=0 xmax=48 ymin=0 ymax=85 nomi="T_i (°C),Q (kJ)" legenda="\mathrm{disponible};\mathrm{seuil}" titolo="La température initiale indiquée est avant l’intersection."}
:::

:::esempio{#miscela-completa titolo="Bilan énergétique après fusion complète"}
Dans un récipient isolé d’une capacité calorifique négligeable, $0.50\,\mathrm{kg}$ d’eau à $30\,{}^\circ\mathrm C$ est mélangé avec $0.10\,\mathrm{kg}$ de glace à zéro, avec $c_a=4200\,\mathrm{J/(kg\,K)}$.

- En refroidissant à zéro l’eau peut libérer $0.50\cdot4200\cdot30=63\,000\,\mathrm J=63\,\mathrm{kJ}$.
- La fonte de toute la glace prend $0.10\cdot334\,\mathrm{kJ}=33.4\,\mathrm{kJ}$.
- Toute la glace fond et $63-33.4=29.6\,\mathrm{kJ}$ est laissée pour chauffer la masse liquide, qui est $0.50+0.10=0.60\,\mathrm{kg}$.

$$
T_f=\frac{29.6\cdot1000}{(0.50+0.10)\cdot4200}\,{}^\circ\mathrm C
  \simeq 11.7\,{}^\circ\mathrm C.
$$

La glace fraîchement fondue se réchauffe aussi, donc la division est par $0.60\,\mathrm{kg}$. La seule séparation de l’eau initiale donnerait $\dfrac{29\,600}{0.50\cdot4200}\simeq14.1\,{}^\circ\mathrm C$, une température finale trop élevée.

La limite entre les deux cas est atteinte lorsque l’eau libère exactement $33.4\,\mathrm{kJ}$ par refroidissement à zéro. Chaque degré de refroidissement de l’eau fournit $0.50\cdot4200=2100\,\mathrm J$, donc la limite est à une température initiale de $\dfrac{33\,400}{2100}\simeq15.9\,{}^\circ\mathrm C$. En dessous de la limite, l’eau et la glace coexistent à zéro. Au-dessus, si la température initiale augmente, la température finale augmente également.

::grafico{linee="0,0 15.9048,0 44,23.4127" punti="15.9048,0,pieno;30,11.746,pieno" xmin=0 xmax=47 ymin=-3 ymax=26 nomi="T init. (°C),Final T (°C)" titolo="Pour les masses indiquées, le seuil est d’environ 15,9 °C initialement. Au-dessus de tout, la glace fond."}
:::

:::osservazione{#ghiaccio-freddo titolo="Lorsque la température initiale de la glace est inférieure à zéro"}
Si la glace commence sous zéro, une partie de l’énergie de l’eau passe d’abord à la température de la glace à zéro, et ce n’est qu’après que la glace peut fondre. La comparaison de la chaleur libérée par l’eau avec $m_gL_f$ donnerait donc une masse fondue trop grande. Le premier contrôle concerne donc le réchauffement. La chaleur que l’eau libère en refroidissant à zéro est comparée à la chaleur dont la glace a besoin pour atteindre zéro, ce qui permet de déterminer si l’eau fait passer la glace à zéro sans que l’eau ne gèle.

Par exemple, prenez $0.20\,\mathrm{kg}$ d’eau à $4\,{}^\circ\mathrm C$ et $0.30\,\mathrm{kg}$ de glace à $-10\,{}^\circ\mathrm C$, avec $c_g=2100\,\mathrm{J/(kg\,K)}$.

- En refroidissant à zéro l’eau libère $0.20\cdot4200\cdot4=3360\,\mathrm J=3.36\,\mathrm{kJ}$.
- Apporter la glace de $-10$ à $0\,{}^\circ\mathrm C$ prend $0.30\cdot2100\cdot10=6300\,\mathrm J=6.30\,\mathrm{kJ}$.
- La chaleur manquante est $6.30-3.36=2.94\,\mathrm{kJ}$.

Cette chaleur provient de la congélation d’une partie de l’eau initiale, égale à $\dfrac{2940\,\mathrm J}{334\,000\,\mathrm{J/kg}}\simeq0.0088\,\mathrm{kg}$. L’eau disponible, $0.20\,\mathrm{kg}$, est plus grande que cette masse, donc à l’équilibre deux phases sont encore présentes à la température de fusion.
:::

## Évaporation, ébullition et pression

:::definizione{#pressione titolo="Conditions d’un changement de phase"}
La **surface libre** d’un liquide est la surface en contact avec l’air. Dans **évaporation**, certaines molécules laissent la surface libre d’un liquide même sous la température d’ébullition, comme c’est le cas pour l’eau dans une flaque. Dans **bouillir**, les bulles de vapeur se forment dans tout le volume du liquide, aussi au fond et à l’intérieur.

Le point d’ébullition, c’est-à-dire la température à laquelle commence l’ébullition, dépend de la pression. L’eau bouillie près de $100\,{}^\circ\mathrm C$ à la pression atmosphérique normale. Lorsque la pression extérieure est plus faible, comme dans les montagnes, la température d’ébullition est plus basse. Lorsqu’il est plus élevé, comme dans une cuisinière à pression, la température d’ébullition est plus élevée.
:::

:::attenzione{titolo="Interpréter un palier"}
Une courbe mesurée peut avoir une section presque horizontale même sans changement de phase. Cela se produit lorsqu’un **thermostat**, c’est-à-dire un dispositif qui allume et éteint le chauffage, maintient la température constante, ou lorsque l’énergie qui quitte le milieu correspond à l’énergie entrante. Par exemple, une bouilloire avec un thermostat maintient l’eau à $70\,{}^\circ\mathrm C$ et la courbe est plate, mais l’eau reste entièrement liquide.

Une section plate est due à la fusion ou à l’ébullition si deux phases sont vues ensemble à la pression indiquée. **Impuretés**, c’est-à-dire de petites quantités d’autres substances dissoutes dans l’échantillon, et une pression changeante rendent la section moins plate que dans le modèle idéal.
:::

:::osservazione{#saturazione titolo="Pression de vapeur et début de l’ébullition"}
Dans un récipient fermé, certaines molécules d’eau quittent la surface du liquide et deviennent vapeurs, tandis que d’autres molécules de vapeur reviennent au liquide. Après un certain temps, le nombre de molécules qui sortent est égal au nombre de retour, et le liquide et la vapeur sont en équilibre. S’il y a aussi de l’air au-dessus du liquide, la **pression partielle** de la vapeur est la partie de la pression totale due à la vapeur seule. A température fixe, la pression partielle de la vapeur à cet équilibre est la **pression de vapeur de saturation**. Il monte avec la température.

L’ébullition commence lorsque la pression de vapeur de saturation atteint la pression extérieure. Pour le prédire, ces deux valeurs sont comparées, en négligeant les petites différences de pression dans le liquide et les effets associés à la formation des premières bulles.

Pour l’eau, la pression de vapeur de saturation est d’environ $70\,\mathrm{kPa}$ à $90\,{}^\circ\mathrm C$ et d’environ $101\,\mathrm{kPa}$ à $100\,{}^\circ\mathrm C$. Dans un récipient à $70\,\mathrm{kPa}$, le point d’ébullition commence donc près de $90\,{}^\circ\mathrm C$. À la pression atmosphérique normale, $101\,\mathrm{kPa}$, il commence à $100\,{}^\circ\mathrm C$. Dans le graphique, les deux droites en tirets horizontaux indiquent ces deux pressions externes. Si la pression change pendant l’expérience, la température d’ébullition change aussi, donc on la retrouve à nouveau. L’énergie déjà fournie au liquide ne détermine pas en soi la température d’ébullition.

::grafico{linee="80,47 90,70 100,101" punti="90,70,pieno;100,101,pieno" segmenti="80,70,90,70;90,44,90,70;80,101,100,101" xmin=80 xmax=103 ymin=44 ymax=112 nomi="T (°C),p sat. (kPa)" titolo="Pressions approximatives de vapeur de saturation de l’eau. Les droites en tirets indiquent deux pressions externes possibles."}
:::

:::esempio{#condensa-liquido titolo="De la vapeur saturée à l’eau liquide chaude"}
La **vapeur saturée** est une vapeur en équilibre avec son liquide. À la pression atmosphérique normale, $0.020\,\mathrm{kg}$ de vapeur saturée à $100\,{}^\circ\mathrm C$ est refroidi jusqu’à ce qu’il devienne de l’eau à $75\,{}^\circ\mathrm C$.

- La condensation libère $0.020\cdot2260\,\mathrm{kJ}=45.2\,\mathrm{kJ}$.
- L’eau liquide refroidit ensuite par $100-75=25\,\mathrm K$ et libère $0.020\cdot4200\cdot25\,\mathrm J=2100\,\mathrm J=2.1\,\mathrm{kJ}$.
- Au total, $45.2+2.1=47.3\,\mathrm{kJ}$ est transféré dans les environs.

Le premier $45.2\,\mathrm{kJ}$ part à température constante, tandis que la masse de vapeur diminue. Dans ce modèle à pression constante, la température tombe sous $100\,{}^\circ\mathrm C$ seulement après que la vapeur ait été condensée. Si l’on extrait moins de $45.2\,\mathrm{kJ}$ de la condensation complète, il reste encore de la vapeur à la fin.

::grafico{linee="0,100 45.2,100 47.3,75" punti="45.2,100,pieno;47.3,75,pieno" xmin=0 xmax=51 ymin=69 ymax=106 nomi="E (kJ),T (°C)" titolo="E mesures extrait l’énergie. La température tombe après que la vapeur ait été condensée."}
:::
