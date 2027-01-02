---
titolo: "Transformée de Laplace"
sommario: "Demi-plan de convergence, transformées usuelles, retards, convolution et inversion de la transformée de Laplace. Application aux équations différentielles avec conditions initiales."
---

## Transformée unilatérale et convergence

:::definizione{#laplace titolo="Transformée de Laplace"}
Pour une fonction localement intégrable sur $[0,\infty)$, nous définissons
$$
F(s)=\mathcal L[f](s)=\int_0^\infty e^{-st}f(t)\,dt,\qquad s\in\mathbb C,
$$
où l’intégrale converge absolument. Si $|f(t)|\le Me^{at}$ pour un $t$ suffisamment grand, l’intégrale converge pour $\operatorname{Re}s>a$. La transformation $F$ est holomorphe dans le demi-plan ouvert de convergence absolue. Il est appelé **unilatéral** parce que l’intégrale ne fonctionne que sur les temps non négatifs. Dans les problèmes initiaux de valeur, les données à zéro sont donc des valeurs de droite.

Pour $f=1$ l’intégrale est $\dfrac1s$ lorsque $\operatorname{Re}s>0$. Ainsi la transformation consiste en la formule avec son demi-plan de convergence.
:::

:::osservazione
Écrire $s=\sigma+i\omega$. Le facteur $e^{-st}$ a un module $e^{-\sigma t}$, donc l’estimation de la convergence dépend de $\sigma$. Pour $f(t)=e^t$, par exemple, le module de l’intégrande est $e^{-(\sigma-1)t}$. Si $\sigma>1$, l’intégrale du module est finie. Pour $\sigma=1$, le module est constant, même lorsque $\omega$ est non nul. L’intégrale définissant la transformation converge absolument dans le demi-plan ouvert à droite de la droite $\operatorname{Re}s=1$.

::grafico{nomi="σ,ω" xmin=-2 xmax=5 ymin=-3 ymax=3 uguale=1 poligoni="1,-3 5,-3 5,3 1,3" asintoti="x=1" punti="1,1,vuoto;2,1,pieno" titolo="Pour $f(t)=e^t$, le point $2+i$ se situe dans le demi-plan de convergence absolue. Le point $1+i$ est sur la limite, où le module de l’intégrande est égal à un."}
:::

:::attenzione
La formule rationnelle obtenue dans le demi-plan peut également prendre des valeurs en dehors de lui. Pour $f(t)=e^t$, la formule est $\dfrac1{s-1}$, qui évalue à $-1$ à $s=0$. Cependant, la définition intégrale de $\mathcal L[f](0)$ est $\int_0^\infty e^t\,dt$ et divergent. La valeur $-1$ appartient à la poursuite de la formule rationnelle.
:::

:::osservazione
Pour différencier en ce qui concerne $s$ à un point intérieur, choisissez un petit disque entièrement situé dans le demi-plan. Choisir-le de sorte qu’un demi-plan légèrement plus grand contenant encore le disque se trouve également dans la région de convergence absolue. Par rapport au poids dans le demi-plan plus grand, la différenciation introduit un facteur $t$ tout en laissant un certain amortissement exponentiel. La fonction $t e^{-\varepsilon t}$ est limitée pour $\varepsilon>0$, donc nous obtenons un uniforme lié intégrable sur le disque. Le même argument s’applique à chaque puissance de $t$ et justifie une différenciation répétée sous l’intégrale.
:::

:::esempio{titolo="Majoration de la croissance et détermination exacte du demi-plan de convergence"}
Soit $f(t)=e^{2t}-e^t$ pour $t\ge0$. Une limite utilisant $2e^{3t}$ suffit pour établir la convergence pour $\operatorname{Re}s>3$. Pour trouver le demi-plan exact, le facteur $f$ est $e^{2t}(1-e^{-t})$. Pour $t\ge\log 2$ le facteur $1-e^{-t}$ se situe entre $\dfrac12$ et $1$. Définit $\sigma=\operatorname{Re}s$. Le module de l’intégrande se situe alors entre
$$
\frac12 e^{-(\sigma-2)t}
\qquad\text{et}\qquad
e^{-(\sigma-2)t}.
$$
Pour $\sigma>2$, la borne supérieure est intégrable sur la queue. Pour $\sigma\le2$, l’intégrale des diverge. Sur un intervalle borné, le produit est continu, donc seule la queue détermine la convergence. Le demi-plan exact est $\operatorname{Re}s>2$. Les deux transformations élémentaires convergent là, donnant
$$
F(s)=\frac1{s-2}-\frac1{s-1}
=\frac1{(s-2)(s-1)}.
$$
:::

:::attenzione
Sur la frontière, nous devons examiner l’intégrande lui-même. Par exemple, avec $f(t)=\dfrac{e^{2t}}{(1+t)^2}$ et $\operatorname{Re}s=2$, le module est $\dfrac1{(1+t)^2}$, qui est intégrable sur la demi-droite. Avec $g(t)=\dfrac{e^{2t}}{1+t}$ le module sur la même droite est $\dfrac1{1+t}$, et son intégrale diverge. Les deux fonctions ont le même demi-plan ouvert de convergence. Leur comportement différent à la frontière vient du facteur laissé après l’annulation des deux exponentiels. Tous les points de convergence absolus se trouvent en dehors du demi-plan ouvert sur lequel l’holomorphicité a été prouvée.
:::

## Transformées usuelles

:::teorema{#tabella-laplace titolo="Puissances, exponentielles et fonctions trigonométriques"}
Pour les entiers $n\ge0$ et les paramètres $a\in\mathbb R$ et $b>0$,
$$
\begin{aligned}
\mathcal L[t^n](s)&=\frac{n!}{s^{n+1}}, &&\operatorname{Re}s>0,\\
\mathcal L[e^{at}](s)&=\frac1{s-a}, &&\operatorname{Re}s>a,\\
\mathcal L[\cos(bt)](s)&=\frac{s}{s^2+b^2}, &&\operatorname{Re}s>0,\\
\mathcal L[\sin(bt)](s)&=\frac b{s^2+b^2}, &&\operatorname{Re}s>0.
\end{aligned}
$$
Les formules de puissances suivent par intégration répétée par des parties, à partir de $\mathcal L[1]$. Pour le sinus et le cosinus, utilisez des exponentiels complexes. Par linéarité, les formules peuvent être combinées sur un demi-plan commun. Par exemple, $\mathcal L[t^2+3e^{-t}]=\dfrac2{s^3}+\dfrac3{s+1}$ pour $\operatorname{Re}s>0$.
:::

:::esempio{titolo="Calcul d’une transformée par intégration par parties"}
Pour $\operatorname{Re}s>0$, intégrer d’abord sur $[0,R]$. Utiliser $-\dfrac1s e^{-st}$ comme primitive de $e^{-st}$. Cela donne
$$
\begin{aligned}
\int_0^R t e^{-st}\,dt
&=-\frac{R e^{-sR}}s+\frac1s\int_0^R e^{-st}\,dt \\
&=-\frac{R e^{-sR}}s+\frac{1-e^{-sR}}{s^2}.
\end{aligned}
$$
Le premier terme tend vers zéro parce que $R e^{-\sigma R}\to0$ pour chaque $\sigma>0$. La seconde tend vers $\dfrac1{s^2}$. À partir de $t^2$, l’intégration par parties donne deux fois l’intégrale juste évaluée, divisée par $s$. En général, le facteur $n!$ provient des facteurs successifs $n,n-1,\ldots,1$.

::grafico{f="x*exp(-x);x*exp(-2*x)" xmin=0 xmax=6 ymin=0 ymax=0.48 nomi="t,y" area="x*exp(-x);0;0;6" punti="1,0.367879,pieno;0.5,0.183940,pieno" legenda="te^{-t};te^{-2t}" titolo="L’aire sous $te^{-t}$ sur toute la demi-droite est $\mathcal L[t](1)=1$. Avec la hausse de $s$ de $1$ à $2$, le poids devient $e^{-2t}$ et l’aire diminue à $\dfrac14$."}
:::

:::esempio{titolo="Sinus et cosinus à partir d’une même intégrale"}
Pour le cosinus écrire $\cos(bt)=\dfrac{e^{ibt}+e^{-ibt}}2$. Les deux transformations élémentaires sont $\dfrac1{s-ib}$ et $\dfrac1{s+ib}$, les deux convergent pour $\operatorname{Re}s>0$. La moitié de leur somme donne le numérateur $s$ et le dénominateur $s^2+b^2$. Pour sinus, le numérateur provient de la différence des mêmes termes divisés par $2i$ et égale $b$. Cette dérivation fonctionne pour $s$ complexe parce que l’identité d’Euler est appliquée avant l’intégration.
:::

:::esempio{titolo="Annulation d’un terme croissant"}
Soit $f(t)=\cosh(2t)$ et $g(t)=\sinh(2t)$. Les deux contiennent le terme de croissance $\dfrac12e^{2t}$, de sorte que leurs transformations sont définies pour $\operatorname{Re}s>2$. De la somme et de la différence des exponentiels que nous obtenons
$$
\begin{aligned}
\mathcal L[f](s)&=\frac{s}{s^2-4},\\
\mathcal L[g](s)&=\frac{2}{s^2-4}.
\end{aligned}
$$
La soustraction dans le demi-plan commun donne $\dfrac{s-2}{s^2-4}=\dfrac1{s+2}$. Pour trouver où cette dernière formule représente l’intégrale, revenez au signal original. Comme le terme croissant a le même coefficient dans les deux fonctions, leur différence est de $e^{-2t}$. Son intégrale Laplace converge déjà pour $\operatorname{Re}s>-2$. En particulier, la transformée de la différence existe en zéro et y vaut $\dfrac12$, alors que les deux intégrales prises séparément divergent. La linéarité donne donc un demi-plan suffisant de convergence. L’examen du signal donne le domaine exact après annulation.
:::

## Dérivées et conditions initiales

::::teorema{#derivate-laplace titolo="Transformées des dérivées"}
Supposons que $f,f'$ soit localement absolument continu et que $f,f',f''$ soit d’ordre exponentiel. Sur un demi-plan suffisamment loin à droite, l’intégration par parties donne
$$
\mathcal L[f']=sF(s)-f(0^+),\qquad
\mathcal L[f'']=s^2F(s)-sf(0^+)-f'(0^+).
$$
Aussi, $\mathcal L[t^nf]=(-1)^nF^{(n)}(s)$ aux points intérieurs du demi-plan de convergence. Les termes de valeur initiale transformons un problème de valeur initiale en une équation algébrique.

Pour $y'+ay=0$ avec $y(0)=c$, nous avons $(s+a)Y=c$ et donc $y(t)=ce^{-at}$. La valeur initiale apparaît dans le numérateur.

:::dimostrazione
L’intégration par les parties sépare la dérivée du signal de la dérivée du poids exponentiel. Sur $[0,R]$, le terme de la borne supérieure est $e^{-sR}f(R)$. Lorsque $\operatorname{Re}s$ dépasse la limite de croissance exponentielle pour $f$, le module de ce terme est limité par une décroissance exponentielle. Au point final inférieur, le poids est égal à un, laissant $-f(0^+)$. L’intégrale restante est $sF(s)$. Cela donne la formule de transformation pour le première dérivée.

Pour le seconde dérivée, appliquer le même argument à $f'$. L’hypothèse de croissance sur $f'$ garantit que le nouveau terme de borne supérieure tend aussi à zéro. Donc $\mathcal L[f'']=s\mathcal L[f']-f'(0^+)$. La substitution de la formule déjà prouvée montre pourquoi $f(0^+)$ est multiplié par $s$ alors que $f'(0^+)$ apparaît seul. La différenciation en ce qui concerne $s$ agit directement sur le noyau intégral. Chaque différenciation introduit un facteur $-t$. L’uniforme lié à sa marge d’amortissement exponentiel justifie la prise de chaque dérivée sous l’intégrale.
:::
::::

:::esempio{titolo="Terme de bord et dérivée de la transformée"}
Pour $f(t)=2+e^{-t}$, nous avons $f(0^+)=3$ et $F(s)=\dfrac2s+\dfrac1{s+1}$. L’évaluation de $sF(s)-3$ donne $-\dfrac1{s+1}$, en accord avec $f'(t)=-e^{-t}$. Le terme $3$ vient de l’évaluation du produit $e^{-st}f(t)$ au point final inférieur en intégration par parties.
$$
\int_0^R e^{-st} f'(t)\,dt
=e^{-sR}f(R)-f(0^+)+s\int_0^R e^{-st}f(t)\,dt.
$$
Pour $s$ suffisamment loin à droite, la contribution à $R$ tend vers zéro. Dans le même exemple, $-F'(s)=\dfrac2{s^2}+\dfrac1{(s+1)^2}$ est la transformation de $t(2+e^{-t})$. La différenciation par rapport à $t$ utilise la valeur initiale. La différenciation en ce qui concerne $s$ agit sur le poids de l’intégrale et introduit le facteur $-t$.

::grafico{f="2+exp(-x);-exp(-x)" xmin=0 xmax=6 ymin=-1.4 ymax=3.6 nomi="t,y" punti="0,3,pieno;0,-1,pieno" asintoti="y=2" legenda="f(t);f^\prime(t)" titolo="La fonction $f(t)=2+e^{-t}$ commence à $3$. La formule pour $\mathcal L[f']$ utilise cette valeur, alors que le graphique de $f'$ commence à $-1$."}
:::

:::attenzione
La formule pour $\mathcal L[f']$ nécessite la régularité du signal à travers chaque point intérieur. Prendre $f(t)=H(t-2)$. Sa dérivée ordinaire est nulle sur les deux morceaux, donc sa transformation s’annule. D’autre part, $f(0^+)=0$ et $F(s)=\dfrac{e^{-2s}}s$ pour $\operatorname{Re}s>0$. L’application directe de $sF(s)-f(0^+)$ donnerait $e^{-2s}$. L’étape a un saut à $2$, donc sur tout intervalle contenant ce point la fonction échoue l’hypothèse de continuité absolue.

Nous récupérons la transformation de la dérivée ordinaire en intégrant par des parties séparément sur les deux morceaux. Le terme de la limite à $2$ est évalué une fois à partir de la gauche et une fois à partir de la droite. Sa contribution totale est de
$$
e^{-2s}\bigl(f(2^-)-f(2^+)\bigr)=-e^{-2s}.
$$
Ce terme annule $sF(s)$, laissant zéro. Pour un signal continu avec un changement de pente, les valeurs latérales de la fonction sont en accord et les termes de la limite intérieure s’annulent. Ainsi, une marche et une rampe allumées en même temps nécessitent des contrôles de régularité différents avant d’appliquer la formule dérivée.
:::

## Décalages et retards

::::teorema{#ritardi titolo="Décalages en fréquence et en temps"}
Si $F=\mathcal L[f]$ et $a\in\mathbb R$, alors $\mathcal L[e^{at}f(t)](s)=F(s-a)$. Pour $\tau>0$ et la fonction Heaviside $H$,
$$
\mathcal L[H(t-\tau)f(t-\tau)](s)=e^{-\tau s}F(s).
$$
La deuxième formule suit en remplaçant $u=t-\tau$ dans l’intégrale commençant à $\tau$. Par exemple,
$$
\mathcal L[H(t-2)(t-2)^2]=\frac{2e^{-2s}}{s^3}.
$$
Un retard modifie à la fois le temps de mise en marche et l’argument de la fonction. Pour transformer $H(t-\tau)f(t)$, exprimer $f(t)$ en fonction de $t-\tau$.

::grafico{f="x*exp(-x);x" xmin=0 xmax=4 ymin=0 ymax=2.5 nomi="t,y" punti="1,0.367879,pieno" legenda="te^{-t};t" titolo="Multiplier $t$ par $e^{-t}$ laisse sa valeur à zéro inchangée et l’humidifie pour des temps positifs. Dans la transformation, $s$ est remplacé par $s+1$."}

:::dimostrazione
Pour le déplacement de fréquence, combiner les deux poids exponentiels. Pour le délai, déplacez l’origine vers l’heure de mise en marche. Si l’intégrale de $f$ converge absolument à $s-a$, alors
$$
\begin{aligned}
\mathcal L[e^{at}f(t)](s)&=\int_0^\infty e^{-st}e^{at}f(t)\,dt\\
&=\int_0^\infty e^{-(s-a)t}f(t)\,dt\\
&=F(s-a).
\end{aligned}
$$
Pour le retard, l’intégrande s’annule avant $\tau$. Si $F(s)$ converge absolument, la substitution $u=t-\tau$ donne
$$
\begin{aligned}
\int_\tau^\infty e^{-st}f(t-\tau)\,dt
&=\int_0^\infty e^{-s(u+\tau)}f(u)\,du\\
&=e^{-s\tau}\int_0^\infty e^{-su}f(u)\,du\\
&=e^{-s\tau}F(s).
\end{aligned}
$$
Dans l’intégrale du module, la même substitution introduit le facteur positif $e^{-\tau\operatorname{Re}s}$. Les signaux différés et originaux ont donc la même région de convergence absolue.
:::
::::

:::osservazione
La convergence absolue distingue également les deux opérations. La multiplication par $e^{at}$ remplace le poids $e^{-\sigma t}$ par $e^{-(\sigma-a)t}$, déplaçant une limite avec la partie réelle $\sigma_0$ à $\sigma_0+a$. Pour un délai, la substitution $u=t-\tau$ montre plutôt que l’intégrale du module est l’original multiplié par $e^{-\sigma\tau}$. Ainsi, un retard préserve l’ensemble de la convergence absolue, y compris les points de frontière qu’elle contient. Par exemple, la transformation de $H(t-2)e^{t-2}$ converge pour $\operatorname{Re}s>1$, comme pour $e^t$, alors que la transformation de $e^{-2t}e^t$ converge pour $\operatorname{Re}s>-1$.
:::

:::esempio{titolo="Une rampe retardée et une rampe tronquée"}
Considérer les $H(t-2)t$ et $H(t-2)(t-2)$. Les deux s’annulent avant $t=2$. Immédiatement après $t=2$, la première a une hauteur $2$, tandis que la seconde commence à zéro. L’écriture de $t=(t-2)+2$ pour $t>2$ donne
$$
\begin{aligned}
\mathcal L[H(t-2)t]
&=e^{-2s}\left(\frac1{s^2}+\frac2s\right),\\
\mathcal L[H(t-2)(t-2)]&=\frac{e^{-2s}}{s^2},
\qquad \operatorname{Re}s>0.
\end{aligned}
$$
Le terme supplémentaire $\dfrac{2e^{-2s}}s$ représente l’étape de la hauteur $2$ séparant les deux fonctions. La valeur attribuée à $H(0)$ n’affecte pas l’intégrale car elle ne modifie la fonction qu’à un seul point.

::grafico{linee="0,0 2,0;2,0 5,3;2,2 5,5" segmenti="2,0,2,2" punti="2,0,pieno;2,2,vuoto" xmin=0 xmax=5.4 ymin=-0.5 ymax=5.7 nomi="t,y" titolo="Après $t=2$, la rampe tronquée $H(t-2)t$ se trouve à deux unités au-dessus de la rampe retardée $H(t-2)(t-2)$. Le segment en pointillés indique la hauteur du saut de la première rampe."}
:::

::::teorema{#segnali-periodici titolo="Transformée d’un signal périodique"}
Soit $f$ localement intégrable et périodique avec la période $T>0$. Pour $\operatorname{Re}s>0$,
$$
\mathcal L[f](s)=\frac{\displaystyle\int_0^T e^{-st}f(t)\,dt}{1-e^{-sT}}.
$$
L’intégrale du numérateur décrit le signal sur une période. Le dénominateur explique la répétition de cette période dans le temps.

:::dimostrazione
Diviser l’intégrale sur les intervalles $[kT,(k+1)T]$. Sur l’intervalle indexé par $k$ set $t=kT+u$, avec $0\le u\le T$. Par périodicité $f(kT+u)=f(u)$, et les facteurs de poids exponentiels comme $e^{-skT}$ fois $e^{-su}$. Ainsi, chaque intégrale est la première multipliée par $e^{-skT}$. La somme des valeurs absolues des intégrales est limitée par une série géométrique avec un rapport $e^{-(\operatorname{Re}s)T}$ fois l’intégrale du module sur la première période. On peut donc résumer les contributions en utilisant la formule de la série géométrique.
:::
::::

:::esempio{titolo="Quand la durée d’activation diffère de la période"}
Pour un signal de la période $3$ qui prend la valeur $2$ seulement pendant la première unité de chaque période et qui est autrement éteint, le numérateur est $\dfrac{2(1-e^{-s})}{s}$. Le dénominateur est $1-e^{-3s}$ parce que le signal s’allume à des moments $0,3,6,\ldots$. Pour le petit $s>0$ positif, le produit $sF(s)$ approche $\dfrac23$, la moyenne sur une période. Le signal continue de sauter entre zéro et deux. Le nombre $\dfrac23$ donne la moyenne temporelle, tandis que le signal lui-même n’a pas de valeur finale.
:::

:::esempio{titolo="Une rampe interrompue au bout de deux unités de temps"}
Soit $f$ zéro jusqu’à $1$, soit $t-1$ entre $1$ et $3$, et zéro à nouveau après $3$. La première rampe commence à $1$ et continue de croître jusqu’à ce qu’un second terme l’annule. Pour $t>3$, la rampe est donnée par $(t-3)+2$. L’annulation nécessite donc une rampe et une marche allumée ensemble à $3$. Cela donne
$$
f(t)=H(t-1)(t-1)-H(t-3)\bigl((t-3)+2\bigr)
$$
et, pour $\operatorname{Re}s>0$,
$$
F(s)=\frac{e^{-s}}{s^2}
-e^{-3s}\left(\frac1{s^2}+\frac2s\right).
$$
Le signal a limité le support, de sorte que l’intégrale converge pour chaque complexe $s$. Le point $s=0$ doit être évalué en utilisant l’intégrale car les termes séparés contiennent des puissances négatifs de $s$. Avec le poids unitaire, l’intégrale est l’aire d’un triangle de base deux et de taille deux, à savoir $2$. C’est aussi la limite de la formule combinée puisque $s$ tend vers zéro, puisque le poids converge uniformément à un sur l’intervalle où le signal est actif.
:::

## Convolution et transformée de Laplace inverse

::::teorema{#convoluzione-laplace titolo="Convolution causale"}
Pour les fonctions locales intégrables d’ordre exponentiel,
$$
(f*g)(t)=\int_0^t f(t-u)g(u)\,du,\qquad
\mathcal L[f*g](s)=F(s)G(s)
$$
sur un demi-plan commun de convergence. La convolution est définie et finie presque partout. Le théorème de Fubini permet d’échanger les deux intégrales. Pour $a\ne b$,
$$
\mathcal L^{-1}\left[\frac1{(s+a)(s+b)}\right]
=\frac{e^{-at}-e^{-bt}}{b-a}.
$$
Le même résultat est obtenu par fractions partielles. La transformation inverse de $\dfrac1{(s+a)^m}$ est $\dfrac{t^{m-1}}{(m-1)!}e^{-at}$. Dans une décomposition partielle de fraction, un pôle d’ordre $m$ peut aussi contribuer à des termes avec des puissances inférieures du même dénominateur.

:::dimostrazione
Changer la région d’intégration de la région triangulaire $0\le u\le t$ en secteur dans les variables indépendantes $u$ et $v=t-u$. Si $\sigma=\operatorname{Re}s$ se trouve dans un demi-plan commun de convergence, nous obtenons
$$
\begin{aligned}
\int_0^\infty\int_0^t e^{-\sigma t}|f(t-u)|\,|g(u)|\,du\,dt
&=\int_0^\infty\int_0^\infty e^{-\sigma(v+u)}|f(v)|\,|g(u)|\,dv\,du\\
&=\left(\int_0^\infty e^{-\sigma v}|f(v)|\,dv\right)
\left(\int_0^\infty e^{-\sigma u}|g(u)|\,du\right)\\
&<\infty.
\end{aligned}
$$
La substitution linéaire a un déterminant de valeur absolue. Le produit est fini parce que les deux facteurs convergent absolument. Le théorème de Fubini assure donc que la convolution existe presque partout et nous permet de séparer l’intégrale complexe. Il s’ensuit que
$$
\begin{aligned}
\mathcal L[f*g](s)
&=\int_0^\infty\int_0^\infty e^{-s(v+u)}f(v)g(u)\,dv\,du\\
&=F(s)G(s).
\end{aligned}
$$
:::
::::

:::teorema{#inversione-laplace titolo="Unicité et formule d’inversion"}
Pour les fonctions localement intégrables d’ordre exponentiel, l’égalité de leurs transformations sur un demi-plan implique l’égalité des fonctions presque partout. Si les fonctions sont continues, l’égalité tient à chaque point. Pour les fonctions avec une régularité et un contrôle de croissance suffisants, par exemple les fonctions $C^1$ de l’ordre exponentiel dont les dérivées sur chaque pièce satisfont à une liaison similaire, l’inversion de Bromwich donne
$$
f(t)=\lim_{R\to\infty}\frac1{2\pi i}\int_{\gamma-iR}^{\gamma+iR}e^{st}F(s)\,ds
$$
pour $t>0$ aux points de continuité, avec $\gamma$ choisi dans le demi-plan de convergence. Pour les fonctions rationnelles appropriées dans les exercices, fractions partielles et une table de transformation donnent directement la transformation inverse.
:::

:::esempio{titolo="Domaine d’intégration et pôles multiples"}
Pour voir pourquoi la transformation d’une convolution est un produit, indiquez la variable de temps intérieur par $u$ et définissez $v=t-u$. La région $0\le u\le t$ devient le premier quadrant de $(u,v)$. Dans un demi-plan où les deux intégrales convergent absolument, l’intégrale du module sur le quadrant est le produit des intégrales absolues de $e^{-su}g(u)$ et $e^{-sv}f(v)$. Le théorème de Fubini nous permet alors de séparer les variables. A temps fixe $t$, l’intégrale originale utilise seulement des paires satisfaisant $u+v=t$.

::grafico{nomi="u,v" xmin=0 xmax=4.6 ymin=0 ymax=4.1 uguale=1 poligoni="0,0 3,0 0,3" linee="0,3 3,0" etichette="1.8,1.52,u+v=3" punti="3,0,pieno;0,3,pieno" titolo="Le triangle ombragé contient les paires de $u,v\ge0$ et $u+v\le3$. Au moment $t=3$ ne se jumele que sur le segment $u+v=3$ contribuer."}
:::

:::esempio{titolo="Convolution de deux exponentielles identiques"}
Pour $f=g=e^{-t}$, le produit $e^{-(t-u)}e^{-u}$ est constant par rapport à $u$ et équivaut à $e^{-t}$. L’intégrale sur $[0,t]$ est donc $te^{-t}$. Dans le domaine Laplace, les transformations sont identiques, et leur produit a un double pôle à $-1$. Pour des pôles distincts, les fractions partielles séparent les deux exponentielles. Pour un double pôle, le facteur $t$ provient directement de l’intégrale de convolution.

::grafico{f="x*exp(-x);exp(-x)-exp(-2*x)" xmin=0 xmax=6 ymin=0 ymax=0.47 nomi="t,y" punti="1,0.367879,pieno" legenda="te^{-t};e^{-t}-e^{-2t}" titolo="Les pôles distincts aux $-1$ et $-2$ donnent $e^{-t}-e^{-2t}$. Un double pôle à $-1$ donne $te^{-t}$, dont le maximum se produit à $t=1$."}
:::

:::osservazione
Pour choisir la droite d’inversion, commencez par le demi-plan sur lequel l’intégrale Laplace est valide. Si $s=\gamma+i\omega$, alors $F(\gamma+i\omega)$ est la transformation de Fourier de $e^{-\gamma t}f(t)$ étendue de zéro pour $t<0$, en utilisant la convention avec le noyau $e^{-i\omega t}$. L’inversion par rapport à $\omega$ récupère le signal amorti. Le facteur $e^{\gamma t}$ de la formule Bromwich restaure le signal original. L’unicité de la transformation de Fourier pour le signal amorti implique l’unicité de la transformation de Laplace.

::grafico{nomi="σ,ω" uguale=1 xmin=-3 xmax=3 ymin=-2.7 ymax=2.7 punti="-1,0,pieno;0,1,pieno;0,-1,pieno" vettori="1,-2.3,1,2.3,γ=1" titolo="Pour $F(s)=\dfrac1{(s+1)(s^2+1)}$, une droite d’inversion possible est $\operatorname{Re}s=1$, à droite des pôles $-1$ et $\pm i$."}
:::

:::esempio{titolo="Inversion d’une fraction rationnelle à pôle double par la méthode des résidus"}
Soit $F(s)=\dfrac{1}{(s+1)^2(s+2)}$. Pour $t>0$, choisissez la droite verticale $\operatorname{Re}s=0$ et fermez le contour à gauche avec un demi-cercle de rayon $R$ centré à zéro. Le long de l’arc, le module de $e^{st}$ est au plus un. Pour les grands $R$, la fonction rationnelle est limitée par une constante fois $R^{-3}$, tandis que la longueur de l’arc est $\pi R$. L’intégrale de l’arc tend donc à zéro. Dans la limite, l’intégrale le long de la droite est déterminée par les résidus aux deux pôles fermés.
$$
\begin{aligned}
\operatorname{Res}_{s=-2}\frac{e^{st}}{(s+1)^2(s+2)}
&=e^{-2t},\\
\operatorname{Res}_{s=-1}\frac{e^{st}}{(s+1)^2(s+2)}
&=\left.\frac d{ds}\frac{e^{st}}{s+2}\right|_{s=-1}
=(t-1)e^{-t}.
\end{aligned}
$$
La somme est $(t-1)e^{-t}+e^{-2t}$. Le pôle simple contribue à un exponentiel. Au double pôle, la dérivée agit à la fois sur $e^{st}$ et sur le facteur de dénominateur restant, donnant le terme supplémentaire $te^{-t}$. On peut vérifier le résultat en ajoutant les transformations des trois termes sur un dénominateur commun. La liaison sur l’arc utilisait à la fois la désintégration de la fonction rationnelle et le signe de $\operatorname{Re}s$ le long du contour.
:::

:::esempio{titolo="Convolution d’une rampe retardée et d’une exponentielle"}
Soit $f(t)=H(t-1)(t-1)$ et $g(t)=e^{-t}$. Dans la convolution intégrale, le facteur $f(t-u)$ est actif seulement lorsque $t-u>1$. Pour $t\le1$, l’intégrande entier s’annule. Pour $t>1$ l’intervalle se réduit à $0\le u\le t-1$. Le paramètre $v=t-1$ donne
$$
\begin{aligned}
(f*g)(t)
&=\int_0^v (v-u)e^{-u}\,du\\
&=v(1-e^{-v})-\bigl(1-(v+1)e^{-v}\bigr)\\
&=v-1+e^{-v}.
\end{aligned}
$$
Pour obtenir le deuxième terme dans la droite intermédiaire, intégrer $u e^{-u}$ par des pièces utilisant la primitive $-e^{-u}$. Dans le domaine Laplace, le même calcul devient $F(s)G(s)=\dfrac{e^{-s}}{s^2(s+1)}$. Le facteur rationnel a la fraction partielle de décomposition
$$
\frac1{s^2(s+1)}=\frac1{s^2}-\frac1s+\frac1{s+1}.
$$
Le tableau donne la réponse non différée $t-1+e^{-t}$. Le facteur $e^{-s}$ active la fonction à $1$ et remplace $t$ par $t-1$, récupérant l’expression obtenue directement. Au moment de l’activation, la valeur et la dérivée de droite sont nulles. Le retard dans la convolution est déjà visible dans les limites de l’intégration.
:::

## Problèmes de Cauchy et termes de forçage

:::esempio{#cauchy-laplace titolo="Équation du second ordre"}
Pour $y''+y=1$, $y(0)=0$ et $y'(0)=0$, nous obtenons
$$
(s^2+1)Y(s)=\frac1s,\qquad
Y(s)=\frac1{s(s^2+1)}=\frac1s-\frac{s}{s^2+1}.
$$
Donc $y(t)=1-\cos t$. La substitution vérifie $y''+y=1$ et les deux conditions initiales. Un terme de forçage retardé introduit un facteur $e^{-\tau s}$. Après inversion, appliquer le délai à la réponse causale.
:::

:::esempio{titolo="Réponse à un échelon retardé avec valeur initiale non nulle"}
Soit $y'+2y=H(t-1)$ avec $y(0)=1$. La transformation du côté gauche est $(s+2)Y(s)-1$. De
$$
Y(s)=\frac1{s+2}+\frac{e^{-s}}{s(s+2)}
$$
Nous pouvons identifier les réponses libres et forcées. Pour inverser le second terme, décomposez $\dfrac1{s(s+2)}=\dfrac12\left(\dfrac1s-\dfrac1{s+2}\right)$ et retardez le résultat. Nous obtenons
$$
y(t)=e^{-2t}+\frac12 H(t-1)\bigl(1-e^{-2(t-1)}\bigr).
$$
Avant l’application de l’étape, seule la réponse libre est présente. À $t=1$ le terme forcé s’annule et la solution reste continue. La solution satisfait à l’équation de $t\ne1$. Sa dérivée de droite dépasse la dérivée de gauche par une, en accord avec le saut dans le terme forçage. En gros temps, les désintégrations transitoires laissent la valeur $\dfrac12$.

::grafico{f="exp(-2*x)+0.5*(1-exp(-2*(0.5*(x-1+abs(x-1)))));exp(-2*x)" xmin=0 xmax=5 ymin=0 ymax=1.15 nomi="t,y" segmenti="1,0,1,0.135335" punti="1,0.135335,pieno" asintoti="y=0.5" legenda="y(t);e^{-2t}" titolo="À $t=1$ l’étape change la pente de la solution sans sauter dans sa valeur. La courbe en pointillés représente la réponse libre seule."}
:::

:::esempio{titolo="Problème de Cauchy avec forçage exponentiel"}
Considérer $y''+3y'+2y=e^{-3t}$ avec $y(0)=1$ et $y'(0)=-1$. Écrire $Y$ pour la transformation de $y$. Le terme $y''$ donne $s^2Y-s+1$ et $3y'$ donne $3sY-3$. Donc
$$
(s^2+3s+2)Y(s)=s+2+\frac1{s+3}.
$$
Facteur le dénominateur comme $(s+1)(s+2)$. La contribution des conditions initiales se réduit à $\dfrac1{s+1}$ parce que le facteur de numérateur $s+2$ s’annule. Le terme forçage conserve les deux facteurs de l’opérateur et introduit le facteur supplémentaire $s+3$. fractions partielles donnent
$$
\begin{aligned}
Y(s)
&=\frac1{s+1}+\frac1{(s+1)(s+2)(s+3)}\\
&=\frac{3}{2(s+1)}-\frac1{s+2}+\frac1{2(s+3)}.
\end{aligned}
$$
Par conséquent, $y(t)=\dfrac32e^{-t}-e^{-2t}+\dfrac12e^{-3t}$. Les deux premiers exponentiels résolvent l’équation homogène. Sur le troisième exponentielle, l’opérateur multiplie le coefficient par $(-3)^2+3(-3)+2=2$, donnant précisément $e^{-3t}$. Les coefficients sont un. Les coefficients multipliés par leurs exposants respectifs s’élèvent à moins un. Ces deux vérifications récupèrent directement les conditions initiales, sans revenir à l’équation algébrique pour $Y$.
:::

## Valeurs initiale et finale

:::osservazione{#valori-limite titolo="Hypothèses des théorèmes de la valeur initiale et de la valeur finale"}
Pour une fonction d’ordre exponentiel qui est droite-continue à l’origine, $\lim_{s\to+\infty}sF(s)=f(0^+)$. Pour une transformation rationnelle appropriée avec un continu inverse ordinaire pour $t>0$, le théorème de valeur finale exige que tous les pôles de $sF(s)$ aient des parties réelles strictement négatives. Dans cette condition, $\lim_{t\to\infty}f(t)=\lim_{s\to0^+}sF(s)$.

Pour $F(s)=\dfrac1{s+2}$, la valeur finale est zéro, en accord avec $e^{-2t}$. Pour $F(s)=\dfrac1{s^2+1}$, le produit $sF(s)$ a des pôles sur l’axe imaginaire, donc le critère ne s’applique pas. La fonction $\sin t$ n’a pas de valeur finale même si la limite algébrique à zéro existe.
:::

:::esempio{titolo="Vérification de la stabilité avant le calcul de la valeur finale"}
Pour $F(s)=\dfrac1{s(s+2)}$, le pôle à l’origine représente le niveau constant de la réponse. Le multipliage par $s$ ne laisse que le pôle à $-2$, donc le critère de valeur finale s’applique et donne $\dfrac12$. La transformation inverse $\dfrac12(1-e^{-2t})$ confirme le résultat. Pour $F(s)=\dfrac1{s(s-2)}$, par contre, le produit $sF(s)$ a un pôle positif à $2$. La fonction $\dfrac12(e^{2t}-1)$ grandit sans lien, même si la substitution formelle de $s=0$ dans la formule rationnelle donne la valeur finie $-\dfrac12$.

::grafico{f="0.5*(1-exp(-2*x));sin(x)" xmin=0 xmax=9 ymin=-1.2 ymax=1.2 nomi="t,y" asintoti="y=0.5" legenda="\dfrac12(1-e^{-2t});\sin t" titolo="La réponse $\dfrac12(1-e^{-2t})$ converge vers $\dfrac12$. La fonction $\sin t$ continue de osciller et n’a pas de valeur finale."}
:::

:::osservazione
Le théorème de valeur initial peut être compris en termes de poids qui se concentre près de l’origine. Pour $s>0$, la fonction $s e^{-st}$ s’intègre à une sur la demi-droite. Pour chaque $\varepsilon>0$, l’intégrale de ce poids de $\varepsilon$ vers l’avant est $e^{-s\varepsilon}$, qui tend vers zéro. Pour déduire la limite de $sF(s)$, soustrayez $f(0^+)$ de la fonction dans l’intégrale pondérée. Sur $[0,\varepsilon]$, la différence est uniformément petite par la continuité droite. Sur la queue, le poids domine la croissance exponentielle de $f$ pour les grandes $s$. Sur tout intervalle compact loin de l’origine, l’intégrale tend vers zéro parce que le poids se désintègre uniformément. La contribution restante tend donc à zéro.
:::

:::osservazione
Pour une transformation rationnelle correcte, le théorème de valeur finale peut être compris en décomposition de $F$ en fractions partielles. Si $sF$ a des pôles seulement dans le demi-plan gauche ouvert, $F$ peut avoir au plus un pôle simple supplémentaire à l’origine. Les transformations inverses des termes des autres pôles sont exponentielles en décomposition, multipliées par des polynômes pour des pôles répétés. Tous ces termes se décomposent à zéro. Le terme d’un simple pôle à l’origine a la forme $\dfrac As$ et correspond à une constante $A$. Le multipliage par $s$ et la prise de la limite à zéro donnent précisément ce coefficient. Pour un pôle sur l’axe imaginaire loin de l’origine, les termes sinusoïdaux peuvent persister indéfiniment.
:::

:::esempio{titolo="Pôles effectifs et valeur finale"}
Considérons la fonction rationnelle
$$
F(s)=\frac{s-2}{s(s-2)(s+1)} .
$$
Le facteur $s-2$ se trouve à la fois dans le numérateur et dans le dénominateur. Au $2$, le quotient a une singularité amovible, de sorte que le critère de valeur finale doit être appliqué à la fonction simplifiée. Cela donne $sF(s)=\dfrac1{s+1}$, avec un seul pôle à $-1$. La valeur finale est donc une. La décomposition $\dfrac1{s(s+1)}=\dfrac1s-\dfrac1{s+1}$ donne la transformation inverse $1-e^{-t}$, qui tend en effet à une.

Par comparaison, si le numérateur était $1$ et le dénominateur était $s(s-2)(s+1)$, il y aurait un pôle réel à $2$. Le coefficient de la fraction $\dfrac1{s-2}$ serait $\dfrac16$, obtenu en multipliant par $s-2$ et en évaluant à $2$. Cela introduisit le terme croissant $\dfrac16e^{2t}$. Les autres termes sont une constante et une exponentielle en décomposition, donc ils ne peuvent pas annuler cette croissance.
:::
