---
title: "Medidas de laboratorio"
subtitle: ¿Cuánto me puedo fiar de un número?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

:::{note} Comprobado el 26 de diciembre de 2026
Los resultados salen de SciPy 1.18.1, NumPy 2.5.5 y pandas 3.1.2. El taller usa SciPy 1.18.0 y pandas 3.0.2. Las medidas son inventadas, con los errores que salen en un laboratorio de verdad.
:::

## Punto de partida

Te subes tres veces seguidas a la báscula: 70.2, 70.4 y 70.1. ¿Cuánto pesas?

No has cambiado en un minuto. Es la báscula, que duda. La respuesta honrada es «unos 70.2, décima arriba, décima abajo». Un número medido **sin su duda está a medias**.

## La pregunta

Con un hilo, una bola y el cronómetro del móvil se puede medir la gravedad. ¿Cuánto sale? ¿Y cuántos decimales te crees?

## La idea

Lo que tarda un péndulo en ir y volver, su *periodo*, solo depende del largo y de la gravedad. Al cuadrado queda más limpio:

> T² = (4π² / g) · L

Es una recta. Si dibujas T² frente al largo, **la gravedad está en la pendiente**: `g = 4π² / pendiente`.

| Paso | Con qué |
|---|---|
| Leer la libreta | pandas, `read_csv` y `melt` |
| Ver si alguna medida no cuadra | `groupby` y la mediana |
| La media de cada largo, y su duda | `groupby` |
| La recta, y la duda de la pendiente | `optimize.curve_fit` |
| Mirar los fallos | Matplotlib |

## Construcción

### 1 · Primero, a mano

Con 50 cm de hilo, diez oscilaciones tardan 14.50 segundos. Una, 1.450:

```python
L, T = 0.50, 14.50 / 10
print(round(4 * np.pi**2 * L / T**2, 2))
```

```text
9.39
```

En Barcelona, a nivel del mar, la gravedad es 9.80. Falta un 4 %. ¿Se equivocan los libros, el cronómetro o la regla? **Con una sola medida no hay manera de saberlo.**

### 2 · Tu mano y el cronómetro

:::{tip} Predice
Siempre pulsas un poco tarde, unas dos décimas. ¿Cuánto estropea eso si mides una oscilación de un segundo? ¿Y si mides diez y divides?
:::

```{anywidget} ../widgets/pendulo.mjs
{"titulo": "Mide tú la gravedad", "etiqueta": "2 · El cronómetro", "idea": "Aquí la gravedad es 9.80. Mide una oscilación, después diez, y compara.", "largos": [25, 50, 100], "g": 9.8}
```

Tus reflejos fallan lo mismo en los dos casos. Pero al medir diez, **ese fallo se reparte entre diez**. Es la mejora más barata que hay: no cuesta dinero, solo contar.

### 3 · La libreta

Seis largos, y cuatro personas cronometrando a la vez:

```text
# Péndulo. Segundos que tarda en hacer 10 oscilaciones, con cuatro cronómetros.
# hilo: del nudo a la parte de arriba de la bola, en centímetros.
hilo;t1;t2;t3;t4
20;9,33;9,41;9,34;9,43
35;12,15;12,25;12,19;11,96
50;14,50;14,52;14,50;14,49
65;16,46;16,54;14,75;16,35
80;18,11;18,14;18,11;18,24
95;19,65;19,82;19,72;19,82
```

Las dos primeras líneas las ha escrito una persona para otra. Con `comment='#'`, pandas se las salta:

```python
def lee(archivo):
    """La libreta del laboratorio: una fila por medida, en metros y segundos."""
    libreta = pd.read_csv(archivo, sep=';', decimal=',', comment='#', encoding='utf-8')
    medidas = libreta.melt(id_vars='hilo', var_name='crono', value_name='t10')
    medidas['L'] = medidas['hilo'] / 100
    medidas['T'] = medidas['t10'] / 10
    return medidas
```

Las unidades se cambian **una vez, al entrar**: metros y segundos. Dentro del programa ya no hay centímetros, y no te puedes equivocar.

### 4 · Una que no cuadra

Mira cuánto se separan los cuatro cronómetros en cada largo:

```python
medidas = lee('pendulo.csv')
print(medidas.groupby('hilo')['t10'].std().round(2).to_dict())
```

```text
{20: 0.05, 35: 0.13, 50: 0.01, 65: 0.85, 80: 0.06, 95: 0.08}
```

En el de 65 cm pasa algo. Tres personas dicen 16.4 o 16.5, y la del cronómetro 3, 14.75. Se lleva 1.7 segundos con las demás, y con ese hilo una oscilación dura algo más de 1.6. **Contó nueve y creyó que eran diez.**

```python
def limpia(medidas):
    """Quita las medidas que se apartan más de medio segundo de sus compañeras."""
    normal = medidas.groupby('hilo')['t10'].transform('median')
    lejos = (medidas['t10'] - normal).abs() > 0.5
    return medidas[~lejos], medidas[lejos]
```

Con la mediana, y no con la media, porque a la mediana no la arrastra la medida mala. Y la función devuelve **las dos partes**: las buenas y las apartadas.

:::{important} Apartar no es esconder
Esta medida se quita porque sabemos qué pasó. Se escribe en el informe, con el motivo. Ir quitando las que no te gustan hasta que salga 9.80 no es limpiar: es hacer trampa.
:::

### 5 · Cuánto duda una media

```python
def resume(medidas):
    """Una fila por largo: el periodo medio, su cuadrado y las dudas."""
    r = medidas.groupby('L')['T'].agg(T='mean', dispersion='std', veces='count').reset_index()
    una = (r['dispersion'] ** 2).mean() ** 0.5
    r['dT'] = una / r['veces'] ** 0.5
    r['T2'] = r['T'] ** 2
    r['dT2'] = 2 * r['T'] * r['dT']
    return r
```

Tres ideas, una por línea:

- **`una`** es lo que falla una medida cualquiera. Con cuatro datos por largo no se ve bien, así que se juntan los seis largos: las manos y los cronómetros son los mismos.
- **Repetir ayuda, y cada vez menos.** La duda de la media es la de una medida dividida por la raíz de cuántas hay. Con cuatro medidas, la mitad. Para la mitad de la mitad harían falta dieciséis.
- **Al hacer cuentas, la duda viaja.** Si T falla un 1 %, T² falla un 2 %. De ahí sale el `2 * T * dT`.

### 6 · Enderezar

:::{tip} Predice
Si dibujas T frente al largo, sin elevar al cuadrado, ¿qué forma harán los puntos?
:::

```{anywidget} ../widgets/residuos.mjs
{"titulo": "Mira lo que falla", "etiqueta": "6 · La recta", "idea": "Arriba, los puntos y la recta. Abajo, cuánto se separa cada punto, contado en dudas. La franja verde es una duda.", "programa": "26-entrada+26-pendulo", "casos": [{"nombre": "Con T", "eje": "T", "limpia": true, "t": "Los puntos **se curvan** y la recta no. Abajo se ve muy claro: los de los lados fallan hacia un lado, y los del centro, hacia el otro. Cuando los fallos dibujan algo, la fórmula no es esa.", "puntos": [[0.2, 0.9377, 0.004], [0.35, 1.2138, 0.004], [0.5, 1.4503, 0.004], [0.65, 1.645, 0.0046], [0.8, 1.815, 0.004], [0.95, 1.9752, 0.004]], "recta": [1.367, 0.7186], "fallos": [-13.6, 4.2, 12.09, 8.23, 0.71, -10.52]}, {"nombre": "Con T²", "eje": "T2", "limpia": false, "t": "Con el cuadrado sí sale una recta. Pero el punto de 65 cm se queda por debajo, y todos pagan la cuenta: **la duda es enorme**. Es la medida del cronómetro 3.", "puntos": [[0.2, 0.8794, 0.0333], [0.35, 1.4732, 0.0431], [0.5, 2.1032, 0.0515], [0.65, 2.568, 0.0569], [0.8, 3.2942, 0.0645], [0.95, 3.9016, 0.0702]], "recta": [3.9827, 0.079], "fallos": [0.11, 0.0, 0.64, -1.75, 0.45, 0.56], "g": ["9.91", "0.20"]}, {"nombre": "Por el cero", "eje": "T2", "limpia": true, "cero": true, "t": "Sin esa medida, y obligando a la recta a pasar por el cero, que es lo que dice la fórmula. La duda es pequeñísima, y sin embargo los fallos bajan de izquierda a derecha, hasta seis dudas. **Hay algo mal medido.**", "puntos": [[0.2, 0.8794, 0.0075], [0.35, 1.4732, 0.0097], [0.5, 2.1032, 0.0116], [0.65, 2.706, 0.0151], [0.8, 3.2942, 0.0145], [0.95, 3.9016, 0.0157]], "recta": [4.1603, 0.0], "fallos": [6.33, 1.76, 1.99, 0.12, -2.35, -3.22], "g": ["9.49", "0.02"]}, {"nombre": "Libre", "eje": "T2", "limpia": true, "t": "La recta va donde quieren los puntos. Los fallos son pequeños, y van cada uno por su lado. **Así tienen que ser**: sin ningún dibujo.", "puntos": [[0.2, 0.8794, 0.0075], [0.35, 1.4732, 0.0097], [0.5, 2.1032, 0.0116], [0.65, 2.706, 0.0151], [0.8, 3.2942, 0.0145], [0.95, 3.9016, 0.0157]], "recta": [4.0377, 0.0708], "fallos": [0.14, -1.11, 1.18, 0.71, -0.46, -0.32], "g": ["9.78", "0.04"]}]}
```

Arriba, las cuatro parecen buenas. **Es abajo donde se ve.** Dibuja siempre los fallos: si hacen una forma, la fórmula o la medida esconden algo.

### 7 · El resultado

```python
def recta(L, a, b):
    return a * L + b


def ajusta(r):
    """La recta que pasa más cerca, y la g que sale de su pendiente."""
    (a, b), cov = optimize.curve_fit(recta, r['L'], r['T2'], sigma=r['dT2'], absolute_sigma=True)
    g = 4 * np.pi ** 2 / a
    return {'a': a, 'b': b, 'g': g, 'dg': g * cov[0, 0] ** 0.5 / a}
```

`curve_fit` recibe la duda de cada punto en `sigma`, y hace más caso a los más seguros. Con `absolute_sigma=True` le dices que son dudas de verdad, en segundos al cuadrado, y no solo pesos.

```python
buenas, malas = limpia(medidas)
x = ajusta(resume(buenas))
print(round(x['g'], 2), round(x['dg'], 2))
print(round(x['b'] / x['a'] * 100, 1), 'cm')
```

```text
9.78 0.04
1.8 cm
```

**9.78 ± 0.04.** El 9.80 de los libros queda a media duda: cuadra.

¿Y el 1.8? Es donde la recta corta el eje, pasado a centímetros. El péndulo se mide hasta **el centro de la bola**, y en la libreta pone «hasta la parte de arriba». Faltaba el radio en los seis largos. Nadie había medido la bola, y la ha medido la recta.

Vuelve ahora a «Por el cero». Daba 9.49 ± 0.02, con una duda **más pequeña** que la buena, y está mal. La duda cuenta lo que baila el azar. De una regla mal puesta no sabe nada.

### 8 · Cómo se escribe

La duda, con una cifra. Y el número, hasta ese mismo decimal:

```{anywidget} ../widgets/elige.mjs
{"titulo": "¿Cómo lo escribes?", "etiqueta": "8 · Cifras", "idea": "Te dan lo que sale del programa. Elige cómo va en el informe.", "casos": [{"texto": "9.77747 con una duda de 0.04418.", "opciones": ["9.77747 ± 0.04418", "9.78 ± 0.04", "9.8 ± 0.04"], "bien": 1, "porque": "Si dudas de las centésimas, los decimales de detrás no dicen nada."}, {"texto": "21.3365 grados con una duda de 0.702. Es el café del capítulo 20.", "opciones": ["21.3 ± 0.7", "21 ± 0.7", "21.34 ± 0.70"], "bien": 0, "porque": "La duda está en las décimas, y el número acaba en las décimas."}, {"texto": "Un largo de 1482 mm con una duda de 30 mm.", "opciones": ["1482 ± 30 mm", "1.48 ± 0.03 m", "1.5 ± 0.03 m"], "bien": 1, "porque": "En metros se ve que solo hay tres cifras de fiar. En el 1482, el 2 sobra."}, {"texto": "Dos grupos miden 9.78 ± 0.04 y 9.71 ± 0.05.", "opciones": ["No cuadran", "Cuadran"], "bien": 1, "porque": "Se llevan 0.07, y entre las dos dudas juntas hay unas 0.06. Es lo normal. Para sospechar, espera a dos o tres dudas."}]}
```

Aquí hay quien usa dos cifras cuando la duda empieza por 1. Si en tu clase lo hacen así, hazlo así: lo que no vale es copiar los quince decimales de la pantalla.

### 9 · El programa entero

```{literalinclude} ../programas/26-pendulo.py
:language: python
```

Está en [pendulo.zip](https://librerias.antonychanes.com/datos/pendulo.zip), con su libreta. Se prepara igual que el del [capítulo 25](25-informe.md), con `uv add pandas scipy matplotlib`, y se lanza con `uv run pendulo.py`.

Hazlo de verdad. Un hilo, una tuerca y el móvil. Cambia los números de `pendulo.csv` por los tuyos, y el programa no se toca.

### 10 · Ahora tú

```{anywidget} ../widgets/taller.mjs
{"titulo": "Pruébalo tú", "etiqueta": "10 · Taller", "libreria": "SciPy", "idea": "Están `pendulo.csv` y las funciones `lee`, `limpia`, `resume`, `recta`, `ajusta` y `dibuja`.", "programa": "26-entrada+26-pendulo", "ejemplos": [{"nombre": "Todo seguido", "codigo": "buenas, malas = limpia(lee('pendulo.csv'))\nresumen = resume(buenas)\nx = ajusta(resumen)\nprint(x['g'], x['dg'])\ndibuja(resumen, x)", "visto": {"scipy": "1.18.1", "dicho": "9.777466842964323 0.04418150303184211\n", "figuras": [{"w": 448, "h": 329, "alt": "Gráfico. g = 9.78 ± 0.04 m/s² · vertical: T² (s²); horizontal: hilo (m) · vertical: fallo", "svg": "<svg xmlns:xlink=\"http://www.w3.org/1999/xlink\" width=\"335.731797pt\" height=\"246.381766pt\" viewBox=\"0 0 335.731797 246.381766\" xmlns=\"http://www.w3.org/2000/svg\" version=\"1.1\"><defs><style type=\"text/css\">*{stroke-linejoin: round; stroke-linecap: butt}</style></defs><g id=\"figure_1\"><g id=\"patch_1\"><path d=\"M -0 246.381766 L 335.731797 246.381766 L 335.731797 0 L -0 0 z \" style=\"fill: #ffffff\"/></g><g id=\"axes_1\"><g id=\"patch_2\"><path d=\"M 60.691797 147.968906 L 328.531797 147.968906 L 328.531797 23.228906 L 60.691797 23.228906 z \" style=\"fill: #ffffff\"/></g><g id=\"matplotlib.axis_1\"><g id=\"xtick_1\"><g id=\"line2d_1\"><defs><path id=\"mdc2657da05\" d=\"M 0 0 L 0 3.5 \" style=\"stroke: #000000; stroke-width: 0.8\"/></defs><g><use xlink:href=\"#mdc2657da05\" x=\"72.866342\" y=\"147.968906\" style=\"stroke: #000000; stroke-width: 0.8\"/></g></g></g><g id=\"xtick_2\"><g id=\"line2d_2\"><g><use xlink:href=\"#mdc2657da05\" x=\"137.797251\" y=\"147.968906\" style=\"stroke: #000000; stroke-width: 0.8\"/></g></g></g><g id=\"xtick_3\"><g id=\"line2d_3\"><g><use xlink:href=\"#mdc2657da05\" x=\"202.728161\" y=\"147.968906\" style=\"stroke: #000000; stroke-width: 0.8\"/></g></g></g><g id=\"xtick_4\"><g id=\"line2d_4\"><g><use xlink:href=\"#mdc2657da05\" x=\"267.65907\" y=\"147.968906\" style=\"stroke: #000000; stroke-width: 0.8\"/></g></g></g></g><g id=\"matplotlib.axis_2\"><g id=\"ytick_1\"><g id=\"line2d_5\"><defs><path id=\"m1401503f00\" d=\"M 0 0 L -3.5 0 \" style=\"stroke: #000000; stroke-width: 0.8\"/></defs><g><use xlink:href=\"#m1401503f00\" x=\"60.691797\" y=\"137.528975\" style=\"stroke: #000000; stroke-width: 0.8\"/></g></g><g id=\"text_1\"><text style=\"font-size: 11px; font-family: 'DejaVu Sans', 'Bitstream Vera Sans', 'Computer Modern Sans Serif', 'Lucida Grande', 'Verdana', 'Geneva', 'Lucid', 'Arial', 'Helvetica', 'Avant Garde', sans-serif; text-anchor: end\" x=\"53.691797\" y=\"141.707686\" transform=\"rotate(-0 53.691797 141.707686)\">1</text></g></g><g id=\"ytick_2\"><g id=\"line2d_6\"><g><use xlink:href=\"#m1401503f00\" x=\"60.691797\" y=\"100.293227\" style=\"stroke: #000000; stroke-width: 0.8\"/></g></g><g id=\"text_2\"><text style=\"font-size: 11px; font-family: 'DejaVu Sans', 'Bitstream Vera Sans', 'Computer Modern Sans Serif', 'Lucida Grande', 'Verdana', 'Geneva', 'Lucid', 'Arial', 'Helvetica', 'Avant Garde', sans-serif; text-anchor: end\" x=\"53.691797\" y=\"104.471938\" transform=\"rotate(-0 53.691797 104.471938)\">2</text></g></g><g id=\"ytick_3\"><g id=\"line2d_7\"><g><use xlink:href=\"#m1401503f00\" x=\"60.691797\" y=\"63.057478\" style=\"stroke: #000000; stroke-width: 0.8\"/></g></g><g id=\"text_3\"><text style=\"font-size: 11px; font-family: 'DejaVu Sans', 'Bitstream Vera Sans', 'Computer Modern Sans Serif', 'Lucida Grande', 'Verdana', 'Geneva', 'Lucid', 'Arial', 'Helvetica', 'Avant Garde', sans-serif; text-anchor: end\" x=\"53.691797\" y=\"67.236189\" transform=\"rotate(-0 53.691797 67.236189)\">3</text></g></g><g id=\"ytick_4\"><g id=\"line2d_8\"><g><use xlink:href=\"#m1401503f00\" x=\"60.691797\" y=\"25.821729\" style=\"stroke: #000000; stroke-width: 0.8\"/></g></g><g id=\"text_4\"><text style=\"font-size: 11px; font-family: 'DejaVu Sans', 'Bitstream Vera Sans', 'Computer Modern Sans Serif', 'Lucida Grande', 'Verdana', 'Geneva', 'Lucid', 'Arial', 'Helvetica', 'Avant Garde', sans-serif; text-anchor: end\" x=\"53.691797\" y=\"30.00044\" transform=\"rotate(-0 53.691797 30.00044)\">4</text></g></g><g id=\"text_5\"><text style=\"font-size: 11px; font-family: 'DejaVu Sans', 'Bitstream Vera Sans', 'Computer Modern Sans Serif', 'Lucida Grande', 'Verdana', 'Geneva', 'Lucid', 'Arial', 'Helvetica', 'Avant Garde', sans-serif; text-anchor: middle\" x=\"40.050469\" y=\"85.598906\" transform=\"rotate(-90 40.050469 85.598906)\">T² (s²)</text></g></g><g id=\"LineCollection_1\"><path d=\"M 72.866342 142.298906 L 72.866342 141.742164 \" clip-path=\"url(#p39f22d2ec2)\" style=\"fill: none; stroke: #7a1f36; stroke-width: 1.5\"/><path d=\"M 121.564524 120.269728 L 121.564524 119.549125 \" clip-path=\"url(#p39f22d2ec2)\" style=\"fill: none; stroke: #7a1f36; stroke-width: 1.5\"/><path d=\"M 170.262706 96.880071 L 170.262706 96.019058 \" clip-path=\"url(#p39f22d2ec2)\" style=\"fill: none; stroke: #7a1f36; stroke-width: 1.5\"/><path d=\"M 218.960888 74.567718 L 218.960888 73.439996 \" clip-path=\"url(#p39f22d2ec2)\" style=\"fill: none; stroke: #7a1f36; stroke-width: 1.5\"/><path d=\"M 267.65907 52.640572 L 267.65907 51.563007 \" clip-path=\"url(#p39f22d2ec2)\" style=\"fill: none; stroke: #7a1f36; stroke-width: 1.5\"/><path d=\"M 316.357251 30.071612 L 316.357251 28.898906 \" clip-path=\"url(#p39f22d2ec2)\" style=\"fill: none; stroke: #7a1f36; stroke-width: 1.5\"/></g><g id=\"line2d_9\"><path d=\"M 72.866342 142.059726 L 121.564524 119.507743 L 170.262706 96.95576 L 218.960888 74.403777 L 267.65907 51.851794 L 316.357251 29.29981 \" clip-path=\"url(#p39f22d2ec2)\" style=\"fill: none; stroke: #000000; stroke-width: 1.5; stroke-linecap: square\"/></g><g id=\"line2d_10\"><defs><path id=\"m9d64ff9eb6\" d=\"M 0 3 C 0.795609 3 1.55874 2.683901 2.12132 2.12132 C 2.683901 1.55874 3 0.795609 3 0 C 3 -0.795609 2.683901 -1.55874 2.12132 -2.12132 C 1.55874 -2.683901 0.795609 -3 0 -3 C -0.795609 -3 -1.55874 -2.683901 -2.12132 -2.12132 C -2.683901 -1.55874 -3 -0.795609 -3 0 C -3 0.795609 -2.683901 1.55874 -2.12132 2.12132 C -1.55874 2.683901 -0.795609 3 0 3 z \" style=\"stroke: #7a1f36\"/></defs><g clip-path=\"url(#p39f22d2ec2)\"><use xlink:href=\"#m9d64ff9eb6\" x=\"72.866342\" y=\"142.020535\" style=\"fill: #7a1f36; stroke: #7a1f36\"/><use xlink:href=\"#m9d64ff9eb6\" x=\"121.564524\" y=\"119.909426\" style=\"fill: #7a1f36; stroke: #7a1f36\"/><use xlink:href=\"#m9d64ff9eb6\" x=\"170.262706\" y=\"96.449564\" style=\"fill: #7a1f36; stroke: #7a1f36\"/><use xlink:href=\"#m9d64ff9eb6\" x=\"218.960888\" y=\"74.003857\" style=\"fill: #7a1f36; stroke: #7a1f36\"/><use xlink:href=\"#m9d64ff9eb6\" x=\"267.65907\" y=\"52.10179\" style=\"fill: #7a1f36; stroke: #7a1f36\"/><use xlink:href=\"#m9d64ff9eb6\" x=\"316.357251\" y=\"29.485259\" style=\"fill: #7a1f36; stroke: #7a1f36\"/></g></g><g id=\"patch_3\"><path d=\"M 60.691797 147.968906 L 60.691797 23.228906 \" style=\"fill: none; stroke: #000000; stroke-width: 0.8; stroke-linejoin: miter; stroke-linecap: square\"/></g><g id=\"patch_4\"><path d=\"M 328.531797 147.968906 L 328.531797 23.228906 \" style=\"fill: none; stroke: #000000; stroke-width: 0.8; stroke-linejoin: miter; stroke-linecap: square\"/></g><g id=\"patch_5\"><path d=\"M 60.691797 147.968906 L 328.531797 147.968906 \" style=\"fill: none; stroke: #000000; stroke-width: 0.8; stroke-linejoin: miter; stroke-linecap: square\"/></g><g id=\"patch_6\"><path d=\"M 60.691797 23.228906 L 328.531797 23.228906 \" style=\"fill: none; stroke: #000000; stroke-width: 0.8; stroke-linejoin: miter; stroke-linecap: square\"/></g><g id=\"text_6\"><text style=\"font-size: 13.2px; font-family: 'DejaVu Sans', 'Bitstream Vera Sans', 'Computer Modern Sans Serif', 'Lucida Grande', 'Verdana', 'Geneva', 'Lucid', 'Arial', 'Helvetica', 'Avant Garde', sans-serif; text-anchor: middle\" x=\"194.611797\" y=\"17.228906\" transform=\"rotate(-0 194.611797 17.228906)\">g = 9.78 ± 0.04 m/s²</text></g></g><g id=\"axes_2\"><g id=\"patch_7\"><path d=\"M 60.691797 206.180906 L 328.531797 206.180906 L 328.531797 164.600906 L 60.691797 164.600906 z \" style=\"fill: #ffffff\"/></g><g id=\"matplotlib.axis_3\"><g id=\"xtick_5\"><g id=\"line2d_11\"><g><use xlink:href=\"#mdc2657da05\" x=\"72.866342\" y=\"206.180906\" style=\"stroke: #000000; stroke-width: 0.8\"/></g></g><g id=\"text_7\"><text style=\"font-size: 11px; font-family: 'DejaVu Sans', 'Bitstream Vera Sans', 'Computer Modern Sans Serif', 'Lucida Grande', 'Verdana', 'Geneva', 'Lucid', 'Arial', 'Helvetica', 'Avant Garde', sans-serif; text-anchor: middle\" x=\"72.866342\" y=\"221.538328\" transform=\"rotate(-0 72.866342 221.538328)\">0.2</text></g></g><g id=\"xtick_6\"><g id=\"line2d_12\"><g><use xlink:href=\"#mdc2657da05\" x=\"137.797251\" y=\"206.180906\" style=\"stroke: #000000; stroke-width: 0.8\"/></g></g><g id=\"text_8\"><text style=\"font-size: 11px; font-family: 'DejaVu Sans', 'Bitstream Vera Sans', 'Computer Modern Sans Serif', 'Lucida Grande', 'Verdana', 'Geneva', 'Lucid', 'Arial', 'Helvetica', 'Avant Garde', sans-serif; text-anchor: middle\" x=\"137.797251\" y=\"221.538328\" transform=\"rotate(-0 137.797251 221.538328)\">0.4</text></g></g><g id=\"xtick_7\"><g id=\"line2d_13\"><g><use xlink:href=\"#mdc2657da05\" x=\"202.728161\" y=\"206.180906\" style=\"stroke: #000000; stroke-width: 0.8\"/></g></g><g id=\"text_9\"><text style=\"font-size: 11px; font-family: 'DejaVu Sans', 'Bitstream Vera Sans', 'Computer Modern Sans Serif', 'Lucida Grande', 'Verdana', 'Geneva', 'Lucid', 'Arial', 'Helvetica', 'Avant Garde', sans-serif; text-anchor: middle\" x=\"202.728161\" y=\"221.538328\" transform=\"rotate(-0 202.728161 221.538328)\">0.6</text></g></g><g id=\"xtick_8\"><g id=\"line2d_14\"><g><use xlink:href=\"#mdc2657da05\" x=\"267.65907\" y=\"206.180906\" style=\"stroke: #000000; stroke-width: 0.8\"/></g></g><g id=\"text_10\"><text style=\"font-size: 11px; font-family: 'DejaVu Sans', 'Bitstream Vera Sans', 'Computer Modern Sans Serif', 'Lucida Grande', 'Verdana', 'Geneva', 'Lucid', 'Arial', 'Helvetica', 'Avant Garde', sans-serif; text-anchor: middle\" x=\"267.65907\" y=\"221.538328\" transform=\"rotate(-0 267.65907 221.538328)\">0.8</text></g></g><g id=\"text_11\"><text style=\"font-size: 11px; font-family: 'DejaVu Sans', 'Bitstream Vera Sans', 'Computer Modern Sans Serif', 'Lucida Grande', 'Verdana', 'Geneva', 'Lucid', 'Arial', 'Helvetica', 'Avant Garde', sans-serif; text-anchor: middle\" x=\"194.611797\" y=\"236.539187\" transform=\"rotate(-0 194.611797 236.539187)\">hilo (m)</text></g></g><g id=\"matplotlib.axis_4\"><g id=\"ytick_5\"><g id=\"line2d_15\"><g><use xlink:href=\"#m1401503f00\" x=\"60.691797\" y=\"187.278167\" style=\"stroke: #000000; stroke-width: 0.8\"/></g></g><g id=\"text_12\"><text style=\"font-size: 11px; font-family: 'DejaVu Sans', 'Bitstream Vera Sans', 'Computer Modern Sans Serif', 'Lucida Grande', 'Verdana', 'Geneva', 'Lucid', 'Arial', 'Helvetica', 'Avant Garde', sans-serif; text-anchor: end\" x=\"53.691797\" y=\"191.456878\" transform=\"rotate(-0 53.691797 191.456878)\">0.000</text></g></g><g id=\"ytick_6\"><g id=\"line2d_16\"><g><use xlink:href=\"#m1401503f00\" x=\"60.691797\" y=\"167.200224\" style=\"stroke: #000000; stroke-width: 0.8\"/></g></g><g id=\"text_13\"><text style=\"font-size: 11px; font-family: 'DejaVu Sans', 'Bitstream Vera Sans', 'Computer Modern Sans Serif', 'Lucida Grande', 'Verdana', 'Geneva', 'Lucid', 'Arial', 'Helvetica', 'Avant Garde', sans-serif; text-anchor: end\" x=\"53.691797\" y=\"171.378935\" transform=\"rotate(-0 53.691797 171.378935)\">0.025</text></g></g><g id=\"text_14\"><text style=\"font-size: 11px; font-family: 'DejaVu Sans', 'Bitstream Vera Sans', 'Computer Modern Sans Serif', 'Lucida Grande', 'Verdana', 'Geneva', 'Lucid', 'Arial', 'Helvetica', 'Avant Garde', sans-serif; text-anchor: middle\" x=\"15.558281\" y=\"185.390906\" transform=\"rotate(-90 15.558281 185.390906)\">fallo</text></g></g><g id=\"LineCollection_2\"><path d=\"M 72.866342 192.436926 L 72.866342 180.428861 \" clip-path=\"url(#pd3d7289188)\" style=\"fill: none; stroke: #7a1f36; stroke-width: 1.5\"/><path d=\"M 121.564524 203.713016 L 121.564524 188.170719 \" clip-path=\"url(#pd3d7289188)\" style=\"fill: none; stroke: #7a1f36; stroke-width: 1.5\"/><path d=\"M 170.262706 185.645674 L 170.262706 167.07495 \" clip-path=\"url(#pd3d7289188)\" style=\"fill: none; stroke: #7a1f36; stroke-width: 1.5\"/><path d=\"M 218.960888 190.814135 L 218.960888 166.490906 \" clip-path=\"url(#pd3d7289188)\" style=\"fill: none; stroke: #7a1f36; stroke-width: 1.5\"/><path d=\"M 267.65907 204.290906 L 267.65907 181.04949 \" clip-path=\"url(#pd3d7289188)\" style=\"fill: none; stroke: #7a1f36; stroke-width: 1.5\"/><path d=\"M 316.357251 203.924728 L 316.357251 178.63128 \" clip-path=\"url(#pd3d7289188)\" style=\"fill: none; stroke: #7a1f36; stroke-width: 1.5\"/></g><g id=\"line2d_17\"><path d=\"M 60.691797 187.278167 L 328.531797 187.278167 \" clip-path=\"url(#pd3d7289188)\" style=\"fill: none; stroke: #000000; stroke-width: 1.5; stroke-linecap: square\"/></g><g id=\"line2d_18\"><g clip-path=\"url(#pd3d7289188)\"><use xlink:href=\"#m9d64ff9eb6\" x=\"72.866342\" y=\"186.432893\" style=\"fill: #7a1f36; stroke: #7a1f36\"/><use xlink:href=\"#m9d64ff9eb6\" x=\"121.564524\" y=\"195.941868\" style=\"fill: #7a1f36; stroke: #7a1f36\"/><use xlink:href=\"#m9d64ff9eb6\" x=\"170.262706\" y=\"176.360312\" style=\"fill: #7a1f36; stroke: #7a1f36\"/><use xlink:href=\"#m9d64ff9eb6\" x=\"218.960888\" y=\"178.652521\" style=\"fill: #7a1f36; stroke: #7a1f36\"/><use xlink:href=\"#m9d64ff9eb6\" x=\"267.65907\" y=\"192.670198\" style=\"fill: #7a1f36; stroke: #7a1f36\"/><use xlink:href=\"#m9d64ff9eb6\" x=\"316.357251\" y=\"191.278004\" style=\"fill: #7a1f36; stroke: #7a1f36\"/></g></g><g id=\"patch_8\"><path d=\"M 60.691797 206.180906 L 60.691797 164.600906 \" style=\"fill: none; stroke: #000000; stroke-width: 0.8; stroke-linejoin: miter; stroke-linecap: square\"/></g><g id=\"patch_9\"><path d=\"M 328.531797 206.180906 L 328.531797 164.600906 \" style=\"fill: none; stroke: #000000; stroke-width: 0.8; stroke-linejoin: miter; stroke-linecap: square\"/></g><g id=\"patch_10\"><path d=\"M 60.691797 206.180906 L 328.531797 206.180906 \" style=\"fill: none; stroke: #000000; stroke-width: 0.8; stroke-linejoin: miter; stroke-linecap: square\"/></g><g id=\"patch_11\"><path d=\"M 60.691797 164.600906 L 328.531797 164.600906 \" style=\"fill: none; stroke: #000000; stroke-width: 0.8; stroke-linejoin: miter; stroke-linecap: square\"/></g></g></g><defs><clipPath id=\"p39f22d2ec2\"><rect x=\"60.691797\" y=\"23.228906\" width=\"267.84\" height=\"124.74\"/></clipPath><clipPath id=\"pd3d7289188\"><rect x=\"60.691797\" y=\"164.600906\" width=\"267.84\" height=\"41.58\"/></clipPath></defs></svg>"}]}}, {"nombre": "Con la mala dentro", "codigo": "resumen = resume(lee('pendulo.csv'))\nx = ajusta(resumen)\nprint(x['g'], x['dg'])\ndibuja(resumen, x)", "visto": {"scipy": "1.18.1", "dicho": "9.91248947334629 0.19986401942879792\n", "figuras": [{"w": 441, "h": 329, "alt": "Gráfico. g = 9.91 ± 0.20 m/s² · vertical: T² (s²); horizontal: hilo (m) · vertical: fallo", "svg": "<svg xmlns:xlink=\"http://www.w3.org/1999/xlink\" width=\"330.951953pt\" height=\"246.381766pt\" viewBox=\"0 0 330.951953 246.381766\" xmlns=\"http://www.w3.org/2000/svg\" version=\"1.1\"><defs><style type=\"text/css\">*{stroke-linejoin: round; stroke-linecap: butt}</style></defs><g id=\"figure_1\"><g id=\"patch_1\"><path d=\"M 0 246.381766 L 330.951953 246.381766 L 330.951953 0 L 0 0 z \" style=\"fill: #ffffff\"/></g><g id=\"axes_1\"><g id=\"patch_2\"><path d=\"M 55.911953 147.968906 L 323.751953 147.968906 L 323.751953 23.228906 L 55.911953 23.228906 z \" style=\"fill: #ffffff\"/></g><g id=\"matplotlib.axis_1\"><g id=\"xtick_1\"><g id=\"line2d_1\"><defs><path id=\"mdc2657da05\" d=\"M 0 0 L 0 3.5 \" style=\"stroke: #000000; stroke-width: 0.8\"/></defs><g><use xlink:href=\"#mdc2657da05\" x=\"68.086499\" y=\"147.968906\" style=\"stroke: #000000; stroke-width: 0.8\"/></g></g></g><g id=\"xtick_2\"><g id=\"line2d_2\"><g><use xlink:href=\"#mdc2657da05\" x=\"133.017408\" y=\"147.968906\" style=\"stroke: #000000; stroke-width: 0.8\"/></g></g></g><g id=\"xtick_3\"><g id=\"line2d_3\"><g><use xlink:href=\"#mdc2657da05\" x=\"197.948317\" y=\"147.968906\" style=\"stroke: #000000; stroke-width: 0.8\"/></g></g></g><g id=\"xtick_4\"><g id=\"line2d_4\"><g><use xlink:href=\"#mdc2657da05\" x=\"262.879226\" y=\"147.968906\" style=\"stroke: #000000; stroke-width: 0.8\"/></g></g></g></g><g id=\"matplotlib.axis_2\"><g id=\"ytick_1\"><g id=\"line2d_5\"><defs><path id=\"m1401503f00\" d=\"M 0 0 L -3.5 0 \" style=\"stroke: #000000; stroke-width: 0.8\"/></defs><g><use xlink:href=\"#m1401503f00\" x=\"55.911953\" y=\"136.713816\" style=\"stroke: #000000; stroke-width: 0.8\"/></g></g><g id=\"text_1\"><text style=\"font-size: 11px; font-family: 'DejaVu Sans', 'Bitstream Vera Sans', 'Computer Modern Sans Serif', 'Lucida Grande', 'Verdana', 'Geneva', 'Lucid', 'Arial', 'Helvetica', 'Avant Garde', sans-serif; text-anchor: end\" x=\"48.911953\" y=\"140.892527\" transform=\"rotate(-0 48.911953 140.892527)\">1</text></g></g><g id=\"ytick_2\"><g id=\"line2d_6\"><g><use xlink:href=\"#m1401503f00\" x=\"55.911953\" y=\"100.434501\" style=\"stroke: #000000; stroke-width: 0.8\"/></g></g><g id=\"text_2\"><text style=\"font-size: 11px; font-family: 'DejaVu Sans', 'Bitstream Vera Sans', 'Computer Modern Sans Serif', 'Lucida Grande', 'Verdana', 'Geneva', 'Lucid', 'Arial', 'Helvetica', 'Avant Garde', sans-serif; text-anchor: end\" x=\"48.911953\" y=\"104.613212\" transform=\"rotate(-0 48.911953 104.613212)\">2</text></g></g><g id=\"ytick_3\"><g id=\"line2d_7\"><g><use xlink:href=\"#m1401503f00\" x=\"55.911953\" y=\"64.155186\" style=\"stroke: #000000; stroke-width: 0.8\"/></g></g><g id=\"text_3\"><text style=\"font-size: 11px; font-family: 'DejaVu Sans', 'Bitstream Vera Sans', 'Computer Modern Sans Serif', 'Lucida Grande', 'Verdana', 'Geneva', 'Lucid', 'Arial', 'Helvetica', 'Avant Garde', sans-serif; text-anchor: end\" x=\"48.911953\" y=\"68.333897\" transform=\"rotate(-0 48.911953 68.333897)\">3</text></g></g><g id=\"ytick_4\"><g id=\"line2d_8\"><g><use xlink:href=\"#m1401503f00\" x=\"55.911953\" y=\"27.875871\" style=\"stroke: #000000; stroke-width: 0.8\"/></g></g><g id=\"text_4\"><text style=\"font-size: 11px; font-family: 'DejaVu Sans', 'Bitstream Vera Sans', 'Computer Modern Sans Serif', 'Lucida Grande', 'Verdana', 'Geneva', 'Lucid', 'Arial', 'Helvetica', 'Avant Garde', sans-serif; text-anchor: end\" x=\"48.911953\" y=\"32.054582\" transform=\"rotate(-0 48.911953 32.054582)\">4</text></g></g><g id=\"text_5\"><text style=\"font-size: 11px; font-family: 'DejaVu Sans', 'Bitstream Vera Sans', 'Computer Modern Sans Serif', 'Lucida Grande', 'Verdana', 'Geneva', 'Lucid', 'Arial', 'Helvetica', 'Avant Garde', sans-serif; text-anchor: middle\" x=\"35.270625\" y=\"85.598906\" transform=\"rotate(-90 35.270625 85.598906)\">T² (s²)</text></g></g><g id=\"LineCollection_1\"><path d=\"M 68.086499 142.298906 L 68.086499 139.881106 \" clip-path=\"url(#p3f81551aab)\" style=\"fill: none; stroke: #7a1f36; stroke-width: 1.5\"/><path d=\"M 116.78468 121.111546 L 116.78468 117.982135 \" clip-path=\"url(#p3f81551aab)\" style=\"fill: none; stroke: #7a1f36; stroke-width: 1.5\"/><path d=\"M 165.482862 98.559156 L 165.482862 94.819977 \" clip-path=\"url(#p3f81551aab)\" style=\"fill: none; stroke: #7a1f36; stroke-width: 1.5\"/><path d=\"M 214.181044 81.893486 L 214.181044 77.76176 \" clip-path=\"url(#p3f81551aab)\" style=\"fill: none; stroke: #7a1f36; stroke-width: 1.5\"/><path d=\"M 262.879226 55.820712 L 262.879226 51.141097 \" clip-path=\"url(#p3f81551aab)\" style=\"fill: none; stroke: #7a1f36; stroke-width: 1.5\"/><path d=\"M 311.577408 33.991693 L 311.577408 28.898906 \" clip-path=\"url(#p3f81551aab)\" style=\"fill: none; stroke: #7a1f36; stroke-width: 1.5\"/></g><g id=\"line2d_9\"><path d=\"M 68.086499 141.227459 L 116.78468 119.554044 L 165.482862 97.88063 L 214.181044 76.207216 L 262.879226 54.533801 L 311.577408 32.860387 \" clip-path=\"url(#p3f81551aab)\" style=\"fill: none; stroke: #000000; stroke-width: 1.5; stroke-linecap: square\"/></g><g id=\"line2d_10\"><defs><path id=\"m9d64ff9eb6\" d=\"M 0 3 C 0.795609 3 1.55874 2.683901 2.12132 2.12132 C 2.683901 1.55874 3 0.795609 3 0 C 3 -0.795609 2.683901 -1.55874 2.12132 -2.12132 C 1.55874 -2.683901 0.795609 -3 0 -3 C -0.795609 -3 -1.55874 -2.683901 -2.12132 -2.12132 C -2.683901 -1.55874 -3 -0.795609 -3 0 C -3 0.795609 -2.683901 1.55874 -2.12132 2.12132 C -1.55874 2.683901 -0.795609 3 0 3 z \" style=\"stroke: #7a1f36\"/></defs><g clip-path=\"url(#p3f81551aab)\"><use xlink:href=\"#m9d64ff9eb6\" x=\"68.086499\" y=\"141.090006\" style=\"fill: #7a1f36; stroke: #7a1f36\"/><use xlink:href=\"#m9d64ff9eb6\" x=\"116.78468\" y=\"119.546841\" style=\"fill: #7a1f36; stroke: #7a1f36\"/><use xlink:href=\"#m9d64ff9eb6\" x=\"165.482862\" y=\"96.689566\" style=\"fill: #7a1f36; stroke: #7a1f36\"/><use xlink:href=\"#m9d64ff9eb6\" x=\"214.181044\" y=\"79.827623\" style=\"fill: #7a1f36; stroke: #7a1f36\"/><use xlink:href=\"#m9d64ff9eb6\" x=\"262.879226\" y=\"53.480904\" style=\"fill: #7a1f36; stroke: #7a1f36\"/><use xlink:href=\"#m9d64ff9eb6\" x=\"311.577408\" y=\"31.4453\" style=\"fill: #7a1f36; stroke: #7a1f36\"/></g></g><g id=\"patch_3\"><path d=\"M 55.911953 147.968906 L 55.911953 23.228906 \" style=\"fill: none; stroke: #000000; stroke-width: 0.8; stroke-linejoin: miter; stroke-linecap: square\"/></g><g id=\"patch_4\"><path d=\"M 323.751953 147.968906 L 323.751953 23.228906 \" style=\"fill: none; stroke: #000000; stroke-width: 0.8; stroke-linejoin: miter; stroke-linecap: square\"/></g><g id=\"patch_5\"><path d=\"M 55.911953 147.968906 L 323.751953 147.968906 \" style=\"fill: none; stroke: #000000; stroke-width: 0.8; stroke-linejoin: miter; stroke-linecap: square\"/></g><g id=\"patch_6\"><path d=\"M 55.911953 23.228906 L 323.751953 23.228906 \" style=\"fill: none; stroke: #000000; stroke-width: 0.8; stroke-linejoin: miter; stroke-linecap: square\"/></g><g id=\"text_6\"><text style=\"font-size: 13.2px; font-family: 'DejaVu Sans', 'Bitstream Vera Sans', 'Computer Modern Sans Serif', 'Lucida Grande', 'Verdana', 'Geneva', 'Lucid', 'Arial', 'Helvetica', 'Avant Garde', sans-serif; text-anchor: middle\" x=\"189.831953\" y=\"17.228906\" transform=\"rotate(-0 189.831953 17.228906)\">g = 9.91 ± 0.20 m/s²</text></g></g><g id=\"axes_2\"><g id=\"patch_7\"><path d=\"M 55.911953 206.180906 L 323.751953 206.180906 L 323.751953 164.600906 L 55.911953 164.600906 z \" style=\"fill: #ffffff\"/></g><g id=\"matplotlib.axis_3\"><g id=\"xtick_5\"><g id=\"line2d_11\"><g><use xlink:href=\"#mdc2657da05\" x=\"68.086499\" y=\"206.180906\" style=\"stroke: #000000; stroke-width: 0.8\"/></g></g><g id=\"text_7\"><text style=\"font-size: 11px; font-family: 'DejaVu Sans', 'Bitstream Vera Sans', 'Computer Modern Sans Serif', 'Lucida Grande', 'Verdana', 'Geneva', 'Lucid', 'Arial', 'Helvetica', 'Avant Garde', sans-serif; text-anchor: middle\" x=\"68.086499\" y=\"221.538328\" transform=\"rotate(-0 68.086499 221.538328)\">0.2</text></g></g><g id=\"xtick_6\"><g id=\"line2d_12\"><g><use xlink:href=\"#mdc2657da05\" x=\"133.017408\" y=\"206.180906\" style=\"stroke: #000000; stroke-width: 0.8\"/></g></g><g id=\"text_8\"><text style=\"font-size: 11px; font-family: 'DejaVu Sans', 'Bitstream Vera Sans', 'Computer Modern Sans Serif', 'Lucida Grande', 'Verdana', 'Geneva', 'Lucid', 'Arial', 'Helvetica', 'Avant Garde', sans-serif; text-anchor: middle\" x=\"133.017408\" y=\"221.538328\" transform=\"rotate(-0 133.017408 221.538328)\">0.4</text></g></g><g id=\"xtick_7\"><g id=\"line2d_13\"><g><use xlink:href=\"#mdc2657da05\" x=\"197.948317\" y=\"206.180906\" style=\"stroke: #000000; stroke-width: 0.8\"/></g></g><g id=\"text_9\"><text style=\"font-size: 11px; font-family: 'DejaVu Sans', 'Bitstream Vera Sans', 'Computer Modern Sans Serif', 'Lucida Grande', 'Verdana', 'Geneva', 'Lucid', 'Arial', 'Helvetica', 'Avant Garde', sans-serif; text-anchor: middle\" x=\"197.948317\" y=\"221.538328\" transform=\"rotate(-0 197.948317 221.538328)\">0.6</text></g></g><g id=\"xtick_8\"><g id=\"line2d_14\"><g><use xlink:href=\"#mdc2657da05\" x=\"262.879226\" y=\"206.180906\" style=\"stroke: #000000; stroke-width: 0.8\"/></g></g><g id=\"text_10\"><text style=\"font-size: 11px; font-family: 'DejaVu Sans', 'Bitstream Vera Sans', 'Computer Modern Sans Serif', 'Lucida Grande', 'Verdana', 'Geneva', 'Lucid', 'Arial', 'Helvetica', 'Avant Garde', sans-serif; text-anchor: middle\" x=\"262.879226\" y=\"221.538328\" transform=\"rotate(-0 262.879226 221.538328)\">0.8</text></g></g><g id=\"text_11\"><text style=\"font-size: 11px; font-family: 'DejaVu Sans', 'Bitstream Vera Sans', 'Computer Modern Sans Serif', 'Lucida Grande', 'Verdana', 'Geneva', 'Lucid', 'Arial', 'Helvetica', 'Avant Garde', sans-serif; text-anchor: middle\" x=\"189.831953\" y=\"236.539187\" transform=\"rotate(-0 189.831953 236.539187)\">hilo (m)</text></g></g><g id=\"matplotlib.axis_4\"><g id=\"ytick_5\"><g id=\"line2d_15\"><g><use xlink:href=\"#m1401503f00\" x=\"55.911953\" y=\"196.226311\" style=\"stroke: #000000; stroke-width: 0.8\"/></g></g><g id=\"text_12\"><text style=\"font-size: 11px; font-family: 'DejaVu Sans', 'Bitstream Vera Sans', 'Computer Modern Sans Serif', 'Lucida Grande', 'Verdana', 'Geneva', 'Lucid', 'Arial', 'Helvetica', 'Avant Garde', sans-serif; text-anchor: end\" x=\"48.911953\" y=\"200.405022\" transform=\"rotate(-0 48.911953 200.405022)\">−0.1</text></g></g><g id=\"ytick_6\"><g id=\"line2d_16\"><g><use xlink:href=\"#m1401503f00\" x=\"55.911953\" y=\"182.012033\" style=\"stroke: #000000; stroke-width: 0.8\"/></g></g><g id=\"text_13\"><text style=\"font-size: 11px; font-family: 'DejaVu Sans', 'Bitstream Vera Sans', 'Computer Modern Sans Serif', 'Lucida Grande', 'Verdana', 'Geneva', 'Lucid', 'Arial', 'Helvetica', 'Avant Garde', sans-serif; text-anchor: end\" x=\"48.911953\" y=\"186.190744\" transform=\"rotate(-0 48.911953 186.190744)\">0.0</text></g></g><g id=\"ytick_7\"><g id=\"line2d_17\"><g><use xlink:href=\"#m1401503f00\" x=\"55.911953\" y=\"167.797756\" style=\"stroke: #000000; stroke-width: 0.8\"/></g></g><g id=\"text_14\"><text style=\"font-size: 11px; font-family: 'DejaVu Sans', 'Bitstream Vera Sans', 'Computer Modern Sans Serif', 'Lucida Grande', 'Verdana', 'Geneva', 'Lucid', 'Arial', 'Helvetica', 'Avant Garde', sans-serif; text-anchor: end\" x=\"48.911953\" y=\"171.976466\" transform=\"rotate(-0 48.911953 171.976466)\">0.1</text></g></g><g id=\"text_15\"><text style=\"font-size: 11px; font-family: 'DejaVu Sans', 'Bitstream Vera Sans', 'Computer Modern Sans Serif', 'Lucida Grande', 'Verdana', 'Geneva', 'Lucid', 'Arial', 'Helvetica', 'Avant Garde', sans-serif; text-anchor: middle\" x=\"15.558281\" y=\"185.390906\" transform=\"rotate(-90 15.558281 185.390906)\">fallo</text></g></g><g id=\"LineCollection_2\"><path d=\"M 68.086499 186.209977 L 68.086499 176.737005 \" clip-path=\"url(#p5ba70bba2d)\" style=\"fill: none; stroke: #7a1f36; stroke-width: 1.5\"/><path d=\"M 116.78468 188.114344 L 116.78468 175.853274 \" clip-path=\"url(#p5ba70bba2d)\" style=\"fill: none; stroke: #7a1f36; stroke-width: 1.5\"/><path d=\"M 165.482862 184.670506 L 165.482862 170.020357 \" clip-path=\"url(#p5ba70bba2d)\" style=\"fill: none; stroke: #7a1f36; stroke-width: 1.5\"/><path d=\"M 214.181044 204.290906 L 214.181044 188.102757 \" clip-path=\"url(#p5ba70bba2d)\" style=\"fill: none; stroke: #7a1f36; stroke-width: 1.5\"/><path d=\"M 262.879226 187.054163 L 262.879226 168.719379 \" clip-path=\"url(#p5ba70bba2d)\" style=\"fill: none; stroke: #7a1f36; stroke-width: 1.5\"/><path d=\"M 311.577408 186.444504 L 311.577408 166.490906 \" clip-path=\"url(#p5ba70bba2d)\" style=\"fill: none; stroke: #7a1f36; stroke-width: 1.5\"/></g><g id=\"line2d_18\"><path d=\"M 55.911953 182.012033 L 323.751953 182.012033 \" clip-path=\"url(#p5ba70bba2d)\" style=\"fill: none; stroke: #000000; stroke-width: 1.5; stroke-linecap: square\"/></g><g id=\"line2d_19\"><g clip-path=\"url(#p5ba70bba2d)\"><use xlink:href=\"#m9d64ff9eb6\" x=\"68.086499\" y=\"181.473491\" style=\"fill: #7a1f36; stroke: #7a1f36\"/><use xlink:href=\"#m9d64ff9eb6\" x=\"116.78468\" y=\"181.983809\" style=\"fill: #7a1f36; stroke: #7a1f36\"/><use xlink:href=\"#m9d64ff9eb6\" x=\"165.482862\" y=\"177.345431\" style=\"fill: #7a1f36; stroke: #7a1f36\"/><use xlink:href=\"#m9d64ff9eb6\" x=\"214.181044\" y=\"196.196832\" style=\"fill: #7a1f36; stroke: #7a1f36\"/><use xlink:href=\"#m9d64ff9eb6\" x=\"262.879226\" y=\"177.886771\" style=\"fill: #7a1f36; stroke: #7a1f36\"/><use xlink:href=\"#m9d64ff9eb6\" x=\"311.577408\" y=\"176.467705\" style=\"fill: #7a1f36; stroke: #7a1f36\"/></g></g><g id=\"patch_8\"><path d=\"M 55.911953 206.180906 L 55.911953 164.600906 \" style=\"fill: none; stroke: #000000; stroke-width: 0.8; stroke-linejoin: miter; stroke-linecap: square\"/></g><g id=\"patch_9\"><path d=\"M 323.751953 206.180906 L 323.751953 164.600906 \" style=\"fill: none; stroke: #000000; stroke-width: 0.8; stroke-linejoin: miter; stroke-linecap: square\"/></g><g id=\"patch_10\"><path d=\"M 55.911953 206.180906 L 323.751953 206.180906 \" style=\"fill: none; stroke: #000000; stroke-width: 0.8; stroke-linejoin: miter; stroke-linecap: square\"/></g><g id=\"patch_11\"><path d=\"M 55.911953 164.600906 L 323.751953 164.600906 \" style=\"fill: none; stroke: #000000; stroke-width: 0.8; stroke-linejoin: miter; stroke-linecap: square\"/></g></g></g><defs><clipPath id=\"p3f81551aab\"><rect x=\"55.911953\" y=\"23.228906\" width=\"267.84\" height=\"124.74\"/></clipPath><clipPath id=\"p5ba70bba2d\"><rect x=\"55.911953\" y=\"164.600906\" width=\"267.84\" height=\"41.58\"/></clipPath></defs></svg>"}]}}, {"nombre": "Una g por cada largo", "codigo": "r = resume(limpia(lee('pendulo.csv'))[0])\nr['g'] = 4 * np.pi**2 * r['L'] / r['T']**2\nr[['L', 'g']].round(2)", "visto": {"scipy": "1.18.1", "valor": {"indice": [""], "columnas": ["L", "g"], "num": [true, true], "filas": [["0", "0.20", "8.98"], ["1", "0.35", "9.38"], ["2", "0.50", "9.39"], ["3", "0.65", "9.48"], ["4", "0.80", "9.59"], ["5", "0.95", "9.61"]], "total": 6}}}, {"nombre": "Tus medidas", "codigo": "mias = pd.DataFrame({\n    'hilo': [30, 30, 60, 60, 90, 90],\n    'crono': ['t1', 't2'] * 3,\n    't10': [11.3, 11.4, 15.7, 15.8, 19.2, 19.1],\n})\nmias['L'] = mias['hilo'] / 100\nmias['T'] = mias['t10'] / 10\nx = ajusta(resume(mias))\nprint(x['g'], x['dg'])", "visto": {"scipy": "1.18.1", "dicho": "9.952845748263464 0.0894502024628444\n"}}], "datos": "from pathlib import Path\n\nLIBRETA = '''# Péndulo. Segundos que tarda en hacer 10 oscilaciones, con cuatro cronómetros.\n# hilo: del nudo a la parte de arriba de la bola, en centímetros.\nhilo;t1;t2;t3;t4\n20;9,33;9,41;9,34;9,43\n35;12,15;12,25;12,19;11,96\n50;14,50;14,52;14,50;14,49\n65;16,46;16,54;14,75;16,35\n80;18,11;18,14;18,11;18,24\n95;19,65;19,82;19,72;19,82\n'''\nPath('pendulo.csv').write_text(LIBRETA, encoding='utf-8')\n\n\nimport matplotlib.pyplot as plt\nimport numpy as np\nimport pandas as pd\nfrom scipy import optimize\n\n\ndef lee(archivo):\n    \"\"\"La libreta del laboratorio: una fila por medida, en metros y segundos.\"\"\"\n    libreta = pd.read_csv(archivo, sep=';', decimal=',', comment='#', encoding='utf-8')\n    medidas = libreta.melt(id_vars='hilo', var_name='crono', value_name='t10')\n    medidas['L'] = medidas['hilo'] / 100\n    medidas['T'] = medidas['t10'] / 10\n    return medidas\n\n\ndef limpia(medidas):\n    \"\"\"Quita las medidas que se apartan más de medio segundo de sus compañeras.\"\"\"\n    normal = medidas.groupby('hilo')['t10'].transform('median')\n    lejos = (medidas['t10'] - normal).abs() > 0.5\n    return medidas[~lejos], medidas[lejos]\n\n\ndef resume(medidas):\n    \"\"\"Una fila por largo: el periodo medio, su cuadrado y las dudas.\"\"\"\n    r = medidas.groupby('L')['T'].agg(T='mean', dispersion='std', veces='count').reset_index()\n    una = (r['dispersion'] ** 2).mean() ** 0.5\n    r['dT'] = una / r['veces'] ** 0.5\n    r['T2'] = r['T'] ** 2\n    r['dT2'] = 2 * r['T'] * r['dT']\n    return r\n\n\ndef recta(L, a, b):\n    return a * L + b\n\n\ndef ajusta(r):\n    \"\"\"La recta que pasa más cerca, y la g que sale de su pendiente.\"\"\"\n    (a, b), cov = optimize.curve_fit(recta, r['L'], r['T2'], sigma=r['dT2'], absolute_sigma=True)\n    g = 4 * np.pi ** 2 / a\n    return {'a': a, 'b': b, 'g': g, 'dg': g * cov[0, 0] ** 0.5 / a}\n\n\ndef dibuja(r, x):\n    \"\"\"Arriba, los puntos y la recta. Abajo, lo que falla cada punto.\"\"\"\n    fig, (arriba, abajo) = plt.subplots(2, 1, sharex=True, height_ratios=[3, 1])\n    arriba.errorbar(r['L'], r['T2'], yerr=r['dT2'], fmt='o', color='#7A1F36')\n    arriba.plot(r['L'], recta(r['L'], x['a'], x['b']), color='black')\n    arriba.set(ylabel='T² (s²)', title=f\"g = {x['g']:.2f} ± {x['dg']:.2f} m/s²\")\n    abajo.errorbar(r['L'], r['T2'] - recta(r['L'], x['a'], x['b']), yerr=r['dT2'], fmt='o', color='#7A1F36')\n    abajo.axhline(0, color='black')\n    abajo.set(xlabel='hilo (m)', ylabel='fallo')\n    return fig"}
```

::::{div}
:class: afondo
### 11 · Mil laboratorios

¿Y si la fórmula de la duda estuviera mal? Se puede comprobar sin fórmulas: **inventa mil laboratorios** con los mismos cronómetros y mira cuánto se separan las mil respuestas.

```python
r = resume(buenas)
azar = np.random.default_rng(0)
salen = []
for _ in range(1000):
    otro = r.copy()
    otro['T2'] = recta(r['L'], x['a'], x['b']) + azar.normal(0, r['dT2'])
    salen.append(ajusta(otro)['g'])
print(round(np.std(salen), 3), round(x['dg'], 3))
```

```text
0.042 0.044
```

Casi lo mismo por dos caminos que no se parecen. Este truco vale también cuando no hay fórmula, y entonces es el único que tienes.

### 12 · No lo sueltes desde muy arriba

La fórmula del periodo es para balanceos pequeños. Con un ángulo mayor tarda un poco más. La primera corrección es multiplicar por 1 + θ²/16, con el ángulo en radianes:

```python
for grados in [5, 10, 20, 40]:
    mas = np.radians(grados)**2 / 16
    print(grados, f'{100 * mas:.2f} %', round(9.80 / (1 + mas)**2, 2))
```

```text
5 0.05 % 9.79
10 0.19 % 9.76
20 0.76 % 9.65
40 3.05 % 9.23
```

A la derecha, la g que creerías haber medido. Con 10 grados, el error ya es como nuestra duda. Con 20, la gravedad te sale mal, y repetir mil veces no lo arregla.
::::

## Conexiones

- Hay dos clases de error. El **aleatorio** baila, y se encoge repitiendo. El **sistemático** empuja siempre hacia el mismo lado, y no se encoge nunca. Los fallos dibujados son la manera de cazar el segundo.
- Convertir una curva en una recta para ver la fórmula es un truco viejo. Por eso existe el papel logarítmico.

```{anywidget} ../widgets/hilo.mjs
{"hilos": [{"libro": "python", "ruta": "/capitulos/csv-math-random", "texto": "El azar, desde el principio."}, {"libro": "r", "ruta": "/capitulos/simulacion", "texto": "Mil experimentos inventados, con R."}, {"libro": "r", "ruta": "/capitulos/modelos", "texto": "La recta, sus dudas y sus fallos."}]}
```

## La grieta

Este es el último capítulo. Has empezado con una operación para muchos números, y acabas con dos trabajos enteros: leer, revisar, calcular, dibujar y entregar.

Las librerías cambiarán. Dentro de unos años, la mitad de los nombres de este libro serán otros. Lo que no cambia es lo que has practicado: **mirar qué hace cada paso, y no creerte un número hasta saber de dónde sale**.

El próximo proyecto ya no está en el libro. Es algo que haces a mano cada mes, y que te aburre.

## Ejercicios

1. **Ponlo bien.** 3.14821 con una duda de 0.0231. 152.38 con una duda de 6.2. 0.00417 con una duda de 0.00037.

2. **¿Diez o cuatro?** Tu cronómetro falla dos décimas. ¿Qué te deja menos duda en el periodo: medir cuatro veces una oscilación, o una vez diez?

3. **¿Dónde está el fallo?** Un grupo saca una g de cada largo y hace la media: 9.40 ± 0.09. Dice que en su instituto hay menos gravedad. Mira las seis, con el tercer ejemplo del taller. ¿Qué ves?

4. **Más repeticiones.** Quieres que la duda de cada media sea la tercera parte. ¿Cuántas medidas por largo necesitas, en vez de cuatro?

5. **La mala, dentro.** Sin quitar la medida del cronómetro 3 sale 9.91 ± 0.20. El 9.80 también cae dentro. ¿Es igual de bueno que el nuestro?

::::{div}
:class: afondo
6. **Con el radio.** Mides la bola y tiene 1.8 cm de radio. Suma ese radio a los largos y ajusta una recta que pase por el cero. ¿Qué g sale, y con qué duda? ¿Por qué ahora sí vale?

7. **El peso de la duda.** ¿Qué pasa si no le das `sigma` a `curve_fit`? Pruébalo. ¿Cambia mucho la g?
::::

## Solucionario

1. 3.15 ± 0.02. 152 ± 6. 0.0042 ± 0.0004.

2. Una vez diez: 0.2 entre 10 son dos centésimas. Cuatro veces una es 0.2 entre la raíz de 4, una décima. Contar gana a repetir, y además cansa menos.

3. No bailan: **suben**. De 8.98 con el hilo corto a 9.61 con el largo. Si fuera azar, estarían desordenadas. Es el radio que falta, que en 20 cm se nota mucho y en 95, poco. La media tapa justo la pista.

4. Treinta y seis: para dividir por 3 hay que multiplicar por 9. A partir de cierto punto sale más a cuenta cambiar la manera de medir.

5. No. Su duda es cuatro o cinco veces mayor. Que el valor de los libros caiga dentro de un margen tan ancho no tiene mérito: también caería un 9.72 o un 10.1.

::::{div}
:class: afondo
6. Sale 9.79 ± 0.02. Con el largo bien medido, la fórmula dice que la recta pasa por el cero, y no hace falta gastar datos en averiguar el corte. Por eso duda menos que la nuestra:

   ```python
   r = resume(limpia(lee('pendulo.csv'))[0])
   (a,), cov = optimize.curve_fit(lambda L, a: a * L, r['L'] + 0.018, r['T2'],
                                  sigma=r['dT2'], absolute_sigma=True)
   g = 4 * np.pi**2 / a
   print(round(g, 2), round(g * cov[0, 0]**0.5 / a, 2))
   ```

   Eso sí: el radio también se mide, y tiene su duda. Si es de un milímetro, hay que contarla.

7. Todos los puntos pesan igual. Sale 9.79, casi lo mismo, porque las dudas de los seis largos se parecen. Se nota cuando hay puntos mucho peores que otros.
::::
