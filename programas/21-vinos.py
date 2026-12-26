import matplotlib.pyplot as plt
import numpy as np
import pandas as pd
from sklearn.datasets import load_wine
from sklearn.model_selection import cross_val_score, train_test_split
from sklearn.neighbors import KNeighborsClassifier
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

vinos = load_wine(as_frame=True).frame
vinos = vinos.rename(columns={'malic_acid': 'acidez', 'target': 'variedad'})

X = vinos[['alcohol', 'acidez']]
y = vinos['variedad']
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.5, random_state=0, stratify=y)

print(X_train.shape, X_test.shape)
