---
title: "Fechas"
subtitle: ¿Cuántas clases hubo en marzo?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

:::{note} Comprobado el 26 de diciembre de 2026
Los resultados salen de pandas 3.1.2. El taller usa pandas 3.0.2, que es la que hay para el navegador. Los resultados son los mismos.
:::

:::{note} Este capítulo es entero «A fondo»
Si vas por la ruta base, puedes pasar al siguiente. Quédate con una idea: una fecha se convierte con `pd.to_datetime`, y desde ahí se puede ordenar, restar y agrupar.
:::

## Punto de partida

¿Cuántos días faltan para el 7 de abril? Nadie resta 7 menos 27. Miras el **calendario** y cuentas.

En el calendario, una fecha no es un texto ni tres números. Es **un sitio**. Hay uno antes y uno después, y entre dos sitios hay una distancia.

## La pregunta

Tienes seis clases apuntadas con su fecha: `'27/02/2026'`, `'02/03/2026'`… ¿Cuántas horas diste en marzo? ¿Y qué semana no diste ninguna?

## La idea

`pd.to_datetime` pone cada texto en su sitio del calendario. Desde ahí se puede hacer lo que con un texto no:

| Quieres | Escribes |
|---|---|
| Ordenar y comparar | `sort_values('dia')`, `dia >= '2026-03-01'` |
| Una parte | `dia.dt.month`, `dia.dt.year`, `dia.dt.day_of_week` |
| La distancia entre dos | Una resta |
| Agrupar por meses o semanas | `resample` |

El `.dt` es para las fechas lo que `.str` para los textos.

## Construcción

### 1 · El texto no sirve

:::{tip} Predice
Ordenas las fechas como texto, de menor a mayor. ¿Cuál sale primero, la de febrero?
:::

```{anywidget} ../widgets/tabla.mjs
{"titulo": "Ordenar textos, ordenar fechas", "etiqueta": "1 · El texto no sirve", "idea": "Son las mismas seis clases. Mira la primera fila en cada caso.", "programa": "15-clases", "variantes": [{"nombre": "Por la columna de texto", "codigo": "clases.sort_values('fecha')", "pide": [{"b": [{"e": "clases[['fecha','horas']]", "n": "clases", "cols": ["fecha"]}], "t": "Van seguidas, de febrero a abril."}, {"b": [{"e": "clases[['fecha','horas']].sort_values('fecha')", "n": "", "cols": ["fecha"], "filas": "clases.sort_values('fecha').index == 0"}], "t": "Se ordena letra a letra, y el día va delante. **La clase de febrero ha quedado entre las de marzo**, y la de abril, la segunda."}], "escenas": [{"b": [{"k": "tabla", "n": "clases", "s": "6 × 2", "ix": "", "cols": ["fecha", "horas"], "num": [false, true], "f": [["0", "27/02/2026", "2"], ["1", "02/03/2026", "1"], ["2", "09/03/2026", "2"], ["3", "16/03/2026", "2"], ["4", "30/03/2026", "1"], ["5", "07/04/2026", "3"]], "rc": [0]}], "t": "Van seguidas, de febrero a abril."}, {"b": [{"k": "tabla", "n": "", "s": "6 × 2", "ix": "", "cols": ["fecha", "horas"], "num": [false, true], "f": [["1", "02/03/2026", "1"], ["5", "07/04/2026", "3"], ["2", "09/03/2026", "2"], ["3", "16/03/2026", "2"], ["0", "27/02/2026", "2"], ["4", "30/03/2026", "1"]], "filas": [4], "rc": [0]}], "t": "Se ordena letra a letra, y el día va delante. **La clase de febrero ha quedado entre las de marzo**, y la de abril, la segunda."}]}, {"nombre": "Por la columna de fechas", "codigo": "clases.sort_values('dia', ascending=False)", "pide": [{"b": [{"e": "clases", "dt": 1, "cols": ["dia"]}], "t": "`dia` es la misma fecha, convertida. Su tipo es `datetime64`."}, {"b": [{"e": "clases.sort_values('dia', ascending=False)", "n": "", "cols": ["dia"]}], "t": "La más reciente, primero. Ahora sí."}], "escenas": [{"b": [{"k": "tabla", "n": "clases", "s": "6 × 3", "ix": "", "cols": ["fecha", "horas", "dia"], "num": [false, true, false], "f": [["0", "27/02/2026", "2", "2026-02-27"], ["1", "02/03/2026", "1", "2026-03-02"], ["2", "09/03/2026", "2", "2026-03-09"], ["3", "16/03/2026", "2", "2026-03-16"], ["4", "30/03/2026", "1", "2026-03-30"], ["5", "07/04/2026", "3", "2026-04-07"]], "dt": ["str", "int64", "datetime64[us]"], "rc": [2]}], "t": "`dia` es la misma fecha, convertida. Su tipo es `datetime64`."}, {"b": [{"k": "tabla", "n": "", "s": "6 × 3", "ix": "", "cols": ["fecha", "horas", "dia"], "num": [false, true, false], "f": [["5", "07/04/2026", "3", "2026-04-07"], ["4", "30/03/2026", "1", "2026-03-30"], ["3", "16/03/2026", "2", "2026-03-16"], ["2", "09/03/2026", "2", "2026-03-09"], ["1", "02/03/2026", "1", "2026-03-02"], ["0", "27/02/2026", "2", "2026-02-27"]], "rc": [2]}], "t": "La más reciente, primero. Ahora sí."}]}]}
```

### 2 · Convertir, diciendo el formato

```python
clases['dia'] = pd.to_datetime(clases['fecha'], format='%d/%m/%Y')
print(clases['dia'][0])
```

```text
2026-02-27 00:00:00
```

`%d` es el día, `%m` el mes e `%Y` el año con cuatro cifras. En el [capítulo 8](08-leer.md) usaste `dayfirst=True`. Con `format` es más seguro: si una fecha viene de otra manera, da un error en vez de adivinar.

Para escribirla al revés, `strftime`, con las mismas letras: `clases['dia'].dt.strftime('%d/%m/%Y')`. Hazlo al final, porque **vuelve a ser texto**.

### 3 · ¿Cuántas en marzo?

```python
marzo = clases[clases['dia'].dt.month == 3]
print(len(marzo), marzo['horas'].sum())
```

```text
4 6
```

Cuatro clases y seis horas. Cuidado si la tabla tiene varios años: `month == 3` son **todos los marzos**. Para uno solo, pide también el año.

Y si quieres todos los meses de una vez:

:::{tip} Predice
Entre el 16 y el 30 de marzo hay una semana sin clases. Al agrupar por semanas, ¿saldrá con un cero, o no saldrá?
:::

```{anywidget} ../widgets/calendario.mjs
{"titulo": "Seis clases, tres repartos", "etiqueta": "3 · Agrupar fechas", "idea": "En vino, los días con clase y sus horas. Toca un montón de la lista para ver sus días.", "programa": "15-clases", "desde": "2026-02-23", "semanas": 7, "variantes": [{"nombre": "Por mes", "por": "mes", "codigo": "clases.resample('MS', on='dia')['horas'].sum()", "cae": "clases['dia'].dt.to_period('M').dt.start_time.dt.date", "texto": "Marzo tiene 6 horas. `'MS'` viene de «month start»: a cada montón le pone de nombre **el primer día del mes**. Con `'ME'` sería el último.", "sal": [["2026-02-01", 2], ["2026-03-01", 6], ["2026-04-01", 3]], "en": [0, 1, 1, 1, 1, 2]}, {"nombre": "Por semana", "por": "semana", "codigo": "clases.resample('W', on='dia')['horas'].sum()", "cae": "clases['dia'].dt.to_period('W').dt.end_time.dt.date", "texto": "Siete semanas, y cada una lleva de nombre **su domingo**. La del 29 de marzo no tuvo clase y sale igual, con un cero.", "sal": [["2026-03-01", 2], ["2026-03-08", 1], ["2026-03-15", 2], ["2026-03-22", 2], ["2026-03-29", 0], ["2026-04-05", 1], ["2026-04-12", 3]], "en": [0, 1, 2, 3, 5, 6]}, {"nombre": "Por día de la semana", "por": "dia", "codigo": "clases.groupby(clases['dia'].dt.day_of_week)['horas'].sum()", "cae": "clases['dia'].dt.day_of_week", "nombres": ["0 · lunes", "1 · martes", "2 · miércoles", "3 · jueves", "4 · viernes", "5 · sábado", "6 · domingo"], "texto": "`day_of_week` va del 0, que es lunes, al 6. Aquí se usa `groupby`, y **solo salen los días que tienen alguna clase**.", "sal": [["0", 6], ["1", 3], ["4", 2]], "en": [2, 0, 0, 0, 0, 1]}], "dias": [["2026-02-27", 2], ["2026-03-02", 1], ["2026-03-09", 2], ["2026-03-16", 2], ["2026-03-30", 1], ["2026-04-07", 3]]}
```

`resample` conoce el calendario: sabe que entre dos semanas hay otra, aunque esté vacía. `groupby` solo conoce los valores que aparecen. Si vas a dibujar o a hacer una media por semana, **la semana vacía cuenta**.

En pandas 2 los meses se pedían con `'M'`. Ya no vale: ahora son `'ME'` o `'MS'`.

### 4 · Restar fechas

La diferencia entre dos fechas es una **duración**, y tiene su propio tipo:

```python
print(clases['dia'][5] - clases['dia'][0])
print(clases['dia'].diff().dt.days.tolist())
```

```text
39 days 00:00:00
[nan, 3.0, 7.0, 7.0, 14.0, 8.0]
```

`diff` resta a cada fila la de antes. La primera no tiene, así que sale un hueco. El 14 delata la semana vacía.

### 5 · Un mes no es una cantidad de días

:::{tip} Predice
¿Qué día es «un mes después» del 31 de enero?
:::

```python
d = pd.Timestamp('2026-01-31')
print(d + pd.Timedelta(days=30))
print(d + pd.DateOffset(months=1))
```

```text
2026-03-02 00:00:00
2026-02-28 00:00:00
```

`Timedelta` suma tiempo. `DateOffset` pasa hojas del calendario, y si el 31 no existe se queda en el último día. Para «dentro de 30 días», el primero. Para «cada mes», el segundo.

### 6 · La hora que no existe

En España, la noche del 28 al 29 de marzo de 2026, a las dos pasan a ser las tres. Ese día **dura 23 horas**:

```python
a = pd.Timestamp('2026-03-29', tz='Europe/Madrid')
b = pd.Timestamp('2026-03-30', tz='Europe/Madrid')
print(b - a)
```

```text
0 days 23:00:00
```

Sin `tz` saldría un día entero, porque pandas no sabe de qué reloj hablas. Con fechas sueltas no importa. Con horas, y más si vienen de varios países, guarda siempre la zona.

### 7 · Ahora tú

```{anywidget} ../widgets/taller.mjs
{"titulo": "Pruébalo tú", "etiqueta": "7 · Taller", "idea": "La tabla se llama `clases`. `fecha` es texto y `dia`, una fecha.", "ejemplos": [{"nombre": "Las clases de marzo", "codigo": "clases[clases['dia'].dt.month == 3]", "visto": {"pandas": "3.1.2", "valor": {"indice": [""], "columnas": ["fecha", "horas", "dia"], "num": [false, true, false], "filas": [["1", "02/03/2026", "1", "2026-03-02"], ["2", "09/03/2026", "2", "2026-03-09"], ["3", "16/03/2026", "2", "2026-03-16"], ["4", "30/03/2026", "1", "2026-03-30"]], "total": 4}}}, {"nombre": "Horas por semana", "codigo": "clases.resample('W', on='dia')['horas'].sum()", "visto": {"pandas": "3.1.2", "valor": {"indice": ["dia"], "columnas": ["horas"], "num": [true], "filas": [["2026-03-01", "2"], ["2026-03-08", "1"], ["2026-03-15", "2"], ["2026-03-22", "2"], ["2026-03-29", "0"], ["2026-04-05", "1"], ["2026-04-12", "3"]], "total": 7}}}, {"nombre": "Días entre clase y clase", "codigo": "clases['dia'].diff().dt.days", "visto": {"pandas": "3.1.2", "valor": {"indice": [""], "columnas": ["dia"], "num": [true], "filas": [["0", "NaN"], ["1", "3.0"], ["2", "7.0"], ["3", "7.0"], ["4", "14.0"], ["5", "8.0"]], "total": 6}}}, {"nombre": "Escribirla como aquí", "codigo": "clases['dia'].dt.strftime('%d/%m/%Y')", "visto": {"pandas": "3.1.2", "valor": {"indice": [""], "columnas": ["dia"], "num": [false], "filas": [["0", "27/02/2026"], ["1", "02/03/2026"], ["2", "09/03/2026"], ["3", "16/03/2026"], ["4", "30/03/2026"], ["5", "07/04/2026"]], "total": 6}}}, {"nombre": "Un mes después", "codigo": "clases['dia'] + pd.DateOffset(months=1)", "visto": {"pandas": "3.1.2", "valor": {"indice": [""], "columnas": ["dia"], "num": [false], "filas": [["0", "2026-03-27"], ["1", "2026-04-02"], ["2", "2026-04-09"], ["3", "2026-04-16"], ["4", "2026-04-30"], ["5", "2026-05-07"]], "total": 6}}}], "programa": "15-clases", "datos": "import pandas as pd\n\nclases = pd.DataFrame({\n    'fecha': ['27/02/2026', '02/03/2026', '09/03/2026', '16/03/2026', '30/03/2026', '07/04/2026'],\n    'horas': [2, 1, 2, 2, 1, 3],\n})\nclases['dia'] = pd.to_datetime(clases['fecha'], format='%d/%m/%Y')"}
```

## Conexiones

- Por dentro, una fecha es un número: el tiempo que ha pasado desde el 1 de enero de 1970. Por eso se puede ordenar y restar, y por eso no tiene sentido **sumar** dos fechas.
- Es la diferencia entre un punto y un vector: punto menos punto da un vector, y punto más vector da otro punto. Fechas y duraciones van igual.

```{anywidget} ../widgets/hilo.mjs
{"hilos": [{"libro": "sql", "ruta": "/capitulos/fechas", "texto": "Las mismas preguntas, dentro de la base de datos."}, {"libro": "r", "ruta": "/capitulos/fechas", "texto": "Con `lubridate`, que tiene una función para cada costumbre: `dmy`, `mdy`, `ymd`."}, {"libro": "python", "ruta": "/capitulos/modulos", "texto": "Los módulos que ya trae Python."}]}
```

## La grieta

Ya sabes leer una tabla, limpiarla, partirla, juntarla y ponerla en el calendario. El resultado son columnas de números.

Pero ¿en qué semana trabajaste más? Hay que leerlos todos para saberlo. En un dibujo se vería al momento. Es el [capítulo 16](16-primer-grafico.md), con el primer gráfico.

## Ejercicios

1. **El formato.** ¿Qué `format` corresponde a `'2026-12-26'`? ¿Y a `'26/12/26'`?

2. **Las de los lunes.** Saca las clases que cayeron en lunes. ¿Cuántas horas suman?

3. **Desde una fecha.** Escribe la línea que se queda con las clases del 10 de marzo en adelante.

4. **¿Dónde está el fallo?** Alguien calcula la media de horas por semana así: agrupa por semana con `groupby` y hace la media de los totales. Le sale 1.83. Con `resample` sale 1.57. ¿Cuál es la buena?

5. **La cuota.** Una alumna paga el día 31 de cada mes desde enero de 2026. Escribe las cuatro primeras fechas, partiendo siempre de la de enero.

6. **La edad.** Alguien nació el 26 de diciembre de 2008. ¿Por qué no es exacto dividir los días entre 365? ¿Cómo lo harías?

## Solucionario

1. `'%Y-%m-%d'` y `'%d/%m/%y'`. La `y` minúscula es el año con dos cifras.

2. `lunes = clases[clases['dia'].dt.day_of_week == 0]`. Son cuatro clases, las de marzo, y suman 6 horas.

3. `clases[clases['dia'] >= '2026-03-10']`. pandas convierte el texto de la derecha, y lo lee bien porque va con el año delante.

4. Depende de la pregunta. 1.83 es la media de las seis semanas **con** clase. 1.57 cuenta también la vacía: 11 horas en siete semanas. Para «cuánto trabajo a la semana», la segunda.

5. Son el 31 de enero, el 28 de febrero, el 31 de marzo y el 30 de abril:

   ```python
   enero = pd.Timestamp('2026-01-31')
   [enero + pd.DateOffset(months=k) for k in range(4)]
   ```

   Si sumas un mes a la anterior, después de febrero se quedaría en el 28 para siempre.

6. Porque algunos años tienen 366 días. La edad es la resta de los años, menos uno si todavía no ha llegado el cumpleaños:

   ```python
   nace, hoy = pd.Timestamp('2008-12-26'), pd.Timestamp('2026-12-25')
   hoy.year - nace.year - ((hoy.month, hoy.day) < (nace.month, nace.day))
   ```

   Da 17: le falta un día para los 18.
