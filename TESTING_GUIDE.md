# 🧪 SkillSwap Live - Testing Guide

## ✅ What's Ready to Test

### **All 7 Microservices Built:**
1. ✅ User Service (TypeScript) - Port 3001
2. ✅ Matching Service (TypeScript) - Port 3002
3. ✅ Session Service (TypeScript + WebRTC) - Port 3003
4. ✅ Payment Service (TypeScript + PayPal) - Port 3004
5. ✅ Notification Service (TypeScript + WebSocket) - Port 3005
6. ✅ Analytics Service (Python + FastAPI) - Port 3006
7. ✅ API Gateway (TypeScript) - Port 3000

### **Frontend:**
✅ Next.js 14 Dashboard - Port 3001 (dev server)

---

## 🚀 Quick Start Testing Options

### **Option 1: Test Individual Service (Easiest)**
\\\ash
# Run the test launcher
.\test-launcher.bat

# Choose which service to test (1-7)
\\\

### **Option 2: Manual Service Test**
\\\ash
# Navigate to any service
cd services/user-service

# Install dependencies
npm install

# Run in development mode
npm run dev

# Service will start on its designated port
# Check health: http://localhost:3001/health
\\\

### **Option 3: Test Python Analytics Service**
\\\ash
cd services/analytics-service

# Install Python dependencies
pip install -r requirements.txt

# Run the service
python main.py

# Check health: http://localhost:3006/health
\\\

### **Option 4: Full Docker Test (Recommended for Production)**
\\\ash
# Requires Docker Desktop installed
docker-compose up

# All services will start together
# API Gateway: http://localhost:3000
\\\

### **Option 5: Test Frontend**
\\\ash
cd frontend/web

# Install dependencies
npm install

# Run development server
npm run dev

# Open: http://localhost:3001
\\\

---

## 🧪 API Testing Examples

### **Test User Service**
\\\ash
# Health check
curl http://localhost:3001/health

# Expected: {"status":"healthy","service":"user-service"}
\\\

### **Test Payment Service (PayPal)**
\\\ash
# Health check
curl http://localhost:3004/health

# Test PayPal subscription creation
curl -X POST http://localhost:3004/api/payments/subscription \\
  -H "Content-Type: application/json" \\
  -d '{"tenantId":"test-tenant","planId":"basic"}'
\\\

### **Test Analytics Service (Python)**
\\\ash
# Health check
curl http://localhost:3006/health

# Get real-time metrics
curl http://localhost:3006/api/metrics/realtime
\\\

### **Test Matching Service**
\\\ash
# Find experts
curl -X POST http://localhost:3002/api/matching/find-experts \\
  -H "Content-Type: application/json" \\
  -d '{"skill":"JavaScript","priceRange":[50,200]}'
\\\

---

## 📊 Health Check All Services

\\\ash
# Run the health check script
.\health-check.bat

# This will check all 7 services and report status
\\\

---

## 🔧 Troubleshooting

### **"Node.js not found"**
- Install from: https://nodejs.org/ (LTS version)

### **"Python not found"**
- Install from: https://www.python.org/ (3.11+)
- Or skip Analytics service for now

### **"Port already in use"**
- Kill existing process:
  \\\
  netstat -ano | findstr :3001
  taskkill /PID <PID> /F
  \\\

### **"Module not found"**
- Install dependencies:
  \\\
  npm install
  \\\

---

## 🎯 Recommended Test Flow

1. **Start with User Service** (simplest)
   - Tests basic API, authentication endpoints

2. **Test Payment Service** (PayPal integration)
   - Tests external API integration

3. **Test Analytics Service** (Python/FastAPI)
   - Tests mixed language architecture

4. **Test Frontend** (React/Next.js)
   - Tests UI and API calls

5. **Full System** (Docker Compose)
   - Tests all services together

---

## 📝 Test Checklist

- [ ] Node.js installed
- [ ] npm dependencies installed
- [ ] User Service starts successfully
- [ ] Payment Service connects to PayPal (sandbox)
- [ ] Analytics Service runs (Python)
- [ ] Frontend loads in browser
- [ ] Health checks pass for all services
- [ ] API Gateway routes requests correctly

---

## 🚀 Next Steps After Testing

1. Configure real PayPal credentials
2. Set up production database
3. Deploy to cloud (Railway/Vercel)
4. Configure custom domain
5. Set up SSL certificates
6. Enable monitoring
7. Launch to first customers!

