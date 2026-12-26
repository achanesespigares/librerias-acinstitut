import sys
from pathlib import Path

import matplotlib.pyplot as plt
import pandas as pd
from openpyxl.drawing.image import Image
from openpyxl.styles import Font, PatternFill

MATERIAS = {'mates', 'física', 'lengua'}


def lee(archivo):
    """El CSV de un profesor, venga como venga, en una tabla larga."""
    texto = archivo.read_text(encoding='utf-8-sig')
    estilo = {'sep': ';', 'decimal': ','} if ';' in texto else {}
    tabla = pd.read_csv(archivo, encoding='utf-8-sig', na_values=['NP'], **estilo)
    tabla.columns = tabla.columns.str.strip().str.lower()
    tabla['nombre'] = tabla['nombre'].str.strip()
    tabla['grupo'] = archivo.stem
    return tabla.melt(id_vars=['grupo', 'nombre'], var_name='materia', value_name='nota')


def junta(carpeta):
    """Todos los CSV de la carpeta, uno debajo de otro."""
    archivos = sorted(Path(carpeta).glob('*.csv'))
    return pd.concat([lee(a) for a in archivos], ignore_index=True)


def revisa(notas):
    """Lo que hay que mirar antes de calcular. Si sale vacía, adelante."""
    pegas = []
    for f in notas[(notas['nota'] < 0) | (notas['nota'] > 10)].itertuples():
        pegas.append(f'{f.grupo}: {f.nombre} tiene un {f.nota:g} en {f.materia}')
    repes = notas[notas.duplicated(['grupo', 'nombre', 'materia'])]
    for f in repes.drop_duplicates(['grupo', 'nombre']).itertuples():
        pegas.append(f'{f.grupo}: {f.nombre} sale más de una vez')
    for grupo, suyas in notas.groupby('grupo'):
        raras = set(suyas['materia']) ^ MATERIAS
        if raras:
            pegas.append(f'{grupo}: no cuadran las materias: {", ".join(sorted(raras))}')
    return pegas


def resume(notas):
    """La nota media de cada grupo en cada materia."""
    return notas.pivot_table(index='grupo', columns='materia', values='nota').round(2)


def dibuja(medias, archivo):
    """Las medias, en barras, con la raya del aprobado."""
    ax = medias.plot.bar(rot=0, ylim=(0, 10), color=['#7A1F36', '#2A78D6', '#C98500'])
    ax.axhline(5, color='black', linewidth=1, linestyle='--')
    ax.set(title='Nota media por grupo', xlabel='')
    ax.legend(loc='upper center', bbox_to_anchor=(0.5, -0.1), ncols=3, frameon=False)
    ax.figure.savefig(archivo, dpi=100, bbox_inches='tight')


def escribe(medias, notas, grafico, archivo):
    """El Excel: el resumen con su gráfico, los suspensos y las notas que faltan."""
    suspensos = notas[notas['nota'] < 5].sort_values(['grupo', 'nombre'])
    faltan = notas[notas['nota'].isna()].drop(columns='nota')
    with pd.ExcelWriter(archivo, engine='openpyxl') as libro:
        medias.to_excel(libro, sheet_name='resumen')
        suspensos.to_excel(libro, sheet_name='suspensos', index=False)
        faltan.to_excel(libro, sheet_name='sin nota', index=False)
        libro.sheets['resumen'].add_image(Image(grafico), 'A7')
        for hoja in libro.sheets.values():
            for letra in 'ABCD':
                hoja.column_dimensions[letra].width = 13
            for celda in hoja[1]:
                celda.font = Font(bold=True, color='FFFFFF')
                celda.fill = PatternFill('solid', fgColor='7A1F36')


def informe(carpeta):
    notas = junta(carpeta)
    pegas = revisa(notas)
    if pegas:
        print(f'{carpeta}: no hago el informe. Hay que mirar esto:')
        for pega in pegas:
            print('-', pega)
        return
    medias = resume(notas)
    archivo = f'informe-{Path(carpeta).name}.xlsx'
    dibuja(medias, 'medias.png')
    escribe(medias, notas, 'medias.png', archivo)
    print(f'{carpeta}: hecho. {notas["nota"].count()} notas, en {archivo}')


if __name__ == '__main__':
    informe(sys.argv[1])
