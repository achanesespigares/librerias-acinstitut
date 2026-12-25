import pandas as pd

clases = pd.DataFrame({
    'fecha': ['27/02/2026', '02/03/2026', '09/03/2026', '16/03/2026', '30/03/2026', '07/04/2026'],
    'horas': [2, 1, 2, 2, 1, 3],
})
clases['dia'] = pd.to_datetime(clases['fecha'], format='%d/%m/%Y')

print(clases.resample('MS', on='dia')['horas'].sum())
