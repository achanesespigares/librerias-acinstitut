import pandas as pd
import requests

WEB = 'https://librerias.antonychanes.com/datos'

print(requests.get(f'{WEB}/clase.json', timeout=10).json())
