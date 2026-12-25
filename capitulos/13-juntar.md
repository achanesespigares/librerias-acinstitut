---
title: "Juntar dos tablas"
subtitle: ¿De dónde salen filas de más?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

:::{note} Comprobado el 26 de diciembre de 2026
Los resultados salen de pandas 3.1.2. El taller usa pandas 3.0.2, que es la que hay para el navegador. En este capítulo dan lo mismo.
:::

## Punto de partida

En una boda hay dos listas. En una, los invitados. En la otra, quién ha confirmado.

Para saber quién falta, alguien coge un nombre de la primera y **lo busca en la segunda**. Después el siguiente. Así hasta el final.

## La pregunta

La academia tiene cinco alumnos en una tabla y los pagos en otra. Las juntas, y salen seis filas. Alumnos hay cinco. ¿De dónde sale la otra?

## La idea

Juntar es buscar, para cada fila de una tabla, **su pareja en la otra**. Hace falta una columna que esté en las dos: la *clave*.

De cada búsqueda puede salir una de estas tres cosas:

| En la otra tabla está | Salen |
|---|---|
| Una vez | Una fila |
| Varias veces | **Una por cada vez** |
| Ninguna | Depende de lo que pidas |

En pandas se llama `merge`. Se escribe `una.merge(otra, on='clave')`.

## Construcción

### 1 · Primero, a mano

¿Quién es el tutor de cada alumno? Con un diccionario:

```python
tutor = {'2A': 'Rosa', '2B': 'Joan'}
for nombre, grupo in [('Lucía', '2A'), ('Marc', '2A'), ('Aisha', '2B')]:
    print(nombre, tutor[grupo])
```

```text
Lucía Rosa
Marc Rosa
Aisha Joan
```

El diccionario es la segunda lista, y el grupo, la clave. Un diccionario solo guarda **un valor por clave**. Una tabla no tiene ese límite, y ahí empiezan los problemas.

### 2 · Una pareja para cada uno

```{anywidget} ../widgets/juntar.mjs
{"titulo": "Cada uno, con su tutor", "etiqueta": "2 · Buscar la pareja", "idea": "Da los pasos y mira qué fila sale en cada uno.", "programa": "13-juntar", "izq": "alumnos", "der": "grupos", "clave": "grupo", "verIzq": ["nombre", "grupo"], "ver": ["nombre", "grupo", "nota", "tutor"], "variantes": [{"nombre": "", "codigo": "alumnos.merge(grupos, on='grupo')", "how": "inner", "sal": {"cols": ["nombre", "grupo", "nota", "tutor"], "num": [false, false, true, false], "f": [["Lucía", "2A", "8.5", "Rosa"], ["Marc", "2A", "6.0", "Rosa"], ["Aisha", "2B", "9.2", "Joan"], ["Pau", "2B", "4.8", "Joan"], ["Elena", "2A", "7.1", "Rosa"]]}, "de": [[0, 0], [1, 0], [2, 1], [3, 1], [4, 0]]}], "tablas": [{"n": "alumnos", "cols": ["nombre", "grupo"], "num": [false, false], "f": [["Lucía", "2A"], ["Marc", "2A"], ["Aisha", "2B"], ["Pau", "2B"], ["Elena", "2A"]]}, {"n": "grupos", "cols": ["grupo", "tutor"], "num": [false, false], "f": [["2A", "Rosa"], ["2B", "Joan"], ["2C", "Inés"]]}]}
```

El 2C no tiene alumnos, así que Inés no sale. Con `merge` a secas, solo quedan los que están **en los dos lados**.

### 3 · Los que no casan

Ahora, los pagos. Lucía ha pagado en dos veces. Marc y Elena, nada. Y hay un pago de Leo, que no está en la lista.

:::{tip} Predice
Quieres a **todos los alumnos**, hayan pagado o no. ¿Cuántas filas saldrán?
:::

```{anywidget} ../widgets/juntar.mjs
{"titulo": "¿Quién ha pagado?", "etiqueta": "3 · Los que no casan", "idea": "Cambia el botón y mira quién sale, quién no y cuántas filas hay al final.", "programa": "13-juntar", "izq": "alumnos", "der": "pagos", "clave": "nombre", "verIzq": ["nombre", "nota"], "ver": ["nombre", "nota", "importe"], "variantes": [{"nombre": "inner", "codigo": "alumnos.merge(pagos, on='nombre')", "how": "inner", "sal": {"cols": ["nombre", "nota", "importe"], "num": [false, true, true], "f": [["Lucía", "8.5", "30"], ["Lucía", "8.5", "20"], ["Aisha", "9.2", "45"], ["Pau", "4.8", "30"]]}, "de": [[0, 0], [0, 1], [2, 2], [3, 3]]}, {"nombre": "left", "codigo": "alumnos.merge(pagos, on='nombre', how='left')", "how": "left", "sal": {"cols": ["nombre", "nota", "importe"], "num": [false, true, true], "f": [["Lucía", "8.5", "30.0"], ["Lucía", "8.5", "20.0"], ["Marc", "6.0", "NaN"], ["Aisha", "9.2", "45.0"], ["Pau", "4.8", "30.0"], ["Elena", "7.1", "NaN"]]}, "de": [[0, 0], [0, 1], [1, null], [2, 2], [3, 3], [4, null]]}, {"nombre": "right", "codigo": "alumnos.merge(pagos, on='nombre', how='right')", "how": "right", "sal": {"cols": ["nombre", "nota", "importe"], "num": [false, true, true], "f": [["Lucía", "8.5", "30"], ["Lucía", "8.5", "20"], ["Aisha", "9.2", "45"], ["Pau", "4.8", "30"], ["Leo", "NaN", "25"]]}, "de": [[0, 0], [0, 1], [2, 2], [3, 3], [null, 4]]}, {"nombre": "outer", "codigo": "alumnos.merge(pagos, on='nombre', how='outer')", "how": "outer", "sal": {"cols": ["nombre", "nota", "importe"], "num": [false, true, true], "f": [["Aisha", "9.2", "45.0"], ["Elena", "7.1", "NaN"], ["Leo", "NaN", "25.0"], ["Lucía", "8.5", "30.0"], ["Lucía", "8.5", "20.0"], ["Marc", "6.0", "NaN"], ["Pau", "4.8", "30.0"]]}, "de": [[2, 2], [4, null], [null, 4], [0, 0], [0, 1], [1, null], [3, 3]]}], "tablas": [{"n": "alumnos", "cols": ["nombre", "nota"], "num": [false, true], "f": [["Lucía", "8.5"], ["Marc", "6.0"], ["Aisha", "9.2"], ["Pau", "4.8"], ["Elena", "7.1"]]}, {"n": "pagos", "cols": ["nombre", "importe"], "num": [false, true], "f": [["Lucía", "30"], ["Lucía", "20"], ["Aisha", "45"], ["Pau", "30"], ["Leo", "25"]]}]}
```

| Con `how=` | Se quedan | Para qué |
|---|---|---|
| `'inner'` | Los que están en las dos | Es lo que hace si no dices nada |
| `'left'` | Todos los de la izquierda | **La más usada**: tu lista, con algo más al lado |
| `'right'` | Todos los de la derecha | Poco: basta con girar las tablas |
| `'outer'` | Todos | Para buscar qué falta en cada lado |

### 4 · La fila de más

Ya está contestada la pregunta. Con `left` salen seis filas porque **Lucía está dos veces en `pagos`**. Su nota también sale dos veces, y eso estropea las cuentas:

```python
junta = alumnos.merge(pagos, on='nombre', how='left')
print(round(alumnos['nota'].mean(), 2))
print(round(junta['nota'].mean(), 2))
```

```text
7.12
7.35
```

La media ha subido sin que nadie estudie más. Y no ha habido ningún aviso.

Dos costumbres lo evitan. Una, comparar `len` antes y después. La otra, **decir qué esperas**. Con `validate`, si no se cumple, da un error:

```python
alumnos.merge(pagos, on='nombre', how='left', validate='one_to_one')
```

```text
MergeError: Merge keys are not unique in right dataset; not a one-to-one merge
```

El arreglo es dejar una fila por persona **antes** de juntar:

```{anywidget} ../widgets/tabla.mjs
{"titulo": "Sumar antes de juntar", "etiqueta": "4 · El arreglo", "idea": "La cuenta es la del capítulo 12. Lo que cambia es cuándo se hace.", "programa": "13-juntar", "variantes": [{"codigo": "total = pagos.groupby('nombre', as_index=False)['importe'].sum()\nalumnos.merge(total, on='nombre', how='left')", "pide": [{"b": [{"e": "pagos", "filas": "pagos['nombre'] == 'Lucía'"}], "t": "Lucía tiene dos pagos. Ahí está el problema."}, {"b": [{"e": "pagos", "filas": "pagos['nombre'] == 'Lucía'"}, "→", {"e": "pagos.groupby('nombre', as_index=False)['importe'].sum()", "n": "total", "c": "ok", "filas": "pagos.groupby('nombre', as_index=False)['importe'].sum()['nombre'] == 'Lucía'"}], "t": "Se agrupa por nombre. Ahora hay **una fila por persona**."}, {"b": [{"e": "alumnos.merge(pagos.groupby('nombre', as_index=False)['importe'].sum(), on='nombre', how='left')", "n": ""}], "t": "Cinco alumnos, cinco filas. Los 50 de Lucía van juntos."}], "escenas": [{"b": [{"k": "tabla", "n": "pagos", "s": "5 × 2", "ix": "", "cols": ["nombre", "importe"], "num": [false, true], "f": [["0", "Lucía", "30"], ["1", "Lucía", "20"], ["2", "Aisha", "45"], ["3", "Pau", "30"], ["4", "Leo", "25"]], "filas": [0, 1]}], "t": "Lucía tiene dos pagos. Ahí está el problema."}, {"b": [{"k": "tabla", "n": "pagos", "s": "5 × 2", "ix": "", "cols": ["nombre", "importe"], "num": [false, true], "f": [["0", "Lucía", "30"], ["1", "Lucía", "20"], ["2", "Aisha", "45"], ["3", "Pau", "30"], ["4", "Leo", "25"]], "filas": [0, 1]}, "→", {"k": "tabla", "n": "total", "s": "4 × 2", "ix": "", "cols": ["nombre", "importe"], "num": [false, true], "f": [["0", "Aisha", "45"], ["1", "Leo", "25"], ["2", "Lucía", "50"], ["3", "Pau", "30"]], "filas": [2], "c": "ok"}], "t": "Se agrupa por nombre. Ahora hay **una fila por persona**."}, {"b": [{"k": "tabla", "n": "", "s": "5 × 4", "ix": "", "cols": ["nombre", "grupo", "nota", "importe"], "num": [false, false, true, true], "f": [["0", "Lucía", "2A", "8.5", "50.0"], ["1", "Marc", "2A", "6.0", "NaN"], ["2", "Aisha", "2B", "9.2", "45.0"], ["3", "Pau", "2B", "4.8", "30.0"], ["4", "Elena", "2A", "7.1", "NaN"]]}], "t": "Cinco alumnos, cinco filas. Los 50 de Lucía van juntos."}]}]}
```

### 5 · ¿Quién falta en cada lado?

```{anywidget} ../widgets/tabla.mjs
{"titulo": "¿De qué lado viene cada fila?", "etiqueta": "5 · Pasar lista", "idea": "Una columna de más que dice dónde estaba cada uno.", "programa": "13-juntar", "variantes": [{"codigo": "todo = alumnos.merge(pagos, on='nombre', how='outer', indicator=True)\ntodo[todo['_merge'] != 'both']", "pide": [{"b": [{"e": "alumnos.merge(pagos, on='nombre', how='outer', indicator=True)", "n": "todo", "cols": ["_merge"]}], "t": "`both` son los que están en las dos. `left_only`, solo en `alumnos`. `right_only`, solo en `pagos`."}, {"b": [{"e": "alumnos.merge(pagos, on='nombre', how='outer', indicator=True).query(\"_merge != 'both'\")", "n": "", "cols": ["_merge"]}], "t": "Elena y Marc no han pagado. Y Leo ha pagado, pero **no está en la lista de alumnos**: hay que preguntar."}], "escenas": [{"b": [{"k": "tabla", "n": "todo", "s": "7 × 5", "ix": "", "cols": ["nombre", "grupo", "nota", "importe", "_merge"], "num": [false, false, true, true, false], "f": [["0", "Aisha", "2B", "9.2", "45.0", "both"], ["1", "Elena", "2A", "7.1", "NaN", "left_only"], ["2", "Leo", "NaN", "NaN", "25.0", "right_only"], ["3", "Lucía", "2A", "8.5", "30.0", "both"], ["4", "Lucía", "2A", "8.5", "20.0", "both"], ["5", "Marc", "2A", "6.0", "NaN", "left_only"], ["6", "Pau", "2B", "4.8", "30.0", "both"]], "rc": [4]}], "t": "`both` son los que están en las dos. `left_only`, solo en `alumnos`. `right_only`, solo en `pagos`."}, {"b": [{"k": "tabla", "n": "", "s": "3 × 5", "ix": "", "cols": ["nombre", "grupo", "nota", "importe", "_merge"], "num": [false, false, true, true, false], "f": [["1", "Elena", "2A", "7.1", "NaN", "left_only"], ["2", "Leo", "NaN", "NaN", "25.0", "right_only"], ["5", "Marc", "2A", "6.0", "NaN", "left_only"]], "rc": [4]}], "t": "Elena y Marc no han pagado. Y Leo ha pagado, pero **no está en la lista de alumnos**: hay que preguntar."}]}]}
```

Es la mejor manera de comparar dos listas. Vale para inscritos y pagados, para el almacén y la tienda, o para la lista de ayer y la de hoy.

### 6 · Cuando las claves no se entienden

Si salen menos parejas de las que esperabas, casi siempre es una de estas:

| Qué pasa | Qué ves | Arreglo |
|---|---|---|
| `'Lucía'` y `'Lucía '`, con un espacio | No casan, sin aviso | `.str.strip()` en las dos |
| `1` y `'1'`: número y texto | Un `ValueError` | Leer las dos con el mismo tipo |
| La clave se llama distinto | Un `KeyError` | `left_on='grupo', right_on='clase'` |
| Las dos tienen otra columna `nota` | `nota_x` y `nota_y` | `suffixes=('', '_examen')` |

### 7 · Una debajo de otra

A veces no quieres más columnas, sino más filas. Eso es `concat`:

```{anywidget} ../widgets/tabla.mjs
{"titulo": "Una debajo de otra", "etiqueta": "7 · Apilar", "idea": "Llegan dos alumnos nuevos en otra tabla.", "programa": "13-juntar", "variantes": [{"nombre": "Tal cual", "codigo": "pd.concat([alumnos, nuevos])", "pide": [{"antes": "nuevos = pd.DataFrame({'nombre': ['Leo', 'Sara'], 'grupo': ['2B', '2A'], 'nota': [7.0, 6.5]})", "b": [{"e": "alumnos"}, {"e": "nuevos"}], "t": "Las mismas columnas y otras personas. Aquí no hay que buscar pareja: hay que **apilar**."}, {"antes": "nuevos = pd.DataFrame({'nombre': ['Leo', 'Sara'], 'grupo': ['2B', '2A'], 'nota': [7.0, 6.5]})", "b": [{"e": "pd.concat([alumnos, nuevos])", "n": "", "ind": 1}], "t": "Siete filas. Pero mira las etiquetas: hay **dos ceros y dos unos**. `loc[0]` daría a Lucía y a Leo."}], "escenas": [{"b": [{"k": "tabla", "n": "alumnos", "s": "5 × 3", "ix": "", "cols": ["nombre", "grupo", "nota"], "num": [false, false, true], "f": [["0", "Lucía", "2A", "8.5"], ["1", "Marc", "2A", "6.0"], ["2", "Aisha", "2B", "9.2"], ["3", "Pau", "2B", "4.8"], ["4", "Elena", "2A", "7.1"]]}, {"k": "tabla", "n": "nuevos", "s": "2 × 3", "ix": "", "cols": ["nombre", "grupo", "nota"], "num": [false, false, true], "f": [["0", "Leo", "2B", "7.0"], ["1", "Sara", "2A", "6.5"]]}], "t": "Las mismas columnas y otras personas. Aquí no hay que buscar pareja: hay que **apilar**."}, {"b": [{"k": "tabla", "n": "", "s": "7 × 3", "ix": "", "cols": ["nombre", "grupo", "nota"], "num": [false, false, true], "f": [["0", "Lucía", "2A", "8.5"], ["1", "Marc", "2A", "6.0"], ["2", "Aisha", "2B", "9.2"], ["3", "Pau", "2B", "4.8"], ["4", "Elena", "2A", "7.1"], ["0", "Leo", "2B", "7.0"], ["1", "Sara", "2A", "6.5"]], "ind": 1}], "t": "Siete filas. Pero mira las etiquetas: hay **dos ceros y dos unos**. `loc[0]` daría a Lucía y a Leo."}]}, {"nombre": "Con etiquetas nuevas", "codigo": "pd.concat([alumnos, nuevos], ignore_index=True)", "pide": [{"antes": "nuevos = pd.DataFrame({'nombre': ['Leo', 'Sara'], 'grupo': ['2B', '2A'], 'nota': [7.0, 6.5]})", "b": [{"e": "alumnos"}, {"e": "nuevos"}], "t": "Lo mismo, y pides que numere de nuevo."}, {"antes": "nuevos = pd.DataFrame({'nombre': ['Leo', 'Sara'], 'grupo': ['2B', '2A'], 'nota': [7.0, 6.5]})", "b": [{"e": "pd.concat([alumnos, nuevos], ignore_index=True)", "n": "", "ind": 1}], "t": "Del 0 al 6, sin repetir."}], "escenas": [{"b": [{"k": "tabla", "n": "alumnos", "s": "5 × 3", "ix": "", "cols": ["nombre", "grupo", "nota"], "num": [false, false, true], "f": [["0", "Lucía", "2A", "8.5"], ["1", "Marc", "2A", "6.0"], ["2", "Aisha", "2B", "9.2"], ["3", "Pau", "2B", "4.8"], ["4", "Elena", "2A", "7.1"]]}, {"k": "tabla", "n": "nuevos", "s": "2 × 3", "ix": "", "cols": ["nombre", "grupo", "nota"], "num": [false, false, true], "f": [["0", "Leo", "2B", "7.0"], ["1", "Sara", "2A", "6.5"]]}], "t": "Lo mismo, y pides que numere de nuevo."}, {"b": [{"k": "tabla", "n": "", "s": "7 × 3", "ix": "", "cols": ["nombre", "grupo", "nota"], "num": [false, false, true], "f": [["0", "Lucía", "2A", "8.5"], ["1", "Marc", "2A", "6.0"], ["2", "Aisha", "2B", "9.2"], ["3", "Pau", "2B", "4.8"], ["4", "Elena", "2A", "7.1"], ["5", "Leo", "2B", "7.0"], ["6", "Sara", "2A", "6.5"]], "ind": 1}], "t": "Del 0 al 6, sin repetir."}]}]}
```

Casa las columnas por su nombre. Si en una tabla pone `nota` y en la otra `Nota`, saldrán **dos columnas llenas de huecos**.

### 8 · Ahora tú

```{anywidget} ../widgets/taller.mjs
{"titulo": "Pruébalo tú", "etiqueta": "8 · Taller", "idea": "Están cargadas las tres tablas: `alumnos`, `grupos` y `pagos`.", "ejemplos": [{"nombre": "Cada uno, con su tutor", "codigo": "alumnos.merge(grupos, on='grupo')", "visto": {"pandas": "3.1.2", "valor": {"indice": [""], "columnas": ["nombre", "grupo", "nota", "tutor"], "num": [false, false, true, false], "filas": [["0", "Lucía", "2A", "8.5", "Rosa"], ["1", "Marc", "2A", "6.0", "Rosa"], ["2", "Aisha", "2B", "9.2", "Joan"], ["3", "Pau", "2B", "4.8", "Joan"], ["4", "Elena", "2A", "7.1", "Rosa"]], "total": 5}}}, {"nombre": "La media que cambia", "codigo": "t = alumnos.merge(pagos, on='nombre', how='left')\nprint(alumnos['nota'].mean().round(2), t['nota'].mean().round(2))", "visto": {"pandas": "3.1.2", "dicho": "7.12 7.35\n"}}, {"nombre": "Que avise si hay repetidos", "codigo": "alumnos.merge(pagos, on='nombre', validate='one_to_one')", "visto": {"pandas": "3.1.2", "error": {"tipo": "MergeError", "texto": "Merge keys are not unique in right dataset; not a one-to-one merge", "linea": 1}}}, {"nombre": "Los que no han pagado", "codigo": "alumnos[~alumnos['nombre'].isin(pagos['nombre'])]", "visto": {"pandas": "3.1.2", "valor": {"indice": [""], "columnas": ["nombre", "grupo", "nota"], "num": [false, false, true], "filas": [["1", "Marc", "2A", "6.0"], ["4", "Elena", "2A", "7.1"]], "total": 2}}}, {"nombre": "¿Cuánto ha pagado cada grupo?", "codigo": "t = pagos.merge(alumnos, on='nombre')\nt.groupby('grupo')['importe'].sum()", "visto": {"pandas": "3.1.2", "valor": {"indice": ["grupo"], "columnas": ["importe"], "num": [true], "filas": [["2A", "50"], ["2B", "75"]], "total": 2}}}], "programa": "13-juntar", "datos": "import pandas as pd\n\nalumnos = pd.DataFrame({\n    'nombre': ['Lucía', 'Marc', 'Aisha', 'Pau', 'Elena'],\n    'grupo': ['2A', '2A', '2B', '2B', '2A'],\n    'nota': [8.5, 6.0, 9.2, 4.8, 7.1],\n})\ngrupos = pd.DataFrame({'grupo': ['2A', '2B', '2C'], 'tutor': ['Rosa', 'Joan', 'Inés']})\npagos = pd.DataFrame({\n    'nombre': ['Lucía', 'Lucía', 'Aisha', 'Pau', 'Leo'],\n    'importe': [30, 20, 45, 30, 25],\n})"}
```

::::{div}
:class: afondo
### 9 · Varios con varios

Si la clave se repite en **las dos** tablas, salen todas las combinaciones. Con 2 a un lado y 3 al otro, son 6:

```python
a = pd.DataFrame({'grupo': ['2A', '2A'], 'alumno': ['Lucía', 'Marc']})
b = pd.DataFrame({'grupo': ['2A', '2A', '2A'], 'asignatura': ['Mates', 'Física', 'Lengua']})
print(len(a.merge(b, on='grupo')))
```

```text
6
```

Aquí tiene sentido: cada alumno, con cada asignatura. Pero si no lo buscabas, dos tablas de mil filas pueden dar un millón. Si tu ordenador se queda sin memoria al juntar, mira si la clave se repite: `b['grupo'].is_unique`.

### 10 · Los huecos casan entre ellos

En pandas, una clave vacía **casa con otra clave vacía**:

```python
x = pd.DataFrame({'ciudad': ['Girona', None], 'alumno': ['Leo', 'Elena']})
y = pd.DataFrame({'ciudad': ['Girona', None], 'provincia': ['Girona', 'sin dato']})
print(len(x.merge(y, on='ciudad')))
```

```text
2
```

En SQL saldría una: allí un `NULL` no es igual a nada. Si puede haber huecos en la clave, quítalos antes con `dropna(subset=['ciudad'])`.

### 11 · Solo una columna

Para traer un único dato, `map` hace lo mismo que el diccionario del principio, y nunca añade filas:

```python
alumnos['tutor'] = alumnos['grupo'].map(grupos.set_index('grupo')['tutor'])
print(alumnos['tutor'].tolist())
```

```text
['Rosa', 'Rosa', 'Joan', 'Joan', 'Rosa']
```
::::

## Conexiones

- En matemáticas, «varios con varios» es un **producto**: si la clave aparece $m$ veces en una tabla y $n$ en la otra, salen $m \cdot n$ filas.
- Una base de datos bien hecha guarda cada cosa en una sola tabla. Juntar es el precio, y también la gracia.

```{anywidget} ../widgets/hilo.mjs
{"hilos": [{"libro": "sql", "ruta": "/capitulos/join", "texto": "`JOIN`: la misma idea, y los mismos duplicados."}, {"libro": "sql", "ruta": "/capitulos/left-join", "texto": "Cuando falta la pareja."}, {"libro": "r", "ruta": "/capitulos/dplyr", "texto": "`left_join` e `inner_join`, cada uno con su nombre."}]}
```

## La grieta

Secretaría te manda otro archivo, el boletín: un alumno por fila, y **una columna por asignatura**. Quieres la media de cada asignatura con `groupby`, y no puedes. No hay ninguna columna que se llame «asignatura».

Los datos están todos. Lo que no sirve es la forma. Es el [capítulo 14](14-ancha-larga.md).

## Ejercicios

1. **El aula.** `aulas` tiene dos columnas, `grupo` y `aula`, con una fila por grupo. ¿Cómo pones el aula a cada alumno sin perder a ninguno?

2. **Cuenta sin ejecutar.** La tabla `a` tiene las claves 1, 2, 3. La `b`, las claves 2, 2, 3, 4. ¿Cuántas filas dan `inner`, `left` y `outer`?

3. **¿Dónde está el fallo?** Juntas 500 clientes con sus 1200 pedidos, y sumas la columna `edad` para sacar la edad media. ¿Qué está mal?

4. **Los que no vinieron.** Tienes `inscritos` y `asistentes`, las dos con la columna `nombre`. Saca a los inscritos que no asistieron.

5. **¿`merge` o `concat`?** Di cuál usarías: las ventas de enero y las de febrero, los productos y sus precios, tres grupos de alumnos en tres archivos.

::::{div}
:class: afondo
6. **La clave de dos piezas.** Dos centros tienen un grupo que se llama 2A. ¿Cómo juntas para que no se mezclen?

7. **Cinco y siete.** Juntas `alumnos` con otra tabla con `how='left'` y salen siete filas, de cinco. ¿Cómo encuentras, en una línea, qué claves están repetidas?
::::

## Solucionario

1. `alumnos.merge(aulas, on='grupo', how='left')`. Y si quieres dormir tranquilo, `validate='many_to_one'`: muchos alumnos, un aula por grupo.

2. `inner`: 3, porque el 2 casa dos veces y el 3, una. `left`: 4, con el 1 y un hueco. `outer`: 5, con el 4 también.

3. Cada cliente sale una vez por pedido, así que los que más compran cuentan más. La edad media se saca de la tabla de clientes, antes de juntar.

4. `inscritos[~inscritos['nombre'].isin(asistentes['nombre'])]`. También vale un `merge` con `how='left'` e `indicator=True`, y quedarse con `left_only`.

5. `concat`, `merge` y `concat`. Más filas de lo mismo se apilan; más datos de los mismos se juntan.

::::{div}
:class: afondo
6. Con las dos columnas en una lista: `on=['centro', 'grupo']`. Solo casan si coinciden las dos.

7. `otra.loc[otra['nombre'].duplicated(keep=False), 'nombre'].unique()`. Con `keep=False` marca todas las repetidas, y no solo de la segunda en adelante.
::::
