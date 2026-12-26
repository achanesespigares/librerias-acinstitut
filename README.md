# Mirar y ver · Python · cómo piensa una tabla. Volumen 2: Las librerías

[![DOI](https://zenodo.org/badge/github/1511876304.svg)](https://doi.org/10.5281/zenodo.25659357)

Segundo volumen del libro de Python: pandas, NumPy, Matplotlib y otras librerías. El [volumen 1, el lenguaje](https://python.antonychanes.com), va de cero al PCEP y al PCAP.

Se lee en <https://librerias.antonychanes.com>. Es de la colección «Mirar y ver» (AC Institut): Jupyter Book 2 (motor MyST), dos rutas (base y «A fondo»). Siete partes y 26 capítulos.

```
capitulos/                 un fichero por capítulo
widgets/grupos.mjs         partir, calcular y juntar, fila a fila
widgets/tabla.mjs          qué le pasa a una tabla de pandas, escena a escena (la etiqueta sigue a su fila)
widgets/juntar.mjs         dos tablas se juntan fila a fila, con inner, left, right y outer
widgets/forma.mjs          la misma información, ancha o larga
widgets/calendario.mjs     las mismas fechas, por mes, por semana o por día
widgets/viaje.mjs          una petición, lo que vuelve y lo que dice requests
widgets/aplana.mjs         de qué línea del JSON sale cada celda
widgets/hoja.mjs           una hoja de Excel, paso a paso (leída del archivo)
widgets/tres.mjs           la misma pregunta con pandas, Polars y DuckDB
widgets/plan.mjs           qué trozos de un Parquet hay que leer
widgets/cadena.mjs         el informe del trimestre, paso a paso, con revisión y sin ella
widgets/pendulo.mjs        un péndulo y tu cronómetro
widgets/residuos.mjs       la misma recta ajustada de cuatro maneras, y lo que falla cada punto
datos/web/                 lo que se sirve en /datos/: el JSON del capítulo 22 y los dos proyectos en .zip
widgets/arbol.mjs          una expresión de SymPy, como árbol
widgets/despeja.mjs        la misma fórmula, despejada para la letra que toques
widgets/biseccion.mjs      partir por la mitad hasta encerrar la solución
widgets/ajuste.mjs         mueve la curva hasta que pase cerca de las medidas
widgets/frontera.mjs       los k vecinos: qué contestan y cuánto aciertan
widgets/figura.mjs         un gráfico que crece con el código (la figura, de Matplotlib o seaborn)
widgets/tramos.mjs         el mismo histograma con más o menos tramos
widgets/lector.mjs         enciende las opciones de read_csv y mira qué entiende
widgets/hueco.mjs          pon la nota que falta y mira qué grupo gana
widgets/rejilla.mjs        una operación con arrays, escena a escena (los números, de NumPy)
widgets/mascara.mjs        mueve el corte y mira qué notas pasan
widgets/carpetas.mjs       dos proyectos y dónde acaba lo que instalas
widgets/elige.mjs          casos cortos para decidir, común a la colección
widgets/taller.mjs         escribir pandas y ejecutarlo en el navegador (lleva dentro el Python que dibuja los resultados)
widgets/{rutas,hilo}.mjs   las dos rutas y «el mismo hilo en otros libros», comunes a la colección
programas/                 programas completos, con su tabla, para copiar en el ordenador o en Colab
datos/alumnos.csv          la academia, la misma tabla que en el libro de SQL
datos/notas.csv            un archivo con las costumbres de aquí: punto y coma, coma decimal y NP
herramientas/graba.py      ejecuta con pandas el código de cada visualizador y guarda el resultado en el capítulo
herramientas/tablas.py     dibuja con pandas las escenas de tabla.mjs y lee las 17 combinaciones de lector.mjs
herramientas/escenas.py    dibuja con NumPy las escenas de rejilla.mjs
herramientas/motor.py      baja Pyodide y pandas junto al libro, con su huella comprobada (lo usa la publicación)
herramientas/proyectos.py  lo que sale de cada paso de los proyectos, y sus dos .zip (se rehacen al ejecutarlo)
herramientas/vista.py      vista previa en una sola página, sin MyST
comprobaciones/{01,03,07,12,13,16,19,22,25}.py lo que afirman el texto y el solucionario, ejecutado con pandas
```

Ningún resultado se escribe a mano. Al cambiar el código de un visualizador: `python3 herramientas/graba.py`. Al subir de versión de pandas: lo mismo, y después `comprobaciones/`. La versión del navegador va en `widgets/taller.mjs` y en `herramientas/motor.py`.

## Cómo citarlo

Chanes Espigares, A. (2026). *Mirar y ver · Python · cómo piensa una tabla. Volumen 2: Las librerías* (versión 0.1.0). AC Institut. <https://doi.org/10.5281/zenodo.25659358>

Ese DOI lleva siempre a la 0.1.0. Para recomendar el libro en general, usa <https://doi.org/10.5281/zenodo.25659357>, que lleva a la última versión.

## Licencia

[CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/deed.es). Además, los programas de ejemplo del libro y del taller pueden copiarse, modificarse y compartirse libremente para aprender o enseñar. © Antonio Chanes Espigares · AC Institut.
