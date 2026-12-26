import matplotlib.pyplot as plt
import pandas as pd
import seaborn as sns

curso = pd.DataFrame({
    'grupo': ['mañana'] * 8 + ['tarde'] * 8,
    'horas': [1, 2, 3, 4, 5, 6, 7, 8, 1, 2, 3, 4, 5, 6, 7, 8],
    'nota': [4.5, 5.5, 6, 6.5, 7, 6, 8.5, 8, 3, 3.5, 5, 4.5, 6, 6.5, 7, 7.5],
})
boletin = pd.DataFrame({
    'nombre': ['Lucía', 'Marc', 'Aisha'],
    'mates': [8, 6, 9],
    'física': [9, 5, 10],
    'lengua': [7, 7, 8],
})
notas = boletin.melt(id_vars='nombre', var_name='materia', value_name='nota')

print(curso.groupby('grupo')['nota'].mean())
