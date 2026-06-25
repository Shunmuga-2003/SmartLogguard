from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from schemas import LogFeatures, PredictResponse
from model import load_or_train_model, predict_anomaly

app = FastAPI(title="SmartLogGuard ML Service")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load model once at startup
model = load_or_train_model()


@app.get("/")
def health_check():
    return {"status": "SmartLogGuard ML Service running"}


@app.post("/predict", response_model=PredictResponse)
def predict(features: LogFeatures):
    score, is_anomaly = predict_anomaly(model, [
        features.errorRate,
        features.avgResponseTime,
        features.errorCount,
        features.warnCount,
        features.logVolume,
    ])
    return PredictResponse(score=score, isAnomaly=is_anomaly)