# Architecture Overview

- Mobile apps (iOS/Android) connect via API Gateway and realtime services.
- Microservices: auth, user, stream, chat, payments, gifts, moderation, feed, analytics.
- Realtime: LiveKit/WHIP/WHEP for ultra-low latency; Redis and Kafka for events.
- Storage: Postgres (RDS) for relational, ScyllaDB/Cassandra for chat history, S3 for VOD.
- CDN: CloudFront + RTMP/LL-HLS edges.
- AI moderation: FastAPI + model servers; human-in-the-loop dashboard.

Security & Compliance
- E2E encryption for messages; SRTP for media; KMS-managed secrets.
- GDPR/CCPA tooling: data export, delete, consent management.