import openpyxl
import pandas as pd
from openpyxl.styles import Font, PatternFill

notas = pd.DataFrame({
    'nombre': ['Lucía Fernández', 'Marc Vila', 'Aisha Benali', 'Pau Roca', 'Elena Soto'],
    'cp': ['08001', '08912', '08013', '08201', '08222'],
    'entrega': pd.to_datetime(['2026-12-01', '2026-12-03', '2026-12-02', '2026-12-09', '2026-12-01']),
    'nota': [8.5, 4.25, 9.2, None, 6],
})

print(notas)
