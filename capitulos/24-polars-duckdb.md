---
title: "Polars y DuckDB"
subtitle: ¿Y si la tabla es enorme?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

:::{note} Comprobado el 26 de diciembre de 2026
Los resultados salen de Polars 2.2.0, DuckDB 2.0.1 y pandas 3.1.2. El taller usa versiones anteriores, que son las que hay para el navegador: Polars 1.33.1 y DuckDB 1.5.1. Lo que hay aquí funciona en todas.
:::

## Punto de partida

Quieres saber cuántos libros de la biblioteca se publicaron en 1984. Puedes sacarlos **todos** a la mesa y mirarlos uno a uno. O puedes ir al fichero, abrir el cajón de los años y contar fichas.

Con cien libros da igual. Con un millón, no cabe en la mesa.

## La pregunta

pandas saca todos los libros a la mesa: carga la tabla entera en la memoria y después trabaja. ¿Qué haces cuando la tabla no cabe, o cuando cabe pero tarda?

## La idea

Hay dos librerías que preguntan primero **qué te hace falta** y solo tocan eso:

| | pandas | Polars | DuckDB |
|---|---|---|---|
| Se escribe con | Corchetes y métodos | Métodos encadenados | SQL |
| ¿Carga todo? | Sí | No, si se lo pides con `scan` | No |
| ¿Tiene índice? | Sí | No | No |
| Usa todos los núcleos | Casi nunca | Sí | Sí |

No son mejores: son para otra cosa. Con diez mil filas, usa la que conozcas.

## Construcción

Una tabla pequeña, para ver la forma. Para instalar las dos, `uv add polars duckdb`:

```{literalinclude} ../programas/24-ventas.py
:language: python
```

`ventas` es la tabla de pandas y `tabla`, la misma en Polars.

### 1 · Primero, con lo que tienes

Antes de cambiar de librería, pandas puede leer un archivo enorme **a trozos**. Nunca tiene en la mesa más de uno:

```python
total = 0
for trozo in pd.read_csv('ventas.csv', chunksize=3):
    total += trozo['unidades'].sum()
print(total)
```

```text
58
```

Para sumar va muy bien: la suma de las sumas es la suma. Con la media ya hay que pensar, y con la mediana no sale. A mano solo se llega hasta aquí.

### 2 · La misma pregunta, tres veces

:::{tip} Predice
Conoces la de pandas. Antes de mirar las otras, ¿cuál crees que se parecerá más a una frase?
:::

```{anywidget} ../widgets/tres.mjs
{"titulo": "Tres maneras de decirlo", "etiqueta": "2 · Lado a lado", "idea": "Elige una pregunta y cambia de librería. Las tres contestan lo mismo.", "programa": "24-ventas", "preguntas": [{"nombre": "Unidades por tienda", "con": [{"libreria": "pandas", "codigo": "ventas.groupby('tienda')['unidades'].sum()", "t": "Partir, sumar y juntar, como en el capítulo 12. La tienda queda en el índice.", "sale": "tienda\nGràcia    10\nHorta     25\nSants     23\nName: unidades, dtype: int64"}, {"libreria": "Polars", "codigo": "tabla.group_by('tienda').agg(pl.col('unidades').sum()).sort('tienda')", "escrito": "(tabla\n    .group_by('tienda')\n    .agg(pl.col('unidades').sum())\n    .sort('tienda'))", "t": "`pl.col('unidades')` es «la columna unidades», y se le encadena qué hacer. **No hay índice**, y el orden no se guarda si no lo pides con `sort`.", "sale": "shape: (3, 2)\n┌────────┬──────────┐\n│ tienda ┆ unidades │\n│ ---    ┆ ---      │\n│ str    ┆ i64      │\n╞════════╪══════════╡\n│ Gràcia ┆ 10       │\n│ Horta  ┆ 25       │\n│ Sants  ┆ 23       │\n└────────┴──────────┘"}, {"libreria": "DuckDB", "codigo": "duckdb.sql(\"select tienda, sum(unidades) as unidades from ventas group by tienda order by tienda\")", "escrito": "duckdb.sql(\"\"\"\n    select tienda, sum(unidades) as unidades\n    from ventas\n    group by tienda\n    order by tienda\n\"\"\")", "t": "Es SQL. Y fíjate en el `from`: `ventas` es **tu variable de Python**, la tabla de pandas. DuckDB la encuentra por el nombre.", "sale": "┌─────────┬──────────┐\n│ tienda  │ unidades │\n│ varchar │  int128  │\n├─────────┼──────────┤\n│ Gràcia  │       10 │\n│ Horta   │       25 │\n│ Sants   │       23 │\n└─────────┴──────────┘"}]}, {"nombre": "Solo lo caro", "con": [{"libreria": "pandas", "codigo": "ventas.loc[ventas['precio'] > 10, ['tienda', 'unidades']]", "t": "Una máscara para las filas y una lista para las columnas. A la izquierda quedan los números de fila **de la tabla grande**.", "sale": "   tienda  unidades\n1  Gràcia         3\n2   Sants         2\n5   Horta         1"}, {"libreria": "Polars", "codigo": "tabla.filter(pl.col('precio') > 10).select('tienda', 'unidades')", "escrito": "(tabla\n    .filter(pl.col('precio') > 10)\n    .select('tienda', 'unidades'))", "t": "`filter` para las filas y `select` para las columnas. Se lee en el orden en que se hace.", "sale": "shape: (3, 2)\n┌────────┬──────────┐\n│ tienda ┆ unidades │\n│ ---    ┆ ---      │\n│ str    ┆ i64      │\n╞════════╪══════════╡\n│ Gràcia ┆ 3        │\n│ Sants  ┆ 2        │\n│ Horta  ┆ 1        │\n└────────┴──────────┘"}, {"libreria": "DuckDB", "codigo": "duckdb.sql(\"select tienda, unidades from ventas where precio > 10\")", "escrito": "duckdb.sql(\"\"\"\n    select tienda, unidades\n    from ventas\n    where precio > 10\n\"\"\")", "t": "`where` para las filas y `select` para las columnas.", "sale": "┌─────────┬──────────┐\n│ tienda  │ unidades │\n│ varchar │  int64   │\n├─────────┼──────────┤\n│ Gràcia  │        3 │\n│ Sants   │        2 │\n│ Horta   │        1 │\n└─────────┴──────────┘"}]}, {"nombre": "Las tres mejores", "con": [{"libreria": "pandas", "codigo": "ventas.assign(importe=ventas['unidades'] * ventas['precio']).nlargest(3, 'importe')[['tienda', 'importe']]", "escrito": "(ventas\n    .assign(importe=ventas['unidades'] * ventas['precio'])\n    .nlargest(3, 'importe')\n    [['tienda', 'importe']])", "t": "Una columna nueva, las tres mayores y las columnas que interesan.", "sale": "   tienda  importe\n1  Gràcia    105.0\n6   Sants     72.0\n2   Sants     70.0"}, {"libreria": "Polars", "codigo": "tabla.with_columns(importe=pl.col('unidades') * pl.col('precio')).sort('importe', descending=True).head(3).select('tienda', 'importe')", "escrito": "(tabla\n    .with_columns(importe=pl.col('unidades') * pl.col('precio'))\n    .sort('importe', descending=True)\n    .head(3)\n    .select('tienda', 'importe'))", "t": "`with_columns` añade. `tabla['importe'] = …` **no existe** en Polars: cada paso da una tabla nueva.", "sale": "shape: (3, 2)\n┌────────┬─────────┐\n│ tienda ┆ importe │\n│ ---    ┆ ---     │\n│ str    ┆ f64     │\n╞════════╪═════════╡\n│ Gràcia ┆ 105.0   │\n│ Sants  ┆ 72.0    │\n│ Sants  ┆ 70.0    │\n└────────┴─────────┘"}, {"libreria": "DuckDB", "codigo": "duckdb.sql(\"select tienda, unidades * precio as importe from ventas order by importe desc limit 3\")", "escrito": "duckdb.sql(\"\"\"\n    select tienda, unidades * precio as importe\n    from ventas\n    order by importe desc\n    limit 3\n\"\"\")", "t": "`desc` es de mayor a menor, y `limit 3`, solo tres.", "sale": "┌─────────┬─────────┐\n│ tienda  │ importe │\n│ varchar │ double  │\n├─────────┼─────────┤\n│ Gràcia  │   105.0 │\n│ Sants   │    72.0 │\n│ Sants   │    70.0 │\n└─────────┴─────────┘"}]}]}
```

Debajo de cada nombre, Polars y DuckDB escriben **el tipo**: `str`, `i64`, `f64`. Son estrictas: una columna es de un tipo y no se mezcla.

### 3 · Pedir sin cargar

Aquí está la diferencia. `pl.read_csv` lee el archivo. `pl.scan_csv` **no lee nada**: apunta lo que quieres.

:::{tip} Predice
La tabla tiene cuatro columnas. Pides la tienda de las ventas de más de diez euros. ¿Cuántas columnas hay que leer?
:::

```python
pedido = (pl.scan_csv('ventas.csv')
          .filter(pl.col('precio') > 10)
          .select('tienda'))
plan = pedido.explain()
print('PROJECT 2/4 COLUMNS' in plan)
```

```text
True
```

`explain()` cuenta el plan sin hacerlo. Dice `PROJECT 2/4 COLUMNS`: solo la tienda, que es la que pides, y el precio, que hace falta para filtrar. El producto y las unidades **ni se miran**. Cuando estás conforme, `collect()`:

```python
print(pedido.collect()['tienda'].to_list())
```

```text
['Gràcia', 'Sants', 'Horta']
```

Como ve el pedido entero antes de empezar, puede ahorrarse trabajo. pandas hace cada línea en cuanto la lees, y no sabe lo que viene después.

DuckDB hace lo mismo. Le das el archivo entre comillas, como si fuera una tabla:

```python
print(duckdb.sql("select count(*) from 'ventas.csv' where precio > 10").fetchall()[0][0])
```

```text
3
```

### 4 · Cambiar el archivo

Un CSV es un texto, línea a línea. Para sumar una columna hay que pasar por encima de todas las demás. **Parquet** guarda cada columna por separado, en trozos, y apunta el menor y el mayor de cada uno.

```{anywidget} ../widgets/plan.mjs
{"titulo": "Lo que hay que leer", "etiqueta": "4 · Parquet", "idea": "Son 400 000 ventas de un año, ordenadas por fecha. Cada cuadro es un trozo del archivo. En vino, los que hay que leer.", "programa": "24-ventas", "csv": "No hay cuadros que saltarse. Hay que leer el texto entero, **aunque solo quieras una columna**.", "preguntas": [{"nombre": "Toda la tabla", "codigo": "pl.scan_parquet('ventas.parquet')", "usa": ["fecha", "tienda", "producto", "unidades", "precio", "cliente"], "t": "Es lo mismo y ocupa mucho menos: en una columna los valores se parecen, y lo que se parece se comprime bien.", "lee": [[1, 1, 1, 1, 1, 1], [1, 1, 1, 1, 1, 1], [1, 1, 1, 1, 1, 1], [1, 1, 1, 1, 1, 1], [1, 1, 1, 1, 1, 1], [1, 1, 1, 1, 1, 1], [1, 1, 1, 1, 1, 1], [1, 1, 1, 1, 1, 1]], "mb": 2.98}, {"nombre": "Una suma", "codigo": "pl.scan_parquet('ventas.parquet').select(pl.col('unidades').sum())", "usa": ["unidades"], "t": "Una columna y nada más. Las otras cinco se quedan en el disco.", "lee": [[0, 0, 0, 1, 0, 0], [0, 0, 0, 1, 0, 0], [0, 0, 0, 1, 0, 0], [0, 0, 0, 1, 0, 0], [0, 0, 0, 1, 0, 0], [0, 0, 0, 1, 0, 0], [0, 0, 0, 1, 0, 0], [0, 0, 0, 1, 0, 0]], "mb": 0.16}, {"nombre": "La suma de diciembre", "codigo": "pl.scan_parquet('ventas.parquet').filter(pl.col('fecha') >= pl.date(2026, 12, 1)).select(pl.col('unidades').sum())", "usa": ["fecha", "unidades"], "desde": "2026-12-01", "t": "Cada trozo tiene apuntadas su primera y su última fecha. Siete de los ocho acaban antes de diciembre, y **se saltan sin abrirlos**.", "lee": [[0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [1, 0, 0, 1, 0, 0]], "mb": 0.02}], "columnas": ["fecha", "tienda", "producto", "unidades", "precio", "cliente"], "grupos": [["2026-01-01", "2026-02-15"], ["2026-02-15", "2026-04-02"], ["2026-04-02", "2026-05-18"], ["2026-05-18", "2026-07-02"], ["2026-07-02", "2026-08-17"], ["2026-08-17", "2026-10-01"], ["2026-10-01", "2026-11-16"], ["2026-11-16", "2026-12-31"]], "mb": {"csv": 14.7, "parquet": 3.0}}
```

Se guarda con `ventas.to_parquet('ventas.parquet')` en pandas, que necesita `pyarrow`, o con `tabla.write_parquet('ventas.parquet')` en Polars. No se puede abrir con un editor, y Excel no lo abre con doble clic: es para guardar y calcular, no para enseñar.

### 5 · ¿Cuánto se gana?

Cinco millones de ventas, y sumar las unidades por tienda. Son 175 MB en CSV y 35 en Parquet. En el ordenador donde se ha hecho este libro, con dos núcleos:

| | Desde CSV | Desde Parquet |
|---|---|---|
| pandas, la tabla entera | 0.9 s | — |
| pandas, solo dos columnas | 0.8 s | 0.3 s |
| Polars | 0.3 s | 0.08 s |
| DuckDB | 0.8 s | 0.07 s |

Tres cosas que se ven aquí:

- **Lo que más cambia es el archivo.** Pasar a Parquet ayuda a las tres.
- pandas no lo hace mal: menos de un segundo para cinco millones. Eso sí, la tabla entera le ocupa **unos 320 MB de memoria**. Con cincuenta millones serían más de tres gigas.
- En tu ordenador saldrán otros números. Mide con tus datos antes de cambiar nada.

### 6 · ¿Con cuál?

```{anywidget} ../widgets/elige.mjs
{"titulo": "¿Cuál usas?", "etiqueta": "6 · Elegir", "idea": "Cinco encargos. Casi siempre hay más de una respuesta buena; elige la que menos trabajo da.", "casos": [{"texto": "Las notas de 300 alumnos, para hacer un gráfico.", "opciones": ["pandas", "Polars", "DuckDB"], "bien": 0, "porque": "Es poco, y seaborn y Matplotlib esperan una tabla de pandas. Cambiar no te ahorra nada."}, {"texto": "Doce archivos Parquet, uno por mes, de 2 GB cada uno. Quieres el total por tienda.", "opciones": ["pandas", "DuckDB"], "bien": 1, "porque": "Con `from 'ventas-*.parquet'` lee los doce como si fueran una tabla, y solo las dos columnas que hacen falta."}, {"texto": "Un compañero que sabe SQL, y nada de Python, tiene que revisar tu cálculo.", "opciones": ["Polars", "DuckDB"], "bien": 1, "porque": "Podrá leer la consulta tal cual."}, {"texto": "Una limpieza de quince pasos sobre veinte millones de filas, dentro de un programa.", "opciones": ["Polars", "pandas"], "bien": 0, "porque": "Los pasos encadenados se leen bien, y como ve el plan entero, no repite trabajo."}, {"texto": "El programa del trimestre pasado va bien con pandas y tarda cuatro segundos.", "opciones": ["Reescribirlo en Polars", "Dejarlo como está"], "bien": 1, "porque": "Funciona y nadie espera por él. Reescribir también es una manera de meter fallos."}]}
```

### 7 · Ir y volver

Se pueden mezclar. DuckDB para lo grande y pandas para el final:

```python
resumen = duckdb.sql("select tienda, sum(unidades * precio) as euros from ventas group by tienda").df()
print(type(resumen).__name__, resumen['euros'].sum())
```

```text
DataFrame 450.0
```

`.df()` lo convierte en una tabla de pandas. De ahí, al gráfico o al Excel. Para Polars es `tabla.to_pandas()`, y de vuelta, `pl.from_pandas(ventas)`. Necesitan `pyarrow`.

### 8 · Ahora tú

```{anywidget} ../widgets/taller.mjs
{"titulo": "Pruébalo tú", "etiqueta": "8 · Taller", "libreria": "Polars", "idea": "Están `ventas`, `tabla` y el archivo `ventas.csv`, y las tres librerías: `pd`, `pl` y `duckdb`.", "programa": "24-ventas", "ejemplos": [{"nombre": "Polars", "codigo": "(tabla\n    .group_by('tienda')\n    .agg(pl.col('unidades').sum())\n    .sort('tienda'))", "visto": {"polars": "2.2.0", "valor": {"texto": "shape: (3, 2)\n┌────────┬──────────┐\n│ tienda ┆ unidades │\n│ ---    ┆ ---      │\n│ str    ┆ i64      │\n╞════════╪══════════╡\n│ Gràcia ┆ 10       │\n│ Horta  ┆ 25       │\n│ Sants  ┆ 23       │\n└────────┴──────────┘"}}}, {"nombre": "DuckDB, sobre tu tabla", "codigo": "duckdb.sql(\"\"\"\n    select producto, sum(unidades * precio) as euros\n    from ventas\n    group by producto\n    order by euros desc\n\"\"\")", "visto": {"polars": "2.2.0", "valor": {"texto": "┌──────────┬────────┐\n│ producto │ euros  │\n│ varchar  │ double │\n├──────────┼────────┤\n│ mochila  │  210.0 │\n│ estuche  │  160.0 │\n│ libreta  │   80.0 │\n└──────────┴────────┘\n"}}}, {"nombre": "DuckDB, sobre un archivo", "codigo": "duckdb.sql(\"select * from 'ventas.csv' where unidades > 5\").df()", "visto": {"polars": "2.2.0", "valor": {"indice": [""], "columnas": ["tienda", "producto", "unidades", "precio"], "num": [false, false, true, true], "filas": [["0", "Sants", "libreta", "12", "2.5"], ["1", "Horta", "libreta", "20", "2.5"], ["2", "Gràcia", "estuche", "7", "8.0"], ["3", "Sants", "estuche", "9", "8.0"]], "total": 4}}}, {"nombre": "El plan", "codigo": "print(pl.scan_csv('ventas.csv').filter(pl.col('precio') > 10).select('tienda').explain())", "visto": {"polars": "2.2.0", "dicho": "simple π 1/1 [\"tienda\"]\n  Csv SCAN [ventas.csv]\n  PROJECT 2/4 COLUMNS\n  SELECTION: col(\"precio\") > 10.0\n  ESTIMATED ROWS: 10\n"}}, {"nombre": "Un error", "codigo": "tabla['importe'] = 0", "visto": {"polars": "2.2.0", "error": {"tipo": "TypeError", "texto": "DataFrame object does not support `Series` assignment by index", "linea": 1}}}], "datos": "import duckdb\nimport pandas as pd\nimport polars as pl\n\nventas = pd.DataFrame({\n    'tienda': ['Sants', 'Gràcia', 'Sants', 'Horta', 'Gràcia', 'Horta', 'Sants', 'Horta'],\n    'producto': ['libreta', 'mochila', 'mochila', 'libreta', 'estuche', 'mochila', 'estuche', 'estuche'],\n    'unidades': [12, 3, 2, 20, 7, 1, 9, 4],\n    'precio': [2.5, 35.0, 35.0, 2.5, 8.0, 35.0, 8.0, 8.0],\n})\nventas.to_csv('ventas.csv', index=False)\ntabla = pl.read_csv('ventas.csv')"}
```

El Polars del navegador es una versión recortada: enseña el plan, pero no hace `collect()` ni lee Parquet. En tu ordenador, sí.

::::{div}
:class: afondo
### 9 · Lo que falta, dos veces

```python
raro = pl.DataFrame({'x': [1.0, None, float('nan')]})
print(raro['x'].null_count(), raro['x'].is_nan().sum())
print(raro['x'].mean())
```

```text
1 1
nan
```

pandas trata igual el hueco y el `NaN`. Polars los separa: `null` es **«no hay dato»** y se salta; `NaN` es el resultado de una cuenta imposible, y lo contagia todo. Al traer datos de otro sitio, pásalos con `fill_nan(None)`.

### 10 · Más grande que la memoria

```python
resultado = pedido.collect(engine='streaming')
```

Con `engine='streaming'`, Polars va haciendo el trabajo por tandas, como el bucle del principio, pero sin que tengas que pensar cómo se juntan los trozos. DuckDB, cuando no le cabe algo, usa el disco.

### 11 · Librerías que se mueven

Entre la versión del taller y la de este texto hay un cambio de número grande en las dos: de la 1 a la 2. Aquí solo hay lo que funciona en ambas. Un ejemplo: para sacar un único valor, en DuckDB 1 se escribía `.fetchone()`. En la 2 da error, y te dice qué poner en su lugar.

Con lo que encuentres por internet, **mira la fecha**: mucho código de Polars de hace dos años ya no va.
::::

## Conexiones

- Decir qué quieres y dejar que la máquina decida cómo es la idea de SQL, de los años setenta. `scan` hace lo mismo con otra forma de escribir.
- Que el plan mire los menores y mayores de cada trozo es lo que hace un **índice** en una base de datos: descartar sin abrir.

```{anywidget} ../widgets/hilo.mjs
{"hilos": [{"libro": "sql", "ruta": "/capitulos/select", "texto": "El lenguaje de DuckDB, desde el principio."}, {"libro": "sql", "ruta": "/capitulos/indices", "texto": "Cómo se encuentra una fila sin mirarlas todas."}, {"libro": "julia", "ruta": "/capitulos/rendimiento", "texto": "Medir antes de correr."}]}
```

## La grieta

Ya tienes todas las piezas: pedir los datos, limpiarlos, juntarlos, dibujarlos y devolverlos en un archivo que cualquiera abre.

Pero las has usado **de una en una**. En un trabajo de verdad van seguidas, y dentro de tres meses hay que repetirlo. ¿Puede hacerse solo la próxima vez? Es el [capítulo 25](25-informe.md).

## Ejercicios

1. **Traduce.** Pasa a Polars: `ventas[ventas['tienda'] == 'Horta']['unidades'].sum()`. ¿Y a SQL?

2. **¿Cuántas columnas?** En un Parquet de 40 columnas pides la media de `precio` de las ventas de `tienda` igual a Clot. ¿Cuántas hay que leer?

3. **¿Dónde está el fallo?** Alguien escribe `pl.scan_csv('ventas.csv').filter(pl.col('precio') > 10)`, lo imprime y no ve ninguna fila. Dice que no hay ventas caras.

4. **La media a trozos.** Lee `ventas.csv` de tres en tres y calcula la media de `unidades`. ¿Vale hacer la media de las medias?

5. **El archivo que toca.** ¿CSV, Excel o Parquet? Para mandar la lista a secretaría. Para guardar cinco años de registros. Para pasar datos a un programa antiguo que no conoces.

::::{div}
:class: afondo
6. **Desordenado.** Si las ventas del Parquet estuvieran barajadas, ¿se podría saltar trozos al pedir diciembre? ¿Por qué?

7. **Sin orden.** Haces un `group_by` en Polars dos veces y las filas salen en distinto orden. ¿Es un fallo?
::::

## Solucionario

1. `tabla.filter(pl.col('tienda') == 'Horta')['unidades'].sum()`. En SQL, `select sum(unidades) from ventas where tienda = 'Horta'`, con un solo igual y comillas simples. Las tres dan 25.

2. Dos: `precio`, para la media, y `tienda`, para filtrar.

3. Falta `collect()`. Lo que ha impreso es el plan, no el resultado: todavía no ha leído nada.

4. No vale: el último trozo tiene dos filas y pesaría igual que los de tres. Hay que llevar la suma y la cuenta:

   ```python
   suma = cuantos = 0
   for trozo in pd.read_csv('ventas.csv', chunksize=3):
       suma += trozo['unidades'].sum()
       cuantos += len(trozo)
   print(suma / cuantos)
   ```

   Da 7.25. La media de las medias da 7.17.

5. Excel, porque lo va a abrir una persona. Parquet: ocupa poco, guarda los tipos y se lee por columnas. CSV: lo entiende casi cualquier programa, por viejo que sea.

::::{div}
:class: afondo
6. No. Cada trozo tendría ventas de todo el año: su primera fecha sería de enero y la última, de diciembre. Habría que abrirlos todos. **Ordenar antes de guardar** es lo que hace útiles esos apuntes.

7. No. Reparte el trabajo entre los núcleos, y cada grupo sale cuando acaba. Si el orden importa, pídelo con `sort`.
::::
