---
title: "Instalar sin romper nada"
subtitle: ¿Dónde acaba lo que instalo?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

:::{note} Este capítulo caduca
Las órdenes cambian poco, y las versiones, mucho. Comprobado el 25 de diciembre de 2026, con Python 3.14, pip 26.3.1, pandas 3.1.2 y la documentación de uv de ese día.
:::

## Punto de partida

Compartes piso y hay una sola nevera. Compras leche, alguien la cambia por otra que le gusta más, y tu receta sale mal.

Nadie ha hecho nada raro. El problema es que **hay una nevera para todos**.

## La pregunta

Escribes `pip install pandas` y funciona. Meses después instalas otra cosa y un programa tuyo deja de ir. Si no lo has tocado, ¿qué ha cambiado?

## La idea

Instalar es **copiar archivos en una carpeta**. Python la mira cada vez que encuentra un `import`. La clave es en qué carpeta.

| Pieza | Qué es |
|---|---|
| PyPI | El almacén público de donde salen los paquetes |
| `pip` | Quien los trae y los deja en la carpeta |
| Entorno, `.venv` | Una carpeta de paquetes para **un solo proyecto** |
| `requirements.txt` | La lista de lo que ese proyecto necesita |

Con un entorno por proyecto, cada uno tiene su nevera.

## Construcción

### 1 · Si solo quieres probar

Para este libro no hace falta instalar nada. El [taller](12-agrupar.md) de los capítulos ya trae pandas, y en Google Colab también está.

Colab tiene su propia versión, y no la eliges tú. Mírala siempre:

```python
import pandas as pd
print(pd.__version__)
```

Lo que viene ahora es para cuando trabajas en tu ordenador.

### 2 · El choque

:::{tip} Predice
Tienes un proyecto que necesita pandas 3 y otro que necesita pandas 2. Instalas el 2. ¿Qué pasa con el 3?
:::

```{anywidget} ../widgets/carpetas.mjs
{"titulo": "Dos proyectos, dos pandas", "etiqueta": "2 · El choque", "idea": "Los dos programas son de verdad, y lo que sale también. Empieza por una sola carpeta para todos.", "modos": [{"nombre": "Todo en la misma", "pasos": [{"donde": "En cualquier sitio", "orden": "pip install pandas", "dice": ["Successfully installed numpy-2.5.5 pandas-3.1.2 python-dateutil-4.0.0 tzdata-2026.6"], "comun": "3.1.2", "nuevo": {"va": "bien", "sale": "Sale 23.0."}, "texto": "Pides una pieza y llegan cuatro: pandas trae las que necesita. El proyecto nuevo funciona."}, {"donde": "En la carpeta del proyecto viejo", "orden": "python programa.py", "dice": ["4.5"], "comun": "3.1.2", "nuevo": {"va": "bien", "sale": "Sale 23.0."}, "viejo": {"va": "calla", "sale": "Ada sigue con 4.5. Debería tener un 5."}, "texto": "Abres un programa del año pasado, que le ponía un 5 a Ada. Con pandas 3, esa línea **ya no cambia nada**. Sale un aviso, pero el programa sigue y da otro número."}, {"donde": "En cualquier sitio", "orden": "pip install pandas==2.3.3", "dice": ["Found existing installation: pandas 3.1.2", "Successfully uninstalled pandas-3.1.2", "Successfully installed pandas-2.3.3 pytz-2026.6"], "comun": "2.3.3", "nuevo": {"va": "mal", "sale": "No existe `pd.col`: llegó con pandas 3."}, "viejo": {"va": "bien", "sale": "Ada tiene un 5.0."}, "texto": "Pides la versión antigua y pip **quita la otra**: en una carpeta solo cabe un pandas. Arreglas el viejo y rompes el nuevo."}]}, {"nombre": "Una para cada uno", "pasos": [{"donde": "En la carpeta del proyecto nuevo", "orden": "python -m venv .venv", "nuevo": {"v": ""}, "texto": "Creas una carpeta, `.venv`, dentro del proyecto. Es un Python para él solo, y está casi vacío. No contesta nada: es que ha ido bien."}, {"donde": "En la carpeta del proyecto nuevo, con su entorno activado", "orden": "python -m pip install pandas", "dice": ["Successfully installed numpy-2.5.5 pandas-3.1.2 python-dateutil-4.0.0 tzdata-2026.6"], "nuevo": {"v": "3.1.2", "va": "bien", "sale": "Sale 23.0."}, "texto": "Lo que instalas cae en esa carpeta, y en ninguna más."}, {"donde": "En la carpeta del proyecto viejo", "orden": "python -m venv .venv", "nuevo": {"v": "3.1.2", "va": "bien", "sale": "Sale 23.0."}, "viejo": {"v": ""}, "texto": "El otro proyecto, con su propia carpeta. No sabe nada de la primera."}, {"donde": "En la carpeta del proyecto viejo, con su entorno activado", "orden": "python -m pip install pandas==2.3.3", "dice": ["Successfully installed … pandas-2.3.3 pytz-2026.6 …"], "nuevo": {"v": "3.1.2", "va": "bien", "sale": "Sale 23.0."}, "viejo": {"v": "2.3.3", "va": "bien", "sale": "Ada tiene un 5.0."}, "texto": "Dos pandas distintos en el mismo ordenador, y **los dos programas funcionan**. Nadie ha quitado nada a nadie."}]}]}
```

Lo peor no es el programa que se para. Es el del segundo paso: **sigue funcionando y da otro resultado**.

### 3 · Crear el entorno

Se hace una vez por proyecto, dentro de su carpeta:

| | En Mac o Linux | En Windows, con PowerShell |
|---|---|---|
| Crear | `python3 -m venv .venv` | `python -m venv .venv` |
| Activar | `source .venv/bin/activate` | `.venv\Scripts\Activate.ps1` |
| Instalar | `python -m pip install pandas` | `python -m pip install pandas` |
| Salir | `deactivate` | `deactivate` |

Al activarlo, el nombre del entorno suele salir al principio de la línea. Desde ahí, `python` es el de ese proyecto.

Hay que activarlo cada vez que abres una terminal. Si usas un editor como VS Code, elige en él el Python de `.venv`.

¿Por qué `python -m pip` y no `pip` a secas? Porque puede haber varios Python en tu ordenador. Así instala **el mismo que va a ejecutar tu programa**.

### 4 · «Lo he instalado y dice que no existe»

Es el error más corriente de todos:

```text
ModuleNotFoundError: No module named 'pandas'
```

Casi siempre está bien instalado, pero **en otra carpeta**. Pregunta a Python quién es, desde el mismo sitio donde falla:

```python
import sys
print(sys.executable)
```

Si la ruta no pasa por tu `.venv`, no has activado el entorno, o el editor usa otro Python.

Y una trampa: no llames `pandas.py` a un programa tuyo. Python mira primero en tu carpeta, así que `import pandas` cargaría **tu archivo** y no la librería.

### 5 · La lista

El entorno no se comparte. Se comparte la lista de lo que lleva:

```text
pandas==3.1.2
matplotlib==3.11.2
```

Se guarda como `requirements.txt`. Quien reciba el proyecto crea su entorno y pide todo de una vez:

```text
python -m pip install -r requirements.txt
```

Los dos iguales fijan la versión. Sin ellos llega la de ese día, y ya has visto lo que puede pasar.

La carpeta `.venv` **se puede borrar sin miedo**: con la lista se rehace en un momento. Por eso no se envía ni se guarda en Git. Tampoco se mueve de sitio, porque lleva dentro rutas de tu ordenador. Si cambias el proyecto de carpeta, bórrala y créala otra vez.

### 6 · uv, todo en una herramienta

`uv` hace lo mismo con menos pasos. Crea el entorno, instala, escribe la lista y ejecuta:

```text
uv init notas
cd notas
uv add pandas
uv run programa.py
```

No hay que activar nada: `uv run` usa el entorno del proyecto. En `pyproject.toml` queda lo que has pedido. En `uv.lock`, la versión exacta de cada pieza, también de las que han venido detrás.

Los dos archivos se guardan en Git. `.venv`, no. Se instala siguiendo [su página oficial](https://docs.astral.sh/uv/).

¿Cuál uso? Con `venv` y `pip` entiendes lo que pasa, y suelen venir con Python. Cuando lo tengas claro, uv es más cómodo.

::::{div}
:class: afondo
### 7 · Cuando Python no te deja

En algunos ordenadores, `pip install` fuera de un entorno contesta esto:

```text
error: externally-managed-environment

× This environment is externally managed
```

No está roto. Ese Python lo cuida otro, como el sistema operativo, y ha dejado un aviso para que `pip` no lo toque. Dentro de un entorno, `pip` funciona como siempre.

El mensaje ofrece también `--break-system-packages`. El nombre lo dice todo: puede romper los paquetes del sistema. Crea un entorno y no te hará falta.

### 8 · Qué hay dentro de `.venv`

Poca cosa. Tres carpetas y un archivo, `pyvenv.cfg`:

```text
include-system-site-packages = false
version = 3.14.11
```

La primera línea es la que separa: «no mires los paquetes del sistema». La carpeta `bin`, o `Scripts` en Windows, lleva el `python` del proyecto. Y en `lib` está `site-packages`, donde cae lo que instalas.

Activar solo hace una cosa: pone esa carpeta `bin` la primera de la lista donde tu terminal busca los programas. Por eso también puedes escribir `.venv/bin/python programa.py` sin activar nada.

En Mac y Linux, Python 3.14 deja además una broma en `bin`: un `𝜋thon`.
::::

## Conexiones

- Un entorno no protege de un paquete malo: ese programa puede leer tus archivos igual que tú. Separa versiones, no peligros.
- Es la misma idea que las variables de una función: lo de dentro no se mezcla con lo de fuera.

```{anywidget} ../widgets/hilo.mjs
{"hilos": [{"libro": "python", "ruta": "/capitulos/modulos", "texto": "El volumen 1: qué hace `import` y en qué carpetas busca."}, {"libro": "ciberseguridad", "ruta": "/capitulos/piezas", "texto": "Las piezas de otros: de quién te fías cuando instalas."}]}
```

## La grieta

Ya sabes dónde cae lo que instalas. Pero en PyPI puede publicar cualquiera, y hay varias librerías para casi todo.

¿Cómo sabes cuál elegir? Es el [capítulo 2](02-elegir.md).

## Ejercicios

1. **¿Dónde está?** Has instalado pandas y tu editor dice `No module named 'pandas'`. ¿Qué dos líneas escribes para averiguar qué pasa?

2. **El trabajo en grupo.** Vas a pasar tu proyecto a una compañera. ¿Qué le mandas: `programa.py`, `requirements.txt`, `.venv`?

3. **La mudanza.** Cambias el proyecto de carpeta y el entorno deja de funcionar. ¿Qué haces?

4. **La lista floja.** Un `requirements.txt` solo dice `pandas`. Hoy funciona. ¿Qué puede pasar dentro de un año?

5. **Nombre peligroso.** Practicas con números al azar y guardas el programa como `random.py`. ¿Qué pasará con `import random`?

::::{div}
:class: afondo
6. **Entre medias.** `pandas>=3,<4` acepta un margen de versiones. ¿Cuáles entran: 2.3.3, 3.0.2, 3.1.2, 4.0.0?

7. **Sin activar.** Tu terminal no te deja activar el entorno. ¿Cómo instalas pandas en él y ejecutas `programa.py`, en Mac o Linux?
::::

## Solucionario

1. `import sys` y `print(sys.executable)`. Si la ruta no pasa por tu `.venv`, el editor usa otro Python: elige el del proyecto.

2. El programa y la lista. El entorno no: ella crea el suyo e instala con `python -m pip install -r requirements.txt`.

3. Borrar `.venv`, crearlo otra vez e instalar desde la lista. No se pierde nada tuyo, porque ahí dentro no hay código tuyo.

4. Llegará otra versión de pandas. El programa puede pararse o, peor, dar otro resultado sin pararse. Se arregla fijándola: `pandas==3.1.2`.

5. Python encontrará primero tu archivo, y no el de Python. Cámbiale el nombre, por ejemplo a `azar.py`.

::::{div}
:class: afondo
6. 3.0.2 y 3.1.2. La 2.3.3 no llega a 3, y la 4.0.0 ya no es menor que 4.

7. Con la ruta entera: `.venv/bin/python -m pip install pandas` y después `.venv/bin/python programa.py`.
::::
