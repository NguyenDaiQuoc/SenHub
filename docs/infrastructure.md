# SenHub Infrastructure Documentation

## Cloud Architecture

- **Frontend**: Hosted on **Vercel** for optimal performance, global CDN, and seamless CI/CD.
- **Backend (API & AI)**: Deployed on a **Kubernetes (K8s)** cluster (e.g., GKE, EKS, or AKS) for high availability, scalability, and container orchestration.
- **Database**: **PostgreSQL** managed service (e.g., AWS RDS or GCP Cloud SQL) for automated backups, high availability, and performance tuning.
- **Cache**: **Redis** managed service (e.g., AWS ElastiCache or Upstash) for low-latency data access and real-time features.
- **Search**: **Meilisearch** deployed on K8s with persistent storage for fast, relevant search results.
- **Storage**: **AWS S3** for scalable, durable object storage of user-uploaded assets and media.

## Autoscaling Strategy

- **Horizontal Pod Autoscaler (HPA)**:
  - **API**: Scales based on CPU utilization (target: 70%) and memory usage.
  - **AI Service**: Scales based on request latency and GPU/CPU utilization.
- **Cluster Autoscaler**: Automatically adds/removes nodes to the K8s cluster based on pod resource demands.
- **Vercel Edge Functions**: Automatically scales to handle global traffic spikes for the frontend.

## Backup Strategy

- **Database**:
  - Daily automated snapshots with 30-day retention.
  - Point-in-time recovery (PITR) enabled.
  - Cross-region replication for disaster recovery.
- **Storage (S3)**:
  - Versioning enabled to protect against accidental deletions.
  - Cross-region replication for critical assets.
- **Search (Meilisearch)**:
  - Daily snapshots stored in S3.

## Security Best Practices

- **Network Security**:
  - Ingress controller with TLS termination (Let's Encrypt).
  - Network Policies to restrict traffic between pods (e.g., only API can talk to DB).
  - Private subnets for database and cache services.
- **Identity & Access Management (IAM)**:
  - Least privilege principle for all service accounts.
  - IAM roles for K8s pods to access S3 and other cloud resources.
- **Secret Management**:
  - Kubernetes Secrets for environment variables.
  - Sealed Secrets or HashiCorp Vault for sensitive credentials.
- **Monitoring & Logging**:
  - **Logging**: ELK Stack (Elasticsearch, Logstash, Kibana) or managed Cloud Logging (GCP/AWS).
  - **Monitoring**: Prometheus and Grafana for real-time metrics and alerting.
  - **Tracing**: Jaeger or AWS X-Ray for distributed tracing across services.

## Scalability for 10,000+ Users

- **Load Balancing**: Global load balancer with SSL termination.
- **Read Replicas**: PostgreSQL read replicas to handle high read traffic.
- **Caching Layer**: Aggressive caching of frequently accessed data in Redis.
- **CDN**: Vercel's global CDN for static assets and edge-cached API responses.
- **Asynchronous Processing**: Use Redis-based queues for long-running tasks (e.g., AI processing) to keep the API responsive.
