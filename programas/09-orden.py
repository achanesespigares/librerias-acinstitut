import pandas as pd

alumnos = pd.DataFrame({
    'nombre': ['Lucía', 'Marc', 'Aisha', 'Pau', 'Elena', 'Hugo', 'Nora', 'Iker'],
    'edad': [17, 18, 17, 19, 18, 17, 18, 20],
    'ciudad': ['Barcelona', 'Badalona', 'Barcelona', 'Sabadell', None, 'Terrassa', 'Barcelona', 'Badalona'],
    'grupo': ['2A', '2A', '2B', '2B', '2A', '2B', '2A', '2B'],
    'nota': [8.5, 6.0, 9.2, 4.8, 7.1, 5.5, None, 6.7],
})

orden = alumnos.sort_values('nota', ascending=False)[['nombre', 'nota']]

print(orden.loc[0])
print(orden.iloc[0])
