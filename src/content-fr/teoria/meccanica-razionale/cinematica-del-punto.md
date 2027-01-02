---
titolo: "Cinématique du point matériel et mouvement relatif"
sommario: "Décrire la trajectoire, la vitesse et l’accélération d’un point matériel. Décomposer l’accélération en composantes tangentielle et normale, puis étudier la transformation des vitesses et des accélérations lors du passage d’un référentiel fixe à un référentiel mobile."
---

## Mouvement, trajectoire et loi horaire

:::definizione{#moto-di-un-punto titolo="Mouvement d’un point matériel, trajectoire et équations du mouvement"}
Fixons le référentiel $(O; x, y, z)$, dont les vecteurs unitaires $\hat{\imath}$, $\hat{\jmath}$ et $\hat{k}$ sont constants au cours du temps. Le **mouvement** d’un point matériel $P$ sur un intervalle de temps $I$ est l’application qui associe à chaque instant $t \in I$ la position de $P$, écrite comme la différence entre le point et l’origine
$$
P - O = x(t)\,\hat{\imath} + y(t)\,\hat{\jmath} + z(t)\,\hat{k} ,
$$
où $x$, $y$ et $z$ sont deux fois dérivables sur $I$. Les trois fonctions constituent les **équations du mouvement**. L’ensemble des positions occupées par $P$ est la **trajectoire**.

Les équations du mouvement fournissent deux informations distinctes. La trajectoire indique par quels points de l’espace passe $P$ et la loi de variation des coordonnées en fonction du temps permet de déterminer à quel instant $P$ passe par chacun de ces points. Deux points matériels qui décrivent le même cercle, l’un à vitesse constante et l’autre en ralentissant, ont la même trajectoire mais des mouvements différents.
:::

:::richiamo{titolo="Longueur d’une courbe régulière"}
Soit $\gamma : [a, b] \to \mathbb{R}^3$ de classe $C^1$ avec $\gamma'(\tau) \neq \vec{0}$ pour chaque $\tau \in [a, b]$. Puis la longueur de $\gamma$ est égale
$$
L = \int_a^b \big| \gamma'(\tau) \big|\,d\tau .
$$
Voir le chapitre sur les courbes et les intégrales curvilignes en Analyse 2.
:::

:::definizione{#ascissa-curvilinea titolo="Abscisse curviligne et loi horaire"}
Supposons que la trajectoire soit une courbe régulière. Choisissons un sens de parcours et un point $P_0$ comme origine des abscisses curvilignes. L’**abscisse curviligne** $s$ d’un point de la trajectoire est la longueur de l’arc qui va de $P_0$ à ce point, comptée positivement dans le sens choisi et négativement dans le sens opposé. Au cours du mouvement, l’abscisse curviligne devient une fonction du temps $s(t)$, appelée **loi horaire**. La position s’obtient en composant le paramétrage de la courbe avec la loi horaire.

La dérivée $\dot{s}$ est la **vitesse algébrique** du point matériel. Elle est positive lorsque $P$ avance dans le sens choisi le long de la trajectoire et négative lorsqu’il se déplace en sens inverse. Pour un point matériel qui parcourt un cercle de rayon $R$, si $\vartheta$ est l’angle au centre compté positivement dans le sens antihoraire, l’abscisse curviligne vaut $s = R\,\vartheta$, d’où $\dot{s} = R\,\dot{\vartheta}$.
:::

:::definizione{#velocita-e-accelerazione titolo="Vitesse et accélération"}
La **vitesse** et l’**accélération** de $P$ dans le référentiel $(O; x, y, z)$ sont respectivement les dérivées première et seconde du vecteur position.
$$
\vec{v}_P = \frac{d}{dt}(P - O) = \dot{x}\,\hat{\imath} + \dot{y}\,\hat{\jmath} + \dot{z}\,\hat{k} ,
\qquad
\vec{a}_P = \frac{d\vec{v}_P}{dt} = \ddot{x}\,\hat{\imath} + \ddot{y}\,\hat{\jmath} + \ddot{z}\,\hat{k} .
$$
Les vecteurs unitaires du repère étant constants, on dérive le vecteur position en dérivant chacune de ses composantes. La vitesse est mesurée en $\mathrm{m/s}$ et l’accélération en $\mathrm{m/s^2}$.

Les deux quantités sont utilisées dans toute la mécanique qui suit : la quantité de mouvement et l’énergie cinétique sont écrites avec $\vec{v}_P$, les équations de Newton et les équations fondamentales avec $\vec{a}_P$. Pour le mouvement plan avec $x = \ell\,\omega t$ et $y = \dfrac{1}{2}\,\ell\,\omega^2 t^2$, on obtient $\vec{v}_P = \ell\omega\,\hat{\imath} + \ell\omega^2 t\,\hat{\jmath}$ et $\vec{a}_P = \ell\omega^2\,\hat{\jmath}$, donc l’accélération est constante ; éliminant le temps entre les deux équations, la trajectoire s’avère être la parabole $y = \dfrac{x^2}{2\ell}$.

::grafico{curve="0.7*t,0.9+sin(0.9*t),0,4.5" vettori="0.7,1.68,1.56,2.37,vₚ;0,0,0.7,1.68,P − O" punti="0.7,1.68,pieno,P;2.24,1.16,pieno,Q" etichette="1.9,1.3,s" uguale=1 xmin=-0.4 xmax=3.6 ymin=-0.4 ymax=2.9 legenda=0 titolo="Le vecteur $P - O$ donne la position, la vitesse $\vec{v}_P$ est tangente à la trajectoire et $s$ est l’arc parcouru de $P$ à $Q$"}
:::

## Repère de Frenet et composantes de l’accélération<span id="triade-intrinsèque-et-éléments-de-laccélération"></span>

Les éléments cartésiens de la vitesse et de l’accélération dépendent du référentiel choisi. Le long de la trajectoire, il existe plutôt une triade de vecteurs unitaires qui ne dépend que de la courbe, et à son égard, l’accélération se divise en deux termes avec des significations différentes.

:::definizione{#terna-intrinseca titolo="Vecteurs unitaires tangent, normal et binormal"}
Que la trajectoire soit une courbe régulière paramétrée par la coordonnée de la longueur de l’arc $s$. Le **vecteur tangent unitaire** est
$$
\hat{t} = \frac{d}{ds}(P - O) ,
$$
et il a norme un, parce que la dérivée par rapport à la longueur de l’arc de la coordonnée d’une courbe paramétrisée par la longueur de l’arc est un vecteur unitaire. Comme $\hat{t} \cdot \hat{t} = 1$, la différenciation par rapport à $s$ obtient $\hat{t} \cdot \dfrac{d\hat{t}}{ds} = 0$, donc $\dfrac{d\hat{t}}{ds}$ est orthogonale à $\hat{t}$. Aux points où ce vecteur n’est pas zéro, on se fixe
$$
\frac{d\hat{t}}{ds} = \frac{1}{\rho}\,\hat{n} ,
$$
où $\hat{n}$ est le **vecteur normal unité**, de norme un, et $\rho > 0$ est le **rayon de courbure** de la trajectoire au point considéré ; son $\dfrac{1}{\rho}$ réciproque est le **courbure**. Le **vecteur binormal unité** est $\hat{b} = \hat{t} \wedge \hat{n}$, et le triade $(\hat{t}, \hat{n}, \hat{b})$ est le **triade intrinsèque**.

Le rayon de courbure mesure la distance entre la trajectoire et la droite. Le vecteur normal unitaire est orienté vers la concavité de la courbe. Le cercle de centre $C = P + \rho\,\hat{n}$ et de rayon $\rho$, appelé cercle osculateur, est celui qui approche le mieux la trajectoire au voisinage de $P$. Pour une droite $\hat{t}$ est constante, donc $\dfrac{d\hat{t}}{ds} = \vec{0}$ et la courbure est zéro ; pour un cercle de rayon $R$, le rayon de courbure est égal à $R$ à chaque point.

::grafico{curve="t,0.8*t*t,-1.5,1.5;-0.32+1.31*cos(t),1.23+1.31*sin(t),0,6.29" vettori="0.5,0.2,1.2,0.76;0.5,0.2,0.16,0.63" segmenti="0.5,0.2,-0.32,1.23" punti="0.5,0.2,pieno,P;-0.32,1.23,pieno,C" etichette="1.16,0.5,t;0.05,0.52,n;-0.62,0.92,ρ" uguale=1 xmin=-1.9 xmax=1.9 ymin=-0.35 ymax=2.75 legenda=0 titolo="Vecteur tangent unitaire $\hat{t}$, vecteur normal unitaire $\hat{n}$ et cercle osculateur de centre $C$ et de rayon $\rho$"}
:::

::::teorema{#componenti-intrinseche titolo="Composants Tangentiels et normaux de l’accélération"}
Que le mouvement de $P$ soit de classe $C^2$, avec $\vec{v}_P \neq \vec{0}$ et avec un rayon de courbure $\rho$ au point occupé à l’instant considéré. Alors
$$
\vec{v}_P = \dot{s}\,\hat{t} ,
\qquad
\vec{a}_P = \ddot{s}\,\hat{t} + \frac{\dot{s}^2}{\rho}\,\hat{n} .
$$
Les deux composants sont appelés **accélération tangentielle** $a_t = \ddot{s}$ et **accélération normale**, ou accélération centripète, $a_n = \dfrac{\dot{s}^2}{\rho}$ ; le composant le long de $\hat{b}$ est nul, d’où l’accélération appartient toujours au plan de $\hat{t}$ et $\hat{n}$.

Cette décomposition distingue deux effets. Le terme $a_t$ mesure la variation de la norme de la vitesse et $a_n$ mesure le changement de direction. Comme $a_n \ge 0$, l’accélération pointe toujours vers le côté concave de la trajectoire. Dans un mouvement rectiligne on a $\dfrac{1}{\rho} = 0$, donc $\vec{a}_P = \ddot{s}\,\hat{t}$ et il est parallèle à la vitesse ; dans un mouvement avec la constante $|\vec{v}_P|$, on a $\ddot{s} = 0$, donc $\vec{a}_P = \dfrac{\dot{s}^2}{\rho}\,\hat{n}$ et il est orthogonal à la vitesse.

::grafico{curve="t,0.35*t*t,-1,2.4" vettori="1,0.35,1.07,2.35;1,0.35,1.98,1.04;1,0.35,0.08,1.66" segmenti="1.98,1.04,1.07,2.35;0.08,1.66,1.07,2.35" punti="1,0.35,pieno,P" etichette="1.18,1.85,a;1.62,0.55,aₜ;0.08,1.28,aₙ" uguale=1 xmin=-1.3 xmax=2.7 ymin=-0.4 ymax=2.8 legenda=0 titolo="L’accélération se décompose en $a_t\,\hat{t}$, qui modifie la norme de la vitesse, et en $a_n\,\hat{n}$, qui en modifie la direction"}

:::dimostrazione
Écrire la position en fonction de la abscisse curviligne et la abscisse curviligne en fonction du temps. Par la règle de la chaîne
$$
\vec{v}_P = \frac{d}{dt}(P - O) = \frac{d}{ds}(P - O)\,\dot{s} = \dot{s}\,\hat{t} ,
$$
et c’est la première égalité. La différenciation une fois de plus en ce qui concerne le temps obtenu
$$
\vec{a}_P = \frac{d}{dt}\big( \dot{s}\,\hat{t} \big) = \ddot{s}\,\hat{t} + \dot{s}\,\frac{d\hat{t}}{dt} .
$$
Le vecteur tangent unitaire dépend du temps par $s$, donc $\dfrac{d\hat{t}}{dt} = \dfrac{d\hat{t}}{ds}\,\dot{s}$, et par la définition du vecteur normal unitaire $\dfrac{d\hat{t}}{ds} = \dfrac{1}{\rho}\,\hat{n}$. La substitution d’un a
$$
\vec{a}_P = \ddot{s}\,\hat{t} + \frac{\dot{s}^2}{\rho}\,\hat{n} ,
$$
qui est la deuxième égalité.
:::
::::

::::teorema{#formula-raggio-curvatura titolo="Rayon de courbure de la vitesse et de l’accélération"}
Que le mouvement de $P$ soit telle que $\vec{v}_P \wedge \vec{a}_P \neq \vec{0}$ soit considérée en ce moment. Alors
$$
a_t = \frac{\vec{v}_P \cdot \vec{a}_P}{|\vec{v}_P|} ,
\qquad
a_n = \frac{|\vec{v}_P \wedge \vec{a}_P|}{|\vec{v}_P|} ,
\qquad
\rho = \frac{|\vec{v}_P|^3}{|\vec{v}_P \wedge \vec{a}_P|} .
$$
Les trois formules permettent de calculer les composants intrinsèques et le rayon de courbure à partir des composants cartésiens du mouvement seul, sans déterminer la coordination de la longueur de l’arc en premier. Pour le mouvement du plan avec $x = v_0 t$ et $y = -\dfrac{1}{2}\,g t^2$, on a $\vec{v}_P \wedge \vec{a}_P = -v_0 g\,\hat{k}$ et $|\vec{v}_P| = \sqrt{v_0^2 + g^2t^2}$, donc
$$
\rho = \frac{\big( v_0^2 + g^2t^2 \big)^{\frac{3}{2}}}{v_0\,g} ,
$$
qui, à l’instant $t = 0$, est égal à $\dfrac{v_0^2}{g}$.

:::dimostrazione
Par le théorème sur les composants intrinsèques de l’accélération on a $\vec{v}_P = \dot{s}\,\hat{t}$, donc $|\vec{v}_P| = |\dot{s}|$. Le produit scalaire de la vitesse et de l’accélération est égal
$$
\vec{v}_P \cdot \vec{a}_P = \dot{s}\,\hat{t} \cdot \left( \ddot{s}\,\hat{t} + \frac{\dot{s}^2}{\rho}\,\hat{n} \right) = \dot{s}\,\ddot{s} ,
$$
depuis $\hat{t} \cdot \hat{t} = 1$ et $\hat{t} \cdot \hat{n} = 0$ ; en divisant par $|\vec{v}_P| = |\dot{s}|$, on obtient $\ddot{s}$ jusqu’au signe de $\dot{s}$, et avec la direction de voyage choisie de sorte que $\dot{s} > 0$ on ait la première formule. Le produit vectoriel vaut
$$
\vec{v}_P \wedge \vec{a}_P = \dot{s}\,\hat{t} \wedge \left( \ddot{s}\,\hat{t} + \frac{\dot{s}^2}{\rho}\,\hat{n} \right) = \frac{\dot{s}^3}{\rho}\,\hat{b} ,
$$
parce que $\hat{t} \wedge \hat{t} = \vec{0}$ et $\hat{t} \wedge \hat{n} = \hat{b}$. En prenant les normes on obtient $|\vec{v}_P \wedge \vec{a}_P| = \dfrac{|\dot{s}|^3}{\rho}$, d’où il suit la troisième formule, en divisant par $|\vec{v}_P|^3 = |\dot{s}|^3$, et la seconde, en divisant par $|\vec{v}_P| = |\dot{s}|$.
:::
::::

:::attenzione
Un mouvement avec une norme constante de la vitesse n’a aucune accélération que si la trajectoire est une droite. Dans le mouvement circulaire uniforme du rayon $R$ et de la vitesse angulaire $\omega$ on a la constante $|\vec{v}_P| = R\,\omega$, donc $a_t = 0$ ; le rayon de courbure est égal à $R$, donc
$$
|\vec{a}_P| = a_n = \frac{(R\omega)^2}{R} = R\,\omega^2 \neq 0 .
$$
L’accélération est dirigée vers le centre et change la direction de la vitesse sans changer sa norme.
:::

## Mouvements plans en coordonnées polaires

Lorsque la trajectoire est plane et que le problème a une symétrie par rapport à un point, comme dans les mouvements centraux ou pour les particules contraintes à un guide rotatif, il est pratique de résoudre la vitesse et l’accélération le long de la direction du rayon et le long de la direction orthogonale.

:::definizione{#coordinate-polari titolo="Coordonnées polaires, vecteur unitaire radial et vecteur unitaire transversale"}
Que le mouvement soit contenu dans le plan $Oxy$ et que $P \neq O$. Réglez $r = |P - O| > 0$ et soit $\vartheta$ être l’angle que $P - O$ forme avec l’axe $x$, mesuré dans le sens antihoraire, de sorte que $P - O = r\,\hat{u}_r$ avec
$$
\hat{u}_r = \cos\vartheta\,\hat{\imath} + \sin\vartheta\,\hat{\jmath} ,
\qquad
\hat{u}_\vartheta = -\sin\vartheta\,\hat{\imath} + \cos\vartheta\,\hat{\jmath} .
$$
L’**vecteur unitaire radial** $\hat{u}_r$ a la direction et l’orientation de l’$P - O$ ; l’**vecteur unitaire orthoradial** $\hat{u}_\vartheta$ est obtenu par rotation $\hat{u}_r$ par $\dfrac{\pi}{2}$ dans le sens antihoraire, d’où la paire $(\hat{u}_r, \hat{u}_\vartheta)$ est orthonormale. Le long du mouvement, l’angle dépend du temps, donc les deux vecteurs unitaires changent de direction et leurs dérivées sont égaux
$$
\dot{\hat{u}}_r = \dot{\vartheta}\,\hat{u}_\vartheta ,
\qquad
\dot{\hat{u}}_\vartheta = -\,\dot{\vartheta}\,\hat{u}_r ,
$$
comme un contrôle en différenciant par rapport au temps les deux expressions écrites ci-dessus. Ces dérivées sont la raison pour laquelle les formules pour la vitesse et l’accélération en coordonnées polaires contiennent des termes qui n’apparaissent pas dans les coordonnées cartésiennes.

::struttura{nodi="O,0,0;P,2.01,1.41" punti="0,0;2.01,1.41" linee="0,0 2.01,1.41;0.7,0.0 0.7,0.05 0.69,0.11 0.68,0.16 0.67,0.21 0.65,0.26 0.63,0.31 0.6,0.36 0.57,0.4" frecce="0,0,3.2,0,x;0,0,0,2.6,y;2.01,1.41,2.83,1.98,u_r;2.01,1.41,1.44,2.23,u_ϑ" etichette="1.0,0.85,r;0.82,0.14,ϑ" riferimento=0 titolo="Coordonnées polaires dans le plan : le vecteur $\hat{u}_r$ de l’unité radiale a la direction de $P - O$, le vecteur $\hat{u}_\vartheta$ de l’unité transversale est tourné dans le sens antihoraire $\dfrac{\pi}{2}$."}
:::

::::teorema{#velocita-accelerazione-polari titolo="Vitesse et accélération en coordonnées polaires"}
Laisser le mouvement de $P$ être plan, de classe $C^2$, avec $r(t) > 0$. Alors
$$
\vec{v}_P = \dot{r}\,\hat{u}_r + r\,\dot{\vartheta}\,\hat{u}_\vartheta ,
\qquad
\vec{a}_P = \big( \ddot{r} - r\,\dot{\vartheta}^2 \big)\,\hat{u}_r + \big( r\,\ddot{\vartheta} + 2\,\dot{r}\,\dot{\vartheta} \big)\,\hat{u}_\vartheta .
$$
Les composants sont appelés vitesse radiale $\dot{r}$ et vitesse transversale $r\dot{\vartheta}$, accélération radiale $\ddot{r} - r\dot{\vartheta}^2$ et accélération transversale $r\ddot{\vartheta} + 2\dot{r}\dot{\vartheta}$. Le terme $-r\dot{\vartheta}^2$ est l’accélération centripète du mouvement circulaire et le terme $2\dot{r}\dot{\vartheta}$ est le terme Coriolis, qui apparaît chaque fois que la particule s’éloigne du centre pendant que le rayon tourne.

Pour une particule qui se déplace sur un guide droit tournant, avec $r = u t$ et $\vartheta = \omega t$, on obtient $\vec{v}_P = u\,\hat{u}_r + u\omega t\,\hat{u}_\vartheta$ et $\vec{a}_P = -u\omega^2 t\,\hat{u}_r + 2u\omega\,\hat{u}_\vartheta$, d’où l’accélération a un composant transversal constant même si la particule se déplace avec un mouvement uniforme le long du guide.

:::dimostrazione
Commencez par $P - O = r\,\hat{u}_r$ et différenciez en fonction du temps le produit de la fonction $r$ et le vecteur unitaire $\hat{u}_r$ :
$$
\vec{v}_P = \dot{r}\,\hat{u}_r + r\,\dot{\hat{u}}_r = \dot{r}\,\hat{u}_r + r\,\dot{\vartheta}\,\hat{u}_\vartheta ,
$$
où la dérivée $\dot{\hat{u}}_r = \dot{\vartheta}\,\hat{u}_\vartheta$ a été utilisé. La différenciation d’une deuxième fois
$$
\begin{aligned}
\vec{a}_P &= \ddot{r}\,\hat{u}_r + \dot{r}\,\dot{\hat{u}}_r + \dot{r}\,\dot{\vartheta}\,\hat{u}_\vartheta + r\,\ddot{\vartheta}\,\hat{u}_\vartheta + r\,\dot{\vartheta}\,\dot{\hat{u}}_\vartheta \\[6pt]
&= \ddot{r}\,\hat{u}_r + \dot{r}\,\dot{\vartheta}\,\hat{u}_\vartheta + \dot{r}\,\dot{\vartheta}\,\hat{u}_\vartheta + r\,\ddot{\vartheta}\,\hat{u}_\vartheta - r\,\dot{\vartheta}^2\,\hat{u}_r \\[6pt]
&= \big( \ddot{r} - r\,\dot{\vartheta}^2 \big)\,\hat{u}_r + \big( r\,\ddot{\vartheta} + 2\,\dot{r}\,\dot{\vartheta} \big)\,\hat{u}_\vartheta ,
\end{aligned}
$$
où, à la deuxième droite, les dérivées des deux vecteurs unitaires ont été substitués et, dans la troisième, les termes le long de $\hat{u}_r$ et le long de $\hat{u}_\vartheta$ ont été collectés.
:::
::::

:::definizione{#velocita-areolare titolo="Vitesse aréolaire"}
Supposons que $P$ ait un mouvement plan et notons $A(t)$ l’aire balayée par le segment $OP$ entre l’instant initial et l’instant $t$. La **vitesse aréolaire** par rapport au pôle $O$ vaut
$$
\frac{dA}{dt} = \frac{1}{2}\,\big| (P - O) \wedge \vec{v}_P \big| = \frac{1}{2}\,r^2\,\big| \dot{\vartheta} \big| ,
$$
On obtient la deuxième égalité en remplaçant $P - O = r\,\hat{u}_r$ et en utilisant l’expression polaire de la vitesse, puisque $\hat{u}_r \wedge \hat{u}_r = \vec{0}$ et $\hat{u}_r \wedge \hat{u}_\vartheta = \hat{k}$. L’aire balayée dans un court intervalle est celle du triangle avec les sommets $O$, $P(t)$ et $P(t + \Delta t)$, qui est égale à $\dfrac{1}{2}\,|(P - O) \wedge \Delta P|$ jusqu’à infinitésimaux d’ordre supérieur.

La vitesse aréolaire mesure la vitesse de balayage du vecteur de position, donc elle est grande là où la particule est loin du pôle et tourne rapidement. Pour le mouvement circulaire uniforme du rayon $R$ et de la vitesse angulaire $\omega$, il est égal à $\dfrac{1}{2}\,R^2\omega$, constante.

::struttura{nodi="O,0,0;P,2.27,0.92;Q,2.01,1.41" punti="0,0;2.27,0.92;2.01,1.41" poligoni="0,0 2.27,0.92 2.01,1.41" linee="1.73,1.73 1.83,1.63 1.93,1.51 2.02,1.39 2.11,1.25 2.18,1.11 2.25,0.96 2.3,0.81 2.35,0.65 2.39,0.49 2.42,0.33" frecce="0,0,3.2,0,x;0,0,0,2.6,y" etichette="1.3,0.72,ΔA" riferimento=0 titolo="Superficie balayée par le segment $OP$ entre deux instants à proximité : la vitesse aréolaire est égale à $\dfrac{1}{2}\,r^2\,\dot{\vartheta}$"}
:::

:::osservazione{#accelerazione-trasversa titolo="Accélération transversale et vitesse aréolaire"}
De l’expression polaire de l’accélération suit l’identité
$$
r\,\ddot{\vartheta} + 2\,\dot{r}\,\dot{\vartheta} = \frac{1}{r}\,\frac{d}{dt}\big( r^2\,\dot{\vartheta} \big) ,
$$
qui est vérifié en différenciant le produit sur la droite. Comme $r > 0$, l’accélération transversale est nulle à chaque instant si et seulement si $r^2\dot{\vartheta}$ est constante, c’est-à-dire si et seulement si la vitesse aréolaire est constante. Cette équivalence est le contenu cinématique de la seconde loi de Kepler et elle sera utilisée dans l’étude des mouvements centraux, dans le sujet sur la dynamique d’une particule.
:::

## Mouvements usuels

:::esempio{#moto-rettilineo-uniformemente-accelerato titolo="Mouvement rectiligne uniformément accéléré"}
La trajectoire est une droite, qui est prise comme axe $x$, et l’accélération est constante, $\ddot{x} = a_0$. Intégration deux fois avec les données initiales $x(0) = x_0$ et $\dot{x}(0) = v_0$ on obtient
$$
\dot{x}(t) = v_0 + a_0 t ,
\qquad
x(t) = x_0 + v_0 t + \frac{1}{2}\,a_0 t^2 ,
$$
et, éliminant le temps entre les deux, la relation $\dot{x}^2 = v_0^2 + 2\,a_0\,(x - x_0)$. Le rayon de courbure est infini, donc $a_n = 0$ et l’accélération est tangente.
:::

:::definizione{#moto-armonico titolo="Mouvement harmonique simple"}
Une particule se déplace avec **mouvement harmonique simple** de pulsation $\omega > 0$ le long de l’axe $x$ lorsque
$$
\ddot{x} = -\,\omega^2 x .
$$
La solution générale de cette équation différentielle linéaire du second ordre est $x(t) = A\cos(\omega t + \varphi)$, avec $A \ge 0$ les **amplitude** et $\varphi$ les **phase initiale** ; le mouvement est périodique avec **période** $T = \dfrac{2\pi}{\omega}$ et la fréquence $\nu = \dfrac{1}{T}$. À partir des données initiales $x(0) = x_0$ et $\dot{x}(0) = v_0$ on obtient
$$
A = \sqrt{x_0^2 + \frac{v_0^2}{\omega^2}} ,
$$
Les normes maximales de la vitesse et de l’accélération valent respectivement $A\omega$ et $A\omega^2$.

Le simple mouvement harmonique décrit les oscillations d’une particule attachée à un ressort et, plus généralement, les petites oscillations d’un système autour d’une configuration d’équilibre stable, comme on le voit dans le sujet sur l’équilibre, la stabilité et les petites oscillations.

::grafico{f="2*cos(1.5*x-0.6)" segmenti="0,2,9,2;0,-2,9,-2;0.4,0,0.4,2;4.59,0,4.59,2" etichette="2.2,0.3,T;8.2,2.25,A;7.9,-2.5,−A" xmin=0 xmax=9 ymin=-2.7 ymax=2.7 nomi="t,x" legenda=0 titolo="Mouvement harmonique simple avec amplitude $A$ et période $T = \dfrac{2\pi}{\omega}$"}
:::

:::esempio{#moto-circolare titolo="Mouvement circulaire"}
La particule circule le long du cercle avec le centre $O$ et le rayon $R$ dans le plan $Oxy$, donc les coordonnées polaires $r = R$ sont constantes et la seule coordonnée qui varie est $\vartheta(t)$. De la formule en coordonnées polaires, avec $\dot{r} = \ddot{r} = 0$,
$$
\vec{v}_P = R\,\dot{\vartheta}\,\hat{u}_\vartheta ,
\qquad
\vec{a}_P = -R\,\dot{\vartheta}^2\,\hat{u}_r + R\,\ddot{\vartheta}\,\hat{u}_\vartheta .
$$
La vitesse est tangente au cercle, donc $\hat{u}_\vartheta = \hat{t}$ si $\dot{\vartheta} > 0$ et $-\hat{u}_r = \hat{n}$ ; la comparaison avec les composants intrinsèques donne $a_t = R\ddot{\vartheta}$ et $a_n = R\dot{\vartheta}^2$, en accord avec $\rho = R$ et $\dot{s} = R\dot{\vartheta}$. Le mouvement est uniforme lorsque $\dot{\vartheta} = \omega$ est constant, et dans ce cas l’accélération est égale à $-R\omega^2\,\hat{u}_r$.
:::

:::esempio{#moto-elicoidale titolo="Mouvement hélicoïdal"}
La particule se déplace le long de l’hélice circulaire du rayon $R$ et de la hauteur $2\pi h$ :
$$
P - O = R\cos(\omega t)\,\hat{\imath} + R\sin(\omega t)\,\hat{\jmath} + h\,\omega t\,\hat{k} .
$$
La différenciation obtient $\vec{v}_P = \omega\big( -R\sin(\omega t)\,\hat{\imath} + R\cos(\omega t)\,\hat{\jmath} + h\,\hat{k} \big)$ et $\vec{a}_P = -R\omega^2 \big( \cos(\omega t)\,\hat{\imath} + \sin(\omega t)\,\hat{\jmath} \big)$, donc
$$
|\vec{v}_P| = \omega\sqrt{R^2 + h^2} ,
\qquad
s(t) = \omega t \sqrt{R^2 + h^2} ,
\qquad
\rho = \frac{R^2 + h^2}{R} .
$$
La norme de la vitesse est constante, donc $a_t = 0$ et l’accélération est purement normale, dirigée vers l’axe de l’hélice et de norme $R\omega^2$. Le rayon de courbure est supérieur à $R$ et dépend uniquement de la géométrie de l’hélice, et non de la loi horaire avec laquelle elle est parcourue.
:::

## Référentiel mobile et dérivée d’un vecteur

Une particule liaison à un guide qui tourne, ou observé à partir d’une plate-forme en mouvement, est décrite plus facilement dans le référentiel qui se déplace avec la liaison. Pour comparer les deux descriptions, il faut savoir comment la dérivée d’un vecteur change quand le référentiel est modifié.

:::definizione{#riferimento-mobile titolo="Référentiel fixe et référentiel mobile"}
Le repère $(O; x, y, z)$ de vecteurs unitaires constants $\hat{\imath}$, $\hat{\jmath}$ et $\hat{k}$ constitue le **référentiel fixe**. Un repère $(\Omega; \xi, \eta, \zeta)$ dont l’origine $\Omega$ et les vecteurs unitaires $\hat{e}_1(t)$, $\hat{e}_2(t)$ et $\hat{e}_3(t)$ varient avec le temps tout en conservant une base orthonormée est un **référentiel mobile**. La position d’un point $P$ se décompose sous la forme
$$
P - O = (\Omega - O) + (P - \Omega) ,
$$
où $\Omega - O$ décrit le mouvement de l’origine mobile et $P - \Omega = \xi\,\hat{e}_1 + \eta\,\hat{e}_2 + \zeta\,\hat{e}_3$ la position de $P$ dans le référentiel mobile.

Les coordonnées $\xi$, $\eta$ et $\zeta$ sont celles que mesure un observateur lié au référentiel mobile. Les dérivées de $\xi$, $\eta$ et $\zeta$ décrivent donc le mouvement de $P$ pour cet observateur et celles de $x$, $y$ et $z$ le décrivent pour l’observateur fixe. Les théorèmes suivants établissent le lien entre ces deux mouvements.

::struttura{nodi="O,0,0;Ω,2.6,1.1;P,4.3,2.5" punti="0,0;2.6,1.1;4.3,2.5" frecce="0,0,1.5,0,x;0,0,0,1.5,y;2.6,1.1,3.8,1.5,ξ;2.6,1.1,2.2,2.3,η;0,0,2.6,1.1;2.6,1.1,4.3,2.5;0,0,4.3,2.5" etichette="1.25,0.28,Ω − O;3.05,2.05,P − Ω;1.75,1.2,P − O" riferimento=0 titolo="Référentiel fixe avec origine $O$ et référentiel mobile avec origine $\Omega$ : la position de $P$ se divise en $(\Omega - O) + (P - \Omega)$"}
:::

::::teorema{#formule-di-poisson titolo="Vitesse angulaire d’un référentiel mobile"}
Soit $\hat{e}_1(t)$, $\hat{e}_2(t)$, $\hat{e}_3(t)$ soit les vecteurs unitaires d’un référentiel mobile, différentiable et orthonormé à chaque instant. Il existe ensuite un seul et même vecteur $\vec{\omega}(t)$, appelé la **vitesse angulaire** du référentiel mobile, tel que
$$
\dot{\hat{e}}_h = \vec{\omega} \wedge \hat{e}_h ,
\qquad h = 1, 2, 3 ,
$$
les égalités connues sous le nom de **Formules de Poisson**.

Le théorème réduit les neuf dérivées des vecteurs d’unité mobile à trois nombres, les composantes de $\vec{\omega}$. Dans le plan, le référentiel mobile tourne autour de l’axe $z$ par un angle $\vartheta(t)$, puis $\vec{\omega} = \dot{\vartheta}\,\hat{k}$. Le même vecteur $\vec{\omega}$ est la vitesse angulaire du solide indéformable attaché à la triade mobile, comme on le voit dans le sujet sur la cinématique d’un solide indéformable.

:::dimostrazione
Ecrivez chaque dérivée dans la base mobile, $\dot{\hat{e}}_h = \displaystyle\sum_{k=1}^{3} a_{kh}\,\hat{e}_k$ avec $a_{kh} = \dot{\hat{e}}_h \cdot \hat{e}_k$. De l’orthonormalité des conditions $\hat{e}_h \cdot \hat{e}_k = \delta_{hk}$, qui différencient par rapport au temps, on obtient
$$
\dot{\hat{e}}_h \cdot \hat{e}_k + \hat{e}_h \cdot \dot{\hat{e}}_k = 0 ,
\qquad \text{c’est-à-dire} \qquad
a_{kh} + a_{hk} = 0 ,
$$
par conséquent, la matrice des coefficients est symétrique par symétrie de biais et ses entrées diagonales sont nulles. Trois coefficients indépendants restent à appliquer, appelés
$$
\omega_1 = a_{32} , \qquad \omega_2 = a_{13} , \qquad \omega_3 = a_{21} ,
$$
et un ensemble $\vec{\omega} = \omega_1\,\hat{e}_1 + \omega_2\,\hat{e}_2 + \omega_3\,\hat{e}_3$. Avec ce choix on calcule
$$
\vec{\omega} \wedge \hat{e}_1 = \omega_2\,(\hat{e}_2 \wedge \hat{e}_1) + \omega_3\,(\hat{e}_3 \wedge \hat{e}_1) = \omega_3\,\hat{e}_2 - \omega_2\,\hat{e}_3 ,
$$
alors que les deux vecteurs coïncident avec la symétrie de la broche $\dot{\hat{e}}_1 = a_{21}\,\hat{e}_2 + a_{31}\,\hat{e}_3 = \omega_3\,\hat{e}_2 - \omega_2\,\hat{e}_3$. De la même manière, les parités pour $\hat{e}_2$ et pour $\hat{e}_3$ sont vérifiées. Enfin, si $\vec{\omega}\,'$ satisfait également aux trois égalités, alors $(\vec{\omega} - \vec{\omega}\,') \wedge \hat{e}_h = \vec{0}$ pour $h = 1, 2, 3$, donc le vecteur $\vec{\omega} - \vec{\omega}\,'$ est parallèle à trois directions linéairement indépendantes ; par conséquent, il est zéro et la vitesse angulaire est unique.
:::
::::

::::teorema{#derivata-relativa titolo="Dérivée d’un vecteur dans les deux référentiels"}
Soit $\vec{u}(t)$ un vecteur et laissez $u_1$, $u_2$, $u_3$ être ses composantes dans la base mobile, de sorte que $\vec{u} = u_1\hat{e}_1 + u_2\hat{e}_2 + u_3\hat{e}_3$. La **dérivée relative** de $\vec{u}$ est le vecteur
$$
\frac{d^{*}\vec{u}}{dt} = \dot{u}_1\,\hat{e}_1 + \dot{u}_2\,\hat{e}_2 + \dot{u}_3\,\hat{e}_3 ,
$$
c’est-à-dire la dérivée calculée par l’observateur mobile, pour lequel les vecteurs unitaires $\hat{e}_h$ sont constants. Alors
$$
\frac{d\vec{u}}{dt} = \frac{d^{*}\vec{u}}{dt} + \vec{\omega} \wedge \vec{u} .
$$
La formule est l’outil avec lequel l’un passe d’un référentiel à l’autre : la dérivée absolue diffère de la dérivée relative par le terme $\vec{\omega} \wedge \vec{u}$, en raison de la rotation de la base mobile. Appliquée à $\vec{u} = \vec{\omega}$, elle donne $\dot{\vec{\omega}} = \dfrac{d^{*}\vec{\omega}}{dt}$, puisque $\vec{\omega} \wedge \vec{\omega} = \vec{0}$, c’est la dérivée de la vitesse angulaire qui est la même dans les deux référentiels.

:::dimostrazione
Différencier en fonction du temps l’expression de $\vec{u}$ dans la base mobile, rappelant que les vecteurs unitaires dépendent du temps :
$$
\frac{d\vec{u}}{dt} = \sum_{h=1}^{3} \dot{u}_h\,\hat{e}_h + \sum_{h=1}^{3} u_h\,\dot{\hat{e}}_h .
$$
La première somme est la dérivée relative. Dans la deuxième, remplacer les formules de Poisson $\dot{\hat{e}}_h = \vec{\omega} \wedge \hat{e}_h$ et retirer $\vec{\omega}$ de la somme, ce qui est légitime parce que le produit vectoriel est linéaire dans le second facteur :
$$
\sum_{h=1}^{3} u_h\,\big( \vec{\omega} \wedge \hat{e}_h \big) = \vec{\omega} \wedge \sum_{h=1}^{3} u_h\,\hat{e}_h = \vec{\omega} \wedge \vec{u} .
$$
L’ajout des deux contributions permet d’obtenir la formule.
:::
::::

## Composition des vitesses

:::definizione{#moti-assoluto-relativo-trascinamento titolo="Mouvement absolu, mouvement relatif et mouvement de transport"}
Soit $P$ soit une particule en mouvement et que $(\Omega; \xi, \eta, \zeta)$ soit un référentiel mobile de vitesse angulaire $\vec{\omega}$. Les vecteurs
$$
\vec{v}_a = \frac{d}{dt}(P - O) ,
\qquad
\vec{v}_r = \frac{d^{*}}{dt}(P - \Omega) ,
\qquad
\vec{v}_\tau = \vec{v}_\Omega + \vec{\omega} \wedge (P - \Omega)
$$
sont appelés respectivement **Vitesse absolue**, **vitesse relative** et **vitesse d’entraînement** de $P$. La vitesse relative est celle mesurée par l’observateur en mouvement et elle est calculée en différenciant les coordonnées $\xi$, $\eta$, $\zeta$. La vitesse d’entraînement est la vitesse que $P$ aurait si elle était solidement fixée au référentiel mobile à la position occupée à l’instant considéré.

Le point qui, à l’instant $t$, occupe la position de $P$ et est fixé à la triade mobile est appelé le point de transport, et sa vitesse est obtenue de la formule fondamentale de cinématique rigide appliquée à la triade mobile, traitée dans le sujet sur la cinématique d’un solide indéformable.
:::

::::teorema{#composizione-velocita titolo="Théorème de composition des vitesses"}
Pour chaque particule $P$ en mouvement et pour chaque référentiel mobile
$$
\vec{v}_a = \vec{v}_\tau + \vec{v}_r = \vec{v}_\Omega + \vec{\omega} \wedge (P - \Omega) + \vec{v}_r .
$$
Le théorème est utilisé dans les deux sens : pour obtenir la vitesse absolue d’une particule dont le mouvement relatif est simple, comme un curseur qui circule le long d’un guide rotatif, et pour obtenir la vitesse relative lorsque le mouvement absolu est connu. Si le référentiel mobile se déplace avec un mouvement translationnel, alors $\vec{\omega} = \vec{0}$, donc $\vec{v}_a = \vec{v}_\Omega + \vec{v}_r$ et les vitesses s’additionnent comme dans la composition galiléenne.

:::dimostrazione
Différentiate en fonction du temps, dans le référentiel fixe, la décomposition $P - O = (\Omega - O) + (P - \Omega)$ :
$$
\vec{v}_a = \frac{d}{dt}(\Omega - O) + \frac{d}{dt}(P - \Omega) = \vec{v}_\Omega + \frac{d}{dt}(P - \Omega) .
$$
Au vecteur $P - \Omega$ appliquer le théorème sur la dérivée d’un vecteur dans les deux référentiels, qui donne
$$
\frac{d}{dt}(P - \Omega) = \frac{d^{*}}{dt}(P - \Omega) + \vec{\omega} \wedge (P - \Omega) = \vec{v}_r + \vec{\omega} \wedge (P - \Omega) .
$$
En substituant dans l’égalité précédente et en recueillant les termes qui forment $\vec{v}_\tau$ on obtient la thèse.
:::
::::

:::esempio{titolo="Coulisseau sur un guide en rotation"}
Un guide droit tourne dans le plan $Oxy$ autour de $O$ avec l’angle $\vartheta = \omega t$, et un curseur $P$ le long de $|P - O| = s_0 + u t$. Prendre le référentiel mobile avec origine à $O$ et premier vecteur unitaire $\hat{e}_1$ le long du guide, de sorte que $\vec{\omega} = \omega\,\hat{k}$ et $P - O = (s_0 + ut)\,\hat{e}_1$. Comme $\vec{v}_\Omega = \vec{0}$ et $\hat{k} \wedge \hat{e}_1 = \hat{e}_2$,
$$
\vec{v}_r = u\,\hat{e}_1 ,
\qquad
\vec{v}_\tau = \omega\,(s_0 + ut)\,\hat{e}_2 ,
\qquad
\vec{v}_a = u\,\hat{e}_1 + \omega\,(s_0 + ut)\,\hat{e}_2 .
$$
Les deux composants coïncident avec la vitesse radiale et la vitesse transversale du théorème en coordonnées polaires, avec $r = s_0 + ut$ et $\dot{\vartheta} = \omega$, parce que $\hat{e}_1 = \hat{u}_r$ et $\hat{e}_2 = \hat{u}_\vartheta$.
:::

## Composition des accélérations et accélération de Coriolis

::::teorema{#composizione-accelerazioni titolo="Théorème de composition des accélérations"}
Pour chaque particule $P$ en mouvement et pour chaque référentiel mobile
$$
\vec{a}_a = \vec{a}_\tau + \vec{a}_r + \vec{a}_c ,
$$
où
$$
\vec{a}_\tau = \vec{a}_\Omega + \dot{\vec{\omega}} \wedge (P - \Omega) + \vec{\omega} \wedge \big( \vec{\omega} \wedge (P - \Omega) \big) ,
\qquad
\vec{a}_r = \frac{d^{*2}}{dt^2}(P - \Omega) ,
\qquad
\vec{a}_c = 2\,\vec{\omega} \wedge \vec{v}_r
$$
sont les **accélération d’entraînement**, les **accélération relative** et les **accélération de Coriolis**, également appelés accélérations complémentaires.

En ce qui concerne la composition des vitesses, un terme de plus apparaît, $\vec{a}_c$, qui dépend conjointement de la rotation du référentiel et de la vitesse relative de la particule. Dans le plan, les problèmes avec la constante $\vec{\omega} = \omega\,\hat{k}$ l’accélération du transport réduit à $-\omega^2\,(P - \Omega)$ si $\Omega$ est au repos, c’est-à-dire à l’accélération centripète seule.

:::dimostrazione
Différenti en ce qui concerne le temps, dans le référentiel fixe, l’égalité $\vec{v}_a = \vec{v}_\Omega + \vec{\omega} \wedge (P - \Omega) + \vec{v}_r$, traitant les trois terme de la sommes séparément. La première donne $\vec{a}_\Omega$. La seconde, par la règle de différenciation d’un produit vectoriel et par le théorème sur la dérivée d’un vecteur dans les deux référentiels, donne
$$
\frac{d}{dt}\Big[ \vec{\omega} \wedge (P - \Omega) \Big] = \dot{\vec{\omega}} \wedge (P - \Omega) + \vec{\omega} \wedge \Big[ \vec{v}_r + \vec{\omega} \wedge (P - \Omega) \Big] .
$$
Le troisième, appliquant le même théorème au vecteur $\vec{v}_r$, donne
$$
\frac{d\vec{v}_r}{dt} = \frac{d^{*}\vec{v}_r}{dt} + \vec{\omega} \wedge \vec{v}_r = \vec{a}_r + \vec{\omega} \wedge \vec{v}_r .
$$
En ajoutant les trois contributions, les deux termes $\vec{\omega} \wedge \vec{v}_r$ s’additionnent et donnent $2\,\vec{\omega} \wedge \vec{v}_r$ ; les autres sont regroupés en $\vec{a}_\tau$ et en $\vec{a}_r$, donc
$$
\vec{a}_a = \underbrace{\vec{a}_\Omega + \dot{\vec{\omega}} \wedge (P - \Omega) + \vec{\omega} \wedge \big( \vec{\omega} \wedge (P - \Omega) \big)}_{\vec{a}_\tau} + \vec{a}_r + \underbrace{2\,\vec{\omega} \wedge \vec{v}_r}_{\vec{a}_c} .
$$
:::
::::

:::osservazione{#annullamento-coriolis titolo="Cas où l’accélération de Coriolis est nulle"}
Le produit $2\,\vec{\omega} \wedge \vec{v}_r$ est zéro dans trois cas :
- le référentiel mobile se déplace avec un mouvement translationnel, donc $\vec{\omega} = \vec{0}$ ;
- la particule est au repos relatif, donc $\vec{v}_r = \vec{0}$, puis $\vec{a}_a = \vec{a}_\tau$ ;
- la vitesse relative est parallèle à la vitesse angulaire, comme pour une particule qui se déplace le long de l’axe de rotation du référentiel mobile.

En dehors de ces cas, l’accélération de Coriolis est différente de zéro, et elle est orthogonale à la fois à $\vec{\omega}$ et à $\vec{v}_r$. Pour une particule qui se déplace sur un guide radial d’une plate-forme tournante dans un plan orthogonal à $\vec{\omega}$, sa norme est égale à $2\,\omega\,|\vec{v}_r|$ et son orientation est celle de $\hat{u}_\vartheta$ si la particule s’éloigne du centre.
:::

:::esempio{titolo="Point matériel sur le guide radial d’une plateforme tournante"}
Une plate-forme tourne autour de l’axe $z$ avec une vitesse angulaire constante $\vec{\omega} = \omega\,\hat{k}$ et une particule $P$ se déplace sur un guide radial avec $|P - O| = u t$, où $u$ est constant. Dans le référentiel fixé à la plate-forme, le mouvement est rectiligne uniforme, donc $\vec{v}_r = u\,\hat{e}_1$ et $\vec{a}_r = \vec{0}$. Il s’ensuit que
$$
\vec{a}_\tau = -\,\omega^2\,u t\,\hat{e}_1 ,
\qquad
\vec{a}_c = 2\,\omega u\,\hat{e}_2 ,
\qquad
\vec{a}_a = -\,\omega^2 u t\,\hat{e}_1 + 2\,\omega u\,\hat{e}_2 .
$$
Le même résultat est obtenu à partir des formules en coordonnées polaires avec $r = ut$ et $\vartheta = \omega t$, puisque $\ddot{r} - r\dot{\vartheta}^2 = -\omega^2 u t$ et $r\ddot{\vartheta} + 2\dot{r}\dot{\vartheta} = 2\omega u$. L’observateur attaché à la plate-forme voit un mouvement sans accélération, tandis que l’observateur fixe voit une accélération non nulle.

::struttura{cerchi="0,0,2.4" punti="0,0,O,centre;1.23,1.03,P" linee="0,0 1.84,1.54" frecce="1.23,1.03,1.84,1.54,v_r;1.23,1.03,0.62,1.76,a_c" coppie="-1.2 -1.1,1,ω" titolo="Guide radial sur une plate-forme tournant avec la vitesse angulaire $\omega$ : la vitesse relative est radiale, l’accélération de Coriolis est transversale"}
:::

## Cas particuliers de mouvement relatif

:::osservazione{#riferimento-traslante titolo="Référentiel mobile en translation"}
Si les vecteurs $\hat{e}_1$, $\hat{e}_2$, $\hat{e}_3$ sont constants, alors $\vec{\omega} = \vec{0}$ et les deux théorèmes de composition se réduisent à
$$
\vec{v}_a = \vec{v}_\Omega + \vec{v}_r ,
\qquad
\vec{a}_a = \vec{a}_\Omega + \vec{a}_r .
$$
En particulier, si $\Omega$ se déplace avec un mouvement rectiligne uniforme, alors $\vec{a}_\Omega = \vec{0}$ et les accélérations mesurées dans les deux référentiels coïncident. C’est la propriété qui rend les référentiels inertiels équivalents dans la dynamique d’une particule.
:::

:::osservazione{#traiettoria-relativa titolo="Trajectoire relative et trajectoire absolue"}
La **trajectoire relative** est l’ensemble des positions que $P$ occupe dans le référentiel mobile, c’est-à-dire l’image des fonctions $\xi(t)$, $\eta(t)$, $\zeta(t)$ ; c’est une courbe différente de la trajectoire absolue. Une particule au repos dans le référentiel fixe, à la distance $d$ de l’axe de rotation d’une triade mobile qui tourne avec une vitesse angulaire constante $\omega$, a donc $\vec{v}_a = \vec{0}$,
$$
\vec{v}_r = -\,\vec{v}_\tau = -\,\vec{\omega} \wedge (P - \Omega) ,
$$
et sa trajectoire relative est le cercle de rayon $d$ parcouru avec la vitesse angulaire $-\omega$. Une particule en mouvement rectiligne uniforme qui traverse l’origine a plutôt une trajectoire relative spirale, avec $r = u t$ et l’angle relatif $-\omega t$.
:::
