from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import List, Dict
from datetime import datetime, timedelta
import random

router = APIRouter()

@router.get("/realtime")
async def get_realtime_metrics():
    \"\"\"Get real-time system metrics\"\"\"
    return {
        "timestamp": datetime.utcnow().isoformat(),
        "activeUsers": random.randint(100, 500),
        "activeSessions": random.randint(10, 50),
        "requestsPerMinute": random.randint(1000, 5000),
        "avgResponseTime": round(random.uniform(50, 200), 2)
    }

@router.get("/tenant/{tenant_id}/dashboard")
async def get_tenant_dashboard(tenant_id: str):
    \"\"\"Get dashboard metrics for a tenant\"\"\"
    return {
        "tenantId": tenant_id,
        "overview": {
            "totalUsers": 150,
            "activeUsers": 89,
            "totalSessions": 1250,
            "totalRevenue": 45000.00
        },
        "growth": {
            "userGrowth": 15.5,
            "revenueGrowth": 22.3,
            "sessionGrowth": 18.7
        },
        "charts": {
            "userActivity": self._generate_chart_data(7),
            "revenue": self._generate_chart_data(7),
            "sessionDuration": self._generate_chart_data(7)
        }
    }

def _generate_chart_data(days: int) -> List[Dict]:
    \"\"\"Generate mock chart data\"\"\"
    data = []
    for i in range(days):
        date = datetime.utcnow() - timedelta(days=days-i-1)
        data.append({
            "date": date.strftime("%Y-%m-%d"),
            "value": round(random.uniform(100, 1000), 2)
        })
    return data

@router.get("/export/{tenant_id}")
async def export_analytics(tenant_id: str, format: str = "csv"):
    \"\"\"Export analytics data\"\"\"
    return {
        "tenantId": tenant_id,
        "format": format,
        "downloadUrl": f"/downloads/analytics-{tenant_id}.{format}",
        "expiresAt": (datetime.utcnow() + timedelta(hours=1)).isoformat()
    }
