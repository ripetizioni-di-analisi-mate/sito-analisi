---
titolo: "Stabilité élastique et charges critiques"
sommario: "Établir la charge critique d’Euler à partir de l’équilibre d’une barre déformée. Comparer les effets des liaisons aux extrémités, des plans de flexion et des imperfections géométriques."
---

## De la compression axiale à l’équilibre en configuration fléchie

:::definizione{#instabilita titolo="Flambement sous compression axiale"}
Considérons une barre initialement rectiligne d’axe $x$ soumise à une force de compression centrée d’intensité $P$. On compte positivement le déplacement transversal $v(x)$ vers le bas. La rigidité en flexion $EI$ est le produit du module d’élasticité $E$ par le moment quadratique $I$ par rapport à l’axe de flexion. Dans le modèle d’Euler-Bernoulli, les sections droites restent planes et normales à la déformée de l’axe. L’analyse suppose de petits déplacements, un matériau linéairement élastique et une charge dont la direction reste fixe.

Lorsque la partie est droite, la droite d’action de la charge coïncide avec son axe. Si une perturbation déplace latéralement une section, la force acquiert un bras momentané autour du centre de cette section. Cela produit un moment de second ordre parce que son expression dépend de la déformation elle-même. Le moment élastique de flexion résiste à la courbure. La **charge critique** est le plus petit $P$ positif pour lequel l’équilibre linéarisé admet un déplacement transversal non nul sans charge transversale prescrite.
:::

:::esempio{titolo="Bras de levier dans la configuration déformée"}
Pour un élément simplement supporté, les deux extrémités restent sur l’axe d’origine. Si le centre dévie par $v(\dfrac L2)$, la distance entre son centre de section et la droite de charge est la norme de ce déplacement. Pour le même déplacement, le moment augmente à mesure que $P$ augmente. Un effort normal peut donc rendre la configuration droite instable alors que les contraintes sont encore dans la plage élastique.

::struttura{nodi="A,0,0;B,6,0" aste="A-B" vincoli="A,cerniera;B,carrello" forze="B,-1.25,0,P" tratteggi="0,0 1,-0.4 2,-0.68 3,-0.79 4,-0.68 5,-0.4 6,0" frecce="3,0,3,-0.79,v" quote="A,B,L,1.22" titolo="La charge reste sur l’axe initial tandis que la section médiane se déplace latéralement"}
:::

:::osservazione{titolo="Équilibre et stabilité"}
Dans un modèle conservateur, l’équilibre est localement stable au sens de l’énergie si la configuration est un strict minimum local de l’énergie potentielle totale. Une petite perturbation nécessite alors de l’énergie. Avec l’augmentation de $P$, la contribution de la charge axiale réduit l’augmentation d’énergie associée à la flexion. À la première valeur critique, la deuxième variation disparaît pour une forme de flambement. La découverte de cette forme permet de déceler l’apparition de l’instabilité. L’analyse linéaire localise le point de bifurcation, mais laisse l’amplitude du mode indéterminé.
:::

:::esempio{titolo="Flèche latérale d’une barre comprimée"}
Les éléments de compression mince montrés ont des contraintes d’extrémité différentes. Leurs formes courbes dépendent des translations et des rotations autorisées aux extrémités. Le modèle Euler, prédit la charge de bifurcation d’un élément idéal. Trouver que la charge nécessite ses conditions d’extrémité, sa longueur non soutenue et sa rigidité flexurale.

<figure class="grafico foto-tecnica"><img src="/immagini/scienza-delle-costruzioni/instabilita-provino.webp" alt="Modèle d’enseignement avec des éléments de compression minces et différentes contraintes d’extrémité" width="1280" height="960" loading="lazy" decoding="async"><figcaption>Déplacement latéral d’un élément comprimé. Photographie redimensionnée de <a href="https://commons.wikimedia.org/wiki/File:Buckledmodel.JPG">Grahams Child</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>.</figcaption></figure>
:::

## Poteaux articulés aux deux extrémités et formule d’Euler

::::teorema{#eulero titolo="Formule d’Euler"}
Pour un élément de longueur $L$ et de rigidité constante $EI$, articulé aux deux extrémités sous une force de compression concentrique de direction fixe, la première charge critique est
$$
P_{\mathrm{cr}}=\frac{\pi^2 EI}{L^2}.
$$
La forme correspondante est $v(x)=C\sin\!\left(\dfrac{\pi x}{L}\right)$, où $C$ est son coefficient d’amplitude. Le mode a des nœuds aux deux extrémités et sa plus grande flèche se produit à l’échelle moyenne. Pour la même rigidité, le doublement de la longueur réduit la charge critique à un quart de sa valeur d’origine.

:::dimostrazione
Isoler la partie à gauche de la section à la position $x$. La réaction longitudinale à $A$ a une norme $P$, et son bras à moment signé sur la section déplacée est $v(x)$. En prenant le moment comme positif lorsque les fibres inférieures sont en traction, l’équilibre donne $M=Pv$. Avec $v$ positif vers le bas, la relation moment-courbure est $EI v''=-M$. Il s’ensuit que
$$
EI v''+Pv=0.
$$
Poser $k=\sqrt{\dfrac{P}{EI}}$ donne des solutions de la forme $v(x)=C_1\cos(kx)+C_2\sin(kx)$. La condition $v(0)=0$ implique $C_1=0$. La condition $v(L)=0$ implique $C_2\sin(kL)=0$. Une flèche non nulle nécessite $\sin(kL)=0$, donc $kL=n\pi$ pour un entier positif $n$. La valeur la plus petite correspond à $n=1$. La formule est la suivante : $P=EI k^2$.
:::
::::

:::osservazione{#modi-superiori titolo="Modes supérieurs et nœuds"}
La charge associée au mode $n$ est $P_n=n^2P_{\mathrm{cr}}$. Il a des demi-ondes $n$ et des zéros intérieurs $n-1$ à $\dfrac{jL}{n}$ pour $j=1,\ldots,n-1$. Ainsi, le second mode a un nœud à mi-scène et nécessite quatre fois la charge du premier mode. Lorsque la structure est libre de prendre n’importe quelle forme admissible, le flambage commence dans le premier mode. Une semelle idéale à travée médiane qui ne retient que le déplacement transversal exclut le premier mode. Pour un élément uniforme à deux travées égales, le second mode de l’élément non freiné satisfait à la contrainte supplémentaire.

::grafico{f="sin(pi*x);sin(2*pi*x)" legenda="\mathrm{mode}\ 1;\mathrm{mode}\ 2" xmin=0 xmax=1 ymin=-1.2 ymax=1.2 titolo="Premier et deuxième modes normalisés en fonction de la position relative"}
:::

## Liaisons aux extrémités et longueur de flambement

:::teorema{#lunghezza-efficace titolo="Longueur de flambement pour des liaisons idéales aux extrémités"}
Pour les arrangements standard d’appui d’un élément uniforme, la première charge critique peut être écrite en termes de **longueur effective** $L_{\mathrm{eff}}=KL$. Le nombre $K$ est le facteur de longueur effective pour le plan de flexion considéré. La relation est
$$
P_{\mathrm{cr}}=\frac{\pi^2 EI}{L_{\mathrm{eff}}^2}.
$$

- Pinné-supporté, $K=1$.
- Sans fixe, $K=2$.
- Poignée fixe, $K\simeq0.699$.
- Fixé en flexion, $K=\dfrac12$.

Pour la flexion, une articulation impose un déplacement transversal zéro et permet une rotation libre. Une extrémité encastrée retient les deux. Dans le modèle de compression, l’extrémité chargée peut glisser le long de l’axe d’origine sans changer son état d’extrémité flexural. Un guide qui limite le déplacement transversal et la rotation est donc équivalent à une extrémité encastrée pour l’analyse du flambement.
:::

:::esempio{titolo="Poteau en console et longueur de flambement"}
Pour une poutre en console, imposer $v(0)=v'(0)=0$. Le moment fléchissant disparaît à la pointe. L’état de cisaillement effectif à l’extrémité libre est $EI v'''(L)+Pv'(L)=0$. Pour un effort normal conservatrice, ces conditions admettent une forme proportionnelle à $1-\cos(kx)$, avec $k=\sqrt{\dfrac{P}{EI}}$. En effet, l’équation différentielle générale est $EI v^{(4)}+Pv''=0$. L’état de cisaillement élimine le terme linéaire de la solution générale, et les deux conditions à l’origine déterminent la forme restante. La condition $v''(L)=0$ donne $\cos(kL)=0$. La première valeur est $kL=\dfrac{\pi}{2}$, donc $P_{\mathrm{cr}}=\dfrac{\pi^2 EI}{4L^2}$ et $L_{\mathrm{eff}}=2L$.

::struttura{nodi="A,0,0;B,5,0" aste="A-B" vincoli="A,incastro,180" forze="B,-1.05,0,P" quote="A,B,L,1.15" tratteggi="0,0 1,-0.04 2,-0.18 3,-0.38 4,-0.62 5,-0.9" titolo="Poteau en console comprimé, de pente nulle à la base et libre de se déplacer latéralement en tête"}
:::

:::esempio{titolo="Rotation bloquée aux deux extrémités"}
Utiliser $v(0)=v'(0)=v(L)=v'(L)=0$. La solution générale a des termes constants, linéaires, sinus et cosinus. La substitution des quatre conditions de la limite donne, pour $u=kL>0$,
$$
2(1-\cos u)-u\sin u=0.
$$
La première valeur positive est $u=2\pi$. Les facteurs d’équation en deux termes sont respectivement proportionnels à $\sin(\dfrac{u}{2})$ et $2\sin(\dfrac{u}{2})-u\cos(\dfrac{u}{2})$. La première disparaît à $2\pi$. Lorsque le cosinus est non nul, la seconde nécessite $\tan(\dfrac{u}{2})=\dfrac{u}{2}$. La première racine positive de cette dernière relation a $\dfrac{u}{2}>\pi$. Le résultat est donc $P_{\mathrm{cr}}=\dfrac{4\pi^2EI}{L^2}$ avec la forme de mode $1-\cos\!\left(\dfrac{2\pi x}{L}\right)$.

::struttura{nodi="A,0,0;B,6,0" aste="A-B" vincoli="A,incastro,180;B,doppio-pendolo,270" forze="B,-1.25,0,P" quote="A,B,L,1.2" tratteggi="0,0 1,-0.15 2,-0.45 3,-0.6 4,-0.45 5,-0.15 6,0" titolo="Le guide en B bloque le déplacement transversal et la rotation tout en autorisant le déplacement axial"}
:::

:::osservazione{titolo="Une extrémité encastrée et une extrémité articulée"}
Pour les conditions de fin de gamme mixtes, imposer $v(0)=v'(0)=v(L)=v''(L)=0$. À $L$, un moment zéro est requis en plus du déplacement zéro. L’application des conditions à la solution générale donne $\sin(kL)-kL\cos(kL)=0$. La première racine positive est $kL\simeq4.4934$, donc $K=\dfrac{\pi}{4.4934}\simeq0.699$. Ce résultat suppose une articulation idéale et une extrémité encastrée idéale. Si un appui a une rigidité rotationnelle finie ou une section finale peut traduire, les conditions cinématiques changent et le facteur dépend de la structure complète.

::struttura{nodi="A,0,0;B,6,0" aste="A-B" vincoli="A,incastro,180;B,carrello" forze="B,-1.25,0,P" quote="A,B,L" titolo="Barre encastrée en A et articulée en B, où le déplacement transversal est bloqué"}
:::

## Équation générale et efforts d’extrémité

:::osservazione{titolo="Équation différentielle d’équilibre"}
Pour un élément avec une rigidité variable flexurale, laissez $w$ être un petit déplacement virtuel. Ses variations aux appuis satisfont aux mêmes conditions cinématiques homogènes que le déplacement réel. La forme énergétique de l’équilibre donne
$$
\int_0^L EI(x)v''w''\,dx-P\int_0^L v'w'\,dx=0.
$$
Intégrer le premier mandat par parties deux fois et le deuxième mandat une fois. Le coefficient de $w$ dans l’intégrande est $(EI v'')''+Pv''$. Les termes de fin sont :
$$
\left[EI v'' w'-\big((EI v'')'+Pv'\big)w\right]_0^L.
$$
L’intégrale doit disparaître pour chaque variation $w$ qui est zéro près des extrémités. L’équation générale est donc $(EI v'')''+Pv''=0$. Les termes de fin distinguent les déplacements prescrits des conditions de force naturelle. Lorsque la rotation virtuelle est libre, le coefficient de $w'$ doit disparaître, donnant un moment zéro. Lorsque le déplacement transversal virtuel est libre, le coefficient de $w$ doit aussi disparaître. Ce coefficient contient la contribution de la compression.
:::

:::esempio{titolo="Application des conditions aux limites en flexion"}
À une articulation, le déplacement virtuel est nul et la rotation virtuelle est libre. Par conséquent, imposer $v=0$ et $EI v''=0$. À une extrémité encastrée, $w$ et $w'$, le terme de limite est zéro sans prescrire le moment ou le cisaillement effectif. Les conditions imposées sont $v=0$ et $v'=0$. À l’extrémité libre, les deux $w$ et $w'$ sont libres, ce qui donne deux conditions sur les forces finales. Pour la poutre en console comprimé, imposer $v'''(L)=0$ au lieu de l’état de cisaillement effectif serait omettre la composante de force associée à la pente. Cette composante est du même ordre que les autres forces incrémentales.
:::

:::osservazione{titolo="Raccordement de tronçons de rigidités différentes"}
À un changement brusque de rigidité sans articulation ni charge ponctuelle, le déplacement et la rotation sont continus. Lorsque l’intégrale d’équilibre est divisée en deux segments, les termes de limite doivent être annulés à l’interface. Les variations $w,w'$ sont communes aux deux segments et arbitraires, de sorte que les valeurs de $EI v''$ et $(EI v'')'+Pv'$ doivent être d’accord des deux côtés. La courbure, cependant, peut sauter. Par exemple, si le deuxième segment a deux fois la rigidité, le même moment fléchissant nécessite la moitié de la courbure du côté plus raide de l’interface. Une forme sinusoïdale avec courbure continue est cinématiquement admissible pour le quotient Rayleigh, bien qu’il ne satisfasse généralement pas aux conditions de force exactes à l’interface.
:::


:::osservazione{titolo="Rôle de la direction de la charge"}
La contribution de la charge à l’énergie découle du travail effectué par une force dont la direction reste fixe. Sur une poutre en console, par exemple, l’extrémité peut tourner et se déplacer latéralement pendant que la force reste parallèle à sa direction initiale. La rotation de la section d’extrémité ne change pas la direction de la charge appliquée. Un dispositif qui maintient la poussée tangente à l’extrémité déformée définit un problème différent. Sa direction de force dépend de la déformée, de sorte que les conditions d’extrémité pour une charge poutre en console conservatrice ne s’appliquent plus directement. La distinction entre les deux modèles nécessite l’examen de l’application de charge ainsi que du symbole d’encastrement. Le facteur $K=2$ s’applique à une poutre en console idéal sous une charge concentrique de direction fixe.
:::

## Deux plans de flambement

:::osservazione{#asse-debole titolo="Comparaison des plans principaux"}
Soit $x$ soit l’axe longitudinal et $y,z$ les axes principaux de la section transversale. Le déplacement le long de $y$ produit une flexion autour de $z$. La rigidité flexurale pertinente dans ce plan est $EI_z$. Inversement, le déplacement le long de $z$ produit une flexion autour de $y$ et implique $EI_y$. Si les conditions d’appui permettent une analyse séparée des deux plans, comparez
$$
P_{\mathrm{cr},y}=\frac{\pi^2 E I_y}{(K_yL)^2},
\qquad
P_{\mathrm{cr},z}=\frac{\pi^2 E I_z}{(K_zL)^2}.
$$
Les sous-scripts identifient l’axe autour duquel la section se courbe. La valeur la plus basse est la première charge critique des deux plans. Pour des liaisons identiques, le moment quadratique plus petit est le régime. Pour les différentes limites, les quantités à comparer sont $\dfrac{I_y}{K_y^2}$ et $\dfrac{I_z}{K_z^2}$. Un contreventement peut donc modifier le plan de flambement déterminant.
:::

:::esempio{titolo="Section rectangulaire et liaison d’extrémité plus rigide"}
Pour une section rectangulaire de profondeur $h$ le long de $y$ et de largeur $b$ le long de $z$, les moments quadratiques sont $I_y=\dfrac{hb^3}{12}$ et $I_z=\dfrac{bh^3}{12}$. Si $h=2b$, alors $I_z=4I_y$. Pour les extrémités articulées dans les deux plans, la flexion autour de $y$ gouverne. Avec $K_y=\dfrac12$ et $K_z=1$, les deux charges critiques coïncident. Si $I_z$ est inférieur à $4I_y$, même de très peu, la flexion autour de $z$ devient critique.

::struttura{poligoni="0,0 2,0 2,4 0,4" punti="1,2,G,baricentro" frecce="1,2,1,4.9,y;1,2,3.2,2,z" quote="0 0,2 0,b;0 0,0 4,h,-0.7" riferimento=0 titolo="Axes principaux d’un rectangle deux fois plus haut que large"}
:::

## Élancement et domaine élastique

:::definizione{#snellezza titolo="Élancement géométrique"}
Soit $A$ soit l’aire transversale. Le **rayon de giration** autour de l’axe considéré est $i=\sqrt{\dfrac{I}{A}}$. Le rapport $\lambda=\dfrac{L_{\mathrm{eff}}}{i}$ est appelé **Rapport de sensibilité**. Puisque le numérateur et le dénominateur sont des longueurs, $\lambda$ est sans dimension. La division de la charge critique par l’aire donne la contrainte de compression moyenne correspondante. Substituer $I=Ai^2$ donne
$$
\sigma_{\mathrm{cr}}=\frac{P_{\mathrm{cr}}}{A}
=\frac{\pi^2 E}{\lambda^2}.
$$
Pour le même matériau, un plus grand rapport de sensibilité donne une contrainte critique élastique plus faible. Pour une surface donnée, distribuer plus de matériel loin de l’axe augmente $I$, augmente le rayon de giration, et réduit le rapport de sensibilité.
:::

:::esempio{titolo="Vérification du domaine de validité"}
Pour $E=200\,000\,\mathrm{MPa}$ et $\lambda=100$, la contrainte Euler est de $20\pi^2\,\mathrm{MPa}$, environ $197\,\mathrm{MPa}$. Avec $\lambda=50$ au lieu de cela, le calcul donne $80\pi^2\,\mathrm{MPa}$, environ $790\,\mathrm{MPa}$. Si la limite élastique spécifiée est $250\,\mathrm{MPa}$, la première valeur se situe dans la plage élastique supposée. La seconde l’excède. Dans le second cas, le modèle élastique cesse donc d’être appliqué avant que la charge critique prévue ne soit atteinte. L’intersection avec un seuil de contrainte suit en réglant $\sigma_{\mathrm{cr}}=\sigma_{\mathrm e}$ et en résolvant pour $\lambda$.

::grafico{f="200000*pi^2/x^2;250" legenda="\sigma_{\mathrm{cr}};\sigma_{\mathrm e}=250\,\mathrm{MPa}" xmin=45 xmax=180 ymin=0 ymax=1050 titolo="Contrainte d’Euler en MPa et limite d’élasticité de 250 MPa"}
:::

## Interprétation d’une analyse de stabilité

:::esempio{titolo="Rigidité nécessaire dans le modèle"}
Considérer une colonne de longueur $5\,\mathrm m$ à articulations. Déterminer la rigidité flexurale qui donnerait une charge critique de $60\pi^2\,\mathrm{kN}$ dans ce modèle. Résoudre la formule d’Euler pour $EI$. La charge multipliée par le carré de la longueur est $1500\pi^2\,\mathrm{kN\,m^2}$. La division par $\pi^2$ donne $EI=1500\,\mathrm{kN\,m^2}$. Les unités sont celles de la rigidité flexurale parce qu’une force est multipliée par une longueur carrée. Pour les différentes contraintes finales, répéter le calcul avec la nouvelle longueur effective.
:::

:::osservazione{titolo="Sensibilité aux liaisons d’extrémité et aux dimensions"}
La longueur effective carrée a un effet direct sur la sensibilité de la charge. Si $K$ augmente de dix pour cent alors que $L$ et $EI$ restent fixes, le rapport entre la nouvelle et la charge critique initiale est de $\dfrac{1}{(1.1)^2}$, environ $0.826$. La charge diminue donc d’environ 17 pour cent. Le changement fractionnaire diffère de celui de $K$ parce que le coefficient est carrément dans le dénominateur. Si seulement $E$ augmente de dix pour cent, la charge augmente du même pourcentage.

Pour une section rectangulaire, le moment quadratique augmente avec le cube de la dimension perpendiculaire à l’axe de flexion. Avec l’autre dimension fixée, doubler la dimension perpendiculaire augmente la rigidité flexurale dans ce plan d’un facteur de huit. L’aire double également. La charge critique augmente donc d’un facteur de huit, tandis que la contrainte moyenne correspondante augmente d’un facteur de quatre. La distinction entre la charge et la contrainte évite d’appliquer le même facteur d’échelle aux deux.
:::

:::attenzione{titolo="Première charge critique et vérification de la section"}
La charge Euler s’applique à l’ensemble de l’élément et au mode de flambage spécifié. Une paroi mince peut avoir son propre mode de flambage local dans lequel la déformation est concentrée dans cette partie de la section transversale. Un modèle différent est également requis si la section ne peut pas rester élastique à la contrainte calculée. Par exemple, si la limite élastique est $250\,\mathrm{MPa}$ et que le calcul donne $790\,\mathrm{MPa}$, la configuration droite dépasse la plage de matériaux supposée avant d’atteindre cette contrainte. Le résultat Euler, toujours résout le problème élastique idéal ; les autres contrôles répondent à différentes hypothèses.
:::

## Énergie et estimation de Rayleigh

::::teorema{#rayleigh titolo="Quotient de Rayleigh"}
Pour une constante de compression conservatrice le long de la partie, laissez $\varphi$ être une fonction d’essai satisfaisant aux conditions de limite cinématique homogènes. Si $\varphi'$ n’est pas identiquement zéro et si la rigidité satisfait $EI(x)>0$. Le quotient
$$
P_{\mathrm R}=
\frac{\displaystyle\int_0^L EI(x)[\varphi''(x)]^2\,dx}
{\displaystyle\int_0^L [\varphi'(x)]^2\,dx}
$$
est une borne supérieure sur la première charge critique. L’égalité tient si $\varphi$ est une première forme de mode de flambement. La fonction d’essai doit satisfaire aux contraintes de déplacement et de rotation ; les conditions naturelles de force finale découlent de l’équilibre.

:::dimostrazione
Pour une déformée $v=\alpha\varphi$ d’amplitude $\alpha$, l’énergie de déformation de flexion est $\dfrac{\alpha^2}{2}\int_0^L EI(x)(\varphi'')^2\,dx$. La contribution de la force appliquée est de $-\dfrac{\alpha^2 P}{2}\int_0^L(\varphi')^2\,dx$ parce que, dans le second ordre, la perte de la longueur projetée est de $\dfrac12\int_0^L(v')^2\,dx$. Pour une amplitude non nulle, la somme disparaît lorsque $P$ est égal au quotient. Minimiser ce rapport sur toutes les formes admissibles donne la première charge critique. L’évaluer pour une forme d’essai donne donc une valeur supérieure ou égale au minimum.
:::
::::

:::esempio{titolo="Rigidités différentes sur les deux moitiés"}
Pour une colonne à rainure avec rigidité $EI_1$ dans la première moitié et $EI_2$ dans la seconde, la forme d’essai $\varphi=\sin\!\left(\dfrac{\pi x}{L}\right)$ satisfait aux liaisons de l’extrémité. Son seconde dérivée est proportionnel au sinus, dont le carré a des intégrales égales sur les deux moitiés. Le première dérivée est proportionnel au cosinus, dont le carré a une intégrale $\dfrac L2$ sur l’ensemble de l’élément. Il s’ensuit que
$$
P_{\mathrm R}=\frac{\pi^2}{L^2}\frac{EI_1+EI_2}{2}.
$$
La moyenne arithmétique est la suivante : Avec la discontinuité de rigidité loin de la portée médiane, les deux éléments intégraux de numérateur reçoivent généralement des poids différents.

::struttura{nodi="A,0,0;C,3,0;B,6,0" aste="A-C;C-B" vincoli="A,cerniera;B,carrello" forze="B,-1.2,0,P" etichette="1.4,0.35,EI_1;4.5,0.35,EI_2" quote="A,C,la moitié de la longueur L;C,B,la moitié de la longueur L" titolo="Barre de rigidité en flexion constante sur chaque moitié"}
:::

## Imperfections et amplification de la flèche

:::teorema{#amplificazione-imperfezioni titolo="Imperfection initiale suivant le premier mode"}
Pour une colonne à rainure de rigidité constante, supposons que la forme initiale sans contrainte soit $v_0(x)=e_0\sin\!\left(\dfrac{\pi x}{L}\right)$. Le coefficient $e_0$ est l’amplitude de l’imperfection géométrique. Pour une charge concentrique $P<P_{\mathrm{cr}}$, la flèche totale par rapport à la droite reliant les articulations a une amplitude
$$
v_{\max}=\frac{e_0}{1-\dfrac{P}{P_{\mathrm{cr}}}}.
$$
La flèche supplémentaire par rapport à la forme initiale est $v_{\max}-e_0$. Le moment élastique dépend du changement de courbure de $v_0$, alors que le bras de levier dépend du décalage total $v$. L’équation est donc $EI(v-v_0)''+Pv=0$. Substituer la forme sinusoïdale donne $(P_{\mathrm{cr}}-P)v_{\max}=P_{\mathrm{cr}}e_0$, qui donne la formule.
:::

:::esempio{titolo="Flèche totale et flèche supplémentaire"}
Si $e_0=2\,\mathrm{mm}$ et $P=\dfrac34P_{\mathrm{cr}}$, le dénominateur est $\dfrac14$. La flèche totale est $8\,\mathrm{mm}$ et l’augmentation au-dessus de sa valeur initiale est $6\,\mathrm{mm}$. L’amplification augmente rapidement avec la hausse de $P$. Près de la charge critique, le modèle linéaire peut prédire les déplacements en dehors de sa plage de petits déplacements. Les imperfections initiales et les charges excentriques peuvent produire un bras de levier dès que la charge commence, mais sa valeur et sa distribution dépendent des conditions spécifiées.

::grafico{f="1/(1-x)" xmin=0 xmax=0.9 ymin=0 ymax=11 titolo="Rapport entre la flèche totale et la flèche initiale en fonction de $\dfrac{P}{P_{\mathrm{cr}}}$"}
:::

:::osservazione{titolo="Excentricité constante de la droite d’action de la charge"}
Dans un exemple distinct, commencez par un élément droit et appliquez une force de compression dont la droite d’action a une excentricité constante $e$ par rapport à la ligne reliant les centres de gravité terminaux. Supposons que les deux appuis empêchent le déplacement transversal et que les couples finaux induits par l’excentricité soient transmis à l’élément. Prendre le signe de $e$ donc il ajoute à $v$ donne le moment $P(e+v)$. L’équation devient $EI v''+Pv=-Pe$. Utiliser la symétrie et imposer $v(0)=v(L)=0$ donne
$$
v(x)=e\left[\frac{\cos(k(x-\dfrac L2))}{\cos(\dfrac{kL}{2})}-1\right],
\qquad k=\sqrt{\frac{P}{EI}}.
$$
La flèche de la portée médiane est de $e\left[\dfrac{1}{\cos(\dfrac{kL}{2})}-1\right]$. La première charge Euler réapparaît comme la valeur à laquelle le dénominateur tend vers zéro. Ici $e$ est le décalage entre la force et l’axe au début de la charge. Pour un élément initialement imparfait, $e_0$ est plutôt l’amplitude de la forme déchargée. Ces deux conditions donnent des lois d’amplification différentes.
:::

:::esempio{titolo="Deux composantes de l’imperfection initiale"}
Avec deux extrémités articulées et une rigidité constante, la forme initiale peut contenir à la fois les premier et deuxième modes. Considérer une forme déchargée avec des coefficients $e_1=2\,\mathrm{mm}$ et $e_2=1\,\mathrm{mm}$. Comme l’équation de déformée est linéaire, les deux contributions peuvent être superposées. Pour le premier terme sinusoïdal, le seconde dérivée reproduit la fonction multipliée par $-\dfrac{\pi^2}{L^2}$. Pour la seconde, le facteur est $-\dfrac{4\pi^2}{L^2}$. Chaque composante a donc sa propre amplification :
$$
a_1=\frac{e_1}{1-\dfrac{P}{P_1}},\qquad
a_2=\frac{e_2}{1-\dfrac{P}{P_2}},\qquad P_2=4P_1.
$$
Avec $P=\dfrac12P_1$, les amplitudes sont $a_1=4\,\mathrm{mm}$ et $a_2=\dfrac87\,\mathrm{mm}$. Au milieu de la portée, le second mode disparaît, donnant un déplacement $4\,\mathrm{mm}$. Au point de quart d’échelle, le second mode est égal à un et le premier à $\dfrac{\sqrt2}{2}$. Le déplacement total est $\left(2\sqrt2+\dfrac87\right)\,\mathrm{mm}$. Ainsi, une mesure à l’échelle médiane donne directement la première amplitude dans ce cas, tout en identifiant la seconde nécessite d’observer la forme loin du centre aussi bien.
:::

:::osservazione{titolo="Contribution du premier mode"}
Pour une charge positive inférieure à $P_1$, l’amplification est plus grande dans le premier mode parce que son dénominateur est plus petit. Une petite composante initiale du mode le plus bas peut donc devenir dominante à mesure que la charge augmente. Dans le cas idéal $e_1=0$, l’équation linéaire forcée seulement dans le second mode donne $a_1=0$ aussi longtemps que $P<P_1$. La stabilité sous des perturbations arbitraires reste toutefois régie par la première charge critique. Le mode présent dans la géométrie déchargée et le mode qui régit le début du flambage décrivent différents aspects du problème.
:::
