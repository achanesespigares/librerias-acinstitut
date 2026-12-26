from pathlib import Path

ARCHIVOS = {
    'trimestre-1/2A.csv': '''nombre,mates,física,lengua
Lucía,8,9,7
Marc,6,5,7
Elena,9.5,8,8.5
Nil,4,4.5,6
Carla,7,6.5,9
''',
    'trimestre-1/2B.csv': '''Nombre;Mates;Física;Lengua
Aisha;9;10;8
Pau;4,5;6;5,5
Joana;7;7,5;6
Iker;5;4;7
''',
    'trimestre-1/2C.csv': '''nombre , mates , física , lengua
 Omar ,6,7,5
 Berta ,8.5,NP,9
 Hugo ,3,5,6
 Noa ,7,8,7.5
''',
    'trimestre-2/2A.csv': '''nombre,mates,física,lengua
Lucía,8.5,9,7.5
Marc,6,85,7
Elena,9,8.5,9
Nil,5,5,6.5
Carla,7.5,7,9
''',
    'trimestre-2/2B.csv': '''Nombre;Mates;Física;Lengua
Aisha;9;9,5;8,5
Pau;3;4;5
Pau;3;4;5
Joana;7;7;6,5
Iker;5,5;5;7
''',
    'trimestre-2/2C.csv': '''nombre,mates,fisica,lengua
Omar,6.5,7,5.5
Berta,9,8,9
Hugo,4,5,6
Noa,NP,8,8
''',
}

for nombre, texto in ARCHIVOS.items():
    Path(nombre).parent.mkdir(exist_ok=True)
    Path(nombre).write_text(texto, encoding='utf-8')
