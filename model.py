import numpy as np
from sklearn.ensemble import IsolationForest
import joblib
import os

MODEL_PATH = "model.pkl"


def generate_training_data():
    np.random.seed(42)

    # Normal log patterns — 900 samples
    normal = np.column_stack([
        np.random.uniform(0.0, 0.10, 900),   # error_rate
        np.random.uniform(100, 500, 900),     # avg_response_time
        np.random.randint(0, 3, 900),         # error_count
        np.random.randint(0, 4, 900),         # warn_count
        np.random.uniform(50, 200, 900),      # log_volume
    ])

    # Anomalous log patterns — 100 samples
    anomaly = np.column_stack([
        np.random.uniform(0.40, 1.0, 100),
        np.random.uniform(2000, 8000, 100),
        np.random.randint(5, 20, 100),
        np.random.randint(5, 15, 100),
        np.random.uniform(500, 2000, 100),
    ])

    return np.vstack([normal, anomaly])


def train_model():
    print("Training Isolation Forest model...")
    data = generate_training_data()

    model = IsolationForest(
        n_estimators=100,
        contamination=0.1,
        random_state=42
    )
    model.fit(data)

    joblib.dump(model, MODEL_PATH)
    print(f"Model saved to {MODEL_PATH}")
    return model


def load_or_train_model():
    if os.path.exists(MODEL_PATH):
        print("Loading existing model...")
        return joblib.load(MODEL_PATH)
    else:
        return train_model()


def predict_anomaly(model, features: list):
    X = np.array([features])

    raw_score = model.score_samples(X)[0]
    anomaly_score = float(np.clip(1 - (raw_score + 0.5), 0, 1))
    is_anomaly = anomaly_score > 0.7

    return round(anomaly_score, 3), is_anomaly