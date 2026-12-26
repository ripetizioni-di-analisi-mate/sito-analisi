# Eserciziario di prova: Analisi 1 · Limiti e continuità.
# Ogni esercizio ha il testo in LaTeX e il risultato dichiarato; verifica.py ricalcola tutto da zero.
# L(livello, corpo LaTeX del limite, punto, risultato, expr=…)   expr serve solo se il LaTeX non si legge da solo.
# Livelli: 1 base, 2 intermedio, 3 livello esame.

PARAGRAFI = []

def par(slug, titolo, teoria, scheda=None):
    p = dict(slug=slug, titolo=titolo, teoria=teoria, scheda=scheda, gruppi=[])
    PARAGRAFI.append(p)
    return p

def gruppo(p, consegna):
    g = dict(consegna=consegna, esercizi=[])
    p['gruppi'].append(g)
    return g

def L(g, liv, tex, punto, ris, expr=None, confronto=None):
    g['esercizi'].append(dict(tipo='limite', liv=liv, tex=tex, punto=punto, ris=ris, expr=expr, confronto=confronto))

def E(g, liv, testo, ris_tex, prova, chiave=None):
    """Esercizio generico: testo e risultato in Markdown/LaTeX, prova = funzione che ricalcola e restituisce True."""
    g['esercizi'].append(dict(tipo='generico', liv=liv, testo=testo, ris_tex=ris_tex, prova=prova, chiave=chiave))

CALC = 'Calcolare i seguenti limiti.'

# ───────────────────────── 1. Calcolo diretto e limiti laterali
p = par('calcolo-diretto', 'Calcolo diretto e limiti laterali', ['algebra-dei-limiti', 'limite-destro-sinistro', 'limite-infinito'])
g = gruppo(p, CALC)
L(g, 1, r'\left( x^{2} - 3x + 5 \right)', '2', '3')
L(g, 1, r'\frac{x^{3} + 2x}{x + 3}', '-1', '-3/2')
L(g, 1, r'\sqrt{2x + 1}', '4', '3')
L(g, 1, r'\frac{e^{x} + \cos x}{x + 2}', '0', '1')
L(g, 1, r'\frac{\ln x}{x + 1}', '1', '0')
L(g, 2, r'\frac{1}{x - 3}', '3+', 'oo')
L(g, 2, r'\frac{x + 1}{x - 3}', '3-', '-oo')
L(g, 2, r'\frac{x - 5}{(x - 2)^{2}}', '2', '-oo')
L(g, 2, r'\frac{2x - 5}{1 - x}', '1+', 'oo')
L(g, 2, r'\frac{\ln x}{x}', '0+', '-oo')
L(g, 2, r'e^{\frac{1}{x}}', '0-', '0')
L(g, 3, r'\frac{x^{2} - 1}{x^{2} - 4}', '-2+', '-oo')
L(g, 3, r'\frac{1}{1 + e^{\frac{1}{x}}}', '0-', '1')
L(g, 3, r'\arctan \frac{1}{x - 1}', '1-', '-pi/2', expr='atan(1/(x-1))')
L(g, 3, r'\left( \frac{1}{x} - \frac{1}{x^{2}} \right)', '0+', '-oo')
L(g, 3, r'\frac{|x|}{x}', '0', 'NE', expr='Abs(x)/x')

# ───────────────────────── 2. Rapporti di polinomi in un punto
p = par('rapporti-di-polinomi', 'Rapporti di polinomi in un punto', ['forme-indeterminate', 'algebra-dei-limiti'], scheda=1)
g = gruppo(p, CALC)
L(g, 1, r'\frac{x^{2} - 9}{x - 3}', '3', '6')
L(g, 1, r'\frac{x^{2} - 5x + 6}{x - 2}', '2', '-1')
L(g, 1, r'\frac{x^{2} + 3x}{2x}', '0', '3/2')
L(g, 1, r'\frac{x^{2} - 1}{x^{2} + x - 2}', '1', '2/3')
L(g, 1, r'\frac{2x^{2} - 8}{x + 2}', '-2', '-8')
L(g, 2, r'\frac{x^{3} - 8}{x^{2} - 4}', '2', '3')
L(g, 2, r'\frac{x^{2} - 4x + 4}{x^{2} - 4}', '2', '0')
L(g, 2, r'\frac{3x^{2} - 5x - 2}{x^{2} - 4}', '2', '7/4')
L(g, 2, r'\frac{x^{4} - 16}{x - 2}', '2', '32')
L(g, 2, r'\frac{x^{2} - x - 6}{x^{2} - 6x + 9}', '3+', 'oo')
L(g, 2, r'\frac{x^{3} + x^{2} - 2x}{x^{2} - x}', '1', '3')
L(g, 3, r'\frac{x^{3} - 3x + 2}{x^{2} - 2x + 1}', '1', '3')
L(g, 3, r'\frac{x^{3} - 2x^{2} - x + 2}{x^{3} - 7x + 6}', '1', '1/2')
L(g, 3, r'\frac{\dfrac{1}{x} - \dfrac{1}{2}}{x - 2}', '2', '-1/4', expr='(1/x - Rational(1,2))/(x-2)')
L(g, 3, r'\left( \frac{1}{x - 1} - \frac{2}{x^{2} - 1} \right)', '1', '1/2')
L(g, 3, r'\frac{x^{5} - 1}{x^{3} - 1}', '1', '5/3')

# ───────────────────────── 3. Limiti all'infinito di polinomi e funzioni razionali
p = par('limiti-all-infinito', "Limiti all'infinito di polinomi e funzioni razionali", ['limite-infinito', 'forme-indeterminate'], scheda=3)
g = gruppo(p, CALC)
L(g, 1, r'\left( 3x^{2} - 5x + 1 \right)', '+oo', 'oo')
L(g, 1, r'\left( x^{3} - 4x^{2} \right)', '-oo', '-oo')
L(g, 1, r'\frac{2x^{2} + 1}{x^{2} - 3x}', '+oo', '2')
L(g, 1, r'\frac{5x + 7}{x^{2} + 1}', '+oo', '0')
L(g, 1, r'\frac{4x^{3} - x}{2x^{3} + 5}', '-oo', '2')
L(g, 1, r'\frac{x^{3} + 1}{x^{2} + 4}', '+oo', 'oo')
L(g, 2, r'\frac{x^{4} - 2x}{3 - x^{3}}', '-oo', 'oo')
L(g, 2, r'\frac{1 - 2x^{5}}{x^{2} + x}', '-oo', 'oo')
L(g, 2, r'\frac{(3x - 1)(2x + 5)}{x^{2} + 1}', '+oo', '6')
L(g, 2, r'\frac{(2x + 1)^{3}}{x^{3} + x}', '+oo', '8')
L(g, 2, r'\frac{\sqrt{4x^{2} + 1}}{x + 3}', '+oo', '2')
L(g, 2, r'\frac{\sqrt{x^{2} + 1}}{2x - 1}', '-oo', '-1/2')
L(g, 2, r'\left( \frac{x^{2}}{x + 1} - x \right)', '+oo', '-1')
L(g, 3, r'\frac{x + \sqrt{x}}{2x - \sqrt{x}}', '+oo', '1/2')
L(g, 3, r'\frac{\sqrt[3]{8x^{3} + x^{2}}}{x + 1}', '+oo', '2', expr='cbrt(8*x**3+x**2)/(x+1)')
L(g, 3, r'\left( \frac{x^{2} + 1}{2x + 1} - \frac{x^{2}}{2x - 1} \right)', '+oo', '-1/2')
L(g, 3, r'\frac{|1 - 2x|}{x + 3}', '-oo', '-2', expr='Abs(1-2*x)/(x+3)')

# ───────────────────────── 4. Forme 0/0 con radici
p = par('razionalizzazione', 'Limiti con razionalizzazione', ['forme-indeterminate', 'algebra-dei-limiti'], scheda=2)
g = gruppo(p, CALC)
L(g, 1, r'\frac{\sqrt{x} - 5}{x - 25}', '25', '1/10')
L(g, 1, r'\frac{\sqrt{x + 9} - 3}{x}', '0', '1/6')
L(g, 1, r'\frac{x - 9}{\sqrt{x} - 3}', '9', '6')
L(g, 1, r'\frac{\sqrt{2x + 1} - 3}{x - 4}', '4', '1/3')
L(g, 2, r'\frac{\sqrt{x + 3} - 2}{x^{2} - 1}', '1', '1/8')
L(g, 2, r'\frac{\sqrt{1 + x} - \sqrt{1 - x}}{x}', '0', '1')
L(g, 2, r'\frac{x - 1}{\sqrt{x^{2} + 3} - 2}', '1', '2')
L(g, 2, r'\frac{\sqrt{x^{2} + 5} - 3}{x - 2}', '2', '2/3')
L(g, 2, r'\frac{3 - \sqrt{x + 7}}{x^{2} - 4}', '2', '-1/24')
L(g, 2, r'\frac{\sqrt{x} - \sqrt{3}}{x - 3}', '3', 'sqrt(3)/6')
L(g, 3, r'\frac{\sqrt{x + 1} - 2}{\sqrt{x + 6} - 3}', '3', '3/2')
L(g, 3, r'\frac{\sqrt[3]{x} - 1}{x - 1}', '1', '1/3', expr='(cbrt(x)-1)/(x-1)')
L(g, 3, r'\frac{\sqrt{1 + x + x^{2}} - 1}{x}', '0', '1/2')
L(g, 3, r'\frac{x - \sqrt{3x - 2}}{x^{2} - 4}', '2', '1/16')
L(g, 3, r'\frac{\sqrt{2 + x} - \sqrt{2 - x}}{\sqrt{1 + x} - \sqrt{1 - x}}', '0', 'sqrt(2)/2')

# ───────────────────────── 5. Forme infinito meno infinito con radici
p = par('infinito-meno-infinito', 'Forme infinito meno infinito con radici', ['forme-indeterminate'], scheda=7)
g = gruppo(p, CALC)
L(g, 1, r'\left( \sqrt{x + 1} - \sqrt{x} \right)', '+oo', '0')
L(g, 1, r'\left( \sqrt{x^{2} + 1} - x \right)', '+oo', '0')
L(g, 1, r'\left( \sqrt{x^{2} + 4x} - x \right)', '+oo', '2')
L(g, 1, r'\left( \sqrt{x^{2} + x} - \sqrt{x^{2} - x} \right)', '+oo', '1')
L(g, 2, r'\left( \sqrt{4x^{2} + 3x} - 2x \right)', '+oo', '3/4')
L(g, 2, r'\left( x - \sqrt{x^{2} - 6x} \right)', '+oo', '3')
L(g, 2, r'\left( \sqrt{x^{2} + 6x} + x \right)', '-oo', '-3')
L(g, 2, r'\left( \sqrt{x^{2} + 5x + 1} - \sqrt{x^{2} + x} \right)', '+oo', '2')
L(g, 2, r'\left( \sqrt{x^{2} + 3x} - x - 1 \right)', '+oo', '1/2')
L(g, 2, r'x \left( \sqrt{x^{2} + 1} - x \right)', '+oo', '1/2', expr='x*(sqrt(x**2+1)-x)')
L(g, 2, r'\left( \sqrt{x^{2} - 3x} - \sqrt{x^{2} + x} \right)', '-oo', '2')
L(g, 3, r'\left( \sqrt{x + \sqrt{x}} - \sqrt{x} \right)', '+oo', '1/2')
L(g, 3, r'\left( \sqrt[3]{x^{3} + x^{2}} - x \right)', '+oo', '1/3', expr='cbrt(x**3+x**2)-x')
L(g, 3, r'\sqrt{x} \left( \sqrt{x + 2} - \sqrt{x} \right)', '+oo', '1', expr='sqrt(x)*(sqrt(x+2)-sqrt(x))')
L(g, 3, r'\left( \sqrt{4x^{2} + x} - \sqrt{x^{2} + 1} - x \right)', '+oo', '1/4')
L(g, 3, r'\left( 2x + \sqrt{4x^{2} - x} \right)', '-oo', '1/4')

# ───────────────────────── 6. Limiti notevoli trigonometrici
p = par('notevoli-trigonometrici', 'Limiti notevoli trigonometrici', ['limite-notevole-seno', 'limite-funzione-composta'], scheda=4)
g = gruppo(p, CALC)
L(g, 1, r'\frac{\sin 3x}{x}', '0', '3')
L(g, 1, r'\frac{\sin 4x}{\sin 2x}', '0', '2')
L(g, 1, r'\frac{\tan x}{5x}', '0', '1/5')
L(g, 1, r'\frac{1 - \cos x}{x^{2}}', '0', '1/2')
L(g, 1, r'\frac{\sin\left( x^{2} \right)}{x}', '0', '0')
L(g, 2, r'\frac{1 - \cos 3x}{x^{2}}', '0', '9/2')
L(g, 2, r'\frac{\sin 2x \, \tan 3x}{x^{2}}', '0', '6', expr='sin(2*x)*tan(3*x)/x**2')
L(g, 2, r'\frac{1 - \cos 4x}{x \sin 2x}', '0', '4', expr='(1-cos(4*x))/(x*sin(2*x))')
L(g, 2, r'\frac{\sin 5x - \sin 2x}{x}', '0', '3', expr='(sin(5*x)-sin(2*x))/x')
L(g, 2, r'\frac{x + \sin 3x}{2x - \sin x}', '0', '4')
L(g, 2, r'\frac{\sin^{2} 3x}{x^{2}}', '0', '9', expr='sin(3*x)**2/x**2')
L(g, 2, r'x \sin \frac{1}{x}', '+oo', '1', expr='x*sin(1/x)')
L(g, 3, r'\frac{1 - \cos x}{\sin^{2} 2x}', '0', '1/8', expr='(1-cos(x))/sin(2*x)**2')
L(g, 3, r'\frac{\cos x}{x - \dfrac{\pi}{2}}', 'pi/2', '-1', expr='cos(x)/(x-pi/2)')
L(g, 3, r'\frac{\sin 3x}{x - \pi}', 'pi', '-3', expr='sin(3*x)/(x-pi)')
L(g, 3, r'\frac{\cos x - \cos 3x}{x^{2}}', '0', '4', expr='(cos(x)-cos(3*x))/x**2')
L(g, 3, r'\frac{\sqrt{1 + \sin x} - 1}{x}', '0', '1/2')
L(g, 3, r'\frac{\sin \pi x}{x - 1}', '1', '-pi', expr='sin(pi*x)/(x-1)')
L(g, 3, r'\frac{1 - \cos \sqrt{x}}{x}', '0+', '1/2', expr='(1-cos(sqrt(x)))/x')

# ───────────────────────── 7. Limiti notevoli esponenziali e logaritmici
p = par('notevoli-esponenziali', 'Limiti notevoli esponenziali e logaritmici', ['limiti-notevoli-esponenziale', 'limite-funzione-composta'])
g = gruppo(p, CALC)
L(g, 1, r'\frac{e^{3x} - 1}{x}', '0', '3')
L(g, 1, r'\frac{\ln(1 + 2x)}{x}', '0', '2')
L(g, 1, r'\frac{e^{-x} - 1}{x}', '0', '-1')
L(g, 1, r'\frac{2^{x} - 1}{x}', '0', 'log(2)')
L(g, 1, r'\frac{(1 + x)^{5} - 1}{x}', '0', '5')
L(g, 2, r'\frac{e^{5x} - e^{2x}}{x}', '0', '3')
L(g, 2, r'\frac{\ln(1 + 3x)}{e^{2x} - 1}', '0', '3/2')
L(g, 2, r'\frac{e^{x^{2}} - 1}{x \sin 3x}', '0', '1/3', expr='(exp(x**2)-1)/(x*sin(3*x))')
L(g, 2, r'\frac{\ln(1 + \sin x)}{x}', '0', '1')
L(g, 2, r'\frac{3^{x} - 2^{x}}{x}', '0', 'log(3)-log(2)')
L(g, 2, r'x \ln\left( 1 + \frac{2}{x} \right)', '+oo', '2')
L(g, 2, r'\frac{\ln x}{x - 1}', '1', '1')
L(g, 2, r'\frac{\sqrt[3]{1 + 6x} - 1}{x}', '0', '2', expr='(cbrt(1+6*x)-1)/x')
L(g, 3, r'\frac{e^{x} - e}{x - 1}', '1', 'E')
L(g, 3, r'\frac{e^{\sin 2x} - 1}{\ln(1 + 3x)}', '0', '2/3')
L(g, 3, r'\frac{\ln x - \ln 2}{x - 2}', '2', '1/2', expr='(log(x)-log(2))/(x-2)')
L(g, 3, r'\frac{\ln(\cos x)}{x^{2}}', '0', '-1/2')
L(g, 3, r'x \left( e^{\frac{1}{x}} - 1 \right)', '+oo', '1', expr='x*(exp(1/x)-1)')
L(g, 3, r'\frac{e^{x} - e^{-x}}{\sin x}', '0', '2')
L(g, 3, r'\frac{\ln(1 + x) - \ln(1 - x)}{x}', '0', '2', expr='(log(1+x)-log(1-x))/x')

# ───────────────────────── 8. Forme 1^∞ e limiti di potenze
p = par('potenze', 'Forme 1 elevato a infinito e limiti di potenze', ['limiti-notevoli-esponenziale', 'forme-indeterminate'], scheda=6)
g = gruppo(p, CALC)
L(g, 1, r'\left( 1 + \frac{1}{x} \right)^{2x}', '+oo', 'E**2')
L(g, 1, r'\left( 1 + \frac{3}{x} \right)^{x}', '+oo', 'E**3')
L(g, 1, r'\left( 1 + 2x \right)^{\frac{1}{x}}', '0', 'E**2')
L(g, 1, r'\left( 1 - \frac{1}{x} \right)^{x}', '+oo', '1/E')
L(g, 2, r'\left( \frac{x + 4}{x + 1} \right)^{x}', '+oo', 'E**3')
L(g, 2, r'\left( \frac{2x + 1}{2x} \right)^{x}', '+oo', 'sqrt(E)')
L(g, 2, r'\left( 1 - 3x \right)^{\frac{2}{x}}', '0', 'E**(-6)')
L(g, 2, r'\left( 1 + \frac{1}{x^{2}} \right)^{x}', '+oo', '1')
L(g, 2, r'\left( \frac{x + 2}{x + 5} \right)^{x}', '+oo', 'E**(-3)')
L(g, 2, r'\left( 1 + \sin x \right)^{\frac{1}{x}}', '0', 'E')
L(g, 2, r'\left( 1 + \frac{1}{x} \right)^{x^{2}}', '+oo', 'oo')
L(g, 3, r'\left( \cos 2x \right)^{\frac{1}{x^{2}}}', '0', 'E**(-2)')
L(g, 3, r'\left( \frac{x^{2} + 1}{x^{2} - 1} \right)^{x^{2}}', '+oo', 'E**2')
L(g, 3, r'x^{x}', '0+', '1')
L(g, 3, r'x^{\frac{1}{x}}', '+oo', '1')
L(g, 3, r'x^{\frac{1}{x - 1}}', '1', 'E')
L(g, 3, r'\left( e^{x} + x \right)^{\frac{1}{x}}', '0', 'E**2')
L(g, 3, r'\left( \frac{2x + 3}{2x - 1} \right)^{x + 1}', '+oo', 'E**2')

# ───────────────────────── 9. Gerarchia degli infiniti
p = par('gerarchia-degli-infiniti', 'Limiti con la gerarchia degli infiniti', ['gerarchia-degli-infiniti', 'forme-indeterminate'], scheda=9)
g = gruppo(p, CALC)
L(g, 1, r'\frac{x^{3}}{e^{x}}', '+oo', '0')
L(g, 1, r'\frac{\ln x}{x}', '+oo', '0')
L(g, 1, r'\frac{e^{x}}{x^{10}}', '+oo', 'oo')
L(g, 1, r'\frac{\ln^{2} x}{\sqrt{x}}', '+oo', '0', expr='log(x)**2/sqrt(x)')
L(g, 1, r'\frac{2^{x}}{x^{2}}', '+oo', 'oo')
L(g, 2, r'\frac{x^{2} + e^{x}}{3e^{x} + x^{5}}', '+oo', '1/3')
L(g, 2, r'\frac{3^{x} + x^{3}}{2^{x} + x^{4}}', '+oo', 'oo')
L(g, 2, r'\frac{x \ln x}{x^{2} + 1}', '+oo', '0')
L(g, 2, r'\left( e^{x} - x^{4} \right)', '+oo', 'oo')
L(g, 2, r'\left( \ln x - \sqrt{x} \right)', '+oo', '-oo', expr='log(x)-sqrt(x)')
L(g, 2, r'x \ln x', '0+', '0')
L(g, 2, r'x^{2} e^{x}', '-oo', '0', expr='x**2*exp(x)')
L(g, 2, r'\frac{2^{x + 1} + x}{2^{x} + x^{2}}', '+oo', '2')
L(g, 3, r'\frac{\ln\left( x^{2} + 1 \right)}{\ln x}', '+oo', '2')
L(g, 3, r'\frac{\ln\left( e^{x} + x \right)}{x}', '+oo', '1')
L(g, 3, r'\sqrt{x} \, \ln^{2} x', '0+', '0', expr='sqrt(x)*log(x)**2')
L(g, 3, r'\frac{e^{2x} + x^{3}}{e^{2x} - e^{x}}', '+oo', '1')
L(g, 3, r'\left( x - \ln\left( e^{x} + 1 \right) \right)', '+oo', '0')
L(g, 3, r'\frac{e^{-\frac{1}{x}}}{x}', '0+', '0')

# ───────────────────────── 10. Funzioni asintotiche
p = par('funzioni-asintotiche', 'Limiti con funzioni asintotiche', ['funzioni-asintotiche', 'infinitesimo-infinito'], scheda=5)
g = gruppo(p, CALC)
L(g, 1, r'\frac{\sin 2x \, \ln(1 + 3x)}{x^{2}}', '0', '6', expr='sin(2*x)*log(1+3*x)/x**2')
L(g, 1, r'\frac{\left( e^{x} - 1 \right) \sin x}{1 - \cos x}', '0', '2', expr='(exp(x)-1)*sin(x)/(1-cos(x))')
L(g, 1, r'\frac{\tan 3x}{\ln(1 + x)}', '0', '3')
L(g, 1, r'\frac{1 - \cos 2x}{x \sin x}', '0', '2', expr='(1-cos(2*x))/(x*sin(x))')
L(g, 2, r'\frac{\sin\left( x^{2} \right)}{\left( e^{x} - 1 \right) \ln(1 + 2x)}', '0', '1/2', expr='sin(x**2)/((exp(x)-1)*log(1+2*x))')
L(g, 2, r'\frac{\ln\left( 1 + x^{2} \right)}{1 - \cos 3x}', '0', '2/9')
L(g, 2, r'\frac{\left( e^{2x} - 1 \right)^{2}}{x \tan x}', '0', '4', expr='(exp(2*x)-1)**2/(x*tan(x))')
L(g, 2, r'\frac{\sqrt{1 + 4x} - 1}{\tan 3x}', '0', '2/3')
L(g, 2, r'x^{2} \left( 1 - \cos \frac{1}{x} \right)', '+oo', '1/2', expr='x**2*(1-cos(1/x))')
L(g, 3, r'\frac{\sin x + x^{2}}{\tan 2x - x^{3}}', '0', '1/2', expr='(sin(x)+x**2)/(tan(2*x)-x**3)')
L(g, 3, r'\frac{\ln(1 + x) \, \sin 3x}{e^{x^{2}} - 1}', '0', '3', expr='log(1+x)*sin(3*x)/(exp(x**2)-1)')
L(g, 3, r'\frac{(1 - \cos x)^{2}}{x^{3} \sin x}', '0', '1/4', expr='(1-cos(x))**2/(x**3*sin(x))')
L(g, 3, r'\frac{\ln\left( 1 + \sqrt{x} \right)}{\sin\left( 2\sqrt{x} \right)}', '0+', '1/2', expr='log(1+sqrt(x))/sin(2*sqrt(x))')
L(g, 3, r'\frac{e^{x^{3}} - 1}{x \left( 1 - \cos x \right)}', '0', '2', expr='(exp(x**3)-1)/(x*(1-cos(x)))')

def asint(f, c, a):
    """Prova che f(x) ~ c x^a per x -> 0+ (e, per a intero, per x -> 0)."""
    def prova():
        import sympy as sp
        x = sp.symbols('x')
        ff = sp.sympify(f, locals={'x': x})
        return sp.simplify(sp.limit(ff / x**sp.Rational(a), x, 0, '+') - sp.sympify(c)) == 0
    return prova

g = gruppo(p, r'Determinare la costante $c$ per cui vale la relazione indicata, per $x \to 0$.')
E(g, 1, r'$$1 - \cos 2x \sim c \, x^{2}$$', r'c = 2', asint('1-cos(2*x)', '2', 2), dict(t='numero', v='2'))
E(g, 2, r'$$x^{2} \ln(1 + 3x) \sim c \, x^{3}$$', r'c = 3', asint('x**2*log(1+3*x)', '3', 3), dict(t='numero', v='3'))
E(g, 2, r'$$\sqrt{1 + x^{2}} - 1 \sim c \, x^{2}$$', r'c = \frac{1}{2}', asint('sqrt(1+x**2)-1', '1/2', 2), dict(t='numero', v='1/2'))
E(g, 3, r'$$\left( e^{x} - 1 \right) \left( 1 - \cos x \right) \sim c \, x^{3}$$', r'c = \frac{1}{2}', asint('(exp(x)-1)*(1-cos(x))', '1/2', 3), dict(t='numero', v='1/2'))
E(g, 3, r'$$\tan x - \sin x \sim c \, x^{3}$$', r'c = \frac{1}{2}', asint('tan(x)-sin(x)', '1/2', 3), dict(t='numero', v='1/2'))

# ───────────────────────── 11. Teorema del confronto e funzioni limitate
p = par('confronto', 'Teorema del confronto e funzioni limitate', ['teorema-del-confronto', 'limitata-per-infinitesima'])
g = gruppo(p, CALC)
L(g, 1, r'x \sin \frac{1}{x}', '0', '0', expr='x*sin(1/x)')
L(g, 1, r'\frac{\sin x}{x}', '+oo', '0')
L(g, 1, r'x^{2} \cos \frac{1}{x}', '0', '0', expr='x**2*cos(1/x)')
L(g, 1, r'\frac{\sin x}{x^{2} + 1}', '-oo', '0')
L(g, 2, r'e^{-x} \sin x', '+oo', '0', expr='exp(-x)*sin(x)')
L(g, 2, r'\frac{2x + \sin x}{x}', '+oo', '2')
L(g, 2, r'\frac{\arctan x}{x}', '+oo', '0', expr='atan(x)/x')
L(g, 2, r'x \arctan \frac{1}{x}', '0', '0', expr='x*atan(1/x)')
L(g, 2, r'\frac{\sin^{2} x}{\sqrt{x}}', '+oo', '0', expr='sin(x)**2/sqrt(x)')
L(g, 2, r'\left( x + \sin x \right)', '+oo', 'oo')
L(g, 3, r'\frac{3x - \sin x}{x + \cos x}', '+oo', '3')
L(g, 3, r'\frac{x^{2} + x \sin x}{x^{2} + 1}', '+oo', '1', expr='(x**2+x*sin(x))/(x**2+1)')
L(g, 3, r'x \left( 2 + \sin x \right)', '+oo', 'oo', expr='x*(2+sin(x))', confronto='x*(2+sin(x)) >= x, e x tende a +oo')
L(g, 3, r'\frac{e^{\sin x}}{x}', '+oo', '0')
L(g, 3, r'\left( \sqrt{x + \sin x} - \sqrt{x} \right)', '+oo', '0', expr='sqrt(x+sin(x))-sqrt(x)', confronto='|f| = |sin x|/(sqrt(x+sin x)+sqrt(x)) <= 1/sqrt(x-1), che tende a 0')
L(g, 3, r'\sin \frac{1}{x}', '0', 'NE', expr='sin(1/x)')

# ───────────────────────── 12. Asintoti
import sympy as _sp
_x = _sp.symbols('x', real=True)

def asintoti(f, verticali=(), orizz=None, obliqui=None, candidati=(), dominio_dx=True, dominio_sx=True):
    """Ricalcola gli asintoti di f e li confronta con quelli dichiarati.
    verticali: ascisse; candidati: altri punti di frontiera del dominio che NON sono asintoti;
    orizz/obliqui: dizionari con chiavi '+' e '-' (valore c oppure coppia (m, q))."""
    orizz = orizz or {}; obliqui = obliqui or {}
    def prova():
        ff = _sp.sympify(f, locals={'x': _x})
        def lat(a, d):
            try: return _sp.limit(ff, _x, a, d)
            except Exception: return None
        for a in verticali:
            ls = [lat(_sp.sympify(a), d) for d in '+-']
            if not any(l in (_sp.oo, -_sp.oo) for l in ls): return False
        for a in candidati:
            ls = [lat(_sp.sympify(a), d) for d in '+-']
            if any(l in (_sp.oo, -_sp.oo) for l in ls): return False
        for s, inf, ok in (('+', _sp.oo, dominio_dx), ('-', -_sp.oo, dominio_sx)):
            if not ok:
                if s in orizz or s in obliqui: return False
                continue
            l = _sp.limit(ff, _x, inf)
            if l.is_finite:
                if s not in orizz or _sp.simplify(l - _sp.sympify(orizz[s])) != 0: return False
                if s in obliqui: return False
                continue
            if s in orizz: return False
            m = _sp.limit(ff / _x, _x, inf)
            q = _sp.limit(ff - m * _x, _x, inf) if m.is_finite and m != 0 else None
            ha = q is not None and q.is_finite
            if ha != (s in obliqui): return False
            if ha:
                mm, qq = obliqui[s]
                if _sp.simplify(m - _sp.sympify(mm)) != 0 or _sp.simplify(q - _sp.sympify(qq)) != 0: return False
        return True
    return prova

def eq(e, v): return dict(e=e, t='equazione', v=v)
def val(e, v): return dict(e=e, t='valori', v=v)
def num(e, v): return dict(e=e, t='numero', v=v)
def scelta(e, opzioni, v): return dict(e=e, t='scelta', opzioni=opzioni, v=v)

p = par('asintoti', 'Ricerca degli asintoti', ['definizione-asintoti', 'limite-infinito'], scheda=8)
g = gruppo(p, 'Determinare gli asintoti del grafico delle seguenti funzioni.')
E(g, 1, r'$$f(x) = \frac{2x + 1}{x - 3}$$', r'x = 3, \qquad y = 2',
  asintoti('(2*x+1)/(x-3)', ['3'], {'+': 2, '-': 2}), [eq('Asintoto verticale', 'x = 3'), eq('Asintoto orizzontale', 'y = 2')])
E(g, 1, r'$$f(x) = \frac{1}{x^{2} - 4}$$', r'x = -2, \qquad x = 2, \qquad y = 0',
  asintoti('1/(x**2-4)', ['-2', '2'], {'+': 0, '-': 0}), [val('Ascisse degli asintoti verticali', ['-2', '2']), eq('Asintoto orizzontale', 'y = 0')])
E(g, 1, r'$$f(x) = \frac{3x}{x^{2} + 1}$$', r'y = 0',
  asintoti('3*x/(x**2+1)', [], {'+': 0, '-': 0}), [eq('Asintoto orizzontale', 'y = 0')])
E(g, 1, r'$$f(x) = \frac{x^{2} + 1}{x}$$', r'x = 0, \qquad y = x',
  asintoti('(x**2+1)/x', ['0'], {}, {'+': (1, 0), '-': (1, 0)}), [eq('Asintoto verticale', 'x = 0'), eq('Asintoto obliquo', 'y = x')])
E(g, 2, r'$$f(x) = \frac{x^{2} - 3x + 2}{x - 3}$$', r'x = 3, \qquad y = x',
  asintoti('(x**2-3*x+2)/(x-3)', ['3'], {}, {'+': (1, 0), '-': (1, 0)}), [eq('Asintoto verticale', 'x = 3'), eq('Asintoto obliquo', 'y = x')])
E(g, 2, r'$$f(x) = \frac{2x^{2} + x}{x + 1}$$', r'x = -1, \qquad y = 2x - 1',
  asintoti('(2*x**2+x)/(x+1)', ['-1'], {}, {'+': (2, -1), '-': (2, -1)}), [eq('Asintoto verticale', 'x = -1'), eq('Asintoto obliquo', 'y = 2x - 1')])
E(g, 2, r'$$f(x) = \frac{x^{3}}{x^{2} - 1}$$', r'x = -1, \qquad x = 1, \qquad y = x',
  asintoti('x**3/(x**2-1)', ['-1', '1'], {}, {'+': (1, 0), '-': (1, 0)}), [val('Ascisse degli asintoti verticali', ['-1', '1']), eq('Asintoto obliquo', 'y = x')])
E(g, 2, r'$$f(x) = \frac{x^{2} - 1}{x^{2} - 3x + 2}$$', r'x = 2, \qquad y = 1',
  asintoti('(x**2-1)/(x**2-3*x+2)', ['2'], {'+': 1, '-': 1}, candidati=['1']), [eq('Asintoto verticale', 'x = 2'), eq('Asintoto orizzontale', 'y = 1')])
E(g, 2, r'$$f(x) = \arctan x$$', r'y = \frac{\pi}{2} \ \text{per } x \to +\infty, \qquad y = -\frac{\pi}{2} \ \text{per } x \to -\infty',
  asintoti('atan(x)', [], {'+': 'pi/2', '-': '-pi/2'}), [eq(r'Asintoto orizzontale per $x \to +\infty$', r'y = \frac{\pi}{2}'), eq(r'Asintoto orizzontale per $x \to -\infty$', r'y = -\frac{\pi}{2}')])
E(g, 2, r'$$f(x) = \frac{e^{x}}{e^{x} - 1}$$', r'x = 0, \qquad y = 1 \ \text{per } x \to +\infty, \qquad y = 0 \ \text{per } x \to -\infty',
  asintoti('exp(x)/(exp(x)-1)', ['0'], {'+': 1, '-': 0}), [eq('Asintoto verticale', 'x = 0'), eq(r'Asintoto orizzontale per $x \to +\infty$', 'y = 1'), eq(r'Asintoto orizzontale per $x \to -\infty$', 'y = 0')])
E(g, 3, r'$$f(x) = \sqrt{x^{2} + 1}$$', r'y = x \ \text{per } x \to +\infty, \qquad y = -x \ \text{per } x \to -\infty',
  asintoti('sqrt(x**2+1)', [], {}, {'+': (1, 0), '-': (-1, 0)}), [eq(r'Asintoto obliquo per $x \to +\infty$', 'y = x'), eq(r'Asintoto obliquo per $x \to -\infty$', 'y = -x')])
E(g, 3, r'$$f(x) = \sqrt{x^{2} + 4x}$$', r'y = x + 2 \ \text{per } x \to +\infty, \qquad y = -x - 2 \ \text{per } x \to -\infty',
  asintoti('sqrt(x**2+4*x)', [], {}, {'+': (1, 2), '-': (-1, -2)}), [eq(r'Asintoto obliquo per $x \to +\infty$', 'y = x + 2'), eq(r'Asintoto obliquo per $x \to -\infty$', 'y = -x - 2')])
E(g, 3, r'$$f(x) = x \, e^{\frac{1}{x}}$$', r'x = 0, \qquad y = x + 1',
  asintoti('x*exp(1/x)', ['0'], {}, {'+': (1, 1), '-': (1, 1)}), [eq('Asintoto verticale', 'x = 0'), eq('Asintoto obliquo', 'y = x + 1')])
E(g, 3, r'$$f(x) = \frac{\ln x}{x}$$', r'x = 0, \qquad y = 0',
  asintoti('log(x)/x', ['0'], {'+': 0}, dominio_sx=False), [eq('Asintoto verticale', 'x = 0'), eq('Asintoto orizzontale', 'y = 0')])

# ───────────────────────── 13. Continuità e punti di discontinuità
def continua(pezzi_sx, pezzi_dx, punto, k, simbolo='k'):
    """f = pezzi_sx a sinistra del punto, pezzi_dx a destra (stringhe con il parametro): la continuità impone limiti uguali."""
    def prova():
        kk = _sp.symbols(simbolo, positive=True)
        a = _sp.limit(_sp.sympify(pezzi_sx, locals={'x': _x, simbolo: kk}), _x, _sp.sympify(punto), '-')
        b = _sp.limit(_sp.sympify(pezzi_dx, locals={'x': _x, simbolo: kk}), _x, _sp.sympify(punto), '+')
        sol = _sp.solve(_sp.Eq(a, b), kk)
        return len(sol) == 1 and _sp.simplify(sol[0] - _sp.sympify(k)) == 0
    return prova

def caso(a, ca, b, cb):
    return r'$$f(x) = \begin{cases} %s & \text{se } %s \\[10pt] %s & \text{se } %s \end{cases}$$' % (a, ca, b, cb)

p = par('continuita', 'Continuità e punti di discontinuità', ['funzione-continua', 'discontinuita'], scheda=10)
g = gruppo(p, r'Determinare il valore del parametro $k$ per cui la funzione è continua in $\mathbb{R}$.')
E(g, 1, caso(r'x^{2} + k', r'x \leq 1', r'3x', r'x > 1'), 'k = 2', continua('x**2+k', '3*x', 1, 2), [num('$k$', '2')])
E(g, 1, caso(r'e^{x} + k', r'x < 0', r'2x + 5', r'x \geq 0'), 'k = 4', continua('exp(x)+k', '2*x+5', 0, 4), [num('$k$', '4')])
E(g, 1, caso(r'\dfrac{x^{2} - 4}{x - 2}', r'x \neq 2', r'k', r'x = 2'), 'k = 4', continua('(x**2-4)/(x-2)', 'k', 2, 4), [num('$k$', '4')])
E(g, 1, caso(r'kx + 1', r'x \leq 2', r'x^{2} - k', r'x > 2'), 'k = 1', continua('k*x+1', 'x**2-k', 2, 1), [num('$k$', '1')])
E(g, 2, caso(r'\dfrac{\tan 5x}{x}', r'x \neq 0', r'k', r'x = 0'), 'k = 5', continua('tan(5*x)/x', 'k', 0, 5), [num('$k$', '5')])
E(g, 2, caso(r'\dfrac{1 - \cos x}{x^{2}}', r'x \neq 0', r'k', r'x = 0'), r'k = \frac{1}{2}', continua('(1-cos(x))/x**2', 'k', 0, '1/2'), [num('$k$', '1/2')])
E(g, 2, caso(r'x + k', r'x \leq 0', r'\dfrac{\sqrt{x + 4} - 2}{x}', r'x > 0'), r'k = \frac{1}{4}', continua('x+k', '(sqrt(x+4)-2)/x', 0, '1/4'), [num('$k$', '1/4')])
E(g, 3, caso(r'\dfrac{e^{kx} - 1}{x}', r'x < 0', r'2 + \sin x', r'x \geq 0'), 'k = 2', continua('(exp(k*x)-1)/x', '2+sin(x)', 0, 2), [num('$k$', '2')])
E(g, 3, caso(r'x + 3', r'x \leq 0', r'\dfrac{\ln(1 + kx)}{x}', r'x > 0'), 'k = 3', continua('x+3', 'log(1+k*x)/x', 0, 3), [num('$k$', '3')])

def due_parametri():
    a, b = _sp.symbols('a b')
    s = _sp.solve([_sp.Eq(1, a + b), _sp.Eq(3 * a + b, 9)], [a, b])
    return s[a] == 4 and s[b] == -3
g = gruppo(p, r'Determinare i valori dei parametri $a$ e $b$ per cui la funzione è continua in $\mathbb{R}$.')
E(g, 3, r'$$f(x) = \begin{cases} x^{2} & \text{se } x < 1 \\[6pt] ax + b & \text{se } 1 \leq x \leq 3 \\[6pt] 12 - x & \text{se } x > 3 \end{cases}$$', r'a = 4, \qquad b = -3', due_parametri, [num('$a$', '4'), num('$b$', '-3')])

SPECIE = ['eliminabile', 'di salto', 'di seconda specie']
def specie(f, punto, attesa):
    def prova():
        ff = _sp.sympify(f, locals={'x': _x})
        ls = []
        for d in '+-':
            l = _sp.limit(ff, _x, _sp.sympify(punto), d)
            ls.append(l)
        finiti = all(l.is_finite and l.is_real and not isinstance(l, _sp.AccumBounds) for l in ls)
        if not finiti: r = 'di seconda specie'
        elif _sp.simplify(ls[0] - ls[1]) == 0: r = 'eliminabile'
        else: r = 'di salto'
        return r == attesa
    return prova
def cl(g, liv, ftex, f, punto_tex, punto, attesa, nota):
    E(g, liv, r'$$f(x) = %s, \qquad x_0 = %s$$' % (ftex, punto_tex), nota, specie(f, punto, attesa),
      [scelta(r'La discontinuità in $x_0$ è', SPECIE, attesa)])

g = gruppo(p, r'Classificare il punto di discontinuità $x_0$ della funzione.')
cl(g, 1, r'\frac{x^{2} - 9}{x - 3}', '(x**2-9)/(x-3)', '3', 3, 'eliminabile', r'\text{eliminabile: il limite vale } 6')
cl(g, 1, r'\frac{1}{x - 2}', '1/(x-2)', '2', 2, 'di seconda specie', r'\text{di seconda specie: i limiti laterali sono infiniti}')
cl(g, 1, r'\frac{|x - 1|}{x - 1}', 'Abs(x-1)/(x-1)', '1', 1, 'di salto', r'\text{di salto: i limiti laterali valgono } 1 \text{ e } -1')
cl(g, 2, r'\frac{e^{x} - 1}{x}', '(exp(x)-1)/x', '0', 0, 'eliminabile', r'\text{eliminabile: il limite vale } 1')
cl(g, 2, r'e^{\frac{1}{x}}', 'exp(1/x)', '0', 0, 'di seconda specie', r'\text{di seconda specie: il limite destro è } +\infty')
cl(g, 2, r'\arctan \frac{1}{x}', 'atan(1/x)', '0', 0, 'di salto', r'\text{di salto: i limiti laterali valgono } \frac{\pi}{2} \text{ e } -\frac{\pi}{2}')
cl(g, 2, r'\frac{x^{2} - 4}{|x - 2|}', '(x**2-4)/Abs(x-2)', '2', 2, 'di salto', r'\text{di salto: i limiti laterali valgono } 4 \text{ e } -4')
cl(g, 3, r'\frac{1}{1 + e^{\frac{1}{x}}}', '1/(1+exp(1/x))', '0', 0, 'di salto', r'\text{di salto: i limiti laterali valgono } 0 \text{ e } 1')
cl(g, 3, r'\frac{x - 1}{\ln x}', '(x-1)/log(x)', '1', 1, 'eliminabile', r'\text{eliminabile: il limite vale } 1')
cl(g, 3, r'\sin \frac{1}{x}', 'sin(1/x)', '0', 0, 'di seconda specie', r'\text{di seconda specie: i limiti laterali non esistono}')

# ───────────────────────── 14. Teoremi sulle funzioni continue
SI_NO = ['sono soddisfatte', 'non sono soddisfatte']
def zeri(f, a, b, continua_in, attesa):
    """Ipotesi del teorema degli zeri su [a, b]: continuità (dichiarata e controllata sui punti singolari) e segni opposti agli estremi."""
    def prova():
        ff = _sp.sympify(f, locals={'x': _x})
        A, B = _sp.sympify(a), _sp.sympify(b)
        sing = _sp.singularities(ff, _x, _sp.Interval(A, B))
        cont = (sing == _sp.S.EmptySet) if not isinstance(sing, _sp.ConditionSet) else continua_in
        if cont != continua_in: return False
        if not cont: return attesa is False
        ok = (ff.subs(_x, A) * ff.subs(_x, B)).evalf() < 0
        return bool(ok) == attesa
    return prova
def tz(g, liv, ftex, f, itex, a, b, cont, attesa, nota):
    E(g, liv, r'$$f(x) = %s, \qquad %s$$' % (ftex, itex), nota, zeri(f, a, b, cont, attesa),
      [scelta('Le ipotesi del teorema degli zeri', SI_NO, SI_NO[0] if attesa else SI_NO[1])])

p = par('teoremi-funzioni-continue', 'Teoremi sulle funzioni continue', ['teorema-degli-zeri', 'metodo-di-bisezione', 'teorema-di-weierstrass', 'valori-intermedi'])
g = gruppo(p, "Stabilire se le ipotesi del teorema degli zeri sono soddisfatte nell'intervallo indicato.")
tz(g, 1, r'x^{3} + x - 1', 'x**3+x-1', '[0, 1]', 0, 1, True, True, r'\text{Sono soddisfatte: } f \text{ è continua, } f(0) = -1 < 0 \text{ e } f(1) = 1 > 0')
tz(g, 1, r'x^{2} - 2', 'x**2-2', '[0, 1]', 0, 1, True, False, r'\text{Non sono soddisfatte: } f(0) = -2 \text{ e } f(1) = -1 \text{ hanno lo stesso segno}')
tz(g, 1, r'\frac{1}{x}', '1/x', '[-1, 1]', -1, 1, False, False, r'\text{Non sono soddisfatte: } f \text{ non è definita in } x = 0')
tz(g, 2, r'e^{x} - 3', 'exp(x)-3', '[0, 2]', 0, 2, True, True, r'\text{Sono soddisfatte: } f \text{ è continua, } f(0) = -2 < 0 \text{ e } f(2) = e^{2} - 3 > 0')
tz(g, 2, r'\cos x - x', 'cos(x)-x', r'\left[ 0, \frac{\pi}{2} \right]', 0, 'pi/2', True, True, r'\text{Sono soddisfatte: } f \text{ è continua, } f(0) = 1 > 0 \text{ e } f\!\left( \frac{\pi}{2} \right) = -\frac{\pi}{2} < 0')
tz(g, 3, r'\tan x', 'tan(x)', r'\left[ \frac{\pi}{4}, \frac{3\pi}{4} \right]', 'pi/4', '3*pi/4', False, False, r'\text{Non sono soddisfatte: } f \text{ non è definita in } x = \frac{\pi}{2}')

def intervallo_zero(f, n):
    """L'unico zero reale di f sta in (n, n+1)."""
    def prova():
        ff = _sp.sympify(f, locals={'x': _x})
        radici = [r for r in _sp.solveset(ff, _x, _sp.S.Reals)] if ff.is_polynomial(_x) else None
        if radici is not None and len(radici) != 1: return False
        r = _sp.nsolve(ff, _x, n + 0.5)
        return bool(n < r < n + 1 and (ff.subs(_x, n) * ff.subs(_x, n + 1)).evalf() < 0)
    return prova
g = gruppo(p, r"L'equazione ha una sola soluzione reale. Determinare l'intero $n$ per cui la soluzione appartiene all'intervallo $(n, n + 1)$.")
E(g, 1, r'$$x^{3} + x - 5 = 0$$', r'n = 1', intervallo_zero('x**3+x-5', 1), [num('$n$', '1')])
E(g, 2, r'$$e^{x} + x - 10 = 0$$', r'n = 2', intervallo_zero('exp(x)+x-10', 2), [num('$n$', '2')])
E(g, 2, r'$$\ln x + x - 2 = 0$$', r'n = 1', intervallo_zero('log(x)+x-2', 1), [num('$n$', '1')])
E(g, 3, r'$$x^{5} + 2x + 40 = 0$$', r'n = -3', intervallo_zero('x**5+2*x+40', -3), [num('$n$', '-3')])

def numero_radici(f, k):
    def prova():
        ff = _sp.Poly(_sp.sympify(f, locals={'x': _x}), _x)
        return _sp.count_roots(ff) == k and len(set(_sp.real_roots(ff))) == k
    return prova
g = gruppo(p, "Determinare il numero di soluzioni reali dell'equazione.")
E(g, 2, r'$$x^{3} + 2x - 5 = 0$$', r'1', numero_radici('x**3+2*x-5', 1), [num('Numero di soluzioni', '1')])
E(g, 3, r'$$x^{3} - 3x + 1 = 0$$', r'3', numero_radici('x**3-3*x+1', 3), [num('Numero di soluzioni', '3')])
E(g, 3, r'$$x^{4} - 4x^{2} + 1 = 0$$', r'4', numero_radici('x**4-4*x**2+1', 4), [num('Numero di soluzioni', '4')])

def bisezione(a, b, eps, n):
    def prova():
        from fractions import Fraction as F
        k = 0
        while F(b - a) / 2 ** (k + 1) > F(eps): k += 1
        return k == n
    return prova
g = gruppo(p, r"Il metodo di bisezione si applica a una funzione continua sull'intervallo indicato, con valori di segno opposto agli estremi. Determinare il minimo $n$ per cui la stima $\dfrac{b - a}{2^{n+1}}$ dell'errore $|c_n - \xi|$ non supera il valore assegnato.")
E(g, 2, r'$$[a, b] = [1, 2], \qquad \text{errore non superiore a } \frac{1}{100}$$', r'n = 6', bisezione(1, 2, '1/100', 6), [num('$n$', '6')])
E(g, 3, r'$$[a, b] = [0, 4], \qquad \text{errore non superiore a } \frac{1}{1000}$$', r'n = 11', bisezione(0, 4, '1/1000', 11), [num('$n$', '11')])

def estremi(f, a, b, mn, mx):
    def prova():
        ff = _sp.sympify(f, locals={'x': _x})
        I = _sp.Interval(_sp.sympify(a), _sp.sympify(b))
        return _sp.simplify(_sp.minimum(ff, _x, I) - _sp.sympify(mn)) == 0 and _sp.simplify(_sp.maximum(ff, _x, I) - _sp.sympify(mx)) == 0
    return prova
g = gruppo(p, r"La funzione è continua sull'intervallo chiuso e limitato indicato, quindi per il teorema di Weierstrass ha minimo e massimo. Determinarli.")
E(g, 1, r'$$f(x) = 2x + 1, \qquad [-1, 3]$$', r'\min f = -1, \qquad \max f = 7', estremi('2*x+1', -1, 3, -1, 7), [num('Minimo', '-1'), num('Massimo', '7')])
E(g, 2, r'$$f(x) = x^{2} - 4x, \qquad [0, 3]$$', r'\min f = -4, \qquad \max f = 0', estremi('x**2-4*x', 0, 3, -4, 0), [num('Minimo', '-4'), num('Massimo', '0')])
E(g, 2, r'$$f(x) = |x - 1|, \qquad [-2, 2]$$', r'\min f = 0, \qquad \max f = 3', estremi('Abs(x-1)', -2, 2, 0, 3), [num('Minimo', '0'), num('Massimo', '3')])
E(g, 3, r'$$f(x) = \frac{1}{x^{2} + 1}, \qquad [-1, 2]$$', r'\min f = \frac{1}{5}, \qquad \max f = 1', estremi('1/(x**2+1)', -1, 2, '1/5', 1), [num('Minimo', '1/5'), num('Massimo', '1')])

def immagine(f, dominio, attesa):
    def prova():
        ff = _sp.sympify(f, locals={'x': _x})
        im = _sp.calculus.util.function_range(ff, _x, dominio)
        return im == attesa
    return prova
I_ = _sp.Interval
g = gruppo(p, "Determinare l'immagine della funzione sull'insieme indicato.")
E(g, 2, r'$$f(x) = x^{2}, \qquad [-1, 2]$$', r'[0, 4]', immagine('x**2', I_(-1, 2), I_(0, 4)), [dict(e='Immagine', t='intervallo', v='[0, 4]', var='y')])
E(g, 3, r'$$f(x) = e^{-x}, \qquad [0, +\infty)$$', r'(0, 1]', immagine('exp(-x)', I_(0, _sp.oo), I_.Lopen(0, 1)), [dict(e='Immagine', t='intervallo', v='(0, 1]', var='y')])
E(g, 3, r'$$f(x) = \arctan x, \qquad \mathbb{R}$$', r'\left( -\frac{\pi}{2}, \frac{\pi}{2} \right)', immagine('atan(x)', _sp.S.Reals, I_.open(-_sp.pi/2, _sp.pi/2)), [dict(e='Immagine', t='intervallo', v=r'\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)', var='y')])
