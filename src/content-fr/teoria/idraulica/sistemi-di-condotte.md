---
titolo: "Conduites en série, en parallèle et en réseau"
sommario: "Calculer la résistance hydraulique d’une branche et remplacer des conduites en série ou en parallèle par une conduite équivalente. Étudier les prélèvements répartis, le problème des trois réservoirs et les réseaux ramifiés. Résoudre les réseaux maillés par la méthode de Hardy Cross."
---

## Résistance hydraulique d’une branche

Un réseau de conduites se compose de tronçons reliés par des nœuds. Chaque tronçon se comporte comme une conduite longue. Un seul coefficient suffit donc à relier la perte de charge au débit.

:::richiamo{titolo="Perte de charge linéaire selon Darcy-Weisbach"}
Dans une conduite circulaire de diamètre $D$ et de longueur $L$ parcourue par un débit permanent $Q$, la perte de charge régulière vaut
$$
\Delta H = \lambda\,\frac{L}{D}\,\frac{v^2}{2g} ,
\qquad
v = \frac{Q}{A} = \frac{4\,Q}{\pi D^2} ,
$$
avec le facteur de frottement Darcy $\lambda$ lu à partir du diagramme Moody en utilisant le nombre de Reynolds $Re = \dfrac{v D}{\nu}$ et la rugosité relative $\dfrac{\varepsilon}{D}$. Voir le chapitre sur les frottements et les pertes singulières de charge.
:::

:::richiamo{titolo="Modèle des conduites longues"}
Lorsqu’un tuyau est long comparé à son diamètre, les charges de vitesse et les pertes singulières sont faibles par rapport aux pertes de frottement et peuvent être négligées. La charge totale est alors égale à la charge piézométrique, les droites de grades d’énergie et hydraulique coïncident, et la différence entre les élévations de surface libre de deux réservoirs est égale à la somme des pertes de frottement. Voir le chapitre sur les longs tuyaux et les systèmes de pompage.
:::

:::definizione{#resistenza-idraulica titolo="Résistance hydraulique d’une branche"}
La **résistance hydraulique** d’une branche est le coefficient $r$ dans l’expression
$$
\Delta H = r\,Q^2 .
$$
Substituer $v = \dfrac{4Q}{\pi D^2}$ à l’équation de Darcy-Weisbach donne
$$
r = \frac{8\,\lambda\,L}{g\,\pi^2 D^5} ,
$$
alors que l’équation Gauckler-Strickler pour un tuyau circulaire complet avec $R = \dfrac{D}{4}$ donne
$$
r = \frac{10.29\,L}{k_s^2\,D^{\frac{16}{3}}} .
$$
La résistance a des dimensions de $\mathrm{s^2/m^5}$ et dépend uniquement de la géométrie et de la rugosité de la branche. Pour $\lambda = 0.022$, $L = 1000\,\mathrm{m}$ et $D = 0.300\,\mathrm{m}$, la résistance est $r = 748\,\mathrm{s^2/m^5}$, de sorte qu’un débit de $100\,\mathrm{L/s}$ produit la perte $\Delta H = 748 \cdot 0.100^2 = 7.48\,\mathrm{m}$. Cette forme est utilisée dans tout le chapitre. Chaque branche entre le calcul par sa valeur de $r$.
:::

:::osservazione{#ipotesi-del-capitolo titolo="Hypothèses"}
Les résultats suivants utilisent des hypothèses qui doivent être vérifiées pour chaque système.

- Le liquide est incompressible et l’écoulement est permanent.
- Le modèle à long tuyau s’applique, de sorte que les pertes mineures et les charges de vitesse sont négligées.
- Le facteur de frottement $\lambda$ est constant dans chaque branche.

La troisième hypothèse tient pour un écoulement turbulent complètement rugueux, car $\lambda$ dépend alors seulement de la rugosité relative. Si $\lambda$ dépend toujours de $Re$, la résistance varie avec le débit, et la solution doit être obtenue par itératif, mettant à jour $\lambda$ à chaque étape.
:::

## Conduites en série

Deux branches sont en série si tout le flux sortant du premier entre dans le second. Aucune eau n’est retirée ou ajoutée à la jonction entre eux.

::::teorema{#condotte-in-serie titolo="Résistance des conduites en série"}
Laisser les branches $n$ des résistances $r_1, \dots, r_n$ être connectées en série entre deux sections terminales, sans retraits aux nœuds intermédiaires. Le débit est alors la même dans chaque branche, et la perte totale de la charge est $\Delta H = r_{\mathrm{eq}}\,Q^2$, avec
$$
r_{\mathrm{eq}} = \sum_{i=1}^{n} r_i .
$$

La série entière peut être remplacée par une seule branche de résistance $r_{\mathrm{eq}}$. Si la différence d’élévation des réservoirs est connue, le débit suit directement. Pour deux sections de tuyaux avec des réservoirs de raccordement $r_1 = 598.4\,\mathrm{s^2/m^5}$ et $r_2 = 1218\,\mathrm{s^2/m^5}$ avec une différence de hauteur $18\,\mathrm{m}$, le résultat est $Q = \sqrt{\dfrac{18}{1817}} = 0.0995\,\mathrm{m^3/s}$.

:::dimostrazione
La continuité impose un débit commun, et le bilan énergétique ajoute les pertes de charge individuelles.

Il n’y a pas de retraits aux nœuds intermédiaires, donc la continuité donne $Q_1 = Q_2 = \dots = Q_n = Q$.

Soit $H_0, H_1, \dots, H_n$ indique les charges totales aux sections successives. Entre chaque paire consécutive, $H_{i-1} - H_i = r_i Q^2$. L’ajout des équations $n$ annule les charges intermédiaires par paires et donne
$$
\Delta H = H_0 - H_n = \sum_{i=1}^{n} r_i Q^2 = \Big(\sum_{i=1}^{n} r_i\Big) Q^2 .
$$
La comparaison de cette expression avec $\Delta H = r_{\mathrm{eq}} Q^2$, valide pour n’importe quel $Q$, prouve le résultat.
:::
::::

::schema{nodi="A,3.5,17;N,15,12,-;V,28,0,-;P,30.5,20,-;Q,30.5,3,-" etichette="15.95,12.95,N;28.95,-0.95,V" condotte="A-N,0.7,segment 1;N-V,0.6,segment 2" acqua="0,13 3.5,13 3.5,20 0,20;26,-2 30.5,-2 30.5,3 26,3" solidi="0,12 3.5,12 3.5,13 0,13;26,-3 30.5,-3 30.5,-2 26,-2" pelo="0,3.5,20,en amont;26,30.5,3,en aval" piezometrica="3.5,20 15,14.07 28,3" quote="Q,P,18.00 m,1.2" titolo="Deux conduites en série. La ligne piézométrique descend de la surface libre d’un réservoir à celle de l’autre"}

:::osservazione{#pendenza-della-piezometrica titolo="Lecture de la ligne piézométrique"}
Dans le modèle à long tuyau, chaque section de tuyau a un gradient d’énergie $J_i = \dfrac{r_i Q^2}{L_i}$. La ligne piézométrique est donc linéaire à la pièce, avec un segment droit pour chaque tuyau et un changement de pente à chaque jonction. Le tuyau plus petit a le plus grand gradient et donc le segment plus raide. Pour obtenir la charge piézométrique à un noeud intermédiaire, soustraire les pertes dans tous les tuyaux précédents de la charge amont. La pression du nœud est $\dfrac{p}{\gamma} = h - z$, où $z$ est l’élévation de la droite centrale du tuyau.
:::

## Conduites en parallèle

Deux branches sont en parallèle si elles commencent au même noeud et finissent au même noeud.

::::teorema{#condotte-in-parallelo titolo="Résistance des conduites en parallèle"}
Laisser les branches $n$ avec des résistances $r_1, \dots, r_n$ connecter les mêmes deux nœuds $M$ et $V$. Chaque branche a alors la même perte de charge $\Delta H = h_M - h_V$, leurs débits s’additionnent, et la résistance équivalente est
$$
r_{\mathrm{eq}} = \frac{1}{\left(\displaystyle\sum_{i=1}^{n} \frac{1}{\sqrt{r_i}}\right)^{2}} .
$$

Ce résultat permet de représenter un groupe de branches parallèles comme une seule branche et prévoit l’effet d’ajouter un tuyau en parallèle à une branche existante. Pour deux branches identiques de résistance $r$, nous obtenons $r_{\mathrm{eq}} = \dfrac{r}{4}$, donc le débit double pour la même différence d’altitude.

:::dimostrazione
Chaque noeud a une seule charge piézométrique. Toutes les branches reliant les mêmes deux nœuds doivent donc avoir la même perte de charge.

Soient $h_M$ et $h_V$ soient les charges des nœuds, avec $\Delta H = h_M - h_V > 0$. Pour chaque branche $\Delta H = r_i Q_i^2$, donc
$$
Q_i = \sqrt{\frac{\Delta H}{r_i}} = \frac{\sqrt{\Delta H}}{\sqrt{r_i}} .
$$
La continuité au nœud $M$ donne $Q = \sum_i Q_i$, donc
$$
Q = \sqrt{\Delta H}\,\sum_{i=1}^{n} \frac{1}{\sqrt{r_i}} .
$$
La quadrature et la résolution pour $\Delta H$ donne
$$
\Delta H = \frac{Q^2}{\left(\sum_i r_i^{-\frac{1}{2}}\right)^2} ,
$$
et la comparaison avec $\Delta H = r_{\mathrm{eq}} Q^2$ prouve le résultat.
:::
::::

::schema{nodi="M,4,8;V,24,8,-;B,14,12,-;C,14,4,-" condotte="M-B-V,0.5,branche 1;M-C-V,0.42,branche 2" etichette="14,13.4,Q_1;14,2.4,Q_2;25.0,8.0,V" frecce="1,8,3.4,8,Q;24.6,8,27,8,Q" titolo="Deux branches parallèles entre les nœuds $M$ et $V$ : leurs pertes de charge sont égales et leurs débits ajoutées"}

:::osservazione{#ripartizione-parallelo titolo="Répartition du débit entre branches parallèles"}
Les relations $Q_i = \sqrt{\dfrac{\Delta H}{r_i}}$ montrent que le rapport de deux débits de branche est indépendant du débit total :
$$
\frac{Q_1}{Q_2} = \sqrt{\frac{r_2}{r_1}} .
$$
Le débit est donc inversement proportionnelle à la racine carrée de la résistance. La branche plus courte de plus grand diamètre porte la plus grande part. Avec $r_1 = 643\,\mathrm{s^2/m^5}$ et $r_2 = 2234\,\mathrm{s^2/m^5}$, le rapport est $\sqrt{\dfrac{2234}{643}} = 1.86$. D’un débit total de $150\,\mathrm{L/s}$, la première branche porte $97.6\,\mathrm{L/s}$ et la seconde $52.4\,\mathrm{L/s}$.
:::

## La conduite équivalente

:::definizione{#condotta-equivalente titolo="Conduite équivalente"}
Un **conduite équivalente** pour un système de branches est un seul tuyau produisant la même perte de charge à la même débit, de sorte que sa résistance est $r_{\mathrm{eq}}$. Pour la longueur spécifiée $L_e$ et le facteur de frottement $\lambda_e$, son diamètre est déterminé par la définition de résistance :
$$
D_e = \left(\frac{8\,\lambda_e\,L_e}{g\,\pi^2\,r_{\mathrm{eq}}}\right)^{\frac{1}{5}} .
$$
Des tuyaux équivalents peuvent être utilisés pour comparer les conceptions et simplifier un système complexe avant du résoudre. Par exemple, le remplacement des branches parallèles par leur tube équivalent laisse une seule section à combiner en série avec les autres.
:::

:::esempio{titolo="Remplacement de deux tronçons en série"}
Deux tuyaux en série avec des résistances $r_1 = 598.4\,\mathrm{s^2/m^5}$ et $r_2 = 1218\,\mathrm{s^2/m^5}$ ont $r_{\mathrm{eq}} = 1817\,\mathrm{s^2/m^5}$. Un tube équivalent de longueur $L_e = 1400\,\mathrm{m}$ avec $\lambda_e = 0.023$ a un diamètre
$$
D_e = \left(\frac{8 \cdot 0.023 \cdot 1400}{9.81 \cdot \pi^2 \cdot 1817}\right)^{\frac{1}{5}} = 0.271\,\mathrm{m} ,
$$
ou $271\,\mathrm{mm}$. La prochaine taille standard plus grande est $300\,\mathrm{mm}$. Sa résistance est plus faible, donc elle porte plus de débit pour la même différence d’altitude que les tuyaux d’origine.
:::

:::osservazione{#raddoppio titolo="Ajout d’une conduite en parallèle"}
La pose d’un second tuyau identique à côté d’un tuyau existant réduit la résistance de la partie du tuyau à un quart de sa valeur initiale, selon $r_{\mathrm{eq}} = \dfrac{r}{4}$. Si les tuyaux ne tournent en parallèle que sur une partie de la longueur, le système se compose de deux éléments en série : la section parallèle, de résistance $\dfrac{r'}{4}$, et le reste, de résistance $r''$. Avec des tuyaux identiques $n$ en parallèle, la résistance devient $r_{\mathrm{eq}} = \dfrac{r}{n^2}$. À la même différence d’altitude, le débit total est alors $n$ fois le débit initiale.
:::

:::attenzione
Le diamètre équivalent de deux branches parallèles n’est pas la somme des deux diamètres.

Deux tuyaux de longueur et de diamètre égaux $200\,\mathrm{mm}$ ont $r_{\mathrm{eq}} = \dfrac{r}{4}$, donc $D_e^5 = 4\,D^5$ et $D_e = 4^{\frac{1}{5}}\cdot 200 = 264\,\mathrm{mm}$, plutôt que $400\,\mathrm{mm}$. Un tuyau de diamètre $400\,\mathrm{mm}$ aurait une résistance $\dfrac{r}{32}$, huit fois plus petite que la résistance de la paire.
:::

## Prélèvement réparti le long d’une conduite

Dans les réseaux de distribution, les clients tirent de l’eau à des endroits situés le long des rues. Le débit dans un tuyau diminue donc en aval.

:::definizione{#portata-distribuita titolo="Prélèvement réparti"}
Un tuyau de longueur $L$ a distribué le retrait lorsqu’il perd en continu le débit par les connexions latérales. Soit $p$ la constante de **taux de retrait par unité de longueur**. A la distance $x$ de l’extrémité amont, le débit est
$$
Q(x) = Q_m - p\,x ,
\qquad
p = \frac{Q_m - Q_v}{L} ,
$$
où $Q_m$ est l’entrée à l’extrémité amont et $Q_v = Q(L)$ est le **débit de transit**, le débit est maintenue dans les sections de tuyaux suivantes. Le débit total retirée le long du tuyau est $Q_m - Q_v = p\,L$.
:::

::schema{nodi="M,2,6;V,20,6" condotte="M-V,0.45," frecce="4,5.4,4,3.8,;6,5.4,6,3.8,;8,5.4,8,3.8,;10,5.4,10,3.8,;12,5.4,12,3.8,;14,5.4,14,3.8,;16,5.4,16,3.8,;18,5.4,18,3.8," etichette="2,7.6,Q_m;20,7.6,Q_v;11,2.8,prélèvement uniforme p" titolo="Conduite avec retrait uniforme : le débit tombe de $Q_m$ à $Q_v$"}

:::richiamo{titolo="Intégration par changement de variable"}
Si $u = \varphi(x)$ est différentiable avec une dérivée continu et $f$ est continu, alors
$$
\int_a^b f\big(\varphi(x)\big)\,\varphi'(x)\,dx = \int_{\varphi(a)}^{\varphi(b)} f(u)\,du .
$$
Voir le chapitre sur l’intégration dans l’analyse mathématique 1.
:::

::::teorema{#perdita-con-erogazione titolo="Perte de charge avec prélèvement uniforme"}
Considérer un tuyau de résistance $r$ et de longueur $L$, avec un retrait uniforme, l’entrée $Q_m$ et le flux de passage $Q_v$. Supposons que sa résistance soit uniformément répartie sur sa longueur. La perte totale de la charge est alors
$$
\Delta H = \frac{r}{3}\left(Q_m^2 + Q_m Q_v + Q_v^2\right) .
$$

Le tuyau peut être traité comme une branche ordinaire transportant un débit constant appropriée. L’expression montre également que la perte est inférieure à ce qu’elle serait si le débit $Q_m$ entière atteignait la sortie. Pour $r = 1071\,\mathrm{s^2/m^5}$, $Q_m = 120\,\mathrm{L/s}$ et $Q_v = 60\,\mathrm{L/s}$, le résultat est $\Delta H = 9.00\,\mathrm{m}$, comparé à $15.4\,\mathrm{m}$ si le calcul a utilisé $Q_m$ tout au long.

:::dimostrazione
Écrire la perte de charge sur une longueur infinitésimale et intégrer-la le long du tuyau.

La résistance par unité de longueur est de $\dfrac{r}{L}$, de sorte que l’élément $dx$ à distance $x$ de l’extrémité amont produit une perte $dH = \dfrac{r}{L}\,Q(x)^2\,dx$. L’intégration le long de la conduite donne
$$
\Delta H = \frac{r}{L}\int_0^L \left(Q_m - p\,x\right)^2 dx .
$$
Soit $Q_m \neq Q_v$, donc $p \neq 0$. Faites la substitution $u = Q_m - p\,x$, qui donne $du = -p\,dx$. Les limites deviennent $u(0) = Q_m$ et $u(L) = Q_v$, et donc
$$
\int_0^L \left(Q_m - p\,x\right)^2 dx = \frac{1}{p}\int_{Q_v}^{Q_m} u^2\,du = \frac{Q_m^3 - Q_v^3}{3\,p} .
$$
Comme $p = \dfrac{Q_m - Q_v}{L}$ et $Q_m^3 - Q_v^3 = (Q_m - Q_v)\left(Q_m^2 + Q_m Q_v + Q_v^2\right)$, le facteur $Q_m - Q_v$ s’annule, laissant
$$
\Delta H = \frac{r}{L}\cdot\frac{L\left(Q_m^2 + Q_m Q_v + Q_v^2\right)}{3} = \frac{r}{3}\left(Q_m^2 + Q_m Q_v + Q_v^2\right) .
$$
Si au contraire $Q_m = Q_v$, l’intégrande est constant et l’expression se réduit à $\Delta H = r\,Q_m^2$, en accord avec la formule.
:::
::::

:::definizione{#portata-equivalente titolo="Débit équivalent"}
Le **débit équivalent** d’un tuyau avec retrait distribué est le débit constant qui produit la même perte de charge :
$$
Q_e = \sqrt{\frac{Q_m^2 + Q_m Q_v + Q_v^2}{3}} ,
\qquad
\Delta H = r\,Q_e^2 .
$$
L’utilisation de $Q_e$ à la place du débit variable apporte le tuyau dans la série et les règles parallèles déjà dérivées. Lorsque le débit total est retirée, $Q_v = 0$. Ensuite, $Q_e = \dfrac{Q_m}{\sqrt{3}} = 0.577\,Q_m$ et la perte est un tiers de celle calculée avec $Q_m$.
:::

:::osservazione{#portata-media-pratica titolo="Approximation pratique du débit moyen"}
Les réseaux de distribution sont souvent dimensionnés en utilisant le débit moyenne
$$
Q_e \simeq Q_v + 0.55\,(Q_m - Q_v) ,
$$
qui pour $Q_v = 0$ donne $0.55\,Q_m$, par rapport à la valeur exacte $0.577\,Q_m$. L’écart de perte de charge est à l’intérieur de $10\%$, comparable à l’incertitude dans l’estimation de $\lambda$. Cette approximation est acceptable pour la conception, mais les contrôles de capacité sont mieux faits avec l’expression exacte.
:::

## Problème des trois réservoirs

:::definizione{#nodo-di-diramazione titolo="Jonction de conduites"}
Un **jonction** est un noeud auquel se rencontrent trois branches ou plus. Le nœud a une seule charge piézométrique $h_N$. Chaque branche qui la relie à un réservoir d’élévation $z_i$ a donc une perte de charge $|z_i - h_N|$, et son débit, pris comme positif vers le noeud, est
$$
Q_i = \operatorname{sgn}(z_i - h_N)\,\sqrt{\frac{|z_i - h_N|}{r_i}} .
$$
Le seul inconnu est donc $h_N$. Une fois qu’on le connaît, la formule précédente donne les débits individuelles de la branche.
:::

::schema{nodi="N,18,6,-;A,3.5,16;B,13,14;C,26,2,-" etichette="17.2,5.2,N;26.8,1.2,C" condotte="A-N,0.55,branche A;B-N,0.45,branche B;N-C,0.65,branche C" acqua="0,13 3.5,13 3.5,20 0,20;10,14 13,14 13,17 10,17;26,-1 30,-1 30,5 26,5" solidi="0,12 3.5,12 3.5,13 0,13;10,13 13,13 13,14 10,14;26,-2 30,-2 30,-1 26,-1" pelo="0,3.5,20,z_A;10,13,17,z_B;26,30,5,z_C" titolo="Trois réservoirs reliés à la jonction $N$"}

:::richiamo{titolo="Théorème des valeurs intermédiaires et existence d’un zéro"}
Soit $f$ une fonction continue sur $[a, b]$, avec $f(a)\,f(b) < 0$. Il y a un $c \in (a, b)$ pour lequel $f(c) = 0$. Si $f$ est aussi strictement monotone, ce $c$ est unique. Voir le chapitre sur les fonctions continues dans l’analyse mathématique 1.
:::

::::teorema{#tre-serbatoi titolo="Existence et unicité de la charge à la jonction"}
Laisser les réservoirs $n \geq 2$ à des altitudes $z_1, \dots, z_n$, pas tous égaux, être connectés au nœud $N$ par des branches de résistances $r_1, \dots, r_n$, sans retrait au nœud. Exactement une charge piézométrique $h_N$ satisfait la continuité, et elle se trouve dans l’intervalle $\left[\min_i z_i,\ \max_i z_i\right]$.

Les valeurs d’essai de $h_N$ peuvent donc être ajustées vers une solution unique, quelle que soit la valeur de départ. La fonction dont le zéro est recherché est monotone, et le signe du déséquilibre indique si augmenter ou diminuer la valeur d’essai suivante.

:::dimostrazione
Expresser la continuité comme une seule équation dans $h_N$ et examiner sa monotonicité.

Pour le vrai $h$, définir
$$
\Phi(h) = \sum_{i=1}^{n} \operatorname{sgn}(z_i - h)\,\sqrt{\frac{|z_i - h|}{r_i}} ,
$$
la somme des débits dirigés vers le noeud. La continuité nécessite $\Phi(h_N) = 0$.

Chaque terme est continu en $h$ parce que $t \mapsto \operatorname{sgn}(t)\sqrt{|t|}$ est continu. Il est décroissante stricte car $t \mapsto \operatorname{sgn}(t)\sqrt{|t|}$ est strictement croissante et $h \mapsto z_i - h$ est décroissante stricte. Ainsi, $\Phi$ est continu et diminue strictement sur $\mathbb{R}$.

Soient $z_{\min}$ et $z_{\max}$ soient les élévations minimales et maximales. A $h = z_{\min}$ chaque terme est non négatif et au moins un est positif, puisque les élévations ne sont pas toutes égales. Ainsi, $\Phi(z_{\min}) > 0$. À $h = z_{\max}$ le même argument donne $\Phi(z_{\max}) < 0$.

Le théorème de valeur intermédiaire donne un point $h_N \in (z_{\min}, z_{\max})$ pour lequel $\Phi(h_N) = 0$. Une diminution stricte exclut tout autre zéro.
:::
::::

::grafico{f="sqrt(abs(20-x))/27*(2*(x<20)-1)+sqrt(abs(15-x))/39*(2*(x<15)-1)-sqrt(abs(x-5))/20" xmin=5 xmax=21 ymin=-0.31 ymax=0.26 punti="12.71,0,pieno" nomi="h,Φ" titolo="La fonction $\Phi$ est décroissante stricte, donc elle a exactement un zéro, la charge de jonction $h_N$"}

:::osservazione{#verso-ramo-centrale titolo="Sens de l’écoulement dans la branche du réservoir intermédiaire"}
Pour trois réservoirs à des altitudes $z_A > z_B > z_C$, déterminer la direction du débit dans la branche centrale avant de résoudre en testant $h_N = z_B$. À cette valeur, la branche $B$ ne porte aucun flux, et la continuité nécessite
$$
\sqrt{\frac{z_A - z_B}{r_A}} = \sqrt{\frac{z_B - z_C}{r_C}} .
$$
Comparer les deux côtés :

- Si le côté gauche est plus petit, la branche $C$ a besoin de plus d’eau que celle qui arrive de $A$. Ensuite, $h_N < z_B$ et le réservoir $B$ alimentent la jonction.
- Si le côté gauche est plus grand, plus d’eau arrive de $A$ que de flux dans $C$. Ensuite, $h_N > z_B$ et la jonction alimentent le réservoir $B$.
- Si les deux membres sont égaux, $h_N = z_B$ et la branche centrale ne portent aucun flux.

Une fois que les directions de débit sont connues, écrivez les trois débits avec les signes appropriés. L’équation de continuité devient $Q_A + Q_B = Q_C$ dans le premier cas et $Q_A = Q_B + Q_C$ dans le second.
:::

## Réseaux ramifiés

:::definizione{#rete-ramificata titolo="Réseau de conduites ramifié"}
Un **réseau de conduites ramifié** ne contient pas de boucles fermées. Chaque noeud est connecté à la source par un seul chemin. Les débits de branche suivent de continuité seule, en commençant par les nœuds terminaux et en revenant vers la source. Chaque branche porte les demandes combinées de tous les nœuds en aval. Une fois les débits connus, calculez la perte de charge dans chaque branche et suivez les chemins en aval du réservoir pour obtenir la charge piézométrique à chaque noeud.
:::

::schema{nodi="S,2,10;A,10,10;B,18,14;C,18,6,-;D,26,14" etichette="18.85,5.15,C" condotte="S-A,0.5,0;A-B,0.4,1;A-C,0.4,2;B-D,0.33,3" acqua="0,7 2,7 2,12 0,12" solidi="0,6 2,6 2,7 0,7" pelo="0,2,12,réservoir" frecce="18.9,14,20.2,14,;18.9,6,20.2,6,;26.9,14,28.2,14," titolo="Réseau ramifié. Un seul chemin relie chaque nœud au réservoir"}

:::osservazione{#dimensionamento-rami titolo="Dimensionnement d’une branche"}
Les données de conception comprennent chaque retrait de nœud et la pression minimale requise $\dfrac{p_{\min}}{\gamma}$. Pour une branche allant du nœud $M$, de la charge connue $h_M$, au nœud terminal $V$ à l’élévation $z_V$, la perte de charge disponible est
$$
\Delta H_{\mathrm{avail}} = h_M - z_V - \frac{p_{\min}}{\gamma} ,
$$
et le diamètre minimal est obtenu en posant $r\,Q^2 = \Delta H_{\mathrm{avail}}$, ou
$$
D \geq \left(\frac{8\,\lambda\,L\,Q^2}{g\,\pi^2\,\Delta H_{\mathrm{avail}}}\right)^{\frac{1}{5}} .
$$
Choisir le prochain diamètre standard plus grand et recalculez la perte réelle, qui est plus petite que la charge disponible. En dernier ressort, la vitesse devrait se situer dans la plage habituelle, environ $0.5$ à $2\,\mathrm{m/s}$.
:::

:::esempio{titolo="Pression à un nœud terminal"}
Un réservoir avec élévation de surface libre $100.00\,\mathrm{m}$ alimente le tuyau $0$ ($r_0 = 571.2\,\mathrm{s^2/m^5}$), qui transporte $120\,\mathrm{L/s}$ au nœud $A$. Les branches $A\!-\!B$ ($r_B = 3563\,\mathrm{s^2/m^5}$, $40\,\mathrm{L/s}$) et $A\!-\!C$ ($r_C = 1861\,\mathrm{s^2/m^5}$, $80\,\mathrm{L/s}$) quittent ce nœud. Le résultat est
$$
h_A = 100.00 - 571.2 \cdot 0.120^2 = 91.77\,\mathrm{m} ,
$$
donc $h_B = 91.77 - 3563 \cdot 0.040^2 = 86.07\,\mathrm{m}$ et $h_C = 91.77 - 1861 \cdot 0.080^2 = 79.86\,\mathrm{m}$. Avec les nœuds $B$ et $C$ aux altitudes $70.00\,\mathrm{m}$ et $65.00\,\mathrm{m}$, les pressions sont équivalentes à $16.07\,\mathrm{m}$ et $14.86\,\mathrm{m}$ d’eau, ou $158\,\mathrm{kPa}$ et $146\,\mathrm{kPa}$.
:::

## Réseaux de conduites maillés

Dans un réseau en boucle, plus d’un chemin atteint chaque nœud. La continuité seule ne peut donc pas déterminer les débits, et un bilan énergétique doit également être écrit autour de chaque boucle indépendante.

:::definizione{#equazioni-ai-nodi titolo="Équations aux nœuds"}
À chaque nœud, l’entrée totale est égale à l’entrée totale. Soit $E_j$ le retrait concentré au nœud $j$ et prenez les entrées comme positives. Alors
$$
\sum_{i \in j} Q_i = E_j .
$$
Un réseau avec des nœuds $n$ donne des équations de nœuds indépendants $n - 1$, car la somme de toutes les équations de nœuds donne l’équilibre global des entrées et des retraits et n’ajoute aucune nouvelle information.
:::

:::definizione{#equazioni-alle-maglie titolo="Équations des mailles"}
Choisir une direction autour d’une boucle fermée et prendre le débit de branche comme positive quand elle suit cette direction. Comme chaque jonction a une seule charge piézométrique, la somme algébrique des pertes de charge autour de la boucle est zéro :
$$
\sum_{i \in \text{maille}} r_i\,Q_i\,|Q_i| = 0 .
$$
Le produit $Q_i |Q_i|$ est utilisé à la place de $Q_i^2$ car le changement de charge doit inverser le signe lorsque le flux se retourne. Sa valeur est $Q_i^2$ lorsque $Q_i > 0$.
:::

::schema{nodi="A,4,16;B,15,16;C,26,16;D,4,5;E,15,5;F,26,5" condotte="A-B,0.38,r_AB;B-C,0.38,r_BC;C-F,0.38,r_CF;E-F,0.38,r_EF;D-E,0.38,r_DE;A-D,0.38,r_AD;B-E,0.38,r_BE" frecce="4,19.5,4,17,Q" etichette="9.5,10.5,maille I;20.5,10.5,maille II" titolo="Réseau à deux boucles : la branche $B\!-\!E$ appartient aux deux boucles"}

:::osservazione{#numero-di-equazioni titolo="Nombre d’équations indépendantes"}
Un réseau avec des branches $l$ et des nœuds $n$ a des débits $l$ inconnues. Il existe des équations indépendantes de nœuds $n - 1$, donc le nombre d’équations de boucle nécessaires est
$$
m = l - (n - 1) = l - n + 1 ,
$$
qui est aussi le nombre de boucles indépendantes dans ce réseau : les boucles élémentaires ne contenant pas d’autres. Pour le réseau de la figure, avec six nœuds et sept branches, le compte donne $m = 7 - 6 + 1 = 2$, comme prévu pour ses deux boucles élémentaires. Les équations de nœuds $n-1$ et les équations de boucles $m$ donnent autant d’équations que d’inconnus. Les équations de boucle sont quadratiques, donc une solution itérative est utilisée.
:::

## Méthode de Hardy Cross

:::richiamo{titolo="Méthode de Newton"}
Soit $F$ une fonction différentiable, avec $F'(x_0) \neq 0$. Le remplacement de $F$ par sa tangente à $x_0$ donne l’approximation
$$
x_1 = x_0 - \frac{F(x_0)}{F'(x_0)}
$$
à zéro de $F$. Voir le chapitre sur les dérivées et leurs applications dans l’analyse mathématique 1.
:::

::::teorema{#hardy-cross titolo="Correction de Hardy Cross"}
Considérer une boucle avec une direction positive choisie et des branches de résistance $r_i$. Soit $Q_i^{(0)}$ soit une distribution d’écoulement satisfaisant à chaque équation de nœud. Ajouter la même correction $\Delta Q$ à toutes les débits de branche mesurées dans la direction de la boucle. Les équations de nœuds continuent de tenir pour n’importe quel $\Delta Q$. La valeur correspondant à l’équation de boucle linéaire est
$$
\Delta Q = -\,\frac{\displaystyle\sum_i r_i\,Q_i^{(0)}\,\big|Q_i^{(0)}\big|}{2\displaystyle\sum_i r_i\,\big|Q_i^{(0)}\big|} .
$$

C’est l’itération utilisée pour résoudre les réseaux en boucle. À partir de toute distribution d’écoulement compatible avec la continuité, calculer $\Delta Q$ pour chaque boucle, corriger les débits de branche et répéter jusqu’à ce que $\Delta Q$ tombe sous la tolérance spécifiée.

:::dimostrazione
Une correction égale à toutes les branches d’une boucle préserve l’équilibre à chaque nœud. Une étape de la méthode Newton, donne la correction au bilan énergétique de la boucle.

Chaque noeud d’une boucle est partagé par deux branches consécutives. Dans la direction de la boucle choisie, l’un amène le courant vers le noeud et l’autre le enlève. La correction $\Delta Q$ entre donc une fois le solde du nœud avec un signe plus et une fois avec un signe moins. La somme est inchangée, de sorte que les équations de nœuds continuent de tenir.

Définir
$$
F(\Delta Q) = \sum_i r_i\left(Q_i^{(0)} + \Delta Q\right)\left|Q_i^{(0)} + \Delta Q\right| ,
$$
la somme des pertes autour de la boucle après la correction. La fonction $t \mapsto t\,|t|$ est différentiable avec la dérivée $2|t|$, donc
$$
F'(\Delta Q) = 2\sum_i r_i\left|Q_i^{(0)} + \Delta Q\right| .
$$
L’équation de boucle est $F(\Delta Q) = 0$. Application de la méthode Newton, de $\Delta Q = 0$ donne
$$
\Delta Q = -\,\frac{F(0)}{F'(0)} = -\,\frac{\sum_i r_i\,Q_i^{(0)}\big|Q_i^{(0)}\big|}{2\sum_i r_i\big|Q_i^{(0)}\big|} ,
$$
Comme indiqué. De plus, $F$ est strictement croissante car il s’agit d’une somme de fonctions strictement croissante avec $r_i > 0$. L’équation de boucle a donc une solution unique dans $\Delta Q$.
:::
::::

:::osservazione{#procedura-hardy-cross titolo="Méthode de calcul"}
Définir une table avec une ligne par branche et des colonnes pour $r_i$, $Q_i$, $r_i Q_i |Q_i|$ et $r_i |Q_i|$. Sommez les deux dernières colonnes pour trouver $\Delta Q$. Les étapes sont les suivantes.

- Choisir la direction positive autour de chaque boucle et assignez des signes aux débits de branche.
- Choisir une distribution initiale du flux qui satisfait les équations de nœuds.
- Calculer $\Delta Q$ à partir de la formule de correction et ajouter $\Delta Q$ à chaque débit de branche, en observant son signe relatif à la boucle.
- Une branche partagée par deux boucles reçoit les deux corrections, chacune avec le signe correspondant.
- Répétez jusqu’à ce que $|\Delta Q|$ soit plus petit que la tolérance spécifiée, par exemple $1\,\mathrm{L/s}$, ou jusqu’à ce que la somme $\sum r_i Q_i |Q_i|$ soit plus petite que quelques centièmes d’un mètre.

Précisez le critère d’arrêt dès le début, car il détermine le nombre de chiffres du résultat important.
:::

## Pompe dans une branche

:::osservazione{#pompa-in-un-ramo titolo="Branche comportant une pompe"}
Une pompe alimente la charge $H_p$ du fluide et augmente ainsi la charge totale de $H_p$ de sa section d’aspiration à sa section de débit. L’équilibre entre les nœuds $M$ et $V$ devient
$$
h_M + H_p = h_V + r\,Q^2 ,
$$
et le terme $-H_p$ représente la hauteur manométrique de la pompe dans l’équation de boucle, avec $H_p$ positif si la pompe agit dans la direction de la boucle et négatif si elle agit dans la direction opposée. La puissance d’entrée de la pompe est $P = \dfrac{\gamma\,Q\,H_p}{\eta}$, où $\eta$ est l’efficacité du système de pompage. Si la charge varie, utilisez la courbe de la pompe $H_p = H_p(Q)$. Le solde de la branche a alors un $Q$ inconnu. Voir le chapitre sur les longs tuyaux et les systèmes de pompage pour la courbe de la pompe et le point d’exploitation.
:::

::schema{nodi="A,3.5,3;N,15,10;V,28,16" condotte="A-N,0.6,segment 1;N-V,0.5,segment 2" pompa="9,6.3,P" acqua="0,0 3.5,0 3.5,5 0,5;28,13 32,13 32,18 28,18" solidi="0,-1 3.5,-1 3.5,0 0,0;28,12 32,12 32,13 28,13" pelo="0,3.5,5,aspiration;28,32,18,refoulement" titolo="Pompe dans une branche : la charge totale augmente de $H_p$ à travers la pompe"}

:::esempio{titolo="Hauteur manométrique d’une pompe dans un réseau mixte en série et en parallèle"}
Une pompe soulève $100\,\mathrm{L/s}$ d’un réservoir avec une surface libre à $10.00\,\mathrm{m}$ à une autre avec une surface libre à $50.00\,\mathrm{m}$. Le tuyau commun a $r_0 = 714\,\mathrm{s^2/m^5}$ et les deux branches en aval en parallèle ont une résistance équivalente $r_p = 549\,\mathrm{s^2/m^5}$. Les pertes sont $714 \cdot 0.100^2 = 7.14\,\mathrm{m}$ et $549 \cdot 0.100^2 = 5.49\,\mathrm{m}$, donc
$$
H_p = 40.00 + 7.14 + 5.49 = 52.63\,\mathrm{m} .
$$
Avec l’efficacité $\eta = 0.72$, la puissance d’entrée est $P = \dfrac{9.81 \cdot 0.100 \cdot 52.63}{0.72} = 71.7\,\mathrm{kW}$.
:::
