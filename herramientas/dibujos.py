"""Ejecuta con Matplotlib y seaborn lo que piden los capítulos de gráficos y guarda cada figura como SVG.

figura.mjs · cada paso lleva el código completo hasta ahí; se guarda lo que dibuja.
tramos.mjs · cuántas notas caen en cada tramo, para cada número de tramos, según np.histogram.
"""
import warnings
import numpy as np


def figura(c, nuevo, figuras):
    import matplotlib.pyplot as plt
    for v in c["variantes"]:
        for p in v["pasos"]:
            plt.close("all"); ns = nuevo()
            with warnings.catch_warnings():
                warnings.simplefilter("error"); warnings.simplefilter("ignore", PendingDeprecationWarning)
                exec(p.get("antes", ""), ns); exec(p["codigo"], ns)
            f = figuras(1); assert len(f) == 1 and "svg" in f[0], p["codigo"]
            p["figura"] = f[0]
    plt.close("all")


def tramos(c, ns):
    x = eval(c["datos"], ns); c["valores"] = [float(a) for a in x]
    c["cuentas"] = [[int(k) for k in np.histogram(x, bins=n, range=tuple(c["rango"]))[0]] for n in range(1, c["hasta"] + 1)]
