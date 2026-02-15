# 🔄 SkillSwap Live - Data Flow Diagram

\\\
┌─────────────────────────────────────────────────────────────────┐
│                     CLIENT (Browser/Mobile)                      │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                    API GATEWAY (Port 3000)                       │
│                   Routes requests to services                    │
└─┬──────┬──────┬──────┬──────┬──────┬──────────────────────────┘
  │      │      │      │      │      │
  │      │      │      │      │      │
  ▼      ▼      ▼      ▼      ▼      ▼
┌────┐ ┌────┐ ┌────┐ ┌────┐ ┌────┐ ┌────────┐
│User│ │Match│ │Sess│ │Pay │ │Notif│ │Analytics│
│3001│ │3002│ │3003│ │3004│ │3005│ │  3006   │
└─┬──┘ └─┬──┘ └─┬──┘ └─┬──┘ └─┬──┘ └───┬────┘
  │      │      │      │      │        │
  │      │      │      │      │        │
  ▼      ▼      ▼      ▼      ▼        ▼
┌──────────────────────────────────────────────┐
│             DATA LAYER                        │
├──────────┬──────────┬──────────┬─────────────┤
│PostgreSQL│ MongoDB  │  Redis   │  RabbitMQ   │
│  :5432   │  :27017  │  :6379   │   :5672     │
├──────────┼──────────┼──────────┼─────────────┤
│• Users   │• Events  │• Cache   │• Email Queue│
│• Tenants │• Logs    │• Sessions│• Webhooks   │
│• Sessions│• Analytics│• Queues │• Events     │
│• Payments│          │• Metrics │             │
└──────────┴──────────┴──────────┴─────────────┘
           │                     │
           ▼                     ▼
    ┌─────────────┐      ┌─────────────┐
    │  PayPal API │      │  Email API  │
    │  (External) │      │  (SendGrid) │
    └─────────────┘      └─────────────┘
\\\

## Service → Database Mapping

| Service | PostgreSQL | MongoDB | Redis | RabbitMQ |
|---------|------------|---------|-------|----------|
| User Service | ✅ Read/Write | ❌ | ✅ Cache | ✅ Events |
| Matching Service | ✅ Read | ❌ | ✅ Queue | ✅ Events |
| Session Service | ✅ Read/Write | ✅ Logs | ✅ Status | ✅ Events |
| Payment Service | ✅ Read/Write | ❌ | ✅ Cache | ✅ Webhooks |
| Notification Service | ❌ | ❌ | ✅ Pub/Sub | ✅ Queue |
| Analytics Service (Python) | ❌ | ✅ Read/Write | ✅ Cache | ✅ Events |

