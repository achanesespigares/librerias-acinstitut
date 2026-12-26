import matplotlib.pyplot as plt
import numpy as np
import pandas as pd
from scipy import optimize


def lee(archivo):
    """La libreta del laboratorio: una fila por medida, en metros y segundos."""
    libreta = pd.read_csv(archivo, sep=';', decimal=',', comment='#', encoding='utf-8')
    medidas = libreta.melt(id_vars='hilo', var_name='crono', value_name='t10')
    medidas['L'] = medidas['hilo'] / 100
    medidas['T'] = medidas['t10'] / 10
    return medidas


def limpia(medidas):
    """Quita las medidas que se apartan más de medio segundo de sus compañeras."""
    normal = medidas.groupby('hilo')['t10'].transform('median')
    lejos = (medidas['t10'] - normal).abs() > 0.5
    return medidas[~lejos], medidas[lejos]


def resume(medidas):
    """Una fila por largo: el periodo medio, su cuadrado y las dudas."""
    r = medidas.groupby('L')['T'].agg(T='mean', dispersion='std', veces='count').reset_index()
    una = (r['dispersion'] ** 2).mean() ** 0.5
    r['dT'] = una / r['veces'] ** 0.5
    r['T2'] = r['T'] ** 2
    r['dT2'] = 2 * r['T'] * r['dT']
    return r


def recta(L, a, b):
    return a * L + b


def ajusta(r):
    """La recta que pasa más cerca, y la g que sale de su pendiente."""
    (a, b), cov = optimize.curve_fit(recta, r['L'], r['T2'], sigma=r['dT2'], absolute_sigma=True)
    g = 4 * np.pi ** 2 / a
    return {'a': a, 'b': b, 'g': g, 'dg': g * cov[0, 0] ** 0.5 / a}


def dibuja(r, x):
    """Arriba, los puntos y la recta. Abajo, lo que falla cada punto."""
    fig, (arriba, abajo) = plt.subplots(2, 1, sharex=True, height_ratios=[3, 1])
    arriba.errorbar(r['L'], r['T2'], yerr=r['dT2'], fmt='o', color='#7A1F36')
    arriba.plot(r['L'], recta(r['L'], x['a'], x['b']), color='black')
    arriba.set(ylabel='T² (s²)', title=f"g = {x['g']:.2f} ± {x['dg']:.2f} m/s²")
    abajo.errorbar(r['L'], r['T2'] - recta(r['L'], x['a'], x['b']), yerr=r['dT2'], fmt='o', color='#7A1F36')
    abajo.axhline(0, color='black')
    abajo.set(xlabel='hilo (m)', ylabel='fallo')
    return fig


if __name__ == '__main__':
    buenas, malas = limpia(lee('pendulo.csv'))
    print('Medidas apartadas:', len(malas))
    print(malas[['hilo', 'crono', 't10']].to_string(index=False))
    resumen = resume(buenas)
    x = ajusta(resumen)
    print(f"g = {x['g']:.2f} ± {x['dg']:.2f} m/s²")
    dibuja(resumen, x).savefig('pendulo.png', dpi=150, bbox_inches='tight')
