from pathlib import Path

LIBRETA = '''# Péndulo. Segundos que tarda en hacer 10 oscilaciones, con cuatro cronómetros.
# hilo: del nudo a la parte de arriba de la bola, en centímetros.
hilo;t1;t2;t3;t4
20;9,33;9,41;9,34;9,43
35;12,15;12,25;12,19;11,96
50;14,50;14,52;14,50;14,49
65;16,46;16,54;14,75;16,35
80;18,11;18,14;18,11;18,24
95;19,65;19,82;19,72;19,82
'''
Path('pendulo.csv').write_text(LIBRETA, encoding='utf-8')
