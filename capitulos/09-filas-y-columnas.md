---
title: "Elegir filas y columnas"
subtitle: ¿Por qué hay dos formas, loc e iloc?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

:::{note} Comprobado el 26 de diciembre de 2026
Los resultados salen de pandas 3.1.2. El taller usa pandas 3.0.2, que es la que hay para el navegador. En este capítulo dan lo mismo: solo cambia una palabra en un mensaje de error.
:::

## Punto de partida

En el portal hay ocho buzones. Buscas el de una vecina y puedes preguntar de dos maneras:

- «El que pone **3.º B**».
- «El **tercero** empezando por la izquierda».

Si nadie los mueve, da igual. Si un día los recolocan, la primera sigue funcionando. La segunda te lleva al buzón de otro.

## La pregunta

En pandas también hay dos: `alumnos.loc[0]` y `alumnos.iloc[0]`. Las pruebas y sale la misma fila. ¿Para qué hay dos?

## La idea

| Quieres | Escribes | Cómo busca |
|---|---|---|
| Las filas que cumplen algo | `alumnos[condición]` | Pregunta a todas |
| Las filas con esa etiqueta | `alumnos.loc[…]` | Por lo que pone |
| Las filas de ese sitio | `alumnos.iloc[…]` | Contando desde arriba |

Casi siempre querrás la primera o la segunda. `iloc` sirve cuando importa el puesto: «los tres primeros», «el último».

## Construcción

### 1 · Primero, a mano

Los que tienen al menos un 7, con una lista de fichas:

```python
fichas = [('Lucía', 8.5), ('Marc', 6.0), ('Aisha', 9.2), ('Pau', 4.8)]
print([f for f in fichas if f[1] >= 7])
```

```text
[('Lucía', 8.5), ('Aisha', 9.2)]
```

El `f[1]` no dice nada: hay que acordarse de que el 1 es la nota. En una tabla se pide por su nombre.

### 2 · Las que cumplen una condición

```{anywidget} ../widgets/tabla.mjs
{"titulo": "Una pregunta para cada fila", "etiqueta": "2 · Con una condición", "idea": "La máscara del capítulo 5, puesta sobre una tabla.", "variantes": [{"nombre": "Una condición", "codigo": "alumnos[alumnos['nota'] >= 7]", "pide": [{"b": [{"e": "alumnos", "cols": ["nota"]}, "→", {"e": "alumnos['nota'] >= 7", "n": "alumnos['nota'] >= 7", "filas": "alumnos['nota'] >= 7", "c": "ok"}], "t": "Dentro del corchete se pregunta a toda la columna. Salen ocho respuestas, una por alumno."}, {"b": [{"e": "alumnos", "apaga": "~(alumnos['nota'] >= 7)"}], "t": "La máscara se pone sobre la tabla. Se quedan las filas con `True`."}, {"b": [{"e": "alumnos[alumnos['nota'] >= 7]", "n": ""}], "t": "Tres filas, con todas sus columnas y **con su etiqueta de siempre**: 0, 2 y 4."}], "escenas": [{"b": [{"k": "tabla", "n": "alumnos", "s": "8 × 5", "ix": "", "cols": ["nombre", "edad", "ciudad", "grupo", "nota"], "num": [false, true, false, false, true], "f": [["0", "Lucía", "17", "Barcelona", "2A", "8.5"], ["1", "Marc", "18", "Badalona", "2A", "6.0"], ["2", "Aisha", "17", "Barcelona", "2B", "9.2"], ["3", "Pau", "19", "Sabadell", "2B", "4.8"], ["4", "Elena", "18", "NaN", "2A", "7.1"], ["5", "Hugo", "17", "Terrassa", "2B", "5.5"], ["6", "Nora", "18", "Barcelona", "2A", "NaN"], ["7", "Iker", "20", "Badalona", "2B", "6.7"]], "rc": [4]}, "→", {"k": "tabla", "n": "alumnos['nota'] >= 7", "s": "8 filas", "ix": "", "cols": ["nota"], "num": [true], "f": [["0", "True"], ["1", "False"], ["2", "True"], ["3", "False"], ["4", "True"], ["5", "False"], ["6", "False"], ["7", "False"]], "serie": 1, "filas": [0, 2, 4], "c": "ok"}], "t": "Dentro del corchete se pregunta a toda la columna. Salen ocho respuestas, una por alumno."}, {"b": [{"k": "tabla", "n": "alumnos", "s": "8 × 5", "ix": "", "cols": ["nombre", "edad", "ciudad", "grupo", "nota"], "num": [false, true, false, false, true], "f": [["0", "Lucía", "17", "Barcelona", "2A", "8.5"], ["1", "Marc", "18", "Badalona", "2A", "6.0"], ["2", "Aisha", "17", "Barcelona", "2B", "9.2"], ["3", "Pau", "19", "Sabadell", "2B", "4.8"], ["4", "Elena", "18", "NaN", "2A", "7.1"], ["5", "Hugo", "17", "Terrassa", "2B", "5.5"], ["6", "Nora", "18", "Barcelona", "2A", "NaN"], ["7", "Iker", "20", "Badalona", "2B", "6.7"]], "apaga": [1, 3, 5, 6, 7]}], "t": "La máscara se pone sobre la tabla. Se quedan las filas con `True`."}, {"b": [{"k": "tabla", "n": "", "s": "3 × 5", "ix": "", "cols": ["nombre", "edad", "ciudad", "grupo", "nota"], "num": [false, true, false, false, true], "f": [["0", "Lucía", "17", "Barcelona", "2A", "8.5"], ["2", "Aisha", "17", "Barcelona", "2B", "9.2"], ["4", "Elena", "18", "NaN", "2A", "7.1"]]}], "t": "Tres filas, con todas sus columnas y **con su etiqueta de siempre**: 0, 2 y 4."}]}, {"nombre": "Dos a la vez", "codigo": "alumnos[(alumnos['nota'] >= 6) & (alumnos['grupo'] == '2B')]", "pide": [{"b": [{"e": "alumnos", "cols": ["grupo", "nota"]}], "t": "Con al menos un 6, **y** del 2B. Como en NumPy: `&`, y cada condición entre paréntesis."}, {"b": [{"e": "alumnos[(alumnos['nota'] >= 6) & (alumnos['grupo'] == '2B')]", "n": ""}], "t": "Aisha e Iker."}], "escenas": [{"b": [{"k": "tabla", "n": "alumnos", "s": "8 × 5", "ix": "", "cols": ["nombre", "edad", "ciudad", "grupo", "nota"], "num": [false, true, false, false, true], "f": [["0", "Lucía", "17", "Barcelona", "2A", "8.5"], ["1", "Marc", "18", "Badalona", "2A", "6.0"], ["2", "Aisha", "17", "Barcelona", "2B", "9.2"], ["3", "Pau", "19", "Sabadell", "2B", "4.8"], ["4", "Elena", "18", "NaN", "2A", "7.1"], ["5", "Hugo", "17", "Terrassa", "2B", "5.5"], ["6", "Nora", "18", "Barcelona", "2A", "NaN"], ["7", "Iker", "20", "Badalona", "2B", "6.7"]], "rc": [3, 4]}], "t": "Con al menos un 6, **y** del 2B. Como en NumPy: `&`, y cada condición entre paréntesis."}, {"b": [{"k": "tabla", "n": "", "s": "2 × 5", "ix": "", "cols": ["nombre", "edad", "ciudad", "grupo", "nota"], "num": [false, true, false, false, true], "f": [["2", "Aisha", "17", "Barcelona", "2B", "9.2"], ["7", "Iker", "20", "Badalona", "2B", "6.7"]]}], "t": "Aisha e Iker."}]}, {"nombre": "Una de varias", "codigo": "alumnos[alumnos['ciudad'].isin(['Sabadell', 'Terrassa'])]", "pide": [{"b": [{"e": "alumnos", "cols": ["ciudad"]}], "t": "`isin` pregunta si el valor está en una lista. Ahorra una cadena de `|`."}, {"b": [{"e": "alumnos[alumnos['ciudad'].isin(['Sabadell', 'Terrassa'])]", "n": ""}], "t": "Pau y Hugo."}], "escenas": [{"b": [{"k": "tabla", "n": "alumnos", "s": "8 × 5", "ix": "", "cols": ["nombre", "edad", "ciudad", "grupo", "nota"], "num": [false, true, false, false, true], "f": [["0", "Lucía", "17", "Barcelona", "2A", "8.5"], ["1", "Marc", "18", "Badalona", "2A", "6.0"], ["2", "Aisha", "17", "Barcelona", "2B", "9.2"], ["3", "Pau", "19", "Sabadell", "2B", "4.8"], ["4", "Elena", "18", "NaN", "2A", "7.1"], ["5", "Hugo", "17", "Terrassa", "2B", "5.5"], ["6", "Nora", "18", "Barcelona", "2A", "NaN"], ["7", "Iker", "20", "Badalona", "2B", "6.7"]], "rc": [2]}], "t": "`isin` pregunta si el valor está en una lista. Ahorra una cadena de `|`."}, {"b": [{"k": "tabla", "n": "", "s": "2 × 5", "ix": "", "cols": ["nombre", "edad", "ciudad", "grupo", "nota"], "num": [false, true, false, false, true], "f": [["3", "Pau", "19", "Sabadell", "2B", "4.8"], ["5", "Hugo", "17", "Terrassa", "2B", "5.5"]]}], "t": "Pau y Hugo."}]}]}
```

Se lee «alumnos, **donde** la nota de alumnos sea al menos 7». Con `and` da error, por lo mismo que en el [capítulo 5](05-mascaras.md).

### 3 · Por la etiqueta o por el sitio

Con la tabla recién creada, la etiqueta 0 está en el sitio 0. Por eso parecen iguales. Vamos a ordenarla por nota y a llamarla `orden`.

:::{tip} Predice
¿A quién da `orden.loc[0]`? ¿Y `orden.iloc[0]`?
:::

```{anywidget} ../widgets/tabla.mjs
{"titulo": "La 0 y la primera", "etiqueta": "3 · loc e iloc", "idea": "La tabla está ordenada por nota. Antes del segundo paso, busca la respuesta con el dedo.", "programa": "09-orden", "variantes": [{"codigo": "orden.loc[0]", "pide": [{"b": [{"e": "orden", "ind": 1}], "t": "`loc` mira **las etiquetas**. Busca la que pone 0."}, {"b": [{"e": "orden", "filas": "orden.index == 0"}, "→", {"e": "orden.loc[0]"}], "t": "Lucía, que está en segundo lugar. Da igual dónde esté: `loc` la busca por su etiqueta."}], "escenas": [{"b": [{"k": "tabla", "n": "orden", "s": "8 × 2", "ix": "", "cols": ["nombre", "nota"], "num": [false, true], "f": [["2", "Aisha", "9.2"], ["0", "Lucía", "8.5"], ["4", "Elena", "7.1"], ["7", "Iker", "6.7"], ["1", "Marc", "6.0"], ["5", "Hugo", "5.5"], ["3", "Pau", "4.8"], ["6", "Nora", "NaN"]], "ind": 1}], "t": "`loc` mira **las etiquetas**. Busca la que pone 0."}, {"b": [{"k": "tabla", "n": "orden", "s": "8 × 2", "ix": "", "cols": ["nombre", "nota"], "num": [false, true], "f": [["2", "Aisha", "9.2"], ["0", "Lucía", "8.5"], ["4", "Elena", "7.1"], ["7", "Iker", "6.7"], ["1", "Marc", "6.0"], ["5", "Hugo", "5.5"], ["3", "Pau", "4.8"], ["6", "Nora", "NaN"]], "filas": [1]}, "→", {"k": "tabla", "n": "orden.loc[0]", "s": "una fila, de pie", "ix": "", "cols": ["0"], "num": [false], "f": [["nombre", "Lucía"], ["nota", "8.5"]], "serie": 1}], "t": "Lucía, que está en segundo lugar. Da igual dónde esté: `loc` la busca por su etiqueta."}]}, {"codigo": "orden.iloc[0]", "pide": [{"b": [{"e": "orden"}], "t": "`iloc` cuenta **sitios**, desde 0, y no mira las etiquetas. La `i` es de *integer*, entero."}, {"b": [{"e": "orden", "filas": "[i == 0 for i in range(8)]"}, "→", {"e": "orden.iloc[0]"}], "t": "Aisha, que es la primera. Tiene la etiqueta 2, y a `iloc` no le importa."}], "escenas": [{"b": [{"k": "tabla", "n": "orden", "s": "8 × 2", "ix": "", "cols": ["nombre", "nota"], "num": [false, true], "f": [["2", "Aisha", "9.2"], ["0", "Lucía", "8.5"], ["4", "Elena", "7.1"], ["7", "Iker", "6.7"], ["1", "Marc", "6.0"], ["5", "Hugo", "5.5"], ["3", "Pau", "4.8"], ["6", "Nora", "NaN"]]}], "t": "`iloc` cuenta **sitios**, desde 0, y no mira las etiquetas. La `i` es de *integer*, entero."}, {"b": [{"k": "tabla", "n": "orden", "s": "8 × 2", "ix": "", "cols": ["nombre", "nota"], "num": [false, true], "f": [["2", "Aisha", "9.2"], ["0", "Lucía", "8.5"], ["4", "Elena", "7.1"], ["7", "Iker", "6.7"], ["1", "Marc", "6.0"], ["5", "Hugo", "5.5"], ["3", "Pau", "4.8"], ["6", "Nora", "NaN"]], "filas": [0]}, "→", {"k": "tabla", "n": "orden.iloc[0]", "s": "una fila, de pie", "ix": "", "cols": ["2"], "num": [false], "f": [["nombre", "Aisha"], ["nota", "9.2"]], "serie": 1}], "t": "Aisha, que es la primera. Tiene la etiqueta 2, y a `iloc` no le importa."}]}, {"codigo": "orden.iloc[-1]", "pide": [{"b": [{"e": "orden"}], "t": "Con sitios se puede contar desde el final, como en una lista."}, {"b": [{"e": "orden", "filas": "[i == 7 for i in range(8)]"}, "→", {"e": "orden.iloc[-1]"}], "t": "Nora, la última. Con `loc[-1]` habría un `KeyError`: nadie tiene la etiqueta −1."}], "escenas": [{"b": [{"k": "tabla", "n": "orden", "s": "8 × 2", "ix": "", "cols": ["nombre", "nota"], "num": [false, true], "f": [["2", "Aisha", "9.2"], ["0", "Lucía", "8.5"], ["4", "Elena", "7.1"], ["7", "Iker", "6.7"], ["1", "Marc", "6.0"], ["5", "Hugo", "5.5"], ["3", "Pau", "4.8"], ["6", "Nora", "NaN"]]}], "t": "Con sitios se puede contar desde el final, como en una lista."}, {"b": [{"k": "tabla", "n": "orden", "s": "8 × 2", "ix": "", "cols": ["nombre", "nota"], "num": [false, true], "f": [["2", "Aisha", "9.2"], ["0", "Lucía", "8.5"], ["4", "Elena", "7.1"], ["7", "Iker", "6.7"], ["1", "Marc", "6.0"], ["5", "Hugo", "5.5"], ["3", "Pau", "4.8"], ["6", "Nora", "NaN"]], "filas": [7]}, "→", {"k": "tabla", "n": "orden.iloc[-1]", "s": "una fila, de pie", "ix": "", "cols": ["6"], "num": [false], "f": [["nombre", "Nora"], ["nota", "NaN"]], "serie": 1}], "t": "Nora, la última. Con `loc[-1]` habría un `KeyError`: nadie tiene la etiqueta −1."}]}]}
```

Al ordenar o al filtrar, las etiquetas dejan de ir seguidas. Ahí se separan los dos.

### 4 · El del final

:::{tip} Predice
`alumnos.loc[0:2]` y `alumnos.iloc[0:2]`. ¿Cuántas filas da cada una?
:::

```{anywidget} ../widgets/tabla.mjs
{"titulo": "¿Entra el del final?", "etiqueta": "4 · Del 0 al 2", "idea": "Los mismos dos números, 0 y 2. Cuenta las filas que salen.", "variantes": [{"codigo": "alumnos.loc[0:2]", "pide": [{"b": [{"e": "alumnos", "filas": "alumnos.index <= 2"}], "t": "Desde la etiqueta 0 **hasta la 2, incluida**."}, {"b": [{"e": "alumnos.loc[0:2]", "c": "ok"}], "t": "Tres filas. Con etiquetas no se podría decir «una menos»: si fueran nombres, ¿cuál es el de antes de Pau?"}], "escenas": [{"b": [{"k": "tabla", "n": "alumnos", "s": "8 × 5", "ix": "", "cols": ["nombre", "edad", "ciudad", "grupo", "nota"], "num": [false, true, false, false, true], "f": [["0", "Lucía", "17", "Barcelona", "2A", "8.5"], ["1", "Marc", "18", "Badalona", "2A", "6.0"], ["2", "Aisha", "17", "Barcelona", "2B", "9.2"], ["3", "Pau", "19", "Sabadell", "2B", "4.8"], ["4", "Elena", "18", "NaN", "2A", "7.1"], ["5", "Hugo", "17", "Terrassa", "2B", "5.5"], ["6", "Nora", "18", "Barcelona", "2A", "NaN"], ["7", "Iker", "20", "Badalona", "2B", "6.7"]], "filas": [0, 1, 2]}], "t": "Desde la etiqueta 0 **hasta la 2, incluida**."}, {"b": [{"k": "tabla", "n": "alumnos.loc[0:2]", "s": "3 × 5", "ix": "", "cols": ["nombre", "edad", "ciudad", "grupo", "nota"], "num": [false, true, false, false, true], "f": [["0", "Lucía", "17", "Barcelona", "2A", "8.5"], ["1", "Marc", "18", "Badalona", "2A", "6.0"], ["2", "Aisha", "17", "Barcelona", "2B", "9.2"]], "c": "ok"}], "t": "Tres filas. Con etiquetas no se podría decir «una menos»: si fueran nombres, ¿cuál es el de antes de Pau?"}]}, {"codigo": "alumnos.iloc[0:2]", "pide": [{"b": [{"e": "alumnos", "filas": "alumnos.index < 2"}], "t": "Desde el sitio 0 hasta el 2, **sin contarlo**. Es lo de siempre en Python."}, {"b": [{"e": "alumnos.iloc[0:2]", "c": "ok"}], "t": "Dos filas."}], "escenas": [{"b": [{"k": "tabla", "n": "alumnos", "s": "8 × 5", "ix": "", "cols": ["nombre", "edad", "ciudad", "grupo", "nota"], "num": [false, true, false, false, true], "f": [["0", "Lucía", "17", "Barcelona", "2A", "8.5"], ["1", "Marc", "18", "Badalona", "2A", "6.0"], ["2", "Aisha", "17", "Barcelona", "2B", "9.2"], ["3", "Pau", "19", "Sabadell", "2B", "4.8"], ["4", "Elena", "18", "NaN", "2A", "7.1"], ["5", "Hugo", "17", "Terrassa", "2B", "5.5"], ["6", "Nora", "18", "Barcelona", "2A", "NaN"], ["7", "Iker", "20", "Badalona", "2B", "6.7"]], "filas": [0, 1]}], "t": "Desde el sitio 0 hasta el 2, **sin contarlo**. Es lo de siempre en Python."}, {"b": [{"k": "tabla", "n": "alumnos.iloc[0:2]", "s": "2 × 5", "ix": "", "cols": ["nombre", "edad", "ciudad", "grupo", "nota"], "num": [false, true, false, false, true], "f": [["0", "Lucía", "17", "Barcelona", "2A", "8.5"], ["1", "Marc", "18", "Badalona", "2A", "6.0"]], "c": "ok"}], "t": "Dos filas."}]}]}
```

Es la única cosa de este capítulo que hay que aprenderse: **`loc` incluye el final; `iloc`, no**.

### 5 · Filas y columnas a la vez

```{anywidget} ../widgets/tabla.mjs
{"titulo": "Filas y columnas de una vez", "etiqueta": "5 · Las dos cosas", "idea": "Primero las filas, después las columnas, con una coma en medio.", "variantes": [{"nombre": "Condición y columnas", "codigo": "alumnos.loc[alumnos['ciudad'] == 'Barcelona', ['nombre', 'nota']]", "pide": [{"b": [{"e": "alumnos", "apaga": "~(alumnos['ciudad'] == 'Barcelona')", "cols": ["nombre", "nota"]}], "t": "A la izquierda de la coma, qué filas. A la derecha, qué columnas."}, {"b": [{"e": "alumnos.loc[alumnos['ciudad'] == 'Barcelona', ['nombre', 'nota']]", "n": "", "c": "ok", "cols": ["nombre", "nota"]}], "t": "Justo el cruce."}], "escenas": [{"b": [{"k": "tabla", "n": "alumnos", "s": "8 × 5", "ix": "", "cols": ["nombre", "edad", "ciudad", "grupo", "nota"], "num": [false, true, false, false, true], "f": [["0", "Lucía", "17", "Barcelona", "2A", "8.5"], ["1", "Marc", "18", "Badalona", "2A", "6.0"], ["2", "Aisha", "17", "Barcelona", "2B", "9.2"], ["3", "Pau", "19", "Sabadell", "2B", "4.8"], ["4", "Elena", "18", "NaN", "2A", "7.1"], ["5", "Hugo", "17", "Terrassa", "2B", "5.5"], ["6", "Nora", "18", "Barcelona", "2A", "NaN"], ["7", "Iker", "20", "Badalona", "2B", "6.7"]], "apaga": [1, 3, 4, 5, 7], "rc": [0, 4]}], "t": "A la izquierda de la coma, qué filas. A la derecha, qué columnas."}, {"b": [{"k": "tabla", "n": "", "s": "3 × 2", "ix": "", "cols": ["nombre", "nota"], "num": [false, true], "f": [["0", "Lucía", "8.5"], ["2", "Aisha", "9.2"], ["6", "Nora", "NaN"]], "rc": [0, 1], "c": "ok"}], "t": "Justo el cruce."}]}, {"nombre": "Con nombres de etiqueta", "codigo": "por_nombre = alumnos.set_index('nombre')\npor_nombre.loc['Pau', 'nota']", "pide": [{"b": [{"antes": 1, "e": "alumnos.set_index('nombre')", "n": "por_nombre", "ind": 1}], "t": "`set_index` pone una columna de etiqueta. Ahora cada fila se llama como su alumno."}, {"b": [{"e": "alumnos.set_index('nombre')", "n": "por_nombre", "cel": "[(3, 'nota')]"}, "→", {"e": "alumnos.set_index('nombre').loc['Pau', 'nota']", "n": "la nota de Pau"}], "t": "Una etiqueta de fila y una de columna: una sola casilla. **Se lee casi como se dice.**"}], "escenas": [{"b": [{"k": "tabla", "n": "por_nombre", "s": "8 × 4", "ix": "nombre", "cols": ["edad", "ciudad", "grupo", "nota"], "num": [true, false, false, true], "f": [["Lucía", "17", "Barcelona", "2A", "8.5"], ["Marc", "18", "Badalona", "2A", "6.0"], ["Aisha", "17", "Barcelona", "2B", "9.2"], ["Pau", "19", "Sabadell", "2B", "4.8"], ["Elena", "18", "NaN", "2A", "7.1"], ["Hugo", "17", "Terrassa", "2B", "5.5"], ["Nora", "18", "Barcelona", "2A", "NaN"], ["Iker", "20", "Badalona", "2B", "6.7"]], "ind": 1}], "t": "`set_index` pone una columna de etiqueta. Ahora cada fila se llama como su alumno."}, {"b": [{"k": "tabla", "n": "por_nombre", "s": "8 × 4", "ix": "nombre", "cols": ["edad", "ciudad", "grupo", "nota"], "num": [true, false, false, true], "f": [["Lucía", "17", "Barcelona", "2A", "8.5"], ["Marc", "18", "Badalona", "2A", "6.0"], ["Aisha", "17", "Barcelona", "2B", "9.2"], ["Pau", "19", "Sabadell", "2B", "4.8"], ["Elena", "18", "NaN", "2A", "7.1"], ["Hugo", "17", "Terrassa", "2B", "5.5"], ["Nora", "18", "Barcelona", "2A", "NaN"], ["Iker", "20", "Badalona", "2B", "6.7"]], "cel": [[3, 3]]}, "→", {"k": "valor", "n": "la nota de Pau", "v": "4.8"}], "t": "Una etiqueta de fila y una de columna: una sola casilla. **Se lee casi como se dice.**"}]}]}
```

Esta forma, `loc[filas, columnas]`, es la más útil del capítulo. En el siguiente verás que es también la única segura para **cambiar** algo.

### 6 · ¿Qué uso?

| La pregunta | Escribes |
|---|---|
| Una columna | `alumnos['nota']` |
| Los de Barcelona | `alumnos[alumnos['ciudad'] == 'Barcelona']` |
| La nota de los de Barcelona | `alumnos.loc[alumnos['ciudad'] == 'Barcelona', 'nota']` |
| Los tres primeros de la clase | `orden.iloc[:3]` |

### 7 · Ahora tú

```{anywidget} ../widgets/taller.mjs
{"titulo": "Pruébalo tú", "etiqueta": "7 · Taller", "idea": "Tienes `alumnos` y `orden`, que es la tabla ordenada por nota.", "ejemplos": [{"nombre": "Los del 2A", "codigo": "alumnos[alumnos['grupo'] == '2A']", "visto": {"pandas": "3.1.2", "valor": {"indice": [""], "columnas": ["nombre", "edad", "ciudad", "grupo", "nota"], "num": [false, true, false, false, true], "filas": [["0", "Lucía", "17", "Barcelona", "2A", "8.5"], ["1", "Marc", "18", "Badalona", "2A", "6.0"], ["4", "Elena", "18", "NaN", "2A", "7.1"], ["6", "Nora", "18", "Barcelona", "2A", "NaN"]], "total": 4}}}, {"nombre": "Los tres primeros de la clase", "codigo": "orden.iloc[:3]", "visto": {"pandas": "3.1.2", "valor": {"indice": [""], "columnas": ["nombre", "nota"], "num": [false, true], "filas": [["2", "Aisha", "9.2"], ["0", "Lucía", "8.5"], ["4", "Elena", "7.1"]], "total": 3}}}, {"nombre": "¿Quién tiene la mejor nota?", "codigo": "alumnos.loc[alumnos['nota'].idxmax(), 'nombre']", "visto": {"pandas": "3.1.2", "valor": {"texto": "'Aisha'"}}}, {"nombre": "De la etiqueta 0 a la 1", "codigo": "orden.loc[0:1]", "visto": {"pandas": "3.1.2", "valor": {"indice": [""], "columnas": ["nombre", "nota"], "num": [false, true], "filas": [["0", "Lucía", "8.5"], ["4", "Elena", "7.1"], ["7", "Iker", "6.7"], ["1", "Marc", "6.0"]], "total": 4}}}, {"nombre": "Con and, que falla", "codigo": "alumnos[alumnos['nota'] >= 6 and alumnos['grupo'] == '2B']", "visto": {"pandas": "3.1.2", "error": {"tipo": "ValueError", "texto": "The truth value of a Series is ambiguous. Use a.empty, a.item(), a.any() or a.all().", "linea": 1}}}], "programa": "09-orden", "datos": "import pandas as pd\n\nalumnos = pd.DataFrame({\n    'nombre': ['Lucía', 'Marc', 'Aisha', 'Pau', 'Elena', 'Hugo', 'Nora', 'Iker'],\n    'edad': [17, 18, 17, 19, 18, 17, 18, 20],\n    'ciudad': ['Barcelona', 'Badalona', 'Barcelona', 'Sabadell', None, 'Terrassa', 'Barcelona', 'Badalona'],\n    'grupo': ['2A', '2A', '2B', '2B', '2A', '2B', '2A', '2B'],\n    'nota': [8.5, 6.0, 9.2, 4.8, 7.1, 5.5, None, 6.7],\n})\n\norden = alumnos.sort_values('nota', ascending=False)[['nombre', 'nota']]"}
```

El cuarto tiene truco: ¿por qué salen cuatro filas?

::::{div}
:class: afondo
### 8 · De una etiqueta a otra

`orden.loc[0:1]` no da dos filas, sino cuatro: 0, 4, 7 y 1. Va **desde donde está el 0 hasta donde está el 1**, con todo lo que haya en medio.

Y si la primera etiqueta está más abajo que la segunda, sale una tabla vacía, sin error:

```python
orden = alumnos.sort_values('nota', ascending=False)
print(len(orden.loc[0:2]))
```

```text
0
```

El 2 está encima del 0, así que de camino no hay nadie. Si después de ordenar quieres etiquetas seguidas otra vez, está `reset_index(drop=True)`.

### 9 · Escribir menos

`query` recibe la condición como un texto, sin repetir el nombre de la tabla:

```python
print(alumnos.query("nota >= 6 and grupo == '2B'")['nombre'].tolist())
```

```text
['Aisha', 'Iker']
```

Aquí sí se escribe `and`. Es cómodo para condiciones largas. A cambio, tu editor no te avisa si escribes mal una columna.
::::

## Conexiones

- `alumnos.loc[condición, columnas]` es el `SELECT columnas … WHERE condición` de SQL.
- En una matriz solo hay sitios. Las etiquetas son lo que añade la tabla.

```{anywidget} ../widgets/hilo.mjs
{"hilos": [{"libro": "sql", "ruta": "/capitulos/where", "texto": "`SELECT` para las columnas y `WHERE` para las filas."}, {"libro": "r", "ruta": "/capitulos/indices-filtros", "texto": "Corchetes para todo, contando desde 1."}, {"libro": "julia", "ruta": "/capitulos/tablas", "texto": "Las mismas dos ideas, con `df[filas, columnas]`."}]}
```

## La grieta

Nora hace por fin el examen y saca un 5. Sabes encontrarla, así que escribes:

```python
alumnos[alumnos['nombre'] == 'Nora']['nota'] = 5
```

Miras la tabla y sigue sin nota. ¿Por qué no ha cambiado? Es el [capítulo 10](10-cambiar.md).

## Ejercicios

1. **Los de 18.** Saca el nombre y la ciudad de los que tienen 18 años.

2. **¿Cuál es?** En la tabla `orden`, ¿quién es `orden.loc[3]`? ¿Y `orden.iloc[3]`?

3. **Cuenta las filas.** Sin ejecutar: `alumnos.loc[2:5]`, `alumnos.iloc[2:5]` y `alumnos.iloc[-2:]`.

4. **¿Dónde está el fallo?** `alumnos[alumnos['nota'] >= 6 & alumnos['nota'] < 9]` no funciona. ¿Qué falta?

5. **El que ya no está.** Filtras `b = alumnos[alumnos['grupo'] == '2B']` y después pides `b.loc[0]`. ¿Qué pasa? ¿Cómo pides la primera fila de `b`?

::::{div}
:class: afondo
6. **El segundo mejor.** Escribe, en una línea, el nombre de quien tiene la segunda nota más alta.

7. **Todos menos algunos.** ¿Cómo sacas a los que no son ni de Sabadell ni de Terrassa? ¿Está Elena, que no tiene ciudad?
::::

## Solucionario

1. `alumnos.loc[alumnos['edad'] == 18, ['nombre', 'ciudad']]`. Son Marc, Elena y Nora.

2. Pau, que tiene la etiqueta 3. Y en el sitio 3 está Iker, el cuarto.

3. Cuatro (2, 3, 4 y 5), tres (2, 3 y 4) y dos.

4. Los paréntesis: `alumnos[(alumnos['nota'] >= 6) & (alumnos['nota'] < 9)]`.

5. Da `KeyError: 0`. La etiqueta 0 es de Lucía, que es del 2A y no ha pasado el filtro. La primera fila de `b` es `b.iloc[0]`: Aisha.

::::{div}
:class: afondo
6. `alumnos.sort_values('nota', ascending=False).iloc[1]['nombre']`. Es Lucía.

7. Con `~`, que da la vuelta: `alumnos[~alumnos['ciudad'].isin(['Sabadell', 'Terrassa'])]`. Salen seis, y Elena está. Un hueco no está en la lista, así que al darle la vuelta entra.
::::
