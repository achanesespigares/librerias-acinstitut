---
title: "Preguntar a todos a la vez"
subtitle: ¿Cuáles cumplen la condición?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

:::{note} Comprobado el 26 de diciembre de 2026
Los resultados salen de NumPy 2.5.5. El taller usa NumPy 2.4.6, que es la que hay para el navegador. Los números son los mismos en las dos.
:::

## Punto de partida

Entras en clase y dices: «Que levante la mano quien haya aprobado».

No preguntas uno por uno. Haces **una pregunta para todos**, y cada uno contesta con la mano. Después cuentas manos, o haces salir a los que la tienen levantada.

## La pregunta

Tienes siete notas y quieres los aprobados. ¿Cómo se elige sin escribir un `if` dentro de un bucle?

## La idea

Una comparación con un array no da un sí o un no. Da **uno por casilla**. A eso se le llama *máscara*.

| Con la máscara puedes | Escribes |
|---|---|
| Contar cuántas cumplen | `(notas >= 5).sum()` |
| Saber qué parte cumple | `(notas >= 5).mean()` |
| Quedarte con ellas | `notas[notas >= 5]` |
| Cambiar solo esas | `notas[notas < 5] = 5` |

## Construcción

### 1 · Primero, a mano

```python
aprobadas = []
for n in [8.5, 6.0, 9.2, 4.8, 7.1, 5.5, 6.7]:
    if n >= 5:
        aprobadas.append(n)
print(len(aprobadas), aprobadas)
```

```text
6 [8.5, 6.0, 9.2, 7.1, 5.5, 6.7]
```

Ahí hay tres cosas mezcladas: recorrer, preguntar y guardar. NumPy las separa.

### 2 · La máscara

:::{tip} Predice
`notas >= 5`, con siete notas. ¿Qué sale: `True`, un número o siete respuestas?
:::

```{anywidget} ../widgets/mascara.mjs
{"titulo": "¿Quién pasa el corte?", "etiqueta": "2 · La máscara", "idea": "Mueve el corte. Arriba, las notas. En medio, la respuesta de cada una. Abajo, las que quedan.", "notas": [8.5, 6.0, 9.2, 4.8, 7.1, 5.5, 6.7], "corte": 5}
```

`True` vale 1 y `False` vale 0. Por eso **sumar la máscara es contar**, y su media es la parte que cumple: 0.86 quiere decir que ha aprobado el 86 %.

### 3 · Se lee de dentro afuera

`notas[notas >= 5]` parece raro la primera vez. Son dos pasos:

1. Dentro de los corchetes, la pregunta. Sale la máscara.
2. Fuera, la máscara se pone encima de `notas` y solo pasan las que tienen `True`.

Se lee «notas, **donde** notas sea al menos 5».

### 4 · Dos condiciones

Quieres las que van del 5 al 7, sin contar el 7. En Python escribirías `5 <= n < 7`.

:::{tip} Predice
¿Funcionará `5 <= notas < 7`?
:::

```text
ValueError: The truth value of an array with more than one element is ambiguous. Use a.any() or a.all()
```

No. Python intenta sacar un solo sí o no de siete respuestas, y no sabe cuál. Lo mismo pasa con `and` y con `or`.

Hay que decirlo con otros signos, que trabajan casilla a casilla:

```{anywidget} ../widgets/rejilla.mjs
{"titulo": "Dos condiciones a la vez", "etiqueta": "4 · Y, o, no", "idea": "Tres signos para combinar preguntas. Trabajan casilla a casilla.", "programa": "03-notas", "variantes": [{"nombre": "Y: &", "codigo": "(notas >= 5) & (notas < 7)", "pide": [{"col": 1, "b": [{"e": "notas"}, {"e": "notas >= 5", "si": "notas >= 5"}], "t": "La primera condición. Falla una, la del 4.8."}, {"col": 1, "b": [{"e": "notas"}, {"e": "notas >= 5", "si": "notas >= 5"}, {"e": "notas < 7", "si": "notas < 7"}], "t": "La segunda, por su cuenta. No sabe nada de la primera."}, {"col": 1, "b": [{"e": "notas >= 5", "si": "notas >= 5"}, "&", {"e": "notas < 7", "si": "notas < 7"}, "=", {"e": "(notas >= 5) & (notas < 7)", "si": "(notas >= 5) & (notas < 7)"}], "t": "`&` es «y», casilla a casilla. Solo queda `True` donde **las dos** lo son."}, {"col": 1, "b": [{"e": "notas", "si": "(notas >= 5) & (notas < 7)"}, "→", {"e": "notas[(notas >= 5) & (notas < 7)]", "c": "ok"}], "t": "Y con eso se elige. Quedan tres notas."}], "escenas": [{"b": [{"n": "notas", "v": [["8.5", "6.0", "9.2", "4.8", "7.1", "5.5", "6.7"]], "f": "(7,)"}, {"n": "notas >= 5", "v": [["True", "True", "True", "False", "True", "True", "True"]], "f": "(7,)", "c": [["ok", "ok", "ok", "no", "ok", "ok", "ok"]]}], "col": 1, "t": "La primera condición. Falla una, la del 4.8."}, {"b": [{"n": "notas", "v": [["8.5", "6.0", "9.2", "4.8", "7.1", "5.5", "6.7"]], "f": "(7,)"}, {"n": "notas >= 5", "v": [["True", "True", "True", "False", "True", "True", "True"]], "f": "(7,)", "c": [["ok", "ok", "ok", "no", "ok", "ok", "ok"]]}, {"n": "notas < 7", "v": [["False", "True", "False", "True", "False", "True", "True"]], "f": "(7,)", "c": [["no", "ok", "no", "ok", "no", "ok", "ok"]]}], "col": 1, "t": "La segunda, por su cuenta. No sabe nada de la primera."}, {"b": [{"n": "notas >= 5", "v": [["True", "True", "True", "False", "True", "True", "True"]], "f": "(7,)", "c": [["ok", "ok", "ok", "no", "ok", "ok", "ok"]]}, "&", {"n": "notas < 7", "v": [["False", "True", "False", "True", "False", "True", "True"]], "f": "(7,)", "c": [["no", "ok", "no", "ok", "no", "ok", "ok"]]}, "=", {"n": "(notas >= 5) & (notas < 7)", "v": [["False", "True", "False", "False", "False", "True", "True"]], "f": "(7,)", "c": [["no", "ok", "no", "no", "no", "ok", "ok"]]}], "col": 1, "t": "`&` es «y», casilla a casilla. Solo queda `True` donde **las dos** lo son."}, {"b": [{"n": "notas", "v": [["8.5", "6.0", "9.2", "4.8", "7.1", "5.5", "6.7"]], "f": "(7,)", "c": [["no", "ok", "no", "no", "no", "ok", "ok"]]}, "→", {"n": "notas[(notas >= 5) & (notas < 7)]", "v": [["6.0", "5.5", "6.7"]], "f": "(3,)", "c": [["ok", "ok", "ok"]]}], "col": 1, "t": "Y con eso se elige. Quedan tres notas."}]}, {"nombre": "O: |", "codigo": "(notas < 5) | (notas >= 9)", "pide": [{"col": 1, "b": [{"e": "notas < 5", "si": "notas < 5"}, "|", {"e": "notas >= 9", "si": "notas >= 9"}, "=", {"e": "(notas < 5) | (notas >= 9)", "si": "(notas < 5) | (notas >= 9)"}], "t": "`|` es «o». Basta con que se cumpla **una**."}, {"col": 1, "b": [{"e": "notas", "si": "(notas < 5) | (notas >= 9)"}, "→", {"e": "notas[(notas < 5) | (notas >= 9)]", "c": "ok"}], "t": "Los dos extremos: el suspenso y el sobresaliente."}], "escenas": [{"b": [{"n": "notas < 5", "v": [["False", "False", "False", "True", "False", "False", "False"]], "f": "(7,)", "c": [["no", "no", "no", "ok", "no", "no", "no"]]}, "|", {"n": "notas >= 9", "v": [["False", "False", "True", "False", "False", "False", "False"]], "f": "(7,)", "c": [["no", "no", "ok", "no", "no", "no", "no"]]}, "=", {"n": "(notas < 5) | (notas >= 9)", "v": [["False", "False", "True", "True", "False", "False", "False"]], "f": "(7,)", "c": [["no", "no", "ok", "ok", "no", "no", "no"]]}], "col": 1, "t": "`|` es «o». Basta con que se cumpla **una**."}, {"b": [{"n": "notas", "v": [["8.5", "6.0", "9.2", "4.8", "7.1", "5.5", "6.7"]], "f": "(7,)", "c": [["no", "no", "ok", "ok", "no", "no", "no"]]}, "→", {"n": "notas[(notas < 5) | (notas >= 9)]", "v": [["9.2", "4.8"]], "f": "(2,)", "c": [["ok", "ok"]]}], "col": 1, "t": "Los dos extremos: el suspenso y el sobresaliente."}]}, {"nombre": "No: ~", "codigo": "~(notas >= 5)", "pide": [{"col": 1, "b": [{"e": "notas >= 5", "si": "notas >= 5"}, "~", {"e": "~(notas >= 5)", "si": "~(notas >= 5)"}], "t": "`~` da la vuelta a todas: lo que era sí, ahora es no."}, {"col": 1, "b": [{"e": "notas", "si": "~(notas >= 5)"}, "→", {"e": "notas[~(notas >= 5)]", "c": "ok"}], "t": "Los que no llegan al 5. Es solo uno."}], "escenas": [{"b": [{"n": "notas >= 5", "v": [["True", "True", "True", "False", "True", "True", "True"]], "f": "(7,)", "c": [["ok", "ok", "ok", "no", "ok", "ok", "ok"]]}, "~", {"n": "~(notas >= 5)", "v": [["False", "False", "False", "True", "False", "False", "False"]], "f": "(7,)", "c": [["no", "no", "no", "ok", "no", "no", "no"]]}], "col": 1, "t": "`~` da la vuelta a todas: lo que era sí, ahora es no."}, {"b": [{"n": "notas", "v": [["8.5", "6.0", "9.2", "4.8", "7.1", "5.5", "6.7"]], "f": "(7,)", "c": [["no", "no", "no", "ok", "no", "no", "no"]]}, "→", {"n": "notas[~(notas >= 5)]", "v": [["4.8"]], "f": "(1,)", "c": [["ok"]]}], "col": 1, "t": "Los que no llegan al 5. Es solo uno."}]}]}
```

**Los paréntesis no son un adorno.** Sin ellos, Python junta primero `5 & notas`, y sale un error que no se entiende.

### 5 · Cambiar solo algunas

```{anywidget} ../widgets/rejilla.mjs
{"titulo": "Cambiar solo algunas", "etiqueta": "5 · Escribir con máscara", "idea": "Hay dos formas. Una cambia la tabla y la otra hace una nueva.", "programa": "04-ejes", "variantes": [{"nombre": "Cambiar la tabla", "codigo": "t[t < 5] = 5", "pide": [{"b": [{"e": "t", "ef": "alumnos", "ec": "examenes", "marca": "t < 5"}], "t": "La máscara funciona igual con una tabla. Hay tres notas por debajo de 5."}, {"antes": "m = t < 5; t[t < 5] = 5", "b": [{"e": "t", "ef": "alumnos", "ec": "examenes", "marca": "m"}], "t": "A la izquierda del `=`, la máscara dice **dónde escribir**. Solo cambian esas tres, y `t` ya no es la de antes."}], "escenas": [{"b": [{"n": "t", "v": [["9", "8", "7"], ["6", "5", "4"], ["7", "9", "5"], ["6", "2", "4"]], "f": "(4, 3)", "c": [["", "", ""], ["", "", "on"], ["", "", ""], ["", "on", "on"]], "ef": ["Lucía", "Marc", "Aisha", "Pau"], "ec": ["ex. 1", "ex. 2", "ex. 3"]}], "t": "La máscara funciona igual con una tabla. Hay tres notas por debajo de 5."}, {"b": [{"n": "t", "v": [["9", "8", "7"], ["6", "5", "5"], ["7", "9", "5"], ["6", "5", "5"]], "f": "(4, 3)", "c": [["", "", ""], ["", "", "on"], ["", "", ""], ["", "on", "on"]], "ef": ["Lucía", "Marc", "Aisha", "Pau"], "ec": ["ex. 1", "ex. 2", "ex. 3"]}], "t": "A la izquierda del `=`, la máscara dice **dónde escribir**. Solo cambian esas tres, y `t` ya no es la de antes."}]}, {"nombre": "Hacer otra", "codigo": "np.where(t < 5, 5, t)", "pide": [{"b": [{"e": "t", "ef": "alumnos", "ec": "examenes", "marca": "t < 5"}], "t": "La misma pregunta."}, {"b": [{"e": "t", "ef": "alumnos", "ec": "examenes", "marca": "t < 5"}, "→", {"e": "np.where(t < 5, 5, t)", "marca": "t < 5"}], "t": "`where` lee: si es menor que 5, pon 5; si no, deja lo que había. Sale otra tabla, y **`t` sigue igual**."}], "escenas": [{"b": [{"n": "t", "v": [["9", "8", "7"], ["6", "5", "4"], ["7", "9", "5"], ["6", "2", "4"]], "f": "(4, 3)", "c": [["", "", ""], ["", "", "on"], ["", "", ""], ["", "on", "on"]], "ef": ["Lucía", "Marc", "Aisha", "Pau"], "ec": ["ex. 1", "ex. 2", "ex. 3"]}], "t": "La misma pregunta."}, {"b": [{"n": "t", "v": [["9", "8", "7"], ["6", "5", "4"], ["7", "9", "5"], ["6", "2", "4"]], "f": "(4, 3)", "c": [["", "", ""], ["", "", "on"], ["", "", ""], ["", "on", "on"]], "ef": ["Lucía", "Marc", "Aisha", "Pau"], "ec": ["ex. 1", "ex. 2", "ex. 3"]}, "→", {"n": "np.where(t < 5, 5, t)", "v": [["9", "8", "7"], ["6", "5", "5"], ["7", "9", "5"], ["6", "5", "5"]], "f": "(4, 3)", "c": [["", "", ""], ["", "", "on"], ["", "", ""], ["", "on", "on"]]}], "t": "`where` lee: si es menor que 5, pon 5; si no, deja lo que había. Sale otra tabla, y **`t` sigue igual**."}]}]}
```

Usa la primera si quieres cambiar tus datos. Usa `where` si quieres un resultado nuevo y conservar los de antes.

### 6 · Lo que falta no contesta

Un hueco se guarda como `np.nan`. Y con él pasa algo raro:

```python
x = np.array([8.5, np.nan, 4.0])
print(x >= 5)
print(x < 5)
```

```text
[ True False False]
[False False  True]
```

El del medio no es mayor **ni** menor. Un hueco contesta que no a todas estas preguntas. Así que «los que no aprueban» y «los que tienen menos de 5» no son los mismos.

Tampoco se encuentra con `==`. Se pregunta con `np.isnan(x)`.

Y contagia: `x.mean()` da `nan`. Si quieres saltarte los huecos, `np.nanmean(x)` da 6.25. En pandas es al revés: los salta si no dices nada.

### 7 · Ahora tú

```{anywidget} ../widgets/taller.mjs
{"libreria": "NumPy", "titulo": "Pruébalo tú", "etiqueta": "7 · Taller", "idea": "Están `t`, `alumnos` y `examenes`, los del capítulo 4.", "programa": "04-ejes", "ejemplos": [{"nombre": "¿Cuántos aprobados hay?", "codigo": "print((t >= 5).sum())", "visto": {"numpy": "2.5.5", "dicho": "9\n"}}, {"nombre": "¿Qué parte aprueba cada examen?", "codigo": "(t >= 5).mean(axis=0)", "visto": {"numpy": "2.5.5", "valor": {"texto": "array([1.  , 0.75, 0.5 ])"}}}, {"nombre": "¿Quién lo ha aprobado todo?", "codigo": "nombres = np.array(alumnos)\nnombres[(t >= 5).all(axis=1)]", "visto": {"numpy": "2.5.5", "valor": {"texto": "array(['Lucía', 'Aisha'], dtype='<U5')"}}}, {"nombre": "Aprobado o suspenso", "codigo": "np.where(t.mean(axis=1) >= 5, 'aprueba', 'suspende')", "visto": {"numpy": "2.5.5", "valor": {"texto": "array(['aprueba', 'aprueba', 'aprueba', 'suspende'], dtype='<U8')"}}}, {"nombre": "El que falla", "codigo": "t[5 <= t < 7]", "visto": {"numpy": "2.5.5", "error": {"tipo": "ValueError", "texto": "The truth value of an array with more than one element is ambiguous. Use a.any() or a.all()", "linea": 1}}}], "datos": "import numpy as np\n\nalumnos = ['Lucía', 'Marc', 'Aisha', 'Pau']\nexamenes = ['ex. 1', 'ex. 2', 'ex. 3']\nt = np.array([[9, 8, 7],\n              [6, 5, 4],\n              [7, 9, 5],\n              [6, 2, 4]])"}
```

::::{div}
:class: afondo
### 8 · ¿Alguno? ¿Todos? ¿Dónde?

| Pregunta | Escribes | Con las siete notas |
|---|---|---|
| ¿Hay algún suspenso? | `(notas < 5).any()` | `True` |
| ¿Han aprobado todos? | `(notas >= 5).all()` | `False` |
| ¿Dónde está la más alta? | `notas.argmax()` | 2 |
| ¿En qué sitios hay suspensos? | `np.flatnonzero(notas < 5)` | `[3]` |

Con una tabla llevan eje, como todo: `(t >= 5).all(axis=1)` dice, para cada alumno, si lo ha aprobado todo.

### 9 · Aquí sí es una copia

En el [capítulo 4](04-ejes.md), un trozo de tabla era una ventana. Lo que sale de una máscara **no**: es una copia.

```python
notas = np.array([8.5, 6.0, 4.8])
bajas = notas[notas < 5]
bajas[0] = 5
print(notas)
```

```text
[8.5 6.  4.8]
```

`notas` no ha cambiado. Para cambiarla, la máscara tiene que ir a la izquierda del igual: `notas[notas < 5] = 5`.
::::

## Conexiones

- pandas filtra igual. `alumnos[alumnos['nota'] >= 5]` es esta misma máscara, puesta sobre las filas de una tabla.
- En probabilidad se llama función indicadora: vale 1 si se cumple y 0 si no. Su media es una proporción.

```{anywidget} ../widgets/hilo.mjs
{"hilos": [{"libro": "sql", "ruta": "/capitulos/where", "texto": "El mismo filtro, con `WHERE`, y el mismo cuidado con lo que falta."}, {"libro": "r", "ruta": "/capitulos/indices-filtros", "texto": "`notas[notas >= 5]` se escribe exactamente igual."}, {"libro": "matlab", "ruta": "/capitulos/indices-mascaras", "texto": "Máscaras con paréntesis en vez de corchetes."}]}
```

## La grieta

Has restado un número a un array, y has comparado una tabla con un número. Las formas no eran iguales, y ha funcionado.

¿Y si restas a cada examen **su propia media**? Son una tabla de `(4, 3)` y una tira de `(3,)`. A veces encaja, y a veces no. Es el [capítulo 6](06-formas.md), todo «A fondo».

Si vas por la ruta base, el siguiente es el [capítulo 7](07-la-tabla.md), con la primera tabla de pandas.

## Ejercicios

1. **Contar.** ¿Cuántas de las siete notas son de 7 o más? Escríbelo sin usar `len`.

2. **¿Qué sale?** Con `a = np.array([3, 8, 5])`, ¿qué son `a > 4`, `a[a > 4]` y `(a > 4).mean()`?

3. **¿Dónde está el fallo?** `notas[notas >= 5 and notas <= 6]` da error. Escríbelo bien.

4. **El tope.** Subes un punto a todos, pero nadie puede pasar de 10. Escríbelo con una máscara.

5. **El hueco.** En `x = np.array([7, np.nan, 3, 9])` falta una nota. ¿Cuánto da `(x >= 5).mean()`? ¿Es la parte de aprobados?

::::{div}
:class: afondo
6. **Todo aprobado.** Con la tabla `t` y la lista `alumnos`, saca los nombres de quienes han aprobado los tres exámenes.

7. **Al revés.** ¿Qué es lo contrario de `(a > 2) & (a < 5)`: `(a <= 2) & (a >= 5)` o `(a <= 2) | (a >= 5)`?
::::

## Solucionario

1. `(notas >= 7).sum()`. Son 3: 8.5, 9.2 y 7.1.

2. `[False, True, True]`, `[8, 5]` y 0.67, que es dos de tres.

3. `notas[(notas >= 5) & (notas <= 6)]`, con sus paréntesis. Salen 6.0 y 5.5.

4. `n = notas + 1` y después `n[n > 10] = 10`. También vale `np.minimum(notas + 1, 10)`.

5. Da 0.5, dos de cuatro. No es la parte de aprobados de quienes tienen nota, que es 2 de 3. El hueco ha contado como suspenso. Se arregla con `(x[~np.isnan(x)] >= 5).mean()`.

::::{div}
:class: afondo
6. `np.array(alumnos)[(t >= 5).all(axis=1)]`. Salen Lucía y Aisha. La lista hay que pasarla a array, porque una lista no acepta máscaras.

7. La segunda, con `|`. Para no estar entre 2 y 5 basta con fallar **una** de las dos condiciones. La primera no se cumple nunca.
::::
