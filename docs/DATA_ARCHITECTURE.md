# 📊 SkillSwap Live - Data Storage Architecture

## Database Distribution by Service

### 🗄️ **PostgreSQL** (Primary Relational Database)
**Location:** postgresql://localhost:5432/skillswap

**Stores:**
- ✅ **Users** - User accounts, profiles, credentials
- ✅ **Tenants** - B2B company/organization data
- ✅ **Experts** - Expert profiles, skills, ratings
- ✅ **Sessions** - Consultation sessions, history
- ✅ **Payments** - Transaction records, invoices
- ✅ **Subscriptions** - Tenant subscription plans

**Tables:**
\\\sql
tenants (id, name, subdomain, plan, status, created_at)
users (id, tenant_id, email, role, profile_data)
experts (id, user_id, skills, hourly_rate, availability)
sessions (id, expert_id, client_id, duration, status)
payments (id, tenant_id, amount, paypal_transaction_id)
subscriptions (id, tenant_id, plan_id, status, expires_at)
\\\

---

### 📄 **MongoDB** (Document Database for Analytics)
**Location:** mongodb://localhost:27017/skillswap

**Stores:**
- ✅ **Analytics Events** - User actions, clicks, page views
- ✅ **Session Logs** - Detailed session metadata
- ✅ **System Logs** - Application logs, errors
- ✅ **Audit Trail** - Compliance and security logs

**Collections:**
\\\javascript
events: {
  tenantId, userId, eventType, eventData, timestamp, metadata
}
sessionLogs: {
  sessionId, participants, duration, quality_metrics, transcript
}
systemLogs: {
  service, level, message, timestamp, stack_trace
}
\\\

---

### ⚡ **Redis** (In-Memory Cache & Queue)
**Location:** edis://localhost:6379

**Stores:**
- ✅ **Session Tokens** - JWT tokens, active sessions (TTL: 7 days)
- ✅ **Real-time Data** - Online users, availability status
- ✅ **Cache** - Frequently accessed data
- ✅ **Queues** - Job queues, task scheduling
- ✅ **Rate Limiting** - API request counters

**Key Patterns:**
\\\
session:user:{userId} → User session data
cache:expert:{expertId} → Cached expert profile
queue:matching → Matching job queue
online:users → Set of online user IDs
ratelimit:{ip}:{endpoint} → Request counter
\\\

---

### 🐰 **RabbitMQ** (Message Queue)
**Location:** mqp://localhost:5672

**Stores (Temporarily):**
- ✅ **Event Messages** - Inter-service communication
- ✅ **Async Jobs** - Email sending, report generation
- ✅ **Webhooks** - PayPal callbacks, notifications

**Queues:**
\\\
payment.events → Payment processing events
notification.email → Email sending queue
notification.push → Push notification queue
analytics.track → Analytics event tracking
session.updates → Session state changes
\\\

---

## 🗂️ **Data Flow Example: User Creates Session**

\\\
1. User Service (PostgreSQL)
   └─ Validates user credentials
   └─ Checks tenant permissions

2. Matching Service (Redis)
   └─ Finds available expert
   └─ Checks expert online status

3. Session Service (PostgreSQL + Redis)
   └─ Creates session record in PostgreSQL
   └─ Stores real-time status in Redis

4. Payment Service (PostgreSQL + PayPal)
   └─ Processes payment via PayPal API
   └─ Stores transaction in PostgreSQL

5. Notification Service (RabbitMQ)
   └─ Sends email via queue
   └─ Sends WebSocket notification

6. Analytics Service (MongoDB)
   └─ Logs session_created event
   └─ Updates dashboard metrics
\\\

---

## 📦 **File Storage** (Future Enhancement)

**For user uploads, avatars, session recordings:**

**Options:**
1. **AWS S3** - Cloud object storage
2. **MinIO** - Self-hosted S3-compatible
3. **Local Disk** - Development only

**Recommended:** AWS S3 or MinIO for production

---

## 🔒 **Data Security & Backup**

### **PostgreSQL Backups:**
- Daily automated backups
- Point-in-time recovery
- Encrypted at rest

### **MongoDB Backups:**
- Automated snapshots
- Replica sets for redundancy

### **Redis:**
- AOF (Append Only File) persistence
- Snapshots every 5 minutes

---

## 📊 **Storage Estimates (For 1000 Active Users)**

| Database | Storage | Memory | Purpose |
|----------|---------|--------|---------|
| PostgreSQL | ~5 GB | 2 GB | User & transaction data |
| MongoDB | ~20 GB | 4 GB | Analytics & logs |
| Redis | ~500 MB | 1 GB | Cache & sessions |
| RabbitMQ | ~100 MB | 512 MB | Message queue |

**Total:** ~26 GB storage, ~7.5 GB memory

---

## 🌐 **Production Hosting Options**

### **Option 1: All-in-One (Railway/Render)**
\\\
PostgreSQL: Railway Postgres (/month)
MongoDB: MongoDB Atlas Free Tier
Redis: Railway Redis (/month)
Services: Railway/Render (-10/service)
Total: ~-50/month
\\\

### **Option 2: Cloud Native (AWS/GCP)**
\\\
RDS PostgreSQL: /month
MongoDB Atlas: -9/month
ElastiCache Redis: /month
EC2/Services: -40/month
Total: -80/month
\\\

### **Option 3: Self-Hosted (VPS)**
\\\
VPS (8GB RAM): /month
All databases on same server
Docker Compose setup
Total: /month
\\\

