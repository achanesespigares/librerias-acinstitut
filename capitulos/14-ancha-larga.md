---
title: "Ancha o larga"
subtitle: ¿Qué forma necesita cada cosa?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

:::{note} Comprobado el 26 de diciembre de 2026
Los resultados salen de pandas 3.1.2. El taller usa pandas 3.0.2, que es la que hay para el navegador. En este capítulo dan lo mismo.
:::

## Punto de partida

La compra del mes se puede apuntar de dos maneras.

En la nevera hay una **hoja con cuadros**: las semanas a un lado, y arriba fruta, carne y limpieza. En el cajón están los **tiques**: uno por compra, con su semana, su tipo y su precio.

Es el mismo dinero. La hoja se lee mejor. Con los tiques se hacen montones.

## La pregunta

El boletín tiene una columna por asignatura. Quieres la media de cada una, con `groupby`. ¿Por qué columna partes?

## La idea

| | Ancha | Larga |
|---|---|---|
| Una fila es | Un alumno | Una nota |
| La asignatura está | En los títulos | En una columna |
| Si llega otra asignatura | Una columna más | Más filas |
| Es buena para | Leer, y restar columnas | Agrupar, dibujar y guardar |
| Se consigue con | `pivot` | `melt` |

No hay una buena y otra mala. Hay una para cada cosa, y se pasa de una a otra en una línea.

## Construcción

### 1 · Primero, a mano

Para pasar de fichas anchas a una lista larga hacen falta dos bucles: uno por alumno y otro por asignatura.

```python
fichas = [{'nombre': 'Lucía', 'mates': 8, 'física': 9}, {'nombre': 'Marc', 'mates': 6, 'física': 5}]
larga = []
for f in fichas:
    for materia in ['mates', 'física']:
        larga.append((f['nombre'], materia, f[materia]))
print(larga)
```

```text
[('Lucía', 'mates', 8), ('Lucía', 'física', 9), ('Marc', 'mates', 6), ('Marc', 'física', 5)]
```

Mira lo que ha pasado con `'mates'`. Era el nombre de un campo y ahora es **un dato**.

### 2 · Cambiar de forma

:::{tip} Predice
El boletín tiene tres alumnos y tres asignaturas. ¿Cuántas filas tendrá la larga?
:::

```{anywidget} ../widgets/forma.mjs
{"titulo": "Nueve notas, dos formas", "etiqueta": "2 · Cambiar de forma", "idea": "Toca una nota y cambia de botón. Es la misma nota, en otro sitio.", "programa": "14-boletin", "fija": "nombre", "larga": ["materia", "nota"], "vistas": [{"nombre": "Ancha", "codigo": "boletin", "texto": "Una fila por alumno y una columna por asignatura. **El nombre de la asignatura es un título**, no un dato: no se le puede preguntar nada.", "tabla": {"cols": ["nombre", "mates", "física", "lengua"], "num": [false, true, true, true], "f": [["Lucía", "8", "9", "7"], ["Marc", "6", "5", "7"], ["Aisha", "9", "10", "8"]]}}, {"nombre": "Larga", "codigo": "boletin.melt(id_vars='nombre', var_name='materia', value_name='nota')", "texto": "`melt` baja los títulos. Hay **una fila por nota**, y `materia` ya es una columna como las demás. `id_vars` dice qué columna se queda quieta.", "tabla": {"cols": ["nombre", "materia", "nota"], "num": [false, false, true], "f": [["Lucía", "mates", "8"], ["Marc", "mates", "6"], ["Aisha", "mates", "9"], ["Lucía", "física", "9"], ["Marc", "física", "5"], ["Aisha", "física", "10"], ["Lucía", "lengua", "7"], ["Marc", "lengua", "7"], ["Aisha", "lengua", "8"]]}}, {"nombre": "Ancha otra vez", "codigo": "notas.pivot(index='nombre', columns='materia', values='nota').reset_index()", "texto": "`pivot` hace el camino de vuelta. Los datos son los mismos, pero **ha ordenado las filas y las columnas** por orden alfabético.", "tabla": {"cols": ["nombre", "física", "lengua", "mates"], "num": [false, true, true, true], "f": [["Aisha", "10", "8", "9"], ["Lucía", "9", "7", "8"], ["Marc", "5", "7", "6"]]}}]}
```

Con la larga, la pregunta del principio es fácil:

```python
print(notas.groupby('materia')['nota'].mean().round(2).to_dict())
```

```text
{'física': 8.0, 'lengua': 7.33, 'mates': 7.67}
```

### 3 · ¿Qué forma pide cada cosa?

```{anywidget} ../widgets/elige.mjs
{"titulo": "¿Ancha o larga?", "etiqueta": "3 · Qué forma pide", "idea": "Cinco encargos con las notas de una clase. Elige la forma en la que cuesta menos.", "casos": [{"texto": "Imprimir el boletín para las familias.", "opciones": ["Ancha", "Larga"], "bien": 0, "porque": "La va a leer una persona. Un alumno por línea y las asignaturas arriba se entiende de un vistazo."}, {"texto": "La media de cada asignatura, con `groupby`.", "opciones": ["Ancha", "Larga"], "bien": 1, "porque": "`groupby` parte por **una columna**. La asignatura tiene que ser un dato, no un título."}, {"texto": "Cuánto sube cada alumno del primer examen al segundo: `segundo - primero`.", "opciones": ["Ancha", "Larga"], "bien": 0, "porque": "Restar es una cuenta entre dos columnas de la misma fila. Las dos notas tienen que estar una al lado de la otra."}, {"texto": "Guardar las notas de todo el curso, sin saber cuántas asignaturas habrá.", "opciones": ["Ancha", "Larga"], "bien": 1, "porque": "Una asignatura nueva son **filas nuevas**. En la ancha habría que cambiar las columnas, y el código que las usa."}, {"texto": "Un gráfico con una línea por asignatura, en seaborn.", "opciones": ["Ancha", "Larga"], "bien": 1, "porque": "Se le dice «una línea por cada `materia`», y eso es el nombre de una columna. Lo verás en el capítulo 18."}]}
```

Una regla corta: **para las personas, ancha; para las cuentas, larga**. Y una prueba: si los títulos de las columnas son datos (`enero`, `febrero`, `2025`, `2026`), la tabla es ancha.

### 4 · Cuando hay repetidos

Al ensanchar, cada pareja de alumno y asignatura va a **una** casilla. ¿Y si hay dos notas?

:::{tip} Predice
Lucía tiene un 8 y un 4 en mates. ¿Qué pondrá pandas en su casilla?
:::

```{anywidget} ../widgets/tabla.mjs
{"titulo": "Dos notas para la misma casilla", "etiqueta": "4 · Repetidos", "idea": "Lucía tiene dos notas de mates: un 8 y un 4. En la tabla ancha solo hay una casilla.", "programa": "14-boletin", "variantes": [{"nombre": "pivot", "codigo": "notas.pivot(index='nombre', columns='materia', values='nota')", "pide": [{"antes": "notas = pd.concat([notas, pd.DataFrame({'nombre': ['Lucía'], 'materia': ['mates'], 'nota': [4]})], ignore_index=True)", "b": [{"e": "notas", "filas": "(notas['nombre'] == 'Lucía') & (notas['materia'] == 'mates')"}], "t": "Dos filas con el mismo alumno y la misma asignatura."}, {"antes": "notas = pd.concat([notas, pd.DataFrame({'nombre': ['Lucía'], 'materia': ['mates'], 'nota': [4]})], ignore_index=True)", "b": [{"e": "notas", "filas": "(notas['nombre'] == 'Lucía') & (notas['materia'] == 'mates')"}, {"error": "notas.pivot(index='nombre', columns='materia', values='nota')"}], "t": "`pivot` **no elige**: dice que hay repetidos y se para. Es lo que quieres si no los esperabas."}], "escenas": [{"b": [{"k": "tabla", "n": "notas", "s": "10 × 3", "ix": "", "cols": ["nombre", "materia", "nota"], "num": [false, false, true], "f": [["0", "Lucía", "mates", "8"], ["1", "Marc", "mates", "6"], ["2", "Aisha", "mates", "9"], ["3", "Lucía", "física", "9"], ["4", "Marc", "física", "5"], ["5", "Aisha", "física", "10"], ["6", "Lucía", "lengua", "7"], ["7", "Marc", "lengua", "7"], ["8", "Aisha", "lengua", "8"], ["9", "Lucía", "mates", "4"]], "filas": [0, 9]}], "t": "Dos filas con el mismo alumno y la misma asignatura."}, {"b": [{"k": "tabla", "n": "notas", "s": "10 × 3", "ix": "", "cols": ["nombre", "materia", "nota"], "num": [false, false, true], "f": [["0", "Lucía", "mates", "8"], ["1", "Marc", "mates", "6"], ["2", "Aisha", "mates", "9"], ["3", "Lucía", "física", "9"], ["4", "Marc", "física", "5"], ["5", "Aisha", "física", "10"], ["6", "Lucía", "lengua", "7"], ["7", "Marc", "lengua", "7"], ["8", "Aisha", "lengua", "8"], ["9", "Lucía", "mates", "4"]], "filas": [0, 9]}], "error": "ValueError: Index contains duplicate entries, cannot reshape", "t": "`pivot` **no elige**: dice que hay repetidos y se para. Es lo que quieres si no los esperabas."}]}, {"nombre": "pivot_table", "codigo": "notas.pivot_table(index='nombre', columns='materia', values='nota')", "pide": [{"antes": "notas = pd.concat([notas, pd.DataFrame({'nombre': ['Lucía'], 'materia': ['mates'], 'nota': [4]})], ignore_index=True)", "b": [{"e": "notas", "filas": "(notas['nombre'] == 'Lucía') & (notas['materia'] == 'mates')"}], "t": "Los mismos repetidos."}, {"antes": "notas = pd.concat([notas, pd.DataFrame({'nombre': ['Lucía'], 'materia': ['mates'], 'nota': [4]})], ignore_index=True)", "b": [{"e": "notas.pivot_table(index='nombre', columns='materia', values='nota')", "n": "", "cel": "[(1, 'mates')]"}], "t": "`pivot_table` **hace la media**, y no lo dice. Sale un 6, una nota que Lucía no ha sacado nunca."}], "escenas": [{"b": [{"k": "tabla", "n": "notas", "s": "10 × 3", "ix": "", "cols": ["nombre", "materia", "nota"], "num": [false, false, true], "f": [["0", "Lucía", "mates", "8"], ["1", "Marc", "mates", "6"], ["2", "Aisha", "mates", "9"], ["3", "Lucía", "física", "9"], ["4", "Marc", "física", "5"], ["5", "Aisha", "física", "10"], ["6", "Lucía", "lengua", "7"], ["7", "Marc", "lengua", "7"], ["8", "Aisha", "lengua", "8"], ["9", "Lucía", "mates", "4"]], "filas": [0, 9]}], "t": "Los mismos repetidos."}, {"b": [{"k": "tabla", "n": "", "s": "3 × 3", "ix": "nombre", "cols": ["física", "lengua", "mates"], "num": [true, true, true], "f": [["Aisha", "10.0", "8.0", "9.0"], ["Lucía", "9.0", "7.0", "6.0"], ["Marc", "5.0", "7.0", "6.0"]], "cel": [[1, 2]]}], "t": "`pivot_table` **hace la media**, y no lo dice. Sale un 6, una nota que Lucía no ha sacado nunca."}]}]}
```

Los nombres se parecen mucho y no hacen lo mismo. Usa `pivot` si solo quieres cambiar la forma. Usa `pivot_table` si quieres **resumir**, y di siempre cómo: `aggfunc='mean'`, `'max'`, `'count'`…

### 5 · La tabla de doble entrada

`pivot_table` es la «tabla dinámica» de Excel. Volvemos a los ocho alumnos de siempre:

```{anywidget} ../widgets/tabla.mjs
{"titulo": "Ciudad por grupo", "etiqueta": "5 · Doble entrada", "idea": "Dos preguntas a la vez: una baja y la otra cruza.", "variantes": [{"nombre": "Las medias", "codigo": "alumnos.pivot_table(index='ciudad', columns='grupo', values='nota')", "pide": [{"b": [{"e": "alumnos[['nombre','ciudad','grupo','nota']]", "n": "alumnos", "cols": ["ciudad", "grupo"]}], "t": "`index` será el lado, `columns` la parte de arriba y `values` lo que va dentro."}, {"b": [{"e": "alumnos.pivot_table(index='ciudad', columns='grupo', values='nota')", "n": ""}], "t": "Nadie de Sabadell ni de Terrassa va al 2A: ahí hay un hueco. En un `groupby` esas parejas no aparecían, y **aquí el hueco se ve**."}], "escenas": [{"b": [{"k": "tabla", "n": "alumnos", "s": "8 × 4", "ix": "", "cols": ["nombre", "ciudad", "grupo", "nota"], "num": [false, false, false, true], "f": [["0", "Lucía", "Barcelona", "2A", "8.5"], ["1", "Marc", "Badalona", "2A", "6.0"], ["2", "Aisha", "Barcelona", "2B", "9.2"], ["3", "Pau", "Sabadell", "2B", "4.8"], ["4", "Elena", "NaN", "2A", "7.1"], ["5", "Hugo", "Terrassa", "2B", "5.5"], ["6", "Nora", "Barcelona", "2A", "NaN"], ["7", "Iker", "Badalona", "2B", "6.7"]], "rc": [1, 2]}], "t": "`index` será el lado, `columns` la parte de arriba y `values` lo que va dentro."}, {"b": [{"k": "tabla", "n": "", "s": "4 × 2", "ix": "ciudad", "cols": ["2A", "2B"], "num": [true, true], "f": [["Badalona", "6.0", "6.7"], ["Barcelona", "8.5", "9.2"], ["Sabadell", "NaN", "4.8"], ["Terrassa", "NaN", "5.5"]]}], "t": "Nadie de Sabadell ni de Terrassa va al 2A: ahí hay un hueco. En un `groupby` esas parejas no aparecían, y **aquí el hueco se ve**."}]}, {"nombre": "Cuántos hay", "codigo": "pd.crosstab(alumnos['ciudad'], alumnos['grupo'])", "pide": [{"b": [{"e": "alumnos[['nombre','ciudad','grupo','nota']]", "n": "alumnos", "cols": ["ciudad", "grupo"]}], "t": "Para contar hay un atajo, `crosstab`."}, {"b": [{"e": "pd.crosstab(alumnos['ciudad'], alumnos['grupo'])", "n": ""}], "t": "Aquí lo que no hay es un cero de verdad. Suma: 7. **Falta Elena**, que no tiene ciudad."}], "escenas": [{"b": [{"k": "tabla", "n": "alumnos", "s": "8 × 4", "ix": "", "cols": ["nombre", "ciudad", "grupo", "nota"], "num": [false, false, false, true], "f": [["0", "Lucía", "Barcelona", "2A", "8.5"], ["1", "Marc", "Badalona", "2A", "6.0"], ["2", "Aisha", "Barcelona", "2B", "9.2"], ["3", "Pau", "Sabadell", "2B", "4.8"], ["4", "Elena", "NaN", "2A", "7.1"], ["5", "Hugo", "Terrassa", "2B", "5.5"], ["6", "Nora", "Barcelona", "2A", "NaN"], ["7", "Iker", "Badalona", "2B", "6.7"]], "rc": [1, 2]}], "t": "Para contar hay un atajo, `crosstab`."}, {"b": [{"k": "tabla", "n": "", "s": "4 × 2", "ix": "ciudad", "cols": ["2A", "2B"], "num": [true, true], "f": [["Badalona", "1", "1"], ["Barcelona", "2", "1"], ["Sabadell", "0", "1"], ["Terrassa", "0", "1"]]}], "t": "Aquí lo que no hay es un cero de verdad. Suma: 7. **Falta Elena**, que no tiene ciudad."}]}, {"nombre": "Con totales", "codigo": "alumnos.pivot_table(index='ciudad', columns='grupo', values='nota', margins=True)", "pide": [{"b": [{"e": "alumnos.pivot_table(index='ciudad', columns='grupo', values='nota')", "n": "sin totales"}], "t": "`margins=True` añade una fila y una columna, `All`."}, {"b": [{"e": "alumnos.pivot_table(index='ciudad', columns='grupo', values='nota', margins=True).round(2)", "n": "", "cel": "[(4, 'All')]"}], "t": "El 6.78 no es la media de la clase, que era 6.83. Son las notas de **quien tiene nota y ciudad**. Elena vuelve a faltar."}], "escenas": [{"b": [{"k": "tabla", "n": "sin totales", "s": "4 × 2", "ix": "ciudad", "cols": ["2A", "2B"], "num": [true, true], "f": [["Badalona", "6.0", "6.7"], ["Barcelona", "8.5", "9.2"], ["Sabadell", "NaN", "4.8"], ["Terrassa", "NaN", "5.5"]]}], "t": "`margins=True` añade una fila y una columna, `All`."}, {"b": [{"k": "tabla", "n": "", "s": "5 × 3", "ix": "ciudad", "cols": ["2A", "2B", "All"], "num": [true, true, true], "f": [["Badalona", "6.00", "6.70", "6.35"], ["Barcelona", "8.50", "9.20", "8.85"], ["Sabadell", "NaN", "4.80", "4.80"], ["Terrassa", "NaN", "5.50", "5.50"], ["All", "7.25", "6.55", "6.78"]], "cel": [[4, 2]]}], "t": "El 6.78 no es la media de la clase, que era 6.83. Son las notas de **quien tiene nota y ciudad**. Elena vuelve a faltar."}]}]}
```

### 6 · Ahora tú

```{anywidget} ../widgets/taller.mjs
{"titulo": "Pruébalo tú", "etiqueta": "6 · Taller", "idea": "Están `boletin`, que es la ancha, y `notas`, que es la larga.", "ejemplos": [{"nombre": "De ancha a larga", "codigo": "boletin.melt(id_vars='nombre', var_name='materia', value_name='nota')", "visto": {"pandas": "3.1.2", "valor": {"indice": [""], "columnas": ["nombre", "materia", "nota"], "num": [false, false, true], "filas": [["0", "Lucía", "mates", "8"], ["1", "Marc", "mates", "6"], ["2", "Aisha", "mates", "9"], ["3", "Lucía", "física", "9"], ["4", "Marc", "física", "5"], ["5", "Aisha", "física", "10"], ["6", "Lucía", "lengua", "7"], ["7", "Marc", "lengua", "7"], ["8", "Aisha", "lengua", "8"]], "total": 9}}}, {"nombre": "La media de cada asignatura", "codigo": "notas.groupby('materia')['nota'].mean()", "visto": {"pandas": "3.1.2", "valor": {"indice": ["materia"], "columnas": ["nota"], "num": [true], "filas": [["física", "8.000000"], ["lengua", "7.333333"], ["mates", "7.666667"]], "total": 3}}}, {"nombre": "La media de cada alumno, desde la ancha", "codigo": "boletin[['mates', 'física', 'lengua']].mean(axis=1)", "visto": {"pandas": "3.1.2", "valor": {"indice": [""], "columnas": [""], "num": [true], "filas": [["0", "8.0"], ["1", "6.0"], ["2", "9.0"]], "total": 3}}}, {"nombre": "De larga a ancha", "codigo": "notas.pivot(index='materia', columns='nombre', values='nota')", "visto": {"pandas": "3.1.2", "valor": {"indice": ["materia"], "columnas": ["Aisha", "Lucía", "Marc"], "num": [true, true, true], "filas": [["física", "10", "9", "5"], ["lengua", "8", "7", "7"], ["mates", "9", "8", "6"]], "total": 3}}}, {"nombre": "La mejor asignatura de cada uno", "codigo": "notas.loc[notas.groupby('nombre')['nota'].idxmax()]", "visto": {"pandas": "3.1.2", "valor": {"indice": [""], "columnas": ["nombre", "materia", "nota"], "num": [false, false, true], "filas": [["5", "Aisha", "física", "10"], ["3", "Lucía", "física", "9"], ["7", "Marc", "lengua", "7"]], "total": 3}}}], "programa": "14-boletin", "datos": "import pandas as pd\n\nboletin = pd.DataFrame({\n    'nombre': ['Lucía', 'Marc', 'Aisha'],\n    'mates': [8, 6, 9],\n    'física': [9, 5, 10],\n    'lengua': [7, 7, 8],\n})\nnotas = boletin.melt(id_vars='nombre', var_name='materia', value_name='nota')"}
```

::::{div}
:class: afondo
### 7 · Dos datos en un título

A veces el título esconde dos cosas a la vez: `mates_1` es la asignatura **y** el trimestre. Se alarga, y después se parte el texto:

```python
t = pd.DataFrame({'nombre': ['Lucía'], 'mates_1': [8], 'mates_2': [9], 'física_1': [7]})
l = t.melt(id_vars='nombre', value_name='nota')
l[['materia', 'trimestre']] = l['variable'].str.split('_', expand=True)
print(l[['nombre', 'materia', 'trimestre', 'nota']])
```

```text
  nombre materia trimestre  nota
0  Lucía   mates         1     8
1  Lucía   mates         2     9
2  Lucía  física         1     7
```

`expand=True` reparte los trozos en columnas. Ojo: el trimestre ha quedado como texto.

### 8 · Es un `groupby` puesto de pie

`pivot_table` no hace nada nuevo. Agrupa por dos columnas y sube una de ellas a los títulos, que es lo que hace `unstack`:

```python
a = alumnos.groupby(['ciudad', 'grupo'])['nota'].mean().unstack()
b = alumnos.pivot_table(index='ciudad', columns='grupo', values='nota')
print(a.equals(b))
```

```text
True
```
::::

## Conexiones

- La larga es la que en estadística llaman *tidy*, ordenada: cada fila es una observación y cada columna, una variable.
- Es la misma información que una función de dos variables: $n(\text{alumno}, \text{materia})$. Se puede escribir como una tabla de doble entrada o como una lista de parejas con su valor.

```{anywidget} ../widgets/hilo.mjs
{"hilos": [{"libro": "r", "ruta": "/capitulos/tidyr", "texto": "`pivot_longer` y `pivot_wider`: allí el nombre dice hacia dónde va."}, {"libro": "sql", "ruta": "/capitulos/normalizacion", "texto": "Por qué las bases de datos se guardan en largo."}, {"libro": "r", "ruta": "/capitulos/ggplot2", "texto": "Los gráficos que piden la forma larga."}]}
```

## La grieta

La siguiente tabla ancha que te llegará tendrá los meses en los títulos: enero, febrero, marzo. La alargas, y los meses pasan a ser texto.

Los ordenas, y sale abril antes que enero. Una fecha no es un texto. ¿Qué es? Es el [capítulo 15](15-fechas.md), todo «A fondo».

Si vas por la ruta base, el siguiente es el [capítulo 16](16-primer-grafico.md), con el primer gráfico.

## Ejercicios

1. **¿Cuántas filas?** Una tabla ancha tiene 20 alumnos, la columna `nombre` y 6 asignaturas. ¿Cuántas filas y columnas tiene al alargarla?

2. **Alarga.** `ventas` tiene las columnas `tienda`, `enero`, `febrero` y `marzo`. Escribe la línea que la alarga, con los nombres `mes` y `euros`.

3. **¿Qué forma?** Tienes el peso de 30 personas antes y después de un tratamiento. ¿Cuál te conviene para saber cuánto ha cambiado cada una?

4. **¿Dónde está el fallo?** Alguien ensancha con `pivot_table` y ve que Marc tiene un 5.5 en física. En la tabla larga no hay ningún 5.5. ¿Qué ha pasado?

5. **Edad media.** Haz una tabla con las ciudades a un lado, los grupos arriba y la edad media dentro.

::::{div}
:class: afondo
6. **Los que faltan.** En una tabla larga, a Marc le falta la fila de física. ¿Se nota al agrupar? ¿Y al ensanchar?

7. **Dos en uno.** Los títulos son `2025_kg`, `2025_euros`, `2026_kg` y `2026_euros`. ¿Cómo la dejas con las columnas `año`, `kg` y `euros`?
::::

## Solucionario

1. 120 filas, que son 20 × 6, y 3 columnas: el nombre, la asignatura y la nota.

2. `ventas.melt(id_vars='tienda', var_name='mes', value_name='euros')`.

3. La ancha, con una columna `antes` y otra `despues`. El cambio es una resta entre dos columnas.

4. Marc tiene dos notas de física en la larga, por ejemplo un 5 y un 6, y `pivot_table` ha hecho la media. Con `pivot` habría salido un error.

5. `alumnos.pivot_table(index='ciudad', columns='grupo', values='edad')`.

::::{div}
:class: afondo
6. Al agrupar no se nota: la media de física sale con una nota menos, y ya está. Al ensanchar aparece un hueco en su casilla. Es una buena manera de buscar lo que falta.

7. Se alarga, se parte el título y se ensancha solo la segunda pieza. Con `t` como tabla y `tienda` como columna fija:

   ```python
   l = t.melt(id_vars='tienda')
   l[['año', 'que']] = l['variable'].str.split('_', expand=True)
   l.pivot(index=['tienda', 'año'], columns='que', values='value').reset_index()
   ```
::::
