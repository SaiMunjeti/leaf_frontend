from motor.motor_asyncio import AsyncIOMotorClient
from beanie import init_beanie
from .models import Prediction
import os
from dotenv import load_dotenv

load_dotenv()

async def init_db():
    # Use environment variable or default to localhost
    client = AsyncIOMotorClient(os.getenv("MONGODB_URI", "mongodb://localhost:27017/plant_disease_db"))
    
    # Initialize beanie with the Prediction document class
    await init_beanie(database=client.get_default_database(), document_models=[Prediction])
