import pandas as pd

boletin = pd.DataFrame({
    'nombre': ['Lucía', 'Marc', 'Aisha'],
    'mates': [8, 6, 9],
    'física': [9, 5, 10],
    'lengua': [7, 7, 8],
})
notas = boletin.melt(id_vars='nombre', var_name='materia', value_name='nota')

print(notas)
