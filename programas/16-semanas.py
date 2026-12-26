import matplotlib.pyplot as plt
import pandas as pd

clases = pd.DataFrame({
    'dia': pd.to_datetime(['2026-02-27', '2026-03-02', '2026-03-09', '2026-03-16', '2026-03-30', '2026-04-07']),
    'horas': [2, 1, 2, 2, 1, 3],
})
semanas = clases.resample('W', on='dia')['horas'].sum()
meses = clases.resample('MS', on='dia')['horas'].sum()

print(semanas)
