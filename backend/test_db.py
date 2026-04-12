import asyncio
import os
from dotenv import load_dotenv
from motor.motor_asyncio import AsyncIOMotorClient
from beanie import init_beanie
from app.models import Prediction

async def test_db():
    load_dotenv()
    uri = os.getenv("MONGODB_URI", "mongodb://localhost:27017/plant_disease_db")
    print(f"Testing connection to {uri}...")
    try:
        client = AsyncIOMotorClient(uri, serverSelectionTimeoutMS=2000)
        await client.admin.command('ping')
        print("MongoDB connection successful!")
    except Exception as e:
        print(f"FAILED to connect to MongoDB: {e}")

if __name__ == "__main__":
    asyncio.run(test_db())
