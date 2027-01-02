---
titolo: "Fonctions holomorphes et logarithme complexe"
sommario: "Dérivation dans le plan complexe, équations de Cauchy-Riemann et fonctions harmoniques. Étude de l’exponentielle, du logarithme complexe et des applications conformes."
---

## Fonctions et limites dans le plan complexe

:::definizione{#dominio-complesso titolo="Fonction d’une variable complexe"}
Une fonction $f:\Omega\subseteq\mathbb C\to\mathbb C$ peut être écrite sous la forme de $f(z)=u(x,y)+iv(x,y)$, où $z=x+iy$. Les fonctions $u,v$ sont ses parties réelles et imaginaires. Soit $z_0$ un point d’accumulation de $\Omega$. La fonction a une limite $L$ à $z_0$ si, pour chaque $\varepsilon>0$, il y a un $\delta>0$ tel que $|f(z)-L|<\varepsilon$ pour chaque point $z$ dans le domaine satisfaisant $0<|z-z_0|<\delta$. Le module mesure la distance dans le plan, donc le même voisinage doit travailler pour chaque direction d’approche. Comme $|a+ib|^2=a^2+b^2$, cela équivaut à la convergence des deux composantes à valeur réelle.

Pour $f(z)=z^2$, nous avons $u=x^2-y^2$ et $v=2xy$. Le domaine est $\mathbb C$ et la fonction est continue parce que ses composants sont polynômes.
:::

:::esempio{titolo="Une limite qui dépend du chemin suivi"}
Considérer $f(z)=\dfrac{\overline z}{z}$ pour $z\ne0$. L’écriture de $z=re^{i\theta}$ donne $f(z)=e^{-2i\theta}$. Sur l’axe réel positif, le quotient est égal à $1$. Sur l’axe imaginaire positif, l’argument de $z$ est $\dfrac{\pi}{2}$, donc le quotient est égal à $-1$. Les deux chemins approchent l’origine et donnent des valeurs différentes, de sorte que la limite n’existe pas. La limite existe le long de chaque rayon, et le module de $f$ est toujours un. Pour décider si la limite existe dans le plan, il faut aussi comparer les arguments, qui localisent les valeurs sur le cercle d’unité.

::grafico{uguale=1 nomi="Re,Im" xmin=-1.5 xmax=3 ymin=-1.4 ymax=3 vettori="2.4,0,0.5,0;0,2.4,0,0.5" punti="0,0,vuoto" etichette="1.6,-0.45,f = 1;0.65,1.8,f = −1" titolo="Deux directions d’approche de l’origine pour lesquelles le quotient du conjugué d’un nombre complexe par ce nombre prend des valeurs différentes"}
:::

:::osservazione
La vérification d’un nombre fini de chemins est insuffisante pour établir une limite. On peut au contraire lier le module de la différence par une quantité qui tend vers zéro et qui dépend uniquement de la distance. Par exemple, si $g(z)=\dfrac{x^2y}{x^2+y^2}$ pour $z\ne0$, alors $|g(z)|\le |y|\le |z|$, puisque le rapport de $x^2$ à $x^2+y^2$ est au plus. La limite est fixée pour chaque approche, donc la limite est zéro.
:::

:::esempio{titolo="Prolongement d’un quotient par continuité"}
Considérer $f(z)=\dfrac{z^3-1}{z-1}$ pour $z\ne1$. Le calculateur donne $f(z)=z^2+z+1$ sur le domaine, donc la limite à $1$ équivaut à $3$. Nous pouvons également obtenir une estimation directe. En effet, $f(z)-3=(z-1)(z+2)$, et dans le disque centré à $1$ avec rayon un, nous avons $|z+2|\le |z-1|+3<4$. Par conséquent, $|f(z)-3|<4|z-1|$, et nous pouvons prendre $\delta=\min\left(1,\dfrac{\varepsilon}{4}\right)$. La valeur $f(1)=3$ est le choix unique qui rend la fonction continue, car la continuité nécessite la valeur au point d’égaler la limite.
:::

:::attenzione
Même en vérifiant la limite le long de *chaque* droite, on peut laisser la question ouverte. Soit $F(x+iy)=\dfrac{x^2y}{x^4+y^2}$ s’éloigner de l’origine. Sur la droite verticale, la fonction est zéro. Avec $y=mx$ avec $m\ne0$, l’expression se réduit à $\dfrac{mx}{x^2+m^2}$, ce qui tend vers zéro. Pour $m=0$, le numérateur s’annule. Le long de la parabole $y=x^2$, le quotient est cependant égal à $\dfrac12$ pour chaque $x\ne0$. Le long de cette parabole, les deux termes du dénominateur ont la même norme, puisque $y^2=x^4$. La limite dans le plan n’existe donc pas.
:::

## Dérivabilité complexe et fonctions holomorphes

:::definizione{#derivata-complessa titolo="Dérivée complexe et fonctions holomorphes"}
Pour un ensemble ouvert $\Omega$ et un point $z_0\in\Omega$, la **dérivée complexe** est
$$
f'(z_0)=\lim_{h\to0,\ h\in\mathbb C}\frac{f(z_0+h)-f(z_0)}h.
$$
Le quotient doit avoir la même limite pour les accroissements réels, les accroissements imaginaires et les accroissements dans toutes les autres directions. La fonction est **holomorphique** sur $\Omega$ si elle est complexe et différenciable à chaque point de ce ensemble. Il est entier s’il est holomorphe sur $\mathbb C$. Pour $z^2$, le quotient est $2z_0+h$, donc $f'(z_0)=2z_0$. Les règles habituelles en matière de somme et de produit s’appliquent partout où les deux fonctions sont différentes. Pour un quotient, le dénominateur doit également être non nul. Pour une composition, la fonction intérieure doit être différenciable au point donné et la fonction extérieure à son image.
:::

:::attenzione
Pour $f(z)=\overline z$, le quotient est $\dfrac{\overline h}h$. Sa valeur est $1$ pour les incréments réels et $-1$ pour les incréments purement imaginaires. Ainsi, la conjugaison complexe est continue mais nulle part complexe différenciable.
:::

:::osservazione
Lorsque la dérivée existe, nous pouvons écrire $f(z_0+h)-f(z_0)=f'(z_0)h+o(|h|)$ pour de petits incréments. La partie linéaire est donc une multiplication par un seul nombre complexe, quelle que soit la direction de $h$. Pour $f(z)=z^2$ à $z_0=1+i$, le facteur est $2+2i$. Pour commander d’abord un accroissement réel positif donne un vecteur pointant vers le nord-est. Un accroissement imaginaire positif donne un vecteur pointant vers le nord-ouest. Le second vecteur est le premier à tourner à travers un angle droit, tout comme pour les incréments originaux.

::grafico{uguale=1 nomi="Re,Im" xmin=-3.5 xmax=3.5 ymin=-1.2 ymax=3.5 vettori="0,0,2,2;0,0,-2,2" etichette="2.4,2.25,Df(1);-2.4,2.5,Df(i)" titolo="La différentielle de $z^2$ en $1+i$ envoie les deux vecteurs de la base canonique sur deux vecteurs orthogonaux de même norme"}
:::

:::osservazione
Un vrai différentiel est une carte linéaire sur les vecteurs dans le plan. Noter cette carte par $T$. Ensuite, $T(1)$ et $T(i)$ sont les images des deux vecteurs de base. Tout accroissement $h=x+iy$ peut être exprimé en $h$ et son conjugué, puisque $x=\dfrac{h+\overline h}{2}$ et $y=\dfrac{h-\overline h}{2i}$. Il s’ensuit que
$$
T(h)=Ah+B\overline h,\qquad
A=\frac{T(1)-iT(i)}2,\qquad
B=\frac{T(1)+iT(i)}2.
$$
La division de la partie linéaire de l’accroissement par $h$ donne un quotient contenant le terme $B\dfrac{\overline h}{h}$. Sur l’axe réel ce terme est égal à $B$, et sur l’axe imaginaire il est égal à $-B$. Ainsi, lorsque le différentiel réel existe, la dérivée complexe existe précisément lorsque $B=0$, auquel cas il est égal à $A$. Cette caractérisation distingue une carte linéaire réelle de la multiplication par un nombre complexe.
:::

:::esempio{titolo="Des facteurs d’échelle différents suivant les axes de coordonnées"}
Pour $f(x+iy)=x+2iy$, la différence réelle est la fonction elle-même. Nous obtenons $T(1)=1$ et $T(i)=2i$, donc $A=\dfrac32$ et $B=-\dfrac12$. Le taux d’accroissement est égal à $1$ dans la direction réelle et à $2$ dans la direction imaginaire. Ainsi, la fonction est différentiable partout comme une vraie carte et nulle part complexe différentiable.
:::

## Les équations de Cauchy-Riemann

::::teorema{#cauchy-riemann titolo="Équations de Cauchy-Riemann"}
Si $f=u+iv$ est complexe et différenciable à $z_0$, ses dérivées partielles satisfont
$$
u_x=v_y,\qquad u_y=-v_x.
$$
Inversement, si $u,v$ est différentiable en tant que fonctions réelles à $z_0$ et satisfait à ces équations, alors $f$ est complexe différentiable et $f'(z_0)=u_x(z_0)+iv_x(z_0)$. En particulier, les composants $C^1$ qui satisfont aux équations sur un ensemble ouvert définissent une fonction holomorphique.

:::dimostrazione
Avec des accroissements réels, le quotient tend vers $u_x+iv_x$. Avec des incréments imaginaires, il tend vers $v_y-iu_y$. L’équation est calculée en équations. Inversement, la vraie différenciation et les équations donnent
$$
f(z_0+h)-f(z_0)=(u_x+iv_x)h+o(|h|).
$$
Après division par $h$, le reste tend vers zéro.
:::
::::

:::esempio{titolo="Dérivabilité à l’origine uniquement"}
Pour $f(z)=|z|^2$, nous avons $u=x^2+y^2$ et $v=0$. Les équations nécessitent $x=y=0$. À l’origine, $\dfrac{|h|^2}h=\overline h\to0$. Par conséquent $f'(0)=0$, mais $f$ n’est pas holomorphe sur un ensemble ouvert non vide.
:::

:::esempio{titolo="Vérification des équations pour un quotient complexe"}
Pour $f(z)=\dfrac1z$ avec $z\ne0$, définir $r^2=x^2+y^2$. Puis $u=\dfrac{x}{r^2}$ et $v=-\dfrac{y}{r^2}$. Les composants sont de classe $C^1$ sur l’ensemble ouvert où le dénominateur est positif. La règle du quotient donne
$$
\begin{aligned}
u_x&=\frac{y^2-x^2}{r^4}=v_y,\\
u_y&=-\frac{2xy}{r^4}=-v_x .
\end{aligned}
$$
Le calcul se maintient dans tout le plan perforé. La règle du quotient donne la dérivée $f'(z)=-\dfrac1{z^2}$. En effet, le numérateur de $u_x+iv_x$ est $y^2-x^2+2ixy$, ce qui équivaut à $-\overline z^2$. La réécriture de $-\dfrac1{z^2}$ en termes de conjugaison donne la même simplification.
:::

:::attenzione
Si les dérivées partielles existent et satisfont aux deux équations en un point, il reste à vérifier la vraie différenciation. Définir $f(0)=0$ et, loin de l’origine, $f(z)=\dfrac{x^2y}{x^2+y^2}$. La fonction s’annule sur les deux axes, de sorte que tous les dérivées partielles de ses deux composants sont zéro à l’origine. Pour $z=t(1+i)$ avec $t\ne0$, cependant, nous avons $f(z)=\dfrac t2$, et le taux d’accroissement est $\dfrac1{2(1+i)}$. Les quotients le long des axes sont nuls, il n’y a donc pas de dérivée complexe à l’origine. Le $|f(z)|\le |z|$ lié montre néanmoins que la fonction est continue là.
:::

:::esempio{titolo="Une dérivée qui n’existe qu’en un seul point"}
Soit $f(z)=z+\overline z^2$. Les composants sont de véritables polynômes, donc la fonction est vraiment différentiable dans tout le plan. À $z_0$, soustrayez la valeur de la fonction et étendez le carré du conjugué. Cela donne
$$
\frac{f(z_0+h)-f(z_0)}h
=1+2\overline{z_0}\frac{\overline h}{h}
+\frac{\overline h^2}{h}.
$$
Le dernier terme a le module $|h|$ et tend vers zéro. Le terme moyen a des limites opposées le long des deux axes sauf $z_0=0$. La dérivée n’existe donc qu’à l’origine et est égal à $1$. Là, la partie linéaire de l’accroissement est précisément $h$, parce que le terme conjugué est de second ordre. Même une dérivée non nul à un moment est donc insuffisant pour établir l’holomorphicité dans un voisinage de ce point.
:::

## Exponentielle et fonctions trigonométriques

:::definizione{#esponenziale-complesso titolo="L’exponentielle complexe"}
La série $e^z=\sum_{n=0}^{\infty}\dfrac{z^n}{n!}$ converge dans toute la gamme $\mathbb C$ et peut être différenciée par terme. On a
$$
e^{x+iy}=e^x(\cos y+i\sin y),\qquad (e^z)'=e^z.
$$
Ainsi, l’exponentielle est entière, ne s’annule jamais, et a la période $2\pi i$. Les définitions
$$
\sin z=\frac{e^{iz}-e^{-iz}}{2i},\qquad
\cos z=\frac{e^{iz}+e^{-iz}}2
$$
donner des fonctions complètes avec les formules dérivées habituelles. Pour $w\ne0$, toutes les solutions de $e^z=w$ sont $\log|w|+i(\theta+2k\pi)$, où $\theta$ est un argument de $w$ et $k\in\mathbb Z$.
:::

:::osservazione
Sur la droite $x=c$, le module de $e^{c+iy}$ reste égal à $e^c$ et son angle polaire augmente avec $y$. L’image est donc un cercle support dans le sens antihoraire, avec une révolution pour chaque intervalle de longueur $2\pi$. Sur la droite $y=c$, l’argument reste fixe. Lorsque $x$ augmente, le point d’image se déplace vers l’extérieur le long du rayon à l’angle $c$. Ces deux images expliquent pourquoi le module de l’exponentielle détermine la partie réelle de l’exposant, alors que l’argument détermine la partie imaginaire jusqu’à des tours entiers.

::grafico{uguale=1 nomi="Re,Im" xmin=-3 xmax=3.5 ymin=-3 ymax=3.5 curve="2*cos(t),2*sin(t),0,6.283185307179586" vettori="0,0,2.45,2.45" punti="2,0,pieno,2;0,2,pieno,2i" titolo="L’image de la droite $\operatorname{Re}z=\log 2$ est le cercle de rayon $2$. L’image de la droite $\operatorname{Im}z=\dfrac{\pi}{4}$ est une demi-droite"}
:::

:::esempio{titolo="Zéros du sinus complexe"}
L’équation $\sin z=0$ est équivalente à $e^{iz}=e^{-iz}$ et donc à $e^{2iz}=1$. L’écriture de $z=x+iy$ donne $|e^{2iz}|=e^{-2y}$. Le module est un seul lorsque $y=0$. Cela laisse la vraie équation $2x=2k\pi$, qui donne $z=k\pi$ avec $k\in\mathbb Z$. Le même calcul s’applique à $e^{2iz}=w$ avec $w\ne0$ et $|w|\ne1$. Dans ce cas, le module détermine d’abord $y$, et l’argument détermine ensuite $x$.
:::

:::esempio{titolo="Une valeur du cosinus en dehors de son intervalle de valeurs réelles usuelles"}
Résoudre $\cos z=2$. Définit $w=e^{iz}$. Puis $w\ne0$, et l’équation devient $w+w^{-1}=4$. Multiplier par $w$ donne $w^2-4w+1=0$. Les racines $2+\sqrt3$ et $2-\sqrt3$ sont toutes deux positives, et leur produit en est un. Pour $z=x+iy$, le nombre $e^{iz}=e^{-y}e^{ix}$ est positif réel seulement si $x=2k\pi$, où $k$ est un entier. La comparaison des modules donne $e^{-y}=2+\sqrt3$ ou $e^{-y}=2-\sqrt3$. Comme les deux valeurs sont réciproques, les valeurs correspondantes de $y$ présentent des signes opposés. Nous obtenons
$$
z=2k\pi\pm i\log(2+\sqrt3),\qquad k\in\mathbb Z.
$$
Le terme imaginaire permet au cosinus de prendre la valeur requise. En effet, si $a=\log(2+\sqrt3)$, la formule exponentielle donne $\cos(ia)=\dfrac{e^a+e^{-a}}2=2$.
:::

## Logarithme et puissances complexes

:::definizione{#logaritmo titolo="Une détermination du logarithme"}
Une branche holomorphique du logarithme sur un ensemble ouvert $\Omega$ qui exclut zéro est une fonction holomorphique $L$ satisfaisant $e^{L(z)}=z$. La branche principale est
$$
\operatorname{Log}z=\log|z|+i\operatorname{Arg}z,\qquad -\pi<\operatorname{Arg}z<\pi,
$$
sur le domaine $\mathbb C\setminus(-\infty,0]$, et sa dérivée est $\dfrac1z$. Une branche existe sur tout domaine simplement connecté qui exclut zéro. Il n’y a pas de branche holomorphique globale sur tout $\mathbb C\setminus\{0\}$. Une fois que $L$ a été choisi, nous définissons $z^\alpha=e^{\alpha L(z)}$, dont la dérivée est $\alpha e^{(\alpha-1)L(z)}$.

La racine carrée principale de $i$ est $e^{\frac{i\pi}{4}}$. Les deux solutions de $w^2=i$ sont $e^{\frac{i\pi}{4}}$ et $-e^{\frac{i\pi}{4}}$.
:::

:::attenzione
Pour $z=w=e^{\frac{3\pi i}{4}}$, la somme des logarithmes principaux est de $\dfrac{3\pi i}2$, alors que le logarithme principal du produit est de $-\dfrac{\pi i}2$. La formule logarithmique d’un produit nécessite des choix d’argument compatibles.
:::

:::osservazione
Le long de la coupe pour le logarithme principal, approcher un point non nul des côtés opposés donne différents arguments limitatifs. Par exemple, comme $z\to-2$ d’en haut, l’argument tend vers $\pi$. En dessous, il tend vers $-\pi$. La partie réelle tend vers $\log 2$ dans les deux cas, donc le saut entre les deux valeurs limites du logarithme est $2\pi i$. Une coupe différente donne une autre branche. Pour la branche avec $0<\arg z<2\pi$, l’axe réel non négatif est exclu.

::grafico{uguale=1 nomi="Re,Im" xmin=-4 xmax=2.5 ymin=-2.2 ymax=2.2 linee="-4,0 0,0" punti="0,0,vuoto;-2,0,vuoto" vettori="-2,1.7,-2,0.32;-2,-1.7,-2,-0.32" etichette="-1.35,1.4,Arg → π;-1.3,-1.4,Arg → −π" titolo="En approchant $-2$ de part et d’autre de la coupure de la détermination principale, on obtient des limites différentes pour l’argument"}
:::

:::esempio{titolo="La racine carrée principale"}
Pour $z=re^{i\theta}$ avec $-\pi<\theta<\pi$, la racine carrée principale est $\sqrt r e^{\frac{i\theta}{2}}$. Son argument se situe strictement entre $-\dfrac{\pi}{2}$ et $\dfrac{\pi}{2}$, donc sa partie réelle est positive. Si $w$ est dans le demi-plan droit, alors $w^2$ appartient au domaine de la branche principale. La racine carrée principale réduit de moitié l’argument de $w^2$, en récupérant précisément l’argument de $w$. Le passage au carré sur le demi-plan droit et la prise de la racine carrée principale sont donc des opérations inverses.

::grafico{uguale=1 nomi="Re,Im" xmin=-2.5 xmax=2.5 ymin=-2.5 ymax=2.5 curve="2*cos(t),2*sin(t),-1.5707963267948966,1.5707963267948966" punti="0,2,vuoto;0,-2,vuoto;2,0,pieno" titolo="Les racines carrées principales des points de module $4$ décrivent le demi-cercle droit de rayon $2$, extrémités exclues"}
:::

:::osservazione
Le cercle de l’unité qui suit montre ce qui empêche un logarithme mondial d’exister. Si $L$ était une branche sur l’ensemble du plan perforé, alors $\operatorname{Im}L(e^{it})-t$ serait un multiple entier de $2\pi$. Il dépendrait en permanence de $t$ et serait donc constant de $[0,2\pi]$. Mais le point $e^{it}$ est le même pour les deux paramètres, de sorte que les valeurs de $\operatorname{Im}L(e^{it})$ devraient être d’accord. La constance les forcerait plutôt à différer par $2\pi$.
:::

:::esempio{titolo="Une détermination locale au voisinage d’un point de la coupure"}
Dans le disque $|z+2|<1$, nous pouvons construire un logarithme même autour du point $-2$, qui est exclu du domaine de la branche principale. En effet, $\dfrac z{-2}$ appartient au disque centré à $1$ avec un rayon $\dfrac12$, qui se trouve dans le demi-plan droit. Nous définissons donc
$$
L(z)=\log 2+i\pi+\operatorname{Log}\left(\frac z{-2}\right).
$$
Comme $e^{\log 2+i\pi}=-2$ et $e^{\operatorname{Log}(\dfrac z{-2})}=\dfrac z{-2}$, le produit est égal à $z$. La fonction $L$ est donc une branche holomorphique sur le disque. À $-2$ sa valeur est $\log 2+i\pi$. Pour la comparer avec la branche principale, il faut considérer les $-2+\dfrac i2$ et $-2-\dfrac i2$. Au premier point, l’argument de $\dfrac z{-2}$ est $-\arctan\left(\dfrac14\right)$, et l’angle résultant est déjà l’argument principal. Au deuxième point, il est $\arctan\left(\dfrac14\right)$, de sorte que l’angle résultant dépasse $\pi$. La soustraction de $2\pi i$ donne la valeur principale là. Cela explique comment la branche locale peut traverser la coupe de la branche principale.
:::

:::osservazione
Pour toute branche holomorphique $L$, la différenciation de l’identité $e^{L(z)}=z$ donne $e^{L(z)}L'(z)=1$ et donc $L'(z)=\dfrac1z$. Sur un ensemble ouvert connecté, deux branches $L_1$ et $L_2$ diffèrent par une constante parce que la dérivée de leur différence s’annule. L’exponentiel de cette constante est égal à un, donc la différence est un multiple entier de $2\pi i$. La valeur de la branche à un point détermine donc dans tout le domaine connecté.

L’effet de ce choix sur une puissance dépend de l’exposant. Si la branche augmente de $2\pi i$, la puissance avec l’exposant $\alpha$ est multipliée par $e^{2\pi i\alpha}$. Pour un exposant entier, le facteur est un. Pour $\alpha=\dfrac13$, les branches $L$, $L+2\pi i$ et $L+4\pi i$ donnent les trois racines de cubes distinctes.
:::

## Fonctions harmoniques et conjuguées harmoniques

::::teorema{#armoniche titolo="Fonctions harmoniques conjuguées"}
Les parties réelles et imaginaires d’une fonction holomorphique sont harmoniques. Si $u\in C^2(\Omega)$ est harmonique et $\Omega$ est un ensemble ouvert simplement connecté, alors il y a un conjugué harmonique $v$, unique jusqu’à une vraie constante additive, telle que $u+iv$ est holomorphe.

:::dimostrazione
Si $f=u+iv$ est holomorphe, son expansion locale Taylor garantit que ses composants ont des dérivées secondaires continus. La différenciation des équations de Cauchy-Riemann donne
$$
\begin{aligned}
u_{xx}+u_{yy}&=v_{yx}-v_{xy}=0,\\
v_{xx}+v_{yy}&=-u_{yx}+u_{xy}=0.
\end{aligned}
$$
Les dérivées partielles mixtes sont d’accord par continuité des dérivées secondaires, de sorte que les deux composants sont harmoniques.

Inversement, si $u$ est harmonique, la forme différentielle réelle $\omega=-u_y\,dx+u_x\,dy$ est fermée parce que $\partial_y(-u_y)=-u_{yy}=u_{xx}=\partial_xu_x$. Ses coefficients sont de classe $C^1$ et le domaine est simplement connecté, de sorte que le théorème sur les formes fermées garantit que $\omega$ a un potentiel $v$. Les identités $v_x=-u_y$ et $v_y=u_x$ donnent les équations Cauchy-Riemann. Puisque $u$ et $v$ ont des dérivées partielles continus, $u+iv$ est holomorphe. Deux potentiels diffèrent par une constante sur un domaine connecté, se révélant unique jusqu’à une constante additive.
:::
::::

:::esempio{titolo="Conjuguée harmonique de la partie réelle de la fonction carré"}
Pour $u=x^2-y^2$, l’équation $v_y=u_x=2x$ détermine $v=2xy+C(x)$. L’autre équation donne $v_x=-u_y=2y$, donc $C'=0$ et $v=2xy+C$. La condition $v(0,0)=0$ sélectionne $C=0$ et récupère la partie imaginaire de $z^2$.
:::

:::osservazione
Une connectivité simple permet de garantir que l’intégrale de $-u_y\,dx+u_x\,dy$ entre deux points dépend seulement de ses paramètres. Pour $u(z)=\log|z|$ sur le plan perforé, on peut trouver un conjugué harmonique sur chaque disque qui évite zéro. Un conjugué global exigerait l’intégrale de la forme autour d’une boucle sur l’origine de s’annuler, alors que son intégrale autour du cercle unitaire est $2\pi$.
:::

:::esempio{titolo="Reconstitution d’un polynôme complexe à partir de sa partie réelle"}
Soit $u(x,y)=x^3-3xy^2+2y$ dans le plan. Nous avons $u_{xx}=6x$ et $u_{yy}=-6x$, donc $u$ est harmonique. Intégrer la condition $v_y=u_x=3x^2-3y^2$ par rapport à $y$ donne
$$
v(x,y)=3x^2y-y^3+C(x).
$$
Le terme $C(x)$ peut dépendre de $x$ car $x$ est maintenu fixe pendant l’intégration. La deuxième équation nécessite $v_x=-u_y=6xy-2$. Comme $v_x=6xy+C'(x)$, il s’ensuit que $C'(x)=-2$. Avec la normalisation $v(0,0)=0$ nous obtenons $C(x)=-2x$.

Les deux composants obtenus de cette manière sont ceux de $z^3-2iz$. En effet, le cube contribue $x^3-3xy^2$ à la partie réelle et $3x^2y-y^3$ à la partie imaginaire, tandis que $-2iz$ ajoute $2y$ à la première et $-2x$ à la seconde. On peut donc lire la dérivée complexe directement du polynôme. Dans ce cas, c’est $3z^2-2i$.
:::

:::esempio{titolo="Courbes de niveau des deux composantes"}
Pour $z^2=u+iv$, les courbes $u=0$ sont les diagonales $y=x$ et $y=-x$. Les courbes $v=0$ sont les deux axes. Les ensembles de niveaux zéro des deux composants se rencontrent à l’origine, où les gradients et la dérivée complexe s’annulent. Aux points où $f'\ne0$, les équations de Cauchy-Riemann impliquent que les deux gradients sont perpendiculaires. Les tangents aux courbes de niveau sont également perpendiculaires là. Par exemple, à $(1,1)$, la pente de la tangente à $u=0$ est $1$ et celle de la tangente à $v=2$ est $-1$.

::grafico{uguale=1 nomi="Re,Im" xmin=-2.7 xmax=3.1 ymin=-2.7 ymax=3.1 f="x;-x" curve="t,1/t,0.35,2.9" punti="1,1,pieno,P" titolo="Les diagonales forment le niveau de $u=0$ de $z^2$. L’arc du premier quadrant est une branche du ensemble de niveaux $v=2$. Les deux courbes se rencontrent à angle droit à $P=(1,1)$"}
:::

## Applications conformes

::::teorema{#conformi titolo="Conformité locale et transformations de Möbius"}
Si $f$ est holomorphe et $f'(z_0)\ne0$, sa différence est une rotation à travers l’angle $\arg f'(z_0)$ combiné avec une échelle par un facteur de $|f'(z_0)|$. La fonction préserve localement des angles orientés et est inversible localement. Une transformation Möbius $f(z)=\dfrac{az+b}{cz+d}$ avec $ad-bc\ne0$ est conforme partout où $cz+d\ne0$.

:::dimostrazione
La différence de $f$ à $z_0$ agit par multiplication par $\lambda=f'(z_0)$. Comme $\lambda\ne0$, la forme polaire $\lambda=|\lambda|e^{i\theta}$ donne l’échelle et la rotation indiquées. Si deux courbes différenciables passent par $z_0$ avec des vitesses non nulles $v_1,v_2$, l’angle orienté entre leurs tangents est l’argument de $\dfrac{v_2}{v_1}$ modulo $2\pi$. Les vitesses des courbes d’image sont $\lambda v_1$ et $\lambda v_2$, de sorte que le quotient qui détermine l’angle est inchangé. Le différentiel est inversible, de sorte que le théorème de la fonction réciproque donne l’invertibilité locale.

Pour une transformation de Möbius, la règle du quotient s’applique partout où le dénominateur est non nul et donne
$$
\begin{aligned}
f'(z)&=\frac{a(cz+d)-c(az+b)}{(cz+d)^2}\\
&=\frac{ad-bc}{(cz+d)^2}.
\end{aligned}
$$
L’hypothèse $ad-bc\ne0$ garantit donc que la dérivée est non nul dans tout le domaine.
:::
::::

:::esempio{titolo="Du demi-plan supérieur au disque unité"}
La carte $w=\dfrac{z-i}{z+i}$ envoie $i$ à l’origine, et le point $-i$ est exclu de son domaine. L’axe réel est constitué des points équidistants de $i$ et $-i$, de sorte que leurs images se trouvent sur le cercle de l’unité. Au-dessus de l’axe réel, la distance à $i$ est inférieure à la distance à $-i$, de sorte que l’image a un module inférieur à un. Pour voir que l’image est le disque entier, résolvez pour $z$ pour obtenir $z=i\dfrac{1+w}{1-w}$. Pour $|w|<1$ cette expression a la partie imaginaire $\dfrac{1-|w|^2}{|1-w|^2}>0$, donc le point original appartient au demi-plan requis.

::grafico{uguale=1 nomi="Re,Im" xmin=-2.7 xmax=3.4 ymin=-2.6 ymax=3.2 punti="0,1,pieno,i;0,-1,vuoto,−i;2,0,pieno,A;1,1.7,pieno,B" segmenti="0,1,2,0;0,-1,2,0;0,1,1,1.7;0,-1,1,1.7" titolo="Le point réel $A$ est équidistant de $i$ et $-i$. Le point $B$ dans le demi-plan supérieur est plus proche de $i$"}
:::

:::attenzione
L’hypothèse $f'(z_0)\ne0$ est nécessaire pour que le critère de conformité local puisse s’appliquer. A zéro, $z^2$ envoie un rayon d’angle $\theta$ à un rayon d’angle $2\theta$. Par exemple, l’angle entre l’axe réel positif et le rayon avec l’argument $\dfrac{\pi}{4}$ change de $\dfrac{\pi}{4}$ à $\dfrac{\pi}{2}$. De plus, $z$ et $-z$ ont la même image, de sorte que la carte de passage au carré n’est pas injecteur sur aucun disque autour de l’origine.

::grafico{uguale=1 nomi="Re,Im" xmin=-1.1 xmax=3.1 ymin=-1.1 ymax=3.1 vettori="0,0,2.5,0;0,0,1.75,1.75;0,0,0,2.5" etichette="1.7,2.2,π/4;0.55,2.5,π/2" titolo="À zéro, le passage au carré préserve l’axe réel positif et cartographie la direction à l’angle $\dfrac{\pi}{4}$ vers la direction verticale"}
:::

::::teorema{#jacobiano-complesso titolo="Jacobien et facteur local de variation des aires"}
Si $f$ est holomorphique et $f'(z_0)=a+ib$, le déterminant de la matrice jacobin réelle de $f$ à $z_0$ est $a^2+b^2=|f'(z_0)|^2$. Si ce déterminant est positif, l’inverse local est holomorphe et sa dérivée au point d’image est $\dfrac{1}{f'(z_0)}$.

:::dimostrazione
Par les équations de Cauchy-Riemann, les deux colonnes de la différentielle sont $(a,b)$ et $(-b,a)$. Le déterminant est donc $a^2+b^2$. Quand ce nombre est positif, le vrai théorème de fonction réciproque donne un inverse différent entre deux voisinages. La différence de l’inverse est l’inverse de la multiplication par $a+ib$, donc elle agit par multiplication par le nombre complexe réciproque. La même propriété tient sur un voisinage plus petit parce que $f'$ est continu et reste non nulle. L’inverse est donc holomorphe sur ce voisinage.
:::
::::

:::esempio{titolo="Aire d’un carré après rotation et homothétie"}
Pour $f(z)=iz+z$, la différence est la fonction elle-même. Le carré avec sommets $0,1,1+i,i$ a une surface. Les images de ces sommets sont $0,1+i,2i,-1+i$. Les diagonales du carré d’image ont la longueur deux, donc sa surface est deux. Ce nombre est égal à $|1+i|^2$. Pour une fonction non linéaire, le calcul correspondant avec la différence donne le terme d’orientation de la variation de l’aire près d’un point où la dérivée est non nul.

::grafico{uguale=1 nomi="Re,Im" xmin=-1.65 xmax=1.65 ymin=-0.65 ymax=2.45 poligoni="0,0 1,1 0,2 -1,1" linee="0,0 1,0 1,1 0,1 0,0" punti="0,0,pieno;1,1,pieno;0,2,pieno;-1,1,pieno" titolo="Le schéma montre le carré de l’unité. Son image est le carré ombragé de l’aire deux"}
:::

:::esempio{titolo="Une inversion transforme une droite en cercle"}
Considérer $w=\dfrac1z$ et écrire $w=p+iq$, avec $p,q$ réel. L’inverse est $z=\dfrac1w$. Puisque la partie réelle de $\dfrac1w$ est $\dfrac{p}{p^2+q^2}$, l’image de la droite $\operatorname{Re}z=2$ se compose des points $w\ne0$ satisfaisant $p=2(p^2+q^2)$. La complétion du carré donne
$$
\left(p-\frac14\right)^2+q^2=\frac1{16}.
$$
C’est le cercle avec le centre $\dfrac14$ sur l’axe réel et le rayon $\dfrac14$, avec l’origine enlevée. En effet, $w=0$ satisfait à l’équation obtenue après multiplication par $p^2+q^2$, mais l’inverse n’est défini que pour $w\ne0$. Le point $z=2$ se trouve sur la droite et les cartes à $w=\dfrac12$, le point le plus droit du cercle.

Le même calcul détermine l’image du demi-plan $\operatorname{Re}z>2$. L’inégalité devient $p>2(p^2+q^2)$, de sorte que le côté gauche de l’équation du cercle est inférieur à $\dfrac1{16}$. Le disque ouvert qui en résulte exclut déjà l’origine, qui se trouve sur sa limite. Chaque point du disque a donc une préimage dans le demi-plan requis.
:::
