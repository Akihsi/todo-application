import os
from pathlib import Path
from dotenv import load_dotenv
from motor.motor_asyncio import AsyncIOMotorClient

ENV_PATH = Path(__file__).resolve().parent.parent / ".env"
load_dotenv(dotenv_path=ENV_PATH)

MONGO_URL = os.getenv("MONGO_URL")
DATABASE_NAME = os.getenv("DATABASE_NAME", "todo_db")

client = AsyncIOMotorClient(MONGO_URL)
database = client[DATABASE_NAME]

# Make sure this variable name matches what you import in app/routes/todo.py
todo_collection = database["todos"]