---
title: "Devolverlo en Excel"
subtitle: ¿Lo puede abrir quien no programa?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

:::{note} Comprobado el 26 de diciembre de 2026
Los archivos los escriben pandas 3.1.2 y openpyxl 3.1.5. El taller usa la misma versión de openpyxl. He abierto las hojas con LibreOffice, no con Excel.
:::

## Punto de partida

Has escrito una carta estupenda en un idioma que el destinatario no lee. Da igual lo buena que sea.

Tu tabla de pandas es esa carta. Casi todo el mundo lee **Excel**.

## La pregunta

Tienes las notas de cinco alumnos en una tabla. ¿Cómo haces un archivo que se abra con doble clic, se entienda sin explicaciones y no obligue a nadie a arreglar las columnas?

## La idea

Son dos trabajos, y los hacen dos librerías:

| Trabajo | Quién | Cómo |
|---|---|---|
| Meter los datos en el archivo | pandas | `notas.to_excel('notas.xlsx', index=False)` |
| Que se lea bien | openpyxl | Abrirlo, retocar celdas y guardar |
| Leer lo que te mandan | pandas | `pd.read_excel('notas.xlsx')` |

pandas usa openpyxl por dentro para escribir el archivo. Por eso hay que instalarla aunque no la llames: `uv add openpyxl`.

## Construcción

Las notas del capítulo:

```{literalinclude} ../programas/23-notas.py
:language: python
```

### 1 · Primero, sin librerías

Lo más sencillo es un CSV, que es texto y Excel lo abre. Pero un Excel en español espera **punto y coma** entre columnas y **coma** en los decimales. Hay que decírselo:

```python
print(notas.head(2).to_csv(index=False, sep=';', decimal=','))
```

```text
nombre;cp;entrega;nota
Lucía Fernández;08001;2026-12-01;8,5
Marc Vila;08912;2026-12-03;4,25
```

Si lo guardas en un archivo, añade `encoding='utf-8-sig'` para que las tildes salgan bien. Aun así, un CSV no lleva anchos, ni formatos, ni fórmulas, y Excel leerá el código postal como un número: **le quitará el cero** del principio. Para enseñarlo, mejor un Excel de verdad.

### 2 · De la tabla a la hoja

:::{tip} Predice
Haces `to_excel` y abres el archivo. Los datos están todos. ¿Qué verás en la columna de las fechas?
:::

```{anywidget} ../widgets/hoja.mjs
{"titulo": "De volcado a informe", "etiqueta": "2 · La hoja", "idea": "Es lo que se lee en el archivo después de cada paso. Con «Ver lo que guarda» ves lo que hay dentro de cada celda.", "programa": "23-notas", "pasos": [{"codigo": "notas.to_excel('notas.xlsx', index=False)", "t": "Las fechas son **almohadillas**. No es un error: la fecha viene con su hora, no cabe, y Excel prefiere no enseñarla a enseñarla cortada.", "columnas": [13, 13, 13, 13], "fija": false, "filas": [[{"v": "nombre", "e": "nombre"}, {"v": "cp", "e": "cp"}, {"v": "entrega", "e": "entrega"}, {"v": "nota", "e": "nota"}], [{"v": "Lucía Fernández", "e": "Lucía Fernández"}, {"v": "08001", "e": "08001"}, {"v": "2026-12-01 00:00:00", "e": "#######", "d": 1}, {"v": "8.5", "e": "8.5", "d": 1}], [{"v": "Marc Vila", "e": "Marc Vila"}, {"v": "08912", "e": "08912"}, {"v": "2026-12-03 00:00:00", "e": "#######", "d": 1}, {"v": "4.25", "e": "4.25", "d": 1}], [{"v": "Aisha Benali", "e": "Aisha Benali"}, {"v": "08013", "e": "08013"}, {"v": "2026-12-02 00:00:00", "e": "#######", "d": 1}, {"v": "9.2", "e": "9.2", "d": 1}], [{"v": "Pau Roca", "e": "Pau Roca"}, {"v": "08201", "e": "08201"}, {"v": "2026-12-09 00:00:00", "e": "#######", "d": 1}, {"v": "", "e": ""}], [{"v": "Elena Soto", "e": "Elena Soto"}, {"v": "08222", "e": "08222"}, {"v": "2026-12-01 00:00:00", "e": "#######", "d": 1}, {"v": "6", "e": "6", "d": 1}], [{"v": "", "e": ""}, {"v": "", "e": ""}, {"v": "", "e": ""}, {"v": "", "e": ""}]]}, {"codigo": "libro = openpyxl.load_workbook('notas.xlsx')\nhoja = libro.active\nfor letra, ancho in zip('ABCD', [20, 9, 13, 8]):\n    hoja.column_dimensions[letra].width = ancho", "t": "openpyxl abre el archivo y `active` es la primera hoja. El ancho va, más o menos, en letras. Las fechas **siguen sin caber**: el problema es la hora.", "columnas": [20.0, 9.0, 13.0, 8.0], "fija": false, "filas": [[{"v": "nombre", "e": "nombre"}, {"v": "cp", "e": "cp"}, {"v": "entrega", "e": "entrega"}, {"v": "nota", "e": "nota"}], [{"v": "Lucía Fernández", "e": "Lucía Fernández"}, {"v": "08001", "e": "08001"}, {"v": "2026-12-01 00:00:00", "e": "#######", "d": 1}, {"v": "8.5", "e": "8.5", "d": 1}], [{"v": "Marc Vila", "e": "Marc Vila"}, {"v": "08912", "e": "08912"}, {"v": "2026-12-03 00:00:00", "e": "#######", "d": 1}, {"v": "4.25", "e": "4.25", "d": 1}], [{"v": "Aisha Benali", "e": "Aisha Benali"}, {"v": "08013", "e": "08013"}, {"v": "2026-12-02 00:00:00", "e": "#######", "d": 1}, {"v": "9.2", "e": "9.2", "d": 1}], [{"v": "Pau Roca", "e": "Pau Roca"}, {"v": "08201", "e": "08201"}, {"v": "2026-12-09 00:00:00", "e": "#######", "d": 1}, {"v": "", "e": ""}], [{"v": "Elena Soto", "e": "Elena Soto"}, {"v": "08222", "e": "08222"}, {"v": "2026-12-01 00:00:00", "e": "#######", "d": 1}, {"v": "6", "e": "6", "d": 1}], [{"v": "", "e": ""}, {"v": "", "e": ""}, {"v": "", "e": ""}, {"v": "", "e": ""}]]}, {"codigo": "for fila in range(2, 7):\n    hoja[f'C{fila}'].number_format = 'DD/MM/YYYY'\n    hoja[f'D{fila}'].number_format = '0.0'", "t": "El formato cambia **lo que se ve, no lo que hay**. El 4.25 de Marc se ve como 4.3, y en la celda sigue siendo 4.25. Compruébalo con el botón.", "columnas": [20.0, 9.0, 13.0, 8.0], "fija": false, "filas": [[{"v": "nombre", "e": "nombre"}, {"v": "cp", "e": "cp"}, {"v": "entrega", "e": "entrega"}, {"v": "nota", "e": "nota"}], [{"v": "Lucía Fernández", "e": "Lucía Fernández"}, {"v": "08001", "e": "08001"}, {"v": "2026-12-01 00:00:00", "e": "01/12/2026", "d": 1}, {"v": "8.5", "e": "8.5", "d": 1}], [{"v": "Marc Vila", "e": "Marc Vila"}, {"v": "08912", "e": "08912"}, {"v": "2026-12-03 00:00:00", "e": "03/12/2026", "d": 1}, {"v": "4.25", "e": "4.3", "d": 1}], [{"v": "Aisha Benali", "e": "Aisha Benali"}, {"v": "08013", "e": "08013"}, {"v": "2026-12-02 00:00:00", "e": "02/12/2026", "d": 1}, {"v": "9.2", "e": "9.2", "d": 1}], [{"v": "Pau Roca", "e": "Pau Roca"}, {"v": "08201", "e": "08201"}, {"v": "2026-12-09 00:00:00", "e": "09/12/2026", "d": 1}, {"v": "", "e": ""}], [{"v": "Elena Soto", "e": "Elena Soto"}, {"v": "08222", "e": "08222"}, {"v": "2026-12-01 00:00:00", "e": "01/12/2026", "d": 1}, {"v": "6", "e": "6.0", "d": 1}], [{"v": "", "e": ""}, {"v": "", "e": ""}, {"v": "", "e": ""}, {"v": "", "e": ""}]]}, {"codigo": "for celda in hoja[1]:\n    celda.font = Font(bold=True, color='FFFFFF')\n    celda.fill = PatternFill('solid', fgColor='7A1F36')\nhoja.freeze_panes = 'A2'", "t": "`hoja[1]` es la primera fila entera. `freeze_panes` la deja quieta: al bajar por una lista larga, los títulos no se van.", "columnas": [20.0, 9.0, 13.0, 8.0], "fija": true, "filas": [[{"v": "nombre", "e": "nombre", "b": 1, "fondo": "#7A1F36", "tinta": "#FFFFFF"}, {"v": "cp", "e": "cp", "b": 1, "fondo": "#7A1F36", "tinta": "#FFFFFF"}, {"v": "entrega", "e": "entrega", "b": 1, "fondo": "#7A1F36", "tinta": "#FFFFFF"}, {"v": "nota", "e": "nota", "b": 1, "fondo": "#7A1F36", "tinta": "#FFFFFF"}], [{"v": "Lucía Fernández", "e": "Lucía Fernández"}, {"v": "08001", "e": "08001"}, {"v": "2026-12-01 00:00:00", "e": "01/12/2026", "d": 1}, {"v": "8.5", "e": "8.5", "d": 1}], [{"v": "Marc Vila", "e": "Marc Vila"}, {"v": "08912", "e": "08912"}, {"v": "2026-12-03 00:00:00", "e": "03/12/2026", "d": 1}, {"v": "4.25", "e": "4.3", "d": 1}], [{"v": "Aisha Benali", "e": "Aisha Benali"}, {"v": "08013", "e": "08013"}, {"v": "2026-12-02 00:00:00", "e": "02/12/2026", "d": 1}, {"v": "9.2", "e": "9.2", "d": 1}], [{"v": "Pau Roca", "e": "Pau Roca"}, {"v": "08201", "e": "08201"}, {"v": "2026-12-09 00:00:00", "e": "09/12/2026", "d": 1}, {"v": "", "e": ""}], [{"v": "Elena Soto", "e": "Elena Soto"}, {"v": "08222", "e": "08222"}, {"v": "2026-12-01 00:00:00", "e": "01/12/2026", "d": 1}, {"v": "6", "e": "6.0", "d": 1}], [{"v": "", "e": ""}, {"v": "", "e": ""}, {"v": "", "e": ""}, {"v": "", "e": ""}]]}, {"codigo": "hoja['A7'] = 'Media'\nhoja['D7'] = '=AVERAGE(D2:D6)'\nhoja['D7'].number_format = '0.0'", "t": "Lo que se guarda es **la fórmula**, no el número. Si alguien corrige una nota, la media cambia sola. Pau no tiene nota, y no cuenta.", "columnas": [20.0, 9.0, 13.0, 8.0], "fija": true, "filas": [[{"v": "nombre", "e": "nombre", "b": 1, "fondo": "#7A1F36", "tinta": "#FFFFFF"}, {"v": "cp", "e": "cp", "b": 1, "fondo": "#7A1F36", "tinta": "#FFFFFF"}, {"v": "entrega", "e": "entrega", "b": 1, "fondo": "#7A1F36", "tinta": "#FFFFFF"}, {"v": "nota", "e": "nota", "b": 1, "fondo": "#7A1F36", "tinta": "#FFFFFF"}], [{"v": "Lucía Fernández", "e": "Lucía Fernández"}, {"v": "08001", "e": "08001"}, {"v": "2026-12-01 00:00:00", "e": "01/12/2026", "d": 1}, {"v": "8.5", "e": "8.5", "d": 1}], [{"v": "Marc Vila", "e": "Marc Vila"}, {"v": "08912", "e": "08912"}, {"v": "2026-12-03 00:00:00", "e": "03/12/2026", "d": 1}, {"v": "4.25", "e": "4.3", "d": 1}], [{"v": "Aisha Benali", "e": "Aisha Benali"}, {"v": "08013", "e": "08013"}, {"v": "2026-12-02 00:00:00", "e": "02/12/2026", "d": 1}, {"v": "9.2", "e": "9.2", "d": 1}], [{"v": "Pau Roca", "e": "Pau Roca"}, {"v": "08201", "e": "08201"}, {"v": "2026-12-09 00:00:00", "e": "09/12/2026", "d": 1}, {"v": "", "e": ""}], [{"v": "Elena Soto", "e": "Elena Soto"}, {"v": "08222", "e": "08222"}, {"v": "2026-12-01 00:00:00", "e": "01/12/2026", "d": 1}, {"v": "6", "e": "6.0", "d": 1}], [{"v": "Media", "e": "Media"}, {"v": "", "e": ""}, {"v": "", "e": ""}, {"v": "=AVERAGE(D2:D6)", "f": 1, "e": "7.0", "d": 1}]]}, {"codigo": "from openpyxl.formatting.rule import CellIsRule\n\nrojo = PatternFill(bgColor='F4CCCC')\nhoja.conditional_formatting.add('D2:D6',\n    CellIsRule(operator='lessThan', formula=['5'], fill=rojo))", "t": "Menos de 5, en rojo. Pero mira a Pau: **no tiene nota y sale suspendido**. Para esta regla, una celda vacía vale 0.", "columnas": [20.0, 9.0, 13.0, 8.0], "fija": true, "filas": [[{"v": "nombre", "e": "nombre", "b": 1, "fondo": "#7A1F36", "tinta": "#FFFFFF"}, {"v": "cp", "e": "cp", "b": 1, "fondo": "#7A1F36", "tinta": "#FFFFFF"}, {"v": "entrega", "e": "entrega", "b": 1, "fondo": "#7A1F36", "tinta": "#FFFFFF"}, {"v": "nota", "e": "nota", "b": 1, "fondo": "#7A1F36", "tinta": "#FFFFFF"}], [{"v": "Lucía Fernández", "e": "Lucía Fernández"}, {"v": "08001", "e": "08001"}, {"v": "2026-12-01 00:00:00", "e": "01/12/2026", "d": 1}, {"v": "8.5", "e": "8.5", "d": 1}], [{"v": "Marc Vila", "e": "Marc Vila"}, {"v": "08912", "e": "08912"}, {"v": "2026-12-03 00:00:00", "e": "03/12/2026", "d": 1}, {"v": "4.25", "e": "4.3", "d": 1, "rojo": 1}], [{"v": "Aisha Benali", "e": "Aisha Benali"}, {"v": "08013", "e": "08013"}, {"v": "2026-12-02 00:00:00", "e": "02/12/2026", "d": 1}, {"v": "9.2", "e": "9.2", "d": 1}], [{"v": "Pau Roca", "e": "Pau Roca"}, {"v": "08201", "e": "08201"}, {"v": "2026-12-09 00:00:00", "e": "09/12/2026", "d": 1}, {"v": "", "e": "", "rojo": 1}], [{"v": "Elena Soto", "e": "Elena Soto"}, {"v": "08222", "e": "08222"}, {"v": "2026-12-01 00:00:00", "e": "01/12/2026", "d": 1}, {"v": "6", "e": "6.0", "d": 1}], [{"v": "Media", "e": "Media"}, {"v": "", "e": ""}, {"v": "", "e": ""}, {"v": "=AVERAGE(D2:D6)", "f": 1, "e": "7.0", "d": 1}]]}, {"codigo": "from openpyxl.formatting.rule import FormulaRule\n\nrojo = PatternFill(bgColor='F4CCCC')\nhoja.conditional_formatting.add('D2:D6',\n    FormulaRule(formula=['AND(ISNUMBER(D2), D2<5)'], fill=rojo))\nlibro.save('informe.xlsx')", "desde": 5, "t": "En vez de la regla anterior, esta: con una fórmula se pide además que haya un número. Ahora solo sale Marc. **Hasta `save` no se escribe nada** en el disco.", "columnas": [20.0, 9.0, 13.0, 8.0], "fija": true, "filas": [[{"v": "nombre", "e": "nombre", "b": 1, "fondo": "#7A1F36", "tinta": "#FFFFFF"}, {"v": "cp", "e": "cp", "b": 1, "fondo": "#7A1F36", "tinta": "#FFFFFF"}, {"v": "entrega", "e": "entrega", "b": 1, "fondo": "#7A1F36", "tinta": "#FFFFFF"}, {"v": "nota", "e": "nota", "b": 1, "fondo": "#7A1F36", "tinta": "#FFFFFF"}], [{"v": "Lucía Fernández", "e": "Lucía Fernández"}, {"v": "08001", "e": "08001"}, {"v": "2026-12-01 00:00:00", "e": "01/12/2026", "d": 1}, {"v": "8.5", "e": "8.5", "d": 1}], [{"v": "Marc Vila", "e": "Marc Vila"}, {"v": "08912", "e": "08912"}, {"v": "2026-12-03 00:00:00", "e": "03/12/2026", "d": 1}, {"v": "4.25", "e": "4.3", "d": 1, "rojo": 1}], [{"v": "Aisha Benali", "e": "Aisha Benali"}, {"v": "08013", "e": "08013"}, {"v": "2026-12-02 00:00:00", "e": "02/12/2026", "d": 1}, {"v": "9.2", "e": "9.2", "d": 1}], [{"v": "Pau Roca", "e": "Pau Roca"}, {"v": "08201", "e": "08201"}, {"v": "2026-12-09 00:00:00", "e": "09/12/2026", "d": 1}, {"v": "", "e": ""}], [{"v": "Elena Soto", "e": "Elena Soto"}, {"v": "08222", "e": "08222"}, {"v": "2026-12-01 00:00:00", "e": "01/12/2026", "d": 1}, {"v": "6", "e": "6.0", "d": 1}], [{"v": "Media", "e": "Media"}, {"v": "", "e": ""}, {"v": "", "e": ""}, {"v": "=AVERAGE(D2:D6)", "f": 1, "e": "7.0", "d": 1}]]}]}
```

Mira siempre qué hace tu informe con lo que falta. Un hueco pintado de rojo es un suspenso que no existe.

### 3 · Las fórmulas, en inglés

:::{tip} Predice
Tu Excel está en español y la función se llama `PROMEDIO`. ¿Qué pasa si escribes `'=PROMEDIO(D2:D6)'` desde Python?
:::

La celda da un error de nombre. Dentro del archivo, las funciones se llaman **siempre en inglés** y los datos se separan con **comas**: `=AVERAGE(D2:D6)`, `=IF(D2<5, "no", "sí")`. Al abrirlo, tu Excel te las enseña en español.

Y una sorpresa más. openpyxl **escribe** la fórmula, pero no la calcula:

```python
notas.to_excel('media.xlsx', index=False)
libro = openpyxl.load_workbook('media.xlsx')
libro.active['D7'] = '=AVERAGE(D2:D6)'
libro.save('media.xlsx')

leido = openpyxl.load_workbook('media.xlsx', data_only=True)
print(leido.active['D7'].value)
```

```text
None
```

El número aparece cuando alguien abre el archivo en Excel y lo guarda. Si lo necesitas en Python, calcúlalo en Python.

### 4 · Varias hojas

```python
suspensos = notas[notas['nota'] < 5]
with pd.ExcelWriter('trimestre.xlsx') as archivo:
    notas.to_excel(archivo, sheet_name='notas', index=False)
    suspensos.to_excel(archivo, sheet_name='suspensos', index=False)

hojas = pd.read_excel('trimestre.xlsx', sheet_name=None)
print({nombre: len(tabla) for nombre, tabla in hojas.items()})
```

```text
{'notas': 5, 'suspensos': 1}
```

El `with` cierra y guarda al acabar. Con `sheet_name=None` se leen todas, en un diccionario.

Los nombres de las hojas tienen reglas. Sin `/`, `\`, `?`, `*`, `:` ni corchetes: «1º ESO / A» da error. Y **31 letras como mucho**: si te pasas, openpyxl solo avisa, y hay programas que luego no abren el archivo.

### 5 · Lo que vuelve no es lo que mandaste

```python
notas.to_excel('notas.xlsx', index=False)
vuelta = pd.read_excel('notas.xlsx')
print(vuelta['cp'].tolist())
```

```text
[8001, 8912, 8013, 8201, 8222]
```

En la hoja está bien escrito, como texto. Es **pandas al leer** quien lo toma por un número y se come el cero. Díselo:

```python
vuelta = pd.read_excel('notas.xlsx', dtype={'cp': str})
print(vuelta['cp'].tolist())
```

```text
['08001', '08912', '08013', '08201', '08222']
```

Pasa igual con los teléfonos, los DNI y los números de cuenta. Si no vas a sumarlo, **es un texto**.

### 6 · Tres disgustos

- **Machaca sin preguntar.** `to_excel` borra lo que hubiera con ese nombre. Para añadir una hoja a un archivo que ya existe: `pd.ExcelWriter('trimestre.xlsx', mode='a', if_sheet_exists='replace')`.
- **Está abierto.** En Windows, si alguien tiene el archivo abierto en Excel, no puedes escribirlo: sale `PermissionError`. Ciérralo, o guarda con otro nombre.
- **No cabe.** Una hoja tiene 1 048 576 filas. Ni una más.

Y uno de propina: si abres con openpyxl un Excel que tiene formas o dibujos y lo guardas con el mismo nombre, **los pierde**. Trabaja siempre sobre una copia.

### 7 · Ahora tú

Los archivos que crees en este taller **te los puedes descargar** y abrir en tu ordenador.

```{anywidget} ../widgets/taller.mjs
{"titulo": "Pruébalo tú", "etiqueta": "7 · Taller", "libreria": "openpyxl", "idea": "Están `notas`, `pd`, `openpyxl`, `Font` y `PatternFill`. Debajo del resultado sale el botón para descargar.", "programa": "23-notas", "ejemplos": [{"nombre": "El informe", "codigo": "notas.to_excel('informe.xlsx', index=False)\n\nlibro = openpyxl.load_workbook('informe.xlsx')\nhoja = libro.active\nfor letra, ancho in zip('ABCD', [20, 9, 13, 8]):\n    hoja.column_dimensions[letra].width = ancho\nfor fila in range(2, 7):\n    hoja[f'C{fila}'].number_format = 'DD/MM/YYYY'\n    hoja[f'D{fila}'].number_format = '0.0'\nfor celda in hoja[1]:\n    celda.font = Font(bold=True, color='FFFFFF')\n    celda.fill = PatternFill('solid', fgColor='7A1F36')\nhoja.freeze_panes = 'A2'\nhoja['A7'] = 'Media'\nhoja['D7'] = '=AVERAGE(D2:D6)'\nlibro.save('informe.xlsx')", "visto": {"openpyxl": "3.1.5", "archivos": ["informe.xlsx"]}}, {"nombre": "Dos hojas", "codigo": "with pd.ExcelWriter('trimestre.xlsx') as archivo:\n    notas.to_excel(archivo, sheet_name='notas', index=False)\n    notas[notas['nota'] < 5].to_excel(archivo, sheet_name='suspensos', index=False)", "visto": {"openpyxl": "3.1.5", "archivos": ["trimestre.xlsx"]}}, {"nombre": "Un CSV para Excel", "codigo": "notas.to_csv('notas.csv', index=False, sep=';', decimal=',', encoding='utf-8-sig')", "visto": {"openpyxl": "3.1.5", "archivos": ["notas.csv"]}}, {"nombre": "El cero perdido", "codigo": "notas.to_excel('notas.xlsx', index=False)\npd.read_excel('notas.xlsx')", "visto": {"openpyxl": "3.1.5", "valor": {"indice": [""], "columnas": ["nombre", "cp", "entrega", "nota"], "num": [false, true, false, true], "filas": [["0", "Lucía Fernández", "8001", "2026-12-01", "8.50"], ["1", "Marc Vila", "8912", "2026-12-03", "4.25"], ["2", "Aisha Benali", "8013", "2026-12-02", "9.20"], ["3", "Pau Roca", "8201", "2026-12-09", "NaN"], ["4", "Elena Soto", "8222", "2026-12-01", "6.00"]], "total": 5}, "archivos": ["notas.xlsx"]}}, {"nombre": "Un error", "codigo": "notas.to_excel('notas.xlsx', sheet_name='1º ESO / A')", "visto": {"openpyxl": "3.1.5", "error": {"tipo": "ValueError", "texto": "Invalid character / found in sheet title", "linea": 1}}}], "datos": "import openpyxl\nimport pandas as pd\nfrom openpyxl.styles import Font, PatternFill\n\nnotas = pd.DataFrame({\n    'nombre': ['Lucía Fernández', 'Marc Vila', 'Aisha Benali', 'Pau Roca', 'Elena Soto'],\n    'cp': ['08001', '08912', '08013', '08201', '08222'],\n    'entrega': pd.to_datetime(['2026-12-01', '2026-12-03', '2026-12-02', '2026-12-09', '2026-12-01']),\n    'nota': [8.5, 4.25, 9.2, None, 6],\n})"}
```

::::{div}
:class: afondo
### 8 · Un texto que se ejecuta

Un formulario pide un comentario y alguien escribe `=1+1`. Tú lo vuelcas a Excel:

```python
raro = pd.DataFrame({'comentario': ['Muy bien', '=1+1']})
raro.to_excel('raro.xlsx', index=False)
celda = openpyxl.load_workbook('raro.xlsx').active['A3']
print(celda.value, celda.data_type)
```

```text
=1+1 f
```

La `f` es de fórmula. Quien abra el archivo no verá `=1+1`, sino un 2. Con `=1+1` es una gracia. Con una fórmula que llame a una dirección de fuera, **es un ataque**, y el archivo lo has hecho tú.

Si los textos los escriben otros, pon un apóstrofo delante de los que empiecen por `=`, `+`, `-` o `@`:

```python
malo = raro['comentario'].str.match(r'[=+\-@]')
raro.loc[malo, 'comentario'] = "'" + raro['comentario']
print(raro['comentario'].tolist())
```

```text
['Muy bien', "'=1+1"]
```

### 9 · Con zona horaria, no

Excel no sabe de husos. Si tu columna tiene fechas con `tz`, como las del [capítulo 15](15-fechas.md), `to_excel` se niega. Quítaselo antes, ya en la hora que quieras enseñar: `columna.dt.tz_localize(None)`.
::::

## Conexiones

- Un `.xlsx` es una carpeta comprimida con archivos de texto dentro. Cámbiale el nombre a `.zip` y ábrelo.
- La tabla del informe va **ancha**, porque la lee una persona. Para calcular, larga. Es lo del [capítulo 14](14-ancha-larga.md).

```{anywidget} ../widgets/hilo.mjs
{"hilos": [{"libro": "sql", "ruta": "/capitulos/python-r", "texto": "Sacar una tabla de la base de datos y llevarla a otro sitio."}, {"libro": "ciberseguridad", "ruta": "/capitulos/inyeccion", "texto": "Cuando un texto acaba ejecutándose: la misma idea que el `=1+1`."}, {"libro": "python", "ruta": "/capitulos/ficheros", "texto": "Abrir, escribir y cerrar un archivo."}]}
```

## La grieta

En una hoja caben un millón de filas, y con pandas tu ordenador aguanta unas cuantas más. ¿Y si son cien?

pandas mete toda la tabla en la memoria antes de empezar. Hay quien no lo hace. Es el [capítulo 24](24-polars-duckdb.md).

## Ejercicios

1. **¿Se ve o se guarda?** Pones a una celda con 6.96 el formato `'0.0'`. ¿Qué se ve? Si otra celda la multiplica por 10, ¿qué da?

2. **¿Texto o número?** Decide para cada columna: código postal, edad, teléfono, precio, número de expediente.

3. **¿Dónde está el fallo?** Alguien escribe `hoja['B2'] = '=SUMA(A1;A5)'` y Excel enseña un error. Hay dos fallos.

4. **Una hoja por grupo.** Con la tabla `alumnos` del [capítulo 12](12-agrupar.md), haz un Excel con una hoja para el 2A y otra para el 2B.

5. **Los que faltan.** En el informe, ¿la media de `AVERAGE` cuenta a Pau? ¿Cuánto daría si contara como un 0?

::::{div}
:class: afondo
6. **Ancho a medida.** Haz que cada columna tenga el ancho de su texto más largo, más dos.

7. **Demasiado grande.** Una tabla tiene dos millones de filas. ¿Qué harías, en vez de partirla en dos hojas?
::::

## Solucionario

1. Se ve 7.0. La otra da 69.6, porque usa lo que hay guardado y no lo que se ve. De ahí salen muchas discusiones por una décima.

2. Texto: el código postal, el teléfono y el expediente. Número: la edad y el precio. La pregunta es si tiene sentido hacer la media.

3. La función tiene que ir en inglés, `SUM`. Y un rango se escribe con dos puntos: `A1:A5`. Con coma serían solo esas dos celdas, y el punto y coma no vale dentro del archivo.

4. Con un `groupby`, que va dando el nombre y el trozo:

   ```python
   alumnos = pd.DataFrame({'nombre': ['Lucía', 'Marc', 'Aisha', 'Pau'], 'grupo': ['2A', '2A', '2B', '2B']})
   with pd.ExcelWriter('grupos.xlsx') as archivo:
       for grupo, trozo in alumnos.groupby('grupo'):
           trozo.to_excel(archivo, sheet_name=grupo, index=False)
   ```

5. No lo cuenta: hace la media de cuatro, 6.99. Con un 0 serían cinco, y daría 5.59. pandas hace lo mismo que `AVERAGE`.

::::{div}
:class: afondo
6. `hoja.columns` va dando las columnas, cada una con sus celdas:

   ```python
   notas.to_excel('ancho.xlsx', index=False)
   libro = openpyxl.load_workbook('ancho.xlsx')
   hoja = libro.active
   for columna in hoja.columns:
       largo = max(len(str(c.value)) for c in columna if c.value is not None)
       hoja.column_dimensions[columna[0].column_letter].width = largo + 2
   libro.save('ancho.xlsx')
   ```

7. Nadie va a leer dos millones de filas. Manda un resumen en Excel, y los datos enteros aparte, en Parquet, que es lo del capítulo siguiente.
::::
