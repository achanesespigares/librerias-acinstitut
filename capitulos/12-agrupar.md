---
title: "Agrupar"
subtitle: ¿Qué grupo va mejor?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

:::{note} Comprobado el 25 de diciembre de 2026
Los resultados salen de pandas 3.1.2. El taller usa pandas 3.0.2, que es la que hay para el navegador. En este capítulo dan lo mismo.
:::

## Punto de partida

Vuelcas la hucha en la mesa y quieres saber cuánto hay. Nadie va sumando moneda a moneda.

Haces **montones**: los euros, los de cincuenta, los de veinte. Cuentas cada montón. Y apuntas un total por montón.

## La pregunta

Una academia tiene ocho alumnos en dos grupos. A Nora le falta la nota, y a Elena, la ciudad.

¿Qué grupo va mejor, el 2A o el 2B?

## La idea

Es lo mismo que con las monedas, en los mismos tres pasos:

| Paso | Con las monedas | En pandas |
|---|---|---|
| Partir | Un montón por cada tipo | `groupby('grupo')` |
| Calcular | Cuentas cada montón | `['nota'].mean()` |
| Juntar | Apuntas un total por montón | Lo hace solo |

La pregunta te dice por qué columna partir. Es lo que va detrás de «**por cada**» o de «**de cada**»: la media *de cada grupo*, los alumnos *por cada ciudad*.

## Construcción

### 1 · Primero, a mano

Con lo que ya sabes de Python bastan un bucle y dos diccionarios. En uno va la suma de cada grupo. En el otro, cuántas notas llevas.

```python
notas = [('2A', 8.5), ('2A', 6.0), ('2B', 9.2), ('2B', 4.8),
         ('2A', 7.1), ('2B', 5.5), ('2A', None), ('2B', 6.7)]
suma, cuantas = {}, {}
for grupo, nota in notas:
    if nota is not None:
        suma[grupo] = suma.get(grupo, 0) + nota
        cuantas[grupo] = cuantas.get(grupo, 0) + 1
for grupo in suma:
    print(grupo, round(suma[grupo] / cuantas[grupo], 2))
```

```text
2A 7.2
2B 6.55
```

Funciona. Pero hay que acordarse de la nota que falta, y si mañana quieres la nota más alta, toca escribir otro bucle.

### 2 · En una línea

La tabla se llama `alumnos`. Todo lo de antes cabe aquí:

:::{tip} Predice
En el 2A hay cuatro alumnos, y a Nora le falta la nota. Para hacer la media, ¿pandas divide entre tres o entre cuatro?
:::

```{anywidget} ../widgets/grupos.mjs
{"titulo": "¿Quién va mejor?", "etiqueta": "2 · La media", "idea": "Da los pasos uno a uno y sigue a Nora, que no tiene nota.", "variantes": [{"nombre": "", "codigo": "alumnos.groupby('grupo')['nota'].mean()", "op": {"tipo": "cuenta", "por": ["grupo"], "columna": "nota", "cuentas": ["mean"]}, "pasos": ["Ocho filas, todas mezcladas. La columna `grupo` va a decidir el montón.", "Un montón por cada valor distinto. pandas mira la columna y no hay que decirle cuáles son.", "La misma cuenta en cada montón. En el 2A hay cuatro filas y **se divide entre tres**: `NaN` quiere decir «aquí no hay dato», y pandas se lo salta.", "Una fila por montón. De ocho filas han salido dos."], "visto": {"pandas": "3.1.2", "tabla": {"columnas": ["nombre", "edad", "ciudad", "grupo", "nota"], "num": [false, true, false, false, true], "filas": [["Lucía", "17", "Barcelona", "2A", "8.5"], ["Marc", "18", "Badalona", "2A", "6.0"], ["Aisha", "17", "Barcelona", "2B", "9.2"], ["Pau", "19", "Sabadell", "2B", "4.8"], ["Elena", "18", "NaN", "2A", "7.1"], ["Hugo", "17", "Terrassa", "2B", "5.5"], ["Nora", "18", "Barcelona", "2A", "NaN"], ["Iker", "20", "Badalona", "2B", "6.7"]]}, "grupos": [{"clave": ["2A"], "filas": [0, 1, 4, 6], "cuentas": [["(8.5 + 6.0 + 7.1) / 3", "7.20"]]}, {"clave": ["2B"], "filas": [2, 3, 5, 7], "cuentas": [["(9.2 + 4.8 + 5.5 + 6.7) / 4", "6.55"]]}], "fuera": [], "salida": {"indice": ["grupo"], "columnas": ["nota"], "num": [true], "filas": [["2A", "7.20"], ["2B", "6.55"]], "total": 2}}}]}
```

Va mejor el 2A, con **7.20**. Y sale igual que a mano.

Pero mira de dónde sale: de tres notas, no de cuatro. Si a Nora le pusieras un cero, el 2A bajaría a 5.40 y ganaría el 2B. No es un detalle: **es otra pregunta**, y la decides tú.

### 3 · Varias cuentas a la vez

Una media sola engaña. Conviene decir también con cuántas notas se ha hecho.

Para eso está `agg`. En cada línea va el nombre que quieres, la columna y la cuenta.

:::{tip} Predice
`count` y `size` cuentan. ¿Darán lo mismo en el 2A?
:::

```{anywidget} ../widgets/grupos.mjs
{"titulo": "Un pequeño informe", "etiqueta": "3 · Varias cuentas", "idea": "Tres preguntas a la vez. Fíjate en los dos números que parecen iguales.", "variantes": [{"nombre": "", "codigo": "alumnos.groupby('grupo').agg(\n    media=('nota', 'mean'),\n    con_nota=('nota', 'count'),\n    alumnos=('nota', 'size'))", "op": {"tipo": "cuenta", "por": ["grupo"], "columna": "nota", "cuentas": ["mean", "count", "size"]}, "pasos": ["La misma tabla de antes.", "Los mismos montones. Se hacen una sola vez, aunque haya tres preguntas.", "Tres cuentas en cada montón. `count` cuenta las notas que hay. `size` cuenta las filas, tengan nota o no.", "Una columna por pregunta, con el nombre que tú has puesto. En el 2A, 3 y 4 no coinciden: así se ve que falta algo."], "visto": {"pandas": "3.1.2", "tabla": {"columnas": ["nombre", "edad", "ciudad", "grupo", "nota"], "num": [false, true, false, false, true], "filas": [["Lucía", "17", "Barcelona", "2A", "8.5"], ["Marc", "18", "Badalona", "2A", "6.0"], ["Aisha", "17", "Barcelona", "2B", "9.2"], ["Pau", "19", "Sabadell", "2B", "4.8"], ["Elena", "18", "NaN", "2A", "7.1"], ["Hugo", "17", "Terrassa", "2B", "5.5"], ["Nora", "18", "Barcelona", "2A", "NaN"], ["Iker", "20", "Badalona", "2B", "6.7"]]}, "grupos": [{"clave": ["2A"], "filas": [0, 1, 4, 6], "cuentas": [["(8.5 + 6.0 + 7.1) / 3", "7.20"], ["notas que hay", "3"], ["filas", "4"]]}, {"clave": ["2B"], "filas": [2, 3, 5, 7], "cuentas": [["(9.2 + 4.8 + 5.5 + 6.7) / 4", "6.55"], ["notas que hay", "4"], ["filas", "4"]]}], "fuera": [], "salida": {"indice": ["grupo"], "columnas": ["media", "con_nota", "alumnos"], "num": [true, true, true], "filas": [["2A", "7.20", "3", "4"], ["2B", "6.55", "4", "4"]], "total": 2}}}]}
```

Si los dos números no coinciden, falta algún dato. Es una comprobación barata, y evita sustos.

### 4 · El alumno que desaparece

Otra pregunta: ¿cuántos alumnos vienen de cada ciudad?

:::{tip} Predice
Son ocho alumnos. ¿Cuánto sumarán todas las ciudades?
:::

```{anywidget} ../widgets/grupos.mjs
{"titulo": "De qué ciudad vienen", "etiqueta": "4 · El que desaparece", "idea": "Cuenta los alumnos al empezar y al acabar. Después cambia de código.", "variantes": [{"nombre": "Como viene", "codigo": "alumnos.groupby('ciudad').size()", "op": {"tipo": "cuenta", "por": ["ciudad"], "cuentas": ["size"]}, "pasos": ["Ocho alumnos. Elena no tiene ciudad.", "Cuatro ciudades, cuatro montones. **Elena no cae en ninguno** y se queda fuera.", "Se cuentan las filas de cada montón. A Elena no la cuenta nadie.", "2 + 3 + 1 + 1 = 7. Eran ocho, y no ha salido ningún aviso."], "visto": {"pandas": "3.1.2", "tabla": {"columnas": ["nombre", "edad", "ciudad", "grupo", "nota"], "num": [false, true, false, false, true], "filas": [["Lucía", "17", "Barcelona", "2A", "8.5"], ["Marc", "18", "Badalona", "2A", "6.0"], ["Aisha", "17", "Barcelona", "2B", "9.2"], ["Pau", "19", "Sabadell", "2B", "4.8"], ["Elena", "18", "NaN", "2A", "7.1"], ["Hugo", "17", "Terrassa", "2B", "5.5"], ["Nora", "18", "Barcelona", "2A", "NaN"], ["Iker", "20", "Badalona", "2B", "6.7"]]}, "grupos": [{"clave": ["Badalona"], "filas": [1, 7], "cuentas": [["filas", "2"]]}, {"clave": ["Barcelona"], "filas": [0, 2, 6], "cuentas": [["filas", "3"]]}, {"clave": ["Sabadell"], "filas": [3], "cuentas": [["filas", "1"]]}, {"clave": ["Terrassa"], "filas": [5], "cuentas": [["filas", "1"]]}], "fuera": [4], "salida": {"indice": ["ciudad"], "columnas": [""], "num": [true], "filas": [["Badalona", "2"], ["Barcelona", "3"], ["Sabadell", "1"], ["Terrassa", "1"]], "total": 4}}}, {"nombre": "Con `dropna=False`", "codigo": "alumnos.groupby('ciudad', dropna=False).size()", "op": {"tipo": "cuenta", "por": ["ciudad"], "cuentas": ["size"], "dropna": false}, "pasos": ["La misma tabla. `dropna=False` quiere decir «no tires los que faltan».", "Ahora hay un quinto montón, el de los que no tienen ciudad.", "Se cuenta como los demás.", "2 + 3 + 1 + 1 + 1 = 8. Ya están todos."], "visto": {"pandas": "3.1.2", "tabla": {"columnas": ["nombre", "edad", "ciudad", "grupo", "nota"], "num": [false, true, false, false, true], "filas": [["Lucía", "17", "Barcelona", "2A", "8.5"], ["Marc", "18", "Badalona", "2A", "6.0"], ["Aisha", "17", "Barcelona", "2B", "9.2"], ["Pau", "19", "Sabadell", "2B", "4.8"], ["Elena", "18", "NaN", "2A", "7.1"], ["Hugo", "17", "Terrassa", "2B", "5.5"], ["Nora", "18", "Barcelona", "2A", "NaN"], ["Iker", "20", "Badalona", "2B", "6.7"]]}, "grupos": [{"clave": ["Badalona"], "filas": [1, 7], "cuentas": [["filas", "2"]]}, {"clave": ["Barcelona"], "filas": [0, 2, 6], "cuentas": [["filas", "3"]]}, {"clave": ["Sabadell"], "filas": [3], "cuentas": [["filas", "1"]]}, {"clave": ["Terrassa"], "filas": [5], "cuentas": [["filas", "1"]]}, {"clave": ["NaN"], "filas": [4], "cuentas": [["filas", "1"]]}], "fuera": [], "salida": {"indice": ["ciudad"], "columnas": [""], "num": [true], "filas": [["Badalona", "2"], ["Barcelona", "3"], ["Sabadell", "1"], ["Terrassa", "1"], ["NaN", "1"]], "total": 5}}}]}
```

Si a una fila le falta justo la columna por la que partes, `groupby` **la deja fuera y no dice nada**. Con ocho alumnos se ve. Con ocho mil, no.

La costumbre que te salva: suma los montones y mira si salen todas las filas.

### 5 · Por dos columnas

Se puede partir por más de una cosa. Se escriben en una lista.

:::{tip} Predice
Hay cuatro ciudades y dos grupos. ¿Cuántos montones salen? ¿Ocho?
:::

```{anywidget} ../widgets/grupos.mjs
{"titulo": "Ciudad y grupo", "etiqueta": "5 · Dos columnas", "idea": "Ahora el montón lo deciden dos columnas a la vez.", "variantes": [{"nombre": "", "codigo": "alumnos.groupby(['ciudad', 'grupo']).size()", "op": {"tipo": "cuenta", "por": ["ciudad", "grupo"], "cuentas": ["size"]}, "pasos": ["Hay que mirar dos columnas. Dos alumnos van juntos si coinciden en las dos.", "Seis montones, y no ocho. Nadie de Sabadell ni de Terrassa va al 2A, y **un montón vacío no existe**.", "Se cuenta cada uno. Lucía y Nora son las únicas que comparten ciudad y grupo.", "Una fila por pareja. El nombre de cada fila tiene ahora dos partes."], "visto": {"pandas": "3.1.2", "tabla": {"columnas": ["nombre", "edad", "ciudad", "grupo", "nota"], "num": [false, true, false, false, true], "filas": [["Lucía", "17", "Barcelona", "2A", "8.5"], ["Marc", "18", "Badalona", "2A", "6.0"], ["Aisha", "17", "Barcelona", "2B", "9.2"], ["Pau", "19", "Sabadell", "2B", "4.8"], ["Elena", "18", "NaN", "2A", "7.1"], ["Hugo", "17", "Terrassa", "2B", "5.5"], ["Nora", "18", "Barcelona", "2A", "NaN"], ["Iker", "20", "Badalona", "2B", "6.7"]]}, "grupos": [{"clave": ["Badalona", "2A"], "filas": [1], "cuentas": [["filas", "1"]]}, {"clave": ["Badalona", "2B"], "filas": [7], "cuentas": [["filas", "1"]]}, {"clave": ["Barcelona", "2A"], "filas": [0, 6], "cuentas": [["filas", "2"]]}, {"clave": ["Barcelona", "2B"], "filas": [2], "cuentas": [["filas", "1"]]}, {"clave": ["Sabadell", "2B"], "filas": [3], "cuentas": [["filas", "1"]]}, {"clave": ["Terrassa", "2B"], "filas": [5], "cuentas": [["filas", "1"]]}], "fuera": [4], "salida": {"indice": ["ciudad", "grupo"], "columnas": [""], "num": [true], "filas": [["Badalona", "2A", "1"], ["Badalona", "2B", "1"], ["Barcelona", "2A", "2"], ["Barcelona", "2B", "1"], ["Sabadell", "2B", "1"], ["Terrassa", "2B", "1"]], "total": 6}}}]}
```

Salen **seis**. pandas hace los montones con las filas que hay, así que una pareja sin nadie no aparece con un cero. No aparece.

### 6 · ¿Dónde ha ido mi columna?

Guardas las medias y quieres usar la columna `grupo`:

```python
medias = alumnos.groupby('grupo')['nota'].mean()
medias['grupo']
```

```text
KeyError: 'grupo'
```

No se ha perdido. Al juntar, el nombre de cada montón pasa a ser **la etiqueta de la fila**, lo que pandas llama *índice*. Por eso se pide así:

```python
medias['2A']
```

Sale 7.2. Y si prefieres una columna normal, por ejemplo para guardar la tabla en un archivo, se dice al partir:

```python
alumnos.groupby('grupo', as_index=False)['nota'].mean()
```

```text
  grupo  nota
0    2A  7.20
1    2B  6.55
```

### 7 · Cada uno, con la media de su grupo

A veces no quieres un resumen. Quieres saber si **cada alumno** está por encima o por debajo de los suyos.

:::{tip} Predice
Entran ocho filas. ¿Cuántas saldrán?
:::

```{anywidget} ../widgets/grupos.mjs
{"titulo": "Cada uno, con la media de su grupo", "etiqueta": "7 · Repartir", "idea": "Se parte y se calcula igual. Lo que cambia es el final.", "variantes": [{"nombre": "", "codigo": "alumnos['media'] = alumnos.groupby('grupo')['nota'].transform('mean')\nalumnos[['nombre', 'grupo', 'nota', 'media']]", "op": {"tipo": "reparte", "por": ["grupo"], "columna": "nota", "cuentas": ["mean"]}, "pasos": ["La misma tabla.", "Los mismos dos montones.", "Las mismas dos medias.", "`transform` no junta: **devuelve la media a cada fila** del montón. Entran ocho y salen ocho, en el mismo orden. Hasta Nora tiene la media de su grupo."], "visto": {"pandas": "3.1.2", "tabla": {"columnas": ["nombre", "edad", "ciudad", "grupo", "nota"], "num": [false, true, false, false, true], "filas": [["Lucía", "17", "Barcelona", "2A", "8.5"], ["Marc", "18", "Badalona", "2A", "6.0"], ["Aisha", "17", "Barcelona", "2B", "9.2"], ["Pau", "19", "Sabadell", "2B", "4.8"], ["Elena", "18", "NaN", "2A", "7.1"], ["Hugo", "17", "Terrassa", "2B", "5.5"], ["Nora", "18", "Barcelona", "2A", "NaN"], ["Iker", "20", "Badalona", "2B", "6.7"]]}, "grupos": [{"clave": ["2A"], "filas": [0, 1, 4, 6], "cuentas": [["(8.5 + 6.0 + 7.1) / 3", "7.20"]]}, {"clave": ["2B"], "filas": [2, 3, 5, 7], "cuentas": [["(9.2 + 4.8 + 5.5 + 6.7) / 4", "6.55"]]}], "fuera": [], "salida": {"indice": [""], "columnas": ["nombre", "grupo", "nota", "media"], "num": [false, false, true, true], "filas": [["0", "Lucía", "2A", "8.5", "7.20"], ["1", "Marc", "2A", "6.0", "7.20"], ["2", "Aisha", "2B", "9.2", "6.55"], ["3", "Pau", "2B", "4.8", "6.55"], ["4", "Elena", "2A", "7.1", "7.20"], ["5", "Hugo", "2B", "5.5", "6.55"], ["6", "Nora", "2A", "NaN", "7.20"], ["7", "Iker", "2B", "6.7", "6.55"]], "total": 8}, "quedan": [0, 1, 2, 3, 4, 5, 6, 7]}}]}
```

Ahora una resta basta: `alumnos['nota'] - alumnos['media']`. Lucía está 1.3 por encima de su grupo, y Pau, 1.75 por debajo del suyo.

### 8 · Ahora tú

```{anywidget} ../widgets/taller.mjs
{"titulo": "Pruébalo tú", "etiqueta": "8 · Taller", "idea": "La tabla ya está cargada y se llama `alumnos`. Elige por dónde empezar, cambia lo que quieras y ejecuta. No se puede romper nada.", "datos": "import pandas as pd\n\nalumnos = pd.DataFrame({\n    'nombre': ['Lucía', 'Marc', 'Aisha', 'Pau', 'Elena', 'Hugo', 'Nora', 'Iker'],\n    'edad': [17, 18, 17, 19, 18, 17, 18, 20],\n    'ciudad': ['Barcelona', 'Badalona', 'Barcelona', 'Sabadell', None, 'Terrassa', 'Barcelona', 'Badalona'],\n    'grupo': ['2A', '2A', '2B', '2B', '2A', '2B', '2A', '2B'],\n    'nota': [8.5, 6.0, 9.2, 4.8, 7.1, 5.5, None, 6.7],\n})", "ejemplos": [{"nombre": "La media de cada grupo", "codigo": "alumnos.groupby('grupo')['nota'].mean()", "visto": {"pandas": "3.1.2", "valor": {"indice": ["grupo"], "columnas": ["nota"], "num": [true], "filas": [["2A", "7.20"], ["2B", "6.55"]], "total": 2}}}, {"nombre": "El pequeño informe", "codigo": "alumnos.groupby('grupo').agg(\n    media=('nota', 'mean'),\n    con_nota=('nota', 'count'),\n    alumnos=('nota', 'size'))", "visto": {"pandas": "3.1.2", "valor": {"indice": ["grupo"], "columnas": ["media", "con_nota", "alumnos"], "num": [true, true, true], "filas": [["2A", "7.20", "3", "4"], ["2B", "6.55", "4", "4"]], "total": 2}}}, {"nombre": "La ciudad que falta", "codigo": "alumnos.groupby('ciudad', dropna=False).size()", "visto": {"pandas": "3.1.2", "valor": {"indice": ["ciudad"], "columnas": [""], "num": [true], "filas": [["Badalona", "2"], ["Barcelona", "3"], ["Sabadell", "1"], ["Terrassa", "1"], ["NaN", "1"]], "total": 5}}}, {"nombre": "Cada uno, con la media de su grupo", "codigo": "alumnos['media'] = alumnos.groupby('grupo')['nota'].transform('mean')\nalumnos[['nombre', 'grupo', 'nota', 'media']]", "visto": {"pandas": "3.1.2", "valor": {"indice": [""], "columnas": ["nombre", "grupo", "nota", "media"], "num": [false, false, true, true], "filas": [["0", "Lucía", "2A", "8.5", "7.20"], ["1", "Marc", "2A", "6.0", "7.20"], ["2", "Aisha", "2B", "9.2", "6.55"], ["3", "Pau", "2B", "4.8", "6.55"], ["4", "Elena", "2A", "7.1", "7.20"], ["5", "Hugo", "2B", "5.5", "6.55"], ["6", "Nora", "2A", "NaN", "7.20"], ["7", "Iker", "2B", "6.7", "6.55"]], "total": 8}}}, {"nombre": "Uno que falla", "codigo": "medias = alumnos.groupby('grupo')['nota'].mean()\nmedias['grupo']", "visto": {"pandas": "3.1.2", "error": {"tipo": "KeyError", "texto": "'grupo'", "linea": 2}}}]}
```

Tres ideas para empezar: cambia `mean` por `max`, cambia `'grupo'` por `'edad'`, y pide la edad media en vez de la nota.

En tu ordenador, o en Google Colab, es el mismo código. Este programa ya trae la tabla:

```{literalinclude} ../programas/12-agrupar.py
:language: python
```

::::{div}
:class: afondo
### 9 · Quedarse con montones enteros

Hay preguntas que se hacen al montón y se contestan con filas: «los alumnos de las ciudades que tienen al menos dos».

```{anywidget} ../widgets/grupos.mjs
{"titulo": "Ciudades con dos alumnos o más", "etiqueta": "9 · A fondo", "idea": "Aquí la cuenta no sale en el resultado. Solo decide quién se queda.", "variantes": [{"nombre": "", "codigo": "alumnos.groupby('ciudad').filter(lambda g: len(g) >= 2)", "op": {"tipo": "elige", "por": ["ciudad"], "cuentas": ["size"]}, "pasos": ["La pregunta no es sobre cada alumno. Es sobre su ciudad entera.", "Un montón por ciudad. Elena, otra vez, se queda fuera.", "Se pregunta a cada montón: ¿tienes dos o más? `g` es el montón, y `len(g)`, sus filas.", "Quedan las filas de los montones que han dicho que sí, **con su forma de siempre**. No se resume nada."], "visto": {"pandas": "3.1.2", "tabla": {"columnas": ["nombre", "edad", "ciudad", "grupo", "nota"], "num": [false, true, false, false, true], "filas": [["Lucía", "17", "Barcelona", "2A", "8.5"], ["Marc", "18", "Badalona", "2A", "6.0"], ["Aisha", "17", "Barcelona", "2B", "9.2"], ["Pau", "19", "Sabadell", "2B", "4.8"], ["Elena", "18", "NaN", "2A", "7.1"], ["Hugo", "17", "Terrassa", "2B", "5.5"], ["Nora", "18", "Barcelona", "2A", "NaN"], ["Iker", "20", "Badalona", "2B", "6.7"]]}, "grupos": [{"clave": ["Badalona"], "filas": [1, 7], "cuentas": [["filas: 2", "se queda"]], "va": false}, {"clave": ["Barcelona"], "filas": [0, 2, 6], "cuentas": [["filas: 3", "se queda"]], "va": false}, {"clave": ["Sabadell"], "filas": [3], "cuentas": [["filas: 1", "se va"]], "va": true}, {"clave": ["Terrassa"], "filas": [5], "cuentas": [["filas: 1", "se va"]], "va": true}], "fuera": [4], "salida": {"indice": [""], "columnas": ["nombre", "edad", "ciudad", "grupo", "nota"], "num": [false, true, false, false, true], "filas": [["0", "Lucía", "17", "Barcelona", "2A", "8.5"], ["1", "Marc", "18", "Badalona", "2A", "6.0"], ["2", "Aisha", "17", "Barcelona", "2B", "9.2"], ["6", "Nora", "18", "Barcelona", "2A", "NaN"], ["7", "Iker", "20", "Badalona", "2B", "6.7"]], "total": 5}, "quedan": [0, 1, 2, 6, 7]}}]}
```

`lambda g: len(g) >= 2` es una función pequeña, sin nombre. pandas la llama una vez por montón, y espera un sí o un no.

### 10 · La cuenta con nombre va mucho más deprisa

`agg` acepta también una función tuya. Estas dos líneas dan lo mismo:

```python
notas.groupby('alumno')['nota'].agg('mean')
notas.groupby('alumno')['nota'].agg(lambda g: g.sum() / g.count())
```

Con 200 000 notas de 20 000 alumnos, aquí la primera ha tardado **unas milésimas de segundo**. La segunda, **más de cincuenta veces más**.

Con el nombre entre comillas, pandas hace todos los montones de una pasada, sin salir de su código rápido. Con tu función, tiene que volver a Python 20 000 veces. Escribe la tuya solo cuando no haya una hecha.
::::

## Conexiones

- **La media de las medias no es la media.** El 2A tiene 3 notas y el 2B tiene 4, así que cada grupo pesa distinto: $\frac{3 \cdot 7.20 + 4 \cdot 6.55}{7} \approx 6.83$. A medio camino entre 7.20 y 6.55 está 6.875, que no es la media de la academia.
- Partir, calcular y juntar no es solo de pandas: SQL y R hacen lo mismo. En inglés lo verás como *split, apply, combine*.

```{anywidget} ../widgets/hilo.mjs
{"hilos": [{"libro": "sql", "ruta": "/capitulos/agrupar", "texto": "La misma academia y la misma pregunta, con `GROUP BY`."}, {"libro": "r", "ruta": "/capitulos/dplyr", "texto": "Los mismos tres pasos, con `group_by` y `summarise`."}, {"libro": "python", "ruta": "/capitulos/diccionarios", "texto": "El diccionario que has usado para hacerlo a mano."}]}
```

## La grieta

Ya sabes que el 2A va mejor. Quieres avisar a su tutor, y en la tabla de alumnos no está.

Está en **otra tabla**, con una fila por grupo. ¿Cómo se juntan las dos sin copiar a mano? Es el [capítulo 13](13-juntar.md).

## Ejercicios

1. **La edad.** ¿Cuál es la edad media de cada grupo?

2. **La mejor nota.** ¿Cuál es la nota más alta de cada ciudad? ¿Está Elena en el resultado?

3. **¿Por qué columna?** Di por qué columna partirías en cada caso: «cuánto se gasta cada mes», «qué profesor tiene más alumnos», «la nota más baja de cada examen».

4. **¿Dónde está el fallo?** Alguien dice: «El 2A tiene 7.20 y el 2B tiene 6.55, así que la media de la academia es 6.875». ¿Qué ha hecho mal? Calcula la buena con pandas.

5. **La cuenta que no sale.** Partes una tabla de 300 pedidos por la columna `cliente`, cuentas las filas de cada montón y todo suma 288. ¿Qué ha pasado? ¿Cómo lo confirmas?

::::{div}
:class: afondo
6. **El que más destaca.** ¿Qué alumno se aleja más de la media de su grupo, por arriba o por abajo?

7. **Aprobados.** `alumnos['nota'] >= 5` da una columna de sí y no. Añádela a la tabla como `aprobado` y haz su media por grupo. ¿Qué significa el número? ¿Es justo con Nora?
::::

## Solucionario

1. `alumnos.groupby('grupo')['edad'].mean()` da 17.75 en el 2A y 18.25 en el 2B.

2. `alumnos.groupby('ciudad')['nota'].max()` da Badalona 6.7, Barcelona 9.2, Sabadell 4.8 y Terrassa 5.5. Elena no está: no tiene ciudad.

3. Por el mes, por el profesor y por el examen. Es lo que va detrás de «cada», o lo que comparas.

4. Ha hecho la media de dos medias, como si los grupos tuvieran las mismas notas. La buena es `alumnos['nota'].mean()`, sin partir: 6.83.

5. Hay 12 pedidos sin cliente, y `groupby` los ha dejado fuera. Con `dropna=False` sale un montón más, de 12. También lo confirma `pedidos['cliente'].isna().sum()`.

::::{div}
:class: afondo
6. Aisha, que está 2.65 por encima del 2B:

   ```python
   media = alumnos.groupby('grupo')['nota'].transform('mean')
   distancia = (alumnos['nota'] - media).abs()
   alumnos.loc[distancia.idxmax(), 'nombre']
   ```

7. Cada sí vale 1 y cada no vale 0, así que la media es la parte de aprobados: 0.75 en los dos grupos. Con Nora no es justo. Comparar un hueco con 5 da «no», y cuenta como suspensa. Para saltarla, quita antes los huecos con `alumnos.dropna(subset=['nota'])`: el 2A sube a 1, todos aprobados.
::::
