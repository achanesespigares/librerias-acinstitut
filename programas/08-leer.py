import pandas as pd

texto = '''nombre;cp;fecha;nota
Lucía;08001;03/02/2026;8,5
Marc;08911;14/02/2026;6,0
Aisha;08012;05/03/2026;9,2
Nora;08025;09/03/2026;
Iker;08912;21/03/2026;NP
Pau;01001;02/04/2026;4,8
'''
with open('notas.csv', 'w', encoding='utf-8') as f:
    f.write(texto)

print(pd.read_csv('notas.csv', sep=';', decimal=',', na_values=['NP'],
                  dtype={'cp': 'str'}, parse_dates=['fecha'], dayfirst=True))
