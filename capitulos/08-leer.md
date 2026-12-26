---
title: "Leer un archivo"
subtitle: ¿Por qué mis notas son texto?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

:::{note} Comprobado el 26 de diciembre de 2026
Los resultados salen de pandas 3.1.2. El taller usa pandas 3.0.2, que es la que hay para el navegador. En este capítulo dan lo mismo.
:::

## Punto de partida

Una amiga te escribe: «Nos vemos el 03/02». ¿Es el 3 de febrero o el 2 de marzo?

Depende de dónde viva. Lo escrito es lo mismo. Lo que cambia es **la costumbre de quien lo escribe**, y eso no viene en el mensaje.

## La pregunta

El instituto te pasa las notas en un archivo. Lo abres con pandas, pides la media y da un error: dice que la columna es texto. En la pantalla se ven números. ¿Qué pasa?

## La idea

Un **CSV** es un archivo de texto: una línea por fila y un signo entre dato y dato. No dice nada más. Ni qué signo ha usado, ni qué es un número y qué no.

pandas lo adivina, y adivina con las costumbres de Estados Unidos. En España solemos tener otras:

| | Lo que espera pandas | Lo que suele venir |
|---|---|---|
| Entre los datos | `,` | `;` |
| Los decimales | `8.5` | `8,5` |
| Una fecha | mes/día/año | día/mes/año |
| Lo que falta | Nada, o `NaN` | Nada, `NP`, `-`, `s/d`… |

Leer bien un archivo es **contarle a pandas las costumbres de quien lo hizo**.

## Construcción

### 1 · Primero, a mano

Coge una línea y pártela con lo que ya sabes:

```python
linea = 'Lucía;08001;03/02/2026;8,5'
print(linea.split(';'))
```

```text
['Lucía', '08001', '03/02/2026', '8,5']
```

Cuatro trozos, y **todos son texto**. De un archivo de texto solo sale texto. Alguien tiene que decidir que el último es un número.

### 2 · Cuando todo va bien

Si el archivo usa comas para separar y puntos en los decimales, basta con el nombre:

```python
alumnos = pd.read_csv('alumnos.csv')
```

El archivo tiene que estar en la misma carpeta que tu programa. Si no lo encuentra, verás `FileNotFoundError`.

### 3 · Cuando no

Este es el que te han pasado. Se llama `notas.csv`. `NP` es «no presentado».

:::{tip} Predice
Hay cuatro datos en cada línea. Si lo lees sin decir nada, ¿cuántas columnas saldrán?
:::

```{anywidget} ../widgets/lector.mjs
{"titulo": "Hasta que lo entienda", "etiqueta": "3 · Las opciones", "idea": "Enciende las opciones de una en una. En verde, las columnas que ya tienen su tipo.", "archivo": "notas.csv", "opciones": [{"codigo": "sep=';'"}, {"codigo": "decimal=','"}, {"codigo": "na_values=['NP']"}, {"codigo": "dtype={'cp': 'str'}"}, {"codigo": "parse_dates=['fecha'], dayfirst=True"}], "metas": {"nombre": "str", "cp": "str", "fecha": "datetime", "nota": "float"}, "pistas": {"0....": "**Una sola columna.** pandas espera comas entre los datos, y aquí hay puntos y comas. La única coma que ha visto es la de los decimales: ha partido el 8,5 en dos. Empieza por el separador.", "1000.": "Ya hay cuatro columnas. Pero `nota` es texto: para pandas, `8,5` no es un número, porque espera un punto. Y mira los códigos postales: **han perdido el cero**.", "1001.": "Los códigos ya son texto y conservan el cero. Pero `nota` también es texto, y no debería: para pandas, `8,5` no es un número, porque espera un punto.", "110..": "Le has explicado la coma y la nota sigue siendo texto. **Culpa de Iker**: `NP` no es un número, y basta un dato así para que toda la columna sea texto.", "101..": "`NP` ya es un hueco. Pero la coma sigue ahí, y `8,5` sigue siendo texto. Las dos cosas hacen falta.", "1110.": "**La nota ya es un número**: se puede hacer la media. Ahora el código postal. No es una cantidad, así que su tipo es texto.", "11110": "El `08001` ha recuperado el cero. Falta la fecha: ahora es texto, y así no se puede ordenar ni restar.", "11111": "**Las cuatro columnas tienen su tipo.** La fecha se ve al revés, con el año delante, pero es la misma: el 3 de febrero. Esta línea se escribe una vez y vale para todos los archivos del mismo sitio."}, "texto": "nombre;cp;fecha;nota\nLucía;08001;03/02/2026;8,5\nMarc;08911;14/02/2026;6,0\nAisha;08012;05/03/2026;9,2\nNora;08025;09/03/2026;\nIker;08912;21/03/2026;NP\nPau;01001;02/04/2026;4,8", "visto": {"pandas": "3.1.2", "cols": [["nombre;cp;fecha;nota", "float64", 1, ["5.0", "0.0", "2.0", "NaN", "NaN", "8.0"]], ["nombre", "str", 0, ["Lucía", "Marc", "Aisha", "Nora", "Iker", "Pau"]], ["cp", "int64", 1, ["8001", "8911", "8012", "8025", "8912", "1001"]], ["fecha", "str", 0, ["03/02/2026", "14/02/2026", "05/03/2026", "09/03/2026", "21/03/2026", "02/04/2026"]], ["nota", "str", 0, ["8,5", "6,0", "9,2", "NaN", "NP", "4,8"]], ["fecha", "datetime64[us]", 0, ["2026-02-03", "2026-02-14", "2026-03-05", "2026-03-09", "2026-03-21", "2026-04-02"]], ["cp", "str", 0, ["08001", "08911", "08012", "08025", "08912", "01001"]], ["nota", "str", 0, ["8,5", "6,0", "9,2", "NaN", "NaN", "4,8"]], ["nota", "float64", 1, ["8.5", "6.0", "9.2", "NaN", "NaN", "4.8"]]], "casos": {"00000": [[0], ["Lucía;08001;03/02/2026;8", "Marc;08911;14/02/2026;6", "Aisha;08012;05/03/2026;9", "Nora;08025;09/03/2026;", "Iker;08912;21/03/2026;NP", "Pau;01001;02/04/2026;4"]], "10000": [[1, 2, 3, 4], ["0", "1", "2", "3", "4", "5"]], "10001": [[1, 2, 5, 4], ["0", "1", "2", "3", "4", "5"]], "10010": [[1, 6, 3, 4], ["0", "1", "2", "3", "4", "5"]], "10011": [[1, 6, 5, 4], ["0", "1", "2", "3", "4", "5"]], "10100": [[1, 2, 3, 7], ["0", "1", "2", "3", "4", "5"]], "10101": [[1, 2, 5, 7], ["0", "1", "2", "3", "4", "5"]], "10110": [[1, 6, 3, 7], ["0", "1", "2", "3", "4", "5"]], "10111": [[1, 6, 5, 7], ["0", "1", "2", "3", "4", "5"]], "11000": [[1, 2, 3, 4], ["0", "1", "2", "3", "4", "5"]], "11001": [[1, 2, 5, 4], ["0", "1", "2", "3", "4", "5"]], "11010": [[1, 6, 3, 4], ["0", "1", "2", "3", "4", "5"]], "11011": [[1, 6, 5, 4], ["0", "1", "2", "3", "4", "5"]], "11100": [[1, 2, 3, 8], ["0", "1", "2", "3", "4", "5"]], "11101": [[1, 2, 5, 8], ["0", "1", "2", "3", "4", "5"]], "11110": [[1, 6, 3, 8], ["0", "1", "2", "3", "4", "5"]], "11111": [[1, 6, 5, 8], ["0", "1", "2", "3", "4", "5"]]}}}
```

Después de leer, mira siempre `dtypes`. Los problemas se ven ahí antes que en ningún otro sitio.

### 4 · Una columna, un tipo

Ahora ya se puede contestar a la pregunta. Una columna tiene **un solo tipo**. Con cinco números y un `NP`, no puede ser de números, así que toda pasa a ser texto.

Y con texto pasan cosas raras. Si solo dices el separador:

```python
t = pd.read_csv('notas.csv', sep=';')
print(t['nota'].max())
```

```text
NP
```

:::{tip} Predice
¿Por qué la nota «más alta» es `NP`?
:::

Porque compara letras, como en un diccionario, y la N va después de los números. No ha dado error. (En pandas 2, sí lo da.) La media sí falla siempre, y es una suerte.

### 5 · Parecen números y no lo son

El `08001` se leyó como 8001. Un código postal, un teléfono o un DNI **no son cantidades**: nadie los suma. Su tipo es texto, y hay que pedirlo con `dtype`.

La pregunta que sirve: ¿tiene sentido hacer la media? Si no, es texto.

### 6 · La fecha que cambia en silencio

Esta es la más peligrosa. Aquí no hay error ninguno:

```python
print(pd.to_datetime('03/02/2026'))
print(pd.to_datetime('03/02/2026', dayfirst=True))
```

```text
2026-03-02 00:00:00
2026-02-03 00:00:00
```

Sin `dayfirst=True`, el 3 de febrero se ha convertido en **el 2 de marzo**. Los días del 1 al 12 valen también como meses, así que nadie protesta. Al llegar al 14/02, pandas ya no puede y da un error. Si tu archivo no tiene ningún día mayor que 12, no te enterarás.

### 7 · Guardar

```python
t.to_csv('limpio.csv', index=False)
```

`index=False` deja fuera las etiquetas. Si no lo pones, al volver a leer aparece una columna que nadie ha pedido, `Unnamed: 0`. Si alguna vez la ves en un archivo, ya sabes de dónde viene.

Para que se abra bien en un Excel en español: `t.to_csv('notas.csv', index=False, sep=';', decimal=',')`.

### 8 · Ahora tú

```{anywidget} ../widgets/taller.mjs
{"titulo": "Pruébalo tú", "etiqueta": "8 · Taller", "idea": "El archivo `notas.csv` ya está guardado. Léelo de varias maneras.", "ejemplos": [{"nombre": "Sin decir nada", "codigo": "pd.read_csv('notas.csv')", "visto": {"pandas": "3.1.2", "valor": {"indice": [""], "columnas": ["nombre;cp;fecha;nota"], "num": [true], "filas": [["Lucía;08001;03/02/2026;8", "5.0"], ["Marc;08911;14/02/2026;6", "0.0"], ["Aisha;08012;05/03/2026;9", "2.0"], ["Nora;08025;09/03/2026;", "NaN"], ["Iker;08912;21/03/2026;NP", "NaN"], ["Pau;01001;02/04/2026;4", "8.0"]], "total": 6}}}, {"nombre": "Solo el separador, y los tipos", "codigo": "t = pd.read_csv('notas.csv', sep=';')\nt.dtypes", "visto": {"pandas": "3.1.2", "valor": {"indice": [""], "columnas": [""], "num": [false], "filas": [["nombre", "str"], ["cp", "int64"], ["fecha", "str"], ["nota", "str"]], "total": 4}}}, {"nombre": "La media que falla", "codigo": "t = pd.read_csv('notas.csv', sep=';')\nt['nota'].mean()", "visto": {"pandas": "3.1.2", "error": {"tipo": "TypeError", "texto": "Cannot perform reduction 'mean' with string dtype", "linea": 2}}}, {"nombre": "Bien leído", "codigo": "t = pd.read_csv('notas.csv', sep=';', decimal=',', na_values=['NP'],\n                dtype={'cp': 'str'}, parse_dates=['fecha'], dayfirst=True)\nt", "visto": {"pandas": "3.1.2", "valor": {"indice": [""], "columnas": ["nombre", "cp", "fecha", "nota"], "num": [false, false, false, true], "filas": [["0", "Lucía", "08001", "2026-02-03", "8.5"], ["1", "Marc", "08911", "2026-02-14", "6.0"], ["2", "Aisha", "08012", "2026-03-05", "9.2"], ["3", "Nora", "08025", "2026-03-09", "NaN"], ["4", "Iker", "08912", "2026-03-21", "NaN"], ["5", "Pau", "01001", "2026-04-02", "4.8"]], "total": 6}}}, {"nombre": "Cómo quedaría guardado", "codigo": "t = pd.read_csv('notas.csv', sep=';', decimal=',', na_values=['NP'])\nprint(t.to_csv(index=False))", "visto": {"pandas": "3.1.2", "dicho": "nombre,cp,fecha,nota\nLucía,8001,03/02/2026,8.5\nMarc,8911,14/02/2026,6.0\nAisha,8012,05/03/2026,9.2\nNora,8025,09/03/2026,\nIker,8912,21/03/2026,\nPau,1001,02/04/2026,4.8\n\n"}}], "programa": "08-leer", "datos": "import pandas as pd\n\ntexto = '''nombre;cp;fecha;nota\nLucía;08001;03/02/2026;8,5\nMarc;08911;14/02/2026;6,0\nAisha;08012;05/03/2026;9,2\nNora;08025;09/03/2026;\nIker;08912;21/03/2026;NP\nPau;01001;02/04/2026;4,8\n'''\nwith open('notas.csv', 'w', encoding='utf-8') as f:\n    f.write(texto)"}
```

En tu ordenador, este programa crea el archivo y lo lee:

```{literalinclude} ../programas/08-leer.py
:language: python
```

::::{div}
:class: afondo
### 9 · Las tildes rotas

Las letras también se guardan con una costumbre, la *codificación*. pandas espera la de hoy, UTF-8. Si el archivo es de un programa antiguo de Windows, sale esto:

```text
UnicodeDecodeError: 'utf-8' codec can't decode byte 0xed in position 3: invalid continuation byte
```

Ese `0xed` es la í de «Lucía». Se arregla con `encoding='cp1252'`. Lo contrario no avisa: si lees como `cp1252` un archivo que es UTF-8, verás `LucÃ­a`.

### 10 · El punto de los miles

En `1.234,5` hay un punto que separa miles. Se dice con `thousands='.'`:

```python
import io
t = pd.read_csv(io.StringIO('precio;uds\n1.234,5;2'), sep=';', decimal=',', thousands='.')
print(t['precio'][0])
```

```text
1234.5
```

`io.StringIO` hace pasar un texto por un archivo. Sirve para probar sin crear ninguno.

### 11 · Si es muy grande

`nrows=100` lee solo las cien primeras filas, para ver cómo es. `usecols=['nombre', 'nota']` lee solo esas columnas.
::::

## Conexiones

- Excel se lee con `pd.read_excel('notas.xlsx')`. Ahí los números ya son números, porque el archivo guarda el tipo. Hay que instalar también `openpyxl`. Vuelve en el [capítulo 23](23-excel.md).
- Lo que adivina pandas es una hipótesis. `dtypes` es la manera de comprobarla.

```{anywidget} ../widgets/hilo.mjs
{"hilos": [{"libro": "r", "ruta": "/capitulos/leer-datos", "texto": "`read.csv2` ya viene con las costumbres de aquí: punto y coma, y coma decimal."}, {"libro": "python", "ruta": "/capitulos/ficheros", "texto": "Abrir, leer y cerrar un archivo sin ninguna librería."}, {"libro": "sql", "ruta": "/capitulos/limpiar", "texto": "Los mismos disfraces, ya dentro de una base de datos."}]}
```

## La grieta

La tabla está bien leída. Ahora quieres algo pequeño: la nota de Pau. O los que viven en Barcelona. O las tres primeras filas.

En pandas hay dos maneras de pedir una fila, `loc` e `iloc`, y a veces dan filas distintas. ¿Por qué hay dos? Es el [capítulo 9](09-filas-y-columnas.md).

## Ejercicios

1. **¿Número o texto?** Di qué tipo pondrías: el teléfono, la altura, el número de la calle, el curso (1, 2, 3 o 4), los litros de lluvia.

2. **¿Qué opciones?** Escribe la línea para leer un archivo con estas dos filas: `ciudad;lluvia` y `Girona;12,4`.

3. **La columna que sobra.** Abres un archivo y la primera columna se llama `Unnamed: 0`. ¿Qué ha pasado? ¿Cómo la quitas?

4. **¿Dónde está el fallo?** Un archivo de ventas del 1 al 10 de mayo sale con ventas en enero, en febrero, en marzo… ¿Qué ha pasado?

5. **La media que no sale.** `t['precio'].mean()` da un `TypeError`. ¿Qué dos cosas mirarías primero?

::::{div}
:class: afondo
6. **Namibia.** Lees una lista de países con su código de dos letras y a uno le sale `NaN`. ¿Cuál es, y por qué?

7. **Los que no se dejan.** `pd.to_numeric(columna, errors='coerce')` pone un hueco donde no hay un número. ¿Cómo lo usarías para encontrar los `NP` de una columna sin leerla entera?
::::

## Solucionario

1. Texto, número, texto (hay «12 bis»), depende y número. El curso es texto si solo lo usas para agrupar. Si quieres saber quién va más adelante, el número te sirve para ordenar.

2. `pd.read_csv('lluvia.csv', sep=';', decimal=',')`.

3. Lo guardaron sin `index=False`. Se quita con `t.drop(columns='Unnamed: 0')`, o al leer, con `index_col=0`.

4. Ha leído el día como mes: el 05 de mayo está bien por casualidad, y el 01/05 es el 5 de enero. Falta `dayfirst=True`.

5. El tipo, con `t.dtypes`, y unas cuantas filas, con `t.head()`. Será la coma decimal, un símbolo como `€`, o una palabra para lo que falta.

::::{div}
:class: afondo
6. Namibia, que es `NA`. pandas tiene una lista de palabras que lee como hueco, y `NA` es una de ellas. Se evita con `keep_default_na=False`.

7. Conviertes la columna y te quedas con los textos que han acabado en hueco: `t.loc[pd.to_numeric(t['nota'], errors='coerce').isna(), 'nota'].unique()`. Ojo: si los decimales llevan coma, tampoco se dejan. Cámbiala antes, con `.str.replace(',', '.')`.
::::
