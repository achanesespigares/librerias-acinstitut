import math
import numpy as np
import sympy as sp

x, y = sp.symbols('x y')
s, v, t, a = sp.symbols('s v t a', positive=True)
R, R1, R2 = sp.symbols('R R1 R2', positive=True)
C, C0, r, n = sp.symbols('C C0 r n', positive=True)

print(sp.solve(x**2 - 5*x + 6, x))
