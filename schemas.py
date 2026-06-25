from pydantic import BaseModel

class LogFeatures(BaseModel):
    errorRate:float
    avgResponseTime:float
    errorCount:int
    warnCount:int
    logVolume:int

class PredictResponse(BaseModel):
    score:float
    isAnomaly:bool