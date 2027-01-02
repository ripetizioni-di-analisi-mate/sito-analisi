---
titolo: "Méthodes énergétiques et méthode des déplacements"
sommario: "Déduire les déplacements et les réactions de l’énergie de déformation, puis analyser les poutres et les portiques à l’aide des rigidités aux nœuds."
---

## Énergie de déformation des éléments

:::definizione{#energia-elastica titolo="Énergie de déformation et efforts intérieurs"}
Une force de traction qui croît lentement allonge un tirant. À chaque accroissement de longueur, la force fournit un travail emmagasiné sous forme d’**énergie de déformation**. Dans une structure élastique linéaire, la force est proportionnelle à l’allongement. L’aire sous le graphique force-allongement est donc un triangle. Si la force finale est $N$ et l’allongement est $u$, l’énergie stockée est $U=\dfrac12 Nu$.

Une barre prismatique de longueur $L$, module élastique $E$ et la surface transversale $A$ ont l’allongement $u=\dfrac{NL}{EA}$. La quantité $EA$ est la rigidité axiale. Si $N$ ou $EA$ varie le long de la coordonnée $x$, ajoutez les énergies des éléments de longueur $dx$. Pour un assemblage de pièces linéairement élastiques, les énergies axiales et flexion peuvent être ajoutées lorsque leurs déformations correspondantes sont découplées.

$$
U=\sum_e\int_0^{L_e}
\left(\frac{N_e(x)^2}{2E_eA_e}
+\frac{M_e(x)^2}{2E_eI_e}\right)dx.
$$

L’index $e$ identifie l’élément, et $I_e$ est son moment quadratique autour de l’axe de flexion. Intégrer chaque segment en utilisant la répartition de la force interne pour ce segment. Parce que les actions internes sont carrées, les segments en compression et les segments avec un moment fléchissant négatif donnent également des contributions positives. Si la déformation de cisaillement est incluse, ajouter le terme $\dfrac{T^2}{2GA_s}$, où $G$ est le module de cisaillement et $A_s$ l’aire de cisaillement efficace du modèle.
:::

:::esempio{titolo="Une le tirant avec deux segments de différentes sections"}
Deux segments en série ont une force de traction de $24\,\mathrm{kN}$. Le premier segment a la longueur $1\,\mathrm{m}$ et la rigidité $EA_1=24\,000\,\mathrm{kN}$. La seconde a la longueur $2\,\mathrm{m}$ et la rigidité $EA_2=12\,000\,\mathrm{kN}$. Comme il n’y a pas de charge entre les segments, ils ont la même effort normal. Leur contribution énergétique est de

$$
U_1=\frac{24^2\cdot1}{2\cdot24\,000}\,\mathrm{kN\,m}
=0.012\,\mathrm{kN\,m},
\qquad
U_2=\frac{24^2\cdot2}{2\cdot12\,000}\,\mathrm{kN\,m}
=0.048\,\mathrm{kN\,m}.
$$

Le deuxième segment stocke quatre fois plus d’énergie de déformation que le premier car il est deux fois plus long et a la moitié de la rigidité. La somme est $0.060\,\mathrm{kN\,m}$. Le déplacement de la pointe est égal à la somme des deux allongements, ou $5\,\mathrm{mm}$. Le travail effectué par la force appliquée progressivement donne la même énergie, $\dfrac12\cdot24\cdot0.005\,\mathrm{kN\,m}$.

::struttura{nodi="A,0,0;B,1,0;C,3,0" aste="A-B;B-C" vincoli="A,incastro,180" forze="C,0.65,0,P" quote="A,B,1 m;B,C,2 m" etichette="0.55,0.28,EA_1;2,0.28,EA_2" titolo="Barre avec deux rigidités axiales en série"}
:::

:::esempio{titolo="Essai de flexion en trois points"}
La machine d’essai applique une force à l’échelle médiane tandis que l’échantillon repose sur deux appuis. L’aire sous la courbe force-déplacement mesure le travail de la charge. Sous une charge quasi statique dans la plage élastique linéaire, cette aire est triangulaire et égale l’énergie de déformation stockée.

<figure class="grafico foto-tecnica"><img src="/immagini/scienza-delle-costruzioni/prova-flessione.webp" alt="Machine d’essai appliquant une charge centrale à un spécimen reposant sur deux appuis" width="1280" height="1000" loading="lazy" decoding="async"><figcaption>Essai de flexion trois points. Photographie redimensionnée de <a href="https://commons.wikimedia.org/wiki/File:Three_point_flexural_test.jpg">Cjp24</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>.</figcaption></figure>
:::

## Énergie de déformation en flexion et travail des forces extérieures

:::definizione{#energia-flessionale titolo="Énergie de déformation d’une poutre en flexion"}
Pour une poutre Euler-Bernoulli linéairement élastique, laissez $w(x)$ être le déplacement transversal positif vers le haut. La rotation dans le sens antihoraire est $\varphi=w^\prime$. Un moment positif place les fibres inférieures en traction et égale $M=EIw^{\prime\prime}$. Avec la flèche $v=-w$ prise comme positive vers le bas, la même relation devient $M=-EIv^{\prime\prime}$.

Les deux sections d’un élément de longueur $dx$ tournent par $w^{\prime\prime}dx$ par rapport à l’autre. Son énergie de déformation est donc $\dfrac12 M w^{\prime\prime}dx$. La substitution de la relation constitutive donne

$$
U_M=\int_0^L\frac{M(x)^2}{2EI}\,dx
=\frac12\int_0^L EI\big(w^{\prime\prime}(x)\big)^2\,dx.
$$

La première expression est pratique lorsque les forces internes sont connues. La seconde utilise la déformée directement et est utile pour calculer les coefficients de rigidité. Avec $M$ en $\mathrm{kN\,m}$, $EI$ en $\mathrm{kN\,m^2}$ et $dx$ en $\mathrm{m}$, l’intégrale donne $\mathrm{kN\,m}$.
:::

:::esempio{titolo="Couple à l’extrémité d’une console"}
Une poutre en console de longueur $L$ porte un couple de pointe dans le sens antihoraire $C$. Il n’y a pas de charge transversale le long de la poutre, donc le cisaillement est zéro et le moment intérieur est constant. Il s’ensuit que $U_M=\dfrac{C^2 L}{2EI}$. Comme la courbure est constante, la rotation varie linéairement le long de la poutre en console. Au bout, c’est $\varphi_B=\dfrac{CL}{EI}$. Le produit $\dfrac12 C\varphi_B$ est égal à l’intégrale énergie de la déformation.

::struttura{nodi="A,0,0;B,3,0" aste="A-B" vincoli="A,incastro,180" coppie="B,1,C" quote="A,B,L" titolo="Couple dans le sens antihoraire appliqué à la pointe de la poutre en console"}
:::

::::teorema{#clapeyron titolo="Théorème de Clapeyron"}
Considérer une structure initialement déchargée, linéairement élastique avec des encastrements et aucune déformation imposée. Soit $Q_i$ indique les forces finales et les couples et $d_i$ leurs déplacements conjugués et rotations. Une force est conjuguée au déplacement dans sa propre direction. Un couple est conjugué à la rotation mesurée avec la même convention de signe. L’énergie totale de la déformation est

$$
U=\frac12\sum_i Q_i d_i.
$$

Pour une charge répartie, ajouter la contribution continue $\dfrac12\int q(x)v(x)\,dx$, où $q$ et $v$ sont mesurés dans la même direction.

:::dimostrazione
Augmenter les charges de zéro à leurs valeurs finales en les multipliant par un paramètre $\lambda$ qui va de $0$ à $1$. Par linéarité, les déplacements sont alors $\lambda d_i$. Le travail progressif est donc $\lambda\sum_i Q_i d_i\,d\lambda$. L’intégration par rapport à $\lambda$ donne le facteur $\dfrac12$. Le travail des réactions des appuis immobiles est nul car les déplacements correspondants sont nuls. Dans des conditions quasi statiques, le travail est égal à l’énergie de déformation.
:::
::::


:::osservazione{titolo="Appuis fixes et contributions au travail extérieur"}
La formule de Clapeyron, ne comprend que les forces par leurs déplacements conjugués. Par exemple, un couple appliqué à une fin restreinte à la rotation peut changer la réaction locale. La rotation est nulle, donc le couple ne travaille pas. Si un appui subit un mouvement prescrit, la réaction qui le maintient en position a un déplacement conjugué et doit être incluse dans l’équilibre de travail. La charge appliquée et le travail de la réaction d’appui font ensuite des contributions distinctes.

Comme la structure commence à être déchargée, le travail peut être mesuré à partir de l’origine de la courbe charge-déplacement. Les contraintes initiales ou un changement de température imposé peuvent introduire un décalage initial dans la relation entre les charges mécaniques finales et la déformation totale. L’état initial et la partie de la déformation qui contribue à l’énergie de la déformation doivent ensuite être précisés.
:::

## Théorèmes de réciprocité de Betti et de Maxwell

::::teorema{#betti-maxwell titolo="Travail réciproque et réciprocité"}
Appliquer deux systèmes de charge, identifiés par $(1)$ et $(2)$, séparément à la même structure linéaire avec les mêmes appuis. Soit $Q_i^{(1)}$ soit la force ou le couple du premier système à la coordonnée $i$, et $d_i^{(2)}$ le déplacement produit par le second système. Par **Théorème de Betti**,

$$
\sum_i Q_i^{(1)}d_i^{(2)}
=\sum_i Q_i^{(2)}d_i^{(1)}.
$$

L’application des charges unitaires séparément à deux coordonnées donne **Maxwell, théorème de réciprocité**. Le déplacement de la première coordonnée en raison d’une charge unitaire à la seconde équivaut au déplacement de la seconde coordonnée en raison d’une charge unitaire à la première. L’égalité est signée et nécessite une charge conjuguée et un déplacement à chaque coordonnée.

:::dimostrazione
Lorsque les deux systèmes sont superposés, l’énergie totale contient un terme croisé. La contribution de flexion à ce terme dans chaque élément est $\int\dfrac{M^{(1)}M^{(2)}}{EI}\,dx$. Par le travail virtuel, le premier système agissant à travers les déplacements du second donne cette expression avec toute contribution axiale. L’interchangement des systèmes laisse le produit des deux moments fléchissants inchangé. Il en va de même pour le produit des efforts normaux. Les deux travaux réciproques sont donc égaux.
:::
::::

:::esempio{titolo="Points de charge et de déplacement sur une liaison"}
Une barre est retenue axialement à $A$, et les sections $B$ et $C$ sont respectivement à des distances $a$ et $b$ de cet appui avec $a<b$. Si une force $F$ agit à $C$, le segment $AB$ porte l’effort normal $F$ et s’allonge par $\dfrac{Fa}{EA}$. C’est le déplacement de $B$. Si la même force agit à $B$, le segment $BC$ porte un effort normal nul et se déplace en translation par $B$. Le déplacement de $C$ est donc aussi $\dfrac{Fa}{EA}$. La longueur qui se déforme dans les deux calculs de travaux réciproques vaut $a$.

::struttura{nodi="A,0,0;B,1,0;C,3,0" aste="A-B;B-C" vincoli="A,incastro,180" quote="A,B,a;A,C,b,1.35" titolo="Deux sections où la charge et le déplacement sont comparés"}
:::

## Dérivées de l’énergie et charges auxiliaires

::::teorema{#castigliano titolo="Théorème de Castigliano"}
Pour une structure stable et linéairement élastique avec des encastrements et aucune déformation initiale, exprimer l’énergie de la déformation $U$ en termes de charges indépendantes. Sa dérivée par rapport à une force ou un couple $Q_i$ donne le déplacement conjugué ou la rotation.

$$
d_i=\frac{\partial U}{\partial Q_i}.
$$

Pour la flexion, la différenciation de l’énergie sous le signe intégral donne

$$
d_i=\sum_e\int_0^{L_e}
\frac{M_e}{E_e I_e}\,\frac{\partial M_e}{\partial Q_i}\,dx.
$$

Pour une force vers le bas, la dérivée donne un déplacement positif mesuré vers le bas. Pour un couple dans le sens antihoraire, il donne une rotation positive mesurée dans le sens antihoraire. La direction positive est donc établie avant le calcul des diagrammes du moment.

:::dimostrazione
Par Théorème de Clapeyron, $U=\dfrac12\sum_j Q_jd_j$. Puisque les déplacements dépendent linéairement des charges, écrivez $d_j=\sum_k f_{jk}Q_k$, où $f_{jk}$ est le coefficient de flexibilité. La différenciation du produit donne un terme égal à $\dfrac12 d_i$. Le deuxième terme est $\dfrac12\sum_j Q_j f_{ji}$. Par réciprocité, $f_{ji}=f_{ij}$, donc le second terme est égal à $\dfrac12 d_i$. Leur somme donne $d_i$.
:::
::::

:::esempio{#carico-ausiliario titolo="Flèche en un point sans charge ponctuelle appliquée"}
Une poutre en console porte une charge uniforme vers le bas $q$. Pour trouver la flèche de l’extrémité, ajoutez une force auxiliaire vers le bas $F$ à l’extrémité. Mesure de $x$ à partir de l’extrémité encastrée, le moment fléchissant est

$$
M(x)=-\frac{q(L-x)^2}{2}-F(L-x).
$$

La dérivée de $M$ par rapport à $F$ est $-(L-x)$. Différencier l’énergie d’abord, puis définir $F=0$ parce que la structure réelle ne porte que la charge uniforme. Il s’ensuit que

$$
v_B=\int_0^L\frac{q(L-x)^3}{2EI}\,dx
=\frac{qL^4}{8EI}.
$$

Le résultat est positif dans la direction de la force auxiliaire. Substituer $F=0$ avant de différencier éliminerait la dépendance de l’énergie à la charge conjuguée à la flèche souhaitée.

::struttura{nodi="A,0,0;B,4,0" aste="A-B" vincoli="A,incastro,180" carichi="A,B,0.5,0.5,q" forze="B,0,-1.1,F" quote="A,B,L" titolo="Charge uniforme réelle et force auxiliaire à l’extrémité"}
:::

## Théorème de Menabrea et inconnues hyperstatiques

::::teorema{#menabrea titolo="Condition énergétique de Menabrea"}
Relâchez les liaisons redondants dans une structure élastique linéaire pour obtenir une structure primaire stable et isostatique. Introduire la réaction inconnue correspondante $X_i$ à chaque coordonnée libérée. Si les liaisons libérés ont prescrit des déplacements nuls, les réactions réelles satisfont

$$
\frac{\partial U}{\partial X_i}=0.
$$

C’est la condition de compatibilité dans le sens de la réaction. Si un déplacement $\bar d_i$ est prescrit dans cette direction, la dérivée doit au contraire égaler $\bar d_i$ au signe de la coordonnée libérée.

:::dimostrazione
Sur la structure primaire, les réactions inconnues sont des charges appliquées indépendantes. Par théorème Castigliano, $\dfrac{\partial U}{\partial X_i}$ est le déplacement à la coordonnée où $X_i$ agit. Le déplacement réel doit être égal à la valeur prescrite par l’appui. Pour les appuis sans tassement, le point stationnaire est un minimum si des combinaisons distinctes de réactions produisent des champs de déformation indépendants. Dans ce cas, la partie quadratique de l’énergie est positive pour chaque combinaison de ces réactions non nulle.
:::
::::

:::esempio{titolo="Appui d’une console étayée"}
Une poutre en console de la portée $L$ est portée à $B$ et porte une charge vers le bas $q$ sur toute sa portée. Enlever l’accessoire et appliquer une réaction vers le haut $X$ à $B$. Le moment fléchissant est $M=X(L-x)-\dfrac{q(L-x)^2}{2}$. Le déplacement conjugué à $X$ est le déplacement vers le haut à $B$, qui doit être zéro. Par conséquent

$$
0=\frac{1}{EI}\left(X\frac{L^3}{3}-q\frac{L^4}{8}\right),
\qquad
X=\frac{3qL}{8}.
$$

Les deux termes représentent deux déplacements. La première est due à la réaction inconnue. Le second est la flèche de la poutre en console non mis en place sous la charge répartie, avec le signe opposé. Leur somme doit disparaître, montrant que la méthode de force et la différenciation de l’énergie de déformation expriment la même condition de compatibilité.

::struttura{nodi="A,0,0;B,4,0" aste="A-B" vincoli="A,incastro,180;B,carrello" carichi="A,B,0.52,0.52,q" quote="A,B,L" titolo="Console réelle avec appui à son extrémité"}

::struttura{nodi="A,0,0;B,4,0" aste="A-B" vincoli="A,incastro,180" carichi="A,B,0.52,0.52,q" reazioni="B,0,0.95,X" quote="A,B,L" titolo="Structure primaire avec la réaction introduite comme un inconnu"}
:::

## Rigidité aux extrémités d’une poutre

::::teorema{#rigidezza-rotazionale titolo="Moments d’extrémité dus aux rotations"}
Soit $AB$ une poutre prismatique avec rigidité $EI$ et longueur $L$. Sans charges réparties ou concentrées entre les extrémités, prescrire des déplacements verticaux nuls et des rotations des extrémités dans le sens antihoraire $\varphi_A$ et $\varphi_B$. Les couples externes $m_A$ et $m_B$ appliqués aux extrémités de l’élément isolé sont tous deux positifs dans le sens antihoraire. Ils satisfont

$$
\begin{aligned}
m_A&=\frac{EI}{L}(4\varphi_A+2\varphi_B),\\[6pt]
m_B&=\frac{EI}{L}(2\varphi_A+4\varphi_B).
\end{aligned}
$$

Le coefficient $\dfrac{4EI}{L}$ est la rigidité rotationnelle d’une extrémité, l’autre étant retenue. Le coefficient $\dfrac{2EI}{L}$ donne le moment transmis à l’extrémité de la rotation par unité.

:::dimostrazione
Sans charges entre les extrémités, l’équilibre produit une distribution linéaire de courbure, donc $w(x)$ est un polynôme cubique. Avec $r=\dfrac{x}{L}$ comme position sans dimension, la cubique satisfaisant aux déplacements et pentes d’extrémité prescrits est

$$
w(x)=L\big[\varphi_A(r-2r^2+r^3)+\varphi_B(-r^2+r^3)\big].
$$

Les moments de fin externe à gauche et à droite ont des conventions de signe opposées par rapport au moment fléchissant interne. En effet, l’intégration par parties de la variation de l’énergie de déformation donne le terme limite $[EIw^{\prime\prime}\,\delta w^\prime]_0^L$. Il s’ensuit que $m_A=-EIw^{\prime\prime}(0)$ et $m_B=EIw^{\prime\prime}(L)$. La substitution du seconde dérivée du cubique donne les deux relations.
:::
::::

:::esempio{titolo="Rotation dans le sens antihoraire à une extrémité"}
Si $\varphi_A=\varphi$ est prescrit et $\varphi_B$ est retenu, les deux couples externes sont respectivement $\dfrac{4EI}{L}\varphi$ et $\dfrac{2EI}{L}\varphi$. Les deux couples ont le même signe. Une paire de forces verticales opposées est nécessaire pour équilibrer leur moment combiné. Les signes des couples externes doivent être distingués de ceux du diagramme de moment interne juste à l’intérieur des extrémités.

:::

## Translations et articulations

:::definizione{#rotazione-corda titolo="Rotation de la corde"}
Soient $w_A$ et $w_B$ indiquent les déplacements vers le haut de l’extrémité transversale. La **rotation de l’accord** est $\psi=\dfrac{w_B-w_A}{L}$. Pour les petits déplacements, c’est la pente de la droite qui rejoint les extrémités déplacées.

Pour isoler la flexion, soustraire la droite $w_A+\psi x$ de la déformée. Cette droite a une courbure nulle. La différence conserve donc la courbure de la poutre et a un déplacement nul aux deux extrémités. Ses rotations finales sont $\varphi_A-\psi$ et $\varphi_B-\psi$. La substitution dans la relation de rigidité donne

$$
\begin{aligned}
m_A&=\frac{EI}{L}(4\varphi_A+2\varphi_B-6\psi),\\[6pt]
m_B&=\frac{EI}{L}(2\varphi_A+4\varphi_B-6\psi).
\end{aligned}
$$

Si les deux rotations finales sont égales à $\psi$, la poutre subit un mouvement de solide indéformable infinitésimal et les couples induits par la déformation disparaissent.
:::

:::esempio{#rigidezza-traslazionale titolo="Translation transversale sans rotation des extrémités"}
Gardez les deux rotations zéro et prescrit un déplacement vers le haut $\Delta$ à $B$ tout en maintenant $A$ fixé. Les deux couples externes sont $-\dfrac{6EI\Delta}{L^2}$. En prenant des moments sur $A$, on obtient la force transversale externe à $B$.

$$
F_BL+m_A+m_B=0,
\qquad
F_B=\frac{12EI\Delta}{L^3}.
$$

La force se situe dans la direction du déplacement prescrit. Le rapport de la force au déplacement est la rigidité transversale avec des rotations freinées. Pour un portique, ce calcul est appliqué dans les coordonnées locales de chaque élément.

::struttura{nodi="A,0,0;B,4,0,-" aste="A-B" vincoli="A,incastro,180;B,incastro,0" quote="A,B,L" frecce="4,0,4,0.85,Δ" tratteggi="0,0 1,0.12 2,0.43 3,0.74 4,0.85" etichette="4.17,-0.13,B" titolo="Déplacement prescrit à B avec rotations limitées"}
:::

:::esempio{#rigidezza-cerniera titolo="Rigidité lorsque l’autre extrémité est articulée"}
Restreindre les translations et permettre à la fin $B$ de tourner à une articulation. Sans charges entre les extrémités, la condition $m_B=0$ donne

$$
2\varphi_A+4\varphi_B=0,
\qquad
\varphi_B=-\frac{\varphi_A}{2}.
$$

La substitution dans la première relation donne $m_A=\dfrac{3EI}{L}\varphi_A$. Le fait de permettre la rotation à $B$ réduit donc la rigidité de rotation observée à $A$. La valeur $\dfrac{3EI}{L}$ s’applique à une rotation prescrite avec des translations limitées et aucune charge entre les extrémités. Si l’élément est chargé entre ses extrémités, la charge contribue également aux moments de fin.

::struttura{nodi="A,0,0;B,4,0" aste="A-B" vincoli="A,cerniera;B,carrello" quote="A,B,L" coppie="A,1,m_A" titolo="Rotation prescrite à A et zéro moment externe à B"}
:::

## Équilibre des nœuds et méthode des déplacements

:::definizione{#metodo-spostamenti titolo="Déplacements inconnus et efforts d’extrémité des barres"}
Dans la **Méthode de déplacement**, les inconnus sont les rotations et les translations des nœuds libres. Les éléments qui se réunissent à une réunion commune rigide partagent le déplacement et la rotation de cette réunion. Exprimer les forces finales de chaque élément en termes de mouvements inconnus et imposer ensuite un équilibre conjoint.

Pour un élément chargé entre ses extrémités, calculez également les forces et les moments externes nécessaires pour garder les translations finales et les rotations zéro. Par superposition, ces actions à fin fixe s’ajoutent aux contributions des mouvements conjoints réels. Les actions exercées par les éléments sur le nœud sont opposées aux actions exercées par le nœud sur les éléments individuels. Ainsi, les couples finaux requis par tous les éléments réunis à la somme conjointe au couple s’appliquent de l’extérieur à ce nœud.
:::


:::esempio{titolo="Effet de la charge sur une travée"}
Une portée prismatique de la longueur $L$ porte une charge vers le bas $q$. Pour trouver les contributions de cette charge aux couples externes, retenez les quatre degrés de liberté de bout associés à la flexion. Dans ces conditions, la déformée est

$$
w(x)=-\frac{q}{24EI}x^2(L-x)^2.
$$

Le polynôme et son première dérivée disparaissent aux deux extrémités. Il satisfait également $EIw^{\prime\prime\prime\prime}=-q$, donc il obéit à l’équation de la poutre avec une force distribuée vers le bas. Les courbures finales donnent $m_A^{(0)}=\dfrac{qL^2}{12}$ et $m_B^{(0)}=-\dfrac{qL^2}{12}$. Ces moments entrent dans les équations d’équilibre articulaire avec les couples en raison des rotations réelles. Les charges appliquées entre les nœuds peuvent donc provoquer une rotation des nœuds même si aucun couple n’est appliqué directement au nœud.
:::

:::esempio{#rigidezza-nodi titolo="Nœud intérieur d’une poutre continue"}
Les extrémités lointaines $A$ et $C$ d’une poutre continue à deux travées sont fixées. L’appui intermédiaire $B$ limite le déplacement vertical, et les extrémités adjacentes des deux travées tournent ensemble. Sans charge entre les nœuds et un couple $C_B$ appliqué à $B$, les moments de fin externes requis par les deux éléments se résument à $C_B$.

$$
\left(\frac{4EI_{AB}}{L_{AB}}
+\frac{4EI_{BC}}{L_{BC}}\right)\varphi_B=C_B.
$$

L’élément ayant une plus grande rigidité rotationnelle prend la plus grande part du couple parce que les deux éléments subissent la même rotation. Comparer les rapports $\dfrac{EI_e}{L_e}$ puisque la rigidité et la longueur de la flexion affectent la réponse.

::struttura{nodi="A,0,0;B,3,0;C,6,0" aste="A-B;B-C" vincoli="A,incastro,180;B,carrello;C,incastro,0" quote="A,B,L_1;B,C,L_2" coppie="B,1,C_B" titolo="Poutre continue à une rotation inconnue"}
:::

:::esempio{titolo="Déplacement latéral d’un portique à traverse rigide"}
Considérer un portique avec deux colonnes identiques de hauteur $H$, fixées à la base. La traverse est rigide dans son plan, et les colonnes sont supposées axialement inextensibles. Les déplacements verticaux en haut sont donc nuls. Comme la poutre de croisement est rigide, les deux nœuds supérieures se traduisent horizontalement par la même quantité de $\Delta$ et ont une rotation nulle. Chaque colonne a donc une rigidité transversale $\dfrac{12EI}{H^3}$.

Sous une force horizontale totale $Q$, les deux forces transversales au sommet doivent être égales à $Q$. Il s’ensuit que $\Delta=\dfrac{QH^3}{24EI}$. Si les rigidités de la colonne diffèrent, évaluer séparément leurs coefficients de rigidité, puis les ajouter. Si la traverse a une rigidité flexurale finie, inclure les rotations du nœud supérieure parmi les inconnus et imposer l’équilibre du moment aux deux nœuds.

::struttura{nodi="A,0,0;B,0,3;C,4,3;D,4,0" aste="A-B;B-C;C-D" vincoli="A,incastro;D,incastro" forze="C,0.9,0,Q" quote="A,B,H,-0.85" titolo="Portique avec deux colonnes identiques et une charge horizontale en haut"}
:::


## Vérification des équations du système

:::osservazione{titolo="Rigidité du système et travail par déplacement prescrit"}
Les équations de jointage assemblées peuvent être écrites sous la forme $K\mathbf d=\mathbf f$. Le vecteur $\mathbf d$ contient les coordonnées de déplacement libre, et $\mathbf f$ contient les forces et couples équivalents à ces coordonnées après que toutes les contributions connues aient été déplacées du côté droit. La matrice $K$ est assemblée à chaque nœud en ajoutant les contributions des éléments connectés. Pour une coordonnée de translation, l’entrée diagonale est la force nécessaire pour imposer la translation unitaire avec toutes les autres coordonnées bloquées. Pour une coordination rotationnelle, c’est le couple nécessaire pour une rotation de l’unité.

La valeur d’une coordonnée prescrite contribue aux équations des autres coordonnées par l’intermédiaire des coefficients de rigidité. Cette contribution est déplacée du côté droit des équations de coordination libre. Une fois les déplacements trouvés, l’équation à la coordonnée prescrite donne la force ou le couple nécessaire pour maintenir ce déplacement. Pour un appui de tassement, cette procédure donne les réactions induites par la tassement même en l’absence d’autres charges.
:::

:::osservazione{titolo="Contrôle de la compatibilité et de l’équilibre"}
Sur un nœud rigide, les formes déformées de tous les éléments connectés doivent donner la même rotation du nœud. Vérifier la compatibilité en inspectant les déplacements effectivement assignés à chaque extrémité de l’élément. Ensuite, vérifiez l’équilibre en ajoutant la charge articulaire externe à toutes les actions de éléments sur le nœud. Les réactions peuvent également être vérifiées par rapport à l’équilibre global car les forces d’interaction et les couples entre les éléments s’annulent par paire.

Les unités distinguent les coefficients de rigidité qui multiplient les translations de ceux qui multiplient les rotations. Par exemple, $\dfrac{12EI}{L^3}$ a des unités de $\mathrm{kN/m}$ et donne une force lorsqu’il est multiplié par un déplacement en mètres. Le coefficient $\dfrac{4EI}{L}$ a des unités de $\mathrm{kN\,m}$ par radian et donne un couple lorsqu’il est multiplié par une rotation. Si les déplacements prescrits sont en millimètres et que les rigidités sont basées sur des mètres, convertissez les déplacements avant des multiplier. Cela évite d’attribuer à un élément une force mille fois plus importante que la force correspondant à son déplacement réel.
:::
