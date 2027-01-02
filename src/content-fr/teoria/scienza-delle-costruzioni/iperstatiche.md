---
titolo: "Structures hyperstatiques et travaux virtuels"
sommario: "Appliquer la méthode des forces à des poutres élastiques hyperstatiques de degré un ou deux en tenant compte des tassements d’appui et des déformations thermiques."
---

## Équilibre et compatibilité

:::definizione{#schema-primario titolo="Structure isostatique de base"}
Une structure est **hyperstatique** si elle est stable et si plusieurs systèmes de réactions d’appui vérifient les équations d’équilibre. Le nombre de réactions indépendantes que les seules équations d’équilibre ne permettent pas de déterminer est le degré d’hyperstaticité. Dans la **méthode des forces**, on choisit autant de forces ou de moments inconnus, appelés inconnues hyperstatiques, et on supprime les liaisons correspondantes. La structure restante doit être stable et isostatique. Il est appelé la structure primaire.

::struttura{nodi="A,0,0;B,6,0" aste="A-B" vincoli="A,incastro,180;B,carrello" carichi="A,B,0.72,0.72,q" quote="A,B,L" titolo="Poutre encastrée en A et en appui en B"}

La poutre montrée a un encastrement à $A$ et un appui vertical à $B$. L’encastrement retient deux translations et une rotation. L’appui de $B$ fournit une réaction verticale supplémentaire. Il y a trois équations indépendantes d’équilibre dans le plan, donc l’une des quatre réactions reste indéterminée. Une possibilité redondante est la réaction $X=R_B$, prise comme positive vers le haut. L’enlèvement de l’appui laisse une poutre en console encastrée à $A$, qui est une structure primaire stable.

::struttura{nodi="A,0,0;B,6,0" aste="A-B" vincoli="A,incastro,180" carichi="A,B,0.72,0.72,q" reazioni="B,0,1.05,X" quote="A,B,L" titolo="Structure de base avec inconnue hyperstatique X"}

La réaction du moment à l’encastrement est une autre possibilité redondante. Dans ce cas, la rotation à $A$ est libérée alors que les deux translations restent bloquées. La structure primaire est une poutre sur deux appuis aux deux extrémités. Le couple inconnu est appliqué à la section $A$, et la rotation doit être nulle. Les deux choix donnent la même réponse élastique parce que les deux restaurent les contraintes d’origine.
:::

:::attenzione{titolo="Stabilité de la structure après suppression des liaisons"}
Le comptage des réactions aide à identifier les rejets possibles. Leurs dispositions doivent être vérifiées séparément. Si seul la liaison horizontale à l’extrémité encastrée est libéré dans cet exemple, les appuis restants permettent à l’ensemble de la poutre de se traduire horizontalement en solide indéformable. La structure a encore trois réactions, mais elle est instable et ne peut servir de structure primaire pour une charge horizontale arbitraire.
:::

:::osservazione{titolo="Libération des liaisons internes et déplacements relatifs"}
Une libération peut également être interne. Par exemple, l’insertion d’une articulation à un nœud continu permet aux sections transversales adjacentes de tourner les unes par rapport aux autres. Si la structure à articulations est stable, l’application de couples égaux et opposés rétablit la continuité rotationnelle. La coordination du déplacement conjuguée à ces couples est la différence entre les deux rotations. En effet, si les couples sont $X$ et $-X$ et que les rotations dans le sens antihoraire sont $\varphi_1$ et $\varphi_2$, leur travail est $X(\varphi_1-\varphi_2)$. Sur le nœud continu, la condition de compatibilité est donc $\varphi_1-\varphi_2=0$.

Le même raisonnement s’applique lorsqu’une translation relative est publiée à un lien interne. La force inconnue agit dans des directions opposées sur les deux parties, et l’équation de compatibilité implique la différence entre leurs déplacements dans la direction de la force. Les inconnus et leur direction positive peuvent donc être choisis séparément alors que chaque force reste jumelée à son déplacement conjugué.
:::

:::esempio{titolo="Appuis intermédiaires d’un pont continu à plusieurs travées"}
Le pont Tacoma historique a des poutres en béton armé qui sont continues sur plusieurs travées. Pour une poutre continue, l’équilibre global donne moins d’équations qu’il n’y a de réactions verticales inconnues. Une condition de déplacement est ajoutée à chaque appui enlevé pour former la structure primaire.

<figure class="grafico foto-tecnica"><img src="/immagini/scienza-delle-costruzioni/ponte-continuo.webp" alt="Photographie d’archives d’une pile et de la face inférieure du pont de North Twenty-First Street" width="828" height="1024" loading="lazy" decoding="async"><figcaption>Appuis intermédiaires d’un pont continu à plusieurs travées. Photographie redimensionnée de <a href="https://commons.wikimedia.org/wiki/File:DETAIL_VIEW_OF_SOUTHEAST_COLUMN%2C_LOOKING_NORTHEAST_-_North_Twenty-First_Street_Bridge%2C_North_Twenty-first_Street_spanning_Buckley_Gulch%2C_Tacoma%2C_Pierce_County%2C_WA_HAER_WASH%2C27-TACO%2C10-11.tif">Historic American Engineering Record</a>, <a href="https://creativecommons.org/publicdomain/mark/1.0/">domaine public</a>.</figcaption></figure>
:::

## Travaux virtuels et charges unitaires

::::teorema{#lavori-virtuali titolo="Méthodes de la force unitaire et du moment unitaire"}
Considérer une structure faite de poutres linéairement élastiques avec de petits déplacements et des encastrements, et supposer qu’elle se déforme en flexion et sous charge axiale. Nous cherchons un déplacement ou une rotation dans une direction spécifiée. Les actions internes réelles sont le moment fléchissant $M$ et l’effort normal $N$. Construire un second système en équilibre sur la même structure en appliquant une force unitaire dans la direction de la translation souhaitée, ou un couple unitaire dans la direction de la rotation souhaitée. Soient $m$ et $n$ indiquent les actions internes virtuelles par unité de la charge appliquée. La valeur signée de la coordonnée de déplacement souhaitée est

$$
\delta=\sum_{\text{éléments}}\int
\left(\frac{Mm}{EI}+\frac{Nn}{EA}\right)\mathrm dx.
$$

:::dimostrazione
Le principe des travaux virtuels assimile le travail externe des charges virtuelles à travers les déplacements réels à leur travail interne à travers les déformations réelles. Les réactions virtuelles ont un travail nul car les appuis réels restent immobiles. Le travail externe par unité de charge virtuelle est donc égal à la coordonnée de déplacement unique recherchée. Le travail interne contient le produit du moment virtuel et de la courbure élastique $\dfrac{M}{EI}$, avec des signes cohérents, et le produit de l’effort normal virtuelle et de la déformation axiale élastique $\dfrac{N}{EA}$. Le résumé de tous les éléments donne l’identité déclarée.
:::

Le système virtuel ne porte aucune charge réelle. Les déformations de l’intégrale de travail appartiennent toujours au système réel. La rigidité flexurale $EI$ peut varier d’un segment à l’autre. Dans ce cas, chaque segment est intégré en utilisant sa propre rigidité. Si le modèle inclut la déformation par cisaillement ou torsion, le travail interne inclut également les produits correspondants des actions internes virtuelles et des déformations réelles.
::::

:::esempio{titolo="Charge ponctuelle en travée et flèche correspondante à l’extrémité libre"}
Une poutre en console de la portée $L$ porte une force vers le bas $P$ à une distance $a$ de son extrémité encastrée. Le système virtuel a une force d’unité vers le bas à l’extrémité parce que la flèche requise $v_B$ est considérée comme positive vers le bas.

::struttura{nodi="A,0,0;C,2,0;B,5,0" aste="A-B" vincoli="A,incastro,180" forze="C,0,-1.0,P" quote="A,C,a;C,B,L − a" titolo="Système réel avec force P en C"}

::struttura{nodi="A,0,0;C,2,0;B,5,0" aste="A-B" vincoli="A,incastro,180" forze="B,0,-1.0,1" quote="A,C,a;C,B,L − a" titolo="Système virtuel avec force unitaire dirigée vers le bas en B"}

Le moment réel est $-P(a-x)$ entre l’extrémité encastrée et la charge, et zéro entre la charge et l’extrémité. Le moment virtuel est $-(L-x)$ dans la poutre en console. Le segment au-delà de la charge ne contribue pas au travail interne parce que $M=0$ y est. Avec $EI$ constant

$$
v_B=\frac{P}{EI}\int_0^a(a-x)(L-x)\,\mathrm dx
=\frac{Pa^2(3L-a)}{6EI}.
$$

Le produit des moments est positif sur le segment qui contribue à l’intégrale. Le déplacement est donc positif dans la direction de la charge virtuelle. Pour $P=18\,\mathrm{kN}$, $a=2\,\mathrm m$, $L=5\,\mathrm m$ et $EI=12\,000\,\mathrm{kN\,m^2}$, le résultat est $13\,\mathrm{mm}$. Un couple virtuel dans le sens antihoraire à l’extrémité donnerait plutôt la rotation mesurée dans le sens antihoraire.
:::

:::esempio{titolo="Calcul d’une rotation par application d’un moment unitaire"}
Soit une poutre en console de la portée $L$ porter une charge uniforme vers le bas $q$, et déterminer la rotation de l’extrémité, en prenant la rotation dans le sens antihoraire comme positive. Un couple d’unité dans le sens antihoraire à la pointe produit le diagramme de moment virtuel constant $m=1$. Le moment réel est $-\dfrac q2(L-x)^2$. Par conséquent

$$
\varphi_B=\int_0^L\frac{M}{EI}\,\mathrm dx=-\frac{qL^3}{6EI}
$$

pour une rigidité flexurale constante. Le signe négatif indique une rotation dans le sens horaire. Pour $q=9\,\mathrm{kN/m}$, $L=4\,\mathrm m$ et $EI=8\,000\,\mathrm{kN\,m^2}$, le résultat est $-0.012\,\mathrm{rad}$. La déformée donne le même signe parce que la flèche vers le bas augmente de l’extrémité encastrée à l’extrémité. Avec la convention utilisée dans ce cours, rotation dans le sens antihoraire est $-v'$.

Pour une barre de traction avec deux segments en série, une force d’unité axiale peut être appliquée à l’extrémité. L’effort normal virtuelle est une dans chaque segment, et la contribution de flexion est zéro. La formule donne la somme des allongements axiaux, en utilisant la rigidité de chaque segment.
:::

## Une inconnue hyperstatique

::::teorema{#metodo-forze titolo="Équation de compatibilité pour une inconnue hyperstatique"}
Considérer une structure linéairement élastique avec un degré d’indétermination statique. Choisir une direction positive pour la inconnue hyperstatique ou couplez $X$ sur la structure primaire. Mesurer la coordonnée de déplacement prescrite par la liaison relâché dans le même sens. Soit $\delta_0$ soit la coordonnée de déplacement sous les charges externes et $f_{11}$ sa valeur sous une charge unitaire agissant dans la direction positive de $X$. Si la liaison d’origine prescrit la valeur $\Delta$, la compatibilité doit être

$$
\delta_0+f_{11}X=\Delta,
\qquad
X=\frac{\Delta-\delta_0}{f_{11}}.
$$

:::dimostrazione
Par linéarité, le déplacement dû à $X$ est $X$ fois le déplacement dû à la charge unitaire. Le déplacement total est donc $\delta_0+Xf_{11}$. La contrainte initiale ne permet que la valeur $\Delta$ que l’équation de compatibilité impose. Pour une poutre déformant en flexion et extension axiale, appliquer le travail virtuel au même système de charge unitaire donne $f_{11}=\int\bigl(\dfrac{m^2}{EI}+\dfrac{n^2}{EA}\bigr)\,\mathrm dx$, résumé sur tous les éléments. Le coefficient est positif si la charge unitaire produit une déformation dans le modèle.
:::

La flexibilité translationnelle par unité de force est mesurée en $\mathrm{m/kN}$. Une plus grande flexibilité signifie qu’une force plus petite produit la même correction de déplacement. Une fois $X$ connu, toutes les réactions et actions internes suivent en ajoutant les effets de $X$ à ceux des charges appliquées.
::::

:::esempio{titolo="Réaction de l’appui sous charge uniforme"}
Enlever l’appui de pointe et prendre $X$ comme positif vers le haut. Le diagramme du moment réel pour la poutre en console est $M_0(x)=-\dfrac q2(L-x)^2$, où $q$ est la charge uniforme vers le bas. Le diagramme du moment pour la force de l’unité vers le haut est $m_1(x)=L-x$.

::struttura{nodi="A,0,0;B,6,0" aste="A-B" vincoli="A,incastro,180" diagramma="0,0,6,0,-(6-s)^2/2" verso=-1 numeri=0 segni=1 titolo="Moment fléchissant réel dans la console uniformément chargée, fibres supérieures tendues"}

::struttura{nodi="A,0,0;B,6,0" aste="A-B" vincoli="A,incastro,180" reazioni="B,0,1.05,1" diagramma="0,0,6,0,6-s" verso=-1 numeri=0 segni=1 titolo="Moment fléchissant dans la console soumise à une force unitaire vers le haut"}

Les diagrammes de moment réel et de charge unitaire ont des signes opposés. Par conséquent, $\delta_0$ est négatif, ce qui signifie que l’extrémité se déplace vers le bas. Pour la constante $EI$, ceci donne

$$
\begin{aligned}
\delta_0&=-\frac{q}{2EI}\int_0^L (L-x)^3\,\mathrm dx
=-\frac{qL^4}{8EI},\\[5pt]
f_{11}&=\frac1{EI}\int_0^L (L-x)^2\,\mathrm dx
=\frac{L^3}{3EI}.
\end{aligned}
$$

Pour un prop $\Delta=0$, donc $R_B=\dfrac{3qL}{8}$. Si $L=6\,\mathrm m$ et $q=8\,\mathrm{kN/m}$, le résultat est $R_B=18\,\mathrm{kN}$. La rigidité s’annule parce qu’elle est la même dans chaque segment et dans les deux cas de charge. Si la rigidité varie le long de la poutre, chaque segment doit être intégré séparément.
:::

:::esempio{titolo="Console composée de deux tronçons de rigidités différentes"}
Retirer l’hélice de la poutre en console et considérer une charge uniforme d’intensité $q$. La rigidité est $K$ dans la moitié la plus proche de l’extrémité encastrée et $\dfrac K2$ dans la moitié la plus proche de l’extrémité. L’équilibre détermine les diagrammes du moment sur la structure primaire, donc ils sont les mêmes que pour une poutre en console uniforme. Dans les deux intégrales, cependant, la moitié plus souple porte le double du poids. Prendre $w=L-x$ comme la distance de l’extrémité donne

$$
\begin{aligned}
f_{11}
&=\frac1K\left(2\int_0^{\frac L2}w^2\,\mathrm dw+\int_{\frac L2}^L w^2\,\mathrm dw\right)
=\frac{3L^3}{8K},\\[4pt]
\delta_0
&=-\frac{q}{2K}\left(2\int_0^{\frac L2}w^3\,\mathrm dw+\int_{\frac L2}^L w^3\,\mathrm dw\right)
=-\frac{17qL^4}{128K}.
\end{aligned}
$$

La réaction à l’accost stationnaire est donc de $\dfrac{17qL}{48}$, par rapport à $\dfrac{3qL}{8}=\dfrac{18qL}{48}$ pour une rigidité uniforme. Les deux intégrales expliquent la différence. Le terme de charge est pondéré par $w^3$ et le terme de flexibilité par $w^2$. La moitié plus souple, près de la pointe, contribue relativement plus au dénominateur. Une réaction plus faible est donc nécessaire pour ramener la flèche à zéro.
:::

## Deux inconnues hyperstatiques et matrice de souplesse

:::teorema{#due-ridondanze titolo="Compatibilité pour deux inconnues hyperstatiques"}
Soient $X_1$ et $X_2$ soient les charges sur la structure primaire qui restaure les deux liaisons libérés. Soit $f_{ij}$ indiquer la coordonnée de déplacement $i$ produite par la charge unitaire $j$. Il existe une équation de compatibilité pour chaque libération :

$$
\begin{cases}
f_{11}X_1+f_{12}X_2=\Delta_1-\delta_{01},\\
f_{21}X_1+f_{22}X_2=\Delta_2-\delta_{02}.
\end{cases}
$$

Pour la flexion seule, $f_{ij}$ est l’intégrale de $\dfrac{m_i m_j}{EI}$ résumée sur tous les éléments. L’interaction des deux facteurs dans le produit laisse sa valeur inchangée, donc $f_{12}=f_{21}$. Le terme hors-diagone décrit comment une force affecte la coordination du déplacement conjuguée à l’autre force. Les deux équations doivent donc être résolues simultanément.

Pour toute paire de valeurs réelles $a_1,a_2$, la forme quadratique de la matrice est égale à l’intégrale de $\dfrac{(a_1m_1+a_2m_2)^2}{EI}$. Cette valeur est positive pour chaque paire non nulle si les diagrammes de moment de charge unitaire sont linéairement indépendants dans le modèle de déformation. La matrice est alors inversible. Si une déformation nécessaire a été négligée, comme l’allongement axial d’une le tirant qui agit comme appui, le modèle doit être réexaminé avant de résoudre le système.
:::

:::esempio{titolo="Deux appuis verticaux sur une même console"}
Une poutre de longueur $6\,\mathrm m$ est fixé à $A$ et supporté à $B$ et $C$, aux distances $3\,\mathrm m$ et $6\,\mathrm m$ de $A$. Les inconnues sont les deux réactions verticales, prises comme positives vers le haut. Le relâchement des appuis laisse une poutre en console. Le diagramme de moment de charge unitaire pour $B$ est $3-x$ sur le segment $AB$ et disparaît sur $BC$. Le diagramme de moment de charge unitaire pour $C$ est $6-x$ sur toute la portée.

::struttura{nodi="A,0,0;B,3,0;C,6,0" aste="A-B;B-C" vincoli="A,incastro,180;B,carrello;C,carrello" carichi="A,C,0.7,0.7,q" quote="A,B,3 m;B,C,3 m" titolo="Poutre avec deux réactions verticales hyperstatiques"}

Avec des distances en mètres et des $EI$ constants, les coefficients multipliés par $EI$ suivent en intégrant les produits des diagrammes de moment. Par exemple, $EI f_{BC}=\int_0^3(3-x)(6-x)\,\mathrm dx=\dfrac{45}{2}\,\mathrm{m^3}$. La charge uniforme de $14\,\mathrm{kN/m}$ rend à la fois $\delta_{0B}$ et $\delta_{0C}$ négatifs. Avec des réactions exprimées en kilonewtons, le système numérique est

$$
\begin{cases}
9R_B+22.5R_C=803.25,\\
22.5R_B+72R_C=2\,268.
\end{cases}
$$

La solution est $R_B=48\,\mathrm{kN}$ et $R_C=16.5\,\mathrm{kN}$. L’équilibre vertical donne une réaction de $84-48-16.5=19.5\,\mathrm{kN}$ à $A$. La réaction moyenne est plus grande que la réaction de pointe, même si la souplesse directe de la pointe est plus grande. Chaque réaction dépend également de l’interaction entre les deux coordonnées de déplacement.
:::

:::esempio{titolo="Libération des rotations aux deux encastrements"}
Une poutre prismatique sous une charge uniforme est fixé aux deux extrémités. Dans le modèle de flexion, les rotations finales sont relâchées tandis que les déplacements verticaux restent limités. Sur la poutre sur deux appuis résultant, le moment dû à la charge est $\dfrac q2 x(L-x)$. Par symétrie, les moments fléchissants interne aux deux extrémités sont égaux. Noter leur valeur commune par $M_e$. Les couples externes égaux et opposés ajoutent ensuite une contribution constante $M_e$ au diagramme du moment.

::struttura{nodi="A,0,0;B,6,0" aste="A-B" vincoli="A,cerniera;B,carrello" carichi="A,B,0.7,0.7,q" coppie="A,1,X_A;B,-1,X_B" quote="A,B,L" titolo="Poutre dont les rotations sont libres aux deux extrémités"}

Les deux rotations finales doivent disparaître dans la structure d’origine, de sorte que leur différence doit également disparaître. Cette différence est l’intégrale de $\dfrac{M}{EI}$ le long de la poutre. Pour une rigidité constante, $\dfrac{qL^3}{12}+M_eL=0$, qui donne $M_e=-\dfrac{qL^2}{12}$. La condition sur la différence suffit ici parce que la symétrie rend les deux rotations finales égales et opposées. Pour les chargements asymétriques, les deux conditions sont imposées séparément.
:::

## Tassements d’appui imposés

:::osservazione{#cedimenti titolo="Déplacement imposé à un appui"}
Un tassement prescrit est un déplacement connu d’un point d’appui. Lorsque cet appui est libéré, la coordonnée de déplacement correspondante de la structure doit être égale à la valeur prescrite. Si la réaction est positive vers le haut et que l’appui se déplace vers le bas par $s$, alors $\Delta=-s$. Une liaison rotationnelle est traité de la même manière en comparant la direction positive du couple avec celle de la rotation prescrite.

::struttura{nodi="A,0,0;B,4,0" aste="A-B" vincoli="A,incastro,180;B,carrello" carichi="A,B,0.58,0.58,q" tratteggi="0,0 1,-0.02 2,-0.08 3,-0.17 4,-0.25" frecce="4.65,0.03,4.65,-0.32,s" quote="A,B,L" titolo="Tassement prescrit de l’appui de pointe, exagéré dans le diagramme"}

Pour une poutre en console sous une charge uniforme, le résultat est $R_B=\dfrac{3qL}{8}-\dfrac{3EI}{L^3}s$. Le terme en raison du tassement est négatif. La baisse de l’appui le rapproche de la position que l’extrémité atteindrait sur la poutre en console non mis en place. Si la réaction calculée inverse la direction, un appui unilatéral perd le contact, et l’analyse doit utiliser la structure avec cet appui désengagé. Une contrainte bilatérale peut exercer une force dans les deux sens.
:::

:::esempio{titolo="Tassement par rapport à la corde"}
Considérer une poutre continue sur trois appuis simples. Avec l’appui intermédiaire supprimé, les appuis de fin peuvent se régler de différentes quantités. En l’absence de charges, une petite rotation du solide indéformable amène la poutre sur deux appuis sur l’accord joignant les nouvelles positions d’extrémité. Le tassement qui induit la flexion dans la structure originale est donc le tassement de son appui intermédiaire par rapport à cet accord.

Par exemple, si les extrémités descendent par $2\,\mathrm{mm}$ et $6\,\mathrm{mm}$ et que les travées sont égales, le point médian de l’accord descend par $4\,\mathrm{mm}$. Un déplacement égal vers le bas de l’appui intermédiaire donne une configuration compatible sans réactions dues à la colonisation. Si l’appui médian descend de $5\,\mathrm{mm}$, la poutre doit prendre à mi-travée une flèche supplémentaire d’un millimètre par rapport à la corde.
:::

:::osservazione{titolo="Travaux de réactions virtuelles par des tassements d’appui"}
Si le système virtuel conserve les appuis qui tassent, leurs réactions peuvent travailler lors des déplacements réels de ces appuis. Avec une réaction virtuelle verticale positive, $R^\ast$ à un appui qui descend de $s$ contribue $-R^\ast s$ au travail externe. Cette contribution est connue parce que la réaction virtuelle et le tassement sont connus.

Dans la méthode de la force, la contrainte redondante est libérée, donc il n’y a pas de réaction d’appui virtuel à cette contrainte. Son tassement apparaît à droite comme la valeur prescrite $\Delta$. Tout tassement de appuis conservé dans la structure primaire contribue plutôt au déplacement initial $\delta_0$. Les deux choix du système virtuel donnent ainsi la même relation de déplacement.
:::

## Variations de température et dilatation empêchée

:::esempio{#temperatura titolo="Barre bloquée axialement aux deux extrémités"}
Une élévation uniforme de la température $\Delta T$ produit la déformation axiale $\varepsilon_T=\alpha\Delta T$ dans une barre libre, où $\alpha$ est le coefficient de dilatation thermique. Si la distance entre les extrémités reste fixe, la déformation élastique doit compenser la déformation thermique. Pour un élément uniforme de l’aire transversale $A$ et Young, le module $E$ est l’allongement total.

$$
\Delta L=\frac{NL}{EA}+\alpha\Delta T L.
$$

::struttura{nodi="A,0,0;B,5,0" aste="A-B" vincoli="A,incastro,180;B,incastro,0" quote="A,B,L" etichette="2.5,0.55,ΔT uniforme" titolo="Barre retenue axialement aux deux extrémités et chauffée uniformément"}

Imposer $\Delta L=0$ donne $N=-EA\alpha\Delta T$. Pour le chauffage, le signe indique la compression. Pour le refroidissement, il indique la traction. La longueur s’annule parce que les deux allongements sont proportionnels à $L$. Ce résultat décrit la configuration droite. Un élément mince en compression peut aussi nécessiter une analyse de stabilité.

Si deux segments consécutifs ont des rigidités et des dilatations thermiques différentes, et qu’aucune force n’est appliquée au nœud, l’effort normal $N$ est la même dans les deux segments. Leurs allongements sont ajoutés en utilisant la rigidité et la température de chaque segment :

$$
N\left(\frac{L_1}{EA_1}+\frac{L_2}{EA_2}\right)
+\alpha_1\Delta T_1 L_1+\alpha_2\Delta T_2 L_2=0.
$$

Le nœud peut se déplacer même lorsque les extrémités de la barre sont fixées. La condition exige la somme des allongements pour disparaître, de sorte qu’un segment peut allonger tandis que l’autre raccourcit de la même quantité.
:::

## Courbure thermique et vérification des résultats

:::definizione{#curvatura-termica titolo="Courbure libre due à un gradient de température"}
Si la température varie à travers la profondeur, différentes fibres de poutre ont différentes déformations thermiques libres. Pour un matériau homogène avec une variation linéaire de température à travers la profondeur, la déformation thermique est une fonction linéaire de la coordonnée de profondeur et une constante. Une section libre peut donc s’étendre à son centre de gravité, et sa rotation peut varier le long de la poutre. Noter la courbure libre par $\kappa_T$, définie comme $v_T''$ avec $v_T$ positif vers le bas. Quand un moment fléchissant est présent,

$$
v''=-\frac{M}{EI}+\kappa_T.
$$

Pour une poutre en console avec une extrémité encastrée fixe et constante $\kappa_T$, la solution libre satisfait $v_T(0)=v_T'(0)=0$. L’intégration donne deux fois $v_T(L)=\dfrac{\kappa_T L^2}{2}$. Si un appui stationnaire est ajouté à l’extrémité, une réaction ascendante doit annuler la flèche thermique positive. Avec $L=5\,\mathrm m$, $EI=10\,000\,\mathrm{kN\,m^2}$ et $\kappa_T=2\cdot10^{-3}\,\mathrm{m^{-1}}$, la pointe libre se déplacerait par $25\,\mathrm{mm}$ et la réaction requise est $6\,\mathrm{kN}$.

Un calcul par les travaux virtuels doit tenir compte de la contribution des déformations initiales. Avec la convention de signe utilisée dans ce chapitre, le terme thermique est $\int(n\varepsilon_T-m\kappa_T)\,\mathrm dx$. Le signe moins découle de la définition $v_T''=\kappa_T$ parce que le moment fléchissant positif est conjugué à la courbure $-v''$. On peut aussi trouver le déplacement thermique de la structure primaire en intégrant directement les déformations libres.
:::

:::osservazione{titolo="De la différence de température à la courbure"}
L’axe $y$ pointant vers le haut, la déformation longitudinale libre à la hauteur $y$ est $\alpha\Delta T(y)$. La différence de déformation entre les fibres supérieures et inférieures est de $\alpha(\Delta T_{\mathrm{haut}}-\Delta T_{\mathrm{bas}})$. Dans une poutre de plan, cette différence est de $h v_T''$, où $h$ est la distance entre les deux fibres. Par conséquent

$$
\kappa_T=\frac{\alpha(\Delta T_{\mathrm{haut}}-\Delta T_{\mathrm{bas}})}{h}.
$$

Par exemple, avec $\alpha=10^{-5}\,\mathrm{K^{-1}}$, $h=0.20\,\mathrm m$, et une différence de température de $20\,\mathrm K$ entre les fibres supérieures et inférieures, le résultat est $\kappa_T=10^{-3}\,\mathrm{m^{-1}}$. Si les deux fibres subissent la même hausse de température, leur différence disparaît et la courbure libre est nulle. Une déformation thermique axiale uniforme peut encore être présente. Les deux contributions sont indépendantes dans le modèle linéaire.
:::

:::teorema{#castigliano titolo="Théorème de Castigliano"}
Pour une structure linéairement élastique avec des encastrements et aucune déformation imposée, la dérivée de l’énergie de la déformation par rapport à une force appliquée donne le déplacement dans la direction de cette force. La différenciation par rapport à un couple donne la rotation dans la direction du couple. La preuve et l’utilisation de charges fictives sont développées dans le chapitre sur les méthodes énergétiques et la méthode de déplacement.
:::

:::osservazione{titolo="Vérifications indépendantes de l’équilibre et de la compatibilité"}
Une solution de méthode de force doit satisfaire à la fois l’équilibre et la compatibilité. L’équilibre peut être vérifié en prenant des moments environ un point autre que celui utilisé pour calculer les réactions. La compatibilité peut être vérifiée en reconstituant la déformée ou en recomptabilisant un déplacement avec un système virtuel différent. Pour un appui de tassement, le résultat doit être égal à la valeur prescrite, tandis qu’un appui stationnaire doit avoir un déplacement nul. Pour une barre chauffée aux extrémités retenues, le résidu à vérifier est la somme des allongements thermiques et élastiques.
:::
