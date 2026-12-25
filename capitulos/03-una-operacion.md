---
title: "Una operación para todos"
subtitle: ¿Dónde está el bucle?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

:::{note} Comprobado el 26 de diciembre de 2026
Los resultados salen de NumPy 2.5.5. El taller usa NumPy 2.4.6, que es la que hay para el navegador. Los números son los mismos en las dos.
:::

## Punto de partida

Haces galletas. Puedes meterlas en el horno de una en una: abrir, poner, cerrar, esperar.

O puedes llenar **la bandeja** y meterla una vez.

## La pregunta

Quieres subir medio punto a todas las notas de una clase. Con una lista escribes un bucle. Con NumPy escribes `notas + 0.5`, y ya está.

Alguien tiene que recorrer las notas. ¿Quién?

## La idea

La pieza de NumPy se llama **array**: una fila de casillas, todas del mismo tipo. Las operaciones se le hacen al array entero.

| | Lista de Python | Array de NumPy |
|---|---|---|
| Qué guarda | Cualquier cosa, mezclada | Todo del mismo tipo |
| `* 2` | La repite | Multiplica cada número |
| Para operar | Un bucle | Una línea |
| Para qué | Guardar cosas | Hacer cuentas |

NumPy es la base de casi todo lo que viene. pandas, los gráficos y el aprendizaje automático trabajan con arrays.

## Construcción

### 1 · Primero, a mano

```python
notas = [8.5, 6.0, 9.2, 4.8, 7.1, 5.5, 6.7]
subidas = []
for n in notas:
    subidas.append(n + 0.5)
print(subidas)
```

```text
[9.0, 6.5, 9.7, 5.3, 7.6, 6.0, 7.2]
```

Va bien. Pero cinco líneas para decir «medio punto más» son muchas, y casi todas hablan del bucle, no de las notas.

### 2 · La bandeja entera

NumPy se importa casi siempre con el nombre corto `np`. Un array se crea a partir de una lista:

```python
import numpy as np
notas = np.array([8.5, 6.0, 9.2, 4.8, 7.1, 5.5, 6.7])
```

:::{tip} Predice
Escribes `notas + 0.5`. ¿Sale un número, siete números o un error?
:::

```{anywidget} ../widgets/rejilla.mjs
{"titulo": "Todas a la vez", "etiqueta": "2 · La bandeja", "idea": "Primero, medio punto más para todos. Después, dos arrays con sus pesos.", "programa": "03-notas", "variantes": [{"nombre": "Medio punto más", "codigo": "notas + 0.5", "pide": [{"col": 1, "b": [{"e": "notas"}], "t": "Siete notas en un array. Una sola pieza, con siete casillas iguales."}, {"col": 1, "b": [{"e": "notas"}, "+", {"e": "0.5", "como": "notas"}], "t": "Solo has escrito un `0.5`. NumPy hace como si estuviera **repetido en cada casilla**."}, {"col": 1, "b": [{"e": "notas"}, "+", {"e": "0.5", "como": "notas"}, "=", {"e": "notas + 0.5", "c": "ok"}], "t": "Cada casilla con la suya. Sale un array nuevo, y `notas` sigue como estaba."}], "escenas": [{"b": [{"n": "notas", "v": [["8.5", "6.0", "9.2", "4.8", "7.1", "5.5", "6.7"]], "f": "(7,)"}], "col": 1, "t": "Siete notas en un array. Una sola pieza, con siete casillas iguales."}, {"b": [{"n": "notas", "v": [["8.5", "6.0", "9.2", "4.8", "7.1", "5.5", "6.7"]], "f": "(7,)"}, "+", {"n": "0.5", "v": [["0.5", "0.5", "0.5", "0.5", "0.5", "0.5", "0.5"]], "f": "un número", "c": [["", "fan", "fan", "fan", "fan", "fan", "fan"]]}], "col": 1, "t": "Solo has escrito un `0.5`. NumPy hace como si estuviera **repetido en cada casilla**."}, {"b": [{"n": "notas", "v": [["8.5", "6.0", "9.2", "4.8", "7.1", "5.5", "6.7"]], "f": "(7,)"}, "+", {"n": "0.5", "v": [["0.5", "0.5", "0.5", "0.5", "0.5", "0.5", "0.5"]], "f": "un número", "c": [["", "fan", "fan", "fan", "fan", "fan", "fan"]]}, "=", {"n": "notas + 0.5", "v": [["9.0", "6.5", "9.7", "5.3", "7.6", "6.0", "7.2"]], "f": "(7,)", "c": [["ok", "ok", "ok", "ok", "ok", "ok", "ok"]]}], "col": 1, "t": "Cada casilla con la suya. Sale un array nuevo, y `notas` sigue como estaba."}]}, {"nombre": "Examen y trabajo", "codigo": "examen * 0.7 + trabajo * 0.3", "pide": [{"col": 1, "b": [{"e": "examen"}, {"e": "trabajo"}], "t": "Cuatro alumnos. La primera casilla de cada array es de la misma persona."}, {"col": 1, "b": [{"e": "examen"}, "×", {"e": "0.7", "como": "examen"}, "=", {"e": "examen * 0.7", "c": "k"}], "t": "Primero, el examen, que pesa un 70 %."}, {"col": 1, "b": [{"e": "trabajo"}, "×", {"e": "0.3", "como": "trabajo"}, "=", {"e": "trabajo * 0.3", "c": "k"}], "t": "Después, el trabajo, que pesa un 30 %."}, {"col": 1, "b": [{"e": "examen * 0.7", "c": "k"}, "+", {"e": "trabajo * 0.3", "c": "k"}, "=", {"e": "examen * 0.7 + trabajo * 0.3", "n": "final", "c": "ok"}], "t": "Y se suman por parejas: la primera con la primera, la segunda con la segunda. **Se escribe como en la pizarra.**"}], "escenas": [{"b": [{"n": "examen", "v": [["8.0", "6.0", "9.0", "5.0"]], "f": "(4,)"}, {"n": "trabajo", "v": [["9.0", "7.0", "6.0", "10.0"]], "f": "(4,)"}], "col": 1, "t": "Cuatro alumnos. La primera casilla de cada array es de la misma persona."}, {"b": [{"n": "examen", "v": [["8.0", "6.0", "9.0", "5.0"]], "f": "(4,)"}, "×", {"n": "0.7", "v": [["0.7", "0.7", "0.7", "0.7"]], "f": "un número", "c": [["", "fan", "fan", "fan"]]}, "=", {"n": "examen * 0.7", "v": [["5.6", "4.2", "6.3", "3.5"]], "f": "(4,)", "c": [["k", "k", "k", "k"]]}], "col": 1, "t": "Primero, el examen, que pesa un 70 %."}, {"b": [{"n": "trabajo", "v": [["9.0", "7.0", "6.0", "10.0"]], "f": "(4,)"}, "×", {"n": "0.3", "v": [["0.3", "0.3", "0.3", "0.3"]], "f": "un número", "c": [["", "fan", "fan", "fan"]]}, "=", {"n": "trabajo * 0.3", "v": [["2.7", "2.1", "1.8", "3.0"]], "f": "(4,)", "c": [["k", "k", "k", "k"]]}], "col": 1, "t": "Después, el trabajo, que pesa un 30 %."}, {"b": [{"n": "examen * 0.7", "v": [["5.6", "4.2", "6.3", "3.5"]], "f": "(4,)", "c": [["k", "k", "k", "k"]]}, "+", {"n": "trabajo * 0.3", "v": [["2.7", "2.1", "1.8", "3.0"]], "f": "(4,)", "c": [["k", "k", "k", "k"]]}, "=", {"n": "final", "v": [["8.3", "6.3", "8.1", "6.5"]], "f": "(4,)", "c": [["ok", "ok", "ok", "ok"]]}], "col": 1, "t": "Y se suman por parejas: la primera con la primera, la segunda con la segunda. **Se escribe como en la pizarra.**"}]}]}
```

El bucle existe, pero no es tuyo. Está **dentro de NumPy**, ya escrito y compilado.

### 3 · Una lista no es un array

Se parecen mucho en la pantalla, y ahí está el peligro.

:::{tip} Predice
¿Cuánto es `[1, 2, 3] * 2`?
:::

```{anywidget} ../widgets/rejilla.mjs
{"titulo": "La misma cuenta, dos respuestas", "etiqueta": "3 · Lista o array", "idea": "Predice cada una antes de dar el paso.", "programa": "03-notas", "variantes": [{"nombre": "Lista × 2", "codigo": "[1, 2, 3] * 2", "pide": [{"b": [{"e": "[1, 2, 3]", "lista": 1}], "t": "Una lista de Python. ¿Qué hará con el 2?"}, {"b": [{"e": "[1, 2, 3]", "lista": 1}, "×", "2", "=", {"e": "[1, 2, 3] * 2", "n": "resultado", "lista": 1}], "t": "**La repite.** Para Python una lista es una fila de cosas, que pueden ser palabras. Multiplicar es poner otra vez."}], "escenas": [{"b": [{"n": "[1, 2, 3]", "v": [["1", "2", "3"]], "f": "", "lista": 1}], "t": "Una lista de Python. ¿Qué hará con el 2?"}, {"b": [{"n": "[1, 2, 3]", "v": [["1", "2", "3"]], "f": "", "lista": 1}, "×", "2", "=", {"n": "resultado", "v": [["1", "2", "3", "1", "2", "3"]], "f": "", "lista": 1}], "t": "**La repite.** Para Python una lista es una fila de cosas, que pueden ser palabras. Multiplicar es poner otra vez."}]}, {"nombre": "Array × 2", "codigo": "np.array([1, 2, 3]) * 2", "pide": [{"b": [{"e": "np.array([1, 2, 3])", "n": "array"}], "t": "Los mismos números, ahora en un array."}, {"b": [{"e": "np.array([1, 2, 3])", "n": "array"}, "×", "2", "=", {"e": "np.array([1, 2, 3]) * 2", "n": "resultado", "c": "ok"}], "t": "**Multiplica cada uno.** Un array son números, y se comporta como números."}], "escenas": [{"b": [{"n": "array", "v": [["1", "2", "3"]], "f": "(3,)"}], "t": "Los mismos números, ahora en un array."}, {"b": [{"n": "array", "v": [["1", "2", "3"]], "f": "(3,)"}, "×", "2", "=", {"n": "resultado", "v": [["2", "4", "6"]], "f": "(3,)", "c": [["ok", "ok", "ok"]]}], "t": "**Multiplica cada uno.** Un array son números, y se comporta como números."}]}, {"nombre": "Lista + lista", "codigo": "[1, 2] + [3, 4]", "pide": [{"b": [{"e": "[1, 2]", "lista": 1}, "+", {"e": "[3, 4]", "lista": 1}], "t": "Dos listas. ¿Cuántas casillas saldrán?"}, {"b": [{"e": "[1, 2]", "lista": 1}, "+", {"e": "[3, 4]", "lista": 1}, "=", {"e": "[1, 2] + [3, 4]", "n": "resultado", "lista": 1}], "t": "Cuatro: una detrás de otra."}], "escenas": [{"b": [{"n": "[1, 2]", "v": [["1", "2"]], "f": "", "lista": 1}, "+", {"n": "[3, 4]", "v": [["3", "4"]], "f": "", "lista": 1}], "t": "Dos listas. ¿Cuántas casillas saldrán?"}, {"b": [{"n": "[1, 2]", "v": [["1", "2"]], "f": "", "lista": 1}, "+", {"n": "[3, 4]", "v": [["3", "4"]], "f": "", "lista": 1}, "=", {"n": "resultado", "v": [["1", "2", "3", "4"]], "f": "", "lista": 1}], "t": "Cuatro: una detrás de otra."}]}, {"nombre": "Array + array", "codigo": "np.array([1, 2]) + np.array([3, 4])", "pide": [{"b": [{"e": "np.array([1, 2])", "n": "array"}, "+", {"e": "np.array([3, 4])", "n": "array"}], "t": "Los mismos números, en dos arrays."}, {"b": [{"e": "np.array([1, 2])", "n": "array"}, "+", {"e": "np.array([3, 4])", "n": "array"}, "=", {"e": "np.array([1, 2]) + np.array([3, 4])", "n": "resultado", "c": "ok"}], "t": "Dos: cada una con su pareja."}], "escenas": [{"b": [{"n": "array", "v": [["1", "2"]], "f": "(2,)"}, "+", {"n": "array", "v": [["3", "4"]], "f": "(2,)"}], "t": "Los mismos números, en dos arrays."}, {"b": [{"n": "array", "v": [["1", "2"]], "f": "(2,)"}, "+", {"n": "array", "v": [["3", "4"]], "f": "(2,)"}, "=", {"n": "resultado", "v": [["4", "6"]], "f": "(2,)", "c": [["ok", "ok"]]}], "t": "Dos: cada una con su pareja."}]}]}
```

Ninguna de las cuatro da error. Si esperabas números y sale una lista el doble de larga, es que **te falta un `np.array`**.

### 4 · Todos del mismo tipo

Un array tiene un solo tipo para todas sus casillas. Lo dice `dtype`:

```python
print(np.array([8, 6.5]))
print(np.array([5, 6, 7]).dtype)
```

```text
[8.  6.5]
int64
```

En el primero, el 8 ha pasado a `8.`, con decimales, para ir como el otro. El segundo es de enteros, y eso trae una sorpresa.

(En el taller verás `int32`: el Python del navegador usa enteros más cortos. Para estas cuentas da igual.)

:::{tip} Predice
Es un array de enteros. ¿Qué queda si le pones un 7.9?
:::

```python
enteras = np.array([5, 6, 7])
enteras[0] = 7.9
print(enteras)
```

```text
[7 6 7]
```

Un **7**. No cabe un decimal en una casilla de enteros, así que lo corta, y no avisa. Si va a haber decimales, créalo con decimales: `np.array([5.0, 6.0, 7.0])`.

### 5 · Los resúmenes

Muchas cuentas ya están hechas. Se piden al array, con un punto:

```python
print(notas.sum().round(1), notas.mean().round(2), notas.min(), notas.max())
```

```text
47.8 6.83 4.8 9.2
```

Y hay formas rápidas de crear arrays sin escribirlos:

| Escribes | Sale |
|---|---|
| `np.zeros(3)` | Tres ceros |
| `np.arange(0, 10, 2)` | De 0 a 10, de 2 en 2, sin llegar al 10: 0, 2, 4, 6, 8 |
| `np.linspace(0, 1, 5)` | Cinco números repartidos, con los dos extremos: 0, 0.25, 0.5, 0.75, 1 |

`arange` te pregunta **cada cuánto**. `linspace`, **cuántos**.

### 6 · ¿Cuánto se gana?

Con siete notas, nada que se note. Hemos sumado 0.5 a **un millón** de números en este ordenador:

| | Tiempo |
|---|---|
| Lista, con un bucle corto | Unas 27 milésimas de segundo |
| Array | Menos de 1 milésima |

Unas cuarenta veces menos. En otro ordenador saldrán otros números, pero la distancia seguirá siendo grande.

### 7 · Ahora tú

```{anywidget} ../widgets/taller.mjs
{"libreria": "NumPy", "titulo": "Pruébalo tú", "etiqueta": "7 · Taller", "idea": "Ya están cargados `notas`, `examen` y `trabajo`, y NumPy se llama `np`.", "programa": "03-notas", "ejemplos": [{"nombre": "Medio punto más", "codigo": "notas + 0.5", "visto": {"numpy": "2.5.5", "valor": {"texto": "array([9. , 6.5, 9.7, 5.3, 7.6, 6. , 7.2])"}}}, {"nombre": "La nota final", "codigo": "examen * 0.7 + trabajo * 0.3", "visto": {"numpy": "2.5.5", "valor": {"texto": "array([8.3, 6.3, 8.1, 6.5])"}}}, {"nombre": "Subir, sin pasar de 9", "codigo": "np.minimum(notas + 0.5, 9)", "visto": {"numpy": "2.5.5", "valor": {"texto": "array([9. , 6.5, 9. , 5.3, 7.6, 6. , 7.2])"}}}, {"nombre": "Un resumen", "codigo": "print(notas.mean().round(2), notas.min(), notas.max())", "visto": {"numpy": "2.5.5", "dicho": "6.83 4.8 9.2\n"}}, {"nombre": "El decimal que se pierde", "codigo": "enteras = np.array([5, 6, 7])\nenteras[0] = 7.9\nenteras", "visto": {"numpy": "2.5.5", "valor": {"texto": "array([7, 6, 7])"}}}, {"nombre": "Tamaños que no casan", "codigo": "notas + examen", "visto": {"numpy": "2.5.5", "error": {"tipo": "ValueError", "texto": "operands could not be broadcast together with shapes (7,) (4,)", "linea": 1}}}], "datos": "import numpy as np\n\nnotas = np.array([8.5, 6.0, 9.2, 4.8, 7.1, 5.5, 6.7])\nexamen = np.array([8.0, 6.0, 9.0, 5.0])\ntrabajo = np.array([9.0, 7.0, 6.0, 10.0])"}
```

El último falla a propósito: siete notas no se pueden sumar con cuatro. El mensaje dice los dos tamaños.

::::{div}
:class: afondo
### 8 · Por qué va tan deprisa

Una lista guarda **direcciones**. Cada casilla dice dónde está el número, y Python tiene que ir a buscarlo, mirar de qué tipo es y sumar. Un millón de veces.

Un array guarda **los números**, uno pegado al otro. Como todos son del mismo tipo, no hay nada que mirar.

Se nota también en la memoria. Un millón de decimales ocupa 8 MB en un array, y unos 32 en una lista.

### 9 · Lo peor de los dos mundos

Un array dentro de un bucle de Python va **más lento** que una lista. `sum(array)` ha tardado aquí unas diez veces más que `sum(lista)`, porque hay que sacar cada número y envolverlo.

La regla: si tienes un array, pídeselo a NumPy: `array.sum()`.

### 10 · Casillas pequeñas

Los enteros normales de NumPy llegan muy lejos. Pero hay tipos pequeños, como `int8`, que va de -128 a 127. Se usan para ahorrar memoria, por ejemplo en imágenes:

```python
a = np.array([100], dtype=np.int8)
print(a + a)
```

```text
[-56]
```

100 + 100 no cabe, y **da la vuelta**, como un cuentakilómetros. Sin aviso.
::::

## Conexiones

- En la pizarra ya escribes así: $v + w$ es una sola suma, aunque los vectores tengan cien componentes.
- Dividir por cero no para el programa. Sale `inf`, o `nan` si es 0 entre 0, y un aviso. Míralo antes de seguir.

```{anywidget} ../widgets/hilo.mjs
{"hilos": [{"libro": "r", "ruta": "/capitulos/vectores", "texto": "En R todo funciona así desde el primer día: hasta un número suelto es un vector."}, {"libro": "matlab", "ruta": "/capitulos/vectorizar", "texto": "La misma idea, con `.*` para multiplicar casilla a casilla."}, {"libro": "mojo", "ruta": "/capitulos/simd", "texto": "Qué hace el procesador por debajo: varios números en una sola orden."}]}
```

## La grieta

Una clase de verdad no es una fila de notas. Son varios alumnos **y** varios exámenes: una tabla con filas y columnas.

Si pides la media, ¿es la de cada alumno o la de cada examen? Es el [capítulo 4](04-ejes.md).

## Ejercicios

1. **De Celsius a Fahrenheit.** Con `c = np.array([0, 20, 37, 100])`, escribe en una línea los grados Fahrenheit: se multiplica por 1.8 y se suma 32.

2. **¿Qué sale?** Sin ejecutar: `[0] * 3`, `np.array([0]) * 3` y `np.array([1, 2]) + 10`.

3. **¿Dónde está el fallo?** Alguien escribe `precios = [10, 20, 30]` y después `precios * 1.21` para añadir el IVA. ¿Qué pasa? ¿Cómo se arregla?

4. **La nota final.** El examen pesa el 60 %, el trabajo el 30 % y la actitud el 10 %. Tienes los tres arrays. Escribe la nota final de todos.

5. **¿Cuál uso?** Quieres 101 puntos entre 0 y 10 para dibujar una función. ¿`arange` o `linspace`? ¿Cómo queda?

::::{div}
:class: afondo
6. **Sin bucle.** Calcula 1² + 2² + … + 100² con NumPy en una línea.

7. **El que da la vuelta.** Una imagen usa casillas de 0 a 255 (`uint8`). Sumas 100 a todas para aclararla. ¿Qué le pasa a una casilla que valía 200?
::::

## Solucionario

1. `c * 1.8 + 32`, que da 32, 68, 98.6 y 212.

2. `[0, 0, 0]`, un array con un solo `0`, y un array con 11 y 12.

3. Da un error, porque una lista no se puede repetir 1.21 veces. Se arregla con `np.array(precios) * 1.21`. Con un 2 no habría avisado: habría repetido la lista.

4. `examen * 0.6 + trabajo * 0.3 + actitud * 0.1`.

5. `linspace`, porque sabes **cuántos** quieres: `np.linspace(0, 10, 101)`. Van de 0.1 en 0.1.

::::{div}
:class: afondo
6. `(np.arange(1, 101) ** 2).sum()`, que da 338350. El 101 no entra.

7. 200 + 100 son 300, que no cabe. Queda en 300 − 256 = 44: una casilla clara se vuelve oscura.
::::
