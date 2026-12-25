---
title: "Cambiar una tabla"
subtitle: ¿Por qué no ha cambiado?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

:::{note} Comprobado el 26 de diciembre de 2026
Los resultados salen de pandas 3.1.2. El taller usa pandas 3.0.2, que es la que hay para el navegador. Este capítulo cambia si tienes pandas 2: lo dice la sección 3.
:::

## Punto de partida

Te devuelven un trabajo con una falta. Haces una fotocopia, corriges la fotocopia y entregas… el original.

La corrección está bien hecha. Está en el papel que no era.

## La pregunta

Escribes `5` en la nota de Nora, ejecutas y la tabla sigue igual. ¿Dónde ha ido el 5?

## La idea

En pandas, casi todo lo que haces con una tabla **devuelve otra tabla**. La tuya cambia solo en dos casos:

| Para cambiar | Escribes |
|---|---|
| Una columna entera | `alumnos['nueva'] = …` |
| Unas casillas | `alumnos.loc[filas, columna] = …` |
| Todo lo demás | `alumnos = alumnos.loquesea(…)` |

En los tres hay un `=`, y **justo a su izquierda está tu tabla**, no un trozo suelto de ella.

## Construcción

### 1 · Una columna nueva

A mano serían un bucle y un `append` por alumno. Con una tabla es una cuenta de columnas, como las de NumPy.

:::{tip} Predice
Subes medio punto a todos. ¿Qué le pasa a Nora, que no tiene nota?
:::

```{anywidget} ../widgets/tabla.mjs
{"titulo": "Una columna nueva", "etiqueta": "1 · Añadir", "idea": "A la izquierda del igual, el nombre. A la derecha, una cuenta con columnas.", "variantes": [{"nombre": "Medio punto más", "codigo": "alumnos['final'] = alumnos['nota'] + 0.5", "pide": [{"b": [{"e": "alumnos", "cols": ["nota"]}], "t": "Si la columna `final` no existe, se crea. Si ya existe, se cambia."}, {"antes": "alumnos['final'] = alumnos['nota'] + 0.5", "b": [{"e": "alumnos", "c": "ok", "cols": ["final"]}], "t": "Ocho cuentas y ningún bucle. **Al hueco de Nora se le suma medio punto y sigue siendo un hueco.**"}], "escenas": [{"b": [{"k": "tabla", "n": "alumnos", "s": "8 × 5", "ix": "", "cols": ["nombre", "edad", "ciudad", "grupo", "nota"], "num": [false, true, false, false, true], "f": [["0", "Lucía", "17", "Barcelona", "2A", "8.5"], ["1", "Marc", "18", "Badalona", "2A", "6.0"], ["2", "Aisha", "17", "Barcelona", "2B", "9.2"], ["3", "Pau", "19", "Sabadell", "2B", "4.8"], ["4", "Elena", "18", "NaN", "2A", "7.1"], ["5", "Hugo", "17", "Terrassa", "2B", "5.5"], ["6", "Nora", "18", "Barcelona", "2A", "NaN"], ["7", "Iker", "20", "Badalona", "2B", "6.7"]], "rc": [4]}], "t": "Si la columna `final` no existe, se crea. Si ya existe, se cambia."}, {"b": [{"k": "tabla", "n": "alumnos", "s": "8 × 6", "ix": "", "cols": ["nombre", "edad", "ciudad", "grupo", "nota", "final"], "num": [false, true, false, false, true, true], "f": [["0", "Lucía", "17", "Barcelona", "2A", "8.5", "9.0"], ["1", "Marc", "18", "Badalona", "2A", "6.0", "6.5"], ["2", "Aisha", "17", "Barcelona", "2B", "9.2", "9.7"], ["3", "Pau", "19", "Sabadell", "2B", "4.8", "5.3"], ["4", "Elena", "18", "NaN", "2A", "7.1", "7.6"], ["5", "Hugo", "17", "Terrassa", "2B", "5.5", "6.0"], ["6", "Nora", "18", "Barcelona", "2A", "NaN", "NaN"], ["7", "Iker", "20", "Badalona", "2B", "6.7", "7.2"]], "rc": [5], "c": "ok"}], "t": "Ocho cuentas y ningún bucle. **Al hueco de Nora se le suma medio punto y sigue siendo un hueco.**"}]}, {"nombre": "Sí o no", "codigo": "alumnos['aprobado'] = alumnos['nota'] >= 5", "pide": [{"b": [{"e": "alumnos", "cols": ["nota"]}], "t": "Una comparación también es una columna."}, {"antes": "alumnos['aprobado'] = alumnos['nota'] >= 5", "b": [{"e": "alumnos", "c": "ok", "cols": ["aprobado"]}], "t": "Sale `False` para Pau… y también para Nora, que no se ha examinado. Lo arregla el capítulo 11."}], "escenas": [{"b": [{"k": "tabla", "n": "alumnos", "s": "8 × 5", "ix": "", "cols": ["nombre", "edad", "ciudad", "grupo", "nota"], "num": [false, true, false, false, true], "f": [["0", "Lucía", "17", "Barcelona", "2A", "8.5"], ["1", "Marc", "18", "Badalona", "2A", "6.0"], ["2", "Aisha", "17", "Barcelona", "2B", "9.2"], ["3", "Pau", "19", "Sabadell", "2B", "4.8"], ["4", "Elena", "18", "NaN", "2A", "7.1"], ["5", "Hugo", "17", "Terrassa", "2B", "5.5"], ["6", "Nora", "18", "Barcelona", "2A", "NaN"], ["7", "Iker", "20", "Badalona", "2B", "6.7"]], "rc": [4]}], "t": "Una comparación también es una columna."}, {"b": [{"k": "tabla", "n": "alumnos", "s": "8 × 6", "ix": "", "cols": ["nombre", "edad", "ciudad", "grupo", "nota", "aprobado"], "num": [false, true, false, false, true, true], "f": [["0", "Lucía", "17", "Barcelona", "2A", "8.5", "True"], ["1", "Marc", "18", "Badalona", "2A", "6.0", "True"], ["2", "Aisha", "17", "Barcelona", "2B", "9.2", "True"], ["3", "Pau", "19", "Sabadell", "2B", "4.8", "False"], ["4", "Elena", "18", "NaN", "2A", "7.1", "True"], ["5", "Hugo", "17", "Terrassa", "2B", "5.5", "True"], ["6", "Nora", "18", "Barcelona", "2A", "NaN", "False"], ["7", "Iker", "20", "Badalona", "2B", "6.7", "True"]], "rc": [5], "c": "ok"}], "t": "Sale `False` para Pau… y también para Nora, que no se ha examinado. Lo arregla el capítulo 11."}]}]}
```

¿Y si nadie puede pasar de 9? `(alumnos['nota'] + 0.5).clip(upper=9)`.

### 2 · Casi todo devuelve una tabla nueva

:::{tip} Predice
Ejecutas `alumnos.drop(columns='edad')`. Después miras `alumnos`. ¿Está la edad?
:::

```{anywidget} ../widgets/tabla.mjs
{"titulo": "¿Ha cambiado mi tabla?", "etiqueta": "2 · Una tabla nueva", "idea": "En el segundo paso, compara las dos.", "variantes": [{"nombre": "Sin guardar", "codigo": "alumnos.drop(columns='edad')", "pide": [{"b": [{"e": "alumnos", "cols": ["edad"]}], "t": "Quieres quitar la columna `edad`."}, {"b": [{"e": "alumnos.drop(columns='edad')", "n": "lo que devuelve"}], "t": "La línea devuelve una tabla **nueva**, sin la edad. Si estás en un cuaderno, es la que ves."}, {"b": [{"e": "alumnos", "cols": ["edad"]}], "t": "Pero `alumnos` **sigue igual**. Como no has guardado la nueva, se ha perdido."}], "escenas": [{"b": [{"k": "tabla", "n": "alumnos", "s": "8 × 5", "ix": "", "cols": ["nombre", "edad", "ciudad", "grupo", "nota"], "num": [false, true, false, false, true], "f": [["0", "Lucía", "17", "Barcelona", "2A", "8.5"], ["1", "Marc", "18", "Badalona", "2A", "6.0"], ["2", "Aisha", "17", "Barcelona", "2B", "9.2"], ["3", "Pau", "19", "Sabadell", "2B", "4.8"], ["4", "Elena", "18", "NaN", "2A", "7.1"], ["5", "Hugo", "17", "Terrassa", "2B", "5.5"], ["6", "Nora", "18", "Barcelona", "2A", "NaN"], ["7", "Iker", "20", "Badalona", "2B", "6.7"]], "rc": [1]}], "t": "Quieres quitar la columna `edad`."}, {"b": [{"k": "tabla", "n": "lo que devuelve", "s": "8 × 4", "ix": "", "cols": ["nombre", "ciudad", "grupo", "nota"], "num": [false, false, false, true], "f": [["0", "Lucía", "Barcelona", "2A", "8.5"], ["1", "Marc", "Badalona", "2A", "6.0"], ["2", "Aisha", "Barcelona", "2B", "9.2"], ["3", "Pau", "Sabadell", "2B", "4.8"], ["4", "Elena", "NaN", "2A", "7.1"], ["5", "Hugo", "Terrassa", "2B", "5.5"], ["6", "Nora", "Barcelona", "2A", "NaN"], ["7", "Iker", "Badalona", "2B", "6.7"]]}], "t": "La línea devuelve una tabla **nueva**, sin la edad. Si estás en un cuaderno, es la que ves."}, {"b": [{"k": "tabla", "n": "alumnos", "s": "8 × 5", "ix": "", "cols": ["nombre", "edad", "ciudad", "grupo", "nota"], "num": [false, true, false, false, true], "f": [["0", "Lucía", "17", "Barcelona", "2A", "8.5"], ["1", "Marc", "18", "Badalona", "2A", "6.0"], ["2", "Aisha", "17", "Barcelona", "2B", "9.2"], ["3", "Pau", "19", "Sabadell", "2B", "4.8"], ["4", "Elena", "18", "NaN", "2A", "7.1"], ["5", "Hugo", "17", "Terrassa", "2B", "5.5"], ["6", "Nora", "18", "Barcelona", "2A", "NaN"], ["7", "Iker", "20", "Badalona", "2B", "6.7"]], "rc": [1]}], "t": "Pero `alumnos` **sigue igual**. Como no has guardado la nueva, se ha perdido."}]}, {"nombre": "Guardando", "codigo": "alumnos = alumnos.drop(columns='edad')", "pide": [{"b": [{"e": "alumnos", "cols": ["edad"]}], "t": "Lo mismo, con el nombre delante."}, {"antes": "alumnos = alumnos.drop(columns='edad')", "b": [{"e": "alumnos"}], "t": "Ahora `alumnos` es la tabla nueva. **El igual es lo que cambia.**"}], "escenas": [{"b": [{"k": "tabla", "n": "alumnos", "s": "8 × 5", "ix": "", "cols": ["nombre", "edad", "ciudad", "grupo", "nota"], "num": [false, true, false, false, true], "f": [["0", "Lucía", "17", "Barcelona", "2A", "8.5"], ["1", "Marc", "18", "Badalona", "2A", "6.0"], ["2", "Aisha", "17", "Barcelona", "2B", "9.2"], ["3", "Pau", "19", "Sabadell", "2B", "4.8"], ["4", "Elena", "18", "NaN", "2A", "7.1"], ["5", "Hugo", "17", "Terrassa", "2B", "5.5"], ["6", "Nora", "18", "Barcelona", "2A", "NaN"], ["7", "Iker", "20", "Badalona", "2B", "6.7"]], "rc": [1]}], "t": "Lo mismo, con el nombre delante."}, {"b": [{"k": "tabla", "n": "alumnos", "s": "8 × 4", "ix": "", "cols": ["nombre", "ciudad", "grupo", "nota"], "num": [false, false, false, true], "f": [["0", "Lucía", "Barcelona", "2A", "8.5"], ["1", "Marc", "Badalona", "2A", "6.0"], ["2", "Aisha", "Barcelona", "2B", "9.2"], ["3", "Pau", "Sabadell", "2B", "4.8"], ["4", "Elena", "NaN", "2A", "7.1"], ["5", "Hugo", "Terrassa", "2B", "5.5"], ["6", "Nora", "Barcelona", "2A", "NaN"], ["7", "Iker", "Badalona", "2B", "6.7"]]}], "t": "Ahora `alumnos` es la tabla nueva. **El igual es lo que cambia.**"}]}]}
```

Pasa igual con `sort_values`, `rename`, `replace`, `dropna`… Es una ventaja: si te equivocas, la de antes sigue ahí.

### 3 · Cambiar una casilla

:::{tip} Predice
Las dos líneas buscan a Nora y ponen un 5. ¿Cuál funciona?
:::

```{anywidget} ../widgets/tabla.mjs
{"titulo": "La nota de Nora", "etiqueta": "3 · Cambiar una casilla", "idea": "Dos líneas que parecen decir lo mismo.", "variantes": [{"nombre": "Con dos corchetes", "codigo": "alumnos[alumnos['nombre'] == 'Nora']['nota'] = 5", "pide": [{"b": [{"e": "alumnos", "apaga": "~(alumnos['nombre'] == 'Nora')"}], "t": "El primer corchete busca a Nora."}, {"b": [{"e": "alumnos[alumnos['nombre'] == 'Nora']", "n": "la fotocopia"}], "t": "Y devuelve **otra tabla**, de una fila. Es la fotocopia."}, {"antes": "c = alumnos[alumnos['nombre'] == 'Nora'].copy(); c['nota'] = 5.0", "b": [{"e": "c", "n": "la fotocopia", "cel": "[(0, 'nota')]"}, {"e": "alumnos", "cel": "[(6, 'nota')]"}, {"aviso": "alumnos[alumnos['nombre'] == 'Nora']['nota'] = 5"}], "t": "El segundo corchete escribe el 5 en la fotocopia, y la fotocopia se tira. **La tabla sigue igual.** pandas lo sabe, y avisa."}], "escenas": [{"b": [{"k": "tabla", "n": "alumnos", "s": "8 × 5", "ix": "", "cols": ["nombre", "edad", "ciudad", "grupo", "nota"], "num": [false, true, false, false, true], "f": [["0", "Lucía", "17", "Barcelona", "2A", "8.5"], ["1", "Marc", "18", "Badalona", "2A", "6.0"], ["2", "Aisha", "17", "Barcelona", "2B", "9.2"], ["3", "Pau", "19", "Sabadell", "2B", "4.8"], ["4", "Elena", "18", "NaN", "2A", "7.1"], ["5", "Hugo", "17", "Terrassa", "2B", "5.5"], ["6", "Nora", "18", "Barcelona", "2A", "NaN"], ["7", "Iker", "20", "Badalona", "2B", "6.7"]], "apaga": [0, 1, 2, 3, 4, 5, 7]}], "t": "El primer corchete busca a Nora."}, {"b": [{"k": "tabla", "n": "la fotocopia", "s": "1 × 5", "ix": "", "cols": ["nombre", "edad", "ciudad", "grupo", "nota"], "num": [false, true, false, false, true], "f": [["6", "Nora", "18", "Barcelona", "2A", "NaN"]]}], "t": "Y devuelve **otra tabla**, de una fila. Es la fotocopia."}, {"b": [{"k": "tabla", "n": "la fotocopia", "s": "1 × 5", "ix": "", "cols": ["nombre", "edad", "ciudad", "grupo", "nota"], "num": [false, true, false, false, true], "f": [["6", "Nora", "18", "Barcelona", "2A", "5.0"]], "cel": [[0, 4]]}, {"k": "tabla", "n": "alumnos", "s": "8 × 5", "ix": "", "cols": ["nombre", "edad", "ciudad", "grupo", "nota"], "num": [false, true, false, false, true], "f": [["0", "Lucía", "17", "Barcelona", "2A", "8.5"], ["1", "Marc", "18", "Badalona", "2A", "6.0"], ["2", "Aisha", "17", "Barcelona", "2B", "9.2"], ["3", "Pau", "19", "Sabadell", "2B", "4.8"], ["4", "Elena", "18", "NaN", "2A", "7.1"], ["5", "Hugo", "17", "Terrassa", "2B", "5.5"], ["6", "Nora", "18", "Barcelona", "2A", "NaN"], ["7", "Iker", "20", "Badalona", "2B", "6.7"]], "cel": [[6, 4]]}], "aviso": "ChainedAssignmentError: A value is being set on a copy of a DataFrame or Series through chained assignment.", "t": "El segundo corchete escribe el 5 en la fotocopia, y la fotocopia se tira. **La tabla sigue igual.** pandas lo sabe, y avisa."}]}, {"nombre": "Con loc", "codigo": "alumnos.loc[alumnos['nombre'] == 'Nora', 'nota'] = 5", "pide": [{"b": [{"e": "alumnos", "apaga": "~(alumnos['nombre'] == 'Nora')", "cols": ["nota"]}], "t": "Un solo corchete, con la fila y la columna. pandas sabe **qué casilla es, y de qué tabla**."}, {"antes": "alumnos.loc[alumnos['nombre'] == 'Nora', 'nota'] = 5", "b": [{"e": "alumnos", "cel": "[(6, 'nota')]"}], "t": "Y escribe en ella. No hay fotocopia."}], "escenas": [{"b": [{"k": "tabla", "n": "alumnos", "s": "8 × 5", "ix": "", "cols": ["nombre", "edad", "ciudad", "grupo", "nota"], "num": [false, true, false, false, true], "f": [["0", "Lucía", "17", "Barcelona", "2A", "8.5"], ["1", "Marc", "18", "Badalona", "2A", "6.0"], ["2", "Aisha", "17", "Barcelona", "2B", "9.2"], ["3", "Pau", "19", "Sabadell", "2B", "4.8"], ["4", "Elena", "18", "NaN", "2A", "7.1"], ["5", "Hugo", "17", "Terrassa", "2B", "5.5"], ["6", "Nora", "18", "Barcelona", "2A", "NaN"], ["7", "Iker", "20", "Badalona", "2B", "6.7"]], "apaga": [0, 1, 2, 3, 4, 5, 7], "rc": [4]}], "t": "Un solo corchete, con la fila y la columna. pandas sabe **qué casilla es, y de qué tabla**."}, {"b": [{"k": "tabla", "n": "alumnos", "s": "8 × 5", "ix": "", "cols": ["nombre", "edad", "ciudad", "grupo", "nota"], "num": [false, true, false, false, true], "f": [["0", "Lucía", "17", "Barcelona", "2A", "8.5"], ["1", "Marc", "18", "Badalona", "2A", "6.0"], ["2", "Aisha", "17", "Barcelona", "2B", "9.2"], ["3", "Pau", "19", "Sabadell", "2B", "4.8"], ["4", "Elena", "18", "NaN", "2A", "7.1"], ["5", "Hugo", "17", "Terrassa", "2B", "5.5"], ["6", "Nora", "18", "Barcelona", "2A", "5.0"], ["7", "Iker", "20", "Badalona", "2B", "6.7"]], "cel": [[6, 4]]}], "t": "Y escribe en ella. No hay fotocopia."}]}]}
```

El aviso se llama `ChainedAssignmentError`. En inglés dice: estás escribiendo en una copia, encadenando corchetes. **Si ves `][` a la izquierda de un igual, cámbialo por `loc`.**

En pandas 2, a veces sí cambiaba la tabla y a veces no, con un aviso difícil de entender: `SettingWithCopyWarning`. Desde pandas 3 no la cambia nunca. Es más estricto y más fácil de recordar.

### 4 · Cambiar varias

A la izquierda de la coma cabe cualquier condición. Todos los del 2B suben medio punto:

```python
alumnos.loc[alumnos['grupo'] == '2B', 'nota'] += 0.5
print(alumnos['nota'].tolist())
```

```text
[8.5, 6.0, 9.7, 5.3, 7.1, 6.0, nan, 7.2]
```

### 5 · Textos

Las columnas de texto tienen las operaciones de siempre, detrás de `.str`:

```python
print(alumnos['nombre'].str.upper().tolist()[:3])
```

```text
['LUCÍA', 'MARC', 'AISHA']
```

Para cambiar unos valores por otros hay dos, y no son iguales:

```{anywidget} ../widgets/tabla.mjs
{"titulo": "Cambiar textos", "etiqueta": "5 · Uno por otro", "idea": "Las dos cambian textos con un diccionario. Mira qué hacen con el que no está.", "variantes": [{"nombre": "map", "codigo": "alumnos['ciudad'].map({'Barcelona': 'BCN', 'Badalona': 'BDN'})", "pide": [{"b": [{"e": "alumnos['ciudad']", "cols": ["ciudad"]}], "t": "El diccionario solo tiene dos ciudades."}, {"b": [{"e": "alumnos['ciudad']", "filas": "alumnos['ciudad'].isin(['Sabadell','Terrassa'])"}, "→", {"e": "alumnos['ciudad'].map({'Barcelona': 'BCN', 'Badalona': 'BDN'})", "n": "", "filas": "alumnos['ciudad'].isin(['Sabadell','Terrassa'])"}], "t": "`map` **traduce**: lo que no está en el diccionario no tiene traducción. Sabadell y Terrassa han desaparecido, y sin aviso."}], "escenas": [{"b": [{"k": "tabla", "n": "alumnos['ciudad']", "s": "8 filas", "ix": "", "cols": ["ciudad"], "num": [false], "f": [["0", "Barcelona"], ["1", "Badalona"], ["2", "Barcelona"], ["3", "Sabadell"], ["4", "NaN"], ["5", "Terrassa"], ["6", "Barcelona"], ["7", "Badalona"]], "serie": 1, "rc": [0]}], "t": "El diccionario solo tiene dos ciudades."}, {"b": [{"k": "tabla", "n": "alumnos['ciudad']", "s": "8 filas", "ix": "", "cols": ["ciudad"], "num": [false], "f": [["0", "Barcelona"], ["1", "Badalona"], ["2", "Barcelona"], ["3", "Sabadell"], ["4", "NaN"], ["5", "Terrassa"], ["6", "Barcelona"], ["7", "Badalona"]], "serie": 1, "filas": [3, 5]}, "→", {"k": "tabla", "n": "", "s": "8 filas", "ix": "", "cols": ["ciudad"], "num": [false], "f": [["0", "BCN"], ["1", "BDN"], ["2", "BCN"], ["3", "NaN"], ["4", "NaN"], ["5", "NaN"], ["6", "BCN"], ["7", "BDN"]], "serie": 1, "filas": [3, 5]}], "t": "`map` **traduce**: lo que no está en el diccionario no tiene traducción. Sabadell y Terrassa han desaparecido, y sin aviso."}]}, {"nombre": "replace", "codigo": "alumnos['ciudad'].replace({'Barcelona': 'BCN', 'Badalona': 'BDN'})", "pide": [{"b": [{"e": "alumnos['ciudad']", "cols": ["ciudad"]}], "t": "El mismo diccionario."}, {"b": [{"e": "alumnos['ciudad']", "filas": "alumnos['ciudad'].isin(['Sabadell','Terrassa'])"}, "→", {"e": "alumnos['ciudad'].replace({'Barcelona': 'BCN', 'Badalona': 'BDN'})", "n": "", "filas": "alumnos['ciudad'].isin(['Sabadell','Terrassa'])"}], "t": "`replace` **sustituye**: lo que no está, se queda como estaba."}], "escenas": [{"b": [{"k": "tabla", "n": "alumnos['ciudad']", "s": "8 filas", "ix": "", "cols": ["ciudad"], "num": [false], "f": [["0", "Barcelona"], ["1", "Badalona"], ["2", "Barcelona"], ["3", "Sabadell"], ["4", "NaN"], ["5", "Terrassa"], ["6", "Barcelona"], ["7", "Badalona"]], "serie": 1, "rc": [0]}], "t": "El mismo diccionario."}, {"b": [{"k": "tabla", "n": "alumnos['ciudad']", "s": "8 filas", "ix": "", "cols": ["ciudad"], "num": [false], "f": [["0", "Barcelona"], ["1", "Badalona"], ["2", "Barcelona"], ["3", "Sabadell"], ["4", "NaN"], ["5", "Terrassa"], ["6", "Barcelona"], ["7", "Badalona"]], "serie": 1, "filas": [3, 5]}, "→", {"k": "tabla", "n": "", "s": "8 filas", "ix": "", "cols": ["ciudad"], "num": [false], "f": [["0", "BCN"], ["1", "BDN"], ["2", "BCN"], ["3", "Sabadell"], ["4", "NaN"], ["5", "Terrassa"], ["6", "BCN"], ["7", "BDN"]], "serie": 1, "filas": [3, 5]}], "t": "`replace` **sustituye**: lo que no está, se queda como estaba."}]}]}
```

Si usas `map`, cuenta los huecos antes y después. Si hay más, falta algo en el diccionario.

### 6 · De número a categoría

`pd.cut` reparte los números en tramos con nombre:

```python
print(pd.cut(alumnos['nota'], [0, 5, 7, 9, 10], right=False,
             labels=['suspenso', 'aprobado', 'notable', 'excelente']).tolist())
```

```text
['notable', 'aprobado', 'excelente', 'suspenso', 'notable', 'aprobado', nan, 'aprobado']
```

Cinco cortes hacen cuatro tramos. `right=False` quiere decir que el corte cuenta para el tramo de arriba: con un 5 justo, aprobado. Si no lo pones, **un 5 es suspenso**. (Y con estos cortes un 10 justo se queda fuera: pon 10.1 en el último.)

### 7 · Todo seguido

Como cada paso devuelve una tabla, se pueden poner uno detrás de otro. Con un paréntesis alrededor, cada uno va en su línea:

```python
lista = (alumnos
         .rename(columns={'nota': 'final'})
         .drop(columns='edad')
         .sort_values('final', ascending=False))
print(lista['nombre'].tolist())
```

```text
['Aisha', 'Lucía', 'Elena', 'Iker', 'Marc', 'Hugo', 'Pau', 'Nora']
```

Se lee de arriba abajo, como una receta. Y `alumnos` no se ha tocado.

### 8 · Ahora tú

```{anywidget} ../widgets/taller.mjs
{"titulo": "Pruébalo tú", "etiqueta": "8 · Taller", "idea": "La tabla `alumnos` se carga de nuevo cada vez que ejecutas. Así puedes estropearla sin miedo.", "ejemplos": [{"nombre": "Subir medio punto, con tope", "codigo": "alumnos['final'] = (alumnos['nota'] + 0.5).clip(upper=9)\nalumnos[['nombre', 'nota', 'final']]", "visto": {"pandas": "3.1.2", "valor": {"indice": [""], "columnas": ["nombre", "nota", "final"], "num": [false, true, true], "filas": [["0", "Lucía", "8.5", "9.0"], ["1", "Marc", "6.0", "6.5"], ["2", "Aisha", "9.2", "9.0"], ["3", "Pau", "4.8", "5.3"], ["4", "Elena", "7.1", "7.6"], ["5", "Hugo", "5.5", "6.0"], ["6", "Nora", "NaN", "NaN"], ["7", "Iker", "6.7", "7.2"]], "total": 8}}}, {"nombre": "El que no cambia nada", "codigo": "alumnos[alumnos['nombre'] == 'Nora']['nota'] = 5\nalumnos", "visto": {"pandas": "3.1.2", "valor": {"indice": [""], "columnas": ["nombre", "edad", "ciudad", "grupo", "nota"], "num": [false, true, false, false, true], "filas": [["0", "Lucía", "17", "Barcelona", "2A", "8.5"], ["1", "Marc", "18", "Badalona", "2A", "6.0"], ["2", "Aisha", "17", "Barcelona", "2B", "9.2"], ["3", "Pau", "19", "Sabadell", "2B", "4.8"], ["4", "Elena", "18", "NaN", "2A", "7.1"], ["5", "Hugo", "17", "Terrassa", "2B", "5.5"], ["6", "Nora", "18", "Barcelona", "2A", "NaN"], ["7", "Iker", "20", "Badalona", "2B", "6.7"]], "total": 8}, "avisos": ["ChainedAssignmentError: A value is being set on a copy of a DataFrame or Series through chained assignment."]}}, {"nombre": "El que sí", "codigo": "alumnos.loc[alumnos['nombre'] == 'Nora', 'nota'] = 5\nalumnos", "visto": {"pandas": "3.1.2", "valor": {"indice": [""], "columnas": ["nombre", "edad", "ciudad", "grupo", "nota"], "num": [false, true, false, false, true], "filas": [["0", "Lucía", "17", "Barcelona", "2A", "8.5"], ["1", "Marc", "18", "Badalona", "2A", "6.0"], ["2", "Aisha", "17", "Barcelona", "2B", "9.2"], ["3", "Pau", "19", "Sabadell", "2B", "4.8"], ["4", "Elena", "18", "NaN", "2A", "7.1"], ["5", "Hugo", "17", "Terrassa", "2B", "5.5"], ["6", "Nora", "18", "Barcelona", "2A", "5.0"], ["7", "Iker", "20", "Badalona", "2B", "6.7"]], "total": 8}}}, {"nombre": "Con palabras", "codigo": "alumnos['texto'] = pd.cut(alumnos['nota'], [0, 5, 7, 9, 10], right=False,\n                          labels=['suspenso', 'aprobado', 'notable', 'excelente'])\nalumnos[['nombre', 'nota', 'texto']]", "visto": {"pandas": "3.1.2", "valor": {"indice": [""], "columnas": ["nombre", "nota", "texto"], "num": [false, true, false], "filas": [["0", "Lucía", "8.5", "notable"], ["1", "Marc", "6.0", "aprobado"], ["2", "Aisha", "9.2", "excelente"], ["3", "Pau", "4.8", "suspenso"], ["4", "Elena", "7.1", "notable"], ["5", "Hugo", "5.5", "aprobado"], ["6", "Nora", "NaN", "NaN"], ["7", "Iker", "6.7", "aprobado"]], "total": 8}}}, {"nombre": "Todo seguido", "codigo": "(alumnos\n  .rename(columns={'nota': 'final'})\n  .drop(columns='edad')\n  .sort_values('final', ascending=False))", "visto": {"pandas": "3.1.2", "valor": {"indice": [""], "columnas": ["nombre", "ciudad", "grupo", "final"], "num": [false, false, false, true], "filas": [["2", "Aisha", "Barcelona", "2B", "9.2"], ["0", "Lucía", "Barcelona", "2A", "8.5"], ["4", "Elena", "NaN", "2A", "7.1"], ["7", "Iker", "Badalona", "2B", "6.7"], ["1", "Marc", "Badalona", "2A", "6.0"], ["5", "Hugo", "Terrassa", "2B", "5.5"], ["3", "Pau", "Sabadell", "2B", "4.8"], ["6", "Nora", "Barcelona", "2A", "NaN"]], "total": 8}}}], "datos": "import pandas as pd\n\nalumnos = pd.DataFrame({\n    'nombre': ['Lucía', 'Marc', 'Aisha', 'Pau', 'Elena', 'Hugo', 'Nora', 'Iker'],\n    'edad': [17, 18, 17, 19, 18, 17, 18, 20],\n    'ciudad': ['Barcelona', 'Badalona', 'Barcelona', 'Sabadell', None, 'Terrassa', 'Barcelona', 'Badalona'],\n    'grupo': ['2A', '2A', '2B', '2B', '2A', '2B', '2A', '2B'],\n    'nota': [8.5, 6.0, 9.2, 4.8, 7.1, 5.5, None, 6.7],\n})"}
```

::::{div}
:class: afondo
### 9 · Un trozo no es una ventana

En NumPy, un trozo de tabla era una **ventana**: al cambiarlo, cambiaba el original ([capítulo 4](04-ejes.md)). En pandas 3 no pasa nunca:

```python
barna = alumnos[['nombre', 'nota']]
barna.loc[0, 'nota'] = 0
print(alumnos.loc[0, 'nota'])
```

```text
8.5
```

Por dentro, pandas comparte los datos mientras nadie escriba, y hace la copia al primer cambio. Se llama *copy-on-write*. Tú puedes pensar que todo es copia, y no gastas memoria hasta que hace falta.

### 10 · Tu función, solo si no hay otra

`apply` llama a una función tuya con cada valor. Es cómodo, y muy lento. Con un millón de números, `n * 2 + 1` ha tardado aquí unas 2 milésimas de segundo. Con `apply` y una función que hace lo mismo, unas 150.

Antes de usarlo, busca si la cuenta sale con columnas, con `np.where`, con `.str` o con `map`.
::::

## Conexiones

- Es la idea de las funciones en matemáticas: $f(x)$ da un valor nuevo, y $x$ sigue siendo $x$. Para que $x$ cambie, hay que decirlo: $x = f(x)$.
- En SQL es al revés: `UPDATE` cambia la tabla de verdad, y no hay vuelta atrás sin una copia.

```{anywidget} ../widgets/hilo.mjs
{"hilos": [{"libro": "sql", "ruta": "/capitulos/cambiar", "texto": "`UPDATE` y `DELETE`, y por qué primero se prueba con un `SELECT`."}, {"libro": "r", "ruta": "/capitulos/dplyr", "texto": "`mutate` también devuelve una tabla nueva."}, {"libro": "python", "ruta": "/capitulos/listas-a-fondo", "texto": "La misma confusión, con dos nombres para una lista."}]}
```

## La grieta

Has subido medio punto a toda la clase y Nora sigue vacía. Has preguntado quién aprueba y ha salido que ella no.

No suspendió: no se presentó. ¿Cuánto vale un hueco? Es el [capítulo 11](11-lo-que-falta.md).

## Ejercicios

1. **Sobre 100.** Añade una columna `sobre100` con la nota multiplicada por 10.

2. **¿Cambia o no?** Di si `alumnos` cambia: `alumnos.sort_values('edad')`, `alumnos['edad'] = alumnos['edad'] + 1`, `alumnos.rename(columns={'nota': 'final'})`.

3. **¿Dónde está el fallo?** `alumnos[alumnos['nota'] > 9]['nota'] = 9`. ¿Qué querían hacer? Escríbelo bien, de dos maneras.

4. **La que falta.** A Elena le falta la ciudad, y te dice que es de Terrassa. Ponla.

5. **Quitar una fila.** Pau se da de baja. Quítalo de la tabla. ¿Qué etiquetas quedan?

::::{div}
:class: afondo
6. **Cada uno, su tope.** El 2A tiene un tope de 9 y el 2B, de 10. Sube un punto a todos sin pasar del tope de su grupo, y sin bucles.

7. **El diccionario corto.** Escribe una línea que diga qué ciudades de la tabla no están en el diccionario `{'Barcelona': 'BCN', 'Badalona': 'BDN'}`.
::::

## Solucionario

1. `alumnos['sobre100'] = alumnos['nota'] * 10`.

2. No, sí y no. Las otras dos devuelven una tabla nueva que nadie ha guardado.

3. Querían que nadie pasara de 9. `alumnos.loc[alumnos['nota'] > 9, 'nota'] = 9`, o `alumnos['nota'] = alumnos['nota'].clip(upper=9)`.

4. `alumnos.loc[alumnos['nombre'] == 'Elena', 'ciudad'] = 'Terrassa'`.

5. `alumnos = alumnos[alumnos['nombre'] != 'Pau']`, o `alumnos = alumnos.drop(3)`. Quedan 0, 1, 2, 4, 5, 6 y 7: la 3 no se la queda nadie.

::::{div}
:class: afondo
6. Con el tope como una columna más: `tope = alumnos['grupo'].map({'2A': 9, '2B': 10})`, y después `alumnos['nota'] = (alumnos['nota'] + 1).clip(upper=tope)`. Lucía se queda en 9 y Aisha, en 10.

7. `set(alumnos['ciudad'].dropna()) - {'Barcelona', 'Badalona'}`, que da Sabadell y Terrassa.
::::
