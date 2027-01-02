---
titolo: "Deuxième principe, moteurs thermiques et entropie"
sommario: "Limites imposées par le deuxième principe à la conversion de chaleur en travail. Rendement maximal du cycle de Carnot entre deux températures et rôle de l’entropie dans l’étude des transformations irréversibles."
---

## Transformations réversibles et irréversibles

:::definizione{#serbatoio-termico titolo="Réservoir thermique"}
Un **réservoir thermique**, ou source de chaleur, est un système de capacité thermique suffisamment élevée pour que les échanges de chaleur avec d’autres corps ne modifient pas sensiblement sa température. Un réservoir est donc caractérisé par une seule grandeur, sa température $T$, qui reste constante. L’atmosphère, un lac et la chaudière d’une centrale maintenue à température constante sont de bonnes approximations de réservoirs thermiques. Pour décrire une machine thermique, on précise les réservoirs avec lesquels elle échange de la chaleur.
:::

:::definizione{#trasformazione-reversibile titolo="Transformation réversible"}
Une transformation est **réversible** si elle peut s’effectuer en sens inverse en ramenant à leur état initial à la fois le système et le milieu extérieur avec lequel il a interagi. Une transformation réversible est quasi statique, c’est-à-dire qu’elle passe par une succession d’états d’équilibre, et ne comporte aucun effet dissipatif. De plus, les échanges de chaleur n’y ont lieu qu’entre des corps dont les températures diffèrent d’une quantité infinitésimale.

Les transformations réelles sont **irréversible**. Les causes typiques d’irréversibilité sont les frottements, les échanges de chaleur entre des corps de températures différentes, la détente libre d’un gaz dans le vide et le mélange de substances différentes. La transformation réversible est donc un modèle idéal. Elle sert de référence, car le théorème de Carnot établit qu’entre deux réservoirs donnés, un moteur réversible offre le rendement maximal.
:::

:::richiamo{titolo="Premier principe de la thermodynamique"}
Pour un système fermé passant d’un état $A$ à un état $B$, on a $\Delta U = Q - L$, où $Q$ est la chaleur absorbée par le système et $L$ le travail qu’il fournit. Au cours d’un cycle, l’état final coïncide avec l’état initial. On a donc $\Delta U = 0$ et $L = Q$. Voir le chapitre sur le premier principe de la thermodynamique.
:::

## Moteurs thermiques et rendement

:::definizione{#macchina-termica titolo="Moteur thermique"}
Un **moteur thermique** est un système qui subit un processus cyclique, absorbe la chaleur d’un ou de plusieurs réservoirs, en libère une partie dans d’autres réservoirs et produit un travail positif. Nous indiquons par $Q_{\text{cul}} > 0$ la somme des quantités de chaleur absorbées dans un cycle et par $Q_{\text{ced}} > 0$ la somme des valeurs absolues des quantités de chaleur libérées. Comme $L = Q$ dans un cycle, le travail produit dans un cycle est
$$
L = Q_{\text{cul}} - Q_{\text{ced}} .
$$
Dans le cas le plus simple, le moteur fonctionne entre deux réservoirs à des températures $T_1 > T_2$ ; alors $Q_1$ et $Q_2$ indiquent les quantités de chaleur échangées avec le réservoir chaud et avec le réservoir froid, pris avec le signe de la convention de la première loi. Pour un moteur $Q_1 > 0$, $Q_2 < 0$ et $L = Q_1 + Q_2 > 0$. Si le fluide de travail du moteur traverse un cycle quasi statique, le travail est la zone fermée par le cycle dans le plan $(V, p)$, positif lorsque le cycle est traversé dans le sens horaire.

::grafico{curve="3+2*cos(t),3+1.5*sin(t),0,6.29" area="3+1.5*sqrt(1-((x-3)/2)^2);3-1.5*sqrt(1-((x-3)/2)^2);1;5" vettori="2.6,4.47,3.4,4.47;3.4,1.53,2.6,1.53" etichette="2.2,3.1,L = area" xmin=-0.5 xmax=6 ymin=-0.5 ymax=5.5 nomi="V,p" titolo="Un cycle parcouru dans le sens horaire dans le plan $(V, p)$, en unités arbitraires : le travail effectué par le fluide en un cycle est positif et égal à la surface fermée"}

:::

:::definizione{#rendimento titolo="Rendement"}
Le **rendement** d’un moteur thermique est le rapport entre le travail produit au cours d’un cycle et la chaleur absorbée au cours du même cycle :
$$
\eta = \frac{L}{Q_{\text{cul}}} = 1 - \frac{Q_{\text{ced}}}{Q_{\text{cul}}} .
$$
Pour un moteur entre deux réservoirs, la formule devient $\eta = 1 + \dfrac{Q_2}{Q_1} = 1 - \dfrac{|Q_2|}{Q_1}$. L’efficacité est un nombre sans dimension et mesure la fraction de la chaleur absorbée devient le travail. La formule indique que $\eta < 1$ chaque fois que le moteur libère de la chaleur ; la deuxième loi stipule que cette libération est inévitable. Par exemple, un moteur qui absorbe $2000\,\mathrm{J}$ dans chaque cycle et libère $1500\,\mathrm{J}$ produit $L = 500\,\mathrm{J}$ et a un rendement $\eta = 0{,}25$.
:::

## Réfrigérateurs et pompes à chaleur

:::definizione{#macchina-frigorifera titolo="Réfrigérateur"}
Un **réfrigérateur** est une machine qui décrit un cycle au cours duquel elle prélève de la chaleur à une source froide de température $T_2$ et en cède à une source chaude de température $T_1 > T_2$ en recevant du travail de l’extérieur. Avec la convention de signe nous avons $Q_2 > 0$, $Q_1 < 0$ et $L < 0$, et le reste du cycle $L = Q_1 + Q_2$ donne
$$
|Q_1| = Q_2 + |L| ,
$$
c’est-à-dire que le réservoir chaud reçoit à la fois la chaleur extraite du réservoir froid et l’équivalent du travail effectué. Dans le plan $(V, p)$, le cycle d’un réfrigérateur est traversé dans le sens antihoraire, et la zone fermée est le travail reçu. Un réfrigérateur de ménage extrait la chaleur de son intérieur et la libère dans la cuisine ; une **pompe à chaleur** est la même machine utilisée pour chauffer une pièce avec la chaleur prise de l’extérieur plus froid.
:::

:::definizione{#efficienza titolo="Coefficient de performance des réfrigérateurs et des pompes à chaleur"}
Le **coefficient d’efficacité** (ou efficacité) d’un réfrigérateur est le rapport entre la chaleur extraite du réservoir froid et le travail effectué :
$$
\varepsilon = \frac{Q_2}{|L|} .
$$
Pour une pompe à chaleur, l’effet utile est la chaleur libérée dans le réservoir à chaud, par conséquent son coefficient de performance est
$$
\varepsilon_{\text{pc}} = \frac{|Q_1|}{|L|} = \frac{Q_2 + |L|}{|L|} = \varepsilon + 1 .
$$
Les coefficients de performance peuvent dépasser $1$, car le travail effectué sert seulement à transférer la chaleur d’un réservoir à l’autre. Par exemple, un réfrigérateur qui extrait $300\,\mathrm{J}$ de son intérieur pendant qu’il dépense $100\,\mathrm{J}$ de travail a $\varepsilon = 3$ et libère $400\,\mathrm{J}$ dans la cuisine ; la même machine utilisée comme pompe à chaleur a $\varepsilon_{\text{pc}} = 4$.
:::

## Énoncés du deuxième principe

:::teorema{#enunciato-di-kelvin-planck titolo="Deuxième principe selon Kelvin et Planck"}
Il est impossible de réaliser un processus dont le *seul* résultat est l’absorption de chaleur d’un seul réservoir et sa conversion complète en travail.

Il s’agit d’une loi expérimentale, c’est-à-dire d’un énoncé établi par l’expérience et qui ne se démontre pas à partir d’autres lois. Le mot n’a qu’un rôle précis. Dans une expansion isotherme, un gaz parfait convertit en travail toute la chaleur absorbée par un réservoir, mais son volume augmente, donc le résultat n’est pas le *seul*. Pour une machine cyclique, l’énoncé indique qu’il n’y a pas de moteur qui fonctionne avec un seul réservoir ; par conséquent, chaque moteur doit libérer de la chaleur dans un réservoir plus froid, et donc il a l’efficacité $\eta < 1$.
:::

:::teorema{#enunciato-di-clausius titolo="Deuxième principe selon Clausius"}
Il est impossible de procéder à un processus dont le *seul* résultat est le transfert de chaleur d’un corps à une température inférieure à un corps à une température plus élevée.

C’est aussi une loi dérivée de l’expérience, selon laquelle la chaleur ne coule spontanément que du corps plus chaud au corps plus froid. Un réfrigérateur transfère la chaleur de l’intérieur froid à la cuisine, mais pour ce faire il reçoit du travail de l’extérieur ; en termes de coefficient de performance, l’énoncé indique que chaque réfrigérateur a $|L| > 0$, c’est-à-dire fini $\varepsilon$.
:::

::::teorema{#equivalenza-degli-enunciati titolo="Équivalence des deux énoncés"}
La proposition Kelvin-Planck et la proposition Clausius sont équivalentes, c’est-à-dire que si l’un des deux était faux, l’autre serait faux aussi.

L’équivalence permet d’utiliser, dans n’importe quel argument, la proposition la plus pratique. Les preuves du théorème de Carnot et de l’inégalité de Clausius sont basées sur la proposition Kelvin-Planck.

:::dimostrazione
Laisser deux réservoirs à des températures $T_1 > T_2$ être donné.

Supposons que la proposition Kelvin-Planck soit fausse. Ensuite il existe une machine $M$ qui, dans un cycle, absorbe $Q$ du réservoir chaud et produit le travail $L = Q$. Ce travail est utilisé pour conduire un réfrigérateur $F$ qui absorbe $Q_2' > 0$ du réservoir froid et libère $Q_2' + L$ dans le réservoir chaud. La machine composée de $M$ et $F$ n’échange aucun travail avec l’extérieur ; le réservoir chaud reçoit en tout $Q_2' + L - Q = Q_2'$ et le réservoir froid libère $Q_2'$. Par conséquent, le seul résultat est le transfert de $Q_2'$ du corps froid au corps chaud, et l’énoncé de Clausius est faux.

Supposons que la proposition de Clausius soit fausse. Il existe ensuite un appareil $D$ qui transfère une quantité de chaleur $Q$ du réservoir froid à celui chaud sans autres effets. Un moteur est actionné entre les deux réservoirs qui absorbent $Q_1$ du réservoir chaud, produit $L > 0$ et libère $Q$ dans le réservoir froid, et $D$ est utilisé pour ramener $Q$ dans le réservoir chaud. Le réservoir froid ne subit aucun changement, et le réservoir chaud se libère dans le total $Q_1 - Q = L$. Par conséquent, le seul résultat est la conversion complète en travail de chaleur prélevée sur un seul réservoir, et l’énoncé Kelvin-Planck est faux.
:::
::::

## Cycle de Carnot

:::definizione{#ciclo-di-carnot titolo="Cycle de Carnot"}
Le **Cycle de Carnot** est un cycle réversible qui échange la chaleur avec seulement deux réservoirs, à des températures $T_1 > T_2$. Il se compose de quatre processus quasi statiques :

- $A \to B$ : expansion isotherme à la température $T_1$, dans laquelle le fluide absorbe $Q_1 > 0$ ;
- $B \to C$ : expansion adiabatique, dans laquelle la température tombe de $T_1$ à $T_2$ ;
- $C \to D$ : compression isotherme à la température $T_2$, dans laquelle le fluide libère la chaleur, $Q_2 < 0$ ;
- $D \to A$ : compression adiabatique, dans laquelle la température augmente de nouveau de $T_2$ à $T_1$.

Les échanges de chaleur ne se produisent que le long des isothermes, à la même température que le réservoir avec lequel le fluide est en contact, et c’est pourquoi le cycle est réversible. Traversé dans la direction opposée, $A \to D \to C \to B \to A$, le cycle Carnot est un réfrigérateur.

::grafico{curve="t<1?(1+(1.5)*(t-0)):(t<2?(2.5+(2.5)*(t-1)):(t<3?(5+(-3)*(t-2)):((2+(-1)*(t-3))))),t<1?8/(1+(1.5)*(t-0)):(t<2?14.74/(2.5+(2.5)*(t-1))^1.6667:(t<3?5.04/(5+(-3)*(t-2)):(8/(2+(-1)*(t-3))^1.6667))),0,4" vettori="1.6,5,1.9,4.21;3.5,1.83,4,1.46;3.8,1.33,3.2,1.57;1.6,3.65,1.4,4.57" punti="1,8,pieno,A;2.5,3.2,pieno,B;5,1.01,pieno,C;2,2.52,pieno,D" etichette="1.95,5.3,T₁;3.4,1.05,T₂" xmin=-0.3 xmax=6 ymin=-0.5 ymax=9 nomi="V,p" titolo="Cycle carné d’un gaz parfait monatomique dans le plan $(V, p)$, en unités arbitraires : isothermes $AB$ et $CD$, adiabatiques $BC$ et $DA$, plus raides que les isothermes"}

:::

:::richiamo{titolo="Transformation adiabatique réversible du gaz parfait"}
Dans un processus adiabatique réversible d’un gaz parfait, $T V^{\gamma - 1} = \text{constante}$ tient, avec $\gamma = \dfrac{c_p}{c_V}$. Voir le chapitre sur le premier principe de la thermodynamique.
:::

::::teorema{#rendimento-di-carnot titolo="Rendement du cycle de Carnot"}
Laisser un gaz parfait passer par un cycle de Carnot entre les réservoirs à des températures $T_1 > T_2$. Alors
$$
\frac{Q_2}{Q_1} = -\frac{T_2}{T_1}
\qquad\text{et}\qquad
\eta_C = 1 - \frac{T_2}{T_1} .
$$
L’efficacité dépend uniquement des températures des deux réservoirs, exprimées en kelvins. Pour un moteur Carnot entre $T_1 = 800\,\mathrm{K}$ et $T_2 = 300\,\mathrm{K}$, on obtient $\eta_C = 1 - \dfrac{3}{8} = 0{,}625$. La première relation peut être écrite $\dfrac{Q_1}{T_1} + \dfrac{Q_2}{T_2} = 0$, et de cette forme l’inégalité de Clausius et l’entropie se posent.

:::dimostrazione
Le long de l’isotherme $A \to B$, l’énergie interne du gaz parfait ne change pas, car elle dépend uniquement de la température. Par conséquent, par la première loi, la chaleur absorbée équivaut au travail effectué par le gaz :
$$
Q_1 = L_{AB} = \int_{V_A}^{V_B} \frac{nRT_1}{V}\, dV = nRT_1 \ln\frac{V_B}{V_A} > 0 .
$$
De la même façon, le long de l’isotherme $C \to D$ on a
$$
Q_2 = nRT_2 \ln\frac{V_D}{V_C} = -\,nRT_2 \ln\frac{V_C}{V_D} < 0 .
$$
Les processus $B \to C$ et $D \to A$ sont réversibles et adiabatiques, donc
$$
\begin{cases}
T_1 V_B^{\gamma - 1} = T_2 V_C^{\gamma - 1} \\[4pt]
T_1 V_A^{\gamma - 1} = T_2 V_D^{\gamma - 1}
\end{cases}
$$
La division des côtés correspondants de la première équation par ceux de la seconde donne $\left(\dfrac{V_B}{V_A}\right)^{\gamma - 1} = \left(\dfrac{V_C}{V_D}\right)^{\gamma - 1}$, donc $\dfrac{V_B}{V_A} = \dfrac{V_C}{V_D}$. Puis les deux logarithmes coïncident et
$$
\frac{Q_2}{Q_1} = -\frac{nRT_2 \ln\dfrac{V_C}{V_D}}{nRT_1 \ln\dfrac{V_B}{V_A}} = -\frac{T_2}{T_1} .
$$
Enfin $\eta_C = 1 + \dfrac{Q_2}{Q_1} = 1 - \dfrac{T_2}{T_1}$.
:::
::::

:::osservazione{#efficienza-di-carnot titolo="Réfrigérateur et pompe à chaleur de Carnot"}
Le cycle Carnot traversé dans la direction inverse échange les mêmes quantités de chaleur avec des signaux opposés, donc $\dfrac{|Q_1|}{Q_2} = \dfrac{T_1}{T_2}$ tient toujours. Il ressort des définitions du coefficient de performance que
$$
\varepsilon_C = \frac{Q_2}{|Q_1| - Q_2} = \frac{T_2}{T_1 - T_2} ,
\qquad
\varepsilon_{\text{pc},C} = \frac{|Q_1|}{|Q_1| - Q_2} = \frac{T_1}{T_1 - T_2} .
$$
Les coefficients de performance augmentent lorsque les deux températures sont proches. Un réfrigérateur Carnot entre $T_2 = 260\,\mathrm{K}$ et $T_1 = 300\,\mathrm{K}$ a $\varepsilon_C = \dfrac{260}{40} = 6{,}5$ ; une pompe à chaleur Carnot qui chauffe une maison à $300\,\mathrm{K}$ prenant la chaleur de l’extérieur à $270\,\mathrm{K}$ a $\varepsilon_{\text{pc},C} = \dfrac{300}{30} = 10$.
:::

## Théorème de Carnot et température thermodynamique

::::teorema{#teorema-di-carnot titolo="Théorème de Carnot"}
Laisser deux réservoirs à des températures $T_1 > T_2$ être donné. Alors :

- tous les moteurs réversibles fonctionnant entre les deux réservoirs ont le même rendement ;
- chaque moteur fonctionnant entre les deux réservoirs a un rendement inférieur ou égal à celui d’un moteur réversible.

Comme le cycle Carnot d’un gaz parfait est un moteur réversible, l’efficacité commune des moteurs réversibles est $\eta_C = 1 - \dfrac{T_2}{T_1}$, quel que soit le fluide de travail. Chaque moteur entre $T_1$ et $T_2$ satisfait donc $\eta \leq 1 - \dfrac{T_2}{T_1}$, et le théorème détermine l’efficacité maximale d’un moteur entre deux températures données.

:::dimostrazione
Soit $R$ soit un moteur réversible et $M$ un moteur arbitraire entre les deux réservoirs. $M$ est actionné de telle sorte qu’en un cycle il absorbe $Q_1 > 0$ du réservoir chaud ; il produit ensuite le travail $L_M = \eta_M Q_1$. Comme $R$ est réversible, il est exécuté dans le sens inverse, comme réfrigérateur, réglé de façon à libérer la même chaleur $Q_1$ dans le réservoir chaud ; de cette façon, $R$ reçoit le travail $L_R = \eta_R Q_1$ et extrait la chaleur $Q_1 - L_R$ du réservoir froid.

La machine composée de $M$ et $R$ n’échange pas de chaleur avec le réservoir à chaud. Avec le réservoir froid, il échange au total
$$
(Q_1 - L_R) - (Q_1 - L_M) = L_M - L_R ,
$$
chaleur absorbée, et il produit le travail net $L_M - L_R$. Si $L_M - L_R > 0$, la machine composite convertit complètement la chaleur prélevée dans un seul réservoir en travail, ce qui contredit la **Proposition Kelvin-Planck**. Par conséquent, $L_M \leq L_R$, c’est-à-dire $\eta_M \leq \eta_R$. Si $M$ est également réversible, l’argument est répété avec les rôles des deux moteurs échangés et l’un obtient $\eta_R \leq \eta_M$, donc $\eta_M = \eta_R$.
:::
::::

:::osservazione{#bilancio-di-una-macchina titolo="Bilan d’un moteur ditherme"}
Pour un moteur arbitraire entre $T_1$ et $T_2$ avec le théorème de $Q_1 > 0$, Carnot donne $1 + \dfrac{Q_2}{Q_1} \leq 1 - \dfrac{T_2}{T_1}$ ; en multipliant par $\dfrac{Q_1}{T_2} > 0$, on obtient
$$
\frac{Q_1}{T_1} + \frac{Q_2}{T_2} \leq 0 ,
$$
avec le signe d’égalité *uniquement* pour les moteurs réversibles. Cette relation est le critère pratique pour décider si un moteur revendiqué est possible. Un moteur entre $400\,\mathrm{K}$ et $300\,\mathrm{K}$ qui absorbe $5000\,\mathrm{J}$ et produit $1500\,\mathrm{J}$ libérerait $3500\,\mathrm{J}$ et $\dfrac{5000}{400} - \dfrac{3500}{300} \approx 0{,}83\,\mathrm{J/K} > 0$ ; par conséquent, un moteur avec cette performance **n’existe pas**. Son rendement allégué, $0{,}30$, dépasse en effet $\eta_C = 0{,}25$.
:::

:::definizione{#temperatura-termodinamica titolo="Température thermodynamique"}
Par le théorème de Carnot, le rapport $\dfrac{|Q_2|}{Q_1}$ est le même pour tous les moteurs réversibles entre deux réservoirs, et il dépend donc uniquement des réservoirs et de l’absence de propriété du fluide de travail. La **température thermodynamique** est l’échelle définie par la relation
$$
\frac{T_2}{T_1} = \frac{|Q_2|}{Q_1} \qquad \text{(moteur réversibla fonctionnant entre } T_1 \text{ et } T_2\text{)} ,
$$
avec l’unité fixée en attribuant $T = 273{,}16\,\mathrm{K}$ au triple point d’eau. L’échelle ne dépend d’aucune substance thermométrique. L’**efficacité du cycle Carnot** calculé pour le gaz parfait montre que le rapport des quantités de chaleur coïncide avec le rapport des températures idéales du gaz, donc les deux échelles coïncident et le kelvin du thermomètre à gaz est le kelvin thermodynamique.
:::

## Inégalité de Clausius

::::teorema{#disuguaglianza-di-clausius titolo="Inégalité de Clausius"}
Laisser un système passer par un cycle d’échange des quantités de chaleur $Q_1, Q_2, \dots, Q_n$ avec des réservoirs $n$ aux températures $T_1, T_2, \dots, T_n$, où $Q_i$ est la chaleur absorbée par le système à partir du réservoir $i$. Alors
$$
\sum_{i=1}^{n} \frac{Q_i}{T_i} \leq 0 ,
$$
et le signe d’égalité est maintenu si le cycle est réversible. Lorsque les échanges sont continus, la somme devient l’intégrale le long du cycle
$$
\oint \frac{\delta Q}{T} \leq 0 ,
$$
où $\delta Q$ est la chaleur infinitésimale absorbée et $T$ est la température du réservoir qui l’alimente. Le symbole $\delta Q$ indique que la chaleur dépend du processus et n’est donc pas la différence d’une fonction d’état. Pour deux réservoirs, l’inégalité est l’équilibre $\dfrac{Q_1}{T_1} + \dfrac{Q_2}{T_2} \leq 0$ obtenu à partir du théorème de Carnot ; la définition de l’entropie découle de cette inégalité.

:::dimostrazione
Nous introduisons un réservoir auxiliaire à la température $T_0$ et, pour chaque $i$, un moteur Carnot $C_i$ entre $T_0$ et $T_i$, ajusté de sorte qu’en un cycle il libère dans le réservoir $i$ exactement la chaleur $Q_i$ que le système en extrait (si $Q_i < 0$, le moteur $C_i$ extrait la chaleur $|Q_i|$ du réservoir). Puisque $C_i$ est réversible, la chaleur $Q_{0,i}$ qu’il échange avec le réservoir auxiliaire satisfait $\dfrac{Q_{0,i}}{T_0} + \dfrac{-Q_i}{T_i} = 0$, c’est-à-dire :
$$
Q_{0,i} = T_0\, \frac{Q_i}{T_i} .
$$
Considérer la machine composée du système et des moteurs $n$ Carnot. A la fin d’un cycle, chaque réservoir $i$ est revenu à son état, et la machine composite n’a échangé la chaleur qu’avec le réservoir auxiliaire, absorbant en tout
$$
Q_0 = \sum_{i=1}^{n} Q_{0,i} = T_0 \sum_{i=1}^{n} \frac{Q_i}{T_i} .
$$
Par la première loi appliquée au cycle, la machine composite a produit l’œuvre $L = Q_0$. Par la **Proposition Kelvin-Planck** il n’est pas possible que $Q_0 > 0$, parce que la machine convertirait complètement la chaleur prise d’un seul réservoir en travail. Donc $Q_0 \leq 0$, et depuis $T_0 > 0$, on a $\displaystyle\sum_{i=1}^{n} \frac{Q_i}{T_i} \leq 0$.

Si le cycle du système est réversible, il est traversé dans la direction opposée avec les moteurs Carnot ; de cette façon toutes les quantités de changement de chaleur signe, et le même argument donne $-\displaystyle\sum_{i=1}^{n} \frac{Q_i}{T_i} \leq 0$. Les deux inégalités ensemble donnent l’égalité.
:::
::::

## Entropie

::::teorema{#indipendenza-dal-cammino titolo="Intégrale de Clausius pour les transformations réversibles"}
Soient $A$ et $B$ soient deux états d’équilibre d’un système. Puis l’intégrale
$$
\int_A^B \frac{\delta Q}{T}
$$
calculé le long d’un processus réversible de $A$ à $B$ a la même valeur pour *chaque* processus réversible reliant les deux états.

Le théorème dit que, sur les processus réversibles, $\dfrac{\delta Q}{T}$ est la différence d’une fonction d’état, alors que $\delta Q$ seul dépend du chemin. Dans un processus réversible, la température du système est égale à celle du réservoir avec lequel il échange la chaleur, donc $T$ est aussi la température du système.

:::dimostrazione
Soient $\gamma_1$ et $\gamma_2$ deux processus réversibles de $A$ à $B$. La traversée de $\gamma_1$ de $A$ à $B$ puis de $\gamma_2$ dans la direction opposée de $B$ à $A$ donne un cycle réversible. Dans le processus inverse, chaque quantité de chaleur échangée change signe, donc l’**Inégalité de Clausius** avec le signe d’égalité donne
$$
\int_{\gamma_1} \frac{\delta Q}{T} - \int_{\gamma_2} \frac{\delta Q}{T} = 0 ,
$$
Les deux intégrales sont égales.
:::
::::

:::definizione{#entropia titolo="Entropie"}
L’**entropie** est la fonction d’état $S$ définie, jusqu’à une constante additive, par la relation
$$
S(B) - S(A) = \int_A^B \left( \frac{\delta Q}{T} \right)_{\text{rev}} ,
$$
où l’intégrale est calculée le long de tout processus réversible de $A$ à $B$. L’unité de mesure est $\mathrm{J/K}$. Puisque $S$ est une fonction d’état, le changement $\Delta S$ dépend uniquement des états initiaux et finaux ; pour un processus irréversible, il est donc calculé selon un processus réversible choisi de façon pratique entre les mêmes états. Dans un processus réversible $dS = \dfrac{\delta Q}{T}$, donc $\delta Q = T\, dS$ ; un processus adiabatique réversible a $\Delta S = 0$ et est appelé **ischénopique**. Par exemple, un système qui absorbe de façon réversible $1200\,\mathrm{J}$ à la température constante de $300\,\mathrm{K}$ a $\Delta S = \dfrac{1200}{300} = 4{,}0\,\mathrm{J/K}$.
:::

:::osservazione{#diagramma-ts titolo="Diagramme température-entropie"}
Le long d’un processus réversible représenté dans le plan $(S, T)$, on a $Q = \displaystyle\int_{S_A}^{S_B} T\, dS$, donc la chaleur absorbée est la zone sous la courbe, positive lorsque l’entropie augmente.

::grafico{f="250+150*(x-1)-25*(x-1)^2" area="250+150*(x-1)-25*(x-1)^2;0;1.5;4" punti="1.5,318.75,pieno,A;4,475,pieno,B" segmenti="1.5,0,1.5,318.75;4,0,4,475" xmin=-0.3 xmax=5 ymin=0 ymax=1000 nomi="S,T" titolo="Dans un processus réversible de $A$ à $B$, la chaleur absorbée est $Q = \displaystyle\int_{S_A}^{S_B} T\, dS$, la surface sous la courbe dans le plan $(S, T)$, avec $T$ en kelvins et $S$ en unités arbitraires"}

Pour un cycle réversible, la zone fermée est la chaleur nette absorbée, c’est-à-dire le travail. Le cycle du Carnot dans le plan $(S, T)$ est un rectangle, car les isothermes sont des segments horizontaux et les segments verticaux réversibles des adiabatiques. La chaleur absorbée est $Q_1 = T_1 \Delta S$, le travail est $(T_1 - T_2)\,\Delta S$, et leur rapport est encore $\eta_C = 1 - \dfrac{T_2}{T_1}$.

::grafico{vettori="1,800,4,800,Q₁;4,800,4,300;4,300,1,300,Q₂;1,300,1,800" area="800;300;1;4" etichette="2.3,550,L" xmin=-0.3 xmax=5 ymin=0 ymax=1000 nomi="S,T" titolo="Cycle de carnot entre $T_1 = 800\,\mathrm{K}$ et $T_2 = 300\,\mathrm{K}$ dans le plan $(S, T)$, avec $S$ en unités arbitraires : la zone du rectangle est le travail $L = (T_1 - T_2)\,\Delta S$"}

:::

::::teorema{#entropia-e-irreversibilita titolo="Entropie lors des transformations irréversibles"}
Laisser passer un système de l’état d’équilibre $A$ à l’état d’équilibre $B$ par un processus arbitraire, échangeant la chaleur avec des réservoirs dont les températures sont indiquées par $T$. Alors
$$
S(B) - S(A) \geq \int_A^B \frac{\delta Q}{T} ,
$$
avec le signe d’égalité si le processus est réversible. Dans un processus irréversible, le changement d’entropie dépasse donc l’intégrale de Clausius ; la différence est l’entropie produite par l’irréversibilité.

:::dimostrazione
Soit $\gamma$ le processus de $A$ à $B$ et soit $\rho$ un processus réversible de $B$ à $A$. Le cycle formé par $\gamma$ et $\rho$ satisfait à l’**Inégalité de Clausius** :
$$
\int_{\gamma} \frac{\delta Q}{T} + \int_{\rho} \frac{\delta Q}{T} \leq 0 .
$$
Puisque $\rho$ est réversible, par définition de l’entropie $\displaystyle\int_{\rho} \frac{\delta Q}{T} = S(A) - S(B)$. Substitut donne $\displaystyle\int_{\gamma} \frac{\delta Q}{T} \leq S(B) - S(A)$, c’est-à-dire la revendication.
:::
::::

## Entropie du gaz parfait

:::richiamo{titolo="Intégrale de la fonction inverse"}
Pour $0 < a < b$, $\displaystyle\int_a^b \frac{dx}{x} = \ln b - \ln a = \ln\frac{b}{a}$ tient. Voir le sujet sur les intégrales dans l’analyse mathématique 1.
:::

::::teorema{#entropia-del-gas-perfetto titolo="Variation d’entropie du gaz parfait"}
Soit les moles $n$ de gaz parfait avec une capacité thermique molaire à volume constant $c_V$ passer de l’état $(T_A, V_A)$ à l’état $(T_B, V_B)$ par un processus arbitraire. Alors
$$
\Delta S = n c_V \ln\frac{T_B}{T_A} + nR \ln\frac{V_B}{V_A} = n c_p \ln\frac{T_B}{T_A} - nR \ln\frac{p_B}{p_A} .
$$
La formule est également valable pour les processus irréversibles, car $S$ est une fonction d’état et seule la paire d’états compte. Par exemple, les moles $2{,}0$ de gaz monatomique, avec $c_V = \dfrac{3}{2}R$, chauffées à volume constant de $300\,\mathrm{K}$ à $450\,\mathrm{K}$ ont $\Delta S = 2{,}0 \cdot \dfrac{3}{2} \cdot 8{,}314 \cdot \ln 1{,}5 \approx 10{,}1\,\mathrm{J/K}$.

:::dimostrazione
$\Delta S$ est calculé selon un processus réversible de $A$ à $B$. Dans un pas infiniment simal, la première loi donne $\delta Q = dU + p\, dV$, avec $dU = n c_V\, dT$ pour le gaz parfait et $p = \dfrac{nRT}{V}$ par l’équation de l’état. Par conséquent
$$
dS = \frac{\delta Q}{T} = n c_V \frac{dT}{T} + nR \frac{dV}{V} ,
$$
et l’intégration de chaque terme donne la première formule. Pour la seconde, nous utilisons $\dfrac{V_B}{V_A} = \dfrac{T_B}{T_A} \cdot \dfrac{p_A}{p_B}$, qui suit de l’équation d’état, et **Relation de Mayer** $c_p = c_V + R$ :
$$
\begin{aligned}
\Delta S &= n c_V \ln\frac{T_B}{T_A} + nR \ln\frac{T_B}{T_A} - nR \ln\frac{p_B}{p_A} \\[6pt]
&= n c_p \ln\frac{T_B}{T_A} - nR \ln\frac{p_B}{p_A} .
\end{aligned}
$$
:::
::::

:::osservazione{#trasformazioni-del-gas-perfetto titolo="Cas particuliers"}
De la formule générale, suivre les changements de l’entropie dans les processus élémentaires :

- isotherme : $\Delta S = nR \ln\dfrac{V_B}{V_A} = \dfrac{Q}{T}$, positif dans les expansions ;
- isochorique : $\Delta S = n c_V \ln\dfrac{T_B}{T_A}$ ;
- isobare : $\Delta S = n c_p \ln\dfrac{T_B}{T_A}$ ;
- adiabatique réversible : $\Delta S = 0$, puisque $T V^{\gamma - 1}$ est constant et que les deux logarithmes s’annulent.

Pour la même hausse de température, le processus isobarique a un changement plus important de l’entropie que celui isochorique, puisque $c_p > c_V$. À pression constante, le gaz absorbe plus de chaleur, car il en retourne une partie comme travail d’expansion.

::grafico{curve="t,300*exp((t-1)/3),1,4.3;t,300*exp((t-1)/5),1,4.3" punti="1,300,pieno,A" etichette="2.3,640,isochorique;3.5,420,isobare" xmin=-0.3 xmax=5 ymin=0 ymax=1000 nomi="S,T" titolo="Dans le plan $(S, T)$, avec $T$ en kelvins et $S$ en unités arbitraires, la courbe isochorique $T = T_A \exp\left(\dfrac{S - S_A}{n c_V}\right)$ est plus raide que la courbe isobarique $T = T_A \exp\left(\dfrac{S - S_A}{n c_p}\right)$ laissant le même état $A$"}

:::

:::esempio{titolo="Détente libre"}
Un gaz parfait est enfermé dans la moitié d’un contenant avec des parois rigides et isolantes ; l’autre moitié est vide. Lorsque la cloison est cassée, le gaz occupe le réservoir entier sans échange de chaleur ni de travail, donc $\Delta U = 0$ et la température finale est égale à la température initiale. Le processus est irréversible et a $Q = 0$, mais le changement d’entropie est calculé le long d’un isotherme réversible entre les mêmes états :
$$
\Delta S = nR \ln\frac{V_B}{V_A} = nR \ln 2 .
$$
Pour une mole $\Delta S = 8{,}314 \cdot \ln 2 \approx 5{,}76\,\mathrm{J/K} > 0 = \displaystyle\int \frac{\delta Q}{T}$, en accord avec le théorème sur l’entropie dans les processus irréversibles.
:::

## Entropie des corps et des réservoirs thermiques

:::teorema{#entropia-di-corpi-e-serbatoi titolo="Entropie des corps et des réservoirs, changements d’état"}
Les formules suivantes sont maintenues, où $Q$ est la chaleur absorbée.

- Un réservoir à température $T$ qui absorbe la chaleur $Q$ a $\Delta S = \dfrac{Q}{T}$.
- Un corps de masse $m$ et une capacité thermique spécifique constante $c$, chauffé ou refroidi de $T_A$ à $T_B$, a $\Delta S = m c \ln\dfrac{T_B}{T_A}$.
- Une masse $m$ qui change de phase à la température $T$ avec la chaleur latente $\lambda$ a $\Delta S = \pm\dfrac{m \lambda}{T}$, avec le signe positif de fusion et de vaporisation.

Le réservoir échange la chaleur à température constante, et l’échange peut être considéré comme réversible pour le réservoir, donc $\Delta S = \dfrac{Q}{T}$ même lorsque le corps avec lequel il est en contact a une température différente. Pour le corps, envisager de chauffer avec une succession de réservoirs à des températures croissantes, de sorte que chaque échange soit réversible ; puis $\delta Q = m c\, dT$ et $\Delta S = \displaystyle\int_{T_A}^{T_B} \frac{m c\, dT}{T}$. Dans la phase de changement, la température reste constante, donc la chaleur $m\lambda$ est divisée par $T$. Par exemple, $1{,}0\,\mathrm{kg}$ d’eau chauffée de $293\,\mathrm{K}$ à $353\,\mathrm{K}$, avec $c = 4186\,\mathrm{J/(kg\cdot K)}$, a $\Delta S = 4186 \ln\dfrac{353}{293} \approx 780\,\mathrm{J/K}$, et $1{,}0\,\mathrm{kg}$ de glace fondant à $273\,\mathrm{K}$, avec $\lambda_f = 3{,}33 \cdot 10^5\,\mathrm{J/kg}$, a $\Delta S \approx 1{,}22 \cdot 10^3\,\mathrm{J/K}$.
:::

## Principe d’accroissement de l’entropie

::::teorema{#aumento-dell-entropia titolo="Principe d’accroissement de l’entropie"}
Soit un système isolé, c’est-à-dire qui n’échange ni chaleur ni travail avec l’extérieur, passer de l’état $A$ à l’état $B$. Alors
$$
\Delta S = S(B) - S(A) \geq 0 ,
$$
avec le signe d’égalité seulement si le processus est réversible. Le système formé par un corps et par tous les réservoirs et corps avec lesquels il interagit est appelé le **univers** et est isolé ; par conséquent, en dénotant par $\Delta S_{\text{u}}$ le changement de son entropie, dans chaque processus réel $\Delta S_{\text{u}} > 0$. Le principe établit la direction des processus spontanés, puisqu’il exclut tout processus qui diminuerait l’entropie d’un système isolé.

:::dimostrazione
Le système est isolé, donc à chaque étape du processus $\delta Q = 0$ et l’intégrale Clausius est zéro. Par **entropie dans les processus irréversibles** on a alors $S(B) - S(A) \geq 0$, avec égalité seulement dans le cas réversible.
:::
::::

:::esempio{titolo="Transfert thermique entre deux réservoirs"}
Une quantité de chaleur $Q = 1000\,\mathrm{J}$ passe par conduction d’un réservoir à $500\,\mathrm{K}$ à un réservoir à $250\,\mathrm{K}$. Le réservoir chaud absorbe $-1000\,\mathrm{J}$ et le réservoir froid $+1000\,\mathrm{J}$, donc
$$
\Delta S_{\text{u}} = -\frac{1000}{500} + \frac{1000}{250} = -2{,}0 + 4{,}0 = 2{,}0\,\mathrm{J/K} > 0 .
$$
Le transfert inverse donnerait $\Delta S_{\text{u}} = -2{,}0\,\mathrm{J/K}$, et le principe l’exclut ; de cette façon, la **Proposition de Clausius** est récupéré.
:::

:::osservazione{#equilibrio-e-massimo-di-entropia titolo="Équilibre et maximum d’entropie"}
Deux corps avec une capacité thermique $C = 50\,\mathrm{J/K}$ aux températures $400\,\mathrm{K}$ et $200\,\mathrm{K}$ forment un système isolé. Si la première libère la chaleur $Q$ à la seconde, les températures deviennent $400 - \dfrac{Q}{C}$ et $200 + \dfrac{Q}{C}$, et l’entropie du système change par
$$
\Delta S(Q) = C \ln\frac{400 - \dfrac{Q}{C}}{400} + C \ln\frac{200 + \dfrac{Q}{C}}{200} .
$$
La fonction augmente tant que le corps chaud est plus chaud que l’autre et a son maximum à $Q = 5\,\mathrm{kJ}$, lorsque les deux températures sont $300\,\mathrm{K}$ ; là $\Delta S \approx 5{,}9\,\mathrm{J/K}$. L’état d’équilibre d’un système isolé est donc l’état de **entropie maximale** compatible avec les contraintes.

::grafico{f="50*(log(1-x*20/400)+log(1+x*20/200))" punti="5,5.89,pieno" segmenti="5,0,5,5.89" xmin=-0.5 xmax=10.5 ymin=-0.5 ymax=7 nomi="Q,ΔS" titolo="Variation de l’entropie (en $\mathrm{J/K}$) en fonction de la chaleur transférée $Q$ (en $\mathrm{kJ}$) : le maximum correspond à l’équilibre thermique à $300\,\mathrm{K}$"}

:::

:::osservazione{#lavoro-perso titolo="Entropie et travail perdu"}
Laisser un moteur fonctionner entre les réservoirs $T_1 > T_2$, absorber $Q_1$ et produire $L = Q_1 + Q_2$. Dans un cycle l’entropie du fluide de travail ne change pas, donc l’entropie de l’univers est la somme de ceux des réservoirs, $\Delta S_{\text{u}} = -\dfrac{Q_1}{T_1} - \dfrac{Q_2}{T_2}$. Un moteur réversible qui absorbe le même $Q_1$ produirait $L_{\text{rev}} = Q_1\left(1 - \dfrac{T_2}{T_1}\right)$, et la différence est
$$
L_{\text{rev}} - L = -\,Q_2 - \frac{T_2}{T_1}\, Q_1 = T_2\, \Delta S_{\text{u}} .
$$
Le travail perdu en raison de l’irréversibilité est donc proportionnel à l’entropie produite. Par exemple, un moteur entre $500\,\mathrm{K}$ et $300\,\mathrm{K}$ qui absorbe $1000\,\mathrm{J}$ et produit $250\,\mathrm{J}$ génère $\Delta S_{\text{u}} = -2{,}0 + 2{,}5 = 0{,}5\,\mathrm{J/K}$ et perd $300 \cdot 0{,}5 = 150\,\mathrm{J}$ par rapport au $400\,\mathrm{J}$ du moteur réversible.
:::
