---
titolo: "Transformée de Fourier et convolution"
sommario: "Convention et propriétés de la transformée de Fourier, convolution, formule d’inversion et théorème de Plancherel. Introduction aux distributions et applications aux équations différentielles."
---

## Convention de la transformée de Fourier et conditions d’existence<span id="convention-de-transformation-et-conditions-dexistence"></span>

Une fonction périodique a des fréquences Fourier discrètes. Pour une fonction sur la droite réelle, la fréquence peut prendre n’importe quelle valeur réelle.

:::definizione{#fourier titolo="La transformée de Fourier"}
Pour $f\in L^1(\mathbb R)$, nous adoptons la convention
$$
\widehat f(\xi)=\int_{\mathbb R}f(x)e^{-i\xi x}\,dx.
$$
La variable $\xi$ est la fréquence angulaire. La transformation est limitée et continue, satisfait $\|\widehat f\|_\infty\le\|f\|_1$, et tend vers zéro comme $|\xi|\to\infty$ par le lemme de Riemann–Lebesgue. La continuité découle de la convergence dominée. Le déclin à l’infini est prouvé d’abord pour les fonctions d’étapes supportées de façon compacte, puis par densité dans $L^1$.

La convention fixe les facteurs de $2\pi$ dans l’inversion de Fourier et le théorème de Plancherel. Tous les exercices de ce chapitre utilisent cette définition.
:::

:::osservazione
La valeur $\widehat f(0)=\int_{\mathbb R} f$ est l’intégrale signée de la fonction originale. Si la fonction est réelle, alors à $\xi\ne0$ on obtient la partie réelle en pesant $f$ avec $\cos(\xi x)$ et la partie imaginaire en la pondérant avec $-\sin(\xi x)$. Si $f$ est réelle et paire, le second intégrande est impair et son intégrale est nulle. La première intégrale vaut le double de l’intégrale sur la demi-droite positive. Cela permet de détecter un terme imaginaire fallacieux avant de terminer le calcul.

Pour prouver la continuité, supposons $\xi_n\to\xi$. Le facteur $e^{-i\xi_nx}$ converge pour chaque $x$ et a un module. La fonction dominante commune est $|f|$, donc la convergence dominée donne $\widehat f(\xi_n)\to\widehat f(\xi)$. Pour prouver la désintégration à l’infini, prenez d’abord l’indicateur de $[a,b]$. Sa transformation est une différence de deux exponentielles divisée par $i\xi$ et a un module au plus $\dfrac2{|\xi|}$. Pour une fonction générale, environ $f$ dans $L^1$ par une fonction en échelon $g$. Le $\|\widehat f-\widehat g\|_\infty\le\|f-g\|_1$ lié contrôle l’erreur à toutes les fréquences, y compris comme la fréquence tend vers l’infini.
:::

:::osservazione
En fait, la transformation est uniformément continue sur toute la droite réelle. Pour comparer deux fréquences une distance $|h|$ à part, calculer $e^{-i\xi x}$, qui a module un, et estimer
$$
\left|\widehat f(\xi+h)-\widehat f(\xi)\right|
\le \int_{\mathbb R}|f(x)|\left|e^{-ihx}-1\right|\,dx .
$$
Le deuxième facteur à droite tend vers zéro pour chaque $x$ et est au plus deux. La convergence dominée donne donc une limite indépendante de $\xi$. Si $f$ s’annule en dehors de $[-A,A]$, avec $A>0$, nous obtenons également une estimation explicite. En effet, $\left|e^{-ihx}-1\right|=2\left|\sin\left(\dfrac{hx}{2}\right)\right|\le |hx|$, donc la différence entre les valeurs de transformation est au maximum $A|h|\|f\|_1$. Cela limite le changement de la transformation sous un changement de fréquence, tandis que le lemme de Riemann–Lebesgue décrit sa valeur à haute fréquence.
:::

## Transformées usuelles

:::esempio{#esempi-fourier titolo="Intervalles, exponentielles et gaussiennes"}
Pour $a>0$,
$$
\widehat{\mathbf1_{[-a,a]}}(\xi)=\frac{2\sin(a\xi)}{\xi},\qquad
\widehat{\mathbf1_{[-a,a]}}(0)=2a.
$$
Intégrer l’exponentielle de $-a$ à $a$. La valeur à zéro est obtenue par continuité. L’intégration séparée sur les deux demi-droites donne
$$
\widehat{e^{-a|x|}}(\xi)=\frac1{a+i\xi}+\frac1{a-i\xi}
=\frac{2a}{a^2+\xi^2}.
$$
Pour le Gaussien,
$$
\widehat{e^{-ax^2}}(\xi)=\sqrt{\frac\pi a}\,e^{-\frac{\xi^2}{4a}}.
$$
Une preuve différencie la transformation par rapport à $\xi$, s’intègre par parties, et obtient l’équation $F'=-\dfrac{\xi}{2a}F$. La valeur initiale est l’intégrale gaussienne $F(0)=\sqrt{\dfrac\pi a}$.
:::

:::osservazione
Pour prouver la formule gaussienne, définissez $g(x)=e^{-ax^2}$ et $F=\widehat g$. Nous pouvons différencier en fonction de la fréquence car $xg$ est intégrable. Comme $g'=-2axg$, nous obtenons
$$
F'(\xi)=\frac{i}{2a}\int_{\mathbb R}g'(x)e^{-i\xi x}\,dx.
$$
L’intégration par parties donne $i\xi F(\xi)$ pour l’intégrale à droite. Le signe moins dans l’équation $F'=-\dfrac{\xi}{2a}F$ vient donc de $i^2=-1$. Multiplier par $e^{\frac{\xi^2}{4a}}$ montre que $F(\xi)e^{\frac{\xi^2}{4a}}$ est constant. Sa valeur est déterminée à zéro. Ce calcul évite de déplacer le chemin d’intégration dans le plan complexe et n’utilise que les deux opérations justifiées par les estimations d’intégration.
:::

:::esempio{titolo="Durée d’une impulsion et espacement des zéros"}
Pour l’impulsion sur $[-a,a]$, la transformation a la valeur $2a$ au centre. Il s’annule à $\xi=\dfrac{k\pi}{a}$ pour $k\in\mathbb Z\setminus\{0\}$. Le doublement de $a$ double la valeur à zéro et réduit de moitié l’espacement entre les zéros consécutifs de chaque côté de l’origine. Le pic central est donc plus élevé et plus étroit. La transformation alterne en signe entre les zéros successifs car le dénominateur garde son signe sur chaque demi-droite pendant que le sinus change de signe.

::grafico{f="2*sin(x)/x;2*sin(2*x)/x" punti="0,2,pieno;0,4,pieno;1.570796,0,pieno;3.141593,0,pieno" nomi="ξ,F" xmin=-10 xmax=10 ymin=-1.25 ymax=4.65 legenda="\frac{2\sin(\xi)}{\xi};\frac{2\sin(2\xi)}{\xi}" titolo="Les transformations des impulsions sur $[-1,1]$ et $[-2,2]$ ont leurs premiers zéros positifs à $\pi$ et $\dfrac{\pi}{2}$, respectivement"}
:::

:::esempio{titolo="Deux vitesses de décroissance en haute fréquence"}
Avec $a=1$, les deux côtés exponentiel et le Gaussien ont des transformations positives. La transformation de la première a une queue d’ordre $\xi^{-2}$, car la multiplier par $\xi^2$ donne une limite de $2$. Le Gaussian dans le domaine de fréquence se désintègre plus vite que n’importe quelle puissance. Pour chaque $m>0$, nous avons $|\xi|^m e^{-\dfrac{\xi^2}{4}}\to0$. La différence est également liée à la douceur des fonctions originales. Le Gaussien a des dérivées intégrables de chaque ordre, tandis que le première dérivée de $e^{-|x|}$ a un saut à zéro.

::grafico{f="2/(1+x^2);sqrt(pi)*exp(-x^2/4)" nomi="ξ,F" xmin=-7 xmax=7 ymin=-0.2 ymax=2.3 legenda="\frac{2}{1+\xi^2};\sqrt{\pi}e^{-\frac{\xi^2}{4}}" titolo="Dans le domaine fréquentiel, la gaussienne décroît plus vite que la transformée de l’exponentielle bilatérale"}
:::

:::esempio{titolo="Deux impulsions de signes opposés"}
Soit $p$ l’indicateur de $[0,1]$ moins l’indicateur de $[1,2]$. Les intervalles ont la même longueur, de sorte que l’intégrale de $p$ est zéro et $\widehat p(0)=0$. Pour $\xi\ne0$, l’intégration sur les deux intervalles donne
$$
\begin{aligned}
\widehat p(\xi)
&=\frac{1-e^{-i\xi}}{i\xi}
  -\frac{e^{-i\xi}-e^{-2i\xi}}{i\xi}\\[6pt]
&=\frac{(1-e^{-i\xi})^2}{i\xi}.
\end{aligned}
$$
Le premier facteur $1-e^{-i\xi}$ provient de l’intégration sur un intervalle de longueur un. La seconde apparaît lorsque nous soustrayez la contribution du deuxième intervalle, qui est déplacé par un. Pour $\xi$ près de zéro, le rapport $\dfrac{1-e^{-i\xi}}{\xi}$ tend vers $i$, donc $\widehat p(\xi)=i\xi+o(\xi)$. Les intégrales des impulsions s’annulent, expliquant le zéro à l’origine. Le terme linéaire mesure le changement de la transformation près de ce zéro.
:::

## Translations, modulations et changements d’échelle

::::teorema{#proprieta-fourier titolo="Propriétés algébriques"}
Pour $f\in L^1$, $a,b\in\mathbb R$ et $c\ne0$,
$$
\begin{aligned}
\mathcal F[f(x-a)](\xi)&=e^{-ia\xi}\widehat f(\xi),\\
\mathcal F[e^{ibx}f(x)](\xi)&=\widehat f(\xi-b),\\
\mathcal F[f(cx)](\xi)&=\frac1{|c|}\widehat f\left(\frac\xi c\right).
\end{aligned}
$$
La transformation est linéaire. Si $f$ est réelle et paire, sa transformée est réelle et paire. Si elle est réelle et impaire, sa transformée est imaginaire pure et impaire. Ainsi, une translation dans l’espace introduit un facteur de phase, tandis que la modulation déplace les fréquences.

:::dimostrazione
Les trois intégrales peuvent être réduites à la définition de $\widehat f$. La translation et la mise à l’échelle préservent l’intégrité, et la modulation multiplie l’intégrande par un facteur de module un. Pour la translation, définissez $y=x-a$ pour obtenir
$$
\begin{aligned}
\mathcal F[f(x-a)](\xi)
&=\int_{\mathbb R} f(y)e^{-i\xi(y+a)}\,dy\\
&=e^{-ia\xi}\widehat f(\xi).
\end{aligned}
$$
Pour la modulation, ajouter les exposants donne
$$
\begin{aligned}
\mathcal F[e^{ibx}f(x)](\xi)
&=\int_{\mathbb R} f(x)e^{-i(\xi-b)x}\,dx\\
&=\widehat f(\xi-b).
\end{aligned}
$$
Pour l’échelle, la substitution $y=cx$ introduit le facteur de mesure $\dfrac1{|c|}$ parce que les limites sont inversées lorsque $c<0$. Le noyau devient $e^{-i\frac{\xi}{c}y}$, donc
$$
\mathcal F[f(cx)](\xi)
=\frac1{|c|}\int_{\mathbb R} f(y)e^{-i\frac{\xi}{c}y}\,dy
=\frac1{|c|}\widehat f\left(\frac{\xi}{c}\right).
$$
La linéarité découle de la linéarité de l’intégrale absolument convergente. Si la fonction est réelle et paire, son produit par le sinus est impair et son produit par le cosinus est pair en tant que fonction de $x$. La première intégrale s’annule et la seconde est paire en $\xi$. Pour une fonction réelle impaire, c’est le terme en cosinus qui s’annule. La contribution restante, celle du sinus, est imaginaire pure et impaire en $\xi$.
:::
::::

:::esempio{titolo="Décalage d’une bande de fréquences"}
Prendre $g(x)=e^{-x^2}$ et définissez $f(x)=e^{3ix}g(x)$. Multiplier par $e^{-i\xi x}$ et combiner les exposants donne $e^{-i(\xi-3)x}g(x)$. La transformation de $f$ est donc la $\widehat g(\xi-3)$ Gaussienne, avec son maximum à $\xi=3$. Un facteur réel $\cos(3x)$ est la moitié de la somme des deux modulations $e^{3ix}$ et $e^{-3ix}$. Ainsi, pour $g(x)\cos(3x)$, nous obtenons deux copies décalées, centrées sur $3$ et $-3$, chacune avec le coefficient $\dfrac12$. La symétrie s’accorde avec le fait que la fonction de départ est réelle et paire.

::grafico{f="sqrt(pi)*exp(-x^2/4);sqrt(pi)*exp(-(x-3)^2/4);sqrt(pi)/2*(exp(-(x-3)^2/4)+exp(-(x+3)^2/4))" nomi="ξ,F" xmin=-8 xmax=8 ymin=-0.15 ymax=2.2 legenda="\widehat g(\xi);\widehat g(\xi-3);\mathcal F[g\cos(3x)]" titolo="La modulation complexe déplace le Gaussian en fréquence. Le cosinus donne une somme de deux copies symétriquement placées"}
:::

:::osservazione
La loi de mise à l’échelle doit également tenir compte de $c<0$. Avec $u=cx$ la direction d’intégration est inversée, de sorte que la substitution donne le facteur $\dfrac1{|c|}$. Le signe de $c$ reste dans l’argument $\dfrac{\xi}{c}$ et reflète donc la fréquence. Lorsque $c>1$ la fonction originale est compressée sur la droite réelle, tandis que sa transformation s’étend et que sa valeur à zéro diminue d’un facteur de $c$. La valeur à zéro peut être vérifiée directement en intégrant la fonction graduée.
:::

:::osservazione
Pour toute fonction réelle intégrable, qu’elle soit paire, impaire ou ni paire ni impaire, le passage au conjugué de l’intégrale donne $\overline{\widehat f(\xi)}=\widehat f(-\xi)$. Les fréquences opposées ont donc le même module, des parties réelles égales et des parties imaginaires opposées. Par exemple, si $g$ est réelle et paire et que l’on pose $f(x)=g(x-1)$, alors
$$
\widehat f(\xi)=(\cos\xi-i\sin\xi)\widehat g(\xi).
$$
La translation introduit généralement une partie imaginaire. Comme $\widehat g$ est réelle et paire, le facteur cosinus donne la partie réelle paire et le facteur sinus la partie imaginaire impaire. En particulier, la transformation d’un exponentiel décalé à deux faces a même module même lorsque la fonction originale est centrée loin de l’origine.
:::

## Dérivation et multiplication

::::teorema{#derivate-fourier titolo="Dérivation et fréquence"}
Si $f$ est absolument continu sur chaque intervalle compact et $f,f'\in L^1(\mathbb R)$, alors
$$
\widehat{f'}(\xi)=i\xi\widehat f(\xi).
$$
Si $f$ et $xf$ appartiennent à $L^1$, alors
$$
\frac d{d\xi}\widehat f(\xi)=-i\,\widehat{xf}(\xi),\qquad
\widehat{xf}(\xi)=i\,\widehat f'(\xi).
$$
Pour les fonctions de Schwartz, ces opérations peuvent être répétées à n’importe quel ordre. En particulier, $\widehat{f''}=-\xi^2\widehat f$.

:::dimostrazione
Pour prouver la première identité, intégrer par parties en ce qui concerne $x$. Sur $[-R,R]$, avec $R>0$, cela donne
$$
\int_{-R}^{R}f'(x)e^{-i\xi x}\,dx
=\big[f(x)e^{-i\xi x}\big]_{-R}^{R}
+i\xi\int_{-R}^{R}f(x)e^{-i\xi x}\,dx .
$$
Les limites de $f$ à chaque extrémité de la droite existent parce que le changement entre deux points dans la même queue est limité par l’intégrale du module de $f'$ entre ces points. Les deux limites sont nulles parce que $f$ est intégrable. Ainsi, le terme limite tend vers zéro et les intégrales convergent absolument. Pour la deuxième identité, différencier par rapport à $\xi$. Le taux d’accroissement du facteur exponentiel a un module au plus $|x|$, de sorte que son produit avec $f$ est dominé par $|xf(x)|$. Prendre la limite sous l’intégrale introduit le facteur $-ix$ et prouve la formule.
:::
::::

:::esempio{titolo="Dérivée d’une gaussienne"}
Pour $g(x)=e^{-x^2}$, nous avons $g'(x)=-2xe^{-x^2}$. Puisque $g$ et $g'$ sont à la fois intégrables et $g$ ont tendance à zéro aux deux extrémités de la droite, nous pouvons intégrer par parties sur un intervalle fini et passer à la limite. Cela donne $\widehat{g'}(\xi)=i\xi\sqrt{\pi}e^{-\dfrac{\xi^2}{4}}$. La transformation est purement imaginaire, comme prévu pour une dérivée réel et impair. Il s’annule également à zéro parce que l’intégrale de $g'$ est la différence entre deux limites zéro. Pour différencier la transformation elle-même, nous différencions plutôt sous l’intégrale. Le module du taux d’accroissement de l’exponentielle est limité par $|x|$, de sorte que la fonction de domination requise est $|xg(x)|$.

::grafico{f="sqrt(pi)*exp(-x^2/4);sqrt(pi)*x*exp(-x^2/4)" nomi="ξ,F" xmin=-6 xmax=6 ymin=-1.9 ymax=2.05 legenda="\widehat g(\xi);\operatorname{Im}\widehat{g'}(\xi)" titolo="La dérivation multiplie la transformée par $i\xi$. Le graphique montre la partie imaginaire de $\widehat{g'}$"}
:::

:::esempio{titolo="Courbure de la transformée à la fréquence nulle"}
Pour $f=\mathbf1_{[-2,2]}$, la fonction et ses produits avec $x$ et $x^2$ sont intégrables, donc nous pouvons différencier deux fois par rapport à $\xi$. Chaque dérivée de l’exponentiel introduit un facteur $-ix$. Poser $\xi=0$ après différenciation donne
$$
\begin{aligned}
\widehat f'(0)&=-i\int_{-2}^{2}x\,dx=0,\\[6pt]
\widehat f''(0)&=-\int_{-2}^{2}x^2\,dx=-\frac{16}{3}.
\end{aligned}
$$
La première intégrale est nulle, car l’intégrande est impair. La seconde a un signe moins parce que $(-i)^2=-1$. Comme $\widehat f(0)=4$, l’extension Taylor à zéro donne $\widehat f(\xi)=4-\dfrac83\xi^2+o(\xi^2)$. L’élargissement du sinus dans la formule $\dfrac{2\sin(2\xi)}{\xi}$ donne le même coefficient. Le calcul à l’aide de moments fonctionne également lorsque l’intégrale de Fourier n’a pas de forme fermée élémentaire.
:::

## Convolution

:::definizione{#convoluzione titolo="Convolution et transformée de Fourier"}
Pour $f,g\in L^1(\mathbb R)$, le **la convolution** est
$$
(f*g)(x)=\int_{\mathbb R}f(x-y)g(y)\,dy.
$$
Pour les fonctions d’indicateur, cette mesure intégrale mesure le chevauchement de leurs appuis. Par exemple, l’intersection de $[0,1]$ et $[x-1,x]$ a une longueur pour $x=1$.
:::

::::teorema{#teorema-convoluzione titolo="Transformée d’un produit de convolution"}
Si $f,g\in L^1(\mathbb R)$, la convolution existe presque partout, appartient à $L^1$, et satisfait $\|f*g\|_1\le\|f\|_1\|g\|_1$. En outre,
$$
\widehat{f*g}=\widehat f\,\widehat g.
$$
Par exemple, la combinaison de deux indicateurs d’intervalle identiques donne une fonction triangulaire dont la transformation est le carré de la transformation de l’indicateur.

:::dimostrazione
D’abord, nous montrons que le produit est absolument intégrable dans les deux variables. La substitution $u=x-y$ conserve la mesure dans $x$. Par le théorème de Tonelli,
$$
\begin{aligned}
\int_{\mathbb R}\int_{\mathbb R}|f(x-y)|\,|g(y)|\,dy\,dx
&=\int_{\mathbb R}|g(y)|
 \left(\int_{\mathbb R}|f(u)|\,du\right)dy\\
&=\|f\|_1\|g\|_1.
\end{aligned}
$$
Cette quantité est finie. D’où l’intégrale interne existe pour presque chaque $x$, et l’inégalité de triangle donne la liaison sur $\|f*g\|_1$. Le noyau Fourier a un module, donc le théorème de Fubini s’applique également à l’intégrale complexe. La même substitution donne
$$
\begin{aligned}
\widehat{f*g}(\xi)
&=\int_{\mathbb R}\int_{\mathbb R}f(u)g(y)e^{-i\xi(u+y)}\,du\,dy\\
&=\left(\int_{\mathbb R}f(u)e^{-i\xi u}\,du\right)
 \left(\int_{\mathbb R}g(y)e^{-i\xi y}\,dy\right)\\
&=\widehat f(\xi)\widehat g(\xi).
\end{aligned}
$$
:::
::::

:::osservazione
Pour les fonctions Schwartz, nous avons également $\widehat{fg}=\dfrac1{2\pi}\widehat f*\widehat g$. La convolution de deux indicateurs d’intervalles équivaut à la longueur de leur chevauchement après translation. Pour $\mathbf1_{[0,a]}*\mathbf1_{[0,a]}$, cela donne la fonction triangulaire égale à $x$ sur $[0,a]$, à $2a-x$ sur $[a,2a]$, et à zéro ailleurs.
:::

:::esempio{titolo="Recouvrement de deux intervalles de longueurs différentes"}
Pour $f=\mathbf1_{[0,2]}$ et $g=\mathbf1_{[0,1]}$, avec $x$ fixe, la condition $f(x-y)=1$ est équivalente à $x-2\le y\le x$. L’intégrande est donc un sur l’intersection de $[x-2,x]$ et $[0,1]$ et zéro ailleurs. Avec l’augmentation de $x$, la longueur de l’intersection augmente de zéro à un sur $[0,1]$, reste à un sur $[1,2]$, et tombe de un à zéro sur $[2,3]$. Le graphique est un trapèze. La surface sous elle est $2$, égale au produit des masses $\int f=2$ et $\int g=1$.

::grafico{linee="0,0 1,1 2,1 3,0" poligoni="0,0 1,1 2,1 3,0" punti="1,1,pieno;2,1,pieno" xmin=-0.4 xmax=3.55 ymin=-0.2 ymax=1.4 titolo="La convolution de $\mathbf1_{[0,2]}$ et $\mathbf1_{[0,1]}$ est constante là où l’intervalle plus court se situe entièrement dans le plus long"}
:::

:::osservazione
Pour justifier l’échange des intégrales dans la transformation de $f*g$, d’abord considérer la double intégrale du module. La substitution $u=x-y$ donne $\int |g(y)|\int|f(u)|\,du\,dy=\|f\|_1\|g\|_1$. Ce produit est fini, donc le théorème de Fubini s’applique également avec le facteur $e^{-i\xi x}$ présent. Après substitution, $e^{-i\xi x}=e^{-i\xi u}e^{-i\xi y}$. Chaque facteur dépend alors d’une seule variable, et les deux intégrales se séparent.
:::

:::esempio{titolo="Moyenne d’une exponentielle sur un intervalle mobile"}
Soit $f(x)=e^{-|x|}$ et $g=\mathbf1_{[0,1]}$. Dans la convolution, intégrer d’abord par rapport à la variable de l’indicateur, puis définir $u=x-y$. Cela donne
$$
(f*g)(x)=\int_0^1 e^{-|x-y|}\,dy
=\int_{x-1}^{x} e^{-|u|}\,du.
$$
L’intervalle a la longueur un, donc cette intégrale est la moyenne de $f$ sur l’intervalle se terminant à $x$. Si $x\le0$, l’intervalle entier se situe sur la demi-droite négative et l’intégrande est $e^u$. Si $x\ge1$, l’intervalle est sur la demi-droite positive et l’intégrande est $e^{-u}$. Pour $0<x<1$, l’intervalle passe à zéro, donc nous évaluons les deux contributions séparément. Le résultat est
$$
(f*g)(x)=\begin{cases}
e^x-e^{x-1},&x\le 0,\\
2-e^{x-1}-e^{-x},&0<x<1,\\
e^{1-x}-e^{-x},&x\ge1.
\end{cases}
$$
La fonction est positive même en dehors de $[0,1]$ parce que l’exponentielle est positive partout sur la droite réelle. Le théorème fondamental du calcul donne également $f(x)-f(x-1)$ pour la dérivée de la moyenne. Puisque $f$ est continu même à zéro, la dérivée de la convolution est continue aux deux points où la formule change.
:::

## Inversion et théorème de Plancherel

::::teorema{#inversione-fourier titolo="Formule d’inversion de Fourier et identité de Plancherel"}
Si $f,\widehat f\in L^1$, alors
$$
f(x)=\frac1{2\pi}\int_{\mathbb R}\widehat f(\xi)e^{i\xi x}\,d\xi
$$
presque partout et à chaque point où $f$ est continu. La transformation s’étend par densité de $L^1\cap L^2$ à tout $L^2$. Nous avons écrit $\langle f,g\rangle=\int_{\mathbb R}f(x)\overline{g(x)}\,dx$ pour le produit intérieur
$$
\|\widehat f\|_2^2=2\pi\|f\|_2^2,\qquad
\langle\widehat f,\widehat g\rangle=2\pi\langle f,g\rangle.
$$
C’est le théorème de Plancherel. Pour une fonction supposée appartenir seulement à $L^2$, sa transformation est définie par une limite standard sans supposer que l’intégrale ordinaire converge. Avec le facteur $\dfrac1{\sqrt{2\pi}}$, la transformation est un opérateur unitaire.

:::dimostrazione
**Inversion.** Multipliez $\widehat f(\xi)$ par $e^{-\varepsilon \xi^2}$, avec $\varepsilon>0$, pour exprimer l’intégrale inverse comme une convolution. Substituer la définition de $\widehat f$ et interchanger les intégrales donne
$$
\frac1{2\pi}\int_{\mathbb R} e^{-\varepsilon\xi^2}\widehat f(\xi)e^{i\xi x}\,d\xi
=\int_{\mathbb R}\frac{e^{-\frac{(x-y)^2}{4\varepsilon}}}{\sqrt{4\pi\varepsilon}}f(y)\,dy.
$$
L’échange est justifié par $\|f\|_1\int e^{-\varepsilon\xi^2}\,d\xi<\infty$, et la formule gaussienne évalue l’intégrale interne. Comme $\varepsilon\downarrow0$, la condition $\widehat f\in L^1$ permet à la limite de passer sous l’intégrale sur la gauche. A droite, le noyau a une masse et se concentre autour de $y=x$. À un point de continuité, l’intégrale de la différence $f(y)-f(x)$ est petite dans un voisinage de $x$. En dehors de ce voisinage, le terme impliquant $f(y)$ est limité par $\|f\|_1$ fois le maximum du noyau là, qui tend vers zéro. La masse de queue multipliée par $|f(x)|$ tend également à zéro. Cela prouve une inversion ponctuelle à chaque point de continuité.

Le même calcul donne l’égalité presque partout pour toute fonction en $L^1$ avec une transformation intégrable. Écrire $K_\varepsilon$ pour le noyau gaussien dans l’identité et $F$ pour l’intégrale inverse sans le facteur $e^{-\varepsilon \xi^2}$. La convergence vers $F$ est uniforme car pour chaque $x$, l’erreur est limitée par
$$
\frac{1}{2\pi}\int_{\mathbb R}|\widehat f(\xi)|\big|e^{-\varepsilon\xi^2}-1\big|\,d\xi,
$$
qui tend vers zéro. D’autre part, comme le noyau a une intégrale, l’inégalité triangle et le théorème de Tonelli donnent
$$
\|K_\varepsilon*f-f\|_1
\le\int_{\mathbb R}K_\varepsilon(y)\|f(\cdot-y)-f\|_1\,dy.
$$
La translation est continue dans la norme $L^1$. Cela tient d’abord pour des fonctions continues de support compact et ensuite suit par densité, puisque la translation préserve la norme. Près de zéro la différence à droite est donc petite. Loin de zéro, il est au maximum de $2\|f\|_1$, et la masse du noyau y tend vers zéro. Cela donne une convergence dans la norme $L^1$ à $f$. Sur chaque intervalle borné, la convergence uniforme donne également la convergence de la norme $L^1$ à $F$ sur cet intervalle. Par unicité de la limite, $F=f$ presque partout.

**le théorème de Plancherel.** Nous prouvons d’abord l’identité du produit intérieur pour les fonctions Schwartz, qui sont lisses et se désintègrent rapidement avec tous leurs dérivées. Ecrivez la formule d’inversion pour $g$, prendre son conjugué complexe, et remplacer-la par $\int f(x)\overline{g(x)}\,dx$. Le facteur $e^{-i\xi x}$ apparaissant après conjugaison est celui de la définition de $\widehat f$. L’ordre d’intégration peut être inversé parce que $f$ et $\widehat g$ appartiennent tous deux à $L^1$, donc
$$
\int_{\mathbb R} f(x)\overline{g(x)}\,dx
=\frac1{2\pi}\int_{\mathbb R}\widehat f(\xi)\overline{\widehat g(\xi)}\,d\xi.
$$
La prise de $g=f$ donne l’estimation nécessaire pour étendre le résultat aux fonctions de $L^2$. En effet, si $(f_n)$ est une suite de fonctions Schwartz convergentes dans $L^2$ à $f$, l’application de l’identité à $f_n-f_m$ montre que leurs transformations forment une suite Cauchy dans $L^2$. Si une suite d’approximation différente est choisie, l’application de l’identité à la différence des deux approximations donne la même limite. C’est en ce sens que la transformation en $L^2$ dépend uniquement de la classe d’équivalence de $f$.

Si $f$ appartient à $L^1\cap L^2$, les deux définitions de sa transformation sont presque partout. Pour vérifier cela, environ $f$ par des fonctions lisses de support compact, d’abord tronquer la fonction et ensuite lisser chaque troncation. Les approximations peuvent être choisies pour converger dans les deux normes. L’inégalité $\|\widehat f_n-\widehat f\|_\infty\le\|f_n-f\|_1$ donne une convergence uniforme à la transformation définie par l’intégrale. L’identité de Plancherel donne une convergence en $L^2$ à la transformation étendue. Sur chaque intervalle borné, les deux limites sont également atteintes dans la norme $L^2$, donc elles sont presque partout. Ainsi, lorsque les deux hypothèses sont retenues, nous pouvons calculer la transformation par intégration et ensuite appliquer l’identité standard au résultat.

La transformation normalisée préserve la norme et a fermé la portée parce que $L^2$ est complet. L’inverse donné par la formule d’inversion cartographie également les fonctions de Schwartz à Schwartz. En effet, les identités de différenciation et de multiplication peuvent être itérées parce que chaque dérivée d’une fonction Schwartz, multiplié par n’importe quelle puissance de la variable, est intégrable. L’image de la transformation normalisée contient donc les fonctions Schwartz. Comme ils sont denses en $L^2$, l’image est de $L^2$.
:::
::::

:::esempio{titolo="Calcul d’une intégrale à l’aide du théorème de Plancherel"}
Pour $f(x)=e^{-|x|}$, nous avons $\int|f|^2=2\int_0^\infty e^{-2x}\,dx=1$. La transformation est $\dfrac2{1+\xi^2}$. L’identité standard donne
$$
4\int_{\mathbb R}\frac{d\xi}{(1+\xi^2)^2}=2\pi,
\qquad
\int_{\mathbb R}\frac{d\xi}{(1+\xi^2)^2}=\frac{\pi}{2}.
$$
Le facteur $4$ provient du passage au carré du numérateur de la transformation. Le facteur $2\pi$ dépend de la convention. Avec la même fonction, nous pouvons vérifier la constante d’inversion à $x=0$. Nous avons $\dfrac1{2\pi}\int_{\mathbb R}\dfrac2{1+\xi^2}\,d\xi=1=f(0)$, puisque l’intégrale de $\dfrac1{1+\xi^2}$ peut être évaluée à l’aide de l’arctangente.

::grafico{f="4/(1+x^2)^2" area="4/(1+x^2)^2;0;-4;4" nomi="ξ,E" xmin=-5 xmax=5 ymin=-0.25 ymax=4.55 titolo="La densité spectrale d’énergie est $|\widehat f(\xi)|^2$. Son intégrale sur toute la droite réelle est $2\pi$"}
:::

:::attenzione
Pour $f=\mathbf1_{[-1,1]}$, la transformation $\dfrac{2\sin \xi}{\xi}$ appartient à $L^2$ mais pas à $L^1$. En effet, sur les intervalles de longueur fixe autour de points où $|\sin\xi|=1$, nous avons $|\sin\xi|\ge\dfrac12$. La contribution de ces intervalles à l’intégrale du module est minorée par une constante strictement positive multipliée par la série harmonique. Le théorème de Plancherel s’applique toujours parce que $f$ est carré intégrable. L’intégrité absolue requise par la formule d’inversion indiquée ici doit être vérifiée séparément.
:::

## Distributions tempérées

:::definizione{#distribuzioni titolo="Distributions et masse de Dirac"}
L’espace de Schwartz $\mathcal S$ est composé de fonctions lisses dont les dérivées de chaque ordre se désintègrent plus rapidement que toute puissance inverse. Une distribution tempérée est une fonction linéaire continue sur $\mathcal S$. Le delta de Dirac est $\langle\delta_a,\varphi\rangle=\varphi(a)$, et la dérivée de distribution est défini par
$$
\langle T',\varphi\rangle=-\langle T,\varphi'\rangle.
$$
La transformation s’étend par dualité via $\langle\widehat T,\varphi\rangle=\langle T,\widehat\varphi\rangle$, en utilisant le couplage bilinéaire pour les distributions. Cela donne $\widehat{\delta_a}(\xi)=e^{-ia\xi}$, $\widehat1=2\pi\delta_0$ et $\widehat{T'}=i\xi\widehat T$. La dérivée de distribution de la fonction Heaviside est $\delta_0$. Son saut donne une masse de point.
:::

:::esempio{titolo="Échelon de Heaviside et dérivée au sens des distributions"}
Pour une fonction de test $\varphi$, la distribution associée à $H=\mathbf1_{(0,+\infty)}$ agit en intégrant $\varphi$ sur la demi-droite positive. Donc
$$
\langle H',\varphi\rangle=-\int_0^\infty\varphi'(x)\,dx=\varphi(0),
$$
Parce que $\varphi(x)\to0$ à l’infini. La dérivée classique de $H$ s’annule de l’origine. La dérivée de distribution enregistre également le saut. Dans la figure, la flèche indique le point où le delta de masse on agit.

::grafico{linee="-2,0 0,0;0,1 2,1" punti="0,0,pieno;0,1,vuoto" vettori="0,0,0,1.6,δ₀" xmin=-2.2 xmax=2.25 ymin=-0.25 ymax=1.9 titolo="Le saut unitaire de la fonction de Heaviside en zéro fait apparaître la masse ponctuelle $\delta_0$ dans sa dérivée au sens des distributions"}
:::

:::esempio{titolo="Saut de la dérivée d’une exponentielle bilatérale"}
Soit $g(x)=e^{-a|x|}$, avec $a>0$. La fonction est continue et est absolument continue sur chaque intervalle compact, de sorte que sa première dérivée de distribution est presque partout en accord avec sa dérivée ordinaire. À gauche de l’origine, la dérivée est $ae^{ax}$ et tend vers $a$. À droite, il est $-ae^{-ax}$ et tend vers $-a$. Appliquer la définition de la dérivée de distribution à $g'$ et intégrer par parties sur chaque demi-droite. Pour une fonction de test $\varphi$, ceci donne
$$
\begin{aligned}
\langle g'',\varphi\rangle
&=a^2\int_{\mathbb R}g(x)\varphi(x)\,dx
+(-a-a)\varphi(0),\\[6pt]
g''&=a^2g-2a\delta_0.
\end{aligned}
$$
La masse a un coefficient $-2a$ car le saut est la limite à droite moins la limite à gauche. Le terme $a^2g$ représente le seconde dérivée ordinaire sur les deux demi-droites ouvertes. Prendre la transformation donne $-\xi^2\widehat g=a^2\widehat g-2a$. Puisque $a^2+\xi^2$ est positif, nous obtenons $\widehat g(\xi)=\dfrac{2a}{a^2+\xi^2}$, en récupérant le résultat de l’intégration directe. Dans ce calcul, la masse ponctuelle à l’origine détermine le numérateur de la transformation.
:::

## Application à l’équation de la chaleur

:::esempio{#calore-fourier titolo="Transformation d’un problème de Cauchy"}
Pour $u_t=\kappa u_{xx}$ sur la droite réelle, avec $\kappa>0$ et Schwartz données initiales $u_0$, prendre la transformation dans la variable $x$ pour obtenir
$$
\partial_t\widehat u=-\kappa\xi^2\widehat u,\qquad
\widehat u(t,\xi)=e^{-\kappa t\xi^2}\widehat u_0(\xi).
$$
Fourier inversion et le théorème de convolution donnent
$$
u(t,x)=G_t*u_0(x),\qquad
G_t(x)=\frac1{\sqrt{4\pi\kappa t}}e^{-\frac{x^2}{4\kappa t}}.
$$
Le noyau a une $1$ intégrale et se concentre à zéro sous la forme de $t\downarrow0$. La solution est lisse pour $t>0$ et converge vers les données initiales dans la limite.
:::


:::esempio{titolo="Évolution d’un profil initial gaussien"}
Pour $u_0(x)=e^{-x^2}$ et $\kappa=1$, commencer par $\widehat u_0(\xi)=\sqrt{\pi}e^{-\dfrac{\xi^2}{4}}$. Multiplier par $e^{-t\xi^2}$ change l’exposant en $-(t+\dfrac14)\xi^2$. Pour inverser, reconnaître un Gaussien avec le paramètre spatial $a=\dfrac1{1+4t}$. Le facteur nécessaire pour multiplier la transformation de ce Gaussian est $\dfrac1{\sqrt{1+4t}}$, donc
$$
u(t,x)=\frac1{\sqrt{1+4t}}e^{-\frac{x^2}{1+4t}}.
$$
Avec l’augmentation de $t$, la valeur à zéro diminue et la largeur augmente. L’intégrale de $x$ reste $\sqrt{\pi}$, puisque le facteur d’amplitude annule le facteur de l’intégrale gaussienne. Dans le domaine de fréquence, nous voyons la même conservation en évaluant à $\xi=0$, où le multiplicateur $e^{-t\xi^2}$ est égal à un.

::grafico{f="exp(-x^2);exp(-x^2/2)/sqrt(2);exp(-x^2/5)/sqrt(5)" xmin=-4 xmax=4 ymin=-0.1 ymax=1.18 legenda="t=0;t=\frac14;t=1" titolo="La diffusion de chaleur étend le profil initial. Les trois courbes ont la même masse $\sqrt{\pi}$"}
:::

:::osservazione
Pour montrer comment le noyau $G_t$ récupère les données initiales, écrivez $(G_t*u_0)(x)-u_0(x)$ comme l’intégrale de $G_t(y)[u_0(x-y)-u_0(x)]$. Pour $|y|<\delta$, la différence est faible par continuité uniforme de $u_0$. Pour $|y|\ge\delta$, la différence est au maximum de $2\|u_0\|_\infty$, et la masse du noyau à l’extérieur de $(-\delta,\delta)$ tend vers zéro. Pour voir cela, utilisez $y=\sqrt{4\kappa t}\,z$, qui envoie les paramètres des intervalles extérieurs à l’infini dans la variable $z$. Les deux estimations donnent une convergence uniforme pour les données initiales de Schwartz.

::grafico{f="exp(-x^2);exp(-x^2/4)" nomi="ξ,m" xmin=-5 xmax=5 ymin=-0.12 ymax=1.18 legenda="t=1;t=\frac14" titolo="Le multiplicateur $e^{-t\xi^2}$ est toujours égal à zéro et atténue les fréquences plus élevées"}
:::

:::osservazione
La diffusion préserve également le premier moment, l’intégrale du profil fois $x$. Pour les données initiales de Schwartz, le profil à chaque moment positif est aussi une fonction Schwartz, donc nous pouvons différencier sa transformation. À fréquence zéro, la dérivée du facteur $e^{-\kappa t\xi^2}$ est zéro et le facteur lui-même est un. La règle du produit donne donc
$$
\partial_\xi\widehat u(t,0)=\widehat u_0'(0),\qquad
\int_{\mathbb R}x\,u(t,x)\,dx=\int_{\mathbb R}x\,u_0(x)\,dx .
$$
Par exemple, le profil initial $u_0(x)=(x+1)e^{-(x+1)^2}$ a une intégrale nulle, car il est impair par rapport à $-1$. Pour calculer le premier moment, la substitution $y=x+1$ donne l’intégrale de $(y^2-y)e^{-y^2}$. Le terme impair s’annule et une intégration par parties donne $\dfrac{\sqrt\pi}{2}$ pour le terme quadratique. La solution a donc une masse zéro et un premier moment $\dfrac{\sqrt\pi}{2}$ en tout temps. Ces intégrales décrivent les différentes propriétés des données initiales et correspondent à la valeur et à la dérivée de la transformation à zéro, respectivement.
:::
