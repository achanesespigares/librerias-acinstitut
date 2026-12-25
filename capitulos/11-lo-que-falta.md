---
title: "Lo que falta"
subtitle: ¿Cuánto vale un hueco?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

:::{note} Comprobado el 26 de diciembre de 2026
Los resultados salen de pandas 3.1.2. El taller usa pandas 3.0.2, que es la que hay para el navegador. En este capítulo dan lo mismo.
:::

## Punto de partida

En la lista de clase, la casilla de Nora está en blanco. Puede ser que no viniera. O que viniera y se perdiera el examen. O que quien pasó las notas se la saltara.

Una casilla en blanco no es un cero. Es **una pregunta sin contestar**.

## La pregunta

Tienes que dar la media de la clase, y falta una nota. ¿La saltas? ¿Pones un cero? ¿Te inventas una?

## La idea

pandas no decide por ti. Cada camino es **una respuesta distinta a «¿por qué falta?»**:

| Por qué falta | Qué haces | Escribes |
|---|---|---|
| No lo sé, o no importa | Saltarla | Nada: es lo que hace solo |
| Esa fila no me sirve | Quitar la fila | `dropna(subset=['nota'])` |
| El blanco quería decir cero | Poner un cero | `fillna(0)` |
| Puedo suponer un valor razonable | Rellenar | `fillna(valor)` |

El código es fácil. Lo difícil es la primera columna, y esa no la sabe pandas.

## Construcción

### 1 · Encontrarlos

```{anywidget} ../widgets/tabla.mjs
{"titulo": "¿Dónde están?", "etiqueta": "1 · Encontrarlos", "idea": "Una casilla vacía se ve con ocho filas. Con ocho mil hay que preguntar.", "variantes": [{"nombre": "Cuántos por columna", "codigo": "alumnos.isna().sum()", "pide": [{"b": [{"e": "alumnos", "cel": "[(4, 'ciudad'), (6, 'nota')]"}], "t": "pandas escribe los huecos `NaN`. Aquí hay dos."}, {"b": [{"e": "alumnos.isna()", "cel": "[(4, 'ciudad'), (6, 'nota')]"}], "t": "`isna` pregunta a cada casilla si está vacía."}, {"b": [{"e": "alumnos.isna().sum()", "filas": "alumnos.isna().sum() > 0"}], "t": "`True` vale 1, así que sumar es contar. **Es la primera línea que se escribe con una tabla nueva.**"}], "escenas": [{"b": [{"k": "tabla", "n": "alumnos", "s": "8 × 5", "ix": "", "cols": ["nombre", "edad", "ciudad", "grupo", "nota"], "num": [false, true, false, false, true], "f": [["0", "Lucía", "17", "Barcelona", "2A", "8.5"], ["1", "Marc", "18", "Badalona", "2A", "6.0"], ["2", "Aisha", "17", "Barcelona", "2B", "9.2"], ["3", "Pau", "19", "Sabadell", "2B", "4.8"], ["4", "Elena", "18", "NaN", "2A", "7.1"], ["5", "Hugo", "17", "Terrassa", "2B", "5.5"], ["6", "Nora", "18", "Barcelona", "2A", "NaN"], ["7", "Iker", "20", "Badalona", "2B", "6.7"]], "cel": [[4, 2], [6, 4]]}], "t": "pandas escribe los huecos `NaN`. Aquí hay dos."}, {"b": [{"k": "tabla", "n": "alumnos.isna()", "s": "8 × 5", "ix": "", "cols": ["nombre", "edad", "ciudad", "grupo", "nota"], "num": [true, true, true, true, true], "f": [["0", "False", "False", "False", "False", "False"], ["1", "False", "False", "False", "False", "False"], ["2", "False", "False", "False", "False", "False"], ["3", "False", "False", "False", "False", "False"], ["4", "False", "False", "True", "False", "False"], ["5", "False", "False", "False", "False", "False"], ["6", "False", "False", "False", "False", "True"], ["7", "False", "False", "False", "False", "False"]], "cel": [[4, 2], [6, 4]]}], "t": "`isna` pregunta a cada casilla si está vacía."}, {"b": [{"k": "tabla", "n": "alumnos.isna().sum()", "s": "5 filas", "ix": "", "cols": [""], "num": [true], "f": [["nombre", "0"], ["edad", "0"], ["ciudad", "1"], ["grupo", "0"], ["nota", "1"]], "serie": 1, "filas": [2, 4]}], "t": "`True` vale 1, así que sumar es contar. **Es la primera línea que se escribe con una tabla nueva.**"}]}, {"nombre": "Qué filas", "codigo": "alumnos[alumnos['nota'].isna()]", "pide": [{"b": [{"e": "alumnos", "apaga": "~alumnos['nota'].isna()"}], "t": "La pregunta de siempre, con `isna` en vez de una comparación."}, {"b": [{"e": "alumnos[alumnos['nota'].isna()]", "n": "", "cel": "[(0, 'nota')]"}], "t": "Nora."}], "escenas": [{"b": [{"k": "tabla", "n": "alumnos", "s": "8 × 5", "ix": "", "cols": ["nombre", "edad", "ciudad", "grupo", "nota"], "num": [false, true, false, false, true], "f": [["0", "Lucía", "17", "Barcelona", "2A", "8.5"], ["1", "Marc", "18", "Badalona", "2A", "6.0"], ["2", "Aisha", "17", "Barcelona", "2B", "9.2"], ["3", "Pau", "19", "Sabadell", "2B", "4.8"], ["4", "Elena", "18", "NaN", "2A", "7.1"], ["5", "Hugo", "17", "Terrassa", "2B", "5.5"], ["6", "Nora", "18", "Barcelona", "2A", "NaN"], ["7", "Iker", "20", "Badalona", "2B", "6.7"]], "apaga": [0, 1, 2, 3, 4, 5, 7]}], "t": "La pregunta de siempre, con `isna` en vez de una comparación."}, {"b": [{"k": "tabla", "n": "", "s": "1 × 5", "ix": "", "cols": ["nombre", "edad", "ciudad", "grupo", "nota"], "num": [false, true, false, false, true], "f": [["6", "Nora", "18", "Barcelona", "2A", "NaN"]], "cel": [[0, 4]]}], "t": "Nora."}]}, {"nombre": "Lo que no funciona", "codigo": "alumnos[alumnos['nota'] == np.nan]", "pide": [{"b": [{"e": "alumnos", "cel": "[(6, 'nota')]"}], "t": "Parece lógico: las que sean iguales a `NaN`."}, {"antes": "import numpy as np", "b": [{"e": "len(alumnos[alumnos['nota'] == np.nan])", "n": "filas que salen"}], "t": "Ninguna. **Un hueco no es igual a nada, ni siquiera a otro hueco**: dos datos que no conoces no tienen por qué ser el mismo."}], "escenas": [{"b": [{"k": "tabla", "n": "alumnos", "s": "8 × 5", "ix": "", "cols": ["nombre", "edad", "ciudad", "grupo", "nota"], "num": [false, true, false, false, true], "f": [["0", "Lucía", "17", "Barcelona", "2A", "8.5"], ["1", "Marc", "18", "Badalona", "2A", "6.0"], ["2", "Aisha", "17", "Barcelona", "2B", "9.2"], ["3", "Pau", "19", "Sabadell", "2B", "4.8"], ["4", "Elena", "18", "NaN", "2A", "7.1"], ["5", "Hugo", "17", "Terrassa", "2B", "5.5"], ["6", "Nora", "18", "Barcelona", "2A", "NaN"], ["7", "Iker", "20", "Badalona", "2B", "6.7"]], "cel": [[6, 4]]}], "t": "Parece lógico: las que sean iguales a `NaN`."}, {"b": [{"k": "valor", "n": "filas que salen", "v": "0"}], "t": "Ninguna. **Un hueco no es igual a nada, ni siquiera a otro hueco**: dos datos que no conoces no tienen por qué ser el mismo."}]}]}
```

### 2 · Lo que hace pandas si no dices nada

Se los salta, y sigue:

```python
print(alumnos['nota'].count(), len(alumnos))
print(round(alumnos['nota'].mean(), 2))
```

```text
7 8
6.83
```

La media es de **siete** notas. `count` cuenta los datos que hay, y `len`, las filas. Si das una media, di también de cuántos: es la manera honrada de contar que falta alguien.

NumPy hace lo contrario: con un hueco, la media es `nan`.

### 3 · ¿Cuánto vale?

:::{tip} Predice
Si a Nora le pones un cero, ¿sigue ganando el 2A? ¿Desde qué nota gana?
:::

```{anywidget} ../widgets/hueco.mjs
{"titulo": "Pon tú la nota que falta", "etiqueta": "3 · Cuánto vale", "idea": "A la izquierda, el grupo; a la derecha, su media. Prueba los botones y después mueve el deslizador."}
```

Si saltas el hueco gana el 2A. Si pones un cero, gana el 2B. **Con los mismos datos.** La frontera está en 4.6.

Así se mira un hueco importante: pones el valor más bajo y el más alto que podría tener. Si la conclusión no cambia, el hueco no importa. Si cambia, como aquí, hay que decirlo.

### 4 · Quitar

:::{tip} Predice
`alumnos.dropna()`. Falta una nota. ¿Cuántas filas se irán?
:::

```{anywidget} ../widgets/tabla.mjs
{"titulo": "Quitar filas", "etiqueta": "4 · Quitar", "idea": "Cuenta quién se va en cada caso.", "variantes": [{"codigo": "alumnos.dropna()", "pide": [{"b": [{"e": "alumnos", "apaga": "alumnos.isna().any(axis=1)"}], "t": "Sin decir nada más, se va cualquier fila que tenga **algún** hueco."}, {"b": [{"e": "alumnos.dropna()"}], "t": "Seis filas. Se ha ido Nora, y también Elena, que tenía su nota: solo le faltaba la ciudad."}], "escenas": [{"b": [{"k": "tabla", "n": "alumnos", "s": "8 × 5", "ix": "", "cols": ["nombre", "edad", "ciudad", "grupo", "nota"], "num": [false, true, false, false, true], "f": [["0", "Lucía", "17", "Barcelona", "2A", "8.5"], ["1", "Marc", "18", "Badalona", "2A", "6.0"], ["2", "Aisha", "17", "Barcelona", "2B", "9.2"], ["3", "Pau", "19", "Sabadell", "2B", "4.8"], ["4", "Elena", "18", "NaN", "2A", "7.1"], ["5", "Hugo", "17", "Terrassa", "2B", "5.5"], ["6", "Nora", "18", "Barcelona", "2A", "NaN"], ["7", "Iker", "20", "Badalona", "2B", "6.7"]], "apaga": [4, 6]}], "t": "Sin decir nada más, se va cualquier fila que tenga **algún** hueco."}, {"b": [{"k": "tabla", "n": "alumnos.dropna()", "s": "6 × 5", "ix": "", "cols": ["nombre", "edad", "ciudad", "grupo", "nota"], "num": [false, true, false, false, true], "f": [["0", "Lucía", "17", "Barcelona", "2A", "8.5"], ["1", "Marc", "18", "Badalona", "2A", "6.0"], ["2", "Aisha", "17", "Barcelona", "2B", "9.2"], ["3", "Pau", "19", "Sabadell", "2B", "4.8"], ["5", "Hugo", "17", "Terrassa", "2B", "5.5"], ["7", "Iker", "20", "Badalona", "2B", "6.7"]]}], "t": "Seis filas. Se ha ido Nora, y también Elena, que tenía su nota: solo le faltaba la ciudad."}]}, {"codigo": "alumnos.dropna(subset=['nota'])", "pide": [{"b": [{"e": "alumnos", "apaga": "alumnos['nota'].isna()", "cols": ["nota"]}], "t": "`subset` dice en qué columnas mirar."}, {"b": [{"e": "alumnos.dropna(subset=['nota'])", "n": ""}], "t": "Siete. Solo se va quien no tiene nota."}], "escenas": [{"b": [{"k": "tabla", "n": "alumnos", "s": "8 × 5", "ix": "", "cols": ["nombre", "edad", "ciudad", "grupo", "nota"], "num": [false, true, false, false, true], "f": [["0", "Lucía", "17", "Barcelona", "2A", "8.5"], ["1", "Marc", "18", "Badalona", "2A", "6.0"], ["2", "Aisha", "17", "Barcelona", "2B", "9.2"], ["3", "Pau", "19", "Sabadell", "2B", "4.8"], ["4", "Elena", "18", "NaN", "2A", "7.1"], ["5", "Hugo", "17", "Terrassa", "2B", "5.5"], ["6", "Nora", "18", "Barcelona", "2A", "NaN"], ["7", "Iker", "20", "Badalona", "2B", "6.7"]], "apaga": [6], "rc": [4]}], "t": "`subset` dice en qué columnas mirar."}, {"b": [{"k": "tabla", "n": "", "s": "7 × 5", "ix": "", "cols": ["nombre", "edad", "ciudad", "grupo", "nota"], "num": [false, true, false, false, true], "f": [["0", "Lucía", "17", "Barcelona", "2A", "8.5"], ["1", "Marc", "18", "Badalona", "2A", "6.0"], ["2", "Aisha", "17", "Barcelona", "2B", "9.2"], ["3", "Pau", "19", "Sabadell", "2B", "4.8"], ["4", "Elena", "18", "NaN", "2A", "7.1"], ["5", "Hugo", "17", "Terrassa", "2B", "5.5"], ["7", "Iker", "20", "Badalona", "2B", "6.7"]]}], "t": "Siete. Solo se va quien no tiene nota."}]}]}
```

Con veinte columnas y algún hueco suelto en cada una, un `dropna()` sin `subset` puede dejarte sin la mitad de la tabla. Compara `len` antes y después.

### 5 · Rellenar

`fillna` devuelve una columna nueva. Como todo en pandas, hay que guardarla:

```python
alumnos['ciudad'] = alumnos['ciudad'].fillna('sin dato')
print(alumnos['ciudad'].tolist()[3:6])
```

```text
['Sabadell', 'sin dato', 'Terrassa']
```

Con un texto no hay problema: se ve que falta. Con un número, **el relleno se disfraza de dato**. Dentro de un mes nadie sabrá qué nota era de verdad.

Si rellenas, deja una señal antes:

```python
alumnos['faltaba'] = alumnos['nota'].isna()
alumnos['nota'] = alumnos['nota'].fillna(alumnos['nota'].mean())
print(alumnos.loc[alumnos['faltaba'], ['nombre', 'nota']].round(2))
```

```text
  nombre  nota
6   Nora  6.83
```

### 6 · Comparar con un hueco

:::{tip} Predice
Cuentas los que tienen 5 o más y los que tienen menos de 5. ¿Suman ocho?
:::

```{anywidget} ../widgets/tabla.mjs
{"titulo": "No es mayor ni menor", "etiqueta": "6 · Comparar", "idea": "Nora no contesta que sí a ninguna de las dos.", "variantes": [{"nombre": "Aprobados y suspensos", "codigo": "alumnos['nota'] >= 5\nalumnos['nota'] < 5", "pide": [{"b": [{"e": "alumnos['nota']", "cel": "[(6, 'nota')]"}], "t": "Ocho filas. En la 6, la de Nora, no hay nota."}, {"b": [{"e": "alumnos['nota']", "cel": "[(6, 'nota')]"}, {"e": "alumnos['nota'] >= 5", "n": "nota >= 5", "filas": "alumnos['nota'] >= 5", "c": "ok"}, {"e": "alumnos['nota'] < 5", "n": "nota < 5", "filas": "alumnos['nota'] < 5", "c": "ok"}], "t": "Mira la fila 6. Nora no aprueba **ni suspende**. Hay 6 y 1, y eran 8."}], "escenas": [{"b": [{"k": "tabla", "n": "alumnos['nota']", "s": "8 filas", "ix": "", "cols": ["nota"], "num": [true], "f": [["0", "8.5"], ["1", "6.0"], ["2", "9.2"], ["3", "4.8"], ["4", "7.1"], ["5", "5.5"], ["6", "NaN"], ["7", "6.7"]], "serie": 1, "cel": [[6, 0]]}], "t": "Ocho filas. En la 6, la de Nora, no hay nota."}, {"b": [{"k": "tabla", "n": "alumnos['nota']", "s": "8 filas", "ix": "", "cols": ["nota"], "num": [true], "f": [["0", "8.5"], ["1", "6.0"], ["2", "9.2"], ["3", "4.8"], ["4", "7.1"], ["5", "5.5"], ["6", "NaN"], ["7", "6.7"]], "serie": 1, "cel": [[6, 0]]}, {"k": "tabla", "n": "nota >= 5", "s": "8 filas", "ix": "", "cols": ["nota"], "num": [true], "f": [["0", "True"], ["1", "True"], ["2", "True"], ["3", "False"], ["4", "True"], ["5", "True"], ["6", "False"], ["7", "True"]], "serie": 1, "filas": [0, 1, 2, 4, 5, 7], "c": "ok"}, {"k": "tabla", "n": "nota < 5", "s": "8 filas", "ix": "", "cols": ["nota"], "num": [true], "f": [["0", "False"], ["1", "False"], ["2", "False"], ["3", "True"], ["4", "False"], ["5", "False"], ["6", "False"], ["7", "False"]], "serie": 1, "filas": [3], "c": "ok"}], "t": "Mira la fila 6. Nora no aprueba **ni suspende**. Hay 6 y 1, y eran 8."}]}, {"nombre": "Los que no son de Barcelona", "codigo": "alumnos[alumnos['ciudad'] != 'Barcelona']", "pide": [{"b": [{"e": "alumnos", "cols": ["ciudad"]}], "t": "Con «distinto de» es al revés. ¿Está Elena, que no tiene ciudad?"}, {"b": [{"e": "alumnos[alumnos['ciudad'] != 'Barcelona']", "n": "", "cel": "[(2, 'ciudad')]"}], "t": "Está. Un hueco no es igual a «Barcelona», así que es distinto. Pero **no sabemos si es de Barcelona**."}], "escenas": [{"b": [{"k": "tabla", "n": "alumnos", "s": "8 × 5", "ix": "", "cols": ["nombre", "edad", "ciudad", "grupo", "nota"], "num": [false, true, false, false, true], "f": [["0", "Lucía", "17", "Barcelona", "2A", "8.5"], ["1", "Marc", "18", "Badalona", "2A", "6.0"], ["2", "Aisha", "17", "Barcelona", "2B", "9.2"], ["3", "Pau", "19", "Sabadell", "2B", "4.8"], ["4", "Elena", "18", "NaN", "2A", "7.1"], ["5", "Hugo", "17", "Terrassa", "2B", "5.5"], ["6", "Nora", "18", "Barcelona", "2A", "NaN"], ["7", "Iker", "20", "Badalona", "2B", "6.7"]], "rc": [2]}], "t": "Con «distinto de» es al revés. ¿Está Elena, que no tiene ciudad?"}, {"b": [{"k": "tabla", "n": "", "s": "5 × 5", "ix": "", "cols": ["nombre", "edad", "ciudad", "grupo", "nota"], "num": [false, true, false, false, true], "f": [["1", "Marc", "18", "Badalona", "2A", "6.0"], ["3", "Pau", "19", "Sabadell", "2B", "4.8"], ["4", "Elena", "18", "NaN", "2A", "7.1"], ["5", "Hugo", "17", "Terrassa", "2B", "5.5"], ["7", "Iker", "20", "Badalona", "2B", "6.7"]], "cel": [[2, 2]]}], "t": "Está. Un hueco no es igual a «Barcelona», así que es distinto. Pero **no sabemos si es de Barcelona**."}]}]}
```

Antes de filtrar por una columna, mira si tiene huecos. Los «sí» y los «no» no suman el total.

### 7 · Ahora tú

```{anywidget} ../widgets/taller.mjs
{"titulo": "Pruébalo tú", "etiqueta": "7 · Taller", "idea": "Los huecos de esta tabla son dos: la ciudad de Elena y la nota de Nora.", "ejemplos": [{"nombre": "¿Cuántos huecos hay?", "codigo": "alumnos.isna().sum()", "visto": {"pandas": "3.1.2", "valor": {"indice": [""], "columnas": [""], "num": [true], "filas": [["nombre", "0"], ["edad", "0"], ["ciudad", "1"], ["grupo", "0"], ["nota", "1"]], "total": 5}}}, {"nombre": "Rellenar con un texto", "codigo": "alumnos['ciudad'] = alumnos['ciudad'].fillna('sin dato')\nalumnos", "visto": {"pandas": "3.1.2", "valor": {"indice": [""], "columnas": ["nombre", "edad", "ciudad", "grupo", "nota"], "num": [false, true, false, false, true], "filas": [["0", "Lucía", "17", "Barcelona", "2A", "8.5"], ["1", "Marc", "18", "Badalona", "2A", "6.0"], ["2", "Aisha", "17", "Barcelona", "2B", "9.2"], ["3", "Pau", "19", "Sabadell", "2B", "4.8"], ["4", "Elena", "18", "sin dato", "2A", "7.1"], ["5", "Hugo", "17", "Terrassa", "2B", "5.5"], ["6", "Nora", "18", "Barcelona", "2A", "NaN"], ["7", "Iker", "20", "Badalona", "2B", "6.7"]], "total": 8}}}, {"nombre": "Cada uno, con la media de su grupo", "codigo": "de_su_grupo = alumnos.groupby('grupo')['nota'].transform('mean')\nalumnos['nota'].fillna(de_su_grupo)", "visto": {"pandas": "3.1.2", "valor": {"indice": [""], "columnas": ["nota"], "num": [true], "filas": [["0", "8.5"], ["1", "6.0"], ["2", "9.2"], ["3", "4.8"], ["4", "7.1"], ["5", "5.5"], ["6", "7.2"], ["7", "6.7"]], "total": 8}}}, {"nombre": "Contar también lo que falta", "codigo": "alumnos['ciudad'].value_counts(dropna=False)", "visto": {"pandas": "3.1.2", "valor": {"indice": ["ciudad"], "columnas": ["count"], "num": [true], "filas": [["Barcelona", "3"], ["Badalona", "2"], ["Sabadell", "1"], ["NaN", "1"], ["Terrassa", "1"]], "total": 5}}}, {"nombre": "El de siempre: no se ha guardado", "codigo": "alumnos['nota'].fillna(0)\nalumnos['nota']", "visto": {"pandas": "3.1.2", "valor": {"indice": [""], "columnas": ["nota"], "num": [true], "filas": [["0", "8.5"], ["1", "6.0"], ["2", "9.2"], ["3", "4.8"], ["4", "7.1"], ["5", "5.5"], ["6", "NaN"], ["7", "6.7"]], "total": 8}}}], "datos": "import pandas as pd\n\nalumnos = pd.DataFrame({\n    'nombre': ['Lucía', 'Marc', 'Aisha', 'Pau', 'Elena', 'Hugo', 'Nora', 'Iker'],\n    'edad': [17, 18, 17, 19, 18, 17, 18, 20],\n    'ciudad': ['Barcelona', 'Badalona', 'Barcelona', 'Sabadell', None, 'Terrassa', 'Barcelona', 'Badalona'],\n    'grupo': ['2A', '2A', '2B', '2B', '2A', '2B', '2A', '2B'],\n    'nota': [8.5, 6.0, 9.2, 4.8, 7.1, 5.5, None, 6.7],\n})"}
```

El último es la trampa del [capítulo 10](10-cambiar.md).

::::{div}
:class: afondo
### 8 · Rellenar con la media aplana

Parece inofensivo, porque la media no cambia. Pero mete un dato justo en el centro, y todo parece **menos repartido** de lo que es:

```python
n = alumnos['nota']
print(round(n.std(), 2), round(n.fillna(n.mean()).std(), 2))
```

```text
1.59 1.47
```

Con un hueco se nota poco. Con la mitad de los datos rellenados, la desviación engaña mucho.

### 9 · Medidas seguidas

Si los datos van en orden, como una temperatura cada hora, los vecinos dicen algo:

```python
temp = pd.Series([20.1, None, None, 21.0])
print(temp.ffill().tolist())
print(temp.interpolate().round(1).tolist())
```

```text
[20.1, 20.1, 20.1, 21.0]
[20.1, 20.4, 20.7, 21.0]
```

`ffill` repite el último valor. `interpolate` traza una recta entre los dos que hay. Con ocho alumnos no tiene sentido: el que está al lado no se parece más.

### 10 · Enteros que se vuelven decimales

Una columna de enteros con un hueco pasa a tener decimales: `NaN` es un número decimal. Por eso a veces ves una edad de `17.0`. Si quieres enteros con huecos, existe el tipo `Int64`, con la I mayúscula:

```python
print(pd.Series([17, 18, None]).tolist())
print(pd.Series([17, 18, None], dtype='Int64').tolist())
```

```text
[17.0, 18.0, nan]
[17, 18, <NA>]
```
::::

## Conexiones

- **No falta quien quiere.** Si los que han ido mal no entregan, la media de los que sí entregan sale alta. Saltarse el hueco parece neutral, y no lo es. En estadística se distingue lo que falta por azar de lo que falta por un motivo.
- Un hueco no es igual a otro hueco, y en SQL pasa lo mismo con `NULL`.

```{anywidget} ../widgets/hilo.mjs
{"hilos": [{"libro": "sql", "ruta": "/capitulos/limpiar", "texto": "`NULL`, los espacios y los demás disfraces de lo que falta."}, {"libro": "r", "ruta": "/capitulos/leer-datos", "texto": "`NA`: allí la media da `NA` hasta que dices que lo salte."}, {"libro": "typescript", "ruta": "/capitulos/faltar", "texto": "Cómo un lenguaje te obliga a pensar en lo que puede faltar."}]}
```

## La grieta

Al mover la nota de Nora no solo cambiaba una media. Cambiaba **quién gana**, el 2A o el 2B.

Para eso había que hacer la cuenta en cada grupo por separado. ¿Cómo se parte una tabla en montones? Es el [capítulo 12](12-agrupar.md).

## Ejercicios

1. **¿Cuántos?** Escribe una línea que diga cuántas casillas vacías hay en toda la tabla.

2. **¿Qué harías?** Di si saltarías, pondrías cero o rellenarías: el número de hijos en blanco en un formulario, la lluvia de un día en que se rompió el aparato, los goles de un jugador que no salió al campo.

3. **Sin ejecutar.** Tienes `x = pd.Series([4, None, 8])`. ¿Cuánto dan `x.sum()`, `x.mean()`, `x.count()` y `x.fillna(0).mean()`?

4. **¿Dónde está el fallo?** Alguien calcula los suspensos así: `len(alumnos) - (alumnos['nota'] >= 5).sum()`. Le sale 2. ¿Es verdad?

5. **De cuántos.** Escribe una frase con la media de la clase que no engañe a nadie.

::::{div}
:class: afondo
6. **Entre qué y qué.** Sin saber la nota de Nora, ¿entre qué dos números está la media de los ocho?

7. **Aprobados, bien.** Haz una columna `aprobado` que diga sí, no, o hueco si no hay nota.
::::

## Solucionario

1. `alumnos.isna().sum().sum()`. La primera suma va por columnas y la segunda las junta. Da 2.

2. No hay una única respuesta. En el formulario, saltar: puede ser cero o puede que no quisiera decirlo. La lluvia, rellenar solo si tienes otra estación cerca; si no, saltar, y nunca cero. Los goles: cero es verdad, pero para «goles por partido» hay que quitar ese partido.

3. 12, 6, 2 y 4.

4. No. Suspende uno, Pau. El otro es Nora, que no tiene nota. Los suspensos son `(alumnos['nota'] < 5).sum()`.

5. Por ejemplo: «La nota media es 6.83, con 7 de los 8 alumnos. Falta la de Nora».

::::{div}
:class: afondo
6. Con un 0 da 47.8 / 8 = 5.975, y con un 10, 57.8 / 8 = 7.225. Está entre esos dos, seguro.

7. `alumnos['aprobado'] = (alumnos['nota'] >= 5).where(alumnos['nota'].notna())`. `where` deja lo que cumple y pone un hueco en lo demás.
::::
