import pandas as pd

t = pd.DataFrame({'nombre': ['Ada', 'Leo'], 'nota': [4.5, 7.0]})
t['nota'][0] = 5
print(t['nota'][0])
