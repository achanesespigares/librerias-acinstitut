---
title: "Con letras: SymPy"
subtitle: ¿Puede despejar por mí?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

:::{note} Comprobado el 26 de diciembre de 2026
Los resultados salen de SymPy 1.14.0. El taller usa la misma versión.
:::

## Punto de partida

Una calculadora dice que la raíz de 2 es 1.4142135623730951. En clase, en cambio, escribes √2 y sigues. Y si al final sale √2 · √2, pones 2.

La calculadora trabaja con **números**. Tú, con **letras y símbolos**, y dejas las cuentas para el final. SymPy hace lo segundo.

## La pregunta

Tienes la fórmula del movimiento, `s = v·t + a·t²/2`, y necesitas la aceleración. ¿Puede despejarla el ordenador? ¿Y derivar, factorizar o resolver una ecuación?

## La idea

En SymPy una letra es un objeto. La creas con `symbols`, y desde ahí las cuentas **se quedan escritas**, sin hacer:

| Quieres | Escribes |
|---|---|
| Una letra | `x = sp.symbols('x')` |
| Desarrollar, factorizar | `sp.expand(e)`, `sp.factor(e)` |
| Resolver o despejar | `sp.solve(ecuacion, x)` |
| Derivar, integrar | `sp.diff(e, x)`, `sp.integrate(e, x)` |
| Un límite | `sp.limit(e, x, 0)` |
| Poner un número en una letra | `e.subs(x, 2)` |
| Pasar a decimales | `e.evalf()` |

## Construcción

Las letras del capítulo. Para instalar la librería, `uv add sympy`:

```{literalinclude} ../programas/19-letras.py
:language: python
```

`positive=True` avisa de que esas letras valen siempre más que cero. Verás para qué sirve.

### 1 · Primero, con números

```python
print(math.sqrt(2) ** 2)
print(sp.sqrt(2) ** 2)
```

```text
2.0000000000000004
2
```

El primero redondea la raíz y arrastra el error. El segundo no ha calculado ninguna raíz: guarda «la raíz de 2», y sabe que al cuadrado es 2.

Si quieres los decimales, los pides, y eliges cuántos:

```python
print(sp.sqrt(2).evalf(30))
```

```text
1.41421356237309504880168872421
```

### 2 · Una expresión es un árbol

:::{tip} Predice
Python guarda el 5 como un número y `'hola'` como un texto. ¿Cómo guardará SymPy `x**2 - 5*x + 6`?
:::

```{anywidget} ../widgets/arbol.mjs
{"titulo": "Lo que hay debajo de una fórmula", "etiqueta": "2 · El árbol", "idea": "Las hojas son letras y números. Los nudos, operaciones. Cada operación de SymPy construye un árbol nuevo.", "programa": "19-letras", "antes": "e = x**2 - 5*x + 6", "variantes": [{"nombre": "Tal cual", "codigo": "e", "t": "Una suma de tres cosas: una potencia, un producto y un 6. La resta **no existe**: es sumar menos cinco equis.", "visto": {"formula": "<math displaystyle=\"true\"><mrow><mrow><msup><mi>x</mi><mn>2</mn></msup><mo>−</mo><mrow><mn>5</mn><mo>&#8290;</mo><mi>x</mi></mrow><mo>+</mo><mn>6</mn></mrow></mrow></math>", "texto": "x**2 - 5*x + 6", "arbol": ["+", [["^", [["x", []], ["2", []]]], ["×", [["-5", []], ["x", []]]], ["6", []]]]}}, {"nombre": "Factorizar", "codigo": "sp.factor(e)", "t": "Vale lo mismo y **es otro árbol**: arriba hay un producto. Por eso se ve de golpe dónde da cero.", "visto": {"formula": "<math displaystyle=\"true\"><mrow><mrow><mrow><mo lspace=\"0\" rspace=\"0\">(</mo><mrow><mi>x</mi><mo>−</mo><mn>3</mn></mrow><mo lspace=\"0\" rspace=\"0\">)</mo></mrow><mo>&#8290;</mo><mrow><mo lspace=\"0\" rspace=\"0\">(</mo><mrow><mi>x</mi><mo>−</mo><mn>2</mn></mrow><mo lspace=\"0\" rspace=\"0\">)</mo></mrow></mrow></mrow></math>", "texto": "(x - 3)*(x - 2)", "arbol": ["×", [["+", [["x", []], ["-3", []]]], ["+", [["x", []], ["-2", []]]]]]}}, {"nombre": "Derivar", "codigo": "sp.diff(e, x)", "t": "SymPy baja por el árbol con las mismas reglas que tú: la suma, término a término; la potencia, bajando el exponente.", "visto": {"formula": "<math displaystyle=\"true\"><mrow><mrow><mrow><mn>2</mn><mo>&#8290;</mo><mi>x</mi></mrow><mo>−</mo><mn>5</mn></mrow></mrow></math>", "texto": "2*x - 5", "arbol": ["+", [["×", [["2", []], ["x", []]]], ["-5", []]]]}}, {"nombre": "Derivar un producto", "codigo": "sp.diff(x**2 * sp.sin(x), x)", "t": "La regla del producto, a la vista: de un producto han salido **dos sumandos**, y en cada uno se ha derivado un solo factor.", "visto": {"formula": "<math displaystyle=\"true\"><mrow><mrow><mrow><msup><mi>x</mi><mn>2</mn></msup><mo>&#8290;</mo><mrow><mspace width=\"0.17em\"/><mi>cos</mi><mrow><mo lspace=\"0\" rspace=\"0\">(</mo><mi>x</mi><mo lspace=\"0\" rspace=\"0\">)</mo></mrow></mrow></mrow><mo>+</mo><mrow><mn>2</mn><mo>&#8290;</mo><mi>x</mi><mo>&#8290;</mo><mrow><mspace width=\"0.17em\"/><mi>sin</mi><mrow><mo lspace=\"0\" rspace=\"0\">(</mo><mi>x</mi><mo lspace=\"0\" rspace=\"0\">)</mo></mrow></mrow></mrow></mrow></mrow></math>", "texto": "x**2*cos(x) + 2*x*sin(x)", "arbol": ["+", [["×", [["^", [["x", []], ["2", []]]], ["cos", [["x", []]]]]], ["×", [["2", []], ["x", []], ["sin", [["x", []]]]]]]]}}]}
```

No ha probado números ni ha adivinado nada. Ha cambiado un árbol por otro, siguiendo reglas.

### 3 · Resolver

```python
print(sp.solve(x**2 - 5*x + 6, x))
print(sp.solve(x**2 - 2, x))
```

```text
[2, 3]
[-sqrt(2), sqrt(2)]
```

Le das una expresión y te dice **dónde vale cero**. Las soluciones salen exactas.

:::{tip} Predice
La ecuación es `x² − 5x + 6 = 0`. ¿Qué pasa si escribes el igual, así: `sp.solve(x**2 - 5*x + 6 == 0, x)`?
:::

```python
print(sp.solve(x**2 - 5*x + 6 == 0, x))
```

```text
[]
```

**Una lista vacía, y ningún aviso.** Parece que no tenga solución. Lo que ha pasado es que `==` lo contesta Python antes de llamar a `solve`: pregunta si son la misma escritura, y no lo son. A `solve` le llega un `False`.

Para escribir una ecuación con sus dos lados está `sp.Eq`:

```python
print(sp.solve(sp.Eq(x**2, 4), x))
```

```text
[-2, 2]
```

Con varias ecuaciones, una lista de cada cosa:

```python
print(sp.solve([x + y - 10, x - y - 2], [x, y]))
```

```text
{x: 6, y: 4}
```

### 4 · Despejar

```{anywidget} ../widgets/despeja.mjs
{"titulo": "Toca la letra", "etiqueta": "4 · Despejar", "idea": "Elige una fórmula y la letra que quieres dejar sola.", "programa": "19-letras", "formulas": [{"nombre": "Movimiento", "ley": "sp.Eq(s, v*t + a*t**2/2)", "letras": [{"letra": "v", "t": "La velocidad del principio.", "escrita": "<math displaystyle=\"true\"><mrow><mi>v</mi></mrow></math>", "sale": ["<math displaystyle=\"true\"><mrow><mrow><mrow><mo>−</mo><mfrac><mrow><mi>a</mi><mo>&#8290;</mo><mi>t</mi></mrow><mn>2</mn></mfrac></mrow><mo>+</mo><mrow><mfrac><mi>s</mi><mi>t</mi></mfrac></mrow></mrow></mrow></math>"], "texto": "[-a*t/2 + s/t]"}, {"letra": "a", "t": "La aceleración. Es la pregunta del principio del capítulo.", "escrita": "<math displaystyle=\"true\"><mrow><mi>a</mi></mrow></math>", "sale": ["<math displaystyle=\"true\"><mrow><mrow><mfrac><mrow><mrow><mn>2</mn><mo>&#8290;</mo><mi>s</mi></mrow><mo>−</mo><mrow><mn>2</mn><mo>&#8290;</mo><mi>t</mi><mo>&#8290;</mo><mi>v</mi></mrow></mrow><msup><mi>t</mi><mn>2</mn></msup></mfrac></mrow></mrow></math>"], "texto": "[2*(s - t*v)/t**2]"}, {"letra": "t", "t": "Es una ecuación de segundo grado y tiene **dos** soluciones. Sale una porque dijiste `positive=True`: la otra es un tiempo negativo.", "escrita": "<math displaystyle=\"true\"><mrow><mi>t</mi></mrow></math>", "sale": ["<math displaystyle=\"true\"><mrow><mrow><mfrac><mrow><mrow><mo>−</mo><mi>v</mi></mrow><mo>+</mo><msqrt><mrow><mrow><mn>2</mn><mo>&#8290;</mo><mi>a</mi><mo>&#8290;</mo><mi>s</mi></mrow><mo>+</mo><msup><mi>v</mi><mn>2</mn></msup></mrow></msqrt></mrow><mi>a</mi></mfrac></mrow></mrow></math>"], "texto": "[(-v + sqrt(2*a*s + v**2))/a]"}, {"letra": "s", "t": "Ya estaba sola. SymPy la devuelve con `t` como factor común.", "escrita": "<math displaystyle=\"true\"><mrow><mi>s</mi></mrow></math>", "sale": ["<math displaystyle=\"true\"><mrow><mrow><mfrac><mrow><mi>t</mi><mo>&#8290;</mo><mrow><mo lspace=\"0\" rspace=\"0\">(</mo><mrow><mrow><mi>a</mi><mo>&#8290;</mo><mi>t</mi></mrow><mo>+</mo><mrow><mn>2</mn><mo>&#8290;</mo><mi>v</mi></mrow></mrow><mo lspace=\"0\" rspace=\"0\">)</mo></mrow></mrow><mn>2</mn></mfrac></mrow></mrow></math>"], "texto": "[t*(a*t + 2*v)/2]"}], "escrita": "<math displaystyle=\"true\"><mrow><mrow><mi>s</mi><mo>=</mo><mrow><mrow><mfrac><mrow><mi>a</mi><mo>&#8290;</mo><msup><mi>t</mi><mn>2</mn></msup></mrow><mn>2</mn></mfrac></mrow><mo>+</mo><mrow><mi>t</mi><mo>&#8290;</mo><mi>v</mi></mrow></mrow></mrow></mrow></math>"}, {"nombre": "Resistencias en paralelo", "ley": "sp.Eq(1/R, 1/R1 + 1/R2)", "letras": [{"letra": "R", "t": "La total, sin fracciones dentro de fracciones.", "escrita": "<math displaystyle=\"true\"><mrow><mi>R</mi></mrow></math>", "sale": ["<math displaystyle=\"true\"><mrow><mrow><mfrac><mrow><msub><mi>R</mi><mi>1</mi></msub><mo>&#8290;</mo><msub><mi>R</mi><mi>2</mi></msub></mrow><mrow><msub><mi>R</mi><mi>1</mi></msub><mo>+</mo><msub><mi>R</mi><mi>2</mi></msub></mrow></mfrac></mrow></mrow></math>"], "texto": "[R1*R2/(R1 + R2)]"}, {"letra": "R1", "t": "La que te falta por comprar. Fíjate en el denominador: si `R` fuera mayor que `R2`, saldría **negativa**. Eso no existe.", "escrita": "<math displaystyle=\"true\"><mrow><msub><mi>R</mi><mi>1</mi></msub></mrow></math>", "sale": ["<math displaystyle=\"true\"><mrow><mrow><mo>−</mo><mfrac><mrow><mi>R</mi><mo>&#8290;</mo><msub><mi>R</mi><mi>2</mi></msub></mrow><mrow><mi>R</mi><mo>−</mo><msub><mi>R</mi><mi>2</mi></msub></mrow></mfrac></mrow></mrow></math>"], "texto": "[-R*R2/(R - R2)]"}], "escrita": "<math displaystyle=\"true\"><mrow><mrow><mfrac><mn>1</mn><mi>R</mi></mfrac><mo>=</mo><mrow><mfrac><mn>1</mn><msub><mi>R</mi><mi>2</mi></msub></mfrac><mo>+</mo><mfrac><mn>1</mn><msub><mi>R</mi><mi>1</mi></msub></mfrac></mrow></mrow></mrow></math>"}, {"nombre": "Interés compuesto", "ley": "sp.Eq(C, C0*(1 + r)**n)", "letras": [{"letra": "C0", "t": "Cuánto hay que poner hoy.", "escrita": "<math displaystyle=\"true\"><mrow><msub><mi>C</mi><mi>0</mi></msub></mrow></math>", "sale": ["<math displaystyle=\"true\"><mrow><mrow><mfrac><mi>C</mi><msup><mrow><mo lspace=\"0\" rspace=\"0\">(</mo><mrow><mi>r</mi><mo>+</mo><mn>1</mn></mrow><mo lspace=\"0\" rspace=\"0\">)</mo></mrow><mi>n</mi></msup></mfrac></mrow></mrow></math>"], "texto": "[C/(r + 1)**n]"}, {"letra": "n", "t": "Cuántos años hacen falta. La letra está **en el exponente**, y por eso sale un logaritmo.", "escrita": "<math displaystyle=\"true\"><mrow><mi>n</mi></mrow></math>", "sale": ["<math displaystyle=\"true\"><mrow><mrow><mfrac><mrow><mrow><mspace width=\"0.17em\"/><mi>log</mi><mrow><mo lspace=\"0\" rspace=\"0\">(</mo><mi>C</mi><mo lspace=\"0\" rspace=\"0\">)</mo></mrow></mrow><mo>−</mo><mrow><mspace width=\"0.17em\"/><mi>log</mi><mrow><mo lspace=\"0\" rspace=\"0\">(</mo><msub><mi>C</mi><mi>0</mi></msub><mo lspace=\"0\" rspace=\"0\">)</mo></mrow></mrow></mrow><mrow><mspace width=\"0.17em\"/><mi>log</mi><mrow><mo lspace=\"0\" rspace=\"0\">(</mo><mrow><mi>r</mi><mo>+</mo><mn>1</mn></mrow><mo lspace=\"0\" rspace=\"0\">)</mo></mrow></mrow></mfrac></mrow></mrow></math>"], "texto": "[(log(C) - log(C0))/log(r + 1)]"}, {"letra": "r", "t": "A qué interés. Es una raíz de orden `n`, menos uno.", "escrita": "<math displaystyle=\"true\"><mrow><mi>r</mi></mrow></math>", "sale": ["<math displaystyle=\"true\"><mrow><mrow><mrow><mfrac><msup><mi>C</mi><mfrac><mn>1</mn><mi>n</mi></mfrac></msup><msup><msub><mi>C</mi><mi>0</mi></msub><mfrac><mn>1</mn><mi>n</mi></mfrac></msup></mfrac></mrow><mo>−</mo><mn>1</mn></mrow></mrow></math>"], "texto": "[C**(1/n)/C0**(1/n) - 1]"}], "escrita": "<math displaystyle=\"true\"><mrow><mrow><mi>C</mi><mo>=</mo><mrow><msub><mi>C</mi><mi>0</mi></msub><mo>&#8290;</mo><msup><mrow><mo lspace=\"0\" rspace=\"0\">(</mo><mrow><mi>r</mi><mo>+</mo><mn>1</mn></mrow><mo lspace=\"0\" rspace=\"0\">)</mo></mrow><mi>n</mi></msup></mrow></mrow></mrow></math>"}]}
```

SymPy despeja, pero **no sabe qué significa cada letra**. Decidir qué solución tiene sentido sigue siendo cosa tuya.

### 5 · Derivar, integrar, acercarse

```python
print(sp.diff(x**3 * sp.sin(x), x))
print(sp.integrate(x * sp.exp(x), x))
print(sp.integrate(x**2, (x, 0, 1)))
print(sp.limit(sp.sin(x) / x, x, 0))
```

```text
x**3*cos(x) + 3*x**2*sin(x)
(x - 1)*exp(x)
1/3
1
```

La segunda es una integral por partes. SymPy no escribe el `+ C`: tienes que ponerlo tú. Con `(x, 0, 1)` es una integral definida, y el resultado es **un tercio**, no 0.333.

### 6 · Dos trampas con los números

:::{tip} Predice
`1/3*x` y `x/3` son lo mismo. ¿También para SymPy?
:::

```python
print(1/3*x)
print(x/3)
```

```text
0.333333333333333*x
x/3
```

En la primera, Python hace antes `1/3`, y a SymPy le llega un decimal ya redondeado. Empieza por la letra, o escribe la fracción con `sp.Rational(1, 3)`.

La otra trampa: las funciones de `math` y de NumPy son para números. Con una letra dan error. Usa las de SymPy: `sp.sin(x)`, `sp.exp(x)`, `sp.log(x)`.

### 7 · De las letras a los números

Cuando ya tienes la fórmula, quieres usarla con mil valores. `sp.lambdify` la convierte en **una función normal**, que entiende los arrays de NumPy:

```{anywidget} ../widgets/figura.mjs
{"titulo": "La función y su derivada", "etiqueta": "7 · lambdify", "idea": "La derivada la calcula SymPy. Los puntos, NumPy.", "programa": "19-letras", "variantes": [{"nombre": "", "pasos": [{"codigo": "import matplotlib.pyplot as plt\n\ne = x**3 - 3*x\nf = sp.lambdify(x, e)\n\nequis = np.linspace(-2.2, 2.2, 200)\nfig, ax = plt.subplots()\nax.plot(equis, f(equis), label='función')\nax.axhline(0, color='gray', linewidth=1)\nax.legend()", "t": "`f` ya no tiene letras. Es una función de Python, y se dibuja como en el capítulo 16.", "figura": {"w": 407, "h": 287, "alt": "Gráfico. No tiene título ni nombres en los ejes.", "svg": "<svg xmlns:xlink=\"http://www.w3.org/1999/xlink\" width=\"305.456406pt\" height=\"215.352pt\" viewBox=\"0 0 305.456406 215.352\" xmlns=\"http://www.w3.org/2000/svg\" version=\"1.1\"><defs><style type=\"text/css\">*{stroke-linejoin: round; stroke-linecap: butt}</style></defs><g id=\"figure_1\"><g id=\"patch_1\"><path d=\"M 0 215.352 L 305.456406 215.352 L 305.456406 0 L 0 0 z \" style=\"fill: #ffffff\"/></g><g id=\"axes_1\"><g id=\"patch_2\"><path d=\"M 30.416406 190.152 L 298.256406 190.152 L 298.256406 7.2 L 30.416406 7.2 z \" style=\"fill: #ffffff\"/></g><g id=\"matplotlib.axis_1\"><g id=\"xtick_1\"><g id=\"line2d_1\"><defs><path id=\"mdc2657da05\" d=\"M 0 0 L 0 3.5 \" style=\"stroke: #000000; stroke-width: 0.8\"/></defs><g><use xlink:href=\"#mdc2657da05\" x=\"53.65872\" y=\"190.152\" style=\"stroke: #000000; stroke-width: 0.8\"/></g></g><g id=\"text_1\"><text style=\"font-size: 11px; font-family: 'DejaVu Sans', 'Bitstream Vera Sans', 'Computer Modern Sans Serif', 'Lucida Grande', 'Verdana', 'Geneva', 'Lucid', 'Arial', 'Helvetica', 'Avant Garde', sans-serif; text-anchor: middle\" x=\"53.65872\" y=\"205.509422\" transform=\"rotate(-0 53.65872 205.509422)\">−2</text></g></g><g id=\"xtick_2\"><g id=\"line2d_2\"><g><use xlink:href=\"#mdc2657da05\" x=\"108.997563\" y=\"190.152\" style=\"stroke: #000000; stroke-width: 0.8\"/></g></g><g id=\"text_2\"><text style=\"font-size: 11px; font-family: 'DejaVu Sans', 'Bitstream Vera Sans', 'Computer Modern Sans Serif', 'Lucida Grande', 'Verdana', 'Geneva', 'Lucid', 'Arial', 'Helvetica', 'Avant Garde', sans-serif; text-anchor: middle\" x=\"108.997563\" y=\"205.509422\" transform=\"rotate(-0 108.997563 205.509422)\">−1</text></g></g><g id=\"xtick_3\"><g id=\"line2d_3\"><g><use xlink:href=\"#mdc2657da05\" x=\"164.336406\" y=\"190.152\" style=\"stroke: #000000; stroke-width: 0.8\"/></g></g><g id=\"text_3\"><text style=\"font-size: 11px; font-family: 'DejaVu Sans', 'Bitstream Vera Sans', 'Computer Modern Sans Serif', 'Lucida Grande', 'Verdana', 'Geneva', 'Lucid', 'Arial', 'Helvetica', 'Avant Garde', sans-serif; text-anchor: middle\" x=\"164.336406\" y=\"205.509422\" transform=\"rotate(-0 164.336406 205.509422)\">0</text></g></g><g id=\"xtick_4\"><g id=\"line2d_4\"><g><use xlink:href=\"#mdc2657da05\" x=\"219.675249\" y=\"190.152\" style=\"stroke: #000000; stroke-width: 0.8\"/></g></g><g id=\"text_4\"><text style=\"font-size: 11px; font-family: 'DejaVu Sans', 'Bitstream Vera Sans', 'Computer Modern Sans Serif', 'Lucida Grande', 'Verdana', 'Geneva', 'Lucid', 'Arial', 'Helvetica', 'Avant Garde', sans-serif; text-anchor: middle\" x=\"219.675249\" y=\"205.509422\" transform=\"rotate(-0 219.675249 205.509422)\">1</text></g></g><g id=\"xtick_5\"><g id=\"line2d_5\"><g><use xlink:href=\"#mdc2657da05\" x=\"275.014092\" y=\"190.152\" style=\"stroke: #000000; stroke-width: 0.8\"/></g></g><g id=\"text_5\"><text style=\"font-size: 11px; font-family: 'DejaVu Sans', 'Bitstream Vera Sans', 'Computer Modern Sans Serif', 'Lucida Grande', 'Verdana', 'Geneva', 'Lucid', 'Arial', 'Helvetica', 'Avant Garde', sans-serif; text-anchor: middle\" x=\"275.014092\" y=\"205.509422\" transform=\"rotate(-0 275.014092 205.509422)\">2</text></g></g></g><g id=\"matplotlib.axis_2\"><g id=\"ytick_1\"><g id=\"line2d_6\"><defs><path id=\"m1401503f00\" d=\"M 0 0 L -3.5 0 \" style=\"stroke: #000000; stroke-width: 0.8\"/></defs><g><use xlink:href=\"#m1401503f00\" x=\"30.416406\" y=\"180.849913\" style=\"stroke: #000000; stroke-width: 0.8\"/></g></g><g id=\"text_6\"><text style=\"font-size: 11px; font-family: 'DejaVu Sans', 'Bitstream Vera Sans', 'Computer Modern Sans Serif', 'Lucida Grande', 'Verdana', 'Geneva', 'Lucid', 'Arial', 'Helvetica', 'Avant Garde', sans-serif; text-anchor: end\" x=\"23.416406\" y=\"185.028624\" transform=\"rotate(-0 23.416406 185.028624)\">−4</text></g></g><g id=\"ytick_2\"><g id=\"line2d_7\"><g><use xlink:href=\"#m1401503f00\" x=\"30.416406\" y=\"139.762957\" style=\"stroke: #000000; stroke-width: 0.8\"/></g></g><g id=\"text_7\"><text style=\"font-size: 11px; font-family: 'DejaVu Sans', 'Bitstream Vera Sans', 'Computer Modern Sans Serif', 'Lucida Grande', 'Verdana', 'Geneva', 'Lucid', 'Arial', 'Helvetica', 'Avant Garde', sans-serif; text-anchor: end\" x=\"23.416406\" y=\"143.941667\" transform=\"rotate(-0 23.416406 143.941667)\">−2</text></g></g><g id=\"ytick_3\"><g id=\"line2d_8\"><g><use xlink:href=\"#m1401503f00\" x=\"30.416406\" y=\"98.676\" style=\"stroke: #000000; stroke-width: 0.8\"/></g></g><g id=\"text_8\"><text style=\"font-size: 11px; font-family: 'DejaVu Sans', 'Bitstream Vera Sans', 'Computer Modern Sans Serif', 'Lucida Grande', 'Verdana', 'Geneva', 'Lucid', 'Arial', 'Helvetica', 'Avant Garde', sans-serif; text-anchor: end\" x=\"23.416406\" y=\"102.854711\" transform=\"rotate(-0 23.416406 102.854711)\">0</text></g></g><g id=\"ytick_4\"><g id=\"line2d_9\"><g><use xlink:href=\"#m1401503f00\" x=\"30.416406\" y=\"57.589043\" style=\"stroke: #000000; stroke-width: 0.8\"/></g></g><g id=\"text_9\"><text style=\"font-size: 11px; font-family: 'DejaVu Sans', 'Bitstream Vera Sans', 'Computer Modern Sans Serif', 'Lucida Grande', 'Verdana', 'Geneva', 'Lucid', 'Arial', 'Helvetica', 'Avant Garde', sans-serif; text-anchor: end\" x=\"23.416406\" y=\"61.767754\" transform=\"rotate(-0 23.416406 61.767754)\">2</text></g></g><g id=\"ytick_5\"><g id=\"line2d_10\"><g><use xlink:href=\"#m1401503f00\" x=\"30.416406\" y=\"16.502087\" style=\"stroke: #000000; stroke-width: 0.8\"/></g></g><g id=\"text_10\"><text style=\"font-size: 11px; font-family: 'DejaVu Sans', 'Bitstream Vera Sans', 'Computer Modern Sans Serif', 'Lucida Grande', 'Verdana', 'Geneva', 'Lucid', 'Arial', 'Helvetica', 'Avant Garde', sans-serif; text-anchor: end\" x=\"23.416406\" y=\"20.680798\" transform=\"rotate(-0 23.416406 20.680798)\">4</text></g></g></g><g id=\"line2d_11\"><path d=\"M 42.590952 181.836 L 46.261669 166.728464 L 49.932386 152.778089 L 53.603103 139.948901 L 57.273821 128.204927 L 60.944538 117.510192 L 63.391683 110.945515 L 65.838827 104.820519 L 68.285972 99.124545 L 70.733117 93.846935 L 73.180262 88.977029 L 75.627407 84.504168 L 78.074552 80.417694 L 80.521696 76.706948 L 82.968841 73.36127 L 85.415986 70.370003 L 87.863131 67.722486 L 90.310276 65.408061 L 92.75742 63.416068 L 95.204565 61.73585 L 97.65171 60.356747 L 100.098855 59.2681 L 102.546 58.45925 L 104.993144 57.919539 L 107.440289 57.638306 L 109.887434 57.604894 L 112.334579 57.808644 L 114.781724 58.238896 L 117.228869 58.884991 L 119.676013 59.736271 L 122.123158 60.782077 L 124.570303 62.011749 L 128.24102 64.177692 L 131.911737 66.697378 L 135.582455 69.534833 L 139.253172 72.654084 L 142.923889 76.019157 L 147.818179 80.826134 L 153.936041 87.229568 L 162.501048 96.632725 L 174.736772 110.122432 L 180.854634 116.525866 L 185.748923 121.332843 L 189.419641 124.697916 L 193.090358 127.817167 L 196.761075 130.654622 L 200.431792 133.174308 L 204.102509 135.340251 L 206.549654 136.569923 L 208.996799 137.615729 L 211.443944 138.467009 L 213.891089 139.113104 L 216.338234 139.543356 L 218.785378 139.747106 L 221.232523 139.713694 L 223.679668 139.432461 L 226.126813 138.89275 L 228.573958 138.0839 L 231.021102 136.995253 L 233.468247 135.61615 L 235.915392 133.935932 L 238.362537 131.943939 L 240.809682 129.629514 L 243.256827 126.981997 L 245.703971 123.99073 L 248.151116 120.645052 L 250.598261 116.934306 L 253.045406 112.847832 L 255.492551 108.374971 L 257.939695 103.505065 L 260.38684 98.227455 L 262.833985 92.531481 L 265.28113 86.406485 L 267.728275 79.841808 L 270.175419 72.82679 L 273.846137 61.436559 L 277.516854 48.973107 L 281.187571 35.400458 L 284.858288 20.682639 L 286.081861 15.516 L 286.081861 15.516 \" clip-path=\"url(#p75f70e5db6)\" style=\"fill: none; stroke: #1f77b4; stroke-width: 1.5; stroke-linecap: square\"/></g><g id=\"line2d_12\"><path d=\"M 30.416406 98.676 L 298.256406 98.676 \" clip-path=\"url(#p75f70e5db6)\" style=\"fill: none; stroke: #808080; stroke-linecap: square\"/></g><g id=\"patch_3\"><path d=\"M 30.416406 190.152 L 30.416406 7.2 \" style=\"fill: none; stroke: #000000; stroke-width: 0.8; stroke-linejoin: miter; stroke-linecap: square\"/></g><g id=\"patch_4\"><path d=\"M 298.256406 190.152 L 298.256406 7.2 \" style=\"fill: none; stroke: #000000; stroke-width: 0.8; stroke-linejoin: miter; stroke-linecap: square\"/></g><g id=\"patch_5\"><path d=\"M 30.416406 190.152 L 298.256406 190.152 \" style=\"fill: none; stroke: #000000; stroke-width: 0.8; stroke-linejoin: miter; stroke-linecap: square\"/></g><g id=\"patch_6\"><path d=\"M 30.416406 7.2 L 298.256406 7.2 \" style=\"fill: none; stroke: #000000; stroke-width: 0.8; stroke-linejoin: miter; stroke-linecap: square\"/></g><g id=\"legend_1\"><g id=\"patch_7\"><path d=\"M 38.116406 32.940859 L 113.937344 32.940859 Q 116.137344 32.940859 116.137344 30.740859 L 116.137344 14.9 Q 116.137344 12.7 113.937344 12.7 L 38.116406 12.7 Q 35.916406 12.7 35.916406 14.9 L 35.916406 30.740859 Q 35.916406 32.940859 38.116406 32.940859 z \" style=\"fill: #ffffff; opacity: 0.8; stroke: #cccccc; stroke-linejoin: miter\"/></g><g id=\"line2d_13\"><path d=\"M 40.316406 22.048281 L 51.316406 22.048281 L 62.316406 22.048281 \" style=\"fill: none; stroke: #1f77b4; stroke-width: 1.5; stroke-linecap: square\"/></g><g id=\"text_11\"><text style=\"font-size: 11px; font-family: 'DejaVu Sans', 'Bitstream Vera Sans', 'Computer Modern Sans Serif', 'Lucida Grande', 'Verdana', 'Geneva', 'Lucid', 'Arial', 'Helvetica', 'Avant Garde', sans-serif; text-anchor: start\" x=\"71.116406\" y=\"25.898281\" transform=\"rotate(-0 71.116406 25.898281)\">función</text></g></g></g></g><defs><clipPath id=\"p75f70e5db6\"><rect x=\"30.416406\" y=\"7.2\" width=\"267.84\" height=\"182.952\"/></clipPath></defs></svg>"}}, {"codigo": "import matplotlib.pyplot as plt\n\ne = x**3 - 3*x\nf = sp.lambdify(x, e)\ng = sp.lambdify(x, sp.diff(e, x))\n\nequis = np.linspace(-2.2, 2.2, 200)\nfig, ax = plt.subplots()\nax.plot(equis, f(equis), label='función')\nax.plot(equis, g(equis), label='derivada', linestyle='--')\nax.axhline(0, color='gray', linewidth=1)\nax.legend()", "t": "Donde la derivada corta el cero, en −1 y en 1, la función **deja de subir o de bajar**.", "figura": {"w": 421, "h": 287, "alt": "Gráfico. No tiene título ni nombres en los ejes.", "svg": "<svg xmlns:xlink=\"http://www.w3.org/1999/xlink\" width=\"315.951094pt\" height=\"215.352pt\" viewBox=\"0 0 315.951094 215.352\" xmlns=\"http://www.w3.org/2000/svg\" version=\"1.1\"><defs><style type=\"text/css\">*{stroke-linejoin: round; stroke-linecap: butt}</style></defs><g id=\"figure_1\"><g id=\"patch_1\"><path d=\"M 0 215.352 L 315.951094 215.352 L 315.951094 0 L 0 0 z \" style=\"fill: #ffffff\"/></g><g id=\"axes_1\"><g id=\"patch_2\"><path d=\"M 40.911094 190.152 L 308.751094 190.152 L 308.751094 7.2 L 40.911094 7.2 z \" style=\"fill: #ffffff\"/></g><g id=\"matplotlib.axis_1\"><g id=\"xtick_1\"><g id=\"line2d_1\"><defs><path id=\"mdc2657da05\" d=\"M 0 0 L 0 3.5 \" style=\"stroke: #000000; stroke-width: 0.8\"/></defs><g><use xlink:href=\"#mdc2657da05\" x=\"64.153408\" y=\"190.152\" style=\"stroke: #000000; stroke-width: 0.8\"/></g></g><g id=\"text_1\"><text style=\"font-size: 11px; font-family: 'DejaVu Sans', 'Bitstream Vera Sans', 'Computer Modern Sans Serif', 'Lucida Grande', 'Verdana', 'Geneva', 'Lucid', 'Arial', 'Helvetica', 'Avant Garde', sans-serif; text-anchor: middle\" x=\"64.153408\" y=\"205.509422\" transform=\"rotate(-0 64.153408 205.509422)\">−2</text></g></g><g id=\"xtick_2\"><g id=\"line2d_2\"><g><use xlink:href=\"#mdc2657da05\" x=\"119.492251\" y=\"190.152\" style=\"stroke: #000000; stroke-width: 0.8\"/></g></g><g id=\"text_2\"><text style=\"font-size: 11px; font-family: 'DejaVu Sans', 'Bitstream Vera Sans', 'Computer Modern Sans Serif', 'Lucida Grande', 'Verdana', 'Geneva', 'Lucid', 'Arial', 'Helvetica', 'Avant Garde', sans-serif; text-anchor: middle\" x=\"119.492251\" y=\"205.509422\" transform=\"rotate(-0 119.492251 205.509422)\">−1</text></g></g><g id=\"xtick_3\"><g id=\"line2d_3\"><g><use xlink:href=\"#mdc2657da05\" x=\"174.831094\" y=\"190.152\" style=\"stroke: #000000; stroke-width: 0.8\"/></g></g><g id=\"text_3\"><text style=\"font-size: 11px; font-family: 'DejaVu Sans', 'Bitstream Vera Sans', 'Computer Modern Sans Serif', 'Lucida Grande', 'Verdana', 'Geneva', 'Lucid', 'Arial', 'Helvetica', 'Avant Garde', sans-serif; text-anchor: middle\" x=\"174.831094\" y=\"205.509422\" transform=\"rotate(-0 174.831094 205.509422)\">0</text></g></g><g id=\"xtick_4\"><g id=\"line2d_4\"><g><use xlink:href=\"#mdc2657da05\" x=\"230.169937\" y=\"190.152\" style=\"stroke: #000000; stroke-width: 0.8\"/></g></g><g id=\"text_4\"><text style=\"font-size: 11px; font-family: 'DejaVu Sans', 'Bitstream Vera Sans', 'Computer Modern Sans Serif', 'Lucida Grande', 'Verdana', 'Geneva', 'Lucid', 'Arial', 'Helvetica', 'Avant Garde', sans-serif; text-anchor: middle\" x=\"230.169937\" y=\"205.509422\" transform=\"rotate(-0 230.169937 205.509422)\">1</text></g></g><g id=\"xtick_5\"><g id=\"line2d_5\"><g><use xlink:href=\"#mdc2657da05\" x=\"285.50878\" y=\"190.152\" style=\"stroke: #000000; stroke-width: 0.8\"/></g></g><g id=\"text_5\"><text style=\"font-size: 11px; font-family: 'DejaVu Sans', 'Bitstream Vera Sans', 'Computer Modern Sans Serif', 'Lucida Grande', 'Verdana', 'Geneva', 'Lucid', 'Arial', 'Helvetica', 'Avant Garde', sans-serif; text-anchor: middle\" x=\"285.50878\" y=\"205.509422\" transform=\"rotate(-0 285.50878 205.509422)\">2</text></g></g></g><g id=\"matplotlib.axis_2\"><g id=\"ytick_1\"><g id=\"line2d_6\"><defs><path id=\"m1401503f00\" d=\"M 0 0 L -3.5 0 \" style=\"stroke: #000000; stroke-width: 0.8\"/></defs><g><use xlink:href=\"#m1401503f00\" x=\"40.911094\" y=\"165.298014\" style=\"stroke: #000000; stroke-width: 0.8\"/></g></g><g id=\"text_6\"><text style=\"font-size: 11px; font-family: 'DejaVu Sans', 'Bitstream Vera Sans', 'Computer Modern Sans Serif', 'Lucida Grande', 'Verdana', 'Geneva', 'Lucid', 'Arial', 'Helvetica', 'Avant Garde', sans-serif; text-anchor: end\" x=\"33.911094\" y=\"169.476725\" transform=\"rotate(-0 33.911094 169.476725)\">−2.5</text></g></g><g id=\"ytick_2\"><g id=\"line2d_7\"><g><use xlink:href=\"#m1401503f00\" x=\"40.911094\" y=\"138.589381\" style=\"stroke: #000000; stroke-width: 0.8\"/></g></g><g id=\"text_7\"><text style=\"font-size: 11px; font-family: 'DejaVu Sans', 'Bitstream Vera Sans', 'Computer Modern Sans Serif', 'Lucida Grande', 'Verdana', 'Geneva', 'Lucid', 'Arial', 'Helvetica', 'Avant Garde', sans-serif; text-anchor: end\" x=\"33.911094\" y=\"142.768092\" transform=\"rotate(-0 33.911094 142.768092)\">0.0</text></g></g><g id=\"ytick_3\"><g id=\"line2d_8\"><g><use xlink:href=\"#m1401503f00\" x=\"40.911094\" y=\"111.880748\" style=\"stroke: #000000; stroke-width: 0.8\"/></g></g><g id=\"text_8\"><text style=\"font-size: 11px; font-family: 'DejaVu Sans', 'Bitstream Vera Sans', 'Computer Modern Sans Serif', 'Lucida Grande', 'Verdana', 'Geneva', 'Lucid', 'Arial', 'Helvetica', 'Avant Garde', sans-serif; text-anchor: end\" x=\"33.911094\" y=\"116.059459\" transform=\"rotate(-0 33.911094 116.059459)\">2.5</text></g></g><g id=\"ytick_4\"><g id=\"line2d_9\"><g><use xlink:href=\"#m1401503f00\" x=\"40.911094\" y=\"85.172115\" style=\"stroke: #000000; stroke-width: 0.8\"/></g></g><g id=\"text_9\"><text style=\"font-size: 11px; font-family: 'DejaVu Sans', 'Bitstream Vera Sans', 'Computer Modern Sans Serif', 'Lucida Grande', 'Verdana', 'Geneva', 'Lucid', 'Arial', 'Helvetica', 'Avant Garde', sans-serif; text-anchor: end\" x=\"33.911094\" y=\"89.350826\" transform=\"rotate(-0 33.911094 89.350826)\">5.0</text></g></g><g id=\"ytick_5\"><g id=\"line2d_10\"><g><use xlink:href=\"#m1401503f00\" x=\"40.911094\" y=\"58.463482\" style=\"stroke: #000000; stroke-width: 0.8\"/></g></g><g id=\"text_10\"><text style=\"font-size: 11px; font-family: 'DejaVu Sans', 'Bitstream Vera Sans', 'Computer Modern Sans Serif', 'Lucida Grande', 'Verdana', 'Geneva', 'Lucid', 'Arial', 'Helvetica', 'Avant Garde', sans-serif; text-anchor: end\" x=\"33.911094\" y=\"62.642193\" transform=\"rotate(-0 33.911094 62.642193)\">7.5</text></g></g><g id=\"ytick_6\"><g id=\"line2d_11\"><g><use xlink:href=\"#m1401503f00\" x=\"40.911094\" y=\"31.754849\" style=\"stroke: #000000; stroke-width: 0.8\"/></g></g><g id=\"text_11\"><text style=\"font-size: 11px; font-family: 'DejaVu Sans', 'Bitstream Vera Sans', 'Computer Modern Sans Serif', 'Lucida Grande', 'Verdana', 'Geneva', 'Lucid', 'Arial', 'Helvetica', 'Avant Garde', sans-serif; text-anchor: end\" x=\"33.911094\" y=\"35.93356\" transform=\"rotate(-0 33.911094 35.93356)\">10.0</text></g></g></g><g id=\"line2d_12\"><path d=\"M 53.085639 181.836 L 56.756356 173.97946 L 60.427074 166.724692 L 64.097791 160.052987 L 67.768508 153.945637 L 71.439225 148.383936 L 75.109943 143.349173 L 78.78066 138.822643 L 82.451377 134.785637 L 86.122094 131.219446 L 89.792811 128.105364 L 92.239956 126.271241 L 94.687101 124.624198 L 97.134246 123.158691 L 99.581391 121.869177 L 102.028536 120.750113 L 104.47568 119.795956 L 108.146398 118.661795 L 111.817115 117.867494 L 115.487832 117.394346 L 119.158549 117.223643 L 122.829266 117.336676 L 126.499984 117.714738 L 130.170701 118.339122 L 133.841418 119.191118 L 137.512135 120.252019 L 141.182853 121.503118 L 146.077142 123.434777 L 150.971432 125.626961 L 157.089294 128.665998 L 163.207156 131.956206 L 172.995735 137.526794 L 186.455032 145.222557 L 193.796466 149.143438 L 199.914328 152.121847 L 204.808618 154.253057 L 209.702907 156.112656 L 213.373625 157.302434 L 217.044342 158.295779 L 220.715059 159.073983 L 224.385776 159.618338 L 228.056493 159.910136 L 231.727211 159.930669 L 235.397928 159.661229 L 239.068645 159.083109 L 242.739362 158.177601 L 245.186507 157.382807 L 247.633652 156.42865 L 250.080797 155.309586 L 252.527942 154.020072 L 254.975086 152.554564 L 257.422231 150.907521 L 259.869376 149.073399 L 262.316521 147.046654 L 264.763666 144.821744 L 267.210811 142.393126 L 270.881528 138.35612 L 274.552245 133.829589 L 278.222962 128.794827 L 281.893679 123.233125 L 285.564397 117.125776 L 289.235114 110.454071 L 292.905831 103.199302 L 296.576548 95.342763 L 296.576548 95.342763 \" clip-path=\"url(#p20f2f44991)\" style=\"fill: none; stroke: #1f77b4; stroke-width: 1.5; stroke-linecap: square\"/></g><g id=\"line2d_13\"><path d=\"M 53.085639 15.516 L 57.979929 27.737562 L 62.874218 39.457726 L 67.768508 50.676493 L 72.662798 61.393863 L 77.557087 71.609835 L 82.451377 81.32441 L 87.345667 90.537588 L 92.239956 99.249368 L 97.134246 107.45975 L 102.028536 115.168735 L 106.922825 122.376323 L 111.817115 129.082513 L 115.487832 133.783114 L 119.158549 138.201679 L 122.829266 142.338207 L 126.499984 146.1927 L 130.170701 149.765157 L 133.841418 153.055577 L 137.512135 156.063962 L 141.182853 158.79031 L 144.85357 161.234622 L 148.524287 163.396899 L 152.195004 165.277139 L 155.865721 166.875343 L 159.536439 168.191511 L 163.207156 169.225644 L 166.877873 169.97774 L 170.54859 170.4478 L 174.219308 170.635824 L 177.890025 170.541812 L 181.560742 170.165764 L 185.231459 169.50768 L 188.902176 168.56756 L 192.572894 167.345403 L 196.243611 165.841211 L 199.914328 164.054983 L 203.585045 161.986719 L 207.255763 159.636418 L 210.92648 157.004082 L 214.597197 154.089709 L 218.267914 150.893301 L 221.938631 147.414856 L 225.609349 143.654376 L 229.280066 139.611859 L 232.950783 135.287306 L 236.6215 130.680718 L 240.292218 125.792093 L 245.186507 118.835204 L 250.080797 111.376917 L 254.975086 103.417234 L 259.869376 94.956152 L 264.763666 85.993673 L 269.657955 76.529797 L 274.552245 66.564524 L 279.446535 56.097853 L 284.340824 45.129785 L 289.235114 33.660319 L 294.129403 21.689456 L 296.576548 15.516 L 296.576548 15.516 \" clip-path=\"url(#p20f2f44991)\" style=\"fill: none; stroke-dasharray: 5.55,2.4; stroke-dashoffset: 0; stroke: #ff7f0e; stroke-width: 1.5\"/></g><g id=\"line2d_14\"><path d=\"M 40.911094 138.589381 L 308.751094 138.589381 \" clip-path=\"url(#p20f2f44991)\" style=\"fill: none; stroke: #808080; stroke-linecap: square\"/></g><g id=\"patch_3\"><path d=\"M 40.911094 190.152 L 40.911094 7.2 \" style=\"fill: none; stroke: #000000; stroke-width: 0.8; stroke-linejoin: miter; stroke-linecap: square\"/></g><g id=\"patch_4\"><path d=\"M 308.751094 190.152 L 308.751094 7.2 \" style=\"fill: none; stroke: #000000; stroke-width: 0.8; stroke-linejoin: miter; stroke-linecap: square\"/></g><g id=\"patch_5\"><path d=\"M 40.911094 190.152 L 308.751094 190.152 \" style=\"fill: none; stroke: #000000; stroke-width: 0.8; stroke-linejoin: miter; stroke-linecap: square\"/></g><g id=\"patch_6\"><path d=\"M 40.911094 7.2 L 308.751094 7.2 \" style=\"fill: none; stroke: #000000; stroke-width: 0.8; stroke-linejoin: miter; stroke-linecap: square\"/></g><g id=\"legend_1\"><g id=\"patch_7\"><path d=\"M 133.078359 49.441719 L 216.583828 49.441719 Q 218.783828 49.441719 218.783828 47.241719 L 218.783828 14.9 Q 218.783828 12.7 216.583828 12.7 L 133.078359 12.7 Q 130.878359 12.7 130.878359 14.9 L 130.878359 47.241719 Q 130.878359 49.441719 133.078359 49.441719 z \" style=\"fill: #ffffff; opacity: 0.8; stroke: #cccccc; stroke-linejoin: miter\"/></g><g id=\"line2d_15\"><path d=\"M 135.278359 22.048281 L 146.278359 22.048281 L 157.278359 22.048281 \" style=\"fill: none; stroke: #1f77b4; stroke-width: 1.5; stroke-linecap: square\"/></g><g id=\"text_12\"><text style=\"font-size: 11px; font-family: 'DejaVu Sans', 'Bitstream Vera Sans', 'Computer Modern Sans Serif', 'Lucida Grande', 'Verdana', 'Geneva', 'Lucid', 'Arial', 'Helvetica', 'Avant Garde', sans-serif; text-anchor: start\" x=\"166.078359\" y=\"25.898281\" transform=\"rotate(-0 166.078359 25.898281)\">función</text></g><g id=\"line2d_16\"><path d=\"M 135.278359 38.549141 L 146.278359 38.549141 L 157.278359 38.549141 \" style=\"fill: none; stroke-dasharray: 5.55,2.4; stroke-dashoffset: 0; stroke: #ff7f0e; stroke-width: 1.5\"/></g><g id=\"text_13\"><text style=\"font-size: 11px; font-family: 'DejaVu Sans', 'Bitstream Vera Sans', 'Computer Modern Sans Serif', 'Lucida Grande', 'Verdana', 'Geneva', 'Lucid', 'Arial', 'Helvetica', 'Avant Garde', sans-serif; text-anchor: start\" x=\"166.078359\" y=\"42.399141\" transform=\"rotate(-0 166.078359 42.399141)\">derivada</text></g></g></g></g><defs><clipPath id=\"p20f2f44991\"><rect x=\"40.911094\" y=\"7.2\" width=\"267.84\" height=\"182.952\"/></clipPath></defs></svg>"}}]}]}
```

Letras para pensar, números para calcular. Ese es el orden.

### 8 · Ahora tú

```{anywidget} ../widgets/taller.mjs
{"titulo": "Pruébalo tú", "etiqueta": "8 · Taller", "libreria": "SymPy", "idea": "Están las letras `x`, `y`, `s`, `v`, `t`, `a`, `C`, `C0`, `r` y `n`. Debajo de cada fórmula verás cómo la escribe Python.", "programa": "19-letras", "ejemplos": [{"nombre": "Resolver", "codigo": "sp.solve(x**2 - 5*x + 6, x)", "visto": {"sympy": "1.14.0", "valor": {"texto": "[2, 3]"}, "formula": "<math displaystyle=\"true\"><mrow><mo>[</mo><mn>2</mn><mo>,</mo><mspace width=\"0.6em\"/><mn>3</mn><mo>]</mo></mrow></math>"}}, {"nombre": "Despejar", "codigo": "ley = sp.Eq(s, v*t + a*t**2/2)\nsp.solve(ley, a)", "visto": {"sympy": "1.14.0", "valor": {"texto": "[2*(s - t*v)/t**2]"}, "formula": "<math displaystyle=\"true\"><mrow><mo>[</mo><mrow><mfrac><mrow><mrow><mn>2</mn><mo>&#8290;</mo><mi>s</mi></mrow><mo>−</mo><mrow><mn>2</mn><mo>&#8290;</mo><mi>t</mi><mo>&#8290;</mo><mi>v</mi></mrow></mrow><msup><mi>t</mi><mn>2</mn></msup></mfrac></mrow><mo>]</mo></mrow></math>"}}, {"nombre": "Derivar", "codigo": "sp.diff(x**3 * sp.sin(x), x)", "visto": {"sympy": "1.14.0", "valor": {"texto": "x**3*cos(x) + 3*x**2*sin(x)"}, "formula": "<math displaystyle=\"true\"><mrow><mrow><mrow><msup><mi>x</mi><mn>3</mn></msup><mo>&#8290;</mo><mrow><mspace width=\"0.17em\"/><mi>cos</mi><mrow><mo lspace=\"0\" rspace=\"0\">(</mo><mi>x</mi><mo lspace=\"0\" rspace=\"0\">)</mo></mrow></mrow></mrow><mo>+</mo><mrow><mn>3</mn><mo>&#8290;</mo><msup><mi>x</mi><mn>2</mn></msup><mo>&#8290;</mo><mrow><mspace width=\"0.17em\"/><mi>sin</mi><mrow><mo lspace=\"0\" rspace=\"0\">(</mo><mi>x</mi><mo lspace=\"0\" rspace=\"0\">)</mo></mrow></mrow></mrow></mrow></mrow></math>"}}, {"nombre": "Integrar", "codigo": "sp.integrate(sp.exp(-x**2), (x, -sp.oo, sp.oo))", "visto": {"sympy": "1.14.0", "valor": {"texto": "sqrt(pi)"}, "formula": "<math displaystyle=\"true\"><mrow><msqrt><mi>&pi;</mi></msqrt></mrow></math>"}}, {"nombre": "Una que no sabe", "codigo": "sp.solve(sp.cos(x) - x, x)", "visto": {"sympy": "1.14.0", "error": {"tipo": "NotImplementedError", "texto": "multiple generators [x, cos(x)]", "linea": 1}}}], "datos": "import math\nimport numpy as np\nimport sympy as sp\n\nx, y = sp.symbols('x y')\ns, v, t, a = sp.symbols('s v t a', positive=True)\nR, R1, R2 = sp.symbols('R R1 R2', positive=True)\nC, C0, r, n = sp.symbols('C C0 r n', positive=True)"}
```

`sp.oo` es infinito: dos letras o, que se parecen al símbolo.

::::{div}
:class: afondo
### 9 · ¿Son iguales?

```python
print((x + 1)**2 == x**2 + 2*x + 1)
print(sp.simplify((x + 1)**2 - (x**2 + 2*x + 1)))
```

```text
False
0
```

`==` compara **los árboles**, no los valores. Para saber si dos expresiones valen lo mismo, réstalas y simplifica. Si sale 0, son iguales. Si no sale 0, no puedes asegurar nada: `simplify` prueba recetas, y puede que no dé con la buena.

### 10 · Lo que se pierde al simplificar

```python
print(x / x)
print(sp.cancel((x**2 - 1) / (x - 1)))
```

```text
1
x + 1
```

La primera la hace sin preguntar. Pero `x/x` **no existe cuando `x` es 0**, y la segunda no existía en `x = 1`. SymPy no apunta esos huecos. En un examen, apúntalos tú.

### 11 · Para tus apuntes

```python
print(sp.latex(sp.sqrt(x) / 2))
```

```text
\frac{\sqrt{x}}{2}
```

Es la fórmula escrita en LaTeX, lista para copiar en un documento.
::::

## Conexiones

- El árbol es el mismo que dibujas al hacer un análisis de «qué operación va la última». Derivar es bajar por él aplicando la regla de cada nudo.
- Hay integrales que no se pueden escribir con las funciones de siempre. La de `e^(−x²)` es una. SymPy contesta con `erf`, que es **el nombre que se le ha puesto** a esa integral.

```{anywidget} ../widgets/hilo.mjs
{"hilos": [{"libro": "sage", "ruta": "/capitulos/exacto-aproximado", "texto": "Todo un lenguaje pensado para trabajar exacto."}, {"libro": "sage", "ruta": "/capitulos/simbolicas", "texto": "Expresiones simbólicas, con el motor de SageMath."}, {"libro": "matlab", "ruta": "/capitulos/precision", "texto": "Por qué los decimales del ordenador se equivocan un poco."}]}
```

## La grieta

```python
sp.solve(sp.cos(x) - x, x)
```

```text
NotImplementedError: multiple generators [x, cos(x)]
```

Hay un número que es igual a su propio coseno. Se ve en un dibujo: las dos curvas se cortan. Pero **no hay manera de despejarlo**, ni SymPy ni nadie.

Entonces, ¿cómo se encuentra? Es el [capítulo 20](20-scipy.md).

## Ejercicios

1. **Exacto o redondeado.** Di qué sale en cada caso: `math.sqrt(8)`, `sp.sqrt(8)`, `sp.Rational(1, 10) + sp.Rational(2, 10)`, `0.1 + 0.2`.

2. **La energía.** En `E = m·g·h + m·v²/2`, despeja la altura. Crea tú las letras.

3. **¿Dónde está el fallo?** Alguien resuelve `sp.solve(x**2 == 9, x)`, le sale `[]` y escribe «no tiene solución».

4. **El vértice.** Halla dónde está el mínimo de `x**2 - 6*x + 11` y cuánto vale ahí.

5. **¿Cuántos años?** Con un 3 % al año, ¿cuánto tarda en doblarse un dinero? Usa la fórmula del interés y pide los decimales.

::::{div}
:class: afondo
6. **La solución de más.** `sp.solve(sp.log(x) + sp.log(x - 3) - sp.log(4), x)` da una solución. A mano salen dos, 4 y −1. ¿Cuál es la buena, y por qué?

7. **Comprobar una derivada.** Una compañera dice que la derivada de `sin(x)²` es `sin(2x)`. ¿Cómo lo compruebas con SymPy?
::::

## Solucionario

1. `2.8284271247461903`, `2*sqrt(2)`, `3/10` y `0.30000000000000004`. Los de `sp` son exactos.

2. Sale `(E - m*v**2/2)/(g*m)`, escrito de otra manera:

   ```python
   E, m, g, h = sp.symbols('E m g h', positive=True)
   sp.solve(sp.Eq(E, m*g*h + m*v**2/2), h)
   ```

3. Usa `==`, que compara la escritura y da `False`. Con `sp.solve(sp.Eq(x**2, 9), x)` salen −3 y 3.

4. Donde la derivada es cero, en `x = 3`, y ahí vale 2:

   ```python
   e = x**2 - 6*x + 11
   donde = sp.solve(sp.diff(e, x), x)[0]
   print(donde, e.subs(x, donde))
   ```

5. Unos 23 años y medio:

   ```python
   anos = sp.solve(sp.Eq(2, (1 + r)**n), n)[0]
   print(anos.subs(r, 0.03).evalf(4))
   ```

::::{div}
:class: afondo
6. El 4. Con −1 habría que hacer el logaritmo de un número negativo, que no existe. Al juntar los dos logaritmos a mano se cuela esa solución. SymPy prueba las que encuentra y la descarta.

7. Restando y simplificando. Sale 0, así que tiene razón:

   ```python
   print(sp.simplify(sp.diff(sp.sin(x)**2, x) - sp.sin(2*x)))
   ```
::::
