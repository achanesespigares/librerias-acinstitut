import matplotlib.pyplot as plt
import numpy as np
import pandas as pd
from scipy import integrate, optimize, stats

minuto = np.arange(0, 65, 5)
grados = np.array([85, 72, 63, 54, 46, 42, 37, 34.5, 30.5, 29.5, 28, 27.5, 25.5])

def cafe(t, sala, k):
    return sala + (85 - sala) * np.exp(-k * t)

curso = pd.DataFrame({
    'horas': [1, 2, 3, 4, 5, 6, 7, 8, 1, 2, 3, 4, 5, 6, 7, 8],
    'nota': [4.5, 5.5, 6, 6.5, 7, 6, 8.5, 8, 3, 3.5, 5, 4.5, 6, 6.5, 7, 7.5],
})

print(optimize.curve_fit(cafe, minuto, grados)[0])
