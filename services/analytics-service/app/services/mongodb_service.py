from pymongo import MongoClient
from typing import Optional
import os

class MongoDBService:
    def __init__(self):
        self.client: Optional[MongoClient] = None
        self.db = None
        
    async def connect(self):
        mongo_uri = os.getenv("MONGO_URI", "mongodb://localhost:27017/skillswap")
        self.client = MongoClient(mongo_uri)
        self.db = self.client.get_database()
        print("✅ Connected to MongoDB")
        
    async def close(self):
        if self.client:
            self.client.close()
            
    def get_collection(self, name: str):
        return self.db[name]
    
    # Analytics methods
    async def track_event(self, event_data: dict):
        events = self.get_collection("events")
        return events.insert_one(event_data)
    
    async def get_tenant_stats(self, tenant_id: str):
        pipeline = [
            {"\\": {"tenantId": tenant_id}},
            {"\\": {
                "_id": "\\",
                "count": {"\\": 1}
            }}
        ]
        events = self.get_collection("events")
        return list(events.aggregate(pipeline))
    
    async def get_user_activity(self, user_id: str, limit: int = 100):
        events = self.get_collection("events")
        return list(events.find({"userId": user_id}).sort("timestamp", -1).limit(limit))
