---
titolo: "Cauchy's theorem: existence, uniqueness and continuous dependence"
sommario: The Cauchy problem in integral form, the local existence and uniqueness theorem proved with the contraction mapping theorem, Picard iterates, the Peano funnel, the maximal solution, global existence, Gronwall's lemma and continuous dependence on the data.
---

## Cauchy problem and integral formulation

:::definizione{#problema-di-cauchy-e-soluzione titolo="Cauchy problem and solution"}
Let $A \subseteq \mathbb{R}^2$, let $f : A \to \mathbb{R}$ be a continuous function and let $(x_0, y_0) \in A$. A **solution** of the Cauchy problem
$$
\begin{cases}
y' = f(x, y) \\[4pt]
y(x_0) = y_0
\end{cases}
$$
is a function $y : I \to \mathbb{R}$, differentiable on an interval $I$ that contains $x_0$, such that $y(x_0) = y_0$ and such that $(x, y(x)) \in A$ and $y'(x) = f(x, y(x))$ for every $x \in I$. The interval $I$ is part of the solution. The chapter on differential equations provided the methods for computing the solutions of some classes of equations. This chapter establishes, without solving the equation, whether a solution exists, whether it is unique, on which interval it is defined and how it changes when the data change. For example, the problem $y' = y^2$, $y(0) = 1$ has the solution $y(x) = \dfrac{1}{1 - x}$ on the interval $(-\infty, 1)$. The function $f(x, y) = y^2$ is defined on the whole plane, whereas the solution is not defined on all of $\mathbb{R}$.
:::

:::definizione{#sistemi-e-ordine-n titolo="First-order systems and equations of order n"}
A **first-order system** in vector form is a problem
$$
\begin{cases}
Y' = F(x, Y) \\[4pt]
Y(x_0) = Y_0
\end{cases}
$$
in which the unknown is the vector-valued function $Y(x) = (y_1(x), \dots, y_n(x))$ and $F : A \to \mathbb{R}^n$ is continuous on $A \subseteq \mathbb{R} \times \mathbb{R}^n$. An equation of order $n$ in normal form, $y^{(n)} = g\bigl(x, y, y', \dots, y^{(n-1)}\bigr)$, with the initial conditions $y(x_0) = c_0$, $y'(x_0) = c_1$, $\dots$, $y^{(n-1)}(x_0) = c_{n-1}$, reduces to a first-order system with the unknowns $y_1 = y$, $y_2 = y'$, $\dots$, $y_n = y^{(n-1)}$:
$$
\begin{cases}
y_1' = y_2 \\[2pt]
\ \ \vdots \\[2pt]
y_{n-1}' = y_n \\[4pt]
y_n' = g(x, y_1, \dots, y_n)
\end{cases}
\qquad
Y(x_0) = (c_0, c_1, \dots, c_{n-1}) .
$$
The function $y$ solves the equation of order $n$ *if and only if* $Y = \bigl(y, y', \dots, y^{(n-1)}\bigr)$ solves the system. Therefore the theorems on first-order systems hold for equations of every order. For the pendulum equation $y'' = -\sin y$ with $y(0) = c_0$ and $y'(0) = c_1$ the system is $y_1' = y_2$, $y_2' = -\sin y_1$, that is, $F(x, y_1, y_2) = (y_2, -\sin y_1)$ and $Y_0 = (c_0, c_1)$.
:::

::::teorema{#lemma-di-volterra titolo="Volterra's lemma: integral formulation"}
Let $f : A \to \mathbb{R}$ be continuous, let $I$ be an interval that contains $x_0$ and let $y : I \to \mathbb{R}$ be a function with $(x, y(x)) \in A$ for every $x \in I$. The following two statements are equivalent.

- The function $y$ is differentiable on $I$ and solves the Cauchy problem $y' = f(x, y)$, $y(x_0) = y_0$.
- The function $y$ is continuous on $I$ and satisfies the **Volterra integral equation**
$$
y(x) = y_0 + \int_{x_0}^{x} f(t, y(t))\,dt \qquad \text{for every } x \in I .
$$

The integral equation contains the initial condition and requires only the continuity of $y$. The solutions of the Cauchy problem are therefore the fixed points of the operator that associates with a continuous function $u$ the function $y_0 + \displaystyle\int_{x_0}^{x} f(t, u(t))\,dt$, and this reading makes it possible to apply the contraction mapping theorem. For example, the problem $y' = y$, $y(0) = 1$ is equivalent to $y(x) = 1 + \displaystyle\int_0^x y(t)\,dt$, and the function $e^x$ satisfies the equation because $1 + \displaystyle\int_0^x e^t\,dt = 1 + (e^x - 1) = e^x$.

:::dimostrazione
Let $y$ be a solution of the Cauchy problem. The function $y$ is differentiable, hence continuous, and the function $t \mapsto f(t, y(t))$ is continuous on $I$ because it is a composition of continuous functions. Since $y'(t) = f(t, y(t))$, the derivative $y'$ is continuous, and by the fundamental formula of integral calculus
$$
y(x) - y(x_0) = \int_{x_0}^{x} y'(t)\,dt = \int_{x_0}^{x} f(t, y(t))\,dt .
$$
Since $y(x_0) = y_0$, we obtain the integral equation. Conversely, let $y$ be continuous on $I$ and a solution of the integral equation. The function $t \mapsto f(t, y(t))$ is continuous on $I$, so by the fundamental theorem of calculus the integral function $x \mapsto \displaystyle\int_{x_0}^{x} f(t, y(t))\,dt$ is differentiable and its derivative at $x$ equals $f(x, y(x))$. Therefore $y$ is differentiable and $y'(x) = f(x, y(x))$ for every $x \in I$. For $x = x_0$ the integral is zero, so $y(x_0) = y_0$.
:::
::::

:::osservazione
The lemma holds for systems with the same proof. The vector-valued function $Y$ solves $Y' = F(x, Y)$, $Y(x_0) = Y_0$ if and only if it is continuous and $Y(x) = Y_0 + \displaystyle\int_{x_0}^{x} F(t, Y(t))\,dt$, where the integral is computed component by component.
:::

## Functions that are Lipschitz continuous with respect to y

:::definizione{#lipschitz-rispetto-a-y titolo="Function that is Lipschitz continuous with respect to y"}
A function $f : A \to \mathbb{R}$, with $A \subseteq \mathbb{R}^2$, is **Lipschitz continuous with respect to $y$** on $A$, uniformly with respect to $x$, if there exists a constant $L \geq 0$ such that
$$
|f(x, y_1) - f(x, y_2)| \leq L\,|y_1 - y_2| \qquad \text{for every } (x, y_1),\ (x, y_2) \in A .
$$
The number $L$ is a **Lipschitz constant**. If $A$ is open, $f$ is **locally Lipschitz continuous with respect to $y$** on $A$ if every point of $A$ is the center of a closed rectangle contained in $A$ on which $f$ is Lipschitz continuous with respect to $y$, with a constant that may depend on the rectangle. The condition compares the values of $f$ at two points with the same abscissa. The difference quotients with respect to $y$ are therefore bounded by $L$, with the same constant for all values of $x$. For example, $f(x, y) = x^2 + 3y$ is Lipschitz continuous with respect to $y$ on $\mathbb{R}^2$ with $L = 3$, because $|f(x, y_1) - f(x, y_2)| = 3\,|y_1 - y_2|$.
:::

::::teorema{#criterio-derivata-parziale titolo="Bounded partial derivative criterion"}
Let $f$ be defined on the rectangle $R = [x_0 - a, x_0 + a] \times [y_0 - b, y_0 + b]$. If the partial derivative $\dfrac{\partial f}{\partial y}$ exists at every point of $R$ and satisfies $\left|\dfrac{\partial f}{\partial y}(x, y)\right| \leq L$ on $R$, then $f$ is **Lipschitz continuous with respect to $y$** on $R$ with constant $L$. In particular, if $f$ and $\dfrac{\partial f}{\partial y}$ are continuous on an open set $A$, then $f$ is locally Lipschitz continuous with respect to $y$ on $A$. Indeed, on every closed rectangle contained in $A$ the continuous function $\left|\dfrac{\partial f}{\partial y}\right|$ has a maximum by the Weierstrass theorem, and this maximum is a Lipschitz constant. In the exercises the hypothesis is verified with this criterion, by computing $\dfrac{\partial f}{\partial y}$ and bounding its absolute value from above.

:::dimostrazione
Let $(x, y_1)$ and $(x, y_2)$ be two points of $R$ with $y_1 < y_2$. The function of one variable $\varphi(y) = f(x, y)$ is differentiable on the interval $[y_1, y_2]$, with $\varphi'(y) = \dfrac{\partial f}{\partial y}(x, y)$. By the **mean value theorem** there exists $\xi \in (y_1, y_2)$ such that
$$
f(x, y_2) - f(x, y_1) = \frac{\partial f}{\partial y}(x, \xi)\,(y_2 - y_1) .
$$
Since $(x, \xi) \in R$, the absolute value of the derivative is at most $L$, so $|f(x, y_2) - f(x, y_1)| \leq L\,|y_2 - y_1|$.
:::
::::

:::esempio{titolo="Lipschitz continuous on a rectangle, not on a strip"}
Let $f(x, y) = x^2 + y^2$. On the rectangle $[-1, 1] \times [-1, 1]$ we have $\left|\dfrac{\partial f}{\partial y}\right| = 2|y| \leq 2$, so $f$ is Lipschitz continuous with respect to $y$ with $L = 2$. On the strip $[-1, 1] \times \mathbb{R}$ the quotient
$$
\frac{|f(x, y) - f(x, 0)|}{|y - 0|} = |y|
$$
is unbounded, so no constant $L$ satisfies the definition. The function is locally Lipschitz continuous with respect to $y$ on $\mathbb{R}^2$, but it is not globally so.
:::

:::esempio{titolo="Lipschitz continuous without being differentiable"}
The function $f(x, y) = |y|$ satisfies $\bigl|\,|y_1| - |y_2|\,\bigr| \leq |y_1 - y_2|$ by the triangle inequality, so it is Lipschitz continuous with respect to $y$ on $\mathbb{R}^2$ with $L = 1$, even though it is not differentiable with respect to $y$ at the points with $y = 0$. The partial derivative criterion is a *sufficient* condition, not a necessary one.
:::

:::attenzione
A continuous function need not be Lipschitz continuous. For $f(x, y) = \sqrt{|y|}$ and $y > 0$ the difference quotient between the points $(x, y)$ and $(x, 0)$ equals
$$
\frac{\sqrt{y} - 0}{y - 0} = \frac{1}{\sqrt{y}} \xrightarrow[y \to 0^+]{} +\infty ,
$$
so $f$ **is not Lipschitz continuous** with respect to $y$ on any rectangle that contains points with $y = 0$. The same happens for $f(x, y) = y^{\frac{2}{3}}$, for which the quotient equals $y^{-\frac{1}{3}}$. On a rectangle contained in the half-plane $y \geq c$, with $c > 0$, both functions are Lipschitz continuous. For the first one, indeed, $\left|\dfrac{\partial f}{\partial y}\right| = \dfrac{1}{2\sqrt{y}} \leq \dfrac{1}{2\sqrt{c}}$.

::grafico{f="sqrt(abs(x));abs(x)" legenda="f = \sqrt{|y|};f = |y|" nomi="y,f" xmin=-2 xmax=2 ymin=-0.4 ymax=2 uguale=1 titolo="$\sqrt{|y|}$ (in color) has a vertical tangent at $y = 0$, so its difference quotients are unbounded; $|y|$ (dashed) has a corner point, but its difference quotients lie between $-1$ and $1$"}
:::

## Local existence and uniqueness theorem

:::richiamo{titolo="Contraction mapping theorem"}
Let $(X, d)$ be a complete metric space and let $T : X \to X$ be a function such that $d(T(x), T(y)) \leq L\,d(x, y)$ for every $x, y \in X$, with $L \in [0, 1)$. Then $T$ has a unique fixed point $x^* \in X$, and for every $x_0 \in X$ the iterates $x_{n+1} = T(x_n)$ converge to $x^*$.
:::

:::richiamo{titolo="Completeness of the space of continuous functions"}
The space $C([\alpha, \beta])$ of continuous functions on $[\alpha, \beta]$, with the sup distance $d_\infty(u, v) = \|u - v\|_\infty = \displaystyle\max_{[\alpha, \beta]} |u - v|$, is a complete metric space. A closed subset of a complete metric space, with the same distance, is complete.
:::

::::teorema{#cauchy-lipschitz titolo="Cauchy-Lipschitz theorem: local existence and uniqueness"}
Let $f$ be continuous on the rectangle $R = [x_0 - a, x_0 + a] \times [y_0 - b, y_0 + b]$ and Lipschitz continuous with respect to $y$ on $R$ with constant $L$. Let $M = \displaystyle\max_R |f|$ and let $\delta > 0$ be a number such that
$$
\begin{cases}
\delta \leq a \\[4pt]
M\delta \leq b \\[4pt]
L\delta < 1
\end{cases}
$$
Then the Cauchy problem $y' = f(x, y)$, $y(x_0) = y_0$ has **one and only one solution** defined on the interval $I_\delta = [x_0 - \delta, x_0 + \delta]$. If $M > 0$, the first two conditions are equivalent to $\delta \leq \min\left\{a, \dfrac{b}{M}\right\}$. The first condition keeps $x$ within the base of the rectangle. The second keeps the graph inside the rectangle, because a solution has slope $|y'| \leq M$ and therefore on $I_\delta$ it moves away from $y_0$ by at most $M\delta$. The third makes the integral operator a contraction. The theorem, also called the Picard-Lindelöf theorem, ensures that the problem makes sense before any computation and provides an explicit interval on which the solution exists.

:::dimostrazione
The problem is written as a fixed point equation for an integral operator, to which the **contraction mapping theorem** is applied.

*First step, the space.* Let $X$ be the set of functions $u \in C(I_\delta)$ such that $|u(x) - y_0| \leq b$ for every $x \in I_\delta$, with the distance $d_\infty$. The set $X$ contains the constant function $y_0$. If a sequence $(u_n)$ of elements of $X$ converges uniformly to $u$, then for every $x$ we pass to the limit in the inequality $|u_n(x) - y_0| \leq b$ and obtain $|u(x) - y_0| \leq b$. Hence $X$ is closed in $C(I_\delta)$, and therefore it is complete. Since $\delta \leq a$, the graph of every $u \in X$ is contained in $R$.

*Second step, the operator.* For $u \in X$ we define
$$
(Tu)(x) = y_0 + \int_{x_0}^{x} f(t, u(t))\,dt , \qquad x \in I_\delta .
$$
The function $t \mapsto f(t, u(t))$ is continuous on $I_\delta$, so $Tu$ is continuous. Moreover, since $|f| \leq M$ on $R$ and $M\delta \leq b$,
$$
|(Tu)(x) - y_0| \leq \left| \int_{x_0}^{x} |f(t, u(t))|\,dt \right| \leq M\,|x - x_0| \leq M\delta \leq b .
$$
Therefore $Tu \in X$, that is, $T$ maps $X$ into itself.

*Third step, the contraction.* Let $u, v \in X$ and $x \in I_\delta$. Since $f$ is Lipschitz continuous with respect to $y$ on $R$,
$$
\begin{aligned}
|(Tu)(x) - (Tv)(x)|
&\leq \left| \int_{x_0}^{x} |f(t, u(t)) - f(t, v(t))|\,dt \right| \\[4pt]
&\leq L \left| \int_{x_0}^{x} |u(t) - v(t)|\,dt \right| \\[4pt]
&\leq L\,|x - x_0|\,\|u - v\|_\infty \leq L\delta\,\|u - v\|_\infty .
\end{aligned}
$$
Taking the maximum over $x \in I_\delta$ we obtain $d_\infty(Tu, Tv) \leq L\delta\,d_\infty(u, v)$. Since $L\delta < 1$, the operator $T$ is a contraction with constant $L\delta$, where $L$ is the Lipschitz constant of $f$.

*Fourth step, the conclusion.* By the contraction mapping theorem $T$ has a unique fixed point $y \in X$. A function defined on $I_\delta$ with its graph in $R$ belongs to $X$ if and only if it is continuous. By **Volterra's lemma**, such a function is a solution of the Cauchy problem if and only if it is a fixed point of $T$ in $X$. Hence the fixed point $y$ is a solution, and it is the only one.
:::
::::

::::teorema{#intervallo-di-esistenza titolo="The interval of existence does not depend on the Lipschitz constant"}
Under the hypotheses of the Cauchy-Lipschitz theorem, the conclusion holds for every $\delta > 0$ that satisfies only the conditions $\delta \leq a$ and $M\delta \leq b$. In particular, if $M > 0$, the solution exists and is unique on the interval $I_\delta$ with
$$
\delta = \min\left\{a, \frac{b}{M}\right\} .
$$
The condition $L\delta < 1$ serves only to obtain a contraction with respect to the sup distance. The proof removes it by measuring functions with a weighted distance.

:::dimostrazione
If $L = 0$ the condition $L\delta < 1$ is satisfied, and the conclusion is the previous theorem. Let $L > 0$. On the same set $X$ we consider the weighted distance
$$
d_*(u, v) = \max_{x \in I_\delta} \, e^{-2L|x - x_0|}\,|u(x) - v(x)| .
$$
The properties of a distance follow from those of the absolute value, because the weight is positive. Since $e^{-2L\delta} \leq e^{-2L|x - x_0|} \leq 1$ on $I_\delta$, we have
$$
e^{-2L\delta}\,d_\infty(u, v) \leq d_*(u, v) \leq d_\infty(u, v) .
$$
A Cauchy sequence with respect to $d_*$ is therefore a Cauchy sequence with respect to $d_\infty$, so it converges in $(X, d_\infty)$ to a function $u \in X$, and by the second inequality it converges to $u$ also with respect to $d_*$. Hence $(X, d_*)$ is complete. The first two steps of the previous proof do not use the condition $L\delta < 1$, so $T$ maps $X$ into itself. Let $u, v \in X$. From the definition of $d_*$ it follows that $|u(t) - v(t)| \leq e^{2L|t - x_0|}\,d_*(u, v)$, and therefore
$$
\begin{aligned}
|(Tu)(x) - (Tv)(x)|
&\leq L \left| \int_{x_0}^{x} |u(t) - v(t)|\,dt \right| \\[4pt]
&\leq L\,d_*(u, v) \left| \int_{x_0}^{x} e^{2L|t - x_0|}\,dt \right| \\[4pt]
&= L\,d_*(u, v)\,\frac{e^{2L|x - x_0|} - 1}{2L}
\leq \frac{1}{2}\,e^{2L|x - x_0|}\,d_*(u, v) .
\end{aligned}
$$
Multiplying by $e^{-2L|x - x_0|}$ and taking the maximum over $I_\delta$ we obtain $d_*(Tu, Tv) \leq \dfrac{1}{2}\,d_*(u, v)$. Hence $T$ is a contraction with constant $\dfrac{1}{2}$ in the complete space $(X, d_*)$, and the fourth step of the previous proof gives the conclusion.
:::
::::

:::esempio{titolo="Computing the interval of existence"}
For the problem $y' = x^2 + y^2$, $y(0) = 0$ we choose the rectangle $R = [-1, 1] \times [-1, 1]$, that is, $a = b = 1$. The maximum of $|f|$ is attained at the vertices and equals $M = 2$; moreover $\left|\dfrac{\partial f}{\partial y}\right| = 2|y| \leq 2$, so $L = 2$. The conditions $\delta \leq 1$ and $2\delta \leq 1$ give $\delta = \min\left\{1, \dfrac{1}{2}\right\} = \dfrac{1}{2}$, and therefore the solution **exists and is unique** on $\left[-\dfrac{1}{2}, \dfrac{1}{2}\right]$. With $\delta = \dfrac{1}{2}$ we have $L\delta = 1$, so the Cauchy-Lipschitz theorem applies for every $\delta < \dfrac{1}{2}$, while the value $\delta = \dfrac{1}{2}$ is covered by the theorem on the interval of existence. With a rectangle of half-height $b$ and $a = 1$ we have $M = 1 + b^2$ and $\dfrac{b}{M} = \dfrac{b}{1 + b^2} \leq \dfrac{1}{2}$, with equality for $b = 1$. Hence, with $a = 1$, no other half-height gives a wider interval. A rectangle with a different base can give a larger value of $\delta$.

::grafico{f="(abs(x)<=1)?(x^3/3+x^7/63):NaN;2*x;-2*x" legenda="y = y₂(x), second Picard iterate;y = 2x;y = -2x" area="2*abs(x);-2*abs(x);-0.5;0.5" linee="-1,-1 1,-1 1,1 -1,1 -1,-1" segmenti="0.5,-1,0.5,1;-0.5,-1,-0.5,1" etichette="0.58,0.84,x = δ;-0.98,0.84,x = −δ;1.1,1.12,R" xmin=-1.7 xmax=1.7 ymin=-1.45 ymax=1.45 uguale=1 titolo="The rectangle $R$ with $a = b = 1$ and the lines of slope $\pm M = \pm 2$: the graph of the solution stays in the colored region, which leaves $R$ at $|x| = \dfrac{b}{M} = \dfrac{1}{2}$"}
:::

:::osservazione
The theorem is usually used in two forms. If $f$ is continuous and locally Lipschitz continuous with respect to $y$ on an open set $A$, in particular if $f$ and $\dfrac{\partial f}{\partial y}$ are continuous on $A$, then for every $(x_0, y_0) \in A$ there exists $\delta > 0$ such that the Cauchy problem has one and only one solution on $I_\delta$. Indeed, the theorem applies on a rectangle centered at $(x_0, y_0)$ contained in $A$. This is the statement used in the chapter on differential equations. For systems $Y' = F(x, Y)$ the same statement and the same proof hold, with the Euclidean norm of $\mathbb{R}^n$ in place of the absolute value and with the hypothesis $\|F(x, Y_1) - F(x, Y_2)\| \leq L\,\|Y_1 - Y_2\|$, which is satisfied locally when the partial derivatives of $F$ with respect to $y_1, \dots, y_n$ are continuous. For the pendulum, $F(x, y_1, y_2) = (y_2, -\sin y_1)$ satisfies the hypothesis with $L = 1$, because $|\sin y_1 - \sin z_1| \leq |y_1 - z_1|$; hence the equation $y'' = -\sin y$ has a unique solution for every choice of $y(0)$ and $y'(0)$.
:::

## Picard iterates

:::definizione{#iterate-di-picard titolo="Picard iterates"}
The **Picard iterates** of the problem $y' = f(x, y)$, $y(x_0) = y_0$ are the functions defined recursively by
$$
y_0(x) = y_0 , \qquad
y_{n+1}(x) = y_0 + \int_{x_0}^{x} f(t, y_n(t))\,dt .
$$
The first is the constant function equal to the initial value, and each of the following ones is $y_{n+1} = T(y_n)$, where $T$ is the operator in the proof of the Cauchy-Lipschitz theorem. By the contraction mapping theorem, under the hypotheses of the theorem the iterates converge to the solution in the distance of $X$, that is, **uniformly** on $I_\delta$. The iterates give a constructive procedure, because each step requires only the computation of an integral, even when the equation cannot be solved in closed form.
:::

:::esempio{titolo="Iterates that reconstruct the exponential"}
For the problem $y' = y$, $y(0) = 1$ we have $f(t, y) = y$ and
$$
\begin{aligned}
y_0(x) &= 1 \\[4pt]
y_1(x) &= 1 + \int_0^x 1\,dt = 1 + x \\[4pt]
y_2(x) &= 1 + \int_0^x (1 + t)\,dt = 1 + x + \frac{x^2}{2} \\[4pt]
y_3(x) &= 1 + \int_0^x \left(1 + t + \frac{t^2}{2}\right) dt = 1 + x + \frac{x^2}{2} + \frac{x^3}{6}
\end{aligned}
$$
By induction $y_n(x) = \displaystyle\sum_{k=0}^{n} \frac{x^k}{k!}$, the Taylor polynomial of order $n$ of $e^x$. The iterates therefore converge to the solution $y(x) = e^x$.

::grafico{f="exp(x);1+x;1+x+x^2/2" legenda="y = e^x;y = y_1(x);y = y_2(x)" xmin=-2 xmax=2 ymin=-1 ymax=6 punti="0,1,pieno" titolo="The solution $e^x$ (in color) with the iterates $y_1(x) = 1 + x$ (dashed) and $y_2(x) = 1 + x + \dfrac{x^2}{2}$ (red): near $x_0 = 0$ the iterates almost coincide with the solution"}
:::

:::esempio{titolo="Iterates for an equation not solvable in closed form"}
For the problem $y' = x^2 + y^2$, $y(0) = 0$ we have $y_0(x) = 0$ and
$$
\begin{aligned}
y_1(x) &= \int_0^x t^2\,dt = \frac{x^3}{3} \\[4pt]
y_2(x) &= \int_0^x \left(t^2 + \frac{t^6}{9}\right) dt = \frac{x^3}{3} + \frac{x^7}{63} \\[4pt]
y_3(x) &= \int_0^x \left[t^2 + \left(\frac{t^3}{3} + \frac{t^7}{63}\right)^{2}\right] dt
= \frac{x^3}{3} + \frac{x^7}{63} + \frac{2x^{11}}{2079} + \frac{x^{15}}{59535}
\end{aligned}
$$
The solution cannot be expressed in terms of elementary functions, but the iterates approximate it on the interval $\left[-\dfrac{1}{2}, \dfrac{1}{2}\right]$ guaranteed by the theorem. At $x = \dfrac{1}{2}$ we find $y_1 \approx 0.041667$, $y_2 \approx 0.041791$ and $y_3 \approx 0.041791$. From the second iterate onward the value rounded to the sixth decimal place no longer changes.
:::

## Peano's theorem and the Peano funnel

:::teorema{#teorema-di-peano titolo="Peano's theorem"}
Let $f$ be continuous on the rectangle $R = [x_0 - a, x_0 + a] \times [y_0 - b, y_0 + b]$, with $M = \displaystyle\max_R |f| > 0$, and let $\delta = \min\left\{a, \dfrac{b}{M}\right\}$. Then the Cauchy problem $y' = f(x, y)$, $y(x_0) = y_0$ has **at least one solution** defined on $I_\delta$. The continuity of $f$ alone therefore guarantees existence, but not uniqueness. The proof requires a compactness theorem in the space of continuous functions, the Ascoli-Arzelà theorem, and it is not carried out here.
:::

::::teorema{#pennello-di-peano titolo="Peano funnel"}
The solutions defined on $\mathbb{R}$ of the Cauchy problem $y' = 2\sqrt{|y|}$, $y(0) = 0$ are exactly the functions
$$
y_{\alpha, \beta}(x) =
\begin{cases}
-(x - \alpha)^2 & \text{if } x < \alpha \\[4pt]
0 & \text{if } \alpha \leq x \leq \beta \\[4pt]
(x - \beta)^2 & \text{if } x > \beta
\end{cases}
\qquad \text{with } -\infty \leq \alpha \leq 0 \leq \beta \leq +\infty ,
$$
where the first branch is absent if $\alpha = -\infty$ and the third is absent if $\beta = +\infty$. The function $f(x, y) = 2\sqrt{|y|}$ is continuous but is not Lipschitz continuous with respect to $y$ near $y = 0$, and infinitely many solutions pass through the origin: the zero solution ($\alpha = -\infty$, $\beta = +\infty$), the function $x|x|$ ($\alpha = \beta = 0$) and all those that remain zero on an interval $[\alpha, \beta]$ before leaving the $x$-axis. The set of their graphs is the **Peano funnel**.

:::dimostrazione
Every $y_{\alpha, \beta}$ is a solution. For $x > \beta$ we have $y' = 2(x - \beta) = 2\sqrt{(x - \beta)^2} = 2\sqrt{|y|}$, because $x - \beta > 0$. For $x < \alpha$ we have $y' = -2(x - \alpha) = 2(\alpha - x) = 2\sqrt{(x - \alpha)^2} = 2\sqrt{|y|}$, because $\alpha - x > 0$. On $[\alpha, \beta]$ both sides are zero. At the points $\alpha$ and $\beta$ the right and left derivatives equal $0$, so the function is differentiable and the equation is satisfied. Finally $y_{\alpha, \beta}(0) = 0$, because $\alpha \leq 0 \leq \beta$.

Conversely, let $y$ be a solution on $\mathbb{R}$. Since $y' = 2\sqrt{|y|} \geq 0$, the function $y$ is weakly increasing. The set of points at which $y$ vanishes contains $0$, is an interval by monotonicity and is closed by continuity, so it is an interval $[\alpha, \beta]$ with $-\infty \leq \alpha \leq 0 \leq \beta \leq +\infty$. Let $\beta < +\infty$. For $x > \beta$ we have $y(x) > 0$, because $y$ is weakly increasing and does not vanish outside $[\alpha, \beta]$. Hence
$$
\frac{d}{dx}\sqrt{y(x)} = \frac{y'(x)}{2\sqrt{y(x)}} = 1 ,
$$
and therefore $\sqrt{y(x)} = x - c$ on $(\beta, +\infty)$ for some constant $c$. As $x \to \beta^+$ the left-hand side tends to $\sqrt{y(\beta)} = 0$, so $c = \beta$ and $y(x) = (x - \beta)^2$. Let $\alpha > -\infty$. For $x < \alpha$ we have $y(x) < 0$ and
$$
\frac{d}{dx}\sqrt{-y(x)} = \frac{-y'(x)}{2\sqrt{-y(x)}} = -1 ,
$$
so $\sqrt{-y(x)} = c - x$ on $(-\infty, \alpha)$. As $x \to \alpha^-$ we obtain $c = \alpha$, that is, $y(x) = -(x - \alpha)^2$. Hence $y = y_{\alpha, \beta}$.
:::
::::

:::esempio{titolo="Three solutions of the funnel"}
The choices $(\alpha, \beta) = (0, 0)$, $(-1, 1)$ and $\left(-\dfrac{1}{2}, 2\right)$ give three different solutions of the same Cauchy problem. All of them pass through the origin with zero slope.

::grafico{f="x*abs(x);max(x-1,0)^2-max(-1-x,0)^2;max(x-2,0)^2-max(-0.5-x,0)^2" legenda="\alpha = \beta = 0;\alpha = -1,\ \beta = 1;\alpha = -\tfrac{1}{2},\ \beta = 2" punti="0,0,pieno" xmin=-3 xmax=4 ymin=-4.5 ymax=4.5 titolo="Peano funnel for $y' = 2\sqrt{|y|}$, $y(0) = 0$: each solution stays on the $x$-axis on the interval $[\alpha, \beta]$ and leaves it along an arc of a parabola"}
:::

## Consequences of uniqueness

::::teorema{#soluzioni-non-si-incontrano titolo="Two distinct solutions do not meet"}
Let $f$ be continuous and locally Lipschitz continuous with respect to $y$ on an open set $A$, and let $y$ and $z$ be two solutions of the equation $y' = f(x, y)$ defined on the same interval $I$. If $y(x_1) = z(x_1)$ at a point $x_1 \in I$, then $y(x) = z(x)$ for **every** $x \in I$. Equivalently, the graphs of two different solutions have no points in common. The theorem is the tool of qualitative analysis, because the graph of every known solution separates the domain into regions that the other solutions do not leave.

:::dimostrazione
Suppose by contradiction that there exists $x_2 \in I$ with $y(x_2) \neq z(x_2)$; we treat the case $x_2 > x_1$, the other being analogous. Let $s$ be the supremum of the points $x \in [x_1, x_2]$ such that $y = z$ on $[x_1, x]$. The two functions coincide on $[x_1, s)$, so by continuity $y(s) = z(s)$; we denote this value by $y_s$. Since $y(x_2) \neq z(x_2)$, we have $s < x_2$. The point $(s, y_s)$ belongs to $A$, so it is the center of a rectangle $R \subseteq A$, with half-sides $a$ and $b$, on which $f$ is Lipschitz continuous with respect to $y$ with a constant $L$. By the continuity of $y$ and of $z$ at $s$ there exists $\delta > 0$ such that $\delta \leq a$, $s + \delta \leq x_2$, $L\delta < 1$ and
$$
|y(x) - y_s| \leq b , \qquad |z(x) - y_s| \leq b \qquad \text{for every } x \in [s, s + \delta] .
$$
On this interval the graphs of $y$ and of $z$ are contained in $R$. By **Volterra's lemma** with initial point $s$, for every $x \in [s, s + \delta]$ we have
$$
|y(x) - z(x)| = \left| \int_s^x \bigl[f(t, y(t)) - f(t, z(t))\bigr]\,dt \right| \leq L \int_s^x |y(t) - z(t)|\,dt \leq L\delta\,m ,
$$
where $m$ is the maximum of $|y - z|$ on $[s, s + \delta]$. Taking the maximum of the left-hand side we obtain $m \leq L\delta\,m$, that is, $(1 - L\delta)\,m \leq 0$. Since $L\delta < 1$, it follows that $m = 0$. Hence $y = z$ on $[x_1, s + \delta]$, which contradicts the definition of $s$.
:::
::::

:::proposizione{#soluzioni-costanti-barriere titolo="Constant solutions as barriers"}
If $f(x, c) = 0$ for every $x$, the constant function $y(x) = c$ is a solution of the equation $y' = f(x, y)$. Under the hypotheses of the previous theorem, a solution $y$ with $y(x_0) > c$ satisfies $y(x) > c$ on its whole interval of definition. Indeed, if $y(x_1) \leq c$ at a point $x_1$, by Bolzano's theorem there would exist a point at which $y$ equals $c$, and then $y$ would coincide with the constant solution, against the hypothesis $y(x_0) > c$. The same holds with the opposite inequalities. For the logistic equation $y' = y(1 - y)$ the constant solutions are $y = 0$ and $y = 1$. A solution with $y(0) \in (0, 1)$ therefore satisfies $0 < y(x) < 1$ for every $x$, and so $y' = y(1 - y) > 0$. The solution is therefore **increasing**, and this information is obtained without solving the equation.

::grafico{f="1/(1+3*exp(-x));1/(1+exp(-x)/3);1/(1+19*exp(-x))" legenda="y(0) = \tfrac{1}{4};y(0) = \tfrac{3}{4};y(0) = \tfrac{1}{20}" asintoti="y=1" xmin=-5 xmax=7 ymin=-0.3 ymax=1.4 titolo="Three solutions of $y' = y(1 - y)$ with initial value in $(0, 1)$: they stay in the strip between the constant solutions $y = 0$ and $y = 1$ (dashed) and are increasing"}
:::

:::attenzione
Without uniqueness the constant solutions are not barriers. For the equation $y' = 2\sqrt{|y|}$ the zero function is a constant solution, but the solution $y = x|x|$ meets it at the origin and passes from negative values to positive values. Before a constant solution is used as a barrier, one verifies that $f$ is locally Lipschitz continuous with respect to $y$.
:::

## Extension and maximal solution

:::definizione{#soluzione-massimale titolo="Extension, maximal solution, maximal interval"}
Let $y : I \to \mathbb{R}$ and $\tilde{y} : J \to \mathbb{R}$ be two solutions of the same Cauchy problem. The solution $\tilde{y}$ is an **extension** of $y$ if $I$ is strictly contained in $J$ and $\tilde{y} = y$ on $I$. A solution is **maximal** if it has no extensions, and its interval of definition is the **maximal interval** of existence. The local theorem provides a solution on a small interval; the maximal solution is the one defined on the widest possible interval. For the problem $y' = y^2$, $y(0) = 1$ the function $\dfrac{1}{1 - x}$ restricted to $\left(-\dfrac{1}{2}, \dfrac{1}{2}\right)$ is a solution, and the same formula on $(-\infty, 1)$ is an extension of it. The latter is maximal, because it tends to $+\infty$ as $x \to 1^-$ and therefore cannot be extended continuously to the point $x = 1$.
:::

::::teorema{#esistenza-soluzione-massimale titolo="Existence and uniqueness of the maximal solution"}
Let $f$ be continuous and locally Lipschitz continuous with respect to $y$ on an open set $A$. For every $(x_0, y_0) \in A$ the Cauchy problem has **a unique maximal solution**. Its interval of definition is open, and it is denoted by $(x_-, x_+)$. Every other solution of the same problem is a restriction of the maximal solution. In the exercises the maximal solution is the one obtained from the general solution by taking the largest interval containing $x_0$ on which the formula defines a differentiable function with its graph in $A$.

:::dimostrazione
We consider all the solutions of the problem; at least one exists by the Cauchy-Lipschitz theorem. Two of them, defined on $J$ and on $K$, are solutions on the interval $J \cap K$ and have the same value at $x_0$, so they coincide on $J \cap K$ because **two distinct solutions do not meet**. Let $I_{\max}$ be the union of all the intervals of definition, which is an interval because all of them contain $x_0$. We define $y(x)$ as the common value at $x$ of the solutions defined at $x$. Let $[c, d] \subseteq I_{\max}$ be an interval that contains $x_0$. The function $y$ coincides on $[c, x_0]$ with one solution and on $[x_0, d]$ with another, so it is continuous on $[c, d]$ and satisfies the Volterra integral equation at every point of $[c, d]$. By Volterra's lemma $y$ is a solution on $[c, d]$, hence on $I_{\max}$. Every solution is a restriction of $y$ by construction, so $y$ is maximal and is the only maximal solution.

It remains to prove that $I_{\max}$ is open. Suppose by contradiction that the right endpoint $x_+$ belongs to $I_{\max}$. The point $(x_+, y(x_+))$ belongs to $A$, so by the Cauchy-Lipschitz theorem there exists a solution $z$ of the equation, defined on $[x_+ - \delta, x_+ + \delta]$, with $z(x_+) = y(x_+)$. By reducing $\delta$ we may assume $x_+ - \delta \in I_{\max}$. The solutions $y$ and $z$ coincide at $x_+$, so they coincide on $[x_+ - \delta, x_+]$. The function equal to $y$ on $I_{\max}$ and to $z$ on $(x_+, x_+ + \delta]$ is then differentiable and solves the equation, that is, it is an extension of $y$, which contradicts maximality. The same argument holds for the left endpoint.
:::
::::

::::teorema{#comportamento-agli-estremi titolo="Behavior at the endpoints of the maximal interval"}
Let $f$ be continuous and locally Lipschitz continuous with respect to $y$ on the strip $S = (c, d) \times \mathbb{R}$, with $-\infty \leq c < d \leq +\infty$, and let $y$ be a maximal solution, defined on $(x_-, x_+)$. If $x_+ < d$, then $y$ **is not bounded** on $[x_0, x_+)$. If $x_- > c$, then $y$ is not bounded on $(x_-, x_0]$. In contrapositive form, the theorem states that a solution that remains bounded is defined on the whole interval $(c, d)$.

:::dimostrazione
Suppose by contradiction that $x_+ < d$ and that $|y(x)| \leq K$ for every $x \in [x_0, x_+)$. The rectangle $Q = [x_0, x_+] \times [-K, K]$ is contained in $S$, and let $M_Q$ be the maximum of $|f|$ on $Q$. The function $h(x) = y(x) + M_Q\,x$ has derivative $h'(x) = f(x, y(x)) + M_Q \geq 0$ on $[x_0, x_+)$, so it is weakly increasing, and it is bounded. Therefore $h$ has a finite limit as $x \to x_+^-$, and the same holds for $y(x) = h(x) - M_Q\,x$; let $\ell$ be the limit of $y$. We extend $y$ by setting $y(x_+) = \ell$. The extended function is continuous on $(x_-, x_+]$ and for $x < x_+$ it satisfies the Volterra integral equation. As $x \to x_+^-$ both sides of the equation have a limit, because the function $t \mapsto f(t, y(t))$ is continuous on $[x_0, x_+]$; hence the integral equation holds at $x_+$ as well. By **Volterra's lemma** the extended function is a solution on $(x_-, x_+]$, that is, an extension of $y$, which contradicts maximality. The case of the endpoint $x_-$ is analogous.
:::
::::

:::osservazione
If the domain of $f$ is not a strip, the maximal solution can remain bounded even when its interval is bounded. In that case the graph approaches the boundary of the domain. For the problem $y' = -\dfrac{x}{y}$, $y(0) = 1$, with $f$ defined on the half-plane $y > 0$, the maximal solution is $y(x) = \sqrt{1 - x^2}$ on $(-1, 1)$, and as $x \to \pm 1$ it tends to $0$, that is, to the boundary of the half-plane. In general the graph of a maximal solution eventually leaves every closed and bounded set contained in the open set $A$.
:::

## Gronwall's lemma

::::teorema{#lemma-di-gronwall titolo="Gronwall's lemma"}
Let $I$ be an interval, $x_0 \in I$, $u : I \to \mathbb{R}$ a continuous function with $u \geq 0$, and $C \geq 0$, $L \geq 0$ two constants. If
$$
u(x) \leq C + L \left| \int_{x_0}^{x} u(t)\,dt \right| \qquad \text{for every } x \in I ,
$$
then
$$
u(x) \leq C\,e^{L|x - x_0|} \qquad \text{for every } x \in I .
$$
In particular, if $C = 0$ then $u$ is identically zero. The lemma turns an inequality in which $u$ appears on both sides into an explicit upper bound. For example, from $u(x) \leq 2 + 3\displaystyle\int_0^x u(t)\,dt$ for $x \geq 0$ it follows that $u(x) \leq 2e^{3x}$, and the function $u(x) = 2e^{3x}$ satisfies the hypothesis with the equality sign, so the upper bound cannot be improved.

:::dimostrazione
Let $x \geq x_0$. The function
$$
v(x) = C + L \int_{x_0}^{x} u(t)\,dt
$$
is differentiable with $v'(x) = L\,u(x)$. By hypothesis $u \leq v$, so $v' \leq L\,v$, and
$$
\frac{d}{dx}\Bigl[ e^{-L(x - x_0)}\,v(x) \Bigr] = e^{-L(x - x_0)}\,\bigl( v'(x) - L\,v(x) \bigr) \leq 0 .
$$
The function $e^{-L(x - x_0)}\,v(x)$ is therefore weakly decreasing, and its value at $x$ is at most its value at $x_0$, which is $v(x_0) = C$. It follows that $u(x) \leq v(x) \leq C\,e^{L(x - x_0)}$. Now let $x \leq x_0$. The function $w(s) = u(x_0 - s)$, defined for the values $s \geq 0$ with $x_0 - s \in I$, is continuous and nonnegative. With the substitution $t = x_0 - \sigma$ we have
$$
\left| \int_{x_0}^{x_0 - s} u(t)\,dt \right| = \int_{x_0 - s}^{x_0} u(t)\,dt = \int_0^s w(\sigma)\,d\sigma ,
$$
so $w(s) \leq C + L \displaystyle\int_0^s w(\sigma)\,d\sigma$. By the case already proved, with initial point $0$, we get $w(s) \leq C\,e^{Ls}$, that is, $u(x) \leq C\,e^{L(x_0 - x)}$.
:::
::::

## Global existence and finite-time blow-up

::::teorema{#esistenza-globale titolo="Global existence theorem"}
Let $f$ be continuous and locally Lipschitz continuous with respect to $y$ on the strip $S = (c, d) \times \mathbb{R}$. If for every interval $[c', d'] \subset (c, d)$ there exist two constants $K_1, K_2 \geq 0$ such that
$$
|f(x, y)| \leq K_1 + K_2\,|y| \qquad \text{for every } x \in [c', d'] \text{ and every } y \in \mathbb{R} ,
$$
then every maximal solution is defined on the **whole** interval $(c, d)$. The hypothesis, called *at most linear growth*, is satisfied in particular if $f$ is bounded on every strip $[c', d'] \times \mathbb{R}$, or if $f$ is Lipschitz continuous with respect to $y$ on every such strip with a constant $L$. In this second case, indeed, $|f(x, y)| \leq |f(x, 0)| + L\,|y|$, and $|f(x, 0)|$ has a maximum on $[c', d']$. For example, $f(x, y) = x \sin y$ satisfies $|f(x, y)| \leq |x|$, so all the solutions of $y' = x \sin y$ are defined on $\mathbb{R}$.

:::dimostrazione
Suppose by contradiction that $x_+ < d$. We apply the hypothesis to the interval $[x_0, x_+]$. By Volterra's lemma, for every $x \in [x_0, x_+)$
$$
|y(x)| \leq |y_0| + \int_{x_0}^{x} \bigl( K_1 + K_2\,|y(t)| \bigr)\,dt
\leq |y_0| + K_1 (x_+ - x_0) + K_2 \int_{x_0}^{x} |y(t)|\,dt .
$$
By **Gronwall's lemma**, applied to $u = |y|$ on the interval $[x_0, x_+)$ with $C = |y_0| + K_1(x_+ - x_0)$ and $L = K_2$,
$$
|y(x)| \leq \bigl( |y_0| + K_1 (x_+ - x_0) \bigr)\,e^{K_2 (x_+ - x_0)} \qquad \text{for every } x \in [x_0, x_+) .
$$
Hence $y$ is bounded on $[x_0, x_+)$, which contradicts the theorem on the behavior at the endpoints. Therefore $x_+ = d$, and in the same way $x_- = c$.
:::
::::

::::teorema{#caso-lineare titolo="Linear equations: global existence"}
Let $a(x)$ and $b(x)$ be continuous on the interval $(c, d)$. For every $x_0 \in (c, d)$ and every $y_0 \in \mathbb{R}$ the Cauchy problem $y' = a(x)\,y + b(x)$, $y(x_0) = y_0$ has **a unique maximal solution**, defined on the whole of $(c, d)$. The interval of existence can therefore be read off from the coefficients, before any computation. The same statement holds for linear systems $Y' = A(x)\,Y + B(x)$ with coefficients continuous on $(c, d)$, and hence for linear equations of order $n$. For example, in the problem $y' = (\tan x)\,y + 1$, $y(0) = 0$ the coefficients are continuous on $\left(-\dfrac{\pi}{2}, \dfrac{\pi}{2}\right)$, and the solution $y = \tan x$ is defined on the whole of this interval.

:::dimostrazione
The function $f(x, y) = a(x)\,y + b(x)$ is continuous on the strip $(c, d) \times \mathbb{R}$. On every strip $[c', d'] \times \mathbb{R}$ with $[c', d'] \subset (c, d)$ we have
$$
|f(x, y_1) - f(x, y_2)| = |a(x)|\,|y_1 - y_2| \leq L\,|y_1 - y_2| , \qquad L = \max_{[c', d']} |a| .
$$
Hence $f$ is Lipschitz continuous with respect to $y$ on every such strip, and the conclusion follows from the **global existence theorem**.
:::
::::

:::definizione{#esplosione-in-tempo-finito titolo="Finite-time blow-up"}
A maximal solution of an equation defined on a strip $(c, d) \times \mathbb{R}$ **blows up in finite time** if $x_+ < d$ or $x_- > c$. By the theorem on the behavior at the endpoints, in this case the solution is unbounded near that endpoint. The phenomenon can occur when $f$ grows more than linearly in $y$. For the problem $y' = y^2$, $y(0) = y_0$ with $y_0 > 0$ the solution is
$$
y(x) = \frac{y_0}{1 - y_0\,x} , \qquad x \in \left(-\infty, \frac{1}{y_0}\right) ,
$$
and it tends to $+\infty$ as $x \to \left(\dfrac{1}{y_0}\right)^{-}$. The blow-up point $\dfrac{1}{y_0}$ depends on the initial value. For the problem $y' = 1 + y^2$, $y(0) = 0$ the solution is $y = \tan x$ on the interval $\left(-\dfrac{\pi}{2}, \dfrac{\pi}{2}\right)$. In both cases $f$ is smooth on the whole plane, but the hypothesis of at most linear growth is not satisfied.

::grafico{curve="t,1/(1-t),-3,0.92;t,tan(t),-1.47,1.47" legenda="y = \dfrac{1}{1 - x};y = \tan x" asintoti="x=1;x=1.5708;x=-1.5708" punti="0,1,pieno;0,0,pieno" xmin=-3 xmax=2.4 ymin=-6 ymax=8 titolo="The solution of $y' = y^2$, $y(0) = 1$ blows up at $x = 1$; the solution of $y' = 1 + y^2$, $y(0) = 0$ blows up at $x = \pm\dfrac{\pi}{2}$"}
:::

:::attenzione
At most linear growth is a *sufficient* condition, not a necessary one. For the equation $y' = -y^3$ the function $f$ grows like a cube, but the solution with $y(0) = 1$ is $y(x) = \dfrac{1}{\sqrt{1 + 2x}}$, defined on $\left(-\dfrac{1}{2}, +\infty\right)$. To the right the solution is bounded and does not blow up, whereas it blows up at $x_- = -\dfrac{1}{2}$.
:::

## Continuous dependence on the data

::::teorema{#dipendenza-dal-dato-iniziale titolo="Continuous dependence on the initial value"}
Let $f$ be continuous on $A$ and Lipschitz continuous with respect to $y$ on $A$ with constant $L$. Let $y$ and $z$ be two solutions of the equation $y' = f(x, y)$ defined on the same interval $I$, with $y(x_0) = y_0$ and $z(x_0) = z_0$. Then
$$
|y(x) - z(x)| \leq |y_0 - z_0|\,e^{L|x - x_0|} \qquad \text{for every } x \in I .
$$
A small error in the initial value therefore produces a small error in the solution on every bounded interval. On $[x_0 - h, x_0 + h]$, indeed, the gap is at most $e^{Lh}\,|y_0 - z_0|$. The exponential factor grows with the distance from $x_0$, so the guarantee worsens as one moves away from the initial point. For $y_0 = z_0$ we recover uniqueness.

:::dimostrazione
By Volterra's lemma, for every $x \in I$
$$
y(x) - z(x) = y_0 - z_0 + \int_{x_0}^{x} \bigl[ f(t, y(t)) - f(t, z(t)) \bigr]\,dt .
$$
Let $u(x) = |y(x) - z(x)|$, which is a continuous and nonnegative function. Since $f$ is Lipschitz continuous with respect to $y$,
$$
u(x) \leq |y_0 - z_0| + L \left| \int_{x_0}^{x} u(t)\,dt \right| .
$$
The conclusion follows from **Gronwall's lemma** with $C = |y_0 - z_0|$.
:::
::::

:::esempio{titolo="Two nearby initial values"}
For the equation $y' = \sin y$ we have $\left|\dfrac{\partial f}{\partial y}\right| = |\cos y| \leq 1$, so $L = 1$ on the whole plane. The solutions with $y(0) = 1$ and $z(0) = \dfrac{6}{5}$ satisfy $|y(x) - z(x)| \leq \dfrac{1}{5}\,e^{x}$ for $x \geq 0$. The estimate is an upper bound for the gap. The actual gap is smaller, because the two solutions are increasing and both tend to $\pi$, so as $x \to +\infty$ their difference tends to $0$.

::grafico{f="2*atan(tan(0.5)*exp(x));2*atan(tan(0.6)*exp(x))" legenda="y(0) = 1;z(0) = \tfrac{6}{5}" area="2*atan(tan(0.5)*exp(x))+0.2*exp(x);2*atan(tan(0.5)*exp(x))-0.2*exp(x);0;3" punti="0,1,pieno;0,1.2,pieno" xmin=-0.4 xmax=3 ymin=-1.3 ymax=5.3 titolo="Two solutions of $y' = \sin y$: the solution $z$ (dashed) stays in the colored region, formed by the points whose distance from $y(x)$ is at most $\dfrac{1}{5}\,e^{x}$"}
:::

::::teorema{#dipendenza-dal-secondo-membro titolo="Continuous dependence on the right-hand side"}
Let $f$ and $g$ be continuous on $A$, with $f$ Lipschitz continuous with respect to $y$ on $A$ with constant $L > 0$, and let $\varepsilon \geq 0$ be such that $|f(x, y) - g(x, y)| \leq \varepsilon$ on $A$. Let $y$ be a solution of $y' = f(x, y)$ with $y(x_0) = y_0$ and $z$ a solution of $z' = g(x, z)$ with $z(x_0) = z_0$, defined on the same interval $I$. Then
$$
|y(x) - z(x)| \leq |y_0 - z_0|\,e^{L|x - x_0|} + \frac{\varepsilon}{L}\,\bigl( e^{L|x - x_0|} - 1 \bigr) \qquad \text{for every } x \in I .
$$
The estimate controls the effect of an error in the equation. If the right-hand side is known to within $\varepsilon$ and the initial value is the same, the solution is known to within the second term. The Lipschitz hypothesis is required only of $f$.

:::dimostrazione
Let $u(x) = |y(x) - z(x)|$. For every $t \in I$, adding and subtracting $f(t, z(t))$,
$$
|f(t, y(t)) - g(t, z(t))| \leq |f(t, y(t)) - f(t, z(t))| + |f(t, z(t)) - g(t, z(t))| \leq L\,u(t) + \varepsilon .
$$
Subtracting the integral equations of $y$ and of $z$ we obtain
$$
u(x) \leq |y_0 - z_0| + \varepsilon\,|x - x_0| + L \left| \int_{x_0}^{x} u(t)\,dt \right| .
$$
Let $w(x) = u(x) + \dfrac{\varepsilon}{L}$, which is continuous and nonnegative. Since $L \left| \displaystyle\int_{x_0}^{x} w(t)\,dt \right| = L \left| \displaystyle\int_{x_0}^{x} u(t)\,dt \right| + \varepsilon\,|x - x_0|$, the previous inequality becomes
$$
w(x) \leq \left( |y_0 - z_0| + \frac{\varepsilon}{L} \right) + L \left| \int_{x_0}^{x} w(t)\,dt \right| .
$$
By **Gronwall's lemma** we get $w(x) \leq \left( |y_0 - z_0| + \dfrac{\varepsilon}{L} \right) e^{L|x - x_0|}$, and subtracting $\dfrac{\varepsilon}{L}$ gives the conclusion.
:::
::::

:::esempio{titolo="An equation close to a solvable one"}
The problem $z' = z + \dfrac{1}{100}\cos(xz)$, $z(0) = 1$ cannot be solved in closed form. The right-hand side $g(x, z)$ differs from $f(x, y) = y$ by at most $\varepsilon = \dfrac{1}{100}$, and $f$ is Lipschitz continuous with respect to $y$ with $L = 1$. The solution of $y' = y$, $y(0) = 1$ is $e^x$, so for $0 \leq x \leq 1$
$$
|z(x) - e^x| \leq \frac{1}{100}\,(e^{x} - 1) \leq \frac{e - 1}{100} \approx 0.017 .
$$
The solution $z$ is defined on all of $\mathbb{R}$ by the global existence theorem, because $|g(x, z)| \leq \dfrac{1}{100} + |z|$.
:::
