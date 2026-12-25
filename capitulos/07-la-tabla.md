---
title: "La tabla"
subtitle: ¿Qué gana frente a una lista de diccionarios?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

:::{note} Comprobado el 26 de diciembre de 2026
Los resultados salen de pandas 3.1.2. El taller usa pandas 3.0.2, que es la que hay para el navegador. En este capítulo dan lo mismo.
:::

## Punto de partida

En secretaría, cada alumno tenía su ficha de cartón. En todas ponía lo mismo: «Nombre», «Edad», «Nota».

Para saber la nota media había que sacar las fichas una a una. Con una **hoja de cuadros** se ve de un vistazo: los nombres de los datos, arriba y una sola vez. Debajo, un alumno por línea.

## La pregunta

Python ya sabe guardar fichas: una lista de diccionarios. ¿Para qué hace falta una tabla?

## La idea

La tabla de pandas se llama **DataFrame**. Tiene tres piezas:

| Pieza | Qué es | En la hoja de secretaría |
|---|---|---|
| Columnas | Una por pregunta, con un solo tipo | «Nota», con sus notas debajo |
| Filas | Una por alumno | Una línea |
| Etiquetas | El nombre de cada fila | El número de la izquierda |

Una lista de diccionarios guarda **alumnos**. Una tabla guarda **columnas**. Por eso se le puede preguntar a una columna entera.

## Construcción

### 1 · Primero, a mano

```python
fichas = [{'nombre': 'Lucía', 'nota': 8.5},
          {'nombre': 'Marc', 'nota': 6.0},
          {'nombre': 'Nora', 'nota': None}]
suma, cuantas = 0, 0
for f in fichas:
    if f['nota'] is not None:
        suma += f['nota']
        cuantas += 1
print(suma / cuantas)
```

```text
7.25
```

Funciona. Pero para una media hacen falta un bucle, un `if` y dos contadores. Y para la siguiente pregunta, otra vez lo mismo.

### 2 · Qué tiene dentro

pandas se importa casi siempre con el nombre corto `pd`. La tabla se crea con un diccionario: **cada clave es una columna**.

```python
import pandas as pd

alumnos = pd.DataFrame({
    'nombre': ['Lucía', 'Marc', 'Aisha'],
    'nota': [8.5, 6.0, 9.2],
})
```

La del libro tiene ocho alumnos y cinco columnas:

```{anywidget} ../widgets/tabla.mjs
{"titulo": "La tabla, por partes", "etiqueta": "2 · Qué tiene dentro", "idea": "La misma tabla tres veces. En cada paso, fíjate en una cosa.", "variantes": [{"codigo": "alumnos", "pide": [{"b": [{"e": "alumnos"}], "t": "Ocho filas y cinco columnas. **Una fila es un alumno, y una columna es una pregunta.** Los nombres de los datos se escriben una sola vez."}, {"b": [{"e": "alumnos", "dt": 1}], "t": "Cada columna tiene **un solo tipo**, como un array de NumPy: `str` es texto, `int64` son enteros y `float64`, decimales."}, {"b": [{"e": "alumnos", "ind": 1}], "t": "Los números de la izquierda no son un dato. Son **etiquetas**, una por fila, y pandas los llama *índice*. Los ha puesto él, desde 0."}], "escenas": [{"b": [{"k": "tabla", "n": "alumnos", "s": "8 × 5", "ix": "", "cols": ["nombre", "edad", "ciudad", "grupo", "nota"], "num": [false, true, false, false, true], "f": [["0", "Lucía", "17", "Barcelona", "2A", "8.5"], ["1", "Marc", "18", "Badalona", "2A", "6.0"], ["2", "Aisha", "17", "Barcelona", "2B", "9.2"], ["3", "Pau", "19", "Sabadell", "2B", "4.8"], ["4", "Elena", "18", "NaN", "2A", "7.1"], ["5", "Hugo", "17", "Terrassa", "2B", "5.5"], ["6", "Nora", "18", "Barcelona", "2A", "NaN"], ["7", "Iker", "20", "Badalona", "2B", "6.7"]]}], "t": "Ocho filas y cinco columnas. **Una fila es un alumno, y una columna es una pregunta.** Los nombres de los datos se escriben una sola vez."}, {"b": [{"k": "tabla", "n": "alumnos", "s": "8 × 5", "ix": "", "cols": ["nombre", "edad", "ciudad", "grupo", "nota"], "num": [false, true, false, false, true], "f": [["0", "Lucía", "17", "Barcelona", "2A", "8.5"], ["1", "Marc", "18", "Badalona", "2A", "6.0"], ["2", "Aisha", "17", "Barcelona", "2B", "9.2"], ["3", "Pau", "19", "Sabadell", "2B", "4.8"], ["4", "Elena", "18", "NaN", "2A", "7.1"], ["5", "Hugo", "17", "Terrassa", "2B", "5.5"], ["6", "Nora", "18", "Barcelona", "2A", "NaN"], ["7", "Iker", "20", "Badalona", "2B", "6.7"]], "dt": ["str", "int64", "str", "str", "float64"]}], "t": "Cada columna tiene **un solo tipo**, como un array de NumPy: `str` es texto, `int64` son enteros y `float64`, decimales."}, {"b": [{"k": "tabla", "n": "alumnos", "s": "8 × 5", "ix": "", "cols": ["nombre", "edad", "ciudad", "grupo", "nota"], "num": [false, true, false, false, true], "f": [["0", "Lucía", "17", "Barcelona", "2A", "8.5"], ["1", "Marc", "18", "Badalona", "2A", "6.0"], ["2", "Aisha", "17", "Barcelona", "2B", "9.2"], ["3", "Pau", "19", "Sabadell", "2B", "4.8"], ["4", "Elena", "18", "NaN", "2A", "7.1"], ["5", "Hugo", "17", "Terrassa", "2B", "5.5"], ["6", "Nora", "18", "Barcelona", "2A", "NaN"], ["7", "Iker", "20", "Badalona", "2B", "6.7"]], "ind": 1}], "t": "Los números de la izquierda no son un dato. Son **etiquetas**, una por fila, y pandas los llama *índice*. Los ha puesto él, desde 0."}]}]}
```

Si tienes pandas 2, donde aquí pone `str` verás `object`. Quiere decir lo mismo: texto.

### 3 · Lo primero, mirar

Con ocho filas se ve todo. Con ocho mil, no. Estas cuatro líneas se escriben casi siempre al empezar:

| Escribes | Te dice |
|---|---|
| `alumnos.head()` | Las cinco primeras filas |
| `alumnos.shape` | Filas y columnas: `(8, 5)` |
| `alumnos.info()` | El tipo de cada columna y cuántos datos tiene |
| `alumnos.describe()` | Media, mínimo, máximo… de las columnas de números |

En `info()` busca dos cosas: una columna de números que salga como texto, y una que tenga menos datos que filas. Son los dos problemas más corrientes, y tienen capítulo propio: el [8](08-leer.md) y el [11](11-lo-que-falta.md).

### 4 · Una columna

:::{tip} Predice
`alumnos['nota'].mean()`. A mano hacía falta un `if` para Nora. ¿Y aquí?
:::

```{anywidget} ../widgets/tabla.mjs
{"titulo": "Coger una columna", "etiqueta": "4 · Una columna", "idea": "Mira qué sale en cada caso: una columna suelta, un número o una tabla.", "variantes": [{"codigo": "alumnos['nota']", "pide": [{"b": [{"e": "alumnos", "cols": ["nota"]}], "t": "Entre corchetes va el nombre de la columna, con comillas."}, {"b": [{"e": "alumnos['nota']", "c": "ok", "cols": ["nota"]}], "t": "Sale una **Serie**: una columna suelta. Se ha llevado sus etiquetas."}], "escenas": [{"b": [{"k": "tabla", "n": "alumnos", "s": "8 × 5", "ix": "", "cols": ["nombre", "edad", "ciudad", "grupo", "nota"], "num": [false, true, false, false, true], "f": [["0", "Lucía", "17", "Barcelona", "2A", "8.5"], ["1", "Marc", "18", "Badalona", "2A", "6.0"], ["2", "Aisha", "17", "Barcelona", "2B", "9.2"], ["3", "Pau", "19", "Sabadell", "2B", "4.8"], ["4", "Elena", "18", "NaN", "2A", "7.1"], ["5", "Hugo", "17", "Terrassa", "2B", "5.5"], ["6", "Nora", "18", "Barcelona", "2A", "NaN"], ["7", "Iker", "20", "Badalona", "2B", "6.7"]], "rc": [4]}], "t": "Entre corchetes va el nombre de la columna, con comillas."}, {"b": [{"k": "tabla", "n": "alumnos['nota']", "s": "8 filas", "ix": "", "cols": ["nota"], "num": [true], "f": [["0", "8.5"], ["1", "6.0"], ["2", "9.2"], ["3", "4.8"], ["4", "7.1"], ["5", "5.5"], ["6", "NaN"], ["7", "6.7"]], "serie": 1, "rc": [0], "c": "ok"}], "t": "Sale una **Serie**: una columna suelta. Se ha llevado sus etiquetas."}]}, {"codigo": "alumnos['nota'].mean()", "pide": [{"b": [{"e": "alumnos", "cols": ["nota"]}], "t": "La misma columna. A Nora le falta la nota."}, {"b": [{"e": "alumnos['nota']", "cols": ["nota"]}, "→", {"e": "alumnos['nota'].mean()", "n": "media"}], "t": "Un número. No hay bucle, ni `if`: pandas **se salta el hueco** y divide entre siete."}], "escenas": [{"b": [{"k": "tabla", "n": "alumnos", "s": "8 × 5", "ix": "", "cols": ["nombre", "edad", "ciudad", "grupo", "nota"], "num": [false, true, false, false, true], "f": [["0", "Lucía", "17", "Barcelona", "2A", "8.5"], ["1", "Marc", "18", "Badalona", "2A", "6.0"], ["2", "Aisha", "17", "Barcelona", "2B", "9.2"], ["3", "Pau", "19", "Sabadell", "2B", "4.8"], ["4", "Elena", "18", "NaN", "2A", "7.1"], ["5", "Hugo", "17", "Terrassa", "2B", "5.5"], ["6", "Nora", "18", "Barcelona", "2A", "NaN"], ["7", "Iker", "20", "Badalona", "2B", "6.7"]], "rc": [4]}], "t": "La misma columna. A Nora le falta la nota."}, {"b": [{"k": "tabla", "n": "alumnos['nota']", "s": "8 filas", "ix": "", "cols": ["nota"], "num": [true], "f": [["0", "8.5"], ["1", "6.0"], ["2", "9.2"], ["3", "4.8"], ["4", "7.1"], ["5", "5.5"], ["6", "NaN"], ["7", "6.7"]], "serie": 1, "rc": [0]}, "→", {"k": "valor", "n": "media", "v": "6.83"}], "t": "Un número. No hay bucle, ni `if`: pandas **se salta el hueco** y divide entre siete."}]}, {"codigo": "alumnos[['nombre', 'nota']]", "pide": [{"b": [{"e": "alumnos", "cols": ["nombre", "nota"]}], "t": "Dos nombres, dentro de una lista. Por eso hay dos corchetes."}, {"b": [{"e": "alumnos[['nombre', 'nota']]", "c": "ok", "cols": ["nombre", "nota"]}], "t": "Sale otra **tabla**, con menos columnas."}], "escenas": [{"b": [{"k": "tabla", "n": "alumnos", "s": "8 × 5", "ix": "", "cols": ["nombre", "edad", "ciudad", "grupo", "nota"], "num": [false, true, false, false, true], "f": [["0", "Lucía", "17", "Barcelona", "2A", "8.5"], ["1", "Marc", "18", "Badalona", "2A", "6.0"], ["2", "Aisha", "17", "Barcelona", "2B", "9.2"], ["3", "Pau", "19", "Sabadell", "2B", "4.8"], ["4", "Elena", "18", "NaN", "2A", "7.1"], ["5", "Hugo", "17", "Terrassa", "2B", "5.5"], ["6", "Nora", "18", "Barcelona", "2A", "NaN"], ["7", "Iker", "20", "Badalona", "2B", "6.7"]], "rc": [0, 4]}], "t": "Dos nombres, dentro de una lista. Por eso hay dos corchetes."}, {"b": [{"k": "tabla", "n": "alumnos[['nombre', 'nota']]", "s": "8 × 2", "ix": "", "cols": ["nombre", "nota"], "num": [false, true], "f": [["0", "Lucía", "8.5"], ["1", "Marc", "6.0"], ["2", "Aisha", "9.2"], ["3", "Pau", "4.8"], ["4", "Elena", "7.1"], ["5", "Hugo", "5.5"], ["6", "Nora", "NaN"], ["7", "Iker", "6.7"]], "rc": [0, 1], "c": "ok"}], "t": "Sale otra **tabla**, con menos columnas."}]}]}
```

Una Serie es un array de NumPy **con etiquetas**. Todo lo de la Parte II sirve: `alumnos['nota'] + 0.5`, `alumnos['nota'] >= 5`, `.sum()`, `.max()`.

### 5 · Ordenar

:::{tip} Predice
Aisha tiene la etiqueta 2 y la mejor nota. Al ordenar, ¿pasará a ser la 0?
:::

```{anywidget} ../widgets/tabla.mjs
{"titulo": "La etiqueta viaja con su fila", "etiqueta": "5 · Ordenar", "idea": "Elige un alumno y síguelo.", "variantes": [{"codigo": "alumnos.sort_values('nota', ascending=False)", "pide": [{"b": [{"e": "alumnos", "cols": ["nota"]}], "t": "Se ordena por la nota. `ascending=False` quiere decir de mayor a menor."}, {"b": [{"e": "alumnos.sort_values('nota', ascending=False)", "n": "", "cols": ["nota"]}], "t": "Se mueven **las filas enteras**. Nadie se queda con la nota de otro. Nora, sin nota, va al final."}, {"b": [{"e": "alumnos.sort_values('nota', ascending=False)", "n": "", "ind": 1}], "t": "Y mira las etiquetas: 2, 0, 4… Aisha sigue siendo la 2. **La etiqueta dice quién es, no en qué puesto está.**"}], "escenas": [{"b": [{"k": "tabla", "n": "alumnos", "s": "8 × 5", "ix": "", "cols": ["nombre", "edad", "ciudad", "grupo", "nota"], "num": [false, true, false, false, true], "f": [["0", "Lucía", "17", "Barcelona", "2A", "8.5"], ["1", "Marc", "18", "Badalona", "2A", "6.0"], ["2", "Aisha", "17", "Barcelona", "2B", "9.2"], ["3", "Pau", "19", "Sabadell", "2B", "4.8"], ["4", "Elena", "18", "NaN", "2A", "7.1"], ["5", "Hugo", "17", "Terrassa", "2B", "5.5"], ["6", "Nora", "18", "Barcelona", "2A", "NaN"], ["7", "Iker", "20", "Badalona", "2B", "6.7"]], "rc": [4]}], "t": "Se ordena por la nota. `ascending=False` quiere decir de mayor a menor."}, {"b": [{"k": "tabla", "n": "", "s": "8 × 5", "ix": "", "cols": ["nombre", "edad", "ciudad", "grupo", "nota"], "num": [false, true, false, false, true], "f": [["2", "Aisha", "17", "Barcelona", "2B", "9.2"], ["0", "Lucía", "17", "Barcelona", "2A", "8.5"], ["4", "Elena", "18", "NaN", "2A", "7.1"], ["7", "Iker", "20", "Badalona", "2B", "6.7"], ["1", "Marc", "18", "Badalona", "2A", "6.0"], ["5", "Hugo", "17", "Terrassa", "2B", "5.5"], ["3", "Pau", "19", "Sabadell", "2B", "4.8"], ["6", "Nora", "18", "Barcelona", "2A", "NaN"]], "rc": [4]}], "t": "Se mueven **las filas enteras**. Nadie se queda con la nota de otro. Nora, sin nota, va al final."}, {"b": [{"k": "tabla", "n": "", "s": "8 × 5", "ix": "", "cols": ["nombre", "edad", "ciudad", "grupo", "nota"], "num": [false, true, false, false, true], "f": [["2", "Aisha", "17", "Barcelona", "2B", "9.2"], ["0", "Lucía", "17", "Barcelona", "2A", "8.5"], ["4", "Elena", "18", "NaN", "2A", "7.1"], ["7", "Iker", "20", "Badalona", "2B", "6.7"], ["1", "Marc", "18", "Badalona", "2A", "6.0"], ["5", "Hugo", "17", "Terrassa", "2B", "5.5"], ["3", "Pau", "19", "Sabadell", "2B", "4.8"], ["6", "Nora", "18", "Barcelona", "2A", "NaN"]], "ind": 1}], "t": "Y mira las etiquetas: 2, 0, 4… Aisha sigue siendo la 2. **La etiqueta dice quién es, no en qué puesto está.**"}]}]}
```

### 6 · Las etiquetas casan

Aquí está lo que más distingue a pandas de NumPy.

:::{tip} Predice
Sumas dos columnas que tienen a los mismos alumnos en distinto orden. ¿Suma el primero con el primero, o Lucía con Lucía?
:::

```{anywidget} ../widgets/tabla.mjs
{"titulo": "Sumar por el nombre", "etiqueta": "6 · Las etiquetas casan", "idea": "Antes de dar el último paso, di cuánto tendrá Lucía.", "programa": "07-puntos", "variantes": [{"nombre": "Los mismos, en otro orden", "codigo": "notas + trabajo", "pide": [{"b": [{"e": "notas"}, "+", {"e": "trabajo"}], "t": "Las notas y los puntos de un trabajo. Son los mismos cuatro alumnos, pero **la segunda lista va en otro orden**."}, {"b": [{"e": "notas", "filas": "notas.index == 'Lucía'"}, "+", {"e": "trabajo", "filas": "trabajo.index == 'Lucía'"}], "t": "Lucía es la primera en una y la segunda en la otra."}, {"b": [{"e": "notas + trabajo", "c": "ok", "filas": "(notas + trabajo).index == 'Lucía'"}], "t": "8.5 + 0.5 son 9.0. pandas ha buscado **la misma etiqueta**, no el mismo sitio. De paso, ha ordenado los nombres."}], "escenas": [{"b": [{"k": "tabla", "n": "notas", "s": "4 filas", "ix": "", "cols": [""], "num": [true], "f": [["Lucía", "8.5"], ["Marc", "6.0"], ["Aisha", "9.2"], ["Pau", "4.8"]], "serie": 1}, "+", {"k": "tabla", "n": "trabajo", "s": "4 filas", "ix": "", "cols": [""], "num": [true], "f": [["Pau", "1.0"], ["Lucía", "0.5"], ["Marc", "0.3"], ["Aisha", "0.8"]], "serie": 1}], "t": "Las notas y los puntos de un trabajo. Son los mismos cuatro alumnos, pero **la segunda lista va en otro orden**."}, {"b": [{"k": "tabla", "n": "notas", "s": "4 filas", "ix": "", "cols": [""], "num": [true], "f": [["Lucía", "8.5"], ["Marc", "6.0"], ["Aisha", "9.2"], ["Pau", "4.8"]], "serie": 1, "filas": [0]}, "+", {"k": "tabla", "n": "trabajo", "s": "4 filas", "ix": "", "cols": [""], "num": [true], "f": [["Pau", "1.0"], ["Lucía", "0.5"], ["Marc", "0.3"], ["Aisha", "0.8"]], "serie": 1, "filas": [1]}], "t": "Lucía es la primera en una y la segunda en la otra."}, {"b": [{"k": "tabla", "n": "notas + trabajo", "s": "4 filas", "ix": "", "cols": [""], "num": [true], "f": [["Aisha", "10.0"], ["Lucía", "9.0"], ["Marc", "6.3"], ["Pau", "5.8"]], "serie": 1, "filas": [1], "c": "ok"}], "t": "8.5 + 0.5 son 9.0. pandas ha buscado **la misma etiqueta**, no el mismo sitio. De paso, ha ordenado los nombres."}]}, {"nombre": "Solo dos", "codigo": "notas + premio", "pide": [{"b": [{"e": "notas"}, "+", {"e": "premio"}], "t": "Ahora hay un premio para dos. Marc y Aisha no están en la segunda."}, {"b": [{"e": "notas + premio", "filas": "(notas + premio).isna()"}], "t": "A Marc y a Aisha les sale `NaN`. pandas no supone que lo que falta sea un cero: **si no hay pareja, no hay resultado**."}], "escenas": [{"b": [{"k": "tabla", "n": "notas", "s": "4 filas", "ix": "", "cols": [""], "num": [true], "f": [["Lucía", "8.5"], ["Marc", "6.0"], ["Aisha", "9.2"], ["Pau", "4.8"]], "serie": 1}, "+", {"k": "tabla", "n": "premio", "s": "2 filas", "ix": "", "cols": [""], "num": [true], "f": [["Pau", "0.5"], ["Lucía", "1.0"]], "serie": 1}], "t": "Ahora hay un premio para dos. Marc y Aisha no están en la segunda."}, {"b": [{"k": "tabla", "n": "notas + premio", "s": "4 filas", "ix": "", "cols": [""], "num": [true], "f": [["Aisha", "NaN"], ["Lucía", "9.5"], ["Marc", "NaN"], ["Pau", "5.3"]], "serie": 1, "filas": [0, 2]}], "t": "A Marc y a Aisha les sale `NaN`. pandas no supone que lo que falta sea un cero: **si no hay pareja, no hay resultado**."}]}]}
```

NumPy suma **por el sitio**. pandas, **por la etiqueta**. Te salva cuando dos listas vienen desordenadas. Y si te salen huecos donde no los había, mira las etiquetas: es que alguna no casa.

### 7 · Ahora tú

```{anywidget} ../widgets/taller.mjs
{"titulo": "Pruébalo tú", "etiqueta": "7 · Taller", "idea": "La tabla ya está cargada y se llama `alumnos`. Cambia lo que quieras: no se puede romper nada.", "ejemplos": [{"nombre": "Las cinco primeras filas", "codigo": "alumnos.head()", "visto": {"pandas": "3.1.2", "valor": {"indice": [""], "columnas": ["nombre", "edad", "ciudad", "grupo", "nota"], "num": [false, true, false, false, true], "filas": [["0", "Lucía", "17", "Barcelona", "2A", "8.5"], ["1", "Marc", "18", "Badalona", "2A", "6.0"], ["2", "Aisha", "17", "Barcelona", "2B", "9.2"], ["3", "Pau", "19", "Sabadell", "2B", "4.8"], ["4", "Elena", "18", "NaN", "2A", "7.1"]], "total": 5}}}, {"nombre": "Un resumen de los números", "codigo": "alumnos.describe()", "visto": {"pandas": "3.1.2", "valor": {"indice": [""], "columnas": ["edad", "nota"], "num": [true, true], "filas": [["count", "8.000000", "7.000000"], ["mean", "18.000000", "6.828571"], ["std", "1.069045", "1.585049"], ["min", "17.000000", "4.800000"], ["25%", "17.000000", "5.750000"], ["50%", "18.000000", "6.700000"], ["75%", "18.250000", "7.800000"], ["max", "20.000000", "9.200000"]], "total": 8}}}, {"nombre": "La mejor nota y la peor", "codigo": "print(alumnos['nota'].max(), alumnos['nota'].min())", "visto": {"pandas": "3.1.2", "dicho": "9.2 4.8\n"}}, {"nombre": "Por grupo y, dentro, por nota", "codigo": "alumnos.sort_values(['grupo', 'nota'], ascending=[True, False])", "visto": {"pandas": "3.1.2", "valor": {"indice": [""], "columnas": ["nombre", "edad", "ciudad", "grupo", "nota"], "num": [false, true, false, false, true], "filas": [["0", "Lucía", "17", "Barcelona", "2A", "8.5"], ["4", "Elena", "18", "NaN", "2A", "7.1"], ["1", "Marc", "18", "Badalona", "2A", "6.0"], ["6", "Nora", "18", "Barcelona", "2A", "NaN"], ["2", "Aisha", "17", "Barcelona", "2B", "9.2"], ["7", "Iker", "20", "Badalona", "2B", "6.7"], ["5", "Hugo", "17", "Terrassa", "2B", "5.5"], ["3", "Pau", "19", "Sabadell", "2B", "4.8"]], "total": 8}}}, {"nombre": "Un nombre mal escrito", "codigo": "alumnos['Nota']", "visto": {"pandas": "3.1.2", "error": {"tipo": "KeyError", "texto": "'Nota'", "linea": 1}}}], "datos": "import pandas as pd\n\nalumnos = pd.DataFrame({\n    'nombre': ['Lucía', 'Marc', 'Aisha', 'Pau', 'Elena', 'Hugo', 'Nora', 'Iker'],\n    'edad': [17, 18, 17, 19, 18, 17, 18, 20],\n    'ciudad': ['Barcelona', 'Badalona', 'Barcelona', 'Sabadell', None, 'Terrassa', 'Barcelona', 'Badalona'],\n    'grupo': ['2A', '2A', '2B', '2B', '2A', '2B', '2A', '2B'],\n    'nota': [8.5, 6.0, 9.2, 4.8, 7.1, 5.5, None, 6.7],\n})"}
```

El último falla a propósito. Las mayúsculas cuentan.

El programa entero, para tu ordenador, está en el [capítulo 12](12-agrupar.md).

::::{div}
:class: afondo
### 8 · Que lo que falta valga cero

A veces sí quieres que «no está» sea un cero. Con un premio tiene sentido: a quien no le dan nada, le dan cero. Entonces se pide:

```python
notas = pd.Series([8.5, 6.0, 9.2, 4.8], index=['Lucía', 'Marc', 'Aisha', 'Pau'])
premio = pd.Series([0.5, 1.0], index=['Pau', 'Lucía'])
print(notas.add(premio, fill_value=0))
```

```text
Aisha    9.2
Lucía    9.5
Marc     6.0
Pau      5.3
dtype: float64
```

### 9 · Por qué por columnas

Cada columna va guardada junta, con un solo tipo. Para la media de las notas, pandas lee esa columna y no toca los nombres ni las ciudades.

Por eso recorrer una tabla fila a fila es lo más lento que se puede hacer con ella. Si te ves escribiendo `for` sobre una tabla, busca antes una operación de columna.
::::

## Conexiones

- Una tabla así, con un caso por fila y una variable por columna, es la que usan la estadística y casi todos los gráficos.
- En SQL, las filas no tienen orden ni etiqueta. En pandas tienen las dos cosas.

```{anywidget} ../widgets/hilo.mjs
{"hilos": [{"libro": "r", "ruta": "/capitulos/data-frames", "texto": "Allí el *data frame* viene de serie: es de donde lo copió pandas."}, {"libro": "sql", "ruta": "/capitulos/select", "texto": "La misma academia, guardada en una base de datos."}, {"libro": "python", "ruta": "/capitulos/diccionarios", "texto": "El diccionario con el que se construye la tabla."}]}
```

## La grieta

Nadie escribe ocho mil alumnos a mano. Vienen en un archivo, y el archivo lo ha hecho otra persona, con sus costumbres.

Lo abres, pides la media de las notas y pandas te dice que son texto. ¿Por qué? Es el [capítulo 8](08-leer.md).

## Ejercicios

1. **¿Qué sale?** Di si es una tabla, una Serie o un número: `alumnos['edad']`, `alumnos[['edad']]`, `alumnos['edad'].max()`.

2. **Los más jóvenes primero.** Ordena la tabla por edad. ¿Qué etiqueta tiene la primera fila?

3. **Crea la tuya.** Haz una tabla con tres libros y dos columnas: título y páginas. ¿Cuántas páginas suman?

4. **¿Dónde está el fallo?** `alumnos['nombre', 'nota']` da un `KeyError`. ¿Qué falta?

5. **Los huecos que aparecen.** Restas `hoy - ayer`, dos Series con el precio de cada producto. Ninguna tenía huecos, y el resultado tiene tres. ¿Qué ha pasado?

::::{div}
:class: afondo
6. **Con NumPy.** ¿Cuánto da `notas.to_numpy() + trabajo.to_numpy()` para Lucía? ¿Por qué está mal?

7. **El desplazado.** `n = alumnos['nota']`. ¿Qué crees que da `n.head(3) + n.tail(6)`? ¿Cuántos números que no son `NaN` salen?
::::

## Solucionario

1. Una Serie, una tabla de una sola columna y un número, el 20.

2. `alumnos.sort_values('edad')`. La 0, que es Lucía. Con 17 años hay tres, y pandas no promete en qué orden salen los empatados. Si te importa, añade `kind='stable'`.

3. Por ejemplo:

   ```python
   libros = pd.DataFrame({'titulo': ['A', 'B', 'C'], 'paginas': [120, 300, 95]})
   libros['paginas'].sum()
   ```

   Aquí son 515.

4. La lista. Dos columnas van en `alumnos[['nombre', 'nota']]`. Con un solo corchete, pandas busca una columna que se llame «nombre, nota».

5. Hay tres productos que están en un día y no en el otro. Sin pareja no hay resta. Suelen ser productos nuevos o retirados.

::::{div}
:class: afondo
6. Da 9.5: ha sumado 8.5 con el primer valor de `trabajo`, que es el de Pau. NumPy ha perdido las etiquetas y suma por el sitio.

7. Solo uno. Las etiquetas 0, 1 y 2 están en el primer trozo, y de la 2 a la 7 en el segundo. Coinciden en la 2: 9.2 + 9.2 = 18.4.
::::
