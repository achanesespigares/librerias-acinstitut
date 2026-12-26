import duckdb
import pandas as pd
import polars as pl

ventas = pd.DataFrame({
    'tienda': ['Sants', 'Gràcia', 'Sants', 'Horta', 'Gràcia', 'Horta', 'Sants', 'Horta'],
    'producto': ['libreta', 'mochila', 'mochila', 'libreta', 'estuche', 'mochila', 'estuche', 'estuche'],
    'unidades': [12, 3, 2, 20, 7, 1, 9, 4],
    'precio': [2.5, 35.0, 35.0, 2.5, 8.0, 35.0, 8.0, 8.0],
})
ventas.to_csv('ventas.csv', index=False)
tabla = pl.read_csv('ventas.csv')

print(tabla)
