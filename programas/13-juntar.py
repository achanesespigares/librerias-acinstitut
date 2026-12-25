import pandas as pd

alumnos = pd.DataFrame({
    'nombre': ['Lucía', 'Marc', 'Aisha', 'Pau', 'Elena'],
    'grupo': ['2A', '2A', '2B', '2B', '2A'],
    'nota': [8.5, 6.0, 9.2, 4.8, 7.1],
})
grupos = pd.DataFrame({'grupo': ['2A', '2B', '2C'], 'tutor': ['Rosa', 'Joan', 'Inés']})
pagos = pd.DataFrame({
    'nombre': ['Lucía', 'Lucía', 'Aisha', 'Pau', 'Leo'],
    'importe': [30, 20, 45, 30, 25],
})

print(alumnos.merge(grupos, on='grupo'))
