---
titolo: "Équations de Lagrange"
sommario: "Établir les équations du mouvement d’un système holonome à liaisons idéales en exprimant l’énergie cinétique et le potentiel en coordonnées de Lagrange. Reconnaître les intégrales premières du mouvement."
---

## Systèmes holonomes à liaisons idéales

Les équations fondamentales de la dynamique font intervenir les réactions de liaison, qui sont inconnues. Pour un système de plusieurs solides, on doit les écrire pour chacun d’eux. Le nombre d’équations augmente donc avec le nombre de liaisons. La méthode de Lagrange élimine d’emblée les réactions des liaisons parfaites et ramène le problème à autant d’équations que de degrés de liberté.

:::richiamo{titolo="Coordonnées de Lagrange et déplacements virtuels"}
Un système de $N$ points $P_1, \dots, P_N$ soumis à des liaisons holonomes et possédant $n$ degrés de liberté admet des coordonnées de Lagrange $q_1, \dots, q_n$ telles que
$$
P_i = P_i(q_1, \dots, q_n, t) ,
\qquad i = 1, \dots, N ,
$$
avec la matrice des dérivées $\dfrac{\partial P_i}{\partial q_h}$ du rang $n$. La vitesse du point $P_i$ et son déplacement virtuel sont
$$
\vec{v}_i = \sum_{h=1}^{n} \frac{\partial P_i}{\partial q_h}\,\dot{q}_h + \frac{\partial P_i}{\partial t} ,
\qquad
\delta P_i = \sum_{h=1}^{n} \frac{\partial P_i}{\partial q_h}\,\delta q_h ,
$$
où les incréments $\delta q_1, \dots, \delta q_n$ sont arbitraires et indépendants et le temps est fixé. Voir le sujet sur les liaisons, les degrés de liberté et les coordonnées de Lagrange.
:::

:::definizione{#vincoli-ideali titolo="Liaisons idéales"}
Les liaisons d’un système sont appelées **idéal**, ou *parfait*, lorsque les réactions de liaison $\vec{\Phi}_1, \dots, \vec{\Phi}_N$ qu’ils exercent ne font aucun travail virtuel dans chaque déplacement virtuel de la configuration occupée :
$$
\sum_{i=1}^{N} \vec{\Phi}_i \cdot \delta P_i = 0
\qquad
\text{pour tout } (\delta q_1, \dots, \delta q_n) .
$$
Les liaisons bilatérales les plus courantes sont idéales, car dans chacun d’eux la réaction est orthogonale aux déplacements virtuels permis : la réaction d’un guide lisse est orthogonale au guide, celle de une articulation fixe est appliquée à un point qui ne bouge pas, celle d’une corde inextensible a des composants opposés aux deux extrémités d’un segment de longueur constante. Le roulement sans glissement d’un disque sur un guide fixe est également une liaison idéale, car la réaction est appliquée au point de contact, qui, en action de mouvement, a une vitesse nulle.

::grafico{assi=0 uguale=1 linee="-0.6,-0.2 5.4,1.8" vettori="2.4,0.8,3.75,1.25,δP;2.4,0.8,1.77,2.69,Φ" punti="2.4,0.8,pieno,P" etichette="4.4,1.1,guide lisse" xmin=-1 xmax=5.8 ymin=-0.8 ymax=3.2 titolo="Point limité à un guide lisse : la réaction $\vec{\Phi}$ est orthogonale au guide et le déplacement virtuel $\delta P$ est tangent, donc $\vec{\Phi} \cdot \delta P = 0$"}
:::

::::teorema{#relazione-simbolica titolo="Relation symbolique de la dynamique"}
Considérer un système holonome avec des liaisons idéales, avec des forces actives $\vec{F}_1, \dots, \vec{F}_N$ appliquées aux points $P_1, \dots, P_N$. Pendant le mouvement, à chaque instant et pour chaque déplacement virtuel de la configuration occupée,
$$
\sum_{i=1}^{N} \big( \vec{F}_i - m_i \vec{a}_i \big) \cdot \delta P_i = 0 .
$$
La relation contient les forces actives seules, donc c’est le point de départ pour obtenir des équations de mouvement sans réaction de liaison. Dans le cas statique, toutes les accélérations sont nulles et le principe des travaux virtuels, traité dans le sujet sur le travail virtuel et le potentiel, est récupéré.

:::dimostrazione
Pour chaque point du système, la loi de Newton est écrite en séparant les forces actives des réactions de liaison,
$$
m_i \vec{a}_i = \vec{F}_i + \vec{\Phi}_i ,
\qquad i = 1, \dots, N .
$$
L’égalité $i$-th est multipliée scalairement par le déplacement virtuel $\delta P_i$ et résumée sur $i$, ce qui donne
$$
\sum_{i=1}^{N} \big( \vec{F}_i - m_i \vec{a}_i \big) \cdot \delta P_i + \sum_{i=1}^{N} \vec{\Phi}_i \cdot \delta P_i = 0 .
$$
Les liaisons sont idéales par hypothèse, donc la deuxième somme est zéro, et la relation indiquée reste.
:::
::::

## Énergie cinétique en coordonnées de Lagrange

:::definizione{#matrice-cinetica titolo="Matrice cinétique et structure de l’énergie cinétique"}
Dans l’énergie cinétique $T = \dfrac{1}{2}\displaystyle\sum_{i=1}^{N} m_i\,v_i^2$, l’expression de la vitesse dans les coordonnées de Lagrange est substituée. L’élargissement des carrés donne
$$
T = T_2 + T_1 + T_0 ,
$$
où les trois sommandes sont respectivement de deuxième, premier et zéro degré dans les vitesses généralisées :
$$
T_2 = \frac{1}{2} \sum_{h,k=1}^{n} a_{hk}(q, t)\,\dot{q}_h\,\dot{q}_k ,
\qquad
T_1 = \sum_{h=1}^{n} b_h(q, t)\,\dot{q}_h ,
\qquad
T_0 = c(q, t) ,
$$
avec les coefficients
$$
a_{hk} = \sum_{i=1}^{N} m_i\,\frac{\partial P_i}{\partial q_h} \cdot \frac{\partial P_i}{\partial q_k} ,
\qquad
b_h = \sum_{i=1}^{N} m_i\,\frac{\partial P_i}{\partial q_h} \cdot \frac{\partial P_i}{\partial t} ,
\qquad
c = \frac{1}{2} \sum_{i=1}^{N} m_i \left| \frac{\partial P_i}{\partial t} \right|^2 .
$$
La matrice symétrique $\mathbb{A}(q, t) = (a_{hk})$ est la **matrice cinétique** du système. Lorsque les liaisons sont fixées, les fonctions $P_i$ ne dépendent pas du temps, donc $b_h = 0$ et $c = 0$ et l’énergie cinétique se réduit à la forme quadratique $T = T_2$. Les termes $T_1$ et $T_0$ apparaissent donc uniquement avec des liaisons mobiles, comme un guide qui tourne avec une vitesse angulaire prescrite.
:::

::::teorema{#definita-positiva titolo="La matrice cinétique est définie positive"}
Pour chaque configuration et à chaque instant, la forme quadratique associée à $\mathbb{A}$ satisfait
$$
\sum_{h,k=1}^{n} a_{hk}\,\lambda_h\,\lambda_k > 0
\qquad
\text{pour tout } (\lambda_1, \dots, \lambda_n) \neq (0, \dots, 0) .
$$
La matrice $\mathbb{A}$ est donc inversible, ce qui permet de résoudre les équations de Lagrange pour les accélérations $\ddot{q}_h$.

:::dimostrazione
D’après la définition des coefficients $a_{hk}$, échange de l’ordre des sommes,
$$
\sum_{h,k=1}^{n} a_{hk}\,\lambda_h\,\lambda_k
= \sum_{i=1}^{N} m_i \left( \sum_{h=1}^{n} \frac{\partial P_i}{\partial q_h}\,\lambda_h \right) \cdot \left( \sum_{k=1}^{n} \frac{\partial P_i}{\partial q_k}\,\lambda_k \right)
= \sum_{i=1}^{N} m_i \left| \sum_{h=1}^{n} \frac{\partial P_i}{\partial q_h}\,\lambda_h \right|^2 .
$$
Chaque somme est non négative, donc la somme est zéro seulement si le vecteur $\displaystyle\sum_h \frac{\partial P_i}{\partial q_h}\,\lambda_h$ est zéro pour chaque $i$. Ce vecteur est le déplacement virtuel correspondant aux incréments $\delta q_h = \lambda_h$ ; puisque la matrice des dérivées $\dfrac{\partial P_i}{\partial q_h}$ a rang $n$, la seule façon de faire disparaître tous ces vecteurs est de prendre $\lambda_1 = \dots = \lambda_n = 0$. Par conséquent, la forme quadratique est positive sur chaque vecteur non nul.
:::
::::

:::esempio{titolo="Matrice cinétique d’une tige avec un point d’arrêt sur un guide"}
La tige uniforme $AB$, de masse $m$ et de longueur $2\ell$, a le point d’arrivée $A$ sur un guide horizontal lisse et tourne autour de $A$ dans le plan vertical. L’abscisse $x$ de $A$ et l’angle $\vartheta$ que la tige forme avec la verticale vers le bas sont choisis comme coordonnées de Lagrange.

::struttura{nodi="A,2,0;B,3.376,-1.966" aste="A-B" vincoli="A,carrello,90" linee="-0.6,0 5.2,0" tratteggi="2,0 2,-2.3" punti="0,0,O;2.688,-0.983,G,centre de masse" etichette="2.26,-1.1,ϑ" quote="0 0,A,x,-0.62" titolo="Tige dont l’extrémité $A$ glisse sur un guide horizontal. Deux degrés de liberté, de coordonnées de Lagrange $x$ et $\vartheta$"}

Le centre de masse $G$ est le point médian de la tige, donc
$$
G - O = (x + \ell\sin\vartheta)\,\hat{\imath} - \ell\cos\vartheta\,\hat{\jmath} ,
\qquad
\vec{v}_G = (\dot{x} + \ell\dot{\vartheta}\cos\vartheta)\,\hat{\imath} + \ell\dot{\vartheta}\sin\vartheta\,\hat{\jmath} .
$$
Le moment d’inertie de la tige par rapport à l’axe passant par $G$ orthogonale au plan du mouvement est $I_G = \dfrac{1}{12}\,m\,(2\ell)^2 = \dfrac{1}{3}\,m\,\ell^2$, comme obtenu dans le sujet sur la géométrie des masses. Par le théorème de König, l’énergie cinétique est la somme de celle du centre de masse et celle du mouvement rotationnel relatif, donc
$$
T = \frac{1}{2}\,m\,v_G^2 + \frac{1}{2}\,I_G\,\dot{\vartheta}^2
= \frac{1}{2}\,m\,\dot{x}^2 + \frac{2}{3}\,m\,\ell^2\,\dot{\vartheta}^2 + m\,\ell\,\dot{x}\,\dot{\vartheta}\cos\vartheta .
$$
Les liaisons sont fixées, donc $T = T_2$ et la matrice cinétique est lue directement à partir des coefficients :
$$
\mathbb{A}(\vartheta) =
\begin{pmatrix}
m & m\,\ell\cos\vartheta \\[4pt]
m\,\ell\cos\vartheta & \dfrac{4}{3}\,m\,\ell^2
\end{pmatrix} .
$$
Son déterminant est $\dfrac{4}{3}\,m^2\,\ell^2 - m^2\,\ell^2\cos^2\vartheta$, ce qui est positif pour chaque $\vartheta$ parce que $\cos^2\vartheta \le 1 < \dfrac{4}{3}$, en accord avec le théorème sur la matrice cinétique.
:::

## Équations de Lagrange

:::richiamo{titolo="Théorème de Schwarz"}
Si une fonction de plusieurs variables a des dérivées secondaires continus sur un ensemble ouvert, alors les dérivées secondaires mixtes ne dépendent pas de l’ordre de dérivation. Voir le sujet sur les dérivées partiels et la différenciation de l’analyse mathématique 2.
:::

::::teorema{#equazioni-di-lagrange titolo="Équations de Lagrange"}
Considérer un système holonome avec $n$ degrés de liberté, avec des liaisons idéales, avec l’énergie cinétique $T$ exprimée dans les coordonnées de Lagrange $q_1, \dots, q_n$. Ensemble
$$
Q_h = \sum_{i=1}^{N} \vec{F}_i \cdot \frac{\partial P_i}{\partial q_h} ,
\qquad h = 1, \dots, n ,
$$
où $Q_h$ est la **Composante généralisée de la charge active** par rapport à la coordonnée $q_h$. Puis pendant le mouvement, les équations $n$
$$
\begin{cases}
\dfrac{d}{dt}\dfrac{\partial T}{\partial \dot{q}_1} - \dfrac{\partial T}{\partial q_1} = Q_1 \\[8pt]
\phantom{xxxx} \vdots \\[4pt]
\dfrac{d}{dt}\dfrac{\partial T}{\partial \dot{q}_n} - \dfrac{\partial T}{\partial q_n} = Q_n
\end{cases}
$$
Attendez. Le nombre d’équations est égal au nombre de degrés de liberté et les réactions des liaisons idéales n’apparaissent pas : pour écrire le mouvement, l’énergie cinétique et les forces actives sont donc suffisantes. Pour la tige avec un seul point d’arrêt sur un guide, avec le poids comme seule force, les deux équations sont obtenues en différenciant l’expression de $T$ déjà calculée.

:::dimostrazione
Dans la relation symbolique de dynamique, l’expression du déplacement virtuel $\delta P_i = \displaystyle\sum_h \frac{\partial P_i}{\partial q_h}\,\delta q_h$ est substituée et l’ordre des sommes est échangé :
$$
\sum_{h=1}^{n} \left[ \sum_{i=1}^{N} \vec{F}_i \cdot \frac{\partial P_i}{\partial q_h} - \sum_{i=1}^{N} m_i \vec{a}_i \cdot \frac{\partial P_i}{\partial q_h} \right] \delta q_h = 0 .
$$
Les incréments $\delta q_h$ sont arbitraires et indépendants, donc chaque coefficient de la somme est zéro, c’est-à-dire
$$
\sum_{i=1}^{N} m_i \vec{a}_i \cdot \frac{\partial P_i}{\partial q_h} = Q_h ,
\qquad h = 1, \dots, n .
$$
Il reste à reconnaître dans le côté gauche une expression construite avec l’énergie cinétique seule. De la formule de la vitesse dans les coordonnées de Lagrange, dans laquelle $\dfrac{\partial P_i}{\partial q_k}$ et $\dfrac{\partial P_i}{\partial t}$ dépendent de $q$ et de $t$ mais pas des vitesses généralisées, la différenciation par rapport à $\dot{q}_h$ donne
$$
\frac{\partial \vec{v}_i}{\partial \dot{q}_h} = \frac{\partial P_i}{\partial q_h} .
$$
La différenciation de $\dfrac{\partial P_i}{\partial q_h}$ par rapport au temps le long du mouvement et de $\vec{v}_i$ par rapport à $q_h$ donne les deux expressions
$$
\frac{d}{dt}\frac{\partial P_i}{\partial q_h} = \sum_{k=1}^{n} \frac{\partial^2 P_i}{\partial q_k \, \partial q_h}\,\dot{q}_k + \frac{\partial^2 P_i}{\partial t \, \partial q_h} ,
\qquad
\frac{\partial \vec{v}_i}{\partial q_h} = \sum_{k=1}^{n} \frac{\partial^2 P_i}{\partial q_h \, \partial q_k}\,\dot{q}_k + \frac{\partial^2 P_i}{\partial q_h \, \partial t} ,
$$
qui coïncident avec **Théorème de Schwarz**, étant donné que les deuxièmes dérivées mixtes sont égaux. Par conséquent
$$
\frac{d}{dt}\frac{\partial P_i}{\partial q_h} = \frac{\partial \vec{v}_i}{\partial q_h}
$$
Il tient aussi. Le produit $m_i \vec{v}_i \cdot \dfrac{\partial P_i}{\partial q_h}$ est désormais différencié en fonction du temps et le terme avec l’accélération est isolé :
$$
m_i \vec{a}_i \cdot \frac{\partial P_i}{\partial q_h}
= \frac{d}{dt}\left( m_i \vec{v}_i \cdot \frac{\partial P_i}{\partial q_h} \right) - m_i \vec{v}_i \cdot \frac{d}{dt}\frac{\partial P_i}{\partial q_h} .
$$
Dans le premier résumé $\dfrac{\partial P_i}{\partial q_h} = \dfrac{\partial \vec{v}_i}{\partial \dot{q}_h}$ est utilisé et dans le second $\dfrac{d}{dt}\dfrac{\partial P_i}{\partial q_h} = \dfrac{\partial \vec{v}_i}{\partial q_h}$, donc
$$
m_i \vec{a}_i \cdot \frac{\partial P_i}{\partial q_h}
= \frac{d}{dt}\frac{\partial}{\partial \dot{q}_h}\left( \frac{1}{2}\,m_i\,v_i^2 \right) - \frac{\partial}{\partial q_h}\left( \frac{1}{2}\,m_i\,v_i^2 \right) .
$$
La somme sur $i$ de $1$ à $N$ est prise. La somme des énergies cinétiques des points simples est l’énergie cinétique $T$ du système, d’où la gauche devient $\dfrac{d}{dt}\dfrac{\partial T}{\partial \dot{q}_h} - \dfrac{\partial T}{\partial q_h}$, et l’égalité avec $Q_h$ donne l’équation $h$-ème.
:::
::::

:::osservazione{#struttura-equazioni titolo="Forme normale et problème de Cauchy"}
Dans l’équation de l’indice $h$, la dérivée $\dfrac{d}{dt}\dfrac{\partial T}{\partial \dot{q}_h}$ produit les termes $\displaystyle\sum_k a_{hk}\,\ddot{q}_k$ et qui ne contiennent que $q$, $\dot{q}$ et $t$. Le système est donc écrit sous la forme suivante :
$$
\mathbb{A}(q, t)\,\ddot{q} = \vec{g}(q, \dot{q}, t) ,
$$
et puisque $\mathbb{A}$ est inversible par le théorème sur la matrice cinétique, il est résolu pour les accélérations :
$$
\ddot{q} = \mathbb{A}^{-1}(q, t)\,\vec{g}(q, \dot{q}, t) .
$$
Un système d’équations différentielles de second ordre de $n$ est ainsi obtenu, auquel s’applique l’existence et le théorème unique du problème de Cauchy : une fois la configuration $q(t_0)$ et les vitesses généralisées $\dot{q}(t_0)$ prescrites, le mouvement est déterminé. Cela justifie le fait qu’un système avec $n$ degrés de liberté nécessite des données initiales $2n$.
:::

## Forces conservatives et lagrangien

:::definizione{#lagrangiana titolo="Force conservative et lagrangien"}
La charge active est dite **conservative** lorsqu’il existe une fonction $U(q_1, \dots, q_n)$, appelée *potentiel*, telle que
$$
Q_h = \frac{\partial U}{\partial q_h} ,
\qquad h = 1, \dots, n .
$$
Dans ce cours de mécanique analytique, le potentiel est lié à la force par $\vec{F} = \operatorname{grad} U$ et l’énergie potentielle vaut $V = -U$. Pour le poids d’un solide de masse $m$ et de centre de masse $G$, on a $U = -m\,g\,y_G$. Pour un ressort de raideur $k$, de longueur $\ell$ et de longueur à vide $\ell_0$, on a $U = -\dfrac{1}{2}\,k\,(\ell - \ell_0)^2$. On définit alors le **lagrangien**
$$
\mathcal{L} = T + U = T - V ,
$$
Comme $U$ ne dépend pas des vitesses généralisées, les équations de Lagrange prennent la forme
$$
\frac{d}{dt}\frac{\partial \mathcal{L}}{\partial \dot{q}_h} - \frac{\partial \mathcal{L}}{\partial q_h} = 0 ,
\qquad h = 1, \dots, n .
$$
Le mouvement d’un système conservatif est donc déterminé par la fonction unique $\mathcal{L}$, et l’écriture de celle-ci réduit au calcul de $T$ et $U$ dans les coordonnées choisies.
:::

:::esempio{titolo="Pendule pesant"}
La tige uniforme $OA$, de masse $m$ et de longueur $\ell$, est articulée au point de départ $O$ par une articulation fixe lisse et tourne dans le plan vertical. Le système a un degré de liberté et l’angle $\vartheta$ entre la tige et la verticale vers le bas est pris comme la coordination lagrangien.

::struttura{nodi="O,0,0;A,1.2,-2.078" aste="O-A" vincoli="O,cerniera,90" tratteggi="0,0 0,-2.4" punti="0.6,-1.039,G,centre de masse" forze="0.6 -1.039,0,-0.85,mg" etichette="0.3,-1.08,ϑ" quote="O,A,ℓ,-0.55" titolo="Pendule pesant : la tige tourne autour de l’articulation fixe $O$ et la coordonnée de Lagrange est l’angle $\vartheta$"}

L’acte de mouvement est une rotation autour de l’axe fixe par $O$, donc, avec $I_O = \dfrac{1}{3}\,m\,\ell^2$,
$$
T = \frac{1}{2}\,I_O\,\dot{\vartheta}^2 = \frac{1}{6}\,m\,\ell^2\,\dot{\vartheta}^2 ,
\qquad
U = -m\,g\,y_G = \frac{1}{2}\,m\,g\,\ell\cos\vartheta .
$$
Les deux dérivées qui apparaissent dans l’équation sont calculés,
$$
\frac{d}{dt}\frac{\partial T}{\partial \dot{\vartheta}} = \frac{1}{3}\,m\,\ell^2\,\ddot{\vartheta} ,
\qquad
\frac{\partial T}{\partial \vartheta} = 0 ,
\qquad
Q_\vartheta = \frac{\partial U}{\partial \vartheta} = -\frac{1}{2}\,m\,g\,\ell\sin\vartheta ,
$$
et l’équation du mouvement s’avère être
$$
\frac{1}{3}\,m\,\ell^2\,\ddot{\vartheta} = -\frac{1}{2}\,m\,g\,\ell\sin\vartheta ,
\qquad \text{c’est-à-dire} \qquad
\ddot{\vartheta} = -\frac{3\,g}{2\,\ell}\sin\vartheta .
$$
L’équation coïncide avec celle du simple pendule de longueur $\dfrac{2}{3}\,\ell$, qui est la **longueur réduite** du pendule pesant, et elle coïncide avec la deuxième équation fondamentale écrite avec le pôle à l’articulation, $I_O\,\ddot{\vartheta} = M_O^{(e)}$, parce que le moment du poids par rapport à $O$ est $-\dfrac{1}{2}\,m\,g\,\ell\sin\vartheta$.
:::

:::osservazione{#sollecitazioni-mista titolo="Forces partiellement conservatives"}
Lorsque certaines forces actives admettent un potentiel et d’autres pas, la contribution conservatrice est séparée du reste par la mise en place
$$
Q_h = \frac{\partial U}{\partial q_h} + Q_h^{*} ,
$$
et les équations sont écrites avec le Lagrangien sur le côté gauche et la partie résiduelle sur le côté droit :
$$
\frac{d}{dt}\frac{\partial \mathcal{L}}{\partial \dot{q}_h} - \frac{\partial \mathcal{L}}{\partial q_h} = Q_h^{*} .
$$
La séparation est pratique car le poids et les ressorts, qui apparaissent dans presque tous les problèmes, donnent au potentiel $U$ avec un seul calcul de hauteurs et de longueurs, tandis que les composantes $Q_h^{*}$ des quelques forces restantes sont calculés à partir du travail virtuel.
:::

## Forces non conservatives et frottement visqueux

:::definizione{#dissipazione-rayleigh titolo="Fonction de dissipation de Rayleigh"}
Supposons que les résistances visqueuses $\vec{F}_i = -h_i\,\vec{v}_i$, avec $h_i > 0$, agissent sur certains points du système. On définit alors la **Fonction de dissipation de Rayleigh**
$$
\mathcal{D} = \frac{1}{2} \sum_{i=1}^{N} h_i\,v_i^2 ,
$$
est réglé, les composantes généralisées de ces forces sont obtenus en différenciant $\mathcal{D}$ par rapport aux vitesses généralisées :
$$
Q_h^{*} = -\frac{\partial \mathcal{D}}{\partial \dot{q}_h} .
$$
L’égalité découle de la définition de $Q_h^{*}$ et de l’identité $\dfrac{\partial \vec{v}_i}{\partial \dot{q}_h} = \dfrac{\partial P_i}{\partial q_h}$ prouvée pour les équations de Lagrange, puisque
$$
Q_h^{*} = \sum_i (-h_i \vec{v}_i) \cdot \frac{\partial P_i}{\partial q_h} = -\sum_i h_i \vec{v}_i \cdot \frac{\partial \vec{v}_i}{\partial \dot{q}_h} = -\frac{\partial}{\partial \dot{q}_h} \left( \frac{1}{2}\sum_i h_i v_i^2 \right) .
$$
La fonction $\mathcal{D}$ est calculée comme l’énergie cinétique, avec $h_i$ à la place de $m_i$, donc la résistance visqueuse entre dans les équations avec le même type de calcul déjà effectué pour $T$.
:::

:::esempio{titolo="Oscillateur soumis à une résistance visqueuse"}
Le point matériel $P$ de masse $m$ glisse sur un guide horizontal lisse, est relié au point fixe $O$ du guide par un ressort de longueur de repos constante $k$ et zéro et est immergé dans un fluide qui exerce la résistance $-h\,\vec{v}_P$. L’abscisse $x$ de $P$ est prise comme coordonnées de Lagrange.

::struttura{nodi="O,0,0;P,3.2,0" linee="-0.4,0 5,0;0,0 0.45,0.26 1.1,-0.26 1.75,0.26 2.4,-0.26 2.85,0 3.2,0" etichette="1.5,-0.45,k" forze="3.2 0,-1,0,-h v_P" quote="O,P,x,-0.62" titolo="Pointer sur un guide horizontal avec un ressort de résistance constante $k$ et visqueuse $-h\,\vec{v}_P$"}

L’énergie cinétique, le potentiel du ressort et la fonction de dissipation sont calculés :
$$
T = \frac{1}{2}\,m\,\dot{x}^2 ,
\qquad
U = -\frac{1}{2}\,k\,x^2 ,
\qquad
\mathcal{D} = \frac{1}{2}\,h\,\dot{x}^2 .
$$
L’équation de Lagrange avec la partie non conservatrice donne
$$
m\,\ddot{x} = -k\,x - h\,\dot{x} ,
\qquad \text{c’est-à-dire} \qquad
m\,\ddot{x} + h\,\dot{x} + k\,x = 0 ,
$$
qui est l’équation de l’oscillateur harmonique amorti étudié dans le sujet sur la dynamique du point matériel.
:::

## Intégrales premières du mouvement

La résolution des équations de Lagrange sous forme fermée est possible dans quelques cas, alors que les fonctions qui restent constantes le long du mouvement sont reconnues à partir de la structure du Lagrange et donnent des informations sur le mouvement sans intégration.

:::definizione{#momenti-cinetici titolo="Quantités de mouvement généralisées et coordonnées cycliques"}
La **quantité de mouvement généralisée** conjuguée à la coordonnée $q_h$ est la fonction
$$
p_h = \frac{\partial \mathcal{L}}{\partial \dot{q}_h} = \frac{\partial T}{\partial \dot{q}_h} .
$$
On dit que la coordonnée $q_h$ est **cyclique**, ou *absent*, lorsque le lagrangien ne dépend pas de $q_h$, c’est-à-dire lorsque $\dfrac{\partial \mathcal{L}}{\partial q_h} = 0$. Dans le cas d’un système de corps libre de traduire le long d’une direction fixe, la coordination qui mesure la translation est cyclique si les forces actives ont une composante nul dans cette direction, et la quantité de mouvement conjugué est l’élément de la quantité de mouvement le long de cette direction.
:::

:::teorema{#coordinata-ciclica titolo="Conservation de la quantité de mouvement généralisée"}
Si la coordonnée $q_h$ est cyclique, alors la quantité de mouvement cinétique conjuguée $p_h$ est constante le long de chaque mouvement du système. La conservation découle immédiatement de l’équation de l’indice $h$ de Lagrange, qui se réduit à $\dfrac{d p_h}{dt} = 0$. La constante $p_h$ est calculée à partir des données initiales et relie les vitesses généralisées entre elles, réduisant le nombre d’inconnus par un : dans un système à deux degrés de liberté avec une coordination cyclique, il reste à étudier une seule équation différentielle.
:::

::::teorema{#funzione-di-jacobi titolo="Intégrale généralisée de l’énergie"}
Considérons un système holonome soumis à des liaisons idéales et à des forces conservatives et posons
$$
\mathcal{H} = \sum_{h=1}^{n} \dot{q}_h\,\frac{\partial \mathcal{L}}{\partial \dot{q}_h} - \mathcal{L} ,
$$
une fonction appelée **Fonction Jacobi**. Au cours de tout mouvement
$$
\frac{d\mathcal{H}}{dt} = -\frac{\partial \mathcal{L}}{\partial t}
$$
donc si le Lagrangien ne dépend pas explicitement du temps la fonction Jacobi est constante. De plus, en termes des trois sommems de l’énergie cinétique,
$$
\mathcal{H} = T_2 - T_0 + V .
$$
La fonction Jacobi est donc une intégrale première également pour les systèmes à liaisons mobiles, à condition que le Lagrangien ne dépende pas explicitement du temps, comme cela se produit pour un guide qui tourne à vitesse angulaire constante, où l’énergie mécanique $T + V$ n’est pas conservée.

:::dimostrazione
$\mathcal{H}$ est différencié en fonction du temps écoulé le long du mouvement :
$$
\frac{d\mathcal{H}}{dt} = \sum_{h} \left( \ddot{q}_h\,\frac{\partial \mathcal{L}}{\partial \dot{q}_h} + \dot{q}_h\,\frac{d}{dt}\frac{\partial \mathcal{L}}{\partial \dot{q}_h} \right) - \sum_{h} \left( \frac{\partial \mathcal{L}}{\partial q_h}\,\dot{q}_h + \frac{\partial \mathcal{L}}{\partial \dot{q}_h}\,\ddot{q}_h \right) - \frac{\partial \mathcal{L}}{\partial t} .
$$
Les termes en $\ddot{q}_h$ s’annulent, donc
$$
\frac{d\mathcal{H}}{dt} = \sum_{h} \dot{q}_h \left( \frac{d}{dt}\frac{\partial \mathcal{L}}{\partial \dot{q}_h} - \frac{\partial \mathcal{L}}{\partial q_h} \right) - \frac{\partial \mathcal{L}}{\partial t} .
$$
Chaque crochet est zéro par les équations de Lagrange, donc $\dfrac{d\mathcal{H}}{dt} = -\dfrac{\partial \mathcal{L}}{\partial t}$ reste.

Pour la deuxième expression, on observe que $T_2$ est une forme quadratique dans les vitesses généralisées et $T_1$ linéaire, d’où le théorème d’Euler sur les fonctions homogènes
$$
\sum_{h} \dot{q}_h\,\frac{\partial T}{\partial \dot{q}_h} = 2\,T_2 + T_1 .
$$
Comme $U$ ne dépend pas des vitesses généralisées, on a $\dfrac{\partial \mathcal{L}}{\partial \dot{q}_h} = \dfrac{\partial T}{\partial \dot{q}_h}$ et donc
$$
\mathcal{H} = 2\,T_2 + T_1 - (T_2 + T_1 + T_0 + U) = T_2 - T_0 - U = T_2 - T_0 + V .
$$
:::
::::

:::osservazione{#conservazione-energia titolo="Liaisons fixes : conservation de l’énergie mécanique"}
Avec des liaisons fixes, l’énergie cinétique se réduit à $T_2$, donc $T_0 = 0$ et la fonction Jacobi coïncide avec l’énergie mécanique :
$$
\mathcal{H} = T + V = E .
$$
Si, en outre, le potentiel ne dépend pas du temps, le Lagrangien ne dépend pas explicitement du temps et l’énergie mécanique est constante. Ainsi, la conservation de l’énergie mécanique prouvée dans le sujet sur la dynamique des systèmes est récupérée de la seule structure des équations de Lagrange. L’intégrale d’énergie est celle utilisée dans les exercices avec un degré de liberté pour obtenir la vitesse dans une configuration prescrite sans intégrer l’équation du mouvement.
:::

:::esempio{titolo="Point sur un guide en rotation"}
Le point matériel $P$ de masse $m$ glisse sur un guide droit horizontal lisse, qui tourne avec une vitesse angulaire constante $\omega$ autour de l’axe vertical par son point $O$ ; un ressort de longueur de repos constante $k$ et zéro relie $P$ à $O$. La distance $r$ de $P$ par rapport à $O$ est prise comme coordonnées de Lagrange.

::struttura{nodi="O,0,0;P,2.4,0" linee="-3,0 3.4,0;0,0 0.34,0.24 0.82,-0.24 1.3,0.24 1.78,-0.24 2.12,0 2.4,0" coppie="-2 0,1,ω" etichette="1.1,-0.45,k" quote="O,P,r,-0.62" titolo="Guide tournant avec vitesse angulaire constante $\omega$ : la liaison se déplace, d’où l’énergie cinétique contient le terme $T_0$"}

Le guide est horizontal, d’où le poids est équilibré par la réaction du guide et ne fait aucun travail virtuel. La vitesse de $P$ a le composant $\dot{r}$ le long du guide et le composant $\omega\,r$ orthogonal à lui, donc
$$
T = \frac{1}{2}\,m\,\dot{r}^2 + \frac{1}{2}\,m\,\omega^2\,r^2 ,
\qquad
T_2 = \frac{1}{2}\,m\,\dot{r}^2 ,
\qquad
T_0 = \frac{1}{2}\,m\,\omega^2\,r^2 ,
$$
alors que le potentiel du ressort est $U = -\dfrac{1}{2}\,k\,r^2$. L’équation de Lagrange donne
$$
m\,\ddot{r} = m\,\omega^2\,r - k\,r ,
$$
où le terme $m\,\omega^2 r$ vient de $\dfrac{\partial T}{\partial r}$ et est interprété dans le référentiel mobile comme une force centrifuge. Le Lagrangien ne dépend pas explicitement du temps, d’où la fonction Jacobi
$$
\mathcal{H} = T_2 - T_0 + V = \frac{1}{2}\,m\,\dot{r}^2 - \frac{1}{2}\,m\,\omega^2\,r^2 + \frac{1}{2}\,k\,r^2
$$
reste **constante** au cours du mouvement, tandis que l’énergie mécanique $T + V$ augmente ou diminue car la liaison mobile exerce sur le point une force dont le travail est non nul.
:::

## Exemples à un et à deux degrés de liberté

:::esempio{titolo="Disque roulant sur un plan incliné"}
Le disque homogène de rouleaux de masse $m$ et de rayon $R$ sans glissement sur un plan incliné à un angle $\alpha$, dans le plan vertical. L’abscisse curviligne $s$ du centre $G$ le long du plan, mesurée vers le bas, est prise comme la coordination lagrangienne.

::struttura{poligoni="0,0 5,0 0,2.887" cerchi="2.132,2.580,0.8" punti="2.132,2.580,G,centre de masse;1.732,1.887,C,centre" frecce="2.132,2.580,3.431,1.830,s" etichette="3.85,0.25,α" titolo="Roulement du disque sans glissement : la liaison de roulement sans glissement laisse un seul degré de liberté"}

La liaison de roulement sans glissement pure relie la vitesse angulaire à la vitesse du centre par $|\dot{\varphi}| = \dfrac{\dot{s}}{R}$, comme obtenu dans le sujet sur la cinématique du solide indéformable. Le moment d’inertie du disque par rapport à l’axe passant par $G$ orthogonale au plan du mouvement est $I_G = \dfrac{1}{2}\,m\,R^2$, d’où le théorème de König
$$
T = \frac{1}{2}\,m\,\dot{s}^2 + \frac{1}{2} \cdot \frac{1}{2}\,m\,R^2 \cdot \frac{\dot{s}^2}{R^2} = \frac{3}{4}\,m\,\dot{s}^2 .
$$
Le centre descend par la hauteur $s\sin\alpha$, donc $U = -m\,g\,y_G = m\,g\,s\sin\alpha$ jusqu’à une constante additive, et l’équation de Lagrange donne
$$
\frac{3}{2}\,m\,\ddot{s} = m\,g\sin\alpha ,
\qquad \text{c’est-à-dire} \qquad
\ddot{s} = \frac{2}{3}\,g\sin\alpha .
$$
L’accélération est constante et inférieure à $g\sin\alpha$, ce qui est la valeur d’un point qui glisse sans frottement sur le même plan, car une partie de l’énergie entre dans le mouvement de rotation. La réaction de la liaison de roulement n’apparaît pas dans l’équation, bien que sa composante tangentielle soit différente de zéro : le point de contact a une vitesse zéro, d’où le travail virtuel de la réaction est zéro et la liaison est idéale.
:::

:::esempio{titolo="Pendule double"}
Les tiges uniformes $OA$ et $AB$, chacune de la masse $m$ et de la longueur $\ell$, sont reliées par une articulation lisse à $A$, tandis que $OA$ est articulée au point fixe $O$ ; le système se déplace dans le plan vertical. Les angles $\vartheta_1$ et $\vartheta_2$ que les deux tiges forment avec la verticale vers le bas sont pris comme coordonnées de Lagrange.

::struttura{nodi="O,0,0;A,0.761,-1.631;B,2.235,-2.663" aste="O-A;A-B" vincoli="O,cerniera,90" cerniere="A" tratteggi="0,0 0,-1.95;0.761,-1.631 0.761,-3.1" punti="0.38,-0.816,G_1,centre de masse;1.498,-2.147,G_2,centre de masse" etichette="0.16,-0.98,ϑ_1;0.95,-2.33,ϑ_2" titolo="Double pendule : deux degrés de liberté et matrice cinétique selon la configuration"}

La première tige tourne autour de l’axe fixe à travers $O$, d’où son énergie cinétique est $\dfrac{1}{6}\,m\,\ell^2\,\dot{\vartheta}_1^2$. Le centre de masse de la deuxième tige a la position et la vitesse
$$
G_2 - O = \left( \ell\sin\vartheta_1 + \frac{\ell}{2}\sin\vartheta_2 \right) \hat{\imath} - \left( \ell\cos\vartheta_1 + \frac{\ell}{2}\cos\vartheta_2 \right) \hat{\jmath} ,
\qquad
v_{G_2}^2 = \ell^2\,\dot{\vartheta}_1^2 + \frac{\ell^2}{4}\,\dot{\vartheta}_2^2 + \ell^2\,\dot{\vartheta}_1\,\dot{\vartheta}_2\cos(\vartheta_1 - \vartheta_2) ,
$$
et par le théorème de König, avec $I_{G_2} = \dfrac{1}{12}\,m\,\ell^2$, l’énergie cinétique totale s’avère être
$$
T = \frac{2}{3}\,m\,\ell^2\,\dot{\vartheta}_1^2 + \frac{1}{6}\,m\,\ell^2\,\dot{\vartheta}_2^2 + \frac{1}{2}\,m\,\ell^2\,\dot{\vartheta}_1\,\dot{\vartheta}_2\cos(\vartheta_1 - \vartheta_2) .
$$
Le potentiel du poids des deux tiges est
$$
U = -m\,g\,y_{G_1} - m\,g\,y_{G_2} = \frac{1}{2}\,m\,g\,\ell\,(3\cos\vartheta_1 + \cos\vartheta_2) ,
$$
et les deux équations Lagrange, divisées par $m\,\ell$, sont
$$
\begin{cases}
\dfrac{4}{3}\,\ell\,\ddot{\vartheta}_1 + \dfrac{1}{2}\,\ell\cos(\vartheta_1 - \vartheta_2)\,\ddot{\vartheta}_2 + \dfrac{1}{2}\,\ell\sin(\vartheta_1 - \vartheta_2)\,\dot{\vartheta}_2^2 + \dfrac{3}{2}\,g\sin\vartheta_1 = 0 \\[8pt]
\dfrac{1}{3}\,\ell\,\ddot{\vartheta}_2 + \dfrac{1}{2}\,\ell\cos(\vartheta_1 - \vartheta_2)\,\ddot{\vartheta}_1 - \dfrac{1}{2}\,\ell\sin(\vartheta_1 - \vartheta_2)\,\dot{\vartheta}_1^2 + \dfrac{1}{2}\,g\sin\vartheta_2 = 0
\end{cases}
$$
Les deux équations sont couplées à travers les termes $\cos(\vartheta_1 - \vartheta_2)$ et $\sin(\vartheta_1 - \vartheta_2)$, qui proviennent du terme mixte de l’énergie cinétique. Les liaisons sont fixes et la charge est conservative, donc l’énergie mécanique $E = T - U$ est une intégrale première du mouvement.
:::

## Apports de la méthode de Lagrange

:::osservazione{#confronto-cardinali titolo="Comparaison avec les équations fondamentales de la dynamique"}
Pour un système avec un degré de liberté, l’équation de Lagrange et la seconde équation fondamentale écrite avec un pôle approprié donnent la même équation de mouvement, comme on le voit dans le pendule pesant et dans le disque roulant. La différence est observée dans les systèmes de plusieurs corps : les équations fondamentales doivent être écrites pour chaque corps et contenir les réactions des articulations internes, qui sont ensuite éliminées, alors que les équations de Lagrange sont déjà aussi nombreuses que les degrés de liberté et ne contiennent pas ces réactions. La méthode de Lagrange ne fournit pas les réactions des liaisons idéales ; pour calculer une réaction, la liaison correspondante est supprimée, elle est remplacée par une force active inconnue et la force supplémentaire Le degré de liberté est utilisé, comme dans le sujet du travail virtuel et du potentiel, ou bien une équation fondamentale est écrite pour le corps concerné.
:::

:::attenzione
Les équations de Lagrange sous la forme démontrée supposent des liaisons holonomes et parfaites. Si le travail virtuel d’une réaction de liaison n’est pas nul, les réactions ne s’éliminent pas de la relation symbolique de la dynamique et ces équations ne sont pas valables.

Un disque qui glisse sur un guide rugueux est un exemple : le point de contact a une vitesse différente de zéro, la frottement cinétique a un composant opposé à cette vitesse et son travail virtuel est négatif. Dans ce cas, on traite le frottement comme une force active. On calcule sa composante généralisée $Q^{*}$ à partir du travail virtuel et on écrit les équations en faisant figurer les forces non conservatives au second membre.
:::
