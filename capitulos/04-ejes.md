---
title: "Filas, columnas y ejes"
subtitle: ¿Sumo hacia abajo o hacia el lado?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

:::{note} Comprobado el 26 de diciembre de 2026
Los resultados salen de NumPy 2.5.5. El taller usa NumPy 2.4.6, que es la que hay para el navegador. Los números son los mismos en las dos.
:::

## Punto de partida

En la hoja de notas de clase hay dos sitios para apuntar la media.

En el **margen derecho**, la de cada alumno. **Abajo**, la de cada examen. Son las mismas notas y dos preguntas distintas.

## La pregunta

Tienes cuatro alumnos y tres exámenes. Escribes `t.mean(axis=0)`. ¿Has calculado la media de cada alumno o la de cada examen?

## La idea

Cada array tiene una **forma**, `shape`. La de esta tabla es `(4, 3)`: cuatro filas y tres columnas, siempre en ese orden.

| Escribes | Hacia dónde va | Qué desaparece | Qué queda |
|---|---|---|---|
| `axis=0` | Hacia abajo | Las filas, el 4 | Uno por columna, `(3,)` |
| `axis=1` | Hacia el lado | Las columnas, el 3 | Uno por fila, `(4,)` |
| Nada | A todas partes | Todo | Un número |

Para no equivocarte, una frase: **el eje que dices es el que desaparece**.

## Construcción

### 1 · La tabla

Se crea con una lista de listas, una por fila:

```python
t = np.array([[9, 8, 7],
              [6, 5, 4],
              [7, 9, 5],
              [6, 2, 4]])
print(t.shape)
```

```text
(4, 3)
```

Acostúmbrate a mirar `shape` antes que nada. La mitad de los errores con NumPy se ven ahí.

### 2 · Coger un trozo

:::{tip} Predice
¿Qué número es `t[1, 2]`? Búscalo antes con el dedo.
:::

```{anywidget} ../widgets/rejilla.mjs
{"titulo": "Coger un trozo", "etiqueta": "2 · Filas y columnas", "idea": "Primero la fila, después la columna. Se empieza a contar en 0.", "programa": "04-ejes", "variantes": [{"codigo": "t[1, 2]", "pide": [{"b": [{"e": "t", "ef": "alumnos", "ec": "examenes", "marca": "(np.arange(12).reshape(4, 3) == 5)"}], "t": "Fila 1, columna 2. Como se cuenta desde 0, es la segunda fila y la tercera columna."}, {"b": [{"e": "t", "ef": "alumnos", "ec": "examenes", "marca": "(np.arange(12).reshape(4, 3) == 5)"}, "→", {"e": "t[1, 2]", "c": "ok"}], "t": "El tercer examen de Marc: un 4."}], "escenas": [{"b": [{"n": "t", "v": [["9", "8", "7"], ["6", "5", "4"], ["7", "9", "5"], ["6", "2", "4"]], "f": "(4, 3)", "c": [["", "", ""], ["", "", "on"], ["", "", ""], ["", "", ""]], "ef": ["Lucía", "Marc", "Aisha", "Pau"], "ec": ["ex. 1", "ex. 2", "ex. 3"]}], "t": "Fila 1, columna 2. Como se cuenta desde 0, es la segunda fila y la tercera columna."}, {"b": [{"n": "t", "v": [["9", "8", "7"], ["6", "5", "4"], ["7", "9", "5"], ["6", "2", "4"]], "f": "(4, 3)", "c": [["", "", ""], ["", "", "on"], ["", "", ""], ["", "", ""]], "ef": ["Lucía", "Marc", "Aisha", "Pau"], "ec": ["ex. 1", "ex. 2", "ex. 3"]}, "→", {"n": "t[1, 2]", "v": [["4"]], "f": "un número", "c": [["ok"]]}], "t": "El tercer examen de Marc: un 4."}]}, {"codigo": "t[1]", "pide": [{"b": [{"e": "t", "ef": "alumnos", "ec": "examenes", "marca": "np.broadcast_to((np.arange(4) == 1)[:, None], t.shape)"}], "t": "Solo la fila. Si no dices columna, van todas."}, {"b": [{"e": "t", "ef": "alumnos", "ec": "examenes", "marca": "np.broadcast_to((np.arange(4) == 1)[:, None], t.shape)"}, "→", {"e": "t[1]", "c": "ok"}], "t": "Todas las notas de Marc."}], "escenas": [{"b": [{"n": "t", "v": [["9", "8", "7"], ["6", "5", "4"], ["7", "9", "5"], ["6", "2", "4"]], "f": "(4, 3)", "c": [["", "", ""], ["on", "on", "on"], ["", "", ""], ["", "", ""]], "ef": ["Lucía", "Marc", "Aisha", "Pau"], "ec": ["ex. 1", "ex. 2", "ex. 3"]}], "t": "Solo la fila. Si no dices columna, van todas."}, {"b": [{"n": "t", "v": [["9", "8", "7"], ["6", "5", "4"], ["7", "9", "5"], ["6", "2", "4"]], "f": "(4, 3)", "c": [["", "", ""], ["on", "on", "on"], ["", "", ""], ["", "", ""]], "ef": ["Lucía", "Marc", "Aisha", "Pau"], "ec": ["ex. 1", "ex. 2", "ex. 3"]}, "→", {"n": "t[1]", "v": [["6", "5", "4"]], "f": "(3,)", "c": [["ok", "ok", "ok"]]}], "t": "Todas las notas de Marc."}]}, {"codigo": "t[:, 0]", "pide": [{"b": [{"e": "t", "ef": "alumnos", "ec": "examenes", "marca": "np.broadcast_to(np.arange(3) == 0, t.shape)"}], "t": "Los dos puntos quieren decir «todas». Todas las filas, columna 0."}, {"b": [{"e": "t", "ef": "alumnos", "ec": "examenes", "marca": "np.broadcast_to(np.arange(3) == 0, t.shape)"}, "→", {"e": "t[:, 0]", "c": "ok"}], "t": "El primer examen, de los cuatro alumnos."}], "escenas": [{"b": [{"n": "t", "v": [["9", "8", "7"], ["6", "5", "4"], ["7", "9", "5"], ["6", "2", "4"]], "f": "(4, 3)", "c": [["on", "", ""], ["on", "", ""], ["on", "", ""], ["on", "", ""]], "ef": ["Lucía", "Marc", "Aisha", "Pau"], "ec": ["ex. 1", "ex. 2", "ex. 3"]}], "t": "Los dos puntos quieren decir «todas». Todas las filas, columna 0."}, {"b": [{"n": "t", "v": [["9", "8", "7"], ["6", "5", "4"], ["7", "9", "5"], ["6", "2", "4"]], "f": "(4, 3)", "c": [["on", "", ""], ["on", "", ""], ["on", "", ""], ["on", "", ""]], "ef": ["Lucía", "Marc", "Aisha", "Pau"], "ec": ["ex. 1", "ex. 2", "ex. 3"]}, "→", {"n": "t[:, 0]", "v": [["9", "6", "7", "6"]], "f": "(4,)", "c": [["ok", "ok", "ok", "ok"]]}], "t": "El primer examen, de los cuatro alumnos."}]}, {"codigo": "t[:2, 1:]", "pide": [{"b": [{"e": "t", "ef": "alumnos", "ec": "examenes", "marca": "(np.arange(4)[:, None] < 2) & (np.arange(3) >= 1)"}], "t": "Las filas hasta la 2, sin contarla. Las columnas desde la 1."}, {"b": [{"e": "t", "ef": "alumnos", "ec": "examenes", "marca": "(np.arange(4)[:, None] < 2) & (np.arange(3) >= 1)"}, "→", {"e": "t[:2, 1:]", "c": "ok"}], "t": "Un trozo de dos por dos. Los dos primeros alumnos, sin el primer examen."}], "escenas": [{"b": [{"n": "t", "v": [["9", "8", "7"], ["6", "5", "4"], ["7", "9", "5"], ["6", "2", "4"]], "f": "(4, 3)", "c": [["", "on", "on"], ["", "on", "on"], ["", "", ""], ["", "", ""]], "ef": ["Lucía", "Marc", "Aisha", "Pau"], "ec": ["ex. 1", "ex. 2", "ex. 3"]}], "t": "Las filas hasta la 2, sin contarla. Las columnas desde la 1."}, {"b": [{"n": "t", "v": [["9", "8", "7"], ["6", "5", "4"], ["7", "9", "5"], ["6", "2", "4"]], "f": "(4, 3)", "c": [["", "on", "on"], ["", "on", "on"], ["", "", ""], ["", "", ""]], "ef": ["Lucía", "Marc", "Aisha", "Pau"], "ec": ["ex. 1", "ex. 2", "ex. 3"]}, "→", {"n": "t[:2, 1:]", "v": [["8", "7"], ["5", "4"]], "f": "(2, 2)", "c": [["ok", "ok"], ["ok", "ok"]]}], "t": "Un trozo de dos por dos. Los dos primeros alumnos, sin el primer examen."}]}]}
```

### 3 · Los ejes

:::{tip} Predice
Quieres la media **de cada alumno**. ¿`axis=0` o `axis=1`? ¿Cuántos números tienen que salir?
:::

```{anywidget} ../widgets/rejilla.mjs
{"titulo": "¿Hacia abajo o hacia el lado?", "etiqueta": "3 · Los ejes", "idea": "La misma tabla y tres medias distintas. Fíjate en qué tamaño tiene cada resultado.", "programa": "04-ejes", "variantes": [{"codigo": "t.mean(axis=0)", "pide": [{"b": [{"e": "t", "ef": "alumnos", "ec": "examenes"}], "t": "Cuatro filas y tres columnas. Su forma es `(4, 3)`."}, {"b": [{"e": "t", "ef": "alumnos", "ec": "examenes", "marca": "np.broadcast_to(np.arange(3) == 0, t.shape)", "pie": "t.mean(axis=0)", "pieVer": 1}], "t": "`axis=0` va **hacia abajo**. Aplasta la primera columna: 9, 6, 7 y 6 dan 7."}, {"b": [{"e": "t", "ef": "alumnos", "ec": "examenes", "marca": "np.broadcast_to(np.arange(3) == 1, t.shape)", "pie": "t.mean(axis=0)", "pieVer": 2}], "t": "La segunda: 8, 5, 9 y 2 dan 6."}, {"b": [{"e": "t", "ef": "alumnos", "ec": "examenes", "marca": "np.broadcast_to(np.arange(3) == 2, t.shape)", "pie": "t.mean(axis=0)", "pieVer": 3}], "t": "Y la tercera: 7, 4, 5 y 4 dan 5."}, {"b": [{"e": "t.mean(axis=0)", "c": "ok", "ec": "examenes"}], "t": "Quedan tres números, **uno por examen**. De `(4, 3)` ha desaparecido el 4, y queda `(3,)`."}], "escenas": [{"b": [{"n": "t", "v": [["9", "8", "7"], ["6", "5", "4"], ["7", "9", "5"], ["6", "2", "4"]], "f": "(4, 3)", "ef": ["Lucía", "Marc", "Aisha", "Pau"], "ec": ["ex. 1", "ex. 2", "ex. 3"]}], "t": "Cuatro filas y tres columnas. Su forma es `(4, 3)`."}, {"b": [{"n": "t", "v": [["9", "8", "7"], ["6", "5", "4"], ["7", "9", "5"], ["6", "2", "4"]], "f": "(4, 3)", "c": [["on", "", ""], ["on", "", ""], ["on", "", ""], ["on", "", ""]], "pie": ["7.0", "", ""], "ef": ["Lucía", "Marc", "Aisha", "Pau"], "ec": ["ex. 1", "ex. 2", "ex. 3"]}], "t": "`axis=0` va **hacia abajo**. Aplasta la primera columna: 9, 6, 7 y 6 dan 7."}, {"b": [{"n": "t", "v": [["9", "8", "7"], ["6", "5", "4"], ["7", "9", "5"], ["6", "2", "4"]], "f": "(4, 3)", "c": [["", "on", ""], ["", "on", ""], ["", "on", ""], ["", "on", ""]], "pie": ["7.0", "6.0", ""], "ef": ["Lucía", "Marc", "Aisha", "Pau"], "ec": ["ex. 1", "ex. 2", "ex. 3"]}], "t": "La segunda: 8, 5, 9 y 2 dan 6."}, {"b": [{"n": "t", "v": [["9", "8", "7"], ["6", "5", "4"], ["7", "9", "5"], ["6", "2", "4"]], "f": "(4, 3)", "c": [["", "", "on"], ["", "", "on"], ["", "", "on"], ["", "", "on"]], "pie": ["7.0", "6.0", "5.0"], "ef": ["Lucía", "Marc", "Aisha", "Pau"], "ec": ["ex. 1", "ex. 2", "ex. 3"]}], "t": "Y la tercera: 7, 4, 5 y 4 dan 5."}, {"b": [{"n": "t.mean(axis=0)", "v": [["7.0", "6.0", "5.0"]], "f": "(3,)", "c": [["ok", "ok", "ok"]], "ec": ["ex. 1", "ex. 2", "ex. 3"]}], "t": "Quedan tres números, **uno por examen**. De `(4, 3)` ha desaparecido el 4, y queda `(3,)`."}]}, {"codigo": "t.mean(axis=1)", "pide": [{"b": [{"e": "t", "ef": "alumnos", "ec": "examenes"}], "t": "La misma tabla, de forma `(4, 3)`."}, {"b": [{"e": "t", "ef": "alumnos", "ec": "examenes", "marca": "np.broadcast_to((np.arange(4) == 0)[:, None], t.shape)", "lado": "t.mean(axis=1)", "ladoVer": 1}], "t": "`axis=1` va **hacia el lado**. Aplasta la fila de Lucía: 9, 8 y 7 dan 8."}, {"b": [{"e": "t", "ef": "alumnos", "ec": "examenes", "marca": "np.broadcast_to((np.arange(4) == 1)[:, None], t.shape)", "lado": "t.mean(axis=1)", "ladoVer": 2}], "t": "La de Marc: 6, 5 y 4 dan 5."}, {"b": [{"e": "t", "ef": "alumnos", "ec": "examenes", "marca": "np.broadcast_to((np.arange(4) == 2)[:, None], t.shape)", "lado": "t.mean(axis=1)", "ladoVer": 3}], "t": "La de Aisha: 7, 9 y 5 dan 7."}, {"b": [{"e": "t", "ef": "alumnos", "ec": "examenes", "marca": "np.broadcast_to((np.arange(4) == 3)[:, None], t.shape)", "lado": "t.mean(axis=1)", "ladoVer": 4}], "t": "La de Pau: 6, 2 y 4 dan 4."}, {"b": [{"e": "t.mean(axis=1)", "c": "ok", "ec": "alumnos"}], "t": "Quedan cuatro números, **uno por alumno**. Ha desaparecido el 3, y queda `(4,)`. NumPy lo escribe tumbado, aunque venga de una columna."}], "escenas": [{"b": [{"n": "t", "v": [["9", "8", "7"], ["6", "5", "4"], ["7", "9", "5"], ["6", "2", "4"]], "f": "(4, 3)", "ef": ["Lucía", "Marc", "Aisha", "Pau"], "ec": ["ex. 1", "ex. 2", "ex. 3"]}], "t": "La misma tabla, de forma `(4, 3)`."}, {"b": [{"n": "t", "v": [["9", "8", "7"], ["6", "5", "4"], ["7", "9", "5"], ["6", "2", "4"]], "f": "(4, 3)", "c": [["on", "on", "on"], ["", "", ""], ["", "", ""], ["", "", ""]], "lado": ["8.0", "", "", ""], "ef": ["Lucía", "Marc", "Aisha", "Pau"], "ec": ["ex. 1", "ex. 2", "ex. 3"]}], "t": "`axis=1` va **hacia el lado**. Aplasta la fila de Lucía: 9, 8 y 7 dan 8."}, {"b": [{"n": "t", "v": [["9", "8", "7"], ["6", "5", "4"], ["7", "9", "5"], ["6", "2", "4"]], "f": "(4, 3)", "c": [["", "", ""], ["on", "on", "on"], ["", "", ""], ["", "", ""]], "lado": ["8.0", "5.0", "", ""], "ef": ["Lucía", "Marc", "Aisha", "Pau"], "ec": ["ex. 1", "ex. 2", "ex. 3"]}], "t": "La de Marc: 6, 5 y 4 dan 5."}, {"b": [{"n": "t", "v": [["9", "8", "7"], ["6", "5", "4"], ["7", "9", "5"], ["6", "2", "4"]], "f": "(4, 3)", "c": [["", "", ""], ["", "", ""], ["on", "on", "on"], ["", "", ""]], "lado": ["8.0", "5.0", "7.0", ""], "ef": ["Lucía", "Marc", "Aisha", "Pau"], "ec": ["ex. 1", "ex. 2", "ex. 3"]}], "t": "La de Aisha: 7, 9 y 5 dan 7."}, {"b": [{"n": "t", "v": [["9", "8", "7"], ["6", "5", "4"], ["7", "9", "5"], ["6", "2", "4"]], "f": "(4, 3)", "c": [["", "", ""], ["", "", ""], ["", "", ""], ["on", "on", "on"]], "lado": ["8.0", "5.0", "7.0", "4.0"], "ef": ["Lucía", "Marc", "Aisha", "Pau"], "ec": ["ex. 1", "ex. 2", "ex. 3"]}], "t": "La de Pau: 6, 2 y 4 dan 4."}, {"b": [{"n": "t.mean(axis=1)", "v": [["8.0", "5.0", "7.0", "4.0"]], "f": "(4,)", "c": [["ok", "ok", "ok", "ok"]], "ec": ["Lucía", "Marc", "Aisha", "Pau"]}], "t": "Quedan cuatro números, **uno por alumno**. Ha desaparecido el 3, y queda `(4,)`. NumPy lo escribe tumbado, aunque venga de una columna."}]}, {"codigo": "t.mean()", "pide": [{"b": [{"e": "t", "ef": "alumnos", "ec": "examenes", "c": "k"}], "t": "Sin eje, entran las doce notas."}, {"b": [{"e": "t", "ef": "alumnos", "ec": "examenes", "c": "k"}, "→", {"e": "t.mean()", "c": "ok"}], "t": "Un solo número, el 6. Es la media de todo, y no dice nada de nadie en particular."}], "escenas": [{"b": [{"n": "t", "v": [["9", "8", "7"], ["6", "5", "4"], ["7", "9", "5"], ["6", "2", "4"]], "f": "(4, 3)", "c": [["k", "k", "k"], ["k", "k", "k"], ["k", "k", "k"], ["k", "k", "k"]], "ef": ["Lucía", "Marc", "Aisha", "Pau"], "ec": ["ex. 1", "ex. 2", "ex. 3"]}], "t": "Sin eje, entran las doce notas."}, {"b": [{"n": "t", "v": [["9", "8", "7"], ["6", "5", "4"], ["7", "9", "5"], ["6", "2", "4"]], "f": "(4, 3)", "c": [["k", "k", "k"], ["k", "k", "k"], ["k", "k", "k"], ["k", "k", "k"]], "ef": ["Lucía", "Marc", "Aisha", "Pau"], "ec": ["ex. 1", "ex. 2", "ex. 3"]}, "→", {"n": "t.mean()", "v": [["6.0"]], "f": "un número", "c": [["ok"]]}], "t": "Un solo número, el 6. Es la media de todo, y no dice nada de nadie en particular."}]}]}
```

La segunda parte del Predice es el truco. Antes de escribir el eje, piensa **cuántos números esperas**. Hay cuatro alumnos: si salen tres, te has equivocado de eje.

Vale igual para `sum`, `max`, `min` y casi todas.

### 4 · Una ventana, no una copia

Coges la fila de Lucía para hacer pruebas con ella.

:::{tip} Predice
Cambias la fila que has cogido. ¿Cambia también la tabla?
:::

```{anywidget} ../widgets/rejilla.mjs
{"titulo": "¿Se ha cambiado la tabla?", "etiqueta": "4 · Una ventana", "idea": "El mismo cambio, con y sin `.copy()`.", "programa": "04-ejes", "variantes": [{"nombre": "Tal cual", "codigo": "lucia = t[0]\nlucia[0] = 0", "pide": [{"antes": "lucia = t[0]", "b": [{"e": "t", "ef": "alumnos", "ec": "examenes", "marca": "np.broadcast_to((np.arange(4) == 0)[:, None], t.shape)"}, "→", {"e": "lucia", "c": "k"}], "t": "Coges la fila de Lucía y le pones nombre."}, {"antes": "lucia = t[0]; lucia[0] = 0", "b": [{"e": "t", "ef": "alumnos", "ec": "examenes", "marca": "t == 0"}, "→", {"e": "lucia", "marca": "lucia == 0", "c": "k"}], "t": "Cambias `lucia`, y **ha cambiado también la tabla**. No era otra fila: era una ventana a la misma."}], "escenas": [{"b": [{"n": "t", "v": [["9", "8", "7"], ["6", "5", "4"], ["7", "9", "5"], ["6", "2", "4"]], "f": "(4, 3)", "c": [["on", "on", "on"], ["", "", ""], ["", "", ""], ["", "", ""]], "ef": ["Lucía", "Marc", "Aisha", "Pau"], "ec": ["ex. 1", "ex. 2", "ex. 3"]}, "→", {"n": "lucia", "v": [["9", "8", "7"]], "f": "(3,)", "c": [["k", "k", "k"]]}], "t": "Coges la fila de Lucía y le pones nombre."}, {"b": [{"n": "t", "v": [["0", "8", "7"], ["6", "5", "4"], ["7", "9", "5"], ["6", "2", "4"]], "f": "(4, 3)", "c": [["on", "", ""], ["", "", ""], ["", "", ""], ["", "", ""]], "ef": ["Lucía", "Marc", "Aisha", "Pau"], "ec": ["ex. 1", "ex. 2", "ex. 3"]}, "→", {"n": "lucia", "v": [["0", "8", "7"]], "f": "(3,)", "c": [["on", "k", "k"]]}], "t": "Cambias `lucia`, y **ha cambiado también la tabla**. No era otra fila: era una ventana a la misma."}]}, {"nombre": "Con copia", "codigo": "lucia = t[0].copy()\nlucia[0] = 0", "pide": [{"antes": "lucia = t[0].copy()", "b": [{"e": "t", "ef": "alumnos", "ec": "examenes", "marca": "np.broadcast_to((np.arange(4) == 0)[:, None], t.shape)"}, "→", {"e": "lucia", "c": "k"}], "t": "Ahora pides una copia. Por fuera se ve igual."}, {"antes": "lucia = t[0].copy(); lucia[0] = 0", "b": [{"e": "t", "ef": "alumnos", "ec": "examenes"}, "→", {"e": "lucia", "marca": "lucia == 0", "c": "k"}], "t": "La copia cambia y **la tabla no se entera**."}], "escenas": [{"b": [{"n": "t", "v": [["9", "8", "7"], ["6", "5", "4"], ["7", "9", "5"], ["6", "2", "4"]], "f": "(4, 3)", "c": [["on", "on", "on"], ["", "", ""], ["", "", ""], ["", "", ""]], "ef": ["Lucía", "Marc", "Aisha", "Pau"], "ec": ["ex. 1", "ex. 2", "ex. 3"]}, "→", {"n": "lucia", "v": [["9", "8", "7"]], "f": "(3,)", "c": [["k", "k", "k"]]}], "t": "Ahora pides una copia. Por fuera se ve igual."}, {"b": [{"n": "t", "v": [["9", "8", "7"], ["6", "5", "4"], ["7", "9", "5"], ["6", "2", "4"]], "f": "(4, 3)", "ef": ["Lucía", "Marc", "Aisha", "Pau"], "ec": ["ex. 1", "ex. 2", "ex. 3"]}, "→", {"n": "lucia", "v": [["0", "8", "7"]], "f": "(3,)", "c": [["on", "k", "k"]]}], "t": "La copia cambia y **la tabla no se entera**."}]}]}
```

Un trozo cogido con números y dos puntos es una **vista**: enseña los mismos datos. NumPy lo hace así para no copiar tablas enormes cada vez.

Si vas a cambiar el trozo y quieres guardar la tabla, pide `.copy()`.

### 5 · Cambiar la forma

Los mismos números se pueden colocar de otra manera, si la cuenta sale:

```python
print(np.arange(6).reshape(2, 3))
```

```text
[[0 1 2]
 [3 4 5]]
```

Seis números caben en 2 × 3. En 4 × 2 no, y NumPy lo dice: `cannot reshape array of size 6 into shape (4,2)`.

Y `t.T` cambia filas por columnas: la tabla de `(4, 3)` pasa a `(3, 4)`.

### 6 · Ahora tú

```{anywidget} ../widgets/taller.mjs
{"libreria": "NumPy", "titulo": "Pruébalo tú", "etiqueta": "6 · Taller", "idea": "La tabla se llama `t`. También están `alumnos` y `examenes`, que son listas de nombres.", "programa": "04-ejes", "ejemplos": [{"nombre": "La media de cada alumno", "codigo": "t.mean(axis=1)", "visto": {"numpy": "2.5.5", "valor": {"texto": "array([8., 5., 7., 4.])"}}}, {"nombre": "La mejor nota de cada examen", "codigo": "t.max(axis=0)", "visto": {"numpy": "2.5.5", "valor": {"texto": "array([9, 9, 7])"}}}, {"nombre": "¿Quién saca más media?", "codigo": "alumnos[t.mean(axis=1).argmax()]", "visto": {"numpy": "2.5.5", "valor": {"texto": "'Lucía'"}}}, {"nombre": "Con los nombres al lado", "codigo": "for nombre, media in zip(alumnos, t.mean(axis=1)):\n    print(nombre, media)", "visto": {"numpy": "2.5.5", "dicho": "Lucía 8.0\nMarc 5.0\nAisha 7.0\nPau 4.0\n"}}, {"nombre": "Una fila que no existe", "codigo": "t[4]", "visto": {"numpy": "2.5.5", "error": {"tipo": "IndexError", "texto": "index 4 is out of bounds for axis 0 with size 4", "linea": 1}}}], "datos": "import numpy as np\n\nalumnos = ['Lucía', 'Marc', 'Aisha', 'Pau']\nexamenes = ['ex. 1', 'ex. 2', 'ex. 3']\nt = np.array([[9, 8, 7],\n              [6, 5, 4],\n              [7, 9, 5],\n              [6, 2, 4]])"}
```

::::{div}
:class: afondo
### 7 · Dos maneras de multiplicar

`*` multiplica **casilla a casilla**. El producto de matrices, el de fila por columna, se escribe `@`:

```python
a = np.array([[1, 2], [3, 4]])
b = np.array([[0, 1], [1, 0]])
print(a * b)
print(a @ b)
```

```text
[[0 2]
 [3 0]]
[[2 1]
 [4 3]]
```

En una sola línea sirve para poner pesos. Si los exámenes valen 50, 30 y 20 %, `t @ np.array([0.5, 0.3, 0.2])` da la nota final de cada alumno: 8.3, 5.3, 7.2 y 4.4.

Para que se pueda, el último número de la primera forma tiene que ser igual al primero de la segunda: `(4, 3)` con `(3,)`.

### 8 · Más de dos ejes

Una foto en color es un array de forma `(alto, ancho, 3)`: por cada punto, rojo, verde y azul. La regla no cambia. `foto.mean(axis=2)` hace desaparecer el 3 y deja una foto en gris.

### 9 · ¿Vista o copia?

`x.base` lo dice. Si es `None`, tiene sus propios datos. Si no, mira los de otro:

```python
print(t[0].base is t, t[[0, 1]].base is None)
```

```text
True True
```

Con números y dos puntos sale una vista. Con una lista de posiciones, como `t[[0, 1]]`, o con una condición, sale una copia.
::::

## Conexiones

- Es la misma pregunta que al agrupar: «la media **de cada** alumno» te dice cuántos resultados esperas.
- `(3,)` lleva una coma porque es una tupla de un solo número. No es una fila ni una columna: es una tira.

```{anywidget} ../widgets/hilo.mjs
{"hilos": [{"libro": "matlab", "ruta": "/capitulos/matrices", "texto": "Matrices, contando desde 1, y con el producto de matrices como `*` normal."}, {"libro": "julia", "ruta": "/capitulos/matrices", "texto": "Los ejes se llaman `dims`, y también empiezan en 1."}, {"libro": "r", "ruta": "/capitulos/matrices", "texto": "`rowMeans` y `colMeans`: un nombre para cada dirección."}]}
```

## La grieta

Ya sabes resumir la tabla entera. Pero muchas preguntas no son sobre todos: ¿cuántos han aprobado?, ¿quiénes?

Hacer un `if` por alumno sería volver al bucle. Es el [capítulo 5](05-mascaras.md).

## Ejercicios

1. **Con el dedo.** En la tabla `t`, ¿qué son `t[0, 0]`, `t[3]` y `t[:, 2]`?

2. **¿Qué eje?** Quieres la nota más alta de cada examen. ¿Qué escribes, y cuántos números salen?

3. **Solo mirando la forma.** Una tabla tiene la temperatura de 365 días, por filas, en 5 ciudades, por columnas. ¿Qué forma tiene `temp.mean(axis=0)`? ¿Y qué significa?

4. **¿Dónde está el fallo?** Alguien guarda `original = t` para tener una copia de seguridad, y después cambia `t[0, 0] = 10`. ¿Qué hay en `original`?

5. **La que no cabe.** Tienes 24 números. ¿Cuáles funcionan: `reshape(4, 6)`, `reshape(5, 5)`, `reshape(2, 3, 4)`?

::::{div}
:class: afondo
6. **Los pesos.** Los exámenes valen 20, 30 y 50 %. Escribe la nota final con `@` y calcula a mano la de Pau.

7. **Deja que calcule él.** `np.arange(12).reshape(3, -1)` funciona. ¿Qué forma sale? ¿Qué quiere decir el −1?
::::

## Solucionario

1. Un 9, el primer examen de Lucía. Las notas de Pau: 6, 2 y 4. El tercer examen de todos: 7, 4, 5 y 4.

2. `t.max(axis=0)`. Salen tres: 9, 9 y 7.

3. `(5,)`: la temperatura media del año en cada ciudad. Han desaparecido los días.

4. También un 10. `original = t` no copia nada, solo pone otro nombre a la misma tabla. Tenía que ser `t.copy()`.

5. La primera y la última, porque 4 × 6 y 2 × 3 × 4 son 24. La de 5 × 5 pide 25.

::::{div}
:class: afondo
6. `t @ np.array([0.2, 0.3, 0.5])`. La de Pau: $6 \cdot 0.2 + 2 \cdot 0.3 + 4 \cdot 0.5 = 3.8$.

7. `(3, 4)`. El −1 quiere decir «pon tú lo que falta». Son 12 números en 3 filas, así que 4 por fila.
::::
