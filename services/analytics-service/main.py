from fastapi import FastAPI, HTTPException, Depends, Header
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
import os
from app.routes import analytics_routes, metrics_routes
from app.services.mongodb_service import MongoDBService
from app.services.redis_service import RedisService

load_dotenv()

app = FastAPI(
    title="SkillSwap Analytics Service",
    description="Analytics and data processing service for SkillSwap Live B2B SaaS",
    version="1.0.0"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize services
mongodb_service = MongoDBService()
redis_service = RedisService()

@app.on_event("startup")
async def startup_event():
    await mongodb_service.connect()
    await redis_service.connect()
    print("✅ Analytics Service started successfully")

@app.on_event("shutdown")
async def shutdown_event():
    await mongodb_service.close()
    await redis_service.close()
    print("✅ Analytics Service shut down")

# Health check
@app.get("/health")
async def health_check():
    return {"status": "healthy", "service": "analytics"}

# Include routes
app.include_router(analytics_routes.router, prefix="/api/analytics", tags=["analytics"])
app.include_router(metrics_routes.router, prefix="/api/metrics", tags=["metrics"])

if __name__ == "__main__":
    import uvicorn
    port = int(os.getenv("ANALYTICS_SERVICE_PORT", 3006))
    uvicorn.run(app, host="0.0.0.0", port=port)
