import redis.asyncio as redis
from typing import Optional
import os
import json

class RedisService:
    def __init__(self):
        self.client: Optional[redis.Redis] = None
        
    async def connect(self):
        self.client = redis.Redis(
            host=os.getenv("REDIS_HOST", "localhost"),
            port=int(os.getenv("REDIS_PORT", 6379)),
            decode_responses=True
        )
        print("✅ Connected to Redis")
        
    async def close(self):
        if self.client:
            await self.client.close()
    
    async def cache_metric(self, key: str, value: dict, ttl: int = 3600):
        await self.client.setex(key, ttl, json.dumps(value))
    
    async def get_cached_metric(self, key: str):
        value = await self.client.get(key)
        return json.loads(value) if value else None
    
    async def increment_counter(self, key: str):
        return await self.client.incr(key)
