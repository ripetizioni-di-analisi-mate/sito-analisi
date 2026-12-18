# Traducir el material de estudio al español

Repository: /home/claude/sito-analisi (an Astro site of math and physics study material). Do NOT run git, do NOT build, do NOT touch any file outside the output folders of your assignment.

The Spanish version is translated **from the English version** (`src/content-en/…`), which is complete and reviewed. Open the Italian file (`src/content/…`, same path) only when an English sentence is ambiguous, to check the meaning.

## Files
For subject M and topic T in your assignment:
- `src/content-en/teoria/M/T.md` -> `src/content-es/teoria/M/T.md`
- every `src/content-en/svolti/M/T/*.md` -> `src/content-es/svolti/M/T/<same name>.md`
- every `src/content-en/dafare/M/T/*.md` -> `src/content-es/dafare/M/T/<same name>.md`
- (timed questions) every `src/content-en/domande/M/T/<n>.md` -> `src/content-es/domande/M/T/<n>.md`

Translate only what your assignment lists. **If the Spanish file already exists, leave it untouched** (it is already translated) and do not count it as yours. Read each source file in full, write the Spanish file with the Write tool (create folders with mkdir -p). One output file per input file, same file name.

## What stays byte-identical
- Frontmatter KEYS (titolo, sommario, gratis, teoria, parole, corretta) stay in Italian. The values of `gratis`, `teoria:` (anchor ids) and `corretta:` are copied unchanged.
- Directive syntax and names: `:::definizione`, `:::teorema`, `:::proposizione`, `:::dimostrazione`, `:::esempio`, `:::osservazione`, `:::attenzione`, `:::richiamo`, `:::soluzione`, closing `:::`, leaf directives `::grafico{...}`, `::venn{...}`, `::struttura{...}` and any other `::name{...}`. Directive names stay in Italian. Every `#id` stays exactly as it is (other files link to it).
- HTML wrappers such as `<div class="spiegazione">` and `</div>`, with the same blank lines around them.
- Markdown structure: heading levels, lists, tables, blank lines, order of paragraphs. Do not add, drop, merge or reorder content.
- In leaf directives every attribute stays unchanged except the text of `titolo="..."`, `legenda="..."` and the word part of labels in `etichette=`, `punti=`, `vettori=`, `frecce=`, `quote=` (translate the word, keep coordinates and math symbols). `nomi=` (axis names) stays unchanged.

## LaTeX
- Copy every formula from the English file, with two changes:
  1. **Decimals use the comma, written `{,}`**: `9.81` -> `9{,}81`, `0.5` -> `0{,}5` (this is how the Spanish site writes them; the Italian file shows the same numbers with `{,}`). Do not touch coordinates in directive attributes.
  2. Words inside `\text{...}`, `\mbox{...}`, `\textrm{...}` are translated (`\text{for}` -> `\text{para}`, `\text{if}` -> `\text{si}`, `\text{T}` -> `\text{V}` for truth values, `\text{rpm}` stays).
- Function names as in the English file: `\sin`, `\cos`, `\tan`, `\arctan`, `\ln`, `\log`. Units stay SI symbols.
- In plain text attributes (`titolo="..."` of a graph) write decimals with a comma: `0,5`.

## Fixed Spanish forms used on the site
- Worked examples: `## Exercise N` -> `## Ejercicio N`.
- Timed questions: `## Explanation` -> `## Explicación`; keep exactly four list items in the same order (the correct answer is identified by its position).
- Exercise statements use the infinitive: "Compute…" -> "Calcular…", "Determine…" -> "Determinar…", "Solve…" -> "Resolver…", "Simplify…" -> "Simplificar…".
- Impersonal expository voice with "se": "We orient the axis…" -> "Se orienta el eje…", "we obtain" -> "se obtiene".
- Answers that are words: "The limit does not exist" -> "El límite no existe", "The equation has no solutions" -> "La ecuación no tiene soluciones", "Impossible" -> "Imposible".
- Terminology: domain -> dominio, inequality -> inecuación, solution set -> conjunto de soluciones, factorization -> factorización, absolute value -> valor absoluto, polynomial -> polinomio, root (of a number) -> raíz, rationalization -> racionalización, power -> potencia, exponential equation -> ecuación exponencial, logarithm -> logaritmo, trigonometric/goniometric equation -> ecuación trigonométrica, analytic geometry -> geometría analítica, slope -> pendiente, straight line -> recta, parabola -> parábola, circle -> circunferencia, proposition -> proposición, negation -> negación, quantifier -> cuantificador, set -> conjunto; physics: speed (scalar) -> rapidez, velocity -> velocidad, displacement -> desplazamiento, acceleration -> aceleración, free fall -> caída libre, force -> fuerza, weight -> peso, normal force -> fuerza normal, friction -> rozamiento, work -> trabajo, joule -> julio, power -> potencia, pressure -> presión, density -> densidad, buoyancy -> empuje, heat -> calor, specific heat -> calor específico, current -> corriente, resistance -> resistencia, circuit -> circuito.
- For more terms, read the Spanish files already on the site: `src/content-es/teoria/matematica-superiori-1` … `-3`, `src/content-es/teoria/fisica-superiori-1`, `-2`, `src/content-es/teoria/fisica-zero/lavoro-ed-energia.md`, and the Spanish timed questions already present in `src/content-es/domande/precorso/`.

## Bold and italic
Keep the emphasis of the source on the corresponding Spanish words. Do not add or remove emphasis.

## Style
Natural, precise Spanish (Spain, neutral register) as in a good university textbook. Every deduction keeps its explicit connective (por tanto, por lo que, puesto que, ya que, entonces, en consecuencia); a colon never replaces a connective. One sentence, one logical step. Factual, expository tone: no filler, no added advice, no exclamation marks. Keep explanations exactly as complete as the source: this is a faithful translation, not a rewrite.

## Finish
List the output folders and check that, for each folder, the number of Spanish files equals the number of English files. Then check that no Spanish file you wrote contains a decimal point between digits inside `$...$` (`grep -nE '\$[^$]*[0-9]\.[0-9]' <your files>`) and fix any you find. Report back only: topics done, file counts (English vs Spanish, and how many were already present), the Spanish chapter title (the `titolo` of the theory file, if you translated it), and any passage where you were unsure (quote the English). Keep the report short.
