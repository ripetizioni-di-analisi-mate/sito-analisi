---
titolo: "Functions and graphs"
sommario: "How to read and transform graphs, find domains and ranges, compose and invert functions, solve equations graphically and model costs, revenue and profit."
---

## Functions, domains and ranges

:::definizione{#funzione titolo="Function"}
Suppose a taxi fare depends only on the distance traveled. Each distance corresponds to exactly one fare. A **function** is a rule that assigns to each number $x$ in a given set *exactly one* number $y$. We call $x$ the **independent variable** and $y$ the **dependent variable**. We usually denote a function by a letter such as $f$ and write $y = f(x)$, read “$y$ equals $f$ of $x$”.

Suppose the taxi charges a flat fee of $3$ euros plus $2$ euros per kilometer. The fare in euros for a journey of $x$ kilometers is $f(x) = 2x + 3$. To find the **value** of the function at a given number, substitute that number for $x$.
$$
f(4) = 2 \cdot 4 + 3 = 11.
$$
A $4$-kilometer journey costs $11$ euros.
:::

:::definizione{#intervalli titolo="Intervals"}
An **interval** is the set of real numbers between two endpoints, or the set of real numbers greater or less than a single endpoint. A square bracket includes an endpoint and a parenthesis excludes it.

| Notation | Values of $x$ in the set |
|---|---|
| $[2, 5]$ | $2 \leq x \leq 5$ |
| $(2, 5]$ | $2 < x \leq 5$ |
| $[0, +\infty)$ | $x \geq 0$ |
| $(-\infty, 1)$ | $x < 1$ |

The symbols $+\infty$ and $-\infty$ are read “positive infinity” and “negative infinity” and indicate that the interval has no endpoint on that side. The symbol $\cup$ means “union”. The set $(-\infty, 1) \cup (3, +\infty)$ contains all numbers less than $1$ or greater than $3$.
:::

:::definizione{#dominio-e-immagine titolo="Domain and range"}
The **domain** of a function is the set of numbers $x$ for which the value $f(x)$ is defined. The **range** is the set of all values $y$ that the function takes as $x$ varies over its domain.

The domain of $f(x) = x^2$ is the set $\mathbb{R}$ of all real numbers because every real number can be squared. Every square is nonnegative, and every $y \geq 0$ is the square of $\sqrt{y}$. The range is therefore $[0, +\infty)$.

Unless otherwise specified, the domain consists of all real numbers for which the formula is defined. The context may restrict it further. In the taxi fare example, $f(x) = 2x + 3$, the distance must satisfy $x \geq 0$, so the domain is $[0, +\infty)$ and the range is $[3, +\infty)$.
:::

:::definizione{#grafico titolo="Graph of a function"}
A point in the Cartesian plane is identified by two coordinates $(x; y)$. Read the first, the **abscissa**, on the horizontal $x$-axis and the second, the **ordinate**, on the vertical $y$-axis. The **graph** of a function $f$ is the set of points $(x; f(x))$ as $x$ varies over the domain. Thus a point $(a; b)$ lies on the graph when $b = f(a)$.

For $f(x) = 2x + 3$, the point $(4; 11)$ lies on the graph because $f(4) = 11$. The point $(1; 6)$ lies off the graph because $f(1) = 5$.

Read the domain on the $x$-axis and the range on the $y$-axis. Each input $x$ has exactly one output $f(x)$, so any vertical line meets the graph at most once. A circle fails this test because two points can have the same horizontal coordinate. For example, $(0; 1)$ and $(0; -1)$ both lie on the circle centered at the origin with radius $1$.
:::

## Reading a graph

:::definizione{#zeri-e-segno titolo="Zeros, sign and intercepts"}
A **zero** of a function $f$ is a number $x$ in the domain such that $f(x) = 0$. The zeros are the horizontal coordinates of the points where the graph meets the $x$-axis. The function is **positive** for values of $x$ where the graph lies above the $x$-axis and **negative** where it lies below.

The graph intersects the $y$-axis at $(0; f(0))$ if $0$ belongs to the domain. Otherwise there is no such intersection.

For $f(x) = 2x - 6$, solving $2x - 6 = 0$ gives the zero $x = 3$. The graph meets the $x$-axis at $(3; 0)$ and the $y$-axis at $(0; -6)$ because $f(0) = -6$. The function is positive for $x > 3$ and negative for $x < 3$.
:::

:::definizione{#crescenza titolo="Increasing and decreasing functions"}
A function is **increasing** on an interval if every pair of inputs $x_1 < x_2$ in the interval satisfies $f(x_1) < f(x_2)$. Its graph rises from left to right. The function is **decreasing** if $f(x_1) > f(x_2)$ for every such pair. Its graph then falls from left to right.

The function $f(x) = x^2$ is decreasing on $(-\infty, 0]$ and increasing on $[0, +\infty)$. For example, squaring both sides of $-3 < -1$ reverses the inequality, giving $9 > 1$, whereas squaring both sides of $1 < 3$ preserves it, giving $1 < 9$.
:::

:::definizione{#massimi-e-minimi titolo="Maxima and minima"}
The **maximum** of a function is its largest value and the **minimum** its smallest. A number $x$ at which the function attains its maximum is called a **maximizer**. At the highest point of the graph, the vertical coordinate is the maximum and the horizontal coordinate is a maximizer. A **local maximum** is a value at least as large as all nearby values. A peak where the graph rises and then falls is one example. The corresponding definitions for minima use the lowest values.

The function $f(x) = x^2$ has a minimum of $0$ at $x = 0$. It has no maximum because its values can be arbitrarily large. Remember that a maximum is a value of $y$, while the input at which it occurs is a value of $x$.
:::

:::esempio{titolo="A complete analysis of a graph"}
To draw the graph of $f$, join the points $(-4; -1)$, $(-2; 1)$, $(1; -2)$ and $(4; 4)$ in that order with straight line segments.

::grafico{linee="-4,-1 -2,1 1,-2 4,4" punti="-4,-1;-2,1;1,-2;4,4;-3,0;-1,0;2,0" segmenti="-2,0,-2,1;0,-2,1,-2;4,0,4,4;0,4,4,4" xmin=-5 xmax=5 ymin=-3 ymax=5 titolo="The graph of $f$ has zeros $-3$, $-1$ and $2$, a minimum of $-2$ and a maximum of $4$"}

- The horizontal coordinates run from $-4$ to $4$, so the domain is $[-4, 4]$. The vertical coordinates run from $-2$ to $4$, so the range is $[-2, 4]$.
- The graph crosses the $x$-axis at the three zeros $-3$, $-1$ and $2$.
- The graph lies above the $x$-axis for $-3 < x < -1$ and $2 < x \leq 4$, so the function is positive there. It is negative for $-4 \leq x < -3$ and $-1 < x < 2$.
- The function is increasing on $[-4, -2]$ and $[1, 4]$ and decreasing on $[-2, 1]$.
- The maximum is $4$ at $x = 4$, and the minimum is $-2$ at $x = 1$. At $x = -2$, the function has a local maximum of $1$, which is less than the overall maximum of $4$.
:::

## Elementary functions and their graphs

:::definizione{#funzione-lineare titolo="Linear function"}
A **linear function** has the form $f(x) = mx + q$, where $m$ and $q$ are given numbers. Its graph is a straight line. The number $q$ is the value $f(0)$, the ordinate of the point where the line intersects the $y$-axis. The number $m$ is the **slope** and gives the change in $y$ when $x$ increases by $1$. The function is increasing if $m > 0$, decreasing if $m < 0$ and constant if $m = 0$.

Given two distinct points on the graph, $(x_1; y_1)$ and $(x_2; y_2)$, divide the change in the vertical coordinate by the change in the horizontal coordinate to find the slope.
$$
m = \frac{y_2 - y_1}{x_2 - x_1}.
$$
If a linear function satisfies $f(2) = 3$ and $f(6) = 5$, then $m = \dfrac{5 - 3}{6 - 2} = \dfrac{1}{2}$. Substituting the first condition, $f(2) = 3$, gives $\dfrac{1}{2} \cdot 2 + q = 3$, so $q = 2$ and $f(x) = \dfrac{1}{2}x + 2$. For more on equations of straight lines, see the chapter on analytic geometry.
:::

:::definizione{#funzione-quadratica titolo="Quadratic function"}
A **quadratic function** has the form $f(x) = ax^2 + bx + c$, with $a \neq 0$. Its graph is a parabola with a vertical axis. If $a > 0$, the parabola opens upward and its lowest point is the **vertex**. If $a < 0$, it opens downward and the vertex is the highest point. The abscissa of the vertex is
$$
x_V = -\frac{b}{2a}
$$
and its vertical coordinate is $f(x_V)$. The zeros solve the equation $ax^2 + bx + c = 0$. The parabola is symmetric about the vertical line through its vertex, so if there are two zeros, $x_V$ is their mean.

For $f(x) = x^2 - 4x + 3$, we have $x_V = \dfrac{4}{2} = 2$ and $f(2) = 4 - 8 + 3 = -1$, so the vertex is $(2; -1)$. Since $a = 1 > 0$, the minimum is $-1$ and the range is $[-1, +\infty)$. The zeros are $1$ and $3$, whose mean is $2$.

::grafico{f="x^2-4*x+3" punti="2,-1;1,0;3,0;0,3" etichette="2.15,-1.6,V" xmin=-1.5 xmax=5.5 ymin=-2 ymax=6 titolo="The parabola $y = x^2 - 4x + 3$ has vertex $V(2; -1)$ and zeros $1$ and $3$. It meets the $y$-axis at $(0; 3)$"}
:::

:::definizione{#funzione-valore-assoluto titolo="Absolute value function"}
The **absolute value** of a number is its distance from zero.
$$
|x| = \begin{cases} x & \text{if } x \geq 0\\ -x & \text{if } x < 0 \end{cases}
$$
The graph consists of two rays meeting at the origin. It follows the line $y = x$ for $x \geq 0$ and the line $y = -x$ for $x < 0$. The domain is $\mathbb{R}$, the range is $[0, +\infty)$ and the minimum is $0$, attained at $x = 0$. The function $f(x) = |x - 3|$ attains its minimum of $0$ at $x = 3$, where $x - 3$ is zero.
:::

:::definizione{#funzioni-potenza-e-radice titolo="Power and root functions"}
Consider a **power function** of the form $f(x) = x^n$, where $n$ is an integer greater than or equal to $2$. Its domain is $\mathbb{R}$ and the shape of the graph depends on whether the exponent is even or odd.

- If $n$ is even, all values are nonnegative and the range is $[0, +\infty)$. The function is decreasing for $x \leq 0$ and increasing for $x \geq 0$, as in $y = x^2$.
- If $n$ is odd, the function is increasing throughout $\mathbb{R}$, negative for $x < 0$ and has range $\mathbb{R}$, as in $y = x^3$.

The **square root** function $f(x) = \sqrt{x}$ has domain $[0, +\infty)$ and range $[0, +\infty)$. It is increasing and its graph passes through $(0; 0)$, $(1; 1)$, $(4; 2)$ and $(9; 3)$. As $x$ increases from $4$ to $9$, the function value increases by just one unit.

::grafico{f="x^2;x^3" punti="1,1;-1,1;-1,-1" xmin=-2.5 xmax=2.5 ymin=-4 ymax=5 titolo="The graphs of $y = x^2$ and $y = x^3$ both pass through the origin and the point $(1; 1)$. At $x = -1$, the functions take the values $1$ and $-1$, respectively"}
:::

:::definizione{#proporzionalita-inversa titolo="Inverse proportionality"}
Two positive quantities are inversely proportional when their product is a constant $k$. The corresponding function is
$$
f(x) = \frac{k}{x}, \qquad k \neq 0.
$$
The full domain of this formula is the set of all nonzero real numbers, $(-\infty, 0) \cup (0, +\infty)$. The graph is a **hyperbola** with two branches. It never meets either axis because $x$ cannot be zero and a fraction with numerator $k \neq 0$ cannot equal zero. An **asymptote** is a line that a curve approaches arbitrarily closely as a point on the curve moves off to infinity. Here both axes are asymptotes. If $k > 0$, the function decreases on each of the two intervals in its domain.

With a budget of $600$ euros and a price of $x$ euros per item, you can buy $f(x) = \dfrac{600}{x}$ items when the division is exact. At $20$ euros each you can buy $30$ items, and at $40$ euros each you can buy $15$. Doubling the price halves the quantity.

::grafico{f="4/x" punti="1,4;2,2;4,1;-1,-4;-2,-2;-4,-1" xmin=-5 xmax=5 ymin=-5 ymax=5 titolo="At every point on the hyperbola $y = \dfrac{4}{x}$, the product of the coordinates is $4$"}
:::

:::definizione{#esponenziale-e-logaritmo titolo="Exponential and logarithmic functions"}
Let $a$ be a positive number other than $1$. The **exponential function** with base $a$ is $f(x) = a^x$. The **logarithm** to base $a$ of a positive number $x$, written $\log_a x$, is the exponent to which you must raise $a$ to obtain $x$. For example, $\log_2 8 = 3$ because $2^3 = 8$. The **logarithmic function** is $g(x) = \log_a x$.

| | $y = a^x$ | $y = \log_a x$ |
|---|---|---|
| Domain | $\mathbb{R}$ | $(0, +\infty)$ |
| Range | $(0, +\infty)$ | $\mathbb{R}$ |
| Point on the graph | $(0; 1)$, because $a^0 = 1$ | $(1; 0)$, because $\log_a 1 = 0$ |
| If $a > 1$ | increasing | increasing |
| If $0 < a < 1$ | decreasing | decreasing |

The exponential function is always positive, so it has no zeros. The logarithmic function has just one zero, $x = 1$. The chapter on exponentials and logarithms covers their properties, equations and inequalities.

::grafico{f="2^x;x;log(x)/log(2)" legenda="y = 2^x;y = x;y = \log_2 x" punti="0,1;1,0;1,2;2,1" uguale=1 xmin=-4 xmax=6 ymin=-2.5 ymax=4.5 titolo="The graphs of $y = 2^x$ and $y = \log_2 x$ are symmetric about the line $y = x$"}
:::

## Domain of a function

:::teorema{#condizioni-di-esistenza titolo="Domain restrictions"}
The following three operations are defined only for certain real numbers. Each places a **restriction** on the expression $A(x)$ to which it applies.

| Expression | Condition | Reason |
|---|---|---|
| a fraction with denominator $A(x)$ | $A(x) \neq 0$ | division by zero is not defined |
| an even root such as $\sqrt{A(x)}$ | $A(x) \geq 0$ | an even power of a real number is always nonnegative |
| a logarithm $\log_a A(x)$ | $A(x) > 0$ | every real power of a positive base is positive |

Sums, products, positive integer powers, odd roots and exponentials with positive bases are defined for all real inputs. The domain consists of all numbers that satisfy every restriction in the formula.

- For $f(x) = \dfrac{x + 1}{x^2 - 9}$, we need $x^2 - 9 \neq 0$, so $x \neq -3$ and $x \neq 3$. The domain is $(-\infty, -3) \cup (-3, 3) \cup (3, +\infty)$. The numerator may be zero. In fact, $-1$ belongs to the domain and $f(-1) = 0$.
- For $g(x) = \sqrt{6 - 2x}$ the condition is $6 - 2x \geq 0$, i.e. $x \leq 3$. The domain is $(-\infty, 3]$.
- For $h(x) = \log_2 (x - 5)$ the condition is $x - 5 > 0$. The domain is $(5, +\infty)$.
:::

:::esempio{titolo="Multiple conditions in one formula"}
If several operations impose restrictions, solve the conditions together as a system. For $f(x) = \dfrac{\sqrt{x + 2}}{x - 1}$, the radicand must be nonnegative and the denominator must be nonzero.
$$
\begin{cases} x + 2 \geq 0\\ x - 1 \neq 0 \end{cases} \quad\Longrightarrow\quad \begin{cases} x \geq -2\\ x \neq 1 \end{cases}
$$
The arrow $\Longrightarrow$ means “implies”. The domain is $[-2, 1) \cup (1, +\infty)$.

If a square root is the entire denominator, the radicand must be nonnegative and cannot be zero, so it must be positive. For $g(x) = \dfrac{1}{\sqrt{4 - x}}$, the condition is $4 - x > 0$ and the domain is $(-\infty, 4)$.
:::

:::attenzione
Find the domain from the original formula before simplifying. For $x \neq 2$, the function $f(x) = \dfrac{x^2 - 4}{x - 2}$ equals $x + 2$ because $x^2 - 4 = (x - 2)(x + 2)$. The value $2$ is still excluded because it makes the original denominator zero.
:::

## Symmetries and transformations of graphs

:::definizione{#funzioni-pari-e-dispari titolo="Even and odd functions"}
Suppose the domain of $f$ is symmetric about zero, so for each number $x$ in the domain, $-x$ also belongs to it.

- A function is **even** if $f(-x) = f(x)$ for every $x$ in its domain. Its graph is symmetric about the $y$-axis.
- A function is **odd** if $f(-x) = -f(x)$ for every $x$ in its domain. Its graph is symmetric about the origin.

To recognize symmetry, we calculate $f(-x)$ and compare the result with $f(x)$ and $-f(x)$.

- For $f(x) = x^4 - 3x^2$, we have $f(-x) = (-x)^4 - 3(-x)^2 = x^4 - 3x^2$, so $f$ is even.
- For $g(x) = x^3 - 5x$ you get $g(-x) = -x^3 + 5x = -g(x)$, so $g$ is odd.
- For $h(x) = x^2 + x$, we have $h(1) = 2$ and $h(-1) = 0$. Since $h(-1)$ differs from both $h(1)$ and $-h(1)$, the function $h$ is neither even nor odd.

A polynomial containing only even powers, including any constant term, is an even function. A polynomial containing only odd powers is an odd function.
:::

:::teorema{#traslazioni titolo="Translations of a graph"}
Let $k$ be positive. Each function in the table has a graph obtained by shifting the graph of $y = f(x)$ without changing its shape.

| Function | Shift of the graph of $f$ |
|---|---|
| $y = f(x) + k$ | $k$ units up |
| $y = f(x) - k$ | $k$ units down |
| $y = f(x - k)$ | $k$ units to the right |
| $y = f(x + k)$ | $k$ units to the left |

In the first two rows, each vertical coordinate increases or decreases by $k$. In the third row, the function $f(x - k)$ evaluated at $x$ gives the same value as $f$ evaluated at $x - k$. Each point on the graph of $f$ therefore moves $k$ units to the right.

To graph $y = |x - 2| + 1$, shift the graph of $y = |x|$ by $2$ units to the right and $1$ unit up. The point $(0; 0)$, where $|x|$ attains its minimum, moves to $(2; 1)$. The minimum of $|x - 2| + 1$ is therefore $1$, attained at $x = 2$.

::grafico{f="abs(x-2)+1;abs(x)" legenda="y = |x - 2| + 1;y = |x|" punti="0,0;2,1" vettori="0,0,2,1" xmin=-4 xmax=6 ymin=-1 ymax=6 titolo="The graph of $y = |x|$ (dashed) and its translation $y = |x - 2| + 1$"}
:::

:::teorema{#simmetrie-del-grafico titolo="Reflections across the axes and absolute value"}
- To graph $y = -f(x)$, reflect the graph of $f$ across the $x$-axis. Each vertical coordinate changes sign. For example, the graph of $y = -x^2$ is a parabola that opens downward.
- To graph $y = f(-x)$, reflect the graph of $f$ across the $y$-axis. For example, the graph of $y = 2^{-x}$, equivalently $y = \left(\dfrac{1}{2}\right)^x$, is the reflection of the graph of $y = 2^x$ across the vertical axis.
- The graph of $y = |f(x)|$ agrees with that of $f$ wherever $f(x) \geq 0$. Reflect any parts below the $x$-axis across the $x$-axis. For example, $x^2 - 4$ equals $-4$ at $x = 0$, so $|x^2 - 4|$ equals $4$ at $x = 0$.
:::

## Composite and inverse functions

:::definizione{#funzione-composta titolo="Composite function"}
The **composite function** of $f$ and $g$ is obtained by applying the two functions one after the other. It is denoted by $g \circ f$, read “$g$ composed with $f$”, and is defined by
$$
(g \circ f)(x) = g(f(x)).
$$
First evaluate $f(x)$, then apply $g$ to the result. For $f(x) = x + 3$ and $g(x) = x^2$ we get
$$
g(f(x)) = (x + 3)^2, \qquad f(g(x)) = x^2 + 3.
$$
At $x = 1$, the first expression gives $16$ and the second gives $4$. The order of composition matters.

A discount of $20\%$ on a price of $x$ euros is represented by $s(x) = 0{,}8x$, and a voucher worth $10$ euros by $b(x) = x - 10$. For an item priced at $100$ euros, applying the discount first and then the voucher gives a final price of $b(s(100)) = 80 - 10 = 70$ euros. Using the voucher first and then applying the discount gives $s(b(100)) = 0{,}8 \cdot 90 = 72$ euros.
:::

:::definizione{#funzione-inversa titolo="Inverse function"}
A function $f$ is **invertible** if it assigns distinct values to distinct numbers in its domain. In this case, each $y$ in the range comes from exactly one $x$. The **inverse function**, denoted by $f^{-1}$, maps $y$ back to that number $x$. Hence for every $x$ in the domain we have $f^{-1}(f(x)) = x$.

To find the inverse, write $y = f(x)$, solve for $x$ in terms of $y$ and then swap the names of the variables. For $f(x) = 2x - 6$ we get
$$
\begin{aligned}
y &= 2x - 6\\[6pt]
x &= \frac{y + 6}{2}\\[6pt]
f^{-1}(x) &= \frac{x + 6}{2}
\end{aligned}
$$
We can check this with a specific input. We have $f(5) = 4$ and $f^{-1}(4) = \dfrac{4 + 6}{2} = 5$.

If the point $(a; b)$ lies on the graph of $f$, then $(b; a)$ lies on the graph of $f^{-1}$. The graphs are therefore symmetric about the line $y = x$. For example, the exponential function $a^x$ and the logarithmic function $\log_a x$ are inverses of each other.

The function $f(x) = x^2$ with domain $\mathbb{R}$ is not invertible because $f(3) = f(-3) = 9$. Restricting its domain to $[0, +\infty)$ makes it invertible, with inverse $\sqrt{x}$.

::grafico{f="sqrt(x);x" curve="t,t^2,0,2.1" legenda="y = \sqrt{x};y = x;y = x^2" punti="2,4;4,2;1,1" uguale=1 xmin=-0.5 xmax=6.5 ymin=-0.5 ymax=4.5 titolo="For $x \geq 0$, the graphs of $y = x^2$ and $y = \sqrt{x}$ are symmetric about the line $y = x$. The point $(2; 4)$ corresponds to the point $(4; 2)$"}
:::

:::attenzione
The symbol $f^{-1}$ denotes the inverse function. The reciprocal $\dfrac{1}{f(x)}$ is a different operation. For $f(x) = 2x - 6$, we have $f^{-1}(4) = 5$, whereas $\dfrac{1}{f(4)} = \dfrac{1}{2}$.
:::

## Solving equations and inequalities graphically

:::teorema{#risoluzione-grafica titolo="Reading solutions to equations and inequalities from graphs"}
Draw the graphs of $f$ and $g$ on the same coordinate axes.

- The solutions of $f(x) = g(x)$ are the horizontal coordinates of the points where the graphs meet.
- The solutions of $f(x) > g(x)$ are the values of $x$ for which the graph of $f$ lies above that of $g$.
- The solutions of $f(x) < g(x)$ are the values of $x$ for which the graph of $f$ lies below that of $g$.

At an intersection the functions have the same value, so the horizontal coordinate satisfies $f(x) = g(x)$.

The parabola $y = x^2$ and the line $y = x + 2$ intersect at $(-1; 1)$ and $(2; 4)$, so the equation $x^2 = x + 2$ has solutions $x = -1$ and $x = 2$. Between the intersections the parabola lies below the line, so the solution set of $x^2 < x + 2$ is $(-1, 2)$. The solution set of $x^2 > x + 2$ is $(-\infty, -1) \cup (2, +\infty)$.

::grafico{f="x^2;x+2" punti="-1,1;2,4" segmenti="-1,0,-1,1;2,0,2,4" xmin=-3.5 xmax=3.5 ymin=-1 ymax=7 titolo="The parabola $y = x^2$ and the line $y = x + 2$ intersect at points with horizontal coordinates $-1$ and $2$"}

The solutions of $f(x) = k$, where $k$ is a constant, are the horizontal coordinates of the points where the graph of $f$ meets the horizontal line $y = k$.
:::

:::esempio{titolo="Number of solutions of an equation"}
A graph can reveal how many solutions an equation has even when there is no simple formula for finding them.

In the equation $2^x = 3 - x$, the function $2^x$ is increasing and $3 - x$ is decreasing, so their graphs intersect at most once. At $x = 1$ both sides equal $2$, so $x = 1$ is the only solution.

To solve $x^2 - 4x + 3 = k$, count the intersections of the horizontal line $y = k$ with the upward-opening parabola whose vertex is $(2; -1)$. There are two solutions if $k > -1$, one if $k = -1$ and none if $k < -1$.
:::

## Functions in economics

:::definizione{#costo-ricavo-profitto titolo="Cost, revenue and profit"}
A company produces and sells $q$ units of a good, with $q \geq 0$.

- **Total cost** $C(q)$ is the sum of **fixed costs**, such as rent, and **variable costs**, which depend on the quantity produced. If the variable cost per unit is constant at $c$, then $C(q) = F + c \cdot q$, where $F$ denotes fixed costs.
- **Revenue** $R(q)$ is the amount received from sales. If each unit sells at price $p$, then $R(q) = p \cdot q$.
- **Profit** $P(q)$ is revenue minus total cost, $P(q) = R(q) - C(q)$. A negative profit means a loss.

With fixed costs of $2\,000$ euros, a cost of $6$ euros per unit and a price of $10$ euros per unit you get
$$
\begin{aligned}
C(q) &= 2\,000 + 6q\\[6pt]
R(q) &= 10q\\[6pt]
P(q) &= 10q - (2\,000 + 6q) = 4q - 2\,000
\end{aligned}
$$
For $q = 300$ the profit is $4 \cdot 300 - 2\,000 = -800$ euros, that is a loss of $800$ euros. For $q = 800$ the profit is $1\,200$ euros.
:::

:::definizione{#punto-di-pareggio titolo="Break-even point"}
The **break-even point** is the quantity at which revenue equals total cost, so profit is zero. It is found by solving $R(q) = C(q)$. For $C(q) = 2\,000 + 6q$ and $R(q) = 10q$ we get
$$
\begin{aligned}
10q &= 2\,000 + 6q\\[6pt]
4q &= 2\,000\\[6pt]
q &= 500
\end{aligned}
$$
On the graph, the break-even point is the abscissa of the intersection of the revenue and cost curves. For $q < 500$ the cost curve lies above the revenue curve and the firm makes a loss. For $q > 500$ revenue exceeds cost and the firm makes a profit.

Each unit sold contributes $p - c$ towards fixed costs, assuming $p > c$. The company breaks even when these contributions cover all fixed costs, so
$$
q = \frac{F}{p - c} = \frac{2\,000}{10 - 6} = 500.
$$

::grafico{f="2000+6*x;10*x" legenda="C(q) = 2\,000 + 6q;R(q) = 10q" punti="500,5000" segmenti="500,0,500,5000;0,5000,500,5000" nomi="q (units),euros" xmin=0 xmax=1000 ymin=0 ymax=10000 titolo="Total cost and revenue in euros. The two graphs intersect at $q = 500$, where both cost and revenue are $5\,000$ euros"}
:::

:::esempio{titolo="Maximum profit with a quadratic function"}
If the selling price falls linearly as the quantity sold increases, revenue is a quadratic function. Selling $q$ units at $60 - q$ euros each generates revenue of $R(q) = q(60 - q) = 60q - q^2$. With total cost $C(q) = 20q + 300$, profit is
$$
P(q) = 60q - q^2 - (20q + 300) = -q^2 + 40q - 300.
$$
The graph of $P$ is a downward-opening parabola, so profit is greatest at the vertex. Its horizontal coordinate is $q_V = -\dfrac{40}{2 \cdot (-1)} = 20$ and the maximum profit is $P(20) = -400 + 800 - 300 = 100$ euros. The zeros of $P$, namely $q = 10$ and $q = 30$, are the break-even quantities. Profit is positive for $10 < q < 30$.
:::

## Shortcuts for multiple-choice questions

:::esempio{titolo="Using test values in questions about the domain"}
Test the endpoints of the proposed intervals by substituting them into the original formula. For $f(x) = \dfrac{\sqrt{x - 1}}{x - 3}$, the value $3$ makes the denominator zero, so eliminate answers that include $3$. Substituting $1$ gives $f(1) = \dfrac{0}{-2} = 0$, so eliminate answers that exclude $1$. The domain is $[1, 3) \cup (3, +\infty)$.
:::

:::esempio{titolo="Known points on the graphs of elementary functions"}
Use the domain and a few known points to identify a graph.

| Function | Points on the graph | Domain |
|---|---|---|
| $y = a^x$ | $(0; 1)$ and $(1; a)$ | $\mathbb{R}$ |
| $y = \log_a x$ | $(1; 0)$ and $(a; 1)$ | $(0, +\infty)$ |
| $y = \sqrt{x}$ | $(0; 0)$, $(1; 1)$ and $(4; 2)$ | $[0, +\infty)$ |
| $y = \dfrac{k}{x}$ | $(1; k)$ and $(k; 1)$ | $x \neq 0$ |

The graph of $y = \log_3 x$ therefore passes through $(1; 0)$ and $(3; 1)$ and has no points with $x \leq 0$.
:::

:::esempio{titolo="Finding the vertex from the mean of the zeros"}
For a quadratic written in factored form, set each factor equal to zero. The horizontal coordinate of the vertex is the mean of the two zeros. For $f(x) = (x - 1)(x - 7)$, the zeros are $1$ and $7$, so $x_V = \dfrac{1 + 7}{2} = 4$ and $f(4) = 3 \cdot (-3) = -9$. The minimum value is $-9$.
:::
