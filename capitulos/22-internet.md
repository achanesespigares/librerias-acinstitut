---
title: "Pedir datos a internet"
subtitle: ¿Qué me contesta un servidor?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

:::{note} Comprobado el 26 de diciembre de 2026
Los resultados salen de requests 2.34.2 y pandas 3.1.2. El taller usa requests 2.33.1. Las peticiones van a la web de este libro, así que necesitas conexión.
:::

## Punto de partida

Vas a una ventanilla y pides un certificado. Te devuelven un sobre. Por fuera lleva un sello: «concedido», «no existe» o «vuelva más tarde». Dentro va el papel.

Si abres el sobre **sin mirar el sello**, puedes acabar archivando una carta de disculpa como si fuera el certificado.

## La pregunta

Las notas de la clase están en otro ordenador, en una dirección web. ¿Cómo las pide un programa? ¿Y cómo sabe si lo que le ha llegado son las notas?

## La idea

Una petición es un viaje de ida y vuelta. Lo que vuelve tiene tres partes:

| En el sobre | Qué es | En Python |
|---|---|---|
| El sello | Un número: 200 es que sí, 404 es que no existe | `r.status_code` |
| Lo de fuera | De qué tipo es lo que hay dentro | `r.headers` |
| El papel | El contenido | `r.text`, `r.json()` |

Los datos suelen venir en **JSON**: listas y diccionarios escritos como texto, casi iguales que los de Python.

## Construcción

Para instalar la librería, `uv add requests`. Con esto empiezan los ejemplos:

```python
import pandas as pd
import requests

WEB = 'https://librerias.antonychanes.com/datos'
```

En esa dirección hay unos datos de prueba, puestos ahí para este capítulo.

### 1 · Primero, sin internet

JSON es solo texto. Python sabe leerlo sin ninguna librería de fuera:

```python
import json

texto = '{"nombre": "Lucía", "nota": 8.5, "repite": false, "tutor": null}'
persona = json.loads(texto)
print(persona)
print(persona['nota'] + 1)
```

```text
{'nombre': 'Lucía', 'nota': 8.5, 'repite': False, 'tutor': None}
9.5
```

Ya no es un texto: es un diccionario, y el 8.5 es un número. `false` se ha vuelto `False` y `null`, `None`.

### 2 · El viaje

:::{tip} Predice
Te equivocas en una letra y pides `clse.json`. ¿Se parará el programa en esa línea?
:::

```{anywidget} ../widgets/viaje.mjs
{"titulo": "Seis respuestas", "etiqueta": "2 · El viaje", "idea": "La línea de Python es siempre igual. Cambia lo que contesta el otro lado.", "programa": "22-internet", "casos": [{"nombre": "Todo bien", "url": "https://librerias.antonychanes.com/datos/clase.json", "t": "Un **200** y un JSON. `r.json()` lo convierte en un diccionario, y a trabajar.", "pide": "GET /datos/clase.json\nHost: librerias.antonychanes.com", "vuelve": {"codigo": 200, "nombre": "OK", "cabeceras": [["Content-Type", "application/json; charset=utf-8"]], "cuerpo": "{\n  \"curso\": \"2026-27\",\n  \"alumnos\": [\n    {\n      \"nombre\": \"Lucía\",\n      \"grupo\": \"2A\",\n      \"notas\": {\n        \"mates\": 8,\n        \"física\": 9\n      }\n    },\n    {\n      \"nombre\": \"Marc\",\n      \"grupo\": \"2A\",\n  …"}, "dice": [["r.status_code", "200", true], ["r.ok", "True", true], ["r.raise_for_status()", "no hace nada", true], ["r.json()", "un diccionario con 'curso' y 'alumnos'", true]]}, {"nombre": "Mal escrita", "url": "https://librerias.antonychanes.com/datos/clse.json", "t": "El programa **no se para**. Para requests el viaje ha ido bien: ha vuelto un sobre. Dentro hay una página de disculpa, y el error salta más tarde, al leerla como JSON.", "pide": "GET /datos/clse.json\nHost: librerias.antonychanes.com", "vuelve": {"codigo": 404, "nombre": "Not Found", "cabeceras": [["Content-Type", "text/html; charset=utf-8"]], "cuerpo": "<!doctype html>\n<title>404</title>\n<h1>No existe</h1>"}, "dice": [["r.status_code", "404", true], ["r.ok", "False", false], ["r.raise_for_status()", "HTTPError", false], ["r.json()", "JSONDecodeError", false]]}, {"nombre": "Pide usuario", "url": "https://ejemplo.org/privado", "t": "El peor caso: dice **200** y no son tus datos. Es la página de entrada. Mira la cabecera: pone `text/html`, no `application/json`.", "pide": "GET /privado\nHost: ejemplo.org", "vuelve": {"codigo": 200, "nombre": "OK", "cabeceras": [["Content-Type", "text/html; charset=utf-8"]], "cuerpo": "<!doctype html>\n<title>Inicia sesión</title>\n<h1>Escribe tu usuario</h1>"}, "dice": [["r.status_code", "200", true], ["r.ok", "True", true], ["r.raise_for_status()", "no hace nada", true], ["r.json()", "JSONDecodeError", false]]}, {"nombre": "Demasiadas", "url": "https://ejemplo.org/muchas", "t": "El **429** quiere decir «vas muy deprisa». `Retry-After` te dice cuántos segundos esperar. Hazle caso o te cerrarán la puerta.", "pide": "GET /muchas\nHost: ejemplo.org", "vuelve": {"codigo": 429, "nombre": "Too Many Requests", "cabeceras": [["Content-Type", "application/json; charset=utf-8"], ["Retry-After", "60"]], "cuerpo": "{\"error\": \"Demasiadas peticiones\"}"}, "dice": [["r.status_code", "429", true], ["r.ok", "False", false], ["r.raise_for_status()", "HTTPError", false], ["r.json()", "un diccionario con 'error'", true]]}, {"nombre": "Muy lento", "url": "https://ejemplo.org/lento", "espera": 0.5, "t": "Ha pasado el tiempo de `timeout` y requests se rinde. Sin `timeout`, tu programa **se quedaría esperando para siempre**.", "pide": "GET /lento\nHost: ejemplo.org", "error": "ReadTimeout"}, {"nombre": "Sin conexión", "url": "https://ejemplo.org/notas", "apagado": true, "t": "No hay sobre porque no se ha llegado: no hay red, o ese ordenador está apagado. Aquí sí se para en la primera línea.", "pide": "GET /notas\nHost: ejemplo.org", "error": "ConnectionError"}]}
```

Los que empiezan por 2 son que sí. Por 4, que **tú** has pedido algo mal. Por 5, que se ha estropeado **el otro lado**.

### 3 · La receta

Tres líneas que sirven casi siempre:

```python
r = requests.get(f'{WEB}/clase.json', timeout=10)
r.raise_for_status()
datos = r.json()
```

- `timeout=10` espera diez segundos como mucho.
- `raise_for_status()` mira el sello. Si es un 4 o un 5, **se para ahí**, con el número en el mensaje. Si es que sí, no hace nada.
- `r.json()` abre el sobre.

```python
print(datos['curso'], len(datos['alumnos']))
print(datos['alumnos'][0])
```

```text
2026-27 4
{'nombre': 'Lucía', 'grupo': '2A', 'notas': {'mates': 8, 'física': 9}}
```

### 4 · Del JSON a la tabla

:::{tip} Predice
Cada alumno lleva dentro otro diccionario, con sus notas. En una tabla, ¿dónde irá a parar?
:::

```{anywidget} ../widgets/aplana.mjs
{"titulo": "¿De qué línea sale cada celda?", "etiqueta": "4 · Aplanar", "idea": "Toca una celda de la tabla y mira de dónde viene. Aquí están los dos primeros alumnos.", "programa": "22-internet", "archivo": "clase.json", "filas": 2, "variantes": [{"nombre": "DataFrame", "codigo": "pd.DataFrame(alumnos)", "t": "Las notas de cada alumno han acabado **metidas en una sola celda**, con llaves y todo. Con eso no se puede hacer una media.", "columnas": ["nombre", "grupo", "notas"], "filas": [[["Lucía", [2, 2]], ["2A", [3, 3]], ["{'mates': 8, 'física': 9}", [4, 7]]], [["Marc", [10, 10]], ["2A", [11, 11]], ["{'mates': 6, 'física': 5}", [12, 15]]]]}, {"nombre": "json_normalize", "codigo": "pd.json_normalize(alumnos)", "t": "Abre los diccionarios de dentro. El nombre de la columna dice el camino: `notas.mates` es la `mates` que hay dentro de `notas`.", "columnas": ["nombre", "grupo", "notas.mates", "notas.física"], "filas": [[["Lucía", [2, 2]], ["2A", [3, 3]], ["8", [5, 5]], ["9", [6, 6]]], [["Marc", [10, 10]], ["2A", [11, 11]], ["6", [13, 13]], ["5", [14, 14]]]]}], "lineas": ["[", "  {", "    \"nombre\": \"Lucía\",", "    \"grupo\": \"2A\",", "    \"notas\": {", "      \"mates\": 8,", "      \"física\": 9", "    }", "  },", "  {", "    \"nombre\": \"Marc\",", "    \"grupo\": \"2A\",", "    \"notas\": {", "      \"mates\": 6,", "      \"física\": 5", "    }", "  }", "]"]}
```

### 5 · Pedir con condiciones

Muchos servidores dejan filtrar. Las condiciones van detrás de un `?`, y no hace falta escribirlas a mano:

```python
ficha = requests.Request('GET', 'https://ejemplo.org/notas',
                         params={'grupo': '2A', 'materia': 'física y química'})
print(ficha.prepare().url)
```

```text
https://ejemplo.org/notas?grupo=2A&materia=f%C3%ADsica+y+qu%C3%ADmica
```

Con `requests.get(url, params={…}, timeout=10)` es lo mismo, y además lo pide. Fíjate en la dirección: las tildes y los espacios no se pueden escribir tal cual, y requests **los ha traducido**. Si pegas tú los trozos con una f-string, eso falla un día.

### 6 · Vienen por páginas

Cuando hay mucho, el servidor lo da a trozos, y cada trozo dice dónde está el siguiente:

```python
url, filas = f'{WEB}/notas-1.json', []
while url:
    r = requests.get(url, timeout=10)
    r.raise_for_status()
    pagina = r.json()
    filas += pagina['datos']
    url = pagina['siguiente']

notas = pd.DataFrame(filas)
print(len(notas), 'notas,', notas['nota'].mean().round(2), 'de media')
```

```text
8 notas, 7.62 de media
```

En la última página, `siguiente` es `null`, que en Python es `None`, y el bucle acaba. Si te quedas con la primera, la media sale mal **y no hay ningún aviso**. Mira siempre si hay más.

### 7 · Buenos modales

- **Guarda una copia.** Pide una vez, escribe el archivo y trabaja con él. Vas más rápido y no molestas.
- **No corras.** En un bucle largo, pon un `time.sleep(1)` entre petición y petición.
- **Lee las condiciones.** Que una página se vea no quiere decir que puedas copiarla entera.
- **La clave, fuera del código.** Muchos servicios te dan una. Guárdala en una variable del sistema y léela con `os.environ['MI_CLAVE']`. Si la escribes en el programa, acabará en GitHub.
- **Con datos de alumnos, no.** No mandes nombres ni notas a un servicio de fuera sin permiso del centro.

### 8 · Ahora tú

```{anywidget} ../widgets/taller.mjs
{"titulo": "Pruébalo tú", "etiqueta": "8 · Taller", "libreria": "requests", "idea": "Están `requests`, `pd` y la dirección `WEB`. Los archivos son `clase.json`, `notas-1.json`, `notas-2.json` y `notas-3.json`.", "programa": "22-internet", "ejemplos": [{"nombre": "La receta", "codigo": "r = requests.get(f'{WEB}/clase.json', timeout=10)\nr.raise_for_status()\npd.json_normalize(r.json()['alumnos'])", "visto": {"requests": "2.34.2", "valor": {"indice": [""], "columnas": ["nombre", "grupo", "notas.mates", "notas.física"], "num": [false, false, true, true], "filas": [["0", "Lucía", "2A", "8.0", "9"], ["1", "Marc", "2A", "6.0", "5"], ["2", "Aisha", "2B", "9.0", "10"], ["3", "Pau", "2B", "4.5", "6"]], "total": 4}}}, {"nombre": "El sello y el sobre", "codigo": "r = requests.get(f'{WEB}/clase.json', timeout=10)\nprint(r.status_code)\nprint(r.headers['Content-Type'])\nprint(r.text[:60])", "visto": {"requests": "2.34.2", "dicho": "200\napplication/json; charset=utf-8\n{\n  \"curso\": \"2026-27\",\n  \"alumnos\": [\n    {\n      \"nombre\":\n"}}, {"nombre": "Todas las páginas", "codigo": "url, filas = f'{WEB}/notas-1.json', []\nwhile url:\n    r = requests.get(url, timeout=10)\n    r.raise_for_status()\n    pagina = r.json()\n    filas += pagina['datos']\n    url = pagina['siguiente']\npd.DataFrame(filas).pivot(index='nombre', columns='materia', values='nota')", "visto": {"requests": "2.34.2", "valor": {"indice": ["nombre"], "columnas": ["física", "lengua", "mates"], "num": [true, true, true], "filas": [["Aisha", "10.0", "NaN", "9.0"], ["Lucía", "9.0", "7.0", "8.0"], ["Marc", "5.0", "7.0", "6.0"]], "total": 3}}}, {"nombre": "Sin https", "codigo": "requests.get('librerias.antonychanes.com/datos/clase.json', timeout=10)", "visto": {"requests": "2.34.2", "error": {"tipo": "MissingSchema", "texto": "Invalid URL 'librerias.antonychanes.com/datos/clase.json': No scheme supplied. Perhaps you meant https://librerias.antonychanes.com/datos/clase.json?", "linea": 1}}}, {"nombre": "Una que no existe", "codigo": "r = requests.get(f'{WEB}/clse.json', timeout=10)\nr.raise_for_status()", "visto": {"requests": "2.34.2", "error": {"tipo": "HTTPError", "texto": "404 Client Error: Not Found for url: https://librerias.antonychanes.com/datos/clse.json", "linea": 2}}}], "datos": "import pandas as pd\nimport requests\n\nWEB = 'https://librerias.antonychanes.com/datos'"}
```

Y uno de verdad, que no es nuestro. [Nager.Date](https://date.nager.at) da los festivos de muchos países, gratis y sin clave. Cópialo en el taller:

```python
r = requests.get('https://date.nager.at/api/v3/PublicHolidays/2027/ES', timeout=10)
r.raise_for_status()
pd.DataFrame(r.json())[['date', 'localName', 'counties']]
```

El 26 de diciembre de 2026 contestaba con 36 filas. `counties` dice en qué comunidades es fiesta; `ES-CT` es Cataluña, y si está vacío, en todas. Es un servicio ajeno: puede cambiar o cerrar. Antes de poner un examen, compruébalo en el calendario oficial.

::::{div}
:class: afondo
### 9 · Volver a intentarlo

Un 429 o un 503 suelen arreglarse esperando. requests puede hacerlo solo:

```python
from requests.adapters import HTTPAdapter
from urllib3.util import Retry

sesion = requests.Session()
reintentos = Retry(total=3, backoff_factor=1, status_forcelist=[429, 503])
sesion.mount('https://', HTTPAdapter(max_retries=reintentos))
r = sesion.get(f'{WEB}/clase.json', timeout=10)
```

Espera cada vez más entre intento e intento, y respeta el `Retry-After`. No pongas el 404 en la lista: lo que no existe no va a aparecer por insistir.

### 10 · Por qué en el taller algunas webs no van

Prueba a pedir la página de un periódico en el taller. Saldrá `ConnectionError`, y desde tu ordenador el mismo programa funciona.

El taller corre **dentro de una página web**, y el navegador no deja que una página lea lo que hay en otra si esa otra no da permiso. Se llama CORS, y te protege: sin él, cualquier web podría leer tu correo abierto en otra pestaña.
::::

## Conexiones

- Tu navegador hace esto mismo cada vez que abres una página: pide, mira el número y pinta lo que hay en el sobre.
- `r.json()` da diccionarios y listas. Todo lo del [capítulo 7](07-la-tabla.md) en adelante vale igual, venga la tabla de donde venga.

```{anywidget} ../widgets/hilo.mjs
{"hilos": [{"libro": "python", "ruta": "/capitulos/diccionarios", "texto": "Diccionarios dentro de listas dentro de diccionarios."}, {"libro": "frontend", "ruta": "/capitulos/datos", "texto": "Pedir datos desde una página, con `fetch`."}, {"libro": "ciberseguridad", "ruta": "/capitulos/https", "texto": "Quién puede leer la petición por el camino."}]}
```

## La grieta

Has pedido los datos, los has juntado y tienes la media. Ahora hay que enseñárselo a la jefa de estudios.

No tiene Python, ni ganas. Tiene Excel. Es el [capítulo 23](23-excel.md).

## Ejercicios

1. **Lee el sello.** ¿De quién es la culpa en cada caso: 404, 500, 429, 200 con una página de entrada dentro?

2. **Una tabla.** De `clase.json`, saca la media de matemáticas de cada grupo.

3. **¿Dónde está el fallo?** Un programa hace `datos = requests.get(url, timeout=10).json()` y a veces se para con `JSONDecodeError`. Quien lo usa dice que «el JSON viene roto». ¿Qué está pasando, y qué línea falta?

4. **Sin páginas.** Con `notas-1.json` solo, ¿qué media de notas sale? ¿Y con todas?

5. **Guardar la copia.** Escribe un programa que pida `clase.json` solo si no lo tienes ya en el disco.

::::{div}
:class: afondo
6. **Las claves.** Subes un programa a GitHub con tu clave dentro. Te das cuenta y la borras en el siguiente cambio. ¿Ya está?

7. **Cuánto se tarda.** Tienes que pedir 3000 páginas, con un segundo de pausa entre una y otra. ¿Cuánto tardará, como poco? ¿Qué harías para no empezar de cero si se corta?
::::

## Solucionario

1. 404, tuya: esa dirección no existe. 500, del servidor. 429, tuya: vas demasiado deprisa. El último, tuya también: hacía falta entrar con usuario, y el 200 engaña.

2. `pd.json_normalize(datos['alumnos']).groupby('grupo')['notas.mates'].mean()`. Salen 7.0 en el 2A y 6.75 en el 2B.

3. Lo que llega no es JSON: es la página de un error, porque el servidor ha contestado con un 404, un 429 o un 500. Falta `r.raise_for_status()` antes de `r.json()`, y así el mensaje diría el número.

4. Con la primera página, 8.0. Con las tres, 7.62.

5. Con `Path.exists`:

   ```python
   from pathlib import Path
   copia = Path('clase.json')
   if not copia.exists():
       r = requests.get(f'{WEB}/clase.json', timeout=10)
       r.raise_for_status()
       copia.write_text(r.text, encoding='utf-8')
   datos = json.loads(copia.read_text(encoding='utf-8'))
   ```

::::{div}
:class: afondo
6. No. Git guarda la historia: en el cambio anterior sigue escrita, y hay programas que se dedican a buscarlas. Hay que **anular la clave** en el servicio y pedir otra.

7. 3000 segundos son 50 minutos, más lo que tarde cada respuesta. Guarda cada página en su archivo al recibirla, y al empezar sáltate las que ya estén.
::::
