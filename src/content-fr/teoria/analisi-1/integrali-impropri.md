---
titolo: "Intégrales impropres"
sommario: "Extension de l’intégrale aux intervalles non bornés et aux fonctions non bornées. Les intégrales de référence et les critères de comparaison permettent d’étudier la convergence sans calculer de primitive."
---

## Intégrale sur un intervalle non borné

:::definizione{#integrale-su-intervallo-illimitato titolo="Intégrale sur un intervalle non borné"}
Soit $f : [a, +\infty) \to \mathbb{R}$ intégrable sur $[a, t]$ pour chaque $t > a$. L’**intégrale impropre** de $f$ sur $[a, +\infty)$ est
$$
\int_a^{+\infty} f(x)\,dx = \lim_{t \to +\infty} \int_a^{t} f(x)\,dx .
$$
L’intégrale est appelée

- **convergente**, si la limite existe et est finie ;
- **divergente**, si la limite est $+\infty$ ou $-\infty$ ;
- **oscillatoire**, si la limite n’existe pas.

Sur $(-\infty, b]$ la définition utilise la limite comme $t \to -\infty$ de l’intégrale sur $[t, b]$. La détermination de l’ensemble des trois cas, c’est-à-dire de son **comportement**, est le problème de ce chapitre.

::grafico{f="1/x^2" area="1/x^2;0;1;4" punti="4,0,pieno,t" xmin=-0.5 xmax=9 ymin=-0.15 ymax=1.25 titolo="L’intégrale sur $[1, t]$ est l’aire ombragée sous $y = \dfrac{1}{x^2}$ et égale $1 - \dfrac{1}{t}$ ; l’intégrale impropre est la limite de cette zone lorsque $t \to +\infty$, c’est-à-dire $1$"}

:::

:::esempio{titolo="Les trois comportements"}
$$
\int_1^{t} \frac{dx}{x^2} = 1 - \frac{1}{t} \to 1, \qquad
\int_1^{t} \frac{dx}{x} = \ln t \to +\infty, \qquad
\int_0^{t} \cos x \,dx = \sin t .
$$
La première intégrale **converge** et égale $1$ ; la seconde **diverge** ; la troisième est **oscillatoire**, car $\sin t$ comme $t \to +\infty$ oscille entre $-1$ et $1$ sans avoir de limite.
:::

:::osservazione
Le comportement dépend *seulement* de ce qui se passe près du point singulier. Pour $a < b$ les intégrales sur $[a, +\infty)$ et sur $[b, +\infty)$ diffèrent par la bonne intégrale sur $[a, b]$, donc ils ont le **même comportement**. C’est pourquoi les tests de ce chapitre ne nécessitent que des hypothèses **à partir d’un certain rang**, c’est-à-dire d’un point à l’autre.
:::

## Intégrale d’une fonction non bornée

:::definizione{#integrale-di-funzione-illimitata titolo="Intégrale d’une fonction non limitée près d’un point final"}
Soit $f : (a, b] \to \mathbb{R}$ intégrable sur $[t, b]$ pour chaque $t \in (a, b]$ et non consolidé près de $a$. Un ensemble
$$
\int_a^{b} f(x)\,dx = \lim_{t \to a^{+}} \int_t^{b} f(x)\,dx ,
$$
avec la même terminologie : convergent, divergent, oscillatoire. Si $f$ est non lié près de $b$, on utilise la limite comme $t \to b^{-}$ de l’intégrale sur $[a, t]$. Un point final proche de la fonction non bornée, ainsi qu’un point final infini, est appelé un **point singulier** de l’intégrale.
:::

:::esempio
$$
\int_t^{1} \frac{dx}{x} = -\ln t \to +\infty \quad (t \to 0^{+}),
\qquad
\int_t^{1} \frac{dx}{\sqrt{x}} = 2 - 2\sqrt{t} \to 2 .
$$
L’intégrale de $\dfrac{1}{x}$ sur $(0, 1]$ **diverge**, tandis que celle de $\dfrac{1}{\sqrt{x}}$ **converge** et égale $2$, même si les *deux* intégrandes tendent vers $+\infty$ comme $x \to 0^{+}$.

::grafico{f="1/sqrt(x);1/x" area="1/sqrt(x);0;0.0001;1" segmenti="1,0,1,1" xmin=-0.3 xmax=3 ymin=-0.3 ymax=6 titolo="Sur $(0, 1]$ l’aire ombragée sous $y = \dfrac{1}{\sqrt{x}}$ est finie et égale $2$ ; sous $y = \dfrac{1}{x}$ (en pointillés), qui pousse plus rapidement près de $0$, l’aire est infinie"}

:::

## Plusieurs points singuliers

:::definizione{#piu-punti-critici titolo="Intégrale avec plusieurs points singuliers"}
S’il y a plus d’un point singulier (deux paramètres, ou des points intérieurs près desquels la fonction n’est pas bornée), on fixe des points intermédiaires et l’intégrale **est divisé** en une somme d’intégrales avec un point singulier chacune. L’intégrale converge si *toutes* les pièces convergent, et sa valeur est la somme de leurs valeurs ; si *au moins une* pièce ne converge pas, l’intégrale **ne converge pas**. Par l’additivité de l’intégrale, le comportement et la valeur ne dépendent pas du choix des points intermédiaires.
$$
\int_0^{+\infty} \frac{dx}{\sqrt{x}\,(1 + x)}
= \int_0^{1} \frac{dx}{\sqrt{x}\,(1 + x)} + \int_1^{+\infty} \frac{dx}{\sqrt{x}\,(1 + x)}
$$
La première pièce a le point $0$ singulier, où l’intégrande n’est pas borné ; la seconde a le point $+\infty$ singulier.
:::

:::attenzione
Le **théorème fondamental de l’analyse** s’applique lorsque l’intégrande est continu sur l’intervalle fermé *entier*. Pour $\displaystyle\int_{-1}^{1} \frac{dx}{x^2}$, le calcul direct avec la primitive $-\dfrac{1}{x}$ donnerait $-2$, une valeur négative pour une fonction positive ; le point singulier $x = 0$ est intérieur, et chacune des deux intégrales sur $[-1, 0)$ et sur $(0, 1]$ divergent.

::grafico{f="1/x^2" area="1/x^2;0;-1;-0.001|1/x^2;0;0.001;1" asintoti="x=0" xmin=-2 xmax=2 ymin=-0.5 ymax=8 titolo="$y = \dfrac{1}{x^2}$ est positif sur $[-1, 0)$ et sur $(0, 1]$ et non consolidé près de $0$ : chacune des deux régions ombragées a une surface infinie"}

:::

## Intégrales de référence

Les critères de comparaison ramènent l’étude de chaque intégrale à quelques **les éléments constitutifs de référence ;** calculées une fois pour toutes.

::::teorema{#integrali-campione titolo="Intégrales de Riemann de référence"}
Pour $\alpha \in \mathbb{R}$ :
$$
\int_1^{+\infty} \frac{dx}{x^{\alpha}}
\ \text{Convergence si et seulement si } \alpha > 1,
\qquad
\int_0^{1} \frac{dx}{x^{\alpha}}
\ \text{Convergence si et seulement si } \alpha < 1 .
$$
En cas de convergence, les valeurs sont $\dfrac{1}{\alpha - 1}$ et $\dfrac{1}{1 - \alpha}$. A l’infini les puissances qui convergent sont celles qui tendent vers $0$ *plus vite* que $\dfrac{1}{x}$ ; près de $0$ les puissances qui convergent sont celles qui tendent à l’infini *plus lentement* que $\dfrac{1}{x}$. Les deux conditions sont incompatibles, donc $\displaystyle\int_0^{+\infty} \frac{dx}{x^{\alpha}}$ **ne converge pas** pour toute valeur de $\alpha$. Ces intégrales servent de référence pour appliquer les critères de comparaison.

::grafico{f="1/sqrt(x);1/x;1/x^2" segmenti="1,0,1,1" punti="1,1,pieno" xmin=-0.3 xmax=5 ymin=-0.3 ymax=4 titolo="Courbes de $y = \dfrac{1}{\sqrt{x}}$ (en couleur), de $y = \dfrac{1}{x}$ (en pointillés) et de $y = \dfrac{1}{x^2}$ (en rouge). Pour $x > 1$, la courbe la plus basse est celle de $\dfrac{1}{x^2}$. Pour $0 < x < 1$, c’est celle de $\dfrac{1}{\sqrt{x}}$"}

:::dimostrazione
Pour $\alpha \neq 1$, une primitive de $x^{-\alpha}$ est donc $\dfrac{x^{1 - \alpha}}{1 - \alpha}$,
$$
\int_1^{t} \frac{dx}{x^{\alpha}} = \frac{t^{1 - \alpha} - 1}{1 - \alpha} .
$$
Si $\alpha > 1$ l’exposant $1 - \alpha$ est négatif, donc $t^{1 - \alpha} \to 0$ et l’intégrale **converge** vers la valeur $\dfrac{1}{\alpha - 1}$. Si $\alpha < 1$ l’exposant est positif, donc $t^{1 - \alpha} \to +\infty$ et l’intégrale divergent. Pour $\alpha = 1$, on a $\displaystyle\int_1^{t} \frac{dx}{x} = \ln t \to +\infty$. Près de $0$, pour $\alpha \neq 1$,
$$
\int_t^{1} \frac{dx}{x^{\alpha}} = \frac{1 - t^{1 - \alpha}}{1 - \alpha} ;
$$
comme $t \to 0^{+}$ la puissance $t^{1 - \alpha}$ tend vers $0$ si $\alpha < 1$, avec convergence à la valeur $\dfrac{1}{1 - \alpha}$, et tend vers $+\infty$ si $\alpha > 1$, avec divergence. Pour $\alpha = 1$, on a $\displaystyle\int_t^{1} \frac{dx}{x} = -\ln t \to +\infty$.
:::
::::

:::esempio{titolo="Une zone finie et une aire infinie"}
L’aire sous $y = \dfrac{1}{x^{2}}$ sur $[1, +\infty)$ est **finie** et égale $1$, alors que l’aire sous $y = \dfrac{1}{x}$ est **infini**, même si les deux fonctions ont tendance à $0$. Le comportement de l’intégrale mesure le *taux* auquel l’intégrande tend vers $0$.

::grafico{f="1/x" area="1/x;0;1;10" punti="1,1,pieno" xmin=-0.5 xmax=10 ymin=-0.15 ymax=1.25 titolo="$y = \dfrac{1}{x}$ sur $[1, +\infty)$, donc l’intégrale diverge"}

::grafico{f="1/x^2" area="1/x^2;0;1;10" punti="1,1,pieno" xmin=-0.5 xmax=10 ymin=-0.15 ymax=1.25 titolo="$y = \dfrac{1}{x^2}$ sur $[1, +\infty)$ : l’intégrale converge et égale $1$"}

:::

::::teorema{#campione-logaritmico titolo="Référence intégrée au logarithme"}
Pour $\beta \in \mathbb{R}$ :
$$
\int_2^{+\infty} \frac{dx}{x\,(\ln x)^{\beta}} \ \text{Convergence si et seulement si } \beta > 1 .
$$
Pour $\beta > 0$, l’intégrande tend vers $0$ plus vite que $\dfrac{1}{x}$ et plus lentement que chaque $\dfrac{1}{x^{\alpha}}$ avec $\alpha > 1$, donc la comparaison avec les puissances laisse le comportement *indéterminé* ; ce point de référence couvre le **cas intermédiaires**.

:::dimostrazione
Avec la substitution $u = \ln x$, $du = \dfrac{dx}{x}$,
$$
\int_2^{t} \frac{dx}{x\,(\ln x)^{\beta}} = \int_{\ln 2}^{\ln t} \frac{du}{u^{\beta}} ,
$$
et $\ln t \to +\infty$ comme $t \to +\infty$, donc l’intégrale a le même comportement que $\displaystyle\int_{\ln 2}^{+\infty} \frac{du}{u^{\beta}}$. Le déplacement du paramètre inférieur de $1$ à $\ln 2$ ne modifie pas le comportement, d’où la référence des puissances donne **convergence** *si et seulement si* $\beta > 1$.
:::
::::

## Critère de comparaison

::::teorema{#criterio-del-confronto titolo="Critère de comparaison"}
Soit $f, g : [a, +\infty) \to \mathbb{R}$ intégrable sur $[a, t]$ pour chaque $t > a$, avec $0 \leq f(x) \leq g(x)$ pour chaque $x \geq a$.

- Si $\displaystyle\int_a^{+\infty} g(x)\,dx$ converge, alors $\displaystyle\int_a^{+\infty} f(x)\,dx$ converge.
- Si $\displaystyle\int_a^{+\infty} f(x)\,dx$ diverge, alors $\displaystyle\int_a^{+\infty} g(x)\,dx$ diverge.

La proposition tient aussi pour un point singulier fini, avec les inégalités requises près du point singulier. Le test établit le comportement en comparant l’intégrande avec un repère, *sans* chercher une primitive.

:::dimostrazione
La fonction intégrale $F(t) = \displaystyle\int_a^{t} f(x)\,dx$ est croissante puisque, pour $t_1 < t_2$, la différence $F(t_2) - F(t_1) = \displaystyle\int_{t_1}^{t_2} f(x)\,dx$ est positive ou nulle du fait que $f \geq 0$. Supposons que l’intégrale de $g$ converge avec la valeur $S$. La fonction $G(t) = \displaystyle\int_a^{t} g(x)\,dx$ est également croissante, car $g \geq f \geq 0$. Puisque $G$ est croissante et tend vers $S$, on a $G(t) \leq S$ pour tout $t$. La monotonicité de l’intégrale par rapport à l’intégrande donne alors
$$
F(t) \leq G(t) \leq S \qquad \text{pour tout } t > a ,
$$
$F$ est donc **croissante et majorée**. En posant $\Lambda = \sup F \in \mathbb{R}$, pour chaque $\varepsilon > 0$ il existe $t_0$ avec $F(t_0) > \Lambda - \varepsilon$, et pour chaque monotonicité $t > t_0$ donne
$$
\Lambda - \varepsilon < F(t_0) \leq F(t) \leq \Lambda ,
$$
$F(t) \to \Lambda$ comme $t \to +\infty$ et l’intégrale de $f$ **converge**. La deuxième partie est la **contraposée** de la première, puisque si l’intégrale de $g$ converge, alors par ce qui vient d’être prouvé l’intégrale de $f$ convergerait aussi.
:::
::::

:::osservazione
Si l’intégrande est positif ou nul, la fonction intégrale est croissante. Par le même argument de monotonie *que* dans la preuve précédente, sa limite **existe toujours**, finie ou égale à $+\infty$. L’intégrale d’une fonction non négative converge ou diverge donc vers $+\infty$ ; le comportement oscillatoire ne peut se produire qu’avec des intégrandes qui changent de signe, comme $\cos x$.
:::

:::esempio
$$
\int_1^{+\infty} \frac{2 + \sin x}{x^3}\,dx
$$
Pour chaque $x$ on a $1 \leq 2 + \sin x \leq 3$, donc $0 \leq \dfrac{2 + \sin x}{x^{3}} \leq \dfrac{3}{x^{3}}$. L’intégrale de $\dfrac{3}{x^{3}}$ sur $[1, +\infty)$ **converge**, car c’est l’indice de référence avec $\alpha = 3$ multiplié par la constante $3$, d’où l’intégrale donnée converge par le **critère de comparaison**.
:::

## Comparaison par passage à la limite

::::teorema{#confronto-asintotico titolo="Critère de comparaison par passage à la limite"}
Soient $f$ et $g$ soient positifs près du point singulier $c$ (un point final infini ou un point fini) et intégrables sur les intervalles fermés et limités qui ne touchent pas $c$. Si $f(x) \sim g(x)$ comme $x \to c$, alors les intégrales de $f$ et de $g$ près de $c$ ont le **même comportement**. Dans la pratique, $g$ est un point de référence, trouvé par les équivalences asymptotiques des limites standard ou par les extensions Taylor.

:::dimostrazione
Comme $\dfrac{f(x)}{g(x)} \to 1$, la définition de limite avec $\varepsilon = \dfrac{1}{2}$ donne un voisinage de $c$ dans lequel $\dfrac{1}{2} < \dfrac{f(x)}{g(x)} < \dfrac{3}{2}$, c’est-à-dire,
$$
\frac{1}{2}\,g(x) < f(x) < \frac{3}{2}\,g(x) .
$$
Si l’intégrale de $g$ converge, l’intégrale de $\dfrac{3}{2}\,g$ converge aussi, donc l’intégrale de $f$ converge par le **critère de comparaison**. Si l’intégrale de $g$ diverge, l’intégrale de $\dfrac{1}{2}\,g$ diverge également et, puisque $f > \dfrac{1}{2}\,g$, encore une fois par comparaison l’intégrale de $f$ diverge. Pour les intégrandes positifs, les comportements possibles ne sont *que* convergence et divergence, par la remarque sur la monotonicité de la fonction intégrale, donc dans les deux cas les intégrales de $f$ et de $g$ ont le même comportement.
:::
::::

:::richiamo{titolo="Critère de comparaison"}
Si $0 \leq f(x) \leq g(x)$ se rapproche du point singulier, la convergence de l’intégrale de $g$ implique la convergence de l’intégrale de $f$, et la divergence de l’intégrale de $f$ implique la divergence de l’intégrale de $g$.
:::

:::osservazione
Si $f$ et $g$ sont positifs et $\dfrac{f(x)}{g(x)} \to L$ comme $x \to c$, la comparaison s’adapte aux trois cas.

- $L \in (0, +\infty)$. Ensuite, $f \sim L\,g$ et les intégrales ont le même comportement, parce que la constante $L$ ne change *pas* le comportement.
- $L = 0$. Finalement $f(x) < g(x)$, donc si l’intégrale de $g$ converge, l’intégrale de $f$ converge.
- $L = +\infty$. Finalement $f(x) > g(x)$, donc si l’intégrale de $g$ diverge, l’intégrale de $f$ diverge.
:::

:::esempio
$$
\int_0^{1} \frac{dx}{\sin x}
$$
Comme $x \to 0^{+}$ on a $\sin x \sim x$ (limite standard), donc $\dfrac{1}{\sin x} \sim \dfrac{1}{x}$. La référence avec $\alpha = 1$ sur $(0, 1]$ divergent, d’où les divergences intégrales par **comparaison par passage à la limite**.

::grafico{f="1/sin(x);1/x" xmin=-0.2 xmax=2 ymin=-0.5 ymax=6 titolo="Au voisinage de $0$, les courbes de $y = \dfrac{1}{\sin x}$ et de $y = \dfrac{1}{x}$ (en pointillés) sont presque confondues, car $\sin x \sim x$"}

:::

## Ordres de décroissance et de divergence de l’intégrande<span id="ordres-de-décaissement-et-de-décompression-de-lintégrande"></span>

:::definizione{#ordine-di-infinitesimo titolo="Ordres de décroissance et de divergence"}
Une fonction positive $f$ a un **ordre de décroissance** $p > 0$ lorsque $x \to +\infty$ si $f(x) \sim \dfrac{c}{x^{p}}$ avec $c > 0$ ; elle a un **ordre de divergence** $p > 0$ lorsque $x \to x_0$ si $f(x) \sim \dfrac{c}{|x - x_0|^{p}}$. La comparaison avec les intégrales de référence donne les critères suivants.

- Comme $x \to +\infty$ l’intégrale **converge** si $p > 1$ et **diverge** si $p \leq 1$.
- Au point singulier fini, l’intégrale **converge** si $p < 1$ et **diverge** si $p \geq 1$.

L’ordre est déterminé en remplaçant les facteurs de l’intégrande par des fonctions asymptotiques équivalentes plus simples, obtenues à partir des limites standard et des extensions Taylor ; pour ces outils, voir le chapitre sur les limites et celui sur le calcul différentiel.
:::

:::esempio{titolo="Commande via une extension Taylor"}
$$
\int_0^{1} \frac{x - \sin x}{x^{\frac{7}{2}}}\,dx
$$
L’extension $\sin x = x - \dfrac{x^{3}}{6} + o(x^{3})$ donne $x - \sin x \sim \dfrac{x^{3}}{6}$ comme $x \to 0^{+}$, donc l’intégrande est asymptotique à $\dfrac{x^{3}}{6\,x^{\frac{7}{2}}} = \dfrac{1}{6\sqrt{x}}$. L’**ordre de déclenchement** au point singulier $0$ est $\dfrac{1}{2} < 1$, d’où la convergence intégrale.
:::

:::esempio{titolo="Commande par une limite standard"}
$$
\int_1^{+\infty} \ln\!\left(1 + \frac{1}{x^{2}}\right) dx
$$
Comme $x \to +\infty$ a $\dfrac{1}{x^{2}} \to 0$, et $\ln(1 + t) \sim t$ comme $t \to 0$, l’intégrande est donc asymptotique à $\dfrac{1}{x^{2}}$. L’**Ordre de désintégration** est $2 > 1$, d’où la convergence intégrale.
:::

## Convergence absolue

:::teorema{#convergenza-assoluta titolo="La convergence absolue implique la convergence"}
L’intégrale de $f$ **Convergence absolue** si l’intégrale de $|f|$ converge. Si $\displaystyle\int_a^{+\infty} |f(x)|\,dx$ converge, alors $\displaystyle\int_a^{+\infty} f(x)\,dx$ converge et l’inégalité suivante est maintenue
$$
\left| \int_a^{+\infty} f(x)\,dx \right| \leq \int_a^{+\infty} |f(x)|\,dx .
$$
On applique le critère de comparaison à la fonction positive ou nulle $f + |f| \leq 2\,|f|$ et on écrit $f = (f + |f|) - |f|$. Le même résultat vaut pour les singularités en un point fini. Les critères de comparaison exigent des intégrandes *non négatif*. Si l’intégrande change de signe, on considère donc sa valeur absolue et on applique ce théorème.
:::

:::esempio
$$
\int_1^{+\infty} \frac{\cos x}{x^{2}}\,dx
$$
On a $\left| \dfrac{\cos x}{x^{2}} \right| \leq \dfrac{1}{x^{2}}$ et l’indice de référence avec $\alpha = 2$ **converge**, donc l’intégrale **Convergence absolue** et converge donc.
:::

:::attenzione
L’implication inverse ne tient *pas* : $\displaystyle\int_1^{+\infty} \frac{\sin x}{x}\,dx$ converge, mais $\displaystyle\int_1^{+\infty} \frac{|\sin x|}{x}\,dx$ diverge, donc convergence absolue **ne signifie pas**.

::grafico{f="sin(x)/x;abs(sin(x))/x" area="sin(x)/x;0;1;20" xmin=-0.5 xmax=20.5 ymin=-0.4 ymax=1.1 titolo="Les aires colorées situées de part et d’autre de l’axe et délimitées par $y = \dfrac{\sin x}{x}$ se compensent et l’intégrale converge. La courbe de $y = \dfrac{|\sin x|}{x}$ (en pointillés) ramène les arcs négatifs au-dessus de l’axe et l’aire correspondante est infinie"}

:::

## Intégrales usuelles<span id="intégrales-standard"></span>

:::teorema{#integrali-notevoli titolo="Trois intégrales standard"}
$$
\int_0^{+\infty} e^{-x}\,dx = 1, \qquad
\int_{-\infty}^{+\infty} e^{-x^{2}}\,dx = \sqrt{\pi}, \qquad
\int_0^{+\infty} \frac{\sin x}{x}\,dx = \frac{\pi}{2} .
$$
La première est calculée avec la définition, puisque $\displaystyle\int_0^{t} e^{-x}\,dx = 1 - e^{-t} \to 1$. La seconde est l’**Intégrale gaussienne**, fondamentale en théorie des probabilités. Elle converge par comparaison. Pour $x \geq 1$, on a $x^{2} \geq x$ et, par croissance de l’exponentielle, $e^{-x^{2}} \leq e^{-x}$. Il y a deux singularités, mais l’intégrande est pair et l’intégrale est propre sur $[0, 1]$. Il suffit donc de démontrer la convergence sur $[1, +\infty)$. La valeur $\sqrt{\pi}$ est obtenue avec des intégrales doubles et est reportée au cours Analyse mathématique 2. La troisième converge, comme le prouve l’intégration par parties, mais **ne converge *pas* absolument** ; la valeur $\dfrac{\pi}{2}$ nécessite des outils plus avancés et est supposée. À $0$, l’intégrande $\dfrac{\sin x}{x}$ s’étend en continu, car il tend vers $1$, donc $0$ n’est pas un point singulier.

::grafico{f="exp(-x^2);exp(-x)" area="exp(-x^2);0;-3.2;3.2" xmin=-3.3 xmax=3.3 ymin=-0.2 ymax=1.3 titolo="L’aire colorée sous la gaussienne $y = e^{-x^2}$ vaut $\sqrt{\pi}$. Pour $x \geq 1$, la courbe se situe sous celle de $y = e^{-x}$ (en pointillés)"}

:::
