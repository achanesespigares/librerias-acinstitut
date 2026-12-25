import pandas as pd

notas = pd.Series([8.5, 6.0, 9.2, 4.8], index=['Lucía', 'Marc', 'Aisha', 'Pau'])
trabajo = pd.Series([1.0, 0.5, 0.3, 0.8], index=['Pau', 'Lucía', 'Marc', 'Aisha'])
premio = pd.Series([0.5, 1.0], index=['Pau', 'Lucía'])

print(notas + trabajo)
