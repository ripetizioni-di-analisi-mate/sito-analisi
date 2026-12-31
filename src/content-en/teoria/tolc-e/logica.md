---
titolo: "Logic"
sommario: "Statements, logical connectives and negations, implications, syllogisms and sets, orderings, true and false statements, sequences, numerical reasoning and reading tables."
---

## Statements and logical connectives

:::definizione{#enunciati titolo="Statements and premises"}
A **statement** is a sentence that is either true or false. “Turin is in Piedmont” is true and “$9$ is an even number” is false. Questions and commands are neither true nor false, so they are not statements. We use letters such as $p$, $q$ and $r$ to denote statements.

In a logic problem, the given statements are called **premises** and are assumed to be true even when they describe imaginary situations. A **conclusion** is valid if it is true in *every* situation where the premises are true.

Suppose all customers of a bank have a credit card and Paolo is a customer. We can conclude that Paolo has a credit card. Someone who is not a customer could also have a card, so we cannot conclude that everyone with a credit card is a customer of that bank.
:::

:::definizione{#connettivi titolo="Negation, conjunction and disjunction"}
The **logical connectives** *not*, *and* and *or* allow us to form a new statement from one or two statements.

- The **negation** of $p$ is read “not $p$” and written $\lnot p$. It is true when $p$ is false and false when $p$ is true.
- The **conjunction** of $p$ and $q$ is read “$p$ and $q$” and written $p \land q$. It is true only when both $p$ and $q$ are true.
- The **disjunction** of $p$ and $q$ is read “$p$ or $q$” and written $p \lor q$. It is true whenever *at least one* of the statements is true, including when both are true.

A truth table lists all possible cases. We use T for “true” and F for “false”.

| $p$ | $q$ | $p \land q$ | $p \lor q$ |
|:-:|:-:|:-:|:-:|
| T | T | T | T |
| T | F | F | T |
| F | T | F | T |
| F | F | F | F |

Suppose a job requires a degree **and** knowledge of English. A graduate who speaks no English fails to meet this requirement. If the job requires a degree **or** knowledge of English, the same graduate qualifies, as does a candidate with both qualifications.

The expressions “but”, “yet” and “both … and” all express conjunction. The phrase “neither $p$ nor $q$” means “not $p$ and not $q$”.
:::

## Negations

:::definizione{#negazione titolo="Negation of a statement"}
A statement and its negation always have opposite truth values. For example, the negation of “the price exceeds $50$ euros” is “the price is less than or equal to $50$ euros”.

The statement “the price is less than $50$ euros” misses the case where the price is exactly $50$ euros. In that case both this statement and the original are false, so they cannot be negations of each other.

Negating a statement twice restores the original meaning. “It is not true that Sara does not work” means “Sara works”.
:::

:::teorema{#leggi-di-de-morgan titolo="De Morgan’s laws"}
Two statements are equivalent if they have the same truth value in every case. De Morgan’s laws tell us how to negate a conjunction or a disjunction.

- “Not ($p$ and $q$)” is equivalent to “not $p$ *or* not $q$”.
- “Not ($p$ or $q$)” is equivalent to “not $p$ *and* not $q$”.

The conjunction “$p$ and $q$” is false if at least one statement is false. This is precisely what “not $p$ or not $q$” means. The disjunction “$p$ or $q$” is false only when both statements are false, which is expressed by “not $p$ and not $q$”. In both rules, negate each part and switch the connective.

The negation of “Luca studies and works” is “Luca does not study or Luca does not work, or both”. The negation of “the train is late or canceled” is “the train is neither late nor canceled”.
:::

:::definizione{#quantificatori titolo="Quantifiers"}
**Quantifiers** specify how many members of a group have a given property.

- “All”, “every” and “each” apply a property to every member of the group. “Nobody” rules it out for everyone.
- “There exists”, “at least one” and “some” say that one or more members have the property.

In logic, “some” means “at least one” and allows for the possibility of “all”. If all $20$ employees in an office speak English, the statement “some employees in the office speak English” is true.

A single exception, called a **counterexample**, disproves a statement about all members of a group. For example, “all odd numbers are prime” is false because $9$ is odd and $9 = 3 \cdot 3$.
:::

:::teorema{#negazione-quantificatori titolo="Negating statements with quantifiers"}
To negate the statement, change “all” to “at least one” or “at least one” to “all”, and negate the property.

| Statement | Negation |
|---|---|
| All $A$ are $B$ | At least one $A$ is not $B$ |
| At least one $A$ is $B$ | No $A$ is $B$ |
| No $A$ is $B$ | At least one $A$ is $B$ |
| At least one $A$ is not $B$ | All $A$ are $B$ |

A single closed shop disproves “all the shops in the city center are open”. Its negation is therefore “at least one shop in the city center is closed”.
:::

:::attenzione
Consider “no student passed the exam” and “all students passed the exam”. In a class of $30$ students where $12$ passed, both statements are false, so neither is the negation of the other. The negation of “all students passed the exam” is “at least one student failed to pass the exam”, which is true in this class.
:::

## Implication and conditions

:::definizione{#implicazione titolo="Implication"}
An **implication** is the statement “if $p$ then $q$”, written $p \Rightarrow q$. The statement $p$ is the **hypothesis** and $q$ the **conclusion**. The implication is false only when the hypothesis is true and the conclusion is false.

| $p$ | $q$ | $p \Rightarrow q$ |
|:-:|:-:|:-:|
| T | T | T |
| T | F | F |
| F | T | T |
| F | F | T |

A store tells Anna, “If you spend more than $80$ euros, delivery is free.” The promise is broken only if Anna spends more than $80$ euros and pays for delivery. If she spends $60$ euros, the promise holds whether or not she pays for delivery.

The negation of “if $p$ then $q$” is therefore “$p$ and not $q$”. The negation of the store’s promise is “Anna spends more than $80$ euros and delivery is not free”.
:::

:::teorema{#contronominale titolo="Contrapositive, converse and inverse"}
From an implication "if $p$ then $q$" we get three other implications.

| Name | Statement | Equivalent to "if $p$ then $q$" |
|---|---|:-:|
| Contrapositive | if not $q$ then not $p$ | yes |
| Converse | if $q$ then $p$ | no |
| Inverse | if not $p$ then not $q$ | no |

The contrapositive is equivalent to the original implication because both are false in exactly the same case, when $p$ is true and $q$ is false.

The statement “if a number ends in $0$, then it is divisible by $5$” is true. Its contrapositive, “if a number is not divisible by $5$, then it does not end in $0$”, is also true. The converse, “if a number is divisible by $5$, then it ends in $0$”, is false because $15$ is divisible by $5$ and ends in $5$. The same number $15$ disproves the inverse, “if a number does not end in $0$, then it is not divisible by $5$”.
:::

:::definizione{#condizione-necessaria-sufficiente titolo="Necessary and sufficient conditions"}
When “if $p$ then $q$” is true, we say that $p$ is a **sufficient condition** for $q$ and $q$ is a **necessary condition** for $p$. *Sufficient* means that $p$ guarantees $q$. *Necessary* means that without $q$ we cannot have $p$, as the contrapositive states.

The following three sentences have the same meaning as "if $p$ then $q$."

- $p$ is sufficient for $q$.
- $q$ is necessary for $p$.
- $p$ only if $q$.

Being born in Naples guarantees that you were born in Italy. It is sufficient but unnecessary, since someone born in Bari was also born in Italy. Similarly, “a degree is required to enter the competition” means “if someone enters the competition, they have a degree”. Further requirements may apply, so having a degree alone may be insufficient.

The statement “$p$ if and only if $q$”, written $p \Leftrightarrow q$, combines “if $p$ then $q$” with “if $q$ then $p$”. Each condition is then **necessary and sufficient** for the other. For example, an integer is even if and only if it is divisible by $2$.
:::

:::teorema{#deduzioni titolo="Valid and invalid deductions"}
A **deduction** draws a conclusion from premises. If the first premise is “if $p$ then $q$”, there are four common possibilities for the second premise.

| Second premise | What follows |
|---|---|
| $p$ is true | $q$ is true |
| $q$ is false | $p$ is false |
| $q$ is true | no conclusion about $p$ |
| $p$ is false | no conclusion about $q$ |

The second row uses the contrapositive. In the last two rows the other statement could be either true or false, so neither conclusion is justified.

Suppose the premise is “if a company is listed on the stock exchange, it publishes its balance sheet”. Alpha is listed, so it publishes its balance sheet. Beta does not publish its balance sheet, so it is not listed. Gamma publishes its balance sheet, but the premises do not establish whether it is listed. Delta is not listed, and the premises do not establish whether it publishes its balance sheet.

Implications can be chained together. From “if it rains, the game is postponed” and “if the game is postponed, tickets are refunded”, we can conclude “if it rains, tickets are refunded”.
:::

## Syllogisms and sets

:::definizione{#insiemi-e-quantificatori titolo="Quantifiers and Venn diagrams"}
A **set** is a collection of objects, called **elements**, specified by a property. Examples are the students in a course or the people who speak English. In a **Venn diagram** each set is represented by a closed region of the plane and its elements by points inside that region. Statements involving quantifiers correspond to three diagrams.

- “All $A$ are $B$” means that the region representing $A$ lies entirely within the region representing $B$.
- “No $A$ is $B$” means that the two regions have no points in common.
- “Some $A$ are $B$” means that the overlap contains at least one element.
:::

::venn{tipo="incluso" nomi="B,A" zone="ab" titolo="All $A$ are $B$. Set $A$ is a subset of set $B$"}

::venn{tipo="disgiunti" nomi="A,B" titolo="No $A$ is $B$. The two sets have no elements in common"}

::venn{zone="ab" nomi="A,B" elementi="ab:x" titolo="Some $A$ are $B$. The intersection contains at least one element $x$"}

:::teorema{#sillogismi titolo="Syllogisms"}
A **syllogism** is a deduction with two premises and a conclusion involving three sets. One of them, the **middle term**, appears in both premises and is absent from the conclusion. With $B$ as the middle term, the following patterns are valid.

| First premise | Second premise | Conclusion |
|---|---|---|
| All $A$ are $B$ | All $B$ are $C$ | All $A$ are $C$ |
| All $A$ are $B$ | No $B$ is $C$ | No $A$ is $C$ |
| Some $A$ are $B$ | All $B$ are $C$ | Some $A$ are $C$ |
| Some $A$ are $B$ | No $B$ is $C$ | Some $A$ are not $C$ |

Check each pattern with a diagram. In the first row, $A$ is contained in $B$, which is contained in $C$. Therefore $A$ is contained in $C$. For instance, suppose all accountants are university graduates and all university graduates have taken the school-leaving exam. Then all accountants have taken the school-leaving exam.
:::

:::attenzione
The premises “all $A$ are $B$” and “some $B$ are $C$” do not imply “some $A$ are $C$”. All cats are mammals and some mammals are dogs, yet no cat is a dog. The part of $B$ that overlaps with $C$ could lie entirely outside $A$.
:::

:::teorema{#conteggi-con-insiemi titolo="Counting with two sets"}
The **union** $A \cup B$ consists of all elements in $A$ or $B$ or both. The **intersection** $A \cap B$ consists of the elements in both $A$ and $B$. If $n(A)$ denotes the number of elements in $A$, then
$$
n(A \cup B) = n(A) + n(B) - n(A \cap B).
$$
The sum $n(A) + n(B)$ counts each element in the intersection twice, so we subtract the size of the intersection once.

In a group of $40$ students, $25$ speak English, $18$ speak French and $8$ speak both languages. The number who speak at least one of the two languages is $25 + 18 - 8 = 35$, so $40 - 35 = 5$ speak neither. Of the students, $25 - 8 = 17$ speak English only and $18 - 8 = 10$ speak French only.
:::

::venn{zone="ab" nomi="I,F" universo=1 elementi="a:17;ab:8;b:10;u:5" titolo="Set $U$ consists of $40$ students. Set $I$ contains those who speak English and set $F$ those who speak French. Of these students, $17$ speak only English, $8$ speak both languages, $10$ speak only French and $5$ speak neither"}

## Orderings, arrangements and statements

:::definizione{#relazioni-ordine titolo="Orderings"}
Relations such as “is taller than”, “costs more than” and “arrives before” are **transitive**. If $a$ comes before $b$ and $b$ comes before $c$, then $a$ comes before $c$. This lets us combine several clues into a single chain.

Suppose Anna earns more than Bruno, Carla earns less than Bruno and Dario earns more than Anna. Use initials for the names and write $A > B$ for “Anna earns more than Bruno”. The three clues give $A > B$, $B > C$ and $D > A$. Combining them gives
$$
D > A > B > C.
$$
Dario earns the most and Carla the least.

The clues may leave some positions undetermined. If we add “Elena earns more than Carla”, Elena could appear anywhere before Carla in the chain. We cannot tell whether Elena earns more or less than Anna.
:::

:::definizione{#disposizioni-con-vincoli titolo="Arrangements with constraints"}
In an **arrangement** problem, people or objects occupy numbered positions such as seats in a row, days of the week or floors of a building. The problem gives **constraints** that the arrangement must satisfy. Start with the one that leaves the fewest possibilities and examine each case in turn. Discard any case that violates a constraint.

Aldo, Bea, Ciro and Dina sit in seats $1$, $2$, $3$ and $4$, numbered from left to right. Bea sits immediately to Aldo’s right. Ciro sits at neither end. Dina sits somewhere to Aldo’s left.

Aldo and Bea can occupy seats $1$ and $2$, $2$ and $3$, or $3$ and $4$. Dina must sit to Aldo’s left, ruling out seat $1$ for Aldo. If the pair takes seats $2$ and $3$, only seats $1$ and $4$ remain for Ciro, both at the ends. Therefore Aldo and Bea take seats $3$ and $4$, Ciro takes seat $2$ and Dina takes seat $1$.

| Seat | $1$ | $2$ | $3$ | $4$ |
|---|:-:|:-:|:-:|:-:|
| Person | Dina | Ciro | Aldo | Bea |
:::

:::definizione{#vero-e-falso titolo="True and false statements"}
In these problems each person makes a statement, and the question tells us how many statements are true. Test each possible scenario and count the true statements. Discard a scenario if the count is wrong or if it leads to a **contradiction**, meaning that two claims cannot both be true.

Exactly one of Ivo, Lea and Max broke a vase, and exactly one of their statements is true. Ivo says, “Lea did it.” Lea says, “I didn’t do it.” Max says, “I didn’t do it.”

| Assumed culprit | Ivo | Lea | Max | True statements |
|---|:-:|:-:|:-:|:-:|
| Ivo | F | T | T | $2$ |
| Lea | T | F | T | $2$ |
| Max | F | T | F | $1$ |

Only the last row gives exactly one true statement, so Max broke the vase.

We can also solve this without the table. Ivo’s and Lea’s statements are negations of each other, so exactly one of them is true. That accounts for the only true statement. Max’s statement must therefore be false, so he broke the vase.
:::

## Number and letter sequences

:::definizione{#successioni-numeriche titolo="Number sequences"}
A number sequence is an ordered list of numbers, called terms, that follow a rule. The question asks for the next term or a missing term. Look for a pattern in the differences between consecutive terms. If there is no clear pattern, try their ratios.

| Rule | Sequence | Next term |
|---|---|:-:|
| Always add $7$ | $4,\ 11,\ 18,\ 25$ | $32$ |
| Multiply by $2$ each time | $3,\ 6,\ 12,\ 24$ | $48$ |
| Differences increase by $1$ | $2,\ 3,\ 5,\ 8,\ 12$ | $17$ |
| Add the two preceding terms | $1,\ 3,\ 4,\ 7,\ 11$ | $18$ |
| Operations $\cdot\, 3$ and $-2$ alternate | $2,\ 6,\ 4,\ 12,\ 10,\ 30$ | $28$ |
| Two sequences alternate | $5,\ 20,\ 7,\ 18,\ 9,\ 16$ | $11$ |

In the last row, the terms in odd positions, $5$, $7$ and $9$, increase by $2$. The terms in even positions, $20$, $18$ and $16$, decrease by $2$. The next position is odd, so the next term is $9 + 2 = 11$.
:::

:::definizione{#successioni-di-lettere titolo="Letter sequences"}
Turn a letter sequence into a number sequence by replacing each letter with its position in the alphabet specified in the question. The traditional Italian alphabet has $21$ letters.

| Letters | Positions |
|---|:-:|
| A, B, C, D, E, F, G | $1$ to $7$ |
| H, I, L, M, N, O, P | $8$ to $14$ |
| Q, R, S, T, U, V, Z | $15$ to $21$ |

The letters B, E, H and M correspond to $2$, $5$, $8$ and $11$, respectively. Each step adds $3$. The next number is $14$, so the next letter is P.
:::

## Numerical reasoning

:::teorema{#problemi-di-eta titolo="Age problems"}
In an age problem, choose a variable for one person’s current age and express the other ages in terms of it. After $k$ years, everyone is $k$ years older. The difference between any two ages stays the same.

A father is now three times as old as his son. In $12$ years, he will be twice as old as his son. If the son is now $x$ years old, the father is $3x$ years old. In $12$ years, their ages will be $x + 12$ and $3x + 12$, so
$$
\begin{aligned}
3x + 12 &= 2(x + 12)\\[6pt]
3x + 12 &= 2x + 24\\[6pt]
x &= 12.
\end{aligned}
$$
The son is $12$ years old and his father is $36$. In $12$ years they will be $24$ and $48$ years old, and $48$ is twice $24$.
:::

:::teorema{#tempi-e-lavori titolo="Time and work problems"}
Someone who completes a job in $t$ hours at a constant rate completes $\dfrac{1}{t}$ of the job each hour. When two people work together at their usual rates, add the fractions they complete per hour.

One employee can file a batch of documents in $6$ hours and a colleague can do the same job in $3$ hours. Together, in one hour they complete
$$
\frac{1}{6} + \frac{1}{3} = \frac{1}{6} + \frac{2}{6} = \frac{1}{2}
$$
of the job. They finish in $2$ hours, less time than either would need alone.
:::

:::teorema{#resti-e-cicli titolo="Remainders and repeating patterns"}
Dividing a natural number $a$ by a nonzero natural number $b$ gives a quotient $q$ and a **remainder** $r$ less than $b$, with $a = b \cdot q + r$. Dividing $100$ by $7$ gives quotient $14$ and remainder $2$ because $100 = 7 \cdot 14 + 2$.

Use the remainder to locate a term in a repeating pattern. The days of the week repeat every $7$ days. After any multiple of $7$ days, the weekday is unchanged. If today is Tuesday, then $100$ days from today is $14$ weeks and $2$ days later, so it will be Thursday.
:::

:::teorema{#conteggi titolo="Counting"}
Two common counting problems involve gaps and pairs.

- **Objects and gaps.** A row of $n$ objects contains $n - 1$ gaps. Along a road of length $120\,\mathrm{m}$, trees are planted every $10\,\mathrm{m}$, including at both ends. There are $\dfrac{120}{10} = 12$ gaps and therefore $13$ trees.
- **Pairs.** A group of $n$ people contains $\dfrac{n(n-1)}{2}$ distinct pairs. Each of the $n$ people can pair up with any of the other $n - 1$ people. Divide by two because this counts each pair twice. If $6$ people each shake hands with everyone else once, there are $\dfrac{6 \cdot 5}{2} = 15$ handshakes.
:::

:::definizione{#media titolo="Arithmetic mean"}
The arithmetic mean is the sum of the values divided by the number of values. To recover the sum, multiply the mean by the number of values.

A student has a mean grade of $25$ across $4$ exams, so the grades add up to $4 \cdot 25 = 100$. If the student scores $30$ on the fifth exam, the new mean is
$$
\frac{100 + 30}{5} = 26.
$$
:::

## Reading tables and data

:::definizione{#tabelle titolo="Reading a table"}
Each value in a table appears at the intersection of a row and a column. The headings tell us what the values represent and which units they use. The table below shows revenue for three stores over two consecutive years, in thousands of euros.

| Store | First year | Second year |
|---|:-:|:-:|
| City center | $200$ | $230$ |
| Port | $120$ | $150$ |
| Station | $80$ | $70$ |
| Total | $400$ | $450$ |

We can use the table to answer three types of questions.

- **Absolute change.** Revenue at the city center store rose by $230 - 200 = 30$ thousand euros. At the port store it also rose by $30$ thousand euros.
- **Percentage change.** Divide the change by the initial value. The increase was $\dfrac{30}{200} = 15\%$ at the city center store and $\dfrac{30}{120} = 25\%$ at the port store. The same increase in euros gives different percentages because the initial revenues differed.
- **Share of the total.** In the second year, the port store accounted for $\dfrac{150}{450} = \dfrac{1}{3}$ of total revenue, or about $33{,}3\%$.

For more on calculating percentages, see the chapter on numbers and percentages.
:::

## Shortcuts for multiple-choice questions

:::osservazione
The logic section of the TOLC-E has $13$ questions and a time limit of $30$ minutes, giving you just over two minutes per question on average. Each question has five options and one correct answer. You earn $1$ point for a correct answer and $0$ points for a blank answer. An incorrect answer costs $0{,}25$ points.
:::

:::esempio{titolo="Negating a statement in two steps"}
Negate a statement with a quantifier and a connective in two steps. Switch the quantifier and use De Morgan’s laws to negate what follows. From “all members paid the fee and signed the form” we get “at least one member did not pay the fee or did not sign the form”.
:::

:::esempio{titolo="Writing premises with arrows"}
Write each implication as an arrow between letters to see chains and contrapositives. Let $P$ mean “the price rises”, $V$ mean “sales fall” and $R$ mean “production falls”. The premises “if the price rises, sales fall” and “if sales fall, production falls” give $P \Rightarrow V \Rightarrow R$. If production did not fall, work backwards using the contrapositives. Sales did not fall, so the price did not rise.
:::

:::esempio{titolo="Using a counterexample to rule out an answer"}
A valid conclusion must hold in every situation consistent with the premises. To eliminate an answer, find one case where the premises are true and the answer is false. Given “all managers speak English”, an English-speaking employee who is not a manager disproves “everyone who speaks English is a manager”.
:::

:::esempio{titolo="Checking answers by substitution"}
For questions about ages, remainders or arrangements, check each option against the conditions in the question. For example, which number, when divided by $7$, leaves a remainder of $3$? One can check $45$ by writing $45 = 7 \cdot 6 + 3$.
:::

:::esempio{titolo="Contradictory statements"}
When two statements are negations of each other, exactly one is true and the other is false. If the question says that exactly one statement in the entire group is false, it must be one of these two. All the remaining statements must be true.
:::
