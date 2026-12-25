---
title: "Elegir una librería"
subtitle: ¿Cómo sé si me puedo fiar?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

:::{note} Este capítulo caduca
Las preguntas valen siempre. Las versiones y las fechas de la tabla son las de PyPI el 25 de diciembre de 2026.
:::

## Punto de partida

Se te rompe un grifo y buscas fontanero. No eliges al del anuncio más grande.

Preguntas: ¿lo puedo arreglar yo? ¿Es él, o uno que se llama parecido? ¿Sigue trabajando? ¿Qué me va a cobrar?

## La pregunta

En PyPI puede publicar cualquiera. Buscas «Excel» y salen decenas de paquetes. ¿Con cuál te quedas, y por qué?

## La idea

Cinco preguntas, en este orden. Si una sale mal, no hace falta seguir.

| Pregunta | Dónde se mira |
|---|---|
| ¿La necesito? | En lo que ya viene con Python |
| ¿Es esta? | El nombre exacto, en su documentación |
| ¿Sigue viva? | La fecha de la última versión, en PyPI |
| ¿Me dejan usarla? | La licencia, en PyPI |
| ¿Hace lo que dice? | Diez minutos con un ejemplo tuyo |

## Construcción

### 1 · ¿La necesito?

Python trae mucho de serie: medias, fechas, archivos CSV, bases de datos pequeñas. Lo que no instalas no se rompe.

:::{tip} Predice
Para la media de siete notas, ¿hace falta instalar algo?
:::

```{anywidget} ../widgets/taller.mjs
{"titulo": "Lo que ya tienes", "etiqueta": "1 · Taller", "idea": "Todo esto viene con Python. Cambia las notas y ejecuta.", "datos": "import pandas as pd\n\nalumnos = pd.DataFrame({\n    'nombre': ['Lucía', 'Marc', 'Aisha', 'Pau', 'Elena', 'Hugo', 'Nora', 'Iker'],\n    'edad': [17, 18, 17, 19, 18, 17, 18, 20],\n    'ciudad': ['Barcelona', 'Badalona', 'Barcelona', 'Sabadell', None, 'Terrassa', 'Barcelona', 'Badalona'],\n    'grupo': ['2A', '2A', '2B', '2B', '2A', '2B', '2A', '2B'],\n    'nota': [8.5, 6.0, 9.2, 4.8, 7.1, 5.5, None, 6.7],\n})", "ejemplos": [{"nombre": "La media y la mediana", "codigo": "from statistics import mean, median\n\nnotas = [8.5, 6.0, 9.2, 4.8, 7.1, 5.5, 6.7]\nprint(round(mean(notas), 2), median(notas))", "visto": {"pandas": "3.1.2", "dicho": "6.83 6.7\n"}}, {"nombre": "Contar cuántos hay de cada", "codigo": "from collections import Counter\n\ngrupos = ['2A', '2A', '2B', '2B', '2A', '2B', '2A', '2B']\nCounter(grupos)", "visto": {"pandas": "3.1.2", "valor": {"texto": "Counter({'2A': 4, '2B': 4})"}}}, {"nombre": "Días entre dos fechas", "codigo": "from datetime import date\n\n(date(2027, 6, 1) - date(2027, 1, 8)).days", "visto": {"pandas": "3.1.2", "valor": {"texto": "144"}}}]}
```

La librería se gana el sitio cuando te ahorra **mucho trabajo, muchas veces**. pandas se lo gana con las tablas.

### 2 · ¿Es esta?

El nombre con el que se instala no siempre es el que se escribe en `import`:

| Se instala | Se importa |
|---|---|
| `scikit-learn` | `sklearn` |
| `beautifulsoup4` | `bs4` |
| `pillow` | `PIL` |

Si te equivocas, a veces tienes suerte. Hemos pedido `sklearn`, y ha contestado esto:

```text
The 'sklearn' PyPI package is deprecated, use 'scikit-learn'
rather than 'sklearn' for pip commands.
```

Es amable porque lo registraron los propios autores. Otro nombre parecido puede ser de alguien con malas ideas. **Copia el nombre de la documentación oficial**, no de la memoria ni de un chat.

### 3 · ¿Sigue viva?

En su página de PyPI está la fecha de cada versión:

| Librería | Última versión | Fecha |
|---|---|---|
| scikit-learn | 1.10.0 | 9 de diciembre de 2026 |
| pandas | 3.1.2 | 30 de noviembre de 2026 |
| requests | 2.34.2 | 14 de mayo de 2026 |
| openpyxl | 3.1.5 | 28 de junio de 2024 |
| seaborn | 0.13.2 | 25 de enero de 2024 |

:::{tip} Predice
seaborn lleva casi tres años sin versión nueva. ¿La descartas?
:::

No tan deprisa. **Quieta no es lo mismo que abandonada.** Una librería pequeña puede estar terminada. La fecha te dice que mires más:

- ¿Funciona con tu versión de Python?
- En su GitHub, ¿alguien contesta cuando se avisa de un fallo?
- ¿La usan otras librerías que siguen vivas?

Las estrellas de GitHub dicen que gustó. No dicen que hoy funcione.

### 4 · ¿Me dejan usarla?

La licencia dice qué puedes hacer. Las de este libro son de las que lo permiten casi todo:

| Licencia | En pocas palabras | Por ejemplo |
|---|---|---|
| MIT | Úsala, cámbiala, véndela. Conserva el aviso | openpyxl |
| BSD | Casi igual que MIT | pandas, scikit-learn |
| Apache 2.0 | Lo mismo, y habla también de patentes | requests |
| GPL | Úsala. Si **repartes** un programa que la lleva dentro, va con la misma licencia | |

Para clase o para ti, no cambia nada. Si vas a vender un programa, léela entera, y si hay dudas, que la mire alguien que sepa de leyes.

### 5 · Los diez minutos

Antes de escribir medio proyecto con ella:

1. Lee la primera página de su documentación. Si no la entiendes, mala señal.
2. Hazla funcionar con **un ejemplo tuyo**, pequeño, del que ya sabes el resultado.
3. Comprueba que sale lo mismo que a mano.
4. Mira qué más ha traído, con `python -m pip list`.

El punto 3 es el que casi nadie hace, y el que más problemas evita.

### 6 · Decide tú

```{anywidget} ../widgets/elige.mjs
{"titulo": "¿Qué haces?", "etiqueta": "6 · Decidir", "idea": "Siete situaciones corrientes. Decide antes de mirar la explicación.", "casos": [{"texto": "Tienes 30 notas en una lista y quieres la media.", "opciones": ["`statistics`, que viene con Python", "pandas", "Buscar una librería de medias"], "bien": 0, "porque": "Una línea: `mean(notas)`. No hay nada que instalar ni que mantener."}, {"texto": "Tienes un archivo con 5 000 notas de 40 grupos, y quieres la media de cada grupo.", "opciones": ["Un bucle con diccionarios", "pandas", "Una hoja de papel"], "bien": 1, "porque": "El bucle también vale. Pero mañana querrás la más alta, los huecos y un gráfico. Aquí la librería se gana el sitio."}, {"texto": "Un programa empieza con `import sklearn`, y te falta. ¿Qué instalas?", "opciones": ["`sklearn`", "`scikit-learn`", "`scikit`"], "bien": 1, "porque": "Se instala con un nombre y se importa con otro. Lo dice la primera página de su documentación."}, {"texto": "openpyxl no ha sacado versión desde junio de 2024.", "opciones": ["Está abandonada: la descarto", "Miro más antes de decidir", "Da igual, no lo miro"], "bien": 1, "porque": "Puede estar abandonada, o simplemente **terminada**. Mira si funciona con tu Python, si alguien contesta a los fallos y si otras librerías la usan. pandas la usa para los archivos de Excel."}, {"texto": "Una IA te propone `pip install ordena-notas-facil`.", "opciones": ["Lo instalo y pruebo", "Lo busco antes en PyPI", "Le pido otro nombre"], "bien": 1, "porque": "A veces se inventan nombres que suenan bien. Y si alguien malo ha registrado ese nombre, instalarlo ya es ejecutarlo. Además, para ordenar notas te basta `sorted`."}, {"texto": "Encuentras en GitHub justo lo que buscas. No hay ninguna licencia.", "opciones": ["Si está a la vista, puedo usarlo", "Pregunto a quien lo ha hecho"], "bien": 1, "porque": "Que se vea no quiere decir que te den permiso. Sin licencia, los derechos son de su autor. Preguntar suele bastar."}, {"texto": "Un tutorial de 2021 le cambia la nota a Ada con `t['nota'][0] = 5`, y a ti no te cambia nada.", "opciones": ["He copiado algo mal", "Miro para qué versión se escribió"], "bien": 1, "porque": "Se escribió para pandas 1. Desde pandas 3 esa forma no funciona. La que vale en todas es `t.loc[0, 'nota'] = 5`."}]}
```

::::{div}
:class: afondo
### 7 · Leer una versión

`3.1.2` son tres números, y cada uno avisa de algo:

| Cambia el… | Suele querer decir |
|---|---|
| primero, 2 → 3 | Hay cosas antiguas que dejan de funcionar |
| segundo, 3.0 → 3.1 | Hay cosas nuevas, y lo de antes sigue |
| tercero, 3.1.1 → 3.1.2 | Se han arreglado fallos |

Es una costumbre, no una ley. Cada librería lo aplica a su manera, y las que empiezan por 0, como seaborn, prometen menos.

De ahí sale el margen del [capítulo 1](01-instalar.md): `pandas>=3,<4` acepta arreglos y novedades, y se para antes del salto grande.

### 8 · Antes de saltar de versión

Cuando cambia el primer número, busca en la documentación la página de novedades, que en inglés suele llamarse *What's new* o *Release notes*. La de [pandas 3](https://pandas.pydata.org/docs/whatsnew/v3.0.0.html) explica qué deja de funcionar y cómo escribirlo ahora.

Después, prueba en un entorno aparte. Si los resultados son los mismos, cambia el de verdad.
::::

## Conexiones

- Cada librería que añades es una persona más en la que confías, y también las que ella trae.
- La pregunta «¿lo necesito?» vale también para una función, una hoja de cálculo o una aplicación.

```{anywidget} ../widgets/hilo.mjs
{"hilos": [{"libro": "ciberseguridad", "ruta": "/capitulos/piezas", "texto": "Nombres que se parecen, versiones falsas y cómo esperar tres días."}, {"libro": "python", "ruta": "/capitulos/csv-math-random", "texto": "El volumen 1: tres módulos que vienen con Python."}]}
```

## La grieta

Ya sabes instalar y elegir. La primera librería que entra es la que está debajo de casi todas las demás: **NumPy**.

Suma un millón de números sin que escribas un bucle. ¿Dónde se ha metido? Es el [capítulo 3](03-una-operacion.md).

## Ejercicios

1. **De serie.** ¿Para cuáles hace falta instalar algo: leer un CSV pequeño, hacer un gráfico, saber qué día es hoy, escribir un archivo de Excel?

2. **Dos nombres.** Un programa empieza con `from PIL import Image` y falla. ¿Qué instalas?

3. **Investiga.** Busca `sympy` en PyPI. ¿Cuál es su última versión, de cuándo es y qué licencia tiene?

4. **Dos candidatas.** Una librería tiene 20 000 estrellas y su última versión es de 2019. Otra tiene 800 y sacó una hace un mes. ¿Qué miras antes de elegir?

5. **Un ejemplo tuyo.** Vas a probar una librería que hace medias. ¿Qué datos usarías, y por qué no los de su página?

::::{div}
:class: afondo
6. **El salto.** Tu proyecto usa la versión 1.4.2 de algo y han salido la 1.4.3, la 1.5.0 y la 2.0.0. ¿Cuál instalarías sin mirar mucho? ¿Con cuál irías con más cuidado?

7. **Sin querer.** Pides una librería con licencia MIT, y esa trae otra con licencia GPL. Quieres repartir tu programa. ¿Te afecta?
::::

## Solucionario

1. Para el gráfico y para el Excel. El CSV lo lee el módulo `csv`, y la fecha la da `datetime`.

2. `python -m pip install pillow`.

3. El 25 de diciembre de 2026: la 1.14.0, de abril de 2025, con licencia BSD. Si lo miras más tarde, puede haber cambiado.

4. Si la primera funciona con tu Python y si alguien contesta a los fallos. Las estrellas se acumulan con los años: no dicen si hoy va.

5. Pocos, que puedas calcular a mano, y con algún caso raro: un hueco, un cero, un número negativo. Los de su página ya sabes que salen bien.

::::{div}
:class: afondo
6. La 1.4.3, que solo debería arreglar fallos. Con la 2.0.0, cuidado: lee antes las novedades y pruébala en un entorno aparte.

7. Puede que sí. Cuentan las licencias de todo lo que repartes, no solo la de lo que has pedido. Es el caso para preguntar a alguien que sepa.
::::
