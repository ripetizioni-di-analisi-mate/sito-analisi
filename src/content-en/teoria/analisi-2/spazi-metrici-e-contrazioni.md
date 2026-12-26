---
titolo: Metric spaces and the contraction mapping theorem
sommario: Distance and metric spaces, Cauchy sequences and completeness, contractions and the Banach–Caccioppoli theorem with the error estimates and the applications to scalar equations, linear systems and integral equations.
---

## Distance and metric space

:::definizione{#distanza titolo="Distance and metric space"}
Let $X$ be a nonempty set. A **distance** on $X$ is a function $d : X \times X \to [0, +\infty)$ that for every $x, y, z \in X$ satisfies the three conditions
$$
\begin{cases}
d(x, y) = 0 \iff x = y & \text{(identity of indiscernibles)} \\[4pt]
d(x, y) = d(y, x) & \text{(symmetry)} \\[4pt]
d(x, y) \leq d(x, z) + d(z, y) & \text{(triangle inequality)}
\end{cases}
$$
The pair $(X, d)$ is called a **metric space** and the elements of $X$ are called points, even when they are vectors or functions. The three conditions are the properties of the absolute value $|x - y|$ used in Mathematical Analysis 1 to define limits and continuity; with them the same notions carry over to sets of vectors and of functions. In the exercises the condition that requires a computation is almost always the triangle inequality.
:::

:::esempio{titolo="The real line and the three distances on ℝⁿ"}
On $\mathbb{R}$ the function $d(x, y) = |x - y|$ is a distance. On $\mathbb{R}^n$, for $x = (x_1, \dots, x_n)$ and $y = (y_1, \dots, y_n)$, one uses the **Euclidean distance**, the **sum distance** and the **maximum distance**:
$$
\begin{aligned}
d_2(x, y) &= \sqrt{\sum_{i=1}^{n} (x_i - y_i)^2} \\[4pt]
d_1(x, y) &= \sum_{i=1}^{n} |x_i - y_i| \\[4pt]
d_\infty(x, y) &= \max_{1 \leq i \leq n} |x_i - y_i|
\end{aligned}
$$
For $P = (1, 2)$ and $Q = (4, 6)$ the differences of the coordinates are $3$ and $4$, so
$$
d_2(P, Q) = \sqrt{9 + 16} = 5, \qquad d_1(P, Q) = 7, \qquad d_\infty(P, Q) = 4 .
$$
For $d_1$ and $d_\infty$ the triangle inequality follows from that of the absolute value applied to each coordinate; for $d_2$ it follows from the Cauchy–Schwarz inequality. The three distances are related by the inequalities
$$
d_\infty(x, y) \leq d_2(x, y) \leq d_1(x, y) \leq n \, d_\infty(x, y) .
$$
:::

:::esempio{titolo="Discrete metric"}
On an arbitrary set $X$ the function
$$
d(x, y) =
\begin{cases}
0 & \text{if } x = y \\[4pt]
1 & \text{if } x \neq y
\end{cases}
$$
is a distance, called the **discrete metric**. For the triangle inequality, if $x = y$ the left-hand side is $0$; if $x \neq y$, the point $z$ is different from at least one of $x$ and $y$, so $d(x, z) + d(z, y) \geq 1 = d(x, y)$. In this space the ball with center $x_0$ and radius $1$ contains only the point $x_0$, and a sequence converges only if it is eventually constant.
:::

:::definizione{#spazio-normato titolo="Norm and induced distance"}
Let $V$ be a real vector space. A **norm** on $V$ is a function $\| \cdot \| : V \to [0, +\infty)$ such that, for every $u, v \in V$ and every $\lambda \in \mathbb{R}$,
$$
\begin{cases}
\|v\| = 0 \iff v = 0 \\[4pt]
\|\lambda v\| = |\lambda| \, \|v\| \\[4pt]
\|u + v\| \leq \|u\| + \|v\|
\end{cases}
$$
The pair $(V, \|\cdot\|)$ is called a **normed space**. Every normed space is a metric space with the **induced distance** $d(u, v) = \|u - v\|$. The identity of indiscernibles follows from the first property, the symmetry from the second with $\lambda = -1$, and the triangle inequality from the third:
$$
\|u - v\| = \|(u - w) + (w - v)\| \leq \|u - w\| + \|w - v\| .
$$
The distances $d_2$, $d_1$, $d_\infty$ on $\mathbb{R}^n$ are induced by the norms $\|x\|_2$, $\|x\|_1$, $\|x\|_\infty$. The discrete metric on $\mathbb{R}$ is not induced by any norm, since an induced distance satisfies $d(2u, 2v) = 2\,d(u, v)$, while in the discrete metric $d(2, 0) = d(1, 0) = 1$.
:::

:::definizione{#distanze-su-c titolo="Sup distance and integral distance on C([a, b])"}
Let $C([a, b])$ be the vector space of the continuous functions $f : [a, b] \to \mathbb{R}$. The **sup norm** and the **sup distance** are
$$
\|f\|_\infty = \max_{x \in [a, b]} |f(x)|, \qquad
d_\infty(f, g) = \|f - g\|_\infty ,
$$
where the maximum exists by the Weierstrass theorem. The **integral distance** is
$$
d_1(f, g) = \int_a^b |f(x) - g(x)| \, dx .
$$
Both are induced by a norm. For the identity of indiscernibles of $d_1$ one uses continuity, since a continuous nonnegative function with zero integral is identically zero. The number $d_\infty(f, g)$ is the maximum vertical gap between the two graphs, while $d_1(f, g)$ is the area between the two graphs. By the supremum criterion of the chapter on sequences of functions, $f_n \to f$ uniformly on $[a, b]$ if and only if $d_\infty(f_n, f) \to 0$.
:::

:::esempio{titolo="Two distances between the same functions"}
In $C([0, 1])$ let $f(x) = x$ and $g(x) = x^2$. On $[0, 1]$ we have $x - x^2 \geq 0$ and the derivative $1 - 2x$ vanishes at $x = \dfrac{1}{2}$, which is the maximum point. Therefore
$$
d_\infty(f, g) = \frac{1}{2} - \frac{1}{4} = \frac{1}{4}, \qquad
d_1(f, g) = \int_0^1 (x - x^2)\,dx = \frac{1}{6} .
$$

::grafico{f="x;x^2" legenda="y = x;y = x^2" area="x;x^2;0;1" xmin=0 xmax=1.15 ymin=0 ymax=1.15 uguale=1 segmenti="0.5,0.25,0.5,0.5" punti="0.5,0.25,pieno;0.5,0.5,pieno" titolo="The dashed segment has length $d_\infty(f, g) = \dfrac{1}{4}$; the shaded area equals $d_1(f, g) = \dfrac{1}{6}$"}
:::

:::attenzione
The triangle inequality does not follow from the other two conditions. The function $d(x, y) = (x - y)^2$ on $\mathbb{R}$ is nonnegative, symmetric and zero only for $x = y$, but
$$
d(0, 2) = 4 > 2 = d(0, 1) + d(1, 2) ,
$$
so it **is not a distance**.
:::

## Balls, open sets and closed sets

:::definizione{#palla titolo="Open ball and closed ball"}
Let $(X, d)$ be a metric space, $x_0 \in X$ and $r > 0$. The **open ball** and the **closed ball** with center $x_0$ and radius $r$ are
$$
B(x_0, r) = \{ x \in X : d(x, x_0) < r \}, \qquad
\overline{B}(x_0, r) = \{ x \in X : d(x, x_0) \leq r \} .
$$
On the real line the ball $B(x_0, r)$ is the interval $(x_0 - r, x_0 + r)$. In another space its shape depends on the distance. In $\mathbb{R}^2$ the ball $B(O, 1)$ centered at the origin is the disk $x^2 + y^2 < 1$ for $d_2$, the square $|x| + |y| < 1$ for $d_1$ and the square $\max\{|x|, |y|\} < 1$ for $d_\infty$. In $C([a, b])$ with $d_\infty$ the ball $B(f, r)$ consists of the continuous functions whose graph is contained in the open strip between $f - r$ and $f + r$.

::grafico{curve="cos(t),sin(t),0,6.29" legenda=0 linee="1,0 0,1 -1,0 0,-1 1,0;1,1 -1,1 -1,-1 1,-1 1,1" xmin=-1.7 xmax=1.7 ymin=-1.5 ymax=1.5 uguale=1 etichette="0.2,0.3,d₁;0.74,0.82,d₂;1.12,1.15,d∞" titolo="Boundary of the ball $B(O, 1)$ in $\mathbb{R}^2$: square with its vertices on the axes for $d_1$, circle for $d_2$, square with its sides parallel to the axes for $d_\infty$"}
:::

:::definizione{#aperti-e-chiusi titolo="Open sets, closed sets, closure"}
Let $A$ be a subset of a metric space $(X, d)$.

- $A$ is **open** if for every $x \in A$ there exists $r > 0$ such that $B(x, r) \subseteq A$.
- $A$ is **closed** if the complement $X \setminus A$ is open.
- A point $x \in X$ is an **accumulation point** of $A$ if every ball $B(x, r)$ contains a point of $A$ different from $x$.
- The **closure** $\overline{A}$ is the union of $A$ and its accumulation points.

In $\mathbb{R}$ with the usual distance $(0, 1)$ is open, $[0, 1]$ is closed and $(0, 1]$ is neither open nor closed; the closure of $(0, 1)$ is $[0, 1]$. A set is closed if and only if it contains all its accumulation points. Closed sets enter the contraction mapping theorem through completeness, because a closed subset of a complete space is complete.
:::

:::proposizione{#palla-aperta-e-aperta titolo="The open ball is an open set"}
In every metric space the open ball $B(x_0, r)$ is an open set. Indeed, for $x \in B(x_0, r)$ one sets $\rho = r - d(x, x_0)$, which is positive. For every $y \in B(x, \rho)$ the triangle inequality gives
$$
d(y, x_0) \leq d(y, x) + d(x, x_0) < \rho + d(x, x_0) = r ,
$$
so $B(x, \rho) \subseteq B(x_0, r)$. The same argument applied to the points with $d(x, x_0) > r$ proves that the closed ball $\overline{B}(x_0, r)$ is a closed set. The chapter on the Cauchy existence and uniqueness theorem applies the contraction mapping theorem on a closed ball of $C([a, b])$.
:::

## Convergent sequences and Cauchy sequences

:::definizione{#successione-convergente titolo="Convergent sequence"}
A sequence $(x_n)$ of points of $(X, d)$ **converges** to $x \in X$ if the numerical sequence of the distances tends to zero,
$$
\lim_{n \to +\infty} d(x_n, x) = 0 ,
$$
that is, if for every $\varepsilon > 0$ there exists $N$ such that $d(x_n, x) < \varepsilon$ for every $n \geq N$. One writes $x_n \to x$. The definition reduces convergence in an arbitrary space to a limit of real numbers. In $\mathbb{R}^n$ with $d_\infty$ one obtains coordinatewise convergence and in $C([a, b])$ with $d_\infty$ uniform convergence.
:::

::::teorema{#unicita-del-limite titolo="Uniqueness of the limit"}
If $x_n \to x$ and $x_n \to y$ in $(X, d)$, then $x = y$. The theorem makes it possible to identify two points by showing that they are limits of the same sequence; in this way the proof of the contraction mapping theorem shows that $T(x^*) = x^*$.

:::dimostrazione
For every $n$ the triangle inequality and the symmetry give
$$
0 \leq d(x, y) \leq d(x, x_n) + d(x_n, y) .
$$
The right-hand side tends to $0$ as $n \to +\infty$, while $d(x, y)$ does not depend on $n$. Therefore $d(x, y) = 0$, and by the identity of indiscernibles $x = y$.
:::
::::

:::definizione{#successione-di-cauchy titolo="Cauchy sequence"}
A sequence $(x_n)$ in $(X, d)$ is a **Cauchy sequence** if for every $\varepsilon > 0$ there exists $N$ such that
$$
d(x_n, x_m) < \varepsilon \qquad \text{for every } n, m \geq N .
$$
The condition concerns the distances between the terms of the sequence and contains no limit. For this reason it can be checked even when the limit is not known, as happens for the iterates of a contraction.
:::

::::teorema{#convergente-implica-cauchy titolo="Every convergent sequence is a Cauchy sequence"}
If $x_n \to x$ in $(X, d)$, then $(x_n)$ is a Cauchy sequence. Consequently, a sequence that is not a Cauchy sequence does not converge.

:::dimostrazione
Given $\varepsilon > 0$, there exists $N$ such that $d(x_n, x) < \dfrac{\varepsilon}{2}$ for every $n \geq N$. For $n, m \geq N$ the triangle inequality gives
$$
d(x_n, x_m) \leq d(x_n, x) + d(x, x_m) < \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon .
$$
:::
::::

:::attenzione
A Cauchy sequence need not converge. In $X = (0, 1]$ with the usual distance the sequence $x_n = \dfrac{1}{n}$ is a Cauchy sequence, because it converges in $\mathbb{R}$ and the distances in $X$ are the same as in $\mathbb{R}$. In $X$, however, it **does not converge**. Indeed, if it converged to a point $x \in (0, 1]$, it would converge to $x$ in $\mathbb{R}$ as well, and by the uniqueness of the limit we would have $x = 0$, which does not belong to $X$.
:::

## Complete metric spaces

:::definizione{#spazio-completo titolo="Complete metric space"}
A metric space $(X, d)$ is **complete** if every Cauchy sequence of points of $X$ converges to a point of $X$. A normed space that is complete with respect to the induced distance is called a **Banach space**. In a complete space the Cauchy condition, which is checked on the terms of the sequence alone, guarantees the existence of the limit. In the proof of the contraction mapping theorem the fixed point is obtained in this way, as the limit of a Cauchy sequence.
:::

:::teorema{#completezza-di-rn titolo="Completeness of ℝⁿ"}
$\mathbb{R}$ with the usual distance is complete by the Cauchy criterion of Mathematical Analysis 1, and $\mathbb{R}^n$ is complete with respect to each of the distances $d_2$, $d_1$, $d_\infty$. Indeed, if $(P_k)$ is a Cauchy sequence for $d_\infty$, each coordinate of $P_k$ is a Cauchy sequence in $\mathbb{R}$, so it converges, and the point $P$ whose coordinates are the limits satisfies $d_\infty(P_k, P) \to 0$. For the other two distances one uses the inequalities $d_\infty \leq d_2 \leq d_1 \leq n \, d_\infty$. The interval $(0, 1)$ is not complete, since in it the Cauchy sequence $x_n = \dfrac{1}{n+1}$ has limit $0 \notin (0, 1)$, and neither is the set $\mathbb{Q}$ of the rational numbers, in which the sequence of the decimal truncations $1$, $1.4$, $1.41$, $1.414$, $\dots$ is a Cauchy sequence and has limit $\sqrt{2} \notin \mathbb{Q}$.
:::

::::teorema{#chiuso-di-un-completo titolo="A closed subset of a complete space is complete"}
Let $(X, d)$ be a complete metric space and $C \subseteq X$ a nonempty closed subset. Then $(C, d)$ is complete. The theorem provides the spaces on which the contraction mapping theorem is applied: the closed intervals $[a, b]$ and $[a, +\infty)$ of $\mathbb{R}$, the closed balls of $\mathbb{R}^n$ and of $C([a, b])$.

:::dimostrazione
Let $(x_n)$ be a Cauchy sequence of points of $C$. It is a Cauchy sequence also in $X$, which is complete, so it converges to a point $x \in X$. We prove that $x \in C$. By contradiction, let $x \in X \setminus C$. Since $C$ is closed, $X \setminus C$ is open, so there exists $r > 0$ such that $B(x, r) \subseteq X \setminus C$. By the convergence there exists $N$ such that $d(x_N, x) < r$, that is, $x_N \in B(x, r)$. Then $x_N \notin C$, which contradicts the hypothesis that the terms of the sequence belong to $C$. Therefore $x \in C$ and the sequence converges in $C$.
:::
::::

::::teorema{#completezza-di-c titolo="Completeness of C([a, b]) with the sup distance"}
The space $C([a, b])$ with the distance $d_\infty$ is complete. In this space one looks for the solutions of integral equations and, in the chapter on the Cauchy existence and uniqueness theorem, of differential equations.

:::dimostrazione
Let $(f_n)$ be a Cauchy sequence in $(C([a, b]), d_\infty)$. Given $\varepsilon > 0$, there exists $N$ such that $d_\infty(f_n, f_m) < \varepsilon$ for $n, m \geq N$, that is,
$$
|f_n(x) - f_m(x)| < \varepsilon \qquad \text{for every } n, m \geq N \text{ and for every } x \in [a, b] .
$$
By the **Cauchy condition for uniform convergence**, $(f_n)$ converges uniformly on $[a, b]$ to a function $f$. By the theorem on the **continuity of the uniform limit**, $f$ is continuous, so $f \in C([a, b])$. By the supremum criterion uniform convergence is equivalent to $d_\infty(f_n, f) \to 0$, so $f_n \to f$ in the space $(C([a, b]), d_\infty)$.
:::
::::

:::richiamo{titolo="Cauchy condition and continuity of the uniform limit"}
If for every $\varepsilon > 0$ there exists $N$ such that $|f_n(x) - f_m(x)| < \varepsilon$ for every $n, m \geq N$ and for every $x \in A$, then $(f_n)$ converges uniformly on $A$. If the $f_n$ are continuous on $A$ and $f_n \to f$ uniformly on $A$, then $f$ is continuous on $A$.
:::

::::teorema{#distanza-integrale-non-completa titolo="C([a, b]) with the integral distance is not complete"}
The space $C([-1, 1])$ with the distance $d_1$ is not complete. The sequence
$$
f_n(x) =
\begin{cases}
0 & \text{if } -1 \leq x \leq 0 \\[4pt]
n x & \text{if } 0 < x < \dfrac{1}{n} \\[8pt]
1 & \text{if } \dfrac{1}{n} \leq x \leq 1
\end{cases}
$$
is a Cauchy sequence for $d_1$ and does not converge to any continuous function with respect to $d_1$. Completeness therefore depends on the distance and not on the set alone.

::grafico{f="min(1,max(0,2*x));min(1,max(0,6*x))" legenda="y = f_2(x);y = f_6(x)" xmin=-1.1 xmax=1.25 ymin=-0.25 ymax=1.35 area="min(1,max(0,6*x));min(1,max(0,2*x));0;0.5" titolo="The functions $f_2$ and $f_6$: the shaded area is $d_1(f_2, f_6) = \dfrac{1}{4} - \dfrac{1}{12} = \dfrac{1}{6}$"}

:::dimostrazione
Each $f_n$ is continuous and its integral over $[-1, 1]$, the sum of the area of a triangle with base $\dfrac{1}{n}$ and of a rectangle with base $1 - \dfrac{1}{n}$, both of height $1$, equals $1 - \dfrac{1}{2n}$. For $n \leq m$ we have $f_n \leq f_m$, so
$$
d_1(f_n, f_m) = \int_{-1}^{1} (f_m - f_n)\,dx = \frac{1}{2n} - \frac{1}{2m} \leq \frac{1}{2n} ,
$$
and the sequence is a Cauchy sequence. By contradiction, suppose there exists $f \in C([-1, 1])$ such that $d_1(f_n, f) \to 0$. On $[-1, 0]$ each $f_n$ is zero, so
$$
\int_{-1}^{0} |f(x)|\,dx \leq d_1(f_n, f) \to 0 .
$$
The integral on the left-hand side does not depend on $n$, so it is zero; since $|f|$ is continuous and nonnegative, $f = 0$ on $[-1, 0]$. Now let $a \in (0, 1)$. For $n \geq \dfrac{1}{a}$ we have $f_n = 1$ on $[a, 1]$, so
$$
\int_{a}^{1} |1 - f(x)|\,dx \leq d_1(f_n, f) \to 0 ,
$$
and for the same reason $f = 1$ on $[a, 1]$. Since $a$ is arbitrary, $f = 1$ on $(0, 1]$. Then $f(0) = 0$ and $\displaystyle\lim_{x \to 0^+} f(x) = 1$, which contradicts the continuity of $f$ at $0$.
:::
::::

:::definizione{#compattezza titolo="Sequential compactness"}
A metric space $(X, d)$ is **compact** if every sequence of points of $X$ has a subsequence that converges to a point of $X$. In $\mathbb{R}^n$ the compact sets are the closed and bounded sets. Every compact metric space is complete; the converse does not hold, since $\mathbb{R}$ is complete and the sequence $x_n = n$ has no convergent subsequences. The contraction mapping theorem requires completeness alone, and for this reason it also applies to noncompact spaces such as $\mathbb{R}$ and $C([a, b])$.
:::

## Continuous functions, Lipschitz functions and contractions

:::definizione{#funzione-continua titolo="Continuous function between metric spaces"}
Let $(X, d_X)$ and $(Y, d_Y)$ be metric spaces. A function $f : X \to Y$ is **continuous** at $x_0 \in X$ if for every $\varepsilon > 0$ there exists $\delta > 0$ such that
$$
d_X(x, x_0) < \delta \implies d_Y(f(x), f(x_0)) < \varepsilon .
$$
This is the definition of Mathematical Analysis 1 with the distances in place of the absolute values. As on the real line, $f$ is continuous at $x_0$ if and only if $x_n \to x_0$ implies $f(x_n) \to f(x_0)$; in this form continuity makes it possible to interchange $f$ with the limit of a sequence.
:::

:::definizione{#funzione-lipschitziana titolo="Lipschitz function"}
A function $f : X \to Y$ is **Lipschitz** if there exists a constant $L \geq 0$, called a **Lipschitz constant**, such that
$$
d_Y(f(x), f(y)) \leq L \, d_X(x, y) \qquad \text{for every } x, y \in X .
$$
The condition bounds the factor by which $f$ can stretch distances. A Lipschitz function is continuous. Indeed, if $L > 0$ and $\varepsilon > 0$, with $\delta = \dfrac{\varepsilon}{L}$ the inequality $d_X(x, x_0) < \delta$ implies $d_Y(f(x), f(x_0)) \leq L \, d_X(x, x_0) < \varepsilon$; if $L = 0$ the function is constant. The converse does not hold. For example $f(x) = \sqrt{x}$ is continuous on $[0, 1]$, but the ratio $\dfrac{\sqrt{x} - \sqrt{0}}{x - 0} = \dfrac{1}{\sqrt{x}}$ is not bounded as $x \to 0^+$, so no constant $L$ satisfies the definition.
:::

:::definizione{#contrazione titolo="Contraction and fixed point"}
Let $(X, d)$ be a metric space. A function $T : X \to X$ is a **contraction** if it is Lipschitz with a constant *less than* $1$, that is, if there exists $L \in [0, 1)$ such that
$$
d(T(x), T(y)) \leq L \, d(x, y) \qquad \text{for every } x, y \in X .
$$
A point $x^* \in X$ is a **fixed point** of $T$ if $T(x^*) = x^*$. Solving an equation of the form $x = T(x)$ is equivalent to looking for a fixed point of $T$, and scalar equations, linear systems, integral equations and differential equations are written in this form. For example $T(x) = \dfrac{x}{2} + 1$ is a contraction of $\mathbb{R}$ with $L = \dfrac{1}{2}$, since $|T(x) - T(y)| = \dfrac{1}{2}\,|x - y|$, and its fixed point is $x^* = 2$. Starting from $x_0 = 0$ and applying $T$ repeatedly, one obtains $1$, $\dfrac{3}{2}$, $\dfrac{7}{4}$, $\dfrac{15}{8}$, and at each step the distance from $2$ is halved.
:::

## The contraction mapping theorem

::::teorema{#teorema-delle-contrazioni titolo="Contraction mapping theorem (Banach–Caccioppoli)"}
Let $(X, d)$ be a **complete** metric space and $T : X \to X$ a **contraction** with constant $L \in [0, 1)$. Then:

- $T$ has a fixed point $x^* \in X$, and it is *unique*;
- for every initial point $x_0 \in X$ the sequence of the iterates $x_{n+1} = T(x_n)$ converges to $x^*$.

The theorem gives at the same time the existence and uniqueness of the solution of $x = T(x)$ and a procedure for computing it, called the **method of successive approximations**.

:::dimostrazione
The distances between consecutive iterates are bounded above by a geometric progression with common ratio $L$, and from this it follows that the sequence of the iterates is a Cauchy sequence.

Step 1, consecutive iterates. For every $n \geq 1$,
$$
d(x_{n+1}, x_n) = d(T(x_n), T(x_{n-1})) \leq L \, d(x_n, x_{n-1}) .
$$
Applying the inequality $n$ times one obtains $d(x_{n+1}, x_n) \leq L^n \, d(x_1, x_0)$.

Step 2, Cauchy condition. For $m > n$ the triangle inequality, applied along the intermediate iterates, and the sum of the geometric series give
$$
\begin{aligned}
d(x_m, x_n)
&\leq \sum_{k=n}^{m-1} d(x_{k+1}, x_k)
\leq d(x_1, x_0) \sum_{k=n}^{m-1} L^k \\[4pt]
&\leq d(x_1, x_0) \sum_{k=n}^{\infty} L^k
= \frac{L^n}{1 - L} \, d(x_1, x_0) .
\end{aligned}
$$
Since $0 \leq L < 1$, we have $L^n \to 0$. Therefore for every $\varepsilon > 0$ there exists $N$ such that the last expression is less than $\varepsilon$ for $n \geq N$, and $(x_n)$ is a Cauchy sequence.

Step 3, existence. Since $X$ is complete, $(x_n)$ converges to a point $x^* \in X$. The function $T$ is Lipschitz, hence continuous, so $T(x_n) \to T(x^*)$. On the other hand $T(x_n) = x_{n+1} \to x^*$. By the **uniqueness of the limit**, $T(x^*) = x^*$.

Step 4, uniqueness. If $x^*$ and $y^*$ are fixed points of $T$, then
$$
d(x^*, y^*) = d(T(x^*), T(y^*)) \leq L \, d(x^*, y^*) ,
$$
that is, $(1 - L)\, d(x^*, y^*) \leq 0$. Since $1 - L > 0$, it follows that $d(x^*, y^*) = 0$, so $x^* = y^*$.
:::
::::

::::teorema{#stime-dell-errore titolo="A priori and a posteriori error estimates"}
Under the hypotheses of the contraction mapping theorem, for every $n \geq 1$ the **a priori estimate** and the **a posteriori estimate** hold:
$$
d(x_n, x^*) \leq \frac{L^n}{1 - L} \, d(x_1, x_0), \qquad
d(x_n, x^*) \leq \frac{L}{1 - L} \, d(x_n, x_{n-1}) .
$$
The first uses only the iterate $x_1$ and makes it possible to establish, before the computation, how many iterations guarantee a given tolerance. The second uses the last two computed iterates, is usually more accurate and serves as a stopping criterion.

:::dimostrazione
For the a priori estimate one uses the inequality of step 2 of the proof of the contraction mapping theorem, valid for $m > n$. With the triangle inequality one obtains
$$
d(x_n, x^*) \leq d(x_n, x_m) + d(x_m, x^*) \leq \frac{L^n}{1 - L}\, d(x_1, x_0) + d(x_m, x^*) .
$$
As $m \to +\infty$ with $n$ fixed we have $d(x_m, x^*) \to 0$, and the first estimate follows. For the second, since $x_n = T(x_{n-1})$ and $x^* = T(x^*)$,
$$
d(x_n, x^*) \leq L \, d(x_{n-1}, x^*) \leq L \bigl[ d(x_{n-1}, x_n) + d(x_n, x^*) \bigr] .
$$
Moving the term $L \, d(x_n, x^*)$ to the left-hand side gives $(1 - L)\, d(x_n, x^*) \leq L \, d(x_n, x_{n-1})$, and dividing by $1 - L > 0$ one obtains the second estimate.
:::
::::

:::esempio{titolo="Iterates and error estimates"}
Let $T(x) = 2 + \dfrac{1}{2}\cos x$ on $\mathbb{R}$, which is complete. By the mean value theorem $|\cos x - \cos y| \leq |x - y|$, because $|\sin c| \leq 1$ for every $c$; so $T$ is a contraction with $L = \dfrac{1}{2}$ and the equation $x = 2 + \dfrac{1}{2}\cos x$ has **only one solution** $x^*$. Starting from $x_0 = 0$ one obtains
$$
x_1 = 2.5, \qquad x_2 \approx 1.5994, \qquad x_3 \approx 1.9857, \qquad x_4 \approx 1.7985 .
$$
Since $d(x_1, x_0) = \dfrac{5}{2}$, the a priori estimate is
$$
|x_n - x^*| \leq \frac{\left(\frac{1}{2}\right)^n}{1 - \frac{1}{2}} \cdot \frac{5}{2} = \frac{5}{2^n} ,
$$
so the error is less than $10^{-3}$ for $n \geq 13$, given that $2^{12} = 4096 < 5000 < 8192 = 2^{13}$. The a posteriori estimate with $n = 4$ gives $|x_4 - x^*| \leq |x_4 - x_3| \approx 0.187$. The fixed point is $x^* \approx 1.8582$ and the actual error of $x_4$ is about $0.060$.

::grafico{f="2+cos(x)/2;x" legenda="y = 2 + \dfrac{1}{2}\cos x;y = x" linee="0,0 0,2.5 2.5,2.5 2.5,1.5994 1.5994,1.5994 1.5994,1.9857 1.9857,1.9857 1.9857,1.7985 1.7985,1.7985" punti="1.8582,1.8582,pieno" xmin=-0.4 xmax=3.3 ymin=-0.4 ymax=3.3 uguale=1 titolo="The iterates from $x_0 = 0$: the polygonal path goes from the graph of $T$ to the line $y = x$ and winds around the fixed point $x^* \approx 1.86$"}
:::

## The hypotheses of the theorem: counterexamples

None of the hypotheses of the contraction mapping theorem can be omitted, as the following examples show.

:::esempio{titolo="Space that is not complete"}
Let $X = (0, 1]$ with the usual distance and $T(x) = \dfrac{x}{2}$. The function $T$ maps $X$ into itself and is a contraction with $L = \dfrac{1}{2}$, but the equation $x = \dfrac{x}{2}$ has the only solution $x = 0$, which does not belong to $X$. Therefore $T$ **has no fixed points** in $X$. The iterates $x_n = \dfrac{x_0}{2^n}$ form a Cauchy sequence whose limit $0$ does not belong to $X$, which indeed is not complete.
:::

:::esempio{titolo="Lipschitz constant equal to 1"}
Let $X = \mathbb{R}$ and $T(x) = x + 1$. We have $|T(x) - T(y)| = |x - y|$, so the inequality of the definition is satisfied with $L = 1$ and with no smaller constant. The equation $x = x + 1$ has no solutions, so $T$ **has no fixed points**. The function $T(x) = x$ satisfies the same equality and every point of $\mathbb{R}$ is a fixed point of it, so with $L = 1$ not even uniqueness is guaranteed.
:::

:::attenzione
The condition $d(T(x), T(y)) < d(x, y)$ for every $x \neq y$ is weaker than the definition of contraction and **does not guarantee** the existence of the fixed point. Let $X = [1, +\infty)$, which is complete because it is closed in $\mathbb{R}$, and let $T(x) = x + \dfrac{1}{x}$, which maps $X$ into itself. For $x \neq y$ in $X$ we have $xy > 1$, so
$$
|T(x) - T(y)| = \left| (x - y) - \frac{x - y}{x y} \right| = |x - y| \left( 1 - \frac{1}{x y} \right) < |x - y| ,
$$
but the equation $x = x + \dfrac{1}{x}$ has no solutions. The factor $1 - \dfrac{1}{xy}$ tends to $1$ as $x$ and $y$ tend to $+\infty$, so no constant $L < 1$ satisfies the definition of contraction.

::grafico{f="x+1/x;x" legenda="y = x + \dfrac{1}{x};y = x" xmin=0 xmax=8.5 ymin=0 ymax=8.5 uguale=1 punti="1,2,pieno" titolo="On $[1, +\infty)$ the graph of $T$ approaches the line $y = x$ without meeting it"}
:::

## Criteria based on the derivative and contractions of iterates

::::teorema{#criterio-della-derivata titolo="Derivative criterion"}
Let $I \subseteq \mathbb{R}$ be a closed interval, bounded or unbounded, and let $f : I \to \mathbb{R}$ be continuous on $I$ and differentiable at the interior points, such that
$$
\begin{cases}
f(I) \subseteq I \\[4pt]
|f'(x)| \leq L < 1 \ \text{ for every } x \text{ in the interior of } I
\end{cases}
$$
Then $f$ is a contraction of $I$ with constant $L$, and the equation $x = f(x)$ has one and only one solution in $I$, the limit of the iterates $x_{n+1} = f(x_n)$ for every $x_0 \in I$. The smallest constant is $L = \sup |f'|$, which is determined by studying $f'$ on $I$. The first condition is independent of the second. For example $f(x) = \dfrac{x}{2} + 1$ has derivative $\dfrac{1}{2}$, but it maps $[0, 1]$ into $\left[1, \dfrac{3}{2}\right]$ and has no fixed points in $[0, 1]$.

:::dimostrazione
Let $x, y \in I$ with $x < y$. By the **mean value theorem** there exists $c \in (x, y)$ such that $f(y) - f(x) = f'(c)(y - x)$. Since $c$ is in the interior of $I$,
$$
|f(x) - f(y)| = |f'(c)| \, |x - y| \leq L \, |x - y| .
$$
Together with the hypothesis $f(I) \subseteq I$, this proves that $f : I \to I$ is a contraction. The interval $I$ is a closed subset of $\mathbb{R}$, which is complete, so $I$ is complete. The **contraction mapping theorem** gives the conclusion.
:::
::::

:::richiamo{titolo="Mean value theorem"}
If $f$ is continuous on $[a, b]$ and differentiable on $(a, b)$, there exists $c \in (a, b)$ such that $f(b) - f(a) = f'(c)(b - a)$.
:::

:::teorema{#criterio-della-jacobiana titolo="Jacobian criterion in ℝⁿ"}
Let $K \subseteq \mathbb{R}^n$ be a closed convex set and let $F : K \to K$ be the restriction of a function of class $C^1$ on an open set containing $K$, with Jacobian matrix $J_F$. If there exists $L < 1$ such that
$$
\|J_F(x)\|_\infty = \max_{1 \leq i \leq n} \, \sum_{j=1}^{n} \left| \frac{\partial F_i}{\partial x_j}(x) \right| \leq L \qquad \text{for every } x \in K ,
$$
then $F$ is a contraction of $(K, d_\infty)$ with constant $L$ and has a unique fixed point in $K$. The quantity $\|A\|_\infty$ is the maximum of the sums of the absolute values of the entries of each row of $A$. With the distance $d_1$ the criterion holds with the column sums. The proof, which is omitted, applies the mean value theorem to each component of $F$ along the segment joining two points of $K$.
:::

:::esempio{titolo="A contraction of ℝ²"}
Let $F(x, y) = \left( \dfrac{1}{3}\cos y, \ \dfrac{1}{2}\sin x + 1 \right)$ on $\mathbb{R}^2$. The Jacobian matrix is
$$
J_F(x, y) =
\begin{pmatrix}
0 & -\dfrac{1}{3}\sin y \\[8pt]
\dfrac{1}{2}\cos x & 0
\end{pmatrix} ,
$$
and the row sums are $\dfrac{1}{3}|\sin y| \leq \dfrac{1}{3}$ and $\dfrac{1}{2}|\cos x| \leq \dfrac{1}{2}$. Therefore $F$ is a contraction of $(\mathbb{R}^2, d_\infty)$ with $L = \dfrac{1}{2}$, and the system $x = \dfrac{1}{3}\cos y$, $y = \dfrac{1}{2}\sin x + 1$ has **only one solution**.
:::

::::teorema{#contrazione-delle-iterate titolo="Corollary for iterates"}
Let $(X, d)$ be a complete metric space and $T : X \to X$ a function such that, for an integer $m \geq 1$, the iterate $T^m = T \circ \dots \circ T$ ($m$ times) is a contraction. Then $T$ has a fixed point $x^*$, and it is unique; moreover the iterates $x_{n+1} = T(x_n)$ converge to $x^*$ for every $x_0 \in X$. The corollary applies to functions that are not contractions and become contractions after a few compositions, such as the operators of Volterra integral equations.

:::dimostrazione
By the contraction mapping theorem, $T^m$ has a unique fixed point $x^*$. Since $T^m \circ T = T \circ T^m$,
$$
T^m(T(x^*)) = T(T^m(x^*)) = T(x^*) ,
$$
so $T(x^*)$ is a fixed point of $T^m$. By uniqueness, $T(x^*) = x^*$. If $y^*$ is a fixed point of $T$, applying $T$ $m$ times gives $T^m(y^*) = y^*$, so $y^*$ is a fixed point of $T^m$ and $y^* = x^*$. For the convergence, let $r \in \{0, 1, \dots, m - 1\}$. The terms $x_{km + r}$, with $k = 0, 1, 2, \dots$, are the iterates of the contraction $T^m$ starting from $x_r$, so they converge to $x^*$ as $k \to +\infty$. The sequence $(x_n)$ is the union of these $m$ subsequences, all converging to $x^*$, so $x_n \to x^*$.
:::
::::

:::esempio{titolo="The cosine on ℝ"}
The function $T(x) = \cos x$ on $\mathbb{R}$ is not a contraction. Indeed $T'\!\left(\dfrac{\pi}{2}\right) = -1$, so the ratio $\dfrac{|T(x) - T(y)|}{|x - y|}$ takes values arbitrarily close to $1$. The iterate $T^2(x) = \cos(\cos x)$ has derivative $\sin(\cos x)\,\sin x$. Since $\cos x \in [-1, 1]$ and the sine is increasing on $[-1, 1]$, we have $|\sin(\cos x)| \leq \sin 1$, so $|(T^2)'(x)| \leq \sin 1 \approx 0.84$. By the **derivative criterion** $T^2$ is a contraction of $\mathbb{R}$, and by the corollary the equation $x = \cos x$ has **only one solution** among the real numbers, $x^* \approx 0.7391$.
:::

## Applications: scalar equations and linear systems

:::esempio{titolo="Successive approximations for an algebraic equation"}
The equation $x^3 + 4x - 1 = 0$ is rewritten in the form $x = f(x)$ with $f(x) = \dfrac{1 - x^3}{4}$. On the closed interval $I = \left[0, \dfrac{1}{2}\right]$ the function $f$ is decreasing, so $f(I) = \left[\dfrac{7}{32}, \dfrac{1}{4}\right] \subseteq I$. The derivative is $f'(x) = -\dfrac{3x^2}{4}$ and on $I$ we have $|f'(x)| \leq \dfrac{3}{16}$. By the **derivative criterion** $f$ is a contraction of $I$ with $L = \dfrac{3}{16}$, so the equation has only one solution $x^*$ in $I$. Starting from $x_0 = 0$ one obtains
$$
x_1 = 0.25, \qquad x_2 \approx 0.24609, \qquad x_3 \approx 0.24627 .
$$
The a posteriori estimate gives
$$
|x_3 - x^*| \leq \frac{L}{1 - L}\,|x_3 - x_2| \approx \frac{3}{13} \cdot 0.00018 \approx 0.00004 .
$$
The form $x = f(x)$ of an equation is not unique. The same equation, written as $x = 1 - x^3 - 3x$, leads to a function with $|f'(x)| = 3x^2 + 3 \geq 3$, which is not a contraction on any interval.
:::

::::teorema{#sistemi-lineari titolo="Linear systems in fixed-point form"}
Let $A = (a_{ij})$ be an $n \times n$ matrix and $b \in \mathbb{R}^n$. If
$$
L = \|A\|_\infty = \max_{1 \leq i \leq n} \, \sum_{j=1}^{n} |a_{ij}| < 1 ,
$$
then $T(x) = Ax + b$ is a contraction of $(\mathbb{R}^n, d_\infty)$ with constant $L$. Consequently the linear system $x = Ax + b$ has one and only one solution, the limit of the iterates of $T$ starting from an arbitrary initial vector. The criterion guarantees the solvability of the system without computing determinants.

:::dimostrazione
Let $x, y \in \mathbb{R}^n$. The $i$-th component of $T(x) - T(y) = A(x - y)$ is $\displaystyle\sum_{j=1}^{n} a_{ij}(x_j - y_j)$. Since $|x_j - y_j| \leq d_\infty(x, y)$ for every $j$,
$$
\left| \sum_{j=1}^{n} a_{ij}(x_j - y_j) \right|
\leq \left( \sum_{j=1}^{n} |a_{ij}| \right) d_\infty(x, y)
\leq L \, d_\infty(x, y) .
$$
Taking the maximum over $i$ one obtains $d_\infty(T(x), T(y)) \leq L \, d_\infty(x, y)$. The space $(\mathbb{R}^n, d_\infty)$ is complete, so the **contraction mapping theorem** gives the conclusion.
:::
::::

:::esempio{titolo="A 2 × 2 linear system"}
In the system
$$
\begin{cases}
x = \dfrac{1}{2}\,y + 1 \\[8pt]
y = \dfrac{1}{4}\,x + 1
\end{cases}
$$
the row sums of the coefficients are $\dfrac{1}{2}$ and $\dfrac{1}{4}$, so $L = \dfrac{1}{2}$. Starting from $P_0 = (0, 0)$ the iterates are
$$
P_1 = (1, 1), \qquad P_2 = \left( \frac{3}{2}, \frac{5}{4} \right), \qquad P_3 = \left( \frac{13}{8}, \frac{11}{8} \right) .
$$
The exact solution, computed by substitution, is $P^* = \left( \dfrac{12}{7}, \dfrac{10}{7} \right)$. Since $d_\infty(P_1, P_0) = 1$, the a priori estimate gives $d_\infty(P_3, P^*) \leq \dfrac{1}{4}$; the actual error is $\dfrac{12}{7} - \dfrac{13}{8} = \dfrac{5}{56}$.
:::

## Applications: integral equations

In an integral equation the unknown is a function $y$ that appears under the integral sign. The space in which one works is $C([a, b])$ with the sup distance, which is complete.

::::teorema{#equazione-di-fredholm titolo="Fredholm integral equation"}
Let $g \in C([a, b])$, $K$ a continuous function on the square $[a, b] \times [a, b]$, $M = \max |K|$ and $\lambda \in \mathbb{R}$. If
$$
|\lambda| \, M \, (b - a) < 1 ,
$$
the **Fredholm equation**
$$
y(x) = g(x) + \lambda \int_a^b K(x, t)\, y(t)\,dt, \qquad x \in [a, b],
$$
has one and only one solution $y \in C([a, b])$. It is the uniform limit of the iterates $y_{n+1} = T(y_n)$, where $T(y)$ is the right-hand side of the equation, starting from an arbitrary $y_0 \in C([a, b])$.

:::dimostrazione
For $y \in C([a, b])$ let $T(y)$ be the function defined by the right-hand side; the continuous solutions of the equation are the fixed points of $T$. The function $T(y)$ is continuous. Indeed $K$ is uniformly continuous on the square by the Heine–Cantor theorem. Given $\varepsilon > 0$ there exists therefore $\delta > 0$ such that $|K(x, t) - K(x', t)| < \varepsilon$ for $|x - x'| < \delta$ and for every $t$, and then
$$
\left| \int_a^b \bigl[ K(x, t) - K(x', t) \bigr]\, y(t)\,dt \right| \leq \varepsilon \, (b - a)\, \|y\|_\infty .
$$
Since $g$ is continuous as well, $T(y)$ is continuous and $T$ maps $C([a, b])$ into itself. For $y, z \in C([a, b])$ and for every $x \in [a, b]$,
$$
|T(y)(x) - T(z)(x)|
\leq |\lambda| \int_a^b |K(x, t)|\,|y(t) - z(t)|\,dt
\leq |\lambda| \, M \, (b - a)\, d_\infty(y, z) .
$$
Taking the maximum over $x$ one obtains $d_\infty(T(y), T(z)) \leq L\, d_\infty(y, z)$ with $L = |\lambda| \, M \, (b - a) < 1$. Since $(C([a, b]), d_\infty)$ is complete, the **contraction mapping theorem** gives the conclusion, and convergence with respect to $d_\infty$ is uniform convergence.
:::
::::

:::esempio{titolo="A Fredholm equation and its first iterates"}
In the equation
$$
y(x) = x + \frac{1}{2}\int_0^1 x\,t\,y(t)\,dt, \qquad x \in [0, 1] ,
$$
we have $K(x, t) = x t$, $M = 1$, $\lambda = \dfrac{1}{2}$ and $b - a = 1$, so $L = \dfrac{1}{2}$ and the solution exists and is unique. Starting from $y_0 = 0$ one obtains
$$
y_1(x) = x, \qquad
y_2(x) = x + \frac{x}{2}\int_0^1 t^2\,dt = \frac{7}{6}\,x, \qquad
y_3(x) = \frac{43}{36}\,x .
$$
For the exact solution one sets $c = \displaystyle\int_0^1 t\,y(t)\,dt$, which is a number. The equation becomes $y(x) = \left(1 + \dfrac{c}{2}\right) x$, and substituting into the definition of $c$ gives $c = \dfrac{1}{3}\left(1 + \dfrac{c}{2}\right)$, hence $c = \dfrac{2}{5}$ and $y(x) = \dfrac{6}{5}\,x$. The coefficients $1$, $\dfrac{7}{6} \approx 1.167$, $\dfrac{43}{36} \approx 1.194$ of the iterates approach $\dfrac{6}{5} = 1.2$.
:::

::::teorema{#equazione-di-volterra titolo="Volterra integral equation"}
Let $g \in C([a, b])$, $K$ a continuous function on the square $[a, b] \times [a, b]$, $M = \max|K|$ and $\lambda \in \mathbb{R}$. The **Volterra equation**
$$
y(x) = g(x) + \lambda \int_a^x K(x, t)\, y(t)\,dt, \qquad x \in [a, b],
$$
has one and only one solution $y \in C([a, b])$ for *every* value of $\lambda$, the uniform limit of the iterates. Compared with the Fredholm equation, the upper limit of integration is the variable $x$, and no condition on $\lambda$, $M$ and $b - a$ is required.

:::dimostrazione
Let $T(y)$ be the function defined by the right-hand side. It is continuous as in the Fredholm case; the difference $T(y)(x) - T(y)(x')$ contains in addition the integral between $x'$ and $x$, bounded above by $|\lambda| \, M \, \|y\|_\infty \, |x - x'|$. In general $T$ is not a contraction, and one proves that one of its iterates is. For $y, z \in C([a, b])$, $x \in [a, b]$ and $m \geq 1$ we have
$$
|T^m(y)(x) - T^m(z)(x)| \leq \frac{(|\lambda| M)^m \, (x - a)^m}{m!}\; d_\infty(y, z) .
$$
The inequality is proved by induction on $m$. For $m = 1$,
$$
|T(y)(x) - T(z)(x)| \leq |\lambda| \int_a^x M \, |y(t) - z(t)|\,dt \leq |\lambda| M \,(x - a)\, d_\infty(y, z) .
$$
If the inequality holds for $m$, then
$$
\begin{aligned}
|T^{m+1}(y)(x) - T^{m+1}(z)(x)|
&\leq |\lambda| M \int_a^x |T^m(y)(t) - T^m(z)(t)|\,dt \\[4pt]
&\leq |\lambda| M \int_a^x \frac{(|\lambda| M)^m (t - a)^m}{m!}\,dt \; d_\infty(y, z) \\[4pt]
&= \frac{(|\lambda| M)^{m+1} (x - a)^{m+1}}{(m+1)!}\; d_\infty(y, z) .
\end{aligned}
$$
Taking the maximum over $x \in [a, b]$,
$$
d_\infty(T^m(y), T^m(z)) \leq \frac{\bigl[ |\lambda| M (b - a) \bigr]^m}{m!}\; d_\infty(y, z) .
$$
Since $\dfrac{c^m}{m!} \to 0$ for every $c \geq 0$, there exists $m$ for which the coefficient is less than $1$, and for such $m$ the iterate $T^m$ is a contraction. The **corollary for iterates** gives the conclusion.
:::
::::

:::esempio{titolo="A Volterra equation and the exponential function"}
In the equation
$$
y(x) = 1 + \int_0^x y(t)\,dt, \qquad x \in [0, b] ,
$$
the iterates $y_{n+1}(x) = 1 + \displaystyle\int_0^x y_n(t)\,dt$ starting from $y_0 = 1$ are
$$
y_1(x) = 1 + x, \qquad
y_2(x) = 1 + x + \frac{x^2}{2}, \qquad
y_3(x) = 1 + x + \frac{x^2}{2} + \frac{x^3}{6} ,
$$
that is, the partial sums of the exponential series. They converge uniformly on $[0, b]$ to $y(x) = e^x$, which is the solution, since $1 + \displaystyle\int_0^x e^t\,dt = e^x$. Differentiating the equation gives $y' = y$ and setting $x = 0$ gives $y(0) = 1$, so the integral equation is equivalent to the Cauchy problem $y' = y$, $y(0) = 1$.
:::

:::osservazione
The Cauchy problem $y' = f(x, y)$, $y(x_0) = y_0$ is equivalent to the integral equation $y(x) = y_0 + \displaystyle\int_{x_0}^{x} f(t, y(t))\,dt$, which has the structure of a Volterra equation with a dependence on $y$ that is in general nonlinear. In the chapter on the Cauchy existence and uniqueness theorem the contraction mapping theorem, applied to the operator defined by the right-hand side on a closed ball of $C([x_0 - \delta, x_0 + \delta])$, gives the local existence and uniqueness of the solution.
:::
