import pandas as pd

t = pd.DataFrame({'nombre': ['Ada', 'Leo'], 'nota': [4.5, 7.0]})
t = t.assign(doble=pd.col('nota') * 2)
print(t['doble'].sum())
