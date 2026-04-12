from datetime import datetime
from typing import Optional, List
from beanie import Document
from pydantic import BaseModel, Field

class Prediction(Document):
    image_name: str
    plant_type: str
    health_status: str
    disease_name: Optional[str] = None
    description: Optional[str] = None
    solution: Optional[List[str]] = None
    confidence: Optional[float] = None
    prediction_date: datetime = Field(default_factory=datetime.now)

    class Settings:
        name = "predictions"

class PredictionResponse(BaseModel):
    status: str
    plant: str
    health_status: str
    disease_name: Optional[str] = None
    description: Optional[str] = None
    solution: Optional[List[str]] = None
    confidence: Optional[float] = None

