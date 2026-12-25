---
title: "Formas que encajan"
subtitle: ¿Por qué puedo restar una fila a una tabla?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

:::{note} Comprobado el 26 de diciembre de 2026
Los resultados salen de NumPy 2.5.5. El taller usa NumPy 2.4.6, que es la que hay para el navegador. Los números son los mismos en las dos.
:::

:::{note} Este capítulo es entero «A fondo»
Si vas por la ruta base, puedes pasar al siguiente. Quédate con una idea: si NumPy dice `could not be broadcast together`, las formas no encajan. Mira `shape`.
:::

## Punto de partida

Tienes un sello de tinta y una hoja con cuatro renglones. No necesitas cuatro sellos: **estampas el mismo cuatro veces**.

Pero el sello tiene que ser tan ancho como el renglón. Si no, no cuadra.

## La pregunta

Quieres saber si cada alumno está por encima o por debajo de la media de cada examen. La tabla es de `(4, 3)`, y las medias son tres números.

¿Cómo se resta una tira a una tabla?

## La idea

NumPy **estira** la pieza pequeña hasta que las formas coinciden. En inglés se llama *broadcasting*. Tiene dos reglas:

| Regla | Qué quiere decir |
|---|---|
| Se comparan por la derecha | Se escriben las dos formas pegadas a la derecha. Donde falta un número, se pone un 1 |
| Dos números encajan si son iguales, o si uno es 1 | El que es 1 se estira hasta el otro |

Si alguna pareja no encaja, hay error.

## Construcción

### 1 · Primero, a mano

Con bucles harían falta dos, uno dentro del otro:

```python
medias = [7, 6, 5]
resta = []
for fila in [[9, 8, 7], [6, 5, 4], [7, 9, 5], [6, 2, 4]]:
    resta.append([nota - media for nota, media in zip(fila, medias)])
print(resta)
```

```text
[[2, 2, 2], [-1, -1, -1], [0, 3, 0], [-1, -4, -1]]
```

La lista `medias` se ha usado cuatro veces, una por fila. Ese es el sello.

### 2 · Estirar

:::{tip} Predice
La tabla es `(4, 3)`. ¿Con cuáles encaja: `(3,)`, `(4,)`, `(4, 1)`?
:::

```{anywidget} ../widgets/rejilla.mjs
{"titulo": "¿Encaja?", "etiqueta": "2 · Estirar", "idea": "Cuatro casos. Mira primero las formas e intenta adivinar cuál falla.", "programa": "04-ejes", "variantes": [{"nombre": "La media de cada examen", "codigo": "t - t.mean(axis=0)", "pide": [{"b": [{"e": "t"}, "−", {"e": "t.mean(axis=0)", "c": "k"}], "t": "Una tabla de `(4, 3)` y una tira de `(3,)`. Quieres restar a cada columna su media."}, {"b": [{"letra": 1, "n": "Las formas, por la derecha", "e": [["4", "3"], ["", "3"], ["✓", "✓"]], "ef": ["t", "la otra", ""]}], "t": "Se ponen una debajo de otra, **pegadas a la derecha**. 3 y 3 son iguales. A la izquierda no hay nada, y donde no hay nada, cabe."}, {"b": [{"e": "t"}, "−", {"e": "t.mean(axis=0)", "como": "t", "c": "k"}], "t": "La tira se **repite hacia abajo**, una vez por fila. Las casillas de puntos no existen: NumPy solo hace como si estuvieran."}, {"b": [{"e": "t"}, "−", {"e": "t.mean(axis=0)", "como": "t", "c": "k"}, "=", {"e": "t - t.mean(axis=0)", "c": "ok"}], "t": "Cada nota, comparada con la media de **su** examen. Marc, por ejemplo, va un punto por debajo en los tres."}], "escenas": [{"b": [{"n": "t", "v": [["9", "8", "7"], ["6", "5", "4"], ["7", "9", "5"], ["6", "2", "4"]], "f": "(4, 3)"}, "−", {"n": "t.mean(axis=0)", "v": [["7.0", "6.0", "5.0"]], "f": "(3,)", "c": [["k", "k", "k"]]}], "t": "Una tabla de `(4, 3)` y una tira de `(3,)`. Quieres restar a cada columna su media."}, {"b": [{"n": "Las formas, por la derecha", "v": [["4", "3"], ["", "3"], ["✓", "✓"]], "ef": ["t", "la otra", ""]}], "t": "Se ponen una debajo de otra, **pegadas a la derecha**. 3 y 3 son iguales. A la izquierda no hay nada, y donde no hay nada, cabe."}, {"b": [{"n": "t", "v": [["9", "8", "7"], ["6", "5", "4"], ["7", "9", "5"], ["6", "2", "4"]], "f": "(4, 3)"}, "−", {"n": "t.mean(axis=0)", "v": [["7.0", "6.0", "5.0"], ["7.0", "6.0", "5.0"], ["7.0", "6.0", "5.0"], ["7.0", "6.0", "5.0"]], "f": "(3,)", "c": [["k", "k", "k"], ["fan", "fan", "fan"], ["fan", "fan", "fan"], ["fan", "fan", "fan"]]}], "t": "La tira se **repite hacia abajo**, una vez por fila. Las casillas de puntos no existen: NumPy solo hace como si estuvieran."}, {"b": [{"n": "t", "v": [["9", "8", "7"], ["6", "5", "4"], ["7", "9", "5"], ["6", "2", "4"]], "f": "(4, 3)"}, "−", {"n": "t.mean(axis=0)", "v": [["7.0", "6.0", "5.0"], ["7.0", "6.0", "5.0"], ["7.0", "6.0", "5.0"], ["7.0", "6.0", "5.0"]], "f": "(3,)", "c": [["k", "k", "k"], ["fan", "fan", "fan"], ["fan", "fan", "fan"], ["fan", "fan", "fan"]]}, "=", {"n": "t - t.mean(axis=0)", "v": [["2.0", "2.0", "2.0"], ["-1.0", "-1.0", "-1.0"], ["0.0", "3.0", "0.0"], ["-1.0", "-4.0", "-1.0"]], "f": "(4, 3)", "c": [["ok", "ok", "ok"], ["ok", "ok", "ok"], ["ok", "ok", "ok"], ["ok", "ok", "ok"]]}], "t": "Cada nota, comparada con la media de **su** examen. Marc, por ejemplo, va un punto por debajo en los tres."}]}, {"nombre": "La media de cada alumno", "codigo": "t - t.mean(axis=1)", "pide": [{"b": [{"e": "t"}, "−", {"e": "t.mean(axis=1)", "c": "k"}], "t": "Ahora, la media de cada alumno. Hay cuatro, así que es una tira de `(4,)`."}, {"b": [{"letra": 1, "n": "Las formas, por la derecha", "e": [["4", "3"], ["", "4"], ["✓", "✗"]], "ef": ["t", "la otra", ""]}], "t": "Pegadas a la derecha, el 3 queda encima del 4. No son iguales y ninguno es 1."}, {"b": [{"e": "t"}, "−", {"e": "t.mean(axis=1)", "c": "mal"}, {"error": "t - t.mean(axis=1)"}], "t": "**No encaja.** Tú sabes que esos cuatro números van con las cuatro filas. NumPy solo ve las formas."}], "escenas": [{"b": [{"n": "t", "v": [["9", "8", "7"], ["6", "5", "4"], ["7", "9", "5"], ["6", "2", "4"]], "f": "(4, 3)"}, "−", {"n": "t.mean(axis=1)", "v": [["8.0", "5.0", "7.0", "4.0"]], "f": "(4,)", "c": [["k", "k", "k", "k"]]}], "t": "Ahora, la media de cada alumno. Hay cuatro, así que es una tira de `(4,)`."}, {"b": [{"n": "Las formas, por la derecha", "v": [["4", "3"], ["", "4"], ["✓", "✗"]], "ef": ["t", "la otra", ""]}], "t": "Pegadas a la derecha, el 3 queda encima del 4. No son iguales y ninguno es 1."}, {"b": [{"n": "t", "v": [["9", "8", "7"], ["6", "5", "4"], ["7", "9", "5"], ["6", "2", "4"]], "f": "(4, 3)"}, "−", {"n": "t.mean(axis=1)", "v": [["8.0", "5.0", "7.0", "4.0"]], "f": "(4,)", "c": [["mal", "mal", "mal", "mal"]]}], "error": "ValueError: operands could not be broadcast together with shapes (4,3) (4,)", "t": "**No encaja.** Tú sabes que esos cuatro números van con las cuatro filas. NumPy solo ve las formas."}]}, {"nombre": "…de pie", "codigo": "t - t.mean(axis=1)[:, None]", "pide": [{"b": [{"e": "t"}, "−", {"e": "t.mean(axis=1)[:, None]", "c": "k"}], "t": "`[:, None]` pone la tira de pie. Los mismos cuatro números, ahora con forma `(4, 1)`."}, {"b": [{"letra": 1, "n": "Las formas, por la derecha", "e": [["4", "3"], ["4", "1"], ["✓", "✓"]], "ef": ["t", "la otra", ""]}], "t": "4 y 4 son iguales. Y un **1 encaja con cualquiera**: es el que se deja estirar."}, {"b": [{"e": "t"}, "−", {"e": "t.mean(axis=1)[:, None]", "como": "t", "c": "k"}], "t": "Se repite hacia el lado, una vez por columna."}, {"b": [{"e": "t"}, "−", {"e": "t.mean(axis=1)[:, None]", "n": "las medias", "como": "t", "c": "k"}, "=", {"e": "t - t.mean(axis=1)[:, None]", "n": "resultado", "c": "ok"}], "t": "Cada nota, comparada con la media de **su** alumno. Pau hizo dos puntos más de lo suyo en el primero, y dos menos en el segundo."}], "escenas": [{"b": [{"n": "t", "v": [["9", "8", "7"], ["6", "5", "4"], ["7", "9", "5"], ["6", "2", "4"]], "f": "(4, 3)"}, "−", {"n": "t.mean(axis=1)[:, None]", "v": [["8.0"], ["5.0"], ["7.0"], ["4.0"]], "f": "(4, 1)", "c": [["k"], ["k"], ["k"], ["k"]]}], "t": "`[:, None]` pone la tira de pie. Los mismos cuatro números, ahora con forma `(4, 1)`."}, {"b": [{"n": "Las formas, por la derecha", "v": [["4", "3"], ["4", "1"], ["✓", "✓"]], "ef": ["t", "la otra", ""]}], "t": "4 y 4 son iguales. Y un **1 encaja con cualquiera**: es el que se deja estirar."}, {"b": [{"n": "t", "v": [["9", "8", "7"], ["6", "5", "4"], ["7", "9", "5"], ["6", "2", "4"]], "f": "(4, 3)"}, "−", {"n": "t.mean(axis=1)[:, None]", "v": [["8.0", "8.0", "8.0"], ["5.0", "5.0", "5.0"], ["7.0", "7.0", "7.0"], ["4.0", "4.0", "4.0"]], "f": "(4, 1)", "c": [["k", "fan", "fan"], ["k", "fan", "fan"], ["k", "fan", "fan"], ["k", "fan", "fan"]]}], "t": "Se repite hacia el lado, una vez por columna."}, {"b": [{"n": "t", "v": [["9", "8", "7"], ["6", "5", "4"], ["7", "9", "5"], ["6", "2", "4"]], "f": "(4, 3)"}, "−", {"n": "las medias", "v": [["8.0", "8.0", "8.0"], ["5.0", "5.0", "5.0"], ["7.0", "7.0", "7.0"], ["4.0", "4.0", "4.0"]], "f": "(4, 1)", "c": [["k", "fan", "fan"], ["k", "fan", "fan"], ["k", "fan", "fan"], ["k", "fan", "fan"]]}, "=", {"n": "resultado", "v": [["1.0", "0.0", "-1.0"], ["1.0", "0.0", "-1.0"], ["0.0", "2.0", "-2.0"], ["2.0", "-2.0", "0.0"]], "f": "(4, 3)", "c": [["ok", "ok", "ok"], ["ok", "ok", "ok"], ["ok", "ok", "ok"], ["ok", "ok", "ok"]]}], "t": "Cada nota, comparada con la media de **su** alumno. Pau hizo dos puntos más de lo suyo en el primero, y dos menos en el segundo."}]}, {"nombre": "Las tablas de multiplicar", "codigo": "x = np.array([1, 2, 3])\ny = np.array([1, 2, 3, 4])\nx[:, None] * y", "pide": [{"antes": "x = np.array([1, 2, 3]); y = np.array([1, 2, 3, 4])", "b": [{"e": "x[:, None]", "c": "k"}, "×", {"e": "y", "c": "k"}], "t": "Una columna de `(3, 1)` y una tira de `(4,)`. No tienen ni un número igual."}, {"b": [{"letra": 1, "n": "Las formas, por la derecha", "e": [["3", "1"], ["", "4"], ["✓", "✓"]], "ef": ["x[:, None]", "y", ""]}], "t": "El 1 se estira hasta 4. Y donde no hay nada, se estira hasta 3."}, {"antes": "x = np.array([1, 2, 3]); y = np.array([1, 2, 3, 4])", "b": [{"e": "x[:, None]", "como": "x[:, None] * y", "c": "k"}, "×", {"e": "y", "como": "x[:, None] * y", "c": "k"}], "t": "Esta vez se estiran **las dos**."}, {"antes": "x = np.array([1, 2, 3]); y = np.array([1, 2, 3, 4])", "b": [{"e": "x[:, None]", "como": "x[:, None] * y", "c": "k", "n": "x"}, "×", {"e": "y", "como": "x[:, None] * y", "c": "k"}, "=", {"e": "x[:, None] * y", "n": "resultado", "c": "ok"}], "t": "Todos con todos, sin ningún bucle. Con dos bucles, uno dentro del otro, saldría lo mismo."}], "escenas": [{"b": [{"n": "x[:, None]", "v": [["1"], ["2"], ["3"]], "f": "(3, 1)", "c": [["k"], ["k"], ["k"]]}, "×", {"n": "y", "v": [["1", "2", "3", "4"]], "f": "(4,)", "c": [["k", "k", "k", "k"]]}], "t": "Una columna de `(3, 1)` y una tira de `(4,)`. No tienen ni un número igual."}, {"b": [{"n": "Las formas, por la derecha", "v": [["3", "1"], ["", "4"], ["✓", "✓"]], "ef": ["x[:, None]", "y", ""]}], "t": "El 1 se estira hasta 4. Y donde no hay nada, se estira hasta 3."}, {"b": [{"n": "x[:, None]", "v": [["1", "1", "1", "1"], ["2", "2", "2", "2"], ["3", "3", "3", "3"]], "f": "(3, 1)", "c": [["k", "fan", "fan", "fan"], ["k", "fan", "fan", "fan"], ["k", "fan", "fan", "fan"]]}, "×", {"n": "y", "v": [["1", "2", "3", "4"], ["1", "2", "3", "4"], ["1", "2", "3", "4"]], "f": "(4,)", "c": [["k", "k", "k", "k"], ["fan", "fan", "fan", "fan"], ["fan", "fan", "fan", "fan"]]}], "t": "Esta vez se estiran **las dos**."}, {"b": [{"n": "x", "v": [["1", "1", "1", "1"], ["2", "2", "2", "2"], ["3", "3", "3", "3"]], "f": "(3, 1)", "c": [["k", "fan", "fan", "fan"], ["k", "fan", "fan", "fan"], ["k", "fan", "fan", "fan"]]}, "×", {"n": "y", "v": [["1", "2", "3", "4"], ["1", "2", "3", "4"], ["1", "2", "3", "4"]], "f": "(4,)", "c": [["k", "k", "k", "k"], ["fan", "fan", "fan", "fan"], ["fan", "fan", "fan", "fan"]]}, "=", {"n": "resultado", "v": [["1", "2", "3", "4"], ["2", "4", "6", "8"], ["3", "6", "9", "12"]], "f": "(3, 4)", "c": [["ok", "ok", "ok", "ok"], ["ok", "ok", "ok", "ok"], ["ok", "ok", "ok", "ok"]]}], "t": "Todos con todos, sin ningún bucle. Con dos bucles, uno dentro del otro, saldría lo mismo."}]}]}
```

Escribe siempre las dos formas, una encima de otra. Con lápiz se tarda cinco segundos:

```text
(4, 3)      (4, 3)      (4, 3)
   (3,)        (4,)     (4, 1)
 sí          no          sí
```

### 3 · Poner una tira de pie

Hay dos maneras, y dan lo mismo:

| Escribes | Cuándo |
|---|---|
| `medias[:, None]` | Ya tienes la tira |
| `t.mean(axis=1, keepdims=True)` | Vas a calcularla ahora |

La segunda se lee mejor. Dice: resume, pero no me quites el eje.

### 4 · La trampa: cuando encaja por casualidad

El error es una suerte, porque te enteras. Lo malo es esto:

:::{tip} Predice
Con una tabla de 4 por 4, `c - c.mean(axis=1)` no da error. ¿Estará bien?
:::

```{anywidget} ../widgets/rejilla.mjs
{"titulo": "Encaja, y está mal", "etiqueta": "4 · La trampa", "idea": "Una tabla cuadrada, de 4 por 4. A cada fila le quieres quitar su media: así, cada fila debería sumar 0.", "programa": "04-ejes", "variantes": [{"nombre": "Sin ponerla de pie", "codigo": "c - c.mean(axis=1)", "pide": [{"antes": "c = np.arange(16).reshape(4, 4)", "b": [{"e": "c"}, "−", {"e": "c.mean(axis=1)", "c": "k"}], "t": "Cuatro filas y cuatro columnas. La tira de medias es `(4,)`, y 4 encaja con 4."}, {"antes": "c = np.arange(16).reshape(4, 4)", "b": [{"e": "c"}, "−", {"e": "c.mean(axis=1)", "como": "c", "c": "k"}], "t": "Se repite hacia abajo, como siempre. Pero cada media ha caído en **una columna**, y no en su fila."}, {"antes": "c = np.arange(16).reshape(4, 4)", "b": [{"e": "c - c.mean(axis=1)", "c": "mal", "lado": "(c - c.mean(axis=1)).sum(axis=1)"}], "t": "No hay error, y el resultado no vale. Lo delata la comprobación: a la derecha, la suma de cada fila **no da 0**."}], "escenas": [{"b": [{"n": "c", "v": [["0", "1", "2", "3"], ["4", "5", "6", "7"], ["8", "9", "10", "11"], ["12", "13", "14", "15"]], "f": "(4, 4)"}, "−", {"n": "c.mean(axis=1)", "v": [["1.5", "5.5", "9.5", "13.5"]], "f": "(4,)", "c": [["k", "k", "k", "k"]]}], "t": "Cuatro filas y cuatro columnas. La tira de medias es `(4,)`, y 4 encaja con 4."}, {"b": [{"n": "c", "v": [["0", "1", "2", "3"], ["4", "5", "6", "7"], ["8", "9", "10", "11"], ["12", "13", "14", "15"]], "f": "(4, 4)"}, "−", {"n": "c.mean(axis=1)", "v": [["1.5", "5.5", "9.5", "13.5"], ["1.5", "5.5", "9.5", "13.5"], ["1.5", "5.5", "9.5", "13.5"], ["1.5", "5.5", "9.5", "13.5"]], "f": "(4,)", "c": [["k", "k", "k", "k"], ["fan", "fan", "fan", "fan"], ["fan", "fan", "fan", "fan"], ["fan", "fan", "fan", "fan"]]}], "t": "Se repite hacia abajo, como siempre. Pero cada media ha caído en **una columna**, y no en su fila."}, {"b": [{"n": "c - c.mean(axis=1)", "v": [["-1.5", "-4.5", "-7.5", "-10.5"], ["2.5", "-0.5", "-3.5", "-6.5"], ["6.5", "3.5", "0.5", "-2.5"], ["10.5", "7.5", "4.5", "1.5"]], "f": "(4, 4)", "c": [["mal", "mal", "mal", "mal"], ["mal", "mal", "mal", "mal"], ["mal", "mal", "mal", "mal"], ["mal", "mal", "mal", "mal"]], "lado": ["-24.0", "-8.0", "8.0", "24.0"]}], "t": "No hay error, y el resultado no vale. Lo delata la comprobación: a la derecha, la suma de cada fila **no da 0**."}]}, {"nombre": "De pie", "codigo": "c - c.mean(axis=1, keepdims=True)", "pide": [{"antes": "c = np.arange(16).reshape(4, 4)", "b": [{"e": "c"}, "−", {"e": "c.mean(axis=1, keepdims=True)", "n": "las medias", "c": "k"}], "t": "`keepdims=True` no quita el eje: lo deja en 1. La forma es `(4, 1)`, ya de pie."}, {"antes": "c = np.arange(16).reshape(4, 4)", "b": [{"e": "c"}, "−", {"e": "c.mean(axis=1, keepdims=True)", "n": "las medias", "como": "c", "c": "k"}], "t": "Ahora cada media se repite a lo largo de **su fila**."}, {"antes": "c = np.arange(16).reshape(4, 4)", "b": [{"e": "c - c.mean(axis=1, keepdims=True)", "n": "resultado", "c": "ok", "lado": "(c - c.mean(axis=1, keepdims=True)).sum(axis=1)"}], "t": "Cada fila suma 0. Esta sí."}], "escenas": [{"b": [{"n": "c", "v": [["0", "1", "2", "3"], ["4", "5", "6", "7"], ["8", "9", "10", "11"], ["12", "13", "14", "15"]], "f": "(4, 4)"}, "−", {"n": "las medias", "v": [["1.5"], ["5.5"], ["9.5"], ["13.5"]], "f": "(4, 1)", "c": [["k"], ["k"], ["k"], ["k"]]}], "t": "`keepdims=True` no quita el eje: lo deja en 1. La forma es `(4, 1)`, ya de pie."}, {"b": [{"n": "c", "v": [["0", "1", "2", "3"], ["4", "5", "6", "7"], ["8", "9", "10", "11"], ["12", "13", "14", "15"]], "f": "(4, 4)"}, "−", {"n": "las medias", "v": [["1.5", "1.5", "1.5", "1.5"], ["5.5", "5.5", "5.5", "5.5"], ["9.5", "9.5", "9.5", "9.5"], ["13.5", "13.5", "13.5", "13.5"]], "f": "(4, 1)", "c": [["k", "fan", "fan", "fan"], ["k", "fan", "fan", "fan"], ["k", "fan", "fan", "fan"], ["k", "fan", "fan", "fan"]]}], "t": "Ahora cada media se repite a lo largo de **su fila**."}, {"b": [{"n": "resultado", "v": [["-1.5", "-0.5", "0.5", "1.5"], ["-1.5", "-0.5", "0.5", "1.5"], ["-1.5", "-0.5", "0.5", "1.5"], ["-1.5", "-0.5", "0.5", "1.5"]], "f": "(4, 4)", "c": [["ok", "ok", "ok", "ok"], ["ok", "ok", "ok", "ok"], ["ok", "ok", "ok", "ok"], ["ok", "ok", "ok", "ok"]], "lado": ["0.0", "0.0", "0.0", "0.0"]}], "t": "Cada fila suma 0. Esta sí."}]}]}
```

Si la tabla es cuadrada, las dos direcciones encajan, y NumPy no puede saber cuál querías. **Pon siempre `keepdims=True`** cuando vayas a operar con la misma tabla.

Y comprueba con algo que ya sepas. Al quitar la media, cada fila tiene que sumar 0.

### 5 · Ahora tú

```{anywidget} ../widgets/taller.mjs
{"libreria": "NumPy", "titulo": "Pruébalo tú", "etiqueta": "5 · Taller", "idea": "Están `t`, `alumnos` y `examenes`. Antes de ejecutar, escribe las formas en un papel.", "programa": "04-ejes", "ejemplos": [{"nombre": "Cada nota y la media de su examen", "codigo": "t - t.mean(axis=0)", "visto": {"numpy": "2.5.5", "valor": {"texto": "array([[ 2.,  2.,  2.],\n       [-1., -1., -1.],\n       [ 0.,  3.,  0.],\n       [-1., -4., -1.]])"}}}, {"nombre": "Cada nota y la media de su alumno", "codigo": "t - t.mean(axis=1, keepdims=True)", "visto": {"numpy": "2.5.5", "valor": {"texto": "array([[ 1.,  0., -1.],\n       [ 1.,  0., -1.],\n       [ 0.,  2., -2.],\n       [ 2., -2.,  0.]])"}}}, {"nombre": "Con la desviación", "codigo": "((t - t.mean(axis=0)) / t.std(axis=0)).round(2)", "visto": {"numpy": "2.5.5", "valor": {"texto": "array([[ 1.63,  0.73,  1.63],\n       [-0.82, -0.37, -0.82],\n       [ 0.  ,  1.1 ,  0.  ],\n       [-0.82, -1.46, -0.82]])"}}}, {"nombre": "Distancias entre ciudades de una carretera", "codigo": "km = np.array([0, 40, 100, 180])\nabs(km[:, None] - km)", "visto": {"numpy": "2.5.5", "valor": {"texto": "array([[  0,  40, 100, 180],\n       [ 40,   0,  60, 140],\n       [100,  60,   0,  80],\n       [180, 140,  80,   0]])"}}}, {"nombre": "El que no encaja", "codigo": "t - t.mean(axis=1)", "visto": {"numpy": "2.5.5", "error": {"tipo": "ValueError", "texto": "operands could not be broadcast together with shapes (4,3) (4,)", "linea": 1}}}], "datos": "import numpy as np\n\nalumnos = ['Lucía', 'Marc', 'Aisha', 'Pau']\nexamenes = ['ex. 1', 'ex. 2', 'ex. 3']\nt = np.array([[9, 8, 7],\n              [6, 5, 4],\n              [7, 9, 5],\n              [6, 2, 4]])"}
```

### 6 · No se copia nada

Las casillas de puntos del visualizador no existen. NumPy vuelve a leer las mismas cada vez que las necesita, así que estirar no gasta memoria.

El resultado sí ocupa. Con `x[:, None] * y`, si los dos tienen 100 000 números, salen **diez mil millones** de casillas. Son 80 GB, y tu ordenador no puede. Todos con todos crece muy deprisa.

## Conexiones

- $t_{ij} - m_j$ dice lo mismo: a cada fila $i$ le quitas la misma $m$, columna a columna. El índice que falta es el que se estira.
- Quitar la media y dividir por la desviación se llama tipificar. Es el primer paso de muchos métodos de estadística y de aprendizaje automático.

```{anywidget} ../widgets/hilo.mjs
{"hilos": [{"libro": "julia", "ruta": "/capitulos/vectores", "texto": "En Julia hay que pedirlo, con un punto: `.+`. Así no pasa sin querer."}, {"libro": "matlab", "ruta": "/capitulos/vectorizar", "texto": "La misma expansión, con filas y columnas que siempre tienen dos ejes."}]}
```

## La grieta

Ya calculas con tablas enteras. Pero NumPy no sabe que la primera fila es de Lucía. Los nombres van en una lista aparte, y si ordenas la tabla, se descolocan.

Hace falta una tabla que **lleve los nombres puestos**. Es pandas, en el [capítulo 7](07-la-tabla.md).

## Ejercicios

1. **¿Encajan?** Di si se puede, y qué forma sale: `(5, 2)` con `(2,)`, `(5, 2)` con `(5,)`, `(5, 1)` con `(1, 3)`, `(2, 3, 4)` con `(3, 1)`.

2. **El reparto.** En la tabla `t`, ¿qué parte de los puntos de cada alumno viene de cada examen? Cada fila tiene que sumar 1.

3. **¿Dónde está el fallo?** Una tabla de 12 meses por 12 tiendas. Alguien calcula `ventas / ventas.sum(axis=1)` para que cada mes sume 1. No da error. ¿Está bien?

4. **La distancia.** Con `km = np.array([0, 40, 100, 180])`, escribe la tabla de distancias entre todas las ciudades. ¿Qué hay en la diagonal, y por qué?

5. **Cuánto ocupa.** Restas todos con todos en un array de 10 000 números. Cada casilla son 8 bytes. ¿Cuánta memoria pide el resultado?

6. **Sin calcular.** `a` es `(3,)`. ¿Qué formas tienen `a[:, None]`, `a[None, :]` y `a[:, None] + a[None, :]`?

## Solucionario

1. Sí, `(5, 2)`. No: por la derecha quedan 2 y 5. Sí, `(5, 3)`, y se estiran las dos. Sí, `(2, 3, 4)`.

2. `t / t.sum(axis=1, keepdims=True)`. Se comprueba con `.sum(axis=1)`, que da cuatro unos.

3. No. Los meses están en las filas, y sin `keepdims` cada total cae en una columna. Encaja porque la tabla es cuadrada. Es `ventas / ventas.sum(axis=1, keepdims=True)`.

4. `abs(km[:, None] - km)`. En la diagonal hay ceros: es la distancia de cada ciudad a ella misma.

5. 10 000 × 10 000 son cien millones de casillas. Por 8 bytes, 800 MB.

6. `(3, 1)`, `(1, 3)` y `(3, 3)`.
