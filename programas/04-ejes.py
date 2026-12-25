import numpy as np

alumnos = ['Lucía', 'Marc', 'Aisha', 'Pau']
examenes = ['ex. 1', 'ex. 2', 'ex. 3']
t = np.array([[9, 8, 7],
              [6, 5, 4],
              [7, 9, 5],
              [6, 2, 4]])

print(t.mean(axis=0))
